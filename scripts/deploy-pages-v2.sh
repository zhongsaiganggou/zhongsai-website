#!/bin/bash
# 一键部署到 Cloudflare Pages（zs-steelstructure.com 生产站）—— P0/P1 修复版流程
# 与原 scripts/deploy-pages.sh 的唯一差别：第 2.5 步为 dist-pages 生成 12 个语言化静态页 + 真实 404.html。
# 原 deploy-pages.sh / pages-postprocess.py 保持原样未改动；本脚本只是在其流程后追加静态化，避免线上所有路径 404。
# 用法: CLOUDFLARE_API_TOKEN=xxx CLOUDFLARE_ACCOUNT_ID=xxx bash scripts/deploy-pages-v2.sh [--allow-dirty] [--build-only]
#
# 2026-12-21 修正（P1-2 / P1-4 / P1-6）：
#   * 产物必须来自确定的 commit：默认要求工作树干净（git status 为空），否则拒绝部署。
#     `--allow-dirty` 只在本地调试时显式使用；它才把 wrangler 的 --commit-dirty=true 打开。
#   * 第 3.5 步补齐 og-cover.jpg 的**本地产物字节校验**（存在 + 字节数 + sha256），
#     不再只 grep HTML 里的 og:image 字符串。
#   * 第 3.6 步生成 dist-pages/_build.json（commit + 构建时间 + 文件清单），随产物一起发布。
#   * 第 3.7 步把 dist-pages/_redirects 的 5 条带尾斜杠旧路径 301 落点逐条核对（口径 = gate-expected.sh）。
#   * canonical / 路径清单不再在本脚本硬编码，统一取自 scripts/gate-expected.sh。
#   * `--build-only`：只构建到 dist-pages 就停（本地跑门禁用），绝不触碰线上。
# 第 5 步为 IndexNow 变更集提交（diff 模式，2026-12-16 组长批准接入）：失败只告警，绝不阻塞发布。
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

# shellcheck source=scripts/gate-expected.sh
. "$ROOT/scripts/gate-expected.sh"

ALLOW_DIRTY=0
BUILD_ONLY=0
for arg in "$@"; do
  case "$arg" in
    --allow-dirty) ALLOW_DIRTY=1 ;;
    --build-only)  BUILD_ONLY=1 ;;
    *) echo "❌ 未知参数: $arg（支持 --allow-dirty / --build-only）"; exit 2 ;;
  esac
done

if [ "$ALLOW_DIRTY" != "1" ]; then
  if [ -n "$(git status --porcelain)" ]; then
    echo "❌ 工作树有未提交改动，拒绝部署：部署产物必须来自一个确定的 commit（P1-4②）。"
    echo "   本地调试确需部署未提交内容时，显式加 --allow-dirty（会打开 wrangler --commit-dirty=true）。"
    git status --porcelain | head -20
    exit 1
  fi
fi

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
for d in $GATE_DEPLOY_DIRS; do
  want="rel=\"canonical\" href=\"${GATE_SITE_HOST}/$d/\""
  grep -qF "$want" "dist-pages/$d/index.html" || { echo "❌ $d canonical 未精确自指（应为带尾斜杠规范形态 ${GATE_SITE_HOST}/$d/）"; exit 1; }
  # 反向断言：同一页不得出现裸形态 canonical（前缀命中同样算错）
  grep -qF "rel=\"canonical\" href=\"${GATE_SITE_HOST}/$d\"" "dist-pages/$d/index.html" && { echo "❌ $d canonical 出现无尾斜杠裸形态"; exit 1; }
done
# 全站分享图：字符串在 + 文件在 + 字节数对 + sha256 对（P1-2）
grep -qF "property=\"og:image\" content=\"${GATE_SITE_HOST}${GATE_OG_IMAGE_PATH}\"" dist-pages/en/index.html || { echo "❌ og:image 未注入"; exit 1; }
test -f "dist-pages$GATE_OG_IMAGE_PATH" || { echo "❌ dist-pages$GATE_OG_IMAGE_PATH 不存在（分享卡片会无图）"; exit 1; }
og_size=$(wc -c < "dist-pages$GATE_OG_IMAGE_PATH" | tr -dc '0-9')
[ "$og_size" = "$GATE_OG_SIZE" ] || { echo "❌ $GATE_OG_IMAGE_PATH 字节数 $og_size（期望 $GATE_OG_SIZE）"; exit 1; }
og_sha=$(sha256sum "dist-pages$GATE_OG_IMAGE_PATH" | cut -d' ' -f1)
[ "$og_sha" = "$GATE_OG_SHA256" ] || { echo "❌ $GATE_OG_IMAGE_PATH sha256 $og_sha（期望 $GATE_OG_SHA256）"; exit 1; }
# 全站分享图四件套（og:image / width / height / twitter:image）
for d in "" $GATE_DEPLOY_DIRS; do
  f="dist-pages/${d:+$d/}index.html"
  [ -f "$f" ] || continue
  for kv in "property=\"og:image\" content=\"${GATE_SITE_HOST}${GATE_OG_IMAGE_PATH}\"" \
            "property=\"og:image:width\" content=\"$GATE_OG_WIDTH\"" \
            "property=\"og:image:height\" content=\"$GATE_OG_HEIGHT\"" \
            "name=\"twitter:image\" content=\"${GATE_SITE_HOST}${GATE_OG_IMAGE_PATH}\""; do
    grep -qF "$kv" "$f" || { echo "❌ $f 分享图四件套缺项: $kv"; exit 1; }
  done
done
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
# _redirects 是 Cloudflare Pages 唯一的重写入口：5 条带尾斜杠旧路径的落点逐条核对（P1-3 的构建侧前置）
if [ ! -f dist-pages/_redirects ]; then
  echo "❌ dist-pages/_redirects 缺失（旧路径 301 矩阵不会生效），终止部署"; exit 1
fi
for seg in $GATE_LEGACY_TRAILING_SEGS; do
  grep -qE "^/$seg/ +/en/$seg/ +301$" dist-pages/_redirects || { echo "❌ _redirects 缺 /$seg/ → /en/$seg/ 301 规则"; exit 1; }
done

echo "── 3.6/4 build manifest（commit + 构建时间 + 产物清单，随产物一起发布） ──"
python3 scripts/build-manifest.py dist-pages
test -f dist-pages/_build.json

if [ "$BUILD_ONLY" = "1" ]; then
  echo "── 构建完成（--build-only：未执行任何线上部署）──"
  echo "   dist-pages 就绪，可跑: bash scripts/tests/run-local-gate.sh"
  exit 0
fi

echo "── 4/5 wrangler 部署 (production/main) ──"
DIRTY_FLAG=""
[ "$ALLOW_DIRTY" = "1" ] && DIRTY_FLAG="--commit-dirty=true"
npx wrangler pages deploy dist-pages --project-name zhongsai-website-miaoda --branch main $DIRTY_FLAG

echo "── 5/5 IndexNow 变更集提交（失败只告警，绝不阻塞发布；状态见 .indexnow-state.json）──"
npm run indexnow || true

echo "✅ 部署完成，验证: https://zs-steelstructure.com"
