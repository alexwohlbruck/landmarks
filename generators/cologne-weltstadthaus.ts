/**
 * Weltstadthaus (Peek & Cloppenburg), Schildergasse, Köln: Renzo Piano Building Workshop, 2005.
 * A glass whale on timber ribs along the Nord-Süd-Fahrt, closing against a stone-clad block. The older
 * white-framed office house on the corner of the Cäcilienstraße stands inside the same OSM outline and
 * between the block's walls, so it is drawn too.
 *
 * Frame: x east, y north (true), z up from the street, metres; everything is raised by LIFT at the end.
 *
 * MEASURED (OSM outline and parts, NRW surface model, LoD2 roof outline, orthophoto; street 53.2 m a.s.l.):
 *   canopy edge (OSM) and its height 4 to 4.4; ridge line and heights (28.2 in the middle, 34 over the nose,
 *   30.9 at the strip's end); the shell's section (an ellipse fitted to the surface model across the ridge);
 *   metal roof 28 to 30, stone block 25, corner wall 21.8, office house 21, huts 26 to 27; roof lights, plant
 *   openings and the row of struts beside the ridge (orthophoto).
 * READ FROM PHOTOS: 26 pane rows, foot 0.7 inside the widest line and that line 13 m up (a1, a2), the shop
 *   front's set-back (a2), louvres (a3), office house bays and storeys (b1), cut end with its bars and the two
 *   fins (a4, b8), letters on the dark wall (a3).
 * ESTIMATED: the widest line 1.7 m outside the LoD2 outline (photo a2 against the canopy), depth of the eaves,
 *   dark wall under the roof, driveway under the stone wall. 64 rib bays (60 in the far model); real panes are half as wide.
 * INVENTED: which panes and shop windows are lit or dark; the lane side is drawn as a plain stone wall (no open
 *   photo of it was found), the sizes of the roof huts' walls, the office house's ground floor.
 * The timber ribs stand behind the panes; the map's glass is opaque, so they are drawn on the shell, with glass-coloured sides.
 * LEFT OUT: stone joints, the real narrow pane width, interiors, shop names, banners, railings, bollards.
 * LIFT 2.6: the map's ground dips by up to 2.7 m under the building (the road tunnel), so y = 0 is that low point
 *   and the street stands 2.3 to 2.6 m over it. Plain walls run down to it.
 * NIGHT: photo b4 shows the shell glowing warm through the pane grid up to its shoulder, dark above.
 *
 * Sources: OpenStreetMap way/23568054 and parts (ODbL); Geobasis NRW, dl-de/zero-2-0
 * (https://www.wcs.nrw.de/geobasis/wcs_nw_dom, https://www.wcs.nrw.de/geobasis/wcs_nw_dgm,
 * https://www.wms.nrw.de/geobasis/wms_nw_dop, LoD2 buildings from https://www.opengeodata.nrw.de);
 * https://de.wikipedia.org/wiki/Weltstadthaus_(Köln) (architect, date).
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *   a1 Cologne_Germany_Weltstadthaus-02.jpg, CEphoto, Uwe Aranas, CC BY-SA 3.0 (south)
 *   a2 Weltstadthaus_Köln_über_der_Nord-Süd-Fahrt_(3382-84).jpg, Raimond Spekking, CC BY-SA 4.0 (nose)
 *   a3 2022-04-03-Nord-Süd-Fahrt-8283.jpg, Superbass, CC BY-SA 4.0 (south, with the office house)
 *   a4 Weltstadthaus_Köln_-_Ansicht_von_der_Schildergasse_(4013-15).jpg, Raimond Spekking, CC BY-SA 4.0 (north-east)
 *   b1 Geschäftshaus_Cäcilienstraße_24,_Köln-Altstadt-Süd-8672.jpg, Raimond Spekking, CC BY-SA 4.0 (south)
 *   b4 Antoniterkirche_(Köln)_(07)_Weltstadthaus.jpg, Chris06, CC BY-SA 4.0 (night)
 *   b8 GraphyArchy_-_Wikipedia_00678.jpg, GraphyArchy, CC BY-SA 4.0 (cut end)
 * Look-only: none.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'

const ID = 'cologne-weltstadthaus'
type P2 = [number, number]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: P2, b: P2, f: number): P2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
const far = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1])
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

const round = (n: V3): V3 => [Math.round(n[0] * 500) / 500, Math.round(n[1] * 500) / 500, Math.round(n[2] * 500) / 500]
/** A quad with a normal of its own at each corner. */
function smooth(p: Part, q: V3[], n: V3[]) {
  for (const [a, b, c] of [[0, 1, 2], [0, 2, 3]]) if (Math.hypot(...cross(sub(q[b], q[a]), sub(q[c], q[a]))) > 1e-4) p.tri(q[a], q[b], q[c], undefined, undefined, undefined, [n[a], n[b], n[c]])
}
/** A flat (or nearly flat) convex polygon turned to face `n`. */
function face(p: Part, q: V3[], n: V3) {
  if (q.length === 4) { // one normal for a slightly twisted quad, so its corners are shared
    let c = cross(sub(q[2], q[0]), sub(q[3], q[1])); if (dot(c, n) < 0) c = [-c[0], -c[1], -c[2]]
    if (Math.hypot(...c) > 1e-4) { const m = round(unit(c)); smooth(p, q, [m, m, m, m]); return }
  }
  for (let k = 1; k + 1 < q.length; k++) {
    const c = cross(sub(q[k], q[0]), sub(q[k + 1], q[0]))
    if (Math.hypot(...c) < 1e-4) continue
    if (dot(c, n) < 0) p.tri(q[0], q[k + 1], q[k]); else p.tri(q[0], q[k], q[k + 1])
  }
}
/** A box with chosen faces: w e s n (sides), t b (top, bottom). */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, f = 'wesntb') {
  if (f.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (f.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
  if (f.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (f.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (f.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], UP)
  if (f.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], DOWN)
}
/** An upright wall over a → b, outside on the right. */
const side = (p: Part, a: P2, b: P2, z0: number, z1: number) => face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [b[1] - a[1], a[0] - b[0], 0])

/** A polyline measured along its length. */
function line(pts: P2[]) {
  const L = [0]
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + far(pts[i - 1], pts[i]))
  const at = (s: number): P2 => { let k = 0; while (k < pts.length - 2 && s > L[k + 1]) k++; return mix(pts[k], pts[k + 1], Math.min(1, Math.max(0, (s - L[k]) / (L[k + 1] - L[k])))) }
  /** Length position of the point nearest to q. */
  const near = (q: P2) => {
    let best = 1e9, s = 0
    for (let k = 0; k + 1 < pts.length; k++) {
      const a = pts[k], b = pts[k + 1], l = L[k + 1] - L[k], f = Math.min(1, Math.max(0, ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / (l * l))), d = far(q, mix(a, b, f))
      if (d < best) { best = d; s = L[k] + l * f }
    }
    return s
  }
  return { at, near, len: L[L.length - 1], pts }
}

// ── Plan (metres east and north of the anchor) and heights over the street ──
const LIFT = 2.6
/** The glass front's widest line, from the cut end on the Schildergasse round the nose to the stone wall. */
const BELLY = line(([[-22.2, 52.1], [-17.6, 50.8], [-13.5, 49.4], [-10.2, 47.9], [-6.1, 45.4], [-3.5, 43.5], [0.1, 40.4], [3.3, 36.8], [6, 32.9], [7.6, 30.1], [9, 27.1], [11.1, 22.6], [12.7, 19.2], [14.5, 14.8], [16.6, 8.8], [18.4, 3.3], [20.2, -3.1], [21.3, -6.4], [23.3, -12.5], [24.8, -17.1], [26.2, -22], [27.4, -26.8], [28.5, -31.6], [29.2, -34.8], [29.6, -38.7], [29.7, -42.5], [29.2, -46.2], [27.7, -49.4], [25.1, -51.3], [21.9, -50.9], [19.2, -48.7], [17, -45.6], [15.3, -42.2], [13.7, -37.8], [12.3, -32.7], [10.35, -26]] as P2[])
  .map((p, i, a) => { const u = a[Math.max(0, i - 1)], v = a[Math.min(a.length - 1, i + 1)], l = far(u, v); return [p[0] - ((v[1] - u[1]) / l) * 1.7, p[1] + ((v[0] - u[0]) / l) * 1.7] as P2 }))
