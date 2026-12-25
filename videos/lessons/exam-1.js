// accent #ffb27a
// use english/icons.js
// use english/english.js
title('The exam', 'The three parts of the exam');
{ const c = stage(210); say('The English exam. | You will learn what the three parts ask for, how many marks each one gives, and what you can prepare.', stag(.35, c.icon('feather', 90, 105, 120, { c: 'b' }), c.icon('newspaper', 250, 105, 120, { c: 'h' }), c.icon('drama', 410, 105, 120, { c: 'v' }))); }

scene('What the exam is');
{ const c = stage(420), pg = [['b', 'Part 1'], ['h', 'Part 2'], ['v', 'Part 3']].map(([k, n], i) => { const x = 88 + i * 162; return [c.box(x, 96, 146, 180, '', { c: k, op: .1 }), c.label(x, 26, n, { c: k }), c.lines(x - 56, 52, 112, 9, { c: k, d: 1.4 })]; });
  say('You write three essays in one sitting.', stag(.35, ...pg));
  const bar = c.add('raw', { path: 'M20 262H480', c: 'k', w: 5, op: 0 }, 2);
  say('You have 240 minutes, | which is four hours.', [bar, c.icon('clock', 36, 226, 40, { c: 'k' }), after(.4, c.label(64, 226, '240 minutes', { at: 'e', c: 'k' }))]);
  const w = [138, 138, 184]; let x = 20; const bs = ['b', 'h', 'v'].map((k, i) => { const b = c.box(x + w[i] / 2, 330, w[i] - 6, 74, `<b>${[30, 30, 40][i]}</b><small>marks</small>`, { c: k, solid: 1, fs: 28 }); x += w[i]; return b; });
  say('Together the essays are worth 100 marks: | 30 for part one, | 30 for part two, | and 40 for part three.', null, ...bs);
  say('Unseen means that you have not read the text before the exam. | Parts one and two are unseen, | so 60 of the 100 marks come from new texts.', tx('**Unseen**: you have not read the text before the exam.'), [bs[0].pulse(), bs[1].pulse(), c.seg(20, 384, 290, 384, { c: 'x', w: 4 })], c.label(155, 404, '60 marks: unseen', { c: 'x' })); }

scene('Part 1: two poems');
{ const c = stage(300), a = c.box(120, 130, 190, 220, '', { c: 'b', op: .1 }), b = c.box(380, 130, 190, 220, '', { c: 'b', op: .1 });
  say('In part one you get two poems that you have not seen.', stag(.3, [a, c.label(120, 42, 'Poem A', { c: 'b' }), c.lines(45, 70, 130, 4, { c: 'b' }), c.lines(45, 140, 130, 4, { c: 'b' })], [b, c.label(380, 42, 'Poem B', { c: 'b' }), c.lines(305, 70, 130, 4, { c: 'b' }), c.lines(305, 140, 130, 4, { c: 'b' })]));
  say('You write one essay that compares them. | You say what both poems share, | and what is different.', [c.link(a, b, '', { c: 'k', both: 1 }), c.label(250, 268, 'one essay', { c: 'k' })], ls('What do they **share**?'), ls('What is **different**, and what does the difference show?')); }

scene('Part 2: an article or a speech');
{ const c = stage(270), w = c.person(70, 120, 'writer', { c: 'h' }), t = c.box(250, 110, 130, 160, '', { c: 'h', op: .1 }), r = [c.person(400, 92, '', { c: 'm', s: .7 }), c.person(455, 92, '', { c: 'm', s: .7 }), c.person(428, 150, 'readers', { c: 'm', s: .8 })];
  say('In part two you get one article or speech.', [w, after(.4, [t, c.lines(200, 46, 100, 10, { c: 'h' })])]);
  say('A writer or speaker wants an audience to think, feel or do something.', [c.link(w, t, '', { c: 'h' }), stag(.2, ...r), after(.7, c.seg(325, 110, 368, 110, { c: 'h', arrow: 1 }))]);
  say('You explain how the text tries to persuade them.', tx('Explain **how** the text tries to **persuade** its audience.'));
  say('You do not say whether you agree. | You analyse the method.', bad('I agree with the writer, because …'), good('The writer makes the reader feel responsible by …')); }

