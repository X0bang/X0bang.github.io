---
title: "Curriculum Vitae"
date: 2026-07-31
description: "Curriculum vitae of Boyue Zhang — education, research experience, skills and awards."
---

## Education

{{< cv title="**Zhejiang University** — Incoming Direct-Entry Ph.D. in Biophysics" when="Sep 2027 – Jun 2032 (Expected)" meta="Joint doctoral training, School of Life Sciences & Institute of Fundamental and Transdisciplinary Research · Advised by [Prof. Ruhong Zhou](http://iqb.zju.edu.cn/en/a/rencai/zzjs/2021/1220/75.html), co-advised by Prof. Qi Ouyang (Academician, CAS)" logo="images/logos/zju.svg" >}}
- **Direction:** Physics-grounded machine learning for protein dynamics and design
{{< /cv >}}

{{< cv title="**The Chinese University of Hong Kong** — Exchange Student" when="Sep 2026 – Dec 2026" meta="International Asian Studies Programme (IASP)" logo="images/logos/cuhk.png" >}}{{< /cv >}}

{{< cv title="**Zhejiang University** — B.S. in Biological Sciences, Bioinformatics track" when="Sep 2023 – Jun 2027 (Expected)" meta="GPA 3.65 / 4.0" logo="images/logos/zju.svg" >}}
- **Coursework:** Computational Biology (98/100), Bioinformatics (97/100), Biophysics (96/100)
- **Honors:** Professional Excellence Scholarship, Academic Excellence Model
{{< /cv >}}

## Publications

{{< cv title="Sex-biased serum metabolic trajectories during DEN/TCPOBOP-induced hepatocarcinogenesis and their modulation by estrogen receptor signaling" when="2026" meta="Zhou W., Jin S., **Zhang B.**, et al. — submitted to *Nature Cancer*" link="/projects/hcc-multiomics/" linkText="The work behind it" >}}{{< /cv >}}

## Research Experience

Visit the [project pages](/projects/) to read more.

{{< cv title="**Computational Design of CrtW and CrtZ for Enhanced Astaxanthin Biosynthesis**" when="Sep 2025 – Present" meta="Zhou Lab, Zhejiang University · Supervised by Dr. Yangwei Jiang · PI [Prof. Ruhong Zhou](http://iqb.zju.edu.cn/en/a/rencai/zzjs/2021/1220/75.html)" logo="images/logos/zju-eagle.png" link="/projects/crtw-enzyme/" >}}
Astaxanthin yield is held back by one enzyme, the ketolase CrtW, which has to bring both
ends of β-carotene to its reaction centre. Simulation showed why it is slow: one end sits
in position for 96.6% of the trajectory, the other for only 10.2%. A single substitution,
**A234L**, raised that second figure to 96.4% without displacing the first, and the
enzyme carrying it produced **46.7% more astaxanthin than the wild type** in vitro.
{{< /cv >}}

{{< cv title="**molsysforge** — a scriptable client for membrane-system construction" when="Oct 2026 – Present" meta="Open source · Python, RDKit, Meeko, GROMACS" link="/projects/molsysforge/" >}}
Every membrane simulation starts by embedding a protein in a lipid bilayer, and the
standard tool for it runs only in a browser. A dozen systems built by hand are slow to
assemble and hard to keep identical, and an interrupted build has to be started again.
This drives the same service from a configuration file: inputs are checked before
submission, an interrupted run **resumes from its last confirmed step** instead of being
resent, and every returned system is verified against what was requested. Systems built
this way match hand-assembled ones to within **0.10–0.14 Å Cα RMSD**.
{{< /cv >}}

{{< cv title="**WEHI InSPIRE Research Intern, Fully Funded**" when="Jun 2026 – Sep 2026" meta="Call Lab · Department of Medical Biology, [University of Melbourne](https://www.unimelb.edu.au/) · Supervised by Dr. Emma Petley · PIs [Prof. Matt Call](https://www.wehi.edu.au/researcher/matt-call/) & [A/Prof. Melissa Call](https://www.wehi.edu.au/researcher/melissa-call/)" logo="images/logos/unimelb.png, images/logos/wehi.png" logoSize="lg" link="/projects/procar3-trimer/" >}}
The 4-1BB costimulatory receptor assembles as a trimer in its native setting, but standard
CAR constructs hold its transmembrane domain in an arrangement that does not preserve that
geometry. I tested four redesigns that restore it, using **over 120 µs** of molecular
dynamics to separate two questions a single simulation cannot: whether an assembled trimer
stays together, and whether three separated helices find one another unaided. All four
held, with neighbouring helices in contact for **more than 85%** of each run. At the bench
the redesigned receptor reached the cell surface in **73–74%** of transfected cells and
activated T cells in a degranulation assay.
{{< /cv >}}

