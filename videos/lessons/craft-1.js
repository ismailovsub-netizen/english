// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Reading and writing', 'How to read an unseen text');
{ const c = stage(210), p = c.box(170, 105, 150, 196, '', { c: 'f', op: .1 }); say('How to read an unseen text. | You will learn three readings, what to mark, and how to turn a mark into an idea.', [p, c.lines(112, 34, 116, 11, { c: 'f', d: 2 }), after(.6, c.icon('search', 325, 105, 130, { c: 'b' }))]); }

scene('Read three times');
{ const c = stage(400), f = { boxes: ['<b>Reading 1</b><small>What happens?</small>', '<b>Reading 2</b><small>What is the attitude?</small>', '<b>Reading 3</b><small>How is it done?</small>'].map((s, i) => c.box(250, 57 + i * 140, 470, 108, s, { c: 'bhv'[i], fs: 27 })) };
  say('Read the text three times, with a different question each time.', stag(.2, f.boxes[0], f.boxes[1], f.boxes[2]));
  say('First reading: what happens? | Who speaks, to whom, and about what? Do not look for techniques yet.', f.boxes[0].pulse(), tx('Who speaks, to whom, about what?'));
  say('Second reading: what is the attitude? | Is the speaker angry, calm, or amused? And where does that change?', [c.link(f.boxes[0], f.boxes[1]), f.boxes[1].pulse()], tx('What does the speaker feel, and where does it **change**?'));
  say('Third reading: how is it done? | Which words, images, sounds and structure create the effect?', [c.link(f.boxes[1], f.boxes[2]), f.boxes[2].pulse()], tx('Which words, images, sounds and structure create the effect?'));
  say('This order matters. You cannot explain how a text works until you know what it says.', [f.boxes[0].pulse(), after(1.6, f.boxes[1].pulse()), after(3, f.boxes[2].pulse())]); }

scene('Annotate');
{ const c = stage(330), pg = c.box(190, 165, 300, 310, '', { c: 'm', op: .08 });
  say('To annotate is to write short notes beside the text while you read.', [pg, c.lines(58, 40, 264, 5, { d: .9 }), after(.5, c.lines(58, 130, 264, 5, { d: .9 })), after(1, c.lines(58, 220, 264, 5, { d: .9 }))]);
  const n = (y, t, k) => c.label(356, y, t, { at: 'e', c: k, gap: 4 });
  say('Two or three words for each stanza or paragraph are enough. | For example: dead winter. | Then: bird sings. | Then: why joy?', null, n(68, 'dead winter', 'b'), n(158, 'bird sings', 'h'), n(248, 'why joy?', 'v'));
  say('These notes let you see the whole text at once, | and they show you where it changes.', tx('**Annotate**: two or three words for each part.'), c.seg(40, 208, 340, 208, { c: 'x', dash: 1, w: 3 })); }

scene('What to mark');
{ const c = stage(310), row = (y, ic, k, t, s) => [c.icon(ic, 52, y, 62, { c: k }), c.box(292, y, 392, 88, `<b>${t}</b><small>${s}</small>`, { c: k, fs: 25 })];
  say('Mark three kinds of detail. | Unusual: a word that you did not expect. | Repeated: a word, sound or pattern that returns. | Changed: a new tone, tense, person or line length.', null, row(50, 'zap', 'b', 'Unusual', 'a word you did not expect'), row(155, 'repeat', 'h', 'Repeated', 'a word, sound or pattern returns'), row(260, 'shuffle', 'v', 'Changed', 'new tone, tense, person, length'));
  say('Writers normally do these things for a reason, | so these are the best places to analyse.', null, tx('Writers do this for a reason. **Analyse here.**')); }

