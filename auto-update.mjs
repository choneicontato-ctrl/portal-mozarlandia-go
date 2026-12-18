import fs from 'fs';

const file = 'articles.json';
const articles = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
const today = new Date().toISOString().split('T')[0];

const RSS_FEEDS = [
  { source: 'Agência Brasil (EBC)', category: 'Brasil', url: 'https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml' },
  { source: 'G1 Goiás', category: 'Goiás', url: 'https://g1.globo.com/rss/g1/goias/' },
  { source: 'Agência Brasil — Economia', category: 'Economia', url: 'https://agenciabrasil.ebc.com.br/rss/economia/feed.xml' },
  { source: 'Agência Brasil — Política', category: 'Política', url: 'https://agenciabrasil.ebc.com.br/rss/politica/feed.xml' },
];

const stripHtml = (s = '') =>
  String(s)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const makeSlug = (s = '') =>
  String(s)
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);

let added = 0;

for (const feed of RSS_FEEDS) {
  if (added >= 3) break;
  try {
    const res = await fetch(feed.url, { headers: { 'User-Agent': 'M1-Portal-Mozarlandia-RSS/1.0' } });
    if (!res.ok) continue;
    const xml = await res.text();
    const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 4);

    for (const m of items) {
      if (added >= 3) break;
      const block = m[1];
      const title = stripHtml((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
      const link = stripHtml((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '');
      const desc = stripHtml((block.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || '');
      if (!title || !link) continue;

      const slug = makeSlug(title);
      if (!slug || articles.some((a) => a.slug === slug || a.sourceUrl === link)) continue;

      articles.unshift({
        topic: title,
        slug,
        title,
        description: desc ? desc.slice(0, 220) : `${title} — ${feed.source}`,
        category: feed.category,
        source: feed.source,
        sourceUrl: link,
        html: `<p>${desc || title}</p><p><strong>Fonte oficial:</strong> <a href="${link}" target="_blank" rel="noopener nofollow">${feed.source} — ler matéria completa na fonte →</a></p>`,
        publishedAt: today,
      });
      added++;
      console.log(`Imported real RSS news [${feed.source}]: ${slug}`);
    }
  } catch (err) {
    console.warn(`RSS warning [${feed.url}]:`, err?.message || err);
  }
}

if (added > 0) {
  fs.writeFileSync(file, JSON.stringify(articles.slice(0, 120), null, 2));
  console.log(`Saved ${added} new real RSS news items.`);
} else {
  console.log('No new RSS items found in this cycle.');
}
