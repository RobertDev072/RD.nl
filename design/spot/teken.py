"""Vectorillustraties voor de Lorvex-spot. Eenheden in pixels op de HD-master."""

import math, functools
from math import sin, cos, pi
from pathlib import Path
import xml.etree.ElementTree as ET
import skia as sk
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from io import BytesIO

root = Path(__file__).resolve().parents[2]
ink = "#191917"
cream = "#FFF6E5"
orange = "#FF612B"
gold = "#FFCC4D"
paper = "#FFFDF4"
mint = "#B7E9CD"
clay = "#C93E17"
ochre = "#DF8936"
tau = 2 * pi
cache = functools.lru_cache(None)


def clamp(v):
    return max(0, min(1, v))


def lin(t, a, b):
    return clamp((t - a) / (b - a))


def ease(t, a, b):
    v = lin(t, a, b)
    return v * v * (3 - 2 * v)


def out(t, a, b):
    return 1 - (1 - lin(t, a, b)) ** 3


def spring(t, a, b, w=1.6):
    v = lin(t, a, b) - 1
    return 1 + v * v * ((w + 1) * v + w)


def tr(x=0, y=0, z=1, r=0, h=None):
    c.save()
    c.translate(x, y)
    if r:
        c.rotate(r)
    c.scale(z, z if h is None else h)


def end():
    c.restore()


def paint(color, width=0):
    p = sk.Paint(Color=int("ff" + color[1:], 16), AntiAlias=True)
    if width:
        p.setStrokeWidth(width)
        p.setStrokeCap(sk.Paint.kRound_Cap)
        p.setStrokeJoin(sk.Paint.kRound_Join)
        p.setStyle(sk.Paint.kStroke_Style)
    return p


def draw(p, f=None, s=None, w=7):
    if f:
        c.drawPath(p, paint(f))
    if s:
        c.drawPath(p, paint(s, w))
    return p


def oval(x, y, a, b, f, s=None, w=7):
    return draw(sk.Path().addOval(sk.Rect.MakeXYWH(x - a, y - b, 2 * a, 2 * b)), f, s, w)


def circle(x, y, a, f, s=None, w=7):
    return oval(x, y, a, a, f, s, w)


def rect(x, y, a, b, f, r=0, s=None, w=7):
    return draw(sk.Path().addRoundRect(sk.Rect.MakeXYWH(x, y, a, b), r, r), f, s, w)


def line(a, b, f=ink, w=7):
    c.drawLine(*a, *b, paint(f, w))


class Pen:
    def __init__(self):
        self.p = sk.Path()

    def moveTo(self, a):
        self.p.moveTo(*a)

    def lineTo(self, a):
        self.p.lineTo(*a)

    def curveTo(self, a, b, d):
        self.p.cubicTo(*a, *b, *d)

    def qCurveTo(self, a, b):
        self.p.quadTo(*a, *b)

    def closePath(self):
        self.p.close()

    def endPath(self):
        pass


@cache
def path(d):
    pen = Pen()
    parse_path(d, pen)
    return pen.p


def vec(d, f=None, s=ink, w=7):
    return draw(path(d), f, s, w)


def poly(pts, f, s=None, w=7):
    return draw(sk.Path().addPoly(pts, True), f, s, w)


def quad(a, b, d, f=ink, w=7):
    draw(sk.Path().moveTo(*a).quadTo(*b, *d), None, f, w)


def star(x, y, r, f, angle=0, s=None, w=4):
    if r <= 0:
        return
    tr(x, y, r, angle)
    vec("M0 -1Q.1 -.1 .79 0Q.1 .1 0 1Q-.1 .1 -.79 0Q-.1 -.1 0 -1Z", f, s, w / r)
    end()


def burst(x, y, r, n, col, rot=0):
    poly(
        [
            (
                x + cos(i * pi / n + rot) * r * (0.8 if i % 2 else 1),
                y + sin(i * pi / n + rot) * r * (0.8 if i % 2 else 1),
            )
            for i in range(2 * n)
        ],
        col,
    )


