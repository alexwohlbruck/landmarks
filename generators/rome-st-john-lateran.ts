/**
 * Archbasilica of St John Lateran (San Giovanni in Laterano), Rome:
 * procedural, CC0-1.0, no textures.
 *   bun generators/rome-st-john-lateran.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 77.3: +y points east-
 * north-east, out of Galilei's main facade toward Piazza di Porta San
 * Giovanni; -x is the north side with the transept loggia and its twin bell
 * towers on Piazza San Giovanni in Laterano. The bearing is the direction of
 * OSM's long edges. Origin: the centroid of the OSM outline relation/36444 at
 * 12.5056221, 41.8857623. y = 0 is the lowest ground the map draws.
 *
 * Modelled: the body on OSM's plan: the five-aisled nave (the central nave
 * higher, with its gabled roof), the transept across the west end, the
 * apse end, the chapels and annexes; Galilei's east facade: the portico
 * block, the giant order of paired columns/pilasters over five bays, the
 * two storeys of arched openings (portico and the Benediction loggia), the
 * central bay's pediment, the attic balustrade with the fifteen colossal
 * statues and Christ raised on the central pedestal; on the north transept,
 * Fontana's two-storey loggia of five arches and the two medieval bell
 * towers with their arcaded belfries and grey spires.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: relation/36444 (building=basilica,
 *   wikidata Q84090). The Lateran Palace (relation/2752093), the Baptistery
 *   (way/44132631) and the Palazzo dei Canonici (relation/2749336) are
 *   separate buildings, left to the map.
 * - Published (Wikipedia it "Basilica di San Giovanni in Laterano"): five
 *   aisles; Galilei's facade (1732-35) with paired giant Composite order;
 *   the statues of Christ, the two Johns and the Doctors of the Church; the
 *   north transept facade with Fontana's Benediction loggia framed by two
 *   medieval bell towers.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Livioandronico2013, "Archbasilica of St. John Lateran.jpg", CC BY-SA 4.0
 *     (the east facade square on, at night: every proportion, the statues);
 *     https://commons.wikimedia.org/wiki/File:Archbasilica_of_St._John_Lateran.jpg
 *   2 Palickap, "Roma, Basilica di San Giovanni in Laterano, facciata
 *     laterale.jpg", CC BY-SA 4.0 (the north transept: loggia, towers);
 *     https://commons.wikimedia.org/wiki/File:Roma,_Basilica_di_San_Giovanni_in_Laterano,_facciata_laterale.jpg
 * - Terrain: Mapterhorn z13 only; it rises about 4 m to the west end.
 *   Elevation 0.
 *
 * Numbers
 * - From OSM: the plan; the facade's width (64.8 m, the outline's east edge).
 * - Measured on photo 1 (giant order 64.8 m = 547 px): the giant order to
 *   26.7 m, the cornice 35, the balustrade 40.6, the statues 6.2 m, Christ's
 *   pedestal 49.8 and Christ to 57; the pediment 27 m wide, apex 42; the
 *   paired pilasters, single pilasters and paired columns at 26.1-32.3,
 *   17.5-20.9 and 5.1-12.6 m either side of the centre; the lower openings
 *   to 11.3 m, the upper arches 16-28.4 m, the central one 10 m wide.
 * - The Corsini Chapel's dome (photo 1, left): drum 18-24, dome to 30,
 *   lantern 33 (estimated).
 * - Measured on photo 2 (loggia 32 m wide, 15.25 px/m): the loggia's
 *   balustrade at 23.6 m, the end wall above it to 29, the lower arches'
 *   crowns 8.6, the upper 19.7; the towers about 6 m square standing about
 *   20 m apart, their tops 32.5 m and spire tips 38 m at the loggia's scale,
 *   enlarged for their distance behind it to 38 and 46.6 (estimated).
 * - Estimated: the nave (central 16 m wide, walls to 32, ridge 37), aisles
 *   22, transept 32, apse end 26, annexes 18.
 *
 * Night: the facade is floodlit (photo 1), the windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { earcut, extrude, prism, rect, save, type XY } from './dc-wwii-memorial'

const trav = new Part()
const body = new Part()
const tile = new Part()
const dark = new Part()
const lead = new Part()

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
/** A colossal statue as bold masses: robed body, shoulders, head. */
const statue = (x: number, y: number, z: number, h: number) => {
  // Bold enough for a phone: 2.8 m across the robe, 2 m at the shoulders.
  prism(trav, oct(x, y, 1.45), z, z + h * 0.35, 0.15)
  prism(trav, oct(x, y, 1.2), z + h * 0.35, z + h * 0.62, 0.15)
  prism(trav, oct(x, y, 1.0), z + h * 0.62, z + h * 0.8, 0.15)
  prism(trav, oct(x, y, 0.55), z + h * 0.8, z + h, 0.15)
}
/** A regular n-gon's outline (default eight sides). */
function oct(cx: number, cy: number, r: number, n = 8): XY[] {
  return Array.from({ length: n }, (_, k) => [cx + r * Math.cos((k / n) * Math.PI * 2 + Math.PI / n), cy + r * Math.sin((k / n) * Math.PI * 2 + Math.PI / n)] as XY)
}

