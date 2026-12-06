/**
 * Hyatt Regency Waikiki Beach Resort and Spa, 2424 Kalākaua Avenue,
 * Waikīkī, Honolulu (1976; Lawton & Umemura with Wimberly, Whisenand,
 * Allison, Tong & Goo) — original procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-hyatt-regency-waikiki.ts
 * writes models/hnl-hyatt-regency-waikiki.glb and .detail.glb.
 *
 * One model: the two octagonal towers (Ewa and Diamond Head) stand on one
 * podium and meet only through it, above ground, so they stay together.
 *
 * Frame: x along Kalākaua Avenue (bearing 138, toward Diamond Head), y mauka
 * (bearing 48); catalog bearing 48. The avenue and the beach are -y.
 * Anchor = area centroid of OSM way/49289160: -157.8251801, 21.2761744.
 *
 * Identity, in order: the twin cream octagonal towers, about 100 m apart,
 * each with flat solid piers folded round its eight corners and stacked
 * balconies (white slab edges over dark glass) on every face; the crown, a
 * canted fascia under a recessed top storey and a deep top band; the low
 * podium filling the block between them with the Pualeilani atrium, an
 * open octagonal well ringed by a glazed space-frame drum; the shopfronts
 * and white tent canopies on Kalākaua.
 *
 * Evidence
 * - OSM way/49289160 (outline, 37 levels, white) and its parts way/49266550
 *   and way/49266551 (the towers, 36 levels from level 3), way/372459976
 *   (podium, 3 levels, height 14), way/1114733031 and way/1114733032
 *   (2 levels). The outline agrees with the lidar to about 1 m; the tower
 *   octagons are drawn 3 m too close together and 3 m too far makai, so the
 *   towers follow the lidar.
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020 collection), 1 m
 *   grid, read in this frame. Base: the lowest ground at the footprint, the
 *   mauka (Koa Avenue) side, NAVD88 2.1 m (z = 0); Kalākaua lies 1.3 m
 *   higher. Measured above z = 0: tower centres x = -50 and +50, y = 0,
 *   octagons about 41 m across the flats, roofs 108.0, crown band 109.9,
 *   a plant room on each roof (x c-5.5..c+2.5, y -3..20) 117.0; the atrium
 *   hall x -26..25, y 9..21, 24.4, and the atrium ring (octagon about 20 m
 *   across, centred x -3, y -1) 30.2 with open ground inside; the podium
 *   deck round the towers 13.8 (x -73..73, y -20.5..21) and a strip in
 *   front of the atrium (y -15..-8); the rest of the block 9.0.
 * - Published: two 40-storey towers, 1,230 rooms (OSM; Wikipedia "Hyatt
 *   Regency Waikiki"); opened 1976.
 * - Colours sampled from sunlit photos: tower piers #d1c0a4 to #ddceb3
 *   (Prayitno 15663814915, sun), drawn #dccdb2; slab edges a paler cream
 *   #efe7d6; the recess behind the balconies dark (#444839 in shade).
 *
 * Photos (evidence):
 *  - Hyatt Regency Waikiki Resort (15452979768), (15653807171),
 *    Hyatt Regecy Waikiki Resort (15656053131), Hyatt Regency Waikiki Beach
 *    Resort (15663814915), Prayitno, CC BY 2.0 (the Diamond Head tower from
 *    Kalākaua; the atrium drum; the two towers from the avenue)
 *    https://commons.wikimedia.org/wiki/File:Hyatt_Regency_Waikiki_Resort_(15452979768).jpg
 *    https://commons.wikimedia.org/wiki/File:Hyatt_Regency_Waikiki_Resort_(15653807171).jpg
 *    https://commons.wikimedia.org/wiki/File:Hyatt_Regecy_Waikiki_Resort_(15656053131).jpg
 *    https://commons.wikimedia.org/wiki/File:Hyatt_Regency_Waikiki_Beach_Resort_(15663814915).jpg
 *  - Rainbow Hyatt Regency Waikiki.jpg, Fjmustak, CC BY-SA 4.0 (both
 *    towers from the beach; the crown)
 *    https://commons.wikimedia.org/wiki/File:Rainbow_Hyatt_Regency_Waikiki.jpg
 *  - Hyatt Regency Waikiki in Honolulu, Hawaii.jpg, Chris Rycroft, CC BY 2.0
 *    (the Diamond Head tower and podium from the avenue)
 *    https://commons.wikimedia.org/wiki/File:Hyatt_Regency_Waikiki_in_Honolulu,_Hawaii.jpg
 *  - 2021-10-12 06 23 28 View of the Diamond Head Tower ..., 2021-10-12
 *    09 26 38 View northeast from the beach toward the Diamond Head Tower
 *    ..., Famartin, CC BY-SA 4.0 (the faces, piers and crown)
 *    https://commons.wikimedia.org/wiki/File:2021-10-12_06_23_28_View_of_the_Diamond_Head_Tower_of_the_Hyatt_Regency_Waikiki_Resort_and_Spa_in_Waikiki,_Honolulu,_Oahu,_Hawaii.jpg
 *    https://commons.wikimedia.org/wiki/File:2021-10-12_09_26_38_View_northeast_from_the_beach_toward_the_Diamond_Head_Tower_of_the_Hyatt_Regency_Waikiki_Resort_and_Spa_in_Waikiki,_Honolulu,_Oahu,_Hawaii.jpg
 *  - Hyatt Regency (ハイアット リージェンシー) - panoramio - Mitsu.jpg and
 *    - panoramio.jpg, Mitsu, CC BY 3.0 (the atrium from a tower, at night;
 *    a tower from below)
 *    https://commons.wikimedia.org/wiki/File:Hyatt_Regency(ハイアット_リージェンシー)_-_panoramio_-_Mitsu.jpg
 *    https://commons.wikimedia.org/wiki/File:Hyatt_Regency(ハイアット_リージェンシー)_-_panoramio.jpg
 * No commercial imagery.
 *
 * Estimated: storey height 2.75 m (31 balcony storeys from 14.6 m, the
 * top storey and crown above) from the lidar roof and the photo counts;
 * pier width (1.8 m each side of a corner), balcony depth (1.6 m) and the
 * crown profile from the photos; the atrium drum's glazing band height.
 *
 * Low model: both towers with their bold corner piers (the fins only in
 * detail, so the recess runs unbroken between the piers), and
 * continuous white balcony bands (two storeys to a band, so the faces read
 * as stripes at 200 and 80 px) over the dark recess; the crown and plant rooms; the podium levels, the
 * atrium hall, well and glazed drum; shopfront and window bands; the tents.
 * Detail model adds: a band per storey (slab edge and balustrade) with its
 * soffit, the posts of the
 * top-storey loggia, shopfront bays, the drum's mullions and posts, the
 * lower tower windows.
 * Left out: the pools and planting on the podium deck, signs, the
 * waterfall inside the atrium, railings' glass.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, box, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-hyatt-regency-waikiki'
const ANCHOR: [number, number] = [21.2761744, -157.8251801]
const BEARING = 48.0

export type M = { wall: Part; trim: Part; roof: Part; win: Part; glass: Part; door: Part }
const mats = (): M => ({ wall: new Part(), trim: new Part(), roof: new Part(), win: new Part(), glass: new Part(), door: new Part() })

/** Vertices of a convex polygon given by face normals (angles) and apothems, each offset outward by d. */
export function polyByFaces(cx: number, cy: number, phis: number[], aps: number[], d = 0): XY[] {
  const out: XY[] = []
  for (let i = 0; i < phis.length; i++) {
    const j = (i + 1) % phis.length
    const [a1, b1, c1] = [Math.cos(phis[i]), Math.sin(phis[i]), aps[i] + d]
    const [a2, b2, c2] = [Math.cos(phis[j]), Math.sin(phis[j]), aps[j] + d]
    const det = a1 * b2 - a2 * b1
    out.push([cx + (c1 * b2 - c2 * b1) / det, cy + (a1 * c2 - a2 * c1) / det])
  }
  return out // out[i] is the vertex between face i and face i+1
}

