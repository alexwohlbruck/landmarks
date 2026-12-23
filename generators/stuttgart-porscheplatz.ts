/**
 * "Inspiration 911" by Gerry Judah on the Porscheplatz roundabout, Stuttgart-Zuffenhausen: three pylons, each of two
 * folded steel legs that cross under a Porsche 911, on an oval island of white precast wall and lawn.
 *
 * Frame: the numbers below are survey coordinates, metres east and north of 9.15245, 48.83430 and metres above
 * 287 m a.s.l. Anchor: the island's middle, 9.1521710, 48.8348978, bearing 0. y = 0 is 287.75 m a.s.l., 0.3 m under
 * the lowest map ground at the wall.
 *
 * Measured: the island's oval and heights and the three car tips from DOM1, DGM1 and DOP20 of LGL-BW (flown 2016,
 *   updated 2023, https://opengeodata.lgl-bw.de, Datenlizenz Deutschland - Namensnennung - Version 2.0). The six
 *   feet and each car's position and tilt come from six photos, their cameras solved together with the cars'
 *   wheelbases as scale; the wheels fit to about 5 pixels in 1,280, the feet mostly
 *   to 10 (the north pylon's outer foot is off by 38 in one photo, about half a metre). The highest car ends about
 *   24 m over the lawn.
 * OSM (ODbL): node/3891345904 (name, sculpture, steel), a metre from the anchor. No building there: nothing replaced.
 * Assumed, from general knowledge without a source: wheelbases, 2.268 m (1969-73 911), 2.272 m (G
 *   series) and 2.45 m (991). Which 911 sits where is read from the photos: 991 north, early 911 west, G series south; all three are white, in the 2026 photo too.
 * Estimated: the legs' depths and the fold a third of the way down, matched by eye over the photos; the car bodies are
 *   simplified, without badges, plates or lettering, and carry no coloured lamps.
 * Left out: the small lamps and rusty planters in the lawn, the gravel ring and kerb round the wall.
 * Night: the sculpture and its cars stand in white light (night photo "Porsche in
 * Zuffenhausen - Kreisverkehr ... panoramio.jpg", qwesy qwesy, CC BY 3.0).
 *
 * Photos (Wikimedia Commons):
 *   Kreisverkehr am Porscheplatz mit Skulptur, Stuttgart-Zuffenhausen 2026-07-05, Ötzi99, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Kreisverkehr_am_Porscheplatz_mit_Skulptur,_Stuttgart-Zuffenhausen_2026-07-05.jpg
 *   Porscheplatz Skulptur Stuttgart 3, RudolfSimon, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Porscheplatz_Skulptur_Stuttgart_3.jpg
 *   Porscheplatz Skulptur Stuttgart, RudolfSimon, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Porscheplatz_Skulptur_Stuttgart.jpg
 *   Reaching for the sky at Porsche Museum (48234118446), Iain Cameron from Ellon, Scotland, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Reaching_for_the_sky_at_Porsche_Museum_(48234118446).jpg
 *   At Porsche Museum (5) (48235417541), Iain Cameron from Ellon, Scotland, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:At_Porsche_Museum_(5)_(48235417541).jpg
 *   Skulpturen in Stuttgart, 0137, Gerd Leibrock, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Skulpturen_in_Stuttgart,_0137.jpg
 *
 * Looked at only, nothing measured from them:
 *   Porscheplatz Skulptur Stuttgart 1, RudolfSimon, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Porscheplatz_Skulptur_Stuttgart_1.jpg
 *   Porscheplatz Skulptur Stuttgart 2, RudolfSimon, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Porscheplatz_Skulptur_Stuttgart_2.jpg
 *   Porscheplatz Skulptur Stuttgart 4, RudolfSimon, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Porscheplatz_Skulptur_Stuttgart_4.jpg
 *   Porscheplatz Skulptur Stuttgart 5, RudolfSimon, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Porscheplatz_Skulptur_Stuttgart_5.jpg
 *   Reaching for the sky at Porsche Museum (48234104996), Iain Cameron from Ellon, Scotland, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Reaching_for_the_sky_at_Porsche_Museum_(48234104996).jpg
 *   Porsche Museum in Stuttgart 18, Cibrev, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_in_Stuttgart_18.jpg
 *   Porsche Museum (27626931895), Christine und Hagen Graf from Fitou, France, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Porsche_Museum_(27626931895).jpg
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, cross, sub, len, type V3 } from './mesh'
import { finish } from './palette'

const LIFT = -0.75 // survey z (metres above 287 m a.s.l.) to model y
const CX = -20.45, CY = 66.5 // the island's middle in the survey frame, metres east and north of 9.15245, 48.83430
const T = (p: V3): V3 => [p[0] - CX, p[1] - CY, p[2] + LIFT]
const FOOT = -LIFT
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = len(a); return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

/** One 911: sizes in metres, x along the car from the front axle (nose forward), z over the road it would stand on. */
interface Car { base: number, nose: number, tail: number, half: number, high: number, tyre: number, track: number, bumper: boolean, spokes: number }
const F: Car = { base: 2.268, nose: 0.84, tail: 1.05, half: 0.8, high: 1.32, tyre: 0.315, track: 0.68, bumper: false, spokes: 0 }
const G: Car = { base: 2.272, nose: 0.92, tail: 1.1, half: 0.83, high: 1.32, tyre: 0.315, track: 0.7, bumper: true, spokes: 5 }
const N991: Car = { base: 2.45, nose: 0.95, tail: 1.09, half: 0.9, high: 1.3, tyre: 0.35, track: 0.78, bumper: false, spokes: 10 }

