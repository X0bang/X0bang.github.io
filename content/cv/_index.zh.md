---
title: "简历"
date: 2026-07-31
description: "张博越的简历 —— 教育背景、科研经历、技能与获奖。"
---

## 教育背景

{{< cv title="**浙江大学** —— 生物物理学直博生" when="2027 年 9 月 – 2032 年 6 月（预期）" meta="生命科学学院与基础交叉研究院联合培养 · 导师[周如鸿教授](http://iqb.zju.edu.cn/a/rencai/zzjs/2021/1220/75.html)，欧阳颀院士（中国科学院）共同指导" logo="images/logos/zju.svg" >}}
- **方向：**面向蛋白质动力学与设计的、以物理为基础的机器学习
{{< /cv >}}

{{< cv title="**香港中文大学** —— 交换生" when="2026 年 9 月 – 2026 年 12 月" meta="国际亚洲研究课程（IASP）" logo="images/logos/cuhk.png" >}}{{< /cv >}}

{{< cv title="**浙江大学** —— 生物科学学士，生物信息学方向" when="2023 年 9 月 – 2027 年 6 月（预期）" meta="GPA 3.65 / 4.0" logo="images/logos/zju.svg" >}}
- **主要课程：**计算生物学（98/100）、生物信息学（97/100）、生物物理学（96/100）
- **荣誉：**专业优秀奖学金、学业优秀先进个人
{{< /cv >}}

## 论文

{{< cv title="Sex-biased serum metabolic trajectories during DEN/TCPOBOP-induced hepatocarcinogenesis and their modulation by estrogen receptor signaling" when="2026" meta="Zhou W., Jin S., **Zhang B.**, et al. —— 已投稿 *Nature Cancer*" link="/projects/hcc-multiomics/" linkText="相关工作" >}}{{< /cv >}}

## 科研经历

访问[项目页面](/projects/)了解更多。

{{< cv title="**CrtW 与 CrtZ 的计算设计以提高虾青素合成效率**" when="2025 年 9 月 – 至今" meta="浙江大学周如鸿课题组 · 姜杨伟师兄指导 · PI [周如鸿教授](http://iqb.zju.edu.cn/a/rencai/zzjs/2021/1220/75.html)" logo="images/logos/zju-eagle.png" link="/projects/crtw-enzyme/" >}}
虾青素的产量受制于通路中的一个酶 —— 酮化酶 CrtW，它必须把 β-胡萝卜素的两端都送到反应中心。模拟给出了它反应慢的原因：一端在 96.6% 的轨迹时间里处于正确位置，另一端只有 10.2%。单点突变 **A234L** 把后者提高到 96.4%，同时没有挤走前者；携带该突变的酶在体外使**虾青素产量比野生型提高 46.7%**。
{{< /cv >}}

{{< cv title="**molsysforge** —— 可脚本化的膜体系构建客户端" when="2026 年 10 月 – 至今" meta="开源 · Python、RDKit、Meeko、GROMACS" link="/projects/molsysforge/" >}}
每一次膜体系模拟都从把蛋白质嵌入脂双层开始，而完成这一步的标准工具只能在浏览器里运行。手工搭建十几个体系既慢，又难以保证彼此完全一致，中途失败还必须从头再来。该工具改用配置文件驱动同一项服务：提交前先在本地校验输入，中断的任务**从最后一个已确认的步骤续跑**而不是重新提交，返回的每个体系都会与当初的请求逐项核对。用它构建的体系与手工搭建的结果相差在 **0.10–0.14 Å Cα RMSD** 以内。
{{< /cv >}}

{{< cv title="**WEHI InSPIRE 访问学生（全额资助）**" when="2026 年 6 月 – 2026 年 9 月" meta="Call 课题组 · [墨尔本大学](https://www.unimelb.edu.au/)医学生物学系 · Emma Petley 博士指导 · PI [Matt Call 教授](https://www.wehi.edu.au/researcher/matt-call/)与[Melissa Call 副教授](https://www.wehi.edu.au/researcher/melissa-call/)" logo="images/logos/unimelb.png, images/logos/wehi.png" logoSize="lg" link="/projects/procar3-trimer/" >}}
共刺激受体 4-1BB 在天然状态下以三聚体形式组装，而常规 CAR 的构建方式让它的跨膜域处在无法保持这一几何构型的排布中。我检验了四种恢复该构型的重设计方案，用**超过 120 µs** 的分子动力学模拟区分单次模拟无法分开的两个问题：已组装的三聚体能否维持，以及三条彼此分开的螺旋能否自行找到对方。四种方案都成立，相邻螺旋在每条轨迹中保持接触的时间**超过 85%**。在实验台上，重设计的受体在 **73–74%** 的转染细胞中到达细胞表面，并在脱颗粒实验中激活了 T 细胞。
{{< /cv >}}

