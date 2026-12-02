/**
 * Frankfurt Airport Terminal 1 (1972; piers A/Z, A-Plus, B and C) —
 * procedural, CC0-1.0, no textures.
 *
 *   bun generators/frankfurt-airport-terminal-1.ts
 *
 * Writes models/frankfurt-airport-terminal-1.glb (low) and .detail.glb.
 * Also exports the airport kit (masses with fascias and grouped glazing,
 * rooftop plant, gate-stub detection, jet bridges, canopies) that the
 * Frankfurt Terminal 2 and Munich terminal generators import; importing this
 * file builds nothing.
 *
 * Map frame: x and y in metres, turned to bearing 70 (the runway grid,
 * 07/25): +y runs east-north-east along the main hall, +x is the airside
 * (south-south-east), -x the landside. Anchor = area-weighted centroid of
 * the outlines below (8.5704683, 50.0488075). y = 0 is the apron.
 *
 * OSM (how the terminal is split): no single outline. The main hall is cut
 * in three: Hall A sits inside way/706128649 ("Terminal 1 Flugsteig A",
 * which also carries Pier A and its 1-level south-west arm with the RAMPCO
 * apron control), Hall B inside relation/69086 ("Flugsteig B", with Pier B
 * and two light wells as inner rings), Hall C inside way/34852264
 * ("Flugsteig C", with Pier C). Pier A-Plus is way/50084049 plus its head
 * blocks way/572103110 and way/285430181 and seven gate stubs (572153980,
 * 572153982, 572174939-43). Pier Z is the upper level of Pier A, not a
 * separate way. All of them meet above ground, so they are one model (no
 * freestanding pier). The SkyLine people-mover stations (A/Z way/572103109,
 * B/C way/572031989) are building:parts inside the outlines, so they are
 * covered and replaced; the elevated roadway, the AIRail/The Squaire
 * buildings north of the hall, the walkway way/1559388734 and the Lufthansa
 * First Class Terminal (way/124998679) are separate and not drawn.
 *
 * Evidence
 * - OSM outlines above (levels: B 3, A 3, A-Plus 4, SkyLine A/Z 5); no
 *   tagged heights on the terminal. No jet bridges are mapped; they are
 *   placed on the outline's gate stubs.
 * - No open lidar or surface model is used (Hesse's DOM and LoD2 3D city
 *   models are not on the evidence list); heights are photo-scaled.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Germany_frankfurt_airport_terminal-1.JPG, Arne Müseler, CC BY-SA 3.0 de
 *     (aerial from the south over Pier B: the X-shaped pier with its tiered
 *     heads, the hall's long grey office slab behind);
 *   Aerial_View_of_Frankfurt_Airport_1.jpg, Brücke-Osteuropa, CC0 (the same
 *     side, the "Frankfurt Airport" slab, Pier B's banded centre block);
 *   Frankfurt_Flughafen,_Terminal_1,_landside.jpg, Donald24, CC0 (the
 *     landside front: glazed hall under a white fascia, the white lattice
 *     departures canopy, the set-back office slab with ribbon windows);
 *   Frankfurt_Airport._Taxiway_A,_back_of_Terminal_1A_(44810309432).jpg,
 *     Andrey Filippov, CC BY 2.0 (A-Plus from the taxiway: pale base, a
 *     tall grey-green curtain wall, a grey metal top storey);
 *   Lufthansa_Flight_(Airbus_A320)_at_Frankfurt_Airport_Terminal_(1).jpg,
 *     Gnoeee, CC BY-SA 4.0 (a pier with its jet bridges).
 * - Heights (estimated from the photos, scaled from cars, A320 tails at
 *   11.8 m and the 3-4 OSM levels): hall 18 m; office slab 33 m; Pier B
 *   arms 15 m, centre block 21 m, heads 12 m with a 16.5 m inner tier;
 *   Pier A with Pier Z on top 19 m; its south-west arm 6 m; A-Plus 22 m
 *   (top storey from 17 m, set back 3 m); Pier C 15 m; jet-bridge floor
 *   4.8 m (Pier Z's upper gates are not drawn as separate bridges).
 * - Colours from the photos, pulled to the palette: pale warm-grey panels,
 *   grey-blue glass, pale grey roofs, white fascias and canopy, grey
 *   jet bridges.
 * Terrain: the apron rises about 7 m from Pier C (east) to A-Plus (west)
 *   (Mapterhorn, sampled every 50 m in this frame and median-smoothed, the
 *   GROUND table): every mass stands its roof on the ground under its
 *   middle, its walls running down to y = 0, and each jet bridge sits on
 *   the ground at its gate; heights above are above the local apron.
 * Doubts: no published heights; the slab's extent is read from the two
 *   aerials; the north sides of Piers A and C and the B heads' far sides
 *   are seen only from above; the roofs' plant is drawn as a regular field
 *   of boxes, not traced; the A-Plus curtain wall leans outward in reality
 *   and is drawn vertical.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { clean, clip, cap, walls, area, lathe, inset, type XY } from './clt-terminal'
import { panelRow, mullions, bandRow, len2, clipBox, writeModel } from './la-lax-tom-bradley-terminal'
import { simplify } from './tokyo-haneda-terminal-1'
import { gateBridge, skewLine } from './airport-jet-bridge'

export type { XY }
// ---------------------------------------------------------------------------
// The airport kit (shared by the Frankfurt and Munich terminal generators)

/** Point in ring (even-odd). */
export function inRing(p: XY, r: XY[]) {
  let c = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const a = r[i], b = r[j]
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c
  }
  return c
}
/** The two sides of a ring cut by the line a·x + b·y = c: [a·x + b·y <= c, the rest]. */
export function split(r: XY[], a: number, b: number, c: number): [XY[], XY[]] {
  return [clip(r, a, b, c), clip(r, -a, -b, -c)]
}
/** Keep the part of a ring inside an axis box. */
export const inBox = (r: XY[], x0: number, y0: number, x1: number, y1: number) => clipBox(r, x0, y0, x1, y1)

export type Kit = { roof: Part; wall: Part; win: Part; glass: Part; trim: Part; metal: Part }
export const newKit = (): Kit => ({ roof: new Part(), wall: new Part(), win: new Part(), glass: new Part(), trim: new Part(), metal: new Part() })

/**
 * One flat-roofed mass: walls from z0 to z1, roof cap, a white fascia band
 * along the top of every outside edge, and grouped window panels in each
 * band of `glaze` on every outside edge at least `minEdge` long. An edge is
 * outside when a point 1.2 m beyond its middle is in none of `foot` (the
 * whole model's footprint, so walls against a neighbour stay blank); edges
 * inside the footprint get the `upper` bands instead (clerestories over a
 * lower neighbour).
 */
