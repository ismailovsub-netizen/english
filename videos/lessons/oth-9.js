// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Othello', 'The context of Othello');
{ const c = stage(200); say('The context of Othello. | You will learn four useful facts, and how to turn a fact into analysis.', c.icon('landmark', 130, 100, 115, { c: 'b' }), c.icon('map', 370, 100, 115, { c: 'h' })); }

scene('How to use context');
{ const c = stage(330), B = flow(c, ['<b>1  Choose a line</b>', '<b>2  Choose one fact</b><small>that changes how we understand it</small>', '<b>3  Explain the line with the fact</b><small>in one sentence</small>'], { h: 82, gap: 32, cs: 'bfh' });
  say('Context is the situation in which a text was written and first seen: history, beliefs and laws. | It earns marks only when it helps to explain a line.', null, null);
  say('Choose a line. | Choose one fact that changes how we understand it. | Explain the line with the fact, in one sentence.', ...B); }

scene('Facts 1 and 2: Venice and Cyprus');
{ const c = stage(200), a = c.icon('landmark', 90, 80, 90, { c: 'b', label: 'Venice' }), k = c.icon('castle', 260, 80, 90, { c: 'v', label: 'Cyprus' }), o = c.icon('swords', 420, 80, 90, { c: 'x', label: 'Ottoman Empire' });
  say('Venice was a rich trading republic, and it employed foreign generals. | So a man could serve the state, without being accepted as an equal.', a, tx('Venice **employed** foreign generals: useful, not equal.'));
  say('Cyprus was a Venetian island, on the border with the Ottoman Empire. | The Ottomans took it in 1570 to 1571.', [k, o, c.link(k, o, '', { c: 'x', both: 1 })], tx('The Ottomans took Cyprus in **1570–71**.')); }

scene('Facts 3 and 4: “Moor” and marriage');
{ const c = stage(160); say('The word Moor was a general word, for people from North Africa, for Muslims, and for Black people. | In 1596, letters from Queen Elizabeth’s government tried to remove Black people from England.', c.icon('mail', 130, 80, 100, { c: 'f' }), ls('**1596**: royal letters tried to remove Black people from England'));
  say('A daughter was expected to obey her father, and to marry with his permission. | So Desdemona’s secret marriage breaks a rule.', c.icon('gem', 370, 80, 100, { c: 'h' }), ls('A daughter needed her father’s **permission** to marry')); }

mistake('scroll-text', 'The common mistake is a separate history paragraph.', 'In 1604 King James was on the throne and women had few rights. Moving on to the play …', 'Put the fact inside your analysis, | and return to the words.', 'Because a wife’s reputation also decided her husband’s honour, Iago needs only a rumour to destroy Othello.');

exam('PreBac Part 3 style', 'Use one fact of context to explain the Duke’s praise of Othello.', 'Exam question. Use one fact of context to explain the Duke’s praise of Othello.');
{ const p = passage(['If virtue no delighted beauty lack,', 'Your son-in-law is far more {1:fair} than {2:black}.'], { src: 'the Duke to Brabantio, 1.3', gap: [6, 44] });
  p.read(0, 2);
  say('Fact: fair could mean pale, beautiful, and good. | So the Duke praises Othello, by saying that he is fair, and not black.', p.tag(1, 'pale, beautiful, good', 'k'), p.mark(2, 'x')); }
model('Answer', 'Because ‘fair’ joined pale skin with goodness, the Duke’s praise treats Othello as an exception and leaves the prejudice against blackness unchanged.');

remember(['Remember: context earns marks only when it explains a line.', 'Context must **explain a line**.'], ['Venice employs foreigners, without treating them as equals.', 'Venice **employs** foreigners but does not treat them as equals.'], ['One fact, in one sentence, inside the analysis.', '**One fact, one sentence**, inside the analysis.']);