{{< cv title="**iGEM 2026：*NEST* —— 干湿实验顾问**" when="2025 年 10 月 – 2026 年 11 月" meta="浙江大学 · ZJU-China" logo="images/logos/igem.svg" link="/projects/igem-nest/" >}}
这种可注射水凝胶每测一个变体的刚度，都要先花数月表达和纯化蛋白，因此干实验的任务是赶在实验台之前先给出这个数值。我建立了交联网络的粗粒化模型，在两个变体上完成标定，再原封不动地用到第三个完全没有参与标定的变体上：预测压缩模量 **53.05 kPa**，其后实测 **53.32 kPa**，**误差 0.51%**。这一吻合属于三次独立运行的平均值，而非其中任何一次；它真正说明的是，组分依赖性来自模型本身而非标定 —— 标定参数全程未变。我还改造了支撑该支架模块化接口的连接酶，每个突变都在 **20 个模型构成的系综**上评分，以免结论建立在单一晶体构象之上。获**金奖**，并获最佳生物制造项目与最佳创业项目提名。
{{< /cv >}}

{{< cv title="**DEN 诱导肝细胞癌的性别二态性**" when="2026 年 3 月 – 至今" meta="浙江大学医学院眭美华课题组 · 周文彬师兄指导 · PI [眭美华教授](https://person.zju.edu.cn/suimeihua/745023.html)" logo="images/logos/zju-medicine.png" link="/projects/hcc-multiomics/" >}}
肝癌在雄性与雌性个体中的进程并不相同，难点在于分辨哪些代谢差异是驱动因素，哪些只是肿瘤进展程度的结果。对 **174 个样本**做血清代谢组与肝脏转录组的配对分析后，剩下约 190 个候选代谢物 —— 数量过多，且大多经不起第二种方法的检验。因此每个候选都必须同时通过四项独立检验：性别与疾病的交互作用、不依赖于肿瘤负荷、在干预下发生回转，以及转录组中有相应的酶佐证。**约 20 个全部通过**，其中**约 13 个此前未在该情境下被报道**，它们共同勾勒出一条雌激素驱动的代谢轴。上文投往 *Nature Cancer* 的论文即以这项工作为基础。
{{< /cv >}}

{{< cv title="**iGEM 2025（国际遗传工程机器大赛）：技术负责人**" when="2024 年 8 月 – 2025 年 10 月" meta="浙江大学 · PI [陈铭教授](https://person.zju.edu.cn/0005111)与杨帆副教授" logo="images/logos/igem.svg" link="/projects/igem-lumamanta/" >}}
我统筹了湿实验、干实验、硬件与软件四个方向共 14 人。监测水体污染物与环境 DNA 的装置，通常每检测一种目标就需要一套独立的基因线路。*LumaManta* 避开了这一点：以**两种波长的光**作为输入，驱动一套基于 CRISPR 的逻辑线路，在**四种传感蛋白**之间做选择 —— 更换检测目标只需改变光照，而不必重建生物学部分。在巴黎全球总决赛上获**银奖**。
{{< /cv >}}

{{< cv title="**浙江省大学生科技创新活动计划（新苗人才计划）：可持续色素生物合成体系**" when="2025 年 3 月 – 2026 年 2 月" meta="浙江大学[陈铭课题组](https://bis.zju.edu.cn/binfo/) · PI [陈铭教授](https://person.zju.edu.cn/0005111) · 结题优秀" logo="images/logos/zju-eagle.png" link="/projects/srtp-pigment/" >}}
微生物色素要真正成为石化染料的替代方案，既需要通路产量足以支撑生产，也需要产物能够按需开关而非持续合成。借助模拟指导的半理性设计，通路酶 vioE 的活性提高了 **32%**；基因组尺度代谢模型则找出两个敲除位点用于重新分配代谢流，使色素产量分别提高 **48%** 与 **23%**。再以群体感应与蓝光响应相结合的线路，使产物合成可编程、可逆地开关。结题**优秀**。
{{< /cv >}}

## 技能

- **模拟与自由能：** GROMACS、全原子与 MARTINI 3 粗粒化分子动力学、伞形采样 / 拉伸分子动力学、PMF 与自由能计算、CHARMM-GUI、COMSOL / 有限元分析
- **蛋白质设计与机器学习：** Rosetta（FuncLib、FastRelax）、PyRosetta、ESM2、ThermoMPNN、
  AlphaFold3、PyMOL；scikit-learn、XGBoost
