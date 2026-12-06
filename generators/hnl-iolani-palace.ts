/**
 * ʻIolani Palace (Hale Aliʻi ʻIolani), King and Richards Streets, Honolulu
 * (1879-82; T. J. Baker, C. J. Wall, Isaac Moore; "American Florentine";
 * NRHP 66000293, NHL) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-iolani-palace.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the palace's own axes: catalog bearing 49.2 (the
 * long walls of the OSM outline run at 139.0 / 319.0 degrees, the short ones
 * at 49.1 / 229.3). Model -y is the King Street front (south-west, makai),
 * +y the Hotel Street back, +x the Punchbowl Street end (south-east), -x
 * the Richards Street end. Anchor = centroid of the OSM outline way/67136074:
 * -157.8587653, 21.3068151.
 *
 * Identity, in order: the four square corner towers with quoined piers and
 * small concave mansard caps, each face with a rosette in an arched dormer;
 * the taller central pavilion tower on both long fronts, with its four
 * arched windows, its taller concave mansard and its big arched rosette
 * dormer; the two-storey lanai (verandas) on every side: slender cast-iron
 * columns carrying arches, a frieze band between the floors and the
 * balustrades; the grand central stair on each front; the raised,
 * rusticated basement with its arched windows; the heavy bracketed cornice
 * with the pierced concrete railing over it; the pale stucco walls and the
 * dark slate hip roof and mansards; the golden-lit tower windows.
 *
 * Evidence
 * - Plan: HABS HI-1 (Historic American Buildings Survey, 1966, public
 *   domain), sheet 3 "First floor plan": 139'-7" x 99'-3" overall
 *   (42.55 x 30.25 m; the OSM outline measures 42.5 x 30.3), lanai 11'-9"
 *   deep on the fronts and 11'-8" on the ends (3.58 / 3.56 m), the corner
 *   tower rooms about 15 ft (4.6 m) square, the stairs 7'-10.5" + 5' + 9'
 *   (6.7 m) out from the lanai. Sheet 2 (basement plan): the dry areaway
 *   6 ft wide round the basement (ground, not modelled), the brick-vaulted
 *   stair bases. Sheet 5 (roof plan, cross-section): the slate hip roof with
 *   a small flat built-up top, copper walkways from the central towers, the
 *   central tower about 9.7 x 4.9 m, the corner caps about 4.4 m.
 *   https://commons.wikimedia.org/wiki/File:Iolani_Palace,_King_and_Richards_Streets,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,8-_(sheet_4_of_22).tif
 *   (and sheets 3, 6, 7, 8, 9 of the same set; Commons file numbers run one
 *   ahead of the sheet numbers).
 * - Elevations: HABS HI-1 sheets 6 (King Street) and 7 (Richards Street),
 *   with the level schedule on sheet 7: first floor 100.0 ft, second floor
 *   about 120 ft, roof cornice 139.6 ft, corner tower top 154.3 ft, central
 *   tower top 169.6 ft; the grade beside the building 92.1-93.3 ft and the
 *   areaway floor 85.6 ft. With y = 0 at the grade (92.3 ft): lanai floor
 *   2.3 m, second floor 8.44 m, cornice 14.4 m, corner tower 18.9 m,
 *   central tower 23.5 m (published, HABS). Sheet 8 (exterior details):
 *   first-floor columns 9'-6" shafts with 1'-7" capitals, second-floor
 *   7'-6"; the round arches of the centre pavilion and the segmental arches
 *   of the lanai. The arch crowns, the band heights and the window sizes
 *   are measured off sheets 6 and 7 at their scale bars (9.95 px per foot
 *   on the 1920 px copies). The drawn tower caps measure about 10% taller
 *   than the level schedule, the lidar and the photos all say; the
 *   schedule's heights are used.
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020 collection), 0.5 m
 *   grid, read in this frame: grade 1.9 m above the areaway; lanai roof
 *   14.5-14.8 m, railing top 15.5 m; hip roof from about 14.7 m at
 *   x +-16.2 / y +-10.3 to a flat top at 19.4 m about 14 x 3 m; central
 *   towers 23.5 m, about 5 m deep from the front; corner towers 19.2 m; the
 *   front stair runs out about 6 m and is about 8.6 m wide, with its
 *   landing about 1.2 m up. The lidar sits about 2.7 m south-east of the
 *   OSM outline; the model follows OSM.
 * - USGS NAIP: the plan, the grey hip roof, the pale flat lanai roofs and
 *   the pale walkway cross on the roof.
 * - Colours sampled from the daylight photos: stucco walls #bebebe-#cec8c1
 *   in sun (Farragutful 02), warmer cream in Farragutful 01;
 *   mansards #4c5b71 shade / #8792a1 sun; the lanai
 *   interior in shade #666463, drawn as its own cool mid-dark `lanai-shade`
 *   #7b8188 (the map has no self-shadow, so the lanai is coloured as it
 *   reads in the photos: deep shade behind pale columns); the hip roof
 *   shares the mansards' `slate`, drawn #6d7681 (it reads pale grey
 *   #b0b3b0 in sun in w_lemay's end view but darker than the flat lanai
 *   roofs in NAIP; six materials at most). Stucco drawn a cooler grey
 *   #e0ded8, trim #f8f6f0; the tower and basement windows
 *   golden (#625238 dark gold, curtains and frames), drawn #c4a466.
 *
 * Photos (all evidence):
 *  - Iolani Palace - Honolulu 01.jpg, 02.jpg, Farragutful, CC BY-SA 4.0
 *    (front from the west; the south-east corner from King Street)
 *    https://commons.wikimedia.org/wiki/File:Iolani_Palace_-_Honolulu_01.jpg
 *    https://commons.wikimedia.org/wiki/File:Iolani_Palace_-_Honolulu_02.jpg
 *  - Iolani-palace-honolulu.jpg, Anna, CC BY-SA 3.0 (the front, square on)
 *    https://commons.wikimedia.org/wiki/File:Iolani-palace-honolulu.jpg
 *  - Iolani Palace (14164614262).jpg, Bernard Spragg, CC0 (front, far)
 *    https://commons.wikimedia.org/wiki/File:Iolani_Palace_(14164614262).jpg
 *  - Iolani Palace - A different Perspective.jpg and Iolani Palace 2017.jpg,
 *    Leo Carmona, CC BY-SA 4.0 (the Richards Street end and corners)
 *    https://commons.wikimedia.org/wiki/File:Iolani_Palace_-_A_different_Perspective.jpg
 *    https://commons.wikimedia.org/wiki/File:Iolani_Palace_2017.jpg
 *  - ʻIolani Palace, Honolulu.jpg and (night view).jpg, MPSharwood,
 *    CC BY-SA 4.0 (the Hotel Street side; floodlit at night)
 *    https://commons.wikimedia.org/wiki/File:%CA%BBIolani_Palace,_Honolulu.jpg
 *    https://commons.wikimedia.org/wiki/File:%CA%BBIolani_Palace,_Honolulu_(night_view).jpg
 *  - ‘Iolani Palace, King Street, Honolulu, HI, w_lemay (Flickr
 *    52223396749 the Punchbowl end square on, 52223144863 and 52223616895
 *    the south corners), CC BY-SA 2.0
 *    https://www.flickr.com/photos/59081381@N03/52223396749
 *    https://www.flickr.com/photos/59081381@N03/52223144863
 *    https://www.flickr.com/photos/59081381@N03/52223616895
 *  - Iolani Palace, Honolulu, Hawaii, Scotsman_in_Hawaii, CC BY 2.0 (front
 *    at night) https://www.flickr.com/photos/29068016@N00/5988752347
 *  - ‘Iolani Palace, Honolulu, Hawai‘i, Free Photos by Studio El, CC BY 2.0
 *    (front, far) https://www.flickr.com/photos/184853164@N08/48850055702
 *  The arch springings and crowns (6.55 / 7.3 m, 11.9 / 12.6 m) are
 *  measured on Anna's square-on front photo against the 14.4 m cornice
 *  (23.3 px/m); the HABS sheet draws them about 0.4 m lower.
 *  Published: Wikipedia "ʻIolani Palace"; HABS HI-1 data pages. No
 *  commercial imagery.
 *
 * Ground: the basement stands in a dry areaway 6.6 ft (2.0 m) below the
 * grade (HABS sheets 2, 6, 7; lidar 1.9 m). The map's terrain (Mapterhorn
 * z15) shows that pit under the whole footprint, 1.6-1.9 m below the
 * ground round it, so y = 0 is the areaway floor and the model is built
 * with the grade at AREA = 1.9 m: the basement wall runs down to y = 0, as
 * it does in the areaway, and the stairs' feet sit at the grade. elevation
 * 0. `bun tools/terrain.ts check` prints ok twice. The areaway itself, its
 * curb and railing are the map's ground and are not modelled.
 * Heights quoted in this header are above the grade; add 1.9 m for y.
 *
 * Low model: the massing, the open two-storey lanai with every column (one
 * shaft each), the arch bands, the balustrades as solid bands, the corner
 * and central towers with their mansards, dormers and rosettes, quoined
 * piers as plain pilasters, windows as panels, the stairs.
 * Detail model adds: column capitals and bases, balusters and the cast-iron
 * rail as rails on posts, the cornice brackets, the quoin blocks, the window
 * hoods, the pierced railing as posts, the rosette hubs, the flagpoles, the
 * stair lamps and the roof walkways.
 *
 * Left out: the carved and cast ornament (spandrel rosettes, capitals'
 * leaves, the frieze scrolls), the window joinery, the areaway and its
 * railing, the coat of arms, the basement side stairs (below grade).
 *
 * Doubts: the arcade's bay count and column positions are read from the
 * elevations and photos (4 bays each side of the pavilion on the fronts,
 * 6 on the ends); the Hotel Street front is drawn as the King Street one
 * (HABS: "similar"); the back faces of the central towers and the inner
 * faces of the corner caps are plain (no photo); the tower stage's side
 * windows and the dormers on the central towers' sides are from
 * Farragutful 02 only. Night: floodlit walls (MPSharwood night view), lit
 * windows and doors.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { cap, inset, lathe, walls, type XY } from './chi-aon-center'

const ID = 'hnl-iolani-palace'
const ANCHOR: [number, number] = [21.3068151, -157.8587653]
const BEARING = 49.2

// ---- dimensions -------------------------------------------------------------
const X = 21.27, Y = 15.13 // half the outline (139'-7" x 99'-3")
const LD = 3.58 // lanai depth
const TW = 4.6 // corner tower square
const PH = 4.65, PJ = 1.02 // pavilion half-width and projection
const PIER = 0.9 // pavilion pier width
const F1 = 2.3, F2 = 8.44, COR = 14.4, CR0 = 13.9 // floors, cornice
const RAIL = 15.4 // the pierced railing's top
/** The areaway floor below grade: the map's terrain shows the 2 m dry moat under the footprint, so y = 0 is put there and everything is raised by AREA. */
const AREA = 1.9, G0 = -AREA
const CAP1 = 6.55, CROWN1 = 7.3, CAP2 = 11.9, CROWN2 = 12.6
const TS_TOP = 18.7, CT_M0 = 19.2, CT_TOP = 23.0, CT_CREST = 23.5 // central tower
const KT_M0 = 15.5, KT_TOP = 18.7, KT_CREST = 19.2 // corner towers