export type MassOpts = {
  glaze?: [number, number][]; upper?: [number, number][]; bay?: number; gap?: number; minEdge?: number
  fascia?: number; wall?: Part; roof?: Part | null; mull?: number; skip?: (a: XY, b: XY) => boolean
  /** Raise the mass by the apron's rise under it (its walls still run down to z0 = 0). */
  lift?: number
  /** Draw each band as one continuous ribbon of glass (no piers): banded facades. */
  ribbon?: boolean
  /** On the low model, pale mullions every this many metres across ribbons (a curtain wall, not a dark slab). */
  ribbonMull?: number
  /** Glaze only the outside edges this accepts (fascias still run round). */
  glazeIf?: (a: XY, b: XY) => boolean
}
export function mass(K: Kit, ring: XY[], z0: number, z1: number, foot: XY[][], detail: boolean, o: MassOpts = {}) {
  const lift = o.lift ?? 0
  if (lift) { o = { ...o, lift: 0, glaze: o.glaze?.map(([a, b]) => [a + lift, b + lift]), upper: o.upper?.map(([a, b]) => [a + lift, b + lift]) }; z1 += lift; if (z0 > 0) z0 += lift }
  const r = clean(detail ? ring : simplify(clean(ring, 0.3), 1.2), 0.3)
  if (r.length < 3 || Math.abs(area(r)) < 4) return r
  walls(o.wall ?? K.wall, r, z0, z1)
  if (o.roof !== null) cap(o.roof ?? K.roof, r, z1)
  const fascia = o.fascia ?? 0.9
  const bay = (o.bay ?? 10) * (detail ? 0.6 : 3.3), gap = o.gap ?? 1.2
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = len2(a, b)
    if (L < 0.5) continue
    const n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], m: XY = [(a[0] + b[0]) / 2 + n[0] * 1.2, (a[1] + b[1]) / 2 + n[1] * 1.2]
    const outside = !foot.some((f) => inRing(m, f))
    if (o.skip?.(a, b)) continue
    const bands = outside ? o.glaze ?? [] : o.upper ?? []
    // the fascia, standing 0.5 m proud of the roof as a parapet lip
    if ((outside || o.upper) && fascia > 0 && L >= (detail ? 1 : 12)) bandRow(K.trim, a, b, z1 - fascia, z1 + 0.5, 0.14)
    if (L < (o.minEdge ?? (detail ? 6 : 12))) continue
    if (outside && o.glazeIf && !o.glazeIf(a, b)) continue
    for (const [zb, zt] of bands) {
      if (zt <= zb) continue
      if (o.ribbon) { bandRow(K.win, a, b, zb, zt, 0.07); if (!detail && o.ribbonMull) mullions(K.trim, a, b, zb, zt, o.ribbonMull, 0.35, 0.1) }
      else panelRow(K.win, a, b, zb, zt, { bay, gap: detail ? gap * 0.8 : gap, end: 0.9 })
      if (detail && (o.mull ?? 2.4) > 0) mullions(K.trim, a, b, zb, zt, o.mull ?? 2.4, 0.14, 0.1)
    }
  }
  return r
}

/** A ring's main axis: its centroid, unit direction u along the long side, v across, and its extent along u. */
export function axisOf(ring: XY[]) {
  const r = clean(ring, 0.3), c = centroidOf(r)
  let sxx = 0, syy = 0, sxy = 0
  for (const p of r) { const dx = p[0] - c[0], dy = p[1] - c[1]; sxx += dx * dx; syy += dy * dy; sxy += dx * dy }
  const t = 0.5 * Math.atan2(2 * sxy, sxx - syy)
  let u: XY = [Math.cos(t), Math.sin(t)]
  if (u[1] < -1e-9 || (Math.abs(u[1]) <= 1e-9 && u[0] < 0)) u = [-u[0], -u[1]] // u points +y, so +off is to its left
  const v: XY = [-u[1], u[0]]
  const ss = r.map((p) => (p[0] - c[0]) * u[0] + (p[1] - c[1]) * u[1])
  return { c, u, v, s0: Math.min(...ss), s1: Math.max(...ss) }
}
export const orientedRect = (c: XY, u: XY, v: XY, L: number, w: number): XY[] => {
  const q: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [c[0] + u[0] * a * L / 2 + v[0] * b * w / 2, c[1] + u[1] * a * L / 2 + v[1] * b * w / 2])
  return area(q) < 0 ? q.reverse() : q
}
export const fits = (q: XY[], ring: XY[], m: number) => {
  const c = centroidOf(q)
  return q.every((p) => inRing(p, ring) && inRing([p[0] + Math.sign(p[0] - c[0]) * m, p[1] + Math.sign(p[1] - c[1]) * m], ring))
}
/**
 * Rooftop plant as a few big masses along the roof's spine (not a dot grid):
 * `n` blocks `size` = [length along the spine, width, height], centred
 * `off` metres off the axis, spread over the middle 70% of the roof.
 */
export function spinePlant(p: Part, ring: XY[], z: number, n: number, size: [number, number, number], off = 0) {
  const { c, u, v, s0, s1 } = axisOf(ring), [L, w, h] = size
  for (let i = 0; i < n; i++) {
    const s = s0 + (s1 - s0) * (0.15 + (0.7 * (i + 0.5)) / n)
    const q = orientedRect([c[0] + u[0] * s + v[0] * off, c[1] + u[1] * s + v[1] * off], u, v, L, w)
    if (!fits(q, ring, 2)) continue
    walls(p, q, z, z + h); cap(p, q, z + h)
  }
}
/**
 * Glazed rooflight strips along the roof's spine: at each offset in `offs`
 * a run of strips `seg` long with `gap` between, `w` wide, standing 0.6 m
 * on a pale kerb; only where a strip sits wholly on the roof.
 */
export function skyStrips(K: Kit, ring: XY[], z: number, o: { offs: number[]; seg: number; gap: number; w: number }) {
  const { c, u, v, s0, s1 } = axisOf(ring)
  for (const off of o.offs) for (let s = s0 + 6; s + o.seg < s1 - 6; s += o.seg + o.gap) {
    const q = orientedRect([c[0] + u[0] * (s + o.seg / 2) + v[0] * off, c[1] + u[1] * (s + o.seg / 2) + v[1] * off], u, v, o.seg, o.w)
    if (!fits(q, ring, 1.5)) continue
    walls(K.trim, q, z, z + 0.6); cap(K.glass, q, z + 0.6)
  }
}

/**
 * Gate stubs on a counter-clockwise outline: narrow protrusions (an edge
 * out, a short end, an edge back) where a jet bridge docks. Returns the
 * middle of each end and its outward direction.
 */
export function stubs(r: XY[], o: { minW?: number; maxW?: number; minL?: number; maxL?: number } = {}) {
  const res: { tip: XY; out: XY }[] = []
  const n = r.length
  const dir = (a: XY, b: XY): XY => { const L = len2(a, b) || 1; return [(b[0] - a[0]) / L, (b[1] - a[1]) / L] }
  for (let i = 0; i < n; i++) {
    const p0 = r[i], p1 = r[(i + 1) % n], p2 = r[(i + 2) % n], p3 = r[(i + 3) % n]
    const d0 = dir(p0, p1), d1 = dir(p1, p2), d2 = dir(p2, p3), n1: XY = [d1[1], -d1[0]]
    const w = len2(p1, p2), l0 = len2(p0, p1), l2 = len2(p2, p3)
    if (d0[0] * n1[0] + d0[1] * n1[1] > 0.85 && d2[0] * n1[0] + d2[1] * n1[1] < -0.85 && w >= (o.minW ?? 2) && w <= (o.maxW ?? 9) && Math.min(l0, l2) >= (o.minL ?? 2) && Math.max(l0, l2) <= (o.maxL ?? 25))
      res.push({ tip: [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2], out: n1 })
  }
  return res
}

