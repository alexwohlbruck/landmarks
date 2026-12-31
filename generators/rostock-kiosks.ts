/**
 * The two kiosks in front of Rostock Hauptbahnhof, two models from one
 * generator: original procedural geometry, CC0-1.0.
 * bun generators/rostock-kiosks.ts
 * Writes models/<id>.glb and models/<id>.detail.glb for
 *   rostock-kiosk-ditsch      the bakery, south-east of the station's entrance
 *   rostock-kiosk-doener-biz  the döner stand, north-west of it
 * They stand 19 m apart on the Konrad-Adenauer-Platz, so each is its own model.
 *
 * Map frame here: x east, y north, z up, metres; the origin is the middle of the
 * hexagon. Placed at bearing 46 (Ditsch) and 49 (döner biz), so that each
 * model's north side, face 0, is the serving hatch toward the square. The other
 * faces follow clockwise.
 *
 * What makes them the kiosks
 * 1. A regular hexagon with 2.6 m sides in a grey steel frame, three bays a side.
 * 2. A low six-sided roof of pale sheet metal that carries on past the walls as
 *    a wide canopy of clear glass on steel ribs.
 * 3. Ditsch: three red script signs over every second side, each with its
 *    tapering underline and a pretzel; a tan and white striped plinth; an angular
 *    steel cowl; the pastry case that juts out of the hatch.
 *    döner biz: a red band under the canopy, dark maroon panels with the gold
 *    ring of its logo, a steel ledge, a round pale cowl, the spit in the hatch.
 *
 * Sources
 * - OSM (c) OpenStreetMap contributors, ODbL: way/106746273 (Ditsch),
 *   way/106746275 (döner biz): outline, bearing, name.
 * - (c) GeoBasis-DE/M-V 2024: surface model DOM1 (WCS mv_dom1) and orthophoto
 *   (WMS mv_dop).
 * - Photos, opened and compared:
 *   "Rostock Hauptbahnhof, 2019 (02)", Bahnfrend, CC BY-SA 4.0: Ditsch from the
 *     east, döner biz behind it
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(02).jpg
 *   "Rostock Hauptbahnhof, 2019 (04)", Bahnfrend, CC BY-SA 4.0: both from the north
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(04).jpg
 *   "Rostock Hauptbahnhof, 2019 (01)", Bahnfrend, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(01).jpg
 *   "Ditch", Susanne Nilsson, CC BY-SA 2.0: the hatch and sign by night, 2015
 *     https://commons.wikimedia.org/wiki/File:Ditch_(24312171085).jpg
 *   "Rostock Hauptbahnhof Fassade Eingang Nord", Horst-schlaemma, public domain, 2010
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_Fassade_Eingang_Nord.jpg
 *   "Rostock-hbf-nord", CC BY-SA 2.5: both by night
 *     https://commons.wikimedia.org/wiki/File:Rostock-hbf-nord.jpg
 *   Panoramax 9e098ee2-abd6-48f4-bb82-55cd6ebb122d, !i!, CC BY-SA 4.0,
 *     2025-09-07: both from the north-north-west, the newest view
 *     https://api.panoramax.xyz/#focus=pic&pic=9e098ee2-abd6-48f4-bb82-55cd6ebb122d
 *
 * Measured: the hexagon (OSM, 2.58 m to its corners), the canopy (3.9 m to its
 * corners, orthophoto), the roof, 3.15 m at the cowl, 2.6 m over the walls and
 * 2.3 m at the canopy's edge (surface model, about 0.2 m). OSM's height of 3 is
 * close to that.
 * Estimated from photos: bays, sill, bands, ribs, cowls, hatch, counter, signs.
 * The Ditsch letters are traced from the 2015 photo, straightened.
 *
 * The street stands 0.3 m over y = 0 (LIFT): the forecourt is flat within 0.2 m,
 * and the map sinks every flat model by 0.3 m. Heights here are over the street.
 *
 * Doubts and simplifications
 * - No open photo shows the sides toward the station: they repeat the closed
 *   bays of their neighbours, without a door, though there must be one.
 * - Ditsch's plinth is that of 2019; the 2025 photo is too dark to tell. Its
 *   stripes are drawn at half their real number. The döner biz has the round
 *   cowl and the closed north-west sides of 2025. The food pictures its panels
 *   carried then are left out: the maroon and gold of 2019 stay.
 * - Posters are blank, and food pictures are plain fields of colour. Bins, the
 *   condiment box, menu lettering and the seasonal stalls are left out.
 * - Night: the glass, the hatch and the Ditsch signs are lit, as in the photos.
 */
