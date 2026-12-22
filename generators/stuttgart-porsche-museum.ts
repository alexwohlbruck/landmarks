/**
 * Porsche Museum, Stuttgart-Zuffenhausen (Delugan Meissl Associated Architects, opened 2009).
 *
 * Frame: the numbers below are survey coordinates, metres east and north of 9.15245, 48.83430 and metres above
 * 287 m a.s.l.; T() turns them into the model's frame. Anchor 9.1525590, 48.8342226, bearing 354. y = 0 is 283.75 m
 * a.s.l., 0.3 m under the lowest map ground below the body; every wall and core runs down to it. Real ground rises
 * from about 1 m to 6 m over that.
 *
 * Measured: outline and roof folds from DOM1, DGM1, LoD2 and DOP20 of LGL-BW (flown 2016, updated 2023,
 *   https://opengeodata.lgl-bw.de, Datenlizenz Deutschland - Namensnennung - Version 2.0). The underside, the cores,
 *   the deck and the window outlines, which no survey from above sees, are points solved together from fifteen photos
 *   whose cameras were fitted to the surveyed corners (a few decimetres).
 * OSM (ODbL): way/30698972, used for the site and `replaces`, not for shape.
 * Estimated: the soffit's inner folds I1-I3 (read from reflections), the depth of the sunken roof court, the
 *   V-core's back, the escalator shaft's hidden side, wall thicknesses, the yard windows' sills (raised 0.3-0.5 m
 *   so the map's smoothed ground does not cover them), the spacing of the panel joints (the real ones are finer).
 * Left out: the raking cut of the road wall's south-east corner, the signature on the core, benches, lamps, trees and
 *   cars on the forecourt. The lettering on the glass front is one plain lit bar.
 * Night: the night photo shows body, cores and underside evenly lit white and the glass front glowing.
 *
 * Photos (Wikimedia Commons):
 *   Porsche Museum 1 2013 March, Morio, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_1_2013_March.jpg
 *   Porsche Museum 2 2013 March, Morio, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_2_2013_March.jpg
 *   Porsche-Museum in summer, RudolfSimon, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche-Museum_in_summer.JPG
 *   Construction of the Porsche-Museum (2009) IMG 2701, Alexander Migl, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Construction_of_the_Porsche-Museum_(2009)_IMG_2701.jpg
 *   Porsche Museum in Stuttgart, Avi1111 dr. avishai teicher, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_in_Stuttgart.JPG
 *   Porsche-Museum from West in summer, RudolfSimon, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche-Museum_from_West_in_summer.JPG
 *   2021-10-01-Porsche-Museum, Gunnar Klack, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:2021-10-01-Porsche-Museum.jpg
 *   2021-10-01-Porsche-Museum-Stuttgart-02, Gunnar Klack, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:2021-10-01-Porsche-Museum-Stuttgart-02.jpg
 *   Porsche-Museum in Stuttgart-Zuffenhausen 05, Giftzwerg 88, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche-Museum_in_Stuttgart-Zuffenhausen_05.jpg
 *   Bahnhof Neuwirtshaus1, Baron2105, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Neuwirtshaus1.JPG
 *   Porsche Museum (27349431760), Christine und Hagen Graf from Fitou, France, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_(27349431760).jpg
 *   Stuttgart 08-2012 - panoramio (3), adirricor, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Stuttgart_08-2012_-_panoramio_(3).jpg
 *   Porschemuseum, MSeses, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porschemuseum.JPG
 *   At Porsche Museum (48240421787), Iain Cameron from Ellon, Scotland, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:At_Porsche_Museum_(48240421787).jpg
 *   At Porsche Museum (48234116061), Iain Cameron from Ellon, Scotland, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:At_Porsche_Museum_(48234116061).jpg
 *   Porsche Museum at night 2013 March, Morio, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_at_night_2013_March.jpg
 *   Porschemuseum Stahlfassade, MSeses, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porschemuseum_Stahlfassade.JPG
 *   Neues Porsche-Museum am Porscheplatz Stuttgart-Zuffenhausen 2007 Foto Wolfgang Pehlemann DSCN8511, Wolfgang Pehlemann Wiesbaden Germany, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Neues_Porsche-Museum_am_Porscheplatz_Stuttgart-Zuffenhausen_2007_Foto_Wolfgang_Pehlemann_DSCN8511.jpg
 *
 * Looked at only, nothing measured from them:
 *   Porsche Museum 2013 March, Morio, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_2013_March.jpg
 *   Porsche Museum entrance 2013 March, Morio, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_entrance_2013_March.jpg
 *   Porsche-Museum from North, RudolfSimon, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche-Museum_from_North.JPG
 *   Porsche Museum from East, RudolfSimon, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_from_East.JPG
 *   Porsche-Museum Main Entrance, RudolfSimon, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche-Museum_Main_Entrance.JPG
 *   Porsche-Museum in Stuttgart-Zuffenhausen 01, Giftzwerg 88, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche-Museum_in_Stuttgart-Zuffenhausen_01.jpg
 *   Porsche-Museum in Stuttgart-Zuffenhausen 03, Giftzwerg 88, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche-Museum_in_Stuttgart-Zuffenhausen_03.jpg
 *   Porsche-Museum in Stuttgart-Zuffenhausen 04, Giftzwerg 88, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porsche-Museum_in_Stuttgart-Zuffenhausen_04.jpg
 *   Geocache at Porsche Museum (48240226711), Iain Cameron from Ellon, Scotland, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Geocache_at_Porsche_Museum_(48240226711).jpg
 *   Porsche Museum 003, Arnaud 25, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_003.jpg
 *   Porsche Museum II (14353509946) (2), K@dosh, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_II_(14353509946)_(2).jpg
 *   2021-10-01-Porsche-Museum-Stuttgart-01, Gunnar Klack, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:2021-10-01-Porsche-Museum-Stuttgart-01.jpg
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, cross, sub, len, type V3 } from './mesh'
import { finish } from './palette'

type P2 = [number, number]
/** Survey frame: metres east and north of 9.15245, 48.83430; z = a.s.l. - 287. Turned and moved to the anchor by T. */
const LIFT = 3.25, FOOT = -LIFT, CX = 7.99, CY = -8.61, BEARING = 354
const T = (p: V3): V3 => {
  const b = BEARING * Math.PI / 180, x = p[0] - CX, y = p[1] - CY
  return [x * Math.cos(b) - y * Math.sin(b), x * Math.sin(b) + y * Math.cos(b), p[2] + LIFT]
}
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/** p moved square onto the plane of a, b, c. */
const onPlane = (p: V3, a: V3, b: V3, c: V3): V3 => { const n = unit(cross(sub(b, a), sub(c, a))); return add(p, n, -dot(sub(p, a), n)) }
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

