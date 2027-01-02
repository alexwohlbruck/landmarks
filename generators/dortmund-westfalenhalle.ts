/**
 * Westfalenhalle, Dortmund (opened 1952; signed "Westfalenhalle 1" in 2016): the
 * oval arena with its crescent foyer and its east entrance. Low and detail.
 *
 * Frame while drawing: x along the oval's long axis, y along its short one
 * (5 degrees west of north), z up, metres. Origin: centre of the oval,
 * 7.456760 E 51.496494 N, bearing 354.97.
 *
 * One model = OSM way/23920094, which holds the oval, the crescent on the
 * north-east and the entrance block on the east. Everything else is joined on
 * at ground level but is mapped (and drawn by the map) on its own: the
 * congress centre way/23925366, its glass foyer way/951278084, hall 2 with the
 * link way/128400918, and the covered walk way/313530741.
 * The walls stop short of those neighbours: the oval's half axes are drawn
 * 0.5 m short (57.9 x 48.1 for 58.4 x 48.6), and the entrance's south wall
 * 0.6 m short of the glass foyer, so the map's 1.5 m grid leaves them alone.
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/23920094 (Wikidata Q516072, listed monument A 0570).
 *  - DOM/DGM/DOP/LoD2 Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0
 *    https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Photos (Wikimedia Commons):
 *  - Messe dortmund westfalenhallen 2.jpg — Arne Müseler / www.arne-mueseler.com, CC BY-SA 3.0 de
 *    https://commons.wikimedia.org/wiki/File:Messe_dortmund_westfalenhallen_2.jpg
 *  - Westfalenhalle dortmund 3.jpg — Arne Müseler / www.arne-mueseler.com, CC BY-SA 3.0 de
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle_dortmund_3.jpg
 *  - Westfalenhalle dortmund 5.jpg — Arne Müseler / www.arne-mueseler.com, CC BY-SA 3.0 de
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle_dortmund_5.jpg
 *  - Westfalenhalle dortmund 6.jpg — Arne Müseler / www.arne-mueseler.com, CC BY-SA 3.0 de
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle_dortmund_6.jpg
 *  - Westfalenhalle 1 Dortmund.JPG — Tbachner, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle_1_Dortmund.JPG
 *  - Westfalenhalle 1, Haupteingang.jpg — Joehawkins, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle_1,_Haupteingang.jpg
 *  - Westfalenhalle 1.jpg — Tbachner at German Wikipedia, Public domain
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle_1.jpg
 *  - Westfalenhalle Dortmund - panoramio.jpg — Helfmann, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle_Dortmund_-_panoramio.jpg
 *  - Westfalenhalle Dortmund, 2003 - panoramio.jpg — Helfmann, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle_Dortmund,_2003_-_panoramio.jpg
 *  - Westfalenhalle-Dortmu 2210.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle-Dortmu_2210.JPG
 *  - Westfalenhalle-Dortmu 2213.JPG — Mbdortmund, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Westfalenhalle-Dortmu_2213.JPG
 *  - Westfaliahalldortmundnrwgermany.jpg — Doemgesmedia, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Westfaliahalldortmundnrwgermany.jpg
 *  - Zuganker Dachkonstruktion Westfalenhalle.JPG — Helfmann at German Wikipedia, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Zuganker_Dachkonstruktion_Westfalenhalle.JPG
 *
 * Measured in the surface model (above y = 0): eaves 18.6 m, second roof ring
 *    23.9, raised cap 26.7 to 28.6, top of the sign 37.6, lift tower 20.6,
 *    crescent 6.1, entrance roof 5.5, sign wall 8.6, north box 3.7. Plan of the
 *    roof rings, the 20 piers, hatches, catwalk and roof light from the
 *    orthophoto. Cameras solved for five photos agree to 2 to 5 pixels.
 * Counted: 20 bays, 6 fields to a bay. The smoke hatches stand in
 *    pairs either side of the ribs as in the orthophoto; 38 drawn, not counted singly.
 * Simplified: each field has 3 x 12 panes; the detail model draws 2 x 8 square
 *    ones, the low model 4 x 4 panels to a bay.
 * From photos: sill 5.1 m above the street, bands, sign, entrance front.
 * Estimated: windows and doors of the ground floor (partly seen), the outside
 *    stairs beside the lift tower, crescent glazing and canopy posts, depth of
 *    the portal. The low entrance on the north is from the surface model and the
 *    orthophoto only: no photo shows it, so it is plain and without lettering.
 * The rooftop sign turns: photos show the brewery U and the insurer's C from
 *    the same sides. Drawn still, U to the south, C to the north; its red is the
 *    piers' red (the real one is browner) and the C is slate, to stay at six
 *    materials. Lettering: famous-sign exception, detail model only.
 * Left out: hall 2's old mast canopy (2006 photo, not the arena's), flags,
 *    advertising text, the insurer's small print.
 *
 * Night: the glass drum, foyer and doors glow. The photo listing has no night view,
 *    so the rooftop sign stays unlit and nothing is floodlit.
 * Ground: flat. y = 0 is 117.2 m a.s.l., the lowest map terrain at the outline;
 *    the street is 0.3 m higher and the doors stand on it.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { writeFileSync } from 'node:fs'

type P2 = [number, number]
const rad = (d: number) => (d * Math.PI) / 180

// ===== Measured frame ========================================================
/** Glass drum: half axes of the wall, metres. The roof edge stands 0.6 m out. */
const A = 57.9, B = 48.1
const G = 0.3 // street above y = 0
const SILL = 5.4, HEAD = 17.25, EAVE = 18.65
/** The roof's inner rings: second ring (a 20-gon) and the raised cap. */
const R2 = { a: 36.3, b: 26.6, z: 23.9 }, CAP = { a: 26.2, b: 17.2, z0: 25.55, z1: 26.7, top: 28.6 }

/** Parameter angle (0 = +y, 90 = +x) at a fraction of the drum's perimeter. */
const arc = (() => {
  const N = 7200, s = [0]
  for (let i = 1; i <= N; i++) {
    const t0 = (2 * Math.PI * (i - 1)) / N, t1 = (2 * Math.PI * i) / N
    s.push(s[i - 1] + Math.hypot(A * (Math.sin(t1) - Math.sin(t0)), B * (Math.cos(t1) - Math.cos(t0))))
  }
  return (f: number): number => {
    const turns = Math.floor(f), want = (f - turns) * s[N]
    let lo = 0, hi = N
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (s[m] <= want) lo = m; else hi = m }
    return 2 * Math.PI * (turns + (lo + (want - s[lo]) / (s[hi] - s[lo])) / N)
  }
})()
/** Point on the drum at angle t, d metres outside the wall. */
const at = (t: number, d: number, z: number): V3 => [(A + d) * Math.sin(t), (B + d) * Math.cos(t), z]
const ell = (a: number, b: number, t: number, z: number): V3 => [a * Math.sin(t), b * Math.cos(t), z]

