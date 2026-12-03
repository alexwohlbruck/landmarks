/**
 * El Capitolio (Capitolio Nacional de Cuba), Havana — procedural, CC0-1.0,
 * no textures.
 * bun generators/hav-capitolio.ts
 *
 * Map frame: x east, y north, z up, metres; built in the building's own
 * turned frame. Anchor at the area centroid of the OSM outer way 23872642
 * (relation/12639209): -82.3597057, 23.1352441. Bearing 350.5°: the long
 * axis of the outline runs 350.5°/170.5°, so the model's +x is the main
 * (Paseo del Prado) front, facing 80.5°. The plan below is the OSM outline
 * rotated into that frame and rounded to 0.1 m; it is mirrored about y = 0,
 * as the real building is (OSM is symmetric to within 0.5 m).
 *
 * Evidence
 * - OSM (measured): relation/12639209 (building=government, height=30, the
 *   wings), outer way/23872642: wings x -29.2…28.9, |y| ≤ 77.8; front
 *   pavilion x 28.9…39.6, |y| ≤ 15.3; rear pavilion x -38.4…-29.2,
 *   |y| ≤ 15.2; semicircular ends, centre (0, ±82), r 20.6. Inner ways
 *   936188232/936188233: the two courtyards, x -7.1…8.2, |y| 20.2…59.5.
 *   Dome parts, all centred at (17, 0): 936188234 (Ø 35.4, to 60),
 *   252058567 (Ø 33.5, 65), 936188235 (Ø 27, 70), 279915567 (Ø 25, 75),
 *   1203477398 (Ø 16.4, 80), 1203477399 (Ø 10.2, 85), 279915568 (Ø 7.1, 90),
 *   936188236 (Ø 0.6, 92). The OSM tier heights step by exactly 5 m and
 *   are taken as rough; the photo measurements below are used instead.
 * - Published (es.wikipedia.org/wiki/Capitolio_de_La_Habana): 207.44 m long,
 *   91 m wide (OSM: 205 × 78 + pavilions); dome 91.73 m to the lantern,
 *   32 m in diameter, 16 ribs; lantern with 10 Ionic columns; portico 36 m
 *   wide and 16 m high with 12 granite Ionic columns; stair about 36 m wide
 *   and 28 m long, 56 steps; side blocks of four storeys.
 * - Photos (Wikimedia Commons; looked at, measured, not traced):
 *   east elevation at night, Virtual-Pano, CC BY 4.0,
 *     https://commons.wikimedia.org/wiki/File:09423_-_Havanna_Capitol_E_facade.jpg
 *     (near-orthographic: every dome tier below was measured on it, scaled
 *     to the published 91.7 m and checked against OSM's 35.4 m peristyle);
 *   south-east from above, Nigel Pacquette, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:El_Capitolio_Havana_Cuba.jpg;
 *   north-east, Yomangani, public domain,
 *     https://commons.wikimedia.org/wiki/File:Capitolio_full.jpg;
 *   portico and dome 2024 (gilded dome), Dudva, CC0,
 *     https://commons.wikimedia.org/wiki/File:El_Capitolio,_La_Habana,_2024.jpg;
 *   from the west 2024, Dudva, CC0,
 *     https://commons.wikimedia.org/wiki/File:Power_and_poverty,_remote_views_of_El_Capitolio,_La_Habana_1.jpg;
 *   aerial from the south-west 1931, Oficina del Historiador, public domain,
 *     https://commons.wikimedia.org/wiki/File:Parque_de_la_Fraternidad,_El_Capitolio,_and_El_Paseo_del_Prado,_Havana,_aerial_view,_1931.jpg
 *     (the west face, the south hemicycle and the roofs).
 * - No lidar or orthophoto covers Cuba.
 *
 * Numbers
 * - Dome, measured on the 2024 photo from the west (near-level, far away;
 *   scale from OSM's Ø 35.4 peristyle, 10.45 px/m on a 2560 px copy),
 *   stacked down from the published 91.7 m top: lantern tip 91.7, gilded
 *   cupola 84.8–88.1, lantern columns 79.7–83.9, shell r 13.2 at the
 *   springing (66.9) to r 3.6 at 78.5 (profile checked at four heights),
 *   attic band 64.6–66.9, window drum (Ø 27, OSM) 56–64.6, balustrade to
 *   56, entablature 50.9–54.4, peristyle columns 37.8–50.9 (13.1 m), podium
 *   from the attic. The stack lands the peristyle's base on the attic top
 *   (36) measured on the east elevation, which checks it. OSM's tier
 *   heights (60, 65, 70 … 92) step by exactly 5 m and are taken as rough.
 * - Measured on the east elevation (night, near-orthographic), scaled to
 *   OSM's 30 m wings: portico floor 11.3 (level with the wing colonnades),
 *   columns 11.3–27, cornice 30.4, attic 36; pavilion width about 0.24 of
 *   the whole front, i.e. 40–48 m against OSM's 30.6 m.
 * - Published: pavilion/portico 36 m wide (used, |y| ≤ 18, 2.7 m beyond
 *   the OSM outline each side; OSM looks to map only the portico's
 *   projection); stair 36 × 28 m drawn 36 × 27 m from the portico floor.
 * - OSM: wing height 30 (balustrade top); the plan; the dome's diameters.
 * - Estimated from the photos: the wings' storey lines (basement to 10.5,
 *   giant order 11.3–23.2, entablature to 26, attic to 30), the wing
 *   colonnades (12 columns from the pavilion, then an end block), the
 *   drum-base block, the rear pavilion as tall as the front one with three
 *   great arches (2024 photo from the west), the terracotta roofs over the
 *   hemicycles (2010s photos; grey in 1931), the gabled block behind the
 *   dome, 28 peristyle columns, 16 drum windows and ribs (published 16).
 * - Invented: the heights of the stair's cheek-block steps; windows on the
 *   courtyard walls are left out.
 *
 * Doubts
 * - The west face is drawn with two window rows in the giant order and
 *   arched basement windows, from the 1931 aerial and the 2024 photo; no
 *   recent close photo of it was found.
 * - The stair stands on the plaza outside the OSM outline, which maps no
 *   building there; the front pavilion is 2.7 m wider than OSM each side
 *   (see above). Both stand on open plaza.
 * - The bronze statues on the stair and the CAPITOLIO lettering are left out.
 * - Loggia back walls use the grey `roof` material to read as the shade
 *   behind the columns (six-material budget).
 * - Terrain: Mapterhorn serves only z12 over Havana; it shows a ~10 m bowl
 *   under the building that the real, level site doesn't have (the photos
 *   show level streets and plaza all round). Elevation stays 0; the
 *   terrain check reports the stair foot and the hemicycles' ground buried
 *   in that bowl.
 *
 * Night: the stone is floodlit all round, the dome brightest (night photos
 * above): `_FLOODLIGHT` on stone, trim and the gilded shell; the lantern's
 * core and the windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
const stone = new Part(), trim = new Part(), roof = new Part(), win = new Part(), gilt = new Part(), tile = new Part()

const unit = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
function tri(p: Part, a: V3, b: V3, c: V3, n?: V3[]) { p.tri(a, b, c, undefined, undefined, undefined, n) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, n?: [V3, V3, V3, V3]) {
  tri(p, a, b, c, n && [n[0], n[1], n[2]])
  tri(p, a, c, d, n && [n[0], n[2], n[3]])
}
function rect(p: Part, x0: number, x1: number, y0: number, y1: number, z: number) {
  quad(p, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z])
}
/** A box's sides and top (no bottom). */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) rect(top, x0, x1, y0, y1, z1)
}

