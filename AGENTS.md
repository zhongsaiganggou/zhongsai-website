# ZhongSai Steel Structure 国际营销官网 - 需求拆解文档

## 产品概述

- **产品类型**: B2B 国际营销官网（多页面外贸企业站点）
- **场景类型**: <scene_type>prototype-app</scene_type>
- **目标用户**: 海外采购商/项目业主/工程承包商（东南亚、中东、非洲、拉美市场），通过 Google 搜索与 AI 搜索（SEO/AEO）获客
- **核心价值**: 展示中赛钢构 20 年源头工厂实力与出口一条龙服务，通过 SEO/AEO 优化获取自然流量并转化为询盘（Get Free Quote / WhatsApp）
- **界面语言**: 英文（全站英文，面向国际市场；网站内部注释与文档说明可用中文）
- **主题偏好**: 浅色（工业风 + B2B 专业感，主色深蓝 #1a56db，点缀琥珀色 #f59e0b）
- **导航模式**: 路径导航（用户明确要求 6 个独立页面：index/products/solutions/projects/about/contact，各自承载独立 SEO 目标）
- **导航布局**: Topbar（固定顶部导航栏：LOGO + 导航菜单 + Get Quote 按钮，消费者前台 B2B 营销站，严禁 Sidebar）

---

## 页面结构总览

> **说明**：用户明确要求 6 页结构，每页有独立 SEO Title/Meta 与独立用户目标（获客漏斗不同阶段），符合“用户明确要求才多页”例外。此表为页面生成的唯一数据源。

| 页面名称 | 文件名 | 路由 | 页面类型 | 入口来源 |
|---------|-------|------|---------|---------|
| 首页 | `HomePage.tsx` | `/` | 一级 | 导航 |
| 产品页 | `ProductsPage.tsx` | `/products` | 一级 | 导航 |
| 解决方案页 | `SolutionsPage.tsx` | `/solutions` | 一级 | 导航 |
| 项目案例页 | `ProjectsPage.tsx` | `/projects` | 一级 | 导航 |
| 关于我们页 | `AboutPage.tsx` | `/about` | 一级 | 导航 |
| 联系/报价页 | `ContactPage.tsx` | `/contact` | 一级 | 导航 |

> 全局组件：固定 Topbar、面包屑导航（每页）、Footer（公司信息+产品/解决方案链接+联系方式+社交媒体）、浮动 WhatsApp 按钮（右下角带动画）。

### 各页面区块结构

**首页 `/`**（用户目标：3 秒内建立信任 → 引导询盘）
| 区块 | 说明 |
|------|------|
| Hero 区 | 大图 + H1 标题 + 副标题 + Get Free Quote / Contact Us 双 CTA + 核心数据条（20+ 年、100,000㎡ 基地、100,000 吨年产能、60+ 国家） |
| 信任标识栏 | ISO 9001、CIDB 认证、60+ 国家、20 年经验、GB/ASTM/EN 标准 |
| 产品概览 | 6 大产品系列卡片（hover 动效），链接到产品页对应锚点 |
| Why Choose Us | 十大核心卖点精选呈现（源头工厂/交期 20 天/Q355B/防腐 1000h/装柜省 20% 运费等） |
| 项目案例精选 | 3-4 个代表案例卡（地区标签），链接到项目案例页 |
| 服务流程 | 图纸深化→生产→配套→装柜→报关→海运→清关资料→安装指导（8 步流程图） |
| FAQ | 5-6 条问答（AEO 优化，FAQPage JSON-LD），折叠交互 |
| CA 区 | 质保承诺（50 年结构寿命、包退包换）+ 24 小时响应承诺 + Get Free Quote |

**产品页 `/products`**（用户目标：按建筑类型查询产品规格参数）
| 区块 | 说明 |
|------|------|
| 面包屑 + 页头 | H1 + 简介 |
| 6 大产品系列详情 | 每个产品一个 article 区块：规格参数表（跨度/层高/钢材等级/载荷）、应用场景、优势特点、相关案例内链（Product JSON-LD） |

