/**
 * Kawaiahaʻo Church, 957 Punchbowl Street, Honolulu (1836-42; Hiram
 * Bingham; built of some 14,000 coral blocks cut from the reefs; National
 * Historic Landmark, NRHP 66000294) — original procedural geometry,
 * CC0-1.0, no textures.
 * bun generators/hnl-kawaiahao-church.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the church's own axes: catalog bearing 131.7
 * (the OSM outline's long walls run at 131.7 / 311.7 degrees). Model -y is
 * the tower front (north-west, towards Punchbowl Street and King Street),
 * +y the rear over the churchyard; the church is symmetric about x = 0.
 * Anchor = centroid of the OSM outline way/142219242: -157.8578157,
 * 21.3043456.
 *
 * Identity, in order: the square grey coral tower rising from the front
 * gable, with a clock face on each side of its lower stage, a louvred
 * round-arched belfry opening on each face, a cornice and a crenellated
 * parapet (the wooden steeple that once topped it was taken down in 1885,
 * so the flat battlemented top is what stands); the plain grey coral-block
 * hall under a grey slate gable roof with white raking and eaves cornices;
 * the front: a shallow portico of four tall white columns carrying a white
 * entablature across the middle, three arched doors (the middle one wider,
 * with a fanlight) and a round-headed window over it, and the broad flight
 * of steps up to the raised floor; the side walls with a row of
 * round-arched upper windows over smaller square-headed lower ones, on a
 * white rendered basement plinth; the rear gable with its own windows.
 *
 * Evidence
 * - OSM way/142219242 (Kawaiaha'o Church, building=church, height 18):
 *   a 24.7 x 44.3 m rectangle, the hall alone. The portico and steps stand
 *   in front of it, over open ground (lidar, photos).
 * - Lidar: HI_NOAAMauiOahu_2_B20 (NOAA, flown 2020), 0.5 m grid, in the
 *   model frame; it sits about 3 m along the axis off OSM, which is
 *   followed. Above the ground in front: eaves 10.9, ridge 15.5 (a 21
 *   degree pitch), the tower top 23.5 over a 6-7 m square at the front
 *   end, the portico and step platform 1.0-1.6.
 * - USGS NAIP: a grey roof, the tower at the front end of the ridge.
 * - Terrain (Mapterhorn z15): flat to 0.4 m under the hall; the map's
 *   terrain carries a 1.3 m bump where the front steps are. y = 0 is the
 *   lowest ground; heights from the general ground have PL = 0.4 added;
 *   elevation 0.
 * - Proportions of the front and tower from w_lemay's frontal photo
 *   (52238926905), scaled by the 24.7 m front and the lidar heights:
 *   portico columns at x +-2.2 and +-4.8, about 1 m thick and standing
 *   1.3 m out from the wall, the entablature 10.2-11.0 across +-5.6; the
 *   tower 6.0 m wide; its lower stage to 18.6 with the clock centred at
 *   17.0 (dial 2.5 m across, dark blue, white Roman numerals and hands);
 *   the belfry stage to 22.0 with a 1.4 m louvred arched opening, the
 *   cornice and parapet with merlons to 23.5. Eleven bays a side (side
 *   photos 52237457752, 52237447097 and Cliff's "Backside").
 * - Published: NHL / NRHP; Wikipedia "Kawaiahaʻo Church" (coral block,
 *   1842; steeple removed).
 * - Colours from the daylight photos: coral a light warm grey #c9c5b8
 *   (pulled to the palette's lightness), white trim and columns #f2efe6,
 *   slate roof grey #8a8d88, golden oak doors #a4804e, the dials dark
 *   blue #2b3550.
 *
 * Photos (all evidence):
 *  - w_lemay, "Kawaiaha'o Church, Punchbowl Street, Honolulu, HI", Flickr
 *    via Commons, CC BY-SA 2.0: 52238926905 (front), 52238720599 (front),
 *    52238922430 (front-left), 52237457752 (south-west side), 52237447097
 *    (side from King Street), 52238447518 (rear corner)
 *    https://commons.wikimedia.org/wiki/File:Kawaiaha%27o_Church,_Punchbowl_Street,_Honolulu,_HI_-_52238926905.jpg
 *  - Honolulu-Kawaiahao-church-front.JPG, Joel Bradshaw, public domain
 *    https://commons.wikimedia.org/wiki/File:Honolulu-Kawaiahao-church-front.JPG
 *  - Kawaiaha'o Church and front gate.jpg, Kawaiaha'o Church.jpg, Mark
 *    Miller, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Kawaiaha%27o_Church.jpg
 *  - Backside of Kawaiahao Church.jpg, Cliff, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Backside_of_Kawaiahao_Church.jpg
 *  - Kawaiahao Church (15870652046).jpg, Daniel Ramirez, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Kawaiahao_Church_(15870652046).jpg
 *  - HABS HI,2-HONLU,13-5: "EAST (REAR) ELEVATION, CEMETERY IN
 *    FOREGROUND - Kawaiahao Church", Historic American Buildings Survey,
 *    public domain (Commons)
 *
 * Doubts: the rear gable's window layout is read from one HABS photo and
 * a w_lemay corner view; the steps' depth and the portico's projection
 * are scaled from photos (the lidar shows the platform but not its edge
 * through the trees). The side walls are drawn with eleven equal bays.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, lathe, walls, type XY } from './chi-aon-center'

const ID = 'hnl-kawaiahao-church'
const ANCHOR: [number, number] = [21.3043456, -157.8578157]
const BEARING = 131.7

type Mat = { coral: Part; trim: Part; roof: Part; win: Part; door: Part; dial: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A wall face of a rectangle: side 0 south (-y), 1 east, 2 north, 3 west; s runs left to right seen from outside. */
type W = { a: XY; u: XY; n: XY; L: number }
function wallOf(x0: number, y0: number, x1: number, y1: number, side: number): W {
  const c: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const a = c[side], b = c[(side + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return { a, u, n: [u[1], -u[0]], L }
}
const WP = (w: W, s: number, o: number, z: number): V3 => [w.a[0] + w.u[0] * s + w.n[0] * o, w.a[1] + w.u[1] * s + w.n[1] * o, z]
const WD = (w: W, ds: number, dn: number, dz: number): V3 => [w.u[0] * ds + w.n[0] * dn, w.u[1] * ds + w.n[1] * dn, dz]
function wquad(p: Part, w: W, s0: number, s1: number, o: number, z0: number, z1: number) {
  face(p, [WP(w, s0, o, z0), WP(w, s1, o, z0), WP(w, s1, o, z1), WP(w, s0, o, z1)], WD(w, 0, 1, 0))
}
function wbox(p: Part, w: W, s0: number, s1: number, o0: number, o1: number, z0: number, z1: number, skip = 'b') {
  const A = (s: number, o: number, z: number) => WP(w, s, o, z)
  if (!skip.includes('f')) face(p, [A(s0, o1, z0), A(s1, o1, z0), A(s1, o1, z1), A(s0, o1, z1)], WD(w, 0, 1, 0))
  if (!skip.includes('k')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o0, z1), A(s0, o0, z1)], WD(w, 0, -1, 0))
  if (!skip.includes('l')) face(p, [A(s0, o0, z0), A(s0, o1, z0), A(s0, o1, z1), A(s0, o0, z1)], WD(w, -1, 0, 0))
  if (!skip.includes('r')) face(p, [A(s1, o0, z0), A(s1, o1, z0), A(s1, o1, z1), A(s1, o0, z1)], WD(w, 1, 0, 0))
  if (!skip.includes('t')) face(p, [A(s0, o0, z1), A(s1, o0, z1), A(s1, o1, z1), A(s0, o1, z1)], [0, 0, 1])
  if (!skip.includes('b')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o1, z0), A(s0, o1, z0)], [0, 0, -1])
}
/** A round-headed opening as one flat panel: sill z0, springing zs, width wd. */
function archPanel(p: Part, w: W, s: number, wd: number, z0: number, zs: number, o: number, seg = 8) {
  const pts: V3[] = [WP(w, s - wd / 2, o, z0), WP(w, s + wd / 2, o, z0)]
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; pts.push(WP(w, s + (wd / 2) * Math.cos(t), o, zs + (wd / 2) * Math.sin(t))) }
  face(p, pts, WD(w, 0, 1, 0))
}
/** An arched band (archivolt) round an opening, standing out from the wall. */
function archBand(p: Part, w: W, s: number, r0: number, r1: number, zs: number, o0: number, o1: number, seg = 8) {
  for (let i = 0; i < seg; i++) {
    const a = (Math.PI * i) / seg, b = (Math.PI * (i + 1)) / seg
    const P = (r: number, t: number, o: number) => WP(w, s + r * Math.cos(t), o, zs + r * Math.sin(t))
    face(p, [P(r0, a, o1), P(r1, a, o1), P(r1, b, o1), P(r0, b, o1)], WD(w, 0, 1, 0))
    face(p, [P(r1, a, o0), P(r1, b, o0), P(r1, b, o1), P(r1, a, o1)], WD(w, Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)))
  }
}

