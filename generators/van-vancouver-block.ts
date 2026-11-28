/**
 * Vancouver Block (Parr and Fee, 1910-12), 736 Granville Street,
 * Vancouver: procedural, CC0-1.0, no textures.
 *   bun generators/van-vancouver-block.ts
 *
 * A fifteen-storey Edwardian Commercial office block: a white matte-glazed
 * terracotta front on Granville Street in the classic three parts (a tall
 * shopfront base under a suspended canopy, a plain shaft, a two-storey top
 * of caryatids under a heavy cornice), plain brick side and back walls with
 * light courts in the middle of each long side, and on the roof a
 * two-storey penthouse carrying the square clock tower with its four
 * 6.7 m clock faces, lit in neon at night.
 *
 * Map frame: x east', y north', z up, metres, turned to bearing 44.5 (the
 * downtown grid): -x is Granville Street (the front), +y towards West
 * Georgia. Anchor: the area centroid of OSM way/362303292, lng
 * -123.1185468, lat 49.2818432. Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/362303292 (Vancouver Block, 13 levels, 53 m, roof
 *    #746a68), the penthouse way/359898184 (60 m; x -13.7..-2.1), the clock
 *    tower way/359898185 (60-73 m; x -13.7..-5.3, 8.4 x 8.0 m), roof
 *    structures way/362303293 and way/362303294 (53-56 m). Granville Street
 *    on the -x side from the OSM bus stops (Granville St NB at West Georgia,
 *    SB at Robson).
 *  - Wikipedia, "Vancouver Block" (citing the owner, Equitable Real Estate,
 *    and the Canadian Register of Historic Places): 15 storeys; 265 ft
 *    (81 m) sidewalk to flagpole; four clock faces 22 ft (6.7 m) across;
 *    a 75 x 120 ft (23 x 37 m) lot; white terracotta by Gladding, McBean;
 *    a two-storey penthouse under the clock tower; the first neon-lit
 *    clock in the city.
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence - Vancouver),
 *    bldgid 145738 (shared with Vancouver Centre): the two wings' roofs
 *    50.5 and 49.6 m above a 32.5 m base. The tower is not separable in
 *    this layer, so its height is published (OSM, Wikipedia).
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - ct: kodama (Sam Bowman), "Vancouver clock tower.jpg", CC BY-SA 2.0
 *      (the top: cornice on caryatids, the set-back penthouse, the tower
 *      and its faces; the darker plain side wall).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_clock_tower.jpg
 *    - fc: Filip Conev, "Vancouver Block - 736 Granville Street,
 *      Vancouver, BC - 2012.JPG", CC BY-SA 3.0 (the whole front at night:
 *      7 bays, the neon clock).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_Block_-_736_Granville_Street,_Vancouver,_BC_-_2012.JPG
 *    - x1: Xicotencatl, "Vancouver block 01.jpg", CC BY-SA 3.0 (the base:
 *      shopfronts, the green canopy, the mezzanine band and lettering).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_block_01.jpg
 *  No lidar point cloud or aerials (Canada); no commercial imagery.
 *
 * Estimated, and doubts:
 *  - Heights over the sidewalk: the main cornice 50.5 (lidar), the
 *    penthouse 59.5 (two storeys, from ct), the tower's top 71 (scaled from
 *    ct: about 1.2 times its width over the penthouse; OSM says 73; the
 *    flagpole, not drawn, reaches the published 81 m).
 *  - The clock's centre and the tower's bands are scaled from ct against
 *    the 6.7 m faces. The hands are set at about ten past ten.
 *  - The back (Seymour lane) wall has no photo; it is drawn like the sides.
 *  - Colours: the terracotta is palette stone; the side brick a grey buff
 *    from ct (about #8d867b in shade) lifted to #ada496; the clock's rim,
 *    hands, canopy and doors one charcoal.
 *  - Night: windows glow, the clock faces glow as neon, the front is
 *    softly floodlit (fc).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, onWall, rect, walls, type XY } from './chi-aon-center'

export const BEARING = 44.5
export const ANCHOR = { lng: -123.1185468, lat: 49.2818432 }
/** The sidewalk over y = 0: the map's lowest ground under the footprint (30.35 m, the Granville curb) lies about 1.8 m under the floor (terrain.ts check; lidar base 32.5). */
const G = 1.8
const z = (hs: number) => G + hs

