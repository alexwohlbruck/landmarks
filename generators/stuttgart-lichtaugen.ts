/**
 * The light eyes of the underground through-station in Stuttgart
 * (ingenhoven associates): the glazed scoops on its roof and the three
 * glazed entrance shells.
 *
 * One roof carries them all, so they are one structure; the square, the roof
 * and the hall below are not modelled. x runs along the hall (compass 121.2).
 *
 * Sources (OpenStreetMap contributors, ODbL: the ring ways 1176123192-236,
 * 1186645306-314 and 1504433017-020, shells 1436880709, 1441537673 and
 * 1574262408), and:
 * - "DOM1, DGM1, LoD2, DOP20", LGL-BW (2026), www.lgl-bw.de (Datenlizenz Deutschland - Namensnennung - Version 2.0)
 * - "S21 Panorama 2026-04 b", Mussklprozz (CC BY-SA 4.0)
 * - "S21 Panorama 2026-04 c", Mussklprozz (CC BY-SA 4.0)
 * - "S21 Panorama 2026-04 a", Mussklprozz (CC BY-SA 4.0)
 * - "S21 Lichtauge 2026-04 b", Mussklprozz (CC BY-SA 4.0)
 * - "S21 Lichtauge 2026-04", Mussklprozz (CC BY-SA 4.0)
 * - "S21 Gitterschale 2026-04 b", Mussklprozz (CC BY-SA 4.0)
 * - "S21 Gitterschale 2026-04 a", Mussklprozz (CC BY-SA 4.0)
 * - "S21 Bahnhofsturm 2026-04", Mussklprozz (CC BY-SA 4.0)
 * - "S21-Eingangskuppel-pjt2", Pjt56 (CC BY 4.0)
 * - "S21-Eingangskuppel", Pjt56 (CC BY 4.0)
 * - "Stuttgart-21 Lichtkuppeln", RudolfSimon (CC BY-SA 4.0)
 * - "Stuttgart 21 construction site with crane 2026", Mike is Michi (CC BY-SA 4.0)
 *
 * Measured: places and sizes (OSM, checked on DOP20). From photos of April
 * 2026: the scoop, its rim, dark ribbed skirt, side panes and grille; the
 * shells' triangulated lattice, arch and recessed post-and-beam front.
 * Estimated from the photos: crest 5 m over the deck, shells 11 to 11.5 m
 * over their floor. DOM1 is no help, it shows the bare concrete collars.
 * Doubtful: the four westernmost eyes. DOP20 shows two of them as low round
 * domes without the raised back; the other two were under a site tent and are
 * taken to be the same. The shell at the tower was still a bare lattice in
 * 2026 and is shown glazed like the other two.
 *
 * Night: the eyes and shells glow, lit from the hall below, as on the dusk
 * aerial by DB Projekt Stuttgart-Ulm on seele.com/project/stuttgart-21-stuttgart-germany
 * (all rights reserved: looked at only, not copied). So the glazing is `window`.
 *
 * The map's terrain is still the building pit, up to 13 m below and not
 * level, so each eye and shell stands level on its own drum, cut to the
 * ground point by point. On the finished square the collars are 0.8 m high.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
/** Per eye: east, north, kind (0 scoop, 1 low dome), the highest ground under it and the ground at 28 points round its foot, from due east anticlockwise; metres over 200 m a.s.l., Mapterhorn. */
const EYES: [number, number, number, number, number[]][] = [
  [194.4, 16.3, 0, 40.9, [40.8, 40.8, 40.7, 40.4, 40.1, 39.8, 39.3, 38.9, 38.5, 38.1, 37.7, 37.4, 37.2, 37.1, 37.0, 37.0, 37.0, 37.1, 37.4, 37.6, 38.0, 38.4, 38.8, 39.2, 39.6, 40.0, 40.4, 40.6]],
  [195.9, -18.6, 0, 41.7, [41.5, 41.6, 41.4, 41.1, 40.6, 40.2, 39.9, 39.5, 39.2, 38.9, 38.7, 38.7, 38.7, 38.7, 38.7, 38.8, 39.0, 39.3, 39.7, 40.1, 40.4, 40.8, 40.8, 40.9, 41.0, 41.1, 41.3, 41.4]],
  [165.6, -2.3, 0, 36.9, [36.0, 35.7, 35.4, 35.1, 34.6, 34.2, 33.8, 33.6, 33.5, 33.5, 33.5, 33.6, 33.8, 34.1, 34.5, 34.9, 35.4, 35.8, 36.2, 36.5, 36.7, 36.8, 36.8, 36.8, 36.5, 36.3, 36.3, 36.2]],
  [164.1, 33.6, 0, 39.1, [36.4, 36.8, 37.3, 37.7, 38.2, 38.8, 38.9, 39.0, 38.9, 38.7, 38.3, 37.8, 37.3, 36.7, 36.1, 35.5, 34.9, 34.4, 34.2, 34.1, 34.1, 34.1, 34.3, 34.5, 34.9, 35.2, 35.5, 35.9]],
  [134.8, 14.4, 0, 35.5, [33.1, 33.3, 33.7, 34.1, 34.5, 34.9, 35.2, 35.3, 35.5, 35.4, 35.3, 35.1, 34.8, 34.5, 34.1, 33.7, 33.4, 33.3, 33.3, 33.6, 33.8, 34.1, 34.1, 34.0, 33.8, 33.5, 33.1, 33.1]],
  [136.5, -20.9, 0, 39.9, [37.9, 37.4, 37.0, 36.8, 36.8, 36.8, 36.7, 36.7, 36.7, 36.7, 36.8, 37.0, 37.3, 37.6, 37.9, 38.3, 38.7, 39.0, 39.4, 39.6, 39.8, 39.9, 39.8, 39.6, 39.5, 39.1, 38.8, 38.3]],
  [106.0, -4.2, 0, 36.5, [34.7, 34.3, 33.9, 33.6, 33.6, 33.6, 33.8, 34.0, 34.2, 34.2, 34.0, 33.8, 33.8, 33.8, 34.0, 34.4, 34.9, 35.3, 35.7, 36.0, 36.2, 36.4, 36.5, 36.4, 36.1, 35.8, 35.5, 35.1]],
  [104.2, 31.5, 0, 39.8, [37.4, 37.7, 38.1, 38.5, 38.8, 39.2, 39.5, 39.7, 39.8, 39.6, 39.5, 39.2, 38.9, 38.6, 38.4, 38.1, 37.7, 37.4, 37.1, 36.8, 36.6, 36.5, 36.5, 36.5, 36.5, 36.6, 36.8, 37.0]],
  [74.9, 11.9, 0, 37.5, [36.0, 36.3, 36.6, 36.8, 37.1, 37.3, 37.4, 37.4, 37.5, 37.3, 37.1, 36.8, 36.5, 36.1, 35.8, 35.5, 35.2, 35.0, 34.9, 34.9, 34.9, 34.9, 34.9, 35.0, 35.1, 35.2, 35.4, 35.6]],
  [76.1, -23.6, 0, 39.9, [37.3, 36.8, 36.3, 36.0, 35.6, 35.4, 35.2, 35.0, 34.9, 34.9, 34.9, 35.2, 35.6, 36.1, 36.7, 37.4, 38.0, 38.7, 39.2, 39.6, 39.9, 39.8, 39.7, 39.5, 39.2, 38.7, 38.1, 37.7]],
  [45.2, -7.5, 0, 34.6, [34.3, 34.3, 34.4, 34.4, 34.4, 34.4, 34.4, 34.5, 34.5, 34.5, 34.6, 34.6, 34.6, 34.6, 34.6, 34.6, 34.6, 34.6, 34.6, 34.6, 34.5, 34.5, 34.5, 34.4, 34.4, 34.4, 34.4, 34.4]],
  [43.5, 28.3, 0, 40.4, [37.9, 38.3, 38.6, 39.1, 39.5, 40.0, 40.2, 39.6, 39.1, 38.2, 37.2, 36.0, 35.3, 34.8, 34.8, 34.7, 34.7, 34.7, 34.8, 35.1, 35.5, 35.7, 35.9, 36.1, 36.4, 36.7, 37.1, 37.5]],
  [-15.9, -10.2, 0, 35.6, [35.3, 35.3, 35.3, 35.3, 35.4, 35.4, 35.4, 35.4, 35.4, 35.5, 35.5, 35.5, 35.6, 35.6, 35.6, 35.6, 35.6, 35.6, 35.6, 35.5, 35.5, 35.4, 35.4, 35.4, 35.4, 35.4, 35.3, 35.3]],
  [-17.6, 25.6, 0, 40.6, [36.9, 37.2, 37.6, 38.2, 38.8, 39.5, 40.2, 40.6, 40.4, 40.2, 39.8, 39.4, 38.9, 38.3, 37.8, 37.3, 36.8, 36.5, 36.4, 36.3, 36.1, 36.1, 36.1, 36.1, 36.2, 36.4, 36.5, 36.7]],
  [-47.0, 6.3, 0, 37.3, [35.7, 35.7, 35.7, 35.9, 36.3, 36.6, 36.9, 37.1, 37.3, 37.2, 37.0, 36.8, 36.4, 36.1, 36.1, 36.0, 36.0, 36.0, 36.0, 35.9, 35.9, 35.9, 35.9, 35.8, 35.8, 35.8, 35.8, 35.7]],
  [-45.4, -29.0, 0, 37.4, [35.9, 35.9, 35.9, 35.9, 35.9, 35.9, 35.9, 36.0, 36.0, 36.1, 36.1, 36.1, 36.2, 36.2, 36.2, 36.2, 36.2, 36.2, 36.3, 36.8, 37.3, 37.3, 36.8, 36.2, 35.9, 35.9, 35.9, 35.9]],
  [-76.7, -12.4, 0, 36.5, [36.2, 36.2, 36.2, 36.2, 36.2, 36.3, 36.3, 36.3, 36.4, 36.4, 36.4, 36.5, 36.5, 36.5, 36.5, 36.5, 36.5, 36.5, 36.4, 36.4, 36.4, 36.3, 36.3, 36.3, 36.2, 36.2, 36.2, 36.2]],
  [-78.4, 23.1, 0, 40.7, [39.0, 39.3, 39.6, 40.0, 40.3, 40.4, 40.6, 40.5, 40.3, 40.0, 39.4, 38.9, 38.2, 37.6, 37.1, 36.9, 36.7, 36.7, 36.7, 36.8, 36.9, 37.1, 37.3, 37.6, 37.8, 38.1, 38.4, 38.7]],
  [-105.9, 3.7, 0, 37.0, [36.7, 36.7, 36.7, 36.8, 36.8, 36.8, 36.8, 36.9, 36.9, 36.9, 36.9, 36.9, 37.0, 37.0, 37.0, 36.9, 36.9, 36.9, 36.9, 36.9, 36.8, 36.8, 36.8, 36.8, 36.7, 36.7, 36.7, 36.7]],
  [-106.0, -31.8, 0, 37.1, [36.6, 36.6, 36.7, 36.7, 36.7, 36.8, 36.8, 36.8, 36.8, 36.9, 37.0, 37.0, 37.0, 37.1, 37.1, 37.0, 36.9, 36.9, 36.9, 36.8, 36.8, 36.8, 36.8, 36.7, 36.7, 36.6, 36.6, 36.6]],
  [-139.3, 20.6, 0, 40.1, [37.1, 37.1, 37.1, 37.1, 37.1, 37.7, 38.7, 39.9, 39.6, 38.1, 37.3, 37.3, 37.3, 37.4, 37.4, 37.4, 37.4, 37.3, 37.3, 37.3, 37.3, 37.2, 37.2, 37.2, 37.1, 37.1, 37.1, 37.1]],
  [14.0, 9.1, 0, 35.2, [34.9, 34.9, 34.9, 34.9, 34.9, 34.9, 34.9, 35.0, 35.0, 35.1, 35.1, 35.1, 35.1, 35.2, 35.2, 35.1, 35.1, 35.1, 35.1, 35.1, 35.0, 35.0, 34.9, 34.9, 34.9, 34.9, 34.9, 34.9]],
  [15.6, -26.3, 0, 38.7, [34.8, 34.8, 34.8, 34.8, 34.8, 34.8, 34.9, 34.9, 35.0, 35.0, 35.0, 35.1, 35.1, 35.1, 35.1, 35.1, 35.1, 35.2, 35.7, 37.4, 38.4, 38.6, 38.7, 37.8, 36.3, 35.0, 34.8, 34.8]],
  [-197.9, 17.1, 1, 40.6, [39.1, 39.2, 39.5, 39.7, 40.0, 40.3, 40.5, 40.6, 40.5, 40.5, 40.3, 40.3, 40.3, 40.3, 40.2, 40.0, 39.9, 39.6, 39.4, 39.2, 38.9, 38.8, 38.7, 38.6, 38.7, 38.7, 38.8, 38.9]],
  [-196.5, -18.4, 1, 38.2, [37.9, 37.9, 37.9, 38.0, 38.0, 38.0, 38.0, 38.1, 38.1, 38.1, 38.2, 38.2, 38.2, 38.2, 38.1, 38.1, 38.1, 38.1, 38.1, 38.1, 38.0, 38.0, 38.0, 38.0, 38.0, 38.0, 37.9, 37.9]],
  [-167.0, 0.7, 1, 37.8, [37.5, 37.5, 37.5, 37.5, 37.5, 37.6, 37.6, 37.6, 37.6, 37.7, 37.7, 37.8, 37.8, 37.8, 37.8, 37.8, 37.8, 37.7, 37.7, 37.7, 37.6, 37.6, 37.6, 37.5, 37.5, 37.5, 37.5, 37.5]],
  [-165.3, -35.2, 1, 38.7, [37.5, 37.5, 37.5, 37.5, 37.5, 37.6, 37.6, 37.6, 37.7, 37.7, 37.9, 37.9, 37.9, 38.0, 38.0, 38.0, 38.0, 38.2, 38.3, 38.4, 38.5, 38.6, 38.5, 38.2, 37.9, 37.7, 37.5, 37.5]],
]
/** Shells: middle of the open front, axis (1 east, -1 west, 0 north), half width, depth, plan exponent, crest height over the floor, floor, ground round the foot and along the front. */
type Shell = { c: P2; dir: number; W: number; L: number; e: number; H: number; set: number; deck: number; foot: number[]; front: number[] }
const SHELLS: Shell[] = [
  { c: [-153.7, -15.9], dir: 1, W: 14, L: 36, e: 2.6, H: 11.5, set: 6.5, deck: 38.7, foot: [37.4, 37.3, 37.3, 37.2, 37.2, 37.1, 37.1, 37.1, 37.0, 37.0, 37.0, 37.0, 37.0, 36.9, 36.9, 36.9, 37.0, 37.0, 37.0, 37.0, 37.0, 37.1, 37.1, 37.1, 37.2, 37.2, 37.3, 37.4, 37.4], front: [37.5, 37.5, 37.4, 37.5, 37.5, 37.4, 37.5, 37.4, 37.4, 37.5, 37.5] },
  { c: [289.2, 21], dir: -1, W: 14, L: 33.1, e: 2.6, H: 11.5, set: 4.5, deck: 40.0, foot: [37.9, 38.0, 38.0, 38.1, 38.1, 38.1, 38.0, 38.0, 38.4, 39.2, 39.3, 39.3, 39.4, 39.4, 39.3, 39.2, 39.1, 38.9, 37.9, 37.8, 37.8, 37.8, 38.1, 38.2, 38.2, 38.1, 38.0, 37.9, 37.9], front: [37.9, 37.8, 37.9, 37.8, 37.9, 37.8, 37.8, 37.9, 37.9, 37.9, 37.9] },
  { c: [28.2, -63.2], dir: 0, W: 15.4, L: 17.2, e: 2.2, H: 11.0, set: 5.5, deck: 42.6, foot: [41.3, 41.3, 41.4, 41.3, 41.3, 41.3, 41.3, 41.3, 41.4, 41.4, 41.4, 41.4, 41.4, 41.5, 41.5, 41.5, 41.6, 41.6, 41.7, 41.8, 41.8, 41.8, 41.9, 41.9, 41.9, 41.9, 41.8, 41.8, 41.7], front: [41.7, 42.0, 42.0, 41.9, 41.8, 41.7, 41.6, 41.7, 41.7, 41.8, 41.7] },
]
/** Level of y = 0: the lowest foot. */
const SINK = 0.3, BASE = 33.1 - SINK