// ===== Drawing helpers =======================================================
/** A flat polygon turned to face n. */
function poly(part: Part, pts: V3[], n: V3, normal?: V3) {
  const q = pts.slice()
  let g: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) {
    const u = [0, 1, 2].map((k: number) => q[i][k] - q[0][k]), v = [0, 1, 2].map((k: number) => q[i + 1][k] - q[0][k])
    g = [g[0] + u[1] * v[2] - u[2] * v[1], g[1] + u[2] * v[0] - u[0] * v[2], g[2] + u[0] * v[1] - u[1] * v[0]]
  }
  if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0) q.reverse()
  for (let i = 1; i + 1 < q.length; i++) part.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, normal && [normal, normal, normal])
}
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
type Face = { P: (s: number, z: number, d: number) => V3; t: P2; n: P2; L: number }
/** A wall plane from a to b with the outside on its right; s along it, d outwards. */
function face(a: P2, b: P2): Face {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: P2 = [t[1], -t[0]]
  return { t, n, L, P: (s: number, z: number, d: number): V3 => [a[0] + t[0] * s + n[0] * d, a[1] + t[1] * s + n[1] * d, z] }
}
/** A box on a face; `skip` leaves out f(ront) k(back) l r t b. The back is off unless asked for with K. */
function box(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  const { P, t, n } = F, on = (c: string) => !skip.includes(c)
  if (on('f')) poly(part, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], [n[0], n[1], 0])
  if (!on('K')) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z1, d0), P(s0, z1, d0)], [-n[0], -n[1], 0])
  if (on('l')) poly(part, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], [-t[0], -t[1], 0])
  if (on('r')) poly(part, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], [t[0], t[1], 0])
  if (on('t')) poly(part, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], UP)
  if (on('b')) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], DOWN)
}
/** The drum's tangent plane at angle t, s = 0 at the tangent point. Seen from outside, s runs to the right. */
function tangent(t: number, d = 0): Face {
  const p = at(t, d, 0), dx = A * Math.cos(t), dy = -B * Math.sin(t), l = Math.hypot(dx, dy)
  // clockwise travel has the outside on its left, so run the other way
  const u: P2 = [-dx / l, -dy / l]
  return face([p[0], p[1]], [p[0] + u[0], p[1] + u[1]])
}
/** A curved band round the drum: outer face, and on request its top, bottom and ends. */
function band(part: Part, ts: number[], d0: number, d1: number, z0: number, z1: number, sides = 'tb') {
  for (let i = 0; i + 1 < ts.length; i++) {
    const a = ts[i], b = ts[i + 1], m = (a + b) / 2, n: V3 = [Math.sin(m) / A, Math.cos(m) / B, 0]
    if (!sides.includes('F')) poly(part, [at(a, d1, z0), at(b, d1, z0), at(b, d1, z1), at(a, d1, z1)], n)
    if (sides.includes('t')) poly(part, [at(a, d0, z1), at(b, d0, z1), at(b, d1, z1), at(a, d1, z1)], UP)
    if (sides.includes('b')) poly(part, [at(a, d0, z0), at(b, d0, z0), at(b, d1, z0), at(a, d1, z0)], DOWN)
  }
}
/** A square-ish bar from a to b lying on a surface: top and two sides, h high, w wide. */
function rib(part: Part, a: V3, b: V3, w: number, h: number, ends = true) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), s: P2 = [(-(b[1] - a[1]) / l) * w / 2, ((b[0] - a[0]) / l) * w / 2]
  const c = (p: V3, k: number, z: number): V3 => [p[0] + s[0] * k, p[1] + s[1] * k, p[2] + z]
  const lo = -0.12
  poly(part, [c(a, -1, h), c(b, -1, h), c(b, 1, h), c(a, 1, h)], UP)
  poly(part, [c(a, 1, lo), c(b, 1, lo), c(b, 1, h), c(a, 1, h)], [s[0], s[1], 0])
  poly(part, [c(a, -1, lo), c(b, -1, lo), c(b, -1, h), c(a, -1, h)], [-s[0], -s[1], 0])
  if (!ends) return
  poly(part, [c(a, 1, lo), c(a, -1, lo), c(a, -1, h), c(a, 1, h)], [a[0] - b[0], a[1] - b[1], 0])
  poly(part, [c(b, 1, lo), c(b, -1, lo), c(b, -1, h), c(b, 1, h)], [b[0] - a[0], b[1] - a[1], 0])
}

/** A square bar between two points in space, open at its ends (they stand inside other parts). */
function beam(part: Part, a: V3, b: V3, w: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), s: P2 = [(-(b[1] - a[1]) / l) * w / 2, ((b[0] - a[0]) / l) * w / 2]
  const c = (p: V3, k: number, z: number): V3 => [p[0] + s[0] * k, p[1] + s[1] * k, p[2] + (z * w) / 2]
  poly(part, [c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1)], UP)
  poly(part, [c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1)], DOWN)
  for (const k of [1, -1]) poly(part, [c(a, k, -1), c(b, k, -1), c(b, k, 1), c(a, k, 1)], [s[0] * k, s[1] * k, 0])
}