// ---- dimensions ----
const PL = 0.4
const HX = 12.37, HY = 22.17 // the hall
const EAVE = PL + 10.9, RIDGE = PL + 15.5
const FLOOR = PL + 2.3 // the raised floor, the portico platform: the map's terrain rises 1.1 m to the front
const TW = 2.95, TY0 = -HY - 0.45, TY1 = -HY + 6.0 // the tower, its face standing just proud of the gable so the raking cornices die into it
const T1 = PL + 18.6, T2 = PL + 22.0, T3 = PL + 22.8, T4 = PL + 23.5
const CLK = PL + 17.0, CLK_R = 1.25
const COLS = [-4.8, -2.2, 2.2, 4.8], COLY = -HY - 1.3, COLR = 0.48
const ENT0 = PL + 10.2, ENT1 = EAVE + 0.1, FX = 5.6

const roofZ = (x: number) => EAVE + (RIDGE - EAVE) * (1 - Math.abs(x) / HX)

function hall(m: Mat, det: boolean) {
  const seg = det ? 8 : 6
  walls(m.coral, rect(-HX, -HY, HX, HY), 0, EAVE)
  // the gable walls up to the roof line
  for (const y of [-HY, HY]) face(m.coral, [[-HX, y, EAVE], [HX, y, EAVE], [0, y, RIDGE]], [0, Math.sign(y), 0])
  // the roof: two slopes with eaves overhang, and the white cornices
  const OV = 0.45, OG = 0.35, ze = EAVE - OV * (RIDGE - EAVE) / HX
  for (const sx of [-1, 1]) {
    face(m.roof, [[sx * (HX + OV), -HY - OG, ze], [sx * (HX + OV), HY + OG, ze], [0, HY + OG, RIDGE], [0, -HY - OG, RIDGE]], [sx, 0, 2])
    face(m.roof, [[sx * (HX + OV), -HY - OG, ze - 0.12], [sx * (HX + OV), HY + OG, ze - 0.12], [0, HY + OG, RIDGE - 0.12], [0, -HY - OG, RIDGE - 0.12]], [0, 0, -1])
    // eaves cornice: a white fascia and a moulded band under it
    const sw = wallOf(-HX, -HY, HX, HY, sx < 0 ? 3 : 1)
    wbox(m.trim, sw, -OG, sw.L + OG, 0, OV, ze - 0.45, ze, 'k')
    wbox(m.trim, sw, 0, sw.L, 0, 0.18, EAVE - 0.75, EAVE - 0.45, 'k')
    for (const y of [-HY - OG, HY + OG]) {
      // raking cornice along each gable edge
      const a: V3 = [sx * (HX + OV), y, ze], b: V3 = [0, y, RIDGE]
      const dn = Math.sign(y) * 0.001
      face(m.trim, [[a[0], y + dn, a[2] - 0.45], [b[0], y + dn, b[2] - 0.45], b, a], [0, Math.sign(y), 0])
      face(m.trim, [[a[0], y, a[2] - 0.45], [b[0], y, b[2] - 0.45], [b[0], y - Math.sign(y) * 0.4, b[2] - 0.45], [a[0], y - Math.sign(y) * 0.4, a[2] - 0.45]], [0, 0, -1])
    }
  }
  // the white rendered basement plinth round the hall
  for (let side = 0; side < 4; side++) {
    const w = wallOf(-HX, -HY, HX, HY, side)
    wbox(m.trim, w, -0.1, w.L + 0.1, 0, 0.1, 0, FLOOR, 'bk')
    if (side === 0) continue
    // the gable-end and side windows
    const n = side === 2 ? 0 : 11
    const lower = (s: number) => {
      wquad(m.win, w, s - 0.65, s + 0.65, 0.04, PL + 2.6, PL + 4.8)
      if (det) wbox(m.trim, w, s - 0.8, s + 0.8, 0, 0.12, PL + 2.45, PL + 2.6, 'k')
    }
    const upper = (s: number) => {
      archPanel(m.win, w, s, 1.35, PL + 6.4, PL + 8.6, 0.04, seg)
      if (det) {
        archBand(m.trim, w, s, 0.68, 0.84, PL + 8.6, 0, 0.1, seg)
        wbox(m.trim, w, s - 0.8, s + 0.8, 0, 0.14, PL + 6.25, PL + 6.4, 'k')
      }
    }
    if (n) {
      const pitch = w.L / n
      for (let i = 0; i < n; i++) {
        const s = (i + 0.5) * pitch
        upper(s); lower(s)
        if (det) wquad(m.win, w, s - 0.5, s + 0.5, 0.17, PL + 0.4, PL + 1.1) // basement windows in the render
      }
    } else {
      // the rear gable: two tiers of three, and a round window in the gable
      for (const s of [w.L / 2 - 6.5, w.L / 2, w.L / 2 + 6.5]) { upper(s); lower(s) }
      archPanel(m.win, w, w.L / 2, 1.2, PL + 11.4, PL + 12.4, 0.04, seg)
    }
  }
}

