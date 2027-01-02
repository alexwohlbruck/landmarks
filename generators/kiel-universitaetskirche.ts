/**
 * Universitaetskirche, Westring 387, Kiel (Herbert Weidling and Erhart Kettner,
 * opened 28 November 1965), with the flat parish hall joined to its north corner.
 * Low and detail GLB.
 *
 *   bun generators/kiel-universitaetskirche.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM
 * way/1177617127 and way/31271303 (ODbL); Wikimedia Commons:
 *   "Universitaetskirche Kiel am Westring, Kiel 2026.jpg", DYVER, CC BY-SA 4.0 (south side)
 *   "Universitaetskirche Kiel Glockenturm.jpg", Siegbert Brey, CC BY-SA 4.0 (hall, 2015)
 *   Friedrich Magnussen, CC BY-SA 3.0 de: "... am Westring (Kiel 18.242).jpg" (from the
 *   street, 1968), "Universitaetskirche und Mensa ... (Kiel 18.246).jpg" (from above, 1969,
 *   the only view of the west side), "Neubau ... (Kiel 34.458)", "(Kiel 35.235)" (steel frame).
 *
 * Measured from LoD2 and OSM: both plans, an equilateral triangle of 28 m; the hall's
 * height. Solved from the 2026 and 1968 photos: five bays a side, west edge 7.1 m, slope of
 * the walls' tops 0.52 to 0.55 per metre. LoD2 has the west edge 2 m lower and the tip
 * 0.5 m higher; both photos contradict its edge. The lattice then closes by itself:
 * a bay is six panes wide and climbs by three.
 * Estimated: depths, post section, sizes on the hall's front. Invented: which panes are
 * blue or rust-brown (the shares are about right).
 * Not seen in any licensed photo: the hall's north, west and south walls, left as brick.
 * Colours: 2026 photo. Steel, roof metal and entrance panels share one pale blue-grey, so
 * that the panes can have two colours; hall roof dark as in DOP20.
 *
 * Features: roof plane rising from the west wall to one tip over the street; three walls
 * of white triangular lattice with glass, blue and brown in part; steel posts, zigzag struts and
 * edge beam; panelled entrance bay with brown double door; cross on the tip;
 * parish hall with glazed foyer, brick piers and a white lattice window.
 * Left out: the bell frame on the forecourt (stands apart), forecourt, steps and benches.
 * Night: lit glass only.
 *
 * Frame: x from the west wall to the tip, bearing 17.2, anchor 10.12389 E 54.33725 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type P2, type Face, faceAB, face, pt, wall, rect, plate, box, profile, slab, solid, finishModel } from './kiel-nikolaikirche'

const B = -1.1 // the model's y = 0, against the church's floor
const L = 28, BAY = 5.6, CW = BAY / 6, M = 0.545, V = 2 * CW * M // a pane is CW wide and V high
const Z0 = 0.3, LEG = 3 * V, BEAM = 0.7, WEST = Z0 + 2 * LEG + BEAM // plinth, one strut's rise, edge beam, west edge
const XW = -9.4, CY = -3.3, XT = XW + L * Math.cos(Math.PI / 6)
const topAt = (t: number) => WEST + M * t
const roofAt = (x: number) => WEST + 0.1 + ((x - XW) * M) / Math.cos(Math.PI / 6)

function build(detail: boolean) {
  const white = new Part(), steel = new Part(), glass = new Part(), blue = new Part(), rust = new Part(), brown = new Part()
  const C1: P2 = [XW, CY - L / 2], TIP: P2 = [XT, CY], C2: P2 = [XW, CY + L / 2]
  type Side = { f: Face; at: (t: number) => number }
  const S: Side = { f: faceAB(C1, TIP), at: (t) => t - L / 2 }, N: Side = { f: faceAB(TIP, C2), at: (t) => L / 2 - t }, W: Side = { f: faceAB(C2, C1), at: (t) => t - L / 2 }

  /** A strip between two points of a wall, `w` across, open at its ends. */
  const strip = (p: Part, q: Side, a: P2, b: P2, w: number, d1: number, d0: number) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * w / 2, z = ((b[0] - a[0]) / l) * w / 2
    let r: P2[] = [[a[0] - x, a[1] - z], [b[0] - x, b[1] - z], [b[0] + x, b[1] + z], [a[0] + x, a[1] + z]].map(([t, h]): P2 => [q.at(t), h])
    if ((r[1][0] - r[0][0]) * (r[2][1] - r[1][1]) - (r[1][1] - r[0][1]) * (r[2][0] - r[1][0]) < 0) r = [r[1], r[0], r[3], r[2]]
    p.quad(pt(q.f, ...r[0], d1), pt(q.f, ...r[1], d1), pt(q.f, ...r[2], d1), pt(q.f, ...r[3], d1))
    for (const [i, j] of [[0, 1], [2, 3]]) p.quad(pt(q.f, ...r[i], d0), pt(q.f, ...r[j], d0), pt(q.f, ...r[j], d1), pt(q.f, ...r[i], d1))
  }
  /** Triangular lattice over [t0, t1] from z0 up to `ka + kb * t`, its nodes hung on (0, zn); panes behind it. */
  const lattice = (q: Side, t0: number, t1: number, z0: number, ka: number, kb: number, w: number, o: { cw: number; v: number; zn: number; back: number; skip?: number; tint?: (t: number, z: number) => Part }) => {
    const m = o.v / 2 / o.cw, top = (t: number) => ka + kb * t
    for (const g of [m, -m]) for (let j = -60; j < 90; j++) { // z = zn + j v + g t
      const c = o.zn + j * o.v
      let a = t0, b = t1
      for (const [k0, k1] of [[c - z0, g], [ka - c, kb - g]]) { // keep where k0 + k1 t >= 0
        if (Math.abs(k1) < 1e-9) { if (k0 < -0.01) b = a; continue }
        if (k1 > 0) a = Math.max(a, -k0 / k1); else b = Math.min(b, -k0 / k1)
      }
      if (b - a > 0.05) strip(white, q, [a, c + g * a], [b, c + g * b], w, 0, o.back)
    }
    strip(white, q, [t0, z0 + 0.03], [t1, z0 + 0.03], w * 0.8, 0, o.back)
    const n0 = Math.round(t0 / o.cw), n1 = Math.round(t1 / o.cw)
    for (let k = n0; k <= n1; k++) if (!o.skip || k % o.skip) strip(white, q, [k * o.cw, z0], [k * o.cw, top(k * o.cw)], w, 0, o.back)
    const node = (k: number, j: number) => o.zn + (j + (k % 2 ? 0.5 : 0)) * o.v
    for (let k = n0; k < n1; k++) for (let j = -2; j < 40; j++) for (const right of [0, 1]) {
      const a = k + right, e = k + 1 - right, za = node(a, j), ze = za + o.v / 2, tm = ((2 * a + e) / 3) * o.cw
      if (za + o.v < z0 + 0.02 || ze > top(e * o.cw) + o.v / 2 - 0.02 || za > top(a * o.cw) - 0.02 || ze > top(tm) + 0.3) continue
      let r: P2[] = [[a * o.cw, za], [e * o.cw, ze], [a * o.cw, za + o.v]] // cut off at the sill
      r = r.flatMap((u, i): P2[] => { const n = r[(i + 1) % 3], x = (): P2 => [u[0] + ((n[0] - u[0]) * (z0 - u[1])) / (n[1] - u[1]), z0]; return u[1] >= z0 ? (n[1] < z0 - 1e-6 && u[1] > z0 ? [u, x()] : [u]) : n[1] > z0 + 1e-6 ? [x()] : [] })
      const p = o.tint?.(tm, ze) ?? glass, w3 = r.map(([t, z]) => pt(q.f, q.at(t), z, o.back))
      if (q.at(e * o.cw) < q.at(a * o.cw)) w3.reverse()
      for (let i = 1; i + 1 < w3.length; i++) p.tri(w3[0], w3[i], w3[i + 1])
    }
  }
  const tint = (g: number) => (t: number, z: number) => {
    const u = Math.sin(t * 1.3 + g) + Math.sin(z * 1.7 - t * 0.5 + g * 2) + Math.sin(z * 0.8 + t * 5.1) * 0.7
    return u > 0.85 ? blue : u < -1.15 ? rust : glass
  }
  const grid = { cw: CW, v: V, zn: Z0, back: -0.1, skip: 6 }
  const bar = 0.15

  // ---- the three walls
  for (const [q, g] of [[S, 0], [N, 2.1]] as [Side, number][]) {
    lattice(q, 0, BAY, Z0 + LEG, WEST - BEAM, M, bar, { ...grid, tint: tint(g) })
    lattice(q, BAY, L, Z0, WEST - BEAM, M, bar, { ...grid, tint: tint(g) })
    const beam: P2[] = [[0, WEST - BEAM], [L, topAt(L) - BEAM], [L, topAt(L) - 0.04], [0, WEST - 0.04]].map(([t, z]): P2 => [q.at(t), z])
    plate(steel, q.f, beam, 0.12, -0.3)
    const [a, b] = [q.at(BAY), q.at(L)].sort((x, y) => x - y); box(brown, q.f, a, b, B + 0.1, Z0, 0.04, -0.3)
    const [c, e] = [q.at(0), q.at(BAY)].sort((x, y) => x - y); box(steel, q.f, c, e, Z0 + LEG - 0.15, Z0 + LEG + 0.16, 0.12, -0.3)
    for (let k = 0; k < 5; k++) for (let i = 0; i < (k ? k + 2 : 1); i++) { // struts
      const z = WEST - BEAM + LEG * k - i * LEG, l = k * BAY, r = l + BAY
      strip(steel, q, i % 2 ? [r, z] : [l, z], i % 2 ? [l, z - LEG] : [r, z - LEG], 0.3, 0.08, -0.05)
    }
  }
  lattice(W, 0, L, Z0, WEST - BEAM, 0, bar, { ...grid, tint: tint(4) })
  box(steel, W.f, -L / 2, L / 2, WEST - BEAM, WEST - 0.04, 0.12, -0.3); box(brown, W.f, -L / 2, L / 2, B + 0.1, Z0, 0.04, -0.3)
  // posts: I-sections, and one strong post on each corner
  for (const q of [S, N, W]) for (let k = 1; k < 5; k++) {
    const s = q.at(k * BAY), z = q === W ? WEST - 0.08 : topAt(k * BAY) - 0.08
    if (detail) { box(steel, q.f, s - 0.16, s + 0.16, B, z, 0.46, 0.41); box(steel, q.f, s - 0.04, s + 0.04, B, z, 0.42, 0); box(steel, q.f, s - 0.16, s + 0.16, B, z, 0.16, -0.25) }
    else box(steel, q.f, s - 0.15, s + 0.15, B, z, 0.46, -0.25)
  }
  const corner = (f: Face, s: number, g: Face, r: number, z: number) => { // between the end of one wall and the start of the next
    const p = (h: Face, x: number, d: number): P2 => { const v = pt(h, x, 0, d); return [v[0], v[1]] }
    const e = z > 10 ? 0.4 : 0.3, k = Math.tan(Math.PI / 3) * e // how far the outer edges run on to meet
    const o: P2[] = [p(f, s - 0.25, -0.25), p(f, s - 0.25, e), p(f, s + k, e), p(g, r + 0.25, e), p(g, r + 0.25, -0.25)]
    solid(steel, [B, z].map((h) => o.map(([x, y]): V3 => [x, y, h])))
  }
  corner(S.f, L / 2, N.f, -L / 2, topAt(L) - 0.1); corner(N.f, L / 2, W.f, -L / 2, WEST - 0.06); corner(W.f, L / 2, S.f, -L / 2, WEST - 0.06)

  // ---- entrance bay on the south side: four pale panels, a double door
  { const w = (BAY - 0.4) / 6, z1 = Z0 + LEG - 0.1
    for (let i = 0; i < 6; i++) {
      const a = S.at(0.32) + i * w, door = i === 2 || i === 3
      if (door) plate(brown, S.f, rect(a, a + w, B + 0.2, z1), -0.08, -0.35)
      else plate(steel, S.f, rect(a, a + w, B + 0.2, z1), 0.02, -0.35, detail ? [{ ring: rect(a + 0.05, a + w - 0.05, 0.66, 0.92), depth: 0, back: brown }] : [])
      if (detail && i) box(steel, S.f, a - 0.06, a + 0.06, B + 0.1, z1, i === 3 ? -0.02 : 0.08, -0.15)
      if (detail && door) box(steel, S.f, i === 2 ? a + w - 0.14 : a + 0.1, i === 2 ? a + w - 0.1 : a + 0.14, 0.95, 1.3, -0.01, -0.13)
    }
  }

  // ---- roof and cross
  { const o = 0.2, k = Math.sqrt(3) * o, z = ([x, y]: P2): V3 => [x, y, roofAt(x)]
    slab(steel, [z([C1[0] - o, C1[1] - k]), z([XT + 2 * o, CY]), z([C2[0] - o, C2[1] + k])], 0.3)
    for (let i = 1; i < 5; i++) { const x = XW + (i * BAY) * Math.cos(Math.PI / 6), h = ((XT - x) / (XT - XW)) * (L / 2), g = roofAt(x), m = M / Math.cos(Math.PI / 6), u = 0.07
      profile(steel, face(x, CY, 1, 0), -h - 0.05, h + 0.05, [[-u, g - u * m - 0.05], [u, g + u * m - 0.05], [u, g + u * m + 0.06], [-u, g - u * m + 0.06]]) }
    const f = face(XT - 0.1, CY, 1, 0), t = roofAt(XT)
    box(brown, f, -0.05, 0.05, t - 0.3, t + 1.05, 0.05, -0.05); box(brown, f, -0.26, 0.26, t + 0.66, t + 0.76, 0.045, -0.045) }

  // ---- the parish hall
  { const b = (17.2 * Math.PI) / 180, m = ([x, y]: P2): P2 => [x * Math.cos(b) - y * Math.sin(b), x * Math.sin(b) + y * Math.cos(b)]
    const P = ([[-1.52, 8.8], [3.86, 26.96], [-11.36, 31.54], [-16.06, 15.92], [-5.45, 13.01]] as P2[]).map(m), H = 3.6, F = 0.45
    for (const i of [1, 2, 3]) { const f = faceAB(P[i], P[i + 1]), h = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) / 2; wall(brown, f, rect(-h, h, B, H - 0.2)) }
    const l = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), f0 = faceAB(P[0], P[1]), f = face(...([pt(f0, -l / 2, 0)[0], pt(f0, -l / 2, 0)[1]] as P2), f0.n[0], f0.n[1]) // s from the church northwards
    const q: Side = { f, at: (t) => t }, a = 13.35, p = 0.55, z1 = H - F, cw = (l - 0.5 - a - p) / 7
    // glazed foyer
    wall(glass, f, rect(-0.3, a, 0.1, z1), [], -0.3); box(brown, f, -0.3, a, B + 0.15, 0.12, -0.2, -0.4)
    for (let i = 0; i <= 9; i++) { const s = 0.65 + (i * (a - 0.72)) / 9; box(brown, f, s - 0.07, s + 0.07, 0, z1 + 0.02, -0.12, -0.35) }
    if (detail) for (let i = 0; i < 9; i++) { const s = 0.65 + (i * (a - 0.72)) / 9, e = s + (a - 0.72) / 9; box(brown, f, s, e, i === 6 ? 2.15 : 1, i === 6 ? 2.25 : 1.08, -0.2, -0.35) }
    // piers and lattice window
    box(brown, f, a, a + p, B, z1 + 0.05, 0.08, -0.5); box(brown, f, l - 0.5, l, B, z1 + 0.05, 0.08, -0.5)
    const at: Side = { f, at: (t) => a + p + t }, w = cw * 7
    box(white, f, a + p - 0.05, a + p + w + 0.05, B + 0.1, 0.45, -0.02, -0.5)
    lattice(at, 0, w, 0.45, z1 - 0.12, 0, 0.12, { cw, v: 0.62, zn: 0.45, back: -0.1 })
    box(white, f, a + p - 0.05, a + p + w + 0.05, z1 - 0.14, z1 + 0.12, 0.01, -0.3)
    // flat roof
    const c: P2 = [P.reduce((s, v) => s + v[0], 0) / 5, P.reduce((s, v) => s + v[1], 0) / 5]
    const out = [0, 1, 2, 3].map((i): P2 => { const d = Math.hypot(P[i][0] - c[0], P[i][1] - c[1]); return [P[i][0] + ((P[i][0] - c[0]) * 0.45) / d, P[i][1] + ((P[i][1] - c[1]) * 0.45) / d] })
    const e = pt(faceAB(P[3], P[4]), Math.hypot(P[4][0] - P[3][0], P[4][1] - P[3][1]) / 2, 0, 0.3); out.push([e[0], e[1]])
    for (const [x, y, d] of [[-8.1, 18.3, 0.5], [-5.4, 19.5, 0.5], [-6.3, 25, 0.35]]) { const [u, v] = m([x, y]); solid(steel, [H - 0.1, H + 0.32].map((z): V3[] => [[u - d, v - d, z], [u + d, v - d, z], [u + d, v + d, z], [u - d, v + d, z]])) } // skylights
    solid(brown, [H - 0.1, H + 0.05].map((z) => out.map(([x, y]): V3 => [c[0] + (x - c[0]) * 0.96, c[1] + (y - c[1]) * 0.96, z]))) // dark roofing
    solid(steel, [H - F, H].map((z) => out.map(([x, y]): V3 => [x, y, z]))) }

  const parts = [
    { part: white, material: finish('unikirche-lattice', 0xe9e8e2) },
    { part: steel, material: finish('unikirche-steel', 0xb4b7b5) },
    { part: glass, material: PALETTE.window },
    { part: blue, material: { ...PALETTE.window, name: 'window-blue', color: 0x4350a6 } },
    { part: rust, material: { ...PALETTE.window, name: 'window-rust', color: 0x7d5a4e } },
    { part: brown, material: finish('unikirche-brown', 0x5f473f) },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= B
  finishModel('kiel-universitaetskirche', detail, parts, detail ? 40_000 : 5_000, detail ? 1_490_000 : 245_000)
}

if (import.meta.main) { build(false); build(true) }
