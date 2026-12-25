/**
 * St. Ludgerus, Essen-Werden: the late Romanesque abbey church of 1275 over the graves of St. Ludger and his family. Two churches in
 * line: a west block with its square tower, then nave, transept with an eight-sided crossing tower under a folded
 * copper spire, choir with a gabled five-sided apse, and the low Ludgerus crypt east of it. Quarry stone and tuff.
 *
 * Frame while drawing: x along the nave to the east (bearing 351: x points 81 degrees), y to its left, origin 7.00455, 51.38801;
 * heights are metres over 59.8 m a.s.l. (the lowest ground at the walls is 60.1).
 *
 * SOURCES
 * - Plan: OpenStreetMap way 26498173 (ODbL).
 * - Wall lines, eaves, ridges, spire, crypt roofs: DOM, DGM, DOP and LoD2, Geobasis NRW,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/, dl-de/zero-2-0.
 * - Photos, all https://commons.wikimedia.org/wiki/File:<title>:
 *   St-Ludgerus-Essen-Werden-2026.jpg (Mituxy, CC BY 4.0)
 *   Essen-Werden, Brückstr. 52, Basilika St. Ludgerus, von NW.jpg (Im Fokus, CC BY 4.0)
 *   Essen StLudger von NW1.jpg (Beckstet, CC BY-SA 3.0)
 *   Essen StLudger von O1.jpg (Beckstet, CC BY-SA 3.0)
 *   Essen Basilika St. Ludgerus Chor.jpg (Zairon, CC BY-SA 4.0)
 *   Essen Werden - Basilika ex 01 ies.jpg (Frank Vincentz, CC BY-SA 3.0)
 *   Essen Werden - Basilika ex 02 ies.jpg (Frank Vincentz, CC BY-SA 3.0)
 *   Essen Werden - Basilika ex 04 ies.jpg (Frank Vincentz, CC BY-SA 3.0)
 *   Essen Werden - Basilika ex 05 ies.jpg (Frank Vincentz, CC BY-SA 3.0)
 *   Essen Werden - Basilika ex 08 ies.jpg (Frank Vincentz, CC BY-SA 3.0)
 *   Essen Basilika St. Luidger 2.jpg (Zairon, CC BY-SA 3.0)
 *   Essen Basilika St. Luidger 3.jpg (Zairon, CC BY-SA 3.0)
 *   Essen Basilika St. Luidger 4.jpg (Zairon, CC BY-SA 3.0)
 *   Essen Basilika St. Luidger Front.jpg (Zairon, CC BY-SA 3.0)
 *   Essen Kloster Werden Dom Totale 1.jpg (Stahlkocher, CC BY-SA 3.0)
 *   P5240002.JPG (Christian Demski, CC BY-SA 2.5)
 *   NRW, Essen, Werden - Abteikirche Sankt Ludgerus.jpg (Островский Александр, Киев, CC BY-SA 3.0)
 *   Abtei-Werden-Essen-Ehrenhof-2026.jpg (Tuxyso, CC BY-SA 4.0)
 *   Ludgerus-Dom3.jpg (Juergen goevert, CC BY-SA 3.0)
 *   Ludgerus-Dom5.jpg (Juergen goevert, CC BY-SA 3.0)
 *   Ludgerus-dom-1.jpg (Juergen goevert, CC BY-SA 3.0)
 *   St. Ludgerus Kirche in Essen Werden bei Nacht.jpg (PlaneHead, CC BY-SA 3.0)
 *
 * MEASURED: plan, eaves, ridges and roof planes (height model); gables, windows, friezes, portals, the octagon and the west tower on the
 *   north, west and east sides (eight photos solved as cameras against the height model, then rectified).
 * ESTIMATED: depths of reveals; the platform, steps and lion before the north-west portal (two grazing photos); the west porch's
 *   vaulted room and front arch (one photo from inside, the pier from the north-west); the statue's shape; the
 *   crypt's north openings (one photo). The transept's north porch stands 1.6 m beyond the OSM outline.
 * INVENTED: the lower south side. No free photo shows it: the aisle has the north side's upper windows, the transept's south front copies
 *   the north one without its porch, the sacristy's gable has two windows, the clerestory mirrors the north side.
 * COLOUR: six materials. The gilded ball, crosses and clock numerals take the tuff, doors, louvres, clock faces and the dark bronze the slate, the brown
 *   sandstone of portal and porch the quarry stone. The low roofs were green, then renewed (red-brown 2009, grey-brown 2016 on).
 * NIGHT: windows are dark in every night photo, so they do not glow; floodlight on the north and west sides, the west tower, the octagon
 *   with its spire and the choir, as photographed in 2011. The lit twin window of the west porch is left dark.
 * LEFT OUT: the iron wall anchors, downpipes, the leading of the windows (dark on dark), roof seams, the scaffolding in the aerial photo.
 */
import {
  arch, at, ball, bar, box, cone, coupled, crossOn, disc, ext, faceAt, facing, lid, plane, plate, poly, portal, post, prism, rect, relief, rim, ring, roundArch, saveModel, strip,
  type Cut, type Face, type Kit, type XY,
} from './essen-muenster'
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'essen-st-ludgerus-werden'
const E = 0, N = 90, W = 180, S = -90

// ---------------------------------------------------------------- measured frame (metres; z over 59.8 m a.s.l.)
const ZE = 21.65, ZR = 26.9, OV = 0.32, TH = 0.3 // eaves, ridge, overhang and thickness of the four main roofs
const NAVE = { c: -2.35, hw: 5.75 }, CHOIR = { c: -1.95, hw: 5.6 }, NARM = { c: 8.87, hw: 5.45 }, SARM = { c: 9.47, hw: 5.27 }
const XW = -34.95, XT0 = -29, XT1 = -18.7, XC = 24.45, YN = 14.2, YS = -17.9
const T = { x: -23.85, y: -2.2, h: 5.15 }
const O = { x: 9.3, y: -1.72, ap: 5.15 }
const O8 = Math.tan(Math.PI / 8)

export type Mats = { rub: Part; tuf: Part; slate: Part; sheet: Part; cu: Part; glass: Part }

