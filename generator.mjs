import fs from 'node:fs';
import path from 'node:path';

const SITE = {
  name: 'Portal Mozarlândia Goiás',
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

const CITIES = [
  { slug: 'mozarlandia', name: 'Mozarlândia - GO', raw: 'Mozarlândia', dist: 'Sede (0 km)', badge: 'DESTAQUE PRINCIPAL', desc: 'Portal oficial de serviços, comércio, agropecuária, pesca e localização via Google Maps em Mozarlândia.' },
  { slug: 'araguapaz', name: 'Araguapaz - GO', raw: 'Araguapaz', dist: '38,4 km de Mozarlândia', badge: 'Região 300 km', desc: 'Serviços locais, saúde, agropecuária, comércio e rotas para pesca no Vale do Araguaia.' },
  { slug: 'aruana', name: 'Aruanã - GO', raw: 'Aruanã', dist: '55,9 km de Mozarlândia', badge: 'Polo de Pesca', desc: 'Capital da pesca esportiva no Rio Araguaia: pousadas, hotéis, ranchos, serviços e mapas.' },
  { slug: 'nova-crixas', name: 'Nova Crixás - GO', raw: 'Nova Crixás', dist: '77,7 km de Mozarlândia', badge: 'Região 300 km', desc: 'Comércio rural, pecuária, serviços públicos e acesso aos rios da região.' },
  { slug: 'ceres', name: 'Ceres - GO', raw: 'Ceres', dist: '122 km de Mozarlândia', badge: 'Polo Regional', desc: 'Hospitais, clínicas, educação, comércio e serviços no Vale do São Patrício.' },
  { slug: 'goias', name: 'Goiás - GO (Goiás Velho)', raw: 'Goiás', dist: '140 km de Mozarlândia', badge: 'Patrimônio & Serviços', desc: 'Turismo histórico, órgãos públicos, comércio local e serviços essenciais.' },
  { slug: 'sao-miguel-do-araguaia', name: 'São Miguel do Araguaia - GO', raw: 'São Miguel do Araguaia', dist: '170 km de Mozarlândia', badge: 'Polo Agro & Pesca', desc: 'Pecuária, agronegócio, turismo pesqueiro em Luiz Alves e serviços locais.' },
  { slug: 'goiania', name: 'Goiânia - GO (Capital)', raw: 'Goiânia', dist: '257 km de Mozarlândia (~300 km)', badge: 'Capital', desc: 'Serviços da capital, hospitais de referência, compras e ponto de partida para o Araguaia.' },
];

const SERVICE_CATS = [
  { icon: '🚨', name: 'Emergência 24h', query: 'Policia Militar Delegacia Bombeiros SAMU', items: 'PM 190, SAMU 192, Bombeiros 193 e Delegacia' },
  { icon: '🏥', name: 'Hospitais e Postos de Saúde', query: 'Hospital Posto de Saude UBS', items: 'Hospitais, UBS, prontos-socorros e clínicas' },
  { icon: '💊', name: 'Farmácias e Drogarias', query: 'Farmacia Drogaria', items: 'Farmácias 24h, drogarias e manipulação' },
  { icon: '🏨', name: 'Hotéis, Pousadas e Motéis', query: 'Hotel Pousada Motel', items: 'Hotéis, pousadas para pesca e motéis' },
  { icon: '🛒', name: 'Supermercados e Alimentação', query: 'Supermercado Acougue Padaria Restaurante', items: 'Supermercados, açougues, padarias e restaurantes' },
  { icon: '🔥', name: 'Distribuidoras de Gás e Água', query: 'Distribuidora de Gas Agua', items: 'Gás de cozinha (GLP) e água mineral' },
  { icon: '📮', name: 'Correios e Encomendas', query: 'Correios Agencia', items: 'Agências dos Correios e postagens' },
  { icon: '🏦', name: 'Bancos e Lotéricas', query: 'Banco Loterica Caixa Banco do Brasil', items: 'Agências bancárias, caixas eletrônicos e lotéricas' },
  { icon: '🏛️', name: 'Órgãos Públicos e Cartórios', query: 'Prefeitura Forum Cartorio Vapt Vupt', items: 'Prefeitura, Fórum, Cartórios e atendimento público' },
  { icon: '🚜', name: 'Agropecuária e Campo', query: 'Agropecuaria Casa do Fazendeiro Racoes', items: 'Insumos, rações, ferramentas e equipamentos rurais' },
  { icon: '🐾', name: 'Pet Shop e Veterinária', query: 'Pet Shop Clinica Veterinaria', items: 'Pet shops, banho e tosa e médicos veterinários' },
  { icon: '🤝', name: 'Obras Sociais e CRAS', query: 'CRAS Assistencia Social Associacao ONG', items: 'CRAS, projetos sociais, associações e apoio comunitário' },
  { icon: '⛪', name: 'Igrejas Católicas, Evangélicas e Espíritas', query: 'Igreja Catolica Igreja Evangelica Centro Espirita', items: 'Paróquias, igrejas evangélicas e centros espíritas' },
  { icon: '🌳', name: 'Lagos, Parques e Praças', query: 'Lago Parque Praca Balneario', items: 'Lagos, parques ecológicos, praças e áreas de lazer' },
  { icon: '🏪', name: 'Pequenos Negócios e MEI', query: 'Comercio Local Servicos Autonomos', items: 'Prestadores de serviço, autônomos e microempreendedores' },
  { icon: '🔧', name: 'Oficinas, Borracharias e Postos', query: 'Oficina Mecanica Borracharia Posto Combustivel', items: 'Mecânicas, borracharias e postos de combustível' },
];

const outDir = path.join(process.cwd(), 'dist');
fs.mkdirSync(path.join(outDir, 'cidades'), { recursive: true });

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const css = `:root{--color-primary:#14532d;--color-primary-dark:#052e16;--color-accent:#f59e0b;--color-ocean:#0284c7;--color-bg:#f8fafc;--color-surface:#ffffff;--color-text:#1e293b;--color-muted:#64748b;--color-border:#e2e8f0;}
*{box-sizing:border-box}body{margin:0;font-family:'Inter',system-ui,sans-serif;background:var(--color-bg);color:var(--color-text);line-height:1.6;-webkit-font-smoothing:antialiased}
.container{max-width:1140px;margin:0 auto;padding:0 20px}
.site-header{background:var(--color-primary);border-bottom:3px solid var(--color-accent);position:sticky;top:0;z-index:40}
.header-inner{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;gap:12px;flex-wrap:wrap}
.brand{font-weight:800;font-size:1.3rem;color:#fff;text-decoration:none}.brand span{color:var(--color-accent)}
.nav{display:flex;gap:16px;flex-wrap:wrap}.nav a{color:#f1f5f9;text-decoration:none;font-weight:600;font-size:.92rem}.nav a:hover{color:var(--color-accent)}
.hero{background:linear-gradient(135deg,#052e16,#14532d);color:#fff;border-radius:12px;padding:28px;margin:20px 0}
.hero h1{margin:8px 0 10px;font-size:clamp(1.5rem,3vw,2.15rem)}
.badge{display:inline-block;background:var(--color-accent);color:#052e16;font-size:.75rem;font-weight:800;padding:4px 10px;border-radius:999px}
.section-bar{background:var(--color-primary);color:var(--color-accent);font-weight:800;padding:10px 16px;border-radius:8px;margin:24px 0 14px;font-size:1.08rem}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(255px,1fr));gap:14px;margin:14px 0}
.card{background:var(--color-surface);border:1px solid var(--color-border);border-radius:10px;padding:16px;box-shadow:0 2px 6px rgba(15,23,42,.04);display:flex;flex-direction:column;justify-content:space-between}
.card h3{margin:0 0 6px;color:var(--color-primary);font-size:1.02rem}
.card p{margin:0 0 12px;color:var(--color-muted);font-size:.88rem}
.btn{display:inline-block;padding:9px 14px;border-radius:8px;text-decoration:none;font-weight:700;font-size:.86rem;color:#fff;background:var(--color-primary);text-align:center}
.btn-maps{background:#16a34a}.btn-maps:hover{background:#15803d}
.btn-pesca{background:var(--color-ocean)}.btn-pesca:hover{background:#0369a1}
.btn-accent{background:var(--color-accent);color:#052e16}
.conv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin:18px 0}
.conv-box{border-radius:12px;padding:20px;border:1px solid var(--color-border)}
.conv-agro{background:linear-gradient(135deg,#f0fdf4,#dcfce7);border-left:5px solid #15803d}
.conv-pesca{background:linear-gradient(135deg,#eff6ff,#dbeafe);border-left:5px solid #0284c7}
.site-footer{background:var(--color-primary-dark);color:#cbd5e1;margin-top:40px;padding:26px 0;font-size:.9rem}
.footer-inner{display:flex;justify-content:space-between;flex-wrap:wrap;gap:14px}
.footer-links{display:flex;gap:14px;flex-wrap:wrap}.footer-links a{color:#e2e8f0;text-decoration:none}`;

fs.writeFileSync(path.join(outDir, 'styles.css'), css);

const ga4Snippet = SITE.ga4Id.startsWith('G-') && !SITE.ga4Id.includes('PENDING')
  ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(SITE.ga4Id)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(SITE.ga4Id)}');</script>`
  : '';

