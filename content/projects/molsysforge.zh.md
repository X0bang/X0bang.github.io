---
title: "molsysforge —— 可脚本化的膜体系构建客户端"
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

对单个体系而言，交互式构建是足够的，但它难以适应成批构建的需求。一组设计变体或一轮参数扫描
往往对应十余个体系，每个体系都需要重复同一套向导流程，而每次重复都可能在末端修补或质子化状态等
细节上产生偏差。中途失败的构建只能从第一步重新开始，且最终体系的来源信息没有任何记录。

## 设计

`molsysforge` 将从蛋白与配体文件（或一份 YAML 配置）到经过验证的模拟体系的全过程串联为一条
流程，依次完成本地预检、上传、参数化、膜体系组装、下载与验收。它基于 CHARMM-GUI 的 REST API，仅在
API 未暴露的步骤上驱动网页界面。

{{< figure src="images/projects/molsysforge/workflow.zh-CN.png"
  alt="molsysforge 的流程示意：蛋白与配体、本地预检、CHARMM-GUI、下载、验收、可直接模拟"
  caption="从蛋白与配体文件到可直接用于模拟的体系。其中只有 CHARMM-GUI 一步在远端运行，其余步骤均在本地完成。" >}}

**预检**。所有输入在提交之前先在本地检查，检查项包括 altloc、硒代甲硫氨酸、末端修补、组氨酸
状态和链断裂，以及来自 SDF、mol2 或 PDBQT 的配体键图与立体化学（经 RDKit 与 Meeko 解析）。化学
信息不作推测，键连接关系不由原子间距离推断，定义不明确的输入会被拒绝并给出原因。

**来源可追溯**。准备完成的输入、参数与归档文件均以哈希封存。每个任务目录都记录了所提交的请求、
实际应用的设置以及服务器返回的结果。

**恢复而不重复提交**。每次提交的意图在发出之前即被记录。因网络故障、会话过期或人工中止而中断
的运行，会从最后一个已确认的步骤继续执行。结果未知的请求仅通过只读查询核对，不会自动重发。

**验收**。每个返回的体系都对照其输入进行检查，检查项包括组分、盒子、离子、电荷、各 CHARMM
步骤是否正常终止、配体的键图与构象，以及 GROMACS 的 `grompp` 能否通过。

**规模**。批量任务与参数扫描可在限速提交下无人值守地完成。工具支持注册多个 CHARMM-GUI 账号，
适用于共享的 HPC 环境，且每个任务始终绑定在发起它的账号上。

## 基准测试

为检验该工具与既有工作流是否等价，我以此 CLI 重建了一组膜蛋白–配体体系，包含一个野生型与三个
变体，均置于 POPE:POPG（7:3）双层膜中。对照组为使用同一份坐标与配体文件、通过网页界面手工构建
的体系。容差在提交之前即已登记，完整方案与数据见
[代码仓库](https://github.com/X0bang/molsysforge/tree/main/benchmark)。

{{< figure src="images/projects/molsysforge/benchmark.png"
  alt="对比 CLI 与网页搭建膜体系的基准测试图" 
  caption="同一份输入经 CLI 与网页搭建的结果（蓝色为 CLI，橙色为网页）。**a**，两条组装路线。**b**、**c**，同一视角与比例下叠合的体系。**d**，来自两个账号的五次野生型构建的离散度，相对于容差。**e**，七对登记体系的放置与膜环境指标，以 (CLI − 网页) / 容差表示。**f**，体系规模的 Bland–Altman 图。**g**、**h**，配体相对于输入结构的 RMSD。" >}}

- **等价性**：七对登记体系中，蛋白本体、放置位置与膜环境都在容差之内吻合。Cα RMSD 为
  0.10–0.14 Å，倾角差异最大 0.07°。
- **体系规模**：规模取决于膜的输入模式。API 接受的是侧向边距而不是脂质数目，因此在相同堆积
  密度下，CLI 的体系要大 3–17%。
- **配体保真度**：八个 CLI 体系全部复现了输入的键图和全部 11 个双键构型，构象 RMSD 为
  0.12–0.43 Å。
- **可重复性**：来自两个账号的五次构建给出完全相同的脂质数目和盒子尺寸，水分子数相差 0.07%。

{{< figure src="images/projects/molsysforge/recovery-timeline.png"
  caption="八次基准构建的时间线。过程中出现了网络故障、一次人工中断，以及在不匹配账号下的续跑尝试。所有被中断的任务均恢复并运行至完成，16 个远端任务 ID 彼此唯一，没有任何请求被提交两次。" >}}

## 来由

该工具最初是一条 [Dify](https://dify.ai/) 工作流，当时我正在为
[CrtW 重设计](/zh/projects/crtw-enzyme/)准备体系。该版本将整个流程绑定在单一平台与单一界面上，
因此我将其重写为独立的命令行程序，可由 shell 脚本或 agent 直接驱动。

目前我所模拟的全部膜体系均由它构建，包括[三聚体跨膜域项目](/zh/projects/procar3-trimer/)中的
各个体系。

工具：Python 3.10+、RDKit、Meeko、gemmi、YAML、GROMACS、GitHub Actions CI。
