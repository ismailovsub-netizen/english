# English from zero

An offline PreBac English course for phones: 56 short lessons, 230 quote cards, practice papers with mark schemes, worked answers step by step, and a searchable reference for *Othello*, *North and South* and the theme of belonging.

The app is the `site/` folder. It has no server and no outside files. Progress stays on each reader's own device.

## Change it

- Lessons are in `src/lessons-1.txt` and `src/lessons-2.txt`. `~` what it means, `=` in detail, `%` worked example, `!` common mistake, `?` question, `*` right answer, `.` wrong answer, `:` reason.
- Pictures in a text: `@flow a | b`, `@vs a | b`, `@bars label=number | ...`, `@table head | head ;; cell | cell`, and `@fig name` for a drawing in `site/figures.js`.
- Write direct explanations: say what the thing is, then the steps, then an example. No similes or metaphors to explain a concept.
- Worked answers are in `src/worked.txt`.
- Lesson videos: `src/videos.txt` lists the lesson id, length, bytes and version. They show in the lesson and in the Videos tab. The files (`v/<lesson id>.mp4`, `.vtt`, `.jpg`) are only on `gh-pages`, and are streamed, or played from the phone once downloaded in the app (`site/offline-videos.js`). The lesson scripts, the English drawing types and `publish.sh` are in `videos/`; the renderer itself is a kit shared by the five apps and is not in this repo.
- Papers and mark schemes are in `src/exams.json` and `src/scheme3.json`. Devices are in `src/terms.txt`.
- Run `node build.mjs`, then `node test.mjs` (needs Playwright).
- To publish, put the contents of `site/` at the top level of the `gh-pages` branch and keep its `v/` folder.

Saved progress is tied to ids, so never change a lesson, card or paper id. Question ids come from their order in a lesson: add new questions at the end.

All practice questions, papers and model answers were written for this course. The poems and set-text quotes are in the public domain. Tasks marked “based on PreBac” use the same type of task in our own words, with the year named. Do not add school papers or the exact text of past exam questions.
