/**
 * Stadtmauer, Friedländer Tor to Neues Tor, Neubrandenburg: procedural, CC0-1.0.
 * bun generators/neubrandenburg-stadtmauer-ost.ts
 *
 * The eastern stretch of Neubrandenburg's medieval town wall (begun about
 * 1300): fieldstone under courses of brick, six Wiekhäuser set into it, and
 * one roofless Wieke. This file also holds the kit (Kit, Section, House,
 * build, save) that the other three wall sections import.
 *
 * Frame: x east, y north, z up, metres, about the middle of the section's
 * bounding box (13.265466, 53.557553), bearing 0. The tables are in metres
 * east and north of 53.5570, 13.2605 (111195 m a degree, as MapLibre draws
 * it), and `origin` is the anchor in them.
 *
 * Ground: y = 0 is the lowest map terrain under the footprint (Mapterhorn
 * z15, 17.385 m a.s.l.). The third number of every wall vertex is the terrain
 * there, baked from tools/terrain.ts. Every wall and bastion runs plain down
 * to 0, so the model counts as flat and the map sets it 0.3 m down (SINK);
 * wall tops, doors and steps follow the terrain plus their height.
 *
 * Sources:
 * - OpenStreetMap (ODbL): walls way/39810154 265043337 265043336 265043335
 *   265043338 495243660 289229694 264897837; houses way/265043325 265043326
 *   265043323 265043322 495243662 289229683. The ways are centre lines; the
 *   official data put this stretch 1 to 3 m further east, but it stays on
 *   OSM so that it meets the gates and the map's streets.
 * - © GeoBasis-DE/M-V: DOM1 surface model, DGM bare earth and the 20 cm
 *   orthophoto (https://www.geodaten-mv.de/dienste/), read in December 2026;
 *   the flight year of the DOM1 wasn't recorded.
 * - Photos from Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>),
 *   each matched to its house:
 *   "Neubrandenburg, Wiekhaus-5.jpg", Dguendel, CC BY 3.0 (289229683: taken
 *   at 53.556425, 13.265775, with Turmstraße 28 behind);
 *   "Wiekhäuser (1).jpg", Thomas Kohler, CC BY-SA 2.0 (495243662, the
 *   Ratsherren-Café: placed at 53.557451, 13.265793);
 *   "Wiekhäuser.jpg", Thomas Kohler, CC BY-SA 2.0 (265043326, 265043323 and
 *   265043322 in a row, looking south: taken four minutes later, matched by
 *   the houses' spacing and the sun);
 *   "Bundesarchiv Bild 183-1989-0804-004, Neubrandenburg, Stadtmauer,
 *   Wiekhäuser.jpg", Ulrich Häßler, CC BY-SA 3.0 DE (265043323 and
 *   265043322 from the north; same two houses as in the photo above);
 *   "19 Neubrandenburg 013.jpg", Tilman2007, CC BY-SA 3.0 (the field side of
 *   495243662: likely, from its roof, its raised pier to the south and the
 *   spire's bearing);
 *   "NB-Wiekhaus-11-IV-2007-113.jpg", Botaurus, public domain (the typical
 *   field side: fieldstone below, timber above, a window in the middle);
 *   "NB-Neues-Tor-26-VIII-2007-46.jpg", Botaurus, public domain, and "Neues
 *   Tor Neubrandenburg.jpg", Jörg Fuhrmann, CC BY-SA 4.0 (the low wall
 *   beside the Neues Tor and the pedestrian arch through it, from both sides);
 *   "NB-Friedlaender-Tor-11-IV-2007-037.jpg", Botaurus, public domain (the
 *   open pointed gateway beside the Friedländer Tor).
 *
 * Measured: the plan (OSM); ridge heights (DOM1, 9 to 11.3 m over the lane;
 * 289229683 is under trees and scaled from its photo); ridge directions, all
 * along the wall, and roof widths of about 6 m (orthophoto, DOM1); wall height
 * (DOM1 tops in gaps between trees reach 5.5 to 6.5 m over the lane from y 120
 * to 172 and 3.5 to 4.7 m elsewhere; its 1 m cells read a thin wall low, so the
 * heights here, 4 to 5.8 m, are fitted to them and the photos by eye), with
 * 3.3 to 3.6 m beside 289229683 from its photo; 3.1 m over the lane, 3.5 m
 * with the coping, in the last 25 m before the Neues Tor (2007 photo against
 * the gate's plinth and passage; the DOM1 reads 2.5 to 3.6 m there).
 * Estimated from photos: jetties, storeys, eaves, timber patterns, windows,
 * doors, piers, 0.85 m of brick courses, the wall's 1.2 m thickness.
 * Typical, not photographed: all of 265043325; the field sides of 265043326,
 * 265043323, 265043322 and 289229683 and the gables that face away from the
 * cameras; the height (3.4 m) of the roofless Wieke at y -15 to -22.
 *
 * The 53 m between the two runs is a real opening (the orthophoto shows
 * Turmstraße and its houses in it). Both ends are plain; no photo shows them.
 * The arched gateway beside the Neues Tor is open right through in both
 * models; its width (2 m) and height (2.55 m) are scaled from the 2007 photo.
 * Its south jamb ends 0.1 m inside the short wall stub of the gate's model.
 * The one beside the Friedländer Tor's stair tower (1.8 m wide, 2.8 m high,
 * also open) is scaled from its photo by the wall there, 4 m high in the DOM1.
 *
 * Detail model: the fieldstones as packed, flat cushions in the wall's own
 * colour, about twice their real size, on every wall and bastion face; the
 * coping's lip, glazing bars, every rail and brace, laps in the tile. Left
 * out: street lamps on the wall, gutters, signs, flower boxes, the café's
 * terrace. No loophole or field-side opening shows in any photo of this
 * stretch, so none is drawn.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, type XY } from './sf-de-young'

export type { XY }
export type Mat = 'stone' | 'brick' | 'plaster' | 'timber' | 'oak' | 'window'
export const MATERIALS: Record<Mat, MaterialSpec> = {
  stone: finish('neubrandenburg-fieldstone', 0xa79d90),
  // Brick and roof tile are the same red here, so they share one material.
  brick: finish('neubrandenburg-brick', 0xa96f5a),
  plaster: finish('neubrandenburg-plaster', 0xeee6d8),
  timber: finish('neubrandenburg-timber', 0x5e4a40),
  oak: finish('neubrandenburg-oak', 0x86705a),
  window: PALETTE.window,
}
/** The map sets a flat model 0.3 m under the lowest ground, so a level read off the terrain is drawn 0.3 m higher. */
const SINK = 0.3

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** Places a point of a wall face: s along it, z up, d proud of it. */
export type Face = { at: (s: number, z: number, d: number) => V3; s: V3; n: V3 }