type Mat = { stucco: Part; trim: Part; slate: Part; win: Part; gold: Part; shade: Part }
type F = { c: XY; u: XY; n: XY }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const P = (f: F, s: number, o: number, z: number): V3 => [f.c[0] + f.u[0] * s + f.n[0] * o, f.c[1] + f.u[1] * s + f.n[1] * o, z]
const D = (f: F, ds: number, dn: number, dz: number): V3 => [f.u[0] * ds + f.n[0] * dn, f.u[1] * ds + f.n[1] * dn, dz]
const frame = (c: XY, u: XY): F => ({ c, u, n: [u[1], -u[0]] })
/** A frame on a side wall of f through point c, facing sg * f.u; its s runs as -sg * f's o. */
const sideFrame = (f: F, c: V3, sg: number): F => frame([c[0], c[1]], sg > 0 ? [-f.n[0], -f.n[1]] : [f.n[0], f.n[1]])

/** A box in a facade frame: s along, o out, z up. `skip` lists faces left off (f k l r t b). */
function fbox(p: Part, f: F, s0: number, s1: number, o0: number, o1: number, z0: number, z1: number, skip = 'b') {
  const A = (s: number, o: number, z: number) => P(f, s, o, z)
  if (!skip.includes('f')) face(p, [A(s0, o1, z0), A(s1, o1, z0), A(s1, o1, z1), A(s0, o1, z1)], D(f, 0, 1, 0))
  if (!skip.includes('k')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o0, z1), A(s0, o0, z1)], D(f, 0, -1, 0))
  if (!skip.includes('l')) face(p, [A(s0, o0, z0), A(s0, o1, z0), A(s0, o1, z1), A(s0, o0, z1)], D(f, -1, 0, 0))
  if (!skip.includes('r')) face(p, [A(s1, o0, z0), A(s1, o1, z0), A(s1, o1, z1), A(s1, o0, z1)], D(f, 1, 0, 0))
  if (!skip.includes('t')) face(p, [A(s0, o0, z1), A(s1, o0, z1), A(s1, o1, z1), A(s0, o1, z1)], [0, 0, 1])
  if (!skip.includes('b')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o1, z0), A(s0, o1, z0)], [0, 0, -1])
}
/** An arch-headed panel on a facade: rectangle to zr, a semicircle of radius w/2 above. */
function archPanel(p: Part, f: F, s: number, w: number, z0: number, zr: number, o: number, seg = 8) {
  const pts: V3[] = [P(f, s - w / 2, o, z0), P(f, s + w / 2, o, z0)]
  for (let i = 0; i <= seg; i++) { const a = (Math.PI * i) / seg; pts.push(P(f, s + (w / 2) * Math.cos(a), o, zr + (w / 2) * Math.sin(a))) }
  face(p, pts, D(f, 0, 1, 0))
}
/** A flat disc on a facade. */
function disc(p: Part, f: F, s: number, z: number, r: number, o: number, seg = 10) {
  const pts: V3[] = []
  for (let i = 0; i < seg; i++) { const a = (2 * Math.PI * i) / seg; pts.push(P(f, s + r * Math.cos(a), o, z + r * Math.sin(a))) }
  face(p, pts, D(f, 0, 1, 0))
}

