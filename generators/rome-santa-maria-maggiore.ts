/**
 * Basilica of Santa Maria Maggiore, Rome: procedural, CC0-1.0, no textures.
 *   bun generators/rome-santa-maria-maggiore.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 130: +y points south-
 * east, out of Fuga's front onto Piazza di Santa Maria Maggiore; -y is the
 * apse end over Piazza dell'Esquilino. Origin: the centroid of the OSM
 * outline way/131564482 at 12.4984561, 41.8975924. y = 0 is the lowest
 * ground the map draws (the Esquilino side).
 *
 * The ground falls about 4.5 m from the front to the apse end (z13 terrain;
 * the apse stands over a great stair), so the church floor is set at
 * F = 4.5 m and every wall runs down to y = 0.
 *
 * Modelled, on OSM's building:parts: Fuga's front (1743): the two-storey
 * loggia between the palace wings, its five bays (portico below,
 * Benediction loggia above with round arches), the pediments, the
 * balustrade and the statues; the palace wings with their windows; the
 * Romanesque campanile (75 m, OSM), red-brown brick with its stone bands,
 * the clock, the arcaded belfry storeys and the grey pyramidal spire; the
 * nave with its gabled roof and the aisles; the Sistine and Pauline chapels
 * with their drums, domes and lanterns; the apse end in travertine with
 * its balustrades and the great stair down to Piazza dell'Esquilino.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: way/131564482 (building=basilica) and
 *   its parts way/494854783-494854791, way/494870409-494870433 (heights
 *   12-75 m, roof shapes as tagged).
 * - Published (Wikipedia en "Santa Maria Maggiore"): the campanile 75 m,
 *   the tallest in Rome; Fuga's facade with the loggia; the two domed
 *   chapels; Rainaldi's apse front on Piazza dell'Esquilino with its stair.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 NikonZ7II, "Basilica di Santa Maria Maggiore - Roma.jpg", CC BY-SA 4.0
 *     (the front square on: loggia, wings, campanile);
 *     https://commons.wikimedia.org/wiki/File:Basilica_di_Santa_Maria_Maggiore_-_Roma.jpg
 *   2 Alexkom000, "2024-10-12 Rome, Piazza dell'Esquilino 2.jpg", CC BY 4.0
 *     (the apse end, a dome, the stair);
 *     https://commons.wikimedia.org/wiki/File:2024-10-12_Rome,_Piazza_dell%27Esquilino_2.jpg
 * - Terrain: Mapterhorn z13. Elevation 0.
 *
 * Numbers: plans and heights from OSM, measured from the church floor;
 * the facade's bay rhythm and the campanile's stages from the front photo
 * (campanile 7.6 m wide: belfries at 44-52 and 55-61 m, clock at 38).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, extrude, prism, rect, save, type XY } from './dc-wwii-memorial'

const trav = new Part()
const render = new Part()
const brick = new Part()
const tile = new Part()
const lead = new Part()
const dark = new Part()
const win = new Part()

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function face(p: Part, ring: XY[], at: (u: number, v: number) => V3, dir: V3) {
  for (const [i, j, k] of earcut(ring)) tri(p, at(...ring[i]), at(...ring[j]), at(...ring[k]), dir)
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0) {
  prism(p, rect((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2), z0, z1, b)
}
const arch = (u: number, w: number, v0: number, v1: number): XY[] => {
  const pts: XY[] = [[u - w, v0], [u + w, v0]]
  for (let k = 0; k <= 6; k++) pts.push([u + w * Math.cos((Math.PI * k) / 6), v1 + w * Math.sin((Math.PI * k) / 6)])
  return pts
}
const circle = (cx: number, cy: number, r: number, n: number): XY[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2 + Math.PI / n), cy + r * Math.sin((i / n) * Math.PI * 2 + Math.PI / n)] as XY)
/** A gabled roof, ridge along y. */
function gableY(x0: number, x1: number, y0: number, y1: number, e: number, r: number, wall: Part) {
  const m = (x0 + x1) / 2
  tile.quad([x0, y0, e], [m, y0, r], [m, y1, r], [x0, y1, e]); tile.quad([m, y0, r], [x1, y0, e], [x1, y1, e], [m, y1, r])
  tri(wall, [x0, y0, e], [x1, y0, e], [m, y0, r], [0, -1, 0]); tri(wall, [x0, y1, e], [x1, y1, e], [m, y1, r], [0, 1, 0])
}

