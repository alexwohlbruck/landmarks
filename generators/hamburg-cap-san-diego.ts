/**
 * Cap San Diego, museum cargo ship at the Überseebrücke (Deutsche Werft,
 * Hamburg, 1961; one of the six "Cap San" class of Hamburg Süd; museum ship
 * since 1986): original procedural geometry, CC0-1.0.
 * bun generators/hamburg-cap-san-diego.ts
 * Writes models/hamburg-cap-san-diego.glb (Low: the white hull over its red
 * boot-topping, the high shelter deck stepping down abaft the bridge, the
 * white superstructure with its bowed front and red bridge roof, the two
 * white fin funnels, the two masts and the cargo post with their T heads, all
 * sixteen derricks, the two deck cranes, the hatches, and one topping lift to
 * each derrick) and models/hamburg-cap-san-diego.detail.glb (High: the same,
 * rounder, plus portholes and window groups, railings, boats in their davits,
 * the awnings beside the bridge, signal and radar masts, winches, ventilators,
 * the jibs' rungs, anchors, and the cargo gear's wires).
 *
 * Wires. STYLE.md keeps thin cables off buildings. A cargo liner's forest of
 * derricks is held up by its wires, and without them the booms hang in the
 * air, so they are drawn here as an exception, as a bridge's stays are: all
 * of one thickness (0.12 m), near-black, the navy of the Jumbo boom's cover,
 * as in the photos, in the detail GLB.
 * Each boom has its topping lift from the T head, a guy from its head to the
 * rail, and its cargo fall to the hatch; each pair a span wire between the
 * heads; each mast its shrouds. Every end lies inside a spar or on the rail,
 * a hatch or a deck. The low model keeps the topping lifts only.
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
 * hull stands on the drawn water with no lift.
 *
 * Night. The museum floodlights the ship (the 2000s night photo below): the
 * masts and derricks, the bridge front and the hull abaft the bow are washed
 * brightest, the rest of the white paint faintly; the red and the decks stay
 * dark.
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
 * - Photos (Wikimedia Commons). The first six were solved together as
 *   pinhole cameras over 16 shared points (the OSM hull length as the scale);
 *   the points fit to a few pixels, and the stations and heights below are
 *   read through those cameras:
 *   "Cap San Diego 10052014", Marc Lesselberg, CC BY-SA 3.0 (starboard broadside)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_10052014.JPG
 *   "Cap San Diego 11", Huhu Uet, CC BY 3.0 (port broadside)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_11.jpg
 *   "Cap San Diego IMO 5060794 G Hamburg 08-05-2026 (1)" (port quarter) and
 *     "... 09-05-2025 (1)" (starboard bow), Wolfgang Fricke, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_IMO_5060794_G_Hamburg_08-05-2026_(1).jpg
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_IMO_5060794_G_Hamburg_09-05-2025_(1).jpg
 *   "Cap San Diego 2016 (2)", Pauli-Pirat, CC BY-SA 4.0 (starboard side at the berth)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_2016_(2).jpg
 *   "Cap San Diego (ship, 1962) in Hamburg, 2022", Tdn70, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_(ship,_1962)_in_Hamburg,_2022.jpg
 *   "Cap San Diego 12", Huhu Uet, CC BY 3.0 (the superstructure close up, port)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_12.jpg
 *   "Cap San Diego - Hamburg 01" and "02", Llez, CC BY-SA 3.0 (the bow
 *     quarter and bow-on, 2026: the T heads, the boom pairs, the red roof)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_-_Hamburg_01.jpg
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_-_Hamburg_02.jpg
 *   "Cap San Diego - View from the bridge", High Contrast, CC BY 3.0 de, and
 *     "Auf der CSD open ship (7)", Pauli-Pirat, CC BY-SA 4.0 (the mast houses,
 *     derrick posts, winches and decks; how the booms and wires are made fast)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_-_View_from_the_bridge.JPG
 *     https://commons.wikimedia.org/wiki/File:Auf_der_CSD_open_ship_(7).jpg
 *   "Cap San Diego (DEKT 2009)", Immanuel Giel, public domain (the stern)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_(DEKT_2009).jpg
 *   "Cap San Diego 1", Raphael Schuster, CC BY-SA 3.0 (night, black and white)
 *     https://commons.wikimedia.org/wiki/File:Cap_San_Diego_1.jpg
 *
 * Measured / published / estimated
 * - From OSM: the plan; the beam as published.
 * - Measured through the solved cameras: rail 15.1 m at the stem, 11.4 m by
 *   the bridge, down to 8.1 m abaft it, 11.0 m at the stern; foremast y 43.4
 *   (T head 31.6 m, truck 38 m), cargo post y 19.4 (T head 30.5 m), after mast
 *   y -38 (T head 27.2 m, truck 35.3 m); funnels y -20.7, 28.3 m; bridge front
 *   y 6 to 7.5, red roof to 23.1 m; crane heads y 62 and -61.5; the booms'
 *   heads (topped up as in the 2014 and 2025 photos).
 * - Estimated: the boot-topping's 4.1 m (it changes with the trim: 3.5 to
 *   4.3 m in the photos), sections under the rail, hatch sizes, winches.
 *
 * What still differs: the Jumbo boom under its blue cover is a plain bar; no
 * stairs, blocks, spare propeller on the poop, flags, banners or lettering; runners and preventers are fewer than the real ones.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
// Hull plan from OSM, in the ship frame: [y at the rail, half-beam, y at the
// waterline, half-beam at the waterline, rail height, deck height, flare].
// Flare bends a section: above 1 the bow's sides hang out over the water,
// below 1 the counter runs in under the stern.
const ST: [number, number, number, number, number, number, number][] = [
  [-78.9, 0.0, -70.0, 0.0, 11.0, 9.9, 0.6],
  [-77.6, 2.1, -69.6, 0.6, 10.9, 9.8, 0.6],
  [-73.3, 5.0, -67.0, 2.2, 10.6, 9.5, 0.6],
  [-66.0, 7.2, -62.5, 5.0, 10.1, 9.0, 0.65],
  [-56.0, 8.9, -55.0, 7.8, 9.6, 8.5, 0.75],
  [-42.0, 10.3, -42.0, 9.9, 8.8, 7.7, 1],
  [-30.0, 10.65, -30.0, 10.5, 8.1, 7.1, 1],
  [-28.2, 10.7, -28.2, 10.55, 8.5, 7.05, 1],
  [-26.2, 10.7, -26.2, 10.55, 9.7, 7.0, 1],
  [-24.2, 10.75, -24.2, 10.6, 11.2, 7.0, 1],
  [-24.0, 10.75, -24.0, 10.6, 11.3, 10.2, 1],
  [9.0, 10.75, 9.0, 10.6, 11.6, 10.5, 1],
  [30.0, 10.6, 30.0, 10.0, 12.6, 11.5, 1.1],
  [43.4, 10.35, 43.0, 8.6, 13.1, 12.0, 1.3],
  [57.1, 8.7, 55.0, 5.6, 13.9, 12.8, 1.6],
  [66.0, 6.6, 62.5, 3.2, 14.4, 13.3, 1.8],
  [71.6, 5.0, 67.0, 1.9, 14.7, 13.6, 1.8],
  [76.2, 2.9, 70.4, 0.8, 14.95, 13.85, 1.8],
  [78.4, 1.6, 71.7, 0.3, 15.05, 13.95, 1.8],
  [79.8, 0.0, 72.2, 0.0, 15.1, 14.0, 1.8],
]
const BOOT = 4.1
const lerpST = (y: number, k: number) => {
  let s = ST.findIndex(([yr]) => yr > y) - 1
  if (s < 0) s = y > 0 ? ST.length - 2 : 0
  const f = Math.min(Math.max((y - ST[s][0]) / (ST[s + 1][0] - ST[s][0]), 0), 1)
  return ST[s][k] + (ST[s + 1][k] - ST[s][k]) * f
}
const beamAt = (y: number) => lerpST(y, 1), railZ = (y: number) => lerpST(y, 4), deckZ = (y: number) => lerpST(y, 5)
/** Half the thickness of every wire. */
const WIRE = 0.06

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
  /** A wire: a three-sided rod, its ends inside the parts it is made fast to. */
  const line = (a: V3, b: V3, r = D ? WIRE : 0.1) => rod(dark, a, b, r, r, 3, false)
  const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

  // ---- hull ----------------------------------------------------------------
  const at = (s: number, side: number, z: number): V3 => {
    const [yr, B, yw, bw, zr, , e] = ST[s], t = Math.pow(Math.min(Math.max(z / zr, 0), 1), e)
    return [side * (bw + (B - bw) * t), yw + (yr - yw) * t, z]
  }
  const parts = D ? [0, 0.5, 1] : [0, 1], upper = D ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1]
  for (const side of [-1, 1]) for (let s = 0; s < ST.length - 1; s++) {
    const strip = (p: Part, a0: number, a1: number, b0: number, b1: number) => {
      const q = [at(s, side, a0), at(s + 1, side, b0), at(s + 1, side, b1), at(s, side, a1)]
      const mid = (q[0][1] + q[1][1]) / 2, oy = mid > 64 ? 0.5 : mid < -66 ? -0.6 : 0
      poly(p, [q[0], q[1], q[2]], [side, oy, 0]); poly(p, [q[0], q[2], q[3]], [side, oy, 0])
    }
    for (let k = 0; k + 1 < parts.length; k++) strip(red, BOOT * parts[k], BOOT * parts[k + 1], BOOT * parts[k], BOOT * parts[k + 1])
    const za = ST[s][4], zb = ST[s + 1][4], up = (z: number, f: number) => BOOT + (z - BOOT) * f
    for (let k = 0; k + 1 < upper.length; k++) strip(white, up(za, upper[k]), up(za, upper[k + 1]), up(zb, upper[k]), up(zb, upper[k + 1]))
  }
  for (let s = 0; s < ST.length - 1; s++)
    poly(red, [at(s, -1, 0), at(s, 1, 0), at(s + 1, 1, 0), at(s + 1, -1, 0)], [0, 0, -1])
  // The bulwark's inner face and rail cap, and the decks, following the hull's rake.
  const inner = (s: number, side: number, z: number): V3 => {
    const o = at(s, side, z)
    return [side * Math.max(Math.abs(o[0]) - 0.3, 0), o[1], z]
  }
  const STEP = 9  // the station just abaft the shelter deck's end
  for (let s = 0; s < ST.length - 1; s++) {
    const za = ST[s][4], zb = ST[s + 1][4], da = ST[s][5], db = s === STEP ? ST[s][5] : ST[s + 1][5]
    for (const side of [-1, 1]) {
      poly(white, [at(s, side, za), at(s + 1, side, zb), inner(s + 1, side, zb), inner(s, side, za)], [0, 0, 1])
      poly(white, [inner(s, side, da), inner(s + 1, side, db), inner(s + 1, side, zb), inner(s, side, za)], [-side, 0, 0])
    }
    poly(deck, [inner(s, -1, da), inner(s, 1, da), inner(s + 1, 1, db), inner(s + 1, -1, db)], [0, 0, 1])
  }
  // The shelter deck's after end: a white bulkhead across the ship.
  {
    const y = ST[STEP + 1][0], h = 10.45
    poly(white, [[-h, y, 7.0], [h, y, 7.0], [h, y, ST[STEP + 1][5]], [-h, y, ST[STEP + 1][5]]], [0, -1, 0])
  }
  if (D) for (const side of [-1, 1]) {
    // Portholes in pairs abreast of the bridge, on the plating.
    for (let i = 0; i < 11; i++) for (const o of [-0.45, 0.45]) {
      const y = -21.0 + 2.75 * i + o, x = side * (beamAt(y) - 0.01), z = 8.6, r = 0.24
      poly(win, Array.from({ length: 8 }, (_, k): V3 => { const a = (k + 0.5) * Math.PI / 4; return [x + side * 0.06, y + r * Math.cos(a), z + r * Math.sin(a)] }), [side, 0, 0])
    }
    // The bower anchors in their hawses.
    const p = at(16, side, 11.2)
    rod(grey, [p[0] + side * 0.25, p[1] + 0.2, 10.2], [p[0] + side * 0.25, p[1] + 0.2, 12.0], 0.3, 0.3, 6, true)
    rod(grey, [p[0] + side * 0.35, p[1] - 1.0, 10.4], [p[0] + side * 0.35, p[1] + 1.4, 10.4], 0.35, 0.35, 6, true)
  }

  // ---- hatches -----------------------------------------------------------------
  const hatches: [number, number, number][] = [[50.5, 59.0, 3.6], [26.5, 35.3, 4.6], [9.3, 13.0, 4.6], [-56.0, -44.5, 4.6], [-33.0, -27.0, 4.6]]
  const hatchTop = (y0: number, y1: number) => deckZ((y0 + y1) / 2) + 1.4
  for (const [y0, y1, h] of hatches) box(white, -h, h, y0, y1, Math.min(deckZ(y0), deckZ(y1)) - 0.05, hatchTop(y0, y1), grey)

  // ---- superstructure ------------------------------------------------------------
  // Each tier is a block with a bowed front (a superellipse); the front leans aft as it rises.
  const BOW = 4.6
  const frontY = (h: number, y1: number, x: number) => y1 - BOW + BOW * Math.pow(Math.max(0, 1 - Math.pow(Math.min(Math.abs(x) / h, 1), 2.6)), 1 / 2.6)
  const lean = (z: number) => 7.9 - (z - 13.2) * 0.24   // the front's y on the centreline at height z
  const ring = (y0: number, y1: number, h: number): XY[] => {
    const n = D ? 14 : 6, out: XY[] = [[-h, y0], [h, y0]]
    for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n, c = Math.cos(a), x = h * Math.sign(c) * Math.pow(Math.abs(c), 2 / 2.6); out.push([x, frontY(h, y1, x)]) }
    return out
  }
  /** A tier from z0 to z1, its after wall at ya (leaning to yb), capped by `top`. */
  const tierUp = (z0: number, z1: number, ya: number, yb: number, h: number, top: Part, under = false, wall = white) => {
    const lip = wall === white ? 0 : 0.2, A = ring(ya, lean(z0) + lip, h), B = ring(yb, lean(z1) + lip, h)
    for (let i = 0; i < A.length; i++) {
      const j = (i + 1) % A.length, o: V3 = [A[j][1] - A[i][1], A[i][0] - A[j][0], 0]
      if (Math.hypot(o[0], o[1]) < 1e-4) continue
      const q: V3[] = [[...A[i], z0], [...A[j], z0], [...B[j], z1], [...B[i], z1]]
      poly(wall, [q[0], q[1], q[2]], o); poly(wall, [q[0], q[2], q[3]], o)
    }
    poly(top, B.map(([x, y]): V3 => [x, y, z1]), [0, 0, 1])
    if (under) poly(wall, A.map(([x, y]): V3 => [x, y, z0]), [0, 0, -1])
  }
  const zs = 10.2
  tierUp(zs, 13.2, -21.5, -21.5, 7.8, white)                         // the recessed deckhouse on the shelter deck
  tierUp(13.2, 16.1, -24.8, -22.6, 9.9, deck, true)                  // the full-width accommodation
  tierUp(16.1, 18.7, -12.5, -12.5, 7.7, white)                       // the boat deck's house
  // forward the boat deck's house is closed out to the ship's side
  {
    const A = ring(1.2, lean(16.1), 9.9), B = ring(1.2, lean(18.7), 9.9)
    for (let i = 0; i < A.length; i++) {
      const j = (i + 1) % A.length, o: V3 = [A[j][1] - A[i][1], A[i][0] - A[j][0], 0]
      if (Math.hypot(o[0], o[1]) < 1e-4) continue
      poly(white, [[...A[i], 16.1], [...A[j], 16.1], [...B[j], 18.7]], o); poly(white, [[...A[i], 16.1], [...B[j], 18.7], [...B[i], 18.7]], o)
    }
  }
  tierUp(18.7, 19.9, -10.2, -10.2, 9.9, deck, true)                  // the bridge deck and its wings
  tierUp(19.9, 21.5, -9.5, -9.5, 7.2, white)                         // the bridge
  // the white dodger along the boat deck
  for (const side of [-1, 1]) {
    const x0 = side * 9.9, x1 = side * 9.75
    box(white, Math.min(x0, x1), Math.max(x0, x1), -21.9, 1.2, 16.0, 17.2)
  }
  box(white, -9.75, 9.75, -22.05, -21.9, 16.0, 17.2)
  // the after terrace behind the accommodation, on its stanchions
  tier(white, [[-8.6, -24.0], [-8.6, -26.0], [-7.2, -27.8], [-4.0, -28.5], [4.0, -28.5], [7.2, -27.8], [8.6, -26.0], [8.6, -24.0]].reverse() as XY[], 13.0, 13.3, deck)
  poly(white, [[-8.6, -24.0, 13.0], [-8.6, -26.0, 13.0], [-7.2, -27.8, 13.0], [-4.0, -28.5, 13.0], [4.0, -28.5, 13.0], [7.2, -27.8, 13.0], [8.6, -26.0, 13.0], [8.6, -24.0, 13.0]], [0, 0, -1])
  for (const [x, y] of [[-7.0, -27.4], [7.0, -27.4], [-2.6, -28.1], [2.6, -28.1]] as XY[]) rod(white, [x, y, 7.0], [x, y, 13.05], 0.12, 0.12, 4, false)

  // The red bridge roof: a loaf with rounded shoulders, highest over the
  // bridge front, running down aft into the white casing.
  {
    const prof = (y: number, w: number, z0: number, h: number): V3[] => {
      const n = D ? 10 : 6, out: V3[] = []
      for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n, c = Math.cos(a), s = Math.sin(a); out.push([w * Math.sign(c) * Math.pow(Math.abs(c), 0.55), y, z0 + h * Math.pow(s, 0.6)]) }
      return out
    }
    const loft = (p: Part, A: V3[], B: V3[]) => { for (let i = 0; i + 1 < A.length; i++) { const m = (A[i][0] + A[i + 1][0]) / 2, o: V3 = [m, (B[0][1] - A[0][1]) * (A[5 % A.length][2] - B[5 % B.length][2]) * 0.3, Math.abs(m) < 6.6 ? 8 : 1]; poly(p, [A[i], A[i + 1], B[i + 1]], o); poly(p, [A[i], B[i + 1], B[i]], o) } }
    const cut: [number, number, number, number][] = [[5.9, 4.6, 21.5, 0.35], [5.2, 6.2, 21.5, 0.95], [3.9, 7.15, 21.5, 1.45], [2.2, 7.4, 21.5, 1.65], [-2.5, 7.4, 21.5, 1.3], [-7.0, 7.2, 21.5, 0.7], [-9.6, 7.0, 21.5, 0.25]]
    const R = cut.map(([y, w, z, h]) => prof(y, w, z, h))
    for (let i = 0; i + 1 < R.length; i++) loft(red, R[i + 1], R[i])
    for (const [r, o] of [[R[0], 1], [R[R.length - 1], -1]] as [V3[], number][]) poly(red, r, [0, o, 0])
    // the lip under the roof's edge, wrapping the top of the bridge all round
    tierUp(21.38, 21.6, -9.65, -9.65, 7.4, red, true, red)
    // the casing's slope down to the boat deck
    for (const side of [-1, 1]) poly(white, [[side * 5.4, -9.5, 18.7], [side * 5.4, -9.5, 21.5], [side * 5.4, -15.5, 18.7]], [side, 0, 0])
    poly(white, [[-5.4, -9.5, 21.5], [5.4, -9.5, 21.5], [5.4, -15.5, 18.7], [-5.4, -15.5, 18.7]], [0, -1, 1])
    box(white, -5.4, 5.4, -15.5, -12.5, 16.1, 18.7, white)
    // the red sidelight brackets at the bridge's corners
    for (const side of [-1, 1]) box(red, Math.min(side * 6.4, side * 9.0), Math.max(side * 6.4, side * 9.0), 3.7, 4.2, 21.62, 22.2, red)
  }

  // Windows. On a tier's side at x = side * h, and round its bowed front.
  const pane = (side: number, h: number, y: number, z0: number, z1: number, w: number) => {
    const x = side * (h + 0.07)
    poly(win, [[x, y - w / 2, z0], [x, y + w / 2, z0], [x, y + w / 2, z1], [x, y - w / 2, z1]], [side, 0, 0])
  }
  const bowPane = (h: number, x: number, z0: number, z1: number, w: number) => {
    const P = (u: number, z: number): V3 => [u, frontY(h, lean(z), u), z]
    const a = P(x - w / 2, z0), b = P(x + w / 2, z0), l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
    const c: V3[] = [a, b, P(x + w / 2, z1), P(x - w / 2, z1)]
    poly(win, c.map(([px, py, z]): V3 => [px + n[0] * 0.1, py + n[1] * 0.1, z]), [n[0], n[1], 0])
  }
  for (const side of [-1, 1]) {
    if (D) {
      for (let y = -20; y <= 2; y += 2.75) for (const o of [-0.5, 0.5]) pane(side, 7.8, y + o, 11.4, 12.3, 0.62)
      for (const y of [-19.6, -16.4, -10.4, -7.2, -3.6]) for (const o of [-0.55, 0.55]) pane(side, 9.9, y + o, 14.3, 15.3, 0.75)
      for (let i = 0; i < 5; i++) pane(side, 9.9, -0.9 + 0.95 * i, 14.3, 15.3, 0.68)
      for (let y = -11; y <= 0.2; y += 1.4) pane(side, 7.7, y, 17.3, 18.3, 0.95)
      for (let y = -7.6; y <= 1.6; y += 1.6) pane(side, 7.2, y, 20.3, 21.1, 1.0)
    } else {
      for (const y of [-18, -9, -5]) pane(side, 9.9, y, 14.2, 15.3, 2.2)
      pane(side, 9.9, 1.0, 14.2, 15.3, 4.6); pane(side, 7.7, -5.4, 17.2, 18.4, 11.0)
    }
  }
  for (const x of D ? [-6.2, -4.3, -2.2, 0, 2.2, 4.3, 6.2] : [-5.5, 0, 5.5]) bowPane(7.2, x * 0.9, 20.2, 21.15, D ? 1.35 : 4.0)
  for (const x of D ? [-7.4, -3.2, 3.2, 7.4] : [-5.2, 5.2]) for (const o of D ? [-0.5, 0.5] : [0]) bowPane(9.9, x + o, 17.1, 18.1, D ? 0.7 : 2.4)
  for (const x of D ? [-7.6, -6.6, -3.4, -2.4, 2.4, 3.4, 6.6, 7.6] : [-5, 5]) bowPane(9.9, x, 14.3, 15.3, D ? 0.7 : 5.0)
  if (D) for (const x of [-5, -2.5, 0, 2.5, 5]) bowPane(7.8, x, 11.6, 12.4, 0.7)

  // The two funnels: white fins abreast, round in front, their dark mouths cut sloping aft.
  for (const side of [-1, 1]) {
    const n = D ? 8 : 4, cx = side * 6.0, plan = (k: number): XY[] => {
      const w = 0.98 * k, out: XY[] = [[cx - w, -21.9], [cx + w, -21.9]]
      for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n; out.push([cx + w * Math.cos(a), -20.4 + 1.0 * k * Math.sin(a)]) }
      return out
    }
    const zt = (y: number) => 28.3 - (-19.4 - y) * 0.55, A = plan(1.12), B = plan(1)
    for (let i = 0; i < A.length; i++) { const j = (i + 1) % A.length; poly(white, [[...A[i], 16.0], [...A[j], 16.0], [...B[j], zt(B[j][1])], [...B[i], zt(B[i][1])]], [A[j][1] - A[i][1], A[i][0] - A[j][0], 0]) }
    poly(dark, B.map(([x, y]): V3 => [x, y, zt(y)]), [0, -0.5, 1])
    if (D) rod(white, [cx + side * 0.7, -21.0, 26.4], [cx + side * 2.0, -21.0, 26.4], 0.09, 0.09, 6)
  }

  // Boats on the boat deck, outboard in their davits.
  for (const side of [-1, 1]) {
    const cx = side * 9.5, y0 = -15.0, z = 17.75, L = 4.4, sec: [number, number, number][] = [[-L, 0.15, 0.5], [-L * 0.62, 1.0, 0.1], [0, 1.25, 0], [L * 0.62, 1.0, 0.1], [L, 0.15, 0.5]]
    for (let i = 0; i + 1 < sec.length; i++) {
      const [ya, ba, ka] = sec[i], [yb, bb, kb] = sec[i + 1]
      for (const q of [-1, 1]) {
        poly(white, [[cx, y0 + ya, z + ka], [cx, y0 + yb, z + kb], [cx + q * bb, y0 + yb, z + 1.25], [cx + q * ba, y0 + ya, z + 1.25]], [q, 0, -0.6])
        poly(grey, [[cx + q * ba, y0 + ya, z + 1.25], [cx + q * bb, y0 + yb, z + 1.25], [cx, y0 + yb, z + 1.75], [cx, y0 + ya, z + 1.75]], [q * 0.4, 0, 1])
      }
    }
    for (const e of [-1, 1]) {
      poly(white, [[cx, y0 + e * L, z + 0.5], [cx + 0.15, y0 + e * L, z + 1.25], [cx - 0.15, y0 + e * L, z + 1.25]], [0, e, 0])
      poly(grey, [[cx + 0.15, y0 + e * L, z + 1.25], [cx - 0.15, y0 + e * L, z + 1.25], [cx, y0 + e * L, z + 1.75]], [0, e, 0])
      if (D) {
        const yd = y0 + e * 3.1, foot: V3 = [side * 8.1, yd, 16.05], knee: V3 = [side * 8.3, yd, 19.9], tip: V3 = [cx, yd, 20.3]
        rod(white, foot, knee, 0.16, 0.14, 6); rod(white, knee, tip, 0.14, 0.12, 6)
        line([cx, yd, 20.3], [cx, yd, z + 0.7])
        box(white, Math.min(side * 8.0, side * 9.8), Math.max(side * 8.0, side * 9.8), yd - 0.15, yd + 0.15, 17.2, 17.9)
      }
    }
  }
  // Awnings beside the bridge, on thin posts (detail).
  if (D) for (const side of [-1, 1]) {
    const x0 = Math.min(side * 7.1, side * 9.7), x1 = Math.max(side * 7.1, side * 9.7)
    box(grey, x0, x1, -8.6, 1.4, 21.75, 21.87); poly(grey, [[x0, -8.6, 21.75], [x1, -8.6, 21.75], [x1, 1.4, 21.75], [x0, 1.4, 21.75]], [0, 0, -1])
    for (const y of [-8.2, -3.6, 1.0]) rod(white, [side * 9.5, y, 19.85], [side * 9.5, y, 21.8], 0.06, 0.06, 4, false)
  }
  // The signal mast on the roof with its yard, the aerial mast, the radar mast.
  rod(white, [0, -2.2, 22.4], [0, -2.2, 34.0], 0.26, 0.1, D ? 8 : 4)
  rod(white, [-2.6, -2.2, 29.2], [2.6, -2.2, 29.2], 0.09, 0.09, 4)
  if (D) {
    rod(white, [-1.5, -2.2, 31.2], [1.5, -2.2, 31.2], 0.08, 0.08, 4)
    rod(white, [0, 1.6, 22.6], [0, 1.6, 30.6], 0.13, 0.1, 6)
    for (const [dx, dy] of [[-1.6, 0], [1.6, 0], [0, -1.6], [0, 1.6]] as XY[]) { rod(white, [0, 1.6, 30.4], [dx, 1.6 + dy, 31.9], 0.06, 0.06, 4); rod(white, [dx, 1.6 + dy, 31.9], [dy, 1.6 + dx, 31.9], 0.06, 0.06, 4) }
    rod(white, [0, -11.0, 20.6], [0, -11.0, 25.6], 0.3, 0.22, 8); box(white, -1.7, 1.7, -11.2, -10.8, 25.6, 25.95)
    for (const side of [-1, 1]) { line([0, -2.2, 31.0], [side * 5.6, -4.6, 22.2]); line([0, -2.2, 33.8], [side * 2.5, -2.2, 29.25]) }
  }

  // ---- masts, derricks, cranes -------------------------------------------------------
  const nm = D ? 12 : 6, k = D ? 1 : 1.25
  type Boom = { heel: V3; head: V3; from: V3 }
  const booms: Boom[] = []
  const boom = (heel: V3, head: V3, from: V3) => { rod(white, heel, head, 0.27 * k, 0.2 * k, D ? 8 : 4, true); booms.push({ heel, head, from }) }
  /** A mast or cargo post: its winch house, column, T head, and the derrick posts beside it with a boom forward and aft on each. */
  const station = (y: number, house: [number, number], roof: number, tee: number, truck: number | null, fwd: XY, aft: XY) => {
    box(white, -4.3, 4.3, house[0], house[1], Math.min(deckZ(house[0]), deckZ(house[1])) - 0.05, roof, deck)
    rod(white, [0, y, roof - 0.05], [0, y, tee + 0.35], 0.98 * k, 0.66 * k, nm)
    // the T: two arms, deep at the mast and shallow at the ends, with a platform and railing on top
    for (const side of [-1, 1]) {
      const a = side * 0.4, b = side * 3.1
      for (const e of [-1, 1]) poly(white, [[a, y + e * 0.45, tee - 0.95], [b, y + e * 0.45, tee - 0.4], [b, y + e * 0.45, tee], [a, y + e * 0.45, tee]], [0, e, 0])
      poly(white, [[a, y - 0.45, tee - 0.95], [b, y - 0.45, tee - 0.4], [b, y + 0.45, tee - 0.4], [a, y + 0.45, tee - 0.95]], [0, 0, -1])
      poly(white, [[b, y - 0.45, tee - 0.4], [b, y + 0.45, tee - 0.4], [b, y + 0.45, tee], [b, y - 0.45, tee]], [side, 0, 0])
    }
    poly(white, [[-3.1, y - 0.45, tee], [3.1, y - 0.45, tee], [3.1, y + 0.45, tee], [-3.1, y + 0.45, tee]], [0, 0, 1])
    if (D) {
      for (const e of [-1, 1]) {
        for (const h of [0.55, 1.1]) rod(white, [-3.0, y + e * 0.4, tee + h], [3.0, y + e * 0.4, tee + h], 0.04, 0.04, 3, false)
        for (const x of [-3.0, -1.5, 1.5, 3.0]) rod(white, [x, y + e * 0.4, tee - 0.02], [x, y + e * 0.4, tee + 1.1], 0.04, 0.04, 3, false)
      }
      box(white, -1.35, 1.35, y - 0.35, y + 0.35, tee - 7.6, tee - 7.35)   // the floodlight bracket on the column
      poly(white, [[-1.35, y - 0.35, tee - 7.6], [1.35, y - 0.35, tee - 7.6], [1.35, y + 0.35, tee - 7.6], [-1.35, y + 0.35, tee - 7.6]], [0, 0, -1])
    }
    if (truck) {
      rod(white, [0, y, tee], [0, y, truck], 0.42 * k, 0.14 * k, D ? 8 : 5)
      rod(white, [-3.0, y, truck - 2.4], [3.0, y, truck - 2.4], 0.09 * k, 0.09 * k, 4)
      if (D) for (const side of [-1, 1]) line([0, y, truck - 0.4], [side * 2.9, y, truck - 2.4])
    }
    for (const side of [-1, 1]) {
      const x = side * 3.2
      rod(white, [x, y, roof - 0.05], [x, y, roof + 3.2], 0.55 * k, 0.55 * k, nm)
      rod(white, [x, y, roof + 3.2], [x, y, roof + 3.65], 0.78 * k, 0.72 * k, nm, true)
      rod(white, [x, y, roof + 3.21], [x, y, roof + 3.19], 0.78 * k, 0.78 * k, nm, true)   // the cap's underside
      for (const [[hy, hz], e] of [[fwd, 1], [aft, -1]] as [XY, number][])
        boom([x, y + e * 0.4, roof + 1.0], [side * 5.2, hy, hz], [side * 2.95, y, tee - 0.2])
    }
    if (D) {
      // winches on the house's roof, blue-grey, one at each corner
      for (const sx of [-1, 1]) for (const [yy, e] of [[house[0] + 1.1, -1], [house[1] - 1.1, 1]] as XY[]) {
        rod(grey, [sx * 1.5, yy, roof + 0.75], [sx * 3.5, yy, roof + 0.75], 0.55, 0.55, 10); rod(grey, [sx * 3.5, yy, roof + 0.75], [sx * 1.5, yy, roof + 0.75], 0.55, 0.55, 10)
        box(grey, sx * 2.5 - 1.2, sx * 2.5 + 1.2, yy - 0.5, yy + 0.5, roof - 0.02, roof + 0.3)
      }
      // the mast's shrouds: from the T and the mast under it to the rail
      const rr = (yy: number, side: number): V3 => [side * (beamAt(yy) - 0.15), yy, railZ(yy) - 0.03]
      for (const side of [-1, 1]) for (const dy of [-2.6, 2.6]) line([side * 0.6, y + Math.sign(dy) * 0.2, tee - 1.0], rr(y + dy, side))
    }
  }
  station(43.4, [37.0, 48.4], 14.7, 31.6, 38.0, [55.0, 34.0], [32.6, 35.4])
  station(19.4, [14.2, 24.6], 14.3, 30.5, null, [30.6, 34.4], [10.6, 34.0])
  station(-38.0, [-42.2, -34.4], 12.5, 27.2, 35.3, [-28.6, 30.6], [-49.8, 30.0])
  // the Jumbo boom stowed upright on the foremast, its head under a blue-black cover
  rod(white, [0, 42.0, 14.65], [0, 42.0, 31.8], 0.34 * k, 0.3 * k, D ? 8 : 4)
  box(dark, -0.5, 0.5, 41.5, 42.5, 31.8, 36.4); poly(dark, [[-0.5, 41.5, 31.8], [0.5, 41.5, 31.8], [0.5, 42.5, 31.8], [-0.5, 42.5, 31.8]], [0, 0, -1])
  // the pair before the bridge and the pair by the funnels
  for (const side of [-1, 1]) {
    boom([side * 9.2, 9.6, deckZ(9.6) - 0.05], [side * 8.8, 9.0, 28.0], [side * 2.95, 19.4, 30.3])
    boom([side * 8.6, -23.2, 13.25], [side * 6.2, -26.6, 33.4], [side * 6.0, -20.4, 27.4])
  }
  // Wires: a topping lift to every boom; in the detail model also its guy to
  // the rail, its cargo fall to the hatch, and a span wire between each pair.
  for (const b of booms) line(b.from, mix(b.heel, b.head, 0.975))
  if (D) booms.forEach((b, i) => {
    const side = Math.sign(b.head[0]), hd = mix(b.heel, b.head, 0.985), gy = b.head[1] + (b.head[1] > b.heel[1] ? -1.5 : 1.5)
    if (i < 12 || b.head[1] < 0) line(hd, [side * (beamAt(gy) - 0.15), gy, railZ(gy) - 0.03])
    if (side > 0) line(hd, mix(booms[i].head, [-b.head[0], b.head[1], b.head[2]], 1))
    const h = hatches.map(([y0, y1, w]) => ({ y: Math.min(Math.max(b.head[1], y0 + 0.4), y1 - 0.4), w, z: hatchTop(y0, y1) })).sort((p, q) => Math.abs(p.y - b.head[1]) - Math.abs(q.y - b.head[1]))[0]
    if (i < 12) line(hd, [side * (h.w - 0.5), h.y, h.z - 0.03])
  })

  /** A deck crane: pedestal, machinery, the narrow tower, and the jib of two beams tied by rungs. */
  const crane = (y: number, z0: number, zt: number, heel: V3, tip: V3) => {
    rod(white, [0, y, z0 - 0.05], [0, y, z0 + 1.6], 1.0 * k, 1.0 * k, nm)
    box(grey, -1.25, 1.25, y - 1.3, y + 1.3, z0 + 1.6, z0 + 3.3)
    poly(grey, [[-1.25, y - 1.3, z0 + 1.6], [1.25, y - 1.3, z0 + 1.6], [1.25, y + 1.3, z0 + 1.6], [-1.25, y + 1.3, z0 + 1.6]], [0, 0, -1])
    const lo: V3[] = [[-0.95, y - 1.1, z0 + 3.28], [0.95, y - 1.1, z0 + 3.28], [0.95, y + 1.1, z0 + 3.28], [-0.95, y + 1.1, z0 + 3.28]]
    const hi: V3[] = [[-0.45, y - 0.45, zt], [0.45, y - 0.45, zt], [0.45, y + 0.45, zt], [-0.45, y + 0.45, zt]]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(white, [lo[i], lo[j], hi[j], hi[i]], [lo[i][0] + lo[j][0], lo[i][1] + lo[j][1] - 2 * y, 0]) }
    poly(dark, hi, [0, 0, 1])
    const off = (p: V3, w: number): V3 => [p[0] + w, p[1], p[2]], wa = 1.35, wb = 0.45
    for (const side of [-1, 1]) rod(white, off(heel, side * wa), off(tip, side * wb), 0.16 * k, 0.12 * k, 4, true)
    const n = D ? 9 : 4
    for (let i = 0; i <= n; i++) { const t = i / n, c = mix(heel, tip, t), w = wa + (wb - wa) * t; rod(white, off(c, -w), off(c, w), 0.1 * k, 0.1 * k, 4, false) }
    if (D) for (const side of [-1, 1]) line([side * 0.3, y, zt - 0.1], off(mix(heel, tip, 0.99), side * wb))
  }
  // stations as in the 2025 and 2026 photos, both jibs raised
  crane(62.0, deckZ(62), 21.4, [0, 63.6, deckZ(62) + 2.6], [0, 74.6, 32.6])
  box(white, -4.2, 4.2, -70.0, -56.8, 8.3, 11.6, deck)               // the poop deckhouse, under the after crane
  crane(-61.5, 11.6, 18.3, [0, -63.1, 13.6], [0, -69.4, 29.2])

  if (D) {
    // deckhouse windows on the poop
    for (const side of [-1, 1]) for (let y = -68; y <= -58; y += 2.5) pane(side, 4.2, y, 10.2, 10.9, 0.6)
    // mushroom ventilators
    for (const [x, y] of [[-4.6, 66.5], [4.6, 66.5], [-5.6, 51.6], [5.6, 51.6], [-6.2, 25.4], [6.2, 25.4], [-6.4, -44.0], [6.4, -44.0], [-5.6, -55.0], [5.6, -55.0]] as XY[]) {
      const z = deckZ(y)
      rod(white, [x, y, z - 0.05], [x, y, z + 2.0], 0.5, 0.5, 8); rod(white, [x, y, z + 1.95], [x, y, z + 2.4], 0.75, 0.7, 8); rod(white, [x, y, z + 1.97], [x, y, z + 1.93], 0.75, 0.75, 8)
    }
    // railings: round the forecastle and the poop, the bridge deck, the terrace, the winch houses
    const rail3 = (pts: V3[], h = 1.05) => pts.forEach((a, i) => {
      rod(white, a, [a[0], a[1], a[2] + h], 0.04, 0.04, 3, false)
      if (i + 1 < pts.length) for (const f of [0.5, 1]) { const b = pts[i + 1]; rod(white, [a[0], a[1], a[2] + h * f], [b[0], b[1], b[2] + h * f], 0.04, 0.04, 3, false) }
    })
    const edge = (y0: number, y1: number, n: number, side: number) => Array.from({ length: n + 1 }, (_, i): V3 => { const y = y0 + ((y1 - y0) * i) / n; return [side * Math.max(beamAt(y) - 0.15, 0), y, railZ(y) - 0.02] })
    for (const side of [-1, 1]) {
      rail3(edge(79.5, 66, 7, side)); rail3(edge(-78.5, -44, 16, side))
      rail3([[side * 8.4, -24.6, 13.28], [side * 8.4, -25.9, 13.28], [side * 7.1, -27.6, 13.28], [side * 4.0, -28.3, 13.28], [0, -28.3, 13.28]])
      rail3([[side * 9.75, -24.1, 11.28], [side * 5.0, -23.95, 10.18], [0, -23.95, 10.18]])
    }
    for (const [a, b, z] of [[37.0, 48.4, 14.7], [14.2, 24.6, 14.3], [-42.2, -34.4, 12.5]] as [number, number, number][]) {
      const A = a + 0.15, B = b - 0.15, X = 4.15
      rail3([[-X, A, z - 0.02], [-X, (A + B) / 2, z - 0.02], [-X, B, z - 0.02], [0, B, z - 0.02], [X, B, z - 0.02], [X, (A + B) / 2, z - 0.02], [X, A, z - 0.02], [0, A, z - 0.02], [-X, A, z - 0.02]])
    }
    // jackstaff and ensign staff
    rod(white, [0, 79.0, 14.9], [0, 79.2, 19.2], 0.08, 0.05, 6); rod(white, [0, -78.2, 10.8], [0, -80.2, 15.4], 0.08, 0.05, 6)
  }

  return { white, red, deck, win, dark, grey }
}