const layout = (title, desc, canonicalPath, bodyHtml) => `<!DOCTYPE html>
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
  <link rel="canonical" href="${esc(SITE.url)}${canonicalPath}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  ${ga4Snippet}
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand">Portal <span>Mozarlândia</span> GO</a>
      <nav class="nav">
        <a href="/">Mozarlândia</a>
        <a href="/#regioes">Raio 300 km</a>
        <a href="/#vitrine">Agro &amp; Pesca</a>
        <a href="/cadastrar">Cadastrar MEI/Negócio</a>
        <a href="/sobre">Sobre</a>
      </nav>
    </div>
  </header>
  <main class="container">${bodyHtml}</main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div><strong>${esc(SITE.name)}</strong> — Guia de Mozarlândia e cidades no raio de 300 km.<br><small>Participamos de programas de afiliados (Shopee e Pescador Raiz) com transparência.</small></div>
      <div class="footer-links">
        <a href="/cadastrar">Cadastrar Negócio</a>
        <a href="/sobre">Sobre</a>
        <a href="/privacidade">Privacidade</a>
        <a href="/termos">Termos</a>
        <a href="/contato">Contato</a>
      </div>
    </div>
  </footer>
  <script>
    document.addEventListener('click',function(e){
      var s=e.target&&e.target.closest?e.target.closest('a[data-track-shopee]'):null;
      if(s&&typeof gtag==='function'){gtag('event','click_vitrine_shopee',{event_label:s.getAttribute('data-label')||''});}
      var p=e.target&&e.target.closest?e.target.closest('a[data-track-pesca]'):null;
      if(p&&typeof gtag==='function'){gtag('event','click_pescador_raiz',{event_label:p.getAttribute('data-label')||''});}
    });
  </script>
</body>
</html>`;

