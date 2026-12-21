/**
 * Reichstagsgebäude, Platz der Republik, Berlin (Paul Wallot, 1884-1894;
 * rebuilt by Foster + Partners 1995-1999 with the glass dome): original
 * procedural geometry, CC0-1.0.
 * bun generators/berlin-reichstag.ts → models/berlin-reichstag.glb (low, 6500
 * budget, 250 KB) and models/berlin-reichstag.detail.glb (detail, detailZoom 17).
 *
 * Levels of detail. The detail model draws the engaged Corinthian columns
 * round with their bases and capitals, the window sills, hoods and
 * surrounds, the rustication joints and segmental base windows, the urn
 * finials over every column, the statues with their staffs and shields,
 * the tower columns and mask posts, the courtyard windows per storey and
 * band, the glazing bars and the dome's 24 ribs and 11 rings. The low model
 * keeps every mass, tower, window opening (base windows as plain panels),
 * statue, the portico and the dome, and draws the columns as pale pilaster
 * strips, the dome with 12 ribs and 3 rings, to stay under 250 KB.
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the OSM outline is
 * square to true north). Origin = the middle of the OSM outline
 * relation/2201742 (x -52.0..51.9, y -74.9..62.0 about its search centre),
 * which is also, within half a metre, the centre of the dome
 * (way/120824761); the plan overlay still matches OSM, so the placement is
 * unchanged. The real site is flat (Berlin LoD2: 33.61-33.69 m NHN), but
 * the map's terrain (Mapterhorn) dips 1.4-1.8 m in front of the west stair
 * and the model's y = 0 sits in that dip. So the whole building is authored
 * from the real ground and raised by LIFT = 2.0 m (terrain.ts grid: the
 * walls stand in 1.4-2.0 m of drawn ground, filled or unfilled); walls and
 * plinths run on down to y = 0, and the stair is built from the dip. Every
 * height below is above the real ground, before the lift.
 *
 * What makes it the Reichstag, and how each is drawn
 * - Foster's glass dome on the roof, centred on the building: a translucent
 *   glass shell (40 m across, to 47.5 m) with its steel ribs and rings, and
 *   inside it the mirrored cone rising from the plenary chamber and the two
 *   spiral ramps. The cone and ramps are a `window` material, so the dome
 *   glows from inside at night while the glass itself stays dark.
 * - The four square corner towers, rising a stage and a half over the roof
 *   (a plain lower stage, the upper stage with three arched windows a face,
 *   a heavy cornice and parapet to 41.4 m).
 * - The west portico: six Corinthian columns on the podium over the broad
 *   stair, the entablature with "DEM DEUTSCHEN VOLKE" (a pale inscription
 *   band; no letters at map size), the pediment to 35 m and the two
 *   pinnacled turrets on the risalit corners behind it, the glazed entrance
 *   between the columns.
 * - The Neo-Renaissance sandstone walls: a rusticated base storey, then the
 *   colossal order of engaged Corinthian columns framing two window rows
 *   (round-headed below, pedimented rectangles above), the entablature,
 *   cornice and balustrade with its finials; the corner pavilions' big
 *   arched windows; the east front's three-arched entrance with its raised
 *   attic; the low pediments over the north and south centres.
 *
 * Sources
 * - OSM relation/2201742 (Reichstagsgebäude, building=government, height 48,
 *   two inner courtyards) and relation/8990774 (its building:part, height
 *   25); the corner towers way/120824755, 756, 765, 767 (25-41 m, 14.4 m
 *   square) with their caps way/120824753, 757, 764, 768 (41-42 m); the
 *   dome way/120824761 (25-48 m, 37.5 m across). (c) OpenStreetMap
 *   contributors, ODbL.
 * - Berlin LoD2 3D building model (Geoportal Berlin / gdi.berlin.de, tile
 *   LoD2_389_5819, Datenlizenz Deutschland Zero 2.0): ground 33.61-33.69 m
 *   NHN, main roof 61.74 m NHN (28.1 m above the ground: the balustrade
 *   line), the portico pediment from 28.5 to 35.0 m. LoD2 leaves out the
 *   towers and the dome.
 * - Wikipedia (de) "Reichstagsgebäude": 137 x 104 m; the inscription "Dem
 *   deutschen Volke" on the west portico's architrave, 60 cm letters
 *   (1916); roof terrace at 24 m; Wikipedia (en) "Reichstag dome": 40 m
 *   across, 23.5 m high, the mirrored cone and two spiral ramps.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Berlin Reichstag BW 2.jpg", Berthold Werner, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Berlin_Reichstag_BW_2.jpg
 *     (west front, level, from far: every height on the west front, scaled
 *     at 7.0 px/m from the 137 m width);
 *   "Reichstagsgebäude von Westen.jpg", Jörg Braukmann, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Reichstagsgeb%C3%A4ude_von_Westen.jpg
 *   "Bundestag Berlin Deutschland Reichstagsgebäude - 04.jpg", Norbert Nagel, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Bundestag_Berlin_Deutschland_Reichstagsgeb%C3%A4ude_-_04.jpg
 *     (west front: bay counts, the pavilion fronts);
 *   "Berlin, Reichstagsgebäude -- 2019 -- 6314.jpg", Dietmar Rabich, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Berlin,_Reichstagsgeb%C3%A4ude_--_2019_--_6314.jpg
 *     (the portico straight on: six columns, the glazed entrance, the
 *     turrets, the stair);
 *   "Reichstag Ostseite-2.jpg", Arnoldius, CC BY-SA 2.0 de,
 *     https://commons.wikimedia.org/wiki/File:Reichstag_Ostseite-2.jpg
 *     (east front: the three arches, the raised attic);
 *   "Berlin Reichstag vom Kollhoff-Tower (S01 0846).jpg", Michael.F.H.Barth, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Berlin_Reichstag_vom_Kollhoff-Tower_(S01_0846).jpg
 *     (from above, south: the dome's profile, the roof, the south centre);
 *   "Reichstag tower - Berlin.jpg", MrPanyGoff, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Reichstag_tower_-_Berlin.jpg
 *     (a corner tower's stages);
 *   "Reichstag 2015 01.jpg", Perituss, CC0,
 *     https://commons.wikimedia.org/wiki/File:Reichstag_2015_01.jpg
 *   "Regierungsviertel, Berlin-Mitte, 170325, ako.jpg", Ansgar Koreng, CC BY-SA 3.0 de,
 *     https://commons.wikimedia.org/wiki/File:Regierungsviertel,_Berlin-Mitte,_170325,_ako.jpg
 *     (night, from the north-east: floodlit stone, lit windows, the dome
 *     glowing);
 *   "BundeskanzleramtLuftbild.jpg", Benjamin Janecke, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:BundeskanzleramtLuftbild.jpg
 *     (aerial from the south-east: the roof, the courtyards as deep wells,
 *     the pale terrace, the glass roofs, the round caps on the towers);
 *   "German Reichstag and Brandenburger Tor from air at night.jpg",
 *     Christopher Kyba and Thomas Ruhtz, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:German_Reichstag_and_Brandenburger_Tor_from_air_at_night.jpg
 *     (near-vertical night aerial: the plan, the lit courtyards, the ridged
 *     glass roof west of the dome, the glowing dome ring);
 *   "Berlin, Reichstagsgebäude -- 2019 -- 6310.jpg", Dietmar Rabich, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Berlin,_Reichstagsgeb%C3%A4ude_--_2019_--_6310.jpg
 *     (the pediment, the inscription, the turret finial);
 *   "Berlin, Reichstagsgebäude, Eckturm mit Fahne 2014-07.jpg", HerrAdams, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Berlin,_Reichstagsgeb%C3%A4ude,_Eckturm_mit_Fahne_2014-07.jpg
 *     (a tower: columns between the arched windows, the statues);
 *   "190930 Turm des Reichstagsgebäudes.jpg", Ole Neitzel, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:190930_Turm_des_Reichstagsgeb%C3%A4udes.jpg
 *     (a tower top: the parapet and its mask posts);
 *   "Exterior of Reichstag dome (1).jpg", Avi1111 dr. avishai teicher, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Exterior_of_Reichstag_dome_(1).jpg
 *     (the dome's glazing bands, the glass screens on the terrace, the
 *     urn finials, a turret's crowned top);
 *   "North-east of the Reichstag building at night 01.jpg" and
 *   "Reichstag building from west at night 01.jpg", Leonhard Lenz, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:North-east_of_the_Reichstag_building_at_night_01.jpg
 *     https://commons.wikimedia.org/wiki/File:Reichstag_building_from_west_at_night_01.jpg
 *     (night: the stone floodlit to the tower tops; the north front's three
 *     window rows and arched door; a tower's statues).
 * - Look-only: none.
 *
 * Measured / published / estimated
 * - OSM: the plan (main walls x +-43.1, y +-64.45; corner pavilions 18 m
 *   square about (+-35.65, +-56.75) with 12.3 m projecting bays; the west
 *   risalit and portico; the east projection; the courtyards), the tower
 *   top 41, the dome footprint.
 * - LoD2: balustrade line 28.1, pediment 28.5-35.0.
 * - Published: dome 40 m across, 23.5 m high (top 47.5 on a 24 m roof).
 * - Estimated from Arnoldius' east front (scaled from the 5.6 m base): the
 *   three window rows of the east, north and south fronts at 6.7-10.6,
 *   12.1-15.4 and 17.1-20.8, 2.3 m wide, the top row hooded; the base
 *   windows 0.8-3.0 with a segmental head.
 * - Estimated from BW 2 (scaled): base storey 5.6, columns to 21.6,
 *   capitals to 23.1, cornice 26.0, balustrade to 27.7; tower stages 26-31.8
 *   and 31.8-39.6, cornice to 40.5, parapet 41.4; portico columns 4.7-22.8;
 *   the turrets to 43; the east attic to 33.5 (from Ostseite-2); the
 *   windows (arched 5.9-14.6 and 2.9 m wide, upper 16.4-20.3); the dome
 *   from the roof at 26.5 to 47.7, upright at the foot (Kollhoff view).
 * - Estimated from the aerials: the terrace round the dome (47 m square
 *   out to the courtyards), the glazed lean-to roofs behind each wing's
 *   attic (7 m deep, rising 1.45 m), the ridged glass roof of the west hall
 *   (x -41.5..-24.1, y +-15), the tower caps (r 4.6, to 42.15, OSM 41-42).
 * - Statues: four per tower, one on the cornice over each column pair of
 *   the projecting bays (Werner, HerrAdams, Lenz), drawn as posed robed
 *   figures about 4 m tall on 1 m plinths, alternately with a staff and a
 *   shield; the real figures differ one from another.
 * - Invented: the courtyard elevations (generic windows; no photo), the
 *   ramps' pitch, the cone's size, the low pediments' pitch on the north
 *   and south centres, the stair's landing (Rabich 6314 shows two flights).
 *
 * Doubts
 * - The north and south fronts are drawn alike (south from the Kollhoff
 *   view, north from Lenz's night view: both three rows of rectangles).
 * - The tower caps OSM tags as low domes (41-42 m) are drawn as low glazed
 *   domes inside the parapet, as the Janecke aerial shows a pale round cap.
 * - The stair in front of the portico runs west past the OSM outline, as it
 *   does on the ground, and climbs from the terrain's dip (first tread 0.8
 *   above y = 0), so it rises 6.7 m to the podium where the real one rises
 *   4.7 m.
 * - The glass lean-tos read dark slate in the photos; as translucent glass
 *   over the pale roof they read light blue (no seventh material).
 * - Left out: the flags on the four towers (black, red and gold would need
 *   three more materials), the inscription's letters (60 cm, under a pixel
 *   at zoom 17), the pediment's figures (one low relief mass), the glass
 *   screens round the terrace, the restaurant's glazing on the roof.
 * - The column heights and the window sizes are read from two level photos
 *   taken from far off; a metre either way is possible.
 * - The relief bays of the portico are drawn in the roof grey, as the
 *   photos read them in shadow.
 */
