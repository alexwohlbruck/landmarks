/**
 * Rumeli Hisarı (Rumelian Fortress), Istanbul: procedural, CC0-1.0.
 *   bun generators/istanbul-rumeli-hisari.ts
 *
 * Mehmed II's fortress of 1452 on the European shore at the narrows,
 * climbing the hill from the water: the three great towers (Sarıca Paşa to
 * the north and Zağanos Paşa to the south, both round, up the hill; Halil
 * Paşa's twelve-sided tower at the waterfront), each with a narrower upper
 * drum; the crenellated curtain walls following the slope; the half-round
 * watchtowers on the walls; the low barbican (Hisarpeçe) on the shore road
 * north of Halil Paşa's tower. The towers have no roofs, only crenellated
 * tops: the original lead cones are lost.
 *
 * Uses the kit exported by istanbul-maidens-tower.ts.
 *
 * Frame: x east, y north, z up, metres, bearing 0. Origin at the centroid of
 * the fortress outline (relation/7318154), z = 0 on the lowest ground under
 * the walls: the shore road.
 *
 * Sources
 * - OSM (ODbL): relation/7318154 (building=castle, wikidata Q90801): the
 *   courtyard edge of the walls (member way/866220487) and their outer edge
 *   with the tower circles (way/866220486; OSM has the inner/outer roles
 *   swapped). Coastline way/131406027 east of the shore wall.
 * - Ground: Mapterhorn, the map's own terrain, at z12, its finest zoom here
 *   (`bun tools/terrain.ts grid 29.05612 41.084763 150 15 --zoom 12`).
 * - Published: en.wikipedia "Rumelihisarı": Sarıca Paşa tower 23.30 m across,
 *   28 m high; Halil Paşa tower dodecagonal, 23.30 m across, 22 m high;
 *   Zağanos Paşa tower 26.70 m across, 21 m high; walls 250 m north-south.
 * - Photos (EVIDENCE):
 *   Hamdigumus, "Rumeli Hisarı - Otağtepeden Görünüşü.jpg", CC0,
 *     https://commons.wikimedia.org/wiki/File:Rumeli_Hisar%C4%B1_-_Ota%C4%9Ftepeden_G%C3%B6r%C3%BCn%C3%BC%C5%9F%C3%BC.jpg
 *     (the whole fortress from Otağtepe across the water, north-east).
 *   Giorgio Galeotti, "Rumeli Hisarı - Istanbul, Turkey - October 11, 2025.jpg", CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Rumeli_Hisar%C4%B1_-_Istanbul,_Turkey_-_October_11,_2025.jpg
 *   mike, "Rumeli Hisarı Fortress in 2025.jpg", CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Rumeli_Hisar%C4%B1_Fortress_in_2025.jpg
 *     (from the water, east: the main ruler).
 *   Dosseman, "Rumeli Hisarı Barbican in 2006 3781.jpg", CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Rumeli_Hisar%C4%B1_Barbican_in_2006_3781.jpg
 *     (inside the barbican: its walls, turret and the brick-arched gate).
 *
 * Numbers
 * - Plan: OSM, measured; tower diameters published. Watchtowers 11 m across.
 * - Ground: GROUND below. It agrees with the photos: the north-east wall
 *   runs level, the west wall dips between the two upper towers, and the
 *   shore wall top comes out 14.5 m over the road, as "mike" shows.
 * - Halil Paşa: 30 m from the road to the main parapet and 37 m to the drum
 *   (photo, by its 23.3 m width; the published 22 m is from the courtyard).
 *   Sarıca 23 + 5 m (28 published), Zağanos 16 + 5 m (21 published), from the
 *   ground at their centres.
 * - Curtain walls 9.5 m over their ground, 4 m thick; watchtowers 2.5 m more.
 * - Barbican: turret 33 m north of the tower's axis, 5.4 m across and 11.6 m
 *   high, walls 6.5 m: scaled from "mike". Not in OSM.
 * - Every wall runs down to z = 0, so the uphill ones sink into the hill.
 *
 * Doubts
 * - The terrain is a 30 m surface model, smoothed: single walls may stand a
 *   few metres off. The west side is seen in no photo used.
 * - The barbican's inland wall is placed by eye. The mosque is its own OSM
 *   building (way/866220488); the open-air theatre is ground, not modelled.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { type P2, TAU, lathe, obox, panel, ringMerlons, wall } from './istanbul-maidens-tower'

/** Terrain, metres above sea level: rows from north (y = 150) to south, columns from x = -75, 15 m apart. */
const GROUND = [
  [49.9, 50.8, 50.4, 48.1, 43.0, 35.4, 26.4, 17.7, 10.5, 4.4, 0.9],
  [47.9, 49.6, 50.1, 48.9, 44.4, 36.9, 27.9, 19.0, 11.2, 4.6, 0.9],
  [46.0, 48.0, 49.3, 48.7, 44.8, 37.7, 29.2, 20.4, 12.2, 5.1, 0.9],
  [44.2, 45.9, 47.1, 46.7, 43.4, 37.5, 29.8, 21.1, 12.7, 5.2, 0.9],
  [41.6, 43.1, 44.1, 43.7, 40.9, 36.0, 29.2, 20.9, 12.6, 5.2, 0.9],
  [38.7, 39.8, 40.8, 40.1, 37.7, 33.5, 27.5, 20.0, 12.3, 5.1, 0.9],
  [35.8, 36.6, 37.2, 36.6, 34.5, 30.6, 25.1, 18.5, 11.6, 5.0, 0.9],
  [33.7, 34.1, 34.3, 33.4, 31.2, 27.3, 22.6, 16.9, 10.9, 4.7, 0.9],
  [33.0, 32.7, 32.4, 31.1, 28.3, 24.6, 20.4, 15.8, 10.6, 4.5, 0.9],
  [33.8, 32.6, 31.6, 29.8, 26.7, 22.8, 19.2, 15.4, 10.5, 4.5, 0.9],
  [36.7, 34.6, 32.6, 30.0, 26.4, 22.6, 19.0, 15.4, 10.5, 4.8, 0.9],
  [41.7, 38.8, 35.8, 32.4, 28.1, 23.6, 19.7, 15.8, 10.6, 4.9, 0.9],
  [47.8, 44.2, 40.7, 36.2, 30.9, 25.7, 20.7, 16.1, 11.0, 5.0, 0.9],
  [53.0, 49.4, 45.5, 40.3, 34.2, 27.8, 21.9, 16.6, 11.1, 5.0, 0.9],
  [56.7, 53.5, 49.6, 44.0, 37.0, 29.6, 22.8, 16.9, 10.8, 4.9, 0.9],
  [59.2, 56.5, 52.8, 47.0, 39.6, 31.5, 23.9, 17.1, 10.8, 4.5, 0.9],
  [60.1, 58.0, 54.8, 48.9, 41.3, 33.1, 24.8, 17.2, 10.4, 4.4, 0.9],
  [59.5, 58.0, 55.3, 49.4, 41.8, 33.7, 25.3, 17.4, 10.0, 3.9, 0.8],
  [56.6, 55.5, 53.4, 48.3, 41.2, 33.1, 25.1, 16.9, 9.4, 3.8, 0.8],
]
const ROAD = 4.4 // the lowest ground under the walls, at Halil Paşa's foot
/** Ground above z = 0 at a point, bilinear. */
const g = ([x, y]: P2) => {
  const c = Math.min(9.999, Math.max(0, (x + 75) / 15)), r = Math.min(17.999, Math.max(0, (150 - y) / 15))
  const i = Math.floor(c), j = Math.floor(r), u = c - i, v = r - j
  const top = GROUND[j][i] * (1 - u) + GROUND[j][i + 1] * u, low = GROUND[j + 1][i] * (1 - u) + GROUND[j + 1][i + 1] * u
  return Math.max(0, top * (1 - v) + low * v - ROAD)
}