**解决方案页 `/solutions`**（用户目标：按自身行业找匹配方案）
| 区块 | 说明 |
|------|------|
| 页头 + 行业导航 | H1 + 8 大行业快速跳转 |
| 8 大行业方案卡片 | 每行业：行业痛点 + 方案（推荐产品类型）+ 典型案例，内链产品页 |

**项目案例页 `/projects`**（用户目标：按地区查看真实交付案例建立信任）
| 区块 | 说明 |
|------|------|
| 页头 + 地区筛选 | H1 + 地区 Tab 筛选（All/东南亚/中东/非洲/拉美），JS 筛选交互 |
| 案例卡片网格 | 每案例：地点、面积、用钢量、工期、产品类型、客户评价（Quote 样式）、地区标签 |

**关于我们页 `/about`**（用户目标：核实工厂实力与资质）
| 区块 | 说明 |
|------|------|
| 公司故事 + 发展历程 | 20+ 年历程时间线 |
| 数据实力 | 数字卡片（10 万㎡基地、300+ 工人、700+ 标准箱/年、亿元出口额、双生产基地） |
| 认证资质 | ISO 9001、CIDB、自主报关权、GB/ASTM/EN 标准 |
| 团队介绍 | 一级建造师 3 名、外标设计师 2 名、15 人出口服务团队、全中文 24h 服务 |
| 工厂展示 | 图片网格（alt 含关键词） |

**联系/报价页 `/contact`**（用户目标：提交询盘获取报价）
| 区块 | 说明 |
|------|------|
| 在线报价表单 | 字段：姓名、邮箱、电话、国家（下拉含核心市场）、产品类型（6 系列下拉）、建筑面积、用途、特殊要求、留言；提交成功反馈 |
| 联系方式 | WhatsApp 按钮、电话、邮箱、微信二维码提示、24h 响应承诺 |
| 工厂地址地图 | 东莞/惠州双基地地址展示（地图占位） |

---

## 页面布局建议

- **布局模式**: 营销站标准纵向文档流（Topbar → Hero/页头 → 内容 Section 流 → Footer），案例页为筛选 Tab + 卡片网格，联系页为桌面端左右分栏（左表单 60% / 右联系方式与承诺 40%），移动端上下堆叠
- **视觉重心**: 首页首屏 Hero 的核心数据条与 CTA（B2B 获客第一转化点）；联系页重心在表单
- **结果承载区**: 报价表单提交后显示成功确认卡片（含 24h 回复承诺提示）；案例页筛选即时更新卡片列表，初始态展示全部案例

---

## 导航配置

- **导航布局**: Topbar（固定顶部）
- **导航项**（仅一级页面）:

| 导航文字 | 路由 | 图标(可选) |
|---------|------|-----------|
| Home | `/` | — |
| Products | `/products` | — |
| Solutions | `/solutions` | — |
| Projects | `/projects` | — |
| About Us | `/about` | — |
| Contact | `/contact` | — |
| Get Quote（CTA 按钮，琥珀色高亮） | `/contact` | — |

---

## SEO/AEO 技术要求（必须实现）

1. 每页独特 Title（≤60 字符，核心词前置）与 Meta Description（≤155 字符，含 CTA）；首页 Title 固定为 "Steel Structure Manufacturer & Prefab Steel Building Factory | ZhongSai"；首页 Meta 固定为 "ZhongSai is a leading steel structure manufacturer in China with 100,000 sqm factory, 100,000 tons annual capacity. Export to 60+ countries. Get free quote!"
2. 每页 JSON-LD 结构化数据：Organization（全站）、Product（产品页）、FAQPage（首页 FAQ）、BreadcrumbList（全站）
3. 语义化 HTML：header/nav/main/section/article/footer；每页仅一个 H1，H1-H6 层级清晰
4. 图片 alt 含关键词；面包屑导航每页必有
5. 关键词布局：steel structure, prefab steel building, steel warehouse, steel workshop, industrial steel building, steel structure manufacturer China, steel building export, pre-engineered metal building
6. 内链丰富：产品↔案例↔解决方案↔报价页互链
7. CSS 精简、响应式（移动端汉堡菜单）、HTTPS 友好结构

