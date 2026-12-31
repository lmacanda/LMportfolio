// Runs after `vite build`. Writes one real HTML page per language, plus the sitemap,
// so search engines and link previews see the content without running JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { render, headTags, HTML_LANG, PATHS, SITE_URL } from '../dist-ssr/entry-server.js'

const template = await readFile('dist/index.html', 'utf8')

for (const lang of ['EN', 'PT']) {
  const html = template
    .replace('<html lang="en">', () => `<html lang="${HTML_LANG[lang]}">`)
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => headTags(lang))
    .replace('<!--app-->', () => render(lang))
  if (html.includes('<!--app-->') || !html.includes('rel="canonical"')) throw new Error(`Prerender failed: ${lang}`)
  await mkdir(`dist${PATHS[lang]}`, { recursive: true })
  await writeFile(`dist${PATHS[lang]}index.html`, html)
}

const alternates = [['en', 'EN'], ['pt', 'PT'], ['x-default', 'EN']]
  .map(([code, l]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE_URL}${PATHS[l]}"/>`)
  .join('\n')
const urls = Object.values(PATHS).map(p => `  <url>\n    <loc>${SITE_URL}${p}</loc>\n${alternates}\n  </url>`).join('\n')
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`
)
await rm('dist-ssr', { recursive: true })
console.log('Prerendered / and /pt/')
