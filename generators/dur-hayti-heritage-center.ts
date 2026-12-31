/**
 * Hayti Heritage Center, 804 Old Fayetteville Street, Durham, NC: the former
 * St. Joseph's A.M.E. Church (Samuel L. Leary, begun 1891; National Register
 * 1976) and the 1991 annexe joined to it: procedural, CC0-1.0, no textures.
 *   bun generators/dur-hayti-heritage-center.ts
 *
 * Frame: x towards the street (the church's front), y to its right (north), z
 * up, metres, turned 19.3 degrees; the origin is the area centroid of OSM
 * way/727582963. Heights are written above the pavement at the front door and
 * stored 1.6 m higher: the ground falls that much to the back of the lot.
 *
 * Identity: the slate spire over four sharp gables and four capped corner
 * piers, with the tall cast-iron finial that the Center reads as a veve of
 * Erzulie; tall louvred belfry lancets; stepped buttresses with stone
 * weatherings; the round window with four keystones over a round-arched door.
 *
 * Heights: no lidar covers Durham and none is published. One photo's camera was
 * solved from 15 points (1 to 5 px) with the plan free to move by half a metre:
 * nave eave 8.4, ridge 16.8 (0.4); belfry piers 18.4, gables 19.3 (0.5); spire
 * 28.1 (0.7), finial tip 30.4 (0.8); transept ridge 11.7; plinth 1.44; annexe
 * parapet 9.7, its street strip 4.85. The solved door leaf is 2.36 m, a check.
 * The annexe hall's ridge (10.7) follows from where it meets the church's roof
 * in the aerials. Estimated: the hall's eave 8.3, lobby 4.85, court walls 3.0
 * (shadow, about 1 m).
 * Plan: OSM, checked against the NC OneMap orthophotos of 2016-19 and the latest.
 * The way's western arm is an open stepped terrace, so it is not drawn.
 * Doubts: no open photo shows the south, west or annexe rear walls. The south
 * windows and buttresses mirror the north; the rest is plain.
 * The finial has no named maker in the nomination, SAH Archipedia or the Center's
 * own pages. It is drawn at its real height, with thicker bars.
 * The name in the door's tympanum goes beyond STYLE.md "Famous signs": the
 * building's own name, detail model only.
 * Left out: leaded patterns, the portrait in the round window, downpipes, the
 * slates' shaped bands (not visible in the photo), utility poles.
 *
 * Sources
 * - OSM (ODbL): way/727582963
 * - Church from the north-east, 2008 (camera fit, colours, finial): Ildar Sagdejev (Specious), CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2008-07-23_St_Joseph%27s_AME_Church.jpg
 * - National Register nomination, 1976 (architect, spire, buttresses, cast-iron finial): public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH0009.pdf
 * - SAH Archipedia: cited for facts: https://sah-archipedia.org/buildings/NC-01-063-0011
 * - Hayti Heritage Center, on the veve: cited for facts: https://www.hayti.org/mission-and-vision
 * - NC OneMap orthophotos, Orthoimagery_Latest and Orthoimagery_2016_2019: NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 */
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'
import { Pen, strokes, type Pt } from './lettering'
import { arc, bars, beam, block, box, disc, emit, gabled, pane, poly, reveal, sheet, Sunk, surround, undersides, Wall, type Open, type P2 } from './dur-duke-memorial-church'
import { CAPS, ink, line } from './dur-immaculate-conception'

const G = -1.6, LOW = G
/** The shared capitals have no J. */
const ABC: typeof CAPS = { ...CAPS, J: [new Pen().moveTo([0.42, 1]).lineTo([0.42, 0.26]).cubicTo([0.42, -0.06], [0.04, -0.08], [0, 0.22], 4).paths, 0.42] }
const UP: V3 = [0, 0, 1]
/** The nave: axis, half width, front and back; eave and ridge. */
const AY = 13, HW = 8.15, XF = 19.1, XB = -8.3, EV = 8.4, RD = 16.8, OV = 0.58
/** The tower: centre and half width. */
const TX = 17.8, TY = 6.25, TH = 2.55
const slope = (RD - EV) / (HW + OV)