// ---------------------------------------------------------------------------
// Plan: the outline, counter-clockwise from above, from the front pavilion
// round by the north hemicycle, the rear pavilion and the south hemicycle.

const FX = 39.6, FY = 18 // front pavilion: OSM 15.3, widened to the published 36 m (see header)
const WX = 28.9, BX = -29.2, WY = 77.8 // wings
const RX = -38.4, RY = 15.2 // rear pavilion
const AY = 82, AR = 20.6, ASEG = 14 // hemicycles
const apse = (s: number): XY[] => {
  const pts: XY[] = []
  for (let k = 0; k <= ASEG; k++) {
    const a = s > 0 ? (k * Math.PI) / ASEG : Math.PI + (k * Math.PI) / ASEG
    pts.push([AR * Math.cos(a), s * AY + AR * Math.sin(a)])
  }
  return pts
}
const PLAN: XY[] = [
  [FX, -FY], [FX, FY], [WX, FY], [WX, WY], [AR, WY], ...apse(1), [-AR, WY], [BX, WY], [BX, RY], [RX, RY],
  [RX, -RY], [BX, -RY], [BX, -WY], [-AR, -WY], ...apse(-1), [AR, -WY], [WX, -WY], [WX, -FY],
]

/** Mitred inset of a counter-clockwise ring by d (inward). */
function inset(ring: XY[], d: number): XY[] {
  const n = ring.length
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], c = ring[(i + 1) % n]
    const l0 = Math.hypot(p[0] - a[0], p[1] - a[1]), l1 = Math.hypot(c[0] - p[0], c[1] - p[1])
    const n0: XY = [-(p[1] - a[1]) / l0, (p[0] - a[0]) / l0], n1: XY = [-(c[1] - p[1]) / l1, (c[0] - p[0]) / l1]
    const k = 1 + n0[0] * n1[0] + n0[1] * n1[1]
    return [p[0] + (d * (n0[0] + n1[0])) / k, p[1] + (d * (n0[1] + n1[1])) / k]
  })
}

