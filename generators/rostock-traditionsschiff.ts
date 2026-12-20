/**
 * Traditionsschiff Typ "Frieden" (ex "Dresden"), the 1957/58 Warnowwerft
 * freighter kept as the museum ship of the Schiffbau- und
 * Schifffahrtsmuseum Rostock in the IGA-Park, Schmarl: original procedural
 * geometry, CC0-1.0, no textures.
 *   bun generators/rostock-traditionsschiff.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-traditionsschiff.glb, the low model: the hull with its
 *   sheer, raked stem and cruiser stern, pale grey over the green boot-top;
 *   the long poop with its open side gallery, the boat deck, the narrow
 *   house and the raked funnel; the bridge with its rounded tower and wings;
 *   the five pairs of kingposts on their mast houses, two of them joined
 *   high up under a topmast; the four hatches; the eight derricks lying in
 *   their crutches; the stern crane; the lifeboat (port side only); windows.
 * - models/rostock-traditionsschiff.detail.glb: adds the rigging (topping
 *   lifts, the main mast's shrouds, the after pair's stays, ties), the
 *   winches, ventilators, bollards, windlass with its chain runs, lockers,
 *   capstans, the glazed lift head, ladders, the railings of every deck,
 *   the galleries' stanchions, portholes, the crane's winch, ropes and hook.
 *
 * Frame: x to starboard, y to the bow, z up, metres; model north (+y) is
 * turned to bearing 339.8, the hull's axis in the orthophoto (grid bearing
 * 342.2, less the 2.36 degrees by which UTM 33 grid north lies west of true
 * north here; bow to the
 * north-north-west, the quay and the gangways on the port side). Origin:
 * the middle of the hull's length on its centre line, at the waterline.
 * Anchor lng 12.0865663, lat 54.141848 (orthophoto; the OSM outline is
 * drawn a little askew and narrow). y = 0 is the water: the ship floats
 * (OSM floating=yes; the photos show water all round and the boot-top
 * clear of it). Nothing below the waterline is modelled.
 *
 * Identity, in order: the long pale-grey hull with the green boot-top and
 * a strong sheer up to the raked bow; the white bridge house forward of
 * midships and the long white aft house with the cream funnel banded red
 * and blue (Deutsche Seereederei); the forest of cream kingposts in pairs,
 * two of them joined under topmasts; the big cream crane on the poop.
 *
 * Evidence
 * - OSM (© OpenStreetMap contributors, ODbL): way/54570613 (historic=ship,
 *   floating=yes, name Dresden, alt_name Traditionsschiff Typ Frieden,
 *   start_date 1957, wikidata Q2447858). The nearby building=ship ways
 *   (1. Mai, Langer Heinrich, Saturn) are other vessels and are left alone.
 * - Published (de.wikipedia "Traditionsschiff Typ Frieden"): length 157.6 m
 *   overall, 142.0 m between perpendiculars, beam 20.0 m, draught 8.4 m,
 *   6,629 GRT; built by VEB Warnowwerft Warnemünde, launched 4 July 1957 as
 *   Fréden, delivered 1958 as Dresden to the DSR; museum ship since 1970.
 * - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *   https://www.geodaten-mv.de/dienste/adv_dop): the plan (155.8 m along
 *   the deck, 20 m across), the bearing, the bow to the north, the green
 *   decks, and, turned into the ship's frame, the plan of everything on
 *   deck: the poop to y -66, the boat deck to -47.3, the bowed house front,
 *   the funnel's foot and mouth, the mast houses, hatches 1-4, the kingposts
 *   5.3 m apart (the forward pair 7 m) at y -26.4, -6.6, 13.3, 30.4 and
 *   39.9, the lifeboat to port, the winches, the windlass, the lift head,
 *   the awning to starboard of hatch 3, the grey well deck.
 * - Surface model, 1 m: © GeoBasis-DE/M-V, DOM1 (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs), read in this frame over
 *   the water at 0.0 m NHN: main deck 9.5 m amidships, 11.9 forward,
 *   forecastle 14.6-16.5 from y 57, poop 10.2-10.5; hatch covers 11.0, 11.0, 11.4 and 12.3-13.0 (the 14.3 m
 *   lines over them are the derricks); mast houses 11.9-12.3; bridge deck
 *   12.9, tower 18.6, wheelhouse 21.1; poop deck 12.2-12.4, boat deck 14.4,
 *   roofs 17.0; the covered lifeboat 17.5; the awning 12.3-13.4; funnel top
 *   22.8 (drawn 23.2). The posts show as spikes (the pair at y 40-42:
 *   26.7 and 28.1; the main goalpost at y -6: 21) that place them but
 *   under-read their height.
 * - Heights of thin things from the photos (Dahlstrøm Nielsen, Grand-Duc),
 *   scaled so the bridge top and the funnel match the DOM: kingposts 27 m,
 *   the forward pair 29, goalpost posts 34, crosstrees 31.5, topmasts 40-41.
 *   The hull side's top line is drawn 1.2 m over the deck (the photos show
 *   the grey side about 11-12 m over the water; the DOM's deck is 9.5).
 * - Photos (Wikimedia Commons; licences read from the Commons API,
 *   extmetadata LicenseShortName):
 *   Thomas Dahlstrøm Nielsen, "Traditionsschiff Typ Frieden (ship,
 *     1958).jpg", CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Traditionsschiff_Typ_Frieden_(ship,_1958).jpg
 *     (starboard side from across the Warnow: the whole profile; scaled by
 *     the hull's 157.6 m it reads about 1.16 times the DOM: kingposts 29-33 m, goalposts 37-38 m, topmasts
 *     44-46 m, funnel top about 25 m);
 *   Nightflyer, "Mecklenburg-Vorpommern, Rostock, Museumsschiff 'Dresden'
 *     NIK 7966.jpg" and "... NIK 7997.jpg", "... NIK 7965.jpg",
 *     "... NIK 7973.jpg", "... NIK 7984.jpg", "... NIK 7986.jpg", CC BY 4.0,
 *     https://commons.wikimedia.org/wiki/File:Mecklenburg-Vorpommern,_Rostock,_Museumsschiff_%27Dresden%27_NIK_7966.jpg
 *     https://commons.wikimedia.org/wiki/File:Mecklenburg-Vorpommern,_Rostock,_Museumsschiff_%27Dresden%27_NIK_7997.jpg
 *     (the bow and the bridge from the port bow; the forecastle deck, its
 *     windlass and green paint; colours; 7973 the museum's model of a sister
 *     ship, for the order of masts, houses and derricks; 7984 the after deck;
 *     7986 the stern crane close up: pedestal, tower, two-legged jib);
 *   Geri-oc, "Museumsschiff Rostock.JPG" and "Traditionsschiff Frieden.jpg",
 *     CC BY-SA 3.0 de, https://commons.wikimedia.org/wiki/File:Museumsschiff_Rostock.JPG
 *     https://commons.wikimedia.org/wiki/File:Traditionsschiff_Frieden.jpg
 *     (the stern, the aft house's tiers, the stern crane, the funnel bands);
 *   Derbrauni, "Traditionsschiff Typ Frieden 01.jpg" and "... 02.jpg", CC
 *     BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Traditionsschiff_Typ_Frieden_01.jpg
 *     https://commons.wikimedia.org/wiki/File:Traditionsschiff_Typ_Frieden_02.jpg
 *   Norbert Kaiser, "Rostock Traditionsschiff Typ Frieden (01).JPG", CC BY-SA
 *     3.0, https://commons.wikimedia.org/wiki/File:Rostock_Traditionsschiff_Typ_Frieden_(01).JPG
 *   Grand-Duc, "Rostock Traditionsschiff Typ Frieden HBP-2011.jpg", CC BY-SA
 *     3.0 de, https://commons.wikimedia.org/wiki/File:Rostock_Traditionsschiff_Typ_Frieden_HBP-2011.jpg
 *     (the port side, level, from the far shore);
 *   Schiwago, "Rostock Traditionsschiff Panorama 2011-10-12.jpg", CC BY-SA
 *     3.0, https://commons.wikimedia.org/wiki/File:Rostock_Traditionsschiff_Panorama_2011-10-12.jpg
 *   Jürgen Sindermann, "Bundesarchiv Bild 183-1982-0823-004, Rostock,
 *     Traditionsschiff Typ "Frieden".jpg", CC BY-SA 3.0 de,
 *     https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-1982-0823-004,_Rostock,_Traditionsschiff_Typ_%22Frieden%22.jpg
 *     (1982: the cargo gear rigged, the derricks topped up).
 *  No commercial imagery. No look-only sources.
 *
 * Colours (sunlit photos, pulled to the palette): hull pale grey #c3c9ce;
 * boot-top and decks green #4f9a7c (the deck paint reads lighter, the
 * boot-top darker; one green for both); superstructure white #f1f0ea; masts,
 * derricks, crane, funnel and lifeboats cream #e4d3a0; funnel band red
 * #c9505a; roofs pale grey (the hull's grey). The funnel's two thin blue
 * bands are left out (a seventh material).
 * Night: the superstructure windows are `window` and glow; nothing is
 * floodlit (no night photo found).
 *
 * The cargo gear, as it lies today (Dahlstrøm Nielsen, Grand-Duc, Derbrauni,
 * the DOM's lines at 14.3 m): every derrick is lowered, its heel on a post,
 * its head in a crutch: over hatch 4 from the main mast aft, over hatch 3
 * from the third pair aft, over hatch 2 forward to the bridge deck, over
 * hatch 1 forward to the platform at the forecastle. Each has its topping
 * lift from the post to the boom's head. Shrouds end on the bulwark, stays
 * on the bulwark and the house roof. Lines are drawn 10 cm thick.
 *
 * Left out: the name and port lettering on bow and stern, the anchors in
 * their recesses, the wire aerials between the topmasts, the funnel's blue
 * bands and black lip (the material limit), the gangways and their piers
 * (the map's), the flags, the steering wheels shown on the after deck.
 *
 * Doubts: the posts' heights rest on two photos scaled by the DOM, about
 * +-1.5 m. The bulwark height is a compromise between the DOM's deck and the
 * photos' side height. Which post each derrick over hatches 3 and 4 hinges
 * on is read from its slope and thicker end in the side views, not seen
 * close up; the crutches' shape, the winches' and the ladders' exact places
 * are simplified. The number of shrouds (five a side) is from Derbrauni's
 * photo, their feet on the bulwark are estimated. The hull under the flare
 * of the bow and at the stern is simplified to straight sections.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import { add, sub, mul, nrm, crs, facing, tri, taper, beam, box, drum, disc, railing, plate, ears } from './rostock-stadthafen-kran-1'

type Layer = { part: Part; material: MaterialSpec }
type P2 = [number, number]

const lin = (t: P2[]) => (y: number) => {
  if (y <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (y <= t[i][0]) {
    const [y0, v0] = t[i - 1], [y1, v1] = t[i]
    return v0 + ((v1 - v0) * (y - y0)) / (y1 - y0)
  }
  return t[t.length - 1][1]
}

// ---------------------------------------------------------------- hull
const T_HD: P2[] = [[-78, 0], [-77.7, 0.8], [-77, 1.6], [-75, 3.0], [-72.5, 4.3], [-70, 5.3], [-66, 6.8], [-60, 8.2], [-50, 9.4], [-40, 9.8], [-30, 10], [30, 10], [40, 9.7], [47, 9.0], [54, 8.2], [59, 7.7], [65, 6.2], [70, 4.6], [73, 3.4], [75, 2.5], [76.8, 1.5], [77.7, 0.7], [78, 0]]
/** Half-breadth at the deck edge (orthophoto). */
const HD = lin(T_HD)
/** Half-breadth at the waterline, over its own (shorter) length. */
const HW = lin([[-73.5, 0], [-73, 1.3], [-71, 3.0], [-67.5, 4.8], [-62, 6.8], [-55, 8.7], [-46, 9.7], [-38, 10], [30, 10], [38, 9.5], [46, 8.4], [53, 6.8], [59, 4.9], [64, 3.0], [68, 1.3], [70.5, 0]])
/** Where a deck station's waterline point lies (the stem and stern overhang). */
const T_WY: P2[] = [[-78, -73.5], [-64, -62.5], [-48, -47.5], [33, 33], [56, 54], [78, 70.5]]
const WY = lin(T_WY)
/** The top of the hull side (the bulwark's top line): one smooth sheer. */
const T_HT: P2[] = [[-78, 11.6], [-70, 11.4], [-45, 10.9], [0, 10.7], [25, 11.0], [40, 11.8], [50, 13.0], [57, 14.8], [66, 15.9], [72, 16.6], [78, 17.4]]
const HT = lin(T_HT)
/** The deck (DOM): the main deck, the step up to the forecastle, the poop. */
const STEP = 58.5
const T_DK: P2[] = [[-78, 10.3], [-68, 10.0], [-50, 9.6], [0, 9.5], [25, 10.1], [41, 11.1], [54, 11.8], [STEP - 0.1, 12.1], [STEP, 14.6], [66, 15.0], [72, 15.5], [78, 16.5]]
const DK = lin(T_DK)
const BOOT = 2.0, BULWARK = 0.3
const STATIONS = [...new Set([T_HD, T_WY, T_HT, T_DK].flat().map((q) => q[0]))].sort((a, b) => a - b)

