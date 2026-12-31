/**
 * Wilmington Railroad Museum, 505 Nutt Street, Wilmington, North Carolina: a
 * brick freight warehouse of the Atlantic Coast Line Railroad ("Warehouse
 * B"): procedural, CC0-1.0. Low and detail GLBs.
 * bun generators/ilm-railroad-museum.ts
 * Also holds the porch and sign lettering that ilm-coast-line-center uses.
 *
 * Identity: OSM way/319505863 "Wilmington Railroad Museum", 505 Nutt Street;
 * the number 505 and the museum's signs are on the building in p1 and p2.
 * Freestanding. The locomotive ACL 250, the caboose, the boxcar and the
 * machinery beside it are separate exhibits and are not drawn.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5.2. The sign
 * front faces east to Nutt Street. Origin: the OSM outline's centroid.
 *
 * MEASURED, lidar (USGS 3DEP NC_HurFlo_NOAA_14_2020, public domain), above
 * the ground of the south side, 2.35 m: ridge 10.2 at y = 0.35, one even roof
 * slope of 0.457, eaves 6.3, south porch roof 5.55 falling to 4.85 at
 * y = -12.15, north-east shed 4.0 falling to 3.35, awning crown 4.9 reaching
 * x = 42.3. The lidar lies 0.35 m north of the OSM outline and is followed.
 * The ground is 0.35 higher at the front and 0.95 higher on the north side,
 * whose wall sinks into it.
 * PHOTO-SCALED on those: wall 16.3 m wide (p2, camera solved against the
 * lidar), the front's piers and panels, sign band, window, door, green signs
 * and letters (p1 rectified; the two agree to 0.1 m), porch deck and posts.
 * ESTIMATED: post spacing 5.05 m (the matching warehouse's, 5.05 m in p2; the
 * three posts p2 shows here are 4.6 to 5.9 m apart), awning legs, stairs.
 * NO PHOTO: the west gable and north wall, left plain. The south wall is in
 * deep shade under the porch: its brick piers show (p3), its doors don't, so
 * none are drawn.
 *
 * Photos (evidence, Wikimedia Commons):
 *  p1 "Wilmington Railroad Museum - 1.jpg", APK, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Wilmington_Railroad_Museum_-_1.jpg (east front, 2025)
 *  p2 "WRRM pic.jpg", Wilmington Railroad Museum, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:WRRM_pic.jpg (from above, east, 2019)
 *  p3 "Wilmington Railroad Museum - 13.jpg", APK, CC BY 4.0, https://commons.wikimedia.org/wiki/File:Wilmington_Railroad_Museum_-_13.jpg (porch, 2025)
 *  p4 "Atlantic Coast Line No. 250 at the Wilmington Railroad Museum in Wilmington, NC, February 2023.jpg", David Wilson, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:Atlantic_Coast_Line_No._250_at_the_Wilmington_Railroad_Museum_in_Wilmington,_NC,_February_2023.jpg (awning, B panel)
 *  p5 "Railroad Museum in Wilmington, NC IMG 4452.JPG", Billy Hathorn, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Railroad_Museum_in_Wilmington,_NC_IMG_4452.JPG (gable, 2012)
 * Aerial: USGS NAIP (public domain): dark grey roof.
 *
 * Lettering: the painted "Atlantic Coast Line Rail Road Co." is what the
 * building is known by, so it is drawn, letter positions from p1.
 * Colours: worn red-brown brick pulled light; the black sign band shares the
 * dark roof's material, to stay within six. Left out: words on the green
 * signs, ghost lettering, wall lanterns, the long access ramp east of the
 * porch, benches. Night: window and door lit; no floodlight evidence.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, flatShape, extrudeShape, onFace } from './sea-tacoma-union-station'
import { box, panel } from './nash-tennessee-state-capitol'
import { prismX, roofX, beam } from './ral-holy-name-of-jesus-cathedral'
import { writeLod, slab } from './ilm-federal-courthouse'
import { Pen, strokes } from './lettering'

// ============================================================ shared with ilm-coast-line-center

export const ACL = {
  brick: finish('acl-brick', 0xb98474),
  roof: finish('acl-roof', 0x5f6871),
  timber: finish('acl-timber', 0xa59a8b),
}

export type PorchOptions = {
  x0: number; x1: number
  /** Wall line, post line and eave line in y, and which side the porch is on. */
  wall: number; posts: number; eave: number
  /** Roof top at the wall and at the eave; deck top. */
  zw: number; ze: number; deck: number
  /** Post positions, and gaps in the railing. */
  at: number[]; gaps?: [number, number][]
  detail: boolean
}
/** A freight platform: a lean-to roof on braced timber posts over a raised plank deck with a railing. */
export function porch(roof: Part, timber: Part, o: PorchOptions) {
  const g = Math.sign(o.eave - o.wall), D = o.detail, k = (o.ze - o.zw) / (o.eave - o.wall)
  const zr = (y: number) => o.zw + k * (y - o.wall)
  prismX(roof, o.x0, o.x1, [[o.wall, o.zw], [o.eave, o.ze], [o.eave, o.ze - 0.1], [o.wall, o.zw - 0.1]])
  // boarded soffit and fascia
  prismX(timber, o.x0 + 0.03, o.x1 - 0.03, [[o.wall, o.zw - 0.1], [o.eave - g * 0.04, o.ze - 0.1], [o.eave - g * 0.04, o.ze - 0.3], [o.wall, o.zw - 0.3]])
  const w = 0.13, edge = o.posts + g * 0.15, top = zr(o.posts) - 0.3
  prismX(timber, o.x0 + 0.2, o.x1 - 0.2, [[o.wall, 0], [edge, 0], [edge, o.deck], [o.wall, o.deck]])
  for (const x of o.at) {
    box(timber, x - w, o.posts - w, x + w, o.posts + w, o.deck, top + 0.1)
    if (D) for (const s of [-1, 1]) beam(timber, [x, o.posts, top - 1.15], [x + s * 0.75, o.posts, top - 0.05], 0.07, -0.08, 0.08)
  }
  if (D) box(timber, o.x0 + 0.1, o.posts - 0.1, o.x1 - 0.1, o.posts + 0.1, top - 0.12, top + 0.05)
  // railing between the posts
  const ends = [...o.at].sort((a, b) => a - b)
  for (let i = 0; i + 1 < ends.length; i++) {
    const a = ends[i] + w, b = ends[i + 1] - w
    if (o.gaps?.some(([p, q]) => a < q && b > p)) continue
    box(timber, a, o.posts - 0.07, b, o.posts + 0.07, o.deck + 0.95, o.deck + 1.07)
    if (!D) { box(timber, a, o.posts - 0.03, b, o.posts + 0.03, o.deck + 0.1, o.deck + 0.5); continue }
    box(timber, a, o.posts - 0.04, b, o.posts + 0.04, o.deck + 0.1, o.deck + 0.2)
    const n = Math.round((b - a) / 0.42)
    for (let j = 1; j < n; j++) { const x = a + ((b - a) * j) / n; box(timber, x - 0.05, o.posts - 0.03, x + 0.05, o.posts + 0.03, o.deck + 0.2, o.deck + 0.95, null) }
  }
}

