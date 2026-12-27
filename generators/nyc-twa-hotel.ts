/**
 * TWA Hotel's two hotel towers (the Saarinen Wing, north, and the Hughes Wing, south), JFK
 * Airport, Queens (2019) — original procedural geometry, CC0-1.0.
 * bun generators/nyc-twa-hotel.ts writes models/nyc-twa-hotel.glb (low) and .detail.glb
 * (detail) from one builder.
 *
 * The 1962 TWA Flight Center between them and the airliner are their own models
 * (nyc-twa-flight-center, nyc-twa-hotel-connie). Anchor (the centre of the towers' bounding
 * box) and bearing −3.5° as before. Map frame: x east, y north, z up, metres.
 *
 * Identity (from the photos below):
 *  1. Two crescents round the back of the Flight Center, seven storeys.     (hw1, sw1, aerials)
 *  2. Curtain walls of near-black glass between thin bronze fins, a pane a storey.   (sw2, hw1)
 *  3. Blank walls of ribbed pale concrete at both ends, only just over the glass.  (hw1, sw1, fc64)
 *  4. On the south roof the pool deck: the long blue pool, the bar under its red roof and a
 *     white plant box at each end; on the north roof the hotel's own power plant.   (aerials)
 *
 * Signs: neither tower carries a name, letters or a logo on any side the photos show (hw1, sw1,
 * sw2, van, fc09, fc64, night1), so there is nothing to letter. The TWA signs of the site stand
 * on the Flight Center's roof and at its drive, and are drawn in that model.
 *
 * MEASURED
 * - Plan: OSM way/736809349 (north) and way/736827874 (south), used as drawn; they match the NYS
 *   orthophotos of 2022 and 2024.
 * - Height: 21.1 m to the top of the glass, from fc09 through a camera fitted to eight points of
 *   the Flight Center known from lidar (the two towers give 21.3 and 21.0 m; the fit is good to
 *   about 0.7 m). The model before this one estimated 22.5 m. The end walls stand 0.7 m over the
 *   glass (sw1, fc64), not 2.5 m; the plant boxes about 3 m (fc09, hw1).
 * - Roofs: pool, red roof and plant traced from the 2024 orthophoto.
 * PUBLISHED: seven storeys; curtain wall panels 2.9 m tall (Wikipedia, "TWA Hotel").
 * ESTIMATED: the ground storey (1.7 m of glass over the planting, then six panels and a 2 m
 * parapet pane, from sw2); fins 2 m apart (sw2 shows about 1.6 m; drawn fewer, so they don't
 * shimmer); the heights of the red roof and of the plant. The north plant is drawn as plain
 * boxes: pipes, fans, masts and rails are left out.
 *
 * Photos (Wikimedia Commons)
 *  hw1  "Hughes Wing, TWA Hotel, … (48589261887).jpg", Warren LeMay, CC0
 *  sw1, sw2 "Saarinen Wing, TWA Hotel, … (48589138716).jpg" and "(48589292592).jpg", Warren LeMay, CC0
 *  van  "TWA Delivery Van, TWA Flight Center, … (48589104156).jpg", Warren LeMay, CC0
 *  pool "View from Pool Deck, TWA Hotel, ….jpg", Warren LeMay, CC0
 *  fc09, fc13, fc64 "TWA Flight Center Dec 2025 09/13/64.jpg", Epicgenius, CC BY-SA 4.0
 *  night1 "TWA Hotel 205611.jpg", Jason Scott, CC BY 2.0: guest-room windows lit, end wall dark
 * Aerials: NYS Digital Orthoimagery 2022 and 2024 (public).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { at, capPoly, offset, prism, toFrame, wall, type XY } from './atl-flatiron-building'
import { saveTwa } from './nyc-twa-flight-center'

const ANCHOR = { lng: -73.7776173, lat: 40.6457858 }, BEARING = -3.5
const GLASS = 21.1, END = 21.8
const FLOORS = [1.7, 4.6, 7.5, 10.4, 13.3, 16.2, 19.1] // tops of the ground storey and the six panels

type LL = [number, number]
// OSM outlines, lon/lat, as drawn.
const NORTH: LL[] = [[-73.7779318, 40.6466902], [-73.7780354, 40.6467009], [-73.7780877, 40.6467016], [-73.778212, 40.646703], [-73.778201, 40.6465538], [-73.778102, 40.6465585], [-73.7780061, 40.6465532], [-73.7779045, 40.6465397], [-73.7778, 40.6465164], [-73.7777042, 40.6464872], [-73.7776052, 40.6464461], [-73.7775146, 40.6464], [-73.7774377, 40.6463488], [-73.7773666, 40.6462932], [-73.7773086, 40.6462456], [-73.7772206, 40.6462922], [-73.7771952, 40.6462657], [-73.7771596, 40.6462857], [-73.7771849, 40.6463112], [-73.7771513, 40.646329], [-73.7772341, 40.6464019], [-73.7773174, 40.646465], [-73.7774213, 40.6465312], [-73.777538, 40.6465879], [-73.7776572, 40.6466321], [-73.7777816, 40.6466659]]
const SOUTH: LL[] = [[-73.7778433, 40.6450107], [-73.7777996, 40.6448685], [-73.7777008, 40.6448843], [-73.7775951, 40.64491], [-73.7774823, 40.6449538], [-73.7773756, 40.6450057], [-73.777265, 40.6450695], [-73.7771619, 40.6451467], [-73.7770922, 40.6452122], [-73.7770226, 40.6452867], [-73.7770561, 40.6453062], [-73.7770364, 40.6453267], [-73.77707, 40.6453464], [-73.7770896, 40.6453256], [-73.7771798, 40.645378], [-73.7772501, 40.645299], [-73.7773249, 40.6452319], [-73.7774146, 40.645167], [-73.7775076, 40.6451144], [-73.777615, 40.6450704], [-73.777726, 40.6450379]]
/** A point of the 2024 orthophoto (2000 px over 220 m about the anchor) in the model frame. */
const B = (BEARING * Math.PI) / 180
const ortho = (px: number, py: number): XY => { const e = px * 0.11 - 110, n = 110 - py * 0.11; return [e * Math.cos(B) - n * Math.sin(B), e * Math.sin(B) + n * Math.cos(B)] }
/** The same, from the 2× crops the roofs were traced on; `lift` takes out how far a roof leans in the photo. */
const south = (x: number, y: number): XY => ortho(800 + x / 2, 1400 + y / 2)
const north = (x: number, y: number): XY => ortho(530 + x / 2, 60 + y / 2)
const ccw = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? r : [...r].reverse()

