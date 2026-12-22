---
title: "可持续色素生物合成体系"
date: 2025-03-01
year: "2025"
weight: 7
selected: false
venue: "浙江大学"
venueLogo: "images/logos/zju-eagle.png"
lab: "陈铭课题组"
status: "优秀"
thumb: "images/projects/srtp-pigment/design.png"
authors: "PI：[陈铭教授](https://person.zju.edu.cn/0005111)"
tags: ["代谢工程", "SRTP", "合成生物学"]
links:
  - name: "Wiki"
    url: "https://2024.igem.wiki/zju-china/"
summary: "通过改造 vioE 活性与通路通量提高色素产量，并以光控与群体感应线路实现产出的可控开关。"
draft: false
---

{{< figure src="images/projects/srtp-pigment/logo-neovio-dye.png" width="220px"
  alt="Neovio Dye" >}}

## 背景

微生物色素生产为替代石化染料提供了一条可行路线，但需同时满足两项条件。其一，通路的产量须达到
具备应用价值的水平；其二，产出须可受控调节，而非组成型表达。

本省级 SRTP 课题同时针对这两项条件展开，通过酶与通量工程提高产量，通过基因线路设计实现可控
调节。

## 方法

**酶与代谢工程**。采用半理性设计结合分子动力学模拟改造通路酶 **vioE**，并利用基因组尺度代谢
模型（GSMM）确定用于重定向代谢通量的敲除靶点。

**基因线路设计**。构建了双正交的群体感应线路，并与蓝光诱导的 split-Cre 系统组合，使色素产出
能够以可编程且可逆的方式开启或关闭。

工具：GROMACS、LC-MS、SnapGene、GSMM、Python、R、光遗传学。

{{< figure src="images/projects/srtp-pigment/design.png"
  caption="体系设计，包括酶与通量工程，以及群体感应与蓝光控制线路。" >}}

{{< figure src="images/projects/srtp-pigment/cre-memory-system.png"
  caption="Cre 切除记忆系统。" >}}

## 结果

- 通过半理性设计与分子动力学模拟，获得**活性提高 32% 的 vioE 突变体**。
- 由基因组尺度代谢模型确定的**两个基因敲除**，分别使产量提高**48% 与 23%**。
- 群体感应与蓝光 split-Cre 线路组合后，实现了色素产出的**可编程、可逆调控**。

{{< figure src="images/projects/srtp-pigment/result.png"
  caption="各工程菌株的结果。" >}}

{{< figure src="images/projects/srtp-pigment/metabolic-quorum-validation.png"
  caption="代谢工程与双正交群体感应系统的验证。" >}}

_由省级 SRTP 科研项目资助（浙江省科学技术厅，12,000 元），结题评定为优秀。_