/** The metal strip on the ridge, from the cut end to its round end over the nose. */
const RIDGE = line([[-23.4, 44.7], [-19.8, 44.2], [-16.2, 43.1], [-13, 41.6], [-9.7, 39.8], [-4.8, 36.5], [-1.1, 32.7], [2.6, 27.4], [6, 21.7], [8.4, 16.5], [10.3, 12.2], [12, 7.4], [13.3, 2.3], [14.4, -2.9], [15.5, -8.9], [16.6, -14.5], [17.7, -19.6], [18.9, -24.8], [20.1, -30], [21.3, -35.1], [22.6, -40.7], [23.9, -45.9], [24.3, -47.6]])
/** Outer edge of the canopy. */
const CANOPY = line([[-21.71, 55.64], [-18.6, 55], [-13.75, 53.6], [-9.9, 51.9], [-5.3, 49.4], [-1.2, 46.6], [3, 42.8], [6.6, 38.6], [10.3, 32.9], [12.6, 28.3], [16, 20.8], [18.3, 15.4], [21.6, 7.2], [26.7, -7.85], [29.25, -16.45], [31.4, -24.5], [33, -31.6], [33.8, -36.9], [34, -41], [33.6, -45.6], [32.6, -49], [30.9, -52.1], [28.4, -54.5], [26, -55.45], [24.1, -55.64], [21.1, -55], [18.1, -53.3], [15.3, -50.4], [13, -47.3], [11.1, -43.6], [9.4, -38.6], [6.77, -28.7]])
/** Ridge height by northing. */
const TOPS: P2[] = [[-47.6, 30.9], [-46, 32], [-43.5, 33.2], [-39, 34], [-30, 34], [-20, 33.3], [-11, 32.3], [-3, 31.2], [4, 30.1], [12, 29.2], [20, 28.4], [30, 28.2], [40, 28.7], [45, 29.9]]
const top = (y: number) => { let k = 0; while (k < TOPS.length - 2 && y > TOPS[k + 1][0]) k++; const [a, b] = [TOPS[k], TOPS[k + 1]]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (y - a[0]) / (b[0] - a[0]))) }
const FOOT = 4.6, WIDE = 13, IN = 0.7, HALF = 0.55, STONE = 25, TOP = 25.2, DECK = 24.6

