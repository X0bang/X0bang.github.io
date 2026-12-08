---
title: "NEST: A Programmable Protein Hydrogel for Cartilage Repair"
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

*NEST* was ZJU-China's entry to **iGEM 2026**, the International Genetically Engineered
Machine competition, judged each year at the Grand Jamboree in Paris. It is an injectable
silk-elastin-like protein (SELP) hydrogel that is liquid in the syringe and sets inside the
joint under blue light. A separate peptide ligation interface lets functional modules be
plugged into that scaffold without redesigning it, so one material can be configured for
different injuries rather than reformulated for each.

{{< figure src="images/projects/igem-nest/project-overview.png"
  caption="The route end to end: scaffold and functional peptides expressed separately in *E. coli*, joined through the ligation interface, then injected, aligned and set under blue light in the joint." >}}

The scaffold comes in variants named **2KY-N**, where *N* is how many times the
elastin–adhesion–silk block repeats. More repeats means more crosslinkable tyrosines and a
stiffer gel. How much stiffer is the number the whole design rests on, and it is the
expensive one to find out: each variant costs months of expression and purification before
it can be put under a load cell.

{{< figure src="images/projects/igem-nest/selp-architecture.png"
  caption="One repeat of the scaffold: an elastin domain for extensibility, an RGD adhesion motif, and a silk block that stacks into β-sheets. Tyrosines in the elastin domain are what the blue light crosslinks." >}}

I ran the dry lab, which covered the modelling that had to produce that number ahead of
the bench and the protein design behind the ligation chemistry.

{{< nest/film id="6626b25e-37f5-4fbc-8f49-a9897496b6b0"
  kicker="Project promotion · 2:01"
  name="NEST: A home for cartilage"
  still="images/projects/igem-nest/film-poster.jpg"
  bird="images/projects/igem-nest/bird-fly-a.png"
  stop="121" >}}

## Predicting the modulus of a construct the model was never fitted to

{{< figure src="images/projects/igem-nest/modelling-workflow.png"
  caption="The modelling route, from a single stretched chain to a compressive modulus." >}}

The pipeline starts at the sequence: single chains are sampled with enhanced-sampling
molecular dynamics, coarse-grained, and packed into hydrated multi-chain boxes at the
concentration the wet lab actually gels.

{{< video src="images/projects/igem-nest/famd.mp4"
  poster="images/projects/igem-nest/famd-poster.webp"
  autoplay="true"
  caption="Enhanced sampling on one chain, four replicas side by side. Each starts from the same extended structure and collapses; the warmer replicas explore further, which is the point of running them at several temperatures rather than one." >}}

Crosslinks are then written into the box explicitly. The first networks built this way
showed several characteristic problems: chains clustered locally, the connectivity closed
through the periodic boundary, and some chains were attached to nothing at all. Every build
from then on checked connectivity directly.

{{< figure src="images/projects/igem-nest/crosslinked-networks.png"
  caption="Final crosslinked configurations, three independent runs per system." >}}

{{< figure src="images/projects/igem-nest/network-qc.png"
  caption="Run quality over the sampling window: temperature, concentration, and the distribution of tyrosine crosslink distances." >}}

### The stiffness would not settle

Reading the modulus straight off a deformed MD box did not work. The stiffness drifted with
time and did not converge, and running longer did not help, because the signal was
dominated by the box's own relaxation rather than by any property of the network.

So the measurement changed. Each endpoint was frozen into a static elastic network and
compressed by an infinitesimal strain, with the modulus read off the curvature of the
energy. That calculation contains no dynamics.

### Calibration and held-out validation

The raw moduli did not match the bench, so a single correction was fitted to two measured
constructs. A third construct, **2KY-16**, was kept out of the fit and used for held-out
validation. Running the same pipeline and the same correction on that construct, the **mean
of three independent runs** came within **0.51%** of the value the wet lab went on to
measure.

{{< figure src="images/projects/igem-nest/modulus-calibration-validation.png"
  caption="**a**, the calibration set, diamonds marking the wet-lab measurement. **b**, the held-out test: 2KY-16, predicted against the measurement it was never fitted to." >}}

The correction stayed fixed while the repeat number changed, so the composition dependence
comes from the network model itself.

## Engineering the ligase

SnoopLigase2 forms the isopeptide bond between the two tags, the interface the whole
modular design depends on. It also binds its own product tightly, so the ligase releases
the product slowly and is effectively consumed by the reaction it catalyses.

