/**
 * Throgs Neck Bridge (1961; Othmar Ammann, engineer) — procedural, CC0-1.0,
 * no textures.
 * bun generators/nyc-throgs-neck-bridge.ts
 *
 * The whole of its OSM outline as one placement, 3.2 km: the suspended spans
 * with both towers, cables, suspenders and the open stiffening trusses; the
 * two anchorages; and the plate-girder viaducts on concrete bents, over the
 * bay to Queens and round the long curve to the Bronx. Writes a low model and
 * a detail model (suspenders, lattice with posts, floor beams, bracing, inner
 * girders, column plinths), drawn from detailZoom 16 up. The helpers at the
 * top, up to "Plan and profile", are shared with
 * nyc-bronx-whitestone-bridge.ts, so merge this one first.
 *
 * What makes it the Throgs Neck and not the Whitestone: plain towers whose
 * portal is one flat arch, with nothing between the legs under the deck; an
 * open truss under the roadway's edge; battered block anchorages standing in
 * the water; timber fender rings; the curve into the Bronx.
 *
 * Frame: x across the bridge (+x east), y along it toward the Bronx, z up,
 * metres; origin midway between the towers, at the cables' lowest point.
 * Bearing 359.62. Plan distances are the map's (src/roadways.ts, planFrame),
 * 0.24 % longer along this bridge than on the ellipsoid, so that the curved
 * approaches stay under the roads the map draws: the main span is 550 m here,
 * 548.8 on the ground and 1,800 ft (548.6 m) as published.
 *
 * Height. z = NAVD88 + 1.93 (`nav`). The map lays the Sound at -1.63 (the
 * lidar reads it at -1.15); most of the bridge's feet stand in it, so the map
 * takes the model for one on flat ground and sinks it 0.3 m. The other 0.3 is
 * that sink, so that the deck ends at its true height and z = 0 lies 0.3 m
 * under the water. Feet on land run 0.3 m into the map's own
 * terrain (Mapterhorn). The map owns every road surface. Roadway built to
 * (NAVD88, lidar): 51.76 m at midspan, 47.6 at the towers, 41.45 at the
 * anchorages' backs, 24.6 where the Queens deck widens, 16.6 and 9.6 at the
 * outline's ends, with cross slopes up to 3 % on the curves (`QUEENS`, `BRONX`).
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March–April 2014, every return within 14 m
 * of the outline): the towers' places, 109.35 m tops, legs 13.1 to 18.4-19.6 m
 * from the axis and 5.5-6.2 m deep; the arch's underside, 98.4 m in the middle
 * and 94.4 at the legs; the cables 14.15 m out, a parabola from 54.77 m;
 * suspenders 12.06 m apart; the truss from the roadway's edge to 4.9 m under
 * it (Wikipedia gives 28 ft, 8.5 m, which neither lidar nor photos show); the
 * anchorages' faces, plinth and rising walls; the fender rings; the decks'
 * edges and slopes. Bents: from the lidar, where the Bronx girders' underside
 * dips at each, and from the shafts seen past the deck in NAIP.
 *
 * Estimated: bents 1165 to 1886 from the lidar dips and their 50-57 m rhythm;
 * the four-column bents at s = -1136 to -1250, spaced on from those NAIP
 * shows; columns 2.5 x 2.8 m and girders 3.4 m under the road (photos); the
 * abutment's place, from OSM and the level ground the 2017 lidar shows before it
 * (NOAA Digital Coast 9306); the size of the road passage through it, which OSM maps; truss panels of half
 * the suspender spacing; floor beams and bracing. The 2014 lidar also shows a
 * platform hung 5.4 m under the Bronx viaduct: photos from 1991 and 2009 do
 * not, so it is taken for a work platform and left out.
 *
 * Night: a bead of light over the cables at every suspender, as in the 1996
 * and April 2012 photos (LED necklace lights since 2012). Nothing is floodlit.
 *
 * Left out: street lamps, sign gantries and the ramps to the Cross Island
 * Parkway, which have outlines of their own.
 *
 * OSM: outline way/392791505; towers way/1016661640 (Bronx) and
 * way/1016661642 (Queens), whose height 99 is the published 326 ft over the
 * piers; piers way/1016661639, way/1016661641; anchorages way/1016661637,
 * way/1016661644; Bronx abutment way/1312944861.
 * Published: https://en.wikipedia.org/wiki/Throgs_Neck_Bridge (spans 1,800
 * and 555 ft; towers 346 ft over high water; arched struts; trusses).
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>):
 * - "QUEENS IN WATER ANCHORAGE WITH SPAN - Throgs Neck Bridge, Spans East R...",
 *   Lowe, Jet, Public domain: the Queens anchorage, bents and parapets;
 * - "QUEENS TOWER (SOUTH), THROGS NECK BRIDGE - Throgs Neck Bridge, Spans E...",
 *   Lowe, Jet, Public domain: the tower, arch, truss and fender ring;
 * - "SOUTH TOWER AND ANCHORAGE LOOKING SOUTHWEST, QUEENS IN BACKGROUND - Th...",
 *   Lowe, Jet, Public domain: the anchorage from the river side;
 * - "SOUTH TOWER AND ANCHORAGE LOOKING SOUTHWEST - Throgs Neck Bridge, Span...",
 *   Lowe, Jet, Public domain: the tower, trusses and anchorage joints;
 * - "SOUTH TOWER LOOKING SOUTH ALONG ROADWAY - Throgs Neck Bridge, Spans Ea...",
 *   Lowe, Jet, Public domain: the portal and deck from above;
 * - "AERIAL VIEW OF THROGS NECK FROM BRONX LOOKING SOUTH - Throgs Neck Brid...",
 *   Lowe, Jet, Public domain: the Bronx approach;
 * - "THROGS NECK BRIDGE IN ELEVATION LOOKING WEST. BRONX WHITESTONE IN BACK...",
 *   Lowe, Jet, Public domain: the elevation;
 * - "Throgs Neck Bridge from Kings Point.jpg", D. Benjamin Miller, CC0: the
 *   elevation and the paint, 2018;
 * - "Little Bay bridge jeh.JPG", Jim.henderson, Public domain: the Queens bents and
 *   girders;
 * - "Ft Schuyler TNB jeh.JPG", Jim.henderson, Public domain: the Bronx viaduct over
 *   Fort Schuyler;
 * - "Throgs Neck Bridge from the air.jpg", Sfoskett, CC BY-SA 3.0: the curve;
 * - "Throgs Neck Bridge at Night.jpg", Fred Hsu, CC BY-SA 3.0: the necklace lights
 *   by night, 1996;
 * - "Throgs Neck LED lights 4.19.12 (7106098017).jpg", Metropolitan Transportation
 *   Authority, CC BY 2.0: the necklace lights at dusk, 2012;
 * - "Throgs Neck LED2 (7106070391).jpg", Metropolitan Transportation Authority, CC
 *   BY 2.0: the lamp itself.
 * No look-only source was used.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { box, countParts, loftSolid, norm, rim } from './nyc-manhattan-bridge'
import { band, bead, face, groundAt, merged, movedAlong, piecewise, rod, stations, strip, truss, tube, type GroundGrid } from './bridge-kit'

// ---- Shared with nyc-bronx-whitestone-bridge: curved approach viaducts ---------------


/** A place on an approach's centre line: [s, x, y, crown in NAVD88, cross slope (rise per metre to the right)]. */
export type PathRow = [number, number, number, number, number]
type P2 = [number, number]