/** A quad that drops its degenerate half, wound to face `out`. */
function quad(p: Part, q: V3[], out: V3) {
  const area = (a: V3, b: V3, c: V3) => Math.hypot(...crs(sub(b, a), sub(c, a)))
  if (area(q[0], q[1], q[2]) > 1e-6) tri(p, q[0], q[1], q[2], out)
  if (area(q[0], q[2], q[3]) > 1e-6) tri(p, q[0], q[2], q[3], out)
}

/** A point on the hull side: station y, height z. */
const side = (y: number, z: number, sd: number): V3 => {
  const yw = WY(y), f = z / HT(y)
  return [sd * (HW(yw) + (HD(y) - HW(yw)) * f), yw + (y - yw) * f, z]
}

function hull(grey: Part, green: Part, white: Part) {
  const st = STATIONS.map((y) => {
    const t = HT(y), hi = Math.max(0, HD(y) - BULWARK)
    // the deck's edge lies in the raked side, a bulwark's thickness inboard,
    // so the bulwark's inner face never comes out through the side
    const D = (sd: number): V3 => { const q = side(y, DK(y), 1); return [sd * Math.max(0, q[0] - BULWARK), q[1], q[2]] }
    return { W: (sd: number) => side(y, 0, sd), T: (sd: number) => side(y, t, sd), B: (sd: number) => side(y, BOOT, sd), I: (sd: number): V3 => [sd * hi, y, t], D, y }
  })
  for (let i = 0; i + 1 < st.length; i++) {
    const a = st[i], b = st[i + 1]
    const ym = (a.y + b.y) / 2
    for (const sd of [-1, 1]) {
      const out: V3 = [sd * 10, ym - Math.min(30, Math.max(-46, ym)), 0]
      quad(green, [a.W(sd), b.W(sd), b.B(sd), a.B(sd)], out)
      quad(grey, [a.B(sd), b.B(sd), b.T(sd), a.T(sd)], out)
      quad(grey, [a.T(sd), b.T(sd), b.I(sd), a.I(sd)], [0, 0, 1])
      quad(grey, [a.I(sd), b.I(sd), b.D(sd), a.D(sd)], [-sd, 0, 0])
    }
    // the deck; the forecastle's bulkhead where it steps up; the well deck before the bridge is grey
    if (DK(b.y) - DK(a.y) > 1) quad(white, [a.D(-1), a.D(1), b.D(1), b.D(-1)], [0, -1, 0])
    else quad(ym > 41 && ym < STEP ? grey : green, [a.D(-1), a.D(1), b.D(1), b.D(-1)], [0, 0, 1])
  }
}