import { Part, type V3 } from './mesh'
import { lathe, smooth, TAU } from './nyc-columbus-monument'
import { writeModel, box, cbox, panel, archPanel, proud, pediment, faceAt, type Face } from './london-buckingham-palace'
import { massing, facade, type XY } from './nyc-570-lexington'

export const BEARING = 0

let stone = new Part(), trim = new Part(), win = new Part(), roof = new Part(), glass = new Part(), glow = new Part()
/** Geometry that stands on the real ground and is not lifted (the west stair). */
let gStone = new Part()
/** Detail model (true) or the low model (false). */
let D = true

/**
 * The street datum. The map's terrain (Mapterhorn) dips by about 1.8 m in
 * front of the west stair, and the model's y = 0 is that dip, so every wall
 * stands in 1.4-2.0 m of drawn ground (1.8-2.0 m with the terrain unfilled).
 * Everything is authored from the real ground (z = 0 below) and raised by
 * LIFT at the end; walls and plinths run on down to y = 0. The stair is
 * built from the dip itself.
 */
const LIFT = 2.0
const ZB = 5.6 // top of the rusticated base
const ZK = 21.6, ZC = 23.1, ZR = 26.0, ZBal = 27.7 // capitals, entablature, roof line, balustrade

// ===== Small face kit =======================================================
/** Faces, counter-clockwise ring order (outward on the right of a→b). */
const west = (x: number, y0: number, y1: number): Face => ({ a: [x, y1], b: [x, y0] })
const east = (x: number, y0: number, y1: number): Face => ({ a: [x, y0], b: [x, y1] })
const north = (y: number, x0: number, x1: number): Face => ({ a: [x1, y], b: [x0, y] })
const south = (y: number, x0: number, x1: number): Face => ({ a: [x0, y], b: [x1, y] })
const flen = (f: Face) => Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
const outward = (f: Face): [number, number] => { const L = flen(f); return [(f.b[1] - f.a[1]) / L, -(f.b[0] - f.a[0]) / L] }