## 设计风格要求

- 工业风 + B2B 专业感；深蓝 #1a56db 主色 + 琥珀 #f59e0b 点缀（CTA 按钮、高亮数据）
- 卡片式布局 + hover 动效；右下角浮动 WhatsApp 按钮（带脉冲动画）
- Footer 含公司信息、产品链接、解决方案链接、联系方式、社交媒体

---

## 数据来源声明

| 数据/操作 | 来源类型 | 实现要求 | mock 兜底 |
|---|---|---|---|
| 产品系列数据（6 大系列名称/规格/场景/优势） | demo-mock | `src/data/products.ts` const 数组（含名称、英文名、规格参数、应用场景、优势） | ✅ 本身就是 mock |
| 行业解决方案数据（8 大行业痛点/方案/案例引用） | demo-mock | `src/data/solutions.ts` const 数组 | ✅ 本身就是 mock |
| 项目案例数据（地区/地点/面积/用钢量/工期/客户评价） | demo-mock | `src/data/projects.ts` const 数组（含 region 字段供筛选） | ✅ 本身就是 mock |
| 公司信息/卖点/发展历程/认证/团队数据 | demo-mock | `src/data/company.ts` const（核心数据、十大卖点、时间线、资质、团队） | ✅ 本身就是 mock |
| FAQ 数据（问答文本 + FAQPage JSON-LD） | demo-mock | `src/data/faqs.ts` const 数组 | ✅ 本身就是 mock |
| 报价表单提交 | local-persist | 提交后写入 localStorage（key=`__app_zhongsai_inquiries`）作为询盘记录 + 成功确认卡片反馈 | 初始无记录时空状态 |
| 案例地区筛选 / 移动端菜单 / FAQ 折叠 | demo-mock | 纯前端 state 交互（useState 过滤/开关） | ✅ 本身就是 mock |

> 本项目无 AI/插件能力需求，无「插件规划」章节。所有内容数据均为用户原话提供的公司事实信息，直接结构化为前端常量，严禁编造数据。

---

## 功能列表

> **说明**：导航为全局配置（见上章），不重复列入页面功能。

- **全局（Topbar/Footer/浮动按钮）**:
  - **页面目标**: 全站导航 + 全时段转化入口
  - **功能点**:
    - 固定 Topbar: LOGO + 6 项导航 + Get Quote 高亮按钮，滚动时保持固定
    - 移动端汉堡菜单: 小屏折叠展开导航项
    - 浮动 WhatsApp 按钮: 右下角固定，带脉冲动画，点击打开 WhatsApp 链接（wa.me 预填语）
    - 面包屑导航: 每页渲染（Home / 当前页），配 BreadcrumbList JSON-LD
- **首页 `/`**:
  - **页面目标**: 建立信任、展示实力、引导询盘
  - **功能点**:
    - Hero 核心数据条: 20+ 年 / 100,000㎡ / 100,000 吨 / 60+ 国家数字展示
    - 十大卖点精选区: 卡片式卖点呈现（图标+标题+数据支撑句）
    - 8 步服务流程图: 图纸深化→…→安装指导横向/纵向流程展示
    - FAQ 折叠: 点击展开/收起，问答格式（AEO 优化）
    - CTA 转化区: 质保承诺（50 年寿命、包退包换）+ 24h 响应承诺 + Get Free Quote 按钮（跳 `/contact`）
- **产品页 `/products`**:
  - **页面目标**: 按 6 大建筑类型提供完整规格参数，支撑 Product 结构化数据
  - **功能点**:
    - 6 产品系列详情卡: 规格参数表（航车 5-50 吨、层高 12m+、跨度 50m+ 等）+ 应用场景 + 优势
    - 页内快速锚点导航: 顶部小导航跳转到对应产品区块
    - 相关案例内链: 每个产品链接到项目案例页对应地区/类型案例
- **解决方案页 `/solutions`**:
  - **页面目标**: 按行业匹配痛点与方案
  - **功能点**:
    - 8 行业方案卡: 痛点 + 方案（含推荐产品系列内链）+ 案例
    - 行业锚点导航: 页头快速跳转各行业区块
