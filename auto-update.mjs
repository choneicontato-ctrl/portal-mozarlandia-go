import fs from 'fs';

const file = 'articles.json';
const existing = fs.existsSync(file)
  ? JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
  : [];

// Remove any legacy entries that had raw encoded HTML (&lt;p&gt;) or missing real category variety
const articles = existing.filter(
  (a) =>
    a &&
    !String(a.description || '').includes('&lt;') &&
    !String(a.html || '').includes('&lt;p&gt;')
);

const RSS_FEEDS = [
  {
    source: 'Notícias de Mozarlândia',
    category: 'Mozarlândia',
    url: 'https://news.google.com/rss/search?q=%22Mozarl%C3%A2ndia%22+Goi%C3%A1s&hl=pt-BR&gl=BR&ceid=BR:pt-419',
    maxPerRun: 3,
  },
  {
    source: 'Vale do Araguaia & Região',
    category: 'Mozarlândia',
    url: 'https://news.google.com/rss/search?q=Aruan%C3%A3+OR+%22Nova+Crix%C3%A1s%22+OR+Araguapaz+Goi%C3%A1s&hl=pt-BR&gl=BR&ceid=BR:pt-419',
    maxPerRun: 2,
  },
  {
    source: 'G1 Goiás',
    category: 'Goiás',
    url: 'https://g1.globo.com/rss/g1/go/goias/',
    maxPerRun: 3,
  },
  {
    source: 'Globo Rural / Agro',
    category: 'Agro',
    url: 'https://g1.globo.com/rss/g1/economia/agronegocios',
    maxPerRun: 2,
  },
  {
    source: 'Agência Brasil',
    category: 'Política',
    url: 'https://agenciabrasil.ebc.com.br/rss/politica/feed.xml',
    maxPerRun: 2,
  },
  {
    source: 'Agência Brasil',
    category: 'Esportes',
    url: 'https://agenciabrasil.ebc.com.br/rss/esportes/feed.xml',
    maxPerRun: 2,
  },
  {
    source: 'Agência Brasil',
    category: 'Saúde',
    url: 'https://agenciabrasil.ebc.com.br/rss/saude/feed.xml',
    maxPerRun: 2,
  },
  {
    source: 'G1 Tecnologia',
    category: 'Tecnologia',
    url: 'https://g1.globo.com/rss/g1/tecnologia/',
    maxPerRun: 2,
  },
  {
    source: 'Agência Brasil',
    category: 'Economia',
    url: 'https://agenciabrasil.ebc.com.br/rss/economia/feed.xml',
    maxPerRun: 2,
  },
];

const FALLBACK_POOLS = {
  Mozarlândia: [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=82',
    'https://images.unsplash.com/photo-1595880500386-4b338230242f?w=900&q=82',
    'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900&q=82',
  ],
  Goiás: [
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=82',
    'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900&q=82',
  ],
  Agro: [
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&q=82',
    'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900&q=82',
    'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=900&q=82',
  ],
  Política: [
    'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=900&q=82',
    'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=900&q=82',
  ],
  Esportes: [
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=82',
    'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=900&q=82',
  ],
  Saúde: [
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=82',
    'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=900&q=82',
  ],
  Tecnologia: [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=82',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&q=82',
  ],
  Economia: [
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=82',
    'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=82',
  ],
  Segurança: [
    'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=82',
  ],
};

function decodeEntities(str = '') {
  return String(str)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&amp;/gi, '&');
}

function cleanText(raw = '') {
  const decoded = decodeEntities(raw);
  return decoded
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractImage(block = '', category = 'Mozarlândia', indexSeed = 0) {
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
      const url = (m && m[1] ? m[1] : '').trim();
      if (
        url &&
        !/\.svg(\?|$)/i.test(url) &&
        !/logo[-_]|1x1|ebc\.(?:png|gif)|pixel|avatar|favicon|googleusercontent\.com\/J6_coFbogxhRI9iM864NL/i.test(url)
      ) {
        return url;
      }
    }
  }
  const pool = FALLBACK_POOLS[category] || FALLBACK_POOLS.Mozarlândia;
  return pool[indexSeed % pool.length];
}

const makeSlug = (s = '') =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 82);

let added = 0;
let seed = articles.length;

for (const feed of RSS_FEEDS) {
  let feedAdded = 0;
  try {
    const res = await fetch(feed.url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; M1PortalMozarlandia/2.0)' },
    });
    if (!res.ok) continue;
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 8);

    for (const m of items) {
      if (feedAdded >= feed.maxPerRun) break;
      const block = m[1];
      let rawTitle = cleanText((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
      const link = cleanText((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '');
      const subtitle = cleanText((block.match(/<atom:subtitle>([\s\S]*?)<\/atom:subtitle>/i) || [])[1] || '');
      const rawDesc = cleanText((block.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || '');
      const itemSource = cleanText((block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || '') || feed.source;
      const pubDateRaw = cleanText((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');

      if (!rawTitle || !link) continue;

      // Clean trailing " - Fonte" from Google News titles
      if (itemSource && rawTitle.endsWith(` - ${itemSource}`)) {
        rawTitle = rawTitle.slice(0, -(` - ${itemSource}`).length).trim();
      }

      const slug = makeSlug(rawTitle);
      if (!slug || articles.some((a) => a.slug === slug || a.sourceUrl === link)) continue;

      const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date();
      const isoDate = Number.isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();
      const dayStr = isoDate.split('T')[0];

      let cleanSummary = subtitle || rawDesc;
      if (
        !cleanSummary ||
        cleanSummary.toLowerCase() === rawTitle.toLowerCase() ||
        cleanSummary.toLowerCase().startsWith(rawTitle.toLowerCase().slice(0, 35))
      ) {
        cleanSummary = `Acompanhe as informações atualizadas sobre ${rawTitle}, com cobertura regional e apuração completa na fonte (${itemSource}).`;
      }
      const shortDesc = cleanSummary.length > 210 ? `${cleanSummary.slice(0, 207).trim()}...` : cleanSummary;
      const bodyText = rawDesc && rawDesc.length > shortDesc.length ? rawDesc.slice(0, 1400) : cleanSummary;
      const image = extractImage(block, feed.category, seed++);

      let category = feed.category;
      if (/pol[ií]cia|operação|segurança|crime|pf\b|pm\b/i.test(rawTitle) && category === 'Goiás') {
        category = 'Segurança';
      }

      articles.unshift({
        topic: rawTitle,
        slug,
        title: rawTitle,
        description: shortDesc,
        category,
        source: itemSource,
        sourceUrl: link,
        image,
        publishedIso: isoDate,
        publishedAt: dayStr,
        html: `<p>${bodyText}</p><p><strong>Fonte oficial verificada:</strong> <a href="${link}" target="_blank" rel="noopener nofollow">${itemSource} — ler matéria original completa →</a></p>`,
      });
      feedAdded++;
      added++;
      console.log(`Imported [${category} | ${itemSource}]: ${slug}`);
    }
  } catch (err) {
    console.warn(`RSS warning [${feed.url}]:`, err?.message || err);
  }
}

// Sort newest first while keeping Mozarlândia news prioritized when recent
articles.sort((a, b) => {
  const ta = new Date(a.publishedIso || a.publishedAt || '2026-01-01').getTime();
  const tb = new Date(b.publishedIso || b.publishedAt || '2026-01-01').getTime();
  return tb - ta;
});

fs.writeFileSync(file, JSON.stringify(articles.slice(0, 140), null, 2));
console.log(`RSS sync complete. Added ${added} items (total stored: ${Math.min(articles.length, 140)}).`);