const FX = -19.1, BX = 19.2, SY = -11.6, NY = 11.5 // front, back, the long sides
const RING: XY[] = [[FX, SY], [-7.5, SY], [-7.5, -7.5], [9.5, -7.5], [9.5, SY], [BX, SY], [BX, NY], [9.3, NY], [9.3, 7.6], [-7.4, 7.6], [-7.4, NY], [FX, NY]]
const ROOF = 50.5, PH = 59.5, TOP = 71.0

function build() {
  const terra = new Part(), brick = new Part(), win = new Part(), roof = new Part(), neon = new Part(), iron = new Part()

  // ---- the main block: terracotta front, brick elsewhere ---------------------------
  for (let i = 0; i < RING.length; i++) {
    const a = RING[i], b = RING[(i + 1) % RING.length]
    const p = a[0] === FX && b[0] === FX ? terra : brick
    p.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], z(ROOF)], [a[0], a[1], z(ROOF)])
  }
  cap(roof, RING, z(ROOF))
  // the front wing's heavy cornice, wrapping 3 m onto the sides (ct)
  block(terra, terra, rect(FX - 1.0, SY - 0.8, FX + 3.0, NY + 0.8), z(ROOF) - 1.8, z(ROOF) + 0.5, 0.4)
  // the band over the mezzanine, with the lettering band (x1)
  block(terra, terra, rect(FX - 0.5, SY - 0.3, FX + 1.0, NY + 0.3), z(8.4), z(9.4), 0.2)
  block(terra, terra, rect(FX - 0.35, SY - 0.2, FX + 1.0, NY + 0.2), z(43.0), z(43.8), 0.15) // the course under the top

  // ---- windows ------------------------------------------------------------------------
  const front = onWall([FX, NY], [FX, SY]) // seen from Granville, left to right is +y to -y
  const W = NY - SY, NB = 7, pitch = (W - 1.6) / NB
  for (let k = 0; k < NB; k++) {
    const s0 = 0.8 + k * pitch + 0.5, s1 = 0.8 + (k + 1) * pitch - 0.5
    // shopfronts and the mezzanine glazing over the canopy
    win.quad(front.P(s0, z(0.4), 0.05), front.P(s1, z(0.4), 0.05), front.P(s1, z(4.2), 0.05), front.P(s0, z(4.2), 0.05))
    win.quad(front.P(s0, z(5.0), 0.05), front.P(s1, z(5.0), 0.05), front.P(s1, z(7.8), 0.05), front.P(s0, z(7.8), 0.05))
    // the third floor under the lettering's band, then the shaft in groups of three storeys, then the top two
    const bandsF: [number, number][] = [[10.2, 12.8], [14.0, 20.0], [21.2, 27.2], [28.4, 34.4], [35.6, 41.6], [44.6, 48.4]]
    for (const [a, b] of bandsF) win.quad(front.P(s0 - 0.1, z(a), 0.05), front.P(s1 + 0.1, z(a), 0.05), front.P(s1 + 0.1, z(b), 0.05), front.P(s0 - 0.1, z(b), 0.05))
  }
  // the main door in the middle bay, in charcoal (x1)
  {
    const s0 = 0.8 + 3 * pitch + 0.7, s1 = 0.8 + 4 * pitch - 0.7
    iron.quad(front.P(s0, z(0), 0.08), front.P(s1, z(0), 0.08), front.P(s1, z(3.0), 0.08), front.P(s0, z(3.0), 0.08))
  }
  // the suspended canopy over the shopfronts
  block(iron, iron, rect(FX - 1.8, SY + 0.6, FX, NY - 0.6), z(4.3), z(4.7), 0)

  // brick walls: punched windows grouped two storeys to a panel, on every face long enough
  const bandsS: [number, number][] = [[3.6, 9.2], [10.6, 16.3], [17.6, 23.3], [24.6, 30.3], [31.6, 37.3], [38.6, 44.3], [45.6, 48.6]]
  for (let i = 0; i < RING.length; i++) {
    const a = RING[i], b = RING[(i + 1) % RING.length]
    if (a[0] === FX && b[0] === FX) continue
    const { L, P } = onWall(a, b)
    if (L < 6) continue
    const n = Math.max(1, Math.round((L - 1.6) / 3.3)), pt = (L - 1.6) / n
    for (let k = 0; k < n; k++) {
      const s0 = 0.8 + k * pt + 0.5, s1 = 0.8 + (k + 1) * pt - 0.5
      for (const [p, q] of bandsS) win.quad(P(s0, z(p), 0.05), P(s1, z(p), 0.05), P(s1, z(q), 0.05), P(s0, z(q), 0.05))
    }
  }

  // ---- the penthouse and the clock tower -------------------------------------------
  const PHR = rect(-13.7, -7.5, -2.1, 7.8)
  block(terra, roof, PHR, z(ROOF), z(PH) - 0.6, 0)
  block(terra, terra, rect(-14.1, -7.9, -1.7, 8.2), z(PH) - 0.8, z(PH), 0.25)
  for (let i = 0; i < 4; i++) {
    const a = PHR[i], b = PHR[(i + 1) % 4], { L, P } = onWall(a, b), n = Math.round(L / 3.2)
    for (let k = 0; k < n; k++) {
      const s0 = k * L / n + 0.7, s1 = (k + 1) * L / n - 0.7
      win.quad(P(s0, z(ROOF + 1.0), 0.05), P(s1, z(ROOF + 1.0), 0.05), P(s1, z(PH - 1.6), 0.05), P(s0, z(PH - 1.6), 0.05))
    }
  }
  const TC: XY = [-9.5, 0.1], TH = 4.1 // the tower's centre and half-width
  const TR = rect(TC[0] - TH, TC[1] - TH, TC[0] + TH, TC[1] + TH)
  walls(terra, TR, z(PH), z(TOP - 2.2))
  block(terra, terra, rect(TC[0] - TH - 0.5, TC[1] - TH - 0.5, TC[0] + TH + 0.5, TC[1] + TH + 0.5), z(TOP - 2.2), z(TOP - 0.6), 0.3)
  block(terra, roof, rect(TC[0] - TH + 0.2, TC[1] - TH + 0.2, TC[0] + TH - 0.2, TC[1] + TH - 0.2), z(TOP - 0.6), z(TOP), 0.2)
  // the clock faces: a charcoal rim, the face (neon at night), hands at ten past ten
  const CZ = z(PH + 4.9), R = 3.35, SEG = 20
  const disc = (p: Part, P: (s: number, zz: number, out?: number) => V3, r: number, out: number) => {
    for (let k = 0; k < SEG; k++) {
      const t0 = (k / SEG) * 2 * Math.PI, t1 = ((k + 1) / SEG) * 2 * Math.PI
      p.tri(P(TH, CZ, out), P(TH + r * Math.cos(t0), CZ + r * Math.sin(t0), out), P(TH + r * Math.cos(t1), CZ + r * Math.sin(t1), out))
    }
  }
  const hand = (P: (s: number, zz: number, out?: number) => V3, ang: number, len: number, w: number) => {
    // ang measured clockwise from 12 o'clock, as seen from outside
    const dx = Math.sin(ang), dz = Math.cos(ang), nx = dz, nz = -dx
    const o = 0.16
    iron.quad(P(TH - nx * w - dx * 0.4, CZ - nz * w - dz * 0.4, o), P(TH + nx * w - dx * 0.4, CZ + nz * w - dz * 0.4, o), P(TH + nx * w + dx * len, CZ + nz * w + dz * len, o), P(TH - nx * w + dx * len, CZ - nz * w + dz * len, o))
  }
  for (let i = 0; i < 4; i++) {
    const a = TR[i], b = TR[(i + 1) % 4], { P } = onWall(a, b)
    disc(iron, P, R + 0.3, 0.06)
    disc(neon, P, R - 0.1, 0.11)
    hand(P, (10 / 12) * 2 * Math.PI + (10 / 60) * (Math.PI / 6), 2.0, 0.2) // hour
    hand(P, (10 / 60) * 2 * Math.PI, 2.9, 0.14) // minute
  }
  // terracotta corner piers framing the faces
  for (const [cx, cy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const x = TC[0] + cx * (TH - 0.35), y = TC[1] + cy * (TH - 0.35)
    block(terra, null, rect(x - 0.55, y - 0.55, x + 0.55, y + 0.55), z(PH), z(TOP - 2.2), 0)
  }

  const flood = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[0] < FX + 0.5 && n[0] < -0.5 ? 0.5 : 0.25)
  return [
    { part: terra, material: { ...PALETTE.stone, floodlight: flood } as MaterialSpec },
    { part: brick, material: finish('vb-brick', 0xada496) as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: roof, material: PALETTE.roof as MaterialSpec },
    { part: neon, material: finish('neon-vb-clock', 0xf1ecdc) as MaterialSpec },
    { part: iron, material: finish('vb-iron', 0x4a4f57) as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Vancouver Block', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-vancouver-block.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
