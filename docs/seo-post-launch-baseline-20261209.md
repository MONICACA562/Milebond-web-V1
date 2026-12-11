# Milebond 本轮 SEO 上线后基线报告

- 报告日期：2026-12-09（Asia/Shanghai）
- 报告性质：只读核验与监测基线；不包含网站页面代码修改
- 本轮事实范围：2026-12-09 当日与 Supplier Verification、Amazon Sourcing、Kitting & Assembly 相关的 PR #4、#7–#16。其中 #4 为同日较早的相关改动；#5 为旧链接重定向修复，不计入三组页面内容修改
- 生产最后上线时间：PR #16 合并时间 2026-12-09 20:09:45（Asia/Shanghai）；Cloudflare 实际部署完成时间待确认
- 生产核验：所有目标页面返回 200，无跳转、无 404

---

## 1. 已核实的上线事实

### 1.1 发布记录

| PR | 合并时间（Asia/Shanghai） | 内容 |
|---|---|---|
| #4 | 2026-12-09 10:47:05 | Supplier Verification、Kitting 相关文案/结构化数据；新建 Multi-Supplier Kitting 博客 |
| #7 | 2026-12-09 15:38:52 | Supplier Verification、Amazon Sourcing、Kitting 的 SEO 标题/H1/正文与内链 |
| #8 | 2026-12-09 18:19:24 | Kitting 政策 fineprint |
| #9 | 2026-12-09 18:31:31 | Amazon Sourcing Meta 描述 |
| #10 | 2026-12-09 18:35:07 | Kitting Meta 与 BOM 指南链接 |
| #11 | 2026-12-09 18:53:25 | Kitting QC 区块 → Supplier Verification |
| #12 | 2026-12-09 19:08:52 | Kitting Hero → Supplier Verification |
| #13 | 2026-12-09 19:41:20 | Kitting fineprint 去重（首次） |
| #14 | 2026-12-09 19:44:12 | Kitting MOQ fineprint 放置修正（合并结果未达预期） |
| #15 | 2026-12-09 19:54:00 | 1688 博客、Yiwu 博客、Order Management 内链补充 |
| #16 | 2026-12-09 20:09:45 | CTA 链接下划线修复；恢复 Kitting Pricing MOQ fineprint |

### 1.2 逐页变更与生产核验

