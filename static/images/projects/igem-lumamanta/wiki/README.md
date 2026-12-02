The ZJU-China 2025 wiki's landing-page art, as published at
https://2025.igem.wiki/zju-china/ (static.igem.wiki/teams/5869/home/new/),
CC BY 4.0. Renamed for what each file is on the LumaManta project page;
the shortcodes under layouts/_shortcodes/lumamanta/ are what use them.

  map-0 … map-3        the world map and its three river data layers (dive)
  title                the LUMAMANTA wordmark (dive)
  manta-hero           the manta that swims down through the dive
  aim-1 … aim-3        the three slides pinned under the dive
  satellite-*          the before/after pair, swapped on hover
  module-*.webp        each module, transparent; -anim is its loop, fetched on
                       hover and laid over the bays of ../detection-hero.webp

Kept in static/ rather than assets/: the module loops are animated WebP and
the pipeline would flatten them, and the SVGs need no processing.
