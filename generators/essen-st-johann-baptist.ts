/**
 * St. Johann Baptist, Essen: the Gothic hall church in front of the Minster, with a slate spire on its square west tower.
 *
 * Frame: the Minster's (essen-muenster.ts): x runs 81.25 degrees from north (along the nave), y 351.25, heights are
 * metres over 72.4 m a.s.l. The atrium's two wings end inside this church's east wall (JOINT there); nothing of the
 * atrium is drawn here.
 *
 * SOURCES
 * - Plan: OpenStreetMap way 53211715 with its parts 404407214 to 404407217, south porch 404407222, north annex
 *   243722988 (ODbL).
 * - Heights and roof planes: DOM, DGM and LoD2, Geobasis NRW, https://www.opengeodata.nrw.de/produkte/geobasis/,
 *   dl-de/zero-2-0.
 * - Photos, all https://commons.wikimedia.org/wiki/File:<title>:
 *   west and north: Essen 2011 48.jpg, 49.jpg (Gryffindor, public domain); Essen St Johann Baptist 2011-10.jpg (Matthias
 *     Nonnenmacher, CC BY-SA 4.0); NRW, Essen - St. Johann Baptist.jpg (Alexander Ostrovsky, CC BY-SA 3.0); Essen - Johann
 *     Baptist 04 ies.jpg (Frank Vincentz, CC BY-SA 3.0)
 *   south: Essener-Muenster-mit-St-Johann-Baptist-Kirche-Essen-2021.jpg, St-Johann-Baptist-Kirche-Essen-2021.jpg (Tuxyso,
 *     CC BY-SA 3.0); Essen 2011 67.jpg (Gryffindor, public domain)
 *   porch, blind arches: Essen - Johann Baptist 01 ies.jpg, 03 ies.jpg (Frank Vincentz, CC BY-SA 3.0); 20190322 029
 *     essen.jpg (Jean Housen, CC BY-SA 4.0)
 *   south-east: Essen 2011 63.jpg (Gryffindor, public domain)
 *   east wall, looking west out of the atrium's court: Essen 2011 22 stitched-2.jpg (Gryffindor, public domain); 20190322 043 essen.jpg (Jean Housen, CC BY-SA 4.0)
 *   night: Essener Dom am Abend.jpg (Wiki05, CC0): the church is not floodlit
 *
 * MEASURED: plan (OSM); eaves 15.5, ridge 22.0 and tower eaves 26.2 (LoD2, DOM); from three photos solved together on
 *   those points: strings 7.4, 15.1 and 22.0, windows, clocks, belfry openings, spire tip 50.4, ball 51.5, cock 53.7
 *   (within about 0.5 m), and the spire's lean of 0.75 m to the south-west.
 * ESTIMATED: depths of reveals and buttresses, the half-timbered house's storeys, the crucifix's size.
 * PLAIN: the north wall behind the house and the house's east side (no photo); its north side follows the sliver one
 *   photo shows.
 * LEFT OUT: the banner, lamps, posters and street furniture, the lead grids of the windows, lightning rods.
 */
import {
  arch, archHalf, at, ball, bar, belfry, blind, box, buttress, disc, edgeFace, ext, faceAt, facing, FINISH, ledge, LOWBAR, LOWIN,
  plate, post, prism, rect, relief, roundArch, saveModel, strip, type Cut, type Face, type Kit, type XY,
} from './essen-muenster'
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'essen-st-johann-baptist'
/** The catalog's anchor in the Minster's frame; the bearing is the same. */
const ANCHOR = { lng: 7.01314, lat: 51.45588, x: -51.98, y: 0.12 }
/** y = 0, over the frame's datum. */
const Z0 = 2.62