import { closeUp, roomFor } from './close-backs'
import { writeGlb, Part, cross, sub, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'

/** Corner radius of the walls, of the canopy and of the cowl's opening. */
const R = 2.58, CANOPY = 3.9, TOP = 0.42
const C30 = Math.cos(Math.PI / 6)
/** The glass plane of the walls; frames stand in front of it. */
const A = R * C30 - 0.07
const HALF = A * Math.tan(Math.PI / 6)
/** The street over y = 0: the map sinks a flat model 0.3 m into its terrain, which would hide the base rail. */
const LIFT = 0.3
const BASE = 0.13, SILL = 0.87, HEAD = 2.06, FROST = 1.18
/** Height of the roof's upper face at corner radius r: one slope from cowl to canopy edge. */
const roofZ = (r: number) => 2.62 - (r - R) * 0.25

const steel = finish('kiosk-steel', 0xb3b7b8, 0.6)
const sheet = finish('kiosk-roof', 0xd3d6d6, 0.6)
const frosted = finish('frosted-pane', 0xbcc7ca)
const canopyGlass: MaterialSpec = { name: 'glass', color: 0x9cc3d6, roughness: 0.24, opacity: 0.32, doubleSided: true }
const inside: MaterialSpec = { name: 'interior', color: 0x9a7c5e, roughness: 0.85, floodlight: () => 1 }
const food: MaterialSpec = { name: 'food', color: 0xa8714b, roughness: 0.85, floodlight: () => 0.9 }
const salad: MaterialSpec = { name: 'salad', color: 0x7f9a52, roughness: 0.85, floodlight: () => 0.9 }
const white = finish('panel-white', 0xf0ece4)
const tan = finish('panel-tan', 0xc99a6c)
const maroon = finish('panel-maroon', 0x57282b)
const red = finish('band-red', 0xb52f33)
const gold = finish('logo-gold', 0xd9bd7c)
const signRed = finish('neon-ditsch-red', 0xc4202e)
const pretzelWhite = finish('neon-pretzel', 0xdfe6f2)

class Model {
  layers = new Map<string, { part: Part; material: MaterialSpec }>()
  at(m: MaterialSpec): Part {
    let l = this.layers.get(m.name)
    if (!l) this.layers.set(m.name, (l = { part: new Part(), material: m }))
    return l.part
  }
}

/** Side k of the hexagon: u to the right of someone facing it, z up, d out of the glass. */
type Face = (u: number, z: number, d: number) => V3
const face = (k: number): Face => {
  const t = (k * Math.PI) / 3, n = [Math.sin(t), Math.cos(t)], r = [-Math.cos(t), Math.sin(t)]
  return (u, z, d) => [n[0] * (A + d) + r[0] * u, n[1] * (A + d) + r[1] * u, z]
}

/** A flat pane in the wall's plane. */
const pane = (p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d = 0, no = 0) =>
  p.quad(f(u0, z0, d), f(u1, z0, d), f(u1, z1, d), f(u0, z1, d), [[no, 0], [no + 1, 0], [no + 1, 1], [no, 1]])

/** The same with a board let into it, in one plane, so that nothing lies over anything; `fill` draws the board. */
function around(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, b: [number, number, number, number], fill: Swatches, no = 0) {
  const [a0, a1, b0, b1] = b
  pane(p, f, u0, u1, z0, b0, 0, no); pane(p, f, u0, u1, b1, z1, 0, no); pane(p, f, u0, a0, b0, b1, 0, no); pane(p, f, a1, u1, b0, b1, 0, no)
  const w = fill.reduce((t, [, q]) => t + q, 0)
  let u = a0
  for (const [part, q] of fill) { pane(part, f, u, (u += ((a1 - a0) * q) / w), b0, b1) }
}
/** Fields of colour side by side, each with its share of the width. */
type Swatches = [Part, number][]

/** A solid with a side view given as (d, z) points, counter-clockwise from the side where d runs right, from u0 to u1. */
function bar(p: Part, f: Face, u0: number, u1: number, prof: Pt[]) {
  const n = prof.length, a = prof.map(([d, z]) => f(u0, z, d)), b = prof.map(([d, z]) => f(u1, z, d))
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.quad(a[i], b[i], b[j], a[j]) }
  p.cap(a, true); p.cap([...b].reverse(), true)
}
const block = (p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) =>
  bar(p, f, u0, u1, [[d0, z0], [d0, z1], [d1, z1], [d1, z0]].reverse() as Pt[])

