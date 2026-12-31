/**
 * Estadio Mâs Monumental (Estadio Monumental Antonio Vespucio Liberti,
 * Club Atlético River Plate, Núñez, Buenos Aires; opened 1938, horseshoe
 * closed 1958, rebuilt for the 1978 World Cup; 2020-21 the athletics track
 * was removed and the field lowered; 2023-25 the lower tiers were carried
 * down to the pitch and the seats replaced) — procedural, CC0-1.0, no
 * textures.  bun generators/buenos-aires-monumental.ts
 *
 * Map frame: x across the pitch (+x the San Martín side, east-south-east),
 * y along it (+y the Sívori end), z up, metres. Placed at bearing 10.5: the
 * pitch's long side (OSM leisure=pitch way/23242896, 104.8 x 68.2 m, runs at
 * 10.5 deg). Anchor -58.449733, -34.545302: the pitch centre, which is also
 * the centre of the stadium outline (OSM building=stadium relation/17609324,
 * x -104..104, y -125..125 about it, plus the San Martín footbridge deck).
 * The bowl is drawn symmetric about both axes.
 *
 * Plan. The stands are a family of superellipse rings about the centre,
 * half-axes (45 + d, 64 + d), d out from the seat front, the exponent
 * easing from 4 at the front (the rounded-rectangle field edge of the OSM
 * stadium inner ring, 90 x 128 m) to 2.3 at the back, which gives the OSM
 * outline (sides 104, ends 125, diagonals 113-124 m). The section:
 *   d 0-27   lower tier (Baja), z 0.5-11.5, charcoal seats;
 *   d 27-28  the band under the upper tier, z 11.5-15.5, red and white;
 *   d 28-58  upper tier (Alta), z 15.5-32.5, charcoal seats;
 *   d 58-60  the rear parapet, z 33;
 *   d 40-60  the upper tier's raked underside, exposed above the outer wall;
 *   d 57     the outer wall with its slab bands and gates;
 *   d 54-56  the floodlight gantries, z 35.5-36.5, two arcs on raking arms.
 * Around it, from OSM: the stair towers T1-T3 (relation/17471710, 17471707,
 * 17471702; 8 levels, drawn 24 m) and T4 (relation/17608102), the curved
 * hospitality wings at the Centenario corners (relation/17471697, 3
 * levels, 11 m; 17471698 and 17471699, 2 levels, 7.5 m) and the raised
 * pedestrian deck over to the San Martín side (relation/17471701, layer 1,
 * drawn as a 1.2 m slab at 6 m on columns).
 *
 * Heights: OSM stadium relation/1646999 height=33 for the rim. ESTIMATED
 * from the photos, scaled to that: the tier break (11.5-15.5 m), the outer
 * wall, the gantry (36 m). Published (Wikipedia; Página
 * Millonaria / Ámbito, 2020-21): the field lowered 1.5 m (reports range
 * 1.5-1.9 m) when the track was removed. The map's terrain (Mapterhorn,
 * z12 only here) already reads the bowl's centre 1.5-3 m under the ground
 * round it, so `elevation` is 0, as for Nippert Stadium (doubt: z12 is
 * too coarse to tell the 1.5 m dig from the stands).
 *
 * The roof announced in January 2026 (sbp, translucent membrane on about 100
 * new perimeter columns, due 2029) is NOT drawn: it is not built yet, and no
 * licensed photo shows it.
 *
 * LOW MODEL, three approved corrections, each checked against photos:
 *  1. The floodlight gantry is two arcs over the long sides, not a ring:
 *     rps (2013), dibu (2024) and lugones (Dec 2025) all show the ends bare.
 *     The arcs end about 53 m either side of the long axis (62 deg).
 *  2. The video wall on two masts at the north end, OSM way/1272613124 and
 *     1272613125 (masts) and 1272613126 (screen): led (2025), lugones (Dec
 *     2025). Height 47 m, measured in lugones (18147) with the 26.4 m between
 *     the masts as the scale; OSM's height=60 does not fit the photo. (This
 *     header used to leave it out as a sign being dismantled: wrong, it
 *     stands in December 2025.)
 *  3. Colours of December 2025 (lugones): grey rim and rear parapet, and
 *     halfway up a white, a red and a white band (z 11.2-12.8, 15.2-17.2,
 *     19.7-21.7). LIMIT: the photos show the bands on the glazed north front
 *     only (45 to 150 deg); the south is plain grey (logo, Aug 2026), so the
 *     bands stop there and are grey elsewhere.
 *
 * Evidence (all EVIDENCE):
 *  - OSM: stadium relation/1646999 (h 33) and building relation/17609324;
 *    stands relation/17471695, 17471711-17471715; parts above; pitch.
 *  - Photos, Wikimedia Commons:
 *    - aerial: Py4nf, "Aerial view of Estadio Monumental (Buenos Aires).jpg",
 *      CC BY 4.0: from the south-east, before 2023 (plan, outer wall, towers).
 *      https://commons.wikimedia.org/wiki/File:Aerial_view_of_Estadio_Monumental_(Buenos_Aires).jpg
 *    - cielo: Elemaki, "002.Buenos Aires desde el cielo (Estadio de
 *      River).JPG", CC BY 3.0: aerial from the east (tiers, gantry, towers).
 *      https://commons.wikimedia.org/wiki/File:002.Buenos_Aires_desde_el_cielo_(Estadio_de_River).JPG
 *    - dibu: Dibumartinez23, "Estadio mas monumental.jpg", CC0: inside
 *      after 2023: charcoal seats, white and red end blocks, rim gantry.
 *      https://commons.wikimedia.org/wiki/File:Estadio_mas_monumental.jpg
 *    - jm1, jm2: Just a Man, "Estadio Mâs Monumental (Noviembre de 2025) -
 *      (1), (2).jpg", CC BY 4.0: the tiers and the band under the upper tier.
 *      https://commons.wikimedia.org/wiki/File:Estadio_M%C3%A2s_Monumental_(Noviembre_de_2025)_-_(1).jpg
 *    - logo: Fernando Martello, "Estadio mas monumental logo exterior.jpg",
 *      CC BY-SA 4.0: the grey outer wall, the stepped underside of the upper tier.
 *      https://commons.wikimedia.org/wiki/File:Estadio_mas_monumental_logo_exterior.jpg
 *    - lugones (lug1-lug3): Horacio Cambeiro, "Estadio de River Plate visto
 *      desde Avenida Leopoldo Lugones, ..." (18147), (25403), (29420),
 *      (74728), CC BY 3.0, 21 Dec 2025: the north front, its bands, towers,
 *      gantry ends and video wall. https://commons.wikimedia.org/wiki/Category:Estadio_Monumental_Antonio_Vespucio_Liberti
 *    - kieffer: Matt Kieffer, "Estadio Antonio Vespucio Liberti, Buenos Aires,
 *      Argentina (46511339261).jpg", CC BY-SA 2.0: from the south.
 *      https://commons.wikimedia.org/wiki/File:Estadio_Antonio_Vespucio_Liberti,_Buenos_Aires,_Argentina_(46511339261).jpg
 *    - rps: Fulviusbsas, "RiverPlateStadium.jpg", CC BY-SA 4.0, 21 Feb 2013:
 *      aerial from the north; used only for parts still standing (towers,
 *      frames, gantry, masts).
 *      https://commons.wikimedia.org/wiki/File:RiverPlateStadium.jpg
 *    - led: Dgadano, "Pantalla led monumental 2024.jpg", CC0, 16 Feb 2025:
 *      the screen toward the pitch.
 *      https://commons.wikimedia.org/wiki/File:Pantalla_led_monumental_2024.jpg
 *  - Published: en/es.wikipedia "Estadio Monumental"; the 2026 roof news
 *    (El Gráfico, Buenos Aires Times) for what is NOT built yet.
 *  - No lidar, NAIP or Mapterhorn z13-15 tiles here. No commercial imagery.
 *
 * Round 2 (review): seat colour kept a slate grey (#6a707a), because the
 * 2024-25 licensed photos (dibu, jm1, jm2) show dark grey seats all round
 * the upper tier and the side lower tiers, white end blocks with red
 * lettering (the red/white upper seats are the pre-2023 layout of cielo);
 * the aisles are raised concrete stair strips with a white vomitory box at
 * the cross aisle (dibu), not painted lines; the stair towers are drawn as
 * open cores (a central core with four round landings, sky between), as
 * the aerials show them.
 *
 * Low model, simplified: the end lettering is white blocks with a red band
 * (which really lies near the top of the terrace, not at the front); no
 * middle tier; the upper tier starts at d 28 where the OSM stands suggest
 * about 36; 48 frames where there are about 80. Doubts: the tier break
 * heights, the field depth.
 *
 * DETAIL MODEL (buildDetail; same frame, anchor, rim and main sizes) adds:
 *  - the seats of 2024-25: "1901" in red on the white north terrace
 *    (Sivori), the CARP roundel on the south one (Centenario), a red stripe
 *    near the top of both (dibu, 30 May 2024; jm1, 4 Nov 2025); Belgrano's
 *    white rows with a red stripe; San Martin's red and white middle with
 *    charcoal breaking up into white beside it; white seats in the south of
 *    Belgrano's middle tier;
 *  - lower tier in two blocks over wedge walls, concourse, middle tier,
 *    upper tier with stairs and vomitories, the four open slots, the glazed
 *    suites and the commentary box of Belgrano, dugouts (dibu, jm1, jm2);
 *  - outside: 80 raking frames under the stepped upper tier, the glazed
 *    north front (lugones), the south front with shutters, stair landing,
 *    club crest and "Mas Monumental" name (logo, 30 Aug 2026), four stair
 *    towers of crossing flights at their OSM places, bridges, the gantry
 *    arms and lamp rows, the video wall with the name on its outer face.
 * MEASURED: plan, towers, wings, deck, masts (OSM); band heights and the
 * wall's height (lugones). ESTIMATED by eye from photos: tier heights and
 * depths, lettering size (1901 about 16-19 x 8.4 m, roundel about 12.8 x
 * 10 m), aisle places, tower flights (2.75 m a storey), number of lamps.
 * INVENTED: the windows of the hospitality wings, which cells of San
 * Martin's pattern are white, the doors of the concourse, the west front
 * (drawn like the east), the inner end of the tower bridges.
 * LEFT OUT: pitch and markings, adverts, banners, ribbon-board and screen
 * content, the small gate signs of the south wall, the stairs' handrails.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { face, strip, beam, tube } from './seoul-world-cup-stadium'

type XY = [number, number]
const A0 = 45, B0 = 64
const ex = (d: number) => 4 - (1.7 * Math.min(60, Math.max(0, d))) / 60
const rad = (t: number, d: number) => {
  const a = A0 + d, b = B0 + d, e = ex(d)
  return Math.pow(Math.pow(Math.abs(Math.cos(t) / a), e) + Math.pow(Math.abs(Math.sin(t) / b), e), -1 / e)
}
const P = (d: number, t: number, z: number): V3 => { const r = rad(t, d); return [r * Math.cos(t), r * Math.sin(t), z] }
const BAYS = 48
/** Half-angle of each floodlight arc about +-x (rps, dibu, lug1: the arcs end about 53 m either side of the long axis). */
const GANTRY = (62 * Math.PI) / 180
const onGantry = (t: number) => Math.abs(Math.sin(t)) < Math.sin(GANTRY) || Math.abs(Math.cos(t)) > Math.cos(GANTRY)
/** The glazed north front with the white and red bands (lug1-lug3). */
const NORTH: [number, number] = [(45 * Math.PI) / 180, (150 * Math.PI) / 180]
/** OSM way/1272613124 and 1272613125. */
const MASTS: XY[] = [[-13.6, 127.4], [12.7, 127.2]]

