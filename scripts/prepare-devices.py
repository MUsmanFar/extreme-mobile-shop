"""Render original, unbranded handset studies from geometric primitives.

Optional asset tooling only: python -m pip install numpy numba pillow
Run from any working directory with python scripts/prepare-devices.py.
"""
from math import atan2, cos, exp, hypot, pi, sin, sqrt
from pathlib import Path
import argparse
import numpy as np
from numba import njit
from PIL import Image


OUT = Path(__file__).resolve().parents[1] / "public" / "devices"
# Materials in the order used by the shader.
METAL, BACK, SCREEN, GASKET, ISLAND, RING, HOUSING, OPTICS, FLASH, SENSOR = range(10)
ANODIZED, CERAMIC, PLATEAU, PRO_DISPLAY, FOLD_DISPLAY = range(10, 15)

STUDIES = {
    "iphone-18-pro": ("plateau", "#713D49", "#D9798A"),
    "iphone-18-pro-max": ("plateau-max", "#A6B8D1", "#90C1F2"),
    "iphone-duo": ("fold", "#283342", "#7E9DBF"),
    "iphone-15-pro": ("triple", "#aba69f", "#a39889"),
    "galaxy-s24": ("column", "#878197", "#83709e"),
    "iphone-15": ("double", "#bfd3c1", "#92b49d"),
    "pixel-8": ("bar", "#9fa99f", "#798e86"),
    "ipad-air-11-m2": ("tablet", "#a2b8c5", "#7099b8"),
    "iphone-14": ("double", "#a8bed5", "#829aba"),
    "signature": ("triple", "#71798a", "#426dba"),
}


def rgb(value):
    return np.array([int(value[i:i + 2], 16) / 255 for i in (1, 3, 5)])


