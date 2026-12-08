---
title: "molsysforge: A Scriptable Client for Membrane-System Construction"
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
batches. A set of design variants is a dozen systems, each built by repeating the same
wizard, and each repetition can quietly diverge. A build that fails midway has to be
restarted from the first page, and the provenance of the final system is not recorded
anywhere.

## Design

`molsysforge` runs the full path from a protein and ligand file, or a YAML configuration,
to a validated simulation system. It uses CHARMM-GUI's REST API and drives the web
interface only for the steps the API does not expose.

{{< figure src="images/projects/molsysforge/workflow.png"
  alt="The molsysforge pipeline: protein and ligand, local preflight, CHARMM-GUI, download, acceptance, ready to simulate"
  caption="From protein and ligand files to a system ready to simulate. Only the CHARMM-GUI step runs remotely; everything either side of it runs locally." >}}

Inputs are **checked locally before anything is submitted**, chemistry is not inferred, and
input that is not well defined is rejected with a reason. Prepared inputs, parameters and
archives are **sealed with hashes**, so every task directory records what was requested and
what came back. A run interrupted by a network failure or an expired session **resumes from
the last confirmed step**, and a request whose outcome is unknown is reconciled against
actual state by read-only queries. Every returned system is **checked against its own
input** before it is accepted.

Batches and parameter sweeps therefore run unattended.

## Benchmark

To test equivalence with the established workflow, I rebuilt a set of membrane
protein–ligand systems with the CLI and compared them against systems assembled manually
through the web interface from the same coordinates and ligand file. The tolerances were
registered before submission, and the full protocol and data are in the
[repository](https://github.com/X0bang/molsysforge/tree/main/benchmark).

{{< figure src="images/projects/molsysforge/benchmark.png"
  alt="Benchmark figure comparing CLI and web-assembled membrane systems"
  caption="CLI and web assembly of identical input (blue, CLI; orange, web). **a**, Assembly routes. **b**, **c**, Superposed systems at the same view and scale. **d**, Spread of repeated wild-type builds against tolerance. **e**, Placement and membrane-environment metrics for each registered pair. **f**, System size. **g**, **h**, Ligand geometry against the input structure." >}}

Protein identity, placement and membrane environment agree with the manual route within the
registered tolerances, and the ligand reproduces the input bond graph and stereochemistry
in every system. Repeated builds from different accounts give identical lipid counts and
box dimensions. The one systematic difference is system size, and it follows from the API
taking a lateral margin where the web form takes lipid counts.

{{< figure src="images/projects/molsysforge/recovery-timeline.png"
  caption="Timeline of the benchmark builds. The runs included network failures, an operator interruption and resume attempts under a non-matching account. Every interrupted task resumed to completion, and no request was submitted twice." >}}

## Origin

The tool began as a [Dify](https://dify.ai/) workflow while I was preparing systems for the
[CrtW redesign](/projects/crtw-enzyme/). That version tied the process to one platform and
one interface, so I rewrote it as a standalone command-line program that a shell script, or
an agent, can drive directly.

It is now how I build every membrane system I simulate, including those in the
[trimeric TMD work](/projects/procar3-trimer/).

Tools: Python 3.10+, RDKit, Meeko, gemmi, YAML, GROMACS, GitHub Actions CI.