/** An approach's centre line: plan points and road heights by distance s along it and offset to the right. */
export class Path {
  /** `lift`: metres from NAVD88 to the model's heights. */
  constructor(readonly rows: PathRow[], readonly lift: number) {}
  private seg(s: number) {
    const r = this.rows
    let i = 0
    while (i < r.length - 2 && s > r[i + 1][0]) i++
    return { a: r[i], b: r[i + 1], i, t: (s - r[i][0]) / (r[i + 1][0] - r[i][0]) }
  }
  private right(i: number): P2 {
    const r = this.rows, a = r[Math.max(0, i - 1)], b = r[Math.min(r.length - 1, i + 1)]
    const l = Math.hypot(b[1] - a[1], b[2] - a[2])
    return [(b[2] - a[2]) / l, -(b[1] - a[1]) / l]
  }
  at(s: number, off = 0): P2 {
    const { a, b, i, t } = this.seg(s), n = this.right(i), m = this.right(i + 1)
    const x = n[0] + (m[0] - n[0]) * t, y = n[1] + (m[1] - n[1]) * t, l = Math.hypot(x, y)
    return [a[1] + (b[1] - a[1]) * t + (x / l) * off, a[2] + (b[2] - a[2]) * t + (y / l) * off]
  }
  road(s: number, off = 0) {
    const { a, b, t } = this.seg(s)
    return this.lift + a[3] + (b[3] - a[3]) * t + (a[4] + (b[4] - a[4]) * t) * off
  }
  pt(s: number, off: number, z: number): V3 { const [x, y] = this.at(s, off); return [x, y, z] }
}

/** A quad shaded flat, wound to face the way `hint` points. */
export function facing(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  let n = norm(cross(sub(c, a), sub(d, b)))
  if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) n = [-n[0], -n[1], -n[2]]
  face(p, a, b, c, d, n)
}

/** A line running along a path: its offset and its height, by s. */
export type Run = [off: (s: number) => number, z: (s: number) => number]
/** The surface between two runs. `hint` is [right, up]. */
export function sweep(p: Part, path: Path, ss: number[], [oa, za]: Run, [ob, zb]: Run, hint: P2) {
  for (let i = 0; i + 1 < ss.length; i++) {
    const [s, t] = [ss[i], ss[i + 1]]
    const o = path.at(s), r = path.at(s, 1)
    facing(p, path.pt(s, oa(s), za(s)), path.pt(t, oa(t), za(t)), path.pt(t, ob(t), zb(t)), path.pt(s, ob(s), zb(s)),
      [(r[0] - o[0]) * hint[0], (r[1] - o[1]) * hint[0], hint[1]])
  }
}

/** A block standing square on a path: s0..s1 by o0..o1, its foot and head given by height or function of (s, off). */
export function pathBlock(p: Part, path: Path, s0: number, s1: number, o0: number, o1: number,
  foot: number | ((s: number, o: number) => number), head: number | ((s: number, o: number) => number), { spread = 0, lid = true, bottom = false } = {}) {
  const at = (h: typeof foot, s: number, o: number) => (typeof h === 'number' ? h : h(s, o))
  const corners: P2[] = [[s0, o0], [s0, o1], [s1, o1], [s1, o0]]
  const [cs, co] = [(s0 + s1) / 2, (o0 + o1) / 2]
  const low = corners.map(([s, o]) => path.pt(s + Math.sign(s - cs) * spread, o + Math.sign(o - co) * spread, at(foot, s, o)))
  const high = corners.map(([s, o]) => path.pt(s, o, at(head, s, o)))
  loftSolid(p, [low, high], [bottom, lid])
}

export type Kit = { steel: Part; shade: Part; stone: Part; web: Part; lamp: Part; detail: boolean }
export const kit = (detail: boolean): Kit => ({ steel: new Part(), shade: new Part(), stone: new Part(), web: new Part(), lamp: new Part(), detail })

export type Viaduct = {
  path: Path
  from: number
  to: number
  /** The deck's edges, offsets left and right of the centre line. */
  edges: [(s: number) => number, (s: number) => number]
  /** Where a side has no parapet, because a ramp leaves over it: [side, s0, s1]. */
  gaps?: [number, number, number][]
  /** What the parapet and slab edge are: painted steel or concrete. */
  edge: 'steel' | 'stone'
  /** How far in from the edge the outer girder stands, and its bottom under the road. */
  inset: number
  depth: number
  bents: { s: number; cols: number[] }[]
  /** Half the size of a column, across and along. */
  col: P2
  /** A bent's top: an arched tie between slim columns, or a cap beam the deck's full width. */
  cap: 'arched' | 'beam'
  ground: (s: number, off: number) => number
}

/**
 * A plate-girder viaduct under a road the map draws: a pale parapet and slab
 * edge, the girders set back in its shadow, and bents standing on the ground.
 * Nothing is drawn at road level.
 */
