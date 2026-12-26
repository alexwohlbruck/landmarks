/**
 * St. James Episcopal Church, 25 South Third Street at Market Street,
 * Wilmington, NC (1839-40, Thomas U. Walter of Philadelphia; John S. Norris,
 * supervising; chancel and south transept 1885, Henry C. Dudley): low and
 * detail models, procedural, CC0-1.0.
 *   bun generators/ilm-st-james-church.ts
 *
 * Map frame: x along the nave (roughly east), y roughly north, z up, metres,
 * turned to bearing 355.4. Origin -77.9456084, 34.2353274, the centroid of
 * OSM way/405031724. The code uses z in metres above the lidar's local zero
 * (NAVD88 8.41 m) and drops the whole model by BASE when it is written, so
 * y = 0 is the lowest ground at the footprint. Elevation 0.
 *
 * IDENTITY: OSM way/405031724 "St James Episcopal Church", Wikidata Q7588491.
 * National Register nomination of the Wilmington Historic District (1974,
 * https://files.nc.gov/historic-preservation/nr/NH0003.pdf): square tower
 * with an octagonal pinnacle at each corner, battlements, string courses,
 * window labels, stuccoed walls.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (2020), 0.5 m grid: every wall
 * line, roof, ridge, eaves and parapet, and the tower's parapet (27.7). The
 * OSM outline is drawn small: its nave is 12.3 m wide where lidar and NAIP
 * both show 16.4 m, and it leaves out the tower. The lidar is followed; the
 * anchor and bearing are OSM's.
 * SCALED from p2 (camera solved from lidar points, residuals of a few
 * pixels): all of the west front: tower stages, strings, clock, belfry
 * openings, portal, front windows, corner buttresses, pinnacles (tip 31.4,
 * rod 32.4; the lidar's highest returns there are 31.8).
 * SCALED from p5: the transept's south front, two tall windows either side of
 * a gabled porch (partly behind the cedar; the lidar has the porch's ridge at
 * 8.1 on the centre line). From p7: merlon count, tower side lancets, the slim
 * buttresses beside the tower.
 * ESTIMATED: bay spacing on the north side (p1, through trees). No photo
 * shows the chancel, the rooms round it or the north arm, so those walls are
 * plain. The steps before the door are simplified.
 * LEFT OUT: the churchyard's retaining walls, railings and lamps, lettering
 * and numerals on the clock, cusps and leaded panes, the crockets' leaves,
 * the arcade that runs on east to the separate Parish House.
 *
 * Photos (evidence, Wikimedia Commons):
 *  p1 "St. James Episcopal Church - Wilmington, North Carolina 01.jpg", p2
 *     "... 02.jpg", Farragutful, CC BY-SA 4.0 (18 January 2020)
 *  p3 "St. James Episcopal Church, Wilmington NC.jpg", Etbecks, CC BY-SA 4.0
 *  p4 "Church in Wilmington - panoramio.jpg", Idawriter, CC BY-SA 3.0
 *  p5, p6, p7 "St. James Episcopal Church Wilmington 01.jpg", "... 02.jpg",
 *     "... 03.jpg", Edward Orde, CC BY-SA 4.0 (11 November 2016)
 * Aerial: USGS NAIP (public domain): pale metal roofs, tan copings.
 * Night: windows glow; no night photo was found, so the walls stay unlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, onFace, flatShape, extrudeShape, lathe, rect, ccw } from './sea-tacoma-union-station'
import { box, quadO, triO } from './nash-tennessee-state-capitol'
import { writeLod, slab } from './ilm-federal-courthouse'

// ============================================ shared with ilm-first-baptist-church

/** Lower a finished part by `d`, so that a model drawn in survey heights stands on y = 0. */
export function lower(parts: Part[], d: number) {
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= d
}
/** The two arcs of a pointed head, from the right springing over the apex to the left one. */
export function pointedHead(s: number, w: number, zs: number, za: number, seg: number): XY[] {
  const a = w / 2, h = za - zs, R = (a * a + h * h) / (2 * a), end = Math.asin(Math.min(1, h / R)), out: XY[] = []
  // each arc is struck from the springing line, on the far side of the centre
  for (let k = 0; k <= seg; k++) { const t = (end * k) / seg; out.push([s + a - R + R * Math.cos(t), zs + R * Math.sin(t)]) }
  for (let k = seg - 1; k >= 0; k--) { const t = (end * k) / seg; out.push([s - a + R - R * Math.cos(t), zs + R * Math.sin(t)]) }
  return out
}
/** A pointed opening's outline. */
export const lancet = (s: number, w: number, z0: number, zs: number, za: number, seg = 5): XY[] =>
  [[s - w / 2, z0], [s + w / 2, z0], ...pointedHead(s, w, zs, za, seg)]