| 页面 | 实际修改内容 | 相关来源页 → 锚文本 → 目标页 | 已发布 | 发布后核验 |
|---|---|---|---|---|
| **Supplier Verification** `https://www.milebond.com/services/supplier-verification-factory-audit` | #4：Meta/OG/Twitter 描述、Hero trust tag、JSON-LD `areaServed` 与 `Location coverage`；#7：Title/OG/Twitter Title 定为 “China Supplier Verification & Factory Audit Service”，H1 改为 “China supplier verification & factory audit: which service do you need?” | 1688-agent-guide → “Supplier verification and factory audits” → 本页；how-to-find-reliable… → “verify a Chinese supplier before paying a deposit” → 本页；how-to-verify-1688 → “supplier verification service” → 本页；how-to-verify-a-chinese-supplier → “See how our verification and audit service works →” → 本页；yiwu-market-scams → “supplier verification” → 本页；kitting-assembly → “supplier verification and factory audit service” → 本页 | 是（#4、#7） | 200；生产 Title、Meta、H1、trust tag、JSON-LD 与上述文案一致 |
| **1688 验厂博客** `https://www.milebond.com/blog/how-to-verify-1688-suppliers/` | #15：CTA 按钮下方新增 “See how our supplier verification service works.”；#16：补齐下划线 scoped 样式 | 本页 CTA → “supplier verification service” → Supplier Verification 服务页 | 是（#15、#16） | 200；锚点 href 正确；计算样式 `text-decoration-line: underline`，白色可读 |
| **Yiwu 避坑博客** `https://www.milebond.com/blog/yiwu-market-scams-to-avoid/` | #15：将 CTA 段落中的 “supplier verification” 改为链接；#16：补齐下划线 scoped 样式 | 本页 CTA → “supplier verification” → Supplier Verification 服务页 | 是（#15、#16） | 200；锚点 href 正确；下划线生效；窄屏/可用桌面宽度无横向溢出 |
| **Amazon Sourcing Solution** `https://www.milebond.com/solutions/for-amazon-ecommerce-sellers` | #7：Hero 新增 “That work covers supplier development, product procurement and purchase-order execution — not only supplier introductions.”；#9：Meta/OG/Twitter 描述改为 supplier development / product procurement / quality inspection / consolidation / replenishment | FBA 博客 → “See our Amazon sourcing solution →” → 本页；本页 → “Amazon Brand Management” → Amazon Brand Management；本页 → “Read Our Amazon MOQ and Inventory Planning Guide →” → MOQ 指南 | 是（#7、#9） | 200；Meta 与 Hero 段落均已上线 |
| **FBA 教程博客** `https://www.milebond.com/blog/how-to-source-products-from-china-for-amazon-fba/` | #7：新增 “See our Amazon sourcing solution →” 内链；#4：FAQ 中 “six-step QC process” 改为 “end-to-end QC process scoped to the project”（JSON-LD 与可见 FAQ 同步） | 本页 → “See our Amazon sourcing solution →” → Amazon Sourcing Solution | 是（#4、#7） | 200；内链与 FAQ 文案均已上线 |
| **Kitting & Assembly** `https://www.milebond.com/services/kitting-assembly` | #4：新增 gift set assembly 句、案例 H2 改为 “Multi-Supplier Gift Set Assembly…”；#7：新增 “Typical projects include gift sets…”；#8：新增 QC/Amazon 边界/MOQ/合规 fineprint；#10：Meta/OG/Twitter 描述与 BOM 指南链接；#11：QC 区块 → Supplier Verification；#12：Hero → Supplier Verification；#13/#14/#16：fineprint 去重与 MOQ 恢复 | 本页 → “sourcing a multi-supplier product kit from China” → Multi-Supplier Kitting 博客；本页 → “supplier verification and factory audit service” → Supplier Verification；本页 → “Read the EU outdoor gift set case →” → EU 礼盒案例；多供应商博客 → “kitting and assembly” → 本页；DIY 案例 → “multi-supplier kitting and BOM assembly” → 本页；EU 礼盒案例 → “See Kitting & Assembly” → 本页 | 是（#4、#7–#14、#16） | 200；Meta、H1、内链、fineprint 与最终文案一致；Pricing 区块 MOQ fineprint 1 处、案例区块 0 处；`check-snippets` 通过 |
| **Multi-Supplier Kitting 博客** `https://www.milebond.com/blog/multi-supplier-product-kits-china/` | #4：新建文章（非本轮 SEO 主体，但属于 Kitting 内容簇） | 本页 → “kitting and assembly” → Kitting 服务页；本页 → reduce-MOQ / Amazon MOQ / FBA packaging 文章 | 是（#4） | 200；标题/H1 与内链正常 |
| **DIY Craft Kits 案例** `https://www.milebond.com/case-studies/diy-craft-kits/` | #7：新增 “multi-supplier kitting and BOM assembly” 内链 | 本页 → “multi-supplier kitting and BOM assembly” → Kitting 服务页 | 是（#7） | 200；链接存在 |
| **Order Management** `https://www.milebond.com/services/order-management` | #15：第 07 项 “our warehouse facilities” 改为链接 | 本页 → “our warehouse facilities” → Warehousing & Shipping | 是（#15） | 200；链接存在，橙色文本链接样式正常 |
| **Warehousing & Shipping** `https://www.milebond.com/services/warehousing-shipping` | 本轮无页面内容修改；接收来自 Order Management 的新内链 | Order Management → “our warehouse facilities” → 本页 | 页面本身未改 | 200；目标页正常 |

