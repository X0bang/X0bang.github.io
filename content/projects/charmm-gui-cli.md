---
title: "charmm-gui-cli — A Scriptable Client for Membrane-System Construction"
date: 2026-10-01
year: "2026"
weight: 2
selected: true
venue: "Open source"
status: "Ongoing"
# A still goes in assets/images/projects/charmm-gui-cli/ and `thumb` names it;
# a clip goes in static/ under the same path and wants a `thumbPoster` still.
# thumbPoster: "images/projects/charmm-gui-cli/poster.jpg"
# thumb: "images/projects/charmm-gui-cli/<file>.png"
tags: ["molecular dynamics", "tooling", "open source"]
links:
  - name: "Code"
    url: "https://github.com/X0bang/charmm-gui-cli"
summary: "CHARMM-GUI's membrane builder only runs in a browser. This drives it from a script instead, so batches and parameter sweeps run unattended and a job that dies resumes where it stopped."
draft: false
---

## The problem

Every membrane simulation I run starts the same way: a protein and a lipid bilayer have to
be assembled into a solvated, ionised, equilibrated system. CHARMM-GUI does this well, and
it only does it in a browser.

That is fine for one system. It is not fine for the way the work actually goes. Screening
four transmembrane designs means four systems; a lipid-composition sweep means a dozen;
and each one is the same twenty minutes of clicking through the same wizard, with the same
chances to misremember which terminal patch was used on the third one. Worse, a run that
fails halfway — and they do fail halfway — has to be started again from the first page.

None of that is recorded anywhere. The provenance of a system built by hand lives in
whoever built it.

## What it does

`charmm-gui-cli` takes a protein and a ligand through the whole path — preflight, build,
download, verification — from a YAML file.

**Preflight** handles what otherwise breaks the build three pages in: alternate location
indicators, selenomethionine to methionine, terminal patches, ligand parameterisation
through RDKit and Meeko.

**Build and download** drive the builder itself. Batches and parameter sweeps run
unattended, and a job that dies partway **resumes instead of starting over** — the single
feature that changes how the tool feels to use.

**Verification** checks the system that comes back rather than trusting it: composition,
box, ion count.

Because the input is a file, the system is reproducible and the record of how it was built
is the file itself.

## How it came about

It started as a [Dify](https://dify.ai/) workflow while I was setting up systems for the
[CrtW redesign](/projects/crtw-enzyme/). That worked, but it tied the thing to one
platform and one UI. I rewrote it as a plain command-line tool so a shell script — or an
agent — can drive it directly, with no service in between.

It is now how I set up every membrane system I run, including the
[trimeric TMD work](/projects/procar3-trimer/).

Tools: Python 3.10+, RDKit, Meeko, YAML, GROMACS, GitHub Actions CI.
