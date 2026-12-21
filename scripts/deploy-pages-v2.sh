#!/bin/bash
# 一键部署到 Cloudflare Pages（zs-steelstructure.com 生产站）—— P0/P1 修复版流程
# 与原 scripts/deploy-pages.sh 的唯一差别：第 2.5 步为 dist-pages 生成 12 个语言化静态页 + 真实 404.html。
# 原 deploy-pages.sh / pages-postprocess.py 保持原样未改动；本脚本只是在其流程后追加静态化，避免线上所有路径 404。
# 用法: CLOUDFLARE_API_TOKEN=xxx CLOUDFLARE_ACCOUNT_ID=xxx bash scripts/deploy-pages-v2.sh
# 第 5 步为 IndexNow 变更集提交（diff 模式，2026-12-16 组长批准接入）：失败只告警不阻塞发布。
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "── 0/4 WebP 副本生成 (public/images/*.jpg|png -> 同名 .webp，原始图保留作回退) ──"
python3 scripts/optimize-images.py

echo "── 1/4 根路径构建 (覆盖平台注入的 /app/<appId> base) ──"
rm -rf dist-pages
CLIENT_BASE_PATH="" ASSETS_CDN_PATH="/" STATIC_ASSETS_BASE_URL="" NODE_ENV=production \
  npx vite build --outDir dist-pages --emptyOutDir

echo "── 2/4 占位符替换 + SEO 注入 + 监控清理 ──"
python3 scripts/pages-postprocess.py dist-pages/index.html

echo "── 3/4 生成 12 个语言化静态页 + 404.html（覆盖上一步的单页 SEO 常量） ──"
node scripts/gen-route-html.mjs dist-pages

echo "── 3.5/4 产物自检 ──"
test -f dist-pages/en/index.html
test -f dist-pages/zh/index.html
test -f dist-pages/en/products/index.html
test -f dist-pages/404.html
if grep -rq "60+" dist-pages --include="*.html"; then
  echo "❌ dist-pages 仍存在 60+ 国家表述，终止部署"; exit 1
fi
for d in en/about en/contact en/products en/projects en/solutions zh/about zh/contact zh/products zh/projects zh/solutions; do
  grep -q "rel=\"canonical\" href=\"https://zs-steelstructure.com/$d/\"" "dist-pages/$d/index.html" || { echo "❌ $d canonical 未自指（应为带尾斜杠规范形态）"; exit 1; }
done
# 全站分享图与 hreflang 占位残留检查（404.html 曾出现 /ennull /zhnull）
grep -q 'property="og:image" content="https://zs-steelstructure.com/images/og-cover.jpg"' dist-pages/en/index.html || { echo "❌ og:image 未注入"; exit 1; }
if grep -rq 'ennull\|zhnull' dist-pages --include="*.html"; then
  echo "❌ dist-pages 存在 hreflang 占位残留 (ennull/zhnull)，终止部署"; exit 1
fi
grep -q "GTM-KMHJN4F5" dist-pages/index.html || { echo "❌ GTM 注入丢失"; exit 1; }

if ! python3 scripts/optimize-images.py --check; then
  echo "❌ 存在缺失 .webp 的位图（picture 的 webp 源会 404），终止部署"; exit 1
fi
if [ ! -f dist-pages/_headers ]; then
  echo "❌ dist-pages/_headers 缺失（图片缓存头不会生效），终止部署"; exit 1
fi

echo "── 4/5 wrangler 部署 (production/main) ──"
npx wrangler pages deploy dist-pages --project-name zhongsai-website-miaoda --branch main --commit-dirty=true

echo "── 5/5 IndexNow 变更集提交（失败只告警，绝不阻塞发布；状态见 .indexnow-state.json）──"
npm run indexnow || true

echo "✅ 部署完成，验证: https://zs-steelstructure.com"