/** Night: the museum's floodlights (see the header). */
const flood = ([x, y, z]: V3): number => {
  if (z > 22) return 0.6
  if (y > 8 && y < 78) {
    const r = Math.hypot((y - 56) / 16, (z - 12) / 7)   // the pool of light on the hull and deck abaft the bow
    return 0.22 + 0.5 * Math.max(0, 1 - r * 0.8) + (z > 15 ? 0.2 : 0)
  }
  return Math.abs(x) < 11 && z > 13 && y > -30 ? 0.42 : 0.2
}

for (const D of [false, true]) {
  const m = build(D)
  // Colours from the 2025 and 2026 photos, pulled to palette lightness.
  const parts = [
    { part: m.white, material: { ...PALETTE.trim, color: 0xeeeeea, floodlight: flood } },
    { part: m.red, material: finish('csd-red', 0xb83228) },
    { part: m.deck, material: finish('csd-deck', 0xa7ada2) },
    { part: m.grey, material: finish('csd-hatch', 0x8296a0) },
    { part: m.dark, material: finish('csd-black', 0x262c3c) },
    { part: m.win, material: { ...PALETTE.window, color: 0x3d4650 } },
  ]
  const name = D ? 'hamburg-cap-san-diego.detail' : 'hamburg-cap-san-diego'
  const glb = writeGlb('hamburg-cap-san-diego', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
