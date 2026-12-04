/**
 * Daniel K. Inouye International Airport (HNL), Honolulu: Terminal 2, the
 * 1962 Overseas Terminal — procedural, CC0-1.0.
 *
 *   bun generators/hnl-airport-terminal-2.ts
 *
 * Also the kit the other two HNL models import (`hnl-airport-terminal-1`,
 * `hnl-airport-concourses`): the site frame, gate positions, open-sided
 * walkways, jet bridges placed from OSM parking positions, palms and
 * shade trees, and a writer. Importing this file builds nothing.
 *
 * Frame. All three HNL models share one site frame: x along bearing 99.1°
 * (the terminal frontage), y towards 9.1°, z up, metres, so each is placed
 * at bearing 9.1. The frame's origin is (-157.9225, 21.3335); every model is
 * shifted so its anchor (the centre of its OSM outlines' bounding box) is
 * the origin. Heights are above the apron, which is flat to within 0.5 m
 * across the site (NOAA lidar, Mapterhorn terrain).
 *
 * Terminal 2 here is the headhouse (way/218427585 and its building:parts),
 * the curbside canopy (way/1003725993), the elevated departures roadway
 * deck in front of it, the old control tower, the three bridges from the
 * garage, the Central Concourse (way/222114269) with its V-shaped arms, and
 * the Hawaiian, Japanese and Chinese cultural gardens between them
 * (leisure=garden way/67393901). Not here: the parking garage, the T1
 * garage, the new control tower.
 *
 * Sources. Every outline is OSM (© OpenStreetMap contributors, ODbL),
 * fetched 2026-12, turned into the site frame unchanged. Heights are from
 * NOAA lidar (HI_NOAAMauiOahu_2_B20, flown 2020, 1 m first-return DSM,
 * minus the apron at 5.0 m), measured inside each OSM part:
 * - curb pavilions: eighteen square check-in pavilions along the curb
 *   (x 38..567, y -74..-86), flat roofs at 12.1 m, each with a hipped glass
 *   lantern 9 m square rising to 15.1 m (lidar profiles; teal glass in
 *   Commons "HNL Terminal.jpg", KeithH 2005, and "HNLdepartures.jpg",
 *   Glenn Cando 2007). Between them low links at 7.8 m.
 * - lobby blocks (way/478886070, way/478886073): 14.0 m, a 15.3 m clerestory
 *   strip along their front; the two middle bays (x 216..276, 325..384) are
 *   barrel vaults springing at 11.4 m and rising to 13.2 m.
 * - old control tower (way/1434507624): the shaft to 38.3 m, cab to 40.8 m;
 *   the office block it rises from (way/67394802) 34 m. Cab glazing,
 *   mast and the floor bands follow "Daniel Inouye Airport Aloha Sign"
 *   (KeithH 2017) and "HNL Overseas Terminal.jpg" (TastyPoutine 2014); the
 *   mast's height is an estimate (4 m).
 * - airside ranges: 1009147291/292 13.4 m; 1434507594/596 9.7 m with a
 *   15.6 m monitor strip at y -159..-163; 1434507595 13.0 m, 15.1 m over
 *   x 262..330; 1434507589 10.1 m; the two round-ended hold rooms
 *   1434507591/592 10.0 m with 13.3 m cores; 1434507625 16.0 m; the main
 *   body 1434507593 9.8 m, 7.8 m at the curb, 8.1 m along the airside
 *   overhang; food court 801830203 12.8 m; low wings 5.3 m.
 * - Central Concourse: the pier (way/1434507634) 10.3 m with a 13.8 m
 *   clerestory over x 291..312, y -320..-418; the V arms 10.0 m.
 * - covered walkway roofs (1434507587/588, building:part=roof) at 8.4 m;
 *   the garden shelters (1434507633, 1275062280) 7.0 m and 5.6 m (lidar
 *   maxima; the Japanese teahouse and the Chinese pavilion in Sdkb's 2025
 *   garden photos and "Honolulu Airport Gardens I", WireLizard).
 * - canopy (way/1003725993, building:material=metal): top 9.6 m, 1 m deep,
 *   with the salmon fascia of Cando's photo, on a column row at the curb
 *   (spacing estimated, 15 m).
 * - departures deck: roads at layer 1 (OSM ways 1200791962..1200791977,
 *   222114273, sidewalk 1008758069) at 5.3 m; the deck's edge follows them,
 *   the pier spacing (30 m) and the parapet are estimates.
 * - garage bridges (1434786784/785/786): roof 15.8 m, soffit 11 m (estimate).
 * - garden trees: positions and heights are lidar crown tops inside the
 *   garden; OSM maps no trees there. The tall ones are coconut palms
 *   (19–27 m), the low broad ones shade trees (Tony Hisgett, "Honolulu
 *   Airport 1", 2016).
 * - jet bridges: from OSM aeroway=parking_position (the nose stop at the
 *   line's end); the door is taken 9 m behind the nose and 2.7 m to its
 *   left, the bridge floor at 4.2 m (estimates).
 * Colours: pale concrete walls and roofs, dark bronze-charcoal glazing with a
 * continuous glazed band in the shadow under the airside eaves (TastyPoutine,
 * Hisgett), teal lantern glass, salmon fascia, and steel grey for the
 * roadway deck, the canopy roof and the jet bridges (photos above).
 */
import { Part, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { area, cap, clean, clip, inset, lathe, rect, walls, panels, block, type XY } from './clt-terminal'
import { box, writeModel } from './atl-hartsfield-jackson-domestic-terminal'

export type { XY }
export const BEARING = 9.1
export const ORIGIN = { lng: -157.9225, lat: 21.3335 }

// ---------------------------------------------------------------------------
// Kit

/** A ring tidied for the given level of detail. */
export const ring = (r: XY[], detail: boolean) => clean(r, detail ? 0.4 : 1.5)

/** The part of a ring with x (or y) between lo and hi. */
export function band(r: XY[], axis: 'x' | 'y', lo = -Infinity, hi = Infinity): XY[] {
  const a = axis === 'x' ? 1 : 0, b = axis === 'y' ? 1 : 0
  let out = r
  if (isFinite(hi)) out = clip(out, a, b, hi)
  if (isFinite(lo) && out.length) out = clip(out, -a, -b, -lo)
  return out.length >= 3 && Math.abs(area(out)) > 1 ? clean(out, 0.2) : []
}

/** A square post from z0 to z1 (walls only). */
export function post(p: Part, x: number, y: number, w: number, z0: number, z1: number) {
  walls(p, rect(x - w / 2, y - w / 2, x + w / 2, y + w / 2), z0, z1)
}

/** A four-sided pyramid (hipped lantern) over a rectangle. */
export function pyramid(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, ridge = 0) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const A: [number, number, number] = [x0, y0, z0], B: [number, number, number] = [x1, y0, z0], C: [number, number, number] = [x1, y1, z0], D: [number, number, number] = [x0, y1, z0]
  if (ridge <= 0) {
    const T: [number, number, number] = [cx, cy, z1]
    p.tri(A, B, T); p.tri(B, C, T); p.tri(C, D, T); p.tri(D, A, T)
    return
  }
  // a hip roof with a ridge along x
  const R0: [number, number, number] = [cx - ridge / 2, cy, z1], R1: [number, number, number] = [cx + ridge / 2, cy, z1]
  p.quad(A, B, R1, R0); p.quad(C, D, R0, R1); p.tri(B, C, R1); p.tri(D, A, R0)
}

