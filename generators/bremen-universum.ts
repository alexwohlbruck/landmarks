/**
 * Universum Bremen, Wiener Straße: the science centre of 2000 by Thomas Klumpp,
 * two shells of stainless-steel shingles that read as a whale or an opened mussel,
 * in a pond by the university.
 *
 * Frame: x along the shell towards the landward end, y to its north-west side, z up,
 * metres, turned by the placement's bearing of 335 degrees. z 0 is the lowest map
 * terrain under the plan, which here is the pond (2.19 m NHN; LoD2's ground is
 * 2.24 m). The pond itself is left to the map: the shell runs straight down to z 0.
 *
 * One structure above ground: the shell, its stair and decks over the water, the
 * footbridge to the main door, the terrace block and the tube bridge, which hangs on
 * the shell and ends 0.9 m short of the SchauBox. The SchauBox (way/24220028, 2007),
 * the Turm der Lüfte (way/189391011) and the hotel stand apart and stay on the map.
 *
 * How the shell was fitted: a closed formula (two rims on a tilted oval, a dome over
 * the upper one, a hull under the lower one) was solved together with the cameras of
 * five photos, the LoD2 height rings of the upper shell and the outline in the 2023
 * aerial. Outlines and rims agree with the photos to about 1 to 3 px of 1280, except
 * the hull's corner in Kora27's photo; the crown is held to LoD2's 21.75 m.
 *
 * Sources
 *  - OSM way/4672739 (outline; its height of 30 m is tagged "estimated" and wrong) and
 *    the footways of the stair, decks and bridges, among them way/73159860 (the tube).
 *    (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model (2026) and DOP20 orthophoto 2023, Landesamt GeoInformation
 *    Bremen, CC BY 4.0.
 *    https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *    https://geodienste.bremen.de/wms_dop20_2023
 *  - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...).
 *    Camera solved: Universum Bremen-2024-msu-8084-.jpg (Matthias Süßen, CC BY-SA 4.0,
 *    12 June 2024); Universum-Bremen-Nacht-Ostfriesland-2026-02-msu-3146-.jpg (Matthias
 *    Süßen, CC BY-SA 4.0, March 2026, the newest); Universum Bremen074.jpg (Matthias
 *    Süßen, CC BY-SA 3.0, 19 Aug 2014); Universum(R) Science Center, Bremen,
 *    Germany.jpg (Javier Carro, CC BY-SA 3.0, 11 Sept 2006); Universum Bremen IMG
 *    7350WI.jpg (Kora27, CC BY-SA 4.0, 20 Sept 2014).
 *    Colour, details, night: UniversumBremen2025-04-13.jpg (Peterleth, CC0, 13 April
 *    2025); Universum Bremen068, 085, 087, 091.jpg (Matthias Süßen, CC BY-SA 3.0,
 *    2014); Universum-Bremen-Nacht-Ostfriesland-2026-02-msu-992-.jpg (Matthias Süßen,
 *    CC BY-SA 4.0, 2026); 2012-08-08-fotoflug-bremen erster flug 0514, 0519a, 0522a.JPG
 *    (Bin im Garten, CC BY-SA 3.0, 2012).
 *
 * Measured: shell, slit, masts, landings (photos, LoD2, aerial); plan of the stair,
 * decks, terrace and tube (aerial); height of the tube (photo of 2026, about 0.5 m).
 * Estimated: depth of the slit, number of panes (every 1.3 m), size of the doors, how
 * the landward end is cut off and notched over the terrace: no open photo shows that
 * side, and a planted bank as high as the terrace hides its foot in reality. The map
 * has no such bank, so the plain end wall and the terrace block stand free here.
 * The supports of the tube follow Universum Bremen091.jpg, their places the aerial.
 * A shingle here covers several real ones. The stair's open treads are drawn closed.
 * Colour: the two shells are the same steel; the lower one mirrors the water and the
 * ground and reads darker and warmer in every daylight photo. Both are kept neutral.
 * Night: lit slit, golden soffit, floodlit north-west flank and the lit tube as in the
 * photos of 2024 and 2026. The blue show lighting of 2007 is left out.
 *
 * Thomas Klumpp's building is protected by copyright; it stands in a public place and
 * is shown from outside, simplified (section 59 UrhG, freedom of panorama). The CC0
 * licence covers only our own modelling, not the architect's design.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, makeKit, poly, save, triangulate, type Face, type XY } from './bremen-baumwollboerse'

// ===== Frame ================================================================
const OU = -1.41, OV = 1.94 // the shell's centre in the fitted axes
const ca = Math.cos((25 * Math.PI) / 180), sa = Math.sin((25 * Math.PI) / 180)
/** Metres east and north of 8.84497, 53.10669 to the model's plan. */
const EN = (e: number, n: number): XY => [e * ca + n * sa - OU, -e * sa + n * ca - OV]
const at = (e: number, n: number, z: number): V3 => { const p = EN(e, n); return [p[0], p[1], z] }

