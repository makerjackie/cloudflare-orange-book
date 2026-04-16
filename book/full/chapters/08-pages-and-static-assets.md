---
part: "Part 3: 开发者平台主线"
partEn: "Developer Platform Core"
number: "08"
title: "Pages 与 Static Assets，站点怎么发"
enTitle: "Pages and Static Assets, How to Ship a Site"
summary: "把 Pages、Workers 和 Static Assets 的分工讲清楚，避免把发布链路和运行时链路混成一条。"
sources:
  - label: Cloudflare Pages
    url: https://developers.cloudflare.com/pages/
  - label: Pages Functions
    url: https://developers.cloudflare.com/pages/functions/
  - label: Workers Static Assets
    url: https://developers.cloudflare.com/workers/static-assets/
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
---

站点最容易被低估的问题，不是“能不能上线”，而是“上线之后，代码和资源到底放哪”。在 Cloudflare 里，这个问题通常有两条路：Pages 偏站点交付，Workers 加 Static Assets 偏请求逻辑先行的应用。

别把它们看成重复产品。Pages 解决的是 Git 驱动的发布和预览，Workers 解决的是请求时计算，Static Assets 解决的是把静态资源跟 worker 项目绑在一起。三者不是一条线上的同一个按钮，而是三种不同的落点。

### 主表

| 维度 | 说明 |
| --- | --- |
| 定位 | Pages 是站点发布平台；Static Assets 是 Workers 的静态资源能力。 |
| 最适合 | Pages 适合前端站、文档站、框架站和 Git 驱动交付；Static Assets 适合 worker-first 项目。 |
| 不适合 | Pages 不适合继续承载越来越厚的请求时逻辑；Static Assets 不适合被当成文件存储系统。 |
| 常见组合 | Pages + Functions、Workers + Static Assets、Workers + R2、Workers + D1。 |
| 最容易误解 | 把 Pages 当成“只有静态托管”，或者把 Static Assets 当成另一个对象存储。 |

### 先分清发布路径和运行时路径

如果你最关心的是构建、预览、回滚和把前端站点稳定发出去，Pages 往往更顺手。它围绕站点交付去设计，读者一旦把它看成“Git 驱动的发布链路”，就很容易理解它的价值。

如果你的项目从一开始就是请求逻辑先行，比如 API 驱动的应用、前后端边界很薄的工具、或者需要边缘判断的产品，Workers 往往更自然。这个时候 Static Assets 的意义就很大：静态资源不用再跟逻辑拆成两套系统。

### 什么时候该用，什么时候别用

| 该用 | 别用 |
| --- | --- |
| 你要发的是前端站、文档站、营销页、框架站。 | 你要的是一个厚请求层，还继续把所有逻辑往 Pages 里堆。 |
| 你想要 Git 提交即部署、预览、回滚和清晰的站点发布流程。 | 你把 Static Assets 当长期文件仓库、业务附件仓库或对象存储。 |
| 你的代码主要是站点交付，动态逻辑只是附带。 | 你的核心问题其实是“请求时到底怎么做事”。 |

### Pages、Workers、Static Assets 的关系

| 产品 | 负责什么 | 该怎么理解 |
| --- | --- | --- |
| Pages | 站点发布和全栈站点交付。 | 更像发布平台，不是独立于 Workers 的另一套宇宙。 |
| Pages Functions | 站点里的动态逻辑。 | 本质上还是 Workers 体系里的请求时代码。 |
| Workers | 通用请求运行时。 | 适合把站点逻辑、鉴权、数据拼装放在一起。 |
| Static Assets | Worker 项目里的静态资源。 | 适合把页面、图片、脚本跟代码绑在同一个应用里。 |

### 常见误解

- 误解一：Pages 只是静态网站托管。实际上它能覆盖更完整的站点交付流程。
- 误解二：Workers + Static Assets 是 Pages 的重复版。其实它更偏请求逻辑优先的应用形态。
- 误解三：Static Assets 可以替代文件存储。它只管应用资源，不管长期业务文件。

### 边界在哪里

- Pages 解决“站点怎么发”。
- Workers 解决“请求时怎么做事”。
- Static Assets 解决“资源怎么跟代码一起发”。

> 核心建议：先判断你要的是站点发布，还是请求编排。前者优先看 Pages，后者优先看 Workers，资源跟应用绑定时再看 Static Assets。