scene('Six areas to check');
{ const c = stage(420), A = [['target', 'meaning'], ['mic-vocal', 'speaker, tone'], ['eye', 'imagery'], ['quote', 'word choice'], ['layers', 'form, structure'], ['volume-2', 'sound']], it = A.map(([i, t], k) => { const x = 88 + (k % 3) * 162, y = 105 + (k > 2 ? 210 : 0), q = 'bhvbhv'[k]; return [c.box(x, y, 150, 190, '', { c: q, op: .12 }), c.icon(i, x, y - 22, 76, { c: q }), c.label(x, y + 62, `<span style="font-size:19px">${t}</span>`, { c: 'k' })]; });
  say('Before you plan, check that you have looked at six areas: | the meaning, | the speaker and the tone, | the imagery, | the choice of words, | the form and structure, | and the sound.', null, ...it);
  say('You will not use all six in your essay. The list stops you from missing an important one.', tx('Use the list to check. Do not write about all six.')); }

scene('Example: annotate a line');
{ const p = passage(['When Frost was {1:spectre-grey}'], { src: 'Thomas Hardy, “The Darkling Thrush”, line 2', gap: 54 });
  p.read(0, 1, '❝❞', 'This is line two of The Darkling Thrush, a poem set in the PreBac of 2026.');
  say('Which word is unusual? | Spectre. A spectre is a ghost.', null, p.tag(1, 'spectre = ghost', 'b'));
  say('What does it describe? | The colour of the frost.', null, ls('It describes the **colour of the frost**.', 1));
  say('What does it suggest? | Death. Something that is no longer alive.', null, ls('It suggests **death**.', 2));
  say('So what? | The speaker sees a dead world, before anything has happened in the poem.', null, ls('**So** the speaker sees a dead world before anything has happened.', 3));
  say('That last sentence is an idea about the poem. You can use it in an essay.', null); }

scene('Common mistake');
{ const c = stage(150), t = ['metaphor', 'capital letter', 'alliteration'].map((s, i) => c.box(84 + i * 166, 60, 154, 72, s, { c: 'x', fs: 20 }));
  say('The common mistake is to list devices.', [stag(.4, ...t), bad('There is a metaphor, a capital letter and alliteration in this poem.')]);
  say('Naming a device shows only that you recognise it. | The marks come from explaining its effect.', null, tx('Name the device, then explain its **effect**.'));
  say('So choose one detail and explain it. | Spectre-grey compares the frost with a ghost, so the winter landscape already suggests death.', [t[1].to({ o: .2 }, .4), t[2].to({ o: .2 }, .4), t[0].to({ c: 'h' }, .1)], good('‘Spectre-grey’ compares the frost with a ghost, so the winter landscape already suggests death.')); }

exam('Based on PreBac 2026, Part 1', 'Read these two lines. Mark one unusual detail and one repeated sound, and say what they suggest.', 'Exam task. Read two lines. Mark one unusual detail and one repeated sound, and say what they suggest.');
{ const p = passage(['In a {1:full-hearted} evensong', 'Of joy {2:illimited}'], { src: '“The Darkling Thrush”, 19–20', gap: 52 });
  p.read(0, 2);
  say('Full-hearted is unusual, because it describes a person who gives everything, and here it describes a bird. | It suggests that the bird holds nothing back.', p.tag(1, 'usually said of a person', 'b'), ls('The bird **holds nothing back**.'));
  say('Illimited means without limits. | It repeats the same idea: the joy has no end.', p.tag(2, 'without limits', 'h'), ls('The joy **has no limit**.'));
  say('For a repeated sound, look at the letter l. | Full, illimited: the l sound is soft and long, so the reader has to slow down on the word for endless joy.', null, ls('Repeated **l**: a long, soft sound slows the reader on the word for endless joy.'));
  scene('Model answer'); say('Now write one sentence, with a short quotation from each line.', tx('Two short quotations, one idea.')); model('Answer', 'Hardy gives the bird a ‘full-hearted’ song of joy ‘illimited’, so its happiness has no limit in a landscape that seems dead.'); say('The quotations prove the idea. | The last part says what the idea means for the whole poem.', null, ls('The last part links the detail to the **whole poem**.')); }

remember(['Remember: read three times. What happens, what is the attitude, how is it done.', 'Read three times: **what happens**, **what attitude**, **how**.'], ['Mark what is unusual, repeated or changed.', 'Mark what is **unusual**, **repeated** or **changed**.'], ['Do not list devices. Explain the effect of one detail.', 'Explain the **effect** of a detail. Do not list devices.']);
