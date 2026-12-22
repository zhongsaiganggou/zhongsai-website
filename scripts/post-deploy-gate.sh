#!/bin/bash
# 站点B **部署后门禁**（P1-3 + P1-4③ 的对外可核部分）
#
# 覆盖 QC 报告里「部署后零门禁」的三块区域，任一不过即 FAIL（不是警告、不降级成 INFO）：
#   组 1  _redirects 301 矩阵：5 条带尾斜杠旧路径逐条 301 → /en/<seg>/（路径 = drill_check_v4.sh §2b 同一组，
#          清单来自 scripts/gate-expected.sh 的 GATE_LEGACY_TRAILING_SEGS，不另造）
#   组 2  sitemap.xml：200 + loc 条数 = 12 + 每条 loc 带尾斜杠 + x-default 12 条
#   组 3  og 四件套：12 个语言页每页 og:image / og:image:width / og:image:height / twitter:image 齐全且 URL 一致
#   组 4  build manifest 已随产物发布（P1-4③）：/_build.json 200、结构完整、commit 与期望一致
#
# 用法: bash scripts/post-deploy-gate.sh [base_url]
#   EXPECT_COMMIT=<sha>  bash scripts/post-deploy-gate.sh   # 断言线上 manifest 的 commit == 该 sha（CI 传 github.sha）
# 退出码: 0 = 全过；1 = 有失败项
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=scripts/gate-expected.sh
. "$ROOT/scripts/gate-expected.sh"
# shellcheck source=scripts/gate-lib.sh
. "$ROOT/scripts/gate-lib.sh"

BASE="${1:-$GATE_SITE_HOST}"
EXPECT_COMMIT="${EXPECT_COMMIT:-}"
FAIL=0
PASS=0
ok()  { echo "  ✓ $1"; PASS=$((PASS+1)); }
bad() { echo "  ✗ $1"; FAIL=$((FAIL+1)); }
info(){ echo "  · $1"; }

echo "== 部署后门禁 == base=$BASE  $(date -Iseconds)"

echo "── 组 1. 旧路径 301 矩阵（带尾斜杠变体，期望 $BASE/en/<seg>/） ──"
for seg in $GATE_LEGACY_TRAILING_SEGS; do
  u="/$seg/"
  want="$BASE/en/${seg}/"
  r=$(curl -sS -m 25 -o /dev/null -w '%{http_code}|%{redirect_url}' "$BASE$u")
  c="${r%%|*}"; loc="${r#*|}"
  if [ "$c" = "301" ] && [ "$loc" = "$want" ]; then
    ok "$u → 301 → $loc"
  elif [ "$c" = "301" ]; then
    bad "$u → 301，但落点 $loc ≠ 期望 $want"
  else
    bad "$u → $c（期望 301 → $want；落点 $loc）"
  fi
done

echo "── 组 2. sitemap.xml ──"
sm=$(curl -sSL -m 30 -w '\n%{http_code}' "$BASE/sitemap.xml")
sm_code=$(printf '%s' "$sm" | tail -1)
sm_body=$(printf '%s' "$sm" | sed '$d')
if [ "$sm_code" = "200" ]; then
  ok "sitemap.xml → 200"
  if reason=$(gate_sitemap_verdict "sitemap.xml" "$sm_body"); then
    ok "sitemap.xml loc 全部带尾斜杠（$GATE_SITEMAP_LOC_COUNT 条 / x-default $GATE_SITEMAP_XDEFAULT_COUNT 条）"
  else
    bad "sitemap.xml 结构不符：${reason:-原因未取到}"
  fi
else
  bad "sitemap.xml → HTTP $sm_code（期望 200）"
  bad "sitemap.xml 结构未校验（页面取不到）"
fi

echo "── 组 3. og 分享图四件套（12 个语言页逐页判定） ──"
for lang in $GATE_LANGS; do
  for seg in "" $GATE_PAGE_SEGS; do
    p=$(gate_expect_path "$lang" "$seg")
    html=$(curl -sSL -m 30 "$BASE$p")
    if reason=$(gate_og_verdict "$p" "$html"); then
      ok "$p og 四件套齐全"
    else
      bad "${reason:-$p og 四件套判定失败}"
    fi
  done
done

echo "── 组 4. build manifest 已随产物发布（P1-4③） ──"
mf=$(curl -sSL -m 30 -w '\n%{http_code}' "$BASE/_build.json")
mf_code=$(printf '%s' "$mf" | tail -1)
mf_body=$(printf '%s' "$mf" | sed '$d')
if [ "$mf_code" != "200" ]; then
  bad "/_build.json → HTTP $mf_code（期望 200，构建 manifest 未随产物发布）"
else
  if printf '%s' "$mf_body" | python3 -c '
import json,sys
d=json.load(sys.stdin)
errs=[]
if not isinstance(d.get("commit"),str) or len(d["commit"])!=40: errs.append("commit 不是 40 位 sha")
if not isinstance(d.get("built_at"),str) or not d["built_at"].endswith("Z"): errs.append("built_at 缺失或非 UTC 形态")
files=d.get("files")
if not isinstance(files,list) or not files: errs.append("files 清单为空")
else:
    if d.get("file_count")!=len(files): errs.append("file_count(%s) != len(files)(%s)"%(d.get("file_count"),len(files)))
    for f in files:
        if set(("path","size","sha256"))-set(f): errs.append("条目缺字段: %r"%f); break
print("; ".join(errs))
sys.exit(1 if errs else 0)
' > /tmp/_gate_mf.err 2>&1
  then
    files_n=$(python3 -c 'import json,sys;d=json.load(open("/dev/stdin"));print(len(d["files"]))' <<<"$mf_body")
    commit=$(python3 -c 'import json,sys;print(json.load(sys.stdin)["commit"])' <<<"$mf_body")
    if [ -n "$EXPECT_COMMIT" ] && [ "$commit" != "$EXPECT_COMMIT" ]; then
      bad "/_build.json commit=$commit ≠ 期望 $EXPECT_COMMIT（线上产物与期望提交不一致）"
    elif [ -n "$EXPECT_COMMIT" ]; then
      ok "/_build.json commit=$commit（= 期望）file_count=$files_n"
    else
      ok "/_build.json 结构完整 commit=$commit file_count=$files_n（未给 EXPECT_COMMIT，仅验结构）"
      info "本次未断言 commit 等于期望值（调用方未传 EXPECT_COMMIT）"
    fi
  else
    bad "/_build.json 结构不符：$(tr '\n' ' ' < /tmp/_gate_mf.err)"
  fi
  rm -f /tmp/_gate_mf.err
fi

echo
echo "结果：通过 $PASS 项，失败 $FAIL 项"
# P2-3：期望条数取自 scripts/gate-expected.sh 的 GATE_POST_DEPLOY_PASS（本工具自己的真值，
# 与 verify-production / drill 的条数不同，不得混用）。断言清单增减后不更新期望值即在此 FAIL。
if [ "$PASS" != "$GATE_POST_DEPLOY_PASS" ]; then
  echo "❌ PASS 条数 $PASS ≠ GATE_POST_DEPLOY_PASS=$GATE_POST_DEPLOY_PASS（断言清单变了就要同批改 gate-expected.sh）"
  FAIL=$((FAIL+1))
fi
if [ "$FAIL" -gt 0 ]; then echo "== RESULT: FAIL =="; exit 1; fi
echo "== RESULT: PASS =="
exit 0
