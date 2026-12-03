---
title: "LumaManta —— 面向水体监测的可编程生物传感"
date: 2024-08-01
year: "2025"
weight: 6
selected: true
venue: "iGEM"
venueLogo: "images/logos/igem.svg"
status: "银奖"
thumbPoster: "images/projects/igem-lumamanta/detection-poster.webp"
thumb: "images/projects/igem-lumamanta/detection.webp"
# 队伍自己画的。在首页卡片上，mascotPeek 从卡片右下角升起，小蝠鲼游向它；
# 在页面里，{{< mascots >}} 把这一对放在一片海里，大蝠鲼游过时照亮它们。
mascotPeek: "images/projects/igem-lumamanta/mascot-peek.png"
mascotPeekCrop: "858x1604 TopRight"
mascotPeekSwimmer: "images/projects/igem-lumamanta/manta-small.svg"
mascotSwimmer: "images/projects/igem-lumamanta/manta.svg"
# 这个页面以 wiki 自己的首屏场景开场，而不是卡片上的那段动画，
# 并加载 css/lumamanta.css 与 js/lumamanta.js 来驱动它的几处设计。
noHero: true
pageAssets: lumamanta
mascots:
  - src: "images/projects/igem-lumamanta/mascot-lens.png"
    alt: "队伍吉祥物之一：一个穿白大褂、戴淡紫色蝠鲼头套的 Q 版科研人员，把放大镜举到一只眼睛前，思维气泡里是一个细菌。"
  - src: "images/projects/igem-lumamanta/mascot-sampler.png"
    alt: "第二个吉祥物，戴蓝色蝠鲼头套，拎着一只取水桶站着。"
mascotCredit: "吉祥物来自 [ZJU-China 2025 wiki](https://2025.igem.wiki/zju-china/)，CC BY 4.0。"
authors: "ZJU-China 技术负责人 · PI：[陈铭教授](https://person.zju.edu.cn/0005111)与杨帆教授"
tags: ["iGEM", "合成生物学", "光遗传学"]
links:
  - name: "Wiki"
    url: "https://2025.igem.wiki/zju-china/"
  - name: "代码"
    url: "https://gitlab.igem.org/2025/zju-china"
summary: "以 CRISPR 逻辑门将两路光信号按需转换为四种传感蛋白，并封装为一体化设备，用于水体污染物与环境 DNA 监测。"
draft: false
---

{{< lumamanta/dive >}}

## 背景

*LumaManta* 是 ZJU-China 参加 **iGEM 2025** 的项目。iGEM 即国际基因工程机器大赛，是面向大学
队伍规模最大的合成生物学竞赛，每年在巴黎的 Grand Jamboree 上进行评审。

{{< mascots >}}

监测水体中的污染物与环境 DNA（eDNA），通常需要先采样再送回实验室分析。而具备实时感知能力的
一体化设备所面临的问题比单一生物传感器更为复杂，即同一平台需要报告多种不同目标，又不能为每种
目标各自配置一套独立的遗传线路。

{{< lumamanta/monitoring >}}

{{< lumamanta/aims >}}

{{< lumamanta/video >}}

## 方法

作为**技术负责人**，我负责协调一支 14 人的跨学科队伍，涵盖湿实验、干实验、硬件与软件四个方向。

设计的核心是 **BiChromaLogic**，一套建立在 CRISPR 逻辑门之上的光控基因线路。该线路接收 **2 路
光输入**，并按需转换出 **4 种不同的传感蛋白**，因此针对特定目标重新配置设备只需改变光照条件，
而无需重新构建生物学部分。

工具与技术：CRISPR-i/a、光遗传学、共聚焦显微、Python、R、GROMACS、AlphaFold3。

### 基因线路

{{< figure src="images/projects/igem-lumamanta/07-optogenetic-logic-circuit.png"
  caption="光遗传学逻辑线路设计。" >}}

### 湿实验

{{< figure src="images/projects/igem-lumamanta/01-wetlab-design.png"
  caption="湿实验设计。" >}}

### 建模

{{< figure src="images/projects/igem-lumamanta/02-model-design.png"
  caption="模型设计。" >}}

{{< figure src="images/projects/igem-lumamanta/03-molecular-design-kinetics.png"
  caption="分子设计与动力学建模。" >}}

{{< figure src="images/projects/igem-lumamanta/05-strand-replacement-simulation.png"
  caption="链置换反应的扩散与设备尺度模拟。" >}}

{{< figure src="images/projects/igem-lumamanta/06-environment-system-behavior.png"
  caption="环境与系统行为。" >}}

### 检测模块

{{< figure src="images/projects/igem-lumamanta/08-dna-immobilization.png"
  caption="DNA 固定化。" >}}

### 硬件

设备在同一外壳内集成四个模块，分别为藻菌共生、处理、光控生产与检测，每个模块均可单独更换。

{{< lumamanta/device >}}

{{< figure src="images/projects/igem-lumamanta/10-hardware-1.png"
  caption="设备硬件。" >}}

{{< figure src="images/projects/igem-lumamanta/11-hardware-2.png"
  caption="设备硬件（续）。" >}}

## 结果

{{< lumamanta/stats >}}
169 | % | 逻辑门的激活效率
92 | % | 逻辑门的抑制效率
{{< /lumamanta/stats >}}

- **竞赛结果**。代表 ZJU-China 获 iGEM 2025 银奖。
- 该工作还作为一个基于 eDNA 的水生病原检测项目的基础，该项目在浙江大学第十八届“蒲公英”大学生
  创新创业竞赛中获金奖。

{{< figure src="images/projects/igem-lumamanta/04-atf-reprogramming.png"
  caption="aTF 重编程的进展。" >}}

{{< figure src="images/projects/igem-lumamanta/09-detection-model-result.png"
  caption="检测模型的结果。" >}}
