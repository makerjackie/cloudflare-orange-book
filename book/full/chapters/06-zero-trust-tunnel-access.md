---
part: "Part 2: 网络入口与安全底座"
partEn: "Network and Security Foundation"
number: "06"
title: "Zero Trust、Tunnel、Access，Cloudflare 不只有公网入口"
enTitle: "Zero Trust, Tunnel, and Access"
summary: "把私有应用接入 Cloudflare 的顺序讲清楚：先用 Tunnel 收住入口，再用 Access 管住人，最后再看 Zero Trust 这一整层。"
sources:
  - label: Cloudflare One
    url: https://developers.cloudflare.com/cloudflare-one/
  - label: Cloudflare Tunnel
    url: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/
  - label: Cloudflare Access
    url: https://developers.cloudflare.com/cloudflare-one/policies/access/
---

很多人第一次和 Cloudflare 打交道，是把域名切过去，让公网流量先经过它。但一旦你开始跑后台系统、内部工具、家里自建服务，问题就变了：你不只是想“快一点”，而是想“别把源站直接暴露出去”。

这时候最顺的顺序，不是先研究一堆安全名词，而是先把入口收回来，再谈谁能进来。Tunnel 负责把你的服务从“开着一个公网口子”变成“由内向外连到 Cloudflare”；Access 负责把“能访问这个地址的人是谁”说清楚；Zero Trust 则是更大的治理层，Tunnel 和 Access 只是里面最常用、最容易先碰到的两块。

### 先把顺序摆正

别把 Tunnel 想成普通反向代理，它更像是一条由你的机器主动连出去的受控通道。对很多自托管场景来说，这一步的价值不是“酷”，而是省掉暴露 origin IP、开入站防火墙口、到处配 NAT 和端口转发这些杂事。

Access 则不是给网站套一个登录框这么简单。它真正解决的是“这台机器上的这个应用，应该允许谁、在什么条件下、从什么身份体系进来”。如果你已经有 GitHub、Google、Okta 之类的身份源，Access 往往比自己手写一套管理后台更干脆。

### Tunnel 解决的是门，Access 解决的是人

这两者经常一起出现，但职责完全不同。Tunnel 更接近网络层和连通性问题，回答的是“服务怎么被找到”。Access 更接近身份和策略问题，回答的是“谁被允许打开这个服务”。

所以很多团队的真实路径是这样的：先把内部管理后台、监控面板、开发预览站点通过 Tunnel 放到 Cloudflare 下面，再用 Access 给它们加上身份门槛。这样做的好处很直接，你不用把每个系统都重做一遍登录和鉴权，也不用为了几个内部工具额外搭一套 VPN 体验。

### Zero Trust 不是一个功能按钮，而是一套收口方式

如果你只需要把一台内网机器安全地挂出来，Tunnel 已经够用；如果你只需要限制访问者身份，Access 已经够用。只有当你开始把“设备状态、身份、网络位置、应用策略”放在一起想，Zero Trust 才真正进入主线。

这也是为什么这章不要写成术语堆砌。对读者更重要的不是 Cloudflare 的名词分类，而是判断顺序：先看你是不是在暴露源站，再看你是不是要管访问者，最后才看你是否需要整套 Zero Trust 编排。

### 别这样用

Tunnel 不是通用 VPN，也不是把所有内网协议都优雅搬到公网的万能胶水。它更适合把具体应用、具体端口、具体服务收进 Cloudflare 的控制面里。

Access 也不是公共网站的默认加锁工具。凡是本来就应该对所有人开放的内容，你硬塞一个身份门槛，只会把体验变差。真正适合它的，是后台系统、预发布环境、管理控制台、内测服务这些“本来就不该裸奔”的东西。

如果把这三层关系记住，后面再看 Workers、Pages 或 R2，就会少很多误会。Cloudflare 不只是给公网流量加速，它还在帮你决定：入口放哪、身份怎么认、应用怎么收口。
