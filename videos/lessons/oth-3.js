// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Othello', 'Act 3: how Iago deceives Othello');
{ const c = stage(230), o = c.person(110, 100, 'Othello', { c: 'b', s: 1.2 }), i = c.person(390, 100, 'Iago', { c: 'x', s: 1.2, mask: 1 }); say('Othello, act three. | You will learn how Iago deceives Othello in one conversation, | and why Othello believes him.', null, stag(.4, o, i), c.link(i, o, 'hints', { c: 'x' })); }

scene('What happens in Act 3 Scene 3');
{ const g = graph({ x: [0, 6], y: [-1.4, 11], h: 340, axes: false }), f = [[.4, 8.4], [1.5, 8.7], [2.5, 8], [3.2, 2.6], [4.2, 1.2], [5, 1], [5.6, 8.6]], y = x => { for (let k = 0; k < f.length - 1; k++) if (x <= f[k + 1][0]) { const t = (x - f[k][0]) / (f[k + 1][0] - f[k][0]), s = t * t * (3 - 2 * t); return f[k][1] + (f[k + 1][1] - f[k][1]) * s; } return 8.6; };
  const ax = ['1', '2', '3', '4', '5'].map((n, k) => g.label(.8 + k * 1.1, -.4, 'Act ' + n, { c: 'm' }));
  say('This drawing shows how far Othello trusts Desdemona in each act.', [stag(.1, ...ax), g.label(.2, 10.2, 'trust in Desdemona', { c: 'b', at: 'e' })]);
  say('At the start of act three scene three, he loves and trusts his wife. | At the end of the same scene, he plans her death.', g.fn(y, 'b', { a: .4, b: 2.6 }), [g.fn(y, 'x', { a: 2.6, b: 3.3 }), g.label(2.95, 9.3, '3.3', { c: 'x' })]);
  say('His trust returns only in act five, | after he has killed her.', g.fn(y, 'b', { a: 3.3, b: 5.6 }), g.dot(5.6, 8.6, '', { c: 'b' }));
  say('Iago does this in one conversation, | and he shows no real evidence.', tx('One conversation, **no real evidence**.')); }

scene('Iago’s method: hint');
{ const p = passage(['Ha, {1:I like not that}.'], { src: 'Iago, 3.3', gap: 44 }), c = stage(200), i = c.person(80, 80, 'Iago', { c: 'x', mask: 1 }), o = c.person(250, 80, 'Othello', { c: 'b' }), ca = c.person(430, 80, 'Cassio', { c: 'm' });
  say('First, Iago reacts as if he has seen something bad. | Cassio is walking away from Desdemona.', stag(.2, i, o, ca), ca.to({ x: 455 }, 1.4));
  p.read();
  say('He does not say what he dislikes. | Othello has to ask.', p.tag(1, 'what does he not like?', 'x'), c.link(o, i, '?', { c: 'b' }));
  say('Second, he repeats Othello’s words and refuses to explain them, | so Othello thinks that he is hiding something terrible.', ls('He **repeats** Othello’s words.'), ls('He **refuses to explain** them.')); }

scene('Iago’s method: warn');
{ const p = passage(['O, beware, my lord, of {1:jealousy}!'], { src: 'Iago, 3.3', gap: 44 });
  p.read(0, 1, '❝❞', 'Third, he warns Othello.');
  say('Othello has not said that he is jealous. | The warning itself puts the idea into Othello’s mind.', p.tag(1, 'Othello has not said he is jealous', 'x'), tx('The **warning** gives Othello the idea.'));
  const c = stage(210), f = ['hint', 'silence', 'warning'].map((s, i) => c.box(86 + i * 164, 50, 142, 70, s, { c: 'x', fs: 24 }));
  say('Hint, | silence, | warning. | Iago rarely makes a direct accusation. Othello has to guess, | and he believes his own guesses.', null, f[0], [c.link(f[0], f[1]), f[1]], [c.link(f[1], f[2]), f[2]], c.box(250, 165, 330, 66, 'Othello guesses', { c: 'b', solid: 1, fs: 25 })); }

