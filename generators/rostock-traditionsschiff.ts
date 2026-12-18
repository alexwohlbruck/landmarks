/**
 * Traditionsschiff Typ "Frieden" (ex "Dresden"), the 1957/58 Warnowwerft
 * freighter kept as the museum ship of the Schiffbau- und
 * Schifffahrtsmuseum Rostock in the IGA-Park, Schmarl: original procedural
 * geometry, CC0-1.0, no textures.
 *   bun generators/rostock-traditionsschiff.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-traditionsschiff.glb, the low model: the hull with its
 *   sheer, raked stem and cruiser stern, grey topsides over the green
 *   boot-top, the green deck; the four hatches with their covers; the
 *   bridge house in four tiers and the long aft house in three; the oval
 *   funnel with its red band; the six pairs of cream kingposts, two of
 *   them goalposts with crosstrees and topmasts; the stern crane; windows.
 *   The hull side rises a bulwark over the deck; the deck steps up to the
 *   forecastle at y 57.
 * - models/rostock-traditionsschiff.detail.glb: windows one by one, rows
 *   of portholes along the hull, the derricks resting over the hatches,
 *   the lifeboats, the railings on the bulwarks, the boat deck and the
 *   wheelhouse roof, the kingposts' cowl heads and lamp platforms, the
 *   stern crane's lattice jib, the windlass, bollards and ventilators on
 *   the forecastle, the radar mast on the wheelhouse.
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
 * and blue (Deutsche Seereederei); the forest of cream kingposts in pairs
 * with two goalposts; the big cream crane on the poop.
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
 *   decks, the hatches, the funnel at y -36.5, the kingpost pairs about
 *   8 m apart across the ship at y 13.7, -5 and -24.
 * - Surface model, 1 m: © GeoBasis-DE/M-V, DOM1 (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs), read in this frame over
 *   the water at 0.0 m NHN: main deck 9.5 m amidships, 11.9 forward,
 *   forecastle 14.6-16.5 from y 57, poop 10.2-10.5; hatch canopies 12.3-
 *   14.4; bridge house y 26.5-42 in tiers at 12.9, 16, 18.6 and 21.1; aft
 *   house y -67 to -26.5 at 12.4, boat deck 14.4, top 17.0; funnel top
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
 *     NIK 7966.jpg" and "... NIK 7997.jpg", CC BY 4.0,
 *     https://commons.wikimedia.org/wiki/File:Mecklenburg-Vorpommern,_Rostock,_Museumsschiff_%27Dresden%27_NIK_7966.jpg
 *     https://commons.wikimedia.org/wiki/File:Mecklenburg-Vorpommern,_Rostock,_Museumsschiff_%27Dresden%27_NIK_7997.jpg
 *     (the bow and the bridge from the port bow; the forecastle deck, its
 *     windlass and green paint; colours);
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
 * Left out: the name and port lettering on bow and stern, the anchors in
 * their recesses, the rigging (stays, shrouds, topping lifts), most ventilators,
 * the gangways and their piers (the map's), the flags.
 *
 * Doubts: the port and starboard sides are drawn alike. The posts'
 * heights rest on two photos scaled by the DOM, about +-1.5 m. The
 * bulwark height is a compromise between the DOM's deck and the photos'
 * side height. The short pair on the aft house and the slim mast behind
 * the funnel are placed from the photos and one DOM spike each. The hull
 * under the flare of the bow is simplified to straight sections.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import { add, sub, mul, nrm, facing, tri, taper, beam, box, drum, extrudeX, panel, railing } from './rostock-stadthafen-kran-1'

type Layer = { part: Part; material: MaterialSpec }

const pl = (t: [number, number][]) => (y: number) => {
  if (y <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (y <= t[i][0]) {
    const [y0, v0] = t[i - 1], [y1, v1] = t[i]
    return v0 + ((v1 - v0) * (y - y0)) / (y1 - y0)
  }
  return t[t.length - 1][1]
}

// ---------------------------------------------------------------- hull
const STERN = -78, STEM = 78
/** Half-breadth at the deck edge. */
const HD = pl([[-78, 0], [-77.6, 2.2], [-76.6, 4.0], [-75, 5.5], [-72.5, 6.9], [-69, 8.0], [-64, 9.0], [-57, 9.7], [-48, 10], [33, 10], [40, 9.8], [47, 9.3], [54, 8.4], [60, 7.2], [65, 5.8], [69.5, 4.2], [73, 2.7], [76, 1.3], [78, 0]])
/** Half-breadth at the waterline, over its own (shorter) length. */
const HW = pl([[-73.5, 0], [-73, 2.6], [-71, 5.2], [-67.5, 7.2], [-62, 8.8], [-55, 9.7], [-46, 10], [30, 10], [38, 9.6], [46, 8.6], [53, 7.0], [59, 5.0], [64, 3.0], [68, 1.3], [70.5, 0]])
/** Where a deck station's waterline point lies (the stem and stern overhang). */
const WY = pl([[-78, -73.5], [-64, -62.5], [-48, -47.5], [33, 33], [56, 54], [78, 70.5]])
/** The top of the hull side (the bulwark's top line): one smooth sheer. */
const HT = pl([[-78, 11.6], [-70, 11.4], [-45, 10.9], [0, 10.7], [25, 11.0], [40, 11.8], [50, 13.0], [57, 14.8], [66, 15.9], [72, 16.6], [78, 17.4]])
/** The deck (DOM): the main deck, the step up to the forecastle at y 57, the poop. */
const DK = pl([[-78, 10.5], [-68, 10.2], [-50, 9.8], [0, 9.5], [25, 9.9], [40, 11.0], [54, 11.9], [56.9, 11.9], [57, 14.6], [66, 15.2], [72, 15.6], [78, 16.5]])
const BOOT = 2.0, BULWARK = 0.3
const STATIONS = [-78, -77.6, -76.6, -75, -72.5, -69, -64, -57, -48, -36, -24, -12, 0, 12, 24, 33, 40, 47, 54, 56.9, 57, 60, 65, 69.5, 73, 76, 78]

