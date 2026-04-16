---
part: "Part 4: AI 与浏览器能力"
partEn: AI and Browser Capabilities
number: "16"
title: Browser Run 和 Turnstile
enTitle: Browser Run and Turnstile
summary: Browser Run 负责执行浏览器任务，Turnstile 负责守住入口。一个是执行层，一个是入口层。
sources:
  - label: Cloudflare Browser Run
    url: https://developers.cloudflare.com/browser-run/
  - label: Browser Run pricing
    url: https://developers.cloudflare.com/browser-run/pricing/
  - label: Browser Run limits
    url: https://developers.cloudflare.com/browser-run/limits/
  - label: Browser Run CDP
    url: https://developers.cloudflare.com/browser-run/cdp/
  - label: Browser Run live view
    url: https://developers.cloudflare.com/browser-run/features/live-view/
  - label: Cloudflare Turnstile get started
    url: https://developers.cloudflare.com/turnstile/get-started/
  - label: Turnstile widgets
    url: https://developers.cloudflare.com/turnstile/concepts/widget/
  - label: Turnstile plans
    url: https://developers.cloudflare.com/turnstile/plans/
  - label: Turnstile token validation
    url: https://developers.cloudflare.com/turnstile/turnstile-analytics/token-validation/
---

Browser Rendering 现在官方已经改叫 Browser Run 了，意思也更直白，跑一个真正的浏览器；Turnstile 则站在你的网站入口上，判断来的人是不是机器。

一个负责“去做”，一个负责“去挡”。

| 维度 | Browser Run | Turnstile |
| --- | --- | --- |
| 角色 | 浏览器执行层 | 入口防护层 |
| 最适合 | 自动化、抓取、测试、内容生成 | 登录、注册、评论、表单、防刷 |
| 不适合 | 当成普通 API 计算层 | 当成完整风控平台 |
| 常见组合 | `Workers + Browser Run` | `Pages / Workers + Turnstile` |
| 最容易误解 | 以为它只是“云上的 Playwright” | 以为它就是传统验证码 |

### 16.1 Browser Run 适合做什么

官方现在把 Browser Run 定位成在 Cloudflare 全球网络上运行 headless Chrome，主要场景是自动化、抓取、测试、内容生成。

它有两个常见用法：

- Quick Actions，像截图、PDF、markdown、抓取这类轻任务。
- Browser Sessions，通过 Puppeteer、Playwright、CDP 直接控制浏览器。

如果你的需求是让系统像浏览器一样去看网页、点按钮、拿内容、生成文档，Browser Run 很合适。  
如果你只是本地写一个脚本偶尔跑一下，很多时候本地 Playwright 就够了，不一定非要上 Cloudflare。

### 16.2 Browser Run 的两种用法

| 用法 | 适合的动作 | 你会得到什么 |
| --- | --- | --- |
| Quick Actions | 截图、PDF、抓取、简单转换 | 快速完成单步任务 |
| Browser Sessions | 登录、点按钮、填表、长交互 | 完整控制一个浏览器会话 |

Browser Run 不是只给测试用，它也能给自动化 agent、内容抓取、批量检查和网页工作流提供真正的浏览器环境。

### 16.3 Turnstile 解决的不是“验证码”，而是入口摩擦

Turnstile 的设计比老式验证码轻很多。它的流程也很明确，前端挂 widget，服务端拿 token 去 Siteverify 验证。

官方还特意强调了一点，Turnstile 是独立服务，不要求你的网站一定经过 Cloudflare 代理。也就是说，你可以把它当成一个跨部署环境都能用的 bot 防护层。

这让它很适合：

- 登录
- 注册
- 评论
- 表单提交
- 其他容易被滥用的入口

它的价值不是把用户拦得很痛，而是尽量少打扰正常人。

### 16.4 Turnstile 的几种 widget 方式

| 类型 | 交互感 | 适合谁 | 你该记住什么 |
| --- | --- | --- | --- |
| Managed | 最轻 | 大多数站点 | 默认方案，通常最省事 |
| Non-interactive | 很轻 | 想减少干扰的站点 | 尽量少打扰用户 |
| Invisible | 最轻 | 想把摩擦压到最低的入口 | 不要以为看不见就等于不验证 |

### 16.5 这两个产品怎么一起理解

很多人会把它们混成“浏览器自动化和反爬”，其实不是。

- Browser Run 是给你自己或你的 agent 用的浏览器。
- Turnstile 是给访问你网站的人用的门禁。

前者帮你提高自动化能力，后者帮你降低垃圾流量和滥用。

如果你正在做 AI agent 或自动化系统，这个组合尤其有意思。Browser Run 可以让 agent 去执行网页任务，Turnstile 则可以保护你的用户入口不被机器刷爆。

### 16.6 什么时候 Cloudflare 这条路更合适

如果你本来就在 Cloudflare 上部署应用，或者你需要把浏览器自动化接进 Workers、Agents、内容抓取、测试流水线，这条路很顺手。

Turnstile 也一样。如果你想要的是低摩擦、云端托管、前后端都能清楚理解的 bot 防护，Turnstile 比自己拼一套复杂风控更轻。

但如果你已经有一套很成熟的浏览器农场、内部抓取平台，或者已有强风控体系，那就不一定值得全换。Cloudflare 这里更像是一个好上手、好集成的选项，不是唯一选项。

### 16.7 上线前先补这张表

| 上线点 | Browser Run | Turnstile |
| --- | --- | --- |
| 先补什么 | 并发、时长、权限、输出类型 | 服务端 Siteverify、widget 计划、hostname 范围 |
| 最常见误用 | 当成无限浏览器池 | 只挂前端 widget，不做服务端验证 |
| 真正要看什么 | 浏览器资源和会话权限 | 入口校验闭环是否完整 |

Browser Run 负责把浏览器搬到云边，Turnstile 负责把门守住。两者都适合放进生产链路，但都需要把最后一层验证和限额补齐。

> 核心建议：Browser Run 是执行层，Turnstile 是入口层。一个让你的系统能动起来，一个让你的入口别被刷烂。
