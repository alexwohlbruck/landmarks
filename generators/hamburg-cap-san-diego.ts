/**
 * Cap San Diego, museum cargo ship at the Überseebrücke (Deutsche Werft,
 * Hamburg, 1961; one of the six "Cap San" class of Hamburg Süd; museum ship
 * since 1986): original procedural geometry, CC0-1.0.
 * bun generators/hamburg-cap-san-diego.ts
 * Writes models/hamburg-cap-san-diego.glb (Low: the hull with its sheer,
 * forecastle and poop, the white superstructure in its tiers with the
 * bridge, the broad funnel with its red top and the slim exhaust stack, the
 * fore and aft masts with their crosstrees, the square cargo posts with
 * their T heads, the topped-up derricks, the two deck cranes, the hatches) and
 * models/hamburg-cap-san-diego.detail.glb (High: the same plus the rows of
 * windows and portholes, lifeboats in their davits, the bridge wings, the
 * rails, the anchors, the derricks' topping lifts and the masts' stays as
 * thin members).
 *
 * Frame: x to starboard, y to the bow, z up, metres. The bow points
 * west-north-west: bearing 298.1, the long axis of the OSM hull outline,
 * its sharp end west (orthophoto; the bow-on photos are taken from the
 * Überseebrücke's west end). Origin = the outline's centroid,
 * 9.9762433 E, 53.5431914 N.
 *
 * Waterline. The ship floats: y = 0 is the waterline and nothing under the
 * water is modelled; the hull is closed by a flat bottom at the waterline.
 * Mapterhorn reads the harbour as flat at 0.0-0.1 m under the hull (it
 * rises only on the Überseebrücke's pontoon side, beyond the hull), so the
 * hull stands on the drawn water with no lift. terrain.ts check: ok, ok.
 *
 * Hull colours. The hull is white above red, not black: white topsides with
 * a red boot-topping on every photo from 2015 to 2026 (the original Hamburg
 * Süd livery was the same).
 *
 * Sources
 * - OSM way/137318607 (building=ship, floating=yes, wikidata Q858079),
 *   (c) OpenStreetMap contributors, ODbL: the hull at the rail, 158.7 m
 *   stem to stern, 22 m wide.
 * - Published (de/en.wikipedia "Cap San Diego"): length 159.4 m, beam
 *   21.47 m, draught 8.44 m (loaded).
 * - LGV Hamburg 2024 true orthophoto (DOP 20 cm), Freie und Hansestadt
 *   Hamburg, LGV, Datenlizenz Deutschland Namensnennung 2.0
 *   (dl-de/by-2-0): the hull's plan and which end is the bow. The ship
 *   itself is smeared in the true orthophoto; its shadow shows the masts.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Cap San Diego IMO 5060794 G Hamburg 08-05-2026 (1)", Wolfgang Fricke,
 *     CC BY 3.0 (the port side under way: heights, stations of every mast,
 *     the superstructure's tiers)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_IMO_5060794_G_Hamburg_08-05-2026_(1).jpg
 *   "Cap San Diego - Hamburg 01" and "02", Llez, CC BY-SA 3.0 (the bow
 *     quarter and bow-on, 2026: the bow's height, the funnel, the foremast)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_-_Hamburg_01.jpg
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_-_Hamburg_02.jpg
 *   "Cap San Diego IMO 5060794 G Hamburg 09-05-2025 (1)", Wolfgang Fricke,
 *     CC BY 3.0 (the starboard side)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_IMO_5060794_G_Hamburg_09-05-2025_(1).jpg
 *   "Cap San Diego (ship, 1962) in Hamburg, 2022", Tdn70, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_(ship,_1962)_in_Hamburg,_2022.jpg
 *   "Cap San Diego im Hafen", TeKappa, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_im_Hafen.jpg
 *
 * Measured / published / estimated
 * - From OSM: the plan; the beam as published.
 * - Measured on the 2026 port-side photo, scaled from the red boot-topping
 *   (3.3 m, from the bow-on photo and the published beam): main deck 9.3 m
 *   above the water amidships, forecastle deck to 13 m at the stem, poop
 *   10.8 m; superstructure decks 11.6, 14.0, 16.0, bridge roof 18.2 m; the
 *   funnel's red top 20.6 m; the exhaust stack 25.5 m; foremast 33 m, its
 *   crosstree 26 m; mainmast aft 31 m; cargo posts 28 m; cranes 30 m.
 * - Estimated: stations along the hull (from the photo, corrected for its
 *   angle: the bow end is foreshortened), the derricks' lengths and angles,
 *   the hatches (not visible from the ground), the lifeboats.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
// Hull plan from OSM, in the ship frame: [y at the rail, half-beam, y at the
// waterline, half-beam at the waterline, rail height].
const ST: [number, number, number, number, number][] = [
  [-78.9, 0.0, -76.0, 0.0, 10.9],
  [-77.6, 2.1, -75.4, 1.2, 10.9],
  [-73.3, 5.0, -72.0, 3.6, 10.85],
  [-66.0, 7.2, -65.5, 6.2, 10.8],
  [-62.8, 7.9, -62.6, 7.0, 10.8],
  [-62.5, 7.95, -62.3, 7.05, 9.6],
  [-52.0, 9.6, -52.0, 8.9, 9.45],
  [-30.0, 10.7, -30.0, 10.3, 9.3],
  [12.9, 10.75, 12.9, 10.4, 9.3],
  [30.0, 10.6, 30.0, 10.0, 9.45],
  [43.4, 10.4, 43.6, 9.1, 9.7],
  [52.0, 9.3, 52.5, 7.6, 9.9],
  [52.3, 9.25, 52.8, 7.55, 12.0],
  [57.1, 8.7, 58.0, 6.5, 12.2],
  [71.6, 5.1, 70.0, 2.3, 12.7],
  [78.4, 1.7, 73.5, 0.5, 13.0],
  [79.8, 0.0, 74.0, 0.0, 13.1],
]
const BOOT = 3.3, BULW = 1.1
const railAt = (y: number) => {
  let s = ST.findIndex(([yr]) => yr > y) - 1
  if (s < 0) s = 0
  if (s > ST.length - 2) s = ST.length - 2
  const f = Math.min(Math.max((y - ST[s][0]) / (ST[s + 1][0] - ST[s][0]), 0), 1)
  return { B: ST[s][1] + (ST[s + 1][1] - ST[s][1]) * f, z: ST[s][4] + (ST[s + 1][4] - ST[s][4]) * f }
}
const deckZ = (y: number) => railAt(y).z - BULW

function build(D: boolean) {
  const white = new Part(), red = new Part(), deck = new Part(), win = new Part(), dark = new Part(), grey = new Part()

  // ---- helpers -------------------------------------------------------------
  function poly(p: Part, pts: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const q = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...pts].reverse() : pts
    for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
  }
  function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part = p) {
    poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    poly(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    poly(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    poly(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    poly(top, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  }
  /** A tier with rounded front corners: a plan ring extruded, capped. */
  function tier(p: Part, ring: XY[], z0: number, z1: number, top: Part = p) {
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      const o: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
      poly(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], o)
    }
    poly(top, ring.map(([x, y]): V3 => [x, y, z1]), [0, 0, 1])
  }
  /** Plan of a block from y0 to y1, half-width h, the front (y1) rounded with radius r. */
  const plan = (y0: number, y1: number, h: number, r: number, rb = 0.6): XY[] => {
    const pts: XY[] = [[-h + rb, y0], [h - rb, y0], [h, y0 + rb]]
    const n = D ? 6 : 3
    for (let i = 0; i <= n; i++) { const a = (Math.PI / 2) * i / n; pts.push([h - r + r * Math.cos(a), y1 - r + r * Math.sin(a)]) }
    for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + (Math.PI / 2) * i / n; pts.push([-h + r + r * Math.cos(a), y1 - r + r * Math.sin(a)]) }
    pts.push([-h, y0 + rb])
    return pts
  }
  function rod(p: Part, a: V3, b: V3, r0: number, r1 = r0, n = 6, capEnd = true) {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d)
    const t: V3 = [d[0] / L, d[1] / L, d[2] / L]
    const h: V3 = Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    let u: V3 = [t[1] * h[2] - t[2] * h[1], t[2] * h[0] - t[0] * h[2], t[0] * h[1] - t[1] * h[0]]
    const lu = Math.hypot(...u); u = [u[0] / lu, u[1] / lu, u[2] / lu]
    const v: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]
    const ring = (c: V3, r: number) => Array.from({ length: n }, (_, i) => {
      const ang = (i + 0.5) * 2 * Math.PI / n
      return [c[0] + r * (Math.cos(ang) * u[0] + Math.sin(ang) * v[0]), c[1] + r * (Math.cos(ang) * u[1] + Math.sin(ang) * v[1]), c[2] + r * (Math.cos(ang) * u[2] + Math.sin(ang) * v[2])] as V3
    })
    const A = ring(a, r0), B = ring(b, r1)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      poly(p, [A[i], A[j], B[j], B[i]], [A[i][0] + A[j][0] - 2 * a[0], A[i][1] + A[j][1] - 2 * a[1], A[i][2] + A[j][2] - 2 * a[2]])
    }
    if (capEnd) poly(p, B, t)
  }
  const line = (a: V3, b: V3, r = 0.06) => rod(dark, a, b, r, r, 3, false)
  /** Windows in a row along a flat face at x = side * h, from y0 to y1. */
  const sideRow = (side: number, h: number, y0: number, y1: number, z0: number, z1: number, step: number, w: number) => {
    for (let y = y0 + step / 2; y < y1; y += step) {
      const x = side * (h + 0.06)
      poly(win, [[x, y - w / 2, z0], [x, y + w / 2, z0], [x, y + w / 2, z1], [x, y - w / 2, z1]], [side, 0, 0])
    }
  }

  // ---- hull ----------------------------------------------------------------
  const at = (s: number, side: number, z: number): V3 => {
    const [yr, B, yw, bw, zr] = ST[s], t = Math.min(z / zr, 1)
    return [side * (bw + (B - bw) * t), yw + (yr - yw) * t, z]
  }
  for (const side of [-1, 1]) for (let s = 0; s < ST.length - 1; s++) {
    const za = ST[s][4], zb = ST[s + 1][4]
    poly(red, [at(s, side, 0), at(s + 1, side, 0), at(s + 1, side, BOOT), at(s, side, BOOT)], [side, 0, 0.1])
    poly(white, [at(s, side, BOOT), at(s + 1, side, BOOT), at(s + 1, side, zb), at(s, side, za)], [side, 0, 0.1])
  }
  for (let s = 0; s < ST.length - 1; s++)
    poly(red, [at(s, -1, 0), at(s, 1, 0), at(s + 1, 1, 0), at(s + 1, -1, 0)], [0, 0, -1])
  // Bulwark inner face, rail cap, and the decks (main, forecastle, poop).
  // It follows the hull's rake at bow and stern so it never pokes out of the hull.
  const inner = (s: number, side: number, z: number): V3 => {
    const o = at(s, side, z)
    return [side * Math.max(Math.abs(o[0]) - 0.3, 0), o[1], z]
  }
  for (let s = 0; s < ST.length - 1; s++) {
    const za = ST[s][4], zb = ST[s + 1][4]
    for (const side of [-1, 1]) {
      poly(white, [at(s, side, za), at(s + 1, side, zb), inner(s + 1, side, zb), inner(s, side, za)], [0, 0, 1])
      poly(white, [inner(s, side, za - BULW), inner(s + 1, side, zb - BULW), inner(s + 1, side, zb), inner(s, side, za)], [-side, 0, 0])
    }
    poly(deck, [inner(s, -1, za - BULW), inner(s, 1, za - BULW), inner(s + 1, 1, zb - BULW), inner(s + 1, -1, zb - BULW)], [0, 0, 1])
  }
  // The break of the forecastle and of the poop: white bulkheads across the deck.
  for (const [s, face] of [[11, 1], [4, -1]] as [number, number][]) {
    const lo = ST[s + (face > 0 ? 0 : 1)], hi = ST[s + (face > 0 ? 1 : 0)]
    const y = hi[0], h = hi[1] - 0.3
    poly(white, [[-h, y, lo[4] - BULW], [h, y, lo[4] - BULW], [h, y, hi[4] - BULW], [-h, y, hi[4] - BULW]], [0, -face, 0])
  }
  // Portholes and the anchors (detail).
  if (D) {
    for (const side of [-1, 1]) for (let y = -70; y <= 66; y += 3.2) {
      if (y > -34 && y < 18) continue
      const { B } = railAt(y), z = deckZ(y) - 1.6, x = side * (B - 0.12)
      poly(win, [[x, y - 0.25, z - 0.25], [x, y + 0.25, z - 0.25], [x, y + 0.25, z + 0.25], [x, y - 0.25, z + 0.25]], [side, 0, 0])
    }
    for (const side of [-1, 1]) {
      const y = 72.5, { B } = railAt(y)
      box(dark, side * (B - 0.6) - 0.7, side * (B - 0.6) + 0.7, y - 0.9, y + 0.9, 9.0, 10.6)
    }
  }
  // Hatches: low coamings with grey covers.
  for (const [y0, y1] of [[34, 43], [45.5, 51], [-46, -37], [-60, -51]]) {
    const z = deckZ((y0 + y1) / 2)
    box(white, -4.6, 4.6, y0, y1, z, z + 1.3, grey)
  }

  // ---- superstructure ------------------------------------------------------------
  const zd = deckZ(0)
  tier(white, plan(-32, 17, 9.8, 3.0), zd, 11.6, deck)
  tier(white, plan(-28, 16, 9.4, 2.6), 11.6, 14.0, deck)
  tier(white, plan(-17, 14.6, 8.0, 2.2), 14.0, 16.0, deck)
  // The bridge with its wings out to the ship's side.
  tier(white, plan(6.5, 14.2, 7.0, 1.8), 16.0, 18.2, grey)
  box(white, -10.4, 10.4, 12.0, 14.2, 16.0, 16.3)
  // the funnel: a broad, low casing with rounded ends and a red top
  {
    const ring = (h: number, y0: number, y1: number): XY[] => {
      const n = D ? 8 : 4
      const out: XY[] = []
      for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; out.push([h * Math.cos(a), y1 - h + h * Math.sin(a)]) }
      for (let i = 0; i <= n; i++) { const a = Math.PI + Math.PI * i / n; out.push([h * Math.cos(a), y0 + h + h * Math.sin(a)]) }
      return out
    }
    tier(white, ring(5.4, -24, 4.5), 16.0, 18.6, red)
    tier(red, ring(5.2, -23.8, 4.3), 18.6, 20.0, red)
    tier(red, ring(4.0, -22.4, 2.9), 20.0, 20.6, red)
    for (const side of [-1, 1]) sideRow(side, 5.4, -18, 0, 17.0, 17.9, D ? 2.0 : 4.0, D ? 0.8 : 1.6)
  }
  // the slim exhaust stack behind the bridge
  rod(white, [0, -2.0, 19.0], [0, -2.0, 25.0], 1.2, 1.1, D ? 12 : 8)
  rod(dark, [0, -2.0, 25.0], [0, -2.0, 25.5], 1.1, 1.1, D ? 12 : 8)
  // windows: the superstructure's rows, the bridge front
  {
    const step = D ? 1.6 : 3.2, w = D ? 0.8 : 1.6
    for (const side of [-1, 1]) {
      sideRow(side, 9.8, -30, 14, 9.9, 10.8, step, w)
      sideRow(side, 9.4, -26, 13.5, 12.1, 13.0, step, w)
      sideRow(side, 8.0, -15, 12.4, 14.6, 15.4, step, w)
    }
    const fy = 14.06
    poly(win, [[-6.0, fy + 0.2, 16.7], [6.0, fy + 0.2, 16.7], [6.0, fy + 0.2, 17.8], [-6.0, fy + 0.2, 17.8]], [0, 1, 0])
    poly(win, [[-7.0, 14.66, 14.5], [7.0, 14.66, 14.5], [7.0, 14.66, 15.4], [-7.0, 14.66, 15.4]], [0, 1, 0])
    poly(win, [[-7.6, 16.06, 12.2], [7.6, 16.06, 12.2], [7.6, 16.06, 13.1], [-7.6, 16.06, 13.1]], [0, 1, 0])
    poly(win, [[-7.6, 17.06, 9.9], [7.6, 17.06, 9.9], [7.6, 17.06, 10.8], [-7.6, 17.06, 10.8]], [0, 1, 0])
  }
  // lifeboats in their davits on the boat deck (detail), orange-red
  if (D) for (const side of [-1, 1]) for (const y of [-22, -12]) {
    const x = side * 9.2
    box(red, x - 1.1, x + 1.1, y - 4.0, y + 4.0, 14.0, 15.4, white)
    for (const yy of [y - 3.2, y + 3.2]) rod(white, [side * 7.4, yy, 13.4], [side * 9.4, yy, 16.6], 0.15, 0.12, 4)
  }

  // ---- masts, kingposts, derricks, cranes ------------------------------------------
  const nm = D ? 10 : 6, k = D ? 1 : 1.3
  /** A mast with a crosstree platform, on the centreline. */
  const mast = (y: number, top: number, cross: number) => {
    const z0 = deckZ(y)
    rod(white, [0, y, z0], [0, y, cross + 0.5], 0.85 * k, 0.7 * k, nm)
    rod(white, [0, y, cross], [0, y, top], 0.4 * k, 0.2 * k, nm)
    box(white, -3.0, 3.0, y - 1.2, y + 1.2, cross - 0.6, cross)
    if (D) for (const side of [-1, 1]) rod(white, [side * 0.6, y, cross - 1.5], [side * 2.8, y, cross - 0.6], 0.12, 0.12, 4)
    const dir = y > 0 ? 1 : -1
    for (const side of [-1, 1]) rod(white, [side * 1.2, y + dir, z0 + 2.5], [side * 4.5, y + dir * 9.0, z0 + 18.0], 0.32 * k, 0.2 * k, D ? 6 : 4)
  }
  /** A chunky square cargo post on the centreline with a T head (the
   *  photos' "towers"), and derricks topped up in a V from its foot. */
  const post = (y: number, h: number, dir: number, booms: number) => {
    const z0 = deckZ(y), w = 0.85
    box(white, -w, w, y - w, y + w, z0, h)
    box(white, -3.6, 3.6, y - 0.7, y + 0.7, h - 1.2, h)
    if (D) box(white, -3.4, 3.4, y - 1.1, y + 1.1, h - 1.2, h - 1.0)
    for (const side of [-1, 1]) for (let i = 0; i < booms; i++) {
      const heel: V3 = [side * 1.2, y + dir * 1.0, z0 + 2.5]
      const head: V3 = [side * (3.5 + 2.5 * i), y + dir * (7.0 + 2.0 * i), z0 + 2.5 + 17.5 - 2.5 * i]
      rod(white, heel, head, 0.34 * k, 0.2 * k, D ? 6 : 4)
      if (D) line([side * 3.4, y, h - 1.0], head)
    }
  }
  mast(29.0, 33.0, 26.0)
  post(21.0, 28.0, 1, 2)
  mast(-55.0, 31.0, 25.0)
  post(-38.0, 28.0, -1, 2)
  /** A deck crane: pedestal, cab and lattice jib (drawn as a solid boom). */
  const crane = (y: number, dir: number) => {
    const z0 = deckZ(y)
    rod(white, [0, y, z0], [0, y, z0 + 4.5], 1.0, 1.0, nm)
    box(white, -1.4, 1.4, y - 1.4, y + 1.4, z0 + 4.5, z0 + 7.0)
    if (D) poly(win, [[-1.0, y + dir * 1.46, z0 + 5.6], [1.0, y + dir * 1.46, z0 + 5.6], [1.0, y + dir * 1.46, z0 + 6.6], [-1.0, y + dir * 1.46, z0 + 6.6]], [0, dir, 0])
    rod(white, [0, y, z0 + 6.0], [0, y - dir * 3.0, 30.0], 0.7 * k, 0.4 * k, 4)
  }
  crane(56.0, 1)
  crane(-66.0, -1)
  // stays (detail): forestay to the stem, backstay to the stern
  if (D) {
    line([0, 29.0, 32.0], [0, 78.5, 13.6], 0.08)
    line([0, -55.0, 30.0], [0, -77.0, 11.4], 0.08)
    for (const side of [-1, 1]) {
      line([0, 29.0, 25.6], [side * (railAt(26).B - 0.3), 26.0, railAt(26).z], 0.07)
      line([0, -55.0, 24.6], [side * (railAt(-58).B - 0.3), -58.0, railAt(-58).z], 0.07)
    }
    // rails along the main deck edges
    for (const side of [-1, 1]) for (let s = 1; s < ST.length - 2; s++) {
      const a = ST[s], b = ST[s + 1]
      if (Math.abs(b[4] - a[4]) > 0.5) continue
      rod(white, [side * (a[1] - 0.15), a[0], a[4] + 1.0], [side * (b[1] - 0.15), b[0], b[4] + 1.0], 0.05, 0.05, 3, false)
    }
  }

  return { white, red, deck, win, dark, grey }
}

for (const D of [false, true]) {
  const m = build(D)
  // Colours from the 2025 and 2026 photos, pulled to palette lightness.
  const parts = [
    { part: m.white, material: { ...PALETTE.trim, color: 0xeeeeea } },
    { part: m.red, material: finish('csd-red', 0xb83228) },
    { part: m.deck, material: finish('csd-deck', 0xa9aaa2) },
    { part: m.grey, material: finish('csd-hatch', 0x7d8a8c) },
    { part: m.dark, material: finish('csd-black', 0x2d2f31) },
    { part: m.win, material: { ...PALETTE.window, color: 0x3d4650 } },
  ]
  const name = D ? 'hamburg-cap-san-diego.detail' : 'hamburg-cap-san-diego'
  const glb = writeGlb('hamburg-cap-san-diego', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