def streaks(x, y, t, col=ink, a=0):
    tr(x, y, 1, a)
    for i in range(3):
        v = sin(clamp(t * 2.7 - i * 0.085) * pi)
        if v:
            tr(0, 0, 1, -31 + 31 * i)
            line((34 + 42 * (1 - v), 0), (79 + 25 * v, 0), col, 10 * v)
            end()
    end()
    end()


faces = {}
for key, fam, coords in [
    ("fat", "mona-sans", {"wdth": 94, "wght": 885}),
    ("reg", "mona-sans", {"wdth": 100, "wght": 615}),
    ("mono", "geist-mono", {"wght": 640}),
]:
    suffix = "standard" if fam == "mona-sans" else "wght"
    src = root / f"node_modules/@fontsource-variable/{fam}/files/{fam}-latin-{suffix}-normal.woff2"
    font = instantiateVariableFont(TTFont(src), coords)
    font.flavor = None
    buf = BytesIO()
    font.save(buf)
    faces[key] = sk.Typeface.MakeFromData(sk.Data.MakeWithCopy(buf.getvalue()))


@cache
def glyphs(txt, kind, spacing):
    font = sk.Font(faces[kind], 1000)
    font.setSubpixel(True)
    font.setLinearMetrics(True)
    ids = font.textToGlyphs(txt)
    p = sk.Path()
    x = 0
    for gl, wd in zip(font.getPaths(ids), font.getWidths(ids)):
        if gl:
            p.addPath(gl, x, 0)
        x += wd + spacing
    return p, p.computeTightBounds()


def label(txt, x, y, sz, col=ink, anchor="c", kind="fat", spacing=None, maxw=None):
    p, b = glyphs(txt, kind, spacing if spacing != None else {"fat": -43, "reg": -24, "mono": 32}[kind])
    z = sz / 1000
    if maxw:
        z = min(z, maxw / b.width())
    tr(x, y, z)
    c.translate(-{"l": b.left(), "r": b.right(), "c": b.centerX()}[anchor], -b.centerY())
    draw(p, col)
    end()


def title(txt, x, y, size, color, phase, align="l", mw=None, kind="fat"):
    if phase <= 0:
        return
    tr(x, y + (1 - out(phase, 0, 0.47)) * size * 1.14, 1, 0, spring(phase, 0, 0.48, 0.95))
    label(txt, 0, 0, size, color, align, kind, maxw=mw)
    end()


S, F, W = [
    path(p.get("d"))
    for p in ET.parse(root / "public/brand/lorvex-logo-compact-zwart.svg").iter(
        "{http://www.w3.org/2000/svg}path"
    )
]


def mark(x, y, size, col=ink, foot=None):
    tr(x, y, size / 105)
    c.translate(-52.5, -50)
    draw(S, col)
    draw(F, foot or col)
    end()


def brand(x, y, w, col=ink):
    tr(x, y, w / 945.5)
    mark(47.25, 45, 94.5, col)
    rect(124.5, 0, 2.1, 90, col)
    c.translate(156.5, 0)
    draw(W, col)
    end()


def checks(y, t, col, size=46, rows=2):
    for j in range(rows):
        for i in range(-4, math.ceil(width / size) + 1, 2):
            rect((i + j + t % 2) * size, y + j * size, size + 0.22, size + 0.22, col)


def sparkle_field(t, pts, col=ink):
    for i, (x, y, r) in enumerate(pts):
        star(x, y, r * (0.83 + 0.18 * cos(t * 5 + i * 2)), col, 10 + 14 * sin(4 * t + i))


# De vaste gast
def shoe(x, y, angle, d):
    tr(x, y, 1, angle)
    c.scale(d, 1)
    rect(-22, -45, 44, 47, paper, 8, ink, 6)
    for i in [0, 1]:
        line((-20, -34 + 10 * i), (20, -34 + 10 * i), orange, 5)
    vec(
        "M-34 2Q-34 -21 -16 -18L14 -19Q25 -41 47 -26L85 -9C116 -1 119 35 103 41L-24 42Q-43 35 -34 2Z",
        orange,
        ink,
        8,
    )
    vec("M55 32Q53 -9 83 -10C109 -9 121 18 105 36Z", paper, ink, 6)
    vec("M-38 25Q29 36 109 21L110 38Q104 55 -27 47Q-42 45 -38 25Z", cream, ink, 7)
    for j in [25, 40]:
        line((j, -2), (j + 9, -14), paper, 6)
    oval(-9, 6, 9, 9, cream, ink, 4)
    end()


