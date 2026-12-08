---
title: "Sex Dimorphism in DEN-Induced Hepatocellular Carcinoma"
date: 2026-03-01
year: "2025"
weight: 5
selected: true
venue: "ZJU Medicine"
venueLogo: "images/logos/zju-medicine.png"
lab: "Sui Lab"
thumbPoster: "images/projects/hcc-multiomics/network-poster.webp"
thumb: "images/projects/hcc-multiomics/network.webp"
authors: "PI: [Prof. Meihua Sui](https://person.zju.edu.cn/suimeihua/745023.html)"
tags: ["multi-omics", "bioinformatics", "cancer biology"]
summary: "Separating sex-driven metabolic differences from the tumour burden that confounds them, across 174 samples of paired serum metabolomics and liver transcriptomics."
draft: false
---

## Background

Hepatocellular carcinoma is markedly more common in males, and the most direct way to look
for the reason is to compare metabolites between the sexes. That comparison carries a
systematic bias. Male mice bear a heavier tumour burden, so anything that merely tracks
tumour burden presents itself as a sex difference. Separating the effect of sex from the
effect of tumour burden is the central problem of this study.

## Method

Paired **serum untargeted metabolomics and liver transcriptomics** from a DEN-induced mouse
model. Most of the raw spectral features are noise, adducts or fragments of the same
compound, so curation comes first and reduces the acquisition to a working metabolite
matrix.

On top of it sits a **sex × disease interaction model with tumour burden as a covariate**,
so a metabolite only scores if its behaviour differs by sex *beyond* what its tumour load
explains. Significance comes from a permutation test.

Tools: R (DESeq2, WGCNA), Python, untargeted metabolomics, transcriptomics.

## Results

The interaction test leaves too many candidates to pursue, so the shortlist requires **four
independent lines of evidence** from each metabolite:

1. a significant sex × disease interaction,
2. independence from tumour burden,
3. reversal under intervention, and
4. a corroborating enzyme in the transcriptome.

**About twenty clear all four**, and most of those have not been reported before in the
context of HCC sex dimorphism.

Together they outline an **oestrogen (ERα)-driven metabolic reprogramming axis**. Its
direction was established by the intervention experiment, which perturbs the system in both
directions, with the markers moving accordingly.

The panel is now queued for targeted MS/MS, the measurement needed to establish these
candidates as findings.

_The project is ongoing._
