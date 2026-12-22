#!/bin/bash
# 站点B 门禁期望值的**唯一定义源**（P1-6：部署期 / 部署后 / drill 三方共用同一份期望）。
#
# 改动原则：期望值只在本文件里出现一次。verify-production.sh、post-deploy-gate.sh、
# deploy-pages-v2.sh 都 source 本文件，不要在脚本里再硬编码一份路径/形态/条数。
# drill_check_v4.sh 是判据本体（字节级冻结，见 scripts/GATES.md），它硬编码的那一组
# 路径由 scripts/tests/gate-selftest.sh 与本办法比对，防止两边漂移。
#
# 形态定义（P1-6③）：canonical = 带尾斜杠规范形态。
# 期望条数按工具分名（P2-3，2026-12-22）：三个门禁断言数不同，不许再用一个「统一 34」冒充全部。
#   GATE_VERIFY_PASS       scripts/verify-production.sh  全过时的 PASS 条数
#   GATE_POST_DEPLOY_PASS  scripts/post-deploy-gate.sh   全过时的 PASS 条数
#   GATE_DRILL_PASS        scripts/drill_check_v4.sh     全过时的 PASS 条数（冻结判据本体）
# 这三个数被消费方读回当真值：verify-production.sh / post-deploy-gate.sh 结尾会断言自身
# PASS 条数等于这里的值（改了断言清单就必须同批改这里），build-manifest.py 把它们分别写进
# 对外发布的 _build.json（不再把 34 当成「统一期望」发给外部）。

# 站点生产域（canonical / sitemap / og:image 里出现的宿主）
GATE_SITE_HOST="https://zs-steelstructure.com"

# 语言与页面集合：2 语言 × (首页 + 5 个栏目) = 12 个语言化 URL
GATE_LANGS="en zh"
GATE_PAGE_SEGS="products solutions projects about contact"

# 部署期自检覆盖的 10 个栏目页目录（= 12 个 URL 去掉两个首页）
GATE_DEPLOY_DIRS="en/about en/contact en/products en/projects en/solutions zh/about zh/contact zh/products zh/projects zh/solutions"

# 旧路径重定向矩阵（口径 = drill_check_v4.sh 第 2 组，不另造清单）
#   裸形态：/products → 301 → /en/products（随后由 Pages 尾斜杠规范化 308）
#   带尾斜杠变体：/products/ → 301 → /en/products/（一跳直达最终 200 地址）
GATE_LEGACY_BARE_SEGS="products solutions projects about contact"
GATE_LEGACY_TRAILING_SEGS="products solutions projects about contact"

# canonical 期望形态 + 三个门禁各自的期望条数（分名，不得混用）
GATE_CANON_FORM="trailing-slash"
GATE_VERIFY_PASS=56
GATE_POST_DEPLOY_PASS=20
GATE_DRILL_PASS=34
GATE_EXPECT_FAIL=0

# 站级分享图（站点B 生产实测值：1200×630，138,780 B）
GATE_OG_IMAGE_PATH="/images/og-cover.jpg"
GATE_OG_WIDTH=1200
GATE_OG_HEIGHT=630
GATE_OG_SIZE=138780
GATE_OG_SHA256="c6f15f700171025f1d11475b0a196ff227a88dd0eca651277914b603cd2a6236"

# sitemap.xml 期望结构：12 条 url / 12 条 x-default，所有 loc 带尾斜杠
GATE_SITEMAP_LOC_COUNT=12
GATE_SITEMAP_XDEFAULT_COUNT=12

# drill_check_v4.sh 的冻结标识（唯一判据的字节基线，自测会校验）
GATE_DRILL_V4_SHA256="3dce9485850cf9b206d6e12e2a391940e687c5b04a6e33ebe4bada767c014d0d"
