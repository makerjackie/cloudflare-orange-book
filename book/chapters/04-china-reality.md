---
part: "Part 2: 中国开发者章节"
partEn: China Reality
number: "04"
title: 中国开发者怎样用 Cloudflare
enTitle: The China Reality Check
summary: 面向中国开发者时，Cloudflare 不能只讲“全球网络很强”。必须把全球默认体验、官方 China Network 和社区优选节点三条线拆开说。
sources:
  - label: Cloudflare China Network Overview
    url: https://developers.cloudflare.com/china-network/
  - label: Cloudflare China Network Get Started
    url: https://developers.cloudflare.com/china-network/get-started/
  - label: Cloudflare China Network Available Products
    url: https://developers.cloudflare.com/china-network/reference/available-products/
  - label: Cloudflare ICP
    url: https://developers.cloudflare.com/china-network/concepts/icp/
  - label: XIU2/CloudflareSpeedTest
    url: https://github.com/XIU2/CloudflareSpeedTest
---

如果这本书只按全球口径讲 Cloudflare，对中国开发者其实是不够负责的。因为在中国场景里，真正影响体验的往往不是“产品定义”，而是三件更现实的事：路径、合规和边界。

最容易混淆的地方也在这里。很多人会把“Cloudflare 在全球有强网络”“Cloudflare 有官方 China Network”“社区在做优选节点”混成同一件事。它们完全不是一回事。

### 04.1 先把三条线分开

第一条线，是默认的 Cloudflare 全球网络体验。对不少海外产品、面向全球用户的内容站、静态资源分发来说，这已经够用了。你不一定需要中国境内节点，只需要全球网络整体足够稳。

第二条线，是官方 China Network。官方文档写得很清楚：这是 Enterprise 计划上的单独订阅，由京东云在中国大陆运营一组选定的 Cloudflare 性能和安全产品。它不是免费附送能力，也不是所有账号自动拥有的通道。

第三条线，是社区经常讨论的“优选节点 / 优选 IP”。这更像一种对 Anycast 入口做测速和筛选的现实技巧，典型工具就是 `XIU2/CloudflareSpeedTest` 这一类项目。它能帮你在某些网络环境下找到更顺手的入口，但它不是官方产品，也不是合规方案。

### 04.2 官方 China Network 解决的是“正式交付”

如果你的业务真的要在中国大陆把内容更稳定、更合规地交付出去，官方路径还是 China Network。根据官方文档，这条路至少有几个明确前提：

- 你需要 Enterprise 计划，并额外订阅 China Network。
- 你需要为接入的 apex domain 准备有效 ICP 备案或许可证。
- 你的网站首页需要展示 ICP 编号。
- 京东云需要对域名内容做审核与 vetting。

这一套门槛听起来不轻，但它解决的问题也更正式：不是“偶尔快一点”，而是“以官方合作网络和合规流程交付中国大陆流量”。

### 04.3 官方能力是子集，不是整个平台镜像

还有一个很关键的事实，很多文章写 Cloudflare 中国方案时会轻轻带过：China Network 里的能力是子集，不是全球平台原封不动落进去。

官方 available products 页面已经把这点写得很明确。比如中国网络里可以用一部分缓存、安全和开发者能力，但并非所有产品都等价可用。文档里还直接给了边界说明，例如：

- Cache 是静态缓存主线，不支持 Cache Reserve 或 Tiered Cache。
- R2 不能在中国大陆境内创建 bucket，也不支持在中国大陆内直接自定义域名落地。
- 部分能力会通过 Global Acceleration 这类方式延伸，而不是完全本地化落地。

所以正确心态不是“Cloudflare 在海外有什么，中国一定也原样有”，而是“官方中国方案能提供一组精选能力，并且交付边界非常明确”。

### 04.4 社区“优选节点”可以写，但一定要写对

社区优选节点之所以一直有人聊，是因为它确实对应了一个真实问题：Anycast 很强，但不同运营商、不同地区、不同时间段，落到用户侧的实际路径不一定一样。于是大家会去测速，筛一些更顺手的入口 IP。

问题在于，这类做法很容易被写成神话，好像找到一个“神 IP”就能把中国网络问题一把梭解决。现实远没这么稳定。

更负责任的写法应该是：

- 这是社区经验，不是 Cloudflare 官方能力。
- 它可能改善某一时段、某一运营商、某一地区的体感。
- 它不是 ICP、China Network 或正式中国交付的替代品。
- 它对政策、路由、运营商策略、Cloudflare 侧调整都很敏感，今天有效，不代表下个月还有效。

### 04.5 给中国开发者的实际建议

如果你的用户主要在海外，或者产品本身就是全球服务，那么默认全球网络 + 规范缓存策略，往往已经够用。不要一上来就把中国章节想成“必须单独造一套网络”。

如果你的用户明确主要在中国大陆，且是正式业务交付，那就别把社区优选节点当长期方案。认真评估 China Network、ICP 流程、产品子集，以及是否真的值得走 Enterprise 这条路。

如果你处在中间地带，比如海外 SaaS、国内团队、全球用户，那最实用的办法通常不是追求“一个万能架构”，而是把用户分层：内容站、文档站、控制台、API、上传链路分别看，哪些适合默认全球网络，哪些必须单独做交付判断。

这也是 Cloudflare 在中国语境里最应该被讲清楚的一点：它当然强，但你必须知道自己在走哪条线。默认全球网络、官方 China Network、社区优选节点，三条线的成本、风险和可持续性，完全不是一个量级。
