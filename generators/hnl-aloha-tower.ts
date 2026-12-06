/**
 * Aloha Tower, Pier 9, Honolulu Harbor (1926; Arthur L. Reynolds; NRHP
 * 76000660) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-aloha-tower.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the tower's own axes: catalog bearing 333.45 (the
 * OSM outline's sides run at 153.3 / 333.3 and 63.6 / 243.6 degrees). The
 * tower is square and its four faces are alike, so the model is drawn with
 * four-fold symmetry; only the signal yard on the mast is turned to its own
 * line. Anchor = centroid of the OSM outline way/61956192: -157.8660115,
 * 21.3070596.
 *
 * Identity, in order: the slim square cream shaft with broad corner piers
 * and a recessed centre bay of three vertical window strips (khaki
 * spandrels); the clock on each face high on the shaft; the "ALOHA" band
 * under the projecting observation balcony; the crown: four corner turrets
 * with slit windows and round beehive caps, the observation loggia between
 * them, the grey bell dome with a tall gabled dormer on each face, the green
 * copper lantern and the signal mast with its long yard; the cruciform base
 * with a big round arch on each arm (glazed fanlight, the "ALOHA" panel and
 * the walk-through passage), its bracketed cornice and roof terrace, and the
 * stepped feet of the corner piers over the terrace.
 *
 * Evidence
 * - OSM way/61956192 (building=lighthouse, height=56): 12.8 x 12.0 m, the
 *   shaft's footprint. OSM maps no outline for the base's four arms; they
 *   reach 3 m out past it over open plaza (the Marketplace buildings are
 *   16 m and more away, separate, and not modelled).
 * - Lidar: NOAA HI_NOAAMauiOahu_2_B20 (flown 2020), 0.5 m grid
 *   (tools/lidar.py), read in the model frame. The lidar tower sits about
 *   2.3 m east-north-east and 1.5 m south-south-east of the OSM outline in
 *   the model frame; the model follows OSM. Measured above the plaza:
 *   base-arm roof terrace 10.6 m and its parapet 11.7 m; the arms 12 m wide,
 *   reaching about 3.5 m past the shaft (the corners between them are open
 *   ground, confirming the cruciform plan); the corner-pier feet 14.4-15.1;
 *   the shaft about 11 m across under a 42.0-42.5 m balcony rim; the crown
 *   roof 45.2, turret caps about 49, the dome and lantern to 57.5; the mast's
 *   yard at 64-66 m (a line of cells about 20 degrees off the model's y
 *   axis) and the mast top 67.4 m.
 * - Published: 184 ft (56 m), ten storeys, a 40 ft flag mast (Wikipedia
 *   "Aloha Tower"); four bronze clock faces 12 ft across and a cruciform
 *   base with four large arched entries (Hawaii SHPD summary, via search
 *   results; the PDF itself could not be read here).
 * - Photo proportions (Spragg's distant view at 15.8 px/m, calibrated on
 *   the lidar's 42 m balcony and 57.5 m lantern top): clock centre 37.4 m,
 *   dial with ring 4.3 m across; ALOHA band 40.8-41.8; loggia cornice 45;
 *   turret cap 49.5; dormer apex 52.9; dome top 55.4; lantern 55.4-57.5.
 *   Arjunkrsen's square-on view: the centre bay about 4.1 m of the face, the
 *   clock panel 5 m, three strips with six storeys of windows. MPSharwood's
 *   square-on view of the base: passage 3.3 m high, the ALOHA panel
 *   4.8-6.2, the fanlight 4.6 m wide springing at about 6.8 m.
 * - Colours from the daylight photos: shaft cream #ece5cc, base a greyer
 *   greige #d4cebb, spandrels khaki #bdb98e, dome lead grey with a green
 *   cast #848c89, lantern, letters, glazing bars and railings copper green
 *   (drawn #5e9e8e). The dial is drawn as a window: it is lit at night.
 * - Terrain (Mapterhorn z15): flat plaza, 0.8 m across the box. elevation 0.
 *
 * Photos (all evidence):
 *  - Aloha Tower Honolulu. (10754440616).jpg, Bernard Spragg. NZ, CC0
 *    https://commons.wikimedia.org/wiki/File:Aloha_Tower_Honolulu._(10754440616).jpg
 *  - Aloha Tower.JPG, Arjunkrsen, CC BY-SA 3.0 (square on, base to mast)
 *    https://commons.wikimedia.org/wiki/File:Aloha_Tower.JPG
 *  - Aloha Tower, Honolulu.jpg and Aloha Tower (closeup), Honolulu.jpg,
 *    MPSharwood, CC BY-SA 4.0 (the palm walk front; the arch close up)
 *    https://commons.wikimedia.org/wiki/File:Aloha_Tower,_Honolulu.jpg
 *    https://commons.wikimedia.org/wiki/File:Aloha_Tower_(closeup),_Honolulu.jpg
 *  - Aloha Tower Honolulu.jpg, Tyler Lahti, CC BY-SA 4.0 (base, looking up)
 *    https://commons.wikimedia.org/wiki/File:Aloha_Tower_Honolulu.jpg
 *  - Aloha Tower 43.jpg, Gillfoto, CC BY-SA 3.0 (corner; two arms, terrace)
 *    https://commons.wikimedia.org/wiki/File:Aloha_Tower_43.jpg
 *  - HI Honolulu Aloha Tower1-3.jpg, PaulT (Gunther Tschuch), CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:HI_Honolulu_Aloha_Tower2.jpg
 *    https://commons.wikimedia.org/wiki/File:HI_Honolulu_Aloha_Tower3.jpg
 *  - Aloha Tower, early AM.jpg, Daklub, CC BY-SA 4.0 (night: floodlit
 *    shaft and crown, lit clock and windows)
 *    https://commons.wikimedia.org/wiki/File:Aloha_Tower,_early_AM.jpg
 *  No look-only sources. No commercial imagery.
 *
 * Low model: the cruciform base with its arches (fanlight, panel, passage
 * as real recesses), cornice and parapet; the shaft with piers, steps,
 * strips (two storeys a panel) and pier feet; the clock panels and dials;
 * the corbelled top, ALOHA band (with the letters: the famous sign) and
 * balcony; turrets, loggia, dome, dormers, lantern, mast and yard.
 * Detail adds: a window per storey and strip, clock hands and hour marks,
 * fanlight glazing bars, the ALOHA letters on the arch panels, the
 * podium cornice brackets, railings on the terrace and balcony, window
 * hoods, the corner corbels as steps.
 *
 * Left out: the camouflage-era colours, the diamond relief of the
 * spandrels, the guy wires, flags and lights of the mast, the "Aloha 'Oe"
 * statue and planters (not part of the building).
 *
 * Doubts: the four faces are drawn alike (photos show two arms and three
 * shaft faces well; the harbour face only from far); the dome is drawn
 * round in plan (it reads round in every photo); the arm projection and
 * width are from lidar through palm crowns (+-0.5 m); the yard's length
 * (12 m) is from Spragg's photo.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, lathe, walls, type XY } from './chi-aon-center'
import { Pen, strokes } from './lettering'

const ID = 'hnl-aloha-tower'
const ANCHOR: [number, number] = [21.3070596, -157.8660115]
const BEARING = 333.45

// ---- dimensions (metres above the plaza) --------------------------------------
const AW = 5.8, AX = 8.9 // base arms: half-width, reach from the centre
const ROOF = 10.85, PAR = 11.7, COR0 = 10.15 // terrace deck, parapet top, cornice underside
const SH = 5.4 // shaft half-width (corner piers' face)
const BAY = 2.05, STEP = 2.65 // centre bay half-width, intermediate step's outer edge
const OB = SH - 0.55, OS = SH - 0.25 // bay face, step face
const FOOT = 5.8, FOOT_TOP = 13.8, FOOT_WASH = 14.6 // pier feet
const STRIP0 = ROOF, STRIP1 = 34.6 // window strips
const CLK1 = 39.2, CLK_Z = 37.35, CLK_R = 2.12 // clock panel top, dial centre and radius
const FRZ1 = 40.4, CORN1 = 40.8, BAND1 = 41.8, BALC1 = 42.2 // frieze, cornice, ALOHA band, balcony slab
const TUR0 = 2.75, TUR1 = 5.3 // turret square (in plan, both axes)
const TUR_TOP = 46.0, DRUM1 = 46.9, TCAP = 49.6
const LOG_O = 4.3, LOG_TOP = 45.0 // loggia core and its roof
const DOME0 = 45.0, DOME_TOP = 55.4, LANT1 = 57.5, MAST1 = 67.4, YARD_Z = 64.8

type F = { u: XY; n: XY }
type Mat = { stucco: Part; base: Part; khaki: Part; win: Part; dome: Part; cu: Part }

// ---- frame helpers ------------------------------------------------------------
const faceFrame = (k: number): F => {
  const a = (k * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a)
  return { u: [c, s], n: [s, -c] } // k=0: south face, s runs east
}
const P = (f: F, s: number, o: number, z: number): V3 => [f.u[0] * s + f.n[0] * o, f.u[1] * s + f.n[1] * o, z]
const D = (f: F, ds: number, dn: number, dz: number): V3 => [f.u[0] * ds + f.n[0] * dn, f.u[1] * ds + f.n[1] * dn, dz]

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const quadF = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number, out = 1) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], D(f, 0, out, 0))

/** A box in a face frame; `skip` lists faces left off (f front, k back, l, r, t top, b bottom). */
function fbox(p: Part, f: F, s0: number, s1: number, o0: number, o1: number, z0: number, z1: number, skip = 'b') {
  const A = (s: number, o: number, z: number) => P(f, s, o, z)
  if (!skip.includes('f')) face(p, [A(s0, o1, z0), A(s1, o1, z0), A(s1, o1, z1), A(s0, o1, z1)], D(f, 0, 1, 0))
  if (!skip.includes('k')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o0, z1), A(s0, o0, z1)], D(f, 0, -1, 0))
  if (!skip.includes('l')) face(p, [A(s0, o0, z0), A(s0, o1, z0), A(s0, o1, z1), A(s0, o0, z1)], D(f, -1, 0, 0))
  if (!skip.includes('r')) face(p, [A(s1, o0, z0), A(s1, o1, z0), A(s1, o1, z1), A(s1, o0, z1)], D(f, 1, 0, 0))
  if (!skip.includes('t')) face(p, [A(s0, o0, z1), A(s1, o0, z1), A(s1, o1, z1), A(s0, o1, z1)], [0, 0, 1])
  if (!skip.includes('b')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o1, z0), A(s0, o1, z0)], [0, 0, -1])
}
/** An arch-headed panel on a face: rectangle to zr, a semicircle of radius w/2 above. */
function archPanel(p: Part, f: F, s: number, w: number, z0: number, zr: number, o: number, seg = 8) {
  const pts: V3[] = [P(f, s - w / 2, o, z0), P(f, s + w / 2, o, z0)]
  for (let i = 0; i <= seg; i++) { const a = (Math.PI * i) / seg; pts.push(P(f, s + (w / 2) * Math.cos(a), o, zr + (w / 2) * Math.sin(a))) }
  face(p, pts, D(f, 0, 1, 0))
}
function disc(p: Part, f: F, s: number, z: number, r: number, o: number, seg = 16) {
  const pts: V3[] = []
  for (let i = 0; i < seg; i++) { const a = (2 * Math.PI * i) / seg; pts.push(P(f, s + r * Math.cos(a), o, z + r * Math.sin(a))) }
  face(p, pts, D(f, 0, 1, 0))
}
/** A flat ring on a face between radii r0 and r1, from angle a0 to a1. */
function ring(p: Part, f: F, s: number, z: number, r0: number, r1: number, o: number, a0 = 0, a1 = 2 * Math.PI, seg = 16) {
  for (let i = 0; i < seg; i++) {
    const a = a0 + ((a1 - a0) * i) / seg, b = a0 + ((a1 - a0) * (i + 1)) / seg
    const Q = (r: number, t: number) => P(f, s + r * Math.cos(t), o, z + r * Math.sin(t))
    face(p, [Q(r0, a), Q(r1, a), Q(r1, b), Q(r0, b)], D(f, 0, 1, 0))
  }
}
/** A square in plan, centred on c, half-size h, counter-clockwise. */
const sq = (cx: number, cy: number, hx: number, hy = hx): XY[] => [[cx - hx, cy - hy], [cx + hx, cy - hy], [cx + hx, cy + hy], [cx - hx, cy + hy]]
/** A flat ring between two squares (same corner order) at z, facing up or down. */
function flatRing(p: Part, inner: XY[], outer: XY[], z: number, up: boolean) {
  for (let i = 0; i < inner.length; i++) {
    const j = (i + 1) % inner.length
    face(p, [[inner[i][0], inner[i][1], z], [inner[j][0], inner[j][1], z], [outer[j][0], outer[j][1], z], [outer[i][0], outer[i][1], z]], [0, 0, up ? 1 : -1])
  }
}
function prism(p: Part, top: Part | null, r: XY[], z0: number, z1: number) {
  walls(p, r, z0, z1)
  if (top) cap(top, r, z1)
}

