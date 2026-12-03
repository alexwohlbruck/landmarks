/**
 * Bagger 285, bucket-wheel excavator, Garzweiler surface mine (Krupp / O&K,
 * in service January 1976): procedural, CC0-1.0, no textures.
 * bun generators/garzweiler-bagger-285.ts
 *
 * Writes models/garzweiler-bagger-285.glb (low) and
 * models/garzweiler-bagger-285.detail.glb (every truss panel, every rope
 * group, buckets, track wheels, gallery rails).
 *
 * Map frame: x right, y forward along the bucket-wheel boom, z up, metres.
 * Model north (+y) is turned to BEARING 133.1: the boom's grid azimuth
 * 135.07 (ETRS89 / UTM 32N) less the 1.97 degrees of meridian convergence.
 * Anchor: the slew axis, E 322816.2 N 5658572.2 = 6.471960 E, 51.051315 N.
 * z = 0 is the levelled pad, -34.9 m NHN in the surface model (the map's
 * terrain reads about -36 m there and falls 2-3 m across the machine).
 *
 * THE MACHINE MOVES. This is its pose and place on the survey date, 6 April
 * 2025, when it stood on the mine's workshop pad. Sentinel-2 scenes show the
 * pad empty in August 2025, in use by a machine in another pose in May 2026
 * and without a large excavator from August to 24 November 2026, so this is
 * a dated snapshot, not a permanent position.
 *
 * What makes it Bagger 285, and where each is seen
 * - Two portal masts, the rear one upright with a crane on its head, the
 *   front one raked forward over the boom, joined by a fan of ropes
 *   (Vasters 2018; orthophoto shadows; surface model).
 * - The 21.6 m wheel with 18 buckets, a pale cover on its left and the
 *   boom's belt frame open on its right (Vasters 2018; orthophoto).
 * - Open trusses: the boom, and a counterweight arm rising backwards to a
 *   winch house with a second crane (Vasters 2018; surface model).
 * - The straight, parallel-chord connecting bridge to a separate loading
 *   unit. Bagger 288, its near twin, has an arched bridge instead.
 * - Twelve crawler tracks, four on one side and eight on the other, under
 *   a faceted body crowded with cabins and the round slewing decks above it
 *   (orthophoto; surface model; Vasters 2018).
 * - The white and red maker's panels on the right of the counterweight arm.
 *   The panels are plain: the signs are not the landmark, so no lettering.
 *
 * Evidence
 * - Digital orthophoto (DOP10, 0.10 m), tiles flown 2025-04-06, and the
 *   image-based surface model bDOM50 (tile bdom50_32322_5658_1_nw_2025,
 *   same flight, 0.5 m): Geobasis NRW, dl-de/zero-2-0. Both show this very
 *   pose. The survey does not name the machine. It is identified as 285 by
 *   its straight bridge with the rail along part of the top, as in the 2018
 *   photo that shows the number; the bridge and the 2022 bench given for
 *   288 fit the other machine of this size in the same survey.
 * - Published: in service 15 January 1976, stationary counterweight arm,
 *   moving boom, travelling bridge and belt loader (KuLaDig BKM-20102005,
 *   LVR, dl-de/by-2-0). 92 m high, 210 m long, undercarriage 45 m wide, 12
 *   crawlers, wheel 21.6 m, 18 buckets (de.wikipedia "Schaufelradbagger").
 * - Photos:
 *   "Bagger 285 Tagebau Garzweiler DE 2018.jpg", Clemens Vasters, CC BY 2.0
 *     (whole machine, right side, from above: the main reference; colours)
 *     https://commons.wikimedia.org/wiki/File:Bagger_285_Tagebau_Garzweiler_DE_2018.jpg
 *   "Rheinbraun 287.JPG", Alf van Beem, CC0 (sister machine, left side: the
 *     wheel cover, mast lattice; a different maker, so not for details)
 *     https://commons.wikimedia.org/wiki/File:Rheinbraun_287.JPG
 *   "Garzweiler Night.jpg", ImCh, public domain (Bagger 258 at night: work
 *     lamps in pools of light)
 *     https://commons.wikimedia.org/wiki/File:Garzweiler_Night.jpg
 * - Sentinel-2 L2A scenes, 2024-2026 (contains modified Copernicus Sentinel
 *   data): only for whether the pad was occupied.
 * - OSM (ODbL): no building within 200 m, so nothing is replaced.
 * - Look-only (NC licences, nothing measured from them): "Bagger 285", Lars
 *   Veldscholte, CC BY-NC-SA 2.0, flickr 45847537991 (rear quarter), and
 *   "Bucket-wheel excavator 'Bagger 285'", Frank Kehren, CC BY-NC-ND 2.0,
 *   flickr 8353879446 (right side). They agree with the parts below; none
 *   rests on them alone.
 *
 * Measured (orthophoto and surface model): the plan of the arm, boom,
 * winch house, wheel, decks, visible tracks, bridge and loader; heights of
 * the rear mast (75.5, crane 81), front mast (67), winch house (46-48.5),
 * rear crane (55), arm (38-42), boom (30-20), bridge top (19-25), loader
 * deck (15) and shed (6.8); the bridge's direction. The tip of the mast
 * crane's jib is from its shadow and agrees with the published 92 m.
 * Check: the High LOD's tops against the surface model, where both stand
 * over 3 m, differ by a median of 1.3 m; a quarter differ by more than 4 m,
 * many of them at gaps in the open trusses.
 *
 * Estimated: lower chords of the boom, arm and bridge, from the photo; the
 * inner four of the eight-track row, hidden under the decks (the 45 m width
 * and the visible pitch fix them); the bridge's hinge, hidden under the arm;
 * the loader's crawlers and everything under its deck; deck thicknesses;
 * member sizes, drawn heavier than real. The lamps' positions and the pools
 * of light are estimated, after Bagger 258.
 *
 * Doubts: the wheel's top is 20.6 m in the surface model, which puts its
 * foot a metre below the pad; it is raised to stand on z = 0. The left side
 * is drawn from above and from the sister machine, with no maker's panels
 * because no photo used shows any. On the map's terrain the foot of the
 * loader's chute is up to 0.57 m under the ground. The mobile cranes, scaffolding towers and
 * parts laid out for the overhaul are not modelled.
 */
