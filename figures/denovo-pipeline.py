#!/usr/bin/env python3
"""Draw the de novo design pipeline on the CrtW project page.

The two SVGs it writes are committed, so the site builds without Python. Run it
only when the pipeline itself changes, and commit both languages together.

Grammar copied from that file: mm canvas, serif type, stage bands carrying a
title chip on their top edge, white step boxes with a soft drop shadow, a red
dashed box grouping boxes that share a caveat, and small solid arrowheads.
"""
import pathlib

W, H = 220.0, 164.0

INK      = "#1E2630"   # step titles
SUB      = "#4A5563"   # parameter lines
LINE     = "#2E3A48"   # connectors and arrowheads
BOXSTROK = "#8C939C"
CHIPSTRK = "#1F4E79"
RED      = "#C0392B"   # dashed grouping and its label
BROWN    = "#B4502F"   # the branch that does not go on

BANDS = [("#EDF3FA", "#CFDFEF"), ("#EEF5E9", "#DBEBD0"), ("#FDF2E7", "#F7DCC3")]

SERIF = ("'Times New Roman','Liberation Serif','Nimbus Roman','TeX Gyre Termes',"
         "SimSun,'Songti SC','Source Han Serif SC','Noto Serif CJK SC',serif")

SHADOW = (
 '<filter id="{i}" x="-60%" y="-70%" width="220%" height="280%" '
 'color-interpolation-filters="sRGB">'
 '<feMorphology in="SourceAlpha" operator="erode" radius="0.04" result="e0"/>'
 '<feGaussianBlur in="e0" stdDeviation="0.45" result="b0"/>'
 '<feOffset in="b0" dy="0.38" result="o0"/>'
 '<feFlood flood-color="#243040" flood-opacity="0.56" result="f0"/>'
 '<feComposite in="f0" in2="o0" operator="in" result="L0"/>'
 '<feMorphology in="SourceAlpha" operator="erode" radius="0.08" result="e1"/>'
 '<feGaussianBlur in="e1" stdDeviation="1.9" result="b1"/>'
 '<feOffset in="b1" dy="1.25" result="o1"/>'
 '<feFlood flood-color="#243040" flood-opacity="0.40" result="f1"/>'
 '<feComposite in="f1" in2="o1" operator="in" result="L1"/>'
 '<feMerge><feMergeNode in="L1"/><feMergeNode in="L0"/>'
 '<feMergeNode in="SourceGraphic"/></feMerge></filter>')


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


