"""Originele instrumentale jingle en effecten, 120 bpm, 48 kHz stereo."""

import numpy as np
from scipy import signal
from scipy.io.wavfile import write

R = 48000
sin, exp, pi = np.sin, np.exp, np.pi


def mix(file, short=False):
    rng = np.random.default_rng(8143)
    duration = 4 if short else 20
    a = np.zeros((duration * R, 2))

    def time(d):
        return np.arange(int(d * R)) / R

    def add(x, v, pan=0):
        i = round(x * R)
        n = min(len(a) - i, len(v))
        if n > 0:
            a[i : i + n, 0] += v[:n] * (1 - pan) ** 0.5
            a[i : i + n, 1] += v[:n] * (1 + pan) ** 0.5

    def tone(n):
        return 440 * 2 ** ((n - 69) / 12)

    def noise(t, lo, hi):
        return signal.sosfilt(
            signal.butter(2, [lo, hi], "bandpass", fs=R, output="sos"), rng.normal(size=t.size)
        )

    def tap(x, n, vol=0.16, d=0.32, pan=0, bell=False):
        t = time(d * 2.7)
        w = 2 * pi * t * tone(n)
        q = (
            sin(w + 0.7 * exp(-20 * t) * sin(2 * w))
            + 0.28 * sin(2.005 * w) * exp(-9 * t)
            + 0.13 * sin(3 * w) * exp(-7 * t)
        )
        if bell:
            q = (
                sin(w)
                + 0.36 * sin(2.68 * w) * exp(-6 * t)
                + 0.22 * sin(4.09 * w) * exp(-12 * t)
                + 0.21 * sin(w * 1.003)
            )
        v = q * vol * (1 - exp(-t * 700)) * exp(-3.3 * t / d)
        add(x, v, pan)
        add(x + 0.183, v * 0.145, -pan * 0.85)
        add(x + 0.377, v * 0.068, pan)

    def bass(x, n, d=0.31):
        t = time(d)
        w = 2 * pi * t * tone(n)
        add(
            x,
            0.33
            * np.tanh(sin(w) + 0.55 * sin(w * 2) + 0.18 * sin(w * 3))
            * exp(-3 * t)
            * np.minimum(1, t * 120)
            * np.minimum(1, (d - t) * 70),
        )

    def kick(x, v=1):
        t = time(0.49)
        add(
            x,
            v
            * (
                sin(2 * pi * (53 * t + 3.75 * (1 - exp(-t * 37)))) * 0.6 * exp(-t * 11)
                + 0.13 * noise(t, 1200, 8500) * exp(-200 * t)
            ),
        )

    def clap(x):
        for i in range(3):
            t = time(0.22)
            add(x + i * 0.011, 0.27 * noise(t, 1100, 6200) * exp(-t * (187 if i < 2 else 22)), (i - 1) * 0.37)
        add(x, 0.1 * sin(2 * pi * 190 * t) * exp(-t * 29))

    def swoop(x, d=0.4, p=0.4):
        t = time(d)
        v = 0.15 * noise(t, 430, 4800) * sin(pi * t / d) ** 2
        add(x, v * (1 - t / d), p)
        add(x + 0.005, v * t / d, -p)

    def boop(x, f, g, d=0.15, v=0.2):
        t = time(d)
        add(x, sin(2 * pi * (t * f + t * t * (g - f) / 2 / d)) * sin(pi * t / d) ** 2 * v)

    def signature(x):
        swoop(x, 0.31)
        kick(x + 0.071)
        for i, n in enumerate([69, 76, 81]):
            tap(x + [0.135, 0.35, 0.525][i], n, 0.159, 0.59, (i - 1) * 0.25, True)
        bass(x + 0.51, 38, 0.44)

    signature(0)
    if not short:
        for i in range(1, 9):
            b = i * 2
            root, notes = [
                (38, [54, 57, 61, 64]),
                (35, [54, 57, 62, 66]),
                (31, [54, 59, 62, 69]),
                (33, [55, 59, 61, 64]),
            ][(i - 1) % 4]
            for j in [0, 0.5, 1, 1.5]:
                if not (i == 4 and j == 0):
                    kick(b + j, 0.81 if j in [0.5, 1.5] else 1)
                if j in [0.5, 1.5]:
                    clap(b + j + 0.009)
                for k in [0, 0.25, 0.392]:
                    t = time(0.19)
                    add(
                        b + j + k,
                        (0.107 if k == 0.25 else 0.046)
                        * noise(t, 7200, 14700)
                        * exp(-t * (31 if k == 0.25 else 70)),
                        0.27 if k else -0.3,
                    )
            for j, n, d in [
                (0, root, 0.32),
                (0.39, root + 12, 0.12),
                (0.75, root + 7, 0.225),
                (1, root, 0.29),
                (1.39, root + 12, 0.14),
                (1.75, root + 7, 0.18),
            ]:
                bass(b + j, n, d)
            for j in [0.252, 0.749, 1.255, 1.637]:
                for k, n in enumerate(notes):
                    tap(b + j + 0.005 * k, n, 0.091, 0.268, (k - 1.5) * 0.24)
            if i in (1, 3, 5, 7):
                for j, n in enumerate(
                    [notes[0] + 12, notes[1] + 12, notes[2] + 12, notes[3] + 12, notes[2] + 12]
                ):
                    tap(b + [0.03, 0.403, 0.76, 1.152, 1.532][j], n, 0.119, 0.48, 0.12)
        for i in (1, 2, 3, 4):
            swoop(4 * i - 0.341, 0.439, (-1) ** i * 0.79)
        for i in range(5):
            boop(4.49 + i * 0.162, 243 + 75 * i, 523 + i * 150, 0.103, 0.155)
        boop(6.104, 980, 240, 0.12)
        tap(6.372, 78, 0.17, 0.45)
        tap(6.49, 81, 0.16, 0.71)
        tap(8.258, 86, 0.18, 1.41, 0, True)
        tap(8.271, 93, 0.088, 1, 0, True)
        for j in range(15):
            t = time(0.05)
            add(8.49 + j * 0.025, noise(t, 450, 3600) * exp(-t * 134) * 0.155)
        for j, n in enumerate([74, 78, 81, 86]):
            tap(12.05 + j * 0.112, n, 0.13, 0.71, j * 0.15, True)
        signature(16)
        for i, n in enumerate([69, 74, 78, 81, 85, 81]):
            tap(17 + [0.02, 0.235, 0.405, 0.54, 0.79, 1.03][i], n, 0.127, 0.6, 0.21)
        for n in [50, 57, 62, 66, 73]:
            tap(18.009, n, 0.124, 1.65)
        bass(18, 38, 0.62)
        kick(18, 0.76)
        tap(18.52, 86, 0.14, 1.69, 0, True)
    else:
        swoop(0.62, 0.54, -0.58)
        for j, n in enumerate([50, 57, 62, 66, 73, 81]):
            tap(1.02 + j * 0.045, n, 0.125, 1.72, (j - 2.5) * 0.16)
        tap(1.51, 86, 0.165, 2, 0, True)
    tail = R // 2
    for ch in [0, 1]:
        kernel = rng.normal(size=tail) * exp(-np.arange(tail) / R * 11)
        kernel[:870] = 0
        a[:, ch] += signal.fftconvolve(a[:, ch], kernel, mode="full")[: len(a)] * 0.0023
    a[-tail:] *= np.linspace(1, 0, tail)[:, None]
    write(str(file), R, (np.tanh(a * 1.36) * 27400).astype("int16"))
