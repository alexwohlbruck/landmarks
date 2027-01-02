/**
 * Marktkirche, Essen: the two eastern bays of the old town church, rebuilt after the war under twin hipped roofs, with the
 * west choir of blue glass that Gerber Architekten added in 2006 (the "Blauer Kubus").
 *
 * Frame while drawing: x east, y north (true, bearing 0) in metres from 7.0125, 51.4572; heights are metres over 70 m a.s.l.
 *
 * SOURCES
 * - Plan: OpenStreetMap relation 22787345 with ways 337205264 to 337205267 and 337205277 (ODbL).
 * - Heights, ridges, roof outline: DOM, DGM and DOP, Geobasis NRW, https://www.opengeodata.nrw.de/produkte/geobasis/,
 *   dl-de/zero-2-0. (LoD2 was read too, but fills the valley between the roofs: not used.)
 * - Photos, all https://commons.wikimedia.org/wiki/File:<title>:
 *   south: Altstadt Essen Marktkirche Gertrudiskirche.jpg (MOs810, CC BY 4.0, 2025: the newest)
 *   south-east: Marktkirche-Essen-2013.jpg (Tuxyso, CC BY-SA 3.0); Marktkirche Essen-Stadtkern.jpg (USt, CC BY-SA 3.0);
 *     Essen 2011 10.jpg (Gryffindor, public domain)
 *   west and south-west: Marktkirche Essen - Blauer Kubus.jpg (Johann H. Addicks, CC BY-SA 3.0); Marktkirche nach Umbau.jpg
 *     (SerapioN, CC BY-SA 4.0); Marktkirche Essen 2013.JPG (Palnatoke, CC BY-SA 3.0)
 *   north, at night: Essen-Weihnachtsmarkt2024-6-Asio.jpg (Asio otus, CC BY-SA 3.0)
 *   inside, for the number of windows and the panes of the glass choir: Essen 2011 18 stitched-2.jpg, 15.jpg, 17.jpg
 *     (Gryffindor, public domain)
 * - The parish's pages on the west choir (50 blue glass elements, panes 2.20 x 1.60 m) and the doors of 2012 (36 golden
 *   crosses of words): https://www.marktkirche-essen.de
 *
 * MEASURED: plan (OSM); from six photos solved together on the plan: eaves 15.4, ridges 21, the south windows, string 7.2,
 *   buttress heads 13.6, the glass choir's top 14.25 and its joints, steel frames, door box, bell turret (tip 29.4, cock 30.9).
 * ESTIMATED: the north windows' places (one night photo), the window in the slanted north-east wall (centred; seen inside
 *   and as a sliver outside), depths of reveals, the slanted wall's line (OSM steps it back by 1 m behind the buttress, but the DOM's
 *   eaves run on without a step: drawn straight under them), the frame on the north side
 *   of the glass choir (mirrored from the south), the slot in the east plinth, the landing's
 *   extent (its height is measured).
 * NIGHT: the uplights on the buttresses are in the 2024 photo. No photo or text found shows the glass choir lit from
 *   outside on an ordinary evening (only installations during the Light Festival), so it stays dark `glass`.
 * LEFT OUT: the Krupp monument and the terrace it stands on, notice cases, banners, bollards, snow guards.
 */
import {
  arch, archHalf, ball, bar, box, buttress, disc, edgeFace, ext, faceAt, facing, grow, lanternStage, ledge, lid, plate, post, prism, rect, relief, rim, ring,
  roundArch, saveModel, type Cut, type Face, type Kit, type XY,
} from './essen-muenster'
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'essen-marktkirche'
/** The anchor in the drawing frame, and the height of y = 0 there. */
const OX = -6, OY = 11.2, Z0 = 0.7

const XW = -13.6, XE = 3.2, YS = 0.27, YN = 22.25
/** The walls' plan: south, east, the slanted north-east wall, north, west. */
const PLAN: XY[] = [[XW, YS], [XE, YS], [XE, 14.0], [0.42, YN], [XW, YN]]
const STR = 7.2, BASE = 4.95, TOP = 14.85, EAVE = 15.42, TH = 0.22, RIDGE = 21