export function build(detail: boolean) {
  const roof = new Part(), pale = new Part(), trim = new Part(), win = new Part(), red = new Part(), gold = new Part()

  // ----- the drum: 20 bays, a bay in the middle of every side --------------------
  const FIELDS = detail ? 6 : 4
  const pier = (k: number) => arc((k + 0.5) / 20)
  for (let k = 0; k < 20; k++) {
    const ts = Array.from({ length: FIELDS + 1 }, (_: unknown, i: number) => arc((k + 0.5 + i / FIELDS) / 20))
    const mid = (((pier(k) + pier(k + 1)) / 2) * 180) / Math.PI
    // base: set back under the glass, flush and white round the south-west yard
    const flush = mid > 185 && mid < 260, hidden = mid < 100 || (mid > 100 && mid < 185)
    const bd = flush ? 0 : -1.0, base = flush ? trim : pale
    band(base, ts, 0, bd, 0, flush ? SILL : 5.0, '')
    if (!flush) band(trim, ts, bd, 0, 5.0, SILL, 'b')
    band(trim, ts, 0, 0.27, 5.0, SILL, 'tb')
    // upper white band, red eaves band, roof edge
    band(trim, ts, 0, 0, HEAD, 18.0, '')
    band(red, ts, 0, 0.14, 18.0, 18.42, 'b')
    band(roof, ts, 0, 0.6, 18.42, EAVE, 'b')
    // glass
    if (detail) {
      band(win, ts, 0, 0, SILL, HEAD, '')
      const rows = 8
      for (let r = 1; r < rows; r++) { const z = SILL + ((HEAD - SILL) * r) / rows; band(trim, ts, 0, 0.09, z - 0.065, z + 0.065, 'tb') }
      band(trim, ts, 0, 0.16, HEAD - 0.1, HEAD + 0.12, 'tb')
      for (let i = 0; i <= FIELDS * 2; i++) {
        if (i === 0 || i === FIELDS * 2) continue
        const main = i % 2 === 0, F = tangent(main ? ts[i / 2] : (ts[(i - 1) / 2] + ts[(i + 1) / 2]) / 2, main ? 0 : -0.012)
        const w = main ? 0.1 : 0.065
        box(trim, F, -w, w, SILL, main ? 18.0 : HEAD, -0.05, main ? 0.2 : 0.12, 'tb')
      }
    } else {
      band(trim, ts, 0, 0, SILL, HEAD, '')
      for (let i = 0; i < FIELDS; i++) for (let r = 0; r < 4; r++) {
        const a = at(ts[i], 0, 0), b = at(ts[i + 1], 0, 0), F = face([b[0], b[1]], [a[0], a[1]]), h = (HEAD - SILL) / 4
        const s0 = i === FIELDS - 1 ? 0.55 : 0.19, s1 = F.L - (i === 0 ? 0.55 : 0.19)
        poly(win, [F.P(s0, SILL + h * r + 0.16, 0.06), F.P(s1, SILL + h * r + 0.16, 0.06), F.P(s1, SILL + h * (r + 1) - 0.16, 0.06), F.P(s0, SILL + h * (r + 1) - 0.16, 0.06)], [F.n[0], F.n[1], 0])
      }
    }
    // red pier with its cap at the eaves, and the column behind it
    const F = tangent(pier(k))
    box(red, F, -0.3, 0.3, 0, 17.2, -0.1, 0.4, 'tb')
    box(red, F, -0.55, 0.55, 17.2, 18.75, -0.1, 0.85, '')
    box(pale, F, -0.6, 0.6, 0, 5.0, -1.1, 0.02, 'tb')
    // ground floor: glass block panels, doors and small windows where the wall is free
    if (hidden) continue
    const wallF = (f: number) => { const t = arc((k + 0.5 + f) / 20), G1 = tangent(t, bd); return G1 }
    if (flush) {
      for (const f of [0.2, 0.32, 0.8]) box(win, wallF(f), -0.55, 0.55, 2.4, 3.6, -0.3, 0.07, 'b')
      box(win, wallF(0.55), -0.9, 0.9, G, 2.7, -0.3, 0.07, 'b')
    } else {
      box(win, wallF(0.22), -1.7, 1.7, 1.2, 4.3, -0.3, 0.07, 'b')
      box(trim, wallF(0.5), -1.1, 1.1, G - 0.1, 2.9, -0.3, 0.08, 'b')
      box(win, wallF(0.78), -1.7, 1.7, 1.2, 4.3, -0.3, 0.07, 'b')
      if (detail) for (const s of [-0.5, 0.5]) box(win, wallF(0.5), s - 0.32, s + 0.32, 1.4, 2.4, 0, 0.14, 'b')
    }
  }

  // ----- roof -----------------------------------------------------------------
  // rings of a 20-gon on the pier lines: eaves (curved), a seam half way, the second ring, the foot of the cap
  const line = (k: number) => pier(k)
  const inner = (k: number) => { const t = line(k), x = A * Math.sin(t), y = B * Math.cos(t); return Math.atan2(x / R2.a, y / R2.b) * 0.5 + 0.5 * wrap(t, Math.atan2(x / R2.a, y / R2.b)) }
  function wrap(t: number, near: number) { while (t - near > Math.PI) t -= 2 * Math.PI; while (t - near < -Math.PI) t += 2 * Math.PI; return t }
  const EDGE = 0.6
  for (let k = 0; k < 20; k++) {
    const e0 = at(line(k), EDGE, EAVE), e1 = at(line(k + 1), EDGE, EAVE)
    const s0 = ell(R2.a, R2.b, inner(k), R2.z), s1 = ell(R2.a, R2.b, inner(k + 1), R2.z)
    const f = 0.52, mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]
    const m0 = mix(e0, s0, f), m1 = mix(e1, s1, f)
    m0[2] += 0.15; m1[2] += 0.15
    const u = [e1[0] - e0[0], e1[1] - e0[1], 0], v = [s0[0] - e0[0], s0[1] - e0[1], s0[2] - e0[2]]
    let n: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    if (n[2] < 0) n = [-n[0], -n[1], -n[2]]
    const nl = Math.hypot(n[0], n[1], n[2]); n = [n[0] / nl, n[1] / nl, n[2] / nl]
    const cnt = detail ? 6 : 4
    const edge = Array.from({ length: cnt + 1 }, (_: unknown, i: number) => at(arc((k + 0.5 + i / cnt) / 20), EDGE, EAVE))
    // a triangle fan from the curved eaves to the straight seam
    for (let i = 0; i < cnt; i++) {
      const a = mix(m0, m1, i / cnt), b = mix(m0, m1, (i + 1) / cnt)
      poly(roof, [edge[i], edge[i + 1], b, a], UP, n)
    }
    poly(roof, [m0, m1, s1, s0], UP, n)
    // the pale second ring, planar bays down from the cap
    const c0 = ell(CAP.a - 2, CAP.b - 1.6, inner(k), CAP.z0 + 0.28), c1 = ell(CAP.a - 2, CAP.b - 1.6, inner(k + 1), CAP.z0 + 0.28)
    poly(pale, [s0, s1, c1, c0], UP)
    // seams: the ribs on the pier lines, the step half way and at the second ring
    rib(pale, e0, m0, detail ? 0.34 : 0.5, 0.2, false); rib(pale, m0, s0, detail ? 0.34 : 0.5, 0.2)
    if (detail) {
      rib(roof, m0, m1, 0.22, 0.14, false)
      rib(pale, s0, s1, 0.35, 0.16, false)
      // standing seams of the sheets, a few to a bay, parallel to its axis
      for (const g of [0.25, 0.5, 0.75]) {
        const p = mix(e0, e1, g), top = mix(s0, s1, g), q = mix(m0, m1, g)
        const lift = at(arc((k + 0.5 + g) / 20), EDGE - 0.2, EAVE)
        rib(roof, [lift[0], lift[1], lift[2] + 0.02], q, 0.12, 0.09, false); rib(roof, q, top, 0.12, 0.09)
        void p
      }
      // smoke hatches either side of each rib, near the eaves
      for (const g of [0.13, 0.87]) {
        if ((k === 4 || k === 14) && g === (k === 4 ? 0.13 : 0.87)) continue
        const o = mix(mix(e0, e1, g), mix(s0, s1, g), 0.21), t = tangent(arc((k + 0.5 + g) / 20)), H = face([o[0], o[1]], [o[0] + t.t[0], o[1] + t.t[1]])
        box(trim, H, -0.7, 0.7, o[2] - 0.4, o[2] + 0.55, -0.95, 0.95, 'bK')
      }
    }
  }
  // the raised cap: a low glazed rim under a shallow dome
  {
    const n = detail ? 40 : 20, rings = detail ? 5 : 3, ang = (i: number) => (2 * Math.PI * i) / n
    const hz = (r: number) => CAP.z1 + (CAP.top - CAP.z1) * (1 - Math.pow(r, 1.7))
    const nrm = (x: number, y: number): V3 => { const r = Math.min(1, Math.hypot(x / CAP.a, y / CAP.b)); const s = r < 1e-3 ? 0 : (CAP.top - CAP.z1) * 1.7 * Math.pow(r, 0.7) / r, v: V3 = [(s * x) / CAP.a ** 2, (s * y) / CAP.b ** 2, 1], l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l] }
    for (let i = 0; i < n; i++) {
      const a = ang(i), b = ang(i + 1), m = (a + b) / 2, o: V3 = [Math.sin(m) / CAP.a, Math.cos(m) / CAP.b, 0]
      const w = (t: number, z: number) => ell(CAP.a - 0.35, CAP.b - 0.35, t, z), e = (t: number, z: number) => ell(CAP.a, CAP.b, t, z)
      poly(trim, [w(a, CAP.z0 - 0.4), w(b, CAP.z0 - 0.4), w(b, CAP.z1 - 0.2), w(a, CAP.z1 - 0.2)], o)
      poly(pale, [w(a, CAP.z1 - 0.2), w(b, CAP.z1 - 0.2), e(b, CAP.z1 - 0.2), e(a, CAP.z1 - 0.2)], DOWN)
      poly(pale, [e(a, CAP.z1 - 0.2), e(b, CAP.z1 - 0.2), e(b, CAP.z1), e(a, CAP.z1)], o)
      for (let r = 0; r < rings; r++) {
        const r0 = 1 - r / rings, r1 = 1 - (r + 1) / rings
        const p = [ell(CAP.a * r0, CAP.b * r0, a, hz(r0)), ell(CAP.a * r0, CAP.b * r0, b, hz(r0)), ell(CAP.a * r1, CAP.b * r1, b, hz(r1)), ell(CAP.a * r1, CAP.b * r1, a, hz(r1))]
        const N = p.map((q: V3) => nrm(q[0], q[1]))
        roof.tri(p[0], p[2], p[1], undefined, undefined, undefined, [N[0], N[2], N[1]])
        if (r < rings - 1) roof.tri(p[0], p[3], p[2], undefined, undefined, undefined, [N[0], N[3], N[2]])
      }
      if (detail) { // upright ribs of the rim
        const p = w(m, 0), q = w(m + 0.01, 0), F = face([q[0], q[1]], [p[0], p[1]])
        box(pale, F, -0.3, 0.3, CAP.z0 - 0.3, CAP.z1 - 0.15, -0.1, 0.12, 'tb')
      }
    }
    // the sheets' ribs run across the short axis
    const step = detail ? 3.2 : 6.4
    for (let x = -22.4; x <= 22.5; x += step) {
      const y = CAP.b * Math.sqrt(1 - (x / CAP.a) ** 2) - 0.1, seg = detail ? 6 : 4
      const pt = (v: number): V3 => { const yy = y * v; return [x, yy, hz(Math.hypot(x / CAP.a, yy / CAP.b)) + (Math.abs(v) < 0.99 ? 0.03 : 0)] }
      for (let i = 0; i < seg; i++) rib(roof, pt(-1 + (2 * i) / seg), pt(-1 + (2 * (i + 1)) / seg), detail ? 0.2 : 0.35, 0.17, i === 0 || i === seg - 1)
    }
  }

  // ----- the sign on top: a crowned shield with the brewery U, a C on its back ----
  {
    const Z0 = 28.45, W = 1.7, CZ = 33.0, BODY = 35.75
    // steel platform
    const deck = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => box(part, face([x0, y0], [x1, y0]), 0, x1 - x0, z0, z1, y0 - y1, 0, skip + 'K')
    if (detail) {
      for (const v of [-4.35, -1.45, 1.45, 4.35]) { deck(trim, -4.53, 4.53, v - 0.16, v + 0.16, 29.85, 30.15, ''); deck(trim, v - 0.16, v + 0.16, -4.5, 4.5, 29.88, 30.12, '') }
      for (const v of [-4.35, 4.35]) { deck(trim, -4.5, 4.5, v - 0.12, v + 0.12, 28.75, 28.95, ''); deck(trim, v - 0.12, v + 0.12, -4.47, 4.47, 28.77, 28.93, '') }
      for (const [x, y] of [[-4.35, -4.35], [0, -4.35], [4.35, -4.35], [4.35, 0], [4.35, 4.35], [0, 4.35], [-4.35, 4.35], [-4.35, 0]] as P2[]) deck(trim, x - 0.14, x + 0.14, y - 0.14, y + 0.14, 28.0, 29.86, 'tb')
      for (const [a, b] of [[[-4.35, -4.35], [0, -4.35]], [[4.35, -4.35], [0, -4.35]], [[-4.35, 4.35], [0, 4.35]], [[4.35, 4.35], [0, 4.35]], [[-4.35, -4.35], [-4.35, 0]], [[-4.35, 4.35], [-4.35, 0]], [[4.35, -4.35], [4.35, 0]], [[4.35, 4.35], [4.35, 0]]] as [P2, P2][]) {
        beam(trim, [a[0], a[1], 28.9], [b[0], b[1], 29.9], 0.2)
      }
    } else deck(trim, -4.5, 4.5, -4.5, 4.5, 28.0, 30.1, 'b')
    // pedestal
    const ped = (z: number, h: number): V3[] => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]]
    trim.loft([ped(detail ? 28.4 : 30.0, detail ? 1.35 : 1.0), ped(31.6, 0.35)])
    void Z0
    // the shield faces 20 degrees west of the frame's south; u runs to the reader's right
    const yaw = rad(-15), T = 0.45
    const place = (u: number, z: number, d: number): V3 => [u * Math.cos(yaw) - -d * Math.sin(yaw) * -1, u * Math.sin(yaw) - d * Math.cos(yaw), z]
    const f = place(0, 0, 1), fn: V3 = [f[0], f[1], 0], bn: V3 = [-f[0], -f[1], 0]
    const seg = detail ? 12 : 8
    const shield: P2[] = [] // counter-clockwise seen from the front
    for (let i = 0; i <= seg; i++) { const a = Math.PI + (Math.PI * i) / seg; shield.push([W * Math.cos(a), CZ + W * Math.sin(a)]) }
    shield.push([W, BODY], [1.32, BODY], [1.32, 36.25], [0.92, 36.25], [0.92, 36.75], [0.5, 36.75], [0.5, 37.2], [0, 37.6], [-0.5, 37.2], [-0.5, 36.75], [-0.92, 36.75], [-0.92, 36.25], [-1.32, 36.25], [-1.32, BODY], [-W, BODY])
    shield.forEach((p: P2, i: number) => {
      const q = shield[(i + 1) % shield.length], a = place(p[0], p[1], T), b = place(q[0], q[1], T), o = place(q[1] - p[1], 0, 0)
      poly(red, [a, b, place(q[0], q[1], -T), place(p[0], p[1], -T)], [o[0], o[1], p[0] - q[0]])
    })
    for (const s of [1, -1]) { // faces as horizontal strips
      const n = s > 0 ? fn : bn
      for (let i = 0; i < seg / 2; i++) {
        const l0 = shield[i], l1 = shield[i + 1], r0 = shield[seg - i], r1 = shield[seg - i - 1]
        poly(red, [l0, l1, r1, r0].map(([u, z]: P2) => place(u, z, T * s)), n)
      }
      for (const [w, z0, z1] of [[W, CZ, BODY], [1.32, BODY, 36.25], [0.92, 36.25, 36.75], [0.5, 36.75, 37.2]]) poly(red, [place(-w, z0, T * s), place(w, z0, T * s), place(w, z1, T * s), place(-w, z1, T * s)], n)
      poly(red, [place(-0.5, 37.2, T * s), place(0.5, 37.2, T * s), place(0, 37.6, T * s)], n)
    }
    const U = new Pen()
    U.moveTo([-0.95, 35.35]).lineTo([-0.95, CZ - 0.05]).arc([0, CZ - 0.05], Math.PI, detail ? 10 : 6).lineTo([0.95, 35.35])
    strokes(gold, U.paths, { width: 0.82, depth: 0.12, place: (u: number, v: number, w: number) => place(u, v, T - 0.02 + w) })
    // back: the insurer's C on a white field
    const back = (u: number, v: number, w: number): V3 => place(-u, v, -T - w)
    const fieldPts: P2[] = [...Array.from({ length: seg + 1 }, (_: unknown, i: number): P2 => { const a = Math.PI + (Math.PI * i) / seg; return [1.5 * Math.cos(a), CZ + 1.5 * Math.sin(a)] }), [1.5, 35.55], [-1.5, 35.55]]
    poly(trim, fieldPts.map(([u, v]: P2) => back(u, v, 0.08)), bn)
    fieldPts.forEach((p: P2, i: number) => { const q = fieldPts[(i + 1) % fieldPts.length], o = back(q[1] - p[1], 0, 0), z = back(0, 0, 0); poly(trim, [back(p[0], p[1], 0), back(q[0], q[1], 0), back(q[0], q[1], 0.08), back(p[0], p[1], 0.08)], [o[0] - z[0], o[1] - z[1], p[0] - q[0]]) })
    const C = new Pen()
    for (const r of detail ? [0.62, 1.04] : [0.85]) C.moveTo([r * Math.cos(rad(38)), 33.5 + r * Math.sin(rad(38))]).arc([0, 33.5], rad(284), detail ? 14 : 8)
    strokes(win, C.paths, { width: detail ? 0.3 : 0.6, depth: 0.1, place: (u: number, v: number, w: number) => back(u, v, 0.06 + w) })
  }

  // ----- lift tower on the south-west and the catwalk from it to the sign ---------
  {
    const t = rad(225.3), F = tangent(t)
    box(trim, F, -2.2, 2.2, 0, 20.6, -0.6, 4.7, 'bK')
    box(roof, F, -2.3, 2.3, 20.6, 20.85, -0.7, 4.8, 'K')
    if (detail) { box(win, F, -0.7, 0.7, G, 2.7, 4.6, 4.88, 'b'); box(pale, F, -2.28, 2.28, 0, 1.2, -0.5, 4.8, 'b') }
    // the yard's two outside stairs
    if (detail) for (const side of [-1, 1]) for (let i = 0; i < 7; i++) {
      const Q = tangent(t - side * 0.118 - side * 0.0135 * i, 0.02)
      box(pale, Q, -0.42, 0.42, 0, 2.9 - i * 0.37, 0, 1.4, 'b')
    }
    const w = 0.9, h = detail ? 0.75 : 0.6, m = pale
    const surf = (p: P2): number => { // roof height under a point
      const r2 = Math.hypot(p[0] / R2.a, p[1] / R2.b), rc = Math.hypot(p[0] / CAP.a, p[1] / CAP.b), re = Math.hypot(p[0] / (A + EDGE), p[1] / (B + EDGE))
      if (rc < 1) return CAP.z1 + (CAP.top - CAP.z1) * (1 - Math.pow(rc, 1.7))
      if (r2 < 1) return CAP.z0 + (R2.z - CAP.z0) * ((rc - 1) / (rc / r2 - 1))
      return R2.z + (EAVE - R2.z) * ((r2 - 1) / (r2 / re - 1))
    }
    const p0 = at(t, 0.2, 0), c = ell(CAP.a + 0.9, CAP.b + 0.9, rad(222), 0)
    const path: P2[] = [[p0[0], p0[1]], [(p0[0] + c[0]) / 2, (p0[1] + c[1]) / 2], [c[0], c[1]]]
    for (const g of detail ? [214, 206, 198, 190, 183] : [205, 190, 183]) { const q = ell(CAP.a + 0.9, CAP.b + 0.9, rad(g), 0); path.push([q[0], q[1]]) }
    path.push([-1.2, -12], [-1.2, -4.4])
    for (let i = 0; i + 1 < path.length; i++) {
      const a: V3 = [path[i][0], path[i][1], surf(path[i])], b: V3 = [path[i + 1][0], path[i + 1][1], surf(path[i + 1])]
      rib(m, a, b, w, h, true)
    }
  }

  // ----- the crescent foyer on the north-east ------------------------------------
  {
    const RO = 0.17, t0 = rad(8.2), t1 = rad(77.5), n = detail ? 36 : 14
    const out = (t: number, k: number, z: number): V3 => ell(A * (1 + RO) + 0.5 + k, B * (1 + RO) + 0.5 + k, t, z)
    const ts = Array.from({ length: n + 1 }, (_: unknown, i: number) => t0 + ((t1 - t0) * i) / n)
    for (let i = 0; i < n; i++) {
      const a = ts[i], b = ts[i + 1], m = (a + b) / 2, o: V3 = [Math.sin(m) / A, Math.cos(m) / B, 0]
      const strip = (part: Part, k: number, z0: number, z1: number, u0 = 0, u1 = 1) => poly(part, [out(a + (b - a) * u0, k, z0), out(a + (b - a) * u1, k, z0), out(a + (b - a) * u1, k, z1), out(a + (b - a) * u0, k, z1)], o)
      strip(pale, 0, 0, 5.4)
      strip(trim, 0.45, 5.4, 6.15)
      poly(trim, [out(a, 0, 5.4), out(b, 0, 5.4), out(b, 0.45, 5.4), out(a, 0.45, 5.4)], DOWN)
      poly(pale, [at(a, -0.05, 5.8), at(b, -0.05, 5.8), out(b, 0.45, 6.15), out(a, 0.45, 6.15)], UP)
      strip(win, 0.07, 3.75, 5.25, detail ? 0.1 : 0.05, detail ? 0.9 : 0.95)
      if (i > 0 || !detail) strip(win, 0.07, G + 0.1, 2.9, detail ? 0.06 : 0.04, detail ? 0.94 : 0.96)
      // glass canopy over the pavement
      if (a > rad(20)) {
        const pts = [out(a, 0, 3.35), out(b, 0, 3.35), out(b, 2.7, 3.1), out(a, 2.7, 3.1)]
        poly(pale, pts, UP); poly(pale, pts.map((p: V3): V3 => [p[0], p[1], p[2] - 0.15]), DOWN)
        strip(pale, 2.7, 2.95, 3.1)
        if (detail && i % 3 === 0) rib(trim, out(a, 0, 3.35), out(a, 2.5, 3.118), 0.16, 0.12)
        if (detail && i % 3 === 0 && i > 6) { const p = out(a, 2.2, 0), q = out(a, 2.3, 0); box(trim, face([p[0], p[1]], [q[0], q[1]]), 0, 0.14, 0, 3.02, -0.07, 0.07, 'tbK') }
      }
    }
    const firstCan = ts.find((a: number) => a > rad(20)) as number
    for (const [a, s] of [[firstCan, -1], [t1, 1]] as P2[]) poly(pale, [out(a, 0, 3.2), out(a, 2.7, 2.95), out(a, 2.7, 3.1), out(a, 0, 3.35)], [Math.cos(a) * s, -Math.sin(a) * s, 0])
    // ends
    for (const [t, s] of [[t0, -1], [t1, 1]] as P2[]) {
      const nn: V3 = [Math.cos(t) * s, -Math.sin(t) * s, 0]
      // the wall ends right under the roof's own slope
      const p = at(t, -0.05, 5.8), q = out(t, 0, 0), e = out(t, 0.45, 6.15)
      const zr = 5.8 + (0.35 * Math.hypot(q[0] - p[0], q[1] - p[1])) / Math.hypot(e[0] - p[0], e[1] - p[1])
      poly(pale, [at(t, -1.2, 0), q, out(t, 0, 5.4), out(t, 0, zr), p, at(t, -1.2, 5.8)], nn)
      poly(trim, [out(t, 0, 5.4), out(t, 0.45, 5.4), out(t, 0.45, 6.15), out(t, 0, zr)], nn)
    }
    if (detail) for (let i = 0; i < 18; i++) { // the row of roof lights beside the drum
      const H = tangent(rad(14 + i * 3.4), 3.0)
      box(trim, H, -0.5, 0.5, 5.7, 6.45, -0.5, 0.5, 'bK')
    }
  }

  // ----- the entrance on the east: a flat block behind a bowed sign wall -----------
  signWall({ x: 82.0, yc: -0.5, h0: -10.3, h1: 9.3, top: 8.6, open: [-5.0, 4.2], openTop: 4.7, canopy: [-5.4, 4.9, 4.7], dir: 'E', words: true })
  {
    const y0 = -7.9, y1 = 8.3, X0 = 57.2, X1 = 82.0, z = 5.5
    const xs = X1 + (y0 + 0.5) ** 2 / 48 + 0.1, xn = X1 + (y1 + 0.5) ** 2 / 48 + 0.1 // the sign wall's back at the two corners
    const S = face([X0, y0], [xs, y0]), N = face([xn, y1], [X0, y1])
    for (const F of [S, N]) {
      poly(pale, [F.P(0, 0, 0), F.P(F.L, 0, 0), F.P(F.L, z + 0.25, 0), F.P(0, z + 0.25, 0)], [F.n[0], F.n[1], 0])
      box(pale, F, 0, F.L, z, z + 0.25, -0.35, 0, 'fblr')
      poly(pale, [F.P(0, z, -0.35), F.P(F.L, z, -0.35), F.P(F.L, z + 0.25, -0.35), F.P(0, z + 0.25, -0.35)], [-F.n[0], -F.n[1], 0])
    }
    poly(roof, [[X0, y0 + 0.35, z], [xs, y0 + 0.35, z], [X1 + 0.1, -0.5, z], [xn, y1 - 0.35, z], [X0, y1 - 0.35, z]], UP)
    // the vaulted roof light down its middle
    const n = detail ? 8 : 4, yy = -0.4, r = 1.5
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (i / n), b = Math.PI * ((i + 1) / n), p = (g: number, x: number): V3 => [x, yy + r * Math.cos(g), z + 0.15 + 0.75 * Math.sin(g)]
      poly(trim, [p(a, 63.5), p(b, 63.5), p(b, 77.8), p(a, 77.8)], [0, Math.cos((a + b) / 2), Math.sin((a + b) / 2) + 0.01])
      for (const [x, s] of [[63.5, -1], [77.8, 1]] as P2[]) poly(trim, [p(a, x), p(b, x), [x, yy, z]], [s, 0, 0])
    }
    for (const s of [1, -1]) poly(trim, [[63.5, yy + r * s, z], [77.8, yy + r * s, z], [77.8, yy + r * s, z + 0.15], [63.5, yy + r * s, z + 0.15]], [0, s, 0])
    if (detail) {
      for (let x = 65.6; x < 77; x += 2.05) for (let i = 0; i < 6; i++) {
        const p = (g: number): V3 => [x, yy + 1.5 * Math.cos(g), z + 0.15 + 0.75 * Math.sin(g)]
        const a = p((Math.PI * i) / 6), b = p((Math.PI * (i + 1)) / 6)
        rib(pale, a, b, 0.14, 0.09, false)
      }
      for (const [x, y] of [[74, -6.2], [74.5, 6.0]] as P2[]) for (let i = 0; i < 8; i++) { // fan housings
        const a = (Math.PI * i) / 4, b = (Math.PI * (i + 1)) / 4, q = (g: number, zz: number): V3 => [x + 0.75 * Math.cos(g), y + 0.75 * Math.sin(g), zz]
        poly(pale, [q(a, z), q(b, z), q(b, z + 1.1), q(a, z + 1.1)], [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0])
        poly(pale, [q(a, z + 1.1), q(b, z + 1.1), [x, y, z + 1.1]], UP)
      }
    }
  }

  // ----- the small north entrance (surface model only: no photo) --------------------
  {
    const x0 = -8.0, x1 = 6.6, z = 3.7, yb = 46.8, yf = 58.8
    const W = face([x0, yf + 0.7], [x0, yb]), E1 = face([x1, yb], [x1, yf + 0.7])
    for (const F of [W, E1]) poly(pale, [F.P(0, 0, 0), F.P(F.L, 0, 0), F.P(F.L, z, 0), F.P(0, z, 0)], [F.n[0], F.n[1], 0])
    poly(roof, [[x0, yb, z], [x1, yb, z], [x1, yf + 0.65, z], [-0.7, yf + 0.05, z], [x0, yf + 0.65, z]], UP)
  }
  signWall({ x: 58.8, yc: -0.7, h0: -8.4, h1: 7.0, top: 6.7, open: [-4.4, 3.0], openTop: 2.75, canopy: [-7.4, 6.0, 2.75], dir: 'N', words: false })

  /**
   * A bowed sign wall with its portal: h runs along it (+y for the east wall,
   * +x for the north one), hollow towards the street, yellow along its edges.
   */
  function signWall(o: { x: number; yc: number; h0: number; h1: number; top: number; open: P2; openTop: number; canopy: [number, number, number]; dir: 'E' | 'N'; words: boolean }) {
    const bow = (h: number) => o.x + ((h - o.yc) ** 2) / (o.words ? 48 : 90)
    // h → plan; `d` is the distance out towards the street
    const pt = (h: number, d: number, z: number): V3 => (o.dir === 'E' ? [bow(h) + d, h, z] : [h, bow(h) + d, z])
    const O: V3 = o.dir === 'E' ? [1, 0, 0] : [0, 1, 0], S: V3 = o.dir === 'E' ? [0, 1, 0] : [1, 0, 0]
    const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
    const T = 0.5
    const cut = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_: unknown, i: number) => a + ((b - a) * i) / n)
    const m = detail ? 5 : 2
    const hs = [...cut(o.h0, o.open[0], m), ...cut(o.open[0], o.open[1], m).slice(1), ...cut(o.open[1], o.h1, m).slice(1)]
    const run = (part: Part, a: number, b: number, d: number, z0: number, z1: number, back = false) => {
      const list = [a, ...hs.filter((h: number) => h > a + 0.01 && h < b - 0.01), b]
      for (let i = 0; i + 1 < list.length; i++) poly(part, [pt(list[i], d, z0), pt(list[i + 1], d, z0), pt(list[i + 1], d, z1), pt(list[i], d, z1)], back ? neg(O) : O)
    }
    const flat = (part: Part, a: number, b: number, d0: number, d1: number, z: number, up: boolean) => {
      const list = [a, ...hs.filter((h: number) => h > a + 0.01 && h < b - 0.01), b]
      for (let i = 0; i + 1 < list.length; i++) poly(part, [pt(list[i], d0, z), pt(list[i + 1], d0, z), pt(list[i + 1], d1, z), pt(list[i], d1, z)], up ? UP : DOWN)
    }
    const end = (part: Part, h: number, d0: number, d1: number, z0: number, z1: number, s: number) => poly(part, [pt(h, d0, z0), pt(h, d1, z0), pt(h, d1, z1), pt(h, d0, z1)], s > 0 ? S : neg(S))
    // wall
    for (const back of [false, true]) { const d = back ? 0 : T; run(pale, o.h0, o.open[0], d, 0, o.openTop, back); run(pale, o.open[1], o.h1, d, 0, o.openTop, back); run(pale, o.h0, o.h1, d, o.openTop, o.top, back) }
    // yellow edge: caps on the ends and the top, standing a little proud
    const g = 0.24
    flat(gold, o.h0 - g, o.h1 + g, -0.06, T + 0.08, o.top + g, true)
    for (const d of [T + 0.08, -0.06]) { run(gold, o.h0 - g, o.h1 + g, d, o.top, o.top + g, d < 0) }
    flat(gold, o.h0, o.h1, T, T + 0.08, o.top, false); flat(gold, o.h0, o.h1, -0.06, 0, o.top, false)
    for (const [h, s] of [[o.h0, -1], [o.h1, 1]] as P2[]) {
      end(gold, h + s * g, -0.06, T + 0.08, 0, o.top + g, s)
      const a = Math.min(h, h + s * g), b = Math.max(h, h + s * g)
      for (const d of [T + 0.08, -0.06]) run(gold, a, b, d, 0, o.top, d < 0)
      end(gold, h, T, T + 0.08, 0, o.top, -s); end(gold, h, -0.06, 0, 0, o.top, -s)
    }
    // portal: jambs, ceiling and a glazed door screen at its back
    const D = -5.0, [p0, p1] = o.open
    end(pale, p0, D, T, 0, o.openTop, 1); end(pale, p1, D, T, 0, o.openTop, -1)
    flat(trim, p0, p1, D, T, o.openTop, false)
    run(pale, p0, p1, D, 0, o.openTop)
    const doors = 4, w = (p1 - p0 - 0.8) / doors
    for (let i = 0; i < doors; i++) run(win, p0 + 0.4 + i * w + 0.16, p0 + 0.4 + (i + 1) * w - 0.16, D + 0.07, G, o.openTop - 0.9)
    run(win, p0 + 0.5, p1 - 0.5, D + 0.07, o.openTop - 0.65, o.openTop - 0.25)
    if (detail) for (let i = 0; i < doors; i++) { const c = p0 + 0.4 + (i + 0.5) * w; run(trim, c - 0.07, c + 0.07, D + 0.14, G, o.openTop - 0.9); run(trim, c - w / 2 + 0.16, c + w / 2 - 0.16, D + 0.14, 1.1, 1.24) }
    // canopy slab
    const [c0, c1, cz] = o.canopy, reach = o.words ? 4.4 : 2.2, th = o.words ? 0.75 : 0.4
    run(pale, c0, c1, reach, cz, cz + th)
    flat(pale, c0, c1, T, reach, cz, false); flat(roof, c0, c1, T, reach, cz + th, true)
    end(pale, c0, T, reach, cz, cz + th, -1); end(pale, c1, T, reach, cz, cz + th, 1)
    if (!o.words) return
    // the name: a red panel between two white ones
    const z0 = 5.85, z1 = 7.75, a = o.h0 + 1.9, b = o.h1 - 2.0, e = 2.6, F1 = T + 0.12
    const sign = (part: Part, u: number, v: number) => { run(part, u, v, F1, z0, z1); flat(part, u, v, T, F1, z1, true); flat(part, u, v, T, F1, z0, false) }
    sign(trim, a, a + e); sign(red, a + e, b - e); sign(trim, b - e, b)
    end(trim, a, T, F1, z0, z1, -1); end(trim, b, T, F1, z0, z1, 1)
    if (!detail) return
    const word = letters('WESTFALENHALLE'), cap = 0.95, wide = b - a - 2 * e - 0.9, k = Math.min(cap, wide / word.width), mid = (a + b) / 2
    // seen from the street the reader's right is +y
    strokes(trim, word.pen.paths, { width: 0.2, depth: 0.08, place: (u: number, v: number, d: number) => pt(mid + (u - word.width / 2) * k, F1 - 0.02 + d, 6.32 + v * cap) })
    for (const h of [a + e / 2, b - e / 2]) { // the insurer's C on either side
      const c = new Pen(); c.moveTo([0.42 * Math.cos(rad(40)), 0.42 * Math.sin(rad(40))]).arc([0, 0], rad(280), 10)
      strokes(win, c.paths, { width: 0.24, depth: 0.08, place: (u: number, v: number, d: number) => pt(h + u, F1 - 0.02 + d, 6.95 + v) })
    }
  }

  const M = (s: { name: string; color: number; roughness?: number }): MaterialSpec => ({ ...s })
  return [
    { part: roof, material: M(finish('roof-sheet', 0xa39c95)) },
    { part: pale, material: M(finish('roof-pale', 0xbec7c9)) },
    { part: trim, material: M(finish('trim', 0xf4efe6)) },
    { part: win, material: M({ ...PALETTE.window, color: 0x758894 }) },
    { part: red, material: M(finish('pier-red', 0xb0484a)) },
    { part: gold, material: M(finish('sign-gold', 0xe2b84c)) },
  ]
}