/** A quad that drops its degenerate half, wound to face `out`. */
function quad(p: Part, q: V3[], out: V3) {
  const area = (a: V3, b: V3, c: V3) => {
    const u = sub(b, a), v = sub(c, a)
    return Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
  }
  if (area(q[0], q[1], q[2]) > 1e-6) tri(p, q[0], q[1], q[2], out)
  if (area(q[0], q[2], q[3]) > 1e-6) tri(p, q[0], q[2], q[3], out)
}

function hull(grey: Part, green: Part, white: Part) {
  const st = STATIONS.map((y) => {
    const t = HT(y), yw = WY(y), hi = Math.max(0, HD(y) - BULWARK)
    const W = (sd: number): V3 => [sd * HW(yw), yw, 0]
    const T = (sd: number): V3 => [sd * HD(y), y, t]
    const B = (sd: number): V3 => add(W(sd), mul(sub(T(sd), W(sd)), BOOT / t))
    const I = (sd: number): V3 => [sd * hi, y, t]
    // Where the stem and stern overhang, the side rakes: at the deck's
    // height it stands inboard of the bulwark's top. Put the deck's edge
    // there, so the bulwark's inner face doesn't poke out through the
    // raked side (it showed its back from outside).
    const rake = y < -48 || y > 57
    const fd = DK(y) / t
    const yd = rake ? yw + (y - yw) * fd : y
    const hd = rake ? Math.max(0, HW(yw) + (HD(y) - HW(yw)) * fd - BULWARK) : hi
    const D = (sd: number): V3 => [sd * hd, yd, DK(y)]
    return { W, T, B, I, D, y }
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
    // the deck; the forecastle's front bulkhead where the deck steps up
    if (DK(b.y) - DK(a.y) > 1) quad(white, [a.D(-1), a.D(1), b.D(1), b.D(-1)], [0, -1, 0])
    else quad(green, [a.D(-1), a.D(1), b.D(1), b.D(-1)], [0, 0, 1])
  }
}

/** The deck's height at y. */
const deck = (y: number) => DK(y)

// ---------------------------------------------------------------- superstructure
function windowsAlong(win: Part, x: number, y0: number, y1: number, z0: number, z1: number, w: number, gap: number, sd: number) {
  // panels on a side wall at x, facing sd
  const n = Math.max(1, Math.floor((y1 - y0 + gap) / (w + gap)))
  const used = n * w + (n - 1) * gap, start = (y0 + y1 - used) / 2
  for (let k = 0; k < n; k++) {
    const a = start + k * (w + gap), b = a + w
    panel(win, [[x, a, z0], [x, b, z0], [x, b, z1], [x, a, z1]], [sd, 0, 0])
  }
}
function windowsAcross(win: Part, y: number, x0: number, x1: number, z0: number, z1: number, w: number, gap: number, sd: number) {
  const n = Math.max(1, Math.floor((x1 - x0 + gap) / (w + gap)))
  const used = n * w + (n - 1) * gap, start = (x0 + x1 - used) / 2
  for (let k = 0; k < n; k++) {
    const a = start + k * (w + gap), b = a + w
    panel(win, [[a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1]], [0, sd, 0])
  }
}

type Tier = { x: number; y0: number; y1: number; z0: number; z1: number; win?: boolean }

function tiers(white: Part, roof: Part, win: Part, list: Tier[], detail: boolean) {
  for (const t of list) {
    box(white, -t.x, t.x, t.y0, t.y1, t.z0, t.z1 - 0.12)
    box(roof, -t.x + 0.05, t.x - 0.05, t.y0 + 0.05, t.y1 - 0.05, t.z1 - 0.12, t.z1)
    if (!t.win) continue
    const wz0 = t.z0 + 1.0, wz1 = t.z1 - 0.9
    const ww = detail ? 0.9 : 1.8, gap = detail ? 1.3 : 2.0
    for (const sd of [-1, 1]) windowsAlong(win, sd * t.x, t.y0 + 1.2, t.y1 - 1.2, wz0, wz1, ww, gap, sd)
    for (const [y, sd] of [[t.y1, 1], [t.y0, -1]] as [number, number][]) windowsAcross(win, y, -t.x + 1.2, t.x - 1.2, wz0, wz1, ww, gap, sd)
  }
}

/** A hatch: its coaming and a low gabled cover. */
function hatch(white: Part, roof: Part, y0: number, y1: number, hx: number, h: number, ridge: number) {
  const z0 = Math.min(deck(y0), deck(y1)) - 0.2, zt = Math.max(deck(y0), deck(y1)) + h
  box(white, -hx, hx, y0, y1, z0, zt)
  extrudeYRoof(roof, hx, y0, y1, zt, ridge)
}
/** A gabled roof over x in [-hx, hx], ridge along y. */
function extrudeYRoof(p: Part, hx: number, y0: number, y1: number, z: number, ridge: number) {
  const L: V3 = [-hx, 0, z], R: V3 = [hx, 0, z], T: V3 = [0, 0, z + ridge]
  const at = (q: V3, y: number): V3 => [q[0], y, q[2]]
  facing(p, [at(L, y0), at(T, y0), at(T, y1), at(L, y1)], [-ridge, 0, hx])
  facing(p, [at(T, y0), at(R, y0), at(R, y1), at(T, y1)], [ridge, 0, hx])
  tri(p, at(L, y0), at(R, y0), at(T, y0), [0, -1, 0])
  tri(p, at(L, y1), at(R, y1), at(T, y1), [0, 1, 0])
}

/** The oval funnel (DOM: y -40 to -33, top 22.8), raked aft, with the red band. */
function funnel(cream: Part, red: Part, detail: boolean) {
  const n = detail ? 20 : 14, ax = 2.4, ay = 3.7, cy = -36.5, z0 = 16.8, z1 = 23.2, rake = 0.8
  const bands: [number, number, Part][] = [[z0, 19.9, cream], [19.9, 21.5, red], [21.5, z1, cream]]
  const ring = (z: number): V3[] => Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n
    return [ax * Math.cos(a), cy - rake * ((z - z0) / (z1 - z0)) + ay * Math.sin(a), z]
  })
  for (const [za, zb, p] of bands) {
    const A = ring(za), B = ring(zb)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const m = mul(add(A[i], A[j]), 0.5)
      facing(p, [A[i], A[j], B[j], B[i]], [m[0], m[1] - cy, 0])
    }
  }
  const T = ring(z1), C: V3 = [0, cy - rake, z1 - 0.5]
  for (let i = 0; i < n; i++) tri(cream, T[i], T[(i + 1) % n], C, [0, 0, 1])
}