const F = 4.5 // the church floor over the lowest ground
const H = (h: number) => F + h

// The body: nave, aisles, the apse block, chapel wings, side ranges.
box(render, -11.6, 9.2, -33.7, 39.1, 0, H(25))
gableY(-11.6, 9.2, -33.7, 39.1, H(25), H(28), render)
for (let i = 0; i < 10; i++) { const y = -28 + i * 6.6; for (const [x, d] of [[-11.64, -1], [9.24, 1]] as const) face(win, arch(y, 1.0, H(18.5), H(21.5)), (u, v) => [x, u, v], [d, 0, 0]) }
box(render, -17.8, -11.6, -33.8, 31.4, 0, H(15)); box(tile, -17.8, -11.6, -33.8, 31.4, H(15), H(15.3))
box(render, 9.2, 14.9, -33.7, 39.0, 0, H(15)); box(tile, 9.2, 14.9, -33.7, 39.0, H(15), H(15.3))
box(trav, -17.7, 14.8, -44.9, -33.8, 0, H(25)); gableY(-17.7, 14.8, -44.9, -33.8, H(25), H(26.5), trav)
// The apse: half-round, with a cone roof.
{
  const cx = -0.75, cy = -44.9, r = 9.1, n = 10
  const ring: XY[] = [[cx + r, cy]]
  for (let k = 1; k < n; k++) ring.push([cx + r * Math.cos(-(Math.PI * k) / n), cy + r * Math.sin(-(Math.PI * k) / n)])
  ring.push([cx - r, cy])
  extrude(trav, ring, 0, H(20))
  for (let k = 0; k < n; k++) {
    const a0 = -(Math.PI * k) / n, a1 = -(Math.PI * (k + 1)) / n
    tri(lead, [cx + r * Math.cos(a0), cy + r * Math.sin(a0), H(20)], [cx + r * Math.cos(a1), cy + r * Math.sin(a1), H(20)], [cx, cy, H(23)], [0, 0, 1])
  }
}
// The chapel wings and the domes (Sistine on -x, Pauline on +x).
box(trav, -42.6, -17.7, -46.5, -6.3, 0, H(25)); box(tile, -42.6, -17.7, -46.5, -6.3, H(25), H(25.4))
box(trav, 14.8, 41.0, -46.6, -4.4, 0, H(25)); box(tile, 14.8, 41.0, -46.6, -4.4, H(25), H(25.4))
for (const cx of [-29.8, 27.7]) {
  const cy = -18.2
  prism(trav, circle(cx, cy, 8.4, 8), H(25), H(34), 0.2)
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8, rr = 8.4 * Math.cos(Math.PI / 8) + 0.04
    const px = cx + rr * Math.cos(a), py = cy + rr * Math.sin(a), tx = -Math.sin(a), ty = Math.cos(a)
    win.quad([px - tx * 0.8, py - ty * 0.8, H(27.5)], [px + tx * 0.8, py + ty * 0.8, H(27.5)], [px + tx * 0.8, py + ty * 0.8, H(31)], [px - tx * 0.8, py - ty * 0.8, H(31)])
  }
  // The dome: a ribbed hemisphere in lead, then the lantern.
  const rows = 4, n = 12
  for (let j = 0; j < rows; j++) for (let k = 0; k < n; k++) {
    const e0 = (Math.PI / 2) * (j / rows), e1 = (Math.PI / 2) * ((j + 1) / rows), a0 = (k / n) * Math.PI * 2, a1 = ((k + 1) / n) * Math.PI * 2
    const q = (a: number, e: number): V3 => [cx + 7.9 * Math.cos(e) * Math.cos(a), cy + 7.9 * Math.cos(e) * Math.sin(a), H(34) + 11 * Math.sin(e)]
    lead.quad(q(a0, e0), q(a1, e0), q(a1, e1), q(a0, e1))
  }
  prism(trav, circle(cx, cy, 1.5, 8), H(44.8), H(49), 0.1)
  prism(lead, circle(cx, cy, 1.0, 8), H(49), H(51.5), 0.3)
}
// The side ranges along the aisles (north and south).
box(render, -27.4, -17.8, -11.1, 15.3, 0, H(13)); box(tile, -27.4, -17.8, -11.1, 15.3, H(13), H(13.3))
box(render, -41.6, -17.8, 15.0, 27.8, 0, H(25)); box(tile, -41.6, -17.8, 15.0, 27.8, H(25), H(25.3))
box(render, -29.4, -17.7, 27.7, 39.4, 0, H(27)); box(tile, -29.4, -17.7, 27.7, 39.4, H(27), H(27.3))
box(render, -41.8, -29.3, 27.8, 46.9, 0, H(23)); box(tile, -41.8, -29.3, 27.8, 46.9, H(23), H(23.3))
box(render, 14.8, 37.3, -4.4, 6.8, 0, H(25)); box(tile, 14.8, 37.3, -4.4, 6.8, H(25), H(25.3))
box(render, 15.0, 30.0, 14.9, 38.9, 0, H(24)); box(tile, 15.0, 30.0, 14.9, 38.9, H(24), H(24.3))

