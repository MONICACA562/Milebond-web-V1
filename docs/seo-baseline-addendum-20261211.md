# Milebond SEO Baseline Addendum — Custom Gift Set MOQ Article

- 报告日期：2026-12-11（Asia/Shanghai）
- 关联主报告：[seo-post-launch-baseline-20261209.md](./seo-post-launch-baseline-20261209.md)
- 性质：新增页面的独立监测基线；主报告保持 2026-12-09 的历史快照不变
- 上新时间：PR #18，merge commit `91b81d6`，Cloudflare Pages 部署完成 2026-12-11 13:05:51（Asia/Shanghai）
- 生产核验：页面 200；Title、H1、Meta、Canonical、3 个 JSON-LD、8 个 FAQ、封面、博客列表卡片、sitemap 均已验证

---

## 1. 页面基线

| 项目 | 内容 |
|---|---|
| URL | `https://www.milebond.com/blog/custom-gift-set-moq-packaging-order-quantity/` |
| Title | `Custom Gift Set MOQ: Why Packaging Determines Your Order Quantity` |
| H1 | `Why Is the MOQ for a Custom Gift Set Higher Than the MOQ for Its Individual Products?` |
| Meta Description | `Why can you source individual products in small quantities but not customize the complete gift set? Learn how packaging, printing and supplier coordination affect MOQ.` |
| Canonical | `https://www.milebond.com/blog/custom-gift-set-moq-packaging-order-quantity/` |
| 发布日期 | 2026-12-10（文章标注）；实际上线 2026-12-11 |
| 结构化数据 | `BlogPosting`、`BreadcrumbList`、`FAQPage`（8 个问题） |
| 封面 | `/assets/blog-covers/custom-gift-set-moq-packaging.jpg`，1200×675，86.5 KB |
| 主要入站链接 | `blog/index.html` 首卡：`Why Is the MOQ for a Custom Gift Set Higher Than the MOQ for Its Individual Products?` |
| 主要出站链接 | Kitting & Assembly：`China kitting and assembly for multi-supplier orders`；Order Management：`China order management and supplier coordination`；首页：`China sourcing and procurement partner`；CTA：`Request a gift set quote` → `/free-quote` |
| 当前服务页入站链接 | 暂无。Kitting、Order Management 等服务页尚未回链本文；本轮不修改服务页 |

> 封面说明：当前封面使用用户提供的参考拼图，源图仅 296×249，含尺寸标注和中文文字；已按 16:9 放入 1200×675 画布。若后续替换为更高分辨率、无文字的 B2B 摄影图，直接覆盖同名 JPG 即可。

---

## 2. 数据状态与基线口径

### 2.1 当前可得数据

- GSC：**缺失**。当前环境未连接 Search Console，工作区无导出文件。
- GA4：**缺失**。属性 `G-K14PJKDC9H` 已在生产注入，但无导出/API 访问权限。
- Bing Webmaster：**缺失**。仅有 IndexNow 提交脚本，无报表导出。
- 询盘原始数据：**缺失**。无 FormSubmit / Web3Forms 或 CRM 导出。

### 2.2 新页面的特殊口径

该 URL 于 2026-12-11 才上线，**没有同页面的上线前历史数据**。因此：

- 不能把“上线前 0 曝光”当作有效对照；
- 14/28 天复查应以**站点整体**和**同主题文章**（`multi-supplier-product-kits-china`、`reduce-moq-chinese-supplier`、`amazon-moq-inventory-planning`）作为参照；
- 新页面早期样本量低，未达到阈值时统一标记“证据不足”。

### 2.3 需要获取的报告