/**
 * A jet bridge from a gate: a box tunnel `len` long at floor z, turned
 * `skew` degrees off the gate's outward direction. Detail: the rotunda on
 * its post at the gate end, the drive leg with its wheel post near the far
 * end, and the wider cab.
 */
export function jetBridge(p: Part, tip: XY, out: XY, z: number, len: number, skew: number, detail: boolean, _W = 3.2, _H = 3.2, avoid: XY[][] = []) {
  const line = skewLine(tip, out, len, skew)
  // keep off neighbouring OSM buildings (ground-service sheds, walkways)
  const r0 = line[1], end = line[2]
  for (let k = 0.3; k <= 1.01; k += 0.35) if (avoid.some((r) => inRing([r0[0] + (end[0] - r0[0]) * k, r0[1] + (end[1] - r0[1]) * k], r))) return
  gateBridge(p, line, z, detail)
}

/** An open canopy outside edge a->b (outside to the right): a slab `depth` deep, `t` thick at z, on posts. */
export function canopy(p: Part, a: XY, b: XY, depth: number, z: number, t: number, posts: number, detail: boolean) {
  const L = len2(a, b), d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [d[1], -d[0]]
  const q: XY[] = [a, b, [b[0] + n[0] * depth, b[1] + n[1] * depth], [a[0] + n[0] * depth, a[1] + n[1] * depth]]
  const r = area(q) < 0 ? q.slice().reverse() : q
  walls(p, r, z, z + t); cap(p, r, z + t); cap(p, r, z, false)
  if (posts <= 0) return
  const k = Math.max(1, Math.round(L / posts))
  for (let i = 0; i <= k; i++) {
    const s = 1.5 + ((L - 3) * i) / k, c: XY = [a[0] + d[0] * s + n[0] * (depth - 1.2), a[1] + d[1] * s + n[1] * (depth - 1.2)]
    if (detail) lathe(p, c[0], c[1], [[0.3, 0], [0.3, z]], 8)
    else walls(p, [[c[0] - 0.3, c[1] - 0.3], [c[0] + 0.3, c[1] - 0.3], [c[0] + 0.3, c[1] + 0.3], [c[0] - 0.3, c[1] + 0.3]], 0, z)
  }
}

/** A ground grid (metres above some datum, every `step` from x0, y0; rows by y) read bilinearly in the model frame. */
export type Ground = { x0: number; y0: number; step: number; rows: number[][] }
export function groundAt(G: Ground, x: number, y: number) {
  const fi = Math.min(G.rows.length - 1.001, Math.max(0, (y - G.y0) / G.step)), fj = Math.min(G.rows[0].length - 1.001, Math.max(0, (x - G.x0) / G.step))
  const i = Math.floor(fi), j = Math.floor(fj), a = fi - i, b = fj - j, R = G.rows
  return (R[i][j] * (1 - b) + R[i][j + 1] * b) * (1 - a) + (R[i + 1][j] * (1 - b) + R[i + 1][j + 1] * b) * a
}
export function centroidOf(r: XY[]): XY { let A = 0, cx = 0, cy = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length], c = p[0] * q[1] - q[0] * p[1]; A += c; cx += (p[0] + q[0]) * c; cy += (p[1] + q[1]) * c } return Math.abs(A) < 1e-9 ? r[0] : [cx / (3 * A), cy / (3 * A)] }

export const kitMaterials = (K: Kit, m: Record<keyof Kit, MaterialSpec>) =>
  (Object.keys(K) as (keyof Kit)[]).map((k) => ({ part: K[k], material: m[k] }))

// ---------------------------------------------------------------------------
// OSM outlines in the model frame (tools: OSM API map call, simplified 0.4 m)

