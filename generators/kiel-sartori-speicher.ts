/**
 * Sartori & Berger-Speicher, Kiel, Germany: the brick warehouse of the shipping agents Sartori & Berger on the harbour
 * front (Wall 47-51), today offices of the state government. Built as in the photos of 2017 to 2023.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-sartori-speicher.glb and models/kiel-sartori-speicher.detail.glb.
 * The wall and window helpers come from kiel-rathaus.ts, the extruded strokes of the letters from lettering.ts.
 *
 * Sources (all looked at for this model; nothing copied from any map or 3D imagery):
 *  - LoD2 building model (outline, mean height), DGM1 (ground) and DOP20 (roof plan: tower, penthouse, heads of the
 *    hatch bays), GeoBasis-DE/LVermGeo SH, CC BY 4.0, https://www.schleswig-holstein.de/LVERMGEOSH/
 *  - OpenStreetMap way/25903918, OpenStreetMap contributors, ODbL 1.0
 *  - Wikidata Q54887857, CC0 1.0 (name)
 *  - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Sartori & Berger-Speicher-Kiel-msu-2023-0I9A-9293-.jpg" (quay front), "Sartori-Berger-Kontorhaus-msu-2021-2.jpg"
 *    (south-west end), "Kontorhaus von Sartori & Berger in Kiel msu2017-8882.jpg" (street), Matthias Suessen, CC BY-SA 4.0
 *    "Sartori & Berger-Speicher (01) (30640467361).jpg", "(02) (30428297330)", "(05) (37387063746)" and
 *    "(07) (38175260865)" (street front), Ruediger Stehn, CC BY-SA 2.0
 *    "Sartori- & Berger-Speicher Kiel - 5. Mai 2013.jpg", V-Toll, CC BY-SA 3.0 (brickwork close up)
 *    "Center panorama IMG 4282 kiel.jpg", Bjoertvedt, CC BY-SA 4.0 (roofs from above)
 *
 * Measured: plan (LoD2); heights of roofs, tower, windows, strings, canopies and letters (quay photo of 2023 against
 * LoD2's 63.8 m length, checked with its height of 15.9 m). Estimated: depths, ramps, the tower's depth.
 * Doubts: no licensed photo shows the north-north-east end; it is a plain brick wall with the strings carried round.
 * The street windows of the south-west house are placed from one oblique photo.
 * Left out: flags and the poles on the hatch bays, the ladder and aerials on the tower, exhibition banners, railings along
 * the pavement, bins and parked cars, the small roof garden in the well beside the tower.
 *
 * Local frame: +x along the quay to the north-north-east (bearing 29.5), +y to the street (bearing 299.5), -y to the
 * harbour; heights in metres above 1.49 m above sea level.
 */
import { Pen, strokes } from './lettering'
import { finish, PALETTE } from './palette'
import type { MaterialSpec, V3 } from './mesh'
import { Face, Kit, write, type Hole, type P2 } from './kiel-rathaus'

const B = 'brick', D = 'dark', C = 'concrete', T = 'white', Y = 'gold', G = 'window'
const MATS: Record<string, MaterialSpec> = {
  brick: finish('kiel-sartori-speicher-brick', 0x9a5a48),
  dark: finish('kiel-sartori-speicher-dark-brick-and-doors', 0x4f3833),
  concrete: finish('kiel-sartori-speicher-concrete', 0xa5a39c),
  white: finish('kiel-sartori-speicher-white-frames', 0xe6e6e2),
  gold: finish('kiel-sartori-speicher-gilt-letters', 0xd3a94a, 0.5),
  window: PALETTE.window,
}
/** The houses from the south-west to the north-north-east: x from, quay line, street line at both ends, hatch bay or not. */
const H = 16.05, HEAD = 17.3
type House = { x0: number; x1: number; q: number; s0: number; s1: number; bay: boolean; top: number }
const HOUSES: House[] = [
  { x0: -36, x1: -26.9, q: -1, s0: 8.6, s1: 9.35, bay: false, top: 14.05 },
  { x0: -26.9, x1: -16.2, q: -4.6, s0: 9.72, s1: 10.65, bay: false, top: H },
  { x0: -16.2, x1: -12.4, q: -7.65, s0: 10.15, s1: 10.48, bay: true, top: H },
  { x0: -12.4, x1: -1.65, q: -8.1, s0: 10.98, s1: 11.98, bay: false, top: H },
  { x0: -1.65, x1: 2.1, q: -10.25, s0: 11.28, s1: 11.6, bay: true, top: H },
  { x0: 2.1, x1: 12.85, q: -10.75, s0: 12.25, s1: 13.2, bay: false, top: H },
  { x0: 12.85, x1: 16.5, q: -11.82, s0: 12.6, s1: 12.92, bay: true, top: H },
  { x0: 16.5, x1: 27.75, q: -12.3, s0: 13.48, s1: 14.4, bay: false, top: H },
]