| 数据 | 获取路径 | 日期范围 | 必需字段 |
|---|---|---|---|
| GSC 搜索表现 | Search Console → Performance → Export CSV / Google Sheets | 14 天：2026-12-12–2026-12-25；28 天：2026-12-12–2027-01-08 | Date、Query、Page、Clicks、Impressions、CTR、Average position |
| GSC 索引状态 | Indexing → Pages；URL Inspection | 2026-12-11 之后 | Coverage state、Last crawl、Canonical、Indexing allowed |
| GA4 自然搜索 | 属性 `G-K14PJKDC9H` → Acquisition → Traffic acquisition，筛选 Organic Search | 与 GSC 相同 | Landing page、Sessions、Engaged sessions、Engagement rate、Date |
| GA4 询盘事件 | Reports → Engagement → Events，或 Explore | 与 GSC 相同 | `generate_lead`、`form_start`、`quote_cta_click`、`whatsapp_click`、`email_click`、page_path、Date |
| 询盘原始数据 | FormSubmit / Web3Forms 或 CRM 导出 | 与 GSC 相同 | 提交时间、来源页面、表单类型、产品/类目、国家 |

---

## 3. Query × Landing Page 观察矩阵

| 目标查询（示例） | 期望落地页 | 需要观察的竞争页面 |
|---|---|---|
| custom gift set MOQ | 本文章 | `multi-supplier-product-kits-china` 是否抢占 |
| MOQ for custom gift sets | 本文章 | `reduce-moq-chinese-supplier` |
| low MOQ custom gift boxes | 本文章 / Kitting 服务页 | Kitting 服务页是否更适合商业意图 |
| custom packaging minimum order quantity | 本文章 | 包装/印刷相关文章 |
| MOQ for printed inserts | 本文章 | `multi-supplier-product-kits-china` |
| small batch branded gift sets | 本文章 | Kitting 服务页 |
| multi-supplier gift set sourcing | 本文章 / Kitting 服务页 | Kitting 服务页 |
| how to reduce MOQ for customized products | 本文章 / `reduce-moq-chinese-supplier` | 现有 MOQ 文章是否分流 |

判断原则：

- 信息型查询（why / how / what）应由本文章承接；
- 商业型查询（service / supplier / quote）应由 Kitting 或相关服务页承接；
- 若本文章在商业查询中排到服务页之前，先记录 Query × Page 证据，再决定是否调整内链或锚文本，不直接改页。

---

## 4. 14 天 / 28 天复查节点

| 节点 | 复查日期 | 上线后窗口 | 建议拉数日 | 说明 |
|---|---|---|---|---|
| 14 天 | 2026-12-25 | 2026-12-12–2026-12-25 | 2026-12-28 | 新页面无同页前值，按站点/同主题文章对照 |
| 28 天 | 2027-01-08 | 2026-12-12–2027-01-08 | 2027-01-11 | 同时对照 14 天节点看趋势 |

复查指标：

- GSC：Impressions、Clicks、CTR、Average position；按 Query × Page 拆分。
- GA4：Organic Search sessions、Engaged sessions、`generate_lead`、`form_start`、`quote_cta_click`。
- 询盘：按来源页面统计的询盘数量与类型。

样本阈值（建议）：

- Query × Page：≥100 曝光且 ≥10 点击再做方向性判断；
- 页面级：≥500 曝光且 ≥25 点击；
- 询盘：≥5 条归因询盘；
- 低于阈值统一标记“证据不足”，不输出因果结论。

分析规则：

- 先确认页面已被 Google 收录；未收录时，排名与点击数据不具解释力。
- 不把曝光变化直接归因于本文上线；排除 12 月旺季、SERP 变化和站点其他改动。
- 不因早期低样本而改标题、正文或内链；至少等到 28 天节点并达到样本阈值。

---

## 5. 当前是否存在高影响问题

**没有发现必须立即修复的高影响页面问题。**

已核实的正常项：

- 生产 URL 200；Title、H1、Meta、Canonical、JSON-LD、FAQ、封面、博客卡片、sitemap 均正常。
- 出站内链目标均返回 200。
- `check-facts` 0 error；`check-snippets` 通过。

非阻塞记录项：

1. 封面为低分辨率参考拼图（296×249 放大），含图内文字；不影响页面功能，但影响视觉质量。
2. 文章目前没有来自 Kitting / Order Management 服务页的入站链接；本轮按“不修改服务页”的要求未添加。是否补链，应等 14/28 天数据显示需要时再决定。
3. GSC/GA4/Bing 数据缺失；在数据到位前，复查只能做索引与结构核验，不能判断流量或排名变化。