def geometry(profile, front):
    """Coordinates are in body widths, with the image-facing plane at +z."""
    pro = profile in ("plateau", "plateau-max")
    folding = profile == "fold"
    height = {"tablet": 1.39, "fold": 117.8 / 84.1, "plateau": 150 / 71.9,
              "plateau-max": 163.4 / 78}.get(profile, 2.065)
    half = height / 2
    thickness = 0.034 if profile == "tablet" else 0.054
    corner = 0.073 if profile == "tablet" else 0.126
    width = 164.6 / 84.1 if folding and front else 1.
    if folding:
        thickness, corner = .031, .10
    objects = []

    def box(x, y, z, width, tall, depth, radius, bevel, material):
        objects.append([x, y, z, width / 2, tall / 2, depth / 2, radius, bevel, material])

    def cylinder(x, y, z, radius, depth, bevel, material):
        box(x, y, z, 2 * radius, 2 * radius, depth, radius, bevel, material)

    frame = ANODIZED if pro or folding else METAL
    box(0, 0, 0, width, height, thickness * 2, corner, .012, frame)
    if folding and not front:
        box(0, 0, -.064, 1., height, .061, corner, .012, frame)
        box(-.48, 0, -.031, .039, height - .1, .112, .019, .01, frame)
    # A darker, narrow seal shadows the edge of the bonded glass panel.
    box(0, 0, thickness, width - .015, height - .015, .008, corner - .007, .003, GASKET)
    for x, y, length in ((-.499, .40 * half, .175), (-.499, .17 * half, .16), (.499, .25 * half, .23)):
        box(x * width, y, -.002, .021, length * half, thickness * .67, .009, .006, frame)

    z = thickness + .006
    if front:
        inset = .065 if profile == "tablet" else .035
        screen = FOLD_DISPLAY if folding else PRO_DISPLAY if pro else SCREEN
        box(0, 0, z, width - inset, height - inset, .009, corner - inset * .49, .003, screen)
        if folding:
            return height, np.array(objects)
        cutout = .105 if profile in ("triple", "double") else .016
        if pro:
            cutout = .068
        if profile == "tablet":
            cylinder(.477, 0, z + .006, .007, .003, .001, SENSOR)
        else:
            box(0, half - .075, z + .005, 2 * cutout, .041, .006, .020, .002, GASKET)
            cylinder(cutout - .015, half - .075, z + .008, .009, .0025, .001, SENSOR)
        return height, np.array(objects)

    if pro or folding:
        box(0, 0, z, .977, height - .023, .012, corner - .008, .005, ANODIZED)
        panel_top = half - (.59 if pro else .31)
        panel_bottom = -half + .047
        box(0, (panel_top + panel_bottom) / 2, z + .004, .907, panel_top - panel_bottom,
            .012, .092, .004, CERAMIC)
    else:
        box(0, 0, z, .977, height - .023, .012, corner - .008, .005, BACK)
    base = z + .006
    if pro or folding:
        shelf_height = .513 if pro else .237
        box(0, half - shelf_height / 2 - .033, base + .017, .931, shelf_height,
            .074, .109, .034, PLATEAU)
        # Both Pro cameras share physical lens sizes. Their larger chassis changes the spacing.
        k = .95 if profile == "plateau-max" else 1.
        points = [(-.318, half - .165), (-.318, half - .165 - .234 * k),
                  (-.318 + .207 * k, half - .165 - .117 * k)]
        if folding:
            points = [(-.314, half - .151), (-.10, half - .151)]
        flash = (.349, half - (.143 if pro else .15))
        lens_z = base + .061
        if pro:
            cylinder(.349, half - .435, base + .054, .042, .012, .005, SENSOR)
            cylinder(.349, half - .29, base + .058, .010, .008, .003, GASKET)
    elif profile in ("triple", "double"):
        box(-.249, half - .260, base + .008, .427, .437, .035, .09, .015, ISLAND)
        points = [(-.342, half - .154), (-.342, half - .36), (-.153, half - .258)]
        if profile == "double":
            points = [(-.338, half - .160), (-.159, half - .347)]
        flash = (-.153, half - .119)
        lens_z = base + .037
    elif profile == "column":
        points = [(-.327, half - d) for d in (.152, .367, .583)]
        flash = (-.111, half - .245)
        lens_z = base + .015
    elif profile == "bar":
        box(0, half - .304, base + .017, .99, .218, .067, .034, .021, METAL)
        box(-.189, half - .30, base + .051, .395, .159, .012, .078, .005, GASKET)
        points = [(-.278, half - .300), (-.100, half - .300)]
        flash = (.299, half - .30)
        lens_z = base + .048
    else:
        points = [(-.38, half - .119)]
        flash = None
        lens_z = base + .010
    for x, y in points:
        radius = .066 if profile in ("bar", "tablet") else .09
        if pro:
            radius = .097 if profile == "plateau" else .091
        cylinder(x, y, lens_z, radius * 1.07, .035, .007, GASKET)
        cylinder(x, y, lens_z + .018, radius, .037, .009, RING)
        cylinder(x, y, lens_z + .039, radius * .88, .012, .004, HOUSING)
        cylinder(x, y, lens_z + .045, radius * .75, .005, .0019, OPTICS)
    if flash:
        x, y = flash
        flash_z = base + (.055 if profile == "bar" else .029 if profile in ("triple", "double") else .005)
        if pro or folding:
            flash_z = base + .055
        cylinder(x, y, flash_z, .034, .012, .004, RING)
        cylinder(x, y, flash_z + .007, .029, .004, .0015, FLASH)
        if profile == "triple":
            cylinder(x, half - .406, base + .03, .030, .010, .003, SENSOR)
    return height, np.array(objects)


@njit
def distance(x, y, z, geom):
    qx = abs(x - geom[0]) - (geom[3] - geom[6])
    qy = abs(y - geom[1]) - (geom[4] - geom[6])
    xy = hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - geom[6] + geom[7]
    zz = abs(z - geom[2]) - geom[5] + geom[7]
    return hypot(max(xy, 0), max(zz, 0)) + min(max(xy, zz), 0) - geom[7]