import { Part, type V3 } from './mesh'
import { bead } from './bridge-kit'
import { PALETTE, finish } from './palette'
import { writeModel } from './london-buckingham-palace'

export const ID = 'garzweiler-bagger-285'
export const BEARING = 133.1

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
const mix = (a: V3, b: V3, t: number): V3 => add(a, mul(sub(b, a), t))

/** A quad wound to face `out`. */
function facing(p: Part, q: V3[], out: V3) {
  if (dot(crs(sub(q[1], q[0]), sub(q[2], q[0])), out) >= 0) p.quad(q[0], q[1], q[2], q[3])
  else p.quad(q[3], q[2], q[1], q[0])
}

/** A straight member `w` wide and `h` deep, its depth turned towards `up`. */
function beam(p: Part, A: V3, B: V3, w: number, h = w, caps = false, up: V3 = [0, 0, 1]) {
  const d = nrm(sub(B, A))
  let s = crs(d, up)
  if (Math.hypot(...s) < 1e-3) s = crs(d, [0, 1, 0])
  s = nrm(s)
  const t = crs(s, d)
  const ring = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(c, add(mul(s, (i * w) / 2), mul(t, (j * h) / 2))))
  const a = ring(A), b = ring(B)
  const outs = [mul(t, -1), s, t, mul(s, -1)]
  for (let i = 0; i < 4; i++) facing(p, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], outs[i])
  if (caps) {
    facing(p, a, mul(d, -1))
    facing(p, b, d)
  }
}

/** A box on the axes, closed above and below, its top edges chamfered by `c`. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c = 0) {
  const ring = (i: number, z: number): V3[] => [[x0 + i, y0 + i, z], [x1 - i, y0 + i, z], [x1 - i, y1 - i, z], [x0 + i, y1 - i, z]]
  p.loft(c ? [ring(0, z0), ring(0, z1 - c), ring(c, z1)] : [ring(0, z0), ring(0, z1)])
  p.cap(ring(c, z1), true)
  p.cap(ring(0, z0), false)
}

/** A round deck or drum on (x, y), from z0 to z1, its radius r0 to r1. */
function drum(p: Part, x: number, y: number, r0: number, r1: number, z0: number, z1: number, n: number) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * (i + 0.5)) / n
    return [x + r * Math.cos(a), y + r * Math.sin(a), z]
  })
  p.loft([ring(r0, z0), ring(r1, z1)])
  p.cap(ring(r1, z1), true)
  p.cap(ring(r0, z0), false)
}

/** A convex profile in the (a, z) plane, extruded across from b0 to b1. */
function extrude(p: Part, profile: [number, number][], at: (a: number, b: number, z: number) => V3, b0: number, b1: number) {
  const near = profile.map(([a, z]) => at(a, b0, z)), far = profile.map(([a, z]) => at(a, b1, z))
  const across = nrm(sub(far[0], near[0]))
  const c = mul(near.reduce((s, q) => add(s, q), [0, 0, 0] as V3), 1 / near.length)
  const n = near.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const m = sub(mul(add(near[i], near[j]), 0.5), c)
    facing(p, [near[i], near[j], far[j], far[i]], m)
  }
  for (const [ring, out] of [[near, mul(across, -1)], [far, across]] as [V3[], V3][]) {
    const ok = dot(crs(sub(ring[1], ring[0]), sub(ring[2], ring[0])), out) >= 0
    for (let i = 1; i < n - 1; i++) ok ? p.tri(ring[0], ring[i], ring[i + 1]) : p.tri(ring[0], ring[i + 1], ring[i])
  }
}

type Parts = { steel: Part; dark: Part; roof: Part; trim: Part; red: Part; lamp: Part }

/**
 * A pair of side trusses with their cross members. `top(t, s)` and
 * `bot(t, s)` give the chords at t from 0 to 1 on side s (-1 or 1).
 */
function girder(
  p: Part,
  top: (t: number, s: number) => V3,
  bot: (t: number, s: number) => V3,
  n: number,
  o: { chord: number; web: number; posts: boolean; lateral: boolean; bottom?: boolean },
) {
  for (const s of [-1, 1]) {
    beam(p, top(0, s), top(1, s), o.chord, o.chord, true)
    beam(p, bot(0, s), bot(1, s), o.chord, o.chord, true)
    for (let i = 0; i <= n; i++) {
      const t = i / n
      if (o.posts || i === 0 || i === n) beam(p, bot(t, s), top(t, s), o.web)
      if (i < n) {
        const u = (i + 1) / n
        if (i % 2) beam(p, top(t, s), bot(u, s), o.web)
        else beam(p, bot(t, s), top(u, s), o.web)
      }
    }
  }
  for (let i = 0; i <= n; i++) {
    beam(p, top(i / n, -1), top(i / n, 1), o.web)
    if (o.bottom) beam(p, bot(i / n, -1), bot(i / n, 1), o.web)
    if (o.lateral && i < n) {
      const s = i % 2 ? 1 : -1
      beam(p, top(i / n, s), top((i + 1) / n, -s), o.web * 0.8)
    }
  }
}