/** A ring of n corners. */
const ring = (n: number, rx: number, ry: number, z: number, turn = 0): V3[] =>
  Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) / n) * 2 * Math.PI + turn; return [rx * Math.cos(t), ry * Math.sin(t), z] })
const hex = (r: number, z: number) => ring(6, r, r, z, Math.PI / 6)

/** A straight bar with a square section between two points, `w` wide and from `lo` below to `hi` above. */
function beam(p: Part, a: V3, b: V3, w: number, lo: number, hi: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), s = [(-(b[1] - a[1]) / l) * (w / 2), ((b[0] - a[0]) / l) * (w / 2)]
  const sec = (q: V3): V3[] => [[q[0] - s[0], q[1] - s[1], q[2] - lo], [q[0] + s[0], q[1] + s[1], q[2] - lo], [q[0] + s[0], q[1] + s[1], q[2] + hi], [q[0] - s[0], q[1] - s[1], q[2] + hi]]
  const A0 = sec(a), B0 = sec(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(A0[i], A0[j], B0[j], B0[i]) }
  p.cap([...A0].reverse(), true); p.cap(B0, true)
}

function roof(m: Model, detail: boolean) {
  const p = m.at(sheet), s = m.at(steel), g = m.at(canopyGlass), edge = R + 0.1
  p.loft([hex(edge, roofZ(edge)), hex(TOP, roofZ(TOP))]); p.cap(hex(TOP, roofZ(TOP)), true)
  p.loft([hex(edge, roofZ(edge) - 0.06), hex(edge, roofZ(edge))])
  p.loft([hex(A / C30, roofZ(edge) - 0.06), hex(edge, roofZ(edge) - 0.06)].map((r) => [...r].reverse()))
  const o = hex(CANOPY, roofZ(CANOPY) - 0.02), i = hex(edge, roofZ(edge) - 0.02)
  for (let k = 0; k < 6; k++) g.quad(o[k], o[(k + 1) % 6], i[(k + 1) % 6], i[k])
  const w = detail ? 0.07 : 0.1
  const c0 = hex(TOP + 0.02, roofZ(TOP + 0.02)), c1 = hex(CANOPY + 0.02, roofZ(CANOPY + 0.02))
  for (let k = 0; k < 6; k++) beam(s, c0[k], c1[k], w, 0.07, 0.05)
  // three ribs a side carry the glass, square to its edge
  for (let k = 0; k < 6; k++) {
    const f = face(k), a0 = edge * C30, a1 = CANOPY * C30
    for (const u of detail ? [-0.97, 0, 0.97] : [-0.65, 0.65]) {
      beam(s, f(u, roofZ(edge), a0 - A), f(u, roofZ(CANOPY) , a1 + 0.02 - A), w - 0.015, 0.07, 0.05)
      if (detail) block(s, f, u - 0.03, u + 0.03, HEAD + 0.12, roofZ(edge) - 0.05, 0.03, 0.12)
    }
    if (detail) { // the seam half way up the sheet metal
      const r = 1.62, h = (r * C30) * Math.tan(Math.PI / 6) - 0.03
      beam(s, f(-h, roofZ(r), r * C30 - A), f(h, roofZ(r), r * C30 - A), 0.05, 0.02, 0.05)
    }
  }
}