def glove(x, y, r, flip=1, openhand=True):
    tr(x, y, flip, r, 1)
    if openhand:
        vec(
            "M-30 20C-57 14 -75 -20 -60 -32Q-50 -40 -32 -23C-44 -52 -55 -78 -35 -80Q-21 -81 -13 -50C-16 -79 -12 -99 6 -95Q22 -92 16 -48C27 -82 48 -79 49 -62L41 -27Q65 -2 32 23Z",
            paper,
            ink,
            7,
        )
        vec("M-30 -23Q3 -18 -2 6M-1 -48L0 -36M29 -43L25 -33", None, ink, 5)
    else:
        vec("M-29 20C-76 -1 -43 -55 -21 -50Q9 -69 27 -47Q60 -41 52 -7Q55 13 27 19Z", paper, ink, 7)
        vec("M40 11C56 -23 -9 -32 -4 -9Q-3 -1 12 0", None, ink, 5)
    rect(-41, 13, 81, 27, paper, 13, ink, 6)
    end()


def fries(t):
    tr(-94, -175, 1, -14 + 3 * sin(7 * t))
    for j, (x, y, a) in enumerate(
        [
            (-58, -65, -18),
            (-27, -88, -6),
            (10, -52, 11),
            (60, -77, 14),
            (-30, -36, -13),
            (15, -96, 0),
            (41, -46, 17),
        ]
    ):
        tr(x, y + 5 * sin(6 * t + j), 1, a)
        rect(-15, -12, 32, 144, gold, 5, ink, 6)
        line((-5, 0), (-5, 56), cream, 5)
        end()
    vec("M-96 0Q-15 33 94 -4L74 136L-74 136Z", orange, ink, 6)
    end()


def cup(t):
    tr(79, -180, 1, 10 + 4 * sin(5 * t))
    vec("M0 10L0 -103L43 -141", None, ink, 27)
    vec("M0 10L0 -103L43 -141", None, paper, 14)
    vec("M-57 -50H60L46 118H-41Z", mint, ink, 7)
    vec("M-55 -57L-50 -72H50L55 -57", paper, ink, 6)
    rect(-69, -57, 138, 20, paper, 8, ink, 7)
    line((-38, -20), (-35, 14), paper, 6)
    end()