@njit
def shade(x, y, z, norm, eye, geom, metal, accent):
    nx, ny, nz = norm
    ex, ey, ez = eye
    # Two softboxes, a white vein and a lower graphite flag in the studio.
    lateral = max(0., -.51 * nx + .56 * ny + .65 * nz)
    viewing = max(nx * ex + ny * ey + nz * ez, 0)
    rx, ry = 2 * viewing * nx - ex, 2 * viewing * ny - ey
    u = rx + .27 * x
    v = ry + .13 * y
    strip = exp(-((u + .60 + .10 * v) / .26) ** 4)
    rim = exp(-((u - .63 + .14 * v) / .075) ** 2)
    top = exp(-((v - .62) / .21) ** 2)
    env = .14 + .67 * strip + .65 * rim + .29 * top
    grain = sin(x * 3141.7 + y * 141.3) * sin(y * 3120.9 - x * 88)
    material = int(geom[8])
    tint = metal.copy()
    if material == PRO_DISPLAY:
        # An original set of overlapping brushed-light ribbons on black glass.
        s, t = x / geom[3], y / geom[4]
        tint = accent * .047 + .013
        for lane in range(4):
            d = t + .97 - lane * .49 + .45 * s - .18 * s * s + .23 * sin(2.0 * s + .69 * lane)
            if d >= 0:
                gleam = exp(-d * 4.9)
                lip = exp(-((d - .005) / .009) ** 2)
                highlight = .29 + .64 * exp(-((s - .51 + .29 * lane) / .95) ** 2)
                for i in range(3):
                    tint[i] = .012 + (.095 + .86 * accent[i]) * gleam * highlight + .25 * lip
        return tint + .003 * grain
    if material == FOLD_DISPLAY:
        # An original landscape spans the hinge with one continuous display coordinate.
        s, t = x / geom[3], y / geom[4]
        sky = min(1., max(0., (t - .04) * 1.06))
        tint = np.array([.75 - .49 * sky, .65 - .30 * sky, .64 - .16 * sky])
        for ridge in range(6):
            summit = .165 - .102 * ridge + .081 * sin(3.6 * s + ridge * 2.01)
            summit += .046 * sin(12 * s + 1.6 * ridge) + .015 * sin(29 * s + ridge)
            if t < summit:
                depth = min(1., (summit - t) * (4.6 - .44 * ridge))
                slope = sin(19 * s + t * 5. + ridge) * .032 + sin(37 * s - t * 13. + ridge) * .013
                br = .585 - .073 * ridge - depth * .118 + slope
                tint = np.array([br * 1.04, br * .96, br * 1.11])
        dune = -.50 + .206 * sin(1.93 * s - .75) - .085 * s
        if t < dune:
            depth = min(1., (dune - t) * 2.46)
            striation = .010 * sin(230 * t - 43 * s + 13 * sin(2 * s)) + .007 * grain
            br = .51 - .32 * depth - .13 * (s + .5) + striation
            tint = np.array([br * 1.13, br * .99, br * 1.12])
        # A restrained hinge reflection and different softbox incidence on each half.
        return tint * (.90 + .10 * nz - .095 * exp(-(x / .023) ** 2))
    if material in (ANODIZED, CERAMIC, PLATEAU):
        left = exp(-((x + .48 + .29 * y) / .58) ** 2)
        studio = .63 + .24 * lateral + .20 * y + .15 * left
        if material == CERAMIC:
            studio *= .92
        if material == PLATEAU:
            studio *= .96
        shine = .09 * env + .11 * left
        # Rounded corners and the landing of the camera shelf pick up the softboxes.
        if material != CERAMIC:
            shine += (1. - nz * nz) * (.42 * strip + .56 * rim + .18 * top)
        for i in range(3):
            tint[i] = metal[i] * (studio + .007 * grain) + shine * (.40 + .60 * metal[i])
        if material == ANODIZED and abs(x) > .483 and abs(abs(y) - .70) < .006:
            tint *= .71
        return tint
    if material == SCREEN:
        # Three curved overlapping sheets of light traced in display UV space.
        t = (y - geom[1]) / geom[4]
        s = (x - geom[0]) / geom[3]
        curve = .67 * sin(1.72 * t + .73) + .20 * t
        p = s - curve
        band = exp(-abs(p + .12) * 2.35) * (.6 + .32 * cos(t * 2.4))
        ridge = exp(-((p + .12) / .024) ** 2) * .56
        edge = t + .28 - .71 * sin(1.38 * s + 1.04)
        secondary = exp(-abs(edge) * 4.7)
        glint = exp(-(edge / .022) ** 2)
        for i in range(3):
            tint[i] = .018 + accent[i] * (.10 + .69 * band + .54 * secondary)
            tint[i] += (.51 + .43 * accent[i]) * (ridge * .45 + .25 * glint) + .017 * strip
        return tint
    if material == BACK or material == ISLAND:
        # Broad illumination across satin glass with contact shadows near the perimeter.
        light = .83 + .13 * lateral + .08 * y - .035 * x
        rolloff = exp(-max(0., geom[3] - abs(x - geom[0])) * 15)
        island_shadow = 0.
        if material == BACK and y > .12:
            island_shadow = .046 * exp(-((x + .22) / .27) ** 4 - ((y - .76) / .31) ** 4)
        for i in range(3):
            tint[i] = metal[i] * (light - rolloff * .048 - island_shadow + .003 * grain)
            tint[i] += .08 * env + ((.045 * env - .022) if material == ISLAND else 0)
        return tint
    if material == METAL or material == RING:
        for i in range(3):
            tint[i] = metal[i] * (.20 + .16 * lateral) + (.68 + .21 * metal[i]) * env + .013 * grain
        # Thin polymer antenna breaks within the exposed side rail.
        if material == METAL and abs(x) > .486 and abs(abs(y) - .70) < .006:
            tint *= .72
        return tint
    if material == GASKET or material == HOUSING or material == SENSOR:
        base = .025 if material == GASKET else .043
        return np.array([base, base * 1.04, base * 1.13]) + env * (.13 if material == HOUSING else .07)
    if material == FLASH:
        pattern = .018 * sin((x - geom[0]) * 920) * sin((y - geom[1]) * 660)
        return np.array([.88, .865, .797]) + pattern
    # Concentric glass elements, aperture, coating reflections and a narrow crescent.
    dx, dy = (x - geom[0]) / geom[3], (y - geom[1]) / geom[4]
    r = hypot(dx, dy)
    ring = exp(-((r - .84) / .024) ** 2) + .76 * exp(-((r - .67) / .025) ** 2)
    glint = exp(-((dx + .33) ** 2 / .051 + (dy - .37) ** 2 / .030))
    purple = exp(-((dx - .17) ** 2 / .11 + (dy + .23) ** 2 / .033))
    aperture = .017 * exp(-((r - .25) / .045) ** 2)
    crescent = exp(-((r - .51) / .047) ** 2) * max(0., cos(atan2(dy, dx) + 1.23)) ** 4
    return np.array([.026 + .039 * ring + .061 * glint + .13 * purple,
                     .032 + .046 * ring + .22 * glint + .066 * purple,
                     .049 + .077 * ring + .33 * glint + .25 * purple]) + aperture + crescent * .16


