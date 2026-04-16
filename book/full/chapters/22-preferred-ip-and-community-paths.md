---
part: "Part 6: 中国开发者章节"
partEn: China Reality
number: "22"
title: 社区优选节点 / 优选 IP，为什么能聊但不能神化
enTitle: Why Community Preferred IPs Are Useful but Not Magic
summary: 优选节点是社区经验，不是官方承诺。它能改善部分网络体感，但不能替代 China Network，也不能替代正式合规交付。
sources:
  - label: XIU2/CloudflareSpeedTest
    url: https://github.com/XIU2/CloudflareSpeedTest
  - label: Cloudflare China Network Overview
    url: https://developers.cloudflare.com/china-network/
  - label: Cloudflare China Network Available Products
    url: https://developers.cloudflare.com/china-network/reference/available-products/
---

社区优选节点这件事，很多人都听过，但不一定说得准。它真正对应的，不是某种神秘加速术，而是一个很朴素的事实：Cloudflare 的入口是 Anycast，但不同地区、不同运营商、不同时间段，实际走到用户那里的路径不一定一样。

### 22.1 先看主表

| 社区路径做法 | 它在做什么 | 能解决什么 | 不能替代什么 |
| --- | --- | --- | --- |
| 优选 IP / 优选节点 | 在一组入口里挑当前更顺手的那个。 | 体感优化、阶段性测试、某些地区的访问抖动缓解。 | 官方 China Network、备案、正式交付。 |
| CloudflareSpeedTest 类工具 | 通过测速和下载筛选入口。 | 找到相对更好的 Anycast 入口。 | 重新定义产品边界。 |
| 临时自测清单 | 用现实网络条件做试验。 | 判断某个时间段、某个运营商是否更顺。 | 长期稳定结论。 |

### 22.2 这类社区路径在做什么

所谓优选 IP、优选节点，通常就是通过测速、下载测试或延迟筛选，在一组入口里挑出当前更顺手的那个。`XIU2/CloudflareSpeedTest` 这类工具就是典型代表。

这类方法能起作用，不是因为它改造了 Cloudflare，而是因为它在“同一个 Anycast 体系里挑相对更合适的入口”。这件事对某些网络环境很有用，尤其当你只是想让访问体感好一点的时候。

### 22.3 它能解决的，通常只是体感问题

优选节点适合处理的，更多是这些情况：

- 个人网站偶发访问慢。
- 某个地区、某个运营商下体验不稳定。
- 你想临时选一个相对更顺手的入口做测试。

它能帮你缩短某些访问路径，但它并没有改变 Cloudflare 的产品边界，也没有让你的业务自动获得一条正式的中国大陆交付路径。

### 22.4 它不能替代什么

这一点一定要写清楚。优选节点不能替代：

- 官方 China Network。
- ICP 和备案要求。
- 正式的产品可用性边界。
- 长期可依赖的合规交付方案。

如果你的业务是正式在中国大陆交付，这类社区方案只能算经验参考，不能算架构答案。它更像临时体感优化，而不是交付方案。

### 22.5 什么时候可以用

如果你做的是个人项目、海外为主的产品、轻量内容站，或者你只是想在某些网络环境下做一个现实的优化尝试，优选节点可以被理解、可以被测试。

但它的使用方式最好保持克制：

- 只把它当成体验优化手段。
- 只把它当成阶段性观察结果。
- 不要把某次测速当成长期结论。

### 22.6 怎么写才不神化

最稳妥的写法，是把优选节点放回它本来的位置：它是社区经验，不是官方产品；它可能有用，但不保证长期稳定；它能改善体感，但不能替代正式路径。

这也是为什么这类话题可以聊，而且值得聊，但不能被写成“Cloudflare 在中国的问题已经被解决了”。没那么简单。

> 核心建议：社区优选路径只能当临时优化和测试手段。只要涉及正式中国交付，就必须回到官方路径和合规边界。
