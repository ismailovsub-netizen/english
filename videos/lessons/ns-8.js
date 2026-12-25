// accent #ffb27a
// use english/icons.js
// use english/english.js
title('North and South', 'The context of North and South');
{ const c = stage(200); say('The context of North and South. | You will learn five useful facts about England in the 1850s, and how to use one in an answer.', c.icon('factory', 150, 100, 120, { c: 'k' }), c.icon('newspaper', 350, 100, 110, { c: 'b' })); }

scene('England in the 1850s');
{ const c = stage(210), a = c.icon('trees', 110, 85, 100, { c: 'h', label: 'villages' }), b = c.icon('factory', 390, 85, 110, { c: 'k', label: 'towns' });
  say('Factories changed the North of England. | Towns grew quickly, and many workers were poor.', null, [a, b, c.link(a, b)]);
  say('Many readers in the South knew little about this life. | Gaskell lived in Manchester, and wrote partly to explain it.', tx('Readers in the South knew **little** about it.'), tx('Gaskell wrote partly **to explain** it.')); }

scene('Five useful facts');
{ const c = stage(480), B = [['factory', '<b>Industry</b><small>Milton is based on Manchester</small>', 'k'], ['megaphone', '<b>Strikes</b><small>Preston, 1853–54, just before the novel</small>', 'x'], ['ship', '<b>Ireland</b><small>after the famine of the 1840s, many moved</small>', 'h'], ['user', '<b>Women</b><small>expected to stay out of public life</small>', 'b'], ['church', '<b>The Church</b><small>no belief: no work and no house</small>', 'v']].map(([n, t, k], i) => [c.icon(n, 50, 48 + i * 95, 62, { c: k }), c.box(295, 48 + i * 95, 395, 82, t, { c: k, fs: 24 })]);
  say('Industry: people moved from villages to fast-growing towns, such as Manchester. | Strikes: a long strike took place in Preston, in 1853 and 1854, just before the novel appeared. | Ireland: after the famine of the 1840s, many poor Irish people came to northern towns. Some were hired to replace strikers. | Women: middle-class women were expected to stay at home. Acting in public could damage their reputation. | The Church: a clergyman who rejected its teaching lost his work and his house.', ...B); }

scene('The first readers');
{ const c = stage(150), n = c.icon('newspaper', 110, 70, 90, { c: 'b' }), r = c.icon('users', 380, 70, 100, { c: 'h', label: 'readers' });
  say('The novel appeared in weekly parts, in a magazine edited by Dickens. | Many readers shared Margaret’s first prejudices. | So they could change their opinions together with her.', [n, tx('Weekly parts in “Household Words”.')], [r, c.link(n, r)], tx('Readers could change **together with Margaret**.')); }

mistake('scroll-text', 'The common mistake is too much history.', 'The Industrial Revolution began in the 18th century with the spinning jenny …', 'Use a fact only to explain the text.', 'For readers who had never met a union man, Higgins’s clear explanation of the strike corrects the idea that strikers are only violent.');

exam('PreBac Part 3 style', 'Use one fact of context to explain this line.', 'Exam question. Use one fact of context to explain this line.');
{ const p = passage(['I must have {1:hands} from Ireland.'], { src: 'Thornton, Ch. 18', gap: 44, size: 30 });
  p.read(0, 1);
  say('Fact: the famine had left many Irish people desperate for work. | Explanation: Thornton uses one poor group to defeat another.', ls('**Fact**: people desperate after the famine'), [p.tag(1, 'labour, not people', 'x'), ls('One poor group is used against another')]); }
scene('Model answer');
model('Answer', 'Because many Irish workers came to England to escape famine, the word ‘hands’ is especially cold: Thornton speaks of desperate people only as labour.');

remember(['Remember five facts: industry, strikes, Ireland, women, the Church.', '**Industry, strikes, Ireland, women, the Church.**'], ['Margaret’s mistakes are the mistakes of the first readers.', 'Margaret shares the **first readers’** prejudices.'], ['Use a fact only to explain a line.', 'Use a fact only to **explain a line**.']);