/** A flat roof slab over a ring on posts set in from its edge (an open shelter or walkway). */
export function shelter(roof: Part, posts: Part, r: XY[], z0: number, z1: number, step: number, o: { postW?: number; inset?: number; under?: boolean } = {}) {
  block(roof, roof, r, z0, z1, 0.15, o.under === false ? undefined : roof)
  const ins = inset(r, o.inset ?? 0.8), w = o.postW ?? 0.5
  for (let i = 0; i < ins.length; i++) {
    const a = ins[i], b = ins[(i + 1) % ins.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const k = Math.max(L > step * 0.6 ? 1 : 0, Math.round(L / step))
    for (let q = 0; q < k; q++) { const t = q / k; post(posts, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, w, 0, z0) }
  }
}

/** Posts every `step` along a polyline. */
export function postRow(p: Part, line: XY[], step: number, w: number, z0: number, z1: number) {
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / step))
    for (let q = 0; q <= k; q++) { if (q === k && i < line.length - 2) continue; const t = q / k; post(p, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, w, z0, z1) }
  }
}

/** A barrel vault over the rectangle x0..x1, y0..y1, its axis along x, springing at z0 and rising to z1. */
export function barrel(top: Part, wall: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, seg: number) {
  const pt = (t: number): XY => [y0 + (y1 - y0) * t, z0 + (z1 - z0) * Math.sin(Math.PI * t)]
  for (let i = 0; i < seg; i++) {
    const [ya, za] = pt(i / seg), [yb, zb] = pt((i + 1) / seg)
    top.quad([x0, ya, za], [x0, yb, zb], [x1, yb, zb], [x1, ya, za])
    wall.quad([x0, ya, z0], [x0, yb, z0], [x0, yb, zb], [x0, ya, za].slice() as [number, number, number])
    wall.quad([x1, yb, z0], [x1, ya, z0], [x1, ya, za], [x1, yb, zb])
  }
}

/** Distance from p to segment ab, and the nearest point. */
function nearestOn(p: XY, a: XY, b: XY): [number, XY] {
  const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2))
  const q: XY = [a[0] + dx * t, a[1] + dy * t]
  return [Math.hypot(p[0] - q[0], p[1] - q[1]), q]
}

/** Gate stands from OSM aeroway=parking_position: [ref, start x, start y, nose x, nose y] in the site frame. */
export type Gate = [string, number, number, number, number]

/**
 * A jet bridge for each stand: from the aircraft's front door (9 m behind
 * the nose stop, 2.7 m to its left) back to the nearest wall of `rings`,
 * with a rotunda by the building and a drive post under the cab.
 */
export function jetBridgesFor(body: Part, post_: Part, gates: Gate[], rings: XY[][], detail: boolean, z = 4.2) {
  const doors: XY[] = []
  for (const [, sx, sy, nx, ny] of gates) {
    const L = Math.hypot(nx - sx, ny - sy), h: XY = [(nx - sx) / L, (ny - sy) / L], left: XY = [-h[1], h[0]]
    const D: XY = [nx - 9 * h[0] + 2.7 * left[0], ny - 9 * h[1] + 2.7 * left[1]]
    if (doors.some((d) => Math.hypot(d[0] - D[0], d[1] - D[1]) < 12)) continue
    doors.push(D)
    let best = Infinity, A: XY = D
    for (const r of rings) for (let i = 0; i < r.length; i++) {
      const [d, q] = nearestOn(D, r[i], r[(i + 1) % r.length])
      if (d < best) { best = d; A = q }
    }
    if (best > 60 || best < 3) continue
    const u: XY = [(D[0] - A[0]) / best, (D[1] - A[1]) / best]
    const W = 3.8, H = 3.6
    // rotunda 4 m out from the wall, tunnel from it to the cab
    const R: XY = [A[0] + u[0] * 4, A[1] + u[1] * 4]
    const tube = (a: XY, b: XY, w: number, z0: number, hh: number) => {
      const n: XY = [-u[1] * w / 2, u[0] * w / 2]
      const r = [[a[0] - n[0], a[1] - n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]] as XY[]
      box(body, body, area(r) < 0 ? r.reverse() : r, z0, z0 + hh, detail ? 0.15 : 0)
      if (detail) cap(body, area(r) < 0 ? r.slice().reverse() : r, z0, false)
    }
    tube([A[0], A[1]], R, W, z, H)
    tube(R, [D[0] - u[0] * 3, D[1] - u[1] * 3], W - 0.4, z, H - 0.3)
    tube([D[0] - u[0] * 3, D[1] - u[1] * 3], D, W + 1.2, z - 0.2, H + 0.2)
    const P: XY = [D[0] - u[0] * 4.5, D[1] - u[1] * 4.5]
    if (detail) {
      lathe(body, R[0], R[1], [[0.01, z - 0.3], [2.4, z - 0.3], [2.4, z + H + 0.3], [0.01, z + H + 0.3]], 10)
      lathe(post_, R[0], R[1], [[0.8, 0], [0.8, z - 0.3]], 8)
      post(post_, P[0] - u[1] * 1.1, P[1] + u[0] * 1.1, 0.5, 0, z)
      post(post_, P[0] + u[1] * 1.1, P[1] - u[0] * 1.1, 0.5, 0, z)
      box(post_, post_, rect(P[0] - 1.2, P[1] - 1.2, P[0] + 1.2, P[1] + 1.2), 0, 0.8, 0)
    } else {
      post(post_, P[0], P[1], 0.8, 0, z)
      post(post_, R[0], R[1], 1.2, 0, z)
    }
  }
}

/** A coconut palm: a trunk and a crown of drooping fronds. */
export function palm(trunk: Part, crown: Part, x: number, y: number, h: number, detail: boolean, seed = 0) {
  const lean = 0.06 * h, a0 = seed * 2.39996
  const tx = x + Math.cos(a0) * lean, ty = y + Math.sin(a0) * lean
  const w = detail ? 0.25 : 0.35
  trunk.quad([x - w, y, 0], [x + w, y, 0], [tx + w * 0.7, ty, h - 0.5], [tx - w * 0.7, ty, h - 0.5])
  trunk.quad([x + w, y, 0], [x - w, y, 0], [tx - w * 0.7, ty, h - 0.5], [tx + w * 0.7, ty, h - 0.5])
  trunk.quad([x, y - w, 0], [x, y + w, 0], [tx, ty + w * 0.7, h - 0.5], [tx, ty - w * 0.7, h - 0.5])
  trunk.quad([x, y + w, 0], [x, y - w, 0], [tx, ty - w * 0.7, h - 0.5], [tx, ty + w * 0.7, h - 0.5])
  const k = detail ? 9 : 5, R = Math.min(5, 2.5 + h * 0.12)
  for (let i = 0; i < k; i++) {
    const a = a0 + (i / k) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), ww = detail ? 0.8 : 1.3
    const C: [number, number, number] = [tx, ty, h]
    const M1: [number, number, number] = [tx + c * R * 0.5 - s * ww, ty + s * R * 0.5 + c * ww, h + 0.5]
    const M2: [number, number, number] = [tx + c * R * 0.5 + s * ww, ty + s * R * 0.5 - c * ww, h + 0.5]
    const T: [number, number, number] = [tx + c * R, ty + s * R, h - 1.6]
    crown.tri(C, M2, M1); crown.tri(M1, M2, T)
    crown.tri(C, M1, M2); crown.tri(M2, M1, T)
  }
}

/** A broad shade tree: a short trunk under a low many-sided crown. */
export function shadeTree(trunk: Part, crown: Part, x: number, y: number, h: number, r: number, detail: boolean) {
  const t0 = h * 0.35
  post(trunk, x, y, detail ? 0.5 : 0.7, 0, t0 + 0.5)
  lathe(crown, x, y, detail
    ? [[0.01, t0], [r * 0.75, t0 + 0.15 * (h - t0)], [r, t0 + 0.45 * (h - t0)], [r * 0.8, t0 + 0.8 * (h - t0)], [0.01, h]]
    : [[0.01, t0], [r, t0 + 0.4 * (h - t0)], [0.01, h]], detail ? 9 : 6, 0.3)
}