/** Upright roman capitals as centre lines, cap height 1; returns each letter's width. */
function glyph(p: Pen, ch: string, x: number, n: number): number {
  const at = (u: number, v: number): P2 => [x + u, v]
  switch (ch) {
    case 'S': if (n < 2) { p.moveTo(at(0.47, 0.76)).lineTo(at(0.27, 0.93)).lineTo(at(0.07, 0.75)).lineTo(at(0.47, 0.27)).lineTo(at(0.27, 0.07)).lineTo(at(0.05, 0.24)); return 0.54 } p.moveTo(at(0.46, 0.78)).quadTo(at(0.44, 0.93), at(0.26, 0.93), n).quadTo(at(0.07, 0.93), at(0.07, 0.74), n).quadTo(at(0.07, 0.58), at(0.26, 0.51), n).quadTo(at(0.47, 0.43), at(0.47, 0.26), n).quadTo(at(0.47, 0.07), at(0.26, 0.07), n).quadTo(at(0.07, 0.07), at(0.05, 0.24), n); return 0.54
    case 'A': p.moveTo(at(0.04, 0)).lineTo(at(0.31, 0.97)).lineTo(at(0.58, 0)); p.moveTo(at(0.14, 0.31)).lineTo(at(0.48, 0.31)); return 0.62
    case 'R': p.moveTo(at(0.08, 0)).lineTo(at(0.08, 0.93)).lineTo(at(0.3, 0.93)).quadTo(at(0.49, 0.93), at(0.49, 0.71), n).quadTo(at(0.49, 0.49), at(0.3, 0.49), n).lineTo(at(0.1, 0.49)); p.moveTo(at(0.3, 0.45)).lineTo(at(0.52, 0)); return 0.6
    case 'T': p.moveTo(at(0, 0.93)).lineTo(at(0.56, 0.93)); p.moveTo(at(0.28, 0.86)).lineTo(at(0.28, 0)); return 0.56
    case 'O': if (n < 2) { p.moveTo(at(0.08, 0.3)).lineTo(at(0.08, 0.7)).lineTo(at(0.33, 0.93)).lineTo(at(0.58, 0.7)).lineTo(at(0.58, 0.3)).lineTo(at(0.33, 0.07)).lineTo(at(0.08, 0.3)); return 0.66 } p.moveTo(at(0.08, 0.5)).quadTo(at(0.08, 0.93), at(0.33, 0.93), n + 1).quadTo(at(0.58, 0.93), at(0.58, 0.5), n + 1).quadTo(at(0.58, 0.07), at(0.33, 0.07), n + 1).quadTo(at(0.08, 0.07), at(0.08, 0.5), n + 1); return 0.66
    case 'I': p.moveTo(at(0.08, 0)).lineTo(at(0.08, 1)); return 0.16
    case 'B': p.moveTo(at(0.08, 0.07)).lineTo(at(0.08, 0.93)).lineTo(at(0.28, 0.93)).quadTo(at(0.44, 0.93), at(0.44, 0.73), n).quadTo(at(0.44, 0.53), at(0.28, 0.53), n).lineTo(at(0.16, 0.53)); p.moveTo(at(0.28, 0.5)).quadTo(at(0.5, 0.5), at(0.5, 0.29), n).quadTo(at(0.5, 0.07), at(0.28, 0.07), n).lineTo(at(0.16, 0.07)); return 0.57
    case 'E': p.moveTo(at(0.5, 0.93)).lineTo(at(0.08, 0.93)).lineTo(at(0.08, 0.07)).lineTo(at(0.5, 0.07)); p.moveTo(at(0.16, 0.51)).lineTo(at(0.42, 0.51)); return 0.5
    case 'G': p.moveTo(at(0.55, 0.76)).quadTo(at(0.5, 0.93), at(0.32, 0.93), n).quadTo(at(0.08, 0.93), at(0.08, 0.5), n + 1).quadTo(at(0.08, 0.07), at(0.32, 0.07), n + 1).quadTo(at(0.54, 0.07), at(0.54, 0.24), n).lineTo(at(0.54, 0.42)).lineTo(at(0.34, 0.42)); return 0.62
    case '&': p.moveTo(at(0.62, 0)).lineTo(at(0.18, 0.66)).quadTo(at(0.12, 0.93), at(0.3, 0.93), n).quadTo(at(0.48, 0.93), at(0.42, 0.7), n).lineTo(at(0.12, 0.38)).quadTo(at(0, 0.07), at(0.28, 0.07), n).quadTo(at(0.5, 0.07), at(0.58, 0.42), n); return 0.62
  }
  throw new Error(`no letter ${ch}`)
}