// ---- lettering: the ALOHA of the band and the arch panels ---------------------
/** Serif Roman capitals A L O H A, cap height 1, centred on 0; advance in units. */
function aloha(adv: number): Pen {
  const pen = new Pen(), w = 0.36, sf = 0.14
  const A = (c: number) => {
    pen.moveTo([c - w, 0]).lineTo([c, 1]).lineTo([c + w, 0])
    pen.moveTo([c - w * 0.55, 0.36]).lineTo([c + w * 0.55, 0.36])
    pen.moveTo([c - w - sf, 0]).lineTo([c - w + sf, 0])
    pen.moveTo([c + w - sf, 0]).lineTo([c + w + sf, 0])
  }
  const L = (c: number) => {
    pen.moveTo([c - 0.22, 1]).lineTo([c - 0.22, 0]).lineTo([c + 0.3, 0]).lineTo([c + 0.3, 0.14])
    pen.moveTo([c - 0.22 - sf, 1]).lineTo([c - 0.22 + sf, 1])
  }
  const O = (c: number) => { pen.circle([c, 0.5], 0.36, 0.5, 14) }
  const H = (c: number) => {
    for (const x of [c - 0.3, c + 0.3]) {
      pen.moveTo([x, 0]).lineTo([x, 1])
      pen.moveTo([x - sf, 0]).lineTo([x + sf, 0])
      pen.moveTo([x - sf, 1]).lineTo([x + sf, 1])
    }
    pen.moveTo([c - 0.3, 0.52]).lineTo([c + 0.3, 0.52])
  }
  A(-2 * adv); L(-adv); O(0); H(adv); A(2 * adv)
  return pen
}

