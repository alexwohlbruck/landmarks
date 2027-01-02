/**
 * Zoologisches Museum, Hegewischstrasse 3, Kiel (Martin Gropius and Heino Schmieden, 1878-81),
 * with the later wing joined to its west side. Low and detail GLB.
 *
 *   bun generators/kiel-zoologisches-museum.ts
 *
 * Which building: the photo "Hegewischstrasse 3 Kiel.jpg" shows the same front, with the name over
 * the door, as the museum photos; its seven by four bays, 32 x 19 m, fit OSM way/90219178 only.
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM way/90219178 and
 * way/243625574 (ODbL); Wikimedia Commons:
 *   "Zoologisch-Voelkerkundl Museum Kiel 1.jpg" (south-east, main measure) and "... Kiel.jpg" (east front), VollwertBIT, CC BY-SA 2.5 (2007)
 *   "Zoologisches Museum Kiel msu2017-9062.jpg", Matthias Suessen, CC BY-SA 4.0 (south-east)
 *   "Zoologisches Museum (01) (25317230497).jpg", "... (02) (26316013418).jpg", "... (03) (25317230217).jpg",
 *   "Gropius-Bauten (01) (39239282755).jpg", "... (02) (39426408374).jpg", "... (03) (39273662945).jpg", Ruediger Stehn, CC BY-SA 2.0
 *   "Hegewischstrasse 3 Kiel.jpg", Siegbert Brey, CC BY-SA 4.0 (north-east, and the wing's north end)
 *   "Zoologisches Museum Kiel - Martin Gropius - Kiel - 201208.JPG", Mag4music, CC BY-SA 3.0 (inside the hall)
 *
 * Measured from LoD2, DOP20 and OSM: plans, eaves, the hall's ridge, the wing's roof.
 * Measured on two photos (about +-0.25 m): bays, storeys, windows, arches, cornice, door, gable window, chimneys.
 * Published: about 32 m long and 20 m deep.
 * Estimated: depths, roof pitch round the hall, slant of the hall's glass sides.
 * Inferred: the west front, seen in no photo, follows the east front's bays; the wing's windows
 * follow the few seen at its north end.
 *
 * Features: yellow brick with red dressings; triple round-headed windows in two storeys under a run
 * of segmental arches; rosettes; corbelled cornice; basement with wide segmental windows; portal
 * with name and landing; the glazed hall rising out of the roof, with its gables, big arched windows
 * and four chimneys; the red wing with hipped roof and flat dormers.
 * The low model leaves out the rosettes, lettering, dentils, vents, west skylights and most glazing bars.
 * Left out: brick mosaics, colour bands of the basement, lightning rods, planting, fences, the flag.
 * Night: lit windows only; no photo shows floodlight.
 *
 * Frame: y along the main block, bearing 22.5, anchor 10.14435 E 54.32819 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Face, type Hole, type P2, arch, box, circle, finishModel, plate, pt, rect, wall } from './kiel-nikolaikirche'
import { from, rod } from './kiel-schloss'
import { Pen, type Pt, strokes } from './lettering'

const B = 4.7 // the model's y = 0 in LoD2 heights
const X0 = -17.4, X1 = 2, Y0 = -16.7, Y1 = 15.8 // main block, first floor
const HX0 = -14.3, HX1 = -2.4, HY0 = -10.3, HY1 = 9.6, HM = (HX0 + HX1) / 2 // foot of the hall
const EAVE = 19.17, FOOT = 21.9, RIDGE = 27.25
const A = { x0: -38.7, x1: -17.4, y0: 5.2, y1: 15.6, xb: -28, y2: 24.5, eave: 21.9, top: 24.4 } // the wing

type Low = 'win' | 'blind' | 'short' | 'door'
type Bay = { s: number; up: boolean; low: Low; base?: number }

/** Points of a flat arc from +h to -h, `r` high, over the spring line. */
const seg = (s: number, h: number, zs: number, r: number, k: number): P2[] => { const R = (h * h + r * r) / (2 * r), t = Math.asin(h / R); return Array.from({ length: k + 1 }, (_, i) => { const a = t - (2 * t * i) / k; return [s + R * Math.sin(a), zs + R * Math.cos(a) - (R - r)] as P2 }) }
const ell = (s: number, h: number, z0: number, r: number, k: number): P2[] => Array.from({ length: k + 1 }, (_, i) => { const a = (Math.PI * i) / k; return [s + h * Math.cos(a), z0 + r * Math.sin(a)] as P2 })

