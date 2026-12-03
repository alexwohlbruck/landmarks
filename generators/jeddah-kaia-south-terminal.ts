/**
 * King Abdulaziz International Airport, Jeddah: the South Terminal
 * (Saudia's terminal, opened 1981) — a broad, low, flat-roofed block with
 * a four-peaked tan tent canopy over its kerb entrance, procedural,
 * CC0-1.0, no textures.
 *
 *   bun generators/jeddah-kaia-south-terminal.ts
 *
 * Writes models/jeddah-kaia-south-terminal.glb (low) and .detail.glb.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 339.8 (the
 * airport grid; the outline's sides run 69.8/339.8). Model -x (249.8,
 * WSW) is the kerb front, facing the car parks and the ring interchange;
 * the aprons lie north (+y) and east (+x).
 * Anchor = centroid of OSM way/41399794: 39.1503071, 21.6709985.
 * y = 0 is the kerb; the site is flat (Mapterhorn here is only z12, a
 * surface model; see the Hajj Terminal's header).
 *
 * Identity (photos): a wide, low block with a pale grey flat roof
 * scattered with white plant rooms, and on its kerb front the entrance
 * canopy: tan fabric tents in two great arched bays, four peaks in a row,
 * the front edge sweeping up from posts at the bay ends to the arch
 * crowns.
 *
 * Evidence
 * - OSM: way/41399794 (South Terminal, aeroway=terminal, building=yes,
 *   no height or levels): a 171 x 162 m block with two steps out of its
 *   west side (y -61..-12 out 22 m, y 3..25 out 32 m) and two out of its
 *   east side. The west steps sit where the photos put the canopy, over
 *   86 m of the front, so they are drawn as the canopy (out to x = -116);
 *   the east steps, never photographed, as blocks at the roof height.
 *   No parts, no jet bridges mapped.
 * - Photos (Wikimedia Commons, EVIDENCE), all from aircraft on approach,
 *   2020-02-16, Amineshaker, CC BY-SA 4.0:
 *   King_Abdul_Aziz_International_Airport_-_South_Terminal_(2020-02-16).jpeg
 *     (from the west-south-west over the ring interchange: the kerb front,
 *     the canopy, the roof and its plant rooms; Terminal 1 beyond);
 *   King_Abdul_Aziz_International_Airport_-_South_Terminal_(2020-02-16)_09_16_33_041000.jpeg
 *     (from the south-west, further out);
 *   King_Abdul_Aziz_International_Airport-_South_Terminal_and_Terminal_1_(2020-02-16).jpeg.
 * - Numbers (estimated, scaled from the hazy aerials against the OSM
 *   plan): main roof 13 m with a 1 m parapet; plant rooms 3.5-4.5 m (their
 *   spread from photo 1, positions approximate); the canopy 86 m by 29 m
 *   (OSM steps), four tents of 21.5 m in two arched bays, posts 8.5 m at
 *   the bay ends, arch crowns 14 m, the back on the facade at 12 m, the
 *   peaks 22 m (they stand clear above the roof's edge in photo 1).
 * - Colours: walls pale sand, roof pale grey (photos, through haze),
 *   canopy tan fabric (clearly darker and warmer than the walls), plant
 *   rooms white.
 * Not evidenced: the facades' window pattern (drawn as two grouped
 *   glazed bands), the airside and east faces, and the tents' exact form
 *   (seen only from far above).
 * Doubts: no ground-level licensed photo of this terminal was found; the
 *   heights are scaled from oblique aerials in haze. A plain model.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { walls, lathe, inset, type XY } from './clt-terminal'
import { writeModel, panelRow, box, len2 } from './la-lax-tom-bradley-terminal'

export const BEARING = 339.8
export const ANCHOR = { lng: 39.1503071, lat: 21.6709985 }

/** The block without the kerb canopy's two steps on the west side (those are the canopy). */
const BLOCK: XY[] = [[84.6, -77.4], [-86.8, -78.1], [-86.9, -61.2], [-87.2, -11.7], [-87.4, 3.3], [-87.5, 24.8], [-73.5, 24.9], [-73.7, 45.2], [-85.7, 45.2], [-86.1, 83.4], [81.6, 84.2], [82.0, 45.9], [72.5, 45.8], [72.7, 25.5], [120.2, 25.7], [120.5, 0.2], [80.8, 0.0], [80.9, -8.0], [111.3, -7.9], [111.7, -54.3], [84.4, -54.4]]
const ROOF = 13, PARAPET = 1
/** The canopy: four tents in two arched bays along the west front, from the facade out to the OSM steps. */
const CF = -116, CB = -87, CYS = -61.2, CYN = 24.8, CN = 4, POST = 6.5, CROWN = 14, BACK = 12, CPEAK = 22

