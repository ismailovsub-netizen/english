// accent #ffb27a
// use english/icons.js
// use english/english.js
title('The exam', 'How to use the 240 minutes');
{ const c = stage(210); say('How to use the 240 minutes. | You will learn how long to spend on each part, how to divide that time, and what to do when you are late.', c.icon('alarm-clock', 250, 105, 170, { c: 'f' })); }

scene('Time follows the marks');
{ const c = stage(330), T = [['b', 30, 72], ['h', 30, 72], ['v', 40, 96]], m = [], t = []; let x = 10; T.forEach(([k, a, b], i) => { const w = a * 4.8; m.push(c.box(x + w / 2, 80, w - 6, 76, `<b>${a}</b><small>marks</small>`, { c: k, fs: 26 })); t.push(c.box(x + w / 2, 240, w - 6, 90, `<b>${b}</b><small>minutes</small>`, { c: k, solid: 1, fs: 30 })); x += w; });
  say('The exam gives 100 marks in 240 minutes. | Parts one and two give 30 marks each, and part three gives 40.', c.label(12, 22, '100 marks', { at: 'e', gap: 0 }), stag(.3, ...m));
  say('Divide the time in the same way. | 30 percent of 240 is 72 minutes for part one, | and 72 minutes for part two.', c.label(12, 172, '240 minutes', { at: 'e', gap: 0 }), t[0], t[1]);
  say('40 percent of 240 | is 96 minutes for part three.', null, t[2]);
  say('This is a suggestion, not an exam rule. But it gives every mark the same amount of time.', tx('30% → **72 min**, 40% → **96 min**.')); }

scene('Inside 72 minutes');
{ const c = stage(412), P = [['Read and mark the text', 15, 'b'], ['Thesis and plan', 5, 'f'], ['Write', 45, 'h'], ['Check', 7, 'v']], bs = []; let y = 4; const H = [84, 52, 180, 58]; P.forEach(([n, m, k], i) => { bs.push([c.box(300, y + H[i] / 2, 380, H[i], `${n}`, { c: k, fs: 25 }), c.label(92, y + H[i] / 2, `<b style="color:inherit">${m} min</b>`, { c: k, at: 'w', gap: 0 })]); y += H[i] + 8; });
  say('Each part of 72 minutes has four stages. | First, 15 minutes to read and mark the text. Everything later depends on this.', null, bs[0]);
  say('Then five minutes for a thesis, and a plan of one line for each paragraph.', bs[1]);
  say('Then 45 minutes to write.', bs[2]);
  say('And seven minutes to check for errors and missing words.', bs[3]);
  say('For part three, the numbers are larger: about 15 to plan, 70 to write, and 10 to check.', tx('Part 3: plan **15**, write **70**, check **10**.')); }

scene('Why the plan is worth five minutes');
{ const c = stage(300), a = c.person(60, 70, '', { c: 'x', s: .8 }), b = c.person(60, 220, '', { c: 'h', s: .8 }); const w = (y, k, n) => c.add('raw', { path: n, c: k, w: 5, op: 0 }, 2.4);
  say('Two students write the same essay. | The first has no plan. The ideas change direction, and one idea comes twice.', [a, b], w(0, 'x', 'M120 70C170 10 200 130 250 70S300 0 330 80S250 130 290 60S400 110 470 70'));
  say('The second writes a thesis first, | and one line for each paragraph. | The essay goes directly to the conclusion.', c.box(150, 220, 72, 60, 'plan', { c: 'h', fs: 20 }), null, c.seg(192, 220, 480, 220, { c: 'h', w: 5, arrow: 1, d: 1.4 }));
  say('Without a plan, you decide the order while you write. | That takes longer, and it often repeats an idea.', null, tx('A plan **saves** time.')); }

mistake('pen-line', 'The common mistake is to start writing without a plan.', 'I have no time to plan, so I will start writing.', 'Use five minutes. Write a thesis, | and one line for each paragraph.', 'I use five minutes for a **thesis** and one line for each paragraph.');

exam('Exam skill, all parts', 'It is minute 80. You are still writing Part 1, and one paragraph is missing. What do you do?', 'Here is an exam situation. It is minute 80. You are still writing part one, and one paragraph is missing. What do you do?');
{ const c = stage(120), g = c.add('raw', { path: 'M10 50H490', c: 'm', w: 6, op: 0 }, .8), d = c.dot(12, 50, '', { c: 'x', r: 9 });
  say('Part one should end at minute 72. | You are eight minutes late.', [g, c.seg(158, 30, 158, 70, { c: 'h', w: 4 }), c.label(158, 84, 'minute 72', { c: 'h' }), d], [d.to({ x: 175 }, 1.2), after(1, c.label(182, 18, 'now: 80', { c: 'x', at: 'e' }))]);
  say('Step one: write one sentence that states the missing point.', ls('Write **one sentence** with the missing point.', 1));
  say('Step two: write a conclusion of two sentences.', ls('Write a conclusion of **two sentences**.', 2));
  say('Step three: start part two.', [ls('**Start Part 2.**', 3), d.to({ x: 200 }, 1)]); }
scene('Why you should move on');
{ const g = graph({ x: [-6, 110], y: [-5, 34], h: 330, xt: [[72, '72']], yt: [30], names: ['\\text{min}', ''] }), f = x => 30 * (1 - Math.exp(-x / 26));
  say('This curve shows the idea. It is a sketch, not a measurement. | At the beginning of an essay, the marks rise quickly.', [g.fn(f, 'b', { a: 0, b: 105 }), g.label(20, 31, 'marks', { c: 'b' })], g.fn(f, 'h', { a: 0, b: 25, w: 8 }));
  say('At the end, every extra minute adds less.', g.fn(f, 'x', { a: 72, b: 105, w: 8 }));
  say('So the first marks of part two are easier to earn than the last marks of part one.', tx('The [h:first] marks of a new essay are easier than the [x:last] marks of an old one.')); }

remember(['Remember: 72 minutes, 72 minutes, and 96 minutes.', 'Time: **72**, **72**, **96** minutes.'], ['In each part: read, plan, write, check.', 'Read 15, plan 5, write 45, check 7.'], ['When you are late, finish in a few sentences and start the next part.', 'Late? Finish in a few sentences and **move on**.']);
