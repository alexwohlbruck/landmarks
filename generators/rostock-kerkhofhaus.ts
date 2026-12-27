/**
 * Kerkhofhaus (Kerkhoffhaus), Hinter dem Rathaus / Große Wasserstraße,
 * Rostock: original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-kerkhofhaus.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kerkhofhaus.glb, the low model;
 * - models/rostock-kerkhofhaus.detail.glb, drawn from zoom 17: the gable's
 *   lancets each on its own with their windows, the joints of the ceramic
 *   plates, the tile row on the steps, the medallions of the frieze and
 *   their rings of bricks, the glazing bars, the portal's four rings and
 *   the panels of its door.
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
 * Identity, in order: the tall stepped brick gable with five round-arched
 * fields between dark glazed rods, each over two lancets with a roundel in
 * its head (a crucifix in the middle one), their windows in rows of five,
 * three and one; the pale ceramic plates up the edges of its steps; the
 * frieze of medallions at its foot; the three pairs of round-arched windows
 * under brick hood arches on the upper floor, with roundels between them;
 * the deep round-arched portal, its rings stepping back to a brown door,
 * between two large green-framed windows; the dark tiled roof behind and
 * the plain plastered side wall on Große Wasserstraße.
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
import { along, face } from './phl-independence-hall'
import { wallSlab } from './amsterdam-westerkerk'
import { saveLods, slabOn } from './rostock-rathaus'
import type { MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }

const GW = 1.15 // foot of the gable above the lowest ground (the south-east corner), as the map's terrain draws it
const EAVE = GW + 8.0, RIDGE = GW + 15.4
const WT = EAVE - 0.12 // the walls end inside the roof's thickness, neither through it nor short of it

// Footprint (CCW): gable south corner, south wall east end, north-east, gable north corner.
const SW: XY = [-4.0, -5.3], SE: XY = [7.2, -5.8], NE: XY = [7.2, 5.3], NW: XY = [-7.0, 5.3]
const GL = Math.hypot(SW[0] - NW[0], SW[1] - NW[1]) // 11.0, the gable's width
const C = GL / 2 // gable centre, s along NW→SW (s = 0 at the north corner)

// The gable's steps: half-width and top height above the gable's foot.
const STEPS: [number, number][] = [[GL / 2, 9.0], [4.73, 10.44], [3.64, 12.14], [2.30, 14.24], [1.04, 16.59]]

// The portal: centre along the gable, outer radius, springline.
const PC = 5.58, PR = 1.6, PS = GW + 2.33

/** The gable's x at a given y (its wall runs from NW to SW). */
const gx = (y: number) => NW[0] + ((y - NW[1]) / (SW[1] - NW[1])) * (SW[0] - NW[0])