/**
 * An arcade band on a facade at o, from s0 to s1, zTop down to zSpring, with
 * arched openings [a, b, crown] cut from its underside; soffits `depth` deep.
 */
function band(m: Mat, f: F, s0: number, s1: number, o: number, zSpring: number, zTop: number, openings: [number, number, number][], depth: number, seg: number, det: boolean) {
  const prof: [number, number][] = [[s0, zSpring]]
  for (const [a, b, crown] of openings) {
    const c = (b - a) / 2, h = Math.min(crown - zSpring, c), sc = (a + b) / 2
    const R = (c * c + h * h) / (2 * h), zc = crown - R, t0 = Math.asin(Math.max(-1, Math.min(1, (zSpring - zc) / R)))
    const arc: [number, number][] = []
    for (let i = 0; i <= seg; i++) { const t = Math.PI - t0 - ((Math.PI - 2 * t0) * i) / seg; arc.push([sc + R * Math.cos(t), zc + R * Math.sin(t)]) }
    prof.push(...arc)
    for (let i = 0; i < seg; i++) {
      const [sa, za] = arc[i], [sb, zb] = arc[i + 1]
      const nm = D(f, sc - (sa + sb) / 2, 0, zc - (za + zb) / 2)
      face(m.stucco, [P(f, sa, o, za), P(f, sb, o, zb), P(f, sb, o - depth, zb), P(f, sa, o - depth, za)], nm)
    }
  }
  prof.push([s1, zSpring])
  for (let i = 0; i < prof.length - 1; i++) {
    const [sa, za] = prof[i], [sb, zb] = prof[i + 1]
    if (sb - sa < 1e-4) continue
    face(m.stucco, [P(f, sa, o, za), P(f, sb, o, zb), P(f, sb, o, zTop), P(f, sa, o, zTop)], D(f, 0, 1, 0))
    if (det) face(m.shade, [P(f, sa, o - depth, za), P(f, sb, o - depth, zb), P(f, sb, o - depth, zTop), P(f, sa, o - depth, zTop)], D(f, 0, -1, 0))
  }
  // flat underside over the capitals
  for (let i = 0; i < prof.length - 1; i++) {
    const [sa, za] = prof[i], [sb, zb] = prof[i + 1]
    if (Math.abs(za - zSpring) < 1e-6 && Math.abs(zb - zSpring) < 1e-6 && sb - sa > 1e-4)
      face(m.stucco, [P(f, sa, o, zSpring), P(f, sb, o, zSpring), P(f, sb, o - depth, zSpring), P(f, sa, o - depth, zSpring)], [0, 0, -1])
  }
}

/** A cast-iron column: shaft, and in the detail model a base and a flared capital. */
function column(m: Mat, f: F, s: number, o: number, z0: number, z1: number, r: number, det: boolean) {
  const [cx, cy] = P(f, s, o, 0)
  if (!det) { lathe(m.trim, cx, cy, [[r, z0], [r, z1]], 6, Math.PI / 6); return }
  const cz = z1 - 0.48
  lathe(m.trim, cx, cy, [[r * 1.45, z0], [r * 1.45, z0 + 0.25], [r, z0 + 0.42], [r, cz], [r * 1.25, cz + 0.08], [r * 1.8, z1]], 8)
}

/** A rail on posts (detail) or a solid band (low), along s0..s1 at o (thickness t). */
function railing(m: Mat, f: F, s0: number, s1: number, o: number, z0: number, z1: number, t: number, det: boolean, pitch = 0.36) {
  if (!det) { fbox(m.trim, f, s0, s1, o - t, o, z0, z1, 'blrk'); return }
  fbox(m.trim, f, s0, s1, o - t, o, z1 - 0.12, z1, 'lr')
  fbox(m.trim, f, s0, s1, o - t, o, z0, z0 + 0.12, 'blr')
  const n = Math.max(1, Math.round((s1 - s0) / pitch))
  for (let i = 0; i < n; i++) {
    const s = s0 + ((i + 0.5) * (s1 - s0)) / n
    fbox(m.trim, f, s - 0.055, s + 0.055, o - t * 0.75, o - t * 0.25, z0 + 0.12, z1 - 0.12, 'tb')
  }
}

// ---- a lanai run ------------------------------------------------------------
/**
 * One stretch of the two-storey lanai, on frame f from s0 to s1, with its
 * face at o = 0: basement wall, floor, parapet, columns, arch bands, second
 * floor, cast-iron rail, the core wall behind with its doors, and the
 * ceilings. `cols` are the free columns' s; the ends spring from walls.
 */