/** An engaged half-column on a face at s, smooth-shaded, z0..z1. */
function halfColumn(p: Part, f: Face, s: number, z0: number, z1: number, r: number, n = 4) {
  const L = flen(f), ux = (f.b[0] - f.a[0]) / L, uy = (f.b[1] - f.a[1]) / L
  const out: V3 = [uy, -ux, 0]
  for (let i = 0; i < n; i++) {
    const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n
    const P = (t: number, z: number) => faceAt(f, s - r * Math.cos(t), z, r * Math.sin(t))
    const N = (t: number): V3 => [-Math.cos(t) * ux + Math.sin(t) * out[0], -Math.cos(t) * uy + Math.sin(t) * out[1], 0]
    const a = P(t0, z0), b = P(t1, z0), c = P(t1, z1), d = P(t0, z1)
    p.tri(a, b, c, undefined, undefined, undefined, [N(t0), N(t1), N(t1)])
    p.tri(a, c, d, undefined, undefined, undefined, [N(t0), N(t1), N(t0)])
  }
}
/** An engaged column with its capital (detail), or a pale pilaster strip (low). */
function col(f: Face, s: number, z0: number, r: number, zc = ZC) {
  if (!D) return panel(trim, f, s - r * 0.9, s + r * 0.9, z0, zc, r * 0.5)
  proud(stone, f, s - r - 0.2, s + r + 0.2, z0, z0 + 0.7, 0, r + 0.2, { top: true }) // base
  halfColumn(stone, f, s, z0 + 0.7, ZK, r)
  proud(trim, f, s - r - 0.25, s + r + 0.25, ZK, zc, 0, r + 0.25, { top: false })
}
/** The kit's pediment, closed at the back (the gable end over the roof). */
function ped(f: Face, s0: number, s1: number, z0: number, h: number, d0: number, d1: number) {
  pediment(stone, roof, f, s0, s1, z0, h, d0, d1)
  stone.tri(faceAt(f, s1, z0, d0), faceAt(f, s0, z0, d0), faceAt(f, (s0 + s1) / 2, z0 + h, d0))
}
/** A small triangular hood on a face (window pediment). */
function hood(p: Part, f: Face, s: number, w: number, z: number, h: number, d: number) {
  const A = faceAt(f, s - w / 2, z, d), B = faceAt(f, s + w / 2, z, d), C = faceAt(f, s, z + h, d)
  p.tri(A, B, C)
  p.quad(faceAt(f, s - w / 2, z - 0.3, d), faceAt(f, s + w / 2, z - 0.3, d), B, A)
}
/** A window with a segmental head: chord at zs, the arc rising `rise` over it. */
function segPanel(p: Part, f: Face, sc: number, w: number, z0: number, zs: number, rise: number, d = 0.06, n = 4) {
  panel(p, f, sc - w / 2, sc + w / 2, z0, zs, d)
  const h = w / 2, r = (h * h + rise * rise) / (2 * rise), zc = zs + rise - r, a = Math.asin(h / r)
  const c = faceAt(f, sc, zs, d)
  for (let i = 0; i < n; i++) {
    const t0 = -a + (2 * a * i) / n, t1 = -a + (2 * a * (i + 1)) / n
    p.tri(c, faceAt(f, sc + r * Math.sin(t0), zc + r * Math.cos(t0), d), faceAt(f, sc + r * Math.sin(t1), zc + r * Math.cos(t1), d))
  }
}
/** The rusticated base storey: its top band, its joints, a small segmental window per bay. */
function base(f: Face, s0: number, s1: number, bays: number[] = [], wide: [number, number][] = []) {
  proud(stone, f, s0, s1, 0, ZB - 0.3, 0, 0.3, { top: !D })
  if (!D) { for (const s of bays) panel(win, f, s - 0.9, s + 0.9, 0.8, 3.2, 0.34); return }
  proud(trim, f, s0 - 0.1, s1 + 0.1, ZB - 0.3, ZB + 0.1, 0, 0.5)
  // Rustication: the deep horizontal joints, drawn as three shallow bands.
  // They stop at the window openings.
  for (const z of [1.2, 2.6, 4.0]) {
    const cuts = [...(z + 0.5 > 0.6 && z < 3.5 ? bays.map((s) => [s - 1.05, s + 1.05]) : []), ...wide].sort((a, b) => a[0] - b[0])
    let a = s0
    for (const [c0, c1] of [...cuts, [s1, s1]]) {
      if (Math.min(c0, s1) - a > 0.2) proud(stone, f, a, Math.min(c0, s1), z, z + 0.5, 0.3, 0.38)
      a = Math.max(a, c1)
    }
  }
  for (const s of bays) {
    segPanel(win, f, s, 1.8, 0.8, 3.0, 0.45, 0.34)
    proud(trim, f, s - 1.15, s + 1.15, 0.6, 0.8, 0.3, 0.45) // sill
  }
}
/** Urn finial on a pedestal (the roof-line ornaments, detail model). */
function urn(cx: number, cy: number, z: number, s = 1) {
  box(stone, cx - 0.45 * s, cy - 0.45 * s, cx + 0.45 * s, cy + 0.45 * s, z - 0.2, z + 0.6 * s)
  lathe(trim, [[0.3 * s, z + 0.6 * s], [0.5 * s, z + 1.0 * s], [0.42 * s, z + 1.35 * s], [0.14 * s, z + 1.55 * s], [0.28 * s, z + 1.75 * s], [0.02 * s, z + 2.25 * s]], 6, cx, cy, false)
}
/** Entablature, cornice and (optionally) the attic band along a run. */
function crown(f: Face, s0: number, s1: number, bal = true, z0 = ZC, z1 = ZR) {
  if (D) proud(trim, f, s0, s1, z0, z1 - 1.1, 0, 0.55, { top: false, bottom: true })
  proud(trim, f, s0 - 0.2, s1 + 0.2, z1 - 1.1, z1, 0, 1.15, { bottom: D })
  if (bal) {
    proud(trim, f, s0, s1, z1, ZBal, -0.4, 0.15, { ends: D })
    // Its back, seen from the roof.
    trim.quad(faceAt(f, s1, z1, -0.4), faceAt(f, s0, z1, -0.4), faceAt(f, s0, ZBal, -0.4), faceAt(f, s1, ZBal, -0.4))
  }
}
/**
 * A run of the colossal order: n bays between n + 1 engaged columns.
 * West front: a round-headed window over the base and a rectangle with a
 * pediment hood above (Werner, Rabich). East, north and south fronts: three
 * rectangular windows a bay, the top one hooded (Arnoldius' east front, the
 * Kollhoff view of the south front, Lenz's night view of the north front).
 */
