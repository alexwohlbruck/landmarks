/**
 * St. Nicolai, Westerland, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-st-nicolai.ts
 *
 * Neo-Romanesque brick town church, built 1906-1908 to plans by Oskar Hossfeld
 * (site architect Heinrich Bomhoff): hall nave with flatter aisle eaves,
 * transept, short choir with a round apse, west tower with four gables under an
 * eight-sided copper helm, copper ridge turret over the crossing.
 * `wall` and `Hole` are also used by sylt-st-christophorus.ts.
 *
 * Map frame: x along the church towards the apse, y to its left (north), z up,
 * metres. Bearing 357.6. Anchor 8.308081 54.906470. z = 0 is the forecourt at
 * the tower, 1.2 m (LIFT) above y = 0, the lowest ground, under the apse.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 * https://geodaten.schleswig-holstein.de: plan (LoD2), ridges of nave, choir
 * and transept, eaves, the kink in the nave roof, apse roof, turret position
 * (0.2 m surface model).
 * From photos, by fitting cameras to the measured corners: tower eaves, gable
 * tops, helm and cross, all openings, niches and friezes (about +-0.2 m, the
 * helm's tip +-1 m).
 * Published (https://de.wikipedia.org/wiki/St._Nicolai_(Westerland)): dates,
 * architects, brick, slate nave roof, copper helm and turret.
 * Estimated: depth of niches and reveals, louvres, glazing bars, clock hands.
 * Doubtful: the tower's east face and the east end behind the apse are in no
 * close photo; the east clock and niches repeat the other three sides.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - Westerland_Nicolaikirche.jpg, Uwe Barghaan, CC BY 3.0: south
 * - Westerland_St._Nicolai_01.jpg, ErwinMeier, CC BY-SA 4.0: north
 * - Westerland_St._Nicolai.jpg, Tolanor, CC BY-SA 3.0: west
 * - Westerland,_Sylt_(Kirche_St._Nicolai).jpg, _(Kirche_St._Nicolai_2).jpg and Westerland,_Sylt_7.jpg, Wilhelm II. Hohenzollern, CC BY-SA 4.0: west, north-west, far north
 * - Luftaufnahmen_-Sylt_Bahnhof_Westerland-_2012-05-by-RaBoe-150.jpg, Ra Boe / Wikipedia, CC BY-SA 3.0 DE: from the air
 */
import { type MaterialSpec, Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { archBand, box, type Face, flat, gable, halfCone, type Layer, outline, poly, rect, relief, round, stroke, type UZ, write } from './sylt-st-severin'

/** z = 0 is the forecourt at the tower; the lowest ground, under the apse, is y = 0. */
const LIFT = 1.2, BASE = -LIFT
const AXIS = -0.45

/** An opening or niche: its head runs from right to left over a flat sill, so any stepped or twin head will do. */
export type Hole = {
  head: UZ[]; z0: number; depth: number; fill?: Part
  /** What the sides are drawn in: jambs, the head above `spring`, and the sill. */
  jamb: Part; arch?: Part; sill?: Part; spring?: number
  /** The back is narrowed to this share of the width (a splay), its sill raised by `rise`. */
  k?: number; rise?: number
  /** Far away a niche is a shallow panel on the wall instead: the same look for a third of the triangles. */
  panel?: boolean
  /** On a curved wall the sill follows the head's points. */
  curved?: boolean
}
const roundHead = (u: number, w: number, z1: number, n: number): UZ[] => outline(u, w, 0, z1, 'round', n).slice(2)
export const flatHead = (u: number, w: number, z1: number): UZ[] => [[u + w / 2, z1], [u - w / 2, z1]]
/** Two round heads side by side, a small corbel hanging between them. */
function twinHead(u: number, w: number, z1: number, n: number, zr = z1, drop = 0.4): UZ[] {
  if (n < 3) return [[u + w / 2, zr - 0.25], [u + w / 4, zr], [u - w / 4, z1], [u - w / 2, z1 - 0.25]]
  const b = 0.05, r = (w / 2 - b) / 2, one = (c: number, z: number) => Array.from({ length: n + 1 }, (_, i): UZ => [c + r * Math.cos((Math.PI * i) / n), z - r + r * Math.sin((Math.PI * i) / n)])
  const low = Math.min(z1, zr) - drop
  return [...one(u + b + r, zr), [u + b, low], [u - b, low], ...one(u - b - r, z1)]
}

/** A wall piece from `base` up to `top`, with holes cut out and closed at their depth. */
export function wall(P: Face, part: Part, us: number[], base: number, top: (u: number) => number, all: Hole[] = []) {
  const holes = all.filter((h) => !h.panel)
  for (const h of all) if (h.panel) relief(h.fill!, P, [[h.head[h.head.length - 1][0], h.z0], [h.head[0][0], h.z0], ...h.head], 0.06)
  const lo = Math.min(...us), hi = Math.max(...us)
  const cuts = [...us, ...holes.flatMap((h) => h.head.map((p) => p[0]))].filter((u) => u >= lo - 1e-6 && u <= hi + 1e-6).sort((a, b) => a - b).filter((u, i, a) => !i || u - a[i - 1] > 1e-4)
  const piece = (a: number, b: number, z: [number, number, number, number]) => {
    const r = ([[a, z[0]], [b, z[1]], [b, z[3]], [a, z[2]]] as UZ[]).filter((p, i, q) => { const n = q[(i + 1) % 4]; return Math.hypot(p[0] - n[0], p[1] - n[1]) > 1e-5 })
    if (r.length > 2) part.cap(r.map((p) => P(...p)), true)
  }
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = cuts[i], b = cuts[i + 1], m = (a + b) / 2
    let l: [number, number] = [base, base]
    const over = holes.filter((h) => m < h.head[0][0] && m > h.head[h.head.length - 1][0]).sort((p, q) => p.z0 - q.z0)
    for (const h of over) {
      piece(a, b, [l[0], l[1], h.z0, h.z0])
      const j = h.head.findIndex((p, k) => k < h.head.length - 1 && p[0] - 1e-9 > m && h.head[k + 1][0] < m), p = h.head[j], q = h.head[j + 1]
      const at = (u: number) => q[1] + ((u - q[0]) / (p[0] - q[0])) * (p[1] - q[1])
      l = [at(a), at(b)]
    }
    piece(a, b, [l[0], l[1], top(a), top(b)])
  }
  for (const h of holes) {
    const u0 = h.head[0][0], u1 = h.head[h.head.length - 1][0], c = (u0 + u1) / 2, k = h.k ?? 1, sp = h.spring ?? h.head[0][1], z0 = h.z0 + (h.rise ?? 0)
    const back = h.head.map(([u, z]): UZ => [c + (u - c) * k, z > sp ? sp + (z - sp) * k : z])
    const sill = h.curved ? h.head.map((p) => p[0]).reverse() : [u1, u0], ns = sill.length
    const f: UZ[] = [...sill.map((u): UZ => [u, h.z0]), ...h.head], g: UZ[] = [...sill.map((u): UZ => [c + (u - c) * k, z0]), ...back]
    f.forEach((p, i) => {
      const j = (i + 1) % f.length, q = f[j]
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-5) return
      const by = i < ns - 1 ? h.sill ?? h.jamb : i > ns - 1 && i < f.length - 1 ? h.arch ?? h.jamb : h.jamb
      by.quad(P(...p), P(...q), P(...g[j], h.depth), P(...g[i], h.depth))
    })
    if (h.fill) for (let i = 0; i < back.length - 1; i++) if (back[i][0] - back[i + 1][0] > 1e-5)
      h.fill.quad(P(back[i + 1][0], z0, h.depth), P(back[i][0], z0, h.depth), P(...back[i], h.depth), P(...back[i + 1], h.depth))
  }
}