function lanai(m: Mat, f: F, s0: number, s1: number, cols: number[], det: boolean) {
  const seg = det ? 10 : 4, ch = 0.3
  // basement front and the string course
  fbox(m.stucco, f, s0, s1, -0.3, 0, G0, F1 - 0.12, 'kblrt')
  fbox(m.trim, f, s0, s1, -0.2, 0.1, F1 - 0.18, F1 + 0.04, 'klrb')
  // floors and ceilings, back to the core wall
  face(m.shade, [P(f, s0, 0, F1 + 0.04), P(f, s1, 0, F1 + 0.04), P(f, s1, -LD, F1 + 0.04), P(f, s0, -LD, F1 + 0.04)], [0, 0, 1])
  face(m.shade, [P(f, s0, -0.5, F2 - 0.3), P(f, s1, -0.5, F2 - 0.3), P(f, s1, -LD, F2 - 0.3), P(f, s0, -LD, F2 - 0.3)], [0, 0, -1])
  face(m.shade, [P(f, s0, -0.15, F2), P(f, s1, -0.15, F2), P(f, s1, -LD, F2), P(f, s0, -LD, F2)], [0, 0, 1])
  face(m.shade, [P(f, s0, -0.5, CR0), P(f, s1, -0.5, CR0), P(f, s1, -LD, CR0), P(f, s0, -LD, CR0)], [0, 0, -1])
  // the core wall
  face(m.shade, [P(f, s0, -LD, F1), P(f, s1, -LD, F1), P(f, s1, -LD, CR0), P(f, s0, -LD, CR0)], D(f, 0, 1, 0))
  // openings between columns
  const ends = [s0, ...cols, s1]
  const open = (crown: number): [number, number, number][] => ends.slice(0, -1).map((a, i) => [a + (i === 0 ? 0 : ch), ends[i + 1] - (i === ends.length - 2 ? 0 : ch), crown])
  band(m, f, s0, s1, 0, CAP1, F2, open(CROWN1), 0.5, seg, det)
  band(m, f, s0, s1, 0, CAP2, CR0, open(CROWN2), 0.5, seg, det)
  for (const s of cols) {
    column(m, f, s, -0.36, F1, CAP1, det ? 0.2 : 0.32, det)
    column(m, f, s, -0.36, F2 + (det ? 0.25 : 0), CAP2, det ? 0.18 : 0.29, det)
  }
  // parapet on the first floor, cast-iron rail on the second
  for (let i = 0; i < ends.length - 1; i++) {
    const a = ends[i] + (i === 0 ? 0 : 0.22), b = ends[i + 1] - (i === ends.length - 2 ? 0 : 0.22)
    railing(m, f, a, b, 0, F1, F1 + 0.8, 0.25, det, 0.42)
    railing(m, f, a, b, 0, F2, F2 + 0.85, 0.18, det, 0.34)
    // doors and windows in the core wall, one per bay and floor
    const sc = (ends[i] + ends[i + 1]) / 2, w = Math.min(1.4, (b - a) * 0.5)
    face(m.win, [P(f, sc - w / 2, -LD + 0.05, F1 + 0.15), P(f, sc + w / 2, -LD + 0.05, F1 + 0.15), P(f, sc + w / 2, -LD + 0.05, 5.6), P(f, sc - w / 2, -LD + 0.05, 5.6)], D(f, 0, 1, 0))
    face(m.win, [P(f, sc - w / 2, -LD + 0.05, F2 + 0.15), P(f, sc + w / 2, -LD + 0.05, F2 + 0.15), P(f, sc + w / 2, -LD + 0.05, 11.5), P(f, sc - w / 2, -LD + 0.05, 11.5)], D(f, 0, 1, 0))
    // basement window under the bay
    if (det) archPanel(m.trim, f, sc, 1.35, -0.85, 0.9, 0.03, 8)
    if (det) archPanel(m.gold, f, sc, 1.05, -0.7, 0.9, 0.06, 8)
    else face(m.gold, [P(f, sc - 0.5, 0.06, -0.7), P(f, sc + 0.5, 0.06, -0.7), P(f, sc + 0.5, 0.06, 1.3), P(f, sc - 0.5, 0.06, 1.3)], D(f, 0, 1, 0))
  }
  // the cornice front over this run is the ring cornice; the pierced railing above it
  if (det) {
    fbox(m.trim, f, s0, s1, -0.35, -0.1, COR, COR + 0.2, 'blr')
    fbox(m.trim, f, s0, s1, -0.35, -0.1, RAIL - 0.18, RAIL, 'lr')
    const n = Math.round((s1 - s0) / 0.62)
    for (let i = 0; i <= n; i++) {
      const s = s0 + 0.15 + (i * (s1 - s0 - 0.3)) / n
      fbox(m.trim, f, s - 0.12, s + 0.12, -0.32, -0.13, COR + 0.2, RAIL - 0.18, 'tb')
    }
  } else fbox(m.trim, f, s0, s1, -0.35, -0.1, COR, RAIL, 'blr')
}