// ===== The shell, as fitted to five photos, the LoD2 rings and the aerial ===
const A = 34.45, B = 16.91, EGG = 0.0645, POW = 0.841, ROT = (-1.5 * Math.PI) / 180
const RIM = 6.94, TILT = -6.55 // height of the lower rim: RIM + TILT * cos
const GAP = 2.51, GAPPOW = 1.288
const spow = (x: number, p: number) => Math.sign(x) * Math.abs(x) ** p
const gapAt = (t: number) => Math.max(0.2, GAP * ((1 - spow(Math.cos(t), POW)) / 2) ** GAPPOW)
function rim(t: number, a: number, b: number, lift: number): V3 {
  const c = Math.cos(t), s = Math.sin(t), x = a * spow(c, POW), y = b * spow(s, POW) * (1 + EGG * c)
  return [x * Math.cos(ROT) - y * Math.sin(ROT), x * Math.sin(ROT) + y * Math.cos(ROT), RIM + TILT * spow(c, POW) + lift]
}
const lower = (t: number) => rim(t, A, B, 0)
const upper = (t: number) => rim(t, A - 0.42, B + 0.39, gapAt(t))
const DOMEZ = RIM + GAP / 2 ** GAPPOW
/** Upper shell: f 0 at the rim, 1 at the crown. */
function dome(t: number, f: number): V3 {
  const a = Math.cos((f * Math.PI) / 2), x = a * Math.cos(t), y = a * Math.sin(t), u = upper(t)
  const h = Math.max(0, 1 - a * a) ** Math.min(2, Math.max(0.15, 0.826 - 0.121 * x)) * (1 + 0.1845 * x + 0.11 * x * x + 0.453 * y * y)
  return [a * u[0] + 2.41 * h, a * u[1] - 0.28 * h, DOMEZ + a * (u[2] - DOMEZ) + 13.05 * h]
}
/** Lower shell: f in radians below the rim; it runs on under the water. */
function hull(t: number, f: number): V3 {
  const a = Math.cos(f) ** (0.7726 + 0.048 * Math.cos(t)), l = lower(t), s = Math.sin(f)
  return [a * l[0] + 14.51 * s, a * l[1] + 3.82 * s, RIM + a * (l[2] - RIM) - 18.77 * s]
}
type Surf = (t: number, f: number) => V3
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
/** Outward normal of a surface by differences, kept off the crown and the rim. */
function normal(s: Surf, t: number, f: number, up: number, f0: number, f1: number): V3 {
  const g = Math.min(f1, Math.max(f0, f)), e = 1e-3, d = minus(s(t + 0.02, g), s(t - 0.02, g)), k = minus(s(t, g + e), s(t, g - e))
  const n = unit([d[1] * k[2] - d[2] * k[1], d[2] * k[0] - d[0] * k[2], d[0] * k[1] - d[1] * k[0]]), p = s(t, g)
  return n[0] * p[0] * 0.4 + n[1] * p[1] + n[2] * up * 6 < 0 ? [-n[0], -n[1], -n[2]] : n
}

// ===== Triangles that can be cut before they are written ====================
type Vx = { p: V3; n: V3 }
type Soup = Vx[][]
const lerpV = (a: Vx, b: Vx, k: number): Vx => ({ p: mix(a.p, b.p, k), n: mix(a.n, b.n, k) })
/** Splits a convex polygon by d >= 0; returns [inside, outside]. */
function split(q: Vx[], d: (p: V3) => number): [Vx[], Vx[]] {
  const i: Vx[] = [], o: Vx[] = []
  q.forEach((a: Vx, k: number) => {
    const b = q[(k + 1) % q.length], x = d(a.p), y = d(b.p)
    if (x >= -1e-7) i.push(a)
    if (x <= 1e-7) o.push(a)
    if ((x > 1e-7 && y < -1e-7) || (x < -1e-7 && y > 1e-7)) { const c = lerpV(a, b, x / (x - y)); i.push(c); o.push(c) }
  })
  return [i.length > 2 ? i : [], o.length > 2 ? o : []]
}
function write(part: Part, s: Soup) {
  const o: number[] = [0, 0]
  for (const q of s) for (let i = 1; i < q.length - 1; i++) {
    const a = q[0], b = q[i], c = q[i + 1], x = minus(b.p, a.p), y = minus(c.p, a.p)
    if (Math.hypot(x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]) > 2e-5) part.tri(a.p, b.p, c.p, o, o, o, [unit(a.n), unit(b.n), unit(c.n)])
  }
}