def bag(t, x, y, size=1, wave=True, hide=False):
    tr(x, y, size)
    phase = 2 * pi * t
    lift = abs(sin(phase)) * 24
    oval(23, 320, 186 - lift * 1.6, 19 - lift * 0.25, ink)
    tr(0, -lift)
    for side in (-1, 1):
        a = phase + (pi if side < 0 else 0)
        fx = 85 * side + sin(a) * 74
        fy = 267 - max(0, cos(a)) * 86 + lift - 3
        quad((side * 70, 119), (side * 97 + sin(a + 0.7) * 39, 214 - max(0, cos(a)) * 70), (fx, fy), ink, 24)
        shoe(fx, fy, -sin(a) * 24 + 4, 1 if side > 0 else -1)
    tr(0, 0, 1 + sin(phase * 2 + 0.4) * 0.014, -4 + 3 * sin(phase), 1 - sin(phase * 2 + 0.4) * 0.025)
    ax = -244 - 28 * cos(phase)
    ay = 92 + sin(phase) * 22
    quad((-134, -44), (ax - 56, -41), (ax, ay), ink, 22)
    glove(ax, ay - 1, 151 + 20 * sin(phase), 1, False)
    if wave:
        bx = 258 + 16 * sin(phase)
        by = -106 - 9 * cos(phase)
        quad((136, -27), (249, 72), (bx, by), ink, 22)
        glove(bx, by, 14 + 23 * sin(phase * 1.5))
    else:
        quad((130, -30), (292, 12), (222, 89), ink, 22)
        glove(224, 90, -151 + 8 * sin(phase), -1, False)
    vec("M-165 -164L-100 -192H172L112 -151Z", ochre, ink, 8)
    cup(t)
    fries(t)
    vec("M101 -165L171 -192L186 122L119 166Z", ochre, ink, 8)
    vec("M145 -158L155 100L124 137M155 100L181 119", None, ink, 4)
    vec(
        "M-172 -166L-152 -161L-132 -168L-111 -162L-92 -168L-72 -161L-52 -168L-31 -161L-9 -168L12 -161L31 -167L51 -161L72 -167L93 -161L114 -166L123 165L-158 165Z",
        "#FFCD80",
        ink,
        8,
    )
    vec("M-150 -139L-140 139L95 139", None, ochre, 5)
    vec("M-143 -142L-142 -108", None, cream, 6)
    for i in (-1, 1):
        tr(i * 42 - 15, -69)
        blink = ease(t % 2, 1.43, 1.53) - ease(t % 2, 1.64, 1.76) if i == 1 else 0
        if blink > 0.76:
            vec("M-18 2Q0 -17 19 3", None, ink, 9)
        else:
            tr(-4 * sin(phase * 0.5), 0, 1, 0, 1 - blink)
            oval(0, 0, 14, 30, ink)
            circle(4, -11, 5, paper)
            end()
        vec("M-15 -44Q-3 -51 11 -46", None, ink, 5)
        oval(i * 29, 37, 19, 10, orange)
        end()
    vec("M-56 -26Q-11 -7 33 -30Q19 19 -10 17Q-39 16 -56 -26Z", ink, ink, 5)
    vec("M-32 1Q-14 -14 10 2Q-11 24 -32 1Z", orange, None)
    vec("M-62 -19L-51 -31M27 -36L40 -23", None, ink, 6)
    if not hide:
        mark(-15, 83, 83, ink)
    end()
    end()
    end()


def burger(t):
    # De lagen vallen om de beurt op hun plek.
    def layer(j):
        tr(0, -(1 - out(t, j * 0.175, 0.57 + j * 0.175)) * 295 - abs(sin(t * 4.5)) * j * 1.45)

    layer(0)
    vec("M-124 60H124Q132 108 81 110H-80Q-128 108 -124 60Z", gold, ink, 7)
    end()
    layer(1)
    rect(-136, 16, 272, 60, "#8F4728", 29, ink, 7)
    for i in range(-4, 5):
        circle(i * 24, 51, 3.8, ink)
    end()
    layer(2)
    vec("M-131 14L-110 41L-60 28L-10 63L49 26L119 41L135 21L117 0H-110Z", gold, ink, 6)
    rect(-122, -12, 244, 36, orange, 18, ink, 6)
    end()
    layer(3)
    vec(
        "M-120 -44Q-174 -4 -133 8Q-117 12 -99 0Q-82 -12 -60 8Q-42 22 -21 7Q0 -6 15 5Q47 27 65 6Q78 -6 99 6Q133 23 144 -8L123 -36Z",
        "#78BD6D",
        ink,
        7,
    )
    end()
    layer(4)
    vec("M-126 -26C-132 -144 121 -147 127 -26Q126 -12 108 -12H-107Q-126 -12 -126 -26Z", gold, ink, 7)
    for x, y, a in [
        (-79, -51, 20),
        (-40, -73, -30),
        (5, -54, 16),
        (55, -75, -45),
        (86, -46, -22),
        (10, -87, 38),
        (-38, -40, -49),
    ]:
        tr(x, y, 1, a)
        oval(0, 0, 10, 4, paper)
        end()
    end()