{{< figure src="images/projects/igem-nest/ligation-interface.png"
  caption="What the interface buys: one tag pair, inserted at a terminus, at both ends, or between domains, and any module carrying the partner tag can be plugged in." >}}

Finishing the ligation and releasing the product are two different problems, so they were
treated separately. First raise the stability of the free enzyme, then weaken the product
interface without affecting catalysis.

Everything was scored across an ensemble of relaxed models, so that the scoring reflects
how the pocket moves. Every mutant was run against a matched control.

**Stability.** Loop positions were screened for proline substitution on backbone dihedrals,
secondary structure, exposure and distance from the active site. Two survived and were
combined, beating their control in every comparison.

{{< figure src="images/projects/igem-nest/ligase-stability-sites.png" width="400px"
  caption="The five loop positions screened for proline substitution, on the parental model." >}}

**Turnover.** A per-residue scan of the core over the product models scored each candidate
on two things at once: how much the product interface weakened, and how much stability was
paid for it. **E827Q** performed best, loosening the product interface at no cost in
stability. The mechanism is visible in the structure, where a salt bridge that holds the
product in place no longer forms once the glutamate becomes a glutamine.

{{< figure src="images/projects/igem-nest/ligase-e827-comparison.png"
  caption="The contact that holds the product, before and after. **a**, the salt bridge in the control. **b**, the same view with E827Q, and the contact is gone." >}}

{{< figure src="images/projects/igem-nest/ligase-zju.png" width="440px"
  caption="SnoopLigase2-ZJU, carrying A771P, E785P and E827Q." >}}

The result is **SnoopLigase2-ZJU**, carrying A771P, E785P and E827Q. At the close of the
competition the wet-lab test of its turnover rate was still running.

## Anisotropy under a magnetic field

{{< nest/anim-figure
  poster="images/projects/igem-nest/magnetic-assembly-poster.webp"
  anim="images/projects/igem-nest/magnetic-assembly.webp"
  ms="4100"
  props="images/projects/igem-nest/prop-flask.png,images/projects/igem-nest/prop-vial.png"
  alt="Scaffold chains carrying magnetic particles, scattered at first and then aligned in parallel under a field"
  caption="The team's schematic of the design. Scaffold chains carrying magnetic particles are disordered at first and align in parallel once the field is applied. The corresponding experimental result is the microscopy on the wiki's Proof of Concept page." >}}

One of the plug-in modules aligns magnetic nanoparticles in the gel before it sets, so that
the set material is anisotropic in the way cartilage is. Once those particles are in, the
moduli that matter are averages over a millimetre-scale sample, and the field is not
uniform at that scale.

That part was therefore lifted to a poroelastic continuum model, which takes the outputs of
the molecular dynamics and coarse-grains them upward to the scale at which a sample is
actually measured.

{{< figure src="images/projects/igem-nest/magnetic-local-modulus.png" width="480px"
  caption="Local axial Young's modulus through the sample, from the continuum model." >}}

## Outcome

{{< nest/stats >}}
0.51 | % | error on 2KY-16, the construct held out of the calibration
53.05 | kPa | mean predicted modulus, against 53.32 kPa measured
20 | | models behind every mutation scored
{{< /nest/stats >}}

ZJU-China took a **Gold Medal** at the iGEM 2026 Grand Jamboree in Paris, and NEST was
nominated for **Best Biomanufacturing Project** and **Best Entrepreneurship**.

Everything above is the modelling half. The sheet below is the whole project, the team's
work included, with the route from plasmid to injected gel across the top and, under it,
the measurements the models were trying to get ahead of.

{{< nest/showcase src="images/projects/igem-nest/project-showcase.png"
  alt="A one-sheet summary of NEST: a five-step technical route of program, produce, ligate, photocure and deliver, above eight panels of wet-lab results."
  caption="NEST on one sheet. **Top**, the route: the scaffold and the functional peptides encoded and expressed separately in *E. coli*, joined through the ligation interface, then injected, aligned in a magnetic field and set under blue light. **Bottom**, what the bench measured: gelation, network morphology, the stiffness that rises with repeat number, cartilage gene expression, and the four plug-in modules. Figure numbers are the wiki's Proof of Concept page. Open it full size for the axes." >}}

The bird that has been reading over your shoulder is the team's, from the
[NEST wiki](https://2026.igem.wiki/zju-china/), as is the nest it has just
landed in, a bone end with the cartilage surface for a cup. CC BY 4.0.
