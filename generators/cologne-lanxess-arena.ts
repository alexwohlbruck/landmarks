// Lanxess Arena, Willy-Brandt-Platz, Cologne-Deutz (Peter and Gottfried Böhm, 1998): the round hall under a
// shallow metal dome, its overhanging red eaves on 36 leaning columns, the ring of glass, and the white steel arch
// whose 24 cables hold up the roof.
//
// Author: Malte Hilpert, with Claude (Claude Opus 5.6). CC0-1.0.
//
// EVIDENCE
// - OpenStreetMap (ODbL), positions only: way/7827669 (the glass ring), way/293699204 (the arch in plan),
//   way/293699213, /293699218, /293699232, /293699233, /293777493, /293777494 (service blocks on the north side).
// - Geobasis NRW, dl-de/zero-2-0, https://www.wcs.nrw.de/geobasis/wcs_nw_dom and wcs_nw_dgm, orthophoto WMS nw_dop:
//   roof edge, rim heights, dome, arch, anchors, vents, drums, seams, steps, all measured by us.
// - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<name>):
//   Raimond Spekking, CC BY-SA 4.0: "Lanxess-Arena, Ansicht von Südosten-8733.jpg", "Lanxess-Arena, Köln-4103.jpg",
//     "Lanxess-Arena, Köln-7892.jpg", "Lanxess-Arena, Köln-7905.jpg"
//   Superbass, CC BY-SA 4.0: "2025-11-23-Lanxess-Arena-069867.jpg", "2025-11-23-Lanxess-Arena-069872.jpg"
//   G. Friedrich, CC BY 3.0: "Arenadach Koelnarena.jpg"
//   Neuwieser, CC BY-SA 2.0: "Lanxess Arena Flight over Cologne.jpg"
// LOOK-ONLY (seen and described, nothing measured or taken from it):
// - mic-pic, "Lanxess(Köln)arena", CC BY-NC-SA 2.0, https://www.flickr.com/photos/46382221@N04/5218377051:
//   the hall at night. Its licence rules it out as evidence, so the floodlight it shows is left out of the model.
// ASSUMED: that the sign glows at night (no open night photo of the outside was found); its shape and day colours come
//   from the daylight photos above.
//
// MEASURED: the 36-sided roof edge, rim 16.8 m (north) to 29.4 m (south) over the plaza; dome fitted to the surface
//   model (rms 0.10 m); arch crown 68.4 m over the plaza, 76.6 m over the street to the south (published: 76 m).
// ESTIMATED from photos: columns 1 m thick, arch box 3 x 3 m, soffit, pane grid, letters 4.9 m high, brackets, wedges.
//   The heights of the north blocks are read off the surface model and photos taken from a distance.
// INVENTED: door leaves inside the glazed ground floor; the panes' exact rhythm; nothing else.
// LEFT OUT: advertising banners under the signs (they change), the stairs behind the glass, railings, flagpoles.
//
// The Stadthaus Deutz offices (relations 2886670, 2886671) and the car park P1 (way/48122231) stand clear of the hall
// across the ring-shaped plaza on orthophoto and photos: separate buildings, not in this model.
//
// LIFT: the hall stands on a plaza 6.15 m above the foot of its southern steps. y = 0 is that foot; walls, columns,
// blocks and arch run straight down to it, and the map's terrain covers what is below the plaza.
// Frame while building: x east, y north, z up, metres, turned to the bearing 9.2 (the arch's axis); z = 0 is the plaza.

import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'

const ID = 'cologne-lanxess-arena'
const DATUM = 44.9, PLAZA = 8.2 // metres a.s.l. of the lowest ground in the survey grid; the plaza over it
const LIFT = 6.15, F = -LIFT // the plaza over y = 0, and the foot of everything

