# English drawing types and second voice

Start a lesson with `// use english/icons.js` and `// use english/english.js` (also loads `english.css`).

- Colours: f (accent) b h x v k m. `[b:text]` colours part of a text. `tx(s)` a line of text, `ls(s)` a list item.
- `passage([lines], {src, size, gap, wrap, n})`: a quoted text. `{1:words}` marks a part, then `p.mark(1, 'b')`, `p.tag(1, 'label', 'b')`, `p.note(1, 'text')`, `p.line(i)`, `p.all()`, `p.read(from, to)` (reads the lines aloud in the second voice and shows them in time), `p.dim()`.
- `model(label, text, colour)`: a model answer, spoken while it is written. `write(...)` is the same without the voice. `good(s)`, `bad(s)`: a right and a wrong version.
- `stage(height)`: a drawing area in pixels, y down. `c.box(x, y, w, h, html, {c, solid, fs, left})`, `c.icon(name, x, y, size, {c})`, `c.person(x, y, name, {c, s, hair, crown, hat, mask})`, `c.link(a, b, label, {c, dash, both, side})`, `c.lines(...)`, `c.beat([['win', 1], ['ter', 0]], {...})` (stressed and unstressed syllables) and `c.feet(beat, [2, 2])`.
- `flow(c, items)`, `row(c, y, items)`, `col3(c, items)`: boxes in a column with arrows, in a row, in a list. `mistake(icon, voice, bad, voice, good)`: the common mistake scene. `art('icon:b', ...)`: a row of icons.
- Icons are Lucide (ISC). Add one with `node english/make-icons.mjs <lucide-static>/icons <names>`.
- Voice: `❝…❞` and `«…»` in a line are read by a second voice (British, male and female). `IPA` in `tts.py` holds the phonetic spelling of names the voice gets wrong.
- When the female voice blurs a short quotation, render with `QUOTE_F=bf_isabella` (used for `oth-7`).
- Do not put a template string inside another in a lesson script, because the kit reads them as raw text. For a free path on a canvas use `c.path`.