// ---- the base ---------------------------------------------------------------------
/** The cross plan of the base, counter-clockwise. */
const CROSS: XY[] = [
  [-AW, -AX], [AW, -AX], [AW, -AW], [AX, -AW], [AX, AW], [AW, AW], [AW, AX], [-AW, AX], [-AW, AW], [-AX, AW], [-AX, -AW], [-AW, -AW],
]

/** One arm's front at o = AX: wall round the arch, its recess, fanlight, panel, passage. */
function armFront(m: Mat, f: F, det: boolean) {
  const o = AX, seg = det ? 12 : 8, SPR = 6.45, RO = 2.05, RG = 1.92, RS = 3.4, REC = 0.55
  const ob = o - REC
  // wall beside the arch
  quadF(m.base, f, -AW, -RO, o, 0, COR0)
  quadF(m.base, f, RO, AW, o, 0, COR0)
  // wall over the arch: strips from the arch curve to the cornice
  for (let i = 0; i < seg; i++) {
    const a = Math.PI - (Math.PI * i) / seg, b = Math.PI - (Math.PI * (i + 1)) / seg
    const sa = RO * Math.cos(a), za = SPR + RO * Math.sin(a), sb = RO * Math.cos(b), zb = SPR + RO * Math.sin(b)
    face(m.base, [P(f, sa, o, za), P(f, sb, o, zb), P(f, sb, o, COR0), P(f, sa, o, COR0)], D(f, 0, 1, 0))
    // the soffit of the arch recess
    face(m.base, [P(f, sa, o, za), P(f, sb, o, zb), P(f, sb, ob, zb), P(f, sa, ob, za)], D(f, -(sa + sb) / 2, 0, SPR - (za + zb) / 2))
  }
  // jambs of the recess
  for (const sg of [-1, 1]) face(m.base, [P(f, sg * RO, o, 0), P(f, sg * RO, ob, 0), P(f, sg * RO, ob, SPR), P(f, sg * RO, o, SPR)], D(f, -sg, 0, 0))
  // the archivolt: a raised band round the arch, on pilasters, with impost blocks
  ring(m.stucco, f, 0, SPR, RO, RS, o + 0.14, 0, Math.PI, seg)
  for (let i = 0; i < seg; i++) {
    const a = (Math.PI * i) / seg, b = (Math.PI * (i + 1)) / seg
    const Q = (r: number, t: number, oo: number) => P(f, r * Math.cos(t), oo, SPR + r * Math.sin(t))
    face(m.stucco, [Q(RS, a, o), Q(RS, b, o), Q(RS, b, o + 0.14), Q(RS, a, o + 0.14)], D(f, Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)))
  }
  for (const sg of [-1, 1]) {
    const [s0, s1] = sg < 0 ? [-RS, -RO] : [RO, RS]
    fbox(m.stucco, f, s0, s1, o, o + 0.14, 0, SPR - 0.6, 'kb')
    fbox(m.stucco, f, s0 - 0.12 * (sg < 0 ? 1 : 0), s1 + 0.12 * (sg > 0 ? 1 : 0), o, o + 0.32, SPR - 0.6, SPR, 'k')
  }
  // the recess's back wall, around the passage
  const PW = 1.8, PH = 2.9
  quadF(m.base, f, -RO, -PW, ob, 0, SPR)
  quadF(m.base, f, PW, RO, ob, 0, SPR)
  quadF(m.base, f, -PW, PW, ob, PH, SPR)
  // fanlight, panel, transom
  archPanel(m.base, f, 0, 2 * RO, SPR - 0.01, SPR, ob, seg)
  archPanel(m.win, f, 0, 2 * RG, SPR + 0.12, SPR + 0.12, ob + 0.03, seg)
  fbox(m.dome, f, -1.85, 1.85, ob, ob + 0.08, 4.55, 5.7, 'kb')
  quadF(m.win, f, -1.8, 1.8, ob + 0.03, 3.15, 4.25)
  // the passage through the arm, open to a lit lobby
  const pb = 6.2
  for (const sg of [-1, 1]) face(m.base, [P(f, sg * PW, ob, 0), P(f, sg * PW, pb, 0), P(f, sg * PW, pb, PH), P(f, sg * PW, ob, PH)], D(f, -sg, 0, 0))
  face(m.base, [P(f, -PW, ob, PH), P(f, PW, ob, PH), P(f, PW, pb, PH), P(f, -PW, pb, PH)], [0, 0, -1])
  quadF(m.win, f, -PW, PW, pb, 0, PH)
  // small grilled windows by the arm's corners
  for (const sg of [-1, 1]) {
    quadF(m.win, f, sg * 4.6 - 0.65, sg * 4.6 + 0.65, o + 0.03, 0.9, 2.6)
    archPanel(m.win, f, sg * 4.6, 0.5, 5.6, 9.3, o + 0.03, det ? 8 : 4)
    if (det) {
      fbox(m.base, f, sg * 4.6 - 0.9, sg * 4.6 + 0.9, o, o + 0.18, 2.75, 2.95, 'k')
      face(m.base, [P(f, sg * 4.6 - 0.8, o + 0.04, 2.95), P(f, sg * 4.6 + 0.8, o + 0.04, 2.95), P(f, sg * 4.6, o + 0.04, 3.45)], D(f, 0, 1, 0))
    }
  }
  if (det) {
    // glazing bars of the fanlight: radial bars and a ring, copper green
    for (let i = 1; i < 6; i++) {
      const t = (Math.PI * i) / 6, c = Math.cos(t), s = Math.sin(t)
      const a: [number, number] = [0.5 * c, 0.5 * s], b: [number, number] = [RG * c, RG * s]
      const nx = -s * 0.05, nz = c * 0.05
      face(m.cu, [P(f, a[0] + nx, ob + 0.06, SPR + 0.12 + a[1] + nz), P(f, a[0] - nx, ob + 0.06, SPR + 0.12 + a[1] - nz), P(f, b[0] - nx, ob + 0.06, SPR + 0.12 + b[1] - nz), P(f, b[0] + nx, ob + 0.06, SPR + 0.12 + b[1] + nz)], D(f, 0, 1, 0))
    }
    ring(m.cu, f, 0, SPR + 0.12, 1.25, 1.36, ob + 0.06, 0, Math.PI, 8)
    fbox(m.cu, f, -RG, RG, ob + 0.03, ob + 0.09, SPR + 0.12, SPR + 0.24, 'kb')
    for (const s of [-0.9, 0, 0.9]) fbox(m.cu, f, s - 0.04, s + 0.04, ob + 0.03, ob + 0.07, 3.15, 4.25, 'kbt')
    // the ALOHA letters on the panel
    const pen = aloha(1.2)
    strokes(m.cu, pen.paths, { width: 0.15, depth: 0.08, place: (u, v, w) => P(f, u * 0.55, ob + 0.08 + w, 4.8 + v * 0.65) })
  }
}