// ---- towers -----------------------------------------------------------------
const R = 20.5, A = 7.7 // apothem of the axis faces; half length of the axis faces
const PW = 1.8, BD = 1.6, PO = 0.25 // pier width each side of a corner, balcony depth, pier projection
const Z0 = 14.6, FL = 2.75, NF = 31
const TOV = 1.1
const ZC = 98.3, ZL = 101.8, ZF = 106.3, ZT = 109.9, ROOF = 108.0, MECH = 117.0
const deg = Math.PI / 180
const PHI = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => i * 45 * deg)
const AP = PHI.map((_, i) => (i % 2 === 0 ? R : (R + A) / Math.SQRT2))

function tower(m: M, cx: number, cy: number, det: boolean) {
  const V = polyByFaces(cx, cy, PHI, AP)
  const ext = PO * Math.tan(22.5 * deg)
  for (let i = 0; i < 8; i++) {
    const a = V[(i + 7) % 8], b = V[i]
    const u: XY = [(b[0] - a[0]), (b[1] - a[1])]
    const L = Math.hypot(u[0], u[1]); u[0] /= L; u[1] /= L
    const f: F = frame([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u)
    // frame() puts n on the right of u; the ring is counter-clockwise, so that is outward
    const h = L / 2, hs = h - PW, hw = h + ext
    const q = (s0: number, s1: number, o: number, z0: number, z1: number, p: Part) => face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
    const zb = Z0 - 0.6
    // the plain base inside and above the podium
    q(-hw, hw, PO, 0, zb, m.wall)
    if (det) for (let k = 0; k < 3; k++) q(-hs + 0.6, hs - 0.6, PO + 0.04, 1.2 + k * 4.2, 3.4 + k * 4.2, m.win)
    if (i === 6) q(-4, 4, PO + 0.08, 0, 3.6, m.door) // lobby doors in the notch on Kalakaua
    // piers: folded round each corner, full height to the top band
    q(-hw, -hs, PO, zb, ZF, m.wall)
    q(hs, hw, PO, zb, ZF, m.wall)
    face(m.wall, [P(f, -hs, -BD, zb), P(f, -hs, PO, zb), P(f, -hs, PO, ZF), P(f, -hs, -BD, ZF)], N(f, 1, 0, 0))
    face(m.wall, [P(f, hs, -BD, zb), P(f, hs, PO, zb), P(f, hs, PO, ZF), P(f, hs, -BD, ZF)], N(f, -1, 0, 0))
    // the ledge at the foot of the recess and the dark glass wall behind the balconies
    face(m.wall, [P(f, -hs, -BD, zb), P(f, hs, -BD, zb), P(f, hs, PO, zb), P(f, -hs, PO, zb)], [0, 0, 1])
    q(-hs, hs, -BD, zb, ZF, m.win)
    // balconies: slab edge and floor on every storey
    // continuous white bands over the dark recess: per storey in detail (slab
    // edge and balustrade), two storeys to a band in the low model so the face
    // reads as stripes, not a dot grid, at 200 and 80 px
    if (det) for (let k = 0; k < NF; k++) {
      const z = Z0 + k * FL
      fbox(m.trim, f, -hs, hs, -BD, 0, z - 0.4, z + 0.8, 'lr')
    }
    else for (let k = 0; k < NF; k += 2) {
      const z = Z0 + k * FL
      fbox(m.trim, f, -hs, hs, -BD, 0, z - 0.4, z + 1.0, 'lrbk')
    }
    // fins between the balcony stacks: one on the axis faces, two on the diagonals
    // low: no fins, so the dark recess runs unbroken between the corner piers and
    // the face reads as stripes at 200 and 80 px; the detail model has them
    const nf = !det ? 0 : i % 2 === 0 ? 1 : 2
    for (let j = 1; j <= nf; j++) {
      const s = -hs + (2 * hs * j) / (nf + 1)
      fbox(m.wall, f, s - 0.35, s + 0.35, -BD, PO - 0.08, zb, ZC, 'kb')
    }
    // crown: canted fascia, loggia ledge, top band
    face(m.wall, [P(f, -hs, -0.9, ZC), P(f, hs, -0.9, ZC), P(f, hs, PO, ZL), P(f, -hs, PO, ZL)], N(f, 0, 0.95, 0.3))
    face(m.wall, [P(f, -hs, -BD, ZC), P(f, hs, -BD, ZC), P(f, hs, -0.9, ZC), P(f, -hs, -0.9, ZC)], [0, 0, -1])
    face(m.wall, [P(f, -hs, -BD, ZL), P(f, hs, -BD, ZL), P(f, hs, PO, ZL), P(f, -hs, PO, ZL)], [0, 0, 1])
    face(m.trim, [P(f, -hs, -BD, ZF), P(f, hs, -BD, ZF), P(f, hs, PO, ZF), P(f, -hs, PO, ZF)], [0, 0, -1])
    if (det) for (let j = 1; j < 4; j++) {
      const s = -hs + (2 * hs * j) / 4
      fbox(m.wall, f, s - 0.25, s + 0.25, -BD, -0.2, ZL, ZF, 'kbt')
    }
  }
  // roof inside the top band, with the parapet's inner face and coping
  // the deep top band, overhanging the piers by a metre
  const Vp = polyByFaces(cx, cy, PHI, AP, PO)
  const Vo = polyByFaces(cx, cy, PHI, AP, TOV)
  walls(m.wall, Vo, ZF, ZT)
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    face(m.trim, [[Vp[i][0], Vp[i][1], ZF], [Vp[j][0], Vp[j][1], ZF], [Vo[j][0], Vo[j][1], ZF], [Vo[i][0], Vo[i][1], ZF]], [0, 0, -1])
  }
  const Vi = polyByFaces(cx, cy, PHI, AP, -0.4)
  cap(m.roof, Vi, ROOF)
  walls(m.wall, [...Vi].reverse(), ROOF, ZT)
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    face(m.trim, [[Vo[i][0], Vo[i][1], ZT], [Vo[j][0], Vo[j][1], ZT], [Vi[j][0], Vi[j][1], ZT], [Vi[i][0], Vi[i][1], ZT]], [0, 0, 1])
  }
  // plant room on the mauka half of the roof
  box(m.wall, cx - 5.5, cx + 2.5, cy - 3, cy + 20, ROOF, MECH - 0.6)
  box(m.trim, cx - 5.7, cx + 2.7, cy - 3.2, cy + 20.2, MECH - 0.6, MECH, 'b')
}

