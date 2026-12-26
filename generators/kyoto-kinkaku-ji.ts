/**
 * Kinkaku (金閣, the Golden Pavilion, shariden of Rokuon-ji), Kyoto:
 * procedural, CC0-1.0.
 * bun generators/kyoto-kinkaku-ji.ts
 *
 * Writes models/kyoto-kinkaku-ji.glb (low) and
 * models/kyoto-kinkaku-ji.detail.glb (detail: the gold railings' balusters,
 * bracket ends and rafters under the eaves, the shitomi lattice of the
 * ground floor, the lattice in the cusped windows, finer roof curves, a
 * finer phoenix).
 *
 * This file also exports small helpers the other Japan models of this batch
 * (himeji-castle.ts, nara-todai-ji.ts) build with: `railing`, `panelWall`,
 * `bell` (the cusped katō window outline). The model is only written when
 * this file runs itself.
 *
 * Map frame: x east, y north, z up, metres, turned to the OSM outlines,
 * whose sides run at 2.5° / 92.5° (bearing 2.5). Origin: the centre of the
 * stone base (OSM way/403551986), 135.7284545, 35.0395096.
 *
 * Identity, in order: three storeys in three styles under two roofs (the
 * first and second storeys share one plan with no roof between them,
 * "nijū sankai"): the open shinden-style ground floor (Hōsui-in) in plain
 * dark wood with white plaster walls; the second (Chōon-dō) and third
 * (Kukkyō-chō) storeys covered in gold leaf, each with a gold balcony
 * railing all round; the two dark shingled (kokera) roofs with deep,
 * gently curved eaves sweeping up at the corners, gilt underneath; the
 * pyramidal top roof with the bronze-gilt phoenix; the cusped (katō)
 * windows of the top storey; the little gabled fishing deck (Sōsei) on
 * the west side over the pond. The pond is the map's.
 *
 * Evidence:
 *  - OSM: a detailed 3D mapping of the pavilion in ~90 building:part ways
 *    (way/403551986 stone base 12.3 × 12.0 m, 0-0.7 m; way/403551681 the
 *    ground-floor deck 11.8 × 11.5 m at 1.1 m; way/403551677 the body
 *    10.9 × 10.4 m; way/403406105 the second storey, L-shaped: its
 *    south-west three bays are the open veranda; way/403406103 the first
 *    roof's eaves; way/403304170 / way/403304171 the third storey's
 *    balcony 7.3 m square and body 5.4 m square; way/403302416 the top
 *    roof; way/403299733-744 the finial and phoenix to 13.0 m;
 *    way/403098076 / way/403093737 the Sōsei). Plan sizes taken from OSM;
 *    OSM's heights are compressed (a 1.5 m ground storey) and not used.
 *  - published (ja.wikipedia 鹿苑寺, the Kinkaku section): three storeys
 *    under two roofs; first and second storeys of one plan, 5 bays front ×
 *    4 bays side; the third 3 × 3 bays; ground floor plain wood, its front
 *    bay row an open veranda, the room behind with shitomi shutters on the
 *    five front bays, a board door in the front bay of each side, earthen
 *    (white) walls elsewhere; the second floor's west three front bays an
 *    open veranda; the third floor with a panelled door in the middle bay
 *    and katō windows in the side bays on every side; pyramidal kokera
 *    roofs, a copper phoenix. en.wikipedia: 12.5 m high.
 *  - heights: scaled from Nacaru's near-frontal south view (the third
 *    storey's 5.4 m width as the scale; deck 1.1, second floor 4.0, eave
 *    6.5, third floor 7.4, top eave 9.95, apex 11.6, phoenix 12.8 m),
 *    checked against DXR's east and north views; estimates.
 *  - colours (daylight photos, pulled to the palette): gold leaf #f4c264
 *    (#e3c062 in sun, #c39d43 in shade), kokera shingle #58524f
 *    (#3e3836-#4c4541), dark wood #6e5646, plaster #f0ede6, granite base
 *    #b8b2a8.
 *  - terrain: Mapterhorn shows a 1.1 m bump under the pavilion (the
 *    pond edge is low on the south and west). The granite base is drawn
 *    0.85 m high (photos: about 0.6 m over the water) so the map's ground
 *    stays under the deck; a downward grid under the base gives the map's
 *    ground reading a contact in every cell. `terrain.ts check`: ok, ok.
 *  - night: the pavilion is not lit after dark (only on rare occasions); no
 *    window or floodlight materials.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Golden Pavilion Kinkaku-ji 2024.jpg, Nacaru, CC BY-SA 4.0 (south)
 *  - Shariden, Kinkaku-ji, Kyoto, East View 20130811 1.jpg, DXR, CC BY-SA 3.0 (south-east)
 *  - Shariden, Kinkaku-ji, Kyoto, East View 20190416 1.jpg, DXR, CC BY-SA 4.0 (south-east, far)
 *  - Shariden, Kinkaku-ji, Kyoto, North View 20190416 1.jpg, DXR, CC BY-SA 4.0 (north-west, the Sōsei)
 *  - Water reflection of Kinkaku-ji Temple, side view, a cloudy day, Kyoto.jpg, Basile Morin, CC BY-SA 4.0 (south-west)
 *  - Kinkaku-ji in November 2016 -01.jpg, Martin Falbisoner, CC BY-SA 4.0 (south-east, far)
 * No commercial imagery. No look-only references.
 *
 * Left out: the lightning-rod poles at the eave corners, the hanging
 * lanterns, the ground floor's interior, the stepping stones and the pond.
 * Doubts: the heights rest on photo scaling (OSM's are not usable); the
 * north side of the third storey is assumed the same as the others (as
 * published); the Sōsei's roof is drawn as a plain gable.
 *
 * Fix pass (flicker; the exported helpers are unchanged): the ground floor's
 * shutters, side doors and the second floor's door stand 0.06 m off their
 * walls (they were 3 cm), the shutters' rails standing 0.15 m clear; the
 * plaster room's top, hidden under the head beam, is left out; the top
 * storey's katō windows are 1.2 m tall so their points stay under the head
 * rail (they ran 3 cm behind it); its doors are a gold panel in a dark frame
 * (they were a dark panel 2 cm under the gold one); a joist end the Sōsei's
 * ridge ran into is left out.
 *
 * Bare metal (STYLE.md): gold leaf, clean and shiny in
 * "Kinkaku-ji in November 2016 -02.jpg",
 * Martin Falbisoner, CC BY-SA 4.0, Wikimedia Commons.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { box, bar, jroof, rbox, lathe, ball, quadOut, triOut, column, save, type HanokParts, type Mat } from './tokyo-meiji-jingu'

type Sz = { detail: boolean }

/**
 * A railing round a closed plan polygon (counter-clockwise from above) at
 * floor height z: a top rail, a lower rail, posts at corners and every
 * `step`, and in the detail model balusters every `fine`. `open` skips
 * edges (by index) for stairs or gaps.
 */