/** One arm: front, side walls with slit windows, cornice, parapet. */
function arm(m: Mat, k: number, det: boolean) {
  const f = faceFrame(k)
  armFront(m, f, det)
  // side faces (s = +-AW, from the core face to the front)
  for (const sg of [-1, 1]) {
    const sf: F = { u: sg > 0 ? [-f.n[0], -f.n[1]] : [f.n[0], f.n[1]], n: [f.u[0] * sg, f.u[1] * sg] }
    // in sf: s runs along the side wall; the wall spans o' = AW, s' over [SH+..AX] mapped
    const s0 = sg > 0 ? -AX : AW, s1 = sg > 0 ? -AW : AX
    quadF(m.base, sf, s0, s1, AW, 0, COR0)
    const mid = (s0 + s1) / 2
    archPanel(m.win, sf, mid, 0.62, 3.2, 8.3, AW + 0.03, det ? 8 : 6)
  }
}

function base(m: Mat, det: boolean) {
  for (let k = 0; k < 4; k++) arm(m, k, det)
  // the shaft's re-entrant corners between the arms run straight down: nothing to add (the cross walls close it)
  // cornice band round the cross, and the parapet
  const out = (r: XY[], d: number): XY[] => r.map(([x, y]) => [x + Math.sign(x) * d, y + Math.sign(y) * d] as XY)
  const c1 = out(CROSS, 0.28)
  walls(m.stucco, c1, COR0 + 0.25, ROOF)
  // underside of the cornice: a sloped step back to the wall
  for (let i = 0; i < CROSS.length; i++) {
    const j = (i + 1) % CROSS.length
    const a = CROSS[i], b = CROSS[j], A = c1[i], B = c1[j]
    face(m.stucco, [[a[0], a[1], COR0], [b[0], b[1], COR0], [B[0], B[1], COR0 + 0.25], [A[0], A[1], COR0 + 0.25]],
      [(A[0] + B[0] - a[0] - b[0]) / 2, (A[1] + B[1] - a[1] - b[1]) / 2, -0.5])
  }
  // parapet: outer wall, coping, inner wall, deck
  const p0 = out(CROSS, 0.12), pin = out(CROSS, -0.3)
  for (let i = 0; i < CROSS.length; i++) {
    const j = (i + 1) % CROSS.length
    const A = c1[i], B = c1[j], a = p0[i], b = p0[j]
    face(m.stucco, [[A[0], A[1], ROOF], [B[0], B[1], ROOF], [b[0], b[1], ROOF], [a[0], a[1], ROOF]], [0, 0, 1])
  }
  walls(m.base, p0, ROOF, PAR)
  for (let i = 0; i < CROSS.length; i++) {
    const j = (i + 1) % CROSS.length
    face(m.stucco, [[p0[i][0], p0[i][1], PAR], [p0[j][0], p0[j][1], PAR], [pin[j][0], pin[j][1], PAR], [pin[i][0], pin[i][1], PAR]], [0, 0, 1])
    face(m.base, [[pin[i][0], pin[i][1], PAR], [pin[j][0], pin[j][1], PAR], [pin[j][0], pin[j][1], ROOF + 0.05], [pin[i][0], pin[i][1], ROOF + 0.05]],
      [-(pin[i][0] + pin[j][0]), -(pin[i][1] + pin[j][1]), 0])
  }
  // the terrace deck: each arm's, from the shaft's bay out to the parapet
  for (let k = 0; k < 4; k++) {
    const f = faceFrame(k)
    face(m.base, [P(f, -AW + 0.3, OB, ROOF + 0.05), P(f, AW - 0.3, OB, ROOF + 0.05), P(f, AW - 0.3, AX - 0.3, ROOF + 0.05), P(f, -AW + 0.3, AX - 0.3, ROOF + 0.05)], [0, 0, 1])
  }
  if (det) {
    // brackets under the cornice on each arm front, in pairs over the archivolt
    for (let k = 0; k < 4; k++) {
      const f = faceFrame(k)
      for (const s of [-5.1, -3.25, -2.25, 2.25, 3.25, 5.1]) fbox(m.base, f, s - 0.14, s + 0.14, AX, AX + 0.26, COR0 - 0.45, COR0, 'k')
      // the terrace railing on the parapet
      railing(m.cu, f, -AW, AW, AX - 0.05, PAR, PAR + 0.95)
      for (const sg of [-1, 1]) {
        const sf: F = { u: sg > 0 ? [-f.n[0], -f.n[1]] : [f.n[0], f.n[1]], n: [f.u[0] * sg, f.u[1] * sg] }
        railing(m.cu, sf, sg > 0 ? -AX : AW, sg > 0 ? -AW : AX, AW - 0.05, PAR, PAR + 0.95)
      }
    }
  }
}