scene('Part 3: the set texts');
{ const c = stage(330), q1 = c.box(130, 45, 220, 64, 'Question (a)', { c: 'm' }), q2 = c.box(370, 45, 220, 64, 'Question (b)', { c: 'm' });
  say('Part three gives you two questions. | You choose one.', stag(.3, q1, q2), [q2.to({ o: .25 }, .5), q1.to({ c: 'v' }, .1), q1.pulse()]);
  const th = c.box(250, 145, 260, 60, 'Theme: <b>belonging</b>', { c: 'v', solid: 1 }), o = c.box(130, 260, 210, 96, '<i>Othello</i><small>William Shakespeare</small>', { c: 'v' }), n = c.box(370, 260, 210, 96, '<i>North and South</i><small>Elizabeth Gaskell</small>', { c: 'v' });
  say('Both questions are about the theme of the year. | Here, that theme is belonging.', null, th);
  say('You must discuss at least two set texts in detail. | This course uses Othello, | and North and South.', null, [c.link(th, o, '', { c: 'v' }), after(.3, o)], [c.link(th, n, '', { c: 'v' }), after(.3, n)]);
  say('One text is not enough, even if you know it very well.', bad('An essay on <i>Othello</i> only.')); }

scene('What you can prepare');
{ const rows = [['', 'New text', 'What you learn'], ['Part 1', 'yes', 'a method'], ['Part 2', 'yes', 'a method'], ['Part 3', 'no', 'quotations and ideas']], t = table(rows);
  say('In parts one and two the text is new, | so you cannot learn it. You learn a method: how to read, plan and write.', t.row(0), stag(.5, t.row(1), t.row(2)));
  say('In part three you know the books already, | so you learn quotations, ideas, and ways to compare the two books.', t.row(3), t.hot(3, 2, 'v'));
  say('Different preparation: practise the method on new texts, and memorise for the set texts.', [ls('Parts 1 and 2: **practise** on texts you have not read.'), after(1.4, ls('Part 3: **memorise** short quotations.'))]); }

scene('Example: plan a week');
{ const c = stage(300), hrs = [0, 1, 2, 3, 4].map(i => c.box(58 + i * 96, 50, 84, 64, '1 h', { c: 'm' }));
  say('You have five hours to revise this week. | How do you divide them? | Use the marks.', stag(.18, ...hrs), null, tx('Divide the time by the **marks**.'));
  const bar = (y, k, w, l) => [c.box(20 + w / 2, y, w, 50, l, { c: k, solid: 1 })];
  say('Part one gives 30 percent of the marks. 30 percent of five hours | is one and a half hours.', null, bar(130, 'b', 210, 'Part 1: 1.5 h'));
  say('Part two is the same, | one and a half hours.', null, bar(192, 'h', 210, 'Part 2: 1.5 h'));
  say('Part three gives 40 percent, | which is two hours.', null, bar(254, 'v', 280, 'Part 3: 2 h'));
  say('In the first three hours, write about new texts. | In the last two, learn quotations and plan questions.', ls('3 hours: plan or write about **new texts**'), ls('2 hours: **quotations** and question plans')); }

scene('Common mistake');
{ const c = stage(170), b1 = c.box(110, 80, 184, 124, '<b>40</b><small>marks from the books</small>', { c: 'v', fs: 34 }), b2 = c.box(348, 80, 276, 124, '<b>60</b><small>marks from new texts</small>', { c: 'x', fs: 34 });
  say('Many students revise only the books.', bad('I know both books by heart, so I am ready.'));
  say('Knowing the books helps with 40 marks. | The other 60 depend on practice with new texts.', b1, b2);
  say('So write at least one timed answer for each part before the exam.', good('I know the books, and I have written at least one **timed answer** for each part.')); }

remember(['Remember: three essays in 240 minutes. 30, 30 and 40 marks.', '**Three essays**, 240 minutes: 30 + 30 + 40 marks.'], ['60 marks come from texts that you have not seen. Practise the method.', '**60 marks** are unseen: practise the method.'], ['Part three needs at least two set texts, in detail.', 'Part 3: at least **two set texts** in detail.']);
