// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'What belonging means');
{ const c = stage(200); say('What belonging means. | You will learn a definition, four ways to belong, and the main contrast between the two texts.', c.circ(250, 105, 95, { c: 'h', op: .15 }), stag(.25, c.person(205, 115, '', { c: 'h', s: .8 }), c.person(295, 115, '', { c: 'h', s: .8, hair: 1 }), c.person(430, 115, '', { c: 'm', s: .8 }))); }

scene('A definition');
{ const c = stage(200), a = c.box(125, 100, 232, 170, '<b>What others do</b><small>they include you, give you a role and use your name</small>', { c: 'b', fs: 25 }), b = c.box(375, 100, 232, 170, '<b>What you feel</b><small>you believe that you have a right to be there</small>', { c: 'h', fs: 25 });
  say('To belong is to be accepted as a real member of a place, a family or a group, | and to feel that you are one. | Both sides are needed.', a, b, null);
  say('Othello has a role in Venice, but he is not sure that he is accepted. | Margaret is safe in her aunt’s house in London, but she does not feel that it is her home.', ls('**Othello**: a role, but no certainty'), ls('**Margaret** in London: a house, but not a home')); }

scene('Four ways to belong');
{ const c = stage(420), B = [['baby', '<b>By birth</b><small>family, country, class: Brabantio</small>', 'b'], ['briefcase', '<b>By service</b><small>work or courage: Othello, Thornton</small>', 'f'], ['heart', '<b>By choice</b><small>love or friendship: Desdemona, Higgins</small>', 'h'], ['hourglass', '<b>On conditions</b><small>only while you are useful: Othello</small>', 'x']].map(([n, t, k], i) => [c.icon(n, 52, 52 + i * 103, 66, { c: k }), c.box(297, 52 + i * 103, 390, 88, t, { c: k, fs: 25 })]);
  say('You can belong by birth: by family, country or class. | By service: by work or courage. | By choice: by love or friendship. | Or on conditions: only while you are useful. That is Othello in Venice.', ...B);
  say('Most exam questions ask, directly or indirectly, who decides if someone belongs.', tx('**Who decides** if someone belongs?')); }

scene('The main contrast');
{ const c = stage(220), a = c.box(125, 110, 232, 190, '', { c: 'x' }), b = c.box(375, 110, 232, 190, '', { c: 'h' });
  say('In Othello, belonging depends on what other people believe. So one liar can destroy it. | In North and South, belonging grows when people learn about each other. So it can continue after a loss.', [a, c.icon('link-2-off', 125, 85, 92, { c: 'x' }), c.label(125, 175, 'Othello: destroyed', { c: 'x' })], [b, c.icon('persons-holding-hands', 375, 85, 92, { c: 'h' }), c.label(375, 175, 'N and S: built', { c: 'h' })]);
  say('Learn this contrast. | You can adapt it to almost every question.', tx('Othello: a **lie** takes belonging away.'), tx('North and South: **contact** builds it.')); }

mistake('puzzle', 'The common mistake is to say that belonging means being the same as others.', 'Othello doesn’t belong because he is different.', 'Say on what condition he is accepted.', 'Othello is accepted because he is useful, so his place is safe only while Venice needs him.');

exam('PreBac 2024, Part 3 (b), adapted', 'How is the theme of belonging explored in the set texts?', 'Exam question. How is the theme of belonging explored in the set texts?');
{ const p = passage(['I have done the state some {1:service}, and they know’t.'], { src: 'Othello, 5.2', wrap: 1, size: 28 });
  say('How asks for the writers’ methods.', ls('**how** = the writers’ methods'));
  p.read(0, 1);
  say('He asks to be judged by his service. That means work for the state. | Margaret finds a human interest in Milton. That is a personal bond.', [p.mark(1, 'f'), ls('Othello: belongs by **work**')], ls('Margaret: ‘a **human interest**’ (Ch. 8)')); }
scene('Model answer');
model('Answer', 'Shakespeare lets Othello define himself by his service to Venice, whereas Gaskell’s narrator explains Margaret’s change by her interest in people. One bond ends with the work; the other does not.');

remember(['Remember: belonging needs what others do, and what you feel.', 'What **others do** and what **you feel**.'], ['Four ways: birth, service, choice, conditions.', '**Birth, service, choice, conditions.**'], ['Ask who decides.', 'Ask: **who decides**?']);