def phone(t, x, y, size):
    hit = ease(t, 2.1, 2.2) - ease(t, 2.2, 2.4)
    paid = t >= 2.36
    tr(x, y + 12 * sin(3 * t) + 10 * hit, size * (1 - 0.025 * hit), 7 + 2 * sin(4 * t) - hit * 3)
    rect(-201, -355, 420, 753, ink, 65)
    rect(-211, -374, 420, 753, paper, 67, ink, 10)
    rect(-196, -358, 390, 719, cream, 55, ink, 6)
    rect(-61, -340, 122, 29, ink, 18)
    line((-21, -261), (21, -261), ink, 6)
    label("Mijn menu", 0, -209, 45, ink)
    tr(0, -54, 0.95)
    c.clipRect(sk.Rect.MakeXYWH(-190, -137, 380, 280))
    burger(t - 0.23)
    end()
    label("Cheeseburger", -161, 111, 30, ink, "l", "reg")
    label("€ 9,50", 157, 111, 28, ink, "r", "reg")
    line((-160, 151), (158, 151), ink, 3)
    tr(0, 231, 1 - 0.10 * hit)
    rect(-162, -50, 324, 108, ink, 54)
    rect(-162, -55, 324, 101, mint if paid else orange, 54, ink, 6)
    if paid:
        label("Betaald", 22, -5, 40)
        vec("M-108 -5L-97 6L-74 -17", None, ink, 8)
    else:
        label("Bestel nu", 0, -5, 41)
    end()
    rect(-62, 322, 124, 9, ink, 7)
    if 2.12 < t < 2.8:
        j = lin(t, 2.12, 2.8)
        circle(69, 231, 16 + j * 195, None, orange, (1 - j) * 11)
    u = out(t, 1.52, 2.17) - ease(t, 2.29, 2.85)
    if u > 0:
        tr(69 + (1 - u) * 620, 230 + (1 - u) * 464, 1 - 0.08 * hit, -39 - 18 * (1 - u))
        vec(
            "M-50 210L-80 120Q-105 48 -66 66L-32 99L-30 20Q-30 -26 11 2L22 78Q47 64 66 91Q98 82 105 115Q139 118 130 153Q129 206 96 236Z",
            paper,
            ink,
            8,
        )
        vec("M22 78L23 106M66 91L65 115M105 115L100 131", None, ink, 6)
        tr(20, 224, 1, 9)
        rect(-90, -19, 188, 47, cream, 22, ink, 7)
        end()
        end()
    end()
    end()


def bell(t, x, y, z):
    tr(x, y, z, -6 + sin(t * 3) * 2)
    oval(18, 325, 313, 25, ink)
    pop = spring(t, 0.44, 1.23, 0.86)
    jump = sin(pi * lin(t, 0.24, 0.68)) * 39 + sin(pi * lin(t, 0.68, 1.0)) * 11
    tr(0, -jump, 1, 6 * sin(t * 25) * sin(pi * lin(t, 0, 0.98)))
    if pop > 0:
        c.save()
        c.clipRect(sk.Rect.MakeXYWH(-420, -539, 840, 725))
        tr(0, -402 + 480 * (1 - pop))
        rect(-174, 0, 348, 556, ink, 8)
        pts = [(-186 + i * 12, (i % 2) * 12) for i in range(31)] + [(174, 552), (-186, 552)]
        poly(pts, paper, ink, 7)
        tr(-5, 0)
        mark(0, 60, 54)
        label("Bestelling #42", 0, 134, 42)
        label("AFHALEN  /  18.30", 0, 188, 24, ink, "c", "mono")
        for i in range(-7, 8):
            line((20 * i - 5, 226), (20 * i + 5, 226), ink, 3)
        label("1× Cheeseburger", 0, 266, 31, ink, "c", "reg")
        end()
        end()
        c.restore()
    tr(0, 66)
    rect(-260, 143, 520, 77, orange, 33, ink, 9)
    rect(-237, 114, 474, 60, gold, 19, ink, 8)
    rect(-19, -121 + 26 * sin(pi * lin(t, 0.09, 0.43)), 38, 99, cream, 10, ink, 7)
    j = sin(pi * lin(t, 0.09, 0.43))
    rect(-64, -136 + 36 * j, 128, 45, orange, 22, ink, 7)
    vec("M-212 114C-194 -132 194 -132 212 114Z", gold, ink, 9)
    vec("M-168 81Q-149 2 -71 -26", None, paper, 16)
    vec("M82 -28Q147 24 154 94H194Q182 10 82 -28Z", ochre, None)
    vec("M-199 145H192", None, cream, 6)
    circle(0, 41, 57, cream, ink, 7)
    mark(0, 41, 59)
    for i in [-1, 1]:
        streaks(207 * i, -70, (t - 0.23) % 1, cream, (-25 if i == 1 else 205))
    end()
    end()
    end()