/** A rail on posts along a face. */
function railing(p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) {
  fbox(p, f, s0, s1, o - 0.08, o, z1 - 0.08, z1, 'lr')
  const n = Math.max(1, Math.round((s1 - s0) / 1.2))
  for (let i = 0; i <= n; i++) {
    const s = s0 + 0.06 + (i * (s1 - s0 - 0.12)) / n
    fbox(p, f, s - 0.05, s + 0.05, o - 0.08, o, z0, z1 - 0.08, 'tb')
  }
  fbox(p, f, s0, s1, o - 0.06, o - 0.02, (z0 + z1) / 2 - 0.03, (z0 + z1) / 2 + 0.03, 'lr')
}

// ---- the shaft -----------------------------------------------------------------------
function shaftFace(m: Mat, k: number, det: boolean) {
  const f = faceFrame(k)
  // the corner piers (each face owns the pier from STEP to its right corner, and the left one up to -SH)
  fbox(m.stucco, f, -SH, -STEP, OB, SH, ROOF, FRZ1, 'bkt' + 'l')
  fbox(m.stucco, f, STEP, SH, OB, SH, ROOF, FRZ1, 'bkt' + 'r')
  // the intermediate steps
  fbox(m.stucco, f, -STEP, -BAY, OB, OS, ROOF, CLK1, 'bkl')
  fbox(m.stucco, f, BAY, STEP, OB, OS, ROOF, CLK1, 'bkr')
  // the centre bay: khaki spandrel wall with the window strips
  quadF(m.khaki, f, -BAY, BAY, OB, ROOF, STRIP1)
  const SW = 1.0, SG = 0.39
  const xs = [-(SW + SG), 0, SW + SG]
  const storeys = 6, h = (STRIP1 - 11.0) / storeys
  for (const x of xs) {
    if (det) {
      for (let i = 0; i < storeys; i++) {
        const z0 = 11.0 + i * h
        quadF(m.win, f, x - SW / 2, x + SW / 2, OB + 0.03, z0 + 0.25, z0 + h * 0.58)
      }
    } else {
      for (let i = 0; i < storeys / 2; i++) {
        // a window, its spandrel and the next window: one panel per two storeys
        const z0 = 11.0 + 2 * i * h
        quadF(m.win, f, x - SW / 2, x + SW / 2, OB + 0.03, z0 + 0.25 * h, z0 + 1.58 * h)
      }
    }
  }
  // thin piers between the strips
  for (const x of [-(SW + SG) / 2, (SW + SG) / 2]) fbox(m.stucco, f, x - SG / 2, x + SG / 2, OB, OB + 0.18, ROOF, STRIP1, 'bk')
  // the clock panel over the strips, with a sill
  fbox(m.stucco, f, -BAY, BAY, OB, OS, STRIP1, CLK1, 'blrk')
  fbox(m.stucco, f, -BAY - 0.15, BAY + 0.15, OB, OS + 0.12, STRIP1 - 0.2, STRIP1 + 0.05, 'k')
  const seg = det ? 24 : 16
  ring(m.stucco, f, 0, CLK_Z, CLK_R - 0.01, CLK_R + 0.25, OS + 0.04, 0, 2 * Math.PI, seg)
  disc(m.win, f, 0, CLK_Z, CLK_R, OS + 0.04, seg)
  if (det) {
    // hour marks and hands (ten past ten, as the photos often show)
    for (let i = 0; i < 12; i++) {
      const t = (Math.PI * 2 * i) / 12, c = Math.cos(t), s = Math.sin(t), r0 = CLK_R - 0.42, r1 = CLK_R - 0.1, w = i % 3 === 0 ? 0.09 : 0.055
      face(m.stucco, [P(f, r0 * c - s * w, OS + 0.07, CLK_Z + r0 * s + c * w), P(f, r0 * c + s * w, OS + 0.07, CLK_Z + r0 * s - c * w), P(f, r1 * c + s * w, OS + 0.07, CLK_Z + r1 * s - c * w), P(f, r1 * c - s * w, OS + 0.07, CLK_Z + r1 * s + c * w)], D(f, 0, 1, 0))
    }
    for (const [t, L, w] of [[Math.PI * 0.5 + Math.PI / 3, 1.15, 0.09], [Math.PI * 0.5 - Math.PI / 3, 1.65, 0.06]] as [number, number, number][]) {
      const c = Math.cos(t), s = Math.sin(t)
      face(m.stucco, [P(f, -s * w, OS + 0.09, CLK_Z + c * w), P(f, s * w, OS + 0.09, CLK_Z - c * w), P(f, L * c + s * w, OS + 0.09, CLK_Z + L * s - c * w), P(f, L * c - s * w, OS + 0.09, CLK_Z + L * s + c * w)], D(f, 0, 1, 0))
    }
  }
}

