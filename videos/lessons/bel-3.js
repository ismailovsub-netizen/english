// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'Race and outsiders');
{ const c = stage(200); say('Race and outsiders. | You will learn how a group makes someone an outsider, and why the two texts are different.', c.circ(180, 105, 95, { c: 'm', op: .12 }), stag(.2, ...[[140, 90], [215, 85], [180, 135]].map(([x, y]) => c.person(x, y, '', { c: 'm', s: .62 })), c.person(400, 110, '', { c: 'b', s: 1 }))); }

scene('How an outsider is made');
{ const c = stage(400), B = flow(c, ['<b>1</b> The group uses a <b>label</b> in place of a name.', '<b>2</b> The label gives the person a <b>fixed character</b>.', '<b>3</b> People <b>judge</b> the person by the label.', '<b>4</b> The person may begin to <b>believe</b> it.'], { h: 74, gap: 30, cs: 'fxxv' });
  say('An outsider is a person whom a group does not accept as a member. | Critics call the process othering.', null, null);
  say('The group uses a label in place of a name. | The label gives the person a fixed character. | People judge the person by the label. | And the person may begin to believe it.', ...B); }

scene('Othello');
{ const p = passage(['‘{1:the thick-lips}’     ‘{1:an old black ram}’'], { src: 'Act 1, scene 1: labels, no name', gap: 6, size: 27 });
  say('In the first scene, his name is not used. He is only given labels. | And he is not present to answer.', [p.all(), p.mark(1, 'x')], null);
  const q = passage(['… begrimed and black', 'As {1:mine own face}.'], { src: 'Othello, 3.3', gap: [4, 44], size: 30 });
  say('By Act three, he repeats the prejudice himself.', null);
  q.read(0, 2);
  say('Begrimed means dirty. He now uses his own colour as an image of dirt. | This is internalised prejudice: a person accepts a negative opinion about their own group.', q.tag(1, 'his own colour as an insult', 'x'), tx('**Internalised prejudice**: accepting a negative opinion about your own group.')); }

scene('North and South');
{ const p = passage(['Save these poor {1:strangers}, whom you have decoyed here.'], { src: 'Margaret, Ch. 22', wrap: 1, size: 28 });
  say('Higgins calls Margaret a foreigner, but in a friendly conversation. | The Irish workers are treated much worse. | Margaret defends them as people.', ls('Margaret: ‘**a foreigner**’ (Ch. 8), but friendly'), ls('Irish workers: treated much **worse**'), null);
  p.read(0, 1, '«»');
  say('Decoyed means brought there by a trick. | Poor strangers asks for pity, and not hatred.', null, p.mark(1, 'h')); }

mistake('scale', 'The common mistake is to treat both cases as racism.', 'Margaret and Othello both experience racism.', 'Margaret’s difference is her region. | Othello’s is his skin, and Venice has already given it a meaning.', 'Both are called strangers, but Margaret’s difference is regional and becomes less important, while Othello’s race is used against him until the end.');

exam('PreBac 2019, Part 3 (b), adapted', 'In what ways do the expectations of society decide who belongs?', 'Exam question. In what ways do the expectations of society decide who belongs?');
model('Claim', 'Both writers show that society describes outsiders before it knows them.', 'f');
model('Othello', 'Iago calls Othello ‘an old black ram’ (1.1) before he appears on stage, so the audience hears a stereotype before it meets the man.', 'b');
scene('Model paragraph');
model('North and South', 'Higgins also labels Margaret ‘a foreigner’ (Ch. 8), but he says it to her directly and she can answer.', 'v');
model('Judgement', 'A label is most dangerous when the person cannot reply to it.', 'f');

remember(['Remember the process: label, fixed character, judgement, belief.', '**Label, fixed character, judgement, belief.**'], ['Internalised prejudice: Othello, Act three, scene three.', '**Internalised prejudice**: ‘black / As mine own face’ (3.3).'], ['Do not treat the two cases as equal.', 'Do **not** treat the two cases as equal.']);