// ---------------------------------------------------------------- helpers of this church
type Arc = { c: number; r: number; zs: number }
/** `n` equal small arches between u0 and u1; `top` gives the height of each crown. */
const arcs = (u0: number, u1: number, n: number, top: (u: number) => number): Arc[] => {
  const t = 0.17, w = (u1 - u0 + t) / n, r = (w - t) / 2
  return Array.from({ length: n }, (_: unknown, i: number): Arc => { const c = u0 + r + i * w; return { c, r, zs: top(c) - r } })
}
/** The outline of a sunk wall field whose upper edge is a round-arch frieze; the first and last arch touch its sides. */
function fieldOutline(z0: number, a: Arc[], drop = 0.2, seg = 4): XY[] {
  const last = a[a.length - 1], p: XY[] = [[a[0].c - a[0].r, z0], [last.c + last.r, z0]]
  for (let i = a.length - 1; i >= 0; i--) {
    const { c, r, zs } = a[i]
    for (let k = 0; k <= seg; k++) { const t = (Math.PI * k) / seg; p.push([c + r * Math.cos(t), zs + r * Math.sin(t)]) }
    if (i) { const b = Math.min(zs, a[i - 1].zs) - drop; p.push([c - r, b], [a[i - 1].c + a[i - 1].r, b]) }
  }
  return p
}
/** The part of a polygon above (up) or below a level line, as one or more polygons. */
function cutLevel(p: XY[], z: number, up: boolean): XY[][] {
  const keep = (q: XY) => (up ? q[1] > z : q[1] < z), chains: XY[][] = [], n = p.length
  const x = (a: XY, b: XY): XY => [a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]), z]
  const s = p.findIndex((q: XY, i: number) => keep(q) && !keep(p[(i + n - 1) % n]))
  if (s < 0) return keep(p[0]) ? [p] : []
  let cur: XY[] | null = null
  for (let k = 0; k < n; k++) {
    const i = (s + k) % n, a = p[i], b = p[(i + 1) % n]
    if (keep(a)) { if (!cur) cur = [x(p[(i + n - 1) % n], a)]; cur.push(a); if (!keep(b)) { cur.push(x(a, b)); chains.push(cur); cur = null } }
  }
  // chains whose ends are neighbours along the line belong to one polygon
  const out: XY[][] = []
  while (chains.length) {
    let c = chains.shift() as XY[]
    for (;;) {
      const e = c[c.length - 1][0], dir = up ? 1 : -1 // walking counter-clockwise the inside lies along +u above the line, -u below
      const ends = [c[0][0], ...chains.map((q: XY[]) => q[0][0])], d = ends.map((u: number) => (u - e) * dir), best = d.reduce((m: number, v: number, i: number) => (v > -1e-9 && (m < 0 || v < d[m]) ? i : m), -1)
      if (best <= 0) break
      c = [...c, ...chains.splice(best - 1, 1)[0]]
    }
    out.push(c)
  }
  return out
}
/** A sunk field in a wall face: `m` below the level `split`, `m2` above it, with openings. */
function sunk(m: Part, side: Part, f: Face, p: XY[], d: number, cuts: Cut[], split?: { z: number; m2: Part }) {
  if (d) rim(side, f, p, d, 0, true)
  if (!split) plane(m, f, p, d, cuts.map((c: Cut) => c.p))
  else for (const up of [false, true]) for (const q of cutLevel(p, split.z, up)) {
    const [lo, hi] = [Math.min(...q.map((a: XY) => a[0])), Math.max(...q.map((a: XY) => a[0]))]
    plane(up ? split.m2 : m, f, q, d, cuts.filter((c: Cut) => (c.p[0][1] > split.z) === up && c.p[0][0] > lo && c.p[0][0] < hi).map((c: Cut) => c.p))
  }
  for (const c of cuts) { if (c.d !== d) rim(c.side ?? m, f, c.p, c.d, d, true); if (!c.open) relief(c.m ?? m, f, c.p, c.d, c.in ?? []) }
}
/** A flat plate roof over a convex ring (top side), `th` thick measured upright, closed all round. */
function slab(m: Part, top: V3[], th = 0.24) {
  const lo = top.map((p: V3): V3 => [p[0], p[1], p[2] - th]), c = [0, 1, 2].map((k: number) => top.reduce((s: number, p: V3) => s + p[k] / top.length, 0))
  facing(m, top, [c[0], c[1], c[2] + 99]); facing(m, lo, [c[0], c[1], c[2] - 99])
  top.forEach((a: V3, i: number) => { const j = (i + 1) % top.length, b = top[j], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2; facing(m, [a, b, lo[j], lo[i]], [x + (x - c[0]) * 9, y + (y - c[1]) * 9, (a[2] + b[2]) / 2 - th / 2]) })
}
/** A saddle roof along x or y from a to b over a wall of half width hw, as one closed bent plate. */
function saddle(m: Part, axis: 'x' | 'y', c: number, hw: number, a: number, b: number, ends: string, ze = ZE, zr = ZR, ov = OV, th = TH) {
  const P = (s: number, u: number, z: number): V3 => (axis === 'x' ? [s, c + u, z] : [c + u, s, z]), w = hw + ov, mid = (a + b) / 2
  for (const s of [-1, 1]) {
    facing(m, [P(a, s * w, ze), P(b, s * w, ze), P(b, 0, zr), P(a, 0, zr)], P(mid, s * 40, 99))
    facing(m, [P(a, s * w, ze - th), P(b, s * w, ze - th), P(b, 0, zr - th), P(a, 0, zr - th)], P(mid, -s * 40, -99))
    facing(m, [P(a, s * w, ze - th), P(b, s * w, ze - th), P(b, s * w, ze), P(a, s * w, ze)], P(mid, s * 99, ze))
    for (const [e, k] of [[a, 'a'], [b, 'b']] as [number, string][]) if (ends.includes(k)) facing(m, [P(e, s * w, ze - th), P(e, 0, zr - th), P(e, 0, zr), P(e, s * w, ze)], P(e + Math.sign(e - mid) * 9, 0, (ze + zr) / 2))
  }
}
/** The height of such a roof's middle plane at u. */
const roofZ = (hw: number, u: number, ze = ZE, zr = ZR, ov = OV, th = TH) => zr - ((zr - ze) * Math.abs(u)) / (hw + ov) - th / 2
/** The outline of a gable wall under it, from z0, u0 to u1 around 0. */
const gable = (hw: number, z0: number): XY[] => [[-hw, z0], [hw, z0], [hw, roofZ(hw, hw)], [0, roofZ(hw, 0)], [-hw, roofZ(hw, hw)]]
/** A folded roof: a fan from the tip over a ring of gable peaks and valleys, with a fascia and a soffit back to the wall. */
function foldRoof(m: Part, wall: V3[], tip: V3, ov: number, th: number) {
  const c: XY = [tip[0], tip[1]], far = Math.max(...wall.map((p: V3) => Math.hypot(p[0] - c[0], p[1] - c[1])))
  const out = wall.map((p: V3): V3 => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]), k = 1 + ov / Math.min(l, far); return [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k, p[2]] })
  const n = wall.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = out[i], b = out[j], p = wall[i], q = wall[j]
    const a1: V3 = [a[0], a[1], a[2] - th], b1: V3 = [b[0], b[1], b[2] - th]
    facing(m, [a, b, tip], [(a[0] + b[0]) * 5 - 9 * c[0], (a[1] + b[1]) * 5 - 9 * c[1], tip[2] + 60])
    if (!ov) continue
    facing(m, [a1, b1, b, a], [(a[0] + b[0]) * 5 - 9 * c[0], (a[1] + b[1]) * 5 - 9 * c[1], a[2]])
    const k = 0.985, p1: V3 = [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k, p[2] - th], q1: V3 = [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k, q[2] - th]
    facing(m, [p1, q1, b1, a1], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -99])
  }
}