/** relation/69086 */
export const B: XY[][] = [[[29.2,211.7],[-20.6,211.4],[-23.6,217.1],[-27.3,217.0],[-27.3,222.2],[-28.5,224.2],[-32.8,224.1],[-33.9,222.9],[-33.8,216.9],[-43.3,216.8],[-43.5,234.5],[-94.4,244.1],[-94.3,271.7],[-193.7,271.1],[-192.3,49.3],[-156.9,50.0],[-132.0,100.6],[-126.6,100.6],[-126.2,49.2],[-88.3,48.7],[-88.1,72.5],[-41.0,83.8],[-41.0,104.0],[-21.9,104.0],[-19.4,110.3],[42.2,110.4],[38.6,105.9],[38.9,103.1],[40.2,102.5],[41.7,102.6],[43.6,103.9],[49.8,110.4],[62.3,110.4],[58.1,105.3],[58.7,103.5],[60.6,102.7],[69.3,110.4],[82.4,110.4],[78.0,105.5],[78.5,103.6],[79.6,103.1],[81.6,103.6],[88.2,110.4],[103.9,95.0],[108.6,99.9],[137.2,71.8],[134.5,69.0],[153.3,50.5],[155.3,52.5],[163.4,44.5],[159.6,40.6],[164.5,35.8],[168.5,39.9],[173.3,35.1],[171.8,33.5],[173.7,31.6],[175.7,33.6],[210.9,-1.1],[207.3,-4.9],[219.9,-17.2],[223.3,-13.8],[229.5,-39.5],[223.4,-45.9],[229.1,-51.5],[233.7,-46.8],[237.3,-50.2],[239.5,-47.9],[238.5,-46.9],[239.5,-45.9],[266.6,-53.6],[269.4,-63.8],[277.4,-61.5],[275.5,-54.3],[278.6,-53.5],[277.2,-48.4],[294.4,-29.9],[300.9,-31.6],[301.2,-30.3],[305.0,-31.3],[306.9,-24.1],[300.4,-22.3],[301.3,-19.1],[297.0,-17.9],[290.0,6.2],[297.5,13.9],[294.2,17.1],[295.4,18.3],[291.1,22.5],[285.6,16.9],[281.7,20.7],[279.0,17.9],[282.3,14.8],[260.4,21.6],[239.4,42.4],[244.6,47.8],[237.2,55.1],[234.3,52.1],[232.9,53.4],[229.8,50.2],[208.2,71.6],[200.5,63.7],[183.2,80.8],[182.9,118.2],[184.7,118.2],[188.8,122.0],[188.3,197.2],[184.5,200.9],[182.4,200.9],[182.1,239.5],[199.3,257.3],[207.6,250.1],[242.7,285.7],[244.9,283.6],[259.2,298.3],[257.5,300.1],[282.5,307.3],[289.6,300.3],[295.8,306.7],[290.8,311.6],[291.9,312.8],[288.3,316.4],[292.3,343.4],[302.1,346.4],[300.1,354.6],[292.5,352.4],[291.4,356.9],[286.8,355.6],[272.4,373.1],[275.4,382.2],[267.0,384.7],[264.9,377.6],[261.5,378.7],[260.5,375.2],[261.4,374.9],[261.1,374.2],[235.3,368.3],[228.5,375.0],[221.5,367.8],[226.7,362.6],[224.1,359.9],[226.7,357.3],[228.5,359.1],[220.8,330.8],[218.5,333.0],[191.0,304.6],[177.3,318.0],[170.7,311.1],[184.1,298.1],[152.8,269.0],[145.4,276.3],[141.9,276.2],[125.1,258.9],[120.7,263.2],[117.0,259.3],[118.7,257.6],[115.8,254.6],[122.0,248.6],[117.7,244.2],[122.8,239.2],[122.0,238.4],[84.7,238.1],[84.6,245.0],[65.4,251.2],[65.4,253.1],[-15.5,252.5],[-15.5,236.3],[29.1,227.1]]]
/** relation/69086:inner */
export const B_IN: XY[][] = [[[50.9,144.1],[50.7,183.0],[37.6,182.9],[37.7,144.0]],[[106.2,232.6],[84.7,232.4],[84.7,227.6],[59.8,227.4],[59.8,219.6],[34.9,219.4],[34.9,211.8],[83.6,212.1],[83.6,216.8],[100.1,216.9],[116.1,232.6]]]
/** way/706128649 */
export const A: XY[][] = [[[-187.0,-73.2],[-186.7,-85.2],[-120.5,-85.4],[-108.2,-84.6],[-77.8,-84.1],[-62.2,-99.7],[-55.7,-100.2],[-49.8,-101.9],[-44.1,-104.5],[-38.8,-107.9],[18.6,-164.6],[15.1,-170.8],[86.7,-241.5],[94.6,-236.7],[104.8,-246.8],[96.7,-255.1],[109.5,-267.7],[100.5,-276.9],[104.4,-280.8],[113.4,-271.6],[129.4,-287.4],[137.5,-279.1],[147.2,-288.7],[139.1,-297.0],[152.6,-310.3],[143.6,-319.6],[147.0,-322.9],[156.0,-313.7],[171.9,-329.4],[180.0,-321.1],[189.8,-330.7],[181.7,-339.0],[201.9,-359.0],[192.9,-368.1],[194.4,-370.0],[197.8,-373.0],[206.8,-363.9],[223.2,-380.0],[231.3,-371.7],[240.7,-381.1],[232.7,-389.4],[242.3,-398.9],[233.5,-407.9],[235.0,-409.4],[234.7,-409.8],[238.0,-412.4],[242.0,-408.3],[244.7,-411.0],[245.8,-409.9],[243.1,-407.2],[246.8,-403.4],[302.9,-458.8],[305.4,-456.2],[308.1,-458.8],[308.2,-475.5],[303.7,-475.5],[306.7,-489.0],[311.4,-488.9],[311.5,-499.5],[307.4,-499.5],[307.5,-515.8],[304.0,-515.9],[305.3,-524.0],[307.2,-528.8],[311.7,-528.7],[311.8,-538.9],[307.7,-539.0],[307.8,-555.5],[304.6,-555.6],[305.7,-563.7],[307.7,-568.9],[312.3,-568.8],[312.4,-579.1],[307.9,-579.1],[308.0,-595.9],[304.7,-595.9],[306.1,-604.0],[307.9,-609.5],[308.0,-635.6],[305.0,-635.6],[306.4,-644.9],[308.2,-649.6],[308.4,-675.7],[304.9,-675.7],[305.2,-679.7],[308.6,-689.4],[308.8,-715.8],[305.0,-715.8],[306.8,-724.4],[308.9,-728.9],[313.0,-728.8],[313.0,-739.4],[309.2,-739.5],[309.3,-755.5],[305.6,-755.6],[307.2,-764.7],[309.0,-769.0],[313.2,-768.9],[313.3,-778.9],[309.5,-778.9],[309.6,-795.8],[330.8,-795.6],[328.5,-438.8],[325.2,-435.3],[329.3,-431.1],[317.9,-419.9],[329.4,-408.1],[320.1,-399.0],[325.5,-393.5],[302.8,-371.1],[297.8,-376.2],[284.3,-363.0],[282.7,-364.7],[279.4,-361.5],[270.4,-370.7],[261.3,-361.8],[252.9,-370.5],[242.5,-360.3],[251.3,-351.2],[234.3,-334.9],[242.4,-326.5],[241.0,-325.0],[238.0,-322.1],[234.4,-325.8],[224.6,-316.1],[223.2,-317.4],[233.1,-327.1],[229.8,-330.5],[210.2,-311.1],[203.0,-318.5],[193.2,-308.9],[200.7,-301.2],[187.0,-287.8],[196.0,-278.6],[191.7,-274.3],[182.6,-283.6],[167.8,-268.9],[161.5,-275.4],[151.4,-265.5],[157.9,-258.8],[144.2,-245.3],[153.3,-236.0],[149.4,-232.2],[140.2,-241.7],[124.8,-226.5],[117.0,-234.6],[107.2,-224.9],[115.1,-216.8],[102.4,-204.3],[111.6,-194.9],[107.1,-190.6],[98.0,-199.9],[58.6,-161.1],[68.2,-151.3],[64.5,-147.6],[55.3,-157.0],[41.0,-142.8],[33.6,-150.3],[24.3,-141.1],[31.7,-133.6],[18.1,-120.2],[26.9,-111.2],[22.4,-106.7],[13.8,-115.5],[-1.3,-100.6],[-8.3,-107.8],[-17.5,-98.7],[-10.6,-91.6],[-24.2,-78.3],[-15.4,-69.3],[-20.2,-64.6],[-28.8,-73.4],[-43.3,-59.1],[-44.9,-60.7],[-54.4,-51.3],[-53.6,-50.4],[-59.1,-45.0],[-61.1,79.2],[-88.1,72.5],[-88.3,48.7],[-126.2,49.2],[-126.6,100.6],[-132.0,100.6],[-156.9,50.0],[-192.3,49.3],[-191.6,-73.2]]]
/** way/50084049 */
export const AP: XY[][] = [[[7.5,-201.0],[6.9,-197.1],[22.8,-180.9],[13.9,-172.1],[18.6,-164.6],[-38.8,-107.9],[-44.1,-104.5],[-49.8,-101.9],[-55.7,-100.2],[-62.2,-99.7],[-68.4,-99.6],[-80.6,-103.6],[-86.1,-106.7],[-95.3,-115.4],[-98.9,-120.7],[-101.5,-126.5],[-103.4,-132.9],[-104.0,-138.9],[-103.3,-217.2],[-107.6,-217.4],[-105.9,-555.6],[-132.4,-555.8],[-132.3,-571.1],[-137.2,-571.2],[-137.2,-583.1],[-132.2,-583.0],[-132.0,-620.6],[-137.1,-620.6],[-137.1,-632.6],[-131.9,-632.6],[-131.8,-664.7],[-137.5,-664.8],[-137.5,-673.3],[-131.6,-673.3],[-131.6,-688.7],[-104.7,-688.4],[-104.7,-864.8],[-61.8,-863.9],[-61.9,-855.3],[-79.0,-855.5],[-78.8,-799.5],[-62.0,-799.4],[-62.0,-789.7],[-78.9,-789.9],[-79.6,-713.5],[-62.4,-713.2],[-62.5,-703.7],[-79.7,-703.6],[-79.7,-626.8],[-62.9,-626.7],[-63.0,-617.1],[-79.7,-617.5],[-80.0,-540.9],[-63.3,-540.8],[-63.3,-531.1],[-80.0,-531.3],[-80.5,-454.8],[-63.7,-455.0],[-63.8,-446.1],[-80.6,-446.3],[-81.0,-382.7],[-64.1,-383.2],[-63.9,-374.3],[-80.7,-374.2],[-82.0,-295.6],[-80.4,-282.4],[-77.9,-272.0],[-74.4,-261.8],[-67.5,-248.6],[-61.9,-240.1],[-55.4,-232.3],[-48.2,-225.2],[-40.3,-218.9],[-31.8,-213.5],[-22.8,-208.9],[-13.4,-205.3],[-3.6,-202.7]]]
/** way/34852264 */
export const C: XY[][] = [[[23.4,496.1],[-34.4,431.4],[-62.2,431.0],[-62.0,470.4],[-60.7,503.0],[108.8,676.3],[94.4,690.7],[60.2,656.1],[63.4,652.8],[37.7,628.0],[9.7,597.9],[6.9,600.5],[-77.8,513.0],[-78.3,431.1],[-182.2,429.9],[-182.1,420.3],[-181.3,420.3],[-181.1,392.3],[-193.6,392.3],[-193.7,271.1],[-94.3,271.7],[-94.4,298.4],[-72.7,298.4],[-72.5,341.3],[-69.0,341.3],[-59.8,351.9],[-63.1,362.0],[-61.0,364.4],[-53.5,357.8],[-50.7,360.9],[-58.2,367.5],[-48.1,379.1],[-53.5,383.8],[-32.4,407.5],[-25.4,401.2],[-19.4,408.0],[-14.3,403.5],[-11.7,406.4],[-16.8,411.1],[-7.1,422.0],[-13.9,428.1],[6.9,451.3],[13.5,445.4],[20.1,452.9],[25.5,448.0],[28.1,450.9],[22.8,455.6],[35.4,469.7],[30.8,473.9],[28.9,471.7],[25.9,474.4],[36.0,485.8],[44.1,489.2],[71.8,520.2],[81.2,511.7],[83.2,513.9],[77.7,518.8],[86.9,529.1],[82.5,533.1],[108.6,562.4],[112.4,559.0],[121.2,568.8],[131.0,559.9],[133.6,562.8],[119.9,575.2],[125.9,581.9],[122.1,585.4],[40.8,494.3],[33.4,490.5],[31.7,488.6]]]
/** way/572103110 */
export const AP2: XY[][] = [[[-103.3,-217.2],[-104.0,-138.9],[-103.4,-132.9],[-101.5,-126.5],[-98.9,-120.7],[-95.3,-115.4],[-86.1,-106.7],[-80.6,-103.6],[-74.7,-101.3],[-68.4,-99.6],[-62.2,-99.7],[-77.8,-84.1],[-108.2,-84.6],[-120.5,-85.4],[-121.3,-174.7],[-108.1,-175.7],[-107.6,-217.4]]]
/** way/285430181 */
export const AP3: XY[][] = [[[-120.5,-85.4],[-186.7,-85.2],[-188.1,-174.9],[-140.0,-175.5],[-121.3,-174.7]]]
/** way/572153980 */
export const S1: XY[][] = [[[-63.7,-455.0],[-46.4,-454.6],[-46.4,-451.9],[-41.4,-451.8],[-41.5,-447.8],[-46.3,-447.9],[-46.4,-443.9],[-63.9,-444.3]]]
/** way/572153982 */
export const S2: XY[][] = [[[-64.1,-383.2],[-46.6,-383.1],[-46.6,-379.9],[-41.4,-379.9],[-41.4,-375.8],[-46.4,-375.8],[-46.4,-372.4],[-64.0,-372.5]]]
/** way/572174939 */
export const S3: XY[][] = [[[-61.9,-855.3],[-61.8,-863.9],[-44.6,-863.8],[-44.6,-861.0],[-39.4,-861.0],[-39.4,-857.1],[-44.6,-857.2],[-44.6,-853.8],[-61.9,-853.9]]]
/** way/572174940 */
export const S4: XY[][] = [[[-62.0,-789.7],[-62.0,-799.4],[-44.2,-799.4],[-44.2,-796.6],[-39.6,-796.5],[-39.6,-792.8],[-44.2,-792.8],[-44.2,-788.9],[-62.0,-788.9]]]
/** way/572174941 */
export const S5: XY[][] = [[[-62.4,-713.2],[-45.3,-713.0],[-45.3,-710.0],[-39.8,-710.0],[-39.8,-706.3],[-45.2,-706.4],[-45.2,-702.7],[-62.5,-702.9]]]
/** way/572174942 */
export const S6: XY[][] = [[[-62.9,-626.7],[-45.5,-626.6],[-45.5,-624.5],[-40.3,-624.5],[-40.3,-620.2],[-45.6,-620.2],[-45.7,-616.4],[-63.0,-616.5]]]
/** way/572174943 */
export const S7: XY[][] = [[[-63.3,-540.8],[-45.8,-540.7],[-45.8,-538.2],[-41.1,-538.1],[-41.1,-534.1],[-46.0,-534.1],[-46.0,-530.4],[-63.4,-530.5]]]

