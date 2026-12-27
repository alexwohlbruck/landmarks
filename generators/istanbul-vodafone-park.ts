/**
 * Tüpraş Stadium (Vodafone Park, Beşiktaş Stadium), Beşiktaş, Istanbul:
 * procedural, CC0-1.0. bun generators/istanbul-vodafone-park.ts
 *
 * Opened 2016 on the site of the 1947 İnönü Stadium. A rounded-rectangle
 * bowl wrapped in a colonnade of tall pale stone piers with dark glazing
 * behind, a glazed band and slim steel posts above it, and the roof: a
 * continuous ring of cream membrane cushions on a dark steel edge, sloping
 * in over the stands. On the Dolmabahçe (south-east) side the old open
 * stand of İnönü (Eski Açık Tribün) is kept as a curved ashlar wall, with
 * the square stone towers of the old stadium. The pitch is the map's.
 *
 * Frame: x across the pitch (towards world 52.5), y along it (towards world
 * 322.5, the Maçka end), z up; placed with bearing 322.5. Origin at the
 * centroid of the grandstand outline (relation/6554433), 28.994412,
 * 41.039443. y = 0 is the field, 6.4 m below the Dolmabahçe street, the
 * lowest ground outside, so elevation -6.4 (AN ESTIMATE, see Field depth).
 * The bowl is cut into the Maçka slope on the north-west, where the walls
 * run down into the hill. The heights in this file count from the street;
 * toField() puts them over the field at the end.
 *
 * Field depth. No source gives it against the street. Published against the
 * sea, and not agreeing: 3.5 m below it (NTV, 11 April 2016, and Karar), 4 m
 * (the club's president, same NTV article), 5 m (Sporx, 2 November 2015),
 * "10 metres below the Bosphorous" (the club, stadiumbusinesssummit.com,
 * August 2016). So it is taken from the stands: at their true proportions
 * the last row is 29.2 m over the field, and i1 and the panorama show it
 * about 1 m under the walkway, which is 23.8 m over the street. That leaves
 * 6.4 m, +-2 m.
 *
 * OSM (ODbL), fetched 2026-11: relation/6554433 building=grandstand,
 * height 25, wikidata Q14914703 (outer way/440558676, 161 x 213 m; inner
 * way/440558677, the stands' front edge, 78 x 129 m), drawn here as given;
 * way/1328815936 leisure=stadium "Tüpraş Stadyumu", height 34 (the site, not
 * a building); way/489743779 "Eski Açık Tribün" (building, museum), the
 * old stand's curved block 30 m south-east of the bowl. Wikidata
 * Q14914703 checked: "Beşiktaş Stadium", association football stadium.
 *
 * Low model, estimated from photos (no lidar): roof eave 30 m, cushions' top
 * 34 m (OSM height). Piers: 72 round the bowl, drawn wide so the stone
 * dominates; the real ones are irregular and about 2 m wide (p03).
 *
 * Low model, four corrections (December 2026), shared by the detail:
 * 1. Between colonnade and roof is an OPEN storey, not a glazed band: slim
 *    dark posts, a railing, daylight through it (e3, e6, e9, i1).
 * 2. That storey is about 4.7 m high (was 8.5): e6, scaled by the post
 *    spacing, gives 4.7 m; p02 (height 0.55 of the 8.2 m spacing) 4.6 m.
 *    So the entablature ends at 23.8 m and the colonnade at 21.9 m.
 * 3. The opening's edge is higher than the eave, not lower: about 3 m by
 *    i1; a camera fit of p02 gives 2.6-7 m, so 32.6 m is an ESTIMATE.
 * 4. The old towers reach nearly to the roof edge (c. 22.5 m, was 16) and
 *    the old wall is about 9 m (e2, e3, e9).
 *
 * Detail model (zoom 16+). State: 2023-24, as Tüpraş Stadyumu.
 * From photos:
 * - Seats of the north-east side stand, traced from i1 (2023-10-11):
 *   "BEŞİKTAŞ JK" black on white below, the sponsor's ring and "Tüpraş
 *   Stadyumu" white on black above. Which stand: behind it stand the trees
 *   of the Maçka slope, and the panorama taken from it has the Süzer tower
 *   behind the opposite (dugout) side. Letters are fitted between this
 *   model's aisles, so spacing differs by up to a metre.
 * - "Rain" in the lower south-east end stand (i2, i3, same day).
 * - Amber aisles, stair mouths, two glazed box floors, walkway and parapet
 *   (i1-i3); video walls over the centre of both ends (panorama, i2).
 * - Roof: 36 bays of cushions, scalloped at the opening, trusses with V
 *   struts, ring cable, catwalk with lamps, the club crest hanging over the
 *   middle of the north-east side (i1); white inner strip (p01, p02).
 * - Outside: irregular piers, wide-set at the Bosphorus end (e6, e9), shops
 *   below, 72 posts. The current sign (crest, ring, name, bridge mark) at
 *   the east corner is from e3 (2024-12-02), at the west corner from e2
 *   (2025-05-31, seen edge-on: crest, ring and letters).
 * - Old İnönü stand: windows and terraces (e2, e6); east tower and wing
 *   from e2/e3, west tower and wing from e9 and i4, each on its own.
 * Estimated: every height (photo ratios, about 1.5 m); the tiers' rakes, 25
 * and 39 degrees (NTV has 26 and 38, printed as per cent); row counts
 * (23 + 23); tower rotation (kept from the low; photos suggest more).
 * Drawn, not seen: the scattered odd-coloured seats follow a fixed hash with i1's density, not
 * real seats; raking frames under the upper tier; roof bays sit half a
 * bay off the real phase.
 * Left out: SPORTOTO in the north-west lower stand (only in a 2020-21
 * panorama), any motif in the south-west stand (no photo shows one), a dark
 * shape in the roof membrane (e3, unreadable), the faded "Vodafone" roof
 * letters, shop names, adverts, flags, portraits, the plaza letters.
 *
 * Colours: pale travertine piers (#ede3d3), dark glazing, cream membrane
 * (#e9dccb, beige in daylight in p01, white at dusk in p02), charcoal roof
 * edge and posts (#5b6169), grey stands (black and white seats, pulled to
 * one mid grey). Night: the glazing behind the piers glows; the piers are
 * floodlit.
 *
 * Photos (EVIDENCE, Wikimedia Commons):
 * - p01 "Vodafone Park.jpg", Matt Growcoot, CC BY-SA 4.0 (from the west,
 *   high) https://commons.wikimedia.org/wiki/File:Vodafone_Park.jpg
 * - p02 "20220606-L1000240.jpg", Thomas Berwing, CC BY-SA 4.0 (dusk, from
 *   the west, high) https://commons.wikimedia.org/wiki/File:20220606-L1000240.jpg
 * - p03 "Vodafone Park-.jpg", Yair Haklai, CC BY-SA 4.0 (the colonnade)
 *   https://commons.wikimedia.org/wiki/File:Vodafone_Park-.jpg
 * - p04 "Vodafone Park, Istanbul (from outside).jpg", Olos88, CC0 (the
 *   stone tower) https://commons.wikimedia.org/wiki/File:Vodafone_Park,_Istanbul_(from_outside).jpg
 * - p05 "Besiktas Stadion - Istambul, 2014.10.24 (1).JPG", Derzsi Elekes
 *   Andor, CC BY-SA 4.0 (the old stand's wall, during construction)
 *   https://commons.wikimedia.org/wiki/File:Besiktas_Stadion_-_Istambul,_2014.10.24_(1).JPG
 * Used for the corrections and the detail:
 * - i1, i2, i3 "Tüpraş Stadyumu 20231011 1/2/3.jpg", Beşiktaş JK, CC BY 2.0,
 *   2023-10-11 (interior)
 * - panorama "Vodafone Park Panorama.jpg", Erişim, CC BY-SA 3.0, 2020-21
 * - i4 "Vodafone Arena.jpg", Maurice Flesier, CC BY-SA 4.0, 2016-12-14
 * - e2 "Dolmabahçe Gazhane Street in May 2025.jpg", Kurmanbek, CC BY-SA 4.0
 * - e3 "İstanbul 02.jpg", Turkish delight2, CC BY 4.0, 2024-12-02
 * - e5 "Istanbul Aug 2023 16 57 01 978000.jpeg", Robot8A, CC BY-SA 4.0,
 *   2023-08-15 (east tower and wing)
 * - e6 "Bosphorus, Istanbul (P1100214).jpg", Matti Blume, CC BY-SA 4.0, 2020
 * - e9 = p04, 2020-09-27
 * - n1 "Vodafone Park gece.jpg", Artemco, CC BY-SA 4.0, 2020-11-02 (night)
 * Look-only: none.
 *
 * Doubts: the field's depth (above). The map's terrain is z12 here and does
 * not show the pit, so it hides the lower stand. Heights are photo ratios; the towers' exact places; the opening's
 * height.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { strokes, type Pt } from './lettering'

type XY = [number, number]

const OUTER: XY[] = [[-0.8,106.5],[-20.4,105.1],[-36.5,101.0],[-50.8,93.4],[-62.4,83.5],[-71.1,71.3],[-76.4,58.9],[-79.0,44.7],[-80.0,25.9],[-80.7,-0.0],[-79.7,-25.9],[-78.5,-44.7],[-75.6,-58.9],[-70.2,-71.3],[-61.3,-83.5],[-49.6,-93.4],[-35.2,-100.9],[-19.0,-105.0],[0.8,-106.4],[20.4,-104.9],[36.6,-100.9],[50.9,-93.3],[62.4,-83.4],[71.2,-71.2],[76.4,-58.8],[79.0,-44.6],[80.0,-25.8],[80.6,0.1],[79.7,26.0],[78.4,44.8],[75.5,59.0],[70.1,71.3],[61.2,83.6],[49.5,93.5],[35.1,101.0],[18.9,105.0]]
const INNER: XY[] = [[-0.5,64.6],[-13.5,63.7],[-21.2,61.8],[-27.0,58.7],[-31.2,55.1],[-34.4,50.6],[-36.1,46.6],[-37.4,39.5],[-38.2,24.0],[-38.9,-0.1],[-38.0,-24.0],[-37.0,-39.5],[-35.5,-46.6],[-33.8,-50.5],[-30.5,-55.1],[-26.3,-58.7],[-20.5,-61.7],[-12.6,-63.6],[0.5,-64.6],[13.4,-63.6],[21.3,-61.6],[27.0,-58.6],[31.2,-55.0],[34.5,-50.5],[36.1,-46.5],[37.5,-39.4],[38.3,-24.0],[38.7,0.1],[37.9,24.1],[36.9,39.6],[35.5,46.6],[33.7,50.6],[30.4,55.1],[26.2,58.7],[20.4,61.7],[12.6,63.7]]
// The old stand (way/489743779), outer arc then inner arc, resampled.
const OLD_OUT: XY[] = [[54.4,-128.1],[45.5,-136.4],[35.1,-143.0],[23.6,-147.6],[11.5,-149.9],[-0.8,-150.0],[-13.0,-147.9],[-24.6,-143.5],[-35.1,-137.1],[-44.4,-128.9]]
const OLD_IN: XY[] = [[44.3,-120.7],[36.8,-127.3],[28.2,-132.5],[18.8,-136.0],[8.9,-137.7],[-1.1,-137.5],[-11.0,-135.5],[-20.3,-131.8],[-28.8,-126.3],[-32.6,-123.1]]

/** Resample a closed ring to n points evenly by arc length. */
function resample(r: XY[], n: number): XY[] {
  const seg = r.map((p, i) => { const q = r[(i + 1) % r.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]) })
  const L = seg.reduce((a, b) => a + b, 0)
  const out: XY[] = []
  let i = 0, acc = 0
  for (let k = 0; k < n; k++) {
    const d = (L * k) / n
    while (acc + seg[i] < d) { acc += seg[i]; i++ }
    const t = (d - acc) / seg[i], p = r[i], q = r[(i + 1) % r.length]
    out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])
  }
  return out
}