export function railing(p: Part, poly: [number, number][], z: number, h: number, o: { w?: number; step?: number; fine?: number; detail: boolean; open?: number[]; low?: number }) {
  const w = o.w ?? 0.12, step = o.step ?? 1.8
  for (let i = 0; i < poly.length; i++) {
    if (o.open?.includes(i)) continue
    const a = poly[i], b = poly[(i + 1) % poly.length]
    bar(p, [[a[0], a[1], z + h - w], [b[0], b[1], z + h - w]], w * 1.2, w, 0, true, true)
    if (o.detail || o.low !== undefined) bar(p, [[a[0], a[1], z + (o.low ?? 0.12)], [b[0], b[1], z + (o.low ?? 0.12)]], w, w * 0.8, 0, true, true)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.max(1, Math.round(L / step))
    for (let k = 0; k < n; k++) {
      const f = k / n
      rbox(p, a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, w * 0.8, w * 0.8, z, z + h + (k === 0 ? 0.08 : 0), 0, 'b')
    }
    if (o.detail && o.fine) {
      const m = Math.max(1, Math.round(L / o.fine))
      for (let k = 1; k < m; k++) {
        const f = k / m
        rbox(p, a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, w * 0.3, w * 0.3, z, z + h - w, Math.atan2(b[1] - a[1], b[0] - a[0]), 'tb')
      }
    }
  }
}

/** A flat panel on a wall face: `face` is the outward normal side s/e/n/w; u0..u1 along the wall (x for s/n, y for e/w), z0..z1. */
export function panelWall(p: Part, face: 's' | 'e' | 'n' | 'w', at: number, u0: number, u1: number, z0: number, z1: number, out = 0.03) {
  if (face === 's') quadOut(p, [u0, at - out, z0], [u1, at - out, z0], [u1, at - out, z1], [u0, at - out, z1], [0, -1, 0])
  if (face === 'n') quadOut(p, [u0, at + out, z0], [u1, at + out, z0], [u1, at + out, z1], [u0, at + out, z1], [0, 1, 0])
  if (face === 'e') quadOut(p, [at + out, u0, z0], [at + out, u1, z0], [at + out, u1, z1], [at + out, u0, z1], [1, 0, 0])
  if (face === 'w') quadOut(p, [at - out, u0, z0], [at - out, u1, z0], [at - out, u1, z1], [at - out, u0, z1], [-1, 0, 0])
}

/**
 * The outline of a katō (cusped, bell-headed) window, as [u, z] points from
 * the left sill round to the right sill: straight flared jambs, then the
 * ogee head rising to a point. `w` width at the sill, `h` total height.
 */