/** The strip between two pointed heads (a hood mould or an arch order), with legs down to z0. */
export function archStrip(p: Part, f: Face, s: number, w0: number, w1: number, z0: number, zs: number, za0: number, za1: number, d0: number, d1: number, seg = 5) {
  const inn: XY[] = [[s + w0 / 2, z0], ...pointedHead(s, w0, zs, za0, seg), [s - w0 / 2, z0]]
  const out: XY[] = [[s + w1 / 2, z0], ...pointedHead(s, w1, zs, za1, seg), [s - w1 / 2, z0]]
  for (let i = 0; i + 1 < inn.length; i++) {
    const a = inn[i], b = inn[i + 1], c = out[i + 1], d = out[i]
    p.quad(onFace(f, d[0], d[1], d1), onFace(f, c[0], c[1], d1), onFace(f, b[0], b[1], d1), onFace(f, a[0], a[1], d1))
    p.quad(onFace(f, d[0], d[1], d0), onFace(f, c[0], c[1], d0), onFace(f, c[0], c[1], d1), onFace(f, d[0], d[1], d1))
    p.quad(onFace(f, b[0], b[1], d0), onFace(f, a[0], a[1], d0), onFace(f, a[0], a[1], d1), onFace(f, b[0], b[1], d1))
  }
  for (const [a, b] of [[out[0], inn[0]], [inn[inn.length - 1], out[out.length - 1]]])
    p.quad(onFace(f, b[0], b[1], d0), onFace(f, a[0], a[1], d0), onFace(f, a[0], a[1], d1), onFace(f, b[0], b[1], d1))
}
/** A plate standing on a face: front, sides and back, for a merlon or a coped gable. */
export function plate(p: Part, f: Face, poly: XY[], d0: number, d1: number) {
  extrudeShape(p, f, poly, d0, d1)
  const r = ccw(poly), back: Face = { o: f.o, n: [-f.n[0], -f.n[1]] }
  flatShape(p, back, r.map(([s, z]): XY => [-s, z]), -d0)
}
/** A regular octagon with flats facing the axes; `r` is the half width across the flats. */
export const octagon = (cx: number, cy: number, r: number): XY[] => {
  const k = r * Math.tan(Math.PI / 8)
  return [[cx + r, cy - k], [cx + r, cy + k], [cx + k, cy + r], [cx - k, cy + r], [cx - r, cy + k], [cx - r, cy - k], [cx - k, cy - r], [cx + k, cy - r]]
}
/** A stack of octagons, from (half width, height) pairs, closed on top. */
export function octStack(p: Part, cx: number, cy: number, prof: [number, number][], close = true) {
  p.loft(prof.map(([r, z]) => octagon(cx, cy, r).map(([x, y]): V3 => [x, y, z])))
  const [r, z] = prof[prof.length - 1]
  if (close && r > 0.01) capRing(p, octagon(cx, cy, r), z)
}
/** A buttress stage against a face: a pier s0..s1 wide standing d out, its top a weathering back to d2 over `rise`. */
export function buttress(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d: number, d2: number, rise: number, cap: Part = p) {
  const q = (s: number, z: number, o: number) => onFace(f, s, z, o)
  p.quad(q(s0, z0, d), q(s1, z0, d), q(s1, z1, d), q(s0, z1, d))
  cap.quad(q(s0, z1, d), q(s1, z1, d), q(s1, z1 + rise, d2), q(s0, z1 + rise, d2))
  for (const [s, e] of [[s0, -1], [s1, 1]]) {
    const t: V3 = [-f.n[1] * e, f.n[0] * e, 0]
    quadO(p, q(s, z0, -0.02), q(s, z0, d), q(s, z1, d), q(s, z1, -0.02), t)
    quadO(p, q(s, z1, -0.02), q(s, z1, d), q(s, z1 + rise, d2), q(s, z1 + rise, -0.02), t)
  }
}

