# scripts/tests/ —— 门禁的本地验证件

这些脚本**只用于本地验证门禁本身**，不参与部署，也不对线上发任何写请求。

| 文件 | 作用 |
|---|---|
| `run-local-gate.sh` | 在本地 Pages 仿真服务上跑齐三件套：`drill_check_v4.sh`（唯一判据，期望 34/0）+ `post-deploy-gate.sh` + `verify-production.sh` |
| `gate-selftest.sh` | 修复前 → 修复后 对照：C1（P1-1 前缀盲区）、C2（P1-2 og 图缺失）、C3（P1-6 v3 误报）+ C0（drill 字节冻结） |
| `negative-control.sh` | 逐项故意破坏，证明各门禁**确实会红**，且红在它该红的判据上 |
| `pages_emulator.py` | 本地 Pages 语义仿真：精确 `_redirects` 规则 → 状态码 + Location；目录缺尾斜杠 → 308；未命中 → 真实 404（`404.html` 正文） |
| `lib-emulator.sh` | 仿真服务的起停与端口分配（上面三个脚本共用） |
| `fixtures/pre-fix/verify-production-630f8d0a.sh` | **修复前**的 `verify-production.sh` 逐字副本（来自 `630f8d0a`，sha256 见文件头），只作对照用，不被任何流程调用 |

## 前置

```bash
bash scripts/deploy-pages-v2.sh --build-only   # 只构建到 dist-pages（含 _build.json），绝不部署
```

`--build-only` 要求**工作树干净**（P1-4② 的同一个护栏）：产物必须来自确定的 commit，`_build.json` 里记的就是它。

## 三条命令

```bash
bash scripts/tests/run-local-gate.sh       # 期望 == RESULT: PASS（drill 34/0，两道门禁全绿）
bash scripts/tests/gate-selftest.sh        # 期望 == RESULT: PASS（三条对照全部符合预期）
bash scripts/tests/negative-control.sh     # 期望 == RESULT: PASS（负对照全部按预期变红）
```

日志默认落 `/tmp/gate-local-logs`（可用 `GATE_LOG_DIR` 覆盖）。

## 口径与限制

- **形态**：canonical 是「带尾斜杠」形态，唯一判据是 `scripts/drill_check_v4.sh`（字节冻结）。理由与 v3 作废记录见 `scripts/GATES.md`。
- **仿真 ≠ 生产**：`pages_emulator.py` 复刻的是 Cloudflare Pages 的三条关键语义（精确规则 / 尾斜杠 308 / 真 404），不包含 CDN 缓存层、自定义域、WAF 等；本地全绿只证明**判据与产物自洽**，不替代一次真实部署后的 `post-deploy-gate.sh`。
- **样本 ≠ 线上字节**：本地重建的 `dist-pages` 来自同一份源码，但它与 `d6a96c6a` 那次部署的产物**不是逐字节相同**（Vite 资源 hash 会随构建环境变化）。因此 `d6a96c6a` 的文件清单只用作**路径级**基线，不能当作字节基线。
- `drill_check_v4.sh` 的 `/en/` HTML 快照断言需要 `EXPECT_HTML_SHA`；`run-local-gate.sh` 把它钉在**本地产物**的 `/en/index.html` 上（对外部生产跑时应钉在生产实测值）。
