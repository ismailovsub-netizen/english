// accent #ffb27a
// use english/icons.js
// use english/english.js
title('North and South', 'Chapters 16 to 30: strike and riot');
{ const c = stage(200); say('Chapters sixteen to thirty: strike and riot. | You will learn what a strike is, why both sides suffer, and three scenes to quote.', c.icon('factory', 130, 100, 115, { c: 'k' }), c.icon('megaphone', 370, 100, 115, { c: 'x' })); }

scene('What happens');
{ const c = stage(470), B = flow(c, ['The owners refuse to raise wages.', 'The Union begins a strike.', 'Thornton brings workers from Ireland.', 'A hungry crowd attacks his mill.', 'Margaret protects him and is injured.'], { h: 66, gap: 30, cs: 'khkxb' });
  say('In a strike, workers refuse to work until their employer accepts their demands. | A union is an organisation of workers who act together.', null, null);
  say('The owners refuse to raise wages. | The Union begins a strike. | Thornton brings workers from Ireland, to replace the strikers. | A hungry crowd attacks his mill. | Margaret protects him, and is injured.', ...B); }

scene('Both sides suffer');
{ const c = stage(170), h = c.person(90, 85, 'Higgins', { c: 'h' }), b = c.person(250, 85, 'Boucher', { c: 'v' }), t = c.person(410, 85, 'Thornton', { c: 'x', hat: 1 });
  say('Higgins supports the strike. We’re resolved to stand and fall together. | Boucher is another worker. His children are starving, and he is afraid of the Union, as well as the owners. | Thornton is brave, but he explains nothing to the workers.', [h, ls('Higgins: ‘stand and fall **together**’ (Ch. 17)')], [b, ls('Boucher: starving children, afraid of **both**')], [t, ls('Thornton: brave, but explains **nothing**')]);
  say('Gaskell shows that both groups suffer, and that both make mistakes.', null); }

scene('The riot, chapter 22');
{ const p = passage(['Go down and {1:face them like a man}.'], { src: 'Margaret, Ch. 22', gap: 6, size: 30 });
  p.read(0, 1, '«»');
  say('Margaret sends Thornton to speak to the crowd. | Then she sees that they will throw things.', p.mark(1, 'b'), null);
  const c = stage(170), t = c.person(400, 85, 'Thornton', { c: 'x', hat: 1 }), m = c.person(290, 85, 'Margaret', { c: 'b', hair: 1 }), k = [0, 1, 2, 3].map(i => c.person(40 + i * 42, 80 + (i % 2) * 22, '', { c: 'm', s: .7 }));
  say('She puts herself in front of him, | and a stone hits her.', [...k, t, m], c.add('raw', { path: 'M178 40Q225 15 262 50', c: 'f', w: 4, op: 0 }, .5));
  say('She says that any woman would have done it. | Other people think that she loves him.', tx('She: any woman would do it.'), tx('Others: she **loves** him.')); }

scene('The proposal, chapter 24');
{ const p = passage(['You look as if you thought it {1:tainted} you to be loved by me.'], { src: 'Thornton, Ch. 24', wrap: 1, size: 29 });
  say('Thornton proposes, and she refuses angrily.', null);
  p.read(0, 1);
  say('Tainted means made dirty. | He thinks that she despises his class.', [p.mark(1, 'x'), tx('‘tainted’ = made **dirty**')], tx('He thinks that she despises his **class**.')); }

mistake('scale', 'The common mistake is to divide them into a good side and a bad side.', 'The strikers are violent and Thornton is the victim.', 'Gaskell gives reasons for both.', 'Gaskell shows Boucher’s hungry children and Thornton’s courage in the same part of the novel, so the reader understands both sides.');

exam('PreBac Part 3 style', 'How does Gaskell present unity in chapter 28?', 'Exam question. How does Gaskell present unity in chapter twenty-eight?');
{ const p = passage(['Margaret the {1:Churchwoman}, her father the {1:Dissenter}, Higgins the {1:Infidel}, {2:knelt down together}. {3:It did them no harm.}'], { src: 'Ch. 28', wrap: 1, size: 27 });
  p.read(0, 1, '«»');
  say('Three labels: a member of the Church, a man who left it, and a man without religion. | One verb, knelt: an action that they share. | And a short last sentence, which answers readers who might object.', [p.mark(1, 'b'), ls('[b:three labels]: three beliefs')], [p.mark(2, 'h'), ls('[h:one shared action]')], [p.mark(3, 'f'), ls('[f:short sentence]: answers objections')]); }
scene('Model answer');
model('Answer', 'Gaskell names three different beliefs and then joins them with ‘together’, so that shared grief matters more than religious difference.');

remember(['Remember: Boucher suffers from the masters and from the Union.', '**Boucher** suffers from masters and Union.'], ['Margaret protects Thornton, and he misunderstands why.', 'Riot: Ch. 22. Proposal: Ch. 24, ‘**tainted**’.'], ['Knelt down together shows unity.', '‘knelt down **together**’ (Ch. 28) shows unity.']);