type Edge = { a: XY; b: XY; u: XY; n: XY; len: number }
const edges: Edge[] = PLAN.map((a, i) => {
  const b = PLAN[(i + 1) % PLAN.length], len = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
  return { a, b, u, n: [-u[1], u[0]], len } // n points inward
})
const at = (e: Edge, s: number, d: number, z: number): V3 => [e.a[0] + e.u[0] * s + e.n[0] * d, e.a[1] + e.u[1] * s + e.n[1] * d, z]
const rings = new Map<number, XY[]>()
const ringAt = (d: number) => { if (!rings.has(d)) rings.set(d, inset(PLAN, d)); return rings.get(d)! }
/** Along-edge position of the edge's ends once inset by d. */
function ends(i: number, d: number): [number, number] {
  const e = edges[i], r = ringAt(d), a = r[i], b = r[(i + 1) % r.length]
  return [(a[0] - e.a[0]) * e.u[0] + (a[1] - e.a[1]) * e.u[1], (b[0] - e.a[0]) * e.u[0] + (b[1] - e.a[1]) * e.u[1]]
}
function strip(p: Part, e: Edge, s0a: number, s1a: number, d0: number, z0: number, s0b: number, s1b: number, d1: number, z1: number) {
  quad(p, at(e, s0a, d0, z0), at(e, s1a, d0, z0), at(e, s1b, d1, z1), at(e, s0b, d1, z1))
}

// ---------------------------------------------------------------------------
// Profiles: (d, z) steps up the wall, d the depth in from the outline.

type Step = { d0: number; z0: number; d1: number; z1: number; p: Part; key?: 'order' }
const WING: Step[] = [
  { d0: 0.4, z0: 0, d1: 0.4, z1: 10.5, p: stone }, // rusticated basement
  { d0: 0.4, z0: 10.5, d1: 0, z1: 10.9, p: trim }, // belt course
  { d0: 0, z0: 10.9, d1: 0, z1: 11.3, p: trim },
  { d0: 0, z0: 11.3, d1: 0.7, z1: 11.3, p: trim },
  { d0: 0.7, z0: 11.3, d1: 0.7, z1: 23.2, p: stone, key: 'order' }, // giant order
  { d0: 0.7, z0: 23.2, d1: 0.7, z1: 25.2, p: trim }, // architrave and frieze
  { d0: 0.7, z0: 25.2, d1: 0, z1: 26.0, p: trim }, // cornice, bevelled out
  { d0: 0, z0: 26.0, d1: 0.5, z1: 26.4, p: trim },
  { d0: 0.5, z0: 26.4, d1: 0.5, z1: 30, p: stone }, // attic and balustrade
  { d0: 0.5, z0: 30, d1: 1.2, z1: 30, p: trim },
  { d0: 1.2, z0: 30, d1: 1.2, z1: 29, p: stone },
]
const W_ROOF = 29
const PAV: Step[] = [
  { d0: 0.4, z0: 0, d1: 0.4, z1: 10.5, p: stone },
  { d0: 0.4, z0: 10.5, d1: 0, z1: 10.9, p: trim },
  { d0: 0, z0: 10.9, d1: 0, z1: 11.3, p: trim },
  { d0: 0, z0: 11.3, d1: 0.7, z1: 11.3, p: trim },
  { d0: 0.7, z0: 11.3, d1: 0.7, z1: 27.0, p: stone, key: 'order' }, // the portico's order
  { d0: 0.7, z0: 27.0, d1: 0.7, z1: 29.6, p: trim }, // entablature with the Greek-key frieze
  { d0: 0.7, z0: 29.6, d1: -0.2, z1: 30.4, p: trim }, // cornice
  { d0: -0.2, z0: 30.4, d1: 0.9, z1: 30.8, p: trim },
  { d0: 0.9, z0: 30.8, d1: 0.9, z1: 35.4, p: stone }, // attic (CAPITOLIO)
  { d0: 0.9, z0: 35.4, d1: 0.6, z1: 36, p: trim },
  { d0: 0.6, z0: 36, d1: 1.6, z1: 36, p: trim },
]
const P_TOP = 36