function order(f: Face, s0: number, s1: number, n: number, o: { bal?: boolean; finials?: boolean; west?: boolean } = {}) {
  const pitch = (s1 - s0) / n
  const mids = Array.from({ length: n }, (_, i) => s0 + pitch * (i + 0.5))
  base(f, s0, s1, mids)
  const ou = outward(f)
  for (let i = 0; i <= n; i++) {
    const s = s0 + pitch * i
    col(f, s, ZB + 0.1, 0.75)
    if (D && o.finials !== false && o.bal !== false) {
      const c = faceAt(f, s, ZBal, -0.1)
      urn(c[0] - ou[0] * 0.25, c[1] - ou[1] * 0.25, ZBal)
    }
  }
  for (const s of mids) windows(f, s, o.west === true)
  crown(f, s0, s1, o.bal !== false)
}
/** One bay's windows over the base (see order). */
function windows(f: Face, s: number, westFront: boolean) {
  if (westFront) {
    if (D) archPanel(trim, f, s, 3.5, 5.7, 13.15, 0.04, 6)
    archPanel(win, f, s, 2.9, 5.9, 13.15, 0.08, D ? 6 : 4)
    if (D) panel(trim, f, s - 1.5, s + 1.5, 15.9, 16.4, 0.05) // sill
    panel(win, f, s - 1.1, s + 1.1, 16.4, 20.3, 0.06)
    if (D) hood(trim, f, s, 2.9, 20.55, 0.9, 0.12)
    return
  }
  for (const [z0, z1] of [[6.7, 10.6], [12.1, 15.4], [17.1, 20.8]]) {
    if (D) panel(trim, f, s - 1.45, s + 1.45, z0 - 0.3, z1 + 0.3, 0.04) // surround
    panel(win, f, s - 1.15, s + 1.15, z0, z1, 0.08)
  }
  if (D) hood(trim, f, s, 2.9, 21.2, 0.85, 0.12)
}

/**
 * A statue on the cornice over a column pair, as a posed mass: a robed
 * standing figure with a head, and in the detail model an arm with a staff
 * or a shield, turned out along (ox, oy).
 */
function statue(x: number, y: number, z: number, ox: number, oy: number, k: number) {
  const p = roof
  if (!D) {
    // Low model: one smooth figure on its plinth.
    smooth(p, (q) => lathe(q, [[0.75, z], [0.55, z + 1.2], [0.45, z + 2.9], [0.25, z + 3.6], [0.02, z + 4.1]], 4, x, y, false), 70)
    return
  }
  box(stone, x - 0.8, y - 0.8, x + 0.8, y + 0.8, z, z + 1.0)
  const n = 6
  smooth(p, (q) => lathe(q, [[0.62, z + 1.0], [0.66, z + 1.9], [0.5, z + 2.9], [0.36, z + 3.25]], n, x, y, false), 50)
  lathe(p, [[0.36, z + 3.25], [0.3, z + 3.45], [0.02, z + 3.55]], n, x, y, false) // shoulders
  lathe(p, [[0.2, z + 3.5], [0.27, z + 3.75], [0.02, z + 4.1]], 4, x, y, false) // head
  if (!D) return
  // Sideways (along the face) and outward unit vectors.
  const sx = -oy, sy = ox
  const side = k % 2 ? 1 : -1
  if (k % 2) {
    // A raised arm holding a staff.
    const ax = x + sx * side * 0.6, ay = y + sy * side * 0.6
    box(p, ax - 0.12, ay - 0.12, ax + 0.12, ay + 0.12, z + 1.1, z + 4.6)
    box(p, ax - 0.2 + ox * 0.1, ay - 0.2 + oy * 0.1, ax + 0.2 + ox * 0.1, ay + 0.2 + oy * 0.1, z + 2.9, z + 3.3)
  } else {
    // A shield held at the side, and a figure at its knee (the groups are pairs).
    const ax = x + sx * side * 0.7 + ox * 0.2, ay = y + sy * side * 0.7 + oy * 0.2
    lathe(p, [[0.55, z + 1.6], [0.6, z + 2.2], [0.02, z + 2.3]], 6, ax, ay, true)
    const cx = x - sx * side * 0.55 + ox * 0.35, cy = y - sy * side * 0.55 + oy * 0.35
    lathe(p, [[0.35, z + 1.0], [0.3, z + 1.9], [0.22, z + 2.0], [0.02, z + 2.35]], 5, cx, cy, false)
  }
}

/** A straight stair down a face's foot: treads and risers, solid to z = 0. */
function stair(p: Part, x0: number, x1: number, y0: number, y1: number, tops: number[], runs: number[]) {
  // Runs west → east (x0 the foot), rising to the east.
  let x = x0, zPrev = 0
  for (let i = 0; i < tops.length; i++) {
    const z = tops[i], xe = x + runs[i]
    p.quad([x, y1, zPrev], [x, y0, zPrev], [x, y0, z], [x, y1, z]) // riser, facing west
    p.quad([x, y0, z], [xe, y0, z], [xe, y1, z], [x, y1, z]) // tread
    p.quad([x, y0, 0], [xe, y0, 0], [xe, y0, z], [x, y0, z]) // south side
    p.quad([xe, y1, 0], [x, y1, 0], [x, y1, z], [xe, y1, z]) // north side
    x = xe; zPrev = z
  }
  if (Math.abs(x - x1) > 1e-6) throw new Error('stair runs do not add up')
}

function build(detail: boolean) {
D = detail
stone = new Part(); trim = new Part(); win = new Part(); roof = new Part(); glass = new Part(); glow = new Part(); gStone = new Part()
// ===== The plan =============================================================
const XW = 43.1, YN = 64.45
const PX = 35.65, PY = 56.75, PH = 9.0, PJ = 6.15, PO = 2.4 // pavilion centre, core half, projection half, projection depth
const CX = 14.1, CY0 = 25.8, CY1 = 41.25 // courtyards

// The courtyards are open light wells to the ground (OSM's inner rings; the
// night aerial shows their lit walls, the Janecke aerial the deep wells).
const boxes: [number, number, number, number, number][] = [
  [-XW, -YN, -CX, YN, ZR], [CX, -YN, XW, YN, ZR],
  [-CX, -YN, CX, -CY1, ZR], [-CX, -CY0, CX, CY0, ZR], [-CX, CY1, CX, YN, ZR],
  [-45.1, -19.35, -XW, 19.35, ZR], // west risalit
  [XW, -14.45, 51.95, 14.45, ZR], // east projection
  [-9.5, YN, 9.5, YN + 1.3, ZR], [-9.5, -YN - 1.3, 9.5, -YN, ZR], // north and south centres
]
for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
  const cx = sx * PX, cy = sy * PY
  boxes.push([cx - PH, cy - PH, cx + PH, cy + PH, ZR])
  // The projecting bays on the two outer faces.
  const ox = sx > 0 ? [cx + PH, cx + PH + PO] : [cx - PH - PO, cx - PH]
  boxes.push([ox[0], cy - PJ, ox[1], cy + PJ, ZR])
  const oy = sy > 0 ? [cy + PH, cy + PH + PO] : [cy - PH - PO, cy - PH]
  boxes.push([cx - PJ, oy[0], cx + PJ, oy[1], ZR])
  // The tower: a plain lower stage and the arcaded upper stage.
  boxes.push([cx - 7.8, cy - 7.8, cx + 7.8, cy + 7.8, 31.8])
  boxes.push([cx - 7.2, cy - 7.2, cx + 7.2, cy + 7.2, 39.6])
}
massing({ wall: stone, win: null, roof, coping: trim, boxes, facade: null, bevel: 0.3 })