/** Posts at the corners and the frame that runs round. */
function frame(m: Model, k: number, posts: number[], detail: boolean) {
  const s = m.at(steel), f = face(k), w = detail ? 0.035 : 0.045, top = roofZ(R + 0.1) - 0.06
  for (const u of posts) block(s, f, u - w, u + w, 0, top, 0, 0.075)
  // one mitred post on the corner to the next side
  const g = face((k + 5) % 6), b = HALF - 0.075, o = 0.085, tip = HALF + o * Math.tan(Math.PI / 6)
  const at = (z: number) => [f(b, z, 0), f(b, z, o), f(tip, z, o), g(-b, z, o), g(-b, z, 0)].reverse()
  const lv = [at(0), at(top)], turn = cross(sub(lv[0][1], lv[0][0]), sub(lv[0][2], lv[0][1]))[2]
  const up = turn > 0 ? lv : lv.map((r) => [...r].reverse())
  s.loft(up); s.cap(up[1], true)
  const e = HALF - 0.07, cut = (z0: number, z1: number, open = false) => {
    const at = [-e, ...posts.flatMap((u) => [u - w, u + w]), e]
    for (let i = 0; i < at.length; i += 2) if (!(open && i === 2)) block(s, f, at[i], at[i + 1], z0, z1, 0, 0.065)
  }
  cut(0, BASE); cut(SILL - 0.04, SILL + 0.04, k === 0); cut(HEAD - 0.04, HEAD + 0.04)
}

const BAY = 0.54, HATCH = 0.96

/** The hatch: a lit room behind the wall. */
function hatch(m: Model, z0: number, back: number) {
  const p = m.at(inside), f = face(0), a = -HATCH, b = HATCH, z1 = HEAD
  p.quad(f(a, z0, -back), f(b, z0, -back), f(b, z1, -back), f(a, z1, -back))
  p.quad(f(a, z0, 0), f(a, z0, -back), f(a, z1, -back), f(a, z1, 0))
  p.quad(f(b, z0, -back), f(b, z0, 0), f(b, z1, 0), f(b, z1, -back))
  p.quad(f(a, z0, 0), f(b, z0, 0), f(b, z0, -back), f(a, z0, -back))
  p.quad(f(a, z1, -back), f(b, z1, -back), f(b, z1, 0), f(a, z1, 0))
}

/** "Ditsch", its centre-lines traced from the straightened photo, in its pixels. */
function ditsch(n: number): Pt[][] {
  const pen = new Pen()
  pen.moveTo([95, 355]).cubicTo([55, 220], [110, 95], [245, 112], n)
  pen.moveTo([254, 78]).quadTo([232, 260], [234, 480], 2).cubicTo([230, 640], [205, 690], [140, 692], n).cubicTo([55, 690], [65, 600], [130, 605], n)
    .cubicTo([190, 630], [230, 690], [315, 684], n).cubicTo([430, 640], [425, 290], [262, 130], n + 2)
  pen.moveTo([496, 262]).lineTo([502, 312])
  pen.moveTo([425, 690]).lineTo([492, 625])
  pen.moveTo([498, 368]).lineTo([499, 610]).cubicTo([500, 720], [560, 720], [612, 620], n)
  pen.moveTo([641, 252]).lineTo([621, 420]).lineTo([620, 620]).cubicTo([630, 735], [700, 690], [735, 540], n).lineTo([768, 340])
  pen.moveTo([552, 394]).lineTo([686, 400])
  pen.moveTo([752, 480]).cubicTo([775, 590], [815, 610], [803, 675], n).quadTo([780, 725], [728, 678], 2)
  pen.moveTo([942, 490]).cubicTo([940, 370], [860, 350], [854, 520], n).cubicTo([850, 720], [940, 740], [995, 610], n)
  pen.moveTo([1036, 226]).lineTo([1022, 480]).lineTo([1018, 732])
  pen.moveTo([1028, 540]).cubicTo([1050, 400], [1132, 340], [1132, 480], n).lineTo([1132, 732])
  return pen.paths
}

