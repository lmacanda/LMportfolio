import { PROJECTS } from './projects'

export type Lang = 'EN' | 'PT'

export const SITE_URL = 'https://www.lauramacanda.eu'
export const PATHS: Record<Lang, string> = { EN: '/', PT: '/pt/' }
export const HTML_LANG: Record<Lang, string> = { EN: 'en', PT: 'pt-PT' }

export const langFromPath = (path: string): Lang => (/^\/pt(\/|$)/.test(path) ? 'PT' : 'EN')

export const SEO: Record<Lang, { title: string; description: string; role: string; intro: string }> = {
  EN: {
    title: 'Laura Macanda | Creative Frontend Developer in Lisbon',
    description:
      'Portfolio of Laura Macanda, creative frontend developer in Lisbon. Interactive websites, maps and 3D for culture and research, with React, Next.js and Three.js.',
    role: 'creative frontend developer in Lisbon',
    intro: 'Interactive websites, maps and 3D for culture and research.',
  },
  PT: {
    title: 'Laura Macanda | Frontend Developer Criativa em Lisboa',
    description:
      'Portefólio de Laura Macanda, frontend developer criativa em Lisboa. Websites interativos, mapas e 3D para cultura e investigação, com React, Next.js e Three.js.',
    role: 'frontend developer criativa em Lisboa',
    intro: 'Websites interativos, mapas e 3D para cultura e investigação.',
  },
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Everything search engines and link previews read. Written into the HTML at build time. */
export function headTags(lang: Lang): string {
  const { title, description } = SEO[lang]
  const url = SITE_URL + PATHS[lang]
  const image = `${SITE_URL}/og-image.jpg`
  const personId = `${SITE_URL}/#laura`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: 'Laura Macanda',
        url: `${SITE_URL}/`,
        jobTitle: 'Creative Frontend Developer',
        address: { '@type': 'PostalAddress', addressLocality: 'Lisbon', addressCountry: 'PT' },
        knowsAbout: ['React', 'TypeScript', 'Next.js', 'Three.js', 'Mapbox GL', 'Data visualization'],
        sameAs: ['https://github.com/lmacanda', 'https://www.linkedin.com/in/lauramacandapantano/'],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#page`,
        url,
        name: title,
        description,
        inLanguage: HTML_LANG[lang],
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'ItemList',
        itemListElement: PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'WebSite',
            name: p.label,
            url: p.url,
            description: p.description[lang].split('\n')[0],
            creator: { '@id': personId },
          },
        })),
      },
    ],
  }

  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE_URL}${PATHS.EN}" />`,
    `<link rel="alternate" hreflang="pt" href="${SITE_URL}${PATHS.PT}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${PATHS.EN}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="Laura Macanda" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${lang === 'EN' ? 'en_GB' : 'pt_PT'}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}