// The body on OSM's plan, in parts.
box(body, -42.3, 22.6, -43.6, 62.0, 0, 22)          // the aisles
box(body, -18.0, -2.0, -43.6, 62.0, 22, 32)          // the nave walls above
{
  const x0 = -18, x1 = -2, m = -10, y0 = -43.6, y1 = 62, e = 32, r = 37
  tile.quad([x0, y0, e], [m, y0, r], [m, y1, r], [x0, y1, e]); tile.quad([m, y0, r], [x1, y0, e], [x1, y1, e], [m, y1, r])
  tri(body, [x0, y0, e], [x1, y0, e], [m, y0, r], [0, -1, 0])
}
box(tile, -42.3, -18.0, -43.6, 62.0, 22, 22.3)
// The nave's clerestory: Borromini's arched windows, eleven a side.
for (let i = 0; i < 11; i++) {
  const y = -6 + i * 6.2
  face(dark, arch(y, 1.3, 24.5, 28.7), (u, v) => [-18.04, u, v], [-1, 0, 0])
  face(dark, arch(y, 1.3, 24.5, 28.7), (u, v) => [-1.96, u, v], [1, 0, 0])
}
box(tile, -2.0, 22.6, -43.6, 62.0, 22, 22.3)
box(body, -53.2, 60.9, -43.6, -9.4, 0, 30)             // the transept
box(tile, -53.2, 60.9, -43.6, -9.4, 30, 30.3)
box(body, -43.9, 23.8, -73.7, -43.6, 0, 26)            // the apse end
box(body, 22.6, 60.9, -9.4, 27.3, 0, 18)               // annexes, south
box(body, 22.6, 42.6, 27.3, 57.9, 0, 18)
box(body, -53.6, -41.0, 19.2, 37.9, 0, 18)             // chapels, north
box(body, -58.8, -42.4, 37.9, 52.9, 0, 18)
box(body, -42.4, -41.0, 52.9, 67.1, 0, 18)