const nz = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }

/**
 * A tent over the rectangle x0..x1 by y0..y1: corners at the heights `zc`
 * ([x1,y0], [x1,y1], [x0,y1], [x0,y0]), each edge arching 2.5 m above the
 * line between its corners, rising on a logarithmic profile to a
 * small ring at CPEAK. Smooth normals facing up; the fabric is double-sided.
 */
function tent(p: Part, x0: number, y0: number, x1: number, y1: number, zc: number[], nPer: number, bands: number[]) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, r0 = 1.2
  const C: XY[] = [[x1, y0], [x1, y1], [x0, y1], [x0, y0]]
  const B: V3[] = []
  for (let s = 0; s < 4; s++) {
    const a = C[s], b = C[(s + 1) % 4]
    for (let k = 0; k < nPer; k++) {
      const u = k / nPer, bump = 4 * u * (1 - u)
      const x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u
      const ix = cx - (a[0] + b[0]) / 2, iy = cy - (a[1] + b[1]) / 2, il = Math.hypot(ix, iy)
      B.push([x + (ix / il) * 1.5 * bump, y + (iy / il) * 1.5 * bump, zc[s] + (zc[(s + 1) % 4] - zc[s]) * u + 2.5 * bump])
    }
  }
  const n = B.length
  const G: V3[][] = bands.map((s) => B.map((b) => {
    const dx = b[0] - cx, dy = b[1] - cy, d = Math.hypot(dx, dy), rho = d / r0
    const r = r0 + s * (d - r0)
    return [cx + (dx / d) * r, cy + (dy / d) * r, CPEAK - (CPEAK - b[2]) * Math.log(1 + s * (rho - 1)) / Math.log(rho)] as V3
  }))
  const N = (j: number, i: number): V3 => {
    const a1 = G[j][(i + 1) % n], a0 = G[j][(i - 1 + n) % n], b1 = G[Math.min(G.length - 1, j + 1)][i], b0 = G[Math.max(0, j - 1)][i]
    const du = [a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]], dv = [b1[0] - b0[0], b1[1] - b0[1], b1[2] - b0[2]]
    let m = nz([du[1] * dv[2] - du[2] * dv[1], du[2] * dv[0] - du[0] * dv[2], du[0] * dv[1] - du[1] * dv[0]])
    if (m[2] < 0) m = [-m[0], -m[1], -m[2]]
    return m
  }
  for (let j = 0; j < G.length - 1; j++) for (let i = 0; i < n; i++) {
    const k = (i + 1) % n
    p.tri(G[j][i], G[j][k], G[j + 1][k], undefined, undefined, undefined, [N(j, i), N(j, k), N(j + 1, k)])
    p.tri(G[j][i], G[j + 1][k], G[j + 1][i], undefined, undefined, undefined, [N(j, i), N(j + 1, k), N(j + 1, i)])
  }
  // the ring cap
  const top = G[0]
  for (let i = 1; i < n - 1; i++) p.tri(top[0], top[i], top[i + 1])
}