/** `strokes`, with the slivers that fold over inside its tightest bends turned to face out again. */
function script(p: Part, paths: Pt[][], o: Parameters<typeof strokes>[2]) {
  const t = new Part(), O = o.place(0, 0, 0), W = sub(o.place(0, 0, 1), O)
  strokes(t, paths, o)
  for (let i = 0; i < t.pos.length; i += 9) {
    const v = [0, 3, 6].map((k): V3 => [t.pos[i + k], -t.pos[i + k + 2], t.pos[i + k + 1]])
    const w = v.map((q) => sub(q, O).reduce((a, x, k) => a + x * W[k], 0)), n = cross(sub(v[1], v[0]), sub(v[2], v[0])), out = n.reduce((a, x, k) => a + x * W[k], 0)
    const flat = Math.max(...w) - Math.min(...w) < 1e-6, front = w[0] > o.depth / 2
    if (flat && out > 0 !== front) p.tri(v[0], v[2], v[1]); else p.tri(v[0], v[1], v[2])
  }
}

/** The lit sign that stands over side k on two posts. */
function sign(m: Model, k: number, detail: boolean) {
  const f = face(k), r = m.at(signRed), s = m.at(steel)
  const sx = 1.12 / 1120, sy = 0.62 / 650, rise = Math.tan((8.5 * Math.PI) / 180), d0 = -0.02
  // photo pixels → sign: x to the right, y down, the whole rising to the right
  const at = (x: number, y: number, d: number): V3 => { const u = (x - 640) * sx; return f(u, 2.98 - (y - 765) * sy + u * rise, d0 + d) }
  const body = detail ? 0.08 : 0
  const paths = ditsch(detail ? 5 : 3)
  if (detail) script(s, paths, { width: 78, depth: body, place: (x, y, w) => at(x, y, w), back: true })
  script(r, paths, { width: detail ? 66 : 74, depth: 0.05, place: (x, y, w) => at(x, y, body + w), back: !detail })
  const line = (p: Part, grow: number, a: number, b: number) => {
    const q = [[12 - grow, 875 + grow], [1290 + grow, 792 + grow], [1290 + grow, 765 - grow], [20 - grow, 765 - grow]]
    const F = q.map(([x, y]) => at(x, y, b)), B = q.map(([x, y]) => at(x, y, a))
    p.cap(F, true); p.cap([...B].reverse(), true)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(B[i], B[j], F[j], F[i]) }
  }
  if (detail) line(s, 6, 0, body)
  line(r, 0, body, body + 0.05)
  for (const x of [330, 1010]) {
    const u = (x - 640) * sx, a = (A + d0) / C30
    block(s, f, u - 0.03, u + 0.03, roofZ(a) - 0.05, 2.98 - 60 * sy + u * rise, d0 - 0.05, d0)
  }
  if (!detail) return
  // the pretzel at the end of the line, in front of it
  const pen = new Pen(), c: Pt = [1262, 800]
  pen.circle(c, 78, 84, 12)
  pen.moveTo([c[0] - 55, c[1] + 55]).lineTo([c[0] + 32, c[1] - 30])
  pen.moveTo([c[0] + 55, c[1] + 55]).lineTo([c[0] - 32, c[1] - 30])
  script(s, pen.paths, { width: 50, depth: 0.05, place: (x, y, w) => at(x, y, body + 0.06 + w), back: true })
  script(m.at(pretzelWhite), pen.paths, { width: 26, depth: 0.02, place: (x, y, w) => at(x, y, body + 0.11 + w) })
}

/** Plinth of upright stripes, side by side in one plane. */
function stripes(m: Model, f: Face, u0: number, u1: number, z0: number, z1: number) {
  const n = Math.max(1, Math.round((u1 - u0) / 0.052 / 2)) * 2 + 1, w = (u1 - u0) / n
  for (let i = 0; i < n; i++) pane(m.at(i % 2 ? white : tan), f, u0 + i * w, u0 + (i + 1) * w, z0, z1)
}