type Great = { c: P2; r: number; top: number; dr: number; dh: number; n: number }
const SARICA: P2 = [-30.5, 129], HALIL: P2 = [51.5, 11], ZAGANOS: P2 = [-51.5, -94.5]
const great: Great[] = [
  { c: SARICA, r: 11.65, top: g(SARICA) + 23, dr: 9.0, dh: 5, n: 24 },
  { c: HALIL, r: 11.65, top: 30, dr: 7.8, dh: 7, n: 12 },
  { c: ZAGANOS, r: 13.35, top: g(ZAGANOS) + 16, dr: 10.7, dh: 5, n: 24 },
]
// Watchtowers: OSM's half-round bumps on the outer edge.
const small: P2[] = [
  [-28, 83], [-32.5, 49], [-34, 17.5], [-36, -8.5], [-34, -47], // west
  [17, 108.5], [33, 28.5], // north-east
  [48, -29], [47.5, -64], [48.5, -97.5], // shore
]
const SR = 5.5
const WH = 9.5, TH = 4
// Centre lines of the curtain walls, tower to tower; the outside is on the left.
const curtains: P2[][] = [
  [ZAGANOS, [-49.5, -81], [-33.5, -48], [-31.5, -37], [-35, -18], [-36, -8], [-36, 2], [-34.5, 23], [-32, 40], [-28.5, 72], [-27.5, 89], [-33, 117], SARICA],
  [SARICA, [-20, 123], [-5, 123.4], [-0.5, 122], [9.5, 108], [17, 108.5], [21.5, 95], [15.5, 48], [26, 30.3], [45, 16.5], HALIL],
  [HALIL, [45, 2], [43, -10], [47.5, -28], [46.5, -64], [46, -99]],
  [[46, -99], [26, -95.5], [6, -93], [-9.5, -86.5], [-20, -84.8], [-28.5, -85.2], [-38, -93], ZAGANOS],
]
const PIER: P2 = [15.5, 48] // the taller block where the level wall turns downhill
const TURRET: P2 = [57, 44]
const barbican: P2[] = [[33, 33], TURRET, [59, 20]]

