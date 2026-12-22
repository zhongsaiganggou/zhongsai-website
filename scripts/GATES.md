# 站点B 门禁口径（唯一一份，2026-12-21）

> 本文件是站点B「怎么算过」的唯一书面定义。改期望值请只改 `scripts/gate-expected.sh`；
> 改判定强度请只改 `scripts/gate-lib.sh`。其他脚本一律 source 这两份，不准再硬编码第二套。

## 1. 唯一判据：drill_check_v4.sh

| 项 | 值 |
|---|---|
| 判据文件 | `scripts/drill_check_v4.sh`（字节冻结入库，与云盘原件一致） |
| sha256 | `3dce9485850cf9b206d6e12e2a391940e687c5b04a6e33ebe4bada767c014d0d` |
| 字节数 | 10,544 B |
| 期望结果 | **34 PASS / 0 FAIL** |
| 退出码 | 全过 = 0；任一 FAIL = 1 |

**形态口径：canonical 采用「带尾斜杠」规范形态**（例如 `https://zs-steelstructure.com/en/products/`）。
drill v4 第 5 组的三条 canonical 自指断言、第 2b 组的 5 条带尾斜杠旧路径 301，都按这个形态判定。

冻结说明：该文件按 QC 报告给定原件逐字入库，**一个字节都不改**。因此它内部第 59 行的
`echo "== 站点B 验收 v3 ..."` banner 仍写着 "v3" —— 那是历史遗留字符串，不代表它是 v3；
文件名、第 2 行与第 159 行的注释都写明这是 v4。改 banner 会破坏 sha256 冻结，
`scripts/tests/gate-selftest.sh` 的 C0 用例会因此报红。

## 2. v3 正式作废（原因与证据）

drill v3 期望的是「**无尾斜杠** canonical」（`want="${CANON_HOST}${u%/}"`）。这个期望与站点B 的真实形态相反：

- 站点B 在库的三个真实批次 `2787f052` / `ae5e5083` / `004f0e28` **全部是带尾斜杠形态**；
- 因此 v3 在健康生产上会把第 5 组三条 canonical 断言全判 FAIL → **31 PASS / 3 FAIL**（工程师 16:11 评论记录的原话即 31 PASS / 3 FAIL）；
- 这 3 条红是**形态差异**，不是故障；v4 把期望改回带尾斜杠后回到 34 / 0。

结论：v3 作废，**不再作为任何环境（生产 / 预览 / 本地）的判据**；`scripts/` 内不得再出现按无尾斜杠判 canonical 的脚本。
`scripts/tests/gate-selftest.sh` 的 C3 用例把 v3 的期望值在本机复刻成 `drill_v3_replica.sh`（只用于证明它会误报 3 条），
该复刻件只存在于临时目录，不入库。

## 3. 文件职责（一份期望，多处消费）

