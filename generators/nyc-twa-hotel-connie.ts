/**
 * "Connie": Lockheed L-1649A Starliner N8083H "Star of America" (1958), in TWA's colours of the
 * 1950s, on the apron behind the TWA Flight Center as the TWA Hotel's cocktail lounge since
 * 2019 — original procedural geometry, CC0-1.0.
 * bun generators/nyc-twa-hotel-connie.ts writes models/nyc-twa-hotel-connie.glb (low) and
 * .detail.glb (detail) from one builder.
 *
 * Built in the aircraft's own frame (x to starboard, y to the nose, z up, metres, y = 0 at mid
 * length) and turned by `M` into the model frame. Anchor (OSM node 6898319071, "The Connie")
 * and bearing −3.5° as before; the aircraft itself stands 12.8° further round.
 *
 * MEASURED
 * - Place and heading: NYS orthophotos of 2022 and 2024, which agree: nose 16.3° west of north,
 *   mid length 3.5 m east and 2.0 m south of the node. (The model before this one stood 13° off.)
 * - Plan, same aerials: wing root 3.5 to −1.6, its leading edge nearly straight, the trailing
 *   edge sweeping forward to 1.05 at the tip; engines 5.8 and 11.3 m out (were 6.6 and 12.8);
 *   fins 6.2 m out with the tailplane's round tips beyond them.
 * - Side view: jag through a camera fitted to the fins and wheels (4.5 px): the fuselage's top
 *   and bottom lines, the 17 cabin windows, the twin stripe, the titles, the flag and the tail
 *   "TWA", good to about 0.1 m. The fins' outline, red bands and black edges are traced from it.
 * PUBLISHED (Wikipedia, "Lockheed L-1649 Starliner"): length 35.42 m, span 45.72 m, height 7.09 m,
 * three-blade propellers 4.6 m across.
 * ESTIMATED: the nose "TWA" (con1), the wing's dihedral and thickness and the thrust lines (con2),
 * the line where the white paint gives way to the bare belly (con1, con3).
 *
 * Livery, the exception to STYLE.md's "famous signs only" that the owner asked for: "TWA" fore and
 * aft and on the port wing, traced from jag's tail; TRANS WORLD AIR LINES over the windows, the
 * twin red stripe, the flag, the fins' two red bands. The low model has the marks, stripes and
 * bands; titles and flag are in the detail model. Left out as too small or not legible in any open
 * photo: the registration on the fins and starboard wing, "Star of America", placards. The two
 * airstairs are there in both aerials and every photo, so they are drawn; carts and tugs are not.
 * Bare metal: the engine cowls, spinners and belly mirror the apron in con1, con3 and con4. The
 * wing's top is painted pale grey (aerials) and stays matte.
 * Night: night3 shows the aircraft floodlit from the apron, cabin windows lit.
 *
 * Photos (Wikimedia Commons)
 *  jag   "Constellation Starliner Airplane at TWA Hotel JFK Airport, New York City
 *        20190521-jag9889.jpg", Jag9889, CC BY-SA 4.0
 *  con1–con4 "Connie, TWA Hotel, … (48589266227 / 48589110841 / 48589142686 / 48589267657).jpg",
 *        Warren LeMay, CC0
 *  hw1   "Hughes Wing, TWA Hotel, … (48589261887).jpg", Warren LeMay, CC0 (a fin and engine close up)
 *  fc64  "TWA Flight Center Dec 2025 64.jpg", Epicgenius, CC BY-SA 4.0
 *  night3 "TWA Hotel (87640p).jpg", Rhododendrites, CC BY-SA 4.0
 */
import { Part, type V3, cross, sub } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, type Pt, strokes } from './lettering'
import { type Glyph, outlines } from './outline-letters'
import { saveTwa } from './nyc-twa-flight-center'