@njit
def render_pixels(width, height, scale, center, right, up, eye, objects, metal, accent, fold_angle):
    result = np.zeros((height, width, 4), dtype=np.uint8)
    eps = .00016
    fold_cos, fold_sin = cos(fold_angle), sin(fold_angle)
    for row in range(height):
        for column in range(width):
            u, v = (column + .5 - width / 2) * scale, (height / 2 - row - .5) * scale
            point = center + right * u + up * v + eye * 2.
            travel = 0.
            hit = -1
            for _ in range(65):
                nearest, selected = 10., -1
                side = -1. if point[0] < 0 else 1.
                x = fold_cos * point[0] + side * fold_sin * point[2]
                y = point[1]
                z = -side * fold_sin * point[0] + fold_cos * point[2]
                for index in range(len(objects)):
                    obj = objects[index]
                    # A cheap bounding box test discards most of the small optics.
                    bound = max(abs(x - obj[0]) - obj[3], abs(y - obj[1]) - obj[4],
                                abs(z - obj[2]) - obj[5])
                    if bound >= nearest:
                        continue
                    d = distance(x, y, z, obj)
                    if d < nearest:
                        nearest, selected = d, index
                if nearest < eps:
                    hit = selected
                    break
                travel += nearest
                if travel > 4.:
                    break
                point -= eye * nearest
            if hit == -1:
                continue
            geom = objects[hit]
            normal = np.array([distance(x + eps, y, z, geom) - distance(x - eps, y, z, geom),
                               distance(x, y + eps, z, geom) - distance(x, y - eps, z, geom),
                               distance(x, y, z + eps, geom) - distance(x, y, z - eps, geom)])
            normal /= max(np.sqrt(np.sum(normal * normal)), .000001)
            nx, nz = normal[0], normal[2]
            normal[0] = nx * fold_cos - side * nz * fold_sin
            normal[2] = side * nx * fold_sin + nz * fold_cos
            color = shade(x, y, z, normal, eye, geom, metal, accent)
            for i in range(3):
                result[row, column, i] = int(min(1., max(0., color[i])) * 255 + .5)
            result[row, column, 3] = 255
    return result