function build(D: boolean) {
  const plaster = new Part(), sand = new Part(), slate = new Part(), ashlar = new Part(), win = new Part(), blue = new Part()
  const K: Kit = { D, wall: sand, trace: sand, win, dark: slate, roof: slate }
  const S = faceAt(0, YS, -90), E = faceAt(XE, 0, 0), N = faceAt(0, YN, 90), W = faceAt(XW, 0, 180), NE = edgeFace(PLAN[2], PLAN[3])

  walls(); plinth(); buttresses(); roof(); turret(); choir(); door()
  return { plaster, sand, slate, ashlar, win, blue }

  /** A pointed window in a flat sandstone surround over a steep dark sill; iron bars, no tracery. */
  function lancet(f: Face, c: number): Cut {
    const hw = 1.06, zt = 13.42, zs = 11.6, w = 0.78, g = -0.4, n = D ? 7 : 4
    ext(slate, f, [[g, STR + 0.02], [0.13, STR + 0.02], [0.13, STR + 0.16], [g, 8.04]], c - w, c + w, [3])
    if (D) {
      for (const s of [-1, 1]) bar(slate, f, [c + s * 0.27, 8], [c + s * 0.27, 12.66], 0.05, g, g + 0.1, false)
      for (const z of [8.95, 9.9, 10.85, 11.8]) { const h = archHalf(w, zs, 13.04, z) - 0.005; bar(slate, f, [c - h, z], [c + h, z], 0.06, g, g + 0.12, false) }
    }
    return { p: arch(c, hw, STR + 0.04, zs, zt, n), d: -0.07, m: sand, side: sand, in: [{ p: arch(c, w, STR + 0.04, zs, 13.04, n), d: g, m: win }] }
  }

  function walls() {
    const z0 = BASE - 0.1, small: Cut[] = [-2.3, -1.3, -0.3].map((x: number): Cut => ({ p: rect(x - 0.36, x + 0.36, 5.45, 6.38), d: -0.25, m: win }))
    relief(plaster, S, rect(XW, XE, z0, TOP), 0, [lancet(S, -8.85), lancet(S, -1.22), ...small])
    relief(plaster, E, rect(YS, 14, z0, TOP), 0, [lancet(E, 9.65)])
    relief(plaster, NE, rect(-NE.half, NE.half, z0, TOP), 0, [lancet(NE, 0)])
    relief(plaster, N, rect(-0.42, -XW, z0, TOP), 0, [lancet(N, 2.6), lancet(N, 8.55)])
    relief(plaster, W, rect(-YN, -YS, z0, TOP), 0, [])
    if (D) for (const x of [-2.3, -1.3, -0.3]) { // the grilles over the little windows
      for (const s of [-0.27, -0.09, 0.09, 0.27]) box(slate, S, x + s - 0.02, x + s + 0.02, 5.36, 6.47, 0.03, 0.1)
      for (const z of [5.6, 5.92, 6.24]) box(slate, S, x - 0.44, x + 0.44, z - 0.02, z + 0.02, -0.02, 0.07)
    }
    // the string, and the cove under the eaves
    if (D) for (const [f, a, b] of [[S, XW, XE], [E, YS, 14], [NE, -NE.half, NE.half], [N, -0.42, -XW], [W, -YN, -12.7], [W, -6, -YS]] as [Face, number, number][]) ledge(plaster, f, a, b, STR - 0.09, 0.08, 0.14)
    const cove = (D ? [[TOP - 0.12, 0], [TOP - 0.06, 0.07], [TOP + 0.08, 0.1], [TOP + 0.22, 0.17], [EAVE - TH + 0.03, 0.34]] : [[TOP - 0.06, 0], [EAVE - TH + 0.03, 0.34]]) as XY[]
    plaster.loft(cove.map(([z, o]: XY) => grow(PLAN, o).map(([x, y]: XY): V3 => [x, y, z])))
  }

  /** The grey ashlar base; on the east it stands out as far as the buttresses, which rest on it. */
  function plinth() {
    const off = [0.12, 0.42, 0.12, 0.12, 0.12], out = grow(PLAN, off)
    for (let i = 0; i < 5; i++) {
      const a = out[i], b = out[(i + 1) % 5], f = edgeFace(a, b), p = PLAN[i], q = PLAN[(i + 1) % 5]
      const slot: Cut[] = i === 1 ? [{ p: rect(2.55 - f.y, 3.35 - f.y, 0, 4.0), d: -0.3, m: slate }] : []
      relief(ashlar, f, rect(-f.half, f.half, 0, BASE), 0, slot)
      facing(ashlar, [[...a, BASE], [...b, BASE], [...q, BASE + 0.08], [...p, BASE + 0.08]] as V3[], [f.x, f.y, 99])
    }
  }

  function buttresses() {
    // [face, middle, width, projection, foot's extra projection, steps between string and head]
    const list: [Face, number, number, number, number, XY[]][] = [
      [S, -12.85, 1.15, 0.68, 0.2, []], [S, -5.17, 1.06, 0.68, 0.2, []], [S, 2.42, 1.25, 0.68, 0.2, []],
      [E, 5.35, 1.15, 0.42, 0, []], [E, 14.02, 1.25, 0.42, 0, []],
      [N, 0.2, 1.4, 0.5, 0.16, []], [N, 5.05, 1.08, 0.5, 0.16, []], [N, 12.83, 1.2, 0.5, 0.16, []],
      [W, -5.1, 1.4, 0.85, 0.15, [[0.72, 10.1]]], [W, -13.63, 1.36, 0.85, 0.15, [[0.72, 10.1]]],
    ]
    for (const [f, u, w, d, e, mid] of list) {
      const first: XY[] = mid.length ? [[d + 0.08, STR], [d, mid[0][1]], [mid[0][0], 13.55]] : [[d + 0.09, STR], [d, 13.55]]
      if (f === W) buttress(K, f, u, w, first, 14.5, BASE - 0.1)
      else { // the shaft over the string gets extra corners for the uplight's fading spot
        const bk = -w / 2 - 0.1, h = w / 2, lip = D ? 0.09 : 0
        ext(sand, f, [[bk, BASE - 0.1], [d + 0.09, BASE - 0.1], [d + 0.09, STR], [d, STR + 0.13], [d, 8.4], [d, 9.9], [d, 13.55], [0, 14.5], [bk, 14.5]], u - h, u + h, [0, 8])
        if (D) {
          ext(sand, f, [[-0.05, STR - 0.1], [d + 0.17, STR - 0.1], [d + 0.17, STR + 0.05], [-0.05, STR + 0.22]], u - h - 0.08, u + h + 0.08)
          ext(sand, f, [[-0.05, 14.44], [d + lip, 13.42], [d + lip, 13.62], [-0.05, 14.68]], u - h - 0.07, u + h + 0.07)
          if (f !== N || u > 1) box(slate, f, u - 0.17, u + 0.17, STR + 0.1, STR + 0.32, d - 0.05, d + 0.16) // the floodlight on the ledge
        }
      }
      // the foot, in the base's grey stone
      if (e) ext(ashlar, f, [[-0.6, 0], [d + e, 0], [d + e, BASE], [d, BASE + 0.12], [-0.6, BASE + 0.12]], u - h2(w), u + h2(w), [0, 4])
    }
    function h2(w: number) { return w / 2 + 0.09 }
  }

  function roof() {
    const y0 = -0.15, y1 = 22.67, e = EAVE, v = (x: number, y: number, z = e): V3 => [x, y, z]
    const sw = v(-14.02, y0), se = v(3.63, y0), bx = v(3.75, 14.55), ne = v(0.95, y1), nw = v(-14.02, y1), vs = v(-5, y0), vn = v(-5.15, y1)
    const ws = v(-9.25, 4.1, RIDGE), wn = v(-9.25, 17.3, RIDGE), es = v(-0.6, 4.1, RIDGE), en = v(-1.9, 17.1, RIDGE), wm = v(-9.25, 10.2, RIDGE), em = v(-0.85, 10.2, RIDGE), ks = v(-5.05, 5.8), kn = v(-5.1, 14.6)
    const up = (...q: V3[]) => facing(slate, q, [q.reduce((s: number, p: V3) => s + p[0] / q.length, 0), q.reduce((s: number, p: V3) => s + p[1] / q.length, 0), 999])
    up(sw, vs, ws); up(vs, se, es); up(vn, nw, wn); up(ne, vn, en) // hips
    up(nw, sw, ws, wn); up(se, bx, em); up(se, em, es); up(bx, ne, en); up(bx, en, em) // outer slopes
    up(vs, ks, wm); up(vs, wm, ws); up(kn, vn, wn); up(kn, wn, wm) // the west roof's inner slopes
    up(vs, es, em); up(vs, em, ks); up(kn, em, en); up(kn, en, vn) // the east roof's
    up(ks, em, wm); up(kn, wm, em) // the roof between them
    const r = [sw, se, bx, ne, nw]
    for (let i = 0; i < 5; i++) { const a = r[i], b = r[(i + 1) % 5]; slate.quad([a[0], a[1], e - TH], [b[0], b[1], e - TH], b, a) }
    lid(slate, r.map((p: V3): XY => [p[0], p[1]]), e - TH, false)
    if (D) {
      const roll = (p: V3, q: V3) => { // ridge and hip tiles
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]), sx = (-(q[1] - p[1]) / l) * 0.13, sy = ((q[0] - p[0]) / l) * 0.13, k = (c: V3, s: number, h: number): V3 => [c[0] + sx * s, c[1] + sy * s, c[2] + h]
        for (const s of [-1, 1]) facing(slate, [k(p, s, -0.1), k(q, s, -0.1), k(q, 0, 0.08), k(p, 0, 0.08)], [p[0] + sx * s * 99, p[1] + sy * s * 99, 99])
      }
      for (const [p, q] of [[ws, wn], [es, em], [em, en], [wm, em], [sw, ws], [se, es], [nw, wn], [ne, en]]) roll(p, q)
      // downpipes
      for (const [x, y, z] of [[XW - 0.1, 3.85, BASE - 0.05], [-5.05, YS - 0.1, 14.5], [XE + 0.1, 4.6, BASE], [-5.1, YN + 0.1, 14.5]]) post(slate, x, y, 0.06, 0.06, z, EAVE - TH + 0.02, 0, 'b')
    }
  }

  /** The bell turret on the roof between the two: a slated foot, an open eight-sided bell stage, a slender spire. */
  function turret() {
    const x = -4.65, y = 10.2, R = 1.02, o = (r: number, z: number) => ring(x, y, r, 8, 22.5, z), z0 = 21.75, z1 = 23.62
    slate.loft([o(R, 19.2), o(R, z0 - 0.1), o(R + 0.1, z0 - 0.04), o(R + 0.1, z0 + 0.06), o(R - 0.1, z0 + 0.12)]); slate.cap(o(R - 0.1, z0 + 0.12), true)
    if (!D) lanternStage(slate, slate, x, y, R - 0.04, z0 + 0.1, 23.38, 1.12, false)
    else {
      const p = o(R - 0.05, 0).map((v: V3): XY => [v[0], v[1]]), q = o(R - 0.2, 0).map((v: V3): XY => [v[0], v[1]])
      for (let i = 0; i < 8; i++) { // one arched opening a side, open right through
        const j = (i + 1) % 8, f = edgeFace(p[i], p[j]), b = edgeFace(q[j], q[i]), g = { ...f, x: b.x, y: b.y }, hw = 0.26, za = z0 + 0.1, a = roundArch(0, hw, za, 23.2, 6)
        relief(slate, f, rect(-f.half, f.half, za, z1), 0, [{ p: a, d: 0, open: true }])
        relief(slate, b, rect(-b.half, b.half, za, z1), 0, [{ p: a, d: 0, open: true }])
        rim(slate, g, a, 0, (f.x - b.x) * f.nx + (f.y - b.y) * f.ny, true)
      }
      const c = (r: number, z: number) => ring(x, y, r, 10, 0, z)
      sand.loft([c(0.36, 22.3), c(0.3, 22.42), c(0.2, 22.8), c(0.12, 22.95)]); sand.cap(c(0.36, 22.3), false); sand.cap(c(0.12, 22.95), true)
      post(slate, x, y, 0.05, 0.05, 22.93, z1, 0, ''); slate.cap(o(R - 0.1, z1 - 0.02), false)
    }
    const eave = o(1.17, 23.68), lo = o(1.17, 23.56)
    slate.loft([lo, eave, o(0.95, 24.15), o(0.78, 24.75), o(0.07, 29.4)]); slate.cap(o(0.07, 29.4), true); slate.cap(lo, false)
    post(slate, x, y, D ? 0.035 : 0.06, D ? 0.035 : 0.06, 29.3, 30.21, 0, 't')
    ball(slate, x, y, 29.66, D ? 0.17 : 0.2, D ? 10 : 6)
    const cock: XY[] = (D ? [[-0.12, 30.18], [0.12, 30.18], [0.28, 30.4], [0.36, 30.72], [0.46, 30.8], [0.36, 30.88], [0.26, 30.92], [0.14, 30.74], [-0.02, 30.52], [-0.2, 30.55], [-0.32, 30.8], [-0.52, 30.76], [-0.58, 30.52], [-0.44, 30.3]] : [[-0.16, 30.18], [0.2, 30.18], [0.42, 30.9], [0, 30.5], [-0.55, 30.8]]) as XY[]
    const f = faceAt(x, y, -90), m = cock.map(([u, z]: XY): XY => [-u, z]) // its beak to the west
    plate(sand, f, [...m].reverse(), -0.05, 0.05); plate(sand, faceAt(x, y, 90), cock, 0.045, 0.05)
  }

  /** The west choir: panes of blue glass on a concrete foot, held by steel frames that stand clear of it. */
  function choir() {
    const x0 = -17.81, y0 = 5.99, y1 = 12.74, zf = 4.5, zt = 14.27, q = 0.1, gap = D ? 0.025 : 0.04
    const body: XY[] = [[XW + 0.05, y1 - q], [x0 + q, y1 - q], [x0 + q, y0 + q], [XW + 0.05, y0 + q]]
    prism(slate, body, zf - 0.05, zt - q); lid(slate, body, zt - q)
    // the foot
    const fo: XY[] = [[XW, y1 - 0.02], [x0 + 0.02, y1 - 0.02], [x0 + 0.02, y0 + 0.02], [XW, y0 + 0.02]]
    prism(ashlar, fo, 0, zf - 0.03); lid(ashlar, fo, zf - 0.03)
    const fw = faceAt(x0 + q, 0, 180), fs = faceAt(0, y0 + q, -90), fn = faceAt(0, y1 - q, 90), rows = 6, dz = (zt - zf) / rows
    const panes = (f: Face, a: number, b: number, n: number) => { for (let i = 0; i < n; i++) for (let k = 0; k < rows; k++) { const u = a + ((b - a) * i) / n, z = zf + dz * k; plate(blue, f, rect(u + gap, u + (b - a) / n - gap, z + gap, z + dz - gap), 0, q) } }
    panes(fw, -y1, -y0, 3); panes(fs, x0 + q, XW + 0.05, 2); panes(fn, -XW - 0.05, -x0 - q, 2)
    for (let i = 0; i < 3; i++) for (let k = 0; k < 2; k++) { // the glass roof
      const xa = x0 + q, w = (XW + 0.05 - xa) / 2, a = xa + w * k + gap, b = a + w - 2 * gap, c = y0 + q + ((y1 - y0 - 2 * q) * i) / 3 + gap, d = c + (y1 - y0 - 2 * q) / 3 - 2 * gap, r = (z: number): V3[] => [[a, c, z], [b, c, z], [b, d, z], [a, d, z]]
      blue.loft([r(zt - q), r(zt)]); blue.cap(r(zt), true)
    }
    // the frames: flat steel posts, an arm back over the glass, and point fixings at every joint
    for (const [f, u] of [[faceAt(x0, 0, 180), -8.24], [faceAt(x0, 0, 180), -10.49], [faceAt(0, y0, -90), -15.7], [faceAt(0, y1, 90), 15.7]] as [Face, number][]) {
      const w = D ? 0.06 : 0.08, a = 0.36, b = 0.58
      box(slate, f, u - w, u + w, 0, 14.62, a, b, 'b');
      facing(slate, [[...pt(f, u - w, a), 0], [...pt(f, u + w, a), 0], [...pt(f, u + w, a), 14.45], [...pt(f, u - w, a), 14.45]] as V3[], [...pt(f, u, -9), 7] as V3)
      ext(slate, f, [[-0.75, 14.45], [a, 14.45], [a, 14.62], [-0.75, 14.62]], u - w, u + w, [1])
      box(slate, f, u - w, u + w, zt - 0.02, 14.46, -0.75, -0.6); facing(slate, [[...pt(f, u - w, -0.75), zt - 0.02], [...pt(f, u + w, -0.75), zt - 0.02], [...pt(f, u + w, -0.75), 14.46], [...pt(f, u - w, -0.75), 14.46]] as V3[], [...pt(f, u, -9), 14] as V3)
      if (D) for (let k = 0; k <= rows; k++) for (const s of k === 0 ? [1] : k === rows ? [-1] : [-1, 1]) { const z = zf + dz * k + s * 0.13; box(slate, f, u - 0.035, u + 0.035, z - 0.035, z + 0.035, -0.01, a + 0.01); box(slate, f, u - 0.16, u + 0.16, z - 0.03, z + 0.03, 0.02, 0.09) }
    }
  }
  function pt(f: Face, u: number, d: number): XY { return [f.x - f.ny * u + f.nx * d, f.y + f.nx * u + f.ny * d] }

  /** The dark porch box under the south-west window, its glass doors set with golden crosses. */
  function door() {
    landing()
    const c = -8.87, hw = 0.97, z0 = 4.5, z1 = 6.88, d = 0.92
    ext(slate, S, [[-0.05, 0], [d - 0.16, 0], [d - 0.16, z1], [-0.05, z1]], c - hw, c + hw, [0, 3, 1])
    const f: Face = { ...S, y: S.y - d + 0.16 }
    relief(slate, f, rect(c - hw, c + hw, 0, z1), 0.16, [{ p: rect(c - hw + 0.1, c + hw - 0.1, z0, z1 - 0.1), d: 0, m: win }]); rim(slate, f, rect(c - hw, c + hw, 0, z1), 0, 0.16)
    const cross = (u: number, z: number, r: number, t: number, e: number) => { bar(sand, f, [u - r, z], [u + r, z], t, 0, e); bar(sand, f, [u, z + t / 2], [u, z + r], t, 0, e); bar(sand, f, [u, z - r], [u, z - t / 2], t, 0, e) }
    if (!D) { cross(c, 5.72, 0.55, 0.16, 0.1); return }
    for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) if (k !== 2 || i % 3 === 0) cross(c + (i - 1.5) * 0.42, 4.78 + k * 0.45, 0.12, 0.05, 0.07)
    for (const s of [-1, 1]) { // the handles: one large cross split between the leaves
      bar(sand, f, [c + s * 0.07, 5.33], [c + s * 0.07, 6.02], 0.06, 0, 0.1); for (const z of [5.61, 5.74]) bar(sand, f, [c + s * 0.1, z], [c + s * 0.36, z], 0.045, 0, 0.1)
    }
    bar(slate, f, [c, z0], [c, z1 - 0.1], 0.03, 0, 0.1, false)
  }
  /** The landing before the door, three steps over the square. */
  function landing() {
    for (let i = 0; i < 3; i++) {
      const o = 0.36 * i, z = 4.41 - 0.15 * i, q = (h: number): V3[] => [[-11.5 - o, -2.1 - o, h], [-6.6 + o, -2.1 - o, h], [-6.6 + o, 0.2, h], [-11.5 - o, 0.2, h]]
      ashlar.loft([q(i < 2 ? z - 0.17 : 0), q(z)]); ashlar.cap(q(z), true)
    }
  }
}

/** The uplights: a warm spot on the front of each buttress over the string (photo of 2024); none on the west side. */
const flood = (p: V3, n: V3) => {
  const x = p[0] + OX, y = p[1] + OY, z = p[2] + Z0
  if (n[2] > 0.6 || n[0] < -0.5 || z < STR + 0.06 || z > 9.8 || x < -13.7) return 0
  const front = (y < -0.35 && n[1] < -0.9) || (y > 22.7 && n[1] > 0.9) || (x > 3.5 && n[0] > 0.9)
  return front ? (z < 8 ? 0.95 : 0.4) : 0
}

if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'Marktkirche', [
    [m.plaster, finish('white-render', 0xe6e3dd)], [m.sand, { ...finish('ruhr-sandstone', 0x9b8b76), floodlight: flood }], [m.slate, finish('slate', 0x666b75)],
    [m.ashlar, finish('grey-ashlar', 0xb0ada7)], [m.win, { ...PALETTE.window, color: 0x434f60 }], [m.blue, { ...PALETTE.glass, name: 'glass', color: 0x1f3371 }],
  ], { ox: OX, oy: OY, z0: Z0, maxTris: D ? 40000 : 5000, maxBytes: D ? 1500000 : 250000 })
}