type Loggia = { s0: number; s1: number; depth: number; columns: number; colD: number; r: number; rows?: number[] }
type Spec = { prof: Step[]; loggia?: Loggia; ground?: 'arch' | 'none'; order?: 'windows' | 'none'; arch?: [number, number, number] }
const specs: Spec[] = edges.map(() => ({ prof: WING }))
const near = (p: XY, q: XY) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.05
const edgeOf = (a: XY, b: XY) => { const i = edges.findIndex((e) => near(e.a, a) && near(e.b, b)); if (i < 0) throw new Error(`no edge ${a}→${b}`); return i }

// Front pavilion: the portico in antis, two rows of six (12 columns,
// published) between solid pylons; returns plain.
specs[edgeOf([FX, -FY], [FX, FY])] = {
  prof: PAV, ground: 'none', order: 'none',
  loggia: { s0: FY - 10.8, s1: FY + 10.8, depth: 6.6, columns: 6, colD: 1.5, r: 0.8, rows: [1.5, 4.4] },
}
specs[edgeOf([FX, FY], [WX, FY])] = { prof: PAV, ground: 'none', order: 'none' }
specs[edgeOf([WX, -FY], [FX, -FY])] = { prof: PAV, ground: 'none', order: 'none' }
// East wings: a colonnade of 12 from the pavilion to the end block.
const colonnade = (e: Edge, from: number): Spec => ({
  prof: WING, ground: 'arch',
  loggia: { s0: from, s1: from + 39, depth: 3.2, columns: 12, colD: 1.4, r: 0.62 },
})
specs[edgeOf([WX, FY], [WX, WY])] = colonnade(edges[edgeOf([WX, FY], [WX, WY])], 0.8)
{ const i = edgeOf([WX, -WY], [WX, -FY]); specs[i] = colonnade(edges[i], edges[i].len - 0.8 - 39) }
for (let i = 0; i < edges.length; i++) if (!specs[i].loggia && specs[i].prof === WING) specs[i].ground = 'arch'
// Rear pavilion: as tall as the front one, three great arches below
// (photo from the west, 1931 aerial).
specs[edgeOf([RX, RY], [RX, -RY])] = { prof: PAV, ground: 'arch', arch: [8.5, 3.6, 8.6] }
specs[edgeOf([BX, RY], [RX, RY])] = { prof: PAV, ground: 'arch' }
specs[edgeOf([RX, -RY], [BX, -RY])] = { prof: PAV, ground: 'arch' }

// The profile walls, loggias and windows.
function windowPanel(e: Edge, s: number, w: number, d: number, z0: number, z1: number, arch = false) {
  const o = d - 0.05
  if (!arch) { quad(win, at(e, s - w / 2, o, z0), at(e, s + w / 2, o, z0), at(e, s + w / 2, o, z1), at(e, s - w / 2, o, z1)); return }
  const r = w / 2, spring = z1 - r
  quad(win, at(e, s - r, o, z0), at(e, s + r, o, z0), at(e, s + r, o, spring), at(e, s - r, o, spring))
  const seg = 4
  for (let k = 0; k < seg; k++) {
    const a0 = (k * Math.PI) / seg, a1 = ((k + 1) * Math.PI) / seg
    tri(win, at(e, s, o, spring), at(e, s + r * Math.cos(a0), o, spring + r * Math.sin(a0)), at(e, s + r * Math.cos(a1), o, spring + r * Math.sin(a1)))
  }
}
function bays(s0: number, s1: number, pitch = 4.4, margin = 0.9): number[] {
  const L = s1 - s0 - 2 * margin
  if (L < 1.4) return []
  const n = Math.max(1, Math.round(L / pitch))
  return Array.from({ length: n }, (_, k) => s0 + margin + (L * (k + 0.5)) / n)
}
function column(p: Part, c: XY, z0: number, z1: number, r0: number, r1: number, sides = 6, phase = 0) {
  for (let k = 0; k < sides; k++) {
    const a0 = phase + (k * 2 * Math.PI) / sides, a1 = phase + ((k + 1) * 2 * Math.PI) / sides
    const n0: V3 = [Math.cos(a0), Math.sin(a0), 0], n1: V3 = [Math.cos(a1), Math.sin(a1), 0]
    quad(p, [c[0] + r0 * n0[0], c[1] + r0 * n0[1], z0], [c[0] + r0 * n1[0], c[1] + r0 * n1[1], z0],
      [c[0] + r1 * n1[0], c[1] + r1 * n1[1], z1], [c[0] + r1 * n0[0], c[1] + r1 * n0[1], z1], [n0, n1, n1, n0])
  }
}