export function build(detail: boolean) {
  const stone = new Part(), walk = new Part(), crest = new Part(), brick = new Part(), dark = new Part(), flag = new Part()
  const inTower = (p: P2, k = 0) => great.some((t) => Math.hypot(p[0] - t.c[0], p[1] - t.c[1]) < t.r + k) || small.some((c) => Math.hypot(p[0] - c[0], p[1] - c[1]) < SR + k)

  // A wall along a centre line, its top following `top`, with merlons on its
  // left edge that step down the slope, each level.
  const curtain = (line: P2[], th: number, top: (p: P2) => number) => {
    for (let i = 0; i + 1 < line.length; i++) {
      const [p, q] = [line[i], line[i + 1]], L = Math.hypot(q[0] - p[0], q[1] - p[1])
      const n = Math.max(1, Math.round(L / (detail ? 9 : 15)))
      const at = (t: number): P2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
      const u: P2 = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], l: P2 = [-u[1], u[0]]
      const zAt = (d: number) => {
        const k = Math.min(n - 1, Math.max(0, Math.floor((d / L) * n))), za = top(at(k / n)), zb = top(at((k + 1) / n))
        return za + (zb - za) * ((d / L) * n - k)
      }
      for (let k = 0; k < n; k++) wall(stone, walk, at(k / n), at((k + 1) / n), th, top(at(k / n)), top(at((k + 1) / n)), k === 0 || k === n - 1 ? 0.6 : 0)
      const out = th / 2 - 0.45
      const edge = (d: number): P2 => [p[0] + u[0] * d + l[0] * out, p[1] + u[1] * d + l[1] * out]
      if (detail) {
        // A parapet in level steps of two merlons.
        const m = Math.max(1, Math.round(L / 4.8)), s = L / m
        for (let k = 0; k < m; k++) {
          const d = (k + 0.5) * s, c = edge(d)
          if (inTower(c, -0.5)) continue
          const lo = Math.min(zAt(k * s), zAt((k + 1) * s)), hi = Math.max(zAt(k * s), zAt((k + 1) * s))
          obox(stone, walk, c[0], c[1], u, s / 2, 0.45, lo - 0.3, hi + 0.7)
          for (const e of [-s / 4, s / 4]) obox(crest, brick, c[0] + u[0] * e, c[1] + u[1] * e, u, 0.75, 0.45, hi + 0.7, hi + 1.8)
        }
      } else {
        const m = Math.max(1, Math.round(L / 4.8)), s = L / m
        for (let k = 0; k < m; k++) {
          const d = (k + 0.5) * s, c = edge(d)
          if (inTower(c, 0)) continue
          const lo = Math.min(zAt(d - 1.1), zAt(d + 1.1)), hi = Math.max(zAt(d - 1.1), zAt(d + 1.1))
          obox(crest, brick, c[0], c[1], u, 1.1, 0.45, lo - 0.2, hi + 1.5)
        }
      }
    }
  }
  const crown = (c: P2, r: number, z: number) => {
    const n = Math.round((TAU * r) / (detail ? 2.5 : 4.2))
    ringMerlons(crest, brick, c[0], c[1], r - 0.45, z, n, { w: detail ? 1.55 : 2.1, h: detail ? 1.5 : 1.6, th: 0.9 })
  }
  const slit = (c: P2, r: number, a: number, z: number, w = 0.8, h = 1.6) => {
    const nn: V3 = [Math.cos(a), Math.sin(a), 0]
    panel(dark, [c[0] + nn[0] * r, c[1] + nn[1] * r, z], nn, w, h, true, detail ? 6 : 3, 0.08)
  }

  for (const line of curtains) curtain(line, TH, (p) => g(p) + WH)

  // Great towers: battered body, crenellated parapet, narrower drum.
  for (const t of great) {
    const [x, y] = t.c, poly = t.n === 12, ph = poly ? TAU / 24 : 0
    const R = poly ? t.r / Math.cos(Math.PI / 12) : t.r, sides = poly || !detail ? t.n : 36, zd = t.top + t.dh
    lathe(stone, x, y, [[R + 0.6, 0], [R, t.top]], sides, { phase: ph, facet: poly })
    lathe(walk, x, y, [[R, t.top], [t.dr, t.top]], sides, { phase: ph })
    lathe(stone, x, y, [[t.dr, t.top - 0.1], [t.dr, zd]], detail ? 30 : 18)
    lathe(walk, x, y, [[t.dr, zd], [0, zd]], detail ? 30 : 18)
    crown(t.c, t.r, t.top)
    crown(t.c, t.dr, zd)
    // Openings: on facet centres, so they lie flat on the wall.
    const step = TAU / sides, first = poly ? 0 : step / 2
    const rows = poly ? [6, 13] : [5, 9, 13]
    for (const [k, dz] of rows.entries()) for (let i = 0; i < 6; i++) {
      const a = first + Math.round((sides / 6) * i + (k % 2 ? sides / 12 : 0)) * step
      const z = t.top - dz, foot: P2 = [x + Math.cos(a) * (t.r + 1), y + Math.sin(a) * (t.r + 1)]
      if (z < g(foot) + 3) continue
      const rz = (poly ? t.r : t.r * Math.cos(Math.PI / sides)) + 0.6 * (1 - z / t.top)
      slit(t.c, rz, a, z, detail ? 0.8 : 1.0, detail ? 1.5 : 1.9)
    }
    const dn = detail ? 30 : 18
    for (let i = 0; i < 6; i++) slit(t.c, t.dr * Math.cos(Math.PI / dn), (Math.round((dn / 6) * i) + 0.5) * (TAU / dn), zd - 3.4, 0.8, 1.4)
  }

  // Watchtowers: a little above the wall, crenellated.
  const watch = (c: P2, r: number, z: number, out: number) => {
    const n = detail ? 20 : 12
    lathe(stone, c[0], c[1], [[r + 0.3, 0], [r, z]], n)
    lathe(walk, c[0], c[1], [[r, z], [0, z]], n)
    crown(c, r, z)
    if (detail) for (const k of [-3, 0, 3]) {
      const a = (Math.round((out / TAU) * n) + k + 0.5) * (TAU / n)
      slit(c, r * Math.cos(Math.PI / n) + 0.06, a, z - 3.4, 0.7, 1.3)
    }
  }
  for (const c of small) watch(c, SR, g(c) + WH + 2.5, c[0] < 0 ? Math.PI : 0)
  const pz = g(PIER) + WH + 3
  obox(stone, walk, PIER[0], PIER[1], [1, 0], 2.7, 2.7, 0, pz)
  for (const [dx, dy] of [[-2.1, -2.1], [2.1, -2.1], [2.1, 2.1], [-2.1, 2.1]]) obox(crest, brick, PIER[0] + dx, PIER[1] + dy, [1, 0], 0.6, 0.6, pz - 0.1, pz + 1.5)

  // The barbican on the shore road, and the brick-arched gate behind it.
  curtain(barbican, 2.2, (p) => Math.max(6.5, g(p) + 4.5))
  watch(TURRET, 2.9, 11.6, 0)
  {
    const p = curtains[1][8], q = curtains[1][9], L = Math.hypot(q[0] - p[0], q[1] - p[1])
    const u: P2 = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n: V3 = [-u[1], u[0], 0], d = 14.5
    const o: P2 = [p[0] + u[0] * d + n[0] * TH / 2, p[1] + u[1] * d + n[1] * TH / 2]
    const at: V3 = [o[0], o[1], g(o)]
    panel(brick, at, n, 3.8, 5.0, true, 8, 0.05)
    panel(dark, at, n, 2.6, 4.3, true, 8, 0.1)
  }

  // The flag on Halil Paşa's drum.
  if (detail) {
    const z = 37, [x, y] = HALIL
    obox(walk, walk, x, y, [1, 0], 0.22, 0.22, z, z + 8)
    obox(flag, flag, x, y + 1.6, [0, 1], 1.5, 0.05, z + 6, z + 8)
  }

  const lit = (_: V3, n: V3): number => (n[2] > 0.85 ? 0.25 : 0.9)
  return [
    { part: stone, material: { ...finish('hisar-stone', 0xd3cbbb), floodlight: lit } },
    { part: crest, material: { ...finish('hisar-crest', 0xdcd5c6), floodlight: lit } },
    { part: walk, material: finish('hisar-walk', 0xaea596) },
    { part: brick, material: finish('hisar-brick', 0xc79f88) },
    { part: dark, material: finish('hisar-opening', 0x5d6266) },
    ...(detail ? [{ part: flag, material: finish('hisar-flag', 0xcf5a55) }] : []),
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Rumeli Hisarı', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 0, osm: 'relation/7318154', height: Math.max(...great.map((t) => t.top + t.dh)) + 1.5,
    })
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1.5e6 : 256000)) throw new Error(`Over budget: ${triangles} triangles, ${glb.length} bytes`)
    const out = new URL(`../models/istanbul-rumeli-hisari${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${(glb.length / 1024).toFixed(1)} KiB`)
  }
}