/** One crawler: length along `at`'s first axis, `w` wide, with a fender over it. */
function track(P: Parts, at: (a: number, b: number, z: number) => V3, len: number, w: number, detail: boolean) {
  const h = 3.0, k = len / 2
  extrude(P.dark, [[-k + 1.4, 0], [k - 1.4, 0], [k, 1.0], [k, 1.9], [k - 1.3, h], [-k + 1.3, h], [-k, 1.9], [-k, 1.0]], at, -w / 2, w / 2)
  // The sloped cover plates that show as four pale points in the photo.
  extrude(P.steel, [[-k + 2.2, h], [k - 2.2, h], [k - 4.2, h + 0.9], [-k + 4.2, h + 0.9]], at, -w / 2 + 0.2, w / 2 - 0.2)
  if (!detail) return
  for (const side of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const a = -k + 2 + (i * (len - 4)) / 5
      const ring: [number, number][] = Array.from({ length: 8 }, (_, q) => [a + 0.7 * Math.cos((q * Math.PI) / 4), 1.05 + 0.7 * Math.sin((q * Math.PI) / 4)])
      extrude(P.steel, ring, at, (side * w) / 2, side * (w / 2 + 0.18))
    }
}

function undercarriage(P: Parts, detail: boolean) {
  const { steel, dark, roof } = P
  const n = detail ? 24 : 12
  // Tracks run across the boom: four on the right, eight on the left.
  for (const y of [-10.1, -4.0, 1.9, 8.0]) track(P, (a, b, z) => [15.6 + a, y + b, z], 15.4, 3.8, detail)
  for (const y of [-20.7, -14.8, -8.9, -3.0, 3.0, 8.4, 13.9, 19.8]) track(P, (a, b, z) => [-7.7 + a, y + b, z], 15.4, 3.8, detail)
  // Bogie beams over each group of four, and the arms in to the ring.
  for (const [x, y] of [[15.4, -1.05], [-7.7, -11.85], [-7.7, 11.3]]) {
    box(steel, x - 2.3, x + 2.3, y - 10, y + 10, 3.2, 5.4, 0.4)
    box(steel, x - 3.2, x + 3.2, y - 3.6, y + 3.6, 5.4, 8.2, 0.5)
  }
  // The lower body is faceted; only the slewing decks above it are round.
  drum(steel, 0, 0.5, 11.5, 14.6, 5.6, 8.2, 8)
  drum(steel, 0, 0.5, 14.6, 13.6, 8.2, 12, 8)
  drum(roof, 0, 0.5, 17, 17, 12, 12.6, 8)
  // Switch houses and cabins crowd the lower deck.
  for (const [x0, x1, y0, y1, z1] of [[9.4, 14.8, -6.4, -1.4, 16.4], [9.8, 14.2, 2.2, 6.6, 15.4], [-15.2, -10.4, -6.4, 0.8, 16], [-14.6, -9.8, 2.2, 7, 14.8], [-5, 4.4, 10.6, 14.8, 16.2], [-4.4, 2, -14.6, -10, 15]]) {
    box(steel, x0, x1, y0, y1, 12.6, z1)
    if (detail) box(roof, x0 - 0.3, x1 + 0.3, y0 - 0.3, y1 + 0.3, z1, z1 + 0.4)
  }
  // Raking struts from the lower deck to the round gallery.
  if (detail) for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4, c = Math.cos(a), k = Math.sin(a)
    beam(steel, [15 * c, 0.5 + 15 * k, 12.6], [11 * c, 0.5 + 11 * k, 17], 0.8)
  }
  // The white cable reel on the right.
  const reel: [number, number][] = Array.from({ length: detail ? 14 : 8 }, (_, i) => [1.2 + 1.9 * Math.cos((2 * Math.PI * i) / (detail ? 14 : 8)), 20 + 1.9 * Math.sin((2 * Math.PI * i) / (detail ? 14 : 8))])
  extrude(P.trim, reel, (a, b, z) => [b, a, z], 10, 11.4)
  drum(steel, 0, 0.5, 9.6, 9.6, 12.6, 16.9, n)
  drum(roof, 0, 0.5, 12.4, 12.4, 16.9, 17.5, n)
  drum(steel, 0, 0.5, 10.2, 10.2, 17.5, 22.1, n)
  drum(roof, 0, 0.5, 11.8, 11.8, 22.1, 22.8, n)
  box(dark, 7, 9.6, -3.4, -0.2, 22.8, 26.4, 0.2)
  box(dark, 7, 9.6, 1.6, 4.4, 22.8, 25.6, 0.2)
  // The chute that drops spoil through the slew axis to the bridge's hinge.
  beam(steel, [0, -8, 9.6], [5.6, -25, 9.2], 4.4, 1.8, true)
  if (!detail) return
  for (const [r, z] of [[12.3, 17.5], [11.7, 22.8]] as [number, number][]) {
    const at = (i: number): V3 => [r * Math.cos((2 * Math.PI * (i + 0.5)) / n), 0.5 + r * Math.sin((2 * Math.PI * (i + 0.5)) / n), z]
    for (let i = 0; i < n; i++) {
      const a = at(i), b = at(i + 1), up: V3 = [0, 0, 1.1]
      beam(roof, add(a, up), add(b, up), 0.14)
      beam(roof, a, add(a, up), 0.12)
    }
  }
}

