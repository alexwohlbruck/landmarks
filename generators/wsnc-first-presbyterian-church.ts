/**
 * First Presbyterian Church, 300 North Cherry Street, Winston-Salem: the
 * cross-plan church with the lead spire, and the older Gothic wings joined to
 * it on the west. Procedural, CC0-1.0.
 * bun generators/wsnc-first-presbyterian-church.ts writes
 * models/wsnc-first-presbyterian-church.glb and .detail.glb (same frame).
 *
 * Identity: OSM way/277374875, which has no name. OSM gives the name "First
 * Presbyterian Church" to way/221848512, 130 m south; that is the
 * congregation's modern "Building C" (Commons: "First Presbyterian Church,
 * Building C"), a separate building, not modelled. The church's sign and
 * number 300 are on this one (photo 3 below).
 *
 * Working frame: x east, y north, z up, metres, turned to bearing 352.45 (the
 * OSM walls), zero under the spire; emit() moves it to the OSM centroid.
 * Lidar and OSM walls agree within about 0.5 m. L(h) turns NAVD88 metres into
 * model heights. Ground: 283.8 on the west (Spruce Street side), 285.6 at the
 * front door on Cherry Street. y = 0 is the west side. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017): all
 * roof sections (arms ±13.2, ridges 303.6, knee 302.2 at 3.9, eaves 295.3 at
 * 7.5; corner blocks 295.3; narthex 296.5; long west wing 295.3; the two
 * gabled wings 297.3), the flat blocks, the annexes, the chimney, the spire's
 * radius up to its collar (311.0).
 * Measured from photos by a camera fitted to those lidar corners: the gable
 * windows and their mullions, the narthex window, the cross, dormers, south
 * wall windows, the spire's top (lead 322.2, finial 323.8; the thin tip is
 * above the last lidar return at 322.0, and photos 1 and 2 agree on it).
 *
 * Photos, all CC0, https://commons.wikimedia.org/wiki/File:<title>:
 *  1 First_Presbyterian_Church,_Winston-Salem,_2025-03-01.jpg, Cbaile19 (north-east)
 *  2 First_Presbyterian_Church,_Winston-Salem,_2025-03-01-1.jpg, Cbaile19 (east front)
 *  3 First_Presbyterian_Church,_Winston-Salem,_NC_(49031231407).jpg, Warren LeMay (front, close)
 *  4 Rear_of_First_Presbyterian_Church,_Winston-Salem,_2025-03-01.jpg, Cbaile19 (south wing)
 *  5 First_Presbyterian_Church,_Winston-Salem,_2025-03-02.jpg, Cbaile19 (south-east)
 *  6 First_Presbyterian_Church,_Winston-Salem,_NC_(49030506723).jpg, Warren LeMay (north chapel)
 *  7 First_Presbyterian_Church,_Winston-Salem,_NC_(49031013576).jpg, Warren LeMay (north-east)
 * Aerial: NC OneMap Orthoimagery_Latest, services.nconemap.gov (terms: free
 * and unrestricted use): dormers on both gabled wings, the two bays on the
 * west wall, plant on the roof behind the church, the parapeted south blocks.
 *
 * Estimated or doubtful: no photo shows the west wall or the north wall of
 * the chapel wing. The west wall is plain but for its two bays (aerial and
 * lidar), whose windows are assumed; the north dormers (aerial) carry the
 * south ones' windows. The west gable of the church is plain. The windows'
 * abstract stone grilles are a few offset bars. The south annex's two windows are
 * half hidden by trees in photo 4.
 * Left out: the columbarium walls and garden, lettering, downpipes, a small
 * white structure by the south annex in the aerials (newer than the lidar).
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, capRing, ccw, extrudeShape, flatShape, onFace, prism, rect } from './sea-tacoma-union-station'
import { box } from './nash-tennessee-state-capitol'
import { edgeFace, emit, offsetRing, rectS, slab, slope } from './wsnc-wait-chapel'

const BASE = 283.8
const L = (h: number) => h - BASE

// ================================================================ kit (shared with wsnc-first-baptist-church)

/** The face seen from behind: the same plane, looking the other way. */
const back = (f: Face, d: number): Face => ({ o: onFace(f, 0, 0, d), n: [-f.n[0], -f.n[1]] })
/** A shape on a face, closed on every side: from d0 (behind) to d1 (in front). */
export function solid(p: Part, f: Face, poly: XY[], d0: number, d1: number) {
  extrudeShape(p, f, poly, d0, d1)
  flatShape(p, back(f, d0), poly.map(([s, z]) => [-s, z] as XY), 0)
}
/** A frame of width `w` around the outside of a shape, standing `d` proud, with its reveal; `b` sinks its back into a curved wall. */
export function frame(p: Part, f: Face, shape: XY[], w: number, d: number, b = 0) {
  const r = ccw(shape), o = offsetRing(r, w), n = r.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, P = (q: XY, e: number) => onFace(f, q[0], q[1], e)
    p.quad(P(r[i], d), P(o[i], d), P(o[j], d), P(r[j], d))
    p.quad(P(o[i], -b), P(o[j], -b), P(o[j], d), P(o[i], d))
    p.quad(P(r[j], -b), P(r[i], -b), P(r[i], d), P(r[j], d))
  }
}
/** Move finished parts so that (x, y) becomes the origin. */
export function recentre<T extends { part: Part }>(parts: T[], x: number, y: number): T[] {
  for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] -= x; part.pos[i + 2] += y }
  return parts
}
/** The height of a shape's upper (or lower) outline at s. */
function edgeAt(line: XY[], s: number) {
  for (let i = 0; i + 1 < line.length; i++) {
    const [a, b] = [line[i], line[i + 1]]
    if (s >= a[0] && s <= b[0]) return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
  }
  throw new Error(`no edge at ${s}`)
}
/** A gable's outline from right to left, a little inside its coping so the two never share a plane. */
const under = (p: XY[]): XY[] => p.map(([s, z]) => [s * 0.985, z - 0.18] as XY).reverse()
const mir = (h: XY[]): XY[] => [...h.map(([s, z]) => [-s, z] as XY).reverse(), ...h.filter(([s]) => s > 0)]

