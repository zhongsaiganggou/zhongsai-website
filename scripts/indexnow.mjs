#!/usr/bin/env node
/**
 * IndexNow ping for 官网2 (zs-steelstructure.com) — 变更集模式（diff mode）
 *
 * 契约定版（2026-12-16 组长裁决）：
 *   1. 首次接入：全量提交一次（本机没有 .indexnow-state.json 时自动视为首次）
 *   2. 之后每次部署：只提交「变更集」——新增 URL + lastmod 变化的 URL + 删除的 URL
 *      （删除项交给引擎重抓得到 404/410，本身就是产品要的「失效页通知」）
 *   3. 失败只 warn，永远 exit 0：一次 ping 不能把发布流程搞挂
 *
 * 依据（官方口径）：
 *   - indexnow.org/documentation：POST ≤10,000 URL、200 成功 / 202 key 校验待定 /
 *     400 格式错 / 403 key 无效 / 422 域名不符 / 429 限流
 *   - indexnow.org/faq：不是为「一次提交全站」设计的，只报新增/更新/删除，
 *     每条都计入 crawl quota，同一 URL 至少间隔 5 分钟；站点迁移/改版是官方认可的例外
 *   - bing.com/indexnow/getstarted：Using IndexNow does not guarantee that web pages
 *     will be crawled or indexed
 *
 * 注意：Google 不支持 IndexNow，本脚本提交对象只有 Bing/Yandex/Seznam/Naver/Yep/Amazon，
 *       不构成任何 Google 收录或排名收益承诺。
 *
 * 用法（部署之后跑）：
 *   npm run indexnow                 # diff：与状态文件比对，只提交变更集
 *   npm run indexnow -- --full       # 强制全量（迁移/改版等官方允许的例外）
 *   npm run indexnow -- --dry        # 只打印将要提交的 payload，不发请求、不写状态
 *   npm run indexnow -- --init-state # 只把当前 sitemap 记为「已提交基线」，不发请求
 *   npm run indexnow -- --no-delete  # 本次跳过删除项
 *   npm run indexnow -- --url https://zs-steelstructure.com/en/blog/x   # 显式 URL（仍走 diff）
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const HOST = 'zs-steelstructure.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const STATE_FILE = join(ROOT, '.indexnow-state.json');
const MAX_URLS = 10000;

/** public/ 里那个 32-hex 的 .txt，文件名本身就是 key。 */
function findKey() {
  const dir = join(ROOT, 'public');
  const hit = readdirSync(dir).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
  if (!hit) throw new Error('no public/<32-hex>.txt IndexNow key file found');
  const key = hit.replace(/\.txt$/, '');
  const content = readFileSync(join(dir, hit), 'utf8').trim();
  if (content !== key) throw new Error(`${hit} does not contain its own filename as key`);
  return key;
}

/** 本站 sitemap 由平台生成、不在仓库里：读线上 sitemap.xml，返回 Map<url, lastmod>。 */
async function entriesFromSitemap() {
  const res = await fetch(`https://${HOST}/sitemap.xml`, { headers: { 'cache-control': 'no-cache' } });
  if (!res.ok) throw new Error(`sitemap fetch ${res.status}`);
  const xml = await res.text();
  const map = new Map();
  // 逐个 <url> 块解析，取块内 <loc> 与 <lastmod>
  for (const block of xml.split('<url>').slice(1)) {
    const loc = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/);
    if (!loc) continue;
    const lm = block.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/);
    map.set(loc[1], lm ? lm[1].trim() : '');
  }
  return map;
}

function loadState() {
  try {
    if (!existsSync(STATE_FILE)) return null;
    const s = JSON.parse(readFileSync(STATE_FILE, 'utf8'));
    if (s.host !== HOST || !s.urls) return null;
    return s;
  } catch {
    return null;
  }
}

function saveState(urlsMap) {
  const urls = {};
  for (const [u, lm] of urlsMap) urls[u] = lm;
  writeFileSync(STATE_FILE, `${JSON.stringify({ host: HOST, updatedAt: new Date().toISOString(), urls }, null, 2)}\n`);
}

/** 纯函数：由「上次状态」与「本次 sitemap」算出变更集。 */
function computeDiff(prevUrls, currMap) {
  const prev = prevUrls || {};
  const added = [];
  const changed = [];
  for (const [u, lm] of currMap) {
    if (!(u in prev)) added.push(u);
    else if (lm && prev[u] && lm !== prev[u]) changed.push(u);
  }
  const removed = Object.keys(prev).filter((u) => !currMap.has(u));
  return { added, changed, removed };
}

async function main() {
  const args = process.argv.slice(2);
  const dry = args.includes('--dry') || process.env.INDEXNOW_DRY === '1';
  const full = args.includes('--full');
  const initState = args.includes('--init-state');
  const noDelete = args.includes('--no-delete');
  const explicit = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--url' && args[i + 1]) explicit.push(args[i + 1]);
    else if (args[i].startsWith('https://')) explicit.push(args[i]);
  }

  const key = findKey();
  const curr = await entriesFromSitemap();
  const prevState = loadState();

  if (initState) {
    saveState(curr);
    console.log(`[indexnow] init-state: 记录 ${curr.size} 条 URL 为已提交基线（未发请求）`);
    return;
  }

  let mode;
  let urls = [];
  let diff = { added: [], changed: [], removed: [] };

  if (explicit.length) {
    mode = 'explicit';
    for (const u of explicit) if (!curr.has(u)) curr.set(u, '');
    urls = explicit;
  } else if (!prevState || full) {
    mode = full ? 'full(--full)' : 'full(first-run)';
    urls = [...curr.keys()];
    diff = computeDiff(prevState ? prevState.urls : null, curr);
  } else {
    mode = 'diff';
    diff = computeDiff(prevState.urls, curr);
    urls = [...diff.added, ...diff.changed, ...(noDelete ? [] : diff.removed)];
  }

  console.log(`[indexnow] mode=${mode} sitemap=${curr.size} prev=${prevState ? Object.keys(prevState.urls).length : 0} ` +
    `added=${diff.added.length} changed=${diff.changed.length} removed=${diff.removed.length} submit=${urls.length}`);

  if (!urls.length) {
    console.warn('[indexnow] 无变更，跳过提交（未发请求）');
    return;
  }
  if (urls.length > MAX_URLS) {
    console.warn(`[indexnow] ${urls.length} > ${MAX_URLS}，本批只提交前 ${MAX_URLS} 条（其余留给下一次）`);
  }

  const body = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: urls.slice(0, MAX_URLS),
  };

  if (dry) {
    console.log('[indexnow] dry run, payload:');
    console.log(JSON.stringify(body, null, 2));
    return;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(body),
    });
    // 200 = 已接受；202 = 已接受但 key 仍在校验中。
    console.log(`[indexnow] ${res.status} ${res.statusText} — ${body.urlList.length} URL(s) [mode=${mode}]`);
    if (res.status >= 400) {
      console.warn('[indexnow] rejected; check that the key file is live at the keyLocation above');
      return; // 不写状态：下次重跑会重新提交这批变更
    }
    saveState(curr);
    console.log('[indexnow] state saved → .indexnow-state.json');
  } catch (err) {
    console.warn(`[indexnow] ping failed (non-blocking): ${err.message}`);
  }
}

main().catch((err) => {
  console.warn(`[indexnow] skipped (non-blocking): ${err.message}`);
});
