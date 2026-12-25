// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Othello', 'Acts 1 and 2: Venice to Cyprus');
{ const c = stage(200); say('Acts one and two. | You will learn why Venice accepts Othello, what changes in Cyprus, and which quotations to learn.', null, stag(.4, c.icon('landmark', 110, 100, 120, { c: 'b' }), c.icon('ship', 250, 100, 100, { c: 'm' }), c.icon('castle', 390, 100, 120, { c: 'v' }))); }

scene('Act 1: insults at night');
{ const c = stage(260), a = c.person(70, 70, 'Iago', { c: 'x', s: .8, mask: 1 }), r = c.person(70, 200, 'Roderigo', { c: 'k', s: .8 }), h = c.icon('house', 400, 130, 140, { c: 'k', label: 'Brabantio' });
  say('Night, in Venice. | Iago and Roderigo shout racist insults about Othello, to Desdemona’s father.', null, [h, a, r, c.icon('megaphone', 215, 130, 84, { c: 'x' })]);
  say('They do not say his name. | He is the Moor, and an old black ram.', null, [ls('‘the Moor’'), ls('‘an old black ram’ [m:(1.1)]')]);
  say('So the audience hears the prejudice before it meets the man.', tx('We hear the **prejudice** before we meet the **man**.')); }

scene('The Senate');
{ const p = passage(['I do perceive here a {1:divided duty}.'], { src: 'Desdemona, 1.3', gap: 44, size: 29 });
  say('Brabantio accuses Othello of witchcraft. | In the Senate, Othello explains that she loved him because of his life story. | Then Desdemona speaks for herself.', tx('Brabantio: **witchcraft**.'), tx('Othello: she loved my **story**.'), null);
  p.read(0, 1, '«»');
  say('Divided duty means that she owes loyalty to both her father and her husband. | She puts her husband first.', p.tag(1, 'father and husband', 'h'), tx('She puts her **husband** first.')); }

scene('Venice and Cyprus');
{ const t = table([['', '[b:Venice]', '[v:Cyprus]'].map(col), ['place', 'a city', 'a military island'], ['rules', 'laws, a Senate', 'army orders'], ['truth', 'a judge can check it', 'Othello relies on Iago']], { size: 24, board: 1 });
  say('The Senate accepts the marriage, and sends Othello to defend Cyprus. | The move matters. | In Venice, there are laws, and a Senate that can hear both sides. | In Cyprus, there is no neutral judge. Othello depends on what Iago tells him.', null, [t.in, t.row(0), t.row(1)], t.row(2), t.row(3)); }

scene('Act 2: Cassio loses his post');
{ const c = stage(200), I = [['wine', 'drink', 'x'], ['swords', 'a fight', 'x'], ['user', 'dismissed', 'v']].map(([n, t, k], i) => c.icon(n, 88 + i * 162, 80, 96, { c: k, label: t }));
  say('The storm has destroyed the Turkish fleet, so there is no war. | Iago makes Cassio drunk. | A fight begins. | And Othello dismisses Cassio.', null, I[0], I[1], I[2]);
  const p = passage(['Cassio, I love thee,', 'But {1:nevermore} be officer of mine.'], { src: 'Othello, 2.3', size: 28 });
  p.read(0, 2);
  say('Now Iago advises Cassio to ask Desdemona for help. | He plans to make their conversations look like a love affair.', tx('Iago’s advice: **ask Desdemona for help**.'), null); }

mistake('scroll-text', 'The common mistake is to forget Brabantio’s warning.', 'Brabantio is defeated and leaves the story.', 'He tells Othello: | she has deceived her father, and may thee.', 'Brabantio warns Othello that Desdemona can deceive, and Iago repeats this argument in 3.3.');

exam('PreBac Part 3 style', 'Analyse one word in the Duke’s greeting to Othello.', 'Exam task. Analyse one word in the Duke’s greeting to Othello.');
{ const p = passage(['Valiant Othello, we must straight {1:employ} you', 'Against the general enemy Ottoman.'], { src: 'the Duke, 1.3', gap: [46, 6] });
  p.read(0, 2);
  say('Choose the word employ. It means to use someone for work. | So the Duke values Othello for his service.', p.tag(1, 'to use for work', 'f'), tx('He is valued **for his service**.')); }
model('Analysis', 'The verb ‘employ’ shows that Venice’s welcome is practical. Othello is accepted because the state needs a general.');

remember(['Remember: Venice accepts Othello because it needs him.', 'Venice accepts Othello because it **needs** him.'], ['In Cyprus nobody neutral can check a lie.', 'In Cyprus **nobody neutral** can check a lie.'], ['Learn divided duty, and employ.', 'Learn ‘**divided duty**’ and ‘**employ**’ (1.3).']);