function loftProfile(p: Part, n: number, prof: [number, number][], side: 1 | -1, flat = false, range?: [number, number]) {
  const closed = !range
  const [ta, tb] = range ?? [0, 2 * Math.PI]
  const ts = Array.from({ length: closed ? n : n + 1 }, (_, k) => ta + ((tb - ta) * k) / n)
  for (let i = 0; i < prof.length - 1; i++) {
    const [d0, z0] = prof[i], [d1, z1] = prof[i + 1]
    const nd = -(z1 - z0) * side, nz = (d1 - d0) * side
    strip(p, ts.map((t) => P(d0, t, z0)), ts.map((t) => P(d1, t, z1)), (q) => {
      const l = Math.hypot(q[0], q[1]) || 1
      return [(q[0] / l) * nd, (q[1] / l) * nd, nz]
    }, closed, flat)
  }
}

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)
function triangulate(r: XY[]): [number, number, number][] {
  const idx = r.map((_, i) => i), out: [number, number, number][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 20000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i - 1 + idx.length) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
      if (cr(r[ia], r[ib], r[ic]) <= 1e-9) continue
      if (idx.some((j) => j !== ia && j !== ib && j !== ic && inside(r[j], r[ia], r[ib], r[ic]))) continue
      out.push([ia, ib, ic]); idx.splice(i, 1); cut = true; break
    }
    if (!cut) idx.splice(0, 1)
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}
function prismPoly(wall: Part, top: Part, poly: XY[], z0: number, z1: number, bottom = false) {
  const r = ccw(poly)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    face(wall, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], -(b[0] - a[0]), 0])
  }
  for (const [i, j, k] of triangulate(r)) {
    face(top, [[r[i][0], r[i][1], z1], [r[j][0], r[j][1], z1], [r[k][0], r[k][1], z1]], [0, 0, 1])
    if (bottom) face(wall, [[r[i][0], r[i][1], z0], [r[j][0], r[j][1], z0], [r[k][0], r[k][1], z0]], [0, 0, -1])
  }
}

// OSM, in this frame (pitch centre, bearing 10.5).
const T1: XY[] = [[-57.7, 108.0], [-54.3, 110.4], [-53.0, 112.8], [-53.1, 114.8], [-53.9, 116.7], [-55.4, 118.1], [-57.3, 118.8], [-59.8, 118.1], [-63.1, 115.7], [-64.5, 113.6], [-64.4, 111.6], [-63.7, 109.7], [-62.2, 108.3], [-60.3, 107.5]]
const T2: XY[] = [[-2.5, 130.2], [1.7, 130.1], [4.2, 131.2], [5.3, 132.9], [5.8, 134.9], [5.4, 136.9], [4.3, 138.6], [1.9, 139.5], [-2.2, 139.6], [-4.6, 138.7], [-5.8, 137.1], [-6.2, 135.1], [-5.9, 133.1], [-4.9, 131.3]]
const T3: XY[] = [[54.2, 111.8], [57.8, 109.5], [60.7, 109.1], [62.6, 110.0], [64.1, 111.6], [64.8, 113.5], [64.7, 115.6], [63.1, 117.7], [59.6, 119.9], [57.0, 120.4], [55.0, 119.6], [53.6, 118.1], [52.7, 116.1], [52.7, 114.0]]
const T4: XY[] = [[104.2, 39.8], [97.9, 38.2], [95.5, 46.5], [107.3, 49.2], [109.1, 48.8], [110.6, 47.6], [111.4, 46.0], [111.5, 44.5], [111.2, 43.1], [110.3, 41.9], [109.1, 41.1]]
const WING_S: XY[] = [[18.9, -122.8], [35.6, -122.9], [40.8, -123.0], [49.5, -121.4], [57.1, -117.7], [65.7, -111.8], [73.8, -104.6], [75.2, -103.5], [78.4, -100.1], [84.7, -92.2], [88.7, -86.3], [79.1, -80.6], [73.8, -88.3], [67.6, -95.5], [60.8, -102.1], [53.4, -107.9], [45.4, -112.9], [36.9, -117.1], [28.1, -120.4]]
const WING_E: XY[] = [[107.0, -48.5], [95.9, -45.1], [92.2, -55.4], [87.5, -65.8], [82.0, -75.8], [91.8, -81.5], [95.6, -75.2], [99.9, -66.5], [103.7, -57.6]]
const WING_W: XY[] = [[-18.8, -123.0], [-40.5, -123.3], [-50.4, -121.9], [-54.5, -119.7], [-63.6, -113.9], [-71.8, -107.1], [-77.5, -101.2], [-83.2, -94.5], [-88.8, -86.8], [-79.5, -80.7], [-74.1, -88.5], [-67.9, -95.8], [-61.1, -102.3], [-53.6, -108.1], [-45.5, -113.2], [-37.0, -117.3], [-28.0, -120.6]]
const DECK: XY[] = [[103.0, -18.5], [137.8, -12.8], [137.9, 13.6], [103.0, 18.9]]

type Lod = { n: number; detail: boolean }

