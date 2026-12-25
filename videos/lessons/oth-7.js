// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Othello', 'Desdemona, Emilia, Bianca, Cassio');
{ const c = stage(200); say('Desdemona, Emilia, Bianca and Cassio. | You will learn how men judge the women, how each character changes, and which lines to quote.', stag(.3, ...[['h', 1], ['h', 1], ['h', 1], ['v', 0]].map(([k, h], i) => c.person(70 + i * 120, 110, '', { c: k, s: 1.1, hair: h })))); }

scene('How the women are judged');
{ const t = table([['', '[h:what she does]', '[x:what men call her]'].map(col), ['Desdemona', 'is faithful', '‘cunning whore of Venice’ (4.2)'], ['Emilia', 'tells the truth', '‘Villainous whore!’ (5.2)'], ['Bianca', 'loves Cassio', '‘strumpet’ (5.1)']], { size: 21, board: 1 });
  say('Compare what each woman does with what men call her. | Desdemona is faithful. | Emilia tells the truth. | Bianca loves Cassio. | All three receive the same kind of insult.', [t.in, t.row(0)], t.row(1), t.row(2), t.row(3), null);
  say('In this society, a woman’s position depends on her sexual reputation. | And men decide what that reputation is.', tx('A woman’s position depends on her **sexual reputation**.'), tx('**Men decide** what it is.')); }

scene('Desdemona: from bold to quiet');
{ const c = stage(180), a = c.box(125, 90, 220, 130, '<b>Act 1</b><small>she speaks to the Senate with confidence</small>', { c: 'h', fs: 26 }), b = c.box(375, 90, 220, 130, '<b>Act 5</b><small>she does not accuse her husband</small>', { c: 'm', fs: 26 });
  say('In Act one, she speaks to the Senate with confidence. | As Othello suspects her, she says less, and defends herself less.', a, [b, c.link(a, b)]);
  const p = passage(['{1:Nobody, I myself}. Farewell.', 'Commend me to my {2:kind lord}.'], { src: 'Desdemona, 5.2', gap: 6 });
  p.read(0, 2, '«»');
  say('Her last words protect him. | This may be love, or forgiveness, or the behaviour of a wife who has learned to accept blame.', [p.mark(1, 'h'), p.mark(2, 'h')], tx('Love? Forgiveness? Or **learned** to accept blame?')); }

scene('Emilia: she breaks the rule');
{ const c = stage(150), e = c.person(120, 75, 'Emilia', { c: 'h', hair: 1 }), i = c.person(380, 75, 'Iago', { c: 'x', mask: 1 }), l = c.link(e, i, 'obeys', { c: 'k' });
  say('Emilia gives Iago the handkerchief to please him. | In Act five, she disobeys him, and tells the truth.', [e, i, l], [l.off(), c.link(e, i, 'disobeys', { c: 'h' })]);
  const p = passage(['’Tis {1:proper} I obey him, but {2:not now}.'], { src: 'Emilia, 5.2', gap: 44, size: 30 });
  p.read(0, 1, '«»');
  say('Proper accepts the rule that a wife must obey. | But not now breaks it. | Iago kills her for it.', p.tag(1, 'accepts the rule', 'k'), p.tag(2, 'breaks it', 'h'), null); }

scene('Bianca and Cassio');
{ const c = stage(170), b = c.person(125, 85, 'Bianca', { c: 'h', hair: 1 }), k = c.person(375, 85, 'Cassio', { c: 'v' });
  say('Bianca answers the insult. I am no strumpet, but of life as honest as you. | Cassio loses his rank, and feels that he has lost his identity.', [b, ls('Bianca: ‘of life as **honest** / As you’ (5.1)')], [k, ls('Cassio: ‘I have lost the **immortal part** of myself’ (2.3)')]);
  say('But Cassio recovers his position, and governs Cyprus at the end. | The women do not recover theirs.', tx('Cassio **governs Cyprus** at the end.'), tx('Desdemona and Emilia are **dead**.')); }

mistake('message-square-quote', 'The common mistake is to call Desdemona weak.', 'Desdemona is weak and passive.', 'Compare Act one with Act five, and explain the change.', 'Desdemona speaks boldly in Act 1, so her silence in Act 5 shows what suspicion and marriage have done to her.');

exam('PreBac Part 3 style', 'Give two readings of this line. Which one is stronger?', 'Exam question. Give two readings of this line. Which one is stronger?');
{ const p = passage(['Am I {1:that name}, Iago?'], { src: 'Desdemona, 4.2', gap: 8 });
  p.read(0, 1, '«»');
  say('Reading one: she is so innocent that she cannot say the word. | Reading two: she sees that a man’s name for her can change who she is in the eyes of others.', [p.mark(1, 'h'), ls('**1** She cannot say the word: innocence.')], ls('**2** A man’s **name** for her changes how others see her.')); }
model('Judgement', 'The second reading connects the line with the theme: Desdemona is losing the power to define herself.');

remember(['Remember: men define the women by their reputation, not by what they do.', 'Women are judged by **reputation**, not by what they do.'], ['Desdemona goes from bold to quiet. Emilia goes from obedient to brave.', 'Desdemona: **bold to quiet**. Emilia: **obedient to brave**.'], ['Learn: proper I obey him, but not now.', 'Learn: ‘’Tis proper I obey him, but not now’ (5.2).']);