// ---------------------------------------------------------------- houses
/** A block on any plan outline: walls and underside in one colour, the roof in another; they share their edges. */
function block(wall: Part, roof: Part, q: P2[], z0: number, z1: number | ((y: number) => number)) {
  const top = typeof z1 === 'number' ? () => z1 : z1
  const sg = Math.sign(q.reduce((s, a, i) => s + a[0] * q[(i + 1) % q.length][1] - a[1] * q[(i + 1) % q.length][0], 0))
  for (const t of ears(q)) {
    const [a, b, c] = t.map((i) => q[i])
    tri(roof, [...a, top(a[1])], [...b, top(b[1])], [...c, top(c[1])], [0, 0, 1])
    tri(wall, [...a, z0], [...b, z0], [...c, z0], [0, 0, -1])
  }
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length]
    facing(wall, [[...a, z0], [...b, z0], [...b, top(b[1])], [...a, top(a[1])]], [sg * (b[1] - a[1]), -sg * (b[0] - a[0]), 0])
  })
}
const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A bowed end wall from (w, ys) over (0, yt) to (-w, ys). */
const bow = (w: number, ys: number, yt: number, pow: number, n: number): P2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = w * Math.cos((Math.PI * i) / n)
    return [x, ys + (yt - ys) * (1 - Math.abs(x / w) ** pow)]
  })
const mirror = (right: P2[]): P2[] => right.map(([x, y]) => [-x, y] as P2).reverse()

/** Window panels on every wall of an outline longer than a window. `keep` picks walls by their middle. */
function windows(win: Part, q: P2[], z0: number, z1: number, w: number, gap: number, keep: (x: number, y: number) => boolean = () => true) {
  const sg = Math.sign(q.reduce((s, a, i) => s + a[0] * q[(i + 1) % q.length][1] - a[1] * q[(i + 1) % q.length][0], 0))
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < w + 0.5 || !keep((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) return
    const n = Math.max(1, Math.floor((L - 0.8 + gap) / (w + gap))), s0 = (L - n * w - (n - 1) * gap) / 2
    const u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: P2 = [sg * u[1], -sg * u[0]]
    for (let k = 0; k < n; k++) {
      const s = s0 + k * (w + gap)
      const P = (t: number, z: number): V3 => [a[0] + u[0] * t + o[0] * 0.06, a[1] + u[1] * t + o[1] * 0.06, z]
      facing(win, [P(s, z0), P(s + w, z0), P(s + w, z1), P(s, z1)], [o[0], o[1], 0])
    }
  })
}