function build(L: Lod) {
  const concrete = new Part(), white = new Part(), seats = new Part(), red = new Part(), glazing = new Part(), lamps = new Part()
  const n = L.n

  // --- The bowl.
  loftProfile(concrete, n, [[0, 0], [0, 0.5]], 1)
  // lower tier; the ends (behind the goals) carry white blocks
  const endRange = 0.62 // half-angle of the end blocks about +-y, radians
  const lowerProf: [number, number][] = [[0, 0.5], [27, 11.5]]
  if (!L.detail) {
    // charcoal sides, white ends, a red band at the front of the ends
    for (const [a, b, part] of [[Math.PI / 2 + endRange, 1.5 * Math.PI - endRange, seats], [1.5 * Math.PI + endRange, 2.5 * Math.PI - endRange, seats]] as [number, number, Part][]) {
      loftProfile(part, n / 4, lowerProf, 1, false, [a, b])
    }
  }
  const steps = L.detail ? 12 : 0
  const tiers: Array<{ a: [number, number]; b: [number, number]; ends: boolean }> = [
    { a: [0, 0.5], b: [27, 11.5], ends: true },
    { a: [28, 15.5], b: [58, 32.5], ends: false },
  ]
  for (const T of tiers) {
    if (!L.detail) {
      if (T.ends) continue
      // the upper tier with its cross aisle (a light walkway a third of the way up, dibu)
      const [da, za] = T.a, [db, zb] = T.b, f = (d: number) => za + ((zb - za) * (d - da)) / (db - da)
      loftProfile(seats, n, [T.a, [38, f(38)]], 1)
      loftProfile(concrete, n, [[38, f(38)], [39.6, f(38)]], 1)
      loftProfile(seats, n, [[39.6, f(38)], T.b], 1)
      // stair aisles down it: raised concrete strips (dibu: pale stairs between
      // the seat blocks), and at the cross aisle a vomitory box with a white frame
      for (let k = 0; k < BAYS / 2; k++) {
        const t = ((k + 0.25) / (BAYS / 2)) * 2 * Math.PI, w = 0.0055, h = 0.35
        for (const [d0, d1] of [[da, 38], [39.6, db]]) {
          const a = P(d0, t - w, f(d0)), b = P(d0, t + w, f(d0)), c = P(d1, t + w, f(d1)), d = P(d1, t - w, f(d1))
          const up = (q: V3): V3 => [q[0], q[1], q[2] + h]
          face(concrete, [up(a), up(b), up(c), up(d)], [0, 0, 1])
          face(concrete, [a, d, up(d), up(a)], [-Math.sin(t), Math.cos(t), 0])
          face(concrete, [b, c, up(c), up(b)], [Math.sin(t), -Math.cos(t), 0])
        }
        // vomitory: a white-framed box breaking the rake just above the cross aisle
        const v0 = P(39.6, t - 0.016, f(39.6)), v1 = P(39.6, t + 0.016, f(39.6))
        const v2 = P(43.5, t + 0.016, f(39.6) + 2.4), v3 = P(43.5, t - 0.016, f(39.6) + 2.4)
        face(white, [v0, v1, [v1[0], v1[1], v1[2] + 2.4], [v0[0], v0[1], v0[2] + 2.4]], [-Math.cos(t), -Math.sin(t), 0])
        face(white, [[v0[0], v0[1], v0[2] + 2.4], [v1[0], v1[1], v1[2] + 2.4], v2, v3], [0, 0, 1])
      }
      continue
    }
    const [da, za] = T.a, [db, zb] = T.b
    const dd = (db - da) / steps, dz = (zb - za) / steps
    for (let s = 0; s < steps; s++) {
      const d0 = da + s * dd, z0 = za + s * dz
      const segs: Array<[number, number, Part]> = T.ends
        ? [[Math.PI / 2 - endRange, Math.PI / 2 + endRange, s < 3 ? red : white], [Math.PI / 2 + endRange, 1.5 * Math.PI - endRange, seats], [1.5 * Math.PI - endRange, 1.5 * Math.PI + endRange, s < 3 ? red : white], [1.5 * Math.PI + endRange, 2.5 * Math.PI - endRange, seats]]
        : [[0, 2 * Math.PI, seats]]
      for (const [a, b, part] of segs) {
        const m = Math.max(4, Math.round((n * (b - a)) / (2 * Math.PI)))
        loftProfile(part, m, [[d0, z0], [d0, z0 + dz]], 1, true, [a, b])
        loftProfile(part, m, [[d0, z0 + dz], [d0 + dd, z0 + dz]], 1, true, [a, b])
      }
    }
    // white aisles down the upper tier, one per bay pair (dibu)
    if (!T.ends) for (let k = 0; k < BAYS / 2; k++) {
      const t = ((k + 0.25) / (BAYS / 2)) * 2 * Math.PI
      beam(white, [P(da + 0.3, t, za + 0.35), P(db - 0.3, t, zb + 0.35)], 1.4, 0.5, [0, 0, 1])
    }
  }
  if (!L.detail) {
    // low model: the white end blocks of the lower tier, with a red front band
    for (const c of [Math.PI / 2, 1.5 * Math.PI]) {
      loftProfile(red, n / 4, [[0, 0.5], [8, 3.75]], 1, false, [c - endRange, c + endRange])
      loftProfile(white, n / 4, [[8, 3.75], [27, 11.5]], 1, false, [c - endRange, c + endRange])
    }
  }
  // the band under the upper tier: red, with the glazed boxes on the sides
  loftProfile(concrete, n, [[27, 11.5], [27.4, 11.5]], 1)
  loftProfile(red, n, [[27.4, 11.5], [27.4, 13.4]], 1)
  loftProfile(glazing, n, [[27.4, 13.4], [27.4, 15.0]], 1)
  loftProfile(white, n, [[27.4, 15.0], [27.4, 15.5], [28, 15.5]], 1)
  // rear parapet: grey concrete (dibu, lug1)
  loftProfile(concrete, n, [[58, 32.5], [58, 33.2], [59.6, 33.2], [59.6, 31.8]], 1)

  // --- Outside: a tall concourse facade (aerial, cielo): glazing and open
  // concourses set back behind slab bands and one pier per bay, a red band
  // under the rim, the gates at the foot.
  loftProfile(glazing, n, [[57.6, 0], [57.6, 30.2]], -1)
  // Three slab bands; the upper two are white on the glazed north front, with the
  // red band between them (lug1, lug3: white 19.7-21.7 m, red 15.2-17.2, white 11.2-12.8).
  const band = (p: Part, z0: number, z1: number, r?: [number, number]) => loftProfile(p, r ? Math.round((n * (r[1] - r[0])) / (2 * Math.PI)) : n, [[57.6, z1], [59.6, z1], [59.6, z0]], 1, false, r)
  band(concrete, 5.6, 7.3)
  const rest: [number, number] = [NORTH[1], NORTH[0] + 2 * Math.PI]
  for (const [z0, z1] of [[11.2, 12.8], [19.7, 21.7]]) { band(white, z0, z1, NORTH); band(concrete, z0, z1, rest) }
  loftProfile(red, Math.round((n * (NORTH[1] - NORTH[0])) / (2 * Math.PI)), [[58.4, 15.2], [58.4, 17.2]], -1, false, NORTH)
  loftProfile(concrete, n, [[57.6, 24.2], [59.6, 24.2], [59.6, 25.2]], -1)
  loftProfile(concrete, n, [[59.6, 25.2], [59.6, 31.8]], -1) // the rim: plain grey (lug1)
  for (let k = 0; k < BAYS; k++) {
    const t = ((k + 0.5) / BAYS) * 2 * Math.PI
    const o: V3 = [Math.cos(t), Math.sin(t), 0]
    const pier = P(59.4, t, 0)
    beam(concrete, [pier, [pier[0], pier[1], 25.2]], 1.2, 1.2, o)
    // the gantry arm: from the rim up and in, over the top rows, on the long sides only
    if (!onGantry(t)) continue
    beam(white, [P(59.4, t, 33.2), P(54.5, t, 36.3)], 0.7, 0.9, [0, 0, 1])
    // floodlight banks under the gantry's inner edge
    if (k % 2 === 0) {
      const lp = P(54.6, t, 35.0)
      tube(lamps, [lp[0], lp[1], lp[2] - 0.6], [lp[0], lp[1], lp[2] + 0.6], 0.9, 0.9, 4, true, true)
    }
  }
  // the gantry: two arcs over the long sides, open at the ends (rps, lug1, lug3)
  for (const c of [0, Math.PI]) {
    const r: [number, number] = [c - GANTRY, c + GANTRY]
    loftProfile(white, 22, [[54, 35.5], [54, 36.5], [56.4, 36.5], [56.4, 35.5], [54, 35.5]], 1, false, r)
    for (const [t, s] of [[r[0], -1], [r[1], 1]]) face(white, [P(54, t, 35.5), P(56.4, t, 35.5), P(56.4, t, 36.5), P(54, t, 36.5)], [-Math.sin(t) * s, Math.cos(t) * s, 0])
  }

  // --- The video wall at the north end, on its two concrete masts.
  for (const [x, y] of MASTS) tube(concrete, [x, y, 0], [x, y, 47], 1.45, 1.45, 10, true, false, 0, true)
  prismPoly(seats, seats, [[-12.4, 125.6], [11.5, 125.6], [11.5, 129.2], [-12.4, 129.2]], 34.2, 46.8, true)

  // --- Around it: stair towers, the hospitality wings, the raised deck.
  // The stair towers are open concrete stair cores (cielo, aer): stacked
  // landings round a central core, the sky showing between them.
  for (const tw of [T1, T2, T3, T4]) {
    let cx = 0, cy = 0
    for (const [x, y] of tw) { cx += x / tw.length; cy += y / tw.length }
    const core: XY[] = [[cx - 1.6, cy - 1.6], [cx + 1.6, cy - 1.6], [cx + 1.6, cy + 1.6], [cx - 1.6, cy + 1.6]]
    prismPoly(concrete, concrete, core, 0, 25)
    const ring = tw.filter((_, i) => i % 2 === 0) // the round landings, 7 sides
    for (const z of [5, 11, 17, 23]) prismPoly(concrete, concrete, ring, z, z + 1.1, true)
  }
  for (const tw of [T1, T2, T3, T4]) {
    // the towers' stair openings: a dark band each storey pair, set on the wall
    if (!L.detail) continue
    const r = ccw(tw)
    for (let i = 0; i < r.length; i += 2) {
      const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
      const nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l
      for (let z = 3; z < 22; z += 6) face(glazing, [[a[0] + nx * 0.05, a[1] + ny * 0.05, z], [b[0] + nx * 0.05, b[1] + ny * 0.05, z], [b[0] + nx * 0.05, b[1] + ny * 0.05, z + 2.4], [a[0] + nx * 0.05, a[1] + ny * 0.05, z + 2.4]], [nx, ny, 0])
    }
  }
  prismPoly(concrete, concrete, WING_S, 0, 11)
  prismPoly(concrete, concrete, WING_E, 0, 7.5)
  prismPoly(concrete, concrete, WING_W, 0, 7.5)
  prismPoly(concrete, concrete, DECK, 4.8, 6, true)
  for (const [x, y] of [[112, -10], [112, 10], [124, -9], [124, 9], [136, -9], [136, 9]] as XY[]) tube(concrete, [x, y, 0], [x, y, 4.8], 0.5, 0.5, 4, false, false)

  const lit = (_p: V3, nn: V3) => (nn[2] > 0.6 ? 0.1 : 0.7)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: concrete, material: { ...finish('monumental-concrete', 0xcfccc6), floodlight: lit } },
    { part: white, material: finish('monumental-white', 0xf2f0ea) },
    { part: seats, material: finish('monumental-seats', 0x6a707a) },
    { part: red, material: finish('monumental-red', 0xc9545a) },
    { part: glazing, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
    { part: lamps, material: FLOODLIGHT },
  ]
  return parts
}

