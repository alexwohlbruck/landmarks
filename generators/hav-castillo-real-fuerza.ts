/**
 * Castillo de la Real Fuerza, Plaza de Armas, La Habana Vieja (1558–1577):
 * the square bastioned fort of grey coral stone in its moat, the red-tiled
 * upper storey on its walls and the round watchtower on the north-west
 * bastion carrying the Giraldilla weathervane. Original procedural
 * geometry, CC0-1.0.
 *   bun generators/hav-castillo-real-fuerza.ts
 *
 * This file also exports the small fort kit the other Havana forts use
 * (hav-castillo-de-la-punta, hav-castillo-del-morro, hav-la-cabana): the
 * battered scarp, the rounded cordon, the thick sloped-top parapet, the
 * terreplein and the Spanish garita (round sentry box with its corbel and
 * dome). Merge this generator first.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 22 so the
 * curtains run along the axes; origin at the anchor on the lowest ground.
 * Anchor -82.349686, 23.141091 = area centroid of OSM relation/161506's
 * outer ring (way/36256755).
 *
 * Plan (OSM, exact as tagged): the outer ring of relation/161506 (four
 * curtains about 33 m long between four arrow bastions, 52 m tip to tip);
 * the U of way/279653424 (building:part) is the upper storey with the tiled
 * roofs, open to the north-north-east. relation/161506's inner ring
 * (way/36736081, 6 x 6 m) is the patio light well; it is not cut out (it
 * would not read at map scale).
 *
 * Heights (no lidar or open aerials cover Cuba):
 *  - OSM height 19 (relation/161506): the top of the Giraldilla. Published:
 *    the tower was added 1630–1634 and the Giraldilla (a copy; the bronze
 *    original, about 1.1 m, is in the museum) stands on it.
 *  - Estimated from the photos below, scaled by the curtain length (OSM)
 *    and people on the terrace: the scarp 6.0 m above the street (the moat
 *    water is about 2 m lower; the moat is the map's water and not
 *    modelled), cordon at 6.0, parapet top 7.5, terrace 6.4; upper storey
 *    walls 4.0 m to the eaves at 10.4, hip roofs to 12.0; tower shaft
 *    diameter 5.2 m to its cornice at 12.3, belfry 4.6 m across with four
 *    round-headed openings to 15.6, dome to 17.6, finial and Giraldilla to
 *    19.1.
 *  - The gate (drawbridge arch) on the south-south-west curtain toward the
 *    Plaza de Armas: 3.2 m wide, from the photos.
 *
 * Ground: Mapterhorn is only z12 here (about 30 m a pixel) and smears the
 * old town's rise into a 7 m slope across the footprint that the real,
 * flat harbour-side site doesn't have. The model is built for the flat
 * site, walls down to y = 0 all round; elevation 0. See the report for the
 * terrain check.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Castillo de la Real Fuerza and La Giraldilla (Jan 2014).jpg,
 *    Gorupdebesanez, CC BY-SA 3.0 (the tower and bastion from the terrace)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_la_Real_Fuerza_and_La_Giraldilla_(Jan_2014).jpg
 *  - 2012-Castillo de la Real Fuerza anagoria.JPG, Anagoria, CC BY 3.0
 *    (bastions, moat, tower from the north-west)
 *    https://commons.wikimedia.org/wiki/File:2012-Castillo_de_la_Real_Fuerza_anagoria.JPG
 *  - Castillo de la Real Fuerza rear view.jpg, Jan Pešula, CC0 (curtain,
 *    tiled upper storey and tower from the east)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_la_Real_Fuerza_rear_view.jpg
 *  - Castillo de la Real Fuerza - Havana, Cuba.jpg, Kate Perez, CC BY-SA 4.0
 *    (night: floodlit walls)
 *    https://commons.wikimedia.org/wiki/File:Castillo_de_la_Real_Fuerza_-_Havana,_Cuba.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the bastion terraces are drawn as one level; the upper storey's
 * courtyard faces and the north curtain's terrace have no close photo.
 * The tower stands at the gorge of the north-north-west bastion (where it
 * meets the curtains, as JOAQUIND's and Gorupdebesanez's photos show it
 * behind the bastion), not on its salient. Pešula's photo shows a long
 * tiled range parallel to the curtain under the tower; it fits OSM's U
 * seen across its open courtyard from the north, but no photo settles the
 * U's orientation. The belfry's corner pilasters and the four small
 * pinnacles on its cornice are left out (too small at map scale).
 * Photo (also EVIDENCE): Parte lateral del Castillo de la Real Fuerza.jpg,
 * JOAQUIND, CC BY-SA 4.0
 * https://commons.wikimedia.org/wiki/File:Parte_lateral_del_Castillo_de_la_Real_Fuerza.jpg
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, capPoly, ccw, offset, save, toFrame, type XY } from './atl-flatiron-building'
import { archShape, hipRoof, onWall, rectShape, revolve } from './atl-tech-tower'

// ─────────────────────────────── the fort kit ───────────────────────────────

/** The fort's coral stone, pulled to the palette's lightness; one per fort. */
export const coralStone = (name: string, color: number, flood = 0.85) => ({
  ...finish(name, color),
  floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : flood),
})
export const OPENING = finish('fort-opening', 0x4a4f57)

