// accent #ffb27a
// use english/icons.js
// use english/english.js
title('North and South', 'Chapters 31 to 52: loss and return');
{ const c = stage(200); say('Chapters thirty-one to fifty-two: loss and return. | You will learn the lie, how Higgins and Thornton come to respect each other, and what the roses mean.', c.icon('rose', 250, 100, 130, { c: 'x' })); }

scene('How the last part is arranged');
{ const c = stage(470), B = flow(c, ['<b>Loss</b><small>Mrs Hale, Boucher, Mr Hale and Mr Bell die</small>', '<b>Lie</b><small>Margaret protects her brother</small>', '<b>Return</b><small>Helstone has changed</small>', '<b>Reversal</b><small>she is rich, he loses his business</small>', '<b>Union</b><small>they agree to marry</small>'], { h: 70, gap: 25, cs: 'mxhfb' });
  say('Loss: Mrs Hale, Boucher, Mr Hale and Mr Bell die. | Lie: Margaret protects her brother with a lie. | Return: she visits Helstone, and sees that it has changed. | Reversal: she becomes rich, and Thornton loses his business. | Union: they agree to marry.', ...B); }

scene('The lie');
{ const c = stage(160), f = c.person(90, 80, 'Frederick', { c: 'k' }), m = c.person(250, 80, 'Margaret', { c: 'b', hair: 1 }), t = c.person(410, 80, 'Thornton', { c: 'x', hat: 1 });
  say('Frederick visits his dying mother in secret. | At the station, a man recognises him, falls in a struggle, and later dies. | A policeman asks Margaret if she was there.', f, c.icon('train-front', 170, 70, 54, { c: 'm' }), m);
  const p = passage(['I {1:was not} there.'], { src: 'Margaret, Ch. 34', size: 30 });
  p.read(0, 1, '«»');
  say('Thornton is a magistrate, a local judge, and he knows that this is false. | He stops the inquiry. But he thinks that Frederick is her lover.', [p.mark(1, 'x'), t], [tx('He **stops the inquiry**.'), tx('He thinks that Frederick is her **lover**.')]); }

scene('Higgins and Thornton');
{ const c = stage(160), h = c.person(110, 80, 'Higgins', { c: 'h' }), t = c.person(390, 80, 'Thornton', { c: 'x', hat: 1 });
  say('Boucher drowns himself. | Higgins looks after his children, and asks Thornton for work. | Thornton refuses, checks the story, and then goes to Higgins himself.', null, [h, t, c.link(h, t, '', { c: 'h', side: 12 })], c.link(t, h, '', { c: 'x', side: 12 }));
  const p = passage(['Will you take work {1:with me}?'], { src: 'Thornton, Ch. 39', gap: 44, size: 30 });
  p.read(0, 1);
  say('With me suggests cooperation. | For me would only suggest an employer and a servant.', p.tag(1, 'cooperation', 'h'), tx('Not “**for** me”: employer and servant.')); }

scene('Helstone again');
{ const p = passage(['… {1:the progress all around me} is {2:right and necessary}.'], { src: 'Margaret, Ch. 46', wrap: 1, size: 29 });
  const c = art('house:h', 'route:f');
  say('In chapter forty-six, Margaret returns, and finds change everywhere.', null);
  p.read(0, 1, '«»');
  say('She accepts the change. | Her home is no longer in the past.', p.mark(2, 'h'), tx('Her home is no longer in the **past**.')); }

mistake('heart', 'The common mistake is to say that only one person is saved.', 'Thornton marries Margaret and she finally has a home.', 'Each of them gives something to the other.', 'Margaret brings money and Thornton brings experience, so each depends on the other, as she said of the ‘two classes’ in Ch. 15.');

exam('PreBac Part 3 style', 'What do the Helstone roses mean at the end of the novel?', 'Exam question. What do the Helstone roses mean at the end of the novel?');
{ const p = passage(['I wanted to see the place where Margaret {1:grew to what she is}'], { src: 'Thornton, Ch. 52', wrap: 1, size: 28 });
  p.read(0, 1);
  say('Before, roses meant the home that she lost. | Now they show that he wanted to understand her past.', ls('**Before**: the home that she lost'), [p.mark(1, 'h'), ls('**Now**: he wants to understand her past')]); }
model('Answer', 'The roses connect the South with a man from the North, so Margaret’s old home becomes part of her new life.');

remember(['Remember: loss, lie, return, reversal, union.', '**Loss, lie, return, reversal, union.**'], ['Work with me shows cooperation.', '‘work **with** me’ (Ch. 39): cooperation.'], ['The roses join her past with her new life.', 'The **roses** join her past with her new life (Ch. 52).']);
