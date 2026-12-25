// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 1: poetry', 'Sonnets and other forms');
{ const c = stage(210); say('Sonnets and other forms. | You will learn to recognise the two main kinds of sonnet, and five other forms.', c.lines(110, 8, 280, 14, { gap: 14, t: 8, c: 'f', d: 2.4 })); }

scene('What a sonnet is');
{ const c = stage(300), L = c.lines(70, 14, 300, 14, { gap: 20, t: 10, c: 'b', d: 2.4 });
  say('A sonnet is a poem of 14 lines, | usually in iambic pentameter.', [L, tx('**Sonnet**: 14 lines, usually iambic pentameter.')], c.label(400, 145, '14', { c: 'f', at: 'e', gap: 0 }));
  say('There are two main types. The number of lines is the same. | The difference is how they are divided.', null, tx('Two types: the **division** is different.')); }

const son = (x, parts) => c => { let y = 40; return parts.map(([n, k, r]) => { const h = n * 24, b = c.box(x, y + h / 2, 210, h, r, { c: k, fs: 22 }); y += h + 8; return b; }); };
scene('Petrarchan sonnet');
{ const c = stage(390), [o, s] = son(130, [[8, 'b', '<b>Octave</b><small>ABBA ABBA</small>'], [6, 'v', '<b>Sestet</b><small>CDCDCD or CDECDE</small>']])(c);
  say('The Petrarchan sonnet has two parts. | The octave is the first eight lines, rhymed A B B A, A B B A. It gives a situation or a problem.', null, [o, c.label(260, 130, 'situation, problem', { c: 'b', at: 'e' })]);
  say('The sestet is the last six lines. | It answers the first part, or changes it.', s, c.label(260, 315, 'answer or change', { c: 'v', at: 'e' }));
  say('The turn is normally at line nine.', [c.seg(16, 236, 250, 236, { c: 'x', w: 4 }), c.label(262, 236, 'turn: line 9', { c: 'x', at: 'e' }), tx('Turn: normally **line 9**.')]);
  say('Rossetti’s Remember, and Wordsworth’s poem composed upon Westminster Bridge, are Petrarchan.', tx('“Remember”; “Composed upon Westminster Bridge”')); }

scene('Shakespearean sonnet');
{ const c = stage(415), B = son(130, [[4, 'b', '<b>ABAB</b>'], [4, 'h', '<b>CDCD</b>'], [4, 'b', '<b>EFEF</b>'], [2, 'v', '<b>GG</b>']])(c);
  say('The Shakespearean sonnet has three quatrains. | They develop one idea in stages.', stag(.5, B[0], B[1], B[2]), c.label(260, 190, 'one idea, in stages', { c: 'b', at: 'e' }));
  say('Then it has a final couplet, two lines that rhyme with each other. | The couplet gives a conclusion, or reverses what came before.', B[3], [c.label(260, 376, 'conclusion or reversal', { c: 'v', at: 'e' }), tx('Final **couplet**: conclusion or reversal.')]);
  say('Shakespeare’s Sonnet 71 is this type.', tx('Example: “Sonnet 71”')); }

scene('Other forms');
{ const c = stage(470), B = col3(c, ['<b>Ballad</b><small>tells a story, usually in quatrains</small>', '<b>Lyric</b><small>short: the feelings of one speaker</small>', '<b>Elegy</b><small>mourns a death or a loss</small>', '<b>Ode</b><small>praises or addresses a subject</small>', '<b>Dramatic monologue</b><small>a character speaks to a silent listener</small>'], { h: 82, gap: 10, fs: 24 });
  say('A ballad tells a story, usually in quatrains. | A lyric is a short poem that expresses the feelings of one speaker. | An elegy mourns a death, or a loss. | An ode is a serious poem that praises or addresses a subject. | In a dramatic monologue, a character speaks to a silent listener.', ...B);
  say('Hardy’s Darkling Thrush has features of an elegy, | because it describes the end of a century as a death.', B[2].pulse(), tx('“The Darkling Thrush”: features of an **elegy**.')); }

mistake('flag', 'The common mistake is to name the form, and stop.', 'This poem is a sonnet, which is about love.', 'Explain what the division of the poem does. | For Rossetti:', 'The sestet answers the octave: a request to be remembered becomes permission to forget.');

exam('Based on PreBac Part 1', 'Identify the form of Shakespeare’s “Sonnet 71” and explain what the last two lines add.', 'Exam question. Identify the form of Shakespeare’s Sonnet 71, and explain what the last two lines add.');
{ const p = passage(['Lest the wise world should look into your {1:moan},', 'And {2:mock you} with me after I am {3:gone}.'], { src: 'William Shakespeare, “Sonnet 71”, 13–14', gap: [10, 40] });
  p.read();
  say('Count: 14 lines. It is a sonnet. | The last two lines rhyme with each other: moan, gone, in Shakespeare’s pronunciation. It is Shakespearean.', ls('14 lines: a **sonnet**.', 1), [p.mark(1, 'v'), p.mark(3, 'v'), ls('Last two lines rhyme: **Shakespearean**.', 2)]);
  say('What does the couplet add? | A new reason to forget him. Other people might mock the lover.', null, [p.tag(2, 'a new reason', 'h'), ls('The couplet adds a **new reason**.', 3)]); }
scene('Model answer');
model('Answer', 'The final couplet changes the reason for forgetting. The speaker now fears that other people will hurt the lover, so the order to forget becomes a form of protection.');

remember(['Remember: Petrarchan is eight and six, with a turn at line nine.', 'Petrarchan: **8 + 6**, turn at line 9.'], ['Shakespearean is three quatrains and a couplet.', 'Shakespearean: **4 + 4 + 4 + 2**.'], ['Explain what the last part does to the first.', 'Explain what the **last part** does to the first.']);
