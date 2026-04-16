---
part: "Part 3: 开发者平台主线"
partEn: "Developer Platform Core"
number: "08"
title: "Pages 和 Static Assets，站点到底该怎么发"
enTitle: "Pages and Static Assets, How to Ship a Site"
summary: "解释 Pages 和 Workers 的分工，以及 Static Assets 为什么更适合 worker-first 项目，避免把两条发布路径混成一条。"
sources:
  - label: Cloudflare Pages
    url: https://developers.cloudflare.com/pages/
  - label: Workers Static Assets
    url: https://developers.cloudflare.com/workers/static-assets/
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
---

做站点的人最常问的不是“能不能发”，而是“到底该怎么发”。在 Cloudflare 里，这个问题通常会分成两条路：一条是 Pages，偏前端和全栈站点交付；另一条是 Workers 加 Static Assets，偏请求逻辑先行的应用。

别把它们理解成重复产品。Pages 适合“我有一个网站或前端项目，要尽快把构建产物发到全球网络上”，而 Static Assets 更像是给 Workers 配的一组静态文件能力，让你在同一个 worker 项目里把页面、脚本、图片和请求逻辑放在一起。

### 先从发布顺序想，而不是从名词想

如果你现在的核心问题是“把一个前端站点稳定、快速地上线”，Pages 往往是最省心的入口。它天然围绕构建、预览和部署去设计，读者一旦把它当成“前端发布链路”，就很容易理解。

如果你的核心问题是“站点背后还有很多请求时判断，前后端边界已经很薄”，那就应该更早看 Workers。这个时候 Static Assets 的价值就显出来了：你不必把前端和后端拆到两个完全不同的托管路径里，可以让同一个 Worker 直接同时负责逻辑和静态资源。

### Pages 和 Workers 的关系不是替代，而是分工

很多团队会把 Pages 当成“静态网站托管”，这太小了。它当然能托管静态站点，但它真正有用的地方，是把全栈应用的发布流程变得很直。你可以把前端、预览、函数能力、构建产物一起纳进同一条链路里。

Workers 则更像通用运行时。只要你的站点开始需要在请求时做事，比如改写内容、注入认证、拼接 API 结果、生成个性化页面，它就会比纯前端托管更贴近问题本身。

### Static Assets 适合什么

Static Assets 最适合那种“Worker 先出来，静态资源只是顺手要有”的项目。它不是一个更花哨的文件柜，而是一种更贴近应用结构的发布方式：代码处理请求，资源跟着代码走。

所以如果你在做一个产品页、文档站、工具站，Pages 可能更自然；如果你在做一个 API 驱动的应用、一个带少量前端壳子的工具，Workers 加 Static Assets 往往更顺。

### 别这样用

别把 Pages 当成所有 Web 项目的默认答案。只要你的请求时逻辑开始变厚，继续把所有事情往 Pages 里塞，最后往往会把边界弄得很难看。

Static Assets 也不是“另一个对象存储”。它负责的是部署产物和站点资源，不负责给你做长期文件管理、业务数据保存或者复杂访问控制。真正需要文件存储时，还是该去看 R2；真正需要业务状态时，还是该看 D1 或 Durable Objects。

把这条线分开，后面整本书都会轻很多：Pages 解决“站点怎么发”，Workers 解决“请求时怎么做事”，Static Assets 解决“站点资源怎么跟应用绑在一起”。
