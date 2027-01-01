---
id: "001"
slug: "ai-and-planet"
kind: "problem"
scale: "planet"
title: "AI 越聪明，地球越烫吗？"
subtitle: "算力扩张、水电消耗与绿色技术之间的真实账本"
status: "recruiting"
tags: ["AI与环保", "能源与气候", "系统思维"]
proposer: "Trista"
created_at: "2026-12-31"
updated_at: "2026-12-31"
tension: "AI 一边在帮电网调度、气象预测与新材料研发节能提效，一边因数据中心高速扩张消耗巨量电力与冷却淡水——站在地球尺度看，这究竟是一笔净赚还是净亏的生态账？"
external_explorers:
  - title: "NASA Worldview 全球卫星观测"
    provider: "NASA"
    url: "https://worldview.earthdata.nasa.gov/"
    cn_direct: false
    note: "免登录直观查看全球地表温度异常、野火、冰盖与云层变化"
  - title: "Maps.com 全球主题地图库"
    provider: "Maps.com"
    url: "https://www.maps.com/"
    cn_direct: false
    note: "以可视化地图理解能源、人口与气候分布"
  - title: "国家地理（National Geographic）"
    provider: "National Geographic"
    url: "https://www.nationalgeographic.com/"
    cn_direct: false
    note: "地球生态与能源议题深度图文档案"
perspectives:
  - stance: "电力与算力扩张视角"
    summary: "数据中心正成为全球电力需求增长最快的板块之一，在电网扩容滞后的局部地区，新建算力园区直接抬升用电负荷与化石能源延长服役的风险。"
    sources:
      - title: "IEA — Electricity 2025（全球电力市场与数据中心趋势）"
        url: "https://www.iea.org/reports/electricity-2025"
        kind: "报告"
  - stance: "政策、水资源与区域约束视角"
    summary: "AI 的环境账不只算电费，还牵涉数据中心选址地区的冷却淡水消耗、电网并网排队与信息披露透明度；基础设施治理节奏决定了增长是否可持续。"
    sources:
      - title: "IEA — Powering Artificial Intelligence（AI 供电与资源约束）"
        url: "https://www.iea.org/reports/powering-artificial-intelligence"
        kind: "报告"
  - stance: "地球系统与长期提效视角"
    summary: "同一套大模型既能被滥用于低价值重复生成，也能用于风电光伏出力预测、电网调峰与新材料发现。真正决定净账本的，是能源结构、效率进步与人类使用它的目的。"
    sources:
      - title: "NASA Worldview — 地球观测开放数据平台"
        url: "https://worldview.earthdata.nasa.gov/"
        kind: "工具"
age_layers:
  kids_3_6:
    prompt: "如果手机和电脑里的 AI 也要‘喝水吃饭’才能变聪明，它吃的是什么？我们家里的电是从哪里来的？"
    activity: "和孩子在家里寻找所有插着电的‘吃电小怪兽’，给它们贴上自制小贴纸，聊聊哪些其实可以随手关掉，再共读 1 本关于电或水的科普绘本。"
  kids_7_12:
    prompt: "记录家里一周的用电量变化，找找哪些行为是‘看得见的耗电’，哪些是藏在云端机房里的‘隐形耗电’。"
    activity: "画一张家庭数字能源对比海报（如空调、台灯、视频与 AI 提问），周末讲给家人或其他家庭听。"
  adult_tasks:
    - title: "整理公开可核查的主流大模型推理能耗与数据中心水耗口径对照表"
      skills: ["数据调研", "能源与环境"]
      status: "open"
    - title: "梳理国内家庭与创作者可执行的低耗能 AI 使用习惯清单"
      skills: ["产品设计", "社区共创"]
      status: "open"
linked_projects: ["晓葫芦"]
contributions: []
---

## 为什么值得把这个问题摆在台面上

每次我们和 AI 对话、生成图片或让它帮忙整理资料时，感觉都像在用一种“没有重量的魔法”。但在物理世界里，每一个 token 都对应着远方机房里的电流、散热风扇、变压器和冷却水。

与此同时，简单把 AI 贴上“环保反派”标签也未必公允：气象建模、电网调度、材料发现同样离不开算力突破。真正困难、也真正值得大人和孩子一起追踪的，是**在透明数据不足的情况下，我们如何看懂这笔跨尺度的生态账，并为自己的日常使用做出清醒判断。**

## 思考留白

- 如果你是一个城市的规划者，面前有一个能带来高薪岗位和税收、但需要大量电力和冷却水的数据中心，你会开出什么准入条件？
- 当 AI 越来越便宜甚至免费时，我们会不会因为“用起来不心疼”而制造更多其实并不需要的计算？（杰文斯悖论在数字世界怎么发生？）
- 在「无穷附近」的视角里，一座离你几千公里外的算力中心，和今晚餐桌上的灯光之间，是怎样连在一起的？
