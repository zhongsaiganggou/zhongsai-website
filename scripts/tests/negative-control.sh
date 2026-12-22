#!/bin/bash
# 负对照：证明门禁**真的会红**，不是只会打 ✓。
#
# 做法：拿一份真实构建产物（默认 dist-pages）复制出 N 份，每份只故意破坏一处，
# 然后对本地 Pages 仿真服务跑对应门禁，断言「退出码非 0」且日志里出现**该条判据**的具体失败行——
# 如果只是随便红、红的不是那条判据，同样算本用例不成立。
#
# 用例矩阵：
#   N0 原样        三件套全绿（基线：证明红灯来自破坏，不是来自脚本本身）    期望 rc 0/0/0
#   N1 _redirects  把 /products/ 的规则从 301 改成 302                       期望 post rc≠0（P1-3①）+ drill §2b rc≠0
#   N2 sitemap     删掉一条 loc 的尾斜杠                                     期望 post rc≠0（P1-3②）
#   N3 canonical   12 个页面的 canonical 全改成裸形态（无尾斜杠）             期望 verify rc≠0（P1-1）+ drill §5 rc≠0
#   N4 og 文件     删掉 images/og-cover.jpg                                  期望 verify rc≠0（P1-2：取文件比字节，不是查标签）
#   N5 og 老标签   只删某一页的 og:image 标签（文件还在）                      期望 post rc≠0（P1-3③ 四件套）
#   N6 manifest    删掉 _build.json                                         期望 post rc≠0（P1-4③ manifest 随产物发布）
#
# 注意：仿真器在**启动时**读入 _redirects，所以每个用例的破坏必须在启动仿真服务之前做完。
#
# 用法: bash scripts/tests/negative-control.sh [dist_dir]
# 退出码: 0 = 全部用例符合预期（该红的红了、且红在该红的判据上）
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
. "$ROOT/scripts/gate-expected.sh"
. "$ROOT/scripts/tests/lib-emulator.sh"
cd "$ROOT" || exit 2

DIST="${1:-$ROOT/dist-pages}"
LOGD="${GATE_LOG_DIR:-/tmp/gate-local-logs}"
mkdir -p "$LOGD"

[ -d "$DIST" ] || { echo "❌ 找不到本地产物目录 $DIST"; exit 2; }
[ -f "$DIST/_build.json" ] || { echo "❌ $DIST/_build.json 缺失（先跑 bash scripts/deploy-pages-v2.sh --build-only）"; exit 2; }

TMP=$(mktemp -d)
ROWS_FILE="$TMP/rows.txt"; : > "$ROWS_FILE"
EMU_PID=""
cleanup() { [ -n "$EMU_PID" ] && kill "$EMU_PID" 2>/dev/null; rm -rf "$TMP"; }
trap cleanup EXIT

# 产物自己的 commit：post-deploy-gate 需要 EXPECT_COMMIT 才能断言 manifest 一致性。
# 破坏用例里也用同一个真值，避免「commit 不符」这种无关失败混进来冒充目标判据。
REAL_COMMIT=$(python3 -c 'import json,sys;print(json.load(open(sys.argv[1]))["commit"])' "$DIST/_build.json")

PASS=0
BAD=0

case_prep() { # case_prep <name> —— 只复制，不起服务（破坏要在起服务之前做）
  CASE_DIR="$TMP/$1"
  mkdir -p "$CASE_DIR"
  cp -a "$DIST/." "$CASE_DIR/"
  PORT=$(emu_port)
  BASE="http://127.0.0.1:$PORT"
  echo "▶ 用例 $1（base=$BASE）"
}
case_serve() { emu_start "$CASE_DIR" "$PORT" || exit 2; }
case_end()   { emu_stop "$EMU_PID"; EMU_PID=""; }

# 跑一道门禁，日志落盘，返回退出码
run_gate() { # run_gate <post|verify|drill> <logfile>
  local g="$1" log="$2" sha
  sha=$(sha256sum "$CASE_DIR/en/index.html" | cut -d' ' -f1)
  case "$g" in
    post)   EXPECT_COMMIT="$REAL_COMMIT" bash scripts/post-deploy-gate.sh "$BASE" > "$log" 2>&1 ; return $? ;;
    verify) bash scripts/verify-production.sh "$BASE" > "$log" 2>&1 ; return $? ;;
    drill)  BASEHOST="$BASE" CANON_HOST="$GATE_SITE_HOST" MODE=full TS_FIX=1 SNAP=1 \
              EXPECT_HTML_SHA="$sha" bash scripts/drill_check_v4.sh > "$log" 2>&1 ; return $? ;;
            # 注：EXPECT_HTML_SHA 钉在当前用例自己的 /en/ HTML 上，让 drill §7 快照断言不受本用例影响，
            #     这样 drill 一旦红，红的就只能是本用例要打的那条判据（§2b 重定向 / §5 canonical）。
  esac
}

# 断言：rc 符合预期，且日志里出现该条判据的失败行
expect() { # expect <id> <gate> <want_rc:0|1> <marker> <项>
  local id="$1" gate="$2" want="$3" marker="$4" what="$5" rc=0 hit judge rcword
  run_gate "$gate" "$LOGD/neg-$id-$gate.txt" || rc=1
  hit="未出现"; grep -qF "$marker" "$LOGD/neg-$id-$gate.txt" && hit="已出现"
  if [ "$rc" = "$want" ] && [ "$hit" = "已出现" ]; then judge="符合预期"; PASS=$((PASS+1))
  else judge="不符合预期"; BAD=$((BAD+1)); fi
  [ "$rc" = "1" ] && rcword="红(1)" || rcword="绿(0)"
  printf "  · %-6s rc=%s（期望 %s） 失败行「%s」%s → %s\n" "$gate" "$rcword" "$want" "$marker" "$hit" "$judge"
  printf '%s|%s|%s|%s|%s\n' "$id" "$what" "$gate rc=$rcword 期望=$want" "「$marker」$hit" "$judge" >> "$ROWS_FILE"
}

