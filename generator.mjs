import fs from 'node:fs';
import path from 'node:path';

const SITE = {
  name: 'Portal Mozarlândia Goiás',
  short: 'M1',
  slogan: 'INFORMAÇÃO EM TEMPO REAL',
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
  { slug: 'mozarlandia', name: 'Mozarlândia', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80' },
  { slug: 'goias', name: 'Goiás', img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=700&q=80' },
  { slug: 'brasil', name: 'Brasil', img: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=700&q=80' },
  { slug: 'politica', name: 'Política', img: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=700&q=80' },
  { slug: 'economia', name: 'Economia', img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&q=80' },
  { slug: 'agro', name: 'Agro', img: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=700&q=80' },
  { slug: 'esportes', name: 'Esportes', img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&q=80' },
  { slug: 'seguranca', name: 'Segurança', img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=700&q=80' },
  { slug: 'tecnologia', name: 'Tecnologia', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80' },
  { slug: 'saude', name: 'Saúde', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=700&q=80' },
  { slug: 'entretenimento', name: 'Entretenimento', img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700&q=80' },
];

const CITIES = [
  { slug: 'mozarlandia', name: 'Mozarlândia - GO', raw: 'Mozarlândia', dist: 'Sede (0 km)', desc: 'Serviços, saúde, agropecuária, pesca e localização via Google Maps em Mozarlândia.' },
  { slug: 'araguapaz', name: 'Araguapaz - GO', raw: 'Araguapaz', dist: '38,4 km de Mozarlândia', desc: 'Serviços locais, saúde, agropecuária e rotas para o Vale do Araguaia.' },
  { slug: 'aruana', name: 'Aruanã - GO', raw: 'Aruanã', dist: '55,9 km de Mozarlândia', desc: 'Pesca esportiva no Rio Araguaia: pousadas, hotéis, ranchos e mapas.' },
  { slug: 'nova-crixas', name: 'Nova Crixás - GO', raw: 'Nova Crixás', dist: '77,7 km de Mozarlândia', desc: 'Comércio rural, pecuária, serviços públicos e acesso aos rios da região.' },
  { slug: 'ceres', name: 'Ceres - GO', raw: 'Ceres', dist: '122 km de Mozarlândia', desc: 'Hospitais, clínicas, educação, comércio e serviços no Vale do São Patrício.' },
  { slug: 'goias', name: 'Goiás - GO', raw: 'Goiás', dist: '140 km de Mozarlândia', desc: 'Turismo histórico, órgãos públicos, comércio local e serviços.' },
  { slug: 'sao-miguel-do-araguaia', name: 'São Miguel do Araguaia - GO', raw: 'São Miguel do Araguaia', dist: '170 km de Mozarlândia', desc: 'Pecuária, agronegócio, turismo pesqueiro em Luiz Alves e serviços.' },
  { slug: 'goiania', name: 'Goiânia - GO', raw: 'Goiânia', dist: '257 km de Mozarlândia', desc: 'Serviços da capital, hospitais de referência e compras.' },
];

const SERVICE_CATS = [
  { name: 'Emergência 24h', query: 'Policia Militar Delegacia Bombeiros SAMU', items: 'PM 190, SAMU 192, Bombeiros 193 e Delegacia' },
  { name: 'Hospitais e Postos de Saúde', query: 'Hospital Posto de Saude UBS', items: 'Hospitais, UBS, prontos-socorros e clínicas' },
  { name: 'Farmácias e Drogarias', query: 'Farmacia Drogaria', items: 'Farmácias 24h, drogarias e manipulação' },
  { name: 'Hotéis, Pousadas e Motéis', query: 'Hotel Pousada Motel', items: 'Hotéis, pousadas para pesca e motéis' },
  { name: 'Supermercados e Alimentação', query: 'Supermercado Acougue Padaria Restaurante', items: 'Supermercados, açougues, padarias e restaurantes' },
  { name: 'Distribuidoras de Gás e Água', query: 'Distribuidora de Gas Agua', items: 'Gás de cozinha (GLP) e água mineral' },
  { name: 'Correios e Encomendas', query: 'Correios Agencia', items: 'Agências dos Correios e postagens' },
  { name: 'Bancos e Lotéricas', query: 'Banco Loterica Caixa Banco do Brasil', items: 'Agências bancárias, caixas eletrônicos e lotéricas' },
  { name: 'Órgãos Públicos e Cartórios', query: 'Prefeitura Forum Cartorio Vapt Vupt', items: 'Prefeitura, Fórum, Cartórios e atendimento público' },
  { name: 'Agropecuária e Campo', query: 'Agropecuaria Casa do Fazendeiro Racoes', items: 'Insumos, rações, ferramentas e equipamentos rurais' },
  { name: 'Pet Shop e Veterinária', query: 'Pet Shop Clinica Veterinaria', items: 'Pet shops, banho e tosa e médicos veterinários' },
  { name: 'Obras Sociais e CRAS', query: 'CRAS Assistencia Social Associacao ONG', items: 'CRAS, projetos sociais, associações e apoio comunitário' },
  { name: 'Igrejas Católicas, Evangélicas e Espíritas', query: 'Igreja Catolica Igreja Evangelica Centro Espirita', items: 'Paróquias, igrejas evangélicas e centros espíritas' },
  { name: 'Lagos, Parques e Praças', query: 'Lago Parque Praca Balneario', items: 'Lagos, parques ecológicos, praças e lazer' },
  { name: 'Pequenos Negócios e MEI', query: 'Comercio Local Servicos Autonomos', items: 'Prestadores de serviço, autônomos e MEI' },
  { name: 'Oficinas, Borracharias e Postos', query: 'Oficina Mecanica Borracharia Posto Combustivel', items: 'Mecânicas, borracharias e postos de combustível' },
];

const outDir = path.join(process.cwd(), 'dist');
fs.mkdirSync(path.join(outDir, 'cidades'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'editorias'), { recursive: true });

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const rawArticles = fs.existsSync('articles.json') ? JSON.parse(fs.readFileSync('articles.json', 'utf8')) : [];
const articles = rawArticles.map((a, idx) => {
  const ed = a.category || (idx % 2 === 0 ? 'Mozarlândia' : 'Agro');
  const edObj = EDITORIAS.find((e) => e.name.toLowerCase() === ed.toLowerCase()) || EDITORIAS[0];
  return {
    ...a,
    category: edObj.name,
    categorySlug: edObj.slug,
    image: a.image || edObj.img,
    source: a.source || 'Redação M1 Mozarlândia',
    publishedAt: a.publishedAt || SITE.updatedAt,
  };
});

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#CC0000"/><text x="32" y="43" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="30" fill="#FFFFFF" letter-spacing="-1">M1</text></svg>\n`;
fs.writeFileSync(path.join(outDir, 'favicon.svg'), faviconSvg);

const css = `:root{--primary:#CC0000;--secondary:#A80000;--bg:#FFFFFF;--surface:#FFFFFF;--text:#171717;--muted:#666666;--border:#E5E5E5;--soft:#F5F5F5;}
*{box-sizing:border-box}body{margin:0;font-family:'Inter',Arial,sans-serif;background:var(--bg);color:var(--text);line-height:1.55;-webkit-font-smoothing:antialiased}
a{color:inherit}
.container{max-width:1200px;margin:0 auto;padding:0 16px}
.utility-bar{background:#FFFFFF;border-bottom:1px solid var(--border);font-size:.8rem;color:var(--muted)}
.utility-inner{display:flex;justify-content:space-between;align-items:center;padding:6px 16px;gap:12px;flex-wrap:wrap}
.utility-links{display:flex;gap:14px;flex-wrap:wrap}.utility-links a{text-decoration:none;font-weight:600}.utility-links a:hover{color:var(--primary)}
.main-header{background:var(--primary);color:#FFFFFF;min-height:84px;display:flex;align-items:center}
.header-grid{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:10px 16px;width:100%;flex-wrap:wrap}
.brand-left{display:flex;align-items:center;gap:14px}
.menu-btn{background:transparent;border:0;color:#fff;padding:6px 8px;font-weight:700;font-size:.86rem;cursor:pointer;display:inline-flex;align-items:center;gap:6px}
.m1-logo{display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:2.4rem;letter-spacing:-1.5px;color:#FFFFFF;text-decoration:none;line-height:1}
.brand-sep{width:1px;height:36px;background:rgba(255,255,255,.35)}
.brand-center{text-align:left}
.brand-title{margin:0;font-size:clamp(1.1rem,2vw,1.45rem);font-weight:800;color:#fff;line-height:1.15}
.brand-slogan{font-size:.72rem;font-weight:600;letter-spacing:.8px;color:rgba(255,255,255,.9)}
.header-right{display:flex;align-items:center;gap:14px;margin-left:auto}
.search-form{display:flex;background:#fff;border-radius:999px;overflow:hidden;padding:2px 6px}
.search-form input{border:0;padding:8px 12px;font-size:.88rem;min-width:210px;outline:none;color:var(--text)}
.search-form button{background:transparent;color:#666;border:0;padding:0 10px;font-weight:700;cursor:pointer;font-size:.85rem}
.header-weather{display:flex;align-items:center;gap:8px;color:#fff;font-size:.85rem;line-height:1.15;white-space:nowrap}
.header-weather strong{font-size:1.1rem;display:block}
.nav-bar{background:var(--secondary);position:sticky;top:0;z-index:40;box-shadow:0 2px 6px rgba(0,0,0,.12)}
.nav-scroll{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding:0 16px}
.nav-scroll::-webkit-scrollbar{display:none}
.nav-scroll a{color:#fff;text-decoration:none;font-weight:700;font-size:.84rem;padding:11px 12px;white-space:nowrap;border-bottom:2px solid transparent}
.nav-scroll a:hover{background:rgba(255,255,255,.1);border-bottom-color:#fff}
.hero-grid{display:grid;grid-template-columns:1.45fr 1fr 300px;gap:20px;margin:20px 0;align-items:start}
.lead-story{position:relative;border-radius:6px;overflow:hidden;border:1px solid var(--border);background:#111}
.lead-story img{width:100%;height:390px;object-fit:cover;display:block;opacity:.78}
.lead-overlay{position:absolute;inset:auto 0 0;padding:24px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.88))}
.ed-tag{display:inline-block;background:var(--primary);color:#fff;font-size:.72rem;font-weight:800;padding:3px 8px;border-radius:3px;text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px}
.lead-overlay h2{margin:0 0 8px;color:#fff;font-size:clamp(1.25rem,2.2vw,1.7rem);line-height:1.2}
.lead-overlay p{margin:0;color:#e5e5e5;font-size:.9rem}
.sec-list{display:flex;flex-direction:column;gap:14px}
.sec-item{display:grid;grid-template-columns:110px 1fr;gap:12px;padding-bottom:14px;border-bottom:1px solid var(--border);text-decoration:none}
.sec-item img{width:110px;height:78px;object-fit:cover;border-radius:4px}
.sec-item h3{margin:2px 0 4px;font-size:.98rem;line-height:1.28;color:var(--text)}
.sec-item:hover h3{color:var(--primary)}
.sidebar-box{border:1px solid var(--border);border-radius:6px;padding:16px;background:#fff;margin-bottom:16px}
.sidebar-title{margin:0 0 12px;font-size:1rem;font-weight:800;color:var(--primary);border-bottom:2px solid var(--primary);padding-bottom:6px;text-transform:uppercase}
.rank-item{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);text-decoration:none;align-items:flex-start}
.rank-num{font-weight:900;font-size:1.2rem;color:var(--primary);min-width:20px;line-height:1.1}
.rank-item span{font-size:.9rem;font-weight:600;color:var(--text)}.rank-item:hover span{color:var(--primary)}
.section-head{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--primary);padding-bottom:6px;margin:28px 0 14px}
.section-head h2{margin:0;font-size:1.15rem;font-weight:800;color:var(--text);text-transform:uppercase}
.news-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
@media(max-width:1024px){.news-grid{grid-template-columns:repeat(3,1fr)}}
@media(max-width:640px){.news-grid{grid-template-columns:1fr}}
.news-card{border:1px solid var(--border);border-radius:6px;overflow:hidden;background:#fff;text-decoration:none;display:flex;flex-direction:column}
.news-thumb{position:relative}
.news-card img{width:100%;height:130px;object-fit:cover;display:block}
.news-thumb .ed-tag{position:absolute;left:8px;bottom:8px;margin:0}
.news-card-body{padding:12px;display:flex;flex-direction:column;gap:6px;flex:1}
.news-card h3{margin:0;font-size:.98rem;line-height:1.3;color:var(--text)}.news-card:hover h3{color:var(--primary)}
.ad-banner{background:var(--soft);border:1px solid var(--border);border-left:5px solid var(--primary);padding:18px 22px;margin:24px 0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-radius:4px}
.btn{display:inline-block;background:var(--primary);color:#fff;padding:9px 15px;border-radius:4px;text-decoration:none;font-weight:700;font-size:.86rem;border:0;cursor:pointer}
.btn:hover{background:var(--secondary)}
.btn-outline{background:#fff;color:var(--primary);border:1px solid var(--primary)}
.maps-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin:14px 0}
.map-card{border:1px solid var(--border);border-radius:6px;padding:14px;background:#fff;display:flex;flex-direction:column;justify-content:space-between;gap:10px}
.map-card h3{margin:0;font-size:.96rem;color:var(--text)}.map-card p{margin:4px 0 0;font-size:.84rem;color:var(--muted)}
.site-footer{background:#171717;color:#d4d4d4;margin-top:42px;padding:28px 0;font-size:.86rem}
.footer-inner{display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px}
.footer-links{display:flex;gap:14px;flex-wrap:wrap}.footer-links a{color:#e5e5e5;text-decoration:none}
@media(max-width:980px){.hero-grid{grid-template-columns:1fr}.header-grid{grid-template-columns:1fr;text-align:center}.brand-left{justify-content:center}.search-form{justify-content:center}}`;

fs.writeFileSync(path.join(outDir, 'styles.css'), css);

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
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  ${extraHead}
  <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(SITE.ga4Id)}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(SITE.ga4Id)}');</script>
</head>
<body>
  <div class="utility-bar">
    <div class="container utility-inner">
      <div class="utility-links">
        <a href="/">Portal Mozarlândia Goiás</a>
        <a href="/editorias/goias">Goiás</a>
        <a href="/editorias/brasil">Brasil</a>
        <a href="/contato">Contato</a>
        <a href="/cadastrar">Anuncie</a>
      </div>
      <div><span id="clima-topo">Clima Mozarlândia: carregando...</span></div>
    </div>
  </div>
  <header class="main-header">
    <div class="container header-grid">
      <div class="brand-left">
        <button type="button" class="menu-btn" onclick="document.getElementById('navBar').scrollIntoView({behavior:'smooth'})">☰ MENU</button>
        <a href="/" class="m1-logo" aria-label="M1 Portal Mozarlândia Goiás">M1</a>
        <div class="brand-sep"></div>
        <div class="brand-center">
          <div class="brand-title">Portal Mozarlândia Goiás</div>
          <div class="brand-slogan">INFORMAÇÃO EM TEMPO REAL</div>
        </div>
      </div>
      <div class="header-right">
        <form class="search-form" onsubmit="event.preventDefault();window.location.href='/#busca?q='+encodeURIComponent(document.getElementById('qInput').value);">
          <input type="search" id="qInput" placeholder="Buscar notícias...">
          <button type="submit">🔍</button>
        </form>
        <div class="header-weather"><span>☀️</span><div><strong id="clima-header">--°C</strong><small>Mozarlândia - GO</small></div></div>
      </div>
    </div>
  </header>
  <nav class="nav-bar" id="navBar">
    <div class="container nav-scroll">
      <a href="/">Início</a>
      <a href="/editorias/goias">Goiás</a>
      <a href="/cidades/mozarlandia">Mozarlândia</a>
      <a href="/editorias/brasil">Brasil</a>
      <a href="/editorias/politica">Política</a>
      <a href="/editorias/economia">Economia</a>
      <a href="/editorias/agro">Agro</a>
      <a href="/editorias/esportes">Esportes</a>
      <a href="/editorias/seguranca">Segurança</a>
      <a href="/editorias/tecnologia">Tecnologia</a>
      <a href="/editorias/saude">Saúde</a>
      <a href="/editorias/entretenimento">Entretenimento</a>
      <a href="/#regioes">Mais ▾</a>
    </div>
  </nav>
  <main class="container">${bodyHtml}</main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div><strong style="color:#fff;">M1 — Portal Mozarlândia Goiás</strong> · INFORMAÇÃO EM TEMPO REAL<br><small>Cobertura de Mozarlândia, Goiás (raio 300 km) e Brasil. Links afiliados Shopee e Pescador Raiz sinalizados com transparência.</small></div>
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
            var temp=Math.round(d.current.temperature_2m)+'°C';
            var txt='Mozarlândia - GO: '+temp+' (tempo real)';
            var el=document.getElementById('clima-topo'); if(el) el.textContent=txt;
            var hdr=document.getElementById('clima-header'); if(hdr) hdr.textContent=temp;
            var card=document.getElementById('clima-card'); if(card) card.textContent=temp+' agora em Mozarlândia - GO';
          }
        }).catch(function(){});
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

const lead = articles[0];
const secondary = articles.slice(1, 4);
const urls = ['/', '/cadastrar', '/sobre', '/privacidade', '/termos', '/contato'];

const renderServiceGrid = (cityRaw) =>
  SERVICE_CATS.map((cat) => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${cat.query} ${cityRaw} GO`)}`;
    return `<div class="map-card"><div><h3>${esc(cat.name)}</h3><p>${esc(cat.items)} em ${esc(cityRaw)}.</p></div><a class="btn" href="${mapsUrl}" target="_blank" rel="noopener">Abrir no Google Maps →</a></div>`;
  }).join('');

const homeBody = `
  <section class="hero-grid">
    <a href="/${lead.slug}" class="lead-story" style="text-decoration:none;">
      <img src="${esc(lead.image)}" alt="${esc(lead.title)}">
      <div class="lead-overlay">
        <span class="ed-tag">${esc(lead.category)}</span>
        <h2>${esc(lead.title)}</h2>
        <p>${esc(lead.description)}</p>
      </div>
    </a>
    <div class="sec-list">
      ${(secondary.length ? secondary : [lead]).map((a) => `
        <a href="/${a.slug}" class="sec-item">
          <img src="${esc(a.image)}" alt="${esc(a.title)}">
          <div>
            <span class="ed-tag" style="margin-bottom:4px;">${esc(a.category)}</span>
            <h3>${esc(a.title)}</h3>
            <small style="color:var(--muted);">${esc(a.publishedAt)}</small>
          </div>
        </a>
      `).join('')}
      <a href="/cidades/mozarlandia" class="sec-item">
        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80" alt="Serviços de Mozarlândia">
        <div>
          <span class="ed-tag" style="margin-bottom:4px;">UTILIDADE PÚBLICA</span>
          <h3>Guia de Serviços de Mozarlândia no Google Maps (16 categorias)</h3>
          <small style="color:var(--muted);">Atualizado hoje</small>
        </div>
      </a>
    </div>
    <aside>
      <div class="sidebar-box">
        <h3 class="sidebar-title">Mais Lidas</h3>
        ${articles.slice(0, 5).map((a, i) => `
          <a href="/${a.slug}" class="rank-item">
            <span class="rank-num">${i + 1}</span>
            <span>${esc(a.title)}</span>
          </a>
        `).join('')}
      </div>
      <div class="sidebar-box">
        <h3 class="sidebar-title">Previsão do Tempo</h3>
        <p id="clima-card" style="margin:0;font-weight:700;color:var(--text);">Consultando estação meteorológica...</p>
        <small style="color:var(--muted);">Dados reais via Open-Meteo · Mozarlândia - GO</small>
      </div>
    </aside>
  </section>

  <section class="ad-banner">
    <div>
      <strong style="color:var(--primary);font-size:1.05rem;">ANUNCIE AQUI NO PORTAL M1 MOZARLANDIA</strong><br>
      <small style="color:var(--muted);">Sua empresa, loja agro ou pousada em destaque para toda a região do Araguaia.</small>
    </div>
    <a class="btn" href="/cadastrar">Anunciar / Cadastrar Negócio →</a>
  </section>

  <div class="section-head"><h2>Últimas Notícias</h2><a href="/editorias/mozarlandia" style="color:var(--primary);font-weight:700;font-size:.86rem;text-decoration:none;">Ver todas as notícias →</a></div>
  <div class="news-grid">
    ${articles.slice(0, 5).map((a) => `
      <a href="/${a.slug}" class="news-card">
        <div class="news-thumb">
          <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
          <span class="ed-tag">${esc(a.category)}</span>
        </div>
        <div class="news-card-body">
          <h3>${esc(a.title)}</h3>
          <small style="color:var(--muted);margin-top:auto;">${esc(a.publishedAt)} · ${esc(a.source)}</small>
        </div>
      </a>
    `).join('')}
  </div>

  <div class="section-head"><h2>Editorias</h2></div>
  <div class="news-grid">
    ${EDITORIAS.slice(0, 8).map((e) => `
      <a href="/editorias/${e.slug}" class="news-card">
        <img src="${esc(e.img)}" alt="${esc(e.name)}" loading="lazy">
        <div class="news-card-body"><h3>${esc(e.name)}</h3></div>
      </a>
    `).join('')}
  </div>

  <div class="ad-banner" style="border-left-color:#15803d;">
    <div><strong>Vitrine Shopee Agro &amp; Pesca (+150 Produtos)</strong><br><small style="color:var(--muted);">Equipamentos rurais, energia solar e ferramentas com entrega em Goiás.</small></div>
    <a class="btn" style="background:#15803d;" data-track-shopee="1" data-label="m1_home_shopee" href="${makeShopeeUrl('m1_home', 'vitrine_agro')}" rel="nofollow sponsored noopener" target="_blank">Ver Vitrine na Shopee →</a>
  </div>

  <div class="ad-banner" style="border-left-color:#0284c7;">
    <div><strong>Pescador Raiz — Massas, Iscas &amp; Técnicas para o Araguaia</strong><br><small style="color:var(--muted);">Economize em iscas e aumente suas capturas nas pescarias da região.</small></div>
    <a class="btn" style="background:#0284c7;" data-track-pesca="1" data-label="m1_home_pesca" href="${makePescaUrl('m1_home', 'pescador_raiz')}" rel="nofollow sponsored noopener" target="_blank">Acessar Pescador Raiz →</a>
  </div>

  <div class="section-head" id="servicos"><h2>Mozarlândia - GO no Google Maps (1º Lugar)</h2></div>
  <div class="maps-grid">${renderServiceGrid('Mozarlândia')}</div>

  <div class="section-head" id="regioes"><h2>Cidades no Raio de 300 km</h2></div>
  <div class="maps-grid">
    ${CITIES.slice(1).map((c) => `
      <div class="map-card">
        <div><small style="color:var(--primary);font-weight:700;">${esc(c.dist)}</small><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p></div>
        <a class="btn btn-outline" href="/cidades/${c.slug}">Ver Serviços e Mapas →</a>
      </div>
    `).join('')}
  </div>
`;

fs.writeFileSync(path.join(outDir, 'index.html'), layout(`${SITE.short} — ${SITE.name} | ${SITE.slogan}`, 'Notícias em tempo real, serviços no Google Maps, agro e pesca em Mozarlândia - GO e região.', '/', homeBody));

for (const e of EDITORIAS) {
  const u = `/editorias/${e.slug}`;
  urls.push(u);
  const filtered = articles.filter((a) => a.categorySlug === e.slug);
  const list = filtered.length ? filtered : articles.slice(0, 6);
  const eBody = `
    <div class="section-head"><h2>Editoria: ${esc(e.name)}</h2></div>
    <div class="news-grid">
      ${list.map((a) => `
        <a href="/${a.slug}" class="news-card">
          <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
          <div class="news-card-body"><span class="ed-tag" style="align-self:flex-start;">${esc(a.category)}</span><h3>${esc(a.title)}</h3><small style="color:var(--muted);">${esc(a.publishedAt)}</small></div>
        </a>
      `).join('')}
    </div>
  `;
  fs.writeFileSync(path.join(outDir, 'editorias', `${e.slug}.html`), layout(`${e.name} | M1 ${SITE.name}`, `Notícias e guias de ${e.name} no Portal M1 Mozarlândia.`, u, eBody));
}

for (const c of CITIES) {
  const u = `/cidades/${c.slug}`;
  urls.push(u);
  const cBody = `
    <p style="margin-top:16px;"><a href="/">← Voltar para a Capa M1</a></p>
    <div class="section-head"><h2>${esc(c.name)} (${esc(c.dist)})</h2></div>
    <p>${esc(c.desc)}</p>
    <div class="maps-grid">${renderServiceGrid(c.raw)}</div>
  `;
  fs.writeFileSync(path.join(outDir, 'cidades', `${c.slug}.html`), layout(`${c.name} | M1 ${SITE.name}`, c.desc, u, cBody));
}

for (const a of articles) {
  const u = `/${a.slug}`;
  urls.push(u);
  const newsSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: a.title,
    description: a.description,
    image: [a.image],
    datePublished: a.publishedAt,
    dateModified: a.publishedAt,
    author: { '@type': 'Organization', name: a.source },
    publisher: { '@type': 'Organization', name: SITE.name },
  };
  const aBody = `
    <p style="margin-top:16px;"><a href="/">← Capa M1</a> / <a href="/editorias/${a.categorySlug}">${esc(a.category)}</a></p>
    <article style="max-width:820px;margin:16px 0;">
      <span class="ed-tag">${esc(a.category)}</span>
      <h1 style="margin:6px 0 10px;font-size:clamp(1.5rem,3vw,2.2rem);line-height:1.18;">${esc(a.title)}</h1>
      <p style="color:var(--muted);font-size:1.05rem;">${esc(a.description)}</p>
      <p style="font-size:.85rem;color:var(--muted);border-bottom:1px solid var(--border);padding-bottom:10px;">Por <strong>${esc(a.source)}</strong> · ${esc(a.publishedAt)}</p>
      <img src="${esc(a.image)}" alt="${esc(a.title)}" style="width:100%;max-height:420px;object-fit:cover;border-radius:6px;margin:12px 0;">
      <div style="font-size:1.04rem;line-height:1.75;">${a.html}</div>
    </article>
  `;
  fs.writeFileSync(path.join(outDir, `${a.slug}.html`), layout(`${a.title} | M1 ${SITE.name}`, a.description, u, aBody, `<script type="application/ld+json">${JSON.stringify(newsSchema)}</script>`));
}

const staticPages = [
  { slug: 'cadastrar', title: 'Anuncie / Cadastrar Negócio', body: `<h1>Anuncie no M1 Portal Mozarlândia Goiás</h1><p>Envie dados do seu comércio, pousada ou serviço MEI para <strong>${esc(SITE.email)}</strong>.</p>` },
  { slug: 'sobre', title: 'Sobre o M1', body: `<h1>Sobre o M1 — Portal Mozarlândia Goiás</h1><p>Veículo regional digital focado em Mozarlândia, Goiás e notícias nacionais.</p>` },
  { slug: 'privacidade', title: 'Privacidade', body: `<h1>Política de Privacidade</h1><p>Utilizamos Google Analytics 4 em conformidade com a LGPD.</p>` },
  { slug: 'termos', title: 'Termos de Uso', body: `<h1>Termos de Uso</h1><p>Links para Google Maps e parceiros são exibidos com transparência.</p>` },
  { slug: 'contato', title: 'Contato', body: `<h1>Contato</h1><p>Redação e comercial: <strong>${esc(SITE.email)}</strong></p>` },
];
for (const sp of staticPages) {
  fs.writeFileSync(path.join(outDir, `${sp.slug}.html`), layout(`${sp.title} | M1 ${SITE.name}`, sp.title, `/${sp.slug}`, `<article style="max-width:760px;margin:24px 0;">${sp.body}</article>`));
}

fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(SITE.url)}${u}</loc><lastmod>${SITE.updatedAt}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(outDir, `${SITE.indexNowKey}.txt`), `${SITE.indexNowKey}\n`);
fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${SITE.adsenseId.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>M1 — ${esc(SITE.name)}</title><link>${esc(SITE.url)}/</link><description>${esc(SITE.slogan)}</description><language>pt-br</language></channel></rss>\n`);

console.log(`M1 Portal Mozarlandia Goias generated (${urls.length} URLs)!`);
