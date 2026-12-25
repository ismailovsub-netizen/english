// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Part 1: poetry', 'Rhythm and metre');
{ const c = stage(200); say('Rhythm and metre. | You will learn to hear the stresses in a line, name the pattern, and explain why it matters.', c.beat([['', 0], ['', 1], ['', 0], ['', 1], ['', 0], ['', 1], ['', 0], ['', 1]], { H: 120, y: 30, c: 'f' })); }

scene('Syllables and stress');
{ const c = stage(230), b = c.beat([['win', 1], ['ter', 0]], { x: 90, w: 320, H: 110, y: 20, fs: 32 });
  say('A syllable is one unit of sound. | Winter has two: win, ter.', b, tx('**Syllable**: one unit of sound. *win-ter* has two.'.replace(/\*win-ter\*/, '<i>win-ter</i>')));
  say('In English, some syllables are said with more force. | These are stressed. In winter, the first syllable is stressed.', null, [b.pulse(), tx('**Stressed**: said with more force. Tall bar = stressed.')]);
  say('Rhythm is the pattern of stressed and unstressed syllables. | When a rhythm repeats regularly, it is called metre.', tx('**Rhythm**: the pattern of stresses.'), tx('**Metre**: a rhythm that repeats regularly.')); }

scene('Hear a line');
{ const p = passage(['I wander thro’ each charter’d street'], { src: 'William Blake, “London”, line 1' }), c = stage(230), b = c.beat([['I', 0], ['wan', 1], ['der', 0], ['thro’', 1], ['each', 0], ['char', 1], ['ter’d', 0], ['street', 1]], { H: 90, y: 30, d: 3.4 });
  p.read(0, 1, '❝❞', 'Listen to this line by William Blake.');
  say('Now look at the stresses. | I wander through each chartered street.', null, b);
  say('Weak and strong alternate, | four times.', null, c.feet(b, [2, 2, 2, 2]));
  say('To find the stresses yourself, say the line aloud and tap the table on the strong syllables.', tx('Say the line aloud. **Tap** on the strong syllables.')); }

scene('Four kinds of foot');
{ const c = stage(400), D = [['iamb', [['be', 0], ['low', 1]], 8, 10, 'b'], ['trochee', [['win', 1], ['ter', 0]], 262, 10, 'h'], ['anapaest', [['in', 0], ['ter', 0], ['rupt', 1]], 8, 215, 'v'], ['dactyl', [['mer', 1], ['ri', 0], ['ly', 0]], 262, 215, 'x']].map(([n, s, x, y, k]) => [c.label(x + 115, y + 14, n, { c: k }), c.beat(s, { x: x + 10, y: y + 38, w: 210, H: 82, c: k, fs: 24, d: 1 })]);
  say('A foot is the smallest group of syllables that repeats.', tx('**Foot**: the smallest group that repeats.'));
  say('An iamb is weak, strong: below. | It is the most common foot in English, and it is close to normal speech.', D[0], tx('[b:Iamb]: close to normal speech.'));
  say('A trochee is strong, weak: winter. | It starts with force.', D[1], tx('[h:Trochee]: starts with force.'));
  say('An anapaest is weak, weak, strong: interrupt. | It moves quickly.', D[2], tx('[v:Anapaest]: moves quickly.'));
  say('A dactyl is strong, weak, weak: merrily.', D[3]); }

scene('Name a line');
{ const t = table([['3 feet', '**trimeter**'], ['4 feet', '**tetrameter**'], ['5 feet', '**pentameter**']]), c = stage(190), b = c.beat([['She', 0], ['loved', 1], ['me', 0], ['for', 1], ['the', 0], ['dan', 1], ['gers', 0], ['I', 1], ['had', 0], ['passed', 1]], { H: 70, y: 14, fs: 18, d: 3 });
  say('To name a line, count the feet. | Three is trimeter, | four is tetrameter, | five is pentameter.', null, t.row(0), t.row(1), t.row(2));
  say('This line is from Othello. | She loved me for the dangers I had passed.', null, b);
  say('Five feet, | and each foot is an iamb. | So this is iambic pentameter: ten syllables.', c.feet(b, [2, 2, 2, 2, 2]), null, [t.hot(2, 1, 'f'), tx('**Iambic pentameter**: five iambs, ten syllables.')]);
  say('Iambic pentameter without rhyme is called blank verse. | Verse with no regular metre and no regular rhyme is free verse.', tx('**Blank verse**: iambic pentameter, no rhyme.'), tx('**Free verse**: no regular metre or rhyme.')); }

