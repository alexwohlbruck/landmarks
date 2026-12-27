/**
 * Lyndon Street Townhouses, 195 to 201 South Lyndon Street, Greensboro, North
 * Carolina: a row of four brick houses of about 1905, Colonial Revival and Queen
 * Anne, one model. Builder and architect unknown (nomination). Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-lyndon-townhouses.ts
 *
 * Writes the low and the detail model. Frame: x east, y north, turned by the
 * bearing 0.9, metres about the middle of the four OSM outlines (36.0713283,
 * -79.7851486); the front looks west. Heights in this file are above 246.20 m on
 * the map's terrain; the model is written from Z0, 0.2 m under the lowest ground, so
 * that the steps clear the coarser terrain the map draws.
 *
 * PLAN: the OSM outlines (ways 414245595 to 414245598, which take in the porch)
 *   and the NC OneMap orthophotos of 2010 to the latest: party walls 5.6 m
 *   apart, the light well at the back between the middle two houses, the notch in the
 *   south-east corner, the stepped parapets, seven chimneys.
 * HEIGHTS (no lidar covers Greensboro): camera fit of six photos solved together
 *   (NW, W, W, SW, SW, SW), residuals of 2 to 5 px rms, +/- 0.2: gables 10.95, piers 10.38,
 *   cornice 10.19, bays 8.95, porch eave 5.15, porch floor 1.9. Side parapets
 *   10.3, 9.95 and 9.2, stepping down to the back. No published height was found.
 * COUNTED: four houses, each two windows and a door below and a three-sided bay
 *   of three windows above; the doors stand in pairs, so 197 and 201 mirror 195
 *   and 199; seven Doric columns on brick piers and a half column at each end,
 *   two flights of steps, two porch pediments, five brick piers under the cornice.
 *   The south side has two windows above and two small arched ones below.
 * THE HOUSES DIFFER only in this mirroring; brick, trim and doors are alike in
 *   the photos of 2019.
 * NORTH SIDE: photos graze it. Its chimneys are from the aerials; two upper
 *   windows like the south side's and one small casement (the nomination counts
 *   three on the two sides) are placed by mirroring.
 * BACK: no photo. Sash windows in plain openings, two to a floor in each house, are an
 *   estimate after the nomination; the later wooden stairs and porches there
 *   are left out, as are the openings in the light well and the notch.
 * LEFT OUT: the house numbers in the transoms (a hand high), blinds, brick
 *   courses, eave grilles, satellite dishes, meters, pipes, bins, plants, the
 *   dentils on the bays. Balusters are at half their number.
 *
 * COLOUR: pressed brick painted red on the front and bare orange-brown on the
 *   sides, white woodwork, green cornices, light green doors: sunlit photos of
 *   2019. (Doors were brown and rails bare wood in 2015.) The low model gives
 *   the doors the cornice's green, and the flat and porch roofs one grey.
 * METAL: none is bare; the gables' sheet metal is painted. LAMPS: the two
 *   ceiling lights of the porch, neon-lantern.
 *
 * PHOTOS (evidence):
 *   Warren LeMay, CC0, 11 Oct 2019, https://commons.wikimedia.org/wiki/
 *     File:Lyndon_Street_Townhouses,_Greensboro,_NC_(...).jpg: 48987507768 (NW),
 *     48988064711 (W), 48988264157 (SW), 48988067051 (SW), 48988262377 (NW),
 *     48987506003 (W)
 *   Rhpotter, CC BY-SA 3.0, .../File:Lyndon_Street_Townhouses_(Greensboro,_North_Carolina)_1.jpg (SW)
 *   Upstateherd, CC BY-SA 4.0, 2015, .../File:Lyndon_Street_Townhouses.jpg (W)
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Facts: National Register nomination, https://files.nc.gov/ncdcr/nr/GF1134.pdf
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { bar, railing } from './gso-fields-house'
import { band, pierced, reveal, square } from './gso-market-street-church'
import { facing, rect } from './gso-preyer-courthouse'
import { plate, turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const Z0 = 0.1
/** Middle party wall, width of a house, half length of the row. */
const YM = 0.35, U = 5.6, H = 2 * U + 0.25
/** Front, back of the full-depth part, back of the wings. */
const XF = -6.61, XB = 3.1, XR = 9.0
const DECK = 1.9, PX = -9.02
/** Columns from the middle of the row. */
const COLS = [11.3, 7.52, 3.73, 0, -3.73, -7.52, -11.3]

