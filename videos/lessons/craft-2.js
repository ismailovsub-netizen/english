// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Reading and writing', 'From “I notice” to “this means”');
{ const c = stage(200), b = [0, 1, 2].map(i => c.box(90 + i * 160, 150 - i * 45, 140, 60 + i * 0, ['I notice', 'its effect', 'it means'][i], { c: 'bhv'[i], solid: 1, fs: 22 })); say('From I notice, to this means. | You will learn the three steps of analysis, and how to reach the last one.', stag(.4, ...b)); }

scene('Three steps');
{ const c = stage(400), f = flow(c, ['<b>I notice</b><small>a detail in the text</small>', '<b>Its effect</b><small>what the reader thinks or feels</small>', '<b>Its meaning</b><small>what the writer shows about people or society</small>'], { h: 108, gap: 34, cs: 'bhv', box: { fs: 27 } });
  say('To analyse is to explain how a detail creates meaning. | It has three steps.', tx('**Analyse**: explain how a detail creates meaning.'), null);
  say('Step one: I notice a detail in the text.', f[0]); say('Step two: its effect. What does it make the reader think or feel?', f[1]); say('Step three: its meaning. What does the writer show about people, or about society?', f[2]);
  say('If you stop after step one, you have described the text. | Step three earns the highest marks for content.', f.boxes[0].pulse(), [f.boxes[2].pulse(), tx('Step 3 earns the **highest** content marks.')]); }

scene('Ask “so what?”');
{ const c = stage(420), B = col3(c, ['The house is described as cold.', 'The reader feels uncomfortable in it.', 'Nobody in this family speaks openly.', 'Silence can end a marriage.'], { h: 72, gap: 42, cs: 'bhvv', fs: 24 });
  say('How do you reach step three? After each note, ask: so what?', B[0]);
  const q = i => c.label(270, 96 + i * 114, 'so what?', { c: 'x', at: 'e' });
  say('The house is described as cold. | So what? | The reader feels uncomfortable in it.', null, [q(0), c.link(B[0], B[1], '', { c: 'x' })], B[1]);
  say('So what? | It suggests that nobody in this family speaks openly.', [q(1), c.link(B[1], B[2], '', { c: 'x' })], B[2]);
  say('So what? | Silence can end a marriage.', [q(2), c.link(B[2], B[3], '', { c: 'x' })], B[3]);
  say('Stop when your answer is about people or ideas, and no longer about the technique.', tx('Stop when the answer is about **people** or **ideas**.')); }

mistake('megaphone', 'The common mistake is to use the word emphasises as an explanation.', 'The repetition of “am” emphasises the line.', 'Emphasises what? And why here? | Write what is emphasised, and why it matters at this point.', 'The repetition of “am” makes Iago contradict himself, so the audience learns that his public character is false.');

exam('Based on PreBac Part 3', 'Analyse this line in three steps.', 'Exam task. Analyse this line in three steps.');
{ const p = passage(['{1:I am} {2:not} what {3:I am}.'], { src: 'Iago, Othello 1.1', gap: 44 });
  p.read();
  say('Step one. I notice that Iago says I am twice, | and puts not between them. He denies his own statement.', [p.mark(1, 'b'), p.mark(3, 'b')], [p.tag(2, 'he denies himself', 'x'), ls('**I notice**: he denies his own statement.', 1)]);
  const c = stage(150), i = c.person(80, 72, 'Iago', { c: 'x', mask: 1 }), a = [0, 1, 2].map(k => c.person(290 + k * 80, 72, '', { c: 'm', s: .75 }));
  say('Step two. The audience hears this in the first scene. | So it will doubt everything that he says later.', [i, stag(.15, ...a), c.link(i, a[0], '', { c: 'x' })], ls('**Effect**: the audience will doubt everything he says.', 2));
  say('Step three. In this play, characters judge other people by how they appear. | Shakespeare shows that this appearance can be a deliberate lie.', null, ls('**Meaning**: an appearance can be a deliberate lie.', 3)); }
scene('Model answer');
model('Notice', 'Iago’s claim ‘I am not what I am’ (1.1) contradicts itself.', 'b');
model('Effect', 'Because he says this in the first scene, the audience doubts every honest word that follows.', 'h');
model('Meaning', 'Shakespeare suggests that appearance can be a deliberate lie, in a society that judges by appearance.', 'v');

remember(['Remember three steps: notice, effect, meaning.', '**Notice**, **effect**, **meaning**.'], ['Ask so what, until your answer is about people or ideas.', 'Ask **“so what?”** until the answer is about people or ideas.'], ['If you write emphasises, say what, and why here.', '“Emphasises”: say **what**, and **why here**.']);
