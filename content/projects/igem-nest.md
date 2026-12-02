---
title: "NEST — A Programmable Protein Hydrogel for Cartilage Repair"
date: 2025-10-01
year: "2026"
weight: 4
selected: true
venue: "iGEM 2026"
venueLogo: "images/logos/igem.svg"
status: "Gold Medal"
# Animated thumb, so it lives in static/ (the asset pipeline would flatten it);
# `-hero`/`-hero-poster` siblings are picked up for the banner at the top.
thumbPoster: "images/projects/igem-nest/nest-return-poster.webp"
thumb: "images/projects/igem-nest/nest-return.webp"
# The wiki's guide bird leans in from the card on the index, and reads the
# page itself: {{< nest/guide-bird >}} hands these frames to nest.js, which perches
# it beside whichever section you are on.
mascotPeek: "images/projects/igem-nest/bird-perch.png"
guideBird:
  fly1: "images/projects/igem-nest/bird-fly-a.png"
  fly2: "images/projects/igem-nest/bird-fly-b.png"
  perch: "images/projects/igem-nest/bird-perch.png"
  nest: "images/projects/igem-nest/mascot-nest.png"
  top: "images/projects/igem-nest/bird-top.png"
guideBirdCredit: "Guide bird and nest from the ZJU-China 2026 wiki, CC BY 4.0."
# The page loads css/nest.css and js/nest.js for the bird and the film.
pageAssets: nest
authors: "Advisor in Dry&Wet Lab, ZJU-China"
tags: ["igem", "molecular dynamics", "protein engineering", "synthetic biology"]
links:
  - name: "Wiki"
    url: "https://2026.igem.wiki/zju-china/"
  - name: "Team"
    url: "https://teams.igem.org/6102"
  - name: "Code"
    url: "https://gitlab.igem.org/2026/zju-china"
summary: "A coarse-grained model of an injectable protein hydrogel that predicted a held-out construct's stiffness to within 0.51% of the measured value, plus a PyRosetta ensemble design for the ligase that plugs functional modules into it."
draft: false
---

{{< nest/guide-bird >}}

## Background

Cartilage has no blood supply and few cells to rebuild it, so a defect that reaches the
bone tends to fill with repair tissue that is mechanically wrong for the joint it sits in.
The materials offered as a replacement face a standing conflict: stiff enough to carry load
usually means too stiff to push through a needle.

*NEST* was ZJU-China's entry to **iGEM 2026** — the International Genetically Engineered
Machine competition, judged each year at the Grand Jamboree in Paris. It is an injectable
silk-elastin-like protein (SELP) hydrogel that is liquid in the syringe and sets inside the
joint under blue light, through Ru/SPS photochemistry that bonds tyrosine to tyrosine. A
separate SnoopTag2–DogTag peptide interface lets functional modules be plugged into that
scaffold without redesigning it, so one material can be configured for different injuries
rather than reformulated for each.

{{< figure src="images/projects/igem-nest/project-overview.png"
  caption="The route end to end: scaffold and functional peptides expressed separately in *E. coli*, joined through the ligation interface, then injected, aligned and set under blue light in the joint." >}}

The scaffold comes in variants named **2KY-N**, where *N* is how many times the
elastin–adhesion–silk block repeats. More repeats means more crosslinkable tyrosines and a
stiffer gel. How much stiffer is the number the whole design rests on, and it is the
expensive one to find out: each variant costs months of expression and purification before
it can be put under a load cell.

{{< figure src="images/projects/igem-nest/selp-architecture.png"
  caption="One repeat of the scaffold: an elastin domain for extensibility, an RGD adhesion motif, and a silk block that stacks into β-sheets. Tyrosines in the elastin domain are what the blue light crosslinks." >}}

I ran the dry lab — the modelling that had to produce that number ahead of the bench, and
the protein design behind the ligation chemistry.

{{< nest/film id="6626b25e-37f5-4fbc-8f49-a9897496b6b0"
  kicker="Project promotion · 2:01"
  name="NEST — A home for cartilage"
  still="images/projects/igem-nest/film-poster.jpg"
  bird="images/projects/igem-nest/bird-fly-a.png"
  stop="121" >}}

## Predicting the modulus of a construct the model was never fitted to

{{< figure src="images/projects/igem-nest/modelling-workflow.png"
  caption="The modelling route, from a single stretched chain to a compressive modulus." >}}

The pipeline starts at the sequence. Extended single chains were built in ChimeraX and
sampled in NAMD with CHARMM36m and implicit solvent, using TIGER2 enhanced sampling across
four replicas spanning 280–400 K at 100 ns each. Representative conformations were taken by
clustering the end of the 280 K trajectory on Cα RMSD at a 6 Å cutoff, then coarse-grained
to Martini 3 with martinize2 — 579 beads per chain for 2KY-5 and 964 for 2KY-10 — and
packed into hydrated multi-chain boxes at roughly 100 mg/mL, the concentration the wet lab
actually gels.

