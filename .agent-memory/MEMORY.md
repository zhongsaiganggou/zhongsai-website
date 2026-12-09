# 工作区记忆

## 中赛钢结构官网 (zhongsai)

- 架构：多页面 SEO 外贸站（Home/Products/Solutions/Projects/About/Contact），Path 导航 + Topbar/Footer + 浮动 WhatsApp，工业蓝图风格（深蓝 #1a56db + 琥珀 #f59e0b）
- i18n：`src/lib/i18n.ts`(LanguageContext/useLanguage/useT) + `src/lib/translations.ts`(键值双语字典，中英键全集对齐，TS Record 类型强制) + `src/lib/content.ts`(业务实体双语映射) + `LanguageProvider`(scopedStorage 持久化 + html lang 同步)；新文案必须两份字典同时加键，否则 tsc 报错
- SEO：useSeo(title, desc, jsonLd?) 按 lang 生成 Title/Meta/JSON-LD；双语 SEO 文案集中放在各 Page 内 SEO 常量

## 修复经验：React Router 跨页锚点 effect 不触发

- 现象：从其他页面点 `/products#product-p1` 到达时，ProductsPage 的 hash useEffect 不触发，页面不滚到锚点
- 根因：切换路由后 ProductsPage 仍是当前挂载组件，仅 hash 变化，此时组件未重挂载且 hash 不在其 effect 依赖捕获范围内（依赖 [hash] 时 push 一次有效，但返回同 hash 场景失效）
- 修复：点击处 `navigate('/products#product-N')` + `setContextId(N)` 双通道；页面 useEffect 监听 hash 外，额外消费 context 的 pendingAnchorId，消费后清空
