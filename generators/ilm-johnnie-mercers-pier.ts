/**
 * Johnnie Mercers Fishing Pier, 23 East Salisbury Street, Wrightsville Beach,
 * NC: a concrete ocean pier, the replacement for a wooden one wrecked by
 * hurricanes Bertha and Fran in 1996. Low and detail models, procedural,
 * CC0-1.0.
 *   bun generators/ilm-johnnie-mercers-pier.ts
 *
 * Map frame: x runs out to sea along the pier (compass 121.3), y to its north
 * side (31.3, the placement bearing), z up, metres. Origin -77.787578,
 * 34.213821, on the pier's centre line. y = 0 (z here) is the sea in the map's
 * terrain, 1.25 m below the lidar datum (NAVD88), the lowest ground under the
 * pier. Every pile runs down to it: on the beach, which climbs from the sea to
 * 6.4 m at the street end, the piles go into the sand, so none can float. The
 * deck is 4 m or more above the sand until the ramp comes down to the landing
 * at the street. Elevation 0: the model owns the pier from the water up.
 *
 * IDENTITY. OSM way/590193765 (man_made=pier), way/935863026 (the pier house)
 * and way/1319248094 (a hut at the head); the shop node 12750476231 carries
 * the name.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 1 m grid and 0.5 m
 * at the house: deck 8.5 m, parapet 1.05 m, the trunk 7.3 m wide, the head
 * 20 x 15.8 m, the lamps on the centre line every 18.23 m; the house's eaves
 * 12.35 m, ridge 16.1 m, its two cross roofs and end roof (eaves 14.35 m); the
 * street ramp, 8.45 m down to 6.55 m. The pier's axis is the lidar's, which
 * agrees with the long edges in OSM.
 * COUNTED from p5, a side view: a bent under every lamp and one between, so
 * 9.1 m apart, and three wide bents under the head.
 * SCALED from p1-p4: caps, piles and their rake, the pale coating on the lower
 * piles, the parapet slots, the house's openings, windows, canopies, columns.
 * ESTIMATED: pile feet under water and sand, the columns inside the house's
 * outer rows, the depth of the open corner loggias, the ramp's posts, the
 * window wall at the back of the loggia.
 * The house's south side is photographed (p2) only at its sea end, and its
 * street end not at all: those walls are plain, with the roof as measured.
 * LEFT OUT: benches, tables, signs, two roof vents seen in 2016 (p1) but not
 * in the 2020 lidar, the terrace's movable green fence, deck gratings.
 *
 * Photos (evidence):
 *  p1 https://www.flickr.com/photos/53625232@N00/29280131252/ and
 *     .../28766920593/, .../29309095871/, .../29309167091/, .../29354257426/,
 *     jalexartis Photography, CC BY 2.0: the house from the north, the bents,
 *     the pier from the beach, along the underside, the parapet
 *  p2 https://www.flickr.com/photos/89214878@N00/6798524253/, Mike P.,
 *     CC BY 2.0: from the south, the house's sea end and the whole pier
 *  p3 "Johnny Mercer Pier-27527.jpg", Ken Thomas, public domain, Commons
 *  p4 "JM Pier 2.JPG", NCSU16, CC BY-SA 3.0, Commons: along the deck
 *  p5 https://www.flickr.com/photos/71861129@N00/27425703859/, David B.
 *     Gleason, CC BY-SA 2.0: the whole pier side on
 * USGS NAIP orthophoto (public domain): plan, roof colour.
 * Night: the lamps are lit (p1 shows the house's lights on at dusk).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, rect, extrudeShape, lathe, outward, onFace } from './sea-tacoma-union-station'
import { box, panel, quadO, triO } from './nash-tennessee-state-capitol'
import { writeLod, slab } from './ilm-federal-courthouse'

export type Hole = [s0: number, s1: number, z0: number, z1: number]
/** A wall face with rectangular holes, optionally with reveals running `deep` into it. */
export function holedWall(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, holes: Hole[], d = 0, deep = 0) {
  const cuts = [...new Set([s0, s1, ...holes.flatMap((h) => [h[0], h[1]])])].sort((a, b) => a - b)
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = cuts[i], b = cuts[i + 1], m = (a + b) / 2
    let z = z0
    for (const h of [...holes.filter((h) => h[0] < m && h[1] > m).sort((q, r) => q[2] - r[2]), [0, 0, z1, z1] as Hole]) {
      if (h[2] > z + 1e-6) panel(p, f, m, b - a, z, h[2], d)
      z = h[3]
    }
  }
  if (!deep) return
  for (const [a, b, lo, hi] of holes) {
    const P = (s: number, zz: number, k: number) => onFace(f, s, zz, d - k * deep), t: XY = [-f.n[1], f.n[0]]
    quadO(p, P(a, lo, 0), P(a, hi, 0), P(a, hi, 1), P(a, lo, 1), [t[0], t[1], 0])
    quadO(p, P(b, lo, 0), P(b, hi, 0), P(b, hi, 1), P(b, lo, 1), [-t[0], -t[1], 0])
    quadO(p, P(a, lo, 0), P(b, lo, 0), P(b, lo, 1), P(a, lo, 1), [0, 0, 1])
    quadO(p, P(a, hi, 0), P(b, hi, 0), P(b, hi, 1), P(a, hi, 1), [0, 0, -1])
  }
}