export function build(D: boolean): Mats {
  const rub = new Part(), tuf = new Part(), slate = new Part(), sheet = new Part(), cu = new Part(), glass = new Part()
  const K: Kit = { D, wall: tuf, trace: tuf, win: glass, dark: slate, roof: slate }
  const gp = D ? 0.1 : 0 // the folded roofs' walls end inside the roof plate
  const dp = D ? 0.16 : 0, nA = D ? 6 : 3
  /** A round-headed window with a stepped tuff reveal; d = the face it is cut into. */
  const rw = (c: number, hw: number, z0: number, zt: number, d = 0, rv = 0.24, m: Part = glass): Cut =>
    D ? { p: roundArch(c, hw + rv, z0 - 0.12, zt + rv, 5), d: d - 0.14, m: tuf, side: tuf, in: [{ p: roundArch(c, hw, z0, zt, 5), d: d - 0.5, m, side: tuf }] }
      : { p: roundArch(c, hw + rv * 0.4, z0, zt + rv * 0.4, 2), d: d - 0.35, m, side: tuf }
  /** A plain round-headed opening in the rubble. */
  const slit = (c: number, hw: number, z0: number, zt: number, m: Part = glass): Cut => ({ p: roundArch(c, hw, z0, zt, D ? 5 : 1), d: D ? -0.5 : -0.35, m })
  /** The clerestory's eight-petalled windows in their round ring. */
  const petal = (c: number, z: number, R: number, d: number): Cut => {
    const q = 0.64 * R, r = 0.36 * R, p: XY[] = [], w = [-65.5, ...(D ? [-22, 22] : [0])]
    for (let k = 0; k < 8; k++) for (const o of w) { const a = ((45 * k + 22.5) * Math.PI) / 180, b = a + (o * Math.PI) / 180; p.push([c + q * Math.cos(a) + r * Math.cos(b), z + q * Math.sin(a) + r * Math.sin(b)]) }
    return { p: disc(c, z, R * 1.3, D ? 18 : 8, 0.5), d: D ? d - 0.12 : d, m: tuf, side: tuf, in: [{ p: D ? p : disc(c, z, R * 0.96, 8), d: d - (D ? 0.48 : 0.35), m: glass, side: tuf }] }
  }
  /** The moulded cornice under an eave: d outwards, between u0 and u1. */
  const cornice = (f: Face, u0: number, u1: number, zt: number, h = 0.7, ends = '') =>
    ext(tuf, f, D ? [[-0.05, zt - h], [0.07, zt - h], [0.1, zt - h * 0.62], [0.2, zt - h * 0.42], [0.24, zt], [-0.05, zt]] : [[-0.02, zt - h], [0.2, zt - h * 0.5], [0.2, zt]], u0, u1, D ? [5] : [2], ends)
  /** The raking cornice under a gable's verge. */
  const rake = (f: Face, hw: number, ze: number, zr: number, w = 0.55, d = 0.16) => D && strip(tuf, f, [[-hw - 0.1, ze - w * 0.95], [0, zr - w * 0.95], [hw + 0.1, ze - w * 0.95]], w, -0.03, d, false, true)

  // =================================================================================== the four arms' roofs
  saddle(slate, 'x', NAVE.c, NAVE.hw, XT1 - 0.1, O.x, 'a')
  saddle(slate, 'x', NAVE.c, NAVE.hw, XW - 0.28, XT0 + 0.1, 'ab')
  saddle(slate, 'y', NARM.c, NARM.hw, O.y, YN + 0.28, 'b')
  saddle(slate, 'y', SARM.c, SARM.hw, YS - 0.28, O.y, 'a')
  saddle(slate, 'x', CHOIR.c, CHOIR.hw, O.x, XC + 0.28, 'b')

  if (D) for (const x of [-10.9, -3.2]) { // small triangular vents in the slates
    const o = { y: 1.9 }
    const z = (y: number) => ZR - ((ZR - ZE) * (y - NAVE.c)) / (NAVE.hw + OV), a: V3 = [x - 0.55, o.y, z(o.y) - 0.02], b: V3 = [x + 0.55, o.y, z(o.y) - 0.02], t: V3 = [x, o.y, z(o.y) + 0.62], y1 = o.y - 0.62 / ((ZR - ZE) / (NAVE.hw + OV)), k: V3 = [x, y1, z(y1)]
    facing(slate, [a, b, t], [x, 40, 25]); facing(slate, [a, t, k], [x - 20, 0, 40]); facing(slate, [b, t, k], [x + 20, 0, 40])
  }

  const zw = roofZ(NAVE.hw, NAVE.hw) // where the side walls end, inside the roof plate
  const fr = (u: number) => 20.75 + 0 * u // crowns of the eaves friezes
  /** A clerestory or transept side wall: tuff frame, sunk rubble field with the frieze, windows. */
  const side = (f: Face, u0: number, u1: number, z0: number, l: number, r: number, wins: (d: number) => Cut[], gap?: { c: number; hw: number; zt: number }) => {
    const a = u0 + l, b = u1 - r, k = (x: number) => Math.max(1, Math.round(x / 0.72))
    const A = !gap ? arcs(a, b, k(b - a), fr) : [...arcs(a, gap.c - gap.hw - 0.17, k(gap.c - gap.hw - 0.17 - a), fr), { c: gap.c, r: gap.hw, zs: gap.zt - gap.hw }, ...arcs(gap.c + gap.hw + 0.17, b, k(b - gap.c - gap.hw - 0.17), fr)]
    const p = D ? fieldOutline(z0 + 0.02, A) : rect(a, b, z0 + 0.02, gap ? 20.85 : 20.45)
    plane(tuf, f, rect(u0, u1, z0, zw), 0, [p]); sunk(rub, tuf, f, p, -dp, wins(-dp))
    cornice(f, u0, u1, ZE - TH + 0.02)
  }

  // =================================================================================== nave and west front: clerestory
  {
    const fN = faceAt(0, NAVE.c + NAVE.hw, N), fS = faceAt(0, NAVE.c - NAVE.hw, S), xs = [1, -3.75, -8.7, -13.4]
    for (const [f, s] of [[fN, -1], [fS, 1]] as [Face, number][]) {
      const R = 1.22, z = 18.5, uu = (x: number) => s * x
      const [n0, n1] = [uu(XT1), uu(s < 0 ? NARM.c - NARM.hw : SARM.c - SARM.hw)].sort((a: number, b: number) => a - b)
      side(f, n0, n1, 16, s < 0 ? 0.25 : 1.1, s < 0 ? 1.1 : 0.25, (d: number) => xs.map((x: number) => petal(uu(x), z, R, d)))
      const [w0, w1] = [uu(XW), uu(XT0)].sort((a: number, b: number) => a - b)
      side(f, w0, w1, 0, s < 0 ? 0.2 : 0.95, s < 0 ? 0.95 : 0.2, (d: number) => [petal(uu(-32), z, R, d)])
    }
  }
  for (const [x, d, z0] of [[XT1, W, 16], [XT0, E, 14]] as V3[]) for (const [y0, y1] of [[T.y + T.h - 0.05, NAVE.c + NAVE.hw], [NAVE.c - NAVE.hw, T.y - T.h + 0.05]] as XY[]) // the walls' ends beside the tower
    facing(tuf, [[x, y0, z0], [x, y1, z0], [x, y1, roofZ(NAVE.hw, y1 - NAVE.c)], [x, y0, roofZ(NAVE.hw, y0 - NAVE.c)]], [x + (d === W ? -9 : 9), y0, 17])
  // the west gable with its great window
  {
    const f = faceAt(XW, NAVE.c, W), hw = NAVE.hw, zt = (u: number) => roofZ(hw, u) - 1.25, nA2 = 15
    const p = D ? fieldOutline(8, arcs(-hw + 0.85, hw - 0.85, nA2, zt)) : [[-hw + 0.85, 8], [hw - 0.85, 8], [hw - 0.85, zt(hw - 0.85) - 0.2], [0, zt(0) - 0.2], [-hw + 0.85, zt(hw - 0.85) - 0.2]] as XY[]
    const g = -dp, wz0 = 10.9
    const win: Cut = D
      ? { p: arch(0, 2.45, wz0 - 0.3, 18.5, 21.1, 8), d: g - 0.1, m: tuf, side: tuf, in: [{ p: arch(0, 2.1, wz0 - 0.15, 18.4, 20.65, 8), d: g - 0.22, m: tuf, side: tuf, in: [{ p: arch(0, 1.78, wz0, 18.3, 20.25, 8), d: g - 0.42, m: glass, side: tuf }] }] }
      : { p: arch(0, 2.3, wz0, 18.4, 20.85, 4), d: g - 0.2, m: tuf, side: tuf, in: [{ p: arch(0, 1.8, wz0, 18.3, 20.25, 4), d: g - 0.4, m: glass, side: tuf }] }
    const d0 = g - (D ? 0.42 : 0.4), d1 = d0 + (D ? 0.18 : 0.08), wd = D ? 0.14 : 0.2, B = (a: XY, b: XY, w = wd) => bar(tuf, f, a, b, w, d0, d1, false)
    B([0, wz0], [0, 17.8], wd * 1.3); for (const s of [-1, 1]) B([s * 0.9, wz0], [s * 0.9, D ? 15.75 : 17.6])
    if (D) for (const s of [-1, 1]) strip(tuf, f, disc(s * 0.9, 16.95, 0.77, 14, 0), wd, d0, d1, true)
    strip(tuf, f, disc(0, 18.92, 1.13, D ? 16 : 8, 0), wd * 1.15, d0, d1, true)
    if (D) {
      for (const u of [-1.35, -0.45, 0.45, 1.35]) strip(tuf, f, [[u - 0.42, 15.7], [u - 0.26, 16.02], [u, 16.14], [u + 0.26, 16.02], [u + 0.42, 15.7]], 0.1, d0, d1)
      for (const [c, z, r, n] of [[-0.9, 16.95, 0.68, 6], [0.9, 16.95, 0.68, 6], [0, 18.92, 1.02, 8]] as number[][]) {
        for (let k = 0; k < n; k++) { const a = (2 * Math.PI * k) / n; bar(tuf, f, [c + r * 0.55 * Math.cos(a), z + r * 0.55 * Math.sin(a)], [c + r * Math.cos(a), z + r * Math.sin(a)], 0.09, d0, d1 - 0.06) }
      }
    }
    // blind pointed arches beside it, three medallions above
    const cuts: Cut[] = [win]
    for (const s of [-1, 1]) cuts.push({ p: arch(s * 3.72, 1.08, D ? 9.6 : 12, 19.35, 20.85, D ? 6 : 2), d: g - 0.14, m: rub, side: tuf })
    for (const [u, z] of [[-1.72, 22.5], [1.72, 22.5], [0, 23.95]] as XY[]) if (D) cuts.push({ p: disc(u, z, 0.46, 12), d: g - 0.07, m: tuf, side: tuf, in: [{ p: disc(u, z, 0.31, 8), d: g - 0.2, m: slate }] })
    plane(tuf, f, gable(hw, 0), 0, [p]); sunk(rub, tuf, f, p, g, cuts)
    rake(f, hw, roofZ(hw, hw) + TH / 2, ZR)
    if (D) rim(tuf, f, gable(hw, 0), -0.3, 0)
  }

  // =================================================================================== aisles
  const lean = (ytop: number, ztop: number, k: number) => (y: number) => ztop - (y - ytop) * k
  const zN = lean(3.4, 17, 0.455), zS = lean(-8.1, 16.75, -0.49), zCN = lean(3.65, 17.15, 0.565), zCS = lean(-7.55, 16.75, -0.51)
  const X0 = NARM.c - NARM.hw, X1 = NARM.c + NARM.hw, X2 = SARM.c - SARM.hw, X3 = SARM.c + SARM.hw
  const Y = { nw: 8.35, ne: 9.85, np: 10.3, sw: -13.25, se: -14.05, cn: 8.85, cs: -11.6 }
  const pl = (x0: number, x1: number, y0: number, y1: number, z: (y: number) => number) => slab(sheet, [[x0, y0, z(y0)], [x1, y0, z(y0)], [x1, y1, z(y1)], [x0, y1, z(y1)]])
  pl(XW - 0.25, -17.45, 3.2, Y.nw + 0.32, zN); pl(-17.45, X0 + 0.1, 3.2, Y.ne + 0.32, zN)
  pl(XW - 0.25, -18.2, -7.9, Y.sw - 0.32, zS); pl(-18.2, X2 + 0.1, -7.9, Y.se - 0.32, zS)
  pl(X1 - 0.1, 23.9 + 0.22, 3.45, Y.cn + 0.32, zCN); pl(X3 - 0.1, 24.95 + 0.22, -7.35, Y.cs - 0.32, zCS)
  for (const [a, b, z] of [[2.9, 3.25, zN], [-7.95, -7.3, zS]] as [number, number, (y: number) => number][]) facing(sheet, [[XT0 - 0.1, a, z(a)], [XT1 + 0.1, a, z(a)], [XT1 + 0.1, b, z(b)], [XT0 - 0.1, b, z(b)]], [T.x, a, 99]) // up to the tower
  const eave = (z: (y: number) => number, y: number) => z(y) - 0.12
  /** The aisles' cornice on small corbels. */
  const corbels = (f: Face, u0: number, u1: number, z: number, plain = false) => {
    ext(tuf, f, D ? [[-0.04, z - 0.42], [0.1, z - 0.42], [0.22, z - 0.18], [0.22, z], [-0.04, z]] : [[-0.02, z - 0.55], [0.2, z - 0.25], [0.2, z]], u0, u1, D ? [4] : [2])
    if (D && !plain) { const n = Math.round((u1 - u0) / 0.9); for (let i = 0; i < n; i++) { const c = u0 + ((u1 - u0) * (i + 0.5)) / n; box(tuf, f, c - 0.1, c + 0.1, z - 0.64, z - 0.41, -0.02, 0.11, 't') } }
  }
  { // north aisle, west part
    const f = faceAt(0, Y.nw, N), z = eave(zN, Y.nw)
    relief(rub, f, rect(17.4, 34.9, 0, z), 0, [slit(22.3, 0.48, 5.1, 7.5), slit(25.95, 0.48, 5.1, 7.5), D ? { p: roundArch(31.7, 0.62, 5.1, 7.65, 6), d: -0.3, side: tuf } : { p: roundArch(31.7, 0.6, 5.1, 7.6, 2), d: -0.25 }])
    corbels(f, 17.5, 34.95, z)
    if (D) box(tuf, f, 19.3, 34.95, 9.12, 9.3, -0.02, 0.08) // string course
    box(tuf, f, 17.3, 19.2, 0, z - 0.4, -0.02, 0.1, 'bt')
    // the step in plan between the two parts
    const e = faceAt(-17.4, Y.nw, W); plane(rub, e, [[-1.5, 0], [0, 0], [0, z], [-1.5, eave(zN, Y.ne)]], 0)
  }
  { // north aisle, east part: windows above triplets in blind arches
    const f = faceAt(0, Y.ne, N), z = eave(zN, Y.ne), cuts: Cut[] = []
    for (const u of [-1.12, 3.75, 8.72]) {
      cuts.push({ p: roundArch(u, 1.62, 5.05, 9.85, D ? 8 : 2), d: -0.18, side: tuf, in: [-0.92, 0, 0.92].map((o: number) => D ? { p: roundArch(u + o, 0.4, 5.12, (o ? 8.05 : 8.4) + 0.12, 4), d: -0.34, m: tuf, side: tuf, in: [{ p: roundArch(u + o, 0.25, 5.3, o ? 7.95 : 8.3, 4), d: -0.75, m: glass, side: tuf }] } : { p: roundArch(u + o, 0.34, 5.25, o ? 8.05 : 8.4, 1), d: -0.5, m: glass, side: tuf }) })
      if (D) strip(tuf, f, roundArch(u, 1.74, 5.05, 9.97, 8).slice(1).concat([[u - 1.74, 5.05]]), 0.24, -0.02, 0.07, false, true)
    }
    for (const u of [-1.12, 3.8, 8.72, 13.4]) cuts.push({ p: rect(u - 0.72, u + 0.72, 10.8, 13.05), d: D ? -0.04 : 0, m: tuf, side: tuf, in: [{ p: roundArch(u, 0.45, 10.95, 12.75, D ? 6 : 2), d: -0.42, m: glass, side: tuf }] })
    cuts.push({ p: rect(12.95, 16.95, 2.5, 8.6), d: 0, open: true }) // behind the portal block
    relief(rub, f, rect(-X0, 17.4, 0, z), 0, cuts)
    corbels(f, -X0, 17.5, z)
  }
  { // the north-west portal in its projecting block, up a flight of steps
    const f = faceAt(-14.95, Y.np, N), hw = 2.48, zt = 9.3, zf = 2.85
    const front: XY[] = [[-hw, 0], [hw, 0], [hw, zt], [-hw, zt]]
    relief(rub, f, front, 0, [portal({ ...K, wall: rub }, f, { c: 0, hw: 1.85, z0: zf, zs: 6.45, zt: 8.3, orders: 4, door: 0.95, zd: 5.75 })])
    rim(rub, f, front, -0.5, 0)
    ext(rub, f, [[-0.5, zt - 0.1], [0.14, zt - 0.1], [0.22, zt + 0.12], [0.22, zt + 0.3], [-0.5, zt + 0.55]], -hw - 0.12, hw + 0.12, [4])
    for (const s of [-1, 1]) { box(tuf, f, s < 0 ? -hw - 0.03 : 1.9, s < 0 ? -1.9 : hw + 0.03, 6.25, 6.6, -0.02, 0.13) }
    // a platform along the wall, steps down to the north, a lion on a block beside them (placed from two photos)
    const zp = zf - 0.02
    box(rub, f, -2.75, 2.5, 0, zp, -0.02, 1.4, 'b')
    const st = D ? 6 : 1
    for (let i = 0; i < st; i++) box(tuf, f, -2.72, 1.64, 0, D ? zp - (1.1 * (i + 1)) / 7 : 2.2, 1.4 + (1.3 * i) / st - (i ? 0.02 : 0), 1.4 + (1.3 * (i + 1)) / st, 'b')
    box(tuf, f, 1.62, 2.54, 0, zp + 0.06, 1.4, 2.78, 'b')
    if (D) { // the lion looks north, away from the church
      const x = -14.95 - 2.08, y = Y.np + 2.05, z = zp + 0.05
      post(tuf, x, y - 0.1, 0.22, 0.56, z, z + 0.42, 0, 't', 0.9); post(tuf, x, y + 0.42, 0.21, 0.2, z + 0.2, z + 0.7, 0, 'tb', 0.85); post(tuf, x, y + 0.62, 0.12, 0.11, z + 0.3, z + 0.52, 0, 'tb'); post(tuf, x, y + 0.42, 0.2, 0.28, z, z + 0.13, 0, 't')
      for (let i = 0; i < 4; i++) post(slate, -14.95 + 2.6, Y.np + 0.4 + i * 0.7, 0.025, 0.025, zp - 0.05 - Math.max(0, i - 1) * 0.5, zp + 0.95 - Math.max(0, i - 1) * 0.5, 0, '')
    }
  }
  { // south aisle: no photo shows it; the north side's rhythm, without its niches
    const f = faceAt(0, Y.sw, S), z = eave(zS, Y.sw), g = faceAt(0, Y.se, S), y = eave(zS, Y.se)
    plane(rub, f, rect(-34.9, -18.15, 0, z), 0); corbels(f, -34.95, -18.26, z, true)
    relief(rub, g, rect(-18.15, X2, 0, y), 0, [-13.4, -8.7, -3.75, 1].map((u: number) => slit(u, 0.45, 10.4, 12.3))); corbels(g, -18.14, X2, y, true)
    plane(rub, faceAt(-18.15, Y.sw, W), [[0, 0], [0.8, 0], [0.8, y], [0, z]], 0)
  }
  // west walls of the aisles
  {
    const f = faceAt(XW + 0.05, 0, W)
    const nw: XY[] = [[-Y.nw, 0], [-3.2, 0], [-3.2, eave(zN, 3.2)], [-Y.nw, eave(zN, Y.nw)]]
    const cuts: Cut[] = [{ p: roundArch(-4.95, 1.72, 9.5, 13.15, D ? 9 : 3), d: -0.45, in: [-0.8, 0.8].map((o: number) => ({ p: roundArch(-4.95 + o, 0.33, 10.5, 12.25, D ? 6 : 2), d: -0.8, m: glass, side: tuf })) }]
    cuts.push({ p: roundArch(-6.4, 0.75, 0.95, 4.45, D ? 7 : 2), d: -0.4, side: tuf, in: D ? [{ p: roundArch(-6.4, 0.58, 0.95, 4.15, 6), d: -0.6, m: slate }] : [], m: D ? tuf : slate })
    if (D) cuts.push({ p: rect(-4, -3.65, 5.6, 6.6), d: -0.35, m: slate }, { p: rect(-3.95, -3.6, 15.55, 16.25), d: -0.35, m: slate })
    relief(rub, f, nw, 0, cuts)
    if (D) box(tuf, f, -Y.nw, -3.2, 9.12, 9.3, -0.02, 0.08)
    const sw: XY[] = [[7.9, 0], [-Y.sw, 0], [-Y.sw, eave(zS, Y.sw)], [7.9, eave(zS, 7.9 * -1)]]
    relief(rub, f, sw, 0, D ? [{ p: rect(8.7, 9.05, 14.9, 15.6), d: -0.35, m: slate }] : [])
    for (const [a, b, z] of [[-3.2, -Y.nw - 0.1, zN], [7.9, -Y.sw + 0.1, zS]] as [number, number, (y: number) => number][]) if (D) strip(tuf, f, [[a, z(-a) - 0.45], [b, z(-b) - 0.45]], 0.45, -0.03, 0.14, false, true)
  }

  // =================================================================================== transept
  const arm = (y: number, deg: number, A: { c: number; hw: number }, north: boolean) => {
    const f = faceAt(A.c, y, deg), hw = A.hw, m = 1.05, zt = (u: number) => roofZ(hw, u) - 1.2
    const p = D ? fieldOutline(0.02, arcs(-hw + m, hw - m, 13, zt)) : [[-hw + m, 0.02], [hw - m, 0.02], [hw - m, zt(hw - m) - 0.2], [0, zt(0) - 0.2], [-hw + m, zt(hw - m) - 0.2]] as XY[]
    const g = -0.3, cuts: Cut[] = []
    for (const [u, z0, zw1] of [[-2.85, 13.05, 18.75], [0, 14.5, 20], [2.85, 13.05, 18.75]] as V3[])
      cuts.push(!D && !north ? rw(u, 0.45, z0 + 0.05, zw1, g) : { p: roundArch(u, 1.24, z0, 20.5, D ? 8 : 2), d: g - 0.22, side: tuf, in: [D
        ? { p: roundArch(u, 0.74, z0 + 0.02, zw1 + 0.3, 6), d: g - 0.36, m: rub, side: tuf, in: [{ p: roundArch(u, 0.45, z0 + 0.15, zw1, 6), d: g - 0.9, m: glass, side: tuf }] }
        : { p: roundArch(u, 0.52, z0 + 0.05, zw1, 1), d: g - 0.5, m: glass, side: tuf }] })
    for (const [u, z, r] of [[-1.72, 22.05, 0.47], [1.72, 22.05, 0.47], [0, 23.8, 0.5]] as V3[]) if (D) cuts.push({ p: disc(u, z, r, 14, 0.37), d: g - 0.07, m: tuf, side: tuf, in: [{ p: disc(u, z, r * 0.62, 8), d: g - 0.2, m: slate, side: tuf }] })
    if (north) cuts.push(portal(K, f, { c: 0, hw: 1.95, z0: 2, zs: 5, zt: 6.95, orders: 4, door: 0.95, zd: 4.7 }, g))
    // the portal's sill stands above the field's lower edge, which lies buried
    plane(tuf, f, gable(hw, 0), 0, [p]); rim(tuf, f, p, g, 0, true); plane(rub, f, p, g, cuts.map((c: Cut) => c.p))
    for (const c of cuts) { rim(c.side ?? rub, f, c.p, c.d, g, true); relief(c.m ?? rub, f, c.p, c.d, c.in ?? []) }
    if (D) rim(tuf, f, gable(hw, 0), -0.3, 0)
    rake(f, hw, roofZ(hw, hw) + TH / 2, ZR)
    for (const s of [-1, 1]) { // the corner piers thicken downwards in two steps
      const a = s < 0 ? -hw - 0.04 : hw - m - 0.02, b = s < 0 ? -hw + m + 0.02 : hw + 0.04
      ext(tuf, f, D ? [[-0.2, 0], [0.26, 0], [0.26, 9], [0.13, 9.22], [0.13, 13.05], [-0.02, 13.25], [-0.2, 13.25]] : [[-0.2, 0], [0.2, 0], [0.2, 13], [-0.02, 13.25], [-0.2, 13.25]], a, b, D ? [0, 5, 6] : [0, 3, 4])
    }
  }
  arm(YN, N, NARM, true); arm(YS, S, SARM, false)
  { // the arms' side walls, over the aisles, with a tall window each
    const zs: [Face, number, number, number][] = [
      [faceAt(X0, 0, W), -YN, -(NAVE.c + NAVE.hw), -8.9], [faceAt(X1, 0, E), CHOIR.c + CHOIR.hw, YN, 8.5],
      [faceAt(X2, 0, W), -(NAVE.c - NAVE.hw), -YS, 12.9], [faceAt(X3, 0, E), YS, CHOIR.c - CHOIR.hw, -12.9]]
    zs.forEach(([f, a, b, c]: [Face, number, number, number], i: number) => {
      const outer = 1.05, inner = 0.2, l = i === 0 || i === 3 ? outer : inner, r = i === 0 || i === 3 ? inner : outer, hw = i % 2 || i === 2 ? 0.72 : 0.6
      side(f, a, b, 0, l, r, (d: number) => [rw(c, hw, 15.95, 20.4, d, 0.22)], { c, hw: hw + 0.34, zt: 20.92 })
    })
  }
  { // the stair turret or side apse on the north arm's east wall
    const cx = 13, cy = 10, r = 2.55, deg = D ? [-30, -16, -2, 10, 22, 48, 60, 72, 84] : [-30, 0, 22, 48, 84], n = deg.length - 1, wi = deg.indexOf(22), P = (q: number, i: number): XY => { const a = (deg[i] * Math.PI) / 180; return [cx + q * Math.cos(a), cy + q * Math.sin(a)] }
    const tip: V3 = [X1, 10, 15.95]
    for (let i = 0; i < n; i++) {
      const a = P(r, i), b = P(r, i + 1), A = P(r + 0.28, i), B = P(r + 0.28, i + 1), a2 = P(r + 0.12, i), b2 = P(r + 0.12, i + 1)
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), f: Face = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l }
      relief(rub, f, rect(-l / 2, l / 2, 0, 14.1), 0, i === wi ? [slit(0, 0.36, 5.6, 8.4)] : [])
      for (const [z0, z1] of [[13.25, 14]] as XY[]) { tuf.quad([...a2, z0] as V3, [...b2, z0] as V3, [...b2, z1] as V3, [...a2, z1] as V3); tuf.quad([...a, z0] as V3, [...b, z0] as V3, [...b2, z0] as V3, [...a2, z0] as V3) }
      facing(sheet, [[...A, 14.15] as V3, [...B, 14.15] as V3, tip], [A[0] * 5 - 4 * cx, A[1] * 5 - 4 * cy, 99])
      sheet.quad([...A, 14] as V3, [...B, 14] as V3, [...B, 14.15] as V3, [...A, 14.15] as V3)
      facing(sheet, [[...a, 14] as V3, [...b, 14] as V3, [...B, 14] as V3, [...A, 14] as V3], [cx, cy, -99])
    }
  }

  // =================================================================================== choir
  {
    for (const [f, s] of [[faceAt(0, CHOIR.c + CHOIR.hw, N), -1], [faceAt(0, CHOIR.c - CHOIR.hw, S), 1]] as [Face, number][]) {
      const x = s < 0 ? X1 : X3, [a, b] = [s * x, s * XC].sort((p: number, q: number) => p - q), xs = [16.9, 21.15]
      side(f, a, b, 0, s < 0 ? 0.9 : 0.2, s < 0 ? 0.2 : 0.9, (d: number) => xs.map((q: number) => petal(s * q, 18.45, 1.2, d)))
    }
    const f = faceAt(XC, CHOIR.c, E), hw = CHOIR.hw, zt = (u: number) => roofZ(hw, u) - 1.2
    const p = D ? fieldOutline(4, arcs(-hw + 0.85, hw - 0.85, 13, zt)) : [[-hw + 0.85, 4], [hw - 0.85, 4], [hw - 0.85, zt(hw - 0.85) - 0.2], [0, zt(0) - 0.2], [-hw + 0.85, zt(hw - 0.85) - 0.2]] as XY[]
    plane(tuf, f, gable(hw, 0), 0, [p])
    const ocu = (u: number, z: number, r: number): Cut => D ? { p: disc(u, z, r + 0.24, 16), d: -dp - 0.14, m: tuf, side: tuf, in: [{ p: disc(u, z, r, 14), d: -dp - 0.45, m: glass, side: tuf }] } : { p: disc(u, z, r + 0.08, 6), d: -dp - 0.35, m: glass, side: tuf }
    const cuts: Cut[] = [ocu(-2.65, 18.55, 0.62), ocu(2.65, 18.55, 0.62), ocu(0, 20.3, 0.46)]
    if (D) cuts.push({ p: disc(0, 23.85, 0.5, 14), d: -dp - 0.06, m: tuf, side: tuf, in: [{ p: disc(0, 23.85, 0.27, 8), d: -dp - 0.12, m: tuf }] })
    sunk(rub, tuf, f, p, -dp, cuts, { z: 21.1, m2: tuf })
    if (D) rim(tuf, f, gable(hw, 0), -0.3, 0); rake(f, hw, roofZ(hw, hw) + TH / 2, ZR)
  }
  { // choir aisles
    const fN = faceAt(0, Y.cn, N), z = eave(zCN, Y.cn); plane(rub, fN, rect(-23.85, -14.2, 0, z), 0); corbels(fN, -23.85, -15.2, z)
    const fS = faceAt(0, Y.cs, S), y = eave(zCS, Y.cs); plane(rub, fS, rect(14.7, 24.95, 0, y), 0); corbels(fS, X3, 24.95, y)
    const eN = faceAt(23.85, 0, E), eS = faceAt(24.95, 0, E)
    relief(rub, eN, [[3.45, 0], [Y.cn, 0], [Y.cn, z], [3.45, eave(zCN, 3.45)]], 0, [slit(4.6, 0.4, 10.9, 12.85), slit(6.6, 0.55, 4, 6.7), ...(D ? [{ p: rect(4.2, 4.5, 15.5, 16.2), d: -0.35, m: slate }] : [])])
    relief(rub, eS, [[Y.cs, 0], [-7.35, 0], [-7.35, eave(zCS, -7.35)], [Y.cs, y]], 0, [slit(-9.35, 0.4, 11.5, 13.7), slit(-9.85, 0.42, 8, 9.75), slit(-8.35, 0.42, 8, 9.75), { p: roundArch(-10.5, 0.62, 4.05, 6.9, D ? 6 : 2), d: -0.4, m: slate, side: tuf }, ...(D ? [{ p: rect(-8.35, -8.05, 14.7, 15.4), d: -0.35, m: slate }] : [])])
    for (const [e, a, b, q] of [[eN, 3.45, Y.cn + 0.1, zCN], [eS, -7.35, Y.cs - 0.1, zCS]] as [Face, number, number, (y: number) => number][]) if (D) strip(tuf, e, [[a, q(a) - 0.45], [b, q(b) - 0.45]], 0.42, -0.03, 0.14, false, true)
  }
  { // the choir apse: five gabled sides under a folded roof
    const c = -1.78, P: XY[] = [[24.3, c - 4.95], [27.15, c - 4.72], [29, c - 2.12], [29, c + 2.12], [27.15, c + 4.72], [24.3, c + 4.95]], z0 = 4, zc = 15.95, zg = 17.95, tip: V3 = [26.2, c, 20.25]
    const ringPts: V3[] = []
    for (let i = 0; i < 5; i++) {
      const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), h = l / 2, f: Face = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l }
      const face: XY[] = [[-h, z0], [h, z0], [h, zc - gp], [0, zg - gp], [-h, zc - gp]], m = 0.32, zt = (u: number) => zg - 0.85 - ((zg - zc) * Math.abs(u)) / h
      const p = D ? fieldOutline(z0 + 0.02, arcs(-h + m, h - m, 5, zt), 0.16) : [[-h + m, z0 + 0.02], [h - m, z0 + 0.02], [h - m, zt(h - m) - 0.15], [0, zt(0) - 0.15], [-h + m, zt(h - m) - 0.15]] as XY[]
      const w = [0.42, 0.52, 0.62, 0.52, 0.42][i], rv = i === 2 ? 0.34 : 0.28
      plane(tuf, f, face, 0, [p])
      sunk(rub, tuf, f, p, D ? -0.2 : 0, [rw(0, w, 9.7, 14.5, D ? -0.2 : 0, rv)], { z: 15.1, m2: tuf })
      if (D) strip(tuf, f, [[-h, zc - 0.32], [0, zg - 0.34], [h, zc - 0.32]], 0.22, -0.02, 0.09, false, true)
      ringPts.push([a[0], a[1], zc], [f.x, f.y, zg])
    }
    ringPts.push([P[5][0], P[5][1], zc])
    // the fan, open towards the choir gable
    const th = 0.16
    for (let i = 0; i + 1 < ringPts.length; i++) {
      const g = (p: V3, k: number): V3 => [26.2 + (p[0] - 26.2) * k, c + (p[1] - c) * k, p[2]]
      const a = g(ringPts[i], D ? 1.055 : 1), b = g(ringPts[i + 1], D ? 1.055 : 1), o: V3 = [(a[0] + b[0]) * 5 - 9 * 26.2, (a[1] + b[1]) * 5 - 9 * c, 17], a1: V3 = [a[0], a[1], a[2] - th], b1: V3 = [b[0], b[1], b[2] - th]
      facing(sheet, [a, b, tip], [o[0], o[1], 90]); if (!D) continue
      facing(sheet, [a1, b1, b, a], o)
      const p = g(ringPts[i], 0.985), q = g(ringPts[i + 1], 0.985); facing(sheet, [[p[0], p[1], p[2] - th], [q[0], q[1], q[2] - th], b1, a1], [o[0] / 2, o[1] / 2, -99])
    }
    for (const s of [-1, 1]) facing(sheet, [tip, [24.35, c, 20.25], [24.35, c + s * 5.2, zc]], [26, c + s * 40, 90])
    ball(tuf, 26.2, c, 20.42, 0.2, D ? 8 : 5); crossOn(tuf, 26.2, c, 20.5, 22.6, 1.05, D ? 0.09 : 0.12, 90, true, D)
  }
  { // the Ludgerus crypt: a low hall under two hipped roofs and a round apse
    const w: XY[] = [[24.4, -6.72], [26.6, -6.75], [28.75, -9.5], [40.1, -9.85], [40.1, 6.27], [28.6, 6.35], [26.2, 3.78], [24, 3.8]], ze = 6.15, cy = -2.1, y1 = 0.62, y0 = -4.95
    for (let i = 0; i < 7; i++) {
      const a = w[i], b = w[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), f: Face = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l }, cuts: Cut[] = []
      if (i === 3) for (const y of [2.75, -7.1]) cuts.push(D ? { p: roundArch(y - f.y, 0.95, 1.9, 5, 8), d: -0.1, side: tuf, in: [{ p: roundArch(y - f.y, 0.72, 2.6, 4.72, 7), d: -0.25, m: tuf, side: tuf, in: [{ p: roundArch(y - f.y, 0.5, 2.7, 4.5, 6), d: -0.6, m: glass, side: tuf }] }] } : rw(y - f.y, 0.55, 2.7, 4.5))
      if (i === 4 && D) for (const [x, h] of [[37.6, 0.75], [33.4, 0.5], [30.6, 0.42]] as XY[]) cuts.push({ p: rect(f.x - x - h, f.x - x + h, 1.55, 4.1), d: -0.4, m: slate })
      relief(rub, f, rect(-l / 2, l / 2, 0, ze - 0.1), 0, cuts)
    }
    const hip = (r: XY[], a: V3, b: V3, open: number) => { // ring counter-clockwise from the south-west; ridge a (south) to b (north)
      const mx = (r[0][0] + r[1][0]) / 2
      r.forEach((p: XY, i: number) => {
        const q = r[(i + 1) % r.length], P3: V3 = [...p, ze], Q3: V3 = [...q, ze], my = (p[1] + q[1]) / 2, isS = p[1] < cy && q[1] < cy, isN = p[1] > cy && q[1] > cy
        facing(sheet, isS ? [P3, Q3, a] : isN ? [P3, Q3, b] : p[1] < q[1] ? [P3, Q3, b, a] : [P3, Q3, a, b], [mx, my, 99])
        if (i === open) return
        const lo = (v: V3): V3 => [v[0], v[1], ze - 0.2], ox = p[1] < q[1] ? 40 : p[1] > q[1] && Math.abs(p[0] - q[0]) < 1 ? -40 : 0
        facing(sheet, [P3, Q3, lo(Q3), lo(P3)], [mx + ox, isS ? -60 : isN ? 60 : my, ze - 0.1])
      })
    }
    const o = 0.3
    hip([[34, -9.96], [40.1 + o, -9.85 - o], [40.1 + o, 6.27 + o], [34, 6.61]], [37.2, y0, 8.45], [37.2, y1, 8.45], 3)
    hip([[24.3, -7.05], [26.4, -7.1], [28.6, -9.5 - o], [34, -9.96], [34, 6.61], [28.5, 6.35 + o], [26, 3.78 + o], [24.3, 4.1]], [30.3, y0, 8.75], [30.3, y1, 8.75], 3)
    // eaves soffit
    for (const [a, b, c, d] of [[[28.6, -9.5 - o], [40.1 + o, -9.85 - o], [40.1 + o, -9.7], [28.6, -9.4]], [[40, -9.85 - o], [40.1 + o, -9.85 - o], [40.1 + o, 6.27 + o], [40, 6.27 + o]], [[28.5, 6.25], [40.1 + o, 6.2], [40.1 + o, 6.27 + o], [28.5, 6.35 + o]]] as XY[][]) facing(sheet, [[...a, ze - 0.2], [...b, ze - 0.2], [...c, ze - 0.2], [...d, ze - 0.2]] as V3[], [36, cy, -99])
    // the round apse
    const n = D ? 12 : 6, r = 2.55, Pt = (q: number, i: number): XY => { const a = -Math.PI / 2 + (Math.PI * i) / n; return [40 + q * Math.cos(a), cy + q * Math.sin(a)] }, tip: V3 = [39.6, cy, 8.55], zt = 6.3
    for (let i = 0; i < n; i++) {
      const a = Pt(r, i), b = Pt(r, i + 1), A = Pt(r + 0.28, i), B = Pt(r + 0.28, i + 1)
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), f: Face = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, nx: (b[1] - a[1]) / l, ny: -(b[0] - a[0]) / l }
      const win = D ? i === 2 || i === 9 : i === 1 || i === 4
      relief(rub, f, rect(-l / 2, l / 2, 0, zt - 0.08), 0, win ? [D ? { p: roundArch(0, 0.31, 2.7, 4.7, 5), d: -0.35, m: glass, side: tuf } : { p: roundArch(0, 0.4, 2.7, 4.7, 2), d: -0.3, m: glass, side: tuf }] : [])
      facing(sheet, [[...A, zt] as V3, [...B, zt] as V3, tip], [A[0] * 9 - 320, A[1] * 9 - 8 * cy, 99])
      sheet.quad([...A, zt - 0.16] as V3, [...B, zt - 0.16] as V3, [...B, zt] as V3, [...A, zt] as V3)
      facing(sheet, [[...a, zt - 0.16] as V3, [...b, zt - 0.16] as V3, [...B, zt - 0.16] as V3, [...A, zt - 0.16] as V3], [40, cy, -99])
    }
    for (const s of [-1, 1]) facing(sheet, [tip, [40, cy + s * (r + 0.28), zt], [37.2, cy, 8.45]], [38, cy + s * 30, 60])
    // St. Ludgerus in bronze over four bulls' heads
    const x = 39.6, i0 = slate.pos.length
    post(slate, x, cy, 0.16, 0.16, 8.4, 8.95, 0, '', D ? 0.7 : 1)
    if (D) {
      for (let k = 0; k < 4; k++) { const a = (90 * k * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); post(slate, x + c * 0.3, cy + s * 0.3, 0.3, 0.07, 8.78, 8.9, 90 * k); post(slate, x + c * 0.66, cy + s * 0.66, 0.14, 0.11, 8.7, 8.98, 90 * k); post(slate, x + c * 0.66, cy + s * 0.66, 0.05, 0.17, 8.96, 9.1, 90 * k) }
      slate.loft([ring(x, cy, 0.24, 8, 0, 8.94), ring(x, cy, 0.27, 8, 0, 9.45), ring(x, cy, 0.17, 8, 0, 9.98), ring(x, cy, 0.07, 8, 0, 10.05)]); slate.cap(ring(x, cy, 0.24, 8, 0, 8.94), false)
      ball(slate, x, cy, 10.17, 0.13, 8); cone(slate, ring(x, cy, 0.12, 6, 0, 10.24), [x, cy, 10.52]); slate.cap(ring(x, cy, 0.12, 6, 0, 10.24), false)
      post(slate, x + 0.12, cy + 0.32, 0.025, 0.025, 9.2, 10.55, 0); post(slate, x + 0.12, cy + 0.38, 0.03, 0.08, 10.52, 10.6, 0); post(slate, x + 0.1, cy + 0.24, 0.05, 0.12, 9.72, 9.84, 0)
    } else cone(slate, ring(x, cy, 0.34, 4, 0, 8.9), [x, cy, 10.5])
    for (let i = i0; i < slate.pos.length; i += 3) { slate.pos[i] = x + (slate.pos[i] - x) * 0.55; slate.pos[i + 1] = 8.45 + (slate.pos[i + 1] - 8.45) * 0.55; slate.pos[i + 2] = -cy + (slate.pos[i + 2] + cy) * 0.55 }
  }

  // =================================================================================== south court: sacristy and link
  {
    const x0 = 18.75, x1 = 26.3, y0 = -20.1, y1 = -11.5, c = (x0 + x1) / 2, h = (x1 - x0) / 2, zr = 14.1, ze = 10.55, ov = 0.25, f = faceAt(c, y0, S), zz = (u: number) => roofZ(h, u, ze, zr, ov, 0.26)
    saddle(slate, 'y', c, h, y0 - 0.22, y1, 'ab', ze, zr, ov, 0.26)
    relief(rub, f, [[-h, 0], [h, 0], [h, zz(h)], [0, zz(0)], [-h, zz(h)]], 0, [slit(-1.5, 0.45, 6.4, 8.2), slit(1.5, 0.45, 6.4, 8.2)])
    plane(rub, faceAt(c, y1 - 0.3, N), [[-h, 0], [h, 0], [h, zz(h)], [0, zz(0)], [-h, zz(h)]], 0)
    plane(rub, faceAt(x1, 0, E), rect(y0, y1, 0, zz(h)), 0); plane(rub, faceAt(x0, 0, W), rect(-y1, -y0, 0, zz(h)), 0)
    slab(sheet, [[X3 - 0.1, -17.75, 6.3], [x0 + 0.1, -17.75, 6.3], [x0 + 0.1, -11.5, 6.3], [X3 - 0.1, -11.5, 6.3]], 0.3)
    plane(rub, faceAt((X3 + x0) / 2, -17.6, S), rect(-(x0 - X3) / 2, (x0 - X3) / 2, 0, 6.1), 0)
  }

  // =================================================================================== west porch: one bay open to the west
  {
    const x0 = -44.25, y0 = -7.3, y1 = 2.25, c = (y0 + y1) / 2, h = (y1 - y0) / 2, ze = 8.45, zr = 11.1, ov = 0.25, f = faceAt(x0, c, W), zz = (u: number) => roofZ(h, u, ze, zr, ov, 0.24), zf = 0.75
    saddle(sheet, 'x', c, h, x0 - 0.22, XW + 0.02, 'a', ze, zr, ov, 0.24)
    const front: XY[] = [[-h, 0], [h, 0], [h, zz(h)], [0, zz(0)], [-h, zz(h)]]
    relief(rub, f, front, 0, [{ p: roundArch(0, 2.75, 0, 6.2, D ? 10 : 4), d: -0.35, m: tuf, side: tuf, in: [{ p: roundArch(0, 2.45, 0, 5.9, D ? 10 : 4), d: D ? -0.95 : -2.4, m: tuf, open: D, side: tuf, in: D ? [] : [{ p: arch(0, 1.1, 1.6, 4.9, 5.7, 2), d: -2.8, m: slate }] }] }])
    for (const s of [-1, 1]) { ext(tuf, f, [[-0.3, 0], [0.34, 0], [0.34, 4.6], [-0.02, 4.95], [-0.3, 4.95]], s < 0 ? -h - 0.12 : 3.2, s < 0 ? -3.2 : h + 0.12, [0, 4]); if (D) box(tuf, f, s < 0 ? -2.8 : 2.4, s < 0 ? -2.4 : 2.8, 3.35, 3.6, -0.92, 0.08) }
    if (D) { // the room behind: walls, ceiling, the west portal up its steps
    const xi0 = x0 + 0.95, xi1 = x0 + 6.4, hi = 3.7, zc = 7.3, b = faceAt(xi1, c, W)
    relief(tuf, b, rect(-hi, hi, 0, zc), 0, [portal(K, b, { c: 0, hw: 1.7, z0: 1.75, zs: 4.95, zt: 6.65, orders: 4, door: 0.78, zd: 4.8, step: 0.2 })])
    plane(tuf, faceAt(0, c - hi, N), rect(-xi1, -xi0, 0, zc), 0); plane(tuf, faceAt(0, c + hi, S), rect(xi0, xi1, 0, zc), 0)
    facing(tuf, [[xi0, c - hi, zc], [xi1, c - hi, zc], [xi1, c + hi, zc], [xi0, c + hi, zc]], [xi0, c, -9])
    plane(tuf, faceAt(xi0, c, E), rect(-hi, hi, 0, zc), 0, [roundArch(0, 2.45, 0, 5.9, D ? 10 : 4)])
    const st = D ? 7 : 3; for (let i = 0; i < st; i++) box(tuf, b, -1.75, 1.75, 0, zf + ((1.72 - zf) * (i + 1)) / st, -0.05, 0.3 + (2.1 * (st - 1 - i)) / st, 'b')
    }
    // outer side walls; the north one has a coupled light
    const fN = faceAt(0, y1, N), zt = zz(h)
    relief(rub, fN, rect(-XW, -x0, 0, zt), 0, [D ? { p: roundArch(40.15, 0.75, 3, 4.85, 7), d: -0.3, m: tuf, side: tuf, in: [-0.33, 0.33].map((o: number) => ({ p: roundArch(40.15 + o, 0.24, 3.05, 4.3, 5), d: -0.6, m: glass, side: tuf })) } : { p: roundArch(40.15, 0.62, 3.05, 4.7, 3), d: -0.3, m: glass, side: tuf }])
    ext(tuf, fN, [[-0.05, 0], [0.12, 0], [0.12, 4.6], [-0.02, 4.8]], 42.55, -x0, [0, 3], 'r')
    plane(rub, faceAt(0, y0, S), rect(x0, XW, 0, zt), 0)
  }

  // =================================================================================== north porch: gabled, on columns
  {
    const c = 8.82, h = 2.9, y0 = YN - 0.35, y1 = 16.2, zg = 1.75, zb = 6.35, ze = 8.6, zr = 11.75, ov = 0.22, f = faceAt(c, y1, N), zz = (u: number) => roofZ(h, u, ze, zr, ov, 0.2)
    saddle(sheet, 'y', c, h, y0, y1 + 0.2, 'b', ze, zr, ov, 0.2)
    const t = 0.5, front: XY[] = [[-h, zb], [-h + 0.62, zb], ...arch(0, h - 0.62, zb + 0.01, zb + 0.01, zb + 0.01 + 2.0, D ? 10 : 5).filter((q: XY) => q[1] > zb + 0.02).sort((p: XY, q: XY) => p[0] - q[0]), [h - 0.62, zb], [h, zb], [h, zz(h)], [0, zz(0)], [-h, zz(h)]]
    // front wall over the arch: a face in front, one behind, and the arch's underside
    plane(rub, f, front, 0, D ? [disc(0, 9.75, 0.42, 10)] : [])
    if (D) { rim(rub, f, disc(0, 9.75, 0.42, 10), -0.15, 0, true); plane(slate, f, disc(0, 9.75, 0.42, 10), -0.15) }
    const bk = shiftY(f, -t), mir = front.map(([u, z]: XY): XY => [-u, z]).reverse(); plane(rub, bk, mir, 0)
    for (let i = 0; i < front.length - 4; i++) { const a = front[i], b = front[i + 1]; facing(rub, [at(f, a[0], a[1], 0), at(f, b[0], b[1], 0), at(f, b[0], b[1], -t), at(f, a[0], a[1], -t)], at(f, 0, zb - 0.5, -t / 2)) }
    if (D) strip(tuf, f, front.slice(1, -4), 0.2, -0.02, 0.07)
    if (D) strip(tuf, f, [[-h - 0.05, ze - 0.34], [0, zr - 0.4], [h + 0.05, ze - 0.34]], 0.3, -0.02, 0.1, false, true)
    for (const s of [-1, 1]) {
      const x = c + s * h, xi = c + s * (h - 0.62), zt = zz(h)
      facing(rub, [[x, y0, zb], [x, y1, zb], [x, y1, zt], [x, y0, zt]], [x + s * 9, y1, 7]); facing(rub, [[xi, y0, zb], [xi, y1 - t, zb], [xi, y1 - t, zt + 0.5], [xi, y0, zt + 0.5]], [c, 15, 7])
      facing(rub, [[x, y0, zb], [x, y1, zb], [xi, y1, zb], [xi, y0, zb]], [x, 15, -9])
      for (const y of [y1 - 0.34, y1 - 1.5]) {
        const X = c + s * (h - 0.31)
        post(tuf, X, y, 0.33, 0.33, 0, zg + 0.9, 0, 't')
        const r = D ? 0.2 : 0.22, n = D ? 10 : 4
        tuf.loft([ring(X, y, r, n, D ? 0 : 45, zg + 0.88), ring(X, y, r * 0.92, n, 0, zb - 0.5)])
        const q = (g: number, z: number): V3[] => ring(X, y, g * Math.SQRT2, 4, 45, z)
        tuf.loft(D ? [q(r * 0.75, zb - 0.52), q(0.3, zb - 0.12), q(0.3, zb)] : [q(r * 0.75, zb - 0.52), q(0.3, zb)]); tuf.cap(q(r * 0.75, zb - 0.52), false)
      }
    }
  }

  // =================================================================================== west tower
  {
    const { x, y, h } = T, zv = 31.2, zp = 33.45, tip: V3 = [x, y, 37.1], rg: V3[] = []
    for (const [deg, clock] of [[E, false], [N, true], [W, true], [S, true]] as [number, boolean][]) {
      const f = faceAt(x + h * Math.cos((deg * Math.PI) / 180), y + h * Math.sin((deg * Math.PI) / 180), deg), g = 2.6, zs = 27.25
      relief(rub, f, rect(-h, h, 14, zs), 0, deg === E ? [] : [-2.1, 2.1].map((u: number) => slit(u, 0.4, 24.6, 26.2, slate)))
      const top: XY[] = [[-h, zs], [h, zs], [h, zv - gp], [g, zp - gp], [0, zv - gp], [-g, zp - gp], [-h, zv - gp]]
      const p = D ? fieldOutline(zs + 0.06, arcs(-h + 0.72, h - 0.72, 11, () => 30.75)) : rect(-h + 0.72, h - 0.72, zs + 0.06, 30.6)
      const oc: Cut[] = D ? [-g, g].map((u: number) => ({ p: disc(u, 32, 0.27, 10), d: -0.3, m: slate, side: tuf })) : []
      plane(tuf, f, top, 0, [p, ...oc.map((c: Cut) => c.p)]); for (const c of oc) { rim(tuf, f, c.p, c.d, 0, true); plane(slate, f, c.p, c.d) }
      const bel: Cut[] = [-2.1, 2.1].map((u: number) => !D ? { p: roundArch(u, 0.86, 27.45, 29.75, 2), d: -0.4, m: slate } : coupled(K, f, { c: u, hw: 0.86, z0: 27.45, zt: 29.75, zl: 28.95, lights: 2, slats: 3 }, -dp))
      if (!D) for (const u of [-2.1, 2.1]) bar(tuf, f, [u, 27.45], [u, 29], 0.24, -0.4, -0.32, false)
      sunk(tuf, tuf, f, p, -dp, bel)
      if (D) { box(tuf, f, -h - 0.1, h + 0.1, 30.79, 30.96, -0.05, 0.14); for (const s of [-1, 1]) strip(tuf, f, [[s * g - g + 0.1, zv - 0.22], [s * g, zp - 0.36], [s * g + g - 0.1, zv - 0.22]], 0.26, -0.02, 0.1, false, true) }
      if (clock) {
        plate(slate, f, disc(0, 29.2, 0.95, D ? 18 : 7), -dp - 0.02, 0.1)
        if (D) for (let k = 0; k < 12; k++) { const a = (Math.PI * k) / 6; bar(tuf, f, [0.68 * Math.cos(a), 29.2 + 0.68 * Math.sin(a)], [0.87 * Math.cos(a), 29.2 + 0.87 * Math.sin(a)], 0.09, 0.1, 0.17, false) }
        if (D) bar(tuf, f, [0, 29.2], [0.36, 29.42], D ? 0.09 : 0.14, 0.09, D ? 0.19 : 0.17); if (D) bar(tuf, f, [0, 29.2], [-0.12, 28.52], D ? 0.07 : 0.14, 0.09, D ? 0.19 : 0.17)
      }
      for (const [u, z] of [[-h, zv], [-g, zp], [0, zv], [g, zp]] as XY[]) { const q = at(f, u, z); rg.push(q) }
    }
    foldRoof(slate, rg, tip, D ? 0.22 : 0, 0.2)
    post(slate, x, y, 0.07, 0.07, 36.9, 39.6, 0, 't'); for (const a of [0, 90]) post(slate, x, y, 0.62, 0.05, 38.5, 38.6, a); ball(slate, x, y, 37.4, 0.16, D ? 8 : 5)
    if (D) post(slate, x, y, 0.28, 0.03, 39.55, 39.9, 20)
  }

  // =================================================================================== crossing: octagon and spire
  {
    const { x, y, ap } = O, h = ap * O8, zb = 28.1, zv = 36.55, zp = 40.8, rg: V3[] = [], sq = 5.62
    for (let k = 0; k < 8; k++) {
      const a = (45 * k * Math.PI) / 180, f = faceAt(x + ap * Math.cos(a), y + ap * Math.sin(a), 45 * k)
      const face: XY[] = [[-h, 20.5], [h, 20.5], [h, zv - gp], [0, zp - gp], [-h, zv - gp]]
      const light = (c: number, hw: number, z0: number, zt: number, d: number): Cut => ({ p: arch(c, hw, z0, zt - hw * 1.3, zt, 3), d, m: slate, side: tuf })
      const three: Cut = D
        ? { p: [[-0.72, 36.95], [0.72, 36.95], [0.72, 38.2], [0.62, 38.5], [0.36, 38.62], [0.28, 39.05], [0, 39.3], [-0.28, 39.05], [-0.36, 38.62], [-0.62, 38.5], [-0.72, 38.2]], d: -0.14, m: tuf, side: tuf, in: [light(-0.46, 0.17, 37, 38.35, -0.55), light(0, 0.19, 37, 38.95, -0.55), light(0.46, 0.17, 37, 38.35, -0.55)] }
        : { p: arch(0, 0.62, 36.95, 38.3, 39.1, 1), d: -0.35, m: slate, side: tuf }
      const g = D ? -0.12 : 0
      const win: Cut = D
        ? { p: arch(0, 0.98, 28.95, 31.95, 33.45, 5), d: g - 0.05, m: rub, side: rub, in: [{ p: arch(0, 0.66, 29.05, 31.75, 32.95, 5), d: g - 0.45, m: glass, side: tuf }] }
        : { p: arch(0, 0.85, 29, 31.8, 33.1, 2), d: -0.35, m: glass, side: rub }
      if (D) {
        const p = fieldOutline(zb + 0.25, arcs(-h + 0.4, h - 0.4, 5, () => 36.05), 0.22)
        plane(tuf, f, face, 0, [p, three.p]); rim(tuf, f, three.p, three.d, 0, true); relief(tuf, f, three.p, three.d, three.in ?? [])
        sunk(tuf, tuf, f, p, g, [win])
        const d0 = g - 0.45, d1 = d0 + 0.08
        bar(tuf, f, [0, 29.05], [0, 31.7], 0.13, d0, d1, false)
        for (const s of [-1, 1]) strip(tuf, f, [[s * 0.06, 31.55], [s * 0.17, 31.98], [s * 0.34, 32.2], [s * 0.52, 31.98], [s * 0.63, 31.55]], 0.11, d0, d1)
        strip(tuf, f, disc(0, 32.4, 0.25, 6, 0), 0.1, d0, d1, true)
        box(rub, f, -h, h, 36.28, 36.62, -0.02, 0.09); strip(rub, f, [[-h + 0.02, zv - 0.32], [0, zp - 0.45], [h - 0.02, zv - 0.32]], 0.3, -0.02, 0.1, false, true)
        ext(tuf, f, [[-0.02, zb - 0.12], [0.12, zb - 0.12], [0.12, zb + 0.04], [-0.02, zb + 0.2]], -h - 0.05, h + 0.05, [3])
      } else {
        relief(tuf, f, face, 0, [win, three]); bar(tuf, f, [0, 29], [0, 32.6], 0.2, -0.35, -0.27, false)
        box(rub, f, -h, h, 36.2, 36.6, -0.02, 0.08, 'lrb')
        void 0
      }
      const p0 = at(f, -h, zv), p1 = at(f, 0, zp); rg.push(p0, p1)
      if (k % 2) { // the sheet-metal slope in the corner of the crossing
        const A = at(f, -h, zb - 0.2), B = at(f, h, zb - 0.2), sx = Math.sign(Math.cos(a)), sy = Math.sign(Math.sin(a)), C: V3 = [x + sx * sq, (sy > 0 ? 3.45 : -7.75) , ZE + 0.1]
        const A1: V3 = [A[0] - f.nx * 0.1, A[1] - f.ny * 0.1, A[2]], B1: V3 = [B[0] - f.nx * 0.1, B[1] - f.ny * 0.1, B[2]]
        facing(sheet, [A1, B1, C], [x + 30 * f.nx, y + 30 * f.ny, 60])
        for (const Q of [A1, B1]) { const o: V3 = Math.abs(Q[0] - x) > Math.abs(Q[1] - y) ? [Q[0] + sx * 30, y - sy * 0, 24] : [x, Q[1] + sy * 30, 24]; facing(rub, [Q, C, [C[0], C[1], 20], [Q[0], Q[1], 20]], o) }
      }
    }
    foldRoof(cu, rg, [x, y, 55.9], D ? 0.2 : 0, 0.22)
    if (D) cu.loft([ring(x, y, 0.34, 8, 0, 55), ring(x, y, 0.12, 8, 0, 56.05)])
    tuf.loft([ring(x, y, 0.15, D ? 6 : 4, 0, 55.6), ring(x, y, 0.1, D ? 6 : 4, 0, 56.75)])
    ball(tuf, x, y, 57.15, D ? 0.52 : 0.58, D ? 12 : 6); crossOn(tuf, x, y, 57.55, 60.2, 1.35, D ? 0.11 : 0.16, 90, true, D)
  }
  return { rub, tuf, slate, sheet, cu, glass }
}
const shiftY = (f: Face, d: number): Face => ({ x: f.x + f.nx * d, y: f.y + f.ny * d, nx: -f.nx, ny: -f.ny })