{{< video src="images/projects/igem-nest/famd.mp4"
  poster="images/projects/igem-nest/famd-poster.webp"
  autoplay="true"
  caption="100 ns of enhanced sampling on one 2KY-5 chain, the four replicas side by side. Each starts from the same extended structure and collapses; the warmer replicas explore further, which is the point of running them at four temperatures rather than one." >}}

Crosslinks were then written in explicitly, as harmonic bonds between tyrosine beads
(*r*₀ = 0.35 nm, *k* = 4000 kJ mol⁻¹ nm⁻²), with candidate pairs drawn together beforehand by
a flat-bottom potential. The first networks that came out of this were wrong in an
instructive way: chains clustered locally, the connectivity wrapped through the periodic
boundary, and some chains ended up attached to nothing. Counting crosslinks would not have
caught any of it. Connections between different chain clusters were prioritised from then
on, and the connectivity re-checked each time.

{{< figure src="images/projects/igem-nest/crosslinked-networks.png"
  caption="Final crosslinked configurations at 4 ns, three independent runs per system. The permanent-link count is printed on each panel." >}}

{{< figure src="images/projects/igem-nest/network-qc.png"
  caption="Run quality over the 2–4 ns sampling window: temperature, concentration, and the distribution of tyrosine crosslink distances. Mean concentrations held between 100.017 and 100.066 mg/mL." >}}

### The stiffness would not settle

Reading the modulus straight off a deformed MD box did not work. The stiffness drifted with
time and did not converge, and running longer did not fix it — the signal was being
swamped by the box's own relaxation rather than by anything about the network.

So the measurement changed. Each MD endpoint was frozen into a static elastic network:
permanent crosslinks kept, plus effective springs for interchain bead pairs within 0.6 nm,
which stand in for the noncovalent contacts holding the gel together between crosslinks.
That network was then compressed by an infinitesimal axial strain, with chains free to
translate and rotate and the other five strain components free to relax, and the tangent
modulus read off the curvature of the energy — computed directly by SVD and a Schur
complement, with no dynamics left to drift.

### Calibration, and what was held back

The raw moduli did not match the bench. A single affine correction — one shared scaling
factor and one offset, *E* = 1.895 *E*₀ + 19.793 kPa — was fitted to the measured values of
2KY-5 and 2KY-10, and brought both within 5%.

That is a fit, not a prediction, which is why 2KY-16 was kept out of it. Applying the same
pipeline and the same two calibration constants to a construct that had contributed nothing
to them gave 52.41, 51.03 and 55.71 kPa across three runs, a mean of **53.05 kPa**, against
a measured **53.32 kPa** — a **0.51% error**.

{{< figure src="images/projects/igem-nest/modulus-calibration-validation.png"
  caption="**a**, the calibration set — corrected moduli for three runs of each system, diamonds marking the wet-lab measurement. **b**, the held-out test: 2KY-16, predicted against the measurement it was never fitted to (dashed)." >}}

Worth saying plainly what that does and does not show. The three runs spread from 51 to
56 kPa, so the agreement belongs to the mean and not to any single replicate, and three
significant figures of it is partly luck. It is one property, one chemistry, one held-out
construct, behind a two-parameter correction whose physical meaning is unclear. What it does
support is the part that was in question: the correction stayed fixed while the repeat
number changed, so the composition dependence is coming from the coarse-grained crosslink
network rather than from the calibration.

## Engineering the ligase

SnoopLigase2 forms the isopeptide bond between SnoopTag2 and DogTag — the interface the
whole modular design depends on. It also binds its own product tightly, so the ligase is
slow to let go and is effectively consumed by the reaction it catalyses.

{{< figure src="images/projects/igem-nest/ligation-interface.png"
  caption="What the interface buys: one tag pair, inserted at a terminus, at both ends, or between domains, and any module carrying the partner tag can be plugged in." >}}

Finishing the reaction and releasing the product are two different problems, and they were
treated separately: hold the free enzyme together, then weaken the product interface
without touching catalysis.

One crystal structure answers this badly, because a single conformation says nothing about
how a pocket moves. Everything was therefore scored across a **20-model PyRosetta FastRelax
ensemble** built from a 104-residue core on the RrgA template, with every mutant run against
a matched control.