/** A pylon: its car's front axle on the road plane, the way the car points, the way its roof faces, and its two feet (left, right). */
interface Pylon { at: V3, f: V3, u: V3, feet: [V3, V3], car: Car }
const PYLONS: Pylon[] = [
  { at: [-22.01, 73.3, 25.9], f: [0.11, 0.25, 0.96], u: [0.07, -0.89, 0.4], feet: [[-27.9, 68.7, 2.5], [-23, 67.7, 2.9]], car: N991 },
  { at: [-28.31, 67.35, 21.38], f: [-0.38, -0.18, 0.9], u: [0.89, -0.06, 0.42], feet: [[-20.8, 68.7, 2.9], [-21.2, 72.5, 2.8]], car: F },
  { at: [-19.89, 64.27, 19.88], f: [0.26, -0.35, 0.9], u: [-0.79, 0.33, 0.41], feet: [[-23.5, 72.8, 2.7], [-25.2, 69.5, 2.7]], car: G },
]

function build(detail: boolean) {
  const steel = new Part(), paint = new Part(), dark = new Part(), rim = new Part(), lawn = new Part(), kerb = new Part()
  /** A flat facet of any winding, turned to look along dir. */
  const face = (p: Part, pts: V3[], dir: V3) => {
    let q = pts.map(T)
    const n: V3 = [0, 0, 0]
    for (let i = 1; i < q.length - 1; i++) { const c = cross(sub(q[i], q[0]), sub(q[i + 1], q[0])); n[0] += c[0]; n[1] += c[1]; n[2] += c[2] }
    if (dot(n, dir) < 0) q = q.reverse()
    for (let i = 1; i < q.length - 1; i++) if (len(cross(sub(q[i], q[0]), sub(q[i + 1], q[0]))) > 1e-6) p.tri(q[0], q[i], q[i + 1])
  }
  /** Skin between rings of the same corners; each facet looks away from the rings' own middles. */
  const skin = (p: Part, rings: V3[][], ends = true) => {
    const mid = (r: V3[]): V3 => r.reduce((t, q) => add(t, q, 1 / r.length), [0, 0, 0] as V3)
    for (let i = 0; i < rings.length - 1; i++) {
      const a = rings[i], b = rings[i + 1], c = mix(mid(a), mid(b), 0.5)
      for (let j = 0; j < a.length; j++) {
        const k = (j + 1) % a.length, o = sub(mix(mix(a[j], b[k], 0.5), mix(a[k], b[j], 0.5), 0.5), c)
        face(p, [a[j], a[k], b[k]], o); face(p, [a[j], b[k], b[j]], o)
      }
    }
    if (ends) { const a = rings[0], b = rings[rings.length - 1]; face(p, a, sub(mid(a), mid(rings[1]))); face(p, b, sub(mid(b), mid(rings[rings.length - 2]))) }
  }

  // ---- the island: an oval of white precast wall round a low mound of lawn
  { const N = detail ? 48 : 28, ax: V3 = [-0.7625, 0.647, 0], ay: V3 = [-0.647, -0.7625, 0]
    const ring = (a: number, b: number, z: number): V3[] => Array.from({ length: N }, (_, i) => { const t = i / N * 2 * Math.PI, p = add(add([CX, CY, z], ax, a * Math.cos(t)), ay, b * Math.sin(t)); return p })
    const band = (p: Part, lo: V3[], hi: V3[], dir: (m: V3) => V3) => { for (let i = 0; i < N; i++) { const j = (i + 1) % N; face(p, [lo[i], lo[j], hi[j], hi[i]], dir(mix(lo[i], lo[j], 0.5))) } }
    const out = (m: V3): V3 => [m[0] - CX, m[1] - CY, 0], up = (): V3 => [0, 0, 1]
    const A = 14.75, B = 9.1
    if (detail) { // a shadow line under the coping
      band(kerb, ring(A - 0.1, B - 0.1, FOOT), ring(A - 0.1, B - 0.1, 2.08), out); band(kerb, ring(A - 0.1, B - 0.1, 2.08), ring(A, B, 2.12), out); band(kerb, ring(A, B, 2.12), ring(A, B, 2.36), out)
    } else band(kerb, ring(A, B, FOOT), ring(A, B, 2.36), out)
    band(kerb, ring(A, B, 2.36), ring(A - 0.45, B - 0.45, 2.36), up)
    const m: [number, number][] = detail ? [[0.45, 2.36], [2.8, 2.56], [5.4, 2.78], [7.6, 2.92]] : [[0.45, 2.36], [4, 2.68], [7.2, 2.9]]
    for (let i = 0; i < m.length - 1; i++) band(lawn, ring(A - m[i][0], B - m[i][0], m[i][1]), ring(A - m[i + 1][0], B - m[i + 1][0], m[i + 1][1]), up)
    const c = ring(A - m[m.length - 1][0], B - m[m.length - 1][0], m[m.length - 1][1]); for (let i = 0; i < N; i++) face(lawn, [c[i], c[(i + 1) % N], [CX, CY, 2.98]], [0, 0, 1])
  }

  for (const y of PYLONS) {
    const f = unit(y.f), r = unit(cross(f, y.u)), u = cross(r, f), c = y.car
    const at = (x: number, s: number, z: number): V3 => add(add(add(y.at, f, x), r, s), u, z)
    const end = -c.base - c.tail + 0.12, GAP = -0.02 // where the legs reach the car's tail; just under its tyres

    // ---- the two folded legs: a flat upper side the car lies on, a keel that is deepest at a fold a third of the way down
    const waist = -c.base * 0.62, W = c.half * 1.0
    for (const s of [-1, 1]) {
      const foot = y.feet[s < 0 ? 0 : 1], q0 = at(end, s * W / 2, GAP), dir = unit(sub(foot, q0))
      const L = len(sub(foot, q0))
      // section at t (0 tail, 1 foot): inner and outer edge of the upper side, then the keel below them
      const sec = (t: number, w: number, d: number, bev: number): V3[] => {
        const m = add(q0, dir, L * t), side = unit(add(r, dir, -dot(r, dir))), down = unit(cross(dir, side)), k = dot(down, u) > 0 ? -1 : 1
        const ins = add(m, side, -s * w / 2), outs = add(m, side, s * w / 2)
        return [ins, outs, add(add(outs, down, k * d), side, -s * bev), add(ins, down, k * d * 0.96)]
      }
      const foldAt = 0.3
      const tail: V3[] = [at(end, 0, GAP), at(end, s * W, GAP), at(end, s * W, GAP - 0.42), at(end, 0, GAP - 0.5)]
      const fold = sec(foldAt, W * 0.95, 1.12, 0.06), base = sec(1, 0.48, 0.48, 0.02)
      // run on a little into the mound
      const sunk = base.map((p) => add(p, dir, 0.7))
      skin(steel, [tail, fold, sunk], false)
      // from the tail the leg narrows to a waist on the car's middle line and crosses to the other front wheel as a thin prong
      const w0: V3[] = [at(waist - 0.18, 0, GAP), at(waist + 0.18, 0, GAP), at(waist + 0.18, 0, GAP - 0.24), at(waist - 0.18, 0, GAP - 0.28)]
      face(steel, [tail[0], tail[1], w0[1], w0[0]], u)
      face(steel, [tail[3], tail[2], w0[2], w0[3]], [-u[0], -u[1], -u[2]])
      const o = add(add([0, 0, 0], r, s), f, 0.6)
      face(steel, [tail[1], tail[2], w0[2], w0[1]], o)
      const tip = [at(-0.12, s * c.track * 0.92, GAP), at(-0.02, s * c.track * 0.8, GAP), at(-0.02, s * c.track * 0.8, GAP - 0.09), at(-0.12, s * c.track * 0.92, GAP - 0.09)]
      skin(steel, [w0, tip])
    }

    // ---- the car
    const { base: wb, nose, tail, half, high, tyre, track } = c, R = -wb - tail
    /** A rounded body section at x: half width, sill, waist and top heights. */
    const body = (x: number, w: number, lo: number, hip: number, top: number, in_ = 0.72): V3[] => {
      const right: [number, number][] = detail ? [[w * 0.86, lo], [w * 0.99, lo + (hip - lo) * 0.35], [w, hip - 0.06], [w * 0.93, hip + (top - hip) * 0.45], [w * in_, top]] : [[w * 0.94, lo], [w, hip], [w * in_, top]]
      return [...right.map(([s, z]) => at(x, s, z)), ...[...right].reverse().map(([s, z]) => at(x, -s, z))]
    }
    const S: [number, number, number, number, number, number?][] = detail
      ? [[nose, half * 0.7, 0.3, 0.44, 0.5], [nose - 0.12, half * 0.86, 0.22, 0.52, 0.62], [nose * 0.45, half * 0.95, 0.19, 0.66, 0.72], [0, half * 0.97, 0.18, 0.72, 0.78], [-0.62, half * 0.95, 0.18, 0.7, 0.87],
        [-1.3, half * 0.95, 0.18, 0.68, 0.88], [-wb + 0.35, half * 0.98, 0.18, 0.74, 0.88], [-wb, half, 0.2, 0.76, 0.86], [R + 0.5, half * 0.96, 0.22, 0.7, 0.78], [R + 0.12, half * 0.87, 0.27, 0.6, 0.68], [R, half * 0.76, 0.34, 0.5, 0.56]]
      : [[nose, half * 0.72, 0.28, 0.46, 0.54], [nose * 0.4, half * 0.95, 0.19, 0.64, 0.73], [-0.62, half * 0.96, 0.18, 0.7, 0.87], [-wb, half, 0.2, 0.74, 0.86], [R, half * 0.78, 0.3, 0.56, 0.62]]
    skin(paint, S.map((s) => body(...s)))
    // black underside panel, 6 cm proud of the sills
    { const w = half * 0.76; const a: V3[] = [at(nose - 0.2, w, 0.12), at(nose - 0.2, -w, 0.12), at(R + 0.25, -w, 0.12), at(R + 0.25, w, 0.12)], b = a.map((p) => add(p, u, 0.14)); face(dark, a, [-u[0], -u[1], -u[2]]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(dark, [a[i], a[j], b[j], b[i]], sub(mix(a[i], a[j], 0.5), mix(a[0], a[2], 0.5))) } }
    // the cabin: windscreen, roof, and the back falling away in one line to the engine lid
    const cab: [number, number, number][] = detail // x, height, half width
      ? [[-0.58, 0.84, half * 0.74], [-1.12, high - 0.05, half * 0.6], [-1.45, high, half * 0.6], [-1.85, high - 0.05, half * 0.6], [-2.55, 0.98, half * 0.58], [R + 0.62, 0.78, half * 0.54]]
      : [[-0.58, 0.84, half * 0.74], [-1.2, high, half * 0.6], [-1.85, high - 0.05, half * 0.6], [R + 0.6, 0.76, half * 0.54]]
    const lowW = half * 0.76
    for (let i = 0; i < cab.length - 1; i++) {
      const [x0, z0, w0] = cab[i], [x1, z1, w1] = cab[i + 1]
      const a = at(x0, -w0, z0), b = at(x0, w0, z0), d = at(x1, w1, z1), e = at(x1, -w1, z1)
      const no = unit(cross(sub(b, a), sub(e, a))), n: V3 = dot(no, u) > 0 ? no : [-no[0], -no[1], -no[2]]
      face(paint, [a, b, d, e], n)
      for (const s of [-1, 1]) { const o = add([0, 0, 0], r, s); face(paint, [at(x0, s * w0, z0), at(x1, s * w1, z1), at(x1, s * lowW, 0.74), at(x0, s * lowW, 0.74)], o) }
      const pane = i === 0 || i === cab.length - 2 || (detail && i === cab.length - 3)
      if (pane) { // windscreen, rear window, engine lid grille
        const [v0, v1]: [number, number] = i === 0 ? [0.12, 0.93] : detail && i === cab.length - 2 ? [0.2, 0.62] : [0.06, detail ? 0.94 : 0.6]
        const k = i === cab.length - 2 && detail ? 0.68 : 0.86
        const pt = (v: number, s: number) => add(mix(mix(a, b, 0.5), mix(e, d, 0.5), v), r, s * (w0 + (w1 - w0) * v) * k), P = [pt(v0, -1), pt(v0, 1), pt(v1, 1), pt(v1, -1)], Q = P.map((p) => add(p, n, 0.065)), m = mix(P[0], P[2], 0.5)
        face(dark, Q, n); P.forEach((p, j) => { const g = (j + 1) % 4; face(dark, [p, P[g], Q[g], Q[j]], sub(mix(p, P[g], 0.5), m)) })
      }
    }
    // side windows, one long drop shape
    for (const s of [-1, 1]) {
      const wAt = (z: number) => lowW + (half * 0.6 - lowW) * (z - 0.74) / (high - 0.74) + 0.1
      const g: [number, number][] = detail ? [[-0.86, 0.94], [-1.2, high - 0.13], [-1.5, high - 0.09], [-1.85, high - 0.13], [-2.3, 1.02], [-2.36, 0.94]] : [[-0.86, 0.94], [-1.2, high - 0.13], [-1.85, high - 0.13], [-2.32, 0.94]]
      const o = add([0, 0, 0], r, s), q = g.map(([x, z]) => at(x, s * wAt(z), z)), b = g.map(([x, z]) => at(x, s * (wAt(z) - 0.135), z)), m = mix(q[0], q[q.length - 1], 0.5)
      face(dark, q, o); q.forEach((p, j) => { const k = (j + 1) % q.length; face(dark, [p, q[k], b[k], b[j]], j === q.length - 1 ? [-u[0], -u[1], -u[2]] : sub(mix(p, q[k], 0.5), m)) })
    }
    // wheels
    const M = detail ? 14 : 8
    for (const x of [0, -wb]) for (const s of [-1, 1]) {
      const o = add([0, 0, 0], r, s), ring = (rad: number, off: number): V3[] => Array.from({ length: M }, (_, i) => { const t = (i + 0.5) / M * 2 * Math.PI; return at(x + rad * Math.cos(t), s * off, tyre + rad * Math.sin(t)) })
      const wo = half + 0.07, a = ring(tyre, track - 0.12), b = ring(tyre, wo - 0.03), hub = at(x, s * wo, tyre)
      for (let i = 0; i < M; i++) { const j = (i + 1) % M; face(dark, [a[i], a[j], b[j], b[i]], sub(mix(b[i], b[j], 0.5), at(x, s * (wo - 0.03), tyre))) }
      face(dark, b, o); face(dark, a, [-o[0], -o[1], -o[2]])
      if (!detail || !c.spokes) { const e = ring(tyre * 0.62, wo + 0.035); face(rim, e, o); const g = ring(tyre * 0.62, wo - 0.03); for (let i = 0; i < M; i++) { const j = (i + 1) % M; face(rim, [e[i], e[j], g[j], g[i]], sub(mix(e[i], e[j], 0.5), hub)) } }
      else for (let i = 0; i < c.spokes; i++) { // open spokes over the black wheel
        const t = i / c.spokes * 2 * Math.PI, w = c.spokes > 6 ? 0.03 : 0.055, p = (rad: number, v: number, off: number) => at(x + rad * Math.cos(t) - v * Math.sin(t), s * off, tyre + rad * Math.sin(t) + v * Math.cos(t))
        const q = [p(0.03, -w * 0.6, wo + 0.035), p(tyre * 0.68, -w, wo + 0.035), p(tyre * 0.68, w, wo + 0.035), p(0.03, w * 0.6, wo + 0.035)], k = [p(0.03, -w * 0.6, wo - 0.03), p(tyre * 0.68, -w, wo - 0.03), p(tyre * 0.68, w, wo - 0.03), p(0.03, w * 0.6, wo - 0.03)], m = mix(q[0], q[2], 0.5)
        face(rim, q, o); for (let v = 0; v < 4; v++) face(rim, [q[v], q[(v + 1) % 4], k[(v + 1) % 4], k[v]], sub(mix(q[v], q[(v + 1) % 4], 0.5), m))
      }
    }
    if (!detail) continue
    // bumper bands, tail lights, door mirrors
    const slab = (p: Part, x0: number, x1: number, w: number, z0: number, z1: number, s = 0) => { const q = [at(x0, s - w, z0), at(x0, s + w, z0), at(x0, s + w, z1), at(x0, s - w, z1)], k = [at(x1, s - w, z0), at(x1, s + w, z0), at(x1, s + w, z1), at(x1, s - w, z1)]; skin(p, [q, k]) }
    if (c.bumper) { slab(dark, nose - 0.1, nose + 0.07, half * 0.72, 0.47, 0.53); slab(dark, R + 0.1, R - 0.07, half * 0.78, 0.5, 0.57) }
    slab(dark, R + 0.1, R - 0.07, half * 0.7, 0.36, 0.43)
    for (const s of [-1, 1]) { slab(paint, -0.95, -0.8, 0.09, 0.93, 1.05, s * (half * 0.95)); slab(dark, nose - 0.2, nose + 0.065, 0.1, 0.34, 0.41, s * half * 0.5) }
    // headlamps standing up in the wings
    for (const s of [-1, 1]) { const q = (x: number, k: number, dz: number): V3[] => Array.from({ length: 8 }, (_, i) => { const t = (i + 0.5) / 8 * 2 * Math.PI; return at(x, s * half * 0.68 + k * Math.cos(t), 0.62 + dz + k * Math.sin(t)) }); skin(rim, [q(nose - 0.42, 0.13, 0.02), q(nose - 0.1, 0.1, 0)]) }
  }

  const lit = () => 0.9
  return writeGlb('stuttgart-porscheplatz', [
    { part: steel, material: { ...finish('sculpture-steel', 0xefeee8), floodlight: lit } },
    { part: paint, material: { ...finish('car-paint', 0xe6e5de, 0.35), floodlight: lit } },
    { part: dark, material: finish('car-dark', 0x2b2d30, 0.5) },
    { part: rim, material: finish('car-rim', 0xb7babc, 0.4) },
    { part: lawn, material: finish('lawn', 0x8ea468) },
    { part: kerb, material: finish('island-concrete', 0xdddad2) },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-porscheplatz${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
