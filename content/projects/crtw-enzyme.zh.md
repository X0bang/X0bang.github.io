---
title: "CrtW 与 CrtZ 的计算设计以提高虾青素合成效率"
date: 2025-09-01
year: "2025"
weight: 1
selected: true
venue: "浙江大学"
venueLogo: "images/logos/zju-eagle.png"
lab: "周如鸿课题组"
thumbPoster: "images/projects/crtw-enzyme/poster.jpg"
thumb: "images/projects/crtw-enzyme/design.mp4"
status: "进行中"
authors: "蒋杨伟博士指导 · PI：[周如鸿教授](http://iqb.zju.edu.cn/a/rencai/zzjs/2021/1220/75.html)"
tags: ["酶工程", "蛋白质工程", "结构生物学", "分子动力学"]
links:
  - name: "代码"
    url: "https://github.com/X0bang/crtw-enzyme-design"
summary: "结合 Rosetta FuncLib 与蛋白质语言模型重新设计虾青素合成通路中的限速酮化酶，体外验证产量提高 46.7%。"
draft: false
---

## 背景

虾青素是一种高附加值类胡萝卜素，其微生物生产的产量主要受限于通路中的单一步骤。β-胡萝卜素酮化酶
**CrtW** 是该通路的限速酶，因此改造该酶是提高产量最直接的途径。但仅依靠静态结构预测，难以判断
哪些突变能够带来实际收益。

该反应要求 β-胡萝卜素的两端（IUPAC 编号的 C4 与 C4′）均被送至双铁中心附近。这为设计工作提供了
一项静态打分无法回答的检验标准，即底物是否处于反应所需的位置，以及该位置能否在动态过程中得以
维持。

## 方法

**两条独立路线**。整条流程分别基于 AlphaFold3 模型与 ESMFold 模型各执行一次，仅当某个突变在两
条路线中均进入前 50 名时，才被视为高置信结果；符合该条件的突变共 15 个。

两条路线的处理环节完全一致，包括对 100 个构象执行 Rosetta FastRelax、在 193 个位点 × 19 种氨
基酸的范围内进行单点 ΔΔG 扫描、并行一次 ThermoMPNN 扫描，以及通过百分位交叉排序合并两类信号。
保留下来的单点突变进一步枚举为约 86,000 个双突变组合并重新打分。

{{< figure src="images/projects/crtw-enzyme/screening-single.png"
  caption="单点筛选结果，各路线前 20 名。V192L 在两条路线中均排第一；A234L 在 ESMFold 路线中排第二，在 AlphaFold3 路线中排第九。进入分子动力学模拟阶段的两个突变已高亮标出。" >}}

**分子动力学模拟**。候选突变以完整膜体系进入全原子模拟，体系约 168,000 个原子，置于 POPE/POPG
混合双层膜中并加入水和离子，采用 CHARMM36m 力场与 GROMACS 2024.2，合计 **12 × 500 ns，总采样
时长 6 µs**。

工具：Rosetta、GROMACS、ESM2、ThermoMPNN、AlphaFold3、PyMOL、HPLC。

## 结果

**A234L 是唯一在模拟中达到预期效果的设计**。野生型 CrtW 中，C4′ 端有 96.6% 的时间处于适宜位置，
而作为首个酮化位点的 C4 仅有 **10.2%** 的时间进入目标区域，这从结构层面解释了该酶催化效率偏低
的原因。单点突变 Ala234→Leu 使 C4 的占比提高至 **96.4%**，同时 C4′ 维持在 98.8%。

在湿实验中，A234L **验证了上述预测，体外产量相比野生型提高 46.7%**。

{{< figure src="images/projects/crtw-enzyme/consensus-md.png"
  caption="左图为两条路线共同给出的突变排序，其中共识集已标出；右图为各体系在 500 ns 内对底物的保持情况。" >}}

若要求两端同时处于目标区域，各候选之间的差异会更为明显。

{{< figure src="images/projects/crtw-enzyme/joint-positioning.png"
  caption="整条轨迹中 C4 与 C4′ 的联合分布，按时间着色。仅 A234L 能使两端同时落在各自的目标区域内，占比为 95.2%，野生型为 10.2%。" >}}

**单独有效的两个突变在组合后可能失效**。V192L 在两条筛选路线中均排第一，A234L 在分子动力学模拟
中表现最佳，二者的组合原本被视为理想方案。但该双突变体的联合就位占比降至 **1.8%**，C4′ 降至
2.8%，主链 RMSD 在所有体系中最高。同一口袋中的两个亮氨酸压缩了 β-胡萝卜素伸展所需的空间，导致
底物构象蜷曲。这属于负向上位效应，依靠单点排序无法预测。

{{< figure src="images/projects/crtw-enzyme/performance-heatmap.png"
  caption="五个体系在五项指标上的表现。V192L+A234L 一行在所有指标上均为红色。" >}}

催化中心由七个组氨酸配位，追踪这些组氨酸的 NE2 原子到底物两端的距离，可以反映口袋的重组情况。

{{< figure src="images/projects/crtw-enzyme/his-distances.png"
  caption="各组氨酸 NE2 到两个酮化位点的距离，为整条轨迹的平均值。蓝色表示距离较近，红色表示较远。" >}}

另一项结论来自包含 27 个突变的 FuncLib 设计。该设计在底物定位指标上得分较高，但其中包含
**His165→Leu**，而 His165 属于 HXXH 铁配位基序。定位指标无法反映金属中心是否完整，因此催化
组氨酸应在筛选开始前即被固定，而不是在筛选完成后再行检查。

分子动力学模拟是区分实际有效设计与仅在静态评分上占优的设计的关键环节。

_项目仍在进行中。_
