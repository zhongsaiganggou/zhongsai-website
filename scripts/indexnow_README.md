# IndexNow 变更集提交（站点A 运行层）— 运维说明

- 归属：SEO/GEO 智能优化工作台 · X4 GEO / 站点A `zhongsai-steelstructure.com`
- 建立：2026-12-16（组长批准的「全量一次 → 之后只报变更集」契约）
- 位置：VPS `/root/seo-probe/indexnow/`（持久，与沙箱无关）
- 状态：`/root/seo-probe/indexnow/site_a.state.json`（0644→0600，url→lastmod 映射 + 上次提交码）
- 日志：`/root/seo-probe/logs/indexnow.log`

## 契约

| 情形 | 行为 |
|---|---|
| 无状态文件 | 全量提交一次（first-run），成功后写状态 |
| 有状态文件 | diff：新增 ∪ lastmod 变化 ∪ 删除候选（404/410） |
| `--no-delete` | 不提交删除候选 |
| `--full` | 强制全量（仅迁移/改版例外） |
| 任何失败（网络/非 2xx/key 校验不过） | 只告警、exit 0、**不写状态** → 下轮自动重试，绝不阻塞发布 |
| sitemap 条数 < 上次状态 80% | 判 sitemap 异常，跳过提交（防误报批量删除） |

- 数据源 = **线上 sitemap**（`https://zhongsai-steelstructure.com/sitemap.xml`），不是本地 dist —— 本站是 git→CF Pages 构建，VPS 上没有产物。
- 支持 sitemapindex（递归 ≤3 层）与 .gz；`sitemap-index.xml` 目前 404（已容错）。
- 提交前校验 `https://zhongsai-steelstructure.com/<key>.txt` 返回 200 且 body==key，不通过则跳过。

## 常用命令

```bash
# 自然档（cron 10:35 自动调用，见 collect.sh 末段）
python3 /root/seo-probe/indexnow/indexnow_diff.py --site site_a

# 只看会提什么，不动网络（发布前核对用）
python3 /root/seo-probe/indexnow/indexnow_diff.py --site site_a --dry

# 记录基线（不提交）
python3 /root/seo-probe/indexnow/indexnow_diff.py --site site_a --init-state

# 单条/显式 URL（验证 key 与接口可用性）
python3 /root/seo-probe/indexnow/indexnow_diff.py --site site_a --urls https://zhongsai-steelstructure.com/en/ --dry
```

## 发布清单里的用法（站点A 内容部署合并后）

1. 内容 PR 合并、CF Pages 构建完成、线上 sitemap 已更新；
2. `--dry` 核对变更条数与 URL 样本；
3. 不带 flag 跑一次（真实提交），看 `[SUBMIT] http=200/202`；
4. 日志留档：`/root/seo-probe/logs/indexnow.log`。

> 口径：IndexNow 只对 Bing 系（Bing/Yandex/Seznam/Naver/Yep/Amazon）有效；**Google 不支持 IndexNow**，不构成 Google 侧任何收录或排名收益。202 = 已受理、key 校验待回执，不等于通过。

## 关闭方式

`collect.sh` 里该步骤受 `SEO_INDEXNOW_DISABLE=1` 控制（env 开关，不改脚本）。
