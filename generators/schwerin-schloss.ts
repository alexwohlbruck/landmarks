/**
 * Schweriner Schloss (Schwerin Castle), Lennéstraße 1, Schwerin: the ducal
 * residence on the castle island between Burgsee and Schweriner See, rebuilt
 * 1845-57 by Demmler, Stüler, Semper and Zwirner round the older ring of
 * wings, now the Landtag of Mecklenburg-Vorpommern and a museum. Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/schwerin-schloss.ts
 *
 * Writes models/schwerin-schloss.glb (Low) and models/schwerin-schloss.detail.glb
 * (High). Anchor 53.624489, 11.418585 (area centroid of the castle ring minus
 * the courtyard), bearing 0. Frame here: x east, y north, z up, metres.
 *
 * Sources
 * - OpenStreetMap (ODbL, © OpenStreetMap contributors): relation/20744
 *   (building=castle, outer way/209603830, courtyard way/209603828) and its
 *   48 building:part ways; the colonnade round the forecourt way/25533404
 *   (parts 209724051-055), the Burgsee terrace way/209603827, the north
 *   garden terrace way/209603826 (parts 208556325, pavilion 209742732), the
 *   garden-side terrace part way/209603832.
 * - GeoBasis-DE/M-V (© GeoBasis-DE/M-V, attribution required): DOM1 surface
 *   model (https://www.geodaten-mv.de/dienste/dom_wcs), DGM1 terrain model
 *   (dgm_wcs) and DOP orthophoto (adv_dop), sampled at 1 m and 0.2 m. M-V data
 *   are in UTM33 grid north, turned 2.88 degrees to true north here.
 * - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   "Schwerin - Schweriner Schloss and Schlossbrücke at golden hour.jpg",
 *     Benjamin Smith (Benjism89), CC BY-SA 4.0 - main front from the bridge
 *   "Castle of Schwerin 10.jpg", Dickelbers, CC BY-SA 4.0 - main front
 *   "Schwerin-Schloss-gp.jpg", Kolossos, CC BY-SA 3.0 - main and Burgsee fronts
 *   "Schweriner Schloss 02 (MK).jpg", Mathias Krumbholz, CC BY-SA 3.0 - night,
 *     floodlit: evidence for the floodlight on stone and gilding
 *   "Aerial image of Schwerin Castle (view from the east).jpg", Carsten
 *     Steger, CC BY-SA 4.0
 *   "Luftbild Schweriner Schloss.jpg", Sparmartin, CC BY-SA 4.0
 *   "Schweriner Schloss Aerial View (7788102134).jpg", Harald Hoyer, CC BY-SA 2.0
 *   "Schwerin Castle Aerial View.jpg", Harald Hoyer, CC BY-SA 3.0
 *   "Schweriner Schloss. View from the south-west. Germany.jpg", Ввласенко,
 *     CC BY-SA 3.0
 *   "Schwerin, das Schloss, Teilansicht, mit Kapelle.jpg", Dguendel, CC BY 4.0
 *     - terracotta east front, green-spired turret, gilded onion, chapel apse
 *   "Schweriner Schloss Nordseite.tif", Hinnerk11, CC BY-SA 4.0 - terracotta
 *     gables of the east wing
 *   "Schwerin, Schloss--8.jpg", Gymnasium Melle - Foto Gruppe, CC BY-SA 3.0 - courtyard
 *   "08SchwerinSchlossRückansicht.JPG", RRpublic, CC BY-SA 4.0 - garden side
 *   "Schweriner Schloss September 2020 castle and orangerie.jpg", Adville, CC BY-SA 4.0
 *   "Castle bridge in Schwerin (1).jpg", Krzysztof Golik, CC BY-SA 4.0
 *   "Schwerin Schloss mit Schlossbrücke 2022.jpg", Fridolin freudenfett, CC BY-SA 4.0
 *
 * Measured (DOM1, metres above 39.7 m a.s.l.): main cornice 28; west wing
 * hipped pavilions 38/40/38; south-west wing flat-topped roof 39; north wing
 * 33-36; north-east and east wings 28-31; dome drum and gilded dome to 48.9;
 * big garden-side tower drum to 47, its cone read 63.7; courtyard green dome
 * 42.8; south courtyard turret 44.3; north-east turret 38.7; terraces: Burgsee
 * 4.8, north garden 7.0, garden side 5.0 and 8.3 round the big tower, colonnade
 * 10. Plan from OSM except the north front, which DOM1 puts 2-3 m south of the
 * OSM line; the OSM ring's north-east corner (to y 37) is the 7.5 m terrace.
 * Corner tower proportions from the Kolossos photo (cone, lantern, finial).
 *
 * Estimated: spire and finial tips (DOM1 blurs slender points and reads them
 * low; the needles follow the bridge and garden photos: corner towers to about
 * 55 m, the garden-side tower to about 75 m above the court); window bays
 * (about 3.8 m) and storeys (4.6 m); the open arcade in front of the main
 * front (12 m) and the colonnade's columns (from the photos); the niche with
 * the Niklot statue; positions of the slim roof turrets; the gilded onion
 * lantern by the chapel; the courtyard galleries' depth; the stone dormer gables on the
 * city and Burgsee fronts (one per about 6.4 m, counted loosely from the bridge
 * photo and the west aerial); the garden tower's octagonal plan, gallery
 * bartizans and belfry (garden photo and aerials).
 *
 * Left out: the Orangerie (way/96820490) stands about 28 m from the castle in
 * the Burggarten, joined only by garden terraces and stairs (aerial from the
 * east), so it is not part of this building; the Burggarten terraces
 * (way/209603824, way/209603829) are garden landscape; the bridge
 * (Schlossbrücke) is its own model. The bastion round the garden tower (OSM
 * ways 208567054, -058, -067, with its stair towards the Orangerie) and the
 * semicircular portico on it are parts of the Burggarten terrace building
 * (way/209603824), so they are left to it; only the lawn terrace before the
 * east front (way/208567068) is drawn. Not drawn: statues other than Niklot and
 * St Michael, chimneys, the courtyard's arcade detail.
 *
 * Materials (six): the chapel is drawn in the facade sandstone, a shade warmer
 * than its light grey stone in the photos; one green stands for both the
 * copper patina (courtyard dome, chapel turret spire) and the lawn on the
 * north and south-east terraces. Night: windows glow only on the main storeys
 * of the city-side fronts; the other glass is drawn in slate, and the
 * floodlight sits on the main front, its towers and the dome.
 *
 * Doubts: window counts are regularised; the colonnade's column spacing.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Ground and the main levels, metres above y = 0 =======================
// Levels from DOM1, measured from 39.7 m a.s.l. (DHHN2016). The map puts
// y = 0 at 38.3 m (0.3 m under the lowest Mapterhorn ground under the plan,
// at the lake end of the west terrace), so `write` lifts all but the
// footing by LIFT.
const LIFT = 1.4
const GROUND = 1.7 // the map's ground round the castle, about 41.4 m
const COURT = 2.3 // the courtyard, 42.0 m
const W_TERR = 4.8 // the terrace along the Burgsee front (OSM way/209603827)
const N_TERR = 7.0 // the raised garden north of the castle (OSM way/209603826)
const SE_TERR = 5.0 // the lawn terrace before the east front (OSM way/208567068, 5 m)
const E_TERR = 8.3 // its raised part round the big tower
const COLONNADE = 10.0 // the colonnade round the forecourt (OSM way/25533404)
const H = 28 // main cornice of the ring of wings
const GAL_NE = 15.5 // the galleries along the north and east courtyard walls
const GAL_SW = 11 // the galleries along the west and south courtyard walls

// ===== Plan (model frame: x east, y north, metres; OSM relation/20744) =====
/**
 * The outer wall (OSM way/209603830), listed clockwise. Tower arcs replaced
 * by chords (the drums are drawn round). The north face follows DOM1, which
 * puts it 2-3 m south of the OSM line, and the OSM ring's north-east corner
 * (to y 37) is the north terrace at 7.5 m, not the building.
 */
const OUTER: XY[] = [
  [-7.2, 40.7], [-19.0, 40.1], [-22.5, 36.9], [-28.1, 31.9], [-33.7, 21.2], [-36.2, 8.0], [-37.1, 8.2],
  [-38.0, 4.2], [-39.1, -0.5], [-40.0, -4.4], [-38.6, -4.7], [-41.1, -15.8], [-41.4, -16.6], [-39.2, -28.3],
  [-26.1, -36.3], [-23.8, -37.8], [-21.6, -39.1], [-19.5, -40.4], [-16.8, -42.0], [-7.1, -48.0], [3.6, -45.7],
  [4.6, -44.9], [8.0, -42.1], [9.6, -40.8], [10.0, -41.4], [11.9, -39.8], [11.4, -39.2], [13.4, -37.5], [18.2, -33.6],
  [19.8, -32.3], [20.3, -32.8], [21.9, -31.4], [21.4, -30.8], [23.2, -29.4], [26.7, -26.5], [28.2, -25.3], [29.9, -27.4],
  [33.1, -24.8], [34.0, -24.1], [36.8, -21.8], [44.2, -11.5], [44.5, -8.6], [44.6, -7.0], [44.8, -5.0], [45.0, -3.3],
  [45.2, -1.4], [45.6, 3.7], [45.8, 5.5], [46.2, 10.4], [39.4, 11.5], [40.1, 25.6], [41.3, 27.1], [40.5, 29.6],
  [38.9, 29.8], [21.6, 30.8], [21.2, 34.6], [9.5, 34.9], [3.0, 37.2], [-3.0, 38.6], [-6.0, 39.2],
].reverse() as XY[]
/** The courtyard (OSM way/209603828), the tower arcs as chords; north and east sides set back behind the galleries. */
const COURT_RING: XY[] = [
  [-3.7, 18.2], [-11.1, 15.0], [-15.6, -5.5], [-11.9, -16.8], [-0.4, -24.2], [6.3, -24.1], [22.7, -12.0], [24.6, -1.1],
  [26.9, -1.2], [28.8, 12.8], [21.2, 14.0], [16.4, 14.8], [11.3, 15.7], [6.8, 16.4], [2.5, 17.1],
]
/** The courtyard wall behind the north and east galleries (2.8 m deep). */
const COURT_UP: XY[] = [
  [-3.2, 21.0], [-11.1, 15.0], [-15.6, -5.5], [-11.9, -16.8], [-0.4, -24.2], [6.3, -24.1], [22.7, -12.0], [24.6, -1.1],
  [29.7, -1.4], [31.5, 15.0], [21.6, 16.8], [16.8, 17.6], [11.7, 18.5], [7.2, 19.2], [2.9, 19.9],
]

