// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Othello', 'Iago');
{ const c = stage(200); say('Iago. | You will learn what he seems, what he is, his stated reasons, and his methods.', c.person(250, 110, '', { c: 'x', s: 1.7, mask: 1 })); }

scene('What he seems, and what he is');
{ const c = stage(250), a = c.box(125, 110, 230, 190, '', { c: 'h' }), b = c.box(375, 110, 230, 190, '', { c: 'x' });
  say('The others see honest Iago: a loyal soldier who gives useful advice. | The audience sees a man who lies to everyone, and explains his plans to us.', [a, c.person(125, 95, 'what others see', { c: 'h' })], [b, c.person(375, 95, 'what we see', { c: 'x', mask: 1 })]);
  say('The word honest is used about him again and again. | This is irony, because the word means the opposite of the truth.', tx('‘**honest** Iago’'), tx('**Irony**: the word is the opposite of the truth.')); }

scene('His stated reasons');
{ const c = stage(390), B = col3(c, ['<b>1  The promotion</b><small>Othello chose Cassio as lieutenant</small>', '<b>2  A suspicion</b><small>that Othello slept with Emilia</small>', '<b>3  Race</b><small>he insults Othello’s colour</small>', '<b>4  Envy of Cassio</b><small>‘He hath a daily beauty in his life’ (5.1)</small>'], { h: 84, gap: 11, fs: 24 });
  say('He gives several reasons. | Othello chose Cassio as lieutenant. | He suspects that Othello slept with Emilia. | He insults Othello’s race. | And he envies Cassio.', null, ...B);
  say('None of them seems strong enough to explain what he does. | The critic Coleridge called this motive-hunting: Iago looks for reasons for a hatred that he already feels.', null, tx('Coleridge: “**motive-hunting**”')); }

scene('His four methods');
{ const c = stage(350), I = [['mic-vocal', 'soliloquies', 'b'], ['ear', 'hints', 'h'], ['rabbit', 'animal imagery', 'x'], ['hand-heart', 'others’ goodness', 'v']].map(([n, t, k], i) => { const x = 125 + (i % 2) * 250, y = 80 + (i > 1 ? 175 : 0); return [c.box(x, y, 236, 158, '', { c: k }), c.icon(n, x, y - 18, 80, { c: k }), c.label(x, y + 54, t, { c: k })]; });
  say('One: soliloquies. He speaks alone on stage, and tells the audience his plans. | Two: hints. He makes others guess, so that they trust their own conclusion. | Three: animal imagery. He describes love as something ugly and physical. | Four: he uses other people’s good qualities against them, such as Desdemona’s kindness, and Othello’s trust.', ...I); }

mistake('skull', 'The common mistake is to call him evil, and stop.', 'Iago is evil and likes being evil.', 'Explain how he speaks, and what that hides.', 'Iago hides a personal grievance behind general statements, so that his hatred sounds reasonable.');

exam('PreBac Part 3 style', 'What does Iago’s speech to Roderigo show about belonging?', 'Exam question. What does Iago’s speech to Roderigo show about belonging?');
{ const p = passage(['{1:We} cannot {1:all} be masters, nor {1:all} masters', 'Cannot be truly followed.'], { src: 'Iago, 1.1' });
  p.read(0, 2);
  say('What he says: some men must serve, but servants do not have to be loyal. | How he says it: as a general rule, with we and all. | What it hides: his own anger that he was not promoted.', ls('**What**: servants need not be loyal'), [p.mark(1, 'b'), ls('**How**: a general rule: ‘we’, ‘all’')], ls('**What it hides**: his own anger')); }
scene('Model answer');
model('Answer', 'Iago is a white Venetian man and belongs by birth, yet he feels denied the rank he deserves. Shakespeare shows that an insider can also feel excluded, and can make others pay for it.');

remember(['Remember: honest Iago is irony.', '‘**Honest** Iago’ is irony.'], ['His soliloquies tell us the plan, and create dramatic irony.', 'His **soliloquies** create dramatic irony.'], ['He is an insider who feels denied his place.', 'An **insider** who feels denied his place.']);