// ── Solids (x east, y north, z up) ──
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
export const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** A convex polygon turned to face `n`, flat shaded with its own true normal. */
export function face(p: Part, q: V3[], n: V3) {
  let m: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) m = add(m, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  if (Math.hypot(...m) < 1e-9) return
  m = unit(m)
  if (dot(m, n) < 0) { q = [...q].reverse(); m = mul(m, -1) }
  for (let i = 1; i + 1 < q.length; i++) if (Math.hypot(...cross(sub(q[i], q[0]), sub(q[i + 1], q[0]))) > 1e-7) p.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, [m, m, m])
}
/** A closed prism: a convex polygon pushed along `v`. `skip` leaves out the start ('a') or end ('b') cap. */
export function prism(p: Part, q: V3[], v: V3, skip = '') {
  const c = mul(q.reduce(add, [0, 0, 0]), 1 / q.length), e = q.map((a) => add(a, v))
  if (!skip.includes('a')) face(p, q, mul(v, -1))
  if (!skip.includes('b')) face(p, e, v)
  q.forEach((a, i) => { const b = q[(i + 1) % q.length], s = sub(mix(a, b, 0.5), c); face(p, [a, b, e[(i + 1) % q.length], e[i]], sub(s, mul(v, dot(s, v) / dot(v, v)))) })
}
/** A box from a to b, `w` wide and `h` deep along `up`. */
export function bar(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = UP, skip = '') {
  const t = unit(sub(b, a)), s = unit(cross(t, up)), u = cross(s, t)
  prism(p, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(a, add(mul(s, (i * w) / 2), mul(u, (j * h) / 2)))), sub(b, a), skip)
}
/** A round bar along a path, smooth round its girth, with both ends closed. Radii may change along it. */
export function pipe(p: Part, path: V3[], r: number | number[], sides: number, caps = true) {
  const R = (i: number) => (Array.isArray(r) ? r[i] : r)
  const t0 = unit(sub(path[path.length - 1], path[0])), h: V3 = Math.abs(t0[2]) > 0.9 ? [1, 0, 0] : UP
  const rings = path.map((c, i) => {
    const t = unit(sub(path[Math.min(i + 1, path.length - 1)], path[Math.max(i - 1, 0)])), s = unit(cross(t, h)), u = cross(s, t)
    return Array.from({ length: sides }, (_, k) => { const a = (2 * Math.PI * (k + 0.5)) / sides, n = add(mul(s, Math.cos(a)), mul(u, Math.sin(a))); return { n, v: add(c, mul(n, R(i))) } })
  })
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < sides; k++) {
    const a = rings[i][k], b = rings[i][(k + 1) % sides], c = rings[i + 1][(k + 1) % sides], d = rings[i + 1][k]
    p.tri(a.v, b.v, c.v, undefined, undefined, undefined, [a.n, b.n, c.n]); p.tri(a.v, c.v, d.v, undefined, undefined, undefined, [a.n, c.n, d.n])
  }
  if (caps) { face(p, rings[0].map((q) => q.v), mul(t0, -1)); face(p, rings[rings.length - 1].map((q) => q.v), t0) }
}
/** Keeps the part of a convex polygon on the left of a -> b (plan). */
export function clip(q: V3[], a: number[], b: number[]): V3[] {
  const s = (p: V3) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]), o: V3[] = []
  q.forEach((p, i) => { const n = q[(i + 1) % q.length], sp = s(p), sn = s(n); if (sp >= 0) o.push(p); if (sp > 1e-9 !== sn > 1e-9 && Math.abs(sp - sn) > 1e-9 && (sp > 0) !== (sn > 0)) o.push(mix(p, n, sp / (sp - sn))) })
  return o
}

// ── Plan: half of each ring, north to south; the hall is symmetrical about the arch ──
const ROOF: number[][] = [[5.7, 78.7], [17.1, 76.6], [27.9, 72.6], [37.6, 66.4], [46.5, 58.2], [54.3, 48.1], [60, 37.1], [63.1, 25.6], [64.5, 14.2], [65.4, 4.2], [66.8, -7.3], [66.2, -19.5], [62.7, -33.7], [56.5, -46.5], [47.1, -57.8], [35.3, -67.4], [22.2, -74.2], [7.35, -78.1]]
const GLASS: number[][] = [[5.1, 73.1], [15.2, 71.2], [24.4, 67.7], [33.6, 62.4], [42.2, 55], [49.2, 46.2], [54.5, 35.9], [57.5, 25.2], [59, 14.2], [60.1, 4], [61, -7.2], [60.6, -19], [57.4, -31.7], [51.5, -43.6], [43.2, -54.1], [32.3, -62.1], [19.9, -67.6], [6.75, -70.4]]
const RIM = [25, 25.2, 25.6, 26.2, 27.3, 28.5, 29.7, 31, 32, 32.9, 33.4, 33.9, 34.6, 35.2, 35.8, 36.6, 37.1, 37.6].map((z) => z - PLAZA)
const N = 36
/** Vertex i, 0-35: 0-17 down the east side, 18-35 up the west side. */
const half = (i: number): [number, number] => { const k = ((i % N) + N) % N; return k < 18 ? [k, 1] : [35 - k, -1] }
const roofV = (i: number) => { const [k, s] = half(i); return [ROOF[k][0] * s, ROOF[k][1]] }
const glassV = (i: number) => { const [k, s] = half(i); return [GLASS[k][0] * s, GLASS[k][1]] }
const rim = (i: number) => RIM[half(i)[0]]
/** Between the glass (t = 0) and the roof's edge (t = 1). */
const ring = (i: number, t: number, z: number): V3 => { const g = glassV(i), r = roofV(i); return [g[0] + (r[0] - g[0]) * t, g[1] + (r[1] - g[1]) * t, z] }
/** The outward direction of side i (vertex i to i + 1), or of vertex i. */
const sideN = (i: number): V3 => { const a = roofV(i), b = roofV(i + 1); return unit([-(b[1] - a[1]), b[0] - a[0], 0]) }
const vertN = (i: number): V3 => unit(add(sideN(i - 1), sideN(i)))
/** `d` metres inside the roof's edge at vertex i, on the way to the middle. */
const inside = (i: number, d: number, z: number): V3 => { const r = roofV(i), k = 1 - d / Math.hypot(r[0], r[1]); return [r[0] * k, r[1] * k, z] }

/** The dome, fitted to the surface model (rms 0.10 m). */
const C: [number, number, number][] = [[0, 0, 42.542], [0, 1, -5.848], [0, 2, -9.551], [0, 3, 0.046], [2, 0, -9.224], [2, 1, 0.532], [2, 2, -0.64], [4, 0, 0.024], [0, 4, -0.935]]
const dome = (x: number, y: number) => C.reduce((s, [a, b, c]) => s + c * (x / 60) ** a * (y / 70) ** b, 0) - PLAZA
const domeN = (x: number, y: number): V3 => unit([-(dome(x + 0.1, y) - dome(x - 0.1, y)) / 0.2, -(dome(x, y + 0.1) - dome(x, y - 0.1)) / 0.2, 1])
const onDome = (x: number, y: number, h = 0): V3 => [x, y, dome(x, y) + h]

