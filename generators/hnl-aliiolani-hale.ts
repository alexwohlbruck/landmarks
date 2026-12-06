/**
 * Aliʻiōlani Hale, 417 South King Street, Honolulu (1871-74; designed by
 * Thomas Rowe, adapted and built by Robert Stirling; interior rebuilt
 * 1911-12; rear addition 1941-42; NRHP 72000414), now the Hawaiʻi Supreme
 * Court and the King Kamehameha V Judiciary History Center — original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-aliiolani-hale.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the building's own axes: catalog bearing 235.6
 * (the OSM outline's walls run at 55.6 / 235.6 and 145.5 / 325.5 degrees).
 * Model -y is the King Street front (mauka, north-east, facing ʻIolani
 * Palace), +y the rear (makai), +x the north-west (Mililani Street) side.
 * Anchor = area centroid of the OSM outline way/142312050: -157.8601479,
 * 21.3054133. The front is symmetric about x = XC (-0.35), where the
 * tower's axis lies in OSM; geometry is built about 0 and shifted.
 *
 * Identity, in order: the square central clock tower, three stages above
 * the roof line, with four clock faces, a balustraded flat top and corner
 * finials; the long two-storey King Street front: rusticated end wings
 * with three round-arched windows a floor, quoined corners, and between
 * them two-storey colonnaded lanai (verandas) with a balustraded balcony;
 * the string course and the heavy main cornice with a balustrade along the
 * whole roof line and urn finials over the wing corners; the arched entrance
 * at the tower's foot; the buff concrete-block walls; low hip roofs hidden
 * behind the balustrade; the rear H of the 1941 addition round two courts.
 *
 * Evidence
 * - OSM way/142312050 (Ali'iolani Hale, building=civic, height 16, 2
 *   levels): one outline, the 1874 front range (52.9 x 36 m, wings
 *   projecting 1.7 m past the lanai front, the tower 7.1 m wide projecting
 *   with them), a 22 m wide connector, and the 1941 rear range (53 x 18.5 m)
 *   with open courts either side of the connector. No building:part ways.
 * - HABS HI-18 (1967 measured drawings, public domain, Library of Congress
 *   via Commons): sheet 4, Mauka (King St.) elevation, scaled to the OSM
 *   width: string course 6.0 m, main cornice 11.5 m, balustrade top 12.2 m,
 *   wing-corner finials 13.3 m; three windows a floor in each 12.1 m wing at
 *   3.2 m spacing; lanai with paired columns between three bays a floor.
 *   Sheet 6, tower elevation, dimensioned: 23'-6" x 20'-10" (7.16 x 6.35 m);
 *   stages 19'-10.5", 17'-11.5", 20'-1.5", 15'-10.5" and a 4'-0" parapet
 *   (6.06 / 11.53 / 17.66 / 22.5 / 23.72 m); entrance arch 2.5 m wide; clock
 *   dial 2.2 m; two arched windows in the third stage; a narrow arched
 *   window either side of the clock. Sheet 7: windows 5'-0" wide; urn
 *   finials with a ball on square pedestals.
 *   https://commons.wikimedia.org/wiki/File:Aliiolani_Hale,_463_King_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,3-_(sheet_4_of_12).tif
 *   https://commons.wikimedia.org/wiki/File:Aliiolani_Hale,_463_King_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,3-_(sheet_6_of_12).png
 *   https://commons.wikimedia.org/wiki/File:Aliiolani_Hale,_463_King_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,3-_(sheet_7_of_12).tif
 *   Sheet 1 (history): the rear (makai) addition of 1941-42 "practically
 *   doubled the original building".
 * - Lidar: USGS_LPC_HI_Oahu_2012_LAS_2015 (flown 2012), 0.5 m grid, read
 *   in the model frame. It sits about 3 m / 2 m off the OSM outline; the
 *   model follows OSM. Above the King Street ground: the tower top 22.7
 *   (HABS 23.7 to the parapet top); the lanai roofs and balustrade line
 *   11.7-12.4; the wing hip roofs with ridges along the wings at 14.2; two
 *   parallel hips over the centre of the front range (ridges 14.3 and 14.1);
 *   two hips along the connector (14.0) with a flat strip between; the rear
 *   range eaves 10.7-11.5 and ridges 14.0. Trees fill both courts.
 * - USGS NAIP: red-brown hip roofs on every range, pale flat roofs between
 *   them (the lanai roofs, the strip behind the front range, the middle of
 *   the connector, the rear range's edges).
 * - Terrain (Mapterhorn z15): the ground falls about 0.7 m from the King
 *   Street front to the makai rear (lidar ground: 0.5 m); y = 0 is the low
 *   rear, so every height measured from the front ground has PL = 0.7
 *   added; elevation 0.
 * - Colours from the daylight photos: grey-buff concrete block pulled to
 *   the palette's lightness #d3c8ae, trim a shade lighter, the shaded
 *   lanai walls #857a66, roofs a dull red-brown #8a6b5e (NAIP shows them
 *   red-brown, the street photos darker), the flat roofs as pale as the
 *   trim, the clock dials dark (drawn as window so they glow at night; the
 *   clock is lit), koa doors and the gilt hands dark brown.
 *
 * Photos (all evidence):
 *  - Aliiolani Hale - Honolulu.jpg, Farragutful, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Aliiolani_Hale_-_Honolulu.jpg
 *  - Aliʻiolani Hale (51872680638).jpg, Gage Skidmore, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Ali%CA%BBiolani_Hale_(51872680638).jpg
 *  - Aliʻiōlani Hale from side.jpg, Mordomo, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Ali%CA%BBi%C5%8Dlani_Hale_from_side.jpg
 *  - Aliiolani Hale (2846900127).jpg, (2847732892).jpg, (2847734310).jpg,
 *    Cliff from Arlington, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Aliiolani_Hale_(2846900127).jpg
 *  - Aliiolani Hale, Oahu, Hawaii.jpg, Reweaver33, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Aliiolani_Hale,_Oahu,_Hawaii.jpg
 *  - Aliʻiōlani Hale at midday.jpg, Coolcaesar, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Ali%CA%BBi%C5%8Dlani_Hale_at_midday.jpg
 *  - Court Building in Honolulu.jpg, Meweldon, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Court_Building_in_Honolulu.jpg
 *  - Aliiolani Hale building in Honolulu, ewen and donabel, CC BY 2.0
 *    https://www.flickr.com/photos/85979850@N00/8038197721
 * Look-only (non-commercial licences, not used for shape): wallyg's
 * Flickr set "Capitol District: Ali'iōlani Hale" (CC BY-NC-ND 2.0).
 *
 * Doubts: no licensed photo shows the side walls beyond the first bays or
 * the 1941 rear range; they carry the wings' window rhythm, string course
 * and cornice, without the balustrade, and their roofs follow lidar and
 * NAIP. The front range's inner roof layout is read from lidar and NAIP.
 * The assignment notes spoke of a pyramidal or mansard tower top: HABS and
 * every photo show a flat top with a balustrade and four urn finials, so
 * that is what is built.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, lathe, walls, type XY } from './chi-aon-center'

const ID = 'hnl-aliiolani-hale'
const ANCHOR: [number, number] = [21.3054133, -157.8601479]
const BEARING = 235.6
const XC = -0.35

type Mat = { stone: Part; trim: Part; roof: Part; flat: Part; win: Part; door: Part; shade: Part }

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

// ---- heights (from the low rear ground; PL lifts the King Street ground) ----
const PL = 0.7
const PLINTH = PL + 0.9
const STR0 = PL + 5.8, STR1 = PL + 6.3 // string course
const COR0 = PL + 10.9, COR1 = PL + 11.5 // main cornice
const BAL1 = PL + 12.5 // balustrade top
const PED1 = PL + 12.75 // pedestal tops at the wing corners
const RIDGE_W = PL + 14.2, RIDGE_C1 = PL + 14.3, RIDGE_C2 = PL + 14.1, RIDGE_R = PL + 14.0

// ---- plan (built about the tower axis; shifted by XC at the end) ----
const HW = 26.45 // half the front
const WING = 14.3 // the wings run from |x| 14.3 to HW
const YF = -35.8 // wing and tower front
const YL = -34.1 // lanai front (columns)
const YLB = -31.1 // lanai back wall
const YB = 0.0 // back of the front range
const TW = 3.58, TY1 = YF + 6.35 // tower half-width and back
const CON = { x0: -9.55, x1: 12.65, y0: 0, y1: 21.3 }
const REAR = { x0: -26.5, x1: 26.35, y0: 21.3, y1: 39.8, cx0: -14.55, cx1: 13.45, cy1: 38.0 }

// ---- the tower (HABS sheet 6) ----
const T1 = PL + 6.06, T2 = PL + 11.53, T3 = PL + 17.66, T4 = PL + 22.5, T5 = PL + 23.72

/** Hip roof over a rectangle; ridge along the long axis; eaves at ze, ridge at zr. */
function hipRoof(p: Part, x0: number, y0: number, x1: number, y1: number, ze: number, zr: number) {
  const dx = x1 - x0, dy = y1 - y0, run = Math.min(dx, dy) / 2, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const A: V3 = [x0, y0, ze], B: V3 = [x1, y0, ze], C: V3 = [x1, y1, ze], D: V3 = [x0, y1, ze]
  if (dx >= dy) {
    const r0: V3 = [x0 + run, cy, zr], r1: V3 = [x1 - run, cy, zr]
    face(p, [A, B, r1, r0], [0, -1, 1]); face(p, [C, D, r0, r1], [0, 1, 1]); face(p, [B, C, r1], [1, 0, 1]); face(p, [D, A, r0], [-1, 0, 1])
  } else {
    const r0: V3 = [cx, y0 + run, zr], r1: V3 = [cx, y1 - run, zr]
    face(p, [B, C, r1, r0], [1, 0, 1]); face(p, [D, A, r0, r1], [-1, 0, 1]); face(p, [A, B, r0], [0, -1, 1]); face(p, [C, D, r1], [0, 1, 1])
  }
}

