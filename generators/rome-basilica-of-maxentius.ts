/**
 * Basilica of Maxentius and Constantine (Basilica di Massenzio), Roman
 * Forum, Rome: procedural, CC0-1.0, no textures. What stands: the north
 * aisle's three great coffered vaults and its back wall with Constantine's
 * apse; the low remains to the east.
 *   bun generators/rome-basilica-of-maxentius.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 24.5: +y points
 * north-north-east (the back wall, on Via dei Fori Imperiali), -y south
 * toward the Forum, where the vaults stand open; x runs along the aisle
 * (bearing 114.5). The bearing is the direction of OSM's short edges.
 * Origin: the centroid of relation/1841123 at 12.4884338, 41.8920004. y = 0
 * is the lowest ground the map draws under it.
 *
 * Modelled: the aisle block on OSM's plan (x -41.7 to 35.3, y -12 to 10.7)
 * with its three bays open to the south, each a barrel vault 20.25 m wide
 * springing at 14.25 m with its crown at 24.5 m, the coffered soffits and
 * the bays' walls in a darker shade; the solid brick mass above to a broken
 * top at 28-31 m; on the back, two tiers of three round-headed windows in
 * each outer bay, and the central bay's apse (OSM's ring relation/1841125)
 * with its half-dome; the east end (relation/1841123's east part) as a lower
 * broken mass, the low annex strip behind the east bay and the east wall
 * stub running south (relation/1841146).
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the site relation/1841078 ("Basilica di
 *   Massenzio", historic=archaeological_site, not a building); inside it
 *   relation/1841123 (the aisle, building=yes), relation/1841125 (the apse
 *   ring and the strip behind, ruins), relation/1841146 (the east wall
 *   stub, ruins), relation/1841158, 1841161, 1841162 (thin strips at the
 *   east end).
 * - Published (Wikipedia en "Basilica of Maxentius"): 100 x 65 m; the north
 *   aisle's three barrel vaults, 24.5 m high and about 20.5 m wide, are what
 *   stands; brick-faced concrete; the vaults coffered.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Jebulon, "Basilica Maxentius Constantine Rome.jpg", CC0 (the vaults'
 *     coffers through their arches; the brick colour);
 *     https://commons.wikimedia.org/wiki/File:Basilica_Maxentius_Constantine_Rome.jpg
 *   2 Kaga tau, "Basilica of Maxentius and Constantine (Rome) - Exterior view
 *     (2020).jpg", CC BY-SA 4.0 (the back wall from the north: the two tiers
 *     of three windows, the apse with its half-dome, the broken top);
 *     https://commons.wikimedia.org/wiki/File:Basilica_of_Maxentius_and_Constantine_(Rome)_-_Exterior_view_(2020).jpg
 * - Terrain: Mapterhorn z13, nearly flat here (1 m). Elevation 0.
 *
 * Numbers
 * - From OSM: the plan, the apse ring (radius 12.2 to 15.6 m).
 * - Published: the crown 24.5 m; the span about 20.5.
 * - Measured on photo 2 (bay width 20.25 m): the windows 2.6 m wide, the
 *   lower tier 5 to 12 m, the upper 15 to 24 m; the apse wall to 14 m and
 *   its half-dome to 21 m; the back wall's top at 30-31 m.
 * - Estimated: the piers (3.25 m), the front's broken top (28-29 m), the
 *   east end and annex heights (12 and 6 m), the east wall stub (4 m).
 *
 * Night: floodlit from the Forum side.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, extrude, prism, rect, save, type XY } from './dc-wwii-memorial'

const brick = new Part()
const vault = new Part()
const win = new Part()
const lead = new Part()

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) {
  tri(p, a, b, c, dir)
  tri(p, a, c, d, dir)
}
function face(p: Part, ring: XY[], at: (u: number, v: number) => V3, dir: V3) {
  for (const [i, j, k] of earcut(ring)) tri(p, at(...ring[i]), at(...ring[j]), at(...ring[k]), dir)
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0) {
  prism(p, rect((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2), z0, z1, b)
}
const roundHead = (u: number, w: number, v0: number, v1: number): XY[] => {
  const pts: XY[] = [[u - w, v0], [u + w, v0]]
  for (let k = 0; k <= 6; k++) pts.push([u + w * Math.cos((Math.PI * k) / 6), v1 + w * Math.sin((Math.PI * k) / 6)])
  return pts
}

const X0 = -41.7, X1 = 35.3, YS = -12.0, YN = 10.7, YI = 7.0 // block, inner face of the back wall
const SPAN = 10.125, SPRING = 14.25, TOPF = 28.5, TOPB = 30.5
const BAYS = [-27.925, -4.3, 19.325] // bay centres
const SEG = 10

// The front (south) face with the three openings, and the back and ends.
{
  const ring: XY[] = [[X0, 0]]
  for (const c of BAYS) {
    ring.push([c - SPAN, 0], [c - SPAN, SPRING])
    for (let k = 1; k < SEG; k++) {
      const a = Math.PI - (Math.PI * k) / SEG
      ring.push([c + SPAN * Math.cos(a), SPRING + SPAN * Math.sin(a)])
    }
    ring.push([c + SPAN, SPRING], [c + SPAN, 0])
  }
  ring.push([X1, 0], [X1, TOPF], [X0, TOPF])
  face(brick, ring, (u, v) => [u, YS, v], [0, -1, 0])
  quad(brick, [X0, YN, 0], [X1, YN, 0], [X1, YN, TOPB], [X0, YN, TOPB], [0, 1, 0])
  for (const [x, d] of [[X0, -1], [X1, 1]] as const) face(brick, [[YS, 0], [YN, 0], [YN, TOPB], [YS, TOPF]], (u, v) => [x, u, v], [d, 0, 0])
  // The top, broken: sloping back to the higher rear, and a few blocks.
  quad(brick, [X0, YS, TOPF], [X1, YS, TOPF], [X1, YN, TOPB], [X0, YN, TOPB], [0, -0.1, 1])
  box(brick, -20.0, 2.0, 0.0, YN, TOPB - 0.5, TOPB + 1.2)
  box(brick, 12.0, 30.0, 2.0, YN, TOPB - 0.5, TOPB + 0.8)
}
// Inside each bay: the side walls, the back wall, the coffered vault.
for (const c of BAYS) {
  for (const s of [-1, 1] as const) quad(vault, [c + s * SPAN, YS, 0], [c + s * SPAN, YI, 0], [c + s * SPAN, YI, SPRING], [c + s * SPAN, YS, SPRING], [-s, 0, 0])
  const back: XY[] = [[c - SPAN, 0], [c + SPAN, 0]]
  for (let k = 0; k <= SEG; k++) back.push([c + SPAN * Math.cos((Math.PI * k) / SEG), SPRING + SPAN * Math.sin((Math.PI * k) / SEG)])
  face(vault, back, (u, v) => [u, YI, v], [0, -1, 0])
  for (let k = 0; k < SEG; k++) {
    const a0 = (Math.PI * k) / SEG, a1 = (Math.PI * (k + 1)) / SEG, am = (a0 + a1) / 2
    const p = (a: number, y: number): V3 => [c + SPAN * Math.cos(a), y, SPRING + SPAN * Math.sin(a)]
    quad(vault, p(a0, YS), p(a1, YS), p(a1, YI), p(a0, YI), [-Math.cos(am), 0, -Math.sin(am)])
  }
  // The coffers' grid read as the darker vault and a lighter rib at the
  // front edge of each vault (the arch's brick ring, photo 1).
  const ring: XY[] = []
  for (let k = 0; k <= SEG; k++) ring.push([c + (SPAN + 1.2) * Math.cos((Math.PI * k) / SEG), SPRING + (SPAN + 1.2) * Math.sin((Math.PI * k) / SEG)])
  for (let k = SEG; k >= 0; k--) ring.push([c + SPAN * Math.cos((Math.PI * k) / SEG), SPRING + SPAN * Math.sin((Math.PI * k) / SEG)])
  face(brick, ring, (u, v) => [u, YS - 0.25, v], [0, -1, 0])
}

// Back windows: two tiers of three in the outer bays.
for (const c of [BAYS[0], BAYS[2]]) for (const dx of [-5.2, 0, 5.2]) {
  face(win, roundHead(c + dx, 1.3, 5.0, 10.7), (u, v) => [u, YN + 0.04, v], [0, 1, 0])
  face(win, roundHead(c + dx, 1.3, 15.0, 22.7), (u, v) => [u, YN + 0.04, v], [0, 1, 0])
}

// The apse behind the central bay: a half-ring wall and its half-dome.
{
  const cx = -5.3, cy = YN - 1.0, r0 = 12.2, r1 = 15.6, H = 14.0, N = 10
  const pt = (r: number, a: number, z: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
  for (let k = 0; k < N; k++) {
    const a0 = (Math.PI * k) / N, a1 = (Math.PI * (k + 1)) / N, am = (a0 + a1) / 2
    quad(brick, pt(r1, a0, 0), pt(r1, a1, 0), pt(r1, a1, H), pt(r1, a0, H), [Math.cos(am), Math.sin(am), 0])
    // The half-dome, flattened (photo 2), in its lead-grey.
    const D = 7.0, rows = 3
    for (let j = 0; j < rows; j++) {
      const e0 = (Math.PI / 2) * (j / rows), e1 = (Math.PI / 2) * ((j + 1) / rows)
      const q = (a: number, e: number): V3 => [cx + r1 * Math.cos(e) * Math.cos(a), cy + r1 * Math.cos(e) * Math.sin(a), H + D * Math.sin(e)]
      const n: V3 = [Math.cos(am) * Math.cos((e0 + e1) / 2), Math.sin(am) * Math.cos((e0 + e1) / 2), Math.sin((e0 + e1) / 2)]
      if (j < rows - 1) quad(lead, q(a0, e0), q(a1, e0), q(a1, e1), q(a0, e1), n)
      else tri(lead, q(a0, e0), q(a1, e0), q(a0, e1), n)
    }
  }
  // The dome's end wall against the block's back face.
  void r0
}

// The east end, lower and broken; the annex strip; the east wall stub.
box(brick, X1, 47.3, -10.0, 10.3, 0, 12.0)
box(brick, X1 + 2, 45.0, -6.0, 8.0, 12.0, 14.5)
box(brick, 10.4, 54.9, YN, 16.4, 0, 6.0)
box(brick, 47.3, 61.0, -11.5, 12.5, 0, 5.0)
extrude(brick, [[35.3, -15.7], [35.4, -20.0], [37.3, -19.8], [37.4, -37.7], [34.1, -37.9], [34.5, -45.0], [39.0, -45.2], [39.5, -13.9]], 0, 4.0, undefined, { caps: [false, true] })

const up = (n: V3) => (n[2] > 0.7 ? 0.4 : 1)
const lit = (k: number) => (p: V3, n: V3) => (n[1] < -0.5 || p[1] < 7 ? 1 : 0.4) * k * up(n)
console.log({ brick: brick.triangles, vault: vault.triangles, win: win.triangles, lead: lead.triangles })
await save('rome-basilica-of-maxentius', 'Basilica of Maxentius', [
  // Colours from photos 1 and 2, pulled to the palette's lightness: the
  // warm pink-orange brick; the vaults' coffers in shadow; the lead dome.
  { part: brick, material: { ...finish('maxentius-brick', 0xc99a80), floodlight: lit(1) } },
  { part: vault, material: { ...finish('maxentius-vault', 0x9e8572), floodlight: lit(0.6) } },
  { part: win, material: PALETTE.window },
  { part: lead, material: PALETTE.roof },
], { bearing: 24.5, osm: 'relation/1841123' })