edges.forEach((e, i) => {
  const sp = specs[i], prof = sp.prof
  const order = prof.find((s) => s.key === 'order')!
  for (const st of prof) {
    const [a0, b0] = ends(i, st.d0), [a1, b1] = ends(i, st.d1)
    if (st.key === 'order' && sp.loggia) {
      const { s0, s1, depth, columns, colD, r, rows } = sp.loggia
      const D = st.d0, Z0 = st.z0, Z1 = st.z1
      strip(stone, e, a0, s0, D, Z0, a0, s0, D, Z1)
      strip(stone, e, s1, b0, D, Z0, s1, b0, D, Z1)
      strip(roof, e, s0, s1, depth, Z0, s0, s1, depth, Z1) // back wall, in the colonnade's shade
      quad(stone, at(e, s0, D, Z0), at(e, s0, D, Z1), at(e, s0, depth, Z1), at(e, s0, depth, Z0))
      quad(stone, at(e, s1, depth, Z0), at(e, s1, depth, Z1), at(e, s1, D, Z1), at(e, s1, D, Z0))
      quad(stone, at(e, s0, D, Z1), at(e, s1, D, Z1), at(e, s1, depth, Z1), at(e, s0, depth, Z1)) // soffit
      quad(trim, at(e, s0, depth, Z0), at(e, s1, depth, Z0), at(e, s1, D, Z0), at(e, s0, D, Z0)) // floor
      const pitch = (s1 - s0) / columns
      for (const cd of rows ?? [colD]) for (let k = 0; k < columns; k++) {
        const p = at(e, s0 + pitch * (k + 0.5), cd, 0)
        column(trim, [p[0], p[1]], Z0, Z1, r, r * 0.88, 6, Math.PI / 2)
      }
      // Behind the columns: tall windows between them, or for the portico
      // the three bronze doors.
      if (prof === PAV) {
        const mid = (s0 + s1) / 2
        for (const k of [-1, 0, 1]) windowPanel(e, mid + k * 4.2, 2.6, depth, Z0, Z0 + 7.7)
        for (const k of [-2, -1, 0, 1, 2]) windowPanel(e, mid + k * 3.6, 2.2, depth, Z0 + 9.6, Z0 + 13.2)
      } else {
        for (let k = 0; k < columns - 1; k++) windowPanel(e, s0 + pitch * (k + 1), 1.8, depth, Z0 + 1.2, Z1 - 1.6)
      }
      continue
    }
    strip(st.p, e, a0, b0, st.d0, st.z0, a1, b1, st.d1, st.z1)
  }
  // Windows on the plain wall: two rows in the order, arched in the basement.
  const [A, B] = ends(i, order.d0)
  const free: [number, number][] = sp.loggia ? [[A, sp.loggia.s0], [sp.loggia.s1, B]] : [[A, B]]
  if (sp.order !== 'none') for (const [s0, s1] of free) for (const s of bays(s0, s1)) {
    windowPanel(e, s, 1.7, order.d0, 12.6, 16.6)
    windowPanel(e, s, 1.7, order.d0, 18.2, 21.9)
  }
  if (sp.ground === 'arch') {
    const [GA, GB] = ends(i, 0.4), [pitch, w, top] = sp.arch ?? [4.4, 1.9, 8.0]
    for (const s of bays(GA, GB, pitch)) windowPanel(e, s, w, 0.4, 2.2, top, true)
  }
})

// Courtyard walls (OSM inner ways), facing into each court; plain stone.
for (const s of [-1, 1]) {
  const [y0, y1] = s > 0 ? [20.2, 59.5] : [-59.5, -20.2]
  const x0 = -7.1, x1 = 8.2, z = W_ROOF
  quad(stone, [x0, y0, 0], [x0, y1, 0], [x0, y1, z], [x0, y0, z])
  quad(stone, [x0, y1, 0], [x1, y1, 0], [x1, y1, z], [x0, y1, z])
  quad(stone, [x1, y1, 0], [x1, y0, 0], [x1, y0, z], [x1, y1, z])
  quad(stone, [x1, y0, 0], [x0, y0, 0], [x0, y0, z], [x1, y0, z])
}

// Flat roofs behind the balustrades, round the courts.
{
  const x0 = BX + 1.2, x1 = WX - 1.2, yE = WY - 1.2
  for (const s of [-1, 1]) {
    const Y = (a: number, b: number): [number, number] => s > 0 ? [a, b] : [-b, -a]
    rect(roof, x0, x1, ...Y(59.5, yE), W_ROOF)
    rect(roof, x0, -7.1, ...Y(20.2, 59.5), W_ROOF)
    rect(roof, 8.2, x1, ...Y(20.2, 59.5), W_ROOF)
    rect(roof, -AR + 1.2, AR - 1.2, ...Y(yE, AY), W_ROOF)
  }
  rect(roof, x0, x1, -20.2, 20.2, W_ROOF)
  rect(roof, RX + 1.6, BX, -RY + 1.6, RY - 1.6, P_TOP)
  quad(stone, [BX, -RY + 1.6, W_ROOF], [BX, RY - 1.6, W_ROOF], [BX, RY - 1.6, P_TOP], [BX, -RY + 1.6, P_TOP])
  // Front pavilion roof, at the attic's top.
  rect(roof, WX, FX - 1.6, -FY + 1.6, FY - 1.6, P_TOP)
}