function front(m: Mat, det: boolean) {
  const seg = det ? 10 : 8
  const w = wallOf(-HX, -HY, HX, HY, 0) // s from x = -HX
  const S = (x: number) => x + HX
  // doors: the middle one wider with a fanlight, a smaller one each side
  archPanel(m.door, w, S(0), 2.2, FLOOR, PL + 4.0, 0.05, seg)
  if (det) archPanel(m.win, w, S(0), 2.0, PL + 4.0, PL + 4.0, 0.07, seg) // the fanlight over the doors
  archBand(m.trim, w, S(0), 1.1, 1.38, PL + 4.0, 0, 0.12, seg)
  for (const x of [-3.5, 3.5]) {
    archPanel(m.door, w, S(x), 1.3, FLOOR, PL + 3.7, 0.05, seg)
    if (det) archBand(m.trim, w, S(x), 0.65, 0.85, PL + 3.7, 0, 0.1, seg)
  }
  // the round-headed window over the middle door, and the side bays' windows
  archPanel(m.win, w, S(0), 1.1, PL + 5.6, PL + 7.6, 0.04, seg)
  if (det) archBand(m.trim, w, S(0), 0.55, 0.72, PL + 7.6, 0, 0.1, seg)
  for (const x of [-8.7, 8.7]) {
    archPanel(m.win, w, S(x), 1.3, PL + 6.4, PL + 8.6, 0.04, seg)
    wquad(m.win, w, S(x) - 0.65, S(x) + 0.65, 0.04, PL + 2.6, PL + 4.8)
    if (det) archBand(m.trim, w, S(x), 0.65, 0.82, PL + 8.6, 0, 0.1, seg)
  }
  // the platform the columns stand on, the steps down to the street
  const P = wallOf(-FX - 0.6, COLY - 1.0, FX + 0.6, -HY, 0)
  walls(m.trim, rect(-FX - 0.6, COLY - 1.0, FX + 0.6, -HY), 0, FLOOR)
  cap(m.trim, rect(-FX - 0.6, COLY - 1.0, FX + 0.6, -HY), FLOOR)
  // the bottom step's top stays above the map terrain's rise in front (1.1-1.3 m)
  const nSteps = det ? 10 : 5, rise = (FLOOR - 1.6) / (nSteps - 1), run = 4.8 / nSteps
  for (let i = 0; i < nSteps; i++) {
    const y1 = COLY - 1.0 - i * run, y0 = y1 - run, xh = FX + 0.6 + 1.2 * (i / nSteps)
    walls(m.trim, rect(-xh, y0, xh, y1), 0, FLOOR - i * rise)
    cap(m.trim, rect(-xh, y0, xh, y1), FLOOR - i * rise)
  }
  void P
  // the columns, round, with base and capital; the entablature they carry
  for (const x of COLS) {
    if (det) lathe(m.trim, x, COLY, [[COLR + 0.12, FLOOR], [COLR + 0.12, FLOOR + 0.3], [COLR, FLOOR + 0.38], [COLR * 0.88, ENT0 - 0.45], [COLR + 0.06, ENT0 - 0.35], [COLR + 0.16, ENT0 - 0.2], [COLR + 0.16, ENT0]], 12)
    else lathe(m.trim, x, COLY, [[COLR, FLOOR], [COLR * 0.9, ENT0 - 0.3], [COLR + 0.12, ENT0]], 8)
  }
  walls(m.trim, rect(-FX, COLY - 0.65, FX, -HY), ENT0, ENT1)
  cap(m.trim, rect(-FX - 0.25, COLY - 0.9, FX + 0.25, -HY), ENT1 + 0.25)
  walls(m.trim, rect(-FX - 0.25, COLY - 0.9, FX + 0.25, -HY), ENT1, ENT1 + 0.25)
  face(m.trim, [[-FX, COLY - 0.65, ENT0], [FX, COLY - 0.65, ENT0], [FX, -HY, ENT0], [-FX, -HY, ENT0]], [0, 0, -1])
  // the pilasters behind the outer columns, on the wall
  for (const x of [-FX + 0.4, FX - 0.4]) wbox(m.trim, w, S(x) - 0.4, S(x) + 0.4, 0, 0.2, FLOOR, ENT0, 'bk')
  // lamps beside the side doors
  if (det) for (const x of [-2.9, 2.9, -4.3, 4.3]) wbox(m.door, w, S(x) - 0.12, S(x) + 0.12, 0, 0.25, PL + 4.4, PL + 4.85, 'k')
}