/** A convex planar polygon, wound to face n. */
function face(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[0], b = pts[i], c = pts[i + 1]
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const g = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] >= 0) p.tri(a, b, c)
    else p.tri(a, c, b)
  }
}

/** Offset a convex-ish ring inward by d along the vertex normals. */
function inset(r: XY[], d: number): XY[] {
  const n = r.length
  return r.map((p, i) => {
    const a = r[(i + n - 1) % n], b = r[(i + 1) % n]
    const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1
    // ring is counter-clockwise: outward normal is (ty, -tx)
    return [p[0] - (ty / l) * d, p[1] + (tx / l) * d] as XY
  })
}

function ccw(r: XY[]): XY[] {
  const a = r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  return a > 0 ? r : r.slice().reverse()
}

function box(p: Part, c: XY, u: XY, hw: number, hd: number, z0: number, z1: number, top = true) {
  // u: unit along the width; depth along the normal (u rotated -90)
  const n: XY = [u[1], -u[0]]
  const P = (s: number, t: number): XY => [c[0] + u[0] * s + n[0] * t, c[1] + u[1] * s + n[1] * t]
  const ring = ccw([P(-hw, -hd), P(hw, -hd), P(hw, hd), P(-hw, hd)])
  const lo = ring.map(([x, y]) => [x, y, z0] as V3), hi = ring.map(([x, y]) => [x, y, z1] as V3)
  p.loft([lo, hi])
  if (top) p.cap(hi, true)
}

// Shared heights (see "Low model, four corrections" in the header).
const FIELD = -6.4 // over the Dolmabahçe street
const COL = 21.9, ENT = 23.8, EAVE0 = 28.5, EAVE = 30, H_OLD = 9, H_TOWER = 22.5
/** Roof surface: the valley line over a truss at t (0 outer edge, 1 opening). */
const VT = [0, 0.25, 0.62, 1], VZ = [EAVE, 31.6, 31.8, 32.6]
const valley = (t: number) => { let k = 0; while (k < 2 && t > VT[k + 1]) k++; return VZ[k] + ((VZ[k + 1] - VZ[k]) * (t - VT[k])) / (VT[k + 1] - VT[k]) }

/** From heights over the street to heights over the field; whatever stands on the street's level runs on down to the field's. */
function toField<T extends { part: Part }>(parts: T[]): T[] {
  for (const { part: { pos } } of parts) for (let i = 1; i < pos.length; i += 3) pos[i] = pos[i] === 0 ? 0 : pos[i] - FIELD
  return parts
}

export function build() {
  const stone = new Part(), win = new Part(), membrane = new Part(), steel = new Part(), seats = new Part()

  const N = 72
  const out = resample(ccw(OUTER), N)
  const inn = resample(ccw(INNER), N)
  // outward normal of segment i of a counter-clockwise ring
  const onrm = (r: XY[], i: number): V3 => {
    const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0]
  }
  const BACK = 22.6 // top of the stands' rake
  const P = (r: XY[], k: number, z: number): V3 => [r[k % r.length][0], r[k % r.length][1], z]
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
  const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]

  // Glazing behind the piers.
  const g1 = inset(out, 2.2)
  for (let i = 0; i < N; i++) {
    face(win, [P(g1, i, 0), P(g1, i + 1, 0), P(g1, i + 1, ENT), P(g1, i, ENT)], onrm(g1, i))
  }
  // Piers, one per segment (every third a little broader), and the
  // entablature ring over them.
  for (let i = 0; i < N; i++) {
    const a = out[i], b = out[(i + 1) % N]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    box(stone, [a[0] - u[1] * 1.05, a[1] + u[0] * 1.05], u, 1.8 + (i % 3 === 0 ? 0.3 : 0), 1.05, 0, COL, false)
  }
  {
    // The entablature carries on inward as the walkway behind the posts.
    const o2 = inset(out, -0.15), i2 = inset(out, 2.6), w2 = inset(out, 4.5)
    for (let i = 0; i < N; i++) {
      face(stone, [P(o2, i, COL), P(o2, i + 1, COL), P(o2, i + 1, ENT), P(o2, i, ENT)], onrm(o2, i))
      face(stone, [P(w2, i, ENT), P(o2, i, ENT), P(o2, i + 1, ENT), P(w2, i + 1, ENT)], UP)
      face(stone, [P(w2, i, BACK), P(w2, i + 1, BACK), P(w2, i + 1, ENT), P(w2, i, ENT)], neg(onrm(w2, i)))
      face(stone, [P(o2, i, COL), P(i2, i, COL), P(i2, i + 1, COL), P(o2, i + 1, COL)], DOWN)
    }
  }
  // Steel posts from the entablature to the roof edge: the storey between
  // is open, with a railing.
  {
    const r0 = inset(out, 0.35), r1 = inset(out, 0.65)
    for (let i = 0; i < N; i++) {
      face(steel, [P(r0, i, ENT + 0.8), P(r0, i + 1, ENT + 0.8), P(r0, i + 1, ENT + 1.15), P(r0, i, ENT + 1.15)], onrm(r0, i))
      face(steel, [P(r1, i, ENT + 0.8), P(r1, i + 1, ENT + 0.8), P(r1, i + 1, ENT + 1.15), P(r1, i, ENT + 1.15)], neg(onrm(r1, i)))
      face(steel, [P(r1, i, ENT + 1.15), P(r0, i, ENT + 1.15), P(r0, i + 1, ENT + 1.15), P(r1, i + 1, ENT + 1.15)], UP)
      face(steel, [P(r1, i, ENT + 0.8), P(r0, i, ENT + 0.8), P(r0, i + 1, ENT + 0.8), P(r1, i + 1, ENT + 0.8)], DOWN)
    }
  }
  for (let i = 0; i < N; i += 2) {
    const a = out[i], b = out[(i + 1) % N]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    box(steel, [a[0] - u[1] * 1.0, a[1] + u[0] * 1.0], u, 0.35, 0.35, ENT, EAVE0, false)
  }

  // Stands: one rake from the front edge to the back, under the roof.
  const back = inset(out, 4.5)
  for (let i = 0; i < N; i++) {
    const o = onrm(inn, i)
    face(seats, [P(inn, i, FIELD + 1.9), P(inn, i + 1, FIELD + 1.9), P(back, i + 1, BACK), P(back, i, BACK)], [-o[0] * 0.7, -o[1] * 0.7, 1])
    face(seats, [P(inn, i, FIELD), P(inn, i + 1, FIELD), P(inn, i + 1, FIELD + 1.9), P(inn, i, FIELD + 1.9)], neg(o))
  }

  // Roof: dark edge beam, then cushions sloping in to the inner edge.
  const eo = inset(out, -0.3), ei = inset(out, 1.2)
  for (let i = 0; i < N; i++) {
    face(steel, [P(eo, i, EAVE0), P(eo, i + 1, EAVE0), P(eo, i + 1, EAVE), P(eo, i, EAVE)], onrm(eo, i))
    face(steel, [P(eo, i, EAVE0), P(ei, i, EAVE0), P(ei, i + 1, EAVE0), P(eo, i + 1, EAVE0)], DOWN)
    face(steel, [P(ei, i, EAVE0), P(ei, i + 1, EAVE0), P(ei, i + 1, EAVE + 0.1), P(ei, i, EAVE + 0.1)], neg(onrm(ei, i)))
  }
  {
    const rIn = inset(inn, 2)
    const lerpR = (t: number) => out.map((p, k) => [p[0] + (rIn[k][0] - p[0]) * t, p[1] + (rIn[k][1] - p[1]) * t] as XY)
    const ts = VT
    const zt = VZ
    const rings = ts.map((t) => (t ? lerpR(t) : eo)) // from the beam's outer edge, no slot between
    for (let i = 0; i < N; i += 2) {
      const i1 = i + 1, i2 = i + 2
      for (let k = 0; k < ts.length - 1; k++) {
        const lift0 = k === 0 ? 0 : 2.2, lift1 = k + 1 === ts.length - 1 ? 0 : 2.2
        const A = P(rings[k], i, zt[k]), B = P(rings[k], i1, zt[k] + lift0), C = P(rings[k], i2, zt[k])
        const D = P(rings[k + 1], i, zt[k + 1]), E = P(rings[k + 1], i1, zt[k + 1] + lift1), F = P(rings[k + 1], i2, zt[k + 1])
        for (const q of [[A, B, E], [A, E, D], [B, C, F], [B, F, E]] as V3[][]) {
          face(membrane, q, UP)
          face(membrane, q.map((v) => [v[0], v[1], v[2] - 0.6] as V3), DOWN)
        }
      }
    }
    const r = rings[ts.length - 1]
    for (let i = 0; i < N; i++) {
      const q = [P(r, i, 31.8), P(r, i + 1, 31.8), P(r, i + 1, 32.6), P(r, i, 32.6)]
      face(steel, q, neg(onrm(r, i)))
    }
  }

  // The old open stand: a curved ashlar wall, a stepped top, a window row.
  {
    const H = H_OLD, cen: XY = [5, -110]
    const o = OLD_OUT, w = OLD_IN // both east -> west
    const away = (p: XY, q: XY): V3 => { const m = [(p[0] + q[0]) / 2 - cen[0], (p[1] + q[1]) / 2 - cen[1]], l = Math.hypot(m[0], m[1]); return [m[0] / l, m[1] / l, 0] }
    const n = o.length
    for (let k = 0; k < n - 1; k++) {
      const ao = away(o[k], o[k + 1])
      face(stone, [[o[k][0], o[k][1], 0], [o[k + 1][0], o[k + 1][1], 0], [o[k + 1][0], o[k + 1][1], H], [o[k][0], o[k][1], H]], ao)
      face(stone, [[w[k][0], w[k][1], 0], [w[k + 1][0], w[k + 1][1], 0], [w[k + 1][0], w[k + 1][1], H - 2], [w[k][0], w[k][1], H - 2]], neg(away(w[k], w[k + 1])))
      face(stone, [[o[k][0], o[k][1], H], [o[k + 1][0], o[k + 1][1], H], [w[k + 1][0], w[k + 1][1], H - 2], [w[k][0], w[k][1], H - 2]], [-ao[0] * 0.3, -ao[1] * 0.3, 1])
      const f = (t: number, z: number): V3 => [o[k][0] + (o[k + 1][0] - o[k][0]) * t + ao[0] * 0.06, o[k][1] + (o[k + 1][1] - o[k][1]) * t + ao[1] * 0.06, z]
      face(win, [f(0.2, 5.4), f(0.8, 5.4), f(0.8, 7.2), f(0.2, 7.2)], ao)
    }
    for (const [p, q, s] of [[o[0], w[0], 1], [o[n - 1], w[n - 1], -1]] as Array<[XY, XY, number]>) {
      const t: V3 = [q[1] - p[1], -(q[0] - p[0]), 0], l = Math.hypot(t[0], t[1])
      const nn: V3 = [(t[0] / l) * s, (t[1] / l) * s, 0]
      const q4: V3[] = [[p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], H - 2], [p[0], p[1], H]]
      face(stone, q4, nn)
      face(stone, q4, neg(nn))
    }
    // the square stone towers at the arc's inner ends
    for (const c of [[-37.5, -121.5], [48.5, -119.5]] as XY[]) {
      const a = 0.45 * (c[0] > 0 ? -1 : 1)
      const u: XY = [Math.cos(a), Math.sin(a)]
      box(stone, c, u, 4, 4, 0, H_TOWER - 1, false)
      box(stone, c, u, 4.3, 4.3, H_TOWER - 1.1, H_TOWER, true)
      { const q = (s: number, t: number): V3 => [c[0] + (u[0] * s + u[1] * t) * 4.3, c[1] + (u[1] * s - u[0] * t) * 4.3, H_TOWER - 1.1]; face(stone, [q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], DOWN) }
      for (const nn of [[u[1], -u[0]], [-u[1], u[0]], u, [-u[0], -u[1]]] as XY[]) {
        const tt: XY = [-nn[1], nn[0]]
        const fc: XY = [c[0] + nn[0] * 4.06, c[1] + nn[1] * 4.06]
        for (const z of [6.5, 11, 15.5]) {
          const Q = (sx: number, h: number): V3 => [fc[0] + tt[0] * sx, fc[1] + tt[1] * sx, h]
          face(win, [Q(-0.45, z), Q(0.45, z), Q(0.45, z + 1.6), Q(-0.45, z + 1.6)], [nn[0], nn[1], 0])
        }
      }
    }
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.8 ? 0.25 : 0.85)
  return toField([
    { part: stone, material: { ...finish('travertine', 0xede3d3), floodlight: lit } },
    { part: win, material: PALETTE.window },
    { part: membrane, material: { ...finish('membrane', 0xe9dccb), floodlight: () => 0.35 } },
    { part: steel, material: finish('roof-steel', 0x5b6169) },
    { part: seats, material: finish('seats', 0x8a8f96) },
  ])
}