/** Floodlight as the night photos show it: north and west sides, the west tower and the octagon with its spire. */
export const flood = (p: V3, n: V3) => {
  const [x, y, z] = p, up = n[2]
  if (Math.hypot(x - O.x, y - O.y) < 6 && z > 27.9) return z > 36.5 ? (up > 0.2 ? 0.55 : 0.75) : 0.9
  if (up > 0.35 || up < -0.5) return 0
  if (x < XT1 + 0.6 && x > XT0 - 0.6 && z > 14) return n[1] > 0.4 ? 0.8 : n[0] < -0.4 ? 0.35 : n[1] < -0.4 ? 0.3 : 0
  if (n[1] > 0.5 && x < 14.4 && y > -8) return 0.7
  if (n[0] < -0.5 && y > 9.9 && x > 3) return 0.5 // the north arm's west side
  if (n[0] < -0.5 && x < -30) return 0.45
  if (n[0] > 0.4 && x > 13) return z > 7 ? 0.6 : 0.15
  if (n[1] > 0.5 && y > 3) return 0.25
  return 0
}

if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'St. Ludgerus, Essen-Werden', [
    [m.rub, { ...finish('ruhr-sandstone', 0x9f917c), floodlight: flood }], [m.tuf, { ...finish('tuff', 0xc4b398), floodlight: flood }], [m.slate, finish('slate', 0x565b62)],
    [m.sheet, finish('copper-sheet', 0x736b66)], [m.cu, { ...finish('copper-patina', 0x9ccab5), floodlight: flood }], [m.glass, { ...PALETTE.glass, color: 0x434c57 }],
  ], { maxTris: D ? 40000 : 7000, maxBytes: D ? 1500000 : 250000 })
}