/** The colonnade round the forecourt on the bridge side (OSM way/25533404): a ring of wall from the west to the north tower. */
const COLON: XY[] = [
  [-34.5, 32.4], [-36.3, 30.9], [-37.4, 29.1], [-40.8, 33.5], [-47.3, 40.6], [-49.0, 40.6], [-49.9, 41.4], [-50.3, 42.5],
  [-50.2, 43.8], [-49.1, 44.8], [-47.9, 45.0], [-46.8, 44.7], [-42.8, 48.2], [-42.4, 49.1], [-42.0, 49.0], [-40.6, 50.6],
  [-39.8, 50.8], [-34.8, 55.0], [-35.0, 55.7], [-34.2, 56.0], [-32.4, 57.9], [-29.6, 60.0], [-29.8, 61.9], [-29.5, 62.5],
  [-28.6, 63.3], [-27.6, 63.5], [-26.5, 63.2], [-25.6, 62.4], [-25.6, 60.2], [-15.7, 49.1], [-17.5, 47.9], [-18.8, 46.3],
  [-27.9, 56.6], [-28.6, 56.0], [-32.1, 52.3], [-32.5, 52.3], [-37.8, 47.2], [-38.2, 47.3], [-39.7, 46.1], [-40.0, 45.2],
  [-40.5, 45.3], [-43.5, 42.5],
]
/** The terrace along the Burgsee front (OSM way/209603827). */
const W_TERRACE: XY[] = [
  [-37.4, 29.1], [-40.8, 33.5], [-42.5, 30.8], [-43.5, 27.4], [-43.5, 24.1], [-42.3, 20.5], [-40.2, 17.8], [-45.6, -7.2],
  [-48.9, -7.0], [-52.5, -9.1], [-53.5, -10.7], [-62.4, -31.4], [-44.6, -37.3], [-42.7, -32.9], [-31.2, -38.7], [-31.5, -39.1],
  [-29.2, -40.7], [-26.1, -36.3], [-39.2, -28.3], [-42.1, -28.4], [-43.5, -27.9], [-44.9, -27.0], [-45.9, -25.7], [-46.8, -23.1],
  [-46.8, -21.7], [-45.7, -19.1], [-43.4, -17.2], [-41.4, -16.6], [-41.1, -15.8], [-38.6, -4.7], [-40.0, -4.4], [-37.1, 8.2],
  [-36.2, 8.0], [-33.7, 21.2], [-36.4, 23.1], [-37.3, 24.6], [-37.7, 26.3],
]
/** The raised garden north of the castle (OSM way/209603826). */
const N_TERRACE: XY[] = [
  [39.4, 32.5], [38.9, 29.8], [21.6, 30.8], [21.2, 34.6], [9.5, 34.9], [3.0, 37.2], [-3.0, 38.6], [-6.0, 39.2],
  [-7.2, 40.7], [-6.9, 41.7], [-6.7, 42.9], [-7.0, 45.0], [-7.6, 46.3], [-8.5, 47.5], [-9.6, 48.5], [-10.9, 49.1], [-12.1, 49.5],
  [-13.4, 49.6], [-14.6, 49.4], [-15.7, 49.1], [-19.2, 53.0], [-16.1, 54.4], [-12.9, 54.9], [-9.7, 54.5], [-7.0, 53.4],
  [-4.3, 51.5], [-2.9, 49.5], [-1.8, 47.5], [19.1, 44.8], [18.5, 54.2], [38.1, 61.2], [44.7, 41.9], [39.9, 38.7],
]
/**
 * The garden-side terrace (OSM way/209603832, whose ring is broken: it closes
 * across the castle). Kept: the part east of the east wing, at 5 m; the rest
 * of that ring runs along the castle's own walls.
 */
const SE_TERRACE: XY[] = [[46.2, 10.3], [45.8, 5.5], [45.6, 3.7], [45.2, -1.4], [45.0, -3.2], [44.8, -4.9], [47.9, -6.1], [48.1, -2.0], [49.0, 10.0]] // OSM way/208567068
/** Its raised part round the big tower (DOM1 about 8.3 m; the portico stands on it). */
const E_TERRACE: XY[] = [
  [45.0, -3.3], [48.1, -2.0], [57.3, -9.8], [60.2, -15.2], [60.4, -22.8], [57.8, -29.6], [52.8, -34.3], [46.0, -36.2],
  [40.2, -34.8], [35.2, -32.1], [29.9, -27.4], [33.1, -24.8], [34.0, -24.1], [36.8, -21.8], [44.2, -11.5], [44.5, -8.6],
  [44.6, -7.0], [44.8, -5.0],
]

// ===== Small geometry kit ====================================================
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (r: XY[], ccw: boolean) => ((area(r) > 0) === ccw ? r : [...r].reverse())
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const dist = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])
const lerp2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]

function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < 0 && d3 * d4 < 0
}
/** Ear clipping, holes joined by bridge edges (outer counter-clockwise, holes clockwise). */
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const all = [ring, ...holes.map((h) => orient(h, false))]
  for (const h0 of holes) {
    const h = orient(h0, false)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j]
      const d = dist(a, b)
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of all.concat([ring])) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if (segX(a, b, c, e)) ok = false
      }
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  }
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 50000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx.map((i) => ring[i]))
  return tris
}
/** Each edge of a ring moved out by o (out = right of travel, i.e. outward for a CCW ring), mitred. */
function offset(ring: XY[], o: number): XY[] {
  const n = ring.length
  const offs = ring.map((a, i) => {
    const b = ring[(i + 1) % n], l = dist(a, b), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    return [[a[0] + nn[0] * o, a[1] + nn[1] * o], [b[0] + nn[0] * o, b[1] + nn[1] * o]] as [XY, XY]
  })
  return offs.map((e, i) => {
    const f = offs[(i + n - 1) % n]
    const [p1, p2] = f, [p3, p4] = e
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    if (Math.abs(d) < 1e-9) return p3
    const tt = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
    return [p1[0] + tt * (p2[0] - p1[0]), p1[1] + tt * (p2[1] - p1[1])] as XY
  })
}
/** Largest inset a convex CCW ring takes before an edge turns over. */
function maxInset(ring: XY[]) {
  const ok = (d: number) => {
    const r = offset(ring, -d)
    if (area(r) <= 1e-6) return false
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], c = r[i], e = r[(i + 1) % ring.length]
      if ((b[0] - a[0]) * (e[0] - c[0]) + (b[1] - a[1]) * (e[1] - c[1]) <= 0) return false
    }
    return true
  }
  let lo = 0, hi = 60
  for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m }
  return lo
}

/** Douglas-Peucker on a closed ring: drops points closer than `tol` to the line of their neighbours. */
function simplify(r: XY[], tol: number): XY[] {
  const dp = (pts: XY[]): XY[] => {
    if (pts.length < 3) return pts
    const a = pts[0], b = pts[pts.length - 1], l = dist(a, b) || 1e-9
    let best = -1, bi = 0
    for (let i = 1; i < pts.length - 1; i++) {
      const d = Math.abs(crossP(a, b, pts[i])) / l
      if (d > best) { best = d; bi = i }
    }
    if (best < tol) return [a, b]
    return [...dp(pts.slice(0, bi + 1)).slice(0, -1), ...dp(pts.slice(bi))]
  }
  // split at the point farthest from the first
  let fi = 0
  r.forEach((p, i) => { if (dist(p, r[0]) > dist(r[fi], r[0])) fi = i })
  const h1 = dp(r.slice(0, fi + 1)), h2 = dp([...r.slice(fi), r[0]])
  return [...h1.slice(0, -1), ...h2.slice(0, -1)]
}

// ===== Materials ==============================================================
// Colours from sunlit evidence photos, pulled to the palette's lightness.
// Night (Krumbholz photo): the main front, its towers and the dome are floodlit; the rest of
// the castle is lit only faintly. glTF (x, y, z) is map (x, -z, y).
const front = (p: V3) => p[0] < 4 && -p[2] > 10
const MAT = {
  stone: { ...finish('schloss-sandstone', 0xe2bf88), floodlight: (p: V3, n: V3) => (n[1] > 0.7 ? 0.15 : front(p) ? Math.max(0.45, 0.95 - p[1] / 110) : 0.12) } as MaterialSpec,
  slate: { ...finish('schloss-slate', 0x6d7682) } as MaterialSpec,
  window: { ...PALETTE.window } as MaterialSpec,
  gold: { ...finish('schloss-gold', 0xf0ba46, 0.25, 1), floodlight: (p: V3) => (front(p) ? 0.9 : 0.3) } as MaterialSpec,
  terra: { ...finish('schloss-terracotta', 0xab6650), floodlight: () => 0.12 } as MaterialSpec,
  // one green for the copper patina and the lawn of the north terrace (six materials)
  green: { ...finish('schloss-green', 0x86a47f) } as MaterialSpec,
}
type Mats = { S: Part; R: Part; W: Part; G: Part; T: Part; C: Part }

