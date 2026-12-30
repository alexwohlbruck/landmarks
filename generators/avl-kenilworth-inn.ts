/**
 * Kenilworth Inn, now apartments, 60 Caledonia Road, Asheville (Tudor
 * Revival, National Register) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-kenilworth-inn.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; catalog bearing 0. Each range is
 * built in its own turned Frame. Anchor = mean of the corners of OSM
 * way/993622734. y = 0 is the lowest ground, at the north end; the front
 * drive is about 4 m up.
 *
 * What makes it recognisable: the long bent front of cream stucco under a
 * brown roof broken by half-timbered gables; the flat-topped entrance tower
 * with its tall canted bay and brick quoins; the battered stone
 * porte-cochere; the porches and the stone terrace along the front.
 *
 * Evidence
 * - OSM: way/993622734 (5 levels), no parts; it covers this building only.
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 0.5 m grid, moved 0.75 m west
 *   and 1.75 m north onto the OSM outline (best overlap). Model height =
 *   height over ground_min less 10.6. Measured: ridges, eaves, roof slope
 *   (0.95), the place and height of every gable, the shed dormers, tower,
 *   turrets, porches, terraces, court annexes and north end.
 * - USGS NAIP aerial: roof colours, the porch's grey metal roof, the plan.
 * - Scaled from the photos to the lidar heights: windows, timbering, quoins,
 *   bay, arches, balconies, the court annexes' glazing, the brick basement
 *   and the outside chimney.
 * - Look-only references: none.
 *
 * Photos (evidence)
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (32767797198).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(32767797198).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (39677369103).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(39677369103).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (39677370933).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(39677370933).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (39677367333).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(39677367333).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (45727575745).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(45727575745).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (31701002087).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(31701002087).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (31700998267).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(31700998267).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (39677365453).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(39677365453).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (45727580595).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(45727580595).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (45917695284).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(45917695284).jpg
 * - Warren LeMay, Kenilworth Inn, Kenilworth, Asheville, NC (45917696754).jpg, CC0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn,_Kenilworth,_Asheville,_NC_(45917696754).jpg
 * - Elisa.rolle, Kenilworth Inn 02.JPG, CC BY-SA 4.0:
 *   https://commons.wikimedia.org/wiki/File:Kenilworth_Inn_02.JPG
 * - Shannon McGee, Elegant AirBnB Room in Asheville.jpg, CC BY-SA 2.0:
 *   https://commons.wikimedia.org/wiki/File:Elegant_AirBnB_Room_in_Asheville.jpg
 *
 * Doubts: no photo shows the east side of the north range or the north-east
 * angle; the range's windows there repeat its court side and the angle is
 * plain. The north end is known from the lidar, the aerial and a glimpse of
 * its west side. The glass conservatory below the south-east porch is left
 * out, and the terrace's stair is simplified.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { save, Wall, type P2 } from './avl-ymi-building'
import { byUp, Frame, hull, lift, sheet, Side, slab } from './avl-asheville-high-school'

const ID = 'avl-kenilworth-inn'
const Z = (lidar: number) => lidar - 10.6 // lidar height over ground_min → model height
const at = (x: number, y: number, deg: number) => new Frame(x - 0.75, y + 1.75, deg) // lidar plan → OSM plan
const wallOf = (a: P2, b: P2) => new Wall(a, b)
const PITCH = 0.95, DROP = 0.24 // main roof slope; thickness of a roof sheet

/** A main range: its roof plan as points, so ranges can meet on a mitre. Side s = -1 or 1 across the frame. */
type Range = { f: Frame; vR: number; zR: number; half: number; wall: number }