/** A kingpost: a tapered round post, with a cowl head in the detail model. */
function post(cream: Part, x: number, y: number, zb: number, zt: number, detail: boolean, r = 0.7) {
  const n = detail ? 12 : 8
  drum(cream, x, y, r, r * 0.75, zb, zt, n)
  if (detail) {
    drum(cream, x, y, r * 0.75, r * 1.05, zt, zt + 0.5, n)
    drum(cream, x, y, r * 1.05, r * 1.05, zt + 0.5, zt + 1.3, n)
    drum(cream, x, y, r * 1.05, 0.15, zt + 1.3, zt + 1.6, n)
  }
}

/**
 * The cargo gear, stern to bow. Positions: orthophoto and the DOM's spikes;
 * heights: the photos scaled by the bridge and funnel tops (the DOM reads
 * the posts 21-28 m, too low for 1 m posts).
 */
type Pair = { y: number; x: number; top: number; base?: number; goal?: { bar: number; topmast: number }; boom?: number }
const PAIRS: Pair[] = [
  { y: -63, x: 3.6, top: 19.5, base: 12.4 }, // the short pair on the aft house
  { y: -24.5, x: 4.4, top: 27, boom: 12 }, // before the aft house, over hatch 4
  { y: -6, x: 3.8, top: 34, goal: { bar: 31.5, topmast: 41 }, boom: 13 }, // the main mast
  { y: 13.7, x: 4.2, top: 27, boom: 11 },
  { y: 28.5, x: 5.0, top: 34, base: 12.9, goal: { bar: 31.5, topmast: 40 } }, // the bridge's goalpost
  { y: 42.6, x: 3.6, top: 29, boom: 12 }, // at the bridge front, over hatch 1
]