{{< cv title="**iGEM 2026: *NEST* — Advisor in Dry&Wet Lab**" when="Oct 2025 – Nov 2026" meta="Zhejiang University · ZJU-China" logo="images/logos/igem.svg" link="/projects/igem-nest/" >}}
Measuring the stiffness of this injectable hydrogel costs months of protein expression per
variant, so the dry lab's task was to supply the number before the bench could. I built a
coarse-grained model of the crosslinked network, calibrated it on two variants, then
applied it unchanged to a third that had contributed nothing to the calibration: it
predicted a compressive modulus of **53.05 kPa** against the **53.32 kPa** later measured,
an error of **0.51%**. The agreement belongs to the mean of three runs rather than to any
one of them; what it establishes is that the composition dependence comes from the model
and not from the calibration, which stayed fixed. I also engineered the ligase behind the
scaffold's modular interface, scoring each mutation across a **20-model ensemble** so that
no conclusion rested on a single crystal conformation. **Gold Medal**, nominated for Best
Biomanufacturing Project and Best Entrepreneurship.
{{< /cv >}}

{{< cv title="**Sex Dimorphism in DEN-Induced Hepatocellular Carcinoma**" when="Mar 2026 – Present" meta="Sui Lab, ZJU School of Medicine · Supervised by Dr. Wenbin Zhou · PI [Prof. Meihua Sui](https://person.zju.edu.cn/suimeihua/745023.html)" logo="images/logos/zju-medicine.png" link="/projects/hcc-multiomics/" >}}
Liver cancer runs differently in males and females, and the difficulty is telling which
metabolic differences drive that rather than follow from how advanced the tumour is.
Pairing serum metabolomics with liver transcriptomics across **174 samples** left roughly
190 candidate metabolites — too many to pursue, and most would not survive a second
method. Each was therefore required to clear four independent tests: a sex-by-disease
interaction, independence from tumour burden, reversal under intervention, and a
corroborating enzyme in the transcriptome. **About 20 passed all four**, some **13 of them
not previously reported** in this context, and together they outline an estrogen-driven
metabolic axis. This is the work behind the *Nature Cancer* submission above.
{{< /cv >}}

{{< cv title="**iGEM 2025 (world's largest synthetic biology competition): Technical Lead**" when="Aug 2024 – Oct 2025" meta="Zhejiang University · PIs [Prof. Ming Chen](https://person.zju.edu.cn/en/0005111) & A/Prof. Fan Yang" logo="images/logos/igem.svg" link="/projects/igem-lumamanta/" >}}
I coordinated 14 people across wet lab, dry lab, hardware and software. A device that
monitors water for pollutants and environmental DNA normally needs a separate genetic
circuit for every target it reports on. *LumaManta* avoids that: **two wavelengths of
light** act as inputs to a CRISPR-based logic circuit that selects among **four sensor
proteins**, so the device is retargeted by changing the illumination rather than by
rebuilding the biology. **Silver Medal** at the Grand Jamboree in Paris.
{{< /cv >}}

{{< cv title="**Provincial Research Grant (SRTP): A Sustainable Pigment Biosynthesis System**" when="Mar 2025 – Feb 2026" meta="[Chen Lab](https://bis.zju.edu.cn/binfo/), Zhejiang University · PI [Prof. Ming Chen](https://person.zju.edu.cn/en/0005111) · Rated Outstanding" logo="images/logos/zju-eagle.png" link="/projects/srtp-pigment/" >}}
Microbial pigments are an alternative to petrochemical dyes only if the pathway is
productive enough to be worth running and the output can be switched on and off rather
than produced constantly. Semi-rational design guided by simulation raised the activity of
the pathway enzyme vioE by **32%**, and genome-scale metabolic modelling identified two
knockouts that redirected flux, improving pigment yield by **48%** and **23%**. A combined
quorum-sensing and blue-light circuit then made production programmable and reversible.
Rated **Outstanding**.
{{< /cv >}}

## Skills

- **Simulation & free energy:** GROMACS, all-atom and MARTINI 3 coarse-grained MD, umbrella
  sampling / SMD, PMF and free-energy calculation, CHARMM-GUI, COMSOL / finite element
  analysis
- **Protein design & ML:** Rosetta (FuncLib, FastRelax), PyRosetta, ESM2, ThermoMPNN,
  AlphaFold3, PyMOL; scikit-learn, XGBoost