function build(detail: boolean): Layer[] {
  const brick = new Part(), slate = new Part(), copper = new Part(), white = new Part(), glass = new Part(), dark = new Part()
  const N = detail ? 8 : 2
  /** A round-headed window with splayed brick jambs and a white plastered arch. */
  const big = (u: number, w: number, z0: number, z1: number, k: number): Hole => ({ head: roundHead(u, w, z1, detail ? 10 : 4), z0, depth: 0.32, fill: glass, jamb: brick, arch: white, spring: z1 - w / 2, k, rise: 0.1 })
  const small = (u: number, w: number, z0: number, z1: number): Hole => ({ head: roundHead(u, w, z1, N), z0, depth: 0.22, fill: glass, jamb: brick })
  const slit = (u: number, w: number, z0: number, z1: number): Hole => ({ head: flatHead(u, w, z1), z0, depth: 0.25, fill: dark, jamb: brick, panel: !detail })
  const niche = (head: UZ[], z0: number): Hole => ({ head, z0, depth: 0.12, fill: white, jamb: brick, panel: !detail })
  /** Glazing bars across a window: a mullionless grid of lead lines is too fine, so three saddle bars. */
  const bars = (P: Face, u: number, w: number, zs: number[], d: number) => { if (detail) for (const z of zs) relief(dark, P, rect(u - w / 2, u + w / 2, z - 0.025, z + 0.025), -d + 0.03, d + 0.01) }
  /** A brick arch course round a window's head, proud of the wall. */
  const ring = (P: Face, u: number, z: number, r: number, w = 0.16) => { if (detail) archBand(brick, P, u, z, r + 0.02, r + 0.02 + w, 0.05, 8) }
  const course = (P: Face, u0: number, u1: number, z: number, h: number, out = 0.07) => relief(brick, P, rect(u0, u1, z, z + h), out)
  /** A course of brick dentils under a string. */
  const teeth = (P: Face, u0: number, u1: number, z: number, step = 0.26) => {
    course(P, u0, u1, z + 0.12, 0.1, 0.09)
    if (detail) { const n = Math.round((u1 - u0) / step); for (let i = 0; i < n; i++) { const c = u0 + ((i + 0.5) * (u1 - u0)) / n; relief(brick, P, rect(c - 0.06, c + 0.06, z - 0.02, z + 0.13), 0.085) } }
  }
  /** Little pointed blind arches in a row, white in the brick. */
  const frieze = (u0: number, u1: number, n: number, z0: number, z1: number): Hole[] => {
    const m = detail ? n : Math.max(2, Math.round(n / 3)), p = (u1 - u0) / m
    return Array.from({ length: m }, (_, i): Hole => {
      const u = u0 + (i + 0.5) * p, w = p * 0.76
      return { head: detail ? [[u + w / 2, z1 - 0.3], [u + w * 0.33, z1 - 0.13], [u, z1], [u - w * 0.33, z1 - 0.13], [u - w / 2, z1 - 0.3]] : flatHead(u, w, z1 - 0.08), z0, depth: 0.08, fill: white, jamb: brick, panel: !detail }
    })
  }
  /** The granite foot of a wall, a little proud; `gaps` are the doors. */
  const plinth = (P: Face, u0: number, u1: number, z = 0.45, gaps: [number, number][] = []) => {
    let a = u0
    for (const [g0, g1] of [...gaps, [u1, u1] as [number, number]]) {
      if (g0 - a > 0.02) {
        slate.quad(P(a, BASE, -0.08), P(g0, BASE, -0.08), P(g0, z, -0.08), P(a, z, -0.08))
        slate.quad(P(a, z, -0.08), P(g0, z, -0.08), P(g0, z + 0.05, 0.02), P(a, z + 0.05, 0.02))
        for (const [e, s] of [[a, 1], [g0, -1]]) { const q = [P(e, BASE, 0.05), P(e, BASE, -0.08), P(e, z, -0.08), P(e, z + 0.05, 0.05)]; slate.cap(s > 0 ? q : q.reverse(), true) }
      }
      a = g1
    }
  }

  // ------------------------------------------------------------ transept
  const X0 = -0.1, X1 = 9.9, XM = 4.9, SOUTH = -10, NORTH = 9.1, TE = 10.3, TA = 18.4, TH = 5.35
  const slopeT = (TA - TE) / TH, verge = (u: number) => TA - 0.15 - slopeT * Math.abs(u)
  for (const [y, s] of [[SOUTH, 1], [NORTH, -1]] as const) {
    const P = flat(XM, y, s, 0), at = (z: number) => (TA - 0.15 - z) / slopeT
    const pairs = [-2.3, -1.36, 1.2, 2.14]
    wall(P, brick, [-5, 5], BASE, () => 3.6, pairs.map((u) => small(u * -s, 0.5, 1.5, 2.5)))
    for (const u of pairs) ring(P, u * -s, 2.25, 0.25, 0.14)
    const W = [-1.75, 0, 1.75]
    wall(P, brick, [-5, 5], 3.6, () => 8.95, W.map((u) => big(u, 1.36, 4.85, 8.6, 0.74)))
    for (const u of W) { ring(P, u, 7.92, 0.68, 0.24); bars(P, u, 1.0, [5.8, 6.7, 7.6], 0.32) }
    wall(P, brick, [-5, 5], 8.95, () => 10.05, frieze(-4.32, 4.32, 22, 9.2, 9.72))
    teeth(P, -4.45, 4.45, 9.88)
    const b = at(14.3)
    // four tall blind panels with twin heads, a stepped one at each side
    const tall = [-2.0, -0.67, 0.67, 2.0]
    wall(P, brick, [-5, -at(10.3), -b, 0, b, at(10.3), 5].sort((p, q) => p - q), 10.05, (u) => Math.min(14.3, Math.max(verge(u), 10.05)), [
      ...tall.map((u) => niche(twinHead(u, 0.95, 14.05, N), 10.3)),
      niche(twinHead(-3.15, 0.97, 12.1, N, 13), 10.3), niche(twinHead(3.15, 0.97, 13, N, 12.1), 10.3),
    ])
    for (const u of [-0.25, 0.25]) relief(dark, P, rect(u - 0.06, u + 0.06, 11.5, 12.65), detail ? -0.03 : 0.12, 0.14)
    teeth(P, -at(14.6), at(14.6), 14.3)
    wall(P, brick, [-b, -at(16.4), 0, at(16.4), b], 14.3, verge, detail ? [{ ...niche([[1.12, 15.95], ...[[1.03, 16.15], [0.84, 16.23], [0.65, 16.15]] as UZ[], [0.56, 15.95], [0.56, 15.75], [0.52, 15.75], [0.52, 16.75], ...[[0.45, 16.93], [0.29, 17], [0.12, 16.93]] as UZ[], [0.05, 16.75], [0.05, 16.55], [-0.05, 16.55], [-0.05, 16.75], ...[[-0.12, 16.93], [-0.29, 17], [-0.45, 16.93]] as UZ[], [-0.52, 16.75], [-0.52, 15.75], [-0.56, 15.75], [-0.56, 15.95], ...[[-0.65, 16.15], [-0.84, 16.23], [-1.03, 16.15]] as UZ[], [-1.12, 15.95]], 14.68) }] : [niche([[0.52, 16.75], [0.29, 17], [-0.29, 17], [-0.52, 16.75]], 14.68)])
    archBand(brick, P, 0, 15.4, 0.29, 0.45, detail ? -0.02 : 0.12, detail ? 16 : 8, 0, 360)
    relief(dark, P, Array.from({ length: 8 }, (_, i): UZ => [0.13 * Math.cos((i * Math.PI) / 4), 15.4 + 0.13 * Math.sin((i * Math.PI) / 4)]), detail ? -0.05 : 0.12, 0.14)
    plinth(P, -5.08, 5.08)
  }
  // the transept's side walls, with their own piece of the frieze above the nave's eaves
  for (const [x, s] of [[X0, -1], [X1, 1]] as const) for (const [y0, y1] of [[SOUTH, -4], [3.2, NORTH]]) {
    const P = flat(x, s > 0 ? y0 : y1, 0, s), l = y1 - y0
    wall(P, brick, [0, l], BASE, () => 8.95)
    const corner = (y0 === SOUTH) === s > 0 ? [0.35, 1.95] : [l - 1.95, l - 0.35]
    wall(P, brick, [0, l], 8.95, () => 10.7, frieze(corner[0], corner[1], 4, 9.2, 9.72))
    plinth(P, y0 === SOUTH === s > 0 ? 0 : 0.02, l)
  }
  gable(slate, { axis: 'y', at: XM, from: SOUTH - 0.16, to: NORTH + 0.16, ridge: TA + 0.12, half: TH, eaves: TE, t: 0.2 })

  // ------------------------------------------------------------ nave, with the aisles' flatter eaves
  const NW = -16, IN = -9.3, S0 = -8, N0 = 7
  const KZ = 12.05, KY = 4.35, EZ = 8.05, EY = 7.88, RZ = 17.7
  for (const [y, s] of [[S0, 1], [N0, -1]] as const) {
    const P = flat(-8, y, s, 0), at = (x: number) => (x + 8) * s
    const low = [-1.55, -2.5, -5.85, -6.8].map(at), door = at(-11.35)
    wall(P, brick, [-8, 8], BASE, () => 4, [
      ...low.map((u) => small(u, 0.5, 1.35, 2.3)), slit(at(-14.12), 0.12, 1.05, 1.97), slit(at(-14.57), 0.12, 1.05, 1.97),
      { head: roundHead(door, 1.9, 3.25, detail ? 10 : 4), z0: 0.05, depth: 0.3, jamb: brick, sill: slate, spring: 2.3, k: 0.78 },
    ])
    for (const u of low) ring(P, u, 2.05, 0.25, 0.14)
    ring(P, door, 2.3, 0.95, 0.16)
    // the door, its dark lintel and the brick tympanum
    const D = (z0: number, z1: number, w: number) => rect(door - w / 2, door + w / 2, z0, z1)
    dark.cap(D(0.05, 2.12, 1.49).map((p) => P(...p, 0.3)), true)
    relief(dark, P, D(2.12, 2.44, 1.46), -0.2, 0.3)
    brick.cap(outline(door, 1.482, 2.44, 3.042, 'round', detail ? 10 : 4).slice(2).map((p) => P(...p, 0.3)), true)
    if (detail) relief(slate, P, rect(door - 0.03, door + 0.03, 0.05, 2.12), -0.26, 0.32)
    const W = [-1.35, -2.8, -5.55, -7.0].map(at)
    wall(P, brick, [-8, 8], 4, () => EZ - 0.15 + ((KZ - EZ) / (EY - KY)) * (EY - Math.abs(y - AXIS)), [...W.map((u) => big(u, 1, 4.6, 6.8, 0.69)), ...[-11.57, -12.38, -13.2].map((x) => small(at(x), 0.46, 5.5, 6.47))])
    for (const u of W) { ring(P, u, 6.3, 0.5, 0.2); bars(P, u, 0.68, [5.3, 5.9], 0.32) }
    for (const x of [-11.57, -12.38, -13.2]) ring(P, at(x), 6.24, 0.23, 0.13)
    teeth(P, -8, 8, 7.5)
    plinth(P, -8.08, 8.08, 0.45, [[door - 1.02, door + 1.02]])
    box(slate, -11.35 - 1.02, -11.35 + 1.02, s > 0 ? y - 0.45 : y + 0, s > 0 ? y : y + 0.45, BASE, 0.05)
    // roof: upper slope, kink, lower slope; beside the tower only the lower one
    const Y = (d: number) => AXIS - s * d, X = [NW - 0.2, IN, 3], out: V3 = [0, -s, 0]
    const up: V3 = [0, -s, 1], down: V3 = [0, s, -1]
    poly(slate, [[IN, Y(0), RZ], [X[2], Y(0), RZ], [X[2], Y(KY), KZ], [IN, Y(KY), KZ]], up)
    poly(slate, [[X[0], Y(KY - 0.02), KZ], [IN, Y(KY), KZ], [IN, Y(EY), EZ], [X[0], Y(EY), EZ]], up); poly(slate, [[IN, Y(KY), KZ], [X[2], Y(KY), KZ], [X[2], Y(EY), EZ], [IN, Y(EY), EZ]], up)
    poly(slate, [[X[0], Y(KY), KZ - 0.2], [X[2], Y(KY), KZ - 0.2], [X[2], Y(EY), EZ - 0.18], [X[0], Y(EY), EZ - 0.18]], down)
    poly(slate, [[X[0], Y(EY), EZ - 0.18], [X[2], Y(EY), EZ - 0.18], [X[2], Y(EY), EZ], [X[0], Y(EY), EZ]], out)
    poly(slate, [[X[0], Y(KY), KZ - 0.2], [X[0], Y(EY), EZ - 0.18], [X[0], Y(EY), EZ], [X[0], Y(KY), KZ]], [-1, 0, 0])
    // the copper flashing where it meets the tower
    poly(copper, [[NW - 0.25, Y(KY + 0.42), KZ - 0.36], [IN, Y(KY + 0.42), KZ - 0.36], [IN, Y(KY - 0.1), KZ + 0.2], [NW - 0.25, Y(KY - 0.1), KZ + 0.2]], up)
    poly(copper, [[NW - 0.25, Y(KY + 0.42), KZ - 0.36], [IN, Y(KY + 0.42), KZ - 0.36], [IN, Y(KY + 0.42), KZ - 0.5], [NW - 0.25, Y(KY + 0.42), KZ - 0.5]], out)
    poly(copper, [[NW - 0.25, Y(KY + 0.42), KZ - 0.36], [NW - 0.25, Y(KY + 0.42), KZ - 0.55], [NW - 0.25, Y(KY - 0.1), KZ - 0.1], [NW - 0.25, Y(KY - 0.1), KZ + 0.2]], [-1, 0, 0])
    // west end of the aisle: a round-headed window low down and a slit under the roof
    const e = Math.abs(y - (s > 0 ? -4.8 : 3.8)), Q = s > 0 ? flat(NW, -4.8, 0, -1) : flat(NW, 7, 0, -1), a = (d: number) => (s > 0 ? d : e - d)
    const kink = (KZ - EZ) / (EY - KY), zt = (u: number) => EZ - 0.05 + kink * (EY - (s > 0 ? u + 4.35 : 7.45 - u)) - 0.05
    wall(Q, brick, [0, e], BASE, zt, [small(a(1.25), 0.62, 3.2, 4.55), slit(a(1.15), 0.14, 8.75, 9.6)])
    ring(Q, a(1.25), 4.24, 0.31, 0.14)
    plinth(Q, s > 0 ? 0 : -0.08, s > 0 ? e + 0.08 : e, 0.7)
  }

  // ------------------------------------------------------------ choir, its north vestry, apse
  const CX = 12.95, CH = 5.25
  for (const s of [1, -1]) {
    const y = AXIS - s * CH, P = flat(s > 0 ? X1 : CX, y, s, 0), l = CX - X1
    wall(P, brick, [0, l], BASE, () => 8.7); wall(P, brick, [0, l], 8.7, () => 10.3, frieze(0.35, l - 0.45, 5, 8.88, 9.4))
    plinth(P, 0, l + 0.08)
  }
  gable(slate, { axis: 'x', at: AXIS, from: 3, to: CX + 0.18, ridge: RZ, half: CH + 0.35, eaves: 9.95, t: 0.2 })
  const E = flat(CX, AXIS, 0, 1)
  wall(E, brick, [-CH, 0, CH], BASE, (u) => RZ - 0.15 - ((RZ - 9.95) * Math.abs(u)) / (CH + 0.35))
  plinth(E, -CH - 0.08, -3.8); plinth(E, 3.8, CH)
  box(brick, 12.38, 13, AXIS - 0.32, AXIS + 0.32, 16.8, 18.6)
  box(slate, 12.32, 13.06, AXIS - 0.38, AXIS + 0.38, 18.6, 18.7, true)
  const R = 3.75, A = round(CX, AXIS, R), q = (Math.PI / 2) * R, nA = detail ? 16 : 10, ua = Array.from({ length: nA + 1 }, (_, i) => -q + (2 * q * i) / nA)
  // the long low window on the south side
  const wa = ua[detail ? 3 : 2], wb = ua[detail ? 7 : 5]
  // cut at the same places from top to bottom, or the facets of frieze and wall would part
  const blind = frieze(-q + 0.4, q - 0.4, 24, 6.2, 6.74), along = [...ua, ...blind.flatMap((h) => (h.panel ? [] : h.head.map((p) => p[0])))].filter((u) => u >= wa - 1e-6 && u <= wb + 1e-6).sort((a, b) => b - a).filter((u, i, a) => !i || a[i - 1] - u > 1e-4)
  wall(A, brick, ua, BASE, () => 7.15, [{ head: along.map((u): UZ => [u, 4.6]), curved: true, z0: 3.6, depth: 0.2, fill: glass, jamb: brick }, ...blind])
  for (let i = 0; i < nA; i++) plinth(A, ua[i], ua[i + 1])
  halfCone(copper, CX, AXIS, 4.15, R, 7.2, 14.5, 0.16, nA, detail ? { w: 0.1, high: 0.08 } : undefined)
  // vestry under a lean-to, flush with the transept
  {
    const y = NORTH - 0.02, z1 = 3.5, P = flat(CX, y, -1, 0), l = CX - X1, d = l - 0.75, by = AXIS + CH, k = 0.94
    wall(P, brick, [0, l], BASE, () => z1, [{ head: roundHead(d, 0.9, 2.55, N), z0: 0.35, depth: 0.2, fill: dark, jamb: brick, sill: slate }])
    ring(P, d, 2.1, 0.45, 0.18)
    plinth(P, -0.08, l, 0.45, [[d - 0.52, d + 0.52]])
    const Q = flat(CX, by, 0, 1), w = y - by
    wall(Q, brick, [0, w], BASE, (u) => z1 + k * (w - u)); plinth(Q, 0, w + 0.08)
    const zt = (v: number) => z1 + 0.2 + k * (y - v), x0 = X1, x1 = CX + 0.2, ye = y + 0.3
    poly(slate, [[x0, ye, zt(ye)], [x1, ye, zt(ye)], [x1, by, zt(by)], [x0, by, zt(by)]], [0, 1, 1])
    poly(slate, [[x0, ye, zt(ye) - 0.18], [x1, ye, zt(ye) - 0.18], [x1, by, zt(by) - 0.18], [x0, by, zt(by) - 0.18]], [0, -1, -1])
    poly(slate, [[x0, ye, zt(ye) - 0.18], [x1, ye, zt(ye) - 0.18], [x1, ye, zt(ye)], [x0, ye, zt(ye)]], [0, 1, 0])
    poly(slate, [[x1, ye, zt(ye) - 0.18], [x1, ye, zt(ye)], [x1, by, zt(by)], [x1, by, zt(by) - 0.18]], [1, 0, 0])
    poly(slate, [[x0, ye, zt(ye) - 0.18], [x0, ye, zt(ye)], [x0, y - 0.1, zt(y - 0.1)], [x0, y - 0.1, zt(y - 0.1) - 0.18]], [-1, 0, 0])
    const c = CX - d
    for (const [i, h] of [0.35, 0.05, -0.25].entries()) box(slate, c - 0.6, c + 0.6, y - 0.05, y + 0.35 + 0.3 * i, BASE, h)
  }

  // ------------------------------------------------------------ flèche over the crossing
  const oct = (x: number, y: number, r: number, z: number, n = 8): V3[] => Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) * 2 * Math.PI) / n; return [x + r * Math.cos(a), y + r * Math.sin(a), z] })
  const F = (r: number, z: number) => oct(XM + 0.1, AXIS, r, z)
  copper.loft([F(1, 16.6), F(1, 18.9)]); copper.cap(F(1.3, 18.9), false); copper.loft([F(1.3, 18.9), F(1.3, 19), F(1.02, 19.45), F(0.08, 24.7)])
  if (detail) for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, r = Math.cos(Math.PI / 8), P = flat(XM + 0.1 + r * Math.cos(a), AXIS + r * Math.sin(a), -Math.sin(a), Math.cos(a))
    relief(dark, P, rect(-0.24, 0.24, 17.95, 18.75), 0.06)
  }
  const cross = (x: number, y: number, z: number, h: number, r: number, t: number) => {
    // ball, shaft and arms; the arms face west as in the photos
    const B = (f: number, dz: number) => oct(x, y, r * f, z + r * dz)
    dark.loft([B(0.35, -1), B(0.95, -0.4), B(0.95, 0.4), B(0.35, 1)]); dark.cap(B(0.35, 1), true); dark.cap(B(0.35, -1), false)
    box(dark, x - t, x + t, y - t, y + t, z + r * 0.9, z + h, true)
    box(dark, x - t, x + t, y - h * 0.2, y + h * 0.2, z + h * 0.68, z + h * 0.68 + 2 * t, true)
  }
  cross(XM + 0.1, AXIS, 24.85, 1.3, 0.2, 0.05)

  // ------------------------------------------------------------ tower
  const TW = -17.55, TO = IN, TS = -4.8, TN = 3.8, tx = (TW + TO) / 2, ty = (TS + TN) / 2, HZ = 18.45, GZ = 27.25
  const faces: { P: Face; h: number; side: 'W' | 'N' | 'S' | 'E' }[] = [
    { P: flat(TW, ty, 0, -1), h: 4.3, side: 'W' }, { P: flat(tx, TS, 1, 0), h: 4.125, side: 'S' },
    { P: flat(tx, TN, -1, 0), h: 4.125, side: 'N' }, { P: flat(TO, ty, 0, 1), h: 4.3, side: 'E' },
  ]
  for (const { P, h, side } of faces) {
    const west = side === 'W', g = (u: number) => GZ - ((GZ - HZ) * Math.abs(u)) / h, at = (z: number) => ((GZ - z) * h) / (GZ - HZ)
    if (west) {
      // the portal: stepped orders, white interlaced arches round them, and the round window above
      const c = 2.97, n = detail ? 14 : 8
      const steps: [number, number, number][] = detail ? [[1.7, 1.48, 0.28], [1.48, 1.26, 0.56]] : [[1.7, 1.26, 0.56]]
      wall(P, brick, [-h, h], BASE, () => 6.6, [{ head: roundHead(0, 3.4, c + 1.7, n), z0: 0.75, depth: steps[0][2], jamb: brick, sill: slate }])
      let d = steps[0][2]
      for (const [r0, r1] of steps) {
        // the face of the step, then the next reveal
        const o = outline(0, 2 * r0, 0.75, c + r0, 'round', n).slice(2), i = outline(0, 2 * r1, 0.75, c + r1, 'round', n).slice(2), e = d + 0.28
        for (const [p, q] of [[o, i]]) for (let k = 0; k < n; k++) brick.quad(P(...p[k], d), P(...p[k + 1], d), P(...q[k + 1], d), P(...q[k], d))
        for (const s of [-1, 1]) { const a = Math.min(s * r0, s * r1), b = Math.max(s * r0, s * r1); brick.quad(P(a, 0.75, d), P(b, 0.75, d), P(b, c, d), P(a, c, d)) }
        for (let k = 0; k < n; k++) brick.quad(P(...i[k], d), P(...i[k + 1], d), P(...i[k + 1], e), P(...i[k], e))
        brick.quad(P(-r1, c, d), P(-r1, 0.75, d), P(-r1, 0.75, e), P(-r1, c, e)); brick.quad(P(r1, 0.75, d), P(r1, c, d), P(r1, c, e), P(r1, 0.75, e))
        d = e
      }
      slate.quad(P(-1.7, 0.75), P(1.7, 0.75), P(1.7, 0.75, d), P(-1.7, 0.75, d))
      dark.cap(rect(-1.26, 1.26, 0.75, 2.9).map((p) => P(...p, d)), true)
      relief(white, P, rect(-1.25, 1.25, 2.9, 3.24), -d + 0.12, d)
      const r1 = 1.26, tym = outline(0, 2 * r1, 0, c + r1, 'round', n).slice(2).filter((p) => p[1] > 3.2)
      dark.cap(tym.map((p) => P(...p, d)), true)
      if (detail) { relief(slate, P, rect(-0.03, 0.03, 0.76, 2.9), -d + 0.05, d); for (const s of [-1, 1]) relief(slate, P, rect(s * 0.18 - 0.03, s * 0.18 + 0.03, 1.7, 1.95), -d + 0.08, d) }
      archBand(white, P, 0, c, 1.78, 2.26, 0.06, detail ? 18 : 10)
      archBand(brick, P, 0, c, 2.26, 2.42, 0.13, detail ? 18 : 10)
      if (detail) { archBand(brick, P, 0, c, 1.7, 1.79, 0.13, 14); const m = 17; for (let i = 0; i <= m; i++) { const a = (Math.PI * i) / m, u = Math.cos(a), v = Math.sin(a); stroke(brick, P, [1.76 * u, c + 1.76 * v], [2.3 * u, c + 2.3 * v], 0.075, 0.13) } }
      for (const [i, [w, z]] of [[2, 0.75], [2.32, 0.5], [2.64, 0.25]].entries()) box(slate, TW - 0.35 - 0.34 * i, TW + 0.02, ty - w, ty + w, BASE, z)
      const zo = 8.05, m = detail ? 16 : 8
      // a square of wall round the deep round window
      wall(P, brick, [-h, -0.95, 0.95, h], 6.6, () => 9.4, [{ head: flatHead(0, 1.9, zo + 0.95), z0: zo - 0.95, depth: 0, jamb: brick }])
      const C = (r: number, i: number, dd: number) => P(r * Math.cos((2 * Math.PI * i) / m), zo + r * Math.sin((2 * Math.PI * i) / m), dd)
      const sq = (i: number) => { const a = (2 * Math.PI * i) / m, k = 0.95 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); return P(k * Math.cos(a), zo + k * Math.sin(a)) }
      for (let i = 0; i < m; i++) {
        brick.quad(C(0.72, i + 1, 0), C(0.72, i, 0), sq(i), sq(i + 1)); brick.quad(C(0.72, i, 0), C(0.72, i + 1, 0), C(0.33, i + 1, 0.45), C(0.33, i, 0.45))
      }
      glass.cap(Array.from({ length: m }, (_, i) => C(0.33, i, 0.45)), true)
      wall(P, brick, [-h, h], 9.4, () => 14, [slit(-1.65, 0.32, 12.2, 13.22), slit(1.65, 0.32, 12.2, 13.22)])
      plinth(P, -h - 0.08, h + 0.08, 0.7, [[-1.78, 1.78]])
    } else if (side === 'E') wall(P, brick, [-h, h], 11.5, () => 18.2)
    else {
      wall(P, brick, [-h, h], BASE, () => 11.5)
      wall(P, brick, [-h, h], 11.5, () => 14, [slit(-0.93, 0.14, 12.3, 13.13), slit(0.93, 0.14, 12.3, 13.13)])
      // only the first bay stands clear of the aisle
      const e = 1.6; plinth(P, side === 'S' ? -h - 0.08 : h - e, side === 'S' ? -h + e : h + 0.08, 0.7)
    }
    if (side !== 'E') {
      const bw = west ? [-1.64, 0, 1.64] : [-0.9, 0.9]
      wall(P, brick, [-h, h], 14, () => 18.2, bw.map((u): Hole => ({ head: roundHead(u, 1.07, 17.1, detail ? 10 : 4), z0: 14.8, depth: 0.3, fill: dark, jamb: white, sill: brick, spring: 16.565, k: 0.62, rise: 0.18 })))
      for (const u of bw) {
        ring(P, u, 16.565, 0.535, 0.18)
        // the sound louvres, sloped boards
        const n = detail ? 7 : 0
        for (let i = 0; i < n; i++) { const z = 15.08 + i * 0.22, w = 0.31; dark.quad(P(u - w, z, 0.12), P(u + w, z, 0.12), P(u + w, z + 0.14, 0.29), P(u - w, z + 0.14, 0.29)); dark.quad(P(u - w, z + 0.09, 0.29), P(u + w, z + 0.09, 0.29), P(u + w, z, 0.12), P(u - w, z, 0.12)) }
      }
    }
    teeth(P, -h + 0.3, h - 0.3, 18.12)
    // the gable: six blind panels, the clock in its square, three little heads above
    const f = h / 4.3, half = (z: number) => at(z - 0.08)
    wall(P, brick, [-h, -half(22.05), 0, half(22.05), h], 18.2, (u) => Math.min(22.05, Math.max(18.2, g(u) + 0.08)), [
      ...[-1.68, -0.56, 0.56, 1.68].map((u) => niche(twinHead(u * f, 0.85 * f, 21.8, N, 21.8, 0.34), 18.45)),
      niche(twinHead(-2.8 * f, 0.85 * f, 19.5, N, 20.48, 0.34), 18.45), niche(twinHead(2.8 * f, 0.85 * f, 20.48, N, 19.5, 0.34), 18.45),
    ])
    for (const u of [-0.2 * f, 0.2 * f]) relief(dark, P, rect(u - 0.05, u + 0.05, 19.5, 20.55), detail ? -0.03 : 0.12, 0.14)
    teeth(P, -half(22.4), half(22.4), 22.05)
    const hd = (u: number, w: number, z: number): UZ[] => roundHead(u, w, z, detail ? 6 : 2)
    wall(P, brick, [-half(22.05), -half(24.4), 0, half(24.4), half(22.05)], 22.05, (u) => g(u) + 0.08, [
      niche(hd(-1.3, 0.34, 23.05), 22.45), niche(hd(1.3, 0.34, 23.05), 22.45),
      ...(detail ? [niche(hd(-0.72, 0.36, 24.62), 24.3), niche(hd(0.72, 0.36, 24.62), 24.3)] : []), niche(twinHead(0, 0.85, 25.42, N, 25.42, 0.3), 24.3),
    ])
    relief(dark, P, rect(-0.95, 0.95, 22.44, 24.4), 0.1)
    for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, u = Math.sin(a), v = Math.cos(a), r = 0.86, l = i % 3 ? 0.16 : 0.24; if (detail) stroke(white, P, [(r - l) * u, 23.42 + (r - l) * v], [r * u, 23.42 + r * v], detail ? 0.08 : 0.13, 0.17, -0.09) }
    stroke(white, P, [-0.08, 23.34], [0.38, 23.76], 0.09, 0.17, -0.09); stroke(white, P, [0.05, 23.33], [-0.4, 24.0], 0.07, 0.24, -0.09)
    // helm: from this gable's apex to the two corners, its verge a copper edge with an underside
    const tip: V3 = [tx, ty, 41.7], top = P(0, GZ + 0.2, -0.14)
    for (const s of [-1, 1]) {
      const low = P(s * (h + 0.14), HZ - 0.08, -0.14), out = P(s, 0, -1), o0 = P(0, 0, 0), dir: V3 = [out[0] - o0[0], out[1] - o0[1], 0.4]
      poly(copper, [tip, top, low], dir)
      const n0 = P(0, 0, -1), nv: V3 = [n0[0] - o0[0], n0[1] - o0[1], 0]
      const a2 = P(0, GZ - 0.02, -0.14), l2 = P(s * (h + 0.14), HZ - 0.3, -0.14), a3 = P(0, GZ - 0.02, 0.05), l3 = P(s * (h + 0.14), HZ - 0.3, 0.05)
      poly(copper, [top, low, l2, a2], nv); poly(copper, [a2, l2, l3, a3], [-(P(s, 0)[0] - o0[0]), -(P(s, 0)[1] - o0[1]), -1])
      if (detail && s > 0) {
        // the seam rolls along the corners
        const m = (t: number): V3 => [low[0] + (tip[0] - low[0]) * t, low[1] + (tip[1] - low[1]) * t, low[2] + (tip[2] - low[2]) * t]
        const w = 0.07, B = (p: V3, z: number): V3[] => { const l = Math.hypot(tx - low[0], ty - low[1]), ax = (low[0] - tx) / l, ay = (low[1] - ty) / l; return [[p[0] - ay * w, p[1] + ax * w, p[2]], [p[0] - ax * 0.1, p[1] - ay * 0.1, p[2]], [p[0] + ay * w, p[1] - ax * w, p[2]], [p[0] + ax * z, p[1] + ay * z, p[2]]] }
        copper.loft([B(m(0), 0.09), B(m(0.985), 0.09)].map((r) => r.reverse()).map((r) => r.reverse()))
      }
    }
    if (detail) { const t0 = top, w = 0.06, l = (p: number): V3 => [t0[0] + (tip[0] - t0[0]) * p, t0[1] + (tip[1] - t0[1]) * p, t0[2] + (tip[2] - t0[2]) * p], sx = P(1, 0)[0] - P(0, 0)[0], sy = P(1, 0)[1] - P(0, 0)[1], ox = P(0, 0, -1)[0] - P(0, 0)[0], oy = P(0, 0, -1)[1] - P(0, 0)[1]
      const B = (p: V3): V3[] => [[p[0] + sx * w, p[1] + sy * w, p[2]], [p[0] + ox * 0.08, p[1] + oy * 0.08, p[2] + 0.02], [p[0] - sx * w, p[1] - sy * w, p[2]], [p[0] - ox * 0.08, p[1] - oy * 0.08, p[2]]]
      copper.loft([B(l(0)), B(l(0.985))]) }
  }
  // water spouts at the four corners
  for (const [x, y] of [[TW, TS], [TW, TN], [TO, TS], [TO, TN]]) {
    const a = Math.atan2(y - ty, x - tx), c = Math.cos(a), s = Math.sin(a), at = (r: number, w: number, z: number): V3 => [x + c * r - s * w, y + s * r + c * w, z]
    const r0 = [at(-0.3, -0.12, 18.15), at(-0.3, 0.12, 18.15), at(-0.3, 0.12, 18.42), at(-0.3, -0.12, 18.42)], r1 = [at(1.05, -0.12, 18.5), at(1.05, 0.12, 18.5), at(1.05, 0.12, 18.72), at(1.05, -0.12, 18.72)]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; copper.quad(r0[j], r0[i], r1[i], r1[j]) }
    copper.cap(r1, true)
  }
  const cap = (r: number, z: number) => oct(tx, ty, r, z)
  copper.loft([cap(0.42, 40.4), cap(0.14, 42.1)])
  cross(tx, ty, 42.5, 3.4, 0.36, detail ? 0.06 : 0.09)

  const parts: Layer[] = ([
    [brick, finish('brick', 0xac6152)], [slate, finish('slate', 0x67686a)], [copper, PALETTE.patina], [white, finish('plaster', 0xf1ebe0)],
    [glass, PALETTE.window], [dark, finish('door', 0x5f5650)],
  ] as [Part, MaterialSpec][]).map(([part, material]) => ({ part, material }))
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return parts
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-nicolai', 'St. Nicolai, Westerland', detail, build(detail), { wikidata: 'Q1670310' })
