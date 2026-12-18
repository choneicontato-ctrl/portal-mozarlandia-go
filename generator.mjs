import fs from 'node:fs';
import path from 'node:path';

const SITE = {
  name: 'Portal Mozarlândia Goiás',
  short: 'M1',
  slogan: 'Informação de qualidade, sempre com você!',
  url: 'https://portal-mozarlandia-go.pages.dev',
  email: 'chonei.contato@gmail.com',
  ga4Id: 'G-WZX972667G',
  adsenseId: 'ca-pub-9496112845527598',
  gscMeta: 'ykKJG_ia--MXlgVjE9WdEIVYh3yw3YnrN5ENlqCPX0E',
  bingMeta: '088DE7E39F115B8D192E6809D85F0D91',
  pinterestMeta: 'a6828acd65335c6022b7104037225c99',
  indexNowKey: '4f8a2c9e1b7d3a6f5e0c8d2a9b4e7f1c',
  updatedAt: new Date().toISOString().split('T')[0],
};

const STOREFRONT_BASE = 'https://collshp.com/tradicaoagronegocio?view=storefront';
const PESCADOR_BASE = 'https://pescador-raiz-six.vercel.app/';

const makeShopeeUrl = (medium, campaign) =>
  `${STOREFRONT_BASE}&utm_source=portal_mozarlandia&utm_medium=${encodeURIComponent(medium)}&utm_campaign=${encodeURIComponent(campaign)}`;
const makePescaUrl = (medium, campaign) =>
  `${PESCADOR_BASE}?utm_source=portal_mozarlandia&utm_medium=${encodeURIComponent(medium)}&utm_campaign=${encodeURIComponent(campaign)}`;

