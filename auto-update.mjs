import fs from 'node:fs';

const file = 'articles.json';

// Pure helper functions
function decodeEntities(str = '') {
  return String(str)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&#8211;|&ndash;/gi, '–')
    .replace(/&#8212;|&mdash;/gi, '—')
    .replace(/&#8220;|&#8221;/gi, '"')
    .replace(/&#8216;|&#8217;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&amp;/gi, '&');
}

function cleanText(raw = '') {
  return decodeEntities(raw)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const makeSlug = (s = '') =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 84);

function isValidRealPhoto(url = '') {
  const u = String(url || '').trim();
  if (!/^https?:\/\//i.test(u)) return false;
  if (/\.svg(\?|$)/i.test(u)) return false;
  // Reject generic stock / logos / 1x1 pixels / administrative blank "CAPA.png" banners
  if (
    /images\.unsplash\.com|mozarlandia-capa|logo[-_]|cropped-Logo|1x1|ebc\.(?:png|gif)|pixel|avatar|favicon|googleusercontent\.com\/J6_coFbogxhRI9iM864NL|\/CAPA(?:-\d+)?\.png|Banner-Site/i.test(
      u
    )
  ) {
    return false;
  }
  return true;
}

function isBureaucraticNoise(title = '') {
  return /^(?:extrato do termo|edital n[º°]|edital complementar|edital de convoca|\d+ª convocação|portaria n[º°]|decreto n[º°]|aviso de licitação)/i.test(
    title.trim()
  );
}

// Accurate multi-signal category classifier
export function classifyCategory(title = '', summary = '', defaultCategory = 'Goiás', termsText = '', sourceName = '') {
  const text = `${title} ${summary} ${termsText}`.toLowerCase();
  const titleLow = title.toLowerCase();

  // 1. Mozarlândia & immediate Araguaia micro-region always get local highlight
  if (/mozarl[aâ]ndia|araguapaz|nova crix[aá]s|aruan[aã]/i.test(text)) {
    return 'Mozarlândia';
  }
  // 2. Police, Justice (TJGO) & Public Security
  if (
    /polícia|pcgo|pmgo|cbmgo|ssp-go/i.test(sourceName) ||
    /\b(pcgo|pmgo|cbmgo|pol[ií]cia civil|pol[ií]cia militar|pol[ií]cia federal|bombeiros|opera[çc][aã]o|preso|prende|mandado|tr[aá]fico|homic[ií]dio|assassinad|mortos? em a[çc][aã]o|acidente entre|criminos|delegacia|assalto|furto|roubo|armas? de fogo|tjgo|justi[çc]a condena)\b/i.test(
      titleLow
    )
  ) {
    return 'Segurança';
  }
  // 3. Agro & Rural
  if (
    /globo rural/i.test(sourceName) ||
    /\b(agro|agroneg[óo]cio|safra|pecu[áa]ria|gado|bovino|soja|milho|rural|produtores rurais|hidroponia|hortali[çc]as|fazenda|colheita|agricultura|emater|irrigac|frigor[ií]fico|lavoura)\b/i.test(
      titleLow
    )
  ) {
    return 'Agro';
  }
  // 4. Sports
  if (
    /\b(futebol|campeonato|brasileir[aã]o|s[ée]rie a|s[ée]rie b|vila nova|goi[áa]s ec|atl[ée]tico-go|goian[aã]o|libertadores|copa do mundo|medalha de ouro|surfe|wsl|palmeiras|flamengo|santos|corinthians|cbf|doping|esqui|atleta)\b/i.test(
      titleLow
    ) ||
    /\b(esportes?|futebol)\b/i.test(termsText)
  ) {
    return 'Esportes';
  }
  // 5. Health
  if (
    /\b(sa[úu]de|hospital|vacina|dengue|covid|srag|mais m[ée]dicos|sus\b|ubs\b|doen[çc]a|fiocruz|mpox|v[ií]rus|interna[çc][aã]o|cirurgia|medicamento)\b/i.test(
      titleLow
    )
  ) {
    return 'Saúde';
  }
  // 6. Economy
  if (
    /\b(d[óo]lar|ibovespa|economia|infla[çc][aã]o|sal[áa]rio m[ií]nimo|d[ií]vida p[úu]blica|arrecada[çc][aã]o|balan[çc]a comercial|super[áa]vit|d[ée]ficit|juros|selic|nota fiscal|mercado financeiro|pib|exporta[çc][õo]es|brb\b|banco central)\b/i.test(
      titleLow
    )
  ) {
    return 'Economia';
  }
  // 7. Technology
  if (
    /tecnologia/i.test(sourceName) ||
    /\b(tecnologia|intelig[êe]ncia artificial|nvidia|data centers?|redata|chips?|cibern[ée]tic|internet|celular|smartphone|startup|software|rastreadores)\b/i.test(
      titleLow
    )
  ) {
    return 'Tecnologia';
  }
  // 8. Goiás State / Municipal news
  if (
    /\b(goi[áa]s|goi[âa]nia|aparecida de goi[âa]nia|an[áa]polis|rio verde|senador canedo|ceres|s[ãa]o miguel do araguaia|goiano|goiana)\b/i.test(
      text
    ) &&
    defaultCategory === 'Goiás'
  ) {
    return 'Goiás';
  }
  // 9. Politics
  if (
    /\b(lula|bolsonaro|alckmin|stf\b|supremo|congresso|senado|c[âa]mara|ministro|presidente|governador|prefeito|vereadores|filia[çc][aã]o|partido|\bpt\b|\bpsol\b|\bpl\b|elei[çc][õo]es)\b/i.test(
      titleLow
    )
  ) {
    return 'Política';
  }

  return defaultCategory;
}

// 1. WordPress REST API (_embed) sources — 100% real featured photos & structured timestamps
const WP_API_SOURCES = [
  {
    source: 'Polícia Civil de Goiás (PC-GO)',
    defaultCategory: 'Segurança',
    url: 'https://goias.gov.br/policiacivil/wp-json/wp/v2/posts?per_page=6&_embed',
    maxAgeHours: 96,
    maxPerRun: 4,
  },
  {
    source: 'Polícia Civil-GO (Mozarlândia & Região)',
    defaultCategory: 'Mozarlândia',
    url: 'https://goias.gov.br/policiacivil/wp-json/wp/v2/posts?search=Mozarlandia&per_page=3&_embed',
    maxAgeHours: 24 * 45,
    maxPerRun: 2,
  },
  {
    source: 'Polícia Militar de Goiás (PM-GO)',
    defaultCategory: 'Segurança',
    url: 'https://goias.gov.br/policiamilitar/wp-json/wp/v2/posts?per_page=5&_embed',
    maxAgeHours: 96,
    maxPerRun: 2,
  },
  {
    source: 'SSP-GO / Segurança Pública',
    defaultCategory: 'Segurança',
    url: 'https://goias.gov.br/seguranca/wp-json/wp/v2/posts?per_page=5&_embed',
    maxAgeHours: 96,
    maxPerRun: 3,
  },
  {
    source: 'Agência Goiás de Notícias (Governo-GO)',
    defaultCategory: 'Goiás',
    url: 'https://goias.gov.br/wp-json/wp/v2/posts?per_page=6&_embed',
    maxAgeHours: 96,
    maxPerRun: 4,
  },
  {
    source: 'Governo de Goiás (Mozarlândia)',
    defaultCategory: 'Mozarlândia',
    url: 'https://goias.gov.br/wp-json/wp/v2/posts?search=Mozarlandia&per_page=3&_embed',
    maxAgeHours: 24 * 180,
    maxPerRun: 2,
  },
  {
    source: 'Prefeitura de Mozarlândia',
    defaultCategory: 'Mozarlândia',
    url: 'https://mozarlandia.go.gov.br/wp-json/wp/v2/posts?per_page=5&_embed',
    maxAgeHours: 24 * 90,
    maxPerRun: 2,
  },
  {
    source: 'Diário de Goiás',
    defaultCategory: 'Goiás',
    url: 'https://diariodegoias.com.br/wp-json/wp/v2/posts?per_page=8&_embed',
    maxAgeHours: 48,
    maxPerRun: 5,
  },
  {
    source: 'Diário de Goiás / TJ-GO',
    defaultCategory: 'Segurança',
    url: 'https://diariodegoias.com.br/wp-json/wp/v2/posts?search=TJGO&per_page=4&_embed',
    maxAgeHours: 24 * 14,
    maxPerRun: 2,
  },
  {
    source: 'CNN Brasil',
    defaultCategory: 'Brasil',
    url: 'https://www.cnnbrasil.com.br/wp-json/wp/v2/posts?per_page=8&_embed',
    maxAgeHours: 36,
    maxPerRun: 5,
  },
];

// 2. Direct Publisher XML RSS Feeds that embed original real photos
const RSS_FEEDS = [
  {
    source: 'G1 Goiás',
    defaultCategory: 'Goiás',
    url: 'https://g1.globo.com/rss/g1/go/goias/',
    maxAgeHours: 48,
    maxPerRun: 6,
  },
  {
    source: 'Globo Rural / Agro',
    defaultCategory: 'Agro',
    url: 'https://g1.globo.com/rss/g1/economia/agronegocios',
    maxAgeHours: 48,
    maxPerRun: 4,
  },
  {
    source: 'G1 Tecnologia',
    defaultCategory: 'Tecnologia',
    url: 'https://g1.globo.com/rss/g1/tecnologia/',
    maxAgeHours: 48,
    maxPerRun: 3,
  },
  {
    source: 'Agência Brasil',
    defaultCategory: 'Política',
    url: 'https://agenciabrasil.ebc.com.br/rss/politica/feed.xml',
    maxAgeHours: 48,
    maxPerRun: 3,
  },
  {
    source: 'Agência Brasil',
    defaultCategory: 'Economia',
    url: 'https://agenciabrasil.ebc.com.br/rss/economia/feed.xml',
    maxAgeHours: 48,
    maxPerRun: 3,
  },
  {
    source: 'Agência Brasil',
    defaultCategory: 'Saúde',
    url: 'https://agenciabrasil.ebc.com.br/rss/saude/feed.xml',
    maxAgeHours: 48,
    maxPerRun: 3,
  },
  {
    source: 'Agência Brasil',
    defaultCategory: 'Esportes',
    url: 'https://agenciabrasil.ebc.com.br/rss/esportes/feed.xml',
    maxAgeHours: 48,
    maxPerRun: 3,
  },
];

function extractRealRssImage(block = '') {
  const decodedBlock = decodeEntities(block);
  const patterns = [
    /<imagem-destaque>\s*(https?:\/\/[^\s<"]+)\s*<\/imagem-destaque>/i,
    /<media:content[^>]+url=["'](https?:\/\/[^"']+)["']/i,
    /<media:thumbnail[^>]+url=["'](https?:\/\/[^"']+)["']/i,
    /<enclosure[^>]+url=["'](https?:\/\/[^"']+\.(?:jpg|jpeg|png|webp)[^"']*)["']/i,
    /<img[^>]+src=["'](https?:\/\/[^"']+)["']/i,
  ];
  for (const re of patterns) {
    const all = [...decodedBlock.matchAll(new RegExp(re.source, 'gi'))];
    for (const m of all) {
      const candidate = (m && m[1] ? m[1] : '').trim();
      if (isValidRealPhoto(candidate)) return candidate;
    }
  }
  return null;
}

// Start from existing articles, but PURGE any article without a verified real photo, with raw HTML entities, or stale Google News redirects without real photos
const existing = fs.existsSync(file)
  ? JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
  : [];

const nowMs = Date.now();
const articles = existing
  .filter((a) => {
    if (!a || !a.title || !a.slug || !a.sourceUrl) return false;
    if (String(a.description || '').includes('&lt;') || String(a.html || '').includes('&lt;p&gt;')) return false;
    if (!isValidRealPhoto(a.image)) return false;
    if (String(a.sourceUrl).includes('news.google.com/rss/articles/')) return false;
    if (isBureaucraticNoise(a.title)) return false;
    const ageH = (nowMs - new Date(a.publishedIso || a.publishedAt || 0).getTime()) / 3600000;
    const maxKeepH = a.category === 'Mozarlândia' ? 24 * 180 : 72;
    return ageH <= maxKeepH;
  })
  .map((a) => ({
    ...a,
    category: classifyCategory(a.title, a.description, a.category || 'Goiás', '', a.source || ''),
  }));

let added = 0;

// Fetch WP REST APIs
for (const src of WP_API_SOURCES) {
  let count = 0;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 9000);
  try {
    const res = await fetch(src.url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; M1PortalMozarlandia/3.0)' },
    });
    if (!res.ok) continue;
    const posts = await res.json();
    if (!Array.isArray(posts)) continue;

    for (const p of posts) {
      if (count >= src.maxPerRun) break;
      const rawTitle = cleanText(p?.title?.rendered || '');
      const link = String(p?.link || '').trim();
      if (!rawTitle || !link || isBureaucraticNoise(rawTitle)) continue;

      const fm = p?._embedded?.['wp:featuredmedia']?.[0];
      const imgUrl =
        fm?.media_details?.sizes?.large?.source_url ||
        fm?.media_details?.sizes?.medium_large?.source_url ||
        fm?.source_url ||
        p?.jetpack_featured_media_url ||
        '';
      if (!isValidRealPhoto(imgUrl)) continue;

      const isoStr = p.date_gmt ? `${p.date_gmt.replace('Z', '')}Z` : p.date ? new Date(p.date).toISOString() : new Date().toISOString();
      const parsedDate = new Date(isoStr);
      const isoDate = Number.isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();
      const ageHours = (nowMs - new Date(isoDate).getTime()) / 3600000;
      if (ageHours > src.maxAgeHours) continue;

      const slug = makeSlug(rawTitle);
      if (!slug || articles.some((a) => a.slug === slug || a.sourceUrl === link)) continue;

      const excerptText = cleanText(p?.excerpt?.rendered || '');
      const fullText = cleanText(p?.content?.rendered || '');
      const summaryBase = excerptText || fullText || rawTitle;
      const shortDesc = summaryBase.length > 210 ? `${summaryBase.slice(0, 207).trim()}...` : summaryBase;
      const bodyParagraphs = (fullText || summaryBase)
        .slice(0, 1800)
        .split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/)
        .reduce((acc, sent, idx) => {
          const group = Math.floor(idx / 3);
          acc[group] = (acc[group] ? `${acc[group]} ` : '') + sent;
          return acc;
        }, [])
        .slice(0, 5)
        .map((para) => `<p>${para}</p>`)
        .join('');

      const termsText = (p?._embedded?.['wp:term'] || [])
        .flat()
        .map((t) => t?.name || '')
        .join(' ');
      const category = classifyCategory(rawTitle, shortDesc, src.defaultCategory, termsText, src.source);

      articles.push({
        topic: rawTitle,
        slug,
        title: rawTitle,
        description: shortDesc,
        category,
        source: src.source,
        sourceUrl: link,
        image: imgUrl,
        publishedIso: isoDate,
        publishedAt: isoDate.split('T')[0],
        html: `${bodyParagraphs}<p class="source-credit-box"><strong>📌 Créditos e Fonte Oficial:</strong> Informações e imagem reproduzidas com crédito editorial a <a href="${link}" target="_blank" rel="noopener nofollow"><strong>${src.source}</strong> — clique aqui para ler a publicação original completa →</a></p>`,
      });
      count++;
      added++;
      console.log(`Imported WP-API [${category} | ${src.source}]: ${slug}`);
    }
  } catch (err) {
    console.warn(`WP-API warning [${src.source}]:`, err?.message || err);
  } finally {
    clearTimeout(timer);
  }
}

// Fetch XML RSS Feeds
for (const feed of RSS_FEEDS) {
  let count = 0;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 9000);
  try {
    const res = await fetch(feed.url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; M1PortalMozarlandia/3.0)' },
    });
    if (!res.ok) continue;
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 10);

    for (const m of items) {
      if (count >= feed.maxPerRun) break;
      const block = m[1];
      const rawTitle = cleanText((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
      const link = cleanText((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '');
      const subtitle = cleanText((block.match(/<atom:subtitle>([\s\S]*?)<\/atom:subtitle>/i) || [])[1] || '');
      const rawDesc = cleanText((block.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || '');
      const pubDateRaw = cleanText((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
      const rssCat = cleanText((block.match(/<category>([\s\S]*?)<\/category>/i) || [])[1] || '');

      if (!rawTitle || !link || isBureaucraticNoise(rawTitle)) continue;

      // STRICT RULE: Only import if the article provides its OWN REAL PHOTOGRAPH
      const realImage = extractRealRssImage(block);
      if (!realImage) continue;

      const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date();
      const isoDate = Number.isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();
      const ageHours = (nowMs - new Date(isoDate).getTime()) / 3600000;
      if (ageHours > feed.maxAgeHours) continue;

      const slug = makeSlug(rawTitle);
      if (!slug || articles.some((a) => a.slug === slug || a.sourceUrl === link)) continue;

      const cleanSummary = subtitle || rawDesc || rawTitle;
      const shortDesc = cleanSummary.length > 210 ? `${cleanSummary.slice(0, 207).trim()}...` : cleanSummary;
      const bodyText = rawDesc && rawDesc.length > shortDesc.length ? rawDesc.slice(0, 1600) : cleanSummary;
      const category = classifyCategory(rawTitle, shortDesc, feed.defaultCategory, rssCat, feed.source);

      articles.push({
        topic: rawTitle,
        slug,
        title: rawTitle,
        description: shortDesc,
        category,
        source: feed.source,
        sourceUrl: link,
        image: realImage,
        publishedIso: isoDate,
        publishedAt: isoDate.split('T')[0],
        html: `<p>${bodyText}</p><p class="source-credit-box"><strong>📌 Créditos e Fonte Oficial:</strong> Informações e imagem reproduzidas com crédito editorial a <a href="${link}" target="_blank" rel="noopener nofollow"><strong>${feed.source}</strong> — clique aqui para ler a matéria original completa →</a></p>`,
      });
      count++;
      added++;
      console.log(`Imported RSS [${category} | ${feed.source}]: ${slug}`);
    }
  } catch (err) {
    console.warn(`RSS warning [${feed.source}]:`, err?.message || err);
  } finally {
    clearTimeout(timer);
  }
}

// Sort strictly newest-first (real-time order)
articles.sort((a, b) => {
  const ta = new Date(a.publishedIso || a.publishedAt || 0).getTime();
  const tb = new Date(b.publishedIso || b.publishedAt || 0).getTime();
  return tb - ta;
});

fs.writeFileSync(file, JSON.stringify(articles.slice(0, 120), null, 2));
console.log(`Real-time sync complete. Added ${added} items (total verified real-photo items: ${Math.min(articles.length, 120)}).`);