/** Move every part so (cx, cy) becomes the origin, then write the GLB under budget. */
export async function save(file: string, name: string, parts: Array<{ part: Part; material: MaterialSpec }>, o: { cx: number; cy: number; height: number; detail: boolean }) {
  for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] -= o.cx; part.pos[i + 2] += o.cy }
  await writeModel(file, name, parts, o.detail
    ? { bearing: BEARING, height: o.height, maxTris: 40_000, maxBytes: 1536 * 1024 }
    : { bearing: BEARING, height: o.height, maxTris: 6500, maxBytes: 250_000 })
}

/**
 * The HNL colours (photos: TastyPoutine, Hisgett, Farragutful, KeithH):
 * pale board-formed concrete walls and roofs (`stone`), dark bronze-charcoal
 * glazing, a charcoal for the shadow under the deep eaves, steel grey for
 * the jet bridges and the asphalt of the roadway deck, the walkways' light
 * grey roofs and their tan coffered soffits.
 */
export const HNL = {
  stone: { ...PALETTE.stone, color: 0xece2d2 },
  window: { ...PALETTE.window, color: 0x3d3934 },
  shadow: finish('shadow', 0x45423e),
  steel: finish('steel', 0x7e848a, 0.6),
  roof: { ...PALETTE.roof, color: 0xc4c7c4 },
  soffit: finish('soffit', 0xc9a887),
  glass: { name: 'glass', color: 0x6fb2a6, roughness: 0.3 },
  fascia: finish('fascia', 0xcf8670),
  foliage: finish('foliage', 0x5f8f4e),
} satisfies Record<string, MaterialSpec>

/** A continuous band round a ring (the shadow under an overhang), `out` proud of the walls. */
export function stripe(p: Part, r: XY[], z0: number, z1: number, out = 0.06, minLen = 2) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < minLen) continue
    const n: XY = [(b[1] - a[1]) / L * out, -(b[0] - a[0]) / L * out]
    p.quad([a[0] + n[0], a[1] + n[1], z0], [b[0] + n[0], b[1] + n[1], z0], [b[0] + n[0], b[1] + n[1], z1], [a[0] + n[0], a[1] + n[1], z1])
  }
}

// ---------------------------------------------------------------------------
// Gate stands (OSM aeroway=parking_position, site frame)

export const GATES: [string, number, number, number, number][] = [
  ['G10', 1090.1, -386.4, 991.4, -335.9], ['G9', 1038.3, -440.5, 970.5, -362.8], ['G8', 950.4, -494.1, 950.9, -383.4], ['G7', 907.7, -500.9, 909.0, -385.9],
  ['G6', 866.7, -507.5, 844.1, -367.1], ['G5', 791.9, -519.4, 769.8, -381.4], ['G4', 716.5, -531.5, 694.4, -393.2], ['G3', 560.7, -556.4, 650.2, -388.4],
  ['G2', 501.9, -414.3, 614.9, -358.3], ['G1', 501.8, -298.7, 606.9, -298.2], ['F2', 501.7, -282.6, 504.3, -196.9], ['F1', 431.2, -273.1, 432.7, -188.1],
  ['E2', 431.2, -283.4, 340.3, -283.5], ['E4', 431.2, -341.4, 340.6, -341.6], ['E6', 431.2, -399.2, 335.1, -399.1], ['E8', 431.2, -508.2, 338.1, -434.8],
  ['E10', 341.7, -591.6, 312.5, -460.6], ['E9', 244.7, -607.0, 277.9, -474.0], ['E7', 168.8, -489.3, 255.5, -436.8], ['E5', 168.9, -399.5, 265.5, -399.2],
  ['E3', 169.0, -341.7, 259.9, -341.4], ['E1', 169.1, -283.6, 262.7, -283.4], ['D1', 169.1, -276.0, 168.5, -181.5], ['D2', 98.2, -279.7, 95.9, -193.0],
  ['C1', 98.3, -301.0, -11.7, -300.7], ['C2', 98.3, -377.0, -12.2, -376.6], ['C3', 98.4, -453.2, -12.4, -453.1], ['C4', 98.4, -553.9, -24.3, -494.5],
  ['C5', -41.1, -652.8, -63.6, -513.6], ['C6', -116.6, -664.9, -138.7, -526.3], ['C7', -191.0, -676.8, -213.0, -539.1], ['C8', -266.9, -688.9, -288.8, -550.6],
  ['C9', -373.3, -707.9, -324.8, -537.4], ['B1', -138.1, -245.1, -114.4, -175.7], ['A20', -295.4, -158.6, -190.0, -123.5], ['A19', -278.0, -76.1, -198.2, -76.4],
  ['A18', -279.0, -40.2, -200.2, -40.5], ['A17', -299.1, -26.6, -197.5, 6.8], ['A16', -281.4, 42.4, -200.8, 42.5], ['A15', -301.3, 44.0, -193.1, 78.0],
  ['A14', -283.0, 94.7, -200.5, 112.4], ['B4', -275.4, -226.6, -214.3, -226.5], ['B5', -275.8, -149.7, -227.0, -179.9], ['A2', -186.2, 431.2, -165.7, 318.4],
  ['A1', -166.3, 409.8, -151.7, 341.1], ['A2', -204.4, 409.9, -182.0, 326.3], ['A3', -211.6, 409.9, -240.3, 336.0], ['A4', -288.7, 409.9, -265.8, 326.9],
  ['A5', -331.0, 408.7, -312.6, 337.7], ['A6', -389.0, 404.6, -319.2, 314.0], ['A7', -408.7, 310.2, -336.2, 284.5], ['A8', -430.1, 274.4, -317.0, 259.6],
  ['A9', -386.4, 189.5, -320.2, 221.1], ['A10', -397.0, 166.0, -286.0, 217.2], ['A10', -347.1, 144.0, -290.3, 204.8], ['A11', -304.9, 100.7, -242.9, 206.2],
  ['A13', -283.0, 94.7, -206.9, 146.9], ['A12', -326.9, 93.8, -200.0, 201.4], ['B2', -144.6, -193.7, -184.0, -238.1], ['A20', -276.5, -123.5, -254.9, -123.5],
  ['A17', -280.4, 6.7, -259.7, 6.7], ['A8', -408.7, 242.7, -332.2, 254.9], ['A6', -394.6, 366.1, -333.5, 321.2], ['A4', -264.8, 431.5, -251.3, 318.6],
]

// ---------------------------------------------------------------------------
// Terminal 2 outlines (OSM ways, site frame, metres)