function footBlocks(m: Mat) {
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const r: XY[] = sq(sx * (STEP + FOOT) / 2, sy * (STEP + FOOT) / 2, (FOOT - STEP) / 2)
    walls(m.stucco, r, ROOF, FOOT_TOP)
    // wash up to the pier's own outline
    const t: XY[] = sq(sx * (STEP + SH) / 2, sy * (STEP + SH) / 2, (SH - STEP) / 2)
    walls(m.stucco, r, FOOT_TOP, FOOT_WASH, t)
  }
}

/** The top of the shaft: frieze, corbels, cornice, ALOHA band, balcony. */
function shaftTop(m: Mat, det: boolean) {
  prism(m.stucco, null, sq(0, 0, SH), CLK1, FRZ1)
  // corner corbels under the cornice
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const lo: XY[] = sq(sx * (SH - 0.9), sy * (SH - 0.9), 0.9)
    const hi: XY[] = sq(sx * (SH - 0.75), sy * (SH - 0.75), 1.25)
    if (det) {
      walls(m.stucco, sq(sx * (SH - 0.85), sy * (SH - 0.85), 1.0), FRZ1 - 1.4, FRZ1 - 0.9)
      walls(m.stucco, sq(sx * (SH - 0.8), sy * (SH - 0.8), 1.12), FRZ1 - 0.9, FRZ1 - 0.45)
      walls(m.stucco, hi, FRZ1 - 0.45, FRZ1)
    } else walls(m.stucco, lo, FRZ1 - 1.4, FRZ1, hi)
  }
  // cornice slab
  const C = SH + 0.55
  flatRing(m.stucco, sq(0, 0, SH), sq(0, 0, C), FRZ1, false)
  prism(m.stucco, null, sq(0, 0, C), FRZ1, CORN1)
  // band
  const B = SH + 0.12
  for (let k = 0; k < 4; k++) {
    const f = faceFrame(k)
    face(m.stucco, [P(f, -C, C, CORN1), P(f, C, C, CORN1), P(f, B, B, CORN1), P(f, -B, B, CORN1)], [0, 0, 1])
  }
  prism(m.stucco, null, sq(0, 0, B), CORN1, BAND1)
  // balcony slab
  const Bl = SH + 0.7
  flatRing(m.stucco, sq(0, 0, B), sq(0, 0, Bl), BAND1, false)
  prism(m.stucco, m.stucco, sq(0, 0, Bl), BAND1, BALC1)
  // the ALOHA letters
  for (let k = 0; k < 4; k++) {
    const f = faceFrame(k)
    const pen = aloha(1.3)
    strokes(m.cu, pen.paths, { width: det ? 0.15 : 0.19, depth: 0.08, place: (u, v, w) => P(f, u * 0.75, B + w, CORN1 + 0.14 + v * 0.72) })
    if (det) railing(m.cu, f, -Bl + 0.1, Bl - 0.1, Bl - 0.05, BALC1, BALC1 + 1.0)
  }
}