scene('What metre can show');
{ const c = stage(290), a = c.beat([['', 0], ['', 1], ['', 0], ['', 1], ['', 0], ['', 1], ['', 0], ['', 1]], { H: 80, y: 20, c: 'b' }), b = c.beat([['', 0], ['', 1], ['', 0], ['', 1], ['', 1], ['', 1], ['', 0], ['', 1]], { H: 80, y: 165, c: 'v' });
  say('A regular metre creates an expectation. | It can sound calm, controlled, or like a song.', a, tx('Regular: calm, controlled, like a hymn or a song.'));
  say('When the pattern breaks, the reader notices. | Look at the meaning at exactly that point.', [b, after(2.2, c.add('raw', { path: 'M246 156H311V254H246Z', c: 'x', w: 3.5, op: 0 }, .7))], tx('Broken pattern: read the **meaning** at that point.')); }

scene('Common mistake');
{ const c = stage(140), b = c.beat([['', 0], ['', 1], ['', 0], ['', 1], ['', 0], ['', 1], ['', 0], ['', 1]], { H: 90, y: 20, c: 'x' });
  say('The common mistake is to name the metre and stop.', [b, bad('The poem is written in iambic tetrameter and trimeter.')]);
  say('The name earns very little. | Explain what the pattern suggests, or why it changes at one word.', null, tx('After the name, write **what it suggests**.')); }

exam('Based on PreBac 2026, Part 1', 'How does the metre of “The Darkling Thrush” support its meaning?', 'Exam question. How does the metre of The Darkling Thrush support its meaning?');
{ const p = passage(['So little cause for carolings', 'Of such ecstatic sound'], { src: 'Thomas Hardy, 25–26', gap: [0, 0] }), c = stage(200), a = c.beat([['So', 0], ['lit', 1], ['tle', 0], ['cause', 1], ['for', 0], ['car', 1], ['ol', 0], ['ings', 1]], { H: 44, y: 6, fs: 17, c: 'b', d: 2.2 }), b = c.beat([['Of', 0], ['such', 1], ['ec', 0], ['stat', 1], ['ic', 0], ['sound', 1]], { H: 44, y: 106, fs: 17, c: 'h', d: 1.8, w: 372 });
  p.read();
  say('Step one: count. | The first line has four stresses. | The second line has three.', null, [a, ls('Count: [b:four] stresses, then [h:three].', 1)], b);
  say('Step two: check the pattern. | The whole poem alternates four and three.', null, ls('Pattern: 4, 3, 4, 3 in the whole poem.', 2));
  say('Step three: explain. Hymns, which are songs for church, often use this pattern. | It suits a poem in which a tired man hears an evensong, an evening church service.', null, ls('Explain: **hymns** use this pattern.', 3));
  scene('Model answer'); say('Now write the answer. Name the pattern, say what it recalls, and link it to a word in the poem.', stag(.8, ls('Name the pattern.', 1), ls('Say what it recalls.', 2), ls('Link it to a word.', 3))); model('Answer', 'The regular alternation of four and three stresses recalls a hymn, which prepares the reader for the word ‘Hope’ (31).'); }

remember(['Remember: say the line aloud, and mark the stressed syllables.', 'Say the line aloud. Mark the **stresses**.'], ['Name the foot and count the feet. Iambic pentameter is five iambs.', 'Name the **foot**, count the **feet**: iambic pentameter = five iambs.'], ['Then explain what the pattern suggests, or why it breaks.', 'Explain what the pattern **suggests**, or why it **breaks**.']);
