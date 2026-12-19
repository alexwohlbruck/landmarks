/**
 * Rickmer Rickmers, museum sailing ship at the St. Pauli Landungsbrücken
 * (built 1896 by Rickmers, Bremerhaven; museum ship in Hamburg since 1987):
 * original procedural geometry, CC0-1.0.
 * bun generators/hamburg-rickmer-rickmers.ts
 * Writes models/hamburg-rickmer-rickmers.glb (Low: hull, deck, deckhouses,
 * boats, masts, tops, every yard, gaff and boom, bowsprit, and of the rigging
 * two shrouds a side to each mast and the main stays) and
 * models/hamburg-rickmer-rickmers.detail.glb (High: the same, rounder, plus
 * portholes, the white railing over the bulwark, ventilators, davits, anchors,
 * figurehead, the crosstrees' spreaders, the dolphin striker, and the whole
 * standing rigging).
 *
 * Rigging. STYLE.md keeps thin cables off everything but bridges. A sailing
 * ship is the exception made here: the shrouds and stays hold the masts and
 * are half of what one sees, so they are drawn, all of one thickness (0.13 m,
 * the ratlines 0.10 m) and tarred dark. Each mast has four lower shrouds a
 * side with ratlines, futtock, topmast and (fore and main) topgallant
 * shrouds, backstays, and stays on the centreline to the next mast or the
 * bowsprit; the yards have lifts, the gaff and boom their lifts, vangs and
 * sheets, the bowsprit its bobstay and guys. Every end lies on a mast's axis,
 * inside a spar or a top, or in the rail cap. The low model's few lines are
 * 0.22 m thick so that they hold at distance.
 *
 * Frame: x to starboard, y to the bow, z up, metres. The bow points
 * west-north-west: bearing 294.1, the long axis of the OSM hull outline,
 * its sharp end west (orthophoto; the bowsprit is at the west end in the
 * 2019 broadside from the river). Origin = the outline's centroid,
 * 9.9729628 E, 53.5445814 N.
 *
 * Waterline. The ship floats: y = 0 is the waterline and nothing under the
 * water is modelled; the hull is closed by a flat bottom at the waterline.
 * Mapterhorn reads the Elbe here as flat at 0.0-0.3 m over the hull, rising
 * towards the quay to starboard (about 0.5 m at the starboard side), so the
 * hull stands on the drawn water with no lift. terrain.ts check: ok, ok.
 *
 * Rig. The ship is rigged as a barque today, not a full-rigged ship: square
 * yards on the fore and main masts, and only a gaff and boom on the mizzen
 * (every photo 2016-2026, e.g. Ad Meskens 2024 from the stern quarter).
 * The yards are braced 20 degrees, port ends forward, as on the orthophoto
 * and in the 2026 telephoto, and sit on trusses in front of the masts. The
 * masts rake 2.5 degrees aft.
 *
 * Night. No usable night photo of the ship was found, so only the windows
 * and portholes are lit; no floodlights are claimed.
 *
 * Sources
 * - OSM way/137224834 (building=ship, floating=yes, wikidata Q479965),
 *   (c) OpenStreetMap contributors, ODbL: the hull at the rail, 86.7 m stem
 *   to stern, 11.6 m wide (drawn 12.2 m, the published beam).
 * - Published (de.wikipedia "Rickmer Rickmers (Schiff)"): length overall
 *   97 m, beam 12.19 m, draught 6 m, mast height (restored) 54 m.
 * - LGV Hamburg 2024 true orthophoto (DOP 20 cm), Freie und Hansestadt
 *   Hamburg, LGV, Datenlizenz Deutschland Namensnennung 2.0
 *   (dl-de/by-2-0): the bow's direction, the fore and main masts' stations
 *   (where the yards cross), the deckhouse between them.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg Rickmer Rickmers 2024 01" and "... 03", Ad Meskens, CC BY-SA
 *     4.0 (stern and bow quarters: the barque rig, yard counts, hull colours)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Rickmer_Rickmers_2024_01.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Rickmer_Rickmers_2024_03.jpg
 *   "Rickmer Rickmers, Hamburg, 2019 (01)", Bahnfrend, CC BY-SA 4.0 (the
 *     broadside from the river: mast stations and heights)
 *     https://commons.wikimedia.org/wiki/File:Rickmer_Rickmers,_Hamburg,_2019_(01).jpg
 *   "Hamburg 20260815 Rickmer Rickmers 01" and "02", NutzerAusBerlin, CC0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_Rickmer_Rickmers_01.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_Rickmer_Rickmers_02.jpg
 *   "Rickmer Rickmers - Hamburg 01", Llez, CC BY-SA 3.0 (bow quarter, 2026)
 *     https://commons.wikimedia.org/wiki/File:Rickmer_Rickmers_-_Hamburg_01.jpg
 *   "Rickmer Rickmers (ship 1896)", Olga Ernst, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rickmer_Rickmers_(ship_1896).jpg
 *
 * Measured / published / estimated
 * - Published: the beam. The published mast height of 54 m is not used: it
 *   doesn't say from where it counts, and the photos show more above water.
 * - Measured on the orthophoto: fore mast 20 m abaft the stem, main mast 46 m
 *   (25.4 m apart), the yards' angle. Mizzen 68 m, from the 2019 broadside.
 * - Measured on the 2019 broadside and the 2026 telephoto 02, scaled by the
 *   25.4 m between the fore and main masts (both agree within a metre):
 *   trucks 57.4, 57.0 and 45.8 m over the water, the tops at 22.4 to 24.5 m,
 *   crosstrees 37 m, every yard's height and length, the sheer (rail 7.7 m at
 *   the stern, 6.8 m amidships, 10.3 m at the stem), and the bowsprit, 25
 *   degrees, its tip about 10.5 m beyond the stem.
 * - Estimated from photos: the colour bands (red boot-topping to 1.9 m, white
 *   to 2.8 m, green above, a white strake under the rail), the sections under
 *   the rail, the deckhouses, the boats, the shrouds' spacing on the rail.
 *
 * What still differs: no running rigging (braces, halyards, buntlines), no
 * awnings, flags or gangway, no lettering or gilded trail boards, the
 * figurehead is a plain white shape; white paint and buff spars share one
 * cream colour to stay within six materials.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
// Hull plan from OSM, in the ship frame: [y at the rail, half-beam at the
// rail, y at the waterline, half-beam at the waterline, flare]. Beam scaled
// to 12.2 m. Flare bends a section: the counter hangs over the sternpost and
// the clipper bow's stem curves (1 = straight from waterline to rail).
const ST: [number, number, number, number, number][] = [
  [-42.4, 0.0, -37.0, 0.0, 2.4],
  [-41.9, 2.1, -36.6, 0.5, 2.4],
  [-40.0, 4.1, -35.6, 1.3, 2.2],
  [-36.7, 5.1, -33.8, 2.7, 1.9],
  [-30.0, 5.75, -29.0, 4.7, 1.4],
  [-20.0, 6.08, -20.0, 5.75, 1.0],
  [-7.0, 6.1, -7.0, 5.85, 1.0],
  [10.0, 6.1, 10.0, 5.85, 1.0],
  [17.0, 6.05, 17.0, 5.65, 1.05],
  [24.0, 5.95, 24.0, 5.3, 1.1],
  [30.0, 5.5, 29.6, 4.3, 1.2],
  [34.5, 4.8, 33.4, 3.1, 1.3],
  [38.5, 3.6, 36.6, 1.8, 1.4],
  [41.3, 2.3, 38.6, 0.8, 1.5],
  [44.3, 0.0, 40.4, 0.0, 1.5],
]
const rail = (y: number) => 6.95 + 0.028 * y + 0.00109 * y * y // sheer: 7.7 stern, 6.8 waist, 10.3 stem
const BULW = 1.1

// Masts: y at the deck, truck, the top (platform), the crosstrees, yards [height, length].
type Mast = { y: number; truck: number; top: number; cross: number; tg: number; yards: [number, number][] }
const FORE: Mast = { y: 24.1, truck: 57.4, top: 22.4, cross: 36.9, tg: 47.4, yards: [[19.9, 24.0], [27.0, 22.2], [28.9, 20.6], [40.1, 18.0], [41.8, 16.4], [48.8, 11.4]] }
const MAIN: Mast = { y: -1.3, truck: 57.0, top: 22.6, cross: 36.8, tg: 47.8, yards: [[20.4, 26.0], [27.1, 23.6], [29.0, 21.9], [40.3, 19.2], [42.1, 17.5], [49.3, 12.0]] }
const MIZZEN: Mast = { y: -24.2, truck: 45.8, top: 24.5, cross: 36.5, tg: 36.5, yards: [] }
const MASTS = [FORE, MAIN, MIZZEN]
const RAKE = Math.tan((2.5 * Math.PI) / 180)   // the masts lean aft
const BRACE = (20 * Math.PI) / 180             // the yards are braced: starboard ends aft, port ends forward
/** The mast's axis at height z. */
const mastAt = (m: Mast, z: number): V3 => [0, m.y - (z - 7) * RAKE, z]
/** The bowsprit's axis, d metres out along it from its heel on the forecastle. */
const SPRIT = { y: 41.2, z: 9.75, a: (25 * Math.PI) / 180, len: 15.0 }
const sprit = (d: number): V3 => [0, SPRIT.y + d * Math.cos(SPRIT.a), SPRIT.z + d * Math.sin(SPRIT.a)]
/** Half the thickness of every rope and wire, and of the ratlines between the shrouds. */
const ROPE = 0.065, RATLINE = 0.05