// ---------------------------------------------------------------- detail

type Run = [number, number]
/** Seat bitmaps, traced from i1 (3840 px): row above the front -> runs of half-metre cells. */
const BESIKTAS: Record<number, Run[]> = { // cell c is at y = 41 - c / 2
  13: [[5, 13], [20, 28], [40, 47], [54, 56], [64, 67], [72, 75], [85, 97], [106, 109], [120, 128], [143, 146], [150, 153], [158, 161]],
  12: [[5, 14], [20, 28], [39, 47], [54, 56], [64, 67], [71, 74], [85, 97], [105, 109], [120, 128], [143, 146], [150, 153], [157, 160]],
  11: [[5, 7], [12, 15], [20, 22], [38, 40], [64, 67], [70, 73], [90, 93], [105, 110], [119, 122], [143, 146], [150, 153], [156, 159]],
  10: [[5, 7], [13, 15], [20, 22], [38, 41], [54, 56], [64, 67], [69, 72], [90, 93], [104, 106], [108, 110], [119, 122], [143, 146], [150, 153], [155, 158]],
  9: [[5, 13], [20, 27], [39, 42], [54, 56], [64, 70], [90, 93], [103, 106], [109, 111], [120, 123], [143, 146], [150, 156]],
  8: [[5, 14], [20, 27], [40, 45], [54, 56], [64, 71], [90, 93], [103, 105], [109, 111], [121, 126], [143, 146], [150, 157]],
  7: [[5, 7], [12, 15], [20, 22], [43, 46], [54, 56], [64, 67], [70, 73], [90, 93], [102, 112], [124, 128], [137, 139], [143, 146], [150, 153], [156, 159]],
  6: [[5, 7], [12, 15], [20, 22], [44, 47], [54, 56], [64, 67], [71, 74], [90, 93], [101, 112], [125, 128], [136, 140], [143, 147], [150, 153], [157, 160]],
  5: [[5, 7], [12, 15], [20, 22], [44, 47], [54, 56], [64, 67], [72, 75], [90, 93], [101, 103], [111, 113], [125, 128], [136, 147], [150, 153], [159, 162]],
  4: [[5, 14], [20, 28], [38, 46], [54, 56], [64, 67], [73, 76], [90, 93], [100, 102], [111, 113], [121, 128], [138, 147], [150, 153], [160, 163]],
  3: [[5, 13], [20, 28], [38, 45], [54, 56], [64, 67], [74, 77], [90, 93], [99, 102], [112, 114], [120, 127], [139, 146], [150, 153], [162, 165]],
  2: [[41, 43], [124, 126]],
  1: [[41, 43], [124, 126]],
}
const glyphs = (list: [number, string[], number?][], top: number): Record<number, Run[]> => {
  const o: Record<number, Run[]> = {}
  for (const [c0, rows, w = 1] of list) rows.forEach((row, k) => {
    for (const m of row.matchAll(/#+/g)) (o[top - k] ??= []).push([c0 + m.index * w, c0 + (m.index + m[0].length) * w - 1])
  })
  return o
}
const G_a = ['', '', '.######', '#....##', '..#####', '##...##', '##...##', '.######'], G_u = ['', '', '##...##', '##...##', '##...##', '##...##', '##...##', '.#####.']
const TUPRAS = glyphs([ // cell c is at y = 42 - c / 2
  [13, ['......##########', '.....###########', '....#........###', '..##.........###', '.##..........###', '##...........###', '##...........###', '###.........###.', '####........##..', '.###.......##...', '.#########......', '..#######.......']],
  [37, ['########', '...##...', '...##...', '...##...', '...##...', '...##...', '...##...', '...##...']],
  [45, ['##...##', '', ...G_u.slice(2)]],
  [52.8, ['', '', '#####.', '##..##', '##..##', '##..##', '##..##', '#####.', '##', '##']],
  [60, ['', '', '#######', '###...', '##', '##', '##', '##'], 0.9],
  [67.4, G_a, 0.93], [75, ['', '', '.#####', '##...#', '.###..', '...###', '#...##', '.####.', '...#..']],
  [88.3, ['.#####.', '##...##', '##.....', '.###...', '...###.', '.....##', '##...##', '.#####.']],
  [96, ['.###..', '.###..', '######', '..##..', '..##..', '..##..', '..##..', '..###.']],
  [103, G_a, 0.93], [110, ['.....##', '.....##', '.######', '##...##', '##...##', '##...##', '##...##', '.######'], 0.93],
  [117.7, ['', '', '##..##', '##..##', '##..##', '##..##', '##..##', '.#####', '....##', '.####.']],
  [124.9, G_u, 0.95], [135, ['', '', '####.###.', '##.##.###', '##..#..##', '##..#..##', '##.....##', '##.....##']], [145, G_u],
], 19)
/** The lower word's cells, fitted between this model's aisles (i1: aisles at cells 31.5, 82.5 and 132.5). */
const besiktasY = (c: number) => {
  const K = [[3, 38.2], [31.5, 24.1], [82.5, 0.1], [132.5, -24], [166.5, -38.3]]
  let k = 0
  while (k < 3 && c > K[k + 1][0]) k++
  return K[k][1] + ((c - K[k][0]) * (K[k + 1][1] - K[k][1])) / (K[k + 1][0] - K[k][0])
}
/** "Rain", traced from i2: cell c is at x = 13.5 - c / 2 on the south-east stand. */
const RAIN = glyphs([
  [5, ['.########..', '.##....##..', '.##.....##.', '.##.....##.', '.##.....##.', '.##....##..', '.#######...', '.##...##...', '.##....##..', '.##....##..', '.##....##..', '.##....##..', '####...####']],
  [22, ['', '', '', '', '..####.', '.#...##', '.....##', '..#####', '.##..##', '##...##', '##...##', '##...##', '.######']],
  [32, ['', '.##.', '.##.', '', '###.', '.##.', '.##.', '.##.', '.##.', '.##.', '.##.', '.##.', '####']],
  [39, ['', '', '', '', '###.####.', '.###...##', '.##....##', '.##....##', '.##....##', '.##....##', '.##....##', '.##....##', '####..####']],
], 14)
const hash = (a: number, b: number, c: number) => { let h = (a * 73856093) ^ (b * 19349663) ^ (c * 83492791); h = Math.imul(h ^ (h >>> 13), 0x5bd1e995); h ^= h >>> 15; return ((h >>> 0) % 10007) / 10007 }

const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const dif = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nor = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A solid box about c: half-sizes along the unit axes u, v, w. skip: any of 'u','U','v','V','w','W' (lower case = the minus face). */
function solid(p: Part, c: V3, u: V3, v: V3, w: V3, hu: number, hv: number, hw: number, skip = '') {
  const q = (a: number, b: number, d: number) => add(add(add(c, u, a * hu), v, b * hv), w, d * hw)
  const f = (k: string, pts: V3[], n: V3) => { if (!skip.includes(k)) face(p, pts, n) }
  f('U', [q(1, -1, -1), q(1, 1, -1), q(1, 1, 1), q(1, -1, 1)], u); f('u', [q(-1, -1, -1), q(-1, 1, -1), q(-1, 1, 1), q(-1, -1, 1)], [-u[0], -u[1], -u[2]])
  f('V', [q(-1, 1, -1), q(1, 1, -1), q(1, 1, 1), q(-1, 1, 1)], v); f('v', [q(-1, -1, -1), q(1, -1, -1), q(1, -1, 1), q(-1, -1, 1)], [-v[0], -v[1], -v[2]])
  f('W', [q(-1, -1, 1), q(1, -1, 1), q(1, 1, 1), q(-1, 1, 1)], w); f('w', [q(-1, -1, -1), q(1, -1, -1), q(1, 1, -1), q(-1, 1, -1)], [-w[0], -w[1], -w[2]])
}
/** A bar from a to b, w wide and h deep. */
function bar(p: Part, a: V3, b: V3, w: number, h: number, ends = true) {
  const d = dif(b, a), l = Math.hypot(...d), u = nor(d)
  const s = Math.abs(u[2]) > 0.99 ? [1, 0, 0] as V3 : nor(crs(u, [0, 0, 1])), t = crs(s, u)
  if (ends) return solid(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], u, s, t, l / 2, w / 2, h / 2)
  prism(p, [a, b], [s, s], [t, t], w / 2, h / 2)
}
/** A four-sided member through the points q, soft-edged (one shared normal per edge, which halves its size). */
function prism(p: Part, q: V3[], s: V3[], t: V3[], hw: number, hh: number) {
  const C: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  for (let i = 0; i < q.length - 1; i++) for (let k = 0; k < 4; k++) {
    const e = [[i, k], [i, (k + 1) % 4], [i + 1, (k + 1) % 4], [i + 1, k]], v = e.map(([j, c]) => add(add(q[j], s[j], C[c][0] * hw), t[j], C[c][1] * hh)), m = e.map(([j, c]) => nor(add(add([0, 0, 0], s[j], C[c][0]), t[j], C[c][1])))
    for (const [x, y, z] of [[0, 1, 2], [0, 2, 3]]) p.tri(v[x], v[y], v[z], [0, 0], [0, 0], [0, 0], [m[x], m[y], m[z]])
  }
}
/** A six-sided post, smooth. */
function tube(p: Part, c: XY, r: number, z0: number, z1: number) {
  const q = (k: number, z: number): V3 => [c[0] + r * Math.cos((k * Math.PI) / 3), c[1] + r * Math.sin((k * Math.PI) / 3), z]
  for (let k = 0; k < 6; k++) { const v = [q(k, z0), q(k + 1, z0), q(k + 1, z1), q(k, z1)], m = [k, k + 1, k + 1, k].map((j): V3 => [Math.cos(((j % 6) * Math.PI) / 3), Math.sin(((j % 6) * Math.PI) / 3), 0]); p.tri(v[0], v[1], v[2], [0, 0], [0, 0], [0, 0], [m[0], m[1], m[2]]); p.tri(v[0], v[2], v[3], [0, 0], [0, 0], [0, 0], [m[0], m[2], m[3]]) }
}
/** A flat plate cut to outline r (ear clipping), from w0 to w1 toward the reader. */
type Place = (u: number, v: number, w: number) => V3
function plate(p: Part, r0: Pt[], w0: number, w1: number, place: Place, back = false) {
  const ar = r0.reduce((s, a, i) => { const b = r0[(i + 1) % r0.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  const r = ar > 0 ? r0 : [...r0].reverse(), n = r.length
  const o = place(0, 0, 0), front = dif(place(0, 0, 1), o)
  const ix = r.map((_, i) => i), cr = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let guard = 0
  while (ix.length > 2 && guard++ < 999) {
    for (let k = 0; k < ix.length; k++) {
      const [a, b, c] = [ix[(k + ix.length - 1) % ix.length], ix[k], ix[(k + 1) % ix.length]].map((i) => r[i])
      if (cr(a, b, c) <= 1e-9 && ix.length > 3) continue
      if (ix.some((i) => { const q = r[i]; return q !== a && q !== b && q !== c && cr(a, b, q) >= -1e-9 && cr(b, c, q) >= -1e-9 && cr(c, a, q) >= -1e-9 })) continue
      face(p, [place(...a, w1), place(...b, w1), place(...c, w1)], front)
      if (back) face(p, [place(...a, w0), place(...b, w0), place(...c, w0)], [-front[0], -front[1], -front[2]])
      ix.splice(k, 1); break
    }
  }
  for (let i = 0; i < n; i++) {
    const a = r[i], b = r[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    face(p, [place(...a, w0), place(...b, w0), place(...b, w1), place(...a, w1)], dif(place((b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0), o))
  }
}

/** The BJK shield (i1), 1 high, about its centre; black field, white side stripes, red shield, BJK 1903. */
function crest(black: Part, white: Part, red: Part, place: Place, fine: boolean, back: boolean) {
  const half: Pt[] = [[0, 0.5], [0.17, 0.47], [0.26, 0.5], [0.36, 0.35], [0.33, 0.24], [0.33, 0.1], [0.375, -0.1], [0.34, -0.26], [0.24, -0.38], [0.1, -0.44], [0, -0.52]]
  const mir = (h: Pt[]): Pt[] => [...h, ...h.slice(1, -1).reverse().map(([x, y]): Pt => [-x, y])]
  const D = fine ? 0.026 : 0.045 // layer thickness as a share of the height
  plate(black, mir(half), 0, D, place, back)
  for (const s of [1, -1]) plate(white, ([[0.118, 0.44], [0.17, 0.44], [0.235, 0.47], [0.235, -0.35], [0.118, -0.41]] as Pt[]).map(([x, y]): Pt => [x * s, y]), D - 0.01, D * 2, place)
  const sh: Pt[] = [[0, 0.19], [0.1, 0.17], [0.145, 0.12], [0.125, 0.04], [0.145, -0.08], [0.1, -0.16], [0, -0.21]]
  if (fine) plate(white, mir(sh.map(([x, y]): Pt => [x * 1.13, y * 1.1])), D - 0.01, D * 2.6, place)
  plate(red, mir(sh), D - 0.01, D * 3.6, place)
  const moon: Pt[] = []
  for (let k = 0; k <= 8; k++) { const a = Math.PI * (0.92 + (1.16 * k) / 8); moon.push([0.1 * Math.cos(a), -0.02 + 0.1 * Math.sin(a)]) }
  for (let k = 8; k >= 0; k--) { const a = Math.PI * (0.94 + (1.12 * k) / 8); moon.push([0.078 * Math.cos(a), 0.012 + 0.078 * Math.sin(a)]) }
  plate(white, moon, D * 3.5, D * 4.5, place)
  if (!fine) return
  const star: Pt[] = []
  for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? 0.015 : 0.036; star.push([q * Math.cos(a), 0.095 + q * Math.sin(a)]) }
  plate(white, star, D * 3.5, D * 4.5, place)
  const st = (p: Part, L: Pt[][], w: number, u: number, v: number, k: number, lift: number) => strokes(p, L.map((l) => l.map(([x, y]): Pt => [u + x * k, v + y * k])), { width: w, depth: D, place: (a, b, c) => place(a, b, c + lift) })
  st(black, [[[0, 0], [0, 1], [0.42, 1], [0.5, 0.78], [0.38, 0.54], [0, 0.54]], [[0.38, 0.54], [0.54, 0.28], [0.42, 0], [0, 0]]], 0.026, -0.21, 0.235, 0.165, D * 2)
  st(black, [[[0, 0], [0, 1]], [[0.5, 1], [0.05, 0.45]], [[0.18, 0.6], [0.52, 0]]], 0.026, 0.135, 0.235, 0.165, D * 2)
  st(white, [[[0.1, 0.95], [0.6, 0.95]], [[0.45, 0.95], [0.45, 0.15], [0.3, 0], [0.08, 0.05], [0, 0.25]]], 0.028, -0.055, 0.225, 0.165, D)
  st(black, [[[0, 0.8], [0.2, 1], [0.2, 0]]], 0.026, -0.185, -0.355, 0.11, D * 2)
  st(white, [[[0.5, 0.5], [0.12, 0.5], [0, 0.75], [0.12, 1], [0.4, 1], [0.5, 0.75], [0.5, 0.2], [0.3, 0], [0.05, 0.05]]], 0.022, -0.085, -0.355, 0.11, D)
  st(white, [[[0.12, 0], [0, 0.25], [0, 0.75], [0.12, 1], [0.4, 1], [0.52, 0.75], [0.52, 0.25], [0.4, 0], [0.12, 0]]], 0.022, 0.02, -0.355, 0.11, D)
  st(black, [[[0, 0.92], [0.35, 1], [0.48, 0.76], [0.2, 0.54], [0.5, 0.3], [0.35, 0], [0, 0.08]]], 0.024, 0.14, -0.355, 0.11, D * 2)
}

export function buildDetail() {
  const stone = new Part(), win = new Part(), lamp = new Part(), black = new Part(), white = new Part(), amber = new Part(), red = new Part()
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
  const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
  const N = 72, out = resample(ccw(OUTER), N), inn72 = resample(ccw(INNER), N)
  const Q = (r: XY[], k: number, z: number): V3 => { const q = r[((k % r.length) + r.length) % r.length]; return [q[0], q[1], z] }
  const onrm = (r: XY[], i: number): V3 => { const a = Q(r, i, 0), b = Q(r, i + 1, 0), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0] }
  /** A band of wall on ring r, facing out (1) or in (-1); a flat ring between two rings. */
  const wall = (p: Part, r: XY[], z0: number, z1: number, side: 1 | -1) => { for (let i = 0; i < r.length; i++) face(p, [Q(r, i, z0), Q(r, i + 1, z0), Q(r, i + 1, z1), Q(r, i, z1)], side > 0 ? onrm(r, i) : neg(onrm(r, i))) }
  const flat = (p: Part, a: XY[], za: number, b: XY[], zb: number, n: V3) => { for (let i = 0; i < a.length; i++) face(p, [Q(a, i, za), Q(a, i + 1, za), Q(b, i + 1, zb), Q(b, i, zb)], n) }

  // ---- the bowl: the front ring's own corners, moved out by true offsets
  const inn = ccw(INNER), K = inn.length
  const mit = inn.map((_, i) => { const a = onrm(inn, i + K - 1), b = onrm(inn, i), m = nor([a[0] + b[0], a[1] + b[1], 0]), c = m[0] * b[0] + m[1] * b[1]; return [m[0] / c, m[1] / c] as XY })
  const off = (d: number): XY[] => inn.map((p, i) => [p[0] + mit[i][0] * d, p[1] + mit[i][1] * d])
  const near = (x: number, y: number) => inn.reduce((b, p, i) => (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(inn[b][0] - x, inn[b][1] - y) ? i : b), 0)
  const mirrored = (l: XY[]) => l.flatMap(([x, y]) => (y ? [[x, y], [x, -y], [-x, y], [-x, -y]] : [[x, y], [-x, y]]) as XY[])
  const vomAt = new Set(mirrored([[38.7, 0], [38, 24], [37, 39.5], [13, 63.7], [27, 58.7]]).map(([x, y]) => near(x, y)))
  const aisleAt = new Set([...vomAt, ...mirrored([[34, 50.6]]).map(([x, y]) => near(x, y))])
  const MAT = { w: white, k: black, a: amber, s: stone } as const
  type Ink = keyof typeof MAT | '-'
  const V = 1.95, A = 0.7 // half-widths: vomitory, aisle

  /** One step of a tier: riser at dA (zp to z), tread dA to dB. rows a..b (real rows). */
  function step(up: boolean, dA: number, dB: number, zp: number, z: number, a: number, b: number, cut: boolean, where: 'all' | 'lettered' | 'plain' = 'all') {
    const rA = off(dA), rB = off(dB), base: Ink = up ? 'k' : 'w', spot: Ink = up ? 'w' : 'k'
    for (let k = 0; k < K; k++) {
      const k1 = (k + 1) % K, pA = rA[k], qA = rA[k1], pB = rB[k], qB = rB[k1]
      const LA = Math.hypot(qA[0] - pA[0], qA[1] - pA[1]), LB = Math.hypot(qB[0] - pB[0], qB[1] - pB[1])
      const W = 3.3, wa = Math.min(W, LA / 2) / LA, wb = Math.min(W, LB / 2) / LB
      const g = (f: number) => (f <= wa ? (f * wb) / wa : f >= 1 - wa ? 1 - ((1 - f) * wb) / wa : wb + ((f - wa) * (1 - 2 * wb)) / (1 - 2 * wa))
      const east = pA[0] > 30 && qA[0] > 30 && Math.abs(inn[k][1]) < 42 && Math.abs(inn[k1][1]) < 42
      const south = pA[1] < -60 && qA[1] < -60 && Math.abs(inn[k][0]) < 15 && Math.abs(inn[k1][0]) < 15
      const lettered = east || (south && !up)
      if (where !== 'all' && (where === 'lettered') !== lettered) continue
      const paint: [number, number, Ink][] = [[0, 1, base]]
      // scatter: a fixed hash, density per row as in i1
      const mid = (a + b) / 2, dens = up ? (mid < 4 ? 0.58 : mid < 6 ? 0.5 : mid < 8 ? 0.36 : mid < 13 && !east ? 0.07 : 0) : mid > 20 ? 0.24 : mid > 18 ? 0.17 : mid > 16 ? 0.12 : mid > 14 ? 0.08 : 0
      const cw = up ? (mid < 8 ? 1.6 : 1.5) : 1.55
      if (dens && !(south && !up && mid < 17)) { const n = Math.round(LA / cw); for (let c = 0; c < n; c++) if (hash(k + (up ? 100 : 0), a, c) < dens) paint.push([c / n, (c + 1) / n, spot]) }
      // lettering
      const txt = (m: Record<number, Run[]>, axis: 0 | 1, pos: (c: number) => number) => {
        for (const [x, y] of m[a] ?? []) {
          const f0 = (pos(x) - pA[axis]) / (qA[axis] - pA[axis]), f1 = (pos(y + 1) - pA[axis]) / (qA[axis] - pA[axis])
          const lo = Math.max(0, Math.min(f0, f1)), hi = Math.min(1, Math.max(f0, f1))
          if (hi - lo > 0.004) paint.push([lo, hi, spot])
        }
      }
      if (east) up ? txt(TUPRAS, 1, (c) => 42 - c / 2) : txt(BESIKTAS, 1, besiktasY)
      if (south && !up) txt(RAIN, 0, (c) => 13.5 - c / 2)
      // aisles and vomitories
      for (const [at, dir] of [[k, 1], [k1, -1]] as const) {
        if (!cut || !vomAt.has(at)) continue
        const e = (m0: number, m1: number, ink: Ink) => paint.push(dir > 0 ? [m0 / LA, m1 / LA, ink] : [1 - m1 / LA, 1 - m0 / LA, ink])
        { e(V, V + 1.2, 'a'); e(0, V, '-') }
      }
      const cutf = [...new Set(paint.flatMap(([x, y]) => [x, y]).map((x) => Math.round(x * 1e5) / 1e5))].filter((x) => x >= 0 && x <= 1).sort((x, y) => x - y)
      const runs: [number, number, Ink][] = []
      for (let i = 0; i < cutf.length - 1; i++) {
        const m = (cutf[i] + cutf[i + 1]) / 2
        let ink: Ink = base
        for (const [x, y, c] of paint) if (m > x && m < y) ink = c
        const l = runs[runs.length - 1]
        if (l && l[2] === ink) l[1] = cutf[i + 1]; else runs.push([cutf[i], cutf[i + 1], ink])
      }
      const o = onrm(rA, k), at = (p: XY, q: XY, f: number, h: number): V3 => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, h]
      for (const [x, y, ink] of runs) {
        if (ink === '-') continue
        face(MAT[ink], [at(pA, qA, x, zp), at(pA, qA, y, zp), at(pA, qA, y, z), at(pA, qA, x, z)], neg(o))
        face(MAT[ink], [at(pA, qA, x, z), at(pA, qA, y, z), at(pB, qB, g(y), z), at(pB, qB, g(x), z)], UP)
      }
    }
  }
  /** An aisle's stairs at ring corner j, one raised amber flight over the step edges. */
  function flight(j: number, d0: number, z0: number, d1: number, z1: number, h: number) {
    const m = mit[j], l = Math.hypot(m[0], m[1]), n: V3 = [m[0] / l, m[1] / l, 0], t: V3 = [-n[1], n[0], 0]
    const at = (d: number, s: number, z: number): V3 => [inn[j][0] + m[0] * d + t[0] * s * A, inn[j][1] + m[1] * d + t[1] * s * A, z]
    face(amber, [at(d0, -1, z0 + h), at(d0, 1, z0 + h), at(d1, 1, z1 + h), at(d1, -1, z1 + h)], UP)
    for (const s of [-1, 1]) face(amber, [at(d0, s, z0 - 0.65), at(d1, s, z1 - 0.65), at(d1, s, z1 + h), at(d0, s, z0 + h)], [t[0] * s, t[1] * s, 0])
    face(amber, [at(d0, -1, z0 - 0.65), at(d0, 1, z0 - 0.65), at(d0, 1, z0 + h), at(d0, -1, z0 + h)], neg(n))
    face(amber, [at(d1, -1, z1 - 0.65), at(d1, 1, z1 - 0.65), at(d1, 1, z1 + h), at(d1, -1, z1 + h)], n)
  }
  /** A vomitory at ring corner j: floor, side walls, dark back with a lintel. */
  function vomitory(j: number, d0: number, d1: number, z0: number, z1: number, rise: number) {
    const h0 = rise + 0.5, h1 = Math.max(0.75, rise * 0.91) // the side walls clear the edges of the steps beside them
    const m = mit[j], l = Math.hypot(m[0], m[1]), n: V3 = [m[0] / l, m[1] / l, 0], t: V3 = [-n[1], n[0], 0]
    const at = (d: number, s: number, z: number): V3 => [inn[j][0] + m[0] * d + t[0] * s, inn[j][1] + m[1] * d + t[1] * s, z]
    // the floor starts on the bent edge of the row in front, point for point
    const ring = off(d0), c = ring[j], to = (q: XY): V3 => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [c[0] + ((q[0] - c[0]) * V) / l, c[1] + ((q[1] - c[1]) * V) / l, z0] }
    face(black, [[c[0], c[1], z0], to(ring[(j + K - 1) % K]), at(d1, -V, z0), at(d1, V, z0), to(ring[(j + 1) % K])], UP)
    const e0 = d0 - 0.15 // the side walls start on the row in front
    for (const s of [-1, 1]) {
      const a = s * (V - 0.22), b = s * (V + 0.12), side: V3 = [t[0] * s, t[1] * s, 0]
      const prof: [number, number][] = [[e0, z0 - 0.4], [d1 + 0.2, z0 - 0.4], [d1 + 0.2, z1 + h1], [e0, z0 + h0]]
      face(stone, prof.map(([d, z]) => at(d, a, z)), neg(side)); face(stone, prof.map(([d, z]) => at(d, b, z)), side)
      face(stone, [at(e0, a, z0 + h0), at(e0, b, z0 + h0), at(d1 + 0.2, b, z1 + h1), at(d1 + 0.2, a, z1 + h1)], UP)
      face(stone, [at(e0, a, z0 - 0.4), at(e0, b, z0 - 0.4), at(e0, b, z0 + h0), at(e0, a, z0 + h0)], neg(n))
      face(stone, [at(d1 + 0.2, a, z0 - 0.4), at(d1 + 0.2, b, z0 - 0.4), at(d1 + 0.2, b, z1 + h1), at(d1 + 0.2, a, z1 + h1)], n)
    }
    const a = V - 0.2, zl = z1 - 0.15
    face(black, [at(d1 - 0.3, -a, z0), at(d1 - 0.3, a, z0), at(d1 - 0.3, a, zl), at(d1 - 0.3, -a, zl)], neg(n))
    solid(stone, at(d1 - 0.35, 0, (zl + z1 + 0.7) / 2), t, n, UP, a, 0.5, (z1 + 0.7 - zl) / 2)
  }

  // Lower tier: 23 real rows (15 single, then 4 pairs), 0.72 m deep.
  const ZF = FIELD + 1.55, RL = 0.33, TL = 0.72, lz = (r: number) => ZF + RL * r
  wall(stone, off(0), FIELD, ZF, -1)
  // Single rows only where there is lettering, pairs elsewhere (the change
  // falls under an aisle).
  for (let r = 0; r < 15; r++) step(false, r * TL, (r + 1) * TL, r ? lz(r - 1) : ZF, lz(r), r, r, false, 'lettered')
  for (let r = 0; r < 15; r += 2) { const b = Math.min(14, r + 1); step(false, r * TL, (b + 1) * TL, r ? lz(r - 1) : ZF, lz(b), r, b, false, 'plain') }
  for (let r = 15; r < 23; r += 2) step(false, r * TL, (r + 2) * TL, lz(r === 15 ? 14 : r - 1), lz(r + 1), r, r + 1, true)
  const DL = 23 * TL, ZL = lz(22) // 16.56, 8.8 over the field
  // Upper tier: 23 rows (4 pairs, then 15 single), 0.7 m deep, from d 15.5.
  const DU = 15.5, ZU = FIELD + 16.55, RU = 0.577, TU = 0.7, uz = (r: number) => ZU + RU * r, ud = (r: number) => DU + 0.3 + r * TU
  for (let r = 0; r < 8; r += 2) step(true, ud(r), ud(r + 2), r ? uz(r - 1) : ZU - 0.02, uz(r + 1), r, r + 1, r > 0)
  for (let r = 8; r < 23; r++) step(true, ud(r), ud(r + 1), uz(r - 1), uz(r), r, r, false, 'lettered')
  for (let r = 8; r < 23; r += 2) { const b = Math.min(22, r + 1); step(true, ud(r), ud(b + 1), uz(r - 1), uz(b), r, b, false, 'plain') }
  const DB = ud(23), ZB = uz(22) // 31.9, 29.2 over the field
  for (const j of aisleAt) {
    const v = vomAt.has(j), e0 = v ? 15 : 23, u0 = v ? 8 : 0
    // over paired rows the step edges lie one row higher
    const [x, y] = inn[j], pl = !(x > 30 && Math.abs(y) < 30) && !(y < -60 && Math.abs(x) < 5), hl = pl ? RL + 0.07 : 0.16, hu = pl ? RU + 0.07 : 0.18
    flight(j, -0.12, lz(0) - 0.05, e0 * TL - 0.05, lz(e0) - 0.02, hl)
    flight(j, ud(u0) - 0.1, uz(u0), ud(23) - 0.05, uz(23) - 0.05, hu)
    if (v) flight(j, ud(0) - 0.05, uz(1), ud(2) - 0.02, uz(1) + 0.02, 0.14)
  }
  for (const j of vomAt) { vomitory(j, 15 * TL, DL, lz(14), ZL, 2 * RL); vomitory(j, ud(2), ud(8), uz(1), uz(7), 2 * RU) }

  // Between them two floors of boxes: seats, glass, slab edges; the ribbon.
  const gz: [number, number][] = [[ZL, FIELD + 11.9]]
  const S = [DL, DL + 1.5, DL + 3]
  flat(black, off(S[0]), ZL, off(S[2] + 1), ZL, UP); wall(black, off(S[1]), ZL, ZL + 0.45, -1); flat(black, off(S[1]), ZL + 0.45, off(S[2] + 1), ZL + 0.45, UP)
  wall(win, off(S[2] + 0.6), ZL + 0.4, gz[0][1], -1)
  { const a = off(DL - 0.4), b = off(S[2] + 0.7); const z = FIELD + 11.7; wall(black, a, z, z + 1.5, -1); flat(black, a, z, b, z, DOWN); flat(black, a, z + 1.5, off(DL), z + 1.5, UP); flat(black, off(DL), z + 1.05, b, z + 1.05, UP); wall(black, off(DL), z + 1.05, z + 1.5, 1) }
  wall(win, off(S[2] + 0.6), FIELD + 12.7, FIELD + 15.6, -1)
  { const a = off(DU), b = off(DU + 0.3); wall(black, a, FIELD + 15.25, ZU + 0.25, -1); flat(black, a, ZU + 0.25, b, ZU + 0.25, UP); wall(black, b, ZU - 0.1, ZU + 0.25, 1); flat(stone, a, FIELD + 15.25, off(S[2] + 0.7), FIELD + 15.5, DOWN) }

  // Behind the upper tier: parapet, raking soffit, the dark wall of the
  // concourse with its floor edges, raking frames.
  {
    const a = off(DB), b = off(DB + 0.35), c = off(22.5), ZC = FIELD + 17.2
    wall(stone, a, ZB - 0.02, ZB + 0.9, -1); flat(stone, a, ZB + 0.9, b, ZB + 0.9, UP); wall(stone, b, ZB - 1.4, ZB + 0.9, 1)
    flat(stone, b, ZB - 1.4, c, ZC, DOWN)
    wall(black, c, 0, ZC + 0.2, 1)
    for (let k = 0; k < K; k++) for (const f of [0, 0.5]) {
      const L = (r: XY[]): XY => { const p = r[k], q = r[(k + 1) % K]; return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f] }
      const p = L(b), q = L(c)
      { const b: V3 = [p[0], p[1], ZB - 1.9], d = nor(dif(b, [q[0], q[1], ZC - 0.7])), a = add([q[0], q[1], ZC - 0.7], d, -0.7), e = nor(crs(d, UP)); solid(stone, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], d, e, crs(e, d), Math.hypot(...dif(b, a)) / 2, 0.25, 0.65, 'uW') }
      if (f) continue
      const m: XY = [p[0] * 0.8 + q[0] * 0.2, p[1] * 0.8 + q[1] * 0.2]
      solid(stone, [m[0], m[1], 14.35], nor([p[0] - q[0], p[1] - q[1], 0]), nor([q[1] - p[1], p[0] - q[0], 0]), UP, 0.45, 0.25, 5.35, 'wW')
    }
  }

  // ---- outside: base with shops, deck, piers, entablature
  const DECK = 9.4, g1 = inset(out, 2.2)
  wall(win, g1, 0, DECK - 0.9, 1)
  { const e = inset(out, 1.9); wall(stone, e, DECK - 1.1, DECK, 1); flat(stone, e, DECK - 1.1, inset(out, 2.3), DECK - 1.1, DOWN); flat(black, e, DECK, inset(out, 21), DECK, UP) }
  /** Where the piers stand, as positions along segment i of the outer ring. */
  const pierPos = (i: number) => (i >= 29 && i <= 42 ? [0] : [[0, 0.33, 0.67], [0, 0.34, 0.68], [0, 0.3, 0.66], [0, 0.55]][i % 4])
  for (let i = 0; i < N; i++) {
    const a = Q(out, i, 0), b = Q(out, i + 1, 0), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], n: V3 = [u[1], -u[0], 0]
    const bosphorus = i >= 29 && i <= 42
    for (const f of pierPos(i)) {
      const hw = bosphorus ? 1.15 : 0.78, c = add(add(a, u, f * l + (f === 0 && !bosphorus ? hw * 0.6 : 0)), n, -0.95)
      solid(stone, [c[0], c[1], COL / 2], u, n, UP, hw, 0.95, COL / 2, 'wW')
    }
    // post, and the railing on the walkway's edge
    tube(black, [a[0] - n[0] * 1.3, a[1] - n[1] * 1.3], 0.3, ENT, EAVE0)
    for (const f of [0.5]) { const c = add(add(a, u, f * l), n, -0.25); prism(black, [[c[0], c[1], ENT], [c[0], c[1], ENT + 1.2]], [u, u], [n, n], 0.08, 0.08) }
  }
  /** A closed soft-edged rail round a ring. */
  const hoop = (p: Part, r: XY[], z: number, hw: number, hh: number) => { const q = [...r, r[0]].map((_, i) => Q(r, i, z)), sd = q.map((_, i) => nor(add(onrm(r, i + r.length - 1), onrm(r, i % r.length)))); prism(p, q, sd, q.map(() => UP), hw, hh) }
  hoop(black, inset(out, 0.25), ENT + 1.1, 0.08, 0.09)
  {
    const o2 = inset(out, -0.15), i2 = inset(out, 3.2)
    wall(stone, o2, COL, ENT, 1); flat(stone, i2, ENT, o2, ENT, UP); wall(stone, i2, COL, ENT, -1); flat(stone, o2, COL, i2, COL, DOWN)
  }

  // ---- the old stand: wall, coping, terrace steps, windows; wings; towers
  {
    const o = OLD_OUT, w = OLD_IN, n = o.length, H = H_OLD, cen: XY = [5, -110]
    const L = (k: number, t: number): XY => [o[k][0] + (w[k][0] - o[k][0]) * t, o[k][1] + (w[k][1] - o[k][1]) * t]
    const away = (p: XY, q: XY) => nor([(p[0] + q[0]) / 2 - cen[0], (p[1] + q[1]) / 2 - cen[1], 0])
    const pr: [number, number][] = [[0, 0], [0, H], [0.08, H], [0.08, H - 0.9], [0.36, H - 0.9], [0.36, H - 1.3], [0.68, H - 1.3], [0.68, H - 1.7], [1, H - 1.7], [1, 0]]
    for (let k = 0; k < n - 1; k++) {
      const ao = away(o[k], o[k + 1])
      pr.slice(1).forEach(([t1, z1], q) => {
        const [t0, z0] = pr[q], A0 = L(k, t0), B0 = L(k + 1, t0), A1 = L(k, t1), B1 = L(k + 1, t1)
        face(stone, [[...A0, z0], [...B0, z0], [...B1, z1], [...A1, z1]], t0 === t1 ? (q === 0 ? ao : neg(ao)) : UP)
      })
      const m0: XY = o[k], m1: XY = o[k + 1], F = (t: number, z: number, d = 0.07): V3 => [m0[0] + (m1[0] - m0[0]) * t + ao[0] * d, m0[1] + (m1[1] - m0[1]) * t + ao[1] * d, z]
      for (const t of [0.08, 0.39, 0.7]) face(win, [F(t, 3.6), F(t + 0.22, 3.6), F(t + 0.22, 6.3), F(t, 6.3)], ao)
      const u = nor([m1[0] - m0[0], m1[1] - m0[1], 0]), c: V3 = [(m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2, 0], hl = Math.hypot(m1[0] - m0[0], m1[1] - m0[1]) / 2
      solid(stone, add([c[0], c[1], 7.15], ao, 0.05), u, ao, UP, hl + 0.02, 0.2, 0.25, k === 0 || k === n - 2 ? 'v' : 'uUv') // string course
    }
    for (const [k, s] of [[0, 1], [n - 1, -1]]) {
      const t = nor([w[k][1] - o[k][1], -(w[k][0] - o[k][0]), 0]), nn: V3 = [t[0] * s, t[1] * s, 0]
      for (let q = 1; q < pr.length - 2; q += 2) { const [t0, z0] = pr[q === 1 ? 0 : q], t1 = pr[q + 1][0], z = q === 1 ? H : z0, ta = q === 1 ? 0 : t0; face(stone, [[...L(k, ta), 0], [...L(k, t1), 0], [...L(k, t1), z], [...L(k, ta), z]], nn) }
      { const [ta] = pr[7]; face(stone, [[...L(k, ta), 0], [...L(k, 1), 0], [...L(k, 1), H - 1.7], [...L(k, ta), H - 1.7]], nn) }
    }
    // The wings with their stair parapets, against the wall's two ends:
    // east from c5 / c3 (two small windows), west from c9.
    for (const east of [true, false]) {
      const k0 = east ? 0 : n - 1, k1 = east ? 1 : n - 2, p = o[k0], q = o[k1], ao = away(p, q), u = nor([q[0] - p[0], q[1] - p[1], 0]), l = Math.hypot(q[0] - p[0], q[1] - p[1])
      const at = (s: number, d: number, z: number): V3 => [p[0] + u[0] * s + ao[0] * d, p[1] + u[1] * s + ao[1] * d, z]
      const top: [number, number][] = east ? [[0.3, 7.4], [5.6, 7.4], [l + 0.6, 4.2]] : [[0.3, 7.6], [6.4, 7.6], [l + 1.2, 3.2]]
      const poly: [number, number][] = [[top[0][0], 0], [top[2][0], 0], [...top[2]], [...top[1]], [...top[0]]]
      face(stone, poly.map(([s, z]) => at(s, 3.4, z)), ao)
      face(stone, [at(top[0][0], -0.3, 0), at(top[0][0], 3.4, 0), at(top[0][0], 3.4, top[0][1]), at(top[0][0], -0.3, top[0][1])], neg(u))
      face(stone, [at(top[2][0], -0.3, 0), at(top[2][0], 3.4, 0), at(top[2][0], 3.4, top[2][1]), at(top[2][0], -0.3, top[2][1])], u)
      for (const [a, b] of [[top[0], top[1]], [top[1], top[2]]]) face(stone, [at(a[0], -0.3, a[1]), at(b[0], -0.3, b[1]), at(b[0], 3.4, b[1]), at(a[0], 3.4, a[1])], UP)
      for (const s of east ? [2.1, 4.6] : [2.8]) face(win, [at(s - 0.35, 3.47, 2), at(s + 0.35, 3.47, 2), at(s + 0.35, 3.47, 3.5), at(s - 0.35, 3.47, 3.5)], ao)
      // the small roofed pavilion on it
      const c = at(2.9, 1.6, 0), zt = top[0][1]
      solid(stone, [c[0], c[1], zt + 0.55], u, ao, UP, 2, 1.35, 0.6, 'wW')
      const e = (a: number, b: number): V3 => add(add([c[0], c[1], zt + 1.1], u, a * 2.3), ao, b * 1.65), ap: V3 = [c[0], c[1], zt + 2.4]
      for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) face(stone, [e(a[0], a[1]), e(b[0], b[1]), ap], add(add([0, 0, 0.6], u, (a[0] + b[0]) / 2), ao, (a[1] + b[1]) / 2))
      face(black, [e(-1, -1), e(1, -1), e(1, 1), e(-1, 1)], DOWN)
    }
    // The two stone towers: a column of four small windows on the outer
    // face only (c5 and ci4), the other faces blank.
    for (const c of [[-37.5, -121.5], [48.5, -119.5]] as XY[]) {
      const a = 0.45 * (c[0] > 0 ? -1 : 1), u: XY = [Math.cos(a), Math.sin(a)]
      box(stone, c, u, 4, 4, 0, H_TOWER - 0.7, false)
      box(stone, c, u, 4.3, 4.3, H_TOWER - 0.8, H_TOWER, true)
      { const q = (s: number, t: number): V3 => [c[0] + u[0] * s * 4.3 + u[1] * t * 4.3, c[1] + u[1] * s * 4.3 - u[0] * t * 4.3, H_TOWER - 0.8]; face(stone, [q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], DOWN) }
      const s = c[0] > 0 ? 1 : -1, nn: XY = [u[0] * s, u[1] * s], tt: XY = [-nn[1], nn[0]], east = c[0] > 0
      const W = (x: number, z: number, d: number): V3 => [c[0] + nn[0] * d + tt[0] * x, c[1] + nn[1] * d + tt[1] * x, z]
      for (const z of east ? [4.6, 9.4, 14.2, 18.4] : [4.2, 9, 13.6, 17.9]) face(win, [W(-0.45, z, 4.07), W(0.45, z, 4.07), W(0.45, z + 1.45, 4.07), W(-0.45, z + 1.45, 4.07)], [nn[0], nn[1], 0])
    }
  }

  // ---- roof
  const rIn = inset(inn72, 2)
  const R = (i: number, t: number): XY => { const p = Q(out, i, 0), q = Q(rIn, i, 0); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t] }
  const T0 = 0.045, ARC = [T0, 0.23, 0.44, 0.65, 0.86, 1], LIFT = [0, 2.2, 2.2, 2.1, 1.7, 1]
  const across = (s: number) => 1 - (2 * s - 1) ** 2
  /** A point of the membrane: bay from truss i to i + 2, s across, t inward. */
  const roof = (i: number, s: number, t: number, k: number, dz: number): V3 => {
    const g = s * 2, j = g < 1 ? 0 : 1, a = R(i + j, t), b = R(i + j + 1, t), f = g - j
    const e = (t - ARC[k]) / (ARC[k + 1] - ARC[k]), sag = k === 0 ? 0 : 0.55 * 4 * e * (1 - e)
    const z = t < 0.25 ? EAVE + (valley(t) - EAVE) * Math.min(1, (t - T0) / (0.25 - T0)) : valley(t)
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, z + dz + (LIFT[k] + (LIFT[k + 1] - LIFT[k]) * e - sag) * across(s)]
  }
  const SX = [0, 0.18, 0.5, 0.82, 1]
  for (let i = 1; i < N; i += 2) for (let k = 0; k < ARC.length - 1; k++) {
    const p = k === ARC.length - 2 ? white : stone
    const nrm = (s: number, t: number): V3 => {
      const h = 0.02, s0 = Math.max(0, s - h), s1 = Math.min(1, s + h), t0 = Math.max(ARC[k], t - h), t1 = Math.min(ARC[k + 1], t + h)
      const n = nor(crs(dif(roof(i, s1, t, k, 0), roof(i, s0, t, k, 0)), dif(roof(i, s, t1, k, 0), roof(i, s, t0, k, 0))))
      return n[2] < 0 ? neg(n) : n
    }
    const ts = k === 0 || k === ARC.length - 2 ? [ARC[k], ARC[k + 1]] : [ARC[k], (ARC[k] + ARC[k + 1]) / 2, ARC[k + 1]]
    for (let a = 0; a < SX.length - 1; a++) {
      for (let b = 0; b < ts.length - 1; b++) {
        const c: [number, number][] = [[SX[a], ts[b]], [SX[a + 1], ts[b]], [SX[a + 1], ts[b + 1]], [SX[a], ts[b + 1]]]
        const v = c.map(([s, t]) => roof(i, s, t, k, 0)), m = c.map(([s, t]) => nrm(s, t))
        for (const [x, y, z] of [[0, 1, 2], [0, 2, 3]]) p.tri(v[x], v[y], v[z], [0, 0], [0, 0], [0, 0], [m[x], m[y], m[z]])
      }
      const b = [ARC[k], ARC[k + 1]], c: [number, number][] = [[SX[a], b[0]], [SX[a + 1], b[0]], [SX[a + 1], b[1]], [SX[a], b[1]]]
      const v = c.map(([s, t]) => roof(i, s, t, k, -0.75))
      const m = c.map(([s, t]) => neg(nrm(s, t)))
      for (const [x, y, z] of [[0, 1, 2], [0, 2, 3]]) p.tri(v[x], v[y], v[z], [0, 0], [0, 0], [0, 0], [m[x], m[y], m[z]])
      if (k === ARC.length - 2) { // the scalloped edge
        const e = [roof(i, SX[a], 1, k, 0.03), roof(i, SX[a + 1], 1, k, 0.03), roof(i, SX[a + 1], 1, k, -0.78), roof(i, SX[a], 1, k, -0.78)]
        face(white, e, neg(onrm(rIn, i)))
      }
    }
  }
  // Edge beam: a dark box with a flat gutter top.
  {
    const eo = inset(out, -0.3), ei = inset(out, 1.95), top = out.map((_, i) => R(i, T0 + 0.012))
    wall(black, eo, EAVE0, EAVE + 0.06, 1); flat(black, eo, EAVE0, ei, EAVE0, DOWN); wall(black, ei, EAVE0, EAVE + 0.02, -1); flat(black, eo, EAVE + 0.06, top, EAVE + 0.08, UP)
  }
  // Radial trusses, the V struts, the cables, catwalk and lamps.
  const TC = 0.85, CZ = 29.7, NZ = 25.4
  const flatAt = (i: number, t: number, z: number): V3 => { const q = R(i, t); return [q[0], q[1], z] }
  { const r = out.map((_, i) => R(i, TC)); hoop(stone, r, CZ, 0.55, 0.14); hoop(stone, inset(r, 0.35), CZ + 1.05, 0.06, 0.07) }
  hoop(black, out.filter((_, k) => k % 2).map((_, k) => R(2 * k + 1, TC)), NZ, 0.21, 0.15)
  for (let i = 1; i < N; i += 2) {
    for (const [a, b] of [[T0, 0.25], [0.25, 0.62], [0.62, 0.995]]) bar(stone, flatAt(i, a, valley(Math.max(a, 0.05)) - (a === T0 ? 1.2 : 1.05)), flatAt(i, b, valley(b) - 1.05), 0.4, 0.7, false)
    { // the truss's end at the opening
      const a = flatAt(i, 0.995, valley(0.995) - 1.05), o = flatAt(i, 0.62, 0), d = nor([a[0] - o[0], a[1] - o[1], 0]), e: V3 = [-d[1], d[0], 0]
      const q = (x: number, z: number) => add(add([a[0], a[1], valley(1) - 1.05], e, x * 0.2), UP, z * 0.35)
      face(stone, [q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], d)
    }
    const node = flatAt(i, TC, NZ)
    bar(white, node, flatAt(i, TC, valley(TC) - 0.9), 0.3, 0.3, false)
    bar(white, node, flatAt(i, 0.985, valley(1) - 0.7), 0.3, 0.3, false)
    bar(black, node, flatAt(i, 0.05, EAVE0 + 0.4), 0.16, 0.16, false)
    for (const s of [-1, 1]) bar(stone, flatAt(i, 0.4, valley(0.4) - 1), flatAt(i + s, 0.22, valley(0.22) + 0.35), 0.24, 0.24, false)
    // catwalk: deck, rail, and three lamp racks a bay
    for (const h of [0, 1]) {
      const c0 = flatAt(i + h, TC, CZ), c1 = flatAt(i + h + 1, TC, CZ), u = nor(dif(c1, c0)), n: V3 = [u[1], -u[0], 0], l = Math.hypot(...dif(c1, c0))
      for (const f of h ? [0.32] : [0.68]) {
        const c = add(add([c0[0], c0[1], CZ + 0.85], u, f * l), n, -0.35)
        solid(black, c, u, n, UP, 1.7, 0.22, 0.42)
        const g = add(c, n, -0.29), q = (a: number, b: number) => add(add(g, u, a * 1.6), UP, b * 0.24)
        face(lamp, [q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], neg(n))
      }
    }
  }
  // The crest in the north-east side's middle bay, the two video walls.
  {
    const c = flatAt(54, TC, 0), H = 6.2, zc = 26.3
    crest(black, white, red, (u, v, w) => [c[0] - 0.75 - w * H, c[1] - u * H, zc + v * H], true, true)
    for (const s of [1, -1]) {
      const y = s * 66.2, z = 26
      solid(black, [0, y, z], [1, 0, 0], [0, 1, 0], UP, 5.7, 0.4, 3.3)
      const f = y - s * 0.48
      face(win, [[-5.4, f, z - 3], [5.4, f, z - 3], [5.4, f, z + 3], [-5.4, f, z + 3]], [0, -s, 0])
      for (const x of [-4.5, 4.5]) bar(black, [x, y, z + 3.2], [x, y + s * 1.6, CZ], 0.2, 0.2, false)
    }
  }
  // Dugouts, sunk into the front of the south-west stand.
  for (const y of [-9, 9]) {
    solid(white, [-37.3, y, FIELD + 1.15], [1, 0, 0], [0, 1, 0], UP, 1.3, 4.6, 0.14)
    solid(black, [-37.7, y, FIELD + 0.55], [1, 0, 0], [0, 1, 0], UP, 0.8, 4.4, 0.55, 'w')
  }

  // The name on the entablature: crest, ring, letters, bridge mark
  // (e3, December 2024: east corner; c2, May 2025: the same on the west).
  for (const east of [true, false]) {
    // walk along the outer ring from the crest's place, reading direction
    const ring = east ? out : out, dir = 1, start = (() => { const w: XY = east ? [57.5, -87.5] : [-73, -66]; let b = 0; ring.forEach((p, i) => { if (Math.hypot(p[0] - w[0], p[1] - w[1]) < Math.hypot(ring[b][0] - w[0], ring[b][1] - w[1])) b = i }); return b })()
    const place = (u0: number): ((v: number, w: number) => V3) => {
      let i = start, u = u0
      for (;;) { const a = Q(ring, i, 0), b = Q(ring, i + dir, 0), l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (u <= l) { const d = nor(dif(b, a)), n: V3 = [d[1], -d[0], 0]; return (v, w) => { const q = add(add(a, d, u), n, w + 0.21); return [q[0], q[1], v] } } u -= l; i += dir }
    }
    const P: Place = (u, v, w) => place(u)(v, w)
    // rigid pieces stand on their own tangent
    const rigid = (u0: number, k: number, zc: number): Place => { const o = place(u0)(0, 0), d = nor(dif(place(u0 + 0.5)(0, 0), place(u0 - 0.5)(0, 0))), n: V3 = [d[1], -d[0], 0]; return (u, v, w) => { const q = add(add(o, d, u * k), n, w * k); return [q[0], q[1], zc + v * k] } }
    crest(black, white, red, rigid(1.6, 2.9, 23.1), false, true)
    strokes(black, [[[3.5, 21.9], [3.5, 24]]], { width: 0.12, depth: 0.2, place: P, back: true })
    { const c = rigid(5.2, 1, 22.9), o: Pt[] = [], q: Pt[] = []; for (let k = 0; k <= 12; k++) { const a = (2 * Math.PI * k) / 12; o.push([1.05 * Math.cos(a), 1.05 * Math.sin(a)]); q.push([0.12 + 0.68 * Math.cos(a), 0.12 + 0.78 * Math.sin(a)]) } for (let k = 0; k < 12; k++) { plate(red, [o[k], o[k + 1], q[k + 1], q[k]], 0, 0.3, c, true) } }
    const F: Record<string, [number, Pt[][]]> = {
      T: [1, [[[0.42, 0], [0.42, 1]], [[0, 0.95], [0.84, 0.95]]]], u: [0.86, [[[0.05, 0.72], [0.05, 0.2], [0.2, 0.04], [0.45, 0.04], [0.62, 0.2]], [[0.62, 0.72], [0.62, 0]]]],
      p: [0.86, [[[0.05, 0.72], [0.05, -0.28]], [[0.05, 0.62], [0.4, 0.68], [0.62, 0.5], [0.62, 0.2], [0.4, 0.04], [0.05, 0.08]]]], r: [0.6, [[[0.05, 0.72], [0.05, 0]], [[0.05, 0.5], [0.2, 0.67], [0.46, 0.67]]]],
      a: [0.84, [[[0.08, 0.66], [0.48, 0.68], [0.6, 0.52], [0.6, 0]], [[0.6, 0.4], [0.2, 0.38], [0.03, 0.2], [0.2, 0.03], [0.6, 0.1]]]], s: [0.76, [[[0.56, 0.66], [0.15, 0.66], [0.06, 0.5], [0.5, 0.28], [0.5, 0.1], [0.36, 0.03], [0, 0.05]]]],
      S: [0.95, [[[0.7, 0.93], [0.2, 0.95], [0.06, 0.74], [0.2, 0.55], [0.6, 0.45], [0.72, 0.22], [0.55, 0.04], [0.02, 0.06]]]], t: [0.62, [[[0.2, 0.95], [0.2, 0.15], [0.32, 0.03], [0.5, 0.05]], [[0, 0.68], [0.46, 0.68]]]],
      d: [0.88, [[[0.62, 1], [0.62, 0]], [[0.62, 0.62], [0.25, 0.68], [0.05, 0.5], [0.05, 0.2], [0.25, 0.04], [0.62, 0.1]]]], y: [0.84, [[[0.02, 0.72], [0.32, 0.02]], [[0.64, 0.72], [0.28, -0.18], [0.06, -0.24]]]],
      m: [1.22, [[[0.05, 0.72], [0.05, 0]], [[0.05, 0.6], [0.3, 0.68], [0.5, 0.55], [0.5, 0]], [[0.5, 0.6], [0.75, 0.68], [0.96, 0.55], [0.96, 0]]]], ' ': [0.5, []],
    }
    let u = 6.9
    const word = (txt: string, dots: [number, number][] = []) => {
      const x: number[] = []
      for (const ch of txt) { const [w, L] = F[ch]; x.push(u); strokes(black, L.map((l) => l.map(([a, b]): Pt => [u + a * 1.35, 22.35 + b * 1.45])), { width: 0.3, depth: 0.28, place: P }); u += w * 1.35 }
      for (const [k, dy] of dots) for (const e of dy > 0 ? [0.12, 0.6] : [0.27]) strokes(black, [[[x[k] + e * 1.35 - 0.13, 22.35 + dy], [x[k] + e * 1.35 + 0.13, 22.35 + dy]]], { width: 0.27, depth: 0.28, place: P })
    }
    word('Tupras Stadyumu', [[1, 1.4], [5, -0.24]])
    // the First Bosphorus bridge mark: two arcs and hangers
    const x = u + 0.5, arcp = (dy: number, h: number): Pt[] => [0, 1, 2, 3, 4, 5].map((k) => [x + k * 0.95, 21.9 + dy + h * Math.sin((k / 5) * 1.9)])
    strokes(red, [arcp(0.3, 1.7)], { width: 0.2, depth: 0.12, place: (u, v, w) => P(u, v, w + 0.07), back: true })
    strokes(black, [arcp(0, 1)], { width: 0.2, depth: 0.25, place: P, back: true })
    for (let k = 0; k < 6; k++) strokes(black, [[[x + 1.9 + k * 0.5, 21.9], [x + 1.9 + k * 0.5, 23.6 - k * 0.06]]], { width: 0.15, depth: 0.32, place: P, back: true })
  }

  const lit = (p: V3, n: V3) => (p[2] + FIELD > EAVE0 - 1 || Math.hypot(p[0] / 74, p[1] / 100) < 0.95 ? 0.35 : n[2] > 0.8 ? 0.25 : 0.85)
  return toField([
    { part: stone, material: { ...finish('travertine', 0xebdfcd), floodlight: lit } },
    { part: win, material: { ...PALETTE.window, color: 0x4d5c69 } },
    { part: lamp, material: FLOODLIGHT },
    { part: white, material: finish('white-seats', 0xf1efea) },
    { part: black, material: finish('charcoal', 0x4a4f57) },
    { part: amber, material: finish('aisle-amber', 0xd9a04a) },
    { part: red, material: finish('neon-red', 0xc93a3e) },
  ])
}

if (import.meta.main) {
  const write = async (file: string, parts: { part: Part; material: MaterialSpec }[], height: number, maxT: number, maxB: number) => {
    const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    for (const { part, material } of parts) console.log(material.name, part.triangles)
    if (triangles > maxT) throw new Error(`Triangle budget exceeded: ${triangles}`)
    const glb = writeGlb('Tüpraş Stadium', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
      bearing: 322.5, elevation: FIELD, height,
    })
    if (glb.length > maxB) throw new Error(`Size budget exceeded: ${glb.length} bytes`)
    const out = new URL(`../models/${file}`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
  }
  await write('istanbul-vodafone-park.glb', build(), 33 - FIELD, 6500, 250_000)
  await write('istanbul-vodafone-park.detail.glb', buildDetail(), 33 - FIELD, 40_000, 1_460_000)
}