export class Kit {
  P: Record<Mat, Part> = { stone: new Part(), brick: new Part(), plaster: new Part(), timber: new Part(), oak: new Part(), window: new Part() }
  /** `lean`: for a long section, timbers and panes in the low model are their fronts alone; nothing shows behind them. */
  constructor(public detail: boolean, public stone: Stone = [0.9, 0.66, 6], public lean = false) {}
  get flat() { return this.lean && !this.detail }
  /** The front of a board alone, s0 to s1 and z0 to z1, d proud. */
  front(m: Mat, f: Face, s0: number, s1: number, z0: number, z1: number, d: number) { this.quad(m, f.at(s0, z0, d), f.at(s1, z0, d), f.at(s1, z1, d), f.at(s0, z1, d), f.n) }
  get triangles() { return Object.values(this.P).reduce((n: number, p: Part) => n + p.triangles, 0) }
  parts() {
    return (Object.keys(this.P) as Mat[]).filter((m: Mat) => this.P[m].triangles).map((m: Mat) => ({ part: this.P[m], material: MATERIALS[m] }))
  }
  /** A triangle wound to face n. */
  tri(m: Mat, a: V3, b: V3, c: V3, n: V3) {
    const g = cross(sub(b, a), sub(c, a))
    if (Math.hypot(...g) < 1e-6) return
    if (dot(g, n) < 0) this.P[m].tri(a, c, b)
    else this.P[m].tri(a, b, c)
  }
  quad(m: Mat, a: V3, b: V3, c: V3, d: V3, n: V3) { this.tri(m, a, b, c, n); this.tri(m, a, c, d, n) }
  /** A board on a face: a convex outline (s, z) standing from d0 to d1, its front and its edges. */
  board(m: Mat, f: Face, o: XY[], d1: number, d0 = 0, skip: number[] = []) {
    const F = o.map(([s, z]: XY) => f.at(s, z, d1)), B = o.map(([s, z]: XY) => f.at(s, z, d0))
    for (let i = 1; i + 1 < o.length; i++) this.tri(m, F[0], F[i], F[i + 1], f.n)
    const c: XY = [o.reduce((t: number, p: XY) => t + p[0], 0) / o.length, o.reduce((t: number, p: XY) => t + p[1], 0) / o.length]
    for (let i = 0; i < o.length; i++) {
      if (skip.includes(i)) continue
      const j = (i + 1) % o.length
      let ns = o[j][1] - o[i][1], nz = o[i][0] - o[j][0]
      if (ns * ((o[i][0] + o[j][0]) / 2 - c[0]) + nz * ((o[i][1] + o[j][1]) / 2 - c[1]) < 0) { ns = -ns; nz = -nz }
      this.quad(m, F[i], F[j], B[j], B[i], [f.s[0] * ns, f.s[1] * ns, nz])
    }
  }
  rect(m: Mat, f: Face, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0) {
    this.board(m, f, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], d1, d0)
  }
  /** A timber from a to b on a face, w wide; `butt` leaves out its two ends where they run into other timbers. */
  beam(f: Face, a: XY, b: XY, w: number, d1 = 0.07, butt = false) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / L) * w / 2, y = ((b[0] - a[0]) / L) * w / 2
    if (this.flat) { this.quad('timber', f.at(a[0] - x, a[1] - y, d1), f.at(b[0] - x, b[1] - y, d1), f.at(b[0] + x, b[1] + y, d1), f.at(a[0] + x, a[1] + y, d1), f.n); return }
    this.board('timber', f, [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]], d1, 0, butt ? [1, 3] : [])
  }
  /** A sill hanging a little below a jetty's floor, closed at the back too. */
  sill(f: Face, s0: number, s1: number, z: number, w: number) {
    if (this.flat) {
      this.front('timber', f, s0, s1, z - w / 2, z + w / 2, 0.07)
      this.quad('timber', f.at(s0, z - w / 2, -0.1), f.at(s1, z - w / 2, -0.1), f.at(s1, z - w / 2, 0.07), f.at(s0, z - w / 2, 0.07), [0, 0, -1])
      return
    }
    this.rect('timber', f, s0, s1, z - w / 2, z + w / 2, 0.07, -0.1)
    const [a, b, c, d] = [[s0, z - w / 2], [s1, z - w / 2], [s1, z + w / 2], [s0, z + w / 2]].map(([s, q]: number[]) => f.at(s, q, -0.1))
    this.quad('timber', a, b, c, d, [-f.n[0], -f.n[1], -f.n[2]])
  }
  /** A window: a timber frame, the pane, and in the detail model a cross of glazing bars. `lights` panes side by side. `edge`: at a corner, where it can be seen from behind, it keeps its edges in a lean section too. */
  window(f: Face, s: number, z0: number, w: number, h: number, lights = 1, edge = false) {
    if (this.flat && !edge) this.front('timber', f, s - w / 2 - 0.14, s + w / 2 + 0.14, z0 - 0.14, z0 + h + 0.14, 0.12)
    else this.rect('timber', f, s - w / 2 - 0.14, s + w / 2 + 0.14, z0 - 0.14, z0 + h + 0.14, 0.12)
    if (this.lean && !edge) this.front('window', f, s - w / 2, s + w / 2, z0, z0 + h, 0.18)
    else this.rect('window', f, s - w / 2, s + w / 2, z0, z0 + h, 0.18, 0.06)
    // The pane's underside, for someone standing below it.
    if (this.lean && !edge) this.quad('timber', f.at(s - w / 2, z0, 0.1), f.at(s + w / 2, z0, 0.1), f.at(s + w / 2, z0, 0.18), f.at(s - w / 2, z0, 0.18), [0, 0, -1])
    if (this.flat) for (let i = 1; i < lights; i++) this.front('timber', f, s - w / 2 + (w * i) / lights - 0.07, s - w / 2 + (w * i) / lights + 0.07, z0, z0 + h, 0.25)
    if (!this.detail) return
    const b = 0.035
    for (let i = 1; i < lights; i++) this.rect('timber', f, s - w / 2 + (w * i) / lights - 0.06, s - w / 2 + (w * i) / lights + 0.06, z0, z0 + h, 0.25, 0.1)
    for (let i = 0; i < lights; i++) {
      const c = s - w / 2 + (w * (i + 0.5)) / lights
      this.rect('timber', f, c - b, c + b, z0, z0 + h, 0.24, 0.1)
    }
    this.rect('timber', f, s - w / 2, s + w / 2, z0 + h * 0.55 - b, z0 + h * 0.55 + b, 0.24, 0.1)
  }
}

// ---------------------------------------------------------------- the wall

/** A wall vertex: x, y (metres east/north of the OSM frame), terrain there (m a.s.l.), wall height over it to the coping's underside, half thickness at the top, and the terrain at the wall's inner and outer foot where it differs. */
export type Node = [x: number, y: number, ground: number, h: number, half?: number, inside?: number, outside?: number]
export type Section = { origin: XY; datum: number; runs: Node[][]; houses: House[]; extras?: (k: Kit, s: Section) => void; band?: number; stone?: Stone
  /** Spend less on every timber and window (see Kit). */
  lean?: boolean
  /** Stretches left without drawn stones: run, segment, and 1 for the field side or -1 for the lane. */
  bare?: (run: number, segment: number, sign: number) => boolean }

export const level = (s: Section, g: number) => g - s.datum + SINK

/** Offsets to the left of travel (the field side) at each vertex, mitred. */
function mitres(p: XY[]): XY[] {
  return p.map((_: XY, i: number) => {
    const d = (a: XY, b: XY): XY => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L] }
    const n0 = i ? d(p[i - 1], p[i]) : d(p[0], p[1]), n1 = i + 1 < p.length ? d(p[i], p[i + 1]) : n0
    const m: XY = [n0[0] + n1[0], n0[1] + n1[1]], k = 2 / (m[0] ** 2 + m[1] ** 2)
    return [m[0] * k, m[1] * k]
  })
}

/** Courses of brick on top of the fieldstone, under the coping, unless the section gives its own `band`. */
const BRICK = 0.85
/** Width and height of a drawn stone, and its corners: six, or five for a mix in which some stones lack one. */
export type Stone = [w: number, h: number, sides: 5 | 6]
const BATTER = 0.12