- **Programming & compute:** Python, R, Bash/Shell, C; Linux, HPC job scheduling (Slurm)
- **Data science & omics:** transcriptomics, metabolomics, WGCNA, DESeq2, TCGA, GEO,
  pandas, NumPy, SciPy
- **Molecular & synthetic biology:** CRISPR-i/a, optogenetics, Gibson assembly, molecular
  cloning, site-directed mutagenesis, GSMM
- **Cell biology & protein:** human primary T cell / Jurkat / HEK293T culture, viral
  production & purification, flow cytometry, degranulation assay, protein expression &
  purification, Western blot, immunofluorescence, confocal microscopy
- **Languages:** English (IELTS 6.5), Chinese (native)

## Honors & Awards

{{< cv title="**Gold Medal, iGEM 2026 (world's largest synthetic biology competition)**" when="Nov 2026" place="Paris, France" event="iGEM Grand Jamboree" logo="images/logos/igem.svg, images/logos/igem-zjuchina.png" meta="Advisor in Dry&Wet Lab, ZJU-China — *NEST*; also nominated for Best Biomanufacturing Project and Best Entrepreneurship" >}}{{< /cv >}}

{{< cv title="**WEHI InSPIRE Scholarship, UniMelb (A$8,000)**" when="Jun 2026" place="Melbourne, Australia" logo="images/logos/unimelb.png, images/logos/wehi.png" meta="Walter and Eliza Hall Institute, Department of Medical Biology, University of Melbourne — competitively selected, ZJU-nominated" >}}{{< /cv >}}

{{< cv title="**Silver Medal, iGEM 2025 (world's largest synthetic biology competition)**" when="Oct 2025" place="Paris, France" event="iGEM Grand Jamboree" logo="images/logos/igem.svg, images/logos/igem-zjuchina.png" meta="Technical Lead, ZJU-China" >}}{{< /cv >}}

{{< cv title="**Grand Prize (Champion), [SynBio Challenges](http://www.synbiochallenges.com/)**" when="Aug 2025" place="Shenzhen, China" logo="images/logos/synbio-competition.png, images/logos/csbt.png" meta="1st nationally — Chinese Society for Biotechnology & Shenzhen Institute of Synthetic Biology" >}}{{< /cv >}}

{{< cv title="**Gold Medal, 18th &ldquo;Dandelion&rdquo; Undergraduate Innovation Competition**" when="Apr 2026" place="Zhejiang University" logo="images/logos/zju-eagle.png" meta="CTO — LumaManta eDNA-based aquatic pathogen detection" >}}{{< /cv >}}

{{< cv title="**First Prize (Champion), National Pet Industry Innovation Competition**" when="Jan 2026" place="Shanghai, China" logo="images/logos/fubei.png, images/logos/g60-corridor.png" meta="Led the &ldquo;Pet Smart Health&rdquo; team" >}}{{< /cv >}}

{{< cv title="**Provincial SRTP Research Grant** — rated Outstanding" when="Feb 2025" place="Zhejiang University" logo="images/logos/zju-eagle.png" meta="Zhejiang Provincial Department of Science and Technology — 12,000 RMB" >}}{{< /cv >}}

{{< cv title="**Academic Honors & Scholarships**" when="2023 – 2025" place="Zhejiang University" logo="images/logos/zju-eagle.png" >}}
- Professional Excellence Scholarship (2023–2024)
- Second-Class Scholarship (2024–2025)
- Innovation & Entrepreneurship Model (2024–2025)
- Academic Excellence Model (2024–2025)
{{< /cv >}}

{{< cv title="**5th Place, Stand-Up Paddleboard 200 m**" when="Jun 2025" place="Hangzhou, China" event="ZJU Sports Championship" logo="images/logos/zju-eagle.png" >}}{{< /cv >}}

## Leadership & Volunteering

{{< cv title="**Advisor in Dry&Wet Lab, ZJU-China iGEM 2026 Team**" when="2026" meta="Zhejiang University — led the modelling and protein-design work behind *NEST*" logo="images/logos/igem.svg" link="/projects/igem-nest/" >}}{{< /cv >}}

{{< cv title="**Class Monitor**" when="Sep 2023 – Jul 2025" meta="School of Life Sciences & College of Yunfeng, Zhejiang University" >}}
- Led 30+ students across two cohorts, organising 10+ career seminars and coordinating peer
  mentoring for 15+ students.
- Ran volunteer programmes in animal welfare, West Lake conservation and Hangzhou Zoo docent
  training.
{{< /cv >}}