// ---------------------------------------------------------------- detail model
// The same ring family, frame and main heights as the low model. Four stands
// (0 San Martin, 1 Sivori, 2 Belgrano, 3 Centenario) meet on the OSM corner
// lines; f runs 0-1 along a stand, counter-clockwise from above, in 20 bays,
// one per facade frame.
const FB = 20
/** Straight pieces a stand's rings are drawn in. */
const SEG = 12
/** Where the corner line (OSM: 43.6, 57.8 to 79.2, 80.8) crosses ring d, as a polar angle. */
const corner = (d: number) => {
  let lo = -0.2, hi = 1.3
  for (let i = 0; i < 40; i++) {
    const s = (lo + hi) / 2, x = 43.6 + 35.6 * s, y = 57.8 + 23 * s
    if (Math.hypot(x, y) < rad(Math.atan2(y, x), d)) lo = s
    else hi = s
  }
  return Math.atan2(57.8 + 23 * lo, 43.6 + 35.6 * lo)
}
const cornerCache = new Map<number, number>()
const corn = (d: number) => cornerCache.get(d) ?? (cornerCache.set(d, corner(d)), cornerCache.get(d)!)
/** Half-width of the open slot between two upper stands (d3 in dibu: about 5 m). */
const SLOT = 2.5
type At = (s: number, f: number, d: number, z: number) => V3
const along = (s: number, f: number, d: number, gap: number) => {
  const a = corn(d), g = gap ? gap / rad(a, d) : 0
  const t0 = [-a, a, Math.PI - a, Math.PI + a][s] + g, t1 = [a, Math.PI - a, Math.PI + a, 2 * Math.PI - a][s] - g
  return t0 + (t1 - t0) * f
}
/** A point of a stand, on the chords between the bay lines, so every cut of a row lies in one plane. */
const at = (gap: number): At => (s, f, d, z) => {
  const k = Math.min(SEG - 1, Math.max(0, Math.floor(f * SEG + 1e-9))), w = f * SEG - k
  const p = P(d, along(s, k / SEG, d, gap), z)
  if (Math.abs(w) < 1e-9) return p
  const q = P(d, along(s, (k + 1) / SEG, d, gap), z)
  return [p[0] + (q[0] - p[0]) * w, p[1] + (q[1] - p[1]) * w, z]
}
const Q = at(0), QU = at(SLOT)
/** Outward unit vector of a ring at a point of it. */
const outw = (s: number, f: number, d: number): V3 => {
  const t = along(s, f, d, 0), a = P(d, t - 0.01, 0), b = P(d, t + 0.01, 0), l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0]
}
/** The joints of the ring pieces between f0 and f1, with both ends. */
const cuts = (f0: number, f1: number) => {
  const out = [f0]
  for (let k = Math.floor(f0 * SEG + 1e-6) + 1; k / SEG < f1 - 1e-6; k++) out.push(k / SEG)
  return [...out, f1]
}
/** A band of a profile segment (d0, z0) to (d1, z1), its normal (nd out, nz up). */
function sweep(p: Part, q: At, s: number, f0: number, f1: number, a: [number, number], b: [number, number], nd: number, nz: number) {
  const fs = cuts(f0, f1), l = Math.hypot(nd, nz)
  const n = (f: number, d: number): V3 => { const o = outw(s, f, d); return [(o[0] * nd) / l, (o[1] * nd) / l, nz / l] }
  for (let i = 0; i + 1 < fs.length; i++) {
    const g = fs[i], h = fs[i + 1]
    const A = q(s, g, a[0], a[1]), B = q(s, h, a[0], a[1]), C = q(s, h, b[0], b[1]), D = q(s, g, b[0], b[1])
    const na = n(g, a[0]), nb = n(h, a[0])
    p.tri(A, B, C, undefined, undefined, undefined, [na, nb, nb])
    p.tri(A, C, D, undefined, undefined, undefined, [na, nb, na])
  }
}
/** A solid block on the rings: d0-d1, z0-z1, f0-f1. */
function block(p: Part, s: number, f0: number, f1: number, d0: number, d1: number, z0: number, z1: number, q: At = Q, skip = '') {
  if (!skip.includes('i')) sweep(p, q, s, f0, f1, [d0, z0], [d0, z1], -1, 0)
  if (!skip.includes('o')) sweep(p, q, s, f0, f1, [d1, z0], [d1, z1], 1, 0)
  if (!skip.includes('t')) sweep(p, q, s, f0, f1, [d0, z1], [d1, z1], 0, 1)
  if (!skip.includes('b')) sweep(p, q, s, f0, f1, [d0, z0], [d1, z0], 0, -1)
  if (skip.includes('e')) return
  for (const [f, e] of [[f0, -1], [f1, 1]]) {
    const r = [q(s, f, d0, z0), q(s, f, d1, z0), q(s, f, d1, z1), q(s, f, d0, z1)], o = outw(s, f, d0)
    face(p, r, [-o[1] * e, o[0] * e, 0])
  }
}
/** A closed square bar from a to b, w across and h deep. */
function bar(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = [0, 0, 1]) {
  const sb = (x: V3, y: V3): V3 => [x[0] - y[0], x[1] - y[1], x[2] - y[2]]
  const cx = (x: V3, y: V3): V3 => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]
  const nm = (x: V3): V3 => { const l = Math.hypot(...x); return [x[0] / l, x[1] / l, x[2] / l] }
  const t = nm(sb(b, a)), s = nm(cx(t, up)), u = cx(s, t)
  const c = (o: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => o[k] + (s[k] * i * w) / 2 + (u[k] * j * h) / 2) as V3
  const neg = (x: V3): V3 => [-x[0], -x[1], -x[2]]
  face(p, [c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1)], s)
  face(p, [c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1)], neg(s))
  face(p, [c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1)], u)
  face(p, [c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1)], neg(u))
  face(p, [c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1)], neg(t))
  face(p, [c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1)], t)
}
/** A thin square rail or post, shaded round, so its corners are shared (8 vertices). */
function rod(p: Part, a: V3, b: V3, w: number, caps = true) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const h = Math.hypot(t[0], t[1]), s: V3 = h > 0.01 ? [t[1] / h, -t[0] / h, 0] : [1, 0, 0]
  const u: V3 = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]]
  const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]): V3 => [0, 1, 2].map((k) => (s[k] * i + u[k] * j) / Math.SQRT2) as V3)
  const at3 = (o: V3, n: V3): V3 => [0, 1, 2].map((k) => o[k] + (n[k] * w) / Math.SQRT2) as V3
  const q = (r: V3[], n: V3[]) => { p.tri(r[0], r[1], r[2], undefined, undefined, undefined, [n[0], n[1], n[2]]); p.tri(r[0], r[2], r[3], undefined, undefined, undefined, [n[0], n[2], n[3]]) }
  for (let i = 0; i < 4; i++) { const m = c[i], n = c[(i + 1) % 4]; q([at3(a, m), at3(a, n), at3(b, n), at3(b, m)], [m, n, n, m]) }
  if (!caps) return
  for (const [o, e] of [[a, -1], [b, 1]] as [V3, number][]) {
    // caps, wound by hand to face out
    const r = c.map((n) => at3(o, n)), g = [0, 1, 2].map((k) => r[1][k] - r[0][k]), k = [0, 1, 2].map((i) => r[2][i] - r[0][i])
    const f = (g[1] * k[2] - g[2] * k[1]) * t[0] + (g[2] * k[0] - g[0] * k[2]) * t[1] + (g[0] * k[1] - g[1] * k[0]) * t[2]
    const ix = f * e > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]
    for (let i = 0; i < 6; i += 3) p.tri(r[ix[i]], r[ix[i + 1]], r[ix[i + 2]], undefined, undefined, undefined, undefined)
  }
}
/** Extrude a flat outline (u right, v up) from w0 to w1; the back is closed. */
function plate(p: Part, r: Pt[], w0: number, w1: number, place: (u: number, v: number, w: number) => V3) {
  const c = ccw(r as XY[]), o = place(0, 0, 0), dir = (u: number, v: number, w: number): V3 => { const q = place(u, v, w); return [q[0] - o[0], q[1] - o[1], q[2] - o[2]] }
  for (const [i, j, k] of triangulate(c)) {
    face(p, [c[i], c[j], c[k]].map(([u, v]) => place(u, v, w1)), dir(0, 0, 1))
    face(p, [c[i], c[j], c[k]].map(([u, v]) => place(u, v, w0)), dir(0, 0, -1))
  }
  c.forEach((a, i) => { const b = c[(i + 1) % c.length]; face(p, [place(a[0], a[1], w0), place(b[0], b[1], w0), place(b[0], b[1], w1), place(a[0], a[1], w1)], dir(b[1] - a[1], a[0] - b[0], 0)) })
}

// --- Lettering in the terraces (dibu, 30 May 2024; still there in jm1 and jm2,
// 4 Nov 2025). u to the reader's right as seen from the pitch, v up the rows.
/** "1901", red on white, leaning to the right: square-cut digits with a 1.15 m stroke. */
function in1901(u: number, v: number) {
  const x = u - (v - 0.5) * 4.5, S = 1.15, W = 3.1
  const one = (l: number) => (x > l + 1.15 && x < l + 1.15 + S) || (v > 0.86 && x > l && x < l + 1.2)
  const l9 = -4.0, l0 = 1.2
  const nine = (x > l9 + W - S && x < l9 + W) || (v > 0.52 && x > l9 && x < l9 + S) || (x > l9 && x < l9 + W && (v > 0.9 || v < 0.1 || (v > 0.5 && v < 0.62)))
  const zero = (x > l0 && x < l0 + S) || (x > l0 + W - S && x < l0 + W) || (x > l0 && x < l0 + W && (v > 0.9 || v < 0.1))
  return one(-8.2) || nine || zero || one(5.9)
}
/** The CARP monogram as a disc of four letters, from the same photo and the crest outside (logo). x right, y up, radius 1. */
function inCARP(x: number, y: number) {
  const r = Math.hypot(x, y)
  if (r > 1) return false
  const C = r > 0.77 && x < -0.14
  const A = (x > -0.24 && x < -0.06 && y > -0.64 && y < 0.68) || (y > -0.1 && r > 0.44 && r < 0.67 && x < -0.06) || (y <= -0.1 && y > -0.52 && Math.abs(x + 0.55 + 0.2 * (y + 0.1)) < 0.09) || (x > -0.6 && x < -0.1 && y > -0.2 && y < -0.03)
  const R = (x > 0.04 && x < 0.21) || (x > 0.36 && x < 0.53 && y > -0.03) || (x > 0.04 && x < 0.53 && (y > 0.66 || (y > -0.2 && y < -0.03))) || (y <= -0.2 && Math.abs(x - 0.3 + 0.2 * (y + 0.2)) < 0.09)
  const PP = (x > 0.62 && x < 0.77) || (r > 0.82 && x > 0.62 && y > -0.2) || (x > 0.62 && y > -0.2 && y < -0.03)
  return C || A || R || PP
}

type Cell = [number, number, Part]

