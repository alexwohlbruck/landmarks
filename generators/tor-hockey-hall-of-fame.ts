/**
 * Hockey Hall of Fame: the former Bank of Montreal, Yonge and Front,
 * Toronto (1885, Darling & Curry) — original procedural geometry, CC0-1.0.
 * bun generators/tor-hockey-hall-of-fame.ts
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin
 * at the anchor on the ground. Bearing 343.3 (the Toronto street grid;
 * Yonge and Front run true in it). Anchor = area centroid of OSM
 * way/62255416 ("Hockey Hall of Fame"): -79.3772945, 43.6469777. Front
 * Street is the -y (south) face, Yonge Street the +x (east) face.
 *
 * Correction to the brief: there is no dome on the outside. The corner at
 * Yonge and Front is a chamfered entrance bay with a raised attic over it;
 * the famous stained-glass dome is inside the banking hall, under a glass
 * roof (OSM way/949547290) hidden behind the parapet. Only the old bank is
 * modelled, not the Brookfield Place podium behind it; OSM's outline also
 * takes in a plain three-storey annex west of the bank, drawn here as a
 * plain block so the outline can be replaced.
 *
 * Identity (from the photos):
 *  1. A small, richly carved sandstone bank: tall round-arched windows
 *     between pilasters over a rusticated base, a deep entablature, and a
 *     pediment over each street face.                          (dxr, jkliu)
 *  2. The chamfered corner: an aedicule portal with a red door, an arched
 *     window, and a raised attic above the cornice with a small pediment,
 *     balustrade and finials.                                        (jkliu)
 *  3. Balustraded parapets with urns and finials round the roof.  (dxr, jkliu)
 *
 * Plan: OSM way/62255416, split at x -3.8 (the bank's west wall, where
 * the outline steps out to the annex) and turned into this frame.
 * Heights (no lidar in Canada):
 *  - estimated from jkliu, scaled on the 2.1 m wide door, with dxr's
 *    ratios agreeing: the cornice 13.8 m, the pediments 17.3, the corner
 *    attic's balustrade 19 and finials 20.5; the arched windows 5.2-10.2,
 *    the base windows 1.9-3.3, the frieze 11.6-13.8.
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    lidar-derived tiers of 15.6 m (8.6 m wide) and 19.4 m (5 m wide) over
 *    the banking hall's glass roof; drawn as a low octagonal glass
 *    pyramid to 16.6 m (OSM: a 3 m pyramidal glass roof), kept low because
 *    no street photo shows it over the parapet.
 *  - the annex: OSM 3 levels; 12 m (estimated from dxr).
 *  - ground: Mapterhorn z15 0.2-0.7 m; elevation 0.
 *
 * Colours: the warm grey-brown weathered sandstone (dxr, jkliu) pulled
 * toward the palette's lightness; the carved trim, pilasters and
 * balustrades a lighter tone of it; the glass roof `glass`; the red door
 * `entrance` in its own red.
 *
 * Night: the stone is floodlit; the arched windows glow.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  dxr    "Hockey Hall of Fame building, Toronto, South view 20170417 1.jpg",
 *         DXR, CC BY-SA 4.0 — the Front Street face head-on.
 *         https://commons.wikimedia.org/wiki/File:Hockey_Hall_of_Fame_building,_Toronto,_South_view_20170417_1.jpg
 *  jkliu  "Hockey Hall of Fame 2025-05-24.jpg", JK Liu, CC BY-SA 4.0 — the
 *         corner from Yonge and Front (south-east).
 *         https://commons.wikimedia.org/wiki/File:Hockey_Hall_of_Fame_2025-05-24.jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the heights rest on a door-scaled street photo; the carving
 * (reliefs, keystones, the coat of arms) is left out; the annex and the
 * north wall against Brookfield Place are drawn plain.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, onWall, pyramid, rectShape } from './atl-tech-tower'
import { box, ccw, circle, cornice, prism, save, type XY } from './atl-flatiron-building'

const stone = new Part(), trim = new Part(), roof = new Part(), win = new Part(), door = new Part(), glass = new Part()

const COR = 13.8, PED = 17.3, ATT = 19.0
const SW: XY = [-3.8, -9.95], SE: XY = [10.8, -10.29], ES: XY = [14.49, -5.68], NE: XY = [14.73, 9.66], NW: XY = [-3.8, 9.85]
const BANK: XY[] = ccw([SW, SE, ES, NE, NW])
const ANNEX: XY[] = ccw([[-14.15, 9.9], [-14.99, 2.12], [-12.69, -6.77], [-11.15, -11.84], [-6.55, -11.84], SW, NW])

// ── The bank's body, base and entablature ──
prism(stone, BANK, 0, COR, roof, 0)
cornice(trim, BANK, 1.3, 0.35, 0.2, null) // top of the rusticated base
cornice(trim, BANK, 4.4, 0.5, 0.15, null) // the sill course
cornice(stone, BANK, 11.6, 0.6, 0.25, null) // the frieze's foot
cornice(trim, BANK, COR - 1.0, 1.0, 0.7, null) // the cornice
// The balustraded parapet round the roof, with urns at the corners.
{
  const inner = BANK.map(([x, y]) => [x, y] as XY)
  prism(trim, inner, COR, COR + 1.1, trim, 0.15)
  for (const [x, y] of [SW, SE, ES, NE] as XY[]) box(trim, x - 0.45, x + 0.45, y - 0.45, y + 0.45, COR + 1.1, COR + 2.3, trim, 0.25)
}
// The hall's glass roof behind the parapet.
{
  const C: XY = [3.9, 0.15]
  const oct = ccw(circle(C, 4.4, 8, Math.PI / 8))
  prism(glass, oct, COR - 0.5, 14.5, null, 0)
  pyramid(glass, C, 4.4 * Math.cos(Math.PI / 8), 14.5, 16.6, 8, Math.PI / 8)
}

/** A pediment over a face a→b (outside to the right), centred at s, width w. */
function pediment(a: XY, b: XY, s: number, w: number, z0: number, z1: number, d = 1.2) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const P = (ss: number, dd: number, z: number): V3 => [a[0] + t[0] * ss + n[0] * dd, a[1] + t[1] * ss + n[1] * dd, z]
  const l = s - w / 2, r = s + w / 2, o = 0.35
  // tympanum and the raking cornices as a shallow roof back to the parapet
  stone.tri(P(l, o, z0), P(r, o, z0), P(s, o, z1))
  roof.quad(P(l - 0.3, o + 0.3, z0), P(s, o + 0.3, z1 + 0.2), P(s, -d, z1 + 0.2), P(l - 0.3, -d, z0))
  roof.quad(P(s, o + 0.3, z1 + 0.2), P(r + 0.3, o + 0.3, z0), P(r + 0.3, -d, z0), P(s, -d, z1 + 0.2))
  trim.quad(P(l - 0.3, o + 0.3, z0 - 0.35), P(r + 0.3, o + 0.3, z0 - 0.35), P(r + 0.3, o + 0.3, z0), P(l - 0.3, o + 0.3, z0))
  trim.tri(P(l - 0.3, o + 0.31, z0), P(r + 0.3, o + 0.31, z0), P(s, o + 0.31, z1 + 0.2))
  stone.tri(P(l + 0.5, o + 0.33, z0 + 0.2), P(r - 0.5, o + 0.33, z0 + 0.2), P(s, o + 0.33, z1 - 0.45))
}
/** Four arched bays between pilasters on a face a→b, `margin` clear at each end. */
function bays(a: XY, b: XY, n: number, margin: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), step = (L - 2 * margin) / n
  const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], nn: XY = [t[1], -t[0]]
  for (let k = 0; k <= n; k++) {
    const s = margin + step * k, c: XY = [a[0] + t[0] * s + nn[0] * 0.2, a[1] + t[1] * s + nn[1] * 0.2]
    box(trim, c[0] - 0.4, c[0] + 0.4, c[1] - 0.4, c[1] + 0.4, 1.3, 11.6, null, 0.1)
  }
  for (let k = 0; k < n; k++) {
    const s = margin + step * (k + 0.5)
    onWall(win, a, b, archShape(s, 2.1, 5.2, 10.2 - 1.05, 8), 0.08)
    onWall(win, a, b, rectShape(s - 1.0, s + 1.0, 1.9, 3.3), 0.08)
  }
}
// Front Street and Yonge Street faces, each with its pediment.
bays(SW, SE, 4, 0.9)
bays(ES, NE, 4, 0.9)
pediment(SW, SE, 8.0, 11.5, COR, PED)
pediment(ES, NE, 7.9, 11.5, COR, PED)
// The north and west walls against the podium: plain, a few windows.
// ── The corner bay: portal, arched window, raised attic ──
{
  const L = Math.hypot(ES[0] - SE[0], ES[1] - SE[1]), m = L / 2
  for (const s of [0.5, L - 0.5]) {
    const t: XY = [(ES[0] - SE[0]) / L, (ES[1] - SE[1]) / L], nn: XY = [t[1], -t[0]], c: XY = [SE[0] + t[0] * s + nn[0] * 0.3, SE[1] + t[1] * s + nn[1] * 0.3]
    box(trim, c[0] - 0.5, c[0] + 0.5, c[1] - 0.5, c[1] + 0.5, 0, 11.6, null, 0.1)
  }
  onWall(trim, SE, ES, rectShape(m - 1.9, m + 1.9, 0, 5.6), 0.25) // the aedicule
  onWall(door, SE, ES, archShape(m, 2.1, 0.3, 4.1 - 1.05, 8), 0.3)
  onWall(trim, SE, ES, [[m - 2.0, 5.6], [m + 2.0, 5.6], [m, 6.9]], 0.3)
  onWall(win, SE, ES, archShape(m, 2.1, 7.2, 10.2 - 1.05, 8), 0.08)
  // the raised attic, set on the corner over the cornice
  const t: XY = [(ES[0] - SE[0]) / L, (ES[1] - SE[1]) / L], nn: XY = [t[1], -t[0]]
  const A: XY = [SE[0] + nn[0] * 0.1, SE[1] + nn[1] * 0.1], B: XY = [ES[0] + nn[0] * 0.1, ES[1] + nn[1] * 0.1]
  const back: XY = [-nn[0] * 4.5, -nn[1] * 4.5]
  const ring: XY[] = ccw([A, B, [B[0] + back[0], B[1] + back[1]], [A[0] + back[0], A[1] + back[1]]])
  prism(stone, ring, COR, ATT - 1.4, roof, 0)
  cornice(trim, ring, ATT - 2.2, 0.8, 0.4, roof)
  onWall(win, A, B, archShape(m, 1.4, COR + 0.8, ATT - 3.2 - 0.7, 6), 0.06)
  pediment(A, B, m, L - 0.6, ATT - 1.4, ATT + 0.4, 4.0)
  for (const p of [A, B, [B[0] + back[0], B[1] + back[1]], [A[0] + back[0], A[1] + back[1]]] as XY[]) {
    box(trim, p[0] - 0.4, p[0] + 0.4, p[1] - 0.4, p[1] + 0.4, ATT - 1.4, ATT, trim, 0.2)
    pyramid(trim, p, 0.4, ATT, 20.5, 6)
  }
}