/** Rounds the shading over edges flatter than `deg`, so curved glass and drums read as curves (and share vertices). */
function smooth(part: Part, deg: number) {
  const { pos, nrm } = part, at = new Map<string, number[]>(), flat = nrm.slice(), lim = Math.cos(deg * Math.PI / 180)
  const area = (t: number) => { const p = (k: number) => pos.slice(t * 9 + k * 3, t * 9 + k * 3 + 3), [a, b, c] = [p(0), p(1), p(2)], u = b.map((x: number, i: number) => x - a[i]), v = c.map((x: number, i: number) => x - a[i]); return Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) }
  const w = Array.from({ length: pos.length / 9 }, (_: unknown, t: number) => area(t))
  for (let i = 0; i < pos.length; i += 3) { const k = [0, 1, 2].map((j: number) => Math.round(pos[i + j] * 500)).join(); const l = at.get(k); if (l) l.push(i); else at.set(k, [i]) }
  for (const l of at.values()) for (const i of l) {
    const n = [0, 0, 0]
    for (const j of l) if (flat[i] * flat[j] + flat[i + 1] * flat[j + 1] + flat[i + 2] * flat[j + 2] >= lim) for (let q = 0; q < 3; q++) n[q] += flat[j + q] * w[Math.floor(j / 9)]
    const d = Math.hypot(n[0], n[1], n[2]) || 1
    for (let q = 0; q < 3; q++) nrm[i + q] = Math.round(n[q] / d * 1e4) / 1e4
  }
}

