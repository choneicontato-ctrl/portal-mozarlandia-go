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
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isValidRealPhoto(url = '') {
  const u = String(url || '').trim();
  if (!/^https?:\/\//i.test(u) || /\.svg(\?|$)/i.test(u)) return false;
  if (/images\.unsplash\.com|logo[-_]|cropped-Logo|1x1|ebc\.(?:png|gif)|\/CAPA(?:-\d+)?\.png|Banner-Site/i.test(u)) return false;
  return true;
}

function classify(title = '', defaultCat = 'Goiás', source = '') {
  const t = title.toLowerCase();
  if (/mozarl[aâ]ndia|araguapaz|nova crix[aá]s|aruan[aã]/i.test(t)) return 'Mozarlândia';
  if (/polícia|pcgo|pmgo|ssp-go/i.test(source) || /\b(pcgo|pmgo|cbmgo|pol[ií]cia|opera[çc][aã]o|preso|prende|mandado|tr[aá]fico|homic[ií]dio|acidente|crime|tjgo|justi[çc]a)\b/i.test(t)) return 'Segurança';
  if (/globo rural/i.test(source) || /\b(agro|safra|pecu[áa]ria|gado|bovino|soja|milho|rural|hidroponia|fazenda|agricultura|frigor[ií]fico)\b/i.test(t)) return 'Agro';
  if (/\b(futebol|brasileir[aã]o|s[ée]rie a|vila nova|goi[áa]s ec|atl[ée]tico-go|libertadores|copa|surfe|wsl|palmeiras|flamengo|santos|cbf)\b/i.test(t)) return 'Esportes';
  if (/\b(sa[úu]de|hospital|vacina|dengue|covid|srag|m[ée]dicos|sus\b|ubs\b|fiocruz|mpox)\b/i.test(t)) return 'Saúde';
  if (/\b(d[óo]lar|ibovespa|economia|infla[çc][aã]o|sal[áa]rio|d[ií]vida|arrecada[çc][aã]o|super[áa]vit|juros|selic|nota fiscal)\b/i.test(t)) return 'Economia';
  if (/\b(tecnologia|nvidia|data center|redata|chips?|internet|digital|ia\b)\b/i.test(t)) return 'Tecnologia';
  if (/\b(lula|bolsonaro|alckmin|stf\b|congresso|senado|ministro|governador|prefeito|vereadores|pt\b|psol\b)\b/i.test(t)) return 'Política';
  return defaultCat;
}

async function fetchWithTimeout(url, ms = 4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; M1LiveEdge/1.0)' },
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function onRequestGet() {
  const wpEndpoints = [
    { source: 'Polícia Civil-GO', cat: 'Segurança', url: 'https://goias.gov.br/policiacivil/wp-json/wp/v2/posts?per_page=3&_embed' },
    { source: 'Governo de Goiás', cat: 'Goiás', url: 'https://goias.gov.br/wp-json/wp/v2/posts?per_page=3&_embed' },
    { source: 'Diário de Goiás', cat: 'Goiás', url: 'https://diariodegoias.com.br/wp-json/wp/v2/posts?per_page=4&_embed' },
    { source: 'CNN Brasil', cat: 'Brasil', url: 'https://www.cnnbrasil.com.br/wp-json/wp/v2/posts?per_page=4&_embed' },
  ];

  const rssEndpoints = [
    { source: 'G1 Goiás', cat: 'Goiás', url: 'https://g1.globo.com/rss/g1/go/goias/' },
    { source: 'Globo Rural', cat: 'Agro', url: 'https://g1.globo.com/rss/g1/economia/agronegocios' },
  ];

  const items = [];

  await Promise.allSettled([
    ...wpEndpoints.map(async (ep) => {
      const r = await fetchWithTimeout(ep.url);
      if (!r.ok) return;
      const arr = await r.json();
      for (const p of (arr || []).slice(0, 3)) {
        const title = cleanText(p?.title?.rendered || '');
        const link = String(p?.link || '').trim();
        const fm = p?._embedded?.['wp:featuredmedia']?.[0];
        const image = fm?.media_details?.sizes?.medium_large?.source_url || fm?.source_url || '';
        if (!title || !link || !isValidRealPhoto(image)) continue;
        if (/^(?:extrato do termo|edital|\d+ª convocação)/i.test(title)) continue;
        const iso = p.date_gmt ? `${p.date_gmt.replace('Z', '')}Z` : new Date().toISOString();
        items.push({
          title,
          description: cleanText(p?.excerpt?.rendered || '').slice(0, 190),
          category: classify(title, ep.cat, ep.source),
          source: ep.source,
          sourceUrl: link,
          image,
          publishedIso: iso,
        });
      }
    }),
    ...rssEndpoints.map(async (ep) => {
      const r = await fetchWithTimeout(ep.url);
      if (!r.ok) return;
      const xml = await r.text();
      const blocks = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 4);
      for (const m of blocks) {
        const b = decodeEntities(m[1]);
        const title = cleanText((b.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
        const link = cleanText((b.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '');
        const pub = cleanText((b.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '');
        const imgMatch = b.match(/<media:content[^>]+url=["'](https?:\/\/[^"']+)["']/i) || b.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
        const image = imgMatch ? imgMatch[1].trim() : '';
        if (!title || !link || !isValidRealPhoto(image)) continue;
        const d = pub ? new Date(pub) : new Date();
        items.push({
          title,
          description: cleanText((b.match(/<atom:subtitle>([\s\S]*?)<\/atom:subtitle>/i) || [])[1] || '').slice(0, 190),
          category: classify(title, ep.cat, ep.source),
          source: ep.source,
          sourceUrl: link,
          image,
          publishedIso: Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString(),
        });
      }
    }),
  ]);

  items.sort((a, b) => new Date(b.publishedIso).getTime() - new Date(a.publishedIso).getTime());

  // Deduplicate by title
  const seen = new Set();
  const unique = [];
  for (const it of items) {
    const key = it.title.toLowerCase().slice(0, 55);
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(it);
    }
  }

  return new Response(
    JSON.stringify({
      updatedAt: new Date().toISOString(),
      count: unique.length,
      items: unique.slice(0, 16),
    }),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
}