export function viaduct(k: Kit, v: Viaduct) {
  const { path, edges, inset, depth } = v
  const at = (ss: number[]) => ss.filter((s, i) => i === 0 || s - ss[i - 1] > 0.5)
  const rows = [...new Set([v.from, v.to, ...path.rows.map((r) => r[0]).filter((s) => s > v.from && s < v.to)])].sort((a, b) => a - b)
  const ss = k.detail ? at(rows) : at(rows.filter((_, i) => i % 2 === 0 || i === rows.length - 1))
  const flat = (o: number) => () => o
  const run = (o: (s: number) => number, dz: number): Run => [o, (s) => path.road(s, o(s)) + dz]
  const flange = 0.7
  for (const [i, side] of [-1, 1].entries()) {
    const e = edges[i], inner = (s: number) => e(s) - side * 0.45, g = (s: number) => e(s) - side * inset
    // Parapet and slab edge.
    const open = (v.gaps ?? []).filter(([w]) => w === side)
    const cuts = [...new Set([...ss, ...open.flatMap(([, a, b]) => [a, b])])].filter((s) => s >= v.from && s <= v.to).sort((a, b) => a - b)
    for (let j = 0; j + 1 < cuts.length; j++) {
      const two = [cuts[j], cuts[j + 1]], m = (two[0] + two[1]) / 2
      const up = !open.some(([, a, b]) => m > a && m < b)
      sweep(k[v.edge], path, two, run(e, up ? 1.05 : -0.3), run(e, -0.95), [side, 0])
      if (up) {
        sweep(k[v.edge], path, two, run(e, 1.05), run(inner, 1.05), [0, 1])
        sweep(k[v.edge], path, two, run(inner, 1.05), run(inner, -0.35), [-side, 0])
      }
    }
    sweep(k.shade, path, ss, run(e, -0.95), run(g, -0.95), [0, -1])
    sweep(k.steel, path, ss, run(g, -0.95), run(g, -depth), [side, 0])
    if (k.detail) {
      const lip = (s: number) => g(s) + side * flange / 2, back = (s: number) => g(s) - side * flange / 2
      sweep(k.steel, path, ss, run(lip, -depth), run(back, -depth), [0, -1])
      sweep(k.steel, path, ss, run(lip, -depth + 0.02), run(g, -depth + 0.02), [0, 1])
      sweep(k.shade, path, ss, run(back, -1.3), run(back, -depth), [-side, 0])
    }
  }
  const gl = (s: number) => edges[0](s) + inset, gr = (s: number) => edges[1](s) - inset
  sweep(k.shade, path, ss, run(gl, k.detail ? -1.3 : -depth), run(gr, k.detail ? -1.3 : -depth), [0, -1])
  if (k.detail) {
    // Two inner girders, and a floor beam every 10 m.
    for (const t of [1 / 3, 2 / 3]) {
      const o = (s: number) => gl(s) + (gr(s) - gl(s)) * t
      for (const side of [-1, 1]) sweep(k.shade, path, ss, run((s) => o(s) + side * 0.25, -1.3), run((s) => o(s) + side * 0.25, -depth), [side, 0])
      sweep(k.shade, path, ss, run((s) => o(s) - 0.25, -depth), run((s) => o(s) + 0.25, -depth), [0, -1])
    }
    for (const s of stations(v.from + 5, v.to - 5, 10)) for (const d of [-0.2, 0.2]) {
      const q = s + d, [a, b] = [gl(q), gr(q)], z = (o: number, dz: number) => path.pt(q, o, path.road(q, o) + dz)
      const f = path.at(q + Math.sign(d)), c = path.at(q)
      facing(k.shade, z(a, -1.3), z(b, -1.3), z(b, -2.3), z(a, -2.3), [f[0] - c[0], f[1] - c[1], 0])
    }
  }
  // Abutting ends, so that no one looks into the deck.
  for (const [s, d] of [[v.from, -1], [v.to, 1]]) {
    const z = (o: number, dz: number) => path.pt(s, o, path.road(s, o) + dz), f = path.at(s + d * 0.5), c = path.at(s)
    facing(k.shade, z(gl(s), -0.4), z(gr(s), -0.4), z(gr(s), -depth), z(gl(s), -depth), [f[0] - c[0], f[1] - c[1], 0])
  }
  for (const { s, cols } of v.bents) {
    const [cw, cl] = v.col, foot = (o: number) => Math.max(0, Math.min(...[-1, 0, 1].map((d) => v.ground(s + d * cl, o))))
    const top = (o: number) => path.road(s, o) - depth
    for (const o of cols) {
      const f = foot(o)
      pathBlock(k.stone, path, s - cl, s + cl, o - cw, o + cw, f, () => top(o) + 0.02, { spread: 0.25, lid: false })
      if (k.detail) pathBlock(k.stone, path, s - cl - 0.6, s + cl + 0.6, o - cw - 0.6, o + cw + 0.6, f, f + 2.2)
    }
    if (v.cap === 'beam') {
      const [a, b] = [edges[0](s) + 0.6, edges[1](s) - 0.6]
      pathBlock(k.stone, path, s - cl - 0.25, s + cl + 0.25, a, b, (_, o) => top(o) - 1.9, (_, o) => top(o) + 0.03, { bottom: true })
      continue
    }
    // Ties between neighbouring columns, their undersides arched.
    const pairs = cols.length === 2 ? [[cols[0], cols[1]]] : cols.slice(1).map((c, i) => [cols[i], c])
    for (const [a0, b0] of pairs) {
      const [a, b] = [a0 + cw, b0 - cw], n = k.detail ? 6 : 2, w = cl * 0.75
      const xs = stations(a, b, (b - a) / n + 0.01), under = (o: number) => top(o) - 1.1 - 1.7 * ((2 * o - a - b) / (b - a)) ** 2
      const f = path.at(s + 1), c = path.at(s)
      for (let i = 0; i + 1 < xs.length; i++) {
        const [o, q] = [xs[i], xs[i + 1]]
        for (const d of [-1, 1]) facing(k.stone, path.pt(s + d * w, o, under(o)), path.pt(s + d * w, q, under(q)), path.pt(s + d * w, q, top(q)), path.pt(s + d * w, o, top(o)), [(f[0] - c[0]) * d, (f[1] - c[1]) * d, 0])
        facing(k.stone, path.pt(s - w, o, under(o)), path.pt(s - w, q, under(q)), path.pt(s + w, q, under(q)), path.pt(s + w, o, under(o)), [0, 0, -1])
      }
    }
  }
}

/** A walled ramp: solid walls from the ground to under the road, with the viaduct's parapets on top, closed at `face` (the end that shows). */
export function walledRamp(k: Kit, path: Path, from: number, to: number, edges: Viaduct['edges'], ground: Viaduct['ground'], faces: number[], lid = true) {
  const ss = stations(from, to, 8), g = (o: (s: number) => number): Run => [o, (s) => Math.min(Math.max(0, ground(s, o(s))), path.road(s, o(s)) - 0.5)]
  for (const [i, side] of [-1, 1].entries()) {
    const e = edges[i], inner = (s: number) => e(s) - side * 0.45
    sweep(k.stone, path, ss, [e, (s) => path.road(s, e(s)) + 1.05], g(e), [side, 0])
    sweep(k.stone, path, ss, [e, (s) => path.road(s, e(s)) + 1.05], [inner, (s) => path.road(s, inner(s)) + 1.05], [0, 1])
    sweep(k.stone, path, ss, [inner, (s) => path.road(s, inner(s)) + 1.05], [inner, (s) => path.road(s, inner(s)) - 0.5], [-side, 0])
  }
  // The fill's top, half a metre under the road.
  if (lid) sweep(k.stone, path, ss, [edges[0], (s) => path.road(s, edges[0](s)) - 0.5], [edges[1], (s) => path.road(s, edges[1](s)) - 0.5], [0, 1])
  for (const s of faces) {
    const os = stations(edges[0](s), edges[1](s), 6), f = path.at(s + (s === from ? -1 : 1)), c = path.at(s)
    for (let i = 0; i + 1 < os.length; i++) {
      const [a, b] = [os[i], os[i + 1]], gz = (o: number) => Math.min(Math.max(0, ground(s, o)), path.road(s, o) - 0.5)
      facing(k.stone, path.pt(s, a, gz(a)), path.pt(s, b, gz(b)), path.pt(s, b, path.road(s, b) - 0.5), path.pt(s, a, path.road(s, a) - 0.5), [f[0] - c[0], f[1] - c[1], 0])
    }
  }
}