const D = Math.PI / 180, TURN = (16.3 - 3.5) * D
/** The apron over y = 0, which the map puts 0.3 m under the lowest ground of the footprint: the road past the starboard wing. */
const APRON = 1.0
/** Aircraft frame → model frame. */
const M = ([x, y, z]: V3): V3 => {
  const e = 3.5, n = -2.0, b = -3.5 * D // the offset is east and north
  return [e * Math.cos(b) - n * Math.sin(b) + x * Math.cos(TURN) - y * Math.sin(TURN), e * Math.sin(b) + n * Math.cos(b) + x * Math.sin(TURN) + y * Math.cos(TURN), z + APRON]
}
const turn = (v: V3): V3 => { const o = M([0, 0, 0]), q = M(v); return [q[0] - o[0], q[1] - o[1], q[2] - o[2]] }
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

// ── The TWA mark on the aircraft, wider than the building's: traced from jag's tail, cap height 1 ──
const px = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [((x - 98) / 273) * 1.2, (394 - (y + 0.024 * (x - 122))) / 273])
const MARK: Glyph[] = [
  { ring: px([[122, 122], [310, 117], [298, 203], [245, 205], [195, 390], [98, 394], [150, 208], [107, 210]]) },
  { ring: px([[337, 116], [430, 114], [420, 218], [485, 113], [610, 110], [603, 212], [665, 108], [768, 106], [600, 381], [483, 384], [510, 275], [430, 385], [305, 388]]) },
  { ring: px([[808, 105], [958, 102], [922, 372], [838, 374], [848, 338], [768, 340], [742, 376], [640, 379]]), holes: [px([[868, 185], [865, 268], [808, 270]])] },
]
const MARK_W = (860 / 273) * 1.2

/** Wide bold capitals for the titles: 1 high, 1.35 wide, strokes 0.27. */
function title(text: string) {
  const all = new Pen(), W = 1.35, a = 0.135, L = a, R = W - a, T = 1 - a, B = a, C = W / 2
  let u = 0
  for (const ch of text) {
    const p = new Pen()
    let w = W
    if (ch === ' ') { u += 0.7; continue }
    if (ch === 'T') p.moveTo([0, T]).lineTo([W, T]).moveTo([C, T]).lineTo([C, 0])
    if (ch === 'R') p.moveTo([L, 0]).lineTo([L, T]).lineTo([0.85, T]).cubicTo([1.3, T], [1.3, 0.45], [0.85, 0.45], 5).lineTo([L, 0.45]).moveTo([0.75, 0.45]).lineTo([R, 0])
    if (ch === 'A') p.moveTo([L, 0]).lineTo([C, T]).lineTo([R, 0]).moveTo([0.36, 0.32]).lineTo([W - 0.36, 0.32])
    if (ch === 'N') p.moveTo([L, 0]).lineTo([L, T]).lineTo([R, B]).lineTo([R, 1])
    if (ch === 'S') p.moveTo([R, 0.72]).cubicTo([1.1, 0.95], [0.12, 0.98], [0.15, 0.7], 5).cubicTo([0.2, 0.45], [1.2, 0.58], [R, 0.3], 5).cubicTo([1.2, 0.02], [0.2, 0.04], [0.12, 0.3], 5)
    if (ch === 'W') { w = 1.75; p.moveTo([L, 1]).lineTo([0.5, B]).lineTo([w / 2, T]).lineTo([w - 0.5, B]).lineTo([w - L, 1]) }
    if (ch === 'O') p.circle([C, 0.5], C - a, 0.5 - a, 12)
    if (ch === 'L') { w = 1.1; p.moveTo([L, 1]).lineTo([L, B]).lineTo([w, B]) }
    if (ch === 'D') p.moveTo([L, B]).lineTo([L, T]).lineTo([0.6, T]).cubicTo([1.35, T], [1.35, B], [0.6, B], 6).lineTo([L, B])
    if (ch === 'I') { w = 2 * a; p.moveTo([L, 0]).lineTo([L, 1]) }
    if (ch === 'E') { w = 1.15; p.moveTo([w, T]).lineTo([L, T]).lineTo([L, B]).lineTo([w, B]).moveTo([L, 0.5]).lineTo([w - 0.1, 0.5]) }
    all.add(p, u); u += w + 0.3
  }
  return { paths: all.paths, width: u - 0.3 }
}

