#!/usr/bin/env bash
# 站点B 回滚演练 / 尾斜杠修复验收脚本 v4（2026-12-21 修正第 5 组 canonical 期望为带尾斜杠）（纯 curl + sha256sum，无第三方依赖）
#
# 两个用途：
#   1) 演练：bash drill_check_v2.sh no-key / full
#   2) 尾斜杠修复验收：TS_FIX=1 bash drill_check_v2.sh full   # 修复生效后的期望
#                       TS_FIX=0 bash drill_check_v2.sh full   # 修复部署前的现状（5 条变体应 404）
#
# 环境变量：
#   BASEHOST  默认 https://zs-steelstructure.com；可改为预览域 https://<hash>.zhongsai-website-miaoda.pages.dev
#            注意预览域路径与生产一致；预览域通常不启用自定义域，重定向 Location 会用 BASEHOST 拼接，断言按 BASEHOST 比对
#   MODE      full | no-key（第二个位置参数亦可）
#   TS_FIX    1 = 期望 5 条带尾斜杠变体 301；0 = 期望它们仍是 404（部署前现状）
#   ORIGIN_HOST  可选。回退态判定优先看「部署源站直连」（如 https://<deploy>.zhongsai-website-miaoda.pages.dev），
#                因为生产自定义域可能被 CDN 缓存层持有陈旧副本（2026-12-17 演练实测：源站 404、自定义域仍 200）
#   SNAP      1（默认）= 额外断言 /en/ HTML 的 sha256 与字节数均与基线一致（防「回退→恢复」后内容漂移）；
#             每次正式改版后更新 EXPECT_HTML_SHA，或本次跳过传 SNAP=0
#   EXPECT_HTML_SHA  期望 /en/ HTML 的 sha256（默认 = 2026-12-17 生产 ae5e5083 实测值）
#
# 2026-12-17 v3 变更：key 检查改为「no-cache + no-store 请求头 + 每次新随机参数 + 失败重试一次」，
# 并对 MODE=no-key 引入源站优先判定（缓存层陈旧副本只报 INFO、不判 FAIL）。
set -u
BASEHOST="${BASEHOST:-https://zs-steelstructure.com}"
# canonical 的宿主：预览域服务的是同一份 HTML，canonical 字符串仍写生产域，
# 所以对预览域验收时必须 CANON_HOST=https://zs-steelstructure.com 覆盖，默认跟随 BASEHOST。
CANON_HOST="${CANON_HOST:-$BASEHOST}"
ORIGIN_HOST="${ORIGIN_HOST:-}"
MODE="${2:-${MODE:-full}}"
TS_FIX="${TS_FIX:-1}"
SNAP="${SNAP:-1}"
EXPECT_HTML_SHA="${EXPECT_HTML_SHA:-5825d433fa9ba01060aadf180cef64d762aa7ab4448b9bca56e15208dfbceced}"
KEY_FILE="${KEY_FILE:-/a55eec8ac0b64a5e59b280d0d491910d.txt}"
KEY_SHA="${KEY_SHA:-9ca44450295d598cdea79174f6c84c2efa41007f6424b404942d25feeb5fae76}"
NEW_TEL="${NEW_TEL:-8613192007378}"
OLD_TEL="${OLD_TEL:-8618603114897}"
FAILS=0; PASSES=0; T0=$(date +%s)
TMP=$(mktemp); TMP2=$(mktemp); TMPH=$(mktemp); trap 'rm -f "$TMP" "$TMP2" "$TMPH"' EXIT
ok()  { PASSES=$((PASSES+1)); echo "PASS  $*"; }
bad() { FAILS=$((FAILS+1));   echo "FAIL  $*"; }
info(){ echo "INFO  $*"; }
get() { # 000 = 连接/读超时（curl 28），重试一次再判，避免把网络抖动记成 FAIL
  local r
  r=$(curl -sSL -m 25 -o "$TMP" -w '%{http_code}|%{size_download}' "$BASEHOST$1")
  case "$r" in 000*) r=$(curl -sSL -m 25 -o "$TMP" -w '%{http_code}|%{size_download}' "$BASEHOST$1");; esac
  printf '%s' "$r"
}
hdr() { # hdr <HeaderName> → 从 $TMPH 取该响应头最后一次出现的值
  awk -v k="$1" 'BEGIN{IGNORECASE=1} { sub(/\r$/,""); if (index(tolower($0), tolower(k)":")==1) { v=substr($0, length(k)+2); sub(/^[ \t]+/,"",v); last=v } } END { if (last!="") print last }' "$TMPH"
}
probe_key() { # probe_key <host> [bust] → "code|size"；响应体落 $TMP、响应头落 $TMPH
  local host="$1" bust="${2:-1}" q="" r
  [ "$bust" = "1" ] && q="?cb=$(date +%s%N)-$RANDOM"
  r=$(curl -sS -m 25 -o "$TMP" -D "$TMPH" \
        -H 'Cache-Control: no-cache, no-store, max-age=0' -H 'Pragma: no-cache' \
        -w '%{http_code}|%{size_download}' "${host}${KEY_FILE}${q}")
  printf '%s' "$r"
}