// ================================================================ the model
const E: XY = [1, 0], W: XY = [-1, 0], N: XY = [0, 1], S: XY = [0, -1]
const face = (n: XY, d: number, c = 0): Face => ({ o: n[0] ? [n[0] * d, c, 0] : [c, n[1] * d, 0], n })
/** A roof section, (y, z) or (x, z), swept along x or y between a0 and a1. On a north face s runs west, so x turns over. */
const sweep = (p: Part, axis: 'x' | 'y', c: number, sec: XY[], a0: number, a1: number) =>
  solid(p, axis === 'x' ? { o: [a1, c, 0], n: E } : { o: [c, a1, 0], n: N }, axis === 'x' ? sec : sec.map(([x, z]) => [-x, z] as XY), a0 - a1, 0)

function build(D: boolean) {
  const stone = new Part(), trim = new Part(), slate = new Part(), lead = new Part(), win = new Part(), flat = new Part()

  /** Mullioned window: stone surround, glass, upright lights and an optional transom. */
  const lights = (f: Face, s: number, w: number, z0: number, z1: number, n: number, transom = 0) => {
    if (D) frame(trim, f, rectS(s, w, L(z0), L(z1)), 0.22, 0.12)
    else flatShape(trim, f, rectS(s, w + 0.44, L(z0) - 0.22, L(z1) + 0.22), 0.03)
    flatShape(win, f, rectS(s, w, L(z0), L(z1)), D ? 0.03 : 0.06)
    if (!D) return
    for (let k = 1; k < n; k++) extrudeShape(trim, f, rectS(s - w / 2 + (w * k) / n, 0.13, L(z0), L(z1)), 0.03, 0.1)
    if (transom) extrudeShape(trim, f, rectS(s, w, L(transom) - 0.07, L(transom) + 0.07), 0.03, 0.1)
  }

  // ------------------------------------------------------------ the church: a cross of gambrel arms, square blocks in its corners
  const roofSec: XY[] = mir([[0, L(303.6)], [3.9, L(302.2)], [7.4, L(295.3)], [7.4, L(294.9)]])
  sweep(slate, 'x', 0, roofSec, -12.7, 12.7)
  sweep(slate, 'y', 0, roofSec, -12.7, 12.7)
  prism(stone, flat, rect(-12.5, -12.1, 12.5, 12.1), 0, L(295.05), 0)
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const bx = (x0: number, y0: number, x1: number, y1: number) => box(trim, Math.min(sx * x0, sx * x1), Math.min(sy * y0, sy * y1), Math.max(sx * x0, sx * x1), Math.max(sy * y0, sy * y1), L(294.85), L(295.4))
    bx(12.1, 7.4, 12.6, 12.2); bx(7.4, 11.7, 12.1, 12.2)
  }
  const gable: XY[] = [[0, L(303.95)], [3.95, L(302.5)], [7.65, L(295.35)]]
  const wOut: XY[] = mir([[0, L(302.7)], [2.85, L(301.6)], [6.2, L(295.15)]])
  const wIn: XY[] = mir([[0, L(298.7)], [2.55, L(297.9)], [3.95, L(295.15)]])
  for (const n of [E, N, W, S]) {
    const f = face(n, 13.2), prof = mir(gable)
    solid(stone, f, [[-7.6, 0], [7.6, 0], ...under(prof)], -0.75, 0)
    // coping: a limestone band that follows the gable and shows above the slates
    const inner = mir([[0, L(303.95) - 0.5], [3.7, L(302.5) - 0.5], [7.15, L(295.35)]])
    solid(trim, f, [...prof, ...[...inner].reverse()], -0.8, 0.14)
    for (const s of [-1, 1]) solid(trim, f, rectS(s * 7.4, 0.55, L(295.05), L(295.4)), -0.7, 0.14)
    if (n === W) continue
    const glass = [...wIn, ...[...wOut].reverse()]
    frame(trim, f, glass, 0.3, 0.26)
    flatShape(win, f, glass, 0.03)
    for (const a of [0.9, 2.72, 4.28]) for (const s of [-a, a]) extrudeShape(trim, f, [[s - 0.17, Math.max(L(295.15), Math.abs(s) < 3.9 ? edgeAt(wIn, s) : 0)], [s + 0.17, Math.max(L(295.15), Math.abs(s) < 3.9 ? edgeAt(wIn, s) : 0)], [s + 0.17, edgeAt(wOut, s + 0.17)], [s - 0.17, edgeAt(wOut, s - 0.17)]], 0.03, 0.24)
    if (!D) continue
    // the abstract grille: short bars, offset from light to light
    // Uneven steps and stubs, so that it reads as a woven screen and not as
    // brickwork; every bar is cut to the glass at its own height.
    const cols: XY[] = [[-6.2, -4.45], [-4.11, -2.89], [-2.55, -1.07], [-0.73, 0.73], [1.07, 2.55], [2.89, 4.11], [4.45, 6.2]]
    const inside = (x: number, z: number) => z < edgeAt(wOut, x) - 0.05 && z > (Math.abs(x) <= 3.95 ? edgeAt(wIn, x) : L(295.15)) + 0.05
    const step = [0.42, 0.78, 0.55, 0.95, 0.36, 0.66], off = [0.24, 0.62, 0.8, 0.42, 0.72, 0.18]
    cols.forEach(([s0, s1], i) => {
      for (let z = L(295.4) + (i % 3) * 0.17, k = i * 2; z < L(302.6); z += step[k % 6], k++) {
        const xs = Array.from({ length: 25 }, (_, q) => s0 + ((s1 - s0) * q) / 24).filter((x) => inside(x, z) && inside(x, z + 0.09))
        if (xs.length < 5) continue
        const a = xs[0], b = xs[xs.length - 1], w = b - a, o = off[(k + i) % 6], x = a + 0.05 + o * (w - 0.1)
        const from = k % 3 === 0 ? 0 : o > 0.5 ? 0.3 : 0, to = k % 3 === 0 ? 1 : o > 0.5 ? 1 : 0.7
        flatShape(trim, f, [[a + from * w, z], [a + to * w, z], [a + to * w, z + 0.09], [a + from * w, z + 0.09]], 0.07)
        let h = step[k % 6] * (k % 2 ? 1.5 : 1)
        while (h > 0.1 && !(inside(x - 0.045, z + h) && inside(x + 0.045, z + h))) h -= 0.1
        if (h > 0.1) flatShape(trim, f, rectS(x, 0.09, z, z + h), 0.08)
      }
    })
  }

  // ------------------------------------------------------------ narthex on Cherry Street
  prism(stone, trim, rect(13, -5.75, 20.3, 5.75), 0, L(291.2), 0)
  sweep(slate, 'x', 0, mir([[0, L(296.35)], [2.3, L(295.65)], [5.0, L(291.2)]]), 13.1, 20.2)
  {
    const f = face(E, 20.75), prof = mir([[0, L(296.6)], [2.35, L(295.85)], [5.1, L(291.35)]])
    solid(stone, f, [[-5.75, 0], [5.75, 0], [5.75, L(291.2)], ...under(prof), [-5.75, L(291.2)]], -0.7, 0)
    solid(trim, f, [...prof, ...mir([[0, L(296.1)], [2.12, L(295.45)], [4.6, L(291.35)]]).reverse()], -0.75, 0.12)
    for (const s of [-1, 1]) solid(trim, f, rectS(s * 5.25, 1.1, L(291.1), L(291.4)), -0.7, 0.12)
    const G = L(285.6)
    const g = [...mir([[0, L(295.3)], [1.2, L(294.8)], [3.4, L(290.8)], [3.4, G]])]
    frame(trim, f, g, 0.3, 0.2)
    flatShape(win, f, g, 0.03)
    const bar = (s0: number, s1: number, z0: number, z1: number) => extrudeShape(lead, f, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], 0.03, 0.13)
    const top = g.slice(1, -1), half = (z: number) => (z <= L(290.8) ? 3.4 : z <= L(294.8) ? 3.4 - ((z - L(290.8)) * 2.2) / 4 : 1.2)
    const up = (s: number, w: number) => bar(s - w / 2, s + w / 2, G, Math.min(edgeAt(top, s - w / 2), edgeAt(top, s + w / 2)))
    up(-1.08, 0.2); up(1.08, 0.2)
    bar(-3.4, 3.4, L(287.6), L(288.0)); bar(-3.4, 3.4, L(290.7), L(290.9))
    if (D) {
      for (const s of [0.36, 1.85, 2.62]) { up(-s, 0.1); up(s, 0.1) }
      for (const z of [286.55, 288.95, 289.8, 291.75, 292.7, 293.65]) { const h = half(L(z) + 0.05); bar(-h, h, L(z) - 0.05, L(z) + 0.05) }
    }
    // the stone cross on its pedestal
    box(trim, 20.1, -0.45, 20.8, 0.45, L(296.2), L(296.95))
    box(trim, 20.3, -0.19, 20.62, 0.19, L(296.9), L(300.4))
    box(trim, 20.3, -0.92, 20.62, 0.92, L(299.35), L(299.72))
  }
  // low hipped side halls
  for (const sy of [-1, 1]) {
    const r = (x0: number, y0: number, x1: number, y1: number) => ccw(rect(x0, y0, x1, y1).map(([x, y]) => [x, sy * y] as XY))
    prism(stone, null, r(12.6, 5.6, 18.95, 10), 0, L(289.4), 0)
    const eave = r(12.6, 5.6, 19.3, 10.4), top = r(12.6, 5.6, 16.1, 7.5)
    slab(slate, eave, L(289.25), L(289.45))
    // corners in the same order: r() keeps it for both sides
    slope(slate, eave, L(289.45), top, L(291.2))
    capRing(slate, top, L(291.2))
  }

  // ------------------------------------------------------------ the spire: a flared lead base, louvred stage, collar and needle
  const o8 = (r: number): XY[] => arc(0, 0, r, 0, 360, 8).slice(0, -1)
  const needle: XY[] = [[2.95, 302.9], [2.3, 303.9], [1.86, 304.7], [1.6, 305.7], [1.4, 307.7], [1.24, 307.8], [1.24, 310.2], [1.4, 310.3], [1.62, 310.8], [1.6, 311.0], [1.05, 311.75], [0.92, 312.6], [0.17, 322.2]]
  for (let k = 0; k + 1 < needle.length; k++) slope(lead, o8(needle[k][0]), L(needle[k][1]), o8(needle[k + 1][0]), L(needle[k + 1][1]))
  slope(lead, o8(0.17), L(322.1), o8(0.3), L(322.35)); slope(lead, o8(0.3), L(322.35), o8(0.12), L(322.65))
  slope(lead, o8(0.12), L(322.65), o8(0.02), L(323.8))
  if (D) box(lead, -0.05, -0.42, 0.05, 0.42, L(323.0), L(323.12))
  const o = o8(1.24)
  for (let i = 0; i < 8; i++) {
    const f = edgeFace(o[i], o[(i + 1) % 8])
    // pale louvres between lead corner posts
    if (!D) { flatShape(slate, f, rectS(0, 0.6, L(307.95), L(310.05)), 0.05); continue }
    for (let z = 307.95; z < 309.95; z += 0.25) extrudeShape(slate, f, rectS(0, 0.62, L(z), L(z + 0.14)), 0, 0.07)
    const q: V3[] = [onFace(f, -0.47, L(307.8), 0), onFace(f, -0.47, L(310.2), 0)]
    box(lead, q[0][0] - 0.07, q[0][1] - 0.07, q[0][0] + 0.07, q[0][1] + 0.07, q[0][2], q[1][2])
  }

  // ------------------------------------------------------------ flat blocks on the south
  const flatBlock = (r: XY[], z: number, coping: boolean) => {
    prism(stone, null, r, 0, L(z), 0)
    capRing(flat, r, L(z))
    if (!coping) return
    const q = offsetRing(r, 0.08), i = offsetRing(r, -0.4), n = r.length, t = L(z) + 0.4, b = L(z) - 0.15
    slope(trim, q, b, q, t)
    for (let k = 0; k < n; k++) {
      const j = (k + 1) % n
      trim.quad([...q[k], t], [...q[j], t], [...i[j], t], [...i[k], t])
      trim.quad([...i[j], L(z)], [...i[k], L(z)], [...i[k], t], [...i[j], t])
    }
  }
  flatBlock(rect(-8.3, -36.8, 10.2, -14.4), 289.2, true)
  flatBlock(rect(10.2, -36.6, 15.9, -10.2), 287.55, true)
  flatBlock(rect(-8.2, -14.5, 10.2, -12), 288, false)
  flatBlock(rect(-20.5, -21.2, -8.2, -11.5), 288, false)
  flatBlock(rect(-11.2, -29, -8.2, -21.2), 288, false)

  // ------------------------------------------------------------ the long west wing and its link to the church
  prism(stone, null, rect(-35.9, -21.2, -20, 21.2), 0, L(291.1), 0)
  sweep(slate, 'y', 0, [[-36.35, L(290.95)], [-19.6, L(290.95)], [-19.6, L(291.1)], [-23.4, L(295.35)], [-32.65, L(295.35)], [-36.35, L(291.1)]], -23.6, 23.6)
  box(flat, -32.6, -23.6, -23.45, 23.6, L(295.2), L(295.45))
  prism(stone, null, rect(-20.6, -11.5, -12.4, 11.5), 0, L(291), 0)
  sweep(slate, 'x', 0, mir([[8.1, L(295.35)], [12, L(291)], [12, L(290.85)]]), -26, -12.45)
  box(flat, -25, -8.0, -12.45, 8.0, L(295.2), L(295.5))
  // plant on the roof, behind a kerb
  if (D) {
    for (const y of [-3.4, -0.6]) box(flat, -17.5, y, -14.4, y + 2.4, L(295.5), L(297.1))
    for (const [x, y] of [[-20.2, -5.4], [-20.2, -2.2], [-20.2, 1.2], [-13.8, -5.2], [-13.8, 2.6]]) box(flat, x, y, x + 1.2, y + 1.5, L(295.5), L(296.6))
  } else box(flat, -17.6, -4.6, -14.3, 1.6, L(295.5), L(297.1))
  // two bays on Spruce Street
  for (const y of [10.2, -9]) {
    const r = ccw([[-35.8, y - 2.4], [-35.8, y + 2.4], [-37, y + 1.6], [-37, y - 1.6]])
    prism(stone, null, r, 0, L(290.9), 0)
    slab(trim, offsetRing(r, 0.1), L(290.85), L(291.25))
    const f = face(W, 37, y)
    lights(f, 0, 2.3, 288.6, 290.4, 3); lights(f, 0, 2.3, 285.4, 287.2, 3)
  }
  // the garden side: grouped lights and an arched door at the head of a flight of steps
  const court = face(E, -20)
  for (const s of [17, 13.9]) { lights(court, s, 2, 288.8, 290.7, 4); if (D) lights(court, s, 1.9, 285.9, 287, 3) }
  {
    const s = 19.75, head = (w: number, z0: number, zs: number, rise: number): XY[] => pointed(s, w, z0, zs, rise, D ? 6 : 3)
    if (D) frame(trim, court, head(1.1, L(288.2), L(289.9), 0.75), 0.2, 0.12)
    flatShape(lead, court, head(1.1, L(288.2), L(289.9), 0.75), 0.05)
    const n = D ? 10 : 3
    for (let k = 0; k < n; k++) box(trim, -20.1, 19.05, -19 + ((n - k) * 3.2) / n, 20.5, k ? L(285.6) + (2.6 * k) / n : L(285), L(285.6) + (2.6 * (k + 1)) / n)
    box(stone, -20.1, 18.75, -15.8, 19.05, L(285), L(287.2), trim)
  }

  // ------------------------------------------------------------ the two gabled wings
  for (const sy of [-1, 1]) {
    const yc = sy > 0 ? 25.1 : -25, x0 = -37.6, x1 = sy > 0 ? -10.2 : -11
    prism(stone, null, rect(x0 + 0.1, yc - 3.9, x1 - 0.1, yc + 3.9), 0, L(292.7), 0)
    sweep(slate, 'x', yc, [[-3.98, L(292.62)], [3.98, L(292.62)], [3.98, L(292.78)], [0, L(297.35)], [-3.98, L(292.78)]], x0 + 0.3, x1 - 0.3)
    for (const n of [E, W]) {
      const f: Face = { o: [n[0] > 0 ? x1 : x0, yc, 0], n }
      const p: XY[] = [[-3.95, L(293.2)], [0, L(297.75)], [3.95, L(293.2)]]
      solid(stone, f, [[-3.95, 0], [3.95, 0], ...under(p)], -0.55, 0)
      solid(trim, f, [...p, [3.95, L(292.75)], [0, L(297.3)], [-3.95, L(292.75)]], -0.6, 0.1)
      // stepped buttresses with gabled caps
      for (const s of [-3.75, 3.75]) {
        solid(stone, f, rectS(s, 0.75, 0, L(290.6)), -0.6, 0.7)
        solid(stone, f, rectS(s, 0.65, L(290.6), L(292.9)), -0.5, 0.35)
        solid(trim, f, [[s - 0.36, L(292.9)], [s + 0.36, L(292.9)], [s + 0.36, L(294.6)], [s, L(295.15)], [s - 0.36, L(294.6)]], -0.4, 0.4)
      }
    }
    // three wall dormers toward the west end of the outer wall
    const f: Face = { o: [0, yc + sy * 3.9, 0], n: [0, sy] }, sg = -sy
    const dx = sy > 0 ? [-35, -31.6, -28.1] : [-34.6, -30.2, -25.9]
    for (const x of dx) {
      const s = sg * x, hw = 1.35
      const house: XY[] = [[s - hw, L(292.3)], [s + hw, L(292.3)], [s + hw, L(294.4)], [s, L(296.05)], [s - hw, L(294.4)]]
      solid(stone, f, house, -2.9, 0.1)
      solid(slate, f, [[s - hw + 0.05, L(294.35)], [s, L(295.95)], [s + hw - 0.05, L(294.35)], [s + hw - 0.05, L(294.5)], [s, L(296.12)], [s - hw + 0.05, L(294.5)]], -2.95, -0.2)
      solid(trim, f, [[s - hw - 0.12, L(294.4)], [s, L(296.0)], [s + hw + 0.12, L(294.4)], [s + hw + 0.12, L(294.65)], [s, L(296.28)], [s - hw - 0.12, L(294.65)]], -0.25, 0.18)
      const ff: Face = { o: onFace(f, 0, 0, 0.1), n: f.n }
      lights(ff, s, 1.9, 292.35, 293.95, 3)
      lights(f, s, 1.9, 288.95, 290.8, 3)
      if (sy < 0 && x < -31) lights(f, s, 1.9, 285.6, 287.3, 3)
    }
    if (sy < 0) {
      // the hall's traceried windows, those below, and the chimney
      for (const x of [-20.8, -17.1]) traceried(f, x, 1.4, 289, 292.35)
      lights(f, -17.1, 1.8, 285.6, 287.4, 3)
      // the chimney stands behind the third dormer, whose gable runs on down in front of it
      box(stone, -25.1, -28.85, -23.5, -27.6, L(292), L(295.6), trim)
      box(stone, -25, -28.8, -23.6, -27.7, L(295.6), L(299.5))
      box(trim, -25.12, -28.92, -23.48, -27.58, L(299.45), L(299.75))
      solid(stone, f, [[-24.6, L(292.5)], [-23.4, L(292.5)], [-23.4, L(292.9)], [-24.6, L(294.4)]], -1.3, 0.1)
      if (D) for (const x of [-24.75, -24.05]) box(trim, x - 0.2, -28.6, x + 0.2, -28.2, L(299.7), L(300.15))
      // plinth, and the low annex in front
      extrudeShape(trim, f, [[-37.5, L(285.3)], [-11, L(285.3)], [-11, L(285.5)], [-37.5, L(285.5)]], 0, 0.14)
      flatBlock(rect(-31.8, -36, -21, -28.8), 288.15, true)
      for (const x of [-28.9, -24.8]) lights(face(S, 36), x, 1.7, 285.2, 286.9, 3)
    } else {
      flatBlock(rect(-32.9, 28.9, -23.1, 33.8), 288.15, true)
      // the chapel's great window
      const g: Face = { o: [x1, yc, 0], n: E }
      const sh = pointed(0, 3.2, L(288.6), L(292.6), 1.95, D ? 8 : 5)
      if (D) frame(trim, g, sh, 0.28, 0.16)
      else flatShape(trim, g, pointed(0, 3.76, L(288.35), L(292.6), 2.25, 5), 0.03)
      flatShape(win, g, sh, D ? 0.03 : 0.06)
      const arch = (s: number) => L(292.6) + Math.sqrt(Math.max(0, 1.988 ** 2 - (Math.abs(s) + 0.388) ** 2))
      for (const s of D ? [-0.96, -0.32, 0.32, 0.96] : [-0.53, 0.53]) extrudeShape(trim, g, rectS(s, D ? 0.13 : 0.18, L(288.6), Math.min(L(292.9), arch(s) - 0.05)), 0.03, 0.13)
      extrudeShape(trim, g, rectS(0, 3.2, L(292.1), L(292.25)), 0.03, 0.12)
      if (D) { // the rose in the head
        const ring = (r: number) => arc(0, L(293.55), r, 0, 360, 10).slice(0, -1) as XY[]
        frame(trim, g, ring(0.42), 0.12, 0.12)
        for (const s of [-1, 1]) extrudeShape(trim, g, [[s * 0.32 - 0.06, L(292.9)], [s * 0.32 + 0.06, L(292.9)], [s * 1.02 + 0.06, L(293.7)], [s * 1.02 - 0.06, L(293.7)]], 0.03, 0.12)
      }
    }
  }
  /** Three lights with cusped heads under a square label. */
  function traceried(f: Face, s: number, w: number, z0: number, z1: number) {
    lights(f, s, w, z0, z1, 3)
    if (!D) return
    for (const k of [-1, 0, 1]) {
      const c = s + (k * w) / 3, h = w / 6
      extrudeShape(trim, f, [[c - h, L(z1) - 0.75], [c, L(z1) - 0.45], [c + h, L(z1) - 0.75], [c + h, L(z1) - 0.6], [c, L(z1) - 0.3], [c - h, L(z1) - 0.6]], 0.03, 0.1)
    }
  }

  return recentre([
    { part: stone, material: finish('presbyterian-sandstone', 0xe0c795) as MaterialSpec },
    { part: trim, material: finish('presbyterian-limestone', 0xe6dcc6) },
    { part: slate, material: finish('presbyterian-slate', 0x7b8385) },
    { part: lead, material: finish('presbyterian-lead', 0x5a6165) },
    { part: win, material: PALETTE.window },
    { part: flat, material: PALETTE.roof },
  ], -11.08, -4.65)
}

/** A pointed arch: jambs from z0 to the springing zs, two arcs rising `rise` to the point. */
function pointed(s: number, w: number, z0: number, zs: number, rise: number, n: number): XY[] {
  const h = w / 2, r = (h * h + rise * rise) / w, c = r - h, a = Math.atan2(rise, c), out: XY[] = [[s - h, z0], [s + h, z0]]
  for (let k = 0; k <= n; k++) { const t = (a * k) / n; out.push([s - c + r * Math.cos(t), zs + r * Math.sin(t)]) }
  for (let k = n - 1; k >= 0; k--) { const t = (a * k) / n; out.push([s + c - r * Math.cos(t), zs + r * Math.sin(t)]) }
  return out
}

if (import.meta.main)
  await emit('wsnc-first-presbyterian-church', 'First Presbyterian Church', build, { bearing: 352.45, height: L(323.8), replaces: ['way/277374875'] }, 6500)