// Fuga's front: the palace wings and the loggia between.
for (const [x0, x1] of [[-41.8, -17.7], [10.7, 37.4]]) {
  box(render, x0, x1, 39.2, 47.0, 0, H(22.5))
  box(trav, x0 - 0.3, x1 + 0.3, 38.9, 47.6, H(22.5), H(23.6), 0.2)
  box(trav, x0, x1, 39.5, 47.3, H(23.6), H(25))
  for (let x = x0 + 2.2; x < x1 - 1; x += 3.4) for (const z of [H(3), H(10), H(16.5)]) win.quad([x + 0.7, 47.04, z], [x - 0.7, 47.04, z], [x - 0.7, 47.04, z + 2.4], [x + 0.7, 47.04, z + 2.4])
  for (const x of [x0 + 0.6, x1 - 0.6]) box(trav, x - 0.6, x + 0.6, 46.8, 47.4, 0, H(22.5))
}
{
  const C = -3.5, Y = 48.2, X0 = -17.7, X1 = 10.7
  box(trav, X0, X1, 39.1, Y, 0, H(23))
  const bays = [-11.2, -5.6, 0, 5.6, 11.2]
  for (const o of bays) {
    const w = o === 0 ? 2.2 : 1.9
    face(dark, [[C + o - w, F], [C + o + w, F], [C + o + w, H(9)], [C + o - w, H(9)]], (u, v) => [u, Y + 0.04, v], [0, 1, 0])
    if (Math.abs(o) < 7) face(dark, arch(C + o, w, H(12.5), H(18.5) - w + (o === 0 ? 1.2 : 0)), (u, v) => [u, Y + 0.04, v], [0, 1, 0])
  }
  for (const o of [-14, -8.4, -2.8, 2.8, 8.4, 14]) box(trav, C + o - 0.5, C + o + 0.5, Y, Y + 0.9, F, H(22), 0.1)
  box(trav, X0, X1, 39.1, Y + 1.2, H(10.4), H(11.4), 0.15)
  // The pediments over the portico, the central one over the loggia.
  for (const [o, w, z] of [[-8.4, 4.5, 11.4], [0, 4.8, 11.4], [8.4, 4.5, 11.4], [0, 5.5, 22.5]] as const) extrude(trav, [[C + o - w, H(z)], [C + o + w, H(z)], [C + o, H(z + 2.4)]], Y - 0.3, Y + 1.2, (u, v, q) => [u, q, v])
  box(trav, X0, X1, 39.1, Y + 0.6, H(22), H(23.2), 0.15)
  for (const o of [-8.4, -5.6, 0, 5.6, 8.4]) { box(trav, C + o - 0.5, C + o + 0.5, Y - 0.6, Y + 0.3, H(24.9), H(26.8)); prism(trav, rect(C + o, Y - 0.15, 0.45, 0.35), H(26.8), H(29.3), 0.1) }
}
// The steps up to the front, from the piazza (the map's ground there is F high).
box(trav, -17.7, 10.7, 48.2, 51.5, 0, F)