def brush(x, y, w, t, col):
    v = out(t, 0, 0.45)
    if v > 0:
        tr(x, y, v, 0, 1)
        p = (
            sk.Path()
            .moveTo(0, 0)
            .quadTo(w * 0.44, -w * 0.077, w, -w * 0.035)
            .quadTo(w * 0.57, -w * 0.058, w * 0.015, w * 0.025)
            .close()
        )
        draw(p, col)
        end()


def brand_corner(t, col):
    if mob:
        brand(393, 191 + 65 * (1 - out(t, 0, 0.5)), 294, col)
    else:
        brand(121, 89 + 40 * (1 - out(t, 0, 0.5)), 321, col)


def intro(t):
    # De twee vormen komen van tegenovergestelde kanten, dan zoomt de camera door het merk.
    v = ease(t, 0.59, 1.07)
    if v >= 1:
        return
    if v == 0:
        rect(0, 0, width, height, ink)
    else:
        p = sk.Path().addRect(sk.Rect.MakeWH(width, height)).addCircle(width / 2, height / 2, v * 1220)
        p.setFillType(sk.PathFillType.kEvenOdd)
        draw(p, ink)
    if t < 0.82:
        tr(
            width / 2,
            height / 2,
            4.1 * (1 + 0.07 * t) * (1 - ease(t, 0.54, 0.82)),
            -10 * (1 - out(t, 0, 0.45)),
        )
        c.translate(-52.5, -50)
        for i, col in enumerate((clay, orange, cream)):
            n = 1 - spring(t, -0.105 - i * 0.045, 0.52 - i * 0.045, 1.1)
            tr(-n * 135, n * 135)
            draw(S, col)
            end()
            q = 1 - spring(t, 0.08 - i * 0.045, 0.62 - i * 0.045, 1.05)
            tr(q * 166, -166 * q)
            draw(F, orange if i == 2 else col)
            end()
        end()


def guests(t):
    rect(0, 0, width, height, orange)
    u = spring(t, 0.48, 1.2, 0.88)
    brand_corner(t - 0.55, ink)
    if mob:
        checks(1770, t * 2, ink, 75)
        sparkle_field(
            t, [(143, 972, 59), (212, 1041, 27), (914, 900, 59), (854, 1394, 35), (136, 406, 33)], cream
        )
        title("Vaste", 540, 416, 239, ink, t - 0.67, "c", 825)
        title("gasten?", 540, 642, 240, ink, t - 0.84, "c", 876)
        brush(185, 818, 711, t - 1.25, cream)
        tr(520, 1257, u, 8 * (1 - u))
        bag(t - 0.23, 0, 0, 1.29)
        end()
    else:
        checks(982, t * 1.65, ink, 49)
        sparkle_field(
            t, [(1016, 339, 65), (957, 400, 34), (1750, 174, 48), (1679, 792, 64), (810, 783, 27)], cream
        )
        title("Vaste", 117, 394, 249, ink, t - 0.67, "l", 795)
        title("gasten?", 117, 645, 254, ink, t - 0.84, "l", 864)
        brush(128, 835, 773, t - 1.25, cream)
        tr(1385, 506, u, 9 * (1 - u))
        bag(t - 0.23, 0, 0, 1.255)
        end()
    if t < 1.07:
        intro(t)