class Fig:
    def __init__(self):
        self.o = []

    def rect(self, x, y, w, h, fill, stroke, sw, rx=0, filt=None, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        f = f' filter="url(#{filt})"' if filt else ""
        self.o.append(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}"'
                      f' rx="{rx}" fill="{fill}" stroke="{stroke}"'
                      f' stroke-width="{sw}"{d}{f}/>')

    def text(self, x, y, s, size, fill, anchor="middle", bold=False):
        b = ' font-weight="bold"' if bold else ""
        self.o.append(f'<text x="{x:.2f}" y="{y:.2f}" font-size="{size}" fill="{fill}"'
                      f' text-anchor="{anchor}"{b}>{esc(s)}</text>')

    def line(self, pts, colour=LINE, sw=0.45, dash=None):
        d = "M" + " L".join(f"{x:.2f},{y:.2f}" for x, y in pts)
        da = f' stroke-dasharray="{dash}"' if dash else ""
        self.o.append(f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="{sw}"'
                      f' stroke-linecap="butt" stroke-linejoin="miter"{da}/>')

    def head(self, x, y, direction, colour=LINE):
        """Solid triangle, 2.3 mm long and 2.1 mm across, as in the thesis figure."""
        L, w = 2.3, 1.05
        p = {"down":  [(x, y), (x - w, y - L), (x + w, y - L)],
             "up":    [(x, y), (x - w, y + L), (x + w, y + L)],
             "right": [(x, y), (x - L, y - w), (x - L, y + w)],
             "left":  [(x, y), (x + L, y - w), (x + L, y + w)]}[direction]
        self.o.append('<polygon points="' +
                      " ".join(f"{a:.2f},{b:.2f}" for a, b in p) + f'" fill="{colour}"/>')

    def arrow(self, pts, direction, colour=LINE):
        self.line(pts, colour)
        self.head(*pts[-1], direction, colour)

    def box(self, x, y, w, h, title, subs, stroke=BOXSTROK, sw=0.26):
        self.rect(x, y, w, h, "#FFFFFF", stroke, sw, rx=2.4, filt="sh")
        cx = x + w / 2
        self.text(cx, y + 6.6, title, 4.4, INK, bold=True)
        for i, s in enumerate(subs):
            self.text(cx, y + 11.9 + i * 4.3, s, 3.5, SUB)

    def diamond(self, cx, cy, w, h, title):
        p = [(cx, cy - h / 2), (cx + w / 2, cy), (cx, cy + h / 2), (cx - w / 2, cy)]
        self.o.append('<polygon points="' + " ".join(f"{a:.2f},{b:.2f}" for a, b in p) +
                      f'" fill="#FFFFFF" stroke="{BOXSTROK}" stroke-width="0.26"'
                      ' filter="url(#sh)"/>')
        self.text(cx, cy + 1.4, title, 4.0, INK, bold=True)

    def band(self, i, y, h, chip, delivers):
        """Stage band with its title bar on the top edge. The bar carries the
           stage name and what the stage delivers, as the route figure does."""
        fill, chipfill = BANDS[i]
        self.rect(4, y, W - 8, h, fill, BOXSTROK, 0.4, filt="shb")
        w = lambda t, size: sum(size if ord(c) > 0x2000 else size * 0.5 for c in t)
        nw, dw = w(chip, 4.88), w(delivers, 3.3)
        cw = 5.0 + nw + 2.0 + dw
        self.rect(12, y - 4.35, cw, 8.70, chipfill, CHIPSTRK, 0.25, rx=1.3, filt="sh")
        self.text(14.5, y + 1.45, chip, 4.88, "#000000", anchor="start", bold=True)
        self.text(14.5 + nw + 2.0, y + 1.30, delivers, 3.3, SUB, anchor="start")

    def svg(self):
        return ('<?xml version="1.0" encoding="UTF-8"?>\n'
                f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}mm" height="{H}mm"'
                f' viewBox="0 0 {W} {H}" font-family="{SERIF}" role="img">\n'
                f'<defs>{SHADOW.format(i="sh")}{SHADOW.format(i="shb")}</defs>\n'
                f'<rect width="{W}" height="{H}" fill="#FFFFFF"/>\n'
                + "\n".join(self.o) + "\n</svg>\n")


