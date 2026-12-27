import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

const SITE_URL = 'https://schrauber-turke.de';
const TODAY = '2026-12-27';
const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const THEMEN_DIR = path.join(DIST_DIR, 'themen');
const TMP_BUNDLE = path.join(ROOT, '.tmp-explainers-seo.mjs');

function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function truncate(str = '', max = 155) {
  const clean = String(str).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).trimEnd() + '…';
}

function isPriorityTopic(topic) {
  const key = `${topic.id} ${topic.group} ${topic.engine} ${topic.title}`.toLowerCase();
  return (
    key.includes('om642') ||
    key.includes('om651') ||
    key.includes('722.9') ||
    key.includes('7g-tronic') ||
    key.includes('airmatic')
  );
}

function renderTopicPage(topic, allTopics) {
  const url = `${SITE_URL}/themen/${topic.id}.html`;
  const deepLink = `${SITE_URL}/?thema=${encodeURIComponent(topic.id)}#erklaerungen`;
  const title = `${topic.title} | Der Schrauber-Türke`;
  const description = truncate(topic.intro || topic.takeaway, 155);
  const ogImage =
    topic.kind === 'cutaway' && topic.image
      ? `${SITE_URL}${topic.image}`
      : `${SITE_URL}/assets/web/og_schrauber_turke.jpg`;

  const related = allTopics
    .filter((t) => t.group === topic.group && t.id !== topic.id)
    .slice(0, 6);

  const items =
    topic.kind === 'cutaway'
      ? (topic.hotspots || []).map((spot) => ({
          badge: `Punkt ${spot.number}`,
          heading: spot.label,
          body: spot.role,
          symptom: spot.symptom,
          tip: spot.checkTip,
        }))
      : (topic.steps || []).map((step) => ({
          badge: `${step.code} · ${step.shortNote}`,
          heading: step.title,
          body: step.detail,
          symptom: step.symptom,
          tip: step.checkTip,
        }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: topic.title,
        description,
        inLanguage: 'de-DE',
        dateModified: TODAY,
        mainEntityOfPage: url,
        image: ogImage,
        author: {
          '@type': 'Person',
          name: 'Ayhan Karabulut',
          alternateName: 'Der Schrauber-Türke',
          url: `${SITE_URL}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Der Schrauber-Türke',
          url: `${SITE_URL}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/assets/web/hall_logo_banner.jpg`,
          },
        },
        about: [topic.group, topic.engine, topic.category],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Technik einfach erklärt', item: `${SITE_URL}/themen/` },
          { '@type': 'ListItem', position: 3, name: topic.tabLabel, item: url },
        ],
      },
    ],
  };

  return `<!doctype html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escHtml(title)}</title>
    <meta name="description" content="${escHtml(description)}" />
    <meta name="author" content="Ayhan Karabulut — Der Schrauber-Türke" />
    <meta name="theme-color" content="#0B0E12" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${url}" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <meta property="og:type" content="article" />
    <meta property="og:locale" content="de_DE" />
    <meta property="og:site_name" content="Der Schrauber-Türke · DST-Performance" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escHtml(title)}" />
    <meta property="og:description" content="${escHtml(description)}" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escHtml(title)}" />
    <meta name="twitter:description" content="${escHtml(description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
    <style>
      :root { color-scheme: dark; }
      * { box-sizing: border-box; }
      body { margin: 0; font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #0B0E12; color: #F1F5F9; line-height: 1.65; }
      a { color: #F87171; text-decoration: none; }
      a:hover { text-decoration: underline; }
      header { border-bottom: 1px solid #232B38; background: #05070A; }
      .wrap { max-width: 960px; margin: 0 auto; padding: 0 20px; }
      .bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 0; flex-wrap: wrap; }
      .brand { display: flex; align-items: center; gap: 10px; color: #FFFFFF; font-weight: 700; font-size: 16px; }
      .brand img { width: 36px; height: 36px; border-radius: 8px; border: 1px solid #232B38; object-fit: cover; }
      .crumb { font-size: 13px; color: #94A3B8; margin: 28px 0 10px; }
      h1 { font-size: clamp(1.7rem, 3.5vw, 2.5rem); line-height: 1.15; margin: 8px 0 16px; letter-spacing: -0.02em; }
      .meta { font-family: ui-monospace, SFMono-Regular, monospace; font-size: 12px; color: #F87171; text-transform: uppercase; letter-spacing: 0.04em; }
      .intro { font-size: 1.05rem; color: #CBD5E1; max-width: 72ch; }
      .cta { display: inline-flex; align-items: center; gap: 8px; margin: 20px 0 28px; background: #DC2626; color: #FFFFFF; padding: 12px 20px; border-radius: 8px; font-weight: 600; font-size: 14px; }
      .cta:hover { background: #B91C1C; text-decoration: none; }
      .hero-img { width: 100%; border-radius: 12px; border: 1px solid #232B38; display: block; margin-bottom: 8px; }
      .cap { font-size: 12px; color: #94A3B8; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 28px; }
      .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin: 24px 0; }
      .card { background: #12171F; border: 1px solid #232B38; border-radius: 12px; padding: 20px; }
      .card h2 { font-size: 1.1rem; margin: 6px 0 10px; color: #FFFFFF; }
      .card p { font-size: 0.92rem; color: #A3B1C6; margin: 0 0 10px; }
      .takeaway { border: 1px solid #DC262666; background: #12171F; border-radius: 12px; padding: 20px; margin: 28px 0; }
      .related { border-top: 1px solid #232B38; padding-top: 24px; margin: 32px 0; }
      .related ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }
      .related li a { display: block; padding: 12px 14px; background: #12171F; border: 1px solid #232B38; border-radius: 8px; color: #E2E8F0; font-size: 14px; }
      .related li a:hover { border-color: #DC2626; text-decoration: none; }
      footer { border-top: 1px solid #232B38; padding: 24px 0; margin-top: 48px; font-size: 13px; color: #94A3B8; }
    </style>
  </head>
  <body>
    <header>
      <div class="wrap bar">
        <a href="/" class="brand">
          <img src="/assets/web/hall_logo_banner.jpg" alt="Der Schrauber-Türke Emblem" />
          <span>Der Schrauber-Türke</span>
        </a>
        <nav style="display:flex;gap:18px;font-size:14px;">
          <a href="/" style="color:#CBD5E1;">Startseite</a>
          <a href="/themen/" style="color:#CBD5E1;">Alle 144 Themen</a>
          <a href="https://www.youtube.com/@Schrauber-turke" style="color:#F87171;" rel="noopener">YouTube</a>
        </nav>
      </div>
    </header>
    <main class="wrap">
      <p class="crumb"><a href="/">Startseite</a> · <a href="/themen/">Technik einfach erklärt</a> · ${escHtml(topic.group)}</p>
      <p class="meta">${escHtml(topic.category)} · ${escHtml(topic.engine)}</p>
      <h1>${escHtml(topic.title)}</h1>
      <p class="intro">${escHtml(topic.intro)}</p>
      <a class="cta" href="${deepLink}">Interaktives Diagramm &amp; Details öffnen →</a>
      ${
        topic.kind === 'cutaway' && topic.image
          ? `<img class="hero-img" src="${escHtml(topic.image)}" alt="${escHtml(topic.imageAlt || topic.title)}" loading="eager" />
      <p class="cap"><span>${escHtml(topic.disclaimer || '')}</span><span>Copyright by Schrauber-Türke</span></p>`
          : `<p class="cap"><span>${escHtml(topic.disclaimer || '')}</span><span>Copyright by Schrauber-Türke</span></p>`
      }
      <section class="grid">
        ${items
          .map(
            (item) => `<article class="card">
          <span class="meta">${escHtml(item.badge)}</span>
          <h2>${escHtml(item.heading)}</h2>
          <p>${escHtml(item.body)}</p>
          <p><strong style="color:#F1F5F9;">Typisches Zeichen:</strong> ${escHtml(item.symptom)}</p>
          <p><strong style="color:#F87171;">Praxis-Tipp:</strong> ${escHtml(item.tip)}</p>
        </article>`
          )
          .join('\n        ')}
      </section>
      <aside class="takeaway">
        <p class="meta" style="margin:0 0 6px;">Merksatz</p>
        <p style="margin:0;color:#F1F5F9;font-weight:500;">${escHtml(topic.takeaway)}</p>
      </aside>
      ${
        related.length > 0
          ? `<section class="related">
        <h2 style="font-size:1.25rem;margin:0 0 14px;">Weitere Themen aus „${escHtml(topic.group)}“</h2>
        <ul>
          ${related
            .map(
              (rel) =>
                `<li><a href="/themen/${encodeURIComponent(rel.id)}.html">${escHtml(rel.tabLabel)}</a></li>`
            )
            .join('\n          ')}
        </ul>
      </section>`
          : ''
      }
    </main>
    <footer>
      <div class="wrap">
        © 2026 schrauber-turke.de &amp; dst-performance.de · von Ayhan Karabulut · EST. 2022 · Copyright by Schrauber-Türke
      </div>
    </footer>
  </body>
</html>`;
}

function renderIndexPage(topics) {
  const groups = new Map();
  for (const t of topics) {
    if (!groups.has(t.group)) groups.set(t.group, []);
    groups.get(t.group).push(t);
  }
  return `<!doctype html>
<html lang="de">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Alle ${topics.length} Technik-Themen (OM642, OM651 &amp; Mercedes) | Der Schrauber-Türke</title>
    <meta name="description" content="Komplettes Verzeichnis aller ${topics.length} Technik-Erklärungen: OM642, OM642LS, OM651, 7G-Tronic, Fahrwerk, Hybrid, E-Auto, Gebrauchtwagen-Check &amp; Mercedes-Historie." />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${SITE_URL}/themen/" />
    <link rel="icon" type="image/png" href="/favicon.png" />
    <meta property="og:title" content="Alle ${topics.length} Technik-Themen | Der Schrauber-Türke" />
    <meta property="og:image" content="${SITE_URL}/assets/web/og_schrauber_turke.jpg" />
    <style>
      body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0B0E12; color: #F1F5F9; line-height: 1.6; }
      a { color: #E2E8F0; text-decoration: none; }
      .wrap { max-width: 1080px; margin: 0 auto; padding: 0 20px; }
      header { border-bottom: 1px solid #232B38; background: #05070A; padding: 16px 0; }
      h1 { font-size: clamp(1.8rem, 3.6vw, 2.6rem); margin: 32px 0 12px; }
      h2 { font-size: 1.25rem; color: #F87171; border-bottom: 1px solid #232B38; padding-bottom: 6px; margin-top: 32px; }
      ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px; }
      li a { display: block; padding: 12px 14px; background: #12171F; border: 1px solid #232B38; border-radius: 8px; font-size: 14px; }
      li a:hover { border-color: #DC2626; color: #FFFFFF; }
      footer { border-top: 1px solid #232B38; padding: 24px 0; margin-top: 48px; font-size: 13px; color: #94A3B8; }
    </style>
  </head>
  <body>
    <header><div class="wrap"><a href="/" style="font-weight:700;color:#FFFFFF;">← Zurück zur Startseite · Der Schrauber-Türke</a></div></header>
    <main class="wrap">
      <h1>Technik einfach erklärt — Alle ${topics.length} Themen</h1>
      <p style="color:#A3B1C6;max-width:65ch;">Direkter Zugriff auf alle Anleitungen, Schnittbilder und Diagramme rund um OM642, OM642LS, OM651, 7G-Tronic 722.9, Fahrwerk, Gebrauchtwagen-Checks und Mercedes-Historie von Ayhan Karabulut (EST. 2022).</p>
      ${Array.from(groups.entries())
        .map(
          ([group, list]) => `<section>
        <h2>${escHtml(group)} (${list.length})</h2>
        <ul>
          ${list
            .map(
              (t) =>
                `<li><a href="/themen/${encodeURIComponent(t.id)}.html">${escHtml(t.tabLabel)}</a></li>`
            )
            .join('\n          ')}
        </ul>
      </section>`
        )
        .join('\n      ')}
    </main>
    <footer><div class="wrap">© 2026 schrauber-turke.de &amp; dst-performance.de · von Ayhan Karabulut · EST. 2022 · Copyright by Schrauber-Türke</div></footer>
  </body>
</html>`;
}

function renderSitemap(topics) {
  const urls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${SITE_URL}/themen/`, priority: '0.9', changefreq: 'weekly' },
    ...topics.map((t) => ({
      loc: `${SITE_URL}/themen/${encodeURIComponent(t.id)}.html`,
      priority: isPriorityTopic(t) ? '0.9' : '0.7',
      changefreq: 'monthly',
    })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
}

async function run() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ not found — run vite build first');
  }

  await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/data/explainers.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile: TMP_BUNDLE,
    logLevel: 'silent',
  });

  const mod = await import(pathToFileURL(TMP_BUNDLE).href);
  const topics = mod.EXPLAINER_TOPICS;
  fs.rmSync(TMP_BUNDLE, { force: true });

  fs.mkdirSync(THEMEN_DIR, { recursive: true });
  for (const topic of topics) {
    fs.writeFileSync(
      path.join(THEMEN_DIR, `${topic.id}.html`),
      renderTopicPage(topic, topics),
      'utf8'
    );
  }
  fs.writeFileSync(path.join(THEMEN_DIR, 'index.html'), renderIndexPage(topics), 'utf8');

  const sitemap = renderSitemap(topics);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemap, 'utf8');
  fs.writeFileSync(path.join(ROOT, 'public/sitemap.xml'), sitemap, 'utf8');

  console.log(`SEO generated: ${topics.length} topic pages + /themen/ index + sitemap.xml (${topics.length + 2} URLs)`);
}

run().catch((err) => {
  fs.rmSync(TMP_BUNDLE, { force: true });
  console.error(err);
  process.exit(1);
});