// ── The annex: a plain three-storey block in the same stone ──
prism(stone, ANNEX, 0, 12, roof, 0.3)
cornice(trim, ANNEX, 11.2, 0.8, 0.45, null)
{
  const a: XY = [-11.15, -11.84], b: XY = [-6.55, -11.84]
  for (const [z0, z1] of [[1.2, 3.6], [4.6, 7.4], [8.2, 10.6]] as [number, number][]) onWall(win, a, b, rectShape(1.0, 3.6, z0, z1), 0.06)
  const c: XY = [-12.69, -6.77], d: XY = [-11.15, -11.84]
  void c; void d
}

const lit = (p: V3, n: V3) => (n[2] > 0.75 ? 0.05 : (n[1] < -0.5 || n[0] > 0.5) && p[0] > -4 ? 0.8 : 0.3)
await save('tor-hockey-hall-of-fame', 'Hockey Hall of Fame', [
  { part: stone, material: { ...finish('hhof-sandstone', 0xcdc0a6), floodlight: lit } },
  { part: trim, material: { ...finish('hhof-carved', 0xe2d8c3), floodlight: lit } },
  { part: roof, material: PALETTE.roof },
  { part: win, material: PALETTE.window },
  { part: door, material: { ...PALETTE.entrance, color: 0xa65a50 } },
  { part: glass, material: PALETTE.glass },
], { anchor: [43.6469777, -79.3772945], bearing: 343.3 })