// ===== Courtyard elevations =================================================
{
  const fc = D
    ? { bay: 3.6, ratio: 0.45, floor: 4.2, group: 1, spandrel: 1.6, sill: 5.6, head: 3.0, minLength: 4 }
    : { bay: 4.8, ratio: 0.5, floor: 4.2, group: 2, spandrel: 2.4, sill: 6.0, head: 3.4, minLength: 4 }
  for (const sy of [-1, 1]) {
    const y0 = sy > 0 ? CY0 : -CY1, y1 = sy > 0 ? CY1 : -CY0
    // Walls facing into the court: counter-clockwise round the court seen from inside.
    const ring: XY[] = [[-CX, y0], [-CX, y1], [CX, y1], [CX, y0]]
    for (let i = 0; i < 4; i++) facade(new Part(), win, ring[i], ring[(i + 1) % 4], 0, ZR, fc)
    // The court's floor, at the dip's level (the map's ground covers it).
    roof.quad([-CX, y0, 0], [CX, y0, 0], [CX, y1, 0], [-CX, y1, 0])
    if (D) for (let i = 0; i < 4; i++) {
      const a = ring[i], b = ring[(i + 1) % 4]
      // The base band and the cornice round the court.
      proud(trim, { a, b }, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), 4.6, 5.0, 0, 0.3)
      proud(trim, { a, b }, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), ZR - 1.0, ZR - 0.4, 0, 0.5, { bottom: true })
    }
  }
}

// ===== Main fronts ==========================================================
// West: five bays each side between the pavilions and the risalit.
order(west(-XW, 19.35, PY - PH), 0, PY - PH - 19.35, 5, { west: true })
order(west(-XW, -(PY - PH), -19.35), 0, PY - PH - 19.35, 5, { west: true })
// East: six bays each side of the projection.
order(east(XW, 14.45, PY - PH), 0, PY - PH - 14.45, 6)
order(east(XW, -(PY - PH), -14.45), 0, PY - PH - 14.45, 6)
// North and south: three bays each side of the centre.
for (const [f0, f1] of [
  [north(YN, 9.5, PX - PH), north(YN, -(PX - PH), -9.5)],
  [south(-YN, 9.5, PX - PH), south(-YN, -(PX - PH), -9.5)],
]) {
  order(f0, 0, PX - PH - 9.5, 3)
  order(f1, 0, PX - PH - 9.5, 3)
}
// North and south centres: three bays, the middle one the arched entrance
// under a triple window, a low pediment over the cornice (Kollhoff view).
for (const f of [north(YN + 1.3, -9.5, 9.5), south(-YN - 1.3, -9.5, 9.5)]) {
  const L = 19
  base(f, 0, L, [2.5, L - 2.5], [[L / 2 - 2.4, L / 2 + 2.4]])
  for (const s of [0, L / 3, (2 * L) / 3, L]) {
    col(f, s === 0 ? 0.8 : s === L ? L - 0.8 : s, ZB + 0.1, 0.8)
  }
  archPanel(trim, f, L / 2, 4.4, 0.02, 6.0, 0.35, 8)
  archPanel(win, f, L / 2, 3.6, 0.02, 6.0, 0.4, 8)
  for (const k of [-1, 0, 1]) panel(win, f, L / 2 + k * 1.55 - 0.65, L / 2 + k * 1.55 + 0.65, 12.6, 20.0, 0.08)
  if (D) panel(trim, f, L / 2 - 2.6, L / 2 + 2.6, 12.3, 20.3, 0.04)
  for (const s of [L / 6, (5 * L) / 6]) windows(f, s, false)
  crown(f, 0, L, false)
  ped(f, 0.5, L - 0.5, ZR, 4.0, -4.0, 0.4)
}

