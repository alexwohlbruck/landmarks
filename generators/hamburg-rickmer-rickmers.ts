/**
 * Rickmer Rickmers, museum sailing ship at the St. Pauli Landungsbrücken
 * (built 1896 by Rickmers, Bremerhaven; museum ship in Hamburg since 1987):
 * original procedural geometry, CC0-1.0.
 * bun generators/hamburg-rickmer-rickmers.ts
 * Writes models/hamburg-rickmer-rickmers.glb (Low: hull, deck, deckhouses,
 * masts, tops, every yard, gaff and boom, bowsprit; no rigging) and
 * models/hamburg-rickmer-rickmers.detail.glb (High: the same, rounder, plus
 * the portholes, the white railing over the bulwark, ventilators, and the main standing
 * rigging as thin members: lower shrouds, topmast backstays, and the stays
 * fore and aft).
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
 * Yards are drawn square across the hull, as in the 2024 and 2026 photos.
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
 * - Published: beam, the main truck at 54 m (taken above the waterline;
 *   the source doesn't say from where. On the 2019 broadside the main truck
 *   stands at 0.68 of the hull length, about 59 m, so 54 m is if anything
 *   low).
 * - Measured on the orthophoto: fore mast 20 m abaft the stem, main mast 46 m.
 *   Mizzen 68 m, from the 2019 broadside's spacing.
 * - Measured on the 2019 broadside, scaled to the main: fore truck 52.5 m,
 *   mizzen 43 m; bowsprit 13 m beyond the stem, rising about 25 degrees.
 * - Estimated from photos: the freeboard (rail 7.2 m amidships, 9.3 m at
 *   the bow, 8.1 m at the stern), the colour bands (red boot-topping to
 *   2.4 m, white band to 3.0 m, green above), yard heights and lengths
 *   (from the photos, the course yard about twice the beam), the deckhouses.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
// Hull plan from OSM, in the ship frame: [y at the rail, half-beam at the
// rail, y at the waterline, half-beam at the waterline]. Beam scaled to 12.2 m.
const ST: [number, number, number, number][] = [
  [-42.4, 0.0, -39.4, 0.0],
  [-41.9, 2.1, -39.0, 1.2],
  [-40.0, 4.1, -37.8, 2.9],
  [-36.7, 5.1, -35.3, 4.1],
  [-30.0, 5.75, -29.5, 5.2],
  [-20.0, 6.08, -20.0, 5.75],
  [-7.0, 6.1, -7.0, 5.85],
  [10.0, 6.1, 10.0, 5.85],
  [24.0, 5.95, 24.0, 5.5],
  [30.0, 5.5, 29.6, 4.7],
  [34.5, 4.8, 33.8, 3.6],
  [38.5, 3.6, 37.2, 2.2],
  [41.3, 2.3, 39.3, 1.0],
  [44.3, 0.0, 41.0, 0.0],
]
const rail = (y: number) => 7.2 + 0.0008 * y * y + 0.012 * y // sheer
const BULW = 1.1
const BANDS = [0, 2.4, 3.0] // red boot-topping, white band, then green

type Mast = { y: number; truck: number; top: number; cross: number; yards: [number, number][] }
const MASTS: Mast[] = [
  // fore: six yards, course first [height, length]
  { y: 24.1, truck: 52.5, top: 17.5, cross: 32.0, yards: [[19.4, 24.2], [24.7, 21.8], [28.1, 19.9], [33.5, 16.5], [37.4, 14.5], [41.3, 11.2]] },
  // main
  { y: -1.3, truck: 54.0, top: 18.0, cross: 33.0, yards: [[20.0, 25.0], [25.5, 22.5], [29.0, 20.5], [34.5, 17.0], [38.5, 15.0], [42.5, 11.5]] },
  // mizzen: gaff and boom only
  { y: -23.9, truck: 43.0, top: 15.5, cross: 27.0, yards: [] },
]

function build(D: boolean) {
  const green = new Part(), red = new Part(), white = new Part(), spar = new Part(), deck = new Part(), win = new Part()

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
  /** Thin line (rigging): a three-sided rod. */
  const line = (a: V3, b: V3, r = 0.06) => rod(spar, a, b, r, r, 3, false)

  // ---- hull ----------------------------------------------------------------
  // Each station's section is straight from the waterline point to the rail.
  const at = (s: number, side: number, z: number): V3 => {
    const [yr, B, yw, bw] = ST[s], zr = rail(yr), t = Math.min(z / zr, 1)
    return [side * (bw + (B - bw) * t), yw + (yr - yw) * t, z]
  }
  const levels = (s: number) => [...BANDS, rail(ST[s][0])]
  for (const side of [-1, 1]) {
    for (let s = 0; s < ST.length - 1; s++) {
      const la = levels(s), lb = levels(s + 1)
      for (let k = 0; k < 3; k++) {
        const part = k === 0 ? red : k === 1 ? white : green
        const q = [at(s, side, la[k]), at(s + 1, side, lb[k]), at(s + 1, side, lb[k + 1]), at(s, side, la[k + 1])]
        poly(part, q, [side, 0, 0.1])
      }
    }
  }
  // The flat bottom at the waterline.
  for (let s = 0; s < ST.length - 1; s++)
    poly(red, [at(s, -1, 0), at(s, 1, 0), at(s + 1, 1, 0), at(s + 1, -1, 0)], [0, 0, -1])
  // Bulwark: rail cap, inner face, and the deck between.
  // It follows the hull's rake at bow and stern so it never pokes out of the hull.
  const inner = (s: number, side: number, z: number): V3 => {
    const o = at(s, side, z)
    return [side * Math.max(Math.abs(o[0]) - 0.25, 0), o[1], z]
  }
  for (let s = 0; s < ST.length - 1; s++) {
    const za = rail(ST[s][0]), zb = rail(ST[s + 1][0])
    for (const side of [-1, 1]) {
      poly(white, [at(s, side, za), at(s + 1, side, zb), inner(s + 1, side, zb), inner(s, side, za)], [0, 0, 1])
      poly(white, [inner(s, side, za - BULW), inner(s + 1, side, zb - BULW), inner(s + 1, side, zb), inner(s, side, za)], [-side, 0, 0])
    }
    poly(deck, [inner(s, -1, za - BULW), inner(s, 1, za - BULW), inner(s + 1, 1, zb - BULW), inner(s + 1, -1, zb - BULW)], [0, 0, 1])
  }
  // Portholes along the green topsides (detail).
  if (D) for (const side of [-1, 1]) for (let y = -34; y <= 36; y += 2.6) {
    const s = ST.findIndex(([yr]) => yr > y) - 1
    if (s < 0) continue
    const f = (y - ST[s][0]) / (ST[s + 1][0] - ST[s][0])
    const B = ST[s][1] + (ST[s + 1][1] - ST[s][1]) * f, bw = ST[s][3] + (ST[s + 1][3] - ST[s][3]) * f
    const z = 5.0, x = side * (bw + (B - bw) * z / rail(y) + 0.04)
    poly(win, [[x, y - 0.22, z - 0.22], [x, y + 0.22, z - 0.22], [x, y + 0.22, z + 0.22], [x, y - 0.22, z + 0.22]], [side, 0, 0])
  }

  // The white railing over the bulwark (detail): posts and a top rail.
  if (D) for (const side of [-1, 1]) for (let s = 1; s < ST.length - 2; s++) {
    const a = ST[s], b = ST[s + 1], n = Math.max(1, Math.round((b[0] - a[0]) / 2.0))
    for (let i = 0; i < n; i++) {
      const f0 = i / n, f1 = (i + 1) / n
      const P = (f: number): V3 => { const y = a[0] + (b[0] - a[0]) * f; return [side * (a[1] + (b[1] - a[1]) * f - 0.12), y, rail(y)] }
      const p0 = P(f0), p1 = P(f1)
      rod(white, p0, [p0[0], p0[1], p0[2] + 1.0], 0.05, 0.05, 3, false)
      rod(white, [p0[0], p0[1], p0[2] + 1.0], [p1[0], p1[1], p1[2] + 1.0], 0.05, 0.05, 3, false)
    }
  }

  // ---- deck: houses, poop skylight, ventilators -------------------------------
  const dz = (y: number) => rail(y) - BULW
  const house = (y0: number, y1: number, w: number, h: number, roof = white) => {
    const z0 = dz((y0 + y1) / 2) - 0.1
    box(white, -w / 2, w / 2, y0, y1, z0, z0 + h)
    box(roof, -w / 2 - 0.15, w / 2 + 0.15, y0 - 0.15, y1 + 0.15, z0 + h, z0 + h + 0.2, true)
    // windows on both sides
    const n = Math.max(2, Math.round((y1 - y0) / (D ? 1.6 : 3.2)))
    for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * (i + 0.5) / n, x = side * (w / 2 + 0.06), ww = D ? 0.45 : 0.8
      poly(win, [[x, y - ww, z0 + h * 0.45], [x, y + ww, z0 + h * 0.45], [x, y + ww, z0 + h * 0.8], [x, y - ww, z0 + h * 0.8]], [side, 0, 0])
    }
  }
  house(2.0, 19.5, 7.0, 2.5)         // the midship house, between fore and main
  house(-20.8, -10.5, 5.6, 2.4)      // the after house
  house(27.0, 30.5, 4.0, 2.2)        // the fore house
  box(white, -2.6, 2.6, -37.0, -31.0, dz(-34) - 0.1, dz(-34) + 1.0) // the poop skylight and wheel box
  if (D) for (const [x, y] of [[-2.2, 0.8], [2.2, 0.8], [-2.0, -9.0], [2.0, -9.0], [-1.6, 22.5], [1.6, 22.5]] as XY[]) {
    const z = dz(y)
    rod(white, [x, y, z], [x, y, z + 1.6], 0.22, 0.22, 8)
    rod(red, [x, y, z + 1.6], [x, y + 0.35, z + 2.05], 0.38, 0.42, 8)
  }

  // ---- masts, tops, yards ------------------------------------------------------
  const nm = D ? 10 : 6, ny = D ? 8 : 4
  // The low model's spars are drawn about a third thicker so the rig still reads at phone size.
  const k = D ? 1 : 1.35
  for (const m of MASTS) {
    const z0 = dz(m.y) - 0.1
    // lower mast, topmast, topgallant and royal pole
    rod(spar, [0, m.y, z0], [0, m.y, m.top + 1.2], 0.55 * k, 0.45 * k, nm)
    rod(spar, [0, m.y - 0.55, m.top - 1.5], [0, m.y - 0.55, m.cross + 1.0], 0.36 * k, 0.3 * k, nm)
    rod(spar, [0, m.y - 0.35, m.cross - 1.5], [0, m.y - 0.35, m.truck], 0.24 * k, 0.12 * k, nm)
    // the top (platform) and the crosstrees
    box(spar, -2.0, 2.0, m.y - 1.6, m.y + 1.3, m.top, m.top + 0.3, true)
    box(spar, -1.4, 1.4, m.y - 0.9, m.y + 0.3, m.cross, m.cross + 0.22, true)
    // yards: tapered spars slung just forward of the mast
    for (const [z, L] of m.yards) {
      const r = (z < 22 ? 0.3 : z < 30 ? 0.26 : 0.2) * k
      const c: V3 = [0, m.y + 0.6, z]
      rod(spar, c, [L / 2, c[1], z], r, r * 0.55, ny)
      rod(spar, c, [-L / 2, c[1], z], r, r * 0.55, ny)
    }
  }
  // the mizzen's gaff and boom, aft of the mast
  {
    const m = MASTS[2]
    rod(spar, [0, m.y - 0.4, 18.0], [0, m.y - 11.5, 22.5], 0.24, 0.16, ny)
    rod(spar, [0, m.y - 0.4, dz(m.y) + 2.2], [0, m.y - 16.0, dz(m.y) + 3.0], 0.25, 0.18, ny)
  }
  // bowsprit and jib-boom
  {
    const y = 41.5, z = rail(44.3) - 0.6, a = 25 * Math.PI / 180
    rod(spar, [0, y, z], [0, y + 9 * Math.cos(a), z + 9 * Math.sin(a)], 0.5, 0.35, nm, true, true)
    rod(spar, [0, y + 7 * Math.cos(a), z + 7 * Math.sin(a) + 0.35], [0, y + 15.5 * Math.cos(a), z + 15.5 * Math.sin(a) + 0.35], 0.28, 0.14, nm, true, true)
  }

  // ---- standing rigging (detail only) -------------------------------------------
  if (D) {
    const railAt = (y: number) => {
      const s = Math.max(0, ST.findIndex(([yr]) => yr > y) - 1)
      const f = (y - ST[s][0]) / (ST[s + 1][0] - ST[s][0])
      return ST[s][1] + (ST[s + 1][1] - ST[s][1]) * f
    }
    for (const m of MASTS) {
      for (const side of [-1, 1]) {
        // lower shrouds from the top to the channels
        for (let k = 0; k < 4; k++) {
          const y = m.y - 0.5 - k * 0.9
          line([side * 0.6, m.y - 0.2, m.top - 0.3], [side * (railAt(y) + 0.15), y, rail(y) - 0.4])
        }
        // topmast shrouds to the top's edge, backstays to the rail
        for (let k = 0; k < 2; k++) line([side * 0.4, m.y - 0.5, m.cross - 0.2], [side * 1.9, m.y - 1.2 + k * 0.8, m.top + 0.3])
        for (let k = 0; k < 2; k++) {
          const y = m.y - 5.0 - k * 1.6
          line([side * 0.3, m.y - 0.4, k === 0 ? m.cross : m.truck - 3.0], [side * (railAt(y) + 0.15), y, rail(y) - 0.4])
        }
      }
    }
    // stays fore and aft
    const [f, mn, mz] = MASTS
    const bs = (d: number): V3 => [0, 41.5 + d * Math.cos(25 * Math.PI / 180), rail(44.3) - 0.6 + d * Math.sin(25 * Math.PI / 180)]
    line([0, f.y + 0.3, f.top + 0.6], bs(8), 0.09)
    line([0, f.y - 0.3, f.cross], bs(14), 0.08)
    line([0, f.y - 0.3, f.truck - 3.0], bs(15.5), 0.07)
    line([0, mn.y + 0.3, mn.top + 0.6], [0, f.y - 1.0, dz(f.y) + 1.0], 0.09)
    line([0, mn.y - 0.3, mn.cross], [0, f.y, f.top + 0.5], 0.08)
    line([0, mn.y - 0.3, mn.truck - 3.0], [0, f.y - 0.3, f.cross + 0.3], 0.07)
    line([0, mz.y + 0.3, mz.top + 0.6], [0, mn.y - 1.0, dz(mn.y) + 1.0], 0.08)
    line([0, mz.y - 0.3, mz.cross], [0, mn.y, mn.top + 0.5], 0.07)
    // bobstay
    line(bs(9), [0, 43.0, 2.6], 0.1)
  }

  return { green, red, white, spar, deck, win }
}

for (const D of [false, true]) {
  const m = build(D)
  // Colours from the 2024 and 2026 photos, pulled to palette lightness.
  const parts = [
    { part: m.green, material: finish('rr-hull-green', 0x285a3c) },
    { part: m.red, material: finish('rr-boot-red', 0xa8342c) },
    { part: m.white, material: { ...PALETTE.trim, color: 0xeeebe2 } },
    { part: m.spar, material: finish('rr-spars', 0xd8cfb0) },
    { part: m.deck, material: finish('rr-deck', 0x9a8a72) },
    { part: m.win, material: { ...PALETTE.window, color: 0x3d4650 } },
  ]
  const name = D ? 'hamburg-rickmer-rickmers.detail' : 'hamburg-rickmer-rickmers'
  const glb = writeGlb('hamburg-rickmer-rickmers', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