function build(D: boolean) {
  const green = new Part(), red = new Part(), cream = new Part(), rope = new Part(), deck = new Part(), win = new Part()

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
  function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
    if (bottom) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
    poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    poly(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    poly(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    poly(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    poly(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  }
  /** A tapered n-sided rod from a to b, with a closed top end. */
  function rod(p: Part, a: V3, b: V3, r0: number, r1 = r0, n = 6, capEnd = true, capStart = false) {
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
      const out: V3 = [A[i][0] + A[j][0] - 2 * a[0], A[i][1] + A[j][1] - 2 * a[1], A[i][2] + A[j][2] - 2 * a[2]]
      poly(p, [A[i], A[j], B[j], B[i]], out)
    }
    if (capEnd) poly(p, B, t)
    if (capStart) poly(p, A, [-t[0], -t[1], -t[2]])
  }
  /** A rope: a three-sided rod, its ends inside the parts it is made fast to. */
  const line = (a: V3, b: V3, r = D ? ROPE : 0.11) => rod(rope, a, b, r, r, 3, false)
  /** A bent pipe (davits). */
  const pipe = (p: Part, pts: V3[], r: number) => { for (let i = 0; i + 1 < pts.length; i++) rod(p, pts[i], pts[i + 1], r, r, 6, true, true) }
  const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  /** The point of a line at height z. */
  const atZ = (a: V3, b: V3, z: number) => mix(a, b, (z - a[2]) / (b[2] - a[2]))

  // ---- hull ----------------------------------------------------------------
  const at = (s: number, side: number, z: number): V3 => {
    const [yr, B, yw, bw, e] = ST[s], t = Math.pow(Math.min(z / rail(yr), 1), e)
    return [side * (bw + (B - bw) * t), yw + (yr - yw) * t, z]
  }
  // red boot-topping, the white band, the green topsides, the white sheer strake
  const levels = (s: number) => { const zr = rail(ST[s][0]); return D ? [0, 1.9, 2.8, 4.2, 5.6, zr - 0.35, zr] : [0, 1.9, 2.8, 4.6, zr - 0.35, zr] }
  const NL = levels(0).length - 1
  for (const side of [-1, 1]) for (let s = 0; s < ST.length - 1; s++) {
    const la = levels(s), lb = levels(s + 1)
    for (let k = 0; k < NL; k++) {
      const part = k === 0 ? red : k === 1 || k === NL - 1 ? cream : green
      const q = [at(s, side, la[k]), at(s + 1, side, lb[k]), at(s + 1, side, lb[k + 1]), at(s, side, la[k + 1])]
      const mid = (q[0][1] + q[1][1]) / 2, oy = mid > 38 ? 0.5 : mid < -38 ? -0.5 : 0
      // the flared ends are not flat: two triangles each, faced outward
      poly(part, [q[0], q[1], q[2]], [side, oy, 0]); poly(part, [q[0], q[2], q[3]], [side, oy, 0])
    }
  }
  // The flat bottom at the waterline.
  for (let s = 0; s < ST.length - 1; s++)
    poly(red, [at(s, -1, 0), at(s, 1, 0), at(s + 1, 1, 0), at(s + 1, -1, 0)], [0, 0, -1])
  // Bulwark: rail cap, inner face, and the deck between, following the hull's rake.
  const inner = (s: number, side: number, z: number): V3 => {
    const o = at(s, side, z)
    return [side * Math.max(Math.abs(o[0]) - 0.25, 0), o[1], z]
  }
  for (let s = 0; s < ST.length - 1; s++) {
    const za = rail(ST[s][0]), zb = rail(ST[s + 1][0])
    for (const side of [-1, 1]) {
      poly(cream, [at(s, side, za), at(s + 1, side, zb), inner(s + 1, side, zb), inner(s, side, za)], [0, 0, 1])
      poly(cream, [inner(s, side, za - BULW), inner(s + 1, side, zb - BULW), inner(s + 1, side, zb), inner(s, side, za)], [-side, 0, 0])
    }
    poly(deck, [inner(s, -1, za - BULW), inner(s, 1, za - BULW), inner(s + 1, 1, zb - BULW), inner(s + 1, -1, zb - BULW)], [0, 0, 1])
  }
  /** The hull's side at y and height z. */
  const side3 = (y: number, side: number, z: number): V3 => {
    for (let s = 0; s < ST.length - 1; s++) {
      const a = at(s, side, z), b = at(s + 1, side, z)
      if (y >= a[1] && y <= b[1]) return mix(a, b, (y - a[1]) / (b[1] - a[1]))
    }
    return at(ST.length - 1, side, z)
  }
  /** On the rail cap at y: where the rigging is made fast. */
  const onRail = (y: number, side: number): V3 => { const p = side3(y, side, rail(y)); return [p[0] - side * 0.12, y, rail(y) - 0.03] }

  if (D) {
    // Portholes along the topsides, lying on the plating.
    for (const side of [-1, 1]) for (let y = -32; y <= 34; y += 2.4) {
      const q = ([[-0.2, 5.0], [0.2, 5.0], [0.2, 5.4], [-0.2, 5.4]] as XY[]).map(([dy, z]): V3 => { const p = side3(y + dy, side, z); return [p[0] + side * 0.1, p[1], p[2]] })
      poly(win, q, [side, 0, 0])
    }
    // The white railing over the bulwark: posts, a middle rail and a top rail.
    for (const side of [-1, 1]) {
      const n = 41, P = (i: number): V3 => onRail(-40 + (80 * i) / n, side)
      for (let i = 0; i <= n; i++) {
        const p = P(i)
        rod(cream, p, [p[0], p[1], p[2] + 1.0], 0.045, 0.045, 3, false)
        if (i < n) for (const h of [0.5, 1.0]) { const q = P(i + 1); rod(cream, [p[0], p[1], p[2] + h], [q[0], q[1], q[2] + h], 0.045, 0.045, 3, false) }
      }
    }
    // The bower anchors, stowed on the bow.
    for (const side of [-1, 1]) {
      const a = side3(34.2, side, 8.2), b = side3(37.0, side, 8.5), o = side * 0.16
      rod(rope, [a[0] + o, a[1], a[2]], [b[0] + o, b[1], b[2]], 0.13, 0.13, 6, true, true)
      rod(rope, [a[0] + o, a[1] - 0.1, a[2] - 0.8], [a[0] + o, a[1] - 0.1, a[2] + 0.8], 0.14, 0.14, 6, true, true)
      rod(rope, [b[0] + o, b[1], b[2] - 0.6], [b[0] + o, b[1], b[2] + 0.6], 0.1, 0.1, 6, true, true)
    }
    // The white figurehead under the bowsprit.
    rod(cream, [0, 43.1, 8.0], [0, 44.75, 10.9], 0.22, 0.36, 8, true, true)
  }

  // ---- deck: houses, skylight, ventilators, boats ------------------------------
  const dz = (y: number) => rail(y) - BULW
  const house = (y0: number, y1: number, w: number, h: number) => {
    const z0 = Math.min(dz(y0), dz(y1)) - 0.1, z1 = Math.max(dz(y0), dz(y1)) + h
    box(cream, -w / 2, w / 2, y0, y1, z0, z1)
    box(cream, -w / 2 - 0.15, w / 2 + 0.15, y0 - 0.15, y1 + 0.15, z1, z1 + 0.2, true)
    const n = Math.max(2, Math.round((y1 - y0) / (D ? 1.6 : 3.2)))
    for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
      const y = y0 + ((y1 - y0) * (i + 0.5)) / n, x = side * (w / 2 + 0.06), ww = D ? 0.35 : 0.8
      poly(win, [[x, y - ww, z1 - h * 0.6], [x, y + ww, z1 - h * 0.6], [x, y + ww, z1 - h * 0.25], [x, y - ww, z1 - h * 0.25]], [side, 0, 0])
    }
  }
  house(2.0, 19.0, 6.6, 2.1)         // the midship house, between fore and main
  house(-20.0, -10.5, 5.2, 2.1)      // the after house
  house(27.0, 30.5, 4.0, 1.9)        // the fore house
  box(cream, -2.2, 2.2, -37.0, -31.0, dz(-32) - 0.1, dz(-32) + 1.2) // the poop skylight and wheel box
  if (D) for (const [x, y] of [[-2.2, 0.6], [2.2, 0.6], [-2.0, -8.6], [2.0, -8.6], [-1.6, 21.4], [1.6, 21.4], [-2.0, -27.5], [2.0, -27.5]] as XY[]) {
    const z = dz(y)
    rod(cream, [x, y, z], [x, y, z + 1.7], 0.22, 0.22, 8)
    rod(cream, [x, y - 0.2, z + 1.75], [x, y + 0.3, z + 2.1], 0.3, 0.42, 8, false, true)
    rod(red, [x, y + 0.28, z + 2.09], [x, y + 0.36, z + 2.15], 0.42, 0.42, 8, true, true)
  }
  // The two boats under green covers, swung out on white davits abreast of the after house.
  for (const side of [-1, 1]) {
    const y0 = -18.0, L = 3.4, x = side * 7.15, z = rail(y0) + 0.35, sec: [number, number, number][] = [[-L, 0.12, 0.35], [-L * 0.6, 0.85, 0.08], [0, 1.05, 0], [L * 0.6, 0.85, 0.08], [L, 0.12, 0.35]]
    for (let i = 0; i + 1 < sec.length; i++) {
      const [ya, ba, ka] = sec[i], [yb, bb, kb] = sec[i + 1]
      for (const q of [-1, 1]) {
        poly(cream, [[x, y0 + ya, z + ka], [x, y0 + yb, z + kb], [x + q * bb, y0 + yb, z + 1.05], [x + q * ba, y0 + ya, z + 1.05]], [q, 0, -0.6])
        poly(green, [[x + q * ba, y0 + ya, z + 1.05], [x + q * bb, y0 + yb, z + 1.05], [x, y0 + yb, z + 1.45], [x, y0 + ya, z + 1.45]], [q * 0.4, 0, 1])
      }
    }
    for (const e of [-1, 1]) {
      poly(cream, [[x, y0 + e * L, z + 0.35], [x + 0.12, y0 + e * L, z + 1.05], [x - 0.12, y0 + e * L, z + 1.05]], [0, e, 0])
      poly(green, [[x + 0.12, y0 + e * L, z + 1.05], [x - 0.12, y0 + e * L, z + 1.05], [x, y0 + e * L, z + 1.45]], [0, e, 0])
      if (D) {
        const yd = y0 + e * 2.9, f = side3(yd, side, rail(yd))[0] - side * 0.45
        pipe(cream, [[f, yd, dz(yd) - 0.05], [f, yd, z + 2.4], [f + side * 0.5, yd, z + 3.1], [x, yd, z + 3.2]], 0.11)
        line([x, yd, z + 3.2], [x, yd, z + 1.2])
      }
    }
  }

  // ---- masts, tops, yards ------------------------------------------------------
  const nm = D ? 12 : 6, ny = D ? 8 : 4, k = D ? 1 : 1.3
  const lowerR = (z: number) => (0.5 - 0.1 * (z / 38)) * k
  /** A D-shaped platform, its round side forward. */
  const platform = (m: Mast, z: number, w: number) => {
    const y = mastAt(m, z)[1], n = D ? 8 : 4, ring: XY[] = [[-w, y - 0.9], [w, y - 0.9]]
    for (let i = 0; i <= n; i++) { const a = (Math.PI * i) / n; ring.push([w * Math.cos(a), y + 0.1 + w * 0.62 * Math.sin(a)]) }
    const up = ring.map(([x, yy]): V3 => [x, yy, z + 0.2]), dn = ring.map(([x, yy]): V3 => [x, yy, z])
    poly(cream, up, [0, 0, 1]); poly(cream, dn, [0, 0, -1])
    ring.forEach(([ax, ay], i) => { const j = (i + 1) % ring.length, [bx, by] = ring[j]; poly(cream, [dn[i], dn[j], up[j], up[i]], [by - ay, ax - bx, 0]) })
  }
  const yardEnd: Record<string, V3> = {}
  MASTS.forEach((m, mi) => {
    const lift = mi === 2 ? 29.3 : m.cross + 1.3   // where the lower steel mast ends
    rod(cream, mastAt(m, dz(m.y) - 0.1), mastAt(m, lift), lowerR(0), lowerR(lift), nm)
    const a = mastAt(m, lift - 2.4), b = mastAt(m, m.truck)
    rod(cream, [0, a[1] + 0.3, a[2]], [0, b[1] + 0.3, b[2]], 0.3 * k, 0.1 * k, nm, true, true)
    platform(m, m.top, mi === 2 ? 1.9 : 2.2)
    if (mi < 2) {
      platform(m, m.cross, 1.5)
      // the spreaders that hold the topgallant backstays off the mast
      const c = mastAt(m, m.cross + 0.1)
      if (D) for (const side of [-1, 1]) rod(cream, [side * 0.9, c[1] - 0.5, c[2]], [side * 2.5, c[1] - 4.2, c[2]], 0.1, 0.07, 6)
    }
    m.yards.forEach(([z, L], i) => {
      const r = (i === 0 ? 0.32 : i < 3 ? 0.27 : i < 5 ? 0.22 : 0.17) * k, c = mastAt(m, z)
      const R = z > lift ? 0.5 : lowerR(z) + 0.02, off = R + r + 0.12
      const n: V3 = [Math.sin(BRACE), Math.cos(BRACE), 0], u: V3 = [Math.cos(BRACE), -Math.sin(BRACE), 0]
      const o: V3 = [c[0] + n[0] * off, c[1] + n[1] * off, z]
      for (const side of [-1, 1]) {
        const e: V3 = [o[0] + side * u[0] * L / 2, o[1] + side * u[1] * L / 2, z]
        rod(cream, o, e, r, r * 0.55, ny)
        yardEnd[`${mi}/${i}/${side}`] = e
      }
      // the truss (or parrel) that holds the yard to the mast
      rod(cream, c, o, 0.2 * k, 0.2 * k, D ? 6 : 4, false)
    })
  })
  // the mizzen's gaff and boom, aft of the mast, the sail furled on the boom
  const jaw = mastAt(MIZZEN, 22.6), peak: V3 = [0, jaw[1] - 10.2, 29.4], gaff = (t: number) => mix(jaw, peak, t)
  rod(cream, jaw, peak, 0.2 * k, 0.12 * k, ny)
  const heel = mastAt(MIZZEN, dz(MIZZEN.y) + 2.9), boomEnd: V3 = [0, -44.2, heel[2] + 0.9], boom = (t: number) => mix(heel, boomEnd, t)
  rod(cream, heel, boomEnd, 0.22 * k, 0.15 * k, ny)
  if (D) rod(cream, boom(0.05), boom(0.62), 0.42, 0.3, 8, true, true)
  // the spike bowsprit and, under it, the dolphin striker
  rod(cream, sprit(-1.8), sprit(SPRIT.len), 0.42 * k, 0.24 * k, nm, true, true)
  const strikeTop = sprit(8.6), strike: V3 = [0, strikeTop[1] + 0.5, strikeTop[2] - 2.6]
  if (D) rod(cream, strikeTop, strike, 0.1, 0.07, 6)

  // ---- standing rigging ----------------------------------------------------------
  // Every end lies on a mast's axis, inside a spar, or on the rail cap.
  const fan = (tops: V3[], feet: V3[], z0: number, z1: number, dzr: number) => {
    tops.forEach((t, i) => line(t, feet[i]))
    if (D) for (let z = z0; z <= z1; z += dzr) {
      const pts = tops.map((t, i) => atZ(t, feet[i], z))
      // one ratline from the first shroud to the last, kinked where the middle one stands proud
      const mid = pts[pts.length >> 1]
      if (pts.length > 2) { rod(rope, pts[0], mid, RATLINE, RATLINE, 3, false); rod(rope, mid, pts[pts.length - 1], RATLINE, RATLINE, 3, false) }
      else rod(rope, pts[0], pts[1], RATLINE, RATLINE, 3, false)
    }
  }
  MASTS.forEach((m, mi) => {
    for (const side of [-1, 1]) {
      // lower shrouds: from under the top to the rail, with ratlines
      const ns = D ? 4 : 2, head = mastAt(m, m.top - 0.7)
      const feet = Array.from({ length: ns }, (_, i) => onRail(m.y - 0.9 - (4.0 * i) / (ns - 1), side))
      const tops = feet.map((_, i): V3 => [side * 0.25, head[1] + 0.12 - (0.3 * i) / (ns - 1), head[2] - 0.3 * i])
      fan(tops, feet, rail(m.y) + 1.6, m.top - 2.2, 1.15)
      // topmast shrouds: from the top's edge up to the mast under the crosstrees,
      // and the futtock shrouds from the same edge down to the mast
      const edge = (i: number): V3 => [side * (mi === 2 ? 1.75 : 2.05), mastAt(m, m.top)[1] + 0.15 - 0.45 * i, m.top + 0.1]
      const hi = mastAt(m, m.cross - 0.5)
      if (D) {
        fan([0, 1, 2].map((i): V3 => [side * 0.2, hi[1] + 0.15 - 0.15 * i, hi[2] - 0.4 * i]), [0, 1, 2].map(edge), m.top + 1.3, m.cross - 3.5, 1.15)
        for (const i of [0, 2]) line(edge(i), [side * 0.2, mastAt(m, m.top - 2.4)[1], m.top - 2.4])
      }
      // topgallant shrouds: from the crosstrees to the mast under the royal yard
      if (D && mi < 2) {
        const th = mastAt(m, m.tg), e = (i: number): V3 => [side * 1.35, mastAt(m, m.cross)[1] + 0.1 - 0.8 * i, m.cross + 0.1]
        fan([0, 1].map((i): V3 => [side * 0.08, th[1] + 0.3 - 0.1 * i, th[2]]), [0, 1].map(e), m.cross + 1.2, m.tg - 3.5, 1.15)
      }
      // backstays to the rail, abaft the shrouds
      const stays: [number, number][] = mi === 2 ? [[m.cross - 0.3, 6.0], [m.truck - 2.6, 7.4]] : [[m.cross - 0.3, 6.1], [m.cross - 0.3, 7.0], [m.tg + 0.2, 8.0], [m.truck - 4.4, 9.2]]
      if (D) for (const [z, back] of stays) { const a = mastAt(m, z); line([0, a[1] + (z > m.cross ? 0.3 : 0), z], onRail(m.y - back, side)) }
    }
  })
  // Lifts: from the yardarms up to the mast.
  if (D) [FORE, MAIN].forEach((m, mi) => {
    for (const [i, z] of [[0, m.top - 0.4], [2, m.cross - 1.0], [4, m.tg], [5, m.truck - 4.4]] as [number, number][])
      for (const side of [-1, 1]) { const e = yardEnd[`${mi}/${i}/${side}`], a = mastAt(m, z); line([e[0] * 0.97, a[1] + (e[1] - a[1]) * 0.97, e[2]], [0, a[1] + (z > m.cross ? 0.3 : 0), z]) }
  })
  // Stays on the centreline, from mast to bowsprit and from mast to mast.
  const stay = (m: Mast, z: number, to: V3) => { const a = mastAt(m, z); line([0, a[1] + (z > m.cross ? 0.3 : 0), z], to) }
  stay(FORE, FORE.top - 0.6, [0, 41.9, dz(41.9) + 0.2])
  stay(FORE, FORE.cross - 0.3, sprit(6.0))
  if (D) stay(FORE, 41.0, sprit(11.6))
  stay(FORE, FORE.tg, sprit(13.6))
  if (D) stay(FORE, FORE.truck - 4.4, sprit(14.8))
  stay(MAIN, MAIN.top - 0.6, mastAt(FORE, 11.2))
  stay(MAIN, MAIN.cross - 0.3, mastAt(FORE, 14.5))
  if (D) stay(MAIN, MAIN.tg, mastAt(FORE, FORE.top + 0.8))
  if (D) stay(MAIN, MAIN.truck - 4.4, mastAt(FORE, FORE.cross + 0.8))
  stay(MIZZEN, MIZZEN.top - 0.6, mastAt(MAIN, 9.6))
  stay(MIZZEN, MIZZEN.cross - 0.3, mastAt(MAIN, 13.0))
  if (D) stay(MIZZEN, MIZZEN.truck - 2.6, mastAt(MAIN, MAIN.top + 0.8))
  if (D) {
    // the gaff's lifts and vangs, the boom's topping lifts and sheets
    stay(MIZZEN, MIZZEN.truck - 2.6, gaff(0.97)); stay(MIZZEN, MIZZEN.cross - 0.3, gaff(0.55))
    line(gaff(0.97), boom(0.97))
    for (const side of [-1, 1]) { line(gaff(0.97), onRail(-38.5, side)); line(boom(0.8), onRail(-39.0, side)) }
    // under the bowsprit: the bobstay over the dolphin striker, and the guys to the bow
    line(sprit(14.6), strike); line(strike, at(ST.length - 1, 1, 5.2)); line(sprit(8.6), at(ST.length - 1, 1, 3.9))
    for (const side of [-1, 1]) line(sprit(11.0), side3(39.2, side, 8.6))
  }

  return { green, red, cream, rope, deck, win }
}

for (const D of [false, true]) {
  const m = build(D)
  // Colours from the 2024 and 2026 photos, pulled to palette lightness.
  const parts = [
    { part: m.green, material: finish('rr-hull-green', 0x2a6c46) },
    { part: m.red, material: finish('rr-boot-red', 0xa8342c) },
    { part: m.cream, material: finish('rr-spars', 0xebe3cb) },
    { part: m.rope, material: finish('rr-rigging', 0x46413b) },
    { part: m.deck, material: finish('rr-deck', 0x9a8a72) },
    { part: m.win, material: { ...PALETTE.window, color: 0x3d4650 } },
  ]
  const name = D ? 'hamburg-rickmer-rickmers.detail' : 'hamburg-rickmer-rickmers'
  const glb = writeGlb('hamburg-rickmer-rickmers', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