def direct(t):
    rect(0, 0, width, height, cream)
    brand_corner(t, ink)
    if mob:
        x, y, z = 525, 1228, 1.02
        title("Laat ze direct", 540, 413, 158, ink, t - 0.02, "c", 918)
        title("bestellen.", 540, 577, 184, clay, t - 0.19, "c", 905)
        title("Via je eigen menukaart.", 540, 734, 60, ink, t - 0.42, "c", 939, "reg")
        sparkle_field(t, [(111, 1090, 52), (172, 1023, 25), (883, 1506, 59), (871, 916, 37)], orange)
    else:
        x, y, z = 1450, 534, 1.1
        title("Laat ze direct", 115, 390, 163, ink, t - 0.02, "l", 881)
        title("bestellen.", 115, 573, 208, clay, t - 0.19, "l", 947)
        title("Via je eigen menukaart.", 125, 779, 61, ink, t - 0.42, "l", 920, "reg")
        sparkle_field(t, [(1020, 198, 62), (1821, 777, 54), (1787, 846, 26)], orange)
    burst(x, y, 364 if mob else 400, 19, gold, t * 0.13)
    phone(t, x, y + 1350 * (1 - spring(t, -0.23, 0.5, 0.55)), z)
    if t > 2.32:
        streaks(x + 211, y - 195, t - 2.32, ink, -29)
        streaks(x - 231, y - 97, t - 2.32, ink, 201)


def kitchen(t):
    rect(0, 0, width, height, ink)
    brand_corner(t, cream)
    if mob:
        x, y, z = 540, 1271, 1.02
        title("Meteen in", 540, 403, 183, cream, t, "c", 911)
        title("je keuken.", 540, 585, 189, gold, t - 0.17, "c", 910)
        title("Afhalen of bezorgen.", 540, 762, 63, cream, t - 0.47, "c", 900, "reg")
        checks(1770, -t * 1.8, orange, 75)
        sparkle_field(t, [(150, 938, 49), (852, 1011, 72), (929, 961, 35)], orange)
    else:
        x, y, z = 1408, 552, 1.12
        title("Meteen in", 116, 384, 204, cream, t, "l", 861)
        title("je keuken.", 110, 599, 213, gold, t - 0.17, "l", 890)
        title("Afhalen of bezorgen.", 125, 799, 63, cream, t - 0.47, "l", 830, "reg")
        checks(982, -t * 1.8, orange, 49)
        sparkle_field(t, [(1046, 231, 49), (1708, 284, 72), (1785, 240, 35)], orange)
    bell(t, x, y + 1040 * (1 - spring(t, -0.35, 0.33, 1.18)), z)


def zero(t):
    rect(0, 0, width, height, gold)
    brand_corner(t, ink)
    if mob:
        title("0%", 540, 488, 476, ink, t - 0.01, "c", 752)
        title("commissie", 540, 760, 140, ink, t - 0.2, "c", 900)
        title("bij Lorvex op directe orders", 540, 892, 54, ink, t - 0.38, "c", 967, "reg")
        x, y, z = 530, 1231, 0.83
        sparkle_field(t, [(131, 1051, 52), (193, 1110, 26), (891, 1347, 65)], cream)
        title("Je betaalt Mollie per transactie.", 540, 1586, 47, ink, t - 0.6, "c", 902, "reg")
    else:
        title("0%", 114, 382, 513, ink, t - 0.01, "l", 796)
        title("commissie", 118, 682, 153, ink, t - 0.2, "l", 920)
        title("bij Lorvex op directe orders", 128, 815, 59, ink, t - 0.38, "l", 905, "reg")
        x, y, z = 1425, 517, 1.14
        sparkle_field(t, [(1052, 281, 73), (1119, 208, 31), (1748, 769, 61)], cream)
        title("Je betaalt Mollie per transactie.", 127, 946, 41, ink, t - 0.6, "l", 917, "reg")
    for i in range(11):
        a = t * 3 + i * 1.9
        px = x + (355 if mob else 426) * sin(i * 0.571 + t * 0.16)
        py = y + (274 if mob else 394) * cos(i * 0.571 + t * 0.16)
        tr(px, py, z, a * 28)
        rect(-7, -17, 14, 34, [orange, ink, cream][i % 3], 6)
        end()
    tr(x, y, z * spring(t, -0.1, 0.55), -4 + sin(t * 4) * 4)
    bag(t + 0.35, 0, 0, 1)
    end()


