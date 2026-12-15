---
title: "β-胡萝卜素酮化酶 CrtW 的底物通道机制解析与计算辅助半理性改造"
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
summary: "解析 β-胡萝卜素进入限速酮化酶双铁中心的底物通道，并据此做计算辅助的半理性改造。前一轮设计的单点突变在体外使虾青素产量提高 46.7%。"
draft: false
---

## 背景

虾青素是一种高附加值类胡萝卜素。商品虾青素的九成以上来自化学合成，成本最低，产物则是立体异构体
的混合物；雨生红球藻与微生物发酵给出单一构型，成本高于化学合成。

{{< figure src="images/projects/crtw-enzyme/production-routes.png"
  caption="虾青素的三条生产路线，外圈标注各路线产物的立体构型比例。" >}}

β-胡萝卜素酮化酶 **CrtW** 位于合成途径的下游，在 β-胡萝卜素的两个紫罗兰酮环上各引入一个酮基，是
通路的限速步骤。改造该酶是提高产量最直接的途径。

{{< figure src="images/projects/crtw-enzyme/pathway.png"
  caption="从前体到虾青素的合成途径。" >}}

该反应要求 β-胡萝卜素的两端均被送至双铁中心附近。设计工作因此需要解决底物定位，以及该定位能否
在动态过程中维持。

## 方法

整条筛选流程基于两套独立预测的结构各执行一次，仅保留在两条路线中排名均靠前的突变。Rosetta 与
蛋白质语言模型对单点替换打分，通过筛选的单点突变再枚举为双突变组合并重新打分。

入围候选随后进入全原子分子动力学模拟，每个候选均构建为完整膜体系。

工具：Rosetta、GROMACS、ESM2、ThermoMPNN、AlphaFold3、PyMOL、HPLC。

{{< figure src="images/projects/crtw-enzyme/screening-single.png"
  caption="单点筛选结果，两条路线各自排名靠前的候选。进入分子动力学模拟阶段的两个突变已高亮标出。" >}}

## 结果

单点突变 **A234L** 使底物维持在反应所需的几何构型。野生型 CrtW 仅能稳定其中一端，催化效率偏低
的结构原因即在于此。

湿实验验证了该预测，A234L 在体外使虾青素产量较野生型提高 46.7%。

{{< figure src="images/projects/crtw-enzyme/consensus-md.png"
  caption="左图为两条路线共同给出的突变排序，其中共识集已标出。右图为各体系在模拟过程中对底物的保持情况。" >}}

{{< figure src="images/projects/crtw-enzyme/joint-positioning.png"
  caption="整条轨迹中两个酮化位点的联合分布，按时间着色。仅 A234L 能使两端同时落在各自的目标区域内。" >}}

模拟还给出一项与直觉相反的结果。两个在单点排序中均靠前的突变，组合之后的表现低于各自单独引入
时的水平。

{{< figure src="images/projects/crtw-enzyme/performance-heatmap.png"
  caption="五个体系在五项指标上的表现。" >}}

{{< figure src="images/projects/crtw-enzyme/his-distances.png"
  caption="各催化组氨酸到两个酮化位点的距离，为整条轨迹的平均值。蓝色表示距离较近，红色表示较远。" >}}

## 当前阶段：底物通道

毕业论文把 β-胡萝卜素自膜相进入双铁中心的这条路径作为对象，刻画其走向、瓶颈半径与门控残基，再据
此提出改造位点。

起始构象取 AlphaFold3 预测的雨生红球藻酮化酶（UniProt Q39982，320 aa）与 β-胡萝卜素的复合物，并
以 ESMFold 的独立预测作交叉检验。双铁中心按已有实验结构的 SCD1 比对定位。九个保守组氨酸的 Nε2
原子落在簇质心 2.4–5.7 Å 的范围内，构成一个足以容纳双核金属的紧凑笼，质心到 β-胡萝卜素最近重原子
4.9 Å。

{{< figure src="images/projects/crtw-enzyme/his9-cluster.png"
  caption="AlphaFold3 模型中九个保守组氨酸与底物的空间关系。(a) 为各 Nε2 原子与配体重原子联合点集的前两个主轴投影，红圈为 C4 与 C9 两个酮化位点。(b) 为各 Nε2 到簇质心与到底物最近重原子的距离。" >}}

体系按 POPE 与 POPG 物质的量之比约 7:3 装入脂双层，两叶片合计 460 个脂分子，约 16.7 万个原子。野
生型已完成一条 200 ns 的成品轨迹。取 100–200 ns 统计，主链均方根偏差 0.266 nm，双层厚度 4.03 nm，
单位脂面积 0.624 nm²，七个组氨酸中任一与底物 C9 在 0.5 nm 截断下发生接触的比例为 80.3%。