/** Four corners, counter-clockwise from above, each at its own height: a ring for `loftSolid`. `a` runs away from midspan on the side `sy`. */
export function ring4(x0: number, x1: number, a0: number, a1: number, sy: number, z: (a: number) => number): V3[] {
  const [y0, y1] = sy > 0 ? [a0, a1] : [-a1, -a0]
  const [l, r] = [Math.min(x0, x1), Math.max(x0, x1)]
  return ([[l, y0], [r, y0], [r, y1], [l, y1]] as P2[]).map(([x, y]) => [x, y, z(Math.abs(y))])
}

/** A main cable's lights, one bead over the cable at every place. */
export function necklace(k: Kit, x: number, ys: number[], z: (y: number) => number, r = 0.4) {
  for (const y of ys) bead(k.lamp, [x, y, z(y) + (k.detail ? 0.95 : 1.0)], k.detail ? r : r * 1.5, !k.detail)
}

/** A flat stripe standing 4 cm off a wall: a groove or a joint. */
export function stripe(p: Part, a: V3, b: V3, w: number, n: V3, off = 0.04) {
  const o = (v: V3): V3 => [v[0] + n[0] * off, v[1] + n[1] * off, v[2] + n[2] * off]
  const [d, m] = [norm(sub(b, a)), norm(n)], u = cross(m, d), h = w / 2
  const c = (v: V3, s: number): V3 => [o(v)[0] + u[0] * h * s, o(v)[1] + u[1] * h * s, o(v)[2] + u[2] * h * s]
  face(p, c(a, -1), c(a, 1), c(b, 1), c(b, -1), m)
}