const X = 6.3 // half the distance between the side frames of arm, masts and boom

function superstructure(P: Parts, detail: boolean) {
  const { steel, dark, roof, trim, red } = P
  // The plate girders that carry the masts, the arm and the boom.
  for (const s of [-1, 1]) box(steel, s * X - 0.8, s * X + 0.8, -13, 10, 23, 27.2, 0.3)
  box(steel, -X, X, -12.5, -8.5, 22.8, 26.6, 0.2)
  box(steel, -X, X, 4.5, 8.5, 22.8, 25.8, 0.2)
  box(dark, -3.4, 3.4, -8.5, 4.5, 22.8, 25.2, 0.3)

  // Counterweight arm: upper chord measured, lower chord from the photo.
  const armTop = (t: number, s: number): V3 => [s * X, -12 - 28 * t, 37.8 + 4.2 * t]
  const armBot = (t: number, s: number): V3 => [s * X, -11 - 34 * t, 27 + 9.6 * t]
  const n = detail ? 5 : 4
  girder(steel, armTop, armBot, n, { chord: detail ? 1 : 1.15, web: detail ? 0.6 : 0.75, posts: detail, lateral: true, bottom: detail })
  // The electrical house inside the arm, its flat roof at 36.7 m.
  box(dark, -5.2, 5.2, -34, -12.5, 33.6, 36.4)
  box(roof, -5.5, 5.5, -36, -12, 36.4, 36.9)

  // Winch house and counterweight.
  extrude(steel, [[-59.2, 39.6], [-57.5, 37.2], [-45, 36.4], [-38.5, 41.8], [-38.5, 43.8], [-59.2, 43.8]], (a, b, z) => [b, a, z], -6.9, 6.9)
  box(roof, -8, 8, -59.4, -38, 43.8, 44.3)
  box(dark, -6.6, 6.6, -49.2, -45.4, 44.3, 46.6, 0.3)
  box(roof, -6.6, 6.6, -59.2, -55.8, 44.3, 46.3, 0.3)
  const sides = detail ? 16 : 8
  for (const [x0, x1] of [[-6, -1], [1, 6]]) {
    const ring: [number, number][] = Array.from({ length: sides }, (_, i) => [-52.6 + 2.1 * Math.cos((2 * Math.PI * i) / sides), 46.4 + 2.1 * Math.sin((2 * Math.PI * i) / sides)])
    extrude(dark, ring, (a, b, z) => [b, a, z], x0, x1)
  }
  for (const s of [-1, 1]) {
    box(steel, Math.min(s * 6.9, s * 9.6), Math.max(s * 6.9, s * 9.6), -58.4, -51.4, 37.8, 40.6)
    box(trim, Math.min(s * 6.9, s * 10.3), Math.max(s * 6.9, s * 10.3), -59, -51, 40.6, 41.1)
  }
  // Its crane: the post reaches 55 m at the very tail.
  drum(steel, 0, -60.2, 1.5, 1.2, 43.4, 50.5, 8)
  drum(dark, 0, -60.2, 1.9, 1.9, 50.5, 52.6, 8)
  beam(steel, [0, -60.2, 52.4], [-4.2, -54.6, 56.4], 1, 1, true)
  beam(steel, [0, -60.2, 41.5], [0, -58.5, 41.5], 3, 3, true)

  // Maker's panels on the right of the arm.
  const px = X + 0.75
  box(trim, px, px + 0.35, -38, -27, 36.6, 40.6)
  box(red, px, px + 0.35, -26, -20.8, 31.2, 34.6)
  box(trim, px, px + 0.35, -20.8, -15.2, 31.2, 34.6)
  box(trim, px, px + 0.35, -23.4, -18.4, 29.6, 31.2)

  // Rear mast: two legs, braced across, with a deep plated head.
  const rear = (z: number, s: number): V3 => [s * X, -9, z]
  for (const s of [-1, 1]) {
    beam(steel, rear(26, s), rear(75, s), 1.7, 2.5, true, [0, 1, 0])
    // The struts down to the boom hinge and back to the arm.
    beam(steel, [s * X, -8.2, 37.6], [s * X, 8.6, 25.6], 1.2, 1.2)
    beam(steel, [s * X, -9.8, 33.5], [s * X, -16, 29], 0.8, 0.8)
  }
  const levels = detail ? [27.5, 36.5, 45.5, 54.5, 64] : [27.5, 39.5, 51.5, 64]
  for (let i = 0; i < levels.length; i++) {
    beam(steel, rear(levels[i], -1), rear(levels[i], 1), 0.8)
    if (i + 1 < levels.length) {
      beam(steel, rear(levels[i], -1), rear(levels[i + 1], 1), 0.6)
      beam(steel, rear(levels[i], 1), rear(levels[i + 1], -1), 0.6)
    }
  }
  box(dark, -X, X, -10.6, -7.2, 64, 74.6, 0.4)
  box(dark, -7, 7, -11.6, -6, 74.6, 75.5, 0.2)
  for (const s of [-1, 1]) beam(dark, [s * 5, -7, 75], [s * 5, -13, 75.4], 1.4, 1, true)
  for (const z of [71, 67.3, 63.6]) for (const s of [-1, 1]) box(roof, Math.min(s * 7.1, s * 8.6), Math.max(s * 7.1, s * 8.6), -12, -6, z, z + 0.4)
  drum(steel, 0, -4.6, 1.6, 1.3, 71, 78.4, 8)
  drum(dark, 0, -4.6, 2, 2, 78.4, 81, 8)
  beam(steel, [0, -4.6, 80.4], [4.8, -7.2, 91.6], 1, 1, true)

  // Front mast, raked forward 41 degrees, with its tilted head.
  const front = (t: number, s: number): V3 => [s * X, 8.4 + 26.4 * t, 25.6 + 38.6 * t]
  const along = nrm(sub(front(1, 1), front(0, 1)))
  const face: V3 = [0, along[2], -along[1]]
  for (const s of [-1, 1]) beam(steel, front(0, s), front(1, s), 1.6, 2.2, true, face)
  const bays = detail ? 6 : 4
  for (let i = 1; i <= bays; i++) {
    const t0 = (i - 1) / bays * 0.88 + 0.06, t1 = i / bays * 0.88 + 0.06
    beam(steel, front(t0, -1), front(t0, 1), 0.65)
    beam(steel, front(t0, i % 2 ? -1 : 1), front(t1, i % 2 ? 1 : -1), 0.6)
    if (detail) beam(steel, front(t0, i % 2 ? 1 : -1), front(t1, i % 2 ? -1 : 1), 0.4)
  }
  const head = (a: number, f: number): V3 => add(add([0, 34.4, 63.6], mul(along, a)), mul(face, f))
  beam(dark, add(head(-1.2, 0), [-7.4, 0, 0]), add(head(-1.2, 0), [7.4, 0, 0]), 3.4, 5.4, true, along)
  beam(roof, add(head(2, 0.3), [-7.7, 0, 0]), add(head(2, 0.3), [7.7, 0, 0]), 4.2, 0.7, true, along)

  ropes(P, detail)
  boom(P, detail)
}

