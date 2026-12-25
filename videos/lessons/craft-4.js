// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Reading and writing', 'The paragraph');
{ const c = stage(200); say('The paragraph. | You will learn its five parts, and how to analyse one word.', stag(.3, ...row(c, 100, ['', '', '', '', ''], { h: 120, cs: 'mbfhv', box: { solid: 1 } }))); }

scene('One paragraph, one claim');
{ const c = stage(330), T = c.box(250, 45, 460, 74, 'Thesis', { c: 'f', solid: 1, fs: 27 }), P = [0, 1, 2].map(i => c.box(88 + i * 162, 235, 146, 130, `claim ${i + 1}`, { c: 'bhv'[i], fs: 25 }));
  say('A body paragraph proves one claim, | and that claim supports the thesis.', stag(.3, ...P), [T, ...P.map((p, i) => after(.3 + i * .25, c.link(p, T, '', { c: 'bhv'[i] })))]);
  say('If a paragraph has two claims, divide it. | If it has none, it only retells the story.', tx('Two claims: make **two** paragraphs.'), tx('No claim: you are **retelling** the story.')); }

scene('The five parts');
{ const c = stage(520), I = [['Point', 'your claim', 76, 'b'], ['Place', 'who speaks, and when', 76, 'm'], ['Evidence', 'a short quotation', 76, 'f'], ['Analysis', 'what one word means and does', 160, 'h'], ['Link', 'how this answers the question', 76, 'v']]; let y = 4; const B = I.map(([a, b, h, k]) => { const z = c.box(250, y + h / 2, 480, h, `<b>${a}</b><small>${b}</small>`, { c: k, fs: 24 }); y += h + 12; return z; });
  say('The paragraph has five parts. | The point is your claim. | The place says who speaks, and when. | The evidence is a short quotation. | The analysis explains what one word means and does. | The link says how this answers the question.', null, ...B);
  say('Analysis should be the longest part, because that is where you explain, and the marks are given.', [B[3].pulse(), tx('**Analysis** is the longest part.')]); }

scene('How to analyse one word');
{ const p = passage(['Thornton talks of his {1:hands}.'], { src: 'North and South: the word used for workers', gap: 44 });
  say('Choose one word from the quotation, and ask four questions. | In North and South, factory workers are called hands.', p.all(1), p.mark(1, 'b'));
  say('What does it mean here? | Workers.', null, ls('What does it **mean** here? [b:Workers.]', 1));
  say('What else does it suggest? | Only the part of the body that does the work.', null, ls('What else does it **suggest**? [b:Only the part that works.]', 2));
  say('Why not a more ordinary word? | Because workers would describe people. Hands leaves out their minds.', null, ls('Why not a more **ordinary** word? [b:“Workers” would describe people.]', 3));
  say('What does the reader think or feel? | That the masters do not see whole human beings.', null, ls('What does the **reader** think? [b:The masters do not see whole people.]', 4)); }

mistake('repeat', 'The common mistake is to repeat the point after the quotation.', 'Othello feels like an outsider. “Haply, for I am black.” This shows that he feels like an outsider.', 'The last sentence says the same as the first, so there is no analysis. | After the quotation, explain one word in it.', 'In “Haply, for I am black”, the word **for** means “because” …');

exam('Based on PreBac Part 3', 'Write one paragraph: how does Othello’s idea of himself affect his belonging?', 'Exam question. Write one paragraph. How does Othello’s idea of himself affect his belonging?');
{ const p = passage(['{1:Haply}, {2:for} I am black'], { src: 'Othello, 3.3', gap: 44 });
  p.read(); say('The word to analyse is for. | Here it means because.', p.mark(2, 'h'), p.note(2, '= because', 'h'));
  say('Nobody in the scene says that his colour is the cause. | He suggests it himself.', null, tx('He gives the reason **himself**.')); }
scene('Model answer');
model('Point', 'Othello begins to judge himself as Venice judges him.', 'b');
model('Place, evidence', 'Alone after Iago’s hints, he looks for a reason why Desdemona might leave him: ‘Haply, for I am black’ (3.3).', 'f');
model('Analysis', 'Here ‘for’ means “because”. Nobody in the scene says that his colour is the cause. He suggests it himself, which shows that he has accepted the prejudice of other people.', 'h');
model('Link', 'He therefore stops feeling that he belongs before Venice has taken anything from him.', 'v');

remember(['Remember: point, place, evidence, analysis, link.', '**Point, place, evidence, analysis, link.**'], ['The analysis is the longest part. It explains one word.', 'The **analysis** is longest and explains one word.'], ['Do not repeat the point after the quotation.', 'Do not repeat the point after the quotation.']);
