#!/bin/bash
# Usage: videos/publish.sh <folder with the rendered .mp4 and .vtt files>
# Updates src/videos.txt, builds, tests, then publishes site/ and the videos to gh-pages.
set -euo pipefail
out=$(realpath "$1"); cd "$(dirname "$0")/.."; pages=$(mktemp -d)
git fetch -q origin gh-pages; git worktree add -q --detach "$pages" origin/gh-pages; trap 'git worktree remove --force "$pages"' EXIT
mkdir -p "$pages/v"
for f in "$out"/*.mp4; do
  i=$(basename "$f" .mp4); cmp -s "$f" "$pages/v/$i.mp4" && continue
  ffmpeg -v error -y -ss 3.5 -i "$f" -frames:v 1 -vf scale=720:-2 -q:v 4 "$pages/v/$i.jpg"; cp "$f" "$out/$i.vtt" "$pages/v/"
done
for i in $(grep -o '^## [^ ]*' src/lessons-1.txt src/lessons-2.txt | cut -d' ' -f2); do
  f="$pages/v/$i.mp4"; [ -e "$f" ] || continue
  [ -s "$pages/v/$i.vtt" ] && [ -s "$pages/v/$i.jpg" ]
  ffprobe -v error -show_entries format=duration -of csv=p=0 "$f" | awk -v i="$i" -v f="$(stat -c%s "$f") $(git hash-object "$f" | cut -c1-8)" '{t=int($1+.5); printf "%s %d:%02d %s\n", i, t/60, t%60, f}'
done > src/videos.txt
for i in $(cut -d" " -f1 src/videos.txt); do [ ! -e "${KIT:-$HOME/kit/video-kit}/lessons/$i.js" ] || cp "${KIT:-$HOME/kit/video-kit}/lessons/$i.js" videos/lessons/; done
node build.mjs; node test.mjs
cp site/* "$pages/"; git -C "$pages" add -A
git -C "$pages" diff --cached --stat | tail -4
[ "${2:-}" = --dry ] && exit
git -C "$pages" commit -q -m "${MSG:-Publish lesson videos}"; git -C "$pages" push -q origin HEAD:gh-pages
