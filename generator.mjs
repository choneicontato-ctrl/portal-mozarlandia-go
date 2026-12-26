import fs from 'node:fs';
import path from 'node:path';

const SITE = {
  name: 'Portal Mozarlândia Goiás',
  short: 'M1',
  slogan: 'Informação em tempo real • A força do Agro e de Goiás!',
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

// Real official Goiás/Mozarlândia photos for category fallback headers only (every article uses its own real photo)
const EDITORIAS = [
  { slug: 'mozarlandia', name: 'Mozarlândia', img: 'https://goias.gov.br/wp-content/uploads/2026/07/Restaurante-do-Bem-em-Mozarlandia_Secom.jpeg' },
  { slug: 'goias', name: 'Goiás', img: 'https://goias.gov.br/wp-content/uploads/2026/12/ECONOMIA_SORTEIO_ESPECIAL_DA_NOTA_FISCAL_GOIANA.jpeg' },
  { slug: 'agro', name: 'Agro', img: 'https://goias.gov.br/wp-content/uploads/2026/12/SECOM_AGRO_E_SOCIAL_E_AGRO_E_SOCIAL.1_JOVEM_POR_HEGON_CORREA_E_JR_GUIMARAES-1024x683-1.jpeg' },
  { slug: 'seguranca', name: 'Segurança', img: 'https://goias.gov.br/seguranca/wp-content/uploads/sites/56/2025/11/CBMGO-inaugura-novo-Destacamento-Bombeiro-Militar-em-Mozarlandia-e-amplia-presenca-no-Estado-900x675-1.jpeg' },
  { slug: 'politica', name: 'Política', img: 'https://goias.gov.br/wp-content/uploads/2026/06/Daniel-Vilela-anuncia-ampliacao-do-Casas-a-Custo-Zero_Lucas-Diener.jpeg' },
  { slug: 'economia', name: 'Economia', img: 'https://goias.gov.br/wp-content/uploads/2024/02/SIC-EXPORTACOES-SOJA.jpg' },
  { slug: 'esportes', name: 'Esportes', img: 'https://goias.gov.br/wp-content/uploads/2026/01/SECOM_GOVERNO_ENTREGA_MATERIAL_ESPORTIVO_A_MUNICIPIOS_GOIANOS_POR_JR_GUIMARAES.jpeg' },
  { slug: 'tecnologia', name: 'Tecnologia', img: 'https://goias.gov.br/wp-content/uploads/2026/05/Programa-Sukatech-leva-Caravanas-do-Descarte-a-seis-municipios-goianos_Secti.jpeg' },
  { slug: 'saude', name: 'Saúde', img: 'https://goias.gov.br/wp-content/uploads/2026/07/Restaurante-do-Bem-em-Mozarlandia_Secom.jpeg' },
  { slug: 'brasil', name: 'Brasil', img: 'https://goias.gov.br/wp-content/uploads/2024/02/SIC-EXPORTACOES-SOJA.jpg' },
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
  if (Number.isNaN(ts)) return 'Agora';
  const diffMin = Math.max(3, Math.round((now - ts) / 60000));
  if (diffMin < 60) return `Há ${diffMin} min`;
  const diffH = Math.round(diffMin / 60);
  if (diffH === 1) return 'Há 1 hora';
  if (diffH < 24) return `Há ${diffH} horas`;
  const diffD = Math.round(diffH / 24);
  if (diffD === 1) return 'Há 1 dia';
  if (diffD <= 7) return `Há ${diffD} dias`;
  return new Date(ts).toLocaleDateString('pt-BR');
}

function renderM1EmblemSvg(uid = 'hdr', width = 104, height = 46, onLight = false) {
  const mStroke = onLight ? '#14532D' : '#FFFFFF';
  const oneStroke = onLight ? '#A16207' : '#FEF08A';
  return `<svg class="m1-emblem-svg" width="${width}" height="${height}" viewBox="0 0 156 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="mGreen_${uid}" x1="0" y1="4" x2="0" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#4ADE80"/>
        <stop offset="50%" stop-color="#16A34A"/>
        <stop offset="100%" stop-color="#14532D"/>
      </linearGradient>
      <linearGradient id="mGold_${uid}" x1="0" y1="4" x2="0" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="45%" stop-color="#FACC15"/>
        <stop offset="100%" stop-color="#CA8A04"/>
      </linearGradient>
      <linearGradient id="mSwoosh_${uid}" x1="48" y1="58" x2="122" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#15803D"/>
        <stop offset="50%" stop-color="#4ADE80"/>
        <stop offset="100%" stop-color="#FACC15"/>
      </linearGradient>
      <filter id="mShadow_${uid}" x="-10%" y="-10%" width="125%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-color="#000000" flood-opacity="0.34"/>
      </filter>
    </defs>
    <g filter="url(#mShadow_${uid})">
      <path d="M9 60L24 8H45L53 36L72 8H93L78 60H60L70 25L51 53H40L33 25L23 60H9Z" fill="url(#mGreen_${uid})" stroke="${mStroke}" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M112 8H132L117 60H97L108 22L97 26L100 14L112 8Z" fill="url(#mGold_${uid})" stroke="${oneStroke}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M46 61C63 45 84 35 110 31C91 41 74 52 60 63C55 63 50 62 46 61Z" fill="url(#mSwoosh_${uid})"/>
    </g>
  </svg>`;
}

const CLOCK_SVG = `<svg class="meta-clock" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></svg>`;

const rawArticles = fs.existsSync('articles.json')
  ? JSON.parse(fs.readFileSync('articles.json', 'utf8').replace(/^\uFEFF/, ''))
  : [];

const articles = rawArticles
  .map((a) => {
    const edObj = EDITORIAS.find((e) => e.name.toLowerCase() === String(a.category || '').toLowerCase()) || EDITORIAS[1];
    const cleanTitle = stripResidualHtml(a.title || a.topic || '');
    const cleanDesc = stripResidualHtml(a.description || '');
    return {
      ...a,
      title: cleanTitle,
      description: cleanDesc,
      category: edObj.name,
      categorySlug: edObj.slug,
      image: a.image || edObj.img,
      source: stripResidualHtml(a.source || 'Redação M1'),
      sourceUrl: a.sourceUrl || SITE.url,
      publishedAt: a.publishedAt || SITE.updatedAt,
      publishedIso: a.publishedIso || `${a.publishedAt || SITE.updatedAt}T12:00:00.000Z`,
      relTime: formatRelativePt(a.publishedIso || a.publishedAt),
    };
  })
  .filter((a) => a.title && a.slug && /^https?:\/\//i.test(a.image));

// Real-time homepage curation: prioritize TODAY'S freshest Goiás / Agro / Segurança stories so nobody sees old news on top!
const usedSlugs = new Set();
const usedImages = new Set();

function pickFreshStory(preferredCats = [], maxHours = 36) {
  const now = Date.now();
  for (const cat of preferredCats) {
    const found = articles.find((a) => {
      const ageH = (now - new Date(a.publishedIso).getTime()) / 3600000;
      return (
        !usedSlugs.has(a.slug) &&
        !usedImages.has(a.image) &&
        a.category.toLowerCase() === cat.toLowerCase() &&
        ageH <= maxHours
      );
    });
    if (found) {
      usedSlugs.add(found.slug);
      usedImages.add(found.image);
      return found;
    }
  }
  // Fallback without age restriction for specific regional slot
  for (const cat of preferredCats) {
    const found = articles.find(
      (a) => !usedSlugs.has(a.slug) && !usedImages.has(a.image) && a.category.toLowerCase() === cat.toLowerCase()
    );
    if (found) {
      usedSlugs.add(found.slug);
      usedImages.add(found.image);
      return found;
    }
  }
  const any = articles.find((a) => !usedSlugs.has(a.slug) && !usedImages.has(a.image)) || articles[0];
  if (any) {
    usedSlugs.add(any.slug);
    usedImages.add(any.image);
  }
  return any;
}

// Lead Story: freshest breaking regional story (Mozarlândia < 48h, or freshest Agro / Goiás / Segurança from TODAY)
const lead =
  pickFreshStory(['Mozarlândia'], 48) &&
  (Date.now() - new Date(articles.find((x) => x.category === 'Mozarlândia')?.publishedIso || 0).getTime()) / 3600000 <= 48
    ? usedSlugs.size && articles.find((x) => usedSlugs.has(x.slug))
    : (() => {
        usedSlugs.clear();
        usedImages.clear();
        return pickFreshStory(['Agro', 'Goiás', 'Segurança'], 24);
      })();

const secondary = [
  pickFreshStory(['Segurança', 'Goiás'], 24),
  pickFreshStory(['Agro', 'Economia'], 24),
  pickFreshStory(['Esportes', 'Política'], 24),
].filter(Boolean);

const latestFive = [
  pickFreshStory(['Goiás', 'Segurança'], 24),
  pickFreshStory(['Saúde', 'Goiás'], 30),
  pickFreshStory(['Agro', 'Economia'], 30),
  pickFreshStory(['Tecnologia', 'Brasil'], 30),
  pickFreshStory(['Mozarlândia', 'Segurança'], 24 * 60),
].filter(Boolean);

const topFiveRead = articles.slice(0, 5);
const remainingNews = articles.filter((a) => !usedSlugs.has(a.slug)).slice(0, 8);

// HIGH-IMPACT COMMERCIAL CONVERSION SHOWCASE ("É AQUI QUE VENDEMOS")
function renderCommercialShowcase(placement = 'home') {
  const shopeeHref = makeShopeeUrl(`m1_${placement}`, 'vitrine_agro_destaque');
  const pescaHref = makePescaUrl(`m1_${placement}`, 'pescador_raiz_destaque');
  return `
  <section class="sales-arena" aria-label="Vitrine Oficial Agro e Pesca">
    <div class="sales-arena-header">
      <div class="sales-arena-badge">🇧🇷 OFERTAS DO CAMPO &amp; PESCA NO ARAGUAIA</div>
      <div class="sales-arena-sub">Seleção Oficial M1 • Entrega Rápida em Mozarlândia, Vale do Araguaia e Todo Goiás</div>
    </div>

    <div class="sales-cards-grid">
      <!-- CARD 1: VITRINE SHOPEE AGRO & PESCA -->
      <div class="sale-feature-card sale-shopee">
        <div class="sale-ribbon">MAIS VENDIDOS EM GOIÁS • +150 ITENS</div>
        <div class="sale-card-top">
          <div class="sale-icon-medal">🚜</div>
          <div>
            <span class="sale-kicker">LOJA PARCEIRA VERIFICADA NA SHOPEE</span>
            <h3>Vitrine Tradição Agronegócio &amp; Pesca (+150 Produtos)</h3>
          </div>
        </div>
        <p class="sale-pitch">Equipamentos testados para fazenda, sítio, chácara e pescaria com <strong>preço direto na Shopee, garantia oficial e entrega em Mozarlândia e região</strong>.</p>
        <div class="sale-pills">
          <span>☀️ Placas &amp; Bombas Solares</span>
          <span>🐄 Pecuária &amp; Cerca Elétrica</span>
          <span>🔧 Roçadeiras &amp; Motores</span>
          <span>🎣 Tralha &amp; Camping</span>
        </div>
        <div class="sale-cta-row">
          <a class="sale-cta-btn sale-cta-gold" data-track-shopee="1" data-label="m1_${esc(placement)}_shopee" href="${shopeeHref}" rel="nofollow sponsored noopener" target="_blank">
            🛒 VER OFERTAS NA VITRINE SHOPEE &rarr;
          </a>
          <small class="sale-trust">🔒 Compra 100% protegida pela Shopee</small>
        </div>
      </div>

      <!-- CARD 2: PESCADOR RAIZ ARAGUAIA -->
      <div class="sale-feature-card sale-pesca">
        <div class="sale-ribbon sale-ribbon-amber">ESPECIAL RIO ARAGUAIA &amp; LAGOS</div>
        <div class="sale-card-top">
          <div class="sale-icon-medal">🎣</div>
          <div>
            <span class="sale-kicker">GUIA PRÁTICO DE ALTA CAPTURA</span>
            <h3>Pescador Raiz — Massas, Iscas Caseiras &amp; Segredos</h3>
          </div>
        </div>
        <p class="sale-pitch">Pare de voltar sem peixe! Aprenda as <strong>massas e iscas fatais para Piau, Pacu, Tambaqui, Caranha e grandes bagres</strong> nas águas de Mozarlândia, Aruanã, Nova Crixás e Luiz Alves.</p>
        <div class="sale-pills">
          <span>🎯 Receitas Testadas no Rio</span>
          <span>💰 Economize até 70% em Iscas</span>
          <span>📱 Acesso Imediato no Celular</span>
        </div>
        <div class="sale-cta-row">
          <a class="sale-cta-btn sale-cta-amber" data-track-pesca="1" data-label="m1_${esc(placement)}_pesca" href="${pescaHref}" rel="nofollow sponsored noopener" target="_blank">
            🐟 ACESSAR RECEITAS DO PESCADOR RAIZ &rarr;
          </a>
          <small class="sale-trust">⚡ Liberação imediata após o acesso</small>
        </div>
      </div>
    </div>
  </section>`;
}

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="10" fill="#234718"/>
  <rect x="0" y="57" width="64" height="7" fill="#FACC15"/>
  <path d="M7 46L15 16H27L31 32L41 16H53L45 46H35L40 26L30 42H24L20 26L15 46H7Z" fill="#4ADE80"/>
  <path d="M51 16H60L52 46H43L49 24L44 26L45 19L51 16Z" fill="#FACC15"/>
</svg>\n`;
fs.writeFileSync(path.join(outDir, 'favicon.svg'), faviconSvg);

const css = `:root{
  --olive-top:#336324;
  --olive-main:#244A19;
  --olive-deep:#183310;
  --olive-accent:#2E5E1F;
  --gold-bright:#FACC15;
  --gold-main:#EAB308;
  --gold-deep:#A16207;
  --bg:#FFFFFF;
  --card-soft:#F8FAF7;
  --text:#141A12;
  --text-soft:#374135;
  --muted:#5F6B5C;
  --border:#E2E8DF;
  --border-fine:#EBF0E9;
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

/* 1. TOP UTILITY BAR (AGRO & BRASIL COLORS + RADIO FM 2000) */
.utility-bar{
  background:#FFFFFF;
  border-bottom:1px solid var(--border);
  font-size:.76rem;
  min-height:33px;
  display:flex;
  align-items:center;
}
.utility-inner{display:flex;justify-content:space-between;align-items:center;width:100%;gap:10px;flex-wrap:wrap;padding:4px 0}
.utility-links{display:flex;align-items:center;flex-wrap:wrap}
.utility-links a{
  text-decoration:none;
  font-weight:800;
  padding:0 10px;
  position:relative;
  letter-spacing:-.2px;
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
  background:#CBD5C8;
}
.utility-links a:hover{opacity:.78}
.u-olive{color:#1E4615}
.u-green{color:#15803D}
.u-gold{color:#B45309}
.u-blue{color:#0369A1}
.u-radio{color:#166534;background:#FEF9C3;border:1px solid #FDE047;border-radius:999px;padding:1px 9px !important;margin-left:6px}
.u-radio::after{display:none !important}

.utility-right{display:flex;align-items:center;gap:12px}
.utility-login{
  display:inline-flex;
  align-items:center;
  gap:5px;
  text-decoration:none;
  font-weight:700;
  font-size:.77rem;
  color:var(--olive-main);
}
.utility-login:hover{color:var(--gold-deep)}

/* 2. MAIN OLIVE-GREEN & BRAZIL-GOLD BROADCAST HEADER */
.main-header{
  position:relative;
  background:
    linear-gradient(115deg, rgba(250,204,21,0) 46%, rgba(250,204,21,.16) 65%, rgba(255,255,255,0) 82%),
    linear-gradient(180deg, var(--olive-top) 0%, var(--olive-main) 64%, #1C3B13 100%);
  color:#FFFFFF;
  min-height:80px;
  display:flex;
  align-items:center;
  border-bottom:3px solid var(--gold-bright);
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
  border-right:1px solid rgba(255,255,255,.24);
  height:40px;
}
.m1-logo-link{
  display:inline-flex;
  align-items:center;
  text-decoration:none;
  padding-right:14px;
  border-right:1.5px solid rgba(250,204,21,.65);
}
.brand-text{display:flex;flex-direction:column;justify-content:center}
.brand-title{
  margin:0;
  font-size:1.54rem;
  font-weight:800;
  color:#FFFFFF;
  line-height:1.1;
  letter-spacing:-.4px;
  text-shadow:0 1px 2px rgba(0,0,0,.22);
}
.brand-slogan{
  font-size:.83rem;
  font-weight:500;
  color:#FEF08A;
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
  box-shadow:inset 0 1px 2px rgba(0,0,0,.06),0 2px 6px rgba(0,0,0,.15);
  border:2px solid rgba(250,204,21,.75);
}
.search-icon-btn{
  background:transparent;
  border:0;
  color:var(--olive-main);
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
.weather-temp{font-size:1.34rem;font-weight:800;color:#FEF08A;letter-spacing:-.4px}
.weather-city{font-size:.69rem;font-weight:600;opacity:.95;white-space:nowrap}

/* 3. DEEP OLIVE STICKY SUB-NAVIGATION */
.nav-bar{
  background:var(--olive-deep);
  position:sticky;
  top:0;
  z-index:50;
  box-shadow:0 2px 5px rgba(0,0,0,.16);
}
.nav-scroll{
  display:flex;
  align-items:center;
  overflow-x:auto;
  scrollbar-width:none;
  height:39px;
}
.nav-scroll::-webkit-scrollbar{display:none}
.nav-scroll a{
  color:#FFFFFF;
  text-decoration:none;
  font-weight:700;
  font-size:.76rem;
  padding:0 14px;
  height:100%;
  display:inline-flex;
  align-items:center;
  white-space:nowrap;
  position:relative;
  text-transform:uppercase;
  letter-spacing:.35px;
  transition:background .15s, color .15s;
}
.nav-scroll a:first-child{padding-left:6px;padding-right:16px;color:var(--gold-bright)}
.nav-scroll a:not(:last-child)::after{
  content:"";
  position:absolute;
  right:0;
  top:50%;
  transform:translateY(-50%);
  width:1px;
  height:14px;
  background:rgba(255,255,255,.2);
}
.nav-scroll a:hover{background:rgba(250,204,21,.15);color:var(--gold-bright)}
.nav-vitrine-pill{
  background:linear-gradient(90deg,#FACC15,#EAB308) !important;
  color:#14280E !important;
  font-weight:900 !important;
  margin-left:auto;
  border-radius:3px;
  height:27px !important;
  padding:0 11px !important;
}
.nav-vitrine-pill::after{display:none !important}

/* REAL-TIME LIVE TICKER BAR (/api/live every 2 min) */
.live-ticker-bar{
  background:#F4F8F2;
  border-bottom:1px solid var(--border);
  padding:6px 0;
  font-size:.79rem;
}
.live-ticker-inner{
  display:flex;
  align-items:center;
  gap:10px;
  overflow:hidden;
}
.live-pill{
  display:inline-flex;
  align-items:center;
  gap:6px;
  background:var(--olive-main);
  color:var(--gold-bright);
  font-weight:800;
  font-size:.69rem;
  padding:3px 9px;
  border-radius:3px;
  text-transform:uppercase;
  letter-spacing:.4px;
  white-space:nowrap;
}
.live-dot{
  width:7px;
  height:7px;
  border-radius:50%;
  background:#4ADE80;
  box-shadow:0 0 0 3px rgba(74,222,128,.3);
}
.live-ticker-link{
  font-weight:700;
  color:var(--text);
  text-decoration:none;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
  flex:1;
}
.live-ticker-link:hover{color:var(--olive-main);text-decoration:underline}
.live-sync-label{font-size:.71rem;color:var(--muted);white-space:nowrap;font-weight:600}

/* 4. ABOVE-THE-FOLD 2-ZONE EDITORIAL MATRIX */
.fold-matrix{
  display:grid;
  grid-template-columns:minmax(0,1fr) 268px;
  gap:18px;
  margin-top:14px;
  align-items:stretch;
}
.fold-main{display:flex;flex-direction:column;gap:16px;min-width:0}
.fold-side{display:flex;flex-direction:column;justify-content:space-between;gap:16px}

.hero-pair{
  display:grid;
  grid-template-columns:1.38fr 1fr;
  gap:18px;
  padding-bottom:16px;
  border-bottom:1px solid var(--border);
}

.lead-story{
  position:relative;
  border-radius:4px;
  overflow:hidden;
  background:#111C10;
  display:block;
  text-decoration:none;
  height:376px;
  box-shadow:0 2px 6px rgba(0,0,0,.1);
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
  background:linear-gradient(180deg, rgba(0,0,0,0.03) 20%, rgba(15,28,12,0.64) 55%, rgba(10,20,8,0.94) 100%);
}
.ed-tag{
  display:inline-block;
  align-self:flex-start;
  background:var(--olive-main);
  color:#FEF08A;
  border-left:3px solid var(--gold-bright);
  font-size:.68rem;
  font-weight:800;
  padding:3px 9px;
  border-radius:2px;
  text-transform:uppercase;
  letter-spacing:.45px;
  line-height:1.2;
}
.lead-overlay .ed-tag{
  background:var(--gold-bright);
  color:#14280E;
  border-left:0;
  font-weight:900;
}
.lead-overlay h2{
  margin:8px 0 7px;
  color:#FFFFFF;
  font-size:clamp(1.3rem,2vw,1.62rem);
  line-height:1.16;
  font-weight:800;
  letter-spacing:-.3px;
  text-shadow:0 1px 3px rgba(0,0,0,.4);
}
.lead-overlay p{
  margin:0 0 10px;
  color:rgba(255,255,255,.92);
  font-size:.85rem;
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
  color:#FEF08A;
  font-weight:600;
}
.lead-story::after{
  content:"";
  position:absolute;
  left:0;
  bottom:0;
  width:165px;
  height:4px;
  background:var(--gold-bright);
}

/* 3 Secondary Stories */
.sec-list{display:flex;flex-direction:column;justify-content:space-between;height:376px}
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
  border:1px solid rgba(0,0,0,.07);
}
.sec-cat{
  font-size:.71rem;
  font-weight:800;
  color:var(--olive-main);
  background:#EEF5EB;
  border-left:3px solid var(--gold-main);
  padding:1px 7px;
  display:inline-block;
  text-transform:uppercase;
  letter-spacing:.35px;
  margin-bottom:4px;
}
.sec-item h3{
  margin:0 0 5px;
  font-size:.96rem;
  line-height:1.22;
  color:var(--text);
  font-weight:800;
  letter-spacing:-.2px;
  display:-webkit-box;
  -webkit-line-clamp:3;
  -webkit-box-orient:vertical;
  overflow:hidden;
}
.sec-item:hover h3{color:var(--olive-main)}
.sec-meta{display:inline-flex;align-items:center;gap:5px;font-size:.72rem;color:var(--muted);font-weight:600}
.meta-clock{flex-shrink:0;opacity:.85}

/* Right Sidebar Top: MAIS LIDAS */
.sidebar-box{
  border:1px solid var(--border);
  border-top:3px solid var(--olive-main);
  border-radius:4px;
  padding:13px 15px;
  background:var(--card-soft);
  height:376px;
  display:flex;
  flex-direction:column;
}
.sidebar-title{
  margin:0 0 8px;
  font-size:.93rem;
  font-weight:800;
  color:var(--olive-main);
  border-bottom:1px solid var(--border);
  padding-bottom:8px;
  text-transform:uppercase;
  display:flex;
  align-items:center;
  gap:8px;
}
.rank-list{display:flex;flex-direction:column;justify-content:space-between;flex:1}
.rank-item{
  display:flex;
  gap:10px;
  padding:7px 0;
  border-bottom:1px solid var(--border-fine);
  text-decoration:none;
  align-items:flex-start;
}
.rank-item:last-child{border-bottom:0;padding-bottom:2px}
.rank-num{
  font-weight:900;
  font-size:1.1rem;
  color:var(--olive-main);
  background:#FEF9C3;
  border:1px solid #FDE047;
  border-radius:3px;
  min-width:22px;
  height:22px;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  line-height:1;
}
.rank-text{
  font-size:.79rem;
  font-weight:700;
  color:#1F2937;
  line-height:1.28;
  display:-webkit-box;
  -webkit-line-clamp:2;
  -webkit-box-orient:vertical;
  overflow:hidden;
}
.rank-item:hover .rank-text{color:var(--olive-main)}

/* ÚLTIMAS NOTÍCIAS */
.section-head{display:flex;justify-content:space-between;align-items:center;margin:0 0 10px}
.section-head-spaced{margin:30px 0 12px;padding-bottom:7px;border-bottom:1px solid var(--border)}
.section-head h2{
  margin:0;
  font-size:1.02rem;
  font-weight:800;
  color:var(--olive-main);
  text-transform:uppercase;
  border-left:5px solid var(--gold-main);
  padding-left:9px;
  letter-spacing:.2px;
}
.see-all-link{
  color:var(--olive-main);
  font-weight:800;
  font-size:.78rem;
  text-decoration:none;
}
.see-all-link:hover{text-decoration:underline}

.news-grid-5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.news-card{
  border:1px solid var(--border);
  border-radius:4px;
  overflow:hidden;
  background:#FFFFFF;
  text-decoration:none;
  display:flex;
  flex-direction:column;
  box-shadow:0 1px 2px rgba(0,0,0,.03);
  transition:transform .16s ease, box-shadow .16s ease;
}
.news-card:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(36,74,25,.1)}
.news-thumb{position:relative;height:106px;overflow:hidden;background:#142411}
.news-thumb::after{
  content:"";
  position:absolute;
  inset:auto 0 0;
  height:42px;
  background:linear-gradient(180deg,transparent,rgba(0,0,0,.6));
  pointer-events:none;
}
.news-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.news-thumb .ed-tag{position:absolute;left:7px;bottom:7px;z-index:2;font-size:.57rem;padding:2px 6px;margin:0}
.news-card-body{padding:9px 10px 10px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;flex:1}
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
.news-card:hover h3{color:var(--olive-main)}
.card-source-credit{
  font-size:.67rem;
  color:var(--muted);
  font-weight:600;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}

/* Bottom-Right: SCENIC M1 BRAND CARD (Real Goiás/Mozarlândia Photo + Brasil Waves) */
.m1-scenic-card{
  position:relative;
  border-radius:4px;
  overflow:hidden;
  border:1px solid #C9D8C5;
  height:218px;
  background:
    linear-gradient(180deg, rgba(235,248,230,.93) 0%, rgba(255,255,255,.88) 48%, rgba(20,50,16,.72) 78%, rgba(14,36,11,.92) 100%),
    url('https://goias.gov.br/wp-content/uploads/2026/07/Restaurante-do-Bem-em-Mozarlandia_Secom.jpeg') center bottom/cover no-repeat;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  text-align:center;
  padding:14px 12px 12px;
  box-shadow:0 1px 4px rgba(0,0,0,.08);
  text-decoration:none;
}
.m1-scenic-wave-top{position:absolute;top:0;left:0;width:100%;height:52px;pointer-events:none}
.m1-scenic-wave-btm{position:absolute;bottom:0;right:0;width:100%;height:36px;pointer-events:none}
.m1-scenic-content{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;margin-top:8px}
.m1-scenic-title{font-size:.93rem;font-weight:800;color:#14280E;margin-top:3px;text-shadow:0 1px 0 rgba(255,255,255,.9)}
.m1-scenic-script{
  margin-top:10px;
  font-family:Georgia,'Times New Roman',serif;
  font-style:italic;
  font-weight:700;
  font-size:1.04rem;
  color:#FEF08A;
  text-shadow:0 1px 4px rgba(0,0,0,.9);
}

/* ==========================================================================
   5. HIGH-IMPACT COMMERCIAL CONVERSION ARENA ("É AQUI QUE VENDEMOS")
   ========================================================================== */
.sales-arena{
  margin:26px 0 30px;
  background:linear-gradient(135deg, #173310 0%, #244D19 52%, #1B3B13 100%);
  border:2px solid var(--gold-bright);
  border-radius:8px;
  padding:18px 20px 20px;
  box-shadow:0 10px 26px rgba(24,51,16,.18);
  color:#FFFFFF;
}
.sales-arena-header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  flex-wrap:wrap;
  gap:10px;
  padding-bottom:14px;
  margin-bottom:16px;
  border-bottom:1px solid rgba(250,204,21,.3);
}
.sales-arena-badge{
  background:var(--gold-bright);
  color:#14280E;
  font-weight:900;
  font-size:.82rem;
  padding:5px 12px;
  border-radius:4px;
  letter-spacing:.4px;
  text-transform:uppercase;
}
.sales-arena-sub{
  font-size:.82rem;
  color:#FEF9C3;
  font-weight:600;
}
.sales-cards-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:18px;
}
.sale-feature-card{
  position:relative;
  background:#FFFFFF;
  color:var(--text);
  border-radius:7px;
  padding:20px 20px 18px;
  border:2px solid rgba(250,204,21,.85);
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  gap:12px;
  box-shadow:0 6px 18px rgba(0,0,0,.16);
}
.sale-ribbon{
  position:absolute;
  top:-11px;
  right:16px;
  background:#15803D;
  color:#FFFFFF;
  font-size:.68rem;
  font-weight:900;
  padding:3px 10px;
  border-radius:999px;
  letter-spacing:.4px;
  box-shadow:0 2px 6px rgba(0,0,0,.18);
}
.sale-ribbon-amber{
  background:#B45309;
  color:#FEF08A;
}
.sale-card-top{display:flex;align-items:center;gap:13px}
.sale-icon-medal{
  width:52px;
  height:52px;
  border-radius:10px;
  background:linear-gradient(135deg,#FEF9C3,#FDE047);
  border:2px solid #EAB308;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:1.75rem;
  flex-shrink:0;
}
.sale-kicker{
  display:block;
  font-size:.69rem;
  font-weight:800;
  color:#15803D;
  letter-spacing:.45px;
  text-transform:uppercase;
}
.sale-card-top h3{
  margin:2px 0 0;
  font-size:1.12rem;
  line-height:1.22;
  font-weight:900;
  color:#14280E;
}
.sale-pitch{
  margin:0;
  font-size:.88rem;
  line-height:1.45;
  color:#374151;
}
.sale-pills{display:flex;flex-wrap:wrap;gap:6px}
.sale-pills span{
  background:#F2F7F0;
  border:1px solid #C8DEC2;
  color:#1E4615;
  font-size:.73rem;
  font-weight:700;
  padding:4px 9px;
  border-radius:999px;
}
.sale-cta-row{
  display:flex;
  flex-direction:column;
  gap:6px;
  margin-top:2px;
}
.sale-cta-btn{
  display:flex;
  align-items:center;
  justify-content:center;
  width:100%;
  padding:13px 18px;
  border-radius:6px;
  text-decoration:none;
  font-weight:900;
  font-size:.93rem;
  letter-spacing:.2px;
  text-align:center;
  transition:transform .15s ease, box-shadow .15s ease;
}
.sale-cta-gold{
  background:linear-gradient(180deg,#22C55E 0%,#15803D 100%);
  color:#FFFFFF;
  border-bottom:3px solid #14532D;
  box-shadow:0 4px 12px rgba(21,128,61,.32);
}
.sale-cta-amber{
  background:linear-gradient(180deg,#FACC15 0%,#EAB308 100%);
  color:#14280E;
  border-bottom:3px solid #A16207;
  box-shadow:0 4px 12px rgba(234,179,8,.36);
}
.sale-cta-btn:hover{transform:translateY(-2px);filter:brightness(1.04)}
.sale-trust{text-align:center;font-size:.73rem;color:var(--muted);font-weight:600}

/* LOWER GRIDS */
.news-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.news-grid .news-thumb{height:136px}
.news-grid .news-card h3{font-size:.88rem}

.btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  background:var(--olive-main);
  color:#FEF08A;
  padding:8px 14px;
  border-radius:4px;
  text-decoration:none;
  font-weight:800;
  font-size:.81rem;
  border:0;
  cursor:pointer;
  white-space:nowrap;
}
.btn:hover{background:var(--olive-deep)}
.btn-outline{background:#FFFFFF;color:var(--olive-main);border:1px solid var(--olive-main)}
.btn-outline:hover{background:#F2F7F0}

.maps-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:12px 0}
.map-card{
  border:1px solid var(--border);
  border-radius:4px;
  padding:13px 14px;
  background:#FFFFFF;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  gap:10px;
}
.map-card:hover{border-color:var(--olive-main);box-shadow:0 3px 10px rgba(36,74,25,.08)}
.map-card h3{margin:0;font-size:.9rem;font-weight:800;color:var(--text)}
.map-card p{margin:4px 0 0;font-size:.79rem;color:var(--muted);line-height:1.38}

.source-credit-box{
  margin-top:18px;
  padding:12px 15px;
  background:#F4F8F2;
  border-left:4px solid var(--gold-main);
  border-radius:4px;
  font-size:.9rem;
}
.source-credit-box a{color:var(--olive-main);font-weight:700}

.share-bar{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}
.share-btn{
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding:7px 13px;
  border-radius:4px;
  font-size:.8rem;
  font-weight:800;
  text-decoration:none;
  color:#FFFFFF;
}

.search-status{
  display:none;
  margin:14px 0 4px;
  padding:10px 14px;
  background:#F2F7F0;
  border:1px solid #BBD6B3;
  border-radius:4px;
  font-size:.85rem;
  color:var(--olive-main);
  font-weight:700;
}

.site-footer{
  background:#111F0D;
  color:#D7E2D4;
  margin-top:40px;
  padding:26px 0;
  font-size:.83rem;
  border-top:4px solid var(--gold-bright);
}
.footer-inner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px}
.footer-links{display:flex;gap:16px;flex-wrap:wrap}
.footer-links a{color:#FEF08A;text-decoration:none;font-weight:600}
.footer-links a:hover{text-decoration:underline}

@media(max-width:1080px){
  .fold-matrix{grid-template-columns:1fr}
  .sidebar-box,.sec-list{height:auto}
  .news-grid-5{grid-template-columns:repeat(3,1fr)}
  .news-grid,.maps-grid,.sales-cards-grid{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:760px){
  .header-grid{flex-wrap:wrap}
  .hero-pair,.sales-cards-grid{grid-template-columns:1fr}
  .lead-story{height:315px}
  .news-grid-5,.news-grid,.maps-grid{grid-template-columns:1fr}
  .search-form{width:100%}
  .header-right{width:100%;justify-content:space-between}
}

/* ==========================================================================
   6. UX, FLUIDITY & PERFORMANCE UPGRADE (EMIL KOWALSKI + GSAP-PERF + RETENTION)
   ========================================================================== */
@view-transition{navigation:auto}
html{scroll-behavior:smooth}
:root{--ease-out-snappy:cubic-bezier(0.165,0.84,0.44,1)}

#ux-read-bar{
  position:fixed;
  top:0;left:0;width:100%;height:3px;
  background:linear-gradient(90deg,#FACC15 0%,#4ADE80 55%,#FACC15 100%);
  transform-origin:0 50%;
  transform:scaleX(0);
  will-change:transform;
  z-index:9999;
  pointer-events:none;
}

.news-card,.map-card,.sale-feature-card,.sale-cta-btn,.btn,.share-btn,.sec-item,.rank-item{
  transition:transform .2s var(--ease-out-snappy),opacity .2s var(--ease-out-snappy),box-shadow .2s var(--ease-out-snappy);
}
.btn:active,.sale-cta-btn:active,.share-btn:active,.nav-vitrine-pill:active,.ux-jump-pill:active{
  transform:scale(0.98) !important;
}
.live-ticker-link{
  transition:opacity .22s var(--ease-out-snappy),transform .22s var(--ease-out-snappy);
}
.live-ticker-link.is-swapping{
  opacity:0;
  transform:translateY(-3px);
}

.ux-quick-jumps{
  display:flex;
  align-items:center;
  gap:8px;
  overflow-x:auto;
  scrollbar-width:none;
  padding:10px 0 2px;
}
.ux-quick-jumps::-webkit-scrollbar{display:none}
.ux-jump-pill{
  display:inline-flex;
  align-items:center;
  gap:5px;
  padding:5px 11px;
  border-radius:999px;
  background:#F4F8F2;
  border:1px solid #C9D8C5;
  color:var(--olive-main);
  font-size:.75rem;
  font-weight:800;
  text-decoration:none;
  white-space:nowrap;
  transition:transform .18s var(--ease-out-snappy),background .18s var(--ease-out-snappy);
}
.ux-jump-pill:hover{background:#E5F0E1;transform:translateY(-1px)}
.ux-jump-pill-gold{background:#FEF9C3;border-color:#FACC15;color:#14280E}

.ux-recent-bar{
  display:none;
  align-items:center;
  gap:8px;
  flex-wrap:wrap;
  margin:10px 0 2px;
  padding:8px 12px;
  background:#FAFCF9;
  border:1px solid var(--border);
  border-left:4px solid var(--olive-main);
  border-radius:5px;
  font-size:.76rem;
}
.ux-recent-bar.is-ready{display:flex}
.ux-recent-label{font-weight:800;color:var(--olive-main);white-space:nowrap}
.ux-recent-chip{
  display:inline-block;
  max-width:230px;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
  padding:3px 9px;
  background:#FFFFFF;
  border:1px solid var(--border);
  border-radius:999px;
  color:var(--text);
  font-weight:700;
  text-decoration:none;
  transition:transform .18s var(--ease-out-snappy),border-color .18s var(--ease-out-snappy);
}
.ux-recent-chip:hover{border-color:var(--olive-main);color:var(--olive-main);transform:translateY(-1px)}

.ux-trust-strip{
  display:inline-flex;
  align-items:center;
  gap:8px;
  flex-wrap:wrap;
  margin:4px 0 10px;
}
.ux-trust-badge{
  display:inline-flex;
  align-items:center;
  gap:4px;
  padding:3px 9px;
  border-radius:999px;
  background:#ECFDF5;
  border:1px solid #A7F3D0;
  color:#065F46;
  font-size:.73rem;
  font-weight:800;
}
.ux-readtime-badge{
  display:inline-flex;
  align-items:center;
  gap:4px;
  padding:3px 9px;
  border-radius:999px;
  background:#F8FAFC;
  border:1px solid #E2E8F0;
  color:#334155;
  font-size:.73rem;
  font-weight:700;
}

.ux-next-read{
  margin:20px 0;
  padding:14px 16px;
  background:linear-gradient(135deg,#F4F8F2,#FEFCE8);
  border:1px solid #C9D8C5;
  border-left:5px solid var(--olive-main);
  border-radius:6px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:14px;
  flex-wrap:wrap;
}
.ux-next-read a{
  color:var(--olive-main);
  font-weight:900;
  text-decoration:none;
  font-size:.95rem;
}
.ux-next-read a:hover{text-decoration:underline}

.ux-reveal{opacity:0;transform:translateY(10px);will-change:transform,opacity}
.ux-reveal.is-in{opacity:1;transform:translateY(0);transition:opacity .26s var(--ease-out-snappy),transform .26s var(--ease-out-snappy)}

.maps-grid{content-visibility:auto;contain-intrinsic-size:1px 420px}

#ux-toast{
  position:fixed;
  left:50%;
  bottom:22px;
  transform:translate(-50%,14px) scale(0.96);
  opacity:0;
  pointer-events:none;
  background:#14280E;
  color:#FEF08A;
  border:1px solid var(--gold-bright);
  padding:9px 16px;
  border-radius:999px;
  font-size:.82rem;
  font-weight:800;
  box-shadow:0 10px 25px rgba(0,0,0,.25);
  z-index:9999;
  transition:transform .22s var(--ease-out-snappy),opacity .22s var(--ease-out-snappy);
}
#ux-toast.is-open{opacity:1;transform:translate(-50%,0) scale(1)}

#ux-top-btn{
  position:fixed;
  right:18px;
  bottom:20px;
  width:40px;
  height:40px;
  border-radius:999px;
  border:2px solid var(--gold-bright);
  background:var(--olive-main);
  color:#FEF08A;
  font-size:1.05rem;
  font-weight:900;
  cursor:pointer;
  box-shadow:0 6px 16px rgba(0,0,0,.22);
  opacity:0;
  transform:translateY(10px);
  pointer-events:none;
  z-index:990;
  transition:transform .2s var(--ease-out-snappy),opacity .2s var(--ease-out-snappy);
}
#ux-top-btn.is-visible{opacity:1;transform:translateY(0);pointer-events:auto}
#ux-top-btn:hover{background:var(--olive-deep);transform:translateY(-2px)}

@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation-duration:.01ms !important;transition-duration:.01ms !important}
  .ux-reveal{opacity:1 !important;transform:none !important}
}`;

fs.writeFileSync(path.join(outDir, 'styles.css'), css);

const WEATHER_SVG = `<svg width="36" height="30" viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="16" cy="14" r="7" fill="#FACC15"/>
  <g stroke="#FACC15" stroke-width="2" stroke-linecap="round">
    <line x1="16" y1="3" x2="16" y2="5.2"/><line x1="6" y1="14" x2="8.2" y2="14"/><line x1="8.8" y1="6.8" x2="10.4" y2="8.4"/><line x1="23.2" y1="6.8" x2="21.6" y2="8.4"/>
  </g>
  <path d="M13 29H33.5C37.1 29 40 26.2 40 22.7C40 19.4 37.4 16.7 34.1 16.5C33.1 12.2 29.2 9 24.6 9C19.5 9 15.3 12.8 14.9 17.8C11.6 18.2 9 21 9 24.4C9 27 10.8 29 13 29Z" fill="#FFFFFF"/>
</svg>`;

const CHART_BARS_SVG = `<svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="1" y="10" width="3.6" height="7" rx="0.8" fill="#244A19"/>
  <rect x="7.2" y="6" width="3.6" height="11" rx="0.8" fill="#16A34A"/>
  <rect x="13.4" y="1.5" width="3.6" height="15.5" rx="0.8" fill="#CA8A04"/>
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
  <script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
  ${extraHead}
  <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(SITE.ga4Id)}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(SITE.ga4Id)}');</script>
</head>
<body>
  <div id="ux-read-bar" aria-hidden="true"></div>
  <div class="utility-bar">
    <div class="container utility-inner">
      <div class="utility-links">
        <a href="/" class="u-olive">m1.goias</a>
        <a href="/editorias/agro" class="u-green">agro forte</a>
        <a href="/editorias/seguranca" class="u-gold">polícia &amp; justiça</a>
        <a href="/#servicos" class="u-blue">mozarlândia maps</a>
        <a href="https://www.radios.com.br/aovivo/radio-fm-2000/192464" target="_blank" rel="noopener" class="u-radio">📻 Rádio FM 2000 Ao Vivo</a>
      </div>
      <div class="utility-right">
        <a href="/cadastrar" class="utility-login">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.34 0-10 1.68-10 5v2h20v-2c0-3.32-6.66-5-10-5z"/></svg>
          <span>Anuncie / Entrar</span>
        </a>
      </div>
    </div>
  </div>

  <header class="main-header">
    <div class="container header-grid">
      <div class="brand-left">
        <button type="button" class="menu-btn" onclick="document.getElementById('servicos')?document.getElementById('servicos').scrollIntoView({behavior:'smooth'}):window.location.href='/#servicos'">
          <svg width="20" height="16" viewBox="0 0 22 16" fill="none" stroke="#FEF08A" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><line x1="1" y1="2" x2="21" y2="2"/><line x1="1" y1="8" x2="21" y2="8"/><line x1="1" y1="14" x2="21" y2="14"/></svg>
          <span>MENU</span>
        </button>
        <a href="/" class="m1-logo-link" aria-label="M1 Portal Mozarlândia Goiás">
          ${renderM1EmblemSvg('hdr', 102, 45)}
        </a>
        <div class="brand-text">
          <div class="brand-title">Portal Mozarlândia Goiás</div>
          <div class="brand-slogan">Informação em tempo real • A força do Agro e de Goiás!</div>
        </div>
      </div>

      <div class="header-right">
        <form class="search-form" id="m1SearchForm">
          <button type="submit" class="search-icon-btn" aria-label="Buscar">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.4" y2="16.4"/></svg>
          </button>
          <input type="search" id="qInput" placeholder="Buscar notícias ou serviços... (/)" autocomplete="off">
        </form>
        <div class="weather-hdr" title="Clima em tempo real em Mozarlândia - GO (Open-Meteo)">
          ${WEATHER_SVG}
          <div>
            <div class="weather-temp" id="clima-hdr-temp">27°C</div>
            <div class="weather-city">Mozarlândia - GO</div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <nav class="nav-bar" id="navBar">
    <div class="container nav-scroll">
      <a href="/" aria-label="Início">${HOME_ICON_SVG}</a>
      <a href="/editorias/agro">Agro</a>
      <a href="/editorias/mozarlandia">Mozarlândia</a>
      <a href="/editorias/goias">Goiás</a>
      <a href="/editorias/seguranca">Polícia &amp; Segurança</a>
      <a href="/editorias/economia">Economia</a>
      <a href="/editorias/politica">Política</a>
      <a href="/editorias/esportes">Esportes</a>
      <a href="/editorias/saude">Saúde</a>
      <a href="/editorias/tecnologia">Tecnologia</a>
      <a href="/#ofertas-agro" class="nav-vitrine-pill">🛒 Vitrine Agro &amp; Pesca</a>
    </div>
  </nav>

  <div class="live-ticker-bar">
    <div class="container live-ticker-inner">
      <span class="live-pill"><span class="live-dot"></span> TEMPO REAL</span>
      <a id="liveTickerLink" class="live-ticker-link" href="/${esc(lead?.slug || '')}">${esc(lead?.title || '')} — Fonte: ${esc(lead?.source || '')}</a>
      <span id="liveSyncStatus" class="live-sync-label">Sincronizado com G1-GO, PC-GO, Governo-GO e CNN</span>
    </div>
  </div>

  <main class="container">
    <div id="uxRecentBar" class="ux-recent-bar" aria-label="Vistos recentemente"></div>
    ${(() => {
      const sp = path.join(process.cwd(), 'calendario-sazonal.json');
      if (!fs.existsSync(sp)) return '';
      const list = JSON.parse(fs.readFileSync(sp, 'utf8').replace(/^\uFEFF/, ''));
      const md = new Date().toISOString().slice(5, 10);
      const ev = list.find((x) => x.start <= x.end ? (md >= x.start && md <= x.end) : (md >= x.start || md <= x.end));
      if (!ev || !Array.isArray(ev.products) || !ev.products.length) return '';
      return `<section style="margin:14px 0 8px;padding:14px 16px;border-radius:8px;background:linear-gradient(135deg,#173310,#244D19);border:2px solid #FACC15;color:#fff;"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;"><strong style="color:#FACC15;font-size:.82rem;">📅 ${esc(ev.badge)}</strong><small style="opacity:.88;">${esc(ev.title)}</small></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;">${ev.products.map((p) => `<article style="background:#fff;color:#111;border-radius:6px;padding:10px;display:flex;flex-direction:column;gap:6px;"><img src="${esc(p.foto)}" alt="${esc(p.titulo)}" style="width:100%;height:140px;object-fit:contain;" loading="lazy"><span style="font-size:.68rem;font-weight:800;color:#14532D;text-transform:uppercase;">${esc(p.categoria)}</span><strong style="font-size:.84rem;line-height:1.3;">${esc(p.titulo)}</strong><a style="margin-top:auto;display:inline-block;text-align:center;background:#15803D;color:#fff;font-weight:800;font-size:.8rem;padding:8px 10px;border-radius:5px;text-decoration:none;" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer sponsored nofollow">${esc(ev.cta)} &nearr;</a></article>`).join('')}</div></section>`;
    })()}
    ${bodyHtml}
  </main>
  <div id="ux-toast" role="status" aria-live="polite"></div>
  <button type="button" id="ux-top-btn" aria-label="Voltar ao topo" title="Voltar ao topo" onclick="window.scrollTo({top:0,behavior:'smooth'})">&uarr;</button>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
        ${renderM1EmblemSvg('ftr', 76, 34)}
        <div>
          <strong style="color:#fff;">Portal Mozarlândia Goiás (M1)</strong> · Verde e Amarelo, a força do Agro!<br>
          <small>Notícias em tempo real com fotos originais e crédito integral às fontes oficiais (G1, PC-GO, PM-GO, Governo-GO, Diário de Goiás, CNN e Agência Brasil).</small>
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

      // Real-time Edge API sync every 2 minutes (/api/live)
      var liveItems=[];
      var tickerIdx=0;
      var tickerEl=document.getElementById('liveTickerLink');
      var syncEl=document.getElementById('liveSyncStatus');
      function rotateTicker(){
        if(!tickerEl||!liveItems.length) return;
        var it=liveItems[tickerIdx%liveItems.length];
        tickerIdx++;
        tickerEl.classList.add('is-swapping');
        setTimeout(function(){
          tickerEl.textContent='['+it.category+'] '+it.title+' — Fonte: '+it.source;
          tickerEl.href=it.sourceUrl;
          tickerEl.target='_blank';
          tickerEl.rel='noopener';
          tickerEl.classList.remove('is-swapping');
        }, 170);
      }
      function pullLiveEdge(){
        fetch('/api/live')
          .then(function(r){return r.ok?r.json():null;})
          .then(function(data){
            if(data&&Array.isArray(data.items)&&data.items.length){
              liveItems=data.items;
              rotateTicker();
              if(syncEl){
                var d=new Date();
                var hh=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
                syncEl.textContent='⚡ Ao vivo ('+hh+') • '+data.items.length+' fontes ativas';
              }
            }
          }).catch(function(){});
      }
      pullLiveEdge();
      setInterval(rotateTicker, 6500);
      setInterval(pullLiveEdge, 120000);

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
        var filterTimer=null;
        input.addEventListener('input',function(){
          clearTimeout(filterTimer);
          var val=input.value;
          filterTimer=setTimeout(function(){runFilter(val);}, 110);
        });
        document.addEventListener('keydown',function(ev){
          if(ev.key==='/'&&document.activeElement!==input&&!/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement&&document.activeElement.tagName)||'')){
            ev.preventDefault();
            input.focus();
          }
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
        var cp=e.target&&e.target.closest?e.target.closest('[data-copy-url]'):null;
        if(cp){
          e.preventDefault();
          var u=cp.getAttribute('data-copy-url')||window.location.href;
          if(navigator.clipboard&&navigator.clipboard.writeText){
            navigator.clipboard.writeText(u).then(function(){showToast('🔗 Link copiado! Compartilhe no WhatsApp ou grupos.');});
          } else {
            showToast('🔗 Link pronto: '+u);
          }
        }
      });

      var toastEl=document.getElementById('ux-toast');
      var toastT=null;
      function showToast(msg){
        if(!toastEl) return;
        toastEl.textContent=msg;
        toastEl.classList.add('is-open');
        clearTimeout(toastT);
        toastT=setTimeout(function(){toastEl.classList.remove('is-open');}, 2400);
      }

      // GPU 60fps Reading Progress Bar + Back-to-Top visibility (batch read -> write)
      var readBar=document.getElementById('ux-read-bar');
      var topBtn=document.getElementById('ux-top-btn');
      var ticking=false;
      function onScrollFrame(){
        var sy=window.scrollY||window.pageYOffset||0;
        var max=Math.max(1,(document.documentElement.scrollHeight||1)-window.innerHeight);
        var prog=Math.min(1,Math.max(0,sy/max));
        if(readBar) readBar.style.transform='scaleX('+prog.toFixed(4)+')';
        if(topBtn){
          if(sy>520) topBtn.classList.add('is-visible');
          else topBtn.classList.remove('is-visible');
        }
        ticking=false;
      }
      window.addEventListener('scroll',function(){
        if(!ticking){ticking=true;window.requestAnimationFrame(onScrollFrame);}
      },{passive:true});

      // Instant Hover/Touch Prefetch fallback for browsers without Speculation Rules
      var prefetched={};
      function prefetchHref(el){
        if(!el||!el.href) return;
        if(el.origin!==window.location.origin||el.pathname===window.location.pathname) return;
        if(prefetched[el.href]) return;
        prefetched[el.href]=1;
        var l=document.createElement('link');
        l.rel='prefetch';
        l.href=el.href;
        document.head.appendChild(l);
      }
      document.addEventListener('pointerenter',function(e){
        var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;
        if(a) prefetchHref(a);
      },true);
      document.addEventListener('touchstart',function(e){
        var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;
        if(a) prefetchHref(a);
      },{passive:true});

      // Recently Viewed Memory (localStorage) -> increases pages/session & AdSense/Affiliate views
      try{
        var rKey='m1_recent_v1';
        var curPath=window.location.pathname;
        var list=JSON.parse(localStorage.getItem(rKey)||'[]');
        var h1=document.querySelector('article h1');
        if(curPath!=='/'&&curPath.length>1&&(h1||curPath.indexOf('/cidades/')===0)){
          var itemTitle=h1?h1.textContent.trim():document.title.split('|')[0].trim();
          list=list.filter(function(x){return x.p!==curPath;});
          list.unshift({p:curPath,t:itemTitle});
          if(list.length>4) list=list.slice(0,4);
          localStorage.setItem(rKey,JSON.stringify(list));
        }
        var showList=list.filter(function(x){return x.p!==curPath;}).slice(0,3);
        var rBar=document.getElementById('uxRecentBar');
        if(rBar&&showList.length){
          rBar.innerHTML='<span class="ux-recent-label">🕘 Vistos recentemente:</span>'+showList.map(function(x){
            var safeT=String(x.t||'').replace(/[<>&"]/g,'');
            return '<a class="ux-recent-chip" href="'+x.p+'">'+safeT+'</a>';
          }).join('');
          rBar.classList.add('is-ready');
        }
      }catch(_e){}

      // Progressive Scroll-Reveal strictly for below-the-fold cards (protects LCP = 100%)
      if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        var vh=window.innerHeight||800;
        var io=new IntersectionObserver(function(entries){
          entries.forEach(function(en){
            if(en.isIntersecting){
              en.target.classList.add('is-in');
              io.unobserve(en.target);
            }
          });
        },{rootMargin:'0px 0px -30px 0px',threshold:0.06});
        document.querySelectorAll('.news-card,.map-card,.sale-feature-card').forEach(function(card){
          var rect=card.getBoundingClientRect();
          if(rect.top>vh*1.02){
            card.classList.add('ux-reveal');
            io.observe(card);
          }
        });
      }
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
      <a class="btn btn-outline" href="${mapsUrl}" target="_blank" rel="noopener">📍 Ver no Google Maps &rarr;</a>
    </div>`;
  }).join('');

const homeBody = `
  <div class="ux-quick-jumps" aria-label="Atalhos rápidos">
    <a class="ux-jump-pill" href="#ultimas">⚡ Últimas em Tempo Real</a>
    <a class="ux-jump-pill ux-jump-pill-gold" href="#ofertas-agro">🛒 Ofertas Agro &amp; Pesca (+150 Itens)</a>
    <a class="ux-jump-pill" href="#servicos">📍 Mozarlândia no Google Maps</a>
    <a class="ux-jump-pill" href="#regioes">🏙️ Cidades Raio 300 km</a>
  </div>
  <div id="searchStatus" class="search-status"></div>

  <section class="fold-matrix">
    <div class="fold-main">
      <div class="hero-pair">
        <a href="/${lead.slug}" class="lead-story" data-searchable="1">
          <img src="${esc(lead.image)}" alt="${esc(lead.title)}" fetchpriority="high" decoding="async">
          <div class="lead-overlay">
            <span class="ed-tag">${esc(lead.category)}</span>
            <h2>${esc(lead.title)}</h2>
            <p>${esc(lead.description)}</p>
            <span class="lead-meta">${CLOCK_SVG} ${esc(lead.relTime)} &bull; Fonte: ${esc(lead.source)}</span>
          </div>
        </a>

        <div class="sec-list">
          ${secondary.map((a) => `
            <a href="/${a.slug}" class="sec-item" data-searchable="1">
              <img src="${esc(a.image)}" alt="${esc(a.title)}">
              <div>
                <span class="sec-cat">${esc(a.category)}</span>
                <h3>${esc(a.title)}</h3>
                <span class="sec-meta">${CLOCK_SVG} ${esc(a.relTime)} &bull; Fonte: ${esc(a.source)}</span>
              </div>
            </a>
          `).join('')}
        </div>
      </div>

      <div id="ultimas">
        <div class="section-head">
          <h2>ÚLTIMAS NOTÍCIAS EM TEMPO REAL</h2>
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
                <span class="card-source-credit">📌 ${esc(a.source)}</span>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </div>

    <aside class="fold-side">
      <div class="sidebar-box">
        <h3 class="sidebar-title">${CHART_BARS_SVG} <span>MAIS LIDAS AGORA</span></h3>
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
          <path d="M0 0H300V12C225 4 140 16 0 48V0Z" fill="#244A19"/>
          <path d="M0 36C110 14 205 6 300 10V18C205 14 115 24 0 48V36Z" fill="#FACC15"/>
        </svg>
        <div class="m1-scenic-content">
          ${renderM1EmblemSvg('card', 142, 62, true)}
          <div class="m1-scenic-title">Portal Mozarlândia Goiás</div>
          <div class="m1-scenic-script">Sempre com você!</div>
        </div>
        <svg class="m1-scenic-wave-btm" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M120 40C185 22 245 14 300 16V40H120Z" fill="#244A19" fill-opacity="0.9"/>
          <path d="M95 40C165 25 235 16 300 14V21C238 23 175 30 118 40H95Z" fill="#FACC15"/>
        </svg>
      </a>
    </aside>
  </section>

  <div id="ofertas-agro">
    ${renderCommercialShowcase('home')}
  </div>

  <div class="section-head section-head-spaced">
    <h2>PLANTÃO POR EDITORIAS (FOTOS &amp; FONTES VERIFICADAS)</h2>
    <a href="/editorias/mozarlandia" class="see-all-link">Ver Mozarlândia &amp; Região &rarr;</a>
  </div>
  <div class="news-grid">
    ${remainingNews.map((a) => `
      <a href="/${a.slug}" class="news-card" data-searchable="1">
        <div class="news-thumb">
          <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
          <span class="ed-tag">${esc(a.category)}</span>
        </div>
        <div class="news-card-body">
          <h3>${esc(a.title)}</h3>
          <span class="sec-meta">${CLOCK_SVG} ${esc(a.relTime)} &bull; Fonte: ${esc(a.source)}</span>
        </div>
      </a>
    `).join('')}
  </div>

  <div class="section-head section-head-spaced" id="servicos">
    <h2>GUIA MOZARLÂNDIA - GO NO GOOGLE MAPS (1º LUGAR)</h2>
    <a href="/cidades/mozarlandia" class="see-all-link">Abrir página completa de Mozarlândia &rarr;</a>
  </div>
  <div class="maps-grid">${renderServiceGrid('Mozarlândia')}</div>

  <div class="section-head section-head-spaced" id="regioes">
    <h2>CIDADES DA REGIÃO NO RAIO DE ATÉ 300 KM (COM GOOGLE MAPS)</h2>
    <a href="/cadastrar" class="see-all-link">Cadastrar empresa / MEI &rarr;</a>
  </div>
  <div class="maps-grid">
    ${CITIES.map((c, idx) => `
      <div class="map-card" data-searchable="1" style="${idx === 0 ? 'border:2px solid var(--olive-main);background:#F8FAF7;' : ''}">
        <div>
          <small style="color:var(--olive-main);font-weight:800;text-transform:uppercase;font-size:.7rem;">${esc(c.dist)}</small>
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
    'Notícias reais em tempo real, guia completo de serviços no Google Maps, vitrine agro e pesca em Mozarlândia - GO e cidades num raio de 300 km.',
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
            <span class="sec-meta">${CLOCK_SVG} ${esc(a.relTime)} &bull; Fonte: ${esc(a.source)}</span>
          </div>
        </a>
      `).join('')}
    </div>
    ${renderCommercialShowcase(`editoria_${e.slug}`)}
  `;
  fs.writeFileSync(
    path.join(outDir, 'editorias', `${e.slug}.html`),
    layout(`${e.name} | M1 ${SITE.name}`, `Notícias verificadas de ${e.name} com fotos reais e fonte oficial no Portal M1 Mozarlândia Goiás.`, u, eBody)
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
    <p style="color:var(--text-soft);margin:0 0 12px;">${esc(c.desc)}</p>
    ${renderCommercialShowcase(`city_${c.slug}`)}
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
  const fullArticleUrl = `${SITE.url}${u}`;
  const waShare = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${a.title} — Veja no Portal M1 Mozarlândia: ${fullArticleUrl}`)}`;
  const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullArticleUrl)}`;
  const newsSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: a.title,
    description: a.description,
    image: [a.image],
    datePublished: a.publishedIso,
    dateModified: a.publishedIso,
    author: { '@type': 'Organization', name: a.source, url: a.sourceUrl },
    publisher: { '@type': 'Organization', name: SITE.name },
  };
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 4);
  const nextRead = related[0] || null;
  const wordCount = stripResidualHtml(`${a.description || ''} ${a.html || ''}`).split(/\s+/).filter(Boolean).length;
  const readMins = Math.max(1, Math.round(wordCount / 185));
  const aBody = `
    <div class="fold-matrix" style="margin-top:20px;">
      <article style="min-width:0;">
        <p style="margin:0 0 10px;font-size:.82rem;color:var(--muted);"><a href="/" style="color:var(--olive-main);font-weight:800;text-decoration:none;">Início</a> &rsaquo; <a href="/editorias/${a.categorySlug}" style="color:var(--olive-main);font-weight:800;text-decoration:none;">${esc(a.category)}</a></p>
        <div class="ux-trust-strip">
          <span class="ed-tag">${esc(a.category)}</span>
          <span class="ux-trust-badge">✅ Fonte Oficial Verificada</span>
          <span class="ux-readtime-badge">⏱️ Leitura: ${readMins} min</span>
        </div>
        <h1 style="margin:6px 0 10px;font-size:clamp(1.55rem,2.8vw,2.15rem);line-height:1.16;letter-spacing:-.4px;">${esc(a.title)}</h1>
        <p style="color:var(--text-soft);font-size:1.04rem;line-height:1.5;margin:0 0 12px;">${esc(a.description)}</p>
        <p style="font-size:.83rem;color:var(--muted);border-bottom:1px solid var(--border);padding-bottom:12px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${CLOCK_SVG} <span>${esc(a.relTime)} (${esc(a.publishedAt)}) &bull; <strong>Créditos / Fonte Oficial:</strong> <a href="${esc(a.sourceUrl)}" target="_blank" rel="noopener nofollow" style="color:var(--olive-main);font-weight:800;">${esc(a.source)} &nearr;</a></span>
        </p>

        <div class="share-bar">
          <a class="share-btn" style="background:#16A34A;" href="${waShare}" target="_blank" rel="noopener">📲 Compartilhar no WhatsApp</a>
          <a class="share-btn" style="background:#1877F2;" href="${fbShare}" target="_blank" rel="noopener">👍 Compartilhar no Facebook</a>
          <button type="button" class="share-btn" style="background:var(--olive-main);border:0;cursor:pointer;" data-copy-url="${esc(fullArticleUrl)}">🔗 Copiar Link</button>
          <a class="share-btn" style="background:#CA8A04;color:#FFF;" href="#ofertas-agro">🛒 Ver Ofertas Agro</a>
        </div>

        <figure style="margin:14px 0;">
          <img src="${esc(a.image)}" alt="${esc(a.title)}" fetchpriority="high" decoding="async" style="width:100%;max-height:440px;object-fit:cover;border-radius:5px;border:1px solid var(--border);display:block;">
          <figcaption style="font-size:.76rem;color:var(--muted);margin-top:5px;">📸 Imagem original / Reprodução creditada: <strong>${esc(a.source)}</strong></figcaption>
        </figure>

        <div style="font-size:1.02rem;line-height:1.75;color:#1F2937;">${a.html}</div>

        ${nextRead ? `<div class="ux-next-read"><div><small style="display:block;font-weight:800;color:var(--muted);text-transform:uppercase;font-size:.7rem;">👉 Continue Lendo no M1</small><a href="/${nextRead.slug}">${esc(nextRead.title)} &rarr;</a></div><span class="ed-tag">${esc(nextRead.category)}</span></div>` : ''}

        ${renderCommercialShowcase('article')}

        <div class="section-head section-head-spaced"><h2>NOTÍCIAS RELACIONADAS</h2></div>
        <div class="news-grid">
          ${related.map((r) => `
            <a href="/${r.slug}" class="news-card">
              <div class="news-thumb"><img src="${esc(r.image)}" alt="${esc(r.title)}" loading="lazy"><span class="ed-tag">${esc(r.category)}</span></div>
              <div class="news-card-body"><h3>${esc(r.title)}</h3><span class="card-source-credit">📌 ${esc(r.source)}</span></div>
            </a>
          `).join('')}
        </div>
      </article>

      <aside class="fold-side" style="justify-content:flex-start;">
        <div class="sidebar-box" style="height:auto;">
          <h3 class="sidebar-title">${CHART_BARS_SVG} <span>MAIS LIDAS AGORA</span></h3>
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
  { slug: 'cadastrar', title: 'Anuncie / Cadastrar Empresa ou MEI', body: `<h1>Anuncie ou Cadastre Seu Negócio no M1</h1><p>Sua empresa, comércio local, casa agropecuária, pousada ou serviço MEI em destaque em <strong>Mozarlândia - GO</strong> e nas 7 cidades da região.</p><p>Envie o nome do estabelecimento, telefone/WhatsApp e link do Google Maps para: <strong>${esc(SITE.email)}</strong>.</p>` },
  { slug: 'sobre', title: 'Sobre o Portal M1', body: `<h1>Sobre o M1 — Portal Mozarlândia Goiás</h1><p>O <strong>M1 (Portal Mozarlândia Goiás)</strong> reúne notícias verificadas em tempo real com foto original e crédito obrigatório à fonte oficial (G1 Goiás, Polícia Civil-GO, PM-GO, SSP-GO, Governo de Goiás, Prefeitura de Mozarlândia, Diário de Goiás, CNN Brasil, Globo Rural e Agência Brasil), além de guia completo de serviços no Google Maps.</p>` },
  { slug: 'privacidade', title: 'Política de Privacidade', body: `<h1>Política de Privacidade</h1><p>Utilizamos métricas agregadas via Google Analytics 4 em conformidade com a LGPD.</p>` },
  { slug: 'termos', title: 'Termos de Uso', body: `<h1>Termos de Uso</h1><p>Todas as notícias exibem crédito explícito e link direto para a fonte oficial. Links de parceiros comerciais são sinalizados com transparência.</p>` },
  { slug: 'contato', title: 'Contato & Redação', body: `<h1>Contato — M1 Portal Mozarlândia Goiás</h1><p>Redação, envio de pautas de Mozarlândia e publicidade: <strong>${esc(SITE.email)}</strong>.</p>` },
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
const rssItemsXml = articles
  .slice(0, 30)
  .map((a) => {
    const itemUrl = `${SITE.url}/${a.slug}`;
    const pubRfc = new Date(a.publishedIso || Date.now()).toUTCString();
    return `    <item>
      <title>${esc(a.title)}</title>
      <link>${esc(itemUrl)}</link>
      <guid isPermaLink="true">${esc(itemUrl)}</guid>
      <pubDate>${esc(pubRfc)}</pubDate>
      <category>${esc(a.category)}</category>
      <description>${esc(`${a.description} (Fonte: ${a.source})`)}</description>
      <enclosure url="${esc(a.image)}" type="image/jpeg" length="0"/>
    </item>`;
  })
  .join('\n');

fs.writeFileSync(
  path.join(outDir, 'rss.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>M1 — ${esc(SITE.name)}</title>
    <link>${esc(SITE.url)}/</link>
    <atom:link href="${esc(SITE.url)}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>${esc(SITE.slogan)}</description>
    <language>pt-br</language>
    <lastBuildDate>${esc(new Date().toUTCString())}</lastBuildDate>
${rssItemsXml}
  </channel>
</rss>\n`
);

console.log(`M1 Portal Mozarlandia Goias generated (${urls.length} URLs)!`);