// The east facade (photo 1, 8.44 px/m): the portico block, the giant order,
// two tiers of openings, the entablature, the pediment over the central bay,
// the attic balustrade and the fifteen statues.
{
  const Y = 72.3, X0 = -42.2, X1 = 22.6, C = -9.8, CAP = 26.7, COR = 35, BAL = 40.6
  box(trav, X0, X1, 62.0, Y, 0, CAP)
  // Entablature, its cornice standing forward, and the attic.
  box(trav, X0, X1, 62.0, Y + 1.2, CAP, COR - 1.2)
  box(trav, X0 - 0.5, X1 + 0.5, 61.5, Y + 2.0, COR - 1.2, COR, 0.25)
  box(trav, X0 + 0.3, X1 - 0.3, 62.5, Y + 0.6, COR, BAL - 1.0)
  box(trav, X0, X1, 62.2, Y + 0.9, BAL - 1.0, BAL, 0.2)
  // The bays between the giant members: [centre offset, half-width].
  const bays: [number, number][] = [[-23.5, 2.6], [-15.05, 2.45], [0, 5.1], [15.05, 2.45], [23.5, 2.6]]
  for (const [o, w] of bays) {
    const m = C + o, hw = o === 0 ? 3.6 : w - 0.4
    // Lower openings: square-headed, to 11.3 m (the portico).
    face(dark, [[m - hw, 0], [m + hw, 0], [m + hw, 11.3], [m - hw, 11.3]], (u, v) => [u, Y + 0.04, v], [0, 1, 0])
    // Upper openings: round-headed, from the balcony at 16 m to 28.4 m
    // (the central one, the Benediction loggia, 10 m wide).
    const r = o === 0 ? 4.6 : hw
    face(dark, arch(m, r, 16, 28.4 - r - (o === 0 ? 1.6 : 0)), (u, v) => [u, Y + 0.04, v], [0, 1, 0])
    // The balcony slab between the tiers.
    box(trav, m - w, m + w, Y, Y + 0.7, 14.6, 16)
  }
  // The giant order: paired pilasters at the corners, single broad ones
  // between the side bays, paired columns framing the central bay, which
  // stands forward.
  const pil = (o0: number, o1: number, d: number) => {
    box(trav, C + o0, C + o1, Y, Y + d, 0, CAP, 0.2)
    box(trav, C + o0 - 0.3, C + o1 + 0.3, Y, Y + d + 0.3, CAP - 1.6, CAP, 0.15)
  }
  for (const s of [-1, 1]) {
    const L = (a: number, b: number) => (s < 0 ? [-b, -a] : [a, b]) as [number, number]
    pil(...L(26.1, 28.9), 1.0); pil(...L(29.5, 32.3), 1.0)
    pil(...L(17.5, 20.9), 1.0)
    for (const [a, b] of [[5.1, 7.9], [9.8, 12.6]]) {
      const [o0, o1] = L(a, b), cx = C + (o0 + o1) / 2
      prism(trav, oct(cx, Y + 2.6, 1.35), 0, CAP - 1.6, 0.15)
      box(trav, cx - 1.7, cx + 1.7, Y + 0.9, Y + 4.3, CAP - 1.6, CAP, 0.15)
    }
  }
  // The central bay's entablature forward over its columns, and the
  // pediment, 26 m wide, its apex at 42 m.
  box(trav, C - 13.2, C + 13.2, Y + 0.9, Y + 4.3, CAP, COR - 1.2)
  box(trav, C - 13.6, C + 13.6, Y + 0.9, Y + 4.9, COR - 1.2, COR, 0.25)
  const ped: XY[] = [[C - 13.6, COR], [C + 13.6, COR], [C, 42]]
  extrude(trav, ped, Y + 0.9, Y + 4.9, (u, v, w) => [u, w, v])
  // Christ on the central pedestal behind the pediment, and the fourteen
  // saints on pedestals along the balustrade (photo 1: two over each
  // corner pair, one over each single pilaster, two over each column pair,
  // and two on each return).
  box(trav, C - 2.6, C + 2.6, Y - 2.4, Y + 0.6, BAL, 49.8, 0.25)
  statue(C, Y - 0.9, 49.8, 7.2)
  const xs = [-30.5, -26.9, -19.2, -11.2, -6.5, 6.5, 11.2, 19.2, 26.9, 30.5]
  for (const o of xs) { box(trav, C + o - 1.2, C + o + 1.2, Y - 1.4, Y + 1.0, BAL - 1.0, BAL + 0.6); statue(C + o, Y - 0.2, BAL + 0.6, 6.2) }
  for (const x of [X0 + 1.2, X1 - 1.2]) for (const y of [Y - 4.5, Y - 8.5]) statue(x, y, BAL, 6.2)
}