/** A battered scarp: `ring` (counter-clockwise) is its top edge at z1; the foot spreads by `batter` per metre. */
export function scarp(p: Part, ring: XY[], z0: number, z1: number, batter = 0.08) {
  p.loft([at(offset(ring, batter * (z1 - z0)), z0), at(ring, z1)])
}

/** The rounded cordon (cordón) round a scarp's top: a half-round moulding of radius r centred at z. */
export function cordon(p: Part, ring: XY[], z: number, r = 0.3) {
  p.loft([
    at(ring, z - r),
    at(offset(ring, r * 0.7), z - r * 0.7),
    at(offset(ring, r), z),
    at(offset(ring, r * 0.7), z + r * 0.7),
    at(ring, z + r),
  ])
}

/**
 * A thick parapet with a sloped top, standing on the ring's edge: outer face
 * from z0 to zTop, top sloping down inward over `w` metres by `drop`, inner
 * face down to the terreplein at zIn. Caps the terreplein in `top` unless
 * it is null. Returns the inner ring.
 */
export function parapet(p: Part, top: Part | null, ring: XY[], z0: number, zTop: number, w: number, drop: number, zIn: number) {
  const inner = offset(ring, -w)
  const lip = offset(ring, -0.35)
  p.loft([at(ring, z0), at(ring, zTop - 0.2), at(lip, zTop), at(inner, zTop - drop)])
  p.loft([at(inner, zTop - drop), at(inner, zIn)])
  if (top) capPoly(top, inner, zIn, true)
  return inner
}

/** Points of a convex shape [s, z] on a battered wall a→b (outside to the right), whose top edge is at z1. */
export function onScarp(p: Part, a: XY, b: XY, pts: [number, number][], z1: number, batter: number, out = 0.06) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], nn: XY = [t[1], -t[0]]
  const ar = pts.reduce((acc, p0, i) => { const p1 = pts[(i + 1) % pts.length]; return acc + p0[0] * p1[1] - p1[0] * p0[1] }, 0)
  const q = (ar < 0 ? [...pts].reverse() : pts).map(([s, z]): V3 => {
    const o = out + batter * (z1 - z)
    return [a[0] + t[0] * s + nn[0] * o, a[1] + t[1] * s + nn[1] * o, z]
  })
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}

/** A flat shape [s, z] on a round drum of radius r about c, centred on the outward direction `ang`. */
export function onDrum(p: Part, c: XY, r: number, ang: number, pts: [number, number][], out = 0.05) {
  const u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
  const a: XY = [c[0] + u[0] * (r + out), c[1] + u[1] * (r + out)]
  // onWall wants a→b with the outside to its right; the shape's s is centred on 0.
  const a0: XY = [a[0] - t[0] * 5, a[1] - t[1] * 5], b0: XY = [a[0] + t[0] * 5, a[1] + t[1] * 5]
  onWall(p, a0, b0, pts.map(([s, z]) => [s + 5, z] as [number, number]), 0)
}

/**
 * A Spanish garita: a round sentry box on a bastion's salient, standing on
 * a corbel that steps out of the wall, with a cornice and a half-round
 * dome. `c` is its axis, z0 the foot of the corbel, z1 the floor (the
 * parapet's top), h the drum's height. The dome goes in `dome`, the small
 * slit openings (facing `ang` ± 60°) in `dark`.
 */
export function garita(body: Part, dome: Part, dark: Part | null, c: XY, r: number, z0: number, z1: number, h: number, ang: number) {
  const zc = z1 + h
  revolve(body, c, [[r * 0.35, z0], [r * 0.75, z0 + (z1 - z0) * 0.55], [r, z1], [r, zc], [r + 0.22, zc + 0.12], [r + 0.22, zc + 0.35], [r * 0.92, zc + 0.4]], 12, 0, true, true)
  revolve(dome, c, [[r * 0.92, zc + 0.4], [r * 0.85, zc + 0.4 + r * 0.45], [r * 0.6, zc + 0.4 + r * 0.78], [r * 0.3, zc + 0.4 + r * 0.92], [0.14, zc + 0.4 + r * 0.98], [0.14, zc + 0.6 + r], [0, zc + 0.75 + r]], 12, 0, false, true)
  if (dark) for (const da of [-1, 0, 1]) onDrum(dark, c, r, ang + da * 1.05, archShape(0, 0.34, z1 + h * 0.3, z1 + h * 0.62, 4), 0.04)
}