// The campanile: brick, stone bands, clock, two arcaded belfries, spire.
{
  const x0 = -17.8, x1 = -10.2, y0 = 31.4, y1 = 39.4, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  box(brick, x0, x1, y0, y1, 0, H(64))
  for (const z of [30, 36, 43, 53, 62]) box(trav, x0 - 0.25, x1 + 0.25, y0 - 0.25, y1 + 0.25, H(z), H(z + 0.7))
  face(trav, circle(cx, H(39.5), 1.4, 12) as XY[], (u, v) => [u, y1 + 0.3, v], [0, 1, 0])
  for (const zb of [45, 55]) for (const d of [1, -1] as const) for (const o of [-1.6, 1.6]) {
    face(dark, arch(cx + o, 0.6, H(zb), H(zb + 4.5)), (u, v) => [u, d > 0 ? y1 + 0.04 : y0 - 0.04, v], [0, d, 0])
    face(dark, arch(cy + o, 0.6, H(zb), H(zb + 4.5)), (u, v) => [d > 0 ? x1 + 0.04 : x0 - 0.04, u, v], [d, 0, 0])
  }
  const c: V3[] = [[x0, y0, H(64)], [x1, y0, H(64)], [x1, y1, H(64)], [x0, y1, H(64)]], apex: V3 = [cx, cy, H(75)]
  for (let i = 0; i < 4; i++) lead.tri(c[i], c[(i + 1) % 4], apex)
}

// The apse end's great stair down to Piazza dell'Esquilino.
{
  // The map's ground at the stair's foot is about 2 m over the lowest point.
  const N = 6
  for (let i = 0; i < N; i++) box(trav, -24, 22, -60 + (8 * i) / N, -44.9, 0, 2.2 + ((i + 1) * (F - 2.2)) / N)
}

const up = (n: V3) => (n[2] > 0.7 ? 0.45 : 1)
const lit = (k: number) => (p: V3, n: V3) => (p[1] > 38 || p[1] < -40 ? 1 : 0.4) * k * up(n)
console.log({ trav: trav.triangles, render: render.triangles, brick: brick.triangles, tile: tile.triangles, lead: lead.triangles, dark: dark.triangles, win: win.triangles })
await save('rome-santa-maria-maggiore', 'Santa Maria Maggiore', [
  // Colours from the photos, pulled to the palette's lightness: travertine,
  // the ochre render of the wings, the campanile's red-brown brick, terracotta
  // roofs, the lead-green domes and grey spire, dark loggia openings.
  { part: trav, material: { ...finish('smm-travertine', 0xeee6d6), floodlight: lit(1) } },
  { part: render, material: { ...finish('smm-render', 0xdcbf96), floodlight: lit(0.8) } },
  { part: brick, material: { ...finish('smm-brick', 0xb07c62), floodlight: lit(1) } },
  { part: tile, material: PALETTE.terracotta },
  { part: lead, material: { ...finish('smm-lead', 0x93a39b) } },
  { part: dark, material: finish('smm-dark', 0x6e655c) },
  { part: win, material: PALETTE.window },
], { bearing: 130, osm: 'way/131564482' }, 6500)
