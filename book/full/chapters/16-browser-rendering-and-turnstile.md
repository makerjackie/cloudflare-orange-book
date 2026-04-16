---
part: "Part 4: AI 与浏览器能力"
partEn: AI and Browser Capabilities
number: "16"
title: Browser Run 和 Turnstile
enTitle: Browser Run and Turnstile
summary: Browser Run 负责跑浏览器和自动化，Turnstile 负责在入口处挡住机器流量。一个帮你动手，一个帮你拦门。
sources:
  - label: Cloudflare Browser Run
    url: https://developers.cloudflare.com/browser-run/
  - label: Browser Run CDP
    url: https://developers.cloudflare.com/browser-run/cdp/
  - label: Browser Run live view
    url: https://developers.cloudflare.com/browser-run/features/live-view/
  - label: Cloudflare Turnstile get started
    url: https://developers.cloudflare.com/turnstile/get-started/
  - label: Turnstile token validation
    url: https://developers.cloudflare.com/turnstile/turnstile-analytics/token-validation/
---

这一章放在一起写，其实很顺。

Browser Rendering 现在官方已经改叫 Browser Run 了，意思也更直白，跑一个真正的浏览器；Turnstile 则是反过来，站在你的网站入口上，判断来的人是不是机器。

一个负责“去做”，一个负责“去挡”。

### 16.1 Browser Run 适合做什么

官方现在把 Browser Run 定位成在 Cloudflare 全球网络上运行 headless Chrome，主要场景是自动化、抓取、测试、内容生成。

它有两个常见用法：

- Quick Actions，像截图、PDF、markdown、抓取这类轻任务。
- Browser Sessions，通过 Puppeteer、Playwright、CDP 直接控制浏览器。

如果你的需求是让系统像浏览器一样去看网页、点按钮、拿内容、生成文档，Browser Run 很合适。  
如果你只是本地写一个脚本偶尔跑一下，很多时候本地 Playwright 就够了，不一定非要上 Cloudflare。

### 16.2 Turnstile 解决的不是“验证码”，而是入口摩擦

Turnstile 的设计比老式验证码轻很多。它的流程也很明确，前端挂 widget，服务端拿 token 去 Siteverify 验证。

官方还特意强调了一点，Turnstile 是独立服务，不要求你的网站一定经过 Cloudflare 代理。也就是说，你可以把它当成一个跨部署环境都能用的 bot 防护层。

这让它很适合：

- 登录
- 注册
- 评论
- 表单提交
- 其他容易被滥用的入口

它的价值不是把用户拦得很痛，而是尽量少打扰正常人。

### 16.3 这两个产品怎么一起理解

很多人会把它们混成“浏览器自动化和反爬”，其实不是。

- Browser Run 是给你自己或你的 agent 用的浏览器。
- Turnstile 是给访问你网站的人用的门禁。

前者帮你提高自动化能力，后者帮你降低垃圾流量和滥用。

如果你正在做 AI agent 或自动化系统，这个组合尤其有意思。Browser Run 可以让 agent 去执行网页任务，Turnstile 则可以保护你的用户入口不被机器刷爆。

### 16.4 什么时候 Cloudflare 这条路更合适

如果你本来就在 Cloudflare 上部署应用，或者你需要把浏览器自动化接进 Workers、Agents、内容抓取、测试流水线，这条路很顺手。

Turnstile 也一样。如果你想要的是低摩擦、云端托管、前后端都能清楚理解的 bot 防护，Turnstile 比自己拼一套复杂风控更轻。

但如果你已经有一套很成熟的浏览器农场、内部抓取平台，或者已有强风控体系，那就不一定值得全换。Cloudflare 这里更像是一个好上手、好集成的选项，不是唯一选项。

### 16.5 一个提醒

这章最重要的提醒有两个。

第一，Turnstile 一定要做服务端验证，只挂前端 widget 是不完整的。  
第二，Browser Run 不是无限制浏览器资源，名字虽然改了，浏览器自动化的成本、并发和权限问题还是要认真看文档。

更直白一点，Browser Run 负责把浏览器搬到云边，Turnstile 负责把门守住。两者都很好用，但都不是“开了就完事”的那种产品。