const renderServiceGrid = (cityRaw) =>
  SERVICE_CATS.map((cat) => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${cat.query} ${cityRaw} GO`)}`;
    return `<div class="card">
      <div><h3>${cat.icon} ${esc(cat.name)}</h3><p>${esc(cat.items)} em ${esc(cityRaw)}.</p></div>
      <a class="btn btn-maps" href="${mapsUrl}" target="_blank" rel="noopener">Abrir no Google Maps →</a>
    </div>`;
  }).join('');

const conversionBlocks = (slug) => `
  <div class="conv-grid" id="vitrine">
    <section class="conv-box conv-agro">
      <h2 style="margin:0 0 8px;color:#14532d;">🚜 Vitrine Shopee Agro &amp; Pesca (+150 Produtos)</h2>
      <p style="margin:0 0 12px;">Bombas solares, cerca elétrica rural, ferramentas, ordenhadeiras e equipamentos com entrega em Mozarlândia e região.</p>
      <a class="btn btn-maps" data-track-shopee="1" data-label="moz_${esc(slug)}" href="${makeShopeeUrl('portal_mozarlandia', slug)}" rel="nofollow sponsored noopener" target="_blank">Ver Vitrine na Shopee →</a>
    </section>
    <section class="conv-box conv-pesca">
      <h2 style="margin:0 0 8px;color:#0c4a6e;">🎣 Pescador Raiz — Massas, Iscas &amp; Técnicas</h2>
      <p style="margin:0 0 12px;">Vai pescar no Araguaia ou nos lagos da região? Aprenda receitas de massas e montagens para economizar em iscas e pescar mais.</p>
      <a class="btn btn-pesca" data-track-pesca="1" data-label="moz_pesca_${esc(slug)}" href="${makePescaUrl('portal_mozarlandia', slug)}" rel="nofollow sponsored noopener" target="_blank">Acessar Pescador Raiz →</a>
    </section>
  </div>
`;

const articles = fs.existsSync('articles.json') ? JSON.parse(fs.readFileSync('articles.json', 'utf8')) : [];
const urls = ['/', '/cadastrar', '/sobre', '/privacidade', '/termos', '/contato'];

const moz = CITIES[0];
const regionCities = CITIES.slice(1);

