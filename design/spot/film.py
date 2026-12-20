"""Gebruik python film.py map om drie kant-en-klare mp4's te maken."""

import subprocess, sys, tempfile
import numpy as np
from pathlib import Path
import teken as d
import skia as sk


def sample(dest):
    for mob in [False, True]:
        w, h = (351, 624) if mob else (704, 396)
        times = [0.48, 1.75, 3.58, 4.88, 5.67, 6.17, 7.44, 9.85, 13.63, 16.3, 17.2, 19.5]
        cols = 4 if mob else 3
        sheet = sk.Surface(w * cols, h * len(times) // cols)
        canvas = sheet.getCanvas()
        for i, t in enumerate(times):
            canvas.save()
            canvas.translate(i % cols * w, i // cols * h)
            canvas.clipRect(sk.Rect.MakeWH(w, h))
            canvas.scale(w / (1080 if mob else 1920), h / (1920 if mob else 1080))
            d.frame(canvas, t, mob)
            canvas.restore()
        sheet.makeImageSnapshot().save(str(dest / ("mob.png" if mob else "wide.png")), sk.kPNG)


def export(dest, mode):
    mob = mode == "verticaal"
    short = mode == "logo"
    w, h = (1080, 1920) if mob else (1920, 1080)
    im = np.empty((h, w, 4), dtype=np.uint8)
    canvas = sk.Canvas(im, colorType=sk.kRGBA_8888_ColorType)
    from muziek import mix

    sound = Path(tempfile.NamedTemporaryFile(dir=dest, suffix=".wav", delete=False).name)
    mix(sound, short)
    cmd = [
        "ffmpeg",
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-f",
        "rawvideo",
        "-pix_fmt",
        "rgba",
        "-s",
        f"{w}x{h}",
        "-r",
        "30",
        "-i",
        "-",
        "-i",
        str(sound),
        "-vf",
        "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
        "-colorspace",
        "bt709",
        "-color_primaries",
        "bt709",
        "-color_trc",
        "bt709",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "16",
        "-threads",
        "3",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-movflags",
        "+faststart",
        str(dest / f"lorvex-{mode}.mp4"),
    ]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as proc:
        for i in range(120 if short else 600):
            d.frame(canvas, i / 30, mob, short)
            proc.stdin.write(im.data)
        proc.stdin.close()
        if proc.wait():
            raise RuntimeError("ffmpeg")
    sound.unlink()


if __name__ == "__main__":
    dest = Path(sys.argv[1])
    dest.mkdir(exist_ok=True, parents=True)
    if "sheet" in sys.argv:
        sample(dest)
    else:
        for mode in sys.argv[2:] or ["breed", "verticaal", "logo"]:
            if mode not in ("breed", "verticaal", "logo"):
                raise ValueError("Onbekend formaat")
            export(dest, mode)
