// accent #ffb27a
// use english/icons.js
// use english/english.js
title('Belonging', 'Identity and truth');
{ const c = stage(200); say('Identity and truth. | You will learn the difference between identity and reputation, and why Othello and Margaret end differently.', c.icon('fingerprint-pattern', 150, 100, 115, { c: 'h' }), c.icon('message-circle', 350, 100, 115, { c: 'x' })); }

scene('Identity and reputation');
{ const c = stage(200), a = c.box(125, 100, 232, 170, '', { c: 'h' }), b = c.box(375, 100, 232, 170, '', { c: 'x' });
  say('Identity is who a person is, and who they believe they are. | Reputation is what other people believe about them.', [a, c.icon('fingerprint-pattern', 125, 80, 90, { c: 'h' }), c.label(125, 160, 'identity', { c: 'h' })], [b, c.icon('users', 375, 80, 90, { c: 'x' }), c.label(375, 160, 'reputation', { c: 'x' })]);
  say('In Othello, characters let reputation decide identity. | Margaret learns to separate them.', ls('Othello: reputation **decides** identity'), ls('Margaret: she **separates** them')); }

scene('Othello');
{ const p = passage(['{1:Reputation, reputation, reputation}!'], { src: 'Cassio, 2.3', gap: 6 });
  p.read(0, 1);
  say('Cassio says that he has lost the best part of himself. | Iago tells Cassio that reputation is worthless. Then he tells Othello that it is a jewel. | He says whatever helps his plan.', p.mark(1, 'x'), [ls('Iago to Cassio: **worthless**'), after(.8, ls('Iago to Othello: ‘the immediate **jewel**’ (3.3)'))], null);
  const q = passage(['That’s he that {1:was} Othello. Here I am.'], { src: 'Othello, 5.2', gap: 44 });
  q.read(0, 1);
  say('He speaks of himself in the past tense, as a man who no longer exists.', q.tag(1, 'past tense', 'x')); }

scene('North and South');
{ const p = passage(['what he {1:imagined} her to be, did not alter the fact of what she {2:was}'], { src: 'Margaret’s thoughts, Ch. 46', wrap: 1, size: 28 });
  say('Margaret lies to protect Frederick, and is ashamed that Thornton knows. | Later, she understands something important.', null, null);
  p.read(0, 1, '«»');
  say('Imagined is his opinion. | Was is the fact. | She decides to speak the truth in future.', [p.mark(1, 'x'), ls('[x:‘imagined’]: his opinion')], [p.mark(2, 'h'), ls('[h:‘was’]: the fact')], ls('She decides to **speak the truth** (Ch. 48)')); }

mistake('message-circle', 'The common mistake is to say that reputation is only gossip.', 'Characters care too much about what people think.', 'Say what reputation decides.', 'In these societies reputation decides if a person can work, marry or be believed, so losing it has real results.');

exam('PreBac 2023, Part 3 (b), adapted', 'How does belonging, or its loss, decide the outcome of characters’ lives?', 'Exam question. How does belonging, or its loss, decide the outcome of characters’ lives?');
model('Claim', 'The outcome depends on whether a character can keep an identity after losing the good opinion of others.', 'f');
model('Othello', 'In ‘he that was Othello’ (5.2) the past tense ‘was’ shows that he thinks his identity has ended.', 'b');
scene('Model paragraph');
model('North and South', 'Margaret says plainly, ‘I told a lie’ (Ch. 46). The pronoun ‘I’ accepts responsibility, and she continues her life.', 'v');
model('Judgement', 'Othello cannot live without his public name, but Margaret can admit a fault and remain herself.', 'f');

remember(['Remember: identity is who you are. Reputation is what others believe.', '**Identity**: who you are. **Reputation**: what others believe.'], ['He that was Othello: identity lost.', '‘he that **was** Othello’ (5.2): identity lost.'], ['I told a lie: identity kept.', '‘**I** told a lie’ (Ch. 46): identity kept.']);