def lockup(t, logo_only=False):
    rect(0, 0, width, height, ink if logo_only else cream)
    col = cream if logo_only else ink
    cx = width / 2
    cy = height / 2 if logo_only else (793 if mob else 379)
    slide = ease(t, 0.54, 1.21)
    a = 4.2 if mob else 4.65
    z = 0.89 if mob else 1.48
    tr(cx, cy, a * (1 - slide) + slide * z, -8 * (1 - slide))
    c.translate(-47.25 - 425.5 * slide, -45)
    for i, clr in enumerate((clay, gold, col)):
        v = 1 - spring(t, -0.13 - 0.05 * i, 0.53 - 0.05 * i, 0.79)
        u = 1 - spring(t, -0.06 - 0.05 * i, 0.62 - 0.05 * i, 0.87)
        tr(-172 * v, 172 * v, 0.9)
        draw(S, clr)
        end()
        tr(174 * u, -174 * u, 0.9)
        draw(F, clr if i < 2 else orange)
        end()
    if slide:
        rect(124, 0, 2.4, 90 * slide, col, 1)
        tr(156.5, 0)
        c.clipRect(sk.Rect.MakeXYWH(0, -15, 790 * out(t, 0.76, 1.58), 125))
        c.translate(-145 * (1 - out(t, 0.76, 1.58)), 0)
        draw(W, col)
        end()
    end()
    if logo_only:
        return
    if mob:
        title("Bestellen", cx, 948, 124, ink, t - 0.99, "c", 813)
        yy = 1287
        title("Vraag je proefmaand aan", cx, 1133, 60, ink, t - 1.17, "c", 892, "reg")
        sparkle_field(t, [(175, 503, 92), (262, 436, 45), (873, 1454, 73), (923, 566, 33)], orange)
        checks(1770, t * 1.6, orange, 75)
    else:
        title("Bestellen", cx, 558, 141, ink, t - 0.99, "c", 998)
        yy = 831
        title("Vraag je proefmaand aan", cx, 693, 58, ink, t - 1.17, "c", 1108, "reg")
        sparkle_field(t, [(234, 645, 86), (321, 581, 34), (1591, 163, 66), (1681, 696, 44)], orange)
        checks(982, t * 1.6, orange, 49)
    tr(cx, yy, spring(t, 1.45, 1.97, 1.78))
    rect(-244, -64, 500, 140, ink, 70)
    rect(-250, -74, 500, 140, orange, 70, ink, 6)
    label("lorvex.nl", -44, -7, 77, ink, "c", "fat")
    tr(158 + 5 * sin(6 * t), -8 - 5 * sin(6 * t))
    vec("M-25 25L24 -24M-23 -24H24V22", None, ink, 10)
    end()
    end()


def frame(canvas, t, vertical=False, short=False):
    global c, width, height, mob
    c = canvas
    mob = vertical
    width, height = (1080, 1920) if mob else (1920, 1080)
    if short:
        lockup(t, True)
        return
    shots = [guests, direct, kitchen, zero, lockup]
    i = min(4, int(t // 4))
    p = t - i * 4
    shots[i](p)
    # De overgang volgt de schuine snede van het Lorvex-beeldmerk.
    if p > 3.64 and i < 4:
        k = ease(p, 3.64, 4.14)
        right = (width + height * 0.56 + 48) * k - 48
        tr()
        c.clipPath(
            sk.Path().addPoly(
                [(-10, -5), (right, -5), (right - height * 0.49, height), (-10 - height * 0.49, height)], True
            )
        )
        shots[i + 1](p - 4)
        end()
        line((right, -5), (right - height * 0.49, height), [gold, orange, cream, orange][i], 70)
    if p < 0.14 and i > 0:
        k = ease(p, -0.36, 0.14)
        right = (width + height * 0.56 + 48) * k - 48
        tr()
        c.clipPath(
            sk.Path().addPoly(
                [
                    (right, -5),
                    (width + height, -5),
                    (width + height, height),
                    (right - height * 0.49, height),
                ],
                True,
            )
        )
        shots[i - 1](p + 4)
        end()
        line((right, -5), (right - height * 0.49, height), [gold, orange, cream, orange][i - 1], 70)
