// accent #ffb27a
// use english/icons.js
// use english/english.js
title('North and South', 'The whole story');
{ const c = stage(200); say('North and South: the whole story. | You will learn the characters, the six stages, and how the novel connects with belonging.', c.icon('house', 130, 100, 120, { c: 'h' }), c.icon('factory', 370, 100, 120, { c: 'k' })); }

scene('What the novel is about');
{ const c = stage(400), n = c.icon('factory', 130, 75, 110, { c: 'k', label: 'Milton, the North' }), s = c.icon('trees', 370, 310, 110, { c: 'h', label: 'Helstone, the South' }), m = c.person(280, 215, 'Margaret', { c: 'b', hair: 1, s: .8 });
  say('Elizabeth Gaskell wrote it. It was first published in 1854 and 1855. | A young woman from the rural South of England | has to move to an industrial town in the North. | She learns to understand its people, and changes her opinion of them.', null, [s, m], [n, c.link(s, n, '', { c: 'f', dash: 1 })], null);
  say('Milton is based on Manchester, where Gaskell lived.', tx('Milton is based on **Manchester**.')); }

scene('The people');
{ const c = stage(500), P = (x, y, n, k, o = {}) => c.person(x, y, n, { c: k, s: .75, ...o }), m = P(250, 60, 'Margaret', 'b', { hair: 1 }), h = P(90, 60, 'Mr and Mrs Hale', 'k'), f = P(420, 60, 'Frederick', 'k'), t = P(110, 225, 'John Thornton', 'x', { hat: 1 }), mt = P(110, 395, 'Mrs Thornton', 'x', { hair: 1 }), g = P(380, 225, 'Nicholas Higgins', 'h'), b = P(300, 395, 'Bessy', 'h', { hair: 1 }), l = P(430, 395, 'Mr Bell', 'k', { hat: 1 });
  say('Margaret Hale is intelligent, proud and kind. | Her parents move with her. | Her brother Frederick took part in a mutiny, a rebellion on a ship, and cannot live in England.', m, [h, c.link(h, m, '', { arrow: 0 })], [f, c.link(f, m, '', { arrow: 0 })]);
  say('John Thornton owns Marlborough Mills. He became rich through his own work. | His mother is strict and loyal.', [t, c.link(m, t, '', { c: 'f', both: 1 })], [mt, c.link(mt, t, '', { arrow: 0 })]);
  say('Nicholas Higgins is a mill worker, and a member of the Union. | His daughter Bessy is dying from lung disease. | Mr Bell is Margaret’s godfather. He leaves her his money.', [g, c.link(m, g, '', { c: 'h', both: 1 })], [b, c.link(b, g, '', { arrow: 0 })], l); }

scene('Six stages'); art('trees:h', 'factory:k', 'users:b');
say('One: Margaret lives in Helstone, a village in the South. | Two: her father leaves the Church of England, and they move to Milton. | Three: she argues with Thornton, and becomes friends with the Higgins family. | Four: a strike becomes a riot. She protects Thornton. He proposes, and she refuses. | Five: her parents die. Her brother visits in secret, and she tells a lie, which Thornton discovers. | Six: she inherits money, he loses his business, and they agree to marry.', li('Helstone, in the **South**'), li('Her father leaves the Church: **Milton**'), li('She argues with Thornton, and meets the **Higgins** family'), li('Strike, **riot**, proposal, refusal'), li('Deaths, a secret visit, **a lie**'), li('Money, loss of business, **marriage**'));

scene('How it connects with belonging');
{ const c = stage(170), a = c.box(125, 85, 225, 140, '<b>At first</b><small>belonging is the place where she grew up</small>', { c: 'h', fs: 26 }), b = c.box(375, 85, 225, 140, '<b>Later</b><small>belonging is made: friendship, work, understanding</small>', { c: 'f', fs: 26 });
  say('At first, Margaret thinks that she belongs to the place where she grew up. | Later, she sees that belonging can be made, through friendship, work and understanding.', a, [b, c.link(a, b)]); }

mistake('heart', 'The common mistake is to call it only a love story.', 'North and South is a romance with some factories in it.', 'Say what the relationship shows about the two regions.', 'The relationship between Margaret and Thornton shows, in two people, how the South and the North might learn to understand each other.');

exam('PreBac Part 3 style', 'Turn this plot fact into an argument: Margaret dislikes Milton at first and later likes it.', 'Exam task. Turn this plot fact into an argument. Margaret dislikes Milton at first, and later likes it.');
say('Ask why. | The town does not change. | She gets to know the people.', tx('**Why** does she change?'), ls('The town does **not** change.'), ls('She gets to know the **people**.'));
model('Claim', 'Gaskell shows that a place becomes home when a person understands and cares about the people who live there.');

remember(['Remember: Helstone is the South, and Milton is the North.', '**Helstone**: South. **Milton**: North.'], ['Mr Hale’s conscience costs the family its home.', 'Mr Hale’s **conscience** costs the family its home.'], ['Belonging can be made.', 'Belonging can be **made**.']);
