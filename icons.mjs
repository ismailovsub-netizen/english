// Draws the app icons. Needs Playwright; only run it if the design changes: node icons.mjs
import {createRequire} from 'node:module';
const {chromium} = createRequire(import.meta.url)('playwright');
const art = k => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#9a4a00"/><g transform="translate(50 50) scale(${k}) translate(-50 -50)" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M50 32c-10-7-22-8-34-4v44c12-4 24-3 34 4 10-7 22-8 34-4V28c-12-4-24-3-34 4zM50 32v44"/><path d="M27 42c4-1 8 0 12 2M27 53c4-1 8 0 12 2M61 44c4-2 8-3 12-2M61 55c4-2 8-3 12-2" stroke="#ffc999" stroke-width="4"/></g></svg>`;
const b = await chromium.launch(), p = await b.newPage();
for (const [f, s, k] of [['icon-180', 180, 1], ['icon-192', 192, 1], ['icon-512', 512, 1], ['icon-maskable', 512, .78]]) {
  await p.setViewportSize({width: s, height: s});
  await p.setContent(`<style>*{margin:0}svg{display:block;width:100vw}</style>${art(k)}`);
  await p.screenshot({path: `site/${f}.png`});
}
await b.close();
