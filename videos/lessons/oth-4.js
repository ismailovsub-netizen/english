// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Othello', 'Acts 4 and 5: the ending');
{ const c = stage(200); say('Acts four and five: the ending. | You will learn what dramatic irony is, what happens, and two ways to read the last speech.', c.icon('bed-double', 150, 100, 130, { c: 'v' }), c.icon('sword', 350, 100, 120, { c: 'x' })); }

scene('Dramatic irony');
{ const c = stage(300), a = c.box(125, 60, 230, 100, '<b>We know</b><small>Iago lies. Desdemona is faithful.</small>', { c: 'h', fs: 25 }), b = c.box(375, 60, 230, 100, '<b>Othello believes</b><small>Iago is honest. She is false.</small>', { c: 'x', fs: 25 }), e = c.box(250, 235, 420, 76, 'fear and pity', { c: 'f', fs: 27 });
  say('Dramatic irony means that the audience knows something that a character does not know. | We know that Iago lies, and that Desdemona is faithful. | Othello believes the opposite.', null, a, b);
  say('The effect is fear and pity. | We see each mistake before it has its result, and we cannot prevent it.', [e, c.link(a, e), c.link(b, e)], null); }

scene('Act 4');
{ const p = passage(['Is this the {1:noble Moor} whom our full senate', 'Call {2:all in all sufficient}?'], { src: 'Lodovico, 4.1', gap: [10, 44] });
  say('Othello’s language breaks into short phrases, and he has a fit. | Then he hits Desdemona, in front of visitors from Venice.', ls('short, broken phrases; a fit'), ls('he **hits** Desdemona in public'));
  p.read(0, 2);
  say('Lodovico compares the man he sees, with the reputation that he had heard of. | It shows how far Othello has changed.', [p.mark(1, 'b'), p.tag(2, 'his reputation in Venice', 'b')], null); }

scene('Emilia');
{ const c = stage(170), e = c.person(120, 85, 'Emilia', { c: 'h', hair: 1 }), d = c.person(370, 85, 'Desdemona', { c: 'v', hair: 1 });
  say('That night, Emilia tells Desdemona that wives have the same feelings as husbands.', [e, d, c.link(e, d)]);
  const p = passage(['Let husbands know', 'Their wives have {1:sense} like them.'], { src: 'Emilia, 4.3', gap: [6, 44] });
  p.read(0, 2, '«»');
  say('Sense means feelings and desires.', p.tag(1, 'feelings and desires', 'h')); }

scene('Act 5');
{ const c = stage(250), I = [['Desdemona', 'h', { hair: 1 }], ['Emilia', 'h', { hair: 1 }], ['Othello', 'b', {}]].map(([n, k, o], i) => c.person(88 + i * 162, 80, n, { c: k, ...o }));
  say('Othello kills Desdemona. | Emilia tells the truth about the handkerchief, and Iago kills her. | Then Othello kills himself.', [I[0], c.icon('x', 88, 180, 50, { c: 'x' })], [I[1], c.icon('x', 250, 180, 50, { c: 'x' })], [I[2], c.icon('x', 412, 180, 50, { c: 'x' })]);
  const p = passage(['Demand me nothing. What you know, you know.', 'From this time forth I never will {1:speak word}.'], { src: 'Iago, 5.2', wrap: 1, size: 27, gap: 6 });
  p.read(0, 2);
  say('Iago refuses to explain himself. | He controlled everyone with words, and now he keeps the last one.', p.mark(1, 'x'), tx('He refuses to say **why**.')); }

mistake('scale', 'The common mistake is to give a simple moral.', 'Othello redeems himself at the end.', 'Give two readings, and then choose. | This shows independent thought.', 'The last speech can be read as honest guilt or as a last attempt to control his reputation.');

exam('PreBac Part 3 style', 'Explain Othello’s last speech. Give two readings.', 'Exam question. Explain Othello’s last speech. Give two readings.');
{ const p = passage(['I took by th’ throat the {1:circumcisèd dog},', 'And smote him, {2:thus}.'], { src: 'Othello, 5.2', gap: [6, 44] });
  p.read(0, 2);
  say('He describes how he once killed an enemy of Venice. | On the word thus, he stabs himself.', p.mark(1, 'x'), p.tag(2, 'he stabs himself', 'x'));
  say('Reading one: he accepts his guilt, and punishes himself. | Reading two: he tries to control how Venice will remember him.', ls('**1** He accepts guilt and punishes himself.'), ls('**2** He controls how he is **remembered**.')); }
scene('Model answer');
model('Judgement', 'Othello acts as the defender of Venice and as the enemy who is killed, so the line shows that he never fully belonged to either side.');

remember(['Remember: dramatic irony means that we know more than the character.', '**Dramatic irony**: we know more than the character.'], ['Emilia tells the truth, and dies for it.', 'Emilia **tells the truth** and dies for it.'], ['Give two readings of the last speech, and then choose.', 'Last speech: **two readings**, then a judgement.']);