export function build(detail: boolean) {
  const P = { wall: new Part(), roof: new Part(), win: new Part(), fab: new Part(), trim: new Part() }
  // --- the block: walls, flat roof, parapet
  const r = box(P.wall, P.roof, BLOCK, 0, ROOF)
  walls(P.trim, r, ROOF, ROOF + PARAPET)
  // parapet top: a thin cap ring is not worth its triangles in the low model; the detail model closes it
  if (detail) {
    const inner = inset(r, 0.5).slice().reverse()
    walls(P.trim, inner, ROOF, ROOF + PARAPET)
  }
  // --- glazed bands on every long face: the arrivals floor and the departures floor
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (len2(a, b) < (detail ? 10 : 18)) continue
    const bay = detail ? 7 : 14
    panelRow(P.win, a, b, 1.2, 4.6, { bay, gap: 1.6, end: 2 })
    panelRow(P.win, a, b, 7.0, 11.0, { bay, gap: 1.6, end: 2 })
  }
  // --- plant rooms on the roof (white), from photo 1
  const units: [number, number, number, number, number][] = [[-60, 40, 16, 8, 4.5], [-15, 55, 14, 8, 4], [30, 45, 16, 8, 4.5], [60, 62, 10, 7, 3.5], [-45, -20, 14, 8, 4], [10, 0, 18, 9, 4.5], [50, -30, 12, 7, 3.5], [-70, -50, 10, 7, 3.5]]
  for (const [x, y, w, d, h] of units) box(P.trim, P.trim, [[x - w / 2, y - d / 2], [x + w / 2, y - d / 2], [x + w / 2, y + d / 2], [x - w / 2, y + d / 2]], ROOF, ROOF + h)
  // --- the kerb canopy: three tents on posts
  const bands = detail ? [0, 0.05, 0.14, 0.3, 0.55, 1] : [0, 0.2, 1]
  const W = (CYN - CYS) / CN
  for (let k = 0; k < CN; k++) {
    const ya = CYS + k * W, yb = ya + W
    // corners [x1,y0], [x1,y1], [x0,y1], [x0,y0]: back corners on the facade, front corners on posts at the bay ends, raised at the arch crowns
    const front = (j: number) => (j % 2 === 0 ? POST : CROWN)
    tent(P.fab, CF, ya, CB, yb, [BACK, BACK, front(k + 1), front(k)], detail ? 4 : 2, bands)
  }
  for (let j = 0; j <= CN; j += 2) {
    const y = CYS + j * W
    lathe(P.trim, CF, y, [[0.6, 0], [0.45, POST], [0, POST + 0.4]], detail ? 8 : 4, Math.PI / 4)
    if (detail) lathe(P.trim, CF + 14, y, [[0.45, 0], [0.45, BACK], [0, BACK + 0.3]], 8)
  }
  // the entrance glazing under the canopy (detail: door leaves)
  if (detail) for (let k = 0; k < CN; k++) {
    const ya = CYS + k * W + 4, yb = ya + W - 8
    P.trim.quad([CB - 0.2, yb, 0], [CB - 0.2, ya, 0], [CB - 0.2, ya, 3.0], [CB - 0.2, yb, 3.0])
  }
  const out: Array<{ part: Part; material: MaterialSpec }> = [
    { part: P.wall, material: { ...finish('jed-st-wall', 0xe2d4bb), floodlight: (p, n) => (n[2] > 0.5 ? 0 : p[2] < 5 ? 0.45 : 0.15) } },
    { part: P.roof, material: finish('jed-st-roof', 0xc4c2bb) },
    { part: P.win, material: PALETTE.window },
    { part: P.fab, material: { ...finish('jed-st-canopy', 0xcdb184, 0.8), doubleSided: true, floodlight: (p) => (p[2] < 14 ? 0.8 : 0.35) } },
    { part: P.trim, material: PALETTE.trim },
  ]
  return out
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: CPEAK }
  await writeModel('jeddah-kaia-south-terminal.glb', 'KAIA South Terminal', build(false), { ...o, maxTris: 5000, maxBytes: 250_000 })
  await writeModel('jeddah-kaia-south-terminal.detail.glb', 'KAIA South Terminal', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