function masts(cream: Part, detail: boolean) {
  for (const m of PAIRS) {
    const zb = m.base ?? deck(m.y) - 0.2
    for (const sd of [-1, 1]) post(cream, sd * m.x, m.y, zb, m.top, detail)
    if (m.goal) {
      beam(cream, [-m.x - 0.4, m.y, m.goal.bar], [m.x + 0.4, m.y, m.goal.bar], detail ? 0.5 : 0.7, detail ? 0.6 : 0.8)
      drum(cream, 0, m.y, detail ? 0.28 : 0.38, detail ? 0.16 : 0.3, m.goal.bar, m.goal.topmast, detail ? 8 : 6)
      if (detail) {
        box(cream, -1.2, 1.2, m.y - 0.8, m.y + 0.8, m.goal.bar + 0.4, m.goal.bar + 0.55)
        beam(cream, [-2.2, m.y, m.goal.topmast - 2.5], [2.2, m.y, m.goal.topmast - 2.5], 0.14, 0.14)
      }
    }
    if (detail && m.boom) {
      // the derricks, lowered and resting forward over the hatch
      for (const sd of [-1, 1]) {
        const z = deck(m.y)
        const heel: V3 = [sd * (m.x - 0.5), m.y + 0.6, z + 2.0]
        const head: V3 = [sd * (m.x - 1.6), m.y + m.boom, z + 3.6]
        taper(cream, heel, head, 0.42, 0.42, 0.3, 0.3)
      }
    }
  }
}

