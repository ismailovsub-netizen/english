// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 1: poetry', 'Speaker, tone and mood');
{ const c = stage(200); say('Speaker, tone and mood. | You will learn the difference between them, and exact words for tone.', stag(.4, c.icon('mic-vocal', 90, 100, 110, { c: 'b' }), c.icon('drama', 250, 100, 120, { c: 'f' }), c.icon('heart', 410, 100, 110, { c: 'v' }))); }

scene('Three different things');
{ const c = stage(400), po = c.person(70, 80, 'poet', { c: 'm' }), sp = c.person(250, 80, 'speaker', { c: 'b' }), li2 = c.person(430, 80, 'listener', { c: 'm' }), re = c.person(250, 300, 'reader', { c: 'v' });
  say('The poet creates a voice. This voice is the speaker. | The speaker may not agree with the poet.', [po, after(.6, [c.link(po, sp, '', { c: 'm' }), after(.4, sp)])], tx('**Speaker**: the voice that the poet creates.'));
  say('Tone is the speaker’s attitude to the subject.', [li2, c.link(sp, li2, 'tone', { c: 'b' }), tx('[b:Tone]: the **speaker’s** attitude.')]);
  say('Mood is the feeling that the poem produces in the reader.', [re, c.link(sp, re, 'mood', { c: 'v', at: 'e' }), tx('[v:Mood]: what the **reader** feels.')]); }

scene('Tone and mood can differ');
{ const c = stage(280), a = c.box(125, 120, 230, 200, '', { c: 'b' }), b = c.box(375, 120, 230, 200, '', { c: 'v' });
  say('Take a speaker who describes a murder cheerfully.', stag(.4, [a, c.icon('smile', 125, 92, 100, { c: 'b' })]));
  say('The tone is cheerful. | The mood is disturbing.', c.label(125, 184, 'tone: cheerful', { c: 'b' }), [b, c.icon('frown', 375, 92, 100, { c: 'v' }), c.label(375, 184, 'mood: disturbing', { c: 'v' })]);
  say('The gap between the two is often the point of the poem. So write about it.', tx('The **gap** is often the point.')); }

scene('Questions about the speaker');
art('user:b', 'users:h', 'clock:v', 'eye-off:x');
say('Ask four questions. | Who speaks? A person, a group, or an unnamed observer? | To whom? A lover, a dead person, the reader, or nobody? | When? During the event, or later, from memory? | And what does the speaker not understand?', null, ls('**Who** speaks?', 1), ls('**To whom**?', 2), ls('**When**: during, or later?', 3), ls('What does the speaker **not understand**?', 4));

scene('Exact words for tone');
{ const t = table([['sad', '**elegiac** (mourning), **rueful** (gentle regret), **bleak** (no hope)'], ['angry', '**indignant** (at injustice), **bitter**, **scathing** (very critical)'], ['happy', '**exultant** (after a success), **tender**, **playful**'], ['funny', '**wry** (dry humour), **satirical** (mocks to criticise)']], { size: 22 });
  say('Sad is too general. | Elegiac means mourning. Rueful means regretting gently. Bleak means without hope.', null, t.row(0));
  say('Angry is too general. | Indignant means angry at injustice. Scathing means very critical.', null, t.row(1));
  say('For happy: | exultant is very happy after a success. Or use tender, or playful.', null, t.row(2));
  say('For funny: | wry is dry humour. Satirical means mocking something in order to criticise it.', null, t.row(3)); }

mistake('frown', 'The common mistake is one word for the whole poem.', 'The tone of the poem is sad.', 'Name the first tone, the later tone, and the place where it changes.', 'The tone moves from pleading to generous at line 9.');

exam('Based on PreBac 2026, Part 1', 'How does the tone change in “The Darkling Thrush”?', 'Exam question. How does the tone change in The Darkling Thrush?');
{ const g = graph({ x: [0, 33], y: [-1.2, 10], h: 270, axes: false }), y = x => x < 15 ? 2.2 - x * .06 : x < 19 ? 1.3 + (x - 15) ** 2 * .3 : 6.1 + .3 * Math.sin((x - 19) * .9);
  say('In lines one to sixteen, the speaker calls the land a corpse, and himself fervourless, which means without energy. | The tone is bleak.', [g.fn(y, 'b', { a: 1, b: 16, d: 3 }), g.label(1.5, -.4, 'line 1', { c: 'm', at: 'e' }), g.label(32, -.4, 'line 32', { c: 'm', at: 'w' })], [g.label(7, 3.6, 'bleak', { c: 'b' }), ls('1–16: ‘corpse’, ‘fervourless’. **Bleak.**')]);
  say('At line seventeen, a voice arises at once. The bird sings.', [g.vl(17, 'line 17', { c: 'x', at: 'nw' }), ls('17: ‘At once a voice arose’')]);
  say('In lines 25 to 32, he could think that there is hope, but he is unaware of it. | The tone is wondering, but still doubtful.', g.fn(y, 'h', { a: 16, b: 32, d: 3 }), [g.label(25.5, 7.6, 'wondering, doubtful', { c: 'h' }), ls('25–32: ‘could think’, ‘unaware’. **Wondering, doubtful.**')]); }
scene('Model answer');
model('Answer', 'The tone changes from bleak to cautiously hopeful at line 17, but the modal verb ‘could’ (29) shows that the speaker is not convinced.');
say('The answer names two tones, | the place of the change, | and one word as evidence.', ls('**two** tones'), ls('the **place** of the change'), ls('**one word** as evidence'));

remember(['Remember: the speaker is not the poet.', 'The **speaker** is not the poet.'], ['Tone belongs to the speaker. Mood belongs to the reader.', '**Tone**: speaker. **Mood**: reader.'], ['Say where the tone changes, and use exact words.', 'Say **where** the tone changes, in exact words.']);
