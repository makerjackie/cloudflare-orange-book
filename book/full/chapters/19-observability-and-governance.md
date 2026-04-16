---
part: "Part 5: 架构、成本与运维"
partEn: Architecture, Cost, and Operations
number: "19"
title: 观测、日志、权限与团队协作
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

很多团队一开始用 Cloudflare 时，通常都很开心：部署快，入口统一，功能也够用。真正开始出问题，是当项目从“个人可维护”变成“多人共用”之后。这个时候，最值钱的就不再是功能本身，而是你能不能看见问题、定位问题、限制权限、管住发布。

### 19.1 先把“看见什么”分开

观测这件事，最怕把所有信号混成一锅。更顺手的做法是把它拆成三层：

- 请求发生了什么。
- 业务逻辑做了什么。
- 团队发布和配置改了什么。

Cloudflare 的控制台、Workers observability、日志导出、GraphQL analytics、WAF 事件、Turnstile 统计、缓存命中率，分别回答的其实不是同一个问题。你如果一上来就只看一个大 dashboard，很容易知道“系统好像有问题”，但不知道问题在哪一层。

### 19.2 日志要能落地，不要只停在页面上

很多排障是靠日志，不是靠漂亮图。Cloudflare 的日志和观测能力足够做基础运维，但前提是你愿意提前设计。

比较实用的做法是：

1. 关键请求打上稳定的 request id。
2. 运行时日志和边缘请求记录能对上。
3. 对外部依赖、数据库、对象存储的错误做分类。
4. 真正需要长期留存的日志，走导出或集中存储。

如果只靠控制台现场看，你会发现一些问题很快就没了，因为时间窗口太短；如果完全不做日志规范，你会发现大家在复盘时只能靠猜。

### 19.3 权限不要共用大号

Cloudflare 这种控制台型平台，最容易出事故的不是技术，而是权限习惯。很多团队默认拿一个主账号干所有事，短期图省事，长期很危险。

更稳妥的方式是把权限拆开：

- 人员加入团队成员，而不是共享密码。
- 发布和管理用不同级别的角色。
- 生产和测试环境尽量分开。
- API token 按最小权限发放。
- 密钥不要写进仓库，也不要靠口口相传。

这不是“流程洁癖”，而是后面真出事故时，你至少能知道是谁改了什么、改到了哪一层。

### 19.4 发布链路要能被追踪

如果一个平台既能手点控制台，又能通过 Wrangler 或 CI 发布，那就一定要尽快定规则，不然团队很快会出现“谁都能改、谁也说不清”的状态。

一个比较健康的基线是：

- 日常发布尽量走自动化。
- 生产环境的配置变更要有记录。
- secrets 和环境变量要有明确归属。
- 预览环境和生产环境的入口不要混。

这样做的好处，不是让发布更慢，而是让排障和回滚不需要大家一起回忆上周到底改了什么。

### 19.5 团队协作的最低标准

一套能长期跑的 Cloudflare 团队实践，通常不需要特别复杂，但至少要做到这几件事：

- 任何生产变更都能追到人和时间。
- 任何接口问题都能在日志里找到对应请求。
- 任何权限都尽量最小化。
- 任何高风险配置都不会只靠口头约定。

做到这一步，Cloudflare 才算真正进入了团队生产环境。否则它只是一个“很好用的个人工具箱”。

