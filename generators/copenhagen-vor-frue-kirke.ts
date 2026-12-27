// Vor Frue Kirke, Copenhagen Cathedral. CC0-1.0.
// bun generators/copenhagen-vor-frue-kirke.ts
// Writes models/copenhagen-vor-frue-kirke.glb and models/copenhagen-vor-frue-kirke.detail.glb.
//
// Map frame: x along the nave towards the choir (bearing 70.4), y to the
// Frue Plads side (north-north-west), z up, metres; the placement's bearing
// 340.4 turns it onto the map. Origin: the area centroid of OSM way/25451190.
// C. F. Hansen, 1817-29. Imports the wall helpers of
// copenhagen-grundtvigs-kirke.ts.
//
// Sources
// - OSM way/25451190 (outline) and its building:parts way/826542091 and
//   way/1011455560 to 1011455576: nave, choir ring, drum, tower (14 m square
//   below, about 12 above), the six columns and their diameters.
//   https://www.openstreetmap.org/way/25451190
// - Published: tower 60 m, 83 m long, 33 m wide (Wikipedia,
//   https://en.wikipedia.org/wiki/Church_of_Our_Lady,_Copenhagen); the Danish
//   article gives the tower 58.5 m. 60 m to the roof's point is used.
// - Terrain (Mapterhorn): falls about 1.4 m from the portico to the choir; y = 0 is
//   the low end, and the church is lifted 1.2 m on deeper walls (see `lift`).
// - Photos, Wikimedia Commons:
//   - "Vor Frue Kirke (37583)", Jonaseckerbom, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Vor_Frue_Kirke_(37583).jpg
//   - "Vor Frue Kirke Copenhagen", Ib Rasmussen, Public domain
//     https://commons.wikimedia.org/wiki/File:Vor_Frue_Kirke_Copenhagen.jpg
//   - "Vor Frue Kirke, København 2012", Tanya Dedyukhina, CC BY 3.0
//     https://commons.wikimedia.org/wiki/File:Vor_Frue_Kirke,_K%C3%B8benhavn_2012.jpg
//   - "København katedra 4", Andrzej Otrębski, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_katedra_4.jpg
//   - "København katedra 3", Andrzej Otrębski, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_katedra_3.jpg
//   - "Københavns Domkirke buildings 20180722", Suicasmo, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavns_Domkirke_buildings_20180722.jpg
//   - "Katedrala u Kopenhagenu", August Dominus, CC0
//     https://commons.wikimedia.org/wiki/File:Katedrala_u_Kopenhagenu.jpg
//   - "Vor Frue Kirke Copenhagen belfry", Ib Rasmussen, Public domain
//     https://commons.wikimedia.org/wiki/File:Vor_Frue_Kirke_Copenhagen_belfry.jpg
//   - "C.f.hansen, apse, copenhagen cathedral, 1811-1829 (2385686241)", seier+seier, CC BY 2.0
//     https://commons.wikimedia.org/wiki/File:C.f.hansen,_apse,_copenhagen_cathedral,_1811-1829_(2385686241).jpg
//   - "Copenhagen Cathedral, apse", seier+seier, CC BY 2.0
//     https://commons.wikimedia.org/wiki/File:Copenhagen_Cathedral,_apse.jpg
//   - "Danemark, Copenhague, Vor Frue Plads, le côté nord de la cathédrale et des terrasses devant l'Université (33120480615)", Marie Thérèse Hébert & Jean Robert Thibault fr, CC BY-SA 2.0
//     https://commons.wikimedia.org/wiki/File:Danemark,_Copenhague,_Vor_Frue_Plads,_le_c%C3%B4t%C3%A9_nord_de_la_cath%C3%A9drale_et_des_terrasses_devant_l%27Universit%C3%A9_(33120480615).jpg
//   - "Frue Plads og Københavns Domkirke set fra Store Kannikestræde - IMG 2062", Ole Ryhl Olsson, CC BY 4.0
//     https://commons.wikimedia.org/wiki/File:Frue_Plads_og_K%C3%B8benhavns_Domkirke_set_fra_Store_Kannikestr%C3%A6de_-_IMG_2062.jpg
//   - "Vor Frue Kirke 08", Christian Bickel, CC BY-SA 2.0 de
//     https://commons.wikimedia.org/wiki/File:Vor_Frue_Kirke_08.jpg
//   - "Københavns Domkirke", Yair Haklai, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavns_Domkirke.jpg
//   - "Dyrkøb 2", Leif Jørgensen, CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:Dyrk%C3%B8b_2.jpg
//   - "Copenhagen, view from Rundetårn, 20220617 1006 6721", Jakub Hałun, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Copenhagen,_view_from_Rundet%C3%A5rn,_20220617_1006_6721.jpg
//   - "Views from Christiansborg Palace 20", Leif Jørgensen, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Views_from_Christiansborg_Palace_20.JPG
//
// Measured: the plan from OSM. Counts from photos: six columns, eleven
// triglyphs, nine round-headed windows a side and one framed one, seven round
// windows and 42 brackets round the choir, three openings high on the tower's
// west and east faces and none on the other two, three ridge skylights.
// Heights are fitted: cameras solved against the OSM plan for six photos, then
// scaled to the 60 m tower (above the portico's street: gallery 40.7, belfry ledge 28.5, cornice 17.8,
// ridge 27.2, choir eaves 13, columns 9, pediment 14.75), good to about 0.5 m.
// These overrule OSM's part heights (46, 58, 31, 29 and 16 m), which disagree
// with the photos.
// Estimated: door sizes, depth of recesses, bracket counts on the nave.
// The low storey and the choir's south side follow the north side; the one
// street photo of the south shows the same windows and the same door.
// Colours: the plaster from sunlit photos, pulled light. The copper is a fresh
// mint patina, lighter than the palette's, after the 2006 and 2022 photos. The bronzes of the
// pediment, the openings, clock rings and weathered edges share the slate.
// No licensed night photo was found, so nothing is floodlit.
// Left out: the drawn joints of the lower storey and of the portico's wall, the
// coffers, the folds of the reliefs (blocks stand for the figures), the choir's
// downpipes, roof hatches, lamps and the plaque on the west front.
import { Part, type MaterialSpec, type V3 } from './mesh'
import { writeClosed } from './copenhagen-backs'
import { finish, PALETTE } from './palette'
import { bandTris, box, lathe, offset, prism, report, splitX, type XY } from './sf-de-young'
import { at, cut, face, poly, rect, rim, round, type Face } from './copenhagen-grundtvigs-kirke'