/** The cream deck crane on the poop (DOM spike at y -72), jib raised aft. */
function sternCrane(cream: Part, detail: boolean) {
  const y = -71.5, zb = deck(y)
  drum(cream, 0, y, 1.2, 1.0, zb - 0.2, zb + 3.0, detail ? 12 : 8)
  box(cream, -1.4, 1.4, y - 1.6, y + 2.2, zb + 3.0, zb + 5.6)
  const heel: V3 = [0, y - 0.8, zb + 4.6]
  const dir = nrm([-0.3, -0.55, 0.78])
  const L = 17, tip = add(heel, mul(dir, L))
  if (!detail) taper(cream, heel, tip, 1.0, 0.9, 0.5, 0.5)
  else {
    const side = nrm([0.88, -0.48, 0])
    const up: V3 = nrm([dir[1] * side[2] - dir[2] * side[1], dir[2] * side[0] - dir[0] * side[2], dir[0] * side[1] - dir[1] * side[0]])
    const C = (t: number, i: number, j: number) => add(add(heel, mul(dir, L * t)), add(mul(side, i * (0.45 - 0.2 * t)), mul(up, j * (0.4 - 0.18 * t))))
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) beam(cream, C(0, i, j), C(1, i, j), 0.14, 0.14, up)
    const n = 7
    for (let k = 0; k < n; k++) {
      const a = k / n, b = (k + 1) / n, z = k % 2 ? 1 : -1
      for (const i of [-1, 1]) beam(cream, C(a, i, -z), C(b, i, z), 0.08, 0.08, up)
      for (const j of [-1, 1]) beam(cream, C(a, -z, j), C(b, z, j), 0.08, 0.08, up)
    }
    box(cream, tip[0] - 0.3, tip[0] + 0.3, tip[1] - 0.3, tip[1] + 0.3, tip[2] - 0.4, tip[2] + 0.2)
  }
}