type Parts = { grey: Part; green: Part; white: Part; cream: Part; red: Part; win: Part }
const MAST4 = 12.2, MAST3 = 11.9, MAST2 = 12.3, BRIDGE = 12.9 // tops of the mast houses and of the bridge deck
const POOP = 12.4, BOAT = 14.4, ROOF = 17.0

function houses(L: Parts, detail: boolean) {
  const { grey, green, white, win } = L
  const n = detail ? 12 : 8
  const ww = detail ? 0.8 : 1.7, gap = detail ? 1.5 : 2.2
  // the long poop: full width, its side deck an open gallery under the deck above
  const front = (w: number) => bow(w, -30.3, -27.9, 2, n)
  const ship = (y0: number, inset: number, ys: number[]): P2[] => {
    const r: P2[] = ys.filter((y) => y > y0).map((y) => [HD(y) - inset, y])
    const R: P2[] = [[HD(y0) - inset, y0], ...r]
    return [...R, ...front(HD(-30.3) - inset), ...mirror(R)]
  }
  const body = (y0: number, depth: number, g0: number, g1: number, ys: number[]): P2[] => {
    const R: P2[] = [[HD(y0) - 0.35, y0], [HD(g0) - 0.35, g0], [HD(g0) - depth, g0], ...ys.filter((y) => y > g0 && y < g1).map((y) => [HD(y) - depth, y] as P2), [HD(g1) - depth, g1], [HD(g1) - 0.35, g1]]
    return [...R, ...front(HD(-30.3) - 0.35), ...mirror(R)]
  }
  const ys = [-60, -50, -40]
  const A = body(-66, 1.3, -63, -33, ys), B = body(-47.3, 1.2, -45.5, -34, ys)
  block(white, white, A, 9.4, POOP - 0.3)
  block(white, green, ship(-66, 0.02, ys), POOP - 0.3, POOP)
  block(white, white, B, POOP, BOAT - 0.3)
  block(white, green, ship(-47.3, 0.1, ys), BOAT - 0.3, BOAT)
  windows(win, A, 10.9, 11.5, detail ? 0.6 : 1.4, detail ? 2.0 : 2.4, (x, y) => Math.abs(x) > 6 && y > -63 && y < -33)
  windows(win, B, 13.0, 13.75, ww, gap)
  // the white gusset running down from the deck to the hull at its front
  for (const sd of [-1, 1]) plate(white, [[-30.6, HT(-30) - 0.03], [-27.4, HT(-27) - 0.03], [-30.6, POOP - 0.3]], sd * 9.83 - 0.07, sd * 9.83 + 0.07, (y, z, o) => [o, y, z])
  // the front block on the boat deck, the narrow house behind the funnel with its gallery
  const C: P2[] = [[8.0, -34], [8.0, -30.6], ...bow(8.0, -30.6, -28.3, 2, n).slice(1, -1), [-8.0, -30.6], [-8.0, -34]]
  block(white, grey, C, BOAT, ROOF)
  windows(win, C, 15.3, 16.1, ww, gap)
  block(white, grey, rect(-3.2, 3.2, -42.5, -34), BOAT, 15.4) // the casing the funnel stands on
  const N = rect(-3.4, 3.4, -57, -42.5)
  block(white, grey, N, POOP, ROOF)
  windows(win, N, 15.4, 16.2, ww, gap)
  windows(win, N, 13.0, 13.75, ww, gap, (_, y) => y < -48)
  block(white, white, rect(-4.2, 4.2, -58, -47.3), BOAT - 0.15, BOAT - 0.01)

  // the mast houses the kingposts stand on
  block(white, green, rect(-6.8, 6.8, -29.5, -24.6), 9.4, MAST4)
  block(white, green, rect(-4.9, 4.9, -9.6, -3.7), 9.3, MAST3)
  block(white, green, rect(-5.2, 5.2, 10, 16.6), 9.3, MAST2)
  block(white, green, rect(-5.6, 5.6, 40.9, 43.7), 10.8, BRIDGE + 0.1)
  block(white, green, rect(-4.6, 4.6, 56.4, STEP + 0.3), 11.7, 14.7)

  // the bridge: a full-width deck over a set-back house, the rounded tower, the wheelhouse with its wings
  const H = rect(-8.2, 8.2, 27.6, 40.9)
  block(white, white, H, 9.8, BRIDGE - 0.2)
  windows(win, H, 11.5, 12.3, ww, gap, (x) => Math.abs(x) > 8)
  block(white, green, [[9.95, 26.5], [9.95, 30], [9.65, 40.9], [-9.65, 40.9], [-9.95, 30], [-9.95, 26.5]], BRIDGE - 0.2, BRIDGE)
  const TA: P2[] = [[5.4, 40.9], ...bow(5.4, 33.4, 29, 4, n), [-5.4, 40.9]]
  block(white, green, TA, BRIDGE, 18.6)
  for (const z of [14.0, 16.7]) windows(win, TA, z, z + 0.85, ww, gap)
  const TB: P2[] = [[4.9, 40.9], [4.9, 38], [4.2, 36.4], ...bow(4.2, 33.6, 30.9, 2, n), [-4.2, 36.4], [-4.9, 38], [-4.9, 40.9]]
  block(white, grey, TB, 18.6, 21.1)
  windows(win, TB, 19.6, 20.5, detail ? 0.95 : 1.7, detail ? 0.35 : 0.8, (_, y) => y > 40.8)
  windows(win, TB, 19.6, 20.4, ww, gap, (_, y) => y < 36)
  for (const sd of [-1, 1]) block(white, grey, [[sd * 4.0, 36.3], [sd * 9.9, 36.3], [sd * 9.9, 38.2], [sd * 9.5, 38.6], [sd * 4.0, 40.4]], 18.35, 19.4)

  // the hatches with their flat covers (DOM: 11.0, 11.0, 11.4, 12.3-13.0)
  const hatch = (y0: number, y1: number, hx: number, z: (y: number) => number) => block(white, white, rect(-hx, hx, y0, y1), DK(y0) - 0.2, z)
  hatch(-22.6, -10.4, 3.6, () => 11.0)
  hatch(-3.2, 9.6, 4.1, () => 11.1)
  hatch(17.2, 26.3, 3.7, () => 11.4)
  hatch(44.2, 55.8, 3.7, (y) => 12.35 + (y - 44.2) * 0.06)
  // the awning to starboard of hatch 3
  plate(white, [[4.4, 13.3], [9.5, 12.3], [9.5, 12.42], [4.4, 13.42]], -3.2, 9.5, (x, z, o) => [x, o, z])
  for (let y = -3; y <= 9.4; y += detail ? 3.07 : 12.28) for (const [x, zt] of [[4.6, 13.28], [9.3, 12.36]])
    beam(white, [x, y, DK(y) - 0.02], [x, y, zt], 0.14)
}

