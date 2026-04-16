---
part: "Part 2: 网络入口与安全底座"
partEn: "Network and Security Foundation"
number: "06"
title: "Zero Trust、Tunnel、Access，Cloudflare 不只有公网入口"
enTitle: "Zero Trust, Tunnel, and Access"
summary: "私有应用接入 Cloudflare 时，先收入口，再管身份，最后再看 Zero Trust 这一整层。"
sources:
  - label: Cloudflare One
    url: https://developers.cloudflare.com/cloudflare-one/
  - label: Cloudflare Tunnel
    url: https://developers.cloudflare.com/tunnel/
  - label: Cloudflare Access controls
    url: https://developers.cloudflare.com/cloudflare-one/access-controls/
  - label: Non-HTTP applications
    url: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/non-http/
---

判断先放前面：私有应用接入 Cloudflare，顺序不是先研究一堆安全名词，而是先收住入口，再管谁能进来。

| 层 | 解决什么 | 不解决什么 | 适合谁 |
| --- | --- | --- | --- |
| Tunnel | 把服务从“开着公网口子”变成“由内向外连到 Cloudflare” | 不负责决定谁能访问 | 需要把 origin 收起来的人。 |
| Access | 先认证，再授权 | 不负责替你把网络连通性搭好 | 需要控制访问者身份的人。 |
| Zero Trust | 把身份、设备和策略放进同一套控制面 | 不是单一产品按钮 | 需要统一治理私有访问的人。 |

### 先把顺序摆正

别把 Tunnel 想成普通反向代理，它更像是一条由你的机器主动连出去的受控通道。官方的主线就是 outbound-only，不需要你把源站对公网直接开口。

Tunnel 的价值不是“酷”，而是省掉暴露 origin IP、开入站防火墙口、到处配 NAT 和端口转发这些杂事。它还能把 HTTP、HTTPS、TCP、SSH、RDP 等应用放进同一条受控路径里。

Access 则不是给网站套一个登录框这么简单。它真正解决的是“这台机器上的这个应用，应该允许谁、在什么条件下、从什么身份体系进来”。如果你已经有 GitHub、Google、Okta 之类的身份源，Access 往往比自己手写一套管理后台更干脆。

### Tunnel 解决的是门，Access 解决的是人

这两者经常一起出现，但职责完全不同。Tunnel 更接近网络层和连通性问题，回答的是“服务怎么被找到”。Access 更接近身份和策略问题，回答的是“谁被允许打开这个服务”。

### 这套东西最常见的落地方式

| 落地方式 | 适合什么 | 边界 |
| --- | --- | --- |
| Tunnel + 公共 hostname | 把内部应用安全挂出来 | 只解决连通性，不解决身份门禁。 |
| Tunnel + Access | 管内部后台、预发环境、运维面板 | 适合“本来就不该裸奔”的服务。 |
| Access for Infrastructure | 管 SSH 这类基础设施访问 | 适合想减少 SSH key 和补审计的人。 |
| Clientless access | 不能装客户端的组织或外包场景 | 不支持 command logging。 |

这也是为什么这章不要写成术语堆砌。对读者更重要的不是 Cloudflare 的名词分类，而是判断顺序：先看你是不是在暴露源站，再看你是不是要管访问者，最后才看你是否需要整套 Zero Trust 编排。

### 适合谁

| 角色 | 适合用什么 |
| --- | --- |
| 自托管应用维护者 | Tunnel + Access。 |
| 内部工具管理员 | Tunnel 先收口，再用 Access 管身份。 |
| 平台或运维团队 | Access for Infrastructure + Zero Trust 策略。 |
| 外包或临时协作场景 | Clientless access，前提是能接受它的边界。 |

### 常见误解

别把 Tunnel 想成通用 VPN。它更适合把具体应用、具体端口、具体服务收进 Cloudflare 的控制面里，而不是把所有内网协议都优雅搬到公网的万能胶水。

Access 也不是公共网站的默认加锁工具。凡是本来就应该对所有人开放的内容，你硬塞一个身份门槛，只会把体验变差。真正适合它的，是后台系统、预发布环境、管理控制台、内测服务这些“本来就不该裸奔”的东西。

### 边界在哪里

如果你只是要给一台机器开一个简单公开站，Tunnel 可能就够了。如果你只是要限制访问者身份，Access 也可能就够了。只有当你开始把身份、设备、网络位置和应用策略放在一起想，Zero Trust 才真正进入主线。

如果你希望的是完整的传统 VPN 体验，或者要把很多协议都当成“像在本地网里一样”去处理，也别把 Tunnel 当成万能替代品。它的重点是把资源安全地接进 Cloudflare，而不是替你重做一套私有网络世界。

> 核心建议：先想清楚“服务怎么连进来”和“人怎么进来”，再决定要不要上整套 Zero Trust。顺序对了，很多配置都会简单不少。