/** Capitals one unit high, h the half stroke; returns the pen and the letter's width. */
function glyph(c: string, h: number, n: number): [Pen, number] {
  const p = new Pen(), t = 1 - h
  const bowl = (w: number, a0: number, a1: number) => arc(0, 0, 1, a0, a1, n).map(([x, y]): XY => [w / 2 + x * (w / 2 - h), 0.5 + y * (0.5 - h)])
  switch (c) {
    case 'A': p.moveTo([h, 0]).lineTo([0.42, t]).lineTo([0.84 - h, 0]); p.moveTo([0.24, 0.3]).lineTo([0.6, 0.3]); return [p, 0.84]
    case 'B': p.moveTo([h, h]).lineTo([h, t]).lineTo([0.38, t]).lineTo([0.54, 0.77]).lineTo([0.38, 0.53]).lineTo([h, 0.53]); p.moveTo([0.38, 0.53]).lineTo([0.58, 0.28]).lineTo([0.4, h]).lineTo([h, h]); return [p, 0.66]
    case 'C': p.paths.push(bowl(0.8, 48, 312)); return [p, 0.74]
    case 'D': p.moveTo([h, h]).lineTo([h, t]).lineTo([0.34, t]); p.paths[0].push(...arc(0, 0, 1, 90, -90, n).map(([x, y]): XY => [0.34 + x * (0.4 - h), 0.5 + y * (0.5 - h)])); p.lineTo([h, h]); return [p, 0.74]
    case 'E': p.moveTo([0.52, t]).lineTo([h, t]).lineTo([h, h]).lineTo([0.52, h]); p.moveTo([h, 0.5]).lineTo([0.45, 0.5]); return [p, 0.52]
    case 'I': p.moveTo([h, 0]).lineTo([h, 1]); return [p, 2 * h]
    case 'L': p.moveTo([h, 1]).lineTo([h, h]).lineTo([0.5, h]); return [p, 0.5]
    case 'N': p.moveTo([h, 0]).lineTo([h, 1 - h]).lineTo([0.72 - h, h]).lineTo([0.72 - h, 1]); return [p, 0.72]
    case 'O': p.paths.push(bowl(0.88, 0, 360)); return [p, 0.88]
    case 'R': p.moveTo([h, 0]).lineTo([h, t]).lineTo([0.36, t]); p.paths[0].push(...arc(0, 0, 1, 90, -90, Math.max(4, n / 2)).map(([x, y]): XY => [0.36 + x * (0.27 - h), 0.71 + y * (0.29 - h)]).slice(1)); p.lineTo([h, 0.42 + h]); p.moveTo([0.3, 0.42 + h]).lineTo([0.6 - h / 2, 0]); return [p, 0.64]
    case 'S': p.moveTo([0.56 - h / 2, 0.8]).quadTo([0.5, t], [0.31, t], 3).quadTo([h, t], [h, 0.73], 3).quadTo([h, 0.56], [0.31, 0.5], 3).quadTo([0.6 - h, 0.43], [0.6 - h, 0.27], 3).quadTo([0.6 - h, h], [0.3, h], 3).quadTo([0.1, h], [h / 2, 0.22], 3); return [p, 0.6]
    case 'T': p.moveTo([0, t]).lineTo([0.66, t]); p.moveTo([0.33, t]).lineTo([0.33, 0]); return [p, 0.66]
    case '.': p.moveTo([h, 0]).lineTo([h, 2 * h]); return [p, 2 * h]
  }
  throw new Error(`no glyph ${c}`)
}
/** Where a serifed capital's stems end, as (across, up). */
const SERIFS: Record<string, XY[]> = { A: [[0.06, 0.04], [0.78, 0.04]], L: [[0.07, 0.96], [0.07, 0.04]], I: [[0.07, 0.96], [0.07, 0.04]], N: [[0.02, 0.96], [0.07, 0.04], [0.65, 0.96]], T: [[0.33, 0.04]], E: [[0.04, 0.96], [0.04, 0.04]], R: [[0.05, 0.96], [0.07, 0.04], [0.62, 0.04]] }
/** A word from s0 to s1 on a face, z its baseline, cap its height; `big` is the first letter's height. */
export function word(part: Part, f: Face, text: string, s0: number, s1: number, z: number, cap: number, d: number, o: { width: number; big?: number; depth?: number; segs?: number; gap?: number; serif?: number }) {
  const g = [...text].map((c, i) => { const [pen, w] = glyph(c, o.width / 2, o.segs ?? 10); return { c, pen, w, k: i === 0 && o.big ? o.big / cap : 1 } })
  const gap = o.gap ?? 0.14
  const total = g.reduce((s, q) => s + q.w * q.k, 0) + gap * (g.length - 1), kx = (s1 - s0) / total
  let u = 0
  for (const { c, pen, w, k } of g) {
    const at = u
    const place = (a: number, b: number, c: number): V3 => onFace(f, s0 + (at + a * k) * kx, z + b * cap * k, d + c)
    strokes(part, pen.paths, { lines: [0.1, 0.9], width: o.width, depth: o.depth ?? 0.03, place })
    if (o.serif) strokes(part, (SERIFS[c] ?? []).map(([a, b]): XY[] => [[a - 0.13, b], [a + 0.13, b]]), { width: o.serif, depth: (o.depth ?? 0.03) + 0.005, place })
    u += w * k + gap
  }
}