// ===== Corner pavilions and towers ==========================================
let statueK = 0
for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
  const cx = sx * PX, cy = sy * PY
  const xo = cx + sx * (PH + PO), yo = cy + sy * (PH + PO)
  // The two projecting bays: paired engaged columns, the aedicule window
  // over the base and the big arched window above; a statue on the cornice
  // over each column pair (Werner, HerrAdams, Lenz: four figures a tower).
  const fx = sx > 0 ? east(xo, cy - PJ, cy + PJ) : west(xo, cy - PJ, cy + PJ)
  const fy = sy > 0 ? north(yo, cx - PJ, cx + PJ) : south(yo, cx - PJ, cx + PJ)
  for (const f of [fx, fy]) {
    const L = 2 * PJ, m = L / 2
    base(f, 0, L, [m])
    for (const s of [0.9, 2.6, L - 2.6, L - 0.9]) col(f, s, ZB + 0.1, 0.75)
    if (D) archPanel(trim, f, m, 4.2, 14.0, 18.6, 0.04, 8)
    archPanel(win, f, m, 3.6, 14.3, 18.6, 0.08, D ? 8 : 6)
    if (D) panel(trim, f, m - 1.8, m + 1.8, ZB + 0.6, 12.0, 0.08)
    panel(win, f, m - 1.2, m + 1.2, ZB + 1.0, 11.0, 0.12)
    if (D) hood(trim, f, m, 4.0, 12.3, 1.2, 0.12)
    crown(f, 0, L, false)
    const ou = outward(f)
    for (const s of [1.75, L - 1.75]) {
      const c = faceAt(f, s, ZR, -0.6)
      statue(c[0], c[1], ZR, ou[0], ou[1], statueK++)
    }
  }
  // The plain core faces either side of each projection: base band and crown.
  {
    const x0 = cx - PH, x1 = cx + PH, y0 = cy - PH, y1 = cy + PH
    const xf = sx > 0 ? x1 : x0, yf = sy > 0 ? y1 : y0
    const fX = sx > 0 ? east(xf, y0, y1) : west(xf, y0, y1)
    const fY = sy > 0 ? north(yf, x0, x1) : south(yf, x0, x1)
    const L = 2 * PH, a = PH - PJ
    for (const [f, s0, s1] of [[fX, 0, a], [fX, L - a, L], [fY, 0, a], [fY, L - a, L]] as [Face, number, number][]) base(f, s0, s1)
  }
  // Tower: the lower stage's cornice band, the upper stage with three arched
  // windows a face between columns, the heavy cornice, the parapet with its
  // mask posts, and the low glazed cap in the middle of the roof (OSM's
  // dome parts, 41-42 m; the round skylight in the Janecke aerial).
  cbox(trim, cx - 8.1, cy - 8.1, cx + 8.1, cy + 8.1, 31.3, 31.8, D ? 0.2 : 0)
  const up = [
    east(cx + 7.2, cy - 7.2, cy + 7.2), north(cy + 7.2, cx - 7.2, cx + 7.2),
    west(cx - 7.2, cy - 7.2, cy + 7.2), south(cy - 7.2, cx - 7.2, cx + 7.2),
  ]
  for (const f of up) {
    for (const s of [3.6, 7.2, 10.8]) {
      if (D) archPanel(trim, f, s, 2.5, 33.1, 37.0, 0.04, 6)
      archPanel(win, f, s, 2.0, 33.4, 37.0, 0.085, D ? 6 : 4)
    }
    if (D) {
      for (const s of [5.4, 9.0]) { halfColumn(stone, f, s, 32.0, 38.4, 0.4); proud(trim, f, s - 0.6, s + 0.6, 38.4, 39.0, 0, 0.6, { top: false }) }
      for (const s of [0.7, 13.7]) proud(stone, f, s - 0.6, s + 0.6, 32.0, 39.0, 0, 0.25)
      proud(trim, f, 0.3, 14.1, 32.4, 32.9, 0, 0.12) // sill course
    }
  }
  cbox(trim, cx - 7.7, cy - 7.7, cx + 7.7, cy + 7.7, 39.0, 40.5, D ? 0.3 : 0)
  if (D) {
    // The parapet as a ring wall round a roof at 40.7, mask posts on it.
    const o = 7.3, i = 6.8
    for (const [x0, y0, x1, y1] of [[-o, -o, o, -i], [-o, i, o, o], [-o, -i, -i, i], [i, -i, o, i]]) box(stone, cx + x0, cy + y0, cx + x1, cy + y1, 40.5, 41.4)
    roof.quad([cx - i, cy - i, 40.7], [cx + i, cy - i, 40.7], [cx + i, cy + i, 40.7], [cx - i, cy + i, 40.7])
    for (const t of [-4.5, -1.5, 1.5, 4.5]) for (const [px, py] of [[t, -7.05], [t, 7.05], [-7.05, t], [7.05, t]]) {
      box(stone, cx + px - 0.3, cy + py - 0.3, cx + px + 0.3, cy + py + 0.3, 41.4, 42.0)
    }
    smooth(glass, (q) => lathe(q, [[4.6, 40.7], [4.4, 41.3], [3.4, 41.8], [1.8, 42.05], [0.05, 42.15]], 16, cx, cy, false), 60)
  } else {
    box(stone, cx - 7.3, cy - 7.3, cx + 7.3, cy + 7.3, 40.5, 41.4) // parapet, read solid
    smooth(glass, (q) => lathe(q, [[4.6, 41.4], [3.6, 41.85], [0.05, 42.15]], 10, cx, cy, false), 60)
  }
}

// ===== West portico =========================================================
{
  const XF = -51.95, XR = -45.1, YP = 15.75, ZP = 4.7, ZPE = 22.8
  // The podium (lifted with the rest; its walls run down to y = 0).
  cbox(stone, XF, -YP, XR, YP, 0, ZP, 0.2)
  // The broad stair from the square, built from the dip in front (not
  // lifted): a lower flight, a landing at the cheek walls' height and the
  // upper flight to the podium (Rabich 6314).
  {
    const x0 = -59.15, zTop = ZP + LIFT, zLand = 3.4, land = 1.0, R1 = 3.4
    const n1 = D ? 8 : 3, n2 = D ? 7 : 3
    const run1 = R1 / n1, run2 = (XF - x0 - R1 - land) / n2
    const tops: number[] = [], runs: number[] = []
    for (let k = 1; k <= n1; k++) { tops.push(0.8 + (zLand - 0.8) * (k - 1) / (n1 - 1)); runs.push(k === n1 ? run1 + land : run1) }
    for (let k = 1; k <= n2; k++) { tops.push(zLand + (zTop - zLand) * k / n2); runs.push(run2) }
    stair(gStone, x0, XF, -13.0, 13.0, tops, runs)
    // The cheek walls, big blocks either side of the lower flight.
    for (const s of [-1, 1]) cbox(gStone, x0 - 0.6, s > 0 ? 13.0 : -15.6, x0 + R1 + land + 0.4, s > 0 ? 15.6 : -13.0, 0, zLand + 0.35, 0.2)
  }
  // Six Corinthian columns on the podium edge.
  const ys = [-13.2, -8.0, -2.85, 2.85, 8.0, 13.2], xc = XF + 1.6
  for (const y of ys) {
    box(stone, xc - 1.2, y - 1.2, xc + 1.2, y + 1.2, ZP, ZP + 0.8)
    smooth(stone, (q) => lathe(q, [[1.0, ZP + 0.8], [0.82, 20.9]], 8, xc, y, false), 50)
    smooth(trim, (q) => lathe(q, [[0.82, 20.9], [1.25, 22.3]], 8, xc, y, false), 50)
    box(trim, xc - 1.3, y - 1.3, xc + 1.3, y + 1.3, 22.3, ZPE)
  }
  // The back wall: the glazed entrance in the middle three bays, plain
  // wall with the arms reliefs (flush panels) to either side, pilasters.
  const fb = west(XR, -YP, YP), L = 2 * YP
  panel(win, fb, YP - 7.6, YP + 7.6, ZP, 20.0, 0.06)
  for (const s of [YP - 10.4, YP + 10.4]) panel(roof, fb, s - 1.9, s + 1.9, ZP + 0.5, 20.0, 0.04)
  for (const s of [0.9, L - 0.9]) col(fb, s, ZP, 0.8, ZPE)
  // Entablature on the columns, the inscription band, the cornice.
  cbox(trim, XF + 0.3, -YP - 0.2, XR, YP + 0.2, ZPE, ZPE + 0.5, 0.15)
  cbox(stone, XF + 0.3, -YP - 0.1, XR, YP + 0.1, ZPE + 0.5, ZR - 1.0, 0.15)
  // "DEM DEUTSCHEN VOLKE": the pale panel the bronze letters sit on, the
  // letters (60 cm, under a pixel at zoom 17) read as a dark line.
  {
    const fi = west(XF + 0.3, -YP, YP)
    panel(trim, fi, YP - 9.0, YP + 9.0, ZPE + 0.75, ZPE + 2.0, 0.08)
    panel(roof, fi, YP - 7.8, YP + 7.8, ZPE + 1.2, ZPE + 1.6, 0.13)
  }
  cbox(trim, XF - 0.3, -YP - 0.7, XR + 0.2, YP + 0.7, ZR - 1.0, ZR, 0.2)
  // The pediment, to 35.0 (LoD2), and its raking roof carried back to the risalit.
  ped(west(XR, -YP - 0.6, YP + 0.6), 0, L + 1.2, ZR, 9.0, -6.0, -XF + XR + 0.3)
  if (D) {
    // The relief group in the tympanum, as a low raised mass.
    const ft = west(XF - 0.3 + 0.05, -YP, YP)
    const P = (s: number, z: number) => faceAt(ft, s, z, 0.35)
    roof.tri(P(YP - 9.5, ZR + 0.4), P(YP + 9.5, ZR + 0.4), P(YP, ZR + 6.6))
  }
  // The ceiling of the portico.
  trim.quad([XF + 0.3, YP, ZPE], [XR, YP, ZPE], [XR, -YP, ZPE], [XF + 0.3, -YP, ZPE])
  // The risalit faces either side of the portico, and its crown.
  for (const s of [-1, 1]) {
    const f = west(XR, s > 0 ? YP : -19.35, s > 0 ? 19.35 : -YP)
    base(f, 0, 3.6)
    crown(f, 0, 3.6, false)
  }
  // The two turrets on the risalit corners: a pier, a cornice, the carved
  // upper block and the crowned finial (Rabich 6314, Avi1111): a stepped
  // pedestal and a bulbous crown, not a spire.
  for (const s of [-1, 1]) {
    const tx = -44.3, ty = s * 17.4
    box(stone, tx - 2.2, ty - 2.2, tx + 2.2, ty + 2.2, ZR, 32.6)
    box(trim, tx - 2.5, ty - 2.5, tx + 2.5, ty + 2.5, 32.6, 33.4)
    box(stone, tx - 1.7, ty - 1.7, tx + 1.7, ty + 1.7, 33.4, 37.4)
    box(trim, tx - 1.95, ty - 1.95, tx + 1.95, ty + 1.95, 37.4, 37.9)
    smooth(stone, (q) => lathe(q, [[1.5, 37.9], [1.55, 38.5], [1.05, 39.2], [1.35, 40.1], [1.4, 40.7], [0.9, 41.4], [0.45, 41.8], [0.6, 42.3], [0.3, 42.6], [0.04, 43.0]], D ? 8 : 6, tx, ty, false), 60)
  }
}