// ---- the central pavilion and tower ------------------------------------------
function pavilion(m: Mat, f: F, det: boolean) {
  const seg = det ? 12 : 6, o = PJ, pi = PH - PIER
  // piers, full height; the quoins in the detail model
  for (const sg of [-1, 1]) {
    const [a, b] = sg < 0 ? [-PH, -pi] : [pi, PH]
    fbox(det ? m.shade : m.trim, f, a, b, -0.4, o, G0, COR, 'bkt')
    if (det) quoins(m, f, a, b, o, 0, CR0, sg)
  }
  // basement behind the stair, floor, ceilings, core
  fbox(m.stucco, f, -pi, pi, o - 0.37, o - 0.07, G0, F1 - 0.12, 'kblrt')
  face(m.shade, [P(f, -pi, o, F1 + 0.04), P(f, pi, o, F1 + 0.04), P(f, pi, 0, F1 + 0.04), P(f, -pi, 0, F1 + 0.04)], [0, 0, 1])
  face(m.shade, [P(f, -pi, o - 0.5, F2 - 0.3), P(f, pi, o - 0.5, F2 - 0.3), P(f, pi, 0, F2 - 0.3), P(f, -pi, 0, F2 - 0.3)], [0, 0, -1])
  face(m.shade, [P(f, -pi, o - 0.15, F2), P(f, pi, o - 0.15, F2), P(f, pi, 0, F2), P(f, -pi, 0, F2)], [0, 0, 1])
  face(m.shade, [P(f, -pi, o - 0.5, CR0), P(f, pi, o - 0.5, CR0), P(f, pi, 0, CR0), P(f, -pi, 0, CR0)], [0, 0, -1])
  // the lanai under the pavilion continues back to the core wall
  for (const [z0, z1] of [[F1 + 0.04, F1 + 0.04], [F2 - 0.3, F2 - 0.3], [F2, F2], [CR0, CR0]]) {
    face(m.shade, [P(f, -pi, 0, z0), P(f, pi, 0, z0), P(f, pi, -LD, z1), P(f, -pi, -LD, z1)], [0, 0, z0 === F1 + 0.04 || z0 === F2 ? 1 : -1])
  }
  face(m.shade, [P(f, -pi, -LD, F1), P(f, pi, -LD, F1), P(f, pi, -LD, CR0), P(f, -pi, -LD, CR0)], D(f, 0, 1, 0))
  // the doors: the main entrance and the one over it
  archPanel(m.trim, f, 0, 2.7, F1 + 0.05, 5.3, -LD + 0.03, seg)
  archPanel(m.gold, f, 0, 2.3, F1 + 0.1, 5.3, -LD + 0.06, seg)
  archPanel(m.gold, f, 0, 2.0, F2 + 0.1, 10.6, -LD + 0.06, seg)
  for (const sg of [-1, 1]) {
    face(m.win, [P(f, sg * 2.8 - 0.45, -LD + 0.05, F1 + 0.15), P(f, sg * 2.8 + 0.45, -LD + 0.05, F1 + 0.15), P(f, sg * 2.8 + 0.45, -LD + 0.05, 5.6), P(f, sg * 2.8 - 0.45, -LD + 0.05, 5.6)], D(f, 0, 1, 0))
    face(m.win, [P(f, sg * 2.8 - 0.45, -LD + 0.05, F2 + 0.15), P(f, sg * 2.8 + 0.45, -LD + 0.05, F2 + 0.15), P(f, sg * 2.8 + 0.45, -LD + 0.05, 11.5), P(f, sg * 2.8 - 0.45, -LD + 0.05, 11.5)], D(f, 0, 1, 0))
  }
  // arcade: narrow round arches by the piers, paired columns, the wide centre arch
  const ops1: [number, number, number][] = [[-pi, -2.5, CAP1 + 0.6], [-1.55, 1.55, CAP1 + 1.55], [2.5, pi, CAP1 + 0.6]]
  const ops2: [number, number, number][] = [[-pi, -2.5, CAP2 + 0.6], [-1.55, 1.55, CAP2 + 1.0], [2.5, pi, CAP2 + 0.6]]
  band(m, f, -pi, pi, o, CAP1, F2, ops1, 0.5, seg, det)
  band(m, f, -pi, pi, o, CAP2, CR0, ops2, 0.5, seg, det)
  for (const s of [-2.2, -1.82, 1.82, 2.2]) {
    column(m, f, s, o - 0.3, F1, CAP1, det ? 0.15 : 0.2, det)
    column(m, f, s, o - 0.3, F2 + 0.55, CAP2, det ? 0.14 : 0.19, det)
  }
  // pedestals under the paired upper columns, and the balustrades
  for (const sg of [-1, 1]) fbox(m.trim, f, sg * 2.45, sg * 1.57, o - 0.55, o, F2, F2 + 0.55, 'b' + (sg < 0 ? '' : ''))
  for (const [a, b] of [[-pi, -2.5], [2.5, pi]]) railing(m, f, a, b, o, F1, F1 + 0.8, 0.25, det, 0.42)
  for (const [a, b] of [[-pi, -2.5], [-1.55, 1.55], [2.5, pi]]) railing(m, f, a, b, o, F2, F2 + 0.85, 0.18, det, 0.34)

  // ---- the tower stage over the cornice ----
  const back = o - 5.9
  fbox(m.stucco, f, -PH, PH, back, o, COR, TS_TOP, 'bt')
  for (const sg of [-1, 1]) {
    const [a, b] = sg < 0 ? [-PH - 0.1, -PH + 0.75] : [PH - 0.75, PH + 0.1]
    fbox(det ? m.shade : m.trim, f, a, b, back + 0.5, o + 0.1, COR, TS_TOP - 0.3, 'bk')
    if (det) quoins(m, f, a, b, o + 0.1, COR, TS_TOP - 0.3, sg)
  }
  // four arched windows on the front, one on each side
  for (const s of [-2.25, -0.75, 0.75, 2.25]) {
    archPanel(m.trim, f, s, 1.2, 15.0, 16.95, o + 0.03, seg)
    archPanel(m.gold, f, s, 0.9, 15.15, 16.95, o + 0.06, seg)
  }
  // a band and the cornice of the stage
  fbox(m.trim, f, -PH - 0.1, PH + 0.1, back - 0.1, o + 0.2, TS_TOP - 0.3, TS_TOP, 'bt')
  fbox(m.trim, f, -PH - 0.35, PH + 0.35, back - 0.35, o + 0.45, TS_TOP, CT_M0, '')
  const sideF = (sg: number): F => {
    // the tower stage's side face at s = sg * PH, facing along sg * u
    const mid = P(f, sg * PH, (o + back) / 2, 0)
    return sideFrame(f, mid, sg)
  }
  for (const sg of [-1, 1]) {
    const sf = sideF(sg)
    archPanel(m.trim, sf, 0, 1.2, 15.0, 16.95, 0.03, seg)
    archPanel(m.gold, sf, 0, 0.9, 15.15, 16.95, 0.06, seg)
  }
  // the mansard: concave, from the cornice to the flat top
  const cx = P(f, 0, (o + back) / 2, 0), hw = PH + 0.25, hd = (o - back) / 2 + 0.25
  const ring = (i: number): XY[] => {
    const a = hw - i, b = hd - i
    const c = (s: number, t: number): XY => { const q = P(f, s, (o + back) / 2 + t, 0); return [q[0], q[1]] }
    return [c(-a, -b), c(a, -b), c(a, b), c(-a, b)]
  }
  const prof: [number, number][] = det
    ? [[0, CT_M0], [0.45, CT_M0 + 0.5], [0.85, CT_M0 + 1.15], [1.15, CT_M0 + 2.0], [1.32, CT_TOP]]
    : [[0, CT_M0], [0.6, CT_M0 + 0.75], [1.05, CT_M0 + 1.7], [1.32, CT_TOP]]
  for (let i = 0; i < prof.length - 1; i++) walls(m.slate, ccw(ring(prof[i][0]), f), prof[i][1], prof[i + 1][1], ccw(ring(prof[i + 1][0]), f))
  cap(m.slate, ccw(ring(prof[prof.length - 1][0]), f), CT_TOP)
  crest(m, ccw(ring(prof[prof.length - 1][0] + 0.05), f), CT_TOP, CT_CREST, det)
  void cx
  // dormers: the big arched rosette dormer on the front, a smaller one each side
  dormer(m, f, 0, o + 0.25, 3.6, CT_M0, 20.2, 1.9, 0.78, 20.6, det)
  for (const sg of [-1, 1]) dormer(m, sideF(sg), 0, hw - PH + 0.0, 2.4, CT_M0, 19.9, 1.6, 0.55, 20.2, det)
  if (det) {
    // the flagpole
    const t = P(f, 0, (o + back) / 2, 0)
    lathe(m.trim, t[0], t[1], [[0.16, CT_TOP], [0.12, 30.5], [0.07, 33.2], [0, 33.2]], 8)
    lathe(m.gold, t[0], t[1], [[0.001, 33.15], [0.2, 33.3], [0.2, 33.45], [0.001, 33.6]], 8)
  }
}