/** A balustrade along a wall line, standing at offset o (its centre) from 'a'. */
function balustrade(m: Mat, w: W, s0: number, s1: number, o: number, z0: number, z1: number, det: boolean, posts: number[] = []) {
  const t = 0.4
  if (!det) {
    wbox(m.trim, w, s0, s1, o - t / 2, o + t / 2, z0, z1, 'b')
  } else {
    wbox(m.trim, w, s0, s1, o - t / 2, o + t / 2, z0, z0 + 0.22, 'b')
    wbox(m.trim, w, s0, s1, o - t / 2 - 0.04, o + t / 2 + 0.04, z1 - 0.16, z1, 'b')
    const n = Math.max(1, Math.round((s1 - s0) / 0.42))
    for (let i = 0; i < n; i++) {
      const s = s0 + (i + 0.5) * (s1 - s0) / n
      wbox(m.trim, w, s - 0.07, s + 0.07, o - 0.07, o + 0.07, z0 + 0.22, z1 - 0.16, 'bt')
    }
  }
  for (const s of posts) wbox(m.trim, w, s - 0.32, s + 0.32, o - 0.3, o + 0.3, z0, z1 + 0.12, 'b')
}

/** An urn finial with a ball, on a pedestal top at z. */
function finial(m: Mat, x: number, y: number, z: number, det: boolean, scale = 1) {
  const k = scale
  if (!det) {
    walls(m.trim, rect(x - 0.22 * k, y - 0.22 * k, x + 0.22 * k, y + 0.22 * k), z, z + 0.55 * k)
    face(m.trim, [[x - 0.22 * k, y - 0.22 * k, z + 0.55 * k], [x + 0.22 * k, y - 0.22 * k, z + 0.55 * k], [x + 0.22 * k, y + 0.22 * k, z + 0.55 * k], [x - 0.22 * k, y + 0.22 * k, z + 0.55 * k]], [0, 0, 1])
    lathe(m.trim, x, y, [[0, z + 0.5 * k], [0.24 * k, z + 0.6 * k], [0.26 * k, z + 0.75 * k], [0.2 * k, z + 0.92 * k], [0, z + 1.02 * k]], 6)
    return
  }
  lathe(m.trim, x, y, [[0.3 * k, z], [0.3 * k, z + 0.12 * k], [0.12 * k, z + 0.2 * k], [0.12 * k, z + 0.32 * k], [0.24 * k, z + 0.42 * k],
    [0.27 * k, z + 0.6 * k], [0.13 * k, z + 0.74 * k], [0.08 * k, z + 0.8 * k], [0.22 * k, z + 0.88 * k], [0.25 * k, z + 1.02 * k], [0.2 * k, z + 1.16 * k], [0.08 * k, z + 1.24 * k], [0, z + 1.32 * k]], 10)
}