function build(detail: boolean) {
  const glass = new Part(), panel = new Part(), roof = new Part(), fin = new Part(), red = new Part(), pool = new Part()

  /** One tower; `faces` are the glazed runs of the outline and `ends` its blank walls, as vertex indices. */
  const tower = (ll: LL[], faces: [number, number][], ends: [number, number][]) => {
    const raw = ll.map((p) => toFrame([p, p, p], ANCHOR, BEARING)[0]), n = raw.length
    const run = ([a, b]: [number, number]) => Array.from({ length: ((b - a + n) % n) + 1 }, (_, i) => raw[(a + i) % n])
    const ring = ccw(raw)
    // the pale core, its parapet and roof
    capPoly(roof, offset(ring, -0.35), GLASS - 0.6, true)
    panel.loft([at(offset(ring, -0.35), GLASS - 0.6), at(offset(ring, -0.35), GLASS)].map((r) => [...r].reverse()))
    const inner = offset(ring, -0.35)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; panel.quad([inner[i][0], inner[i][1], GLASS], [ring[i][0], ring[i][1], GLASS], [ring[j][0], ring[j][1], GLASS], [inner[j][0], inner[j][1], GLASS]) }
    for (const f of faces) {
      let pts = run(f)
      // walls face right of their direction for a counter-clockwise ring
      if (ring !== raw) pts = [...pts].reverse()
      for (let i = 0; i < pts.length - 1; i++) {
        const [a, b] = [pts[i], pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
        const P = (s: number, z: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, z]
        glass.quad(P(0, 0), P(L, 0), P(L, GLASS), P(0, GLASS))
        // fins, and in the detail model the floor lines
        const k = Math.max(1, Math.round(L / (detail ? 2 : 5)))
        for (let j = 0; j < k; j++) {
          const s = (j + 0.5) * L / k, w = detail ? 0.07 : 0.16, d = detail ? 0.28 : 0.2
          fin.quad(P(s - w, 0, d), P(s + w, 0, d), P(s + w, GLASS, d), P(s - w, GLASS, d))
          fin.quad(P(s - w, 0, 0), P(s - w, 0, d), P(s - w, GLASS, d), P(s - w, GLASS, 0))
          fin.quad(P(s + w, 0, d), P(s + w, 0, 0), P(s + w, GLASS, 0), P(s + w, GLASS, d))
        }
        if (detail) for (const z of FLOORS) fin.quad(P(0, z - 0.06, 0.05), P(L, z - 0.06, 0.05), P(L, z + 0.06, 0.05), P(0, z + 0.06, 0.05))
      }
    }
    for (const e of ends) {
      let pts = run(e)
      if (ring !== raw) pts = [...pts].reverse()
      // the end wall is a slab 0.7 m thick, its edges showing beside the glass
      const slab: XY[] = [], back: XY[] = []
      for (let i = 0; i < pts.length; i++) {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
        const s = i === 0 ? -0.3 : i === pts.length - 1 ? 0.3 : 0
        slab.push([pts[i][0] + o[0] * 0.3 + t[0] * s, pts[i][1] + o[1] * 0.3 + t[1] * s]); back.push([pts[i][0] - o[0] * 0.4 + t[0] * s, pts[i][1] - o[1] * 0.4 + t[1] * s])
      }
      const r = ccw([...slab, ...back.reverse()])
      wall(panel, r, 0, END); capPoly(panel, r, END, true)
      if (detail) for (let i = 0; i < slab.length - 1; i++) { // the ribbing, as a few broad grooves, and the joint half way up
        const [a, b] = [slab[i], slab[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
        const P = (s: number, z: number): V3 => [a[0] + t[0] * s + o[0] * 0.03, a[1] + t[1] * s + o[1] * 0.03, z]
        roof.quad(P(0, 12.9), P(L, 12.9), P(L, 13.02), P(0, 13.02))
        for (let s = 0.75; s < L - 0.4; s += 1.5) roof.quad(P(s - 0.06, 0), P(s + 0.06, 0), P(s + 0.06, END), P(s - 0.06, END))
      }
    }
  }
  // Glazed: the convex and concave arcs. Blank: the east ends with OSM's stair notches, and the west ends.
  tower(NORTH, [[4, 14], [19, 3]], [[14, 19], [3, 4]])
  tower(SOUTH, [[14, 0], [1, 9]], [[9, 14], [0, 1]])

  const deck = GLASS - 0.6
  const box = (p: Part, pts: XY[], z1: number, top: Part = p, z0 = deck) => prism(p, ccw(pts), z0, z1, top, detail ? 0.12 : 0)
  // ── South roof, from the east end: plant box, pool deck, the bar under its red roof, plant ──
  box(panel, [south(1098, 118), south(1290, 250), south(1130, 432), south(968, 306)], deck + 3.3, roof)
  box(panel, [south(1160, 258), south(1218, 300), south(1172, 352), south(1112, 304)], deck + 4.6, roof, deck + 3.2)
  // the pool in its white surround
  box(panel, [south(1012, 440), south(1086, 492), south(806, 742), south(782, 676)], deck + 0.5)
  { const w = ccw([south(1030, 456), south(1072, 488), south(812, 720), south(796, 680)]); capPoly(pool, w, deck + 0.53, true) }
  // the red roof on a glazed bar, its inner court open to the plant
  const bar = [south(596, 648), south(722, 580), south(748, 716), south(664, 812)]
  box(glass, bar, deck + 2.9); prism(red, ccw(offset(ccw(bar), 0.35)), deck + 2.9, deck + 3.25, red, 0, true)
  box(panel, [south(410, 718), south(560, 644), south(664, 812), south(488, 902)], deck + 2.9, roof)
  prism(red, ccw([south(406, 716), south(462, 692), south(542, 878), south(486, 904)]), deck + 2.9, deck + 3.25, red, 0)
  prism(red, ccw([south(536, 654), south(576, 642), south(668, 812), south(620, 834)]), deck + 2.9, deck + 3.25, red, 0)
  box(panel, [south(204, 796), south(402, 728), south(484, 906), south(306, 976)], deck + 2.6, roof)

  // ── North roof: the long plant enclosure, the coolers and the boxes at the east end ──
  const arc = (x: XY[]) => x.map(([a, b]) => north(a, b))
  box(panel, arc([[404, 98], [560, 122], [720, 172], [880, 238], [1012, 306], [972, 412], [840, 340], [690, 280], [540, 244], [396, 232]]), deck + 2.6, roof)
  box(panel, arc([[1098, 340], [1226, 418], [1152, 524], [1034, 446]]), deck + 3.0, roof)
  box(roof, arc([[1244, 448], [1392, 572], [1330, 642], [1184, 520]]), deck + 3.4)
  box(panel, arc([[1410, 590], [1512, 674], [1450, 748], [1362, 652]]), deck + 3.0, roof)
  box(panel, arc([[1524, 736], [1572, 786], [1498, 850], [1452, 800]]), deck + 3.6, roof)
  box(panel, arc([[118, 230], [290, 232], [288, 288], [118, 286]]), deck + 2.6, roof)
  if (detail) for (const [x, y] of [[1226, 504], [1266, 538], [1304, 568], [1340, 602]]) { // the coolers' fans
    const c = north(x, y), r = Array.from({ length: 12 }, (_, i): XY => [c[0] + 1 * Math.cos(i * Math.PI / 6), c[1] + 1 * Math.sin(i * Math.PI / 6)])
    capPoly(fin, r, deck + 3.43, true)
  }
  return { glass, panel, roof, fin, red, pool }
}

if (import.meta.main) for (const detail of [false, true]) {
  const k = build(detail)
  await saveTwa('nyc-twa-hotel', 'TWA Hotel', [ANCHOR.lat, ANCHOR.lng], [
    // The near-black glass is the towers' identity: at STYLE.md's charcoal limit, still `window`, to glow.
    { part: k.glass, material: finish('window', 0x4d5762) },
    { part: k.panel, material: finish('twa-hotel-panel', 0xe3e1da) },
    { part: k.roof, material: finish('twa-hotel-roof', 0xcfd0cc) },
    { part: k.fin, material: finish('twa-hotel-fin', 0x4f4a47) },
    { part: k.red, material: finish('twa-hotel-red-roof', 0xcf5b5b) },
    { part: k.pool, material: finish('twa-hotel-pool', 0x9fd3d8) },
  ], detail, 1.0) // the ground by the towers over y = 0 (terrain.ts check)
}