function buildDetail() {
  const concrete = new Part(), white = new Part(), seats = new Part(), red = new Part(), glazing = new Part(), lamps = new Part()
  const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t) }
  /** The f of a stand's point whose reading position is u (metres to the right of the axis, seen from the pitch). */
  const fAt = (s: number, u: number, d: number) => {
    const x = (f: number) => { const p = Q(s, f, d, 0); return [p[1], p[0], -p[1], -p[0]][s] * [-1, 1, -1, 1][s] }
    // u falls as f rises on every stand
    let lo = 0, hi = 1
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (x(m) > u) lo = m; else hi = m }
    return lo
  }
  /** Stepped rows: riser and tread of each, coloured by cells along it. */
  const rows = (s: number, q: At, n: number, d: (k: number) => number, z: (k: number, f: number) => number, cells: (k: number) => Cell[]) => {
    for (let k = 0; k < n; k++) for (const [f0, f1, p] of cells(k)) {
      const fs = cuts(f0, f1), d0 = d(k), d1 = d(k + 1)
      for (let i = 0; i + 1 < fs.length; i++) {
        const g = fs[i], h = fs[i + 1], za = z(k, g), zb = z(k, h), zc = z(k + 1, h), ze = z(k + 1, g)
        const oa = outw(s, g, d0), ob = outw(s, h, d0), na: V3 = [-oa[0], -oa[1], 0], nb: V3 = [-ob[0], -ob[1], 0], up: V3 = [0, 0, 1]
        const A = q(s, g, d0, za), B = q(s, h, d0, zb), C = q(s, h, d0, zc), D = q(s, g, d0, ze), E = q(s, h, d1, zc), F = q(s, g, d1, ze)
        p.tri(A, B, C, undefined, undefined, undefined, [na, nb, nb]); p.tri(A, C, D, undefined, undefined, undefined, [na, nb, na])
        p.tri(D, C, E, undefined, undefined, undefined, [up, up, up]); p.tri(D, E, F, undefined, undefined, undefined, [up, up, up])
      }
    }
  }
  /** Seat cells between white aisles. */
  const aisled = (list: number[], w: number, base: Part): Cell[] => {
    const out: Cell[] = []
    let f = 0
    for (const a of list) { out.push([f, a - w, base], [a - w, a + w, white]); f = a + w }
    return [...out, [f, 1, base]]
  }

  // ---------------------------------------------------------------- lower tier
  // Two blocks on one rake: A along the pitch (d 0-9.6) and B on the oval
  // behind it (9.6-18). A drops away toward the corners, so B stands there on
  // the bare wedge walls of dibu and jm1.
  const DA = 9.6, DB = 18, Z0 = 0.5, SL = 7.3 / 18
  const drop = (s: number, f: number) => {
    const m = Math.abs(f - 0.5) * 2
    return s % 2 ? 2.7 * smooth((m - 0.26) / 0.6) : 0.7 + 2 * smooth((m - 0.2) / 0.7)
  }
  const zA = (s: number, d: number, f: number) => Z0 + (SL - drop(s, f) / DA) * d
  const zB = (d: number) => Z0 + SL * d
  const BA = [0.22, 0.42, 0.58, 0.78]
  for (let s = 0; s < 4; s++) {
    const ends = s % 2 === 1, na = ends ? 16 : 8, nb = ends ? 10 : 8
    // B's rows: on the terraces two more of 0.6 m under the lettering, then 0.9 m
    const dB = (k: number) => (!ends ? DA + ((DB - DA) * k) / nb : k < 2 ? DA + 0.6 * k : DA + 1.2 + (0.9 * (k - 2) * (DB - DA - 1.2)) / 7.2)
    // the front kerb
    sweep(concrete, Q, s, 0, 1, [0, 0], [0, Z0], -1, 0)
    /** Red lettering cells of an end terrace row, r counted from the pitch in 0.6 m rows. */
    const letter = (r: number, d: number): Cell[] => {
      const v0 = s === 1 ? (r - 4 + 0.5) / 14 : 0, y = s === 3 ? (r - 9) / 8.6 : 0
      const inside = (u: number) => (s === 1 ? v0 > 0 && v0 < 1 && in1901(u, v0) : Math.abs(y) < 1 && inCARP(u / 6.4, y))
      const out: Cell[] = []
      let f = 1, on = false
      const right: Cell[] = []
      for (let u = -14; u <= 14.01; u += 0.1) {
        const i = inside(u)
        if (i !== on) {
          const g = fAt(s, u, d)
          right.push([g, f, i ? white : red])
          f = g
          on = i
        }
      }
      right.push([0, f, white])
      for (const c of right) if (c[1] - c[0] > 1e-5) out.push(c)
      return out
    }
    const sideB = (k: number): Cell[] => {
      const base = aisled(BA, 0.0055, seats)
      if (s === 2) {
        // Belgrano: white rows with a red stripe between the outer aisles
        const c = k === 4 ? red : k > 1 && k < 7 ? white : seats
        return base.map(([a, b, p]) => [a, b, a > 0.2 && b < 0.8 && p === seats ? c : p])
      }
      // San Martin: the same stripe in the middle block, and charcoal seats
      // breaking up into white either side of it
      const c = k === 4 ? red : k > 1 && k < 7 ? white : seats
      return base.flatMap(([a, b, p]): Cell[] => {
        if (p !== seats || a < 0.2 || b > 0.8) return [[a, b, p]]
        if (a > 0.4 && b < 0.6) return [[a, b, c]]
        const out: Cell[] = [], n = 8
        for (let i = 0; i < n; i++) {
          const inner = a < 0.5 ? i / n : 1 - (i + 1) / n
          const h = Math.abs(Math.sin((i + 1) * 12.9898 + (k + 1) * 78.233 + s) * 43758.5453) % 1
          const w = h < 0.35 + 0.5 * inner ? white : seats, l = out[out.length - 1]
          const f0 = a + ((b - a) * i) / n, f1 = a + ((b - a) * (i + 1)) / n
          if (l && l[2] === w) l[1] = f1
          else out.push([f0, f1, w])
        }
        return out
      })
    }
    rows(s, Q, na, (k) => (DA * k) / na, (k, f) => zA(s, (DA * k) / na, f), (k) => ends ? letter(k, (DA * k) / na) : aisled(s ? [0.22, 0.42, 0.5, 0.58, 0.78] : BA, 0.0055, seats))
    // the wedge wall under B
    for (const [f0, f1] of cuts(0, 1).slice(1).map((f, i) => [cuts(0, 1)[i], f])) {
      const t = zB(DA), a = zA(s, DA, f0), b = zA(s, DA, f1), low = (z: number) => t - z > 0.004
      if (!low(a) && !low(b)) continue
      const o = outw(s, (f0 + f1) / 2, DA)
      face(concrete, [...(low(a) ? [Q(s, f0, DA, a)] : []), ...(low(b) ? [Q(s, f1, DA, b)] : []), Q(s, f1, DA, t), Q(s, f0, DA, t)], [-o[0], -o[1], 0])
    }
    // its dark openings by the corners, and the parapet along B's front
    for (const [f0, f1] of [[0.02, 0.1], [0.9, 0.98]]) block(seats, s, f0, f1, DA - 0.08, DA + 0.2, zB(DA) - 1.5, zB(DA) - 0.5)
    const par: [number, number][] = ends ? [[0, 0.3], [0.7, 1]] : [[0, 1]]
    for (const [f0, f1] of par) block(concrete, s, f0, f1, DA - 0.25, DA, zB(DA) - 0.35, zB(DA) + 0.75)
    rows(s, Q, nb, dB, (k) => zB(dB(k)), (k) => {
      if (!ends) return sideB(k)
      if (k === 7) return [[0, 1, red]] // the red stripe below the top of both terraces
      return k < 2 ? letter(k + 16, dB(k)) : [[0, 1, white]]
    })
    // raking walls between the blocks of San Martin's lower tier (jm1)
    if (s === 0) for (const f of [0.42, 0.58]) bar(concrete, Q(s, f, 0.3, zA(s, 0.3, f) + 0.7), Q(s, f, 17.8, zB(17.8) + 0.7), 0.35, 1.3)
    // the field fence on posts before the terraces (dibu)
    if (ends) {
      const fs = cuts(0.04, 0.96)
      for (let i = 0; i + 1 < fs.length; i++) rod(concrete, Q(s, fs[i], 0.25, 1.75), Q(s, fs[i + 1], 0.25, 1.75), 0.14, i === 0 || i + 2 === fs.length)
      for (let f = 0.04; f < 0.97; f += 0.92 / 18) rod(concrete, Q(s, f, 0.25, 0.4), Q(s, f, 0.25, 1.75), 0.12, false)
      // crush barriers on the terrace: a rail on two posts, staggered up the rake
      for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) {
        const d = [4.2, 7.2, 11.4, 13.8, 17.4][r], z = zB(d), f = 0.1 + (0.8 * (i + (r % 2 ? 0.5 : 0.1))) / 6
        if (d < DA && Math.abs(f - 0.5) > 0.17) continue
        if (d < 12.5 && Math.abs(f - 0.5) < 0.17) continue // clear of the lettering
        const a = Q(s, f, d, z - 0.3), b = Q(s, f + 0.014, d, z - 0.3), t = (p: V3): V3 => [p[0], p[1], z + 1.2]
        rod(concrete, a, t(a), 0.12, false); rod(concrete, b, t(b), 0.12, false); rod(concrete, t(a), t(b), 0.13)
      }
    }
  }
  // the low raking walls between the end terraces and the side seats: they also
  // close the plane where rows of different depth meet
  for (let s = 0; s < 4; s++) {
    bar(concrete, Q(s, 0, -0.05, Z0 + 0.1), Q(s, 0, DA, zA(s, DA, 0) + 0.1), 0.35, 1.3)
    bar(concrete, Q(s, 0, DA, zB(DA) + 0.1), Q(s, 0, DB, zB(DB) + 0.1), 0.35, 1.5)
  }
  // the two dugouts before San Martin (dibu, jm1)
  for (const y of [-14, 14]) {
    const c: XY[] = [[42.2, y - 5], [44.4, y - 5], [44.4, y + 5], [42.2, y + 5]]
    prismPoly(seats, white, c, 0, 1.5)
  }

  // ------------------------------------------- concourse and middle tier (Media)
  const ZC = zB(DB), DM = 22.3, ZM = 10, DE = 36, ZE = 15
  for (let s = 0; s < 4; s++) {
    sweep(concrete, Q, s, 0, 1, [DB, ZC], [23.4, ZC], 0, 1)
    sweep(concrete, Q, s, 0, 1, [23.4, ZC], [23.4, 9.5], -1, 0)
    // doors and kiosks in the concourse wall, piers between them
    for (let k = 0; k < FB; k++) {
      block(concrete, s, (k + 0.46) / FB, (k + 0.54) / FB, 22.2, 23.5, ZC, 9.6, Q, 'obt')
      if (k % 5 !== 2) block(k % 3 ? seats : glazing, s, (k + 0.58) / FB, (k + (k % 2 ? 1.0 : 1.3)) / FB > 1 ? 1 : (k + (k % 2 ? 1.0 : 1.3)) / FB, 23.3, 23.5, ZC + 0.02, 9.2, Q, 'ob')
    }
    // the tier's front: grey beam with the dark ribbon board on it (jm1, led)
    sweep(concrete, Q, s, 0, 1, [21.9, 9.5], [23.4, 9.5], 0, -1)
    sweep(concrete, Q, s, 0, 1, [21.9, 9.5], [21.9, 10.9], -1, 0)
    sweep(concrete, Q, s, 0, 1, [21.9, 10.9], [DM, 10.9], 0, 1)
    sweep(concrete, Q, s, 0, 1, [DM, ZM], [DM, 10.9], 1, 0)
    block(seats, s, 0, 1, 21.8, 22, 9.75, 10.7, Q, 'o')
    const n = 5, west = s === 2
    // the last row runs on under the wall behind it, which stands on other chords
    rows(s, Q, n, (k) => k === n ? DE + 0.7 : DM + ((DE - DM) * k) / n, (k) => ZM + ((ZE - ZM) * k) / n, (k) => {
      const list = west ? [0.03, 0.2, 0.4, 0.6, 0.97] : [0.03, 0.16, 0.3, 0.43, 0.57, 0.7, 0.84, 0.97]
      const c = aisled(list, 0.0055, seats)
      // white seats on the southern part of Belgrano's middle tier (dibu)
      return west ? c.map(([a, b, p]) => [a, b, a > 0.59 && b < 0.98 && k > 0 ? white : p]) : c
    })
    if (west) {
      // the glazed suites and press boxes at the back of Belgrano's middle tier
      const zf = ZM + ((ZE - ZM) * 2) / n
      for (const [f0, f1] of [[0.1, 0.38], [0.4, 0.6], [0.62, 0.9]]) {
        block(concrete, s, f0, f1, 29, 36.4, zf - 0.4, 14.6)
        block(glazing, s, f0 + 0.004, f1 - 0.004, 28.9, 29.1, 12.5, 14, Q, 'o')
        for (let f = f0 + 0.004; f < f1; f += (f1 - f0 - 0.008) / 6) { const a = Q(s, f, 28.85, 12.4); rod(white, a, [a[0], a[1], 14.1], 0.2) }
      }
    }
  }

  // ------------------------------------------------------------- upper tier (Alta)
  const DU = 28, ZU = 15.5, NU = 13, du = 30 / 13, dz = 17 / 13, soff = (d: number) => 14 + (d - 28.4) * 0.5516
  const VOM = [0.1, 0.3, 0.5, 0.7, 0.9]
  for (let s = 0; s < 4; s++) {
    const bay = 1 / FB, w1 = 0.09 * bay, w2 = 0.42 * bay, wv = 0.2 * bay
    rows(s, QU, NU, (k) => DU + du * k, (k) => ZU + dz * k, (k) => {
      const out: Cell[] = []
      let f = 0
      for (const v of VOM) {
        // a white stair, widening round each vomitory (rows 4-7), the mouth itself left open
        const w = k >= 3 && k < 8 ? w2 : w1
        out.push([f, v - w, seats])
        if (k >= 4 && k < 7) out.push([v - w, v - wv, white], [v + wv, v + w, white])
        else out.push([v - w, v + w, white])
        f = v + w
      }
      out.push([f, 1, seats])
      return out
    })
    for (const v of VOM) {
      const zf = ZU + dz * 4, d5 = DU + du * 4, d9 = DU + du * 7
      sweep(concrete, QU, s, v - wv, v + wv, [d5, zf], [d9, zf], 0, 1)
      sweep(concrete, QU, s, v - wv, v + wv, [d9, zf], [d9, ZU + dz * 7], -1, 0)
      block(seats, s, v - wv * 0.55, v + wv * 0.55, d9 - 0.1, d9 + 0.1, zf + 0.02, zf + 2.5, QU, 'ob')
      for (const e of [-1, 1]) for (let k = 4; k < 7; k++) {
        const f = v + e * wv, o = outw(s, f, d5), n: V3 = [o[1] * e, -o[0] * e, 0]
        face(concrete, [QU(s, f, DU + du * k, zf), QU(s, f, DU + du * (k + 1), zf), QU(s, f, DU + du * (k + 1), ZU + dz * (k + 1)), QU(s, f, DU + du * k, ZU + dz * (k + 1))], n)
      }
    }
    // front fascia, soffit (stepped where it shows outside, logo), rim
    const prof: [number, number][] = [[DU, ZU], [DU, 14], [28.4, 14], [36.4, soff(36.4)], [47, soff(47)]]
    const ns = 5
    for (let i = 0; i < ns; i++) { const a = 47 + (12.6 * i) / ns, b = 47 + (12.6 * (i + 1)) / ns; prof.push([a, soff(b)], [b, soff(b)]) }
    prof.push([59.6, 33.2], [58, 33.2], [58, 32.5])
    for (let i = 0; i + 1 < prof.length; i++) {
      const [a, za] = prof[i], [b, zb] = prof[i + 1]
      if (Math.abs(a - b) + Math.abs(za - zb) < 1e-6 || a === 36.4) continue // from 36.4 to 47 the rooms behind the middle tier fill it
      // the solid lies to the right of the path: its outside is on the left
      sweep(concrete, QU, s, 0, 1, [a, za], [b, zb], zb - za, -(b - a))
    }
    // the end walls on the slots
    const steps: [number, number][] = []
    for (let k = 0; k < NU; k++) steps.push([DU + du * k, ZU + dz * (k + 1)], [DU + du * (k + 1), ZU + dz * (k + 1)])
    const ring = [...prof, ...steps.reverse()] as XY[]
    const tri = triangulate(ccw(ring)), cc = ccw(ring)
    for (const [f, e] of [[0, -1], [1, 1]]) {
      const o = outw(s, f, 40), n: V3 = [-o[1] * e, o[0] * e, 0]
      for (const [i, j, k] of tri) face(concrete, [cc[i], cc[j], cc[k]].map(([d, z]) => QU(s, f, d, z)), n)
      // the raking parapet on it
      bar(concrete, QU(s, f + (e < 0 ? 0.002 : -0.002), DU, ZU + 0.6), QU(s, f + (e < 0 ? 0.002 : -0.002), 58, 32.9), 0.4, 2.2)
    }
    // the block of rooms behind the middle tier, up into the soffit
    sweep(concrete, QU, s, 0, 1, [35.8, ZE - 0.4], [35.8, soff(35.8) + 0.3], -1, 0)
    sweep(concrete, QU, s, 0, 1, [47.2, 20.3], [47.2, 26], 1, 0)
    for (const [f, e] of [[0, -1], [1, 1]]) {
      const o = outw(s, f, 40)
      face(concrete, [QU(s, f, 36.05, ZE + 0.04), QU(s, f, 36.05, ZE - 0.4), QU(s, f, 47.2, ZE - 0.4), QU(s, f, 47.2, 26), QU(s, f, 35.8, soff(35.8) + 0.3), QU(s, f, 35.8, ZE + 0.04)], [-o[1] * e, o[0] * e, 0])
    }
    // the red wall of the open upper concourse (lug1, lug3)
    if (s !== 3) block(red, s, 0.01, 0.99, 47, 47.35, 20.5, 23.2, QU, 'ib')
    // raking beams under the overhang, their noses showing from the pitch (dibu, jm1)
    for (let k = 0; k < FB; k += 2) {
      const f = (k + 1) / FB
      bar(concrete, QU(s, f, 28.3, 13.9), QU(s, f, 36.2, soff(36.2) - 0.1), 0.6, 0.9)
    }
  }
  // the slot floor and the wall under the open concourse
  for (let s = 0; s < 4; s++) {
    const e = (s + 1) % 4, up: V3 = [0, 0, 1]
    const A = (d: number, z: number) => QU(s, 1, d, z), M = (d: number, z: number) => Q(s, 1, d, z), B = (d: number, z: number) => QU(e, 0, d, z), o = outw(s, 1, 40)
    for (const [x, y] of [[A, M], [M, B]]) {
      face(concrete, [x(35.7, ZE + 0.1), y(35.7, ZE + 0.1), y(47.1, ZE + 0.1), x(47.1, ZE + 0.1)], up)
      face(concrete, [x(35.7, ZE - 0.2), y(35.7, ZE - 0.2), y(35.7, ZE + 0.1), x(35.7, ZE + 0.1)], [-o[0], -o[1], 0])
    }
    // the wall follows the chords of the concourse floor above it, so no underside shows between them
    sweep(concrete, Q, s, 1 - 1 / SEG, 1, [47, ZE], [47, 20.5], -1, 0)
    sweep(concrete, Q, e, 0, 1 / SEG, [47, ZE], [47, 20.5], -1, 0)
    // the open stair climbing the two southern slots (dibu, rps)
    if (s >= 2) bar(white, M(37, 15.6), M(58.6, 32.2), 2, 1)
  }
  // the fence along the front of the visitors' upper tier (dibu)
  {
    const fs = cuts(0.01, 0.99)
    for (let i = 0; i + 1 < fs.length; i++) rod(white, QU(3, fs[i], 28.2, 18.1), QU(3, fs[i + 1], 28.2, 18.1), 0.16, false)
    for (let i = 0; i <= 24; i++) rod(white, QU(3, 0.01 + (0.98 * i) / 24, 28.2, 15.2), QU(3, 0.01 + (0.98 * i) / 24, 28.2, 18.1), 0.14, false)
  }
  // the commentary box on Belgrano's rim (dibu)
  block(concrete, 2, 0.47, 0.53, 55.6, 59.2, 31.6, 35.4)
  block(glazing, 2, 0.473, 0.527, 55.5, 55.7, 33.4, 35, Q, 'o')

  // ---------------------------------------------------------------- outside
  for (let s = 0; s < 4; s++) {
    // open concourse floor, its parapet, and the outer wall down to the ground
    sweep(concrete, Q, s, 0, 1, [47, 20.5], [56.6, 20.5], 0, 1)
    sweep(concrete, Q, s, 0, 1, [56.6, 20.5], [56.6, 21.6], -1, 0)
    sweep(concrete, Q, s, 0, 1, [56.6, 21.6], [57, 21.6], 0, 1)
    sweep(concrete, Q, s, 0, 1, [57, 0], [57, 21.6], 1, 0)
    for (let k = 0; k < FB; k++) {
      // the raking frame: a leg on the outer wall, sweeping out to the rim
      const f = (k + 0.5) / FB, o = outw(s, f, 57), tg: V3 = [-o[1], o[0], 0]
      const web: XY[] = [[54.6, 20.4], [57.3, 20.4], [57.5, 24.2], [58.1, 27.4], [59.2, 30.2], [59.5, 31.3], [54.6, soff(54.6) + 0.6]]
      const c = Q(s, f, 57, 0), pt = (d: number, z: number, e: number): V3 => [c[0] + o[0] * (d - 57) + tg[0] * e, c[1] + o[1] * (d - 57) + tg[1] * e, z]
      const h = 0.42
      for (const [i, j, l] of triangulate(ccw(web))) { const r = ccw(web); for (const e of [-h, h]) face(concrete, [r[i], r[j], r[l]].map(([d, z]) => pt(d, z, e)), [tg[0] * e, tg[1] * e, 0]) }
      for (let i = 1; i < 6; i++) face(concrete, [pt(...web[i], -h), pt(...web[i + 1], -h), pt(...web[i + 1], h), pt(...web[i], h)], i < 5 ? [o[0], o[1], -0.4] : [0, 0, 1])
      face(concrete, [pt(...web[6], -h), pt(...web[0], -h), pt(...web[0], h), pt(...web[6], h)], [-o[0], -o[1], 0])
    }
  }
  /** Is this bay part of the glazed north front? Sivori, and Belgrano's first bays (lug1, right of T1). */
  const northBay = (s: number, k: number) => s === 1 || (s === 2 && k < 4)
  for (const [s, f0, f1] of [[1, 0, 1], [2, 0, 0.2]] as [number, number, number][]) {
    block(white, s, f0, f1, 56.9, 57.7, 19.7, 21.52, Q, 'i')
    block(white, s, f0, f1, 56.9, 57.7, 11.2, 12.8, Q, 'i')
    block(red, s, f0, f1, 56.9, 57.45, 15.2, 17.2, Q, 'i')
    block(concrete, s, f0, f1, 56.9, 57.7, 5.4, 6.6, Q, 'i')
    for (const [z0, z1] of [[17.2, 19.7], [12.8, 15.2], [6.6, 11.2]]) block(glazing, s, f0, f1, 56.9, 57.12, z0, z1, Q, 'itb')
    for (let k = 0; k < FB * 2; k++) {
      const f = (k + 0.5) / (FB * 2)
      if (f < f0 || f > f1) continue
      block(concrete, s, f - 0.0007, f + 0.0007, 57, 57.3, 12.8, 19.7, Q, 'itb')
    }
  }
  for (let s = 0; s < 4; s++) for (let k = 0; k < FB; k++) {
    const f = (g: number) => (k + g) / FB
    // gates at the foot, one to a bay (logo: shutters at the south; rps: doors at the north)
    if (northBay(s, k)) { block(k % 2 ? seats : glazing, s, f(0.12), f(0.88), 56.9, 57.1, 0.02, 3.6, Q, 'ib'); continue }
    if (s === 3) {
      if (k > 7 && k < 12) continue // the middle has its own drawing below
      if (k < 1 || k > 18) block(seats, s, f(0.15), f(0.85), 56.9, 57.1, 0.02, 3.4, Q, 'ib')
      // the open stair level above the wall: a dark recess in each bay (logo)
      if (k === 0 || k === 12) {
        block(seats, s, f(0.07), f(7.93), 56.9, 57.1, 12.2, 16.4, Q, 'itb')
        block(concrete, s, f(0), f(8), 56.9, 58.2, 14.2, 15.1, Q, 'i')
      }
    } else {
      // the long sides: columns to the ground, pale spandrels, strips of windows (aer, lug3)
      if (k === (s === 2 ? 4 : 0)) for (const [p, d, z0, z1] of [[white, 57.35, 14.6, 17.6], [glazing, 57.12, 17.6, 19.6], [white, 57.35, 8.6, 10.6], [glazing, 57.12, 10.8, 14.4]] as [Part, number, number, number][])
        block(p, s, s === 2 ? 0.2 : 0, 1, 56.9, d, z0, z1, Q, p === white ? 'i' : 'itb')
      block(k % 3 ? glazing : seats, s, f(0.66), f(1.34) > 1 ? 1 : f(1.34), 56.9, 57.12, k % 3 ? 4.6 : 0.02, k % 3 ? 7.6 : 3.6, Q, 'ib')
    }
    block(concrete, s, f(0.454), f(0.546), 56.9, 57.62, 0, 21.3, Q, 'ib')
  }

  // ------------------------------------------------- the south front (logo, 2026)
  {
    const Y = Math.abs(Q(3, 0.5, 57, 0)[1])
    const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => prismPoly(p, p, [[x0, -Y - y1], [x1, -Y - y1], [x1, -Y - y0], [x0, -Y - y0]], z0, z1, z0 > 0)
    // the plain wall under the open stair level, with its five shutters
    box(concrete, -18, 18, -2, 0.5, 0, 11)
    for (const x of [-10.8, -6.5, -2.1, 2.2, 6.6]) box(seats, x - 1.95, x + 1.95, 0.4, 0.58, 0, 3.5)
    box(seats, -17.9, 17.9, -1.8, 0.1, 10.9, 19.1) // the dark recess
    box(concrete, -18, 18, -2, 0.6, 19, 21.7)
    // the landing in the middle with its blank panel, and the flights either side
    box(concrete, -4.7, 4.7, -0.5, 2.2, 14.6, 16.4)
    box(white, -4.75, 4.75, 1.9, 2.3, 16.4, 19.6)
    box(concrete, -4.7, 4.7, -0.5, 1.9, 16.4, 16.6)
    for (const e of [-1, 1]) {
      bar(concrete, [e * 4.5, -Y - 1.1, 15.3], [e * 9.2, -Y - 1.1, 12.6], 2.1, 1.3)
      box(concrete, e < 0 ? -18 : 9, e < 0 ? -9 : 18, -0.5, 2.1, 11.9, 13.2)
      for (const x of [4.3, 9.1, 13.6]) box(concrete, e * x - 0.35, e * x + 0.35, -0.5, 1, 11, x < 5 ? 14.7 : x < 10 ? 12.6 : 19.2)
    }
    // the crest: a dark case, a white shield with the red band, the CARP disc
    const cy = 11.4, k = 1.95
    const crest = (u: number, v: number, w: number): V3 => [u * k, -Y - 2.3 - w, cy + v * k]
    const half: Pt[] = [[0, 0.88], [0.36, 0.92], [0.6, 0.97], [0.92, 0.68], [0.84, 0.35], [0.79, -0.05], [0.68, -0.5], [0.42, -0.9], [0, -1.22]]
    const shield: Pt[] = [...half, ...half.slice(1, -1).reverse().map(([u, v]): Pt => [-u, v])]
    plate(seats, shield.map(([u, v]): Pt => [u * 1.06, v * 1.05]), -1.85, 0.2, crest)
    plate(white, shield, -0.1, 0.28, crest)
    plate(red, [[0.05, 0.84], [0.36, 0.88], [0.56, 0.9], [0.84, 0.66], [0.56, 0.17], [0.1, 0.17]], -0.2, 0.36, crest)
    plate(red, [[-0.71, -0.3], [-0.6, -0.12], [-0.1, -0.2], [0.09, -0.5], [-0.21, -1.02], [-0.38, -0.88], [-0.6, -0.55]], -0.2, 0.36, crest)
    const disc = Array.from({ length: 16 }, (_, i): Pt => [0.02 + 0.56 * Math.cos((i / 16) * 2 * Math.PI), 0.02 + 0.56 * Math.sin((i / 16) * 2 * Math.PI)])
    plate(white, disc, -0.3, 0.44, crest)
    const m = (u: number, v: number, w: number) => crest(0.02 + u * 0.52, 0.02 + v * 0.52, w)
    const pen = new Pen()
    pen.moveTo([-0.12, 0.9]).arc([0, 0], Math.PI - 0.27, 6)
    pen.moveTo([-0.17, -0.66]).lineTo([-0.17, 0.55]).quadTo([-0.62, 0.4], [-0.55, -0.4], 3)
    pen.moveTo([-0.56, 0]).lineTo([-0.17, 0])
    pen.moveTo([0.09, -0.97]).lineTo([0.09, 0.9]).lineTo([0.38, 0.84]).lineTo([0.38, 0.02]).lineTo([0.2, -0.04]).lineTo([0.4, -0.9])
    pen.moveTo([0.64, -0.74]).lineTo([0.64, 0.62]).quadTo([1.02, 0.36], [0.92, -0.1], 3).lineTo([0.68, -0.3])
    strokes(seats, pen.paths, { lines: [], width: 0.18, depth: 0.52, place: (u, v, w) => m(u, v, w) })
    // the name under it
    const wall = (sc: number, x0: number, z0: number) => (u: number, v: number, w: number): V3 => [x0 + u * sc, -Y - 0.5 - w, z0 + v * sc]
    mas(white, white, wall(1.9, -2.28, 6.6), 0.16)
    arc(white, (u, v, w) => [u, -Y - 0.5 - w, 5.75 + v], 2.4, 0.5, 0.16)
    monumental(white, wall(0.72, -2.4, 4.75), 0.16)
  }

  // ----------------------------------------------- hospitality wings, the deck
  for (const [poly, z, lv] of [[WING_S, 11, 3], [WING_E, 7.5, 2], [WING_W, 7.5, 2]] as [XY[], number, number][]) {
    prismPoly(concrete, concrete, poly, 0, z)
    const r = ccw(poly)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
      const mx = (a[0] + b[0]) / 2 + n[0], my = (a[1] + b[1]) / 2 + n[1]
      if (l < 2 || Math.hypot(mx, my) < Math.hypot((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) continue // the inner side is against the stadium
      const seg = (p: Part, s0: number, s1: number, z0: number, z1: number, out: number, back = false) => {
        const q = (s: number, o: number): XY => [a[0] + ((b[0] - a[0]) * s) / l + n[0] * o, a[1] + ((b[1] - a[1]) * s) / l + n[1] * o]
        const A = q(s0, -0.1), B = q(s0, out), C = q(s1, out), D = q(s1, -0.1), up = (e: XY, z: number): V3 => [e[0], e[1], z], along: V3 = [b[0] - a[0], b[1] - a[1], 0]
        face(p, [up(B, z0), up(C, z0), up(C, z1), up(B, z1)], [n[0], n[1], 0])
        face(p, [up(A, z0), up(B, z0), up(B, z1), up(A, z1)], [-along[0], -along[1], 0])
        face(p, [up(C, z0), up(D, z0), up(D, z1), up(C, z1)], along)
        face(p, [up(A, z1), up(B, z1), up(C, z1), up(D, z1)], [0, 0, 1])
        if (back) face(p, [up(A, z0), up(D, z0), up(D, z1), up(A, z1)], [-n[0], -n[1], 0])
        if (z0 > 1.5) face(p, [up(A, z0), up(B, z0), up(C, z0), up(D, z0)], [0, 0, -1])
      }
      for (let k = 0; k < lv; k++) seg(glazing, 0.4, l - 0.4, k * (z / lv) + 0.9, (k + 1) * (z / lv) - 0.7, 0.1)
      seg(concrete, 0, l, z - 0.1, z + 0.9, 0.2, true) // the roof parapet
    }
  }
  prismPoly(concrete, concrete, DECK, 4.8, 6, true)
  for (const [x, y] of [[112, -10], [112, 10], [124, -9], [124, 9], [136, -9], [136, 9]] as XY[]) tube(concrete, [x, y, 0], [x, y, 4.9], 0.5, 0.5, 8, false, false, 0, true)
  for (const [a, b] of [[DECK[0], DECK[1]], [DECK[2], DECK[3]]]) {
    const e = a[1] < 0 ? 0.15 : -0.15
    rod(white, [a[0], a[1] + e, 7.1], [b[0], b[1] + e, 7.1], 0.14)
    for (let i = 0; i <= 8; i++) { const x = a[0] + ((b[0] - a[0]) * (i + 0.1)) / 8.2, y = a[1] + ((b[1] - a[1]) * (i + 0.1)) / 8.2 + e; rod(white, [x, y, 5.9], [x, y, 7.1], 0.12, false) }
  }

  // ------------------------------------------------ the four stair towers
  // Two flights wound round one core: a full storey (2.75 m) down along the
  // front and along the back, level round the rounded ends (lug1, rps).
  for (const [cx, cy, ang] of [[-59, 113.2, 117.5], [-0.2, 134.9, 90], [58.9, 114.8, 62.8], [105.6, 44.2, 17]] as [number, number, number][]) {
    const o: XY = [Math.cos(rad2(ang)), Math.sin(rad2(ang))], tg: XY = [-o[1], o[0]] // tg: to the left seen from outside is +x of the tower's own axis reversed
    const pt = (u: number, v: number, z: number): V3 => [cx + tg[0] * u + o[0] * v, cy + tg[1] * u + o[1] * v, Math.max(0, z)]
    const ring: XY[] = [[2, 4.5], [5.3, 2.4], [5.3, -2.4], [2, -4.5], [-2, -4.5], [-5.3, -2.4], [-5.3, 2.4], [-2, 4.5]]
    const STOREY = 2.75
    const rise = [0, 0, 0, 0, 1, 1, 1, 1] // storeys climbed on reaching each point
    const flat = (r: V3[], n: V3) => {
      const u = r.filter((q, i) => i === 0 || Math.hypot(q[0] - r[i - 1][0], q[1] - r[i - 1][1], q[2] - r[i - 1][2]) > 1e-6)
      if (u.length > 2) face(concrete, u, n)
    }
    /** A quad a-b-c-d lit with na along a-d and nb along b-c, so neighbours share their corners. */
    const soft = (a: V3, b: V3, c: V3, d: V3, na: V3, nb: V3) => {
      const big = (x: V3, y: V3, z: V3) => Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) > 1e-6 && Math.hypot(z[0] - y[0], z[1] - y[1], z[2] - y[2]) > 1e-6 && Math.hypot(z[0] - x[0], z[1] - x[1], z[2] - x[2]) > 1e-6
      if (big(a, b, c)) concrete.tri(a, b, c, undefined, undefined, undefined, [na, nb, nb])
      if (big(a, c, d)) concrete.tri(a, c, d, undefined, undefined, undefined, [na, nb, na])
    }
    for (const strand of [0, 1]) for (let turn = 0; turn < 4; turn++) for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, z = (n: number) => 0.35 + (strand + turn * 2) * STOREY + n * STOREY
      const za = z(rise[i]), zb = z(j ? rise[j] : 2), a = ring[i], b = ring[j]
      const A = (k: number, dz: number) => pt(a[0] * k, a[1] * k, za + dz), B = (k: number, dz: number) => pt(b[0] * k, b[1] * k, zb + dz)
      const I = 0.24, K = 0.95
      const ray = (q: XY, e: number): V3 => { const l = Math.hypot(q[0], q[1] * 1.5) * e; return [(tg[0] * q[0] + o[0] * q[1] * 1.5) / l, (tg[1] * q[0] + o[1] * q[1] * 1.5) / l, 0] }
      const up: V3 = [0, 0, 1], dn: V3 = [0, 0, -1]
      soft(A(1, -0.35), B(1, -0.35), B(1, 1.05), A(1, 1.05), ray(a, 1), ray(b, 1))
      soft(A(1, 1.05), B(1, 1.05), B(K, 1.05), A(K, 1.05), up, up)
      soft(A(K, 0), B(K, 0), B(K, 1.05), A(K, 1.05), ray(a, -1), ray(b, -1))
      soft(A(K, 0), B(K, 0), B(I, 0), A(I, 0), up, up)
      soft(A(1, -0.35), B(1, -0.35), B(I, -0.35), A(I, -0.35), dn, dn)
      // the cut ends of each flight, foot and head
      const end = (E: (k: number, dz: number) => V3, e: number) => {
        const nn: V3 = [e * (tg[0] * (b[0] - a[0]) + o[0] * (b[1] - a[1])), e * (tg[1] * (b[0] - a[0]) + o[1] * (b[1] - a[1])), 0]
        flat([E(I, -0.35), E(1, -0.35), E(1, 0), E(I, 0)], nn); flat([E(K, 0), E(1, 0), E(1, 1.05), E(K, 1.05)], nn)
      }
      if (turn === 0 && i === 0) end(A, -1)
      if (turn === 3 && i === 7) end(B, 1)
    }
    const slab = (p: Part, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number) => prismPoly(p, p, [pt(u0, v0, 0), pt(u1, v0, 0), pt(u1, v1, 0), pt(u0, v1, 0)].map((q): XY => [q[0], q[1]]), z0, z1, z0 > 0)
    slab(concrete, -1.6, 1.6, -1.7, 1.7, 0, 28.6) // the core
    // the head house with its round port, on both faces
    slab(concrete, -2.3, 2.3, -4.2, 4.2, 24.4, 28.7)
    for (const e of [-1, 1]) plate(seats, Array.from({ length: 12 }, (_, i): Pt => [Math.cos((i / 12) * 2 * Math.PI), Math.sin((i / 12) * 2 * Math.PI)]), -0.2, 0.08, (u, v, w) => pt(u * e, e * (4.2 + w), 26.4 + v))
    // the corner towers carry an open frame over the bridge head (lug1)
    if (ang !== 90 && ang !== 17) for (const e of [-1, 1]) {
      slab(concrete, e < 0 ? -6 : 2.2, e < 0 ? -2.2 : 6, -4, 4, 27.4, 28.7)
      slab(concrete, e < 0 ? -6 : 5.2, e < 0 ? -5.2 : 6, -4, 4, 20.9, 27.5)
      slab(concrete, e < 0 ? -6 : 2.2, e < 0 ? -2.2 : 6, -4, 4, 20.3, 21)
    }
    // the bridges to the open concourse
    for (const e of [-1, 1]) {
      const u0 = e < 0 ? -5.6 : 2.6, reach = ang === 17 ? -8 : ang === 90 ? -15 : -13
      slab(concrete, u0, u0 + 3, reach, -2.4, 20.2, 21)
      for (const x of [u0, u0 + 2.75]) slab(concrete, x, x + 0.25, reach, -2.4, 20.9, 22)
    }
  }

  // ------------------------------------------------- the floodlight gantries
  for (const s of [0, 2]) {
    const c = s ? Math.PI : 0, n = 26, r: [number, number] = [c - GANTRY, c + GANTRY]
    loftProfile(white, 16, [[53.8, 35.4], [53.8, 36.7], [56.2, 36.7], [56.2, 35.4], [53.8, 35.4]], 1, false, r)
    for (const [t, e] of [[r[0], -1], [r[1], 1]]) face(white, [P(53.8, t, 35.4), P(56.2, t, 35.4), P(56.2, t, 36.7), P(53.8, t, 36.7)], [-Math.sin(t) * e, Math.cos(t) * e, 0])
    for (let i = 0; i < n; i++) {
      // the bent arm: out through the rim, up past it and in
      const t = r[0] + ((r[1] - r[0]) * (i + 0.5)) / n
      const gap = Math.abs(Math.abs(Math.atan2(Math.sin(t), Math.abs(Math.cos(t)))) - corn(58)) * rad(t, 58)
      if (gap < SLOT + 0.5) continue // over an open slot there is no frame to stand on
      rod(white, P(58.4, t, 31.7), P(60, t, 33.9), 0.55, false)
      rod(white, P(60.05, t, 33.7), P(55.8, t, 36.2), 0.55)
    }
    // the lamp faces, a close row along the inner edge
    for (let i = 0; i < 48; i++) {
      const t = r[0] + ((r[1] - r[0]) * (i + 0.5)) / 48, a = P(53.75, t, 36), b = P(53.1, t, 35.7)
      tube(lamps, a, b, 1, 1, 4, true, false, Math.PI / 4, true)
    }
  }

  // ---------------------------------------------------------- the video wall
  for (const [x, y] of MASTS) tube(concrete, [x, y, 0], [x, y, 47.2], 1.45, 1.45, 14, true, false, 0, true)
  {
    const slab = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => prismPoly(p, p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, true)
    slab(seats, -11.6, 10.9, 125.7, 129.1, 34.2, 47)
    for (const z of [36.2, 44]) for (const [x0, x1] of [[-12.6, -11.5], [10.8, 11.7]]) slab(concrete, x0, x1, 126.6, 128, z, z + 0.6)
    // toward the pitch: the picture, in its dark frame (led, vt)
    slab(glazing, -10.7, 10, 125.55, 125.8, 36.6, 46.3)
    slab(concrete, -11.7, 11, 125.6, 129.2, 35.9, 36.15) // the walkway beam under it
    // toward the avenue: the stadium's name, white on the dark case (lug1, lug2)
    const wall = (sc: number, x0: number, z0: number) => (u: number, v: number, w: number): V3 => [x0 - u * sc, 129.1 + w, z0 + v * sc]
    mas(white, red, wall(2.55, 9.3, 40.3), 0.14)
    arc(white, (u, v, w) => [-4.6 - u, 129.1 + w, 42.5 + v], 5.1, 1.0, 0.14)
    monumental(white, wall(1.5, 0.5, 40.3), 0.14)
  }

  const lit = (_p: V3, nn: V3) => (nn[2] > 0.6 ? 0.1 : 0.7)
  return [
    { part: concrete, material: { ...finish('monumental-concrete', 0xcfccc6), floodlight: lit } },
    { part: white, material: finish('monumental-white', 0xf2f0ea) },
    { part: seats, material: finish('monumental-seats', 0x6a707a) },
    { part: red, material: finish('monumental-red', 0xc9545a) },
    { part: glazing, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
    { part: lamps, material: FLOODLIGHT },
  ] as Array<{ part: Part; material: MaterialSpec }>
}
const rad2 = (deg: number) => (deg * Math.PI) / 180