/** A column (low: a square pier; detail: a round shaft with base and capital). */
function column(m: Mat, w: W, s: number, o: number, z0: number, z1: number, det: boolean, r = 0.27) {
  if (!det) { wbox(m.trim, w, s - r, s + r, o - r, o + r, z0, z1, 'bt'); return }
  const [x, y] = WP(w, s, o, 0)
  lathe(m.trim, x, y, [[r + 0.1, z0], [r + 0.1, z0 + 0.25], [r, z0 + 0.32], [r * 0.86, z1 - 0.45], [r + 0.04, z1 - 0.38], [r + 0.16, z1 - 0.2], [r + 0.16, z1]], 8)
}

/** Windows of the wing type: a round-arched one on each floor, in a band of bays. */
function wingWindows(m: Mat, w: W, centres: number[], det: boolean, floors = [0, 1]) {
  const seg = det ? 8 : 6
  for (const s of centres) {
    if (floors.includes(0)) {
      archPanel(m.win, w, s, 1.6, PLINTH + 0.25, PL + 3.6, 0.04, seg)
      if (det) {
        archBand(m.trim, w, s, 0.8, 1.12, PL + 3.6, 0, 0.14, seg)
        wbox(m.trim, w, s - 1.12, s - 0.8, 0, 0.14, PLINTH + 0.25, PL + 3.6, 'bk')
        wbox(m.trim, w, s + 0.8, s + 1.12, 0, 0.14, PLINTH + 0.25, PL + 3.6, 'bk')
        wbox(m.trim, w, s - 1.0, s + 1.0, 0, 0.18, PLINTH + 0.05, PLINTH + 0.25, 'k')
      }
    }
    if (floors.includes(1)) {
      archPanel(m.win, w, s, 1.5, PL + 6.75, PL + 9.15, 0.04, seg)
      if (det) {
        archBand(m.trim, w, s, 0.75, 1.0, PL + 9.15, 0, 0.14, seg)
        wbox(m.trim, w, s - 1.0, s - 0.75, 0, 0.14, PL + 6.75, PL + 9.15, 'bk')
        wbox(m.trim, w, s + 0.75, s + 1.0, 0, 0.14, PL + 6.75, PL + 9.15, 'bk')
        wbox(m.trim, w, s - 0.95, s + 0.95, 0, 0.2, PL + 6.5, PL + 6.75, 'k')
        // the keystone and the moulded hood over the upper arch
        wbox(m.trim, w, s - 0.17, s + 0.17, 0, 0.2, PL + 9.75, PL + 10.25, 'k')
      }
    }
  }
}
const spread = (L: number, bay: number, end = 1.6) => {
  const n = Math.max(1, Math.round((L - 2 * end) / bay)), out: number[] = []
  for (let i = 0; i < n; i++) out.push(end + (i + 0.5) * (L - 2 * end) / n)
  return out
}