function ditschKiosk(detail: boolean): Model {
  const m = new Model(), win = m.at(PALETTE.window), top = roofZ(R + 0.1) - 0.06
  const fascia = detail ? frosted : sheet
  const plain = finish('panel-tan', 0xdcbd9d)
  roof(m, detail)
  for (let k = 0; k < 6; k++) {
    const f = face(k), posts = k === 0 ? [-HATCH - 0.03, HATCH + 0.03] : [-BAY, BAY], e = [-HALF, ...posts, HALF]
    frame(m, k, posts, detail)
    if (detail && k === 0) for (const q of [-1, 1]) around(m.at(fascia), f, Math.min(0, q * HALF), Math.max(0, q * HALF), HEAD, top, [q * 0.47 - 0.42, q * 0.47 + 0.42, HEAD + 0.07, top - 0.04], [[m.at(white), 1]])
    else pane(m.at(fascia), f, -HALF, HALF, HEAD, top)
    for (let i = 0; i < 3; i++) {
      const no = k * 3 + i, open = k === 0 && i === 1
      if (detail) stripes(m, f, e[i], e[i + 1], BASE, open ? 0.8 : SILL); else pane(m.at(plain), f, e[i], e[i + 1], BASE, open ? 0.8 : SILL)
      if (open) continue
      const low = detail && k > 0 && (k === 1 ? i < 2 : i !== 1 || k > 2) ? FROST : SILL
      if (low > SILL) pane(m.at(frosted), f, e[i], e[i + 1], SILL, low)
      // a poster behind the middle pane, its picture in the lower half
      if (detail && (k === 1 || k === 5) && i === 1) {
        around(win, f, e[i], e[i + 1], low, 1.6, [-0.27, 0.27, 1.24, 1.6], [], no)
        around(m.at(white), f, -0.27, 0.27, 1.24, 1.6, [-0.2, 0.2, 1.32, 1.58], [[m.at(food), 1]])
        around(win, f, e[i], e[i + 1], 1.6, HEAD, [-0.27, 0.27, 1.6, 1.94], [[m.at(white), 1]], no)
      } else pane(win, f, e[i], e[i + 1], low, HEAD, 0, no)
    }
  }
  // the hatch, its pastry case and the two posters over it
  const f = face(0)
  if (detail) {
    hatch(m, 0.8, 0.95)
    block(m.at(steel), f, -0.03, 0.03, BASE, 0.8, 0, 0.065)
    block(m.at(white), f, -HATCH + 0.02, HATCH - 0.02, 0.8, 0.93, -0.35, 0.3)
    block(m.at(steel), f, -HATCH + 0.12, HATCH - 0.12, 0.84, 0.89, 0.3, 0.36)
    const g = m.at(canopyGlass), a = -HATCH + 0.03, b = HATCH - 0.03
    g.quad(f(a, 0.93, 0.28), f(b, 0.93, 0.28), f(b, 1.36, 0.08), f(a, 1.36, 0.08))
    g.quad(f(a, 1.36, 0.08), f(b, 1.36, 0.08), f(b, 1.36, -0.33), f(a, 1.36, -0.33))
    for (const u of [a, b]) g.quad(f(u, 0.93, -0.33), f(u, 0.93, 0.28), f(u, 1.36, 0.08), f(u, 1.36, -0.33))
    block(m.at(food), f, a + 0.05, b - 0.05, 0.93, 0.99, -0.3, 0.2)
    block(m.at(steel), f, a, b, 1.13, 1.15, -0.33, 0.13)
    block(m.at(food), f, a + 0.05, b - 0.05, 1.15, 1.2, -0.3, 0.09)
  } else {
    pane(win, f, -HATCH - 0.03, HATCH + 0.03, 0.8, HEAD)
    bar(m.at(sheet), f, -HATCH, HATCH, [[0, 0.8], [0.3, 0.8], [0.28, 0.95], [0.08, 1.36], [0, 1.36]])
  }
  for (const k of [0, 2, 4]) sign(m, k, detail)
  // the angular cowl: narrow neck, wide waist, narrower top
  const c = m.at(steel), z = roofZ(TOP)
  const box4 = (w: number, d: number, h: number): V3[] => ([[-w, -d], [w, -d], [w, d], [-w, d]] as Pt[]).map(([x, y]) => [x, y, z + h])
  const lv = [box4(0.3, 0.25, -0.05), box4(0.3, 0.25, 0.1), box4(0.44, 0.34, 0.26), box4(0.44, 0.34, 0.4), box4(0.24, 0.2, 0.72)]
  c.loft(lv); c.cap(lv[4], true)
  return m
}

