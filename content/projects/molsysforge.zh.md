---
title: "molsysforge：可脚本化的膜体系构建客户端"
date: 2026-10-01
year: "2026"
weight: 2
selected: true
venue: "开源"
status: "进行中"
thumbPoster: "images/projects/molsysforge/poster.jpg"
thumb: "images/projects/molsysforge/assembly.mp4"
tags: ["分子动力学", "工具开发", "开源"]
links:
  - name: "代码"
    url: "https://github.com/X0bang/molsysforge"
  - name: "基准测试"
    url: "https://github.com/X0bang/molsysforge/tree/main/benchmark"
summary: "面向 CHARMM-GUI 膜体系构建的命令行客户端，具备输入校验、可断点续跑且不重复提交的批量运行，以及对每个体系的验收检查。与手工网页搭建的基准对比，Cα RMSD 为 0.10–0.14 Å。"
draft: false
---

## 动机

每一次膜模拟都始于同一步骤，即将蛋白（通常还带有配体）嵌入脂双层，并完成溶剂化、电荷中和与
参数赋值。CHARMM-GUI 是完成该步骤的标准工具，其膜体系构建器运行于浏览器中。

对单个体系而言，交互式构建是足够的，但它难以适应成批构建的需求。一组设计变体往往对应十余个
体系，每个都需要重复同一套向导流程，而每次重复都可能产生细节上的偏差。中途失败的构建只能从
第一步重新开始，且最终体系的来源信息没有任何记录。

## 设计

`molsysforge` 以蛋白与配体文件或一份 YAML 配置为输入，将构建膜体系的全过程串联为一条流程，
并在交付之前完成验证。它基于 CHARMM-GUI 的 REST API，仅在 API 未暴露的步骤上驱动网页界面。

{{< figure src="images/projects/molsysforge/workflow.zh-CN.png"
  alt="molsysforge 的流程示意：蛋白与配体、本地预检、CHARMM-GUI、下载、验收、可直接模拟"
  caption="从蛋白与配体文件到可直接用于模拟的体系。其中只有 CHARMM-GUI 一步在远端运行，其余步骤均在本地完成。" >}}

输入在提交之前先在本地检查，化学信息不作推测，定义不明确的输入会被拒绝并给出原因。准备完成的
输入、参数与归档文件均以哈希封存，每个任务目录记录提交的请求与服务器返回的结果。因网络故障或
会话过期而中断的运行从最后一个已确认的步骤继续，结果未知的请求以只读查询核对实际状态。每个
返回的体系均对照其输入核验后才进入下一步。

批量任务与参数扫描由此可以无人值守地完成。

## 基准测试

为检验该工具与既有工作流是否等价，我以此 CLI 重建了一组膜蛋白–配体体系，并与使用同一份坐标和
配体文件、通过网页界面手工构建的体系对照。容差在提交之前即已登记，完整方案与数据见
[代码仓库](https://github.com/X0bang/molsysforge/tree/main/benchmark)。

{{< figure src="images/projects/molsysforge/benchmark.png"
  alt="对比 CLI 与网页搭建膜体系的基准测试图"
  caption="同一份输入经 CLI 与网页搭建的结果（蓝色为 CLI，橙色为网页）。**a**，两条组装路线。**b**、**c**，同一视角与比例下叠合的体系。**d**，重复构建的离散度与容差的关系。**e**，各登记体系的放置与膜环境指标。**f**，体系规模。**g**、**h**，配体相对于输入结构的几何偏差。" >}}

蛋白本体、放置位置与膜环境均在登记的容差之内与手工路线吻合，配体在每个体系中都复现了输入的
键图与立体化学。不同账号下的重复构建给出完全相同的脂质数目与盒子尺寸。唯一的系统性差异是体系
规模，其来源是 API 接受侧向边距，而网页表单接受的是脂质数目。

{{< figure src="images/projects/molsysforge/recovery-timeline.png"
  caption="基准构建的时间线。过程中出现了网络故障、一次人工中断，以及在不匹配账号下的续跑尝试。所有被中断的任务均恢复并运行至完成，没有任何请求被提交两次。" >}}

## 来由

该工具最初是一条 [Dify](https://dify.ai/) 工作流，当时我正在为
[CrtW 重设计](/zh/projects/crtw-enzyme/)准备体系。该版本将整个流程绑定在单一平台与单一界面上，
因此我将其重写为独立的命令行程序，可由 shell 脚本或 agent 直接驱动。

目前我模拟的全部膜体系均由它构建，包括[三聚体跨膜域项目](/zh/projects/procar3-trimer/)中的
各个体系。

工具：Python 3.10+、RDKit、Meeko、gemmi、YAML、GROMACS、GitHub Actions CI。