/** Bands that run round a wall: plinth, string course, main cornice. */
function bands(m: Mat, w: W, s0: number, s1: number, det: boolean, cornice = true) {
  // run past the ends by their own depth, so neighbouring bands close the corner
  wbox(m.trim, w, s0 - 0.12, s1 + 0.12, 0, 0.12, 0, PLINTH, 'bk')
  wbox(m.trim, w, s0 - 0.16, s1 + 0.16, 0, 0.16, STR0, STR1, 'k')
  if (cornice) {
    wbox(m.trim, w, s0, s1, 0, 0.22, COR0, COR0 + 0.3, 'k')
    wbox(m.trim, w, s0 - (det ? 0.55 : 0.5), s1 + (det ? 0.55 : 0.5), 0.22, 0.6, COR0 + 0.3, COR1, '')
    if (det) wbox(m.trim, w, s0, s1, 0.22, 0.42, COR0 + 0.12, COR0 + 0.3, 'kt')
  }
}

/** Rusticated quoins at a corner, s at the corner line, going dir (+1 / -1) along the wall. */
function quoins(m: Mat, w: W, s: number, dir: number, z0: number, z1: number, det: boolean) {
  if (!det) {
    const a = s, b = s + dir * 1.0
    wbox(m.stone, w, Math.min(a, b), Math.max(a, b), 0, 0.1, z0, z1, 'bk')
    return
  }
  const h = 0.55, n = Math.floor((z1 - z0) / h)
  for (let i = 0; i < n; i++) {
    const len = i % 2 ? 0.75 : 1.15, a = s, b = s + dir * len
    wbox(m.stone, w, Math.min(a, b), Math.max(a, b), 0, 0.12, z0 + i * h + 0.04, z0 + (i + 1) * h - 0.04, 'bk')
  }
}

