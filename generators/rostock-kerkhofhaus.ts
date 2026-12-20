/**
 * Kerkhofhaus (Kerkhoffhaus), Hinter dem Rathaus / Große Wasserstraße,
 * Rostock: original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-kerkhofhaus.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kerkhofhaus.glb, the low model;
 * - models/rostock-kerkhofhaus.detail.glb, drawn from zoom 17: the gable's
 *   lancet niches split in two with their middle strips, each window light
 *   on its own, the glazed beads up the strips, the saw-tooth copings of
 *   the steps, the rosettes of the frieze, the monogram tablet over the
 *   portal, the portal's moulded rings and the door's leaves.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor lng
 * 12.141982, lat 54.088297, the middle of the house: the stepped gable
 * faces west onto Hinter dem Rathaus and stands askew (its wall runs at
 * 164 degrees), the long south wall runs east along Große Wasserstraße.
 *
 * One building, the late Gothic merchant's house of about 1470: brick,
 * three storeys under a steep roof with its ridge east-west, the street
 * gable rising in four steps to a tall middle pier.
 *
 * Identity, in order: the tall stepped brick gable, its steps rising on
 * strips that frame round-headed lancet niches with small paired windows;
 * the light glazed frieze of rosettes at the foot of the gable; the three
 * pairs of round-arched windows under brick hood arches on the upper floor,
 * with glazed rosette roundels between them; the deep round-arched portal
 * with its moulded rings between two large green-framed windows; the dark
 * tiled roof behind and the plain plastered side wall on Große
 * Wasserstraße.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): the house is the south-west
 *    corner of outline way/34479687 (addr:housename Kerkhoffhaus, "Hinter
 *    dem Rathaus 4/5", building=public, wikidata Q1739257), which also
 *    draws No. 4 north of it and the later block behind; its corners here
 *    are (-4.0, -5.3), (-7.0, 5.3) on the gable and (7.2, -5.8) at the
 *    east end of the south wall. Info board node/5589820687 stands at the
 *    gable.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Ground falls from the
 *    gable (Hinter dem Rathaus) to the south-east corner by 0.6 m in the
 *    DGM and by 1.1-1.3 m in the Mapterhorn terrain the map draws; z = 0 is
 *    that corner and the gable's foot is at GW = 1.15, to stand on the
 *    drawn street. Gable top about
 *    16 m over its foot (blurred by the 1 m cells); roof ridge east-west on
 *    the gable's middle line at about 15.5 m, the south slope reaching the
 *    eave at about 8 m; the house ends where the flat roof of the later
 *    building behind it begins, 12.5 m east of the gable's south corner.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the dark brown tile roof
 *    and its extent.
 *  - Photos (frontal and oblique, all west front unless said):
 *    Bundesstefan, "Kerkhofhaus Rostock.jpg", public domain,
 *      https://commons.wikimedia.org/wiki/File:Kerkhofhaus_Rostock.jpg
 *      (frontal, used to measure the gable: 11 m wide over 655 px);
 *    Stullkowski, "Kerkhof.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Kerkhof.jpg;
 *    Oriol Sastre, "Kerkhoffhaus Hinter dem Rathaus Rostock 20190808
 *      02.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Kerkhoffhaus_Hinter_dem_Rathaus_Rostock_20190808_02.jpg;
 *    Bahnfrend, "Kerkhoffhaus, 2019 (01).jpg" and "(02).jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Kerkhoffhaus,_2019_(01).jpg,
 *      https://commons.wikimedia.org/wiki/File:Kerkhoffhaus,_2019_(02).jpg
 *      ((02) from the south-west shows the plastered south wall and the
 *      dark tiled roof);
 *    Schiwago, "Kerkhoffhaus.jpg", CC BY 2.5,
 *      https://commons.wikimedia.org/wiki/File:Kerkhoffhaus.jpg;
 *    Nicola, "Rostock Kerkhoffhaus 2006.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Kerkhoffhaus_2006.jpg;
 *    Schiwago, "Hinter dem rathaus rostock.jpg", CC BY 2.5,
 *      https://commons.wikimedia.org/wiki/File:Hinter_dem_rathaus_rostock.jpg
 *      (the gable side-on from the north).
 *  - Published: Kerkhoffhaus, late Gothic, about 1470, named after the
 *    mayor Kerkhoff; today the city archive (de.wikipedia.org/wiki/Kerkhoffhaus).
 *
 * Measured from the frontal photo (scaled to the 11 m width and the 16.6 m
 * height): step tops at 9.0 (shoulders), 10.4, 12.1, 14.2 and 16.6 m with
 * half-widths 5.5, 4.73, 3.64, 2.30 and 1.04 m; frieze 8.0-8.6 m; upper
 * windows 5.7-7.2 m under hood arches to 7.9 m; portal 3.4 m wide, its arch
 * to 4.05 m; ground-floor windows 1.4-4.05 m.
 *
 * Estimated: the south wall's windows (photos show only its first bays),
 * the north and east walls (they stand against No. 4 and the block behind,
 * so they are drawn plain), the roof's eave height on the north side
 * (taken as the south's).
 *
 * Doubts: OSM draws the house inside one outline with its neighbours; that
 * outline, way/34479687, has building parts only for its north end
 * (635881863, 635881862), so the map hides the outline in 3D already and
 * draws no building where this model stands. Listing it in `replaces`
 * also removes it from the flat map, leaving No. 4 and the block behind
 * without a footprint until OSM gets parts for them.
 *
 * Helpers come from generators/rostock-rathaus.ts (the Rostock kit).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { along, archOn, discOn, face, rectOn } from './phl-independence-hall'
import { wallSlab } from './amsterdam-westerkerk'
import { saveLods, slabOn, bead } from './rostock-rathaus'
import type { MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }

const GW = 1.15 // foot of the gable above the lowest ground (the south-east corner), as the map's terrain draws it
const EAVE = GW + 8.0, RIDGE = GW + 15.4

// Footprint (CCW): gable south corner, south wall east end, north-east, gable north corner.
const SW: XY = [-4.0, -5.3], SE: XY = [7.2, -5.8], NE: XY = [7.2, 5.3], NW: XY = [-7.0, 5.3]
const GL = Math.hypot(SW[0] - NW[0], SW[1] - NW[1]) // 11.0, the gable's width
const C = GL / 2 // gable centre, s along NW→SW (s = 0 at the north corner)

// The gable's steps: half-width and top height above the gable's foot.
const STEPS: [number, number][] = [[GL / 2, 9.0], [4.73, 10.44], [3.64, 12.14], [2.30, 14.24], [1.04, 16.59]]

/** The gable's x at a given y (its wall runs from NW to SW). */
const gx = (y: number) => NW[0] + ((y - NW[1]) / (SW[1] - NW[1])) * (SW[0] - NW[0])

