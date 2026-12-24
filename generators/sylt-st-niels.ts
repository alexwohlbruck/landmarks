/**
 * St. Niels (Dorfkirche), Westerland, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-st-niels.ts
 *
 * The old village church, begun 1634 and dedicated 1637: a low whitewashed
 * nave with round-headed windows and a stepped brick corbel frieze under a
 * slate roof; the red-brick west front of 1875 with a clipped gable that
 * carries a slated belfry, broach spire, ball and weathercock; and a white
 * east end of two gabled wings. The first helpers are shared with
 * sylt-friesenkapelle.ts; the wall kit comes from sylt-st-severin.ts.
 *
 * Frame: bearing 358.3 (the nave's axis runs along x), origin at the OSM
 * outline's centroid. y = 0 is 5.47 m NHN; the ground lies at 0.3 (west) to 0.5.
 *
 * Sources
 * - Surface model bDOM20 (2024), terrain DGM1, LoD2 building model, aerial:
 *   (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - OSM way/266013692 (ODbL), identity; its outline is up to 4 m short at the
 *   west end, so the plan follows the survey. Wikidata Q15129669.
 * - https://de.wikipedia.org/wiki/St._Niels_(Westerland) for the dates.
 * - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *   Westerland_Sankt_Niels_SO.jpg, ..._NE.jpg, ..._Eingang.jpg, ..._Sonnenuhr.jpg, Arnoldius, CC BY-SA 4.0
 *   Kirche_St._Niels_Westerland_Sylt@20180918.JPG, Hajotthu, CC BY-SA 3.0 (south-east)
 *   St._Niels_Westerland_01.JPG, Hajotthu, CC BY 3.0 (south wall)
 *   St._Niels.jpg, Afforever, CC BY-SA 3.0 (west front)
 *
 * Measured (surface model): plan, nave ridge 9.05 and eaves, wing ridges 7.05
 *   and 6.7, belfry plan. Measured from photos by camera fit (about 0.2 m):
 *   belfry and spire heights (eaves 11.4, slates to 16.75, ball 19.2, cock
 *   20.3), every opening, frieze, sundial, door.
 * Estimated: depths of reveals; the frieze's count (0.44 m apart).
 * Doubts: the third north window (x -3.6) stands behind trees and is inferred
 *   from the spacing; the north wing's window is half hidden by a shrub.
 * Left out: gravestones leaning on the walls, churchyard wall and gate.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { WHITE, GRANITE, archBand, flat, gable, hatch, outline, poly, rect, relief, ridgeCap, roofTop, span, stroke, wall, write, type Face, type Layer, type Opening, type Roof } from './sylt-st-severin'

// ---------------------------------------------------------------- helpers, also used by sylt-friesenkapelle.ts

/** A wall frame pushed d metres into (or, negative, out of) the wall and lifted by dz. */
export const inset = (P: Face, d: number, dz = 0): Face => (u, z, q = 0) => P(u, z + dz, d + q)
/** A roof of flat faces: `edge` is its outline (counter-clockwise from above), t thick, with the underside running in to `inner`; `top` gives the roof's height there. */
export function shell(part: Part, faces: V3[][], edge: V3[], inner: [number, number][], t: number, top: (x: number, y: number) => number) {
  for (const f of faces) poly(part, f, [0, 0, 1])
  edge.forEach((a, i) => {
    const j = (i + 1) % edge.length, b = edge[j], low = (p: V3): V3 => [p[0], p[1], p[2] - t]
    part.quad(low(a), low(b), b, a)
    const ia: V3 = [...inner[i], top(...inner[i]) - t], ib: V3 = [...inner[j], top(...inner[j]) - t]
    part.quad(low(b), low(a), ia, ib)
  })
}
/** A turned solid about (x, y): rings of [radius, height] from below, smooth-shaded, closed at both ends. */
export function turned(part: Part, x: number, y: number, prof: [number, number][], n: number) {
  const at = (r: number, z: number, i: number): V3 => [x + r * Math.cos((2 * Math.PI * i) / n), y + r * Math.sin((2 * Math.PI * i) / n), z]
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], l = Math.hypot(z1 - z0, r1 - r0) || 1
    const N = (i: number): V3 => [((z1 - z0) / l) * Math.cos((2 * Math.PI * i) / n), ((z1 - z0) / l) * Math.sin((2 * Math.PI * i) / n), (r0 - r1) / l]
    for (let i = 0; i < n; i++) {
      if (r0 > 0) part.tri(at(r0, z0, i), at(r0, z0, i + 1), at(r1, z1, i + (r1 > 0 ? 1 : 0.5)), undefined, undefined, undefined, [N(i), N(i + 1), N(i + 1)])
      if (r1 > 0) part.tri(at(r0, z0, i + (r0 > 0 ? 0 : 0.5)), at(r1, z1, i + 1), at(r1, z1, i), undefined, undefined, undefined, [N(i), N(i + 1), N(i)])
    }
  }
}
export const ball = (part: Part, x: number, y: number, z: number, r: number, n: number) =>
  turned(part, x, y, Array.from({ length: n / 2 + 1 }, (_, i) => [i % (n / 2) ? r * Math.sin((2 * Math.PI * i) / n) : 0, z - r * Math.cos((2 * Math.PI * i) / n)] as [number, number]), n)
