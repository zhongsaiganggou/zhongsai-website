#!/usr/bin/env node
// 构建后静态化每页 <head>：为 12 个语言化 URL 生成独立 HTML，并生成真实 404 页。
// 目的：canonical / hreflang / title 在“静态 HTML”层面就正确可读，不依赖 JS 执行。
// 不修改 vite 产物里的脚本引用，只替换 <head> 的元信息。
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
// 输出目录：默认平台产物 dist/output；部署 Pages 时可传 dist-pages
const OUT = path.resolve(ROOT, process.argv[2] || path.join('dist', 'output'));
const SITE = 'https://zs-steelstructure.com';
// og:image 站级默认图 = 既有真实工地照 hero-factory.jpg 的 1200×630 裁切版（public/images/og-cover.jpg）
const OG_IMAGE = `${SITE}/images/og-cover.jpg`;
const OG_IMAGE_ALT = 'ZhongSai steel structure fabrication and on-site erection';
// CF Pages 对无尾斜杠路径 308 到带尾斜杠；canonical / hreflang 一律输出规范形态，不留重定向 URL
const canonicalForm = (url) => (url.endsWith('/') ? url : `${url}/`);
const LANGS = ['en', 'zh'];
const PAGES = {
  home: '',
  products: '/products',
  solutions: '/solutions',
  projects: '/projects',
  about: '/about',
  contact: '/contact',
};

const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'seo-meta.json'), 'utf8'));
const indexFile = path.join(OUT, 'index.html');
if (!fs.existsSync(indexFile)) {
  console.error(`missing ${path.relative(ROOT, indexFile)} — 先执行 build 或 vite build`);
  process.exit(1);
}
// 部署后处理脚本 pages-postprocess.py（部署红线，不改）里 appDescription 仍写 60+；
// 此处统一归一化为 40+，保证所有产物无 60+ 残留
const template = fs.readFileSync(indexFile, 'utf8').replace(/60\+\s*countries/gi, '40+ countries').replace(/60\+\s*个国家/gi, '40+ 个国家');

function head({ title, description, lang, canonical, alternates, noindex }) {
  const tags = [
    `<meta name="description" content="${escapeAttr(description)}">`,
    `<meta property="og:title" content="${escapeAttr(title)}">`,
    `<meta property="og:description" content="${escapeAttr(description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="ZhongSai Steel Structure">`,
    `<meta property="og:locale" content="${lang === 'zh' ? 'zh_CN' : 'en_US'}">`,
    `<meta property="og:locale:alternate" content="${lang === 'zh' ? 'en_US' : 'zh_CN'}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta property="og:image" content="${OG_IMAGE}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${OG_IMAGE_ALT}">`,
    `<meta name="twitter:image" content="${OG_IMAGE}">`,
  ];
  if (canonical) tags.push(`<meta property="og:url" content="${canonical}">`, `<link rel="canonical" href="${canonical}">`);
  if (alternates !== null) {
    for (const alt of LANGS) tags.push(`<link rel="alternate" hreflang="${alt}" href="${canonicalForm(`${SITE}/${alt}${alternates}`)}">`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${canonicalForm(`${SITE}/en${alternates}`)}">`);
  }
  if (noindex) tags.push('<meta name="robots" content="noindex, follow">');
  return tags.join('\n    ');
}

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function render({ title, description, lang, canonical, alternates, noindex }) {
  let html = template;
  // html lang
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}"`);
  // title
  const titleTag = `<title>${escapeAttr(title)}</title>`;
  html = /<title>[\s\S]*?<\/title>/i.test(html)
    ? html.replace(/<title>[\s\S]*?<\/title>/i, titleTag)
    : html.replace('</head>', `  ${titleTag}\n  </head>`);
  // 去掉可能存在的旧 canonical / hreflang / description / og / robots，再统一插入
  html = html.replace(/<link rel="canonical"[^>]*>\s*/gi, '');
  html = html.replace(/<link rel="alternate"[^>]*>\s*/gi, '');
  html = html.replace(/<meta name="description"[^>]*>\s*/gi, '');
  html = html.replace(/<meta name="robots"[^>]*>\s*/gi, '');
  html = html.replace(/<meta property="og:[^"]*"[^>]*>\s*/gi, '');
  html = html.replace(/<meta name="twitter:[^"]*"[^>]*>\s*/gi, '');
  html = html.replace('</head>', `  ${head({ title, description, lang, canonical, alternates, noindex })}\n  </head>`);
  return html;
}

let written = 0;
for (const [page, pagePath] of Object.entries(PAGES)) {
  for (const lang of LANGS) {
    const { title, description } = meta[page][lang];
    const dir = path.join(OUT, lang, ...(pagePath ? [pagePath.slice(1)] : []));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      path.join(dir, 'index.html'),
      render({ title, description, lang, canonical: canonicalForm(`${SITE}/${lang}${pagePath}`), alternates: pagePath }),
    );
    written++;
  }
}

// 站点根 index.html：内容等同英文首页，canonical 指向 /en（客户端会立即跳转）
const home = meta.home.en;
fs.writeFileSync(
  indexFile,
  render({ title: home.title, description: home.description, lang: 'en', canonical: canonicalForm(`${SITE}/en`), alternates: '' }),
);

// 真实 404 页：Cloudflare Pages 对未命中路径返回 404 状态并渲染本文件
fs.writeFileSync(
  path.join(OUT, '404.html'),
  render({
    title: 'Page not found | ZhongSai',
    description: 'The page you requested does not exist.',
    lang: 'en',
    canonical: null,
    alternates: null,
    noindex: true,
  }),
);

console.log(`route html: ${written} pages + root + 404.html → ${path.relative(ROOT, OUT)}`);