export function build(detail: boolean) {
  const shell = new Part(), steelHull = new Part(), win = new Part(), trim = new Part(), dark = new Part(), door = new Part()
  const K = makeKit(detail, trim, win, dark), { limb } = K
  const NT = detail ? 112 : 56, T = Array.from({ length: NT + 1 }, (_: unknown, i: number) => (2 * Math.PI * i) / NT)
  const LAP = detail ? 0.09 : 0.1

  // ----- shingle courses: each laps over the one below it ---------------------
  // In the detail model every quad is a shingle: odd courses are shifted by half a
  // shingle, and each one is tilted by a degree or two, as the real plates glint.
  function courses(s: Surf, F: number[], up: number, f0: number, f1: number, down: boolean, lipTo?: Soup): Soup {
    const out: Soup = [], half = Math.PI / NT
    for (let k = 0; k < F.length - 1; k++) {
      // the upper shell laps downwards (smooth in the low model, where the lips only speckle); on the overhanging lower one the visible edge is the upper one
      const [lo, hi] = [k, k + 1], full = F[lo] !== 0 ? (down ? LAP * 0.7 : detail ? LAP : 0) : 0, sh = detail && k % 2 ? half : 0
      const N = [lo, hi].map((r: number) => T.map((t: number) => normal(s, t + sh, F[r], up, f0, f1))), P = [lo, hi].map((r: number) => T.map((t: number) => s(t + sh, F[r])))
      for (let i = 0; i < NT; i++) {
        const h = (m: number) => { const x = Math.sin(i * 127.1 + k * 311.7 + m * 74.7 + up * 19.3) * 43758.5453; return (x - Math.floor(x) - 0.5) * (detail ? 0.15 : 0) }, tilt: V3 = [h(1), h(2), h(3)]
        const v = (r: number, c: number, d: number): Vx => ({ p: plus(P[r][c], N[r][c], d), n: unit(plus(N[r][c], tilt)) })
        // (the courses run out just above the ground)
        const fade = (c: number) => (down ? Math.min(1, Math.max(0, (P[0][c][2] - 1) / 0.4)) : 1), la = full * fade(i), lb = full * fade(i + 1), a = v(0, i, la), b = v(0, i + 1, lb), c = v(1, i + 1, 0), d = v(1, i, 0)
        out.push([a, b, c], [a, c, d])
        if (full) { // the lip under the course
          const back = (c: number): Vx => { const x = v(0, c, -0.02 - 0.1 * fade(c)); return { p: plus(x.p, [0, 0, 1], 0.12 * (1 - fade(c))), n: x.n } }, e = back(i), g = back(i + 1), m = (c: number): V3 => unit(minus(P[0][c], P[1][c])), n1 = m(i), n2 = m(i + 1)
          const w = (x: Vx, n: V3): Vx => ({ p: x.p, n }), L = lipTo ?? out
          L.push([w(a, n1), w(b, n2), w(g, n2)], [w(a, n1), w(g, n2), w(e, n1)])
        }
      }
    }
    return out
  }
  const nd = detail ? 25 : 8, nh = detail ? 17 : 6
  let top = courses(dome, Array.from({ length: nd + 1 }, (_: unknown, i: number) => i / nd), 1, 0.012, 0.985, false)
  let lips: Soup = []
  let low = courses(hull, Array.from({ length: nh + 1 }, (_: unknown, i: number) => (i / nh) * 0.86), -1, 0.004, 1, true, lips)

  // ----- the slit between the shells -------------------------------------------
  const glass: Soup = [], ledge: Soup = [], blind: Soup = []
  const slit = T.map((t: number) => {
    const L = lower(t), U = upper(t), g = gapAt(t), i = unit([-L[0], -L[1], 0]), d = 0.2 + 0.75 * Math.min(1, g / 2.1)
    return { L, U, a: plus(L, i, d) as V3, b: [L[0] + i[0] * d, L[1] + i[1] * d, U[2]] as V3, i, g }
  })
  const flat = (q: V3[], out: V3): Vx[][] => {
    const x = minus(q[1], q[0]), y = minus(q[2], q[0]); let n = unit([x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]])
    if (dot(n, out) < 0) n = [-n[0], -n[1], -n[2]]
    return [q.map((p: V3) => ({ p, n }))]
  }
  for (let k = 0; k < NT; k++) {
    const p = slit[k], q = slit[k + 1]
    ledge.push(...flat([p.L, q.L, q.a, p.a], [0, 0, 1]), ...flat([p.U, q.U, q.b, p.b], [0, 0, -1]))
    const v = (r: typeof p, x: V3): Vx => ({ p: x, n: [-r.i[0], -r.i[1], 0] })
    const pane: Vx[] = [v(p, p.a), v(q, q.a), v(q, q.b), v(p, p.b)]
    ;(Math.min(p.g, q.g) > 0.42 ? glass : blind).push(pane)
  }
  // glazing bars
  {
    const step = detail ? 1.3 : 4.2; let run = 0
    for (let k = 0; k < NT; k++) {
      const p = slit[k], q = slit[k + 1], l = Math.hypot(q.a[0] - p.a[0], q.a[1] - p.a[1]); if (Math.min(p.g, q.g) <= 0.42) { run = 0; continue }
      for (let s = step / 2 - run; s < l; s += step) if (s > 0) {
        const c = mix(p.a, q.a, s / l), h = mix(p.b, q.b, s / l), w = detail ? 0.06 : 0.12, x = unit(minus(q.a, p.a)), n = unit([-p.i[0], -p.i[1], 0])
        const e: V3 = [x[0], x[1], 0], z = (b: V3, j: number, d: number): V3 => plus(plus(b, e, j * w), n, d)
        poly(trim, [z(c, -1, 0.09), z(c, 1, 0.09), z(h, 1, 0.09), z(h, -1, 0.09)], n)
        for (const j of [-1, 1]) poly(trim, [z(c, j, -0.02), z(c, j, 0.09), z(h, j, 0.09), z(h, j, -0.02)], [e[0] * j, e[1] * j, 0])
      }
      run = (((run + l) % step) + step) % step
    }
  }

  // ----- the cut at the landward end, where the planted bank begins ---------------
  const CN = unit([1, -0.16, 0]), CD = dot([29.4 - OU, 2 - OV, 0], CN), beyond = (p: V3) => CD - dot(p, CN)
  const ends: Soup = []
  const trimEnd = (s: Soup, capped: boolean): Soup => s.flatMap((q: Vx[]) => {
    const [i, o] = split(q, beyond)
    if (o.length && capped) ends.push(o.map((v: Vx) => ({ p: plus(v.p, CN, beyond(v.p)), n: CN })))
    return i.length ? [i] : []
  })
  const dry = (s: Soup): Soup => s.flatMap((q: Vx[]) => { const [i] = split(q, (p: V3) => p[2]); return i.length ? [i] : [] })
  low = dry(low); lips = trimEnd(dry(lips), false); top = trimEnd(top, true); low = trimEnd(low, true)
  const pane = trimEnd(glass, false), dull = trimEnd(blind, true), sill = trimEnd(ledge, true)
  low.push(...ends)

  // ----- openings: a true hole and a niche with vertical sides ----------------------
  /** Cuts s0..s1, h0..h1 of a face out of the surface; the niche ends at depth d. */
  function niche(s: Soup, F: Face, s0: number, s1: number, h0: number, h1: number, d: number, side: Part): Soup {
    const o = (p: V3): V3 => { const x = p[0] - F.a[0], y = p[1] - F.a[1]; return [x * F.t[0] + y * F.t[1], x * F.o[0] + y * F.o[1], p[2]] }
    const cuts: ((p: V3) => number)[] = [(p) => o(p)[0] - s0, (p) => s1 - o(p)[0], (p) => p[2] - h0, (p) => h1 - p[2]]
    const inner: V3[] = [[F.t[0], F.t[1], 0], [-F.t[0], -F.t[1], 0], [0, 0, 1], [0, 0, -1]]
    return s.flatMap((q: Vx[]) => {
      const c = o(q[0].p)
      if (Math.abs(c[1]) > 9 || dot(q[0].n, F.N) < -0.2) return [q]
      let rest = q; const keep: Soup = []
      for (const f of cuts) { if (!rest.length) break; const [i, x] = split(rest, f); if (x.length) keep.push(x); rest = i }
      if (!rest.length) return [q]
      rest.forEach((a: Vx, i: number) => {
        const b = rest[(i + 1) % rest.length]
        cuts.forEach((f: (p: V3) => number, j: number) => {
          if (Math.abs(f(a.p)) > 1e-5 || Math.abs(f(b.p)) > 1e-5) return
          const x = o(a.p), y = o(b.p), back = (e: V3): V3 => F.P(e[0], e[2], d)
          poly(side, [a.p, b.p, back(y), back(x)], inner[j])
        })
      })
      return keep
    })
  }
  const panel = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d: number) => poly(part, [F.P(s0, h0, d), F.P(s1, h0, d), F.P(s1, h1, d), F.P(s0, h1, d)], F.N)
  /** A niche with a door at its back; `c` the door in plan (east, north), `dir` the way it looks (model frame, degrees). */
  function doorway(c: XY, dir: number, w: number, h0: number, h1: number, leaf: [number, number, number], onDome = false, glazed = false) {
    const r = (dir * Math.PI) / 180, n: XY = [Math.cos(r), Math.sin(r)], t: XY = [-n[1], n[0]], [x, y] = EN(c[0], c[1])
    const F = face([x - (t[0] * w) / 2, y - (t[1] * w) / 2], [x + (t[0] * w) / 2, y + (t[1] * w) / 2])
    if (onDome) top = niche(top, F, 0, w, h0, h1, 0, dark); else { low = niche(low, F, 0, w, h0, h1, 0, dark); lips = niche(lips, F, 0, w, h0, h1, 0, dark) }
    panel(dark, F, 0, w, h0, h1, 0)
    panel(glazed ? win : door, F, leaf[0], leaf[1], h0 + 0.06, leaf[2], 0.07)
    if (detail) { const m = (leaf[0] + leaf[1]) / 2, z = leaf[2]
      for (const [a, b] of [[leaf[0] - 0.08, leaf[0]], [m - 0.04, m + 0.04], [leaf[1], leaf[1] + 0.08]]) K.fbox(trim, F, a, b, h0 + 0.02, z, 0, 0.14, 'kb')
      K.fbox(trim, F, leaf[0] - 0.08, leaf[1] + 0.08, z, z + 0.09, 0, 0.14, 'k') }
  }
  doorway([-13.9, 11.0], 97, 2.5, 0.8, 2.75, [0.45, 2.05, 2.6]) // from the lower deck
  doorway([-17.3, 9.2], 100, 2.6, 3.75, 6.2, [0.5, 2.1, 5.95]) // first landing
  doorway([-24.4, 4.9], 112, 2.6, 8.55, 10.35, [0.3, 2.3, 10.2]) // second landing
  const top0 = EN(-18.6, 7.6)[0], sillZ = Math.max(...Array.from({ length: 720 }, (_: unknown, i: number) => upper((i * Math.PI) / 360)).filter((p: V3) => p[1] > 0 && Math.abs(p[0] - top0) < 2.2).map((p: V3) => p[2])) + 0.1
  doorway([-18.6, 7.6], 98, 2.2, sillZ, 14.9, [0.35, 1.85, sillZ + 2.25], true) // top landing, in the upper shell
  doorway([17.05, -6.55], -99, 3.1, 0.65, 2.65, [0.2, 2.9, 2.5], false, true) // main door
  { // the shell is notched over the terrace
    const F = face([25.9 - OU, -1.3 - OV], [25.9 - OU, 3.6 - OV])
    top = niche(top, F, 0, 4.9, 7.36, 10.2, 0, dark); low = niche(low, F, 0, 4.9, 7.36, 10.2, 0, dark); panel(dark, F, 0, 4.9, 7.36, 10.2, 0); panel(win, F, 0.5, 4.4, 7.45, 9.9, 0.07)
    if (detail) for (const s of [0.5, 1.8, 3.1, 4.4]) K.fbox(trim, F, s - 0.05, s + 0.05, 7.38, 9.9, 0, 0.14, 'kb')
  }
  write(shell, top); write(steelHull, low); write(win, pane); write(dark, dull); write(dark, lips); write(trim, sill)

  // ----- helpers for decks, stairs and rails ------------------------------------------
  /** A slab from a to b (centre line of its top), w wide and d thick. */
  function beam(part: Part, a: V3, b: V3, w: number, d: number) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, s: XY = [(-(b[1] - a[1]) / l) * (w / 2), ((b[0] - a[0]) / l) * (w / 2)]
    const q = (p: V3, k: number, z: number): V3 => [p[0] + s[0] * k, p[1] + s[1] * k, p[2] + z], f: V3 = [b[0] - a[0], b[1] - a[1], 0]
    poly(part, [q(a, 1, 0), q(b, 1, 0), q(b, -1, 0), q(a, -1, 0)], [0, 0, 1]); poly(part, [q(a, 1, -d), q(b, 1, -d), q(b, -1, -d), q(a, -1, -d)], [0, 0, -1])
    for (const k of [1, -1]) poly(part, [q(a, k, 0), q(b, k, 0), q(b, k, -d), q(a, k, -d)], [s[0] * k, s[1] * k, 0])
    poly(part, [q(a, 1, 0), q(a, -1, 0), q(a, -1, -d), q(a, 1, -d)], [-f[0], -f[1], 0]); poly(part, [q(b, 1, 0), q(b, -1, 0), q(b, -1, -d), q(b, 1, -d)], f)
  }
  /** A landing, d thick. */
  function plate(part: Part, pts: XY[], z: number, d: number) {
    const turn = pts.reduce((t: number, p: XY, i: number) => { const q = pts[(i + 1) % pts.length]; return t + p[0] * q[1] - q[0] * p[1] }, 0) < 0 ? -1 : 1
    for (const t of triangulate(pts)) for (const [h, k] of [[z, 1], [z - d, -1]]) poly(part, t.map(([x, y]: XY) => [x, y, h] as V3), [0, 0, k])
    pts.forEach((p: XY, i: number) => { const q = pts[(i + 1) % pts.length]; poly(part, [[p[0], p[1], z - d], [q[0], q[1], z - d], [q[0], q[1], z], [p[0], p[1], z]], [(q[1] - p[1]) * turn, (p[0] - q[0]) * turn, 0]) })
  }
  /** The rounded outer edge of a landing, given in the aerial's axes. */
  const curve = (p: XY[], n = detail ? 2 : 0): XY[] => n ? curve([p[0], ...p.slice(1).flatMap((b: XY, i: number): XY[] => { const a = p[i], q = (t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; return [...(i ? [q(0.25)] : []), ...(i < p.length - 2 ? [q(0.75)] : [])] }), p[p.length - 1]], n - 1) : p
  function rail(path: V3[]) {
    if (!detail) return
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i], b = path[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 1.5))
      for (const h of [1.05, 0.55]) limb(dark, [a[0], a[1], a[2] + h], [b[0], b[1], b[2] + h], h > 1 ? 0.055 : 0.04, h > 1 ? 0.055 : 0.04, 4)
      for (let k = i ? 1 : 0; k <= n; k++) { const p = mix(a, b, k / n); limb(dark, [p[0], p[1], p[2] - 0.1], [p[0], p[1], p[2] + 1.05], 0.045, 0.045, 4) }
    }
  }
  const off = (a: V3, b: V3, k: number): [V3, V3] => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = [(-(b[1] - a[1]) / l) * k, ((b[0] - a[0]) / l) * k, 0]; return [plus(a, n), plus(b, n)] }
  function flight(a: V3, b: V3, w: number, sides: number[] = [-1, 1]) {
    const n = Math.round((b[2] - a[2]) / 0.2), r = (b[2] - a[2]) / n, foot = plus(a, [0, 0, r])
    if (!detail) { beam(dark, foot, b, w, 0.34); return }
    for (const k of [-1, 1]) { const [p, q] = off(foot, b, k * (w / 2 - 0.05)); beam(dark, p, q, 0.1, 0.34) }
    const [p, q] = off([a[0], a[1], 0], [b[0], b[1], 0], w / 2 - 0.1), [u, v] = off([a[0], a[1], 0], [b[0], b[1], 0], 0.1 - w / 2), e: V3 = [b[0] - a[0], b[1] - a[1], 0], up = (c: V3, z: number): V3 => [c[0], c[1], z]
    for (let i = 0; i < n - 1; i++) {
      const s0 = i / (n - 1), s1 = (i + 1) / (n - 1), z = a[2] + (i + 1) * r, [p0, p1, u0, u1] = [mix(p, q, s0), mix(p, q, s1), mix(u, v, s0), mix(u, v, s1)]
      poly(dark, [up(p0, z), up(p1, z), up(u1, z), up(u0, z)], [0, 0, 1]); poly(dark, [up(p0, z - r), up(u0, z - r), up(u0, z), up(p0, z)], [-e[0], -e[1], 0])
    }
    poly(dark, [up(p, foot[2] - 0.3), up(q, b[2] - 0.3), up(v, b[2] - 0.3), up(u, foot[2] - 0.3)], [0, 0, -1])
    for (const k of sides) rail(off(a, b, k * (w / 2 - 0.08)))
  }
  const deck = (a: V3, b: V3, w: number, sides: number[] = [-1, 1]) => { beam(dark, a, b, w, 0.3); for (const k of sides) rail(off(a, b, k * (w / 2 - 0.08))) }
  const pile = (e: number, n: number, z: number) => { const p = EN(e, n); limb(dark, [p[0], p[1], 0], [p[0], p[1], z - 0.2], 0.13, 0.13, 5) }

  // ----- the stair over the water, north-west ---------------------------------------------
  { // the lower deck, from the bank path round a corner to the lowest door
    const A: XY = [-18.1, 29.7], C: XY = [-24.3, 20.95], B: XY = [-13.6, 12.6], n = (p: XY, q: XY): XY => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l] }, [m, o] = [n(A, C), n(C, B)], c = 1 + m[0] * o[0] + m[1] * o[1]
    const line = (k: number): XY[] => [[A[0] + m[0] * k, A[1] + m[1] * k], [C[0] + ((m[0] + o[0]) * k) / c, C[1] + ((m[1] + o[1]) * k) / c], [B[0] + o[0] * k, B[1] + o[1] * k]]
    plate(dark, [...line(0.95), ...line(-0.95).reverse()].map(([e, n]: XY) => EN(e, n)), 0.9, 0.3); for (const k of [0.87, -0.87]) rail(line(k).map(([e, n]: XY) => at(e, n, 0.9)))
  }
  for (const [e, n] of [[-19.4, 27.4], [-22.0, 23.4], [-24.0, 20.7], [-20.0, 17.6], [-16.4, 14.8]]) pile(e, n, 0.9)
  const pts = (l: XY[]) => l.map(([e, n]: XY) => EN(e, n)), along = (l: XY[], z: number) => rail(l.map(([e, n]: XY) => at(e, n, z)))
  flight(at(-16.3, 28.8, 0.8), at(-18.4, 20.9, 3.75), 1.8); deck(at(-18.4, 20.9, 3.75), at(-20.0, 13.4, 3.75), 1.8)
  // each landing takes up the ends of its flights
  plate(dark, pts([[-20.88, 13.59], [-20.94, 12.86], [-19.86, 11.54], [-17.6, 8.6], [-16.2, 9.4], [-19.12, 13.2]]), 3.75, 0.34)
  along([[-19.12, 13.2], [-17.2, 10.7]], 3.75); along([[-19.86, 11.54], [-18.5, 9.8]], 3.75)
  flight(at(-20.4, 12.2, 3.75), at(-25.4, 8.1, 8.55), 1.7, [1])
  const l2 = curve([[-29.07, 9.9], [-30.1, 8.3], [-28.7, 6.0], [-26.6, 4.0]])
  plate(dark, pts([[-25.94, 8.76], [-27.73, 8.7], ...l2, [-25.6, 3.0], [-23.6, 4.6], [-24.86, 7.44]]), 8.55, 0.34)
  along(l2, 8.55); along([[-25.94, 8.76], [-27.73, 8.7]], 8.55)
  flight(at(-28.4, 9.3, 8.55), at(-25.2, 12.9, 10.95), 1.8)
  const l3 = curve([[-25.87, 13.5], [-25.0, 14.7], [-22.9, 14.4], [-19.0, 10.5]])
  plate(dark, pts([...l3, [-17.3, 8.8], [-18.9, 7.4], [-24.53, 12.3]]), 10.95, 0.34)
  { const F = EN(-18.75, 8.5), G = EN(-19.1, 10.9); beam(dark, [G[0], G[1], sillZ], [F[0], F[1], sillZ], 1.7, sillZ - 10.9) } // the step up to the door
  along(l3, 10.95); along([[-24.53, 12.3], [-20.6, 8.9]], 10.95)
  // two leaning masts carry the landings
  const m1a = at(-21.0, 15.2, 0.08), m1b = at(-22.9, 16.3, 14.6), m2a = at(-25.1, 12.7, 0.08), m2b = at(-21.5, 10.2, 18.3)
  for (const [a, b] of [[m1a, m1b], [m2a, m2b]]) limb(dark, a, b, 0.27, 0.24, detail ? 10 : 7)
  limb(dark, mix(m1a, m1b, 0.235), at(-19.6, 15.0, 3.55), 0.12, 0.12, 5)
  limb(dark, mix(m2a, m2b, 0.42), at(-26.4, 8.8, 8.3), 0.14, 0.14, 5); limb(dark, mix(m2a, m2b, 0.52), at(-23.4, 13.0, 10.7), 0.14, 0.14, 5); limb(dark, mix(m2a, m2b, 0.17), at(-20.6, 12.8, 3.55), 0.12, 0.12, 5)

  // ----- the footbridge to the main door, south-east --------------------------------------
  deck(at(17.2, -7.2, 0.65), at(28.5, -12.22, 1.0), 2.4); beam(dark, at(27.9, -11.95, 0.9), at(28.5, -12.22, 0.9), 2.2, 0.9); // rises to the round forecourt on the bank
  for (const [e, n] of [[21.4, -9.5], [25.6, -11.1]]) for (const k of [-0.9, 0.9]) pile(e + k * 0.36, n + k * 0.93, 0.65)

  // ----- the terrace on the bank and the tube to the SchauBox ---------------------------------
  const uv = (u: number, v: number): XY => [u - OU, v - OV]
  plate(steelHull, [uv(26.4, -1.25), uv(29.3, -1.25), uv(33.1, -0.4), uv(35.4, 5.4), uv(28.7, 6.2), uv(26.4, 6.2)], 7.3, 7.3)
  {
    const line: [number, number, number][] = [[21.2, 19.0, 5.5], [42.0, 26.7, 6.0], [44.4, 26.4, 6.1], [47.5, 23.8, 6.2], [52.5, 19.6, 6.2], [56.2, 15.7, 6.2], [60.2, 12.3, 6.2], [64.5, 9.6, 6.2], [69.95, 6.35, 6.2]]
    const C = line.map(([e, n, z]: [number, number, number]) => at(e, n, z)), n = detail ? 14 : 10, R = 1.6
    const D = C.map((_: V3, i: number) => unit(minus(C[Math.min(C.length - 1, i + 1)], C[Math.max(0, i - 1)])))
    const frame = (d: V3) => { const s = unit([-d[1], d[0], 0]), u: V3 = [d[1] * s[2] - d[2] * s[1], d[2] * s[0] - d[0] * s[2], d[0] * s[1] - d[1] * s[0]]; return [s, u] }
    const ring = (c: V3, d: V3, r: number) => { const [s, u] = frame(d); return Array.from({ length: n }, (_: unknown, i: number) => { const a = (2 * Math.PI * i) / n, e: V3 = plus([s[0] * Math.cos(a), s[1] * Math.cos(a), s[2] * Math.cos(a)], u, Math.sin(a)); return { p: plus(c, e, r), n: e } }) }
    const skin = (part: Part, a: Vx[], b: Vx[]) => { const o: number[] = [0, 0]; a.forEach((p: Vx, i: number) => { const j = (i + 1) % n; part.tri(p.p, a[j].p, b[j].p, o, o, o, [p.n, a[j].n, b[j].n]); part.tri(p.p, b[j].p, b[i].p, o, o, o, [p.n, b[j].n, b[i].n]) }) }
    const R0 = C.map((c: V3, i: number) => ring(c, D[i], R))
    for (let i = 0; i < C.length - 1; i++) skin(shell, R0[i], R0[i + 1])
    poly(shell, R0[C.length - 1].map((v: Vx) => v.p), D[C.length - 1])
    // hoops: from outside the shell to the end, evenly along the line
    const step = detail ? 1.25 : 4.4; let left = 9.4
    for (let i = 0; i < C.length - 1; i++) {
      const l = Math.hypot(...minus(C[i + 1], C[i])); let s = Math.max(left, 0.3)
      for (; s < l - 0.3; s += step) {
        const c = mix(C[i], C[i + 1], s / l), d = unit(mix(D[i], D[i + 1], s / l)), w = detail ? 0.11 : 0.2, r1 = R + 0.16, a = ring(plus(c, d, -w), d, r1), b = ring(plus(c, d, w), d, r1), a0 = ring(plus(c, d, -w), d, R - 0.03), b0 = ring(plus(c, d, w), d, R - 0.03)
        skin(trim, a, b)
        for (let k = 0; k < n; k++) { const j = (k + 1) % n; poly(trim, [a[k].p, a[j].p, a0[j].p, a0[k].p], [-d[0], -d[1], -d[2]]); poly(trim, [b[k].p, b[j].p, b0[j].p, b0[k].p], d) }
      }
      left = s - l
    }
    // supports: a post with a fork under the tube and two raking arms with a bar over it
    for (const [i, k] of [[3, 0.3], [6, 0.1]] as [number, number][]) {
      const c = mix(C[i], C[i + 1], k), s = frame(D[i])[0], f: V3 = [c[0], c[1], 0], y = plus(f, [0, 0, 1], 2.6)
      limb(dark, f, y, 0.2, 0.18, 6)
      for (const j of [-1, 1]) {
        limb(dark, y, plus(plus(c, s, j * 1.15), [0, 0, 1], -1.2), 0.13, 0.13, 5)
        limb(dark, plus(y, [0, 0, 1], -0.3), plus(plus(c, s, j * 2.35), [0, 0, 1], 4.6), 0.12, 0.1, 5)
      }
      limb(dark, plus(plus(c, s, -2.45), [0, 0, 1], 4.55), plus(plus(c, s, 2.45), [0, 0, 1], 4.55), 0.08, 0.08, 4)
    }
    for (const e of [0.45, 0.72, 0.97]) { const c = mix(C[0], C[1], e); limb(dark, [c[0], c[1], 0], [c[0], c[1], c[2] - 1.4], 0.16, 0.16, 5) }
  }

  // ----- the hatches along the crown ----------------------------------------------------------
  if (detail) {
    /** The point of the upper shell over a plan point, and its normal. */
    const over = (x: number, y: number): Vx => {
      let t = Math.atan2(y, x), f = 1 - Math.min(0.9, Math.hypot(x - 2.2, y + 0.36) / 30), best = 1e9
      for (let pass = 0, w = 1; pass < 40; pass++, w *= 0.75) for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
        const f2 = Math.min(0.999, Math.max(0.01, f + i * w * 0.2)), t2 = t + j * w * 0.8, p = dome(t2, f2), e = Math.hypot(p[0] - x, p[1] - y)
        if (e < best) { best = e; f = f2; t = t2 }
      }
      return { p: dome(t, f), n: normal(dome, t, f, 1, 0.012, 0.985) }
    }
    const strip = (u0: number, v0: number, u1: number, v1: number) => {
      const l = Math.hypot(u1 - u0, v1 - v0), n = Math.max(1, Math.round(l / 1.4)), s: XY = [(-(v1 - v0) / l) * 0.09, ((u1 - u0) / l) * 0.09]
      let prev: V3[] | null = null
      for (let i = 0; i <= n; i++) {
        const u = u0 + ((u1 - u0) * i) / n - OU, v = v0 + ((v1 - v0) * i) / n - OV, m = over(u, v)
        const a: V3 = [u + s[0], v + s[1], m.p[2]], b: V3 = [u - s[0], v - s[1], m.p[2]], now = [plus(a, m.n, 0.2), plus(b, m.n, 0.2), plus(a, m.n, -0.05), plus(b, m.n, -0.05)]
        if (prev) { const p = prev; poly(dark, [p[0], now[0], now[1], p[1]], m.n); poly(dark, [p[0], now[0], now[2], p[2]], [s[0], s[1], 0]); poly(dark, [p[1], now[1], now[3], p[3]], [-s[0], -s[1], 0]) }
        prev = now
      }
    }
    for (const v of [3.0, 0.45]) strip(-7.5, v, 8.8, v)
    for (const u of [-7.5, -2.1, 3.3, 8.8]) strip(u, 3.0, u, 0.45)
    for (const v of [1.9, 0.4]) strip(15.0, v, 17.3, v)
    for (const u of [15.0, 17.3]) strip(u, 1.9, u, 0.4)
  }

  // ----- night ------------------------------------------------------------------------------------
  const ramp = (x: number, a: number, b: number) => Math.min(1, Math.max(0, (x - a) / (b - a)))
  const tube = (p: V3) => (p[0] > 31 && p[2] > 4 ? 0.45 : 0) // the tube is lit from within
  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [
    S(shell, { ...finish('steel-shingle', 0xc3c4c4, 0.35, 1), floodlight: tube }),
    S(steelHull, { ...finish('steel-shingle-lower', 0x97958d, 0.4, 1), floodlight: (p: V3, n: V3) => (n[1] > 0 && n[2] < 0.5 && p[0] < 28 ? 0.85 * Math.min(1, n[1] * 1.5) * ramp(p[0], -22, -13) * (1 - 0.3 * ramp(p[2], 2, 12)) : 0) }),
    S(win, PALETTE.window),
    S(trim, { ...finish('frame', 0xdcdad3), floodlight: (p: V3, n: V3) => (p[0] > 31 ? tube(p) : n[2] < -0.5 && gapAt(Math.atan2(p[1] / B, p[0] / A)) > 0.42 ? 0.7 : 0) }),
    S(dark, finish('dark-steel', 0x696d70)),
    S(door, { ...PALETTE.entrance, color: 0x8a9c90 }),
  ]
}
if (import.meta.main) await save('bremen-universum', build)