/** A plate cut to a convex outline, w thick, standing in the plane of P. */
export function plate(part: Part, P: Face, pts: [number, number][], w: number) {
  let area = 0
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1] })
  const r = area < 0 ? [...pts].reverse() : pts
  part.cap(r.map((p) => P(p[0], p[1], -w / 2)), true); part.cap(r.map((p) => P(p[0], p[1], w / 2)), false)
  r.forEach((p, i) => { const q = r[(i + 1) % r.length]; part.quad(P(...p, w / 2), P(...q, w / 2), P(...q, -w / 2), P(...p, -w / 2)) })
}

// ---------------------------------------------------------------- St. Niels
const Y0 = 2.25 // the long axis
const NAVE = { x0: -13.8, x1: 3.1, h: 3.7 }
const NR: Roof = { axis: 'x', at: Y0, from: -13.8, to: 3.3, ridge: 9.05, half: 4.05, eaves: 6.15, t: 0.2 }
const FRONT = { x0: -18.6, x1: -13.75, h: 3.8 }
const BELL = { x0: -18, x1: -14.35, h: 1.82, foot: 8.6, eaves: 11.4 }
const WING = { x1: 9.05, y0: 0.1, y1: 5.2, at: 2.5, ridge: 7.05, k: 1.07 }
const SOUTH = { x0: 2.55, x1: 9.05, y0: -5 }
const SR: Roof = { axis: 'y', at: 5.8, from: -5.2, to: 0.12, ridge: 6.7, half: 3.45, eaves: 3.05, t: 0.18 }