// ── The fuselage: [y, radius, centre height], nose to tail ──
const ST: V3[] = [
  [17.71, 0.1, 3.22], [17.45, 0.42, 3.22], [16.8, 0.82, 3.22], [16.0, 1.08, 3.21], [15.3, 1.22, 3.2], [14.4, 1.34, 3.15], [13.4, 1.47, 3.12], [12.0, 1.62, 3.2], [10.0, 1.73, 3.31], [8.0, 1.77, 3.42], [4.0, 1.78, 3.5],
  [0, 1.75, 3.45], [-4, 1.65, 3.34], [-8, 1.44, 3.26], [-11.5, 1.1, 3.3], [-14.5, 0.68, 3.58], [-16.8, 0.27, 3.92], [-17.71, 0.05, 4.05],
]
const NOSE = 4 // the radome is ahead of this station
const spine = (y: number): [number, number] => {
  for (let k = 0; k < ST.length - 1; k++) if (y <= ST[k][0] && y >= ST[k + 1][0]) { const f = (ST[k][0] - y) / (ST[k][0] - ST[k + 1][0]); return [ST[k][1] + (ST[k + 1][1] - ST[k][1]) * f, ST[k][2] + (ST[k + 1][2] - ST[k][2]) * f] }
  return [ST[0][1], ST[0][2]]
}