- **项目案例页 `/projects`**:
  - **页面目标**: 地区化案例展示建立交付信任
  - **功能点**:
    - 地区 Tab 筛选: All/东南亚/中东/非洲/拉美切换，即时过滤案例卡片
    - 案例详情卡: 地点、面积、用钢量、工期、产品类型、客户评价（含星级/引用样式）
- **关于我们页 `/about`**:
  - **页面目标**: 证明工厂实力与资质真实性
  - **功能点**:
    - 发展历程时间线: 20+ 年关键节点
    - 数据实力卡片: 300+ 工人、700+ 标准箱、亿元出口额、双基地
    - 认证资质展示: ISO 9001 / CIDB / GB-ASTM-EN 标准 / 自主报关权
- **联系/报价页 `/contact`**:
  - **页面目标**: 询盘转化主阵地
  - **功能点**:
    - 在线报价表单: 9 字段完整表单（国家/产品类型为下拉），必填校验，提交后写 localStorage + 成功确认卡（含 24h 回复承诺）
    - 多渠道联系区: WhatsApp 按钮、电话、邮箱、微信提示，工厂双基地地址
    - 工厂地址地图占位: 东莞/惠州基地位置展示区

---

## 数据共享配置

| 存储键名 | 数据说明 | 使用页面 |
|---------|---------|---------|
| `__app_zhongsai_inquiries` | 已提交询盘记录列表，类型 `IInquiry[]` | ContactPage（提交与展示提交记录） |