const DECK = 8.5, UNDER = 7.5, CAP = 6.55, RAIL = 1.05, HW = 3.65, COAT = 4.0
const STEP = 9.115, FIRST = -80.4 // the bents; a lamp stands on every second one
const HEAD: [number, number, number, number] = [110.3, -7.9, 130.2, 7.9]
/** The house: walls, eaves, floor beam. */
const X0 = -134.2, X1 = -102.5, YW = 8.3, E0 = -135.3, E1 = -101.3, EY = 9.4, EAVE = 12.35, RIDGE = 16.1, EAVE2 = 14.35, RIDGE2 = 15.75
const LOG = 5.8 // depth of the loggia at the sea end
/** The street ramp's top along the house's south side. */
const RY0 = -13.3, RY1 = -8.9
const RAMP: XY[] = [[-139.6, 6.4], [-133, 6.55], [-104, 8.5]]

/** A hipped roof on a rectangle of eaves, its ridge along the longer side; `pitchRun` is the hip's plan length. */
function hipRoof(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const along = x1 - x0 > y1 - y0, w = (along ? y1 - y0 : x1 - x0) / 2, h = z1 - z0
  const a: V3 = along ? [x0 + w, y0 + w, z1] : [x0 + w, y0 + w, z1], b: V3 = along ? [x1 - w, y0 + w, z1] : [x0 + w, y1 - w, z1]
  if (along) {
    quadO(p, [x0, y0, z0], [x1, y0, z0], b, a, [0, -h, w]); quadO(p, [x0, y1, z0], [x1, y1, z0], b, a, [0, h, w])
    triO(p, [x0, y0, z0], [x0, y1, z0], a, [-h, 0, w]); triO(p, [x1, y0, z0], [x1, y1, z0], b, [h, 0, w])
  } else {
    quadO(p, [x0, y0, z0], [x0, y1, z0], b, a, [-h, 0, w]); quadO(p, [x1, y0, z0], [x1, y1, z0], b, a, [h, 0, w])
    triO(p, [x0, y0, z0], [x1, y0, z0], a, [0, -h, w]); triO(p, [x0, y1, z0], [x1, y1, z0], b, [0, h, w])
  }
}