function build(det: boolean) {
  const m = { stucco: new Part(), tile: new Part(), timber: new Part(), stone: new Part(), brick: new Part(), window: new Part() }
  const tiled = byUp(m.tile, m.timber) // tiles above, painted bargeboards and soffits
    const roofZ = (r: Range, v: number) => r.zR - PITCH * Math.abs(v - r.vR)

  const THIN = det ? 0.09 : 0.07 // timbers stand proud with their own edges close up, and lie flat from afar
  // ---- windows and timbering
  const win = (s: Side, c: number, w: number, z0: number, z1: number, d = 0, brick = true) => {
    if (det) {
      if (brick) for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { // toothed brick jambs
        const e = c + k * (w / 2 + 0.06), o = i % 2 ? 0.13 : 0.24, h = (z1 - z0 + 0.1) / 3
        s.rect(m.brick, Math.min(e, e + k * o), Math.max(e, e + k * o), z0 - 0.05 + i * h, z0 - 0.05 + (i + 1) * h, d + 0.03)
      }
      s.rect(m.timber, c - w / 2 - 0.1, c + w / 2 + 0.1, z0 - 0.12, z1 + 0.1, d + 0.035)
    }
    s.rect(m.window, c - w / 2, c + w / 2, z0, z1, d + 0.055)
    if (det) {
      if (w > 1.3) s.rect(m.timber, c - 0.07, c + 0.07, z0, z1, d + 0.075)
      s.rect(m.timber, c - w / 2, c + w / 2, (z0 + z1) / 2 - 0.045, (z0 + z1) / 2 + 0.045, d + 0.075)
    }
  }
  const quoin = (s: Side, u: number, k: number, z0: number, z1: number, d = 0) => {
    const n = det ? Math.round((z1 - z0) / 0.62) : 1, h = (z1 - z0) / n
    for (let i = 0; i < n; i++) { const w = det ? (i % 2 ? 0.34 : 0.62) : 0.5; s.rect(m.brick, Math.min(u, u + k * w), Math.max(u, u + k * w), z0 + i * h, z0 + (i + 1) * h, d + 0.05) }
  }
  /** Window, narrow light, window: the plan of nearly every bay. */
  const trio = (s: Side, c: number, z0: number, z1: number, d = 0, brick = true, k = 1) => { win(s, c - 2.2 * k, 1.7, z0, z1, d, brick); win(s, c + 2.2 * k, 1.7, z0, z1, d, brick); win(s, c, 0.75, z0 + 0.25, z1, d, brick) }
  const rows: [number, number][] = [[24, 25.5], [20.9, 22.5]], rows3: [number, number][] = [...rows, [17.8, 19.4]]

  // ---- roofs
  /** A gabled dormer or cross gable on side `k` of a range, half-timbered from the wall head up. */
  const gable = (r: Range, k: 1 | -1, c: number, hw: number, ridge: number, o: { proud?: number; big?: boolean; plain?: boolean } = {}) => {
    const { proud = 0.42, big = false, plain = false } = o
    const v0 = r.vR + k * (r.wall + proud), pitch = 0.98, eave = ridge - pitch * hw
    const vIn = (z: number) => r.vR + (k * (r.zR - z)) / PITCH // where that height meets the main slope
    const foot = Z(big ? 11 : 25.72), q = (u: number, v: number, z: number) => r.f.q(u, v, z)
    const inner = vIn(ridge) - k * 0.3
    // its back is buried in the range, and so is the big gable's foot; a dormer's foot shows where it juts out
    const outside = (n: V3) => ((big && n[2] < -0.99) || (n[1] * r.f.c - n[0] * r.f.s) * k < -0.99 ? null : m.stucco)
    const sec: [number, number][] = [[-hw + 0.45, foot], [hw - 0.45, foot], [hw - 0.45, Z(eave) + 0.25], [-hw + 0.45, Z(eave) + 0.25], [0, Z(ridge) - 0.2]]
    hull([v0, inner].flatMap((v) => sec.map(([u, z]) => q(c + u, v, z))), outside)
    const vf = v0 + k * 0.55, vb = (z: number) => (k > 0 ? Math.min(vIn(z), vf - 0.6) : Math.max(vIn(z), vf + 0.6))
    for (const s of [-1, 1]) sheet([q(c, vf, Z(ridge)), q(c, vIn(ridge) - k * 0.1, Z(ridge)), q(c + s * hw, vb(eave) - k * 0.1, Z(eave)), q(c + s * hw, vf, Z(eave))], DROP, tiled)
    // the timbers: a sill beam, posts, a collar and a king post
    const w = r.f.side(k, v0), zs = Z(26.1), zc = Z(big ? 29.3 : 28.75), T = 0.2
    const inside = (z: number) => Math.max(0, (Z(ridge) - 0.45 - z) / pitch - 0.12)
    const top = (u: number) => Z(ridge) - 0.4 - pitch * Math.abs(u)
    if (plain) return
    w.rect(m.timber, c - hw + 0.45, c + hw - 0.45, zs - 0.13, zs + 0.13, THIN)
    w.rect(m.timber, c - inside(zc), c + inside(zc), zc - 0.11, zc + 0.11, THIN)
    if (big) w.rect(m.timber, c - hw + 0.45, c + hw - 0.45, Z(25.75) - 0.1, Z(25.75) + 0.1, THIN)
    const posts = big ? [-4.6, -3.1, -1.3, 1.3, 3.1, 4.6] : [-0.75, 0.75]
    for (const u of posts) if (Math.abs(u) < hw - 0.5) w.rect(m.timber, c + u - T / 2, c + u + T / 2, zs, top(u), THIN)
    if (det && !big) for (const u of [-0.95, 0, 0.95]) if (top(u) > zc + 0.3) w.rect(m.timber, c + u - 0.08, c + u + 0.08, zc, top(u), THIN)
    if (big) {
      win(w, c - 2.2, 1.5, Z(26.6), Z(28.4), 0, false); win(w, c + 2.2, 1.5, Z(26.6), Z(28.4), 0, false); win(w, c, 0.8, Z(26.9), Z(28.4), 0, false)
      for (const u of [-0.95, 0, 0.95]) win(w, c + u, 0.8, Z(29.55), Z(30.5), 0, false)
    } else { const n = Math.min(1, hw / 3.7); win(w, c, 0.72, Z(26.7), Z(28.3), 0, false); for (const s of [-1, 1]) win(w, c + s * 1.75 * n, 1.35 * n, Z(26.45), Z(28.1), 0, false) }
  }
  /** A low flat-topped dormer high on the slope. */
  const shed = (r: Range, k: 1 | -1, c: number, w: number, z = 31.8) => {
    const v = (d: number) => r.vR + k * d, q = (u: number, d: number, zz: number) => r.f.q(c + u, v(d), Z(zz)), d0 = 3.6, floor = r.zR - PITCH * d0 - 0.4
    const back = (r.zR - z - 0.35) / PITCH - 0.1
    hull([-w / 2, w / 2].flatMap((u) => [q(u, d0, floor), q(u, d0, z - 0.1), q(u, back + 0.4, z + 0.15), q(u, back + 0.4, floor)]), m.stucco)
    sheet([q(-w / 2 - 0.3, d0 + 0.45, z - 0.05), q(w / 2 + 0.3, d0 + 0.45, z - 0.05), q(w / 2 + 0.3, back, z + 0.35), q(-w / 2 - 0.3, back, z + 0.35)], 0.2, tiled)
    r.f.side(k, v(d0)).rect(m.window, c - w / 2 + 0.2, c + w / 2 - 0.2, Z(z - 1.15), Z(z - 0.4), 0.05)
  }
  /** Where a line at `va` along frame a crosses one at `vb` along frame b. */
  const cross = (a: Frame, va: number, b: Frame, vb: number): P2 => {
    const p = a.p(0, va), q = b.p(0, vb), t = ((q[0] - p[0]) * b.s - (q[1] - p[1]) * b.c) / (a.c * b.s - a.s * b.c)
    return [p[0] + a.c * t, p[1] + a.s * t]
  }
  type End = { u: number } | { mitre: Range } | { clip: number; z: number }
  /** A range between two ends: plain, mitred onto its neighbour, or a clipped gable (wall at u = clip, hipped above z). */
  const range = (r: Range, a: End, b: End, base = 0) => {
    const { f } = r, zE = Z(r.zR - PITCH * r.half), zW = Z(r.zR - PITCH * r.wall) - 0.15
    const pts = (e: End, dir: number) => {
      if ('mitre' in e) {
        const o = e.mitre, g = (x: number, y: number) => cross(f, r.vR + x, o.f, o.vR + y)
        return { eave: [-1, 1].map((k) => g(k * r.half, k * o.half)), wall: [-1, 1].map((k) => g(k * r.wall, k * o.wall)), ridge: g(0, 0), clip: null as null | P2[], zc: 0 }
      }
      if ('clip' in e) {
        const x = (r.zR - e.z) / PITCH, out = e.clip + dir * 0.6
        return { eave: [-1, 1].map((k) => f.p(out, r.vR + k * r.half)), wall: [-1, 1].map((k) => f.p(e.clip, r.vR + k * r.wall)), ridge: f.p(out - dir * x, r.vR), clip: [-1, 1].map((k) => f.p(out, r.vR + k * x)), zc: Z(e.z) }
      }
      return { eave: [-1, 1].map((k) => f.p(e.u, r.vR + k * r.half)), wall: [-1, 1].map((k) => f.p(e.u, r.vR + k * r.wall)), ridge: f.p(e.u, r.vR), clip: null, zc: 0 }
    }
    const A = pts(a, -1), B = pts(b, 1), R = Z(r.zR)
    const body: V3[] = []
    for (const [e, src] of [[A, a], [B, b]] as [typeof A, End][]) {
      body.push(...lift(e.wall, base), ...lift(e.wall, zW), [...e.ridge, R - 0.3])
      if (e.clip && 'clip' in src) { const x = (r.zR - src.z) / PITCH; for (const k of [-1, 1]) body.push([...f.p(src.clip, r.vR + k * (x - 0.05)), e.zc - 0.3]) }
    }
    hull(body, m.stucco)
    for (const i of [0, 1]) {
      const top: V3[] = [[...A.eave[i], zE], [...B.eave[i], zE], [...B.ridge, R], [...A.ridge, R]]
      if (A.clip) top.push([...A.clip[i], A.zc]); if (B.clip) top.push([...B.clip[i], B.zc])
      sheet(top, DROP, tiled)
    }
    for (const e of [A, B]) if (e.clip) sheet([[...e.clip[0], e.zc], [...e.clip[1], e.zc], [...e.ridge, R]], DROP, tiled)
  }

  const W: Range = { f: at(-8, -5, -11.5), vR: -3.8, zR: 33.2, half: 6.95, wall: 6.6 }
  const N: Range = { f: at(1, 0, 78.5), vR: 1.8, zR: 32.9, half: 6.95, wall: 6.6 }
  const S: Range = { f: at(16, -11, -40), vR: -1.1, zR: 32.8, half: 6.95, wall: 6.6 }
  range(W, { u: -43.4 }, { mitre: S }); range(S, { mitre: W }, { clip: 32.4, z: 30.6 }); range(N, { u: -6 }, { clip: 43, z: 30.6 })
  // the west end: a broad clipped gable right across the range
  const X: Range = { f: new Frame(...W.f.p(-43.5, 0), 78.5), vR: 0, zR: 33.2, half: 6.95, wall: 6.6 }
  range(X, { clip: -10.9, z: 31.1 }, { clip: 3.3, z: 31.1 })

  // ---- gables and dormers, from the lidar
  const wS = W.f.side(-1, W.vR - W.wall), wN = W.f.side(1, W.vR + W.wall), sS = S.f.side(-1, S.vR - S.wall), sN = S.f.side(1, S.vR + S.wall)
  const nW = N.f.side(1, N.vR + N.wall), nE = N.f.side(-1, N.vR - N.wall)
  for (const c of [-32.3, -23.3, -12.6]) { gable(W, -1, c, 3.75, 30.95); for (const [a, b] of c < -20 ? rows3 : rows) trio(wS, c, Z(a), Z(b)) }
  gable(W, -1, -4.6, 4.9, 32.4, { proud: 0.7, big: true })
  { const s = W.f.side(-1, W.vR - W.wall - 0.7); for (const [a, b] of rows) { win(s, -7.6, 1.7, Z(a), Z(b)); win(s, -5.3, 0.75, Z(a) + 0.25, Z(b)); win(s, -3.4, 1.6, Z(a), Z(b)) } quoin(s, -9.05, 1, Z(19.6), Z(25.6)) }
  for (const c of [-28, -18, -37.4]) shed(W, -1, c, 2.5)
  for (const c of [-33.5, -25, -16.6, -8.7]) { gable(W, 1, c, 3.7, 30.95); for (const [a, b] of c < -20 ? rows3 : rows) trio(wN, c, Z(a), Z(b)) }
  // the angle by the tower and the south-east range
  gable(S, -1, 6, 2.6, 29.9); gable(S, -1, 15, 3.75, 30.95); gable(S, -1, 25, 3.75, 30.95)
  { const g = 19.4; gable(W, -1, g, 2.9, 30.2); for (const [a, b] of rows) { trio(wS, g, Z(a), Z(b), 0, true, 0.85); win(wS, 15.2, 1.4, Z(a), Z(b)) } shed(W, -1, 15.6, 1.8, 31.6) }
  for (const c of [6, 15, 25]) for (const [a, b] of rows) trio(sS, c, Z(a), Z(b), 0, true, c < 7 ? 0.85 : 1)
  for (const [a, b] of rows) { win(sS, 10.4, 1.4, Z(a), Z(b)); win(sS, 20, 1.4, Z(a), Z(b)); win(sS, 29.8, 1.6, Z(a), Z(b)) }
  for (const c of [10.4, 20.3]) shed(S, -1, c, 3, 31.5)
  gable(S, 1, 6, 3, 29.9); gable(S, 1, 15.2, 3.7, 30.95); gable(S, 1, 25.8, 3.7, 30.95); shed(S, 1, 20.4, 3, 31.4)
  for (const c of [6, 15.2, 25.8]) for (const [a, b] of c < 20 ? rows3 : rows) trio(sN, c, Z(a), Z(b), 0, true, c < 7 ? 0.85 : 1)
  // the north range, dormers in step on both sides
  for (const c of [11, 19.2, 27.4, 35.8]) {
    gable(N, 1, c, 3.7, 30.95); for (const [a, b] of rows) trio(nW, c, Z(a), Z(b))
    if (c < 35) { gable(N, -1, c, 3.7, 30.95); for (const [a, b] of rows3) trio(nE, c, Z(a), Z(b)) } else gable(N, -1, c - 0.4, 3.2, 30.8)
  }
  for (const c of [15.1, 23.3, 31.7]) { shed(N, 1, c, 1.6, 31.4); shed(N, -1, c, 2.6, 31.6) }

  // ---- the clipped west gable: half-timbered top storey over two of stucco, brick quoins
  for (const [k, v] of [[-1, -10.9], [1, 3.3]] as [1 | -1, number][]) {
    const s = W.f.side(k, v), c = -43.5
    for (const z of [26, 28.95]) { const h = z > 27 ? 3.8 : 5.95; s.rect(m.timber, c - h, c + h, Z(z) - 0.13, Z(z) + 0.13, THIN) }
    for (const u of [-5.6, -3.4, -1.15, 1.15, 3.4, 5.6]) s.rect(m.timber, c + u - 0.11, c + u + 0.11, Z(26), Z(Math.min(30.75, 33.2 - 0.6 - PITCH * Math.abs(u))), THIN)
    for (const u of [-4.5, 0, 2.2, 4.5]) win(s, c + u, u ? 1.4 : 1.6, Z(26.6), Z(28.3), 0, false)
    for (const [a, b] of rows) { for (const u of [-4.4, -0.9, 4.3]) win(s, c + u, 1.7, Z(a), Z(b)); win(s, c + 1.9, 0.75, Z(a) + 0.2, Z(b)) }
    for (const u of [-4.4, -0.9, 4.3]) win(s, c + u, 1.7, Z(17), Z(19))
    for (const u of [-1, 1]) quoin(s, c + u * 6.6, -u, Z(16), Z(25.8))
  }
  { const s = W.f.end(-1, -50.1); for (const v of [-7.4, -3.8, -0.2]) for (const [a, b] of [...rows, [17, 18.9], [26.9, 28.4]] as [number, number][]) if (a < 26 || v === -3.8) win(s, v, 1.6, Z(a), Z(b)); for (const [v, k] of [[-10.9, 1], [3.3, -1]]) quoin(s, v, k, Z(16), Z(25.6)) }
  gable(X, 1, -3.85, 3.4, 30.6)

  // ---- the south-east end: clipped gable with two timber balconies
  {
    const s = S.f.end(1, 32.4), c = S.vR
    for (const v of [-6.6, 6.6]) quoin(s, c + v, -Math.sign(v), Z(19.8), Z(25.8))
    s.rect(m.timber, c - 5.9, c + 5.9, Z(25.9), Z(26.15), THIN)
    for (const v of [-4, -2, 2, 4]) s.rect(m.timber, c + v - 0.11, c + v + 0.11, Z(26.1), Z(32 - PITCH * Math.abs(v)), THIN)
    for (const v of [-4.5]) win(s, c + v, 1.5, Z(21), Z(22.6))
    for (const z of [20.5, 23.5, 26.3]) win(s, c, 1.8, Z(z + 0.2), Z(z + 2.2), 0, false)
    for (const z of [22.9, 25.9]) { S.f.box(m.timber, 32.3, 34.7, c - 2.6, c + 2.6, Z(z), Z(z + 0.25)); S.f.box(m.timber, 34.5, 34.65, c - 2.6, c + 2.6, Z(z + 1.05), Z(z + 1.2)); for (const v of [-2.55, 2.45]) S.f.box(m.timber, 32.4, 34.6, c + v, c + v + 0.1, Z(z + 1.05), Z(z + 1.2)); if (det) for (let i = 0; i < 9; i++) S.f.box(m.timber, 34.52, 34.62, c - 2.5 + i * 0.61, c - 2.38 + i * 0.61, Z(z + 0.2), Z(z + 1.1)) }
    for (const v of [-2.45, 2.45]) S.f.box(m.timber, 34.4, 34.65, c + v - 0.13, c + v + 0.13, Z(19.3), Z(28.6))
    S.f.box(m.timber, 32.3, 34.9, c - 2.8, c + 2.8, Z(28.45), Z(28.65)) // pergola
    // the small oriel beside them
    S.f.box(m.stucco, 32.3, 33.3, c + 3.4, c + 5.3, Z(20.5), Z(22.9)); S.f.box(m.timber, 32.3, 33.5, c + 3.2, c + 5.5, Z(22.85), Z(23.1)); S.f.box(m.timber, 32.3, 33.45, c + 3.25, c + 5.45, Z(20.35), Z(20.55))
    win(S.f.end(1, 33.3), c + 4.35, 1.5, Z(21.1), Z(22.6), 0, false)
  }
  // the north end above the lower wing, and its flat stair turret
  { const s = N.f.end(1, 43); s.rect(m.timber, N.vR - 5.9, N.vR + 5.9, Z(25.9), Z(26.15), THIN); for (const v of [-2.6, 0, 2.6]) win(s, N.vR + v, 1.3, Z(26.7), Z(28.3), 0, false) }
  N.f.box(byUp(m.stone, m.stucco), 38.8, 43.5, -5.7, -1.4, 0, Z(33.6)); N.f.box(m.timber, 38.65, 43.65, -5.85, -1.25, Z(33.4), Z(33.75))
  N.f.box(byUp(m.stone, m.stucco), -4, -0.8, -5.4, -1.4, 0, Z(35)); N.f.box(m.timber, -4.15, -0.65, -5.55, -1.25, Z(34.8), Z(35.15))
  // the tall chimney up the court wall, and the brick basement beside it
  W.f.box(m.brick, -6.5, -5.1, 2.6, 3.9, 0, Z(35)); W.f.box(m.brick, -6.65, -4.95, 2.45, 4.05, Z(34.3), Z(34.75))
  W.f.box(m.brick, -44, -18.9, 2, 2.92, 0, Z(15.4))
  for (const u of [-35.5, -32, -28.5, -25, -21.5]) win(W.f.side(1, 2.92), u, 1, Z(13), Z(14.7), 0, false)

  // ---- the entrance tower
  const T = at(-3.5, -14, -11.5)
  T.box(m.stucco, -6.4, 7.6, -4.3, 3.3, 0, Z(33.4)); T.box(m.stucco, -2.4, 3.4, 3.2, 7.6, 0, Z(33.4))
  const rim = (u0: number, u1: number, v0: number, v1: number) => {
    const o = (d: number, z0: number, z1: number, p: Part | ((n: V3) => Part)) => T.box(p, u0 - d, u1 + d, v0 - d, v1 + d, Z(z0), Z(z1))
    o(0.45, 33.3, 33.6, m.timber); o(0.65, 33.58, 33.8, m.timber); o(0, 33.7, 34.7, byUp(m.stone, m.stucco))
    // the parapet as four thin walls, so the roof lies inside it
    for (const [a, b, c, d] of [[u0, u1, v0, v0 + 0.35], [u0, u1, v1 - 0.35, v1], [u0, u0 + 0.35, v0 + 0.3, v1 - 0.3], [u1 - 0.35, u1, v0 + 0.3, v1 - 0.3]]) { T.box(m.stucco, a, b, c, d, Z(33.75), Z(35.2)); T.box(m.timber, a - 0.1, b + 0.1, c - 0.1, d + 0.1, Z(35.15), Z(35.4)) }
  }
  rim(-2.4, 3.4, 3, 7.6); rim(-6.4, 7.6, -4.3, 3.3)
  const tS = T.side(-1, -4.3), tE = T.end(1, 7.6), tW = T.end(-1, -6.4)
  for (const u of [-6.3, -3.5, -0.75, 1.95, 4.7, 7.5]) tS.rect(m.timber, u - 0.1, u + 0.1, Z(33.8), Z(35.15), 0.06)
  for (const v of [-4.2, -0.5, 3.2]) for (const s of [tE, tW]) s.rect(m.timber, v - 0.1, v + 0.1, Z(33.8), Z(35.15), 0.06)
  const floors: [number, number][] = [[29.9, 31.5], [26.9, 28.5], [23.9, 25.5], [20.9, 22.5]]
  for (const u of [-3.9, 5.1]) { for (const [a, b] of floors) win(tS, u, 2, Z(a), Z(b)); win(tS, u, 1.9, Z(32.35), Z(33.05)) }
  win(tS, 0.6, 2.7, Z(32.35), Z(33.05))
  for (const k of [-1, 1]) quoin(tS, k < 0 ? -6.4 : 7.6, -k, Z(19.6), Z(33.2))
  quoin(tE, -4.3, 1, Z(19.6), Z(33.2)); quoin(tW, -4.3, 1, Z(19.6), Z(33.2))
  // the canted bay: posts and floor bands in timber, glass between
  {
    const P: P2[] = [[-1.7, -4.2], [-0.75, -6], [1.95, -6], [2.9, -4.2]].map(([u, v]) => T.p(u, v))
    slab(P, Z(20.3), Z(31.6), m.stucco)
    const o: P2[] = [[-2.15, -4.2], [-1, -6.4], [2.2, -6.4], [3.35, -4.2]].map(([u, v]) => T.p(u, v))
    slab(o, Z(31.55), Z(31.95), m.timber); slab(o, Z(20.1), Z(20.4), m.timber)
    for (let i = 0; i < 3; i++) {
      const dx = P[i + 1][0] - P[i][0], dy = P[i + 1][1] - P[i][1], L = Math.hypot(dx, dy)
      const s = wallOf(P[i], P[i + 1])
      for (const [a, b] of floors.slice(0, 4)) s.rect(m.window, 0.24, L - 0.24, Z(a), Z(b), 0.055)
      for (const u of [0.11, L - 0.11]) s.rect(m.timber, u - 0.12, u + 0.12, Z(20.3), Z(31.6), 0.07)
      for (const [a, b] of floors) for (const z of [a - 0.12, b + 0.1]) s.rect(m.timber, 0.2, L - 0.2, Z(z) - 0.09, Z(z) + 0.09, 0.07)
    }
  }

  // ---- the stone porte-cochère: battered corner piers, flat arches on three sides
  const C = { u0: -3.6, u1: 5.4, v0: -16.5, v1: -7.6 }, G = 14.2, seg = det ? 10 : 6
  for (const u of [C.u0, C.u1]) for (const v of [C.v0, C.v1]) {
    const a = u < 0 ? 1 : -1, b = v < -12 ? 1 : -1, foot = 0.75
    hull([...lift([T.p(u - a * foot, v - b * foot), T.p(u + a * 1.35, v - b * foot), T.p(u + a * 1.35, v + b * 1.35), T.p(u - a * foot, v + b * 1.35)], Z(G) - 3), ...lift([T.p(u, v), T.p(u + a * 1.2, v), T.p(u + a * 1.2, v + b * 1.2), T.p(u, v + b * 1.2)], Z(20.75))], m.stone)
  }
  /** A flat-arched stone wall between two piers, one closed wedge per segment; p(a, z, d) places a point. */
  const arch = (p: (a: number, d: number) => P2, half: number, out: Part, top: number) => {
    const y = (t: number) => Z(17.1) + (Z(18.4) - Z(17.1)) * Math.sqrt(Math.max(0, 1 - t * t))
    for (let i = 0; i < seg; i++) {
      const c = (j: number) => Math.cos((Math.PI * j) / seg), t0 = c(i), t1 = c(i + 1)
      hull([0, 0.8].flatMap((d) => [[...p(t0 * half, d), y(t0)], [...p(t1 * half, d), y(t1)], [...p(t0 * half, d), Z(top)], [...p(t1 * half, d), Z(top)]] as V3[]), out)
    }
  }
  const cu = (C.u0 + C.u1) / 2, cv = (C.v0 + C.v1) / 2
  arch((a, d) => T.p(cu + a, C.v0 + 0.15 + d), 3.4, m.stone, 20.1); arch((a, d) => T.p(C.u0 + 0.15 + d, cv + a), 3.4, m.stone, 20.1); arch((a, d) => T.p(C.u1 - 0.15 - d, cv + a), 3.4, m.stone, 20.1)
  hull([0.15, 0.95].flatMap((d) => [T.q(cu - 3.4, C.v0 + d, Z(20)), T.q(cu + 3.4, C.v0 + d, Z(20)), T.q(cu - 1.7, C.v0 + d, Z(20.35)), T.q(cu + 1.7, C.v0 + d, Z(20.35)), T.q(cu, C.v0 + d, Z(20.9))]), m.stone)
  T.box(m.stone, C.u0 + 0.5, C.u1 - 0.5, C.v0 + 0.5, C.v1 + 3.4, Z(19), Z(19.4))
  if (det) for (const [u, v] of [[-2.2, C.v0], [4, C.v0], [C.u0, -14.4], [C.u1, -14.4], [C.u0, -9.6], [C.u1, -9.6]]) T.box(m.stone, u - 0.45, u + 0.45, v - 0.02 - (v === C.v0 ? 0 : 0.4), v + 0.75, Z(20), Z(20.6))

  // ---- the porches: open west of the tower, glazed round the south-east range
  const metal = byUp(m.timber, m.timber), out = 4.1
  {
    const v0 = W.vR - W.wall, e = v0 - out
    sheet([W.f.q(-19.6, v0, Z(19.7)), W.f.q(5, v0, Z(19.7)), W.f.q(5, e - 0.4, Z(18.6)), W.f.q(-19.6, e - 0.4, Z(18.6))], 0.25, metal)
    W.f.box(m.stone, -19.3, 5, e, v0 + 0.2, 0, Z(15.3))
    for (let i = 0; i < 4; i++) W.f.box(m.stone, -19.3 + i * 4, -18.4 + i * 4, e, e + 0.9, Z(15.2), Z(18.6))
    for (const c of [-17, -13, -9]) win(wS, c, 1.9, Z(16), Z(18.2), 0, false)
    wS.rect(m.timber, -7.2, -5.6, Z(15.3), Z(18.1), 0.05)
  }
  {
    const vS = S.vR - S.wall, vN = S.vR + S.wall, z = Z(19.6), lo = Z(18.55), uE = 38.6, a = cross(W.f, W.vR - W.wall, S.f, vS), b = cross(W.f, W.vR - W.wall - out, S.f, vS - out), b2 = cross(W.f, W.vR - W.wall - out - 0.4, S.f, vS - out - 0.4)
    const p0 = W.f.p(11, W.vR - W.wall), p1 = W.f.p(11, W.vR - W.wall - out), p2 = W.f.p(11, W.vR - W.wall - out - 0.4)
    // glazed box: stone foot, window band, stone piers
    const glazed = (q: P2[], edges: [number, number][]) => {
      slab(q, 0, Z(15.9), m.stone); slab(q, Z(15.9), Z(18.6), m.stucco)
      for (const [i, j] of edges) {
        const w = wallOf(q[i], q[j]), n = Math.max(1, Math.round(w.l / 4)), s = w.l / n
        for (let k = 0; k < n; k++) {
          const panes = det ? 3 : 1, g = (s - 0.9) / panes
          for (let t = 0; t < panes; t++) w.rect(m.window, k * s + 0.45 + t * g + 0.05, k * s + 0.45 + (t + 1) * g - 0.05, Z(16.1), Z(18.25), 0.055)
          if (det) w.rect(m.timber, k * s + 0.45, (k + 1) * s - 0.45, Z(17.5), Z(17.62), 0.075)
        }
        for (let k = 0; k <= n; k++) w.rect(m.stone, Math.max(0, k * s - 0.42), Math.min(w.l, k * s + 0.42), 0, Z(18.6), 0.12)
      }
    }
    const e = (u: number, v: number) => S.f.p(u, v)
    glazed([p1, b, a, p0], [[0, 1]])
    glazed([b, e(uE, vS - out), e(uE, vS + 0.2), a], [[0, 1], [1, 2]])
    glazed([e(32.2, vS), e(uE, vS), e(uE, vN), e(32.2, vN)], [[1, 2]])
    glazed([e(20.4, vN - 0.2), e(uE, vN - 0.2), e(uE, vN + out), e(20.4, vN + out)], [[1, 2], [2, 3], [3, 0]])
    // one lean-to roof wrapped round three sides, mitred at the corners
    const H = (p: P2, h: number): V3 => [...p, h], x = uE + 0.4, yS = vS - out - 0.4, yN = vN + out + 0.4, eIn = 32.3
    sheet([H(p0, z), H(a, z), H(b2, lo), H(p2, lo)], 0.25, metal)
    sheet([H(a, z), H(e(eIn, vS), z), H(e(x, yS), lo), H(b2, lo)], 0.25, metal)
    sheet([H(e(eIn, vS), z), H(e(eIn, vN), z), H(e(x, yN), lo), H(e(x, yS), lo)], 0.25, metal)
    sheet([H(e(eIn, vN), z), H(e(20, vN), z), H(e(20, yN), lo), H(e(x, yN), lo)], 0.25, metal)
    // the open piece between the tower and the glazed part
    sheet([H(W.f.p(3, W.vR - W.wall), z), H(p0, z), H(p2, lo), H(W.f.p(3, W.vR - W.wall - out - 0.4), lo)], 0.25, metal)
    W.f.box(m.stone, 3, 11.2, W.vR - W.wall - out, W.vR - W.wall + 0.2, 0, Z(15.3))
    W.f.box(m.stone, 8.6, 9.5, W.vR - W.wall - out, W.vR - W.wall - out + 0.9, Z(15.2), Z(18.6))
  }
  // the entrance doors behind the porte-cochère
  tS.rect(m.timber, -0.9, 2.7, Z(15.3), Z(18.6), 0.05); for (const u of [-0.1, 1.9]) tS.rect(m.window, u - 0.62, u + 0.62, Z(15.8), Z(18.3), 0.075)
  for (const u of [-3.9, 5.1]) win(tS, u, 2, Z(16), Z(18.3), 0, false)

  // ---- the stone terrace round the west end
  const rail = (f: Frame, u0: number, v0: number, u1: number, v1: number, z: number) => {
    const t = 0.07
    f.box(m.timber, Math.min(u0, u1) - t, Math.max(u0, u1) + t, Math.min(v0, v1) - t, Math.max(v0, v1) + t, Z(z + 0.95), Z(z + 1.1))
    const L = Math.hypot(u1 - u0, v1 - v0), n = Math.max(1, Math.round(L / (det ? 1.1 : 5)))
    for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, v = v0 + ((v1 - v0) * i) / n; f.box(m.timber, u - t, u + t, v - t, v + t, Z(z - 0.05), Z(z + 1)) }
  }
  W.f.box(m.stone, -55.6, -44, -14.8, 7, 0, Z(16)); W.f.box(m.stone, -44.2, -19.2, -14.7, -10, 0, Z(15.25))
  rail(W.f, -55.3, -14.5, -44.3, -14.5, 16); rail(W.f, -55.3, -14.5, -55.3, 6.7, 16); rail(W.f, -55.3, 6.7, -44.3, 6.7, 16); rail(W.f, -43.9, -14.4, -34, -14.4, 15.25); rail(W.f, -31, -14.4, -19.6, -14.4, 15.25)
  for (const v of [-14.5, -4, 6.7]) W.f.box(m.stone, -55.7, -54.9, v - 0.4, v + 0.4, Z(15.9), Z(17.3))
  for (const u of [-52, -47.5]) win(W.f.side(-1, -14.8), u, 2.8, Z(13.4), Z(15.1), 0, false)
  for (const v of [-11, -6.5, -2, 2.5]) win(W.f.end(-1, -55.6), v, 2.6, Z(13.2), Z(15.1), 0, false)
  // stone stair down to the lawn
  { const k = det ? 8 : 4; for (let i = 0; i < k; i++) W.f.box(m.stone, -34 + (i * 3) / k, -34 + ((i + 1) * 3) / k, -16.2, -14.6, 0, Z(15.25) - ((k - i) * 2.6) / (k + 1)) }

  // ---- stone annexes in the court: glazed upper storey under a lean-to metal roof
  const annex = (f: Frame, u0: number, u1: number, v0: number, v1: number, n: number, ends: (1 | -1)[]) => {
    f.box(m.stone, u0, u1, v0, v1, 0, Z(18.7))
    sheet([f.q(u0 - 0.3, v0, Z(19.4)), f.q(u1 + 0.3, v0, Z(19.4)), f.q(u1 + 0.3, v1 + 0.45, Z(18.8)), f.q(u0 - 0.3, v1 + 0.45, Z(18.8))], 0.25, m.timber)
    const lights = (s: Side, a: number, b: number, k: number) => {
      const w = (b - a) / k, q = det ? 4 : 1
      for (let i = 0; i < k; i++) {
        const x = a + i * w + 0.45, g = (w - 0.9) / q
        for (let t = 0; t < q; t++) s.rect(m.window, x + t * g + 0.05, x + (t + 1) * g - 0.05, Z(16.2), Z(18.3), 0.055)
        if (det) s.rect(m.timber, x, x + w - 0.9, Z(17.55), Z(17.67), 0.075)
        win(s, x + (w - 0.9) / 2, Math.min(2.4, w - 1.6), Z(12.9), Z(14.3), 0, false)
      }
    }
    lights(f.side(1, v1), u0 + 0.2, u1 - 0.2, n)
    for (const e of ends) lights(f.end(e, e > 0 ? u1 : u0), v0 + 0.6, v1 - 0.1, 1)
  }
  annex(W.f, -18.9, -7.5, 2.6, 8.8, 3, [-1]); annex(N.f, 5.5, 42.9, 8.2, 13, 8, [])
  W.f.box(m.stone, -7.7, 0, 2.6, 6.6, 0, Z(15.4)) // the terrace in the corner between them
  const E = { u0: 44, u1: 54.6, v0: -10.9, v1: 12.7 }
  N.f.box(m.stucco, 42.8, E.u1, E.v0, E.v1, 0, Z(19.8))
  { const s = N.f.side(1, E.v1); for (const u of [46.5, 51.5]) { win(s, u, 1.9, Z(16.4), Z(18.6), 0, false); win(s, u, 1.9, Z(12.3), Z(14.5), 0, false) } }
  hull([...lift(N.f.rect(43.2, 55.3, -11.6, 13.4), Z(19.55)), ...lift(N.f.rect(43.2, 55.3, -11.6, 13.4), Z(19.8)), ...lift(N.f.rect(44.6, 51.8, -8.2, 10), Z(21.4))], (n) => (n[2] > 0.99 ? m.tile : tiled(n)))
  N.f.box(m.stucco, 45.4, 51, -6.7, 8.7, Z(21.2), Z(22.4))
  hull([...lift(N.f.rect(44.9, 51.5, -7.2, 9.2), Z(22.3)), ...lift(N.f.rect(44.9, 51.5, -7.2, 9.2), Z(22.45)), N.f.q(48.2, -4.5, Z(23.7)), N.f.q(48.2, 6.5, Z(23.7))], tiled)
  return m
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save(ID, 'Kenilworth Inn', det, [
    { part: m.stucco, material: finish('cream-stucco', 0xf0dcc6) },
    { part: m.tile, material: finish('brown-roof', 0x987463) },
    { part: m.timber, material: finish('timber-taupe', 0x7a6d69) },
    { part: m.stone, material: finish('grey-rubble', 0xaeaea6) },
    { part: m.brick, material: finish('quoin-brick', 0xb26f5a) },
    { part: m.window, material: PALETTE.window },
  ], [35.5726286, -82.5408225], 0, Z(35.4))
}
