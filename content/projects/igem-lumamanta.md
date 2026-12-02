---
title: "LumaManta — Programmable Biosensing for Water Monitoring"
date: 2024-08-01
year: "2025"
weight: 6
selected: true
venue: "iGEM"
venueLogo: "images/logos/igem.svg"
status: "Silver Medal"
thumbPoster: "images/projects/igem-lumamanta/detection-poster.webp"
thumb: "images/projects/igem-lumamanta/detection.webp"
# The team's own drawings. On the index, mascotPeek rises into the card's
# corner while the small manta swims to it; in the page, {{< mascots >}} sets
# the pair below in a strip of sea that the big manta lights as it swims.
mascotPeek: "images/projects/igem-lumamanta/mascot-peek.png"
mascotPeekCrop: "858x1604 TopRight"
mascotPeekSwimmer: "images/projects/igem-lumamanta/manta-small.svg"
mascotSwimmer: "images/projects/igem-lumamanta/manta.svg"
# The page opens with the wiki's own landing scene instead of the card's clip,
# and loads css/lumamanta.css and js/lumamanta.js for its set pieces.
noHero: true
pageAssets: lumamanta
mascots:
  - src: "images/projects/igem-lumamanta/mascot-lens.png"
    alt: "A team mascot: a chibi scientist in a lab coat and a lavender manta-ray hood, holding a magnifying glass up to one eye, with a bacterium in a thought bubble."
  - src: "images/projects/igem-lumamanta/mascot-sampler.png"
    alt: "A second mascot, in a blue manta-ray hood, standing with a water sampling pail."
mascotCredit: "Team mascots from the [ZJU-China 2025 wiki](https://2025.igem.wiki/zju-china/), CC BY 4.0."
authors: "Technical Lead, ZJU-China · PIs: [Prof. Ming Chen](https://person.zju.edu.cn/en/0005111) & Prof. Fan Yang"
tags: ["iGEM", "synthetic biology", "optogenetics"]
links:
  - name: "Wiki"
    url: "https://2025.igem.wiki/zju-china/"
  - name: "Code"
    url: "https://gitlab.igem.org/2025/zju-china"
summary: "Converting two light inputs into four sensor proteins on demand with CRISPR logic gates, packaged as an all-in-one device for water pollutant and eDNA monitoring."
draft: false
---

{{< lumamanta/dive >}}

## Background

*LumaManta* was ZJU-China's entry to **iGEM 2025** — the International Genetically
Engineered Machine competition, the largest synthetic-biology contest for university
teams, judged each year at the Grand Jamboree in Paris.

{{< mascots >}}

Monitoring water for pollutants and environmental DNA (eDNA) usually means collecting
samples and sending them to a lab. An all-in-one device that senses in real time has to
solve a harder problem than any single biosensor does: one platform needs to report on
several different targets without carrying a separate genetic circuit for each.

Remote sensing does part of this already, and the part it cannot do is the reason for
the project.

{{< lumamanta/before-after >}}

What the team set out to build instead:

{{< lumamanta/aims >}}

The team's two-minute promotion video tells the same story from the beginning:

{{< lumamanta/video >}}

## Method

As **Technical Lead** I coordinated a 14-member interdisciplinary team spanning wet lab,
dry lab, hardware, and software.

The core of the design is **BiChromaLogic**, a light-controlled genetic circuit built on
CRISPR-based logic gates. It takes **2 light inputs** and converts them into **4 distinct
sensor proteins on demand** — so the device can be reprogrammed for a target by changing
illumination rather than by rebuilding the biology.

Tools and techniques: CRISPR-i/a, optogenetics, confocal microscopy, Python, R, GROMACS,
AlphaFold3.

### Genetic circuit

{{< figure src="images/projects/igem-lumamanta/07-optogenetic-logic-circuit.png"
  caption="Optogenetic logic circuit design." >}}

### Wet lab

{{< figure src="images/projects/igem-lumamanta/01-wetlab-design.png"
  caption="Wet lab design." >}}

### Modelling

{{< figure src="images/projects/igem-lumamanta/02-model-design.png"
  caption="Model design." >}}

{{< figure src="images/projects/igem-lumamanta/03-molecular-design-kinetics.png"
  caption="Molecular design and kinetic modelling." >}}

{{< figure src="images/projects/igem-lumamanta/05-strand-replacement-simulation.png"
  caption="Dispersion and device-level simulation of the strand-replacing reaction." >}}

{{< figure src="images/projects/igem-lumamanta/06-environment-system-behavior.png"
  caption="Environment and system behaviour." >}}

### Detection module

{{< figure src="images/projects/igem-lumamanta/08-dna-immobilization.png"
  caption="DNA immobilisation." >}}

### Hardware

The device is four modules in one housing — algal–bacterial symbiosis, treatment,
light-controlled production and detection — each replaceable on its own.

{{< lumamanta/device >}}

{{< figure src="images/projects/igem-lumamanta/10-hardware-1.png"
  caption="Device hardware." >}}

{{< figure src="images/projects/igem-lumamanta/11-hardware-2.png"
  caption="Device hardware, continued." >}}

## Results

{{< lumamanta/stats >}}
169 | % | activation efficiency across the logic gates
92 | % | repression efficiency across the logic gates
{{< /lumamanta/stats >}}

- **Competition outcome:** Silver Medal at iGEM 2025 as ZJU-China.
- The work also became the basis of an eDNA-based aquatic pathogen detection entry that
  took a Gold Medal at Zhejiang University's 18th "Dandelion" Undergraduate Innovation
  Competition.

{{< figure src="images/projects/igem-lumamanta/04-atf-reprogramming.png"
  caption="Progress on aTF reprogramming." >}}

{{< figure src="images/projects/igem-lumamanta/09-detection-model-result.png"
  caption="Detection model results." >}}