/** The stays and hoist ropes, about twice their real thickness. */
function ropes({ dark, steel }: Parts, detail: boolean) {
  const r = detail ? 0.26 : 0.5
  const rope = (p: Part, a: V3, b: V3, w = r) => beam(p, a, b, w)
  for (const s of [-1, 1]) {
    // Back stays, from two levels of the rear mast's head to the winch house.
    for (const dx of detail ? [-0.45, 0.45] : [0]) {
      rope(steel, [s * 6.6 + dx, -10.8, 73], [s * 5.8 + dx, -45, 44.6])
      rope(steel, [s * 6.6 + dx, -10.8, 66], [s * 5.8 + dx, -40, 44.6])
    }
    // Hoist ropes between the two heads.
    const fan = detail ? [1.2, 2.2, 3.2, 4.2, 5.2] : [2, 5]
    fan.forEach((x, i) => rope(dark, [s * x, -7.2, 74 - (i % 3) * 2.2], [s * x, 34.2, 65.6 - (i % 3) * 0.9], detail ? 0.2 : 0.4))
    // Stays from the front mast to the boom, just behind the wheel.
    for (const dx of detail ? [-0.6, -0.2, 0.2, 0.6] : [-0.35, 0.35]) rope(steel, [s * 6.9 + dx, 36.4, 63.2], [s * 6.5 + dx, 56.6, 20.4], detail ? 0.24 : 0.42)
  }
  // One hoist rope each side from the winch drums up to the head.
  if (detail) for (const x of [-3.5, 3.5]) rope(dark, [x, -51, 48.2], [x, -10.8, 74], 0.2)
}

const WHEEL: V3 = [-0.5, 67.5, 10.85]