### 1.3 核验方法

- 用 `git show` / `git diff` 对比 PR #4、#7–#16 的实际文件差异。
- 用 GitHub API 拉取 PR 合并时间与 merge commit。
- 用生产 URL 抓取 HTML，核对 Title、Meta、H1、正文标记、href。
- 用浏览器实测计算样式与布局：1688/Yiwu CTA 链接下划线、Order Management 链接样式、窄屏/可用桌面宽度无横向溢出。
- 构建检查：`node scripts/check-facts.mjs` 为 `0 error(s), 8 warning(s)`（warning 均为既有历史竞品价格引用）；`node scripts/check-snippets.js` 为 `Snippet check passed.`

---

## 2. 当前基线数据

> 数据状态说明：以下 12 个页面的 GSC 与 GA4 数值均无法从当前环境取得（未连接 GSC/GA4/Bing，仓库内无相关导出文件）。因此表中不逐行重复“缺失”，统一在第 3 节列出所需报告、字段和日期范围。

| 页面 | Title | H1 | 当前主要内部链接来源（锚文本） | GSC/GA4 |
|---|---|---|---|---|
| Supplier Verification 服务页 | China Supplier Verification & Factory Audit Service \| Milebond | China supplier verification & factory audit: which service do you need? | 1688-agent-guide：“Supplier verification and factory audits”；how-to-find-reliable…：“verify a Chinese supplier before paying a deposit”；how-to-verify-1688：“supplier verification service”；how-to-verify-a-chinese-supplier：“See how our verification and audit service works →”；yiwu-market-scams：“supplier verification”；kitting-assembly：“supplier verification and factory audit service” | 缺失 |
| how-to-find-reliable… | How to Find Reliable China Suppliers & Avoid Scams (2026) | How to Find Reliable China Suppliers & Avoid Scams | 1688-agent-guide：“How to Find Reliable China Suppliers”；how-to-verify-1688：“Find Reliable China Suppliers”；how-to-verify-a-chinese-supplier：“How to find reliable China suppliers”；blog/index：文章卡片 | 缺失 |
| how-to-verify-a-chinese-supplier | How to Verify a Chinese Supplier: 5 Checks Before You Pay | How to Verify a Chinese Supplier: 5 Checks Before You Pay | 1688-agent-guide：“How to Verify a Chinese Supplier”；how-to-verify-1688：“How to Verify a Chinese Supplier”；blog/index：文章卡片 | 缺失 |
| how-to-verify-1688-suppliers | How to Verify 1688 Suppliers Are Real \| Milebond | How to Verify 1688 Suppliers Are Real | 1688-agent-guide：“How to Verify 1688 Suppliers Are Real”；how-to-verify-a-chinese-supplier：“How to Verify 1688 Suppliers Are Real”；1688-quality-control-inspection-checklist：“2. Verify supplier legitimacy…”；blog/index：文章卡片 | 缺失 |
| yiwu-market-scams-to-avoid | 5 Yiwu Market Scams Every Buyer Should Know (2026) | 5 Yiwu Market Scams Every Buyer Should Know | canton-fair-vs-yiwu-suppliers：“The 5 Yiwu market scams…”；fba-packaging-optimization-sourcing：“5 Yiwu Market Scams…”；blog/index：文章卡片 | 缺失 |
| Amazon Sourcing Solution | China Sourcing Partner for Amazon Sellers \| Milebond | China Sourcing Partner for Amazon Sellers | FBA 博客：“See our Amazon sourcing solution →”；amazon-moq-inventory-planning：“China Sourcing Partner for Amazon Sellers — …”；all-solutions：方案卡片 | 缺失 |
| how-to-source-products… FBA 博客 | How to Source Products from China for Amazon FBA (2026) | How to Source Products from China for Amazon FBA (2026) | amazon-moq-inventory-planning：“How to Source Products from China for Amazon FBA”；amazon-negative-review-analysis：“our complete sourcing guide”；blog/index：文章卡片 | 缺失 |
| Kitting & Assembly 服务页 | China Kitting & Assembly for Multi-Supplier Kits \| Milebond | China Kitting & Assembly for Multi-Supplier Product Bundles | multi-supplier-product-kits-china：“kitting and assembly”；diy-craft-kits：“multi-supplier kitting and BOM assembly”；eu-outdoor-gift-set：“See Kitting & Assembly”；baby-shower-gift-basket：“Kitting & Assembly”；product-sourcing：“Kitting & Assembly”；大量产品详情页：“Kitting & assembly” | 缺失 |
| multi-supplier-product-kits-china | Sourcing a Multi-Supplier Product Kit from China \| Milebond | Sourcing a Multi-Supplier Product Kit from China: BOM, MOQ and Assembly | kitting-assembly：“sourcing a multi-supplier product kit from China”；blog/index：文章卡片 | 缺失 |
| eu-outdoor-gift-set 案例 | EU Outdoor Gift Set: 6 Alibaba Links, 7-Part BOM \| Milebond | Six Alibaba Links to a 7-Part BOM: Costing an EU Outdoor Gift Set | kitting-assembly：“Read the EU outdoor gift set case →”；case-studies：案例卡片；de/services/kitting-assembly：德文引用 | 缺失 |
| baby-shower-gift-basket 案例 | Baby Keepsake Basket: 9 Parts, 5 Avoided Mistakes \| Milebond | One reference photo in, 9 measured parts and 5 avoided mistakes out. | private-label-oem：“One reference photo → 9 measured parts…”；product-development：同上；case-studies：案例卡片；index：“Read case study” | 缺失 |
| diy-craft-kits 案例 | DIY Craft Kits: -10% Unit Cost, Near-Zero QC Reviews | Ten Suppliers, One Assembly Line, 10% Lower Unit Cost | private-label-oem：“Ten suppliers, one assembly line, 10% lower unit cost”；product-development：同上；case-studies：案例卡片；index：“Read case study” | 缺失 |

