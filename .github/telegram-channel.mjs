// Connects new pages to the Telegram channel and the visit counter, and rebuilds sitemap.xml.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const CFG = {
  "site": "kolobok",
  "root": "../",
  "css": null,
  "style": "<style>/* Telegram channel block */aside.tg-channel{display:block;box-sizing:border-box;width:min(42rem,calc(100% - 2rem));max-width:100%;margin:2.5rem auto 2rem;padding:1rem 1.15rem;border:1px solid rgba(127,127,127,.35);border-radius:10px;background:rgba(127,127,127,.07);color:inherit;font-family:inherit;font-size:14px;line-height:1.5;text-align:left;clear:both;float:none;position:static;flex:none;grid-column:1/-1;overflow-wrap:anywhere}aside.tg-channel p.tg-channel__p{display:block;margin:0 0 .35rem;padding:0;max-width:none;font:inherit;color:inherit;text-align:inherit;text-indent:0;letter-spacing:normal;text-transform:none}aside.tg-channel p.tg-channel__title{font-size:15px;font-weight:700}aside.tg-channel p.tg-channel__title strong{font-weight:700;color:inherit}aside.tg-channel p.tg-channel__text{opacity:.85}aside.tg-channel p.tg-channel__cta{margin:.6rem 0 0}aside.tg-channel a.tg-channel__link{display:inline-block;box-sizing:border-box;margin:0;padding:.45rem .9rem;border:0;border-radius:999px;background:#1f7fb8;color:#fff;font-family:inherit;font-weight:600;font-size:14px;line-height:1.3;text-decoration:none;white-space:normal;text-transform:none;letter-spacing:normal;box-shadow:none;width:auto;height:auto}aside.tg-channel a.tg-channel__link:hover,aside.tg-channel a.tg-channel__link:focus-visible{background:#176a9c;color:#fff;text-decoration:none}a.tg-nav{color:#1f7fb8;font-weight:700}p.tg-nav-row{margin:.5rem 0 1rem}p.tg-nav-row a.tg-nav{display:inline-block;padding:.35rem .85rem;border:1px solid #1f7fb8;border-radius:999px;color:#1f7fb8;font-size:14px;font-weight:700;line-height:1.3;text-decoration:none;background:rgba(31,127,184,.08)}p.tg-mention{overflow-wrap:anywhere}@media (max-width:600px){aside.tg-channel{width:calc(100% - 1.5rem);margin:1.75rem auto 1.5rem;padding:.85rem .9rem}aside.tg-channel a.tg-channel__link{display:block;text-align:center;padding:.6rem .8rem}}@media print{aside.tg-channel,a.tg-nav,p.tg-nav-row{display:none!important}}nav.page-nav a.tg-nav{color:#7cc4f2}</style>",
  "inside": true,
  "skip": [
    "civ.html",
    "crews4sailing.html",
    "kolobok2brata.html",
    "kolobok_2026.html",
    "kolobok_2027.html",
    "kolobok_extra.html",
    "kolobok_martina.html",
    "mr_potato.html",
    "razogrev.html"
  ]
};
const ROOT = fileURLToPath(new URL(CFG.root, import.meta.url));
const SITE = `https://jfeldman777.github.io/${CFG.site}/`;
const PULSE = '<script src="https://jfeldman777.github.io/v-worlds/pulse.js" defer></script>';
const LD = {"ru": "<script type=\"application/ld+json\" data-tg-author>{\"@context\": \"https://schema.org\", \"@type\": \"Person\", \"@id\": \"https://jfeldman777.github.io/books/#author\", \"name\": \"Яков Фельдман\", \"alternateName\": [\"Yakov Feldman\", \"Jacob Feldman\"], \"description\": \"Философ, создатель Теории уровней абстрактного интеллекта (ТУАИ), автор Telegram-канала «Инженер-философия».\", \"url\": \"https://jfeldman777.github.io/books/\", \"sameAs\": [\"https://t.me/tuai_school\", \"https://aromatic-keyboard-369.notion.site/22522db3cb0880f1a1fffd512d49ceba\", \"https://www.patreon.com/cw/jacobfeldman\", \"https://sponsr.ru/jfeldman/\", \"https://stihi.ru/avtor/yf\", \"https://www.youtube.com/c/JacobFeldman\", \"https://www.facebook.com/jacob.feldman\", \"https://vk.com/jfeldman777\", \"https://github.com/jfeldman777\"]}</script>", "en": "<script type=\"application/ld+json\" data-tg-author>{\"@context\": \"https://schema.org\", \"@type\": \"Person\", \"@id\": \"https://jfeldman777.github.io/books/#author\", \"name\": \"Yakov Feldman\", \"alternateName\": [\"Яков Фельдман\", \"Jacob Feldman\"], \"description\": \"Philosopher, creator of the Theory of Levels of Abstract Intelligence (TUAI), author of the Telegram channel «Инженер-философия» (Engineering Philosophy).\", \"url\": \"https://jfeldman777.github.io/books/\", \"sameAs\": [\"https://t.me/tuai_school\", \"https://aromatic-keyboard-369.notion.site/22522db3cb0880f1a1fffd512d49ceba\", \"https://www.patreon.com/cw/jacobfeldman\", \"https://sponsr.ru/jfeldman/\", \"https://stihi.ru/avtor/yf\", \"https://www.youtube.com/c/JacobFeldman\", \"https://www.facebook.com/jacob.feldman\", \"https://vk.com/jfeldman777\", \"https://github.com/jfeldman777\"]}</script>"};
const BLOCK = {"ru": "<!--tg-channel--><aside class=\"tg-channel\" lang=\"ru\" aria-label=\"Telegram-канал автора\"><p class=\"tg-channel__p tg-channel__title\"><strong>Инженер-философия | Яков Фельдман</strong></p><p class=\"tg-channel__p tg-channel__text\">Инструменты для понимания и точных решений. Диалог, воспитание, выбор, стратегия.</p><p class=\"tg-channel__p tg-channel__cta\"><a class=\"tg-channel__link\" href=\"https://t.me/tuai_school\" target=\"_blank\" rel=\"me noopener\">Подписаться на Telegram-канал</a></p></aside><!--/tg-channel-->", "en": "<!--tg-channel--><aside class=\"tg-channel\" lang=\"en\" aria-label=\"Author's Telegram channel\"><p class=\"tg-channel__p tg-channel__title\"><strong>Engineering Philosophy | Yakov Feldman</strong></p><p class=\"tg-channel__p tg-channel__text\">Tools for understanding and making informed decisions. Dialogue, education, choice and strategy.</p><p class=\"tg-channel__p tg-channel__cta\"><a class=\"tg-channel__link\" href=\"https://t.me/tuai_school\" target=\"_blank\" rel=\"me noopener\">Follow the Telegram channel (in Russian)</a></p></aside><!--/tg-channel-->"};
const SKIP = new Set(CFG.skip || []);

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('.') || e.name.startsWith('_') || e.name === 'node_modules' || e.name === 'vendor') return [];
    const full = join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}