**Stability.** Five loop positions were chosen for proline substitution on backbone
dihedrals, secondary structure, exposure, and distance from the active site. A771P and E785P
survived and were combined: across three starting conformations and 30 comparison quartets,
the double mutant beat its control **every time**, with a median gain of about 9.24 REU, and
adding E785P to A771P helped in 25 of the 30. A product-state model carrying the K742–N854
isopeptide bond was then built as a check on that result, scoring whether the linkage and
the geometry around E803 survived the stabilising mutations before anything moved on.

{{< figure src="images/projects/igem-nest/ligase-stability-sites.png" width="400px"
  caption="The five loop positions screened for proline substitution, on the parental model." >}}

**Turnover.** A per-residue scan of the core across 20 product models gave six interface
positions and twelve substitutions, each scored on two numbers at once: how much the
product interface weakened, and how much stability was paid for it. **E827Q** came out
ahead — it loosened the product interface by a median of 1.386 REU and cost nothing to do
it, scoring 0.138 REU *better* than its control in the unbound state. The mechanism is
visible in the structure: the salt bridge to K734 is 2.80 Å in the control,
and 5.87 Å once the glutamate becomes a glutamine.

{{< figure src="images/projects/igem-nest/ligase-e827-comparison.png"
  caption="The contact that holds the product, before and after. **a**, K734 NZ to E827 OE2, 2.80 Å. **b**, the same view with E827Q — 5.87 Å, and the salt bridge is gone." >}}

{{< figure src="images/projects/igem-nest/ligase-zju.png" width="440px"
  caption="SnoopLigase2-ZJU, carrying A771P, E785P and E827Q." >}}

The result is **SnoopLigase2-ZJU**, carrying A771P, E785P and E827Q. It is a computational
design: at the close of the competition the wet-lab test of whether it actually turns over
faster was still running, so what the ensemble supports is a ranked set of candidates worth
that test, not a measured improvement.

## Anisotropy under a magnetic field

{{< nest/anim-figure
  poster="images/projects/igem-nest/magnetic-assembly-poster.webp"
  anim="images/projects/igem-nest/magnetic-assembly.webp"
  ms="4100"
  props="images/projects/igem-nest/prop-flask.png,images/projects/igem-nest/prop-vial.png"
  alt="Scaffold chains carrying magnetic particles, scattered at first and then aligned in parallel under a field"
  caption="The idea, as the team drew it: scaffold chains carrying magnetic particles, scattered at first, drawn into register once the field is on. It runs once as you reach it. A schematic, not a recording — the experimental version is the microscopy in the wiki's proof of concept." >}}

One of the plug-in modules aligns magnetic nanoparticles in the gel before it sets, so that
the set material is anisotropic in the way cartilage is. Once those particles are in, a
protein network in water is no longer the right description, and the molecular models are
the wrong size of object anyway — the moduli that matter are averages over a millimetre-scale
sample, under a field that is not uniform across it.

That part was lifted to a four-phase poroelastic continuum: aligned fibres, bound and free
Fe₃O₄, network and pore water, with Langevin magnetisation and pore pressure. It does not
replace the MD; it takes its outputs — chain conformations, crosslink endpoints, local
moduli — and coarse-grains them upward to the scale a sample is actually measured at.

{{< figure src="images/projects/igem-nest/magnetic-local-modulus.png" width="480px"
  caption="Local axial Young's modulus through the sample, from the four-phase model." >}}

## Outcome

{{< nest/stats >}}
0.51 | % | error on 2KY-16, the construct held out of the calibration
53.05 | kPa | mean predicted modulus, against 53.32 kPa measured
20 | | PyRosetta models behind every mutation scored
{{< /nest/stats >}}

ZJU-China took a **Gold Medal** at the iGEM 2026 Grand Jamboree in Paris, and NEST was
nominated for **Best Biomanufacturing Project** and **Best Entrepreneurship**.

Everything above is the modelling half. The sheet below is the whole project, the team's
work included — the route from plasmid to injected gel across the top, and under it the
measurements the models were trying to get ahead of.

{{< nest/showcase src="images/projects/igem-nest/project-showcase.png"
  alt="A one-sheet summary of NEST: a five-step technical route — program, produce, ligate, photocure, deliver — above eight panels of wet-lab results."
  caption="NEST on one sheet. **Top**, the route: the scaffold and the functional peptides encoded and expressed separately in *E. coli*, joined through the SnoopTag2–DogTag interface, then injected, aligned in a magnetic field and set by Ru/SPS under 450 nm light. **Bottom**, what the bench measured — gelation, network morphology, the stiffness that rises with repeat number, cartilage gene expression, and the four plug-in modules. Figure numbers are the wiki's Proof of Concept page. Open it full size for the axes." >}}

The bird that has been reading over your shoulder is the team's, from the
[NEST wiki](https://2026.igem.wiki/zju-china/), as is the nest it has just
landed in — a bone end, with the cartilage surface for a cup. CC BY 4.0.