// ===== Builders ===============================================================
function build(detail: boolean) {
  const M: Mats = { S: new Part(), R: new Part(), W: new Part(), G: new Part(), T: new Part(), C: new Part() }
  const { S, R, W, G, T, C } = M

  /** Vertical walls of a ring between z0 and z1 (CCW ring faces out, CW faces in). */
  const walls = (p: Part, ring: XY[], z0: number, z1: number) => {
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      p.quad(v3(a, z0), v3(b, z0), v3(b, z1), v3(a, z1))
    }
  }
  const capPoly = (p: Part, outer: XY[], holes: XY[][], z: number, up: boolean) => {
    for (const [a, b, c] of triangulate(outer, holes)) {
      if (up) p.tri(v3(a, z), v3(b, z), v3(c, z))
      else p.tri(v3(a, z), v3(c, z), v3(b, z))
    }
  }
  const prism = (p: Part, ring0: XY[], z0: number, z1: number, top = true, bottom = false, topPart?: Part) => {
    const ring = orient(ring0, true)
    walls(p, ring, z0, z1)
    if (top) capPoly(topPart ?? p, ring, [], z1, true)
    if (bottom) capPoly(p, ring, [], z0, false)
  }
  /** A box from x0..x1, y0..y1 in a frame turned so that u runs along `dir`. */
  const box = (p: Part, c: XY, dir: XY, hu: number, hv: number, z0: number, z1: number, top = true, bottom = false) => {
    const l = Math.hypot(dir[0], dir[1]), u: XY = [dir[0] / l, dir[1] / l], v: XY = [-u[1], u[0]]
    const P = (a: number, b: number): XY => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b]
    prism(p, [P(-hu, -hv), P(hu, -hv), P(hu, hv), P(-hu, hv)], z0, z1, top, bottom)
  }
  /**
   * Hipped or mansard roof over a convex ring: slopes from zE at the wall
   * line (grown by `over`, with a soffit) to a top ring inset by `inset`
   * (capped at 98.5 % of the largest inset, which makes a ridge) at zT.
   */
  const hipRoof = (p: Part, ring0: XY[], zE: number, zT: number, inset = 99, over = 0.3, topPart?: Part) => {
    const ring = orient(ring0, true)
    const base = over !== 0 ? offset(ring, over) : ring
    const d = Math.min(inset + over, maxInset(base) * 0.985)
    const top = offset(base, -d)
    // the underside, facing down (closes the eaves wherever the roof runs
    // past the wall below), and a thin fascia
    capPoly(p, base, [], zE - 0.25, false)
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      p.quad(v3(base[i], zE - 0.25), v3(base[j], zE - 0.25), v3(base[j], zE), v3(base[i], zE))
    }
    for (let i = 0; i < base.length; i++) {
      const j = (i + 1) % base.length
      p.quad(v3(base[i], zE), v3(base[j], zE), v3(top[j], zT), v3(top[i], zT))
    }
    capPoly(topPart ?? p, top, [], zT, true)
  }
  /** Gabled roof on a CCW quad whose edges p0p1 and p2p3 are the gable ends. Gable walls in `gp`. */
  const gableRoof = (p: Part, gp: Part, q0: XY[], zE: number, zR: number, over = 0.25, inner?: Part) => {
    const q = orient(q0, true)
    const [p0, p1, p2, p3] = q
    const m01 = lerp2(p0, p1, 0.5), m23 = lerp2(p2, p3, 0.5)
    gp.tri(v3(p0, zE), v3(p1, zE), v3(m01, zR))
    ;(inner ?? gp).tri(v3(p2, zE), v3(p3, zE), v3(m23, zR))
    // slopes grown sideways by `over` past the eaves
    const out = (a: XY, b: XY): XY => { const l = dist(a, b); return [(b[1] - a[1]) / l * over, -(b[0] - a[0]) / l * over] }
    const o12 = out(p1, p2), o30 = out(p3, p0)
    const dz = over * (zR - zE) / (dist(p1, m01) || 1)
    const e1: XY = [p1[0] + o12[0], p1[1] + o12[1]], e2: XY = [p2[0] + o12[0], p2[1] + o12[1]]
    const e3: XY = [p3[0] + o30[0], p3[1] + o30[1]], e0: XY = [p0[0] + o30[0], p0[1] + o30[1]]
    p.quad(v3(e1, zE - dz), v3(e2, zE - dz), v3(m23, zR), v3(m01, zR))
    p.quad(v3(e3, zE - dz), v3(e0, zE - dz), v3(m01, zR), v3(m23, zR))
    // undersides of the eave strips
    p.quad(v3(p1, zE), v3(e1, zE - dz), v3(e2, zE - dz), v3(p2, zE).map((x) => x) as V3)
    p.quad(v3(p3, zE), v3(e3, zE - dz), v3(e0, zE - dz), v3(p0, zE))
    // close the ends of the overhangs in the gable planes
    gp.tri(v3(e0, zE - dz), v3(p0, zE), v3(m01, zR))
    gp.tri(v3(p1, zE), v3(e1, zE - dz), v3(m01, zR))
    const g2 = inner ?? gp
    g2.tri(v3(e2, zE - dz), v3(p2, zE), v3(m23, zR))
    g2.tri(v3(p3, zE), v3(e3, zE - dz), v3(m23, zR))
  }

  /**
   * Body of revolution about (c) from a profile [r, z] bottom to top.
   * n segments, starting at angle a0. Smooth normals if `smooth`.
   */
  const lathe = (p: Part, c: XY, prof: [number, number][], n: number, smooth = false, a0 = 0) => {
    const ang = (i: number) => a0 + (i / n) * Math.PI * 2
    const P = (r: number, i: number, z: number): V3 => [c[0] + r * Math.cos(ang(i)), c[1] + r * Math.sin(ang(i)), z]
    // 2D profile normals per vertex (outward)
    const segN = prof.slice(0, -1).map(([r0, z0], k) => {
      const [r1, z1] = prof[k + 1]
      const dr = r1 - r0, dz = z1 - z0, l = Math.hypot(dr, dz) || 1
      return [dz / l, -dr / l] as [number, number]
    })
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
      if (Math.abs(r0 - r1) < 1e-9 && Math.abs(z0 - z1) < 1e-9) continue
      const nA = smooth ? avgN(segN, k, 0) : segN[k], nB = smooth ? avgN(segN, k, 1) : segN[k]
      for (let i = 0; i < n; i++) {
        const nrm = (nn: [number, number], j: number): V3 => [Math.cos(ang(j)) * nn[0], Math.sin(ang(j)) * nn[0], nn[1]]
        const a = P(r0, i, z0), b = P(r0, i + 1, z0), cc = P(r1, i + 1, z1), d = P(r1, i, z1)
        if (r1 < 1e-6) p.tri(a, b, d, [0, 0], [0, 0], [0, 0], smooth ? [nrm(nA, i), nrm(nA, i + 1), nrm(nB, i + 0.5)] : undefined)
        else if (r0 < 1e-6) p.tri(a, cc, d, [0, 0], [0, 0], [0, 0], smooth ? [nrm(nA, i + 0.5), nrm(nB, i + 1), nrm(nB, i)] : undefined)
        else if (smooth) {
          p.tri(a, b, cc, [0, 0], [0, 0], [0, 0], [nrm(nA, i), nrm(nA, i + 1), nrm(nB, i + 1)])
          p.tri(a, cc, d, [0, 0], [0, 0], [0, 0], [nrm(nA, i), nrm(nB, i + 1), nrm(nB, i)])
        } else p.quad(a, b, cc, d)
      }
    }
  }
  const avgN = (segN: [number, number][], k: number, end: 0 | 1): [number, number] => {
    const a = segN[k], b = end === 0 ? segN[k - 1] : segN[k + 1]
    if (!b) return a
    const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1
    // keep creases sharp where the profile turns by more than ~50 degrees
    if (a[0] * b[0] + a[1] * b[1] < 0.64) return a
    return [x / l, y / l]
  }

  /** A flat panel on the wall a→b (outward to the right), u along the wall from a, z up. */
  const panel = (p: Part, a: XY, b: XY, u0: number, u1: number, z0: number, z1: number, off = 0.05) => {
    const l = dist(a, b), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn: XY = [t[1], -t[0]]
    const P = (u: number, z: number): V3 => [a[0] + t[0] * u + nn[0] * off, a[1] + t[1] * u + nn[1] * off, z]
    p.quad(P(u0, z0), P(u1, z0), P(u1, z1), P(u0, z1))
  }
  /** A window with a round head (semicircle on its jambs), flush on the wall a→b. */
  const archPanel = (p: Part, a: XY, b: XY, uc: number, w: number, z0: number, zs: number, off = 0.05, seg = 6) => {
    const l = dist(a, b), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn: XY = [t[1], -t[0]]
    const P = (u: number, z: number): V3 => [a[0] + t[0] * u + nn[0] * off, a[1] + t[1] * u + nn[1] * off, z]
    p.quad(P(uc - w / 2, z0), P(uc + w / 2, z0), P(uc + w / 2, zs), P(uc - w / 2, zs))
    const r = w / 2
    for (let k = 0; k < seg; k++) {
      const t0 = (k / seg) * Math.PI, t1 = ((k + 1) / seg) * Math.PI
      p.tri(P(uc, zs), P(uc + r * Math.cos(t0), zs + r * Math.sin(t0)), P(uc + r * Math.cos(t1), zs + r * Math.sin(t1)))
    }
  }
  /** A relief block standing `d` proud of the wall a→b (all four visible sides and the top). */
  const relief = (p: Part, a: XY, b: XY, u0: number, u1: number, z0: number, z1: number, d: number, bottom = true, back = -0.05) => {
    const l = dist(a, b), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn: XY = [t[1], -t[0]]
    const Q = (u: number, o: number): XY => [a[0] + t[0] * u + nn[0] * o, a[1] + t[1] * u + nn[1] * o]
    prism(p, [Q(u0, back), Q(u1, back), Q(u1, d), Q(u0, d)], z0, z1, true, bottom)
  }

  // ===== Plan queries ==========================================================
  const inPoly = (p: XY, r: XY[]) => {
    let inside = false
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const a = r[i], b = r[j]
      if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) inside = !inside
    }
    return inside
  }
  const outer = orient(OUTER, true)
  const courtUp = orient(COURT_UP, false) // clockwise: its walls face into the courtyard
  const inBody = (p: XY) => inPoly(p, outer) && !inPoly(p, courtUp)

  // galleries round the courtyard (north and east inside the OSM ring, west and south projecting)
  const galN: XY[] = [[-3.7, 18.2], [28.8, 12.8], [31.5, 15.0], [-3.2, 21.0]]
  const galE: XY[] = [[26.9, -1.2], [29.7, -1.4], [31.5, 15.0], [28.8, 12.8]]
  const galW: XY[] = [[-11.1, 15.0], [-15.6, -5.5], [-12.9, -5.9], [-8.4, 14.4]]
  const galS: XY[] = [[-15.6, -5.5], [-11.9, -16.8], [-0.4, -24.2], [1.0, -21.6], [-9.9, -14.6], [-12.9, -5.9]]
  const CHAPEL: XY[] = [[39.4, 11.5], [46.2, 10.4], [47.3, 13.4], [49.6, 16.0], [50.8, 18.4], [50.6, 21.2], [48.2, 24.2], [40.1, 25.6]]

  // the main front between the west and north towers, and the arcade (loggia) in front of it
  const FA: XY = [-28.1, 31.9], FB: XY = [-19.0, 40.1]
  const fl = dist(FA, FB), ft: XY = [(FB[0] - FA[0]) / fl, (FB[1] - FA[1]) / fl]
  const fn: XY = [-ft[1], ft[0]] // points north-west, away from the dome
  const fo = (p: XY, o: number): XY => [p[0] + fn[0] * o, p[1] + fn[1] * o]
  const LOGGIA_RING: XY[] = [FA, FB, fo(FB, 3.6), fo(FA, 3.6)]
  const LOGGIA = 12.0 // from the photos: its balustrade at a third of the tower height
  const FRONT_BLOCK: XY[] = [FA, [-22.5, 36.9], FB, [-15.0, 35.6], [-24.1, 27.4]]

  const DRUMS: [XY, number][] = [
    [[-31.5, 27.0], 5.0], [[-13.4, 43.0], 5.0], [[-40.9, -22.6], 5.0], [[-1.1, -49.2], 5.0], [[39.3, -15.2], 5.6],
    [[-18.9, -12.5], 5.4], [[-9.6, 21.3], 6.0], [[3.1, -25.4], 2.6], [[39.8, 27.6], 2.4], [[46.0, 12.2], 2.3],
  ]
  const nearDrum = (p: XY, pad: number) => DRUMS.some(([c, r]) => dist(p, c) < r + pad)
  /** What stands against a wall, and how high: a window row starts above it. */
  const LEVELS: [XY[], number][] = [
    [W_TERRACE, W_TERR], [N_TERRACE, N_TERR], [SE_TERRACE, SE_TERR], [E_TERRACE, E_TERR], [COLON, COLONNADE],
    [LOGGIA_RING, LOGGIA], [galN, GAL_NE], [galE, GAL_NE], [galW, GAL_SW], [galS, GAL_SW], [CHAPEL, 17.5],
  ]
  const baseAt = (p: XY, dflt: number) => {
    let b = dflt
    for (const [r, z] of LEVELS) if (inPoly(p, r)) b = Math.max(b, z)
    return b
  }

  /**
   * Window bays along the wall a→b (outward to the right), storey by storey
   * above what stands against it. High: paired rectangular windows with a
   * mullion and a sill, round-headed in the top storey, pilasters between the
   * bays; Low: one dark strip per bay. Lit (`window`) only on the floodlit
   * fronts' main storeys; elsewhere the glass is drawn unlit in slate.
   */
  type RowOpt = { dflt: number; top: number; bay?: number; w?: number; storey?: number; first?: number; h?: number; off?: (z: number) => number; base?: number; arch?: boolean; pil?: number; lit?: boolean }
  const facesFront = (nn: XY) => nn[0] * fn[0] + nn[1] * fn[1] > 0.35 || nn[0] < -0.8
  const windowRow = (a: XY, b: XY, o: RowOpt) => {
    const l = dist(a, b), bay = o.bay ?? 4.0, w = o.w ?? 1.5, storey = o.storey ?? 4.6
    if (l < w + 0.8) return
    const n = Math.max(1, Math.round(l / bay)), step = l / n
    const t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn: XY = [t[1], -t[0]]
    const litFront = o.lit ?? facesFront(nn)
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) * step
      const p: XY = [a[0] + t[0] * u, a[1] + t[1] * u]
      const probe: XY = [p[0] + nn[0] * 1.0, p[1] + nn[1] * 1.0]
      if (nearDrum(p, w / 2 + 0.3) || inBody(probe)) continue
      const base = o.base ?? baseAt(probe, o.dflt)
      const h = o.h ?? Math.min(2.8, storey - 1.7)
      const zs: number[] = []
      for (let z = base + (o.first ?? 1.4); z + h <= o.top - 0.7; z += storey) zs.push(z)
      if (!zs.length) continue
      const offOf = (z: number) => (o.off ? o.off(z) : 0.06)
      if (o.arch) {
        for (const z of zs) archPanel(o.lit === false ? R : W, a, b, u, w, z, z + h - w / 2, offOf(z), detail ? 6 : 2)
        continue
      }
      if (!detail) {
        // Low: the storeys in pairs, one bold opening per pair
        for (let k = 0; k < zs.length; k += 2) {
          const z1 = zs[Math.min(k + 1, zs.length - 1)] + h
          panel(litFront ? W : R, a, b, u - w * 0.45, u + w * 0.45, zs[k], z1, offOf(zs[k]))
        }
        continue
      }
      zs.forEach((z, k) => {
        const off = offOf(z), P = litFront && k >= 1 && k <= 3 ? W : R
        if (k === zs.length - 1 && zs.length > 2) {
          archPanel(P, a, b, u - 0.42, 0.66, z, z + h - 0.33, off, 4)
          archPanel(P, a, b, u + 0.42, 0.66, z, z + h - 0.33, off, 4)
        } else {
          panel(P, a, b, u - 0.76, u - 0.08, z, z + h, off)
          panel(P, a, b, u + 0.08, u + 0.76, z, z + h, off)
        }
        relief(S, a, b, u - 0.95, u + 0.95, z - 0.2, z, off + 0.14)
      })
      if (detail && o.pil && i > 0) relief(S, a, b, i * step - 0.25, i * step + 0.25, base + 0.6, o.pil, 0.12)
    }
  }
  /** Windows on the facets of a drum (lathe with n faces from angle a0), on every `every`-th face that looks out. */
  const drumWindows = (c: XY, r: number, n: number, a0: number, zs: number[], h: number, every = 2, w = 1.1, skip0 = 0, P: Part = R) => {
    for (let i = skip0; i < n; i += every) {
      const A: XY = [c[0] + r * Math.cos(a0 + (i / n) * Math.PI * 2), c[1] + r * Math.sin(a0 + (i / n) * Math.PI * 2)]
      const B: XY = [c[0] + r * Math.cos(a0 + ((i + 1) / n) * Math.PI * 2), c[1] + r * Math.sin(a0 + ((i + 1) / n) * Math.PI * 2)]
      const m = lerp2(A, B, 0.5), fw = dist(A, B), ww = Math.min(w, fw - 0.4)
      const d: XY = [(m[0] - c[0]) / dist(m, c), (m[1] - c[1]) / dist(m, c)]
      const probe: XY = [m[0] + d[0] * 0.8, m[1] + d[1] * 0.8]
      if (inBody(probe)) continue
      const base = baseAt(probe, GROUND)
      for (const z of zs) {
        if (z < base + 0.8) continue
        if (detail) archPanel(P, A, B, fw / 2, ww, z, z + h - ww / 2, 0.06, 4)
        else panel(P, A, B, fw / 2 - ww / 2, fw / 2 + ww / 2, z, z + h, 0.06)
      }
    }
  }
  /** A roof of revolution closed underneath (a disc at its foot), so no eave shows its inside. */
  const roofLathe = (p: Part, c: XY, prof: [number, number][], n: number, smooth = false, a0 = 0) =>
    lathe(p, c, [[0, prof[0][1]], ...prof], n, smooth, a0)
  /** A flat outline (u along a→b, z up from z0) extruded `th` back from `f0` in front of the wall line a→b. */
  const slab = (p: Part, a: XY, b: XY, ol: XY[], z0: number, f0: number, th: number) => {
    const l = dist(a, b), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn: XY = [t[1], -t[0]]
    const P = (q: XY, o: number): V3 => [a[0] + t[0] * q[0] + nn[0] * o, a[1] + t[1] * q[0] + nn[1] * o, z0 + q[1]]
    for (const [x, y, z] of triangulate(ol)) { p.tri(P(x, f0), P(y, f0), P(z, f0)); p.tri(P(x, f0 - th), P(z, f0 - th), P(y, f0 - th)) }
    for (let i = 0; i < ol.length; i++) {
      const q0 = ol[i], q1 = ol[(i + 1) % ol.length]
      p.quad(P(q0, f0), P(q0, f0 - th), P(q1, f0 - th), P(q1, f0))
    }
  }
  /**
   * A terrace (or flat roof) with a parapet: outer walls from z0 to the
   * parapet top, the parapet's inner face, its coping, and the top at z.
   */
  const TERR: [XY[], number][] = [[W_TERRACE, W_TERR], [N_TERRACE, N_TERR], [SE_TERRACE, SE_TERR]] // the colonnade is open beneath
  const covered = (p: XY, z: number) => inPoly(p, outer) || nearDrum(p, 0) || inPoly(p, CHAPEL) || TERR.some(([r, zt]) => zt >= z - 0.01 && inPoly(p, r))
  const terrace = (ring0: XY[], z: number, top: Part, z0 = 0, rim = 1.0) => {
    const ring = orient(detail ? ring0 : simplify(ring0, 1.2), true), inner = offset(ring, -0.35)
    capPoly(top, ring, [], z, true)
    if (z0 > 0) capPoly(S, ring, [], z0, false)
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length, a = ring[i], b = ring[j], l = dist(a, b)
      const m = lerp2(a, b, 0.5), pr: XY = [m[0] + (b[1] - a[1]) / l * 0.5, m[1] - (b[0] - a[0]) / l * 0.5]
      // against the castle the parapet would be hidden: the wall stops at the terrace
      const hidden = l > 0.01 && covered(pr, z + rim)
      S.quad(v3(a, z0), v3(b, z0), v3(b, hidden ? z : z + rim), v3(a, hidden ? z : z + rim))
      if (hidden) continue
      S.quad(v3(inner[j], z), v3(inner[i], z), v3(inner[i], z + rim), v3(inner[j], z + rim))
      S.quad(v3(a, z + rim), v3(b, z + rim), v3(inner[j], z + rim), v3(inner[i], z + rim))
      // close the ends of the parapet where it stops next to a hidden edge
      for (const [k, e0, e1] of [[i, (i - 1 + ring.length) % ring.length, i], [j, j, (j + 1) % ring.length]] as [number, number, number][]) {
        const a2 = ring[e0], b2 = ring[e1], l2 = dist(a2, b2)
        if (l2 < 0.01) continue
        const m2 = lerp2(a2, b2, 0.5), p2: XY = [m2[0] + (b2[1] - a2[1]) / l2 * 0.5, m2[1] - (b2[0] - a2[0]) / l2 * 0.5]
        if (!covered(p2, z + rim)) continue
        if (k === i) S.quad(v3(inner[i], z), v3(a, z), v3(a, z + rim), v3(inner[i], z + rim))
        else S.quad(v3(b, z), v3(inner[j], z), v3(inner[j], z + rim), v3(b, z + rim))
      }
    }
  }
  /** A slim turret: stone shaft, slate (or copper) spire, gilded finial. */
  const turret = (c: XY, r: number, z0: number, z1: number, top: number, n = 8, spire: Part = R) => {
    const a0 = Math.PI / n
    if (detail) {
      lathe(S, c, [[0, z0], [r, z0], [r, z1], [r + 0.2, z1], [r + 0.2, z1 + 0.4], [0, z1 + 0.4]], n, false, a0)
      lathe(spire, c, [[r + 0.15, z1 + 0.4], [0, top]], n, false, a0)
    } else {
      lathe(S, c, [[0, z0], [r, z0], [r, z1 + 0.4]], 5, false, a0)
      lathe(spire, c, [[0, z1 + 0.4], [r + 0.15, z1 + 0.4], [0, top + 0.8]], 5, false, a0)
    }
    if (detail) finial(c, top - 0.25, 0.09, 1.2)
  }
  const finial = (c: XY, z: number, r: number, h: number) =>
    detail
      ? lathe(G, c, [[0, z], [r, z], [r, z + h * 0.35], [r * 2.3, z + h * 0.48], [r, z + h * 0.6], [0, z + h]], 6, false)
      : lathe(G, c, [[0, z], [r * 1.8, z], [0, z + h]], 3, false)
  /** A stepped Renaissance gable with a round top on the wall line a→b, front `f0` proud of it, `th` thick. */
  const renGable = (p: Part, a: XY, b: XY, z0: number, h: number, f0 = 0.0, th = 0.5) => {
    const l = dist(a, b), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn: XY = [t[1], -t[0]]
    const w = l
    const rr = w * 0.24
    let ol: XY[] = [[0, 0], [w, 0], [w, h * 0.35], [w * 0.88, h * 0.35], [w * 0.88, h * 0.62], [w * 0.74, h * 0.62], [w * 0.74, h * 0.8]]
    for (let k = 1; k < 8; k++) { const an = (k / 8) * Math.PI; ol.push([w / 2 + rr * Math.cos(an), h * 0.8 + rr * Math.sin(an)]) }
    ol.push([w * 0.26, h * 0.8], [w * 0.26, h * 0.62], [w * 0.12, h * 0.62], [w * 0.12, h * 0.35], [0, h * 0.35])
    // Low: two steps and a pointed top
    if (!detail) ol = [[0, 0], [w, 0], [w, h * 0.4], [w * 0.82, h * 0.4], [w * 0.82, h * 0.72], [w * 0.5, h + rr * 0.6], [w * 0.18, h * 0.72], [w * 0.18, h * 0.4], [0, h * 0.4]]
    const P = (q: XY, o: number): V3 => [a[0] + t[0] * q[0] + nn[0] * o, a[1] + t[1] * q[0] + nn[1] * o, z0 + q[1]]
    for (const [x, y, z] of triangulate(ol)) { p.tri(P(x, f0), P(y, f0), P(z, f0)); p.tri(P(x, f0 - th), P(z, f0 - th), P(y, f0 - th)) }
    for (let i = 1; i < ol.length; i++) {
      const q0 = ol[i], q1 = ol[(i + 1) % ol.length]
      p.quad(P(q0, f0), P(q0, f0 - th), P(q1, f0 - th), P(q1, f0))
    }
    // windows in the lower tiers and finials on the steps
    panel(W, a, b, w * 0.5 - 0.5, w * 0.5 + 0.5, z0 + h * 0.1, z0 + h * 0.3, f0 + 0.06)
    if (detail) {
      panel(W, a, b, w * 0.5 - 0.35, w * 0.5 + 0.35, z0 + h * 0.42, z0 + h * 0.58, f0 + 0.06)
      for (const [u, z] of [[0.2, h * 0.35], [w - 0.2, h * 0.35], [w * 0.12 + 0.2, h * 0.62], [w * 0.88 - 0.2, h * 0.62]] as XY[]) {
        const pc: XY = [a[0] + t[0] * u + nn[0] * (f0 - th / 2), a[1] + t[1] * u + nn[1] * (f0 - th / 2)]
        lathe(p, pc, [[0.2, z0 + z - 0.1], [0.2, z0 + z + 0.5], [0, z0 + z + 1.2]], 4)
      }
      const pc: XY = [a[0] + t[0] * w / 2 + nn[0] * (f0 - th / 2), a[1] + t[1] * w / 2 + nn[1] * (f0 - th / 2)]
      lathe(p, pc, [[0.22, z0 + h * 0.8 + rr - 0.15], [0.22, z0 + h * 0.8 + rr + 0.5], [0, z0 + h * 0.8 + rr + 1.3]], 4)
    }
  }
  /** A parapet `hgt` high standing on the wall line a→b, set 0.35 m in from it. */
  const parapet = (p: Part, a: XY, b: XY, z: number, hgt = 1.0) => {
    const l = dist(a, b), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn: XY = [t[1], -t[0]]
    const Q = (u: number, o: number): XY => [a[0] + t[0] * u + nn[0] * o, a[1] + t[1] * u + nn[1] * o]
    prism(p, [Q(0, -0.35), Q(l, -0.35), Q(l, 0), Q(0, 0)], z, z + hgt, true, false)
  }
  /** A cornice band round a CCW ring: `o` proud, from z0 to z1. */
  const band = (p: Part, ring: XY[], o: number, z0: number, z1: number) => {
    const off = offset(ring, o)
    walls(p, off, z0, z1)
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      p.quad(v3(ring[i], z0), v3(ring[j], z0), v3(off[j], z0), v3(off[i], z0))
      p.quad(v3(ring[i], z1), v3(off[i], z1), v3(off[j], z1), v3(ring[j], z1))
    }
  }

  // ===== Terraces, colonnade and arcade =======================================
  terrace(W_TERRACE, W_TERR, S) // paved promenade along the Burgsee
  terrace(SE_TERRACE, SE_TERR, C) // the lawn terrace before the east front
  terrace(N_TERRACE, N_TERR, C) // lawn
  // the colonnade round the forecourt: open, a terrace on round columns along both sides
  {
    const zc = COLONNADE - 1.4
    terrace(COLON, COLONNADE, S, zc)
    const r = orient(COLON, true), inner = offset(r, -0.6), gap = detail ? 3.2 : 10.0
    for (let i = 0; i < r.length; i++) {
      const a = inner[i], b = inner[(i + 1) % r.length], l = dist(a, b)
      if (l < 2.2) continue
      const k = Math.max(1, Math.round(l / gap))
      for (let j = 0; j <= k; j++) {
        if (j === k && dist(r[(i + 1) % r.length], r[(i + 2) % r.length]) >= 2.2) continue // the next edge starts there
        const c = lerp2(a, b, j / k)
        lathe(S, c, detail ? [[0.32, 0], [0.32, zc + 0.02], [0, zc + 0.02]] : [[0.36, 0], [0.36, zc + 0.02]], detail ? 8 : 4, detail, Math.PI / 4)
      }
    }
  }
  // the open arcade (loggia) in front of the main front: columns, ceiling, end walls; the front is its back wall
  {
    const zc = LOGGIA - 1.2
    terrace(LOGGIA_RING, LOGGIA, S, zc)
    const ncol = detail ? 6 : 5
    for (let k = 0; k < ncol; k++) {
      const uu = 1.2 + ((fl - 2.4) * k) / (ncol - 1)
      const c: XY = [FA[0] + ft[0] * uu + fn[0] * 3.2, FA[1] + ft[1] * uu + fn[1] * 3.2]
      lathe(S, c, [[0.42, -0.0], [0.42, zc + 0.05], [0, zc + 0.05]], detail ? 10 : 6, true)
    }
    for (const uu of [0.0, fl - 0.5]) box(S, [FA[0] + ft[0] * (uu + 0.25) + fn[0] * 1.8, FA[1] + ft[1] * (uu + 0.25) + fn[1] * 1.8], fn, 1.8, 0.25, 0, zc + 0.05)
    for (const uu of [fl * 0.3, fl * 0.5, fl * 0.7]) panel(T, FB, FA, fl - uu - 0.9, fl - uu + 0.9, GROUND, GROUND + 4.2, 0.06)
  }
  // the pavilion on the north terrace (OSM way/209742732): octagon under a slate pyramid
  {
    const c: XY = [35.3, 54.7]
    lathe(S, c, [[2.4, 0], [2.4, 11.0], [2.6, 11.0], [2.6, 11.4], [0, 11.4]], 8, false, Math.PI / 8)
    roofLathe(R, c, [[2.75, 11.4], [0, 13.8]], 8, false, Math.PI / 8)
    finial(c, 13.6, 0.08, 1.0)
    if (detail) drumWindows(c, 2.4, 8, Math.PI / 8, [8.2], 2.2, 2, 1.1, 1)
  }

  // ===== The ring of wings ===================================================
  // the cross roofs ending in terracotta gables: east wing (OSM ways 209742794, -740, -785), south-east wing (209742748, -757, -767)
  const eGables: XY[][] = [
    [[44.5, -8.6], [45.0, -3.3], [26.9, -1.3], [26.1, -6.6]],
    [[45.2, -1.4], [45.6, 3.7], [30.2, 5.3], [29.6, 0.1]],
    [[45.8, 5.5], [46.2, 10.4], [31.1, 12.5], [30.6, 7.3]],
  ]
  const seGables: XY[][] = [
    [[23.2, -29.4], [26.7, -26.5], [20.0, -18.3], [16.4, -21.2]],
    [[6.7, -29.2], [11.4, -25.3], [18.2, -33.6], [13.4, -37.5]],
    [[-2.3, -36.5], [1.1, -33.7], [8.0, -42.1], [4.6, -44.9]],
  ]
  walls(S, outer, 0, H)
  walls(S, courtUp, 0, H)
  capPoly(R, outer, [courtUp], H, true)
  for (const g of [galN, galE]) prism(S, g, 0, GAL_NE, true)
  for (const g of [galW, galS]) prism(S, g, 0, GAL_SW, true)
  // the east (garden) front: terracotta upper storeys between the big tower and the chapel
  const eFace: [XY, XY][] = []
  for (let i = 0; i < outer.length; i++) {
    const a = outer[i], b = outer[(i + 1) % outer.length]
    if (a[0] > 44 && b[0] > 44 && a[1] > -9 && b[1] < 10.5) eFace.push([a, b])
  }
  for (const [a, b] of eFace) relief(T, a, b, 0.0, dist(a, b), 19.2, detail ? H - 0.7 : H, 0.15, true, 0.0)
  const eOff = (z: number) => (z + 2.0 > 19.2 ? 0.22 : 0.06)
  // windows: outer fronts, courtyard fronts, galleries
  for (let i = 0; i < outer.length; i++) {
    const a = outer[i], b = outer[(i + 1) % outer.length]
    const onE = eFace.some(([p, q]) => p === a && q === b)
    windowRow(a, b, { dflt: GROUND, top: H, off: onE ? eOff : undefined, bay: detail ? 3.8 : 7.2, w: detail ? 1.5 : 2.6, pil: onE ? 19.0 : H - 0.75 })
  }
  // Low: the courtyard fronts stay plain (seen from above they are mostly hidden)
  if (detail) for (let i = 0; i < courtUp.length; i++) windowRow(courtUp[i], courtUp[(i + 1) % courtUp.length], { dflt: COURT, top: H, bay: 3.8, lit: false })
  if (detail) for (const g of [galN, galE, galW, galS]) {
    const r = orient(g, true), top = g === galN || g === galE ? GAL_NE : GAL_SW
    for (let i = 0; i < r.length; i++) windowRow(r[i], r[(i + 1) % r.length], { dflt: COURT, top, bay: 3.4, w: 1.9, storey: 5.2, first: 1.2, h: 3.4, arch: true, lit: false })
  }
  // cornice and balustrade on the main cornice (High)
  if (detail) {
    band(S, outer, 0.35, H - 0.7, H)
    band(S, outer, 0.12, 9.0, 9.35)
    band(S, outer, 0.12, 18.6, 18.95)
    for (let i = 0; i < outer.length; i++) {
      const a = outer[i], b = outer[(i + 1) % outer.length]
      if (dist(a, b) < 0.6 || nearDrum(lerp2(a, b, 0.5), 0.1)) continue
      const m = lerp2(a, b, 0.5), l = dist(a, b), inward: XY = [m[0] - (b[1] - a[1]) / l * 0.3, m[1] + (b[0] - a[0]) / l * 0.3]
      if ([...eGables, ...seGables].some((q) => inPoly(inward, q))) continue
      parapet(S, a, b, H, 1.1)
    }
  }

  /** Dormers along the outer eaves of a steep hipped roof (High): stone front with a window, small gabled slate roof. */
  const dormers = (q0: XY[], zE: number, spacing: number, inset = 1.2) => {
    if (!detail) return
    const q = orient(q0, true)
    for (let i = 0; i < q.length; i++) {
      const a = q[i], b = q[(i + 1) % q.length], l = dist(a, b)
      const t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn: XY = [t[1], -t[0]]
      const m = lerp2(a, b, 0.5)
      if (inBody([m[0] + nn[0] * 1.2, m[1] + nn[1] * 1.2]) || l < 5) continue
      const n = Math.max(1, Math.floor((l - 3) / spacing))
      const at = (u: number, o: number): XY => [a[0] + t[0] * u + nn[0] * o, a[1] + t[1] * u + nn[1] * o]
      for (let k = 0; k < n; k++) {
        const u = l / 2 + (k - (n - 1) / 2) * spacing
        if (nearDrum(at(u, 0), 1.2)) continue
        if (u < inset + 3.8 || u > l - inset - 3.8) continue // it would come out through the hip
        const z1 = zE + 2.6
        const f0 = at(u - 0.8, -inset), f1 = at(u + 0.8, -inset), b0 = at(u - 0.8, -inset - 2.6), b1 = at(u + 0.8, -inset - 2.6)
        prism(S, [f0, f1, b1, b0], zE, z1, false)
        S.tri(v3(f0, z1), v3(f1, z1), v3(at(u, -inset), z1 + 1.0))
        const A = v3(at(u - 0.95, -inset + 0.15), z1 - 0.08), B = v3(at(u, -inset + 0.15), z1 + 1.06)
        const C = v3(at(u, -inset - 2.6), z1 + 1.06), D = v3(at(u - 0.95, -inset - 2.6), z1 - 0.08)
        R.quad(A, B, C, D)
        const A2 = v3(at(u + 0.95, -inset + 0.15), z1 - 0.08), D2 = v3(at(u + 0.95, -inset - 2.6), z1 - 0.08)
        R.quad(D2, C, B, A2)
        // undersides, seen from nowhere outside but closing the dormer to the roof
        R.quad(D, C, B, A)
        R.quad(A2, B, C, D2)
        S.tri(v3(f0, z1), v3(at(u, -inset), z1 + 1.0), v3(f1, z1))
        archPanel(W, a, b, u, 0.9, zE + 0.5, zE + 1.9, -inset + 0.06, 4)
      }
    }
  }
  // ----- Roofs over the wings -----
  const ov = detail ? -0.55 : 0.3 // High: the roofs start behind the balustrade
  // West wing, the Burgsee front: three pavilions under steep hipped slate roofs.
  const wWing: [XY[], number][] = [
    [[[-41.1, -15.8], [-38.6, -4.7], [-23.3, -8.2], [-25.9, -19.3]], 38],
    [[[-38.6, -4.7], [-36.2, 8.0], [-20.5, 4.4], [-23.3, -8.2]], 40],
    [[[-36.2, 8.0], [-33.7, 21.2], [-19.0, 17.6], [-20.5, 4.4]], 38],
  ]
  for (const [q, top] of wWing) { hipRoof(R, q, H, top, 99, ov); dormers(q, H, 3.0) }
  // South-west wing: a big hipped roof with a flat top (DOM1 is flat at 39 m).
  hipRoof(R, [[-33.6, -30.0], [-26.1, -17.8], [0.0, -33.7], [-7.4, -46.0]], H, 39, 5.0, ov)
  dormers([[-33.6, -30.0], [-26.1, -17.8], [0.0, -33.7], [-7.4, -46.0]], H, 3.0)
  // The main front: a storey higher behind its balustrade (DOM1 33 m); flat roof between it and the dome at the cornice.
  prism(S, FRONT_BLOCK, H, 33, true, false, R)
  {
    const r = orient(FRONT_BLOCK, true)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      windowRow(a, b, { dflt: H, top: 33, base: H, first: 0.9, storey: 9, h: 2.4, bay: 3.4, w: 1.3 })
      if (detail && dist(a, b) > 0.6) parapet(S, a, b, 33, 1.0)
    }
    // two gables flanking the frontispiece on the main front's attic
    for (const uu of [2.6, fl - 2.6]) {
      const g0: XY = [FA[0] + ft[0] * (uu - 1.6), FA[1] + ft[1] * (uu - 1.6)], g1: XY = [FA[0] + ft[0] * (uu + 1.6), FA[1] + ft[1] * (uu + 1.6)]
      if (detail) renGable(S, g1, g0, 33, 5.0, 0.0, 0.6)
      else slab(S, g1, g0, [[0, 0], [3.2, 0], [3.2, 2.4], [1.6, 5.2], [0, 2.4]], 33, 0.0, 0.7)
    }
  }
  // North wing: the west part and the pavilion (OSM way/209742795) under hipped roofs (DOM1 33-36 m).
  hipRoof(R, [[-8.6, 22.5], [-6.0, 39.2], [3.0, 37.2], [2.9, 19.9], [-3.2, 21.0]], H, 36, 99, ov)
  hipRoof(R, [[2.9, 19.9], [5.0, 36.0], [21.2, 34.6], [21.6, 16.8]], H, 36.5, 99, ov)
  dormers([[2.9, 19.9], [5.0, 36.0], [21.2, 34.6], [21.6, 16.8]], H, 3.6)
  // North wing east of it: a low hipped roof (DOM1 28-31 m).
  hipRoof(R, [[21.6, 16.8], [21.6, 30.8], [38.9, 29.8], [40.1, 25.6], [39.4, 11.5]], H, 31, 99, ov)
  // East wing: a low hipped roof, crossed by three gabled roofs (OSM ways 209742794, -740, -785) with terracotta gables.
  hipRoof(R, [[29.7, -1.4], [44.4, -9.6], [45.6, 9.6], [31.5, 13.8]], H, 31, 99, 0.3)
  for (const q of eGables) {
    gableRoof(R, T, q, H, 33.2)
    renGable(T, q[0], q[1], H, 7.2, 0.15, 0.5)
  }
  // South-east wing: three cross gables (OSM ways 209742748, -757, -767) with terracotta gables, low roof between.
  hipRoof(R, [[3.6, -45.7], [29.9, -27.4], [22.7, -12.0], [-0.4, -24.2]], H, 31, 99, ov)
  for (const q of seGables) {
    gableRoof(R, T, q, H, 34.0, 0.25, S)
    const r = orient(q, true)
    // the gable end on the outer (south-east) face
    let best = 0
    for (let i = 0; i < 4; i++) {
      const m = lerp2(r[i], r[(i + 1) % 4], 0.5), l = dist(r[i], r[(i + 1) % 4])
      const nn: XY = [(r[(i + 1) % 4][1] - r[i][1]) / l, -(r[(i + 1) % 4][0] - r[i][0]) / l]
      if (!inPoly([m[0] + nn[0], m[1] + nn[1]], outer)) best = i
    }
    renGable(T, r[best], r[(best + 1) % 4], H, 7.0, 0.0, 0.5)
  }

  // Dormer gables crowning the city-side and Burgsee fronts (bridge photo, west aerial):
  // stepped and round-topped stone gables standing on the cornice, about one per two bays.
  {
    const isFront = (p: XY) => inPoly(p, FRONT_BLOCK)
    for (let i = 0; i < outer.length; i++) {
      const a = outer[i], b = outer[(i + 1) % outer.length], l = dist(a, b)
      if (l < 4.5) continue
      const t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nn: XY = [t[1], -t[0]]
      if (!(facesFront(nn) || nn[1] > 0.7)) continue // west, north-west and north fronts
      const k = Math.max(1, Math.round(l / 6.4)), step = l / k
      for (let j = 0; j < k; j++) {
        const u = (j + 0.5) * step, gw = Math.min(4.0, step - 1.2)
        const p: XY = [a[0] + t[0] * u, a[1] + t[1] * u]
        if (nearDrum(p, gw / 2 + 0.4) || isFront([p[0] - nn[0] * 0.8, p[1] - nn[1] * 0.8])) continue
        if ([...eGables, ...seGables].some((q) => inPoly([p[0] - nn[0] * 0.5, p[1] - nn[1] * 0.5], q))) continue
        const g0: XY = [p[0] - t[0] * gw / 2, p[1] - t[1] * gw / 2], g1: XY = [p[0] + t[0] * gw / 2, p[1] + t[1] * gw / 2]
        if (detail) renGable(S, g0, g1, H, 6.2, 0.0, 0.7)
        else {
          slab(S, g0, g1, [[0, 0], [gw, 0], [gw, 3.2], [gw * 0.5, 6.6], [0, 3.2]], H, 0.0, 0.8)
          panel(W, g0, g1, gw / 2 - 0.45, gw / 2 + 0.45, H + 0.7, H + 2.4, 0.06)
        }
      }
    }
  }

  // ===== The towers ==========================================================
  /**
   * The four corner towers (bridge and garden photos): the round drum of the
   * OSM footprint to the gallery, a slimmer upper stage, then a tall needle
   * of slate with a small lantern, a slate bell and a gilded finial.
   */
  const cornerTower = (c: XY, n: number) => {
    const rD = 5.0, rG = 5.4, rU = 3.8
    lathe(S, c, detail ? [[rD, 0], [rD, 28.3], [rG, 28.3], [rG, 29.5], [rU, 29.5], [rU, 35.6], [4.15, 35.6], [4.15, 36.2], [0, 36.2]] : [[rD, 0], [rD, 28.3], [rG, 28.3], [rG, 29.5], [rU, 29.5], [rU, 36.2], [0, 36.2]], n, true)
    if (detail) {
      for (const z of [9.0, 18.6]) lathe(S, c, [[rD, z], [rD + 0.15, z], [rD + 0.15, z + 0.35], [rD, z + 0.35]], n, true)
      lathe(S, c, [[rG - 0.05, 29.5], [rG - 0.05, 30.5], [rG - 0.3, 30.5], [rG - 0.3, 29.5]], n, true)
      // small pinnacles round the gallery
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + 0.3
        lathe(S, [c[0] + Math.cos(a) * (rG - 0.3), c[1] + Math.sin(a) * (rG - 0.3)], [[0.2, 30.4], [0.2, 31.6], [0, 33.2]], 4)
      }
    }
    drumWindows(c, rD, n, 0, detail ? [5.0, 10.0, 14.6, 19.8, 24.2] : [15.0], detail ? 2.6 : 5.0, 2, 1.4)
    if (detail) drumWindows(c, rU, n, 0, [31.0], 3.2, 2, 1.0, 1)
    roofLathe(R, c, detail ? [[4.2, 36.2], [3.6, 37.3], [2.0, 42.5], [0.62, 48.6], [0, 48.9]] : [[4.2, 36.2], [3.4, 37.6], [0.6, 48.6], [0, 48.9]], n, true)
    lathe(S, c, [[0.55, 48.3], [0.55, 50.4], [0.75, 50.4], [0.75, 50.7], [0, 50.7]], detail ? 8 : 6)
    if (detail) drumWindows(c, 0.55, 8, 0, [48.8], 1.3, 2, 0.35, 0)
    roofLathe(R, c, detail ? [[0.72, 50.7], [0.6, 51.5], [0.28, 52.2], [0.12, 53.2], [0, 53.6]] : [[0.72, 50.7], [0.3, 52.2], [0, 53.6]], detail ? 8 : 5, true)
    finial(c, 53.4, 0.08, 1.8)
  }
  cornerTower([-31.5, 27.0], detail ? 20 : 8)
  cornerTower([-13.4, 43.0], detail ? 20 : 8)
  cornerTower([-40.9, -22.6], detail ? 20 : 8)
  cornerTower([-1.1, -49.2], detail ? 20 : 8)

  // The big tower on the garden side (east), the tallest (garden photo, aerials):
  // an octagonal shaft with string courses, a corbelled gallery with four
  // corner bartizans, an octagonal belfry stage, a slate bell roof, an open
  // lantern and a tall needle.
  {
    const c: XY = [39.3, -15.2], n = 8, a0 = Math.PI / 8, R0 = 5.85, RG = 6.0, RU = 4.7
    lathe(S, c, [[R0, 0], [R0, 42.6], [RG, 44.2], [RG, 46.0], [RU, 46.0], [RU, 52.6], [RU + 0.35, 52.6], [RU + 0.35, 53.2], [0, 53.2]], n, false, a0)
    if (detail) {
      for (const z of [9.0, 18.6, 28.0, 37.5]) lathe(S, c, [[R0, z], [R0 + 0.18, z], [R0 + 0.18, z + 0.4], [R0, z + 0.4]], n, false, a0)
      lathe(S, c, [[RG, 46.0], [RG, 47.1], [RG - 0.3, 47.1], [RG - 0.3, 46.0]], n, false, a0) // gallery parapet
    }
    // the corner bartizans of the gallery, on the diagonal faces
    for (let k = 0; k < 4; k++) {
      const an = Math.PI / 4 + (k * Math.PI) / 2
      turret([c[0] + Math.cos(an) * 5.4, c[1] + Math.sin(an) * 5.4], 0.9, 41.5, 48.6, 53.6)
    }
    drumWindows(c, R0, n, a0, detail ? [10.6, 15.0, 20.0, 24.4, 30.0, 34.6, 39.0] : [20.0, 34.6], detail ? 2.6 : 3.4, 2, 1.6)
    drumWindows(c, RU, n, a0, [47.4], 3.8, detail ? 1 : 2, 1.4, 0, detail ? W : R) // the belfry openings, all round
    roofLathe(R, c, detail ? [[RU + 0.45, 53.2], [4.4, 54.0], [3.2, 55.4], [2.2, 57.2], [1.75, 58.8]] : [[RU + 0.45, 53.2], [3.0, 55.6], [1.75, 58.8]], n, false, a0)
    lathe(S, c, [[1.6, 58.6], [1.6, 62.2], [1.9, 62.2], [1.9, 62.7], [0, 62.7]], n, false, a0)
    if (detail) drumWindows(c, 1.6, n, a0, [59.2], 2.4, 1, 0.8)
    roofLathe(R, c, detail ? [[1.85, 62.7], [1.3, 63.8], [0.55, 65.2], [0.35, 66.6], [0.12, 71.5], [0, 73.0]] : [[1.85, 62.7], [0.5, 65.4], [0.3, 66.6], [0, 73.0]], n, false, a0)
    finial(c, 72.8, 0.1, 2.2)
  }

  // The courtyard tower with the green dome (west side of the courtyard).
  {
    const c: XY = [-18.9, -12.5], n = detail ? 16 : 10
    lathe(S, c, [[5.4, 0], [5.4, H + 0.6], [0, H + 0.6]], n, true)
    drumWindows(c, 5.4, n, 0, detail ? [5.0, 9.6, 14.2, 18.8, 23.4] : [23.4], 2.6, 2, 1.2)
    lathe(S, c, [[3.9, H + 0.6], [3.9, 35.4], [4.25, 35.4], [4.25, 36.0], [0, 36.0]], n, true)
    drumWindows(c, 3.9, n, 0, [30.4], 3.0, 2, 1.0, 1)
    roofLathe(C, c, [[3.95, 36.0], [3.85, 37.0], [3.4, 38.2], [2.5, 39.2], [1.2, 39.8], [0, 39.95]], n, true)
    lathe(S, c, [[0.8, 39.8], [0.8, 41.0], [0, 41.0]], 6)
    roofLathe(G, c, [[0.85, 41.0], [0.5, 41.6], [0, 42.3]], 6, true)
    finial(c, 42.1, 0.07, 0.9)
  }
  // The south courtyard turret: slender, slate spire (DOM1 peak 84 m a.s.l.).
  {
    const c: XY = [3.1, -25.4], n = detail ? 12 : 8
    lathe(S, c, [[2.6, 0], [2.6, 33.0], [2.85, 33.0], [2.85, 33.6], [0, 33.6]], n, true)
    drumWindows(c, 2.6, n, 0, [29.6], 2.4, 2, 0.9)
    roofLathe(R, c, [[2.85, 33.6], [0, 46.5]], n, false)
    finial(c, 46.3, 0.1, 1.5)
  }
  // The north-east corner turret (DOM1 peak 78 m a.s.l.; the spire reads low in DOM1).
  {
    const c: XY = [39.8, 27.6], n = detail ? 12 : 8
    lathe(S, c, [[2.4, 0], [2.4, 31.0], [2.65, 31.0], [2.65, 31.5], [0, 31.5]], n, true)
    drumWindows(c, 2.4, n, 0, detail ? [10.6, 15.2, 20.0, 24.4, 28.2] : [24.4], 2.3, 2, 0.9)
    roofLathe(R, c, [[2.7, 31.5], [0, 44.5]], n, false)
    finial(c, 44.3, 0.1, 1.4)
  }

  // ===== The gilded main dome over the city-side front =======================
  {
    const c: XY = [-9.6, 21.3], n = detail ? 28 : 14
    lathe(S, c, [[6.0, 0], [6.0, 35.8], [6.45, 35.8], [6.45, 36.6], [5.6, 36.6], [5.6, 41.6], [5.95, 41.6], [5.95, 42.2], [0, 42.2]], n, true)
    drumWindows(c, 6.0, n, 0, [29.6], 3.6, 2, 1.4, 0, W)
    const prof: [number, number][] = []
    const seg = detail ? 12 : 5
    for (let k = 0; k < seg; k++) {
      const t = (k / seg) * (Math.PI / 2)
      prof.push([5.75 * Math.cos(t), 42.2 + 6.4 * Math.sin(t)])
    }
    prof.push([1.25, 48.5], [0, 48.5])
    lathe(G, c, prof, n, true)
    if (detail) {
      // dark ribs over the gilding, standing proud of it
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + Math.PI / 16
        const d: XY = [Math.cos(a), Math.sin(a)], tt: XY = [-d[1], d[0]]
        for (let j = 0; j < 6; j++) {
          const t0 = (j / 6) * (Math.PI / 2) * 0.93, t1 = ((j + 1) / 6) * (Math.PI / 2) * 0.93
          const P = (t: number, side: number, lift: number): V3 => {
            const r = 5.75 * Math.cos(t) + lift * Math.cos(t), z = 42.2 + 6.4 * Math.sin(t) + lift * Math.sin(t) * 0.9
            return [c[0] + d[0] * r + tt[0] * side, c[1] + d[1] * r + tt[1] * side, z]
          }
          R.quad(P(t0, -0.16, 0.12), P(t0, 0.16, 0.12), P(t1, 0.16, 0.12), P(t1, -0.16, 0.12))
          R.quad(P(t0, -0.16, -0.05), P(t0, -0.16, 0.12), P(t1, -0.16, 0.12), P(t1, -0.16, -0.05))
          R.quad(P(t0, 0.16, 0.12), P(t0, 0.16, -0.05), P(t1, 0.16, -0.05), P(t1, 0.16, 0.12))
        }
      }
    }
    lathe(S, c, [[1.25, 48.45], [1.25, 51.2], [1.5, 51.2], [1.5, 51.6], [0, 51.6]], detail ? 10 : 8)
    drumWindows(c, 1.25, detail ? 10 : 8, 0, [48.9], 1.9, 2, 0.6, 0, W)
    lathe(G, c, detail ? [[1.3, 51.6], [0.8, 52.5], [0.35, 52.9], [0.35, 53.3], [0, 53.3]] : [[1.3, 51.6], [0.35, 52.9], [0, 53.3]], detail ? 8 : 6, true)
    // St Michael: a robed figure with raised wings
    roofLathe(G, c, detail ? [[0.45, 53.25], [0.38, 54.6], [0.25, 55.3], [0.18, 55.6], [0, 55.9]] : [[0.45, 53.25], [0.3, 55.0], [0, 55.9]], detail ? 6 : 4)
    for (const s of [-1, 1]) {
      const a: XY = [c[0] + s * 0.3, c[1] - 0.1]
      const ol: XY[] = s > 0 ? [[0, 54.3], [0.9, 54.9], [0.7, 56.2], [0, 55.2]] : [[0, 54.3], [0, 55.2], [-0.7, 56.2], [-0.9, 54.9]]
      slab(G, [a[0], a[1]], [a[0] + 1, a[1]], ol.map(([x, z]) => [x, z - 54.3] as XY), 54.3, 0.05, 0.1)
    }
    for (let k = 0; k < n; k += detail ? 2 : 3) {
      const a = ((k + 0.5) / n) * Math.PI * 2
      const ap = 5.6 * Math.cos(Math.PI / n)
      const d: XY = [Math.cos(a), Math.sin(a)], tt: XY = [-d[1], d[0]]
      const p0: XY = [c[0] + d[0] * ap - tt[0] * 0.7, c[1] + d[1] * ap - tt[1] * 0.7]
      const p1: XY = [c[0] + d[0] * ap + tt[0] * 0.7, c[1] + d[1] * ap + tt[1] * 0.7]
      archPanel(W, p0, p1, 0.7, 1.0, 37.6, 40.2, 0.06, detail ? 6 : 3)
    }
  }
  // the frontispiece of the main front: the great niche with the equestrian statue of Niklot
  {
    const u = fl / 2
    archPanel(W, FB, FA, fl - u, 4.4, 21.0, 27.6, 0.06, detail ? 10 : 5)
    const Q = (uu: number, o: number): XY => [FA[0] + ft[0] * uu + fn[0] * o, FA[1] + ft[1] * uu + fn[1] * o]
    prism(S, [Q(u - 1.4, -0.05), Q(u + 1.4, -0.05), Q(u + 1.4, 1.2), Q(u - 1.4, 1.2)], 20.6, 21.3, true, true) // plinth
    prism(S, [Q(u - 1.1, 0.1), Q(u + 1.1, 0.1), Q(u + 1.1, 0.9), Q(u - 1.1, 0.9)], 21.3, 23.5, true, false) // horse
    prism(S, [Q(u - 0.3, 0.2), Q(u + 0.3, 0.2), Q(u + 0.3, 0.8), Q(u - 0.3, 0.8)], 23.5, 25.3, true, false) // rider
    // the frontispiece's top: a stepped, round-topped gable over the niche, pinnacles and statues
    renGable(S, Q(u + 3.4, 0), Q(u - 3.4, 0), 33, 4.8, 0.0, 0.6)
    for (const uu of [0.6, fl - 0.6, u - 3.2, u + 3.2]) lathe(S, Q(uu, -0.3), [[0.28, 32.8], [0.28, 34.4], [0, 36.6]], 4)
    if (detail) for (const uu of [1.7, 3.2, fl - 3.2, fl - 1.7]) lathe(S, Q(uu, -0.2), [[0, 33.9], [0.3, 33.9], [0.3, 35.3], [0.18, 35.5], [0, 35.8]], 6)
    // the niche's frame
    if (detail) {
      relief(S, FB, FA, fl - u - 2.6, fl - u - 2.2, 20.4, 26.0, 0.25)
      relief(S, FB, FA, fl - u + 2.2, fl - u + 2.6, 20.4, 26.0, 0.25)
    }
  }

  // ===== The chapel (Schlosskirche) at the north-east corner ==================
  // Light Gothic sandstone in the photos: drawn in the facade stone (six materials).
  {
    prism(S, CHAPEL, 0, 17.0, true, false, R)
    for (const p of [[47.3, 13.4], [49.6, 16.0], [50.8, 18.4], [50.6, 21.2], [48.2, 24.2]] as XY[]) {
      lathe(S, p, detail ? [[0.55, 0], [0.55, 19.0], [0.32, 19.0], [0.0, 24.5]] : [[0.55, 0], [0.55, 19.0], [0.0, 24.5]], 4, false, Math.PI / 4)
    }
    const r = orient(CHAPEL, true)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], l = dist(a, b)
      const m = lerp2(a, b, 0.5), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
      if (inPoly([m[0] + nn[0], m[1] + nn[1]], outer) || l < 2) continue
      const ww = Math.min(1.9, l - 1.4)
      // tall pointed window
      const segs = detail ? 5 : 2, hw = ww / 2, zs = 13.2
      const ol: XY[] = [[l / 2 - hw, 5.4], [l / 2 + hw, 5.4], [l / 2 + hw, zs]]
      for (let k = 1; k <= segs; k++) { const an = (k / segs) * (Math.PI / 3); ol.push([l / 2 - hw + ww * Math.cos(an), zs + ww * Math.sin(an)]) }
      for (let k = 1; k < segs; k++) { const an = Math.PI / 3 - (k / segs) * (Math.PI / 3); ol.push([l / 2 + hw - ww * Math.cos(an), zs + ww * Math.sin(an)]) }
      ol.push([l / 2 - hw, zs])
      const P = (q: XY): V3 => [a[0] + (b[0] - a[0]) * q[0] / l + nn[0] * 0.06, a[1] + (b[1] - a[1]) * q[0] / l + nn[1] * 0.06, q[1]]
      for (const [x, y, z] of triangulate(ol)) W.tri(P(x), P(y), P(z))
      // the wimperg (pointed gable) over it
      slab(S, a, b, [[l / 2 - hw - 0.45, 16.2], [l / 2 + hw + 0.45, 16.2], [l / 2, 20.4]], 0, 0.3, 0.5)
      if (detail) {
        // tracery: a mullion and a transom, bold bars standing proud of the glass
        relief(S, a, b, l / 2 - 0.09, l / 2 + 0.09, 5.4, zs + ww * 0.8, 0.2)
        relief(S, a, b, l / 2 - hw, l / 2 + hw, 10.6, 10.8, 0.2)
        parapet(S, a, b, 17.0, 0.9)
      }
    }
  }
  // the green-spired turret where the chapel meets the east front
  {
    const c: XY = [46.0, 12.2]
    lathe(S, c, [[2.3, 0], [2.3, 25.4], [2.55, 25.4], [2.55, 26.2], [0, 26.2]], detail ? 12 : 8, true)
    drumWindows(c, 2.3, detail ? 12 : 8, 0, [19.0, 22.4], 1.8, 2, 0.7)
    roofLathe(C, c, [[2.45, 26.2], [2.2, 26.8], [0.35, 35.2], [0, 35.6]], detail ? 12 : 8, true)
    finial(c, 35.4, 0.12, 1.8)
  }
  // the gilded onion lantern over the chapel's west end
  {
    const c: XY = [41.6, 21.8], n = 8
    lathe(S, c, [[1.9, 16.5], [1.9, 30.0], [2.1, 30.0], [2.1, 30.4], [1.6, 30.4], [1.6, 33.2], [1.85, 33.2], [1.85, 33.6], [0, 33.6]], n, false, Math.PI / 8)
    drumWindows(c, 1.6, n, Math.PI / 8, [30.6], 2.2, 1, 0.8)
    roofLathe(G, c, detail ? [[1.45, 33.6], [1.75, 34.4], [1.6, 35.4], [0.9, 36.6], [0.3, 37.4], [0.15, 38.6], [0, 39.6]] : [[1.45, 33.6], [1.75, 34.6], [0.9, 36.6], [0, 39.6]], n, true, Math.PI / 8)
  }
  // slim turrets on the roofs (positions from the photos, estimated)
  turret([-40.2, -4.0], 0.9, 22.0, 31.0, 37.0)
  turret([-38.3, 4.0], 0.9, 22.0, 31.0, 37.0)
  turret([-19.4, 17.9], 1.0, 26.0, 33.0, 38.5)
  turret([-6.4, 39.6], 1.0, 26.0, 33.0, 38.5)
  turret([0.0, 37.3], 1.1, 26.0, 33.5, 37.6, 8, G)
  turret([21.4, 32.5], 0.9, 26.0, 31.5, 36.0)
  turret([-24.4, 27.2], 0.9, 30.0, 35.0, 39.0)
  // the turrets flanking the dome
  turret([-3.6, 26.4], 1.0, 26.0, 36.0, 42.5)
  turret([-15.0, 15.6], 1.0, 26.0, 36.0, 42.5)
  turret([-16.2, 29.3], 0.8, 33.0, 37.0, 41.0, 8, G)
  turret([-7.9, 36.9], 0.8, 33.0, 37.0, 41.0, 8, G)

  return M
}

// ===== Write =================================================================
function write(detail: boolean) {
  const M = build(detail)
  // Heights above were measured from 39.7 m a.s.l.; the map puts y = 0 at
  // 38.3 m (0.3 m under the lowest ground under the terraces, at the lake).
  // Raise everything but the footing by the difference; walls run down to 0.
  for (const part of Object.values(M)) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 0.001) part.pos[i] += LIFT
  const parts = [
    { part: M.S, material: MAT.stone },
    { part: M.R, material: MAT.slate },
    { part: M.W, material: MAT.window },
    { part: M.G, material: MAT.gold },
    { part: M.T, material: MAT.terra },
    { part: M.C, material: MAT.green },
  ].filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const name = detail ? 'schwerin-schloss.detail' : 'schwerin-schloss'
  const glb = writeGlb(name, parts)
  writeFileSync(join(import.meta.dir, '..', 'models', `${name}.glb`), glb)
  console.log(`${name}: ${tris} triangles, ${glb.length} bytes`, parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', '))
}

if (import.meta.main) {
  write(false)
  write(true)
}