const rel = (file) => relative(ROOT, file).split(sep).join('/');
const enc = (p) => p.split('/').map((s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())).join('/');
const urlOf = (p) => SITE + enc(p.replace(/(^|\/)index\.html$/, '$1'));

function langOf(p, html) {
  if ((CFG.en || []).some((pre) => p === pre || (pre.endsWith('/') && p.startsWith(pre)))) return 'en';
  if (CFG.detect && !p.startsWith('design/')) {
    const text = html.replace(/<(script|style|head)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ');
    if ((text.match(/[а-яё]/gi) || []).length < 100 && (text.match(/[a-z]/gi) || []).length > 200) return 'en';
  }
  return 'ru';
}

function insertBefore(html, re, text, last = true) {
  const all = [...html.matchAll(re)];
  if (!all.length) return null;
  const m = last ? all[all.length - 1] : all[0];
  return html.slice(0, m.index) + text + html.slice(m.index);
}

const urls = [];
for (const file of walk(ROOT)) {
  const p = rel(file);
  if (SKIP.has(p) || (CFG.skipDirs || []).some((d) => p.startsWith(d))) continue;

  if (/\.md$/i.test(p)) {
    if (!CFG.md || /(^|\/)readme\.md$/i.test(p)) continue;
    const md = readFileSync(file, 'utf8');
    if (/^---\r?\n[\s\S]*?^(published:\s*false|sitemap:\s*false)/m.test(md.split(/\r?\n---/)[0] || '')) continue;
    if (CFG.md === 'books') urls.push(SITE + (p === 'index.md' ? '' : enc(p.replace(/^.*\//, '').slice(0, -3)) + '/'));
    else urls.push(SITE + enc(p.slice(0, -3) + '.html'));
    continue;
  }
  if (!/\.html?$/i.test(p)) continue;

  const buf = readFileSync(file);
  let html = buf.toString('utf8');
  if (!Buffer.from(html, 'utf8').equals(buf)) continue;
  const before = html;
  const nl = html.includes('\r\n') ? '\r\n' : '\n';

  if (!html.includes('data-tg-author')) {
    if (CFG.noInject || html.includes('tg-channel')) continue;
    if (/<meta[^>]+noindex/i.test(html) || /<meta[^>]+http-equiv=["']?refresh/i.test(html) || /<frameset/i.test(html)) continue;
    if (!/<\/head>/i.test(html) || !/<\/body>/i.test(html)) continue;
    const lang = langOf(p, html);
    let head = '';
    if (!/rel=["']?canonical/i.test(html)) head += `<link rel="canonical" href="${urlOf(p)}">${nl}`;
    if (CFG.style) head += CFG.style + nl;
    if (CFG.css) head += `<link rel="stylesheet" href="${relative(dirname(file), join(ROOT, CFG.css)).split(sep).join('/')}?v=1">${nl}`;
    head += LD[lang] + PULSE + nl;
    if (CFG.wrap) head = `<!--tg-channel-->${head.trimEnd()}<!--/tg-channel-->${nl}`;
    html = insertBefore(html, /<\/head>/gi, head, false);
    const at = CFG.inside && /<\/main>/i.test(html) ? /<\/main>/gi : /<\/body>/gi;
    html = insertBefore(html, at, BLOCK[lang] + nl);
    console.log('connected: ' + p);
  } else if (!html.includes('/v-worlds/pulse.js')) {
    html = html.replace(/(<script[^>]*data-tg-author[^>]*>[\s\S]*?<\/script>)/, (m) => m + PULSE);
    console.log('counter added: ' + p);
  }
  if (html !== before) writeFileSync(file, html);
  urls.push(urlOf(p));
}

const map = join(ROOT, 'sitemap.xml');
const old = existsSync(map) ? readFileSync(map, 'utf8') : '';
const had = [...old.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const want = new Set(urls);
const kept = had.filter((u) => want.has(u));
const keptSet = new Set(kept);
const next = kept.concat(urls.filter((u) => !keptSet.has(u)).sort());
if (next.length !== had.length || next.some((u, i) => u !== had[i])) {
  const nl = old.includes('\r\n') ? '\r\n' : '\n';
  const body = next.map((u) => `  <url><loc>${u}</loc></url>${nl}`).join('');
  writeFileSync(map, `<?xml version="1.0" encoding="UTF-8"?>${nl}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${nl}${body}</urlset>${nl}`);
  console.log(`sitemap: ${had.length} -> ${next.length}`);
}