// ---- podium -----------------------------------------------------------------
const PODIUM = 9.0, DECK = 13.8, HALL = 24.4, RING = 30.2
const AC: XY = [-3, -1], AR = 10 // atrium centre and apothem
const ya = (x: number) => 29.7 + ((x + 65.1) * -2.3) / 134.8 // mauka edge of the outline
const OUT: XY[] = [
  [-67.6, -30.1], [-56, -30], [-56, -19], [-44, -19], [-44, -30], [44, -30], [44, -19], [56, -19], [56, -30],
  [65.8, -29.7], [74.9, -22.9], [77.2, 20.4], [69.7, 27.4], [-65.1, 29.7], [-74.1, 20.6], [-76.8, -19.6],
]
const XW = -26, XE = 25

function ringPanels(p: Part, r: XY[], z0: number, z1: number, o: number, minL: number, bay = 0, gap = 0.8) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < minL) continue
    const f = frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L])
    if (!bay) { face(p, [P(f, 1, o, z0), P(f, L - 1, o, z0), P(f, L - 1, o, z1), P(f, 1, o, z1)], N(f, 0, 1, 0)); continue }
    const n = Math.max(1, Math.round((L - 2) / bay)), w = (L - 2) / n
    for (let k = 0; k < n; k++) {
      const s0 = 1 + k * w + gap / 2, s1 = 1 + (k + 1) * w - gap / 2
      face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
    }
  }
}
/** Where a band along edge i of a counter-clockwise ring should end: past a
 * convex corner by d, short of a concave one by d, so no end face lies in
 * the neighbouring wall's plane. */
