#!/bin/bash
# 门禁自测（修复前 → 修复后 对照），覆盖三条 P1：
#   C0  drill_check_v4 字节完整性（唯一判据不能被悄悄改掉）
#   C1  P1-1 canonical「前缀匹配盲区」：同一份裸形态产物，修复前判 PASS（误过），修复后判 FAIL
#   C2  P1-2 og 文件缺失：同一份缺图产物，修复前判 PASS（误过），修复后判 FAIL
#   C3  P1-6 v3 期望（无尾斜杠）对健康样本误报 3 条 FAIL；v4 期望（带尾斜杠）34 PASS / 0 FAIL
#
# 用法: bash scripts/tests/gate-selftest.sh [healthy_dist_dir]
#   默认 healthy_dist_dir = dist-pages（= bash scripts/deploy-pages-v2.sh --build-only 的产物）
# 退出码: 0 = 全部对照符合预期；1 = 对照不符
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
. "$ROOT/scripts/gate-expected.sh"
. "$ROOT/scripts/tests/lib-emulator.sh"
cd "$ROOT"

SAMPLE="${1:-$ROOT/dist-pages}"
TMP=$(mktemp -d)
RCS=0
declare -a ROW

note() { echo "── $* ──"; }
verdict_row() { ROW+=("$1|$2|$3|$4"); }

[ -d "$SAMPLE" ] || { echo "❌ 找不到样本目录 $SAMPLE"; exit 2; }
echo "== 门禁自测  sample=$SAMPLE  tmp=$TMP =="

# ── C0 drill 字节冻结 ───────────────────────────────────────────────────────────
note "C0 drill_check_v4.sh 完整性（唯一判据）"
got_sha=$(sha256sum scripts/drill_check_v4.sh | cut -d' ' -f1)
if [ "$got_sha" = "$GATE_DRILL_V4_SHA256" ]; then
  echo "  ✓ drill_check_v4.sh sha256 = $got_sha（与冻结基线一致）"
  verdict_row C0 "drill 字节冻结" "一致" "PASS"
else
  echo "  ✗ drill_check_v4.sh sha256 = $got_sha（基线 $GATE_DRILL_V4_SHA256）"
  verdict_row C0 "drill 字节冻结" "不一致" "FAIL"
  RCS=1
fi

# ── C1 P1-1：canonical 前缀匹配盲区 ────────────────────────────────────────────
note "C1 P1-1 canonical 盲区：把全部 12 页 canonical 去掉尾斜杠（前缀匹配会命中）"
BARE="$TMP/bare"
cp -a "$SAMPLE" "$BARE"
sed -i -E 's#(rel="canonical" href="https?://[^"]*)/"#\1"#g' $(find "$BARE" -name index.html)
page="$BARE/en/products/index.html"
printf '  样本页 canonical 现状: %s\n' "$(grep -o '<link rel="canonical"[^>]*>' "$page")"

# 修复前判据（原脚本第 50 行原样，前缀匹配）
old_canon() { # <path> <html>
  printf '%s' "$2" | grep -q "rel=\"canonical\" href=\"https://zs-steelstructure.com${1%/}"
}
# 修复后判据（仓库现行 gate-lib.sh）
. "$ROOT/scripts/gate-lib.sh"
new_canon() { gate_canon_verdict "$1" "$2" "${GATE_SITE_HOST}${1%/}/"; }

html_bare=$(cat "$page")
html_ok=$(cat "$SAMPLE/en/products/index.html")
echo "  单页四象限（同一页两种形态 × 修复前后两套判据）："
for form in "带尾斜杠:$html_ok" "裸形态:$html_bare"; do
  label="${form%%:*}"; h="${form#*:}"
  if old_canon "/en/products/" "$h"; then o=PASS; else o=FAIL; fi
  if new_canon "/en/products/" "$h" > /dev/null; then n=PASS; else n=FAIL; fi
  echo "    $label → 修复前判据 $o ／ 修复后判据 $n"
done

PORT=$(emu_port)
emu_start "$BARE" "$PORT" || exit 2
bash scripts/tests/fixtures/pre-fix/verify-production-630f8d0a.sh "http://127.0.0.1:$PORT" > "$TMP/c1-old.log" 2>&1
rc_old=$?
bash scripts/verify-production.sh "http://127.0.0.1:$PORT" > "$TMP/c1-new.log" 2>&1
rc_new=$?
emu_stop "$EMU_PID"
cnt_new=$(grep -c 'canonical 判定失败' "$TMP/c1-new.log")
echo "  整脚本对照：修复前 exit=$rc_old（$(grep -o '失败 [0-9]* 项' "$TMP/c1-old.log" | tail -1)） 修复后 exit=$rc_new（canonical 判 FAIL $cnt_new 条）"
verdict_row C1 "P1-1 裸形态全是" "修复前 exit=$rc_old ／ 修复后 exit=$rc_new（$cnt_new 条 FAIL）" \
  "$( [ "$rc_old" = "0" ] && [ "$rc_new" = "1" ] && [ "$cnt_new" = "12" ] && echo PASS || echo FAIL )"
if [ "$rc_old" != "0" ] || [ "$rc_new" != "1" ] || [ "$cnt_new" != "12" ]; then RCS=1; fi

