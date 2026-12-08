---
title: "NEST：用于软骨修复的可编程蛋白水凝胶"
date: 2025-10-01
year: "2026"
weight: 4
selected: true
venue: "iGEM 2026"
venueLogo: "images/logos/igem.svg"
status: "金奖"
# 动态缩略图，因此放在 static/ 下（资源管线会把它压成一帧）；
# 带 `-hero`/`-hero-poster` 后缀的同名文件会被用作页首横幅。
thumbPoster: "images/projects/igem-nest/nest-return-poster.webp"
thumb: "images/projects/igem-nest/nest-return.webp"
# wiki 里的向导小鸟会从首页卡片里探出身来，并且会读这个页面：
# {{< nest/guide-bird >}} 把这些帧交给 nest.js，让它停在你正在看的那一节旁边。
mascotPeek: "images/projects/igem-nest/bird-perch.png"
guideBird:
  fly1: "images/projects/igem-nest/bird-fly-a.png"
  fly2: "images/projects/igem-nest/bird-fly-b.png"
  perch: "images/projects/igem-nest/bird-perch.png"
  nest: "images/projects/igem-nest/mascot-nest.png"
  top: "images/projects/igem-nest/bird-top.png"
guideBirdCredit: "向导小鸟与巢来自 ZJU-China 2026 wiki，CC BY 4.0。"
# 这个页面加载 css/nest.css 与 js/nest.js 来驱动小鸟和影片。
pageAssets: nest
authors: "ZJU-China 干实验与湿实验顾问"
tags: ["iGEM", "分子动力学", "蛋白质工程", "合成生物学"]
links:
  - name: "Wiki"
    url: "https://2026.igem.wiki/zju-china/"
  - name: "队伍"
    url: "https://teams.igem.org/6102"
  - name: "代码"
    url: "https://gitlab.igem.org/2026/zju-china"
summary: "可注射蛋白水凝胶的粗粒化模型，对未参与拟合的构建体给出的刚度预测与实测值相差 0.51%；并以 PyRosetta 构象集合设计了用于连接功能模块的连接酶。"
draft: false
---

{{< nest/guide-bird >}}

## 背景

软骨缺乏血供，也缺少可用于重建的细胞，因此深至骨面的缺损通常由力学性质与该关节并不匹配的修复
组织填充。作为替代材料，既有方案长期存在一项矛盾，即足以承载负荷的刚度通常也意味着无法通过
针头注射。

*NEST* 是 ZJU-China 参加 **iGEM 2026** 的项目。iGEM 即国际基因工程机器大赛，每年在巴黎的
Grand Jamboree 上评审。NEST 是一种可注射的丝–弹性蛋白类（SELP）水凝胶，在针筒中呈液态，
进入关节后在蓝光下固化。另有一套多肽连接接口用于将功能模块接入该支架，而无需重新设计支架本身，
因此同一种材料可针对不同损伤配置，而不必为每种损伤重新配方。

{{< figure src="images/projects/igem-nest/project-overview.png"
  caption="整条技术路线。支架与功能肽在*大肠杆菌*中分别表达，经连接接口拼接，随后注射、取向，并在关节内以蓝光固化。" >}}

支架有一系列变体，命名为 **2KY-N**，其中 *N* 为"弹性蛋白–黏附–丝蛋白"模块的重复次数。重复次数
越多，可交联的酪氨酸越多，凝胶的刚度也越高。刚度的具体数值是整个设计依赖的关键参数，同时也是
获取代价最高的参数，因为每个变体都需要数月的表达与纯化，才能测定力学性能。

{{< figure src="images/projects/igem-nest/selp-architecture.png"
  caption="支架的一个重复单元，包含提供可延展性的弹性蛋白结构域、一个 RGD 黏附基序，以及堆叠成 β-折叠的丝蛋白片段。蓝光交联的是弹性蛋白结构域中的酪氨酸。" >}}

我负责干实验部分，既要在实验测定之前给出上述刚度数值，也要完成连接化学背后的蛋白质设计。

{{< nest/film id="6626b25e-37f5-4fbc-8f49-a9897496b6b0"
  kicker="项目宣传片 · 2:01"
  name="NEST：给软骨一个家"
  still="images/projects/igem-nest/film-poster.jpg"
  bird="images/projects/igem-nest/bird-fly-a.png"
  stop="121" >}}

## 对未参与拟合的构建体预测模量

{{< figure src="images/projects/igem-nest/modelling-workflow.png"
  caption="建模路线，自单条伸展链直至压缩模量。" >}}

流程自序列开始。单链先经增强采样的分子动力学模拟，再粗粒化并装入含水的多链盒子，浓度取湿实验中
能够成胶的浓度。

{{< video src="images/projects/igem-nest/famd.mp4"
  poster="images/projects/igem-nest/famd-poster.webp"
  autoplay="true"
  caption="单链的增强采样，四个副本并列显示。各副本自同一伸展结构出发并分别塌缩，温度较高的副本探索范围更广，这也是采用多个温度而非单一温度的原因。" >}}

随后将交联显式写入体系。最初构建的网络存在若干典型问题，包括链在局部聚集成簇、连接性沿周期性
边界闭合，以及部分链未与任何其他链相连。此后每次构建均直接检查连接性。

{{< figure src="images/projects/igem-nest/crosslinked-networks.png"
  caption="最终交联构型，每个体系包含三次独立运行。" >}}

{{< figure src="images/projects/igem-nest/network-qc.png"
  caption="采样窗口内的运行质量，包括温度、浓度以及酪氨酸交联距离的分布。" >}}

### 刚度无法收敛

直接从变形的模拟盒子中读取模量并不可行。刚度随时间漂移且不收敛，延长模拟时长也无改善，因为信号
被盒子自身的松弛所主导，而非由网络的性质决定。