### 当前服务职责与内链检查结果

- Supplier Verification：商业服务页与 4 篇验厂/避坑博客形成簇。how-to-find-reliable…、how-to-verify-a-chinese-supplier 原本已有正文链接；本轮补齐 how-to-verify-1688-suppliers 与 yiwu-market-scams-to-avoid 的正文链接。
- Amazon Sourcing：Solution 页为商业落地页，FBA 博客为信息型教程；FBA 博客 → Solution 已有正文链接，Solution 页 → Amazon Brand Management / MOQ 指南已有链接。未发现需要合并或改 URL 的证据。
- Kitting & Assembly：服务页 ↔ Multi-Supplier Kitting 博客双向链接；EU 礼盒、Baby Shower 礼篮、DIY Craft Kits 案例均回链 Kitting 服务页；未发现孤岛页面。
- Product Sourcing / Order Management / Warehousing：三者 Title/H1 与职责句清晰；Order Management 明确声明不替代 Product Sourcing；本轮只补了 Order Management → Warehousing 的正文边界链接，未改页面职责或 URL。

---

## 3. 缺失数据及获取方式

| 数据 | 当前状态 | 需要提供的报告 | 统计日期范围 | 必需字段 |
|---|---|---|---|---|
| GSC 搜索表现 | 未连接；无导出 | Search Console → Performance → Export CSV/Google Sheets | 14 天前后：2026-11-25–2026-12-08 / 2026-12-10–2026-12-23；28 天前后：2026-11-11–2026-12-08 / 2026-12-10–2027-01-06；另加 2025 年同期 | Date、Query、Page、Country、Device、Clicks、Impressions、CTR、Average position |
| GSC 索引状态 | 未连接 | Page indexing / URL Inspection 导出或截图 | 2026-12-09 之后 | 页面 URL、Coverage state、Last crawl、Canonical、Indexing allowed |
| GA4 自然搜索访问 | 属性 G-K14PJKDC9H 已在生产注入；无导出/API 访问 | Acquisition → Traffic acquisition（Organic Search）按 Landing page 导出 | 与 GSC 相同的前后窗口 | Landing page、Session source/medium、Sessions、Engaged sessions、Engagement rate、Date |
| GA4 询盘事件 | 事件已定义；无导出 | Events / Conversions 报表导出 | 与 GSC 相同的前后窗口 | generate_lead、form_start、quote_cta_click、whatsapp_click、email_click、page_path、form_type、Date |
| 询盘原始数据 | 无本地导出 | FormSubmit / Web3Forms 提交导出，或 CRM/邮箱询盘台账 | 与 GSC 相同的前后窗口 | 提交时间、来源页面、表单类型、产品/类目、国家、询盘内容摘要 |
| Bing Webmaster | 仅有 IndexNow 提交脚本；无报表导出 | Bing Webmaster Tools → Search Performance 导出 | 与 GSC 相同的前后窗口 | Query、Page、Clicks、Impressions、CTR、Average position |
| Cloudflare 部署时间 | 无 Dashboard/API 访问 | Cloudflare Pages → Deployments 记录 | 2026-12-09 | 部署完成时间、对应 commit、环境（production） |
| Sitemap lastmod | 已读取当前文件，但部分页面 lastmod 早于 12-09 | 无需外部报告；需在复查前确认是否重新生成 | 当前 | 目标 URL、lastmod |