- **编程与计算：** Python、R、Bash/Shell、C；Linux、高性能集群作业调度（Slurm）
- **数据科学与组学：**转录组学、代谢组学、WGCNA、DESeq2、TCGA、GEO、pandas、NumPy、SciPy
- **分子与合成生物学：** CRISPR-i/a、光遗传学、Gibson 组装、分子克隆、定点突变、GSMM
- **细胞与蛋白实验：**人原代 T 细胞 / Jurkat / HEK293T 培养、病毒制备与纯化、流式细胞术、脱颗粒实验、蛋白表达与纯化、Western blot、免疫荧光、共聚焦显微镜
- **语言：**英语（雅思 6.5）、中文（母语）

## 荣誉与奖项

{{< cv title="**金奖，iGEM 2026（国际遗传工程机器大赛）**" when="2026 年 11 月" place="法国巴黎" event="iGEM 全球总决赛" logo="images/logos/igem.svg, images/logos/igem-zjuchina.png" meta="ZJU-China 干湿实验顾问 —— *NEST*；并获最佳生物制造项目与最佳创业项目提名" >}}{{< /cv >}}

{{< cv title="**WEHI InSPIRE 奖学金，墨尔本大学（8,000 澳元）**" when="2026 年 6 月" place="澳大利亚墨尔本" logo="images/logos/unimelb.png, images/logos/wehi.png" meta="沃尔特与伊丽莎·霍尔医学研究所，墨尔本大学医学生物学系 —— 竞争性选拔，浙江大学推荐" >}}{{< /cv >}}

{{< cv title="**银奖，iGEM 2025（国际遗传工程机器大赛）**" when="2025 年 10 月" place="法国巴黎" event="iGEM 全球总决赛" logo="images/logos/igem.svg, images/logos/igem-zjuchina.png" meta="ZJU-China 技术负责人" >}}{{< /cv >}}

{{< cv title="**特等奖（冠军），[合成生物学创新赛](http://www.synbiochallenges.com/)**" when="2025 年 8 月" place="广东深圳" logo="images/logos/synbio-competition.png, images/logos/csbt.png" meta="全国第一名 —— 中国生物工程学会 & 深圳合成生物学创新研究院" >}}{{< /cv >}}

{{< cv title="**金奖，第十八届「蒲公英」本科生创新创业竞赛**" when="2026 年 4 月" place="浙江大学" logo="images/logos/zju-eagle.png" meta="技术负责人 —— LumaManta 基于 eDNA 的水体病原检测" >}}{{< /cv >}}

{{< cv title="**一等奖（冠军），全国宠物产业创新创业大赛**" when="2026 年 1 月" place="上海" logo="images/logos/fubei.png, images/logos/g60-corridor.png" meta="「宠物智慧健康」团队负责人" >}}{{< /cv >}}

{{< cv title="**浙江省大学生科技创新活动计划（新苗人才计划）** —— 结题优秀" when="2025 年 2 月" place="浙江大学" logo="images/logos/zju-eagle.png" meta="浙江省科学技术厅 —— 经费 12,000 元" >}}{{< /cv >}}

{{< cv title="**学业荣誉与奖学金**" when="2023 – 2025 年" place="浙江大学" logo="images/logos/zju-eagle.png" >}}
- 专业优秀奖学金（2023—2024）
- 二等奖学金（2024—2025）
- 创新创业先进个人（2024—2025）
- 学业优秀先进个人（2024—2025）
{{< /cv >}}

{{< cv title="**桨板 200 米第五名**" when="2025 年 6 月" place="浙江杭州" event="浙江大学运动会" logo="images/logos/zju-eagle.png" >}}{{< /cv >}}

## 组织与志愿工作

{{< cv title="**ZJU-China iGEM 2026 队伍干湿实验顾问**" when="2026 年" meta="浙江大学 —— 主持 *NEST* 背后的建模与蛋白质设计工作" logo="images/logos/igem.svg" link="/projects/igem-nest/" >}}{{< /cv >}}

{{< cv title="**班长**" when="2023 年 9 月 – 2025 年 7 月" meta="浙江大学生命科学学院、云峰学园" >}}
- 负责两届共 30 余名同学的班级事务，组织 10 余场职业发展讲座，为 15 名以上同学协调朋辈辅导。
- 组织动物保护、西湖环境保护与杭州动物园讲解员培训等志愿项目。
{{< /cv >}}