// ---- the floating body: corners from the survey (roof) and the photo solve (underside)
const A: V3 = [-35.3, 28.8, 28.3], B: V3 = [5.6, 32.8, 28.3], W1: V3 = [-44.7, 9.6, 28.6], G: V3 = [-62, -29.2, 23.4]
const K: V3 = [-45.8, -30.2, 24], S1: V3 = [14, -32.2, 23], S2: V3 = [62.9, -44, 22.8], E: V3 = [96, -37.1, 22.8]
const E1: V3 = [22.9, 20.3, 27.6], E2: V3 = [55.3, -6.8, 22.7]
const Bb: V3 = [6.6, 29.1, 15.2], Ab: V3 = onPlane([-32.9, 25, 15.3], A, B, Bb), W1b: V3 = [-42.6, 1.6, 10.4], Gb: V3 = [-57, -27.3, 9.9]
const S1b: V3 = [14.3, -30.6, 11.4], S2b: V3 = [63.4, -42.6, 13.4], Eb: V3 = [91.6, -35.9, 14.8], E1b: V3 = [31.9, 10.8, 11.2]
const W: V3[] = [[69.5, -41.4, 18.1], [87.4, -36.6, 18.6], [86.2, -36.3, 16.1], [69, -41, 15.7]]
// folds of the underside
const I1: V3 = [-21, -4, 9.7], I2: V3 = [-3, -4, 11], I3: V3 = [22, 3, 12]
// rim of the sunken roof court, and its floor
const H: V3[] = [[-28, 10.6, 29.1], [3.6, 14, 29.3], [46, -14.4, 23.6], [43, -16.4, 23.6], [16.6, -3.2, 26.3], [0, -13, 26.4], [-36.5, -11, 26.9]]