const homeBody = `
  <section class="hero">
    <span class="badge">${esc(moz.badge)} • NOROESTE GOIANO</span>
    <h1>Portal Mozarlândia Goiás — Serviços, Mapas, Agro &amp; Pesca</h1>
    <p style="color:#e2e8f0;max-width:65ch;">Encontre rapidamente no Google Maps hospitais, farmácias, hotéis, supermercados, gás, bancos, igrejas, lagos, órgãos públicos e pequenos negócios em <strong>Mozarlândia - GO</strong> e nas cidades do raio de 300 km.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
      <a class="btn btn-accent" href="#servicos-mozarlandia">Ver Serviços de Mozarlândia →</a>
      <a class="btn btn-pesca" href="#vitrine">Vitrine Agro &amp; Pesca</a>
    </div>
  </section>

  ${conversionBlocks('home')}

  <div class="section-bar" id="servicos-mozarlandia">📍 Mozarlândia - GO: Todos os Serviços no Google Maps (1º Lugar)</div>
  <div class="grid">${renderServiceGrid(moz.raw)}</div>

  <div class="section-bar" id="regioes">🧭 Regiões no Raio de 300 km de Mozarlândia (${regionCities.length} Cidades)</div>
  <div class="grid">
    ${regionCities
      .map(
        (c) => `<div class="card">
          <div>
            <small style="color:#0284c7;font-weight:700;">${esc(c.dist)}</small>
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.desc)}</p>
          </div>
          <a class="btn" href="/cidades/${c.slug}">Ver Serviços e Mapas →</a>
        </div>`
      )
      .join('')}
  </div>

  <div class="section-bar">📰 Guias Locais de Mozarlândia e Região</div>
  <div class="card">
    <ul style="margin:0;padding-left:20px;">
      ${articles.map((a) => `<li><a href="/${a.slug}">${esc(a.title)}</a> <small style="color:var(--color-muted);">(${esc(a.publishedAt)})</small></li>`).join('')}
    </ul>
  </div>
`;

fs.writeFileSync(path.join(outDir, 'index.html'), layout(`${SITE.name} — Guia Completo de Mozarlândia e Raio 300 km`, 'Serviços, emergência, saúde, agro, pesca e mapas de Mozarlândia - GO e região.', '/', homeBody));

for (const c of CITIES) {
  const u = `/cidades/${c.slug}`;
  urls.push(u);
  const cBody = `
    <p style="margin-top:16px;"><a href="/">← Voltar para o Portal Mozarlândia Goiás</a></p>
    <section class="hero">
      <span class="badge">${esc(c.dist)}</span>
      <h1>${esc(c.name)} — Serviços e Localização no Google Maps</h1>
      <p style="color:#e2e8f0;">${esc(c.desc)}</p>
    </section>
    ${conversionBlocks(c.slug)}
    <div class="section-bar">📍 Serviços em ${esc(c.raw)} (Google Maps)</div>
    <div class="grid">${renderServiceGrid(c.raw)}</div>
  `;
  fs.writeFileSync(path.join(outDir, 'cidades', `${c.slug}.html`), layout(`${c.name} | ${SITE.name}`, c.desc, u, cBody));
}

for (const a of articles) {
  const u = `/${a.slug}`;
  urls.push(u);
  fs.writeFileSync(path.join(outDir, `${a.slug}.html`), layout(`${a.title} | ${SITE.name}`, a.description, u, `<p style="margin-top:16px;"><a href="/">← Voltar</a></p><article class="card"><h1>${esc(a.title)}</h1><p><small>Atualizado em ${esc(a.publishedAt)}</small></p>${a.html}</article>${conversionBlocks(a.slug)}`));
}

const staticPages = [
  { slug: 'cadastrar', title: 'Cadastrar Pequeno Negócio ou MEI', body: `<h1>Cadastrar Negócio ou MEI em Mozarlândia e Região</h1><p>Envie o nome comercial, cidade, categoria, endereço e link do Google Maps para <strong>${esc(SITE.email)}</strong>. Cadastros passam por moderação gratuita.</p>` },
  { slug: 'sobre', title: `Sobre — ${SITE.name}`, body: `<h1>Sobre o ${esc(SITE.name)}</h1><p>Guia regional independente focado em Mozarlândia - GO e nas cidades num raio de até 300 km.</p>` },
  { slug: 'privacidade', title: 'Política de Privacidade', body: `<h1>Política de Privacidade</h1><p>Utilizamos Google Analytics 4 para métricas agregadas em conformidade com a LGPD.</p>` },
  { slug: 'termos', title: 'Termos de Uso', body: `<h1>Termos de Uso</h1><p>Os botões de localização direcionam para pesquisas oficiais no Google Maps.</p>` },
  { slug: 'contato', title: 'Contato', body: `<h1>Contato</h1><p>Dúvidas ou sugestões: <strong>${esc(SITE.email)}</strong></p>` },
];
for (const sp of staticPages) {
  fs.writeFileSync(path.join(outDir, `${sp.slug}.html`), layout(`${sp.title} | ${SITE.name}`, sp.title, `/${sp.slug}`, `<article class="card">${sp.body}</article>`));
}

fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(SITE.url)}${u}</loc><lastmod>${SITE.updatedAt}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(outDir, `${SITE.indexNowKey}.txt`), `${SITE.indexNowKey}\n`);
fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${SITE.adsenseId.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(SITE.name)}</title><link>${esc(SITE.url)}/</link><description>Guia de Mozarlândia - GO e região.</description><language>pt-br</language></channel></rss>\n`);

console.log(`Portal Mozarlandia Goias generated (${urls.length} URLs)!`);
