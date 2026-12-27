/**
 * William Fields House, 447 Arlington Street, Greensboro, North Carolina: a
 * storey-and-a-half Gothic cottage of brick, built between 1875 and 1879 in the
 * manner of A. J. Downing. Architect unknown: the nomination reports an
 * attribution to Lyndon Swaim but no document, and North Carolina Architects &
 * Builders (ncarchitects.lib.ncsu.edu/people/P000115) knows no surviving work of
 * Swaim's, so nobody is credited. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-fields-house.ts
 *
 * Writes the low and the detail model. Frame: x east, y north, turned by the
 * bearing 2.7, metres about the middle of OSM way/687870263 (36.0651821,
 * -79.7889968); the front looks west. Heights in this file are above 254.73 m on
 * the map's terrain; the model is written from Z0, 0.2 m under the lowest ground, so
 * that the steps clear the coarser terrain the map draws.
 *
 * PLAN: a T on its side (nomination). The top of the T is the gable block on the
 *   south, its bay window to the street; the stem runs north behind the porch.
 *   OSM outline and the NC OneMap orthophotos of 2010 to the latest agree.
 * HEIGHTS (no lidar covers Greensboro): camera fit of three photos solved
 *   together with the plan (W, NW, NNW), residuals mostly 0 to 4 px, +/- 0.2: ridges
 *   10.75, eaves 6.13, dormers 8.6, porch eave 4.65, deck 1.62. A deck six
 *   steps above the path agrees. No published height was found.
 * COUNTED: two wall dormers, one tall window and the door behind the porch, one
 *   window in the return wall, four porch posts and a half post at the wall, a
 *   square bay of two lights in front and one on the side, six steps.
 * SEEN ONLY FROM ABOVE: the two dormers on the south slope and both chimneys
 *   (aerials). The south chimney's height is measured, the north one's assumed
 *   equal. The rear wing's north slope and eave are measured; its other half is
 *   from the aerials, which show a flatter lean-to (the enclosed porch of the
 *   nomination) whose height is an estimate.
 * ESTIMATED: the windows of the south side repeat the front's dormers over tall
 *   windows; the east gable repeats the north one. The wing's walls stay plain,
 *   since nothing shows their openings.
 * LEFT OUT: brick courses, most glazing bars, turned profiles of the balusters
 *   (plain here), louvres, the wall box, downpipe brackets, shrubs, the tenants'
 *   board on the lawn. The barge boards are plain and deep; none is cut.
 *
 * COLOUR: orange-red brick with cream trim, brown shingles, from sunlit photos of
 *   2019 pulled to the palette. METAL: none is bare. GLASS: the sashes. LAMPS:
 *   two porch lanterns, neon-lantern.
 *
 * PHOTOS (evidence):
 *   Warren LeMay, CC0, 11 Oct 2019, https://commons.wikimedia.org/wiki/
 *     File:William_Fields_House,_Southside,_Greensboro,_NC_(...).jpg:
 *     48987536613 (W), 48987537143 (NW), 48987536903 (NW), 48988094456 (W), 48988291402 (W)
 *   Rhpotter, CC BY-SA 3.0, .../File:William_Fields_House_(Greensboro,_North_Carolina)_1.jpg (NNW)
 *   Upstateherd, CC BY-SA 4.0, 2015, .../File:William_Fields_House.jpg (W)
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Facts: National Register nomination, https://files.nc.gov/ncdcr/nr/GF0174.pdf
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { band, pierced, pointed, reveal, square } from './gso-market-street-church'
import { facing, rect } from './gso-preyer-courthouse'
import { turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { Part, V3 } from './mesh'
import { PALETTE, finish } from './palette'

const Z0 = 0.42
/** Stem: west and east walls, north end; its ridge. Gable block: ends, sides, ridge. */
const XW = -3.32, XE = 2.24, YN = 7.76, XR = -0.54
const GW = -6.05, GE = 6.05, YI = -1.19, YS = -6.75, YP = -3.97
const E = 6.13, R = 10.75, HALF = 3.22, M = (R - E) / HALF, OE = 0.44, OG = 0.61
const DECK = 1.62