// ================================================================ the model

const BASE = 1.8
const CY = 2.1 // the nave's and the tower's axis
const X0 = -20.2, X1 = 4.1, N = 10.1, S = -5.95 // nave walls
const TX = -19.4, H = 2.45 // tower centre and half width of its body
const PAR = 14.65, NOTCH = 14.1, STR = 12.9 // nave parapet, its crenels, string course

function build(D: boolean) {
  const wall = new Part(), trim = new Part(), roof = new Part(), win = new Part(), door = new Part(), dark = new Part()
  const seg = D ? 7 : 3
  const F = (x: number, y: number, n: XY): Face => ({ o: [x, y, 0], n })

  /** A two-light window: white frame with Y tracery and a transom, four panes, and its label. */
  const window2 = (f: Face, s: number, w: number, z0: number, zs: number, za: number, transom: number | null, label = true) => {
    flatShape(trim, f, lancet(s, w, z0, zs, za, seg), 0.04)
    const fr = 0.13, m = 0.1, lw = w / 2 - fr - m // one light
    const h = za - zs
    for (const e of [-1, 1]) {
      const c = s + e * (m + lw / 2)
      if (transom === null) flatShape(win, f, lancet(c, lw, z0 + 0.15, zs - 0.1, zs + h * 0.52, seg - 1), 0.09)
      else {
        if (D) flatShape(win, f, lancet(c, lw, z0 + 0.15, transom - 0.5, transom - 0.12, 3), 0.09)
        else slab2(win, f, c - lw / 2, c + lw / 2, z0 + 0.15, transom - 0.1, 0.09)
        flatShape(win, f, lancet(c, lw, transom + 0.1, zs - 0.1, zs + h * 0.52, seg - 1), 0.09)
      }
    }
    if (D) flatShape(win, f, [[s, zs + h * 0.36], [s + w * 0.13, zs + h * 0.6], [s, zs + h * 0.82], [s - w * 0.13, zs + h * 0.6]], 0.09)
    if (label) archStrip(wall, f, s, w + 0.5, w + 0.85, zs - 0.15, zs, za + 0.32, za + 0.55, 0, 0.16, D ? seg : 2)
    if (D) slab(wall, f, s - w / 2 - 0.15, s + w / 2 + 0.15, z0 - 0.22, z0, 0, 0.16)
  }
  const slab2 = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d: number) => flatShape(p, f, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], d)
  /** A battlemented parapet along a face, s0..s1: solid to zn, merlons to zt (both may slope with s). */
  const battlement = (f: Face, s0: number, s1: number, n: number, zb: number, zn: (s: number) => number, zt: (s: number) => number, t = 0.4) => {
    plate(wall, f, [[s0, zb], [s1, zb], [s1, zn(s1)], [s0, zn(s0)]], -t, 0)
    const p = (s1 - s0) / (n + 0.5)
    for (let i = 0; i < n; i++) {
      const a = s0 + p * (i + 0.5), b = a + p / 2
      plate(wall, f, [[a, zn(a)], [b, zn(b)], [b, zt(b)], [a, zt(a)]], -t, 0)
    }
  }

  // ---------------------------------------------------------------- the nave
  const nave = rect(X0, S, X1, N)
  prism(wall, null, nave, BASE, 13.4)
  const west = F(X0, CY, [-1, 0]), south = F(0, S, [0, -1]), north = F(0, N, [0, 1])
  const RIDGE = 17
  for (const e of [-1, 1]) {
    const y = e > 0 ? N - 0.4 : S + 0.4
    quadO(roof, [X0 + 0.4, y, 13.5], [X1, y, 13.5], [X1, CY, RIDGE], [X0 + 0.4, CY, RIDGE], [0, e, 2])
  }
  // Side bays: buttresses in two stages between two-light windows
  const BAYS = [-17.85, -13.1, -8.4, -3.7, 1.05], PIERS = [-15.5, -10.75, -6.05, -1.35]
  const side = (f: Face, sign: number, bays: number[], piers: number[], xEnd: number) => {
    for (const x of bays) window2(f, sign * x, 1.9, 4.3, 9.9, 11.15, 7.5)
    for (const x of piers) {
      if (sign > 0 && x > -7) continue // the transept stands here
      buttress(wall, f, sign * x - 0.42, sign * x + 0.42, BASE, 7.7, 1.0, 0.55, 0.6)
      buttress(wall, f, sign * x - 0.42, sign * x + 0.42, 8.2, 12.2, 0.55, 0.1, 0.55)
      slab(wall, f, sign * x - 0.42, sign * x + 0.42, STR, PAR, 0, 0.12)
    }
    // string course and battlements, bay by bay
    const xs = [X0 + 0.7, ...piers, xEnd]
    slab(wall, f, Math.min(sign * X0, sign * xEnd), Math.max(sign * X0, sign * xEnd), STR - 0.12, STR + 0.12, 0, D ? 0.16 : 0.14)
    for (let i = 0; i + 1 < xs.length; i++) {
      const a = sign * xs[i], b = sign * xs[i + 1]
      battlement(f, Math.min(a, b), Math.max(a, b), D ? 4 : 3, 13.4, () => NOTCH, () => PAR)
    }
    for (const x of piers) plate(wall, f, [[sign * x - 0.42, 13.4], [sign * x + 0.42, 13.4], [sign * x + 0.42, PAR + 0.05], [sign * x - 0.42, PAR + 0.05]], -0.4, 0.12)
  }
  // on the south it runs into the transept's roof and shows again east of it
  side(south, 1, BAYS.slice(0, 3), PIERS.slice(0, 3), -2.2)
  battlement(south, 0.6, X1, 3, 13.4, () => NOTCH, () => PAR)
  slab(wall, south, 0.6, X1, STR - 0.12, STR + 0.12, 0, 0.14)
  side(north, -1, BAYS, PIERS, X1)
  // West front: a window each side of the tower under a stepped raking parapet
  for (const e of [-1, 1]) {
    window2(west, e * 5.55, 2.0, 4.3, 9.85, 11.15, 7.5)
    const lo = e < 0 ? -7.35 : H - 0.05, hi = e < 0 ? -H + 0.05 : 7.35
    const zn = (s: number) => NOTCH - 0.05 + ((7.35 - Math.abs(s)) / 4.9) * 2.2
    battlement(west, lo, hi, 4, 13.4, zn, (s) => zn(s) + 0.62)
    slab(wall, west, e < 0 ? -8 : H, e < 0 ? -H : 8, STR - 0.12, STR + 0.12, 0, 0.16)
    // a slim buttress where the front meets the tower
    buttress(wall, west, e * 3.4 - 0.32, e * 3.4 + 0.32, BASE, 7.9, 0.65, 0.3, 0.5)
    buttress(wall, west, e * 3.4 - 0.32, e * 3.4 + 0.32, 8.4, 14.2, 0.3, 0.05, 0.35)
    // paired corner buttresses, front and side, under a square pier
    const c = e * 7.45, cy = CY - e * 7.45 // the face's s runs south
    buttress(wall, west, c - 0.6, c + 0.6, BASE, 7.7, 1.05, 0.6, 0.55)
    buttress(wall, west, c - 0.6, c + 0.6, 8.2, 12.3, 0.6, 0.12, 0.6)
    const sf = e < 0 ? north : south, sg = e < 0 ? -1 : 1
    buttress(wall, sf, sg * (X0 + 0.6) - 0.6, sg * (X0 + 0.6) + 0.6, BASE, 7.7, 1.05, 0.6, 0.55)
    buttress(wall, sf, sg * (X0 + 0.6) - 0.6, sg * (X0 + 0.6) + 0.6, 8.2, 12.3, 0.6, 0.12, 0.6)
    box(wall, X0 - 0.12, cy - 0.72, X0 + 1.1, cy + 0.72, 12.8, PAR + 0.1)
  }
  // The coped gable between nave and chancel
  const gy = (y: number) => 14.7 + (1 - Math.abs(y - CY) / 8.05) * 2.9
  const eastGable = F(X1 + 0.25, 0, [1, 0])
  plate(wall, eastGable, [[S, 13], [N, 13], [N, gy(N)], [CY, gy(CY)], [S, gy(S)]], -0.6, 0)

  // --------------------------------------------------------------- the tower
  const cor: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  prism(wall, null, rect(TX - H, CY - H, TX + H, CY + H), BASE, 26.6)
  capRing(roof, rect(TX - H, CY - H, TX + H, CY + H), 26.45)
  const STAGES: [number, number, number][] = [[BASE, 8.35, 0.84], [8.35, 13.1, 0.78], [13.1, 17.65, 0.73], [17.65, 23.1, 0.7], [23.1, 25.2, 0.67], [25.2, 26.75, 0.62]]
  for (const [ex, ey] of cor) {
    const x = TX + ex * H, y = CY + ey * H
    const prof: [number, number][] = D ? [] : [[STAGES[0][2], BASE]]
    STAGES.forEach(([a, b, r], i) => {
      const next = STAGES[i + 1]?.[2] ?? 0.5
      if (D) prof.push([r, i ? a + 0.12 : a], [r, b - 0.22], [r + 0.13, b - 0.16], [r + 0.13, b - 0.05], [next, b + 0.12])
      else prof.push([r, a + 0.1], [r, b - 0.2], [r + 0.13, b - 0.05])
    })
    octStack(wall, x, y, prof)
    // the pinnacle: a white octagonal shaft under three tiers of crockets
    const P: [number, number][] = [[0.52, 26.8], [0.52, 28.9], [0.6, 29.0], [0.47, 29.2]]
    if (D) P.push([0.42, 29.3], [0.56, 29.62], [0.5, 29.78], [0.33, 29.86], [0.43, 30.14], [0.38, 30.28], [0.23, 30.36], [0.31, 30.6], [0.26, 30.72], [0.13, 30.82], [0.12, 31.02], [0.21, 31.2], [0.16, 31.4])
    else P.splice(0, 4, [0.52, 26.7], [0.52, 29.1], [0.57, 29.6], [0.34, 29.85], [0.42, 30.15], [0.14, 30.75], [0.18, 31.4])
    octStack(trim, x, y, P)
    if (D) lathe(dark, x, y, [[0.035, 31.38], [0.02, 32.4]], 5)
  }
  const faces: Face[] = cor.map(([ex, ey], i) => {
    const n: XY = i === 0 ? [0, -1] : i === 1 ? [1, 0] : i === 2 ? [0, 1] : [-1, 0]
    return F(TX + n[0] * H, CY + n[1] * H, n)
  })
  faces.forEach((f) => {
    window2(f, 0, 1.9, 17.8, 22.45, 23.8, 20.25)
    for (const z of [13.1, 17.65, 25.2, 26.26]) slab(wall, f, -H + 0.5, H - 0.5, z - 0.12, z + 0.1, 0, 0.14)
    battlement(f, -1.95, 1.95, 3, 26.3, () => 27.1, () => 27.72, 0.35)
    for (const e of [-1, 1]) plate(wall, f, [[e * 1.95 - 0.22, 27.1], [e * 1.95 + 0.22, 27.1], [e * 1.95 + 0.22, 27.72], [e * 1.95 - 0.22, 27.72]], -0.35, 0)
  })
  // a slim lancet low on each side, in the bay forward of the nave
  for (const f of [faces[0], faces[2]]) {
    const s = f.n[1] < 0 ? -1.2 : 1.2
    flatShape(trim, f, lancet(s, 0.8, 9.3, 11.6, 12.4, seg), 0.04)
    flatShape(win, f, lancet(s, 0.54, 9.45, 11.55, 12.15, seg), 0.09)
  }
  // the clock and the portal on Third Street
  const front = faces[3]
  const circle = (r: number, n: number): XY[] => Array.from({ length: n }, (_, k) => [r * Math.cos((2 * Math.PI * k) / n), 15.35 + r * Math.sin((2 * Math.PI * k) / n)])
  extrudeShape(dark, front, circle(0.94, D ? 28 : 16), 0, 0.08)
  const hand = (deg: number, l: number, w: number) => {
    const a = (deg * Math.PI) / 180, u: XY = [Math.sin(a), Math.cos(a)], v: XY = [u[1], -u[0]]
    flatShape(trim, front, [[-v[0] * w, 15.35 - v[1] * w], [u[0] * l, 15.35 + u[1] * l], [v[0] * w, 15.35 + v[1] * w]], 0.13)
  }
  hand(65, 0.5, 0.08); hand(125, 0.72, 0.06)
  if (D) for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6, c = Math.cos(a), s = Math.sin(a)
    flatShape(trim, front, [[c * 0.7 - s * 0.03, 15.35 + s * 0.7 + c * 0.03], [c * 0.7 + s * 0.03, 15.35 + s * 0.7 - c * 0.03], [c * 0.86 + s * 0.03, 15.35 + s * 0.86 - c * 0.03], [c * 0.86 - s * 0.03, 15.35 + s * 0.86 + c * 0.03]], 0.12)
  }
  const SILL = 3.6
  flatShape(door, front, lancet(0, 1.95, SILL, 6.9, 8.7, seg), 0.1)
  archStrip(trim, front, 0, 1.95, 2.55, SILL, 6.9, 8.7, 9.15, 0, 0.34, seg)
  archStrip(trim, front, 0, 2.55, 3.15, SILL, 6.9, 9.15, 9.55, 0, 0.5, seg)
  archStrip(trim, front, 0, 3.15, 3.6, 6.3, 6.9, 9.55, 10.0, 0, 0.62, seg)
  extrudeShape(trim, front, [[-0.14, 9.9], [0.14, 9.9], [0.14, 10.35], [0.36, 10.5], [0.14, 10.72], [0, 11.2], [-0.14, 10.72], [-0.36, 10.5], [-0.14, 10.35]], 0, 0.4)
  if (D) {
    slab(wall, front, -0.05, 0.05, SILL, 6.8, 0.1, 0.13) // meeting rail
    slab(wall, front, -0.95, 0.95, 6.75, 6.9, 0.1, 0.14)
    for (const e of [-1, 1]) for (const k of [0, 1, 2]) { // crockets climbing the arch
      const h = pointedHead(0, 3.6, 6.9, 10, 7), q = h[e < 0 ? 14 - (k * 2 + 1) : k * 2 + 1]
      extrudeShape(trim, front, [[q[0] - 0.1, q[1] - 0.12], [q[0] + 0.16, q[1] - 0.05], [q[0] + 0.1, q[1] + 0.18], [q[0] - 0.16, q[1] + 0.12]], 0.3, 0.72)
    }
  }
  // the landing and the steps that run down beside it to the south
  const fx = TX - H
  box(wall, fx - 2.3, CY - 1.7, fx, CY + 1.7, BASE, 3.35)
  box(wall, fx - 1.0, CY - 1.65, fx, CY + 1.65, 3.3, SILL)
  const n = D ? 8 : 4
  for (let i = 0; i < n; i++) {
    const y1 = CY - 1.7 - (i * 2.8) / n
    box(wall, fx - 2.3, y1 - 2.8 / n, fx - 0.9, y1, BASE, 3.35 - ((i + 1) * 0.95) / (n + 1))
  }

  // ------------------------------------------------------- the south transept
  const TW = -6.1, TE = 4.5, TS = -12.75, TXC = (TW + TE) / 2, EAVE = 9.2, TR = 16.7
  prism(wall, null, rect(TW, TS, TE, S + 0.1), BASE, EAVE)
  triO(wall, [TW, TS, EAVE], [TE, TS, EAVE], [TXC, TS, TR], [0, -1, 0])
  const slope = (TR - EAVE) / (TXC - TW), o = 0.3
  for (const e of [-1, 1]) {
    const xe = e < 0 ? TW - o : TE + o, ze = EAVE - o * slope
    const a: V3 = [xe, TS - o, ze], b: V3 = [xe, CY, ze], c: V3 = [TXC, CY, TR], d: V3 = [TXC, TS - o, TR]
    const up: V3 = [e * slope, 0, 1]
    const k = 0.22, dn = ([x, y, z]: V3): V3 => [x, y, z - k]
    quadO(roof, a, b, c, d, up)
    quadO(roof, dn(a), dn([xe, S, ze]), dn([TXC, S, TR]), dn(d), [-e * slope, 0, -1])
    quadO(trim, a, d, dn(d), dn(a), [0, -1, 0])
    quadO(trim, a, [xe, S, ze], dn([xe, S, ze]), dn(a), [e, 0, 0])
  }
  const tw = F(TW, 0, [-1, 0]), ts = F(TXC, TS, [0, -1])
  window2(tw, 9.3, 1.5, 5.1, 7.4, 8.3, null, false)
  for (const e of [-1, 1]) window2(ts, e * 2.6, 1.75, 5.4, 8.9, 9.95, 7.5, false)
  // the gabled hood over the door between them
  flatShape(door, ts, lancet(0, 1.5, 4.4, 6.3, 7.25, seg), 0.05)
  archStrip(trim, ts, 0, 1.5, 1.85, 4.4, 6.3, 7.25, 7.5, 0, 0.12, seg)
  {
    const p = (s: number, z: number, d: number) => onFace(ts, s, z, d)
    const ez = 6.6, rz = 8.25, out = 1.4
    for (const e of [-1, 1]) {
      const s = e * 1.15, up: V3 = [e * (rz - ez), 0, 1.15], dn: V3 = [-up[0], 0, -up[2]]
      quadO(roof, p(s, ez, 0), p(s, ez, out), p(0, rz, out), p(0, rz, 0), up)
      quadO(trim, p(s, ez - 0.15, 0), p(s, ez - 0.15, out), p(0, rz - 0.15, out), p(0, rz - 0.15, 0), dn)
      quadO(trim, p(s, ez, out), p(s, ez - 0.15, out), p(0, rz - 0.15, out), p(0, rz, out), [0, -1, 0])
      quadO(trim, p(s, ez, 0), p(s, ez - 0.15, 0), p(s, ez - 0.15, out), p(s, ez, out), [e, 0, 0])
      // its bracket
      plate(trim, { o: onFace(ts, s - e * 0.15, 0, 0) as V3, n: [1, 0] }, [[0, 5.4], [0, 6.6], [-1.2, 6.6]], -0.08, 0.08)
    }
    // the pointed bargeboard in the hood's gable
    archStrip(trim, ts, 0, 1.55, 1.9, 6.25, 6.3, 7.3, 7.6, out - 0.12, out, seg)
  }

  // ------------------------------------------------ the chancel and its rooms
  const CE = 13.5, C0 = -0.3, C1 = 5.8, CR = 16.8, CC = (C0 + C1) / 2, CW = 13.6
  prism(wall, null, rect(X1 - 0.3, C0, CE, C1), BASE, CW)
  for (const e of [-1, 1]) {
    const y = e < 0 ? C0 - 0.15 : C1 + 0.15
    quadO(roof, [X1, y, CW - 0.12], [CE, y, CW - 0.12], [CE, CC, CR], [X1, CC, CR], [0, e, 1])
    // eaves: the roof's lip over the wall
    quadO(roof, [X1, y, CW - 0.12], [CE, y, CW - 0.12], [CE, y - e * 0.15, CW - 0.12], [X1, y - e * 0.15, CW - 0.12], [0, 0, -1])
  }
  const ce = F(CE, 0, [1, 0])
  plate(wall, ce, [[C0 - 0.15, BASE], [C1 + 0.15, BASE], [C1 + 0.15, CW + 0.5], [CC, CR + 0.7], [C0 - 0.15, CW + 0.5]], -0.45, 0.05)
  // north arm (organ chamber), gabled to Market Street
  const AW = 5.0, AE = 9.2, AN = 11.3, AR = 16.8, AX = (AW + AE) / 2, AV = 14.2
  prism(wall, null, rect(AW, 3, AE, AN), BASE, AV)
  for (const e of [-1, 1]) {
    const x = e < 0 ? AW - 0.15 : AE + 0.15
    quadO(roof, [x, 3, AV - 0.15], [x, AN - 0.3, AV - 0.15], [AX, AN - 0.3, AR], [AX, 3, AR], [e, 0, 1])
    quadO(roof, [x, 3, AV - 0.15], [x, AN - 0.3, AV - 0.15], [x - e * 0.15, AN - 0.3, AV - 0.15], [x - e * 0.15, 3, AV - 0.15], [0, 0, -1])
  }
  triO(roof, [AW, 3, AV], [AE, 3, AV], [AX, 3, AR], [0, -1, 0])
  plate(wall, F(0, AN, [0, 1]), [[-AE - 0.15, AV - 0.3], [-AW + 0.15, AV - 0.3], [-AW + 0.15, AV + 0.3], [-AX, AR + 0.45], [-AE - 0.15, AV + 0.3]], -0.4, 0.05)
  // the one-storey rooms wrapped round the chancel's south side: hipped, with a flat top
  const RE = 13.4, RS = -9.4, RZ = 8.65, FE = 9.0, FS = -5.5, FZ = 11.9
  prism(wall, null, rect(TE - 0.1, RS, RE, C0 + 0.1), BASE, RZ)
  const q = 0.25
  quadO(roof, [TE - 0.6, RS - q, RZ - 0.1], [RE + q, RS - q, RZ - 0.1], [FE, FS, FZ], [2.5, FS, FZ], [0, -1, 1]) // its west edge dies into the transept roof
  quadO(roof, [RE + q, RS - q, RZ - 0.1], [RE + q, C0, RZ - 0.1], [FE, C0, FZ], [FE, FS, FZ], [1, 0, 1])
  capRing(roof, rect(2.5, FS, FE, C0), FZ)
  quadO(roof, [TE - 0.1, RS - q, RZ - 0.1], [RE + q, RS - q, RZ - 0.1], [RE + q, RS, RZ - 0.1], [TE - 0.1, RS, RZ - 0.1], [0, 0, -1])
  quadO(roof, [RE + q, RS - q, RZ - 0.1], [RE + q, C0, RZ - 0.1], [RE, C0, RZ - 0.1], [RE, RS - q, RZ - 0.1], [0, 0, -1])
  triO(wall, [RE + q, C0, RZ - 0.1], [FE, C0, FZ], [FE, C0, RZ - 0.1], [0, 1, 0])
  // the chimney behind the transept
  box(wall, 4.45, -5.75, 5.45, -4.75, 10, 17.1)
  box(wall, 4.33, -5.87, 5.57, -4.63, 17.1, 17.4)

  // close the bottom
  for (const r of [nave, rect(TX - H, CY - H, X0, CY + H), rect(TW, TS, TE, S), rect(X1, C0, CE, C1), rect(AW, C1, AE, AN), rect(TE, RS, RE, C0)]) capRing(wall, r, BASE, false)

  const parts = [
    { part: wall, material: finish('st-james-stucco', 0xdccbae) },
    { part: trim, material: finish('st-james-white', 0xf4f1ea) },
    { part: roof, material: finish('st-james-roof', 0xc3c9cc) },
    { part: win, material: PALETTE.window },
    { part: door, material: finish('st-james-door', 0x8d7a63) },
    { part: dark, material: finish('st-james-iron', 0x4a4f57) },
  ]
  lower(parts.map((p) => p.part), BASE)
  return writeLod('ilm-st-james-church', 'St. James Episcopal Church', parts, { bearing: 355.4, height: 30.6, replaces: ['way/405031724'] }, D)
}

if (import.meta.main) { await build(false); await build(true) }
