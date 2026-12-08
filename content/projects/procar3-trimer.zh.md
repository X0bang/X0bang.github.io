---
title: "CAR-T 共刺激跨膜域的三聚体化重设计"
date: 2026-06-01
year: "2026"
weight: 3
selected: true
venue: "墨尔本大学, WEHI"
venueLogo: "images/logos/unimelb.png, images/logos/wehi.png"
status: "进行中"
thumbPoster: "images/projects/procar3-trimer/poster.jpg"
thumb: "images/projects/procar3-trimer/trimer.mp4"
authors: "Emma Petley 博士指导 · PI：[Matt Call 教授](https://www.wehi.edu.au/researcher/matt-call/)与[Melissa Call 副教授](https://www.wehi.edu.au/researcher/melissa-call/)"
tags: ["蛋白质工程", "结构生物学", "分子动力学"]
links:
  - name: "项目"
    url: "https://www.wehi.edu.au/education/undergraduate/inspire/"
summary: "将 CAR-T 共刺激受体的跨膜域重新设计回天然三聚体形式，以 120 µs 以上的全原子与粗粒化模拟结合自由能计算完成筛选，并通过流式细胞术与脱颗粒实验验证。"
draft: false
---

## 背景

嵌合抗原受体（CAR）T 细胞依赖共刺激域维持活化状态，其中 4-1BB 的应用最为广泛。该受体在天然环境
中以三聚体形式组装，而常规 CAR 构建体采用的架构无法保留这一几何结构。

本项目建立在宿主课题组的 **proCAR3** 设计假设之上，要回答的问题是，若将 4-1BBζ 的跨膜域
（TMD）重新设计回天然的三聚体形式，T 细胞的活化水平是否会提高。

## 方法

工作沿两条路线同时推进。

**干实验，计算筛选**。四个候选设计经过四条互补路线的考察。三聚体能否组装与蛋白能否插入细胞膜
是两个独立的问题，分别由不同的方法回答。

{{< figure src="images/projects/procar3-trimer/strategy-overview.png"
  caption="同一问题的四条研究路线，一侧针对组装，一侧针对插膜。" >}}

每个变体均构建为完整膜体系，包含三聚体、双层膜、水和离子，并分阶段平衡后进入成品模拟。

{{< figure src="images/projects/procar3-trimer/system-setup.png"
  caption="四个候选设计，各自嵌入含水和反离子的显式脂双层中。" >}}

{{< figure src="images/projects/procar3-trimer/umbrella-strategy.png"
  caption="计算组装自由能时，将其中一条链在膜平面内从另外两条链上拉开，并沿该路径逐个窗口采样。" >}}

{{< figure src="images/projects/procar3-trimer/cg-method.png"
  caption="与之互补的粗粒化模拟。三根彼此分离的螺旋在双层膜中自由扩散，直至相遇或始终未能相遇。" >}}

**湿实验，功能验证**。与团队合作优化 TMD 变体，随后针对肿瘤细胞系开展流式细胞术与脱颗粒实验，
先确认表面表达，再测定功能。

技术：流式细胞术、脱颗粒实验、HEK293T 细胞培养、GROMACS、ΔG 预测、Rosetta、ESM2。

## 结果

设计的三聚体在模拟中保持稳定。四条全原子轨迹均达到收敛并维持收敛状态，链间界面在整条轨迹中
保持接触。

{{< figure src="images/projects/procar3-trimer/md-convergence.png"
  caption="四个设计的主链 RMSD、回转半径、螺旋交叉角与埋藏界面面积。" >}}

{{< figure src="images/projects/procar3-trimer/contact-occupancy.png"
  caption="相邻链之间的接触情况，早期窗口与晚期窗口对比，并给出各界面在链间的对称性。" >}}

结合湿实验结果，即重设计后的受体能够到达细胞表面，并在脱颗粒实验中观测到 T 细胞活化，可以认为
三聚体形式的 TMD 既完成了组装，也以具备功能的形式到达了细胞表面。

项目仍在进行中。当前重点是与常规 4-1BBζ 架构比较功能，自由能计算也仍在完善。

_由墨尔本大学医学生物学系、沃尔特与伊丽莎·霍尔医学研究所（WEHI）的 InSPIRE 项目全额资助。_
