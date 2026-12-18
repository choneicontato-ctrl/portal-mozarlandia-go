import fs from 'fs';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.log('GEMINI_API_KEY not set; skipping article generation.');
  process.exit(0);
}

const file = 'articles.json';
const articles = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
const topics = [
  'Pesca Esportiva em Mozarlândia e Região do Araguaia: O Que Levar e Melhores Épocas',
  'Serviços Públicos e Órgãos Oficiais em Mozarlândia GO: Guia Prático para Moradores',
  'Roteiro Regional: De Mozarlândia a Aruanã (55,9 km) e Araguapaz (38,4 km)',
  'Guia de Compras Rurais em Mozarlândia: Equipamentos Agro, Cercas e Energia Solar',
  'Hospedagem, Hotéis e Pousadas em Mozarlândia, Nova Crixás e São Miguel do Araguaia',
  'Lagos, Parques, Praças e Lazer para Famílias em Mozarlândia GO'
];

const CITIES = ['Mozarlândia', 'Araguapaz', 'Aruanã', 'Nova Crixás', 'Ceres', 'Goiás', 'São Miguel do Araguaia', 'Goiânia'];
const THEMES = [
  'Saúde, Farmácias e Postos de Saúde',
  'Supermercados, Gás, Bancos e Correios',
  'Agropecuária, Pet Shop e Pequenos Negócios (MEI)',
  'Hotéis, Pousadas, Turismo e Pesca Esportiva',
  'Lagos, Parques, Praças, Igrejas e Obras Sociais'
];

const matrixTopics = CITIES.flatMap((c) => THEMES.map((t) => `${t} em ${c} (GO)`));
const scheduledTopic = [...topics, ...matrixTopics].find((t) => !articles.some((a) => a.topic === t));
const isEvergreenMode = !scheduledTopic;
const recentTitles = articles.map((a) => a.title).filter(Boolean).slice(0, 40);
const nextTopic = scheduledTopic || `Guia Local Mozarlândia e Região (${new Date().toISOString().split('T')[0]})`;

const prompt = isEvergreenMode
  ? `Escolha 1 tema novo, útil e informativo em português do Brasil (500-650 palavras) sobre Mozarlândia (GO) ou cidades vizinhas (Araguapaz, Aruanã, Nova Crixás, Ceres, Goiás, São Miguel do Araguaia): serviços locais, pesca esportiva no Araguaia, agropecuária ou turismo regional.
Evite repetir estes títulos recentes:
${recentTitles.map((t, i) => `${i + 1}. ${t}`).join('\n')}
Regras: NÃO invente nomes de empresas privadas, telefones, endereços ou preços. Retorne APENAS JSON válido com: "title", "slug", "description", "html" (apenas <h2>, <p>, <ul>, <li>).`
  : `Escreva um guia informativo original e útil em português do Brasil (500-650 palavras) sobre: "${nextTopic}".
Regras: NÃO invente nomes de empresas privadas, telefones, endereços ou preços. Retorne APENAS JSON válido com: "title", "slug", "description", "html" (apenas <h2>, <p>, <ul>, <li>).`;

const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

async function fetchGeminiWithRetry(url, options, maxRetries = 4) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Gemini API attempt ${attempt + 1}/${maxRetries + 1}...`);
      const res = await fetch(url, options);
      if (res.ok) return res;
      const errorBody = await res.text();
      if (!RETRYABLE_STATUSES.has(res.status)) process.exit(0);
      console.error(`Gemini API transient error (${res.status}) on attempt ${attempt + 1}/${maxRetries + 1}:`, errorBody);
    } catch (err) {
      console.error(`Gemini API network error on attempt ${attempt + 1}/${maxRetries + 1}:`, err?.message || err);
    }
    if (attempt < maxRetries) {
      const delayMs = 5000 * (2 ** attempt);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  process.exit(0);
}

const res = await fetchGeminiWithRetry(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  }
);

const raw = (await res.json())?.candidates?.[0]?.content?.parts?.[0]?.text;
if (!raw) process.exit(0);

const parsed = JSON.parse(raw);
const slug = String(parsed.slug || nextTopic)
  .toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

if (!articles.some((a) => a.slug === slug)) {
  articles.unshift({
    topic: nextTopic,
    slug,
    title: parsed.title || nextTopic,
    description: parsed.description || nextTopic,
    html: parsed.html || '',
    publishedAt: new Date().toISOString().split('T')[0]
  });
  fs.writeFileSync(file, JSON.stringify(articles, null, 2));
  console.log('Generated new Mozarlândia guide:', slug);
}
