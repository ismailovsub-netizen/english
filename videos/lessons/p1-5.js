// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 1: poetry', 'Comparing two poems');
{ const c = stage(210); say('Comparing two poems. | You will learn how to find what a comparison shows, and how to arrange the essay.', stag(.5, c.circ(190, 105, 95, { c: 'b', op: .22 }), c.circ(310, 105, 95, { c: 'v', op: .22 }))); }

scene('What a comparison is for');
{ const c = stage(330); const a = c.circ(175, 150, 140, { c: 'b', op: .2 }), b = c.circ(325, 150, 140, { c: 'v', op: .2 });
  say('Begin with two lists. | What belongs only to poem A? | What belongs only to poem B? | And what do both poems share?', null, [a, c.label(100, 150, 'only A', { c: 'b' })], [b, c.label(400, 150, 'only B', { c: 'v' })], c.label(250, 150, 'both', { c: 'k' }));
  say('But the lists are only the first stage. | Now ask: what does the main difference show?', null, c.label(250, 312, 'What does the difference show?', { c: 'f' }));
  say('You explain what the comparison shows that one poem alone does not show. | The answer is your thesis.', tx('Explain what **one poem alone** does not show.'), tx('That answer is your **thesis**.')); }

scene('Where to look');
{ const c = stage(340), S = ['speaker', 'tone', 'imagery', 'sound', 'form', 'ending'].map((t, i) => c.box(88 + (i % 3) * 162, 75 + (i > 2 ? 170 : 0), 150, 140, '', { c: 'bhvbhv'[i] })), I = ['mic-vocal', 'drama', 'eye', 'audio-lines', 'layers', 'flag'].map((n, i) => c.icon(n, 88 + (i % 3) * 162, 58 + (i > 2 ? 170 : 0), 66, { c: 'bhvbhv'[i] })), L = ['speaker', 'tone', 'imagery', 'sound', 'form', 'ending'].map((t, i) => c.label(88 + (i % 3) * 162, 122 + (i > 2 ? 170 : 0), t));
  say('Compare the poems in six places: | the speaker, | the tone, | the imagery, | the sound, | the form, | and the ending.', null, ...S.map((s, i) => [s, I[i], L[i]]));
  say('The endings are especially useful, because each poet decides there what the reader keeps.', [S[5].pulse(), tx('Compare the **endings** first.')]); }

scene('Arrange the essay by idea');
{ const c = stage(290), A = [0, 1, 2].map(i => c.box(120, 70 + i * 40, 200, 34, '', { c: 'b', solid: 1 })), B = [0, 1, 2].map(i => c.box(120, 200 + i * 30, 200, 26, '', { c: 'v', solid: 1 })), R = [0, 1, 2].map(i => [c.box(325, 82 + i * 84, 96, 70, 'A', { c: 'b', solid: 1 }), c.box(427, 82 + i * 84, 96, 70, 'B', { c: 'v', solid: 1 })]);
  say('Do not write all of poem A, and then all of poem B. | The reader has to make the comparison, and you may run out of time before you compare anything.', stag(.12, c.label(120, 28, 'all A, then all B', { c: 'x' }), ...A, ...B), null);
  say('Put one idea in each paragraph, with both poems in it. | Then you make the comparison.', [c.label(376, 28, 'one idea, both poems', { c: 'h' }), stag(.3, ...R)], tx('One **idea** in each paragraph, with **both** poems.'));
  say('Three or four paragraphs are enough. For example: speaker, imagery, and structure.', tx('Three or four paragraphs are enough.')); }

mistake('list-checks', 'The common mistake is to list facts in turn.', 'Poem A uses a simile. Poem B uses a metaphor. Poem A has four stanzas. Poem B has one.', 'Compare what the choices do, | not only which choices were made.', 'Both poets personify London, but Wordsworth’s city is calm and Blake’s is injured.');

exam('Based on PreBac Part 1', 'Compare “London” by Blake with “Composed upon Westminster Bridge” by Wordsworth. What is your thesis?', 'Exam question. Compare London, by William Blake, with Composed upon Westminster Bridge, by William Wordsworth. What is your thesis?');
{ const t = table([['', '[b:Blake]', '[h:Wordsworth]'].map(col), ['place', 'in the street', 'on a bridge'], ['time', 'midnight', 'dawn'], ['senses', 'hears cries', 'sees a view'], ['river', '‘charter’d’', '‘at his own sweet will’']], { size: 22, board: 1 });
  say('Make the table. | Blake is in the street, Wordsworth is on a bridge. | It is midnight, and dawn. | Blake hears cries. Wordsworth sees a view. | Blake’s river is chartered, which means owned. Wordsworth’s river moves at his own sweet will. It is free.', [t.in, t.row(0)], t.row(1), t.row(2), t.row(3), t.row(4)); }
scene('What does it show?');
{ const c = stage(300), br = c.add('raw', { path: 'M20 110H480M60 110Q120 30 180 110M200 110Q260 30 320 110M340 110Q400 30 460 110', c: 'h', w: 5, op: 0 }, 1.4), w = c.person(120, 30, '', { c: 'h', s: .5 }), b = c.person(250, 220, 'Blake', { c: 'b', s: .8 }), P = [c.person(110, 226, '', { c: 'm', s: .6 }), c.person(390, 226, '', { c: 'm', s: .6 }), c.person(440, 226, '', { c: 'm', s: .6 })];
  say('Wordsworth sees no suffering, because he looks from above, and the people are asleep. | Blake hears it, because he walks among them.', [br, w, c.label(250, 30, 'Wordsworth', { c: 'h' })], [b, stag(.2, ...P)]);
  model('Thesis', 'Both poems suggest that a person’s judgement of a city depends on their position in it: Wordsworth admires London from a distance, while Blake condemns it from the street.'); }

remember(['Remember: list what is shared and what is different. Then ask what the difference shows.', 'What does the **difference show**? That is your thesis.'], ['One idea in each paragraph, with both poems.', 'One **idea** in each paragraph, **both** poems in it.'], ['Compare what the choices do.', 'Compare what the choices **do**.']);