// The north transept (photo 2, 15.25 px/m at the loggia): Fontana's loggia
// of two storeys of five arches, the transept's end wall above it, and the
// two medieval bell towers behind with their two-stage belfries and grey
// spires.
{
  const X = -53.2, Y0 = -41.6, Y1 = -9.4
  box(trav, X, X + 7, Y0, Y1, 0, 22.2)
  box(trav, X - 0.5, X + 7, Y0 - 0.4, Y1 + 0.4, 22.2, 23.6, 0.15)
  box(trav, X + 7, X + 11, Y0 + 2, Y1 - 2, 0, 29)          // the end wall above
  face(dark, arch((Y0 + Y1) / 2, 6.5, 23.8, 23.8), (u, v) => [X + 6.96, u, v], [-1, 0, 0])
  const pitch = (Y1 - Y0) / 5
  for (let i = 0; i < 5; i++) {
    const m = Y0 + pitch * (i + 0.5), w = 2.2
    face(dark, arch(m, w, 0, 8.6 - w), (u, v) => [X - 0.04, u, v], [-1, 0, 0])
    face(dark, arch(m, w, 11.6, 19.7 - w), (u, v) => [X - 0.04, u, v], [-1, 0, 0])
    if (i < 5) box(trav, X - 0.7, X, Y0 + pitch * i - 0.6, Y0 + pitch * i + 0.6, 0, 22.2)
  }
  box(trav, X - 0.7, X, Y1 - 0.6, Y1, 0, 22.2)
  box(trav, X - 0.6, X, Y0, Y1, 10.4, 11.6)                  // the band between
  for (const y of [Y0 + 6, Y1 - 6]) {
    const tx = X + 12, h = 38
    box(trav, tx - 3, tx + 3, y - 3, y + 3, 0, h)
    box(trav, tx - 3.3, tx + 3.3, y - 3.3, y + 3.3, 33.6, 34.2, 0.1)
    box(trav, tx - 3.4, tx + 3.4, y - 3.4, y + 3.4, h, h + 0.6, 0.1)
    // Three round-headed openings a stage, on all four faces.
    for (const [z0, z1] of [[29.6, 32.9], [34.8, 37.4]]) for (const k of [-1.7, 0, 1.7]) {
      face(dark, arch(y + k, 0.55, z0, z1 - 0.55), (u, v) => [tx - 3.04, u, v], [-1, 0, 0])
      face(dark, arch(y + k, 0.55, z0, z1 - 0.55), (u, v) => [tx + 3.04, u, v], [1, 0, 0])
      face(dark, arch(tx + k, 0.55, z0, z1 - 0.55), (u, v) => [u, y - 3.04, v], [0, -1, 0])
      face(dark, arch(tx + k, 0.55, z0, z1 - 0.55), (u, v) => [u, y + 3.04, v], [0, 1, 0])
    }
    // The octagonal grey spire, 8 m.
    const n = 8, r = 2.7, z = h + 0.6
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * Math.PI * 2 + Math.PI / 8, a1 = ((k + 1) / n) * Math.PI * 2 + Math.PI / 8
      lead.tri([tx + r * Math.cos(a0), y + r * Math.sin(a0), z], [tx + r * Math.cos(a1), y + r * Math.sin(a1), z], [tx, y, z + 8])
    }
  }
}

// The Corsini Chapel's dome beside the facade (photo 1, left).
{
  const cx = -50.5, cy = 45, n = 12
  prism(body, oct(cx, cy, 5.5, n), 18, 24, 0)
  const rows: V3[][] = []
  for (let j = 0; j <= 4; j++) {
    const a = (j / 4) * (Math.PI / 2), r = 5.2 * Math.cos(a) + 0.01, z = 24 + 6 * Math.sin(a)
    rows.push(Array.from({ length: n }, (_, k) => [cx + r * Math.cos((k / n) * Math.PI * 2), cy + r * Math.sin((k / n) * Math.PI * 2), z] as V3))
  }
  lead.loft(rows)
  prism(trav, oct(cx, cy, 1.1), 29.8, 33, 0.1)
}

const up = (n: V3) => (n[2] > 0.7 ? 0.45 : 1)
const lit = (k: number) => (p: V3, n: V3) => (p[1] > 60 || p[0] < -52 ? 1 : 0.3) * k * up(n)
console.log({ trav: trav.triangles, body: body.triangles, tile: tile.triangles, dark: dark.triangles, lead: lead.triangles })
await save('rome-st-john-lateran', 'Archbasilica of St John Lateran', [
  // Colours from photos 1 and 2, pulled to the palette's lightness: white
  // travertine facades; the ochre render of the body; terracotta roofs; the
  // dark loggias; the grey spires.
  { part: trav, material: { ...finish('lateran-travertine', 0xf7f2e8), floodlight: lit(1) } },
  { part: body, material: { ...finish('lateran-render', 0xd3b693), floodlight: lit(0.6) } },
  { part: tile, material: PALETTE.terracotta },
  { part: dark, material: finish('lateran-dark', 0x857b6f) },
  { part: lead, material: PALETTE.roof },
], { bearing: 77.3, osm: 'relation/36444' })