/** way/218427585 {"aeroway":"terminal","building":"yes","building:levels":"9","description":"Provides access to the C, D, E, F, and G gates, as well as access to Terminal 1.","operator":"Hawaii Department of Transportation","ref":"2","smoking":"no","wheelchair":"yes"} */
const W218427585: XY[] = [[396.1, -163.3], [413.3, -163.3], [413.2, -166.6], [424.9, -166.7], [428.1, -166.7], [428.2, -163.3], [450.0, -163.4], [449.9, -167.0], [446.2, -167.0], [446.1, -169.0], [446.1, -182.1], [456.0, -182.2], [455.9, -187.5], [459.1, -189.0], [461.4, -189.8], [463.8, -190.7], [469.8, -191.9], [475.7, -192.5], [480.3, -192.0], [483.2, -191.4], [486.7, -190.7], [491.7, -189.2], [495.7, -187.0], [495.7, -181.9], [497.6, -181.9], [505.6, -182.0], [505.7, -167.0], [501.6, -167.0], [501.6, -163.4], [508.4, -163.4], [508.4, -166.9], [515.9, -167.0], [515.8, -183.7], [556.6, -183.8], [571.1, -183.7], [585.4, -183.8], [585.4, -168.1], [591.8, -168.1], [591.8, -162.8], [589.4, -160.8], [589.5, -157.1], [589.5, -156.8], [589.6, -151.1], [589.6, -150.7], [574.8, -150.7], [574.9, -134.2], [574.9, -123.8], [577.0, -123.8], [577.0, -117.1], [577.0, -105.3], [577.0, -101.7], [586.1, -101.6], [586.0, -74.0], [574.1, -74.0], [570.7, -74.0], [567.5, -74.0], [564.2, -74.0], [541.5, -74.0], [538.2, -74.0], [534.9, -74.0], [512.1, -73.9], [509.1, -73.9], [505.7, -73.9], [482.9, -73.9], [479.7, -73.9], [476.3, -73.9], [453.6, -73.9], [450.5, -73.8], [447.1, -73.8], [424.4, -73.8], [421.2, -73.8], [417.8, -73.8], [395.0, -73.8], [392.9, -73.7], [392.6, -73.7], [390.3, -73.7], [365.6, -73.7], [362.7, -73.7], [359.6, -73.7], [336.2, -73.7], [333.3, -73.7], [330.3, -73.6], [303.0, -73.6], [300.6, -73.6], [300.6, -73.6], [298.1, -73.6], [270.6, -73.5], [267.7, -73.5], [264.6, -73.5], [241.3, -73.5], [238.5, -73.5], [235.4, -73.5], [210.9, -73.4], [208.5, -73.4], [208.4, -73.4], [205.9, -73.4], [182.8, -73.4], [179.8, -73.4], [176.9, -73.4], [153.5, -73.3], [150.7, -73.3], [147.7, -73.3], [124.6, -73.3], [121.3, -73.3], [118.0, -73.3], [95.0, -73.3], [92.3, -73.2], [89.1, -73.2], [65.7, -73.2], [63.0, -73.2], [59.9, -73.2], [30.5, -73.1], [30.4, -66.9], [4.3, -66.9], [4.3, -78.4], [4.4, -119.9], [4.4, -131.1], [26.1, -131.1], [26.1, -134.4], [11.1, -134.4], [11.1, -151.1], [11.1, -154.5], [11.1, -156.8], [11.1, -158.7], [11.1, -165.2], [11.1, -166.7], [19.2, -166.7], [19.2, -164.9], [29.6, -164.8], [47.9, -164.8], [47.9, -166.6], [55.8, -166.6], [55.8, -164.8], [76.0, -164.7], [76.0, -163.4], [81.0, -163.4], [99.2, -163.3], [99.2, -166.9], [94.9, -166.9], [95.0, -179.8], [95.0, -181.9], [105.0, -181.9], [105.0, -187.4], [111.2, -190.2], [118.1, -191.8], [122.5, -192.6], [127.7, -192.4], [133.7, -191.4], [139.4, -189.8], [142.1, -188.8], [144.8, -187.6], [144.8, -181.9], [146.8, -181.9], [154.6, -181.9], [154.6, -179.3], [154.7, -166.9], [150.8, -166.9], [150.8, -163.3], [187.0, -163.4], [187.0, -182.0], [188.2, -182.4], [188.7, -183.5], [208.2, -183.6], [216.4, -183.6], [215.1, -181.5], [220.7, -181.6], [225.7, -181.6], [233.2, -193.6], [237.0, -193.6], [280.3, -193.6], [280.2, -218.5], [320.7, -218.5], [320.8, -193.4], [321.6, -193.4], [347.2, -193.6], [362.7, -193.7], [367.6, -193.7], [375.4, -181.2], [375.8, -180.5], [380.4, -180.6], [386.4, -180.6], [396.1, -163.3]]
/** way/67394802 {"building:levels":"8","building:part":"yes"} */
const W67394802: XY[] = [[286.0, -106.4], [285.9, -112.8], [285.3, -112.8], [285.2, -123.3], [315.2, -123.4], [315.3, -112.8], [314.7, -112.8], [314.8, -106.5], [286.0, -106.4]]
/** way/1434507624 {"building:levels":"9","building:part":"yes","man_made":"tower","name":"Old Airport Control Tower","tower:type":"radar","was:service":"aircraft_control"} */
const W1434507624: XY[] = [[296.4, -110.2], [296.3, -118.5], [304.3, -118.5], [304.4, -110.2], [296.4, -110.2]]
/** way/478886070 {"building:levels":"3","building:part":"yes"} */
const W478886070: XY[] = [[24.2, -85.5], [24.1, -124.2], [26.1, -124.2], [215.8, -124.1], [215.8, -130.0], [274.9, -129.9], [274.9, -124.3], [276.3, -124.2], [276.4, -89.4], [217.3, -89.4], [217.3, -85.4], [214.4, -85.4], [214.4, -84.8], [210.9, -84.8], [210.9, -73.4], [208.5, -73.4], [208.4, -73.4], [205.9, -73.4], [205.9, -84.8], [202.2, -84.8], [202.2, -85.4], [128.2, -85.4], [128.2, -84.8], [114.6, -84.8], [114.6, -85.4], [40.5, -85.5], [40.5, -84.5], [28.5, -84.5], [26.8, -84.5], [26.8, -85.5], [24.2, -85.5]]
/** way/478886073 {"building:levels":"3","building:part":"yes"} */
const W478886073: XY[] = [[385.6, -124.3], [574.9, -123.8], [577.0, -123.8], [577.0, -117.1], [577.0, -105.3], [577.0, -101.7], [577.0, -85.4], [574.1, -85.4], [574.1, -84.8], [560.6, -84.8], [560.6, -85.4], [486.5, -85.6], [486.5, -84.8], [472.7, -84.8], [472.7, -85.5], [398.8, -85.7], [398.8, -84.9], [395.0, -84.9], [395.0, -73.8], [392.9, -73.7], [392.6, -73.7], [390.3, -73.7], [390.3, -85.0], [386.7, -85.0], [386.7, -85.6], [383.8, -85.6], [383.8, -89.5], [324.7, -89.6], [324.7, -124.1], [325.9, -124.1], [325.9, -129.8], [385.6, -129.6], [385.6, -124.3]]
/** way/801830203 {"amenity":"food_court","building:levels":"3","building:part":"yes","indoor":"room","level":"1"} */
const W801830203: XY[] = [[280.3, -183.5], [280.3, -193.6], [280.2, -218.5], [320.7, -218.5], [320.8, -193.4], [320.8, -183.4], [320.8, -181.1], [280.3, -181.1], [280.3, -183.5]]
/** way/1009147291 {"building:levels":"3","building:part":"yes"} */
const W1009147291: XY[] = [[48.1, -134.3], [201.8, -134.3], [201.8, -153.6], [76.0, -153.6], [70.1, -153.6], [61.1, -153.6], [48.1, -153.6], [48.1, -151.7], [47.1, -151.7], [47.1, -136.2], [48.1, -136.2], [48.1, -134.3]]
/** way/1009147292 {"building:levels":"3","building:part":"yes"} */
const W1009147292: XY[] = [[404.1, -153.8], [404.1, -134.5], [555.2, -134.3], [555.2, -153.6], [404.1, -153.8]]
/** way/1434507582 {"building:levels":"3","building:part":"yes"} */
const W1434507582: XY[] = [[294.6, -84.7], [294.7, -91.5], [306.2, -91.5], [306.2, -84.6], [303.0, -84.6], [303.0, -73.6], [300.6, -73.6], [300.6, -73.6], [298.1, -73.6], [298.2, -84.7], [294.6, -84.7]]
/** way/1434507587 {"building:levels":"1","building:part":"roof"} */
const W1434507587: XY[] = [[320.8, -183.4], [320.8, -193.4], [321.6, -193.4], [347.2, -193.6], [362.7, -193.7], [367.6, -193.7], [375.4, -181.2], [355.7, -181.4], [355.7, -183.6], [320.8, -183.4]]
/** way/1434507588 {"building:levels":"1","building:part":"roof"} */
const W1434507588: XY[] = [[225.7, -181.6], [233.2, -193.6], [237.0, -193.6], [280.3, -193.6], [280.3, -183.5], [245.4, -183.4], [245.4, -181.3], [225.7, -181.6]]
/** way/1434507589 {"building:levels":"2","building:part":"yes"} */
const W1434507589: XY[] = [[187.0, -163.4], [187.0, -182.0], [188.2, -182.4], [188.7, -183.5], [208.2, -183.6], [216.4, -183.6], [215.1, -181.5], [220.7, -181.6], [225.7, -181.6], [245.4, -181.3], [245.4, -183.4], [280.3, -183.5], [280.3, -181.1], [320.8, -181.1], [320.8, -183.4], [355.7, -183.6], [355.7, -181.4], [375.4, -181.2], [375.8, -180.5], [380.4, -180.6], [386.4, -180.6], [396.1, -163.3], [388.0, -163.3], [381.1, -151.3], [377.4, -151.3], [377.4, -158.4], [355.5, -158.3], [355.5, -163.2], [333.5, -163.1], [333.5, -164.8], [267.7, -164.7], [267.7, -163.0], [243.6, -163.0], [243.6, -158.1], [223.4, -158.0], [223.4, -151.1], [218.1, -151.1], [210.9, -163.5], [187.0, -163.4]]
/** way/1434507590 {"building:levels":"2","building:part":"yes"} */
const W1434507590: XY[] = [[413.3, -163.3], [413.2, -166.6], [424.9, -166.7], [428.1, -166.7], [428.2, -163.3], [413.3, -163.3]]
/** way/1434507591 {"building:levels":"2","building:part":"yes"} */
const W1434507591: XY[] = [[450.0, -163.4], [449.9, -167.0], [446.2, -167.0], [446.1, -169.0], [446.1, -182.1], [456.0, -182.2], [455.9, -187.5], [459.1, -189.0], [461.4, -189.8], [463.8, -190.7], [469.8, -191.9], [475.7, -192.5], [480.3, -192.0], [483.2, -191.4], [486.7, -190.7], [491.7, -189.2], [495.7, -187.0], [495.7, -181.9], [497.6, -181.9], [505.6, -182.0], [505.7, -167.0], [501.6, -167.0], [501.6, -163.4], [480.0, -163.4], [479.9, -180.4], [471.8, -180.4], [471.9, -163.4], [450.0, -163.4]]
/** way/1434507592 {"building:levels":"2","building:part":"yes"} */
const W1434507592: XY[] = [[99.2, -163.3], [99.2, -166.9], [94.9, -166.9], [95.0, -179.8], [95.0, -181.9], [105.0, -181.9], [105.0, -187.4], [111.2, -190.2], [118.1, -191.8], [122.5, -192.6], [127.7, -192.4], [133.7, -191.4], [139.4, -189.8], [142.1, -188.8], [144.8, -187.6], [144.8, -181.9], [146.8, -181.9], [154.6, -181.9], [154.6, -179.3], [154.7, -166.9], [150.8, -166.9], [150.8, -163.3], [99.2, -163.3]]
/** way/1434507593 {"building:levels":"2","building:part":"yes"} */
const W1434507593: XY[] = [[274.9, -129.9], [215.8, -130.0], [215.8, -124.1], [26.1, -124.2], [26.1, -131.1], [26.1, -134.4], [26.1, -151.0], [11.1, -151.1], [11.1, -154.5], [11.1, -156.8], [61.1, -156.6], [61.1, -153.6], [48.1, -153.6], [48.1, -151.7], [47.1, -151.7], [47.1, -136.2], [48.1, -136.2], [48.1, -134.3], [201.8, -134.3], [201.8, -153.6], [76.0, -153.6], [76.0, -160.7], [209.4, -160.7], [216.5, -148.6], [225.6, -148.7], [375.3, -149.0], [382.5, -148.9], [389.4, -160.9], [554.7, -160.9], [554.7, -163.5], [508.4, -163.4], [508.4, -166.9], [515.9, -167.0], [515.8, -183.7], [556.6, -183.8], [571.1, -183.7], [585.4, -183.8], [585.4, -168.1], [591.8, -168.1], [591.8, -162.8], [589.4, -160.8], [589.5, -157.1], [589.5, -156.8], [589.6, -151.1], [589.6, -150.7], [574.8, -150.7], [574.9, -134.2], [574.9, -123.8], [385.6, -124.3], [385.6, -129.6], [325.9, -129.8], [325.9, -124.1], [324.7, -124.1], [324.7, -89.6], [383.8, -89.5], [383.8, -85.6], [386.7, -85.6], [386.7, -85.0], [398.8, -84.9], [398.8, -85.7], [472.7, -85.5], [472.7, -84.8], [486.5, -84.8], [486.5, -85.6], [560.6, -85.4], [560.6, -84.8], [574.1, -84.8], [574.1, -74.0], [570.7, -74.0], [567.5, -74.0], [564.2, -74.0], [541.5, -74.0], [538.2, -74.0], [534.9, -74.0], [512.1, -73.9], [509.1, -73.9], [505.7, -73.9], [482.9, -73.9], [479.7, -73.9], [476.3, -73.9], [453.6, -73.9], [450.5, -73.8], [447.1, -73.8], [424.4, -73.8], [421.2, -73.8], [417.8, -73.8], [395.0, -73.8], [392.9, -73.7], [392.6, -73.7], [390.3, -73.7], [365.6, -73.7], [362.7, -73.7], [359.6, -73.7], [336.2, -73.7], [333.3, -73.7], [330.3, -73.6], [303.0, -73.6], [300.6, -73.6], [300.6, -73.6], [298.1, -73.6], [270.6, -73.5], [267.7, -73.5], [264.6, -73.5], [241.3, -73.5], [238.5, -73.5], [235.4, -73.5], [210.9, -73.4], [208.5, -73.4], [208.4, -73.4], [205.9, -73.4], [182.8, -73.4], [179.8, -73.4], [176.9, -73.4], [153.5, -73.3], [150.7, -73.3], [147.7, -73.3], [124.6, -73.3], [121.3, -73.3], [118.0, -73.3], [95.0, -73.3], [92.3, -73.2], [89.1, -73.2], [65.7, -73.2], [63.0, -73.2], [59.9, -73.2], [30.5, -73.1], [30.4, -66.9], [4.3, -66.9], [4.3, -78.4], [4.4, -119.9], [22.4, -119.8], [22.4, -83.0], [28.5, -83.0], [28.5, -84.5], [40.5, -84.5], [40.5, -85.5], [114.6, -85.4], [114.6, -84.8], [128.2, -84.8], [128.2, -85.4], [202.2, -85.4], [202.2, -84.8], [214.4, -84.8], [214.4, -85.4], [217.3, -85.4], [217.3, -89.4], [276.4, -89.4], [276.3, -124.2], [274.9, -124.3], [274.9, -129.9]]
/** way/1434507594 {"building:levels":"3","building:part":"yes"} */
const W1434507594: XY[] = [[388.0, -163.3], [381.1, -151.3], [377.4, -151.3], [375.3, -151.3], [375.3, -149.0], [382.5, -148.9], [389.4, -160.9], [554.7, -160.9], [554.7, -163.5], [508.4, -163.4], [501.6, -163.4], [480.0, -163.4], [471.9, -163.4], [450.0, -163.4], [428.2, -163.3], [413.3, -163.3], [396.1, -163.3], [388.0, -163.3]]
/** way/1434507595 {"building:levels":"3","building:part":"yes"} */
const W1434507595: XY[] = [[375.3, -151.3], [375.3, -149.0], [225.6, -148.7], [225.6, -151.1], [223.4, -151.1], [223.4, -158.0], [243.6, -158.1], [243.6, -163.0], [267.7, -163.0], [267.7, -164.7], [333.5, -164.8], [333.5, -163.1], [355.5, -163.2], [355.5, -158.3], [377.4, -158.4], [377.4, -151.3], [375.3, -151.3]]
/** way/1434507596 {"building:levels":"3","building:part":"yes"} */
const W1434507596: XY[] = [[76.0, -163.4], [81.0, -163.4], [99.2, -163.3], [150.8, -163.3], [187.0, -163.4], [210.9, -163.5], [218.1, -151.1], [223.4, -151.1], [225.6, -151.1], [225.6, -148.7], [216.5, -148.6], [209.4, -160.7], [76.0, -160.7], [76.0, -163.4]]
/** way/1434507597 {"building:levels":"1","building:part":"yes"} */
const W1434507597: XY[] = [[574.1, -84.8], [574.1, -85.4], [577.0, -85.4], [577.0, -101.7], [586.1, -101.6], [586.0, -74.0], [574.1, -74.0], [574.1, -84.8]]
/** way/1434507598 {"building:levels":"1","building:part":"yes"} */
const W1434507598: XY[] = [[28.5, -84.5], [26.8, -84.5], [26.8, -85.5], [24.2, -85.5], [24.1, -124.2], [26.1, -124.2], [26.1, -131.1], [4.4, -131.1], [4.4, -119.9], [22.4, -119.8], [22.4, -83.0], [28.5, -83.0], [28.5, -84.5]]
/** way/1434507625 {"building:levels":"3","building:part":"yes"} */
const W1434507625: XY[] = [[61.1, -153.6], [70.1, -153.6], [76.0, -153.6], [76.0, -160.7], [76.0, -163.4], [76.0, -164.7], [55.8, -164.8], [55.8, -166.6], [47.9, -166.6], [47.9, -164.8], [29.6, -164.8], [19.2, -164.9], [19.2, -166.7], [11.1, -166.7], [11.1, -165.2], [11.1, -158.7], [11.1, -156.8], [61.1, -156.6], [61.1, -153.6]]
/** way/1434507635 {"building:levels":"3","building:part":"yes"} */
const W1434507635: XY[] = [[120.9, -180.3], [129.0, -180.3], [129.1, -167.6], [121.0, -167.6], [120.9, -180.3]]
/** way/1434507637 {"building:levels":"2","building:part":"yes"} */
const W1434507637: XY[] = [[277.7, -264.5], [233.2, -193.6], [225.7, -181.6], [220.7, -181.6], [215.1, -181.5], [216.4, -183.6], [270.2, -269.1], [277.7, -264.5]]
/** way/1434507639 {"building:levels":"3","building:part":"yes"} */
const W1434507639: XY[] = [[471.8, -180.4], [479.9, -180.4], [480.0, -163.4], [471.9, -163.4], [471.8, -180.4]]
/** way/1003725993 {"building":"yes","building:levels":"2","building:material":"metal","layer":"2"} */
const W1003725993: XY[] = [[-89.3, -61.4], [76.4, -61.4], [605.5, -61.6], [605.5, -66.9], [570.8, -66.8], [570.7, -74.0], [567.5, -74.0], [564.2, -74.0], [564.3, -66.8], [541.5, -66.8], [541.5, -74.0], [538.2, -74.0], [534.9, -74.0], [534.9, -66.8], [512.1, -66.8], [512.1, -73.9], [505.7, -73.9], [505.7, -66.8], [482.9, -66.8], [482.9, -73.9], [479.7, -73.9], [476.3, -73.9], [476.3, -66.8], [453.6, -66.8], [453.6, -73.9], [447.1, -73.8], [447.2, -66.8], [424.4, -66.8], [424.4, -73.8], [417.8, -73.8], [417.9, -66.8], [365.6, -66.8], [365.6, -73.7], [362.7, -73.7], [359.6, -73.7], [359.7, -66.8], [336.3, -66.8], [336.2, -73.7], [333.3, -73.7], [330.3, -73.6], [330.3, -66.8], [270.6, -66.7], [270.6, -73.5], [267.7, -73.5], [264.6, -73.5], [264.7, -66.7], [241.3, -66.7], [241.3, -73.5], [238.5, -73.5], [235.4, -73.5], [235.4, -66.7], [182.8, -66.7], [182.8, -73.4], [179.8, -73.4], [176.9, -73.4], [176.9, -66.7], [153.5, -66.7], [153.5, -73.3], [150.7, -73.3], [147.7, -73.3], [147.7, -66.7], [124.7, -66.7], [124.6, -73.3], [121.3, -73.3], [118.0, -73.3], [118.1, -66.7], [95.0, -66.7], [95.0, -73.3], [92.3, -73.2], [89.1, -73.2], [89.1, -66.7], [65.7, -66.7], [65.7, -73.2], [63.0, -73.2], [59.9, -73.2], [59.9, -66.7], [-89.4, -66.6], [-89.3, -61.4]]
/** way/478886069 {"building":"roof"} */
const W478886069: XY[] = [[-47.3, -78.1], [-47.3, -85.4], [-3.3, -85.2], [-3.2, -127.4], [-31.8, -127.5], [-31.8, -135.0], [-2.7, -134.9], [-2.7, -134.5], [4.4, -134.4], [4.4, -131.1], [4.4, -119.9], [4.3, -78.4], [-2.8, -78.4], [-2.8, -77.9], [-47.3, -78.1]]
/** way/222114269 {"aeroway":"terminal","building":"yes","building:levels":"2","old_name":"Central Concourse","operator":"Hawaiʻi Department of Transportation","smoking":"no","wheelchair":"yes"} */
const W222114269: XY[] = [[277.7, -264.5], [282.9, -264.5], [289.4, -274.3], [311.8, -274.0], [317.9, -264.4], [323.2, -264.4], [367.6, -193.7], [375.4, -181.2], [375.8, -180.5], [380.4, -180.6], [386.4, -180.6], [330.8, -269.3], [321.0, -284.7], [325.1, -287.2], [322.2, -291.7], [324.8, -293.3], [324.8, -297.4], [324.8, -308.8], [324.8, -363.8], [324.7, -408.2], [324.7, -410.6], [324.7, -431.7], [324.7, -437.7], [320.8, -439.5], [316.0, -441.3], [312.2, -442.4], [306.0, -443.5], [300.2, -444.0], [296.3, -443.7], [291.1, -443.1], [284.7, -441.4], [280.4, -439.8], [275.7, -437.6], [275.8, -410.3], [275.8, -382.1], [275.8, -379.2], [275.8, -321.8], [275.8, -320.4], [275.8, -308.7], [275.8, -293.4], [278.1, -292.1], [275.3, -287.5], [278.8, -285.4], [279.9, -284.7], [270.2, -269.1], [216.4, -183.6], [215.1, -181.5], [220.7, -181.6], [225.7, -181.6], [233.2, -193.6], [277.7, -264.5]]
/** way/1434507634 {"building:levels":"2","building:part":"yes"} */
const W1434507634: XY[] = [[270.2, -269.1], [279.9, -284.7], [278.8, -285.4], [275.3, -287.5], [278.1, -292.1], [275.8, -293.4], [275.8, -308.7], [275.8, -320.4], [275.8, -321.8], [275.8, -379.2], [275.8, -382.1], [275.8, -410.3], [275.7, -437.6], [280.4, -439.8], [284.7, -441.4], [291.1, -443.1], [296.3, -443.7], [300.2, -444.0], [306.0, -443.5], [312.2, -442.4], [316.0, -441.3], [320.8, -439.5], [324.7, -437.7], [324.7, -431.7], [324.7, -410.6], [324.7, -408.2], [324.8, -363.8], [324.8, -308.8], [324.8, -297.4], [324.8, -293.3], [322.2, -291.7], [325.1, -287.2], [321.0, -284.7], [330.8, -269.3], [323.2, -264.4], [317.9, -264.4], [311.8, -274.0], [289.4, -274.3], [282.9, -264.5], [277.7, -264.5], [270.2, -269.1]]
/** way/1434507638 {"building:levels":"2","building:part":"yes"} */
const W1434507638: XY[] = [[330.8, -269.3], [386.4, -180.6], [380.4, -180.6], [375.8, -180.5], [375.4, -181.2], [367.6, -193.7], [323.2, -264.4], [330.8, -269.3]]
/** way/1434507633 {"amenity":"shelter","building":"roof","building:levels":"1"} */
const W1434507633: XY[] = [[265.1, -214.8], [266.1, -213.4], [266.7, -211.9], [268.4, -212.0], [270.0, -211.7], [270.8, -213.3], [271.8, -214.5], [270.8, -215.9], [270.2, -217.5], [268.5, -217.3], [266.9, -217.6], [266.2, -216.1], [265.1, -214.8]]
/** way/1275062280 {"amenity":"shelter","building":"roof","building:levels":"1"} */
const W1275062280: XY[] = [[331.5, -208.7], [335.3, -212.4], [331.7, -215.9], [331.0, -215.2], [328.0, -212.2], [331.3, -208.9], [331.5, -208.7]]
/** way/1009288534 {"building":"yes","building:levels":"1"} */
const W1009288534: XY[] = [[577.0, -105.3], [604.4, -105.4], [604.6, -71.2], [620.4, -71.2], [620.4, -74.5], [620.2, -145.3], [620.2, -150.8], [589.6, -150.7], [574.8, -150.7], [574.9, -134.2], [604.5, -134.2], [604.5, -117.1], [577.0, -117.1], [577.0, -105.3]]
/** way/1434786784 {"bridge:structure":"beam","building":"bridge","building:levels":"3","building:min_level":"2","layer":"3","man_made":"bridge"} */
const W1434786784: XY[] = [[390.3, -32.1], [392.6, -32.1], [395.1, -32.1], [395.0, -73.8], [392.9, -73.7], [392.6, -73.7], [390.3, -73.7], [390.3, -32.1]]
/** way/1434786785 {"bridge:structure":"beam","building":"bridge","building:levels":"3","building:min_level":"2","layer":"3","man_made":"bridge"} */
const W1434786785: XY[] = [[297.9, -32.3], [300.1, -32.3], [302.8, -32.3], [303.0, -73.6], [300.6, -73.6], [300.6, -73.6], [298.1, -73.6], [297.9, -32.3]]
/** way/1434786786 {"building":"bridge","building:levels":"3","building:min_level":"2","layer":"3","man_made":"bridge"} */
const W1434786786: XY[] = [[205.9, -73.4], [206.1, -32.1], [207.0, -32.1], [208.4, -32.1], [210.8, -32.1], [210.9, -73.4], [208.5, -73.4], [208.4, -73.4], [205.9, -73.4]]