/** The arch's top edge, fitted to the surface model: 76.6 m over the street. */
const YC = 3.6
const archTop = (y: number) => { const u = Math.abs(y - YC); return 76.6 - PLAZA - (0.0073 + 0.0000125 * u) * u * u }
const archN = (y: number): V3 => { const s = (archTop(y + 0.05) - archTop(y - 0.05)) / 0.1; return unit([0, -s, 1]) }

// ── The two signs ──
const S0 = 0.19
type P2 = [number, number]
const b2 = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const sl = (x0: number, x1: number, w: number): P2[] => [[x0, 0], [x0 + w, 0], [x1 + w, 1], [x1, 1]]
/** Part of an upright elliptical ring, from angle a0 to a1 in half turns. */
const arcs = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number, sx = S0, sy = 0.15): P2[][] => {
  const at = (k: number, i: number): P2 => { const a = Math.PI * (a0 + ((a1 - a0) * i) / n); return [cx + (rx - k * sx) * Math.cos(a), cy + (ry - k * sy) * Math.sin(a)] }
  return Array.from({ length: n }, (_, i) => Object.assign([at(0, i), at(0, i + 1), at(1, i + 1), at(1, i)], { joint: [i < n - 1 ? 1 : -1, i > 0 ? 3 : -1] }))
}
const glyph = (c: string, n: number): P2[][] => {
  switch (c) {
    case 'L': return [b2(0, 0.16, 0, 1), b2(0.16, 0.3, 0, 0.2)]
    case 'A': return [sl(0, 0.145, 0.16), sl(0.3, 0.155, 0.16), b2(0.12, 0.34, 0.18, 0.34)]
    case 'N': return [b2(0, 0.15, 0, 1), b2(0.25, 0.4, 0, 1), [[0.25, 0], [0.4, 0], [0.15, 1], [0, 1]]]
    case 'X': return [sl(0, 0.4, 0.23), sl(0.4, 0, 0.23)]
    case 'E': return [b2(0, S0, 0, 1), b2(S0, 0.42, 0, 0.16), b2(S0, 0.42, 0.84, 1), b2(S0, 0.39, 0.43, 0.58)]
    case 'S': return [...arcs(0.25, 0.72, 0.25, 0.28, 0, 1, n), b2(0.31, 0.5, 0.66, 0.72), [[0, 0.62], [0.17, 0.52], [0.19, 0.72], [0, 0.72]], [[0.02, 0.6], [0.32, 0.3], [0.48, 0.4], [0.18, 0.7]], [[0.33, 0.48], [0.31, 0.28], [0.5, 0.28], [0.5, 0.38]], ...arcs(0.25, 0.28, 0.25, 0.28, 1, 2, n), b2(0, S0, 0.28, 0.35)]
    case 'a': return [b2(0.28, 0.47, 0, 0.75), ...arcs(0.235, 0.75, 0.235, 0.25, 0, 1, n), b2(0, S0, 0.67, 0.75), b2(0, S0, 0.2, 0.36), ...arcs(0.2, 0.2, 0.2, 0.2, 1, 1.75, n), [[0, 0.36], [0.19, 0.32], [0.3, 0.46], [0.3, 0.6]]]
    case 'r': return [b2(0, S0, 0, 1), [[S0, 0.68], [0.3, 0.8], [0.3, 1], [S0, 0.9]], b2(0.3, 0.37, 0.8, 1)]
    case 'e': return [...arcs(0.23, 0.75, 0.23, 0.25, 0, 1, n), b2(0, S0, 0.25, 0.75), b2(0.27, 0.46, 0.43, 0.75), b2(S0, 0.27, 0.43, 0.56), ...arcs(0.23, 0.25, 0.23, 0.25, 1, 2, n), b2(0.27, 0.46, 0.25, 0.34)]
    case 'n': return [b2(0, S0, 0, 1), ...arcs(0.24, 0.75, 0.22, 0.25, 0, 0.8, n), b2(0.27, 0.46, 0, 0.75)]
  }
  throw new Error(c)
}
const CAP = 4.87
/** [letter, left edge, foot, height, white] in cap heights. */
const SIGN: [string, number, number, number, boolean][] = [['L', 0, 0.26, 0.74, true], ['A', 0.36, 0.26, 0.74, true], ['N', 0.88, 0.26, 0.74, true], ['X', 1.33, 0, 1, true], ['E', 2.03, 0, 1, true], ['S', 2.5, 0, 1, true], ['S', 3.05, 0, 1, true], ['a', 3.82, 0, 1, false], ['r', 4.4, 0, 1, false], ['e', 4.78, 0, 1, false], ['n', 5.32, 0, 1, false], ['a', 5.86, 0, 1, false]]