const GLYPH: Record<string, [Pt[][], number]> = (() => {
  const p = () => new Pen()
  return {
    Z: [p().moveTo([0, 1]).lineTo([0.6, 1]).lineTo([0, 0]).lineTo([0.6, 0]).paths, 0.6],
    O: [p().circle([0.4, 0.5], 0.4, 0.5, 10).paths, 0.8],
    L: [p().moveTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0]).paths, 0.5],
    G: [p().moveTo([0.72, 0.8]).lineTo([0.45, 1]).lineTo([0.12, 0.82]).lineTo([0, 0.5]).lineTo([0.12, 0.18]).lineTo([0.45, 0]).lineTo([0.72, 0.15]).lineTo([0.72, 0.48]).lineTo([0.45, 0.48]).paths, 0.72],
    I: [p().moveTo([0, 0]).lineTo([0, 1]).paths, 0],
    S: [p().moveTo([0.55, 0.85]).lineTo([0.28, 1]).lineTo([0.02, 0.78]).lineTo([0.12, 0.56]).lineTo([0.48, 0.42]).lineTo([0.58, 0.2]).lineTo([0.28, 0]).lineTo([0, 0.15]).paths, 0.58],
    C: [p().moveTo([0.7, 0.82]).lineTo([0.45, 1]).lineTo([0.12, 0.82]).lineTo([0, 0.5]).lineTo([0.12, 0.18]).lineTo([0.45, 0]).lineTo([0.7, 0.18]).paths, 0.7],
    H: [p().moveTo([0, 0]).lineTo([0, 1]).moveTo([0.62, 0]).lineTo([0.62, 1]).moveTo([0, 0.5]).lineTo([0.62, 0.5]).paths, 0.62],
    E: [p().moveTo([0.5, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.5, 0]).moveTo([0, 0.5]).lineTo([0.44, 0.5]).paths, 0.5],
    M: [p().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.4, 0.25]).lineTo([0.8, 1]).lineTo([0.8, 0]).paths, 0.8],
    U: [p().moveTo([0, 1]).lineTo([0, 0.3]).lineTo([0.16, 0]).lineTo([0.46, 0]).lineTo([0.62, 0.3]).lineTo([0.62, 1]).paths, 0.62],
    ' ': [[], 0.3],
  }
})()

