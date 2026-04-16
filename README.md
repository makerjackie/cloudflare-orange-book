# Cloudflare Orange Book

![Cloudflare Orange Book Cover](assets/cloudflare-orange-book-cover.png)

一本面向中文读者的 Cloudflare 橙皮书。目标不是把官方文档翻译一遍，而是用更接地气的方式解释 Cloudflare 的产品组合、适用场景、架构取舍，以及中国开发者真正会遇到的问题。

当前首版产物为一份 61 页的 A4 PDF，风格参考 `openclaw-orange-book`，内容基于 Cloudflare 官方资料和必要的社区补充整理而成。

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
- `mj-skills/`：调研、章节规划、写作去 AI 味、HTML 排版和 PDF 生成相关的 `mj-*` skills。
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
3. 用 `mj-book-writer` 和相关技能把内容改成“讲人话”的技术写作，而不是文档腔。
4. 最后走一遍 HTML 排版和 Playwright PDF 输出，确保成品能直接阅读和分发。
