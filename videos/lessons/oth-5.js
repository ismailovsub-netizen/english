// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Othello', 'Othello');
{ const c = stage(200); say('The character of Othello. | You will learn how he changes, what causes the change, and whether he is a tragic hero.', c.person(250, 110, '', { c: 'b', s: 1.7 })); }

scene('How his trust in himself changes');
{ const g = graph({ x: [0, 5.2], y: [0, 10], h: 300, axes: false }), f = x => x < 2 ? 8.6 : x < 4.4 ? 8.6 - 3.1 * (x - 2) : 1.16, p = g.fn(f, [.2, 5], { c: 'b' });
  say('At the beginning, Othello trusts his own worth. | In Act three, Iago makes him doubt it. | In Act five, he sees himself as an enemy of Venice.', [g.label(.9, 9.7, 'Act 1: certain', { c: 'h' }), p], g.label(3.9, 6.6, 'Act 3: doubt', { c: 'f' }), g.label(3.4, .7, 'Act 5: ‘the enemy’', { c: 'x' }));
  say('An essay should not only say that he changes. | It should explain what causes the change.', tx('Do not only say **that** he changes.'), tx('Explain **what causes** it.')); }

scene('At the beginning');
{ const p = passage(['{1:My parts}, {2:my title}, and {3:my perfect soul}', '{4:Shall} manifest me rightly.'], { src: 'Othello, 1.2', gap: [10, 44] });
  p.read(0, 2);
  say('Parts are his abilities. | Title is his rank. | His perfect soul is his clear conscience.', [p.mark(1, 'b'), ls('[b:parts]: his abilities')], [p.mark(2, 'h'), ls('[h:title]: his rank')], [p.mark(3, 'v'), ls('[v:perfect soul]: his clear conscience')]);
  say('Shall means that he is certain. | His verse is long, regular and controlled.', p.tag(4, 'certain', 'f'), null); }

scene('Why he falls');
{ const c = stage(320), o = c.person(250, 160, 'Othello', { c: 'b', s: 1.1 }), i = c.person(75, 70, 'Iago', { c: 'x', s: .8, mask: 1 }), v = c.icon('landmark', 425, 70, 84, { c: 'k', label: 'prejudice' }), d = c.person(250, 285, '', { c: 'h', s: .7, hair: 1 });
  say('There are three causes. | He trusts Iago, because Iago is a Venetian, and seems to know Venice. | He accepts the prejudice against his colour. | And he depends completely on Desdemona.', o, [i, c.link(o, i, '', { c: 'x' })], [v, c.link(v, o, '', { c: 'k' })], [d, c.link(o, d, '', { c: 'h' })]);
  const p = passage(['But there where I have {1:garnered up} my heart …'], { src: 'Othello, 4.2', gap: 44 });
  p.read(0, 1);
  say('To garner is to collect and store grain. | He has placed all his hope in one person, so he has nothing left when he thinks that he has lost her.', p.tag(1, 'collected and stored', 'h'), null); }

scene('Is he a tragic hero?');
{ const c = stage(300), B = flow(c, ['<b>High position</b><small>a general</small>', '<b>Hamartia</b><small>a serious error: he believes Iago</small>', '<b>Anagnorisis</b><small>he understands the truth too late</small>'], { h: 76, gap: 28, cs: 'bxv' });
  say('A tragic hero is a person of high position, | who makes a serious error. The error is called hamartia. | He falls, and understands the truth too late. This moment is called anagnorisis.', B[0], B[1], B[2]);
  say('Othello fits this pattern. | The question for your essay is where the cause lies: in him, in Iago, or in Venice.', null, tx('Where is the cause: **him, Iago or Venice**?')); }

mistake('user', 'The common mistake is one adjective for the whole man.', 'Othello is gullible.', 'Gullible means that a person is easy to deceive. | Say why he trusts Iago.', 'Othello trusts Iago for a reason: Iago offers information about a society that has never fully included Othello.');

exam('Based on PreBac 2023, Part 3', 'How does belonging, or its loss, decide the outcome of characters’ lives?', 'Exam question. How does belonging, or its loss, decide the outcome of characters’ lives?');
{ const p = passage(['Haply, {1:for} I am black …'], { src: 'Othello, 3.3', gap: 44 });
  say('Claim: Othello’s loss of belonging begins in his mind.', ls('**Claim**: the loss begins in his **mind**.'));
  p.read(0, 1);
  say('Haply means perhaps. And for means because. | He gives his colour as the reason.', p.tag(1, 'because', 'f'), null); }
scene('Model answer');
model('Answer', 'Othello is destroyed by Iago’s lie, but the lie succeeds because Venice has already taught him to doubt that he could be loved.');

remember(['Remember: he begins with certainty. My parts, my title, and my perfect soul.', 'Beginning: ‘My parts, my title, and my perfect soul’ (1.2).'], ['Hamartia is the error. Anagnorisis is the moment of understanding.', '**Hamartia**: the error. **Anagnorisis**: understanding.'], ['Always explain what causes the change.', 'Explain **what causes** the change.']);