/** Reverse a ring if it runs clockwise seen from above. */
function ccw(r: XY[], _f?: F): XY[] {
  let a = 0
  for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1] }
  return a >= 0 ? r : [...r].reverse()
}

/** Iron cresting round a flat top: a band (low) or posts and a rail (detail). */
function crest(m: Mat, r: XY[], z0: number, z1: number, det: boolean) {
  if (!det) { walls(m.trim, r, z0, z1); walls(m.trim, [...r].reverse(), z0, z1); return }
  const inner = inset(r, 0.08)
  walls(m.trim, r, z1 - 0.08, z1); walls(m.trim, [...inner].reverse(), z1 - 0.08, z1)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L / 0.6))
    for (let k = 0; k < n; k++) {
      const t = k / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
      lathe(m.trim, x, y, [[0.04, z0], [0.04, z1 + (k % 2 ? 0.12 : 0.28)], [0, z1 + (k % 2 ? 0.16 : 0.36)]], 3)
    }
  }
}

/**
 * An arched dormer on a mansard face: a front wall with a semicircular head
 * at o, `w` wide, from z0, the arch springing at zr; a barrel roof running
 * back `depth`; a rosette of radius rr at height zrz.
 */
function dormer(m: Mat, f: F, s: number, o: number, w: number, z0: number, zr: number, depth: number, rr: number, zrz: number, det: boolean) {
  const seg = det ? 12 : 6, h = w / 2
  archPanel(m.stucco, f, s, w, z0, zr, o, seg)
  for (let i = 0; i < seg; i++) {
    const a0 = (Math.PI * i) / seg, a1 = (Math.PI * (i + 1)) / seg
    const p0 = [s + h * Math.cos(a0), zr + h * Math.sin(a0)], p1 = [s + h * Math.cos(a1), zr + h * Math.sin(a1)]
    const am = (a0 + a1) / 2
    // the barrel's overhanging copper/slate lip, slightly larger than the face
    const k = 1.08
    const q0 = [s + h * k * Math.cos(a0), zr + h * k * Math.sin(a0)], q1 = [s + h * k * Math.cos(a1), zr + h * k * Math.sin(a1)]
    face(m.slate, [P(f, q0[0], o + 0.12, q0[1]), P(f, q1[0], o + 0.12, q1[1]), P(f, q1[0], o - depth, q1[1]), P(f, q0[0], o - depth, q0[1])], D(f, Math.cos(am), 0, Math.sin(am)))
    if (!det) continue
    face(m.slate, [P(f, q0[0], o + 0.12, q0[1]), P(f, q1[0], o + 0.12, q1[1]), P(f, p1[0], o + 0.12, p1[1]), P(f, p0[0], o + 0.12, p0[1])], D(f, 0, 1, 0))
    face(m.slate, [P(f, q0[0], o + 0.12, q0[1]), P(f, q1[0], o + 0.12, q1[1]), P(f, p1[0], o + 0.0, p1[1]), P(f, p0[0], o, p0[1])], D(f, -Math.cos(am), 0, -Math.sin(am)))
  }
  for (const sg of [-1, 1]) face(m.stucco, [P(f, s + sg * h, o, z0), P(f, s + sg * h, o - depth, z0), P(f, s + sg * h, o - depth, zr), P(f, s + sg * h, o, zr)], D(f, sg, 0, 0))
  // the rosette: a ring and a hub
  disc(m.trim, f, s, zrz, rr, o + 0.07, det ? 16 : 10)
  if (det) {
    disc(m.slate, f, s, zrz, rr * 0.78, o + 0.14, 16)
    disc(m.trim, f, s, zrz, rr * 0.62, o + 0.21, 12)
    disc(m.gold, f, s, zrz, rr * 0.22, o + 0.28, 8)
    // the keystone and the pediment's moulded rim
    fbox(m.trim, f, s - 0.18, s + 0.18, o, o + 0.18, zr + h - 0.2, zr + h + 0.25, 'b')
  }
}

/** Alternating quoin blocks on a pier front (detail): long and short courses. */
function quoins(m: Mat, f: F, a: number, b: number, o: number, z0: number, z1: number, side: number) {
  const n = Math.max(2, Math.round((z1 - z0) / 0.56))
  const dz = (z1 - z0) / n
  for (let i = 0; i < n; i++) {
    const za = z0 + i * dz + 0.05, zb = z0 + (i + 1) * dz - 0.05
    const long = i % 2 === 0
    // blocks run from the pier's outer edge inwards
    const outer = side < 0 ? a : b, inner = side < 0 ? a + (long ? (b - a) : (b - a) * 0.65) : b - (long ? (b - a) : (b - a) * 0.65)
    const [s0, s1] = side < 0 ? [outer, inner] : [inner, outer]
    fbox(m.trim, f, s0, s1, o - 0.05, o + 0.1, za, zb, 'bk')
  }
}