export function bell(w: number, h: number, n = 6): [number, number][] {
  const pts: [number, number][] = [[-w / 2, 0]]
  const hs = h * 0.55 // springing
  // the jambs splay out a little at the springing, then the head curves in
  const top: [number, number][] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    // a half-ogee: out-bulge then reverse curve to the point
    const a = Math.PI * t
    const u = (w / 2) * (1.06 * Math.cos(a / 2)) - (w * 0.06) * Math.sin(a) * (t > 0.6 ? 1 : 0)
    const z = hs + (h - hs) * (t < 0.75 ? Math.sin((t / 0.75) * Math.PI / 2) * 0.85 : 0.85 + 0.15 * (t - 0.75) / 0.25)
    top.push([u, z])
  }
  pts.push([-w / 2 * 1.06, hs])
  for (let i = 1; i < top.length; i++) pts.push([-top[i][0], top[i][1]])
  for (let i = top.length - 2; i >= 1; i--) pts.push([top[i][0], top[i][1]])
  pts.push([w / 2 * 1.06, hs], [w / 2, 0])
  // dedupe the apex
  return pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 1e-4)
}

/** Fill a convex-ish [u, z] outline on a wall face as a fan from its centroid. */
export function flatShape(p: Part, face: 's' | 'e' | 'n' | 'w', at: number, cu: number, z0: number, outline: [number, number][], out = 0.04) {
  const P = (u: number, z: number): V3 => {
    if (face === 's') return [cu + u, at - out, z0 + z]
    if (face === 'n') return [cu - u, at + out, z0 + z]
    if (face === 'e') return [at + out, cu + u, z0 + z]
    return [at - out, cu - u, z0 + z]
  }
  const want: V3 = face === 's' ? [0, -1, 0] : face === 'n' ? [0, 1, 0] : face === 'e' ? [1, 0, 0] : [-1, 0, 0]
  const c = outline.reduce((s, q) => [s[0] + q[0] / outline.length, s[1] + q[1] / outline.length], [0, 0])
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i], b = outline[(i + 1) % outline.length]
    triOut(p, P(c[0], c[1]), P(a[0], a[1]), P(b[0], b[1]), want)
  }
}

/**
 * A downward-facing grid at z = 0 under a base: gives the map's ground
 * reading (lowest vertex per 2 m plan cell) a vertex at the base in every
 * cell, so it reads the model as a flat building on its base.
 */
export function groundGrid(p: Part, x0: number, y0: number, x1: number, y1: number, step = 1.8) {
  const nx = Math.max(1, Math.ceil((x1 - x0) / step)), ny = Math.max(1, Math.ceil((y1 - y0) / step))
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const a = x0 + ((x1 - x0) * i) / nx, b = x0 + ((x1 - x0) * (i + 1)) / nx
    const c = y0 + ((y1 - y0) * j) / ny, e = y0 + ((y1 - y0) * (j + 1)) / ny
    quadOut(p, [a, c, 0], [b, c, 0], [b, e, 0], [a, e, 0], [0, 0, -1])
  }
}

// ---------------------------------------------------------------------------
// Kinkaku

const W1 = 5.45, D1 = 5.2 // half-sizes of the first and second storeys
const XS = [-5.45, -3.45, -0.85, 1.25, 3.35, 5.45] // 5 bays, the second from the west wider
const YS = [-5.2, -2.6, 0, 2.6, 5.2] // 4 bays
const W3 = 2.7 // half-size of the third storey
const Z = {
  base: 0.85, deck: 1.1, beam1: 3.35, floor2: 4.0, wall2: 5.9, eave1: 6.5, floor3: 7.4, wall3: 9.5, eave2: 9.95, apex: 11.6,
}