因此测量方式作了调整。每个模拟终点被冻结为静态弹性网络，施加无穷小应变，再由能量的曲率读取
模量。该计算不含动力学过程。

### 标定与留出验证

原始模量与实验测得的数值并不一致，为此以两个已测构建体拟合了一项修正。第三个构建体 **2KY-16**
排除在拟合之外，用于留出验证。将同一套流程与同一项修正应用于该构建体，三次独立运行的预测均值
与湿实验随后测得的数值相差 **0.51%**。

{{< figure src="images/projects/igem-nest/modulus-calibration-validation.png"
  caption="**a**，标定集，菱形标出湿实验测量值。**b**，留出验证，为 2KY-16 的预测值与未参与拟合的实测值的对比。" >}}

修正项在重复次数改变时保持不变，因此模量随组分的变化来自网络模型本身。

## 改造连接酶

SnoopLigase2 在两个标签之间形成异肽键，整套模块化设计均依赖这一接口。但该酶同时与自身产物紧密
结合，释放产物的速率很低，实际上被它催化的反应消耗。

{{< figure src="images/projects/igem-nest/ligation-interface.png"
  caption="该接口提供的能力。一对标签可插入某一末端、两端或结构域之间，任何携带配对标签的模块均可接入。" >}}

完成连接反应与释放产物属于两个不同的问题，因此分别处理，先提高游离酶的稳定性，再在不影响催化
的前提下弱化产物界面。

全部打分均在一组经过松弛的模型集合上进行，以反映口袋的构象变化。每个突变体均对照配对的对照
体系运行。

**稳定性**。依据主链二面角、二级结构、溶剂暴露程度以及与活性位点的距离筛选 loop 位点做脯氨酸
替换。两个位点通过筛选并被组合使用，在全部比较中均优于对照。

{{< figure src="images/projects/igem-nest/ligase-stability-sites.png" width="400px"
  caption="在母本模型上筛选脯氨酸替换的五个 loop 位点。" >}}

**周转**。在产物模型上对核心区做逐残基扫描，每种替换均按两项指标评分，即产物界面被弱化的程度，
以及为此损失的稳定性。**E827Q** 表现最佳，既弱化了产物界面，又未付出稳定性代价。相应机制可在
结构中观察到：维系产物的一处盐桥在谷氨酸替换为谷氨酰胺后不再形成。

{{< figure src="images/projects/igem-nest/ligase-e827-comparison.png"
  caption="维系产物的关键接触在突变前后的对比。**a**，对照中的盐桥。**b**，同一视角下的 E827Q，该接触已不存在。" >}}

{{< figure src="images/projects/igem-nest/ligase-zju.png" width="440px"
  caption="SnoopLigase2-ZJU，携带 A771P、E785P 与 E827Q。" >}}

最终得到 **SnoopLigase2-ZJU**，携带 A771P、E785P 与 E827Q。截至赛事结束，验证其周转速率的
湿实验仍在进行。

## 磁场下的各向异性

{{< nest/anim-figure
  poster="images/projects/igem-nest/magnetic-assembly-poster.webp"
  anim="images/projects/igem-nest/magnetic-assembly.webp"
  ms="4100"
  props="images/projects/igem-nest/prop-flask.png,images/projects/igem-nest/prop-vial.png"
  alt="带磁性颗粒的支架链，起初杂乱分布，随后在磁场下平行取向"
  caption="团队绘制的设计示意。携带磁性颗粒的支架链初始呈无序分布，施加磁场后趋于平行排列。对应的实验结果为 wiki 概念验证页中的显微成像。" >}}

其中一个插件模块在凝胶固化之前使磁性纳米颗粒取向，从而使固化后的材料具有与软骨类似的各向异性。
加入磁性颗粒之后，需要关注的模量是毫米尺度样品上的平均值，而磁场在该尺度上并不均匀。

这部分工作因此提升至孔弹性连续介质模型。该模型接收分子动力学模拟的输出，再向上粗粒化至样品
实际被测量的尺度。

{{< figure src="images/projects/igem-nest/magnetic-local-modulus.png" width="480px"
  caption="连续介质模型给出的样品内局部轴向杨氏模量分布。" >}}

## 成果

{{< nest/stats >}}
0.51 | % | 2KY-16 的预测误差，该构建体未参与标定
53.05 | kPa | 预测模量均值，实测值为 53.32 kPa
20 | | 每个突变评分依据的模型数
{{< /nest/stats >}}

ZJU-China 在巴黎的 iGEM 2026 Grand Jamboree 上获得**金奖**，NEST 还获得了**最佳生物制造项目**
与**最佳创业项目**提名。

以上内容均为建模部分。下图为项目整体，并包含团队其余工作，上方为从质粒到注射成胶的技术路线，
下方为建模需要预先给出的各项测量结果。

{{< nest/showcase src="images/projects/igem-nest/project-showcase.png"
  alt="NEST 的一页式总览，上方为编程、生产、连接、光固化、递送的五步技术路线，下方为八个湿实验结果面板。"
  caption="NEST 项目总览。**上半部分**为技术路线，支架与功能肽在*大肠杆菌*中分别编码表达，经连接接口拼接，随后注射、在磁场中取向，并由蓝光固化。**下半部分**为实验测定结果，包括成胶、网络形貌、随重复次数升高的刚度、软骨基因表达，以及四个插件模块。图号沿用 wiki 概念验证页的编号，查看坐标轴请打开原图。" >}}

页面中一路相伴的小鸟来自团队的
[NEST wiki](https://2026.igem.wiki/zju-china/)，它最后落入的巢同样出自其中，造型为一截骨端，
以软骨面为杯。CC BY 4.0。