| 文件 | 职责 | 对应 P1 |
|---|---|---|
| `scripts/gate-expected.sh` | **唯一期望源**：宿主、语言、页面集合、旧路径矩阵、canonical 形态、期望条数、og 尺寸/字节/sha256、sitemap 条数、drill v4 sha256 | P1-6③ |
| `scripts/gate-lib.sh` | 判据实现（`gate_canon_verdict` / `gate_og_verdict` / `gate_http_bytes_verdict` / `gate_sitemap_verdict`），精确匹配 + 反向断言 + 计数断言 | P1-1、P1-2、P1-3 |
| `scripts/verify-production.sh` | 部署后冒烟自检：12 页 200、**canonical 逐条精确断言**、GTM/60+、真 404+noindex、key 文件、询盘号码、WebP、**og 文件字节校验** | P1-1、P1-2 |
| `scripts/post-deploy-gate.sh` | 部署后门禁：**旧路径 301 矩阵**、**sitemap 结构**、**og 四件套**、**build manifest**；任一不过 = FAIL（不打警告、不降级） | P1-3、P1-4③ |
| `scripts/deploy-pages-v2.sh` | 构建 + 部署期自检（canonical 精确、og 文件字节、`_redirects` 规则、manifest）、`--build-only` 本地构建、干净工作树门禁、`--allow-dirty` 才开 `--commit-dirty` | P1-2、P1-4②③、P1-6③ |
| `scripts/build-manifest.py` | 生成 `dist-pages/_build.json`：commit sha + 构建时间 + 文件清单（path/size/sha256）+ 门禁期望值 | P1-4③ |
| `.github/workflows/deploy.yml` | 只有 `github.ref == 'refs/heads/main'` 才进部署 job（tag 分支已于 2026-12-22 删除）；`npm ci --registry=https://registry.npmjs.org/ --replace-registry-host=always` 走官方源**且不改写 package-lock.json**（原 sed 改写步骤已删除）；上传 manifest artifact；部署后跑 `post-deploy-gate.sh` 并断言 commit == `github.sha` | P1-4①③、P2-2、P2-8 |
| `scripts/drill_check_v4.sh` | 冻结判据本体（34 断言） | P1-6① |
| `scripts/tests/*` | 本地门禁运行器 / 自测 / 负对照 / Pages 仿真 | 验收 |

## 4. 三处判据的等价关系

- **部署期**（`deploy-pages-v2.sh`）：对 `dist-pages` 文件系统断言 → canonical 精确 + og 字节 + `_redirects` 规则。
- **部署后**（`verify-production.sh` + `post-deploy-gate.sh`）：对线上 HTTP 断言 → 同上 + 301 矩阵 + sitemap + 四件套 + manifest。
- **drill**（`drill_check_v4.sh`）：对线上 HTTP 跑 34 条端到端断言。

三者共用 `gate-expected.sh` 的路径集合、形态与**各自的期望条数**，**不允许任一处出现第二套期望值**。

## 4.1 三个门禁的期望条数各自独立（2026-12-22 起）

| 门禁 | 常量 | 值 | 消费方式 |
|---|---|---|---|
| `verify-production.sh` | `GATE_VERIFY_PASS` | 56 | 脚本结尾断言自身 PASS 条数 == 该值 |
| `post-deploy-gate.sh` | `GATE_POST_DEPLOY_PASS` | 20 | 脚本结尾断言自身 PASS 条数 == 该值 |
| `drill_check_v4.sh` | `GATE_DRILL_PASS` | 34 | `run-local-gate.sh` / `gate-selftest.sh` 比对输出 |

起点是 QC 的 P2-3：旧版本只有一个 `GATE_EXPECT_PASS=34` 却被写成「统一门禁期望」，而
`build-manifest.py` 又把这个 34 原样写进对外发布的 `_build.json` —— 等于向外部声明一个与实际不符的口径。
现在 `_build.json` 的 `gate_expected` 分别发 `verify_pass` / `post_deploy_pass` / `drill_pass` / `expect_fail`
（数值型，来源 `scripts/gate-expected.sh`）。**改任一脚本的断言清单，必须同批改这里的对应常量**，
否则该脚本自身就会因条数不符而 FAIL（这是刻意的：宁可红，也不让发布出去的口径是错的）。

## 5. 怎么跑（本地，不碰线上）

```bash
bash scripts/deploy-pages-v2.sh --build-only     # 只构建到 dist-pages（含 _build.json），不部署
bash scripts/tests/run-local-gate.sh             # 仿真服务上跑 drill + 两道门禁，期望 drill 34/0
bash scripts/tests/gate-selftest.sh              # 修复前→修复后对照（P1-1 / P1-2 / P1-6）
bash scripts/tests/negative-control.sh           # 故意破坏，证明门禁会红
```

线上跑（**需要真在某台机器上打到生产域，本轮未执行**）：

```bash
bash scripts/verify-production.sh                        # 冒烟
EXPECT_COMMIT=<sha> bash scripts/post-deploy-gate.sh     # 部署后门禁
bash scripts/drill_check_v4.sh                           # 唯一判据，期望 34/0
```