function build(S: Sz) {
  const gold = new Part(), shingle = new Part(), wood = new Part(), plaster = new Part(), stone = new Part()
  const d = S.detail

  // ---- Stone base and the ground floor's deck -------------------------------
  box(stone, -6.15, -6.0, 0, 6.15, 6.0, Z.base, 'b')
  groundGrid(stone, -6.15, -6.0, 6.15, 6.0)
  box(wood, -5.75, -5.6, Z.base, 5.75, 5.6, Z.deck - 0.15, 'tb')
  box(wood, -5.9, -5.75, Z.deck - 0.15, 5.9, 5.75, Z.deck, 'b')
  // the low railing round the deck (open at the west, where the Sōsei joins, and at the east steps)
  railing(wood, [[-5.85, -5.7], [5.85, -5.7], [5.85, 5.7], [-5.85, 5.7]], Z.deck, 0.75, { detail: d, step: 2.6, fine: 0.5, w: 0.1, open: [3] })

  // ---- Ground floor (Hōsui-in): dark wood frame, white walls -------------
  // The room: behind the open front bay row (y from -2.6 to 5.2).
  const r0 = YS[1]
  box(plaster, -W1 + 0.05, r0, Z.deck, W1 - 0.05, D1 - 0.05, Z.beam1, 'tb') // its top hides under the head beam
  // Front of the room: five bays of shitomi shutters (dark lattice).
  for (let i = 0; i < 5; i++) {
    const u0 = XS[i] + 0.15, u1 = XS[i + 1] - 0.15
    panelWall(wood, 's', r0, u0, u1, Z.deck + 0.1, Z.beam1 - 0.1, 0.06)
    // the shutters' rails: run from inside the panel to 0.15 m in front of it (they were 5 mm off it)
    if (d) for (let k = 1; k < 6; k++) rbox(plaster, (u0 + u1) / 2, r0 - 0.13, (u1 - u0) / 2 - 0.05, 0.08, Z.deck + 0.1 + k * 0.37, Z.deck + 0.14 + k * 0.37, 0, 'b')
  }
  // Sides: a board door in the front bay of the room, white walls behind.
  for (const [face, at] of [['e', W1 - 0.05], ['w', -W1 + 0.05]] as ['e' | 'w', number][]) {
    panelWall(wood, face, at, YS[1] + 0.15, YS[2] - 0.15, Z.deck + 0.1, Z.beam1 - 0.3, 0.06)
  }
  // The open front bay row: its ceiling, and the floor is the deck.
  box(wood, -W1, -D1, Z.beam1 - 0.05, W1, r0, Z.beam1, 'tns')
  // Posts all round (square, slightly proud of the walls).
  const post = (x: number, y: number, z0: number, z1: number, p = wood, r = 0.16) => box(p, x - r, y - r, z0, x + r, y + r, z1, 'b')
  for (const x of XS) for (const y of [YS[0], YS[4]]) post(x, y, Z.deck, Z.beam1)
  for (const y of YS.slice(1, 4)) for (const x of [XS[0], XS[5]]) post(x, y, Z.deck, Z.beam1)
  for (const x of XS.slice(1, 5)) post(x, r0, Z.deck, Z.beam1, wood, 0.13)
  // Wall frame: sill, the middle rail (nageshi) and the head beam, round the room's walls.
  const ring = (z0: number, z1: number, inset = 0.0, p = wood) => {
    box(p, -W1 - 0.06 + inset, r0, z0, W1 + 0.06 - inset, D1 + 0.06 - inset, z1, 'tbs')
  }
  ring(Z.deck, Z.deck + 0.18)
  ring(2.55, 2.7)
  // head beam all round (over the open bays too)
  box(wood, -W1 - 0.08, -D1 - 0.08, Z.beam1, W1 + 0.08, D1 + 0.08, Z.beam1 + 0.25, '')
  // The band between the storeys: the second floor's veranda joists on a
  // dark beam, their white ends in a row.
  box(wood, -W1 - 0.1, -D1 - 0.1, Z.beam1 + 0.25, W1 + 0.1, D1 + 0.1, Z.floor2 - 0.2, 'b')
  if (d) {
    for (const [a, b, out] of [[[-W1, -D1 - 0.1], [W1, -D1 - 0.1], [0, -1]], [[W1, D1 + 0.1], [-W1, D1 + 0.1], [0, 1]], [[W1 + 0.1, -D1], [W1 + 0.1, D1], [1, 0]], [[-W1 - 0.1, D1], [-W1 - 0.1, -D1], [-1, 0]]] as [[number, number], [number, number], [number, number]][])
      for (let k = 0; k <= 10; k++) {
        if (out[0] === -1 && k === 5) continue // the Sōsei's ridge runs into the wall here
        const f = k / 10, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f
        rbox(plaster, x + out[0] * 0.35, y + out[1] * 0.35, out[0] ? 0.35 : 0.09, out[1] ? 0.35 : 0.09, Z.floor2 - 0.45, Z.floor2 - 0.25, 0, 'b')
      }
  } else {
    // a white line of joist ends
    box(plaster, -W1 - 0.14, -D1 - 0.14, Z.floor2 - 0.45, W1 + 0.14, D1 + 0.14, Z.floor2 - 0.3, 'tb')
  }

  // ---- Second storey (Chōon-dō), gold ---------------------------------------
  // The veranda all round, cantilevered 0.75 m, with its gold railing.
  const v2 = 0.75
  box(gold, -W1 - v2, -D1 - v2, Z.floor2 - 0.2, W1 + v2, D1 + v2, Z.floor2, '')
  railing(gold, [[-W1 - v2 + 0.1, -D1 - v2 + 0.1], [W1 + v2 - 0.1, -D1 - v2 + 0.1], [W1 + v2 - 0.1, D1 + v2 - 0.1], [-W1 - v2 + 0.1, D1 + v2 - 0.1]], Z.floor2, 0.8, { detail: d, step: 2.2, fine: 0.45, w: 0.12, low: 0.25 })
  // Walls: the body less the open veranda in the south-west (x -5.45..1.25, y -5.2..-2.6).
  const xo = XS[3]
  box(gold, xo, -D1, Z.floor2, W1, D1, Z.wall2, 'b')
  box(gold, -W1, r0, Z.floor2, xo, D1, Z.wall2, 'be')
  // the open veranda's ceiling and its free posts
  box(gold, -W1, -D1, Z.wall2 - 0.15, xo, r0, Z.wall2, 'tn')
  for (const x of XS.slice(0, 3)) post(x, -D1, Z.floor2, Z.wall2, gold, 0.14)
  post(XS[0], r0 - 0.0, Z.floor2, Z.wall2, gold, 0.14)
  // Bays: posts proud of the walls, inset panels (lattice windows and board walls) between.
  for (const x of XS) {
    if (x >= xo) post(x, -D1, Z.floor2, Z.wall2, gold, 0.13)
    post(x, D1, Z.floor2, Z.wall2, gold, 0.13)
  }
  for (const y of YS) { post(W1, y, Z.floor2, Z.wall2, gold, 0.13); if (y >= r0) post(-W1, y, Z.floor2, Z.wall2, gold, 0.13) }
  // horizontal rails: the dado line and the head
  box(gold, xo - 0.02, -D1 - 0.08, Z.wall2 - 0.3, W1 + 0.08, D1 + 0.08, Z.wall2, 'b')
  box(gold, -W1 - 0.08, r0 - 0.08, Z.wall2 - 0.3, xo, D1 + 0.08, Z.wall2, 'b')
  // the lattice windows: shaded inset panels (wood behind a gold grid in the detail model)
  const lattice = (face: 's' | 'n' | 'e' | 'w', at: number, u0: number, u1: number, z0: number, z1: number) => {
    panelWall(gold, face, at, u0, u1, z0, z1, 0.05)
    if (!d) return
    const n = Math.round((u1 - u0) / 0.22), m = Math.round((z1 - z0) / 0.22)
    for (let k = 1; k < n; k++) {
      const u = u0 + ((u1 - u0) * k) / n
      if (face === 's' || face === 'n') rbox(gold, u, at + (face === 's' ? -0.05 : 0.05), 0.025, 0.03, z0, z1, 0, 'tb')
      else rbox(gold, at + (face === 'w' ? -0.05 : 0.05), u, 0.03, 0.025, z0, z1, 0, 'tb')
    }
    for (let k = 1; k < m; k++) {
      const z = z0 + ((z1 - z0) * k) / m
      if (face === 's' || face === 'n') rbox(gold, (u0 + u1) / 2, at + (face === 's' ? -0.06 : 0.06), (u1 - u0) / 2, 0.03, z - 0.025, z + 0.025, 0, '')
      else rbox(gold, at + (face === 'w' ? -0.06 : 0.06), (u0 + u1) / 2, 0.03, (u1 - u0) / 2, z - 0.025, z + 0.025, 0, '')
    }
  }
  // Buddha room front (behind the open veranda): middle door, lattice in the side bays.
  lattice('s', r0, XS[0] + 0.25, XS[1] - 0.25, Z.floor2 + 0.8, Z.wall2 - 0.45)
  lattice('s', r0, XS[2] + 0.25, XS[3] - 0.25, Z.floor2 + 0.8, Z.wall2 - 0.45)
  panelWall(wood, 's', r0, XS[1] + 0.3, XS[2] - 0.3, Z.floor2 + 0.05, Z.wall2 - 0.4, 0.06)
  // East room's front: lattice in its two bays (Nacaru's south view)
  lattice('s', -D1, XS[3] + 0.25, XS[4] - 0.25, Z.floor2 + 0.8, Z.wall2 - 0.45)
  lattice('s', -D1, XS[4] + 0.25, XS[5] - 0.25, Z.floor2 + 0.8, Z.wall2 - 0.45)

  // ---- The first roof -------------------------------------------------------
  const R1: HanokParts & { edge: Part } = { roof: shingle, stone: shingle, red: gold, green: gold, teal: gold, lattice: gold, edge: gold }
  jroof(R1, { coarse: d ? false : true, noHips: !d,
    cx: 0, cy: 0, kind: 'skirt', ex: W1 + 2.15, ey: D1 + 2.15, ze: Z.eave1, gx: W3 + 1.0, gy: W3 + 1.0, zg: Z.floor3 + 0.05,
    lift: 0.95, flare: 0.6, sag: 0.4, th: 0.32, pow: 2.2,
    soffit: { bx: W1 + 0.2, by: D1 + 0.2, zb: Z.wall2 },
    hipRidge: { w: 0.28, h: 0.22 },
  })
  if (d) gableRafters(gold, W1 + 0.2, D1 + 0.2, W1 + 2.0, D1 + 2.0, Z.wall2 - 0.05, Z.eave1 - 0.32)

  // ---- Third storey (Kukkyō-chō), gold ---------------------------------------
  const v3 = 0.95
  box(gold, -W3 - v3, -W3 - v3, Z.floor3 - 0.2, W3 + v3, W3 + v3, Z.floor3 + 0.05, 'b')
  railing(gold, [[-W3 - v3 + 0.1, -W3 - v3 + 0.1], [W3 + v3 - 0.1, -W3 - v3 + 0.1], [W3 + v3 - 0.1, W3 + v3 - 0.1], [-W3 - v3 + 0.1, W3 + v3 - 0.1]], Z.floor3 + 0.05, 0.85, { detail: d, step: 1.25, fine: 0.4, w: 0.13, low: 0.25 })
  box(gold, -W3, -W3, Z.floor3 + 0.05, W3, W3, Z.wall3, 'b')
  for (const u of [-W3, -0.9, 0.9, W3]) for (const [face, at] of [['s', -W3], ['n', W3], ['e', W3], ['w', -W3]] as ['s' | 'n' | 'e' | 'w', number][]) {
    if (face === 's' || face === 'n') post(u, at, Z.floor3 + 0.05, Z.wall3, gold, 0.12)
    else post(at, u, Z.floor3 + 0.05, Z.wall3, gold, 0.12)
  }
  box(gold, -W3 - 0.08, -W3 - 0.08, Z.wall3 - 0.3, W3 + 0.08, W3 + 0.08, Z.wall3, 'b')
  // Each side: the panelled door in the middle bay, katō windows either side.
  // 1.2 m tall so its point stays under the head rail (at 1.45 m its head ran 3 cm behind the rail)
  const kato = bell(1.05, 1.2, d ? 8 : 4)
  for (const [face, at] of [['s', -W3], ['n', W3], ['e', W3], ['w', -W3]] as ['s' | 'n' | 'e' | 'w', number][]) {
    for (const cu of [-1.8, 1.8]) {
      flatShape(wood, face, at, cu, Z.floor3 + 0.55, kato, 0.05)
      if (d) {
        // a gold lattice over it: three uprights and two bars
        for (const du of [-0.27, 0, 0.27]) {
          const top = 1.2 - Math.abs(du) * 0.6
          if (face === 's' || face === 'n') rbox(gold, (face === 's' ? cu : -cu) + du, at + (face === 's' ? -0.07 : 0.07), 0.03, 0.03, Z.floor3 + 0.55, Z.floor3 + 0.55 + top, 0, 'tb')
          else rbox(gold, at + (face === 'w' ? -0.07 : 0.07), (face === 'e' ? cu : -cu) + du, 0.03, 0.03, Z.floor3 + 0.55, Z.floor3 + 0.55 + top, 0, 'tb')
        }
      }
    }
    // the door: a gold panel with a dark line round it, drawn as a frame round the panel (it was a dark panel
    // under the gold one, 2 cm apart)
    const z0 = Z.floor3 + 0.1, z1 = Z.wall3 - 0.45
    panelWall(wood, face, at, -0.62, -0.54, z0, z1, 0.06)
    panelWall(wood, face, at, 0.54, 0.62, z0, z1, 0.06)
    panelWall(wood, face, at, -0.54, 0.54, z0, z0 + 0.05, 0.06)
    panelWall(wood, face, at, -0.54, 0.54, z1 - 0.05, z1, 0.06)
    panelWall(gold, face, at, -0.54, 0.54, z0 + 0.05, z1 - 0.05, 0.06)
  }

  // ---- The top roof: pyramidal, deep curved eaves ---------------------------
  jroof(R1, { coarse: false, noHips: !d,
    cx: 0, cy: 0, kind: 'hip', ex: W3 + 2.25, ey: W3 + 2.25, ze: Z.eave2, gx: 0.3, gy: 0, zg: Z.apex, zr: Z.apex,
    lift: 0.95, flare: 0.6, sag: 0.6, th: 0.32, pow: 2.2,
    soffit: { bx: W3 + 0.15, by: W3 + 0.15, zb: Z.wall3 },
    hipRidge: { w: 0.22, h: 0.18 }, ridge: { h: 0.1, w: 0.3 },
  })
  if (d) gableRafters(gold, W3 + 0.15, W3 + 0.15, W3 + 2.1, W3 + 2.1, Z.wall3 - 0.05, Z.eave2 - 0.32)
  // The roban (gilt base) and the phoenix.
  box(gold, -0.45, -0.45, Z.apex - 0.25, 0.45, 0.45, Z.apex + 0.2, 'b')
  box(gold, -0.3, -0.3, Z.apex + 0.2, 0.3, 0.3, Z.apex + 0.32, 'b')
  phoenix(gold, 0, 0, Z.apex + 0.32, d)

  // ---- The Sōsei: the fishing deck on the west, over the pond -------------
  const sx0 = -11.6, sx1 = -W1 - 0.45, sy0 = -1.95, sy1 = 2.05
  box(wood, sx0, sy0, Z.deck - 0.18, sx1, sy1, Z.deck - 0.02, '')
  for (const x of [sx0 + 0.25, sx0 + 3.6]) for (const y of [sy0 + 0.25, sy1 - 0.25]) {
    post(x, y, 0, Z.deck - 0.18, wood, 0.13)
    post(x, y, Z.deck - 0.02, 3.0, wood, 0.12)
  }
  railing(wood, [[sx0 + 0.25, sy0 + 0.25], [sx1, sy0 + 0.25], [sx1, sy1 - 0.25], [sx0 + 0.25, sy1 - 0.25]], Z.deck - 0.02, 0.65, { detail: d, step: 1.8, fine: 0.45, w: 0.09, open: [1] })
  // a gabled shingle roof, ridge east-west, gable to the west
  gableRoof(shingle, wood, { x0: sx0 - 0.6, x1: -W1 - 0.2, cy: (sy0 + sy1) / 2, D: (sy1 - sy0) / 2 + 0.75, ze: 2.95, zr: 3.7, th: 0.25, detail: d })

  return [
    { part: gold, material: finish('gold-leaf', 0xf4c264, 0.35, 1) },
    { part: shingle, material: finish('kokera-shingle', 0x58524f) },
    { part: wood, material: finish('dark-wood', 0x6e5646) },
    { part: plaster, material: finish('white-plaster', 0xf0ede6) },
    { part: stone, material: finish('granite', 0xb8b2a8) },
  ] as Mat[]
}