/** One run of wall: fieldstone from y = 0, brick courses, and a saddle coping. Town side to the right of travel. */
function ribbon(k: Kit, s: Section, nodes: Node[]) {
  // The low model drops the vertices the wall runs nearly straight through.
  const run = k.detail ? nodes : nodes.reduce((out: Node[], n: Node, i: number) => {
    const a = out[out.length - 1], b = nodes[i + 1]
    if (a && b) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), q = ((n[0] - a[0]) * (b[0] - a[0]) + (n[1] - a[1]) * (b[1] - a[1])) / L / L
      const off = Math.abs((n[0] - a[0]) * (b[1] - a[1]) - (n[1] - a[1]) * (b[0] - a[0])) / L
      const z = (m: Node) => m[2] + m[3]
      if (L < 40 && off < 0.2 && Math.abs(z(a) + (z(b) - z(a)) * q - z(n)) < 0.25 && (a[4] ?? 0) === (n[4] ?? 0) && (n[4] ?? 0) === (b[4] ?? 0)) return out
    }
    return [...out, n]
  }, [])
  const P = run.map((n: Node) => [n[0] - s.origin[0], n[1] - s.origin[1]] as XY), M = mitres(P)
  const prof = (i: number): { m: Mat; p: XY }[] => {
    const t = run[i][4] ?? 0.6, top = level(s, run[i][2]) + run[i][3], zb = top - (s.band ?? BRICK)
    const o = 0.1
    // The low model leaves out the coping's lip.
    if (!k.detail) return [
      { m: 'stone', p: [-t - BATTER, 0] }, { m: 'brick', p: [-t, zb] }, { m: 'brick', p: [-t, top + 0.08] }, { m: 'brick', p: [0, top + 0.36] }, { m: 'brick', p: [t, top + 0.08] }, { m: 'stone', p: [t, zb] }, { m: 'stone', p: [t + BATTER, 0] },
    ]
    return [
      { m: 'stone', p: [-t - BATTER, 0] }, { m: 'brick', p: [-t, zb] }, { m: 'brick', p: [-t, top] }, { m: 'brick', p: [-t - o, top] }, { m: 'brick', p: [-t - o, top + 0.1] },
      { m: 'brick', p: [0, top + 0.36] }, { m: 'brick', p: [t + o, top + 0.1] }, { m: 'brick', p: [t + o, top] }, { m: 'brick', p: [t, top] }, { m: 'stone', p: [t, zb] }, { m: 'stone', p: [t + BATTER, 0] },
    ]
  }
  const at = (i: number, [v, z]: XY): V3 => [P[i][0] + M[i][0] * v, P[i][1] + M[i][1] * v, z]
  for (let i = 0; i + 1 < run.length; i++) {
    const A = prof(i), B = prof(i + 1)
    const e: XY = [P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]], L = Math.hypot(...e), n: XY = [-e[1] / L, e[0] / L]
    for (let q = 0; q + 1 < A.length; q++) {
      const dv = A[q + 1].p[0] - A[q].p[0], dz = A[q + 1].p[1] - A[q].p[1]
      this_quad(k, A[q].m, at(i, A[q].p), at(i + 1, B[q].p), at(i + 1, B[q + 1].p), at(i, A[q + 1].p), [-dz * n[0], -dz * n[1], dv])
    }
  }
  for (const [i, j] of [[0, 1], [run.length - 1, run.length - 2]]) {
    const n: V3 = [P[i][0] - P[j][0], P[i][1] - P[j][1], 0], a = prof(i).map((q: { p: XY }) => at(i, q.p))
    const z = a.length
    k.quad('stone', a[0], a[1], a[z - 2], a[z - 1], n)
    k.quad('brick', a[1], a[2], a[z - 3], a[z - 2], n)
    if (!k.detail) { k.tri('brick', a[2], a[3], a[4], n); continue }
    k.quad('brick', a[3], a[4], a[6], a[7], n)
    k.tri('brick', a[4], a[5], a[6], n)
  }
}
const this_quad = (k: Kit, m: Mat, a: V3, b: V3, c: V3, d: V3, n: V3) => k.quad(m, a, b, c, d, n)

/**
 * A gateway through the wall between two runs that end at a and b: a pointed
 * arch springing at `zs` over the ground, fieldstone over it, the coping
 * carried across, and a brick ring on both faces. With `gate` it is closed by
 * boards of that height, set back from the lane.
 */