// ---------------------------------------------------------------------------
// Frankfurt Terminal 1

/** Mapterhorn ground (m above the table's lowest point), 5x5-median smoothed, every 50 m from x -900, y -900: GROUND[row by y][col by x]. */
export const GROUND = { x0: -900, y0: -900, step: 50, rows: [[4.3,4.3,4.3,4.1,4.1,4.1,4.9,4.9,4.9,4.3,4.3,4.0,4.0,4.0,4.0,4.0,3.9,3.9,4.0,3.9,3.8,3.8,3.6,3.2,2.8,2.7,2.6,2.3,2.1,2.1,1.9,1.8,1.8,2.0,2.3,2.4,2.4],[4.4,4.3,4.3,4.2,4.2,4.2,4.7,4.7,4.8,4.5,4.4,4.2,4.2,4.0,4.0,4.0,3.9,4.0,4.0,3.9,3.8,3.8,3.5,3.2,2.9,2.8,2.6,2.4,2.2,2.1,2.0,1.9,1.9,2.0,2.3,2.3,2.4],[4.4,4.3,4.3,4.2,4.2,4.3,4.6,4.6,4.9,4.6,4.6,4.2,4.2,4.0,4.0,4.0,4.0,4.0,4.0,3.9,3.8,3.8,3.5,3.1,3.0,2.8,2.6,2.5,2.3,2.1,2.1,2.0,2.0,2.2,2.3,2.3,2.4],[4.4,4.3,4.3,4.3,4.4,4.6,4.7,4.7,5.1,5.0,4.9,4.3,4.3,4.1,4.2,4.1,4.1,4.1,4.1,4.0,3.9,3.9,3.6,3.2,3.1,2.9,2.8,2.6,2.4,2.3,2.1,2.1,2.1,2.3,2.4,2.4,2.4],[4.3,4.3,4.3,4.3,4.6,4.7,4.8,4.7,5.1,5.0,5.0,4.8,4.8,4.3,4.4,4.2,4.1,4.1,4.1,4.0,3.9,3.9,3.6,3.2,3.1,3.0,2.9,2.8,2.6,2.4,2.4,2.4,2.4,2.4,2.4,2.5,2.6],[4.4,4.4,4.4,4.5,4.8,4.8,4.9,4.8,5.1,5.1,5.1,5.0,5.0,4.5,4.4,4.3,4.1,4.1,4.1,4.0,4.0,4.0,3.6,3.3,3.1,3.1,3.0,2.9,2.8,2.6,2.6,2.5,2.5,2.6,2.7,2.7,2.7],[4.4,4.4,4.6,4.7,4.8,5.1,5.1,5.1,5.2,5.1,5.1,5.1,5.1,4.9,4.4,4.3,4.2,4.1,4.1,4.0,4.0,4.0,3.6,3.3,3.2,3.1,3.1,3.0,2.9,2.8,2.8,2.7,2.8,2.8,2.8,2.8,2.8],[4.4,4.8,4.8,4.9,5.0,5.1,5.1,5.2,5.3,5.2,5.2,5.2,5.1,5.0,4.6,4.4,4.3,4.1,4.1,4.0,4.0,4.0,3.6,3.3,3.3,3.2,3.2,3.2,3.0,3.0,3.0,2.9,2.9,3.0,2.9,2.8,2.9],[5.1,5.1,5.1,5.1,5.1,5.1,5.1,5.3,5.4,5.3,5.1,5.1,5.0,4.9,4.9,4.5,4.3,4.1,4.1,4.0,4.0,4.0,3.7,3.4,3.3,3.3,3.3,3.3,3.3,3.2,3.2,3.2,3.2,3.2,3.2,3.2,3.1],[5.1,5.1,5.1,5.1,5.1,5.1,5.1,5.3,5.3,5.3,5.0,5.1,4.9,4.9,4.9,4.8,4.4,4.1,4.1,4.1,4.0,4.0,4.0,3.5,3.4,3.4,3.4,3.5,3.5,3.5,3.5,3.5,3.5,3.4,3.4,3.3,3.3],[5.2,5.2,5.2,5.3,5.3,5.2,5.1,5.2,5.2,5.2,4.9,5.1,4.9,4.9,4.9,4.9,4.6,4.4,4.1,4.1,4.1,4.1,4.0,3.7,3.6,3.5,3.5,3.7,3.8,3.8,3.8,3.6,3.6,3.6,3.6,3.6,3.6],[5.3,5.3,5.3,5.3,5.3,5.3,5.1,5.1,4.9,4.9,4.9,4.9,4.9,4.9,4.9,4.9,4.6,4.6,4.5,4.3,4.3,4.3,4.0,3.8,3.8,3.8,3.8,3.9,4.1,4.0,4.0,3.9,3.9,3.8,3.9,3.8,3.9],[5.4,5.5,5.4,5.4,5.4,5.3,5.1,5.1,4.7,4.7,4.9,4.9,4.9,4.9,4.8,4.8,4.6,4.6,4.6,4.6,4.5,4.4,4.3,4.0,4.0,3.9,3.9,4.1,4.1,4.1,4.1,4.0,4.0,3.9,4.0,4.0,4.1],[5.6,5.6,5.6,5.5,5.5,5.4,5.3,5.2,4.9,4.9,4.9,5.0,4.9,5.0,4.8,4.7,4.6,4.6,4.6,4.7,4.7,4.6,4.5,4.2,4.1,4.1,4.1,4.2,4.2,4.1,4.1,4.0,4.0,4.0,4.1,4.2,4.5],[5.8,5.8,5.7,5.6,5.6,5.6,5.4,5.2,5.1,4.9,5.1,5.1,5.1,5.1,5.0,4.8,4.7,4.8,4.8,4.8,4.8,4.7,4.6,4.4,4.3,4.2,4.3,4.3,4.3,4.1,4.1,4.1,4.1,4.1,4.5,4.5,4.7],[6.1,6.0,5.8,5.7,5.7,5.6,5.4,5.3,5.2,5.1,5.1,5.1,5.1,5.1,5.1,5.0,5.0,4.9,4.9,4.9,4.8,4.8,4.6,4.5,4.5,4.4,4.4,4.5,4.5,4.4,4.1,4.1,4.2,4.2,4.6,4.7,4.7],[6.1,6.1,6.1,5.9,5.7,5.7,5.6,5.4,5.3,5.2,5.2,5.1,5.1,5.1,5.3,5.1,5.0,5.0,4.9,4.9,4.9,4.8,4.7,4.6,4.6,4.5,4.5,4.6,4.6,4.5,4.4,4.4,4.4,4.5,4.7,4.8,5.0],[6.2,6.1,6.1,6.1,5.9,5.9,5.8,5.6,5.4,5.3,5.3,5.2,5.1,5.1,5.3,5.2,5.2,5.1,5.0,5.0,4.9,4.8,4.8,4.6,4.7,4.6,4.6,4.8,4.8,4.7,4.5,4.5,4.5,4.6,4.9,5.0,5.1],[6.4,6.3,6.2,6.1,6.1,6.0,6.0,6.0,5.8,5.5,5.3,5.2,5.3,5.3,5.5,5.7,5.7,5.1,5.1,5.0,5.0,4.8,4.8,4.7,4.8,4.8,4.8,4.9,4.9,4.8,4.7,4.7,4.7,4.8,5.0,5.1,5.1],[6.7,6.5,6.5,6.3,6.2,6.1,6.1,6.1,6.0,5.8,5.4,5.2,5.3,5.2,5.5,6.7,6.8,5.3,5.2,5.1,5.0,5.0,4.8,4.8,4.8,4.8,5.0,5.0,5.0,4.9,4.9,4.8,4.9,4.9,5.1,5.2,5.3],[6.8,6.7,6.6,6.4,6.3,6.3,6.3,6.2,6.1,6.0,5.5,5.2,5.2,5.1,5.5,7.5,8.1,5.5,5.3,5.3,5.1,5.0,5.0,4.9,4.9,4.9,5.0,5.1,5.1,5.1,5.0,5.0,5.1,5.1,5.2,5.3,5.4],[7.0,6.8,6.7,6.5,6.4,6.3,6.3,6.3,6.2,6.1,5.8,5.2,5.2,5.2,5.5,7.9,8.1,5.6,5.4,5.3,5.3,5.2,5.0,5.0,5.0,5.0,5.1,5.2,5.3,5.3,5.1,5.2,5.4,5.3,5.4,5.4,5.4],[7.0,7.0,6.9,6.6,6.5,6.4,6.4,6.4,6.3,6.2,6.0,5.3,5.3,5.3,5.8,7.9,8.1,5.8,5.4,5.4,5.4,5.3,5.3,5.1,5.1,5.1,5.3,5.4,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.5,5.6],[7.1,7.1,6.9,6.7,6.6,6.5,6.5,6.5,6.5,6.3,6.0,5.3,5.3,5.3,5.8,7.5,7.9,5.7,5.4,5.4,5.4,5.4,5.4,5.3,5.3,5.4,5.5,5.6,5.6,5.6,5.6,5.6,5.6,5.5,5.6,5.6,5.6],[7.2,7.2,7.1,6.9,6.7,6.6,6.7,6.7,6.6,6.5,6.3,5.3,5.4,5.4,5.5,5.8,6.5,5.6,5.5,5.5,5.6,5.6,5.6,5.5,5.5,5.6,5.6,5.8,5.8,5.8,5.8,5.7,5.8,5.7,5.9,5.8,5.9],[7.3,7.3,7.2,7.0,6.9,6.8,6.7,6.7,6.7,6.7,6.3,5.3,5.3,5.4,5.4,5.5,5.6,5.6,5.6,5.6,5.6,5.8,5.8,5.8,5.8,5.8,5.9,5.9,5.9,5.9,6.0,5.9,6.0,6.0,6.1,6.0,6.1],[7.5,7.4,7.3,7.1,6.9,6.9,6.8,6.8,6.8,6.8,6.3,5.3,5.3,5.4,5.4,5.6,5.6,5.6,5.7,5.8,5.9,6.0,6.0,6.0,5.9,6.0,6.0,6.0,6.0,6.0,6.3,6.1,6.3,6.2,6.1,6.1,6.1],[7.6,7.4,7.3,7.3,7.0,6.9,6.9,6.9,6.9,7.0,6.3,5.9,5.9,5.9,5.5,5.6,5.8,5.8,5.8,6.0,6.1,6.4,6.4,6.4,6.3,6.1,6.1,6.1,6.1,6.3,6.3,6.3,6.3,6.2,6.2,6.1,6.2],[7.5,7.4,7.3,7.3,7.0,6.9,6.9,6.9,6.9,7.0,6.9,6.3,6.2,6.2,5.6,5.6,5.8,5.8,5.9,6.1,6.4,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.5,6.4,6.3,6.3,6.2,6.3,6.2,6.3],[7.4,7.4,7.4,7.3,7.1,7.0,7.0,7.0,6.9,7.1,7.1,6.8,6.2,6.2,5.6,5.9,5.9,5.9,6.1,6.2,6.4,6.5,6.6,6.6,6.6,6.6,6.7,6.8,6.8,6.6,6.5,6.3,6.4,6.3,6.3,6.4,6.4],[7.9,7.9,7.7,7.4,7.3,7.1,7.1,7.1,7.0,7.1,7.1,7.0,6.8,7.0,6.3,6.2,6.2,6.0,6.1,6.4,6.5,6.6,6.6,6.7,6.7,6.8,6.9,7.0,6.9,6.8,6.6,6.5,6.5,6.4,6.4,6.5,6.5],[7.9,7.9,7.9,7.7,7.4,7.2,7.2,7.1,7.1,7.1,7.1,7.1,7.0,7.1,7.0,6.6,6.5,6.3,6.4,6.6,6.6,6.8,6.8,6.9,6.9,6.9,7.0,7.0,7.0,7.0,6.9,6.7,6.6,6.5,6.6,6.7,6.7],[7.9,7.9,7.9,7.7,7.6,7.5,7.5,7.4,7.2,7.1,7.4,7.1,7.0,7.4,7.1,7.0,7.0,6.6,6.6,6.8,6.9,6.9,6.9,7.0,7.0,7.1,7.1,7.1,7.1,7.0,7.0,6.9,6.9,6.8,6.8,6.8,6.8],[8.0,8.0,8.0,8.0,8.0,7.7,7.8,7.6,7.5,7.4,7.4,7.1,7.7,8.0,8.0,7.5,7.4,7.1,6.9,7.1,7.1,7.1,7.1,7.1,7.1,7.2,7.1,7.1,7.1,7.0,7.0,7.0,7.0,7.0,6.9,6.9,6.9],[8.0,8.0,8.0,8.0,8.0,7.9,7.9,7.9,7.8,7.5,7.5,7.5,8.0,8.1,8.2,8.1,7.6,7.4,7.3,7.3,7.2,7.1,7.2,7.1,7.1,7.2,7.2,7.1,7.1,7.0,7.0,7.1,7.1,7.1,7.1,7.0,7.0],[8.0,8.0,8.0,8.0,8.1,8.1,8.0,8.0,8.0,7.8,7.7,7.8,8.4,8.4,8.4,8.2,8.1,7.5,7.3,7.3,7.3,7.2,7.3,7.2,7.2,7.2,7.2,7.1,7.1,7.0,7.0,7.1,7.2,7.2,7.2,7.1,7.0],[8.0,8.0,8.0,8.0,8.2,8.2,8.1,8.1,8.1,8.0,7.9,8.1,8.6,8.4,8.4,8.4,8.2,7.8,7.4,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.1,7.1,7.0,7.0,7.1,7.3,7.3,7.2,7.2,7.1]] }