def render(profile, front, finish, accent, yaw, pitch, roll, size=(620, 860), detail=False):
    height, objects = geometry(profile, front)
    yaw, pitch, roll = np.deg2rad([yaw, pitch, roll])
    eye = np.array([sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)])
    right = np.array([cos(yaw), 0., -sin(yaw)])
    up = np.cross(eye, right)
    right, up = right * cos(roll) + up * sin(roll), up * cos(roll) - right * sin(roll)
    center = np.array([-.23, height / 2 - .3, .07]) if detail else np.zeros(3)
    span = .97 if detail else height * 1.17
    fold_angle = np.deg2rad(24) if profile == "fold" and front else 0.
    pixels = render_pixels(size[0], size[1], span / size[1], center, right, up, eye,
                           objects, rgb(finish), rgb(accent), fold_angle)
    return Image.fromarray(pixels)


def save(image, filename):
    image.save(OUT / filename, format="WEBP", quality=90, method=6)


def fitted(image, width, height):
    """Trim transparent matting for the paired merchandising plate."""
    image = image.crop(image.getbbox())
    image.thumbnail((width, height), Image.Resampling.LANCZOS)
    return image


def generate(slug):
    profile, finish, accent = STUDIES[slug]
    signature = slug == "signature"
    size = (730, 1040) if signature else (640, 840)
    if profile == "tablet":
        size = (830, 840)
    if profile.startswith("plateau"):
        size = (820, 1100)
        back = render(profile, False, finish, accent, -20, 7, -9, size)
        front = render(profile, True, finish, accent, 14, 7, 3, size)
    elif profile == "fold":
        back = render(profile, False, finish, accent, -25, 9, -6, (820, 960))
        front = render(profile, True, finish, accent, -11, 19, -7, (1100, 820))
    else:
        back = render(profile, False, finish, accent, -16 if signature else -21, 5, -7 if signature else -4, size)
        front = render(profile, True, finish, accent, -16 if signature else 17, 5, -7 if signature else 3, size)
    save(front, slug + "-front.webp")
    save(back, slug + "-back.webp")
    if signature:
        detail = render(profile, False, finish, accent, -28, 22, -23, (930, 800), True)
        save(detail, "signature-detail.webp")
    elif profile == "fold":
        pair = Image.new("RGBA", (840, 680))
        open_device = fitted(front, 605, 462)
        closed_device = fitted(back, 278, 388)
        pair.alpha_composite(open_device, (185, 60))
        pair.alpha_composite(closed_device, (59, 227))
        save(pair, slug + "-pair.webp")
    else:
        pair = Image.new("RGBA", (840, 680))
        tablet = profile == "tablet"
        first = fitted(front, 520 if tablet else 380, 565)
        second = fitted(back, 520 if tablet else 380, 563)
        distance_between_centers = 194 if tablet else 165
        pair.alpha_composite(first, (420 + distance_between_centers // 2 - first.width // 2, 42))
        pair.alpha_composite(second, (420 - distance_between_centers // 2 - second.width // 2, 69))
        save(pair, slug + "-pair.webp")
    print(slug, flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slugs", nargs="*", help="Render only these catalogue slugs.")
    args = parser.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    for slug in args.slugs or STUDIES:
        generate(slug)
