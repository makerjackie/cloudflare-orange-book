# Cloudflare Orange Book

![Cloudflare Orange Book Cover](assets/cloudflare-orange-book-cover.png)

一本面向中文读者的 Cloudflare 橙皮书。目标不是把官方文档翻译一遍，而是像 `openclaw-orange-book` 那样，把复杂产品整理成一份可扫读、可判断、可下载传播的技术手册。

当前主产物是 `v1.1` 的 81 页 A4 PDF，内容按「认识平台 -> 网络与安全 -> 开发主线 -> AI 与浏览器 -> 架构与运维 -> 中国章节 -> 速查附录」组织，事实优先来自 Cloudflare 官方文档和官方产品页，并补了免费层与付费方式总表。

## 下载

- PDF: [cloudflare-orange-book-full.pdf](book/full/output/cloudflare-orange-book-full.pdf)
- HTML: [cloudflare-orange-book-full.html](book/full/output/cloudflare-orange-book-full.html)

## 这本书包含什么

- Cloudflare 平台总览：从网络入口、缓存、安全到底层运行时，先建立产品地图，再进入具体模块。
- 开发主线：Pages、Workers、R2、D1、Durable Objects、KV、Queues、Workflows。
- AI 主线：Workers AI、Vectorize、AI Gateway、Agents SDK、Browser Run。
- 运营与治理：可观测性、成本边界、架构模式、团队协作和权限治理。
- 中国专题：China Network、备案现实、优选 IP 与社区路径的真实边界。

## 仓库内容

- `book/full/chapters/`：整本书的章节 Markdown。
- `book/full/output/`：生成后的完整 HTML 和 PDF。
- `mj-skills/`：调研、章节规划、橙皮书写作、HTML 排版和 PDF 生成相关的 `mj-*` skills。
- `research/`：官方资料优先的 research notes 和 source map。

## 生成方式

```bash
npm install
npx playwright install chromium
npm run check:full
npm run build:full
```

生成结果默认写到：

- `book/full/output/cloudflare-orange-book-full.html`
- `book/full/output/cloudflare-orange-book-full.pdf`

## 写作方法

这本书背后的流程是：

1. 先做官方资料优先的调研，把事实锚点固定下来。
2. 再拆目录、章节 brief 和 source pack，避免写作时一路飘。
3. 用 `mj-orange-book-writer` 把章节收成「判断 + 主表 + 边界 + 核心建议」的橙皮书写法。
4. 最后走一遍 HTML 排版和 Playwright PDF 输出，确保目录、正文页和表格都像一本书，而不是网页截图。
