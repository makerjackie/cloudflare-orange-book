# Cloudflare Orange Book Source Pack

写作原则：优先用 Cloudflare 官方文档和官方产品页，不让二手媒体替代产品事实。社区资料只用于解释现实世界的使用差异，不得写成官方承诺。

## 通用入口

- Docs index: https://developers.cloudflare.com/
- Docs llms.txt: https://developers.cloudflare.com/llms.txt
- Docs llms-full.txt: https://developers.cloudflare.com/llms-full.txt
- Changelog: https://developers.cloudflare.com/changelog/
- Network overview: https://www.cloudflare.com/network/

## 写作时必须优先回答的问题

每一章都先回答这些，再落正文：

1. 这章讲的是入口、运行时、存储、协调、消息、流程，还是 AI 控制层？
2. 读者最容易把它和谁混淆？
3. 什么情况下不要选它？
4. 这章最适合放哪张表？

## 按 Part 分组

### Part 1: 认识 Cloudflare

- Workers overview: https://developers.cloudflare.com/workers/
- Pages overview: https://developers.cloudflare.com/pages/
- Cloudflare network: https://www.cloudflare.com/network/
- Choosing a data or storage product: https://developers.cloudflare.com/workers/platform/storage-options/

建议表格：

- `Cloudflare 平台分层总览`
- `入口 / 运行时 / 数据 / 异步 / AI 的产品地图`
- `先学什么，后学什么`

### Part 2: 网络入口与安全底座

- DNS: https://developers.cloudflare.com/dns/
- Internal DNS: https://developers.cloudflare.com/dns/internal-dns/
- Cache overview: https://developers.cloudflare.com/cache/
- Default cache behavior: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
- WAF overview: https://developers.cloudflare.com/waf/
- Security features interoperability: https://developers.cloudflare.com/waf/feature-interoperability/
- Rate limiting rules: https://developers.cloudflare.com/waf/rate-limiting-rules/
- Workers Rate Limiting API: https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
- Bots overview: https://developers.cloudflare.com/bots/
- Bot Management: https://developers.cloudflare.com/bots/get-started/bot-management/
- JavaScript Detections: https://developers.cloudflare.com/bots/reference/javascript-detections/
- Cloudflare One: https://developers.cloudflare.com/cloudflare-one/
- Access controls: https://developers.cloudflare.com/cloudflare-one/access-controls/
- Tunnel overview: https://developers.cloudflare.com/tunnel/
- Tunnel routing: https://developers.cloudflare.com/tunnel/routing/
- Non-HTTP applications: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/

建议表格：

- `DNS / Cache / WAF / Bot 的职责边界表`
- `规则型限流 vs 代码型限流`
- `Tunnel / Access / 传统 VPN`

### Part 3: 开发者平台主线

- Workers overview: https://developers.cloudflare.com/workers/
- Bindings: https://developers.cloudflare.com/workers/runtime-apis/bindings/
- Pages overview: https://developers.cloudflare.com/pages/
- Pages Functions: https://developers.cloudflare.com/pages/functions/
- Static Assets: https://developers.cloudflare.com/workers/static-assets/
- R2 overview: https://developers.cloudflare.com/r2/
- How R2 works: https://developers.cloudflare.com/r2/how-r2-works/
- Public buckets: https://developers.cloudflare.com/r2/data-access/public-buckets/
- D1 overview: https://developers.cloudflare.com/d1/
- D1 limits: https://developers.cloudflare.com/d1/platform/limits/
- Durable Objects overview: https://developers.cloudflare.com/durable-objects/
- Rules of Durable Objects: https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/
- KV overview: https://developers.cloudflare.com/kv/
- How KV works: https://developers.cloudflare.com/kv/concepts/how-kv-works/
- Queues overview: https://developers.cloudflare.com/queues/
- Workflows overview: https://developers.cloudflare.com/workflows/
- Storage product chooser: https://developers.cloudflare.com/workers/platform/storage-options/

建议表格：

- `Workers vs Pages`
- `R2 / D1 / Durable Objects / KV / Queues / Workflows 选型表`
- `D1 vs SQLite in Durable Objects`
- `Queues vs Workflows`

### Part 4: AI 与浏览器能力

- Workers AI overview: https://developers.cloudflare.com/workers-ai/
- Workers AI pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Vectorize overview: https://developers.cloudflare.com/vectorize/
- Vectorize limits: https://developers.cloudflare.com/vectorize/platform/limits/
- AI Gateway overview: https://developers.cloudflare.com/ai-gateway/
- AI Gateway features: https://developers.cloudflare.com/ai-gateway/features/
- Workers AI via AI Gateway: https://developers.cloudflare.com/ai-gateway/usage/providers/workersai/
- Agents overview: https://developers.cloudflare.com/agents/
- Agents API: https://developers.cloudflare.com/agents/api-reference/agents-api/
- Agents client SDK: https://developers.cloudflare.com/agents/api-reference/client-sdk/
- Browser Run overview: https://developers.cloudflare.com/browser-run/
- Browser Run pricing: https://developers.cloudflare.com/browser-run/pricing/
- Browser Run limits: https://developers.cloudflare.com/browser-run/limits/
- Turnstile overview: https://developers.cloudflare.com/turnstile/
- Turnstile plans: https://developers.cloudflare.com/turnstile/plans/
- Turnstile widgets: https://developers.cloudflare.com/turnstile/concepts/widget/

建议表格：

- `Workers AI / AI Gateway / Vectorize / Agents SDK 的分工表`
- `Browser Run Quick Actions vs Browser Sessions`
- `Turnstile 的接入模式与限制`

### Part 5: 架构、成本与运维

- Wrangler: https://developers.cloudflare.com/workers/wrangler/
- Workers observability: https://developers.cloudflare.com/workers/observability/
- D1 limits: https://developers.cloudflare.com/d1/platform/limits/
- Durable Objects limits: https://developers.cloudflare.com/durable-objects/platform/limits/
- Vectorize limits: https://developers.cloudflare.com/vectorize/platform/limits/
- Browser Run limits: https://developers.cloudflare.com/browser-run/limits/
- 各产品 pricing / limits 页面按需查询

建议表格：

- `四种常见架构拼法`
- `最容易先撞墙的限制`
- `个人项目 / 小团队 / 企业的治理能力差异`

### Part 6: 中国开发者章节

- China Network overview: https://developers.cloudflare.com/china-network/
- Available products and features: https://developers.cloudflare.com/china-network/reference/available-products/
- China Network FAQ: https://developers.cloudflare.com/china-network/faq/
- ICP: https://developers.cloudflare.com/china-network/concepts/icp/
- Get started: https://developers.cloudflare.com/china-network/get-started/
- Community reference: https://github.com/XIU2/CloudflareSpeedTest

建议表格：

- `默认全球网络 vs China Network vs 社区优选路径`
- `China Network 可用产品表`
- `哪些能力在中国章节里最容易被误读`

## 写作约束

- 不把 community hack 写成官方承诺
- 不把 marketing 口径写成技术保证
- 避免大量易过时数字，除非章节必须比较价格或限制
- 正文优先写决策逻辑，附录再承担速查表和资料索引