function doenerKiosk(detail: boolean): Model {
  const m = new Model(), win = m.at(PALETTE.window), top = roofZ(R + 0.1) - 0.06
  roof(m, detail)
  for (let k = 0; k < 6; k++) {
    const f = face(k), posts = k === 0 ? [-HATCH - 0.03, HATCH + 0.03] : [-BAY, BAY], e = [-HALF, ...posts, HALF]
    frame(m, k, posts, detail)
    if (detail && k === 0) around(m.at(maroon), f, -HALF, HALF, HEAD, top, [-0.9, -0.05, HEAD + 0.07, top - 0.04], [[m.at(white), 1]])
    else pane(m.at(k === 0 ? maroon : red), f, -HALF, HALF, HEAD, top)
    for (let i = 0; i < 3; i++) {
      const no = k * 3 + i, open = k === 0 && i === 1, mid = (e[i] + e[i + 1]) / 2
      // toward the north-west and the station the bays are closed, as is the last one of the north side
      const closed = k === 0 || k === 3 || k === 4 || (k === 5 && i === 2)
      const dark = m.at(maroon), foot = open ? 0.92 : SILL
      if (detail && open) for (const q of [-1, 1]) around(dark, f, Math.min(0, q * e[2]), Math.max(0, q * e[2]), BASE, foot, [q * 0.5 - 0.38, q * 0.5 + 0.38, 0.28, 0.72], q < 0 ? [[m.at(salad), 1], [m.at(food), 1]] : [[m.at(food), 1.4], [m.at(salad), 1]])
      else if (detail && k > 0 && i === 1) around(dark, f, e[i], e[i + 1], BASE, foot, [-0.42, 0.42, 0.28, 0.72], [[m.at(food), 1.3], [m.at(salad), 1]])
      else pane(dark, f, e[i], e[i + 1], BASE, foot)
      if (detail && k > 0 && i !== 1) logo(m, f, mid, 0.5, 0.2)
      if (open) continue
      if (detail && k === 0) { // the menu boards beside the hatch
        for (let q = 0; q < 3; q++) {
          const z = [SILL, 1.33, 1.65, HEAD]
          around(dark, f, e[i], e[i + 1], z[q], z[q + 1], [Math.min(mid - 0.07, mid + 0.07), mid + 0.07, z[q] + 0.09, z[q + 1] - 0.05], [[m.at(q === 1 ? salad : food), 1]])
        }
        continue
      }
      if (closed) { pane(m.at(maroon), f, e[i], e[i + 1], SILL, HEAD); if (detail && k > 2 && i === 1) logo(m, f, mid, 1.5, 0.3); continue }
      if (detail) pane(m.at(frosted), f, e[i], e[i + 1], SILL, FROST)
      pane(win, f, e[i], e[i + 1], detail ? FROST : SILL, HEAD, 0, no)
      if (detail && k === 1 && i === 1) logo(m, f, mid, 1.42, 0.17)
    }
  }
  const f = face(0), s = m.at(steel)
  // the ledge to eat at
  for (const k of [0, 1, 5]) {
    const h = HALF + 0.02 , o = h + 0.24 * Math.tan(Math.PI / 6), g = face(k)
    const lo = [g(-h, 0.9, 0.06), g(h, 0.9, 0.06), g(o, 0.9, 0.3), g(-o, 0.9, 0.3)], hi = lo.map(([x, y]) => [x, y, 0.94] as V3)
    s.cap([...hi].reverse(), true); s.cap(lo, true)
    s.quad(lo[3], lo[2], hi[2], hi[3]); s.quad(lo[2], lo[1], hi[1], hi[2]); s.quad(lo[0], lo[3], hi[3], hi[0])
  }
  if (detail) {
    hatch(m, 0.92, 0.95)
    block(s, f, -0.03, 0.03, BASE, 0.9, 0, 0.065)
    // the salad counter behind its glass
    block(s, f, -HATCH + 0.02, HATCH - 0.02, 0.92, 1.0, -0.55, -0.13)
    ;[salad, food, salad, food].forEach((q, i) => block(m.at(q), f, -0.86 + i * 0.44, -0.46 + i * 0.44, 1.0, 1.08 + (i % 2) * 0.03, -0.5, -0.17))
    const g = m.at(canopyGlass)
    g.quad(f(-HATCH, 0.97, -0.05), f(HATCH, 0.97, -0.05), f(HATCH, 1.34, -0.05), f(-HATCH, 1.34, -0.05))
    // the spit
    const o = f(-0.5, 0, -0.68), turn = (r: number, z: number) => ring(10, r, r, z).map(([x, y]) => [x + o[0], y + o[1], z] as V3)
    const lv = [turn(0.08, 1.1), turn(0.12, 1.2), turn(0.2, 1.62), turn(0.17, 1.82), turn(0.06, 1.88)]
    m.at(food).loft(lv); m.at(food).cap(lv[4], true); m.at(food).cap([...lv[0]].reverse(), true)
    // the menu: a strip along the top of the hatch
    for (let i = 0; i < 5; i++) block(m.at(i % 2 ? food : salad), f, -0.86 + i * 0.36, -0.58 + i * 0.36, HEAD - 0.17, HEAD - 0.05, -0.05, -0.02)
  } else pane(win, f, -HATCH - 0.03, HATCH + 0.03, 0.92, HEAD)
  // the round cowl: neck, a wide dish, a small dome
  const c = m.at(sheet), z = roofZ(TOP), n = detail ? 16 : 10
  const lv = ([[0.22, -0.05], [0.22, 0.05], [0.4, 0.14], [0.42, 0.24], [0.36, 0.33], [0.2, 0.35], [0.2, 0.42], [0.1, 0.51]] as Pt[]).map(([r, h]) => ring(n, r, r, z + h))
  c.loft(lv); c.cap(lv[7], true)
  return m
}