function boom(P: Parts, detail: boolean) {
  const { steel, dark, roof, trim } = P
  // Upper chord as measured, 30 m falling to 20 m; lower chord 5.5 m below.
  const top = (t: number, s: number): V3 => [s * X, 13 + 45 * t, 29.4 - 9.4 * t]
  const bot = (t: number, s: number): V3 => [s * X, 9 + 49 * t, 25 - 11.4 * t]
  girder(steel, top, bot, detail ? 8 : 5, { chord: detail ? 0.85 : 1.05, web: detail ? 0.5 : 0.7, posts: detail, lateral: true, bottom: detail })
  for (const s of [-1, 1]) beam(steel, [s * X, 8.4, 25.4], top(0, s), 0.9)
  // The belt, on its deck between the trusses.
  beam(dark, [0.6, 6, 26.2], [0.6, 59, 15.6], 4.6, 0.9, true)
  beam(roof, [5, 10, 25.6], [5, 57, 14.8], 1.5, 0.3, true)

  // The frame the stays hold, and the arms on to the wheel's hub.
  beam(steel, [-7.2, 56.6, 19.8], [7.4, 56.6, 19.8], 1.4, 1.4, true)
  for (const s of [-1, 1]) beam(steel, [s * X, 56.6, 13.2], [s * X, 56.6, 20.6], 1.2, 1.2, true)
  box(steel, 1.6, 3.4, 55, 58, 18, 21.2, 0.3)
  const hi = (k: number) => mix([6.8, 56.6, 13.6], [6.4, 74, 9.8], k), lo = (k: number) => mix([6.8, 56.6, 10], [6.4, 71.5, 6.4], k)
  beam(steel, [6.8, 56.6, 20], [6.4, 69, 11.2], 1.3, 1.3, true)
  beam(steel, hi(0), hi(1), 1.1, 1.1, true)
  beam(steel, lo(0), lo(1), 1.1, 1.1, true)
  beam(steel, lo(1), hi(1), 1)
  beam(steel, lo(0), [6.8, 56.6, 20], 1.1)
  beam(steel, [6.8, 49, 21], [6.8, 56.6, 13.6], 0.9)
  const nf = detail ? 6 : 4
  for (let i = 0; i < nf; i++) beam(steel, i % 2 ? hi(i / nf) : lo(i / nf), i % 2 ? lo((i + 1) / nf) : hi((i + 1) / nf), detail ? 0.55 : 0.7)
  // The left arm, mostly behind the cover.
  beam(steel, [-X, 57, 14], [-3.2, 69, 10.8], 1.1, 1.6, true)
  // Belt frame and drive on the wheel's right.
  beam(roof, [5.1, 59.5, 14.8], [5.1, 74.4, 12.8], 2.3, 1.1, true)
  beam(dark, [2.9, 59.5, 13.2], [2.9, 73.5, 11.4], 1.6, 1.4, true)
  extrude(steel, [[63.6, 8.4], [70.6, 8], [71.4, 10.4], [70.2, 13], [64.4, 13.4]], (a, b, z) => [b, a, z], 2.2, 5.6)
  // The pale cover over the wheel's left, folded as in the surface model.
  extrude(trim, [[59.8, 10.2], [59.8, 17.6], [62, 18.8], [69, 18.2], [73.2, 16], [73.2, 12.4], [70, 10]], (a, b, z) => [b, a, z], -8.4, -3.6)
  extrude(dark, [[58.6, 9.6], [66, 9], [70, 10], [59.8, 10.2]], (a, b, z) => [b, a, z], -7.8, -3.8)
  // Drivers' cabs, hung outside the boom behind the wheel, one each side.
  for (const s of [-1, 1]) {
    const z = s > 0 ? 10.4 : 11
    const a = s * 8.6, b = s * 12.4
    box(steel, Math.min(a, b), Math.max(a, b), 54.6, 58.8, z, z + 3, 0.2)
    box(trim, Math.min(a, b) - 0.3, Math.max(a, b) + 0.3, 54.2, 59.2, z + 3, z + 3.5)
    beam(steel, [s * X, 56.6, z + 2], [s * 9, 56.6, z + 2], 0.8)
  }
  wheel(P, detail)
}

/** The bucket wheel, 21.6 m across its 18 buckets, turned 5 degrees in plan. */
function wheel({ steel, dark }: Parts, detail: boolean) {
  const yaw = (5 * Math.PI) / 180
  // a: along the boom, b: across it, z: up, all from the hub.
  const at = (a: number, b: number, z: number): V3 => [
    WHEEL[0] + b * Math.cos(yaw) + a * Math.sin(yaw), WHEEL[1] + a * Math.cos(yaw) - b * Math.sin(yaw), WHEEL[2] + z,
  ]
  const n = detail ? 36 : 18
  const P = (r: number, i: number, b: number): V3 => at(r * Math.cos((2 * Math.PI * i) / n), b, r * Math.sin((2 * Math.PI * i) / n))
  const out = (i: number): V3 => sub(P(1, i + 0.5, 0), P(0, i + 0.5, 0))
  const axis = nrm(sub(at(0, 1, 0), at(0, 0, 0)))
  const w = 1.5
  for (let i = 0; i < n; i++) {
    const j = i + 1
    facing(dark, [P(9.2, i, -w), P(9.2, j, -w), P(9.2, j, w), P(9.2, i, w)], out(i))
    facing(dark, [P(6.6, i, -w), P(6.6, j, -w), P(6.6, j, w), P(6.6, i, w)], mul(out(i), -1))
    for (const s of [-1, 1]) facing(steel, [P(6.6, i, s * w), P(6.6, j, s * w), P(9.2, j, s * w), P(9.2, i, s * w)], mul(axis, s))
  }
  // The closed cone inside the rim, and the hub.
  for (let i = 0; i < n; i++)
    for (const s of [-1, 1]) facing(dark, [P(1.6, i, s * 1.3), P(1.6, i + 1, s * 1.3), P(6.7, i + 1, s * 0.5), P(6.7, i, s * 0.5)], mul(axis, s))
  const hub: [number, number][] = Array.from({ length: 10 }, (_, i) => [1.8 * Math.cos((i * Math.PI) / 5), 1.8 * Math.sin((i * Math.PI) / 5)])
  extrude(steel, hub, at, -2.6, 5)
  // Buckets: broad wedges that rise to a cutting lip, nearly touching.
  for (let i = 0; i < 18; i++) {
    const A = (2 * Math.PI * (i + 0.5)) / 18
    const polar = (r: number, da: number): [number, number] => [r * Math.cos(A + da), r * Math.sin(A + da)]
    const lip = detail ? [polar(10.8, 0.07), polar(10.5, 0.11)] : [polar(10.8, 0.09)]
    extrude(dark, [polar(9, -0.16), polar(10.1, -0.15), ...lip, polar(9, 0.11)], at, -2.1, 2.1)
  }
}