当前 Sitemap 观测：所有目标页面均在 `sitemap.xml` 中；但 Supplier Verification、Kitting、4 篇博客、Amazon Solution、FBA 博客、三个案例的 `lastmod` 仍为 2026-12-07 或 2026-12-08，未反映 2026-12-09 的修改。该字段只是抓取提示，不是页面错误；但会影响 Google 发现更新的速度。

---

## 4. 14 天 / 28 天复查清单

### 4.1 复查节点与对比窗口

| 节点 | 复查日期 | 上线后窗口 | 上线前同长度窗口 | 建议拉数日（考虑 GSC 延迟） |
|---|---|---|---|---|
| 14 天 | 2026-12-23 | 2026-12-10–2026-12-23 | 2026-11-25–2026-12-08 | 2026-12-26 |
| 28 天 | 2027-01-06 | 2026-12-10–2027-01-06 | 2026-11-11–2026-12-08 | 2027-01-09 |
| 年度对照 | 同上 | 2025-12-10–2025-12-23 / 2025-12-10–2026-01-06 | — | 与 14/28 天同步 |

上线日 2026-12-09 为部分自然日，建议不计入上线后窗口，或单独标注。

### 4.2 查询 × 落地页观察矩阵

| 内容簇 | 目标业务查询（示例） | 期望落地页 | 重点观察的“抢占页” |
|---|---|---|---|
| Supplier Verification | china supplier verification、supplier verification service、factory audit china、verify chinese supplier、1688 supplier verification | Supplier Verification 服务页 | 4 篇验厂/避坑博客是否在商业查询中排到服务页之前 |
| Amazon Sourcing | amazon sourcing agent、china sourcing partner for amazon sellers、amazon fba sourcing、source products from china for amazon fba | 商业查询 → Amazon Sourcing Solution；信息型查询 → FBA 博客 | FBA 博客是否抢商业查询；Solution 页是否抢 “how to” 查询 |
| Kitting & Assembly | kitting assembly china、multi supplier kitting、gift set assembly china、product kit sourcing、amazon fba kitting | 商业查询 → Kitting 服务页；信息型 → Multi-Supplier 博客；案例型 → 三个案例页 | Multi-Supplier 博客或案例页是否抢商业查询 |

