#!/bin/bash
# 官网2（zs-steelstructure.com）生产环境冒烟自检
# 用途：CI 部署后校验线上真实状态；也可本地手动跑。
# 用法: bash scripts/verify-production.sh [base_url]
# 退出码: 0 = 全过；1 = 有失败项
set -u
BASE="${1:-https://zs-steelstructure.com}"
FAIL=0
PASS=0

ok()  { echo "  ✓ $1"; PASS=$((PASS+1)); }
bad() { echo "  ✗ $1"; FAIL=$((FAIL+1)); }

PAGES="/en/ /zh/ /en/products/ /zh/products/ /en/solutions/ /zh/solutions/ /en/projects/ /zh/projects/ /en/about/ /zh/about/ /en/contact/ /zh/contact/"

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
for p in $PAGES; do
  html=$(fetch_page "$BASE$p")
  if printf '%s' "$html" | grep -q "<title>"; then
    ok "$p 200"
  else
    bad "$p 未返回可用页面"
  fi
done

echo "── 2. canonical 自指 / GTM 在 / 无 60+ 旧口径 ──"
for p in $PAGES; do
  html=$(curl -s --max-time 30 "$BASE$p")
  if printf '%s' "$html" | grep -q "rel=\"canonical\" href=\"https://zs-steelstructure.com${p%/}"; then
    ok "$p canonical 自指"
  else
    bad "$p canonical 未自指"
  fi
  if printf '%s' "$html" | grep -q "GTM-KMHJN4F5"; then ok "$p GTM 在"; else bad "$p GTM 缺失"; fi
  if printf '%s' "$html" | grep -q "60+"; then bad "$p 出现 60+ 旧口径"; else ok "$p 无 60+"; fi
done

echo "── 3. 真 404（不存在路径返回 404 且 noindex） ──"
code=$(http_code "$BASE/no-such-page-ci-check/")
if [ "$code" = "404" ]; then ok "不存在路径 -> 404"; else bad "不存在路径 -> HTTP $code（期望 404）"; fi
if curl -s --max-time 30 "$BASE/no-such-page-ci-check/" | grep -qi "noindex"; then
  ok "404 页带 noindex"
else
  bad "404 页缺 noindex"
fi

echo "── 4. IndexNow 所有权 key 可取 ──"
code=$(http_code "$BASE/a55eec8ac0b64a5e59b280d0d491910d.txt")
if [ "$code" = "200" ]; then
  size=$(curl -s --max-time 30 "$BASE/a55eec8ac0b64a5e59b280d0d491910d.txt" | wc -c | tr -dc '0-9')
  if [ "$size" = "32" ]; then ok "key 文件 200 / 32 字节"; else bad "key 文件字节数异常：$size"; fi
else
  bad "key 文件 -> HTTP $code"
fi

echo "── 5. 主包含询盘号码（WhatsApp 8613192007378） ──"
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

echo "── 6. 车间实拍图可取（WebP） ──"
for img in 01-box-column-assembly 05-workshop-bay-box-columns 30-shot-blasting-machine; do
  code=$(http_code "$BASE/images/factory/$img.webp")
  if [ "$code" = "200" ]; then ok "$img.webp 200"; else bad "$img.webp -> HTTP $code"; fi
done

echo
echo "结果：通过 $PASS 项，失败 $FAIL 项"
[ "$FAIL" = "0" ] || exit 1
exit 0
