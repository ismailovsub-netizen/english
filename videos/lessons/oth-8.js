// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Othello', 'Symbols and language');
{ const c = stage(200); say('Symbols and language. | You will learn what the handkerchief means, which images return, and what a change from verse to prose shows.', c.icon('shirt', 110, 100, 105, { c: 'f' }), stag(.4, c.icon('rabbit', 250, 100, 105, { c: 'x' }), c.icon('scroll-text', 390, 100, 105, { c: 'b' }))); }

scene('Symbol and motif');
art('gem:f', 'repeat:v');
say('A symbol is an object that exists in the story, and also stands for an idea. | A motif is an image or a word that returns several times.', tx('**Symbol**: an object that stands for an idea.'), tx('**Motif**: an image or word that returns.'));

scene('The handkerchief');
{ const c = stage(400), S = [[90, 60, 'mother'], [250, 60, 'Othello', 'b'], [410, 60, 'Desdemona', 'h', { hair: 1 }], [410, 215, 'Emilia', 'h', { hair: 1 }], [250, 215, 'Iago', 'x', { mask: 1 }], [90, 215, 'Cassio', 'v'], [90, 365, 'Bianca', 'k', { hair: 1 }]].map(([x, y, n, k = 'k', o = {}]) => c.person(x, y, n, { c: k, s: .7, ...o })), L = S.slice(1).map((p, i) => c.link(S[i], p, '', { c: i < 2 ? 'h' : 'x' }));
  say('It stands for faithful love, but its meaning depends on who has it. | Othello’s mother owned it. He gives it to Desdemona. It means love and family.', null, [S[0], after(.6, [S[1], L[0]]), after(1.6, [S[2], L[1]])]);
  say('Desdemona drops it, and Emilia picks it up. | Emilia gives it to Iago. Now it is a tool for his plan. | He leaves it in Cassio’s room, as false proof. | Bianca is asked to copy it, and Othello sees it.', [S[3], L[2]], [S[4], L[3]], [S[5], L[4]], [S[6], L[5]]);
  say('So a private gift becomes public evidence.', tx('**Private gift**, then **public evidence**.')); }

scene('Three groups of images');
{ const c = stage(400), B = [['moon', 'black and white', 'k'], ['rabbit', 'animals', 'x'], ['flame', 'heaven and hell', 'f']].map(([n, t, k], i) => [c.icon(n, 60, 65 + i * 130, 76, { c: k }), c.box(300, 65 + i * 130, 380, 112, ['<b>Black and white</b><small>The cruellest character is a white Venetian.</small>', '<b>Animals</b><small>Iago in 1.1, then Othello in 4.1</small>', '<b>Heaven and hell</b><small>‘the more angel she, / And you the blacker devil!’ (5.2)</small>'][i], { c: k, fs: 25 })]);
  say('Black and white: characters connect black with evil, and white with good. | But the cruellest character is a white Venetian. | Animals: Iago uses them first. Later Othello uses them too. | Heaven and hell: Emilia calls Desdemona an angel, and Othello a devil.', B[0], null, B[1], B[2]); }

scene('Verse and prose');
{ const c = stage(200), a = c.box(125, 95, 230, 160, '', { c: 'b' }), b = c.box(375, 95, 230, 160, '', { c: 'x' });
  say('Verse is written in lines with a regular rhythm. | Prose is ordinary writing, without lines.', [a, c.lines(40, 45, 170, 5, { c: 'b', gap: 17 }), c.label(125, 160, 'verse: control', { c: 'b' })], [b, c.lines(285, 45, 180, 7, { c: 'x', gap: 12 }), c.label(375, 160, 'prose', { c: 'x' })]);
  say('At first, Othello speaks long, regular verse. | When he is upset in Act four, his verse breaks into prose, and short phrases.', tx('Act 1: long, regular **verse**.'), tx('Act 4: **prose** and short phrases.')); }

mistake('shirt', 'The common mistake is to name a symbol, and stop.', 'The handkerchief is a symbol of love.', 'Say how its meaning changes.', 'The handkerchief has a different meaning for each person who holds it, so a private gift can become public evidence.');

exam('PreBac Part 3 style', 'What does the change in Othello’s language show?', 'Exam question. What does the change in Othello’s language show?');
{ const p = passage(['{1:Rude} am I in my speech …'], { src: 'Othello, 1.3', gap: 44, size: 30 }), q = passage(['{1:Goats and monkeys}!'], { src: 'Othello, 4.1', gap: 44, size: 30 });
  p.read(0, 1); say('Rude means simple. | But he says this in controlled, elegant verse.', p.tag(1, 'simple, but he is elegant', 'b'), null);
  q.read(0, 1); say('Now he uses animal images. They belonged to Iago.', q.tag(1, 'Iago’s kind of image', 'x')); }
model('Answer', 'Othello’s language begins to resemble Iago’s before he commits the murder, which shows how far Iago controls his thoughts.');

remember(['Remember: the handkerchief changes its meaning with each owner.', 'The handkerchief: **new owner, new meaning**.'], ['Animal images move from Iago to Othello.', 'Animal images move **from Iago to Othello**.'], ['When verse breaks into prose, he has lost control.', '**Verse to prose**: he has lost control.']);
