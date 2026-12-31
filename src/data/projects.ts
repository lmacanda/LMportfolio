type Text = { EN: string; PT: string }

export interface Tile {
  src: string
  alt: Text
  /** Part of the image to keep when it is cropped (CSS object-position). Default: left center. */
  focus?: string
  /** Real size. Only needed when the image is shown whole, so the page doesn't jump. */
  width?: number
  height?: number
}

/**
 * The order of the tiles decides their place in the grid.
 *   cover    4 tiles: big, tall right, wide below, square below
 *   colour   5 tiles: tall left, strip below it, wide right, two squares
 *   single   1 tile: the whole image, not cropped
 */
export type Layout = 'cover' | 'colour' | 'single'

export interface Project {
  id: string
  label: string
  year: string
  index: string
  tags: string[]
  description: Text
  url: string
  inProgress: boolean
  coords: string
  layout: Layout
  tiles: Tile[]
  /** Optional: a different bento for phones. Order: tall, square, square, wide. */
  phoneTiles?: Tile[]
}

export const liveLabel = (name: string, lang: 'EN' | 'PT') =>
  lang === 'EN' ? `View live: ${name} (opens in a new tab)` : `Ver projeto: ${name} (abre num novo separador)`

export const PROJECTS: Project[] = [
  {
    id: 'terroir',
    label: 'Radical Urban Cultures',
    year: '2024',
    index: '01',
    tags: ['Next.js', 'Mapbox GL', 'Supabase', 'TypeScript'],
    description: {
      EN: 'Geospatial editorial platform mapping natural wine bars and producers in Lisbon. Custom dark map style, audio interviews, category filtering and a bilingual interface.\n\nThe owner manages the map independently — adding pins, uploading audio and images — through a protected admin panel.',
      PT: 'Plataforma editorial geoespacial que mapeia adegas naturais e produtores em Lisboa. Estilo de mapa escuro personalizado, entrevistas em áudio, filtragem por categoria e interface bilingue.\n\nO proprietário gere o mapa de forma autónoma — adicionando pins, carregando áudio e imagens — através de um painel de administração protegido.',
    },
    url: 'https://vinho-map.vercel.app',
    inProgress: true,
    coords: "38°43'N · 9°08'W",
    layout: 'cover',
    tiles: [
      {
        src: '/images/bento/ruc-title.webp',
        alt: {
          EN: 'Home page title, Radical Urban Cultures, in huge white letters on dark cracked earth',
          PT: 'Título da página inicial, Radical Urban Cultures, em letras brancas enormes sobre terra escura gretada',
        },
      },
      {
        src: '/images/bento/ruc-admin.webp',
        focus: 'center',
        alt: {
          EN: 'Admin form for adding a new pin to the map',
          PT: 'Formulário de administração para adicionar um pin ao mapa',
        },
      },
      {
        src: '/images/bento/ruc-satellite.webp',
        focus: 'left top',
        alt: {
          EN: 'Satellite map of Iberia in ochre and green, with producer pins across Portugal',
          PT: 'Mapa de satélite da Península Ibérica em ocre e verde, com pins de produtores em Portugal',
        },
      },
      {
        src: '/images/bento/ruc-lisbon.webp',
        focus: '70% center',
        alt: {
          EN: 'Pale map of Lisbon with outlined purple, yellow and blue pins',
          PT: 'Mapa claro de Lisboa com pins roxos, amarelos e azuis',
        },
      },
    ],
  },
  {
    id: 'base-pelo-comum',
    label: 'Base pelo Comum',
    year: '2026',
    index: '02',
    tags: ['Next.js 16', 'Sanity CMS', 'TypeScript', 'Vercel'],
    description: {
      EN: 'Editorial website for a Lisbon-based urban research association. Custom Sanity schema, bilingual content (PT/EN), embedded Studio, and fully responsive layout.\n\nBuilt for editors, not developers — content is managed entirely through Sanity without touching code. Currently in active development for the client.',
      PT: 'Website editorial para uma associação de investigação urbana com sede em Lisboa. Schema Sanity personalizado, conteúdo bilingue (PT/EN), Studio incorporado e layout totalmente responsivo.\n\nConstruído para editores, não para programadores — o conteúdo é gerido inteiramente através do Sanity sem tocar no código. Atualmente em desenvolvimento ativo para o cliente.',
    },
    url: 'https://base-pelo-comum.vercel.app/',
    inProgress: true,
    coords: "38°43'N · 9°08'W",
    layout: 'colour',
    tiles: [
      {
        src: '/images/bento/bpc-areas.webp',
        alt: {
          EN: 'Three work areas stacked in pale green, cream and pink',
          PT: 'Três áreas de trabalho empilhadas em verde claro, creme e rosa',
        },
      },
      {
        src: '/images/bento/bpc-logo.webp',
        focus: 'center',
        alt: {
          EN: 'Base pelo Comum logo in black',
          PT: 'Logótipo da Base pelo Comum a preto',
        },
      },
      {
        src: '/images/bento/bpc-hero.webp',
        alt: {
          EN: 'Home page photo: people talking beside self-built houses at sunset, with the words Fazer Comum',
          PT: 'Fotografia da página inicial: pessoas a conversar junto a casas autoconstruídas ao pôr do sol, com as palavras Fazer Comum',
        },
      },
      {
        src: '/images/bento/bpc-houses.webp',
        focus: 'center 70%',
        alt: {
          EN: 'Line drawing of three houses under a lime green sun',
          PT: 'Desenho de linha de três casas sob um sol verde-lima',
        },
      },
      {
        src: '/images/bento/bpc-form.webp',
        focus: 'center',
        alt: {
          EN: 'Contact form with a lime green send button',
          PT: 'Formulário de contacto com um botão de envio verde-lima',
        },
      },
    ],
  },
  {
    id: 'dams-dashboard',
    label: 'DAMS Dashboard',
    year: '2026',
    index: '03',
    tags: ['Next.js', 'TypeScript', 'Mapbox GL', 'Recharts', 'Vercel'],
    description: {
      EN: 'Live map of Portugal\'s hydroelectric dams, paired with the national generation mix and a year-by-year historical reveal. Combines three independent real-world sources, a government shapefile, a live utility API, and respectfully rate-limited scraping of dam records, into one coherent, honestly-caveated story.',
      PT: 'Mapa interativo das barragens hidroelétricas de Portugal, combinado com a matriz energética nacional e uma reconstituição histórica ano a ano. Cruza três fontes de dados reais e independentes. Um shapefile de dados abertos do governo, uma API pública do operador da rede elétrica nacional e a recolha de dados de barragens, respeitando as regras de acesso do site de origem',
    },
    url: 'https://portugal-renewables.vercel.app/',
    inProgress: false,
    coords: "38°43'N · 9°08'W",
    layout: 'single',
    tiles: [
      {
        src: '/images/dams.jpg',
        width: 1907,
        height: 897,
        alt: {
          EN: 'Dashboard with a map of Portuguese dams, an energy mix chart, a list of dams and a 24-hour generation chart',
          PT: 'Painel com um mapa das barragens portuguesas, um gráfico do mix energético, uma lista de barragens e a produção em 24 horas',
        },
      },
    ],
    phoneTiles: [
      {
        src: '/images/bento/dams-map.webp',
        focus: 'center',
        alt: {
          EN: 'Map of Portugal with blue circles sized by dam reservoir',
          PT: 'Mapa de Portugal com círculos azuis proporcionais à albufeira de cada barragem',
        },
      },
      {
        src: '/images/bento/dams-mix.webp',
        focus: 'center',
        alt: {
          EN: 'Energy mix chart: hydro is the largest block, then solar',
          PT: 'Gráfico do mix energético: a hídrica é o maior bloco, seguida da solar',
        },
      },
      {
        src: '/images/bento/dams-list.webp',
        focus: 'center',
        alt: {
          EN: 'List of dams with photo, type and capacity',
          PT: 'Lista de barragens com fotografia, tipo e capacidade',
        },
      },
      {
        src: '/images/bento/dams-chart.webp',
        focus: 'center',
        alt: {
          EN: 'Electricity generation through the day, peaking in the evening',
          PT: 'Produção de eletricidade ao longo do dia, com o pico ao fim da tarde',
        },
      },
    ],
  },
]
