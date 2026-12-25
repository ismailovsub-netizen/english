// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 2: non-fiction', 'Audience and purpose');
{ const c = stage(200); say('Audience and purpose. | You will learn five things to identify first, and how to write the purpose as a full sentence.', stag(.4, c.icon('newspaper', 90, 100, 110, { c: 'b' }), c.icon('users', 250, 100, 120, { c: 'h' }), c.icon('target', 410, 100, 110, { c: 'v' }))); }

scene('What Part 2 asks');
{ const c = stage(270), w = c.person(62, 110, 'writer', { c: 'b' }), t = c.box(205, 110, 120, 150, '', { c: 'k', op: .08 }), a = c.person(350, 110, 'audience', { c: 'h' }), g = c.icon('target', 456, 100, 74, { c: 'v', label: 'purpose' });
  say('A writer or a speaker | writes a text, | for an audience, | with a purpose: what the audience should think, feel or do afterwards.', w, [t, c.lines(160, 52, 90, 9), c.link(w, t, '', { c: 'b' })], [c.link(t, a, '', { c: 'b' }), after(.3, a)], [after(.3, g), c.link(a, g, '', { c: 'v' })]);
  say('You explain how the text tries to persuade that audience. | You do not say whether you agree.', tx('Explain **how** it tries to persuade.'), tx('Do **not** say whether you agree.')); }

scene('Five things first');
{ const c = stage(470), B = col3(c, ['<b>Genre</b><small>the type of text: column, speech, letter</small>', '<b>Audience</b><small>the people it was written for</small>', '<b>Purpose</b><small>what the writer wants from them</small>', '<b>Context</b><small>when, where and why it was written</small>', '<b>Tone</b><small>the writer’s attitude</small>'], { h: 82, gap: 10, fs: 24 });
  say('Before you plan, identify five things. | Genre: the type of text, such as an opinion column, a speech or a letter. | Audience: the people it was written for. | Purpose: what the writer wants from them. | Context: when, where and why it was written. | Tone: the writer’s attitude.', null, ...B);
  say('Audience matters, because the writer chooses methods that will work on those readers.', [B[1].pulse(), tx('Methods are chosen to work on **this audience**.')]); }

scene('Write the purpose as a sentence');
{ const c = stage(270), b = [c.box(250, 40, 480, 64, 'The writer wants', { c: 'k', fs: 25 }), c.box(250, 128, 480, 74, '<b>whom?</b><small>the audience</small>', { c: 'h', fs: 25 }), c.box(250, 222, 480, 74, '<b>to think, feel or do what?</b>', { c: 'v', fs: 25 })];
  say('To persuade is not enough, because it does not say whom, or of what.', bad('To persuade the reader.'));
  say('Use this pattern. The writer wants, | whom, | to think, feel or do what.', ...b);
  say('For example: the writer wants parents to feel uneasy about their own phone use. | It names the audience, the feeling and the target.', good('The writer wants [h:parents] to [v:feel uneasy about their own phone use].'), null); }

mistake('book-open-text', 'The common mistake is to retell the article.', 'First the writer says that nobody gets lost. Then they talk about their nephew.', 'Do not report what the text says. | Explain how it affects the audience.', 'The writer begins with a nephew who does not know how to use the sun for direction, so the reader first laughs at someone else.');

exam('Based on PreBac 2026, Part 2', 'Read the opening of the column “Nobody gets lost any more”. Identify genre, audience, purpose and tone.', 'Exam task. Read the opening of the column Nobody gets lost any more, which was written for this course. Identify its genre, audience, purpose and tone.');
{ const p = passage(['Last Sunday my nephew … asked me {1:what the sun was for}. … he wanted to know {2:which app that was}.'], { src: 'column written for this course', wrap: 1, size: 26 });
  p.read();
  say('Genre: a humorous opinion column. | Audience: people who use a navigation app. | Tone: teasing, and later serious.', [p.mark(1, 'f'), p.mark(2, 'f'), ls('Genre: **humorous opinion column**')], ls('Audience: **people who use a navigation app**'), ls('Tone: **teasing**, later serious'));
  say('Purpose: to make them put the phone away, once a week.', ls('Purpose: **put the phone away once a week**')); }
scene('Model answer');
model('Purpose', 'The writer wants people who follow their phones without thinking to notice what they no longer see, and to walk without a map once a week.');

remember(['Remember the five: genre, audience, purpose, context, tone.', '**Genre, audience, purpose, context, tone.**'], ['Write the purpose in full: whom, and to think, feel or do what.', 'Purpose: **whom**, to **think, feel or do what**.'], ['Explain how the text works. Do not retell it.', 'Explain **how**. Do not retell.']);
