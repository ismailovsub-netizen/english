# English from zero

An offline PreBac English course for phones: 54 short lessons, 230 quote cards, practice papers with mark schemes, and a searchable reference for *Othello*, *North and South* and the theme of belonging.

The app is the `site/` folder. It has no server and no outside files. Progress stays on each reader's own device.

## Change it

- Lessons are in `src/lessons-1.txt` and `src/lessons-2.txt`. `~` picture, `=` the real thing, `%` worked example, `!` common mistake, `?` question, `*` right answer, `.` wrong answer, `:` reason.
- Papers and mark schemes are in `src/exams.json` and `src/scheme3.json`. Devices are in `src/terms.txt`.
- Run `node build.mjs`, then `node test.mjs` (needs Playwright).
- To publish, put the contents of `site/` at the top level of the `gh-pages` branch.

Saved progress is tied to ids, so never change a lesson, card or paper id. Question ids come from their order in a lesson: add new questions at the end.

All practice questions, papers and model answers were written for this course. The poems and set-text quotes are in the public domain. Do not add school papers or past exam questions.