function build(hi: boolean): { part: Part; material: MaterialSpec }[] {
  const stone = new Part(), steel = new Part(), metal = new Part(), wood = new Part(), glass = new Part(), lit = new Part()
  let seed = 4711
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  // ── The glass shell ──
  const BAYS = hi ? 64 : 60, ROWS = hi ? 26 : 8, FINE = 48
  /** The ridge point a section leans to: the nearest one, evened out so the ribs turn steadily round the nose. */
  const even = (s: number) => { const w = Math.min(14, s, BELLY.len - s); let q = 0, n = 0; for (let k = -8; k <= 8; k++) { const m = 1 - Math.abs(k) / 9; q += m * RIDGE.near(BELLY.at(s + (w * k) / 8)); n += m } return q / n }
  const EVEN = Math.max(...Array.from({ length: 80 }, (_, i) => even((BELLY.len * i) / 80)))
  const toRidge = (s: number) => { const v = even(s); return v + (RIDGE.len - EVEN) * Math.min(1, v / EVEN) ** 6 }
  /** One upright section at `s` along the belly: points by share of its length from foot (0) to ridge strip (1). */
  function section(s: number) {
    const b = BELLY.at(s), r0 = RIDGE.at(toRidge(s)), d = far(b, r0), r = mix(b, r0, (d - HALF) / d), W = d - HALF, zt = top(r0[1]), e: P2 = [(r[0] - b[0]) / W, (r[1] - b[1]) / W]
    const pt = (o: number, z: number): V3 => [b[0] + e[0] * o, b[1] + e[1] * o, z]
    const q: V3[] = []
    for (let i = 0; i <= 12; i++) { const z = FOOT + ((WIDE - FOOT) * i) / 12; q.push(pt(IN * ((WIDE - z) / (WIDE - FOOT)) ** 2, z)) }
    for (let i = 1; i <= FINE; i++) { const a = ((i / FINE) * Math.PI) / 2; q.push(pt(W * (1 - Math.cos(a)), WIDE + (zt - WIDE) * Math.sin(a))) }
    const L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(...sub(q[i], q[i - 1])))
    const len = L[L.length - 1]
    const at = (t: number): V3 => { const x = t * len; let k = 0; while (k < q.length - 2 && x > L[k + 1]) k++; return add(q[k], sub(q[k + 1], q[k]), Math.min(1, (x - L[k]) / (L[k + 1] - L[k]))) }
    return { at, len, e, b, r, r0, zt, W, pt }
  }
  const memo = new Map<number, ReturnType<typeof section>>()
  const sec = (s: number) => { const k = Math.round(s * 1000); return memo.get(k) ?? memo.set(k, section(k / 1000)).get(k)! }
  const S1 = BELLY.len
  /** Outward normal of the shell. */
  const out = (s: number, t: number): V3 => {
    const u = sub(sec(Math.min(S1, s + 0.4)).at(t), sec(Math.max(0, s - 0.4)).at(t)), v = sub(sec(s).at(Math.min(1, t + 0.02)), sec(s).at(Math.max(0, t - 0.02))), n = unit(cross(u, v)), e = sec(s).e
    return dot(n, [-e[0], -e[1], 0.6]) < 0 ? [-n[0], -n[1], -n[2]] : n
  }
  const nm = new Map<string, V3>()
  const nor = (s: number, t: number, k = 1): V3 => { const key = `${s.toFixed(3)} ${t.toFixed(4)}`, v = nm.get(key) ?? nm.set(key, round(out(s, t))).get(key)!; return k === 1 ? v : [-v[0], -v[1], -v[2]] }
  const on = (s: number, t: number, h = 0): V3 => (h ? add(sec(s).at(t), out(s, t), h) : sec(s).at(t))
  const bay = (i: number) => (S1 * i) / BAYS
  const FLOORS = [8.6, 12.8, 17, 21.2]
  for (let i = 0; i < BAYS; i++) for (let j = 0; j < ROWS; j++) {
    const s0 = bay(i), s1 = bay(i + 1), t0 = j / ROWS, t1 = (j + 1) / ROWS, sm = (s0 + s1) / 2, n = out(sm, (t0 + t1) / 2), z0 = on(sm, t0)[2], z1 = on(sm, t1)[2]
    void n; const slab = FLOORS.some((f) => f >= z0 && f < z1), shine = z1 < 23.5 && !(hi && slab) && rnd() < (hi ? 0.93 : 0.8)
    if (hi) {
      // each row of panes leans out over the one below
      smooth(shine ? lit : glass, [on(s0, t0, 0.05), on(s1, t0, 0.05), on(s1, t1), on(s0, t1)], [nor(s0, t0), nor(s1, t0), nor(s1, t1), nor(s0, t1)])
    } else {
      const w = 0.12, d = (0.36 / sec(s0).len) * ROWS, q = [on(s0, t0), on(s1, t0), on(s1, t1), on(s0, t1)], l = (a: V3, b: V3, f: number) => add(a, sub(b, a), f), pt = (x: number, y: number) => l(l(q[0], q[1], x), l(q[3], q[2], x), y)
      const put = (p: Part, x0: number, x1: number, y0: number, y1: number) => smooth(p, [pt(x0, y0), pt(x1, y0), pt(x1, y1), pt(x0, y1)], [nor(s0, t0), nor(s1, t0), nor(s1, y1 < 0.5 ? t0 : t1), nor(s0, y1 < 0.5 ? t0 : t1)])
      put(wood, 0, w, 0, 1); put(steel, w, 1, 0, d); put(shine ? lit : glass, w, 1, d, 1)
    }
  }
  if (hi) {
    for (let j = 0; j <= ROWS; j++) for (let i = 0; i < BAYS; i++) {
      const s0 = bay(i), s1 = bay(i + 1), L = sec((s0 + s1) / 2).len, t = j / ROWS, a = j === 0 ? 0.17 / L : j === ROWS ? 1 - 0.31 / L : t - 0.05 / L, b = j === ROWS ? 1 - 0.17 / L : Math.max(t + 0.09 / L, j === 0 ? 0.3 / L : 0), h = 0.22, n = out((s0 + s1) / 2, t)
      const n0 = nor(s0, t), n1 = nor(s1, t), v = (s: number, k: number): V3 => { const w = unit(sub(on(s, b), on(s, a))); return round([w[0] * k, w[1] * k, w[2] * k]) }
      void n
      smooth(steel, [on(s0, a, h), on(s1, a, h), on(s1, b, h), on(s0, b, h)], [n0, n1, n1, n0])
      smooth(steel, [on(s0, b, h), on(s1, b, h), on(s1, b), on(s0, b)], [v(s0, 1), v(s1, 1), v(s1, 1), v(s0, 1)]); smooth(steel, [on(s0, a, h), on(s1, a, h), on(s1, a), on(s0, a)], [v(s0, -1), v(s1, -1), v(s1, -1), v(s0, -1)])
    }
    const KNEES = [0, 3, 6, 9, 12, 15, 18, 20, 21, 22, 23, 24, 25, 26], V = KNEES.length - 1 // on pane rows, closer together where the shell bends most
    for (let i = 0; i <= 2 * BAYS; i++) {
      const rib = i % 2 === 0, c = (S1 * i) / (2 * BAYS), w = rib ? 0.13 : 0.05, a = Math.max(0, c - w), b = Math.min(S1, c + w), h = rib ? 0.34 : 0.22, p = rib ? wood : steel, g = rib && i && i < 2 * BAYS ? glass : p // rib sides in the glass colour: the timber stands behind the panes and does not show at a flat angle
      for (let j = 0; j < V; j++) {
        const t0 = KNEES[j] / ROWS, t1 = KNEES[j + 1] / ROWS, low = i === 2 * BAYS ? -0.12 : rib ? 0 : -0.25, n0 = nor(c, t0), n1 = nor(c, t1), u = (t: number, k: number): V3 => { const w = unit(sub(on(b, t), on(a, t))); return round([w[0] * k, w[1] * k, w[2] * k]) }
        smooth(p, [on(a, t0, h), on(b, t0, h), on(b, t1, h), on(a, t1, h)], [n0, n0, n1, n1])
        smooth(g, [on(a, t0, h), on(a, t1, h), on(a, t1, rib ? 0 : low), on(a, t0, rib ? 0 : low)], [u(t0, -1), u(t1, -1), u(t1, -1), u(t0, -1)]); smooth(g, [on(b, t0, h), on(b, t1, h), on(b, t1, low), on(b, t0, low)], [u(t0, 1), u(t1, 1), u(t1, 1), u(t0, 1)])
      }
      for (const [t, m] of [[0, DOWN], [1, sub(on(c, 1), on(c, 0.98))]] as [number, V3][]) face(p, [on(a, t, h), on(b, t, h), on(b, t), on(a, t)], m)
    }
  }

  // ── Canopy, shell foot and shop windows ──
  const CZ = 4.0, CT = 4.25, SHOP = 2.6
  const edge = (i: number, n = BAYS): P2 => (i === 0 ? CANOPY.pts[0] : i === n ? CANOPY.pts[CANOPY.pts.length - 1] : CANOPY.at(CANOPY.near(BELLY.at((S1 * i) / n))))
  const foot = (i: number, o: number, n = BAYS): P2 => { const q = sec((S1 * i) / n).pt(o, 0); return [q[0], q[1]] }
  const step = hi ? 1 : 2
  for (let i = 0; i < BAYS; i += step) {
    const j = i + step, a = edge(i), b = edge(j), lip = IN - (hi ? 0.07 : 0), fa = foot(i, lip), fb = foot(j, lip), ga = foot(i, IN + 0.15), gb = foot(j, IN + 0.15), sa = foot(i, SHOP), sb = foot(j, SHOP)
    const flat = (p: Part, q: P2[], z: number, n: V3) => face(p, q.map((v) => [...v, z] as V3), n), o = sec((S1 * (i + step / 2)) / BAYS).e, back: V3 = [-o[0], -o[1], 0]
    flat(metal, [a, b, gb, ga], CT, UP); if (i === 0 || j === BAYS) { flat(steel, [a, b, gb, ga], CZ, DOWN); flat(steel, [ga, gb, sb, sa], CZ, DOWN) } else flat(steel, [a, b, sb, sa], CZ, DOWN)
    face(steel, [[...a, CZ], [...b, CZ], [...b, CT], [...a, CT]], back)
    flat(steel, [fa, fb, gb, ga], FOOT, DOWN); face(steel, [[...ga, CT], [...gb, CT], [...gb, FOOT], [...ga, FOOT]], back)
    // shop front: plinth, panes, posts
    const m = (i / step) % 7 === 3 ? steel : (i / step) % 5 === 1 ? glass : lit
    face(steel, [[...sa, -LIFT], [...sb, -LIFT], [...sb, 0.35], [...sa, 0.35]], back); face(m, [[...sa, 0.35], [...sb, 0.35], [...sb, CZ], [...sa, CZ]], back)
    if (hi) {
      // slats on the canopy, posts in the shop front
      const u = unit([b[0] - a[0], b[1] - a[1], 0]), w = 0.09, t = CT + 0.12, l = far(a, ga), k: V3 = [(ga[0] - a[0]) / l, (ga[1] - a[1]) / l, 0], A: V3 = [...a, 0], G: V3 = [...ga, 0]
      const c = (p: V3, x: number, z: number): V3 => [p[0] + u[0] * x, p[1] + u[1] * x, z]
      face(steel, [c(A, 0, t), c(A, 2 * w, t), c(G, 2 * w, t), c(G, 0, t)], UP)
      face(steel, [c(A, 0, CT), c(A, 0, t), c(G, 0, t), c(G, 0, CT)], [-u[0], -u[1], 0]); face(steel, [c(A, 2 * w, CT), c(A, 2 * w, t), c(G, 2 * w, t), c(G, 2 * w, CT)], u); face(steel, [c(A, 0, CT), c(A, 0, t), c(A, 2 * w, t), c(A, 2 * w, CT)], [-k[0], -k[1], 0])
      const e: V3 = [-o[0] * 0.14, -o[1] * 0.14, 0], v = unit([sb[0] - sa[0], sb[1] - sa[1], 0]), P = (x: number, f: number, z: number): V3 => [sa[0] + v[0] * x + e[0] * f, sa[1] + v[1] * x + e[1] * f, z]
      const x0 = i ? -0.07 : 0, x1 = 0.07
      face(steel, [P(x0, 1, 0.35), P(x1, 1, 0.35), P(x1, 1, CZ), P(x0, 1, CZ)], back); for (const [x, d] of [[x0, -1], [x1, 1]]) { const f = x ? -2 : 0; face(steel, [P(x, f, 0.35), P(x, 1, 0.35), P(x, 1, CZ), P(x, f, CZ)], [v[0] * d, v[1] * d, 0]) }
      face(steel, [P(x0, 0, 0.35), P(x1, 0, 0.35), P(x1, 1, 0.35), P(x0, 1, 0.35)], DOWN)
    }
  }
  // the canopy's two ends
  for (const [i, k] of [[0, 1], [BAYS, 0]]) { const a = edge(i), g = foot(i, IN + 0.15), n = sub([...foot(i, 0), 0], [...foot(k ? 1 : BAYS - 1, 0), 0]); face(steel, [[...a, CZ], [...g, CZ], [...g, CT], [...a, CT]], n) }

  // ── The cut end by the Schildergasse: glazed between shell and stone ──
  const X = sec(0), END: V3 = [-1, 0.15, 0], GX = X.r0
  {
    // upright strips from the shell's edge in to the ridge, floor by floor: warm shop floors behind steel bars
    const lv = [FOOT, 7, 9.6, 12.2, 14.8, 17.4, 20, 22.6, 24.8, 27, X.zt]
    // the shell's own edge, as offsets from the belly line; the panes stand a little inside it
    const rim = Array.from({ length: ROWS + 1 }, (_, j) => { const v = on(0, j / ROWS); return [far([v[0], v[1]], X.b) * (dot([v[0] - X.b[0], v[1] - X.b[1], 0], [...X.e, 0]) < 0 ? -1 : 1), v[2]] as P2 })
    const inset = (z: number) => { let k = 0; while (k < ROWS - 1 && z > rim[k + 1][1]) k++; const [a, b] = [rim[k], rim[k + 1]]; return a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) - (hi ? 0.04 : 0) }
    const D = X.W + HALF + 0.35, back = hi ? 0.09 : 0, at = (o: number, z: number): V3 => add(X.pt(o, z), unit(END), -back)
    const cut = [...lv.flatMap((z, i) => (i ? [z] : [z]).concat(i < lv.length - 1 ? [z + 0.22] : [])), ...rim.map((v) => v[1])].sort((a, b) => a - b).filter((z, i, a) => z >= FOOT && z <= X.zt && (!i || z - a[i - 1] > 0.01))
    for (let i = 0; i + 1 < cut.length; i++) {
      const z0 = cut[i], z1 = cut[i + 1], m = (z0 + z1) / 2, k = lv.findLastIndex((z) => z <= m)
      face(m - lv[k] < 0.22 ? steel : k % 2 || k > 6 ? glass : lit, [at(inset(z0), z0), at(D, z0), at(D, z1), at(inset(z1), z1)], END)
    }
    // the reveal between the shell's edge and those panes
    if (hi) for (let j = 0; j < ROWS; j++) { const [a, b] = [rim[j], rim[j + 1]]; face(steel, [X.pt(a[0], a[1]), X.pt(b[0], b[1]), at(b[0] - 0.04, b[1]), at(a[0] - 0.04, a[1])], [X.e[0] * (b[1] - a[1]), X.e[1] * (b[1] - a[1]), -(b[0] - a[0])]) }
    const f = foot(0, SHOP)
    face(steel, [[...f, -LIFT], [...GX, -LIFT], [...GX, 0.35], [...f, 0.35]], END); face(lit, [[...f, 0.35], [...GX, 0.35], [...GX, CZ], [...f, CZ]], END); face(steel, [[...foot(0, IN), CZ], [...GX, CZ], [...GX, FOOT], [...foot(0, IN), FOOT]], END)
    if (hi) face(steel, [[...foot(0, IN), FOOT], [...GX, FOOT], [GX[0] + 0.12, GX[1], FOOT], [foot(0, IN)[0] + 0.12, foot(0, IN)[1], FOOT]], UP)
  }

  // ── The roof: glass by the cut end, then pale standing-seam metal ──
  /** West edge of the roof, and the wall line under it. */
  const EDGE: P2[] = [[-24.2, 43.2], [-20.9, 39], [-20.6, 32.9], [-25.3, 23.2], [-25.2, -21.6]], UNDER: P2[] = [[-23.9, 43], [-20.5, 39], [-20.1, 32.9], [-23.8, 22.9], [-23.7, -21]]
  const SE: P2 = [7.2, -21.9], SEU: P2 = [7.6, -21.2]
  const base = (y: number) => (y > 30 ? 28.2 + (y - 30) * 0.08 : y > 5 ? 28 + (30 - y) * 0.008 + (y > 20 ? 0.0 : 0) : 28.2 + Math.min(1, (5 - y) / 20) * 0.8)
  type St = { r: P2; w: P2; u: P2; mid?: P2 }
  const st: St[] = []
  const push = (a: number, b: number, ea: P2, eb: P2, ua: P2, ub: P2, n: number, last = false) => { for (let i = 0; i < n + (last ? 1 : 0); i++) st.push({ r: RIDGE.at(a + ((b - a) * i) / n), w: mix(ea, eb, i / n), u: mix(ua, ub, i / n) }) }
  const rn = (x: number, y: number) => RIDGE.near([x, y]), R = [toRidge(0), rn(-15, 42.5), rn(-5.6, 37), rn(1.5, 29), rn(18.25, -22)], m = hi ? 1 : 0.5
  push(R[0], R[1], EDGE[0], EDGE[1], UNDER[0], UNDER[1], 4 * m); push(R[1], R[2], EDGE[1], EDGE[2], UNDER[1], UNDER[2], 6 * m); push(R[2], R[3], EDGE[2], EDGE[3], UNDER[2], UNDER[3], 6 * m); push(R[3], R[4], EDGE[3], EDGE[4], UNDER[3], UNDER[4], hi ? 26 : 9, true)
  const M0 = 10 * m, G1 = M0 + 6 * m + (hi ? 23 : 8)
  /** Roof height d metres west of the ridge on a seam of length l. */
  const rz = (r: P2, w: P2, d: number): number => { const l = far(r, w), y = r[1] + ((w[1] - r[1]) * d) / l, b = base(y) + 0.8 * Math.max(0, (d - 9) / Math.max(l - 9, 1)) ** 2, t = top(r[1]) - 0.05, D = Math.min(9, l); return b + (t - b) * Math.max(0, 1 - (d / D) ** 2) }
  const at = (k: St, d: number, lift = 0): V3 => [...mix(k.r, k.w, d / far(k.r, k.w)), rz(k.r, k.w, d) + lift]
  const cuts = (k: St, n: number) => { const l = far(k.r, k.w), g = Math.min(2.2, HALF + (l - HALF) * 0.3), a = [HALF, g]; for (let i = 1; i <= n; i++) a.push(g + (l - g) * (i / n) ** 1.35); return a }
  const NC = hi ? 7 : 4
  for (let i = 0; i + 1 < st.length; i++) {
    const a = st[i], b = st[i + 1], ca = cuts(a, NC), cb = cuts(b, NC), gap = i >= M0 && i < G1
    for (let c = 0; c + 1 < ca.length; c++) {
      const h = c === 0 && gap ? -0.5 : 0, p = i < M0 ? (hi || c % 2 ? glass : steel) : c === 0 && gap ? steel : metal
      const e = h ? 0.12 : 0; face(p, [at(a, ca[c] - e, h), at(b, cb[c] - e, h), at(b, cb[c + 1], h), at(a, ca[c + 1], h)], UP)
    }
    if (gap) { const e: V3 = [a.w[0] - a.r[0], a.w[1] - a.r[1], 0]
      face(steel, [at(a, HALF - 0.12, -0.5), at(b, HALF - 0.12, -0.5), at(b, HALF - 0.12, 0.1), at(a, HALF - 0.12, 0.1)], e); face(metal, [at(a, 2.2, -0.5), at(b, 2.2, -0.5), at(b, 2.2), at(a, 2.2)], [-e[0], -e[1], 0])
      // white struts across the gap
      const u = unit([b.r[0] - a.r[0], b.r[1] - a.r[1], 0]), w = 0.14, q = (d: number, o: number, z: number): V3 => add(at(a, d, z), u, o)
      if (i > M0 || !hi) { face(metal, [q(HALF, 0, -0.06), q(2.2, 0, -0.06), q(2.2, 2 * w, -0.06), q(HALF, 2 * w, -0.06)], UP); for (const [o, n] of [[0, -1], [2 * w, 1]]) face(metal, [q(HALF, o, -0.06), q(2.2, o, -0.06), q(2.2, o, -0.5), q(HALF, o, -0.5)], [u[0] * n, u[1] * n, 0]) } }
    // eaves: fascia and soffit back to the wall
    const la = far(a.r, a.w), lb = far(b.r, b.w), wa = at(a, la), wb = at(b, lb), n: V3 = unit([b.w[1] - a.w[1], a.w[0] - b.w[0], 0]), F = 0.6, o: V3 = n[0] > 0 ? [-n[0], -n[1], 0] : n
    face(steel, [wa, wb, add(wb, UP, -F), add(wa, UP, -F)], o)
    face(steel, [add(wa, UP, -F), add(wb, UP, -F), [...b.u, wb[2] - F], [...a.u, wa[2] - F]], DOWN)
    face(i < M0 ? glass : steel, [[...a.u, STONE - 0.5], [...b.u, STONE - 0.5], [...b.u, wb[2] - F], [...a.u, wa[2] - F]], o)
  }
  // the small ends of the gap
  for (const [i, s] of [[M0, 1], [G1, -1]]) { const k = st[i], n = sub([...RIDGE.at(RIDGE.near(k.r) + s), 0], [...k.r, 0]); for (const [d0, d1] of [[HALF - 0.12, HALF], [HALF, 2.2]]) face(metal, [at(k, d0, -0.6), at(k, d1, -0.6), at(k, d1), at(k, d0)], n) }
  // the last seam: its long edge over the terrace, then the tongue between stone wall and shell
  const Z = st[st.length - 1], LZ = far(Z.r, Z.w), E = sec(S1), cz = cuts(Z, NC)
  {
    const dSE = far(Z.r, SE), P = (d: number, o: number): V3 => { let k = 0; while (k < cz.length - 2 && d > cz[k + 1]) k++; const a = at(Z, cz[k]), b = at(Z, cz[k + 1]), f = (d - cz[k]) / (cz[k + 1] - cz[k]); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f + o] }
    const F = 0.6, q = cz.filter((d) => d > dSE + 0.5), ds = [dSE, ...q], under = (d: number): P2 => mix(SEU, Z.u, (d - dSE) / (LZ - dSE)), S: V3 = [0, -1, 0]
    for (let i = 0; i + 1 < ds.length; i++) { const a = P(ds[i], 0), b = P(ds[i + 1], 0), a1 = add(a, UP, -F), b1 = add(b, UP, -F), ua = under(ds[i]), ub = under(ds[i + 1])
      face(steel, [a, b, b1, a1], S); face(steel, [a1, b1, [...ub, b[2] - F], [...ua, a[2] - F]], DOWN); face(steel, [[...ua, STONE - 0.5], [...ub, STONE - 0.5], [...ub, b[2] - F], [...ua, a[2] - F]], S) }
    // tongue: from the last seam to the shell's last section
    const FS = [...cz.filter((d) => d < dSE - 0.3), dSE].map((d) => (d - HALF) / (dSE - HALF)), w1 = E.W + HALF
    // the shell's last section, from the ridge out: metres from the ridge, height
    const rim = Array.from({ length: ROWS + 1 }, (_, j) => { const v = on(S1, 1 - j / ROWS); return [far([v[0], v[1]], E.r0), v[2]] as P2 })
    const tz = (d: number) => { let k = 0; while (k < ROWS - 1 && d > rim[k + 1][0]) k++; const [a, b] = [rim[k], rim[k + 1]]; return a[1] + ((b[1] - a[1]) * (d - a[0])) / (b[0] - a[0]) }
    let dB = HALF; while (tz(dB) > TOP + 0.1) dB += 0.02
    FS.push(...rim.filter((v) => v[0] > HALF + 0.05 && v[0] < dB - 0.05).map((v) => (v[0] - HALF) / (dB - HALF))); FS.sort((a, b) => a - b)
    const A = (f: number): V3 => P(HALF + (dSE - HALF) * f, 0), B = (f: number): V3 => { const d = HALF + (dB - HALF) * f; return [...mix(E.r0, E.b, d / w1), tz(d)] }
    for (let i = 0; i + 1 < FS.length; i++) { face(metal, [A(FS[i]), A(FS[i + 1]), B(FS[i + 1]), B(FS[i])], UP) }
    const a = A(1), b = B(1), w: V3 = [-1, -0.3, 0]
    face(steel, [a, b, [b[0], b[1], STONE - 0.5], [a[0], a[1], STONE - 0.5]], w)
    face(steel, [[a[0], a[1], STONE - 0.5], a, add(a, UP, -F), [...SEU, a[2] - F], [...SEU, STONE - 0.5]], [0.3, -1, 0]); face(steel, [[a[0], a[1], STONE - 0.5], a, add(a, UP, -F), [...SEU, a[2] - F], [...SEU, STONE - 0.5]], [-0.3, 1, 0])
  }
  // the roof's first seam stands open over the stone deck: a wall under it
  { const k = st[0], q = [0, ...cuts(k, NC)]; for (let i = 0; i + 1 < q.length; i++) { const a = at(k, q[i]), b = at(k, q[i + 1]); face(glass, [a, b, [b[0], b[1], STONE - 0.5], [a[0], a[1], STONE - 0.5]], END) }
    // its two corners: to the wall under the west eaves, and to the glazed cut end, whose panes stand a little further in
    const zw = at(k, far(k.r, k.w))[2]; face(glass, [[...k.w, STONE - 0.5], [...k.u, STONE - 0.5], [...k.u, zw - 0.6], [...k.w, zw - 0.6]], [-0.5, -0.8, 0])
    const e = unit(END); if (hi) face(glass, [[...GX, STONE - 0.5], [GX[0] - e[0] * 0.1, GX[1] - e[1] * 0.1, STONE - 0.5], [GX[0] - e[0] * 0.1, GX[1] - e[1] * 0.1, X.zt], [...GX, X.zt]], [0.15, 1, 0]) }
  if (hi) for (let i = 1; i < st.length - 1; i++) {
    // seams, and the bars of the glass part
    const k = st[i], q = cuts(k, NC), g = i >= M0 && i <= G1, u = unit([k.w[1] - k.r[1], k.r[0] - k.w[0], 0]), w = i < M0 ? 0.08 : 0.05, h = 0.12
    for (let c = g ? 1 : 0; c + 1 < q.length; c++) {
      const e0 = q[c], e1 = q[c + 1] + (c + 2 === q.length ? 0.05 : 0), s = (d: number, x: number, z: number): V3 => add(at(k, d, z), u, x)
      if (g && c === 1) face(metal, [s(e0, -w, -0.05), s(e0, w, -0.05), s(e0, w, h), s(e0, -w, h)], [k.r[0] - k.w[0], k.r[1] - k.w[1], 0])
      face(metal, [s(e0, -w, h), s(e1, -w, h), s(e1, w, h), s(e0, w, h)], UP); for (const n of [-1, 1]) face(metal, [s(e0, n * w, h), s(e1, n * w, h), s(e1, n * w, -0.05), s(e0, n * w, -0.05)], [u[0] * n, u[1] * n, 0])
    }
    const v = unit([k.w[0] - k.r[0], k.w[1] - k.r[1], 0]), s = (x: number, z: number): V3 => add(at(k, far(k.r, k.w) + 0.05, z), u, x); face(metal, [s(-w, h), s(w, h), s(w, -0.05), s(-w, -0.05)], v)
  }
  // the ridge strip and its round end
  {
    const n = hi ? 34 : RIDGE.pts.length - 1, h = 0.42, p = (i: number) => (hi ? RIDGE.at((RIDGE.len * i) / n) : RIDGE.pts[i]), nn = (i: number): V3 => { const a = p(Math.max(0, i - 1)), b = p(Math.min(n, i + 1)), l = far(a, b); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l, 0] }
    const q = (i: number, s: number, z: number): V3 => { const a = p(i), m = nn(i); return [a[0] + m[0] * s * HALF * 1.15, a[1] + m[1] * s * HALF * 1.15, top(a[1]) + z] }
    for (let i = 0; i < n; i++) { face(metal, [q(i, -1, h), q(i, 1, h), q(i + 1, 1, h), q(i + 1, -1, h)], UP); for (const s of [-1, 1]) { const m = nn(i); face(metal, [q(i, s, h), q(i + 1, s, h), q(i + 1, s, -0.35), q(i, s, -0.35)], [m[0] * s, m[1] * s, 0]) } }
    face(metal, [q(0, -1, h), q(0, 1, h), q(0, 1, -0.35), q(0, -1, -0.35)], END); face(metal, [q(0, -1, -0.35), q(0, 1, -0.35), q(1, 1, -0.35), q(1, -1, -0.35)], DOWN)
    const c = p(n), a0 = nn(n), z = top(c[1]), K = hi ? 8 : 4, arc = (i: number, zz: number): V3 => { const f = (Math.PI * i) / K, t: V3 = [a0[1], -a0[0], 0], r = HALF * 1.15, k = [Math.cos(f) * r, Math.sin(f) * r]; const s = dot(t, [0, -1, 0]) > 0 ? 1 : -1; return [c[0] + a0[0] * k[0] + t[0] * s * k[1], c[1] + a0[1] * k[0] + t[1] * s * k[1], z + zz - 0.25 * Math.sin(f)] }
    for (let i = 0; i < K; i++) { const o = sub(arc(i + 0.5, 0), [c[0], c[1], z]); face(metal, [[c[0], c[1], z + h], arc(i, h), arc(i + 1, h)], UP); face(metal, [arc(i, h), arc(i + 1, h), arc(i + 1, -0.6), arc(i, -0.6)], [o[0], o[1], 0]) }
  }
  // roof lights and the plant openings
  const roofAt = (x: number, y: number) => { let z = 0, best = 1e9; for (const k of st) for (let d = 1; d < far(k.r, k.w); d += 0.5) { const v = at(k, d), g = far([v[0], v[1]], [x, y]); if (g < best) { best = g; z = v[2] } } return z }
  const lights: [number, number, number, number][] = [[-15.4, 13.1, 2.4, 2.6], [-0.3, 22.7, 0.9, 1.9], [-10.8, 12.4, 0.9, 1.6], [-2.4, -2.2, 1.6, 1]]
  for (const [x, y, a, b] of lights) { const z = roofAt(x, y); box(metal, x - a - 0.18, x + a + 0.18, y - b - 0.18, y + b + 0.18, z - 0.5, z + 0.2, 'wesnt'); box(glass, x - a, x + a, y - b, y + b, z + 0.2, z + 0.32, 'wesnt') }
  for (let i = 0; i < 3; i++) { const x = -12, y = [-8.55, -11.7, -14.7][i], z = roofAt(x, y); box(steel, x - 3, x + 3, y - 1.2, y + 1.2, z - 0.6, z + 0.5, 'wesnt'); if (hi) box(metal, x - 0.9, x + 0.9, y - 1.35, y + 1.35, z - 0.5, z + 0.65, 'wesnt') }

  // ── The stone block along the lane ──
  const NW: P2 = [-31.9, 50.2], B: P2[] = [NW, [-32.2, 24.8], [-32.6, 15.5], [-33, -15.3], [-33.4, -27]], LOW = -LIFT
  for (let i = 0; i + 1 < B.length; i++) side(stone, B[i], B[i + 1], LOW, TOP)
  // north end: two fins and the wall between them, shop window at the ground
  const NY = 50.2
  box(stone, -29.9, -29, 45, 51.1, LOW, 26, 'wesnt'); box(stone, -25.7, -24.8, 45.7, 51.1, LOW, 26, 'wesnt')
  side(stone, [-29.9, NY], NW, LOW, TOP); side(stone, [-25.7, NY], [-29, NY], 4.6, TOP); side(steel, [-25.7, NY - 0.35], [-29, NY - 0.35], LOW, 0.3); side(lit, [-25.7, NY - 0.35], [-29, NY - 0.35], 0.3, 4.6); face(stone, [[-25.7, NY, 4.6], [-29, NY, 4.6], [-29, NY - 0.35, 4.6], [-25.7, NY - 0.35, 4.6]], DOWN)
  // the glazed link between fin and shell
  { const y = 45.75, x0 = -24.8, x1 = GX[0] + 0.4; side(steel, [x1, y], [x0, y], LOW, 0.35); const lv = [0.35, 4, 7, 9.6, 12.2, 14.8, 17.4, 20, 22.6, 25, 27.4]; for (let k = 0; k + 1 < lv.length; k++) { side(steel, [x1, y], [x0, y], lv[k], lv[k] + 0.22); side(k % 2 ? glass : lit, [x1, y], [x0, y], lv[k] + 0.22, lv[k + 1]) }
    face(steel, [[x0, y, 27.4], [x1, y, 27.4], [x1, y - 2.6, 27.4], [x0, y - 2.6, 27.4]], UP); face(steel, [[x0, y, DECK], [x0, y - 2.6, DECK], [x0, y - 2.6, 27.4], [x0, y, 27.4]], [-1, 0, 0]); face(steel, [[x0, y - 2.6, DECK], [-24.1, y - 2.6, DECK], [-24.1, y - 2.6, 27.4], [x0, y - 2.6, 27.4]], [0, -1, 0]) }
  // roof deck behind a parapet: the west strip and the south terrace
  {
    const e = 0.4, W = (y: number) => { let k = 0; while (k < B.length - 2 && y < B[k + 1][1]) k++; return mix(B[k], B[k + 1], (B[k][1] - y) / (B[k][1] - B[k + 1][1]))[0] }
    const ys = [NY, 45.75, 43, 39, 32.9, 24.8, 15.5, -15.3, -20.1, -26.7]
    const inner = (y: number) => (y >= 45.7 ? -24.8 : y >= 39 ? -20.2 : y >= 32.9 ? -19.8 : -19.6)
    for (let i = 0; i + 1 < ys.length; i++) { const a = ys[i], b = ys[i + 1], xi = Math.max(inner(a - 0.01), inner(b + 0.01)); face(stone, [[W(a) + e, a, DECK], [W(b) + e, b, DECK], [xi, b, DECK], [xi, a, DECK]], UP) }
    face(stone, [[-19.6, -20.1, DECK], [-19.6, -26.7, DECK], [-2.7, -26.78, DECK], [10.6, -27.1, DECK], [10.6, -20.1, DECK]], UP)
    for (let i = 0; i + 1 < B.length; i++) { const a = B[i], b = B[i + 1]; face(stone, [[...a, TOP], [...b, TOP], [b[0] + e, b[1], TOP], [a[0] + e, a[1], TOP]], UP); face(stone, [[a[0] + e, a[1], DECK], [b[0] + e, b[1], DECK], [b[0] + e, b[1], TOP], [a[0] + e, a[1], TOP]], [1, 0, 0]) }
    face(stone, [[-31.9, NY, TOP], [-24.8, NY, TOP], [-24.8, NY - e, TOP], [-31.9, NY - e, TOP]], UP); face(stone, [[-31.5, NY - e, DECK], [-24.8, NY - e, DECK], [-24.8, NY - e, TOP], [-31.5, NY - e, TOP]], [0, -1, 0])
  }
  // south wall over the driveway, with its louvres
  const SW: P2 = [-33.4, -27], S0: P2 = [-2.7, -27.15], S1P: P2 = [10.4, -27.45], SY = (x: number) => S0[1] + ((x - S0[0]) / (S1P[0] - S0[0])) * (S1P[1] - S0[1])
  side(stone, SW, S0, 18, TOP); side(stone, S0, S1P, 5, TOP)
  { const e = 0.4, q = (p: P2, o: number, z: number): V3 => [p[0], p[1] + o, z]
    for (const [a, b] of [[SW, S0], [S0, S1P]] as [P2, P2][]) { face(stone, [q(a, 0, TOP), q(b, 0, TOP), q(b, e, TOP), q(a, e, TOP)], UP); face(stone, [q(a, e, DECK), q(b, e, DECK), q(b, e, TOP), q(a, e, TOP)], [0, 1, 0]) }
    face(stone, [q(S1P, 0, DECK), q(S1P, e, DECK), q(S1P, e, TOP), q(S1P, 0, TOP)], [1, 0, 0])
    face(stone, [q(S0, 0, 5), q(S1P, 0, 5), [S1P[0], -24, 5], [S0[0], -24, 5]], DOWN); side(steel, [S0[0], -24], [7, -24], LOW, 5); box(stone, 6.6, 7.6, SY(7.1), -24, LOW, 5, 'we')
    side(stone, S0, [S0[0], -24], LOW, 5)
    side(stone, [6.6, SY(6.6)], [12, SY(12)], LOW, 5); side(stone, S1P, [12, SY(12)], 5, 8) }
  for (const z of [7.2, 12.2, 17.1, 22]) { const y = SY(2.2); if (hi) { box(steel, 0.4, 4, y - 0.08, y + 0.1, z, z + 0.75, 'wesntb'); for (const h of [0.14, 0.4, 0.62]) box(stone, 0.45, 3.95, y - 0.17, y - 0.08, z + h - 0.05, z + h + 0.04, 'swetb') } else box(steel, 0.4, 4, y - 0.08, y + 0.1, z, z + 0.75, 'wesntb') }
  // PEEK & CLOPPENBURG in white on the dark wall over the terrace: letters of upright and level strokes
  if (hi) {
    const G: Record<string, [number, number[][]]> = { // width, strokes as x0 x1 z0 z1 on a grid of 3 by 7
      P: [3, [[0, 1, 0, 7], [1, 3, 6, 7], [2, 3, 3.6, 6], [1, 3, 2.6, 3.6]]], e: [3, [[0, 1, 0, 5], [1, 3, 4, 5], [2, 3, 2.9, 4], [1, 3, 2, 2.9], [1, 3, 0, 1]]], k: [3, [[0, 1, 0, 7], [1, 2, 2, 3], [2, 3, 3, 5], [2, 3, 0, 2]]],
      C: [3, [[0, 1, 0, 7], [1, 3, 6, 7], [1, 3, 0, 1], [2, 3, 1, 2.2], [2, 3, 4.8, 6]]], l: [1, [[0, 1, 0, 7]]], o: [3, [[0, 1, 0, 5], [2, 3, 0, 5], [1, 2, 4, 5], [1, 2, 0, 1]]], p: [3, [[0, 1, -2, 5], [2, 3, 0, 5], [1, 2, 4, 5], [1, 2, 0, 1]]],
      n: [3, [[0, 1, 0, 5], [2, 3, 0, 5], [1, 2, 4, 5]]], b: [3, [[0, 1, 0, 7], [2, 3, 0, 5], [1, 2, 4, 5], [1, 2, 0, 1]]], u: [3, [[0, 1, 0, 5], [2, 3, 0, 5], [1, 2, 0, 1]]], r: [2.4, [[0, 1, 0, 5], [1, 2.4, 4, 5]]], g: [3, [[0, 1, 0, 5], [2, 3, -2, 5], [1, 2, 4, 5], [1, 2, 0, 1], [0, 2, -2, -1]]], '&': [1.8, [[0, 1.8, 0, 0.8], [0, 0.7, 0.8, 3], [0.7, 1.8, 2.2, 3], [1.1, 1.8, 0.8, 1.6]]],
    }
    const k = 0.19, y = -21.15, z = 26.6; let x = -5.6
    for (const ch of 'Peek&Cloppenburg') { const [w, q] = G[ch]; for (const [a, b, c, d] of q) box(metal, x + a * k, x + b * k, y - 0.17, y + 0.1, z + c * k, z + d * k, 'wsetb'); x += (w + 0.55) * k }
  }
  // huts on the terrace
  box(stone, -29.9, -25.4, -32.5, -25.2, 20, 27, 'wesnt'); box(steel, -18.6, -14.2, -26.2, -20.5, DECK, 26.8, 'wesnt'); for (const y of [20.5, 27.8]) box(stone, -30.4, -27.4, y - 1.1, y + 1.1, DECK, 25.6, 'wesnt'); box(stone, -30.6, -27.2, 8.5, 14.6, DECK, 26.6, 'wesnt')

  // ── The corner on the Cäcilienstraße: stone wall and the older white-framed office house ──
  const OX = -24.4, OY = -43.6, OE: P2 = [-3.35, -44.1], ON: P2 = [-2.75, -27.15]
  side(stone, [-33.4, -27], [-34, -42.8], LOW, 21.8); side(stone, [-34, -42.8], [OX, -43.25], LOW, 21.8)
  face(stone, [[-34, -42.8, 21.8], [OX, -43.25, 21.8], [OX, -27, 21.8], [-33.4, -27, 21.8]], UP); side(stone, [OX, -43.25], [OX, -27], 16, 21.8)
  box(steel, -33.3, -32.5, -43.02, -42.7, 2, 19, 'wsetb')
  {
    const LV = [4.4, 7.5, 10.6, 13.7, 16.8], q: P2[] = [[OX, OY], OE, ON], C: P2[] = [[-24.4, -42.1], [-4.8, -42.5], [-4.25, -27.1]]
    const fronts: [P2, P2, number, P2, P2][] = [[q[0], q[1], 6, C[0], C[1]], [q[1], q[2], 4, C[1], C[2]]]
    for (const [a, b, n, ca, cb] of fronts) {
      const l = far(a, b), u: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], o: V3 = [u[1], -u[0], 0], P = (x: number, h: number, z: number): V3 => [a[0] + u[0] * x + o[0] * h, a[1] + u[1] * x + o[1] * h, z]
      const pan = (p: Part, x0: number, x1: number, z0: number, z1: number, h: number) => face(p, [P(x0, h, z0), P(x1, h, z0), P(x1, h, z1), P(x0, h, z1)], o)
      /** A bar standing before the wall. */
      const bar = (p: Part, x0: number, x1: number, z0: number, z1: number, h0: number, h1: number) => { pan(p, x0, x1, z0, z1, h1); for (const [x, s] of [[x0, -1], [x1, 1]]) face(p, [P(x, h0, z0), P(x, h1, z0), P(x, h1, z1), P(x, h0, z1)], [u[0] * s, u[1] * s, 0]); for (const [z, m] of [[z0, DOWN], [z1, UP]] as [number, V3][]) face(p, [P(x0, h0, z), P(x1, h0, z), P(x1, h1, z), P(x0, h1, z)], m) }
      const w = l / n
      for (let i = 0; i < n; i++) {
        const x0 = w * i, x1 = x0 + w, banner = n === 4 && i === 0
        if (banner) { pan(steel, x0, x1, LV[0], LV[4], -0.12); continue }
        for (let k = 0; k < 4; k++) { pan(metal, x0, x1, LV[k], LV[k] + 1.3, -0.12); if (rnd() < 0.7 || !hi) pan(glass, x0, x1, LV[k] + 1.3, LV[k + 1], -0.12); else pan(lit, x0, x1, LV[k] + 1.3, LV[k + 1], -0.12)
          if (hi) bar(steel, x0 + w / 2 - 0.05, x0 + w / 2 + 0.05, LV[k] + 1.3, LV[k + 1], -0.12, -0.03) }
        if (hi) for (let k = 0; k < 4; k++) bar(steel, x0 + 0.2, x1 - 0.2, LV[k] + 1.25, LV[k] + 1.37, -0.12, -0.04)
      }
      for (let i = 0; i <= n; i++) { const c = w * i; bar(stone, Math.max(0, c - 0.22), Math.min(l, c + 0.22), LV[0], LV[4], -0.12, i === 0 || i === n ? 0.1 : 0.06) }
      // fascias, balustrade, set-back top storey under the wide eaves
      const le = n === 6 ? l + 0.14 : l; bar(stone, 0, le, LV[0] - 0.4, LV[0] + 0.25, -0.12, 0.14); bar(stone, 0, le, LV[4] - 0.35, LV[4] + 0.5, -0.12, 0.14); pan(metal, 0, l, LV[4] + 0.5, LV[4] + 1.4, 0.02); face(metal, [P(0, -0.1, LV[4] + 0.5), P(l, -0.1, LV[4] + 0.5), P(l, -0.1, LV[4] + 1.4), P(0, -0.1, LV[4] + 1.4)], [-o[0], -o[1], 0]); face(metal, [P(0, -0.1, LV[4] + 1.4), P(l, -0.1, LV[4] + 1.4), P(l, 0.02, LV[4] + 1.4), P(0, 0.02, LV[4] + 1.4)], UP)
      face(stone, [P(n === 4 ? -0.1 : 0, 0.1, LV[4] + 0.5), P(n === 6 ? l + 0.1 : l, 0.1, LV[4] + 0.5), [...cb, LV[4] + 0.5], [...ca, LV[4] + 0.5]], UP)
      side(steel, ca, cb, LV[4] + 0.5, 18.2); side(glass, ca, cb, 18.2, 19.9); side(steel, ca, cb, 19.9, 20.4)
      const x0 = n === 4 ? -0.3 : 0, x1 = n === 4 ? l : l + 0.3; face(stone, [P(x0, 0.3, 20.4), P(x1, 0.3, 20.4), [...cb, 20.4], [...ca, 20.4]], DOWN); face(stone, [P(x0, 0.3, 20.4), P(x1, 0.3, 20.4), P(x1, 0.3, 21), P(x0, 0.3, 21)], o); if (n === 4) face(stone, [P(l, 0.3, 20.4), [...cb, 20.4], [...cb, 21], P(l, 0.3, 21)], u)
      // ground floor: glass set back behind round columns
      const ga = P(0, -0.9, 0), gb = P(l, -0.9, 0), GC: P2 = [-4.24, -43.18], g0: P2 = n === 4 ? GC : [ga[0], ga[1]], g1: P2 = n === 6 ? GC : [gb[0], gb[1]]
      side(steel, g0, g1, LOW, 0.5); side(n === 6 ? lit : glass, g0, g1, 0.5, 3.6); side(steel, g0, g1, 3.6, 4); face(stone, [P(0, 0.14, 4), P(l, 0.14, 4), P(l, -0.9, 4), P(0, -0.9, 4)], DOWN)
      { const e = n === 4 ? l : 0, k: V3 = n === 4 ? [-u[0], -u[1], 0] : u; face(stone, [P(e, -0.95, LOW), P(e, 0.14, LOW), P(e, 0.14, 4.4), P(e, -0.95, 4.4)], k) }
      for (let i = 0; i <= n; i++) { const c = Math.min(l - 0.3, Math.max(0.3, w * i)), K = hi ? 6 : 4, r = 0.26; for (let k = 0; k < K; k++) { const f = (2 * Math.PI * k) / K, g = (2 * Math.PI * (k + 1)) / K, m = (f + g) / 2, v = (t: number, z: number): V3 => P(c + Math.cos(t) * r, -0.32 + Math.sin(t) * r, z); face(stone, [v(f, LOW), v(g, LOW), v(g, 4), v(f, 4)], [u[0] * Math.cos(m) + o[0] * Math.sin(m), u[1] * Math.cos(m) + o[1] * Math.sin(m), 0]) } }
    }
    const top4: V3[] = [[OX, OY - 0.3, 21], [OE[0] + 0.3, OE[1] - 0.3, 21], [ON[0] + 0.3, ON[1], 21], [OX, -27, 21]]
    face(steel, top4, UP); side(stone, [OX, OY - 0.3], [OE[0] + 0.3, OE[1] - 0.3], 20.4, 21); box(metal, -12.4, -8.6, -31.6, -28.4, 21, 23, 'wesnt'); box(steel, -22.6, -17.6, -30.8, -27.6, 21, 21.7, 'wesnt')
    side(stone, [OX, -43.25], [OX, OY], LOW, 20.4); side(stone, [OX, OY], [OX, OY - 0.14], LOW, 4.4); side(stone, [OX, OY], [OX, -43.25], 17.2, 20.4); side(stone, [OX, -43.25], [OX, OY - 0.3], 20.4, 21)
  }

  // everything but the wall feet stands LIFT over y = 0 (see the header)
  for (const p of [stone, steel, metal, wood, glass, lit]) for (let k = 1; k < p.pos.length; k += 3) p.pos[k] = Math.max(0, p.pos[k] + LIFT)
  return [
    { part: stone, material: finish('welt-stone', 0xd1c7b3, 0.9) },
    { part: steel, material: finish('welt-steel', 0x64696d, 0.6) },
    { part: metal, material: finish('welt-metal', 0xbfc1c0, 0.6) },
    { part: wood, material: finish('welt-timber', 0x94744c) },
    { part: glass, material: { name: 'glass', color: 0x7d908d, roughness: 0.25 } },
    { part: lit, material: { name: 'window', color: 0xa3b6a9, roughness: 0.25 } },
  ]
}

// DRAFT=1 skips the slow closing pass while the shape is being worked on
if (import.meta.main) for (const hi of [false, true]) {
  const parts = build(hi), maxT = hi ? 38000 : 6400, maxB = hi ? 1420000 : 238000
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' }
  const count = () => parts.reduce((s, p) => s + p.part.triangles, 0)
  const before = count()
  if (!process.env.DRAFT) closeUp(parts, roomFor(before, maxT, writeGlb('Weltstadthaus', parts, extras).length, maxB))
  const glb = writeGlb('Weltstadthaus', parts, extras)
  await Bun.write(new URL(`../models/${ID}${hi ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(hi ? 'detail' : 'low', before, '->', count(), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