// ---- the crown --------------------------------------------------------------------
function crown(m: Mat, det: boolean) {
  const seg = det ? 16 : 12
  // the loggia core with its dark observation openings
  prism(m.stucco, m.stucco, sq(0, 0, LOG_O), BALC1, LOG_TOP)
  for (let k = 0; k < 4; k++) {
    const f = faceFrame(k)
    quadF(m.win, f, -2.1, 2.1, LOG_O + 0.03, BALC1 + 0.2, 44.2)
    // cornice over the loggia, between the turrets
    fbox(m.stucco, f, -TUR0, TUR0, LOG_O, TUR1 - 0.25, 44.35, LOG_TOP, 'lrk')
    if (det) railing(m.cu, f, -TUR0, TUR0, TUR1 - 0.3, BALC1, BALC1 + 1.0)
  }
  // the turrets
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const cx = sx * (TUR0 + TUR1) / 2, cy = sy * (TUR0 + TUR1) / 2, h = (TUR1 - TUR0) / 2
    prism(m.stucco, null, sq(cx, cy, h), BALC1, TUR_TOP)
    prism(m.stucco, m.stucco, sq(cx, cy, h + 0.18), TUR_TOP, TUR_TOP + 0.3)
    // round drum and beehive cap
    const r = 1.22
    lathe(m.stucco, cx, cy, [[r, TUR_TOP + 0.3], [r, DRUM1], [r * 1.06, DRUM1 + 0.1], [r * 1.06, DRUM1 + 0.6], [r * 0.93, DRUM1 + 1.35], [r * 0.66, DRUM1 + 2.0], [r * 0.3, TCAP - 0.12], [0, TCAP]], seg)
    // slit windows on the two outer faces
    for (const k of [0, 1, 2, 3]) {
      const f = faceFrame(k)
      // which turrets face this way: turret's outward side along n
      const nx = f.n[0], ny = f.n[1]
      if (nx * sx + ny * sy <= 0) continue
      const s = f.u[0] * cx + f.u[1] * cy
      archPanel(m.win, f, s, 0.5, 42.9, 45.15, TUR1 + 0.03, det ? 8 : 4)
    }
  }
  // the bell dome
  const prof: XY[] = [[3.8, DOME0], [3.86, 48.0], [3.72, 50.0], [3.38, 52.0], [2.8, 53.6], [2.05, 54.8], [1.45, DOME_TOP]]
  lathe(m.dome, 0, 0, prof, det ? 24 : 16, Math.PI / 16)
  // the dormers
  for (let k = 0; k < 4; k++) {
    const f = faceFrame(k)
    const w = 1.15, o0 = 2.3, o1 = LOG_O + 0.25, z1 = 51.7, zt = 52.9
    fbox(m.stucco, f, -w, w, o0, o1, LOG_TOP, z1, 'bkt')
    // gabled top, its two roof faces and front gable
    face(m.stucco, [P(f, -w, o1, z1), P(f, w, o1, z1), P(f, 0, o1, zt)], D(f, 0, 1, 0))
    face(m.stucco, [P(f, -w, o1, z1), P(f, 0, o1, zt), P(f, 0, o0, zt), P(f, -w, o0, z1)], D(f, -1.2, 0, 1.15))
    face(m.stucco, [P(f, w, o1, z1), P(f, w, o0, z1), P(f, 0, o0, zt), P(f, 0, o1, zt)], D(f, 1.2, 0, 1.15))
    // its slit window
    archPanel(m.win, f, 0, 0.6, 46.4, 50.6, o1 + 0.03, det ? 8 : 4)
    // a pilaster frame each side, catching the light as in the photos
    if (det) for (const sg of [-1, 1]) fbox(m.stucco, f, sg * w - (sg > 0 ? 0.25 : 0), sg * w + (sg < 0 ? 0.25 : 0), o1, o1 + 0.12, LOG_TOP, z1, 'kb')
  }
  // the copper lantern
  lathe(m.cu, 0, 0, [[1.45, DOME_TOP - 0.2], [1.45, 56.5], [1.7, 56.65], [1.7, 56.9], [1.2, 57.15], [0.5, LANT1], [0, LANT1]], 8, Math.PI / 8)
  // mast and signal yard
  lathe(m.stucco, 0, 0, [[0.2, LANT1], [0.16, YARD_Z], [0.1, MAST1 - 0.2], [0, MAST1]], 6)
  const yr = (-20 * Math.PI) / 180, L = 6.0, t = 0.13
  const u: XY = [Math.sin(yr) * -1, Math.cos(yr)], nn: XY = [u[1], -u[0]]
  const yf: F = { u, n: nn }
  fbox(m.stucco, yf, -L, L, -t, t, YARD_Z - t, YARD_Z + t, '')
  if (det) for (const sg of [-1, 1]) fbox(m.stucco, yf, sg * (L - 0.25) - 0.06, sg * (L - 0.25) + 0.06, -0.06, 0.06, YARD_Z + t, YARD_Z + 0.9, 'b')
}

