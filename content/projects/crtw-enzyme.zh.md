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
**CrtW** 是该通路的限速酶，改造该酶是提高产量最直接的途径。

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

_项目仍在进行中。_