// ---------------------------------------------------------------------------
// Terminal 2

const ANCHOR = { lng: -157.9204291, lat: 21.3308717, x: 258, y: -253 }

/** The eighteen curb pavilions (x extents; lidar). */
const PAVILIONS: XY[] = [[38, 60], [66, 90], [96, 120], [123, 150], [153, 180], [183, 207], [213, 237], [240, 267], [270, 297], [306, 333], [336, 360], [366, 390], [396, 420], [423, 450], [453, 480], [483, 507], [510, 537], [540, 567]]
const PAV_Y0 = -86, PAV_Y1 = -74, PAV_EAVE = 12.1, PAV_PEAK = 15.1

/** Garden trees from lidar crown tops: [x, y, height, kind (0 palm, crown radius otherwise)]. */
const GARDEN_TREES: [number, number, number, number][] = [
  [279, -257, 25.5, 0], [280, -229, 23.8, 0], [285, -238, 24.1, 0], [295, -226, 21.9, 0], [297, -270, 24.2, 0],
  [298, -248, 23.6, 0], [307, -263, 24.5, 0], [313, -240, 19.4, 0], [318, -249, 21.6, 0], [322, -256, 24.1, 0], [273, -249, 17.5, 0],
  [236, -194, 10.5, 6], [310, -224, 14.1, 6], [332, -238, 14.9, 7], [252, -207, 7.0, 3], [244, -213, 8, 3], [347, -212, 5.5, 3], [342, -203, 5.4, 2.5],
]

