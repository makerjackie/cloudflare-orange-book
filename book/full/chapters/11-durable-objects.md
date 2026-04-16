---
part: "Part 3: 开发者平台主线"
partEn: "Developer Platform Core"
number: "11"
title: "Durable Objects，Cloudflare 最难但也最值钱的能力"
enTitle: "Durable Objects, Cloudflare's Hardest and Most Valuable Primitive"
summary: "解释 Durable Objects 为什么不是数据库也不是缓存，而是一种把共享状态和协调逻辑收拢到一起的原语。"
sources:
  - label: Cloudflare Durable Objects
    url: https://developers.cloudflare.com/durable-objects/
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
  - label: Cloudflare D1
    url: https://developers.cloudflare.com/d1/
---

如果说 Workers 是 Cloudflare 的主舞台，那 Durable Objects 就是这条舞台上最容易让人卡住、但也最能拉开差距的那块能力。它不是数据库，也不是缓存，更不是给你装饰架构图用的高级名词。

它真正解决的问题只有一个：当很多请求必须围着同一份状态转，而且还不能乱序、不能打架、不能互相覆盖时，你需要一个明确的协调点。聊天房间、多人协作、实时通知、游戏房间、分布式锁、计数器、会话协调，这些东西都不是“读写表”那么简单。

### 先看它为什么存在

传统无状态函数最舒服的地方，在于每个请求都可以独立处理。但现实里的很多产品偏偏不是这样。总有人要在同一个房间里看见同一份在线状态，总有人要知道“这一步是不是已经发生过”，总有人要保证多个动作按一个顺序落地。

Durable Objects 的价值就在这里。它把这类问题从“分布式系统里最难的部分”收回来，让你有一个可以围绕其状态编程的对象。很多本来要靠一堆外部锁、轮询和补偿逻辑才能凑出的东西，终于能自然地写出来。

### 它和 Workers、D1、R2 的关系

Workers 负责接请求，Durable Objects 负责协调和热状态。你可以把它理解成：Workers 是入口，DO 是那个被请求反复敲门的小房间。

它和 D1 的区别也要说清楚。D1 适合结构化数据和查询，DO 适合在线协调和状态一致性。很多系统会两者一起用：DO 处理“现在这一刻”的状态和顺序，D1 记录“最终沉淀下来的业务数据”；R2 则继续放文件和大对象。

### 什么时候应该想到它

当你开始写“如果并发就会乱”的代码时，就该想 Durable Objects 了。比如两个用户同时改同一份文档，多个客户端同时往一个房间发消息，或者你需要把某个 key 的请求严格串行化，DO 往往比在普通 Workers 里硬补同步逻辑更省力，也更可靠。

它的门槛高，不是因为概念难，而是因为它会逼你重新理解状态应该放哪里。很多人以前习惯把状态藏在数据库里、缓存里、队列里，到了 DO 这里才第一次意识到，协调本身也可以是一等公民。

### 别这样用

别把 Durable Objects 当成“更高级的数据库”。它并不适合拿来做大规模关系查询，也不适合当成长期批量存储的主仓库。那是 D1 或 R2 的活，不是它的活。

也别把它当成“只要用了就一定更快”。DO 的价值在于一致性、顺序和协调，不在于什么场景都刷新性能。只有当你的问题本身就是共享状态和并发控制，Durable Objects 才会显得贵得值。

如果说前面几章讲的是怎么把 Cloudflare 变成一个更顺手的平台，那这一章讲的就是它为什么不只是一个平台，而是能真正承接复杂状态的一套运行方式。读懂这一层，Cloudflare 才算真正开始进入主线。