// ===== East front: the three-arched entrance and the raised attic ===========
{
  const f = east(51.95, -14.45, 14.45), L = 28.9
  base(f, 0, L, [], [0, 1, 2].map((k) => [L / 6 + (k * L) / 3 - 2.95, L / 6 + (k * L) / 3 + 2.95] as [number, number]))
  for (const s of [0.9, L / 3 - 0.3, (2 * L) / 3 + 0.3, L - 0.9]) {
    if (D) proud(stone, f, Math.max(0, s - 1.3), Math.min(L, s + 1.3), 0, ZB + 0.3, 0, 1.2) // the columns' tall pedestals
    col(f, s, ZB + 0.1, 0.85)
  }
  for (const k of [0, 1, 2]) {
    const s = L / 6 + (k * L) / 3
    archPanel(trim, f, s, 5.6, 0.02, 9.0, 0.4, 8)
    archPanel(win, f, s, 4.6, 0.02, 9.0, 0.46, 8)
    for (const j of [-1, 0, 1]) panel(win, f, s + j * 1.3 - 0.5, s + j * 1.3 + 0.5, 14.5, 20.0, 0.06)
  }
  crown(f, 0, L, false)
  for (const g of [north(14.45, XW, 51.95), south(-14.45, XW, 51.95)]) { base(g, 0, 8.85); crown(g, 0, 8.85, false) }
  // The attic block over the entrance, with its cornice.
  cbox(stone, 44.2, -13.8, 51.4, 13.8, ZR, 32.8, 0.2)
  cbox(trim, 43.9, -14.1, 51.7, 14.1, 32.8, 33.5, 0.2)
  // Its roof, grey metal and glass (Janecke aerial).
  box(roof, 44.6, -13.4, 51.0, 13.4, 33.5, 33.7)
}

// ===== Roof =================================================================
{
  // The roof terrace round the dome: pale paving people walk on (Kollhoff
  // view), out to the courtyards and the halls west and east.
  const T = 23.5
  cbox(trim, -T, -CY0 + 0.6, T, CY0 - 0.6, ZR - 0.3, ZR + 0.12, 0.3)
  // The glazed lean-to roofs behind the attic of each wing (the dark glass
  // bands over the cornice in the Kollhoff view and on the west front), as
  // translucent glass over the roof.
  const lean = (x0: number, y0: number, x1: number, y1: number, dir: 'n' | 's' | 'e' | 'w') => {
    const lo = ZR + 0.25, hi = ZR + 1.7
    const P = (x: number, y: number, up: boolean): V3 => {
      const h = (dir === 's' && y === y1) || (dir === 'n' && y === y0) || (dir === 'w' && x === x1) || (dir === 'e' && x === x0)
      return [x, y, h ? (up ? hi : lo) : lo]
    }
    const c: V3[] = [P(x0, y0, true), P(x1, y0, true), P(x1, y1, true), P(x0, y1, true)]
    glass.quad(c[0], c[1], c[2], c[3])
    // The high side's glazed wall and the two ends.
    const ring = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as XY[]
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4]
      const A: V3 = [ring[i][0], ring[i][1], ZR - 0.04], B: V3 = [ring[(i + 1) % 4][0], ring[(i + 1) % 4][1], ZR - 0.04]
      glass.quad(A, B, b, a)
    }
    if (D) {
      // Glazing bars down the slope every 3 m.
      const along = dir === 'n' || dir === 's'
      const L = along ? x1 - x0 : y1 - y0, n = Math.max(1, Math.round(L / 3))
      for (let k = 1; k < n; k++) {
        const t = (along ? x0 : y0) + (L * k) / n
        const a: V3 = along ? [t, y0, 0] : [x0, t, 0], b: V3 = along ? [t, y1, 0] : [x1, t, 0]
        const za = P(a[0], a[1], true)[2], zb = P(b[0], b[1], true)[2], w = 0.12
        const o: V3 = along ? [w, 0, 0] : [0, w, 0]
        trim.quad([a[0] - o[0], a[1] - o[1], za + 0.05], [b[0] - o[0], b[1] - o[1], zb + 0.05], [b[0] + o[0], b[1] + o[1], zb + 0.05], [a[0] + o[0], a[1] + o[1], za + 0.05])
      }
    }
  }
  const d = 7.0
  // North and south wings, between the pavilions and the centres.
  for (const sy of [-1, 1]) for (const sx of [-1, 1]) {
    const x0 = sx > 0 ? 9.5 : -(PX - PH), x1 = sx > 0 ? PX - PH : -9.5
    if (sy > 0) lean(x0, YN - 1.2 - d, x1, YN - 1.2, 'n'); else lean(x0, -YN + 1.2, x1, -YN + 1.2 + d, 's')
  }
  // West and east wings, between the pavilions and the risalit / projection.
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const ya = sx < 0 ? 19.35 : 14.45
    const y0 = sy > 0 ? ya : -(PY - PH), y1 = sy > 0 ? PY - PH : -ya
    if (sx < 0) lean(-XW + 1.2, y0, -XW + 1.2 + d, y1, 'w'); else lean(XW - 1.2 - d, y0, XW - 1.2, y1, 'e')
  }
  // The glass roof of the west hall behind the portico, ridged north-south
  // (the striped glow west of the dome in the night aerial, the ribbed roof
  // in the Janecke aerial).
  {
    const xa = -41.5, xb = -T - 0.6, y0 = -15.0, y1 = 15.0, n = D ? 5 : 3, w = (xb - xa) / n, zh = ZR + 1.4, zl = ZR + 0.25
    for (let k = 0; k < n; k++) {
      const a = xa + k * w, m = a + w / 2, b = a + w
      glass.quad([a, y0, zl], [m, y0, zh], [m, y1, zh], [a, y1, zl])
      glass.quad([m, y0, zh], [b, y0, zl], [b, y1, zl], [m, y1, zh])
      glass.tri([a, y0, zl], [b, y0, zl], [m, y0, zh])
      glass.tri([b, y1, zl], [a, y1, zl], [m, y1, zh])
      if (D) trim.quad([m - 0.12, y0, zh + 0.04], [m + 0.12, y0, zh + 0.04], [m + 0.12, y1, zh + 0.04], [m - 0.12, y1, zh + 0.04])
    }
    if (D) cbox(trim, xa - 0.3, y0 - 0.3, xb + 0.3, y0, ZR - 0.04, zl + 0.05, 0)
    if (D) cbox(trim, xa - 0.3, y1, xb + 0.3, y1 + 0.3, ZR - 0.04, zl + 0.05, 0)
  }
}