// ---- a corner tower ---------------------------------------------------------
function cornerTower(m: Mat, sx: number, sy: number, det: boolean) {
  const seg = det ? 12 : 6
  const x0 = sx > 0 ? X - TW : -X, x1 = sx > 0 ? X : -X + TW
  const y0 = sy > 0 ? Y - TW : -Y, y1 = sy > 0 ? Y : -Y + TW
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, h = TW / 2
  // the faces: outward along x and y, and the two inner ones
  const faces: { f: F; out: boolean }[] = [
    { f: frame([cx, cy - h], [1, 0]), out: sy < 0 }, { f: frame([cx + h, cy], [0, 1]), out: sx > 0 },
    { f: frame([cx, cy + h], [-1, 0]), out: sy > 0 }, { f: frame([cx - h, cy], [0, -1]), out: sx < 0 },
  ]
  for (const { f, out } of faces) {
    // the wall; inner walls only from the lanai floor to the railing
    if (out) {
      fbox(m.stucco, f, -h, h, -0.3, 0, G0, KT_M0, 'kblrt')
      // the pilasters at both ends, quoined in the detail model
      for (const sg of [-1, 1]) {
        const [a, b] = sg < 0 ? [-h - 0.12, -h + 0.8] : [h - 0.8, h + 0.12]
        fbox(det ? m.shade : m.trim, f, a, b, -0.2, 0.12, G0, CR0, 'bk')
        if (det) quoins(m, f, a, b, 0.12, F1 + 0.1, CR0, sg)
        // low model: a hint of the banded quoins, four dark courses per pilaster
        else for (const zq of [4.4, 6.6, 10.4, 12.6]) face(m.shade, [P(f, a, 0.14, zq), P(f, b, 0.14, zq), P(f, b, 0.14, zq + 0.32), P(f, a, 0.14, zq + 0.32)], D(f, 0, 1, 0))
      }
      // basement and string courses
      fbox(m.trim, f, -h + 0.8, h - 0.8, -0.2, 0.1, F1 - 0.18, F1 + 0.04, 'klrb')
      if (det) fbox(m.trim, f, -h + 0.8, h - 0.8, -0.2, 0.1, F2 - 0.2, F2 + 0.05, 'klrb')
      // the arched windows, each in a moulded surround with a hood
      for (const [z0, zr] of [[3.35, 5.9], [9.35, 11.9]]) {
        archPanel(m.trim, f, 0, 1.75, z0 - 0.3, zr, 0.03, seg)
        archPanel(m.gold, f, 0, 1.25, z0, zr, 0.07, seg)
        if (det) {
          fbox(m.trim, f, -1.05, 1.05, 0, 0.22, z0 - 0.45, z0 - 0.25, 'b')
          fbox(m.trim, f, -0.25, 0.25, 0.03, 0.18, zr + 0.95, zr + 1.35, 'b')
        }
      }
      if (det) {
        archPanel(m.trim, f, 0, 1.4, -0.85, 0.9, 0.03, seg)
        archPanel(m.gold, f, 0, 1.1, -0.7, 0.9, 0.06, seg)
      } else face(m.gold, [P(f, -0.52, 0.06, -0.7), P(f, 0.52, 0.06, -0.7), P(f, 0.52, 0.06, 1.35), P(f, -0.52, 0.06, 1.35)], D(f, 0, 1, 0))
      // the panel between the windows
      if (det) face(m.trim, [P(f, -0.75, 0.05, 7.05), P(f, 0.75, 0.05, 7.05), P(f, 0.75, 0.05, 7.65), P(f, -0.75, 0.05, 7.65)], D(f, 0, 1, 0))
    } else {
      fbox(m.stucco, f, -h, h, -0.3, 0, F1, KT_M0, 'kblrt')
    }
  }
  // the cap: a cornice, the concave mansard, cresting
  const r = (i: number): XY[] => [[x0 + i, y0 + i], [x1 - i, y0 + i], [x1 - i, y1 - i], [x0 + i, y1 - i]]
  const o1 = r(-0.32)
  walls(m.trim, o1, KT_M0 - 0.45, KT_M0)
  ringFace(m.trim, o1, r(0), KT_M0 - 0.45, false)
  const prof: [number, number][] = det
    ? [[0.1, KT_M0], [0.45, KT_M0 + 0.45], [0.72, KT_M0 + 1.05], [0.92, KT_M0 + 1.9], [1.02, KT_TOP]]
    : [[0.1, KT_M0], [0.52, KT_M0 + 0.6], [0.85, KT_M0 + 1.6], [1.02, KT_TOP]]
  ringFace(m.trim, o1, r(prof[0][0]), KT_M0, true)
  for (let i = 0; i < prof.length - 1; i++) walls(m.slate, r(prof[i][0]), prof[i][1], prof[i + 1][1], r(prof[i + 1][0]))
  cap(m.slate, r(prof[prof.length - 1][0]), KT_TOP)
  crest(m, r(prof[prof.length - 1][0] + 0.05), KT_TOP, KT_CREST, det)
  for (const { f } of faces) dormer(m, f, 0, -0.08, 2.5, KT_M0, 16.2, 1.4, 0.74, 16.6, det)
  if (det) lathe(m.trim, cx, cy, [[0.11, KT_TOP], [0.08, 25.0], [0.05, 26.6], [0, 26.6]], 8)
}
/** The flat ring between an outer and an inner ring, facing up or down. */
function ringFace(p: Part, o: XY[], i: XY[], z: number, up: boolean) {
  for (let k = 0; k < o.length; k++) {
    const j = (k + 1) % o.length
    face(p, [[o[k][0], o[k][1], z], [o[j][0], o[j][1], z], [i[j][0], i[j][1], z], [i[k][0], i[k][1], z]], [0, 0, up ? 1 : -1])
  }
}