function build(detail: boolean): Layer[] {
  const white = new Part(), brick = new Part(), slate = new Part(), granite = new Part(), wood = new Part(), glass = new Part()
  const N = detail ? 10 : 6
  const all = (part: Part) => [{ part, to: () => 1e6 }]
  const under = (r: Roof, b: number) => roofTop(r, b) - r.t * 0.5

  /** Iron glazing bars: two uprights, cross bars and an inner arch. */
  const bars = (P: Face, u: number, w: number, z0: number, z1: number, d: number, rows: number) => {
    if (!detail) return
    const Q = inset(P, d), s = z1 - w / 2, b = 0.045
    for (const k of [-1, 1]) relief(slate, Q, rect(u + (k * w) / 6 - b / 2, u + (k * w) / 6 + b / 2, z0, s + 0.02), 0.07)
    for (let i = 1; i <= rows; i++) { const z = z0 + ((s - z0) * i) / rows; relief(slate, Q, rect(u - w / 2, u + w / 2, z - b / 2, z + b / 2), 0.075) }
    archBand(slate, Q, u, s, w / 4 - b, w / 4, 0.07, 6)
    for (const a of [45, 90, 135]) { const c = Math.cos((a * Math.PI) / 180), q = Math.sin((a * Math.PI) / 180); stroke(slate, Q, [u + (c * w) / 4, s + (q * w) / 4], [u + (c * w) / 2, s + (q * w) / 2], b, 0.07) }
  }
  const arched = (u: number, w: number, z0: number, z1: number, reveal: Part, splay = 0.15): Opening => ({ u, w, z0, z1, head: 'round', n: N, fill: glass, depth: 0.28, back: { w: w - 2 * splay, z0: z0 + 0.1, z1: z1 - splay }, reveal })

  // ---- Nave: whitewashed, three windows south, four north, a stepped brick corbel frieze
  const y0 = Y0 - NAVE.h, y1 = Y0 + NAVE.h
  const nS = flat(0, y0, 1, 0), nN = flat(0, y1, -1, 0), nE = flat(NAVE.x1, y0, 0, 1)
  const foot = [{ part: granite, to: () => 0.75 }, { part: white, to: () => 1e6 }]
  const south = [-11.1, -7.5, -2.3], north = [-0.65, 3.6, 7.6, 11.1], door = -5.1
  const top = () => under(NR, NAVE.h)
  wall(nS, [NAVE.x0, NAVE.x1], top, foot, [...south.map((u) => arched(u, 1.25, 1.95, 4.35, white)),
    { u: door, w: 1.1, z0: 0.3, z1: 2.35, head: 'flat', fill: white, depth: 0.12, reveal: white }])
  wall(nN, [-NAVE.x1, -NAVE.x0], top, foot, north.map((u) => arched(u, 1.25, 1.85, 4.25, white)))
  for (const u of south) bars(nS, u, 0.95, 2.05, 4.2, 0.28, 5)
  for (const u of north) bars(nN, u, 0.95, 1.95, 4.1, 0.28, 5)
  wall(nE, [0, NAVE.h, 2 * NAVE.h], (u) => under(NR, u - NAVE.h), foot, [{ u: NAVE.h, w: 0.5, z0: 7.55, z1: 8.3, head: 'flat', fill: slate, depth: 0.1, reveal: slate }])
  relief(granite, nS, rect(door - 0.85, door + 0.85, 2.35, 2.62), 0.1)
  {
    // the marble sundial of 1789
    const c = door + 0.33, D = inset(nS, -0.14), b = detail ? 0.04 : 0.08
    relief(slate, nS, rect(c - 0.36, c + 0.36, 3.24, 3.94), 0.07)
    relief(white, nS, rect(c - 0.36 + b, c + 0.36 - b, 3.24 + b, 3.94 - b), 0.14)
    if (detail) for (const a of [-0.2, -0.1, 0.1, 0.2]) stroke(slate, D, [c, 3.68], [c + a, 3.36], 0.025, 0.06)
    stroke(slate, D, [c, 3.84], [c, 3.36], detail ? 0.03 : 0.06, 0.1)
  }
  const frieze = (P: Face, a: number, b: number) => {
    relief(brick, P, rect(a, b, 5.86, 6.12), 0.16)
    for (const u of span(a + 0.24, b - 0.24, detail ? 0.44 : 0.66)) {
      if (detail) { relief(brick, P, rect(u - 0.15, u + 0.15, 5.74, 5.87), 0.12); relief(brick, P, [[u - 0.1, 5.5], [u - 0.05, 5.37], [u + 0.05, 5.37], [u + 0.1, 5.5], [u + 0.1, 5.75], [u - 0.1, 5.75]], 0.08) }
      else relief(brick, P, [[u - 0.07, 5.38], [u + 0.07, 5.38], [u + 0.17, 5.87], [u - 0.17, 5.87]], 0.1)
    }
  }
  frieze(nS, NAVE.x0 + 0.05, NAVE.x1 - 0.07); frieze(nN, -NAVE.x1 + 0.07, -NAVE.x0 - 0.05)
  gable(slate, NR)
  if (detail) ridgeCap(slate, NR, 0.16, 0.07)

  // ---- Brick west front of 1875, a little wider than the nave, its roof clipped to carry the belfry
  const F = FRONT, k = 0.8, e = 3.97, ez = 7.12, slope = (b: number) => ez + k * (e - Math.abs(b)), knee = 2.32, tb = 1.75
  const fS = flat(0, Y0 - F.h, 1, 0), fN = flat(0, Y0 + F.h, -1, 0), fW = flat(F.x0, Y0, 0, -1), fE = flat(F.x1, Y0, 0, 1)
  const side = 2.0, mid = -16.2
  for (const [P, s] of [[fS, 1], [fN, -1]] as [Face, number][]) {
    wall(P, s > 0 ? [F.x0, F.x1] : [-F.x1, -F.x0], () => slope(F.h) - 0.1, all(brick), [arched(s * mid, 1.1, side, 4.85, brick, 0.1)])
    bars(P, s * mid, 0.9, side + 0.1, 4.75, 0.28, 6)
    archBand(brick, P, s * mid, 4.3, 0.56, 0.82, 0.07, N)
    relief(brick, P, rect(s * mid - 0.66, s * mid + 0.66, side - 0.16, side), 0.1)
  }
  wall(fW, [-F.h, -knee, knee, F.h], (b) => Math.min(slope(b), slope(knee)) - 0.1, all(brick), [
    { u: 0, w: 1.6, z0: 0.35, z1: 3.55, head: 'round', n: N, fill: brick, depth: 0.45, reveal: brick },
    arched(0, 1.2, 4.45, 6.35, brick, 0.05),
  ])
  bars(fW, 0, 1.1, 4.55, 6.3, 0.28, 3)
  archBand(brick, fW, 0, 5.75, 0.62, 0.92, 0.07, N)
  relief(brick, fW, rect(-0.72, 0.72, 4.27, 4.45), 0.1)
  archBand(brick, fW, 0, 2.75, 0.82, 1.18, 0.08, N)
  if (detail) for (const s of [-1, 1]) relief(brick, fW, rect(Math.min(s * 0.82, s * 1.0), Math.max(s * 0.82, s * 1.0), 0, 2.75), 0.08)
  const D = inset(fW, 0.45)
  relief(granite, D, rect(-0.79, 0.79, 2.42, 2.72), 0.16)
  relief(wood, D, rect(-0.79, 0.79, 0.42, 2.42), 0.07)
  relief(granite, fW, rect(-0.95, 0.95, 0, 0.42), 0.2); relief(granite, D, rect(-0.79, 0.79, 0.3, 0.42), 0.6)
  if (detail) {
    for (const u of [-0.53, -0.27, 0, 0.27, 0.53]) relief(slate, inset(D, -0.07), rect(u - 0.012, u + 0.012, 0.44, 2.4), 0.06)
  }
  wall(fE, [-F.h, F.h], () => slope(F.h) - 0.1, all(brick))
  {
    const x0 = F.x0 - 0.15, x1 = F.x1 + 0.14, w = BELL.x0 + 0.05, o = BELL.x1 - 0.05
    const p = (x: number, b: number): V3 => [x, Y0 + b, slope(b)]
    const faces: V3[][] = [
      [p(x0, -e), p(x1, -e), p(o, -tb), p(w, -tb), p(x0, -knee)], [p(x1, e), p(x0, e), p(x0, knee), p(w, tb), p(o, tb)],
      [p(x1, -e), p(x1, e), p(o, tb), p(o, -tb)], [p(x0, knee), p(x0, -knee), p(w, -tb), p(w, tb)],
    ]
    const i0 = F.x0 + 0.06, i1 = F.x1 - 0.06, q = F.h - 0.06
    shell(slate, faces, [p(x0, -e), p(x1, -e), p(x1, e), p(x0, e), p(x0, knee), p(x0, -knee)],
      [[i0, Y0 - q], [i1, Y0 - q], [i1, Y0 + q], [i0, Y0 + q], [i0, Y0 + knee], [i0, Y0 - knee]], 0.18, (_, y) => slope(y - Y0))
    const R: Roof = { axis: 'x', at: Y0, from: x0, to: x1, ridge: slope(0), half: e, eaves: ez, t: 0.18 }
    if (detail) for (const s of [-1, 1]) hatch(white, slate, R, -17.1, s * 2.9, 0.55, 0.7, 0.12)
  }

  // ---- Slated belfry with twin louvres, broach spire, ball and cock
  const B = BELL, bx = (B.x0 + B.x1) / 2
  const faces = [flat(bx, Y0 - B.h, 1, 0), flat(B.x1, Y0, 0, 1), flat(bx, Y0 + B.h, -1, 0), flat(B.x0, Y0, 0, -1)]
  faces.forEach((P0, i) => {
    const P = inset(P0, 0, B.foot), z0 = 9.25 - B.foot, z1 = 10.75 - B.foot, w = detail ? 0.31 : 0.36, h = B.h + (i % 2 ? 0 : 0.005)
    wall(P, [-h, h], () => B.eaves - B.foot, all(slate), [-1, 1].map((s) => ({ u: s * 0.22, w, z0, z1, head: 'round' as const, n: N, fill: detail ? slate : white, depth: 0.12, reveal: detail ? white : slate })))
    if (detail) for (const s of [-1, 1]) for (let j = 0; j < 7; j++) relief(white, inset(P, 0.12), rect(s * 0.22 - 0.15, s * 0.22 + 0.15, z0 + 0.06 + j * 0.19, z0 + 0.17 + j * 0.19), 0.07)
  })
  {
    // square eaves to an octagon at the broaches' heads, then up to the finial
    const E = 1.9, ze = B.eaves - 0.02, zk = 12.65, r = 1.5, tz = 16.75, a = 0.1, c = Math.SQRT2 - 1
    const oct = (q: number, z: number): V3[] => ([[-c, -1], [c, -1], [1, -c], [1, c], [c, 1], [-c, 1], [-1, c], [-1, -c]] as [number, number][]).map(([x, y]) => [bx + q * x, Y0 + q * y, z])
    const sq: V3[] = [[-E, -E], [E, -E], [E, E], [-E, E]].map(([x, y]) => [bx + x, Y0 + y, ze])
    const o = oct(r, zk), hood = oct(r + 0.1, zk - 0.04)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, n = (2 * i + 2) % 8
      slate.quad(sq[i], sq[j], o[2 * i + 1], o[2 * i])
      // the broach: a small hood that stands a little proud of the spire's corner face
      const p = hood[2 * i + 1], q = hood[n], P = o[2 * i + 1], Q = o[n]
      slate.tri(sq[j], q, p); slate.quad(p, q, Q, P); slate.tri(sq[j], p, P); slate.tri(sq[j], Q, q)
    }
    slate.loft([o, oct(a, tz)])
    const low = (p: V3): V3 => [p[0], p[1], ze - 0.12], inn: V3[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [bx + x * 1.78, Y0 + y * 1.78, ze - 0.12])
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; slate.quad(low(sq[i]), low(sq[j]), sq[j], sq[i]); slate.quad(low(sq[j]), low(sq[i]), inn[i], inn[j]) }
    const n = detail ? 12 : 8, w = detail ? 1 : 1.3
    turned(slate, bx, Y0, [[0, 16.5], [0.17, 16.5], [0.11, 17.2], [0.17, 17.24], [0.17, 17.34], [0.1, 17.4], [0.055 * w, 18], [0.045 * w, 19.9], [0, 19.95]], n)
    ball(slate, bx, Y0, 19.2, 0.3, n)
    // the cock, facing north and south
    const C: Face = (u, z, d = 0) => [bx + d, Y0 + u, z + 19.88]
    plate(slate, C, [[-0.13, 0.1], [0.04, 0.02], [0.16, 0.12], [0.14, 0.26], [-0.02, 0.24]], 0.07)
    plate(slate, C, [[0.05, 0.2], [0.15, 0.14], [0.2, 0.44], [0.12, 0.44]], 0.06); plate(slate, C, [[0.18, 0.34], [0.29, 0.36], [0.18, 0.42]], 0.05)
    plate(slate, C, [[-0.08, 0.12], [-0.02, 0.24], [-0.22, 0.44], [-0.32, 0.34]], 0.06); plate(slate, C, [[-0.24, 0.42], [-0.32, 0.34], [-0.36, 0.2], [-0.3, 0.2]], 0.05)
  }

  // ---- East wing (choir and vestry), its ridge along the nave's axis
  const W = WING, wz = (y: number) => W.ridge - W.k * Math.abs(y - W.at), we = 9.27, ys = W.y0 - 0.12, yn = W.y1 + 0.22
  wall(flat(0, W.y0, 1, 0), [NAVE.x1 - 0.1, W.x1], () => wz(W.y0) - 0.1, all(white))
  const wN = flat(0, W.y1, -1, 0), wE = flat(W.x1, 0, 0, 1)
  wall(wN, [-W.x1, -NAVE.x1 + 0.1], () => wz(W.y1) - 0.1, all(white), [arched(-4.7, 1.4, 1.6, 3.15, white, 0.1)])
  bars(wN, -4.7, 1.2, 1.7, 3.05, 0.28, 3)
  wall(wE, [SOUTH.y0, W.y0], () => under(SR, SOUTH.x1 - SR.at), all(white))
  wall(wE, [W.y0, W.at, W.y1], (y) => wz(y) - 0.1, all(white), [
    { u: 2.55, w: 0.66, z0: 4.05, z1: 5.15, head: 'round', n: N, fill: slate, depth: 0.12, reveal: white },
    { u: 2.55, w: 0.34, z0: 5.4, z1: 6.1, head: 'flat', fill: slate, depth: 0.12, reveal: white },
  ])
  if (detail) for (let j = 0; j < 4; j++) relief(white, inset(wE, 0.12), rect(2.39, 2.71, 5.46 + j * 0.16, 5.55 + j * 0.16), 0.07)
  {
    const p = (x: number, y: number): V3 => [x, y, wz(y)], x0 = NAVE.x1 - 0.15
    shell(slate, [[p(x0, ys), p(we, ys), p(we, W.at), p(x0, W.at)], [p(x0, W.at), p(we, W.at), p(we, yn), p(x0, yn)]],
      [p(x0, ys), p(we, ys), p(we, W.at), p(we, yn), p(x0, yn), p(x0, W.at)],
      [[x0, W.y0 + 0.06], [W.x1 - 0.06, W.y0 + 0.06], [W.x1 - 0.06, W.at], [W.x1 - 0.06, W.y1 - 0.06], [x0, W.y1 - 0.06], [x0, W.at]], 0.18, (_, y) => wz(y))
  }

  // ---- South wing
  const S = SOUTH, sS = flat(0, S.y0, 1, 0)
  const pane = (u: number): Opening => ({ u, w: 0.58, z0: 2.05, z1: 3.08, head: 'round', n: N, fill: glass, depth: 0.14, reveal: slate })
  wall(sS, [S.x0, SR.at, S.x1], (x) => under(SR, x - SR.at), all(white), [pane(4.35), pane(7.25), { u: SR.at, w: 0.28, z0: 4.65, z1: 5.38, head: 'round', n: N, fill: detail ? slate : white, depth: 0.12, reveal: white }])
  for (const u of [4.35, 7.25]) {
    relief(slate, sS, rect(u - 0.36, u + 0.36, 1.97, 2.05), 0.08)
    if (detail) { relief(slate, inset(sS, 0.14), rect(u - 0.02, u + 0.02, 2.05, 3.04), 0.07); for (const z of [2.35, 2.65]) relief(slate, inset(sS, 0.14), rect(u - 0.28, u + 0.28, z - 0.02, z + 0.02), 0.075) }
  }
  relief(slate, sS, rect(SR.at - 0.2, SR.at + 0.2, 4.58, 4.65), 0.08)
  if (detail) for (let j = 0; j < 4; j++) relief(white, inset(sS, 0.12), rect(SR.at - 0.13, SR.at + 0.13, 4.7 + j * 0.15, 4.79 + j * 0.15), 0.07)
  // wrought-iron wall anchor: a stem with scrolls
  const iw = detail ? 0.06 : 0.09, X = SR.at
  stroke(slate, sS, [X, 5.52], [X, 6.12], iw, 0.07)
  for (const s of [-1, 1]) for (const [z, r] of [[5.66, 0.1], [5.94, 0.09]]) archBand(slate, sS, X + s * (r + 0.02), z, r - iw * 0.8, r, 0.07, detail ? 8 : 5, s > 0 ? -150 : -30, s > 0 ? 120 : 210)
  wall(flat(S.x0, 0, 0, -1), [-y0 - 0.1, -S.y0], () => under(SR, SR.at - S.x0), all(white))
  gable(slate, SR)
  // its roof runs on into the east wing's
  const vy = W.at - (W.ridge - SR.ridge) / W.k, half = (SR.ridge - wz(SR.to)) / ((SR.ridge - SR.eaves) / SR.half)
  for (const s of [-1, 1]) poly(slate, [[X, SR.to, SR.ridge], [X, vy, SR.ridge], [X + s * half, SR.to, wz(SR.to)]], [s, 0, 1])

  return [
    { part: white, material: WHITE }, { part: brick, material: finish('brick', 0xa86157) }, { part: slate, material: finish('slate', 0x6a6b6e) },
    { part: granite, material: GRANITE }, { part: wood, material: finish('door', 0x6f5346) }, { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-niels', 'St. Niels, Westerland', detail, build(detail), { bearing: 358.3, elevation: 0, height: 20.3 })