# ── C2 P1-2：og 图文件缺失 ─────────────────────────────────────────────────────
note "C2 P1-2 og 资源缺失：删掉产物里的 $GATE_OG_IMAGE_PATH，HTML 里的 og:image 字符串仍在"
NOOG="$TMP/noog"
cp -a "$SAMPLE" "$NOOG"
rm -f "$NOOG$GATE_OG_IMAGE_PATH"
PORT=$(emu_port)
emu_start "$NOOG" "$PORT" || exit 2
bash scripts/tests/fixtures/pre-fix/verify-production-630f8d0a.sh "http://127.0.0.1:$PORT" > "$TMP/c2-old.log" 2>&1
rc_old=$?
bash scripts/verify-production.sh "http://127.0.0.1:$PORT" > "$TMP/c2-new.log" 2>&1
rc_new=$?
emu_stop "$EMU_PID"
hit=$(grep -c 'og-cover.jpg 资源校验失败' "$TMP/c2-new.log")
echo "  整脚本对照：修复前 exit=$rc_old（原脚本无 og 资源断言，只有 meta 字符串断言） 修复后 exit=$rc_new（og 资源失败 $hit 条）"
verdict_row C2 "P1-2 og 图缺失" "修复前 exit=$rc_old ／ 修复后 exit=$rc_new（$hit 条 FAIL）" \
  "$( [ "$rc_old" = "0" ] && [ "$rc_new" = "1" ] && [ "$hit" -ge 1 ] && echo PASS || echo FAIL )"
if [ "$rc_old" != "0" ] || [ "$rc_new" != "1" ] || [ "$hit" -lt 1 ]; then RCS=1; fi

# ── C3 P1-6：v3 期望对健康样本误报 ─────────────────────────────────────────────
note "C3 P1-6 v3 期望（无尾斜杠 canonical）对健康样本误报；v4（带尾斜杠）全绿"
PORT=$(emu_port)
emu_start "$SAMPLE" "$PORT" || exit 2
BASE="http://127.0.0.1:$PORT"
SAMPLE_SHA=$(sha256sum "$SAMPLE/en/index.html" | cut -d' ' -f1)
# 把 v4 的第 5 组期望改回 v3 形态（去掉尾斜杠），复现 v3 误杀
sed 's#want="${CANON_HOST}${u}"#want="${CANON_HOST}${u%/}"#' scripts/drill_check_v4.sh > "$TMP/drill_v3_replica.sh"
BASEHOST="$BASE" CANON_HOST="$GATE_SITE_HOST" MODE=full TS_FIX=1 SNAP=1 EXPECT_HTML_SHA="$SAMPLE_SHA" \
  bash "$TMP/drill_v3_replica.sh" > "$TMP/c3-v3.log" 2>&1
v3p=$(grep -o 'PASS=[0-9]*' "$TMP/c3-v3.log" | tail -1 | cut -d= -f2)
v3f=$(grep -o 'FAIL=[0-9]*' "$TMP/c3-v3.log" | tail -1 | cut -d= -f2)
BASEHOST="$BASE" CANON_HOST="$GATE_SITE_HOST" MODE=full TS_FIX=1 SNAP=1 EXPECT_HTML_SHA="$SAMPLE_SHA" \
  bash scripts/drill_check_v4.sh > "$TMP/c3-v4.log" 2>&1
v4p=$(grep -o 'PASS=[0-9]*' "$TMP/c3-v4.log" | tail -1 | cut -d= -f2)
v4f=$(grep -o 'FAIL=[0-9]*' "$TMP/c3-v4.log" | tail -1 | cut -d= -f2)
echo "  v3 期望（无尾斜杠）→ PASS=$v3p FAIL=$v3f（$(grep -c 'canonical 不符' "$TMP/c3-v3.log") 条 canonical 误报）"
echo "  v4 期望（带尾斜杠）→ PASS=$v4p FAIL=$v4f（drill 期望条数 $GATE_DRILL_PASS/$GATE_EXPECT_FAIL）"
emu_stop "$EMU_PID"
verdict_row C3 "P1-6 v3 误报" "v3 $v3p/$v3f ／ v4 $v4p/$v4f" \
  "$( [ "$v3f" = "3" ] && [ "$v4p" = "$GATE_DRILL_PASS" ] && [ "$v4f" = "$GATE_EXPECT_FAIL" ] && echo PASS || echo FAIL )"
if [ "$v3f" != "3" ] || [ "$v4p" != "$GATE_DRILL_PASS" ] || [ "$v4f" != "$GATE_EXPECT_FAIL" ]; then RCS=1; fi

# ── 汇总 ──────────────────────────────────────────────────────────────────────
echo
echo "== 对照汇总（修复前 → 修复后） =="
printf '%-4s %-22s %-58s %s\n' "ID" "项" "证据" "判定"
for r in "${ROW[@]}"; do printf '%-4s %-22s %-58s %s\n' "$(echo "$r" | cut -d'|' -f1)" "$(echo "$r" | cut -d'|' -f2)" "$(echo "$r" | cut -d'|' -f3)" "$(echo "$r" | cut -d'|' -f4)"; done
echo "日志目录: $TMP"
if [ "$RCS" = "0" ]; then echo "== RESULT: PASS（三条对照全部符合预期）=="; else echo "== RESULT: FAIL =="; fi
exit $RCS
