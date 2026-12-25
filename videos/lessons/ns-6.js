// accent #ffb27a
// use english/icons.js
// use english/english.js
title('North and South', 'The other characters');
{ const c = stage(200); say('The other characters. | You will learn what each one shows, and how to build a paragraph on a minor character.', stag(.25, ...['h', 'h', 'v', 'k', 'k', 'x'].map((k, i) => c.person(45 + i * 82, 110, '', { c: k, s: .85, hair: i % 2 })))); }

scene('What a minor character does'); art('user:h', 'lightbulb:f');
say('A minor character has a small part, but can show one idea clearly. | In an essay, one minor character can support a whole paragraph.', tx('A small part, **one clear idea**.'), tx('One character can support **a whole paragraph**.'));

scene('The workers');
{ const c = stage(170), h = c.person(90, 85, 'Higgins', { c: 'h' }), b = c.person(250, 85, 'Bessy', { c: 'h', hair: 1 }), o = c.person(410, 85, 'Boucher', { c: 'v' });
  say('Higgins is proud and generous. He supports the Union, and later he cares for Boucher’s children. | Bessy is ill, because cotton dust has destroyed her lungs. | The fluff got into my lungs, and poisoned me. | Boucher is too poor to strike. In the end, he drowns himself.', [h, ls('Higgins: takes **responsibility**')], b, ls('Bessy: ‘The fluff … **poisoned** me’ (Ch. 13)'), [o, ls('Boucher: too **poor to strike**')]); }

scene('The Hales');
{ const c = stage(170), a = c.person(90, 85, 'Mr Hale', { c: 'k' }), b = c.person(250, 85, 'Mrs Hale', { c: 'k', hair: 1 }), o = c.person(410, 85, 'Frederick', { c: 'k' });
  say('Mr Hale follows his conscience. But he makes Margaret tell her mother about the move. | Mrs Hale is unhappy in Milton. She wants to see Frederick before she dies. | Frederick opposed a cruel captain. He would face a death sentence in England, so he lives in Spain.', [a, ls('Mr Hale: **conscience**, but avoids the hard talk')], [b, ls('Mrs Hale: unhappy, wants to see her son')], [o, ls('Frederick: **excluded** by his own country')]); }

scene('Mrs Thornton');
{ const c = stage(150); say('Mrs Thornton is devoted to her son. | She makes a promise about Margaret to Mrs Hale.', c.person(250, 75, 'Mrs Thornton', { c: 'x', hair: 1 }), null);
  const p = passage(['a true friend … {1:Not a tender friend}'], { src: 'Mrs Thornton, Ch. 30', size: 29, gap: 6 });
  p.read(0, 1, '«»');
  say('She is honest about the limits, so the promise is easier to believe. | And she keeps her word.', p.mark(1, 'x'), tx('She is **honest about the limits** and keeps her word.')); }

mistake('list-checks', 'The common mistake is a list of characters.', 'There are many characters, such as Higgins, Bessy, Boucher and Mr Bell.', 'Choose one, and say what this character shows.', 'Higgins gains a new family when he takes responsibility for Boucher’s children.');

exam('PreBac 2024, Part 3 (a), adapted', 'Is the desire to belong a weakness or a strength? Use Boucher.', 'Exam question. Is the desire to belong a weakness or a strength? Use Boucher.');
{ const p = passage(['without {1:his heart} going with it'], { src: 'on Boucher joining the Union, Ch. 36', gap: 44, size: 29 });
  say('Claim: a group can harm the people that it wants to protect.', ls('**Claim**: a group can harm its own members.'));
  p.read(0, 1);
  say('Heart means real agreement. | He is a member by force, and not by choice.', p.tag(1, 'real agreement', 'x'), ls('**Analysis**: a member by force, not by choice.')); }
scene('Model answer');
model('Answer', 'Boucher belongs to the Union in name only. Gaskell uses him to show that membership without choice gives no real support.');

remember(['Remember: Boucher shows membership without choice.', '**Boucher**: membership without choice.'], ['Bessy shows what industry does to workers.', '**Bessy**: what industry does to workers.'], ['Frederick is excluded by his own country.', '**Frederick**: excluded by his own country.']);