function build(hi: boolean) {
  const pale = new Part(), red = new Part(), win = new Part(), steel = new Part(), nw = new Part(), nr = new Part()

  // ── Roof: a flat rim, a gutter, and the dome ──
  const edge = (i: number, dz: number): V3 => { const r = roofV(i); return [r[0], r[1], rim(i) + dz] }
  const EB = -0.75 // the rim's lower edge
  const inner = (i: number, d: number) => { const p = inside(i, d, 0); return [p[0], p[1], dome(p[0], p[1])] as V3 }
  const gut = (i: number) => Math.min(rim(i) - 0.7, inner(i, 4.2)[2] - 0.25) // the gutter's floor
  for (let i = 0; i < N; i++) {
    const j = i + 1, n = sideN(i), back = mul(n, -1)
    face(pale, [edge(i, 0), edge(j, 0), inside(j, 3.3, rim(j) + 0.12), inside(i, 3.3, rim(i) + 0.12)], UP)
    face(red, [edge(i, EB), edge(j, EB), edge(j, 0), edge(i, 0)], n)
    // the gutter: its two sides and its floor
    face(steel, [inside(i, 3.3, rim(i) + 0.12), inside(j, 3.3, rim(j) + 0.12), inside(j, 3.3, gut(j)), inside(i, 3.3, gut(i))], back)
    face(steel, [inside(i, 3.3, gut(i)), inside(j, 3.3, gut(j)), inside(j, 4.2, gut(j)), inside(i, 4.2, gut(i))], UP)
    face(pale, [inner(i, 4.2), inner(j, 4.2), inside(j, 4.2, gut(j)), inside(i, 4.2, gut(i))], n)
    // the soffit, down to the head of the glass
    face(red, [edge(i, EB), edge(j, EB), ring(j, 0, head(j)), ring(i, 0, head(i))], add(n, [0, 0, -1]))
  }
  const steps = hi ? [1, 0.88, 0.74, 0.6, 0.46, 0.32, 0.17] : [1, 0.76, 0.52, 0.27]
  const dv = (i: number, k: number): V3 => { const p = inner(i, 4.2); return k === 1 ? p : onDome(p[0] * k, p[1] * k) }
  const smooth = (a: V3, b: V3, c: V3) => pale.tri(a, b, c, undefined, undefined, undefined, [domeN(a[0], a[1]), domeN(b[0], b[1]), domeN(c[0], c[1])])
  // the slot in the south, where the arch goes down through the roof, is a red pit let into the dome's surface
  for (let i = 0; i < N; i++) {
    for (let s = 0; s + 1 < steps.length; s++) {
      const a = dv(i, steps[s]), b = dv(i + 1, steps[s]), c = dv(i + 1, steps[s + 1]), d = dv(i, steps[s + 1])
      smooth(a, b, c); smooth(a, c, d)
    }
    smooth(dv(i, steps[steps.length - 1]), dv(i + 1, steps[steps.length - 1]), onDome(0, 0))
  }
  // a raised kerb round that opening with the red lining inside it
  {
    const q: V3[] = [[-2.4, -56.5, 0], [2.4, -56.5, 0], [5, -68, 0], [-5, -68, 0]], z = (p: V3, h: number): V3 => onDome(p[0], p[1], h)
    face(red, q.map((p) => z(p, 0.12)), UP)
    q.forEach((a, k) => { const b = q[(k + 1) % 4], m = unit(sub(mix(a, b, 0.5), [0, -62.5, 0])); prism(pale, [z(a, -0.3), z(a, 0.5), add(z(a, 0.5), mul(m, 0.5)), add(z(a, -0.3), mul(m, 0.5))], sub(z(b, 0), z(a, 0))) })
  }

  // ── The glass ring, its bars, the columns ──
  function head(i: number) { const y = roofV(i)[1]; return rim(i) - Math.max(3.4, 5.4 - y * 0.03) }
  const DOOR = 2.7, lines = hi ? [0.2, DOOR, 3.9, 5.1, 7.4, 9.7, 12, 14.3, 16.6, 18.9] : [0.2]
  for (let i = 0; i < N; i++) {
    const j = i + 1, n = sideN(i), g = (t: number, z: number, d = 0): V3 => add(mix(ring(i, 0, z), ring(j, 0, z), t), mul(n, d)), L = Math.hypot(...sub(g(1, 0), g(0, 0)))
    const top = (t: number) => head(i) + (head(j) - head(i)) * t
    face(win, [g(0, 0), g(1, 0), g(1, top(1)), g(0, top(0))], n)
    const w = hi ? 0.16 : 0.4, d = hi ? 0.14 : 0.2
    const post = (t: number, w: number, d: number, z1 = top(t)) => { const a = g(t, 0), s = mul(unit(sub(g(1, 0), g(0, 0))), w / 2); prism(steel, [sub(a, s), add(a, s), add(add(a, s), mul(n, d)), add(sub(a, s), mul(n, d))], [0, 0, z1 + 0.05], 'ab') }
    const panes = Math.round(L / 3)
    if (hi) for (let k = 1; k < panes; k++) post(k / panes, w, d)
    // the corner post, folded round the corner
    if (hi) { const a = ring(i, 0, 0), m = sideN(i - 1), t0 = unit(sub(ring(i - 1, 0, 0), a)), t1 = unit(sub(g(1, 0), a)), v = vertN(i), e = 0.22, k = (d + 0.06) / dot(v, n)
      const o: V3[] = [add(a, mul(t0, e)), add(add(a, mul(t0, e)), mul(m, d + 0.06)), add(a, mul(v, k)), add(add(a, mul(t1, e)), mul(n, d + 0.06)), add(a, mul(t1, e))]
      for (let q = 0; q < 4; q++) face(steel, [o[q], o[q + 1], add(o[q + 1], [0, 0, head(i) + 0.05]), add(o[q], [0, 0, head(i) + 0.05])], q === 0 ? t0 : q === 1 ? m : q === 2 ? n : t1) }
    for (const z of [...lines, 99]) {
      const h = z === 0.2 ? 0.4 : z === DOOR ? 0.3 : hi ? 0.16 : 0.4, last = z === 99
      if (!last && z > Math.min(top(0), top(1)) - 1.3) continue
      const za = last ? top(0) - 1.05 : z, zb = last ? top(1) - 1.05 : z, dd = z === 0.2 ? d + 0.07 : d - (hi ? 0.07 : 0.08)
      const q = (t: number, zz: number, s: number, dep: number) => { const v = vertN(i + t); return add(ring(i + t, 0, z === 0.2 && s < 0 ? F : zz + (s * h) / 2), mul(v, dep / dot(v, n))) } // mitred at the corners
      face(steel, [q(0, za, -1, dd), q(1, zb, -1, dd), q(1, zb, 1, dd), q(0, za, 1, dd)], n)
      face(steel, [q(0, za, 1, dd), q(1, zb, 1, dd), q(1, zb, 1, 0), q(0, za, 1, 0)], UP)
      if (z !== 0.2) face(steel, [q(0, za, -1, dd), q(1, zb, -1, dd), q(1, zb, -1, 0), q(0, za, -1, 0)], DOWN)
    }
    // door leaves: closer posts under the door head, in every bay of the southern half
    if (hi && (g(0.5, 0)[1] < 20)) for (let k = 0; k < panes; k++) for (const q of [0.33, 0.67]) post((k + q) / panes, 0.12, 0.07, DOOR - 0.1)
    // the column at vertex i: its foot under the roof's edge, its head close to the glass
    const ht = 0.33, e = rim(i) + EB, foot = ring(i, 0.93, 0), cap = ring(i, ht, head(i) + (e - head(i)) * ht + 0.25), r = hi ? 0.5 : 0.6
    pipe(steel, [[foot[0], foot[1], F], foot, cap], r, hi ? 10 : 4, hi)
    // the soffit's rib from the column's head out to the edge and in to the glass
    if (hi) {
      const a = ring(i, 0.02, head(i) + (e - head(i)) * 0.02), b = ring(i, 0.985, head(i) + (e - head(i)) * 0.985)
      bar(red, add(a, [0, 0, -0.02]), add(b, [0, 0, -0.02]), 0.55, 0.45, UP)
    }
  }

  // ── The arch ──
  {
    const n = hi ? 56 : 20, W = 1.5, D = 3, ys: number[] = []
    // stations evenly spaced along the curve; the ends run on below the plaza to y = 0
    const lo = (() => { let y = -80; while (archTop(y) > F) y -= 0.05; return y })(), top = (() => { let y = 80; while (archTop(y) > F) y += 0.05; return y })()
    for (let i = 0; i <= n; i++) { const a = -1 + (2 * i) / n, s = Math.sign(a) * (1 - (1 - Math.abs(a)) ** 1.0); ys.push(s < 0 ? YC + (YC - lo) * (0.55 * s + 0.45 * Math.sin((s * Math.PI) / 2)) : YC + (top - YC) * (0.55 * s + 0.45 * Math.sin((s * Math.PI) / 2))) }
    const sec = ys.map((y) => { const t: V3 = [0, y, archTop(y)], m = archN(y); return { t, b: sub(t, mul(m, D)), m } })
    // the ends are cut level at y = 0
    for (const [k, l] of [[0, 1], [n, n - 1]]) { const s = sec[k], q = sec[l], v = unit(sub(q.b, s.b)); s.b = add(s.b, mul(v, (F - s.b[2]) / v[2])); s.t = [0, s.t[1], F] }
    const at = (v: V3, s: number): V3 => [s * W, v[1], v[2]]
    for (let i = 0; i < n; i++) {
      const a = sec[i], b = sec[i + 1], q = (u: V3, v: V3, m: V3, k: V3) => { const c = [at(u, -1), at(u, 1), at(v, 1), at(v, -1)]; pale.tri(c[0], c[1], c[2], undefined, undefined, undefined, [m, m, k]); pale.tri(c[0], c[2], c[3], undefined, undefined, undefined, [m, k, k]) }
      q(a.t, b.t, a.m, b.m); q(a.b, b.b, mul(a.m, -1), mul(b.m, -1))
      for (const s of [-1, 1]) face(pale, [at(a.t, s), at(b.t, s), at(b.b, s), at(a.b, s)], [s, 0, 0])
    }
    // the ends' level cuts rest on y = 0
    for (const k of [0, n]) face(pale, [at(sec[k].t, -1), at(sec[k].t, 1), at(sec[k].b, 1), at(sec[k].b, -1)], DOWN)
    // props under the roof's edge: a foot on either side, two struts to the arch
    for (const [y0, ya, yb] of [[-75.2, -80.5, -76.5], [79.5, 84.6, 80.9]]) for (const s of [-1, 1]) {
      const foot: V3 = [s * 5.6, y0, 0]
      if (y0 > 0 || hi) pipe(pale, [[foot[0], foot[1], F], foot, [s * 1.1, ya, archTop(ya) - 3.2]], hi ? 0.3 : 0.42, hi ? 8 : 5)
      if (hi) pipe(pale, [foot, [s * 1.1, yb, archTop(yb) - 3.6]], 0.3, 8)
    }
  }

  // ── The cables: a pair from every node of the arch, with their brackets and the wedges on the roof ──
  const ANCHOR: [number, number][] = [[10.1, 63], [13.2, 53], [16.5, 43], [19.2, 33], [21.4, 22.9], [23.3, 13], [23.6, 3], [23.8, -7], [22.9, -17], [21, -27], [18.2, -37], [14.3, -47]]
  for (const [x, y] of ANCHOR) {
    const m = archN(y), low = sub([0, y, archTop(y)], mul(m, 3)), n0 = add(low, [0, 0, -1.5])
    // the bracket: a fin under the arch, wide at its root
    prism(pale, [add(low, [-0.2, -1.5, 0.1 + 1.5 * (m[1] / m[2])]), add(low, [-0.2, 1.5, 0.1 - 1.5 * (m[1] / m[2])]), add(n0, [-0.2, 0.4, -0.2]), add(n0, [-0.2, -0.4, -0.2])], [0.4, 0, 0])
    for (const s of [-1, 1]) {
      const b = onDome(s * x, y, 1.35), out: V3 = [s, 0, 0], d = (k: number, h: number, side: number): V3 => onDome(s * x + k * s, y + side, h)
      pipe(pale, [n0, b], hi ? 0.17 : 0.26, hi ? 6 : 3, hi)
      // the wedge: high towards the arch, running out down the slope
      const w = 0.45
      const q = (side: number): V3[] => [d(-0.7, -0.2, side), d(2.6, -0.2, side), d(2.6, 0.12, side), d(0.1, 1.6, side), d(-0.7, 1.45, side)]
      const a = q(-w), c = q(w)
      face(pale, a, [0, -1, 0]); face(pale, c, [0, 1, 0])
      for (let k = 1; k < 5; k++) { const e = (k + 1) % 5; face(pale, [a[k], a[e], c[e], c[k]], [[0, 0, -1] as V3, out, [s * 0.5, 0, 1] as V3, UP, mul(out, -1)][k]) }
    }
  }

  // ── On the roof: smoke vents, exhaust drums and the curved seams ──
  const VENT: [number, number][] = [[3.7, 15.5], [8.6, 18], [16.4, 15.5], [3.7, 3.2], [8.7, 5.6], [16.4, 3], [3.6, -7.2], [8.5, -2.1], [16.1, -6.9], [3.7, -16.9], [8.9, -14.5], [16.2, -14.5], [3.6, -24.5], [9, -21.9], [16.1, -24.7], [3.6, -36.9], [8.6, -34.5], [16.3, -31.9]]
  const box = (p: Part, x: number, y: number, w: number, l: number, h: number) => {
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + (a * w) / 2, y + (b * l) / 2])
    prism(p, c.map(([a, b]) => onDome(a, b, -0.15)), [0, 0, h + 0.15], 'a')
  }
  for (const [x, y] of hi ? VENT : VENT.filter((v) => v[0] > 5)) for (const s of [-1, 1]) box(pale, s * x, y, 2.5, 4.4, 0.45)
  const DRUM: [number, number, number][] = [[12.3, 17.1, 1], [12.4, 8.2, 2], [12.4, -1.8, 2], [12.4, -11.8, 2], [12.3, -21.8, 2], [12.2, -31.9, 2], [12.2, -40.8, 1], [2.3, -0.6, 1], [2.3, -12.5, 1], [2.3, -22.5, 1], [2.3, -32.4, 1], [2.3, -40.6, 1]]
  for (const [x, y, n] of hi ? DRUM : DRUM.filter((v) => v[0] > 5)) for (const s of [-1, 1]) for (let k = 0; k < n; k++) {
    const yy = hi ? y + (n - 1) * (k ? 1 : -1) : y, b = onDome(s * x, yy, -0.1)
    if (!hi && k) continue
    if (hi) pipe(steel, [b, add(b, [0, 0, 0.5])], 0.45, hi ? 8 : 5, false)
    pipe(pale, [add(b, [0, 0, 0.45]), add(b, [0, 0, 2.2])], hi ? 0.72 : 0.95, hi ? 12 : 4)
  }
  if (hi) {
    const SEAM: [number, number][][] = [[[-35.1, 62.5], [-35.8, 54.2], [-34.1, 46.1], [-31.7, 40.9]], [[-43.6, 54.5], [-43.1, 47.2], [-40.4, 40.7], [-34.4, 33]], [[-50.6, 45.1], [-48.4, 36.3], [-42.5, 27.6], [-35.3, 23]], [[-55.3, 34.7], [-52.2, 26.5], [-45.2, 19.3], [-33.7, 14.8]], [[-57.9, 23.2], [-52.3, 14.4], [-43.9, 9], [-32.1, 6.3]], [[-59.6, 13.1], [-53.8, 5.4], [-46, 1.5], [-34.5, 0.2]], [[-60.7, 3], [-55, -3], [-47.4, -5.8], [-36.2, -5.7]], [[-59.8, -8.8], [-54.1, -15.1], [-46.1, -16.4], [-31.8, -13.9]], [[-60.6, -19.5], [-51.6, -24.5], [-42.2, -26.1], [-26.7, -22.3]], [[-57.8, -31.8], [-50.3, -35.1], [-40.7, -33.9], [-30.1, -28.5]], [[-52, -43.3], [-40.1, -44.5], [-30.3, -40.6], [-18.1, -30.5]], [[-43.5, -53.9], [-31.6, -52.2], [-25.3, -48.1], [-21, -42.8]], [[-32.7, -62.6], [-22.9, -60.7], [-16.7, -56.3], [-12.6, -48.5]]]
    for (const q of SEAM) for (const s of [1, -1]) {
      // a smooth curve through the four traced points
      const at = (t: number): V3 => { const i = Math.min(2, Math.floor(t)), f = t - i, P = (k: number) => q[Math.max(0, Math.min(3, k))], c = [0, 1].map((a) => { const [p0, p1, p2, p3] = [P(i - 1)[a], P(i)[a], P(i + 1)[a], P(i + 2)[a]]; return 0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f ** 3) }); return onDome(c[0] * s, c[1], 0) }
      const M = 9, pts = Array.from({ length: M + 1 }, (_, k) => at((3 * k) / M)), w = 0.24, h = 0.3
      const cut = pts.map((c, k) => { const t = unit(sub(pts[Math.min(M, k + 1)], pts[Math.max(0, k - 1)])), o = mul(unit(cross(t, UP)), w); return [add(c, mul(o, 1.5)), add(add(c, o), [0, 0, h]), add(sub(c, o), [0, 0, h]), sub(c, mul(o, 1.5))].map((v, z) => (z === 0 || z === 3 ? onDome(v[0], v[1], -0.12) : v)) as V3[] })
      for (let k = 0; k < M; k++) for (let e = 0; e < 3; e++) { const o = sub(cut[k][0], cut[k][3]); face(pale, [cut[k][e], cut[k + 1][e], cut[k + 1][e + 1], cut[k][e + 1]], [add(o, [0, 0, 0.3]), UP, add(mul(o, -1), [0, 0, 0.3])][e]) }
      face(pale, cut[0], sub(pts[0], pts[1])); face(pale, cut[M], sub(pts[M], pts[M - 1]))
    }
  }

  // ── The signs, on a frame before the columns: south-west and south-east ──
  for (const s of [-1, 1]) {
    // the mid column of the two bays, and a circle through the line of the three, 1.3 m in front
    const mid = 14, t = 0.62, z0 = 15.5, p = [mid + 1, mid, mid - 1].map((k) => { const v = ring(k, t, 0); return [v[0], v[1]] })
    const [[ax, ay], [bx, by], [cx, cy]] = p, D = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)), A = ax * ax + ay * ay, B = bx * bx + by * by, G = cx * cx + cy * cy
    const ox = (A * (by - cy) + B * (cy - ay) + G * (ay - by)) / D, oy = (A * (cx - bx) + B * (ax - cx) + G * (bx - ax)) / D, R = Math.hypot(ax - ox, ay - oy) + 1.3
    const a0 = Math.atan2(by - oy, bx - ox)
    // seen from outside, words read west to east on both signs
    const place = (u: number, v: number, d: number): V3 => { const w = ((u - 3.12) * CAP) / R, a = a0 + w, r = R + d, x = ox + r * Math.cos(a); return [s * (s > 0 ? x : x), oy + r * Math.sin(a), z0 + v * CAP] }
    const P = (u: number, v: number, d: number): V3 => (s > 0 ? place(u, v, d) : (() => { const q = place(6.24 - u, v, d); return [-Math.abs(q[0]), q[1], q[2]] as V3 })())
    const solid = (part: Part, q: P2[], joint: number[] = []) => {
      const a = q.map(([u, v]) => P(u, v, 0)), b = q.map(([u, v]) => P(u, v, 0.55)), c = q.reduce((m, [u, v]) => [m[0] + u / q.length, m[1] + v / q.length], [0, 0]), o = sub(P(c[0], c[1], 1), P(c[0], c[1], 0))
      for (let k = 1; k + 1 < q.length; k++) { face(part, [b[0], b[k], b[k + 1]], o); face(part, [a[0], a[k], a[k + 1]], mul(o, -1)) }
      const m = P(c[0], c[1], 0.25)
      q.forEach((_, k) => { if (joint.includes(k)) return; const e = (k + 1) % q.length; face(part, [a[k], a[e], b[e], b[k]], sub(mix(a[k], b[e], 0.5), m)) })
    }
    for (const [ch, u, v, h, white] of SIGN) for (const bit of glyph(ch, hi ? 6 : 2)) solid(white ? nw : nr, bit.map(([a, b]) => [u + a, v + b * h]), (bit as { joint?: number[] }).joint)
    solid(nr, b2(0, 0.64, 0, 0.14)); solid(nr, b2(0.64, 1.28, 0, 0.14))
    // rails behind the letters, and arms back to the columns
    const n = hi ? 12 : 4
    for (const v of hi ? [0.12, 0.86] : [0.5]) pipe(steel, Array.from({ length: n + 1 }, (_, k) => P(0.05 + (6.15 * k) / n, v, -0.35)), hi ? 0.16 : 0.22, hi ? 6 : 4)
    for (const u of [0.35, 3.12, 5.95]) {
      if (hi) for (const e of [-0.09, 0.09]) pipe(steel, [P(u + e, 0.04, -0.35), P(u + e, 1.12, -0.35)], 0.12, 5)
      for (const v of hi ? [0.12, 0.86] : [0.5]) bar(steel, P(u, v, -0.35), P(u, v, u === 3.12 ? -1.6 : -2.2), 0.3, 0.3)
    }
  }

  // ── North: the service blocks under the edge, red above, dark below ──
  for (const s of [-1, 1]) {
    const m = (q: number[][], z: number): V3[] => q.map(([x, y]) => [x * s, y, z])
    const block = (q: number[][], h: number, cut: number) => { prism(steel, m(q, F), [0, 0, cut - F], 'ab'); prism(red, m(q, cut), [0, 0, h - cut]) }
    block([[41.8, 55.3], [45, 60], [38.8, 65.2], [35.2, 61.4]], 12.2, 4.4)
    block([[33.6, 62.2], [38.2, 69.5], [30.8, 73.8], [26.4, 66.7]], 12.4, 4.4)
    block([[33.4, 72.4], [34.4, 74.5], [31.1, 76.4], [30, 74.4]], 14.4, 4.4)
    block([[16.2, 70.7], [24, 67.8], [25.9, 72.8], [18.3, 75.7]], 9.4, 4.4)
  }

  // ── South: the fan of steps from the plaza down to the street ──
  {
    const T = 10, RUN = 1.85, DROP = 0.56, off = (i: number, d: number): V3 => { const r = roofV(i), v = vertN(i); return [r[0] + (v[0] * d) / dot(v, sideN(i)), r[1] + (v[1] * d) / dot(v, sideN(i)), 0] }
    const cuts: [number[], number[]][] = [[[57, -59.5], [-57, -55.2]], [[-42, -62], [-9.5, -94]], [[25, -90], [35, -82]], [[35, -82], [53, -61.5]]]
    const near = (p: V3, a: number[], b: number[]) => Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-4
    const merge = hi ? 1 : 2
    for (let k = 0; k < T; k += merge) for (let i = 13; i <= 21; i++) {
      const d0 = k * RUN, d1 = (k + merge) * RUN, z = -DROP * (k + (hi ? 1 : 0.4)) + 0.04, lower = k + merge >= T ? F : z - DROP * merge - 0.02
      const O0 = off(i, d1), O1 = off(i + 1, d1)
      let q: V3[] = [off(i, d0), off(i + 1, d0), O1, O0]
      if (q.reduce((s, a, e) => { const b = q[(e + 1) % 4]; return s + a[0] * b[1] - b[0] * a[1] }, 0) < 0) q.reverse()
      for (const [a, b] of cuts) q = clip(q, a, b)
      if (q.length < 3) continue
      const lift = (p: V3, h: number): V3 => [p[0], p[1], h]
      face(steel, q.map((p) => lift(p, z)), UP)
      q.forEach((a, e) => {
        const b = q[(e + 1) % q.length], out: V3 = [b[1] - a[1], a[0] - b[0], 0]
        if (Math.hypot(...out) < 1e-3) return
        if (near(a, O0, O1) && near(b, O0, O1)) face(steel, [lift(a, lower), lift(b, lower), lift(b, z), lift(a, z)], out)
        else if (k === 0 && near(a, off(i, 0), off(i + 1, 0)) && near(b, off(i, 0), off(i + 1, 0))) face(steel, [lift(a, F), lift(b, F), lift(b, z), lift(a, z)], out)
        else if (cuts.some(([c, d]) => near(a, c, d) && near(b, c, d))) face(steel, [lift(a, F), lift(b, F), lift(b, z), lift(a, z)], out)
      })
    }
  }

  const parts = [
    { part: pale, material: finish('arena-roof', 0xd8dad9) as MaterialSpec },
    { part: red, material: finish('arena-red', 0xb84a3c) as MaterialSpec },
    { part: win, material: { name: 'glass', color: 0x4d6974, roughness: 0.3 } as MaterialSpec },
    { part: steel, material: finish('arena-steel', 0x7a8086) as MaterialSpec },
    { part: nw, material: finish('neon-white', 0xf4f4f2) as MaterialSpec },
    { part: nr, material: finish('neon-red', 0xe5473d) as MaterialSpec },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return parts
}

// DRAFT=1 skips the slow closing pass while the shape is being worked on
if (import.meta.main) for (const hi of process.env.LOW ? [false] : [false, true]) {
  const parts = build(hi), maxT = hi ? 38000 : 6300, maxB = hi ? 1420000 : 237000
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' }
  const count = () => parts.reduce((s, p) => s + p.part.triangles, 0), before = count()
  if (!process.env.DRAFT) closeUp(parts, roomFor(before, maxT, writeGlb('Lanxess Arena', parts, extras).length, maxB))
  const glb = writeGlb('Lanxess Arena', parts, extras)
  await Bun.write(new URL(`../models/${ID}${hi ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(hi ? 'detail' : 'low', before, '->', count(), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