```ts
interface IInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  productType: string; // 6 大产品系列之一或 Other
  buildingArea: string;
  usage: string;
  specialRequirements?: string;
  message: string;
  submittedAt: string; // ISO 时间戳
  source: 'mock' | 'user';
}

-------

<scene_type>landing-page</scene_type>

# UI 设计指南

## 1. 设计推导依据

- **参考意图**： Free —— 无参考材料，从钢结构出口外贸的工业语义与 B2B 信任转化目标自主定调；用户已指定深蓝 #1a56db + 琥珀 #f59e0b 作为品牌锚点。
- **核心情绪 / 应用类型**： 重工业源头工厂的专业可信感 + 外贸获客的果断转化感；appType=4 营销多页站，SEO/AEO 优先。
- **独特记忆点**： “工程蓝图母题”——Hero 与数据区叠加蓝图网格线与尺寸标注刻度，产品/案例卡片左上角挂琥珀色“构件编号标签”（如 WS-01 / WH-02），把工厂预制件的编号语言变成全站视觉钩子。

## 2. Art Direction

- **方向名**： 工业蓝图 Blueprint Industrial
- **Design Style**： Swiss Grid 瑞士网格 + 工业感辅助（Barlow 家族的 DIN 血统）—— 钢结构是精度生意（1mm 下料、50米跨度），网格与标注式排版直接传达“按图纸交付”的可信度。
- **DNA 参数**： 圆角 sharp→subtle（`rounded-sm`~`rounded-md`，工业不做圆润）；阴影 subtle（`shadow-sm`，靠边框与色块分层）；间距 standard（`gap-6`/`p-8`，B2B 阅读从容）；字体方向：压缩大写标题 + 清晰无衬线正文；装饰手法：蓝图细网格、尺寸刻度线、琥珀编号标签、斜纹警示条（仅用于 CTA 条带边缘）。
- **应用类型**： Landing —— 多页面营销站，每页单 H1 叙事流，区块节奏 Hero→信任栏→数据→内容→FAQ→CTA。

## 3. Color System

**色彩关系**： 深钢蓝主色 + 冷调工程白中性基底 + 琥珀信号色点缀（源自工程警示色/焊接火花），深海军蓝作为深色区块（Hero/Footer）的第二基底。
**配色设计理由**： primary 深蓝承担品牌识别、导航、主 CTA，传达重工业可靠；accent 琥珀只给编号标签、关键数字、悬停高亮和警示条，权重始终低于 primary；bg 为冷白保证长文与表单可读性；深蓝底区块上文字用白色，琥珀数字对比足够。
**主色推导**： 用户指定 #1a56db 深钢蓝 —— 建筑钢结构图纸蓝晒与 B2B 信任色的天然重合；琥珀 #f59e0b 对应工厂安全色与起吊作业信号，语义自洽。
**使用比例**： 60% 中性（冷白/浅灰/深蓝底）/ 30% 辅助（深蓝文字、边框、深色区块）/ 10% primary + accent；严禁主按钮、tab 激活、icon、边框、链接同时抢 primary。

| 角色 | CSS 变量 | Tailwind Class | HSL 值 | 设计说明 |
|---|---|---|---|---|
| bg | `--background` | `bg-background` | hsl(220 20% 98%) | 冷调工程白页面背景 |
| card | `--card` | `bg-card` | hsl(0 0% 100%) | 卡片、表单、FAQ 面板 |
| text | `--foreground` | `text-foreground` | hsl(221 40% 14%) | 深墨蓝标题与正文 |
| textMuted | `--muted-foreground` | `text-muted-foreground` | hsl(220 10% 45%) | 说明文字、案例元信息 |
| primary | `--primary` | `bg-primary` / `text-primary` | hsl(221 80% 48%) | 主 CTA、导航激活、品牌识别（#1a56db） |
| primaryForeground | `--primary-foreground` | `text-primary-foreground` | hsl(0 0% 100%) | 深蓝底上的白字白图标 |
| accent | `--accent` | `bg-accent` | hsl(38 92% 50%) | 琥珀编号标签、关键数字、hover 高亮（#f59e0b） |
| accentForeground | `--accent-foreground` | `text-accent-foreground` | hsl(221 45% 15%) | 琥珀底上的深墨字 |
| border | `--border` | `border-border` | hsl(220 14% 88%) | 输入框、卡片、表格边界 |

**语义色提示**： 成功（质保/认证通过）：bg hsl(150 45% 94%) / border hsl(150 45% 55%) / text hsl(150 55% 25%)；警告（交期提示）：bg hsl(38 80% 94%) / border hsl(38 85% 50%) / text hsl(30 70% 30%)；错误（表单校验）：bg hsl(0 70% 96%) / border hsl(0 65% 50%) / text hsl(0 65% 35%)。三态饱和度与 primary（80%）对齐 ±15%，避免状态色比主色刺眼。深色区块补充底色：hsl(221 45% 12%)（Hero/Footer/CTA 条带）。

## 4. 字体与节奏

- **font-display**： Barlow Condensed（700/800，大写、宽字距）—— DIN 工业血统的压缩字形天然贴合钢材截面与工程图纸标注气质。
- **font-body**： Barlow（400/500/600）—— 与 display 同族，正文清晰、字符宽度适合英文 B2B 长段落；数字可用 tabular-nums 展示产能/箱数。
- **字号**： H1 text-5xl ~ text-6xl（uppercase 压缩体）；H2 text-3xl ~ text-4xl；H3 text-xl；body text-base；muted/元信息 text-sm。
- **圆角**： 小 —— `rounded-sm`~`rounded-md`，工业件不做软圆；按钮可 `rounded-md` 但禁止 `rounded-full` 药丸态。

## 5. 全局布局契约

- **Reference Layout Use**： 按需求结构推导 —— 六页结构（index/products/solutions/projects/about/contact）1:1 对应需求文档页面清单。
- **Page / Section Order**: 首页按需求叙事序：Hero+核心数据 → 信任标识栏 → 6大产品概览 → 为什么选我们(十大卖点) → 项目案例 → 服务流程 → FAQ(手风琴，AEO) → CTA 条带；其余五页各自单 H1 + 面包屑。
- **Standard Content Zone**： Landing `max-w-6xl` + `mx-auto`，全站统一。
- **Shell / Frame Alignment**： 同宽 —— 固定顶部导航、面包屑与 Footer 内容区均对齐 max-w-6xl。
- **Padding & Rhythm**: `px-4 md:px-6 lg:px-8`，区块间距 `py-12 md:py-20`，8px 倍数节奏。
- **Full-bleed Zones**: Hero 背景、深蓝 CTA 条带、Footer 可 `w-full`（深蓝底 hsl(221 45% 12%) + 蓝图网格），内部文字与按钮仍受 max-w-6xl 约束。
- **Local Narrowing**: 报价表单收窄至 `max-w-2xl`；FAQ 列 `max-w-3xl`。
- **Overflow Strategy**: 规格参数表、案例数据表用 `overflow-x-auto`；地区筛选 tabs 移动端横向滚动。
- **Flexibility Boundary**: 允许移动端 padding、卡片内边距、网格列数（3→1）微调；不允许按页切换 max-w、圆角、主色或阴影语言。

## 6. 视觉与动效

- **装饰**： 蓝图细网格背景（1px 线，hsl(221 30% 90%)，opacity 低）+ 琥珀编号标签 + 尺寸刻度线分隔符。
- **阴影/边界**： 轻 —— `shadow-sm` + 1px border；卡片 hover 提升为 `shadow-md` 并上移 2px，编号标签同步加深。
- **动效**： 克制 —— 数据区数字滚动计数（700+ 箱 / 10万吨）；卡片 hover 位移与边框变 primary；FAQ 手风琴平滑展开；浮动 WhatsApp 按钮缓慢脉冲光圈；入场淡入不抢内容。

## 7. 组件原则

- 按钮、表单、菜单、卡片、手风琴、筛选 tabs 必须有 Default / Hover / Active / Focus / Disabled 状态；所有交互元素有 `:focus-visible` 琥珀色描边（与 accent 联动）。
- Primary 深蓝只给 Get Free Quote 主按钮与导航激活；Get a Quote 之外的次级行动用 Outline（白底深蓝边）；卡片 hover 底色用极浅蓝 hsl(221 60% 96%) 而非 accent。
- 表单字段（姓名/邮箱/国家/产品类型等 9 项）用标签上置 + border 输入框，校验错误用语义色三态；项目筛选激活态用深蓝底白字，未激活为 border 描边。
- 加载与空状态延续蓝图母题（网格占位 + 构件编号式骨架条），不回退默认样式。

## 8. Image Direction

- **Image Role**: Hero 大图（首页/产品页）、6 大产品系列卡头图、项目案例实拍图、关于页工厂与车间图、流程章节配图。
- **Image Art Direction**: 真实工业摄影质感：钢结构厂房大跨度桁架内景、吊装作业、焊接火花、装柜现场；构图低角度仰拍突出跨度与体量；光线用清晨/黄昏侧光或车间天窗顶光，钢梁呈现冷蓝灰材质高光，与 UI 深蓝主色同温；情绪：宏大、精密、可靠；案例图保留当地地标或客户建筑实景以支撑“60+国家”叙事。
- **Image Prompt Keywords**: steel structure workshop interior, massive steel truss span, crane lifting steel beam, welding sparks factory, blue-grey steel beams golden hour light, container loading steel components, prefabricated warehouse construction site, low-angle industrial photography, cinematic side lighting, precision engineering atmosphere.
- **Image Avoidance**: 避免通用商务握手素材图、假 3D 渲染廉价钢架、无主题蓝色渐变科技背景、AI 拼贴人物；避免过曝平均光与构图主体漂浮；禁止使用带明显水印或比例失真的厂房图。

## 9. Anti-patterns

- **Split personality**: 六个页面各自换 max-w、底色或圆角；全站共享蓝图母题与同一 DNA，仅区块内容变化。
- **Phantom tokens**: 编造 shadcn 不存在的变量；深蓝 Hero 底色需在主题中补齐 token，不硬编码散落。
- **Default SaaS drift**: 回退默认蓝按钮 + 通用紫渐变 + 圆角大卡片；用编号标签、刻度线、压缩大写标题维持工业识别。
- **Invisible interaction**: hover 有动效但 focus-visible 丢失；键盘可见态用琥珀描边补齐。
- **Mono-hue tyranny**: 深蓝铺满 tab、icon、边框、链接；primary 收回到主 CTA 与导航激活，数字高亮交给琥珀。
- **Status color drift**: 成功/错误色饱和度远超主色刺眼；语义色与 primary 饱和度对齐 ±15%。