/** A flat cap over a counter-clockwise ring with one counter-clockwise hole cut out (bridged at the nearest vertices). */
export function capWithHole(p: Part, outer: XY[], hole: XY[], z: number) {
  let bi = 0, bj = 0, bd = Infinity
  outer.forEach((a, i) => hole.forEach((b, j) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < bd) { bd = d; bi = i; bj = j } }))
  const o = [...outer.slice(bi), ...outer.slice(0, bi), outer[bi]]
  const hr = [...hole].reverse(), k = hr.indexOf(hole[bj])
  const h = [...hr.slice(k), ...hr.slice(0, k), hr[k]]
  capPoly(p, [...o, ...h], z, true)
}

/** Walls round a hole (a courtyard), facing into it, from z0 to z1; `ring` counter-clockwise. */
export function courtWalls(p: Part, ring: XY[], z0: number, z1: number) {
  const r = [...ring].reverse()
  p.loft([at(r, z0), at(r, z1)])
}

/**
 * A hip roof over any rectangle-like quad q (four corners in order), eaves at
 * z0, ridge at z1 along the longer pair of sides, overhanging by `over`.
 */
export function hipQuad(p: Part, q: XY[], z0: number, z1: number, over = 0.4) {
  const c: XY = [(q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4]
  const L1 = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), L2 = Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1])
  const L3 = Math.hypot(q[3][0] - q[2][0], q[3][1] - q[2][1]), L4 = Math.hypot(q[0][0] - q[3][0], q[0][1] - q[3][1])
  const ang = Math.atan2(q[1][1] - q[0][1], q[1][0] - q[0][0]), ca = Math.cos(ang), sa = Math.sin(ang)
  const hx = (L1 + L3) / 4, hy = (L2 + L4) / 4
  const tmp = new Part()
  hipRoof(tmp, -hx, hx, -hy, hy, z0, z1, over)
  // turn the roof into place (and keep its winding: a rotation)
  for (let i = 0; i < tmp.pos.length; i += 9) {
    const v = [0, 3, 6].map((k): V3 => {
      const x = tmp.pos[i + k], y = -tmp.pos[i + k + 2], z = tmp.pos[i + k + 1]
      return [c[0] + x * ca - y * sa, c[1] + x * sa + y * ca, z]
    })
    p.tri(v[0], v[1], v[2])
  }
}

/** Sutherland–Hodgman: keep the part of a ring where f(p) >= 0 (f linear). */
export function clip(ring: XY[], f: (p: XY) => number): XY[] {
  const out: XY[] = []
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if ((fa >= 0) !== (fb >= 0)) {
      const t = fa / (fa - fb)
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
    }
  }
  return ccw(out)
}

// ───────────────────────────── Real Fuerza ─────────────────────────────

