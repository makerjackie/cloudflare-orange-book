---
part: "Part 5: 架构、成本与运维"
partEn: Architecture, Cost, and Operations
number: "19"
title: 观测、日志、权限和团队协作
enTitle: Observability, Logs, Permissions, and Team Collaboration
summary: 真正让 Cloudflare 进入团队生产环境的，不是会不会用，而是能不能看见问题、管住权限、让多人协作不互相踩脚。
sources:
  - label: Cloudflare Workers Observability
    url: https://developers.cloudflare.com/workers/observability/
  - label: Cloudflare Logs and Logpush
    url: https://developers.cloudflare.com/logs/logpush/
  - label: Cloudflare GraphQL Analytics API
    url: https://developers.cloudflare.com/analytics/graphql-api/
  - label: Cloudflare API Tokens
    url: https://developers.cloudflare.com/fundamentals/api/get-started/create-token/
  - label: Cloudflare Account Roles
    url: https://developers.cloudflare.com/fundamentals/account-and-billing/account-roles/
  - label: Cloudflare Secrets
    url: https://developers.cloudflare.com/workers/configuration/secrets/
---

很多团队一开始用 Cloudflare 时都很开心：部署快，入口统一，功能也够用。真正开始出问题，是项目从“个人可维护”变成“多人共用”之后。这个时候，最值钱的就不再是功能本身，而是你能不能看见问题、定位问题、限制权限、管住发布。

### 19.1 先看主表

| 你想看见什么 | 典型工具/能力 | 适合回答的问题 | 不适合回答的问题 |
| --- | --- | --- | --- |
| 请求层 | Workers observability、日志、GraphQL analytics。 | 这次请求有没有进来，在哪个阶段慢了。 | 谁改了配置。 |
| 安全层 | WAF 事件、Bot 分数、Turnstile 统计。 | 谁被拦了，为什么被拦。 | 业务逻辑为什么报错。 |
| 发布层 | Wrangler、CI、控制台操作记录。 | 是谁改了什么，什么时候改的。 | 线上慢的根因。 |
| 凭据层 | API token、secrets、账号角色。 | 谁能做什么，密钥放哪。 | 单次请求为什么失败。 |

### 19.2 观测这件事要先分层

观测最怕把所有信号混成一锅。更顺手的做法是把它拆成三层。

- 请求发生了什么。
- 业务逻辑做了什么。
- 团队发布和配置改了什么。

Cloudflare 的控制台、Workers observability、日志导出、GraphQL analytics、WAF 事件、Turnstile 统计、缓存命中率，分别回答的其实不是同一个问题。你如果一上来就只看一个大 dashboard，很容易知道“系统好像有问题”，但不知道问题在哪一层。

### 19.3 日志要能落地，不要只停在页面上

很多排障是靠日志，不是靠漂亮图。Cloudflare 的日志和观测能力足够做基础运维，但前提是你愿意提前设计。

比较实用的做法是：

1. 关键请求打上稳定的 request id。
2. 运行时日志和边缘请求记录能对上。
3. 对外部依赖、数据库、对象存储的错误做分类。
4. 真正需要长期留存的日志，走导出或集中存储。

如果只靠控制台现场看，你会发现一些问题很快就没了，因为时间窗口太短；如果完全不做日志规范，你会发现大家在复盘时只能靠猜。

### 19.4 权限不要共用大号

Cloudflare 这种控制台型平台，最容易出事故的不是技术，而是权限习惯。很多团队默认拿一个主账号干所有事，短期图省事，长期很危险。

| 动作 | 更稳妥的做法 | 为什么 |
| --- | --- | --- |
| 日常发布 | 走自动化。 | 结果可追踪。 |
| 生产改配置 | 留记录。 | 出事时能回溯。 |
| 发 token | 最小权限。 | 降低误伤面。 |
| 管 secrets | 不进仓库。 | 避免扩散。 |
| 区分环境 | 预览和生产分开。 | 不让测试动作误进生产。 |

这不是流程洁癖，而是后面真出事故时，你至少能知道是谁改了什么、改到了哪一层。

### 19.5 团队协作的最低标准

一套能长期跑的 Cloudflare 团队实践，不需要特别复杂，但至少要做到这几件事：

- 任何生产变更都能追到人和时间。
- 任何接口问题都能在日志里找到对应请求。
- 任何权限都尽量最小化。
- 任何高风险配置都不会只靠口头约定。

> 核心建议：Cloudflare 进入团队生产环境，不是靠“功能都开了”，而是靠“谁做了什么、出了什么事、怎么改回来”都能说清楚。
