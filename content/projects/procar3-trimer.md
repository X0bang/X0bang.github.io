---
title: "Trimeric Redesign of a CAR-T Costimulatory Transmembrane Domain"
date: 2026-06-01
year: "2026"
weight: 3
selected: true
venue: "UniMelb, WEHI"
venueLogo: "images/logos/unimelb.png, images/logos/wehi.png"
status: "Ongoing"
thumbPoster: "images/projects/procar3-trimer/poster.jpg"
thumb: "images/projects/procar3-trimer/trimer.mp4"
authors: "Supervised by Dr. Emma Petley · PIs: [Prof. Matt Call](https://www.wehi.edu.au/researcher/matt-call/) & [A/Prof. Melissa Call](https://www.wehi.edu.au/researcher/melissa-call/)"
tags: ["protein engineering", "structural biology", "molecular dynamics"]
links:
  - name: "Program"
    url: "https://www.wehi.edu.au/education/undergraduate/inspire/"
summary: "Redesigning a CAR-T costimulatory transmembrane domain back into its native trimeric form, screened across 120 µs+ of all-atom and coarse-grained MD with free-energy calculations, and validated by flow cytometry and degranulation assays."
draft: false
---

## Background

Chimeric antigen receptor (CAR) T cells rely on costimulatory domains to sustain activation,
and 4-1BB is among the most widely used. In its native context the receptor assembles as a
trimer, but conventional CAR constructs place its transmembrane domain (TMD) in an
architecture that does not preserve that geometry.

Building on the host lab's **proCAR3** design hypothesis, this project asks a direct
question: if the 4-1BBζ TMD is redesigned back into its natural trimeric form, does T cell
activation improve?

## Method

The work runs on two tracks.

**Dry lab, computational screening.** Four candidate designs were examined along four
complementary routes. Whether the trimer assembles and whether the protein inserts into the
membrane are two separate questions, each answered by its own method.

{{< figure src="images/projects/procar3-trimer/strategy-overview.png"
  caption="Four routes from one question, assembly on one side and insertion on the other." >}}

Each variant is built as a full membrane system of trimer, bilayer, water and ions, then
equilibrated in stages before production.

{{< figure src="images/projects/procar3-trimer/system-setup.png"
  caption="The four candidate designs, each embedded in an explicit lipid bilayer with water and counter-ions." >}}

{{< figure src="images/projects/procar3-trimer/umbrella-strategy.png"
  caption="For the free energy of assembly, one chain is pulled away from the other two in the plane of the membrane and the path is sampled window by window." >}}

{{< figure src="images/projects/procar3-trimer/cg-method.png"
  caption="The complementary experiment, coarse-grained: three separated helices, free to diffuse in the bilayer until they meet, or do not." >}}

**Wet lab, functional validation.** Working with the team, I helped optimise the TMD
variants, then ran flow cytometry and degranulation assays against tumour cell lines,
confirming surface expression before measuring function.

Techniques: flow cytometry, degranulation assay, HEK293T culture, GROMACS, ΔG prediction,
Rosetta, ESM2.

## Results

The designed trimers hold up in simulation. All four all-atom trajectories converge and
stay converged, and the inter-chain interfaces remain in contact throughout each run.

{{< figure src="images/projects/procar3-trimer/md-convergence.png"
  caption="Backbone RMSD, radius of gyration, helix crossing angle and buried interface area across the four designs." >}}

{{< figure src="images/projects/procar3-trimer/contact-occupancy.png"
  caption="Contact between neighbouring chains, early in each run against late, with the per-chain symmetry of each interface." >}}

Taken with the wet-lab result, that the redesigned receptor reaches the cell surface and
activates T cells in the degranulation assay, the trimeric TMD both assembles and arrives
at the surface in working form.

The project is ongoing. The current focus is a functional comparison against the
conventional 4-1BBζ architecture, and the free-energy work is still being refined.

_Fully funded through the InSPIRE Program at the Walter and Eliza Hall Institute, the
Department of Medical Biology of the University of Melbourne._