// The bridge, in its own axes: u along it from near the slew axis, v to its
// right (seen looking out to the loader). Read off the survey.
const B0: V3 = [-9.14, -14.56, 0], BU: V3 = [0.8468, -0.5319, 0], BV: V3 = [-0.5319, -0.8468, 0]
const br = (u: number, v: number, z: number): V3 => [B0[0] + BU[0] * u + BV[0] * v, B0[1] + BU[1] * u + BV[1] * v, z]
const mid = (u: number) => -0.6 - (1.05 * (u - 17)) / 102
const topZ = (u: number) => 18.9 + ((25 - 18.9) * (u - 25)) / 88

function bridge(P: Parts, detail: boolean) {
  const { steel, dark, roof } = P
  const H = 3.3, D = 5.3
  const top = (t: number, s: number): V3 => { const u = 25 + 88 * t; return br(u, mid(u) + s * H, topZ(u)) }
  const bot = (t: number, s: number): V3 => { const u = 23 + 92 * t; return br(u, mid(u) + s * H, topZ(u) - D) }
  girder(steel, top, bot, detail ? 16 : 8, { chord: detail ? 0.7 : 0.9, web: detail ? 0.42 : 0.6, posts: detail, lateral: detail, bottom: detail })
  for (const s of [-1, 1]) {
    // The portal down to the hinge, and the pointed outer end.
    beam(steel, top(0, s), br(18, mid(18) + s * H, 8.6), 0.9)
    beam(steel, bot(0, s), br(18, mid(18) + s * H, 8.6), 0.8)
    beam(steel, top(1, s), br(119, mid(119) + s * H, 20.4), 0.7)
    beam(steel, bot(1, s), br(119, mid(119) + s * H, 20.4), 0.8)
  }
  beam(steel, br(18, mid(18) - H, 8.6), br(18, mid(18) + H, 8.6), 1.4, 1.4, true)
  beam(steel, br(119, mid(119) - H, 20.4), br(119, mid(119) + H, 20.4), 1.2, 1.2, true)
  beam(steel, br(113, mid(113) - H, 25.6), br(113, mid(113) + H + 2.4, 25.6), 0.9, 1.2, true)
  // The deck over the inner half, and the belt inside.
  beam(roof, br(25, mid(25) + 0.4, 19.2), br(69, mid(69) + 0.4, topZ(69) + 0.3), 4.4, 0.35, true)
  beam(dark, br(20, mid(20), 13.4), br(116, mid(116), topZ(116) - D + 0.6), 3.6, 0.8, true)
  // The travelling belt carriage slung below.
  const c0 = (t: number, s: number): V3 => { const u = 46 + 60 * t; return br(u, mid(u) + s * 2.7, topZ(u) - D - 0.9) }
  const c1 = (t: number, s: number): V3 => { const u = 46 + 60 * t; return br(u, mid(u) + s * 2.7, topZ(u) - D - 3.5) }
  if (detail) girder(dark, c0, c1, 14, { chord: 0.4, web: 0.28, posts: true, lateral: false, bottom: true })
  else beam(dark, mix(c0(0, 0), c1(0, 0), 0.5), mix(c0(1, 0), c1(1, 0), 0.5), 5.2, 1.8, true)
  beam(roof, br(48, mid(48), topZ(48) - D - 2.4), br(104, mid(104), topZ(104) - D - 2.4), 2.6, 0.4, true)
  // The cable gallery beside the top chord, which 285 has and 288 lacks.
  const rail = (u: number, z: number) => br(u, mid(u) + H + 2.2, topZ(u) + z)
  beam(roof, rail(62, 0), rail(92, 0), 1.8, 0.35, true)
  beam(steel, rail(62, 2), rail(92, 2), detail ? 0.3 : 0.45, undefined, true)
  for (let i = 0; i <= 5; i++) beam(steel, rail(62 + 6 * i, 0), rail(62 + 6 * i, 2), detail ? 0.25 : 0.4)
  for (const u of [62, 77, 92]) beam(steel, br(u, mid(u) + H, topZ(u)), rail(u, 0), 0.5)
}