if (import.meta.main) {
  const ANCHOR = { lng: -82.349686, lat: 23.141091 }, BEARING = 22
  const OUTER = toFrame([[-82.3498249, 23.1413964], [-82.34985, 23.1412425], [-82.3498065, 23.1412247], [-82.3498767, 23.1410707], [-82.3499266, 23.1410918], [-82.3500217, 23.1409637], [-82.3498549, 23.1409497], [-82.3498388, 23.1409906], [-82.3496554, 23.1409217], [-82.349674, 23.1408718], [-82.3495427, 23.1407885], [-82.3495131, 23.1409333], [-82.3495659, 23.1409606], [-82.3495334, 23.1410458], [-82.3495061, 23.1411172], [-82.3494494, 23.1410995], [-82.349354, 23.1412228], [-82.3495208, 23.1412438], [-82.3495386, 23.1411939], [-82.3496292, 23.1412294], [-82.3497164, 23.1412636], [-82.3496955, 23.1413055]], ANCHOR, BEARING)

  const STONE = coralStone('fuerza-stone', 0xd6d0c2)
  const fort = new Part(), wall = new Part(), roof = new Part(), win = new Part(), dark = new Part(), metal = new Part()

  const CORD = 6.0, PTOP = 7.5, TERR = 6.4, BAT = 0.07
  // ── the scarp, cordon and the thick sloped parapet; the terrace inside ──
  scarp(fort, OUTER, 0, CORD - 0.25, BAT)
  cordon(fort, OUTER, CORD, 0.25)
  parapet(fort, fort, OUTER, CORD + 0.25, PTOP, 2.4, 0.8, TERR)

  // ── the gate: the drawbridge arch on the south-south-west curtain ──
  {
    const n = OUTER.length
    for (let i = 0; i < n; i++) {
      const a = OUTER[i], b = OUTER[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L > 18 && Math.abs(b[1] - a[1]) < 1 && a[1] < -10) {
        onScarp(fort, a, b, archShape(L / 2, 4.4, 0, 3.4, 10), CORD - 0.25, BAT, 0.06)
        onScarp(dark, a, b, archShape(L / 2, 3.2, 0, 3.4, 10), CORD - 0.25, BAT, 0.12)
      }
    }
  }

  // ── the upper storey: the U of way/279653424 as three hipped ranges ──
  const EAVE = 10.4, RIDGE = 12.0
  const ranges: [number, number, number, number][] = [
    [-16.0, -9.0, -14.7, 6.8], // west range
    [-16.0, 14.6, -14.7, -10.4], // south range (over the gate)
    [6.4, 14.4, -14.7, 6.9], // east range
  ]
  for (const [x0, x1, y0, y1] of ranges) {
    box(wall, x0, x1, y0, y1, TERR - 0.2, EAVE, null, 0)
    hipRoof(roof, x0, x1, y0, y1, EAVE, RIDGE, 0.45)
  }
  // windows: a tall shuttered window every 4 m on the outer faces, and on the courtyard faces
  const winRow = (a: XY, b: XY) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round((L - 3) / 4))
    for (let j = 0; j < k; j++) {
      const s = 1.5 + ((L - 3) * (j + 0.5)) / k
      onWall(win, a, b, rectShape(s - 0.65, s + 0.65, 7.3, 9.4), 0.05)
    }
  }
  winRow([-16.0, 6.8], [-16.0, -14.7]) // west face (outside to the west)
  winRow([-16.0, -14.7], [14.6, -14.7]) // south face
  winRow([14.4, -14.7], [14.4, 6.9]) // east face
  winRow([-9.0, -10.4], [-9.0, 6.8]) // courtyard, west range
  winRow([6.4, 6.9], [6.4, -10.4]) // courtyard, east range
  winRow([6.4, -10.4], [-9.0, -10.4]) // courtyard, south range
  winRow([-16.0, 6.8], [-9.0, 6.8]) // west range's north end
  winRow([6.4, 6.9], [14.4, 6.9]) // east range's north end

  // ── the watchtower on the north-west bastion, with the Giraldilla ──
  const TC: XY = [-15.4, 12.8]
  revolve(fort, TC, [[2.6, TERR - 0.2], [2.6, 11.8], [2.95, 11.95], [2.95, 12.3], [2.3, 12.35], [2.3, 15.6], [2.6, 15.7], [2.6, 16.0], [2.15, 16.05]], 14, 0, true, true)
  revolve(fort, TC, [[2.15, 16.05], [2.0, 16.6], [1.6, 17.15], [0.95, 17.5], [0.3, 17.62], [0.3, 17.95], [0, 18.0]], 14, 0, false, true)
  for (let k = 0; k < 4; k++) {
    const ang = Math.PI / 4 + (k * Math.PI) / 2
    onDrum(dark, TC, 2.3, ang, archShape(0, 1.5, 12.9, 14.6, 8), 0.05)
  }
  // a door from the terrace and two loops in the shaft
  onDrum(dark, TC, 2.6, -Math.PI / 4, archShape(0, 1.1, TERR, TERR + 1.8, 6), 0.05)
  for (const ang of [Math.PI * 0.55, Math.PI * 0.95]) onDrum(dark, TC, 2.6, ang, rectShape(-0.25, 0.25, 9.2, 10.2), 0.05)
  // the Giraldilla: a rod, the figure and her cross-staff
  box(metal, TC[0] - 0.07, TC[0] + 0.07, TC[1] - 0.07, TC[1] + 0.07, 17.95, 18.3, null, 0)
  box(metal, TC[0] - 0.2, TC[0] + 0.2, TC[1] - 0.14, TC[1] + 0.14, 18.3, 19.0, metal, 0.06)
  box(metal, TC[0] - 0.09, TC[0] + 0.09, TC[1] - 0.09, TC[1] + 0.09, 19.0, 19.1, metal, 0.03)
  box(metal, TC[0] - 0.55, TC[0] + 0.55, TC[1] - 0.04, TC[1] + 0.04, 18.75, 18.85, metal, 0.02)

  const WALL = { ...PALETTE.stone, floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.1 : 0.45) }
  await save('hav-castillo-real-fuerza', 'Castillo de la Real Fuerza', [
    { part: fort, material: STONE },
    { part: wall, material: WALL },
    { part: roof, material: PALETTE.terracotta },
    { part: win, material: PALETTE.window },
    { part: dark, material: OPENING },
    { part: metal, material: PALETTE.metal },
  ], { height: 19.1, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING }, 5000)
}