### 4.3 复查时必须比较的指标

- GSC：Impressions、Clicks、CTR、Average position；按 Query × Page 拆分。
- GA4：Organic Search sessions、Engaged sessions、generate_lead、form_start、quote_cta_click、whatsapp_click、email_click；按 Landing page / page_path 拆分。
- 询盘：按来源页面统计的询盘数量与类型；如 GA4 事件与表单导出不一致，以表单/CRM 为准并记录差异。

### 4.4 数据量判断规则（建议阈值，可按实际调整）

- Query × Page：≥100 曝光且 ≥10 点击才做方向性判断；低于此标记“证据不足”。
- 页面级：≥500 曝光且 ≥25 点击；低于此标记“证据不足”。
- 询盘：≥5 条归因询盘；低于此标记“证据不足”。
- 若曝光增长但点击/询盘不增长，不得直接解释为“修改无效”或“修改有效”，需先排除季节性和 SERP 变化。

### 4.5 分析规则

- 只比较相同长度的时间窗口；优先加做 2025 年同期对照，排除 12 月旺季影响。
- 不把曝光变化直接归因于本轮修改；需同时检查索引延迟、SERP 竞品变化、站点其他改动。
- 重点看“目标业务查询是否更多落到对应服务页”，而不是只看全站总曝光。
- 若发现不相关页面抢占目标查询，先记录 Query × Page 证据，再决定是否调整内链或锚文本；本轮不做预防性改页。
- 样本不足时统一标记“证据不足”，不输出因果结论。

---

## 5. 是否存在必须立即修复的高影响问题

结论：没有发现必须立即修复的高影响页面问题。

已核实的正常项：

- 三组服务页、相关博客与案例页生产均 200，无 404、无异常跳转。
- Title、Meta、H1 与 canonical 均存在且正确；目标页面均可索引。
- 本轮新增/修改的内链均指向正确目标页；1688/Yiwu CTA 链接下划线已生效；Order Management → Warehousing 链接正常。
- check-facts.mjs 0 error；check-snippets.js 通过。
- Kitting MOQ fineprint 已在 Pricing 区块恢复为 1 处，案例区块 0 处；此前的 #14 合并回归已由 #16 修复。

非阻塞记录项：

1. Sitemap lastmod 未更新：目标页面的 lastmod 仍为 2026-12-07/08，未反映 12-09 修改。属抓取提示问题，不是页面内容错误；如希望 14 天复查时 Google 更快发现更新，可在复查前通过手动 workflow 重新生成 sitemap 并走 PR。本轮只记录，未执行。
2. 博客 CTA 按钮既有样式问题：Get Free Supplier Vetting / Get Free Consultation 按钮在 CTA 区块呈细条、橙底深橙字，对比度偏低；该问题在本轮之前已存在，与本次新增链接无关。未纳入本轮修复，避免扩大范围。
3. 待确认项：Cloudflare 实际部署完成时间、GSC 索引/抓取状态、IndexNow workflow 的实际执行结果、GA4/GSC/Bing 的具体数值。没有这些数据前，不对流量或排名变化做结论。

建议：在拿到第 3 节的 GSC/GA4 数据前，不继续改页面、不发布新版本、不扩展优化范围。14 天节点先做“数据可用性 + Query × Page 归属”检查；28 天节点再做趋势判断。

---

## 6. 后续新增页面（2026-12-11）

2026-12-11 新上线 `https://www.milebond.com/blog/custom-gift-set-moq-packaging-order-quantity/`。该页面晚于本报告 2026-12-09 的快照，因此不并入上面的 12 页基线，单独记录在：

[seo-baseline-addendum-20261211.md](./seo-baseline-addendum-20261211.md)

该附录包含新页面的 Title/H1/内链基线、无同页前值的特殊口径、Query × Landing Page 观察矩阵，以及独立的 14 天（2026-12-25）和 28 天（2027-01-08）复查节点。
