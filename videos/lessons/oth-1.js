// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Othello', 'The whole story');
{ const c = stage(200); say('Othello: the whole story. | You will learn the characters, the six stages of the plot, and how the play connects with belonging.', null, stag(.4, c.person(130, 110, 'Othello', { c: 'b', s: 1.1 }), c.person(250, 110, 'Desdemona', { c: 'h', s: 1.1, hair: 1 }), c.person(380, 110, 'Iago', { c: 'x', s: 1.1, mask: 1 }))); }

scene('The people');
{ const c = stage(500), P = (x, y, n, k, o = {}) => c.person(x, y, n, { c: k, s: .8, ...o });
  const o = P(250, 60, 'Othello', 'b'), d = P(410, 60, 'Desdemona', 'h', { hair: 1 }), i = P(90, 220, 'Iago', 'x', { mask: 1 }), k = P(250, 220, 'Cassio', 'v'), e = P(90, 390, 'Emilia', 'h', { hair: 1 }), b = P(410, 220, 'Brabantio', 'k'), r = P(250, 390, 'Roderigo', 'k'), bi = P(410, 390, 'Bianca', 'k', { hair: 1 });
  say('Othello is a general. He is Black, and he serves the white state of Venice. | Desdemona is his wife. | Brabantio is her father, a senator.', o, [d, c.link(o, d, '', { c: 'h', arrow: 0 })], [b, c.link(b, d, '', { c: 'k', arrow: 0 })]);
  say('Iago is his ensign, a lower officer. | Cassio is his lieutenant, the officer directly below Othello.', [i, c.link(i, o, 'hates', { c: 'x', at: 'w' })], [k, c.link(k, o, '', { c: 'v', arrow: 0 })]);
  say('Emilia is Iago’s wife, and she serves Desdemona. | Roderigo is a rich man who wants Desdemona. Iago uses him. | Bianca is a woman in Cyprus who loves Cassio.', [e, c.link(e, i, '', { c: 'm', arrow: 0 })], r, bi); }

scene('Stages 1 to 3');
{ const c = stage(330), v = c.box(125, 90, 210, 150, '', { c: 'b' }), y = c.box(375, 90, 210, 150, '', { c: 'v' });
  say('One: in Venice, Othello secretly marries Desdemona. | Two: Iago hates Othello, and plans revenge, because Othello made Cassio lieutenant instead of him.', [v, c.icon('landmark', 125, 75, 84, { c: 'b' }), c.label(125, 148, 'Venice', { c: 'b' }), ls('**1** A secret marriage')], ls('**2** Iago wants revenge: **Cassio got the post**'));
  say('Three: a war sends them all to Cyprus. | A storm destroys the enemy fleet, so there is nobody to fight.', [y, c.icon('castle', 375, 75, 84, { c: 'v' }), c.label(375, 148, 'Cyprus', { c: 'v' }), c.link(v, y, '', { c: 'k' })], [c.icon('cloud-lightning', 250, 245, 84, { c: 'm' }), ls('**3** Cyprus: a storm ends the war')]); }

scene('Stages 4 to 6');
{ const c = stage(250), I = [['ear', 'hints', 'x'], ['shirt', 'handkerchief', 'f'], ['bed-double', 'the murder', 'v']].map(([n, t, k], i) => [c.box(88 + i * 162, 110, 148, 170, '', { c: k }), c.icon(n, 88 + i * 162, 90, 84, { c: k }), c.label(88 + i * 162, 168, t, { c: k })]);
  say('Four: Iago hints that Desdemona loves Cassio. | He uses a lost handkerchief as false proof.', [I[0], ls('**4** Iago hints that Desdemona loves Cassio')], I[1]);
  say('Five: Othello believes him, and kills Desdemona. | Six: Emilia tells the truth. Then Othello kills himself.', [I[2], ls('**5** Othello kills Desdemona')], ls('**6** Emilia tells the truth. Othello kills himself')); }

scene('How it connects with belonging');
{ const c = stage(270), o = c.person(250, 130, 'Othello', { c: 'b', s: 1.1 }), g = c.box(90, 60, 160, 70, 'general', { c: 'h', fs: 24 }), m = c.box(410, 60, 160, 70, 'husband', { c: 'h', fs: 24 }), d = c.box(250, 235, 400, 56, 'Am I truly accepted?', { c: 'x', fs: 24 });
  say('Othello has a place in Venice for two reasons. | The state needs him as a general, | and he is married to a Venetian.', o, [g, c.link(o, g, '', { c: 'h', arrow: 0 })], [m, c.link(o, m, '', { c: 'h', arrow: 0 })]);
  say('Iago cannot defeat him in war. So he attacks something else: | Othello’s belief that he is truly accepted.', null, d); }

mistake('frown', 'The common mistake is to say that Othello is just a jealous man.', 'Othello kills Desdemona because he is a jealous person.', 'Ask what creates the jealousy.', 'Othello’s jealousy grows from a doubt that Venice’s prejudice has created: whether someone like him could be loved there.');

exam('PreBac Part 3 style', 'Turn this plot fact into an argument: Othello kills Desdemona because he thinks she is unfaithful.', 'Exam task. Turn this plot fact into an argument. Othello kills Desdemona because he thinks she is unfaithful.');
say('Ask why he believes it. | Iago tells him how Venetian women behave. | Othello thinks that an outsider cannot know. | So the cause is his doubt about belonging.', tx('**Why** does he believe it?'), ls('Iago “knows” Venetian women'), ls('Othello feels like an **outsider**'), ls('Cause: a doubt about **belonging**'));
model('Claim', 'Othello believes the lie because he is not sure that Venice, or a Venetian wife, could really accept him.');

remember(['Remember: Iago wants revenge for the promotion that Cassio received.', 'Iago’s first reason: **Cassio’s promotion**.'], ['The false proof is a handkerchief.', 'The false proof: **a handkerchief**.'], ['Iago attacks Othello’s belief that he is accepted.', 'The target: Othello’s belief that he is **accepted**.']);