export function buildT2(detail: boolean) {
  const stone = new Part(), win = new Part(), steel = new Part(), glass = new Part(), fascia = new Part(), green = new Part()
  const roof = stone // roofs are the pale concrete; `steel` is the roadway deck, the canopy and the jet bridges
  const R = (r: XY[]) => ring(r, detail)
  const solids: XY[][] = [] // airside walls the jet bridges reach for
  const winBand = (r: XY[], z0: number, z1: number, o: { bay?: number; minLen?: number; keep?: (a: XY, b: XY) => boolean } = {}) =>
    panels(win, r, z0, z1, { bay: o.bay ?? (detail ? 7 : 22), gap: detail ? 1.4 : 2.5, end: 1.5, minLen: o.minLen ?? (detail ? 6 : 14), out: 0.05, keep: o.keep })
  /** A block; `eave` draws the dark band of glazing in the shadow under the roof edge round it (airside). */
  const mass = (r: XY[], h: number, wins?: [number, number][], o: { bevel?: number; keep?: (a: XY, b: XY) => boolean; z0?: number; eave?: boolean } = {}) => {
    if (r.length < 3) return
    const rr = block(stone, roof, r, o.z0 ?? 0, h, detail ? (o.bevel ?? 0.5) : 0)
    if (o.eave) stripe(win, rr, h - 3.0, h - 0.6)
    if (!o.eave || detail) for (const [a, b] of wins ?? []) winBand(rr, a, b, { keep: o.keep })
    return rr
  }
  const E = { eave: true }

  // --- main body (1434507593): curb links 7.8, body 9.8, airside overhang 8.1
  const body = R(W1434507593)
  mass(band(body, 'y', PAV_Y0 - 0.5), 7.8)
  mass(band(body, 'y', -181, PAV_Y0 - 0.5), 9.8, [[5.6, 8.6]])
  const over = band(body, 'y', -Infinity, -181)
  if (over.length) { mass(over, 8.1, [[1.2, 4.2]], E); solids.push(over) }

  // --- curb pavilions with their glass lanterns
  for (const [x0, x1] of PAVILIONS) {
    const r = rect(x0, PAV_Y0, x1, PAV_Y1)
    block(stone, roof, r, 0, PAV_EAVE, detail ? 0.4 : 0)
    winBand(r, 6.2, 11.2, { bay: detail ? 5 : 22, minLen: 10, keep: (a, b) => Math.abs(a[1] - b[1]) < 0.1 && a[1] > PAV_Y1 - 1 })
    const cx = (x0 + x1) / 2, cy = (PAV_Y0 + PAV_Y1) / 2
    if (detail) {
      walls(stone, rect(cx - 5, cy - 5.2, cx + 5, cy + 5.2), PAV_EAVE, PAV_EAVE + 0.5)
      pyramid(glass, cx - 5, cy - 5.2, cx + 5, cy + 5.2, PAV_EAVE + 0.5, PAV_PEAK, 0.8)
    } else pyramid(glass, cx - 4.8, cy - 5, cx + 4.8, cy + 5, PAV_EAVE, PAV_PEAK, 0.8)
  }

  // --- lobby blocks: flat roofs with a front clerestory, vaulted middle bays
  for (const [w, xa, xb] of [[W478886070, 216, Infinity], [W478886073, -Infinity, 384]] as [XY[], number, number][]) {
    const r = R(w)
    const flat = xa === 216 ? band(r, 'x', -Infinity, 216) : band(r, 'x', 384)
    const mid = xa === 216 ? band(r, 'x', 216) : band(r, 'x', -Infinity, 384)
    mass(flat, 14.0, [[10.6, 13.2]], { keep: (a, b) => Math.abs(a[1] - b[1]) < 0.5 && a[1] > -95 })
    const fr = band(flat, 'y', -93)
    if (fr.length) { block(stone, roof, fr, 14.0, 15.3, 0.3); winBand(fr, 14.1, 15.0, { keep: (a, b) => a[0] > b[0] && Math.abs(a[1] - b[1]) < 0.5 }) }
    if (mid.length) {
      const xs = mid.map((p) => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs)
      mass(mid, 11.4, [[9.6, 11.0]], { keep: (a, b) => Math.abs(a[1] - b[1]) < 0.5 && a[1] > -95 })
      barrel(roof, stone, x0, x1, -91, -126, 11.4, 13.2, detail ? 8 : 4)
    }
  }

  // --- the office block and the old control tower
  const office = R(W67394802)
  block(stone, roof, office, 0, 34, detail ? 0.5 : 0.4)
  for (let f = 0; f < 7; f++) { const z = 15 + f * 2.75; if (detail || f % 2 === 0) winBand(office, z, z + (detail ? 1.5 : 3.6), { bay: detail ? 5 : 30, minLen: 8 }) }
  {
    const t = R(W1434507624), xs = t.map((p) => p[0]), ys = t.map((p) => p[1])
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2
    block(stone, null, t, 34, 37.6, 0)
    const seg = 8, cab = (r: number, z: number): XY[] => Array.from({ length: seg }, (_, i) => [cx + r * Math.cos((i + 0.5) * Math.PI / 4), cy + r * Math.sin((i + 0.5) * Math.PI / 4)] as XY)
    walls(stone, cab(5.2, 0), 37.6, 38.1)
    cap(stone, cab(5.2, 0), 37.6, false)
    walls(win, cab(5.2, 0), 38.1, 40.3, cab(5.7, 0))
    block(stone, roof, cab(5.9, 0), 40.3, 40.8, 0.2)
    post(stone, cx, cy, detail ? 0.25 : 0.4, 40.8, 44.8)
    if (detail) { post(stone, cx + 2, cy + 1, 0.15, 40.8, 43.2); box(stone, roof, rect(cx - 1.5, cy - 2.5, cx + 0.5, cy - 0.8), 40.8, 42, 0) }
  }
  mass(R(W1434507582), 14.3, [[6.5, 13]])

  // --- airside ranges
  for (const w of [W1009147291, W1009147292]) mass(R(w), 13.4, [[6, 9.5]], E)
  for (const w of [W1434507594, W1434507596]) {
    const r = R(w)
    mass(r, 9.7, [[2, 5.6]], E)
    const m = band(r, 'y', -163, -159)
    if (m.length) { block(stone, roof, m, 9.7, 15.6, 0.25); winBand(m, 11, 15, { bay: detail ? 4 : 10 }) }
  }
  { const r = R(W1434507595); mass(r, 13.0, [[10, 12.2]]); const c = band(r, 'x', 262, 330); if (c.length) mass(c, 15.1, [[13.2, 14.6]], { z0: 13 }) }
  mass(R(W1434507589), 10.1, [[2, 6.2]], E)
  for (const w of [W1434507591, W1434507592]) { const r = R(w); mass(r, 10.0, [[2, 6.2]], E); solids.push(r) }
  for (const w of [W1434507635, W1434507639]) mass(R(w), 13.3, [[10.6, 12.6]], { z0: 10 })
  mass(R(W1434507590), 10.0)
  mass(R(W1434507625), 16.0, [[5.6, 8.6], [10, 12.4]], E)
  for (const w of [W1434507597, W1434507598, W1009288534]) mass(R(w), 5.3, [[1.4, 4.4]])
  { const r = R(W801830203); mass(r, 12.8, [[4, 8.8]], E); solids.push(r) }

  // --- Central Concourse: V arms and the pier with its clerestory
  for (const w of [W1434507637, W1434507638]) { const r = R(w); mass(r, 10.0, [[2, 6.2]], E); solids.push(r) }
  { const r = R(W1434507634); mass(r, 10.3, [[2, 6.4]], E); solids.push(r)
    block(stone, roof, rect(291, -418, 312, -320), 10.3, 13.8, 0.3); winBand(rect(291, -418, 312, -320), 10.8, 13.2, { bay: detail ? 6 : 16 }) }

  // --- open roofs: the covered garden walkways, the west porte-cochère roof
  for (const w of [W1434507587, W1434507588]) shelter(roof, stone, R(w), 7.7, 8.4, detail ? 6 : 12)
  shelter(roof, stone, R(W478886069), 4.4, 5.1, detail ? 8 : 16)

  // --- garden shelters: the Japanese teahouse (hipped) and the Chinese pavilion (tiered)
  {
    const t = R(W1434507633), xs = t.map((p) => p[0]), ys = t.map((p) => p[1])
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    shelter(fascia, stone, rect(x0 + 0.5, y0 + 0.5, x1 - 0.5, y1 - 0.5), 3.2, 3.5, 4, { postW: 0.3, under: detail })
    pyramid(steel, x0 - 0.3, y0 - 0.3, x1 + 0.3, y1 + 0.3, 3.5, 7.0, 2.5)
  }
  {
    const t = R(W1275062280), xs = t.map((p) => p[0]), ys = t.map((p) => p[1])
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2
    const hex = (r: number): XY[] => Array.from({ length: 6 }, (_, i) => [cx + r * Math.cos(i * Math.PI / 3), cy + r * Math.sin(i * Math.PI / 3)] as XY)
    for (const [x, y] of hex(2.6)) post(fascia, x, y, 0.3, 0, 3)
    lathe(fascia, cx, cy, [[0.01, 3], [4.2, 3], [3.0, 3.8], [2.2, 4.1], [3.0, 4.3], [1.8, 5.2], [0.2, 5.6]], 6, 0)
  }

  // --- garage bridges: three glazed links across the roadway at the upper level
  for (const w of [W1434786784, W1434786785, W1434786786]) {
    const r = R(w)
    block(stone, roof, r, 11, 15.8, detail ? 0.3 : 0.2, stone)
    winBand(r, 12, 15, { bay: detail ? 4 : 12, minLen: 8 })
  }

  // --- curbside canopy: a metal roof over the curb with a salmon fascia, on a column row
  {
    const c = detail ? R(W1003725993) : clean(W1003725993, 3)
    walls(fascia, c, 8.6, 9.6)
    cap(steel, c, 9.6)
    cap(stone, c, 8.6, false)
    postRow(stone, [[-85, -63.5], [600, -63.5]], detail ? 15 : 30, detail ? 0.6 : 0.8, 5.3, 8.6)
  }

  // --- departures roadway deck on piers
  {
    const deck: XY[] = clean([[-30, -36], [618, -36], [624, -34], [632, -30], [636, -40], [636, -74], [-89, -74], [-89, -58], [-82, -47], [-70, -42], [-30, -42]])
    walls(stone, deck, 4.2, 5.3)
    cap(steel, deck, 5.3)
    cap(stone, deck, 4.2, false)
    walls(stone, clean([[-30, -36], [618, -36], [618, -37], [-30, -37]]), 5.3, 6.3) // north parapet
    if (detail) cap(stone, clean([[-30, -36], [618, -36], [618, -37], [-30, -37]]), 6.3)
    for (const y of detail ? [-40, -52, -64] : [-48]) postRow(stone, [[-20, y], [630, y]], detail ? 25 : 40, detail ? 1.2 : 1.8, 0, 4.2)
  }

  // --- jet bridges
  jetBridgesFor(steel, steel, GATES.filter(([r]) => /^[DEF]/.test(r)), solids, detail)

  // --- garden trees (not mapped in OSM)
  GARDEN_TREES.forEach(([x, y, h, r], i) => r === 0 ? palm(stone, green, x, y, h, detail, i) : shadeTree(stone, green, x, y, h, r, detail))

  return [
    { part: stone, material: HNL.stone },
    { part: win, material: HNL.window },
    { part: steel, material: HNL.steel },
    { part: glass, material: HNL.glass },
    { part: fascia, material: HNL.fascia },
    { part: green, material: HNL.foliage },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    await save(`hnl-airport-terminal-2${detail ? '.detail' : ''}.glb`, 'Daniel K. Inouye International Airport Terminal 2', buildT2(detail),
      { cx: ANCHOR.x, cy: ANCHOR.y, height: 44.8, detail })
  }
}