// ---------------------------------------------------------------------------------
function frontRange(m: Mat, det: boolean) {
  for (const sg of [-1, 1]) {
    // the end wing, a rusticated block
    const x0 = sg < 0 ? -HW : WING, x1 = sg < 0 ? -WING : HW
    walls(m.stone, rect(x0, YF, x1, YB), 0, COR0)
    const fw = wallOf(x0, YF, x1, YB, 0) // front
    const sw = wallOf(x0, YF, x1, YB, sg < 0 ? 3 : 1) // outer side
    const bw = wallOf(x0, YF, x1, YB, 2) // court side
    const iw = wallOf(x0, YF, x1, YB, sg < 0 ? 1 : 3) // inner side, the lanai's end wall
    const cs = sg < 0 ? [3.0, 6.1, 9.2] : [fw.L - 9.2, fw.L - 6.1, fw.L - 3.0]
    wingWindows(m, fw, cs, det)
    wingWindows(m, sw, spread(sw.L, 3.4), det)
    wingWindows(m, bw, spread(bw.L, 3.4, 1.2), det)
    bands(m, fw, 0, fw.L, det)
    bands(m, sw, 0, sw.L, det)
    bands(m, bw, 0, bw.L, det)
    // the wing's inner side faces the lanai only for its first 1.7 m
    wbox(m.trim, iw, iw.L - (YL - YF), iw.L, 0, 0.16, STR0, STR1, 'k')
    for (const [w, s, d] of [[fw, 0, 1], [fw, fw.L, -1], [sw, 0, 1], [sw, sw.L, -1]] as [W, number, number][]) quoins(m, w, s, d, PLINTH, COR0, det)
    // the balustrade round the wing's front and outer side, pedestals and urns at the corners
    const o = 0.3
    const fx0 = sg < 0 ? 0 : 0, fx1 = fw.L
    balustrade(m, fw, fx0, fx1, o, COR1, BAL1, det, [0.35, fw.L - 0.35])
    balustrade(m, sw, 0.6, sw.L, o, COR1, BAL1, det, det ? [sw.L / 3, (2 * sw.L) / 3] : [])
    for (const s of [0.35, fw.L - 0.35]) {
      const p = WP(fw, s, o, 0)
      wbox(m.trim, fw, s - 0.42, s + 0.42, o - 0.42, o + 0.42, COR1, PED1, 'b')
      finial(m, p[0], p[1], PED1, det, 1.1)
    }
    // the wing's hip roof behind the balustrade
    hipRoof(m.roof, x0 + 0.5, YF + 0.5, x1 - 0.5, YB - 0.4, COR1, RIDGE_W)
    cap(m.roof, rect(x0, YF, x1, YB), COR1)
  }
  // the centre: lanai either side of the tower
  for (const sg of [-1, 1]) {
    const x0 = sg < 0 ? -WING : TW, x1 = sg < 0 ? -TW : WING
    const L = x1 - x0
    // the back wall of the lanai, the floor slab between storeys and the roof over it
    walls(m.stone, rect(x0, YLB, x1, YB), 0, COR0)
    const back = wallOf(x0, YLB, x1, YB, 0)
    wquad(m.shade, back, 0, L, 0.02, 0, COR0) // the lanai's back wall, in its own shadow
    const bc = [0.18, 0.5, 0.82].map((f) => f * L)
    for (const s of bc) {
      archPanel(m.win, back, s, 1.5, PLINTH + 0.2, PL + 3.7, 0.05, det ? 8 : 6)
      archPanel(m.win, back, s, 1.4, PL + 7.2, PL + 9.3, 0.05, det ? 8 : 6)
      if (det) { archBand(m.shade, back, s, 0.75, 1.0, PL + 3.7, 0.02, 0.12, 8); archBand(m.shade, back, s, 0.7, 0.95, PL + 9.3, 0.02, 0.12, 8) }
    }
    const fl = wallOf(x0, YL, x1, YLB, 0)
    // the balcony slab and its fascia (entablature) on the column line
    face(m.shade, [[x0, YL, STR0], [x1, YL, STR0], [x1, YLB, STR0], [x0, YLB, STR0]], [0, 0, -1])
    face(m.stone, [[x0, YL + 0.3, PL + 0.6], [x1, YL + 0.3, PL + 0.6], [x1, YLB, PL + 0.6], [x0, YLB, PL + 0.6]], [0, 0, 1])
    wbox(m.trim, fl, 0, L, -0.3, 0.12, STR0, STR1 + 0.2, 'blr')
    wbox(m.trim, fl, 0, L, -0.3, 0.12, 0, PL + 0.6, 'blr')
    // the lanai ceiling under the main cornice, and its flat roof
    face(m.shade, [[x0, YL, COR0], [x1, YL, COR0], [x1, YLB, COR0], [x0, YLB, COR0]], [0, 0, -1])
    cap(m.flat, rect(x0, YL, x1, YLB), COR1)
    bands(m, fl, 0, L, det)
    // columns on the front line, pairs between the bays and singles at the ends
    const cols = [0.07, 0.29, 0.41, 0.59, 0.71, 0.93].map((f) => f * L)
    for (const s of cols) {
      column(m, fl, s, -0.1, PL + 0.6, STR0, det)
      column(m, fl, s, -0.1, STR1 + 0.2, COR0, det, 0.25)
    }
    // the end piers against the wing and the tower
    wbox(m.stone, fl, 0, 0.55, -0.4, 0.1, 0, COR0, 'bkl')
    wbox(m.stone, fl, L - 0.55, L, -0.4, 0.1, 0, COR0, 'bkr')
    // the balcony's balustrade between the columns, and the roof-line balustrade
    balustrade(m, fl, 0.55, L - 0.55, -0.12, STR1 + 0.2, STR1 + 1.15, det)
    balustrade(m, fl, 0, L, 0.3, COR1, BAL1, det, det ? cols.filter((_, i) => i === 0 || i === 5) : [])
    // the hip roofs over the middle of the front range, and the flat strip behind
  }
  hipRoof(m.roof, -WING - 0.3, YLB, WING + 0.3, -17.5, COR1, RIDGE_C1)
  hipRoof(m.roof, -WING - 0.3, -17.5, WING + 0.3, -3.0, COR1, RIDGE_C2)
  cap(m.flat, rect(-WING, -3.0, WING, YB), COR1)
  // the court-side face of the centre, between the wings and the connector
  for (const [x0, x1] of [[-WING, CON.x0], [CON.x1, WING]]) {
    const w = wallOf(x0, YLB, x1, YB, 2)
    wingWindows(m, w, spread(w.L, 3.4, 0.8), det)
    bands(m, w, 0, w.L, det)
  }
}