{{< figure src="images/projects/crtw-enzyme/wt-trajectory.png"
  caption="野生型 200 ns 轨迹的实测结果。(a) 为每残基 Cα 均方根涨落，竖线标出九个保守组氨酸。(b) 为双层厚度与单位脂面积随时间的变化。(c) 为各组氨酸与底物 C9 的接触率，虚线为任一组氨酸发生接触的比例。(d) 为 ThermoMPNN 对 5753 个单点突变的 ΔΔG 预测分布。" >}}

同一条轨迹的五个 20 ns 分块之间，接触率在 69.5% 到 89.6% 之间变动。筛选阈值因此由野生型自身标定：
只有差异超出这一幅度的候选才进入排序。

通道识别在构象系综上进行，以 CAVER 为主、MOLE 作交叉验证，输出通道走向、瓶颈半径、衬里残基与开放
占比，并设不含底物的 apo 体系作对照。进入过程的能量学性质决定采样方案：常规模拟中可观测到底物的
自发接近时，用停留时间分布与接近深度直接刻画；在可及时长内不发生时，沿多坐标组合计算自由能曲线
并定位限速位点。

{{< figure src="images/projects/crtw-enzyme/technical-route.png"
  caption="本课题的技术路线。" >}}

## 另一条路线：从头设计

毕业论文改造的是天然酶。这条路线则问能否造出自然界中不存在的蛋白，使其在双铁中心旁结合 β-胡萝卜素。其
中取自 CrtW 的只有催化残基，其余序列全部由模型生成。

{{< figure src="images/projects/crtw-enzyme/denovo-pipeline.zh.svg"
  caption="设计流程。右侧标注各模型的输入输出方向。" >}}

RFdiffusion3 围绕保留下来的侧链与底物生成骨架，该骨架不带真正的序列。LigandMPNN 读入坐标，为每条骨架
写出 8 条候选序列，设计时可见底物，因而会用芳香族残基夹住它。RFdiffusion3 由约束得到坐标，LigandMPNN 由
坐标得到序列。设计序列能否折回自身骨架是第三个命题，检验它需要一个完全不参与设计的预测器。终判交给 Chai-1，它
是三者中唯一能同时带上底物与两个铁的预测器。ESMFold 与 AlphaFold3 在旁作独立印证，其中 AlphaFold3 不
使用多序列比对，因为从头设计的序列没有同源序列可供比对。

保留哪些残基在 12 月重新确定。上一代流程沿用的六个配铁组氨酸，依据是它们侧链氮原子之间的距离，而测量
所用的参考结构中并没有铁。文献中对*副球菌*同源酶的丙氨酸扫描给出九个组氨酸，与我们的位置一一对应；原
先漏掉的三个里，两个突变后活性丧失，另一个活性下降。保守 DPDF 基序中的一个天冬氨酸突变后，反应停在只
加一个酮基的中间体。改用计数可以不依赖折叠预测得出同一结论。天然位点的两个铁各由五个和四个残基配位，设
计中为三个和三个。

motif 的定义据此改写。现在不再整段复制天然主链的四个片段，而是将九个组氨酸与一个天冬氨酸的侧链固定在
空间中，主链不加约束，这种做法称为 theozyme。那四个片段把膜蛋白的局部主链走向加在了可溶设计上，误差也
多落在其上。六个配位组氨酸偏离设计位置的中位值为 1.39 Å，其余十六个侧翼残基为 1.88 Å。

{{< figure src="images/projects/crtw-enzyme/denovo-best-overview.png"
  caption="本批次最好的一个设计，289 个残基，除十个被固定的侧链外没有一处取自天然结构。白色为生成的结构，蓝色为 Chai-1 仅凭设计序列给出的预测，橙色为两个铁。底物贯穿整个折叠才能抵达铁位。" >}}

{{< figure src="images/projects/crtw-enzyme/denovo-best-site.png"
  caption="同一设计的活性中心，着色同上，图中为十个被固定的侧链与它们围住的两个铁。" >}}

{{< figure src="images/projects/crtw-enzyme/denovo-batch.png"
  caption="本批次达到判据的十八条序列，分属六条骨架，着色同上。各格下方依次为主链 RMSD、98 个被固定原子上的 motif RMSD、底物 RMSD，以及最大的铁到氮距离，单位均为 Å。" >}}

本轮第一次有设计达到文献判据，按各自保留的残基计，20 条骨架中有 6 条。底物定位在一个前后未变的口径上
也有改善。把 β-胡萝卜素放在设计位置 2.5 Å 以内的序列，由 160 条中的 2 条升至 14 条。本批次最好的一个
设计主链 RMSD 为 1.209 Å，两个铁相距 5.66 Å，而同类全组氨酸双铁位点唯一的实验结构测得 6.40 Å。

折叠已不是障碍。这些设计能折回目标骨架，而铁周围的笼仍会张开。下一轮将把铁本身也固定。

_项目仍在进行中。_
