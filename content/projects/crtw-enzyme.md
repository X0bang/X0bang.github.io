---
title: "Mechanistic Dissection of Substrate Channeling in the β-Carotene Ketolase CrtW and Computationally Guided Semi-Rational Engineering"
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
summary: "Mapping the substrate channel that carries β-carotene to the di-iron centre of the rate-limiting ketolase, and designing from it. One mutation from the earlier round raised astaxanthin yield by 46.7% in vitro."
draft: false
---

## Background

Astaxanthin is a high-value carotenoid. Over ninety per cent of the commercial supply comes
from chemical synthesis, the cheapest route, which yields a mixture of stereoisomers.
*Haematococcus pluvialis* and microbial fermentation give a single configuration at a higher
cost.

{{< figure src="images/projects/crtw-enzyme/production-routes.png"
  caption="The three production routes, with the stereoisomer proportions of each marked on the outer ring." >}}

**CrtW**, the β-carotene ketolase, sits downstream in the pathway and adds a keto group to
each of the two ionone rings. It is the rate-limiting step, so improving it is the most direct
route to higher yield.

{{< figure src="images/projects/crtw-enzyme/pathway.png"
  caption="The pathway from precursors to astaxanthin." >}}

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

## Current stage: the substrate channel

The thesis takes as its object the path by which β-carotene reaches the di-iron centre from
the membrane, mapping its course, its bottleneck radius and its gating residues, and
proposing design positions from what that gives.

The starting conformation is an AlphaFold3 model of the *H. pluvialis* ketolase (UniProt
Q39982, 320 aa) in complex with β-carotene, cross-checked against an independent ESMFold
prediction. The di-iron centre is placed by alignment to SCD1, which has an experimental
structure. The Nε2 atoms of the nine conserved histidines fall within 2.4–5.7 Å of the cluster
centroid, a cage tight enough to hold a binuclear metal, and the centroid sits 4.9 Å from the
nearest heavy atom of β-carotene.

{{< figure src="images/projects/crtw-enzyme/his9-cluster.png"
  caption="The nine conserved histidines and the substrate in the AlphaFold3 model. (a) The first two principal axes of the Nε2 atoms together with the ligand heavy atoms; the red circles are the C4 and C9 ketolation sites. (b) Each Nε2 to the cluster centroid and to the nearest substrate heavy atom." >}}

The system was built into a POPE:POPG bilayer at a molar ratio of about 7:3, 460 lipids across
the two leaflets and some 167,000 atoms in all. The wild type has one 200 ns production run
finished. Over 100–200 ns the backbone RMSD averages 0.266 nm, the bilayer is 4.03 nm thick,
the area per lipid is 0.624 nm², and at least one of the seven histidines is within 0.5 nm of
substrate C9 for 80.3% of the window.

{{< figure src="images/projects/crtw-enzyme/wt-trajectory.png"
  caption="Measurements from the wild-type 200 ns run. (a) Per-residue Cα RMSF, with the nine conserved histidines marked. (b) Bilayer thickness and area per lipid over time. (c) Contact fraction of each histidine with substrate C9; the dashed line is the fraction for any histidine. (d) ThermoMPNN ΔΔG predictions over 5,753 single mutations." >}}

Across five 20 ns blocks of that one trajectory the contact fraction ranges from 69.5% to
89.6%. The screening threshold is therefore set by the wild type itself: a candidate enters
the ranking only once its difference exceeds that spread.

Channel detection runs over the conformational ensemble, CAVER as the main tool with MOLE for
cross-validation, returning the course of each channel, its bottleneck radius, its lining
residues and the fraction of the ensemble in which it is open, against an apo system as the
control. The energetics of entry set the sampling strategy: where plain simulation shows the
substrate approaching on its own, residence-time distributions and approach depth describe it
directly; where it does not happen within reachable timescales, a free-energy profile along a
combination of coordinates locates the rate-limiting point.

{{< figure src="images/projects/crtw-enzyme/technical-route.png"
  caption="The technical route for this project." >}}

_The project is ongoing._
