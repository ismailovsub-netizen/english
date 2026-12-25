// node make-icons.mjs <lucide icons folder> <name> …   writes english/icons.js with only the drawings that are used (Lucide, ISC licence)
import fs from 'fs'; const [dir, ...n] = process.argv.slice(2), o = {};
for (const k of n) o[k] = fs.readFileSync(`${dir}/${k}.svg`, 'utf8').replace(/<!--.*?-->/s, '').replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '').replace(/\s+/g, ' ').replace(/ \/>/g, ' pathLength="1"/>').trim();
fs.writeFileSync(new URL('icons.js', import.meta.url), '// Lucide icons, ISC licence, https://lucide.dev/license\nconst ICON = ' + JSON.stringify(o) + ';\n'); console.log(Object.keys(o).length);