function connectorAndRear(m: Mat, det: boolean) {
  // the connector between the front range and the rear addition
  walls(m.stone, rect(CON.x0, CON.y0, CON.x1, CON.y1), 0, COR0)
  for (const side of [1, 3]) {
    const w = wallOf(CON.x0, CON.y0, CON.x1, CON.y1, side)
    wingWindows(m, w, spread(w.L, 3.4, 1.2), det)
    bands(m, w, 0, w.L, det)
  }
  hipRoof(m.roof, CON.x0 - 0.3, CON.y0 - 1, CON.x0 + 7.6, CON.y1 + 1, COR1, PL + 14.0)
  hipRoof(m.roof, CON.x1 - 7.6, CON.y0 - 1, CON.x1 + 0.3, CON.y1 + 1, COR1, PL + 14.0)
  cap(m.flat, rect(CON.x0, CON.y0, CON.x1, CON.y1), COR1)
  // the 1941 rear range: wings and a centre block, cornice, hip roofs
  const R = REAR
  const blocks: [number, number, number, number][] = [[R.x0, R.y0, R.cx0, R.y1], [R.cx0, R.y0, R.cx1, R.cy1], [R.cx1, R.y0, R.x1, R.y1]]
  for (const [x0, y0, x1, y1] of blocks) walls(m.stone, rect(x0, y0, x1, y1), 0, COR0)
  const faces: [W, number, number][] = [
    [wallOf(R.x0, R.y0, R.cx0, R.y1, 0), 0.8, 0.8], [wallOf(R.x0, R.y0, R.cx0, R.y1, 3), 1.2, 1.2], [wallOf(R.x0, R.y0, R.cx0, R.y1, 2), 1.2, 1.2],
    [wallOf(R.cx1, R.y0, R.x1, R.y1, 0), 0.8, 0.8], [wallOf(R.cx1, R.y0, R.x1, R.y1, 1), 1.2, 1.2], [wallOf(R.cx1, R.y0, R.x1, R.y1, 2), 1.2, 1.2],
    [wallOf(R.cx0, R.y0, R.cx1, R.cy1, 2), 1.2, 1.2],
  ]
  for (const [w] of faces) {
    wingWindows(m, w, spread(w.L, 3.4, 1.2), det)
    bands(m, w, 0, w.L, det)
  }
  // the centre block's court faces, either side of the connector
  for (const [x0, x1] of [[R.cx0, CON.x0], [CON.x1, R.cx1]]) {
    const w = wallOf(x0, R.y0, x1, R.cy1, 0)
    wingWindows(m, w, spread(w.L, 3.4, 0.8), det)
    bands(m, w, 0, w.L, det)
  }
  hipRoof(m.roof, R.x0 + 0.2, R.y0 + 0.2, R.cx0 - 0.2, R.y1 - 0.2, COR1, RIDGE_R)
  hipRoof(m.roof, R.cx1 + 0.2, R.y0 + 0.2, R.x1 - 0.2, R.y1 - 0.2, COR1, RIDGE_R)
  hipRoof(m.roof, R.cx0 - 1.0, R.y0 + 2.6, R.cx1 + 1.0, R.cy1 - 1.6, COR1, RIDGE_R)
  for (const [x0, y0, x1, y1] of blocks) cap(m.flat, rect(x0, y0, x1, y1), COR1)
}