const ID = 'copenhagen-vor-frue-kirke'

/** A square bar from a to b, w across and h the other way, capped; its faces look outwards (sf-de-young's `beam` is wound inside out). */
function beam(p: Part, a: V3, b: V3, w: number, h = w) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), u = [0, 1, 2].map((k) => (b[k] - a[k]) / l), e = Math.abs(u[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1]
  const x = (m: number[], n: number[]) => { const c = [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]], q = Math.hypot(...c); return c.map((v) => v / q) }
  const s = x(u, e), t = x(s, u)
  const ring = (o: V3) => [[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([i, j]) => [0, 1, 2].map((k) => o[k] + (s[k] * i * w + t[k] * j * h) / 2) as V3)
  const A = ring(a), B = ring(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(A[i], A[j], B[j], B[i]) }
  p.quad(A[3], A[2], A[1], A[0]); p.quad(B[0], B[1], B[2], B[3])
}

export function build(detail: boolean) {
  const wall = new Part(), pale = new Part(), slate = new Part(), copper = new Part(), win = new Part(), gold = new Part()
  const D = <T,>(a: T, b: T) => (detail ? a : b)

  const block = (p: Part, f: Face, s: number, w: number, z0: number, z1: number, d0: number, d1: number, top: Part = p, bottom = true) => {
    const q = rect(s, w, z0, z1)
    poly(p, f, d1, q)
    for (let i = z0 < 0.01 || !bottom ? 1 : 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; (i === 2 ? top : p).quad(at(f, a[0], d0, a[1]), at(f, b[0], d0, b[1]), at(f, b[0], d1, b[1]), at(f, a[0], d1, a[1])) }
  }
  const disc = (s: number, z: number, r: number, n: number): XY[] => Array.from({ length: n }, (_, k) => [s + r * Math.cos((2 * Math.PI * k) / n), z + r * Math.sin((2 * Math.PI * k) / n)] as XY)
  /** A recess: rim and back. Returns the ring, for the wall to leave out. */
  const recess = (f: Face, d: number, ring: XY[], deep: number, back: Part, side: Part = wall, foot = -1): XY[] => { rim(side, f, ring, d, d - deep, (a, b) => a[1] === foot && b[1] === foot); poly(back, f, d - deep, ring); return ring }

  // --- round things about the choir's centre --------------------------------
  const CX = 31.4
  /** A profile [r, z] swept round the choir's half circle. */
  const sweep = (p: Part, prof: XY[], n: number, ball = 0) => {
    const N = (v: V3): V3 => { const d: V3 = [v[0] - CX, v[1], v[2] - ball], l = Math.hypot(...d); return [d[0] / l, d[1] / l, d[2] / l] }
    const V = (r: number, z: number, i: number): V3 => { const t = -Math.PI / 2 + (Math.PI * i) / n; return [CX + r * Math.cos(t), r * Math.sin(t), z] }
    for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i < n; i++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
      if (ball && r1 > 1e-6) { const [a, b, c, d] = [V(r0, z0, i), V(r0, z0, i + 1), V(r1, z1, i + 1), V(r1, z1, i)]; p.tri(a, b, c, undefined, undefined, undefined, [N(a), N(b), N(c)]); p.tri(a, c, d, undefined, undefined, undefined, [N(a), N(c), N(d)]) } else if (r1 < 1e-6) p.tri(V(r0, z0, i), V(r0, z0, i + 1), V(0, z1, 0)); else p.quad(V(r0, z0, i), V(r0, z0, i + 1), V(r1, z1, i + 1), V(r1, z1, i))
    }
  }
  /** A drawing in [arc length, z] with holes, wrapped round the half circle of radius R. */
  const wrap = (p: Part, R: number, rings: XY[][], n: number) => {
    const L = Math.PI * R, k = R / RA
    const V = ([s, z]: XY): V3 => {
      // points between two facet edges lie on the facet's chord
      const i = Math.min(n - 1, Math.max(0, Math.floor((s * k + L / 2) / (L / n) + 1e-7))), u = (s * k + L / 2) / (L / n) - i
      const e = [i, i + 1].map((j) => -Math.PI / 2 + (Math.PI * j) / n)
      return [CX + R * (Math.cos(e[0]) * (1 - u) + Math.cos(e[1]) * u), R * (Math.sin(e[0]) * (1 - u) + Math.sin(e[1]) * u), z]
    }
    const cuts = Array.from({ length: n - 1 }, (_, i) => (-L / 2 + ((i + 1) * L) / n) / k)
    for (const t of splitX(bandTris(rings), cuts)) {
      // a triangle ending on a facet edge must use its own facet
      const m = (t[0][0] + t[1][0] + t[2][0]) / 3
      const q = t.map(([s, z]) => [s + (m - s) * 1e-5, z] as XY).map(V)
      const [a, b, c] = q, nz = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
      const o = nz * ((a[0] + b[0] + c[0]) / 3 - CX) + ny * ((a[1] + b[1] + c[1]) / 3)
      if (Math.abs(nz) + Math.abs(ny) > 1e-9) o > 0 ? p.tri(a, b, c) : p.tri(a, c, b)
    }
  }
  const RA = 15.1

  // --- figures ---------------------------------------------------------------
  /** A robed figure h tall facing `deg`: standing, or seated low and broad. */
  const figure = (p: Part, x: number, y: number, z: number, deg: number, h: number, kind: 'stand' | 'raise' | 'tablet' | 'cloak' | 'low') => {
    const n = D(8, 4), c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180), m = kind === 'low' ? h * 1.45 : h
    const P = (l: number, f: number, q: number): V3 => [x - s * l * m + c * f * m, y + c * l * m + s * f * m, z + q * h]
    lathe(p, detail ? [[0.17 * m, z], [0.15 * m, z + 0.3 * h], [0.135 * m, z + 0.55 * h], [0.15 * m, z + 0.74 * h], [0.05 * m, z + 0.84 * h]] : [[0.18 * m, z], [0.15 * m, z + 0.72 * h], [0.05 * m, z + 0.84 * h]], n, [x, y])
    lathe(p, D<XY[]>([[0, z + 0.8 * h], [0.055 * m, z + 0.84 * h], [0.068 * m, z + 0.91 * h], [0.045 * m, z + 0.98 * h], [0, z + h]], [[0, z + 0.81 * h], [0.07 * m, z + 0.9 * h], [0, z + h]]), D(7, 4), [x, y])
    if (!detail) return
    if (kind === 'low') { beam(p, P(0, 0.05, 0.3), P(0, 0.3, 0.32), 0.2 * m); beam(p, P(0.12, 0, 0.7), P(0.1, 0.24, 0.42), 0.08 * m); beam(p, P(-0.12, 0, 0.7), P(-0.1, 0.24, 0.42), 0.08 * m); return }
    const arm = (q: number, up: boolean) => {
      beam(p, P(0.13 * q, 0, 0.74), P(0.21 * q, 0.08, up ? 0.8 : 0.55), 0.085 * h)
      beam(p, P(0.21 * q, 0.08, up ? 0.8 : 0.55), P(up ? 0.26 * q : 0.05 * q, 0.17, up ? 1.02 : 0.6), 0.07 * h)
    }
    arm(1, false); arm(-1, kind === 'raise')
    if (kind === 'raise') beam(p, P(0.24, 0.12, 0), P(0.24, 0.12, 1.08), 0.03 * h)
    if (kind === 'tablet') beam(p, P(0.1, 0.24, 0.5), P(0.1, 0.24, 0.72), 0.2 * h, 0.06 * h)
    if (kind === 'cloak') beam(p, P(-0.02, -0.12, 0.05), P(-0.02, -0.07, 0.78), 0.3 * h, 0.08 * h)
  }

  // --- a doorway block with a low pediment, leaning in as it rises ------------
  const portal = (f: Face, s: number, w0: number, w1: number, zp: number, dw: number, dz0: number, dz1: number, back: number, d: number, steps: number, frame: Part) => {
    const front: XY[] = [[s - w0 / 2, 0], [s + w0 / 2, 0], [s + w1 / 2, zp], [s - w1 / 2, zp]], door = rect(s, dw, dz0, dz1)
    if (detail) { cut(wall, f, d, [front, door]); recess(f, d, door, 0.6, slate) } else { poly(wall, f, d, front); poly(slate, f, d + 0.05, door) }
    for (const [a, b] of [[front[1], front[2]], [front[3], front[0]]]) wall.quad(at(f, a[0], back, a[1]), at(f, b[0], back, b[1]), at(f, b[0], d, b[1]), at(f, a[0], d, a[1]))
    if (detail) {
      for (const q of [-1, 1]) block(frame, f, s + q * (dw / 2 + 0.14), 0.24, dz0, dz1 + 0.24, d, d + 0.08)
      block(frame, f, s, dw + 0.04, dz1, dz1 + 0.24, d, d + 0.08)
      for (let k = -2; k <= 2; k++) block(wall, f, s + (k * w1) / 5, 0.5, zp - 0.12, zp, d, d + 0.3)
      block(slate, f, s, 0.07, dz0, dz1 - 0.9, d - 0.6, d - 0.55); block(slate, f, s, dw, dz1 - 0.95, dz1 - 0.8, d - 0.6, d - 0.5)
    }
    const wp = w1 + 1.1, rise = wp * 0.17, tri: XY[] = [[s - wp / 2, zp], [s + wp / 2, zp], [s + wp / 2, zp + 0.22], [s, zp + 0.22 + rise], [s - wp / 2, zp + 0.22]]
    const F = d + 0.45
    poly(wall, f, F - D(0.15, 0), tri)
    tri.forEach((a, i) => { const b = tri[(i + 1) % 5]; (i === 2 || i === 3 ? copper : wall).quad(at(f, a[0], back, a[1]), at(f, b[0], back, b[1]), at(f, b[0], F, b[1]), at(f, a[0], F, a[1])) })
    if (detail) {
      block(wall, f, s, wp, zp, zp + 0.2, F - 0.15, F)
    }
    for (const q of [-1, 1]) {
      const e: XY[] = [[s + (q * wp) / 2, zp + 0.08], [s + (q * wp) / 2, zp + 0.26], [s, zp + 0.26 + rise], [s, zp + 0.08 + rise]]
      poly(copper, f, F + 0.04, e)
    }
    for (let k = 0; k < steps; k++) block(frame, f, s, dw + 0.5 + 0.55 * k * D(1, 1), 0, dz0 - (k * dz0) / steps, d, d + 0.35 * (k + 1))
  }

  // --- nave -------------------------------------------------------------------
  const X0 = -38.2, Y = 16.9, EAVE = 18.4
  const plan: XY[] = [[X0, -Y], [CX, -Y], [CX, Y], [X0, Y]]
  const MX = (X0 + CX) / 2, LN = CX - X0
  const WX = Array.from({ length: 9 }, (_, k) => 28.4 - 5.97 * k), BX = -23.2, EX = -30.8
  for (const q of [-1, 1]) {
    const f = face(MX, q * Y, 0, q), S = (x: number) => (x - MX) * f.u[0], holes: XY[][] = []
    for (const [k, x] of WX.entries()) {
      const s = S(x), up = round(s, 1.95, 8.6, 14.4, D(10, 4)), lo = rect(s, 1.9, 2.9, 5.0)
      if (detail) {
        holes.push(recess(f, 0, up, 0.55, win)); block(slate, f, s, 0.1, 8.6, 14.3, -0.55, -0.47)
        for (const z of [9.7, 10.8, 11.9, 13.0]) block(slate, f, s, 1.95, z, z + 0.09, -0.55, -0.48)
        block(wall, f, s, 2.4, 8.35, 8.6, 0, 0.22)
        if (k !== 4) { holes.push(recess(f, 0, lo, 0.35, win)); block(slate, f, s, 0.1, 2.9, 5.0, -0.35, -0.28); for (const z of [3.55, 4.25]) block(slate, f, s, 1.9, z, z + 0.08, -0.35, -0.29); block(wall, f, s, 2.2, 2.7, 2.9, 0, 0.12) }
      } else { poly(win, f, 0.05, up); if (k !== 4) poly(win, f, 0.05, lo) }
    }
    // the framed windows of the west block
    for (const [z0, z1] of [[8.7, 13.6], [2.6, 4.8]]) {
      const s = S(EX), r = rect(s, 1.7, z0, z1 - D(0, 0))
      if (detail) {
        holes.push(recess(f, 0, r, 0.4, win)); block(slate, f, s, 0.1, z0, z1, -0.4, -0.32)
        for (const e of [-1, 1]) block(pale, f, s + e * 1.05, 0.4, z0, z1 + 0.5, 0, 0.12)
        block(pale, f, s, 1.7, z1, z1 + 0.5, 0, 0.12); block(pale, f, s, 3.0, z1 + 0.5, z1 + 0.75, 0, 0.35); block(pale, f, s, 2.8, z0 - 0.28, z0, 0, 0.28)
      } else { poly(pale, f, 0.05, rect(s, 2.5, z0 - 0.2, z1 + 0.6)); poly(win, f, 0.1, r) }
    }
    if (detail) cut(wall, f, 0, [rect(0, LN, 0, 17), ...holes]); else poly(wall, f, 0, rect(0, LN, 0, 17))
    // the pale course over the lower storey stops at the west block
    block(pale, f, S((BX + CX) / 2), CX - BX, 5.85, 6.4, 0, 0.14)
    if (detail) { block(slate, f, S(BX), 0.12, 0, 16.7, 0, 0.12); block(wall, f, S((BX + CX) / 2), CX - BX, 0, 0.7, 0, 0.08) }
    portal(f, S(WX[4]), 4.9, 4.4, 6.3, 1.9, 0.3, 4.7, 0, 0.75, 1, wall)
    if (detail && q > 0) for (const x of [14.4, -3.5, -9.5]) {
      const c = at(f, S(x), 1.1, 0); box(slate, [c[0], c[1], 1.3], 0.5, 0.45, 1.3)
      lathe(copper, [[0.2, 2.6], [0.42, 3.1], [0.36, 3.45], [0.14, 3.6], [0.24, 3.85], [0.2, 4.1], [0, 4.25]], 8, [c[0], c[1]])
    }
  }
  const west = face(X0, 0, -1, 0)
  cut(wall, west, 0, [rect(0, 2 * Y, 0, 17), ...D([rect(-0.35, 2.3, 0.55, 5.5)], [])])
  // east wall beside the choir
  const east = face(CX, 0, 1, 0)
  for (const q of [-1, 1]) poly(wall, east, 0, rect(q * 13.1, 7.6, 0, 17))
  // main cornice and the blocking course over it
  prism(wall, offset(plan, 0.3), 16.85, 17.25, null, 0, true)
  prism(wall, offset(plan, 0.85), 17.25, 17.75, wall, 0, true)
  prism(slate, offset(plan, 0.9), 17.66, 17.8, slate, 0, true) // its weathered black edge
  prism(wall, offset(plan, 0.12), 17.75, EAVE, wall)
  if (detail) for (const [f, L, c] of [[face(MX, Y, 0, 1), LN, 0], [face(MX, -Y, 0, -1), LN, 0], [west, 2 * Y, 0], [east, 7.4, 13.2], [east, 7.4, -13.2]] as [Face, number, number][]) {
    const n = Math.round(L / 0.95)
    for (let i = 0; i <= n; i++) block(wall, f, c - L / 2 + (i * L) / n, 0.38, 16.98, 17.25, 0.3, 0.68)
  }
  // roof: slate slopes hipped to the west, a low copper ridge, the east gable
  {
    const e = 16.75, r = 5.4, xw = X0 + 0.15, xr = -22.8, xe = CX - 0.7, ZR = 26.4, ZT = 27.2
    slate.quad([xw, -e, EAVE], [xe, -e, EAVE], [xe, -r, ZR], [xr, -r, ZR])
    slate.quad([xe, e, EAVE], [xw, e, EAVE], [xr, r, ZR], [xe, r, ZR])
    slate.quad([xw, e, EAVE], [xw, -e, EAVE], [xr, -r, ZR], [xr, r, ZR])
    copper.quad([xr, -r - 0.15, ZR + 0.06], [xe, -r - 0.15, ZR + 0.06], [xe, 0, ZT], [xr, 0, ZT])
    copper.quad([xe, r + 0.15, ZR + 0.06], [xr, r + 0.15, ZR + 0.06], [xr, 0, ZT], [xe, 0, ZT])
    // the copper's turned-down edge, onto the slates
    const lo = ZR - 0.06 - (0.15 * (ZR - EAVE)) / (e - r), yr = r + 0.15
    copper.quad([xr, -yr, lo], [xe, -yr, lo], [xe, -yr, ZR + 0.06], [xr, -yr, ZR + 0.06]); copper.quad([xe, yr, lo], [xr, yr, lo], [xr, yr, ZR + 0.06], [xe, yr, ZR + 0.06])
    const g: XY[] = [[-Y, EAVE], [Y, EAVE], [Y, EAVE + 0.35], [5.5, 27.35], [-5.5, 27.35], [-Y, EAVE + 0.35]]
    poly(wall, east, 0, g)
    const wb: Face = { o: [CX - 0.8, 0], u: [0, -1], n: [-1, 0] }
    poly(wall, wb, 0, g)
    for (let i = 1; i < 6; i++) { const a = g[i], b = g[(i + 1) % 6]; copper.quad(at(east, a[0], -0.85, a[1] + 0.05), at(east, b[0], -0.85, b[1] + 0.05), at(east, b[0], 0.12, b[1] + 0.05), at(east, a[0], 0.12, a[1] + 0.05)); if (i > 1 && i < 5) for (const [d, q, w] of [[0.12, a, b], [-0.85, b, a]] as [number, XY, XY][]) copper.quad(at(east, q[0], d, q[1] + 0.05), at(east, w[0], d, w[1] + 0.05), at(east, w[0], d, w[1] - 0.2), at(east, q[0], d, q[1] - 0.2)) }
    if (detail) for (const x of [14.1, 0.8, -12.3]) {
      // ridge skylights: a glazed slope to the south-west, copper round it
      const a = 1.9, y = 2.6, z0 = ZR + 0.3, z1 = 28.15
      for (const q of [-1, 1]) {
        const A: V3 = [x - a, q * y, z0], B: V3 = [x + a, q * y, z0], C: V3 = [x + a * 0.8, 0, z1], E: V3 = [x - a * 0.8, 0, z1]
        if (q < 0) { slate.quad(A, B, C, E) } else slate.quad(B, A, E, C)
      }
      copper.tri([x + a, -y, z0], [x + a, y, z0], [x + a * 0.8, 0, z1]); copper.tri([x - a, y, z0], [x - a, -y, z0], [x - a * 0.8, 0, z1])
      beam(copper, [x - a * 0.8, 0, z1], [x + a * 0.8, 0, z1], 0.25, 0.12)
      for (const q of [-1, 1]) for (const t of [-1, -0.33, 0.33, 1]) beam(copper, [x + a * t, q * y, z0 + 0.05], [x + a * 0.8 * t, 0, z1 + 0.05], 0.14, 0.1)
    }
  }

  // --- choir: ambulatory, drum, dome -------------------------------------------
  {
    const n = D(42, 18), A = Math.PI * RA, OZ = 9.85, step = (180 / 7) * (Math.PI / 180) * RA
    const O = Array.from({ length: 7 }, (_, k) => (k - 3) * step), ring = (s: number, r: number) => disc(s, OZ, r, D(20, 10))
    wrap(wall, RA, [rect(0, A - 1e-6, 0, 12.7), ...D(O.map((s) => ring(s, 1.05)), [])], n)
    for (const s of O) {
      if (!detail) { wrap(win, RA + 0.06, [ring(s, 1.05)], n); continue }
      wrap(win, RA - 0.6, [ring(s, 1.08)], n)
      const r = ring(s, 1.05), V = (p: XY, R: number): V3 => { const t = p[0] / RA; return [CX + R * Math.cos(t), R * Math.sin(t), p[1]] }
      r.forEach((a, i) => { const b = r[(i + 1) % r.length]; wall.quad(V(a, RA), V(b, RA), V(b, RA - 0.62), V(a, RA - 0.62)) })
      const f = face(CX + (RA - 0.6) * Math.cos(s / RA), (RA - 0.6) * Math.sin(s / RA), Math.cos(s / RA), Math.sin(s / RA))
      block(slate, f, 0, 0.16, OZ - 1.05, OZ + 1.05, -0.1, 0.1); block(slate, f, 0, 2.1, OZ - 0.08, OZ + 0.08, -0.1, 0.09)
      for (const e of [-0.52, 0.52]) { block(slate, f, e, 0.05, OZ - 0.9, OZ + 0.9, -0.1, 0.06); block(slate, f, 0, 1.8, OZ + e - 0.025, OZ + e + 0.025, -0.1, 0.06) }
    }
    sweep(pale, [[RA, 5.85], [RA + 0.14, 5.85], [RA + 0.14, 6.4], [RA, 6.4]], n)
    sweep(pale, [[RA, 12.15], [RA + 0.12, 12.15], [RA + 0.12, 12.65], [RA + 0.9, 12.65], [RA + 0.9, 13.05]], n)
    if (detail) for (let i = 0; i < 42; i++) { const t = (((i + 0.5) / 42) - 0.5) * Math.PI; block(pale, face(CX + RA * Math.cos(t), RA * Math.sin(t), Math.cos(t), Math.sin(t)), 0, 0.42, 12.27, 12.65, 0.1, 0.72) }
    sweep(copper, [[RA + 0.95, 13.05], [RA + 0.95, 13.13], [9.3, 15.2]], n)
    sweep(wall, [[9.35, 15.0], [9.35, 17.4]], n)
    sweep(wall, [[9.35, 17.2], [9.6, 17.2], [9.6, 17.85], [10.15, 17.85], [10.15, 18.3], [9.5, 18.4]], n)
    sweep(slate, [[10.1, 18.2], [10.2, 18.2], [10.2, 18.36], [9.5, 18.46]], n)
    sweep(wall, [[9.5, 18.35], [9.5, 19.1], [9.1, 19.1]], n)
    const m = D(12, 6), HZ = 8.15, dome: XY[] = Array.from({ length: m }, (_, k) => { const t = (k / m) * 1.42; return [9.2 * Math.cos(t), 19.1 + HZ * Math.sin(t)] as XY })
    dome.push([1.35, 19.1 + HZ * 0.989])
    sweep(copper, [...dome, [0, 19.1 + HZ]], D(36, 18), 18.6)
    sweep(slate, [[1.35, 27.1], [1.35, 27.32], [0, 27.4]], D(12, 6))
    if (detail) for (let i = 1; i < 36; i++) {
      const t = -Math.PI / 2 + (Math.PI * i) / 36, V = (r: number, z: number, o: number, l: number): V3 => [CX + (r + l) * Math.cos(t) - o * Math.sin(t), (r + l) * Math.sin(t) + o * Math.cos(t), z + l * 0.8]
      for (let k = 0; k < m; k++) { const [a, b] = [dome[k], dome[k + 1]]; copper.quad(V(...a, -0.06, 0), V(...a, 0, 0.09), V(...b, 0, 0.09), V(...b, -0.06, 0)); copper.quad(V(...a, 0, 0.09), V(...a, 0.06, 0), V(...b, 0.06, 0), V(...b, 0, 0.09)) }
      const R = (r: number, z: number, o: number): V3 => [CX + r * Math.cos(t) - o * Math.sin(t), r * Math.sin(t) + o * Math.cos(t), z]
      copper.quad(R(16.0, 13.14, -0.05), R(16.0, 13.24, 0), R(9.3, 15.32, 0), R(9.3, 15.22, -0.05)); copper.quad(R(16.0, 13.24, 0), R(16.0, 13.14, 0.05), R(9.3, 15.22, 0.05), R(9.3, 15.32, 0))
    }
    portal(face(CX + RA, 0, 1, 0), 0, 5.2, 4.6, 6.3, 2.1, 1.15, 4.85, -0.7, 0.9, D(6, 3), pale)
  }

  // --- tower ----------------------------------------------------------------------
  const TX = -29.8, TY = 0.55
  {
    // the low plinth behind the west cornice
    const f = face(X0 + 0.7, TY, -1, 0)
    block(wall, f, 0, 18.6, EAVE - 0.8, 19.7, -5, 0); block(slate, f, 0, 19.0, 19.7, 19.9, -5.2, 0.2)
    const sq = (h: number): XY[] => [[TX - h, TY - h], [TX + h, TY - h], [TX + h, TY + h], [TX - h, TY + h]]
    const HB = 6.95, H1 = 6.8, H2 = 5.98, LED = 28.5, GAL = 40.7, TOP = 56.3
    for (const [k, [nx, ny]] of ([[-1, 0], [1, 0], [0, 1], [0, -1]] as XY[]).entries()) {
      const g = (h: number) => face(TX + nx * h, TY + ny * h, nx, ny)
      const b = g(HB), lower: XY[][] = [], s1: XY[][] = [], s2: XY[][] = []
      if (k === 0) {
        // half-round window over a balcony, west only
        const r = round(0, 2.6, 25.2, 26.95, D(10, 6))
        if (detail) {
          lower.push(recess(b, 0, r, 0.6, slate))
          for (let i = -4; i <= 4; i++) lathe(pale, [[0.09, 24.5], [0.14, 24.75], [0.08, 25.15]], 5, at(b, i * 0.36, 0.75, 0).slice(0, 2) as XY)
          block(pale, b, 0, 4.5, 25.15, 25.35, 0.5, 1.0)
          for (const e of [-1, 1]) { block(pale, b, e * 1.95, 0.6, 24.5, 25.15, 0, 1.0); block(pale, b, e * 1.75, 0.6, 23.5, 24.1, 0, 0.8) }
        } else { poly(slate, b, 0.05, r); block(pale, b, 0, 4.4, 24.4, 25.3, 0, 0.9) }
        block(pale, b, 0, 4.7, 24.1, 24.5, 0, 1.05)
      }
      cut(wall, b, 0, [rect(0, 2 * HB, k ? 17 : 19, LED), ...lower])
      // belfry stage: an arch between two columns set in the wall
      const f1 = g(H1), arch = round(0, 2.4, LED, 34.0, D(10, 5)), key: XY[] = [[-2.2, LED], [2.2, LED], [2.2, 32.5], [1.2, 32.5], ...arch.slice(2), [-1.2, 32.5], [-2.2, 32.5]]
      const ring = key.filter((p, i) => { const q = key[(i + 1) % key.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.05 })
      s1.push(ring); rim(wall, f1, ring, 0, -0.95, (a, b) => a[1] === LED && b[1] === LED)
      poly(slate, f1, -0.95, arch)
      for (const e of [-1, 1]) {
        poly(wall, f1, -0.95, rect(e * 1.7, 1.0, LED, 32.5))
        lathe(wall, [[0.5, LED], [0.4, 32.1]], D(12, 6), at(f1, e * 1.62, -0.42, 0).slice(0, 2) as XY)
        block(pale, f1, e * 1.7, 1.05, 32.1, 32.55, -0.9, 0.16)
      }
      if (detail) { block(slate, f1, 0, 2.4, 29.6, 29.68, -0.9, -0.8); for (let i = -4; i <= 4; i++) block(slate, f1, i * 0.27, 0.05, LED, 29.6, -0.9, -0.83) }
      // clock and the two small round holes beside it
      poly(slate, f1, D(0.06, 0.05), disc(0, 36.9, 1.48, D(24, 14)))
      if (detail) {
        for (let i = 0; i < 12; i++) { const t = (i * Math.PI) / 6, c = Math.cos(t), s = Math.sin(t), w = i % 3 ? 0.14 : 0.2; poly(gold, f1, 0.09, [[0.92, -w], [1.4, -w], [1.4, w], [0.92, w]].map(([r, o]) => [r * c - o * s, 36.9 + r * s + o * c] as XY)) }
        poly(pale, f1, 0.09, disc(0, 36.9, 0.85, 20))
        for (const [t, l] of [[0.9, 1.2], [2.5, 0.8]]) { const c = Math.cos(t), s = Math.sin(t); poly(gold, f1, 0.13, [[-0.25, -0.07], [l, -0.07], [l, 0.07], [-0.25, 0.07]].map(([r, o]) => [r * c - o * s, 36.9 + r * s + o * c] as XY)) }
        for (const e of [-1, 1]) s1.push(recess(f1, 0, disc(e * 4.0, 36.9, 0.32, 10), 0.4, slate))
      } else { poly(gold, f1, 0.1, disc(0, 36.9, 1.28, 12)); poly(pale, f1, 0.15, disc(0, 36.9, 0.7, 8)); for (const e of [-1, 1]) poly(slate, f1, 0.05, disc(e * 4.0, 36.9, 0.34, 6)) }
      cut(wall, f1, 0, [rect(0, 2 * H1, LED, 40.2), ...s1])
      // gallery brackets
      for (let i = 0; i < D(9, 7); i++) block(pale, f1, -6.45 + (i * 12.9) / D(8, 6), D(0.55, 0.7), 39.45, 40.15, 0, 0.95)
      // upper stage: pedimented doorway onto the gallery
      const f2 = g(H2), dr = rect(0, 1.7, GAL, 45.4)
      if (detail) s2.push(recess(f2, 0, dr, 0.7, slate, wall, GAL)); else poly(slate, f2, 0.05, dr)
      for (const e of [-1, 1]) { block(pale, f2, e * 1.15, 0.6, GAL, 45.9, 0, 0.25, pale, false); if (detail) block(pale, f2, e * 1.5, 0.28, 44.4, 46.0, 0, 0.45) }
      block(pale, f2, 0, 1.7, 45.4, 45.9, 0, 0.25)
      const ped: XY[] = [[-2.2, 45.95], [2.2, 45.95], [2.2, 46.25], [0, 47.15], [-2.2, 46.25]]
      poly(pale, f2, 0.65, ped); ped.forEach((a, i) => { const c = ped[(i + 1) % 5]; (i === 2 || i === 3 ? copper : pale).quad(at(f2, a[0], 0, a[1]), at(f2, c[0], 0, c[1]), at(f2, c[0], 0.65, c[1]), at(f2, a[0], 0.65, a[1])) })
      // three square openings with balustrades, west and east only
      if (k < 2) for (const s of [-3.55, 0, 3.55]) {
        const o = rect(s, 2.0, 50.4, 54.3)
        if (detail) {
          s2.push(recess(f2, 0, o, 1.2, slate)); block(pale, f2, s, 2.0, 51.05, 51.25, -0.5, -0.05); block(pale, f2, s, 2.0, 50.4, 50.52, -0.5, -0.05)
          for (let i = 0; i < 6; i++) lathe(pale, [[0.08, 50.5], [0.12, 50.72], [0.07, 51.05]], 5, at(f2, s - 0.83 + i * 0.332, -0.27, 0).slice(0, 2) as XY)
        } else { poly(slate, f2, 0.05, o); poly(pale, f2, 0.1, rect(s, 2.0, 50.4, 51.2)) }
      }
      cut(wall, f2, 0, [rect(0, 2 * H2, GAL, 55.8), ...s2])
      for (let i = 0; i < D(12, 0); i++) block(pale, f2, -5.75 + (i * 11.5) / 11, 0.42, 55.15, 55.7, 0.12, 0.8)
      if (detail) {
        const r = g(7.55)
        for (const z of [41.0, 41.75]) beam(slate, at(r, -7.55, 0, z), at(r, 7.55, 0, z), 0.06)
        for (let i = 0; i < 30; i++) beam(slate, at(r, -7.55 + (i * 15.1) / 30, 0, GAL), at(r, -7.55 + (i * 15.1) / 30, 0, 41.75), 0.05)
      }
    }
    prism(pale, sq(HB + 0.12), LED - 0.4, LED + 0.05, pale, 0, true)
    prism(wall, sq(H1 + 0.12), 39.1, 39.45, wall, 0, true)
    prism(wall, sq(H1 + 1.15), 40.15, GAL - 0.12, null, 0, true); prism(slate, sq(H1 + 1.2), GAL - 0.12, GAL, slate, 0, true)
    for (const [h, a, b] of [[H2 + 0.3, 54.3, 54.6], [H2 + 0.12, 54.6, 55.7], [H2 + 1.0, 55.7, TOP]]) prism(wall, sq(h), a, b, wall, 0, true)
    // pyramid roof and the gilded cross, arms north and south
    const E = sq(7.08), ap: V3 = [TX, TY, 60]
    prism(copper, E, TOP, TOP + 0.12, null)
    for (let i = 0; i < 4; i++) {
      const a = E[i], c = E[(i + 1) % 4]; copper.tri([...a, TOP + 0.12], [...c, TOP + 0.12], ap)
      if (detail) for (let j = 1; j < 16; j++) { const t = j / 16, u = 1 - 2 * Math.abs(t - 0.5), x = a[0] + (c[0] - a[0]) * t, y = a[1] + (c[1] - a[1]) * t, z = TOP + 0.15, mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2; beam(copper, [x, y, z], [x + (TX - mx) * u, y + (TY - my) * u, z + 3.56 * u], 0.08, 0.1) }
    }
    box(slate, [TX, TY, 60.05], 0.85, 0.85, 0.45); box(slate, [TX, TY, 60.8], 0.45, 0.45, 0.35)
    const V = (y: number, z: number): V3 => [TX, TY + y, z]
    beam(gold, V(0, 61.1), V(0, 64.9), 0.42, 0.42); beam(gold, V(-1.4, 63.4), V(1.4, 63.4), 0.42, 0.42)
    if (detail) for (const [y, z] of [[0, 64.8], [-1.35, 63.4], [1.35, 63.4]]) box(gold, V(y, z), 0.24, y ? 0.2 : 0.42, y ? 0.42 : 0.2)
  }

  // --- portico -------------------------------------------------------------------
  {
    const PY = 0.35, f = face(X0, PY, -1, 0), SX = [-8.6, -5.2, -1.72, 1.72, 5.2, 8.6], CD = 3.5
    ;[[10.95, 5.6, 0.18], [10.5, 5.2, 0.36], [10.1, 4.8, 0.55]].forEach(([w, d, z]) => block(pale, f, 0, 2 * w, 0, z, 0, d))
    // ashlar back wall, relief band, doorway
    const door = rect(0, 2.3, 0.55, 5.5)
    if (detail) { cut(pale, f, 0.2, [rect(0, 19.4, 0.55, 9.6), door]); rim(pale, f, rect(0, 19.4, 0.55, 9.6), 0, 0.2); recess(f, 0.2, door, 0.7, slate, pale) } else { block(pale, f, 0, 19.4, 0.5, 9.6, 0, 0.2); poly(slate, f, 0.25, door) }
    if (detail) { poly(wall, f, 0.24, rect(0, 13.8, 7.3, 8.5)); for (const e of [-1, 1]) block(pale, f, e * 1.35, 0.4, 0.55, 5.7, 0.2, 0.34); block(pale, f, 0, 3.1, 5.55, 6.3, 0.2, 0.36); block(pale, f, 0, 3.6, 6.3, 6.5, 0.2, 0.6); block(slate, f, 0, 2.3, 4.2, 4.35, -0.5, -0.38); block(slate, f, 0, 0.08, 0.55, 4.2, -0.5, -0.42) }
    else poly(wall, f, 0.25, rect(0, 13.8, 7.3, 8.5))
    if (detail) for (let i = 0; i < 26; i++) block(wall, f, -6.5 + i * 0.52, 0.24, 7.45, 8.2 + 0.12 * ((i * 7) % 3), 0.24, 0.34)
    // six Doric columns
    for (const s of SX) {
      const c = at(f, s, CD, 0), n = 40
      if (detail) {
        const st: XY[] = [[0.83, 0.55], [0.79, 3.3], [0.72, 6.0], [0.635, 8.15]]
        const P = (k: number, i: number): V3 => { const t = (2 * Math.PI * i) / n, r = st[k][0] * (i % 2 ? 0.925 : 1); return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), st[k][1]] }
        for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) pale.quad(P(k, i), P(k, i + 1), P(k + 1, i + 1), P(k + 1, i))
        lathe(pale, [[0.64, 8.15], [0.67, 8.3], [0.95, 8.58], [0.98, 8.68]], 20, [c[0], c[1]])
      } else lathe(pale, [[0.83, 0.55], [0.635, 8.2], [0.98, 8.65]], 10, [c[0], c[1]])
      block(pale, f, s, 2.06, 8.65, 9.0, CD - 1.03, CD + 1.03)
    }
    // entablature: a beam round three sides, a ceiling set up between
    const EW = 9.15, ED = 4.2
    block(pale, f, 0, 2 * EW, 9.55, 11.0, 0, ED)
    block(pale, f, 0, 2 * EW, 9.0, 9.6, ED - 1.3, ED); for (const e of [-1, 1]) block(pale, f, e * (EW - 0.65), 1.3, 9.0, 9.6, 0, ED - 1.3)
    const sides = [{ g: f, L: EW, d: ED, list: Array.from({ length: 11 }, (_, i) => -8.75 + i * 1.75) }, ...[-1, 1].map((e) => { const p = at(f, e * EW, ED / 2, 0); return { g: face(p[0], p[1], 0, e * f.u[1]), L: ED / 2, d: 0, list: [-1.65, 0, 1.65] } })]
    for (const { g, L, d, list } of sides) {
      if (detail) block(pale, g, 0, 2 * L + 0.12, 9.78, 9.92, d, d + 0.1)
      for (const s of list) {
        if (detail) { for (const o of [-0.24, 0, 0.24]) block(pale, g, s + o, 0.17, 9.92, 10.95, d, d + 0.13); block(pale, g, s, 0.72, 9.66, 9.78, d, d + 0.1); block(pale, g, s, 0.8, 11.0, 11.18, d, d + 0.6) } else poly(wall, g, d + 0.05, rect(s, 0.62, 9.9, 10.95))
      }
      if (detail) for (const s of list.slice(1)) block(pale, g, s - (list[1] - list[0]) / 2, 0.8, 11.0, 11.18, d, d + 0.6)
    }
    const CW = 9.95, CF = 4.95, ZC = 11.2
    block(pale, f, 0, 2 * CW, ZC, 11.7, 0, CF)
    // pediment
    const TD = 4.0, rise = 2.8, tip = 11.95
    poly(pale, f, TD - 0.35, [[-8.9, 11.7], [8.9, 11.7], [0, 14.3]])
    const rake: XY[] = [[-CW, 11.7], [-CW, tip], [0, tip + rise], [CW, tip], [CW, 11.7], [CW - 1.3, 11.7], [0, 14.1], [1.3 - CW, 11.7]]
    for (const e of [-1, 1]) {
      const h = rake.slice(0, 3).concat([rake[6], rake[7]]).map(([s, z]) => [-e * s, z] as XY)
      poly(pale, f, CF, h)
      const [, b, c, dd, ee] = h, q = (a: XY, z: XY, p: Part, d0: number, up: number) => { const v: [V3, V3, V3, V3] = [at(f, a[0], d0, a[1] + up), at(f, z[0], d0, z[1] + up), at(f, z[0], CF + up, z[1] + up), at(f, a[0], CF + up, a[1] + up)]; p.quad(...v) }
      if (e > 0) { q(b, c, copper, 0, 0.05); q(dd, ee, pale, TD - 0.35, 0) } else { q(c, b, copper, 0, 0.05); q(ee, dd, pale, TD - 0.35, 0) }
      const zz = [b, c].map((p) => p) // the copper's front edge
      const [l, r] = e > 0 ? [zz[0], zz[1]] : [zz[1], zz[0]]
      const [A, B] = l[0] < r[0] ? [l, r] : [r, l]
      copper.quad(at(f, A[0], CF + 0.05, A[1] - 0.12), at(f, B[0], CF + 0.05, B[1] - 0.12), at(f, B[0], CF + 0.05, B[1] + 0.05), at(f, A[0], CF + 0.05, A[1] + 0.05))
    }
    for (const e of [-1, 1]) { const p = at(f, e * CW, CF / 2, 0), g = face(p[0], p[1], 0, e * f.u[1]); poly(pale, g, 0, rect(0, CF, 11.7, tip)) }
    // St John preaching: thirteen bronzes, by their places in the photos
    const FIG: [number, number, 'stand' | 'raise' | 'cloak' | 'low'][] = [[-5.05, 0.75, 'low'], [-3.9, 1.15, 'low'], [-2.9, 1.0, 'low'], [-2.15, 1.35, 'stand'], [-1.7, 1.42, 'cloak'], [-0.85, 1.25, 'stand'], [0, 2.0, 'raise'], [0.9, 1.15, 'stand'], [1.6, 1.5, 'cloak'], [2.3, 1.42, 'stand'], [3.1, 1.0, 'low'], [4.05, 1.12, 'low'], [5.2, 0.75, 'low']]
    for (const [s, h, k] of FIG) {
      const c = at(f, s, TD + 0.5, 0); figure(slate, c[0], c[1], 11.7, 180, h, k)
      if (h === 0.75) beam(slate, at(f, s, TD + 0.5, 11.92), at(f, s + Math.sign(s) * 1.35, TD + 0.5, 11.84), 0.32, 0.28)
    }
    // Moses to the south, David to the north, on dark blocks
    for (const e of [-1, 1]) {
      const c = at(f, e * 12.65, 1.7, 0); box(slate, [c[0], c[1], 1.15], 0.95, 0.95, 1.15); if (detail) box(slate, [c[0], c[1], 0.2], 1.1, 1.1, 0.2)
      figure(copper, c[0], c[1], 2.3, 180, 3.25, e > 0 ? 'tablet' : 'cloak')
    }
  }

  // Everything above is drawn from the ground in front of the portico. The
  // terrain falls about 1.4 m from there to the choir, so the church stands 1.2 m up
  // on deeper walls, its steps meet the street where they are, and only the
  // choir's own door and steps stay down at the low end.
  const WEST: XY[] = [[0, 0], [0.18, 1.64], [0.36, 1.81], [0.55, 1.98], [1.2, 2.5], [2.3, 3.5]], CHOIR: XY[] = [[0, 0], [1.15, 1.4], [4.85, 5.65], [5.85, 7.05]]
  const lift = (x: number, z: number) => {
    const k = x > CX + 0.05 ? CHOIR : WEST, i = k.findIndex(([a]) => z <= a + 1e-9)
    if (i < 0) return z + 1.2
    if (i === 0) return z
    const [a, b] = [k[i - 1], k[i]]; return a[1] + ((z - a[0]) / (b[0] - a[0])) * (b[1] - a[1])
  }
  for (const p of [wall, pale, slate, copper, win, gold]) for (let i = 0; i < p.pos.length; i += 3) p.pos[i + 1] = lift(p.pos[i], p.pos[i + 1])

  const M = (part: Part, material: MaterialSpec) => ({ part, material })
  return [
    M(wall, finish('rose-plaster', 0xc5a995)),
    M(pale, finish('pale-stone', 0xddd3bf)),
    M(slate, finish('slate', 0x4d535e)),
    M(copper, finish('mint-patina', 0x9accb7)),
    M(win, PALETTE.window),
    M(gold, finish('gilding', 0xdcb552)),
  ]
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail)
  const glb = writeClosed(ID, parts, { license: 'CC0-1.0' }, detail)
  const file = `models/${ID}${detail ? '.detail' : ''}.glb`
  await Bun.write(new URL(`../${file}`, import.meta.url), glb)
  const n = detail ? parts.reduce((s, { part }) => s + part.triangles, 0) : report(ID, parts, glb, 6500)
  console.log(file, n, 'triangles', glb.length, 'bytes', parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
}