function build(detail: boolean) {
  const base = {
    brick: finish('painted-red-brick', 0xb4523f), side: finish('bare-brick', 0xb58060), white: finish('white-trim', 0xf2eee4),
    green: finish('green-cornice', 0x427a62), window: { ...PALETTE.window, color: 0x667885 }, roof: finish('grey-roof', 0x6f7072),
  }
  const k = new Kit(detail ? { ...base, porch: finish('brown-shingle', 0x6d5d57), door: finish('light-green-door', 0x82b38b), wood: finish('brown-wood', 0x7d6553), lantern: finish('neon-lantern', 0xe8d6ae, 0.6) } : base, 'brick', detail)
  if (!detail) Object.assign(k.parts, { porch: k.parts.roof, door: k.parts.green, wood: k.parts.roof })
  const P = k.parts
  const sheet = (m: string, pts: V3[], up = true) => {
    for (let i = 1; i + 1 < pts.length; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]], z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      if (Math.abs(z) < 1e-9) continue
      if (z > 0 === up) P[m].tri(a, b, c); else P[m].tri(a, c, b)
    }
  }
  /** A sash window, its glass set back in the detail model. */
  const pane = (w: Wall, o: Pt[], bars = true, frame = 'white') => {
    const s = (o[0][0] + o[1][0]) / 2, h = (o[1][0] - o[0][0]) / 2, z0 = o[0][1], z1 = Math.max(...o.map((p) => p[1]))
    if (!detail) { pierced(P.window, w, o, [], 0.05); return }
    reveal(P[frame], w, o, -0.12); pierced(P.window, w, o, [], -0.12)
    if (bars) { const m = (z0 + z1) / 2; w.rect('white', s - h, s + h, m - 0.035, m + 0.035, -0.07); w.rect('white', s - 0.025, s + 0.025, z0, z1, -0.08) }
  }
  /** Along the front, which runs south: a place `o` north of the middle of the row. */
  const S = (o: number) => -(YM + o)
  const centres = [1.5, 0.5, -0.5, -1.5].map((i) => i * U)
  const f = facing(k, 'w', -XF)

  // ---- Front wall: two windows and a door to each house, the doors in pairs
  {
    const wins = [1.1, 3.19, 8.15, 10.25], doors = [4.88, 6.38], both = (v: number[]) => v.flatMap((q) => [S(q), S(-q)])
    const ws = both(wins).map((s) => square(s, 0.46, 3.0, 4.77)), ds = both(doors).map((s) => square(s, 0.5, DECK, 4.77))
    pierced(P.brick, f, square(-YM, H, Z0, 9.3), detail ? [...ws, ...ds] : [])
    for (const o of [...ws, ...ds]) {
      const s = (o[0][0] + o[1][0]) / 2, door = o[0][1] < 2.5
      if (detail) { f.block('white', s - 0.63, s + 0.63, 4.8, 5.0, 0, 0.03, true); if (!door) f.block('white', s - 0.55, s + 0.55, 2.9, 3.0, 0, 0.1, true) }
      const h = door ? 0.5 : 0.46, i = square(s, h - 0.09, o[0][1] + (door ? 0 : 0.06), 4.68)
      if (!detail) { f.rect('white', s - h - 0.04, s + h + 0.04, o[0][1], 4.9, 0.03); if (door) { f.rect('door', s - 0.4, s + 0.4, DECK, 4.12, 0.06); f.rect('window', s - 0.3, s + 0.3, 3.05, 4.0, 0.09); f.rect('window', s - 0.38, s + 0.38, 4.28, 4.66, 0.06) } else f.rect('window', s - 0.38, s + 0.38, 3.06, 4.7, 0.06); continue }
      reveal(P.white, f, o, -0.05); pierced(P.white, f, o, [i], -0.05); reveal(P.white, f, i, -0.13, -0.05)
      if (!door) { pierced(P.window, f, i, [], -0.13); f.rect('white', s - 0.37, s + 0.37, 3.84, 3.91, -0.09); continue }
      const g = square(s, 0.28, 3.07, 4.0); f.rect('window', s - 0.41, s + 0.41, 4.28, 4.68, -0.13); f.block('white', s - 0.41, s + 0.41, 4.16, 4.28, -0.13, -0.02, true)
      pierced(P.door, f, square(s, 0.41, DECK, 4.16), [g], -0.13); pierced(P.window, f, g, [], -0.15)
      for (const [a, b] of [[2.05, 2.42], [2.52, 2.92]]) band(P.green, f, square(s, 0.25, a + 0.03, b - 0.03), square(s, 0.28, a, b), -0.12, -0.12, true)
    }
  }

  // ---- Cornice, piers and sheet-metal gables
  {
    for (const c of centres) {
      const m = S(c)
      for (const g of [-1, 1]) {
        const end = g * (Math.abs(c + -g * (U / 2)) > 2 * U - 0.1 ? U / 2 : U / 2 - 0.19), [a, b] = [m + g * 1.08, m + end].sort((p, q) => p - q), [a1, b1] = [m + g * 1.25, m + end].sort((p, q) => p - q)
        f.block('white', a1, b1, 9.28, 9.62, 0, 0.1, true); f.rect('white', a1, b1, 9.62, 9.9)
        if (detail) { f.block('green', a1, b1, 9.42, 9.48, 0.1, 0.15, true); const n = 7; for (let i = 0; i < n; i++) { const s = a1 + ((i + 0.5) * (b1 - a1)) / n; f.block('wood', s - 0.045, s + 0.045, 9.66, 9.86, 0, 0.2, true) } }
        const lip = detail ? 0.27 : 0.36
        f.block('green', a, b, 9.88, detail ? 10.06 : 10.19, 0, lip, true); if (detail) f.block('green', a - (g > 0 ? 0.08 : 0), b + (g < 0 ? 0.08 : 0), 10.06, 10.19, 0, 0.4, true)
        f.behind('white', a, b, 9.4, 10.19, 0)
      }
      // Gable: a white panel under a green raking cornice, a painted garland on it.
      const body: Pt[] = [[m - 1.27, 8.9], [m + 1.27, 8.9], [m + 1.27, 10.36], [m, 10.8], [m - 1.27, 10.36]]
      plate(P.white, f, body, 0.09, -0.12, true)
      const top: Pt[] = [[m + 1.6, 10.43], [m, 10.95], [m - 1.6, 10.43]], low = top.map(([s, z]): Pt => [s, z - 0.19])
      band(P.green, f, low, top, 0.33, 0.33, 'line')
      for (let i = 0; i < 2; i++) { P.green.quad(f.p(...top[i], 0.33), f.p(...top[i], -0.15), f.p(...top[i + 1], -0.15), f.p(...top[i + 1], 0.33)); P.green.quad(f.p(...low[i], -0.15), f.p(...low[i], 0.33), f.p(...low[i + 1], 0.33), f.p(...low[i + 1], -0.15)); P.green.quad(f.p(...top[i], -0.15), f.p(...low[i], -0.15), f.p(...low[i + 1], -0.15), f.p(...top[i + 1], -0.15)) }
      for (const [s, up] of [[m - 1.6, false], [m + 1.6, true]] as [number, boolean][]) f.cross('green', s, 10.24, 10.43, -0.15, 0.33, up)
      if (detail) { const q = [-0.32, -0.16, 0, 0.16, 0.32].map((x): Pt => [m + x, 10.12 + 1.1 * x * x]).reverse(); band(P.wood, f, q, q.map(([s, z]): Pt => [s, z + 0.05]), 0.1, 0.1, 'line'); for (const g of [-1, 1]) { f.rect('wood', m + g * 0.34 - 0.03, m + g * 0.34 + 0.03, 10.05, 10.34, 0.1); const [a, b] = [m + g * 0.38, m + g * 0.66].sort((x, y) => x - y); f.rect('wood', a, b, 10.27, 10.31, 0.1) } }
    }
    // Piers hung on corbels under white scroll brackets with green caps.
    for (const i of [2, 1, 0, -1, -2]) {
      const end = Math.abs(i) === 2, s = S(end ? Math.sign(i) * (H - 0.2) : i * U), h = 0.19
      const pier = (m: string, half: number, z0: number, z1: number, d: number, lid = false) => { f.rect(m, s - half, s + half, z0, z1, d); f.cross(m, s - half, z0, z1, end && i > 0 ? -0.3 : 0, d, false); f.cross(m, s + half, z0, z1, end && i < 0 ? -0.3 : 0, d, true); f.level(m, s - half, s + half, z0, 0, d, false); if (lid) f.level(m, s - half, s + half, z1, -0.3, d) }
      pier('brick', h, detail ? 7.55 : 7.3, 9.32, 0.24)
      if (detail) { pier('brick', h - 0.05, 7.33, 7.55, 0.16); pier('brick', h - 0.11, 7.12, 7.33, 0.08) }
      if (detail) { pier('white', h, 9.32, 9.5, 0.27); const q: [number, number][] = [[0.27, 9.5], [0.3, 9.7], [0.42, 9.95]]; for (let j = 0; j < 2; j++) { const [[d0, z0], [d1, z1]] = [q[j], q[j + 1]]; P.white.quad(f.p(s - h, z0, d0), f.p(s + h, z0, d0), f.p(s + h, z1, d1), f.p(s - h, z1, d1)); P.white.quad(f.p(s + h, z0, d0), f.p(s + h, z0, end && i < 0 ? -0.3 : 0), f.p(s + h, z1, end && i < 0 ? -0.3 : 0), f.p(s + h, z1, d1)); P.white.quad(f.p(s - h, z0, end && i > 0 ? -0.3 : 0), f.p(s - h, z0, d0), f.p(s - h, z1, d1), f.p(s - h, z1, end && i > 0 ? -0.3 : 0)) } ; pier('white', h, 9.95, 10.32, 0.42); f.rect('wood', s - 0.11, s + 0.11, 10.04, 10.26, 0.43); pier('green', h + 0.05, 10.32, 10.4, 0.48, true); f.behind('white', s - h, s + h, 9.4, 10.36, -0.3) }
      else { pier('white', h, 9.32, 10.3, 0.4); pier('green', h + 0.04, 10.3, 10.4, 0.45, true); f.behind('white', s - h, s + h, 9.4, 10.36, -0.3) }
    }
  }

  // ---- Bays of the upper floor
  for (const c of centres) {
    const y = YM + c, x = XF - 0.78, r: XY[] = [[XF, y + 1.6], [x, y + 0.7], [x, y - 0.7], [XF, y - 1.6]], o: XY[] = [[XF, y + 1.92], [x - 0.41, y + 0.82], [x - 0.41, y - 0.82], [XF, y - 1.92]]
    for (let i = 0; i < 3; i++) {
      const w = k.wall(r[i], r[i + 1]), e = k.wall(o[i], o[i + 1]), m = w.L / 2, g = square(m, i === 1 ? 0.38 : 0.34, 6.5, 8.02)
      pierced(P.white, w, square(m, m, 5.4, 8.72), detail ? [g] : []); pane(w, g)
      if (detail) { w.block('white', 0, w.L, 6.32, 6.4, 0, 0.04, true); w.block('white', 0, w.L, 8.16, 8.22, 0, 0.04, true); band(P.white, w, g, square(m, i === 1 ? 0.47 : 0.43, 6.42, 8.12), 0.03, 0, true) }
      e.rect('green', 0, e.L, detail ? 8.8 : 8.68, 8.97)
      if (detail) { const q = [[XF, y + 1.75], [x - 0.2, y + 0.77], [x - 0.2, y - 0.77], [XF, y - 1.75]] as XY[], v = k.wall(q[i], q[i + 1]); v.rect('green', 0, v.L, 8.62, 8.8); P.green.quad([...q[i + 1], 8.8], [...o[i + 1], 8.8], [...o[i], 8.8], [...q[i], 8.8]); P.green.quad([...r[i + 1], 8.62], [...q[i + 1], 8.62], [...q[i], 8.62], [...r[i], 8.62]) } else P.green.quad([...r[i + 1], 8.68], [...o[i + 1], 8.68], [...o[i], 8.68], [...r[i], 8.68])
      sheet('roof', [[...o[i], 8.97], [...o[i + 1], 8.97], [XF, y, 9.6]])
    }
  }

  // ---- Side, party and back walls: parapets stepping down to the back, a roof falling behind them
  {
    const steps: [number, number, number, number][] = [[XF, -1.5, 10.32, 10.25], [-1.5, 3.6, 9.97, 9.9], [3.6, XR, 9.28, 9.15]]
    const well = 1.35, notch = 1.5, deckZ = (x: number) => 9.75 - ((x - XF) * 1.2) / (XR - XF)
    /** A parapet along x from a to b, its outer face at y, `n` its thickness inwards (+ north). */
    const wall = (y: number, a: number, b: number, n: number, outer: string | null, holes: Pt[][] = []) => {
      const segs = steps.map(([p, q, u, v]) => { const g = (x: number) => u + ((v - u) * (x - p)) / (q - p), [l, m] = [Math.max(p, a), Math.min(q, b)]; return { l, m, u: g(l), v: g(m) } }).filter((s) => s.m - s.l > 0.01)
      const out = facing(k, n > 0 ? 's' : 'n', n > 0 ? -y : y), inn = facing(k, n > 0 ? 'n' : 's', n > 0 ? y + n : -(y + n)), so = (x: number) => (n > 0 ? x : -x)
      const fix = (q: Pt[]) => (q.reduce((t, p, i) => { const r = q[(i + 1) % q.length]; return t + p[0] * r[1] - r[0] * p[1] }, 0) < 0 ? [...q].reverse() : q)
      const crest = segs.flatMap((s): Pt[] => [[s.l, s.u], [s.m, s.v]])
      const under = outer ? [[b, Z0], [a, Z0]] as Pt[] : [[b, deckZ(b)], [a, deckZ(a)]] as Pt[]
      pierced(P[outer ?? 'side'], out, fix([...crest, ...under].map(([x, z]): Pt => [so(x), z])), detail ? holes : [])
      pierced(P.side, inn, fix([...crest, [b, deckZ(b)], [a, deckZ(a)]].map(([x, z]): Pt => [-so(x), z])), [])
      segs.forEach((s, i) => { sheet('white', [[s.l, y, s.u], [s.m, y, s.v], [s.m, y + n, s.v], [s.l, y + n, s.u]]); const z = segs[i + 1]?.u ?? deckZ(s.m); const e = facing(k, 'e', s.m), [p, q] = [y, y + n].sort((c, d) => c - d); e.rect('side', p, q, z, s.v) })
      return out
    }
    const T = 0.28, ys = YM - H, yn = YM + H
    // South: two sashes over two small arched windows; north the same but for one of these.
    const arch = (s: number, h: number, z0: number, z1: number): Pt[] => [[s - h, z0], [s + h, z0], [s + h, z1 - 0.16], [s + h * 0.5, z1 - 0.03], [s - h * 0.5, z1 - 0.03], [s - h, z1 - 0.16]]
    const up = [-0.42, 1.38], small = [-4.15, 0.28]
    const so = [...up.map((x) => square(x, 0.4, 6.02, 7.9)), ...small.map((x) => arch(x, 0.38, 3.98, 4.78))], no = [...up.map((x) => square(-x, 0.4, 6.02, 7.9)), arch(4.15, 0.38, 3.98, 4.78)]
    for (const [w, o] of [[wall(ys, XF, XB, T, 'side', so), so], [wall(yn, XF, XR, -T, 'side', no), no]] as [Wall, Pt[][]][]) for (const q of o) {
      const s = (q[0][0] + q[1][0]) / 2, tall = q.length === 4; pane(w, q, tall)
      if (detail) { if (tall) w.block('white', s - 0.55, s + 0.55, 7.93, 8.13, 0, 0.02, true); w.block(tall ? 'side' : 'white', s - 0.48, s + 0.48, q[0][1] - 0.09, q[0][1], 0, 0.07, true) }
    }
    wall(ys + notch, XB, XR, T, 'side'); wall(YM + well, XB, XR, T, 'side'); wall(YM - well, XB, XR, -T, 'side')
    for (const y of [YM + U, YM - U]) wall(y - T / 2, XF, XR, T, null)
    wall(YM - T / 2, XF, XB, T, null)
    // Back walls, and the end of the well and of the notch.
    const e = facing(k, 'e', XR), house: [number, number][] = [[YM + U, yn], [YM + well, YM + U], [YM - U, YM - well], [ys + notch, YM - U]]
    const bw = house.flatMap(([a, b]) => [0.28, 0.72].flatMap((t) => [square(a + (b - a) * t, 0.42, 2.9, 4.6), square(a + (b - a) * t, 0.42, 6.0, 7.6)]))
    for (const [a, b] of [[YM + well, yn], [ys + notch, YM - well]]) { pierced(P.side, e, [[a, Z0], [b, Z0], [b, deckZ(XR) + 0.12], [a, deckZ(XR) + 0.12]], detail ? bw.filter((q) => q[0][0] > a && q[0][0] < b) : []); e.level('white', a, b, deckZ(XR) + 0.12, -0.2, 0); e.behind('side', a, b, deckZ(XR) - 0.05, deckZ(XR) + 0.12, -0.2) }
    bw.forEach((q) => pane(e, q))
    const eb = facing(k, 'e', XB); for (const [a, b] of [[YM - well, YM + well], [ys, ys + notch]]) { eb.rect('side', a, b, Z0, 9.72); eb.level('white', a, b, 9.72, -T, 0); eb.behind('side', a, b, deckZ(XB), 9.72, -T) }
    const flat = (x0: number, x1: number, a: number, b: number) => sheet('roof', [[x0, a, deckZ(x0)], [x1, a, deckZ(x1)], [x1, b, deckZ(x1)], [x0, b, deckZ(x0)]])
    flat(XF, XB, ys, yn); flat(XB, XR, YM + well, yn); flat(XB, XR, ys + notch, YM - well)
    // Chimneys on the outer and middle walls, small ones at the back.
    for (const [x, y, hx, hy, top] of [[-2.15, ys + 0.42, 0.62, 0.5, 11.1], [-1.85, yn - 0.36, 0.6, 0.42, 11.1], [-2, YM, 0.85, 0.48, 11.1], [6.5, yn - 0.2, 0.34, 0.22, 9.9], [6.6, YM + well + 0.1, 0.32, 0.26, 9.9], [6.6, YM - well - 0.1, 0.32, 0.26, 9.9], [6.4, ys + notch + 0.15, 0.34, 0.25, 9.9]]) {
      const r = rect(x - hx, x + hx, y - hy, y + hy); k.box(r, 8.7, detail ? top - 0.2 : top, 'side', 'side', true); if (detail) k.box(k.inset(r, -0.06), top - 0.2, top, 'side', 'roof', true)
    }
  }

  // ---- Porch along the whole front
  {
    const xe = -9.48, he = H + 0.33, ze = 5.17, zw = 5.98, xb = PX + 0.13, L = H - 0.02, SL = (zw - ze) / (XF - xe), Y = (o: number) => YM + o
    sheet('porch', [[xe, Y(-he), ze], [XF, Y(-he), zw], [XF, Y(he), zw], [xe, Y(he), ze]])
    const fe = facing(k, 'w', -xe), fb = facing(k, 'w', -PX + 0.14)
    fe.rect('white', S(he), S(-he), ze - 0.17, ze); P.white.cap(rect(xe, XF, Y(-he), Y(he)).map(([x, y]): V3 => [x, y, ze - 0.17]), false)
    k.box(rect(PX - 0.14, xb, Y(-L), Y(L)), 4.74, 5.0, 'white', 'white', true)
    if (detail) fb.block('white', S(he - 0.12), S(-he + 0.12), 4.9, 5.0, 0, 0.16, true)
    for (const g of [-1, 1]) {
      // Open ends: the beam runs back to the wall, with a boarded wedge over it under the roof's edge.
      const w = facing(k, g > 0 ? 'n' : 's', g * YM + L), x = (q: number) => (g > 0 ? -q : q), e = facing(k, g > 0 ? 'n' : 's', g * YM + he), poly = (pts: Pt[]) => { const v = pts.map(([q, z]): Pt => [x(q), z]); return g > 0 ? v : [...v].reverse() }
      k.box(rect(xb, XF, g > 0 ? Y(L - 0.24) : Y(-L), g > 0 ? Y(L) : Y(-L + 0.24)), 4.74, 5.0, 'white', 'white', true)
      pierced(P.white, w, poly([[xe, ze - 0.05], [XF, zw - 0.05], [XF, 5.0], [xe, 5.0]]), [], 0.01)
      pierced(P.white, e, poly([[xe, ze], [XF, zw], [XF, zw - 0.17], [xe, ze - 0.17]]), [])
      sheet('white', [[xe, Y(g * he), ze - 0.17], [XF, Y(g * he), zw - 0.17], [XF, Y(g * L), zw - 0.17], [xe, Y(g * L), ze - 0.17]], false)
      // Pediment between each pair of doors.
      const m = S(g * U), t: Pt[] = [[m + 2.35, ze], [m, 5.86], [m - 2.35, ze]], u: Pt[] = [[m + 1.62, ze], [m, ze + 0.48], [m - 1.62, ze]], back = (z: number) => -(z - ze) / SL
      pierced(P.white, fe, [[m - 1.7, ze], [m + 1.7, ze], [m, ze + 0.52]], [], 0.0); band(P.green, fe, u, t, 0.08, 0.08, 'line')
      for (let i = 0; i < 2; i++) P.green.quad(fe.p(...u[i], 0), fe.p(...u[i], 0.08), fe.p(...u[i + 1], 0.08), fe.p(...u[i + 1], 0))
      sheet('porch', [fe.p(m + 2.35, ze, 0.08), fe.p(m, 5.86, 0.08), fe.p(m, 5.86, back(5.86)), fe.p(m + 2.35, ze, 0)]); sheet('porch', [fe.p(m - 2.35, ze, 0.08), fe.p(m, 5.86, 0.08), fe.p(m, 5.86, back(5.86)), fe.p(m - 2.35, ze, 0)])
    }
    // Columns on brick piers, and half columns at the wall.
    const col = (x: number, y: number, pier: number) => {
      k.box(rect(x - pier, Math.min(x + pier, XF), y - pier, y + pier), Z0, 2.76, 'brick'); k.box(rect(x - pier - 0.05, Math.min(x + pier + 0.05, XF), y - pier - 0.05, y + pier + 0.05), 2.76, 2.87, 'white', 'white', true)
      if (!detail) { turned(P.white, [x, y], [[0.15, 2.87], [0.13, 4.74]], 6, false); return }
      turned(P.white, [x, y], [[0.19, 2.87], [0.19, 2.94], [0.145, 2.99], [0.12, 4.56], [0.18, 4.66]], 8, false); k.box(rect(x - 0.18, x + 0.18, y - 0.18, y + 0.18), 4.66, 4.74, 'white', 'white', true)
    }
    for (const c of COLS) col(PX, Y(c), 0.24)
    for (const g of [-1, 1]) col(XF - 0.15, Y(g * 11.3), 0.16)
    // Floor, open beneath, and its white edge.
    const xd = -9.16, dl = 11.42
    k.box(rect(xd, XF, Y(-dl), Y(dl)), 1.64, DECK, 'white', 'wood', true)
    const rz = 2.76, x = PX
    const rails: [V3, V3, number][] = [[0, 1], [2, 3], [3, 4], [5, 6]].map(([i, j]) => [[x, Y(COLS[i]) - 0.26, rz], [x, Y(COLS[j]) + 0.26, rz], 12])
    for (const g of [-1, 1]) rails.push([[x + 0.26, Y(g * 11.3), rz], [XF - 0.32, Y(g * 11.3), rz], 7])
    for (const [a, b, n] of rails) if (detail) railing(k, 'white', a, b, n, 0.72, 0.03); else { bar(P.white, a, b, 0.05, 0.06); bar(P.white, [a[0], a[1], rz - 0.6], [b[0], b[1], rz - 0.6], 0.04, 0.05) }
    // Two flights of steps, one to each pair of houses; the last two are stone.
    const fd = facing(k, 'w', -xd)
    for (const g of [-1, 1]) {
      const [a, b] = [S(g * U + 1.66), S(g * U - 1.66)], foot = g > 0 ? 0.42 : 0.62, n = detail ? 8 : 4, run = 2.4, rise = (DECK - foot) / n
      for (let i = 1; i <= n; i++) { const z = DECK - rise * i, o = (run * (i - 1)) / n; fd.rect('white', a, b, z, z + rise, o); fd.level('wood', a, b, z, o, o + run / n) }
      fd.rect('white', a, b, Z0, foot, run)
      for (const [s, u] of [[a, false], [b, true]] as [number, boolean][]) {
        // Closed string under each side, and a railing with its foot post.
        const w = facing(k, u ? 's' : 'n', u ? s : -s), q: Pt[] = [[xd, DECK], [xd - run, foot], [xd - run, Z0], [xd - run + 0.5, Z0], [xd, 1.5]]
        const v = q.map(([p, z]): Pt => [u ? p : -p, z]); pierced(P.white, w, u ? v : [...v].reverse(), [])
        const y = -s + (u ? 0.05 : -0.05), A: V3 = [x - 0.1, y, 2.78], B: V3 = [xd - run + 0.1, y, foot + 1.0]
        if (detail) railing(k, 'white', A, B, 9, 0.72, 0.03); else bar(P.white, A, B, 0.05, 0.08)
        k.box(rect(B[0] - 0.06, B[0] + 0.06, y - 0.06, y + 0.06), Z0, foot + 1.08, 'white')
      }
      // Boarded partition between the two doors, a panelled post at its end.
      const y = Y(g * U), q: Pt[] = [[XF, DECK], [XF, 3.42], [XF - 0.45, 3.42], [XF - 1.05, 2.9], [XF - 1.05, DECK]], w = facing(k, 's', -y + 0.05), v = facing(k, 'n', y + 0.05)
      pierced(P.white, w, q, []); pierced(P.white, v, q.map(([p, z]): Pt => [-p, z]).reverse(), []); k.box(rect(XF - 1.3, XF - 1.05, y - 0.14, y + 0.14), DECK, 2.98, 'white'); k.box(rect(XF - 1.34, XF - 1.01, y - 0.18, y + 0.18), 2.98, 3.04, 'green', 'green', true)
      P.green.quad([XF, y - 0.07, 3.43], [XF, y + 0.07, 3.43], [XF - 0.45, y + 0.07, 3.43], [XF - 0.45, y - 0.07, 3.43]); P.green.quad([XF - 0.45, y - 0.07, 3.43], [XF - 0.45, y + 0.07, 3.43], [XF - 1.05, y + 0.07, 2.91], [XF - 1.05, y - 0.07, 2.91])
      if (detail) { const l: XY = [-7.9, y]; turned(P.wood, l, [[0.2, 4.93], [0.2, 5.0]], 8, false); turned(P.lantern, l, [[0.07, 4.76], [0.19, 4.93]], 8, false); P.lantern.cap(Array.from({ length: 8 }, (_, i): V3 => { const t = ((i + 0.5) / 8) * 2 * Math.PI; return [l[0] + 0.07 * Math.cos(t), l[1] + 0.07 * Math.sin(t), 4.76] }), false) }
    }
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-lyndon-townhouses'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) for (const m of ['porch', 'door', 'wood']) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