// ============================================================ the museum

const YC = 0.35, HW = 8.15, RIDGE = 10.2, SLOPE = 0.457, S = YC - HW, N = YC + HW
const XW = -38.6, XE = 38.55, PROUD = 0.15
const DECK = 1.25

async function build(D: boolean) {
  const brick = new Part(), roof = new Part(), timber = new Part(), win = new Part(), trim = new Part(), green = new Part()
  const under = (y: number) => RIDGE - 0.12 - SLOPE * Math.abs(y - YC)

  prismX(brick, XW, XE, [[S, 0], [N, 0], [N, under(N)], [YC, RIDGE - 0.12], [S, under(S)]])
  roofX(roof, XW - 0.3, XE + PROUD + 0.3, YC, HW, RIDGE - SLOPE * HW, RIDGE, 0.4, 0.22)

  // -------------------------------------------------- the east front (s = y)
  const F: Face = { o: [XE, 0, 0], n: [1, 0] }, P = PROUD
  const PANEL = 5.45 // head of the recessed panels
  for (const [a, b] of [[S, -6.6], [-3.0, -1.8], [2.55, 3.75], [7.3, N]]) slab(brick, F, a, b, 0, PANEL, 0, P)
  extrudeShape(brick, F, [[S, PANEL], [N, PANEL], [N, under(N)], [YC, RIDGE - 0.12], [S, under(S)]], 0, P)
  if (D) {
    // corbelled heads of the panels, and the brick rake under the roof
    for (const [a, b] of [[-6.6, -3.0], [-1.8, 2.55], [3.75, 7.3]]) for (let i = 0, n = Math.round((b - a) / 0.42); i < n; i++) { const s = a + ((b - a) * (i + 0.5)) / n; slab(brick, F, s - 0.11, s + 0.11, PANEL - 0.18, PANEL, 0, P - 0.03) }
    for (const g of [-1, 1]) extrudeShape(brick, F, [[YC, RIDGE - 0.2], [YC + g * HW, under(N) - 0.08], [YC + g * HW, under(N) - 0.33], [YC, RIDGE - 0.45]], P, P + 0.1)
    for (const s of [-2.4, 3.15]) slab(brick, F, s - 0.6, s + 0.6, 6.72, 8.35, P, P + 0.05) // the piers carry on up the gable
  }
  // sign band: black with white borders and white capitals
  const B0 = 5.79, B1 = 6.64
  extrudeShape(roof, F, [[S, B0], [N, B0], [N, 5.97], [7.15, B1], [-6.45, B1], [S, 5.97]], P, P + 0.03)
  slab(trim, F, S, N, B0 - 0.05, B0 + 0.04, P, P + 0.05)
  slab(trim, F, -6.45, 7.15, B1 - 0.03, B1 + 0.05, P, P + 0.05)
  for (const [a, b] of [[S, -6.45], [N, 7.15]]) extrudeShape(trim, F, [[a, 5.97], [b, B1], [b, B1 + 0.08], [a, 6.05]], P, P + 0.05)
  const o = { width: 0.2, segs: D ? 12 : 6, depth: D ? 0.03 : 0.02 }, d = P + 0.03, base = 5.9, small = 0.52, big = 0.71
  const u = (px: number) => px / 100 - 8.3 // p1 rectified at 100 px a metre
  for (const [t, a, b, cap] of [['ATLANTIC', 187, 510, big], ['COAST', 533, 730, big], ['LINE', 750, 888, big], ['RAIL', 910, 1080, 0], ['ROAD', 1100, 1330, big], ['CO.', 1375, 1522, big]] as [string, number, number, number][])
    word(trim, F, t, u(a), u(b), base, small, d, { ...o, big: cap || undefined })
  // gable window: a timber frame under a brick arch
  panel(timber, F, 0.4, 1.5, 6.42, 8.82, P + 0.07)
  const bars = D ? 3 : 1
  for (let i = 0; i < bars; i++) for (let j = 0; j < (D ? 4 : 1); j++) {
    const w = 1.26 / bars, h = 2.16 / (D ? 4 : 1), g = D ? 0.03 : 0
    panel(win, F, 0.4 - 0.63 + w * (i + 0.5), w - 2 * g, 6.54 + h * j + g, 6.54 + h * (j + 1) - g, P + 0.09)
  }
  extrudeShape(brick, F, [[-0.45, 8.82], [1.25, 8.82], [1.25, 8.95], [0.4, 9.15], [-0.45, 8.95]], P, P + 0.08)
  // green name boards
  for (const s of [-4.78, 5.5]) {
    if (D) slab(trim, F, s - 1.53, s + 1.53, 4.63, 5.24, 0, P + 0.04)
    slab(green, F, s - 1.47, s + 1.47, 4.69, 5.18, 0, P + 0.07)
  }
  // the arched freight door, glazed
  const door = (a: number, top: number): XY[] => [[0.36 - a, DECK - 0.1], [0.36 + a, DECK - 0.1], [0.36 + a, 4.35], [0.36 + a * 0.55, top - 0.09], [0.36, top], [0.36 - a * 0.55, top - 0.09], [0.36 - a, 4.35]]
  extrudeShape(brick, F, [...door(1.8, 5.0)], 0, 0.06)
  flatShape(win, F, door(1.52, 4.75), 0.09)
  if (D) {
    slab(timber, F, 0.36 - 1.5, 0.36 + 1.5, 3.3, 3.42, 0.09, 0.14)
    for (const s of [-1.5, -0.78, 0, 0.78, 1.5]) slab(timber, F, 0.36 + s - 0.05, 0.36 + s + 0.05, DECK, 3.3, 0.09, 0.14)
  }
  // the warehouse's letter B on its small black board
  slab(trim, F, -0.02, 0.76, 4.98, B0 - 0.05, 0, P + 0.03)
  slab(roof, F, 0.04, 0.7, 5.04, B0 - 0.05, 0, P + 0.05)
  if (D) word(trim, F, 'B', 0.18, 0.56, 5.12, 0.46, P + 0.05, { width: 0.24 })

  // -------------------------------------------------- awning over the front platform
  const A0 = -1.65, A1 = 2.5, AX = 42.3, SPR = 3.7, CROWN = 4.92, n = D ? 14 : 8
  const half = (A1 - A0) / 2, rise = CROWN - SPR, R = (half * half + rise * rise) / (2 * rise), ac = (A0 + A1) / 2
  const a = (Math.asin(half / R) * 180) / Math.PI
  const shell = (r: number) => arc(ac, CROWN - R, r, 90 - a, 90 + a, n)
  const outer = shell(R), inner = shell(R - 0.06)
  prismX(green, XE + 0.02, AX, [...outer, ...[...inner].reverse()])
  prismX(green, AX - 0.06, AX, outer) // the closed front end
  for (const y of [A0, A1 - 0.05]) box(green, XE + P, y, AX, y + 0.05, SPR - 0.28, SPR + 0.03)
  box(green, AX - 0.05, A0, AX, A1, SPR - 0.28, SPR + 0.03)
  for (const y of [A0 + 0.08, A1 - 0.08]) for (const x of D ? [XE + 0.6, AX - 0.1] : [AX - 0.1]) box(trim, x - 0.05, y - 0.05, x + 0.05, y + 0.05, DECK - 0.1, SPR)
  // its timber platform, with steps down on the south side
  const PD = 1.15, X1 = AX - 0.1
  box(timber, XE, A0 - 0.05, X1, A1 + 0.05, 0, PD)
  const rail = (p: V3, q: V3) => {
    beam(timber, p, q, 0.06, 1.0, 1.12)
    if (!D) { beam(timber, p, q, 0.03, 0.12, 0.5); return }
    beam(timber, p, q, 0.04, 0.1, 0.2)
    const m = Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.42))
    for (let i = 0; i <= m; i++) { const t = i / m, w = i % 4 === 0 || i === m ? 0.08 : 0.045, c = [0, 1, 2].map((k) => p[k] + (q[k] - p[k]) * t); box(timber, c[0] - w, c[1] - w, c[0] + w, c[1] + w, c[2] - 0.05, c[2] + 1.05) }
  }
  rail([X1 - 0.08, A0 + 0.05, PD], [X1 - 0.08, A1 - 0.05, PD])
  rail([XE + P + 0.1, A1 - 0.05, PD], [X1 - 0.08, A1 - 0.05, PD])
  rail([XE + P + 0.1, A0 + 0.05, PD], [X1 - 1.6, A0 + 0.05, PD])
  for (let i = 0; i < 3; i++) box(timber, X1 - 1.5, A0 - 0.05 - 0.36 * (3 - i), X1 - 0.02, A0 - 0.05, 0, 0.35 + 0.2 * (i + 1))
  rail([X1 - 0.08, A0 - 1.1, 0.4], [X1 - 0.08, A0, PD])

  // -------------------------------------------------- south porch, on the pier rhythm
  const px = Array.from({ length: 16 }, (_, i) => 38.75 - 5.05 * i).filter((x) => x > -38.5)
  porch(roof, timber, { x0: -38.4, x1: 39.5, wall: S, posts: -10.9, eave: -12.15, zw: 5.6, ze: 4.88, deck: DECK, at: [...px, -38.1], detail: D })
  const G: Face = { o: [0, S, 0], n: [0, -1] }
  if (D) for (const x of px.slice(1)) slab(brick, G, x - 0.35, x + 0.35, DECK, 5.3, 0, 0.14)
  // steps up to its street end
  const st = D ? 5 : 3
  for (let i = 0; i < st; i++) box(timber, XE, -10.75, 41.1 - (1.7 * i) / st, -8.0, 0, 0.35 + ((DECK - 0.35) * (i + 0.8)) / st)
  if (D) for (const y of [-10.8, -7.95]) rail([41.0, y, 0.45], [39.3, y, DECK])

  // -------------------------------------------------- timber lean-to at the north-east corner
  prismX(timber, 33.0, 37.75, [[N, 0], [11.55, 0], [11.55, 3.25], [N, 4.1]])
  prismX(roof, 32.9, 37.85, [[N, 4.2], [11.7, 3.32], [11.7, 3.2], [N, 4.08]])

  await writeLod('ilm-railroad-museum', 'Wilmington Railroad Museum', [
    { part: brick, material: ACL.brick },
    { part: roof, material: ACL.roof },
    { part: timber, material: ACL.timber },
    { part: win, material: PALETTE.window },
    { part: trim, material: PALETTE.trim },
    { part: green, material: finish('museum-green', 0x3f8a6c) },
  ], { bearing: 354.8, height: RIDGE, replaces: ['way/319505863'] }, D)
}

if (import.meta.main) { await build(false); await build(true) }