/** A square bar from a to b, `h` half as thick, open at its ends. */
export function bar(p: Part, a: V3, b: V3, h: number, v = h) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: XY = [(-(b[1] - a[1]) / L) * h, ((b[0] - a[0]) / L) * h]
  const c = (q: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]): V3 => [q[0] + n[0] * s, q[1] + n[1] * s, q[2] + v * t])
  const [A, B] = [c(a), c(b)]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(A[j], A[i], B[i], B[j]) }
}
/** A rail with `count` plain balusters under it. */
export function railing(k: Kit, m: string, a: V3, b: V3, count: number, drop = 0.42, r = 0.028) {
  const p = k.parts[m]
  bar(p, a, b, 0.045, 0.035); bar(p, [a[0], a[1], a[2] - drop], [b[0], b[1], b[2] - drop], 0.035, 0.03)
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count, [x, y, z] = [0, 1, 2].map((j) => a[j] + (b[j] - a[j]) * t)
    for (const w of k.ring(rect(x - r, x + r, y - r, y + r))) w.rect(m, 0, w.L, z - drop + 0.02, z - 0.03)
  }
}

function build(detail: boolean) {
  const base = {
    brick: finish('cottage-brick', 0xb56c50), trim: finish('cream-trim', 0xeadfc4), window: { ...PALETTE.window, color: 0x5c707f },
    roof: finish('brown-shingle', 0x957a66), door: finish('brown-door', 0x80654f), gutter: finish('dark-gutter', 0x53534f),
  }
  const k = new Kit(detail ? { ...base, arch: finish('moulded-brick', 0x9f5c44), inlay: finish('taupe-inlay', 0xb5a68c), lantern: finish('neon-lantern', 0xe8cf9b, 0.6) } : base, 'brick', detail)
  const P = k.parts
  /** A flat sheet, turned to face up (or down). */
  const sheet = (m: string, pts: V3[], up = true) => {
    for (let i = 1; i + 1 < pts.length; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]], z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      if (Math.abs(z) < 1e-9) continue
      if (z > 0 === up) P[m].tri(a, b, c); else P[m].tri(a, c, b)
    }
  }
  type Gable = { s: number; half: number; e: number; r: number; out: number; deep: number }
  const main = (s: number): Gable => ({ s, half: HALF, e: E, r: R, out: OG, deep: 0.42 })
  /** The line under a gable's barge boards, right to left. */
  const under = ({ s, half, e, r, deep }: Gable): Pt[] => { const q = half - (deep * half) / (r - e); return [[s + q, e], [s, r - deep], [s - q, e]] }
  /** Barge boards standing `out` from the wall, a dark edge of shingle over them, the soffit back to the wall. */
  const verge = (w: Wall, g: Gable) => {
    const { s, half, e, r, out } = g, q = under(g), o: Pt[] = [[s + half, e], [s, r], [s - half, e]], edge = o.map(([x, z]): Pt => [x, z - 0.09])
    band(P.trim, w, q, edge, out, out, 'line'); band(P.roof, w, edge, o, out, out, 'line')
    for (let i = 0; i < 2; i++) P.trim.quad(w.p(...q[i], 0), w.p(...q[i], out), w.p(...q[i + 1], out), w.p(...q[i + 1], 0))
    for (const [a, b] of [[s - half, q[2][0]], [q[0][0], s + half]]) w.level('trim', a, b, e, 0, out, false)
  }
  /** Pointed sash window in its cream frame: sill at z0, the frame's point at z1. */
  const lancet = (w: Wall, s: number, z0: number, z1: number, arch = true): Pt[] => {
    const f = pointed(s, 0.51, z0, z1, 0.86, detail ? 4 : 3), g = pointed(s, 0.4, z0 + 0.13, z1 - 0.15, 0.72, detail ? 4 : 3)
    if (!detail) { pierced(P.trim, w, f, [], 0.04); pierced(P.window, w, g, [], 0.07); return f }
    pierced(P.trim, w, f, [g], 0.03); reveal(P.trim, w, f, 0, 0.03); reveal(P.trim, w, g, -0.1, 0.03); pierced(P.window, w, g, [], -0.1)
    w.block('trim', s - 0.6, s + 0.6, z0 - 0.1, z0, 0, 0.1, true)
    const t = z0 + 1.12; w.block('trim', s - 0.4, s + 0.4, t, t + 0.09, -0.1, 0); w.rect('trim', s - 0.045, s + 0.045, z0 + 0.13, t, -0.03); w.rect('trim', s - 0.02, s + 0.02, t, z1 - 0.18, -0.07); w.rect('trim', s - 0.4, s + 0.4, z0 + 0.6, z0 + 0.64, -0.07)
    if (arch) band(P.arch, w, f.slice(2), pointed(s, 0.74, z0, z1 + 0.32, 1.05, 4).slice(2), 0.02, 0.02, 'line')
    return f
  }
  /** Tall square-headed sash window, frame outside at half width h. */
  const sash = (w: Wall, s: number, h: number, z0: number, z1: number): Pt[] => {
    const f = square(s, h, z0, z1), g = square(s, h - 0.13, z0 + 0.12, z1 - 0.14), m = (z0 + z1) / 2
    if (!detail) { w.rect('trim', s - h, s + h, z0, z1, 0.04); w.rect('window', s - h + 0.13, s + h - 0.13, z0 + 0.12, z1 - 0.14, 0.07); return f }
    pierced(P.trim, w, f, [g], 0.03); reveal(P.trim, w, f, 0, 0.03); reveal(P.trim, w, g, -0.12, 0.03); pierced(P.window, w, g, [], -0.12)
    w.rect('trim', s - h + 0.13, s + h - 0.13, m - 0.035, m + 0.035, -0.07); w.rect('trim', s - 0.018, s + 0.018, z0 + 0.12, z1 - 0.14, -0.09); w.block('trim', s - h - 0.08, s + h + 0.08, z0 - 0.1, z0, 0, 0.09, true)
    return f
  }
  const quatrefoil = (w: Wall, s: number, z: number) => {
    const leaf = (c: number, r: number, n: number): Pt[] => [0, 1, 2, 3].flatMap((i) => Array.from({ length: n }, (_, j): Pt => { const a = (i * Math.PI) / 2, t = a - 1.7 + (3.4 * j) / (n - 1); return [s + c * Math.cos(a) + r * Math.cos(t), z + c * Math.sin(a) + r * Math.sin(t)] }))
    if (!detail) { pierced(P.trim, w, leaf(0.17, 0.2, 4), [], 0.04); return }
    const o = leaf(0.17, 0.2, 5), i = leaf(0.16, 0.13, 5); pierced(P.trim, w, o, [i], 0.05); reveal(P.trim, w, o, 0, 0.05); pierced(P.inlay, w, i, [], 0.02)
  }
  /** The line of raised brick that follows a gable, seen on the west and north ones. */
  const line = (w: Wall, s: number, z0: number) => { if (detail) { const q: Pt[] = [[s + 2.2, z0], [s + 2.2, 6.35], [s + 0.38, 9.12], [s - 0.38, 9.12], [s - 2.2, 6.35], [s - 2.2, z0]]; band(P.arch, w, q, q.map(([x, z], i): Pt => i < 2 ? [x + 0.13, z] : i < 4 ? [x + (i === 2 ? 0.06 : -0.06), z + 0.13] : [x - 0.13, z]), 0.05, 0, 'line') } }

  // ---- Eave walls: brick up under the sloping eaves, wall dormers breaking through them
  const T = E - 0.15, WT = T + OE * M, DH = 0.95, D = { half: 1.33, e: 6.78, r: 8.61, out: 0.46, deep: 0.38 }, DM = (D.r - D.e) / D.half
  const dormer = (s: number): Gable => ({ s, ...D })
  /** Depth of the roof plane at height z, from the wall. */
  const back = (z: number) => OE - (z - E) / M
  /** `s0`..`s1` is the wall, `e0`..`e1` the run of its eave, `ridge` the ends of the slope at the top. */
  const side = (w: Wall, s0: number, s1: number, e0: number, e1: number, ridge: [number, number], ds: number[], holes: Pt[][] = [], foot = Z0) => {
    const top = ds.slice().sort((a, b) => b - a).flatMap((s): Pt[] => { const u = under(dormer(s)), z = u[1][1] - DH * DM; return [[s + DH, WT], [s + DH, z], u[1], [s - DH, z], [s - DH, WT]] })
    pierced(P.brick, w, [[s0, foot], [s1, foot], [s1, WT], ...top, [s0, WT]], detail ? holes : [])
    const zc = D.r - DH * DM, notch = ds.slice().sort((a, b) => a - b).flatMap((s): Pt[] => [[s - DH, E], [s - DH, zc], [s, D.r], [s + DH, zc], [s + DH, E]])
    // The slope, cut round the dormers: worked in (along, height) and laid on the roof plane.
    const flat = k.wall([0, 0], [1, 0]), tmp = new Kit({ q: PALETTE.roof }, 'q', false)
    pierced(tmp.parts.q, flat, [[e0, E], ...notch, [e1, E], [ridge[1], R], [ridge[0], R]], [])
    const q = tmp.parts.q.pos; for (let i = 0; i < q.length; i += 9) { const v = [0, 3, 6].map((j): V3 => w.p(q[i + j], q[i + j + 1], back(q[i + j + 1]))); P.roof.tri(v[0], v[1], v[2]) }
    let a = e0
    for (const [x, b] of [...ds.slice().sort((p, r) => p - r).map((s) => [s - DH, s + DH]), [e1, e1]]) { w.rect('roof', a, x, T, E, OE); P.trim.quad(w.p(a, WT, 0), w.p(x, WT, 0), w.p(x, T, OE), w.p(a, T, OE)); a = b }
    for (const s of ds) {
      verge(w, dormer(s))
      for (const g of [-1, 1]) {
        const y = s + g * DH, f = (v: V3[]) => { for (let i = 1; i + 1 < v.length; i++) if (g > 0) P.roof.tri(v[0], v[i + 1], v[i]); else P.roof.tri(v[0], v[i], v[i + 1]) }
        // Cut edge of the eave beside the dormer, the brick cheek, and the dormer's own roof.
        f([w.p(y, T, OE), w.p(y, E, OE), w.p(y, E + OE * M, 0), w.p(y, WT, 0)])
        const c = [w.p(y, E + OE * M, 0), w.p(y, zc, 0), w.p(y, zc, back(zc))] as const; if (g > 0) P.brick.tri(c[0], c[2], c[1]); else P.brick.tri(...c)
        const z = s + g * D.half; sheet('roof', [w.p(z, D.e, D.out), w.p(z, D.e, Math.min(0, back(D.e))), w.p(s, D.r, back(D.r)), w.p(s, D.r, D.out)])
      }
    }
  }
  const west = facing(k, 'w', -XW), door = { s: -0.26, h: 0.68 }
  const front = [-4.7, -0.22], sills = [5.52, 7.34] as const
  const wh = [...front.map((s) => lancet(west, s, ...sills)), sash(west, -4.66, 0.55, 2.22, 4.42), square(door.s, door.h - 0.13, DECK, 4.3)]
  side(west, -YN, -YI, -YN - 0.58, YP * -1 - HALF, [-YN - 0.58, -YP], front, wh)
  side(facing(k, 'e', XE), YI, YN, YP + HALF, YN + 0.58, [-YP * -1, YN + 0.58], [])
  // The gable block: the return beside the porch, the rear half of its north side, and the south side.
  const north = facing(k, 'n', YI), south = facing(k, 's', -YS), sd = [-3, 3]
  const xl = XR - HALF, xr = XR + HALF
  side(north, -XW, -GW, -xl, -GW + OG, [-XR, -GW + OG], [], [sash(north, 4.53, 0.55, 2.12, 4.35)])
  side(north, -GE, -XE, -GE - OG, -xr, [-GE - OG, -XR], [])
  side(south, GW, GE, GW - OG, GE + OG, [GW - OG, GE + OG], sd, [...sd.map((s) => lancet(south, s, ...sills)), ...sd.map((s) => sash(south, s, 0.55, 2.22, 4.42))])

  // ---- Gable ends
  const end = (w: Wall, s: number, holes: Pt[][], z0: number) => { const g = main(s), u = under(g), h = 2.78, z = u[1][1] - h * M; pierced(P.brick, w, [[s - h, Z0], [s + h, Z0], [s + h, z], u[1], [s - h, z]], detail ? holes : []); verge(w, g); quatrefoil(w, s, 8.27); line(w, s, z0) }
  const gw = facing(k, 'w', -GW), gn = facing(k, 'n', YN), ge = facing(k, 'e', GE)
  end(gw, -YP, [lancet(gw, -YP, 5.52, 7.34)], Z0)
  end(gn, -XR, [lancet(gn, -XR, 5.52, 7.34), sash(gn, -XR, 0.52, 2.22, 4.4)], Z0)
  end(ge, YP, [lancet(ge, YP, 5.52, 7.34), sash(ge, YP, 0.55, 2.22, 4.42)], Z0)

  // ---- Front door
  if (detail) {
    const d = square(door.s, door.h - 0.13, DECK, 4.3); reveal(P.door, west, d, -0.16); west.rect('door', door.s - 0.55, door.s + 0.55, DECK, 3.88, -0.16); west.rect('window', door.s - 0.55, door.s + 0.55, 3.88, 4.3, -0.13)
    band(P.door, west, [d[1], d[2], d[3], d[0]], [[door.s + door.h, DECK], [door.s + door.h, 4.45], [door.s - door.h, 4.45], [door.s - door.h, DECK]], 0.05, 0, 'line')
    for (const g of [-1, 1]) for (const [a, b] of [[1.85, 2.5], [2.72, 3.7]]) west.block('arch', door.s + g * 0.25 - 0.15, door.s + g * 0.25 + 0.15, a, b, -0.16, -0.14)
  } else { west.rect('door', door.s - door.h, door.s + door.h, DECK, 4.45, 0.05); west.rect('window', door.s - 0.5, door.s + 0.5, 3.9, 4.3, 0.08) }

  // ---- Bay window
  {
    const x = -7.08, y0 = -5.2, y1 = -2.55, r = rect(x, GW, y0, y1), f = facing(k, 'w', -x), n = facing(k, 'n', y1), s = facing(k, 's', -y0), c = -(y0 + y1) / 2
    k.ring(rect(x + 0.06, GW, y0 + 0.06, y1 - 0.06)).forEach((w, i) => { if (i !== 1) w.rect('brick', 0, w.L, Z0, 1.43) })
    const panes: [Wall, number, number][] = [[f, c - 0.63, 0.4], [f, c + 0.63, 0.4], [n, 6.64, 0.27], [s, -6.64, 0.27]]
    for (const [w, a, b] of [[f, -y1, -y0], [n, -GW, -x], [s, x, GW]] as [Wall, number, number][]) {
      const g = panes.filter((p) => p[0] === w).map(([, m, h]) => square(m, h, 2.22, 4.17))
      pierced(P.trim, w, [[a, 1.43], [b, 1.43], [b, 4.72], [a, 4.72]], detail ? g : [])
      if (!detail) { for (const q of g) pierced(P.window, w, q, [], 0.04); continue }
      for (const q of g) { reveal(P.trim, w, q, -0.1); pierced(P.window, w, q, [], -0.1); w.rect('trim', q[0][0], q[1][0], 3.17, 3.23, -0.06); const [u, v] = [q[0][0] - 0.06, q[1][0] + 0.06]; for (const [z0, z1] of [[1.6, 1.88], [4.36, 4.6]]) band(P.inlay, w, square((u + v) / 2, (v - u) / 2 - 0.05, z0 + 0.05, z1 - 0.05), square((u + v) / 2, (v - u) / 2, z0, z1), 0.012, 0.012, true) }
      w.block('trim', a - (w === n ? 0 : 0.07), b + (w === s ? 0 : 0.07), 2.05, 2.15, 0, 0.07, true)
    }
    if (detail) for (const [w, m] of [[f, -y1 + 0.1], [f, c], [f, -y0 - 0.1], [n, -x - 0.1], [n, -GW - 0.12], [s, x + 0.1], [s, GW + 0.12]] as [Wall, number][]) { w.block('trim', m - 0.05, m + 0.05, 4.5, 4.72, 0, 0.3, true); w.block('trim', m - 0.05, m + 0.05, 4.28, 4.5, 0, 0.13, true) }
    const o = rect(x - 0.4, GW, y0 - 0.4, y1 + 0.4), [a, b, d, e] = o.map(([p, q]): V3 => [p, q, 4.86])
    k.ring(o).forEach((w, i) => { if (i !== 1) w.rect('trim', 0, w.L, 4.72, 4.86) }); P.trim.cap(o.map(([p, q]): V3 => [p, q, 4.72]), false)
    const t0: V3 = [GW, -4.5, 5.38], t1: V3 = [GW, -3.25, 5.38]; sheet('roof', [e, a, t0, t1]); sheet('roof', [a, b, t0]); sheet('roof', [d, e, t1])
  }

  // ---- Porch in the angle of the T
  {
    const xo = -6.09, yo = 7.72, a: V3 = [xo, YI, 4.62], b: V3 = [xo, yo, 4.62], c: V3 = [XW, yo, 4.62], t0: V3 = [XW, YI, 5.36], t1: V3 = [XW, 5.6, 5.36]
    sheet('roof', [a, b, t1, t0]); sheet('roof', [b, c, t1])
    const fr = facing(k, 'w', -xo), fn = facing(k, 'n', yo)
    fr.rect('gutter', -yo, -YI, 4.48, 4.62); fn.rect('gutter', -XW, -xo, 4.48, 4.62); P.trim.cap(rect(xo, XW, YI, yo).map(([x, y]): V3 => [x, y, 4.48]), false)
    if (detail) { fr.block('gutter', -yo, -YI, 4.5, 4.62, 0, 0.1, true); for (const [x, y] of [[-6.13, YI - 0.12], [XW - 0.08, YN - 0.12]]) for (const w of k.ring(rect(x - 0.05, x + 0.05, y - 0.05, y + 0.05))) w.rect('gutter', 0, w.L, Z0, 4.5) }
    // Beam, posts, brackets.
    const bx = -5.4, ys = [7.04, 4.35, 1.58, YI + 0.1]
    k.box(rect(bx - 0.08, bx + 0.08, YI, 7.12), 4.22, 4.5, 'trim', 'trim', true); k.box(rect(bx + 0.08, XW, 6.96, 7.12), 4.22, 4.5, 'trim', 'trim', true)
    const post = (x: number, y: number) => {
      const sq = (h: number, z0: number, z1: number, under = false) => k.box(rect(x - h, x + h, y - h, y + h), z0, z1, 'trim', 'trim', under)
      if (!detail) { sq(0.11, DECK, 4.24); return }
      sq(0.15, DECK, 2.2); turned(P.trim, [x, y], [[0.17, 2.2], [0.1, 2.38], [0.1, 3.42], [0.15, 3.56]], 8, false); sq(0.13, 3.54, 3.76); sq(0.18, 3.76, 3.86, true); sq(0.09, 3.86, 4.24)
    }
    ys.forEach((y) => post(bx, y)); post(XW - 0.12, 7.04)
    if (detail) {
      const w = facing(k, 'w', -bx + 0.085), e = facing(k, 'e', bx + 0.085), nn = facing(k, 'n', 7.125), sn = facing(k, 's', -6.955)
      /** A cut bracket under the beam, `g` the way it reaches from the post. */
      const cut = (s: number, g: number, [a, b]: Wall[]) => { const q: Pt[] = [[s, 3.92], [s + g * 0.12, 4.0], [s + g * 0.14, 4.1], [s + g * 0.3, 4.14], [s + g * 0.32, 4.22], [s, 4.22]], v = g > 0 ? q : [...q].reverse(); const m = [...v].map(([x, z]): Pt => [-x, z]).reverse(); pierced(P.trim, a, v, [], -0.03); pierced(P.trim, b, m, [], -0.03) }
      ys.forEach((y, i) => { if (i) cut(-y - 0.09, -1, [w, e]); if (i < 3) cut(-y + 0.09, 1, [w, e]); if (i < 3) k.box(rect(bx - 0.36, bx - 0.08, y - 0.05, y + 0.05), 4.28, 4.48, 'trim', 'trim', true) })
      cut(-bx - 0.09, -1, [nn, sn]); cut(-XW + 0.21, 1, [nn, sn])
      for (let i = 0; i < 3; i++) { const [s0, s1] = [-ys[i] + 0.22, -ys[i + 1] - 0.22], m = (s0 + s1) / 2; for (const [p, q] of [[s0, m - 0.16], [m - 0.07, m + 0.07], [m + 0.16, s1]]) band(P.inlay, w, square((p + q) / 2, (q - p) / 2 - 0.03, 4.32, 4.4), square((p + q) / 2, (q - p) / 2, 4.29, 4.43), 0.01, 0.01, true) }
    }
    // Deck on brick, balustrade, and the steps with their railings.
    const dx = -5.65, d = rect(dx, XW, YI, 7.25), fd = facing(k, 'w', -dx)
    k.box(k.inset(d, 0.12), Z0, 1.36, 'brick'); k.box(d, 1.36, DECK, 'trim', detail ? 'inlay' : 'roof', true)
    const [s0, s1] = [-1.2, 1.1], n = detail ? 6 : 3, run = 1.8, rise = (DECK - 0.7) / n
    for (let i = 1; i <= n; i++) { const o = (run * i) / n, z = DECK - rise * (i - 1); fd.rect('brick', s0, s1, i < n ? z - rise : Z0, z, o); fd.level('brick', s0, s1, z, 0, o); for (const [q, u] of [[s0, false], [s1, true]] as [number, boolean][]) fd.cross('brick', q, Z0, z, o - run / n, o, u) }
    if (detail) {
      const z = 2.16
      ys.slice(0, 3).forEach((y, i) => railing(k, 'trim', [bx, y - 0.15, z], [bx, i < 2 ? ys[i + 1] + 0.15 : 1.25, z], i < 2 ? 12 : 1))
      railing(k, 'trim', [bx + 0.15, 7.04, z], [XW - 0.27, 7.04, z], 8)
      for (const y of [1.17, -1.07]) { const u: V3 = [bx - 0.1, y, 2.42], v: V3 = [dx - run + 0.05, y, 1.5]; railing(k, 'trim', u, v, 7, 0.62); for (const [x, a, c] of [[v[0], Z0, 1.6], ...(y > 0 ? [[u[0], DECK, 2.55]] : [])]) { k.box(rect(x - 0.08, x + 0.08, y - 0.08, y + 0.08), a, c, 'trim'); k.box(rect(x - 0.12, x + 0.12, y - 0.12, y + 0.12), c, c + 0.06, 'trim', 'trim', true) } }
      for (const y of [5.43, 0.26]) { turned(P.gutter, [-4.4, y], [[0.015, 4.0], [0.015, 4.48]], 4, false); turned(P.gutter, [-4.4, y], [[0.13, 3.98], [0.03, 4.08]], 6); turned(P.lantern, [-4.4, y], [[0.05, 3.7], [0.11, 3.98]], 6, false); P.lantern.cap([[-4.44, y - 0.04, 3.7], [-4.36, y - 0.04, 3.7], [-4.36, y + 0.04, 3.7], [-4.44, y + 0.04, 3.7]], false) }
    } else for (const y of [1.17, -1.07]) bar(P.trim, [bx - 0.1, y, 2.4], [dx - run, y, 1.45], 0.06, 0.09)
    if (!detail) { const f = facing(k, 'w', -bx + 0.02); f.rect('trim', -7.04, -1.25, 2.02, 2.16); f.behind('trim', -7.04, -1.25, 2.02, 2.16) }
  }

  // ---- Rear wing: a steep roof of its own, and the lean-to that was a porch
  {
    const x1 = 6.95, X = 7.4, y1 = 7.4, yr = 4.98, y0 = 2.55, ez = 4.45, r = ez + (7.85 - yr) * M, e = facing(k, 'e', x1), n = facing(k, 'n', y1), z1 = 4.6, zl = 3.5, yl = -0.35
    const at = (z: number) => XR + HALF - (z - E) / M, g: Gable = { s: yr, half: 7.85 - yr, e: ez, r, out: X - x1, deep: 0.32 }, u = under(g), zy = u[1][1] - (y1 - yr) * M
    pierced(P.brick, e, [[yl, Z0], [y1, Z0], [y1, zy], u[1], [y0, zy], [y0, z1 - 0.2], [yl, zl - 0.12]], [])
    n.rect('brick', -x1, -XE, Z0, 4.45 - 0.12 + 0.45 * M); facing(k, 's', -yl).rect('brick', XE, x1, Z0, zl - 0.1)
    const back = at(r), ze = E
    // Slopes run into the stem's east roof and wall.
    const cross = (s: number): V3[] => { const y = yr + s * ((r - ze) / M); return [[X, yr, r], [back, yr, r], [at(ze), y, ze], [XE, y, ze]] }
    const N = cross(1), S = cross(-1), end = 2.11
    sheet('roof', [N[0], N[1], N[2], N[3], [XE, 7.85, ez], [X, 7.85, ez]]); sheet('roof', [S[0], S[1], S[2], S[3], [XE, end, ez], [X, end, ez]])
    verge(e, g)
    const fn = facing(k, 'n', 7.85); fn.rect('gutter', -X, -XE, ez - 0.13, ez); P.trim.quad([X, 7.85, ez - 0.13], [XE, 7.85, ez - 0.13], [XE, y1, ez - 0.13 + 0.45 * M], [X, y1, ez - 0.13 + 0.45 * M])
    sheet('roof', [[X, end, ez], [XE, end, ez], [XE, -0.75, 3.35], [X, -0.75, 3.35]]); sheet('trim', [[X, end, ez - 0.14], [XE, end, ez - 0.14], [XE, -0.75, 3.21], [X, -0.75, 3.21]], false)
    facing(k, 's', 0.75).rect('trim', XE, X, 3.21, 3.35); pierced(P.trim, facing(k, 'e', X), [[-0.75, 3.21], [end, ez - 0.14], [end, ez], [-0.75, 3.35]], [])
  }

  // ---- Chimneys
  for (const [x, y, hx, hy, z0] of [[-0.05, -4.15, 0.42, 0.6, 9.4], [1.55, 4.85, 0.45, 0.6, 7.2]]) {
    const r = rect(x - hx, x + hx, y - hy, y + hy), top = 11.25
    k.box(r, z0, detail ? top - 0.22 : top, 'brick'); if (detail) k.box(k.inset(r, -0.07), top - 0.22, top, 'trim', 'gutter', true)
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-fields-house', `gso-fields-house${d ? '.detail' : ''}.glb`, 0, 0)