function tower(m: Mat, det: boolean) {
  const x0 = -TW, x1 = TW, y0 = YF, y1 = TY1, L = 2 * TW
  walls(m.stone, rect(x0, y0, x1, y1), 0, T4)
  const seg = det ? 10 : 8
  for (let side = 0; side < 4; side++) {
    const w = wallOf(x0, y0, x1, y1, side), Ls = w.L
    const front = side === 0
    // corner piers up the whole tower, the stage cornices
    for (const [a, b] of [[0, 0.75], [Ls - 0.75, Ls]]) wbox(m.stone, w, a, b, 0, 0.14, 0, T4, 'bk')
    for (const [z0, z1, pr] of [[T2 - 0.5, T2 + 0.2, 0.5], [T3 - 0.55, T3, 0.55], [T4 - 0.55, T4, 0.6]] as [number, number, number][]) {
      if (z0 > COR1 - 0.6 || side === 0) wbox(m.trim, w, -pr, Ls + pr, 0, pr, z0, z1, '')
    }
    // the frieze under the third stage's cornice and the clock stage's base
    wbox(m.trim, w, 0.75, Ls - 0.75, 0, 0.18, T2 + 0.2, T2 + 0.75, 'bk') // between the corner piers
    // third stage: two tall arched windows between engaged columns
    for (const f of [0.29, 0.71]) {
      archPanel(m.win, w, f * Ls, 0.95, T2 + 1.2, T3 - 1.8, 0.05, seg)
      if (det) archBand(m.trim, w, f * Ls, 0.48, 0.68, T3 - 1.8, 0, 0.14, seg)
    }
    for (const f of [0.13, 0.44, 0.56, 0.87]) column(m, w, f * Ls, 0.2, T2 + 0.75, T3 - 0.55, det, 0.21)
    // clock stage: the dial in a round frame, a narrow arched window either side
    const zc = PL + 20.5
    {
      const [cx, cy] = WP(w, Ls / 2, 0.06, 0), n = w.n
      const ring = (r: number, o: number): V3[] => Array.from({ length: seg + 6 }, (_, i) => {
        const t = (2 * Math.PI * i) / (seg + 6)
        return [cx + w.u[0] * r * Math.cos(t) + n[0] * o, cy + w.u[1] * r * Math.cos(t) + n[1] * o, zc + r * Math.sin(t)] as V3
      })
      const d = ring(1.1, 0.12), fr = ring(1.4, 0.06)
      face(m.win, d, [n[0], n[1], 0])
      for (let i = 0; i < d.length; i++) { const j = (i + 1) % d.length; face(m.trim, [fr[i], fr[j], d[j], d[i]], [n[0], n[1], 0]) }
      if (det) {
        // gilt hands as bold bars: ten past ten, as the photos show
        for (const [ang, len] of [[Math.PI * 0.82, 0.62], [Math.PI * 0.2, 0.88]] as [number, number][]) {
          const ex = Math.cos(ang) * len, ez = Math.sin(ang) * len, px = -Math.sin(ang) * 0.06, pz = Math.cos(ang) * 0.06
          const P = (s: number, z: number): V3 => [cx + w.u[0] * s + n[0] * 0.16, cy + w.u[1] * s + n[1] * 0.16, zc + z]
          face(m.door, [P(px, pz), P(ex + px, ez + pz), P(ex - px, ez - pz), P(-px, -pz)], [n[0], n[1], 0])
        }
      }
    }
    for (const f of [0.17, 0.83]) {
      archPanel(m.win, w, f * Ls, 0.8, PL + 19.1, PL + 21.1, 0.05, det ? 8 : 6)
      if (det) archBand(m.trim, w, f * Ls, 0.4, 0.52, PL + 21.1, 0, 0.12, 8)
    }
    wbox(m.trim, w, 0.75, Ls - 0.75, 0, 0.16, T3 + 0.05, T3 + 0.45, 'bk')
    // the parapet: a balustrade with corner pedestals
    balustrade(m, w, 0.75, Ls - 0.75, 0.25, T4, T5, det)
    // lower stages on the faces that show: the second storey's blind windows and columns
    if (front) {
      for (const f of [0.3, 0.7]) archPanel(m.stone, w, f * Ls, 1.3, PL + 7.0, PL + 9.4, 0.06, det ? 8 : 6)
      for (const f of [0.12, 0.5, 0.88]) {
        column(m, w, f * Ls, 0.3, STR1 + 0.2, COR0, det, 0.26)
        column(m, w, f * Ls, 0.3, PLINTH, STR0, det, 0.28)
      }
      for (const f of [0.3, 0.7]) wbox(m.trim, w, f * Ls - 0.9, f * Ls + 0.9, 0, 0.3, STR1 + 0.2, STR1 + 1.0, det ? 'b' : 'b')
      // the entrance: a round arch with koa doors, its moulded surround and keystone
      archPanel(m.door, w, Ls / 2, 2.1, PL + 0.6, PL + 3.2, 0.05, seg)
      archBand(m.trim, w, Ls / 2, 1.05, 1.5, PL + 3.1, 0, 0.25, seg)
      wbox(m.trim, w, Ls / 2 - 1.5, Ls / 2 - 1.05, 0, 0.25, PL, PL + 3.1, 'bk')
      wbox(m.trim, w, Ls / 2 + 1.05, Ls / 2 + 1.5, 0, 0.25, PL, PL + 3.1, 'bk')
      wbox(m.trim, w, Ls / 2 - 0.3, Ls / 2 + 0.3, 0, 0.32, PL + 4.25, PL + 4.85, 'bk')
      bands(m, w, 0, Ls, det)
      // the steps up to the door
      wbox(m.trim, w, Ls / 2 - 1.8, Ls / 2 + 1.8, 0, 1.0, 0, PL + 0.6, 'b')
    }
  }
  // the tower roof, pedestals and urns at the corners, the flagstaff
  cap(m.flat, rect(x0, y0, x1, y1), T4)
  for (const [x, y] of [[x0 + 0.38, y0 + 0.38], [x1 - 0.38, y0 + 0.38], [x1 - 0.38, y1 - 0.38], [x0 + 0.38, y1 - 0.38]]) {
    walls(m.trim, rect(x - 0.45, y - 0.45, x + 0.45, y + 0.45), T4, T5 + 0.25)
    cap(m.trim, rect(x - 0.45, y - 0.45, x + 0.45, y + 0.45), T5 + 0.25)
    finial(m, x, y, T5 + 0.25, det, 1.2)
  }
  if (det) lathe(m.trim, 0, (y0 + y1) / 2, [[0.12, T4], [0.1, T4 + 3], [0.05, T4 + 9.5], [0.11, T4 + 9.6], [0, T4 + 9.8]], 6)
}

function build(det: boolean): Mat {
  const m: Mat = { stone: new Part(), trim: new Part(), roof: new Part(), flat: new Part(), win: new Part(), door: new Part(), shade: new Part() }
  m.flat = m.trim // the flat roofs are as pale as the trim; one material
  frontRange(m, det)
  connectorAndRear(m, det)
  tower(m, det)
  for (const p of new Set(Object.values(m))) for (let i = 0; i < p.pos.length; i += 3) p.pos[i] += XC
  return m
}

// floodlit: the King Street front and the tower; the rest catches a little spill
const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.1 : p[1] < -28 || p[2] > 13 ? 0.85 : 0.2)
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.stone, material: { ...finish('aliiolani-stone', 0xd3c8ae), floodlight: flood } },
    { part: m.trim, material: { ...finish('aliiolani-trim', 0xe4dcc8), floodlight: flood } },
    { part: m.roof, material: finish('aliiolani-roof', 0x8a6b5e) },
    { part: m.shade, material: finish('aliiolani-lanai', 0x857a66) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: finish('aliiolani-koa', 0x5e4636) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Aliʻiōlani Hale', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: T5 + 1.6,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