function build(D: boolean) {
  const conc = new Part(), pale = new Part(), wall = new Part(), roof = new Part(), win = new Part(), lamp = new Part()

  // ---------------------------------------------------------------- piles: grey above, coated pale below
  /** A square pile from its head (x, y, z1) to a foot at z = 0, raked by `r` metres in y. */
  const pile = (x: number, y: number, z1: number, r = 0, h = 0.3) => {
    const at = (z: number): V3[] => { const q = y + r * (1 - z / z1); return [[x - h, q - h, z], [x + h, q - h, z], [x + h, q + h, z], [x - h, q + h, z]] }
    pale.loft([at(0), at(COAT)]); conc.loft([at(COAT), at(z1)]); pale.cap(at(0), false)
  }
  const cap = (x: number, y0: number, y1: number) => box(conc, x - 0.55, y0, x + 0.55, y1, CAP, UNDER + 0.05, null)
  const bents: number[] = []
  for (let k = -1; k <= 20; k++) bents.push(FIRST + k * STEP)
  for (const x of bents) {
    cap(x, -HW - 0.2, HW + 0.2)
    pile(x, -3.0, CAP, -1.3); pile(x, 0, CAP); pile(x, 3.0, CAP, 1.3)
  }
  for (const x of [111.4, 120.5, 129.4]) {
    cap(x, -7.9, 7.9)
    for (const [y, r] of [[-7.1, -1.3], [-4.6, -1.3], [-1.5, 0], [1.5, 0], [4.6, 1.3], [7.1, 1.3]]) pile(x, y, CAP, r)
  }

  // ---------------------------------------------------------------- the deck, counter-clockwise from the head
  const DECKR: XY[] = [
    [HEAD[0], -HW], [HEAD[0], HEAD[1]], [HEAD[2], HEAD[1]], [HEAD[2], HEAD[3]], [HEAD[0], HEAD[3]], [HEAD[0], HW],
    [-99.4, HW], [X1, 6.8], [X1, YW], [X0, YW], [X0, RY1], [-104, RY1], [-104, RY0], [-100.3, RY0], [-91, -HW],
  ]
  prism(conc, conc, DECKR, UNDER, DECK); capRing(conc, DECKR, UNDER, false)
  // the house's deeper edge beam (p1), and the balcony at its street end
  box(conc, X0, -YW, X1, YW, UNDER - 0.25, UNDER + 0.02, null)
  box(conc, X0 - 3.6, -2.6, X0 + 0.02, YW, UNDER - 0.1, DECK)

  // ---------------------------------------------------------------- parapets: slotted concrete
  /** A parapet along a-b on a deck at za-zb, slotted in the detail model as posts between two rails. */
  const T = 0.32
  const rail = (a: XY, b: XY, za = DECK, zb = DECK, slots = true) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = outward(a, b)
    /** A bar from s0 to s1, from h0 to h1 above the deck, following its slope. */
    const bar = (s0: number, s1: number, h0: number, h1: number, ends: boolean, tops: boolean) => {
      const P = (s: number, k: number, h: number): V3 => [a[0] + t[0] * s - n[0] * k * T, a[1] + t[1] * s - n[1] * k * T, za + ((zb - za) * s) / L + h]
      quadO(conc, P(s0, 0, h0), P(s1, 0, h0), P(s1, 0, h1), P(s0, 0, h1), [n[0], n[1], 0])
      quadO(conc, P(s0, 1, h0), P(s1, 1, h0), P(s1, 1, h1), P(s0, 1, h1), [-n[0], -n[1], 0])
      if (tops) {
        quadO(conc, P(s0, 0, h1), P(s1, 0, h1), P(s1, 1, h1), P(s0, 1, h1), [0, 0, 1])
        if (h0 > 0.01) quadO(conc, P(s0, 0, h0), P(s1, 0, h0), P(s1, 1, h0), P(s0, 1, h0), [0, 0, -1])
      }
      if (ends) for (const [s, e] of [[s0, -1], [s1, 1]]) quadO(conc, P(s, 0, h0), P(s, 1, h0), P(s, 1, h1), P(s, 0, h1), [t[0] * e, t[1] * e, 0])
    }
    if (!D || !slots || L < 2.4) { bar(0, L, 0, RAIL, true, true); return }
    bar(0, L, 0, 0.26, true, true); bar(0, L, 0.84, RAIL, true, true)
    const bays = Math.max(1, Math.round(L / STEP)), w = L / bays // a solid length at every joint
    for (let k = 0; k <= bays; k++) bar(Math.max(0, k * w - 0.42), Math.min(L, k * w + 0.42), 0.26, 0.84, true, false)
    for (let k = 0; k < bays; k++) {
      const m = Math.max(1, Math.round((w - 0.84) / 0.62)), q = (w - 0.84) / m
      for (let i = 1; i < m; i++) { const s = k * w + 0.42 + i * q; bar(s - 0.2, s + 0.2, 0.26, 0.84, true, false) }
    }
  }
  const side = (y: number, x0: number, x1: number) => (y < 0 ? rail([x0, y], [x1, y]) : rail([x1, y], [x0, y]))
  side(-HW, -91, HEAD[0]); side(HW, -99.4, HEAD[0])
  rail([HEAD[0], -HW], [HEAD[0], HEAD[1]]); side(HEAD[1], HEAD[0], HEAD[2]); rail([HEAD[2], HEAD[1]], [HEAD[2], HEAD[3]]); side(HEAD[3], HEAD[0], HEAD[2]); rail([HEAD[0], HEAD[3]], [HEAD[0], HW])
  rail([-99.4, HW], [X1, 6.8]); rail([-100.3, RY0], [-91, -HW]); rail([-104, RY0], [-100.3, RY0])
  { // the balcony at the street end is solid (p1)
    const x = X0 - 3.6
    rail([X0, YW], [x, YW], DECK, DECK, false); rail([x, YW], [x, -2.6], DECK, DECK, false); rail([x, -2.6], [X0, -2.6], DECK, DECK, false)
  }

  // ---------------------------------------------------------------- the ramp to the street, down to the landing
  for (let i = 0; i + 1 < RAMP.length; i++) {
    const [a, za] = RAMP[i], [b, zb] = RAMP[i + 1]
    // over the sand a slab; at the landing its foot goes into the ground
    const lo = i ? 0.7 : 6.4, ua = i ? za - lo : 0, ub = i ? zb - lo : 0
    quadO(conc, [a, RY0, za], [b, RY0, zb], [b, RY1, zb], [a, RY1, za], [0, 0, 1])
    quadO(conc, [a, RY0, ua], [b, RY0, ub], [b, RY1, ub], [a, RY1, ua], [0, 0, -1])
    quadO(conc, [a, RY0, ua], [b, RY0, ub], [b, RY0, zb], [a, RY0, za], [0, -1, 0])
    quadO(conc, [a, RY1, ua], [b, RY1, ub], [b, RY1, zb], [a, RY1, za], [0, 1, 0])
    if (!i) for (const [x, zz, e] of [[a, za, -1], [b, zb, 1]]) quadO(conc, [x, RY0, 0], [x, RY1, 0], [x, RY1, zz], [x, RY0, zz], [e, 0, 0])
    rail([a, RY0], [b, RY0], za, zb)
  }
  for (const x of [-126.5, -120.2, -113.9, -107.6, -101.4]) {
    const t = Math.min(1, (x + 133) / 29), z = 6.55 + t * 1.95 - 0.6
    for (const y of [RY0 + 0.45, RY1 - 0.35]) box(conc, x - 0.23, y - 0.23, x + 0.23, y + 0.23, 0, z, null)
  }

  // ---------------------------------------------------------------- the columns under the house
  for (const x of [X0 - 3.2, X0 + 0.5, -127.9, -121.7, -115.3, -108.8, X1 - 0.3]) for (const y of [YW - 0.3, 4.1, 0, -4.1, -YW + 0.3]) {
    if (x < X0 && y < 0) continue
    box(conc, x - 0.23, y - 0.23, x + 0.23, y + 0.23, 0, UNDER - 0.2, null)
  }
  for (const [x, y] of [[-100.4, 3.3], [-100.4, -11.8], [-97, -8.2], [-94, -5.2], [-98.6, -5]]) box(conc, x - 0.23, y - 0.23, x + 0.23, y + 0.23, 0, UNDER + 0.05, null)

  // ---------------------------------------------------------------- the pier house
  const N: Face = { o: [X1, YW, 0], n: [0, 1] }, S: Face = { o: [X1, -YW, 0], n: [0, -1] } // s from the sea-end corner; on S it runs seaward
  const E: Face = { o: [X1, 0, 0], n: [1, 0] }
  const core = X1 - LOG
  prism(wall, null, rect(X0, -YW, core, YW), DECK, EAVE)
  { // the loggia: walls 0.35 m thick, open at both corners
    const zl = 9.05, zh = 11.85, k = 0.35
    const nh: Hole[] = [[1.5, 5.3, zl, zh]], sh: Hole[] = [[-5.3, -0.9, zl, zh]], eh: Hole[] = [[-7.3, -4.2, DECK, zh], [-1.1, 1.1, DECK, 10.9], [4.2, 7.3, DECK, zh]]
    holedWall(wall, N, 0, LOG, DECK, EAVE, nh, 0, k); holedWall(wall, S, -LOG, 0, DECK, EAVE, sh, 0, k); holedWall(wall, E, -YW, YW, DECK, EAVE, eh, 0, k)
    // their inner faces: s runs the other way
    holedWall(wall, { o: [X1, YW - k, 0], n: [0, -1] }, -LOG, -k, DECK, EAVE, nh.map(([a, b, c, d]) => [-b, -a, c, d]))
    holedWall(wall, { o: [X1, -YW + k, 0], n: [0, 1] }, k, LOG, DECK, EAVE, sh.map(([a, b, c, d]) => [-b, -a, c, d]))
    holedWall(wall, { o: [X1 - k, 0, 0], n: [-1, 0] }, -YW + k, YW - k, DECK, EAVE, eh.map(([a, b, c, d]) => [-b, -a, c, d]))
    panel(win, { o: [core, 0, 0], n: [1, 0] }, 0, 10, 9.1, 11.6, 0.05)
    if (D) for (const [f, s0, s1] of [[N, 1.5, 5.3], [S, -5.3, -0.9]] as [Face, number, number][]) { // green rails across the openings
      for (const z of [9.3, 9.6, 9.9]) slab(roof, f, s0, s1, z, z + 0.09, -0.24, -0.15)
      for (const s of [s0 + 0.05, (s0 + s1) / 2, s1 - 0.05]) slab(roof, f, s - 0.05, s + 0.05, 9.05, 9.99, -0.27, -0.12)
    }
  }
  // roofs: the main hip, two cross roofs, and the end roofs, each on a pale fascia
  const eaves = (x0: number, y0: number, x1: number, y1: number, z: number, top: number) => { box(pale, x0, y0, x1, y1, z - 0.28, z, null); hipRoof(roof, x0 - 0.06, y0 - 0.06, x1 + 0.06, y1 + 0.06, z - 0.02, top); quadO(roof, [x0 - 0.06, y0 - 0.06, z - 0.02], [x1 + 0.06, y0 - 0.06, z - 0.02], [x1 + 0.06, y1 + 0.06, z - 0.02], [x0 - 0.06, y1 + 0.06, z - 0.02], [0, 0, -1]) }
  eaves(E0, -EY, E1, EY, EAVE, RIDGE)
  const crossAt = [-112.2, -125]
  for (const c of crossAt) { prism(wall, null, rect(c - 3.25, -YW - 0.02, c + 3.25, YW + 0.02), DECK, EAVE2); eaves(c - 4.25, -EY + 0.1, c + 4.25, EY - 0.1, EAVE2, RIDGE2) }
  prism(wall, null, rect(X0 - 0.02, -2.75, X1 + 0.02, 2.75), EAVE - 0.4, EAVE2); eaves(E0 + 0.1, -3.7, E1 - 0.1, 3.7, EAVE2, RIDGE2 - 0.1)

  /** A window in a green frame (detail) with bars at the given pane counts. */
  const light = (f: Face, s: number, w: number, z0: number, z1: number, cols: number, rows: number, d = 0.04) => {
    if (!D) { panel(win, f, s, w, z0, z1, d + 0.02); return }
    slab(pale, f, s - w / 2 - 0.14, s + w / 2 + 0.14, z0 - 0.14, z1 + 0.14, d - 0.05, d + 0.03)
    panel(roof, f, s, w, z0, z1, d + 0.045)
    const cw = w / cols, rh = (z1 - z0) / rows
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) panel(win, f, s - w / 2 + (i + 0.5) * cw, cw - 0.1, z0 + j * rh + 0.05, z0 + (j + 1) * rh - 0.05, d + 0.06)
  }
  /** A skirt canopy over a window, on two brackets. */
  const canopy = (f: Face, s: number, w: number) => {
    const a = s - w / 2, b = s + w / 2, P = (q: number, z: number, d: number) => onFace(f, q, z, d), out: V3 = [f.n[0], f.n[1], 0]
    slab(pale, f, a, b, 12.0, 12.22, 0, 1.1)
    quadO(roof, P(a, 12.24, 1.16), P(b, 12.24, 1.16), P(b, 12.7, 0), P(a, 12.7, 0), [out[0], out[1], 2])
    const t: XY = [-f.n[1], f.n[0]]
    for (const [q, e] of [[a, -1], [b, 1]]) triO(pale, P(q, 12.22, 0), P(q, 12.22, 1.1), P(q, 12.7, 0), [t[0] * e, t[1] * e, 0])
    for (const q of [a + 0.35, b - 0.35]) { // solid triangular brackets
      const k = 0.13
      for (const e of [-1, 1]) triO(wall, P(q + e * k, 12.0, 0), P(q + e * k, 12.0, 0.95), P(q + e * k, 10.8, 0), [t[0] * e, t[1] * e, 0])
      quadO(wall, P(q - k, 10.8, 0), P(q + k, 10.8, 0), P(q + k, 12.0, 0.95), P(q - k, 12.0, 0.95), [out[0], out[1], -1])
    }
  }
  const s1 = X1 - crossAt[0], s2 = X1 - crossAt[1] // the cross roofs' centres from the sea-end corner
  for (const [f, g] of [[N, 1], [S, -1]] as [Face, number][]) {
    light(f, g * s1, 3.75, 9.15, 11.5, 7, 3); canopy(f, g * s1, 4.8)
    for (const c of [s1, s2]) { light(f, g * c, 1.35, 12.75, 13.85, 2, 2); for (const e of [-1, 1]) light(f, g * c + e * 1.3, 0.75, 12.75, 13.85, 1, 2) }
    canopy(f, g * s2, 4.6)
  }
  light(N, 16.2, 3.6, 10.95, 11.65, 6, 1) // the ribbon window, seen on the north side only
  const Ed: Face = { o: [X1 + 0.02, 0, 0], n: [1, 0] }
  light(Ed, 0, 1.35, 12.85, 13.85, 2, 2); for (const e of [-1, 1]) light(Ed, e * 1.3, 0.75, 12.85, 13.85, 1, 2)
  canopy(E, 0, 4.2)

  // ---------------------------------------------------------------- lamps, and the tide station at the head
  // The post runs on through the lantern to its cap: the map hides the lit part by day.
  const post = (x: number, y: number, z = DECK) => {
    if (D) { box(conc, x - 0.3, y - 0.3, x + 0.3, y + 0.3, z, z + 0.3); lathe(roof, x, y, [[0.1, z + 0.3], [0.08, z + 3.8]], 6); lathe(roof, x, y, [[0.3, z + 3.75], [0.22, z + 3.9], [0, z + 4.25]], 8); lathe(roof, x, y, [[0.08, z + 3.0], [0.17, z + 3.15]], 8) }
    else lathe(roof, x, y, [[0.14, z], [0.14, z + 3.1]], 4)
    lathe(lamp, x, y, D ? [[0.17, z + 3.15], [0.3, z + 3.75]] : [[0.18, z + 3.1], [0.36, z + 3.7], [0, z + 4.2]], D ? 8 : 5)
  }
  for (let k = 0; k < 12; k++) post(FIRST + k * 2 * STEP, 0)
  post(-98.2, 0.2); post(-101.2, RY0 + 0.9); post(-120.4, RY0 + 0.75, 6.55 + (12.6 / 29) * 1.95)
  box(roof, 120.9, 2, 122.9, 3.1, DECK, DECK + 2.1)
  lathe(roof, 119.0, 3.4, [[0.1, DECK], [0.1, 15.6]], D ? 6 : 4)
  if (D) { box(roof, 118.9, 2.3, 119.1, 4.5, 14.5, 14.62); box(roof, 118.75, 3.1, 119.4, 3.7, 11.4, 12.3) }

  return writeLod('ilm-johnnie-mercers-pier', 'Johnnie Mercers Fishing Pier', [
    { part: conc, material: finish('mercer-concrete', 0xb9b3a6) },
    { part: pale, material: finish('mercer-pale', 0xe2dccb) },
    { part: wall, material: finish('mercer-shingle', 0xe3d6a6) },
    { part: roof, material: finish('mercer-green', 0x52665f) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: finish('lamp', 0xe9e4d2) },
  ], { bearing: 31.3, replaces: ['way/590193765', 'way/935863026', 'way/1319248094'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