expect_green() { # expect_green <id> <gate> <说明>
  local rc=0
  run_gate "$2" "$LOGD/neg-$1-$2.txt" || rc=1
  if [ "$rc" = "0" ]; then
    PASS=$((PASS+1)); printf '  · %-6s rc=绿(0) → 符合预期（基线不报红）\n' "$2"
    printf '%s|%s|%s|%s|%s\n' "$1" "$3" "$2 rc=绿(0)" "无 FAIL 行" "符合预期" >> "$ROWS_FILE"
  else
    BAD=$((BAD+1)); printf '  · %-6s rc=红(1) → 不符合预期（基线该绿）\n' "$2"
    printf '%s|%s|%s|%s|%s\n' "$1" "$3" "$2 rc=红(1)" "有 FAIL 行，见日志" "不符合预期" >> "$ROWS_FILE"
  fi
}

# ── N0 基线：原样不得报红 ───────────────────────────────────────────────────
case_prep N0-baseline; case_serve
expect_green N0 post "原样样本"
expect_green N0 verify "原样样本"
expect_green N0 drill "原样样本"
case_end

# ── N1 _redirects 状态码被改（P1-3①） ─────────────────────────────────────
case_prep N1-redirects
sed -i 's#^/products/.*$#/products/   /en/products/  302#' "$CASE_DIR/_redirects"
grep -n '^/products/' "$CASE_DIR/_redirects"
case_serve
expect N1 post 1 '→ 302（期望 301' 'P1-3① 带尾斜杠旧路径 301 矩阵'
expect N1 drill 1 '→ 302（期望 301' 'P1-3① 同上，drill §2b 同步红'
case_end

# ── N2 sitemap loc 掉尾斜杠（P1-3②） ──────────────────────────────────────
case_prep N2-sitemap
python3 - "$CASE_DIR/sitemap.xml" <<'PY'
import sys, re
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
s2, n = re.subn(r'<loc>https://zs-steelstructure\.com/en/products/</loc>',
                '<loc>https://zs-steelstructure.com/en/products</loc>', s)
open(p, 'w', encoding='utf-8').write(s2)
print("修改 loc 条数:", n)
PY
case_serve
expect N2 post 1 '有 loc 未带尾斜杠' 'P1-3② sitemap loc 全带尾斜杠'
case_end

# ── N3 canonical 退回裸形态（P1-1） ───────────────────────────────────────
case_prep N3-canonical-bare
n=$(find "$CASE_DIR" -name index.html | wc -l)
find "$CASE_DIR" -name index.html -exec sed -i -E 's#(rel="canonical" href="https?://[^"]*)/"#\1"#g' {} +
echo "改后 /en/products/ 的 canonical 行：$(grep -o 'rel="canonical" href="[^"]*"' "$CASE_DIR/en/products/index.html" | head -1)（共 $n 个 index.html）"
case_serve
expect N3 verify 1 'canonical 判定失败' 'P1-1 canonical 逐条精确断言'
expect N3 drill 1 'canonical 不符' 'P1-1 同上，drill §5 canonical 自指同步红'
case_end

# ── N4 og 文件被删（P1-2） ────────────────────────────────────────────────
case_prep N4-og-file-missing
rm -f "$CASE_DIR$GATE_OG_IMAGE_PATH"
echo "已删除 $CASE_DIR$GATE_OG_IMAGE_PATH"
case_serve
expect N4 verify 1 'og-cover.jpg → HTTP 404' 'P1-2 og 图片取文件比字节'
case_end

# ── N5 单页 og:image 标签缺失（P1-3③） ───────────────────────────────────
case_prep N5-og-tag-missing
before=$(grep -c 'property="og:image" content=' "$CASE_DIR/zh/contact/index.html")
grep -v 'property="og:image" content=' "$CASE_DIR/zh/contact/index.html" > "$CASE_DIR/zh/contact/index.html.new"
mv "$CASE_DIR/zh/contact/index.html.new" "$CASE_DIR/zh/contact/index.html"
after=$(grep -c 'property="og:image" content=' "$CASE_DIR/zh/contact/index.html")
echo "已删除 /zh/contact/ 的 og:image 标签：$before → $after 条（图片文件仍在）"
case_serve
expect N5 post 1 '分享图四件套缺项' 'P1-3③ og 四件套齐全'
case_end

# ── N6 build manifest 未随产物（P1-4③） ──────────────────────────────────
case_prep N6-manifest-missing
rm -f "$CASE_DIR/_build.json"
echo "已删除 $CASE_DIR/_build.json"
case_serve
expect N6 post 1 '构建 manifest 未随产物发布' 'P1-4③ build manifest 随产物发布'
case_end

# ── 汇总 ──────────────────────────────────────────────────────────────────
echo
echo "== 用例矩阵（ID|项|门禁退出码|关键失败行|判定）=="
cat "$ROWS_FILE"
echo
echo "断言通过 $PASS 项，不符合预期 $BAD 项"
if [ "$BAD" -gt 0 ]; then echo "== RESULT: FAIL =="; exit 1; fi
echo "== RESULT: PASS（负对照全部按预期变红）=="
echo "用例日志: $LOGD/neg-*.txt"
exit 0
