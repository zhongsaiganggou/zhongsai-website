#!/bin/bash
# 官网2（zs-steelstructure.com）生产环境冒烟自检
# 用途：CI 部署后校验线上真实状态；也可本地手动跑。
# 用法: bash scripts/verify-production.sh [base_url]
# 退出码: 0 = 全过；1 = 有失败项
#
# P1-1 修正（2026-12-21）：第 2 组 canonical 由「前缀匹配命中即过」改为**逐条精确断言**：
#   期望项全部列在 scripts/gate-expected.sh（唯一期望源），12 个 URL 逐项判定，
#   每条同时判「精确命中 + canonical 恰好 1 次 + 不含裸形态」，任一不满足即 FAIL。
#   判据实现见 scripts/gate-lib.sh（与部署后门禁共用同一份）。
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=scripts/gate-expected.sh
. "$ROOT/scripts/gate-expected.sh"
# shellcheck source=scripts/gate-lib.sh
. "$ROOT/scripts/gate-lib.sh"

BASE="${1:-$GATE_SITE_HOST}"
FAIL=0
PASS=0

ok()  { echo "  ✓ $1"; PASS=$((PASS+1)); }
bad() { echo "  ✗ $1"; FAIL=$((FAIL+1)); }

# Cloudflare 部署后传播需要几秒：取页面内容，最多重试 6 次（每次 15s）
fetch_page() {
  local url="$1" i=0 body="" code=""
  while [ $i -lt 6 ]; do
    body=$(curl -s --max-time 30 "$url")
    code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$url")
    if [ "$code" = "200" ]; then
      printf '%s' "$body"
      return 0
    fi
    i=$((i+1))
    [ $i -lt 6 ] && sleep 15
  done
  printf '%s' "$body"
  return 1
}

http_code() {
  curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$1"
}

echo "── 1. 12 个语言页 200 ──"
for lang in $GATE_LANGS; do
  for seg in "" $GATE_PAGE_SEGS; do
    p=$(gate_expect_path "$lang" "$seg")
    html=$(fetch_page "$BASE$p")
    if printf '%s' "$html" | grep -q "<title>"; then
      ok "$p 200"
    else
      bad "$p 未返回可用页面"
    fi
  done
done

echo "── 2. canonical 逐条精确断言（期望带尾斜杠规范形态；前缀匹配不算通过） ──"
for lang in $GATE_LANGS; do
  for seg in "" $GATE_PAGE_SEGS; do
    p=$(gate_expect_path "$lang" "$seg")
    want=$(gate_expect_url "$lang" "$seg")
    html=$(curl -s --max-time 30 "$BASE$p")
    if reason=$(gate_canon_verdict "$p" "$html" "$want"); then
      ok "$p canonical 精确自指 → $want"
    else
      bad "$p canonical 判定失败：${reason:-原因未取到}"
    fi
  done
done

echo "── 3. GTM 在 / 无 60+ 旧口径 ──"
for lang in $GATE_LANGS; do
  for seg in "" $GATE_PAGE_SEGS; do
    p=$(gate_expect_path "$lang" "$seg")
    html=$(curl -s --max-time 30 "$BASE$p")
    if printf '%s' "$html" | grep -q "GTM-KMHJN4F5"; then ok "$p GTM 在"; else bad "$p GTM 缺失"; fi
    if printf '%s' "$html" | grep -q "60+"; then bad "$p 出现 60+ 旧口径"; else ok "$p 无 60+"; fi
  done
done

echo "── 4. 真 404（不存在路径返回 404 且 noindex） ──"
code=$(http_code "$BASE/no-such-page-ci-check/")
if [ "$code" = "404" ]; then ok "不存在路径 -> 404"; else bad "不存在路径 -> HTTP $code（期望 404）"; fi
if curl -s --max-time 30 "$BASE/no-such-page-ci-check/" | grep -qi "noindex"; then
  ok "404 页带 noindex"
else
  bad "404 页缺 noindex"
fi

echo "── 5. IndexNow 所有权 key 可取 ──"
code=$(http_code "$BASE/a55eec8ac0b64a5e59b280d0d491910d.txt")
if [ "$code" = "200" ]; then
  size=$(curl -s --max-time 30 "$BASE/a55eec8ac0b64a5e59b280d0d491910d.txt" | wc -c | tr -dc '0-9')
  if [ "$size" = "32" ]; then ok "key 文件 200 / 32 字节"; else bad "key 文件字节数异常：$size"; fi
else
  bad "key 文件 -> HTTP $code"
fi

echo "── 6. 主包含询盘号码（WhatsApp 8613192007378） ──"
JS=$(curl -s --max-time 30 "$BASE/zh/" | grep -o '/assets/index-[^"]*\.js' | head -1)
if [ -n "$JS" ]; then
  if curl -s --max-time 60 "$BASE$JS" | grep -q "8613192007378"; then
    ok "主包 $JS 含 8613192007378"
  else
    bad "主包 $JS 未找到询盘号码"
  fi
else
  bad "未能从首页解析主包路径"
fi

echo "── 7. 车间实拍图可取（WebP） ──"
for img in 01-box-column-assembly 05-workshop-bay-box-columns 30-shot-blasting-machine; do
  code=$(http_code "$BASE/images/factory/$img.webp")
  if [ "$code" = "200" ]; then ok "$img.webp 200"; else bad "$img.webp -> HTTP $code"; fi
done

echo "── 8. 站级分享图是真文件（P1-2：HTTP 200 + 字节数 + sha256，只查 head 里的 og:image 标签不算通过） ──"
if reason=$(gate_http_bytes_verdict "og-cover.jpg" "$BASE$GATE_OG_IMAGE_PATH" "$GATE_OG_SIZE" "$GATE_OG_SHA256"); then
  ok "og-cover.jpg → 200 / $GATE_OG_SIZE B / sha256 $GATE_OG_SHA256"
else
  bad "og-cover.jpg 资源校验失败：${reason:-原因未取到}"
fi

echo
echo "结果：通过 $PASS 项，失败 $FAIL 项"
# P2-3：期望条数取自 scripts/gate-expected.sh 的 GATE_VERIFY_PASS（本工具自己的真值）。
# 断言清单增减后若不改期望值即在此 FAIL —— 避免发布出去的是「错的口径」。
if [ "$PASS" != "$GATE_VERIFY_PASS" ]; then
  echo "❌ PASS 条数 $PASS ≠ GATE_VERIFY_PASS=$GATE_VERIFY_PASS（断言清单变了就要同批改 gate-expected.sh）"
  FAIL=$((FAIL+1))
fi
if [ "$FAIL" != "0" ]; then exit 1; fi
exit 0