/** A wall along x facing s (1 north, -1 south), from x0 to x1; `u` finds an x on it. */
function along(y: number, s: number, x0: number, x1: number) {
  const w = s > 0 ? new Wall([x1, y], [x0, y]) : new Wall([x0, y], [x1, y])
  return { w, u: (x: number) => (s > 0 ? x1 - x : x - x0) }
}

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(G)
  const brick = part(), slate = part(), cream = part(), stone = part(), glass = part(), iron = part()
  const louvre = D ? part() : slate, annexe = D ? part() : brick, pale = D ? part() : stone, roof = D ? part() : stone, link = D ? part() : stone, ink1 = part()
  const n = D ? 10 : 6

  /** A pointed or round window in its cream frame, set back in the detail model. */
  const light = (w: Wall, o: Open, sill = true, mat = glass) => {
    const q = { ...o, n }
    surround(cream, w, q, D ? 0.13 : 0.2, 0.07, o.z0, D)
    pane(mat, w, q, 0.04)
    if (D && sill) { block(stone, w, o.u - o.hw - 0.2, o.u + o.hw + 0.2, o.z0 - 0.2, o.z0, 0, 0.12, 0.05); bars(cream, w, q, [], [o.z0 + (o.zs - o.z0) * 0.3, o.zs], 0.07, 0.06) }
  }
  /** A stepped buttress: two brick stages, each under a sloping stone. */
  const butt = (w: Wall, u: number, hw: number, z1: number, z2: number, o1 = 0.95, o2 = 0.5, plinth = true) => {
    block(brick, w, u - hw, u + hw, LOW, z1, 0, o1, 0, false); block(stone, w, u - hw - 0.05, u + hw + 0.05, z1 - 0.06, z1 + 0.7, 0, o1 + 0.06, 0.62)
    block(brick, w, u - hw * 0.92, u + hw * 0.92, z1 + 0.1, z2, 0, o2, 0, false); block(stone, w, u - hw, u + hw, z2 - 0.05, z2 + 0.42, 0, o2 + 0.06, 0.34)
    if (plinth) block(stone, w, u - hw - 0.08, u + hw + 0.08, LOW, 1.44, 0, o1 + 0.1, 0.06, false)
  }
  const base = (w: Wall, a: number, b: number) => block(stone, w, a, b, LOW, 1.44, 0, 0.12, 0.08, false)

  // ------------------------------------------------------------ the nave
  gabled(slate, 'x', AY, XB - 0.35, XF + 0.35, RD, [HW + OV, EV], [HW + OV, EV], 0.3, OV)
  const front = new Wall([XF, AY - HW], [XF, AY + HW]), f = (y: number) => y - (AY - HW)
  const top = (hw: number): P2[] => [[0, RD - 0.12 - hw * slope], [hw, RD - 0.12], [2 * hw, RD - 0.12 - hw * slope]]
  const door: Open = { u: f(13.1), hw: 1.3, z0: 0.62, zs: 4.1, rise: 1.28, n }
  sheet(brick, front, 0, 2 * HW, LOW, top(HW), D ? [door] : [])
  sheet(brick, new Wall([XB, AY + HW], [XB, AY - HW]), 0, 2 * HW, LOW, top(HW))
  for (const [x, s] of [[XF, 1], [XB, -1]]) for (const m of [-1, 1]) { // cream verge boards with their short returns
    const o: V3 = [s, 0, 0], a: V3 = [x, AY + m * (HW + OV - 0.02), EV - 0.62], b: V3 = [x, AY, RD - 0.62]
    beam(cream, a, b, o, 0.36, 0.56)
    if (D) beam(cream, [x, a[1], a[2] - 0.22], [x, b[1], b[2] - 0.22], o, 0.2, 0.24)
  }
  for (const s of [-1, 1]) {
    const { w, u } = along(AY + s * HW, s, XB, XF)
    sheet(brick, w, 0, w.len, LOW, EV)
    block(cream, w, 0, w.len, EV - 0.55, EV - 0.28, 0, 0.3, 0, D)
    base(w, 0, w.len)
    for (const x of s > 0 ? [13.85, 10.45, -2.9, -6.2] : [13.85, 10.45, 7.05]) light(w, { u: u(x), hw: x < 0 ? 0.6 : 0.65, z0: 2.5, zs: 5.7, rise: 1.78 })
    if (s > 0) { // the side door under its window, in the bay beside the front
      light(w, { u: u(17.2), hw: 0.65, z0: 4.3, zs: 5.8, rise: 1.7 })
      block(cream, w, u(17.2) - 0.78, u(17.2) + 0.78, 0.8, 4.3, 0, 0.1, 0, false)
      if (D) { for (let k = 0; k < 5; k++) block(cream, w, u(17.2) - 0.45, u(17.2) + 0.45, 1.05 + k * 0.52, 1.42 + k * 0.52, 0.1, 0.13, 0, false) }
      const N = D ? 4 : 2; for (let i = 0; i < N; i++) block(stone, w, u(17.2) - 1.05, u(17.2) + 1.05, LOW, 0.8 - (i * 0.8) / N, 0, 0.95 + (i * 1.1) / N, 0, false)
    }
    for (const x of s > 0 ? [18.75, 15.5, 12.15, 9.35, -4.55, -7.85] : [12.15, 8.8, 5.4]) butt(w, u(x), 0.44, 4.8, 7.62)
  }
  // the front: corner buttress, the tall one that breaks the gable, and the door's shallow piers
  butt(front, f(20.55), 0.44, 4.8, 7.62)
  for (const y of [17.2]) {
    const u = f(y), w = front
    block(brick, w, u - 0.72, u + 0.72, LOW, 6.6, 0, 0.95, 0, false); block(stone, w, u - 0.77, u + 0.77, 6.54, 7.35, 0, 1.0, 0.72)
    block(brick, w, u - 0.68, u + 0.68, 6.7, 13.15, -0.5, 0.5, 0, false)
    poly(brick, [w.at(u - 0.68, 11, -0.5), w.at(u + 0.68, 11, -0.5), w.at(u + 0.68, 13.15, -0.5), w.at(u - 0.68, 13.15, -0.5)], [-1, 0, 0])
    const e = [[-0.78, 0.58], [0.78, 0.58], [0.78, -0.58], [-0.78, -0.58]].map(([a, o]) => [w.at(u + a, 13.12, o), w.at(u + a, 13.32, o), w.at(u + a * 0.25, 13.8, o * 0.25)])
    e.forEach((p, i) => { const q = e[(i + 1) % 4], m: V3 = [(p[0][0] + q[0][0]) / 2 - XF, (p[0][1] + q[0][1]) / 2 - y, 0.3]; poly(stone, [p[0], q[0], q[1], p[1]], [m[0], m[1], 0]); poly(stone, [p[1], q[1], q[2], p[2]], m) })
    poly(stone, e.map((p) => p[2]), UP); if (D) poly(stone, e.map((p) => p[0]), [0, 0, -1])
    block(stone, w, u - 0.82, u + 0.82, LOW, 1.44, 0, 1.06, 0.06, false)
  }
  for (const y of [11.15, 15.1]) { block(brick, front, f(y) - 0.42, f(y) + 0.42, LOW, 7.6, 0, 0.3, 0, false); block(stone, front, f(y) - 0.46, f(y) + 0.46, LOW, 1.44, 0, 0.36, 0.06, false); block(stone, front, f(y) - 0.5, f(y) + 0.5, 7.55, 8.05, 0, 0.36, 0.3) }
  base(front, f(8.8), f(11.6)); base(front, f(14.6), 2 * HW)
  if (D) for (const z of [6.2, 7.2]) block(brick, front, f(11.57), f(14.68), z, z + 0.18, 0, 0.14)
  { // door: panelled leaves, transom, blank panel, glazed tympanum with the church's name
    const w = front, u = door.u, IN = D ? -0.28 : 0.03
    if (D) reveal(brick, w, door, 0, IN)
    surround(cream, w, door, D ? 0.12 : 0.2, D ? 0.03 : 0.1, 0.62, D)
    if (D) surround(brick, w, { ...door, hw: 1.42, rise: 1.4 }, 0.36, 0.06, 4.1, true)
    sheet(cream, w, u - 1.3, u + 1.3, 0.62, 4.1, [], IN)
    pane(glass, w, { ...door, z0: 4.1 }, IN + 0.005)
    if (D) {
      for (const s of [-1, 1]) {
        sheet(glass, w, u + s * 1.12 - 0.07, u + s * 1.12 + 0.07, 1.6, 2.7, [], IN + 0.02)
        for (const [a, b] of [[0.85, 1.45], [1.6, 2.7]]) for (const x of [0.28, 0.72]) block(cream, w, u + s * x - 0.17, u + s * x + 0.17, a, b, IN, IN + 0.05, 0, false)
        block(iron, w, u + s * 0.05 - 0.02, u + s * 0.05 + 0.02, 1.5, 1.85, IN, IN + 0.08, 0, false)
      }
      block(cream, w, u - 1.3, u + 1.3, 2.92, 3.04, IN, IN + 0.1); block(cream, w, u - 1.3, u + 1.3, 3.98, 4.12, IN, IN + 0.12)
      for (let k = 0; k < 4; k++) sheet(glass, w, u - 0.8 + k * 0.41, u - 0.43 + k * 0.41, 3.1, 3.42, [], IN + 0.02)
      for (const s of [-1, 1]) sheet(glass, w, u + s * 1.12 - 0.07, u + s * 1.12 + 0.07, 3.1, 3.42, [], IN + 0.02)
      // ST. JOSEPHS A.M.E. round the arch, CHURCH across
      const text = 'ST JOSEPHS AME', h = 0.2, R = 0.92
      const adv = [...text].map((c) => (c === ' ' ? 0.5 : ABC[c][1] + 0.26) * h), sum = adv.reduce((a, b) => a + b, 0)
      let at = 0
      ;[...text].forEach((c, i) => {
        const a = Math.PI / 2 + (sum / 2 - at - adv[i] / 2) / R; at += adv[i]
        if (c === ' ') return
        const half = ABC[c][1] / 2, ca = Math.cos(a - Math.PI / 2), sa = Math.sin(a - Math.PI / 2)
        ink(ink1, w, ABC[c][0].map((q) => q.map(([x, z]): Pt => { const X = x - half; return [X * ca - z * sa, X * sa + z * ca] })), u + R * Math.cos(a), 4.13 + R * Math.sin(a), h, 0.035, IN + 0.02)
      })
      line(ink1, w, 'CHURCH', u, 4.36, 0.2, 0.035, IN + 0.02, true)
      for (const [r, a] of [[0.12, 0], [0.12, 120], [0.12, 240]]) disc(ink1, w, u + r * Math.cos((a + 90) * Math.PI / 180), 4.74 + r * Math.sin((a + 90) * Math.PI / 180), 0.06, IN + 0.02, 6)
    } else block(cream, w, u - 0.02, u + 0.02, 0.7, 2.9, 0.03, 0.06, 0, false)
    const N = D ? 4 : 2; for (let i = 0; i < N; i++) block(stone, w, u - 1.6 - i * 0.1, u + 1.6 + i * 0.1, LOW, 0.62 - (i * 0.62) / N, D ? IN : 0, 0.55 + (i * 1.2) / N, 0, false)
  }
  { // the round window: brick ring, four stone keys, and its rings of glass
    const w = front, u = f(13.05), z = 9.65, k = D ? 24 : 14
    disc(glass, w, u, z, 1.3, 0.04, k); arc(cream, w, u, z, 1.22, D ? 0.13 : 0.2, 0.08, k)
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) block(stone, w, u + a * 1.62 - (a ? 0.3 : 0.15), u + a * 1.62 + (a ? 0.3 : 0.15), z + b * 1.62 - (b ? 0.3 : 0.15), z + b * 1.62 + (b ? 0.3 : 0.15), 0, 0.12, 0, D)
    if (D) { for (const r of [0.45, 0.75, 1.02]) arc(ink1, w, u, z, r, 0.04, 0.05, 20); for (const x of [-0.45, 0.45]) block(iron, w, u + x - 0.025, u + x + 0.025, z - 1.12, z + 1.12, 0.04, 0.07, 0, false) }
    // lancet between two square lights, high in the gable
    light(w, { u, hw: 0.25, z0: 12.85, zs: 13.8, rise: 0.7 }, false); for (const s of [-1, 1]) light(w, { u: u + s * 0.86, hw: 0.23, z0: 12.85, zs: 13.8 }, false)
    if (D) block(stone, w, u - 1.25, u + 1.25, 12.62, 12.8, 0, 0.12, 0.04)
    light(w, { u: f(19.05), hw: 0.67, z0: 2.5, zs: 6.0, rise: 1.5 })
  }

  // ------------------------------------------------------------ the transept
  {
    const c = 3.8, hw = 5.1, y = 23.88, e = 8.36, r = 11.7, m = (r - e) / (hw + 0.5)
    gabled(slate, 'y', c, 17.2, y + 0.35, r, [hw + 0.5, e], [hw + 0.5, e], 0.28, 0.5)
    const w = new Wall([c + hw, y], [c - hw, y])
    sheet(brick, w, 0, 2 * hw, LOW, [[0, r - 0.1 - hw * m], [hw, r - 0.1], [2 * hw, r - 0.1 - hw * m]]); base(w, 0, 2 * hw)
    for (const s of [-1, 1]) {
      beam(cream, [c + s * (hw + 0.48), y, e - 0.55], [c, y, r - 0.55], [0, 1, 0], 0.36, 0.5)
      block(cream, w, s < 0 ? -0.45 : 2 * hw - 1.0, s < 0 ? 1.0 : 2 * hw + 0.45, e - 0.6, e - 0.2, 0, 0.45, 0.1)
      light(w, { u: hw + s * 3.27, hw: 0.44, z0: 3, zs: 5.1, rise: 1.05 })
      const q = s > 0 ? new Wall([c + hw, 21.1], [c + hw, y]) : new Wall([c - hw, y], [c - hw, 21.1]); sheet(brick, q, 0, q.len, LOW, e - 0.2); base(q, 0, q.len)
      block(cream, q, 0, q.len, e - 0.55, e - 0.28, 0, 0.3, 0, D)
      if (s > 0) { // the side door up its brick stair
        const o: Open = { u: 1.72, hw: 0.52, z0: 2, zs: 4.8, rise: 0.82, n }
        surround(cream, q, o, 0.14, 0.09, 2, D); pane(cream, q, o, 0.05); pane(glass, q, { ...o, hw: 0.4, z0: 4.85, zs: 4.88, rise: 0.6 }, 0.08)
        if (D) for (let k = 0; k < 5; k++) block(cream, q, o.u - 0.36, o.u + 0.36, 2.2 + k * 0.5, 2.55 + k * 0.5, 0.05, 0.09, 0, false)
        const N = D ? 8 : 3; for (let i = 0; i < N; i++) block(brick, q, 0.75, 2.6, LOW, 2 - (i * 2) / N, 0, 1.1 + (i * 2.4) / N, 0, false)
      }
    }
    const u = hw + 0.2, z = 9.1
    disc(glass, w, u, z, 0.72, 0.04, D ? 16 : 10); arc(cream, w, u, z, 0.66, 0.14, 0.08, D ? 16 : 10)
    if (D) for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 4, C = Math.cos(a), S = Math.sin(a), t = 0.03; poly(cream, [[-0.68, -t], [0.68, -t], [0.68, t], [-0.68, t]].map(([a2, b]) => w.at(u + a2 * C - b * S, z + a2 * S + b * C, 0.07)), w.n) }
    const o: Open = { u: hw - 0.35, hw: 0.45, z0: 0.05, zs: 1.6, rise: 0.25, n: 6 }; pane(cream, w, o, 0.15)
  }

  // ------------------------------------------------------------ the tower
  const ring = (h: number, z: number): V3[] => [[TX - h, TY - h, z], [TX + h, TY - h, z], [TX + h, TY + h, z], [TX - h, TY + h, z]]
  const c4 = ring(TH, 0), TE = 16.6, GA = 19.3, GH = 1.42
  for (let i = 0; i < 4; i++) { // south, east, north, west
    const a = c4[i], b = c4[(i + 1) % 4], w = new Wall([a[0], a[1]], [b[0], b[1]]), open = i < 2
    const bel: Open = { u: TH, hw: 0.72, z0: open ? 9.45 : 14, zs: 15.65, rise: 1.5, n }
    sheet(brick, w, 0, 2 * TH, LOW, [[0, TE], [TH - GH, TE], [TH, GA - 0.12], [TH + GH, TE], [2 * TH, TE]], D ? [bel] : [])
    if (D) {
      reveal(cream, w, bel, 0.02, -0.3); pane(louvre, w, bel, -0.28)
      const H = bel.zs + 1.1 - bel.z0, N = open ? 20 : 8
      for (let k = 0; k < N; k++) { const z = bel.z0 + 0.1 + (k * H) / N, hw = z < bel.zs ? 0.72 : 0.72 * (1 - ((z - bel.zs) / 1.5) ** 1.5); poly(cream, [w.at(TH - hw, z, -0.16), w.at(TH + hw, z, -0.16), w.at(TH + hw, z + 0.17, -0.22), w.at(TH - hw, z + 0.17, -0.22)], w.n) }
    } else pane(louvre, w, bel, 0.04)
    surround(cream, w, bel, D ? 0.12 : 0.22, 0.07, bel.z0, D)
    if (D) surround(brick, w, { ...bel, hw: 0.84, rise: 1.62 }, 0.24, 0.05, bel.zs, true)
    if (open) {
      block(brick, w, 0.3, 2 * TH - 0.3, LOW, 8.75, 0, 0.16, 0, false); light(new Wall(w.at(0, 0, 0.16).slice(0, 2) as P2, w.at(2 * TH, 0, 0.16).slice(0, 2) as P2), { u: TH, hw: 0.8, z0: 2.28, zs: 5.5, rise: 1.88 })
      block(brick, w, 0.3, 2 * TH - 0.3, 8.7, 9.1, 0, 0.24, 0.1); base(w, 0, 2 * TH); block(stone, w, 0, 2 * TH, LOW, 1.44, 0.1, 0.28, 0.08, false)
    }
    // the gable's cream boards, its own little roof running back into the spire, and the eave beside it
    const N: V3 = w.n, back = 2.2
    for (const s of [-1, 1]) {
      beam(cream, w.at(TH + s * (GH + 0.12), TE - 0.32), w.at(TH, GA - 0.3), N, 0.26, 0.32)
      poly(slate, [w.at(TH + s * (GH + 0.2), TE - 0.08, 0.3), w.at(TH, GA + 0.12, 0.3), w.at(TH, GA + 0.12, -back), w.at(TH + s * (GH + 0.2), TE - 0.08, -back)], [w.d[0] * s, w.d[1] * s, 0.6])
      const u0 = s < 0 ? 0 : TH + GH, u1 = s < 0 ? TH - GH : 2 * TH; block(cream, w, u0, u1, TE - 0.25, TE, 0, 0.2)
      poly(slate, [w.at(u0, TE, 0.26), w.at(u1, TE, 0.26), w.at(u1, TE + 1.3, -0.3), w.at(u0, TE + 1.3, -0.3)], [N[0], N[1], 0.4]) // the slates flare over the eave
    }
    if (D) block(stone, w, TH - 0.62, TH + 0.62, 17.85, 18.02, 0, 0.06, 0, false)
  }
  // spire: slate up to a sheet-metal point, with rolled hips
  const SP = 28.07, sh = (z: number) => (2.52 * (SP - z)) / (SP - TE), CP = 26.9
  slate.loft([ring(sh(TE), TE), ring(sh(CP), CP)]); pale.loft([ring(sh(CP) + 0.05, CP - 0.05), ring(0.05, SP)])
  if (D) for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const P = (z: number): V3 => [TX + sx * sh(z), TY + sy * sh(z), z], a = P(TE + 0.3), b = P(CP), t: V3 = [-sy * 0.045, sx * 0.045, 0], o = 0.05
    const L = (q: V3, k: number): V3 => [q[0] + t[0] * k + sx * (k ? 0 : o), q[1] + t[1] * k + sy * (k ? 0 : o), q[2]]
    for (const k of [-1.6, 1.6]) poly(iron, [L(a, k), L(a, 0), L(b, 0), L(b, k)], [sx + t[0] * k * 20, sy + t[1] * k * 20, 0.2])
  }
  // diagonal corner piers in three stages, the last rising free as a capped turret
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const r = Math.SQRT1_2, t: P2 = [-sy * r, sx * r], hw = 0.47, c: P2 = [TX + sx * TH, TY + sy * TH]
    const w = new Wall([c[0] - t[0] * hw, c[1] - t[1] * hw], [c[0] + t[0] * hw, c[1] + t[1] * hw]), L = 2 * hw, I = -0.5
    if (sx > 0 || sy < 0) {
      block(brick, w, 0, L, LOW, 8.6, I, 1.1, 0, false); block(stone, w, -0.05, L + 0.05, 8.54, 9.2, I, 1.16, 0.55)
      block(stone, w, -0.1, L + 0.1, LOW, 1.44, I, 1.2, 0.06, false)
      block(brick, w, 0, L, 8.8, 13.6, I, 0.72, 0, false); block(stone, w, -0.05, L + 0.05, 13.54, 14.15, I, 0.78, 0.5)
    }
    const T = (h: number, z: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([a, b]) => w.at(hw + a, z, -0.02 + b))
    const lo = sx > 0 || sy < 0 ? 13.6 : 9.5
    const rise = (p: Sunk, lower: V3[], upper: V3[]) => lower.forEach((q, i) => { const j = (i + 1) % 4, m: V3 = [(q[0] + lower[j][0]) / 2 - w.at(hw, 0)[0], (q[1] + lower[j][1]) / 2 - w.at(hw, 0)[1], 0.05]; poly(p, [q, lower[j], upper[j], upper[i]], m) })
    rise(brick, T(0.47, lo), T(0.47, 17.95)); rise(stone, T(0.55, 17.9), T(0.55, 18.05)); rise(stone, T(0.55, 18.05), T(0.14, 18.42)); poly(stone, T(0.14, 18.42), UP); if (D) poly(stone, T(0.55, 17.9), [0, 0, -1])
  }

  { // the finial: a spear through leaves and four scrolled hearts, 2.3 m tall, seen the same from every side
    const Z = SP - 0.06, p = (q: (k: Pen) => Pen) => q(new Pen()).paths, t = D ? 0.032 : 0.09, k = D ? 1.1 : 1.3
    const frame = p((q) => q.moveTo([0, 0.75]).cubicTo([0.2, 0.78], [0.27, 0.9], [0.26, 1.05], D ? 5 : 3).lineTo([0.26, 1.16]).cubicTo([0.26, 1.3], [0.12, 1.3], [0.1, 1.18], D ? 5 : 3).cubicTo([0.09, 1.08], [0.18, 1.08], [0.17, 1.15], D ? 3 : 2))
    const inner = p((q) => q.moveTo([0, 1.12]).cubicTo([0.1, 0.94], [0.2, 0.92], [0.24, 1.04], 4).moveTo([0.26, 0.88]).lineTo([0.22, 0.66]).moveTo([0, 0.98]).cubicTo([0.06, 0.84], [0.12, 0.84], [0.13, 0.94], 3))
    const leaves = p((q) => q.moveTo([0, 0.16]).lineTo([0.1, 0.28]).lineTo([0.09, 0.48]).moveTo([0, 0.3]).lineTo([0.06, 0.5]).moveTo([0, 1.42]).cubicTo([0.16, 1.5], [0.15, 1.72], [0.04, 1.8], D ? 5 : 3).lineTo([0.1, 1.7]).moveTo([0, 1.3]).lineTo([0.07, 1.36]))
    for (const a of [0, 90, 180, 270]) {
      const C = Math.cos((a * Math.PI) / 180), S = Math.sin((a * Math.PI) / 180), place = (u: number, v: number, w: number): V3 => [TX + C * u * k - S * (w - t / 2), TY + S * u * k + C * (w - t / 2), Z + v]
      strokes(iron, D ? [...frame, ...inner, ...leaves] : [frame[0], leaves[0], leaves[2]], { figure: true, width: t, depth: t, place, back: true })
      if (D) box(iron, TX + C * 0.22 - 0.04, TX + C * 0.22 + 0.04, TY + S * 0.22 - 0.04, TY + S * 0.22 + 0.04, Z + 0.6, Z + 0.68, true, true)
    }
    const rod = (h: number, a: number, b: number) => box(iron, TX - h, TX + h, TY - h, TY + h, Z + a, Z + b, false)
    rod(D ? 0.028 : 0.05, 0, 2.2); if (D) for (const z of [0.62, 1.34]) box(iron, TX - 0.06, TX + 0.06, TY - 0.06, TY + 0.06, Z + z, Z + z + 0.1, true, true)
    const s = D ? 0.055 : 0.09; iron.loft([ring(0.01, 0).map((q): V3 => [q[0], q[1], Z + 2.12]), [[TX - s, TY - s, Z + 2.22], [TX + s, TY - s, Z + 2.22], [TX + s, TY + s, Z + 2.22], [TX - s, TY + s, Z + 2.22]], ring(0.005, 0).map((q): V3 => [q[0], q[1], Z + 2.39])])
  }

  // ------------------------------------------------------------ the 1991 annexe
  // glazed link and hall under one ridge, which dies into the church's roof
  gabled(link, 'y', -3, 0, AY - HW, 10.72, [5.7, 8.32], [5.9, 8.32], 0.2, 0.25)
  gabled(slate, 'y', -3, AY - HW - 0.02, 7.2, 10.72, [5.2, 8.53], [5.4, 8.53], 0, 0)
  gabled(slate, 'y', -3, -21.45, 0, 10.7, [5.7, 8.3], [5.9, 8.3], 0.25, 0.3)
  for (const s of [-1, 1]) {
    const x = -3 + (s < 0 ? -5.4 : 5.6), g = s > 0 ? new Wall([x, 0], [x, AY - HW]) : new Wall([x, AY - HW], [x, 0]), w = s > 0 ? new Wall([x, -21.4], [x, 0]) : new Wall([x, 0], [x, -21.4])
    sheet(D ? glass : annexe, g, 0, g.len, LOW, 8.2); if (D) for (let k = 0; k < 4; k++) block(cream, g, 0.1 + k * 1.52, 0.22 + k * 1.52, LOW, 8.2, 0, 0.08, 0, false)
    sheet(annexe, w, 0, w.len, LOW, 8.25)
  }
  if (D) for (const y of [0.1, 2.4, 4.6]) for (const s of [-1, 1]) beam(cream, [-3 + s * 5.75, y - 0.08, 8.33], [-3, y - 0.08, 10.74], [0, 1, 0], 0.16, 0.08, false) // the skylight's white frames
  sheet(annexe, new Wall([-8.4, -21.4], [2.6, -21.4]), 0, 11, LOW, [[0, 8.2], [5.4, 10.62], [11, 8.2]])
  // flat-roofed block, its lobby and the lower strip along the street; the south wall runs askew
  const slab = (p: P2[], z: number, cope = 0.35) => {
    p.forEach((a, i) => { const b = p[(i + 1) % p.length], w = new Wall(a, b); sheet(annexe, w, 0, w.len, LOW, z - cope); block(stone, w, -0.06, w.len + 0.06, z - cope, z, -0.35, 0.08); if (D) poly(stone, [w.at(0, z, -0.35), w.at(w.len, z, -0.35), w.at(w.len, z - 0.4, -0.35), w.at(0, z - 0.4, -0.35)], [-w.n[0], -w.n[1], 0]) })
    poly(roof, p.map(([x, y]): V3 => [x, y, z - (D ? 0.38 : 0.04)]), UP)
  }
  const south = (x: number) => -22.2 + (x - 3) * 0.208
  slab([[3, south(3)], [18.2, south(18.2)], [18.2, -8.7], [3, -8.7]], 9.7)
  slab([[18.2, south(18.2)], [20.6, south(20.6)], [20.6, -8.75], [18.2, -8.75]], 4.85, 0.25)
  slab([[2.6, -8.7], [5.65, -8.7], [5.65, -0.2], [2.6, -0.2]], 4.85, 0.25)
  { const e = new Wall([18.2, south(18.2)], [18.2, -8.7]), w = new Wall([18.2, -8.7], [3, -8.7]), l = new Wall([20.6, south(20.6)], [20.6, -8.75]), at = (q: Wall, y: number) => y - q.a[1]
    for (const q of [e, w]) { block(stone, q, 0, q.len, 7.4, 7.62, 0, 0.08) }
    const sash = (q: Wall, u: number, z0: number, z1: number, hw: number) => { surround(cream, q, { u, hw, z0, zs: z1 }, 0.12, 0.06, z0, D); pane(glass, q, { u, hw, z0, zs: z1 }, 0.04); if (D) { block(cream, q, u - hw - 0.15, u + hw + 0.15, z0 - 0.16, z0, 0, 0.1); bars(cream, q, { u, hw, z0, zs: z1 }, [0], [(z0 + z1) / 2], 0.05, 0.055) } }
    for (const y of [-11.6, -14.6, -17.6]) { sash(e, at(e, y), 5.5, 7.1, 0.5); sash(l, at(l, y - 0.3), 2.9, 4.1, 0.45) }
    sash(w, 2.6, 5.5, 7.1, 0.55) }
  box(pale, 7.2, 13.2, -16.3, -11.6, 9.3, 10.75, true); if (D) for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) box(iron, 7.8 + j * 1.0, 8.5 + j * 1.0, -15.4 + k * 1.1, -14.7 + k * 1.1, 10.75, 10.95)
  // the walled courts behind: brick under a white coping
  for (const [a, b] of [[[-8.4, 6.2], [-19.7, 3.7]], [[-19.7, 3.7], [-14.7, -22.6]], [[-14.7, -22.6], [-3, -23.2]]] as [P2, P2][]) {
    const w = new Wall(a, b), t = 0.7; sheet(annexe, w, 0, w.len, LOW, 2.8, [], t, false)
    sheet(annexe, w, 0, w.len, LOW, 2.8, [], 0, true); block(roof, w, -0.05, w.len + 0.05, 2.8, 3, -0.05, t + 0.05)
    for (const [u, s] of [[0, -1], [w.len, 1]]) poly(annexe, [w.at(u, LOW), w.at(u, 2.8), w.at(u, 2.8, t), w.at(u, LOW, t)], w.dir(s, 0))
  }
  return { annexe, brick, slate, cream, stone, glass, iron, louvre, pale, roof, link, ink1 }
}

if (import.meta.main) for (const D of [false, true]) {
  const q = build(D)
  emit('dur-hayti-heritage-center', 'Hayti Heritage Center', [
    { part: q.brick, material: finish('red-brick', 0xb0614c) },
    { part: q.slate, material: finish('blue-slate', 0x6d7887) },
    { part: q.cream, material: finish('cream-paint', 0xf0e2c2) },
    { part: q.stone, material: finish('buff-stone', 0xc2b39c) },
    { part: q.glass, material: PALETTE.window },
    { part: q.iron, material: finish('cast-iron', 0x4a4f57) },
    ...(D ? [
      { part: q.annexe, material: finish('brown-brick', 0x9b5c4e) },
      { part: q.louvre, material: finish('louvre-shadow', 0x5d5650) },
      { part: q.pale, material: finish('grey-metal', 0xa3aca6) },
      { part: q.roof, material: finish('white-membrane', 0xe8e6df) },
      { part: q.link, material: finish('glass-link', 0xbfcbcb, 0.24) },
      { part: q.ink1, material: finish('pale-lettering', 0xc9d3c4) },
    ] : []),
  ], { osm: 'way/727582963', bearing: 19.3, height: 32 }, D)
}
