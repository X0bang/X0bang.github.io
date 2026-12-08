---
title: "Computational Design of CrtW and CrtZ for Enhanced Astaxanthin Biosynthesis"
date: 2025-09-01
year: "2025"
weight: 1
selected: true
venue: "ZJU"
venueLogo: "images/logos/zju-eagle.png"
lab: "Zhou Lab"
thumbPoster: "images/projects/crtw-enzyme/poster.jpg"
thumb: "images/projects/crtw-enzyme/design.mp4"
status: "Ongoing"
authors: "Supervised by Dr. Yangwei Jiang · PI: [Prof. Ruhong Zhou](http://iqb.zju.edu.cn/en/a/rencai/zzjs/2021/1220/75.html)"
tags: ["enzyme engineering", "protein engineering", "structural biology", "molecular dynamics"]
links:
  - name: "Code"
    url: "https://github.com/X0bang/crtw-enzyme-design"
summary: "Combining Rosetta FuncLib with protein language models to redesign the rate-limiting astaxanthin ketolase, validated in vitro at +46.7% yield."
draft: false
---

## Background

Astaxanthin is a high-value carotenoid whose microbial production is limited by a single
step. **CrtW**, the β-carotene ketolase, is the rate-limiting enzyme in the pathway, so
improving it is the most direct route to higher yield.

The reaction needs both ends of β-carotene brought up to the di-iron centre. The design
problem is therefore substrate positioning, and whether that positioning is maintained
over the course of the reaction.

## Method

The screening pipeline was run twice over, from two independently predicted structures, and
only mutations that ranked highly in both were carried forward. Rosetta and a protein
language model scored single substitutions; the survivors were enumerated into pairs and
rescored.

The shortlist then went into all-atom molecular dynamics, each candidate built as a complete
membrane system.

Tools: Rosetta, GROMACS, ESM2, ThermoMPNN, AlphaFold3, PyMOL, HPLC.

{{< figure src="images/projects/crtw-enzyme/screening-single.png"
  caption="Single-point screening, the leading candidates in each of the two tracks. The two that went on to molecular dynamics are highlighted." >}}

## Results

One design, **A234L**, held the substrate in the geometry the chemistry requires. The
wild-type enzyme holds one end in place but not the other, which is a structural account of
why it is slow.

Carried into the wet lab, A234L confirmed the prediction: **46.7% more astaxanthin than the
wild type in vitro**.

{{< figure src="images/projects/crtw-enzyme/consensus-md.png"
  caption="Left: mutations ranked by both tracks, with the consensus set picked out. Right: how each system held the substrate over the run." >}}

{{< figure src="images/projects/crtw-enzyme/joint-positioning.png"
  caption="The two ketolation sites across the run, coloured by time. Only A234L holds both ends in their target zones at the same time." >}}

The simulations also produced a counter-intuitive result. Two mutations that each ranked
highly on their own performed worse in combination than either did alone.

{{< figure src="images/projects/crtw-enzyme/performance-heatmap.png"
  caption="Five systems against five measures." >}}

{{< figure src="images/projects/crtw-enzyme/his-distances.png"
  caption="Distances from the catalytic histidines to each ketolation site, averaged over the run. Blue is close, red is far." >}}

_The project is ongoing._