function bandEnds(r: XY[], i: number, L: number, d: number): [number, number] {
  const n = r.length, a = r[i], b = r[(i + 1) % n]
  const turn = (p: XY, q: XY, t: XY) => (q[0] - p[0]) * (t[1] - q[1]) - (q[1] - p[1]) * (t[0] - q[0]) > 0
  return [turn(r[(i - 1 + n) % n], a, b) ? -d : d, turn(a, b, r[(i + 2) % n]) ? L + d : L - d]
}
/** A flat roof from a counter-clockwise ring, with a coping band round its edge. */
function deck(m: M, r: XY[], z0: number, z1: number, det: boolean) {
  walls(m.wall, r, z0, z1)
  cap(m.roof, r, z1)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const f = frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L])
    const [e0, e1] = bandEnds(r, i, L, 0.3)
    fbox(m.trim, f, e0, e1, -0.25, 0.1, z1 - 0.5, z1 + 0.35, det ? 'b' : 'bk')
  }
}

function podium(m: M, det: boolean) {
  // the block: walls, shopfronts and the upper window band
  walls(m.wall, OUT, 0, PODIUM)
  for (let i = 0; i < OUT.length; i++) {
    const a = OUT[i], b = OUT[(i + 1) % OUT.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const f = frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L])
    const [e0, e1] = bandEnds(OUT, i, L, 0.3), [c0, c1] = bandEnds(OUT, i, L, 0.6)
    fbox(m.trim, f, e0, e1, -0.3, 0.12, PODIUM - 0.6, PODIUM + 0.3, det ? 'b' : 'bk')
    fbox(m.trim, f, c0, c1, -0.3, 0.5, 4.2, 4.6, det ? '' : 'k')
  }
  ringPanels(m.win, OUT, 0.4, 3.9, 0.05, 6, det ? 6 : 0)
  ringPanels(m.win, OUT, 5.4, 7.8, 0.05, 6, det ? 3 : 0, 0.3)
  // entrances: the atrium doors on Kalākaua and the lobby doors at each corner
  const fK = frame([-67.6, -30.1], [1, 0])
  for (const [s0, s1] of [[58.6, 68.6]]) face(m.door, [P(fK, s0, 0.08, 0), P(fK, s1, 0.08, 0), P(fK, s1, 0.08, 3.6), P(fK, s0, 0.08, 3.6)], [0, -1, 0])
  // roof of the block in three pieces, the middle one round the atrium well
  const yw = ya(XW), ye = ya(XE)
  cap(m.roof, [[XW, -30], [XW, yw], [-65.1, 29.7], [-74.1, 20.6], [-76.8, -19.6], [-67.6, -30.1], [-56, -30], [-56, -19], [-44, -19], [-44, -30]], PODIUM)
  cap(m.roof, [[XE, -30], [44, -30], [44, -19], [56, -19], [56, -30], [65.8, -29.7], [74.9, -22.9], [77.2, 20.4], [69.7, 27.4], [XE, ye]], PODIUM)
  const oc = polyByFaces(AC[0], AC[1], PHI, PHI.map(() => AR)) // oc[i] between face i and i+1
  const [x0, x1, y0] = [XW, XE, -30]
  const cx = AC[0], cy = AC[1], t = AR * Math.tan(22.5 * deg)
  const pieces: XY[][] = [
    [[cx + AR, cy - t], [x1, cy - t], [x1, cy + t], [cx + AR, cy + t]], // east strip
    [[cx + AR, cy + t], [x1, cy + t], [x1, ye], [cx + t, ye], [cx + t, cy + AR]], // north-east
    [[cx - t, cy + AR], [cx + t, cy + AR], [cx + t, ya(cx)], [cx - t, ya(cx)]], // north strip
    [[cx - AR, cy + t], [cx - t, cy + AR], [cx - t, ya(cx)], [x0, yw], [x0, cy + t]], // north-west
    [[x0, cy - t], [cx - AR, cy - t], [cx - AR, cy + t], [x0, cy + t]], // west strip
    [[x0, y0], [cx - t, y0], [cx - t, cy - AR], [cx - AR, cy - t], [x0, cy - t]], // south-west
    [[cx - t, y0], [cx + t, y0], [cx + t, cy - AR], [cx - t, cy - AR]], // south strip
    [[cx + t, y0], [x1, y0], [x1, cy - t], [cx + AR, cy - t], [cx + t, cy - AR]], // south-east
  ]
  for (const pc of pieces) cap(m.roof, pc, PODIUM)
  // the atrium well: inner walls down to the ground court
  walls(m.wall, [...oc].reverse(), 0, PODIUM)
  // deck round the towers and the strip in front of the atrium
  deck(m, [[-73, -20.5], [XW, -20.5], [XW, 21], [-73, 21]], PODIUM, DECK, det)
  deck(m, [[XE, -20.5], [73, -20.5], [73, 21], [XE, 21]], PODIUM, DECK, det)
  deck(m, [[XW, -15], [-11, -15], [-11, -8], [XW, -8]], PODIUM, DECK, det)
  deck(m, [[5, -15], [XE, -15], [XE, -8], [5, -8]], PODIUM, DECK, det)
  // atrium hall on the mauka side of the well
  const hall: XY[] = [[XW, cy + AR], [XE, cy + AR], [XE, 21], [XW, 21]]
  deck(m, hall, PODIUM, HALL, det)
  ringPanels(m.win, hall, 12, 22.5, 0.05, 6, det ? 4 : 0, 0.5)
  // the glazed drum over the well: posts, a glass band and the ring truss
  const ot = polyByFaces(cx, cy, PHI, PHI.map(() => AR + 0.3))
  for (let i = 0; i < 8; i++) {
    const a = ot[(i + 7) % 8], b = ot[i]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const f = frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L])
    face(m.glass, [P(f, 0, 0, HALL), P(f, L, 0, HALL), P(f, L, -0.6, RING - 1.4), P(f, 0, -0.6, RING - 1.4)], N(f, 0, 1, 0.3))
    fbox(m.trim, f, 0, L, -1.0, 0.1, RING - 1.4, RING, det ? '' : 'b')
    fbox(m.trim, f, -0.3, 0.3, -0.6, 0, PODIUM, HALL, 'bt')
    if (det) for (let k = 1; k < 4; k++) fbox(m.trim, f, (L * k) / 4 - 0.08, (L * k) / 4 + 0.08, -0.6, 0.06, HALL, RING - 1.4, 'bt')
    if (det) fbox(m.trim, f, 0, L, -0.5, 0.1, HALL - 0.6, HALL, '')
  }
  if (det) {
    // trusses across the drum
    for (const [p, q] of [[0, 4], [2, 6]]) {
      const a = ot[p], b = ot[q]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const f = frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L])
      fbox(m.trim, f, 0, L, -0.2, 0.2, RING - 0.8, RING - 0.3, '')
    }
  }
  // white tent canopies on the deck at the tower feet on Kalākaua
  for (const [tx, ty] of [[-63.5, -25.5], [63.5, -25.5], [-36.5, -25.5], [36.5, -25.5]]) {
    const r = 3.4, zt = PODIUM + (det ? 4.4 : 2.6), zb = PODIUM + (det ? 2.0 : 0.05)
    const c: V3 = [tx, ty, zt]
    const sq: V3[] = [[tx - r, ty - r, zb], [tx + r, ty - r, zb], [tx + r, ty + r, zb], [tx - r, ty + r, zb]]
    for (let k = 0; k < 4; k++) m.trim.tri(sq[k], sq[(k + 1) % 4], c)
    if (det) for (const [px, py] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) fbox(m.trim, frame([tx + px * r, ty + py * r], [1, 0]), -0.1, 0.1, -0.1, 0.1, PODIUM, zb, 'b')
  }
}

function build(det: boolean): M {
  const m = mats()
  podium(m, det)
  tower(m, -50, 0, det)
  tower(m, 50, 0, det)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.wall, material: finish('hyatt-cream', 0xdccdb2) },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xefe7d6 } },
    { part: m.roof, material: { ...PALETTE.roof, color: 0xc4c0b4 } },
    { part: m.win, material: PALETTE.window },
    { part: m.glass, material: PALETTE.glass },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Hyatt Regency Waikiki Beach', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MECH })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