/** The oval funnel (orthophoto: foot y -41 to -31.6, mouth -40 to -33): its front upright, its back raked, the mouth sloping aft. */
function funnel(L: Parts, detail: boolean) {
  const { cream, red } = L, n = detail ? 24 : 14, z0 = 15.3
  const foot = { cy: -36.3, ay: 4.6, ax: 2.3 }, mouth = { cy: -36.2, ay: 3.5, ax: 1.75 }
  const zt = (y: number) => 22.5 + (y + 36.2) * 0.2 // the mouth's slope: 23.2 at the front, 21.8 at the back
  const ring = (t: number): V3[] => Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n, m = (k: 'cy' | 'ay' | 'ax') => foot[k] + (mouth[k] - foot[k]) * t
    const y = m('cy') + m('ay') * Math.sin(a), top = zt(mouth.cy + mouth.ay * Math.sin(a))
    return [m('ax') * Math.cos(a), y, z0 + (top - z0) * t]
  })
  const bands: [number, number, Part][] = [[0, 0.6, cream], [0.6, 0.82, red], [0.82, 1, cream]]
  for (const [a, b, p] of bands) {
    const A = ring(a), B = ring(b)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, m = mul(add(A[i], A[j]), 0.5)
      quad(p, [A[i], A[j], B[j], B[i]], [m[0] / 4, (m[1] + 36.2) / 16, 0])
    }
  }
  const M = ring(1), c: V3 = [0, mouth.cy, zt(mouth.cy) - 0.6]
  for (let i = 0; i < n; i++) tri(cream, M[i], M[(i + 1) % n], c, [0, 0, 1])
}

// ---------------------------------------------------------------- masts and cargo gear
/** A round ventilating post; the detail model adds the head that swells and closes in again. */
function post(p: Part, x: number, y: number, zb: number, zt: number, r: number, detail: boolean) {
  const n = detail ? 12 : 8
  drum(p, x, y, r, r * 0.85, zb - 0.05, zt, n)
  if (!detail) return
  drum(p, x, y, r * 0.85, r * 1.3, zt, zt + r * 1.3, n)
  drum(p, x, y, r * 1.3, r * 1.0, zt + r * 1.3, zt + r * 2.6, n)
}

const XP = 2.65 // half the span of the kingpost pairs (orthophoto, 5.3 m; the forward pair 7 m)
/** The pairs, stern to bow: where they stand and how high. */
const PAIRS = [
  { y: -26.4, x: XP, base: MAST4, top: 27 },
  { y: -6.6, x: XP, base: MAST3, top: 34 },
  { y: 13.3, x: XP, base: MAST2, top: 27 },
  { y: 30.4, x: XP, base: 18.6, top: 34 },
  { y: 39.9, x: 3.5, base: 21.1, top: 29 },
]
/**
 * The derricks as they lie today: lowered, the heel on its post, the head
 * resting in a crutch `back` metres short of its end; `foot` is the level the
 * crutch stands on, `lift` where the topping lift leaves the post.
 */
const BOOMS: { heel: V3; head: V3; foot: number; back: number; lift: V3 }[] = [
  { heel: [XP, -7.2, 14.0], head: [XP, -25.0, 14.3], foot: MAST4, back: 0.2, lift: [XP, -7.0, 30.2] }, // aft over hatch 4
  { heel: [XP, 12.7, 14.1], head: [2.4, -4.6, 14.4], foot: MAST3, back: 0.4, lift: [XP, 12.9, 25.5] }, // aft over hatch 3
  { heel: [XP + 0.3, 13.9, 14.1], head: [4.7, 28.4, 15.0], foot: BRIDGE, back: 0.9, lift: [XP, 13.7, 25.5] }, // forward over hatch 2
  { heel: [3.5, 40.95, 15.2], head: [3.4, 57.6, 16.0], foot: 14.7, back: 0.9, lift: [3.5, 40.2, 27.4] }, // forward over hatch 1
]

