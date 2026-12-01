---
title: "NEST — A Programmable Protein Hydrogel for Cartilage Repair"
date: 2025-10-01
year: "2026"
weight: 4
selected: true
venue: "iGEM 2026"
venueLogo: "images/logos/igem.svg"
status: "Gold Medal"
# A still goes in assets/images/projects/igem-nest/ and `thumb` names it;
# a clip goes in static/ under the same path and wants a `thumbPoster` still.
# thumbPoster: "images/projects/igem-nest/poster.jpg"
# thumb: "images/projects/igem-nest/<file>.png"
authors: "Dry Lab Lead, ZJU-China"
tags: ["igem", "molecular dynamics", "protein engineering", "synthetic biology"]
links:
  - name: "Wiki"
    url: "https://2026.igem.wiki/zju-china/"
  - name: "Team"
    url: "https://teams.igem.org/6102"
  - name: "Code"
    url: "https://gitlab.igem.org/2026/zju-china"
summary: "A coarse-grained model of an injectable SELP scaffold that predicted its compressive modulus to within 0.51% of the measured value, and a PyRosetta ensemble screen for the ligase that assembles it."
draft: false
---

## Background

Cartilage does not heal. A defect that reaches the bone fills with fibrocartilage, which is
mechanically wrong for the joint it sits in, and the usual repair materials are either too
soft to bear load or too stiff to be injected through a needle.

NEST is ZJU-China's entry for iGEM 2026: an injectable hydrogel of silk-elastin-like
protein (SELP), crosslinked in place by an engineered ligase, so that the scaffold is
liquid in the syringe and load-bearing in the joint. The whole design rests on a number
that is hard to guess — how stiff the network ends up once it has set.

I owned the dry-lab stack: the modelling that had to predict that number before the wet lab
spent months making the material, and the protein design that made the crosslinking
chemistry work.

## Predicting the modulus before it was measured

A hydrogel's stiffness comes from its crosslink network, not from its chemistry alone, so
the model has to represent the network. The scaffold was built as a coarse-grained system,
crosslinked according to the ligase's own reaction geometry, and then compressed *in
silico* — the same measurement the wet lab would later run on an actual gel.

Three independent replicates gave a mean compressive modulus of **53.05 kPa**. The wet lab
measured **53.32 kPa**, a **0.51% error**.

That agreement is the result worth reporting, and it is worth being careful about what it
means. One number matching to three significant figures is not a validated force field: it
is one prediction, of one property, on one material, and the replicates agree with each
other more tightly than a different scaffold composition would. What it does establish is
that the crosslink-network model was built on the right abstraction — that the coarse
graining kept whatever actually sets the stiffness.

## Engineering the ligase

SELP chains are joined by SnoopLigase, which has a known problem: it binds its own product,
so turnover is slow and the catalyst is effectively consumed by the reaction it runs.

Weakening product binding without breaking the catalytic site is exactly the kind of design
a single crystal structure answers badly, because one conformation says nothing about how
the pocket moves. Mutations were therefore screened across a **20-model PyRosetta FastRelax
ensemble** rather than against one structure, and scored on the difference in binding
energy across the whole ensemble. The candidates that survived are those that destabilise
the product in most conformations, not just in the one the crystal happened to catch.

## Outcome

ZJU-China took a **Gold Medal** at the iGEM 2026 Grand Jamboree in Paris, and NEST was
nominated for **Best Biomanufacturing Project** and **Best Entrepreneurship**.