/** Rafters under an eave: radiating gold bars from the wall head out to the eave, along each side. */
function gableRafters(p: Part, bx: number, by: number, ex: number, ey: number, z0: number, z1: number) {
  for (const s of [-1, 1]) {
    for (let u = -bx + 0.35; u <= bx - 0.35; u += 0.45) bar(p, [[u, s * by, z0], [u * (ex / bx), s * ey, z1]], 0.1, 0.12, 0, true, true)
    for (let u = -by + 0.35; u <= by - 0.35; u += 0.45) bar(p, [[s * bx, u, z0], [s * ex, u * (ey / by), z1]], 0.1, 0.12, 0, true, true)
  }
}

/** A plain gabled roof, ridge along x from x0 to x1, eaves ±D from cy. */
export function gableRoof(roof: Part, under: Part, o: { x0: number; x1: number; cy: number; D: number; ze: number; zr: number; th: number; detail: boolean }) {
  const T = o.detail ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1]
  const sag = 0.3
  const at = (s: number, x: number, t: number, dz = 0): V3 => [x, o.cy + s * o.D * (1 - t), o.ze + (o.zr - o.ze) * ((1 - sag) * t + sag * t * t) + dz]
  for (const s of [-1, 1]) {
    for (let j = 0; j < T.length - 1; j++) {
      quadOut(roof, at(s, o.x0, T[j]), at(s, o.x1, T[j]), at(s, o.x1, T[j + 1]), at(s, o.x0, T[j + 1]), [0, s, 1])
      quadOut(under, at(s, o.x0, T[j], -o.th), at(s, o.x1, T[j], -o.th), at(s, o.x1, T[j + 1], -o.th), at(s, o.x0, T[j + 1], -o.th), [0, -s * 0.2, -1])
    }
    quadOut(roof, at(s, o.x0, 0, -o.th), at(s, o.x1, 0, -o.th), at(s, o.x1, 0), at(s, o.x0, 0), [0, s, 0])
    for (const e of [o.x0, o.x1]) for (let j = 0; j < T.length - 1; j++)
      quadOut(roof, at(s, e, T[j], -o.th), at(s, e, T[j + 1], -o.th), at(s, e, T[j + 1]), at(s, e, T[j]), [e === o.x0 ? -1 : 1, 0, 0])
  }
  // the gable triangle under the west verge
  triOut(under, [o.x0 + 0.4, o.cy - o.D + 0.8, o.ze - 0.2], [o.x0 + 0.4, o.cy + o.D - 0.8, o.ze - 0.2], [o.x0 + 0.4, o.cy, o.zr - o.th], [-1, 0, 0])
  bar(roof, [[o.x0 - 0.05, o.cy, o.zr], [o.x1, o.cy, o.zr]], 0.3, 0.18, 0.1, true, false)
}