/** Write a bridge's two models, held to their budgets. */
export async function writeBridge(id: string, name: string, make: (detail: boolean) => { part: Part; material: Swatch & { doubleSided?: boolean } }[], extras: Record<string, unknown>) {
  for (const [file, detail, maxTris, maxBytes] of [[`${id}.glb`, false, 6500, 250 * 1024], [`${id}.detail.glb`, true, 40000, 1536 * 1024]] as const) {
    const list = make(detail).filter((p) => p.part.triangles)
    const tris = countParts(list), glb = writeGlb(name, list, extras)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`)
    if (tris > maxTris) throw new Error(`${file}: over ${maxTris} triangles`)
    if (glb.length > maxBytes) throw new Error(`${file}: over ${maxBytes} bytes`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  }
}

// ---- Plan and profile ------------------------------------------------------------------

/** Roadway's crown over the spans, [|y|, NAVD88], both halves' mean (they agree within 0.2 m). */
const ROAD: [number, number][] = [
  [0, 51.76], [25, 51.73], [50, 51.64], [75, 51.45], [100, 51.23], [125, 50.92], [150, 50.54], [175, 50.09],
  [200, 49.56], [225, 48.96], [250, 48.3], [275, 47.59], [300, 46.83], [325, 46.06], [350, 45.33], [375, 44.58],
  [400, 43.83], [425, 43.09], [450, 42.36], [475, 41.61], [480, 41.45],
]
/** The approaches' centre lines and crowns, [s, x, y, NAVD88, cross slope]: s runs along the bridge and is y on the spans. */
const QUEENS: PathRow[] = [
  [-1266, 158.5, -1233.95, 16.64, -0.0308], [-1246, 147.44, -1217.28, 17.31, -0.0304], [-1226, 136.72, -1200.4, 17.99, -0.03], [-1206, 126.41, -1183.27, 18.64, -0.0292], [-1186, 116.48, -1165.9, 19.3, -0.0304],
  [-1166, 106.89, -1148.36, 19.98, -0.0305], [-1146, 97.71, -1130.58, 20.66, -0.0309], [-1126, 88.98, -1112.59, 21.33, -0.0317], [-1106, 80.79, -1094.35, 21.97, -0.0312], [-1086, 73.11, -1075.88, 22.62, -0.0305],
  [-1066, 65.62, -1057.34, 23.29, -0.0305], [-1046, 58.18, -1038.77, 23.94, -0.0306], [-1026, 51.13, -1020.06, 24.6, -0.0284], [-1006, 44.57, -1001.17, 25.25, -0.0267], [-986, 38.7, -982.05, 25.94, -0.0305],
  [-966, 33.17, -962.83, 26.62, -0.0281], [-946, 28.01, -943.5, 27.29, -0.029], [-926, 23.28, -924.07, 27.99, -0.0284], [-906, 19.01, -904.53, 28.64, -0.0268], [-886, 15.2, -884.9, 29.3, -0.0274],
  [-866, 11.87, -865.18, 29.96, -0.0281], [-846, 8.93, -845.4, 30.57, -0.0278], [-826, 6.35, -825.56, 31.19, -0.0278], [-806, 4.15, -805.69, 31.79, -0.0269], [-786, 2.41, -785.76, 32.38, -0.0266],
  [-766, 1.18, -765.8, 33, -0.0282], [-746, 0.37, -745.82, 33.58, -0.0258], [-726, 0.07, -725.82, 34.19, -0.0204], [-706, 0.06, -705.82, 34.75, -0.0143], [-686, 0.05, -685.82, 35.31, -0.0094],
  [-666, 0.04, -665.82, 35.92, -0.0054], [-646, 0.04, -645.82, 36.5, -0.0002], [-626, 0.03, -625.82, 37.07, 0.0021], [-606, 0.02, -605.82, 37.68, 0.0028], [-586, 0.01, -585.82, 38.28, 0.0023],
  [-566, 0, -565.82, 38.87, 0.0014], [-546, -0.01, -545.82, 39.49, 0.0013], [-526, -0.02, -525.82, 40.09, 0.0023], [-506, -0.02, -505.82, 40.68, 0.0019], [-486, -0.03, -485.82, 41.3, 0.0015],
  [-480, -0.04, -479.82, 41.47, 0.0011],
]
const BRONX: PathRow[] = [
  [480, 0.25, 480.18, 41.44, -0.0002], [500, 0.26, 500.18, 40.82, -0.0002], [520, 0.28, 520.18, 40.22, 0.0002], [540, 0.29, 540.18, 39.64, 0.0006], [560, 0.31, 560.18, 39.01, 0.0002],
  [580, 0.33, 580.18, 38.43, 0.0006], [600, 0.36, 600.18, 37.86, 0.0002], [620, 0.4, 620.18, 37.24, 0.0001], [640, 0.42, 640.18, 36.64, 0.0006], [660, 0.41, 660.18, 36.06, 0.0005],
  [680, 0.4, 680.18, 35.44, 0.0009], [700, 0.4, 700.18, 34.86, 0.0011], [720, 0.39, 720.18, 34.27, 0.0006], [740, 0.39, 740.18, 33.66, 0.0003], [760, 0.38, 760.18, 33.07, 0.0007],
  [780, 0.38, 780.18, 32.46, 0.0002], [800, 0.37, 800.18, 31.86, 0.0005], [820, 0.37, 820.18, 31.28, 0.0012], [840, 0.36, 840.18, 30.67, -0.0001], [860, 0.36, 860.18, 30.07, 0],
  [880, 0.35, 880.18, 29.49, -0.0005], [900, 0.35, 900.18, 28.89, -0.0001], [920, 0.34, 920.18, 28.28, -0.0001], [940, 0.33, 940.18, 27.7, 0.0008], [960, 0.33, 960.18, 27.09, 0.0008],
  [980, 0.32, 980.18, 26.51, 0.0041], [1000, 0.32, 1000.18, 25.96, 0.0074], [1020, 0.31, 1020.18, 25.36, 0.0132], [1040, 0.3, 1040.18, 24.75, 0.0195], [1060, 0.07, 1060.18, 24.16, 0.0257],
  [1080, -0.46, 1080.17, 23.55, 0.0296], [1100, -1.42, 1100.15, 22.97, 0.0298], [1120, -2.95, 1120.09, 22.36, 0.0297], [1140, -4.89, 1139.99, 21.76, 0.0297], [1160, -7.21, 1159.86, 21.18, 0.0295],
  [1180, -9.99, 1179.66, 20.57, 0.0297], [1200, -13.09, 1199.42, 19.98, 0.0294], [1220, -16.6, 1219.11, 19.38, 0.0304], [1240, -20.69, 1238.69, 18.77, 0.0303], [1260, -25.16, 1258.18, 18.17, 0.0304],
  [1280, -29.95, 1277.6, 17.58, 0.03], [1300, -35.26, 1296.88, 16.96, 0.0295], [1320, -40.96, 1316.05, 16.36, 0.0284], [1340, -46.99, 1335.12, 15.77, 0.0283], [1360, -53.58, 1354, 15.27, 0.0288],
  [1380, -60.53, 1372.75, 14.88, 0.0289], [1400, -67.89, 1391.35, 14.58, 0.0294], [1420, -75.53, 1409.83, 14.4, 0.0295], [1440, -83.7, 1428.09, 14.3, 0.0299], [1460, -92.3, 1446.14, 14.2, 0.0305],
  [1480, -101.15, 1464.08, 14.11, 0.0301], [1500, -110.45, 1481.79, 14.01, 0.0299], [1520, -120.39, 1499.14, 13.92, 0.0304], [1540, -130.57, 1516.35, 13.81, 0.0303], [1560, -141, 1533.42, 13.72, 0.0294],
  [1580, -151.89, 1550.19, 13.62, 0.0299], [1600, -163.03, 1566.8, 13.53, 0.0291], [1620, -174.7, 1583.04, 13.42, 0.0301], [1640, -186.64, 1599.09, 13.33, 0.0292], [1660, -198.75, 1615, 13.22, 0.0297],
  [1680, -211.39, 1630.5, 13.1, 0.0294], [1700, -224.38, 1645.71, 13, 0.0294], [1720, -237.67, 1660.65, 12.9, 0.0297], [1740, -251.27, 1675.32, 12.8, 0.03], [1760, -265.12, 1689.75, 12.7, 0.0298],
  [1780, -279.31, 1703.84, 12.61, 0.0306], [1800, -293.87, 1717.55, 12.5, 0.0298], [1820, -308.73, 1730.94, 12.34, 0.0294], [1840, -323.81, 1744.07, 12.11, 0.0303], [1860, -339.23, 1756.81, 11.78, 0.0298],
  [1880, -354.75, 1769.42, 11.38, 0.0305], [1900, -370.69, 1781.5, 10.91, 0.0318], [1920, -386.85, 1793.28, 10.51, 0.0295], [1940, -403.29, 1804.67, 10.04, 0.0278], [1956, -416.64, 1813.48, 9.61, 0.0256],
]
// The map's own terrain (Mapterhorn) + 1.63, every 8 m along the approach, from 24 m left of its centre line to 24 m right.
const QUEENS_GROUND: GroundGrid = { y0: -1268, x0: -24, step: 8, z: [
  [5.2, 5.1, 5, 5.1, 5.2, 5.1, 5.2], [4, 4.6, 4.8, 4.8, 4.9, 4.9, 5], [2.4, 2.9, 3.6, 4, 4.3, 4.5, 4.9], [1.4, 1.8, 2.4, 3, 3.6, 4, 4.1],
  [0.7, 1.1, 1.5, 1.9, 2.3, 2.6, 2.5], [0, 0.3, 0.4, 0.8, 0.9, 1.3, 1.4], [0, 0, 0, 0, 0, 0.2, 0.5], [0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0],
] }
const BRONX_GROUND: GroundGrid = { y0: 424, x0: -24, step: 8, z: [
  [0, 0, 0, 0, 0, 0, 0], [0, 0, 0.1, 0.4, 0.7, 0.2, 0], [0, 0.1, 0.4, 0.7, 1, 1.3, 1.1], [0, 0.3, 0.9, 1.3, 1.7, 2.2, 2.4],
  [0, 0.4, 1.1, 1.8, 2.5, 3.2, 3.5], [0.1, 1.3, 2.1, 2.8, 3.5, 4.2, 4.1], [0.1, 2.3, 3.4, 4.1, 4.7, 4.7, 4.5], [2.2, 3.8, 4.7, 5.2, 5.2, 5.1, 4.6],
  [3.6, 5.1, 5.3, 5.3, 5.2, 5.1, 5.1], [3.2, 4.9, 5.1, 5.1, 5, 5, 5.1], [3, 5.2, 5.1, 5.1, 5.1, 6.7, 10.6], [5.4, 5.3, 5.1, 5.2, 5.2, 5.4, 11.6],
  [5.3, 5.3, 5.4, 5.4, 5.5, 5.6, 6], [5.5, 6.6, 6.7, 6.9, 7.9, 5.7, 5.9], [6.8, 10.3, 10.9, 11.2, 11.5, 10.2, 6.5], [10.1, 12.3, 12.5, 12.6, 12.6, 11.7, 10],
  [11.5, 12.1, 12.3, 12.5, 12.5, 12.5, 10.8], [11.3, 11.8, 12, 12.2, 12.4, 12.6, 11.7], [11.1, 11.7, 12, 12.2, 12.4, 12.6, 12.6], [10.9, 11.6, 11.8, 12, 12.2, 12.4, 12.8],
  [10.7, 11.3, 11.6, 11.8, 12.1, 12.3, 12.5], [10.4, 11, 11.4, 11.8, 12.1, 12.3, 12.1], [10.2, 10.8, 11.2, 11.7, 12.1, 12.4, 12], [10, 10.5, 11, 11.4, 11.8, 12.2, 11.7],
  [9.8, 10.4, 10.9, 11.3, 11.7, 11.9, 11.7], [9.8, 10.3, 10.7, 11.2, 11.6, 11.8, 11.8], [9.7, 10.1, 10.6, 11.1, 11.5, 11.9, 12.5], [9.6, 9.9, 10.4, 10.9, 11.4, 11.8, 12.1],
  [9.4, 10, 10.5, 10.9, 11.3, 11.6, 11.9], [9.4, 9.9, 10.3, 10.7, 11.1, 11.4, 11.6], [9.1, 9.6, 10, 10.4, 10.9, 11.3, 11.2], [9, 9.5, 10, 10.5, 10.9, 11, 10.6],
  [9.1, 9.3, 9.8, 10.3, 10.6, 10.5, 9.9], [9.1, 9.3, 9.6, 9.9, 10.2, 9.7, 9.2], [9.5, 9.4, 9.5, 9.5, 9.6, 9, 8.6], [9.6, 9.6, 9.4, 9.2, 9, 8.4, 8.2],
  [9.6, 9.6, 9.3, 8.8, 8.4, 8, 8], [8.9, 9.6, 9.1, 8.5, 8.1, 7.8, 7.5], [8.1, 7.7, 7.6, 7.4, 7.4, 7.2, 6.5], [7.3, 7.3, 7.1, 7, 6.8, 6.6, 6.4],
  [7.2, 7.1, 6.9, 6.7, 6.5, 6.3, 6.2], [7, 6.7, 6.5, 6.4, 6.3, 6.2, 6.1], [6.6, 6.6, 6.5, 6.5, 6.4, 6.3, 6.2], [6.4, 6.4, 6.4, 6.4, 6.3, 6.1, 5.9],
  [6.1, 6.2, 6.1, 6, 5.9, 5.7, 4.5], [6.2, 6, 6, 5.8, 5.1, 3.4, 1], [6, 5.8, 5, 3.3, 1.7, 0, 0], [5.7, 4.1, 2.3, 0.2, 0, 0, 0],
  [3.1, 0.8, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0],
] }
const BRONX_END_GROUND: GroundGrid = { y0: 1804, x0: -24, step: 8, z: [
  [0, 0, 0, 0, 0, 0, 0], [0.5, 0.3, 0, 0, 0, 0, 0], [0.6, 0.8, 0.4, 0.3, 0.2, 0.1, 0], [0.9, 0.8, 0.8, 0.8, 0.7, 0.5, 0.1],
  [1.6, 0.9, 1, 0.9, 0.9, 0.8, 0.6], [1.7, 1, 1.1, 1.1, 1.1, 0.9, 0.7], [1.6, 1.1, 1.2, 1.1, 1.1, 1, 0.8], [1.6, 1.3, 1.3, 1.2, 1.2, 1.1, 0.9],
  [1.9, 1.4, 1.4, 1.4, 1.4, 1.2, 1], [2.5, 1.7, 1.9, 1.7, 1.5, 1.3, 1], [3.6, 2.7, 2.3, 2, 1.6, 1.2, 1], [3.8, 3, 2.7, 2.3, 1.8, 1.3, 1],
  [4.4, 4.1, 3.5, 2.7, 2, 1.3, 1], [4.6, 4.4, 4.5, 4.5, 4.5, 3.6, 1.1], [4.4, 4.6, 4.6, 4.6, 4.6, 4.6, 4.6], [4.4, 4.5, 4.6, 4.6, 4.6, 4.5, 4.3],
  [4.4, 4.5, 4.6, 4.6, 4.6, 4.4, 4.2], [4.3, 4.6, 4.7, 4.7, 4.6, 4.4, 4.2], [4.7, 6.4, 6.6, 6.3, 5.8, 4.5, 4.5], [5.9, 10.1, 10, 9.4, 8.3, 7.5, 5.7],
] }
/** NAVD88 to the model: 1.63 m for the water as the map lays it, 0.3 for the depth it sinks a model standing on flat ground. */
const LIFT = 1.93
const nav = (h: number) => h + LIFT
const crown = piecewise(ROAD)
const road = (y: number) => nav(crown(Math.abs(y)))
const queens = new Path(QUEENS, LIFT), bronx = new Path(BRONX, LIFT)

const TY = 275.1                 // towers at y = ±TY
const CLEAR = 3.3                // the deck's steel stops this far from a tower's centre line
const FRONT = 430                // the trusses run into the anchorages here
const CABLE_X = 14.15, CABLE_R = 0.55
const cable = (y: number) => {
  const a = Math.abs(y)
  return nav(a <= TY ? 54.77 + 7.1e-4 * a * a : 7.1e-4 * a * a - 0.8856 * a + 298.0)
}
const CABLE_END = 450            // where the cable goes into the anchorage's roof
const HANGER = 12.06
const TRUSS_X = 14.15, TOP = (y: number) => road(y) - 0.35, BOT = (y: number) => road(y) - 4.9
const spans: P2[] = [[-FRONT, -TY - CLEAR], [-TY + CLEAR, TY - CLEAR], [TY + CLEAR, FRONT]]

// ---- Towers ------------------------------------------------------------------------------

/** One tower on its pier, centred on y = 0. */
function tower(k: Kit) {
  const HEAD = nav(109.35), FOOT = nav(6.5), XI = 13.1
  const t = (z: number) => (z - FOOT) / (HEAD - FOOT)
  const xo = (z: number) => 19.6 - 1.2 * t(z), yd = (z: number) => 3.1 - 0.35 * t(z)
  // The arch is a flat segment: 98.4 m at the middle, 94.4 at the legs.
  const R = (XI * XI + 16) / 8, arch = (x: number) => nav(98.4) - R + Math.sqrt(R * R - x * x)
  const HY = 2.65
  for (const s of [-1, 1]) {
    const [a, b] = s > 0 ? [11.4, 21.8] : [-21.8, -11.4]
    box(k.stone, a, b, -5.4, 5.4, 0, FOOT, { r: 0.8, top: 0.5, bottom: false })
    const ring = (z: number) => rim(Math.min(s * XI, s * xo(z)), Math.max(s * XI, s * xo(z)), -yd(z), yd(z), 0.3, z)
    loftSolid(k.steel, [ring(FOOT), ring(HEAD)], [false, true])
    // Flutes up the outer face.
    for (const y of k.detail ? [-1.35, 0, 1.35] : [0])
      stripe(k.shade, [s * xo(FOOT + 1), y, FOOT + 1], [s * xo(HEAD - 1.5), y * 0.9, HEAD - 1.5], k.detail ? 0.4 : 0.8, [s, 0, 0.012])
    if (k.detail) {
      // The boxes on the legs that the deck's ends and the cable stairs run into.
      for (const d of [-1, 1]) {
        const [y0, y1] = d > 0 ? [2.7, 3.7] : [-3.7, -2.7]
        box(k.steel, Math.min(s * 13.2, s * 15.1), Math.max(s * 13.2, s * 15.1), y0, y1, road(TY) - 5.2, road(TY) + 6.4, { r: 0.15, top: 0.2 })
      }
    }
  }
  box(k.stone, -11.5, 11.5, -3.6, 3.6, 0, nav(2.6), { r: 0, bottom: false })
  const xs = stations(-XI - 0.15, XI + 0.15, k.detail ? 1.7 : 3.4), z = (x: number) => arch(Math.max(-XI, Math.min(XI, x)))
  for (let i = 0; i + 1 < xs.length; i++) {
    const [a, b] = [xs[i], xs[i + 1]]
    for (const d of [-1, 1]) face(k.steel, [a, d * HY, z(a)], [b, d * HY, z(b)], [b, d * HY, HEAD], [a, d * HY, HEAD], [0, d, 0])
    facing(k.shade, [a, -HY, z(a)], [b, -HY, z(b)], [b, HY, z(b)], [a, HY, z(a)], [0, 0, -1])
  }
  face(k.steel, [-XI - 0.15, -HY, HEAD], [XI + 0.15, -HY, HEAD], [XI + 0.15, HY, HEAD], [-XI - 0.15, HY, HEAD], [0, 0, 1])
  // The timber fender round the pier: a ring with rounded ends, standing in the water.
  const oval = (inset: number): P2[] => {
    const [w, h, n] = [31.8 - inset, 14 - inset, k.detail ? 8 : 4], out: P2[] = []
    for (const s of [1, -1]) for (let i = 0; i <= n; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / n
      out.push([s * (17 + (w - 17) * Math.cos(a)), s * h * Math.sin(a)])
    }
    return out
  }
  const [o, i] = [oval(0), oval(2.6)], h = nav(2.9)
  for (let q = 0; q < o.length; q++) {
    const j = (q + 1) % o.length, up = (v: P2, zz: number): V3 => [v[0], v[1], zz]
    const m: V3 = [(o[q][0] + o[j][0]) / 2, (o[q][1] + o[j][1]) / 2, 0]
    facing(k.shade, up(o[q], 0), up(o[j], 0), up(o[j], h), up(o[q], h), m)
    facing(k.shade, up(i[q], 0), up(i[j], 0), up(i[j], h), up(i[q], h), [-m[0], -m[1], 0])
    facing(k.shade, up(o[q], h), up(o[j], h), up(i[j], h), up(i[q], h), [0, 0, 1])
    if (k.detail && q % 2 === 0) rod(k.shade, up(i[q], h - 0.4), [Math.max(-20, Math.min(20, i[q][0] * 0.7)), Math.sign(i[q][1]) * 5, h - 0.4], 0.3, 4)
  }
}

// ---- Anchorages ----------------------------------------------------------------------------

/**
 * A concrete anchorage standing in the water at the point: two battered wings
 * with a recess between them under the roadway, walls rising beside the road
 * and falling toward the approach, a plinth all round.
 */
function anchorage(k: Kit, sy: number) {
  const Z0 = nav(6.6), wall = (a: number) => nav(48.0 - 0.098 * (a - 434.5)), roof = (a: number) => road(a) - 0.3
  const t = (z: number) => (z - Z0) / (nav(48) - Z0)
  const front = (z: number) => 424.4 + 10.1 * t(z), back = (z: number) => 482.6 - 2.6 * t(z), xo = (z: number) => 19.7 - 1.45 * t(z)
  box(k.stone, -21.2, 21.2, sy > 0 ? 421.5 : -484.2, sy > 0 ? 484.2 : -421.5, 0, Z0, { r: 0.4, top: 0.3, bottom: false })
  const zf = roof(434), zb = roof(480)
  const top = (a: number) => (a < 450 ? zf : zb)
  for (const s of [-1, 1]) {
    loftSolid(k.stone, [ring4(s * 9.4, s * xo(Z0), front(Z0), back(Z0), sy, () => Z0), ring4(s * 9.4, s * xo(zf), front(zf), back(zb), sy, top)], [false, true])
    const [wf, wb] = [wall(434.5), wall(480)], end = (a: number) => (a < 450 ? wf : wb)
    loftSolid(k.stone, [ring4(s * (xo(zf) - 1.3), s * xo(zf), front(zf), back(zb), sy, top), ring4(s * (xo(wf) - 1.0), s * xo(wf), front(wf), back(wb), sy, end)], [false, true])
    // Three joints down each flank, leaning with the river face.
    for (const f of [0.25, 0.5, 0.75]) {
      const y = (z: number) => sy * (front(z) + (back(z) - front(z)) * f), zt = wf + (wb - wf) * f - 0.4
      stripe(k.shade, [s * xo(Z0 + 0.3), y(Z0 + 0.3), Z0 + 0.3], [s * xo(zt), y(zt), zt], 0.55, [s, 0, 0.035], 0.06)
    }
  }
  loftSolid(k.stone, [ring4(-9.5, 9.5, 430, 478, sy, () => Z0 - 0.1), ring4(-9.5, 9.5, 436, 477, sy, (a) => road(a) - 0.5)], [false, true])
}

// ---- Build ---------------------------------------------------------------------------------

const steel: Swatch = finish('throgs-neck-blue-grey', 0xa9bbc0)
const shade: Swatch = finish('throgs-neck-shade', 0x7f8f95)
const concrete: Swatch = finish('pier-concrete', 0xcfc6b6)
export const LAMP: Swatch = { name: 'lamp', color: 0xb4c5c7 }

const at = (pts: P2[]) => piecewise(pts)
const EDGE_Q: Viaduct['edges'] = [
  at([[-1266, -13.3], [-1179, -13.9], [-1149, -15.4], [-1059, -15.4], [-1029, -14.2], [-999, -13.6], [-480, -13.4]]),
  at([[-1266, 13.4], [-1209, 14.5], [-1179, 16.1], [-1149, 16.8], [-1089, 16.2], [-1059, 15.2], [-1029, 13.8], [-999, 13.0], [-480, 13.1]]),
]
const EDGE_B: Viaduct['edges'] = [at([[480, -13.3], [1956, -13.7]]), at([[480, 13.2], [1956, 12.9]])]
const ground = (g: GroundGrid) => (s: number, off: number) => groundAt(g, off, s)
const gQ = ground(QUEENS_GROUND), gB = ground(BRONX_GROUND), gE = ground(BRONX_END_GROUND)
const two = [-8.6, 8.6], four = [-11, -3.8, 3.8, 11]
const QUEENS_BENTS = [
  ...[-536, -594, -652, -711, -763, -815, -867, -919, -970, -1018].map((s) => ({ s, cols: two })),
  ...[-1058, -1097, -1136, -1175, -1214, -1250].map((s) => ({ s, cols: four })),
]
const BRONX_BENTS = [541, 601, 655, 715, 772, 831, 889, 946, 1003, 1060, 1111, 1165, 1216, 1267, 1318, 1372, 1423, 1474, 1533, 1582, 1633,
  1690, 1738, 1792, 1846, 1886].map((s) => ({ s, cols: two }))
// The walled end of the approach, as OSM's way/1312944861 and the lidar's level ground before it place it,
// and the service road's passage through it (way/1312945798, tunnel=building_passage).
const ABUTMENT = 1919.5, PASSAGE = [1928.7, 1934.7] as const, PASSAGE_HEAD = nav(8.6)
// The ramps to the Cross Island Parkway leave over these stretches.
const GAPS: [number, number, number][] = [[-1, -1190, -1030], [1, -1220, -1030]]

function make(detail: boolean) {
  const k = kit(detail), t = kit(detail)
  tower(t)
  for (const key of ['steel', 'shade', 'stone', 'web'] as const) k[key] = merged(k[key], movedAlong(t[key], -TY), movedAlong(t[key], TY))
  for (const sy of [-1, 1]) anchorage(k, sy)

  for (const span of spans) {
    const ys = stations(span[0], span[1], detail ? 20 : 45)
    const first = Math.ceil((span[0] + 0.5) / (HANGER / 2)), last = Math.floor((span[1] - 0.5) / (HANGER / 2))
    const all = [span[0] + 0.2, ...Array.from({ length: last - first + 1 }, (_, i) => ((first + i) * HANGER) / 2), span[1] - 0.2]
    const panels = detail ? all : all.filter((_, i) => i % 2 === 0 || i === all.length - 1)
    for (const s of [-1, 1]) {
      // The stiffening truss under the roadway's edge, and the parapet over it.
      const [x0, x1] = [s * (TRUSS_X - 0.3), s * (TRUSS_X + 0.3)]
      if (detail) truss(k.steel, k.web, s * TRUSS_X, panels, TOP, BOT, { chordW: 0.6, topD: 0.65, botD: 0.65, member: 0.42, post: 0.3, curve: ys })
      else {
        band(k.steel, x0, x1, ys, TOP, (y) => TOP(y) - 0.8, { out: true, bottom: true })
        band(k.steel, x0, x1, ys, (y) => BOT(y) + 0.8, BOT, { out: true, in: true, top: true, bottom: true })
        for (let i = 0; i + 1 < panels.length; i++) {
          const [a, b] = i % 2 ? [panels[i], panels[i + 1]] : [panels[i + 1], panels[i]]
          strip(k.web, [s * TRUSS_X, a, BOT(a) + 0.7], [s * TRUSS_X, b, TOP(b) - 0.7], 0.8, [1, 0, 0])
        }
      }
      band(k.steel, s * 13.15, s * 13.85, ys, (y) => road(y) + 1.05, (y) => road(y) - 0.6, { out: true, in: true, top: true, ends: true })
      band(k.steel, s * 13.85, x1, ys, TOP, TOP, { top: true })
    }
    // The floor's underside, high between the trusses, so the lattice shows sky.
    band(k.shade, -13.85, 13.85, ys, TOP, (y) => road(y) - 1.3, { bottom: true })
    if (detail) {
      for (let i = 0; i < panels.length; i += 2) {
        const y = panels[i]
        band(k.shade, -13.85, 13.85, [y - 0.25, y + 0.25], () => road(y) - 1.3, () => road(y) - 2.9, { out: true, in: true, bottom: true, ends: true })
        if (i + 2 < panels.length) for (const s of [-1, 1])
          strip(k.web, [s * 13.85, y, BOT(y) + 0.3], [-s * 13.85, panels[i + 2], BOT(panels[i + 2]) + 0.3], 0.4, [0, 0, 1])
      }
    }
  }

  const reach = CABLE_END, hangers = Array.from({ length: 71 }, (_, i) => (i - 35) * HANGER).filter((y) => Math.abs(Math.abs(y) - TY) > 5 && Math.abs(y) < 428)
  for (const s of [-1, 1]) {
    const step = detail ? 12 : 46
    const line = [...new Set([...stations(-reach, -TY, step), ...stations(-TY, TY, step), ...stations(TY, reach, step)])]
    tube(k.steel, line.map((y): V3 => [s * CABLE_X, y, cable(y)]), CABLE_R, detail ? 8 : 5)
    if (detail) for (const y of hangers) if (cable(y) - road(y) > 1.5) rod(k.steel, [s * CABLE_X, y, TOP(y) - 0.1], [s * CABLE_X, y, cable(y)], 0.17, 4)
    necklace(k, s * CABLE_X, detail ? hangers : hangers.filter((_, i) => i % 3 === 1), cable)
  }

  viaduct(k, { path: queens, from: -1266, to: -480, edges: EDGE_Q, gaps: GAPS, edge: 'steel', inset: 2.6, depth: 3.4, bents: QUEENS_BENTS, col: [1.25, 1.4], cap: 'arched', ground: gQ })
  viaduct(k, { path: bronx, from: 480, to: ABUTMENT, edges: EDGE_B, edge: 'steel', inset: 2.6, depth: 3.4, bents: BRONX_BENTS, col: [1.25, 1.4], cap: 'arched', ground: (s, o) => (s < 824 ? gB(s, o) : s > 1804 ? gE(s, o) : 0) })
  walledRamp(k, bronx, ABUTMENT, PASSAGE[0], EDGE_B, gE, [ABUTMENT, PASSAGE[0]])
  walledRamp(k, bronx, PASSAGE[1], 1956, EDGE_B, gE, [PASSAGE[1], 1956])
  // Over the passage the walls stop at its head, with a flat ceiling between them.
  walledRamp(k, bronx, PASSAGE[0], PASSAGE[1], EDGE_B, () => PASSAGE_HEAD, [])
  sweep(k.stone, bronx, [...PASSAGE], [EDGE_B[0], () => PASSAGE_HEAD], [EDGE_B[1], () => PASSAGE_HEAD], [0, -1])
  // The parapets carry on over the anchorages.
  for (const s of [-1, 1]) for (const [a, b] of [[FRONT, 480], [-480, -FRONT]])
    band(k.steel, s * 13.15, s * 13.6, stations(a, b, 25), (y) => road(y) + 1.05, (y) => road(y) - 0.32, { out: true, in: true, top: true })
  return [
    { part: merged(k.steel, k.web), material: { ...steel, doubleSided: true } }, { part: k.shade, material: shade },
    { part: k.stone, material: concrete }, { part: k.lamp, material: LAMP },
  ]
}

if (import.meta.main) await writeBridge('nyc-throgs-neck-bridge', 'Throgs Neck Bridge', make, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin midway between the towers, on the water',
  bearing: 359.62, elevation: 0, towers: [-TY, TY], datum: 'z = NAVD88 + 1.93', roadMidspan: road(0), roadAtTowers: road(TY),
})