// The hemicycles' low tiled roofs (terracotta in every photo since the
// restoration): a half cone from the parapet up to a small flat crown.
for (const s of [-1, 1]) {
  const R0 = AR - 1.2, R1 = 3.5, z0 = W_ROOF, z1 = 35.5, n = 14
  for (let k = 0; k < n; k++) {
    const a0 = (k * Math.PI) / n, a1 = ((k + 1) * Math.PI) / n
    const P = (r: number, a: number, z: number): V3 => [r * Math.cos(a), s * (AY + r * Math.sin(a)), z]
    const nn = (a: number): V3 => unit([Math.cos(a) * (z1 - z0), s * Math.sin(a) * (z1 - z0), R0 - R1])
    if (s > 0) quad(tile, P(R0, a0, z0), P(R0, a1, z0), P(R1, a1, z1), P(R1, a0, z1), [nn(a0), nn(a1), nn(a1), nn(a0)])
    else quad(tile, P(R0, a1, z0), P(R0, a0, z0), P(R1, a0, z1), P(R1, a1, z1), [nn(a1), nn(a0), nn(a0), nn(a1)])
    if (s > 0) tri(tile, [0, s * AY, z1], P(R1, a0, z1), P(R1, a1, z1))
    else tri(tile, [0, s * AY, z1], P(R1, a1, z1), P(R1, a0, z1))
  }
  // Its straight back, toward the middle of the building.
  const y = s * AY
  const pts: V3[] = [[-R0, y, z0], [R0, y, z0], [R1, y, z1], [-R1, y, z1]]
  if (s > 0) quad(stone, pts[1], pts[0], pts[3], pts[2]); else quad(stone, pts[0], pts[1], pts[2], pts[3])
}

// Behind the rear pavilion, the gabled block over the central halls.
{
  const x0 = BX + 1.5, x1 = -1.5, w = 11.5, z0 = W_ROOF, z1 = 32.6, zr = 35.4
  box(stone, x0, x1, -w, w, z0, z1, null)
  quad(roof, [x0, -w, z1], [x1, -w, z1], [x1, 0, zr], [x0, 0, zr])
  quad(roof, [x1, w, z1], [x0, w, z1], [x0, 0, zr], [x1, 0, zr])
  tri(stone, [x1, -w, z1], [x1, w, z1], [x1, 0, zr])
  tri(stone, [x0, w, z1], [x0, -w, z1], [x0, 0, zr])
}

// The block the drum stands on: wider than the portico, level with its
// attic (every front photo shows the attic wider than the peristyle).
{
  const x0 = -1, x1 = WX, w = 18
  box(stone, x0, x1, -w, w, W_ROOF, 34.8, null)
  // Bevelled cornice to the attic's top.
  const lip = 0.5, z = 34.8, zt = P_TOP
  const ringL = (o: number, zz: number): V3[] => [[x0 - o, -w - o, zz], [x1 + o, -w - o, zz], [x1 + o, w + o, zz], [x0 - o, w + o, zz]]
  const lo = ringL(0, z), mid = ringL(lip, z + 0.5), hi = ringL(0, zt)
  for (const [ra, rb] of [[lo, mid], [mid, hi]]) for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    quad(trim, ra[k], ra[l], rb[l], rb[k])
  }
  rect(roof, x0, x1, -w, w, zt)
}

// Stair: 56 steps in three flights (published 36 × 28 m), drawn as 14 broad
// steps, between stepped cheek blocks that carried the bronze groups.
{
  const xTop = FX, xBot = FX + 27, wHalf = 13.6, rise = 11.3, n = 14
  for (let k = 0; k < n; k++) {
    const xa = xBot - ((xBot - xTop) * k) / n, xb = xBot - ((xBot - xTop) * (k + 1)) / n
    const za = (rise * k) / n, zb = (rise * (k + 1)) / n
    quad(stone, [xa, -wHalf, za], [xa, wHalf, za], [xa, wHalf, zb], [xa, -wHalf, zb]) // riser
    quad(stone, [xa, -wHalf, zb], [xa, wHalf, zb], [xb, wHalf, zb], [xb, -wHalf, zb]) // tread
  }
  // Cheek blocks: three steps down each side.
  const blocks: [number, number, number][] = [[xTop, xTop + 9, 12.1], [xTop + 9, xTop + 18, 8.2], [xTop + 18, xBot + 0.5, 4.4]]
  for (const s of [-1, 1]) {
    const [y0, y1] = s > 0 ? [wHalf, FY] : [-FY, -wHalf]
    for (const [x0, x1, h] of blocks) box(stone, x0, x1, y0, y1, 0, h, trim)
  }
}