type Place = (u: number, v: number, w: number) => V3
/** "Mâs", cap height 1, traced from logo: a heavy round grotesque. The hat has its own colour on the video wall. */
function mas(p: Part, hat: Part, place: Place, depth: number) {
  const st = (paths: Pt[][], width: number, q = p, lines: number[] = [], figure = false) => strokes(q, paths, { lines, figure, width, depth, place: (u, v, w) => place(u, v, w) })
  st(new Pen().moveTo([0.11, 0]).lineTo([0.11, 1]).paths, 0.22)
  st(new Pen().moveTo([0.95, 0]).lineTo([0.95, 1]).paths, 0.22)
  st(new Pen().moveTo([0.24, 0.98]).lineTo([0.53, 0.27]).lineTo([0.82, 0.98]).paths, 0.24, p, [0.2])
  st(new Pen().circle([1.47, 0.32], 0.23, 0.23, 10).paths, 0.19)
  st(new Pen().moveTo([1.75, 0]).lineTo([1.75, 0.65]).paths, 0.17)
  st(new Pen().moveTo([1.26, 0.77]).lineTo([1.48, 0.96]).lineTo([1.7, 0.77]).paths, 0.13, hat, [], true)
  st(new Pen().moveTo([2.32, 0.5]).quadTo([2.24, 0.62], [2.1, 0.58], 2).quadTo([1.9, 0.5], [2.02, 0.38], 2).lineTo([2.24, 0.28]).quadTo([2.38, 0.14], [2.18, 0.07], 2).quadTo([2.02, 0.04], [1.93, 0.17], 2).paths, 0.15)
}
/** The swelling arc over the name. */
function arc(p: Part, place: Place, half: number, h: number, depth: number) {
  const top: Pt[] = [], low: Pt[] = []
  for (let i = 0; i <= 8; i++) {
    const x = (i / 4 - 1), y = 1 - x * x
    top.push([x * half, h * y])
    if (i && i < 8) low.push([x * half, h * y * 0.68])
  }
  plate(p, [...top, ...low.reverse()], -0.05, depth, place)
}
/** "MONUMENTAL", cap height 1: a condensed square-shouldered sans, letters 0.52 wide. */
function monumental(p: Part, place: Place, depth: number) {
  const L: Record<string, Pt[][]> = {
    M: [[[0, 0], [0, 1], [0.27, 0.35], [0.54, 1], [0.54, 0]]],
    O: [[[0.1, 0], [0.36, 0], [0.46, 0.12], [0.46, 0.88], [0.36, 1], [0.1, 1], [0, 0.88], [0, 0.12], [0.1, 0]]],
    N: [[[0, 0], [0, 1], [0.44, 0], [0.44, 1]]],
    U: [[[0, 1], [0, 0.12], [0.1, 0], [0.34, 0], [0.44, 0.12], [0.44, 1]]],
    E: [[[0.38, 0], [0, 0], [0, 1], [0.38, 1]], [[0, 0.52], [0.32, 0.52]]],
    T: [[[0.22, 0], [0.22, 1]], [[0, 0.97], [0.44, 0.97]]],
    A: [[[0, 0], [0.24, 1], [0.48, 0]], [[0.1, 0.27], [0.38, 0.27]]],
    L: [[[0, 1], [0, 0], [0.36, 0]]],
  }
  let u = 0.08
  for (const c of 'MONUMENTAL') { strokes(p, L[c].map((l) => l.map(([x, y]): Pt => [x + u, 0.08 + y * 0.84])), { width: 0.16, depth, place }); u += c === 'M' ? 0.79 : 0.67 }
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (process.env.DEBUG) console.log(file, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Estadio Mâs Monumental', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 10.5, elevation: 0, height: 47,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('buenos-aires-monumental.glb', build({ n: 64, detail: false }), 6500, 250_000)
  await write('buenos-aires-monumental.detail.glb', buildDetail(), 40_000, 1_500_000)
}