/** The döner biz logo: a gold ring round a small spit. */
function logo(m: Model, f: Face, u: number, z: number, r: number) {
  const g = m.at(gold), pen = new Pen().circle([0, 0], r * 0.9, r * 0.9, 14)
  strokes(g, pen.paths, { width: r * 0.16, depth: 0.05, place: (x, y, w) => f(u + x, z + y, w) })
  const q = ([[-0.12, -0.5], [0.12, -0.5], [0.36, 0.15], [0.22, 0.5], [-0.22, 0.5], [-0.36, 0.15]] as Pt[])
  const F = q.map(([x, y]) => f(u + x * r, z + y * r, 0.05)), B = q.map(([x, y]) => f(u + x * r, z + y * r, 0))
  g.cap(F, true)
  for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; g.quad(B[i], B[j], F[j], F[i]) }
}

for (const [id, name, make] of [
  ['rostock-kiosk-ditsch', 'Ditsch (Rostock Hauptbahnhof)', ditschKiosk],
  ['rostock-kiosk-doener-biz', 'döner biz (Rostock Hauptbahnhof)', doenerKiosk],
] as [string, string, (detail: boolean) => Model][]) {
  for (const detail of [false, true]) {
    const layers = [...make(detail).layers.values()].filter((l) => l.part.triangles)
    if (detail) for (const l of layers) if (l.material.name === 'window') l.material = { ...l.material, panes: true }
    const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor' }
    const tris = () => layers.reduce((s, l) => s + l.part.triangles, 0)
    const [maxTris, maxBytes] = detail ? [40000, 1536 * 1024] : [5000, 250 * 1024]
    // everything up to the street; what stands on it keeps its foot at 0
    for (const { part } of layers) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-6) part.pos[i] += LIFT
    const before = tris()
    closeUp(layers, roomFor(tris(), maxTris, writeGlb(name, layers, extras).length, maxBytes))
    const glb = writeGlb(name, layers, extras)
    if (tris() > maxTris || glb.length > maxBytes || layers.length > (detail ? 12 : 6)) throw new Error(`${id}: over budget: ${tris()} triangles, ${glb.length} bytes, ${layers.length} materials`)
    console.log(`${id}${detail ? '.detail' : ''}: ${tris()} triangles (${tris() - before} closing backs), ${glb.length} bytes; ${layers.map((l) => `${l.material.name} ${l.part.triangles}`).join(', ')}`)
    await Bun.write(new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  }
}
