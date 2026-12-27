/**
 * Markthalle Stuttgart: covered market by Martin Elsaesser, 1911-14, with
 * offices, arcades and a glazed hall inside the block, beside the Altes Schloss.
 *
 *   bun generators/stuttgart-markthalle.ts
 *     -> models/stuttgart-markthalle.glb and .detail.glb
 *
 * Frame: anchor 9.179321, 48.776144, bearing 24.25: y (model north) points to the
 * Altes Schloss, x runs along Dorotheenstrasse to the east. Heights h are metres
 * above 244.39 m a.s.l., the lowest ground of the survey; LIFT turns them into y.
 * The street stands at h 1.4 in the north, 1.7 in the west and 0.4 in the
 * south-east. Walls with openings come from makeKit in
 * generators/stuttgart-altes-schloss.ts.
 *
 * Sources
 * - OSM (ODbL): way/9725108, with the notches of its piers.
 * - DOM1, DGM1, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *   Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Market Hall Stuttgart, 2024.jpg", Szczecinolog, CC BY-SA 4.0
 *   "Stuttgart, Markthalle.jpg", Landesstelle, CC BY-SA 3.0
 *   "Stuttgart Markhalle.jpg", MSeses, CC BY-SA 3.0
 *   "Markthalle Stuttgart 2016.jpg", MSeses, CC BY-SA 4.0
 *   "Landappbw 932041 1822 Geschäftshaus Markthalle Stuttgart.jpg", Till Spiegel, CC0
 *   "Stuttgart Markthalle 397.jpg", GFreihalter, CC BY-SA 4.0
 *   "Stuttgart Markthalle 399.jpg", GFreihalter, CC BY-SA 4.0
 *   "Stuttgart Markthalle01.JPG", Joachim Köhler, CC BY-SA 3.0
 *   "Markthalle Stuttgart.JPG", Christoph Hoffmann, CC BY-SA 2.0 de
 *   "Markthalle Stiftskirche Stuttgart.jpg", MSeses, CC BY-SA 3.0
 *   "Landappbw 502823 1822 Markthalle und Dorotheenquartier Stuttgart.jpg", Martin Hahn, CC0
 *   "Stuttgart Markthalle.jpg", Photo: Andreas Praefcke, CC BY 3.0
 *   "Stuttgart Markthalle 404.jpg", GFreihalter, CC BY-SA 4.0
 *   "Stuttgart Markthalle 398.jpg", GFreihalter, CC BY-SA 4.0
 *
 * Measured: the plan (OSM); hall ridge 26, its tiled foot and glass edge, light
 * wells 14.2, north ridge 21.9, main eaves 17.4, terrace 6.6, lean-to 14 to 14.7,
 * parapet 16.3, south eaves 9.8 and ridge 13.7, round tower 16.5 (DOM1); the
 * 5.06 m frames of the hall, ventilators, dormers, chimneys (DOP20). The arcade
 * has eleven bays between the pavilions on the same frames, as the photos show.
 * From photos: storeys, windows, arches, cornices, turrets, portals, colours.
 * Estimated: depth of the arcade passage, its back walls and doors, the iron
 * crowns, the clerestory windows in the light wells, piers on the west side.
 * Not seen in any photo: most of the slanting front on Sporerstrasse (it repeats
 * the bays of the south front, its piers are in OSM), the ground floor in the
 * west and what lies under the bridge to the next house, which ends in a cut.
 * Simplified: the frescoes are plain tone panels, the carved
 * stonework over the terrace and the beasts on the portals plain blocks; sheet
 * metal shares the stone's grey, the round tower's dark tiles the red-brown.
 * Left out: lettering, flags, plants and tables, awnings, rain pipes, green
 * shutters, the raised cafe terrace. No photo shows floodlighting: none is set.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, type Hole, type P2 } from './stuttgart-altes-schloss'

const LIFT = 0.05, FOOT = -LIFT
const G = 5.06, gx = (k: number) => -24.8 + G * k // the concrete frames of the hall, 5.06 m apart
const N0 = 19.5, N1 = 24, E0 = 38, E1 = 41.9, S1 = -24.4, S0 = -17.4, SE = -13.1, W1 = -41.7, W0 = -35.9
const EV = 17.4, SP = 3.0, CEIL = 5.9 // main eaves, arch springing, passage ceiling
const HY = -4.55, HR = 26, HS = 0.94, HE = 0.74 // hall: axis, ridge, side and end pitch

function build(detail: boolean) {
  const wall = new Part(), stone = new Part(), tile = new Part(), brown = new Part(), glass = new Part(), roofGlass = new Part()
  const K = makeKit(detail, LIFT, { wall, pale: brown, glass })
  const { P, dist, on, face, flat, band, block, arch, ring, panel, turned, roof, slabV, shed } = K

  // ---- pieces
  const win = (s: number, h0: number, h1: number, w: number, lights = 3): Hole => ({ s, w, h0, h1, d: 0.2, lights: detail ? lights : 1, cross: true, barPart: brown })
  /** A wall with openings; windows of several lights get slim bars. */
  const facade = (a: P2, b: P2, h0: number, h1: number, os: Hole[] = [], part = wall) => {
    K.facade(a, b, h0, h1, os.map((o): Hole => ({ ...o, lights: 1 })), part)
    if (detail) for (const o of os) { const L = o.lights ?? 1, D = o.d ?? 0.28, top = o.h1 - (o.head && o.head !== 'flat' ? (o.rise ?? 0) * 0.45 : 0); for (let k = 1; k < L; k++) { const s = o.s - o.w / 2 + o.w * k / L; block(o.barPart ?? brown, a, b, s - 0.045, s + 0.045, -D, -D + 0.1, o.h0, top, { top: false, bottom: false }) } }
  }
  /** Stone sills under a row of windows, and flat stone lintels where asked. */
  const sills = (a: P2, b: P2, ws: Hole[]) => { if (detail) for (const o of ws) block(stone, a, b, o.s - o.w / 2 - 0.12, o.s + o.w / 2 + 0.12, 0, 0.14, o.h0 - 0.2, o.h0, {}) }
  const wins = (a: P2, b: P2, h0: number, h1: number, ws: Hole[]) => { facade(a, b, h0, h1, ws); sills(a, b, ws) }
  /** A cornice on little brackets. */
  const cornice = (path: P2[], h: number, d = 0.45, pitch = 0.7) => {
    band(stone, path, d, 0, h, h + 0.16, { inner: false })
    if (detail) for (let i = 0; i < path.length - 1; i++) { const l = dist(path[i], path[i + 1]), n = Math.round(l / pitch); if (l < 1) continue; for (let k = 0; k < n; k++) block(brown, path[i], path[i + 1], l * (k + 0.5) / n - 0.09, l * (k + 0.5) / n + 0.09, 0, d - 0.1, h - 0.2, h, { top: false }) }
  }
  const string = (path: P2[], h: number, d = 0.1, t = 0.18) => { if (detail) band(stone, path, d, 0, h, h + t, { inner: false }) }
  /** A run of pointed arches on stone piers, open to a passage t deep behind the wall. */
  const arcade = (a: P2, b: P2, os: Hole[], top: number, t = 0.9, o: { end0?: boolean; end1?: boolean } = {}) => {
    const l = dist(a, b), c = on(a, b), up = os.map((x): Hole => ({ ...x, h0: SP, head: 'point', rise: x.h1 - SP, through: true }))
    facade(a, b, SP, top, up)
    facade(c(l, -t), c(0, -t), SP, CEIL, up.map((x): Hole => ({ ...x, s: l - x.s })))
    for (const x of up) {
      const q = arch(x, detail ? (x.w > 3 ? 12 : 8) : x.w > 3 ? 8 : 4)
      for (let i = 0; i < q.length - 1; i++) wall.quad(P(c(q[i][0], 0), q[i][1]), P(c(q[i + 1][0], 0), q[i + 1][1]), P(c(q[i + 1][0], -t), q[i + 1][1]), P(c(q[i][0], -t), q[i][1]))
    }
    const e = [0, ...os.flatMap((x) => [x.s - x.w / 2, x.s + x.w / 2]), l]
    for (let i = 0; i < e.length; i += 2) {
      const p0 = i === 0 && !o.end0 ? e[0] : e[i], p1 = e[i + 1]
      if (p1 - p0 < 0.02) continue
      block(stone, a, b, p0, p1, -t, 0.08, FOOT, SP, { back: true, bottom: false })
    }
  }

  // ---- the passage behind the arcades: back walls, ceiling
  const NB: P2[] = [[E0, N0], [W0, N0]]
  { const os: Hole[] = []; for (let k = -2; k < 13; k++) { const s = E0 - (gx(k) + G / 2); if (s < 1.6 || s > E0 - W0 - 1.6) continue
      const d = k === 1 || k === 9 || k === 11
      os.push(d ? { s, w: 2.3, h0: 1.65, h1: 4.4, fill: brown, d: 0.3, lights: detail ? 3 : 1, barPart: stone } : { s, w: 2.7, h0: 2.3, h1: 4.8, head: 'seg', rise: 0.5, d: 0.25, lights: detail ? 4 : 1, barPart: brown }) }
    facade(NB[0], NB[1], FOOT, CEIL, os, stone) }
  { const a: P2 = [E0, SE], b: P2 = [E0, N0]; facade(a, b, FOOT, CEIL, [-7.3, -2.8, 1.8, 6.4, 11, 15.4].map((y: number, i: number): Hole => i === 2 || i === 4 ? { s: y - SE, w: 2.2, h0: 1.45, h1: 4.3, fill: brown, d: 0.3, lights: detail ? 3 : 1, barPart: stone } : { s: y - SE, w: 2.4, h0: 2.2, h1: 4.7, head: 'seg', rise: 0.5, d: 0.25, lights: detail ? 3 : 1, barPart: brown }), stone) }
  face(stone, [38.9, SE], [E0, SE], FOOT, CEIL)
  flat(stone, [[W0, N0], [E0, N0], [E0, SE], [38.9, SE], [38.9, SE + 0.9], [E1 - 0.9, SE + 0.9], [E1 - 0.9, N1 - 0.9], [W0 + 0.9, N1 - 0.9], [W0 + 0.9, N0]], CEIL, false)

  // ---- north front, along Dorotheenstrasse
  const px = gx(11), pw = gx(0), av = (x: number, w: number, h1: number): Hole => ({ s: x, w, h0: SP, h1 }), TF = 6.6, PE = 13.95
  { // the terrace over the arcade: nine open bays and two stone portals
    const a: P2 = [px, N1], b: P2 = [pw, N1], l = px - pw, bay = (i: number) => G * (i + 0.5)
    arcade(a, b, Array.from({ length: 11 }, (_: unknown, i: number) => av(bay(i), i === 1 || i === 9 ? 3.0 : 3.5, i === 1 || i === 9 ? 5.0 : 5.4)), TF + 0.3)
    band(stone, [a, b], 0.08, -0.35, TF + 0.3, TF + 0.5)
    face(wall, [pw, N1 - 0.35], [px, N1 - 0.35], TF, TF + 0.3)
    flat(stone, [[pw, N0], [px, N0], [px, N1 - 0.3], [pw, N1 - 0.3]], TF)
    if (detail) for (const [u, v] of [[0, bay(1) - 2.95], [bay(1) - 1.85, bay(1) + 1.85], [bay(1) + 2.95, bay(9) - 2.95], [bay(9) - 1.85, bay(9) + 1.85], [bay(9) + 2.95, l]] as [number, number][]) { band(brown, [on(a, b)(u), on(a, b)(v)], -0.12, -0.18, TF + 1.15, TF + 1.22); for (let s = u + 0.3; s < v - 0.15; s += 0.62) block(brown, a, b, s - 0.025, s + 0.025, -0.175, -0.125, TF + 0.48, TF + 1.16, { back: true, top: false, bottom: false }) }
    for (const i of [1, 9]) {
      const s = bay(i), prof = arch({ s, w: 3.0, h0: SP, h1: 5.0, head: 'point', rise: 2.0 }, detail ? 8 : 4)
      // front slab with the arch cut out of its foot
      slabV(stone, a, b, [[s + 1.5, FOOT], [s + 2.1, FOOT], [s + 2.1, TF + 0.62], [s - 2.1, TF + 0.62], [s - 2.1, FOOT], [s - 1.5, FOOT], ...prof.slice().reverse()], 0, 0.45)
      if (detail) { ring(stone, on(a, b)(0, 0.45), on(a, b)(l, 0.45), { s, w: 3.0, h0: FOOT, h1: 5.0, head: 'point', rise: 2.0, fill: stone }, 0.28, 0.16)
        for (const e of [-1.45, -0.9, 0.9, 1.45]) block(stone, a, b, s + e - 0.13, s + e + 0.13, 0.45, 0.62, 5.35, 6.4) }
      band(stone, [on(a, b)(s - 2.1), on(a, b)(s + 2.1)], 0.7, 0.35, TF + 0.35, TF + 0.62, {})
      for (const e of [-2.4, 2.4]) { const c = on(a, b)(s + e, 0.3), n = detail ? 8 : 6 // the post, and the stone beast on it as a plain rounded lump
        turned(stone, c, [[0.52, FOOT], [0.46, TF + 0.9], [0.6, TF + 1.0], [0.6, TF + 1.2]], n, { smooth: false, cap: true, phase: Math.PI / n })
        turned(stone, c, [[0.36, TF + 1.2], [0.42, TF + 1.6], [0.26, TF + 2.0], [0, TF + 2.15]], 6) }
    }
    // main wall over the terrace, one window to a frame
    const m0: P2 = [px, N0], m1: P2 = [pw, N0], W = (i: number) => bay(i)
    const ws: Hole[] = []; for (let i = 0; i < 11; i++) ws.push(win(W(i), TF + 0.75, 9.7, 2.3), win(W(i), 11.0, 13.0, 2.3))
    wins(m0, m1, TF, PE, ws)
    string([m0, m1], 10.35)
    if (detail) for (let i = 2; i < 9; i++) block(stone, m0, m1, W(i) - 1.0, W(i) + 1.0, 0, 0.12, 9.72, 10.36, { top: false }) // carved panels, plain here
    cornice([m0, m1], PE - 0.05)
  }
  for (const e of [1, -1]) { // the pavilions with their painted panels: e = 1 east
    const a: P2 = e > 0 ? [E1, N1] : [pw, N1], b: P2 = e > 0 ? [px, N1] : [W0, N1], l = dist(a, b), c = on(a, b), Q = (s: number) => e > 0 ? s : l - s
    const A1 = Q(3.0), A2 = Q(8.1), L = [A1, A2].sort((x: number, y: number) => x - y)
    arcade(a, b, L.map((s: number) => av(s, 3.8, 5.5)), 6.95)
    // the short sides: one arch out of the passage, painted panels over it
    const sa: P2 = e > 0 ? [E1, N0] : [W0, N1], sb: P2 = e > 0 ? [E1, N1] : [W0, N0]
    arcade(sa, sb, [av(e > 0 ? 2.35 : 2.15, 2.6, 5.2)], 6.95)
    const path: P2[] = e > 0 ? [sa, a, b] : [a, b, sb]
    band(stone, path, 0.2, 0, 6.95, 7.2, { inner: false })
    const ws = L.flatMap((s: number): Hole[] => [win(s, 7.75, 9.9, 2.3, 4), win(s, 11.25, 13.2, 2.4, 4)])
    facade(a, b, 6.95, PE, ws)
    face(wall, sa, sb, 6.95, PE)
    const inner: [P2, P2] = e > 0 ? [[px, N1], [px, N0]] : [[pw, N0], [pw, N1]]; face(wall, inner[0], inner[1], TF, PE + 0.2); face(stone, e > 0 ? [px, N1 + 0.7] : inner[1], e > 0 ? inner[0] : [pw, N1 + 0.7], PE + 0.1, PE + 0.2)
    // stone bays round the lower windows, painted fields between them, red ones above
    const D = 0.07, slab = (p: Part, x: P2, y: P2, s0: number, s1: number, h0: number, h1: number, d = D) => block(p, x, y, s0, s1, 0, d, h0, h1, {})
    for (const s of L) { if (detail) { slab(stone, a, b, s - 1.55, s - 1.15, 7.2, 10.75, 0.12); slab(stone, a, b, s + 1.15, s + 1.55, 7.2, 10.75, 0.12); slab(stone, a, b, s - 1.15, s + 1.15, 9.9, 10.75, 0.12); slab(stone, a, b, s - 1.15, s + 1.15, 7.2, 7.75, 0.12); slab(stone, a, b, s - 0.25, s + 0.25, 10.15, 10.7, 0.24) } }
    const f: [number, number][] = [[0.12, L[0] - 1.6], [L[0] + 1.6, L[1] - 1.6], [L[1] + 1.6, l - 0.12]]
    for (const [s0, s1] of f) { if (s1 - s0 < 0.2) continue; slab(tile, a, b, s0, s1, 7.25, 10.7); slab(brown, a, b, s0, s1, 11.0, 13.25)
      if (detail) { const m = (s0 + s1) / 2, r = Math.min(0.62, (s1 - s0) / 2 - 0.15); const pr: [number, number][] = [[m, 11.4], [m + r, 12.12], [m, 12.85], [m - r, 12.12]]; slabV(tile, a, b, pr, 0, 0.13) } }
    { const l2 = 4.5, s0 = e > 0 ? 1.95 : 0.15, s1 = e > 0 ? l2 - 0.12 : 4.3; slab(tile, sa, sb, s0, s1, 7.25, 10.7); slab(brown, sa, sb, s0, s1, 11.0, 13.25) }
    string(path, 10.76, 0.16, 0.2)
    cornice(path, PE, 0.7, 0.62)
    const deck: P2[] = e > 0 ? [[px, N0], [E1 + 0.7, N0], [E1 + 0.7, N1 + 0.7], [px, N1 + 0.7]] : [[W0 - 0.7, N0], [pw, N0], [pw, N1 + 0.7], [W0 - 0.7, N1 + 0.7]]
    flat(stone, deck, PE + 0.2); band(stone, [...deck].reverse().slice(0, 3).reverse(), 0, -0.05, PE + 0.2, PE + 0.2 + 1e-3, { top: false, bottom: false })
    for (const s of L) { // the two vaulted gables, sheet metal over plaster
      const n = detail ? 14 : 6, R = 2.45, rise = 2.25, pr: [number, number][] = [[s - R, PE + 0.15], [s + R, PE + 0.15]]
      for (let i = 1; i < n; i++) { const u = 1 - 2 * i / n; pr.push([s + R * u, PE + 0.2 + rise * (1 - Math.abs(u) ** 1.35)]) }
      slabV(wall, a, b, pr, -4.4, -0.1, stone)
      const oc: Hole = { s, w: 0.75, h0: PE + 0.75, h1: PE + 1.5, head: 'oval' }, u = c(0, -0.1), v = c(l, -0.1)
      panel(glass, u, v, oc, detail ? 6 : 4, 0.06); if (detail) ring(stone, u, v, oc, 0.14, 0.12)
    }
  }

  // ---- east front, on Muenzstrasse, and its south end
  const ey = [-7.3, -2.8, 1.8, 6.4, 11, 15.4], ew = (i: number) => i === 0 || i === 5 ? 1.3 : 2.3
  { const a: P2 = [E1, SE], b: P2 = [E1, N0], ws: Hole[] = []
    arcade(a, b, ey.map((y: number, i: number) => av(y - SE, i === 0 || i === 5 ? 2.8 : 3.3, i === 0 || i === 5 ? 5.0 : 5.2)), CEIL + 0.1)
    ey.forEach((y: number, i: number) => ws.push(win(y - SE, 7.5, 9.6, ew(i), i % 5 ? 3 : 2), win(y - SE, 11.0, 13.0, ew(i), i % 5 ? 3 : 2)))
    wins(a, b, CEIL + 0.1, PE, ws); string([a, b], 10.35)
    const s0: P2 = [38.9, SE]
    arcade(s0, a, [av(1.2, 2.1, 5.0)], CEIL + 0.1)
    face(wall, s0, a, CEIL + 0.1, PE)
    cornice([[E0 - 4.5, SE], a, b], PE - 0.05)
    face(wall, [33.7, SE], s0, 8, PE)
  }
  // ---- the top storey, all round the ring, and its eaves
  { const a: P2 = [33.7, SE], b: P2 = [E1, SE], c: P2 = [E1, N0], d: P2 = [W0, N0], e: P2 = [W0, -17.6]
    wins(a, b, PE, EV, [win(1.6, 15.0, 16.6, 2.7, 4), win(4.9, 15.0, 16.6, 2.6, 4)])
    wins(b, c, PE, EV, ey.map((y: number, i: number) => win(y - SE, 14.85, 16.7, i % 5 ? 2.2 : 1.3, i % 5 ? 3 : 2)))
    wins(c, d, PE, EV, Array.from({ length: 11 }, (_: unknown, i: number) => win(E1 - gx(10 - i) - G / 2, 14.75, 16.7, 2.3)))
    wins(d, e, 13.4, EV, [-14.6, -10.9, -7.2, -3.5, 0.2, 3.9, 7.6, 11.3, 14.6].map((y: number) => win(N0 - y, 15.1, 16.6, i14(y), 4)))
    wins(e, [-29.9, -17.6], 9.5, EV, [win(3, 14.9, 16.5, 2.2)])
    if (detail) for (const [p, q] of [[a, b], [b, c], [c, d]] as [P2, P2][]) { const l = dist(p, q), n = Math.round(l / 0.9); for (let k = 0; k < n; k++) block(brown, p, q, l * (k + 0.5) / n - 0.08, l * (k + 0.5) / n + 0.08, 0, 0.6, EV - 0.42, EV - 0.2, { top: false }) }
  }

  // ---- roofs of the ring. Outer planes: west and east rise 0.74, north 0.6; inner eaves over the light wells
  const XW = -36.7, XE = 42.7, YN = 20.4, YS = -18.3, YES = -13.9, NR = 21.9, NRY = 12.9
  const wR = -33.05, wH = EV + (wR - XW) * HE, eH = 20.9, eR = XE - (eH - EV) / HE, NRW = XW + (NR - EV) / HE, NRE = XE - (NR - EV) / HE
  { const NWh: V3 = [XW, YN, EV], NEh: V3 = [XE, YN, EV], rw: V3 = [NRW, NRY, NR], re: V3 = [NRE, NRY, NR]
    const wi = wR + (wH - EV) / HE, ei = eR - (eH - EV) / HE
    const ws: V3 = [wR, YS + (wH - EV) / HE, wH], es: V3 = [eR, YES + (eH - EV) / HE, eH]
    roof(tile, [
      [NEh, NWh, rw, re], // north slope
      [NWh, [XW, YS, EV], ws, [wR, NRY, wH], rw],
      [[XW, YS, EV], [wi, YS, EV], ws], [[wi, YS, EV], [wi, NRY, EV], [wR, NRY, wH], ws],
      [[XE, YES, EV], NEh, re, [eR, NRY, eH], es],
      [[ei, YES, EV], [XE, YES, EV], es], [[ei, NRY, EV], [ei, YES, EV], es, [eR, NRY, eH]],
    ], [[[ei, NRY, EV], [ei, YES, EV], [XE, YES, EV], NEh, NWh, [XW, YS, EV], [wi, YS, EV], [wi, NRY, EV]]], 0.2, 0.85)
    // behind the ridge: a step, then the low sheet-metal deck down to the light well
    face(tile, [NRW, NRY], [NRE, NRY], 17, NR)
    tile.quad(P([wR, NRY], 17), P([NRW, NRY], 17), P([NRW, NRY], NR), P([wR, NRY], wH)); tile.quad(P([NRE, NRY], 17), P([eR, NRY], 17), P([eR, NRY], eH), P([NRE, NRY], NR))
    const dk = 21.15, d1 = 20.5, dy = 7.3, x0 = -30.6, x1 = 33.4
    roof(stone, [[[x0, dy, d1], [x1, dy, d1], [x1, NRY, dk], [x0, NRY, dk]]], [[[x0, dy, d1], [x1, dy, d1]]], 0.2, 0.35, true)
    for (const [x, u, v] of [[x0, NRY, dy + 0.35], [x1, dy + 0.35, NRY]] as V3[]) { const z = (y: number) => d1 + (y - dy) * (dk - d1) / (NRY - dy); wall.quad(P([x, u], 16), P([x, v], 16), P([x, v], z(v)), P([x, u], z(u))) }
    // the wing's wall to the well
    const a: P2 = [x0, dy + 0.35], b: P2 = [x1, dy + 0.35]
    facade(a, b, 14.2, d1 - 0.2, Array.from({ length: 12 }, (_: unknown, k: number) => win(gx(k) - G / 2 - x0, 17.2, 18.7, 2.2)))
    // the inner walls of the west and east wings, under the hall's ends
    face(wall, [wi - 0.5, -17.6], [wi - 0.5, NRY], 12, EV - 0.2); face(wall, [ei + 0.5, NRY], [ei + 0.5, YES + 0.8], 13, EV - 0.2)
    // dormers and skylights
    for (const [k, x] of [-22.6, -12.5, -2.25, 7.9, 17.9, 28.4].entries()) {
      const y = 18.7, h = EV + (YN - y) * 0.6; shed(stone, [x, y], h, [0, 1], 2.1, 1.15, 0.6, { back: 0.12, cheek: brown })
      if (k < 5) { const sx = x + 5, q = (dx: number, yy: number): V3 => P([sx + dx, yy], EV + (YN - yy) * 0.6 + 0.09); glass.quad(q(0.8, 18.6), q(-0.8, 18.6), q(-0.8, 16.9), q(0.8, 16.9)) }
    }
    shed(stone, [-35.2, 13.6], EV + (-35.2 - XW) * HE, [-1, 0], 2.4, 1.2, HE, { back: 0.12, cheek: brown })
    for (const y of [-6, 6]) { const q = (x: number, dy: number): V3 => P([x, y + dy], EV + (XE - x) * HE + 0.09); glass.quad(q(41.2, -0.7), q(41.2, 0.7), q(39.7, 0.7), q(39.7, -0.7)) }
  }

  // ---- the hall: one hipped roof, tiled at its foot and glazed above, between two light wells
  { const y0 = HY - (HR - 17.2) / HS, y1 = HY + (HR - 17.2) / HS, gh = 20.35, gy = (HR - gh) / HS, r0 = XW + (HR - EV) / HE, r1 = XE - (HR - EV) / HE
    const gw = XW + (gh - EV) / HE, ge = XE - (gh - EV) / HE
    const L0: V3 = [gw, HY - gy, gh], L3: V3 = [gw, HY + gy, gh], R0: V3 = [r0, HY, HR], R1: V3 = [r1, HY, HR], x0 = -30, x1 = 33.8
    const eh = (x: number) => x < 0 ? EV + (x - XW) * HE : EV + (XE - x) * HE // height of the end planes
    const cut = (x: number, k: number): V3 => [x, HY + k * (HR - eh(x)) / HS, eh(x)] // points on the hips
    const g2 = 21.7, xw = XW + (g2 - EV) / HE, xe = XE - (g2 - EV) / HE, M1: V3 = [eR, HY - gy, gh], M2: V3 = [eR, HY + gy, gh]
    roof(tile, [
      [[wR, y0, 17.2], [34, y0, 17.2], [34, HY - gy, gh], L0, cut(wR, -1)], [[34, -13, 18.05], [eR, -13, 18.05], M1, [34, HY - gy, gh]], [[eR, y1, 17.2], [wR, y1, 17.2], cut(wR, 1), L3, M2],
      [cut(wR, 1), cut(wR, -1), cut(xw, -1), cut(xw, 1)], [cut(eR, -1), cut(eR, 1), cut(xe, 1), cut(xe, -1)],
    ], [[[wR, y0, 17.2], [34, y0, 17.2]], [[eR, y1, 17.2], [wR, y1, 17.2]]], 0.18, 0.35)
    roof(tile, [[[eR, -13, 18.05], [eR, -9.2, 18.05], [eR, -9.2, eH], cut(eR, -1), M1]]) // cheek where the hall stands clear of the east wing's south hip
    roof(roofGlass, [[L0, M1, cut(eR, -1), R1, R0], [M2, L3, R0, R1, cut(eR, 1)], [cut(xw, 1), cut(xw, -1), R0], [cut(xe, -1), cut(xe, 1), R1]])
    // glazing bars on the frames' lines, and two rails along the slope
    const bar = (a: V3, b: V3, w: number, nz: V3) => { const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t: V3 = [(d[1] * nz[2] - d[2] * nz[1]) / l * w, (d[2] * nz[0] - d[0] * nz[2]) / l * w, (d[0] * nz[1] - d[1] * nz[0]) / l * w], o = 0.09
      const V = (p: V3, s: number, k: number): V3 => [p[0] + t[0] * s + nz[0] * k, p[1] + t[1] * s + nz[1] * k, p[2] + t[2] * s + nz[2] * k + LIFT]
      stone.quad(V(a, 1, o), V(b, 1, o), V(b, -1, o), V(a, -1, o)); stone.quad(V(a, 1, 0), V(b, 1, 0), V(b, 1, o), V(a, 1, o)); stone.quad(V(b, -1, 0), V(a, -1, 0), V(a, -1, o), V(b, -1, o)) }
    const nl = Math.hypot(HS, 1), ne = Math.hypot(HE, 1)
    if (detail) {
      for (const s of [1, -1]) { const nz: V3 = [0, s * HS / nl, 1 / nl]
        for (let k = 0; k < 23; k++) { const x = gx(k / 2); if (x < r0 || x > r1) continue; bar([x, HY + s * gy, gh], [x, HY, HR], k % 2 ? 0.045 : 0.09, nz) }
        for (const f of [0.34, 0.68]) bar([gw + (r0 - gw) * f, HY + s * gy * (1 - f), gh + (HR - gh) * f], [Math.min(eR, ge + (r1 - ge) * f), HY + s * gy * (1 - f), gh + (HR - gh) * f], 0.045, nz) }
      for (const [gX, rX, s] of [[xw, r0, -1], [xe, r1, 1]] as [number, number, number][]) { const nz: V3 = [s * HE / ne, 0, 1 / ne]; for (const t of [-0.66, -0.33, 0, 0.33, 0.66]) { const f = Math.min(1, 1 - Math.abs(t)); const hy = (HR - g2) / HS * t; bar([gX, HY + hy, g2], [gX + (rX - gX) * f, HY + hy, g2 + (HR - g2) * f], 0.045, nz) } }
      for (const [p, q, s] of [[L0, R0, -1], [L3, R0, 1], [cut(eR, -1), R1, -1], [cut(eR, 1), R1, 1]] as [V3, V3, number][]) bar(p, q, 0.08, [0, s * HS / nl, 1 / nl])
    }
    block(stone, [r0, HY], [r1, HY], 0, r1 - r0, -0.16, 0.16, HR - 0.2, HR + 0.09, { back: true, bottom: false })
    for (const x of [-13.1, 4.1, 19.4]) { const v: [P2, P2] = [[x - 0.65, HY - 0.45], [x + 0.65, HY - 0.45]]; block(stone, v[0], v[1], 0, 1.3, -0.9, 0, HR - 0.6, HR + 0.75, { back: true, bottom: false }); block(stone, v[0], v[1], -0.2, 1.5, -1.1, 0.2, HR + 0.75, HR + 0.95, { back: true }) }
    // clerestory walls, wells and the swept concrete ribs across them
    const cl = Array.from({ length: 12 }, (_: unknown, k: number) => gx(k) - G / 2)
    const a0: P2 = [x0, y0 + 0.35], a1: P2 = [x1, y0 + 0.35], b0: P2 = [x0, y1 - 0.35], b1: P2 = [x1, y1 - 0.35]
    facade(a0, a1, 14.2, 17.02, cl.map((x: number) => win(x - x0, 14.9, 16.4, 3.0, 3))); facade(b1, b0, 14.2, 17.02, cl.map((x: number) => win(x1 - x, 14.9, 16.4, 3.0, 3)).reverse())
    flat(stone, [[x0, y1 - 0.4], [x1, y1 - 0.4], [x1, 7.7], [x0, 7.7]], 14.2); flat(stone, [[x0, S0], [x1, S0], [x1, y0 + 0.4], [x0, y0 + 0.4]], 14.2)
    face(wall, [x1, S0], [x1, SE], 13.3, 14.2); face(wall, [x1, y0 + 0.35], [x1, SE], 14.2, EV)
    for (let k = 0; k < 12; k++) for (const [yh, yo] of [[y0 + 0.35, S0 + 0.2], [y1 - 0.35, 7.75]] as [number, number][]) {
      const w = Math.abs(yo - yh), s = Math.sign(yo - yh), n = detail ? 5 : 2, x = gx(k), pr: [number, number][] = [[0, 14.2], [w, 14.2], [w, 15.1]]
      for (let i = 1; i < n; i++) { const t = i / n; pr.push([w * (1 - t), 15.1 + 1.85 * t * t]) }
      pr.push([0, 16.95])
      const A: P2 = s > 0 ? [x, yh] : [x, yo], B: P2 = s > 0 ? [x, yo] : [x, yh], q = s > 0 ? pr : pr.map(([t, h]): [number, number] => [w - t, h]).reverse()
      slabV(wall, A, B, q, -0.17, 0.17)
    }
  }

  // ---- the low south wing on Sporerplatz: seven bays between stone piers
  const eS = 9.8, sR = 13.65, ps = (sR - eS) / (S0 - (S1 - 0.7))
  /** One bay of the south side: shop or door, arched niche with shuttered window, row of three lights. */
  const bayS = (s: number, g: number, door = false, w = 3.3): Hole[] => [
    { s, w: w - 0.2, h0: g + (door ? 0 : 0.35), h1: 3.35, d: 0.45, fill: door ? brown : undefined, lights: detail ? 3 : 1, barPart: door ? stone : brown },
    { s, w, h0: 4.65, h1: 6.35, head: 'basket', rise: 1.35, d: 0.3, fill: wall, low: false },
    ...[-1, 0, 1].map((e: number): Hole => ({ s: s + e * 0.98, w: 0.72, h0: 7.45, h1: 9.0, d: 0.2 }))]
  const niche = (a: P2, b: P2, ss: number[], p: number[]) => {
    const c = on(a, b), l = dist(a, b)
    for (const s of ss) { const u = c(0, -0.3), v = c(l, -0.3) // window with green shutters in the photos: brown frames here
      if (detail) { block(glass, u, v, s - 0.62, s + 0.62, 0, 0.07, 4.75, 6.12, { bottom: false }); for (const e of [-0.62, 0, 0.62]) block(brown, u, v, s + e - 0.05, s + e + 0.05, 0.07, 0.14, 4.75, 6.12, {}); block(brown, u, v, s - 0.62, s + 0.62, 0.07, 0.12, 5.5, 5.58) }
      else panel(glass, a, b, { s, w: 1.7, h0: 4.7, h1: 6.2 }, 4, 0.06)
      if (detail) block(stone, a, b, s - 1.7, s + 1.7, 0, 0.12, 4.45, 4.65); if (detail) for (let k = 0; k < 4; k++) block(wall, a, b, s - 1.5 + k * 0.8, s - 0.9 + k * 0.8, 0, 0.1, 3.95, 4.2, {}) }
    for (const s of p) { // tapered stone piers with rounded heads
      const w = 0.42, V = (x: number, d: number, h: number): V3 => P(c(s + x, d), h), h = 5.2, t = 0.32
      const f0 = [V(-w, 0, FOOT), V(-w, 0.62, FOOT), V(w, 0.62, FOOT), V(w, 0, FOOT)], f1 = [V(-t, 0, h), V(-t, 0.42, h), V(t, 0.42, h), V(t, 0, h)], f2 = [V(-0.12, 0, h + 0.5), V(-0.12, 0.2, h + 0.5), V(0.12, 0.2, h + 0.5), V(0.12, 0, h + 0.5)]
      for (let i = 0; i < 3; i++) { stone.quad(f0[i], f0[i + 1], f1[i + 1], f1[i]); stone.quad(f1[i], f1[i + 1], f2[i + 1], f2[i]) }
      stone.quad(f2[0], f2[1], f2[2], f2[3])
    }
  }
  const eavesS = (path: P2[]) => { if (detail) for (let i = 0; i < path.length - 1; i++) { const [a, b] = [path[i], path[i + 1]], l = dist(a, b), n = Math.round(l / 0.85); for (let k = 0; k < n; k++) block(brown, a, b, l * (k + 0.5) / n - 0.08, l * (k + 0.5) / n + 0.08, 0, 0.55, eS - 0.4, eS - 0.18, { top: false }) } }
  const dc: P2 = [34.6, -20], dR = 4.35
  { const a: P2 = [0.6, S1], b: P2 = [dc[0], S1], ss = Array.from({ length: 6 }, (_: unknown, i: number) => G * (i + 0.5)), pr = Array.from({ length: 6 }, (_: unknown, i: number) => G * (i + 1) - 0.1)
    const hs = ss.flatMap((s: number, i: number) => bayS(s, 0.58, i === 3))
    hs.push({ s: 31.95, w: 2.4, h0: 4.65, h1: 6.2, head: 'round', d: 0.4, fill: wall, low: false })
    facade(a, b, FOOT, eS - 0.15, hs); niche(a, b, ss, pr); string([a, b], 7.15, 0.09)
    // the slanting wing on Sporerstrasse and its short return
    const p0: P2 = [W0, -21.1], p1: P2 = [-30, -21.1], p2: P2 = [-1.4, -30.3], p3: P2 = [0.6, S1], L = dist(p1, p2), n = 6, q = (L - 0.6) / n
    const s2 = Array.from({ length: n }, (_: unknown, i: number) => 0.3 + q * (i + 0.5)), s3 = Array.from({ length: n }, (_: unknown, i: number) => 0.3 + q * i)
    facade(p0, p1, FOOT, eS - 0.15, [{ s: 3.2, w: 2.6, h0: 1.5, h1: 3.4, d: 0.3 }, ...[-1, 0, 1].map((e: number): Hole => ({ s: 3.2 + e * 0.98, w: 0.72, h0: 7.45, h1: 9.0, d: 0.2 }))])
    facade(p1, p2, FOOT, eS - 0.15, s2.flatMap((s: number, i: number) => bayS(s, 1.0, i === 2))); niche(p1, p2, s2, s3); string([p0, p1, p2, p3], 7.15, 0.09)
    facade(p2, p3, FOOT, eS - 0.15, [win(2, 4.4, 6.2, 1.3, 2), win(4.4, 4.4, 6.2, 1.3, 2), win(2, 7.6, 9.0, 1.2, 2), win(4.4, 7.6, 9.0, 1.2, 2)])
    face(wall, [W0, S0], p0, FOOT, eS - 0.15); wall.quad(P([W0, S0], eS - 0.15), P(p0, eS - 0.15), P(p0, eS + 0.4), P([W0, S0], eS + 2.54))
    eavesS([p0, p1, p2, p3]); eavesS([a, b])
    // roofs: south slope, slanting slope, hip at the return, sheet-metal deck behind the slanting ridge
    const yS = S1 - 0.7, o = K.offset([p0, p1, p2, p3], 0.7), e0: V3 = [-35.95, o[0][1], eS], e1: V3 = [o[1][0], o[1][1], eS], e2: V3 = [o[2][0], o[2][1], eS], e3: V3 = [1.45, yS, eS]
    const V: V3 = [-4.4, S0, sR], R: V3 = [-5.9, -23.1, sR + 0.05], W: V3 = [-30.3, S0, eS + 0.6 * 4.25], W2: V3 = [-35.95, S0, W[2]], xe = 39.6, ye = SE - 0.05, rx = xe - (sR - eS) / 0.8
    roof(tile, [[e0, e1, W, W2], [e1, e2, R, W], [e2, e3, V, R],
      [e3, [rx, yS, eS], [rx, S0, sR], V], [[xe, dc[1], eS], [xe, ye, eS], [rx, ye, sR], [rx, dc[1], sR]]],
      [[e0, e1, e2, e3, [rx, yS, eS]], [[xe, dc[1], eS], [xe, ye, eS]]], 0.15, 0.9, true)
    roof(stone, [[W, R, V]])
    // parapet over the slope, on the well's side
    const PT = 16.15, u: P2 = [-29.9, S0 - 0.02], v: P2 = [33.85, S0 - 0.02]
    facade(u, v, 12, PT, Array.from({ length: 25 }, (_: unknown, k: number): Hole => ({ s: gx(k / 2 - 1) + 29.9 + 1.27, w: 0.42, h0: 14.75, h1: 15.4, d: 0.15, low: false })).filter((o: Hole) => o.s > 0.5 && o.s < 63))
    face(wall, [33.85, S0 + 0.3], [-29.9, S0 + 0.3], 14, PT); face(wall, v, [33.85, S0 + 0.3], 12, PT); face(wall, [-29.9, S0 + 0.3], u, 12, PT)
    block(stone, u, v, 0, 63.75, -0.4, 0.12, PT, PT + 0.15, { back: true }); string([u, v], 14.25, 0.08)
    face(wall, [rx, SE], [rx, S0], 13.2, sR); flat(stone, [[-1, S0 + 0.02], [rx, S0 + 0.02], [rx, SE], [-1, SE]], 13.4)
    // east side towards Muenzstrasse
    const w0: P2 = [38.9, -20], w1: P2 = [38.9, SE]
    facade(w0, w1, FOOT, eS - 0.15, [{ s: 4.3, w: 2.5, h0: 2.1, h1: 4.7, head: 'basket', rise: 1.1, d: 0.3, lights: detail ? 3 : 1, barPart: brown }, ...[-1, 0, 1].map((e: number): Hole => ({ s: 4.6 + e * 0.95, w: 0.7, h0: 7.45, h1: 9.0, d: 0.2 }))]); string([w0, w1], 7.15, 0.09); eavesS([w0, w1])
    // chimneys
    const ch = (x: number, y: number, h0: number, h1: number, w: number, d: number) => { block(wall, [x - w / 2, y - d / 2], [x + w / 2, y - d / 2], 0, w, -d, 0, h0, h1, { back: true, top: false, bottom: false }); block(stone, [x - w / 2, y - d / 2], [x + w / 2, y - d / 2], -0.1, w + 0.1, -d - 0.1, 0.1, h1, h1 + 0.14, { back: true }) }
    for (const [x, y] of [[9.4, -23.4], [19.4, -23.4], [25.5, -23.4], [-25.9, -21.3], [-16.3, -24.6], [-7.5, -27.4]] as P2[]) ch(x, y, eS, 11.9, 0.65, 0.65)
    ch(33.2, -12.2, 14, 23.2, 1.5, 0.9)
  }
  { // the round tower: a tiled cone with a knob, roundels under the eaves
    const n = detail ? 32 : 16, eh = 12.25
    turned(wall, dc, [[dR, FOOT], [dR, eh]], n); band(stone, Array.from({ length: n }, (_: unknown, i: number): P2 => { const t = i / n * 2 * Math.PI; return [dc[0] + dR * Math.cos(t), dc[1] + dR * Math.sin(t)] }), 0.12, 0, 9.75, 9.93, { closed: true, inner: false })
    turned(brown, dc, [[dR, eh - 0.05], [dR + 0.6, eh], [dR + 0.6, eh + 0.18]], n); turned(brown, dc, [[dR + 0.6, eh + 0.18], [3.6, eh + 0.75], [0.12, 16.5]], n)
    turned(stone, dc, [[0.12, 16.3], [0.09, 17.4], [0.3, 17.6], [0.32, 17.85], [0, 18.15]], 8)
    const tan = (deg: number, w: number): [P2, P2] => { const t = deg * Math.PI / 180, m: P2 = [dc[0] + dR * Math.cos(t), dc[1] + dR * Math.sin(t)]; return [[m[0] + Math.sin(t) * w / 2, m[1] - Math.cos(t) * w / 2], [m[0] - Math.sin(t) * w / 2, m[1] + Math.cos(t) * w / 2]] }
    for (const g of [-140, -95, -50, -5, 40]) { const [u, v] = tan(g, 2), oc: Hole = { s: 1, w: 1.05, h0: 10.45, h1: 11.5, head: 'oval' }; panel(glass, u, v, oc, detail ? 6 : 4, 0.06); if (detail) ring(stone, u, v, oc, 0.16, 0.12) }
    for (const [g, w] of [[-62, 1.1], [-33, 0.7], [-23, 0.7]] as P2[]) { const [u, v] = tan(g, w); block(glass, u, v, 0, w, -0.2, 0.05, 6.1, 7.15); if (detail) { block(stone, u, v, -0.15, w + 0.15, -0.2, 0.16, 5.9, 6.1); block(brown, u, v, w / 2 - 0.04, w / 2 + 0.04, 0.04, 0.1, 6.1, 7.15); block(brown, u, v, 0, w, 0.04, 0.09, 6.6, 6.68) } }
    for (const [g, w] of [[-52, 1.9], [-20, 2.7]] as P2[]) { // red latticed doors in a stone frame
      const [u, v] = tan(g, w), h = 3.75; block(stone, u, v, -0.45, w + 0.45, -0.6, 0.12, FOOT, h + 0.35, { bottom: false }); block(brown, u, v, 0, w, 0, 0.19, FOOT, h, { bottom: false })
      if (detail) { const m = Math.round(w / 0.32), r = 7; for (let i = 0; i < m; i++) for (let j = 0; j < r; j++) { const x = w * (i + 0.5) / m, y = 0.6 + (h - 1.4) * (j + 0.5) / r; face(wall, on(u, v)(x - 0.1, 0.25), on(u, v)(x + 0.1, 0.25), y - 0.13, y + 0.13) } block(glass, u, v, 0.1, w - 0.1, 0.19, 0.25, h - 0.7, h - 0.12, {}) }
    }
  }

  // ---- west side: a deep lean-to storey over arches, and the stub of the bridge to the next house
  { const a: P2 = [W1, 20.2], b: P2 = [W1, -17.6], cy = [-15.6, -11.95, -8.3, -4.75, -1.2, 2.35, 6, 10], lh = 13.9
    const hs: Hole[] = cy.flatMap((y: number): Hole[] => [win(20.2 - y, 7.9, 9.7, 2.2), win(20.2 - y, 11.0, 12.8, 2.3), { s: 20.2 - y, w: 2.7, h0: 2.2, h1: 4.9, head: 'seg', rise: 0.8, d: 0.35, lights: detail ? 3 : 1, barPart: brown }])
    facade(a, b, FOOT, lh - 0.1, hs); sills(a, b, hs.filter((o: Hole) => o.h0 > 5)); string([a, b], 5.9)
    for (const y of [-13.75, -10.1, -6.5, -2.95, 0.55, 4.1, 7.85]) block(stone, a, b, 20.2 - y - 0.3, 20.2 - y + 0.3, 0, 0.45, FOOT, 4.6, { bottom: false })
    wins(b, [W0, -17.6], FOOT, lh - 0.1, [win(2.9, 7.9, 9.7, 1.8), win(2.9, 11.0, 12.8, 1.8)])
    wins([W0, 20.2], [W1, 20.2], FOOT, lh - 0.1, [win(3, 7.9, 9.5, 1.8)])
    const X: P2[] = [[W1, 20.2], [-47, 20.2], [-47, 13.5], [W1, 13.5]], bh = 9.9 // the bridge storey to the next house, cut off at its end
    wins(X[0], X[1], bh, lh - 0.1, [win(1.7, 11, 12.8, 1.7), win(3.9, 11, 12.8, 1.7)]); face(wall, X[1], X[2], bh, lh - 0.1); wins(X[2], X[3], bh, lh - 0.1, [win(1.6, 11, 12.8, 1.7), win(3.7, 11, 12.8, 1.7)]); flat(wall, [X[1], X[2], X[3], X[0]], bh, false)
    const x = W1 - 0.5, ys = -18.1
    roof(stone, [[[x, 13.0, lh], [x, ys, lh], [W0, ys, lh + 0.8], [W0, 13.0, lh + 0.8]], [[-47.3, 20.6, lh], [-47.3, 13.0, lh], [x, 13.0, lh], [W0, 13.0, lh + 0.8], [W0, 20.6, lh + 0.8]].slice(0, 5) as V3[]], [], 0.2)
    band(stone, [[W0, 20.6], [-47.3, 20.6], [-47.3, 13.0], [x, 13.0], [x, ys], [W0, ys]], 0, -0.6, lh - 0.2, lh, { top: false })
    face(stone, [W0, ys], [W0, -17.4], lh - 0.2, lh + 0.8); stone.tri(P([x, ys], lh), P([W0, ys], lh), P([W0, ys], lh + 0.8))
    stone.tri(P([W0, 20.6], lh), P([-47.3, 20.6], lh), P([W0, 20.6], lh + 0.8))
    if (detail) for (let k = 1; k < 20; k++) { const y = ys + (13 - ys) * k / 20, z = 0.07; stone.quad(P([x, y - 0.03], lh + z), P([W0, y - 0.03], lh + 0.8 + z), P([W0, y + 0.03], lh + 0.8 + z), P([x, y + 0.03], lh + z)) }
  }

  // ---- the three corner turrets: oriels on a corbel, a roundel storey, an iron crown
  for (const [c, low] of [[[40.9, 19.2], true], [[40.9, -11.4], true], [[-34.9, 19.1], false]] as [P2, boolean][]) {
    const n = 8, ap = 2.1, R = ap / Math.cos(Math.PI / 8), ph = Math.PI / 8, oct = (r: number): P2[] => Array.from({ length: n }, (_: unknown, i: number): P2 => { const t = ph + i / n * 2 * Math.PI; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] })
    const o8 = oct(R), cl = { closed: true, inner: false }, side = (f: (a: P2, b: P2) => void) => { for (let i = 0; i < n; i++) { const a = o8[i], b = o8[(i + 1) % n], mx = (a[0] + b[0]) / 2 - c[0], my = (a[1] + b[1]) / 2 - c[1]; const inn = c[0] > 0 ? (mx < -1 || (c[1] < 0 ? my > 1 && mx < 1 : false)) : mx > 1; if (inn && true) { face(wall, a, b, PE, 19.5); continue } f(a, b) } }
    if (low) turned(wall, c, [[0.9, 5.3], [1.5, 6.0], [R, 6.45], [R, 7.0]], n, { smooth: false, phase: ph, base: true })
    if (low) band(stone, o8, 0.14, 0, 6.9, 7.15, cl)
    side((a: P2, b: P2) => {
      const l = dist(a, b), W = (h0: number, h1: number): Hole => ({ s: l / 2, w: 1.15, h0, h1, d: 0.18, lights: detail ? 2 : 1, cross: true, barPart: brown })
      if (low) { facade(a, b, 7.0, PE, [W(7.7, 9.8), W(11.1, 13.1)], stone); if (detail) block(stone, a, b, l / 2 - 0.22, l / 2 + 0.22, 0, 0.16, 10.15, 10.75) }
      facade(a, b, PE, 17.7, [W(15.0, 16.8)])
      const oc: Hole = { s: l / 2, w: 0.72, h0: 18.3, h1: 19.02, head: 'oval' }; facade(a, b, 17.7, 19.5, [{ ...oc, d: 0.12 }]); if (detail) ring(wall, a, b, oc, 0.2, 0.08)
    })
    if (low) band(stone, o8, 0.3, 0, PE - 0.05, PE + 0.2, cl)
    band(stone, o8, 0.22, 0, 17.55, 17.75, cl)
    turned(stone, c, [[R, 19.45], [R + 0.25, 19.5], [R + 0.25, 19.62], [0.5, 20.45], [0.42, 20.6]], n, { smooth: false, phase: ph, cap: true })
    if (detail) { for (const p of oct(0.42)) turned(brown, p, [[0.05, 20.5], [0.05, 21.6]], 4); for (const h of [20.9, 21.25]) turned(brown, c, [[0.4, h - 0.06], [0.48, h], [0.4, h + 0.06], [0.36, h], [0.4, h - 0.06]], 8); turned(brown, c, [[0.4, 21.5], [0.62, 21.6], [0.62, 21.7], [0, 21.95]], 8, { base: true }) }
    else turned(brown, c, [[0.4, 20.5], [0.4, 21.5], [0.6, 21.6], [0, 21.95]], 6)
  }

  for (let i = 1; i < stone.pos.length; i += 3) if (stone.pos[i] < 0) stone.pos[i] = 0 // the portals' surrounds end at the base
  return writeGlb('stuttgart-markthalle', [
    { part: wall, material: finish('markthalle-plaster', 0xdcc196) },
    { part: stone, material: finish('markthalle-stone', 0xaea89c) },
    { part: tile, material: finish('markthalle-tile', 0xb4695a) },
    { part: brown, material: finish('markthalle-red-brown', 0x7a4638) },
    { part: glass, material: PALETTE.window },
    { part: roofGlass, material: { ...PALETTE.glass, color: 0x9db4b8 } },
  ])
}
/** Width of a top-floor window on the west side; the last one stands beside the turret. */
function i14(y: number) { return y > 14 ? 1.8 : 2.5 }

if (import.meta.main) for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-markthalle${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
