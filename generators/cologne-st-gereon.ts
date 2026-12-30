/**
 * St. Gereon, Cologne: the ten-sided nave of 1219-27 over the late Roman oval, with its ring of niches and flying
 * buttresses, the porch and its arms, the Pieta chapel, the baptistery, the sacristy, the long choir and the
 * apse between two towers.
 *
 *   bun generators/cologne-st-gereon.ts   (ONLY=low|detail: one level; OPEN=1: skip closing the backs)
 *
 * Frame: metres, x along the choir axis (east), y north, z up; the origin lies on the ground at 6.9458694, 50.9432554.
 * The map turns the model by 357.56 degrees.
 *
 * Sources
 *   OpenStreetMap way/38246033 and its building parts, ODbL: what is replaced, first outline
 *     (its west front lies 2.5 m too far out and its buttresses are too long; the surface model was followed).
 *   Geobasis NRW, surface model, terrain model, orthophoto and LoD2 outline, dl-de/zero-2-0: every eave, ridge and
 *     apex height, the turrets' places, the ground.
 *   P. Clemen, H. Rahtgens, "Die Kunstdenkmaeler der Stadt Koeln", vol. 7 part 1, 1911, public domain, Commons
 *     "DKdm Stadt Köln Band7 Abt1 - 0057/0065/0033.jpg": north elevation, long section, east view; storey and window heights.
 *   Photos on Wikimedia Commons: Armin Kleiner, CC BY-SA 4.0 ("Köln, St.Gereon von SW", "von NW 1", "von W",
 *     "Köln, Altstadt Nord, St. Gereon von NO"); Raimond Spekking, CC BY-SA 4.0 ("St. Gereon Köln - Ostseite (2520)",
 *     "St Gereon Köln, Südseite-6109", "St. Gereon, Köln, Südseite-6108", "St. Gereon, Köln-7258");
 *     Opera mia, CC BY-SA 3.0 ("San Gereone, esterno lato nord"); Chris06, CC BY-SA 4.0 ("2026 St. Gereon (Köln) (05)", "(08)").
 *
 * Measured (surface model, about 0.2 m): masses, eaves, ridges, towers 40.1 m to the eaves and 44.6 m to the tip,
 *   decagon 33.2 m to the eaves and 46.9 m to the tip, turrets, buttress heads.
 * Published: vault 34.55 m, inside 21 x 16.9 m; the walls agree with both.
 * Estimated from the drawing and the photos (0.2 to 0.4 m): storeys, windows, galleries, friezes, doors.
 * Assumed: the sacristy's walls (trees hide most of them), the lower choir wall on the south, the ring wall behind the baptistery,
 *   the feet of the two western stair turrets below the roofs.
 * Simplified: friezes with fewer and larger arches, one colour for the mixed tuff and trachyte of the walls, fan
 *   windows without tracery, the gilded ball in stone colour, crockets on the turret gables as beads.
 * Left out: relief figures over the side doors, brackets' carving, gutters, fences; the brick parish buildings to the south
 *   are separate houses.
 *
 * LIFT: none. The site rises from 0.05 m at the porch to 1.6 m at the apse; all walls run down to 0 and plinths, doors
 * and crypt windows sit at the height of the ground beside them.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'

const DEG = Math.PI / 180
const DX = -9.6, DY = 1.2 // the middle of the decagon
const AX = 1.6 // the axis of the choir
/** The decagon's corners about its middle, counter-clockwise from the south-east; side 0 faces the choir, side 5 the porch. */
const DEC: XY[] = [[12, -5.6], [12, 5.6], [6.45, 10.1], [0, 11.9], [-6.45, 10.1], [-12, 5.6], [-12, -5.6], [-6.45, -10.1], [0, -11.9], [6.45, -10.1]]

// Backs and panes are plain rectangles behind the wall they are seen through: a third fewer triangles than filling each outline.
/** What closes an opening `c` at depth `d`: its bounding rectangle, cut like the wall where that is curved, with `holes` in it. */
export function backing(p: Part, f: Facet, c: Contour, holes: Contour[], d: number) {
  const s = c.map((v) => v[0]), z = c.map((v) => v[1]), s0 = Math.min(...s), s1 = Math.max(...s), z0 = Math.min(...z), z1 = Math.max(...z)
  if (!f.cuts) { if (holes.length) K.plate(p, f, K.rect(s0, s1, z0, z1), holes, d); else K.fill(p, f, K.rect(s0, s1, z0, z1), d); return }
  if (holes.length) { K.plate(p, f, c, holes, d); return }
  const at = [s0, ...Array.from({ length: f.cuts - 1 }, (_, i) => ((i + 1) * f.w) / f.cuts!).filter((v) => v > s0 + 1e-6 && v < s1 - 1e-6), s1]
  for (let i = 0; i < at.length - 1; i++) K.fill(p, f, K.rect(at[i], at[i + 1], z0, z1), d)
}
/** `K.sink` with such a back. */
export function sink(p: Part, f: Facet, c: Contour, d: number, depth: number, holes: Contour[] = [], back: Part = p, rim: Part = p): Contour { K.reveal(rim, f, c, d, c, d - depth); backing(back, f, c, holes, d - depth); return c }
/** `K.window` with such a pane. */
export function win(p: { wall: Part; glass: Part }, f: Facet, d: number, o: { c: number; w: number; z0: number; zs: number; seg?: number; depth?: number; splay?: number; order?: number }): Contour {
  const seg = o.seg ?? 8, st = o.order ?? 0, sp = o.splay ?? 0, inner = K.arch(o.c, o.w, o.z0, o.zs, seg), mid = K.arch(o.c, o.w + 2 * sp, o.z0 - sp * 0.8, o.zs, seg)
  let at = d, out = mid
  if (st) { out = K.arch(o.c, o.w + 2 * (sp + st), o.z0 - (sp + st) * 0.8, o.zs, seg); K.reveal(p.wall, f, out, d, out, d - 0.14); K.plate(p.wall, f, out, [mid], d - 0.14); at = d - 0.14 }
  K.reveal(p.wall, f, mid, at, inner, at - (o.depth ?? 0.35)); backing(p.glass, f, inner, [], at - (o.depth ?? 0.35))
  return out
}

/** Four lobes round (c, z), each of radius `o`, whose centres stand `o` from the middle. */
export const quatrefoil = (c: number, z: number, o: number, seg = 4): Contour => [0, 1, 2, 3].flatMap((k) => Array.from({ length: seg }, (_, i): XY => { const a = (k * 90 - 90 + (180 * (i + 0)) / seg) * DEG; return [c + o * (Math.cos(k * 90 * DEG) + Math.cos(a)), z + o * (Math.sin(k * 90 * DEG) + Math.sin(a))] }))
/** The same wall plane moved `d` inwards, so that a coping can also cover the joint between wall and roof. */
export const inward = (f: Facet, d: number): Facet => ({ ...f, at: (s, z, o) => f.at(s, z, o - d) })