echo "== 站点B 验收 v3  mode=$MODE  TS_FIX=$TS_FIX  SNAP=$SNAP  host=$BASEHOST  origin=${ORIGIN_HOST:-未指定}  $(date -Iseconds)"

echo "-- 1. 语言页矩阵（12 页，期望 200 且非空）"
for seg in "" "/products/" "/solutions/" "/projects/" "/about/" "/contact/"; do
  for lang in en zh; do
    u="/$lang$seg"; r=$(get "$u"); code="${r%%|*}"; sz="${r##*|}"
    if [ "$code" = "200" ] && [ "${sz:-0}" -gt 500 ]; then ok "$u → 200 ($sz B)"; else bad "$u → $code ($sz B)"; fi
  done
done

echo "-- 2a. 无斜杠旧路径 301（/ → /en/；5 条 → /en/…；/en/products 308 规范化）"
for u in "/" "/products" "/solutions" "/projects" "/about" "/contact"; do
  r=$(curl -sS -m 20 -o /dev/null -w '%{http_code}|%{redirect_url}' "$BASEHOST$u")
  c="${r%%|*}"; loc="${r##*|}"
  if [ "$c" = "301" ] || [ "$c" = "308" ]; then ok "$u → $c → $loc"; else bad "$u → $c (loc=$loc，期望 301)"; fi
done
r=$(curl -sS -m 20 -o /dev/null -w '%{http_code}|%{redirect_url}' "$BASEHOST/en/products")
c="${r%%|*}"; loc="${r##*|}"
if [ "$c" = "308" ] || [ "$c" = "301" ]; then ok "/en/products → $c → $loc（尾斜杠规范化）"; else bad "/en/products → $c (loc=$loc)"; fi

echo "-- 2b. 带尾斜杠旧路径变体（TS_FIX=1 期望 301 到 /en/…/；TS_FIX=0 期望现状 404）"
for seg in products solutions projects about contact; do
  u="/$seg/"
  r=$(curl -sS -m 20 -o /dev/null -w '%{http_code}|%{redirect_url}' "$BASEHOST$u")
  c="${r%%|*}"; loc="${r##*|}"
  if [ "$TS_FIX" = "1" ]; then
    want="${BASEHOST}/en/${seg}/"
    if [ "$c" = "301" ] && [ "$loc" = "$want" ]; then ok "$u → 301 → $loc"
    elif [ "$c" = "301" ]; then bad "$u → 301，但落点 $loc ≠ 期望 $want"
    else bad "$u → $c（期望 301 → $want）"; fi
  else
    if [ "$c" = "404" ]; then info "$u → 404（部署前现状，符合 TS_FIX=0）"; else info "$u → $c（部署前现状与记录不同，请核对）"; fi
  fi
done

echo "-- 3. 未知路径必须真 404"
for u in "/must-404-$(date +%s)" "/en/must-404"; do
  c=$(curl -sS -m 20 -o "$TMP" -w '%{http_code}' "$BASEHOST$u")
  if [ "$c" = "404" ]; then ok "$u → 404"; else bad "$u → $c（期望 404）"; fi
done

echo "-- 4. IndexNow key 文件（no-cache/no-store + 每次新随机参数 + 失败重试一次；回退态以源站为准）"
judge_absent() { # judge_absent <host> <标签>：首判 404 即成立；否则换新随机参数重试一次（2s 间隔）
  local host="$1" lbl="$2" i r c s
  for i in 1 2; do
    r=$(probe_key "$host" 1); c="${r%%|*}"; s="${r##*|}"
    if [ "$c" = "404" ]; then
      info "$lbl$KEY_FILE 首次（随机参数 $i/2）即 404，cf-cache-status=$(hdr cf-cache-status) age=$(hdr age)"
      return 0
    fi
    info "$lbl$KEY_FILE 第 $i/2 次 → $c ($s B)；cf-cache-status=$(hdr cf-cache-status) age=$(hdr age)"
    [ "$i" = "2" ] || sleep 2
  done
  LAST_C="$c"; LAST_S="$s"
  return 1
}

if [ "$MODE" = "no-key" ]; then
  if [ -n "$ORIGIN_HOST" ]; then
    if judge_absent "$ORIGIN_HOST" "源站 "; then
      ok "$KEY_FILE 在部署源站为 404（回退态唯一预期差异，符合）"
      r=$(probe_key "$BASEHOST" 1); c="${r%%|*}"; s="${r##*|}"
      if [ "$c" = "404" ]; then
        ok "自定义域 $BASEHOST 同步为 404"
      else
        info "自定义域仍 $c ($s B, cf-cache-status=$(hdr cf-cache-status), age=$(hdr age))＝CDN 缓存层陈旧副本；判定以源站为准，不计 FAIL（要对外立即一致需 purge 或等 TTL）"
      fi
    else
      bad "$KEY_FILE 在部署源站仍存在（$LAST_C / $LAST_S B，回退不完整）"
    fi
  else
    if judge_absent "$BASEHOST" "自定义域 "; then
      ok "$KEY_FILE → 404（回退态唯一预期差异，符合）"
    else
      bad "$KEY_FILE → $LAST_C（回退态期望 404；未给 ORIGIN_HOST，无法区分源站与缓存层）"
    fi
  fi