function masts(L: Parts, detail: boolean) {
  const { cream, grey } = L
  for (const m of PAIRS) for (const sd of [-1, 1]) post(cream, sd * m.x, m.y, m.base, m.top, 0.7, detail)
  // the main mast and the bridge mast: the posts joined high up, a topmast between them
  for (const [m, top, half] of [[PAIRS[1], 41, 5.2], [PAIRS[3], 40, 5.6]] as const) {
    const z = 31.2
    beam(cream, [-half, m.y, z], [half, m.y, z], detail ? 0.5 : 0.8, detail ? 0.4 : 0.7)
    drum(cream, 0, m.y, detail ? 0.26 : 0.38, detail ? 0.14 : 0.28, z + 0.15, top, detail ? 8 : 6)
    if (!detail) continue
    beam(cream, [-1.7, m.y, top - 2.2], [1.7, m.y, top - 2.2], 0.14)
    if (m === PAIRS[1]) {
      box(cream, -half, half, m.y - 1.1, m.y + 1.1, z + 0.2, z + 0.32)
      railing(cream, ([[-half + 0.1, -1], [half - 0.1, -1], [half - 0.1, 1], [-half + 0.1, 1]] as P2[]).map(([x, y]) => [x, m.y + y, z + 0.32] as V3), 1.0, true, 2.6)
    }
  }
  for (const b of BOOMS) for (const sd of [-1, 1]) {
    const M = (q: V3): V3 => [sd * q[0], q[1], q[2]]
    const heel = M(b.heel), head = M(b.head), d = nrm(sub(head, heel))
    taper(cream, heel, head, 0.42, 0.42, 0.3, 0.3)
    if (detail) box(cream, heel[0] - 0.28, heel[0] + 0.28, heel[1] - (d[1] > 0 ? 0.1 : 0.25), heel[1] + (d[1] > 0 ? 0.25 : 0.1), heel[2] - 0.45, heel[2] + 0.3) // its gooseneck
    // the crutch under its head: a post with a cradle the boom lies in
    const c = sub(head, mul(d, b.back)), zc = c[2] - 0.14
    box(cream, c[0] - 0.42, c[0] + 0.42, c[1] - 0.12, c[1] + 0.12, zc - 0.2, zc)
    beam(cream, [c[0], c[1], b.foot - 0.04], [c[0], c[1], zc - 0.2], 0.2)
    if (!detail) continue
    for (const s of [-1, 1]) box(cream, c[0] + s * 0.34 - 0.08, c[0] + s * 0.34 + 0.08, c[1] - 0.12, c[1] + 0.12, zc, zc + 0.4)
    // the topping lift, from the post down to the boom's head
    beam(grey, M(b.lift), add(sub(head, mul(d, 0.3)), [0, 0, 0.12]), 0.1)
  }
  if (!detail) return
  // the fixed rigging: ties between the posts, the main mast's shrouds to
  // the bulwarks, the after pair's stays to the bulwark and the house roof
  for (const m of [PAIRS[0], PAIRS[2]]) beam(grey, [-m.x, m.y, m.top - 1], [m.x, m.y, m.top - 1], 0.1)
  for (const sd of [-1, 1]) {
    for (const y of [-12.2, -10.4, -8.6, -6.6, -4.8]) beam(grey, [sd * (XP + 0.4), -6.6, 30.9], [sd * 9.85, y, HT(y) - 0.02], 0.1)
    beam(grey, [sd * XP, -26.2, 25.6], [sd * 9.85, -18, HT(-18) - 0.02], 0.1)
    beam(grey, [sd * XP, -26.6, 25.6], [sd * 5.5, -33.4, ROOF - 0.02], 0.1)
  }
}

/** The deck crane on the poop (Nightflyer's NIK 7986): a pedestal, the turntable with its tower, a jib of two legs meeting at the tip, pointing aft. */
function sternCrane(L: Parts, detail: boolean) {
  const { cream, green, grey } = L, y = -61.8, z = POOP
  drum(green, 0, y, 0.95, 0.95, z - 0.05, z + 0.8, detail ? 14 : 8)
  box(cream, -1.75, 1.75, y - 2.2, y + 1.6, z + 0.8, z + 1.2)
  box(cream, -0.8, 0.8, y - 0.2, y + 1.2, z + 1.2, z + 4.4)
  plate(cream, [[y - 0.1, z + 4.4], [y + 1.0, z + 4.4], [y + 0.6, z + 5.7], [y - 0.2, z + 6.0], [y - 0.7, z + 5.8], [y - 0.7, z + 5.3]], -0.6, 0.6, (a, b, o) => [o, a, b])
  const tip: V3 = [0, -73.5, 23.2], eye: V3 = [0, y - 0.45, z + 5.7]
  for (const sd of [-1, 1]) {
    const foot: V3 = [sd * 1.35, y - 2.0, z + 1.45]
    taper(cream, foot, [sd * 0.2, tip[1], tip[2]], 0.34, 0.6, 0.3, 0.4)
    if (detail) beam(grey, [sd * 0.3, eye[1], eye[2]], [sd * 0.2, tip[1], tip[2]], 0.1)
  }
  box(cream, -0.36, 0.36, tip[1] - 0.35, tip[1] + 0.3, tip[2] - 0.3, tip[2] + 0.3)
  if (!detail) return
  disc(cream, eye, [1, 0, 0], 0.5, 1.3, 12)
  for (const t of [0.3, 0.6, 0.82]) {
    const x = 1.35 + (0.2 - 1.35) * t
    beam(cream, [-x, y - 2 + (tip[1] - y + 2) * t, z + 1.45 + (tip[2] - z - 1.45) * t], [x, y - 2 + (tip[1] - y + 2) * t, z + 1.45 + (tip[2] - z - 1.45) * t], 0.26)
  }
  // the hoist's winch between tower and jib, its rope and hook
  disc(cream, [0, y - 1.0, z + 1.7], [1, 0, 0], 0.48, 1.9, 12)
  beam(grey, [0, tip[1] - 0.1, tip[2] - 0.3], [0, tip[1] - 0.1, 15.6], 0.1)
  box(grey, -0.14, 0.14, tip[1] - 0.24, tip[1] + 0.04, 15.0, 15.6)
}

/** A cargo winch: its drum and gear case on a bed, the drum's axis athwart. */
function winch(L: Parts, x: number, y: number, z: number, sd: number) {
  box(L.grey, x - 0.9, x + 0.9, y - 0.55, y + 0.55, z - 0.02, z + 0.22)
  disc(L.grey, [x - sd * 0.35, y, z + 0.72], [1, 0, 0], 0.48, 0.9, 10)
  box(L.grey, x + sd * 0.55 - 0.3, x + sd * 0.55 + 0.3, y - 0.45, y + 0.45, z + 0.22, z + 1.15)
}
/** A pair of bollards on one bed, along y. */
function bollards(L: Parts, x: number, y: number) {
  const z = DK(y)
  box(L.grey, x - 0.35, x + 0.35, y - 0.95, y + 0.95, z - 0.1, z + 0.18)
  for (const e of [-0.55, 0.55]) drum(L.grey, x, y + e, 0.24, 0.24, z + 0.18, z + 0.85, 8)
}