def draw(t):
    f = Fig()
    BW, BH = 60, 22
    xs = [10, 80, 150]
    cx = [x + BW / 2 for x in xs]

    # Stage 1: generate
    y1 = 8
    f.band(0, y1, 44, t["s1"], t["d1"])
    by1 = 20
    f.box(xs[0], by1, BW, BH, t["a1"], t["a1s"])
    f.box(xs[1], by1, BW, BH, t["a2"], t["a2s"])
    f.box(xs[2], by1, BW, BH, t["a3"], t["a3s"])
    for i in (0, 1):
        f.arrow([(xs[i] + BW, by1 + BH / 2), (xs[i + 1] - 2.3, by1 + BH / 2)], "right")

    # Stage 2: refold, the three predictors sharing one caveat
    y2 = 60
    f.band(1, y2, 50, t["s2"], t["d2"])
    dy, by2, bus = 70, 80, 74
    f.line([(cx[2], by1 + BH), (cx[2], 56), (cx[1], 56), (cx[1], bus)])
    f.line([(xs[0] + BW / 2, bus), (xs[2] + BW / 2, bus)])
    for c in cx:
        f.arrow([(c, bus), (c, by2 - 2.3)], "down")
    f.rect(7, dy, 206, 34, "none", RED, 0.40, rx=1.6, dash="1.30 0.90")
    # left-aligned: the drop from stage 1 comes down the middle and would cut a
    # centred label in half
    f.text(10, dy - 1.5, t["grp"], 3.3, RED, anchor="start", bold=True)
    f.box(xs[0], by2, BW, BH, t["b1"], t["b1s"])
    f.box(xs[1], by2, BW, BH, t["b2"], t["b2s"])
    f.box(xs[2], by2, BW, BH, t["b3"], t["b3s"])

    # Stage 3: the criterion and the two ways out
    y3 = 118
    f.band(2, y3, 40, t["s3"], t["d3"])
    gy = 141
    f.arrow([(cx[1], dy + 34), (cx[1], gy - 10 - 2.3)], "down")
    f.diamond(cx[1], gy, 76, 20, t["gate"])

    f.arrow([(cx[1] + 38, gy), (156 - 2.3, gy)], "right")
    f.text((cx[1] + 38 + 156) / 2, gy - 1.7, t["yes"], 3.3, SUB)
    f.box(156, gy - 8, 54, 16, t["pass"], t["passs"], stroke=INK, sw=0.9)

    f.arrow([(cx[1] - 38, gy), (64 + 2.3, gy)], "left", BROWN)
    f.text((cx[1] - 38 + 64) / 2, gy - 1.7, t["no"], 3.3, BROWN)
    f.box(10, gy - 8, 54, 16, t["back"], t["backs"], stroke=BROWN, sw=0.45)
    f.line([(10, gy), (6, gy), (6, by1 + BH / 2), (xs[0] - 2.3, by1 + BH / 2)], BROWN)
    f.head(xs[0] - 2.3, by1 + BH / 2, "right", BROWN)
    return f.svg()


ZH = dict(
    s1="一　生成", d1="：带候选序列的骨架",
    a1="催化几何", a1s=["九个组氨酸与一个天冬氨酸", "只固定侧链，主链不加约束"],
    a2="RFdiffusion3", a2s=["280–300 残基 · 20 条骨架", "约束 → 坐标"],
    a3="LigandMPNN", a3s=["每条骨架 8 条序列 · 可见底物", "坐标 → 序列"],
    s2="二　回折验证", d2="：三个独立预测器给出的结构",
    b1="ESMFold", b1s=["仅凭序列"],
    b2="AlphaFold3", b2s=["不使用多序列比对"],
    b3="Chai-1", b3s=["含底物与两个铁", "终判"],
    grp="序列 → 坐标；三者均未参与前两步",
    s3="三　判定", d3="：可进入湿实验的设计",
    gate="motif RMSD < 1.5 Å",
    yes="是", no="否",
    pass_="湿实验候选",
    back="改固定另一组残基",
)
ZH["pass"] = ZH.pop("pass_"); ZH["passs"] = ["进入合成与活性测定"]
ZH["backs"] = ["回到第一步重新声明"]

EN = dict(
    s1="1  Generate", d1=": backbones with candidate sequences",
    a1="Catalytic geometry", a1s=["nine histidines, one aspartate", "side chains only"],
    a2="RFdiffusion3", a2s=["280–300 residues · 20 backbones", "restraints → coordinates"],
    a3="LigandMPNN", a3s=["8 sequences per backbone", "coordinates → sequence"],
    s2="2  Refold", d2=": three independent structures",
    b1="ESMFold", b1s=["sequence alone"],
    b2="AlphaFold3", b2s=["no sequence alignment"],
    b3="Chai-1", b3s=["substrate and both irons", "the verdict"],
    grp="sequence → coordinates; none of the three took part above",
    s3="3  Judge", d3=": designs for the bench",
    gate="motif RMSD < 1.5 Å",
    yes="yes", no="no",
    pass_="wet-lab candidate",
    back="fix a different set",
)
EN["pass"] = EN.pop("pass_"); EN["passs"] = ["synthesis and assay"]
EN["backs"] = ["re-declare and run again"]

out = pathlib.Path(__file__).resolve().parent.parent / "assets/images/projects/crtw-enzyme"
(out / "denovo-pipeline.svg").write_text(draw(EN), encoding="utf-8")
(out / "denovo-pipeline.zh.svg").write_text(draw(ZH), encoding="utf-8")
print("wrote denovo-pipeline.svg and denovo-pipeline.zh.svg")
