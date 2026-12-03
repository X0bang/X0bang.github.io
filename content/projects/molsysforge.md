---
title: "molsysforge — A Scriptable Client for Membrane-System Construction"
date: 2026-10-01
aliases: ["/projects/charmm-gui-cli/"]
year: "2026"
weight: 2
selected: true
venue: "Open source"
status: "Ongoing"
thumbPoster: "images/projects/molsysforge/poster.jpg"
thumb: "images/projects/molsysforge/assembly.mp4"
tags: ["molecular dynamics", "tooling", "open source"]
links:
  - name: "Code"
    url: "https://github.com/X0bang/molsysforge"
  - name: "Benchmark"
    url: "https://github.com/X0bang/molsysforge/tree/main/benchmark"
summary: "A command-line client for CHARMM-GUI membrane building: verified inputs, resumable batch runs without duplicate submission, and acceptance checks on every system. Benchmarked against manual web assembly at 0.10–0.14 Å Cα RMSD."
draft: false
---

## Motivation

Every membrane simulation starts with the same step: a protein, often with a bound ligand,
has to be embedded in a lipid bilayer, solvated, neutralised and parameterised. CHARMM-GUI
is the standard tool for this, and its membrane builder runs in a browser.

Interactive assembly works for a single system. It does not scale to building them in
batches. A set of design variants, or a single parameter sweep, is a dozen systems, each one
built by repeating the same wizard, and each repetition can quietly diverge in a terminal
patch or a protonation state. A build that fails midway has
to be restarted from the first page, and the provenance of the final system is not recorded
anywhere.

## Design

`molsysforge` runs the full path from a protein and ligand file, or a YAML
configuration, to a validated simulation system: local preflight, upload, parameterisation,
membrane assembly, download and acceptance. It uses CHARMM-GUI's REST API and drives the
web interface only for the steps the API does not expose.

{{< figure src="images/projects/molsysforge/workflow.png"
  alt="The molsysforge pipeline: protein and ligand, local preflight, CHARMM-GUI, download, acceptance, ready to simulate"
  caption="From protein and ligand files to a system ready to simulate. Only the CHARMM-GUI step runs remotely; everything either side of it runs locally." >}}

**Preflight.** Inputs are checked locally before anything is submitted. This covers
alternate locations, selenomethionine, terminal patches, histidine states and chain breaks,
as well as the ligand bond graph and stereochemistry from SDF, mol2 or PDBQT (via RDKit and
Meeko). Chemistry is never inferred: bonds are not guessed from distances, and ambiguous
input is rejected with a reason.

**Provenance.** Prepared inputs, parameters and archives are sealed with hashes. Every
task directory records what was requested, what was applied and what came back from the
server.

**Recovery without resubmission.** The intent of each submission is recorded before it is
sent. A run interrupted by a network failure, an expired session or an operator stop resumes
from the last confirmed step. A request whose outcome is unknown is reconciled by
read-only queries and is never resent automatically.

**Acceptance.** Every returned system is checked against its input: composition, box,
ions, charge, normal termination of each CHARMM step, the ligand bond graph and pose, and
GROMACS `grompp`.

**Scale.** Batches and parameter sweeps run unattended with throttled submission. Several
CHARMM-GUI accounts can be registered, which suits shared HPC installations; each task stays
bound to the account that started it.

## Benchmark

To test equivalence with the established workflow, I rebuilt a set of membrane
protein–ligand systems with the CLI: one wild type and three variants, in a POPE:POPG (7:3)
bilayer. The comparison set consists of systems assembled manually through the web
interface from the same coordinates and ligand file. The tolerances were registered before
submission, and the full protocol and data are in the
[repository](https://github.com/X0bang/molsysforge/tree/main/benchmark).

{{< figure src="images/projects/molsysforge/benchmark.png"
  alt="Benchmark figure comparing CLI and web-assembled membrane systems"
  caption="CLI and web assembly of identical input (blue, CLI; orange, web). **a**, Assembly routes. **b**, **c**, Superposed systems at the same view and scale. **d**, Spread of five wild-type builds from two accounts, relative to tolerance. **e**, Placement and membrane-environment metrics for seven registered pairs, as (CLI − web) / tolerance. **f**, Bland–Altman plots of system size. **g**, **h**, Ligand RMSD to the input structure." >}}

- **Equivalence:** across seven registered pairs, protein identity, placement and
  membrane environment agree within tolerance. Cα RMSD is 0.10–0.14 Å and tilt differs by at
  most 0.07°.
- **System size:** size follows the membrane input mode. The API takes a lateral margin
  rather than lipid counts, so the CLI systems are 3–17% larger at the same packing density.
- **Ligand fidelity:** in all eight CLI systems, the ligand reproduces the input bond graph
  and all 11 double-bond configurations, with a pose RMSD of 0.12–0.43 Å.
- **Reproducibility:** five builds from two accounts give identical lipid counts and box
  dimensions. Water counts vary by 0.07%.

{{< figure src="images/projects/molsysforge/recovery-timeline.png"
  caption="Timeline of the eight benchmark builds. The runs included network failures, an operator interruption and resume attempts under a non-matching account. Every interrupted task resumed to completion, and the 16 remote job IDs are unique: no request was submitted twice." >}}

## Origin

The tool began as a [Dify](https://dify.ai/) workflow while I was preparing systems for the
[CrtW redesign](/projects/crtw-enzyme/). That version tied the process to one platform and
one interface, so I rewrote it as a standalone command-line program that a shell script, or
an agent, can drive directly.

It is now how I build every membrane system I simulate, including those in the
[trimeric TMD work](/projects/procar3-trimer/).

Tools: Python 3.10+, RDKit, Meeko, gemmi, YAML, GROMACS, GitHub Actions CI.