scene('Why Othello believes him');
{ const p = passage(['I know {1:our} country disposition well'], { src: 'Iago, 3.3', gap: 44 });
  p.read();
  const c = stage(220), v = c.box(175, 105, 330, 200, '', { c: 'v', op: .1 }), i = c.person(95, 100, 'Iago', { c: 'x', mask: 1 }), d = c.person(245, 100, 'Desdemona', { c: 'h', hair: 1 }), o = c.person(245, 100, 'Othello', { c: 'b' });
  say('Look at the word our. | Our country means Venice. It includes Iago and Desdemona, | and it excludes Othello.', p.tag(1, 'includes Iago, excludes Othello', 'v'), [v, c.label(175, 24, 'Venice', { c: 'v' }), stag(.3, i, d)], c.person(430, 100, 'Othello', { c: 'b' }));
  say('Othello did not grow up in Venice, so he cannot check what Iago says about Venetian women.', tx('Othello **cannot check** the claim.')); }

scene('He blames himself');
{ const p = passage(['{1:Haply}, for {2:I am black}', 'And have not those soft parts', 'of conversation', 'That {3:chamberers} have'], { src: 'Othello, 3.3', gap: [42, 0, 0, 42] });
  p.read(0, 4, '❝❞', 'Soon he looks for the fault in himself.');
  say('Haply means perhaps. | Chamberers are men with elegant social manners.', p.tag(1, 'perhaps', 'm'), p.tag(3, 'men with elegant manners', 'b'));
  say('Iago did not say this. | Othello suggests it himself, so he has accepted the prejudice of other people.', p.mark(2, 'x'), tx('Othello repeats the **prejudice** of others about himself.')); }

scene('The false proof');
{ const c = stage(400), P = [c.person(75, 75, 'Desdemona', { c: 'h', hair: 1 }), c.person(75, 300, 'Emilia', { c: 'v', hair: 1 }), c.person(425, 300, 'Iago', { c: 'x', mask: 1 }), c.person(425, 75, 'Cassio', { c: 'm' })], h = c.icon('spool', 170, 90, 54, { c: 'f', op: .4 }), H = (x, y, d = 1) => h.to({ x, y }, d);
  say('Othello asks for proof that he can see. He calls it the ocular proof.', [stag(.15, ...P), tx('‘the **ocular** proof’ (3.3): proof he can see')]);
  say('Iago uses the handkerchief, Othello’s first gift to his wife. | Desdemona drops it. | Emilia finds it, | and gives it to Iago. | He leaves it in Cassio’s room.', h, H(75, 185), H(165, 300), [c.link(P[1], P[2], '', { c: 'm' }), H(335, 300)], [c.link(P[2], P[3], '', { c: 'x' }), H(335, 90)]);
  say('He also invents a dream, | and says that Cassio spoke of Desdemona in his sleep.', null, tx('An **invented dream** and a **handkerchief**.'));
  say('Neither of them proves anything. Othello accepts a story.', null); }

scene('Common mistake');
{ const c = stage(150); say('Do not write that Iago proves it.', [c.icon('gavel', 250, 72, 120, { c: 'x' }), bad('Iago proves to Othello that Desdemona is unfaithful.')]);
  say('There is nothing to prove, because she is faithful. | Write what he really offers.', null, good('Iago offers hints, an invented dream and a handkerchief, and Othello treats them as proof.')); }

exam('Based on PreBac Part 3', 'How does Shakespeare show that Othello’s place in Venice depends on other people? Use one quotation from 3.3.', 'Exam question. How does Shakespeare show that Othello’s place in Venice depends on other people? Use one quotation from act three, scene three.');
{ const p = passage(['{1:Farewell}! {2:Othello’s} {3:occupation’s} gone!'], { src: 'Othello, 3.3', gap: 44 });
  p.read();
  say('The situation: he has heard only that his wife may be unfaithful. | The surprise: he says goodbye to his profession.', ls('Situation: his wife **may** be unfaithful.'), [p.tag(3, 'his work as a soldier', 'b'), ls('Surprise: he says goodbye to his **work**.')]);
  say('Why? | His marriage and his command both depend on being respected in Venice. | If one is false, he fears that he has lost both.', null, ls('Marriage and command both need **respect in Venice**.'), null);
  scene('Model answer'); say('Now write it. Make a claim, then analyse one word.', tx('Make a claim, then analyse **one word**.')); model('Point', 'Othello believes that he belongs in Venice only while others respect him.', 'b'); model('Analysis', 'By using his own name in ‘Othello’s occupation’s gone’ (3.3), he treats “Othello” as a role that he can lose.'); }

remember(['Remember: Iago hints, stays silent, and warns. Othello guesses the rest.', 'Iago **hints**, stays **silent** and **warns**. Othello guesses.'], ['Othello believes him because he feels like an outsider in Venice.', 'Othello believes him because he feels like an **outsider**.'], ['There is no proof, only a dream and a handkerchief.', 'No proof: only a **dream** and a **handkerchief**.']);