function build(D: boolean) {
  const stone = new Part(), trim = new Part(), slate = new Part(), win = new Part(), gold = new Part()
  const K: Kit = { D, wall: stone, trace: trim, win, dark: slate, roof: slate }
  const X0 = -61.6, X1 = -40.5, XE = -40.9, Y0 = -9.65, Y1 = 11.6, EAVE = 15.5, TOP = 15.35
  const S = faceAt(-51, Y0, -90), W = faceAt(X0, 0, 180), N = faceAt(-51, Y1, 90), E = faceAt(XE, 0, 0)
  const sx = (x: number) => x + 51, nx = (x: number) => -51 - x, wy = (y: number) => -y

  hall(); tower(); spire(); east(); porch(); annex(); house()
  return { stone, trim, slate, win, gold }

  /** A four-light window whose mullions run up into the arch, over a band of honeycomb (photos of all sides). */
  function hallWindow(f: Face, c: number, hw: number, face = 0): Cut {
    const z0 = 7.95, zt = 14.35, zs = 11.75, o = D ? 0.2 : 0, w = hw - o, top = zt - o * 1.15, g = face - (D ? 0.5 : LOWIN), d1 = g + (D ? 0.2 : LOWBAR), wd = D ? 0.12 : 0.17
    const p = (2 * w) / 4, h = (u: number) => { let z = zs; while (z < top && archHalf(w, zs, top, z) > Math.abs(u)) z += 0.02; return z }
    const B = (a: XY, b: XY) => bar(trim, f, [c + a[0], a[1]], [c + b[0], b[1]], wd, g, d1, false)
    const zf = top - 0.95
    for (const k of [-1, 1]) B([k * p, z0 + 1.12], [k * p, h(k * p)])
    B([0, z0 + 1.12], [0, zf])
    if (D) for (const s of [-1, 1]) { B([0, zf], [s * 0.42, zf + 0.42]); B([s * 0.42, zf + 0.42], [s * 0.42, h(0.42)]) }
    // the honeycomb: hexagons under the mullions, their upright sides under the lights
    const up: XY[] = [], dn: XY[] = []
    for (let k = -4; k <= 4; k++) { const u = (k * p) / 2, m = k % 2 === 0; up.push([c + u, z0 + (m ? 1.12 : 0.82)]); dn.push([c + u, z0 + (m ? 0.12 : 0.42)]) }
    strip(trim, f, up, wd, g, d1)
    if (D) { strip(trim, f, dn, wd, g, d1); for (let k = -1.5; k < 2; k++) B([k * p, z0 + 0.42], [k * p, z0 + 0.82]) }
    if (D) for (let i = 1; i < 8; i++) { const z = z0 + 1.2 + i * 0.6, e = Math.min(archHalf(w, zs, top, z - 0.03), archHalf(w, zs, top, z + 0.03)); if (e > 0.5) bar(slate, f, [c - e, z], [c + e, z], 0.05, g, g + 0.08, false) } // saddle bars
    if (!D) return { p: arch(c, hw, z0, zs, zt, 4), d: g, m: win }
    return { p: arch(c, hw, z0 - 0.2, zs, zt, 7), d: face - 0.24, in: [{ p: arch(c, w, z0, zs, top, 7), d: g, m: win }] }
  }
  /** A moulding round an arched recess, from foot to foot. */
  function moulding(f: Face, p: XY[], w: number) {
    const q = [...p.slice(1), p[0]], c = (p[0][0] + p[1][0]) / 2, zs = p[2][1], hw = p[1][0] - c, k = (hw + w / 2 - 0.02) / hw
    strip(stone, f, q.map(([u, z]: XY, i: number): XY => [c + (u - c) * k, i % (q.length - 1) ? zs + (z - zs) * k : z]), w, -0.05, 0.08, false, true)
  }
  /** A closed-up doorway at the foot of the west front. */
  function doorway(f: Face, c: number, zt: number): Cut {
    const p = roundArch(c, 1.0, 0, zt, D ? 7 : 3)
    if (D) moulding(f, p, 0.16)
    return blind(p, 0.16)
  }

  function hall() {
    relief(stone, S, rect(sx(X0), sx(X1), 0, TOP), 0, [...[-58.25, -52.35, -46.35].map((x: number) => hallWindow(S, sx(x), 1.55)), // and a small barred window in a blind arch (Essen 2011 63)
      { p: roundArch(sx(-46.8), 0.68, 4.95, 6.95, D ? 7 : 3), d: -0.16, in: D ? [{ p: rect(sx(-47.25), sx(-46.35), 5.4, 6.25), d: -0.3, m: win }] : [] }])
    if (D) for (const x of [-47.02, -46.8, -46.58]) bar(slate, S, [sx(x), 5.4], [sx(x), 6.25], x === -46.8 ? 0.12 : 0.04, -0.3, -0.2)
    relief(stone, N, rect(nx(-41.2), nx(X0), 0, TOP), 0, [-57.9, -52.15].map((x: number) => hallWindow(N, nx(x), 1.55)))
    // the west front either side of the tower
    relief(stone, W, rect(wy(Y1), wy(4.8), 0, TOP), 0, [hallWindow(W, wy(8.1), 1.55), doorway(W, wy(8.0), 6.6)])
    relief(stone, W, rect(wy(-2.7), wy(Y0), 0, TOP), 0, [hallWindow(W, wy(-5.75), 1.5), doorway(W, wy(-5.6), 6.75)])
    // the sill string, and the cornice
    const line = (f: Face, u0: number, u1: number) => { ledge(stone, f, u0, u1, 7.4, 0.2, 0.34); if (D) box(stone, f, u0, u1, 14.95, 15.33, -0.02, 0.15, 't') }
    line(S, sx(X0) - 0.15, sx(X1) + 0.1); line(N, nx(-48.9), nx(X0) + 0.15); line(W, wy(Y1) - 0.15, wy(4.85)); line(W, wy(-2.75), wy(Y0) + 0.15)
    // buttresses, those at the west corners set diagonally
    const st: XY[] = [[0.85, 7.3], [0.68, 11.4], [0.52, 13.3]]
    for (const [x, w] of [[-54.5, 0.95], [-49.35, 0.95], [-41.25, 1.35]] as XY[]) buttress(K, S, sx(x), w, st, 14.4)
    for (const [x, w] of [[-54.35, 1.0], [-49.47, 0.7]] as XY[]) buttress(K, N, nx(x), w, st, 14.4)
    buttress(K, faceAt(X0, Y0, -135), 0, 1.0, st, 14.4); buttress(K, faceAt(X0, Y1, 135), 0, 1.0, st, 14.4)
    // the roof: hipped at both ends, the tower standing in the west hip
    const o = 0.4, th = 0.25, x0 = X0 - 0.33, x1 = X1 + o, y0 = Y0 - o, y1 = Y1 + o, a: V3 = [-56.3, 1.1, 22], b: V3 = [-46, 1.1, 22], z = (p: XY): V3 => [p[0], p[1], EAVE]
    const sw: XY = [x0, y0], se: XY = [x1, y0], ne: XY = [x1 - 0.55, y1], nw: XY = [x0, y1]
    facing(slate, [z(sw), z(se), b, a], [0, -99, 99]); facing(slate, [z(ne), z(nw), a, b], [0, 99, 99]); facing(slate, [z(se), z(ne), b], [99, 0, 99])
    for (const [c, y] of [[nw, 4.75], [sw, -2.65]] as [XY, number][]) { const t = (c[1] - y) / (c[1] - a[1]); facing(slate, [z(c), [x0, y, EAVE], [x0 + (a[0] - x0) * t, y, EAVE + (22 - EAVE) * t]], [-99, y, 99]) }
    for (const [p, q, w0, w1] of [[sw, se, [X0, Y0], [X1, Y0]], [se, ne, [-41.1, Y0], [-41.6, Y1]], [ne, nw, [-41.2, Y1], [X0, Y1]], [nw, [x0, 4.75], [X0, Y1], [X0, 4.75]], [[x0, -2.65], sw, [X0, -2.65], [X0, Y0]]] as XY[][]) {
      const v = (c: XY, h: number): V3 => [c[0], c[1], h]
      slate.quad(v(p, EAVE - th), v(q, EAVE - th), v(q, EAVE), v(p, EAVE))
      facing(slate, [v(p, EAVE - th), v(q, EAVE - th), v(w1, EAVE - th), v(w0, EAVE - th)], [p[0], p[1], -99])
    }
    if (D) {
      for (const [p, q] of [[a, b], [a, z(nw)], [a, z(sw)], [b, z(se)], [b, z(ne)]] as V3[][]) ridge(p, q)
      for (const y of [5.02, -2.92]) post(slate, X0 - 0.18, y, 0.08, 0.08, 3.6, EAVE - th + 0.02, 0, 'b') // downpipes in the corners by the tower
    }
  }
  /** A ridge or hip roll. */
  function ridge(p: V3, q: V3) {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), sx = (-(q[1] - p[1]) / l) * 0.14, sy = ((q[0] - p[0]) / l) * 0.14
    const v = (c: V3, s: number, h: number): V3 => [c[0] + sx * s, c[1] + sy * s, c[2] + h]
    for (const s of [-1, 1]) facing(slate, [v(p, s, -0.1), v(q, s, -0.1), v(q, 0, 0.09), v(p, 0, 0.09)], [p[0] + sx * s * 99, p[1] + sy * s * 99, 99])
  }

  function tower() {
    const ty0 = -2.75, ty1 = 4.85, f = faceAt(-62.05, 0, 180)
    relief(stone, f, rect(wy(ty1), wy(ty0), 0, 15.15), 0, [hallWindow(f, wy(1.15), 1.55)])
    for (const [y, s] of [[ty1, 1], [ty0, -1]] as XY[]) { const g = faceAt(-61.8, y, 90 * s); plate(stone, g, rect(-0.25, 0.25, 0, 15.15), 0, 0) }
    ledge(stone, f, wy(ty1) - 0.18, wy(ty0) + 0.18, 7.4, 0.2, 0.34)
    ledge(stone, f, wy(ty1) - 0.18, wy(ty0) + 0.18, 15.1, 0.18, 0.3)
    for (const [y, s] of [[ty1, 1], [ty0, -1]] as XY[]) { const g = faceAt(-61.8, y, 90 * s), a = s > 0 ? -0.2 : -0.25; ledge(stone, g, a, a + 0.45, 7.4, 0.18, 0.34); ledge(stone, g, a, a + 0.45, 15.1, 0.18, 0.3) }
    // the shaft over the roofs, and the bell stage
    const r = (i: number, o: number, z: number): V3[] => [[-62 + i - o, ty0 + 0.02 + i - o, z], [-54.4 - i + o, ty0 + 0.02 + i - o, z], [-54.4 - i + o, ty1 - 0.02 - i + o, z], [-62 + i - o, ty1 - 0.02 - i + o, z]]
    const plan = r(0, 0, 0).map(([x, y]: V3): XY => [x, y])
    prism(stone, plan, 15.0, 22.05)
    stone.loft([r(0.05, 0, 21.8), r(0, 0.17, 21.85), r(0, 0.17, 22.0), r(0.05, 0, 22.2)])
    const q = r(0.05, 0, 0).map(([x, y]: V3): XY => [x, y])
    for (let i = 0; i < 4; i++) {
      const g = edgeFace(q[i], q[(i + 1) % 4]), hw = 0.44, cuts: Cut[] = [-1.45, 1.45].map((u: number): Cut => D
        ? { p: roundArch(u, 0.62, 22.5, 25.35, 6), d: -0.2, in: [belfry(K, g, u, hw, 22.62, 25.17, 9, -0.2)] } : belfry(K, g, u, 0.55, 22.55, 25.25, 0))
      relief(stone, g, rect(-g.half, g.half, 22.0, 26.15), 0, cuts)
      if (i !== 1) clock(g, 0, 23.95)
    }
    if (D) for (const [y, z] of [[3.9, 21.1], [-1.85, 21.1], [3.9, 16.3], [-1.85, 16.3]] as XY[]) box(slate, faceAt(-62, 0, 180), wy(y) - 0.07, wy(y) + 0.07, z - 0.3, z + 0.3, -0.02, 0.1) // iron wall anchors
  }
  /** The skeleton dials between the bell openings: a gilded ring with bars for numerals. */
  function clock(f: Face, u: number, z: number) {
    if (!D) { strip(gold, f, disc(u, z, 0.7, 10, 0), 0.26, 0, 0.06, true); bar(gold, f, [u, z], [u + 0.5, z - 0.12], 0.14, 0, 0.06); bar(gold, f, [u, z], [u + 0.2, z + 0.36], 0.14, 0, 0.06); return }
    strip(gold, f, disc(u, z, 0.82, 24, 0), 0.07, -0.02, 0.09, true); strip(gold, f, disc(u, z, 0.44, 16, 0), 0.05, -0.02, 0.09, true)
    for (let i = 0; i < 12; i++) { const a = (Math.PI * i) / 6; bar(gold, f, [u + 0.46 * Math.cos(a), z + 0.46 * Math.sin(a)], [u + 0.8 * Math.cos(a), z + 0.8 * Math.sin(a)], 0.12, -0.02, 0.09, false) }
    bar(gold, f, [u - 0.12, z + 0.03], [u + 0.72, z - 0.16], 0.07, -0.02, 0.15); bar(gold, f, [u - 0.05, z - 0.1], [u + 0.26, z + 0.44], 0.09, -0.02, 0.15); plate(gold, f, disc(u, z, 0.1, 8), -0.02, 0.17)
  }

  function spire() {
    const cx = -58.2, cy = 1.05, ze = 26.2, zk = 29.8, zt = 50.4, k = Math.SQRT2 - 1
    const lean = (z: number): XY => [cx - (0.3 * (z - ze)) / (zt - ze), cy - (0.7 * (z - ze)) / (zt - ze)]
    const oct = (z: number, a: number): V3[] => { const [x, y] = lean(z); return ([[1, -k], [1, k], [k, 1], [-k, 1], [-1, k], [-1, -k], [-k, -1], [k, -1]] as XY[]).map(([u, v]: XY): V3 => [x + a * u, y + a * v, z]) }
    const hx = 4.2, hy = 4.2, th = 0.16, sq = (z: number, i = 0): V3[] => ([[1, -1], [1, 1], [-1, 1], [-1, -1]] as XY[]).map(([u, v]: XY): V3 => [cx + u * (hx - i), cy + v * (hy - i), z])
    const e = sq(ze), u = sq(ze - th), w = sq(ze - th, 0.55), o = oct(zk, 3.28), tip = oct(zt, 0.13), up: V3 = [cx, cy, 0]
    const out = (q: V3[]) => { const m = [0, 1, 2].map((i: number) => q.reduce((s: number, p: V3) => s + p[i] / q.length, 0)); facing(slate, q, [cx + (m[0] - cx) * 9, cy + (m[1] - cy) * 9, 60]) }
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      out([e[i], e[j], o[2 * i + 1], o[2 * i]]) // the flare under a side of the octagon
      out([e[j], o[(2 * i + 2) % 8], o[2 * i + 1]]) // and at a corner
      slate.quad(u[i], u[j], e[j], e[i]); facing(slate, [u[i], u[j], w[j], w[i]], [up[0], up[1], -99])
    }
    slate.loft([o, tip])
    // a hatch in the west side, a small gable standing off the slates
    { const z = 32.6, a = (h: number) => 3.28 - (3.15 * (h - zk)) / (zt - zk), x = (h: number) => lean(h)[0] - a(h), y = lean(z)[1] - 0.1, l: V3 = [x(z) - 0.02, y + 0.42, z], r: V3 = [x(z) - 0.02, y - 0.42, z], t: V3 = [x(z) - 0.28, y, z + 0.85], b: V3 = [x(z + 1.35) + 0.02, y, z + 1.35]
      facing(slate, [l, r, t], [-99, y, z]); facing(slate, [l, t, b], [x(z), 99, z + 60]); facing(slate, [r, t, b], [x(z), -99, z + 60])
    }
    // cap, ball, cross and cock
    const [x, y] = lean(zt)
    if (D) { const c = (z: number, a: number) => oct(z, a); slate.loft([c(49.4, 0.26), c(49.4, 0.35), c(50.3, 0.22), c(51.15, 0.12)]) }
    post(slate, x, y, D ? 0.05 : 0.08, D ? 0.05 : 0.08, 50.3, 53.1, 0, '')
    ball(trim, x, y, 51.5, 0.36, D ? 12 : 6)
    const f = faceAt(x, y, -50)
    if (D) { ext(slate, f, [[-0.04, 52.4], [0.04, 52.4], [0.04, 52.48], [-0.04, 52.48]], -0.45, 0.45); ext(slate, faceAt(x, y, 40), [[-0.04, 52.4], [0.04, 52.4], [0.04, 52.48], [-0.04, 52.48]], -0.45, 0.45) }
    const cock: XY[] = D ? [[-0.12, 52.98], [0.14, 52.98], [0.3, 53.2], [0.34, 53.42], [0.5, 53.5], [0.36, 53.62], [0.28, 53.74], [0.16, 53.6], [0.02, 53.32], [-0.2, 53.3], [-0.42, 53.66], [-0.62, 53.56], [-0.6, 53.3], [-0.4, 53.08]] : [[-0.2, 52.98], [0.24, 52.98], [0.42, 53.65], [0, 53.3], [-0.5, 53.65]]
    plate(gold, f, cock, -0.05, 0.05); plate(gold, { ...f, nx: -f.nx, ny: -f.ny }, cock.map(([a, z]: XY): XY => [-a, z]).reverse(), 0.04, 0.05)
  }

  function east() {
    const zs = 6.1, ya = -4.0, yb = 6.1
    // the middle: a wall with a great blind arch behind the crucifix (photos from the court)
    const cuts: Cut[] = [], great = arch(0.4, 3.1, 6.35, 10.2, 14.4, D ? 9 : 4)
    if (D) { cuts.push({ p: rect(0.52, 1.12, 4.95, 5.55), d: -0.25, m: win }); moulding(E, great, 0.3) }
    relief(stone, E, rect(ya, yb, 0, TOP), 0, [...cuts, blind(great, 0.28)])
    if (D) for (const u of [0.67, 0.82, 0.97]) bar(slate, E, [u, 4.95], [u, 5.55], 0.035, -0.25, -0.12)
    // the aisles' ends, in line with the outer faces of the corner piers
    const s = edgeFace([X1, Y0], [X1, ya]), n = edgeFace([-40.65, yb], [-41.2, Y1])
    relief(stone, s, rect(-s.half, s.half, 0, TOP), 0, [])
    // on the north the glazed entrance at the end of the atrium's walk
    relief(stone, n, rect(-n.half, n.half, 0, TOP), 0, D ? [{ p: rect(7.35 - n.y, 9.55 - n.y, 3.42, 7.5), d: -0.16, m: win }] : [])
    if (D) { for (const y of [7.35, 8.1, 8.8, 9.55]) bar(slate, n, [y - n.y, 3.42], [y - n.y, 7.5], 0.1, -0.16, 0.05); bar(slate, n, [7.35 - n.y, 5.9], [9.55 - n.y, 5.9], 0.1, -0.16, 0.05) }
    stone.quad([X1, ya, 0], [XE, ya, 0], [XE, ya, TOP], [X1, ya, TOP]); stone.quad([XE, yb, 0], [-40.65, yb, 0], [-40.65, yb, TOP], [XE, yb, TOP])
    for (const u of [ya, yb]) buttress(K, E, u, 0.9, [[0.75, zs - 0.1], [0.62, 13.3]], 14.3)
    for (const [f, a, b] of [[E, ya, yb], [s, -s.half, s.half], [n, -n.half, n.half]] as [Face, number, number][]) { ledge(stone, f, a, f === n ? 6.9 - n.y : b, zs, 0.18, 0.34); if (D) box(stone, f, a, b, 14.95, 15.33, -0.02, 0.15, 't') }
    // the crucifix under its slated canopy
    const c = 0.55, b = -0.28
    ext(slate, E, [[b, 10.12], [0.75, 9.95], [0.75, 10.1], [b, 11.1]], c - 2.1, c + 2.1, [3])
    box(slate, E, c - 0.15, c + 0.15, 6.6, 10.05, b, b + 0.16, 't'); box(slate, E, c - 1.35, c + 1.35, 9.05, 9.33, b, b + 0.24)
    if (D) {
      box(stone, E, c - 0.3, c + 0.3, 6.26, 6.62, b, 0.1)
      const d = b + 0.15
      for (const k of [-1, 1]) bar(trim, E, [c + k * 0.12, 8.85], [c + k * 1.05, 9.2], 0.13, d, d + 0.22)
      plate(trim, E, [[c - 0.13, 7.0], [c + 0.13, 7.0], [c + 0.17, 7.9], [c + 0.24, 8.85], [c - 0.24, 8.85], [c - 0.17, 7.9]], d, d + 0.2); plate(trim, E, disc(c, 9.05, 0.14, 8), d, d + 0.28)
      plate(gold, E, [[c - 0.21, 7.7], [c + 0.21, 7.7], [c + 0.2, 8.12], [c - 0.2, 8.12]], d, d + 0.27)
    }
  }

  /** The south porch of 1936: two splayed walls, a bronze door between them, a flat canopy with standing seams. */
  function porch() {
    const p: XY[] = [[-59.45, Y0], [-58.85, -11.6], [-58.4, -11.6], [-58.4, -11.35], [-57.0, -11.35], [-57.0, -11.6], [-56.5, -11.6], [-55.95, Y0]]
    for (let i = 0; i + 1 < p.length; i++) {
      const f = edgeFace(p[i], p[i + 1])
      relief(stone, f, rect(-f.half, f.half, 0, 6.85), 0, i === 3 ? [{ p: rect(-0.66, 0.66, D ? 4.35 : 0, 6.35), d: -0.2, m: slate }] : [])
      if (i === 3 && D) {
        for (const s of [-1, 1]) { plate(win, f, rect(s * 0.52 - 0.11, s * 0.52 + 0.11, 4.5, 6.25), -0.22, -0.13); for (const z of [5.0, 5.6]) bar(slate, f, [s * 0.52 - 0.13, z], [s * 0.52 + 0.13, z], 0.12, -0.2, -0.06); bar(slate, f, [s * 0.36, 4.36], [s * 0.36, 6.34], 0.07, -0.2, -0.05) }
        for (const z of [4.45, 4.98, 5.62, 6.28]) bar(slate, f, [-0.33, z], [0.33, z], 0.1, -0.2, -0.11)
        bar(gold, f, [-0.24, 5.05], [-0.24, 5.55], 0.05, -0.2, -0.04)
        box(slate, f, -0.8, 0.8, 6.38, 6.72, 0, 0.36); box(gold, f, -0.11, 0.11, 6.46, 6.64, 0.33, 0.43) // the lintel with its chalice
      }
    }
    ext(slate, S, [[-0.02, 6.8], [2.3, 6.8], [2.3, 7.16], [-0.02, 7.16]], sx(-59.7), sx(-55.7), [3])
    if (D) { const f = faceAt(S.x, Y0 - 2.3, -90); for (let i = 0; i <= 8; i++) box(slate, f, sx(-59.7) + i * 0.485, sx(-59.7) + i * 0.485 + 0.06, 6.8, 7.2, -0.02, 0.07) }
  }

  /** The low annex along the north wall. */
  function annex() {
    const y = 14.1, x0 = -60.9, x1 = -48.95, f = faceAt(-51, y, 90), w = faceAt(x0, 0, 180)
    relief(stone, f, rect(nx(x1), nx(x0), 0, 6.15), 0, [{ p: rect(nx(-57.72) - 1.0, nx(-57.72) + 1.0, 0, 6.0), d: -0.18, m: slate, in: D ? [{ p: rect(nx(-57.72) - 0.62, nx(-57.72) + 0.62, 0, 5.75), d: -0.55, m: slate }] : [] }])
    relief(stone, w, rect(wy(y), wy(Y1), 0, 6.15), 0, [])
    const r = (o: number, z: number): V3[] => [[x0 - o, Y1, z], [x1, Y1, z], [x1, y + o, z], [x0 - o, y + o, z]], q = [r(-0.05, 6.08), r(0.2, 6.08), r(0.2, 6.72)]
    facing(slate, q[1], [-55, 13, -99]); facing(slate, q[2], [-55, 13, 99])
    slate.quad(q[1][3], q[1][0], q[2][0], q[2][3]); slate.quad(q[1][2], q[1][3], q[2][3], q[2][2])
    if (D) for (let i = 0; i <= 23; i++) box(slate, faceAt(-51, y + 0.2, 90), nx(x0 - 0.2) - 0.05 - i * 0.515, nx(x0 - 0.2) - i * 0.515, 6.08, 6.76, -0.02, 0.07)
  }

  /** The half-timbered house that leans against the north wall. */
  function house() {
    const x0 = -48.95, x1 = -42.75, yg = 14.2, yu = 14.8, z1 = 7.2, zb = (y: number) => 13.8 - 0.8 * (y - Y1)
    const w = faceAt(x0, 0, 180), e = faceAt(x1, 0, 0), g = faceAt(-51, yg, 90), n = faceAt(-51, yu, 90)
    relief(stone, w, rect(wy(yg), wy(Y1), 0, z1), 0, []); relief(stone, e, rect(Y1, yg, 0, z1), 0, []); relief(stone, g, rect(nx(x1), nx(x0), 0, z1), 0, [])
    facing(trim, [[x0, yg - 0.02, z1], [x1, yg - 0.02, z1], [x1, yu, z1], [x0, yu, z1]], [-45, 14, -99])
    const zt = zb(yu) + 0.05
    relief(trim, w, [[wy(yu), z1], [wy(Y1), z1], [wy(Y1), zb(Y1) + 0.05], [wy(yu), zt]], 0, [{ p: rect(wy(12.95), wy(12.35), 11.0, 12.1), d: -0.12, m: win }])
    relief(trim, e, [[Y1, z1], [yu, z1], [yu, zt], [Y1, zb(Y1) + 0.05]], 0, [])
    const xs = Array.from({ length: 8 }, (_: unknown, i: number) => x0 + 0.1 + ((x1 - x0 - 0.2) * i) / 7)
    relief(trim, n, rect(nx(x1), nx(x0), z1, zt), 0, [1, 2, 4, 5].map((i: number): Cut => ({ p: rect(nx(xs[i + 1]) + 0.12, nx(xs[i]) - 0.12, 9.1, 10.3), d: -0.12, m: win })))
    ext(slate, N, [[-0.2, zb(Y1 - 0.2)], [3.75, zb(Y1 + 3.75)], [3.75, zb(Y1 + 3.75) + 0.22], [-0.2, zb(Y1 - 0.2) + 0.22]], nx(x1 + 0.25), nx(x0 - 0.25), [3])
    // the timbers
    const T = (f: Face, a: XY, b: XY, t = 0.2) => bar(slate, f, a, b, t, 0, D ? 0.1 : 0.07, D)
    for (const y of [yu - 0.1, 13.45, 12.15]) T(w, [wy(y), z1], [wy(y), zb(y) - 0.05])
    for (const z of [z1 + 0.1, 9.0, 10.75]) T(w, [wy(yu), z], [wy(Y1 + 0.6), z])
    T(w, [wy(yu - 0.15), 10.6], [wy(13.6), 7.4], 0.16)
    for (const x of D ? xs : xs.filter((_: number, i: number) => i % 2 === 0 || i === 7)) T(n, [nx(x), z1], [nx(x), zt])
    for (const z of [z1 + 0.1, 8.98, 10.42]) T(n, [nx(x1), z], [nx(x0), z])
    for (const y of [yu - 0.1]) T(e, [y, z1], [y, zt])
    T(e, [Y1, z1 + 0.1], [yu, z1 + 0.1])
  }
}

if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'St. Johann Baptist', [
    // St. Johann is browner than the Münster in every photo, and its tracery weathers dark: no pale trim.
    [m.stone, finish('ruhr-sandstone', 0xb09a7c)], [m.trim, finish('pale-stone', 0xc4b195)], [m.slate, FINISH.slate], [m.gold, finish('gilding', 0xd9b045)], [m.win, PALETTE.window],
  ], { ox: ANCHOR.x, oy: ANCHOR.y, z0: Z0, maxTris: D ? 40000 : 6500, maxBytes: D ? 1500000 : 250000 })
}