else
  K_CODE=""; K_SIZE=""; K_SHA=""
  for i in 1 2; do
    r=$(probe_key "$BASEHOST" 1); K_CODE="${r%%|*}"; K_SIZE="${r##*|}"
    if [ "$K_CODE" = "200" ] && [ "${K_SIZE:-0}" -eq 32 ]; then
      K_SHA=$(sha256sum "$TMP" | cut -d' ' -f1)
      [ "$K_SHA" = "$KEY_SHA" ] && break
    fi
    [ "$i" = "2" ] || { info "key 首取未达 200/32/sha（$K_CODE / ${K_SIZE:-0} B / ${K_SHA:-未算}），2s 后换新随机参数重试"; sleep 2; }
  done
  if [ "$K_CODE" = "200" ] && [ "${K_SIZE:-0}" -eq 32 ]; then
    ok "$KEY_FILE → 200 ($K_SIZE B, cf-cache-status=$(hdr cf-cache-status), age=$(hdr age))"
  else
    bad "$KEY_FILE → $K_CODE (${K_SIZE:-0} B，期望 200/32)"
    if [ -n "$ORIGIN_HOST" ]; then
      r=$(probe_key "$ORIGIN_HOST" 1); info "源站对照：$ORIGIN_HOST$KEY_FILE → ${r%%|*} (${r##*|} B)"
    fi
  fi
  if [ -n "$K_SHA" ]; then
    if [ "$K_SHA" = "$KEY_SHA" ]; then ok "key 内容 sha256 一致 ($K_SHA)"; else bad "key sha256 不符（$K_SHA，期望 $KEY_SHA）"; fi
  fi
fi

echo "-- 5. canonical 自指（v4：线上规范形态=带尾斜杠；canonical 宿主取 CANON_HOST=$CANON_HOST）"
for u in "/en/products/" "/zh/contact/" "/en/"; do
  # v4(2026-12-21): 尾斜杠修复已上线，canonical 规范形态为带尾斜杠，故期望取原样 $u
  want="${CANON_HOST}${u}"; html=$(curl -sSL -m 20 "$BASEHOST$u")
  case "$html" in
    *"rel=\"canonical\" href=\"${want}\""*) ok "$u canonical 自指 → ${want}" ;;
    *) bad "$u canonical 不符（期望 ${want}）" ;;
  esac
done

echo "-- 6. 询盘号码（新号在位、旧号零残留；号码在 JS bundle 里，HTML 不可见）"
html=$(curl -sSL -m 20 "$BASEHOST/en/")
js=$(printf '%s' "$html" | grep -o '/assets/index-[^"]*\.js' | head -1)
if [ -z "$js" ]; then bad "未能从 /en/ HTML 定位主 bundle"; else
  curl -sSL -m 30 "$BASEHOST$js" -o "$TMP2"
  n=$(grep -o "$NEW_TEL" "$TMP2" | wc -l); o=$(grep -o "$OLD_TEL" "$TMP2" | wc -l)
  if [ "$n" -ge 1 ]; then ok "新号 $NEW_TEL 在 $js 出现 $n 次"; else bad "新号 $NEW_TEL 未出现在 $js"; fi
  if [ "$o" -eq 0 ]; then ok "旧号 $OLD_TEL 零残留"; else bad "旧号 $OLD_TEL 残留 $o 次"; fi
fi

if [ "$SNAP" = "1" ]; then
  echo "-- 7. 内容快照：/en/ HTML 的 sha256 + 字节数均与基线一致（防「回退→恢复」后内容漂移）"
  r=$(curl -sSL -m 25 -o "$TMP2" -w '%{http_code}|%{size_download}' "$BASEHOST/en/")
  code="${r%%|*}"; sz="${r##*|}"
  got=$(sha256sum "$TMP2" | cut -d' ' -f1)
  if [ "$code" = "200" ] && [ "$got" = "$EXPECT_HTML_SHA" ]; then
    ok "/en/ HTML → 200, ${sz} B, sha256 ${got}（与基线一致）"
  else
    bad "/en/ HTML → $code, ${sz} B, sha256 ${got}（基线 ${EXPECT_HTML_SHA}）"
  fi
fi

EL=$(( $(date +%s) - T0 ))
echo "-- 汇总：PASS=$PASSES FAIL=$FAILS 耗时=${EL}s"
if [ "$FAILS" -gt 0 ]; then echo "== RESULT: FAIL =="; exit 1; else echo "== RESULT: PASS =="; exit 0; fi