function build(detail: boolean) {
  const white = new Part(), metal = new Part(), red = new Part(), dark = new Part(), win = new Part(), grey = new Part(), navy = new Part()
  const OUT = detail ? 0.025 : 0.05
  const face = (p: Part, pts: V3[], want: V3) => {
    const n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), q = n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0 ? pts : [...pts].reverse()
    for (let i = 1; i < q.length - 1; i++) p.tri(M(q[0]), M(q[i]), M(q[i + 1]))
  }
  /** A point on the skin at station y and height z; s = 1 starboard, −1 port. */
  const skin = (y: number, z: number, s: number, out = OUT): V3 => {
    const [r, zc] = spine(y), c = Math.max(-0.98, Math.min(0.98, (z - zc) / r)), a = Math.asin(c)
    return [s * (r + out) * Math.cos(a), y, zc + (r + out) * Math.sin(a)]
  }
  /** A patch of skin between two stations and two height lines. */
  const patch = (p: Part, y0: number, y1: number, z0: (y: number) => number, z1: (y: number) => number, s: number, out = OUT) => face(p, [skin(y0, z0(y0), s, out), skin(y1, z0(y1), s, out), skin(y1, z1(y1), s, out), skin(y0, z1(y0), s, out)], [s, 0, 0])

  { // the skin: white over a bare metal belly, a black radome
    const lower = -35, up = detail ? 10 : 6, lo = detail ? 5 : 3
    const A = [...Array.from({ length: up }, (_, i) => lower + ((180 - 2 * lower) * i) / up), ...Array.from({ length: lo }, (_, i) => 180 - lower + ((180 + 2 * lower) * i) / lo)]
    const rows = detail ? ST : ST.filter((_, k) => ![1, 3, 6, 9].includes(k)), nose = rows.indexOf(ST[NOSE])
    const P = (k: number, a: number): V3 => [rows[k][1] * Math.cos(a * D), rows[k][0], rows[k][2] + rows[k][1] * Math.sin(a * D)]
    const N = (k: number, a: number): V3 => {
      const i = Math.max(0, k - 1), j = Math.min(rows.length - 1, k + 1), dy = rows[i][0] - rows[j][0]
      const slope = -(rows[i][1] - rows[j][1]) / dy - ((rows[i][2] - rows[j][2]) / dy) * Math.sin(a * D)
      return turn(unit([Math.cos(a * D), slope, Math.sin(a * D)]))
    }
    for (let k = 0; k < rows.length - 1; k++) for (let i = 0; i < A.length; i++) {
      const a = A[i], b = i + 1 < A.length ? A[i + 1] : A[0] + 360, m = Math.sin(((a + b) / 2) * D)
      const p = k < nose ? dark : m < Math.sin(lower * D) && rows[k][0] < 14.5 && rows[k][0] > -14 ? metal : white
      const q: [number, number][] = [[k, a], [k, b], [k + 1, b], [k + 1, a]]
      for (const t of [[0, 1, 2], [0, 2, 3]]) p.tri(M(P(...q[t[0]])), M(P(...q[t[1]])), M(P(...q[t[2]])), undefined, undefined, undefined, t.map((c) => N(...q[c])))
    }
  }

  // ── Livery ──
  const line = (y: number) => 3.39 + 0.0252 * y - 0.0006 * (y - 0.5) ** 2 + 0.03 // midway between the two stripes
  const curve = (y: number) => y > 0 ? line(y) : 3.42 + 0.0397 * y - 0.0002 * y * y
  for (const s of [1, -1]) {
    const y0 = -9.75, y1 = 11.3, n = detail ? 14 : 6, w = detail ? 0.06 : 0.075, g = detail ? 0.095 : 0.115
    for (let i = 0; i < n; i++) {
      const a = y0 + ((y1 - y0) * i) / n, b = y0 + ((y1 - y0) * (i + 1)) / n
      for (const k of [g, -g]) patch(red, a, b, (y) => curve(y) + k - w, (y) => curve(y) + k + w, s)
    }
    /** Letters on the skin, reading from the viewer's left: aft to fore to starboard, fore to aft to port. */
    const at = (yc: number, zc: number, h: number, width: number) => (u: number, v: number, d: number): V3 => { const y = yc + s * (u * h - width / 2); return M(skin(y, zc - h / 2 + v * h, s, 0.055 + d)) }
    for (const [yc, zc, h] of [[-10.78, 3.25, 0.58], [12.75, 3.52, 0.44]]) outlines(red, MARK, { depth: 0, flat: true, place: at(yc, zc, detail ? h : h * 1.15, MARK_W * (detail ? h : h * 1.15)) })
    if (detail) {
      // titles, spaced as on the starboard side; to port they read from the nose
      for (const [word, a, b, z] of [['TRANS', -4.71, -2.26, 4.09], ['WORLD', -0.66, 1.7, 4.25], ['AIR LINES', 2.76, 5.77, 4.36]] as [string, number, number, number][]) {
        const t = title(word), h = 0.27, yc = s > 0 ? (a + b) / 2 : 1.06 - (a + b) / 2, zc = s > 0 ? z : 4.62 - (z - 3.98), k = (b - a) / t.width
        strokes(red, t.paths, { width: 0.27, depth: 0, flat: true, place: (u, v, d) => M(skin(yc + s * (u * k - (b - a) / 2), Math.min(zc, 4.4) - h / 2 + v * h + (s * (u * k - (b - a) / 2)) * 0.035, s, OUT + d)) })
      }
      // the flag, its union toward the nose
      const f0 = 6.94, f1 = 7.95, z0 = 4.2, H = 0.48
      for (let i = 0; i < 7; i++) patch(red, f0, f1, () => z0 + (H * 2 * i) / 13, () => z0 + (H * (2 * i + 1)) / 13, s, OUT)
      patch(navy, f1 - 0.42, f1, () => z0 + (H * 6) / 13, () => z0 + H, s, OUT + 0.01)
    }
    // the cabin windows
    const ys = [-8.41, -7.34, -3.93, -2.72, -1.65, -0.32, 0.41, 1.36, 2.46, 3.47, 4.16, 5.03, 7.25, 8.19, 8.97, 9.7, 10.47]
    for (const y of ys) { const z = (q: number) => curve(q) + 0.41, w2 = detail ? 0.18 : 0.2, h2 = 0.21; patch(win, y - w2, y + w2, (q) => z(q) - h2, (q) => z(q) + h2, s) }
    // the cockpit: three panes a side round the front, two along the side
    const pane = (y0: number, y1: number, a0: number, a1: number) => {
      const P = (y: number, a: number): V3 => { const [r, zc] = spine(y); return [s * (r + OUT) * Math.cos(a * D), y, zc + (r + OUT) * Math.sin(a * D)] }
      face(win, [P(y0, a0), P(y1, a0), P(y1, a1), P(y0, a1)], [s * 0.5, 0.3, 1])
    }
    const g2 = detail ? 1.5 : 0
    pane(14.55, 13.75, 70 + g2, 90 - g2 / 3); pane(14.5, 13.7, 52 + g2, 70 - g2)
    pane(14.2, 13.55, 33, 50); pane(13.45, 12.8, 34, 50)
  }

  // ── Wing: flat-topped slab sections, thick at the root, black de-icing boots ──
  const LE = (x: number) => 3.5 - 0.0246 * x, TE = (x: number) => x < 21.5 ? -1.95 + 0.134 * x : 0.93 + (x - 21.5) * 0.9, WZ = (x: number) => 2.12 + 0.077 * x, TH = (x: number) => 0.62 - 0.021 * x
  const xs = detail ? [0.5, 6, 11.5, 17, 21.5, 22.86] : [0.5, 11.5, 21.5, 22.86]
  for (const s of [1, -1]) {
    const sec = xs.map((x) => { // leading edge, crest, trailing edge, belly
      const l = x > 22 ? LE(x) - 0.5 : LE(x), t = TE(x), z = WZ(x), h = TH(x) / 2, X = s * x
      return [[X, l, z], [X, l - (l - t) * 0.09, z + h * 0.75], [X, l - (l - t) * 0.35, z + h], [X, t, z], [X, l - (l - t) * 0.35, z - h], [X, l - (l - t) * 0.09, z - h * 0.75]] as V3[]
    })
    const mats = [dark, grey, grey, metal, metal, dark], dirs: V3[] = [[0, 1, 1], [0, 0, 1], [0, 0, 1], [0, 0, -1], [0, 0, -1], [0, 1, -1]]
    for (let i = 0; i < sec.length - 1; i++) for (let k = 0; k < 6; k++) {
      const l = (k + 1) % 6, b = sec[i + 1]
      if (i === sec.length - 2 && mats[k] === dark) { face(grey, [sec[i][k], sec[i][l], b[l], b[k]], dirs[k]); continue }
      face(mats[k], [sec[i][k], sec[i][l], b[l], b[k]], dirs[k])
    }
    face(grey, sec[sec.length - 1], [s, 0, 0])
  }
  { // TWA across the top of the port wing, its head to the leading edge
    const h = 0.85, x0 = -16.4 - (MARK_W * h) / 2
    outlines(red, MARK, { depth: 0, flat: true, place: (u, v, d) => { const x = Math.abs(x0 + u * h), y = 1.55 + v * h, f = (LE(x) - y) / (LE(x) - TE(x)); return M([-x, y, WZ(x) + (TH(x) / 2) * (f < 0.35 ? 0.75 + 0.25 * ((f - 0.09) / 0.26) : 1 - (f - 0.35) / 0.65) + 0.03 + d]) } })
  }

  // ── Tailplane and the three fins ──
  const TZ = 4.1
  for (const s of [1, -1]) {
    const o: [number, number][] = [[0.2, -13.7], [6.2, -14.55], [7.05, -14.85], [7.4, -15.6], [7.3, -16.5], [6.2, -17.15], [0.2, -17.3]], t = 0.11
    const T = o.map(([x, y]): V3 => [s * x, y, TZ + t]), U = o.map(([x, y]): V3 => [s * x, y, TZ - t])
    face(grey, T, [0, 0, 1]); face(metal, U, [0, 0, -1])
    for (let i = 0; i < o.length - 1; i++) face(i < 2 ? dark : grey, [T[i], T[i + 1], U[i + 1], U[i]], [s * (o[i + 1][1] < o[i][1] ? 1 : 0), i < 2 ? 1 : i > 3 ? -1 : 0, 0])
    if (detail) face(dark, [[s * 1, -13.81, TZ + t + 0.015], [s * 6.2, -14.55, TZ + t + 0.015], [s * 6.2, -14.75, TZ + t + 0.015], [s * 1, -14.01, TZ + t + 0.015]], [0, 0, 1])
  }
  // outline from jag: height above the ground, trailing and leading edge
  const FIN: V3[] = [[2.75, -16.45, -15.6], [2.87, -16.95, -15.3], [3.17, -17.25, -14.85], [3.62, -17.42, -14.55], [4.2, -17.52, -14.5], [4.85, -17.5, -14.6], [5.47, -17.42, -14.86], [5.83, -17.33, -15.03], [6.06, -17.25, -15.15], [6.45, -17.08, -15.37], [6.8, -16.78, -15.62], [7.0, -16.45, -15.88], [7.09, -16.2, -16.05]]
  const levels = detail ? FIN : FIN.filter((_, i) => ![1, 3, 11].includes(i))
  for (const x of [-6.2, 0, 6.2]) {
    const L = x === 0 ? levels.filter((l) => l[0] >= 3.6) : levels, t = 0.09
    for (let k = 0; k < L.length - 1; k++) {
      const [z0, a0, b0] = L[k], [z1, a1, b1] = L[k + 1], m = (z0 + z1) / 2, band = (m > 5.47 && m < 5.83) || (m > 6.06 && m < 6.45), e = m > 7 ? 0 : 0.2
      for (const s of [1, -1]) {
        face(band ? red : white, [[x + s * t, a0, z0], [x + s * t, b0 - e, z0], [x + s * t, b1 - e, z1], [x + s * t, a1, z1]], [s, 0, 0])
        if (e) face(dark, [[x + s * t, b0 - e, z0], [x + s * 0.02, b0, z0], [x + s * 0.02, b1, z1], [x + s * t, b1 - e, z1]], [s, 0.3, 0])
      }
      face(dark, [[x - 0.02, b0, z0], [x + 0.02, b0, z0], [x + 0.02, b1, z1], [x - 0.02, b1, z1]], [0, 1, 0])
      face(band ? red : white, [[x - t, a0, z0], [x + t, a0, z0], [x + t, a1, z1], [x - t, a1, z1]], [0, -1, 0])
    }
    const top = L[L.length - 1], bot = L[0]
    face(white, [[x - t, top[1], top[0]], [x + t, top[1], top[0]], [x + t, top[2], top[0]], [x - t, top[2], top[0]]], [0, 0, 1])
    if (x) face(white, [[x - t, bot[1], bot[0]], [x + t, bot[1], bot[0]], [x + t, bot[2], bot[0]], [x - t, bot[2], bot[0]]], [0, 0, -1])
  }

  // ── Engines: polished cowls, spinners, three broad pale blades ──
  const lathe = (p: (k: number) => Part, x: number, zc: number, R: [number, number, number?][], N: number) => {
    const P = (k: number, i: number): V3 => { const a = (i / N) * 2 * Math.PI; return [x + R[k][1] * Math.cos(a), R[k][0], zc + (R[k][2] ?? 0) + R[k][1] * Math.sin(a)] }
    for (let k = 0; k < R.length - 1; k++) for (let i = 0; i < N; i++) {
      const dy = R[k][0] - R[k + 1][0], dr = R[k + 1][1] - R[k][1], n = (j: number): V3 => { const a = (j / N) * 2 * Math.PI; return turn(unit([dy * Math.cos(a), dr, dy * Math.sin(a)])) }
      for (const t of [[[k, i], [k, i + 1], [k + 1, i + 1]], [[k, i], [k + 1, i + 1], [k + 1, i]]]) {
        const v = t.map(([a, b]) => P(a, b))
        if (Math.hypot(...cross(sub(v[1], v[0]), sub(v[2], v[0]))) > 1e-5) p(k).tri(M(v[0]), M(v[1]), M(v[2]), undefined, undefined, undefined, t.map(([, b]) => n(b)))
      }
    }
  }
  for (const x of [-11.3, -5.8, 5.8, 11.3]) {
    const inner = Math.abs(x) < 8, f = inner ? 7.5 : 6.5, zc = WZ(Math.abs(x)) + 0.14, N = detail ? 14 : 8
    lathe(() => metal, x, zc, [[f, 0.02], [f - 0.35, 0.24], [f - 0.85, 0.32]], detail ? 10 : 6)
    lathe((k) => k === 0 ? dark : metal, x, zc, inner
      ? [[f - 0.85, 0.32], [f - 0.8, 0.68], [f - 1.0, 0.8], [f - 2.6, 0.84], [2, 0.72, -0.12], [-0.6, 0.55, -0.35], [-2.6, 0.05, -0.2]]
      : [[f - 0.85, 0.32], [f - 0.8, 0.68], [f - 1.0, 0.8], [f - 2.6, 0.82], [1.6, 0.6, -0.1], [-0.6, 0.05, 0]], N)
    for (let b = 0; b < 3; b++) {
      const a = (75 + b * 120) * D, c = Math.cos(a), q = Math.sin(a), y = f - 0.6
      const P = (r: number, w: number, d: number): V3 => [x + c * r - q * w, y + d + w * 0.35, zc + q * r + c * w]
      const o: [number, number][] = detail ? [[0.25, 0.12], [0.8, 0.2], [1.8, 0.23], [2.15, 0.19], [2.3, 0.08]] : [[0.25, 0.14], [1.0, 0.22], [2.15, 0.22], [2.3, 0.1]]
      for (const d of [1, -1]) face(grey, [...o.map(([r, w]) => P(r, w, d * 0.03)), ...[...o].reverse().map(([r, w]) => P(r, -w, d * 0.03))], [0, d, 0])
    }
  }

  // ── Landing gear ──
  const wheel = (x: number, y: number, r: number, w: number) => {
    const N = detail ? 14 : 8, C = (k: number, q: number, sx: number): V3 => { const a = (k / N) * 2 * Math.PI; return [sx, y + q * Math.cos(a), r + q * Math.sin(a)] }
    for (let k = 0; k < N; k++) face(dark, [C(k, r, x - w), C(k + 1, r, x - w), C(k + 1, r, x + w), C(k, r, x + w)], [0, Math.cos(((k + 0.5) / N) * 2 * Math.PI), Math.sin(((k + 0.5) / N) * 2 * Math.PI)])
    for (const s of [1, -1]) {
      face(dark, Array.from({ length: N }, (_, k) => C(k, r, x + s * w)), [s, 0, 0])
      if (detail) face(white, Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * 2 * Math.PI; return [x + s * (w + 0.01), y + r * 0.5 * Math.cos(a), r + r * 0.5 * Math.sin(a)] as V3 }), [s, 0, 0])
    }
  }
  const strut = (x: number, y: number, h: number, z0: number, z1: number) => { for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) face(white, [[x + h * (ox - oy), y + h * (oy + ox), z0], [x + h * (ox + oy), y + h * (oy - ox), z0], [x + h * (ox + oy), y + h * (oy - ox), z1], [x + h * (ox - oy), y + h * (oy + ox), z1]], [ox, oy, 0]) }
  for (const x of [-5.8, 5.8]) { strut(x, 0.6, 0.13, 0.5, 2.3); for (const d of [-0.42, 0.42]) wheel(x + d, 0.6, 0.6, 0.19) }
  strut(0, 13.2, 0.13, 0.4, 2.1); for (const d of [-0.26, 0.26]) wheel(d, 13.2, 0.44, 0.13)

  // ── The two airstairs on the port side, white with the twin red stripe ──
  for (const [y, z] of [[11.0, 2.75], [-6.8, 2.5]]) {
    const x0 = -spine(y)[0] - 0.02, x1 = x0 - 1.2, x2 = x1 - 3.9, w = 0.75
    const side: [number, number][] = [[x0, z + 0.95], [x1, z + 0.95], [x2, 1.05], [x2, 0.25], [x1 - 0.2, z - 0.55], [x0, z - 0.3]]
    for (const s of [1, -1]) {
      for (const q of [[0, 1, 4, 5], [1, 2, 3, 4]]) for (const [d, f] of [[w, s], [w - 0.1, -s]]) face(white, q.map((i): V3 => [side[i][0], y + s * d, side[i][1]]), [0, f, 0])
      face(white, [[x0, y + s * w, z + 0.95], [x1, y + s * w, z + 0.95], [x1, y + s * (w - 0.1), z + 0.95], [x0, y + s * (w - 0.1), z + 0.95]], [0, 0, 1])
      face(white, [[x1, y + s * w, z + 0.95], [x2, y + s * w, 1.05], [x2, y + s * (w - 0.1), 1.05], [x1, y + s * (w - 0.1), z + 0.95]], [0, 0, 1])
      for (const k of detail ? [0.1, 0.36] : [0.18]) { const h = detail ? 0.13 : 0.26; const Y = y + s * (w + 0.02); face(red, [[x0, Y, z + 0.7 - k], [x1, Y, z + 0.7 - k], [x1, Y, z + 0.7 - k - h], [x0, Y, z + 0.7 - k - h]], [0, s, 0]); face(red, [[x1, Y, z + 0.7 - k], [x2, Y, 0.85 - k], [x2, Y, 0.85 - k - h], [x1, Y, z + 0.7 - k - h]], [0, s, 0]) }
      // the chassis
      face(white, [[x1 + 0.6, y + s * 0.9, 0.15], [x2 - 0.5, y + s * 0.9, 0.15], [x2 - 0.5, y + s * 0.9, 0.55], [x1 + 0.6, y + s * 0.9, 0.55]], [0, s, 0])
      strut(x1 + 0.3, y + s * 0.6, 0.06, -APRON, z - 0.4) // the posts run down to y = 0
    }
    face(white, [[x1 + 0.6, y - 0.9, 0.55], [x2 - 0.5, y - 0.9, 0.55], [x2 - 0.5, y + 0.9, 0.55], [x1 + 0.6, y + 0.9, 0.55]], [0, 0, 1])
    for (const [x, s] of [[x1 + 0.6, 1], [x2 - 0.5, -1]]) face(white, [[x, y - 0.9, 0], [x, y + 0.9, 0], [x, y + 0.9, 0.55], [x, y - 0.9, 0.55]], [s, 0, 0])
    const n = detail ? 9 : 1 // treads
    face(grey, [[x0, y - 0.65, z], [x1, y - 0.65, z], [x1, y + 0.65, z], [x0, y + 0.65, z]], [0, 0, 1])
    for (let i = 0; i < n; i++) {
      const xa = x1 + ((x2 - x1) * i) / n, xb = x1 + ((x2 - x1) * (i + 1)) / n, za = z - ((z - 0.3) * (i + 1)) / n
      if (n === 1) face(grey, [[x1, y - 0.65, z], [x2, y - 0.65, 0.3], [x2, y + 0.65, 0.3], [x1, y + 0.65, z]], [0, 0, 1])
      else { face(grey, [[xa, y - 0.65, za], [xb, y - 0.65, za], [xb, y + 0.65, za], [xa, y + 0.65, za]], [0, 0, 1]); face(grey, [[xa, y - 0.65, za], [xa, y + 0.65, za], [xa, y + 0.65, za + (z - 0.3) / n], [xa, y - 0.65, za + (z - 0.3) / n]], [-1, 0, 0]) }
    }
  }
  return { white, metal, red, dark, win, grey, navy }
}

if (import.meta.main) for (const detail of [false, true]) {
  const k = build(detail)
  const flood = (p: V3, n: V3) => 0.5 * Math.max(0.25, 1 - Math.abs(n[2] + 0.2)) // from the apron, on the sides
  await saveTwa('nyc-twa-hotel-connie', 'Connie (TWA Hotel)', [40.6456295, -73.7771134], [
    { part: k.white, material: { ...finish('connie-white', 0xf1f0ec), floodlight: flood } },
    { part: k.metal, material: { ...finish('connie-aluminium', 0xd3d7da, 0.3, 1), floodlight: flood } },
    { part: k.red, material: { ...finish('connie-red', 0xc02a35), floodlight: flood } },
    { part: k.dark, material: finish('connie-black', 0x4a4f57) },
    { part: k.win, material: PALETTE.window },
    { part: k.grey, material: { ...finish('connie-grey', 0xd5d9db), floodlight: flood } },
    { part: k.navy, material: { ...finish('connie-navy', 0x3f4f7d), floodlight: flood } },
  ], detail)
}