/**
 * The phoenix (hōō) on the roof, facing south: a body, the neck and crested
 * head forward, two raised wings and the tall swept tail, all gilt. About
 * 1 m tall, drawn a little bold so it reads.
 */
function phoenix(p: Part, cx: number, cy: number, z: number, detail: boolean) {
  const k = detail ? 10 : 6
  // legs/perch
  box(p, cx - 0.06, cy - 0.06, z, cx + 0.06, cy + 0.06, z + 0.18, 'b')
  // body: an ellipsoid along y
  const bz = z + 0.38
  const prof: [number, number][] = []
  for (let j = 0; j <= (detail ? 6 : 4); j++) {
    const t = -Math.PI / 2 + (j / (detail ? 6 : 4)) * Math.PI
    prof.push([Math.max(1e-3, 0.17 * Math.cos(t)), 0.3 * Math.sin(t)])
  }
  // lathe about y: build rings in the x-z plane along y
  const ringN = k
  const rings = prof.map(([r, yy]) => Array.from({ length: ringN + 1 }, (_, i) => {
    const a = (i / ringN) * Math.PI * 2
    return [cx + r * Math.cos(a), cy + yy, bz + r * 0.9 * Math.sin(a)] as V3
  }))
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < ringN; i++) {
    const a = rings[j][i], b = rings[j][i + 1], c = rings[j + 1][i + 1], d = rings[j + 1][i]
    const m: V3 = [(a[0] + c[0]) / 2 - cx, 0, (a[2] + c[2]) / 2 - bz]
    quadOut(p, a, b, c, d, m)
  }
  // neck and head, forward (south, -y) and up
  bar(p, [[cx, cy - 0.22, bz + 0.05], [cx, cy - 0.32, bz + 0.3], [cx, cy - 0.36, bz + 0.48]], 0.11, 0.08, 0.08, true, true)
  ball(p, cx, cy - 0.38, bz + 0.52, 0.09, k, 0.08)
  bar(p, [[cx, cy - 0.45, bz + 0.52], [cx, cy - 0.53, bz + 0.5]], 0.05, 0.03, 0.03, true, true)
  // crest
  bar(p, [[cx, cy - 0.36, bz + 0.58], [cx, cy - 0.3, bz + 0.7]], 0.04, 0.04, 0.0, true, true)
  // wings: raised, swept back
  for (const s of [-1, 1]) {
    const root1: V3 = [cx + s * 0.12, cy - 0.12, bz + 0.1], root2: V3 = [cx + s * 0.12, cy + 0.12, bz + 0.08]
    const tip1: V3 = [cx + s * 0.45, cy - 0.1, bz + 0.7], tip2: V3 = [cx + s * 0.62, cy + 0.28, bz + 0.55]
    quadOut(p, root1, root2, tip2, tip1, [s, 0, 0.2])
    quadOut(p, root1, tip1, tip2, root2, [-s, 0, -0.2])
    if (detail) for (const f of [0.33, 0.66]) {
      const a: V3 = [root1[0] + (root2[0] - root1[0]) * f, root1[1] + (root2[1] - root1[1]) * f, root1[2] + (root2[2] - root1[2]) * f]
      const b: V3 = [tip1[0] + (tip2[0] - tip1[0]) * f + s * 0.03, tip1[1] + (tip2[1] - tip1[1]) * f, tip1[2] + (tip2[2] - tip1[2]) * f]
      bar(p, [a, b], 0.03, 0.03, 0.0, true, false)
    }
  }
  // tail: one broad plume swept up and back (north), a flat ribbon
  const tail: [number, number, number][] = [[0.22, 0.05, 0.14], [0.45, 0.18, 0.2], [0.6, 0.42, 0.24], [0.62, 0.68, 0.2], [0.52, 0.85, 0.1]]
  for (let i = 0; i < tail.length - 1; i++) {
    const [y0, z0, w0] = tail[i], [y1, z1, w1] = tail[i + 1]
    const a: V3 = [cx - w0, cy + y0, bz + z0], b: V3 = [cx + w0, cy + y0, bz + z0], c: V3 = [cx + w1, cy + y1, bz + z1], e: V3 = [cx - w1, cy + y1, bz + z1]
    quadOut(p, a, b, c, e, [0, 0.6, -0.4]); quadOut(p, a, e, c, b, [0, -0.6, 0.4])
  }
}

if (import.meta.main) {
  const extras = { bearing: 2.5, elevation: 0, height: 12.8, osm: 'way/403551986' }
  await save('Kinkaku (Golden Pavilion)', build({ detail: false }), 'kyoto-kinkaku-ji.glb', 5000, 250_000, extras)
  await save('Kinkaku (Golden Pavilion)', build({ detail: true }), 'kyoto-kinkaku-ji.detail.glb', 40_000, 1536 * 1024, extras)
}