/** The covered lifeboat on the port side, hung in its two davits. */
function lifeboat(L: Parts, detail: boolean) {
  const { white } = L, xc = -8.1, yc = -41
  const st: [number, number, number][] = [[-4.4, 0.12, 15.9], [-3.4, 0.85, 15.4], [-1.6, 1.3, 15.15], [1.6, 1.3, 15.15], [3.4, 0.85, 15.4], [4.4, 0.12, 15.9]]
  const ring = ([y, w, k]: [number, number, number]): V3[] => ([[-w * 0.35, k], [-w, 16.2], [-w, 16.6], [-w * 0.45, 17.2], [w * 0.45, 17.2], [w, 16.6], [w, 16.2], [w * 0.35, k]] as P2[]).map(([x, z]) => [xc + x, yc + y, z])
  for (let i = 0; i + 1 < st.length; i++) {
    const a = ring(st[i]), b = ring(st[i + 1])
    for (let j = 0; j < 8; j++) {
      const k = (j + 1) % 8, m = mul(add(add(a[j], a[k]), add(b[j], b[k])), 0.25)
      quad(white, [a[j], a[k], b[k], b[j]], [m[0] - xc, 0, (m[2] - 16.3) * 1.5])
    }
  }
  for (const [s, e] of [[st[0], -1], [st[5], 1]] as [[number, number, number], number][]) {
    const r = ring(s)
    for (let j = 1; j < 7; j++) tri(white, r[0], r[j], r[j + 1], [0, e, 0])
  }
  // the davits: up beside the boat, over it, the falls down to its ends
  for (const dy of [-2.9, 2.9]) {
    const y = yc + dy, w = detail ? 0.22 : 0.35
    beam(white, [-6.1, y, BOAT - 0.04], [-6.1, y, 17.9], w)
    beam(white, [-6.0, y, 17.85], [-8.25, y, 18.35], w)
    beam(white, [xc, y, 17.0], [xc, y, 18.25], 0.12)
  }
}

function fittings(L: Parts) {
  const { grey, white, cream, green, win } = L
  // ventilators: at the mast houses, on the poop, on the forecastle
  for (const sd of [-1, 1]) {
    post(cream, sd * 6.1, -23.6, DK(-23.6), 13.2, 0.45, true)
    post(cream, sd * 4.2, -6.6, MAST3, 14.2, 0.42, true)
    post(cream, sd * 4.5, 13.3, MAST2, 14.2, 0.42, true)
    post(cream, sd * 5.6, -60.8, POOP, 14.6, 0.42, true)
    post(cream, sd * 2.0, 59.9, DK(59.9), 16.4, 0.45, true)
    // the winches, beside the booms' feet and clear of the crutches
    winch(L, sd * 4.9, -26.2, MAST4, sd)
    winch(L, sd * 1.1, -8.7, MAST3, sd)
    for (const y of [10.9, 15.8]) winch(L, sd * 4.0, y, MAST2, sd)
    winch(L, sd * 4.2, 42.6, BRIDGE + 0.1, sd)
    // the lockers on the main deck and at the boat deck's after edge
    block(white, white, rect(sd * 6.6 - 1.2, sd * 6.6 + 1.2, -17, -13.4), DK(-15) - 0.1, 10.3)
    block(white, white, rect(sd * 6.3 - 1.2, sd * 6.3 + 1.2, -50, -47.3), POOP - 0.04, 14.0)
    bollards(L, sd * 2.6, 66.4)
    bollards(L, sd * 5.3, 62.4)
    bollards(L, sd * 6.6, 53)
    bollards(L, sd * 4.0, -69.5)
    // the capstans on the after deck
    drum(white, sd * 1.8, -71.3, 0.45, 0.35, DK(-71.3) - 0.05, DK(-71.3) + 0.9, 10)
  }
  block(white, white, rect(-0.7, 0.7, -74, -72.8), 10, 10.9)
  block(white, white, rect(-1.1, 1.1, -68, -66.9), 9.9, 10.9)
  // the windlass, the chains' runs to the hawse pipes, their stoppers
  const zf = DK(62.5)
  box(grey, -1.75, 1.75, 61.7, 63.3, zf - 0.1, zf + 0.5)
  for (const x of [-1.45, -0.55, 0.55, 1.45]) disc(grey, [x, 62.5, zf + 0.95], [1, 0, 0], 0.72, 0.4, 12)
  disc(grey, [0, 62.5, zf + 0.95], [1, 0, 0], 0.25, 4.2, 8)
  for (const sd of [-1, 1]) {
    beam(grey, [sd * 0.75, 63.35, zf + 0.75], [sd * 0.75, 68.5, DK(68.5) + 0.5], 0.5, 0.22)
    box(grey, sd * 0.75 - 0.42, sd * 0.75 + 0.42, 68.5, 69.7, DK(69) - 0.15, DK(69) + 0.75)
    for (const y of [65, 67]) beam(grey, [sd * 0.75, y, DK(y) - 0.05], [sd * 0.75, y, zf + 0.75 - ((y - 63.35) / 5.15) * (zf + 0.75 - DK(68.5) - 0.5) - 0.05], 0.14)
  }
  // the glazed lift head on the main deck to port
  const lift = rect(-8.9, -5.6, 22.5, 26.1)
  block(white, grey, lift, DK(24) - 0.2, 14.1)
  windows(win, lift, 10.9, 13.6, 1.3, 0.25)
  // on the wheelhouse roof: a locker, the radar mast
  block(white, white, rect(-0.8, 0.8, 33.4, 35), 21.06, 21.7)
  beam(cream, [0, 36.6, 21.06], [0, 36.6, 24.2], 0.2)
  beam(cream, [-1.2, 36.6, 23.7], [1.2, 36.6, 23.7], 0.14)

  // ---- railings, each on the edge of its own deck
  const edge = (ys: number[], inset: number, z: (y: number) => number, sd: number) => ys.map((y) => [sd * (HD(y) - inset), y, z(y)] as V3)
  const span = (a: number, b: number, step: number) => Array.from({ length: Math.round((b - a) / step) + 1 }, (_, i) => a + i * step)
  for (const sd of [-1, 1]) {
    railing(white, edge(span(-25.6, 25.4, 3), 0.15, HT, sd), 0.7, false, 3)
    railing(white, edge(span(59, 75, 2), 0.15, HT, sd), 0.8, false, 2)
    railing(white, edge([-47.6, -50, -53, -56.5, -60, -63, -65.85], 0.15, () => POOP, sd), 1.0, false, 2.4)
    railing(white, edge(sd < 0 ? [-47.1, -46] : [-47.1, -40, -34.4, -30.6], 0.25, () => BOAT, sd), 1.0, false, 2.4)
    if (sd < 0) railing(white, edge([-36, -34.4, -30.6], 0.25, () => BOAT, sd), 1.0, false, 2.4)
    railing(white, [[sd * 5.6, 40.8, BRIDGE], [sd * 9.5, 40.8, BRIDGE], [sd * 9.82, 30, BRIDGE], [sd * 9.82, 26.65, BRIDGE], [sd * 6.2, 26.65, BRIDGE]], 1.0, false, 2.4)
    railing(white, [[sd * 5.48, 43.58, BRIDGE + 0.1], [sd * 5.48, 41.1, BRIDGE + 0.1]], 1.0, false, 1.4)
    railing(white, [[sd * 4.48, 58.6, 14.7], [sd * 4.48, 56.52, 14.7]], 1.0, false, 1.4)
    for (const [y0, y1, x, z] of [[-9.48, -3.82, 4.78, MAST3], [10.12, 16.48, 5.08, MAST2]] as const) railing(white, [[sd * x, y0, z], [sd * x, y1, z]], 1.0, false, 1.5)
    // the open gallery's stanchions, between the bulwark and the deck above
    for (let y = -62; y <= -33.5; y += 2.6) beam(white, [sd * (HD(y) - 0.15), y, HT(y) - 0.03], [sd * (HD(y) - 0.15), y, POOP - 0.28], 0.14)
    for (let y = -44; y <= -35; y += 3) beam(white, [sd * (HD(y) - 0.3), y, POOP - 0.03], [sd * (HD(y) - 0.3), y, BOAT - 0.28], 0.14)
    for (let y = 28; y <= 40; y += 3) beam(white, [sd * (HD(y) - 0.15), y, HT(y) - 0.03], [sd * (HD(y) - 0.15), y, BRIDGE - 0.18], 0.14)
  }
  railing(white, [[-HD(-65.85) + 0.15, -65.85, POOP], [HD(-65.85) - 0.15, -65.85, POOP]], 1.0, false, 2.2)
  railing(white, [[-5.48, 43.58, BRIDGE + 0.1], [5.48, 43.58, BRIDGE + 0.1]], 1.0, false, 2)
  railing(white, [[4.08, -47.5, BOAT], [4.08, -57.88, BOAT], [-4.08, -57.88, BOAT], [-4.08, -47.5, BOAT]].map(([x, y, z]) => [x, y, z - 0.01] as V3), 1.0, false, 2.4)
  railing(white, [[-3.28, -42.7, ROOF], [3.28, -42.7, ROOF], [3.28, -56.88, ROOF], [-3.28, -56.88, ROOF]], 1.0, true, 2.4)
  railing(white, [[-4.05, 35.6, 21.1], [-4.05, 33.8, 21.1], [-2.6, 32.2, 21.1], [0, 31.1, 21.1], [2.6, 32.2, 21.1], [4.05, 33.8, 21.1], [4.05, 35.6, 21.1]], 1.0, false, 2.4)

  // ---- the ladders: poop to after deck, boat deck to poop, mast houses to main deck
  const ladder = (x: number, y0: number, z0: number, y1: number, z1: number) => {
    for (const dx of [-0.38, 0.38]) beam(white, [x + dx, y0, z0], [x + dx, y1, z1], 0.08, 0.2)
    const n = Math.round((z1 - z0) / 0.32)
    for (let k = 1; k < n; k++) box(white, x - 0.35, x + 0.35, y0 + ((y1 - y0) * k) / n - 0.12, y0 + ((y1 - y0) * k) / n + 0.12, z0 + ((z1 - z0) * k) / n - 0.03, z0 + ((z1 - z0) * k) / n + 0.03)
  }
  for (const sd of [-1, 1]) {
    ladder(sd * 3.2, -67.7, DK(-67.7) + 0.1, -66.06, POOP - 0.15)
    ladder(sd * 4.2, -22.95, DK(-23) + 0.1, -24.56, MAST4 - 0.15)
    ladder(sd * 6.4, 55.3, DK(55.3) + 0.1, 58.1, 14.5)
  }

  // ---- portholes, lying in the hull's own side (Dahlstrøm Nielsen: groups forward, a row aft)
  const hole = (y: number, z: number, sd: number) => {
    const q = [[-0.24, -0.24], [0.24, -0.24], [0.24, 0.24], [-0.24, 0.24]].map(([a, b]) => side(y + a, z + b, sd))
    let n = nrm(crs(sub(q[1], q[0]), sub(q[3], q[0])))
    if (n[0] * sd < 0) n = mul(n, -1)
    facing(win, q.map((v) => add(v, mul(n, 0.07))), n)
  }
  for (const sd of [-1, 1]) {
    for (const y of [17, 18.6, 20.2, 28.4, 31.4, 33, 34.6, 40.6, 42.2, 46, 47.6, 49.2, 52.4, 54, 55.6, 64, 65.6, 67.2]) hole(y, 8.3 + (y > 60 ? 0.9 : 0), sd)
    for (const y of [2, 8, 20, 43, 52, 57, 62]) hole(y, 5.4, sd)
    for (const y of [-64, -60, -56, -53, -50, -47]) hole(y, 7.6, sd)
    for (const y of [-38, -34, -30, -27, -23]) hole(y, 8.6, sd)
  }
  void green
}

