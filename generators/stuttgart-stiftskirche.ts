/**
 * Stiftskirche, Stuttgart: late Gothic collegiate church (nave and west tower
 * 15th-16th century, choir 14th), rebuilt after 1944 under one great roof.
 *
 *   bun generators/stuttgart-stiftskirche.ts
 *     -> models/stuttgart-stiftskirche.glb and .detail.glb
 *
 * Frame: anchor 9.17792, 48.77669, bearing 316.7: x (model east) runs toward
 * the choir, y (model north) toward the Stiftstrasse side. Heights h are
 * metres above 247 m a.s.l.; LIFT turns them into y. Ground is about 2.4 at
 * the west front, 1.4 in the south, 0.7 at the choir, 2 in the north. Walls and
 * openings come from makeKit in generators/stuttgart-altes-schloss.ts.
 *
 * Sources
 * - OSM (ODbL): way/9727140 and the parts 230756803, 230756807, 230756810.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 *   (surface 2016-04-06, updated 2023-02-11).
 * - Wikipedia (de) "Stiftskirche (Stuttgart)": west tower 61 m, the Apostle
 *   door on the south porch, the relief of 1956 over the south-west door.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Stiftskirche Stuttgart-pjt8.jpg", Pjt56, CC BY 4.0
 *   "Stiftskirche Stuttgart-pjt9.jpg", Pjt56, CC BY 4.0
 *   "Stuttgart Stiftskirche Westturm 952.jpg", GFreihalter, CC BY-SA 4.0
 *   "Stuttgart Stiftskirche Westturm 396.jpg", GFreihalter, CC BY-SA 4.0
 *   "Facade tower - Stiftskirche - Stuttgart - Germany 2017 (2).jpg", José Luiz, CC BY-SA 4.0
 *   "Stuttgart-Stiftskirche-Suedturm.JPG", Joachim Köhler, CC BY-SA 3.0
 *   "Stuttgart - Mitte - Stiftskirche - Ansicht der Türme von Osten an Winterabend.jpg", Roman Eisele, CC BY-SA 4.0
 *   "Stuttgart Stiftskirche 951.jpg", GFreihalter, CC BY-SA 4.0
 *   "Stuttgart Stiftskirche Nordwand Treppenturm.jpg", Andreas Praefcke, CC BY 3.0
 *   "Stuttgart Stiftskirche Nordwand Brunnen.jpg", Andreas Praefcke, CC BY 3.0
 *   "Stuttgart Stiftskirche Nordwesttür.jpg", Andreas Praefcke, CC BY 3.0
 *   "Stiftskirche Stuttgart.jpg", Ikar.us, CC BY 3.0 de
 *   "Stuttgart-AusblickStiftskirche.jpg", BegbertBiggs, CC BY-SA 3.0
 *   "S Stiftskirche und Fruchtkasten.jpg", Xocolatl, CC BY-SA 3.0
 *   "S-Stiftskirche-1.jpg", SchiDD, CC BY-SA 4.0
 *   "S-Stiftskirche-2.jpg", SchiDD, CC BY-SA 4.0
 *   "Aerial image of the Old Castle Stuttgart (view from the east).jpg", Carsten Steger, CC BY-SA 4.0
 *
 * Measured: plan (OSM), nave ridge 32.6 and eaves 14.3 to 14.9, choir ridge
 * 30.1, porch and chapel roofs, tower footprints and tops (DOM1, LoD2).
 * Estimated to about 0.5 m: the stages, galleries and clocks of both towers,
 * from the photo by Pjt56 (pjt9) scaled between surveyed levels; the lantern
 * of the south tower. Its top was checked with a camera fitted to that photo
 * and with the surveyed helm eaves (42.3). Window levels are from the photos.
 * The west tower's top gallery fits DOM1, whose parapet cells read 56 to 57.
 * The west tower has its own darker stone, as in the photos; the south tower's
 * bronze-green lantern shares the slate, to stay within six materials.
 * Plain because no photo shows it: the north cross-gable's wall.
 * Simplified: the gallery tracery is crossed bars, the apostles and buttress
 * figures are turned blocks, each buttress stage has one large and two small
 * pinnacles for its cluster of crocketed ones, window tracery is one ring over the lights.
 * Left out: the 1609 date and other lettering, fountain, lamps, gutters.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, type Hole, type P2 } from './stuttgart-altes-schloss'

const LIFT = -0.25, FOOT = -LIFT

function build(detail: boolean) {
  const wall = new Part(), pale = new Part(), tile = new Part(), slate = new Part(), glass = new Part(), tower = new Part()
  const K = makeKit(detail, LIFT, { wall, pale, glass })
  const { P, dist, at, on, out, face, flat, offset, band, block, arch, facade, ringArc, turned, roof, slabV, shed } = K
  const poly = (p: Part, v: V3[]) => { const L = (q: V3): V3 => [q[0], q[1], q[2] + LIFT]; for (let i = 1; i < v.length - 1; i++) p.tri(L(v[0]), L(v[i]), L(v[i + 1])) }
  const ngon = (c: P2, ap: number, n = 8, ph = Math.PI / 8): P2[] => Array.from({ length: n }, (_, i): P2 => { const t = ph + (i - 1) * 2 * Math.PI / n, r = ap / Math.cos(Math.PI / n); return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] })
  const gothic = (s: number, h0: number, h1: number, w = 2.1, lights = 3): Hole => ({ s, w, h0, h1, head: 'point', d: 0.5, lights, tracery: lights > 1 })
  const slit = (s: number, h0: number, h1: number, w = 0.5): Hole => ({ s, w, h0, h1, head: 'round', d: 0.35, low: false })
  let stone = wall // the stone that string courses and piers are cut from
  const string = (path: P2[], h: number, d = 0.16, t = 0.26, closed = false) => { if (detail || closed) band(stone, path, detail ? d : d + 0.06, 0, h - t / 2, h + t / 2, { closed, inner: false }) }
  /** A pier standing off a wall at c, along n: stages [reach, top], each with a sloped cap, half width hw. */
  const pier = (c: P2, n: P2, hw: number, stages: [number, number][], base: number, tip = 0, every = detail) => {
    const t: P2 = [-n[1], n[0]], q = (s: number, d: number): P2 => [c[0] + t[0] * s + n[0] * d, c[1] + t[1] * s + n[1] * d]
    const st = every ? stages : [[stages[0][0], stages[stages.length - 1][1]] as [number, number]]
    let h = base
    st.forEach(([r, top], i) => {
      const nx = i < st.length - 1 ? st[i + 1][0] : tip ? r - 0.1 : 0, sl = Math.max(0.12, (r - nx) * (i < st.length - 1 ? 1.1 : tip ? 0.8 : 1.2))
      const a = q(hw, r), b = q(-hw, r), c0 = q(hw, -0.5), c1 = q(-hw, -0.5)
      // outside is +n: walk so that the pier lies on the left
      face(stone, b, a, h, top); face(stone, a, c0, h, top); face(stone, c1, b, h, top)
      const e0 = q(hw, nx), e1 = q(-hw, nx)
      stone.quad(P(b, top), P(a, top), P(e0, top + sl), P(e1, top + sl)); stone.tri(P(a, top), P(q(hw, nx), top), P(e0, top + sl)); stone.tri(P(q(-hw, nx), top), P(b, top), P(e1, top + sl))
      if (nx === 0) { face(stone, e0, e1, top, top + sl); stone.quad(P(e1, top), P(e0, top), P(c0, top), P(c1, top)); face(stone, c0, c1, top - 0.8, top) } // its back, over a roof
      if (nx > 0) { face(stone, e0, c0, top, top + sl); face(stone, c1, e1, top, top + sl) }
      if (detail && i < st.length - 1) band(stone, [c1, b, a, c0], 0.07, 0, top - 0.14, top + 0.02, { inner: false, ends: false })
      h = top + sl * (nx > 0 ? 1 : 0)
      if (nx > 0) { if (i === st.length - 1) { stone.quad(P(e1, h), P(e0, h), P(c0, h), P(c1, h)) } }
    })
    if (tip) { const m = q(0, st[st.length - 1][0] / 2 - 0.05), w = Math.min(hw, 0.36), ph = Math.atan2(n[1], n[0]) + Math.PI / 4, k = Math.SQRT2
      turned(stone, m, detail ? [[w * k, h - 0.1], [w * k, h + tip * 0.3], [w * k * 1.2, h + tip * 0.34], [w * k * 0.8, h + tip * 0.42]] : [[w * k, h - 0.1], [w * k, h + tip * 0.3], [0.05, h + tip]], 4, { smooth: false, phase: ph })
      if (detail) carved(stone, m, [[w * k * 0.8, h + tip * 0.42], [0.09, h + tip * 0.9], [0.2, h + tip * 0.94], [0.04, h + tip]], 4, ph) }
  }
  /** Small carved work turned on an axis, one soft normal to a point: crockets, finials, figures. */
  const carved = (p: Part, c: P2, rings: [number, number][], n: number, ph = 0) => {
    const V = (k: number, i: number) => P([c[0] + rings[k][0] * Math.cos(ph + (i % n) / n * 2 * Math.PI), c[1] + rings[k][0] * Math.sin(ph + (i % n) / n * 2 * Math.PI)], rings[k][1])
    const slope = rings.map((_, k) => { let a = 0, b = 0; for (const i of [k - 1, k]) if (i >= 0 && i < rings.length - 1) { const dr = rings[i][0] - rings[i + 1][0], dh = rings[i + 1][1] - rings[i][1], l = Math.hypot(dr, dh); a += dh / l; b += dr / l } const l = Math.hypot(a, b); return [a / l, b / l] })
    const N = (k: number, i: number): V3 => { const t = ph + (i % n) / n * 2 * Math.PI; return [slope[k][0] * Math.cos(t), slope[k][0] * Math.sin(t), slope[k][1]] }
    for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) {
      p.tri(V(k, i), V(k, i + 1), V(k + 1, i + 1), undefined, undefined, undefined, [N(k, i), N(k, i + 1), N(k + 1, i + 1)])
      p.tri(V(k, i), V(k + 1, i + 1), V(k + 1, i), undefined, undefined, undefined, [N(k, i), N(k + 1, i + 1), N(k + 1, i)])
    }
  }
  /** A slender stone pinnacle: shaft, gablet and a crocketed spire; foot at h, H high. */
  const pinnacle = (c: P2, h: number, w: number, H: number, ph: number) => {
    const y = (f: number) => h + H * f, k = Math.SQRT2 * w
    if (detail) {
      turned(stone, c, [[k, h], [k, y(0.36)], [k * 1.35, y(0.38)], [k * 1.35, y(0.41)], [k * 0.72, y(0.47)]], 4, { smooth: false, base: true, phase: ph + Math.PI / 4 })
      carved(stone, c, [[k * 0.72, y(0.47)], [k * 0.56, y(0.6)], [k * 0.95, y(0.63)], [k * 0.46, y(0.66)], [k * 0.34, y(0.78)], [k * 0.68, y(0.81)], [k * 0.24, y(0.84)], [0.05, y(0.94)], [0.2, y(0.965)], [0.03, y(1)]], 4, ph + Math.PI / 4)
      return
    }
    turned(stone, c, [[k, h], [k, y(0.4)], [0.04, y(1)]], 4, { smooth: false, base: true, phase: ph + Math.PI / 4 })
  }
  /** A traceried stone parapet: posts, rails and diagonal lattice; solid when far. */
  const parapet = (part: Part, path: P2[], h: number, H: number) => {
    const n = path.length
    if (!detail) { band(part, path, 0, -0.22, h, h + H, { closed: true, bottom: false }); return }
    band(part, path, 0.03, -0.25, h, h + 0.2, { closed: true, bottom: false }); band(part, path, 0.05, -0.27, h + H - 0.18, h + H, { closed: true })
    for (let i = 0; i < n; i++) {
      const a = path[i], b = path[(i + 1) % n], l = dist(a, b), c = on(a, b), k = Math.max(2, Math.round(l / 0.95)), y0 = h + 0.18, y1 = h + H - 0.16
      block(part, a, b, 0, 0.13, -0.2, 0, y0, y1, { back: true, top: false, bottom: false }); block(part, a, b, l - 0.13, l, -0.2, 0, y0, y1, { back: true, top: false, bottom: false })
      for (let j = 0; j < k; j++) for (const f of [0, 1]) { // the curling tracery, drawn as crossed bars
        const s0 = l * (j + f) / k, s1 = l * (j + 1 - f) / k, w = 0.13, g = 0.06 + 0.05 * f, V = (s: number, y: number, d: number) => P(c(s, d), y), e = s1 > s0 ? 1 : -1
        const q0 = [s0, s0 + e * w, s1, s1 - e * w], up = e > 0
        const F = (d: number, flip: boolean) => { const r = [V(q0[0], y0, d), V(q0[1], y0, d), V(q0[2], y1, d), V(q0[3], y1, d)]; if (flip) part.quad(r[3], r[2], r[1], r[0]); else part.quad(r[0], r[1], r[2], r[3]) }
        F(-g, !up); F(-g - 0.015, up)
      }
    }
  }
  /** A plain iron railing. */
  const railing = (path: P2[], h: number) => {
    if (!detail) { band(slate, path, 0, -0.06, h, h + 0.95, { closed: true, bottom: false }); return }
    for (const y of [0.12, 0.92]) band(slate, path, 0.03, -0.03, h + y, h + y + 0.07, { closed: true })
    for (let i = 0; i < path.length; i++) { const a = path[i], b = path[(i + 1) % path.length], l = dist(a, b), k = Math.round(l / 0.4); for (let j = 0; j < k; j++) block(slate, a, b, l * j / k - 0.025, l * j / k + 0.025, -0.025, 0.025, h, h + 0.92, { back: true, top: false, bottom: false }) }
  }

  // ---- the hall nave: one roof over three aisles
  const EN = 14.9, ES = 14.3, RN = 32.6, RY = -0.5, XW = -26.1, XE = 15.0, YN = 12.1, YS = -13.5
  const NW: P2 = [XW, YN], NE: P2 = [8.0, YN], SW: P2 = [XW, YS], SE: P2 = [2.4, YS]
  const nx = [2.5, -3.05, -8.65, -14.3, -20.0], mid = [5.25, -0.27, -5.85, -11.5, -17.15, -22.9], sN = (x: number) => 8.0 - x
  const nw = facade // north wall, walked east to west
  nw(NE, NW, FOOT, EN, [
    gothic(sN(mid[0]), 6.3, 12.8, 1.9, 1), gothic(sN(mid[1]), 5.2, 12.9), gothic(sN(mid[2]), 5.2, 12.9), gothic(sN(mid[3]), 5.2, 12.9),
    { s: sN(mid[4]), w: 2.0, h0: 10.0, h1: 12.0, head: 'oval', d: 0.5, ring: 0.28 }, { s: sN(mid[4]), w: 1.7, h0: 2.55, h1: 6.3, head: 'point', d: 0.6, fill: slate },
    gothic(sN(mid[5]), 5.6, 12.6)])
  if (detail) {
    // the cusped oculus, the framed portal with its relief field, and the glazing of the plain window
    for (let k = 0; k < 5; k++) { const t = Math.PI / 2 + k * Math.PI * 0.4; ringArc(wall, NE, NW, sN(mid[4]) + 0.52 * Math.cos(t), 11 + 0.52 * Math.sin(t), 0.36, 0, Math.PI * 2, -0.5, -0.38, 0.1, 6) }
    const s = sN(mid[4]); for (const e of [-1, 1]) block(wall, NE, NW, s + e * 1.42 - 0.18, s + e * 1.42 + 0.18, 0, 0.28, FOOT, 6.9); block(wall, NE, NW, s - 1.75, s + 1.75, 0, 0.36, 6.9, 7.15)
    block(wall, NE, NW, s - 0.6, s + 0.6, -0.6, -0.42, 4.7, 5.5); block(wall, NE, NW, s - 0.85, s + 0.85, -0.6, -0.3, 4.4, 4.6)
    for (const h of [7.6, 8.9, 10.2, 11.3]) block(wall, NE, NW, sN(mid[0]) - (h > 11 ? 0.75 : 0.93), sN(mid[0]) + (h > 11 ? 0.75 : 0.93), -0.5, -0.42, h, h + 0.07)
    for (const e of [-0.32, 0.32]) block(wall, NE, NW, sN(mid[0]) + e - 0.03, sN(mid[0]) + e + 0.03, -0.5, -0.4, 6.3, 12.0)
  }
  for (const x of nx) pier([x, YN], [0, 1], 0.45, [[0.6, 5.6], [0.5, 8.6], [0.42, 11.3]], FOOT, 2.8)
  // west ends of the aisles beside the tower
  const TW = { x0: -29.3, x1: -19.0, y0: -5.5, y1: 4.35 }, slope = (y: number) => y > RY ? EN + 0.05 + (YN - y) * (RN - EN) / (YN - RY) : ES + (y - YS) * (RN - ES) / (RY - YS)
  facade(NW, [XW, 3.6], FOOT, EN, [gothic(4.6, 5.4, 13.2, 1.8, 2), { s: 6.6, w: 1.3, h0: 2.8, h1: 4.9, fill: slate, d: 0.3 }])
  poly(wall, [[XW, YN, EN], [XW, 3.6, EN], [XW, 3.6, slope(3.6)]])
  facade([XW, -4.8], SW, FOOT, ES, [gothic(4.9, 4.8, 12.0, 1.7, 2)]); poly(wall, [[XW, -4.8, ES], [XW, YS, ES], [XW, -4.8, slope(-4.8)]])
  if (detail) { const c = on(NW, [XW, 3.6]); for (const [s, h] of [[5.2, 16.6], [6.9, 20.0]]) { void c; block(glass, NW, [XW, 3.6], s - 0.22, s + 0.22, -0.2, 0.05, h, h + 1.5) } }
  pier([XW, 9.0], [-1, 0], 0.45, [[0.75, 5.4], [0.6, 8.8]], FOOT, 3.2); pier([XW + 0.45, YN], [0, 1], 0.45, [[0.6, 5.4], [0.5, 8.6], [0.42, 11.3]], FOOT, 2.8)
  pier([XW, YN - 0.6], [-1, 0], 0.45, [[0.7, 5.4], [0.55, 11.3]], FOOT, 2.8); pier([XW + 0.2, YS + 0.2], [-Math.SQRT1_2, -Math.SQRT1_2], 0.45, [[1.1, 5.4], [0.9, 9.0], [0.7, 11.3]], FOOT, 2.4)
  // the rebuilt south wall: tall three-light oblongs over small square ones
  const sS = (x: number) => x - XW, tallS = (x: number): Hole => ({ s: sS(x), w: 1.75, h0: 6.9, h1: 12.8, d: 0.45, lights: 3 }), smallS = (x: number): Hole => ({ s: sS(x), w: 1.3, h0: 3.6, h1: 5.4, d: 0.4, lights: 2 })
  facade(SW, SE, FOOT, ES, [tallS(-0.6), tallS(-6.3), tallS(-12.0), tallS(-17.7), smallS(-0.6), smallS(-6.3), smallS(-12.0), { s: sS(-17.7), w: 1.5, h0: 2.0, h1: 4.6, fill: slate, d: 0.5 }, tallS(-23.0)])
  if (detail) { // the relief of the carrying of the cross over the south-west door, kept to blocky figures
    const s = sS(-17.7); block(wall, SW, SE, s - 1.7, s + 1.7, 0, 0.22, 5.0, 5.12); for (const [u, w, h] of [[-1.3, 0.34, 1.2], [-0.75, 0.4, 1.0], [-0.1, 0.5, 0.8], [0.55, 0.4, 1.1], [1.15, 0.34, 1.25]]) block(wall, SW, SE, s + u - w / 2, s + u + w / 2, 0, 0.16, 5.12, 5.12 + h); block(wall, SW, SE, s - 1.0, s + 1.0, 0.1, 0.24, 6.0, 6.14)
  }
  for (const [p, h] of [[[NW, [XW, 3.8]], 5.3], [[[XW, -7.4], SW, SE], 6.1]] as [P2[], number][]) string(p, h, 0.14, 0.24)
  if (detail) { for (let i = 0; i <= nx.length; i++) { const x0 = i ? nx[i - 1] - 0.45 : 8, x1 = i < nx.length ? nx[i] + 0.45 : XW + 0.9; if (i !== 4) string([[x0, YN], [x1, YN]], 5.0 + (i === 0 ? 0.6 : 0), 0.14, 0.24) }
    for (const p of [[NE, NW], [SW, SE]] as P2[][]) { const e = p[0] === NE ? EN : ES; band(wall, p, 0.22, 0, e - 0.63, e - 0.26, { inner: false }) }
    band(wall, [NE, NW, [XW, 4.4]], 0.1, 0, FOOT, 3.0, { inner: false, bottom: false }); }
  // the great roof
  const OV = 0.4, eN: V3[] = [[XE - 0.2, YN + OV, EN - 0.35], [XW + 0.35, YN + OV, EN - 0.35]], eS: V3[] = [[XW + 0.35, YS - OV, ES - 0.35], [9.6, YS - OV, ES - 0.35]], pS = ES - 0.35 + (YS - OV + 10.8) / (YS - OV - RY) * (RN - ES + 0.35)
  roof(tile, [[eN[0], eN[1], [XW + 0.35, RY, RN], [XE - 0.2, RY, RN]], [eS[0], eS[1], [9.6, RY, RN], [XW + 0.35, RY, RN]], [[9.6, -10.8, pS], [XE - 0.2, -10.8, pS], [XE - 0.2, RY, RN], [9.6, RY, RN]]], [eN, eS], 0.2, 0.6)
  poly(wall, [[9.55, YS - OV, 13.5], [9.55, -10.8, 13.5], [9.55, -10.8, pS], [9.55, YS - OV, ES - 0.35]])
  // gable walls with raised copings: west beside the tower, east over the choir roof
  const cope = (x: number, y0: number, y1: number, t: number) => { // sloped slab from (y0) up to (y1), thickness along x
    const a = [y0, slope(y0) + 0.3], b = [y1, slope(y1) + 0.3], q = (x: number, v: number[], d = 0): V3 => [x, v[0], v[1] + d], X0 = x - t / 2, X1 = x + t / 2, dn = -1.1
    const f = y0 > RY ? 1 : -1 // f: the slope falls north (+) or south (-)
    const Q = (p: V3[]) => poly(wall, f < 0 ? p : [...p].reverse())
    Q([q(X0, a), q(X0, b), q(X1, b), q(X1, a)].reverse() as V3[]); Q([q(X0, a), q(X0, a, dn), q(X0, b, dn), q(X0, b)].reverse() as V3[]); Q([q(X1, a, dn), q(X1, a), q(X1, b), q(X1, b, dn)].reverse() as V3[]); Q([q(X0, a, dn), q(X0, a), q(X1, a), q(X1, a, dn)].reverse() as V3[]) }
  cope(XW + 0.17, YN + 0.35, 3.6, 0.5); cope(XW + 0.17, YS - 0.35, -4.8, 0.5); cope(XE - 0.02, 12.6, RY, 0.5); cope(XE - 0.02, -4.4, RY, 0.5)
  poly(wall, [[XE, -4.6, 14], [XE, YN + 0.3, 14], [XE, YN + 0.3, EN], [XE, RY, RN], [XE, -4.6, slope(-4.6)]]); face(wall, [14.55, -4.6], [XE, -4.6], 14, slope(-4.6)) // and its return to the tower
  // small shed dormers in staggered rows
  const kS = (RN - ES) / (RY - YS), kN = (RN - EN) / (YN - RY), lou = (x: number, h: number, n: 1 | -1) => {
    const y = n < 0 ? YS + (h - ES) / kS : YN - (h - EN) / kN; shed(tile, [x, y - 0.0], h, [0, n], 0.95, 0.75, n < 0 ? kS : kN, { back: 0.75, front: slate }) }
  for (const [h, xs] of [[17.2, [-19.5, -11.5, -3.2]], [21.6, [-15.5, -7.2, 1.0]], [26.2, [-11.5, -3.2, 4.6]]] as [number, number[]][]) for (const x of xs) lou(x, h, -1)
  for (const [h, xs] of [[17.6, [-21.5, -11, -0.5]], [22.4, [-15.5, -5.5, 4.0]]] as [number, number[]][]) for (const x of xs) lou(x, h, 1)

  // ---- the south porch with the Apostle door
  { const a: P2 = [2.3, -16.8], b: P2 = [9.5, -16.8], l = 7.2, EP = 14.3, c = on(a, b), DX = 4.15
    const nh0 = 7.5, nh1 = 13.5
    facade(a, b, FOOT, EP, [{ s: DX, w: 2.0, h0: 1.9, h1: 4.8, d: 0.45, fill: slate }, { s: DX, w: 5.6, h0: nh0, h1: nh1, d: 0.35, fill: wall, deep: true }])
    face(wall, b, [9.5, -11], FOOT, EP); facade([2.3, YS + 0.3], a, FOOT, EP, [{ s: 1.8, w: 0.8, h0: 3.6, h1: 5.2, low: false }])
    // the frame: colonnettes, two rows of statues under canopies, the inscription in the middle
    const col = [-2.4, -1.65, -0.9, 0, 0.9, 1.65, 2.4]
    if (detail) {
      for (const e of [-2.72, -2.02, -1.28, -0.52, 0.52, 1.28, 2.02, 2.72]) block(wall, a, b, DX + e - 0.06, DX + e + 0.06, -0.35, -0.12, nh0, nh1, { top: false, bottom: false })
      col.forEach((u, i) => { const m = c(DX + u, -0.15); for (const [h0, on2] of [[11.5, true], [9.45, i !== 3]] as [number, boolean][]) if (on2) {
        turned(wall, m, [[0.12, h0 - 0.35], [0.24, h0 - 0.05], [0.24, h0]], 5, { smooth: false, cap: true }) // corbel
        turned(wall, m, [[0.19, h0], [0.23, h0 + 0.35], [0.17, h0 + 0.95], [0.21, h0 + 1.1], [0.08, h0 + 1.2]], 6, { cap: true }); turned(wall, m, [[0.1, h0 + 1.17], [0.13, h0 + 1.32], [0.07, h0 + 1.45]], 5, { cap: true })
        turned(wall, m, [[0.28, h0 + 1.55], [0.28, h0 + 1.7], [0.03, h0 + 1.97]], 4, { smooth: false, base: true, phase: Math.PI / 4 }) } })
      block(wall, a, b, DX - 0.42, DX + 0.42, -0.35, -0.2, 9.5, 11.0); block(glass, a, b, DX - 0.36, DX + 0.36, -0.35, -0.22, 7.6, 9.3)
      // pulpit balcony on its console, and the cross relief
      turned(wall, c(DX, 0), [[0.12, 6.4], [0.5, 7.1], [0.78, 7.3], [0.78, 7.45]], 10, { cap: true }); K.band(slate, Array.from({ length: 7 }, (_, i): P2 => { const t = Math.PI + i * Math.PI / 6; return [c(DX)[0] + 0.72 * Math.cos(t), -16.8 + 0.72 * Math.sin(t)] }), 0.02, -0.02, 8.3, 8.36, { ends: true })
      for (let i = 0; i <= 6; i++) { const t = Math.PI + i * Math.PI / 6; turned(slate, [c(DX)[0] + 0.72 * Math.cos(t), -16.8 + 0.72 * Math.sin(t)], [[0.03, 7.45], [0.03, 8.3]], 3, { smooth: false }) }
      block(wall, a, b, DX - 0.4, DX + 0.4, 0, 0.12, 5.75, 5.93); block(wall, a, b, DX - 0.09, DX + 0.09, 0, 0.13, 5.4, 6.25)
      K.ring(wall, a, b, { s: DX, w: 2.0, h0: 1.9, h1: 4.8 }, 0.3, 0.14); block(slate, a, b, DX - 2.1, DX - 1.4, 0, 0.08, 3.4, 4.5)
      for (let k = 0; k < 3; k++) for (const h of [2.2, 3.05, 3.9]) for (const e of [-1]) block(slate, a, b, DX + e + 0.12 + k * 0.62, DX + e + 0.62 + k * 0.62, -0.45, -0.38, h, h + 0.68) // bronze door panels
      block(slate, a, b, DX - 0.02, DX + 0.02, -0.45, -0.36, 1.9, 4.8)
      for (const [r, h] of [[2.6, 1.55], [2.15, 1.72], [1.7, 1.89]]) turned(wall, c(DX, 0), [[r, FOOT], [r, h]], 20, { smooth: false, cap: true })
      band(wall, [[2.3, YS], a, b, [9.5, -12]], 0.12, 0, EP - 0.68, EP - 0.3, { inner: false })
    } else for (const u of [-2.0, 2.0]) for (const h of [9.5, 11.6]) block(wall, a, b, DX + u - 0.75, DX + u + 0.75, -0.3, -0.12, h, h + 1.3)
    const g = 0.6, e = EP - 0.25
    const A: V3 = [2.3 - g, -16.8 - g, e], B: V3 = [9.5 + g, -16.8 - g, e], T: V3 = [5.9, -14.2, 18.3], T2: V3 = [5.9, -10.6, 18.3]
    roof(tile, [[A, B, T], [B, [9.5 + g, -10.6, e], T2, T], [[2.3 - g, -12.4, e], A, T, T2]], [[[2.3 - g, -12.4, e], A, B, [9.5 + g, -10.6, e]]], 0.2, 0.6)
    void l }

  // ---- the south tower
  const ST: P2[] = [[7.4, -11.1], [14.6, -11.1], [14.6, -3.9], [7.4, -3.9]], stc: P2 = [11, -7.5]
  for (let i = 0; i < 4; i++) {
    const belfry: Hole = { s: 3.6, w: 2.3, h0: 32.7, h1: 36.8, head: 'point', rise: 1.25, d: 0.6, lights: 3, tracery: true, fill: slate, barPart: wall }
    const hs: Hole[] = [belfry, ...[1.75, 5.45].map((s): Hole => ({ s, w: 0.95, h0: 37.15, h1: 38.1, head: 'oval', d: 0.4, fill: slate }))]
    if (i !== 1) hs.push({ s: 3.6, w: 1.45, h0: 24.5, h1: 28.7, head: 'point', d: 0.6, lights: 2, tracery: true, fill: slate, barPart: wall }); if (i === 0) hs.push(slit(3.6, 20.4, 22.0), slit(3.2, 14.6, 15.7), slit(4.4, 10.2, 11.4))
    facade(ST[i], ST[(i + 1) % 4], i === 0 || i === 1 ? FOOT : 14, 39.2, hs)
    if (detail) for (const s of [1.75, 5.45]) K.ring(wall, ST[i], ST[(i + 1) % 4], { s, w: 0.95, h0: 37.15, h1: 38.1, head: 'oval' }, 0.16, 0.07)
  }
  for (const h of [23.6, 31.8]) string(ST, h, 0.16, 0.26, true)
  string([[9.7, -11.1], ST[1], [14.6, -8.6]], 13.4); string([[9.7, -11.1], ST[1], [14.6, -8.6]], 8.7); string(ST, 18.3, 0.22, 0.3, true)
  if (detail) for (const h of [38.55, 17.75]) for (let i = 0; i < 4; i++) { if (h < 20 && i > 1) continue; const a = ST[i], b = ST[(i + 1) % 4], k = 14; for (let j = 0; j < k; j++) block(wall, a, b, 7.2 * (j + 0.28) / k, 7.2 * (j + 0.72) / k, 0, 0.12, h, h + 0.32, { top: false }) } // arched friezes
  band(wall, ST, 0.62, 0, 38.95, 39.35, { closed: true, inner: false }); flat(wall, offset(ST, 0.62, true), 39.36); if (!detail) flat(wall, offset(ST, 0.62, true), 38.95, false)
  railing(offset(ST, 0.52, true), 39.36)
  { const hw = 3.25, q: P2[] = [[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]].map(([x, y]): P2 => [stc[0] + x, stc[1] + y])
    for (let i = 0; i < 4; i++) facade(q[i], q[(i + 1) % 4], 39.3, 42.5, i === 1 || i === 3 ? [{ s: 1.7, w: 0.9, h0: 40.6, h1: 41.5, d: 0.16 }, { s: 4.6, w: 0.95, h0: 39.45, h1: 41.55, d: 0.16, fill: slate }] : [{ s: 3.25, w: 0.9, h0: 40.6, h1: 41.5, d: 0.16 }], pale)
    // the slate helm: a square flare drawn up into an octagonal shaft
    const ring = (w: number, ch: number, h: number): V3[] => { const c = w * ch, k: P2[] = [[-w + c, -w], [w - c, -w], [w, -w + c], [w, w - c], [w - c, w], [-w + c, w], [-w, w - c], [-w, -w + c]]; return k.map(([x, y]): V3 => P([stc[0] + x, stc[1] + y], h)) }
    const pr: [number, number, number][] = detail ? [[3.85, 0.02, 42.35], [3.1, 0.06, 43.45], [2.45, 0.14, 44.7], [1.95, 0.26, 46.2], [1.55, 0.42, 47.8], [1.2, 0.55, 49.2], [1.08, 0.5858, 50.35]] : [[3.85, 0.02, 42.35], [2.6, 0.12, 44.3], [1.7, 0.4, 47.2], [1.08, 0.5858, 50.35]]
    const r = pr.map(([w, c, h]) => ring(w, c, h)); for (let k = 0; k < r.length - 1; k++) for (let i = 0; i < 8; i++) slate.quad(r[k][i], r[k][(i + 1) % 8], r[k + 1][(i + 1) % 8], r[k + 1][i])
    const lo = ring(3.85, 0.02, 42.2), inn = ring(3.1, 0.02, 42.2); for (let i = 0; i < 8; i++) { slate.quad(lo[i], lo[(i + 1) % 8], r[0][(i + 1) % 8], r[0][i]); slate.quad(inn[i], inn[(i + 1) % 8], lo[(i + 1) % 8], lo[i]) }
    // four gabled sound dormers
    for (let i = 0; i < 4; i++) { const n = out(q[i], q[(i + 1) % 4]), t: P2 = [-n[1], n[0]], V = (s: number, d: number): P2 => [stc[0] + n[0] * d + t[0] * s, stc[1] + n[1] * d + t[1] * s], a = V(-0.85, 2.95), b = V(0.85, 2.95)
      facade(a, b, 43.2, 45.6, [{ s: 0.85, w: 1.2, h0: 43.6, h1: 45.4, d: 0.12, fill: slate }], slate); face(slate, b, V(0.85, 1.5), 43.2, 45.6); face(slate, V(-0.85, 1.5), a, 43.2, 45.6)
      if (detail) for (let k = 0; k < 5; k++) block(slate, a, b, 0.27, 1.43, -0.12, -0.02, 43.72 + k * 0.34, 43.9 + k * 0.34)
      slate.tri(P(a, 45.6), P(b, 45.6), P(V(0, 2.95), 47.3))
      const e = 0.22, A0 = P(V(-0.85 - e, 3.2), 45.2), A1 = P(V(-0.85 - e, 1.3), 45.2), B0 = P(V(0.85 + e, 3.2), 45.2), B1 = P(V(0.85 + e, 1.3), 45.2), T0 = P(V(0, 3.2), 47.35), T1 = P(V(0, 0.9), 47.35)
      slate.quad(B0, B1, T1, T0); slate.quad(A1, A0, T0, T1); slate.quad(T0, T1, B1, B0); slate.quad(T1, T0, A0, A1) }
    // the open lantern with its bell, the spire, ball and cross
    turned(slate, stc, [[1.08, 50.2], [1.32, 50.35], [1.32, 50.55]], 8, { smooth: false, phase: Math.PI / 8, cap: true, base: true })
    for (let i = 0; i < 8; i++) { const t = Math.PI / 8 + i * Math.PI / 4; turned(slate, [stc[0] + 1.08 * Math.cos(t), stc[1] + 1.08 * Math.sin(t)], [[0.15, 50.5], [0.15, 53.05]], 4, { smooth: false, phase: t }) }
    if (detail) { const rl = ngon(stc, 1.04); for (const h of [51.35]) band(slate, rl, 0.03, -0.03, h, h + 0.07, { closed: true }); turned(slate, stc, [[0.42, 51.3], [0.33, 51.55], [0.26, 52], [0.1, 52.15], [0.06, 53.05]], 10, { base: true }) }
    turned(slate, stc, detail ? [[0.9, 52.95], [1.4, 52.95], [1.4, 53.1], [1.1, 53.9], [0.12, 60.1]] : [[0.9, 52.95], [1.4, 53], [1.1, 53.9], [0.12, 60.1]], 8, { smooth: false, phase: Math.PI / 8, base: true })
    turned(pale, stc, [[0.1, 60], [0.27, 60.25], [0.27, 60.45], [0.07, 60.65], [0.06, 62.8]], detail ? 8 : 4, { cap: true }); block(pale, [stc[0], stc[1] - 0.6], [stc[0], stc[1] + 0.6], 0, 1.2, -0.05, 0.05, 61.9, 62.02, { back: true }) }
  // its stair turret in the corner with the choir
  { const c: P2 = [15.7, -9.4], ap = 1.42, q = ngon(c, ap)
    for (let i = 0; i < 8; i++) { const a = q[i], b = q[(i + 1) % 8], vis = i === 0 || i === 1 || i >= 6, w = [0.0, 0.8, 1.6, 2.4][(i + 2) % 8] ?? 0
      facade(a, b, FOOT, 32.6, vis ? [7.4, 11.9, 16.6, 21.2, 25.6, 29.0].map((h): Hole => ({ s: dist(a, b) / 2, w: 0.55, h0: h + w, h1: h + w + 1.15, d: 0.25, low: h > 16 ? undefined : false })) : []) }
    for (const h of [13.4, 23.6, 28.4]) string(q, h, 0.1, 0.2, true); turned(wall, c, [[ap + 0.12, 32.45], [ap + 0.28, 32.65], [ap + 0.28, 32.85], [0.9, 33.7], [0.06, 35.4]], 8, { smooth: false, phase: Math.PI / 8, base: true }) }

  // ---- the choir with its polygon
  const EC = 21.3, C: P2[] = [[14.8, -8.4], [31.9, -8.4], [35.8, -4.9], [35.8, 0.3], [32.5, 4.0], [14.8, 4.0]]
  const cw = (s: number, w = 2.3, lights = 3): Hole => gothic(s, 7.5, 18.4, w, lights)
  facade(C[0], C[1], FOOT, EC, [cw(4.0, 1.7, 2), cw(8.85), cw(14.6)]); facade(C[1], C[2], FOOT, EC, [cw(dist(C[1], C[2]) / 2)]); facade(C[2], C[3], FOOT, EC, [cw(2.6, 2.5), { s: 4.2, w: 0.7, h0: 2.5, h1: 3.1, low: false }]); facade(C[3], C[4], FOOT, EC, [cw(dist(C[3], C[4]) / 2)]); face(wall, C[4], C[5], FOOT, EC)
  const D8 = Math.SQRT1_2, mk = (r: number): [number, number][] => [[r + 0.15, 6.6], [r, 12.6], [r - 0.35, 18.0]]
  pier([20.45, -8.4], [0, -1], 0.48, mk(1.5), FOOT); pier([26.95, -8.4], [0, -1], 0.48, mk(1.5), FOOT); pier([31.9, -8.4], [0.36, -0.93], 0.48, mk(1.6), FOOT); pier([35.8, -4.9], [0.93, -0.37], 0.48, mk(1.6), FOOT); pier([35.8, 0.3], [0.91, 0.42], 0.48, mk(1.6), FOOT); pier([32.5, 4.0], [D8, D8], 0.45, [[0.95, 18.0]], 12); void at
  string(C.slice(0, 5), 6.7, 0.18, 0.3); string(C.slice(0, 5), 1.9, 0.14, 0.24); if (detail) band(wall, C.slice(0, 5), 0.2, 0, EC - 0.5, EC - 0.15, { inner: false })
  const RC = 30.1, XC = 14.5 /* tight against the south tower */, r0: V3 = [XC, -2.2, RC], r1: V3 = [31.9, -2.2, RC], ce = offset(C.slice(0, 5), 0.4).map((p): V3 => [p[0], p[1], EC - 0.25]), cn: V3 = [XC, 4.0 + 0.3, EC - 0.25]
  ce[0] = [XC, -8.8, EC - 0.25]; ce[4] = [32.65, 4.3, EC - 0.25]
  roof(tile, [[ce[0], ce[1], r1, r0], [ce[1], ce[2], r1], [ce[2], ce[3], r1], [ce[3], ce[4], r1], [ce[4], cn, r0, r1]], [[...ce, cn]], 0.2, 0.55)
  if (detail) { const hip = (e: V3) => { const a = e.map((x, i) => x + (r1[i] - x) * 0.04) as V3, l = Math.hypot(a[0] - r1[0], a[1] - r1[1]), t: P2 = [-(a[1] - r1[1]) / l * 0.13, (a[0] - r1[0]) / l * 0.13], U = (v: V3, k: number, z: number): V3 => [v[0] + t[0] * k, v[1] + t[1] * k, v[2] + z]; poly(tile, [U(a, -1, -0.05), U(a, 0, 0.13), U(r1, 0, 0.13), U(r1, -1, -0.05)]); poly(tile, [U(a, 0, 0.13), U(a, 1, -0.05), U(r1, 1, -0.05), U(r1, 0, 0.13)]); poly(tile, [U(a, 1, -0.05), U(a, 0, 0.13), U(a, -1, -0.05)]) }; for (const i of [1, 2, 3, 4]) hip(ce[i]) }
  const kC = (RC - EC + 0.25) / 6.6; for (const [x, h] of [[19.8, 23.2], [25.6, 23.2], [22.6, 26.2]]) shed(tile, [x, -8.8 + (h - EC + 0.25) / kC], h, [0, -1], 0.95, 0.75, kC, { back: 0.75, front: slate })
  shed(tile, [35.0, -2.3], 22.9, [1, 0], 0.95, 0.75, 2.05, { back: 0.95, front: slate })

  // ---- the two-storey chapel and sacristy on the choir's north side
  { const A: P2[] = [[33.1, 3.6], [33.1, 8.0], [31.2, 9.9], [16.3, 9.9]], E = 14.6
    const two = (ss: number[]) => ss.flatMap((s) => [{ ...gothic(s, 4.6, 7.9, 1.35, 2), rise: 1.0 }, { ...gothic(s, 10.6, 13.4, 1.35, 2), rise: 1.0 }])
    facade(A[0], A[1], FOOT, E, two([2.5])); facade(A[1], A[2], FOOT, E, two([dist(A[1], A[2]) / 2])); facade(A[2], A[3], FOOT, E, two([2.0, 6.8, 12.6]))
    pier([33.1, 8.0], [0.92, 0.38], 0.36, [[0.95, 5.0], [0.8, 9.2]], FOOT, 3.0); pier([31.2, 9.9], [0.38, 0.92], 0.36, [[0.95, 5.0], [0.8, 9.2]], FOOT, 3.0); pier([27.4, 9.9], [0, 1], 0.42, [[1.05, 5.0], [0.85, 11.0]], FOOT); pier([21.5, 9.9], [0, 1], 0.55, [[1.05, 5.0], [0.85, 11.0]], FOOT)
    string(A, 9.4, 0.16, 0.28); string(A, 2.3, 0.12, 0.24)
    const e = offset(A, 0.35).map((p): V3 => [p[0], p[1], E - 0.2]), T: V3 = [31.3, 3.9, 19.9], T0: V3 = [XE, 3.9, 19.9]; e[3] = [XE, 10.25, E - 0.2]
    roof(tile, [[e[0], e[1], T], [e[1], e[2], T], [e[2], e[3], T0, T]], [e], 0.2, 0.5); poly(wall, [[33.1, 3.6, E - 0.3], [33.1, 3.6, E + 0.1], [32.5, 3.95, E - 0.3]])
    shed(tile, [24.5, 9.0], 15.6, [0, 1], 0.95, 0.7, 0.85, { back: 0.3, front: slate }) }

  // ---- the north cross-gable block and its polygonal stair
  { const q: P2[] = [[15.1, 5], [15.1, 12.62], [8.0, 12.62], [8.0, 11]], E = 17.0, R = 22.8, xm = 11.55
    face(wall, q[0], q[1], FOOT, E); face(wall, q[1], q[2], FOOT, E); face(wall, q[2], q[3], FOOT, E + 0.2)
    poly(wall, [[15.1, 12.62, E], [8.0, 12.62, E], [xm, 12.62, R]])
    const y1 = YN - (R - EN) / kN - 0.4, g = 0.3, V = (x: number, y: number, h: number): V3 => [x, y, h]
    roof(tile, [[V(15.1 + g, 5.4, E - 0.35), V(15.1 + g, 12.47, E - 0.35), V(xm, 12.47, R), V(xm, y1, R)], [V(8 - g, 12.47, E - 0.35), V(8 - g, 8.0, E - 0.35), V(xm, y1, R), V(xm, 12.47, R)]], [[V(15.1 + g, 5.4, E - 0.35), V(15.1 + g, 12.47, E - 0.35)], [V(8 - g, 12.47, E - 0.35), V(8 - g, 10.2, E - 0.35)]], 0.2, 0.3)
    // coping on the gable
    slabV(wall, [15.5, 12.62], [7.6, 12.62], [[0, E - 0.5], [0.5, E - 0.7], [3.95, R - 0.1], [7.4, E - 0.7], [7.9, E - 0.5], [7.9, E], [3.95, R + 0.45], [0, E]], -0.25, 0.12)
    const c: P2 = [15.6, 11.0], w = ngon(c, 1.3)
    for (let i = 0; i < 8; i++) { const a = w[i], b = w[(i + 1) % 8], lift = [0, 0.9, 1.8][i - 1 < 0 ? 0 : i - 1] ?? 0; facade(a, b, FOOT, 16.2, i >= 0 && i <= 2 ? [4.2, 7.4, 10.6].map((h): Hole => ({ s: dist(a, b) / 2, w: 0.62, h0: h + lift, h1: h + lift + 1.5, d: 0.22, low: false })) : []) }
    turned(slate, c, [[1.1, 16.15], [1.6, 16.15], [1.6, 16.3], [0.05, 18.6]], 8, { smooth: false, phase: Math.PI / 8 }) }

  // ---- the west tower, in its own darker, weathered stone: the square stages
  { const wall = tower, { face, flat, band, block, facade, ringArc, turned, slabV } = makeKit(detail, LIFT, { wall: tower, pale, glass }), poly = (p: Part, v: V3[]) => { for (let i = 1; i < v.length - 1; i++) p.tri(P([v[0][0], v[0][1]], v[0][2]), P([v[i][0], v[i][1]], v[i][2]), P([v[i + 1][0], v[i + 1][1]], v[i + 1][2])) }
  stone = tower
  const W: P2[] = [[TW.x0, TW.y0], [TW.x1, TW.y0], [TW.x1, TW.y1], [TW.x0, TW.y1]], wc: P2 = [(TW.x0 + TW.x1) / 2, (TW.y0 + TW.y1) / 2]
  for (let i = 0; i < 4; i++) {
    const a = W[i], b = W[(i + 1) % 4], l = dist(a, b), m = l / 2, hs: Hole[] = [slit(m, 37.0, 38.3, 0.65)]
    if (i === 3) hs.push(slit(m, 33.3, 34.7), slit(m, 29.6, 31.0), { s: m, w: 1.75, h0: 21.0, h1: 23.4, head: 'round', d: 0.5, fill: slate }, slit(m - 2.6, 21.6, 23.2), slit(m + 2.6, 21.6, 23.2), { ...gothic(m, 11.4, 17.5, 2.7), d: 0.7 }, { s: m, w: 3.0, h0: 2.65, h1: 7.7, head: 'point', d: 1.1, fill: slate })
    else hs.push(slit(m, 33.6, 34.9), slit(m, 30.2, 31.5))
    facade(a, b, FOOT, 38.2, hs)
    // the clock gable: the wall face carried up to the octagon
    const c = on(a, b), g = 2.05
    poly(wall, [[...c(0), 38.2], [...c(l), 38.2], [...c(m + g), 43.05], [...c(m - g), 43.05]] as V3[])
    // broach from the corner to the octagon's slanting side
    const nb = W[(i + 2) % 4], c2 = on(b, nb), l2 = dist(b, nb)
    poly(wall, [[...b, 38.2], [...c2(l2 / 2 - g), 43.05], [...c(m + g), 43.05]] as V3[])
    if (detail) for (const [u, v] of [[0, m - g], [l, m + g]]) { const e = u ? 1 : -1, z = 0.2, A = (s: number, h: number, d: number): V3 => [...c(s, d), h] as V3; const p0 = [u, 38.2], p1 = [v, 43.05], up = [u - e * 0.05, 38.55], up1 = [v - e * 0.05, 42.95]; void up; void up1 // raking moulding of the gable
      const f = [A(p0[0], p0[1] - 0.25, z), A(p0[0], p0[1] + 0.1, z), A(p1[0], p1[1] + 0.1, z), A(p1[0], p1[1] - 0.25, z)]; poly(wall, e > 0 ? f : [...f].reverse())
      const t = [A(p0[0], p0[1] + 0.1, z), A(p0[0], p0[1] + 0.1, -0.2), A(p1[0], p1[1] + 0.1, -0.2), A(p1[0], p1[1] + 0.1, z)]; poly(wall, e > 0 ? t : [...t].reverse())
      const o = [A(p0[0], p0[1] - 0.25, 0), A(p0[0], p0[1] - 0.25, z), A(p1[0], p1[1] - 0.25, z), A(p1[0], p1[1] - 0.25, 0)]; poly(wall, e > 0 ? o : [...o].reverse())
      const k = [A(p0[0], p0[1] + 0.1, -0.2), A(p0[0], p0[1] - 0.4, -0.2), A(p1[0], p1[1] - 0.4, -0.2), A(p1[0], p1[1] + 0.1, -0.2)]; poly(wall, e > 0 ? k : [...k].reverse())
      const x = [A(p0[0], p0[1] + 0.1, z), A(p0[0], p0[1] - 0.25, z), A(p0[0], p0[1] - 0.25, -0.2), A(p0[0], p0[1] + 0.1, -0.2)]; poly(wall, e > 0 ? x : [...x].reverse()) }
    // the dial: dark hour ring, pale ring, red centre, pale numerals and hands
    const cy = 40.25, n = detail ? 28 : 12, disc = (p: Part, r0: number, r1: number, d: number) => { for (let k = 0; k < n; k++) { const x = k / n * 2 * Math.PI, y = (k + 1) / n * 2 * Math.PI, V = (r: number, t: number): V3 => P(c(m + r * Math.cos(t), d), cy + r * Math.sin(t)); if (r0 > 0) p.quad(V(r1, x), V(r1, y), V(r0, y), V(r0, x)); else p.tri(V(0, 0), V(r1, x), V(r1, y)) } }
    disc(slate, 1.62, 2.4, 0.1); disc(pale, 0.95, 1.62, 0.1); disc(tile, 0, 0.95, 0.1)
    ringArc(detail ? pale : slate, a, b, m, cy, 2.46, 0, Math.PI * 2, 0, 0.14, 0.1, n)
    if (detail) { const bar = (t: number, r0: number, r1: number, w: number, d0: number, d1: number) => { const u: P2 = [Math.cos(t), Math.sin(t)], v: P2 = [-u[1], u[0]], q = (r: number, s: number, d: number): V3 => P(c(m + u[0] * r + v[0] * s, d), cy + u[1] * r + v[1] * s), k: [number, number][] = [[r0, -w], [r1, -w], [r1, w], [r0, w]]
        pale.quad(q(...k[0], d1), q(...k[1], d1), q(...k[2], d1), q(...k[3], d1)); for (let j = 0; j < 4; j++) { const x = k[j], y = k[(j + 1) % 4]; pale.quad(q(...x, d0), q(...y, d0), q(...y, d1), q(...x, d1)) } }
      for (let k = 0; k < 12; k++) bar(k * Math.PI / 6, 1.74, 2.26, k % 3 ? 0.07 : 0.13, 0.1, 0.16)
      bar(Math.PI / 2 - 0.35, -0.5, 1.75, 0.07, 0.1, 0.24); bar(Math.PI / 2 + 1.35, -0.4, 1.15, 0.1, 0.1, 0.2) }
  }
  const around = (h: number, d = 0.18, t = 0.32) => string(W, h, d, t, true)
  around(36.35, 0.24, 0.3); around(27.0); if (detail) { string([[-26, TW.y1], W[3], W[0], [-26, TW.y0]], 18.4, 0.2, 0.34); string([[-26, TW.y1], W[3]], 9.4); for (let i = 0; i < 4; i++) { const a = W[i], b = W[(i + 1) % 4], l = dist(a, b), k = 22; for (let j = 0; j < k; j++) block(wall, a, b, l * (j + 0.25) / k, l * (j + 0.75) / k, 0, 0.13, 35.78, 36.2, { top: false, bottom: true }) } }
  { // portal hood and the splayed jambs of the west door and window
    const a = W[3], b = W[0], m = dist(a, b) / 2
    if (detail) { block(wall, a, b, m - 2.35, m + 2.35, 0, 0.35, 8.9, 9.25); for (const e of [-1, 1]) block(wall, a, b, m + e * 2.15 - 0.2, m + e * 2.15 + 0.2, 0, 0.28, FOOT, 8.9)
      for (const [o, d] of [[{ s: m, w: 3.0, h0: 2.65, h1: 7.7, head: 'point' }, 0.12], [{ s: m, w: 3.5, h0: 2.65, h1: 8.15, head: 'point' }, 0.06]] as [Hole, number][]) K.ring(wall, a, b, o, 0.18, d)
      block(wall, a, b, m - 0.1, m + 0.1, -1.1, -0.95, 2.65, 5.4); block(wall, a, b, m - 1.45, m + 1.45, -1.1, -0.9, 5.3, 5.5)
      const o: Hole = { s: m, w: 2.7, h0: 11.4, h1: 17.5, head: 'point' }; K.ring(wall, a, b, o, 0.3, 0.1) } }
  // paired buttresses with figures and pinnacles on the free corners, shorter ones over the roof
  const free: [number, number][] = [[1.8, 9.4], [1.4, 18.2], [1.0, 26.4], [0.6, 30.6]], roofed: [number, number][] = [[1.0, 26.4], [0.6, 30.6]]
  for (const [c, n, st, base] of [[[TW.x0, 3.85], [-1, 0], free, FOOT], [[TW.x0 + 0.55, TW.y1], [0, 1], free, FOOT], [[TW.x0, -4.75], [-1, 0], free, FOOT], [[TW.x1 - 0.55, TW.y1], [0, 1], roofed, 20], [[TW.x1 - 0.55, TW.y0], [0, -1], roofed, 20], [[TW.x1, TW.y1 - 0.5], [1, 0], [[0.6, 30.6]], 25], [[TW.x1, TW.y0 + 0.5], [1, 0], [[0.6, 30.6]], 25]] as [P2, P2, [number, number][], number][]) {
    const ph = Math.atan2(n[1], n[0]), t: P2 = [-n[1], n[0]], q = (s: number, d: number): P2 => [c[0] + t[0] * s + n[0] * d, c[1] + t[1] * s + n[1] * d]
    pier(c, n, 0.5, st, base, 0, true)
    st.forEach(([r, top], i) => {
      const last = i === st.length - 1, H = last ? 5.4 : 6.8
      if (!detail) { pinnacle(q(0, r - 0.34), top - 0.1, 0.48, H, ph); return }
      pinnacle(q(0, r - 0.25), top - 0.1, 0.34, H, ph) // the tall one on the offset, with a small one at each shoulder
      if (!last) for (const e of [-0.5, 0.5]) pinnacle(q(e, st[i + 1][0] - 0.05), top - 0.05, 0.16, 4.2, ph)
    })
    if (detail && base === FOOT) for (const [h, r] of [[4.6, 1.8], [12.9, 1.4], [21.4, 1.0]]) { // canopied figures on the faces of the stages
      const m = q(0, r + 0.12)
      turned(wall, m, [[0.06, h - 0.5], [0.27, h], [0.27, h + 0.12]], 6, { smooth: false, cap: true }); carved(wall, m, [[0.2, h + 0.1], [0.25, h + 0.7], [0.18, h + 1.45], [0.1, h + 1.55], [0.14, h + 1.75], [0.05, h + 1.9]], 6)
      turned(wall, m, [[0.34, h + 2.1], [0.34, h + 2.5], [0.2, h + 2.75], [0.05, h + 4.3]], 4, { smooth: false, base: true, phase: ph + Math.PI / 4 }) } }
  // stair turret in the south-west corner
  { const c: P2 = [-27.75, -5.75], q = ngon(c, 1.45)
    for (let i = 0; i < 8; i++) { const a = q[i], b = q[(i + 1) % 8], w = [0, 0, 0, 0, 1.8, 0, 0.6, 1.2][i]; facade(a, b, FOOT, 36.6, i >= 4 ? [6.2, 9.9, 13.6, 17.3, 21.0, 24.7, 28.4, 32.1].map((h): Hole => ({ s: dist(a, b) / 2, w: 0.5, h0: h + w, h1: h + w + 0.95, d: 0.25, low: i === 5 || i === 7 ? undefined : false })) : []) }
    for (const h of [18.4, 27]) string(q, h, 0.1, 0.2, true); turned(wall, c, [[1.5, 36.4], [1.85, 36.65], [1.85, 36.85], [1.05, 37.7], [0.1, 40.0], [0.18, 40.2], [0.04, 40.5]], 8, { smooth: false, phase: Math.PI / 8, base: true }) }

  // ---- the west tower: the octagon with its three galleries
  const oct = (ap: number) => ngon(wc, ap), gallery = (ap: number, h: number, H: number, inn: number) => {
    const g = oct(ap)
    if (detail) { for (let i = 0; i < 8; i++) { const a = g[i], b = g[(i + 1) % 8], a0 = oct(inn)[i], b0 = oct(inn)[(i + 1) % 8]; wall.quad(P(a0, h - 0.95), P(b0, h - 0.95), P(b, h - 0.3), P(a, h - 0.3)); face(wall, a, b, h - 0.3, h)
        const l = dist(a0, b0), k = 7, c = on(a0, b0); for (let j = 0; j < k; j++) { void c; block(wall, a0, b0, l * (j + 0.28) / k, l * (j + 0.72) / k, 0, 0.3, h - 0.95, h - 0.62, { top: false }) } } } else { const lo = oct(inn); for (let i = 0; i < 8; i++) wall.quad(P(lo[i], h - 0.8), P(lo[(i + 1) % 8], h - 0.8), P(g[(i + 1) % 8], h), P(g[i], h)) }
    flat(wall, g, h); parapet(wall, offset(g, -0.04, true), h, H) }
  gallery(5.3, 43.3, 1.2, 4.6); gallery(4.95, 49.7, 1.2, 4.15); gallery(4.85, 55.9, 1.15, 4.12)
  const o1 = oct(4.35), o2 = oct(4.2)
  for (let i = 0; i < 8; i++) {
    const a = o1[i], b = o1[(i + 1) % 8], l = dist(a, b), a2 = o2[i], b2 = o2[(i + 1) % 8], l2 = dist(a2, b2), axis = i % 2 === 0
    facade(a, b, 42.4, 49.0, axis ? [{ s: l / 2, w: 1.7, h0: 44.1, h1: 48.3, head: 'point', d: 0.55, lights: 2, tracery: true, fill: slate, barPart: wall }] : [])
    facade(a2, b2, 49.5, 55.4, [{ s: l2 / 2, w: 0.75, h0: 53.4, h1: 54.2, head: 'oval', d: 0.35, fill: slate, low: false }, { s: l2 / 2, w: axis ? 1.4 : 0.75, h0: 51.2, h1: 52.3, d: 0.3, lights: axis ? 2 : 1 }])
    if (detail && axis) for (let k = 0; k < 7; k++) block(wall, a, b, l / 2 - 0.8, l / 2 + 0.8, -0.53, -0.47, 44.4 + k * 0.36, 44.5 + k * 0.36) // louvres
    if (detail && axis) K.ring(wall, a, b, { s: l / 2, w: 1.7, h0: 44.1, h1: 48.3, head: 'point' }, 0.16, 0.07)
    if (detail) { const u = on(a, b); for (const [h, r] of [[43.0, 5.25], [49.4, 4.9], [55.6, 4.8]]) { void u; const t = (i - 0.5) * Math.PI / 4 + 0, n: P2 = [Math.cos(t), Math.sin(t)], R = r / Math.cos(Math.PI / 8), s: P2 = [-n[1], n[0]], q = (d: number, e: number): P2 => [wc[0] + n[0] * (R + d) + s[0] * e, wc[1] + n[1] * (R + d) + s[1] * e]; block(wall, q(-0.1, -0.11), q(0.5, -0.11), 0, 0.6, -0.22, 0, h - 0.18, h + 0.08, { back: true }) } } // gargoyles
  }
  // the low tent roof behind the top parapet, the bell in its iron frame and the cock
  turned(tile, wc, [[4.62, 56.0], [0.35, 59.7]], 8, { smooth: false, phase: Math.PI / 8 })
  if (detail) { const V = (x: number, y: number): P2 => [wc[0] + x, wc[1] + y]; block(slate, V(-1.1, -3.4), V(0.5, -3.4), 0, 1.6, -2.3, 0, 56.9, 57.5, { back: true }); poly(slate, [[wc[0] - 1.3, wc[1] - 3.6, 57.5], [wc[0] + 0.7, wc[1] - 3.6, 57.5], [wc[0] + 0.7, wc[1] - 1.2, 58.6], [wc[0] - 1.3, wc[1] - 1.2, 58.6]])
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const lo = V(x * 0.45, y * 0.45), hi = V(x * 0.1, y * 0.1), w = 0.045; for (let k = 0; k < 4; k++) { const d: P2[] = [[-w, -w], [w, -w], [w, w], [-w, w]], p = d[k], q = d[(k + 1) % 4]; slate.quad(P([lo[0] + p[0], lo[1] + p[1]], 59.2), P([lo[0] + q[0], lo[1] + q[1]], 59.2), P([hi[0] + q[0], hi[1] + q[1]], 62.0), P([hi[0] + p[0], hi[1] + p[1]], 62.0)) } }
    turned(slate, wc, [[0.36, 59.95], [0.27, 60.2], [0.2, 60.6], [0.07, 60.7], [0.05, 62.0]], 8, { base: true }) }
  turned(slate, wc, detail ? [[0.07, 61.7], [0.05, 62.3], [0.2, 62.45], [0.2, 62.6], [0.04, 62.75], [0.04, 63.0]] : [[0.42, 59.3], [0.3, 61], [0.06, 61.9], [0.06, 63.0]], detail ? 8 : 4, { cap: true })
  slabV(slate, [wc[0] - 0.5, wc[1]], [wc[0] + 0.5, wc[1]], [[0.4, 62.95], [0.6, 62.95], [0.8, 63.2], [0.95, 63.5], [0.72, 63.4], [0.5, 63.25], [0.28, 63.55], [0.12, 63.4], [0.25, 63.15]], -0.04, 0.04)
  }

  // night: warm light from the square, strongest on the lower walls; the towers fainter
  const lit = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[2] < 17 ? 0.65 - 0.01 * p[2] : 0.4)
  return writeGlb('stuttgart-stiftskirche', [
    { part: wall, material: { ...finish('stiftskirche-stone', 0xc3ae8b), floodlight: lit } },
    { part: pale, material: { ...finish('trim', 0xe6dac2), floodlight: lit } },
    { part: tile, material: finish('stiftskirche-tile', 0x9f5f4c) },
    { part: slate, material: finish('stiftskirche-slate', 0x64676a) },
    { part: glass, material: PALETTE.window },
    { part: tower, material: { ...finish('stiftskirche-tower-stone', 0xa38c6b), floodlight: lit } },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-stiftskirche${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
