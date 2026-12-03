---
title: "NEST —— 用于软骨修复的可编程蛋白水凝胶"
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
Grand Jamboree 上进行评审。NEST 是一种可注射的丝–弹性蛋白类（SELP）水凝胶，在针筒中呈液态，
进入关节后在蓝光下通过 Ru/SPS 光化学形成酪氨酸间交联而固化。另有一套 SnoopTag2–DogTag 多肽接口
用于将功能模块接入该支架，而无需重新设计支架本身，因此同一种材料可针对不同损伤进行配置，而不必
为每种损伤重新配方。

{{< figure src="images/projects/igem-nest/project-overview.png"
  caption="整条技术路线。支架与功能肽在*大肠杆菌*中分别表达，经连接接口拼接，随后注射、取向，并在关节内以蓝光固化。" >}}

支架有一系列变体，命名为 **2KY-N**，其中 *N* 为“弹性蛋白–黏附–丝蛋白”模块的重复次数。重复次数
越多，可交联的酪氨酸越多，凝胶的刚度也越高。刚度的具体数值是整个设计所依赖的关键参数，同时也是
获取代价最高的参数，因为每个变体都需要数月的表达与纯化，才能进行力学测试。

{{< figure src="images/projects/igem-nest/selp-architecture.png"
  caption="支架的一个重复单元，包含提供可延展性的弹性蛋白结构域、一个 RGD 黏附基序，以及堆叠成 β-折叠的丝蛋白片段。蓝光所交联的是弹性蛋白结构域中的酪氨酸。" >}}

我负责干实验部分，既要在实验测定之前给出上述刚度数值，也要完成连接化学背后的蛋白质设计。

{{< nest/film id="6626b25e-37f5-4fbc-8f49-a9897496b6b0"
  kicker="项目宣传片 · 2:01"
  name="NEST —— 给软骨一个家"
  still="images/projects/igem-nest/film-poster.jpg"
  bird="images/projects/igem-nest/bird-fly-a.png"
  stop="121" >}}

## 对未参与拟合的构建体预测模量

{{< figure src="images/projects/igem-nest/modelling-workflow.png"
  caption="建模路线，自单条伸展链直至压缩模量。" >}}

流程自序列开始。在 ChimeraX 中构建伸展的单链，以 NAMD 结合 CHARMM36m 力场与隐式溶剂进行采样，
并采用 TIGER2 增强采样运行四个副本，温度覆盖 280–400 K，每个副本 100 ns。代表性构象取自 280 K
轨迹末段，按 Cα RMSD 以 6 Å 截断聚类，随后以 martinize2 粗粒化至 Martini 3，其中 2KY-5 每链
579 个珠，2KY-10 为 964 个，再装入含水的多链盒子，浓度约 100 mg/mL，即湿实验中能够成胶的浓度。

{{< video src="images/projects/igem-nest/famd.mp4"
  poster="images/projects/igem-nest/famd-poster.webp"
  autoplay="true"
  caption="一条 2KY-5 链的 100 ns 增强采样，四个副本并列显示。各副本自同一伸展结构出发并分别塌缩，温度较高的副本探索范围更广，这也是采用四个温度而非单一温度的原因。" >}}

随后将交联显式写入体系，形式为酪氨酸珠之间的简谐键（*r*₀ = 0.35 nm，*k* = 4000 kJ mol⁻¹
nm⁻²），候选配对则先由平底势拉近。最初构建的网络存在若干典型问题，包括链在局部聚集成簇、连接性
沿周期性边界闭合，以及部分链未与任何其他链相连。这些问题仅依据交联数目无法发现。此后优先建立
不同链簇之间的连接，并在每次构建后重新检查连接性。

{{< figure src="images/projects/igem-nest/crosslinked-networks.png"
  caption="4 ns 时的最终交联构型，每个体系包含三次独立运行。永久连接数标注于各子图上。" >}}

{{< figure src="images/projects/igem-nest/network-qc.png"
  caption="2–4 ns 采样窗口内的运行质量，包括温度、浓度以及酪氨酸交联距离的分布。平均浓度维持在 100.017 至 100.066 mg/mL 之间。" >}}

### 刚度无法收敛