// ---------------------------------------------------------------------------
// The dome, on its axis at (17, 0). Lathe: a profile of (r, z) points
// revolved; each segment is a band creased from its neighbours.

const DX = 17, DY = 0, SEG = 32
type Prof = [number, number][]
function lathe(p: Part, prof: Prof, seg = SEG, phase = 0) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const nr = z1 - z0, nz = r0 - r1, l = Math.hypot(nr, nz) || 1
    for (let i = 0; i < seg; i++) {
      const a0 = phase + (i * 2 * Math.PI) / seg, a1 = phase + ((i + 1) * 2 * Math.PI) / seg
      const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1)
      const n0: V3 = [(c0 * nr) / l, (s0 * nr) / l, nz / l], n1: V3 = [(c1 * nr) / l, (s1 * nr) / l, nz / l]
      const P = (r: number, z: number, c: number, s: number): V3 => [DX + r * c, DY + r * s, z]
      if (r0 < 1e-6) tri(p, P(r0, z0, c0, s0), P(r1, z1, c1, s1), P(r1, z1, c0, s0), [n0, n1, n0])
      else if (r1 < 1e-6) tri(p, P(r0, z0, c0, s0), P(r0, z0, c1, s1), P(r1, z1, c0, s0), [n0, n1, n0])
      else quad(p, P(r0, z0, c0, s0), P(r0, z0, c1, s1), P(r1, z1, c1, s1), P(r1, z1, c0, s0), [n0, n1, n1, n0])
    }
  }
}
/** A flush panel on a drum of radius r, centred at angle a. */
function drumPanel(r: number, a: number, w: number, z0: number, z1: number, arch = false) {
  const c = Math.cos(a), s = Math.sin(a), t: V3 = [-s, c, 0], o = r + 0.05
  const P = (u: number, z: number): V3 => [DX + o * c + t[0] * u, DY + o * s + t[1] * u, z]
  if (!arch) { quad(win, P(-w / 2, z0), P(w / 2, z0), P(w / 2, z1), P(-w / 2, z1)); return }
  const rr = w / 2, sp = z1 - rr
  quad(win, P(-rr, z0), P(rr, z0), P(rr, sp), P(-rr, sp))
  for (let k = 0; k < 4; k++) {
    const a0 = (k * Math.PI) / 4, a1 = ((k + 1) * Math.PI) / 4
    tri(win, P(0, sp), P(rr * Math.cos(a0), sp + rr * Math.sin(a0)), P(rr * Math.cos(a1), sp + rr * Math.sin(a1)))
  }
}

// Podium: the plain drum base rising out of the attic block (OSM Ø 35.4).
lathe(stone, [[17.7, 34], [17.7, 37.2]])
lathe(trim, [[17.7, 37.2], [18.0, 37.5], [18.0, 37.8], [14.4, 37.8]])
// Peristyle: 28 columns (counted on the photos) round the drum, with tall
// windows behind them.
const R_COL = 16.8, R_IN = 14.4
lathe(stone, [[R_IN, 37.8], [R_IN, 50.9]], SEG, Math.PI / SEG)
for (let i = 0; i < 28; i++) {
  const a = ((i + 0.5) * 2 * Math.PI) / 28
  column(trim, [DX + R_COL * Math.cos(a), DY + R_COL * Math.sin(a)], 37.8, 50.9, 0.62, 0.54, 6, a)
}
for (let i = 0; i < 14; i++) drumPanel(R_IN * Math.cos(Math.PI / SEG), ((i + 0.5) * 2 * Math.PI) / 14 + Math.PI / 28, 1.6, 40.6, 48.2)
// Entablature, a set-back balustrade, the window drum (Ø 27, 16 arched
// windows), its cornice, and the low attic band the shell springs from.
lathe(trim, [[R_IN, 50.9], [17.5, 50.9], [17.5, 53.2], [17.9, 53.9], [17.6, 54.4], [15.4, 54.4], [15.4, 56.0], [14.6, 56.0], [13.5, 56.0]])
lathe(stone, [[13.5, 56.0], [13.5, 63.8]], SEG, 0)
lathe(trim, [[13.5, 63.8], [14.3, 64.2], [14.3, 64.6], [13.4, 64.6]])
lathe(stone, [[13.4, 64.6], [13.4, 66.6]], SEG, 0)
lathe(trim, [[13.4, 66.6], [13.7, 66.9], [13.2, 66.9]])
for (let i = 0; i < 16; i++) drumPanel(13.5 * Math.cos(Math.PI / SEG), (i * 2 * Math.PI) / 16 + Math.PI / 16, 1.9, 57.8, 62.8, true)