function build(detail: boolean) {
  const k = new Kit(0, 0, detail)
  /** A gilt sign, letters spread evenly from u0 to u1. */
  const sign = (f: Face, text: string, u0: number, u1: number, z: number, cap: number, small = 0.55) => { const n = detail ? 3 : 1, w = (c: string) => { const p = new Pen(); return glyph(p, c, 0, 1) * cap * (c === '&' ? small : 1) }, ws = [...text].map((c) => (c === ' ' ? 0 : w(c))), gap = text.length > 1 ? (u1 - u0 - ws.reduce((a, b) => a + b, 0)) / (text.length - 1) : 0; let u = u0
    ;[...text].forEach((c, i) => { if (c !== ' ') { const s = cap * (c === '&' ? small : 1), p = new Pen(); glyph(p, c, 0, n); const a = u, dz = c === '&' ? (cap - s) * 0.4 : 0; if (!detail) { flat(f, p.paths, a, z + dz, s); u += ws[i] + gap; return } strokes(k.part(Y), p.paths, { width: 0.155, depth: 0.1 / s, place: (x, v, d) => f.at(a + x * s, z + dz + v * s, d * s) as V3 }) } u += ws[i] + gap }) }
  /** The far model's letters: the front faces only, 7 cm before the wall; their edges are under a pixel where it is used. */
  const flat = (f: Face, paths: P2[][], u: number, z: number, s: number) => { const h = 0.0775; for (const q of paths) { const n = q.length, closed = Math.hypot(q[0][0] - q[n - 1][0], q[0][1] - q[n - 1][1]) < 1e-6, dir = (i: number): P2 => { const a = q[i], b = q[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
    const off = q.map((_, i): P2 => { const a = i ? dir(i - 1) : closed ? dir(n - 2) : dir(0), b = i < n - 1 ? dir(i) : closed ? dir(0) : dir(n - 2), m: P2 = [-(a[1] + b[1]), a[0] + b[0]], l = Math.hypot(m[0], m[1]) || 1, c = Math.max(0.55, (-a[1] * m[0] + a[0] * m[1]) / l); return [(m[0] / l / c) * h, (m[1] / l / c) * h] })
    for (let i = 0; i + 1 < n; i++) { const P = (j: number, e: number) => f.at(u + (q[j][0] + off[j][0] * e) * s, z + (q[j][1] + off[j][1] * e) * s, 0.07); k.quad(Y, P(i, -1), P(i + 1, -1), P(i + 1, 1), P(i, 1)) } } }
  const win = (u: number, w: number, z0: number, z1: number, cross: number[], n = 1): Hole => ({ u0: u - w / 2, u1: u + w / 2, z0, z1, depth: 0.2, bars: [n, cross], bar: T, frame: true })
  /** In the far model each window keeps its white middle bar and sill. */
  const lowBars = (f: Face, hs: Hole[]) => { if (!detail) for (const h of hs) { if (h.back) continue; const c = (h.u0 + h.u1) / 2; f.block(T, c - 0.07, c + 0.07, h.z0, h.z1, 0.07, 0, 'btu') } }
  /** A dark brick string course. */
  const string = (f: Face, z: number, u0 = 0, u1 = f.L, skip = 'b', h = 0.14) => f.block(D, u0, u1, z, z + h, 0.1, 0, skip)
  /** Small brick teeth under a string or down an edge. */
  const teeth = (f: Face, z: number, u0: number, u1: number) => { if (!detail) return; const n = Math.round((u1 - u0) / 0.42); for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / n; f.block(D, u - 0.08, u + 0.08, z - 0.2, z, 0.1, 0, 'bt') } }
  /** The brick cornice: a rim standing over the roof's edge. */
  const cornice = (f: Face, top: number, u0 = 0, u1 = f.L, e = 0.16) => { if (!detail) return f.block(B, u0, u1, top - 0.42, top + 0.17, e, -0.3, '')
    f.block(B, u0, u1, top - 0.42, top + 0.1, e, -0.3, ''); f.block(D, u0 - 0.03, u1 + 0.03, top + 0.1, top + 0.17, e + 0.05, -0.35, '') }

  const quayRows: [number, number, number[]][] = [[12.98, 14.35, [0.33, 0.66]], [11, 11.72, [0.5]], [8.28, 9.05, [0.5]], [5.5, 6.4, [0.5]]]
  const northRows: [number, number, number[]][] = [[12.98, 14.35, [0.33, 0.66]], [10.85, 11.7, [0.5]], [8.2, 9.05, [0.5]], [5.05, 6.5, [0.33, 0.66]]]
  const southRows: [number, number, number[]][] = [[12.75, 14.1, [0.33, 0.66]], [10.3, 11.5, [0.33, 0.66]], [7.7, 8.95, [0.33, 0.66]], [5.05, 6.25, [0.33, 0.66]]]
  const streetRows: [number, number, number[]][] = [[13.6, 14.42, [0.5]], [10.95, 11.77, [0.5]], [8.25, 9.07, [0.5]], [5.55, 6.4, [0.5]]]
  const COLS = [2.2, 4.42, 6.62, 8.84]

  HOUSES.forEach((h, i) => {
    const quay = k.face([h.x0, h.q], [h.x1, h.q]), street = k.face([h.x1, h.s1], [h.x0, h.s0]), L = quay.L
    if (i === 0) return southHouse(h, quay, street)
    for (const f of [quay, street]) { const q = f === quay
      if (h.bay) { // hatch bay: a column of loading doors under a crane beam, its head standing over the roof
        const c = f.L / 2 + (q ? 0.15 : 0), doors: Hole[] = [[12.35, 14.4], [9.6, 11.7], [6.85, 8.95], [4.15, 6.2]].map(([z0, z1], j) => ({ u0: c - 0.6, u1: c + 0.6, z0, z1, depth: detail ? 0.32 : 0, back: j < 2 ? undefined : D, bars: j < 2 ? [0, [0.35, 0.68]] : undefined, bar: D, cut: detail }))
        const main = i === 4 && !q, low: Hole = main ? { u0: c - 1.15, u1: c + 1.15, z0: 0.75, z1: 3.3, depth: 0.45, back: G, bars: [3, [0.72]], bar: D, cut: true } : { u0: c - 0.6, u1: c + 0.6, z0: 1.05, z1: 3.15, depth: detail ? 0.32 : 0, back: D, cut: true }
        f.wall(B, 0, f.L, 0, HEAD, [...doors, low, ...(main || !detail ? [] : [{ ...win(c, 1.2, 3.5, 3.85, [], 3) }])])
        if (detail) for (const d of doors) { f.block(D, d.u0 - 0.08, d.u1 + 0.08, d.z0 - 0.1, d.z0, 0.1, 0, 'b'); if (d.back) for (const s of [0.3, 0.6]) f.block(C, d.u0, d.u1, d.z0 + 2.05 * s, d.z0 + 2.05 * s + 0.05, -0.22, -0.32, 'blr') }
        if (main) f.block(C, c - 1.5, c + 1.5, 3.42, 3.62, 1.1, 0, 'b')
        f.block(D, c - 0.16, c + 0.16, 15.45, 15.8, 1.15, 0, 'b'); if (detail) { const [x, y] = f.at(c, 0, 0.95); k.lathe(D, x, y, [[0.02, 14.95], [0.12, 15.1], [0.12, 15.3], [0.03, 15.46]], 8) }
        if (detail) for (const s of [0, 1]) for (let z = 4; z < 16.2; z += 0.42) f.block(D, s ? f.L - 0.24 : 0, s ? f.L : 0.24, z, z + 0.13, 0.09, 0, 'b')
        string(f, 16.35); teeth(f, 16.35, 0, f.L); cornice(f, HEAD) }
      else { const rows = q ? (i === 7 ? northRows : i === 1 ? southRows : quayRows) : streetRows, cols = i === 7 ? COLS.map((u) => u + 0.2) : COLS, up = rows.flatMap(([z0, z1, x]) => cols.map((u) => win(u, 1.36, z0, z1, x)))
        // two pairs of store doors under a flat concrete canopy, transom lights over it
        const dc = i === 1 && q ? [3.35, 7.75] : [3.42, 7.85], zd = 1.05, doors: Hole[] = dc.map((u) => ({ u0: u - 0.92, u1: u + 0.92, z0: zd, z1: 3.08, depth: detail ? 0.4 : 0, back: D, cut: true })), vents = dc.map((u) => win(u, 1.8, 3.6, 3.9, [], 5))
        f.wall(B, 0, f.L, 0, h.top, [...up, ...doors, ...(detail ? vents : [])]); lowBars(f, up)
        const [c0, c1] = i === 1 && q ? [5.6, 10.3] : [1.2, 10.2]; f.block(C, c0, c1, 3.2, 3.44, 1.35, 0, 'b')
        if (detail) { for (const d of doors) { const c = (d.u0 + d.u1) / 2; f.block(C, c - 0.03, c + 0.03, d.z0, d.z1, -0.32, -0.4, 'btu'); for (const s of [-1, 1]) f.block(C, c + s * 0.46 - 0.3, c + s * 0.46 + 0.3, d.z0 + 1.45, d.z0 + 1.5, -0.32, -0.4, 'b') }
          for (const v of vents) for (let j = 0; j < 7; j++) f.block(D, v.u0 + 0.06 + j * 0.26, v.u0 + 0.2 + j * 0.26, 3.9, 4.18, 0.09, 0, 'b') }
        // string courses run with the heads and sills of the windows
        const gaps = (z: number) => { let u = 0; for (const c of [...cols, 99]) { const e = Math.min(f.L, c - 0.68); if (e > u + 0.1) string(f, z, u, e); u = c + 0.68; if (u > f.L) break } }
        if (detail && q && rows[0][1] - rows[0][0] > 1) gaps(rows[0][0] + 0.55)
        for (const [z0, z1] of rows) { if (detail) string(f, z1 + 0.06); if (z0 !== rows[0][0] && z0 !== rows[3][0]) string(f, z0 - 0.23) } if (!q) string(f, rows[0][0] - 0.23)
        string(f, rows[3][0] - 0.24); teeth(f, rows[3][0] - 0.24, 0, f.L)
        cornice(f, h.top)
        if (i === 3) sign(f, q ? 'SARTORI' : 'BERGER', q ? 1.5 : 1.55, q ? 9.75 : 9.6, 9.58, 0.92); if (i === 5) sign(f, q ? 'BERGER' : 'SARTORI', 1.55, q ? 9.8 : 9.7, 9.58, 0.92) }
      if (i === 4 && detail) sign(f, '&', f.L * (q ? 0.16 : 0.5) - 0.18, f.L, q ? 9.75 : 9.05, 0.5, 1)
      // the loading ramp: a concrete deck on a recessed brick wall
      if (!(i === 4 && !q)) { const z = 1.05; const a = i === 1 ? 0.3 : 0, b = i === 7 && q ? f.L - 0.3 : f.L, n = detail ? Math.ceil((b - a) / 1.3) : 1
        // in short lengths, so the map finds the wall's foot everywhere and stands the detail model like the low one
        for (let j = 0; j < n; j++) f.block(D, a + ((b - a) * j) / n, a + ((b - a) * (j + 1)) / n, 0, z - 0.26, 1.15, 0, 'bt' + (j ? 'l' : '') + (j < n - 1 ? 'r' : '')); f.block(C, 0, f.L, z - 0.26, z, 1.6, 0, 'b') } }
  })

  // ---- walls between houses: where one steps in front of the other or stands higher
  const wallX = (x: number, y0: number, y1: number, z0: number, z1: number, right: boolean) => { const p: V3[] = [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]]; k.poly(B, right ? p : p.reverse()) }
  HOUSES.slice(1).forEach((b, i) => { const a = HOUSES[i], x = b.x0
    if (b.q < a.q) wallX(x, b.q, a.q, 0, b.bay ? HEAD : b.top, false); else wallX(x, a.q, b.q, 0, a.bay ? HEAD : a.top, true)
    if (b.s0 > a.s1) wallX(x, a.s1, b.s0, 0, b.bay ? HEAD : b.top, false); else wallX(x, b.s0, a.s1, 0, a.bay ? HEAD : a.top, true)
    if (a.top < b.top) wallX(x, a.q, a.s1, a.top - 0.5, b.top, false) })
  { const e = HOUSES[7], f = k.face([e.x1, e.q], [e.x1, e.s1]); f.wall(B, 0, f.L, 0, H); cornice(f, H); for (const z of [14.45, 11.8, 10.6, 9.13, 7.98, 6.5, 5]) string(f, z) }

  // ---- roofs: flat, the heads of the hatch bays standing up at both fronts
  HOUSES.forEach((h) => { k.quad(C, [h.x0, h.q, h.top], [h.x1, h.q, h.top], [h.x1, h.s1, h.top], [h.x0, h.s0, h.top])
    if (!h.bay) return
    const d = 4.6; for (const [y0, y1, back] of [[h.q, h.q + d, true], [h.s0 - d, 0, false]] as [number, number, boolean][]) { const f = back ? k.face([h.x1, y1], [h.x0, y1]) : k.face([h.x0, y0], [h.x1, y0]); f.rect(B, 0, f.L, H, HEAD)
      const a = back ? [h.q, h.q, y1, y1] : [y0, y0, h.s1, h.s0]
      wallX(h.x0, a[0], a[3], H, HEAD, false); wallX(h.x1, a[1], a[2], H, HEAD, true); k.quad(C, [h.x0, a[0], HEAD], [h.x1, a[1], HEAD], [h.x1, a[2], HEAD], [h.x0, a[3], HEAD]) } })

  if (detail) { // kerbs where the houses meet, a few roof lights
    for (const i of [2, 3, 6, 7]) { const x = HOUSES[i].x0, a = HOUSES[i - 1], b = HOUSES[i], c = i % 2 ? a : b; k.box(C, x - 0.15, x + 0.15, c.q + 4.7, c.s0 - 4.7, H, H + 0.28, 'u') }
    for (const [x, y, w, d] of [[-14.95, -6.4, 1.4, 2], [-22, 0, 1.2, 1.2], [-20, 5, 1.2, 1.2], [21, 2, 1.2, 1.2], [21, -4, 1.2, 1.2], [23.5, 7, 1.6, 1.1]]) { const z = y < -6 ? HEAD : H; k.box(D, x, x + w, y, y + d, z, z + 0.25, 'tu'); k.quad(G, [x, y, z + 0.25], [x + w, y, z + 0.25], [x + w, y + d, z + 0.25], [x, y + d, z + 0.25]) } }

  // ---- the south-west house: offices with wide windows, the firm's name on its end
  function southHouse(h: House, quay: Face, street: Face) { const top = h.top, rows: [number, number][] = [[10.6, 12], [7.75, 9.1], [4.8, 6.1]], g: [number, number] = [1.8, 3.65], X = [0.25, 0.5, 0.75]
    const end = k.face([h.x0, h.s0], [h.x0, h.q])
    const e = [1.95, 4.85, 7.65].flatMap((u) => [...rows, g].map(([a, b]) => win(u, 1.4, a, b, X))), q = [2.75, 6.95].flatMap((u) => [...rows, g].map(([a, b]) => win(u, 2.15, a, b, X, 1)))
    // the stair's tall windows step down past the floors
    const s = [...rows, g].flatMap(([a, b]) => [win(7.05, 2.3, a, b, X, 2), win(4.55, 0.8, a, b, X, 0)]); s.push(win(2.35, 1.35, 9.75, 12.1, [0.2, 0.4, 0.6, 0.8]), win(2.35, 1.35, 6.9, 8.3, X), win(2.35, 1.35, 4.3, 5.6, X), { u0: 1.6, u1: 3.1, z0: 0.95, z1: 2.9, depth: 0.45, back: D, cut: true })
    for (const [f, hs] of [[end, e], [quay, q], [street, s]] as [Face, Hole[]][]) { f.wall(B, 0, f.L, 0, top, hs); lowBars(f, hs); cornice(f, top, f === end ? -0.16 : 0, f === end ? f.L + 0.16 : f.L)
      for (const z of [12.75, 10.32, 9.42, 7.5, 4.05]) string(f, z, f === street && z < 12.7 && z > 9.5 ? 3.2 : f === street && z < 9 ? 3.2 : 0)
      if (detail) for (const w of hs) if (!w.back) f.block(D, w.u0 - 0.1, w.u1 + 0.1, w.z1, w.z1 + 0.2, 0.09, 0, 'b') }
    sign(end, 'SARTORI&BERGER', 1.25, 8.35, 9.65, 0.62) }

  // ---- penthouse and terrace beside the tower
  { const x0 = -11.8, x1 = -2.6, y0 = -1.9, y1 = 4.6, z = 17.7, f = k.face([x0, y0], [x1, y0]), b = k.face([x1, y1], [x0, y1]); f.wall(B, 0, f.L, H, z, [1.6, 3.7, 5.8, 7.9].map((u) => win(u, 1.25, 16.85, 17.3, []))); b.rect(B, 0, b.L, H, z); wallX(x0, y0, y1, H, z, false); k.box(C, x0 - 0.12, x1, y0 - 0.12, y1 + 0.12, z, z + 0.14, 'r')
    if (detail) { const y = -9.9, xa = 2.6, xb = 12.4; for (let i = 0; i <= 8; i++) { const x = xa + ((xb - xa) * i) / 8; k.box(D, x - 0.03, x + 0.03, y - 0.03, y + 0.03, H, 17.05, 'tu') } for (const z of [16.4, 16.72, 17.05]) k.box(D, xa - 0.03, xb + 0.03, y - 0.035, y + 0.035, z, z + 0.05, '') } }

  // ---- the tower
  { const x0 = -2.6, x1 = 7.5, y0 = -3.3, y1 = 5.4, hi = 24.3, lo = 23.45, P = 2.85, R = 0.32
    const c: [Face, number][] = [[k.face([x0, y0], [x1, y0]), 0], [k.face([x1, y0], [x1, y1]), 1], [k.face([x1, y1], [x0, y1]), 2], [k.face([x0, y1], [x0, y0]), 3]]
    for (const [f, i] of c) { const L = f.L, pw = i % 2 ? 2.4 : P
      f.wall(B, 0, pw, H, hi); f.wall(B, L - pw, L, H, hi) // corner piers
      for (const [u, s] of [[pw, 1], [L - pw, -1]]) { const q = [f.at(u, H, 0), f.at(u, H, -R), f.at(u, hi, -R), f.at(u, hi, 0)] as V3[]; k.poly(B, s > 0 ? q : q.reverse()) }
      const m = L / 2, hs = [-0.95, 0.95].map((d) => win(m + d, 1.25, 21.3, 22.02, [0.5])); f.wall(B, pw, L - pw, H, lo, hs, -R)
      for (const z of detail ? [20.95, 22.25, 18.55] : [20.95]) f.block(D, pw, L - pw, z, z + 0.17, -R + 0.1, -R, 'blr')
      f.block(B, pw, L - pw, lo - 0.45, lo + 0.1, -0.06, -R - 0.35, 'lr'); f.block(D, pw, L - pw, lo + 0.1, lo + 0.17, -0.02, -R - 0.4, 'lr')
      for (const u of [[0, pw], [L - pw, L]] as P2[]) { teeth(f, hi - 0.45, u[0], u[1]); if (detail) f.block(D, u[0] ? u[0] : -0.09, u[0] ? L + 0.09 : pw, hi - 0.45, hi - 0.33, 0.09, 0, 'blr') }
      if (detail) for (const s of [0, 1]) for (let z = 17; z < 23.6; z += 0.42) f.block(D, s ? L - 0.24 : 0, s ? L : 0.24, z, z + 0.13, 0.09, 0, 'b')
      if (i !== 1) { sign(shift(f, -R), 'S&B', m - 1.65, m + 1.65, 19.4, 0.88) } }
    // the roof: a deck behind the rim, the four corner heads above it
    k.quad(C, [x0 + R, y0 + R, lo], [x1 - R, y0 + R, lo], [x1 - R, y1 - R, lo], [x0 + R, y1 - R, lo])
    for (const [a, b, r, s] of [[x0, x0 + P, 0, 0], [x1 - P, x1, 1, 0], [x0, x0 + P, 0, 1], [x1 - P, x1, 1, 1]]) { const ya = s ? y1 - 2.4 : y0, yb = s ? y1 : y0 + 2.4; if (r) wallX(a, ya, yb, lo - 0.1, hi, false); else wallX(b, ya, yb, lo - 0.1, hi, true)
      const f = s ? k.face([a, ya], [b, ya]) : k.face([b, yb], [a, yb]); f.rect(B, 0, f.L, lo - 0.1, hi); k.box(D, a - 0.1, b + 0.1, ya - 0.1, yb + 0.1, hi, hi + 0.12, '') }
    k.lathe(T, 2.45, 1, [[0.09, lo], [0.05, 30.3], [0.01, 30.4]], detail ? 8 : 4) }
  return k
}
/** The same wall set back or forward by d. */
function shift(f: Face, d: number) { const a = f.at(0, 0, d), b = f.at(f.L, 0, d); return new Face(f.k, [a[0], a[1]], [b[0], b[1]]) }

if (import.meta.main) {
  write('kiel-sartori-speicher', 'Sartori & Berger-Speicher', build(false), MATS, 6500, 244900)
  write('kiel-sartori-speicher', 'Sartori & Berger-Speicher', build(true), MATS, 39900, 1490000)
}