export const ANCHOR = { lng: 8.5704683, lat: 50.0488075 }
export const BEARING = 70

/** Frankfurt colours (photos, pulled to the palette). */
export const FRA: Record<keyof Kit, MaterialSpec> = {
  roof: finish('fra-roof', 0x979ca1),
  wall: finish('fra-t1-panel', 0xe6e2da),
  win: { name: 'window', color: 0x71879a, roughness: 0.35 },
  glass: PALETTE.glass,
  trim: PALETTE.trim,
  metal: finish('fra-metal-grey', 0xb4b9bd, 0.6),
}

const HALL_X = -33 // the hall's airside face; landside at x = -165
/** Neighbouring OSM buildings the jet bridges keep off: way/232182805 (a shed by Pier C), way/554503611 (a walkway by Pier B's north-east head). */
const AVOID: XY[][] = [[[-38, 519], [-7, 519], [-7, 552], [-38, 552]], [[293, 352], [316, 352], [316, 391], [293, 391]]]

export function build(detail: boolean) {
  const K = newKit()
  const S = [S1, S2, S3, S4, S5, S6, S7].map((s) => s[0])
  const foot = [B[0], A[0], AP[0], C[0], AP2[0], AP3[0], ...S]
  // the apron rises about 7 m from Pier C (east) to A-Plus (west): each mass
  // stands its roof on the ground under its middle, walls running down to 0
  const G0 = Math.min(...foot.flat().map((p) => groundAt(GROUND, p[0], p[1])))
  const up = (r: XY[]) => { const c = centroidOf(clean(r, 0.3)); return groundAt(GROUND, c[0], c[1]) - G0 }
  const M = (r: XY[], z0: number, z1: number, o: MassOpts = {}) => mass(K, r, z0, z1, foot, detail, { lift: up(r), ...o })
  const HALL: MassOpts = { glaze: [[1.2, 6.2], [8.2, 15.6]], fascia: 1.4, bay: 11 }

  // --- the main hall (Halls A, B, C), 18 m, with the office slab on its landside half
  const halls = [clip(A[0], 1, 0, HALL_X), clip(B[0], 1, 0, HALL_X), clip(C[0], 1, 0, HALL_X)].map((r) => clean(r, 0.3))
  for (const h of halls) {
    const lh = up(h)
    M(h, 0, 18, HALL)
    // rooflight strips along the hall's airside half, and a few big plant blocks
    for (const x of [-82, -58]) for (let y = -95; y < 400; y += 46) {
      const q = orientedRect([x, y + 18], [0, 1], [-1, 0], 36, 6)
      if (fits(q, h, 1.5)) { walls(K.trim, q, 18 + lh, 18.6 + lh); cap(K.glass, q, 18.6 + lh) }
    }
    for (let y = -60; y < 400; y += 120) { const q = orientedRect([-45, y], [0, 1], [-1, 0], 24, 9); if (fits(q, h, 2)) { walls(K.metal, q, 18 + lh, 21.2 + lh); cap(K.metal, q, 21.2 + lh) } }
    const slab = clean(clipBox(h, -151, -95, -101, 395), 0.3)
    if (slab.length >= 3) {
      M(slab, 18, 33, { upper: [[19.6, 25.4], [26.8, 32]], fascia: 1.0, bay: 12, lift: lh })
      // its roof plant, on this hall's part of the slab at this hall's lift
      const ys = slab.map((p) => p[1])
      spinePlant(K.metal, slab, 33 + lh, Math.max(1, Math.round((Math.max(...ys) - Math.min(...ys)) / 120)), [34, 14, 3.6])
    }
    // the departures canopy along the landside curb
    for (let i = 0; i < h.length; i++) {
      const a = h[i], b = h[(i + 1) % h.length]
      if (a[0] < -160 && b[0] < -160 && len2(a, b) > 20) canopy(K.trim, a, b, 8, 12 + lh, 0.9, detail ? 9 : 0, detail)
    }
  }

  // --- Pier B: the banded centre block, the arms and the tiered heads
  const pierB = clip(B[0], -1, 0, -HALL_X)
  const [centre, arms] = split(pierB, 1, 0, 178)
  // the centre block's bold bands: three broad ribbons of dark glass between white spandrels
  const BANDS: [number, number][] = [[3.2, 6.8], [8.8, 12.4], [14.4, 18]]
  M(centre, 0, 21, { glaze: BANDS, upper: [[15.4, 18]], fascia: 1.4, ribbon: true, minEdge: detail ? 4 : 8 })
  for (const w of B_IN) cap(K.glass, clean(w, 0.3), 21.06 + up(centre))
  const [neHead, rest] = split(arms, -0.7071, -0.7071, -357)
  const [seHead, armsOnly] = split(rest, -0.577, 0.816, -159)
  M(armsOnly, 0, 15, { glaze: [[4.4, 7.8], [9.4, 12.8]], fascia: 1.2, ribbon: true })
  for (const hd of [neHead, seHead]) {
    const lh = up(hd)
    const r = M(hd, 0, 12, { glaze: [[3.4, 6.8], [8.2, 10.8]], fascia: 1.2, ribbon: true, minEdge: detail ? 4 : 6, lift: lh })
    if (r.length >= 3) M(inset(r, 9), 12, 16.5, { upper: [[12.8, 15.4]], fascia: 1.0, ribbon: true, minEdge: 4, lift: lh })
  }
  spinePlant(K.metal, centre, 21 + up(centre), 2, [18, 9, 3])

  // --- Pier A (Pier Z on its upper level) and its one-storey south-west arm
  const pierA = clip(A[0], -1, 0, -HALL_X)
  const [armSW, pierAZ] = split(pierA, 0, 1, -470)
  M(pierAZ, 0, 19, { glaze: [[4.4, 10.4], [12, 17.4]], fascia: 1.2, bay: 10 })
  M(armSW, 0, 6, { glaze: [[1.2, 4.6]], fascia: 0.7, bay: 8 })
  spinePlant(K.metal, pierAZ, 19 + up(pierAZ), 4, [22, 8, 2.8])

  // --- A-Plus: a pale base, the tall curtain wall, the set-back grey top storey
  // A-Plus's long curtain walls lean outward (1.8 m over their height); its short edges are plain glass
  const lAP = up(AP[0])
  M(AP[0], 0, 17, { glaze: [[5.6, 16.4]], fascia: 0.8, bay: 14, gap: 0.8, mull: 3, glazeIf: (a, b) => len2(a, b) < 25 })
  {
    const r = clean(detail ? AP[0] : simplify(clean(AP[0], 0.3), 1.2), 0.3), z0 = 5.6 + lAP, z1 = 16.8 + lAP
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = len2(a, b)
      if (L < 25) continue
      const n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], m: XY = [(a[0] + b[0]) / 2 + n[0] * 1.2, (a[1] + b[1]) / 2 + n[1] * 1.2]
      if (foot.some((f) => inRing(m, f))) continue
      const A2: XY = [a[0] + n[0] * 1.8, a[1] + n[1] * 1.8], B2: XY = [b[0] + n[0] * 1.8, b[1] + n[1] * 1.8]
      K.win.quad([a[0] + n[0] * 0.05, a[1] + n[1] * 0.05, z0], [b[0] + n[0] * 0.05, b[1] + n[1] * 0.05, z0], [B2[0], B2[1], z1], [A2[0], A2[1], z1])
      K.trim.quad([A2[0], A2[1], z1], [B2[0], B2[1], z1], [b[0], b[1], z1], [a[0], a[1], z1])
      K.trim.quad([A2[0], A2[1], z1 - 0.7], [B2[0], B2[1], z1 - 0.7], [B2[0], B2[1], z1], [A2[0], A2[1], z1])
      if (detail) for (let k = 1; k < Math.round(L / 3.2); k++) {
        const t = k / Math.round(L / 3.2), P = (zz: number, d: number): V3 => [a[0] + (b[0] - a[0]) * t + n[0] * d, a[1] + (b[1] - a[1]) * t + n[1] * d, zz]
        const e: XY = [(b[0] - a[0]) / L * 0.08, (b[1] - a[1]) / L * 0.08]
        K.trim.quad([P(z0, 0.15)[0] - e[0], P(z0, 0.15)[1] - e[1], z0], [P(z0, 0.15)[0] + e[0], P(z0, 0.15)[1] + e[1], z0], [P(z1, 1.9)[0] + e[0], P(z1, 1.9)[1] + e[1], z1], [P(z1, 1.9)[0] - e[0], P(z1, 1.9)[1] - e[1], z1])
      }
    }
  }
  M(AP2[0], 0, 17, { glaze: [[5.6, 16.4]], fascia: 0.6, bay: 12, gap: 0.8 })
  M(AP3[0], 0, 18, { glaze: [[1.2, 6.2], [8.2, 15.6]], fascia: 1.2 })
  const ys = AP[0].map((p) => p[1]), xs = AP[0].filter((p) => p[1] < -300).map((p) => p[0])
  const top = clean(clipBox(AP[0], Math.min(...xs) + 3, Math.min(...ys) + 3, Math.max(...xs) - 3, -170), 0.3)
  M(top, 17, 22, { wall: K.metal, upper: [], fascia: 0.7, lift: up(AP[0]) })
  spinePlant(K.metal, top, 22 + lAP, 5, [30, 9, 2.6])
  for (const s of S) M(s, 0, 14, { glaze: [[4.4, 12.4]], fascia: 0.8, minEdge: 5, bay: 6 })

  // --- Pier C
  const pierC = clip(C[0], -1, 0, -HALL_X)
  M(pierC, 0, 15, { glaze: [[4.4, 12.2]], fascia: 1.1 })
  spinePlant(K.metal, pierC, 15 + up(pierC), 3, [20, 7, 2.6])

  // --- jet bridges on the gate stubs
  let n = 0
  for (const r of [pierB, pierA, pierC, AP[0], ...S]) for (const g of stubs(clean(r, 0.3), { maxW: 12, maxL: 18 })) {
    jetBridge(K.metal, g.tip, g.out, 4.8 + groundAt(GROUND, g.tip[0], g.tip[1]) - G0, detail ? 16 : 15, (n++ % 2 ? 1 : -1) * 18, detail, 3.2, 3.2, AVOID)
  }
  if (import.meta.main) console.log('jet bridges', n)
  return kitMaterials(K, FRA)
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 41.7 }
  await writeModel('frankfurt-airport-terminal-1.glb', 'Frankfurt Airport Terminal 1', build(false), { ...o, maxTris: 8000, maxBytes: 256_000 })
  await writeModel('frankfurt-airport-terminal-1.detail.glb', 'Frankfurt Airport Terminal 1', build(true), { ...o, maxTris: 40_000, maxBytes: 1_572_864 })
}