function loader(P: Parts, detail: boolean) {
  const { steel, dark, roof, trim } = P
  // Its own axes are turned 20 degrees from the bridge's; (p, q) from the pivot.
  const th = (-20 * Math.PI) / 180, C = 112.5, V = -0.6
  const at = (a: number, b: number, z: number): V3 => br(C + a * Math.cos(th) - b * Math.sin(th), V + a * Math.sin(th) + b * Math.cos(th), z)
  const block = (p: Part, a0: number, a1: number, b0: number, b1: number, z0: number, z1: number) =>
    beam(p, at(a0, (b0 + b1) / 2, (z0 + z1) / 2), at(a1, (b0 + b1) / 2, (z0 + z1) / 2), b1 - b0, z1 - z0, true)
  const [px, py] = br(C, V, 0)
  const n = detail ? 20 : 10
  for (const b of [-6, 6]) track(P, (a, w, z) => at(a, b + w, z), 14, 3.2, detail)
  block(steel, -6, 6, -7.5, 7.5, 3.4, 6)
  block(steel, -4.8, 4.8, -5, 5, 6, 8.4)
  drum(steel, px, py, 5.6, 7, 8.4, 13.9, n)
  drum(roof, px, py, 11, 11, 13.9, 14.8, detail ? 20 : 8)
  block(dark, -3.4, 3.4, -3.6, 3.6, 14.8, 18.6)
  // Switchgear platform, and the pale-roofed cable shed opposite.
  block(steel, -9, 0.4, -14.6, -7.6, 2.6, 4.9)
  block(steel, 11.2, 18.6, -9.6, 1.6, 1.6, 2.6)
  block(dark, 12.6, 17, -7.6, -0.4, 2.6, 5.2)
  block(roof, 10.6, 19, -10, 2, 6.3, 6.9)
  for (const a of [11.2, 18.4]) for (const b of [-9.4, 1.4]) beam(steel, at(a, b, 1.6), at(a, b, 6.3), 0.5)
  block(steel, 5, 12, -6.5, -2, 2.6, 4.4)
  // The short discharge arm, its cab, and the chute over the conveyor.
  const tip = br(120, 14.6, 9.4)
  beam(steel, br(114, 4, 13.2), br(119.5, 13.5, 13.2), 5, 2.2, true)
  beam(trim, br(117.4, 9.2, 16), br(119.6, 12, 16), 3, 2.6, true)
  beam(dark, add(tip, [0, 0, 3.4]), tip, 4, 4.4, true)
  extrude(steel, [[-3.8, 0.8], [3.8, 0.8], [3.6, 2.6], [1.8, 8.6], [-1.8, 8.6], [-3.6, 2.6]], (a, b, z) => [tip[0] + a * BU[0] + b * BV[0], tip[1] + a * BU[1] + b * BV[1], z], -2.6, 2.6)
  extrude(dark, [[-4.6, 0], [4.6, 0], [4.2, 0.8], [-4.2, 0.8]], (a, b, z) => [tip[0] + a * BU[0] + b * BV[0], tip[1] + a * BU[1] + b * BV[1], z], -1.6, 1.6)
  if (!detail) return
  // The gooseneck cable guide over the cab.
  const neck = [br(112, 8.5, 14.8), br(113, 10, 18.6), br(116, 13.2, 18.8), br(117.2, 14.6, 16), br(117.2, 14.8, 8)]
  for (let i = 1; i < neck.length; i++) beam(dark, neck[i - 1], neck[i], 0.9, 0.9, true)
}

/** Work lamps, after the night photo of Bagger 258. */
function lamps({ lamp }: Parts, detail: boolean) {
  const spots: V3[] = [
    [5, 33, 60], [-5, 33, 60], [7.9, -9, 70], [-7.9, -9, 70], [0, -4.6, 81.4],
    [8.4, -58, 44.8], [-8.4, -58, 44.8], [8.2, -40, 44.8], [-8.2, -40, 44.8],
    [10.5, 59.6, 13.2], [-10.5, 59.6, 13.8], [7.4, 57, 21], [-7.4, 57, 21], [6.6, 72, 12.6],
  ]
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4
    spots.push([16.1 * Math.cos(a), 0.5 + 16.1 * Math.sin(a), 13.4])
    if (i % 2) spots.push([12.6 * Math.cos(a), 0.5 + 12.6 * Math.sin(a), 18.3])
  }
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
    const t = 0.15 + 0.22 * i
    spots.push([s * (X + 0.7), 9 + 49 * t, 26 - 11.4 * t])
  }
  for (const u of [34, 50, 66, 82, 98]) spots.push(br(u, mid(u) - 3.9, topZ(u) - 4.4))
  spots.push(br(108, 8, 15.6), br(120, -4, 15.6), br(104, -5, 15.6), br(118.6, 10.6, 18))
  for (const s of detail ? spots : spots.filter((_, i) => i % 2 === 0)) bead(lamp, s, detail ? 0.38 : 0.5, !detail)
}

/** Pools of work light: round the decks, at the wheel, on the winch deck and the loader. */
function workLight(p: V3, n: V3) {
  const pool = (c: V3, r: number, k: number) => k * Math.max(0, 1 - Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) / r)
  const lit = Math.max(pool([0, 0, 12], 32, 1.5), pool([0, 64, 12], 24, 1.3), pool([0, -50, 44], 20, 0.9), pool(br(113, 0, 11), 24, 1.2))
  return Math.min(1, lit * (n[2] > 0.7 ? 0.6 : 1))
}

function build(detail: boolean) {
  const P: Parts = { steel: new Part(), dark: new Part(), roof: new Part(), trim: new Part(), red: new Part(), lamp: new Part() }
  undercarriage(P, detail)
  superstructure(P, detail)
  bridge(P, detail)
  loader(P, detail)
  lamps(P, detail)
  // The blue-grey paint of the 2018 photo, lifted to the palette's lightness.
  const steel = { ...finish('bagger-steel', 0x87939c), floodlight: workLight }
  const dark = { ...finish('bagger-charcoal', 0x5a6068), floodlight: workLight }
  writeModel('Bagger 285', ID, [
    { part: P.steel, material: steel },
    { part: P.dark, material: dark },
    { part: P.roof, material: PALETTE.roof },
    { part: P.trim, material: PALETTE.trim },
    { part: P.red, material: finish('bagger-panel-red', 0xb5544f) },
    { part: P.lamp, material: finish('lamp', 0xc9ccc8) },
  ], {}, detail ? 40000 : 8000, detail ? `${ID}.detail` : ID)
}

if (import.meta.main) {
  build(false)
  build(true)
}