function build(detail: boolean): Layer[] {
  const grey = new Part(), green = new Part(), white = new Part(), cream = new Part(), red = new Part(), win = new Part()
  hull(grey, green, white)

  // hatches and the white canopies over them (DOM tops 12.3-14.4)
  hatch(white, white, 45, 55, 4.6, 0.6, 0.6)
  hatch(white, white, 17, 26, 5.0, 1.1, 0.8)
  hatch(white, white, -3.5, 11.5, 5.2, 3.0, 1.8)
  hatch(white, white, -22, -8.5, 5.0, 2.5, 1.2)

  // the bridge house (DOM y 26.5-42, tiers at 12.9, 16, 18.6, 21.1)
  tiers(white, grey, win, [
    { x: 9.6, y0: 26.5, y1: 42, z0: deck(26.5) - 0.2, z1: 12.9, win: true },
    { x: 8.0, y0: 28.5, y1: 41.6, z0: 12.9, z1: 16.0, win: true },
    { x: 6.6, y0: 29.5, y1: 41.2, z0: 16.0, z1: 18.6, win: true },
    { x: 4.8, y0: 30.5, y1: 41.0, z0: 18.6, z1: 21.1, win: true },
  ], detail)
  box(white, -10, 10, 37.2, 39.6, 18.0, 18.55) // the bridge wings (their top just under the tier's roof, so the roof alone shows there)
  panel(win, [[-4.6, 41.0, 19.5], [4.6, 41.0, 19.5], [4.6, 41.0, 20.4], [-4.6, 41.0, 20.4]], [0, 1, 0])

  // the aft house (DOM: 12.4 over y -67..-27, 14.4 boat deck, 17.0 top)
  tiers(white, grey, win, [
    { x: 9.6, y0: -67, y1: -26.5, z0: deck(-26.5) - 0.2, z1: 12.4, win: true },
    { x: 8.6, y0: -58, y1: -29.5, z0: 12.4, z1: 14.4, win: true },
    { x: 7.6, y0: -35, y1: -29.8, z0: 14.4, z1: 17.0, win: true },
    { x: 3.6, y0: -58, y1: -35, z0: 14.4, z1: 17.0, win: detail },
  ], detail)
  funnel(cream, red, detail)
  masts(cream, detail)
  sternCrane(cream, detail)
  post(cream, 0, -51, 17.0, 22.5, detail, 0.3) // the slim mast behind the funnel

  if (detail) {
    // the lifeboats on the boat deck, one a side (DOM y -48 to -40)
    for (const sd of [-1, 1]) {
      const yc = -44, prof: [number, number][] = [[-3.6, 15.0], [3.6, 15.0], [4.0, 15.9], [3.2, 16.2], [-3.2, 16.2], [-4.0, 15.9]]
      extrudeX(cream, prof.map(([y, z]) => [yc + y, z] as [number, number]), sd * 6.6 - 1.1, sd * 6.6 + 1.1)
      for (const dy of [-2.6, 2.6]) beam(white, [sd * 8.2, yc + dy, 14.4], [sd * 7.4, yc + dy, 16.6], 0.15, 0.15)
    }
    // portholes: rows along the hull
    for (const sd of [-1, 1]) for (const [ya, yb, dz] of [[-66, -30, 2.6], [-22, 22, 3.2], [44, 70, 2.8]] as [number, number, number][]) {
      for (let y = ya; y <= yb; y += 4.4) {
        const z = HT(y) - dz, x = sd * HD(y)
        panel(win, [[x, y - 0.25, z - 0.25], [x, y + 0.25, z - 0.25], [x, y + 0.25, z + 0.25], [x, y - 0.25, z + 0.25]], [sd, 0, 0], 0.04)
      }
    }
    // railings on the bulwark tops of the open decks and on the house roofs
    for (const sd of [-1, 1]) {
      const pts: V3[] = []
      for (let y = -76; y <= 76.5; y += 3) pts.push([sd * (HD(y) - 0.15), y, HT(y)])
      railing(white, pts, 0.9, false, 3.0)
    }
    railing(white, [[-8.4, -58, 14.4], [-8.4, -29.6, 14.4]], 1.0, false, 2.5)
    railing(white, [[8.4, -58, 14.4], [8.4, -29.6, 14.4]], 1.0, false, 2.5)
    railing(white, [[-4.6, 30.6, 21.1], [4.6, 30.6, 21.1], [4.6, 40.9, 21.1], [-4.6, 40.9, 21.1]], 1.0, true, 2.5)
    // the windlass, bollards and ventilators on the forecastle
    for (const sd of [-1, 1]) {
      box(grey, sd * 1.0 - 0.6, sd * 1.0 + 0.6, 66, 68.5, deck(67) - 0.1, deck(67) + 1.2)
      drum(grey, sd * 4.2, 62, 0.3, 0.3, deck(62) - 0.1, deck(62) + 0.8, 8)
      drum(cream, sd * 3.0, 58.5, 0.5, 0.4, deck(58.5) - 0.1, deck(58.5) + 2.6, 10)
    }
    // the radar mast on the wheelhouse
    beam(cream, [0, 35, 21.1], [0, 35, 24.0], 0.2, 0.2)
    beam(cream, [-1.2, 35, 23.6], [1.2, 35, 23.6], 0.12, 0.12)
  }

  return [
    { part: grey, material: finish('frieden-grey', 0xc3c9ce) },
    { part: green, material: finish('frieden-green', 0x4f9a7c) },
    { part: white, material: finish('frieden-white', 0xf1f0ea) },
    { part: cream, material: finish('frieden-cream', 0xe4d3a0) },
    { part: red, material: finish('frieden-red', 0xc9505a) },
    { part: win, material: { ...PALETTE.window } },
  ]
}

if (import.meta.main) await saveLods('rostock-traditionsschiff', 'Traditionsschiff Typ Frieden', build(false), build(true), {
  frame: 'x starboard, y bow, z up; metres; bearing 339.8; origin on the centre line at the waterline, mid-length',
  anchor: [54.141848, 12.0865663],
  bearing: 339.8,
})