// The shell: 16 bold ribs in pale stone over gilded panels (restored and
// gilded, Dudva 2024). A raised profile, r 12.6 at the springing to 3.2 at
// the lantern, 11.6 m high (east elevation).
{
  const RS = 13.2, Z0 = 66.9, H = 11.6, RT = 3.6
  const rows = 7, prof: Prof = []
  const tTop = Math.acos(RT / RS)
  for (let k = 0; k <= rows; k++) {
    const t = (k / rows) * tTop
    prof.push([RS * Math.cos(t), Z0 + (H * Math.sin(t)) / Math.sin(tTop)])
  }
  const ribHalf = (Math.PI / 16) * 0.34, raise = 0
  for (let b = 0; b < 16; b++) {
    const c = (b * 2 * Math.PI) / 16
    const spans: [number, number, Part, number][] = [
      [c - ribHalf, c + ribHalf, trim, raise],
      [c + ribHalf, c + (2 * Math.PI) / 16 - ribHalf, gilt, 0],
    ]
    for (const [a0, a1, p, up] of spans) {
      const segs = p === gilt ? 2 : 1
      for (let q = 0; q < segs; q++) {
        const b0 = a0 + ((a1 - a0) * q) / segs, b1 = a0 + ((a1 - a0) * (q + 1)) / segs
        for (let k = 0; k < rows; k++) {
          const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
          const nr = z1 - z0, nz = r0 - r1, l = Math.hypot(nr, nz)
          const N = (a: number): V3 => [(Math.cos(a) * nr) / l, (Math.sin(a) * nr) / l, nz / l]
          const P = (r: number, z: number, a: number): V3 => [DX + (r + up * (nr / l)) * Math.cos(a), DY + (r + up * (nr / l)) * Math.sin(a), z + up * (nz / l)]
          quad(p, P(r0, z0, b0), P(r0, z0, b1), P(r1, z1, b1), P(r1, z1, b0), [N(b0), N(b1), N(b1), N(b0)])
        }
      }
    }
  }
}

// Lantern: ring, ten Ionic columns round a lit core, cornice, gilded cupola
// and finial (photo from the west: 13 m from the shell to the tip).
lathe(trim, [[3.9, 78.2], [3.9, 79.4], [3.5, 79.7], [2.1, 79.7]], 12)
lathe(win, [[2.1, 79.7], [2.1, 83.9]], 12)
for (let i = 0; i < 10; i++) {
  const a = ((i + 0.5) * 2 * Math.PI) / 10
  column(trim, [DX + 2.9 * Math.cos(a), DY + 2.9 * Math.sin(a)], 79.7, 83.9, 0.28, 0.25, 6, a)
}
lathe(trim, [[1.9, 83.9], [3.4, 83.9], [3.4, 84.5], [2.8, 84.8]], 12)
lathe(gilt, [[2.8, 84.8], [2.6, 86.0], [1.9, 87.2], [0.9, 87.9], [0.35, 88.05], [0.22, 90.5], [0.4, 90.9], [0, 91.7]], 12)

// ---------------------------------------------------------------------------
// Colours: the Capellanía limestone reads warm white in daylight (palette
// stone), columns and cornices brighter (trim); flat roofs grey; the
// hemicycle roofs orange tile, pulled to the palette's lightness; the dome
// panels gold leaf, pulled to a soft gold so the dome reads as "the gold
// one" without outshining the stone.
// Night: floodlit all round, the dome brightest; roofs facing up barely.
const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const domeFlood = (p: V3, n: V3): number => (n[2] > 0.9 && p[2] < 40 ? 0.2 : 1)
const parts = [
  { part: stone, material: { ...PALETTE.stone, floodlight: flood } },
  { part: trim, material: { ...PALETTE.trim, floodlight: domeFlood } },
  { part: roof, material: PALETTE.roof },
  { part: win, material: PALETTE.window },
  { part: gilt, material: { ...finish('capitolio-gilt', 0xd9b866), floodlight: () => 1 } },
  { part: tile, material: finish('capitolio-tile', 0xc98663) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('El Capitolio', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 350.5, osm: 'relation/12639209', footprint: [78, 205], height: 91.7,
})
if (import.meta.main) {
  if (triangles > 6500) throw new Error(`Triangle budget exceeded: ${triangles}`)
  if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL('../models/hav-capitolio.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
  for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
}