function build(detail: boolean): Layer[] {
  const brick = new Part(), glaze = new Part(), light = new Part(), roof = new Part(), win = new Part(), plaster = new Part()

  // ---- the body, to the eave
  const ring: XY[] = [SW, SE, NE, NW]
  // north wall against No. 4 and east wall against the block behind (plain), one face each, outward
  face(brick, [[NE[0], NE[1], 0], [NW[0], NW[1], 0], [NW[0], NW[1], WT], [NE[0], NE[1], WT]], [0, 1, 0])
  face(brick, [[SE[0], SE[1], 0], [NE[0], NE[1], 0], [NE[0], NE[1], WT], [SE[0], SE[1], WT]], [1, 0, 0])
  // the south wall: brick corner pier by the gable, then plaster
  {
    const { L, P } = along(SW, SE)
    face(brick, [P(0, 0), P(1.1, 0), P(1.1, WT), P(0, WT)], [0, -1, 0])
    face(plaster, [P(1.1, 0), P(L, 0), P(L, WT), P(1.1, WT)], [0, -1, 0])
    // its windows (estimated past the first bay): two storeys, three bays
    for (const s of [2.6, 5.6, 8.6]) {
      for (const [z0, z1] of [[GW + 1.3, GW + 3.6], [GW + 4.8, GW + 6.9]] as [number, number][]) {
        frameOn(glaze, win, SW, SE, box(s, 0.62, z0 - 0.12, z1 + 0.12), box(s, 0.52, z0, z1), 0.05, 0.13)
        if (detail) rectOn(glaze, SW, SE, s, 0.045, z0, z1, 0.12)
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
    const sE: V3 = [SE[0] + 0.1, SE[1] - o, EAVE - o * k], sW: V3 = [gx(SW[1] - o) + back, SW[1] - o, EAVE - o * k]
    const nE: V3 = [NE[0] + 0.1, NE[1] + o, EAVE - o * k], nW: V3 = [gx(NW[1] + o) + back, NW[1] + o, EAVE - o * k]
    const rW: V3 = [xr0, yr, RIDGE], rE: V3 = [NE[0] + 0.1, yr, RIDGE]
    const dn = (p: V3): V3 => [p[0], p[1], p[2] - T]
    face(roof, [sW, sE, rE, rW], [0, -1, 0.7])
    face(roof, [nE, nW, rW, rE], [0, 1, 0.7])
    // eave fascias and soffits: the overhang has a real thickness T, its underside parallel to the slope
    face(roof, [sW, sE, dn(sE), dn(sW)], [0, -1, 0])
    face(roof, [nE, nW, dn(nW), dn(nE)], [0, 1, 0])
    face(roof, [dn(sW), [SW[0] + back, SW[1], EAVE - T], [SE[0] + 0.1, SE[1], EAVE - T], dn(sE)], [0, 0.6, -0.8])
    face(roof, [dn(nW), dn(nE), [NE[0] + 0.1, NE[1], EAVE - T], [NW[0] + back, NW[1], EAVE - T]], [0, -0.6, -0.8])
    face(brick, [[SE[0], SE[1], WT], [NE[0], NE[1], WT], [NE[0], yr, RIDGE - 0.12]], [1, 0, 0])
    // the underside of the roof where it stands out past the east gable
    const inn = (p: V3): V3 => [NE[0] - 0.05, p[1], p[2]]
    face(roof, [dn(sE), dn(rE), inn(dn(rE)), inn(dn(sE))], [0, 0.6, -0.8])
    face(roof, [dn(nE), dn(rE), inn(dn(rE)), inn(dn(nE))], [0, -0.6, -0.8])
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
  // the portal is a real opening in the slab, its rings stepping back into it
  const pseg = detail ? 14 : 8
  const door: XY[] = [[PC - PR, 0]]
  for (let k = pseg; k >= 0; k--) door.push([PC + PR * Math.cos((k / pseg) * Math.PI), PS + PR * Math.sin((k / pseg) * Math.PI)])
  door.push([PC + PR, 0])
  const gable: XY[] = [[0, 0], ...door, [GL, 0], ...right, ...left]
  wallSlab(brick, NW, SW, dedupe(gable), 0.55, -0.55)

  // step copings, dark glazed, a little proud
  for (let i = 0; i < STEPS.length; i++) {
    const [h, z] = STEPS[i], h1 = i + 1 < STEPS.length ? STEPS[i + 1][0] : 0
    for (const sg of h1 ? [-1, 1] : [1]) {
      // the top step's coping runs right across; the others start inside the next riser
      const a = h1 ? C + sg * (h1 - 0.03) : C - (h + 0.05), b = C + sg * (h + 0.05)
      slabOn(glaze, NW, SW, Math.min(a, b), Math.max(a, b), GW + z, GW + z + 0.18, 0.12, -0.5, true, true)
      if (detail) {
        // the low scalloped row of tiles along each step top
        const n = Math.max(1, Math.round(Math.abs(b - a) / 0.27))
        for (let k = 0; k < n; k++) {
          const s0 = Math.min(a, b) + ((k + 0.18) / n) * Math.abs(b - a), s1 = Math.min(a, b) + ((k + 0.82) / n) * Math.abs(b - a)
          slabOn(brick, NW, SW, s0, s1, GW + z + 0.18, GW + z + 0.29, 0.17, -0.55, true, true)
        }
      }
    }
  }

  // ---- the gable's five fields: each a round arch over two lancets with a roundel in its head
  const seg = detail ? 10 : 6
  const RODS = [-3.35, -2.02, -0.62, 0.62, 2.02, 3.35]
  const FOOT = GW + 8.74 // the sill the fields stand on
  const rows: [number, number][] = [[9.0, 9.75], [10.55, 11.5], [12.45, 13.35]]
  RODS.slice(1).forEach((b, i) => {
    const a = RODS[i], c = C + (a + b) / 2, hw = (b - a) / 2 - 0.07, k = Math.abs(i - 2)
    const apex = GW + STEPS[4 - k][1] - (k ? 0.72 : 0.62), zs = apex - hw
    const lancet = k ? apex - 0.84 : GW + 14.6, lw = hw / 2 - 0.09
    archBand(glaze, NW, SW, c, hw, hw - 0.12, FOOT, zs, 0.12, seg)
    if (!detail) {
      archOn(roof, NW, SW, c, hw - 0.17, FOOT, lancet - hw + 0.17, 0.06, seg)
      discOn(light, NW, SW, c, zs + 0.12, 0.26, 0.12, 8)
      for (let r = 0; r < 3 - k; r++) frameOn(glaze, win, NW, SW, box(c, 0.42, GW + rows[r][0] - 0.06, GW + rows[r][1] + 0.06), box(c, 0.34, GW + rows[r][0], GW + rows[r][1]), 0.11, 0.16)
      return
    }
    for (const d of [-1, 1]) {
      const s = c + d * (lw + 0.05)
      archOn(roof, NW, SW, s, lw, FOOT, lancet - lw, 0.06, 6)
      for (let r = 0; r < 3 - k; r++) {
        const w0 = GW + rows[r][0], w1 = GW + rows[r][1] - lw + 0.03, wm = GW + (rows[r][0] + rows[r][1]) / 2
        frameOn(glaze, win, NW, SW, arch(s, lw, w0 - 0.03, w1, 6), arch(s, lw - 0.05, w0 + 0.02, w1, 6), 0.11, 0.16)
        rectOn(glaze, NW, SW, s, lw - 0.03, wm - 0.03, wm + 0.03, 0.155)
      }
    }
    slabOn(glaze, NW, SW, c - 0.05, c + 0.05, FOOT, lancet - lw, 0.2)
    if (k) roundel(c, zs + 0.12, 0.27, false)
    else {
      // the crucifix in the head of the middle field
      rectOn(light, NW, SW, c, 0.05, GW + 14.75, GW + 15.6, 0.06)
      for (const d of [-1, 1]) rectOn(light, NW, SW, c + d * 0.17, 0.12, GW + 15.25, GW + 15.36, 0.06)
    }
  })
  // the dark glazed rods between the fields
  for (const d of RODS) {
    const top = GW + STEPS[Math.abs(d) < 1 ? 4 : Math.abs(d) < 3 ? 3 : 2][1] - (Math.abs(d) < 1 ? 1.17 : 1.34)
    slabOn(glaze, NW, SW, C + d - 0.06, C + d + 0.06, FOOT - 0.1, top, 0.16)
  }
  // the small blind niches under the lowest steps
  for (const sg of [-1, 1]) {
    archOn(roof, NW, SW, C + sg * 4.18, 0.25, FOOT, GW + 9.7, 0.06, seg)
    archBand(glaze, NW, SW, C + sg * 4.18, 0.36, 0.25, FOOT, GW + 9.7, 0.12, seg)
    if (detail) discOn(light, NW, SW, C + sg * 4.18, GW + 9.55, 0.15, 0.12, 8)
  }
  // pale ceramic plates up the outer edge of each step and along under its coping
  for (const [i, d0, d1] of [[2, 3.45, 3.6], [3, 2.12, 2.26], [4, 0.75, 0.98]]) {
    const z0 = i === 2 ? FOOT : GW + STEPS[i - 1][1] + 0.34, z1 = GW + STEPS[i][1] - 0.08, zh = z1 - 0.24
    const inner = i < 4 ? STEPS[i + 1][0] + 0.03 : 0
    for (const sg of [-1, 1]) {
      const R = (a: number, b: number, za: number, zb: number, p: Part, out: number, from = 0) => slabOn(p, NW, SW, C + (sg * (a + b)) / 2 - (b - a) / 2, C + (sg * (a + b)) / 2 + (b - a) / 2, za, zb, out, from, true, true, false)
      R(d0, d1, z0, zh, light, 0.06)
      R(inner, d1, zh, z1, light, 0.06)
      if (!detail) continue
      // joints between the plates
      const n = Math.round((zh - z0) / 0.36), m = Math.round((d1 - inner) / 0.3)
      for (let j = 1; j <= n; j++) { const z = z0 + ((zh - z0) * j) / n; R(d0, d1, z - 0.03, z + 0.03, glaze, 0.12, 0.06) }
      for (let j = 1; j < m; j++) { const q = inner + ((d1 - inner) * j) / m; R(q - 0.03, q + 0.03, zh, z1, glaze, 0.12, 0.06) }
    }
  }

  // the glazed frieze at the gable's foot, stopping short of the corners, and the pale sill over it
  slabOn(light, NW, SW, C - 4.85, C + 4.85, GW + 8.0, GW + 8.6, 0.1)
  slabOn(glaze, NW, SW, C - 4.93, C + 4.93, GW + 7.92, GW + 8.0, 0.14)
  slabOn(plaster, NW, SW, C - 3.4, C + 3.4, GW + 8.6, FOOT, 0.12)
  if (detail) for (let i = 0; i < 16; i++) {
    const s = C - 4.85 + (9.7 * (i + 0.5)) / 16
    button(NW, SW, s, GW + 8.3, [[glaze, 0.21], [light, 0.11]], 0.15, 10)
  }

  /** A ceramic roundel; `petals` sets it in a ring of radiating bricks. */
  function roundel(s: number, z: number, r: number, petals: boolean) {
    if (petals) {
      const m = 14
      for (let i = 0; i < m; i++) { const a = ((i - 0.3) / m) * 2 * Math.PI, b = ((i + 0.3) / m) * 2 * Math.PI; solidOn(light, NW, SW, [[a, r - 0.03], [a, r + 0.13], [b, r + 0.13], [b, r - 0.03]].map(([w, l]) => [s + l * Math.cos(w), z + l * Math.sin(w)] as XY), 0.06) }
    }
    button(NW, SW, s, z, [[glaze, r], [light, r - 0.07], [glaze, (r - 0.07) * 0.42]], petals ? 0.1 : 0.07, 12)
  }

  // ---- upper floor: three pairs of round-arched windows under hood arches
  for (const c of [2.52, 5.24, 8.03]) {
    archBand(glaze, NW, SW, c, 1.1, 0.98, GW + 6.58, GW + 6.85, 0.06, detail ? 14 : 8)
    for (const d of [-0.42, 0.42]) {
      const m = detail ? 8 : 6
      frameOn(glaze, win, NW, SW, arch(c + d, 0.36, GW + 5.6, GW + 6.86, m), arch(c + d, 0.29, GW + 5.68, GW + 6.86, m), 0.05, 0.13)
      if (detail) {
        rectOn(glaze, NW, SW, c + d, 0.3, GW + 6.42, GW + 6.5, 0.12)
        rectOn(glaze, NW, SW, c + d, 0.025, GW + 5.66, GW + 7.13, 0.115)
      }
    }
    if (detail) {
      slabOn(glaze, NW, SW, c - 0.05, c + 0.05, GW + 5.55, GW + 6.9, 0.16)
      roundel(c, GW + 7.42, 0.24, false)
    } else discOn(light, NW, SW, c, GW + 7.42, 0.24, 0.06, 8)
    // the green tiled sill, sloping out from the wall
    const { P, n } = along(NW, SW), a = c - 1.0, b = c + 1.0, z0 = GW + 5.28, z1 = GW + 5.58
    face(glaze, [P(a, z0, 0.24), P(b, z0, 0.24), P(b, z1, 0.02), P(a, z1, 0.02)], [n[0], n[1], 0.7])
    face(glaze, [P(a, z0, 0), P(b, z0, 0), P(b, z0, 0.24), P(a, z0, 0.24)], [0, 0, -1])
    face(glaze, [P(a, z0, 0), P(a, z0, 0.24), P(a, z1, 0.02), P(a, z1, 0)], [P(0, 0)[0] - P(1, 0)[0], P(0, 0)[1] - P(1, 0)[1], 0])
    face(glaze, [P(b, z0, 0), P(b, z0, 0.24), P(b, z1, 0.02), P(b, z1, 0)], [P(1, 0)[0] - P(0, 0)[0], P(1, 0)[1] - P(0, 0)[1], 0])
  }
  for (const s of [0.67, 3.86, 6.64, 9.62]) {
    if (detail) roundel(s, GW + 6.1, 0.3, true)
    else discOn(light, NW, SW, s, GW + 6.1, 0.38, 0.12, 10)
  }

  // ---- ground floor: portal and two big windows
  {
    const c = PC, { P, n } = along(NW, SW), N: V3 = [n[0], n[1], 0]
    archBand(glaze, NW, SW, c, 1.76, PR, 0, PS, 0.06, pseg)
    // the rings step back into the wall, glazed and plain bricks by turns
    const radii = detail ? [PR, 1.46, 1.32, 1.18, 1.04] : [PR, 1.32, 1.04]
    const dr = 0.46 / (radii.length - 1)
    const pt = (r: number, k: number, out: number): V3 => P(c + r * Math.cos((k / pseg) * Math.PI), PS + r * Math.sin((k / pseg) * Math.PI), out)
    for (let i = 1; i < radii.length; i++) {
      const p = i % 2 ? brick : glaze, r = radii[i], d = -dr * i, d1 = i + 1 < radii.length ? d - dr : -0.5
      archBand(p, NW, SW, c, radii[i - 1], r, 0, PS, d, pseg, true)
      for (let k = 0; k < pseg; k++) {
        const m = ((k + 0.5) / pseg) * Math.PI, q = P(0, 0), u = P(1, 0)
        face(p, [pt(r, k, d), pt(r, k + 1, d), pt(r, k + 1, d1), pt(r, k, d1)], [-(u[0] - q[0]) * Math.cos(m), -(u[1] - q[1]) * Math.cos(m), -Math.sin(m)])
      }
      for (const sg of [-1, 1]) face(p, [P(c + sg * r, 0, d), P(c + sg * r, PS, d), P(c + sg * r, PS, d1), P(c + sg * r, 0, d1)], [-sg * (P(1, 0)[0] - P(0, 0)[0]), -sg * (P(1, 0)[1] - P(0, 0)[1]), 0])
    }
    // the brown door in two leaves, the iron-work lunette over it
    const R = 1.04
    rectOn(roof, NW, SW, c, R, 0, PS, -0.5)
    face(win, Array.from({ length: pseg + 1 }, (_, k) => pt(R, k, -0.5)), N)
    // two pale steps
    slabOn(plaster, NW, SW, c - 1.5, c + 1.5, 0, GW + 0.14, 0.45, -0.05, true, false)
    slabOn(plaster, NW, SW, c - 1.2, c + 1.2, 0, GW + 0.3, 0.12, -0.52, true, false)
    if (detail) {
      rectOn(glaze, NW, SW, c, R, PS - 0.1, PS + 0.04, -0.38)
      rectOn(glaze, NW, SW, c, 0.035, GW + 0.3, PS - 0.1, -0.44)
      for (const d of [-0.52, 0.52]) {
        for (const [z0, z1] of [[0.45, 1.05], [1.2, 1.95]]) { rectOn(glaze, NW, SW, c + d, 0.34, GW + z0, GW + z1, -0.44); rectOn(roof, NW, SW, c + d, 0.26, GW + z0 + 0.08, GW + z1 - 0.08, -0.38) }
      }
      for (const a of [0.25, 0.5, 0.75]) {
        const x = Math.cos(a * Math.PI), z = Math.sin(a * Math.PI), w = 0.03, q = (l: number, s: number) => P(c + l * x - s * z, PS + 0.04 + l * z + s * x, -0.44)
        face(glaze, [q(0.05, -w), q(0.93, -w), q(0.93, w), q(0.05, w)], N)
      }
    }
    // the monogram tablet over the portal
    archOn(glaze, NW, SW, c, 0.4, GW + 4.25, GW + 4.7, 0.06, 8)
    if (detail) {
      rectOn(light, NW, SW, c - 0.02, 0.05, GW + 4.4, GW + 4.9, 0.12)
      rectOn(light, NW, SW, c + 0.08, 0.05, GW + 4.4, GW + 4.52, 0.12)
      rectOn(light, NW, SW, c - 0.13, 0.06, GW + 4.62, GW + 4.72, 0.12)
    }
    for (const [cw, hw, z0, cols] of [[2.23, 1.13, 1.38, 4], [8.73, 0.92, 1.53, 3]]) {
      frameOn(glaze, win, NW, SW, box(cw, hw, GW + z0 - 0.1, GW + 4.1), box(cw, hw - 0.1, GW + z0, GW + 3.98), 0.05, 0.13)
      // the timber lintel, and the glazed relieving arch over it
      slabOn(roof, NW, SW, cw - hw - 0.14, cw + hw + 0.14, GW + 4.1, GW + 4.27, 0.14)
      segBand(glaze, cw, hw + 0.05, GW + 4.36, 0.42, 0.14, detail ? 10 : 5)
      if (!detail) continue
      // mullions, the transom, and the thin bars of each sash
      const w = (2 * hw - 0.16) / cols
      for (let k = 1; k < cols; k++) rectOn(glaze, NW, SW, cw - hw + 0.08 + k * w, 0.05, GW + z0, GW + 3.98, 0.12)
      rectOn(glaze, NW, SW, cw, hw - 0.1, GW + 2.62, GW + 2.76, 0.125)
      for (const [a, b] of [[z0, 2.62], [2.76, 3.98]]) for (const q of [1 / 3, 2 / 3]) rectOn(glaze, NW, SW, cw, hw - 0.1, GW + a + (b - a) * q - 0.02, GW + a + (b - a) * q + 0.02, 0.09)
    }
  }

  /** A flat segmental arch band: half-width hw at z, `rise` high, t thick. */
  function segBand(p: Part, c: number, hw: number, z: number, rise: number, t: number, n: number) {
    const r = (hw * hw + rise * rise) / (2 * rise), a = Math.asin(hw / r), zc = z + rise - r
    const q = (i: number, l: number) => { const b = -a + (2 * a * i) / n; return [c + l * Math.sin(b), zc + l * Math.cos(b)] as XY }
    const k = Array.from({ length: n + 1 }, (_, i) => i)
    bandOn(p, NW, SW, k.map((i) => q(i, r + t)), k.map((i) => q(i, r)), 0.06, false)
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
function archBand(p: Part, a: XY, b: XY, c: number, hwOut: number, hwIn: number, z0: number, zs: number, out: number, seg: number, flat = false) {
  const line = (hw: number) => {
    const q = Array.from({ length: seg + 1 }, (_, k) => [c + hw * Math.cos((k / seg) * Math.PI), zs + hw * Math.sin((k / seg) * Math.PI)] as XY)
    return zs > z0 ? [[c + hw, z0] as XY, ...q, [c - hw, z0] as XY] : q
  }
  bandOn(p, a, b, line(hwOut), line(hwIn), out, false, flat)
}

// ---- Shapes on a wall a→b, given as (s, z) outlines. Each has closed sides
// back into what it stands on, so from a shallow angle nothing floats.
/** Where the sides end: at the wall, or for the door's parts deep in the portal just behind the layer below. */
const foot = (out: number) => (out > 0 ? 0 : out - 0.08)

const box = (s: number, hw: number, z0: number, z1: number): XY[] => [[s - hw, z0], [s + hw, z0], [s + hw, z1], [s - hw, z1]]
const arch = (s: number, hw: number, z0: number, zs: number, seg: number): XY[] =>
  [[s - hw, z0], [s + hw, z0], ...Array.from({ length: seg + 1 }, (_, k) => [s + hw * Math.cos((k / seg) * Math.PI), zs + hw * Math.sin((k / seg) * Math.PI)] as XY)]
const rectOn = (p: Part, a: XY, b: XY, s: number, hw: number, z0: number, z1: number, out: number) => solidOn(p, a, b, box(s, hw, z0, z1), out)
const archOn = (p: Part, a: XY, b: XY, s: number, hw: number, z0: number, zs: number, out: number, seg: number) => solidOn(p, a, b, arch(s, hw, z0, zs, seg), out)
const discOn = (p: Part, a: XY, b: XY, s: number, z: number, r: number, out: number, n: number) =>
  solidOn(p, a, b, Array.from({ length: n }, (_, k) => [s + r * Math.cos((k / n) * 2 * Math.PI), z + r * Math.sin((k / n) * 2 * Math.PI)] as XY), out)

/** The side of a shape along q0→q1, facing `f` times the right-hand side of that direction. */
function side(p: Part, a: XY, b: XY, q0: XY, q1: XY, d0: number, d1: number, f: number) {
  const { P, u } = along(a, b), ds = q1[0] - q0[0], dz = q1[1] - q0[1]
  if (Math.hypot(ds, dz) < 1e-6 || (q0[1] <= 0 && q1[1] <= 0)) return // nothing on the ground
  face(p, [P(q0[0], q0[1], d0), P(q1[0], q1[1], d0), P(q1[0], q1[1], d1), P(q0[0], q0[1], d1)], [f * dz * u[0], f * dz * u[1], -f * ds])
}

/** A convex shape (any winding) standing `out` from the wall. */
function solidOn(p: Part, a: XY, b: XY, pts: XY[], out: number) {
  const { P, n } = along(a, b), area = pts.reduce((t, q, i) => { const w = pts[(i + 1) % pts.length]; return t + q[0] * w[1] - w[0] * q[1] }, 0)
  face(p, pts.map(([s, z]) => P(s, z, out)), [n[0], n[1], 0])
  pts.forEach((q, i) => side(p, a, b, q, pts[(i + 1) % pts.length], foot(out), out, Math.sign(area)))
}

/** A band between two lines with as many points each, counter-clockwise; `ring` closes it, otherwise its ends get faces; `flat` leaves the sides away. */
function bandOn(p: Part, a: XY, b: XY, outer: XY[], inner: XY[], out: number, ring: boolean, flat = false) {
  const { P, n } = along(a, b), m = outer.length, N: V3 = [n[0], n[1], 0], turn = Math.sign(outer.reduce((t, q, i) => { const w = outer[(i + 1) % m]; return t + q[0] * w[1] - w[0] * q[1] }, 0))
  for (let i = 0; i < (ring ? m : m - 1); i++) {
    const j = (i + 1) % m, q = [inner[i], outer[i], outer[j], inner[j]]
    if (Math.hypot(outer[i][0] - outer[j][0], outer[i][1] - outer[j][1]) < 1e-6) continue
    face(p, q.map(([s, z]) => P(s, z, out)), N)
    if (flat) continue
    side(p, a, b, outer[i], outer[j], foot(out), out, turn)
    side(p, a, b, inner[i], inner[j], foot(out), out, -turn)
  }
  if (!ring && !flat) { side(p, a, b, inner[0], outer[0], foot(out), out, turn); side(p, a, b, outer[m - 1], inner[m - 1], foot(out), out, turn) }
}

/** A round button of coloured rings, all in one plane, with one closed rim. */
function button(a: XY, b: XY, s: number, z: number, rings: [Part, number][], out: number, n: number) {
  const { P, n: m } = along(a, b), N: V3 = [m[0], m[1], 0]
  const c = (r: number): XY[] => Array.from({ length: n }, (_, k) => [s + r * Math.cos((k / n) * 2 * Math.PI), z + r * Math.sin((k / n) * 2 * Math.PI)])
  rings.forEach(([p, r], i) => {
    const o = c(r)
    if (i === 0) o.forEach((q, k) => side(p, a, b, q, o[(k + 1) % n], foot(out), out, 1))
    if (i + 1 === rings.length) { face(p, o.map(([x, y]) => P(x, y, out)), N); return }
    const l = c(rings[i + 1][1])
    for (let k = 0; k < n; k++) { const j = (k + 1) % n; face(p, [l[k], o[k], o[j], l[j]].map(([x, y]) => P(x, y, out)), N) }
  })
}

/** A window: the glass at `at`, its frame standing out to `out` round it. */
function frameOn(frame: Part, glass: Part, a: XY, b: XY, outer: XY[], inner: XY[], at: number, out: number) {
  const { P, n } = along(a, b)
  bandOn(frame, a, b, outer, inner, out, true)
  face(glass, inner.map(([s, z]) => P(s, z, at)), [n[0], n[1], 0])
}

function dedupe(r: XY[]): XY[] {
  return r.filter((p, i) => { const q = r[(i + r.length - 1) % r.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 })
}

await saveLods('rostock-kerkhofhaus', 'Kerkhofhaus', build(false), build(true), {
  frame: 'x east, y north, z up; metres; bearing 0; origin on the ground at the anchor',
  anchor: [54.088297, 12.141982],
  bearing: 0,
})