function build(detail: boolean) {
  const concrete = new Part(), dark = new Part(), frame = new Part(), glass = new Part()
  const P = (x: number, y: number, h: number): V3 => [x, y, h - BASE]
  const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  const up = (a: V3, d: number): V3 => [a[0], a[1], a[2] + d]
  /** A strip between two rings of points, outside to the right when both run anticlockwise. */
  const strip = (p: Part, lo: V3[], hi: V3[], closed = true) => { const n = lo.length; for (let k = 0; k < (closed ? n : n - 1); k++) { const j = (k + 1) % n; p.quad(lo[k], lo[j], hi[j], hi[k]) } }
  /** A rib lying on a surface: a low ridge along a-b, w wide, h high along n; seen from outside. */
  const rib = (p: Part, a: V3, b: V3, w: number, h: number, n: V3, caps = 0) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], c: V3 = [d[1] * n[2] - d[2] * n[1], d[2] * n[0] - d[0] * n[2], d[0] * n[1] - d[1] * n[0]], l = Math.hypot(c[0], c[1], c[2])
    const s = c.map((x: number) => x / l * w / 2) as V3, t = n.map((x: number) => x * h) as V3
    const q = (o: V3, g: number, e: number): V3 => [o[0] + s[0] * g + t[0] * e, o[1] + s[1] * g + t[1] * e, o[2] + s[2] * g + t[2] * e]
    p.quad(q(a, 1, 0), q(b, 1, 0), q(b, 0, 1), q(a, 0, 1)); p.quad(q(a, 0, 1), q(b, 0, 1), q(b, -1, 0), q(a, -1, 0))
    if (caps & 1) p.tri(q(a, 1, 0), q(a, 0, 1), q(a, -1, 0)); if (caps & 2) p.tri(q(b, -1, 0), q(b, 0, 1), q(b, 1, 0))
  }
  const normal = (a: V3, b: V3, c: V3): V3 => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(n[0], n[1], n[2]); return n.map((x: number) => x / l) as V3 }

  // ---- the eyes ------------------------------------------------------------------------
  const n = detail ? 28 : 14
  for (const [cx, cy, kind, top, ground] of EYES) {
    const D = top - 0.05, R = kind ? 9.4 : 10.35, COL = D + 0.8, step = 28 / n
    const ang = (k: number) => k / n * 2 * Math.PI
    const ring = (r: number, h: (k: number) => number): V3[] => Array.from({ length: n }, (_: unknown, k: number) => P(cx + r * Math.cos(ang(k)), cy + r * Math.sin(ang(k)), h(k)))
    // foot: concrete down to the ground, the dark collar above
    strip(concrete, ring(R, (k: number) => (detail ? ground[k] : Math.min(ground[k * step], ground[(k * step + 1) % 28], ground[(k * step + 27) % 28])) - SINK), ring(R, () => D))
    strip(dark, ring(R, () => D), ring(R, () => COL))
    const IN = detail ? R - 0.35 : R
    if (detail) strip(dark, ring(R, () => COL), ring(IN, () => COL))
    // the glass: its rim runs level round the south-east and climbs to a crest in the north-west
    const ox = kind ? 0 : 1.55, ax = kind ? 8.1 : 7.9, ay = kind ? 8.1 : 8.15, LO = D + 1.05, HI = kind ? LO : D + 5.0, bulge = 1.5
    const rimH = (c: number) => LO + (HI - LO) * (Math.max(0, Math.min(1, (1 - c) / 2)) ** 4.5)
    const rim = (k: number, d: number): V3 => { const c = Math.cos(ang(k)), s = Math.sin(ang(k)); return P(cx + ox + (ax + d) * c, cy + (ay + d) * s, rimH(c)) }
    const surf = (x: number, y: number): V3 => P(cx + ox + x * ax, cy + y * ay, kind ? LO + bulge * (1 - x * x - y * y) : rimH(x) + (HI - LO) * (((1 - x) / 2) ** 1.3 - ((1 - x) / 2) ** 4.5) * Math.max(0, 1 - y * y / (1 - x * x + 1e-6))) // x, y in the unit disc
    const rhos = detail ? [1, 0.74, 0.44] : [1, 0.55]
    const G = rhos.map((r: number) => Array.from({ length: n }, (_: unknown, k: number) => surf(r * Math.cos(ang(k)), r * Math.sin(ang(k)))))
    for (let i = 0; i < G.length - 1; i++) strip(glass, G[i], G[i + 1])
    const last = G[G.length - 1], c0 = surf(0, 0); for (let k = 0; k < n; k++) glass.tri(last[k], last[(k + 1) % n], c0)
    // rim band, then the dark ribbed skirt down to the collar
    const B = Array.from({ length: n }, (_: unknown, k: number) => rim(k, 0.4)), A = Array.from({ length: n }, (_: unknown, k: number) => up(rim(k, 0), detail ? 0.1 : 0))
    strip(frame, B.map((v: V3) => up(v, detail ? 0.1 : 0)), A)
    if (detail) strip(frame, A.map((v: V3) => up(v, -0.12)).reverse(), [...A].reverse())
    const foot = ring(IN, () => COL), M = foot.map((v: V3, k: number) => { const q = mix(v, B[k], 0.5); return up(q, -0.13 * (B[k][2] - v[2])) }), E = B.map((v: V3) => up(v, detail ? 0.1 : 0))
    if (!detail) { strip(dark, foot, E); continue }
    strip(dark, foot, M)
    for (let k = 0; k < n; k++) { // glazed panes along the flanks, dark metal behind the crest
      const j = (k + 1) % n, c = Math.cos((ang(k) + ang(k + 1)) / 2), pane = !kind && c < 0.05 && c > -0.9
      ;(pane ? glass : dark).quad(M[k], M[j], E[j], E[k])
      const nr = normal(foot[k], foot[j], M[k])
      // no ribs where the rim all but touches the collar
      if (!kind && Math.cos(ang(k)) < 0.75) { rib(dark, foot[k], M[k], 0.2, 0.12, nr, 3); rib(dark, M[k], E[k], 0.2, 0.1, normal(M[k], M[j], E[k]), 2) }
      if (pane) rib(dark, M[j], M[k], 0.24, 0.12, nr) // rail under the panes
      if (!kind && c <= -0.9) for (const q of [0.3, 0.6]) rib(dark, mix(M[j], E[j], q), mix(M[k], E[k], q), 0.16, 0.14, normal(M[k], M[j], E[k])) // louvres
    }
    // glazing bars, along and across the slope
    const N = 11, S = 5
    for (let i = 1; i < N; i++) for (const across of [false, true]) {
      const f = -1 + 2 * i / N, half = Math.sqrt(1 - f * f) * 0.985
      for (let s = 0; s < S; s++) {
        const t0 = -half + 2 * half * s / S, t1 = -half + 2 * half * (s + 1) / S, w = 0.06
        const a = across ? surf(f, t0) : surf(t0, f), b = across ? surf(f, t1) : surf(t1, f), q = (v: V3, g: number): V3 => across ? [v[0] + g, v[1], v[2] + 0.1] : [v[0], v[1] + g, v[2] + 0.1]
        if (across) dark.quad(q(a, w), q(b, w), q(b, -w), q(a, -w)); else dark.quad(q(a, -w), q(b, -w), q(b, w), q(a, w))
      }
    }
  }

  // ---- the entrance shells -----------------------------------------------------------------
  for (const S of SHELLS) {
    /** Own axes: t from the front to the round end, y across; phi runs clockwise, from y = +W round the end to y = -W. */
    const at = (t: number, y: number, h: number): V3 => S.dir ? P(S.c[0] + S.dir * t, S.c[1] + S.dir * y, h) : P(S.c[0] - y, S.c[1] + t, h)
    const m = detail ? 32 : 14, pw = 2 / S.e
    const plan = (f: number): P2 => [Math.max(0, Math.sin(f)) ** pw * S.L, Math.sign(Math.cos(f)) * Math.abs(Math.cos(f)) ** pw * S.W]
    const zs = (r: number) => S.deck + S.H * Math.max(0, 1 - r ** 2.2) ** 0.56
    /** Where the ray at phi leaves the front arch, set back by d. */
    const cut = (f: number, d: number) => { const [T, Y] = plan(f); let a = 0, b = 1; for (let i = 0; i < 40; i++) { const r = (a + b) / 2; if (r * T - (S.set + d) * (1 - (r * Y / S.W) ** 2) > 0) b = r; else a = r } return (a + b) / 2 }
    // Rays spread evenly partly round the plan, partly along the front arch, whose feet would else be cut off short
    const phis = Array.from({ length: m + 1 }, (_: unknown, k: number) => { const e = k / m * Math.PI, y = Math.cos(e) * S.W; if (k === 0 || k === m) return e; let a = 0, b = Math.PI; for (let i = 0; i < 40; i++) { const f = (a + b) / 2; if (cut(f, 0) * plan(f)[1] > y) a = f; else b = f } return (e + a) / 2 }), phi = (k: number) => phis[k]
    const on = (k: number, r: number, d = 0): V3 => { const [T, Y] = plan(phi(k)); return at(r * T, r * Y, zs(r) + d) }
    const rows = detail ? 6 : 3
    const rr = (k: number, i: number) => { const c = cut(phi(k), 0); return c + (1 - c) * Math.sin(i / rows * Math.PI / 2) ** 0.9 }
    const G = Array.from({ length: rows + 1 }, (_: unknown, i: number) => Array.from({ length: m + 1 }, (_: unknown, k: number) => on(k, rr(k, i))))
    for (let i = 0; i < rows; i++) for (let k = 0; k < m; k++) {
      const a = G[i][k], b = G[i][k + 1], c = G[i + 1][k + 1], d = G[i + 1][k] // a, b nearer the crest
      const tri = (x: V3, y: V3, z: V3) => { if (normal(x, y, z).every((q: number) => Number.isFinite(q))) glass.tri(x, y, z) }
      if ((i + k) % 2) { tri(d, a, c); tri(a, b, c) } else { tri(d, a, b); tri(d, b, c) }
      if (!detail || (i < 4 && (k === 0 || k === m - 1))) continue // at the feet of the arch the rows close up to its edge
      const bar = (x: V3, y: V3, z: V3, caps = 0) => { const g = normal(x, y, z), l = Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); if (l > 0.3 && g.every((q: number) => Number.isFinite(q))) rib(frame, x, y, 0.18, 0.13, g, caps) }
      if (i) bar(a, b, d)
      if (k) bar(d, a, c, i ? 0 : 2)
      if ((i + k) % 2) bar(a, c, d, i ? 0 : 1); else bar(b, d, a, i ? 0 : 1)
    }
    // the arch: a pale edge, a soffit back to the glazed front wall, the wall
    const back = detail ? 1.3 : 0.9, th = 0.35
    const inn = Array.from({ length: m + 1 }, (_: unknown, k: number) => on(k, cut(phi(k), back), -th)), edge = Array.from({ length: m + 1 }, (_: unknown, k: number) => on(k, cut(phi(k), 0), -th))
    for (let k = 1; k < m; k++) if (inn[k][2] < S.deck - BASE) inn[k][2] = S.deck - BASE
    for (const q of [inn, edge]) for (const k of [0, m]) q[k][2] = S.deck - BASE
    for (let k = 1; k < m; k++) edge[k][2] = Math.max(S.deck - BASE, edge[k][2])
    strip(frame, edge, G[0], false); strip(frame, inn, edge, false)
    const floor = inn.map((v: V3): V3 => [v[0], v[1], S.deck - BASE])
    strip(glass, floor, inn, false)
    if (detail) { // posts and a transom on the front wall
      const TR = S.deck + 3.2 - BASE, away: V3 = S.dir ? [-S.dir, 0, 0] : [0, -1, 0]
      /** On the wall, y across at height h, a little out. */
      const wall = (y: number, h: number): V3 | null => { for (let k = 0; k < m; k++) { const w = (v: V3) => S.dir ? (v[1] - S.c[1]) * S.dir : S.c[0] - v[0], a = w(inn[k]), b = w(inn[k + 1]); if (a >= y && y >= b && a - b > 1e-6) { const p = mix(inn[k], inn[k + 1], (a - y) / (a - b)); return [p[0], p[1], h < 0 ? p[2] : h] } } return null }
      const posts = [-10, -6.7, -3.35, 0, 3.35, 6.7, 10]
      for (const y of posts) { const a = wall(y, S.deck - BASE), b = wall(y, -1); if (a && b) rib(dark, a, b, 0.4, 0.4, away) }
      let e = S.W - 0.4; while (e > 0 && (wall(e, -1)?.[2] ?? 0) < TR + 0.1) e -= 0.1
      const T = [e, ...posts.filter((y: number) => Math.abs(y) < e).sort((a: number, b: number) => b - a), -e]
      for (let q = 0; q < T.length - 1; q++) { const a = wall(T[q], TR), b = wall(T[q + 1], TR); if (a && b) rib(dark, a, b, 0.35, 0.3, away) }
    }
    // floor and plinth down to the ground
    const pl = Array.from({ length: m + 1 }, (_: unknown, k: number) => { const [T, Y] = plan(phi(k)), g = 1 + 0.3 / S.W; return at(T * g, Y * g, S.deck) }), g0 = (k: number) => { const q = phi(k) / Math.PI * 28, i = Math.floor(q); return Math.min(...[i - (detail ? 0 : 1), i, i + 1, i + (detail ? 1 : 2)].map((x: number) => S.foot[Math.max(0, Math.min(28, x))])) }
    strip(concrete, pl, pl.map((v: V3, k: number): V3 => [v[0], v[1], g0(k) - SINK - BASE]), false)
    strip(concrete, G[rows], pl, false) // the ledge outside the glass
    const F = 10, fr = Array.from({ length: F + 1 }, (_: unknown, k: number) => at(0, (S.W + 0.3) * (2 * k / F - 1), S.deck))
    strip(concrete, fr, fr.map((v: V3, k: number): V3 => [v[0], v[1], S.front[F - k] - SINK - BASE]), false)
    const y0 = at(0, 0, S.deck)
    for (let k = 0; k < m; k++) if (normal(floor[k], floor[k + 1], y0).every((q: number) => Number.isFinite(q))) concrete.tri(floor[k + 1], floor[k], y0)
  }

  for (const p of [concrete, dark, frame, glass]) smooth(p, 40)
  return writeGlb('stuttgart-lichtaugen', [
    { part: concrete, material: finish('concrete', 0xc4c0b6) },
    { part: dark, material: finish('dark-metal', 0x585d62) },
    { part: frame, material: finish('steel-frame', 0xcdd1d1) },
    { part: glass, material: { ...PALETTE.window, color: 0xb4c6d0 } },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-lichtaugen${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