直接从变形的模拟盒子中读取模量并不可行。刚度随时间漂移且不收敛，延长模拟时长也无改善，因为信号
被盒子自身的松弛所主导，而非由网络的性质决定。

因此测量方式作了调整。每个模拟终点被冻结为静态弹性网络，保留永久交联，并为 0.6 nm 以内的链间
珠对加入等效弹簧，用以代表交联之间维系凝胶的非共价接触。随后对该网络施加无穷小的轴向应变，链可
自由平移与转动，其余五个应变分量可自由松弛，再由能量的曲率读取切线模量。该数值直接通过 SVD 与
Schur 补计算，不再包含任何会随时间漂移的动力学过程。

### 标定与留出验证

原始模量与实验测得的数值并不一致。为此采用一项仿射修正，即一个共享的缩放因子加一个偏置，
*E* = 1.895 *E*₀ + 19.793 kPa，对 2KY-5 与 2KY-10 的实测值进行拟合，使两者的偏差均降至 5%
以内。

该步骤属于拟合而非预测，因此 2KY-16 被特意排除在拟合之外。将同一套流程与同样的两个标定常数应用
于这一未参与标定的构建体，三次运行给出 52.41、51.03 与 55.71 kPa，平均值为 **53.05 kPa**，而
实测值为 **53.32 kPa**，误差为 **0.51%**。

{{< figure src="images/projects/igem-nest/modulus-calibration-validation.png"
  caption="**a**，标定集，为各体系三次运行的修正后模量，菱形标出湿实验测量值。**b**，留出验证，为 2KY-16 的预测值与未参与拟合的实测值（虚线）的对比。" >}}

这一结果的适用范围需要明确说明。三次运行的结果分布在 51 至 56 kPa 之间，因此该一致性属于平均
值而非任何单次重复，其中三位有效数字的吻合程度也包含偶然因素。该验证仅涉及一种性质、一种化学
体系与一个留出的构建体，并依赖于一项物理含义尚不明确的两参数修正。它所支持的是此前存疑的部分，
即修正项在重复次数改变时保持不变，因此组分依赖性来自粗粒化的交联网络，而非来自标定。

## 改造连接酶

SnoopLigase2 在 SnoopTag2 与 DogTag 之间形成异肽键，整套模块化设计均依赖这一接口。但该酶同时
与自身产物紧密结合，释放产物的速率很低，实际上被其所催化的反应消耗。

{{< figure src="images/projects/igem-nest/ligation-interface.png"
  caption="该接口所提供的能力。一对标签可插入某一末端、两端或结构域之间，任何携带配对标签的模块均可接入。" >}}

完成连接反应与释放产物属于两个不同的问题，因此分别处理，先提高游离酶的稳定性，再在不影响催化
的前提下弱化产物界面。

单一晶体结构不足以回答这一问题，因为单个构象无法反映口袋的动态行为。因此全部打分均在一个
**包含 20 个模型的 PyRosetta FastRelax 构象集合**上进行，该集合基于 RrgA 模板的 104 残基核心
构建，每个突变体均对照配对的对照体系运行。

**稳定性**。依据主链二面角、二级结构、溶剂暴露程度以及与活性位点的距离，选取五个 loop 位点进行
脯氨酸替换。A771P 与 E785P 通过筛选并被组合使用。在三个起始构象、共 30 组比较四元组中，该双突变
体**全部**优于对照，中位增益约 9.24 REU；在 A771P 基础上叠加 E785P 在 30 组中有 25 组产生改善。
随后构建了带 K742–N854 异肽键的产物态模型以检验该结果，在继续后续工作之前先确认这些稳定化突变
未破坏该连接以及 E803 周围的几何构型。

{{< figure src="images/projects/igem-nest/ligase-stability-sites.png" width="400px"
  caption="在母本模型上筛选脯氨酸替换的五个 loop 位点。" >}}

**周转**。在 20 个产物模型上对核心区进行逐残基扫描，得到六个界面位点与十二种替换，每种替换均按
两项指标评分，即产物界面被弱化的程度，以及为此损失的稳定性。**E827Q** 表现最佳，其产物界面结合
的中位弱化为 1.386 REU，且未付出稳定性代价，在未结合状态下较对照高出 0.138 REU。相应机制可在
结构中观察到，对照中该残基与 K734 之间的盐桥长度为 2.80 Å，而谷氨酸替换为谷氨酰胺后该距离增至
5.87 Å。

