#!/usr/bin/env python3
# Cloudflare Pages 产物后处理：占位符替换 + SEO 注入 + 监控脚本清理
# ⚠️ SEO 常量须与 src/pages/HomePage 内 SEO 常量保持同步
import os, re, sys

P = sys.argv[1] if len(sys.argv) > 1 else 'dist-pages/index.html'
html = open(P, encoding='utf-8').read()

TITLE = 'Steel Structure Manufacturer &amp; Prefab Steel Building Factory | ZhongSai'
TITLE_RAW = 'Steel Structure Manufacturer & Prefab Steel Building Factory | ZhongSai'
DESC = 'ZhongSai is a leading steel structure manufacturer in China with 100,000 sqm factory, 100,000 tons annual capacity. Export to 60+ countries. Get free quote!'
OG_IMG = 'https://zs-steelstructure.com/images/hero-factory.jpg'

# 1. 平台占位符 → 真实值（getAppId/scopedStorage 依赖 window.appId）
html = html.replace('{{appId}}', 'app_17cj5rqdht1')
html = html.replace('{{userId}}', '')
html = html.replace('{{tenantId}}', '')
html = html.replace('{{userName}}', '')
html = html.replace('{{csrfToken}}', '')
html = html.replace('{{environment}}', '')
html = html.replace('{{basename}}', '')
html = html.replace('{{appName}}', 'ZhongSai Steel Structure')
html = html.replace('{{{appAvatar}}}', '/favicon.svg')
html = html.replace('{{appAvatar}}', '/favicon.svg')
html = html.replace('{{appDescription}}', DESC)

# 2. title 统一替换为 SEO 标题（正则幂等：无论源码/占位符链路产出什么 title 都归一化）
html = re.sub(r'<title>.*?</title>', f'<title>{TITLE}</title>', html, count=1, flags=re.S)

# 3. SEO meta 替换与注入
html = html.replace('<meta property="og:title" content="ZhongSai Steel Structure">',
                    f'<meta property="og:title" content="{TITLE}">')
html = html.replace('<meta property="og:description" content="' + DESC + '">',
                    f'<meta property="og:description" content="{DESC}"><meta property="og:type" content="website"><meta property="og:url" content="https://zs-steelstructure.com/"><meta property="og:image" content="{OG_IMG}"><link rel="canonical" href="https://zs-steelstructure.com/">')
html = html.replace('<meta name="description" content="' + DESC + '">',
                    f'<meta name="description" content="{DESC}">')

# 4. 移除妙搭监控脚本（slardar / performance / tea，海外访问拖慢且 Pages 上无监控价值）
html = re.sub(r'<script>\(function\(g\)\{.*?\}\)\(\'KSlardarWeb\'\);</script>', '', html, flags=re.S)
html = re.sub(r'<script>const slardarScript = document\.createElement.*?document\.head\.appendChild\(slardarScript\);</script>', '', html, flags=re.S)
html = re.sub(r'<script src="https://sf3-scmcdn-cn\.feishucdn\.com[^"]*" data-app-name="builderV3"[^>]*></script>', '', html)
html = re.sub(r'<script>\(function \(win, export_obj\) \{.*?document\.head\.appendChild\(teaScript\);</script>', '', html, flags=re.S)

# 5. 移除 feisuda 外链 favicon（保留 /favicon.svg）
html = html.replace('<link href="https://lf3-static.bytednsdoc.com/obj/eden-cn/ylcylz_fsph_ryhs/ljhwZthlaukjlkulzlp/feisuda/feisuda.svg" rel="shortcut icon"/>', '')

# 6. 注入 Google tag（GTM-KMHJN4F5，Google Ads/GA4 统计，容器端已配置 G-1JYNFF3SWQ）
# Google 要求：紧跟 <head> 元素之后；SPA 单入口，注入一次全站生效；幂等防叠加
GTM_CODE = (
    '<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KMHJN4F5"></script>'
    '<script>window.dataLayer = window.dataLayer || [];'
    'function gtag(){dataLayer.push(arguments);}'
    "gtag('js', new Date());</script>"
)
if 'GTM-KMHJN4F5' not in html:
    if '<head>' in html:
        html = html.replace('<head>', '<head>' + GTM_CODE, 1)
    else:
        problems_gtm = ['index.html 缺少 <head> 标签，无法注入 Google tag']
        print('❌ 后处理异常:', problems_gtm)
        sys.exit(1)

# 7. 隐藏 SDK 运行时水印角标：toolkit JS 会在页面渲染 data-custom-element="doubao/miaoda-watermark"
# （品牌文案「豆包工作 AI 生成」+ 下载豆包 APK 外链）。正式站为用户自有商业域名，
# 平台导流水印损害外贸站品牌可信度，部署产物统一隐藏；仅隐藏 UI 不影响 SDK 其它功能
# 桌面端属性值 doubao/miaoda-watermark，移动端 doubao/miaoda-watermark-mobile，用包含匹配一并覆盖
# 🔑 水印宿主是自定义元素 <miaoda-watermark>，内容渲染在其 Shadow DOM 内部（文档 CSS 无法穿透）。
# 但宿主元素本身在普通文档流中，直接隐藏宿主即可；内部标记选择器作双保险
HIDE_WATERMARK_CSS = '<style>miaoda-watermark,div[data-custom-element*="-watermark"]{display:none!important}</style>'
html = html.replace('<style>div[data-custom-element$="-watermark"]{display:none!important}</style>', '')
html = html.replace('<style>div[data-custom-element*="-watermark"]{display:none!important}</style>', '')
if HIDE_WATERMARK_CSS not in html and '<head>' in html:
    html = html.replace('<head>', '<head>' + HIDE_WATERMARK_CSS, 1)

open(P, 'w', encoding='utf-8').write(html)

# 校验
problems = []
for token in ('{{appId}}', '{{appName}}', '{{appAvatar}}'):
    if token in html:
        problems.append(f'占位符残留 {token}')
if 'KSlardarWeb' in html:
    problems.append('slardar 残留')
if 'collectEvent' in html:
    problems.append('tea 残留')
if f'<title>{TITLE}</title>' not in html:
    problems.append('SEO title 缺失')
if 'rel="canonical"' not in html:
    problems.append('canonical 缺失')
if 'GTM-KMHJN4F5' not in html:
    problems.append('Google tag (GTM-KMHJN4F5) 缺失')
if HIDE_WATERMARK_CSS not in html:
    problems.append('水印隐藏 CSS 缺失')

if problems:
    print('❌ 后处理异常:', problems)
    sys.exit(1)
print(f'✅ 后处理完成: {P} ({len(html)} 字节)')