function build(detail: boolean) {
  const yellow = new Part(), red = new Part(), roof = new Part(), white = new Part(), win = new Part(), glass = new Part()
  const K = detail ? 4 : 2, G = detail ? 0.07 : 0

  /** One round-headed light: white frame, a transom at mid-height. */
  const light = (s: number, h: number, z0: number, top: number, depth = 0.14): Hole => {
    if (!detail) return { ring: arch(s, h, z0, top - h, h, K), depth: 0 }
    const zs = top - h, m = z0 + (top - z0) * 0.52, e = detail ? 0.07 : 0.09
    return { ring: arch(s, h, z0, zs, h, K), depth, side: red, back: white, holes: [
      { ring: rect(s - h + e, s + h - e, z0 + e, m - 0.04), depth: G, side: white, back: win },
      { ring: arch(s, h - e, m + 0.04, zs, h - e, K), depth: G, side: white, back: win }] }
  }
  /** The low model's light: glass between a white sill and transom, in one plane. */
  const flat = (f: Face, s: number, h: number, z0: number, top: number, d: number) => {
    const m = z0 + (top - z0) * 0.5
    for (const [a, b, p] of [[z0, z0 + 0.16, white], [z0 + 0.16, m - 0.07, win], [m - 0.07, m + 0.07, white]] as [number, number, Part][]) wall(p, f, rect(s - h, s + h, a, b), [], d)
    wall(win, f, arch(s, h, m + 0.07, top - h, h, K), [], d)
  }
  const blind = (s: number, h: number, z0: number, top: number): Hole => ({ ring: arch(s, h, z0, top - h, h, K), depth: detail ? 0.1 : 0, side: red, back: yellow })

  const H = 1.475, SP = 16.15, CR = 0.92 // the arches' half-width, spring line and rise
  /** One front of the main block, from s = a to b, with its bays. */
  const front = (f: Face, a: number, b: number, bays: Bay[], len: number) => {
    const n = detail ? 10 : 5, big: Hole[] = [], base: Hole[] = []
    for (const y of bays) {
      const s = y.s, holes: Hole[] = [], w = 0.36, g = 0.86
      for (const [k, t] of [[-1, 15.85], [0, 16.12], [1, 15.85]]) holes.push(y.up ? light(s + k * g, w, 13.12, t) : blind(s + k * g, w, 13.12, t))
      if (y.low !== 'door') for (const k of [-1, 0, 1]) {
        if (y.low === 'win') holes.push(light(s + k * g, w, 8.55, 11.7)); else if (y.low === 'blind') holes.push(blind(s + k * g, w, 8.55, 11.7)); else { holes.push(light(s + k * g, w, 10.15, 11.7)); holes.push({ ring: rect(s + k * g - w, s + k * g + w, 8.55, 10.0), depth: detail ? 0.1 : 0, side: red, back: yellow }) }
      }
      const D = 0.32
      if (!detail) for (const [k, t, l] of [[-1, 15.85, 11.7], [0, 16.12, 11.7], [1, 15.85, 11.7]]) { if (y.up) flat(f, s + k * g, w, 13.12, t, -D); if (y.low === 'win' || y.low === 'short') flat(f, s + k * g, w, y.low === 'win' ? 8.55 : 10.15, l, -D) }
      const ring: P2[] = [[s - H, 8.4], [s + H, 8.4], ...seg(s, H, SP, CR, n)]
      if (y.low === 'door') {
        const cut: P2[] = [[s - H, 12.2], [s + H, 12.2], ...seg(s, H, SP, CR, n)]
        big.push({ ring: cut, depth: D, side: yellow, back: red, holes })
      } else big.push({ ring, depth: D, side: (i) => (i === 0 ? red : yellow), back: red, holes })
      // the panel between the storeys
      if (detail || y.low === 'door') for (const [z0, z1, d] of [[12.9, 13.08, 0.16], [12.05, 12.28, 0.16]].filter(([z]) => z > 12.5 ? detail || y.low === 'door' : y.low !== 'door') as [number, number, number][]) box(red, f, s - H, s + H, z0, z1, -D + d, -D)
      if (detail) for (const k of [-1, 0, 1]) box(yellow, f, s + k * g - 0.3, s + k * g + 0.3, 12.42, 12.78, -D + 0.06, -D)
      if (detail && y.low !== 'door') for (const k of [-1.5, -0.5, 0.5, 1.5]) for (const z of [11.2, 15.35]) box(yellow, f, s + k * g - 0.09, s + k * g + 0.09, z, z + 0.14, -D + 0.07, -D)
      // the red arch
      plate(red, f, [[s + H, SP - 0.05], [s + 2.08, SP - 0.05], ...seg(s, 2.08, 16.68, 0.98, n), [s - 2.08, SP - 0.05], [s - H, SP - 0.05], ...seg(s, H, SP, CR, n).reverse()], 0.14, 0)
      if (y.base !== undefined) {
        const r: P2[] = detail ? [[s - 1.12, y.base], [s + 1.12, y.base], ...seg(s, 1.12, 6.72, 0.3, 6)] : [[s - 1.12, y.base], [s + 1.12, y.base], ...seg(s, 1.3, 6.75, 0.5, 3)]
        const z0 = y.base + 0.12, z1 = 6.66
        base.push({ ring: r, depth: 0.22, side: red, back: red, holes: detail ? ([[-0.75, 0.24], [0, 0.34], [0.75, 0.24]] as P2[]).map(([k, q]) => ({ ring: rect(s + k - q, s + k + q, z0, z1), depth: detail ? 0.06 : 0, side: white, back: white, holes: [{ ring: rect(s + k - q + 0.07, s + k + q - 0.07, z0 + 0.07, z1 - 0.07), depth: G, side: white, back: win }] })) : ([[-0.75, 0.2], [0, 0.3], [0.75, 0.2]] as P2[]).map(([k, q]) => ({ ring: rect(s + k - q, s + k + q, z0, z1), depth: 0, back: win })) })
        if (detail) plate(red, f, [[s + 1.12, 6.72], [s + 1.4, 6.72], ...seg(s, 1.4, 6.85, 0.42, detail ? 6 : 4), [s - 1.4, 6.72], [s - 1.12, 6.72], ...seg(s, 1.12, 6.72, 0.3, detail ? 6 : 4).reverse()], 0.22, 0.15)
      }
    }
    const door = bays.find((y) => y.low === 'door')
    wall(yellow, f, door ? [[a, 7.9], [door.s - H, 7.9], [door.s - H, 12.05], [door.s + H, 12.05], [door.s + H, 7.9], [b, 7.9], [b, 18], [a, 18]] : rect(a, b, 7.9, 18.0), big)
    if (door) { const c = (s: number, z: number, d: number) => pt(f, s, z, d), u = door.s - H, v = door.s + H, D = -0.13
      yellow.quad(c(u, 7.9, 0), c(u, 7.9, D), c(u, 12.05, D), c(u, 12.05, 0)); yellow.quad(c(v, 7.9, D), c(v, 7.9, 0), c(v, 12.05, 0), c(v, 12.05, D)); yellow.quad(c(u, 12.05, D), c(v, 12.05, D), c(v, 12.05, 0), c(u, 12.05, 0)) }
    const lo = a === 0 ? -0.15 : a, hi = b === len ? b + 0.15 : b
    const u = door ? door.s - 1.45 : 0, v = door ? door.s + 1.45 : 0
    wall(yellow, f, door ? [[lo, B], [hi, B], [hi, 7.95], [v, 7.95], [v, 6], [u, 6], [u, 7.95], [lo, 7.95]] : rect(lo, hi, B, 7.95), base, 0.15)
    if (door) for (const [s, k] of [[u, 1], [v, 0]]) { const c = (z: number, d: number) => pt(f, s, z, d); if (k) yellow.quad(c(6, 0.15), c(6, -0.15), c(7.95, -0.15), c(7.95, 0.15)); else yellow.quad(c(6, -0.15), c(6, 0.15), c(7.95, 0.15), c(7.95, -0.15)) }
    // imposts, plinths and rosettes on the piers
    const a0 = a, b0 = b, edge = [a === 0 ? -0.12 : a, ...bays.flatMap((y) => [y.s - H, y.s + H]), b === len ? b + 0.12 : b]
    for (let i = 0; i < edge.length; i += 2) {
      const p = (s: number, z: number, d: number) => pt(f, s, z, d), [u, v] = [edge[i], edge[i + 1]], a = 15.65, b = SP - 0.05, D = 0.12
      red.quad(p(u, a, D), p(v, a, D), p(v, b, D), p(u, b, D)); red.quad(p(u, a, 0), p(v, a, 0), p(v, a, D), p(u, a, D))
      if (u > 0) red.quad(p(u, a, 0), p(u, a, D), p(u, b, D), p(u, b, 0))
      if (v < len) red.quad(p(v, a, D), p(v, a, 0), p(v, b, 0), p(v, b, D))
      if (u <= a0 || v >= b0) red.quad(p(u, b, D), p(v, b, D), p(v, b, 0), p(u, b, 0))
      if (detail) { box(red, f, edge[i], edge[i + 1], 15.88, SP + 0.02, 0.2, 0); if (!(door && (edge[i + 1] === door.s - H || edge[i] === door.s + H))) box(red, f, edge[i], edge[i + 1], 8.0, 8.62, 0.1, 0) }
    }
    const c = [bays[0].s - 2.11, ...bays.map((y, i) => (i + 1 < bays.length ? (y.s + bays[i + 1].s) / 2 : y.s + 2.11))]
    if (detail) for (const s of c) if (s > a + 0.55 && s < b - 0.55) { plate(red, f, circle(s, 17.52, 0.46, 16), 0.08, 0); plate(yellow, f, circle(s, 17.52, 0.32, 10), 0.15, 0.08); plate(red, f, circle(s, 17.52, 0.1, 6), 0.22, 0.15) }
  }
  const mk = (n: number, len: number, step: number, g: (i: number) => Omit<Bay, 's'>): Bay[] => Array.from({ length: n }, (_, i) => ({ s: len / 2 + (i - (n - 1) / 2) * step, ...g(i) }))
  const LE = Y1 - Y0, LS = X1 - X0
  const E = from([X1, Y0], [X1, Y1]), S = from([X0, Y0], [X1, Y0]), N = from([X1, Y1], [X0, Y1]), W = from([X0, Y1], [X0, Y0])
  const east = mk(7, LE, 4.22, (i) => ({ up: true, low: i === 3 ? 'door' : i === 4 ? 'blind' : i === 5 ? 'short' : 'win', base: [5.55, 6.0, 6.25][i] }))
  front(E, 0, LE, east, LE)
  front(S, 0, LS, mk(4, LS, 4.35, (i) => ({ up: i === 0 || i === 3, low: 'win', base: 5.35 })), LS)
  front(N, 0, LS, mk(4, LS, 4.35, () => ({ up: true, low: 'win' })), LS)
  front(W, 10.45, LE, mk(7, LE, 4.22, () => ({ up: true, low: 'win', base: 5.5 })).slice(2), LE)

  wall(red, W, rect(0, 0.5, B, 17.95), []) // closes the corner where the wing meets it

  // ---- ledge over the basement, cornice, gutter and roof, all round
  const ring = (o: number, z: number): V3[] => [[X0 - o, Y0 - o, z], [X1 + o, Y0 - o, z], [X1 + o, Y1 + o, z], [X0 - o, Y1 + o, z]]
  const hall = (o: number, z: number): V3[] => [[HX0 - o, HY0 - o, z], [HX1 + o, HY0 - o, z], [HX1 + o, HY1 + o, z], [HX0 - o, HY1 + o, z]]
  { // the ledge breaks at the door
    const s = LE / 2, r: P2[] = [[0.15, 7.4], [0.32, 7.55], [0.32, 7.85], [0, 8.4]], q = r.map(([o, z]) => ring(o, z))
    for (let k = 0; k < 3; k++) {
      for (const i of [0, 2, 3]) { const j = (i + 1) % 4; red.quad(q[k][i], q[k][j], q[k + 1][j], q[k + 1][i]) }
      for (const [u, v] of [[-1, s - 1.45], [s + 1.45, -2]]) { const at = (t: number, z: number, o: number) => pt(E, t === -1 ? -o : t === -2 ? LE + o : t, z, o), [o0, z0] = r[k], [o1, z1] = r[k + 1]; red.quad(at(u, z0, o0), at(v, z0, o0), at(v, z1, o1), at(u, z1, o1)) }
    }
    for (const [t, flip] of [[s - 1.45, 0], [s + 1.45, 1]]) { const p = [[0, 7.4], ...r].map(([o, z]) => pt(E, t, z, o)); for (let i = 1; i < p.length - 1; i++) if (flip) red.tri(p[0], p[i + 1], p[i]); else red.tri(p[0], p[i], p[i + 1]) }
  }
  red.loft(detail ? [ring(0, 17.9), ring(0.14, 17.9), ring(0.14, 18.05), ring(0.03, 18.05), ring(0.03, 18.5), ring(0.45, 18.5), ring(0.45, 18.98)] : [ring(0, 17.9), ring(0.14, 17.95), ring(0.45, 18.5), ring(0.45, 18.98)])
  roof.loft([ring(0.45, 18.98), ring(0.6, 18.98), ring(0.6, EAVE), hall(0.22, FOOT)])
  if (detail) for (const [f, a, b] of [[E, 0, LE], [S, 0, LS], [N, 0, LS], [W, 10.45, LE]] as [Face, number, number][]) {
    const n = Math.round((b - a) / 0.45); for (let i = 0; i < n; i++) { const s = a + ((i + 0.5) * (b - a)) / n
      const g = (z: number, d: number, e: number) => pt(f, s + e, z, d), w = 0.11
      red.quad(g(18.1, 0.16, -w), g(18.1, 0.16, w), g(18.52, 0.38, w), g(18.52, 0.38, -w)); red.quad(g(18.1, 0, -w), g(18.1, 0, w), g(18.1, 0.16, w), g(18.1, 0.16, -w))
      red.quad(g(18.1, 0.16, w), g(18.1, 0, w), g(18.52, 0, w), g(18.52, 0.38, w)); red.quad(g(18.1, 0, -w), g(18.1, 0.16, -w), g(18.52, 0.38, -w), g(18.52, 0, -w)) } }

  // ---- the hall: slanting glass sides, low roof, gables
  const zE = 25.35, zT = zE - 0.12, xe = 5 // edge of its roof, from the ridge
  { const c = hall(0.22, FOOT - 0.05), d = hall(0.22, FOOT + 0.4)
    roof.loft([c, d])
    for (const k of [-1, 1]) {
      const p = (o: number, y: number, z: number): V3 => [HM + k * o, y, z], a = 5.95, q = (part: Part, u: V3, v: V3, w: V3, x: V3) => (k > 0 ? part.quad(u, v, w, x) : part.quad(v, u, x, w))
      roof.quad(...((k > 0 ? [p(a + 0.22, HY0, FOOT + 0.4), p(a + 0.22, HY1, FOOT + 0.4), p(a - 0.3, HY1, FOOT + 0.4), p(a - 0.3, HY0, FOOT + 0.4)] : [p(a + 0.22, HY1, FOOT + 0.4), p(a + 0.22, HY0, FOOT + 0.4), p(a - 0.3, HY0, FOOT + 0.4), p(a - 0.3, HY1, FOOT + 0.4)]) as [V3, V3, V3, V3]))
      q(glass, p(a, HY0 + 0.2, FOOT + 0.35), p(a, HY1 - 0.2, FOOT + 0.35), p(xe - 0.03, HY1 - 0.2, zT), p(xe - 0.03, HY0 + 0.2, zT))
      const m = detail ? 26 : 5
      for (let i = 0; i <= m; i++) { const y = HY0 + 1.3 + ((HY1 - HY0 - 2.6) * i) / m, w = i % 5 === 0 || !detail ? 0.09 : 0.035, t = 0.07
        const l = (o: number, z: number, e: number): V3 => p(o + t, y + e, z + 0.02)
        q(white, l(a, FOOT + 0.35, -w), l(a, FOOT + 0.35, w), l(xe - 0.03, zT, w), l(xe - 0.03, zT, -w))
        if (detail) for (const e of [-w, w]) { const u = [l(a, FOOT + 0.35, e), l(xe - 0.03, zT, e), p(xe - 0.03, y + e, zT), p(a, y + e, FOOT + 0.35)]; if (e * k > 0) white.quad(u[3], u[2], u[1], u[0]); else white.quad(u[0], u[1], u[2], u[3]) } }
    }
    // roof
    const o = 0.25, T = 0.22, sl = (RIDGE - zE) / xe, zr = (x: number) => RIDGE - Math.abs(x - HM) * sl
    for (const k of [-1, 1]) {
      const y0 = HY0 + 0.15, y1 = HY1 - 0.15, r: V3[] = k > 0 ? [[HM, y0, RIDGE], [HM + xe + o, y0, zr(HM + xe + o)], [HM + xe + o, y1, zr(HM + xe + o)], [HM, y1, RIDGE]] : [[HM - xe - o, y0, zr(HM - xe - o)], [HM, y0, RIDGE], [HM, y1, RIDGE], [HM - xe - o, y1, zr(HM - xe - o)]]
      const b = r.map(([x, y, z]) => [x, y, z - T] as V3); roof.cap(r, true); roof.cap(b, false)
      const e = k > 0 ? 1 : 3, j = (e + 1) % 4; roof.quad(b[e], b[j], r[j], r[e])
    }
    // gables
    for (const f of [from([HX0, HY0], [HX1, HY0]), from([HX1, HY1], [HX0, HY1])]) {
      const L = HX1 - HX0, m = L / 2, zb = FOOT - 0.5, zz = (s: number) => RIDGE - 0.1 - Math.abs(s - m) * sl, k = detail ? 14 : 6, wz = FOOT + 0.32
      const hole: Hole = { ring: ell(m, 3.3, wz, 2.75, k).concat([]), depth: 0.3, side: (i) => (i === k ? white : red), back: glass }
      const out: P2[] = [[m - xe - 0.2, zb], [m + xe + 0.2, zb], [m + xe + 0.2, zz(m + xe + 0.2)], [m, zz(m)], [m - xe - 0.2, zz(m - xe - 0.2)]]
      wall(yellow, f, out, [hole])
      plate(red, f, [...ell(m, 3.95, wz, 3.35, k), ...ell(m, 3.3, wz, 2.75, k).reverse()], 0.1, 0)
      for (const s of [-1.45, 1.45]) box(red, f, m + s - 0.17, m + s + 0.17, wz - 0.05, wz + 2.75 * Math.sqrt(1 - (1.62 / 3.3) ** 2) + 0.1, -0.1, -0.31)
      if (detail) { for (const s of [-2.35, -0.72, 0, 0.72, 2.35]) box(white, f, m + s - 0.03, m + s + 0.03, wz, wz + 2.75 * Math.sqrt(1 - (s / 3.3) ** 2), -0.22, -0.31)
        box(white, f, m - 3.05, m + 3.05, wz + 0.97, wz + 1.03, -0.22, -0.31); box(white, f, m - 2.1, m + 2.1, wz + 1.97, wz + 2.03, -0.22, -0.31) }
      box(white, f, m - 3.3, m + 3.3, wz - 0.12, wz, 0.08, 0)
      // raking cornice, over the roof's edge
      const rk = (h0: number, h1: number, d: number, d0: number) => { const c = (s: number, h: number): P2 => [s, zz(s) + h]
        plate(red, f, [c(m - xe - 0.2, h0), c(m, h0), c(m + xe + 0.2, h0), c(m + xe + 0.2, h1), c(m, h1), c(m - xe - 0.2, h1)], d, d0); if (h1 > 0) wall(red, { o: pt(f, L, 0, d0), u: [-f.u[0], -f.u[1], 0], n: [-f.n[0], -f.n[1], 0] }, [c(m - xe - 0.2, h0), c(m, h0), c(m + xe + 0.2, h0), c(m + xe + 0.2, h1), c(m, h1), c(m - xe - 0.2, h1)]) }
      rk(-0.35, 0.3, 0.3, -0.3); rk(-0.62, -0.35, 0.12, -0.02)
      if (detail) for (let i = 0; i < 24; i++) { const s = m - xe + ((i + 0.5) * 2 * xe) / 24; box(red, f, s - 0.09, s + 0.09, zz(s) - 0.58, zz(s) - 0.33, 0.24, 0) }
      // chimneys at its corners
      for (const c of [m - xe - 0.72, m + xe + 0.72]) { const p = pt(f, c, 0, -0.25), sq = (h: number, z: number): V3[] => [[p[0] - h, p[1] - h, z], [p[0] + h, p[1] - h, z], [p[0] + h, p[1] + h, z], [p[0] - h, p[1] + h, z]], F = 20
        yellow.loft([sq(0.66, F), sq(0.66, 25.55)]); red.loft(detail ? [sq(0.66, 25.55), sq(0.78, 25.65), sq(0.78, 25.8), sq(0.72, 25.8), sq(0.72, 26.05), sq(0.88, 26.15), sq(0.88, 26.45)] : [sq(0.66, 25.55), sq(0.86, 25.95), sq(0.86, 26.45)]); red.cap(sq(detail ? 0.88 : 0.86, 26.45), true)
        if (detail) { roof.loft([sq(0.55, 26.45), sq(0.55, 26.53)]); roof.cap(sq(0.55, 26.53), true); red.loft([sq(0.74, F), sq(0.74, 22.6), sq(0.66, 22.7)]) } }
    }
  }
  // roof lights round the hall, as in the orthophoto
  { const zS = (y: number) => EAVE + ((FOOT - EAVE) * (y - (Y0 - 0.6))) / (HY0 - 0.12 - (Y0 - 0.6)), zN = (y: number) => EAVE + ((FOOT - EAVE) * (Y1 + 0.6 - y)) / (Y1 + 0.6 - HY1 - 0.12)
    const lightBox = (x0: number, x1: number, y0: number, y1: number, z: (y: number) => number) => { const t = 0.16, r: V3[] = [[x0, y0, z(y0) + t], [x1, y0, z(y0) + t], [x1, y1, z(y1) + t], [x0, y1, z(y1) + t]]
      glass.cap(r, true); r.forEach((a, i) => { const b = r[(i + 1) % 4]; roof.quad([a[0], a[1], a[2] - 0.3], [b[0], b[1], b[2] - 0.3], b, a) }) }
    lightBox(-11.3, -6, -13.6, -11.8, zS); lightBox(-14.6, -10.4, 11.7, 13.8, zN)
    if (detail) for (const y of [-13, -7.5, -4.5, -1.5, 1.5]) { const zW = (x: number) => EAVE + ((FOOT - EAVE) * (x - (X0 - 0.6))) / (HX0 - 0.12 - (X0 - 0.6)), a = -17.2, b = -16.3, h = 0.55, t = 0.14
      const r: V3[] = [[a, y - h, zW(a) + t], [b, y - h, zW(b) + t], [b, y + h, zW(b) + t], [a, y + h, zW(a) + t]]; glass.cap(r, true); r.forEach((p, i) => { const q = r[(i + 1) % 4]; roof.quad([p[0], p[1], p[2] - 0.3], [q[0], q[1], q[2] - 0.3], q, p) }) }
    if (detail) for (const y of [-5.5, -0.7, 3.3, 7.3]) { const x = 0.45, z = EAVE + ((FOOT - EAVE) * (X1 + 0.6 - x)) / (X1 + 0.6 - HX1 - 0.12); rod(white, [x, y, z - 0.1], [x, y, z + 0.6], 0.14) }
  }

  // ---- the wing
  { const { x0, x1, y0, y1, xb, y2, eave, top } = A
    const cas = (s: number, z: number, w = 1.4, h = 1.9): Hole => ({ ring: rect(s - w / 2, s + w / 2, z, z + h), depth: detail ? 0.12 : 0, side: red, back: detail ? white : win, holes: detail
      ? [-1, 1].flatMap((k) => [[z + 0.08, z + h * 0.62], [z + h * 0.62 + 0.09, z + h - 0.08]].map(([a, b]) => ({ ring: k < 0 ? rect(s - w / 2 + 0.08, s - 0.045, a, b) : rect(s + 0.045, s + w / 2 - 0.08, a, b), depth: G, side: white, back: win })))
      : [] })
    const side = (a: P2, b: P2, rows: number[], skip: (s: number, z: number) => boolean = () => false) => { const f = from(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round((L - 0.8) / 3.6)), h: Hole[] = []
      for (let i = 0; i < n; i++) { const s = 0.4 + ((L - 0.8) * (i + 0.5)) / n; for (const z of rows) if (!skip(s, z)) h.push(cas(s, z)) }
      wall(red, f, rect(0, L, B, eave + 0.02), h) }
    const R = [6.6, 10, 13.4, 16.8]
    side([x0, y0], [x1, y0], R, (s, z) => (z < 8 && s < 11.2) || (z < 13 && s > 5.4 && s < 11.2))
    side([x1, y1], [xb, y1], R.slice(1)); side([xb, y1], [xb, y2], R.slice(1)); side([xb, y2], [x0, y2], R.slice(1)); side([x0, y2], [x0, y0], R.slice(2))
    // its end wall over the museum's roof
    red.quad([x1, y0, 17], [x1, y1, 17], [x1, y1, eave + 0.02], [x1, y0, eave + 0.02])
    const o = 0.35, h = (y1 - y0) / 2, my = (y0 + y1) / 2, mx = x0 + h, z = eave - 0.02
    const p = (x: number, y: number, k = 0): V3 => [x, y, k ? top : z]
    const a = p(x0 - o, y0 - o), b = p(x1 + o, y0 - o), c = p(x1 + o, y1 + o), v = p(xb + o, y1 + o), d = p(xb + o, y2 + o), e = p(x0 - o, y2 + o), w = p(mx, my, 1), re = p(x1 - h, my, 1), rn = p(mx, y2 - h, 1)
    roof.cap([a, b, re, w], true); roof.tri(b, c, re); roof.cap([c, v, w, re], true); roof.cap([v, d, rn, w], true); roof.tri(d, e, rn); roof.cap([e, a, w, rn], true)
    const rim = [a, b, c, v, d, e]; rim.forEach((q, i) => { const n = rim[(i + 1) % 6]; roof.quad([q[0], q[1], z - 0.25], [n[0], n[1], z - 0.25], n, q) })
    const dn = (q: V3): V3 => [q[0], q[1], z - 0.25]; for (const [q, r, s2] of [[a, v, b], [b, v, c], [a, e, v], [e, d, v]] as V3[][]) red.tri(dn(q), dn(r), dn(s2))
    // flat dormers
    const dorm = (f: Face, w2: number, deep: number, zt: number, n: number) => { const z0 = eave + 0.15
      const hs: Hole[] = Array.from({ length: n }, (_, i) => { const s = (w2 * (i + 0.5)) / n; return { ring: rect(s - Math.min(0.65, w2 / n / 2 - 0.15), s + Math.min(0.65, w2 / n / 2 - 0.15), z0 + 0.55, zt - 0.3), depth: detail ? 0.08 : 0, side: white, back: win } })
      plate(white, f, rect(0, w2, z0, zt), 0, -deep, hs, white); plate(roof, f, rect(-0.15, w2 + 0.15, zt, zt + 0.18), 0.15, -deep) }
    dorm(from([x0 + 0.55, 19.4], [x0 + 0.55, 11.6]), 7.8, 4.85, 24, 4); dorm(from([-31.3, y2 - 0.55], [-34.6, y2 - 0.55]), 3.3, 4.85, 24, 2); dorm(from([xb - 0.55, 17.4], [xb - 0.55, 20]), 2.6, 4.7, 23.9, 1)
    { const sq = (r: number, q: number): V3[] => [[-25.4 - r, 9 - r, q], [-25.4 + r, 9 - r, q], [-25.4 + r, 9 + r, q], [-25.4 - r, 9 + r, q]]; red.loft([sq(0.4, 23), sq(0.4, 25.3)]); red.cap(sq(0.4, 25.3), true) }
    // the low porch on the yard side
    { const px0 = -32.45, px1 = -28.5, py = 2.45, f = from([px0, py], [px1, py]), L = px1 - px0
      wall(red, f, rect(0, L, B, 12.1), [cas(L / 2, 9.75, 1.4, 1.6), { ring: rect(L / 2 - 0.6, L / 2 + 0.6, 6.9, 9.0), depth: detail ? 0.15 : 0, side: red, back: roof }])
      for (const [q, r] of [[[px1, py], [px1, y0]], [[px0, y0], [px0, py]]] as [P2, P2][]) { const k = q[1] === py; red.quad([q[0], q[1], B], [r[0], r[1], B], [r[0], r[1], k ? 13 : 12.1], [q[0], q[1], k ? 12.1 : 13]) }
      const r: V3[] = [[px0 - 0.15, py - 0.2, 12.1], [px1 + 0.15, py - 0.2, 12.1], [px1 + 0.15, y0, 13.2], [px0 - 0.15, y0, 13.2]], u = r.map(([x, y, q]) => [x, y, q - 0.2] as V3)
      roof.cap(r, true); roof.cap(u, false); for (const i of [0, 1, 3]) { const j = (i + 1) % 4; roof.quad(u[i], u[j], r[j], r[i]) } }
  }

  portal(detail, yellow, red, roof, white, win, E, LE / 2)

  // downpipes at the corners, as in the photos
  if (detail) for (const [f, s] of [[S, LS - 0.25], [N, 0.25], [S, 0.25]] as [Face, number][]) { rod(white, pt(f, s, 8.35, 0.2), pt(f, s, 18.3, 0.2), 0.06); rod(white, pt(f, s, 18.25, 0.2), pt(f, s, 19.02, 0.52), 0.06); rod(white, pt(f, s, B + 0.2, 0.4), pt(f, s, 8.0, 0.4), 0.06); rod(white, pt(f, s, 7.95, 0.4), pt(f, s, 8.4, 0.2), 0.06) }

  const parts = [
    { part: yellow, material: finish('gropius-yellow', 0xc9b27c) },
    { part: red, material: finish('gropius-red', 0xa9573f) },
    { part: roof, material: finish('gropius-roof', 0x5a5856) },
    { part: white, material: finish('gropius-frame', 0xd9dad6) },
    { part: win, material: PALETTE.window },
    { part: glass, material: PALETTE.glass },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= B
  finishModel('kiel-zoologisches-museum', detail, parts, detail ? 40_000 : 6_500, detail ? 1_490_000 : 245_000)
}

/** The door in its flat yellow bay, the name over it, the landing and its steps. */
function portal(detail: boolean, yellow: Part, red: Part, roof: Part, white: Part, win: Part, f: Face, s: number) {
  const dz = 6.5, zs = 9.75, n = detail ? 8 : 3, H = 1.475, q = detail ? 0.07 : 0
  const holes: Hole[] = [{ ring: [[s - 0.86, 9.25], [s + 0.86, 9.25], ...seg(s, 0.86, zs - 0.1, 0.3, n)], depth: q, side: red, back: win }]
  for (const k of [-0.47, 0.47]) holes.push({ ring: rect(s + k - 0.27, s + k + 0.27, 7.3, 8.95), depth: q, side: red, back: win })
  wall(yellow, f, [[s - H, 6], [s + H, 6], [s + H, 12.05], [s - H, 12.05]], [{ ring: [[s - 1.02, dz], [s + 1.02, dz], ...seg(s, 1.02, zs, 0.35, n)], depth: 0.35, side: yellow, back: red, holes }], -0.12)
  plate(red, f, [[s + 1.02, zs - 0.25], [s + 1.25, zs - 0.25], ...seg(s, 1.25, zs + 0.05, 0.5, n), [s - 1.25, zs - 0.25], [s - 1.02, zs - 0.25], ...seg(s, 1.02, zs, 0.35, n).reverse()], -0.02, -0.12)
  // landing and steps down to the south
  const box3 = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => { const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]; p.loft([r(z0), r(z1)]); p.cap(r(z1), true) }
  const X = f.o[0], y = f.o[1] + s
  box3(yellow, X + 0.1, X + 2.2, y - 2.2, y + 1.7, B + 0.2, 6.42); box3(white, X + 0.1, X + 2.28, y - 2.2, y + 1.78, 6.42, 6.5)
  box3(white, X + 0.4, X + 2.1, y - 2.55, y - 2.2, B + 0.2, 6.25)
  if (!detail) return
  const rail = (a: V3, b: V3) => { rod(roof, [a[0], a[1], a[2] - 0.05], [a[0], a[1], a[2] + 0.95], 0.03); rod(roof, [b[0], b[1], b[2] - 0.05], [b[0], b[1], b[2] + 0.95], 0.03); for (const h of [0.5, 0.95]) rod(roof, [a[0], a[1], a[2] + h], [b[0], b[1], b[2] + h], 0.03) }
  rail([X + 2.12, y - 2.1, 6.5], [X + 2.12, y - 0.2, 6.5]); rail([X + 2.12, y - 0.2, 6.5], [X + 2.12, y + 1.65, 6.5]); rail([X + 0.45, y + 1.65, 6.5], [X + 2.12, y + 1.65, 6.5])
  for (const k of [-1.3, 1.3]) { box(roof, f, s + k - 0.05, s + k + 0.05, 8.75, 8.85, 0.16, -0.13); box(white, f, s + k - 0.13, s + k + 0.13, 8.52, 8.76, 0.28, 0.04) }
  const t = 'ZOOLOGISCHES MUSEUM', gap = 0.22, w = [...t].reduce((a, c) => a + GLYPH[c][1] + gap, -gap), h = 0.18, R = 2.9, zc = 10.62
  let u = -w / 2
  for (const c of t) { const [paths, cw] = GLYPH[c], m = u + cw / 2, a0 = (m * h) / R
    strokes(roof, paths, { width: 0.18, depth: 0.07, place: (x, v, d) => { const e = (x - cw / 2) * h, r = R + v * h; return pt(f, s + r * Math.sin(a0) + e * Math.cos(a0), zc - R + r * Math.cos(a0) - e * Math.sin(a0), -0.12 + d) } })
    u += cw + gap }
}

if (import.meta.main) { build(false); build(true) }