/** The condensed sans capitals of the entrance sign, cap height 1. */
function letters(text: string): { pen: Pen; width: number } {
  const glyph: Record<string, [number, P2[][]]> = {
    W: [0.92, [[[0, 1], [0.22, 0], [0.46, 0.85], [0.7, 0], [0.92, 1]]]],
    E: [0.5, [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.52], [0.44, 0.52]]]],
    S: [0.52, [[[0.5, 0.84], [0.36, 1], [0.12, 1], [0, 0.86], [0, 0.66], [0.14, 0.53], [0.38, 0.47], [0.52, 0.34], [0.52, 0.14], [0.38, 0], [0.12, 0], [0, 0.16]]]],
    T: [0.56, [[[0, 1], [0.56, 1]], [[0.28, 1], [0.28, 0]]]],
    F: [0.48, [[[0.48, 1], [0, 1], [0, 0]], [[0, 0.52], [0.42, 0.52]]]],
    A: [0.68, [[[0, 0], [0.34, 1], [0.68, 0]], [[0.13, 0.3], [0.55, 0.3]]]],
    L: [0.46, [[[0, 1], [0, 0], [0.46, 0]]]],
    N: [0.56, [[[0, 0], [0, 1], [0.56, 0], [0.56, 1]]]],
    H: [0.56, [[[0, 0], [0, 1]], [[0.56, 0], [0.56, 1]], [[0, 0.52], [0.56, 0.52]]]],
  }
  const pen = new Pen()
  let x = 0
  for (const ch of text) {
    const [w, paths] = glyph[ch]
    for (const p of paths) { pen.moveTo([p[0][0] + x, p[0][1]]); for (const q of p.slice(1)) pen.lineTo([q[0] + x, q[1]]) }
    x += w + 0.32
  }
  return { pen, width: x - 0.32 }
}

if (import.meta.main) {
  for (const [file, detail] of [['dortmund-westfalenhalle', false], ['dortmund-westfalenhalle.detail', true]] as [string, boolean][]) {
    const glb = writeGlb('dortmund-westfalenhalle', build(detail))
    writeFileSync(new URL(`../models/${file}.glb`, import.meta.url), glb)
    console.log(file, glb.length)
  }
}