{{< figure src="images/projects/igem-nest/ligase-e827-comparison.png"
  caption="维系产物的关键接触在突变前后的对比。**a**，K734 NZ 到 E827 OE2 的距离为 2.80 Å。**b**，同一视角下的 E827Q，该距离为 5.87 Å，盐桥不再形成。" >}}

{{< figure src="images/projects/igem-nest/ligase-zju.png" width="440px"
  caption="SnoopLigase2-ZJU，携带 A771P、E785P 与 E827Q。" >}}

最终设计为 **SnoopLigase2-ZJU**，携带 A771P、E785P 与 E827Q。该结果属于计算设计，截至竞赛
结束，用于验证其周转速率是否确有提高的湿实验仍在进行。因此构象集合所支持的是一组值得进一步实验
验证的候选突变排序，而非已经测得的性能提升。

## 磁场下的各向异性

{{< nest/anim-figure
  poster="images/projects/igem-nest/magnetic-assembly-poster.webp"
  anim="images/projects/igem-nest/magnetic-assembly.webp"
  ms="4100"
  props="images/projects/igem-nest/prop-flask.png,images/projects/igem-nest/prop-vial.png"
  alt="带磁性颗粒的支架链，起初杂乱分布，随后在磁场下平行取向"
  caption="团队绘制的设计示意。携带磁性颗粒的支架链初始呈无序分布，施加磁场后趋于平行排列。该动画在页面滚动至此处时播放一次。此图为示意图而非实验记录，对应的实验结果为 wiki 概念验证页中的显微成像。" >}}

其中一个插件模块在凝胶固化之前使磁性纳米颗粒取向，从而使固化后的材料具有与软骨类似的各向异性。
加入这些颗粒后，“水中的蛋白网络”已不再是恰当的描述，分子模型在尺度上也不再适用，因为真正需要
关注的模量是毫米尺度样品上的平均值，而磁场在该尺度上并不均匀。

因此这部分工作被提升至四相孔弹性连续介质模型，包含取向纤维、结合态与游离态 Fe₃O₄、网络水与孔隙
水，并引入 Langevin 磁化与孔隙压力。该模型不替代分子动力学模拟，而是接收其输出，包括链构象、
交联端点与局部模量，再向上粗粒化至样品实际被测量的尺度。

{{< figure src="images/projects/igem-nest/magnetic-local-modulus.png" width="480px"
  caption="四相模型给出的样品内局部轴向杨氏模量分布。" >}}

## 成果

{{< nest/stats >}}
0.51 | % | 2KY-16 的预测误差，该构建体未参与标定
53.05 | kPa | 预测模量均值，实测值为 53.32 kPa
20 | | 每个突变评分所依据的 PyRosetta 模型数
{{< /nest/stats >}}

ZJU-China 在巴黎的 iGEM 2026 Grand Jamboree 上获得**金奖**，NEST 还获得了**最佳生物制造项目**
与**最佳创业项目**提名。

以上内容均为建模部分。下图为项目整体，并包含团队其余工作，上方为从质粒到注射成胶的技术路线，
下方为建模所要预先给出的各项测量结果。

{{< nest/showcase src="images/projects/igem-nest/project-showcase.png"
  alt="NEST 的一页式总览，上方为编程、生产、连接、光固化、递送的五步技术路线，下方为八个湿实验结果面板。"
  caption="NEST 项目总览。**上半部分**为技术路线，支架与功能肽在*大肠杆菌*中分别编码表达，经 SnoopTag2–DogTag 接口拼接，随后注射、在磁场中取向，并由 Ru/SPS 在 450 nm 光下固化。**下半部分**为实验测定结果，包括成胶、网络形貌、随重复次数升高的刚度、软骨基因表达，以及四个插件模块。图号沿用 wiki 概念验证页的编号，查看坐标轴请打开原图。" >}}

页面中一路相伴的小鸟来自团队的
[NEST wiki](https://2026.igem.wiki/zju-china/)，它最后落入的巢同样出自其中，造型为一截骨端，
以软骨面为杯。CC BY 4.0。