function build(detail: boolean) {
  const clad = new Part(), base = new Part(), steel = new Part(), win = new Part(), dark = new Part(), neon = new Part()

  /** A flat polygon turned to face `dir`. */
  const face = (p: Part, pts: V3[], dir: V3) => {
    let n: V3 = [0, 0, 0]
    for (let i = 1; i < pts.length - 1; i++) n = add(n, cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0])))
    const q = (dot(n, dir) >= 0 ? pts : [...pts].reverse()).map(T)
    for (let i = 1; i < q.length - 1; i++) if (len(cross(sub(q[i], q[0]), sub(q[i + 1], q[0]))) > 1e-5) p.tri(q[0], q[i], q[i + 1])
  }
  /** The solid between two rings of the same corners, counter-clockwise from above. */
  const loft = (p: Part, lo: V3[], hi: V3[], cap = true, under = false) => {
    const a = lo.map(T), b = hi.map(T), n = a.length
    for (let i = 0; i < n; i++) p.quad(a[i], a[(i + 1) % n], b[(i + 1) % n], b[i])
    if (cap) p.cap(b, true)
    if (under) p.cap(a, false)
  }
  /** Bar of a square-ish section from a to b, w wide across `side`, d thick along `n`, lying on the plane through a and b. */
  const bar = (p: Part, a: V3, b: V3, w: number, d: number, n: V3, lift = 0, free = false) => {
    const u = unit(sub(b, a)), s = unit(cross(n, u)), h = w / 2
    const c = (q: V3, i: number, o: number) => add(add(q, s, i * h), n, o)
    const lo = [c(a, -1, lift), c(b, -1, lift), c(b, 1, lift), c(a, 1, lift)], hi = [c(a, -1, lift + d), c(b, -1, lift + d), c(b, 1, lift + d), c(a, 1, lift + d)]
    face(p, hi, n); if (free || lift > 0.2) face(p, lo, [-n[0], -n[1], -n[2]])
    face(p, [lo[0], lo[1], hi[1], hi[0]], [-s[0], -s[1], -s[2]]); face(p, [lo[2], lo[3], hi[3], hi[2]], s)
    face(p, [lo[0], lo[3], hi[3], hi[0]], [-u[0], -u[1], -u[2]]); face(p, [lo[1], lo[2], hi[2], hi[1]], u)
  }
  const normal = (pts: V3[], dir: V3): V3 => { const n = unit(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))); return dot(n, dir) >= 0 ? n : [-n[0], -n[1], -n[2]] }

  /** The panel joints: two sets of steep raking lines on a wall facet, cut to its outline. */
  const joints = (pts: V3[], dir: V3, along: V3, step = 2.6, part = base, own = false) => {
    const n = normal(pts, dir), al = unit(own ? add(along, n, -dot(along, n)) : along), up = own ? cross(n, al) : Math.abs(n[2]) > 0.8 ? cross(UP, al) : UP
    const q: P2[] = pts.map((p) => [dot(p, al), dot(p, up)])
    // back from (along, up) to the facet's plane
    const o = dot(pts[0], n), w = unit(cross(al, up)), in3 = (a: number, b: number): V3 => { const p = add([al[0] * a, al[1] * a, al[2] * a], up, b); return add(p, w, (o - dot(p, n)) / dot(w, n)) }
    for (const s of [1, -1]) {
      const m: P2 = [Math.cos(Math.PI / 6), s * Math.sin(Math.PI / 6)], d = q.map((c) => c[0] * m[0] + c[1] * m[1])
      for (let k = Math.ceil(Math.min(...d) / step); k * step < Math.max(...d); k++) {
        const hit: P2[] = []
        for (let i = 0; i < q.length; i++) { const j = (i + 1) % q.length, a = d[i] - k * step, b = d[j] - k * step; if (a * b < 0) { const t = a / (a - b); hit.push([q[i][0] + (q[j][0] - q[i][0]) * t, q[i][1] + (q[j][1] - q[i][1]) * t]) } }
        if (hit.length !== 2) continue
        const l = Math.hypot(hit[1][0] - hit[0][0], hit[1][1] - hit[0][1]); if (l < 0.8) continue
        const c = (t: number): V3 => in3(hit[0][0] + (hit[1][0] - hit[0][0]) * t / l, hit[0][1] + (hit[1][1] - hit[0][1]) * t / l)
        bar(part, c(0.1), c(l - 0.1), 0.1, 0.062, n)
      }
    }
  }
  /** Ear clipping with bridged holes, in a wall's own (s, z). */
  const clip = (outer: P2[], holes: P2[][]): [P2, P2, P2][] => {
    const cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    const area = (r: P2[]) => r.reduce((t, p, i) => t + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0)
    let ring = area(outer) > 0 ? [...outer] : [...outer].reverse()
    const cuts = (a: P2, b: P2, r: P2[]) => r.some((p, i) => { const q = r[(i + 1) % r.length]; return cr(a, b, p) * cr(a, b, q) < -1e-9 && cr(p, q, a) * cr(p, q, b) < -1e-9 })
    for (const raw of holes) {
      const h = area(raw) < 0 ? [...raw] : [...raw].reverse()
      let best: [number, number, number] = [Infinity, 0, 0]
      ring.forEach((p, i) => h.forEach((q, j) => { const l = Math.hypot(p[0] - q[0], p[1] - q[1]); if (l < best[0] && !cuts(p, q, ring) && !holes.some((r) => cuts(p, q, r))) best = [l, i, j] }))
      const [, i, j] = best
      ring = [...ring.slice(0, i + 1), ...h.slice(j), ...h.slice(0, j + 1), ...ring.slice(i)]
    }
    const out: [P2, P2, P2][] = [], same = (a: P2, b: P2) => a[0] === b[0] && a[1] === b[1]
    while (ring.length > 3) {
      let cut = false
      for (let i = 0; i < ring.length; i++) {
        const a = ring[(i + ring.length - 1) % ring.length], b = ring[i], c = ring[(i + 1) % ring.length], t = cr(a, b, c)
        if (Math.abs(t) < 1e-9) { ring.splice(i, 1); cut = true; break }
        if (t < 0 || ring.some((s) => !same(s, a) && !same(s, b) && !same(s, c) && cr(a, b, s) >= -1e-9 && cr(b, c, s) >= -1e-9 && cr(c, a, s) >= -1e-9)) continue
        out.push([a, b, c]); ring.splice(i, 1); cut = true; break
      }
      if (!cut) throw new Error('clip failed')
    }
    out.push([ring[0], ring[1], ring[2]])
    return out
  }
  /** An upright wall from a to b (outside on the right of the walk), its top a line of [s, z], with polygon windows [s, z]. */
  const wall = (a: P2, b: P2, top: P2[], holes: P2[][], deep = 0.5, posts = 0) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], n: V3 = [u[1], -u[0], 0]
    const at = (p: P2, o = 0): V3 => [a[0] + u[0] * p[0] + n[0] * o, a[1] + u[1] * p[0] + n[1] * o, p[1]]
    const outer: P2[] = [[0, FOOT], [l, FOOT], ...[...top].reverse()]
    for (const t of clip(outer, detail ? holes : [])) face(base, t.map((p) => at(p)), n)
    for (const h of holes) {
      if (!detail) { for (const t of clip(h, [])) face(win, t.map((p) => at(p, 0.07)), n); continue }
      const c: P2 = [h.reduce((t, p) => t + p[0], 0) / h.length, h.reduce((t, p) => t + p[1], 0) / h.length]
      for (const t of clip(h, [])) face(win, t.map((p) => at(p, -deep)), n)
      h.forEach((p, i) => { const q = h[(i + 1) % h.length], m: P2 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; let d: V3 = [u[0] * (q[1] - p[1]), u[1] * (q[1] - p[1]), -(q[0] - p[0])]; if (dot(d, sub(at(c), at(m))) < 0) d = [-d[0], -d[1], -d[2]]; face(dark, [at(p), at(q), at(q, -deep), at(p, -deep)], d) })
      if (posts) { // the glazing's own uprights
        const s0 = Math.min(...h.map((p) => p[0])), s1 = Math.max(...h.map((p) => p[0])), N = Math.round((s1 - s0) / posts)
        for (let k = 1; k < N; k++) {
          const s = s0 + (s1 - s0) * k / N, z = h.flatMap((p, i) => { const q = h[(i + 1) % h.length]; return (p[0] - s) * (q[0] - s) < 0 ? [p[1] + (q[1] - p[1]) * (s - p[0]) / (q[0] - p[0])] : [] }).sort((x, y) => x - y)
          if (z.length === 2 && z[1] - z[0] > 0.5) bar(dark, at([s, z[0]], -deep), at([s, z[1]], -deep), 0.16, 0.14, n)
        }
      }
    }
    return at
  }

  // ---- body: white sides
  const NW: V3 = [-1, 0.4, 0], NE: V3 = [0.6, 0.8, 0], SO: V3 = [0, -1, 0]
  const sides: [V3[], V3][] = [
    [[A, W1, W1b, Ab].reverse() as V3[], NW], [[W1, G, Gb], NW], [[W1, Gb, W1b], NW],
    [[G, K, Gb], SO], [[K, S1, S1b], SO], [[K, S1b, Gb], SO], [[S1, S2, S2b], SO], [[S1, S2b, S1b], SO],
    [[B, E1, E1b], NE], [[B, E1b, Bb], NE], [[E1, E2, E1b], NE], [[E2, E, Eb], NE], [[E2, Eb, E1b], NE],
  ]
  for (const [f, d] of sides) for (let i = 1; i < f.length - 1; i++) face(clad, [f[0], f[i], f[i + 1]], d)
  if (detail) for (const [f, d] of sides) for (let i = 1; i < f.length - 1; i++) joints([f[0], f[i], f[i + 1]], d, d === NW ? [0.46, 0.89, 0] : d === SO ? [1, -0.05, 0] : [-0.75, 0.66, 0])
  // the end: a deep splayed frame round one long window
  const END: V3 = [0.2, -0.98, 0], ring = [S2, E, Eb, S2b], mid = mix(W[0], W[2], 0.5)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, c = mix(mix(ring[i], W[j], 0.5), mid, 0), d = sub(mid, c)
    const f = [ring[i], ring[j], W[j], W[i]], o: V3 = add([d[0], d[1], d[2]], END, 6)
    for (const q of [[f[0], f[1], f[2]], [f[0], f[2], f[3]]] as V3[][]) { face(clad, q, o); if (detail) joints(q, o, i % 2 ? [0.6, 0.8, 0] : [0.98, 0.2, 0], 2.6, base, true) }
  }
  face(dark, W, END)
  { const n = normal(W, END), at = (s: number, t: number) => add(mix(mix(W[0], W[1], s), mix(W[3], W[2], s), t), n, 0.07), N = detail ? 6 : 3
    for (let k = 0; k < N; k++) { const s0 = 0.03 + 0.94 * k / N + 0.006, s1 = 0.03 + 0.94 * (k + 1) / N - 0.006; face(win, [at(s0, 0.16), at(s1, 0.16), at(s1, 0.95), at(s0, 0.95)], n) } }

  // ---- the glass front, leaning out: dark glass with two lit storeys behind it
  const FN = normal([A, B, Bb], [0, 1, 0]), front = (s: number, t: number, o = 0) => add(mix(mix(B, A, s), mix(Bb, Ab, s), t), FN, o)
  face(dark, [A, B, Bb], FN); face(dark, [A, Bb, Ab], FN)
  const cols = detail ? 13 : 6, gap = detail ? 0.0042 : 0.007
  for (let k = 0; k < cols; k++) {
    const s0 = 0.012 + 0.976 * k / cols + gap, s1 = 0.012 + 0.976 * (k + 1) / cols - gap
    const rows: P2[] = detail ? [[0.165, 0.265], [0.275, 0.375], [0.385, 0.475], [0.56, 0.66], [0.67, 0.77], [0.78, 0.865]] : [[0.165, 0.475], [0.56, 0.865]]
    for (const [t0, t1] of rows) face(win, [front(s0, t0, 0.07), front(s1, t0, 0.07), front(s1, t1, 0.07), front(s0, t1, 0.07)], FN)
  }
  for (const [a, b] of [[0.1, 0.02], [0.13, 0.27], [0.4, 0.27], [0.43, 0.57], [0.7, 0.57], [0.73, 0.87], [0.98, 0.87]] as P2[]) bar(dark, front(a, 0.16, 0.07), front(b, 0.87, 0.07), 0.5, 0.1, FN)
  bar(neon, front(0.69, 0.19, 0.07), front(0.945, 0.19, 0.07), 0.55, 0.22, FN, 0.12)

  // ---- the polished underside, folded down to the cores
  for (const f of [[Ab, Bb, I2], [Ab, I2, I1], [Ab, I1, W1b], [Bb, I3, I2], [Bb, E1b, I3], [E1b, Eb, I3], [I3, Eb, S1b], [Eb, S2b, S1b], [I2, I3, S1b], [I1, I2, S1b], [I1, S1b, Gb], [W1b, I1, Gb]] as V3[][]) {
    if (f[0] === I1 && f[1] === S1b) {
      // one point more over the lowest ground beneath the overhang: the map sets both models down by the ground under
      // their lowest points, and without it the plain and the detailed model would stand 0.5 m apart
      const n = unit(cross(sub(S1b, I1), sub(Gb, I1))), lo: V3 = [-18.49, -28.97, 0]
      lo[2] = I1[2] - ((lo[0] - I1[0]) * n[0] + (lo[1] - I1[1]) * n[1]) / n[2]
      face(steel, [I1, S1b, lo], DOWN); face(steel, [S1b, Gb, lo], DOWN); face(steel, [Gb, I1, lo], DOWN)
    } else face(steel, f, DOWN)
    if (detail) joints(f, DOWN, [0.99, 0.12, 0], 5.6, steel)
  }

  // ---- roof: folded planes round the sunken court
  const roof: V3[][] = [[A, B, H[1]], [A, H[1], H[0]], [A, H[0], W1], [W1, H[0], H[6]], [W1, H[6], G], [G, H[6], K], [K, H[6], H[5]], [K, H[5], S1], [S1, H[5], H[4]], [S1, H[4], H[3]], [S1, H[3], S2], [S2, H[3], E], [E, H[3], H[2]], [E, H[2], E2], [E1, H[2], E2], [E1, H[1], H[2]], [B, E1, H[1]]]
  for (const f of roof) face(clad, f, UP)
  const F: V3[] = [[-28, 10.6, 23.4], [3.6, 14, 23.5], [46, -14.4, 23], [43, -16.4, 23], [16.6, -3.2, 25.1], [0, -13, 25.4], [-36.5, -11, 25.4]]
  const D: V3 = [3.6, 14, 23.5], Dt: V3 = [16.6, -3.2, 25.1], strip: V3 = [16.6, -3.2, 24.2]
  // court deck, and the lower strip beside it behind an upstand
  for (const f of [[F[0], F[6], F[5]], [F[0], F[5], Dt], [F[0], Dt, D]] as V3[][]) face(base, f, UP)
  for (const f of [[D, strip, F[3]], [D, F[3], F[2]]] as V3[][]) face(base, f, UP)
  const ct: V3 = [6, 2, 20]
  const inner = (a: V3, b: V3, fa: V3, fb: V3) => { const m = mix(a, b, 0.5); const n = cross(sub(b, a), UP); const d = dot(n, sub(ct, m)) > 0 ? n : [-n[0], -n[1], 0] as V3; for (const t of [[a, b, fb], [a, fb, fa]] as V3[][]) face(clad, t, d) }
  inner(H[0], H[1], F[0], F[1]); inner(H[1], H[2], F[1], F[2]); inner(H[6], H[0], F[6], F[0]); inner(H[5], H[6], F[5], F[6]); inner(H[4], H[5], F[4], F[5])
  { const n: V3 = [0.45, 0.9, 0]; for (const t of [[H[4], H[3], F[3]], [H[4], F[3], strip]] as V3[][]) face(clad, t, n); face(clad, [H[2], H[3], F[3], F[2]], [-0.6, 0.8, 0]) }
  { // upstand between deck and strip
    const a = D, b = Dt, u = unit([b[0] - a[0], b[1] - a[1], 0]), s: V3 = [u[1], -u[0], 0], w = 0.35
    const lo = (p: V3, k: number, z: number): V3 => [p[0] + s[0] * k, p[1] + s[1] * k, z]
    const za = 25.2, zb = 26.25
    face(clad, [lo(a, -w, za), lo(b, -w, zb), lo(b, w, zb), lo(a, w, za)], UP)
    face(clad, [lo(a, -w, 23.2), lo(b, -w, 23.9), lo(b, -w, zb), lo(a, -w, za)], [-s[0], -s[1], 0]); face(clad, [lo(a, w, 23.2), lo(b, w, 23.9), lo(b, w, zb), lo(a, w, za)], s)
    face(clad, [lo(b, -w, 23.9), lo(b, w, 23.9), lo(b, w, zb), lo(b, -w, zb)], u); face(clad, [lo(a, -w, 23.2), lo(a, w, 23.2), lo(a, w, za), lo(a, -w, za)], [-u[0], -u[1], 0])
  }
  const roofZ = (x: number, y: number) => { for (const f of roof) { const [a, b, c] = f, d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]), s = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / d, t = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / d; if (s >= -1e-6 && t >= -1e-6 && s + t <= 1 + 1e-6) return s * a[2] + t * b[2] + (1 - s - t) * c[2] } return 23 }
  const flatBox = (p: Part, c: P2, hx: number, hy: number, turn: number, z0: number, z1: number) => { const u: P2 = [Math.cos(turn), Math.sin(turn)], k = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).map(([i, j]): P2 => [c[0] + u[0] * hx * i - u[1] * hy * j, c[1] + u[1] * hx * i + u[0] * hy * j]); loft(p, k.map((q): V3 => [q[0], q[1], z0]), k.map((q): V3 => [q[0], q[1], z1])) }
  flatBox(clad, [50, -17.6], 4.4, 2.6, -0.65, 22, 27.2) // roof stair
  // three braced hatches over the cores
  for (const [x, y, t] of [[36, 4.6, -0.65], [-50.4, -13.8, 0.2], [17.6, -27.6, -0.05]] as V3[]) {
    const u: P2 = [Math.cos(t), Math.sin(t)], c = (i: number, j: number, o: number): V3 => { const a = x + (u[0] * i - u[1] * j) * 2.5, b = y + (u[1] * i + u[0] * j) * 2.5; return [a, b, roofZ(a, b) + o] }
    for (const q of [[c(-1, -1, 0.09), c(1, -1, 0.09), c(1, 1, 0.09)], [c(-1, -1, 0.09), c(1, 1, 0.09), c(-1, 1, 0.09)]]) face(dark, q, UP)
    for (const [i, j] of [[-1, -1], [-1, 1]]) bar(clad, c(i, j, 0.09), c(-i, -j, 0.09), 0.5, 0.35, UP)
    if (detail) for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) bar(clad, c(a[0], a[1], 0), c(b[0], b[1], 0), 0.35, 0.4, UP)
  }
  {
    for (let i = 0; i < 5; i++) for (const j of [0, 1]) flatBox(clad, [-14.5 + i * 2.9, 3.4 + i * 0.3 + j * 3], 0.6, 0.45, 0.1, 23.6, 25.4 - j * 0.35)
    flatBox(dark, [24.5, 9.4], 1.4, 0.6, -0.65, 24, roofZ(24.5, 9.4) + 0.35)
  }

  // ---- base: a folded deck climbing from the forecourt, foyer below it
  const a: V3 = [-14, 33.5, 2.3], t: V3 = [-14.4, 24, 2.4], u1: V3 = [-10, 7.3, 4.2], u2: V3 = [-21.7, -16.5, 4.3], k: V3 = [-27, -25, 2.7]
  const j: V3 = [-11, -26.6, 6.9], i: V3 = [22, -30.3, 8.3], h: V3 = [50, -33.5, 9.4], g: V3 = [73, -35.5, 9.8], f: V3 = [72.2, -22.8, 9.7]
  const w0: V3 = [4.6, 28.1, 2.4], e: V3 = [28.4, 10.2, 8.5], dw: V3 = [15, 20.2, 6.2], d: V3 = [13.4, 18.2, 5.9], c: V3 = [3.1, 25.9, 4.1], b2: V3 = [-1, 31.5, 3.1]
  const b: V3 = [-6, 35, 2.4], q2: V3 = [5.6, 14.4, 5.6], t1: V3 = [-0.9, -4.5, 5.9]
  const deck: V3[][] = [[a, t, b], [t, b2, b], [t, c, b2], [t, u1, c], [u1, q2, c], [q2, d, c], [u1, t1, q2], [u2, t1, u1], [u2, k, j], [u2, j, t1], [j, i, t1], [t1, i, e], [q2, t1, e], [q2, e, dw], [q2, dw, d], [i, h, e], [h, f, e], [h, g, f]]
  for (const q of deck) face(base, q, UP)
  const deckZ = (x: number, y: number) => { for (const q of deck) { const [p, r, s] = q, dd = (r[1] - s[1]) * (p[0] - s[0]) + (s[0] - r[0]) * (p[1] - s[1]), v = ((r[1] - s[1]) * (x - s[0]) + (s[0] - r[0]) * (y - s[1])) / dd, w = ((s[1] - p[1]) * (x - s[0]) + (p[0] - s[0]) * (y - s[1])) / dd; if (v >= -1e-6 && w >= -1e-6 && v + w <= 1 + 1e-6) return v * p[2] + w * r[2] + (1 - v - w) * s[2] } return 5 }
  const x2 = (p: V3): P2 => [p[0], p[1]], run = (p: V3, q: V3) => Math.hypot(p[0] - q[0], p[1] - q[1])
  // nose along the roundabout
  { const x: V3 = [dw[0] + (d[0] - dw[0]) * 0.174, dw[1] + (d[1] - dw[1]) * 0.174, dw[2]]; wall(x2(x), x2(d), [[0, x[2]], [run(x, d), d[2]]], []) } // from the road wall's inner face, clear of its window recess
    wall(x2(d), x2(c), [[0, d[2]], [run(d, c), c[2]]], []); wall(x2(c), x2(b2), [[0, c[2]], [run(c, b2), b2[2]]], []); wall(x2(b2), x2(b), [[0, b2[2]], [run(b2, b), b[2]]], []); wall(x2(b), x2(a), [[0, b[2]], [run(a, b), a[2]]], []); wall(x2(a), x2(t), [[0, a[2]], [run(a, t), t[2]]], [])
  // road side: one straight wall from the yard stair to the public steps, with two folded windows (s runs from f)
  { const L = run(f, w0), sx = (x: number) => (f[0] - x) / (f[0] - w0[0]) * L, u: V3 = [(w0[0] - f[0]) / L, (w0[1] - f[1]) / L, 0], TH = 0.5
    const top: P2[] = [[0, 9.95], [sx(30.9), 9.1], [sx(7.3), 4.9], [L, 2.5]]
    wall(x2(f), x2(w0), top, [
      [[sx(68), 6.4], [sx(67.4), 8.25], [sx(38), 8.1], [sx(26.5), 6.1], [sx(26.4), 5.05], [sx(46), 5.2]],
      [[sx(23.2), 3.35], [sx(21.8), 4.45], [sx(18.8), 4.45], [sx(12), 2.95]]], 0.5, 1.7)
    const P = (s: number, z: number, o = 0): V3 => [f[0] + u[0] * s - u[1] * o, f[1] + u[1] * s + u[0] * o, z] // o: into the building
    const S = [...top.map((p) => p[0]), run(f, e), run(f, dw)].sort((p, q) => p - q), zt = (s: number) => { const n = top.findIndex((p) => p[0] >= s - 1e-6), p = top[Math.max(0, n - 1)], q = top[n]; return n < 1 ? p[1] : p[1] + (q[1] - p[1]) * (s - p[0]) / (q[0] - p[0]) }
    for (let m = 0; m < S.length - 1; m++) {
      const p = S[m], q = S[m + 1], I: V3 = [-u[1], u[0], 0], mid = P((p + q) / 2, 0, TH + 0.05), low = (p + q) / 2 > run(f, dw) ? FOOT : deckZ(mid[0], mid[1]) - 1.2
      face(base, [P(p, zt(p)), P(q, zt(q)), P(q, zt(q), TH), P(p, zt(p), TH)], UP)
      face(base, [P(p, zt(p), TH), P(q, zt(q), TH), P(q, low, TH), P(p, low, TH)], I)
    }
    face(base, [P(L, FOOT), P(L, FOOT, TH), P(L, 2.5, TH), P(L, 2.5)], u)
    face(base, [P(0, 8.9), P(0, 8.9, TH), P(0, 9.95, TH), P(0, 9.95)], [-u[0], -u[1], 0])
    // the steps climb inside that wall
    const s0 = L - 0.6, s1 = run(f, dw) - 0.1, z0 = 2, z1 = 5.95, W1 = 3.2, N = detail ? 13 : 1
    for (let m = 0; m < N; m++) {
      const p = s0 + (s1 - s0) * m / N, q = s0 + (s1 - s0) * (m + 1) / N, zb = z0 + (z1 - z0) * (m + 1) / N, za = N === 1 ? z0 : zb
      face(base, [P(p, za, TH - 0.1), P(q, zb, TH - 0.1), P(q, zb, W1), P(p, za, W1)], UP)
      if (N > 1 || !m) face(base, [P(p, m ? z0 + (z1 - z0) * m / N : FOOT, TH - 0.1), P(p, m ? z0 + (z1 - z0) * m / N : FOOT, W1), P(p, za, W1), P(p, za, TH - 0.1)], u)
    }
  }
  // yard side
  { const L = run(k, j), M = run(j, i), N = run(i, h), O = run(h, g)
    wall(x2(k), x2(j), [[0, k[2]], [L, j[2]]], [[[9.4, 1.0], [14.6, 1.0], [14.6, 2.7], [9.4, 2.7]]], 0.6)
    wall(x2(j), x2(i), [[0, j[2]], [M, i[2]]], [[[5, 0.9], [15.5, 0.9], [15.5, 3.8], [5, 3.8]]], 0.6, 2.6)
    wall(x2(i), x2(h), [[0, i[2]], [N, h[2]]], [[[15, 1.2], [26.6, 1.2], [26.6, 5.7], [15, 5.7]]], 0.8, 2.9)
    wall(x2(h), x2(g), [[0, h[2]], [O, g[2]]], [[[1.4, 1.5], [21, 2.2], [21, 5.9], [1.4, 5.7]]], 0.8, 2.9) }
  wall(x2(u2), x2(k), [[0, u2[2]], [run(u2, k), k[2]]], [])
  wall(x2(g), x2(f), [[0, g[2]], [run(g, f), f[2]]], [])
  // foyer glass under the deck's white edge
  for (const [p, q] of [[t, u1], [u1, u2]] as [V3, V3][]) {
    const l = run(p, q), u: V3 = [(q[0] - p[0]) / l, (q[1] - p[1]) / l, 0], n: V3 = [u[1], -u[0], 0], R = 1.1, TH = 0.75
    const P = (s: number, o: number, z: number): V3 => [p[0] + u[0] * s + n[0] * o, p[1] + u[1] * s + n[1] * o, z], z = (s: number) => p[2] + (q[2] - p[2]) * s / l
    face(base, [P(0, 0, p[2]), P(l, 0, q[2]), P(l, 0, q[2] - TH), P(0, 0, p[2] - TH)], n)
    const n1 = unit([u1[1] - t[1], t[0] - u1[0], 0]), n2 = unit([u2[1] - u1[1], u1[0] - u2[0], 0]), km = (1 + dot(n1, n2)) || 1
    const cs = -R * (n1[0] + n2[0]) / km * u[0] - R * (n1[1] + n2[1]) / km * u[1] // where the two glass lines meet, along this run
    const s0 = p === t ? 0 : cs, s1 = p === t ? l + cs : l
    face(base, [P(0, 0, p[2] - TH), P(l, 0, q[2] - TH), P(s1, -R, q[2] - TH), P(s0, -R, p[2] - TH)], DOWN)
    face(base, [P(s0, -R, FOOT), P(s1, -R, FOOT), P(s1, -R, 0.4), P(s0, -R, 0.4)], n) // plinth, in sight only where the map's ground dips
    face(dark, [P(s0, -R, 0.4), P(s1, -R, 0.4), P(s1, -R, q[2] - TH + 0.02), P(s0, -R, p[2] - TH + 0.02)], n)
    const N = Math.round(l / (detail ? 2.1 : 5)), door = p === u1 ? Math.floor(N * 0.45) : -1
    for (let m = 0; m < N; m++) {
      const x0 = s0 + (s1 - s0) * m / N + 0.09, x1 = s0 + (s1 - s0) * (m + 1) / N - 0.09
      face(win, [P(x0, -R + 0.07, 0.5), P(x1, -R + 0.07, 0.5), P(x1, -R + 0.07, z(x1) - TH - 0.12), P(x0, -R + 0.07, z(x0) - TH - 0.12)], n)
      if (detail && m === door) { // revolving door drum
        const cx = (x0 + x1) / 2
        for (const x of [cx - 1.0, cx, cx + 1.0]) bar(dark, P(x, -R + 0.07, 0.5), P(x, -R + 0.07, 3.4), 0.2, 0.25, n)
        bar(dark, P(cx - 1.1, -R + 0.07, 3.3), P(cx + 1.1, -R + 0.07, 3.3), 0.4, 0.5, n)
      }
    }
    if (p === u1) face(base, [P(l, 0, FOOT), P(l, -R, FOOT), P(l, -R, q[2]), P(l, 0, q[2])], [-u[0], -u[1], 0])
    if (p === t) face(base, [P(0, 0, FOOT), P(0, -R, FOOT), P(0, -R, p[2]), P(0, 0, p[2])], [0, -1, 0])
  }

  // ---- cores: leaning prisms from the deck and the forecourt up into the underside
  const ext = (lo: V3[], hi: V3[], d0: number, d1: number) => loft(clad, lo.map((p, n) => mix(p, hi[n], -d0 / (hi[n][2] - p[2]))), hi.map((p, n) => mix(lo[n], p, 1 + d1 / (p[2] - lo[n][2]))), false)
  ext([[10.2, 11, 6.2], [14.6, 17.4, 6.4], [10, 20.8, 5.7], [5.6, 14.4, 5.6]], [[5.6, 14, 13], [9.9, 21.2, 13.9], [4.8, 25.4, 14.5], [0.5, 18, 13.3]], 2.2, 0.5) // leg under the front corner
  ext([[19, 13.7, 7], [14.8, 9, 6.8], [13, -2, 7], [24, -6, 8.5], [30.5, 5.6, 8.6]], [[20.7, 12.5, 13.1], [16.3, 8, 12.6], [13, -2, 11.8], [24.5, -6, 11.8], [31, 6.2, 12]], 3, 0.5)
  ext([[40.5, -16, 9], [48, -22.5, 9], [56, -14.5, 9.2], [48, -8.5, 9.2]], [[40, -16, 11.8], [48, -23, 12.4], [56.5, -14.5, 12.9], [48, -8, 12.2]], 1.2, 0.7)
  { const c1: V3 = [-46.5, -17.2, 9.7], c2: V3 = [-48.9, -22.3, 9.8], v4: V3 = [-35.2, -15.6, 9.8], v5: V3 = [-37.5, -22.6, 10], v1: V3 = [-18, -12, 9], v2: V3 = [-23.9, -16.4, 9.6], v6: V3 = [-25, -22, 10.2], v7: V3 = [-19.5, -19, 10.2]
    const n1: V3 = [-27.2, -17.6, 3.7], n2: V3 = [-28.5, -23.4, 3.7], d1: V3 = [-38.9, -16.5, 3.7], d2: V3 = [-41, -21.9, 3.7], w1: V3 = [-21.6, -16.4, 3.7], w2: V3 = [-22.6, -23.2, 3.7]
    ext([n1, d1, d2, n2], [v4, c1, c2, v5], 0, 0.5); ext([w1, n1, n2, w2], [v1, v2, v6, v7], 0, 0.6)
    const foot: V3[] = [w1, n1, d1, d2, n2, w2], lo = foot.map((p): V3 => p === d1 ? [-37.2, -16.4, FOOT] : p === d2 ? [-39.3, -21.9, FOOT] : [p[0], p[1], FOOT])
    loft(clad, lo, foot, false)
    // ribbed foot
    const toe: V3[] = [[-37.6, -16.6, 2.1], [-43.6, -17.6, 1.1], [-45, -21.6, 1.1], [-39.4, -21.8, 2.1]]
    loft(base, toe.map((p): V3 => [p[0], p[1], FOOT]), toe)
    if (detail) for (let m = 1; m < 6; m++) bar(clad, mix(toe[0], toe[3], m / 6), mix(toe[1], toe[2], m / 6), 0.22, 0.1, normal([toe[0], toe[1], toe[2]], UP)) }

  // ---- escalator shaft: polished plate in front, braced glass on the other sides
  { const q: V3[] = [[-0.8, -4.2, 5.4], [-6, 2.6, 4.8], [-12.9, -1.8, 4.3], [-10.5, -9.8, 4.9]], r: V3[] = [[-4.8, -5.8, 11.6], [-11, 3.4, 11.4], [-19.8, 0.5, 10.2], [-17, -7, 10.4]]
    const c = mix(mix(q[0], r[2], 0.5), mix(q[2], r[0], 0.5), 0.5)
    for (let m = 0; m < 4; m++) {
      const n = (m + 1) % 4, s = [q[m], q[n], r[n], r[m]], o = sub(mix(mix(q[m], r[n], 0.5), mix(q[n], r[m], 0.5), 0.5), c), p = m === 1 ? steel : dark
      const hi = mix(s[1], s[2], 1.3), hj = mix(s[0], s[3], 1.3) // run on into the body, so nothing stays open under the soffit
      face(p, [s[0], s[1], hi], o); face(p, [s[0], hi, hj], o)
      if (m === 1) continue
      const N = normal([s[0], s[1], s[2]], o), w = detail ? 0.32 : 0.6, X = (x: number, y: number) => mix(mix(s[0], s[1], x), mix(s[3], s[2], x), y)
      const lines: [P2, P2][] = detail ? [[[0, 0.2], [1, 0.2]], [[0, 0.62], [1, 0.62]], [[0.08, 0.1], [0.4, 0.9]], [[0.4, 0.9], [0.62, 0.1]], [[0.62, 0.1], [0.92, 0.9]]] : [[[0.05, 0.1], [0.5, 0.88]], [[0.5, 0.88], [0.95, 0.1]]]
      for (const [y, z] of lines) bar(clad, X(...y), X(...z), w, 0.3, N)
    } }

  // ---- yard stair at the end, with black rails
  { const m0: V3 = [72.7, -30.9, 9.75], m1: V3 = [72.5, -27.5, 9.7], s: V3 = [11.9, -7.6, 0], z1 = 1.7, N = detail ? 20 : 1
    for (let m = 0; m < N; m++) {
      const at = (p: V3, x: number, z: number): V3 => [p[0] + s[0] * x, p[1] + s[1] * x, z], x0 = m / N, x1 = (m + 1) / N, z = N === 1 ? 9.7 : 9.7 - (9.7 - z1) * x0, ze = N === 1 ? z1 + 0.4 : z, zn = 9.7 - (9.7 - z1) * x1
      face(steel, [at(m0, x0 - (m ? 0 : 0.03), z), at(m0, x1, ze), at(m1, x1, ze), at(m1, x0 - (m ? 0 : 0.03), z)], UP)
      face(steel, [at(m0, x1, N === 1 ? FOOT : m === N - 1 ? FOOT : zn), at(m1, x1, N === 1 || m === N - 1 ? FOOT : zn), at(m1, x1, ze), at(m0, x1, ze)], s)
      for (const [p, o] of [[m0, [-0.5, -0.8, 0]], [m1, [0.5, 0.8, 0]]] as [V3, V3][]) face(base, [at(p, x0 - (m ? 0 : 0.03), FOOT), at(p, x1, FOOT), at(p, x1, ze), at(p, x0 - (m ? 0 : 0.03), z)], o)
    }
    if (detail) for (const p of [m0, m1]) {
      const q = mix(p, m0 === p ? m1 : m0, 0.05), top: V3 = [q[0] - 0.1, q[1], 10.8], bot: V3 = [q[0] + s[0] * 0.97, q[1] + s[1] * 0.97, 2.9]
      const side = unit(cross(unit(sub(bot, top)), UP)); bar(dark, top, bot, 0.14, 0.14, side, 0, true); bar(dark, add(top, UP, -0.55), add(bot, UP, -0.55), 0.09, 0.09, side, 0, true)
      for (let m = 0; m <= 6; m++) { const x = mix(top, bot, 0.02 + 0.96 * m / 6); bar(dark, add(x, UP, -1.75), x, 0.12, 0.12, side, 0, true) }
    }
    face(dark, [[49.4, -21.24, 9.2], [52.2, -18.44, 9.2], [52.2, -18.44, 11.5], [49.4, -21.24, 11.5]].map((p): V3 => [p[0] + 0.07, p[1] - 0.07, p[2]]), [0.7, -0.7, 0])
    if (detail) { // rail along the deck edge
      const e0: V3 = [72.7, -35, 10.8], e1: V3 = [72.4, -31.1, 10.8], l0: V3 = [72.2, -27.3, 10.8], l1: V3 = [71.9, -23.6, 10.75]
      for (const [p, q] of [[e0, e1], [l0, l1]] as [V3, V3][]) { bar(dark, p, q, 0.12, 0.12, UP, 0, true); for (let m = 0; m <= 3; m++) { const x = mix(p, q, m / 3); bar(dark, add(x, UP, -1.4), x, 0.1, 0.1, [1, 0, 0], 0, true) } }
    } }
  if (detail) { // glazed strips and joints in the climbing deck
    const on = (x: number, y: number, o = 0.0): V3 => [x, y, deckZ(x, y) + o]
    for (const [p, q] of [[[-12, 27], [2, 17]], [[-10, 30], [0.8, 27.7]], [[-8, 9], [4, 11]], [[-12, 21.5], [-7, 9.5]], [[-15, -8], [-3, -7]], [[-1, -8], [17, -18]], [[2, 2], [12, -14]]] as [P2, P2][]) {
      const N = 6; for (let m = 0; m < N; m++) { const x = (v: number) => on(p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v); bar(clad, x(m / N), x((m + 1) / N), 0.25, 0.08, UP) }
    }
  }

  const lit = (level: number) => (_p: V3, n: V3) => level * (n[2] > 0.5 ? 0.15 : 1)
  return writeGlb('stuttgart-porsche-museum', [
    { part: clad, material: { ...finish('porsche-cladding', 0xeeece6), floodlight: lit(0.55) } },
    { part: base, material: { ...finish('porsche-concrete', 0xdcdad3), floodlight: lit(0.45) } },
    { part: steel, material: { ...finish('porsche-polished-steel', 0x8f8c86, 0.4), floodlight: lit(0.5) } },
    { part: win, material: finish('window', 0x5f777b, 0.35) },
    { part: dark, material: finish('glass', 0x4a565a, 0.3) },
    { part: neon, material: finish('neon-sign', 0xf2f2ee) },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-porsche-museum${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