// ---- the grand stair ----------------------------------------------------------
function stair(m: Mat, f: F, det: boolean) {
  const o0 = PJ, run = 6.0, n = det ? 15 : 9, hw = 3.6
  const h = F1 / n, dr = run / (n - 1)
  for (let k = 0; k < n; k++) {
    const o = o0 + k * dr, zt = F1 - k * h, zb = k === n - 1 ? G0 : zt - h
    face(m.trim, [P(f, -hw, o, zb), P(f, hw, o, zb), P(f, hw, o, zt), P(f, -hw, o, zt)], D(f, 0, 1, 0))
    if (k < n - 1) face(m.trim, [P(f, -hw, o, zb), P(f, hw, o, zb), P(f, hw, o + dr, zb), P(f, -hw, o + dr, zb)], [0, 0, 1])
  }
  // the cheek walls, sloping, ending in a pedestal
  for (const sg of [-1, 1]) {
    const a = sg * hw, b = sg * (hw + 0.6), oe = o0 + run + 0.3
    const [s0, s1] = sg < 0 ? [b, a] : [a, b]
    const zt0 = F1 + 0.95, zt1 = 0.95
    const top = (o: number) => zt0 + ((zt1 - zt0) * (o - o0)) / (oe - o0)
    for (const [s, dir] of [[s0, -1], [s1, 1]] as [number, number][])
      face(m.stucco, [P(f, s, o0, G0), P(f, s, oe, G0), P(f, s, oe, top(oe)), P(f, s, o0, top(o0))], D(f, dir, 0, 0))
    face(m.trim, [P(f, s0, o0, top(o0)), P(f, s1, o0, top(o0)), P(f, s1, oe, top(oe)), P(f, s0, oe, top(oe))], D(f, 0, (zt0 - zt1) / (oe - o0), 1))
    face(m.stucco, [P(f, s0, oe, G0), P(f, s1, oe, G0), P(f, s1, oe, top(oe)), P(f, s0, oe, top(oe))], D(f, 0, 1, 0))
    // the pedestal at the foot and the post at the head
    fbox(m.trim, f, s0 - 0.12, s1 + 0.12, oe - 0.9, oe + 0.12, G0, 1.25, 'b')
    fbox(m.trim, f, s0 - 0.1, s1 + 0.1, o0, o0 + 0.8, G0, zt0 + 0.25, 'bk')
    // the vaulted passage under the stair, on the outer cheek
    const sOut = sg < 0 ? s0 : s1
    const g = sideFrame(f, P(f, sOut, 0, 0), sg)
    archPanel(m.shade, g, -sg * (o0 + 2.4), 1.6, 0, 0.75, 0.03, det ? 10 : 5)
    if (det) {
      // the lamp standards at the head of the stair
      const q = P(f, sg * (hw + 0.3), o0 + 0.4, 0)
      lathe(m.slate, q[0], q[1], [[0.12, zt0 + 0.25], [0.08, zt0 + 0.5], [0.06, zt0 + 2.6], [0.12, zt0 + 2.7], [0, zt0 + 2.75]], 8)
      lathe(m.gold, q[0], q[1], [[0.001, zt0 + 2.7], [0.2, zt0 + 2.85], [0.22, zt0 + 3.2], [0.1, zt0 + 3.4], [0.001, zt0 + 3.5]], 8)
    }
  }
}

// ---- the whole palace --------------------------------------------------------
function build(det: boolean): Mat {
  const m: Mat = { stucco: new Part(), trim: new Part(), slate: new Part(), win: new Part(), gold: new Part(), shade: new Part() }
  const S = frame([0, -Y], [1, 0]), N = frame([0, Y], [-1, 0]), E = frame([X, 0], [0, 1]), W = frame([-X, 0], [0, -1])
  // fronts: tower | 4 bays | pavilion | 4 bays | tower
  const bay = (X - TW - PH) / 4
  for (const f of [S, N]) {
    lanai(m, f, -(X - TW), -PH, [1, 2, 3].map((k) => -(X - TW) + k * bay), det)
    lanai(m, f, PH, X - TW, [1, 2, 3].map((k) => PH + k * bay), det)
    pavilion(m, f, det)
    stair(m, f, det)
  }
  // ends: tower | 6 bays | tower
  const eb = (2 * (Y - TW)) / 6
  for (const f of [E, W]) lanai(m, f, -(Y - TW), Y - TW, [1, 2, 3, 4, 5].map((k) => -(Y - TW) + k * eb), det)
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) cornerTower(m, sx, sy, det)

  // the main cornice round the whole outline (pavilions included)
  const ring: XY[] = [[-X, -Y], [-PH, -Y], [-PH, -Y - PJ], [PH, -Y - PJ], [PH, -Y], [X, -Y], [X, Y], [PH, Y], [PH, Y + PJ], [-PH, Y + PJ], [-PH, Y], [-X, Y]]
  const out = inset(ring, -0.45)
  walls(m.trim, out, CR0, COR)
  ringFace(m.trim, out, ring, COR, true)
  ringFace(m.trim, out, ring, CR0, false)
  if (det) {
    // the frieze and its brackets under the cornice
    const fr = inset(ring, -0.1)
    walls(m.trim, fr, CR0 - 0.45, CR0)
    ringFace(m.trim, fr, ring, CR0 - 0.45, false)
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 1.5) continue
      const f = frame([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[0] - a[0]) / L, (b[1] - a[1]) / L])
      const k = Math.round(L / 0.95)
      for (let j = 0; j < k; j++) {
        const s = -L / 2 + ((j + 0.5) * L) / k
        fbox(m.trim, f, s - 0.12, s + 0.12, 0.1, 0.42, CR0 - 0.35, CR0, 'k')
      }
    }
  }
  // the flat lanai roofs inside the railing, and the slate hip roof
  face(m.stucco, [[-X + 0.35, -Y + 0.35, 14.6], [X - 0.35, -Y + 0.35, 14.6], [X - 0.35, Y - 0.35, 14.6], [-X + 0.35, Y - 0.35, 14.6]], [0, 0, 1])
  const hb: XY[] = [[-16.2, -10.3], [16.2, -10.3], [16.2, 10.3], [-16.2, 10.3]]
  const ht: XY[] = [[-7, -1.5], [7, -1.5], [7, 1.5], [-7, 1.5]]
  walls(m.slate, hb, 14.7, 19.4, ht)
  cap(m.slate, ht, 19.4)
  if (det) {
    // the copper walkways from the central towers to the flat top, and its skylights
    for (const sg of [-1, 1]) {
      const yA = sg * 1.5, yB = sg * 10.3
      face(m.trim, [[-0.6, yA, 19.5], [0.6, yA, 19.5], [0.6, yB, 14.85], [-0.6, yB, 14.85]], [0, sg * 0.4, 1])
    }
    for (const x of [-4.5, 0, 4.5]) {
      const r: XY[] = [[x - 0.8, -0.8], [x + 0.8, -0.8], [x + 0.8, 0.8], [x - 0.8, 0.8]]
      walls(m.trim, r, 19.4, 19.9); cap(m.trim, r, 19.9)
    }
  }
  return m
}

// ---- write ----------------------------------------------------------------------
const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.25 : Math.max(0.15, Math.min(1, 1.1 - p[2] / 28)))
function save(det: boolean) {
  const m = build(det)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += AREA
  const parts = [
    { part: m.stucco, material: { ...finish('iolani-stucco', 0xe0ded8), floodlight: flood } },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xf8f6f0, floodlight: flood } },
    { part: m.slate, material: finish('slate', 0x6d7681) },
    { part: m.win, material: PALETTE.window },
    { part: m.gold, material: windowVariant(2, 0xc4a466) },
    { part: m.shade, material: finish('lanai-shade', 0x7b8188) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(" "))
  const glb = writeGlb('ʻIolani Palace', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 23.5 + AREA,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
