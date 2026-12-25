// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 1: poetry', 'Lines, stanzas and the turn');
{ const c = stage(210); say('Lines, stanzas and the turn. | You will learn how a poet uses the end of a line, a pause and a change of direction.', [c.lines(60, 20, 380, 4, { gap: 20, t: 10, c: 'b' }), after(1, c.lines(60, 125, 380, 4, { gap: 20, t: 10, c: 'v' }))]); }

scene('Form and structure');
{ const c = stage(250), a = c.box(125, 100, 230, 170, '<b>Form</b><small>the type of poem and its fixed features, such as 14 lines</small>', { c: 'b', fs: 28 }), b = c.box(375, 100, 230, 170, '<b>Structure</b><small>the order in which the poem gives its ideas</small>', { c: 'h', fs: 28 });
  say('Form is the type of poem, and its fixed features, such as 14 lines. | Structure is the order in which the poem gives its ideas.', a, b);
  say('For both, ask one question: why does this arrangement suit this subject?', tx('Ask: **why** does this arrangement suit this **subject**?')); }

scene('The end of a line');
{ const p = passage(['In every Infant’s cry of fear, {1:‖}'], { src: 'Blake, “London”, 6', gap: 40 }), q = passage(['Had chosen thus to fling his {1:soul}', '{2:Upon} the growing gloom.'], { src: 'Hardy, “The Darkling Thrush”, 23–24', gap: [6, 40] });
  say('An end-stopped line has a pause at its end. | It sounds complete.', p.all(1.2), [p.tag(1, 'pause', 'b'), tx('**End-stopped**: a pause at the end. Complete.')]);
  q.read(0, 2, '❝❞', 'In enjambment, the sentence continues into the next line, without a pause.');
  say('The first word of the new line gets extra attention. | Here the sentence goes over the end of the line, as the bird throws its song outwards.', q.mark(2, 'h'), [q.note(2, 'no pause before this word', 'h'), tx('**Enjambment**: the sentence continues.')]); }

scene('A pause inside a line');
{ const p = passage(['Farewell! {1:‖} Othello’s occupation’s gone!'], { src: 'Othello, 3.3', gap: 40 }), c = stage(110);
  p.read(0, 1, '❝❞', 'A caesura is a strong pause inside a line.');
  say('The pause stands between farewell, and the reason for it. | It separates two ideas, and it makes the reader wait.', p.tag(1, 'caesura', 'x'), tx('**Caesura**: a strong pause inside a line.'));
  say('When you find one, ask what is being interrupted, | and why at that moment.', c.icon('ban', 250, 52, 84, { c: 'x' }), tx('Ask: **what** is interrupted, and **why here**?')); }

scene('Stanzas');
{ const c = stage(420), B = [[2, 'couplet', 'b'], [4, 'quatrain', 'h'], [6, 'sestet', 'v'], [8, 'octave', 'x']]; let y = 6; const it = B.map(([n, t, k]) => { const r = [c.lines(20, y + 4, 230, n, { gap: 14, t: 8, c: k }), after(.3, c.label(290, y + n * 7, `<span style="font-size:25px">${n} lines: ${t}</span>`, { c: k, at: 'e' }))]; y += n * 14 + 32; return r; });
  say('A stanza is a group of lines, separated by a space. | Two lines are a couplet. | Four are a quatrain. | Six are a sestet. | Eight are an octave.', tx('**Stanza**: a group of lines, separated by a space.'), ...it); }

scene('The volta, or turn');
{ const c = stage(290), a = c.box(250, 65, 470, 110, 'first part: a situation, a wish, a question', { c: 'b', fs: 23 }), b = c.box(250, 225, 470, 110, 'second part: often the main idea', { c: 'v', fs: 23 }), w = c.box(250, 145, 330, 46, 'but, yet, so, now', { c: 'f', solid: 1, fs: 23 });
  say('A volta, or turn, is the point where the argument, the tone or the subject changes.', [a, after(.5, b)]);
  say('Look for the words but, yet, so or now, | or for a new stanza, or a new tense.', w, tx('Also: a new **stanza** or a new **tense**.'));
  say('The part after the turn often contains the main idea.', [b.pulse(), tx('After the turn: often the **main idea**.')]); }

mistake('ruler', 'The common mistake is to count, and not explain.', 'The poem has 14 lines and is written in three sentences.', 'A number is useful only when it helps to explain an idea.', 'The poem uses eight lines to ask for remembrance and six to give permission to forget.');

exam('Based on PreBac Part 1', 'Where is the turn in Christina Rossetti’s “Remember”, and what does it change?', 'Exam question. Where is the turn in Christina Rossetti’s poem, Remember, and what does it change?');
{ const p = passage(['{1:Yet} if you should forget me for a while', 'And afterwards remember, {2:do not grieve}'], { src: 'Christina Rossetti, “Remember”, 9–10', gap: [40, 40] });
  p.read(0, 2, '«»');
  say('In lines one to eight, the speaker tells the lover to remember her.', ls('1–8: “remember me”'));
  say('In line nine, the word yet marks the turn.', [p.tag(1, 'the turn', 'f'), ls('9: **‘Yet’**')]);
  say('In lines nine to fourteen, she allows the lover to forget her.', [p.tag(2, 'she gives permission', 'h'), ls('9–14: permission to **forget**')]); }
scene('Model answer');
model('Answer', 'The volta at ‘Yet’ (9) changes an instruction into a permission. The speaker moves from her own wish to the lover’s happiness.');

remember(['Remember: enjambment continues the sentence. A caesura stops it.', '**Enjambment** continues. **Caesura** stops.'], ['Find the turn. The main idea often follows it.', 'Find the **turn**: the main idea often follows.'], ['Explain every number that you give.', '**Explain** every number that you give.']);