function build(detail: boolean): Layer[] {
  const brick = new Part(), glaze = new Part(), light = new Part(), roof = new Part(), win = new Part(), plaster = new Part()
  const G: [XY, XY] = [NW, SW] // the gable (west) wall, outward to the west
  const S: [XY, XY] = [SW, SE] // the south wall on Große Wasserstraße

  // ---- the body, to the eave
  const ring: XY[] = [SW, SE, NE, NW]
  // north wall against No. 4 and east wall against the block behind (plain), one face each, outward
  face(brick, [[NE[0], NE[1], 0], [NW[0], NW[1], 0], [NW[0], NW[1], EAVE], [NE[0], NE[1], EAVE]], [0, 1, 0])
  face(brick, [[SE[0], SE[1], 0], [NE[0], NE[1], 0], [NE[0], NE[1], EAVE], [SE[0], SE[1], EAVE]], [1, 0, 0])
  // the south wall: brick corner pier by the gable, then plaster
  {
    const { L, P } = along(SW, SE)
    face(brick, [P(0, 0), P(1.1, 0), P(1.1, EAVE), P(0, EAVE)], [0, -1, 0])
    face(plaster, [P(1.1, 0), P(L, 0), P(L, EAVE), P(1.1, EAVE)], [0, -1, 0])
    // its windows (estimated past the first bay): two storeys, three bays
    for (const s of [2.6, 5.6, 8.6]) {
      for (const [z0, z1] of [[GW + 1.3, GW + 3.6], [GW + 4.8, GW + 6.9]] as [number, number][]) {
        rectOn(glaze, SW, SE, s, 0.62, z0 - 0.12, z1 + 0.12, 0.06)
        if (detail) for (const d of [-0.27, 0.27]) rectOn(win, SW, SE, s + d, 0.22, z0, z1, 0.12)
        else rectOn(win, SW, SE, s, 0.52, z0, z1, 0.12)
      }
    }
  }
  cap(brick, ring, 0, false)

  // ---- the roof, ridge east-west on the gable's middle line
  {
    const yr = (SW[1] + NW[1]) / 2 // 0
    // the roof's west edge stands behind the gable slab (0.55 thick), not flush with its face
    const back = 0.55 / (Math.abs(SW[1] - NW[1]) / GL)
    const xr0 = gx(yr) + back, o = 0.35, k = (RIDGE - EAVE) / 5.4, T = 0.25
    const sE: V3 = [SE[0] + 0.1, SE[1] - o, EAVE - o * k], sW: V3 = [SW[0] + back, SW[1] - o, EAVE - o * k]
    const nE: V3 = [NE[0] + 0.1, NE[1] + o, EAVE - o * k], nW: V3 = [NW[0] + back, NW[1] + o, EAVE - o * k]
    const rW: V3 = [xr0, yr, RIDGE], rE: V3 = [NE[0] + 0.1, yr, RIDGE]
    const dn = (p: V3): V3 => [p[0], p[1], p[2] - T]
    face(roof, [sW, sE, rE, rW], [0, -1, 0.7])
    face(roof, [nE, nW, rW, rE], [0, 1, 0.7])
    // eave fascias and soffits: the overhang has a real thickness T, its underside parallel to the slope
    face(roof, [sW, sE, dn(sE), dn(sW)], [0, -1, 0])
    face(roof, [nE, nW, dn(nW), dn(nE)], [0, 1, 0])
    face(roof, [dn(sW), [SW[0] + back, SW[1], EAVE - T], [SE[0] + 0.1, SE[1], EAVE - T], dn(sE)], [0, 0.6, -0.8])
    face(roof, [dn(nW), dn(nE), [NE[0] + 0.1, NE[1], EAVE - T], [NW[0] + back, NW[1], EAVE - T]], [0, -0.6, -0.8])
    face(brick, [[SE[0], SE[1], EAVE], [NE[0], NE[1], EAVE], [NE[0], yr, RIDGE - 0.05]], [1, 0, 0])
    // the roof's thickness at the east and west ends
    face(roof, [sE, rE, dn(rE), dn(sE)], [1, 0, 0])
    face(roof, [rE, nE, dn(nE), dn(rE)], [1, 0, 0])
    face(roof, [sW, rW, dn(rW), dn(sW)], [-1, 0, 0])
    face(roof, [rW, nW, dn(nW), dn(rW)], [-1, 0, 0])
  }

  // ---- the stepped gable: one slab over the whole west wall
  const right: XY[] = [], left: XY[] = []
  for (let i = 0; i < STEPS.length; i++) {
    const [h, z] = STEPS[i], h1 = i + 1 < STEPS.length ? STEPS[i + 1][0] : 0
    const zPrev = i === 0 ? GW : GW + STEPS[i - 1][1]
    right.push([C + h, zPrev], [C + h, GW + z])
    if (h1) right.push([C + h1, GW + z])
  }
  for (const [s, z] of [...right].reverse()) left.push([2 * C - s, z])
  const gable: XY[] = [[0, 0], [GL, 0], ...right, ...left]
  wallSlab(brick, NW, SW, dedupe(gable), 0.55, -0.55)

  // step copings, dark glazed, a little proud
  for (let i = 0; i < STEPS.length; i++) {
    const [h, z] = STEPS[i], h1 = i + 1 < STEPS.length ? STEPS[i + 1][0] : 0
    for (const sg of h1 ? [-1, 1] : [1]) {
      // the top step's coping runs right across; the others start inside the next riser
      const a = h1 ? C + sg * (h1 - 0.03) : C - (h + 0.05), b = C + sg * (h + 0.05)
      slabOn(glaze, NW, SW, Math.min(a, b), Math.max(a, b), GW + z, GW + z + 0.18, 0.12, -0.5, true, true)
      if (detail) {
        // saw-tooth: little brick teeth along each step top
        const n = Math.max(1, Math.round(Math.abs(b - a) / 0.42))
        for (let k = 0; k < n; k++) {
          const s0 = Math.min(a, b) + ((k + 0.25) / n) * Math.abs(b - a), s1 = Math.min(a, b) + ((k + 0.75) / n) * Math.abs(b - a)
          slabOn(brick, NW, SW, s0, s1, GW + z + 0.18, GW + z + 0.42, 0.08, -0.5, true, false)
        }
      }
    }
  }

  // strips rising at the step edges, the niches between them, the gable windows
  const strips = [-4.53, -3.44, -2.1, -0.84, 0.84, 2.1, 3.44, 4.53]
  const topAt = (d: number) => { // the step top above a point d off the centre
    let z = STEPS[0][1]
    for (const [h, zz] of STEPS) if (Math.abs(d) <= h + 1e-6) z = zz
    return z
  }
  for (const d of strips) {
    const zt = GW + topAt(d > 0 ? d - 0.01 : d + 0.01)
    slabOn(brick, NW, SW, C + d - 0.17, C + d + 0.17, GW + 8.6, zt, 0.14)
    if (detail) for (let z = GW + 9.0; z < zt - 0.2; z += 0.55) bead(light, ...on(G, C + d, z, 0.17), 0.07, 5)
  }
  const niches: { c: number; hw: number; top: number; rows: number }[] = []
  const edges = strips
  for (let i = 0; i + 1 < edges.length; i++) {
    const a = edges[i] + 0.17, b = edges[i + 1] - 0.17, c = (a + b) / 2
    const top = GW + topAt(c) - 0.45
    niches.push({ c: C + c, hw: (b - a) / 2 - 0.05, top, rows: Math.abs(c) < 1 ? 4 : Math.abs(c) < 2 ? 3 : Math.abs(c) < 3 ? 2 : 1 })
  }
  // the outermost half-niches by the shoulders
  for (const sg of [-1, 1]) niches.push({ c: C + sg * 5.02, hw: 0.25, top: GW + 9.0 - 0.1, rows: 0 })
  const rows: [number, number][] = [[9.0, 9.75], [10.55, 11.5], [12.45, 13.35], [14.45, 15.1]]
  for (const n of niches) {
    const zs = n.top - n.hw
    if (zs > GW + 8.7) {
      // the niche field in a darker brick tone, its arch head ringed in pale ceramic
      archBand(light, NW, SW, n.c, n.hw + 0.1, n.hw, zs, zs, 0.06, detail ? 10 : 6)
      archOn(roof, NW, SW, n.c, n.hw, GW + 8.7, zs, 0.06, detail ? 10 : 6)
    }
    for (let r = 0; r < n.rows; r++) {
      const [z0, z1] = rows[r]
      if (GW + z1 > zs) continue
      if (detail && n.hw > 0.6) {
        for (const d of [-0.32, 0.32]) archOn(win, NW, SW, n.c + d, 0.17, GW + z0, GW + z1 - 0.17, 0.12, 5)
      } else if (detail) {
        for (const d of [-n.hw * 0.45, n.hw * 0.45]) archOn(win, NW, SW, n.c + d, Math.min(0.15, n.hw * 0.35), GW + z0, GW + z1 - 0.15, 0.12, 5)
      } else rectOn(win, NW, SW, n.c, Math.min(0.36, n.hw * 0.6), GW + z0, GW + z1, 0.12)
    }
    if (detail && n.hw > 0.6) {
      // the wide middle niche is two lancets with a strip between
      slabOn(brick, NW, SW, n.c - 0.06, n.c + 0.06, GW + 8.7, zs, 0.12)
      for (let z = GW + 9.0; z < zs; z += 0.55) bead(light, ...on(G, n.c, z, 0.12), 0.06, 5)
    }
  }

  // the glazed frieze at the gable's foot
  slabOn(light, NW, SW, 0, GL, GW + 8.0, GW + 8.6, 0.1)
  slabOn(glaze, NW, SW, 0, GL, GW + 7.92, GW + 8.0, 0.12)
  if (detail) for (let s = 0.45; s < GL - 0.25; s += 0.62) discOn(glaze, NW, SW, s, GW + 8.3, 0.2, 0.16, 8)

  // ---- upper floor: three pairs of round-arched windows under hood arches
  for (const c of [2.52, 5.24, 8.03]) {
    archBand(glaze, NW, SW, c, 1.08, 0.98, GW + 5.5, GW + 6.85, 0.06, detail ? 12 : 8)
    for (const d of [-0.42, 0.42]) {
      archOn(glaze, NW, SW, c + d, 0.36, GW + 5.6, GW + 6.86, 0.06, 6)
      archOn(win, NW, SW, c + d, 0.29, GW + 5.68, GW + 6.86, 0.12, 6)
      if (detail) rectOn(glaze, NW, SW, c + d, 0.29, GW + 6.3, GW + 6.36, 0.18)
    }
    if (detail) rectOn(glaze, NW, SW, c, 0.05, GW + 5.68, GW + 7.1, 0.12)
    slabOn(glaze, NW, SW, c - 0.95, c + 0.95, GW + 5.3, GW + 5.55, 0.12)
  }
  for (const s of [0.67, 3.86, 6.64, 9.62]) {
    discOn(light, NW, SW, s, GW + 6.1, 0.34, 0.12, detail ? 14 : 10)
    if (detail) discOn(glaze, NW, SW, s, GW + 6.1, 0.16, 0.18, 8)
  }

  // ---- ground floor: portal and two big windows
  {
    const c = 5.58
    // the moulded rings of the portal, glazed and plain courses
    archBand(glaze, NW, SW, c, 1.78, 1.6, 0, GW + 2.33, 0.06, detail ? 14 : 10)
    if (detail) archBand(glaze, NW, SW, c, 1.42, 1.24, 0, GW + 2.33, 0.06, 14)
    archOn(roof, NW, SW, c, 1.0, GW, GW + 2.42, 0.06, detail ? 12 : 8)
    if (detail) {
      rectOn(glaze, NW, SW, c, 0.03, GW, GW + 3.3, 0.12)
      for (const d of [-0.5, 0.5]) for (const [z0, z1] of [[0.3, 1.5], [1.75, 2.9]]) rectOn(glaze, NW, SW, c + d, 0.34, GW + z0, GW + z1, 0.12)
      // the monogram tablet over the portal
      archOn(light, NW, SW, c, 0.32, GW + 4.3, GW + 4.75, 0.06, 8)
      rectOn(glaze, NW, SW, c, 0.08, GW + 4.4, GW + 4.85, 0.12)
    }
    for (const [cw, hw, z0] of [[2.23, 1.13, 1.38], [8.73, 0.92, 1.53]] as [number, number, number][]) {
      rectOn(glaze, NW, SW, cw, hw, GW + z0 - 0.1, GW + 4.1, 0.06)
      if (detail) {
        const n = hw > 1 ? 3 : 2
        for (let k = 0; k < n; k++) {
          const w = (2 * hw - 0.24) / n
          const s0 = cw - hw + 0.12 + k * w
          rectOn(win, NW, SW, s0 + w / 2, w / 2 - 0.06, GW + z0, GW + 2.95, 0.12)
          rectOn(win, NW, SW, s0 + w / 2, w / 2 - 0.06, GW + 3.1, GW + 3.95, 0.12)
        }
      } else rectOn(win, NW, SW, cw, hw - 0.12, GW + z0, GW + 3.95, 0.12)
    }
  }

  return [
    { part: brick, material: finish('kerkhof-brick', 0x845040) },
    { part: glaze, material: finish('kerkhof-glaze', 0x48493c, 0.6) },
    { part: light, material: finish('kerkhof-ceramic', 0xd6cdb2, 0.6) },
    { part: roof, material: finish('kerkhof-roof', 0x6c564a) },
    { part: plaster, material: finish('kerkhof-plaster', 0xaeb0a0) },
    { part: win, material: PALETTE.window },
  ]
}