function build(detail: boolean): Layer[] {
  const L: Parts = { grey: new Part(), green: new Part(), white: new Part(), cream: new Part(), red: new Part(), win: new Part() }
  hull(L.grey, L.green, L.white)
  houses(L, detail)
  funnel(L, detail)
  masts(L, detail)
  sternCrane(L, detail)
  lifeboat(L, detail)
  post(L.cream, 0, -47.4, ROOF, 21.6, 0.32, detail) // the galley exhaust behind the funnel
  if (detail) fittings(L)
  return [
    { part: L.grey, material: finish('frieden-grey', 0xc3c9ce) },
    { part: L.green, material: finish('frieden-green', 0x4f9a7c) },
    { part: L.white, material: finish('frieden-white', 0xf1f0ea) },
    { part: L.cream, material: finish('frieden-cream', 0xe4d3a0) },
    { part: L.red, material: finish('frieden-red', 0xc9505a) },
    { part: L.win, material: { ...PALETTE.window } },
  ]
}

if (import.meta.main) await saveLods('rostock-traditionsschiff', 'Traditionsschiff Typ Frieden', build(false), build(true), {
  frame: 'x starboard, y bow, z up; metres; bearing 339.8; origin on the centre line at the waterline, mid-length',
  anchor: [54.141848, 12.0865663],
  bearing: 339.8,
})