const EDITORIAS = [
  { slug: 'mozarlandia', name: 'Mozarlândia', img: '/assets/mozarlandia-capa.jpg' },
  { slug: 'goias', name: 'Goiás', img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=82' },
  { slug: 'politica', name: 'Política', img: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=900&q=82' },
  { slug: 'economia', name: 'Economia', img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=82' },
  { slug: 'agro', name: 'Agro', img: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&q=82' },
  { slug: 'esportes', name: 'Esportes', img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=82' },
  { slug: 'seguranca', name: 'Segurança', img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=82' },
  { slug: 'tecnologia', name: 'Tecnologia', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=82' },
  { slug: 'saude', name: 'Saúde', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=82' },
  { slug: 'brasil', name: 'Brasil', img: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=900&q=82' },
  { slug: 'entretenimento', name: 'Entretenimento', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=82' },
];

const CITIES = [
  { slug: 'mozarlandia', name: 'Mozarlândia - GO', raw: 'Mozarlândia', dist: 'Sede • 1º Lugar (0 km)', desc: 'Todos os serviços públicos, emergências, hospitais, comércio, agropecuária, igrejas, lazer e pesca com localização direta no Google Maps.' },
  { slug: 'araguapaz', name: 'Araguapaz - GO', raw: 'Araguapaz', dist: '38,4 km de Mozarlândia', desc: 'Serviços locais, saúde, agropecuária, comércio e rotas de acesso ao Vale do Araguaia.' },
  { slug: 'aruana', name: 'Aruanã - GO', raw: 'Aruanã', dist: '55,9 km de Mozarlândia', desc: 'Capital do turismo e pesca esportiva no Rio Araguaia: pousadas, hotéis, ranchos, emergências e mapas.' },
  { slug: 'nova-crixas', name: 'Nova Crixás - GO', raw: 'Nova Crixás', dist: '77,7 km de Mozarlândia', desc: 'Forte polo pecuário, comércio rural, serviços públicos e acesso a Bandeirantes e Rio Araguaia.' },
  { slug: 'ceres', name: 'Ceres - GO', raw: 'Ceres', dist: '122 km de Mozarlândia', desc: 'Polo médico, hospitais, clínicas, ensino, bancos e comércio no Vale do São Patrício.' },
  { slug: 'goias', name: 'Cidade de Goiás - GO', raw: 'Goiás', dist: '140 km de Mozarlândia', desc: 'Patrimônio histórico, órgãos regionais, turismo, hotéis, bancos e serviços.' },
  { slug: 'sao-miguel-do-araguaia', name: 'São Miguel do Araguaia - GO', raw: 'São Miguel do Araguaia', dist: '170 km de Mozarlândia', desc: 'Pecuária, agronegócio, porto de Luiz Alves, pesca esportiva e serviços.' },
  { slug: 'goiania', name: 'Goiânia - GO', raw: 'Goiânia', dist: '257 km (~300 km por rodovia)', desc: 'Capital do estado: hospitais de referência, aeroportos, atacadistas e ponto de partida para o Araguaia.' },
];

const SERVICE_CATS = [
  { icon: '🚨', name: 'Emergência 24h', query: 'Policia Militar Delegacia Bombeiros SAMU', items: 'PM 190, SAMU 192, Bombeiros 193 e Delegacia Civil' },
  { icon: '🏥', name: 'Hospitais e Postos de Saúde (UBS)', query: 'Hospital Posto de Saude UBS', items: 'Hospital Municipal, UBS, pronto atendimento e clínicas' },
  { icon: '💊', name: 'Farmácias e Drogarias', query: 'Farmacia Drogaria', items: 'Farmácias de plantão, drogarias e manipulação' },
  { icon: '🏨', name: 'Hotéis, Pousadas e Motéis', query: 'Hotel Pousada Motel', items: 'Hotéis, pousadas para pescadores e motéis' },
  { icon: '🛒', name: 'Supermercados e Alimentação', query: 'Supermercado Acougue Padaria Restaurante', items: 'Supermercados, açougues, padarias e restaurantes' },
  { icon: '🔥', name: 'Distribuidoras de Gás e Água', query: 'Distribuidora de Gas Agua', items: 'Entrega de gás de cozinha (GLP) e água mineral' },
  { icon: '📦', name: 'Correios e Encomendas', query: 'Correios Agencia', items: 'Agência dos Correios, postagens e transportadoras' },
  { icon: '🏦', name: 'Bancos e Lotéricas', query: 'Banco Loterica Caixa Banco do Brasil', items: 'Agências bancárias, caixas eletrônicos 24h e lotéricas' },
  { icon: '🏛️', name: 'Órgãos Públicos e Cartórios', query: 'Prefeitura Camara Forum Cartorio', items: 'Prefeitura, Câmara, Fórum, Cartórios e atendimento' },
  { icon: '🚜', name: 'Agropecuária e Casa do Fazendeiro', query: 'Agropecuaria Casa do Fazendeiro Racoes Veterinaria', items: 'Insumos agrícolas, sal mineral, sementes e ferramentas' },
  { icon: '🐾', name: 'Pet Shop e Clínica Veterinária', query: 'Pet Shop Clinica Veterinaria', items: 'Rações, medicamentos, banho e tosa e veterinários' },
  { icon: '🤝', name: 'Obras Sociais e CRAS', query: 'CRAS Assistencia Social Associacao Projetos Sociais', items: 'CRAS, assistência social, projetos comunitários e entidades' },
  { icon: '⛪', name: 'Igrejas Católicas, Evangélicas e Espíritas', query: 'Igreja Catolica Igreja Evangelica Centro Espirita', items: 'Paróquias, templos evangélicos e centros espíritas' },
  { icon: '🌳', name: 'Lagos, Parques e Praças', query: 'Lago Parque Praca Balneario', items: 'Lago municipal, praças, parques e áreas de lazer' },
  { icon: '🏪', name: 'Pequenos Negócios e MEI', query: 'Comercio Local Servicos Autonomos MEI', items: 'Comércio local, prestadores autônomos e empresas MEI' },
  { icon: '⛽', name: 'Postos, Oficinas e Borracharias', query: 'Posto Combustivel Oficina Mecanica Borracharia', items: 'Postos de combustível, mecânicas, autoelétricas e borracharias' },
];

const outDir = path.join(process.cwd(), 'dist');
fs.mkdirSync(path.join(outDir, 'cidades'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'editorias'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'assets'), { recursive: true });
if (fs.existsSync(path.join(process.cwd(), 'assets'))) {
  for (const f of fs.readdirSync(path.join(process.cwd(), 'assets'))) {
    fs.copyFileSync(path.join(process.cwd(), 'assets', f), path.join(outDir, 'assets', f));
  }
}

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function stripResidualHtml(s = '') {
  return String(s)
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatRelativePt(isoOrDate) {
  const now = Date.now();
  const ts = new Date(isoOrDate || Date.now()).getTime();
  if (Number.isNaN(ts)) return 'Há 1 hora';
  const diffMin = Math.max(8, Math.round((now - ts) / 60000));
  if (diffMin < 60) return `Há ${diffMin} min`;
  const diffH = Math.round(diffMin / 60);
  if (diffH === 1) return 'Há 1 hora';
  if (diffH < 24) return `Há ${diffH} horas`;
  const diffD = Math.round(diffH / 24);
  if (diffD === 1) return 'Há 1 dia';
  if (diffD <= 7) return `Há ${diffD} dias`;
  return new Date(ts).toLocaleDateString('pt-BR');
}

// Inline SVG for the signature slanted Green + Golden-Yellow M1 emblem with curved leaf swoosh
function renderM1EmblemSvg(uid = 'hdr', width = 104, height = 46, onLight = false) {
  const mStroke = onLight ? '#065F24' : '#FFFFFF';
  const oneStroke = onLight ? '#C97A00' : '#FFF7CC';
  const shadowOpacity = onLight ? '0.26' : '0.36';
  return `<svg class="m1-emblem-svg" width="${width}" height="${height}" viewBox="0 0 156 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="mGreen_${uid}" x1="0" y1="4" x2="0" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#22C55E"/>
        <stop offset="52%" stop-color="#0F9D42"/>
        <stop offset="100%" stop-color="#076B29"/>
      </linearGradient>
      <linearGradient id="mGold_${uid}" x1="0" y1="4" x2="0" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FFE84D"/>
        <stop offset="45%" stop-color="#FFC800"/>
        <stop offset="100%" stop-color="#DF8900"/>
      </linearGradient>
      <linearGradient id="mSwoosh_${uid}" x1="48" y1="58" x2="122" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#0B7A31"/>
        <stop offset="55%" stop-color="#24C85E"/>
        <stop offset="100%" stop-color="#FFD400"/>
      </linearGradient>
      <filter id="mShadow_${uid}" x="-10%" y="-10%" width="125%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-color="#000000" flood-opacity="${shadowOpacity}"/>
      </filter>
    </defs>
    <g filter="url(#mShadow_${uid})">
      <!-- Bold slanted M in Goiás green -->
      <path d="M9 60L24 8H45L53 36L72 8H93L78 60H60L70 25L51 53H40L33 25L23 60H9Z" fill="url(#mGreen_${uid})" stroke="${mStroke}" stroke-width="1.3" stroke-linejoin="round"/>
      <!-- Bold slanted 1 in golden yellow -->
      <path d="M112 8H132L117 60H97L108 22L97 26L100 14L112 8Z" fill="url(#mGold_${uid})" stroke="${oneStroke}" stroke-width="1.2" stroke-linejoin="round"/>
      <!-- Curved green-to-gold leaf swoosh bridging M and 1 -->
      <path d="M46 61C63 45 84 35 110 31C91 41 74 52 60 63C55 63 50 62 46 61Z" fill="url(#mSwoosh_${uid})"/>
    </g>
  </svg>`;
}

const CLOCK_SVG = `<svg class="meta-clock" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></svg>`;

const rawArticles = fs.existsSync('articles.json')
  ? JSON.parse(fs.readFileSync('articles.json', 'utf8').replace(/^\uFEFF/, ''))
  : [];
const articles = rawArticles
  .map((a, idx) => {
    const ed = a.category || (idx === 0 ? 'Agro' : 'Mozarlândia');
    const edObj = EDITORIAS.find((e) => e.name.toLowerCase() === ed.toLowerCase()) || EDITORIAS[0];
    const cleanTitle = stripResidualHtml(a.title || a.topic || '');
    const cleanDesc = stripResidualHtml(a.description || '');
    const badImage = !a.image || /\.svg(\?|$)/i.test(a.image) || /logo[-_]|1x1|ebc\.(?:png|gif)/i.test(a.image);
    return {
      ...a,
      title: cleanTitle,
      description: cleanDesc,
      category: edObj.name,
      categorySlug: edObj.slug,
      image: badImage ? edObj.img : a.image,
      source: stripResidualHtml(a.source || 'Redação M1 Mozarlândia'),
      publishedAt: a.publishedAt || SITE.updatedAt,
      publishedIso: a.publishedIso || `${a.publishedAt || SITE.updatedAt}T12:00:00.000Z`,
      relTime: formatRelativePt(a.publishedIso || a.publishedAt),
    };
  })
  .filter((a) => a.title && a.slug);

// Smart homepage curation:
// 1. Lead story: prioritize Mozarlândia or Goiás regional news with crisp image
// 2. 3 Secondary stories: prioritize distinct editorias (Política, Agro, Esportes, Economia) with unique images
// 3. 5 Últimas Notícias: 5 distinct stories with varied badges (Saúde, Goiás, Agro, Tecnologia, Segurança) & unique images
const usedSlugs = new Set();
const usedImages = new Set();

function pickStory(preferredCats = [], allowSharedImage = false) {
  for (const cat of preferredCats) {
    const found = articles.find(
      (a) =>
        !usedSlugs.has(a.slug) &&
        a.category.toLowerCase() === cat.toLowerCase() &&
        (allowSharedImage || !usedImages.has(a.image))
    );
    if (found) {
      usedSlugs.add(found.slug);
      usedImages.add(found.image);
      return found;
    }
  }
  const any = articles.find(
    (a) => !usedSlugs.has(a.slug) && (allowSharedImage || !usedImages.has(a.image))
  ) || articles.find((a) => !usedSlugs.has(a.slug)) || articles[0];
  if (any) {
    usedSlugs.add(any.slug);
    usedImages.add(any.image);
  }
  return any;
}

const lead = pickStory(['Mozarlândia', 'Goiás']);
const secondary = [
  pickStory(['Política', 'Economia']),
  pickStory(['Agro']),
  pickStory(['Esportes', 'Goiás']),
].filter(Boolean);

const latestFive = [
  pickStory(['Saúde']),
  pickStory(['Goiás', 'Mozarlândia']),
  pickStory(['Agro', 'Economia']),
  pickStory(['Tecnologia']),
  pickStory(['Segurança', 'Goiás', 'Política']),
].filter(Boolean);

// Most read list: mix of regional Mozarlândia/Goiás + national highlights
const mostRead = [
  ...articles.filter((a) => a.category === 'Mozarlândia').slice(0, 2),
  ...articles.filter((a) => a.category === 'Goiás').slice(0, 1),
  ...articles.filter((a) => a.category === 'Agro').slice(0, 1),
  ...articles.filter((a) => a.category === 'Economia' || a.category === 'Saúde').slice(0, 2),
];
const seenRank = new Set();
const topFiveRead = [];
for (const item of [...mostRead, ...articles]) {
  if (item && !seenRank.has(item.slug)) {
    seenRank.add(item.slug);
    topFiveRead.push(item);
  }
  if (topFiveRead.length === 5) break;
}

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="10" fill="#C81005"/>
  <path d="M7 47L15 17H27L31 33L41 17H53L45 47H35L40 27L30 43H24L20 27L15 47H7Z" fill="#16A34A"/>
  <path d="M51 17H60L52 47H43L49 25L44 27L45 20L51 17Z" fill="#FFD000"/>
</svg>\n`;
fs.writeFileSync(path.join(outDir, 'favicon.svg'), faviconSvg);

const css = `:root{
  --red-top:#E11B0C;
  --red-main:#C81005;
  --red-deep:#980904;
  --red-badge:#D11507;
  --green-m1:#129A41;
  --gold-m1:#FFD000;
  --bg:#FFFFFF;
  --card-soft:#FAFAFB;
  --text:#171717;
  --text-soft:#374151;
  --muted:#6B7280;
  --border:#E5E7EB;
  --border-fine:#ECEEF2;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0;
  font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;
  background:var(--bg);
  color:var(--text);
  line-height:1.42;
  -webkit-font-smoothing:antialiased;
}
a{color:inherit}

.container{max-width:1220px;margin:0 auto;padding:0 18px}

/* 1. TOP UTILITY BAR */
.utility-bar{
  background:#FFFFFF;
  border-bottom:1px solid var(--border);
  font-size:.77rem;
  height:32px;
  display:flex;
  align-items:center;
}
.utility-inner{
  display:flex;
  justify-content:space-between;
  align-items:center;
  width:100%;
}
.utility-links{display:flex;align-items:center;gap:0;flex-wrap:wrap}
.utility-links a{
  text-decoration:none;
  font-weight:800;
  padding:0 10px;
  position:relative;
  letter-spacing:-.2px;
  transition:opacity .15s;
}
.utility-links a:first-child{padding-left:0}
.utility-links a:not(:last-child)::after{
  content:"";
  position:absolute;
  right:0;
  top:50%;
  transform:translateY(-50%);
  width:1px;
  height:12px;
  background:#D1D5DB;
}
.utility-links a:hover{opacity:.78}
.u-blue{color:#0669DE}
.u-red{color:#C4170C}
.u-green{color:#06AA48}
.u-orange{color:#FF6700}
.u-crimson{color:#E31B23}

.utility-login{
  display:inline-flex;
  align-items:center;
  gap:6px;
  text-decoration:none;
  font-weight:700;
  font-size:.78rem;
  color:#1F2937;
}
.utility-login:hover{color:var(--red-main)}

/* 2. MAIN RED BROADCAST HEADER WITH SUBTLE DIAGONAL SHEEN TEXTURE */
.main-header{
  position:relative;
  background:
    linear-gradient(115deg, rgba(255,255,255,0) 48%, rgba(255,90,70,.16) 66%, rgba(255,255,255,0) 82%),
    linear-gradient(180deg, var(--red-top) 0%, var(--red-main) 62%, #B50B04 100%);
  color:#FFFFFF;
  min-height:78px;
  display:flex;
  align-items:center;
  border-top:1px solid rgba(255,255,255,.12);
}
.header-grid{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:16px;
  padding:10px 18px;
  width:100%;
}
.brand-left{display:flex;align-items:center;gap:14px}
.menu-btn{
  background:transparent;
  border:0;
  color:#FFFFFF;
  padding:6px 14px 6px 0;
  font-weight:800;
  font-size:.82rem;
  cursor:pointer;
  display:inline-flex;
  align-items:center;
  gap:8px;
  letter-spacing:.4px;
  border-right:1px solid rgba(255,255,255,.22);
  height:40px;
}
.menu-btn:hover{opacity:.9}
.m1-logo-link{
  display:inline-flex;
  align-items:center;
  text-decoration:none;
  padding-right:14px;
  border-right:1.5px solid rgba(255,255,255,.55);
}
.brand-text{display:flex;flex-direction:column;justify-content:center}
.brand-title{
  margin:0;
  font-size:1.54rem;
  font-weight:800;
  color:#FFFFFF;
  line-height:1.1;
  letter-spacing:-.4px;
  text-shadow:0 1px 2px rgba(0,0,0,.16);
}
.brand-slogan{
  font-size:.84rem;
  font-weight:400;
  color:rgba(255,255,255,.95);
  margin-top:3px;
}

.header-right{display:flex;align-items:center;gap:16px}
.search-form{
  display:flex;
  align-items:center;
  background:#FFFFFF;
  border-radius:999px;
  padding:0 14px;
  height:38px;
  width:270px;
  box-shadow:inset 0 1px 2px rgba(0,0,0,.06),0 2px 6px rgba(0,0,0,.12);
  border:1px solid rgba(0,0,0,.06);
}
.search-icon-btn{
  background:transparent;
  border:0;
  color:var(--red-main);
  display:inline-flex;
  align-items:center;
  justify-content:center;
  padding:0 8px 0 0;
  cursor:pointer;
}
.search-form input{
  border:0;
  padding:4px 0;
  font-size:.85rem;
  width:100%;
  outline:none;
  color:var(--text);
  background:transparent;
  font-family:inherit;
}
.search-form input::placeholder{color:#6B7280}

.weather-hdr{
  display:flex;
  align-items:center;
  gap:9px;
  color:#FFFFFF;
  line-height:1.12;
  padding-left:16px;
  border-left:1px solid rgba(255,255,255,.26);
  min-width:136px;
}
.weather-temp{font-size:1.34rem;font-weight:800;letter-spacing:-.4px}
.weather-city{font-size:.69rem;font-weight:500;opacity:.95;white-space:nowrap}

/* 3. DARK RED STICKY SUB-NAVIGATION */
.nav-bar{
  background:var(--red-deep);
  position:sticky;
  top:0;
  z-index:50;
  box-shadow:0 2px 5px rgba(0,0,0,.12);
  border-top:1px solid rgba(0,0,0,.14);
}
.nav-scroll{
  display:flex;
  align-items:center;
  overflow-x:auto;
  scrollbar-width:none;
  height:38px;
}
.nav-scroll::-webkit-scrollbar{display:none}
.nav-scroll a{
  color:#FFFFFF;
  text-decoration:none;
  font-weight:700;
  font-size:.76rem;
  padding:0 15px;
  height:100%;
  display:inline-flex;
  align-items:center;
  white-space:nowrap;
  position:relative;
  text-transform:uppercase;
  letter-spacing:.35px;
  transition:background .15s;
}
.nav-scroll a:first-child{padding-left:6px;padding-right:16px}
.nav-scroll a:not(:last-child)::after{
  content:"";
  position:absolute;
  right:0;
  top:50%;
  transform:translateY(-50%);
  width:1px;
  height:14px;
  background:rgba(255,255,255,.24);
}
.nav-scroll a:hover{background:rgba(0,0,0,.18)}

/* 4. ABOVE-THE-FOLD 2-ZONE EDITORIAL MATRIX (EXACT 1:1 MOCKUP GEOMETRY) */
.fold-matrix{
  display:grid;
  grid-template-columns:minmax(0,1fr) 268px;
  gap:18px;
  margin-top:16px;
  align-items:stretch;
}
.fold-main{
  display:flex;
  flex-direction:column;
  gap:16px;
  min-width:0;
}
.fold-side{
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  gap:16px;
}

.hero-pair{
  display:grid;
  grid-template-columns:1.38fr 1fr;
  gap:18px;
  padding-bottom:16px;
  border-bottom:1px solid var(--border);
}

/* Lead Story */
.lead-story{
  position:relative;
  border-radius:3px;
  overflow:hidden;
  background:#0F172A;
  display:block;
  text-decoration:none;
  height:376px;
  box-shadow:0 1px 4px rgba(0,0,0,.08);
}
.lead-story img{
  width:100%;
  height:100%;
  object-fit:cover;
  display:block;
  transition:transform .4s ease;
}
.lead-story:hover img{transform:scale(1.025)}
.lead-overlay{
  position:absolute;
  inset:0;
  display:flex;
  flex-direction:column;
  justify-content:flex-end;
  padding:22px 22px 18px;
  background:linear-gradient(180deg, rgba(0,0,0,0.02) 24%, rgba(0,0,0,0.58) 56%, rgba(0,0,0,0.91) 100%);
}
.ed-tag{
  display:inline-block;
  align-self:flex-start;
  background:var(--red-badge);
  color:#FFFFFF;
  font-size:.69rem;
  font-weight:800;
  padding:3px 9px;
  border-radius:2px;
  text-transform:uppercase;
  letter-spacing:.45px;
  line-height:1.2;
}
.lead-overlay h2{
  margin:8px 0 7px;
  color:#FFFFFF;
  font-size:clamp(1.32rem,2.05vw,1.66rem);
  line-height:1.15;
  font-weight:800;
  letter-spacing:-.35px;
  text-shadow:0 1px 3px rgba(0,0,0,.35);
}
.lead-overlay p{
  margin:0 0 10px;
  color:rgba(255,255,255,.91);
  font-size:.86rem;
  line-height:1.38;
  display:-webkit-box;
  -webkit-line-clamp:2;
  -webkit-box-orient:vertical;
  overflow:hidden;
}
.lead-meta{
  display:inline-flex;
  align-items:center;
  gap:5px;
  font-size:.74rem;
  color:rgba(255,255,255,.84);
  font-weight:500;
}
.lead-story::after{
  content:"";
  position:absolute;
  left:0;
  bottom:0;
  width:155px;
  height:3px;
  background:var(--red-badge);
}

/* 3 Secondary Stories */
.sec-list{
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  height:376px;
}
.sec-item{
  display:grid;
  grid-template-columns:148px 1fr;
  gap:12px;
  padding-bottom:12px;
  border-bottom:1px solid var(--border-fine);
  text-decoration:none;
  align-items:center;
}
.sec-item:last-child{border-bottom:0;padding-bottom:0}
.sec-item img{
  width:148px;
  height:104px;
  object-fit:cover;
  border-radius:3px;
  display:block;
  border:1px solid rgba(0,0,0,.06);
}
.sec-cat{
  font-size:.72rem;
  font-weight:800;
  color:var(--red-main);
  text-transform:uppercase;
  letter-spacing:.35px;
  display:block;
  margin-bottom:3px;
}
.sec-item h3{
  margin:0 0 6px;
  font-size:.98rem;
  line-height:1.22;
  color:var(--text);
  font-weight:800;
  letter-spacing:-.2px;
  display:-webkit-box;
  -webkit-line-clamp:3;
  -webkit-box-orient:vertical;
  overflow:hidden;
}
.sec-item:hover h3{color:var(--red-main)}
.sec-meta{
  display:inline-flex;
  align-items:center;
  gap:5px;
  font-size:.73rem;
  color:var(--muted);
}
.meta-clock{flex-shrink:0;opacity:.85}

/* Right Sidebar Top: MAIS LIDAS */
.sidebar-box{
  border:1px solid var(--border);
  border-radius:4px;
  padding:14px 16px;
  background:var(--card-soft);
  box-shadow:0 1px 2px rgba(0,0,0,.02);
  height:376px;
  display:flex;
  flex-direction:column;
}
.sidebar-title{
  margin:0 0 8px;
  font-size:.94rem;
  font-weight:800;
  color:var(--red-main);
  border-bottom:1px solid var(--border);
  padding-bottom:9px;
  text-transform:uppercase;
  display:flex;
  align-items:center;
  gap:8px;
  letter-spacing:.25px;
}
.rank-list{
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  flex:1;
}
.rank-item{
  display:flex;
  gap:10px;
  padding:8px 0;
  border-bottom:1px solid var(--border-fine);
  text-decoration:none;
  align-items:flex-start;
}
.rank-item:last-child{border-bottom:0;padding-bottom:2px}
.rank-num{
  font-weight:800;
  font-size:1.12rem;
  color:var(--red-main);
  min-width:16px;
  line-height:1.15;
}
.rank-text{
  font-size:.8rem;
  font-weight:700;
  color:#1F2937;
  line-height:1.28;
  display:-webkit-box;
  -webkit-line-clamp:2;
  -webkit-box-orient:vertical;
  overflow:hidden;
}
.rank-item:hover .rank-text{color:var(--red-main)}

/* Bottom-Left: ÚLTIMAS NOTÍCIAS (5 CARDS) */
.section-head{
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin:0 0 10px;
}
.section-head-spaced{
  margin:30px 0 12px;
  padding-bottom:7px;
  border-bottom:1px solid var(--border);
}
.section-head h2{
  margin:0;
  font-size:1.02rem;
  font-weight:800;
  color:var(--red-main);
  text-transform:uppercase;
  border-left:4px solid var(--red-main);
  padding-left:9px;
  letter-spacing:.2px;
  line-height:1.15;
}
.see-all-link{
  color:var(--red-main);
  font-weight:700;
  font-size:.78rem;
  text-decoration:none;
  display:inline-flex;
  align-items:center;
  gap:4px;
}
.see-all-link:hover{text-decoration:underline}

.news-grid-5{
  display:grid;
  grid-template-columns:repeat(5,minmax(0,1fr));
  gap:12px;
}
.news-card{
  border:1px solid var(--border-fine);
  border-radius:4px;
  overflow:hidden;
  background:#FFFFFF;
  text-decoration:none;
  display:flex;
  flex-direction:column;
  box-shadow:0 1px 2px rgba(0,0,0,.03);
  transition:transform .16s ease, box-shadow .16s ease;
}
.news-card:hover{
  transform:translateY(-2px);
  box-shadow:0 4px 12px rgba(0,0,0,.07);
}
.news-thumb{
  position:relative;
  height:106px;
  overflow:hidden;
  background:#111;
}
.news-thumb::after{
  content:"";
  position:absolute;
  inset:auto 0 0;
  height:44px;
  background:linear-gradient(180deg,transparent,rgba(0,0,0,.55));
  pointer-events:none;
}
.news-thumb img{
  width:100%;
  height:100%;
  object-fit:cover;
  display:block;
}
.news-thumb .ed-tag{
  position:absolute;
  left:7px;
  bottom:7px;
  z-index:2;
  font-size:.58rem;
  padding:2px 6px;
  margin:0;
}
.news-card-body{
  padding:9px 10px 11px;
  display:flex;
  flex-direction:column;
  gap:5px;
  flex:1;
}
.news-card h3{
  margin:0;
  font-size:.79rem;
  line-height:1.28;
  color:var(--text);
  font-weight:800;
  display:-webkit-box;
  -webkit-line-clamp:3;
  -webkit-box-orient:vertical;
  overflow:hidden;
}
.news-card:hover h3{color:var(--red-main)}

/* Bottom-Right: SCENIC M1 BRAND CARD (Sempre com você!) */
.m1-scenic-card{
  position:relative;
  border-radius:4px;
  overflow:hidden;
  border:1px solid #D8E2EC;
  height:208px;
  background:
    linear-gradient(180deg, rgba(214,240,255,.92) 0%, rgba(255,255,255,.88) 48%, rgba(16,45,25,.55) 78%, rgba(12,34,18,.82) 100%),
    url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80') center bottom/cover no-repeat;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  text-align:center;
  padding:14px 12px 12px;
  box-shadow:0 1px 3px rgba(0,0,0,.06);
  text-decoration:none;
}
.m1-scenic-wave-top{
  position:absolute;
  top:0;
  left:0;
  width:100%;
  height:52px;
  pointer-events:none;
}
.m1-scenic-wave-btm{
  position:absolute;
  bottom:0;
  right:0;
  width:100%;
  height:36px;
  pointer-events:none;
}
.m1-scenic-content{
  position:relative;
  z-index:2;
  display:flex;
  flex-direction:column;
  align-items:center;
  margin-top:8px;
}
.m1-scenic-title{
  font-size:.93rem;
  font-weight:800;
  color:#0F172A;
  margin-top:3px;
  letter-spacing:-.2px;
  text-shadow:0 1px 0 rgba(255,255,255,.85);
}
.m1-scenic-script{
  margin-top:10px;
  font-family:Georgia,'Times New Roman',serif;
  font-style:italic;
  font-weight:700;
  font-size:1.05rem;
  color:#FFFFFF;
  text-shadow:0 1px 4px rgba(0,0,0,.85), 0 0 10px rgba(0,0,0,.45);
}

/* LOWER SECTIONS */
.news-grid{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:14px;
}
.news-grid .news-thumb{height:132px}
.news-grid .news-card h3{font-size:.88rem}

.partner-strip{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:14px;
  margin:26px 0 8px;
}
.ad-banner{
  background:var(--card-soft);
  border:1px solid var(--border);
  border-left:4px solid var(--red-main);
  padding:14px 18px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:14px;
  border-radius:4px;
}
.btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  background:var(--red-main);
  color:#FFFFFF;
  padding:8px 14px;
  border-radius:4px;
  text-decoration:none;
  font-weight:700;
  font-size:.81rem;
  border:0;
  cursor:pointer;
  white-space:nowrap;
  transition:background .15s;
}
.btn:hover{background:var(--red-deep)}
.btn-outline{
  background:#FFFFFF;
  color:var(--red-main);
  border:1px solid var(--red-main);
}
.btn-outline:hover{background:#FEF2F2}

.maps-grid{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:12px;
  margin:12px 0;
}
.map-card{
  border:1px solid var(--border);
  border-radius:4px;
  padding:13px 14px;
  background:#FFFFFF;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  gap:10px;
  transition:border-color .15s, box-shadow .15s;
}
.map-card:hover{
  border-color:#FCA5A5;
  box-shadow:0 3px 10px rgba(0,0,0,.04);
}
.map-card h3{margin:0;font-size:.9rem;font-weight:800;color:var(--text)}
.map-card p{margin:4px 0 0;font-size:.79rem;color:var(--muted);line-height:1.38}

/* DRAWER / SEARCH FILTER NOTICE */
.search-status{
  display:none;
  margin:14px 0 4px;
  padding:10px 14px;
  background:#FEF2F2;
  border:1px solid #FECACA;
  border-radius:4px;
  font-size:.85rem;
  color:#991B1B;
  font-weight:600;
}

.site-footer{
  background:#141414;
  color:#D4D4D8;
  margin-top:40px;
  padding:26px 0;
  font-size:.83rem;
  border-top:4px solid var(--red-main);
}
.footer-inner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px}
.footer-links{display:flex;gap:16px;flex-wrap:wrap}
.footer-links a{color:#E4E4E7;text-decoration:none;font-weight:600}
.footer-links a:hover{color:#FFFFFF;text-decoration:underline}

@media(max-width:1080px){
  .fold-matrix{grid-template-columns:1fr}
  .sidebar-box,.sec-list{height:auto}
  .news-grid-5{grid-template-columns:repeat(3,1fr)}
  .news-grid,.maps-grid{grid-template-columns:repeat(2,1fr)}
  .partner-strip{grid-template-columns:1fr}
}
@media(max-width:760px){
  .header-grid{flex-wrap:wrap}
  .hero-pair{grid-template-columns:1fr}
  .lead-story{height:310px}
  .news-grid-5,.news-grid,.maps-grid{grid-template-columns:1fr}
  .search-form{width:100%}
  .header-right{width:100%;justify-content:space-between}
}`;

fs.writeFileSync(path.join(outDir, 'styles.css'), css);

const WEATHER_SVG = `<svg width="36" height="30" viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="16" cy="14" r="7" fill="#FFD400"/>
  <g stroke="#FFD400" stroke-width="2" stroke-linecap="round">
    <line x1="16" y1="3" x2="16" y2="5.2"/>
    <line x1="6" y1="14" x2="8.2" y2="14"/>
    <line x1="8.8" y1="6.8" x2="10.4" y2="8.4"/>
    <line x1="23.2" y1="6.8" x2="21.6" y2="8.4"/>
  </g>
  <path d="M13 29H33.5C37.1 29 40 26.2 40 22.7C40 19.4 37.4 16.7 34.1 16.5C33.1 12.2 29.2 9 24.6 9C19.5 9 15.3 12.8 14.9 17.8C11.6 18.2 9 21 9 24.4C9 27 10.8 29 13 29Z" fill="#FFFFFF"/>
</svg>`;

const CHART_BARS_SVG = `<svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="1" y="10" width="3.6" height="7" rx="0.8" fill="#C81005"/>
  <rect x="7.2" y="6" width="3.6" height="11" rx="0.8" fill="#C81005"/>
  <rect x="13.4" y="1.5" width="3.6" height="15.5" rx="0.8" fill="#C81005"/>
</svg>`;

const HOME_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.2L2.5 11.2H5.5V20.5H10.2V14.8H13.8V20.5H18.5V11.2H21.5L12 3.2Z"/></svg>`;

const layout = (title, desc, canonicalPath, bodyHtml, extraHead = '') => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <meta name="google-site-verification" content="${esc(SITE.gscMeta)}">
  <meta name="msvalidate.01" content="${esc(SITE.bingMeta)}">
  <meta name="p:domain_verify" content="${esc(SITE.pinterestMeta)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="canonical" href="${esc(SITE.url)}${canonicalPath}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(SITE.url)}${canonicalPath}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  ${extraHead}
  <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(SITE.ga4Id)}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(SITE.ga4Id)}');</script>
</head>
<body>
  <div class="utility-bar">
    <div class="container utility-inner">
      <div class="utility-links">
        <a href="/" class="u-blue">m1.goias</a>
        <a href="/cidades/mozarlandia" class="u-red">m1</a>
        <a href="/editorias/agro" class="u-green">agro</a>
        <a href="/editorias/esportes" class="u-orange">esportes</a>
        <a href="/#servicos" class="u-crimson">mozarlândia maps</a>
      </div>
      <a href="/cadastrar" class="utility-login" aria-label="Entrar ou Anunciar">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.34 0-10 1.68-10 5v2h20v-2c0-3.32-6.66-5-10-5z"/></svg>
        <span>Entrar</span>
      </a>
    </div>
  </div>

  <header class="main-header">
    <div class="container header-grid">
      <div class="brand-left">
        <button type="button" class="menu-btn" onclick="document.getElementById('servicos')?document.getElementById('servicos').scrollIntoView({behavior:'smooth'}):window.location.href='/#servicos'">
          <svg width="20" height="16" viewBox="0 0 22 16" fill="none" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><line x1="1" y1="2" x2="21" y2="2"/><line x1="1" y1="8" x2="21" y2="8"/><line x1="1" y1="14" x2="21" y2="14"/></svg>
          <span>MENU</span>
        </button>
        <a href="/" class="m1-logo-link" aria-label="M1 Portal Mozarlândia Goiás">
          ${renderM1EmblemSvg('hdr', 102, 45)}
        </a>
        <div class="brand-text">
          <div class="brand-title">Portal Mozarlândia Goiás</div>
          <div class="brand-slogan">Informação de qualidade, sempre com você!</div>
        </div>
      </div>

      <div class="header-right">
        <form class="search-form" id="m1SearchForm">
          <button type="submit" class="search-icon-btn" aria-label="Buscar">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.4" y2="16.4"/></svg>
          </button>
          <input type="search" id="qInput" placeholder="Buscar notícias..." autocomplete="off">
        </form>
        <div class="weather-hdr" title="Clima em tempo real em Mozarlândia - GO (Open-Meteo)">
          ${WEATHER_SVG}
          <div>
            <div class="weather-temp" id="clima-hdr-temp">28°C</div>
            <div class="weather-city">Mozarlândia - GO</div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <nav class="nav-bar" id="navBar">
    <div class="container nav-scroll">
      <a href="/" aria-label="Início">${HOME_ICON_SVG}</a>
      <a href="/editorias/goias">Goiás</a>
      <a href="/cidades/mozarlandia">Mozarlândia</a>
      <a href="/editorias/politica">Política</a>
      <a href="/editorias/economia">Economia</a>
      <a href="/editorias/agro">Agro</a>
      <a href="/editorias/esportes">Esportes</a>
      <a href="/editorias/seguranca">Segurança</a>
      <a href="/editorias/tecnologia">Tecnologia</a>
      <a href="/editorias/saude">Saúde</a>
      <a href="/#regioes">Mais ▾</a>
    </div>
  </nav>

  <main class="container">${bodyHtml}</main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
        ${renderM1EmblemSvg('ftr', 76, 34)}
        <div>
          <strong style="color:#fff;">Portal Mozarlândia Goiás</strong> · Informação de qualidade, sempre com você!<br>
          <small>Notícias reais com fonte verificada, serviços no Google Maps de Mozarlândia e 7 cidades no raio de 300 km.</small>
        </div>
      </div>
      <div class="footer-links">
        <a href="/cadastrar">Anuncie / Cadastrar MEI</a>
        <a href="/sobre">Sobre</a>
        <a href="/privacidade">Privacidade</a>
        <a href="/termos">Termos</a>
        <a href="/contato">Contato</a>
      </div>
    </div>
  </footer>

  <script>
    (function(){
      fetch('https://api.open-meteo.com/v1/forecast?latitude=-14.744&longitude=-50.571&current=temperature_2m,weather_code&timezone=America%2FSao_Paulo')
        .then(function(r){return r.json();})
        .then(function(d){
          if(d&&d.current&&typeof d.current.temperature_2m==='number'){
            var deg=Math.round(d.current.temperature_2m)+'°C';
            var hdr=document.getElementById('clima-hdr-temp');
            if(hdr) hdr.textContent=deg;
          }
        }).catch(function(){});

      var form=document.getElementById('m1SearchForm');
      var input=document.getElementById('qInput');
      var status=document.getElementById('searchStatus');
      function runFilter(q){
        var cards=document.querySelectorAll('[data-searchable]');
        if(!cards.length){
          if(q) window.location.href='/?q='+encodeURIComponent(q)+'#ultimas';
          return;
        }
        var term=(q||'').trim().toLowerCase();
        var shown=0;
        cards.forEach(function(el){
          var txt=(el.textContent||'').toLowerCase();
          var ok=!term||txt.indexOf(term)!==-1;
          el.style.display=ok?'':'none';
          if(ok) shown++;
        });
        if(status){
          if(term){
            status.style.display='block';
            status.textContent='Exibindo '+shown+' resultado(s) para "'+q+'" no Portal M1.';
          } else {
            status.style.display='none';
          }
        }
      }
      if(form&&input){
        form.addEventListener('submit',function(e){
          e.preventDefault();
          runFilter(input.value);
          var u=document.getElementById('ultimas');
          if(u) u.scrollIntoView({behavior:'smooth'});
        });
        input.addEventListener('input',function(){
          if(!input.value) runFilter('');
        });
        var params=new URLSearchParams(window.location.search);
        if(params.get('q')){
          input.value=params.get('q');
          runFilter(params.get('q'));
        }
      }

      document.addEventListener('click',function(e){
        var s=e.target&&e.target.closest?e.target.closest('a[data-track-shopee]'):null;
        if(s&&typeof gtag==='function'){gtag('event','click_vitrine_shopee',{event_label:s.getAttribute('data-label')||''});}
        var p=e.target&&e.target.closest?e.target.closest('a[data-track-pesca]'):null;
        if(p&&typeof gtag==='function'){gtag('event','click_pescador_raiz',{event_label:p.getAttribute('data-label')||''});}
      });
    })();
  </script>
</body>
</html>`;

const urls = ['/', '/cadastrar', '/sobre', '/privacidade', '/termos', '/contato'];

const renderServiceGrid = (cityRaw) =>
  SERVICE_CATS.map((cat) => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${cat.query} ${cityRaw} GO`)}`;
    return `<div class="map-card" data-searchable="1">
      <div>
        <h3>${cat.icon} ${esc(cat.name)}</h3>
        <p>${esc(cat.items)} em ${esc(cityRaw)} - GO.</p>
      </div>
      <a class="btn btn-outline" href="${mapsUrl}" target="_blank" rel="noopener">📍 Ver no Google Maps →</a>
    </div>`;
  }).join('');

const homeBody = `
  <div id="searchStatus" class="search-status"></div>

  <section class="fold-matrix">
    <div class="fold-main">
      <div class="hero-pair">
        <a href="/${lead.slug}" class="lead-story" data-searchable="1">
          <img src="${esc(lead.image)}" alt="${esc(lead.title)}">
          <div class="lead-overlay">
            <span class="ed-tag">${esc(lead.category)}</span>
            <h2>${esc(lead.title)}</h2>
            <p>${esc(lead.description)}</p>
            <span class="lead-meta">${CLOCK_SVG} ${esc(lead.relTime)} &bull; ${esc(lead.source)}</span>
          </div>
        </a>

        <div class="sec-list">
          ${secondary.map((a) => `
            <a href="/${a.slug}" class="sec-item" data-searchable="1">
              <img src="${esc(a.image)}" alt="${esc(a.title)}">
              <div>
                <span class="sec-cat">${esc(a.category)}</span>
                <h3>${esc(a.title)}</h3>
                <span class="sec-meta">${CLOCK_SVG} ${esc(a.relTime)} &bull; ${esc(a.source)}</span>
              </div>
            </a>
          `).join('')}
        </div>
      </div>

      <div id="ultimas">
        <div class="section-head">
          <h2>ÚLTIMAS NOTÍCIAS</h2>
          <a href="/editorias/goias" class="see-all-link">Ver todas as notícias &rarr;</a>
        </div>
        <div class="news-grid-5">
          ${latestFive.map((a) => `
            <a href="/${a.slug}" class="news-card" data-searchable="1">
              <div class="news-thumb">
                <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
                <span class="ed-tag">${esc(a.category)}</span>
              </div>
              <div class="news-card-body">
                <h3>${esc(a.title)}</h3>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </div>

    <aside class="fold-side">
      <div class="sidebar-box">
        <h3 class="sidebar-title">${CHART_BARS_SVG} <span>MAIS LIDAS</span></h3>
        <div class="rank-list">
          ${topFiveRead.map((a, i) => `
            <a href="/${a.slug}" class="rank-item">
              <span class="rank-num">${i + 1}</span>
              <span class="rank-text">${esc(a.title)}</span>
            </a>
          `).join('')}
        </div>
      </div>

      <a href="/cidades/mozarlandia" class="m1-scenic-card" aria-label="M1 Portal Mozarlândia Goiás — Sempre com você!">
        <svg class="m1-scenic-wave-top" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H300V12C225 4 140 16 0 48V0Z" fill="#0D8A38"/>
          <path d="M0 36C110 14 205 6 300 10V18C205 14 115 24 0 48V36Z" fill="#FFD000"/>
        </svg>
        <div class="m1-scenic-content">
          ${renderM1EmblemSvg('card', 142, 62, true)}
          <div class="m1-scenic-title">Portal Mozarlândia Goiás</div>
          <div class="m1-scenic-script">Sempre com você!</div>
        </div>
        <svg class="m1-scenic-wave-btm" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M120 40C185 22 245 14 300 16V40H120Z" fill="#0D8A38" fill-opacity="0.88"/>
          <path d="M95 40C165 25 235 16 300 14V21C238 23 175 30 118 40H95Z" fill="#FFD000"/>
        </svg>
      </a>
    </aside>
  </section>

  <div class="partner-strip">
    <div class="ad-banner" style="border-left-color:#15803d;">
      <div>
        <strong style="font-size:.92rem;">🚜 Vitrine Shopee Agro &amp; Pesca (+150 Produtos Selecionados)</strong><br>
        <small style="color:var(--muted);">Equipamentos rurais, energia solar, ferramentas e tralha com entrega rápida em Mozarlândia e Goiás.</small>
      </div>
      <a class="btn" style="background:#15803d;" data-track-shopee="1" data-label="m1_home_shopee" href="${makeShopeeUrl('m1_home', 'vitrine_agro')}" rel="nofollow sponsored noopener" target="_blank">Ver Vitrine Agro &rarr;</a>
    </div>

    <div class="ad-banner" style="border-left-color:#0284c7;">
      <div>
        <strong style="font-size:.92rem;">🎣 Pescador Raiz — Massas, Iscas &amp; Segredos do Rio Araguaia</strong><br>
        <small style="color:var(--muted);">Receitas testadas para aumentar suas capturas em Mozarlândia, Aruanã, Nova Crixás e Luiz Alves.</small>
      </div>
      <a class="btn" style="background:#0284c7;" data-track-pesca="1" data-label="m1_home_pesca" href="${makePescaUrl('m1_home', 'pescador_raiz')}" rel="nofollow sponsored noopener" target="_blank">Acessar Pescador Raiz &rarr;</a>
    </div>
  </div>

  <div class="section-head section-head-spaced">
    <h2>MAIS NOTÍCIAS POR EDITORIA</h2>
    <a href="/editorias/mozarlandia" class="see-all-link">Cobertura Regional &rarr;</a>
  </div>
  <div class="news-grid">
    ${articles.slice(8, 16).map((a) => `
      <a href="/${a.slug}" class="news-card" data-searchable="1">
        <div class="news-thumb">
          <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
          <span class="ed-tag">${esc(a.category)}</span>
        </div>
        <div class="news-card-body">
          <h3>${esc(a.title)}</h3>
          <span class="sec-meta">${CLOCK_SVG} ${esc(a.relTime)} &bull; ${esc(a.source)}</span>
        </div>
      </a>
    `).join('')}
  </div>

  <div class="section-head section-head-spaced" id="servicos">
    <h2>GUIA MOZARLÂNDIA - GO NO GOOGLE MAPS (1º LUGAR)</h2>
    <a href="/cidades/mozarlandia" class="see-all-link">Abrir página de Mozarlândia &rarr;</a>
  </div>
  <div class="maps-grid">${renderServiceGrid('Mozarlândia')}</div>

  <div class="section-head section-head-spaced" id="regioes">
    <h2>CIDADES DA REGIÃO NO RAIO DE ATÉ 300 KM (COM GOOGLE MAPS)</h2>
    <a href="/cadastrar" class="see-all-link">Cadastrar empresa / MEI &rarr;</a>
  </div>
  <div class="maps-grid">
    ${CITIES.map((c, idx) => `
      <div class="map-card" data-searchable="1" style="${idx === 0 ? 'border-color:var(--red-main);background:#FFFDFD;' : ''}">
        <div>
          <small style="color:var(--red-main);font-weight:800;text-transform:uppercase;font-size:.7rem;">${esc(c.dist)}</small>
          <h3 style="margin-top:3px;">${esc(c.name)}</h3>
          <p>${esc(c.desc)}</p>
        </div>
        <a class="btn ${idx === 0 ? '' : 'btn-outline'}" href="/cidades/${c.slug}">Ver Serviços e Mapas &rarr;</a>
      </div>
    `).join('')}
  </div>
`;

fs.writeFileSync(
  path.join(outDir, 'index.html'),
  layout(
    `${SITE.short} — ${SITE.name} | ${SITE.slogan}`,
    'Notícias reais em tempo real, guia completo de serviços no Google Maps, agro e pesca em Mozarlândia - GO e cidades num raio de 300 km.',
    '/',
    homeBody
  )
);

for (const e of EDITORIAS) {
  const u = `/editorias/${e.slug}`;
  urls.push(u);
  const filtered = articles.filter((a) => a.categorySlug === e.slug);
  const list = filtered.length ? filtered : articles.slice(0, 8);
  const eBody = `
    <div class="section-head section-head-spaced">
      <h2>EDITORIA: ${esc(e.name)}</h2>
      <a href="/" class="see-all-link">&larr; Voltar para a Capa M1</a>
    </div>
    <div class="news-grid">
      ${list.map((a) => `
        <a href="/${a.slug}" class="news-card" data-searchable="1">
          <div class="news-thumb">
            <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
            <span class="ed-tag">${esc(a.category)}</span>
          </div>
          <div class="news-card-body">
            <h3>${esc(a.title)}</h3>
            <span class="sec-meta">${CLOCK_SVG} ${esc(a.relTime)} &bull; ${esc(a.source)}</span>
          </div>
        </a>
      `).join('')}
    </div>
  `;
  fs.writeFileSync(
    path.join(outDir, 'editorias', `${e.slug}.html`),
    layout(`${e.name} | M1 ${SITE.name}`, `Notícias verificadas de ${e.name} no Portal M1 Mozarlândia Goiás.`, u, eBody)
  );
}

for (const c of CITIES) {
  const u = `/cidades/${c.slug}`;
  urls.push(u);
  const cBody = `
    <div class="section-head section-head-spaced">
      <h2>${esc(c.name)} (${esc(c.dist)})</h2>
      <a href="/" class="see-all-link">&larr; Voltar para a Capa M1</a>
    </div>
    <p style="color:var(--text-soft);margin:0 0 14px;">${esc(c.desc)}</p>
    <div class="partner-strip" style="margin-top:12px;">
      <div class="ad-banner" style="border-left-color:#15803d;">
        <div><strong>🚜 Vitrine Shopee Agro &amp; Pesca — Entrega em ${esc(c.raw)}</strong><br><small style="color:var(--muted);">Mais de 150 equipamentos rurais, pesca e energia solar.</small></div>
        <a class="btn" style="background:#15803d;" data-track-shopee="1" data-label="m1_city_${esc(c.slug)}" href="${makeShopeeUrl(`city_${c.slug}`, 'vitrine_agro')}" rel="nofollow sponsored noopener" target="_blank">Abrir Vitrine &rarr;</a>
      </div>
      <div class="ad-banner" style="border-left-color:#0284c7;">
        <div><strong>🎣 Pescador Raiz — Massas e Técnicas para o Araguaia</strong><br><small style="color:var(--muted);">Ideal para pescarias saindo de ${esc(c.raw)}.</small></div>
        <a class="btn" style="background:#0284c7;" data-track-pesca="1" data-label="m1_pesca_${esc(c.slug)}" href="${makePescaUrl(`city_${c.slug}`, 'pescador_raiz')}" rel="nofollow sponsored noopener" target="_blank">Ver Guia de Pesca &rarr;</a>
      </div>
    </div>
    <div class="maps-grid">${renderServiceGrid(c.raw)}</div>
  `;
  fs.writeFileSync(
    path.join(outDir, 'cidades', `${c.slug}.html`),
    layout(`${c.name} — Serviços e Google Maps | M1 ${SITE.name}`, c.desc, u, cBody)
  );
}

for (const a of articles) {
  const u = `/${a.slug}`;
  urls.push(u);
  const newsSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: a.title,
    description: a.description,
    image: [a.image && a.image.startsWith('/') ? `${SITE.url}${a.image}` : a.image],
    datePublished: a.publishedIso,
    dateModified: a.publishedIso,
    author: { '@type': 'Organization', name: a.source },
    publisher: { '@type': 'Organization', name: SITE.name },
  };
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 4);
  const aBody = `
    <div class="fold-matrix" style="margin-top:20px;">
      <article style="min-width:0;">
        <p style="margin:0 0 10px;font-size:.82rem;color:var(--muted);"><a href="/" style="color:var(--red-main);font-weight:700;text-decoration:none;">Início</a> &rsaquo; <a href="/editorias/${a.categorySlug}" style="color:var(--red-main);font-weight:700;text-decoration:none;">${esc(a.category)}</a></p>
        <span class="ed-tag">${esc(a.category)}</span>
        <h1 style="margin:10px 0 10px;font-size:clamp(1.55rem,2.8vw,2.15rem);line-height:1.16;letter-spacing:-.4px;">${esc(a.title)}</h1>
        <p style="color:var(--text-soft);font-size:1.04rem;line-height:1.5;margin:0 0 12px;">${esc(a.description)}</p>
        <p style="font-size:.82rem;color:var(--muted);border-bottom:1px solid var(--border);padding-bottom:12px;display:flex;align-items:center;gap:6px;">
          ${CLOCK_SVG} <span>${esc(a.relTime)} (${esc(a.publishedAt)}) &bull; Fonte verificada: <strong>${esc(a.source)}</strong></span>
        </p>
        <img src="${esc(a.image)}" alt="${esc(a.title)}" style="width:100%;max-height:430px;object-fit:cover;border-radius:4px;margin:14px 0;border:1px solid var(--border);">
        <div style="font-size:1.02rem;line-height:1.75;color:#1F2937;">${a.html}</div>

        <div class="section-head section-head-spaced"><h2>NOTÍCIAS RELACIONADAS</h2></div>
        <div class="news-grid">
          ${related.map((r) => `
            <a href="/${r.slug}" class="news-card">
              <div class="news-thumb"><img src="${esc(r.image)}" alt="${esc(r.title)}" loading="lazy"><span class="ed-tag">${esc(r.category)}</span></div>
              <div class="news-card-body"><h3>${esc(r.title)}</h3></div>
            </a>
          `).join('')}
        </div>
      </article>

      <aside class="fold-side" style="justify-content:flex-start;">
        <div class="sidebar-box" style="height:auto;">
          <h3 class="sidebar-title">${CHART_BARS_SVG} <span>MAIS LIDAS</span></h3>
          <div class="rank-list">
            ${topFiveRead.map((r, i) => `
              <a href="/${r.slug}" class="rank-item">
                <span class="rank-num">${i + 1}</span>
                <span class="rank-text">${esc(r.title)}</span>
              </a>
            `).join('')}
          </div>
        </div>
      </aside>
    </div>
  `;
  fs.writeFileSync(
    path.join(outDir, `${a.slug}.html`),
    layout(`${a.title} | M1 ${SITE.name}`, a.description, u, aBody, `<script type="application/ld+json">${JSON.stringify(newsSchema)}</script>`)
  );
}

const staticPages = [
  { slug: 'cadastrar', title: 'Anuncie / Cadastrar Empresa ou MEI', body: `<h1>Anuncie ou Cadastre Seu Negócio no M1</h1><p>Sua empresa, comércio local, pousada ou serviço MEI em destaque em <strong>Mozarlândia - GO</strong> e nas 7 cidades da região.</p><p>Envie o nome do estabelecimento, telefone/WhatsApp e link do Google Maps para: <strong>${esc(SITE.email)}</strong>.</p>` },
  { slug: 'sobre', title: 'Sobre o Portal M1', body: `<h1>Sobre o M1 — Portal Mozarlândia Goiás</h1><p>O <strong>M1 (Portal Mozarlândia Goiás)</strong> reúne notícias verificadas em tempo real com crédito à fonte oficial, previsão meteorológica real de Mozarlândia e guia completo de serviços no Google Maps em um raio de 300 km.</p>` },
  { slug: 'privacidade', title: 'Política de Privacidade', body: `<h1>Política de Privacidade</h1><p>Utilizamos métricas agregadas via Google Analytics 4 em conformidade com a LGPD, sem coleta indevida de dados sensíveis.</p>` },
  { slug: 'termos', title: 'Termos de Uso', body: `<h1>Termos de Uso</h1><p>Todas as matérias agregadas via RSS exibem a fonte oficial com link direto para a publicação original. Links comerciais e afiliados são sinalizados com transparência.</p>` },
  { slug: 'contato', title: 'Contato & Redação', body: `<h1>Contato — M1 Portal Mozarlândia Goiás</h1><p>Redação, pautas regionais e publicidade: <strong>${esc(SITE.email)}</strong>.</p>` },
];
for (const sp of staticPages) {
  fs.writeFileSync(
    path.join(outDir, `${sp.slug}.html`),
    layout(`${sp.title} | M1 ${SITE.name}`, sp.title, `/${sp.slug}`, `<article style="max-width:760px;margin:28px 0;line-height:1.7;">${sp.body}</article>`)
  );
}

fs.writeFileSync(
  path.join(outDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(SITE.url)}${u}</loc><lastmod>${SITE.updatedAt}</lastmod></url>`).join('\n')}\n</urlset>\n`
);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(outDir, `${SITE.indexNowKey}.txt`), `${SITE.indexNowKey}\n`);
fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${SITE.adsenseId.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(
  path.join(outDir, 'rss.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>M1 — ${esc(SITE.name)}</title><link>${esc(SITE.url)}/</link><description>${esc(SITE.slogan)}</description><language>pt-br</language></channel></rss>\n`
);

console.log(`M1 Portal Mozarlandia Goias generated (${urls.length} URLs)!`);
