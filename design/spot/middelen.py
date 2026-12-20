"""Herbruikbare vectoren voor de verkoopsite en het portaal."""

import sys
import skia as sk
from pathlib import Path
import teken as d


def variant(name, w, h, draw):
    out = sk.FILEWStream(str(dest / (name + ".svg")))
    d.c = sk.SVGCanvas.Make(sk.Rect.MakeWH(w, h), out)
    draw()
    del d.c
    out.flush()


def mascot():
    d.bag(0.9, 391, 404, 1.065)


def cover():
    d.rect(0, 0, 1000, 1000, d.orange)
    d.width = 1000
    d.checks(904, 0, d.ink, 48)
    d.sparkle_field(1, [(145, 195, 66), (189, 246, 28), (861, 152, 52), (858, 664, 65)], d.cream)
    d.bag(0.9, 476, 453, 1.21)


def burger():
    d.tr(180, 151)
    d.burger(1.43)
    d.end()


if __name__ == "__main__":
    dest = Path(sys.argv[1])
    dest.mkdir(exist_ok=True, parents=True)
    variant("tas", 800, 800, mascot)
    variant("cover", 1000, 1000, cover)
    variant("burger", 360, 300, burger)
    # De webversie heeft een transparante achtergrond.
    surface = sk.Surface(1600, 1600)
    d.c = surface.getCanvas()
    d.c.scale(2, 2)
    mascot()
    image = surface.makeImageSnapshot()
    image.save(str(dest / "lorvex-tas.webp"), sk.kWEBP, 100)
    image.save(str(dest / "lorvex-tas.png"), sk.kPNG)
    poster = sk.Surface(1280, 720)
    c = poster.getCanvas()
    c.scale(2 / 3, 2 / 3)
    d.frame(c, 2.95)
    poster.makeImageSnapshot().save(str(dest / "vaste-gasten.jpg"), sk.kJPEG, 93)