// ===== The dome =============================================================
{
  // The drum it stands on, over the plenary chamber.
  const nR = 24
  lathe(roof, [[21.0, ZR - 0.5], [21.0, ZR + 0.4], [20.0, ZR + 0.5]], nR, 0, 0, true)
  // The glass shell: near-upright at the foot, a rounded crown, the open
  // ring at the top.
  const prof: [number, number][] = [[20.0, ZR + 0.5], [19.9, 30.5], [19.4, 34.5], [18.1, 38.5], [15.8, 42.2], [12.2, 45.3], [7.2, 47.2], [4.2, 47.7]]
  smooth(glass, (q) => lathe(q, prof, nR, 0, 0, false), 50)
  // The cap ring at the top (the vent).
  lathe(trim, [[4.6, 47.5], [4.6, 47.9], [3.6, 47.9]], nR, 0, 0, false)
  // Steel: the ribs and rings, as flat bands on the shell.
  const band = (p: Part, a: V3, b: V3, c: V3, d: V3, both = false) => { p.quad(a, b, c, d); if (both) p.quad(d, c, b, a) }
  const rAt = (z: number) => {
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
      if (z <= z1) return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
    }
    return prof[prof.length - 1][0]
  }
  const nRib = D ? 24 : 12, wR = 0.22
  smooth(trim, (q) => { for (let k = 0; k < nRib; k++) {
    const a = k * TAU / nRib, c = Math.cos(a), s = Math.sin(a)
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
      const o0 = r0 + 0.05, o1 = r1 + 0.05
      band(q, [o0 * c + wR * s, o0 * s - wR * c, z0], [o0 * c - wR * s, o0 * s + wR * c, z0], [o1 * c - wR * s, o1 * s + wR * c, z1], [o1 * c + wR * s, o1 * s - wR * c, z1])
    }
  } }, 40)
  // The rings: the photos show some 17 glazing bands; half that density.
  for (const z of D ? [28.6, 30.5, 32.5, 34.5, 36.5, 38.5, 40.4, 42.2, 43.8, 45.3, 46.6] : [33.0, 39.5, 44.6]) {
    const r = rAt(z) + 0.06
    smooth(trim, (q) => lathe(q, [[r, z - 0.18], [r, z + 0.18]], nR, 0, 0, false), 40)
  }
  // Inside: the mirrored cone, narrow at the chamber ceiling, opening up
  // under the crown; drawn both sides.
  const coneProf: [number, number][] = [[2.5, ZR + 0.5], [4.5, 32.5], [10.0, 42.0]]
  smooth(glow, (q) => { lathe(q, coneProf, 16, 0, 0, false); lathe(q, [...coneProf].reverse(), 16, 0, 0, false) }, 50)
  // The two spiral ramps, a turn and a half each, following the shell.
  smooth(glow, (gq) => { for (const ph of [0, Math.PI]) {
    const n = D ? 40 : 24, turns = 1.5, w = 2.2
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n
      const z0 = 27.6 + 16.4 * t0, z1 = 27.6 + 16.4 * t1
      const a0 = ph + TAU * turns * t0, a1 = ph + TAU * turns * t1
      const ro0 = rAt(z0) - 0.4, ro1 = rAt(z1) - 0.4
      band(gq, [(ro0 - w) * Math.cos(a0), (ro0 - w) * Math.sin(a0), z0], [ro0 * Math.cos(a0), ro0 * Math.sin(a0), z0], [ro1 * Math.cos(a1), ro1 * Math.sin(a1), z1], [(ro1 - w) * Math.cos(a1), (ro1 - w) * Math.sin(a1), z1])
    }
  } }, 40)
}

// Raise everything onto the street datum (walls stretch down to y = 0),
// then add the stair, which is built from the ground itself.
for (const p of [stone, trim, win, roof, glass, glow]) {
  for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-4) p.pos[i] += LIFT
}
stone.pos.push(...gStone.pos); stone.nrm.push(...gStone.nrm); stone.uv.push(...gStone.uv)
}

if (import.meta.main) {
  // Night: the stone is floodlit warm from the ground (Lenz, Koreng), the
  // towers lit to their cornices; tops barely lit.
  const lit = (p: V3, n: V3) => (n[2] > 0.9 ? 0.25 : Math.max(0.6, 1 - Math.max(0, p[2] - 30) / 50))
  for (const [detail, file, max] of [[false, 'berlin-reichstag', 6500], [true, 'berlin-reichstag.detail', 40000]] as const) {
  build(detail)
  writeModel('Reichstag building', 'berlin-reichstag', [
    { part: stone, material: { name: 'reichstag-sandstone', color: 0xe2d8c4, roughness: 0.85, floodlight: lit } },
    { part: trim, material: { name: 'trim', color: 0xf2eadb, roughness: 0.85, floodlight: lit } },
    { part: win, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
    { part: roof, material: { name: 'roof', color: 0xaeb4b8, roughness: 0.85 } },
    { part: glass, material: { name: 'glass', color: 0x9cc4d8, roughness: 0.2, opacity: 0.32, doubleSided: true } },
    { part: glow, material: { name: 'window-2', color: 0xb9c3c9, roughness: 0.3 } },
  ], { bearing: BEARING, osm: 'relation/2201742', height: 47.7 + LIFT }, max, file)
  }
}
