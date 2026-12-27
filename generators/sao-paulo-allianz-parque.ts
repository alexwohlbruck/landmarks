/**
 * Allianz Parque (since 2026 Nubank Parque; the Palmeiras arena on the
 * Palestra Itália site, São Paulo; WTorre, opened 19 November 2014) —
 * procedural, CC0-1.0, no textures.  bun generators/sao-paulo-allianz-parque.ts
 *
 * Writes two levels of detail in the same frame: models/sao-paulo-allianz-parque.glb
 * (low) and models/sao-paulo-allianz-parque.detail.glb (from zoom 16: stepped
 * tiers, a slot per facade cell, the inner roof truss as a lattice with its
 * row of floodlights, the corner trusses with more panels and their planes
 * tied together, the ground floor's green struts, and the office block's
 * glazing per storey and bay).
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 157: model +y
 * runs along the pitch (the roof opening's long side, OSM inner
 * way/328668882, 97 x 106 m, is squarest at 157). Anchor -46.678523,
 * -23.52753: the centre of the roof opening, which sits about 13 m off the
 * outline's centre because the north (-y) side is the deeper one.
 *
 * Identity, in order: the pale, nearly flat roof ring round a squarish
 * opening (jung aerial); the four white whale-backed lattice trusses lying
 * along the roof's corner diagonals (jung; cobertura shows the space frame); the
 * green corner towers under them; the grey stainless-steel skin of the
 * facade (inox, fachada and y2024 at night show the faceted panels); green
 * seats in two tiers with the box ring between (y2020, superior).
 *
 * Plan, from OSM in this frame (centred on the opening):
 *  - outline building relation/4597633 (outer way/231044849, height 35):
 *    x -85..96, y -128..94. Its four diagonal corner blocks are the green
 *    towers (drawn as their OSM quadrilaterals); the small block at the
 *    north end (y -128..-118) is kept as part of the facade.
 *  - roof part relation/4597632 (outer way/231045117, height 30, roof
 *    colour #a6a6a6), round the opening inner way/328668882 (superellipse
 *    e = 5.9, half 48.6 x 53.6, fitted).
 * Heights: OSM 35 (outline) and 30 (roof part) give the roof's outer edge
 * at 35 m falling to 30 m at the opening, which the jung aerial bears out
 * (the roof dips gently inward). ESTIMATED from photos: the facade to 33 m
 * under a 2 m fascia; the corner towers to 34.4 m, under the roof's
 * fascia (jung: the white rim runs over them); the corner trusses about
 * 12 m over the roof's edge, from halfway across the roof to 5 m past the
 * towers, 6 m wide; the tiers (lower 1-12 m, boxes 12-15, upper
 * 15-29 m).
 *
 * Elevation 0: the map's terrain (Mapterhorn z12 only) has the field 1-3 m
 * above its lowest reading and the streets round it 3-13 m up, rising to
 * the west; y = 0 is the field and the facade runs down to it.
 *
 * terrain.ts check (z12, rework 3): 320 of 9,490 m² of tops under the drawn
 * terrain, at most 1.1 m (the lower tier's front rows by the pitch): left
 * as is; no base floats.
 *
 * Evidence (all EVIDENCE):
 *  - OSM as above; leisure=stadium way/231044849 (Q4788902, capacity
 *    43,713, opened 2014-11-19).
 *  - Photos:
 *    - jung: Mílton Jung, "Allianz Parque - Palmeiras" (Flickr
 *      16698753765), CC BY 2.0: aerial: roof, arches, green towers.
 *      https://www.flickr.com/photos/22155587@N02/16698753765
 *    - fachada: Leonef, "Nubank Parque - Fachada.jpg", CC BY-SA 4.0
 *      (night): the faceted skin, green corner blades, glazed blocks.
 *      https://commons.wikimedia.org/wiki/File:Nubank_Parque_-_Fachada.jpg
 *    - y2024: Leonef, "Allianz Parque 2024.jpg", CC BY-SA 4.0 (night).
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_2024.jpg
 *    - cobertura: Leonef, "Allianz Parque - Cobertura.jpg", CC BY-SA 4.0:
 *      the roof's white space frame and a corner arch from below.
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_-_Cobertura.jpg
 *    - y2020: Roberto Sabino, "Allianz Parque 2020.jpg", CC BY 2.0: inside:
 *      two tiers, the box ring, green seats, the roof's inner truss.
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_2020.jpg
 *    - superior: Leonef, "Allianz Parque - Vista da Arquibancada
 *      Superior.jpg", CC BY-SA 4.0: inside.
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_-_Vista_da_Arquibancada_Superior.jpg
 *    - inox, y2024_2, gol norte: Leonef, "Allianz Parque - Placas de Aço
 *      Inox.JPG", "Allianz Parque 2024 2.jpg" and "Allianz Parque - Setor Gol
 *      Norte.jpg", CC BY-SA 4.0: the skin's staggered steel panels, the
 *      office block's glazing between the green towers, the seat mosaic.
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_-_Placas_de_A%C3%A7o_Inox.JPG
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_2024_2.jpg
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_-_Setor_Gol_Norte.jpg
 *    - a2025: Leonef, "Allianz Parque 2025.jpg", CC BY-SA 4.0: inside.
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_2025.jpg
 *    - ext_tenis: Leonef, "Allianz Parque - Vista Externa - Atrás das Quadras
 *      de Tênis do Palmeiras.jpg", CC BY-SA 4.0: the only daytime street
 *      view: the skin as a coarse light/dark checkerboard, the glazed ground
 *      floor set back under a pale concrete band, the green raking struts,
 *      the corner trusses as flat-topped Warren trusses over the towers.
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_-_Vista_Externa_-_Atr%C3%A1s_das_Quadras_de_T%C3%AAnis_do_Palmeiras.jpg
 *    - inaug: Leonef, "Allianz Parque Inauguração.JPG", CC BY-SA 4.0, and
 *      interna5: Fronteira, "Vista interna do Allianz Parque, São Paulo,
 *      novembro de 2024 (5).jpg", CC BY-SA 4.0: the row of floodlights along
 *      the inner truss.
 *      https://commons.wikimedia.org/wiki/File:Allianz_Parque_Inaugura%C3%A7%C3%A3o.JPG
 *      https://commons.wikimedia.org/wiki/File:Vista_interna_do_Allianz_Parque,_S%C3%A3o_Paulo,_novembro_de_2024_(5).jpg
 *  - No lidar, NAIP or commercial imagery. No daytime photo of the facade
 *    at street level was found under an open licence: its colour is from
 *    the jung aerial (grey) and the night photos (dark faceted panels).
 *
 * Added in the rework: the skin's pattern, its steel panels staggered from
 * row to row with dark gaps between them (inox, y2024_2: the gaps glow at
 * night, so they take the window material), drawn as dark slots half a
 * cell over on alternate rows; the two video screens hanging under the
 * inner truss at the pitch's ends (y2020, a2025); the lower tier's front
 * rows in a mosaic of pale and green blocks (y2020, gol norte); pale radial
 * aisles; the upper tier's white front parapet; window bands on the north
 * entrance block.
 *
 * Rework 3 (the detail bar), from ext_tenis, y2024_2 and inaug: the ground
 * floor is now dark glazing 2 m back under a pale concrete band (5-8 m),
 * with the skin from 8 m (it ran to the ground); the skin's slots are
 * wider, so it reads as the checkerboard ext_tenis shows; the west front
 * (the outline's straight 8 m deep block) is the office block of y2024_2,
 * glazed to 25.5 m under a green band between green end frames; the corner
 * trusses are flat-topped (ext_tenis: straight top chords, raked ends; they
 * were whale-backed arcs), start further in and have bolder members in the
 * low model. Detail model only: 5 office storeys x 9 bays with slab edges,
 * the green struts every ~12 m, floodlights under the inner truss; its
 * tiers drop from 32 to 22 steps (grouped rows) and the skin from 14 to 12
 * rows so it reads cleanly at zoom 16-18. The low model's roof keeps 3
 * rings (it had 5) to pay for the band.
 *
 * Invented or simplified: the slots are a regular stagger, where the real
 * panels vary in size and are folded; the corner trusses are two planes
 * of box members, simpler than the real space trusses; the stands are
 * smooth rakes (stepped in the detail model) on a rounded rectangle about
 * the pitch; the seat mosaic is a regular block pattern; the roof's
 * translucent band by the opening (no seventh material) and the roof lettering
 * are left out; the skin's slight outward bulge is drawn straight; the
 * struts' count and spacing are read from one side only and repeated round.
 * Doubts: every height except OSM's 35 and 30; the corner trusses' length
 * and height (from one aerial); the screens' size.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE, FLOODLIGHT } from './palette'
import { face, strip, rayHit, se, nrm3, prism } from './seoul-world-cup-stadium'
import { beam, obox, rakeProfile } from './sao-paulo-morumbis'

const vneg = (a: V3): V3 => [-a[0], -a[1], -a[2]]
const vadd3 = (c: V3, u: V3, a: number, v: V3, b: number, z: number): V3 => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, z]

type XY = [number, number]
const C: XY = [2.5, 1.2] // the opening's centre in the frame the OSM was read in
const osm = (pts: XY[]): XY[] => pts.map(([x, y]) => [x - C[0], y - C[1]] as XY)

// The outline without its four corner towers, in this frame.
const BODY = osm([[-84.8, -15.8], [-84.5, -32.4], [-83.4, -45.6], [-78.7, -65.9], [-77.8, -68.4], [-74.2, -74.8], [-67.2, -85.1],
  [-63.6, -90.2], [-57.5, -96.3], [-51.3, -101.5], [-45.2, -105.4], [-37.7, -109.6], [-30.0, -113.2], [-17.9, -117.3],
  [-8.1, -119.0], [13.6, -117.9], [22.8, -115.8], [30.5, -113.2], [38.9, -109.5], [45.7, -106.3], [53.5, -101.8],
  [58.4, -98.6], [62.1, -95.4], [66.4, -91.6], [70.8, -87.0], [74.4, -82.9], [77.8, -77.7], [84.2, -65.8], [88.5, -44.9],
  [88.3, -18.8], [96.3, -18.0], [96.0, 0.5], [95.4, 24.3], [95.3, 52.5], [89.2, 51.3], [87.5, 56.2], [85.0, 61.6],
  [81.3, 67.9], [77.5, 74.3], [72.9, 79.5], [52.5, 88.9], [48.2, 89.8], [37.5, 91.4], [29.7, 92.0], [18.5, 92.6],
  [1.1, 93.5], [-11.9, 93.8], [-28.6, 92.1], [-38.0, 90.5], [-49.4, 87.9], [-69.3, 77.5], [-73.3, 72.3], [-77.3, 66.3],
  [-80.4, 60.4], [-81.9, 56.1], [-83.3, 51.4], [-84.7, 45.2], [-85.4, 38.0], [-85.0, 26.1], [-84.9, 16.1], [-84.2, -2.9]])
// The four corner towers: each the OSM outline's diagonal protrusion, closed against the body.
const TOWERS: XY[][] = [
  osm([[-83.4, -45.6], [-93.9, -46.9], [-90.6, -58.1], [-87.3, -69.4], [-78.7, -65.9]]),
  osm([[84.2, -65.8], [92.7, -68.5], [98.7, -47.0], [88.5, -44.9]]),
  osm([[72.9, 79.5], [78.7, 85.4], [56.5, 98.5], [52.5, 88.9]]),
  osm([[-49.4, 87.9], [-53.9, 98.7], [-64.5, 93.2], [-74.6, 84.5], [-69.3, 77.5]]),
]
// The north entrance block (part of the outline).
const OSM_OFFICE = osm([[96.3, -18.0], [95.3, 52.5]]) // the office block's west face, skin plane
const NBOX = osm([[-8.1, -119.0], [-8.7, -128.3], [2.8, -128.3], [14.3, -128.3], [13.6, -117.9]])

const OPEN = { a: 48.6, b: 53.6, e: 5.9, cx: 0, cy: 0 } // opening, centred here
const Z_EDGE = 35, Z_IN = 30, Z_FACADE = 33, Z_GF = 5, Z_BAND = 8
// The west office block (the outline's straight 8 m deep front, OSM x 88..96): glazed storeys to 25 m.
const OFFICE_TOP = 25.5
const inOffice = (q: V3 | XY) => q[0] > 85.5 && q[1] > -19.5 && q[1] < 51.6
const near = (t: XY[], q: V3, d: number) => {
  const cx = t.reduce((s, p) => s + p[0], 0) / t.length, cy = t.reduce((s, p) => s + p[1], 0) / t.length
  return Math.hypot(q[0] - cx, q[1] - cy) < d + Math.max(...t.map((p) => Math.hypot(p[0] - cx, p[1] - cy)))
}

type Lod = { n: number; detail: boolean }
const LOW: Lod = { n: 96, detail: false }
const DETAIL: Lod = { n: 192, detail: true }

export function build(L: Lod) {
  const skin = new Part(), roof = new Part(), green = new Part(), seats = new Part(), dark = new Part(), lamp = new Part(), white = new Part()
  const n = L.n, D = L.detail
  const phis = Array.from({ length: n }, (_, k) => (k / n) * 2 * Math.PI)
  const rOut = phis.map((p) => rayHit(BODY, p))
  const rIn = phis.map((p) => se(p, OPEN.a, OPEN.b, OPEN.e))
  const at = (k: number, r: number, z: number): V3 => [Math.cos(phis[k]) * r, Math.sin(phis[k]) * r, z]
  const ring = (f: (k: number) => number, z: (k: number) => number) => phis.map((_, k) => at(k, f(k), z(k)))
  const OUT = (q: V3): V3 => [q[0], q[1], 0]

  // --- Facade (ext_tenis): a dark, glazed ground floor set 2 m back under a pale concrete band (5-8 m), and
  // over it the stainless-steel skin up to under the fascia.
  const facade = ring((k) => rOut[k] - 0.6, () => Z_BAND)
  strip(dark, ring((k) => rOut[k] - 2.6, () => 0), ring((k) => rOut[k] - 2.6, () => Z_GF), OUT, true, true)
  strip(roof, ring((k) => rOut[k] - 2.6, () => Z_GF), ring((k) => rOut[k] - 0.6, () => Z_GF), () => [0, 0, -1], true, true)
  strip(roof, ring((k) => rOut[k] - 0.6, () => Z_GF), facade, OUT, true, true)
  strip(skin, facade, ring((k) => rOut[k] - 0.6, () => Z_FACADE), OUT, true, true)
  // the skin's pattern (ext_tenis, inox, y2024_2): its steel panels are staggered from row to row, with dark
  // gaps between them where the concourse shows through (and glows at night), so the skin reads as a coarse
  // checkerboard: drawn as dark slots in a stagger, one per cell (detail) or per two cells (low), half a cell
  // over on alternate rows. None over the west office block's glazing.
  {
    const rows = D ? 12 : 8, z0 = Z_BAND + 0.3, z1 = Z_FACADE - 0.6, dz = (z1 - z0) / rows
    const cellStep = D ? 1 : 2
    for (let r = 0; r < rows; r++) {
      for (let k = 0; k < n; k += cellStep) {
        // points along the skin's own polyline (a chord across two samples would cut inside it on the curves)
        const onSkin = (kf: number): V3 => {
          const i = Math.floor(kf), f = kf - i, a0 = at(i % n, rOut[i % n] - 0.6 + 0.08, 0), b0 = at((i + 1) % n, rOut[(i + 1) % n] - 0.6 + 0.08, 0)
          return [a0[0] + (b0[0] - a0[0]) * f, a0[1] + (b0[1] - a0[1]) * f, 0]
        }
        const f0 = (r % 2 ? 0.5 : 0.02) * cellStep, f1 = f0 + 0.46 * cellStep
        if (Math.floor(k + f0) !== Math.floor(k + f1 - 1e-6)) continue // a slot never bends round a sample
        const L0 = onSkin(k + f0), L1 = onSkin(k + f1)
        const za = z0 + r * dz + 0.25, zb = z0 + (r + 1) * dz - 0.25
        if (zb < OFFICE_TOP + 1 && (inOffice(L0) || inOffice(L1))) continue
        const nrm: V3 = [(L0[1] - L1[1]), -(L0[0] - L1[0]), 0]
        face(dark, [[L0[0], L0[1], za], [L1[0], L1[1], za], [L1[0], L1[1], zb], [L0[0], L0[1], zb]], nrm[0] * L0[0] + nrm[1] * L0[1] > 0 ? nrm : vneg(nrm))
      }
    }
  }
  // the ground floor's green raking struts under the band (ext_tenis), detail only: every ~12 m, clear of
  // the towers, the north block and the office block's entrances.
  if (D) {
    for (let k = 0; k < n; k += 4) {
      const foot = at(k, rOut[k] - 0.3, 0.4), head = at(k, rOut[k] - 2.2, Z_GF)
      if (inOffice(foot) || foot[1] < -112 || TOWERS.some((t) => near(t, foot, 7))) continue
      beam(green, [foot, head], 0.7, 0.9, OUT(at(k, 1, 0)))
    }
  }
  // fascia: a rounded lip, out to the outline and up to the roof's edge
  const fasciaR = (k: number, f: number) => rOut[k] - 0.6 + 0.6 * f
  strip(roof, ring((k) => fasciaR(k, 0), () => Z_FACADE), ring((k) => fasciaR(k, 1), () => Z_FACADE + 0.8), OUT, true)
  strip(roof, ring((k) => fasciaR(k, 1), () => Z_FACADE + 0.8), ring((k) => rOut[k] - 0.5, () => Z_EDGE), (q) => [q[0], q[1], 40], true)
  // --- Roof: from the edge in to the opening, falling 5 m, in four rings (two in the low model).
  const fr = D ? [0, 0.3, 0.6, 0.85, 1] : [0, 0.5, 1]
  const roofZ = (f: number) => Z_EDGE - (Z_EDGE - Z_IN) * Math.pow(f, 1.4)
  const rr = fr.map((f) => ring((k) => rOut[k] - 0.5 - f * (rOut[k] - 0.5 - rIn[k]), () => roofZ(f)))
  for (let i = 0; i < fr.length - 1; i++) strip(roof, rr[i], rr[i + 1], () => [0, 0, 1], true)
  // the white truss along the opening (y2020, cobertura): a solid band in the low model; in the detail model
  // a lattice of a top chord, a bottom chord 5 m down and diagonals at every ring sample, with a thin fascia.
  const inner = rr[rr.length - 1]
  if (!D) {
    strip(white, inner, ring((k) => rIn[k], () => Z_IN - 4.5), (q) => [-q[0], -q[1], 0], true, true)
    strip(white, ring((k) => rIn[k], () => Z_IN - 4.5), ring((k) => rIn[k] + 3, () => Z_IN - 4.5), () => [0, 0, -1], true, true)
  } else {
    strip(white, inner, ring((k) => rIn[k], () => Z_IN - 1.2), (q) => [-q[0], -q[1], 0], true, true)
    const bot = ring((k) => rIn[k] + 1.5, () => Z_IN - 5)
    beam(white, [...bot, bot[0]], 0.8, 0.8, [0, 0, 1])
    for (let k = 0; k < n; k += 2) {
      const top = at(k, rIn[k] + 0.6, Z_IN - 1.2), top2 = at((k + 2) % n, rIn[(k + 2) % n] + 0.6, Z_IN - 1.2)
      beam(white, [bot[k], top], 0.45, 0.45, [0, 0, 1])
      beam(white, [bot[k], top2], 0.35, 0.35, [0, 0, 1])
    }
  }

  // the floodlights along the inner truss's underside (inaug, interna5: a continuous row of lamps round the
  // opening), detail only: a lamp box every fourth sample, angled toward the pitch.
  if (D) {
    for (let k = 1; k < n; k += 4) {
      const c = at(k, rIn[k] + 0.4, 0), u = nrm3([-Math.sin(phis[k]), Math.cos(phis[k]), 0]), v = nrm3([Math.cos(phis[k]), Math.sin(phis[k]), 0])
      obox(white, c, u, v, 1.1, 0.35, Z_IN - 6.1, Z_IN - 5.4, null, false)
      face(lamp, [vadd3(c, u, -1, v, -0.36, Z_IN - 6.0), vadd3(c, u, 1, v, -0.36, Z_IN - 6.0), vadd3(c, u, 1, v, -0.36, Z_IN - 5.5), vadd3(c, u, -1, v, -0.36, Z_IN - 5.5)], vneg(v))
    }
  }

  // --- Video screens hanging under the inner truss at both ends of the pitch (y2020, a2025, agosto2024).
  for (const sy of [-1, 1]) {
    // hung under the band (low) or from the lattice's bottom chord (detail), both at rIn + 1.5
    const phi = sy > 0 ? Math.PI / 2 : -Math.PI / 2, r = se(phi, OPEN.a, OPEN.b, OPEN.e) + 1.5, zt = D ? Z_IN - 5.4 : Z_IN - 4.5
    const c: V3 = [0, sy * r, 0], u: V3 = [1, 0, 0], v: V3 = [0, sy, 0]
    obox(white, c, u, v, 8.5, 0.8, zt - 9.5, zt, white, false)
    face(dark, [[-7.8, sy * (r - 0.85), zt - 8.8], [7.8, sy * (r - 0.85), zt - 8.8], [7.8, sy * (r - 0.85), zt - 0.7], [-7.8, sy * (r - 0.85), zt - 0.7]], [0, -sy, 0])
  }

  // --- Stands about the pitch, a rounded rectangle offset outward (only the front shows through the opening).
  const sn = D ? 96 : 64
  const sp = Array.from({ length: sn }, (_, k) => (k / sn) * 2 * Math.PI)
  const ST = (d: number, z: number, ps = sp) => ps.map((p) => { const r = se(p, 40 + d, 57 + d, 6); return [Math.cos(p) * r, Math.sin(p) * r, z] as V3 })
  const IN = (q: V3): V3 => [-q[0], -q[1], 0]
  strip(dark, ST(0, 0), ST(0, 1.2), IN, true, true) // pitch wall
  const rake = (part: Part, prof: [number, number][], ps = sp, closed = true) => {
    for (let i = 0; i < prof.length - 1; i++) strip(part, ST(prof[i][0], prof[i][1], ps), ST(prof[i + 1][0], prof[i + 1][1], ps), (q) => (prof[i + 1][1] - prof[i][1] > 0.01 && prof[i + 1][0] - prof[i][0] < 0.01 ? IN(q) : [0, 0, 1]), closed, true)
  }
  // the lower tier: its front rows in a mosaic of pale and green blocks (y2020, gol norte), the rest green
  const lowerFront = rakeProfile(0, 1.2, 6, 5, D ? 4 : 0), lowerBack = rakeProfile(6, 5, 17, 12, D ? 7 : 0)
  const blocks = 32
  for (let b = 0; b < blocks; b++) {
    const per = sn / blocks // the same samples as the rake behind, so the seam has no T-junctions
    const ps = Array.from({ length: per + 1 }, (_, i) => ((b + i / per) / blocks) * 2 * Math.PI)
    rake(b % 4 === 1 ? roof : seats, lowerFront, ps, false)
  }
  rake(seats, lowerBack)
  strip(dark, ST(17, 12), ST(17.3, 15), IN, true, true) // the box ring
  strip(white, ST(17.3, 15), ST(17.3, 15.6), IN, true, true) // the upper tier's front parapet
  rake(seats, rakeProfile(17.3, 15.6, 33, 28, D ? 11 : 0))
  // radial aisles, pale, every other block in the lower tier and every block above
  for (let b = 0; b < blocks; b++) {
    const p = (b / blocks) * 2 * Math.PI
    for (const [d0, z0, d1, z1, every, step] of [[0.3, 1.5, 16.8, 11.9, 2, 1.0], [17.6, 15.9, 32.8, 27.9, 1, 1.13]] as const) {
      if (b % every) continue
      const lift = D ? step + 0.1 : 0.12, w = 0.9 / (50 + d0) // lift: over the nosings of the detail model's steps
      const q = (d: number, z: number, dp: number) => { const r = se(p + dp, 40 + d, 57 + d, 6); return [Math.cos(p + dp) * r, Math.sin(p + dp) * r, z + lift] as V3 }
      face(roof, [q(d0, z0, -w), q(d0, z0, w), q(d1, z1, w), q(d1, z1, -w)], [0, 0, 1])
    }
  }

  // --- The green corner towers, up to under the roof's fascia, and the north entrance block with its office
  // window bands (y2024_2: the office block's dark glazing between green ends).
  for (const t of TOWERS) prism(green, green, t, 0, 34.4)
  prism(skin, roof, NBOX, 0, Z_FACADE)
  {
    const [a, b] = [NBOX[1], NBOX[4]]
    const ya = Math.min(...NBOX.map((p) => p[1])) - 0.06
    for (const [z0, z1] of D ? [[2, 6], [8, 11.5], [13.5, 17], [19, 22.5], [24.5, 28]] : [[2, 6], [9, 14], [17, 22], [25, 29]]) {
      face(dark, [[a[0] + 1.5, ya, z0], [b[0] - 1.5, ya, z0], [b[0] - 1.5, ya, z1], [a[0] + 1.5, ya, z1]], [0, -1, 0])
    }
  }

  // --- The west office block (y2024_2, fachada: dark glazed storeys between green end frames, a green band
  // over them, the skin above). Low: two grouped bands of two storeys; detail: a panel per storey and bay.
  {
    const P0: XY = OSM_OFFICE[0], P1: XY = OSM_OFFICE[1]
    const len = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), t: XY = [(P1[0] - P0[0]) / len, (P1[1] - P0[1]) / len]
    const nn: V3 = [t[1], -t[0], 0] // outward (west, +x)
    const off = (s: number, o: number, z: number): V3 => [P0[0] + t[0] * s + nn[0] * o, P0[1] + t[1] * s + nn[1] * o, z]
    const panel = (s0: number, s1: number, z0: number, z1: number, part: Part, o = 0.12) =>
      face(part, [off(s0, o, z0), off(s1, o, z0), off(s1, o, z1), off(s0, o, z1)], nn)
    const s0 = 2.2, s1 = len - 2.2
    if (!D) {
      for (const [z0, z1] of [[9, 16.4], [17.4, 24.6]]) panel(s0, s1, z0, z1, dark)
    } else {
      const bays = 9, bw = (s1 - s0) / bays
      for (let st = 0; st < 5; st++) {
        const z0 = 8.4 + st * 3.4
        for (let b = 0; b < bays; b++) panel(s0 + b * bw + 0.35, s0 + (b + 1) * bw - 0.35, z0, z0 + 2.6, dark)
        panel(s0, s1, z0 + 2.8, z0 + 3.2, white, 0.3) // slab edge
      }
    }
    panel(0, len, OFFICE_TOP, OFFICE_TOP + 1.8, green, 0.2) // the green band over the glazing
    for (const s of [0.9, len - 0.9]) obox(green, off(s, 0.1, 0), [t[0], t[1], 0], [nn[0], nn[1], 0], 0.9, 0.7, 0, Z_FACADE - 0.4, green) // end frames
  }

  // --- The white lattice trusses over the roof's corners: each lies along its corner's diagonal, from near
  // the opening out over the green tower, a whale-backed truss in two planes (jung: seen end-on at the far
  // corner, side-on at the left one; y2024_2: its verticals and diagonals over the tower). The detail model
  // has twice the panels and ties the two planes along the bottom chord and across the top.
  for (const t of TOWERS) {
    const cx = t.reduce((s, p) => s + p[0], 0) / t.length, cy = t.reduce((s, p) => s + p[1], 0) / t.length
    const phi = Math.atan2(cy, cx)
    const dir = nrm3([Math.cos(phi), Math.sin(phi), 0]), tan: V3 = [-dir[1], dir[0], 0]
    const rI = se(phi, OPEN.a, OPEN.b, OPEN.e), rO = rayHit(BODY, phi)
    const r0 = rI + 0.35 * (rO - rI), r1 = Math.hypot(cx, cy) + 5
    const surf = (r: number) => { const f = Math.min(1, Math.max(0, (rO - 0.5 - r) / (rO - 0.5 - rI))); return roofZ(f) }
    const m = D ? 16 : 6, rise = 12, W = 3
    const chords: V3[][][] = []
    for (const w of [-W, W]) {
      const at2 = (r: number, z: number): V3 => [dir[0] * r + tan[0] * w, dir[1] * r + tan[1] * w, z]
      const top = Array.from({ length: m + 1 }, (_, i) => { const u = i / m, r = r0 + (r1 - r0) * u; return at2(r, Z_EDGE + 1 + rise * (0.4 + 0.6 * Math.min(1, u / 0.25, (1 - u) / 0.25))) })
      const bot = Array.from({ length: m + 1 }, (_, i) => { const u = i / m, r = r0 + (r1 - r0) * u; return at2(r, Math.max(surf(Math.min(r, rO)), Z_IN) + 0.6) })
      beam(white, top, D ? 1.3 : 1.6, D ? 1.5 : 1.8, tan)
      beam(white, bot, D ? 1.1 : 1.4, D ? 1.1 : 1.4, tan)
      const st = D ? 1 : 2
      for (let i = 0; i <= m; i += st) beam(white, [bot[i], top[i]], D ? 0.8 : 1.1, D ? 0.8 : 1.1, dir) // verticals
      for (let i = 0; i < m; i += st) beam(white, [i % (2 * st) ? top[i] : bot[i], i % (2 * st) ? bot[i + st] : top[i + st]], D ? 0.7 : 1.0, D ? 0.7 : 1.0, dir) // diagonals
      chords.push([top, bot])
    }
    // cross members joining the two planes along the top chord (and, in detail, the bottom chord)
    for (let i = 0; i <= m; i += 2) {
      beam(white, [chords[0][0][i], chords[1][0][i]], 0.8, 0.8, [0, 0, 1])
      if (D) beam(white, [chords[0][1][i], chords[1][1][i]], 0.6, 0.6, [0, 0, 1])
      if (D && i < m) beam(white, [chords[0][0][i], chords[1][0][i + 2]], 0.5, 0.5, [0, 0, 1])
    }
  }

  const lit = (_p: V3, nn: V3) => (nn[2] > 0.6 ? 0.1 : 0.55)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: skin, material: { ...finish('allianz-steel-skin', 0xaeb3b6, 0.6), floodlight: lit } },
    { part: roof, material: finish('allianz-roof', 0xe2e3e0) },
    { part: green, material: finish('allianz-green', 0x3f8c5e) },
    { part: seats, material: finish('allianz-seat-green', 0x3f7a52) },
    { part: dark, material: { ...PALETTE.window, color: 0x5d6b72 } },
    { part: lamp, material: FLOODLIGHT },
    { part: white, material: finish('allianz-white-steel', 0xf3f3ef) },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (process.env.DEBUG) console.log(file, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Allianz Parque', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 157, elevation: 0, height: 48.8,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('sao-paulo-allianz-parque.glb', build(LOW), 6500, 250 * 1024)
  await write('sao-paulo-allianz-parque.detail.glb', build(DETAIL), 40_000, 1536 * 1024)
}