function tower(m: Mat, det: boolean) {
  const x0 = -TW, x1 = TW, y0 = TY0, y1 = TY1, seg = det ? 10 : 8
  // the tower's walls start at the hall's eaves; below, its front is the church front
  walls(m.coral, rect(x0, y0, x1, y1), EAVE - 0.3, T3)
  for (let side = 0; side < 4; side++) {
    const w = wallOf(x0, y0, x1, y1, side), L = w.L, c = L / 2
    // the stage cornice, the belfry cornice
    wbox(m.coral, w, -0.25, L + 0.25, 0, 0.25, T1 - 0.3, T1, '')
    wbox(m.trim, w, -0.3, L + 0.3, 0, 0.3, T2 - 0.25, T2 + 0.05, '')
    // the belfry: a louvred round-arched opening in a recessed arch
    archPanel(m.coral, w, c, 1.75, T1 + 0.3, T2 - 1.2, 0.02, seg)
    archPanel(m.trim, w, c, 1.3, T1 + 0.45, T2 - 1.25, 0.06, seg)
    if (det) for (let k = 0; k < 9; k++) {
      const z = T1 + 0.6 + k * 0.28
      if (z > T2 - 1.15) break
      wbox(m.coral, w, c - 0.62, c + 0.62, 0.06, 0.14, z, z + 0.08, 'bk')
    }
    // the clock: dial and white ring, on every face
    const [cx, cy] = WP(w, c, 0, 0), n = w.n, segc = det ? 24 : 14
    const ring = (r: number, o: number): V3[] => Array.from({ length: segc }, (_, i) => {
      const t = (2 * Math.PI * i) / segc
      return [cx + w.u[0] * r * Math.cos(t) + n[0] * o, cy + w.u[1] * r * Math.cos(t) + n[1] * o, CLK + r * Math.sin(t)] as V3
    })
    const d = ring(CLK_R, 0.1), fr = ring(CLK_R + 0.15, 0.08)
    face(m.dial, d, [n[0], n[1], 0])
    for (let i = 0; i < segc; i++) { const j = (i + 1) % segc; face(m.trim, [fr[i], fr[j], d[j], d[i]], [n[0], n[1], 0]) }
    if (det) {
      // hands and the twelve hour marks, in white
      const P = (s: number, z: number, o = 0.17): V3 => [cx + w.u[0] * s + n[0] * o, cy + w.u[1] * s + n[1] * o, CLK + z]
      for (const [ang, ln, wd] of [[Math.PI * 0.5, 0.95, 0.05], [Math.PI * 1.0, 0.65, 0.07]] as [number, number, number][]) {
        const ex = Math.cos(ang) * ln, ez = Math.sin(ang) * ln, px = -Math.sin(ang) * wd, pz = Math.cos(ang) * wd
        face(m.trim, [P(px, pz), P(ex + px, ez + pz), P(ex - px, ez - pz), P(-px, -pz)], [n[0], n[1], 0])
      }
      for (let k = 0; k < 12; k++) {
        const t = (2 * Math.PI * k) / 12, r0 = CLK_R - 0.28, r1 = CLK_R - 0.08, px = -Math.sin(t) * 0.05, pz = Math.cos(t) * 0.05
        face(m.trim, [P(Math.cos(t) * r0 + px, Math.sin(t) * r0 + pz, 0.17), P(Math.cos(t) * r1 + px, Math.sin(t) * r1 + pz, 0.17), P(Math.cos(t) * r1 - px, Math.sin(t) * r1 - pz, 0.17), P(Math.cos(t) * r0 - px, Math.sin(t) * r0 - pz, 0.17)], [n[0], n[1], 0])
      }
      // the small arched vent low on the front, over the roof line
      if (side === 0) archPanel(m.win, w, c, 0.9, PL + 15.4, PL + 15.6, 0.04, 6)
    }
    // merlons along the parapet: five a side, the corners shared
    const nM = 5
    for (let k = 0; k < nM; k++) {
      const s0 = (k * L) / (nM - 1) - 0.35, s1 = s0 + 0.7
      wbox(m.coral, w, Math.max(-0.05, s0), Math.min(L + 0.05, s1), -0.45, 0.05, T3, T4, 'b')
    }
  }
  // the parapet's inner face and the tower roof
  walls(m.coral, rect(x0 + 0.45, y0 + 0.45, x1 - 0.45, y1 - 0.45).reverse(), T2, T3)
  cap(m.coral, rect(x0, y0, x1, y1).map(([x, y]) => [x * 0.999, y] as XY), T3)
  cap(m.roof, rect(x0 + 0.45, y0 + 0.45, x1 - 0.45, y1 - 0.45), T2 + 0.1)
}

function build(det: boolean): Mat {
  const m: Mat = { coral: new Part(), trim: new Part(), roof: new Part(), win: new Part(), door: new Part(), dial: new Part() }
  hall(m, det)
  front(m, det)
  tower(m, det)
  return m
}

// the church is floodlit at night, the front and tower most
const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.1 : p[1] < -18 || p[2] > 16 ? 0.9 : 0.3)
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.coral, material: { ...finish('kawaiahao-coral', 0xc9c5b8), floodlight: flood } },
    { part: m.trim, material: { ...finish('kawaiahao-trim', 0xf2efe6), floodlight: flood } },
    { part: m.roof, material: finish('kawaiahao-slate', 0x8a8d88) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: finish('kawaiahao-oak', 0xa4804e) },
    { part: m.dial, material: finish('kawaiahao-dial', 0x2b3550) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Kawaiahaʻo Church', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: T4,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
