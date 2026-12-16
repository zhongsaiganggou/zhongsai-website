# ⚠️ 本仓库 main 分支源码滞后于线上生产 — 勿直接部署

数据截止：2026-12-16。

**线上生产**（Cloudflare Pages 项目 `zhongsai-website-miaoda`，当前部署 `2787f052-2806-4036-a76f-079d180d2aaf`）
运行的是 **v2 修复包源码**（12 语言页自指 canonical、hreflang、真 404、WhatsApp 统一 8613192007378 等，
对应 2026-12-13 版 v2 源码包 + IndexNow key）。

本仓库 main 当前仍是 Miaoda 工作区同步的**修复前版本**——从 main 构建并部署会**回退线上**：
canonical 会重新指向首页、旧 WhatsApp 号回归、软 404 回归。

本提交只落了**部署工具链与 IndexNow 配置**（scripts/deploy-pages-v2.sh、gen-route-html.mjs、
pages-postprocess.py、scripts/indexnow.mjs、public/<key>.txt），这些是生产部署链路的一部分。

**正确操作**：等待「repo-sync」分支把 v2 生产源码全量同步进 main（由工程侧基于实际部署过的
工作副本准备、组长推送核验）；在那之前，任何人都不要从本仓库 main 构建部署生产。
回滚参考：CF Pages 部署 `b34cc43b-94ac-42e2-85db-bbf12a241d82`（IndexNow 上线前）。