// ---- build -----------------------------------------------------------------------------
function build(det: boolean): Mat {
  const m: Mat = { stucco: new Part(), base: new Part(), khaki: new Part(), win: new Part(), dome: new Part(), cu: new Part() }
  // the base's mass: the cross walls behind the fronts are drawn per arm; the core under the deck needs no faces
  base(m, det)
  for (let k = 0; k < 4; k++) shaftFace(m, k, det)
  footBlocks(m)
  shaftTop(m, det)
  crown(m, det)
  return m
}

const flood = (top: number) => (p: V3, n: V3) => (n[2] > 0.8 ? 0.2 : Math.max(0.25, Math.min(1, 0.55 + p[2] / top)))
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.stucco, material: { ...finish('aloha-stucco', 0xece5cc), floodlight: flood(60) } },
    { part: m.base, material: { ...finish('aloha-base', 0xd4cebb), floodlight: flood(40) } },
    { part: m.khaki, material: { ...finish('aloha-spandrel', 0xbdb98e), floodlight: flood(60) } },
    { part: m.win, material: PALETTE.window },
    { part: m.dome, material: finish('aloha-dome', 0x848c89) },
    { part: m.cu, material: { ...PALETTE.patina, color: 0x5e9e8e } },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Aloha Tower', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAST1,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