function build(hi: boolean) {
  const stone = new Part(), trim = new Part(), lead = new Part(), slate = new Part(), glass = new Part(), red = new Part()
  const w = { wall: stone, glass }, wd = { wall: stone, glass: slate }, S = (n: number, low = 3) => (hi ? n : low)
  const slim = (z: number, o: number, h: number): [number, number][] => (hi ? K.cornice(z, o, h) : [[0, z], [o, z + h * 0.7], [0, z + h]])
  const string = (z: number, o = 0.18): [number, number][] => [[0, z - 0.16], [o, z], [0, z + 0.2]]
  const plinth = (z: number, o = 0.2): [number, number][] => [[o, 0], [o, z - 0.2], [0, z]]
  const up = (p: XY[], z: number): V3[] => p.map(([x, y]) => [x, y, z])
  /** An opening of any outline: straight reveal, pane at the bottom. */
  const hole = (f: Facet, c: Contour, d: number, depth: number, pane: Part, wall: Part = stone): Contour => { K.reveal(wall, f, c, d, c, d - depth); backing(pane, f, c, [], d - depth); return c }
  const slit = (f: Facet, c: number, z0: number, z1: number, d = 0, ww = 0.32): Contour => hole(f, K.arch(c, ww, z0, z1 - ww / 2, S(3, 2)), d, 0.35, slate)
  /** A column that also shows its underside. */
  const shaft = (x: number, y: number, z0: number, z1: number, r: number, n = 6, turn = 0, base = true) => {
    K.column(trim, x, y, z0, z1, r, n, turn, base); if (!base) return
    const b = r * 1.45, c = Math.cos(turn), t = Math.sin(turn), q = ([[-b, -b], [-b, b], [b, b], [b, -b]] as XY[]).map(([u, v]): V3 => [x + u * c - v * t, y + u * t + v * c, z0]); K.quad(trim, q[0], q[1], q[2], q[3])
  }
  const shaftOn = (f: Facet, s: number, d: number, z0: number, z1: number, r: number, n = 6, base = true) => { const [x, y] = f.at(s, 0, d), g = f.n(s); shaft(x, y, z0, z1, r, n, Math.atan2(g[1], g[0]), base) }
  /** Two lights under one round arch at depth `d`, slate behind them. */
  const twin = (f: Facet, c: number, lw: number, m: number, z0: number, zs: number, d: number, r: number, ): Contour[] => {
    const q = [-1, 1].map((e) => K.arch(c + e * (lw / 2 + m), lw, z0, zs, 4))
    for (const l of q) hole(f, l, d, 0.45, slate)
    half(f, c, d + 0.02, z0 + 0.02, zs + 0.04, r)
    return q
  }
  /** The three front sides of a slim shaft. */
  const rod = (x: number, y: number, z0: number, z1: number, r: number, g: V3) => { const q = ([[-r, -r], [-r * 0.6, r * 0.8], [r * 0.6, r * 0.8], [r, -r]] as XY[]).map(([a, b]): XY => [x - g[1] * a + g[0] * b, y + g[0] * a + g[1] * b]); for (let i = 0; i < 3; i++) K.quad(trim, [...q[i], z0], [...q[i + 1], z0], [...q[i + 1], z1], [...q[i], z1]) }
  /** The top of the capital of half a shaft. */
  const lid = (f: Facet, s: number, d: number, z1: number, r: number) => { const c = r * 1.4; K.quad(trim, f.at(s - c, z1, d - r), f.at(s - c, z1, d + c), f.at(s + c, z1, d + c), f.at(s + c, z1, d - r)) }
  /** Half a shaft standing against the wall. */
  const half = (f: Facet, s: number, d: number, z0: number, z1: number, r: number) => {
    const [x, y] = f.at(s, 0, d); if (r > 0.11) lid(f, s, d, z1, r)
    r > 0.11 ? K.engaged(trim, x, y, z0, z1, r, f.n(s)) : rod(x, y, z0, z1, r, f.n(s))
  }
  const knob = (p: Part, x: number, y: number, z: number, zb: number, r: number) => {
    if (hi) { K.ball(p, x, y, z, zb, r, 6); return }
    const o = K.ngon(x, y, r * 0.8, 4).map(([a, b]): V3 => [a, b, zb]); K.coneRoof(p, o, [x, y, zb + r], { closed: true }); for (let i = 0; i < 4; i++) K.tri(p, o[i], [x, y, z - 0.4], o[(i + 1) % 4])
  }
  const bead = (x: number, y: number, z: number, r: number) => { const o = K.ngon(x, y, r, 4).map(([a, b]): V3 => [a, b, z]); for (let i = 0; i < 4; i++) { K.tri(trim, o[i], o[(i + 1) % 4], [x, y, z + r]); K.tri(trim, o[(i + 1) % 4], o[i], [x, y, z - r * 1.4]) } }
  /** A slice of wall seen from the side: outline [s, z] from A (s = 0) towards B, `half` thick to either side; the top edges may go to another part. */
  const slice = (p: Part, A: XY, B: XY, half: number, c: Contour, roof: Part = p, isRoof: (a: XY, b: XY) => boolean = () => false) => {
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), n: XY = [(B[1] - A[1]) / l, -(B[0] - A[0]) / l], q = (P: XY, k: number): XY => [P[0] + n[0] * k, P[1] + n[1] * k]
    const R = K.walls([q(A, half), q(B, half)])[0], L = K.walls([q(B, -half), q(A, -half)])[0]
    K.plate(p, R, c); K.plate(p, L, c.map(([s, z]): XY => [l - s, z]).reverse())
    c.forEach((a, i) => { const b = c[(i + 1) % c.length]; if (a[1] < 0.01 && b[1] < 0.01) return; K.quad(isRoof(a, b) ? roof : p, L.at(l - a[0], a[1], 0), L.at(l - b[0], b[1], 0), R.at(b[0], b[1], 0), R.at(a[0], a[1], 0)) })
  }
  /** A sheet of roof with its underside. */
  const roof = (p: Part, q: V3[], t = 0.2) => K.roofSlab(p, q, t)
  const consoles = (f: Facet, s0: number, s1: number, z: number, gap = 1) => {
    if (!hi) return
    const n = Math.round((s1 - s0) / gap)
    for (let i = 0; i < n; i++) { const s = s0 + ((i + 0.5) * (s1 - s0)) / n; K.bar(trim, f, [s - 0.12, z - 0.28], [s + 0.12, z - 0.28], 0.3, 0, 0.26) }
  }

  // ---- the decagon above the ring: fan windows, great lancets, slab frieze, gallery
  const plan = DEC.map(([x, y]): XY => [DX + x, DY + y]), F = K.walls(plan, true)
  F.forEach((f, i) => {
    const wide = i % 5 === 0, c = f.w / 2, pw = wide ? 1.55 : 0.85, a = f.l(0), b = f.r(0), s0 = pw, s1 = f.w - pw
    if (i === 0) K.plain(stone, f, 12, 28.5)
    else {
      // the fan window under its round arch
      const fan: Contour[] = [], fw = wide ? 4.4 : 3.7
      if (hi) {
        if (wide) { // three lights under a half round
          const L = [-1.18, 0, 1.18].map((e) => K.pointed(c + e, 0.92, 14.3, e ? 15.2 : 16, e ? 0.8 : 0.85, 4)); for (const q of L) hole(f, q, -0.62, 0.3, glass)
          fan.push(sink(stone, f, K.arch(c, fw, 14.2, 15.3, 12), -0.22, 0.4, L, stone, trim))
        } else {
          const lobes = Array.from({ length: 21 }, (_, k): XY => { const t = (-24 + (228 * k) / 20) * DEG, r = 1.5 * (0.87 + 0.13 * Math.abs(Math.cos(((t / DEG - 90) / 45.6) * Math.PI))); return [c + r * Math.cos(t), 15.85 + r * Math.sin(t)] })
          const q: Contour = [[c - 1.25, 14.35], [c + 1.25, 14.35], ...lobes]
          hole(f, q, -0.62, 0.3, glass)
          fan.push(sink(stone, f, K.arch(c, fw, 14.1, 15.75, 9), -0.22, 0.4, [q], stone, trim))
        }
        const back = K.friezeField(s0, s1, 12.2, 18.6, wide ? 9 : 7, { seg: 3, leg: 0.2 })
        K.plate(trim, f, K.whole(f, 12, 19), [sink(trim, f, back, 0, 0.22, fan, stone, trim)])
      } else K.plate(stone, f, K.whole(f, 12, 19), [win(w, f, 0, { c, w: 3, z0: 14.2, zs: 15.7, seg: 2, depth: 0.5 })])
      // the lancets
      const L: Contour[] = [], lights: [number, number, number, number, number][] = wide ? [[-1.55, 1.05, 20.1, 23.9, 1.45], [0, 1.25, 20.1, 25, 1.75], [1.55, 1.05, 20.1, 23.9, 1.45]] : [[-0.69, 1.04, 20.1, 24.5, 1.4], [0.69, 1.04, 20.1, 24.5, 1.4]]
      const [ow, zs, rise] = wide ? [5.4, 23.6, 3.9] : [4, 24.1, 3.6], D = hi ? -0.25 : 0
      const inner: Contour[] = []
      for (const [e, lw, z0, z, r] of lights) inner.push(hole(f, K.pointed(c + e, lw, z0, z, r, S(4, 1)), hi ? D - 0.4 : 0, hi ? 0.35 : 0.5, glass))
      if (hi) {
        for (const e of wide ? [-0.98, 0.98] : [0]) inner.push(hole(f, K.roundel(c + e, wide ? 26.2 : 26.55, wide ? 0.34 : 0.42, wide ? 9 : 8, wide ? 3 : 4), D - 0.4, 0.35, wide ? slate : glass))
        L.push(sink(stone, f, K.pointed(c, ow, 19.9, zs, rise, 6), D, 0.4, inner, stone, trim))
        const field = sink(trim, f, K.rect(s0, s1, 19.35, 28.2), 0, 0.25, L, stone, trim)
        K.plate(trim, f, K.whole(f, 19, 28.5), [field])
        for (const e of [-1, 1]) for (const [z0, z1] of [[20, zs]]) { const [x, y] = f.at(c + e * (ow / 2 - 0.14), 0, D - 0.1), g = f.n(0); K.engaged(trim, x, y, z0, z1, 0.11, g); lid(f, c + e * (ow / 2 - 0.14), D - 0.1, z1, 0.11) }
      } else {
        K.plate(stone, f, K.whole(f, 19, 28.5), inner)
      }
    }
    // the gallery storey
    const n = wide ? 4 : 3, off = wide ? 1.95 : 1.35, gw = wide ? 2.5 : 1.75
    if (hi) {
      K.plate(trim, f, [[a, 28.5], [s0, 28.5], [s0, 29.95], [a, 29.95]]); K.plate(trim, f, [[s1, 28.5], [b, 28.5], [b, 29.95], [s1, 29.95]])
      K.slabFrieze({ frame: trim, slab: slate }, f, 28.5, 29.95, wide ? 12 : 8, { s0, s1, post: 0.19, rail: 0.22, depth: 0.16 })
      const G = [-1, 1].map((e) => sink(stone, f, K.friezeField(c + e * off - gw / 2, c + e * off + gw / 2, 30, 31.72, n, { seg: 4, leg: 0.18 }), 0, 0.8, [], slate))
      for (const e of [-1, 1]) for (let k = 1; k < n; k++) half(f, c + e * off - gw / 2 + (k * gw) / n, -0.16, 30.01, 31.46, 0.1)
      K.plate(stone, f, [[a, 29.95], [b, 29.95], [b, 31.8], [a, 31.8]], G)
      const m = wide ? 11 : 7, seat = K.friezeField(0.12, f.w - 0.12, 31.85, 32.66, m, { seg: 2, leg: 0.16 })
      K.plate(stone, f, K.whole(f, 31.8, 32.7), [sink(stone, f, seat, 0, 0.2, [], stone, trim)])
    } else {
      const A = i === 0 ? [] : [-1, 1].map((e) => sink(stone, f, K.rect(c + e * off - gw / 2, c + e * off + gw / 2, 30, 31.65), 0, 0.6, [], slate))
      K.plate(stone, f, K.whole(f, 28.5, 32.7), i === 0 ? [] : [...A, sink(trim, f, K.rect(s0, s1, 28.75, 29.7), 0, 0.3, [], slate)])
    }
  })
  if (hi) {
    const skip = (i: number) => i !== 0
    K.moulding(trim, plan, true, string(19, 0.24), false, skip); K.moulding(trim, plan, true, string(28.5, 0.24))
    K.moulding(trim, plan, true, [[0, 32.6], [0.22, 32.72], [0.22, 32.85], [0.38, 32.88], [0.62, 33.12], [0.62, 33.3], [0, 33.3]])
  } else K.moulding(trim, plan, true, [[0, 32.4], [0.6, 33], [0.6, 33.3], [0, 33.3]])
  const TOP = 46.9, eave = F.map((f): V3 => f.at(f.l(0.78), 33.28, 0.78))
  K.coneRoof(lead, eave, [DX, DY, TOP], { closed: true, floor: true })
  // the red dormers: two over the porch and over the choir, a pair to the north and the south
  const roofAt = (x: number, y: number) => { // height of the roof over a point
    let h = 99; for (let i = 0; i < 10; i++) { const p = eave[i], q = eave[(i + 1) % 10], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l], m = (DX - p[0]) * n[0] + (DY - p[1]) * n[1], d = (x - p[0]) * n[0] + (y - p[1]) * n[1]; h = Math.min(h, 33.28 + ((TOP - 33.28) * d) / m) } return h }
  for (const [px, py, a] of [[-9.4, 0, 180], [-4.4, 0, 180], [9.4, 0, 0], [4.4, 0, 0], [1.25, 4, 74.5], [-1.25, 4, 105.5], [1.25, -4, -74.5], [-1.25, -4, -105.5]]) {
    const u = [Math.cos(a * DEG), Math.sin(a * DEG)], hw = hi ? 0.46 : 0.6, x = DX + px, y = DY + py, z0 = roofAt(x, y), at = (o: number, s: number): XY => [x + u[0] * o - u[1] * s, y + u[1] * o + u[0] * s]
    const z = z0 + 1.15, back = -1.5, [fl, fr] = [at(0, -hw), at(0, hw)]
    K.quad(red, [...fl, z0 - 0.3], [...fr, z0 - 0.3], [...fr, z], [...fl, z]); K.tri(red, [...fl, z], [...fr, z], [...at(0, 0), z + 0.42])
    K.quad(red, [...at(back, -hw), z0 - 0.3], [...fl, z0 - 0.3], [...fl, z], [...at(back, -hw), z]); K.quad(red, [...fr, z0 - 0.3], [...at(back, hw), z0 - 0.3], [...at(back, hw), z], [...fr, z])
    const e = hi ? 0.14 : 0.02, A = [at(e, -hw - e), at(e, 0), at(e, hw + e)], B = [at(back, -hw - e), at(back, 0), at(back, hw + e)], Z = [z - 0.08, z + 0.5, z - 0.08]
    K.quad(lead, [...A[0], Z[0]], [...A[1], Z[1]], [...B[1], Z[1]], [...B[0], Z[0]]); K.quad(lead, [...A[1], Z[1]], [...A[2], Z[2]], [...B[2], Z[2]], [...B[1], Z[1]])
    if (hi) { K.quad(lead, [...B[0], Z[0] - 0.08], [...B[1], Z[1] - 0.08], [...A[1], Z[1] - 0.08], [...A[0], Z[0] - 0.08]); K.quad(lead, [...B[1], Z[1] - 0.08], [...B[2], Z[2] - 0.08], [...A[2], Z[2] - 0.08], [...A[1], Z[1] - 0.08])
      for (const [i, j] of [[0, 1], [1, 2]]) K.quad(lead, [...A[i], Z[i] - 0.08], [...A[j], Z[j] - 0.08], [...A[j], Z[j]], [...A[i], Z[i]])
      K.quad(lead, [...B[0], Z[0] - 0.08], [...A[0], Z[0] - 0.08], [...A[0], Z[0]], [...B[0], Z[0]]); K.quad(lead, [...A[2], Z[2] - 0.08], [...B[2], Z[2] - 0.08], [...B[2], Z[2]], [...A[2], Z[2]]) }
  }
  { // ball and ring cross
    knob(trim, DX, DY, TOP, 48, hi ? 0.42 : 0.5)
    if (hi) {
      K.finialCross(slate, DX, DY, 48.35, 3, 1.9, 0.13, 'y')
      const f = K.walls([[DX, DY - 1], [DX, DY + 1]])[0], z = 50.23, o = K.roundel(1, z, 0.6, 12), q = K.roundel(1, z, 0.46, 12)
      K.plate(slate, f, o, [q], 0.045); const g = K.walls([[DX, DY + 1], [DX, DY - 1]])[0]; K.plate(slate, g, o, [q], 0.045)
      o.forEach((p, i) => { const r = o[(i + 1) % 12], s = q[i], t = q[(i + 1) % 12]; K.quad(slate, f.at(...p, -0.045), f.at(...r, -0.045), f.at(...r, 0.045), f.at(...p, 0.045)); K.quad(slate, f.at(...t, -0.045), f.at(...s, -0.045), f.at(...s, 0.045), f.at(...t, 0.045)) })
      for (const [s, h] of [[-0.98, z], [0.98, z]]) K.block(slate, DX - 0.07, DX + 0.07, DY + s - 0.12, DY + s + 0.12, h - 0.16, h + 0.16)
    } else K.finialCross(slate, DX, DY, 48.2, 3, 1.9, 0.2, 'y')
  }

  // ---- the ring round its foot, with the old niches behind it
  const ring = F.map((f): XY => { const p = f.at(f.l(2.3), 0, 2.3); return [p[0], p[1]] }), RF = K.walls(ring, true), sides = [1, 2, 3, 4, 6, 7, 8, 9], E = 11.75
  for (const i of sides) {
    const f = RF[i], north = i < 5, single = i === 1 || i === 4 || i === 6 || i === 9, c = i === 1 || i === 6 ? f.w - 2.85 : i === 4 || i === 9 ? 2.85 : f.w / 2
    const low: Contour[] = [], top: Contour[] = []
    if (hi) {
      if (i === 6) { // the traceried lancet beside the south chapel
        const q = K.pointed(c, 1.5, 3, 5.6, 1.45, 6); low.push(hole(f, q, -0.2, 0.4, glass)); K.bar(trim, f, [c + 0.05, 3], [c + 0.05, 6.1], 0.1, -0.6, -0.42); K.bar(trim, f, [c - 0.7, 5.35], [c + 0.7, 5.35], 0.1, -0.6, -0.44)
      } else low.push(win(w, f, -0.2, { c: c, w: 0.85, z0: 3.1, zs: 4.75, depth: 0.4, splay: 0.1, seg: 6 }))
      const aw = single ? 4.2 : 4.9
      const niche = sink(stone, f, K.pointed(c, aw, 1.4, 4.4, 2.55, 5), 0, 0.2, low, stone, trim)
      K.plate(stone, f, K.whole(f, 0, 7.4), [niche])
      top.push(win(w, f, -0.15, { c, w: 1.05, z0: 8.3, zs: 10.1, depth: 0.42, splay: 0.1, seg: 8 }))
      for (const e of single ? (i === 6 ? [1] : []) : [-1.85, 1.85]) top.push(hole(f, K.roundel(c + (single ? 1.4 : e), 10, 0.44, 8, 0), -0.15, 0.4, glass))
      K.plate(stone, f, K.whole(f, 7.4, E), [sink(stone, f, K.friezeField(0.9, f.w - 0.9, 7.6, 11.4, 7, { seg: 3, leg: 0.2 }), 0, 0.15, top, stone, trim)])
    } else {
      top.push(win(w, f, 0, { c, w: 1.3, z0: 8.2, zs: 10.1, depth: 0.45, seg: 2 }))
      K.plate(stone, f, K.whole(f, 0, E), [...low, ...top])
    }
    const q = [f.at(f.l(0), E, 0), f.at(f.r(0), E, 0)], D = F[i]
    void q; void north
    const e0 = f.at(f.l(0.42), E + 0.2, 0.42), e1 = f.at(f.r(0.42), E + 0.2, 0.42)
    K.quad(lead, e0, e1, D.at(D.r(-0.22), 13.95, -0.22), D.at(D.l(-0.22), 13.95, -0.22))
  }
  for (const run of [ring.slice(1, 6), [...ring.slice(6), ring[0]]]) {
    K.moulding(trim, run, false, hi ? [[0, E - 0.25], [0.16, E - 0.18], [0.16, E - 0.08], [0.42, E + 0.05], [0.42, E + 0.2], [0, E + 0.2]] : [[0, E - 0.3], [0.42, E], [0.42, E + 0.2], [0, E + 0.2]])
    if (hi) K.moulding(trim, run, false, plinth(1.75, 0.16))
  }

  // ---- the flying buttresses at its corners
  for (const [k, a] of [[2, 57], [3, 90], [4, 123], [7, 237], [8, 270], [9, 303]]) {
    void k
    const u: XY = [Math.cos(a * DEG), Math.sin(a * DEG)], P = (r: number): XY => [DX + u[0] * r, DY + u[1] * r]
    const box = (p: Part, r0: number, r1: number, h: number, prof: [number, number][]) => { // a pier's outline, offset by [out, z]
      const L = prof.map(([o, z]): V3[] => [[r0 - Math.max(0, o), -h - o], [r1 + o, -h - o], [r1 + o, h + o], [r0 - Math.max(0, o), h + o]].map(([r, s]): V3 => [DX + u[0] * r - u[1] * s, DY + u[1] * r + u[0] * s, z])); p.loft(L); p.cap(L[L.length - 1], true)
    }
    if (hi) box(trim, 13, 15.45, 0.85, [[0.18, 0], [0.18, 1.7], [0, 1.95]])
    box(trim, 13, 15.45, 0.85, [[0, 0], [0, E]])
    box(lead, 13, 15.45, 0.85, hi ? [[0, E - 0.2], [0.16, E], [0.16, E + 0.2], [-0.2, E + 0.8]] : [[0.12, E], [-0.2, E + 0.8]])
    // the slender upper pier and the arch to the wall
    const r0 = 13.35, r1 = 15.15, h = 0.6, arc = Array.from({ length: S(6, 2) }, (_, i): XY => { const t = ((i + 1) / (S(6, 2) + 1)) * Math.PI * 0.62; return [r0 - 1.35 + 1.35 * Math.cos(t), 20.6 + 1.3 * Math.sin(t)] })
    const c: Contour = [[r0, E], [r1, E], [r1, 21.9], [r0 + 0.2, 21.95], [11.7, 22.55], [11.7, 21.9], ...arc.reverse(), [r0, 20.6]]
    slice(stone, P(0), P(1), h, c.slice().map((x): XY => x))
    // the cap: a small gabled roof along the pier, dropping to a slope over the arch
    const V = (r: number, s: number, z: number): V3 => [DX + u[0] * r - u[1] * s, DY + u[1] * r + u[0] * s, z], ov = hi ? 0.2 : 0.02, oe = hi ? 0.2 : 0.07, o = h + ov, e = [V(r1 + oe, -o, 21.85), V(r1 + oe, 0, 22.95), V(r1 + oe, o, 21.85)], m = [V(r0, -o, 21.95), V(r0, 0, 23.05), V(r0, o, 21.95)], b = [V(11.6, -o, 22.6), V(11.6, 0, 23.2), V(11.6, o, 22.6)]
    for (const [p, q] of [[m, e], [b, m]]) { K.quad(lead, p[0], q[0], q[1], p[1]); K.quad(lead, p[1], q[1], q[2], p[2]); if (hi) K.quad(lead, p[2], q[2], q[0], p[0]) }
    K.tri(trim, e[0], e[2], e[1])
    if (hi) {
      box(trim, r0, r1, h, [[0, 20.2], [0.14, 20.35], [0.14, 20.5], [0, 20.75]])
      if (a === 123) { // the bronze dove on the north-western pier
        const g = V(14.9, 0, 23.1), ax = -20 * DEG, dv = (p: number, s: number, z: number): V3 => [g[0] + Math.cos(ax) * p - Math.sin(ax) * s, g[1] + Math.sin(ax) * p + Math.cos(ax) * s, g[2] + z]
        const body = [[-0.55, 0.25, 0.05], [-0.1, 0.3, 0.2], [0.25, 0.62, 0.16], [0.42, 0.85, 0.08]].map(([p, z, r]) => [0, 60, 120, 180, 240, 300].map((t): V3 => dv(p, r * Math.cos(t * DEG), z + r * Math.sin(t * DEG)))); slate.loft(body); slate.cap(body[3], true); slate.cap(body[0], false)
        for (const s of [-1, 1]) { const q = [dv(0.2, s * 0.12, 0.5), dv(-0.25, s * 0.14, 0.3), dv(-0.75, s * 0.5, 1.15), dv(-0.2, s * 0.42, 1.35)]; K.quad(slate, q[0], q[1], q[2], q[3]); K.quad(slate, q[3], q[2], q[1], q[0]) }
        K.block(slate, g[0] - 0.09, g[0] + 0.09, g[1] - 0.09, g[1] + 0.09, 22.8, 23.4)
      }
    }
  }
  // raking walls between the decagon and the choir
  slice(stone, [1.2, 6.6], [4.2, 8.2], 0.5, [[0, 12], [3.4, 12], [3.4, 25.6], [0, 27.6]], slate, (a, b) => a[1] > 20 && b[1] > 20)
  slice(stone, [1.2, -4.1], [5.4, -5.4], 0.55, [[0, 12], [4.4, 12], [4.4, 23.2], [3, 23.2], [0, 25.2]], lead, (a, b) => a[1] > 20 && b[1] > 20)

  // ---- the three stair turrets
  const turret = (x: number, y: number, r: number, z0: number, st: number[], zg: number, apex: number, gables: boolean) => {
    const P = K.ngon(x, y, r, S(8, 6)), G = K.walls(P, true), Z = hi ? [z0, ...st, zg] : [z0, zg]
    G.forEach((f, i) => {
      const c = f.w / 2
      for (let k = 0; k < Z.length - 1; k++) {
        const a = Z[k], b = Z[k + 1], holes: Contour[] = []
        if (gables && (k > 1 || !hi)) {
          const top = k === Z.length - 2, aw = f.w - 0.36
          if (hi) {
            const inner = (i + k) % 2 === 0 ? [slit(f, c, top ? b - 2.6 : a + 0.6, top ? b - 1 : a + 2, -0.12, 0.26)] : []
            holes.push(sink(stone, f, r > 1.5 && top ? K.friezeField(0.18, f.w - 0.18, a + 0.35, b - 0.3, 2, { seg: 4, leg: 0.12 }) : K.arch(c, aw, a + 0.35, b - 0.3 - aw / 2, 3), 0, 0.12, r > 1.5 && top ? [] : inner, stone, trim))
          } else if (i % 3 === 0) holes.push(slit(f, c, b - 2.8, b - 0.9, 0, 0.45))
        } else if (!gables && k === Z.length - 2) {
          holes.push(hole(f, K.arch(c, hi ? 0.92 : 1, hi ? a + 0.3 : 23.7, b - 1, S(5, 2)), 0, 0.5, slate)); if (hi) K.engaged(trim, ...(f.at(c, 0, -0.22).slice(0, 2) as XY), a + 0.32, b - 0.62, 0.08, f.n(0))
        } else if (!gables && k > 0 && hi && (i === 1 || i === 2)) holes.push(slit(f, c, a + 1, a + 2.3))
        K.plate(stone, f, K.whole(f, a, b), holes)
      }
    })
    if (hi) for (const z of st) K.moulding(trim, P, true, string(z, 0.16))
    K.moulding(trim, P, true, slim(zg - 0.28, 0.22, 0.3))
    if (gables) {
      K.foldedHelm({ wall: stone, roof: lead }, P, zg, r > 1.5 ? 1.7 : 1.5, [x, y, apex], 0.16)
      if (hi) for (const f of K.walls(P, true)) { const g = r > 1.5 ? 1.7 : 1.5, [px, py] = f.at(f.w / 2, 0, 0.16); bead(px, py, zg + g + 0.12, 0.15) }
    } else K.spire(lead, P, zg, [x, y, apex], { over: 0.34, foot: hi ? [0.12, 0.35] : undefined })
    knob(lead, x, y, apex - 0.05, apex + 0.75, 0.26)
  }
  turret(-22, 9.3, 1.42, 0, [14.7, 18.4], 23, 28.4, true)
  turret(-22.1, -7.9, 1.68, 0, [14.3, 18], 23, 28.2, true)
  turret(4.6, 8.6, 1.95, 0, [12, 15.6, 19.2, 23.4], 26.6, 32, false)
  // the stepped buttresses that tie the western pair to the decagon
  for (const m of [1, -1]) {
    const y0 = DY + m * 5.05, ty = m > 0 ? 9.3 : -7.9
    slice(stone, [-24, y0], [-21, y0], 0.72, [[0, 8], [3, 8], [3, 21.3], [2.2, 21.3], [1.1, 19.8], [0.75, 19.8], [0, 18.8]], lead, (a, b) => a[1] > 18 && b[1] > 18 && a[1] !== b[1])
    slice(stone, [-22, y0], [-22, ty], 0.42, [[0, 8], [Math.abs(ty - y0), 8], [Math.abs(ty - y0), 20.6], [0, 21.2]], slate, (a, b) => a[1] > 18 && b[1] > 18)
  }

  // ---- the porch
  const PY = 0.1, HP = 6.35, X0 = -33.9, X1 = -29.7, X2 = -22.9, PE = 9.75, PR = 15.55, ps = (PR - PE) / HP, ST = 6.65
  {
    const f = K.walls([[X0, PY + HP], [X0, PY - HP]])[0], c = HP, low: Contour[] = [], top: Contour[] = []
    for (const [e, dw, zs, rise] of [[-3.36, 2.4, 2.9, 1.8], [0, 2.95, 2.9, 2.35], [3.36, 2.4, 2.9, 1.8]]) {
      const o = K.pointed(c + e, dw, 0, zs, rise, S(6, 2)), q = o.map((p): XY => [c + e + (p[0] - c - e) * 0.93, p[1] ? zs + (p[1] - zs) * 0.96 : 0])
      K.reveal(stone, f, o, 0, q, -0.75, false); K.plate(red, f, q, [], -0.75); low.push(o)
      if (hi) { // the leaves: rail, meeting line, panels
        K.bar(red, f, [c + e - dw * 0.45, 2.78], [c + e + dw * 0.45, 2.78], 0.18, -0.75, -0.62)
        for (const s of [-1, 1]) K.bar(red, f, [c + e + s * dw * 0.22 - dw * 0.17, 0.35], [c + e + s * dw * 0.22 + dw * 0.17, 0.35], 1.05, -0.75, -0.68)
        for (const s of [-1, 1]) K.bar(red, f, [c + e + s * dw * 0.22 - dw * 0.17, 1.55], [c + e + s * dw * 0.22 + dw * 0.17, 1.55], 1.1, -0.75, -0.68)
        for (const s of [-1, 1]) K.bar(trim, f, [c + e + s * (dw / 2 + 0.17) - 0.24, 2.72], [c + e + s * (dw / 2 + 0.17) + 0.24, 2.72], 0.16, -0.3, 0.1)
      }
    }
    for (const [e, ww, zs] of [[-2.98, 1.1, 9.05], [0, 1.4, 10.2], [2.98, 1.1, 9.05]]) top.push(win(w, f, 0, { c: c + e, w: hi ? ww : ww + 0.25, z0: 7.15, zs, seg: S(9, 2), depth: hi ? 0.4 : 0.45, splay: hi ? 0.18 : 0, order: hi ? 0.24 : 0 }))
    if (hi) {
      const q = K.friezeField(1.2, 2 * HP - 1.2, 5.75, 6.4, 18, { seg: 3, leg: 0.2 }); void q
      K.plate(stone, f, [[1.05, 0], ...low.flatMap((o) => [o[0], ...o.slice(2).reverse(), o[1]]), [2 * HP - 1.05, 0], [2 * HP - 1.05, 5.75], [1.05, 5.75]])
      K.plate(stone, f, K.rect(1.05, 2 * HP - 1.05, 5.75, ST), [sink(stone, f, q, 0, 0.12, [], stone, trim)])
      K.plate(trim, f, K.rect(0, 1.05, 0, ST)); K.plate(trim, f, K.rect(2 * HP - 1.05, 2 * HP, 0, ST))
      top.push(slit(f, c, 13, 14.4, 0, 0.26))
    } else K.plate(stone, f, [[0, 0], ...low.flatMap((o) => [o[0], ...o.slice(2).reverse(), o[1]]), [2 * HP, 0], [2 * HP, ST], [0, ST]])
    K.plate(stone, f, [[0, ST], [2 * HP, ST], [2 * HP, PE], [HP, PR], [0, PE]], top)
    K.gableCoping(trim, inward(f, 0.2), HP, HP + 0.46, PE - 0.46 * ps + 0.33, PR + 0.33, 0.34, 0.44)
    K.gableRoof(lead, X0 + 0.1, -21.4, PY - HP - 0.38, PY + HP + 0.38, PE - 0.38 * ps, PR, 'x', 0.22)
    { const e = K.walls([[-21.5, PY - HP], [-21.5, PY + HP]])[0]; K.plate(stone, e, [[0, PE - 0.1], [2 * HP, PE - 0.1], [HP, PR - 0.05]]) } // its end against the decagon
    if (hi) { K.block(trim, X0 - 0.1, X0 + 0.3, PY - 0.28, PY + 0.28, PR + 0.1, PR + 0.52); K.finialCross(trim, X0 + 0.1, PY, PR + 0.5, 1, 0.75, 0.24, 'y') } else K.finialCross(trim, X0 + 0.15, PY, PR, 1.4, 0.8, 0.28, 'y')
    // its flanks with the baroque side doors
    for (const m of [1, -1]) {
      const y = PY + m * HP, g = K.walls(m > 0 ? [[X1, y], [X0, y]] : [[X0, y], [X1, y]])[0], s = m > 0 ? 1.85 : 2.3, door = K.rect(s - 0.62, s + 0.62, 0.12, 2.5)
      hole(g, door, 0, 0.3, slate, trim); const cs = m > 0 ? [g.w - 0.95, g.w] : [0, 0.95]
      if (hi) {
        K.plate(stone, g, m > 0 ? K.rect(0, cs[0], 0, ST) : K.rect(cs[1], g.w, 0, ST), [door]); K.plate(trim, g, K.rect(cs[0], cs[1], 0, ST))
        for (const e of [-1, 1]) { K.bar(trim, g, [s + e * 0.86 - 0.22, 0], [s + e * 0.86 + 0.22, 0], 2.55, 0, 0.26); K.bar(trim, g, [s + e * 0.86 - 0.12, 1.1], [s + e * 0.86 + 0.12, 1.1], 1, 0.26, 0.4) }
        K.bar(trim, g, [s - 1.12, 2.55], [s + 1.12, 2.55], 0.34, 0, 0.3); K.bar(trim, g, [s - 1.25, 2.89], [s + 1.25, 2.89], 0.16, 0, 0.45)
        K.bar(trim, g, [s - 0.5, 3.05], [s + 0.5, 3.05], 1.15, 0, 0.18); K.bar(trim, g, [s - 0.3, 3.2], [s + 0.3, 3.2], 0.85, 0.18, 0.32); K.bar(trim, g, [s - 0.65, 4.2], [s + 0.65, 4.2], 0.14, 0, 0.32)
      } else K.plate(stone, g, K.whole(g, 0, ST), [door])
      const band: Contour[] = []; if (hi && m > 0) for (let k = 0; k < 9; k++) for (const z of [8.35, 8.75]) band.push(sink(stone, g, K.rect(0.35 + k * 0.4, 0.6 + k * 0.4, z, z + 0.24), 0, 0.1, [], slate))
      K.plate(stone, g, K.whole(g, ST, PE), band)
      K.moulding(trim, m > 0 ? [[X1, y], [X0, y]] : [[X0, y], [X1, y]], false, slim(PE - 0.38, 0.3, 0.34))
    }
    if (hi) K.moulding(trim, [[X1, PY + HP], [X0, PY + HP], [X0, PY - HP], [X1, PY - HP]], false, string(ST, 0.2))
  }
  // the arms beside it, with roofs that lean on the decagon
  const NY = 10.6, SY = -9.1, NZ = (x: number) => 9.35 + (x - X1) * 0.42, SZ = (x: number) => 9.55 + (x - X1) * 0.68
  {
    const f = K.walls([[X2, 7.5], [X2, NY], [X1, NY], [X1, PY + HP]]), g = f[1], c = g.w * 0.42, holes: Contour[] = []
    if (hi) {
      const O = K.roundel(c, 5.2, 1.95, 30), R = K.roundel(c, 5.2, 1.6, 30, 10); K.reveal(trim, g, R, -0.3, R, -0.6); K.plate(glass, g, R, [], -0.6)
      const hub = K.roundel(c, 5.2, 0.52, 10), eye = K.roundel(c, 5.2, 0.38, 10); K.reveal(trim, g, hub, -0.6, hub, -0.42); K.plate(trim, g, hub, [eye], -0.42); K.reveal(trim, g, eye, -0.42, eye, -0.55); K.plate(glass, g, eye, [], -0.55)
      for (let k = 0; k < 10; k++) { const t = (18 + k * 36) * DEG; K.bar(trim, g, [c + 0.5 * Math.cos(t) + 0.045 * Math.sin(t), 5.2 + 0.5 * Math.sin(t) - 0.045 * Math.cos(t)], [c + 1.3 * Math.cos(t) + 0.045 * Math.sin(t), 5.2 + 1.3 * Math.sin(t) - 0.045 * Math.cos(t)], 0.09, -0.6, -0.46) }
      holes.push(sink(stone, g, O, 0, 0.3, [R], stone, trim))
    } else holes.push(hole(g, K.roundel(c, 5.2, 1.65, 8), 0, 0.5, glass))
    K.plate(stone, g, [[0, 0], [g.w, 0], [g.w, NZ(X1)], [0, NZ(X2)]], holes)
    K.plate(stone, f[0], K.whole(f[0], 0, NZ(X2))); K.plate(stone, f[2], K.whole(f[2], 0, NZ(X1)))
    const cut = (x: number, z: number) => PY + (PR - z) / ps - 0.1, e = 0.3 // where the porch roof is as high
    const p = (x: number, y: number): V3 => [x, y, NZ(x) + 0.22]
    roof(lead, [p(X1 - e, cut(0, NZ(X1)) - 0.4), p(-21.4, cut(0, NZ(-21.4)) - 0.4), p(-21.4, 8.8), p(X2 + 0.1, NY + e), p(X1 - e, NY + e)].map((v): V3 => v), 0.24)
    if (hi) { K.moulding(trim, [[X1, NY], [X1, PY + HP]], false, slim(NZ(X1) - 0.5, 0.26, 0.4)); K.bar(trim, g, [0, NZ(X2) - 0.34], [g.w + 0.2, NZ(X1) - 0.42], 0.36, 0, 0.24) }
  }
  {
    const f = K.walls([[X1, PY - HP], [X1, SY], [X2, SY], [X2, -6]]), g = f[1]
    K.plate(stone, g, [[0, 0], [g.w, 0], [g.w, SZ(X2)], [0, SZ(X1)]]); K.plate(stone, f[2], K.whole(f[2], 0, SZ(X2)))
    if (hi) { K.plate(stone, f[0], K.rect(0, f[0].w - 1.1, 0, SZ(X1))); K.plate(trim, f[0], K.rect(f[0].w - 1.1, f[0].w, 0, SZ(X1))); K.moulding(trim, [[X1, PY - HP], [X1, SY]], false, string(ST, 0.16)) } else K.plate(stone, f[0], K.whole(f[0], 0, SZ(X1)))
    const cut = (z: number) => PY - (PR - z) / ps + 0.1, e = 0.3, p = (x: number, y: number): V3 => [x, y, SZ(x) + 0.22]
    roof(lead, [p(X1 - e, SY - e), p(X2 + 0.1, SY - e), p(-21.4, -7), p(-21.4, cut(SZ(-21.4)) + 0.4), p(X1 - e, cut(SZ(X1)) + 0.4)], 0.24)
    if (hi) { K.moulding(trim, [[X1, PY - HP], [X1, SY]], false, slim(SZ(X1) - 0.5, 0.26, 0.4)); K.bar(trim, g, [-0.2, SZ(X1) - 0.42], [g.w, SZ(X2) - 0.36], 0.36, 0, 0.24) }
  }
  { // the Pietà chapel of 1897: a gabled bay and its apse
    const x0 = -29.2, x1 = -24, y = -11.1, z = 7.9, zr = 10.1, G = K.walls([[x0, SY + 0.1], [x0, y], [x1, y], [x1, SY + 0.1]]), xm = (x0 + x1) / 2
    const light = (f: Facet, c: number, d = 0) => win(w, f, d, { c, w: hi ? 0.95 : 1.1, z0: 3, zs: 5, depth: 0.42, splay: hi ? 0.26 : 0, seg: S(8, 2) })
    K.plate(stone, G[0], K.whole(G[0], 0, z), [light(G[0], G[0].w / 2)]); K.plain(stone, G[2], 0, z)
    K.plate(stone, G[1], [[0, 0], [G[1].w, 0], [G[1].w, z], [G[1].w / 2, zr], [0, z]])
    K.gableCoping(trim, inward(G[1], 0.2), G[1].w / 2, G[1].w / 2 + 0.2, z + 0.12, zr + 0.33, 0.28, 0.4)
    K.gableRoof(lead, x0 - 0.25, x1 + 0.25, y + 0.1, SY + 0.6, z - 0.2, zr, 'y', 0.2)
    const r = 2.45, n = hi ? 5 : 3, cuts = S(2, 2), pts = K.arc(xm, y + 0.02, r, 180, 360, n * cuts)
    for (let i = 0; i < n; i++) {
      const f = K.curve(xm, y + 0.02, r, 180 + (i * 180) / n, 180 + ((i + 1) * 180) / n, cuts), lit = hi ? i % 2 === 1 || i === 0 : true
      if (hi) K.plate(stone, f, K.whole(f, 0, 7.1), [sink(stone, f, K.friezeField(0.14, f.w - 0.14, 1.2, 6.75, 3, { seg: 4, leg: 0.18 }), 0, 0.1, lit && i !== 0 ? [win(w, f, -0.1, { c: f.w / 2, w: 0.72, z0: 3, zs: 5.05, depth: 0.42, splay: 0.16, seg: 8 })] : [], stone, trim)])
      else K.plate(stone, f, K.whole(f, 0, 7.1), i === 1 ? [] : [win(w, f, 0, { c: f.w / 2, w: 0.95, z0: 3, zs: 5, depth: 0.42, seg: 2 })])
    }
    if (hi) K.moulding(trim, pts, false, string(6.95, 0.12), true)
    K.moulding(trim, pts, false, slim(7.05, 0.28, 0.4), true)
    const e = K.arc(xm, y + 0.02, r + 0.34, 180, 360, n * cuts).map(([a, b]): V3 => [a, b, 7.46]); K.coneRoof(lead, e, [xm, y + 0.02, 9.2], { round: true, floor: true })
    if (hi) { K.moulding(trim, [[x0, SY], [x0, y]], false, slim(z - 0.55, 0.22, 0.34)); K.moulding(trim, pts, false, plinth(0.75, 0.1), true) }
  }

  // ---- the baptistery on the south side
  {
    const P: XY[] = [[-13.2, -11.6], [-14.5, -18.1], [-8, -20.5], [-4.3, -19.5], [-3, -17.2], [-3.9, -14.3], [-5.4, -11.4]], G = K.walls(P), z = 7.75
    G.forEach((f, i) => {
      const c = f.w / 2, holes: Contour[] = []
      const lancet = (s: number, ww: number, zs: number, r: number) => holes.push(hole(f, K.pointed(s, ww, 2.6, zs, r, S(4, 1)), hi ? -0.12 : 0, 0.4, glass))
      if (i === 0) { if (hi) { lancet(c - 1.15, 0.6, 4.6, 0.6); lancet(c, 0.95, 5.2, 0.9); lancet(c + 1.15, 0.6, 4.6, 0.6) } else lancet(c, 2, 4.6, 1.4) }
      if (i === 1) { const d = K.pointed(c - 0.6, 1.3, 1.1, 2.85, 0.9, S(4, 1)); K.reveal(trim, f, d, hi ? -0.12 : 0, d, -0.5); K.plate(red, f, d, [], -0.5); holes.push(d) }
      if (i === 3 || i === 5) lancet(c, hi ? 0.8 : 1, 4.8, 0.8)
      if (hi) {
        const n = Math.round(f.w / 0.95)
        K.plate(stone, f, K.whole(f, 0, z), [sink(stone, f, K.rect(0.4, f.w - 0.4, i === 1 ? 1.05 : 2.2, 7.15), 0, 0.12, holes, stone, trim)])
        for (let k = 0; k < n; k++) { const s = ((k + 0.5) * f.w) / n; K.bar(trim, f, [s - 0.1, 7.32], [s + 0.1, 7.32], 0.2, 0, 0.2) }
        if (i === 0) K.bar(trim, f, [c - 1.7, 2.42], [c + 1.7, 2.42], 0.16, -0.12, 0.12)
      } else K.plate(stone, f, K.whole(f, 0, z), holes)
    })
    if (hi) { for (const run of [P.slice(0, 2).concat([[-12.6, -18.81]]), [[-10, -19.76], ...P.slice(2)]] as XY[][]) K.moulding(trim, run, false, [[0, 0], ...plinth(2, 0.16)]) }
    K.moulding(trim, P, false, slim(z - 0.24, hi ? 0.28 : 0.41, 0.4))
    const e = G.map((f): V3 => f.at(f.l(0.42), z + 0.14, 0.42)); const last = G[G.length - 1]; e.push(last.at(last.w + 0.4, z + 0.14, 0.42))
    const A: V3 = [-10.2, -14.7, 11.2], B: V3 = [-7.6, -15.2, 11.2]
    // side by side round the short ridge
    K.quad(slate, e[0], e[1], A, [-10.2, -11.7, 11.2]); K.quad(slate, e[1], e[2], B, A); K.tri(slate, e[2], e[3], B); K.tri(slate, e[3], e[4], B); K.tri(slate, e[4], e[5], B); K.quad(slate, e[5], e[6], [-7.6, -11.7, 11.2], B); K.quad(slate, A, B, [-7.6, -11.7, 11.2], [-10.2, -11.7, 11.2])
    if (hi) { const x = -4.6, y = -17.6; K.block(red, x - 0.55, x + 0.35, y - 0.55, y + 0.35, 8.3, 9.55); K.block(slate, x - 0.75, x + 0.55, y - 0.75, y + 0.55, 9.55, 9.75) }
  }

  // ---- the long choir
  const CW = 6.5, CE = 19.7, CR = 25.75, cs = (CR - CE) / CW, CX0 = 2.6, CX1 = 27
  for (const m of [1, -1]) {
    const y = AX + m * CW, pts: XY[] = m > 0 ? [[CX1, y], [3.1, y]] : [[CX0, y], [CX1, y]], f = K.walls(pts)[0], s = (x: number) => (m > 0 ? CX1 - x : x - CX0), holes: Contour[] = []
    for (const x of m > 0 ? [9.95, 19.5] : [20.9]) {
      const c = s(x), ww = hi ? 3.7 : 3.6, q = K.pointed(c, ww, 10.7, 15.4, 3, S(8, 4))
      if (hi) {
        const o = K.pointed(c, ww + 0.5, 10.5, 15.4, 3.3, 8); K.reveal(trim, f, o, 0, q.length === o.length ? q : o, -0.35); K.plate(glass, f, q, [], -0.35); holes.push(o)
        for (const e of [-0.62, 0.62]) K.bar(trim, f, [c + e - 0.07, 10.75], [c + e + 0.07, 10.75], 5.1, -0.35, -0.2)
        for (const e of [-1.24, 0, 1.24]) { // pointed heads of the three lights
          const a: XY = [c + e - 0.6, 15.3], b: XY = [c + e, 16.1], d: XY = [c + e + 0.6, 15.3]; K.bar(trim, f, a, b, 0.12, -0.35, -0.21); K.bar(trim, f, b, d, 0.12, -0.35, -0.21)
        }
        const O = K.roundel(c, 16.95, 0.74, 14), I = quatrefoil(c, 16.95, 0.3); K.plate(trim, f, O, [I], -0.2); K.reveal(trim, f, O, -0.35, O, -0.2); K.reveal(trim, f, I, -0.2, I, -0.35)
      } else { hole(f, q, 0, 0.5, glass); holes.push(q) }
    }
    if (hi) {
      for (const x of m > 0 ? [12.6, 17.2, 19.9, 22.6, 25.2] : [17.4, 20.1, 22.8, 25.4]) holes.push(sink(stone, f, K.arch(s(x), 2.2, 5.4, 8.6, 8), 0, 0.16, [], stone, trim))
      for (const x of m > 0 ? [13, 18.1, 21.6, 25] : [18, 21.6, 25]) holes.push(win(wd, f, 0, { c: s(x), w: 0.95, z0: 1.75, zs: 2.8, depth: 0.45, splay: 0.12, seg: 6 }))
      for (const x of m > 0 ? [15.2, 24.2] : [16.6, 25.2]) holes.push(sink(stone, f, K.arch(s(x), 1.7, 10.7, 17.4, 8), 0, 0.14, [], stone, trim))
      consoles(f, 0.2, f.w - 0.2, CE - 0.45, 1.8)
      K.moulding(trim, pts, false, plinth(m > 0 ? 1.7 : 1.65, 0.14))
    }
    K.plate(stone, f, K.whole(f, 0, CE), holes); K.moulding(trim, pts, false, slim(CE - 0.45, 0.3, 0.45))
    const bx = m > 0 ? 14.7 : 15.9, bw = 0.55, y1 = y + m * 1.9 // its buttress
    slice(trim, [bx, y - m * 0.2], [bx, y1], bw, [[0, 0], [2.1, 0], [2.1, m > 0 ? 16.6 : 12.4], [0, m > 0 ? 18.4 : 14.4]], slate, (a, b) => a[1] > 10 && b[1] > 10)
  }
  { // roof: hipped towards the decagon, the ridge running through to the east gable
    const e = CW + 0.42, z = CE - 0.42 * cs + 0.3, r = CR + 0.3, x0 = 2.3, x1 = 6.8, xe = 34.36, A: V3 = [x0, AX - e, z], B: V3 = [xe, AX - e, z], C: V3 = [xe, AX, r], D: V3 = [x1, AX, r], H: V3 = [xe, AX + e, z], I: V3 = [x0, AX + e, z]
    K.quad(slate, A, B, C, D); K.quad(slate, D, C, H, I); K.tri(slate, I, A, D); K.quad(slate, A, I, H, B); K.tri(slate, B, H, C)
    for (const [x, m] of hi ? [[9.2, 1], [14.2, 1], [19, 1], [9.2, -1], [14, -1], [17.2, -1], [20, -1]] : [[11.5, 1], [17, 1], [14, -1], [18, -1]]) { // red dormers
      const y = AX + m * 3.9, zz = CR - 3.9 * cs + 0.35, hw = 0.38, F1 = K.walls(m > 0 ? [[x + hw, y], [x - hw, y]] : [[x - hw, y], [x + hw, y]])[0]
      K.plate(red, F1, [[0, zz - 0.2], [2 * hw, zz - 0.2], [2 * hw, zz + 0.75], [hw, zz + 1.1], [0, zz + 0.75]])
      const Q = (a: number, b: number, h: number): V3 => [x + a, y - m * b, h], L = [Q(-hw, 0, zz - 0.2), Q(-hw, 1.4, zz - 0.2), Q(-hw, 1.4, zz + 0.75), Q(-hw, 0, zz + 0.75)], R = [Q(hw, 0, zz - 0.2), Q(hw, 1.4, zz - 0.2), Q(hw, 1.4, zz + 0.75), Q(hw, 0, zz + 0.75)]
      if (m > 0) { K.quad(slate, L[0], L[1], L[2], L[3]); K.quad(slate, R[0], R[3], R[2], R[1]) } else { K.quad(slate, L[0], L[3], L[2], L[1]); K.quad(slate, R[0], R[1], R[2], R[3]) }
      const o = hi ? 0.12 : 0.01, T = [Q(-hw - o, -o, zz + 0.68), Q(0, -o, zz + 1.2), Q(hw + o, -o, zz + 0.68), Q(hw + o, 1.7, zz + 0.68), Q(0, 1.7, zz + 1.2), Q(-hw - o, 1.7, zz + 0.68)]
      const s = m > 0 ? (a: V3, b: V3, c: V3, d: V3) => K.quad(slate, d, c, b, a) : (a: V3, b: V3, c: V3, d: V3) => K.quad(slate, a, b, c, d); s(T[0], T[1], T[4], T[5]); s(T[1], T[2], T[3], T[4]); if (hi) { s(T[5], T[4], T[1], T[0]); s(T[4], T[3], T[2], T[1]) }
    }
  }
  { // the crypt stair on the north side
    const x0 = 6.2, x1 = 11.6, y = AX + CW, y1 = y + 2.9, f = K.walls([[x1, y], [x1, y1], [x0, y1], [x0, y]]), g = f[1], H = (x: number) => 7.4 + (x1 - x) * 0.28
    const eye = hi ? quatrefoil(g.w * 0.45, 5.1, 0.33) : null
    K.plate(stone, g, [[0, 0], [g.w, 0], [g.w, H(x0)], [0, H(x1)]], eye ? [hole(g, eye, 0, 0.4, glass, trim)] : []); K.plate(stone, f[0], [[0, 0], [f[0].w, 0], [f[0].w, H(x1)], [0, H(x1)]]); K.plain(stone, f[2], 0, H(x0))
    roof(slate, [[x0 - 0.2, y - 0.1, H(x0) + 0.3], [x1 + 0.25, y - 0.1, H(x1) + 0.2], [x1 + 0.25, y1 + 0.3, H(x1) + 0.2], [x0 - 0.2, y1 + 0.3, H(x0) + 0.3]], 0.24)
  }

  // ---- the sacristy of 1319
  {
    const x0 = 4.3, x1 = 14, y0 = -16.9, y1 = -4.9, z = 14.9, xm = 9.15, zr = 19.6, F = K.walls([[x0, y1], [x0, y0], [x1, y0], [x1, y1]])
    F.forEach((f, i) => {
      const holes: Contour[] = []
      for (const c of i === 1 ? [f.w * 0.55] : [f.w * 0.27, f.w * 0.73]) {
        if (i === 0) { if (hi) holes.push(win(w, f, 0, { c, w: 0.9, z0: 9.6, zs: 11.7, depth: 0.4, seg: 8, splay: 0.1 })); continue }
        const ww = 2.9, z0 = i === 1 ? 9 : 4.4, q = K.pointed(c, ww, z0, 10.6, 2.4, S(7, 3)); hole(f, q, 0, 0.45, glass, trim); holes.push(q)
        if (hi) { for (const e of [-0.72, 0, 0.72]) K.bar(trim, f, [c + e - 0.06, z0], [c + e + 0.06, z0], 10.9 - z0 + (e ? 0 : 0.5), -0.45, -0.3); const O = K.roundel(c, 12, 0.5, 12), I = quatrefoil(c, 12, 0.2); K.plate(trim, f, O, [I], -0.3); K.reveal(trim, f, O, -0.45, O, -0.3); K.reveal(trim, f, I, -0.3, I, -0.45) }
      }
      K.plate(stone, f, K.whole(f, 0, z), holes)
    })
    const pts: XY[] = [[x0, y1], [x0, y0], [x1, y0], [x1, y1]]; K.moulding(trim, pts, false, slim(z - 0.4, 0.28, 0.42)); if (hi) { K.moulding(trim, pts, false, string(3.9, 0.14)); K.moulding(trim, pts, false, plinth(1.9, 0.14)) }
    const o = 0.38, zz = z + 0.02, yh = y0 + 3.9, a: V3 = [x0 - o, y1, zz], b: V3 = [x0 - o, y0 - o, zz], c: V3 = [x1 + o, y0 - o, zz], d: V3 = [x1 + o, y1, zz], R: V3 = [xm, yh, zr], T: V3 = [xm, y1, zr]
    K.quad(slate, a, b, R, T); K.tri(slate, b, c, R); K.quad(slate, c, d, T, R); K.quad(slate, a, d, c, b); K.tri(slate, d, a, T)
    for (const [bx, by, dx, dy] of [[x1, -10.9, 1, 0], [x1, y0 + 0.57, 1, 0], [x1 - 0.55, y0, 0, -1]]) slice(trim, [bx - dx * 0.2, by - dy * 0.2], [bx + dx * 1.5, by + dy * 1.5], 0.45, [[0, 0], [1.7, 0], [1.7, 11.6], [0, 13.4]], slate, (p, q) => p[1] > 11 && q[1] > 11)
    // the stair turret at its corner
    const tx = 4.9, ty = -17.3, P = K.ngon(tx, ty, 1.3, S(8, 6)); K.walls(P, true).forEach((f, i) => K.plate(stone, f, K.whole(f, 0, 18), hi && (i === 5 || i === 6) ? [slit(f, f.w / 2, 6, 7.4), slit(f, f.w / 2, 12.4, 13.8)] : []))
    if (hi) K.moulding(trim, P, true, string(14.7, 0.14)); K.moulding(trim, P, true, slim(17.72, 0.22, 0.3)); K.spire(lead, P, 18, [tx, ty, 22], { over: 0.3 }); knob(lead, tx, ty, 21.95, 22.5, 0.2)
    // and the low annex before it
    const A: XY[] = [[6, y0], [6, -19.5], [12.85, -19.5], [12.85, y0]], q = K.walls(A); q.forEach((f, i) => K.plate(stone, f, i === 1 ? K.whole(f, 0, 7.6) : [[0, 0], [f.w, 0], [f.w, i ? 10 : 7.6], [0, i ? 7.6 : 10]], i === 1 ? [2, 5].map((c) => win(w, f, 0, { c, w: 0.9, z0: 3.4, zs: 5, depth: 0.4, seg: S(6, 2) })) : []))
    roof(slate, [[5.75, -19.8, 7.7], [13.25, -19.8, 7.7], [13.25, y0 + 0.1, 10.3], [5.75, y0 + 0.1, 10.3]], 0.22)
  }

  // ---- the two towers beside the apse
  const TX = 30.7, H1 = 3.9, H2 = 3.52
  for (const m of [1, -1]) {
    const y = AX + m * 8.7
    const arcs: [number, number, number, number][] = [[5.3, 10.35, 5.5, 8.35], [10.35, 15.15, 10.6, 13.35], [15.15, 20.3, 15.4, 18.55]] // storey, column foot, springing
    K.walls(K.sq(TX, y, H1), true).forEach((f, i) => { // 0 south, 1 east, 2 north, 3 west
      const inside = (m > 0 && i === 0) || (m < 0 && i === 2), outer = (m > 0 && i === 2) || (m < 0 && i === 0), n = outer ? 3 : i === 1 ? 2 : 0
      if (!hi || inside || i === 3) {
        const holes = !hi && n ? arcs.slice(2).flatMap(([, , z0, zs]) => [win(wd, f, 0, { c: i === 1 ? (m > 0 ? f.w - 3.05 : 3.05) : f.w / 2, w: 1.1, z0: z0 + 1.3, zs, depth: 0.4, seg: 2 })]) : []
        K.plate(stone, f, K.whole(f, 0, 20.3), holes); return
      }
      // the bays run from the corner pier to the apse (east) or to the other corner
      const pw = 1.1, a = i === 1 && m < 0 ? 1.95 : pw, b = i === 1 && m > 0 ? f.w - 1.95 : f.w - pw, bay = (b - a) / n, mid = i === 1 ? (m > 0 ? 1 : 0) : 1, frieze: Contour[] = []
      for (let k = 0; k < n; k++) {
        const c = a + (k + 0.5) * bay
        frieze.push(sink(stone, f, K.friezeField(c - bay / 2 + 0.14, c + bay / 2 - 0.14, 2.5, 4.95, 3, { seg: 3, leg: 0.18 }), 0, 0.12, k === mid ? [win(wd, f, -0.12, { c, w: 0.75, z0: 2.7, zs: 3.7, depth: 0.45, splay: 0.12, seg: 6 })] : [], stone, trim))
      }
      K.plate(trim, f, K.whole(f, 0, 5.3), frieze)
      for (const [z0, z1, foot, zs] of arcs) {
        const holes: Contour[] = [], aw = bay - 0.36
        for (let k = 0; k < n; k++) {
          const c = a + (k + 0.5) * bay, inner: Contour[] = []
          if (k === mid) {
            const sm = z0 > 15 ? 1.25 : 1.05, q = K.arch(c, sm, foot + (z0 > 15 ? 0.9 : 0.7), zs - 0.6, 5)
            inner.push(z0 > 15 ? sink(stone, f, q, -0.3, 0.2, twin(f, c, 0.44, 0.07, foot + 1, zs - 0.75, -0.5, 0.06), stone, trim) : win(wd, f, -0.3, { c, w: 0.66, z0: foot + 0.95, zs: zs - 0.65, depth: 0.42, splay: 0.16, seg: 5 }))
          }
          holes.push(sink(stone, f, K.arch(c, aw, foot, zs, 6), 0, 0.3, inner, stone, trim))
        }
        for (let k = 0; k <= n; k++) half(f, a + k * bay, 0.06, foot - 0.25, zs, 0.17)
        const corner = z0 < 15
        if (!corner) K.plate(stone, f, K.whole(f, z0, z1), holes)
        else { const e0 = i === 1 && m < 0 ? 0 : 0.85, e1 = i === 1 && m > 0 ? f.w : f.w - 0.85; if (e0) K.plate(trim, f, K.rect(0, e0, z0, z1)); if (e1 < f.w) K.plate(trim, f, K.rect(e1, f.w, z0, z1)); K.plate(stone, f, K.rect(e0, e1, z0, z1), holes) }
      }
    })
    const P = K.sq(TX, y, H1), Q = K.sq(TX, y, H2)
    if (hi) { K.moulding(slate, P, true, plinth(2.05, 0.18)); for (const z of [5.3, 10.35, 15.15]) K.moulding(trim, P, true, string(z, 0.2)); K.moulding(trim, P, true, [[0, 20.05], [0.24, 20.25], [0.24, 20.38], [H2 - H1, 20.72]]) } else K.moulding(trim, P, true, [[0, 20.05], [0.2, 20.3], [H2 - H1, 20.7]])
    K.walls(Q, true).forEach((f, i) => {
      const inside = (m > 0 && i === 0) || (m < 0 && i === 2)
      for (const [z0, z1, n] of [[20.3, 26.85, 0], [26.85, 33.5, 1], [33.5, 40.05, 2]]) {
        const holes: Contour[] = []
        for (const e of [-1, 1]) {
          const c = f.w / 2 + e * 1.52, s0 = c - 1.12, s1 = c + 1.12
          if (!hi) { if (n === 0 || (n === 1 && inside)) continue; holes.push(n === 2 ? win(wd, f, 0, { c, w: 1.5, z0: 35.6, zs: 38, depth: 0.5, seg: 2 }) : sink(stone, f, K.rect(c - 0.75, c + 0.75, z0 + 2.7, z0 + 5), 0, 0.25, [], trim)); continue }
          const inner: Contour[] = []
          if (n === 2) {
            inner.push(sink(stone, f, K.arch(c, 1.66, 35.45, 37.95, 6), -0.16, 0.22, twin(f, c, 0.62, 0.09, 35.6, 37.75, -0.38, 0.09), stone, trim))
          } else if (!inside && (n || i !== 3)) { // two blind lights under one frame, one of them with a slit
            const z = n ? 29.3 : 23.4, zs = z + 1.75, q: Contour[] = []
            for (const l of [-1, 1]) q.push(sink(stone, f, K.arch(c + l * 0.4, 0.66, z, zs, 3), -0.16, 0.2, [], stone, trim))
            inner.push(...q); half(f, c, -0.15, z + 0.02, zs + 0.03, 0.08)
            K.bar(slate, f, [c - 0.68 + (e > 0 ? 0.78 : 0.5), z + 0.12], [c - 0.68 + (e > 0 ? 0.92 : 0.64), z + 0.12], 1.75, -0.36, -0.28)
          }
          holes.push(sink(stone, f, inside || (i === 3 && !n) ? K.rect(s0, s1, z0 + (n ? 0.45 : 0.75), z1 - 0.75) : K.friezeField(s0, s1, z0 + (n ? 0.45 : 0.75), z1 - 0.5, 3, i === 3 ? { seg: 2, leg: 0.2 } : { seg: 3, leg: 0.2, corbel: 0.6 }), 0, 0.16, inner, stone, trim))
        }
        K.plate(stone, f, K.whole(f, z0, z1), holes)
      }
    })
    if (hi) { K.moulding(trim, Q, true, string(26.85, 0.18)); K.moulding(trim, Q, true, string(33.5, 0.18)) }
    K.moulding(trim, Q, true, slim(39.85, 0.26, 0.4))
    // the folded roof: two gables to each side
    const M = Q.flatMap((p, i): XY[] => { const q = Q[(i + 1) % 4]; return [p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]] })
    K.foldedHelm({ wall: stone, roof: lead }, M, 40.22, 2, [TX, y, 44.6], 0.3)
    if (hi) for (const f of K.walls(M, true)) { K.bar(slate, f, [f.w / 2 - 0.08, 40.75], [f.w / 2 + 0.08, 40.75], 0.75, 0, 0.07) }
    const r = hi ? 0.06 : 0.12; K.block(slate, TX - r, TX + r, y - r, y + r, 44.2, hi ? 46.4 : 46.2)
  }

  // ---- the gable over the apse
  {
    const XG = 35, f = K.walls([[XG, AX - 5.2], [XG, AX + 5.2]])[0], c = 5.2, holes: Contour[] = [], ztop = 26.6, sl = 0.93, line = (a: number) => ztop - Math.abs(a) * sl
    if (hi) {
      for (const [a, z0, top, d] of [[0, 23.35, 25.55, 0.9], [-1.15, 23.35, 24.75, 0.8], [1.15, 23.35, 24.75, 0.8]]) holes.push(sink(stone, f, K.arch(c + a, d, z0, top - d / 2, 6), 0, 0.35, [], stone, trim))
      for (const e of [-1, 1]) for (let k = 0; k < 6; k++) {
        const a = e * (0.62 + k * 0.7), top = Math.min(line(Math.abs(a) + 0.25) - 0.35, [22.95, 22.95, 22.6, 22.6, 22.4, 22.2][k]), q = K.arch(c + a, 0.5, 21.05, top - 0.25, 5)
        holes.push(hole(f, q, 0, 0.55, slate)); if (k < 5) { const s = c + a + e * 0.35, h = Math.min(top, 22.2) - 0.25; half(f, s, 0.01, 21.1, h, 0.09); lid(f, s, 0.01, h, 0.065) }
      }
    } else { holes.push(sink(stone, f, K.rect(c - 1.6, c + 1.6, 23.35, 24.6), 0, 0.35, [], trim)); for (const e of [-1, 1]) holes.push(sink(stone, f, e < 0 ? K.rect(c - 3.6, c - 0.4, 21.1, 22.3) : K.rect(c + 0.4, c + 3.6, 21.1, 22.3), 0, 0.5, [], slate)) }
    K.plate(stone, f, [[0, 17], [2 * c, 17], [2 * c, line(5.2)], [c, ztop], [0, line(5.2)]], holes)
    K.gableCoping(trim, f, c, 5.2, line(5.2) + 0.12, ztop + 0.12, 0.28, 0.2)
    if (hi) K.moulding(trim, [[XG, AX - 4.75], [XG, AX + 4.75]], false, string(20.85, 0.2))
    for (const e of [-1, 1]) for (const [a, b, h] of [[4.7, 5.7, 18.75], [5.7, 6.75, 18.35]]) K.block(stone, 34.4, 35.16, AX + (e > 0 ? a : -b), AX + (e > 0 ? b : -a), 0, h) // the apse steps back from the towers
    for (const e of [-1, 1]) { const y = AX + e * 5.2, q: V3[] = [[XG - 0.7, y, 17], [XG, y, 17], [XG, y, line(5.2) + 0.12], [XG - 0.7, y, line(5.2) + 0.12]]; if (e < 0) K.quad(stone, q[0], q[1], q[2], q[3]); else K.quad(stone, q[3], q[2], q[1], q[0]) }
    // back of the gable over the roof
    const g = K.walls([[XG - 0.7, AX + 5.2], [XG - 0.7, AX - 5.2]])[0]; K.plate(stone, g, [[0, 17], [2 * c, 17], [2 * c, line(5.2) + 0.12], [c, ztop + 0.12], [0, line(5.2) + 0.12]])
    for (const e of [-1, 1]) { const o: V3 = [XG, AX + e * 5.2, line(5.2) + 0.12], i: V3 = [XG, AX, ztop + 0.12], b = (v: V3): V3 => [XG - 0.72, v[1], v[2]]; if (e > 0) K.quad(trim, o, b(o), b(i), i); else K.quad(trim, i, b(i), b(o), o) }
  }
  // ---- the apse: seven bays in two storeys of blind arches, slab frieze, dwarf gallery
  {
    const x = 35, r = 6.75, cuts = 2, n = 7, B = 180 / n, pts = K.arc(x, AX, r, -90, 90, n * cuts)
    for (let i = 0; i < n; i++) {
      const f = K.curve(x, AX, r, -90 + i * B, -90 + (i + 1) * B, cuts), c = f.w / 2, lit = i % 2 === 1, aw = f.w - 0.46
      if (hi) {
        K.plate(trim, f, K.whole(f, 0, 5.3), [sink(trim, f, K.friezeField(0.2, f.w - 0.2, 2.4, 4.95, 4, { seg: 3, leg: 0.18 }), 0, 0.12, lit ? [win(wd, f, -0.12, { c, w: 1.05, z0: 2.55, zs: 3.55, depth: 0.5, splay: 0.12, order: 0, seg: 6 })] : [], stone, trim)])
        K.plate(stone, f, K.whole(f, 5.3, 10.35), [sink(stone, f, K.arch(c, aw, 5.6, 9.9 - aw / 2, 9), 0, 0.28, [], stone, trim)])
        // the little arches that follow the head of each blind arch
        for (let k = 0; k < 6; k++) { const t = (15 + k * 30) * DEG, q = aw / 2 - 0.02, s = c + q * Math.cos(t), z = 9.9 - aw / 2 + q * Math.sin(t); K.bar(trim, f, [s - 0.09 * Math.sin(t) - 0.3 * Math.cos(t), z + 0.09 * Math.cos(t) - 0.3 * Math.sin(t)], [s + 0.09 * Math.sin(t) - 0.3 * Math.cos(t), z - 0.09 * Math.cos(t) - 0.3 * Math.sin(t)], 0.3, -0.28, -0.14, 't') }
        const up = lit ? [win(w, f, -0.5, { c, w: 1.4, z0: 10.95, zs: 13.05, splay: 0.1, order: 0.18, depth: 0.45, seg: 9 })] : []
        K.plate(stone, f, K.whole(f, 10.35, 14.85), [sink(stone, f, K.arch(c, aw, 10.6, 14.6 - aw / 2, 9), 0, lit ? 0.5 : 0.28, up, stone, trim)])
        for (const s of i === n - 1 ? [0, f.w] : [0]) { half(f, s, 0.06, 5.25, 8.35, 0.18); half(f, s, 0.06, 10.3, 13.05, 0.18) }
        if (lit) for (const e of [-1, 1]) half(f, c + e * (aw / 2 - 0.16), -0.2, 10.6, 13.05, 0.14)
        K.slabFrieze({ frame: trim, slab: slate }, f, 14.85, 15.85, 6, { post: 0.16, rail: 0.13 })
        K.dwarfGallery({ wall: stone, shaft: trim, glass: slate }, f, 15.85, 17.35, 3, { spring: 16.85, deep: 0.85, r: 0.095, seg: 4, leg: 0.2, sides: 4, ends: [i === 0, i === n - 1] })
      } else {
        const holes = [sink(stone, f, K.rect(0.25, f.w - 0.25, 15.75, 16.95), 0, 0.6, [], slate)]
        if (lit) holes.push(win(w, f, 0, { c, w: 1.8, z0: 10.7, zs: 13, depth: 0.45, seg: 3 }))
        K.plate(stone, f, K.whole(f, 0, 17.35), holes)
        if (!lit) continue
      }
    }
    if (hi) { K.moulding(slate, pts, false, plinth(2.05, 0.2), true); K.moulding(trim, pts, false, string(5.3, 0.2), true); K.moulding(trim, pts, false, string(10.35, 0.24), true); K.moulding(trim, pts, false, string(14.82, 0.12), true) }
    K.moulding(trim, pts, false, slim(17.3, 0.42, 0.42), true)
    K.coneRoof(slate, K.arc(x, AX, r + 0.5, -90, 90, n * cuts).map(([a, b]): V3 => [a, b, 17.7]), [x, AX, 20.6], { round: true, floor: true })
  }

  const parts = [
    { part: stone, material: { ...finish('tuff-stone', 0xcabb9c), floodlight: flood } },
    { part: trim, material: { ...finish('trachyte-trim', 0xaca393), floodlight: flood } },
    { part: lead, material: finish('lead-roof', 0xb7c1ca) },
    { part: slate, material: finish('slate-dark', 0x585b60) },
    { part: glass, material: PALETTE.window },
    { part: red, material: finish('red-painted', 0x6d4a3b) },
  ]
  return parts
}
/** Night: lamps in the street wash the porch, the apse and the feet of the towers; the decagon stays dimmer, the roofs dark. */
function flood([x, , z]: V3, n: V3) {
  const u = n[2] > 0.5 ? 0.25 : 1
  return u * (x > 26 || x < -28 ? Math.max(0.2, 0.85 - 0.022 * z) : Math.max(0.2, 0.5 - 0.008 * z))
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-gereon.glb', 5700, 243e3], [true, 'cologne-st-gereon.detail.glb', 38000, 1.515e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('St. Gereon', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
