# Figures drawn by script

Diagrams that are generated rather than exported from somewhere else. Every
output is committed, so the site builds without Python; run a script only when
the thing it draws has changed.

Photographs, structure renders and plots do not belong here. They are exported
from the tools that made them and committed straight into
`assets/images/projects/`.

## denovo-pipeline.py

The de novo design pipeline on the CrtW project page.

```sh
python3 figures/denovo-pipeline.py
```

Writes `assets/images/projects/crtw-enzyme/denovo-pipeline.svg` and its Chinese
twin `denovo-pipeline.zh.svg`. The two differ only in their labels, which is the
reason for the script: the geometry is computed once and both languages come out
of it, so the pair cannot drift apart.

The drawing follows the thesis technical route figure rather than this site's own
flat style, because the two sit a few paragraphs apart on the same page. Stage
bands carry a title bar naming what the stage delivers, step boxes are white over
the band colour with their parameters set small underneath, a red dashed box
groups the three predictors around the caveat they share, and the branch that
does not go on is drawn in brown. Sizes are in millimetres, as in the thesis
figure, so the two can be compared at a glance.

Text is laid out from estimated glyph widths, one em for a CJK character and
about half that for a Latin one. That is accurate enough for labels this short,
but a label much longer than the ones here can overrun its box. Render it and
look before committing:

```sh
rsvg-convert -w 1100 assets/images/projects/crtw-enzyme/denovo-pipeline.zh.svg -o /tmp/check.png
```