export function portal(k: Kit, s: Section, a: Node, b: Node, zs: number, apex: number, gate = 0) {
  const A: XY = [a[0] - s.origin[0], a[1] - s.origin[1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [-e[1], e[0]]
  const t = a[4] ?? 0.6, base = level(s, (a[2] + b[2]) / 2), top = (u: number) => (level(s, a[2]) + a[3]) * (1 - u / L) + (level(s, b[2]) + b[3]) * (u / L)
  const at = (u: number, v: number, z: number): V3 => [A[0] + e[0] * u + n[0] * v, A[1] + e[1] * u + n[1] * v, z]
  if (gate) for (const m of [-1, 1]) k.quad('oak', at(0, -0.15 + m * 0.04, 0), at(L, -0.15 + m * 0.04, 0), at(L, -0.15 + m * 0.04, base + gate), at(0, -0.15 + m * 0.04, base + gate), [n[0] * m, n[1] * m, 0])
  if (gate) k.quad('oak', at(0, -0.19, base + gate), at(L, -0.19, base + gate), at(L, -0.11, base + gate), at(0, -0.11, base + gate), [0, 0, 1])
  const N = k.detail ? 12 : 4, rise = apex - zs, r = (rise * rise + (L * L) / 4) / L
  const arc = Array.from({ length: N + 1 }, (_: unknown, i: number): XY => { const u = (L * i) / N, x = Math.min(u, L - u); return [u, base + zs + Math.sqrt(Math.max(0, r * r - (r - x) ** 2))] })
  for (let i = 0; i < N; i++) {
    const [p, q] = [arc[i], arc[i + 1]]
    for (const g of [-1, 1]) k.quad('stone', at(p[0], g * t, p[1]), at(q[0], g * t, q[1]), at(q[0], g * t, top(q[0])), at(p[0], g * t, top(p[0])), [n[0] * g, n[1] * g, 0])
    k.quad('brick', at(p[0], -t - 0.1, p[1]), at(q[0], -t - 0.1, q[1]), at(q[0], t + 0.1, q[1]), at(p[0], t + 0.1, p[1]), [0, 0, -1])
  }
  for (const g of [-1, 1]) {
    const f: Face = { at: (u: number, z: number, d: number) => at(u, g * (t + d), z), s: [e[0], e[1], 0], n: [n[0] * g, n[1] * g, 0] }
    for (let i = 0; i < N; i++) {
      // The ring's outer edge, the two sides meeting over the crown.
      const out = ([u, z]: XY): XY => { if (Math.abs(u - L / 2) < 1e-6) return [u, base + zs + Math.sqrt((r + 0.3) ** 2 - (r - L / 2) ** 2)]; const c = u < L / 2 ? r : L - r, d = Math.hypot(u - c, z - base - zs); return [u + ((u - c) / d) * 0.3, z + ((z - base - zs) / d) * 0.3] }
      k.board('brick', f, [arc[i], arc[i + 1], out(arc[i + 1]), out(arc[i])], 0.12, 0, [0, 1, 3])
    }
    const o = k.detail ? 0.1 : 0, d = k.detail ? 0.1 : 0.08
    k.quad('brick', at(0, g * (t + o), top(0) + d), at(L, g * (t + o), top(L) + d), at(L, 0, top(L) + 0.36), at(0, 0, top(0) + 0.36), [n[0] * g, n[1] * g, 1])
    k.quad('brick', at(0, g * (t + o), top(0)), at(L, g * (t + o), top(L)), at(L, g * (t + o), top(L) + d), at(0, g * (t + o), top(0) + d), [n[0] * g, n[1] * g, 0])
    if (o) k.quad('brick', at(0, g * t, top(0)), at(L, g * t, top(L)), at(L, g * (t + o), top(L)), at(0, g * (t + o), top(0)), [0, 0, -1])
  }
}

/** A small seeded generator, so the stones are the same at every build. */
export function random(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Detail only: the fieldstones, packed over the whole face as a bond of
 * irregular cushions in the stone's own colour, shaded smoothly, so the wall
 * reads by its relief alone. A stone is a fan of five or six triangles and
 * about twice the size of a real one. `free(s)` says where they may sit.
 */
export function boulders(k: Kit, f: Face, s0: number, s1: number, z0: number, z1: (s: number) => number, seed: number, free: (s: number, z: number) => boolean = () => true) {
  if (!k.detail) return
  const STONE = k.stone, mixed = STONE[2] === 5
  const n = Math.max(1, Math.round((s1 - s0) / STONE[0])), half = (s1 - s0) / n / 2, dz = STONE[1], rise = STONE[1] / 6.6
  const any = (a: number, b: number, c: number) => random(seed * 7919 + a * 613 + b * 31 + c)()
  // Corners shared by neighbouring stones: i counts half stones, odd rows are shifted by one.
  const corner = (row: number, i: number): XY => [
    Math.min(s1, Math.max(s0, s0 + i * half + (any(row, i, 1) - 0.5) * half * 0.75)),
    row * dz + ((i + row) % 2 ? -rise : rise) + (any(row, i, 2) - 0.5) * dz * 0.42,
  ]
  for (let row = Math.floor(z0 / dz); row < 16; row++) for (let i = row % 2 ? -1 : 0; i < 2 * n; i += 2) {
    const skip = mixed ? Math.floor(any(row, i, 5) * 14) : 9
    const o = [[row, i], [row, i + 1], [row, i + 2], [row + 1, i + 2], [row + 1, i + 1], [row + 1, i]].filter((_: number[], c: number) => c !== skip).map(([a, b]: number[]) => corner(a, b))
      .map(([s, z]: XY) => [s, Math.min(Math.max(z, z0), z1(s) - 0.03)] as XY)
    const cs = o.reduce((q: number, p: XY) => q + p[0], 0) / o.length, cz = o.reduce((q: number, p: XY) => q + p[1], 0) / o.length
    const w = Math.max(...o.map((p: XY) => p[0])) - Math.min(...o.map((p: XY) => p[0])), h = Math.max(...o.map((p: XY) => p[1])) - Math.min(...o.map((p: XY) => p[1]))
    if (w < 0.25 || h < 0.22 || !free(cs, cz)) continue
    const q = 0.84 + any(row, i, 3) * 0.1, tilt = 0.75
    const O: V3[] = o.map(([s, z]: XY) => f.at(cs + (s - cs) * q, cz + (z - cz) * q, -0.01))
    const M: V3[] = o.map(([s, z]: XY) => {
      const l = Math.hypot(s - cs, z - cz) || 1, c = ((s - cs) / l) * tilt, d = ((z - cz) / l) * tilt
      return [f.n[0] + f.s[0] * c, f.n[1] + f.s[1] * c, f.n[2] + d].map((v: number, _: number, w3: number[]) => v / Math.hypot(...w3)) as V3
    })
    const top = f.at(cs, cz, 0.07 + any(row, i, 4) * 0.04)
    for (let a = 0; a < o.length; a++) { const b = (a + 1) % o.length; k.P.stone.tri(O[a], O[b], top, undefined, undefined, undefined, [M[a], M[b], f.n]) }
  }
}
// --------------------------------------------------------------- the houses

/**
 * A Wiekhaus: a fieldstone bastion on the field side, a timber-framed house on
 * it whose upper storey jetties over the lane on brackets, and a tiled saddle
 * roof with its ridge along the wall. All heights over the lane.
 */
export type House = {
  way: number
  /** Middle of the house on the wall's centre line, and the direction of the wall there (field side to the left). */
  c: XY; dir: XY; ground: number
  /** Length along the wall; the jetty's front (negative) and the field front, from the wall's centre line. */
  L: number; vi: number; vo: number
  /** Underside of the jetty, top of the field-side stone base, eaves, ridge. */
  jetty: number; base: number; eave: number; ridge: number
  /** Where the two eaves differ: the lane's, and the ridge's place across the house. */
  eaveLane?: number; ridgeAt?: number
  /** How far the ground falls from the lane to the field front. */
  fall?: number
  /** Loopholes in the bastion's field face, framed in brick: along u, foot over the lane, how many side by side. */
  slits?: [u: number, z: number, n: number][]
  /** Length at the `north` end where the field-side masonry runs up to the upper storey. */
  notch?: number
  /** A gable in plain brick from `from` outwards. */
  mason?: { side: 'north' | 'south'; from: number }
  /** Only part of the length jetties at `jetty`; above `upper` all of it does. */
  bay?: { u0: number; u1: number; upper: number }
  /** Heights of the rails, and of the one that closes the gable triangle's foot. */
  rails: number[]
  /** Lane front: posts along u (-L/2 to L/2), braces [u0, z0, u1, z1], windows [u, z0, w, h, lights]. */
  lane: Side
  field: Side
  /** Gables: s runs from the lane front (vi) to the field front (vo). `north` is the end the wall arrives at, `south` the one it leaves by, whichever way the wall runs. */
  south: Side
  north: Side
  /** The timbered ground floor on the lane: its extent, its door and its windows. */
  shop: { u0: number; u1: number; door: number; windows: [u: number, z0: number, w: number, h: number][]; brick?: boolean }
  /** Stone piers where the wall meets the house, with tiled saddle tops: side, length along the wall, height. A slim one stands on the wall's lane side only and leans into it. */
  piers?: { side: 'north' | 'south'; len: number; h: number; brick?: number; slim?: boolean }[]
  /** A brick-framed arched door in the wall beside the house: distance from the gable. */
  arch?: { side: 'north' | 'south'; off: number }
}
export type Side = { posts: number[]; braces?: [number, number, number, number][]; windows?: [number, number, number, number, number?][] }

const FRONT = -0.74 // the house's masonry on the lane, just proud of the wall's foot

export function house(k: Kit, s: Section, h: House, idx: number) {
  const hyp = Math.hypot(...h.dir), e: XY = [h.dir[0] / hyp, h.dir[1] / hyp], o: XY = [-e[1], e[0]]
  const c: XY = [h.c[0] - s.origin[0], h.c[1] - s.origin[1]], g = level(s, h.ground)
  const at = (u: number, v: number, z: number): V3 => [c[0] + e[0] * u + o[0] * v, c[1] + e[1] * u + o[1] * v, z <= -50 ? 0 : g + z]
  const E: V3 = [e[0], e[1], 0], O: V3 = [o[0], o[1], 0], nE: V3 = [-e[0], -e[1], 0], nO: V3 = [-o[0], -o[1], 0]
  const H = h.L / 2, mid = h.ridgeAt ?? (h.vi + h.vo) / 2, eaveL = h.eaveLane ?? h.eave
  const pitch = (h.ridge - h.eave) / (h.vo - mid), pitchL = (h.ridge - eaveL) / (mid - h.vi)
  const under = (v: number) => h.ridge - (v > mid ? (v - mid) * pitch : (mid - v) * pitchL), low = g + 0.05 - (h.fall ?? 0)
  // A lean section is hundreds of metres long and its file rounds to about a centimetre, so its timbers stand out further.
  const K = k.lean ? 1.35 : 1, lap = 0.07 * K, foot0 = k.lean ? 0.17 : 0.14
  const faces = {
    lane: { at: (u: number, z: number, d: number) => at(u, h.vi - d * K, z), s: E, n: nO } as Face,
    field: { at: (u: number, z: number, d: number) => at(u, h.vo + d * K, z), s: E, n: O } as Face,
    south: { at: (v: number, z: number, d: number) => at(H + d * K, v, z), s: O, n: E } as Face,
    north: { at: (v: number, z: number, d: number) => at(-H - d * K, v, z), s: O, n: nE } as Face,
    shop: { at: (u: number, z: number, d: number) => at(u, FRONT - d * K, z), s: E, n: nO } as Face,
    base: { at: (u: number, z: number, d: number) => at(u, h.vo + foot0 + d, z - g), s: E, n: O } as Face,
    baseS: { at: (v: number, z: number, d: number) => at(H + foot0 + d, v, z - g), s: O, n: E } as Face,
    baseN: { at: (v: number, z: number, d: number) => at(-H - foot0 - d, v, z - g), s: O, n: nE } as Face,
  }
  const box = (m: Mat, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, top = true, bottom = false) => {
    k.quad(m, at(u0, v0, z0), at(u1, v0, z0), at(u1, v0, z1), at(u0, v0, z1), nO)
    k.quad(m, at(u0, v1, z0), at(u1, v1, z0), at(u1, v1, z1), at(u0, v1, z1), O)
    k.quad(m, at(u0, v0, z0), at(u0, v1, z0), at(u0, v1, z1), at(u0, v0, z1), nE)
    k.quad(m, at(u1, v0, z0), at(u1, v1, z0), at(u1, v1, z1), at(u1, v0, z1), E)
    if (top) k.quad(m, at(u0, v0, z1), at(u1, v0, z1), at(u1, v1, z1), at(u0, v1, z1), [0, 0, 1])
    if (bottom) k.quad(m, at(u0, v0, z0), at(u1, v0, z0), at(u1, v1, z0), at(u0, v1, z0), [0, 0, -1])
  }
  /** A prism along the house: outline (v, z) counter-clockwise, from u0 to u1. */
  const extrude = (m: Mat, poly: XY[], u0: number, u1: number, cap: Mat = m) => {
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], dv = b[0] - a[0], dz = b[1] - a[1]
      k.quad(m, at(u0, ...a), at(u1, ...a), at(u1, ...b), at(u0, ...b), [O[0] * dz, O[1] * dz, -dv])
    }
    for (const [i, j, l] of earcut(poly)) {
      k.tri(cap, at(u0, ...poly[i]), at(u0, ...poly[j]), at(u0, ...poly[l]), nE)
      k.tri(cap, at(u1, ...poly[i]), at(u1, ...poly[j]), at(u1, ...poly[l]), E)
    }
  }
  const zk = h.bay?.upper ?? h.jetty

  // Masonry: the bastion down to y = 0, and the wall carried up under the jetty.
  box('stone', -H - foot0, H + foot0, FRONT, h.vo + foot0, -99, h.base)
  if (zk > h.base) box('stone', -H - foot0, H + foot0, FRONT, 0.8, h.base - 0.1, zk)
  boulders(k, faces.base, -H - 0.1, H + 0.1, low, () => g + h.base, 31 * idx + 7, (u: number, z: number) => !(h.slits ?? []).some(([p, q, n]: number[]) => Math.abs(u - p) < 0.65 + n * 0.22 && z - g > q - 0.5 && z - g < q + 1.2))
  boulders(k, faces.baseS, 0.75, h.vo + 0.1, low, () => g + h.base, 31 * idx + 8)
  boulders(k, faces.baseN, 0.75, h.vo + 0.1, low, () => g + h.base, 31 * idx + 9)

  // The wall's own face on the lane, on both sides of the timbered ground floor.
  const front: Face = { at: (u: number, z: number, d: number) => at(u, FRONT - d, z - g), s: E, n: nO }
  for (const [a, b, q] of [[-H - 0.1, h.shop.u0, 10], [h.shop.u1, H + 0.1, 11]]) if (b - a > 0.5) boulders(k, front, a, b, g + 0.05, (u: number) => g + (h.bay && (u > h.bay.u1 + 0.1 || u < h.bay.u0) ? zk : h.jetty) - 0.05, 31 * idx + q)

  // The timber-framed body and the roof.
  extrude('plaster', [[h.vi, zk], [zk > h.base ? FRONT + 0.3 : FRONT, zk], [zk > h.base ? FRONT + 0.3 : FRONT, h.base - 0.1], [h.vo, h.base - 0.1], [h.vo, h.eave], [mid, h.ridge], [h.vi, eaveL]], -H, H)
  if (h.bay) box('plaster', h.bay.u0, h.bay.u1, h.vi, FRONT + 0.1, h.jetty, zk + 0.05, false, true)
  const t = 0.24, ov = 0.28, ve = 0.26
  // In the detail model the slopes step down in broad laps of tile.
  const slope = (q: number, half: number): XY[] => {
    const laps = k.detail ? (k.lean ? 6 : 9) : 0, out: XY[] = [[half, h.ridge - half * q + t]]
    for (let i = 1; i < laps; i++) { const x = half * (1 - i / laps), z = h.ridge + t - x * q; out.push([x, z + 0.07], [x, z]) }
    return out
  }
  const R = h.vo + ov - mid, Q = mid - h.vi + ov
  extrude('brick', [[h.vi - ov, h.ridge - Q * pitchL - 0.02], [mid, h.ridge - 0.02], [h.vo + ov, h.ridge - R * pitch - 0.02], ...slope(pitch, R).map(([x, z]: XY) => [mid + x, z] as XY), [mid, h.ridge + t + 0.06], ...slope(pitchL, Q).map(([x, z]: XY) => [mid - x, z] as XY).reverse()], -H - ve, H + ve, 'timber')
  if (k.detail) {
    const z = h.ridge + t
    extrude('brick', [[mid - 0.2, z - 0.16], [mid + 0.2, z - 0.16], [mid + 0.12, z + 0.16], [mid - 0.12, z + 0.16]], -H - ve - 0.06, H + ve + 0.06)
  }

  // Frames. The low model draws the same members, a little bolder.
  const w = k.detail ? 0.2 : 0.26
  const frame = (f: Face, side: Side, s0: number, s1: number, z0: (p: number) => number, z1: (p: number) => number, rails: number[], gable: boolean) => {
    for (const p of side.posts) {
      const c = w / 2 - (k.flat ? lap : 0), x = Math.min(Math.max(p, s0 + c), s1 - c)
      k.beam(f, [x, z0(x) + 0.05], [x, z1(x) - (gable ? 0 : 0.05)], w, 0.07, true)
    }
    for (const z of rails) {
      let a = s0, b = s1
      if (gable && z > h.eave) b = mid + (h.ridge - z) / pitch
      if (gable && z > eaveL) a = mid - (h.ridge - z) / pitchL
      while (z < z0(a + 0.01) && a < b) a += 0.02
      if (gable && b - a > 0.6) k.beam(f, [a, z], [b, z], w)
      // Round the corner, over the edge of the gable's own timbers.
      else if (!gable) k.beam(f, [a - lap, z], [b + lap, z], w)
    }
    for (const [a, b, q, r] of k.detail || k.lean || f !== faces.field ? side.braces ?? [] : []) k.beam(f, [a, b], [q, r], w * 0.85, 0.065, !k.detail || k.lean)
    for (const [p, z, ww, hh, n] of side.windows ?? []) k.window(f, p, z, ww, hh, n ?? 1, k.lean && (p - ww / 2 < s0 + 0.4 || p + ww / 2 > s1 - 0.4))
  }
  const sill = w / 2 - 0.06 // its foot a little under the jetty's floor
  const all = k.detail ? h.rails : h.rails.reduce((r: number[], z: number) => (r.length && z - r[r.length - 1] < 1 && z < h.eave ? r : [...r, z]), [])
  const laneRails = [...all.filter((z: number) => z < eaveL - 0.35), eaveL - 0.13]
  const bz = (u: number) => (h.bay && (u < h.bay.u0 || u > h.bay.u1) ? zk : h.jetty)
  if (h.bay) {
    frame(faces.lane, { ...h.lane, posts: h.lane.posts.filter((p: number) => p <= h.bay!.u1 && p >= h.bay!.u0) }, -H, H, bz, () => eaveL, [], false)
    k.sill(faces.lane, h.bay.u0 - 0.07, h.bay.u1, h.jetty + sill, w)
    k.sill(faces.lane, -H - lap, H + lap, zk + sill, w)
    for (const z of laneRails.filter((z: number) => z < zk - 0.1)) k.beam(faces.lane, [h.bay.u0, z], [h.bay.u1, z], w)
    for (const z of laneRails.filter((z: number) => z > zk + 0.3)) k.beam(faces.lane, [-H - lap, z], [H + lap, z], w)
    for (const p of [-H, H]) { const x = Math.sign(p) * (H - w / 2); k.beam(faces.lane, [x, zk], [x, eaveL], w) }
    for (const [q, n] of [[h.bay.u0, nE], [h.bay.u1, E]] as [number, V3][]) {
      const s = Math.sign(q)
      k.beam(faces.lane, [q - (s * w) / 2, h.jetty], [q - (s * w) / 2, zk], w)
      // The bay's side: part of the house's gable, or a return with its own narrow window.
      const flush = Math.abs(q) > H - 0.1, ret: Face = { at: (v: number, z: number, d: number) => at(q + s * d, v, z), s: O, n }
      k.beam(ret, [h.vi + w / 2, h.jetty], [h.vi + w / 2, zk], w)
      k.sill(ret, h.vi - 0.065 * K, FRONT + 0.03, h.jetty + sill, w)
      if (k.detail) k.beam(ret, [h.vi, h.jetty + 1.0], [FRONT + 0.05, h.jetty + 1.0], w * 0.8)
      if (!flush && s > 0) k.rect('window', ret, h.vi + w + 0.04, FRONT - 0.06, h.jetty + 1.18, zk - 0.12, 0.08)
    }
  } else {
    frame(faces.lane, h.lane, -H, H, bz, () => eaveL, laneRails, false)
    k.sill(faces.lane, -H - lap, H + lap, h.jetty + sill, w)
  }
  frame(faces.field, h.field, -H, H, () => h.base, () => h.eave, [h.base + sill, ...all.filter((z: number) => z > h.base + 0.5 && z < h.eave - 0.35), h.eave - 0.13], false)
  const foot = (v: number) => (v < (zk > h.base ? 0.81 : FRONT) ? zk : h.base)
  for (const [f, side] of [[faces.south, h.south], [faces.north, h.north]] as [Face, Side][]) {
    frame(f, side, h.vi, h.vo, foot, under, [...all.filter((z: number) => z > Math.min(zk, h.base) + 0.2), h.eave - 0.13], true)
    k.sill(f, h.vi - 0.065 * K, FRONT + 0.1, zk + sill, w)
    k.beam(f, [zk > h.base ? 0.81 : 0.5, h.base + sill], [h.vo, h.base + sill], w)
  }

  if (h.notch) {
    box('stone', -H - 0.14, -H + h.notch, 0.5, h.vo + 0.22, h.base - 0.1, zk)
    boulders(k, { at: (u: number, z: number, d: number) => at(u, h.vo + 0.22 + d, z - g), s: E, n: O }, -H - 0.1, -H + h.notch, g + h.base, () => g + zk, 31 * idx + 13)
  }
  if (h.mason) {
    const f = h.mason.side === 'south' ? faces.south : faces.north, a = h.mason.from
    k.board('brick', f, [[a, h.base], [h.vo + 0.14, h.base], [h.vo + 0.14, under(h.vo + 0.14)], ...(a < mid ? [[mid, h.ridge] as XY] : []), [a, under(a)]], 0.14)
  }
  for (const [u, z, n] of h.slits ?? []) {
    // The slots stand back between the bricks of their frame.
    const q = 0.1 + n * 0.22, f = faces.base, Z = g + z
    k.rect('timber', f, u - q, u + q, Z, Z + 0.75, 0.06)
    k.rect('brick', f, u - q - 0.25, u + q + 0.25, Z - 0.25, Z, 0.14)
    k.rect('brick', f, u - q - 0.25, u + q + 0.25, Z + 0.75, Z + 1.0, 0.14)
    for (let i = 0; i <= n; i++) {
      const a = i ? u - q + (2 * q * i) / n - 0.11 : u - q - 0.25, b = i < n ? u - q + (2 * q * i) / n + 0.11 : u + q + 0.25
      k.rect('brick', f, a, b, Z, Z + 0.75, 0.14)
    }
  }

  // Brackets under the jetty.
  const n = k.detail ? (k.lean ? 5 : 6) : 3, b0 = h.bay ? h.bay.u0 : -H, b1 = h.bay ? h.bay.u1 : H
  const bracket = (u: number, z: number) => {
    const q = k.detail ? 0.1 : 0.14, drop = 0.85, run = FRONT - h.vi, th = 0.24
    const a: XY = [FRONT + 0.04, z - drop], b: XY = [FRONT - run + 0.1, z + 0.02], c2: XY = [b[0] + th, z + 0.02], d: XY = [FRONT + 0.04, z - drop + th * (drop / run) * 0.75]
    const N: V3[] = [a, b, c2, d].map((p: XY) => at(u - q, ...p)), S: V3[] = [a, b, c2, d].map((p: XY) => at(u + q, ...p))
    k.quad('timber', N[0], N[1], N[2], N[3], nE)
    k.quad('timber', S[0], S[1], S[2], S[3], E)
    k.quad('timber', N[0], S[0], S[1], N[1], [nO[0], nO[1], -0.6])
    k.quad('timber', N[3], S[3], S[2], N[2], [O[0], O[1], 0.6])
  }
  for (let i = 0; i < n; i++) {
    // Beside the door, never in front of it.
    const u = b0 + 0.2 + ((b1 - b0 - 0.4) * i) / (n - 1), off = u - h.shop.door
    const q = Math.abs(off) < 0.62 ? h.shop.door + (off < 0 ? -0.62 : 0.62) : u
    if (q > b0 + 0.05 && q < b1 - 0.05) bracket(q, h.jetty)
  }
  if (h.bay && h.bay.u1 < H - 0.5) bracket(H - 0.2, zk)
  if (h.bay && h.bay.u0 > 0.5 - H) bracket(0.2 - H, zk)

  // The timbered ground floor on the lane, its door over two brick steps.
  const { u0, u1, door, windows } = h.shop, F = faces.shop, z0 = 0.48, z1 = h.jetty + 0.06
  k.rect('plaster', F, u0 + 0.07, u1 - 0.07, z0, z1 + (h.shop.brick ? -0.05 : 0.06), 0.06)
  const W = k.detail ? 0.17 : 0.22
  if (h.shop.brick) k.rect('brick', F, door - 0.8, door + 0.8, z0 - 0.2, z1 - 0.1, 0.12)
  for (const u of [u0 + W / 2, door - 0.55, door + 0.55, u1 - W / 2]) if (!h.shop.brick || Math.abs(u - door) > 0.9) k.beam(F, [u, z0 - 0.06], [u, z1], W, 0.12)
  const jamb = h.shop.brick ? 0.74 : 0.55
  for (const [a, b] of [[u0, door - jamb], [door + jamb, u1]]) if (b - a > 0.5) {
    if (k.detail) k.beam(F, [a, z0 + W / 2 - 0.06], [b, z0 + W / 2 - 0.06], W, 0.12)
    if (k.detail) k.beam(F, [a, z0 + 0.85], [b, z0 + 0.85], 0.14, 0.12)
  }
  if (k.flat) k.front('oak', F, door - 0.45, door + 0.45, z0 - 0.1, z0 + 1.8, 0.18)
  else k.rect('oak', F, door - 0.45, door + 0.45, z0 - 0.1, z0 + 1.8, 0.18)
  if (z1 - z0 > 2.05 && !h.shop.brick) k.beam(F, [door - 0.55, z0 + 1.92], [door + 0.55, z0 + 1.92], 0.14, 0.12)
  for (const [u, z, a, b] of windows) k.window(F, u, z, a, b)
  const step = (d: number, z: number, half: number) => box('brick', door - half, door + half, FRONT - d, FRONT + 0.05, -99, z)
  step(0.5, 0.4, 0.7)
  if (k.detail) step(0.85, 0.2, 0.95)

  for (const p of h.piers ?? []) {
    const a = p.side === 'south' ? H - 0.2 : -H - p.len, b = a + p.len + 0.2, zb = p.h - (p.brick ?? 0.7)
    const v0 = p.slim ? -0.94 : -0.86, v1 = p.slim ? -0.2 : 0.86, r = p.slim ? 0.07 : 0.12
    if (p.slim) extrude('stone', [[v0 - 0.2, -g], [v1, -g], [v1, zb], [v0, zb]], a, b)
    else box('stone', a, b, v0, v1, -99, zb, false)
    box('brick', a, b, v0, v1, zb, p.h, false)
    const side: Face = { at: (u: number, z: number, d: number) => at(u, v0 - (p.slim ? 0.2 * Math.max(0, 1 - z / (g + zb)) : 0) - d, z - g), s: E, n: nO }
    boulders(k, side, p.side === 'south' ? H + 0.14 : a, p.side === 'south' ? b : -H - 0.14, g + 0.05, () => g + zb, 31 * idx + 12)
    const top: XY[] = [[v0 - r, p.h], [v1 + r, p.h], [(v0 + v1) / 2, p.h + (p.slim ? 0.72 : 0.85)]]
    extrude('brick', top, a - (p.side === 'north' ? 0.06 : 0), b + (p.side === 'north' ? 0 : 0.06), 'stone')
  }
  if (h.arch) {
    const u = h.arch.side === 'south' ? H + h.arch.off : -H - h.arch.off, N = k.detail ? 10 : 6
    const arc = (r: number, zs: number, foot: number): XY[] => [[u - r, foot], [u + r, foot], ...Array.from({ length: N + 1 }, (_: unknown, i: number) => [u + r * Math.cos((Math.PI * i) / N), zs + r * Math.sin((Math.PI * i) / N)] as XY)]
    k.board('brick', F, arc(0.95, 1.7, -0.2), 0.06, -0.2)
    k.board('oak', F, arc(0.6, 1.7, 0.1), 0.12, 0)
  }
}

/** Builds a section: its walls, its houses, and what is its own. */
export function build(s: Section, detail: boolean): Kit {
  const k = new Kit(detail, s.stone, s.lean)
  s.runs.forEach((run: Node[], r: number) => {
    ribbon(k, s, run)
    for (let i = 0; i + 1 < run.length; i++) {
      const a = run[i], b = run[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 2) continue
      const e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [-e[1], e[0]], t = Math.min(a[4] ?? 0.6, b[4] ?? 0.6)
      const top = (u: number) => { const q = u / L; return (level(s, a[2]) + a[3]) * (1 - q) + (level(s, b[2]) + b[3]) * q - (s.band ?? BRICK) }
      const free = (u: number, lane: boolean) => s.houses.every((h: House) => {
        const D = Math.hypot(...h.dir), x = a[0] + e[0] * u - h.c[0], y = a[1] + e[1] * u - h.c[1], q = (x * h.dir[0] + y * h.dir[1]) / D
        const past = (side: string) => h.L / 2 + 0.3 + Math.max(0, ...(h.piers ?? []).filter((p: { side: string; slim?: boolean }) => p.side === side && (lane || !p.slim)).map((p: { len: number }) => p.len), lane && h.arch?.side === side ? h.arch.off + 0.9 : 0)
        return Math.abs(x * h.dir[1] - y * h.dir[0]) / D > 4 || q > past('south') || q < -past('north')
      })
      for (const sign of [1, -1]) {
        if (s.bare?.(r, i, sign)) continue
        const f: Face = {
          at: (u: number, z: number, d: number) => {
            const v = sign * (t + BATTER * Math.max(0, 1 - z / Math.max(1, top(u))) + d)
            return [a[0] - s.origin[0] + e[0] * u + n[0] * v, a[1] - s.origin[1] + e[1] * u + n[1] * v, z]
          },
          s: [e[0], e[1], 0], n: [n[0] * sign, n[1] * sign, 0],
        }
        // Round a sharp corner or a run's end the stones keep clear of the edge; elsewhere they run on.
        const turn = (p: Node | undefined, q: Node, w: Node | undefined) => {
          if (!p || !w) return true
          const x = [q[0] - p[0], q[1] - p[1]], y = [w[0] - q[0], w[1] - q[1]]
          return (x[0] * y[0] + x[1] * y[1]) / Math.hypot(...x) / Math.hypot(...y) < 0.9
        }
        const m0 = turn(run[i - 1], a, b) ? 0.1 : 0, m1 = turn(a, b, run[i + 2]) ? 0.1 : 0
        const foot = sign > 0 ? Math.max(a[6] ?? a[2], b[6] ?? b[2]) : Math.max(a[5] ?? a[2], b[5] ?? b[2])
        boulders(k, f, m0, L - m1, level(s, foot) + 0.05, top, 1000 * r + 10 * i + sign + 5, (u: number) => free(u, sign < 0))
      }
    }
  })
  s.houses.forEach((h: House, i: number) => house(k, s, h, i + 1))
  s.extras?.(k, s)
  return k
}

export async function save(id: string, name: string, s: Section, maxTri = 6500) {
  for (const [detail, file, cap, bytes] of [[false, `${id}.glb`, maxTri, 250_000], [true, `${id}.detail.glb`, 40_000, 1_500_000]] as [boolean, string, number, number][]) {
    const k = build(s, detail), parts = k.parts()
    if (parts.length > 6 || k.triangles > cap) throw new Error(`${file}: ${parts.length} materials, ${k.triangles} triangles`)
    const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' })
    if (glb.length > bytes) throw new Error(`${file}: ${glb.length} bytes`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(`${file}: ${k.triangles} triangles, ${glb.length} bytes (${parts.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', ')})`)
  }
}

// ------------------------------------------------- Friedländer Tor to Neues Tor

/** Lowest map terrain (Mapterhorn z15, m a.s.l.) under the footprint. */
const DATUM = 17.385

/** The pedestrian gateway beside the Friedländer Tor's stair tower, and the jamb between them. */
const FRIEDLAENDER: [Node, Node] = [[299.849, 206.604, 18.66, 3.6], [300.587, 204.962, 18.62, 3.64]]
const FIRST: Node[] = [[298.8241, 208.8843, 18.7, 3.6], FRIEDLAENDER[0]]
const NORTH: Node[] = [
  FRIEDLAENDER[1], [303.0, 199.6, 18.56, 4.0], [305.6, 193.6, 18.5, 4.2], [309.3, 184.0, 18.36, 4.6],
  [311.8, 178.1, 18.25, 5.0], [316.5, 169.2, 18.13, 5.7], [319.8, 161.6, 18.0, 5.8], [323.1, 154.0, 17.89, 5.8],
  [325.4, 148.0, 17.81, 5.6], [328.8, 140.3, 17.72, 5.6], [332.1, 132.7, 17.57, 5.7], [334.5, 125.5, 17.52, 5.6], [336.9, 118.3, 17.5, 5.6],
  [338.8, 111.7, 17.5, 5.2], [342.1, 102.1, 17.61, 5.0], [343.4, 95.9, 17.75, 5.0], [344.7, 89.8, 17.81, 5.0],
  [346.1, 82.6, 17.84, 5.1], [347.3, 75.4, 17.85, 5.2], [347.9, 68.0, 17.88, 5.2], [348.6, 60.7, 17.96, 4.9], [349.2, 53.3, 18.0, 4.7],
  [349.6, 46.9, 18.06, 4.2], [350.1, 39.1, 18.38, 4.0],
]
const SOUTH: Node[] = [
  [353.3, -14.2, 18.5, 3.4, 0.45], [353.3, -15.5, 18.5, 3.4, 0.45], [356.8, -15.3, 18.4, 3.4, 0.45], [357.0, -21.6, 18.4, 3.4, 0.45], [353.5, -21.8, 18.64, 3.6, 0.45],
  [353.55, -24.5, 18.7, 4.0], [353.6, -28.4, 18.75, 4.0], [353.7, -34.9, 18.76, 4.0], [353.7, -42.2, 18.82, 4.0], [353.7, -49.5, 18.88, 3.8],
  [353.2, -56.8, 18.95, 3.3], [352.6, -64.7, 18.93, 3.25], [352.0, -72.6, 19.0, 3.15], [351.4, -78.5, 19.05, 3.1], [351.1, -82.9, 19.05, 3.1],
]
/** The pedestrian gateway beside the Neues Tor, and the jamb that meets that gate's own stub of wall. */
const GATEWAY: [Node, Node] = [[351.1, -82.9, 19.05, 3.1], [350.96, -84.95, 19.03, 3.1]]
const JAMB: Node[] = [GATEWAY[1], [350.922, -85.5, 19.02, 3.1]]

const HOUSES: House[] = [
  { // no photo: the plain typical house, measured roof
    way: 265043325, c: [310.55, 181.05], dir: [2.5, -5.9], ground: 18.31, L: 6.4, vi: -1.35, vo: 4.0,
    jetty: 2.5, base: 3.0, eave: 5.3, ridge: 8.95, rails: [3.75, 6.6, 7.7],
    lane: { posts: [-3.2, -1.7, -0.5, 0.5, 1.7, 3.2], braces: [[-3.0, 2.7, -1.9, 5.0], [3.0, 2.7, 1.9, 5.0]], windows: [[0, 3.95, 0.8, 1.0]] },
    field: { posts: [-3.2, -1.9, -0.6, 0.6, 1.9, 3.2], braces: [[3.0, 3.2, 2.1, 5.0], [-3.0, 3.2, -2.1, 5.0]], windows: [[0, 4.0, 1.0, 0.85, 2]] },
    south: { posts: [-1.35, 0.35, 1.4, 2.5, 4.0], windows: [[0.85, 5.5, 0.7, 0.8]] },
    north: { posts: [-1.35, 0.35, 1.4, 2.5, 4.0], windows: [[0.85, 5.5, 0.7, 0.8]] },
    shop: { u0: -2.4, u1: 2.4, door: -0.2, windows: [[1.5, 1.3, 0.6, 0.85]] },
  },
  { // "Wiekhäuser.jpg", the near house on the left
    way: 265043326, c: [324.25, 151.0], dir: [2.45, -5.9], ground: 17.81, L: 6.6, vi: -1.5, vo: 4.2,
    jetty: 2.55, base: 3.1, eave: 5.4, ridge: 9.3, rails: [3.2, 4.0, 6.8, 8.0],
    lane: { posts: [-3.3, -2.1, -1.0, 0.1, 1.2, 2.3, 3.3], braces: [[-3.0, 2.8, -2.4, 5.1], [3.05, 2.8, 2.5, 5.1]], windows: [[0.65, 4.0, 0.75, 1.05]] },
    field: { posts: [-3.3, -2.0, -0.7, 0.7, 2.0, 3.3], braces: [[3.1, 3.3, 2.2, 5.1], [-3.1, 3.3, -2.2, 5.1]], windows: [[0, 4.1, 1.0, 0.85, 2]] },
    south: { posts: [-1.5, 0.4, 1.4, 2.6, 4.2], windows: [[0.9, 5.65, 0.7, 0.8]] },
    north: { posts: [-1.5, 0.4, 1.4, 2.6, 4.2], windows: [[-1.13, 4.12, 0.42, 0.9]] },
    shop: { u0: -2.7, u1: 2.6, door: -0.35, windows: [[-1.6, 1.4, 0.55, 0.85], [1.4, 1.35, 0.6, 0.9]] },
  },
  { // "Wiekhäuser.jpg", the second house; Bundesarchiv 183-1989-0804-004, the near house
    way: 265043323, c: [337.85, 115.0], dir: [1.9, -6.6], ground: 17.45, L: 7.0, vi: -1.6, vo: 4.6,
    jetty: 2.6, base: 3.8, eave: 7.4, ridge: 11.25, rails: [3.35, 4.4, 5.2, 6.1, 8.4, 9.5],
    lane: { posts: [-3.5, -2.3, -1.2, 0, 1.2, 2.3, 3.5], windows: [[-1.75, 5.65, 0.65, 1.05], [0.6, 5.65, 0.65, 1.05], [-1.75, 3.35, 0.65, 1.05], [0.6, 3.35, 0.65, 1.05]] },
    field: { posts: [-3.5, -2.1, -0.7, 0.7, 2.1, 3.5], braces: [[3.3, 4.1, 2.3, 7.0], [-3.3, 4.1, -2.3, 7.0]], windows: [[0, 5.5, 1.0, 0.9, 2]] },
    south: { posts: [-1.6, 0.3, 1.6, 2.9, 4.6], braces: [[3.0, 5.4, 2.2, 7.0]], windows: [[0.95, 7.65, 0.7, 0.7]] },
    north: { posts: [-1.6, -0.1, 1.2, 2.4, 3.5, 4.6], braces: [[1.4, 5.4, 2.2, 7.1]], windows: [[-1.18, 5.5, 0.5, 0.75], [-1.18, 3.4, 0.5, 0.8]] },
    shop: { u0: -2.6, u1: 2.6, door: 0.5, windows: [[-1.4, 1.3, 0.6, 0.95]] },
    piers: [{ side: 'north', len: 0.9, h: 6.2 }],
    arch: { side: 'north', off: 2.3 },
  },
  { // "Wiekhäuser.jpg", the third house; Bundesarchiv 183-1989-0804-004, the far house
    way: 265043322, c: [345.4, 86.2], dir: [1.4, -7.25], ground: 17.79, L: 7.2, vi: -1.6, vo: 4.4,
    jetty: 2.6, base: 3.6, eave: 7.1, ridge: 10.95, rails: [3.3, 4.3, 5.1, 6.0, 8.3, 9.4],
    lane: { posts: [-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6], windows: [[-1.8, 5.45, 0.7, 1.05], [1.8, 5.45, 0.7, 1.05], [-1.8, 3.3, 0.7, 0.95], [1.8, 3.3, 0.7, 0.95]] },
    field: { posts: [-3.6, -2.2, -0.7, 0.7, 2.2, 3.6], braces: [[3.4, 3.9, 2.4, 6.7], [-3.4, 3.9, -2.4, 6.7]], windows: [[0, 5.2, 1.0, 0.8, 2]] },
    south: { posts: [-1.6, 0.15, 1.5, 2.8, 4.4], braces: [[2.9, 5.2, 2.1, 6.7]], windows: [[0.9, 7.35, 0.7, 0.8]] },
    north: { posts: [-1.6, -0.1, 1.5, 4.4], braces: [[0.1, 7.0, 1.0, 5.2]], windows: [[-1.18, 3.35, 0.5, 0.8]] },
    shop: { u0: -2.6, u1: 2.6, door: -0.4, windows: [[1.5, 1.3, 0.6, 0.95]] },
    piers: [{ side: 'north', len: 0.9, h: 5.7 }],
  },
  { // "Wiekhäuser (1).jpg", the Ratsherren-Café; "19 Neubrandenburg 013.jpg", its field side
    way: 495243662, c: [349.4, 50.1], dir: [0.4, -6.4], ground: 18.05, L: 7.3, vi: -1.4, vo: 4.1,
    jetty: 2.7, base: 3.1, eave: 6.45, ridge: 10.3, bay: { u0: -3.65, u1: 2.35, upper: 5.2 }, rails: [3.75, 5.0, 7.9, 9.1],
    lane: { posts: [-3.65, -2.5, -1.3, 0, 1.2, 2.35],
      braces: [[-3.4, 5.35, -2.65, 6.2], [-2.65, 5.35, -3.4, 6.2], [-1.15, 5.35, -0.4, 6.2], [-0.4, 5.35, -1.15, 6.2], [2.45, 5.35, 3.3, 6.2], [3.3, 5.35, 2.45, 6.2], [-3.4, 4.8, -2.8, 2.9]],
      windows: [[-1.9, 3.85, 0.8, 0.95, 2], [0.6, 3.85, 0.8, 1.05, 2], [1.75, 3.85, 0.7, 1.05, 2]] },
    field: { posts: [-3.65, -2.2, -0.75, 0.75, 2.2, 3.65], braces: [[-3.45, 5.2, -2.35, 6.2]] },
    south: { posts: [-1.4, -0.2, 1.1, 2.1, 3.1, 4.1], windows: [[1.6, 5.4, 1.3, 1.45, 2]] },
    north: { posts: [-1.4, -0.2, 1.1, 2.1, 3.1, 4.1], windows: [] },
    shop: { u0: -1.8, u1: 2.25, door: -0.9, windows: [[0.55, 1.35, 0.75, 1.0], [1.6, 1.35, 0.7, 1.0]] },
    piers: [{ side: 'south', len: 1.5, h: 5.05 }],
  },
  { // "Neubrandenburg, Wiekhaus-5.jpg"
    way: 289229683, c: [353.45, -53.15], dir: [-0.15, -7.3], ground: 18.94, L: 6.9, vi: -1.5, vo: 3.4,
    jetty: 2.5, base: 3.1, eave: 5.0, ridge: 8.6, rails: [3.7, 6.35, 7.35],
    lane: { posts: [-3.45, -2.3, -1.1, 0.1, 1.2, 2.3, 3.45], braces: [[-3.2, 2.7, -2.5, 4.7]], windows: [[0.65, 3.7, 0.65, 0.9]] },
    field: { posts: [-3.45, -2.1, -0.7, 0.7, 2.1, 3.45], braces: [[3.25, 3.3, 2.3, 4.7], [-3.25, 3.3, -2.3, 4.7]], windows: [[0, 3.95, 1.0, 0.7, 2]] },
    south: { posts: [-1.5, -0.2, 0.85, 2.0, 3.4], windows: [[-1.12, 3.88, 0.46, 0.75], [0.28, 5.3, 0.85, 0.9], [1.4, 3.9, 0.7, 0.6]] },
    north: { posts: [-1.5, -0.2, 0.85, 2.0, 3.4], windows: [[0.28, 5.3, 0.85, 0.9]] },
    shop: { u0: -2.4, u1: 2.6, door: 0.2, windows: [[1.6, 1.3, 0.6, 0.85]] },
    piers: [{ side: 'south', len: 0.5, h: 4.2, brick: 0.5, slim: true }],
  },
]

export const SECTION: Section = { origin: [328, 61.5], datum: DATUM, runs: [NORTH, SOUTH, JAMB, FIRST], houses: HOUSES, extras: (k: Kit, s: Section) => { portal(k, s, ...GATEWAY, 1.3, 2.55); portal(k, s, ...FRIEDLAENDER, 1.45, 2.8) } }

if (import.meta.main) await save('neubrandenburg-stadtmauer-ost', 'Stadtmauer, Friedländer Tor to Neues Tor', SECTION)
