---
part: "Part 2: 网络入口与安全底座"
partEn: Network and Security Foundation
number: "05"
title: WAF、Rate Limiting、Bot Management，安全不是一层外挂
enTitle: Security Basics
summary: 这些安全能力不是一个按钮。它们各管一层入口风险，放在一起才像一套真正能用的防线。
sources:
  - label: Cloudflare WAF
    url: https://developers.cloudflare.com/waf/
  - label: Cloudflare Rate Limiting Rules
    url: https://developers.cloudflare.com/waf/rate-limiting-rules/
  - label: Cloudflare Bot Management
    url: https://developers.cloudflare.com/bots/
---

很多团队第一次开 Cloudflare 的安全能力，心里想的其实很朴素：能不能先把攻击挡在门外。这个想法没错，但容易想歪。WAF、Rate Limiting、Bot Management 不是一层外挂，也不是一个按钮，它们更像三种不同的门口策略。

Cloudflare 的好处，是这些策略都放在离流量入口很近的地方。你不必把每个请求先送进源站，再慢慢判断它是不是可疑。很多常见风险，在入口层就可以先分流。

### 三个能力，管三件事

最容易理解的方式，还是分开看。

- WAF 主要看请求长什么样，适合挡一批已知的 Web 攻击和异常模式。
- Rate Limiting 主要看同一类请求来得是不是太密，适合压住突发滥用和刷接口。
- Bot Management 主要看流量像不像自动化程序，适合识别和处理爬虫、脚本和非人类行为。

这三者不是互相替代，而是互相补位。把它们混成一类，最后往往会出现“明明加了安全，为什么还是有问题”的错觉。

### 它们适合什么场景

如果你有公开网站、登录页、注册页、搜索接口、评论接口、下载接口或者公开 API，这三类能力基本都值得认真看。

尤其是这种场景：你知道会有正常用户，也知道会有人试探、扫站、刷接口、抓内容。Cloudflare 的入口安全能力就在这里很值钱，因为它不是让你等到应用层报错后再补救，而是先在门口做一点判断。

### 常见误解

别把 WAF 当成应用鉴权。WAF 再强，也不是“谁能登录、谁能看数据、谁能改配置”的权限系统。

别把 Rate Limiting 当成完整反爬。限流能压住短时间的爆发，但不能替你判断业务身份、账号行为和风控规则。

也别把 Bot Management 当成“所有自动化都要杀掉”。很多正经业务本身就有自动化客户端、爬取、预取、监控或者集成流量，关键不是全拦，而是分清楚什么该放，什么该挡。

### 边界在哪里

如果你的问题是内部员工访问、租户隔离、设备信任、应用权限这些更偏“谁能进系统”的事，那你要看的就不只是 WAF 了，而是后面的 Zero Trust、Access、Tunnel 那条线。

如果你的问题已经变成高级对抗、长期滥用、复杂脚本行为，也别指望入口层能一劳永逸。安全从来不是一层解决全部，而是入口、应用、日志和人工判断一起配合。

所以这章的核心判断是：Cloudflare 的安全不是外挂式加法，而是入口层的一组不同切面。你越早把 WAF、限流和 Bot 识别分开，后面越不容易把安全理解成一个模糊的“大开关”。
