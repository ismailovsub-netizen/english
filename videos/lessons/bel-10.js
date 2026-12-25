// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'Faith and conscience');
{ const c = stage(200); say('Faith and conscience. | You will learn how religion includes and excludes people, and what happens when conscience disagrees with a Church.', c.icon('church', 150, 100, 115, { c: 'v' }), c.icon('scale', 350, 100, 115, { c: 'f' })); }

scene('How religion includes and excludes');
{ const c = stage(190), a = c.box(125, 95, 232, 165, '<b>Othello</b><small>faith divides Christian Venice from the Muslim Ottoman Empire</small>', { c: 'x', fs: 25 }), b = c.box(375, 95, 232, 165, '<b>North and South</b><small>people of different beliefs still pray together</small>', { c: 'h', fs: 24 });
  say('A religion joins people who share beliefs. And it can exclude those who do not. | Conscience is a person’s own sense of right and wrong.', null, tx('**Conscience**: your own sense of right and wrong.'));
  say('In Othello, faith divides Christian Venice from its Muslim enemy, the Ottoman Empire. | In North and South, faith separates Mr Hale from his Church. But people of different beliefs still pray together.', a, b); }

scene('Othello');
{ const p = passage(['For {1:Christian shame}, put by this barbarous brawl!'], { src: 'Othello, 2.3', wrap: 1, size: 28 });
  say('Othello is a Christian. He stops a fight between the soldiers.', null);
  p.read(0, 1);
  say('He speaks as a member of Christian Venice.', [p.mark(1, 'h'), tx('Act 2: he speaks **as a member**.')]);
  const q = passage(['I took by th’ throat the {1:circumcisèd dog} …'], { src: 'Othello, 5.2', wrap: 1, size: 28 });
  q.read(0, 1);
  say('This is a Muslim enemy, whom he once killed. | He says it as he kills himself. So he dies as the defender of Venice, and as its enemy.', q.mark(1, 'x'), tx('Act 5: **defender** and **enemy** at once.')); }

scene('North and South');
{ const c = stage(150), I = [['Mr Hale', 'k', {}], ['Margaret', 'b', { hair: 1 }], ['Higgins', 'h', {}]].map(([n, k, o], i) => c.person(90 + i * 160, 75, n, { c: k, ...o }));
  say('Mr Hale has doubts, and is too honest to hide them. | So he loses his post and his house. | Higgins believes only what he sees. | Yet he prays with Margaret and her father, after Bessy’s death.', I[0], ls('Mr Hale: ‘the holy Church from which I am to be **shut out**’ (Ch. 4)'), [I[2], ls('Higgins: ‘what I **see**, and no more’ (Ch. 11)')], [I[1], c.link(I[0], I[1], '', { arrow: 0, c: 'f' }), c.link(I[1], I[2], '', { arrow: 0, c: 'f' }), ls('‘knelt down **together**’ (Ch. 28)')]); }

mistake('church', 'The common mistake is to guess the writer’s beliefs.', 'Shakespeare thinks that Othello goes to hell.', 'Write about the characters’ judgements.', 'Many characters speak of heaven and hell, but the play shows that their judgements of who is good are often wrong.');

exam('PreBac 2023, Part 3 (a), adapted', '“When the struggle to belong ends, happiness begins.” To what extent does this apply?', 'Exam question. When the struggle to belong ends, happiness begins. To what extent does this apply?');
model('Claim', 'The struggle can end in peace or in death.', 'f');
model('North and South', 'Three people with different beliefs ‘knelt down together’ (Ch. 28). ‘Together’ ends the division without asking anyone to change belief.', 'v');
scene('Model paragraph');
model('Othello', 'Othello ends his struggle by killing the ‘circumcisèd dog’ (5.2) that he now sees in himself.', 'b');
model('Judgement', 'Peace is possible when difference is accepted; Othello’s struggle ends only because he does not survive it.', 'f');

remember(['Remember: religion can join people, and can exclude them.', 'Religion can **join** and can **exclude**.'], ['Mr Hale’s conscience costs him his place.', 'Mr Hale’s **conscience** costs him his place.'], ['Knelt down together accepts difference.', '‘knelt down **together**’ (Ch. 28): difference is accepted.']);
