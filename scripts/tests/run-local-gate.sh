#!/bin/bash
# 本地跑通统一门禁：对 **本地构建产物**（不是线上）跑三件套
#   ① drill_check_v4.sh —— 唯一判据，期望 34 PASS / 0 FAIL（期望值取自 scripts/gate-expected.sh）
#   ② post-deploy-gate.sh —— 部署后门禁（重定向矩阵 / sitemap / og 四件套 / build manifest）
#   ③ verify-production.sh —— 冒烟自检（含 canonical 精确断言与 og 文件字节校验）
#
# 用法: bash scripts/tests/run-local-gate.sh [dist_dir]
#   默认 dist_dir = dist-pages（先用 bash scripts/deploy-pages-v2.sh --build-only 构建，不会碰线上）
# 环境: GATE_LOG_DIR 日志落盘目录（默认 /tmp/gate-local-logs）
# 退出码: 0 = 三件套全过且 drill 恰为 34 PASS / 0 FAIL
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
. "$ROOT/scripts/gate-expected.sh"
. "$ROOT/scripts/tests/lib-emulator.sh"
cd "$ROOT"

DIST="${1:-$ROOT/dist-pages}"
LOGD="${GATE_LOG_DIR:-/tmp/gate-local-logs}"
mkdir -p "$LOGD"

[ -d "$DIST" ] || { echo "❌ 找不到本地产物目录 $DIST（先跑 bash scripts/deploy-pages-v2.sh --build-only）"; exit 2; }
[ -f "$DIST/_build.json" ] || { echo "❌ $DIST/_build.json 缺失（build manifest 未生成，先跑 deploy-pages-v2.sh --build-only）"; exit 2; }

PORT=$(emu_port)
BASE="http://127.0.0.1:$PORT"
SAMPLE_SHA=$(sha256sum "$DIST/en/index.html" | cut -d' ' -f1)
EXPECT_COMMIT=$(python3 -c 'import json,sys;print(json.load(open(sys.argv[1]))["commit"])' "$DIST/_build.json")

emu_start "$DIST" "$PORT" || exit 2
trap 'emu_stop "$EMU_PID"' EXIT

echo "== 本地门禁  dist=$DIST  base=$BASE  sample_canon_host=$GATE_SITE_HOST =="

echo
echo "== ① drill_check_v4.sh（唯一判据：期望 $GATE_DRILL_PASS PASS / $GATE_EXPECT_FAIL FAIL）=="
BASEHOST="$BASE" CANON_HOST="$GATE_SITE_HOST" MODE=full TS_FIX=1 SNAP=1 \
  EXPECT_HTML_SHA="$SAMPLE_SHA" \
  bash scripts/drill_check_v4.sh 2>&1 | tee "$LOGD/drill_check_v4.log" | tail -3
drill_p=$(grep -o 'PASS=[0-9]*' "$LOGD/drill_check_v4.log" | tail -1 | cut -d= -f2)
drill_f=$(grep -o 'FAIL=[0-9]*' "$LOGD/drill_check_v4.log" | tail -1 | cut -d= -f2)

echo
echo "== ② post-deploy-gate.sh（部署后门禁）=="
EXPECT_COMMIT="$EXPECT_COMMIT" bash scripts/post-deploy-gate.sh "$BASE" 2>&1 \
  | tee "$LOGD/post-deploy-gate.log" | tail -4
gate_rc=${PIPESTATUS[0]}

echo
echo "== ③ verify-production.sh（冒烟自检）=="
bash scripts/verify-production.sh "$BASE" 2>&1 | tee "$LOGD/verify-production.log" | tail -3
ver_rc=${PIPESTATUS[0]}

echo
echo "== 汇总 =="
echo "drill: PASS=${drill_p:-?} FAIL=${drill_f:-?}（期望 $GATE_DRILL_PASS / $GATE_EXPECT_FAIL）"
echo "post-deploy-gate rc=$gate_rc   verify-production rc=$ver_rc"
rc=0
if [ "${drill_p:-}" != "$GATE_DRILL_PASS" ] || [ "${drill_f:-}" != "$GATE_EXPECT_FAIL" ]; then
  echo "❌ drill 计数与期望不符（见 $LOGD/drill_check_v4.log）"; rc=1
fi
[ "$gate_rc" = "0" ] || { echo "❌ post-deploy-gate 有失败项"; rc=1; }
[ "$ver_rc" = "0" ] || { echo "❌ verify-production 有失败项"; rc=1; }
if [ "$rc" = "0" ]; then echo "== RESULT: PASS（drill $drill_p/$drill_f，两道门禁全绿）=="; else echo "== RESULT: FAIL =="; fi
echo "日志: $LOGD"
exit $rc