/** A round-arched band on wall a→b between two half-widths: the arch ring from springline zs, and its jambs down to z0. */
function archBand(p: Part, a: XY, b: XY, c: number, hwOut: number, hwIn: number, z0: number, zs: number, out: number, seg: number) {
  const { P, n } = along(a, b), N: V3 = [n[0], n[1], 0]
  const at = (hw: number, k: number): V3 => P(c + hw * Math.cos((k / seg) * Math.PI), zs + hw * Math.sin((k / seg) * Math.PI), out)
  for (let k = 0; k < seg; k++) face(p, [at(hwIn, k), at(hwOut, k), at(hwOut, k + 1), at(hwIn, k + 1)], N)
  if (zs > z0) for (const sg of [-1, 1]) rectOn(p, a, b, c + (sg * (hwOut + hwIn)) / 2, (hwOut - hwIn) / 2, z0, zs, out)
}

/** A point on wall `w`, s along it, `out` in front, as bead arguments. */
function on(w: [XY, XY], s: number, z: number, out: number): [number, number, number] {
  const p = along(w[0], w[1]).P(s, z, out)
  return [p[0], p[1], p[2]]
}

function dedupe(r: XY[]): XY[] {
  return r.filter((p, i) => { const q = r[(i + r.length - 1) % r.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 })
}

await saveLods('rostock-kerkhofhaus', 'Kerkhofhaus', build(false), build(true), {
  frame: 'x east, y north, z up; metres; bearing 0; origin on the ground at the anchor',
  anchor: [54.088297, 12.141982],
  bearing: 0,
})
