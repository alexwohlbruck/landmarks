/**
 * Wasserturm Westerland, Sylt: the railway's water tower of 1927, a home since 1992. Procedural, CC0-1.0.
 * bun generators/sylt-wasserturm.ts
 *
 * A round tower of red-brown clinker, a little wider in the tank storey above a belt of brown sheet copper; an octagonal
 * tent roof of dark pantiles with a copper-clad eave, four triangular glass dormers and a green copper finial; eight
 * columns of blue-framed windows (a ring under the eaves, a ring of portholes, a ring below the belt, tall windows with
 * small copper-coped gables stepping round the shaft); at the foot a low shed-roofed annex of red boards and glass.
 *
 * Frame: true north, x east, y north, z up, metres; origin at the centroid of OSM way/147466466, where the axis stands.
 * The survey has the axis 1.7 m further north, as for the rest of Westerland; the model follows OSM like its neighbours.
 *
 * Measured. State surface model 2024, LoD2 and aerial: axis, wall radius 3.73, octagon 9.3 m across with its corners at
 *   38.5 + 45k degrees, apex and eaves (22.9 and 17.8 m above the garden), dormers on the faces at 16, 106, 196 and 286
 *   degrees, plan and slope of the annex, the porch on the north-east (as a bare 2.7 m high block), a box on the roof at 57 degrees.
 *   A joint camera fit of the three photos (rms 1.6 per mille of the picture height, 3 to 5 cm on the tower) gives every
 *   window, the belt, the eave, the dormers and the finial. The fit's heights are scaled by 1.015 to meet the surface model.
 * Published (de.wikipedia.org/wiki/Wasserturm_Westerland): built 1927, height 21.8 m, tank 100 cubic metres, closed 1984, windows
 *   enlarged and portholes and triangular dormers added from 1992. The tiled apex measures 22.9 m, so the 21.8 m may be older or
 *   count from another ground.
 * Estimated: the four columns no photo shows (north to east) repeat the pattern of the four that are seen; panes of the annex behind the hedge.
 * Simplified: pantiles as low ribs, no brick courses; annex boards in the tower's brick colour (six materials). The flower
 *   boxes of the 2014 and 2015 photos are kept. Left out: aerial, flagpoles, the tiled house with its conservatory
 *   next to the annex (its own building in the cadastre, not in OSM, no usable photo).
 *
 * Sources
 * - OpenStreetMap contributors, ODbL: way/147466466. Wikidata Q2551873.
 * - bDOM20 surface model, DGM1, aerial photo and LoD2 buildings, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - Photos on https://commons.wikimedia.org/wiki/File:...
 *   Westerland_Wasserturm_1.jpg, Oberlausitzerin64, CC BY-SA 4.0 (2014, from the south-west)
 *   Westerland_Wasserturm.jpg, Uwe Barghaan, CC BY 3.0 (2008, from the south-west, further south)
 *   Industrieweg_14.JPG, BBKurt, CC BY-SA 4.0 (2015, from the south-west, near)
 * Look-only references: none.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, bar as rod, block, hoop, turn, type Layer } from './sylt-leuchtturm-kampen'
import { archBand, outline, poly, rect, relief, round, stroke, wall, write, type Face, type Opening, type UZ } from './sylt-st-severin'
import { bar, sheet } from './sylt-rathaus'
import { inset } from './sylt-st-niels'

const W = 241 // azimuth of the window column that faces the street
const RL = 3.72, RU = 3.84 // shaft and tank storey
const RAD = Math.PI / 180
const EAVE = 17.55, APEX = 22.56, RC = 4.68, RA = RC * Math.cos(Math.PI / 8) // gutter, tiled apex, corner radius and apothem of the roof
const roofAt = (r: number) => APEX - ((APEX - EAVE) * r) / RA // height on a roof face, r out from the axis along its middle
/** Heights below are those of the camera fit above the garden; this puts them on the survey and the garden at 0.5. */
const lift = (z: number) => (z < 1e-4 ? 0 : z * 1.015 + 0.5)

function build(detail: boolean): Layer[] {
  const brick = new Part(), copper = new Part(), tiles = new Part(), blue = new Part(), glass = new Part(), patina = new Part()
  const n = detail ? 64 : 32
  /** A wall face at radius r whose u runs from azimuth `az` to the viewer's right. */
  const face = (r: number, az: number): Face => { const P = round(0, 0, r), u0 = (90 - az) * RAD * r; return (u, z, d) => P(u0 + u, z, d) }

  // ================================================================ windows
  type Win = { r: number; k: number; w: number; z0: number; z1: number; cols: number; rows: number; post: boolean }
  const wins: Win[] = []
  for (let k = 0; k < 8; k++) {
    wins.push({ r: RU, k, w: 1.36, z0: 15.72, z1: 16.67, cols: 4, rows: 2, post: true }, { r: RL, k, w: 1.13, z0: 10.14, z1: 11.11, cols: 4, rows: 2, post: true })
    if (k % 2 === 0) wins.push({ r: RL, k, w: 0.85, z0: 7.45, z1: 8.77, cols: 2, rows: 4, post: false })
    else { wins.push({ r: RL, k, w: 0.64, z0: 3.6, z1: 5.12, cols: 2, rows: 4, post: false }); if (k !== 3) wins.push({ r: RL, k, w: 0.62, z0: 0.72, z1: 2.23, cols: 2, rows: 4, post: false }) }
  }
  const az = (k: number) => W - 45 * k
  const cut = (r: number): Opening[] => !detail ? [] : wins.filter((w) => w.r === r).map((w) => {
    const D = 0.17, P = face(r, az(w.k)), Q = inset(P, D), h = w.w / 2, f = 0.055
    for (const s of [-1, 1]) bar(blue, Q, rect(Math.min(s * h, s * (h - f)), Math.max(s * h, s * (h - f)), w.z0, w.z1), 0.09)
    bar(blue, Q, rect(-h, h, w.z0, w.z0 + f), 0.095); bar(blue, Q, rect(-h, h, w.z1 - f, w.z1), 0.095)
    if (w.post) bar(blue, Q, rect(-0.06, 0.06, w.z0, w.z1), 0.1)
    for (let i = 1; i < w.cols; i++) if (!w.post || i !== w.cols / 2) { const u = -h + (w.w * i) / w.cols; bar(blue, Q, rect(u - 0.015, u + 0.015, w.z0 + f, w.z1 - f), 0.065) }
    for (let i = 1; i < w.rows; i++) { const z = w.z0 + ((w.z1 - w.z0) * i) / w.rows; bar(blue, Q, rect(-h + f, h - f, z - 0.015, z + 0.015), 0.07) }
    relief(brick, P, rect(-h - 0.09, h + 0.09, w.z0 - 0.13, w.z0 - 0.01), 0.07, 0.1)
    return { u: ((90 - az(w.k)) * RAD) * r, w: w.w, z0: w.z0, z1: w.z1, head: 'flat', fill: glass, depth: D, reveal: brick }
  })
  if (!detail) for (const w of wins) { const P = face(w.r, az(w.k)), h = w.w / 2; relief(blue, P, rect(-h, h, w.z0, w.z1), 0.14); relief(glass, P, rect(-h + 0.12, h - 0.12, w.z0 + 0.12, w.z1 - 0.12), 0.22) }

  // ================================================================ walls
  const drum = (r: number, z0: number, z1: number, open: Opening[]) => {
    if (!detail) return turn(brick, [[r, z0], [r, z1]], n)
    const all = 2 * Math.PI * r, void_ = new Part(), own = new Part()
    const o = open.map((w) => ({ ...w, reveal: brick, u: ((w.u % all) + all) % all })), start = all / 32 // the seam runs clear of every window
    const shifted = o.map((w) => ({ ...w, u: w.u < start ? w.u + all : w.u }))
    const us = Array.from({ length: n + 1 }, (_, i) => start + (all * i) / n), P = round(0, 0, r)
    // the wall is bent, an opening's head and sill are straight: close the slivers between
    for (const w of shifted) { const a = w.u - w.w / 2, b = w.u + w.w / 2, line = [a, ...us.filter((u) => u > a + 1e-4 && u < b - 1e-4), b]; if (line.length > 2) for (const [z, up] of [[w.z0, 1], [w.z1, -1]]) poly(brick, line.map((u) => P(u, z)), [0, 0, up]) }
    wall(P, us, () => z1, [{ part: void_, to: () => z0 }, { part: own, to: () => 1e6 }], shifted)
    // smooth shading round the drum
    for (let i = 0; i < own.pos.length; i += 3) { const l = Math.hypot(own.pos[i], own.pos[i + 2]); own.nrm[i] = own.pos[i] / l; own.nrm[i + 1] = 0; own.nrm[i + 2] = own.pos[i + 2] / l }
    brick.pos.push(...own.pos); brick.nrm.push(...own.nrm); brick.uv.push(...own.uv)
  }
  drum(RL, 0, 12.4, cut(RL)); drum(RU, 12.9, 17.3, cut(RU))
  // the course of standing bricks under the eave; the belt of sheet copper
  hoop(brick, RU - 0.05, RU + 0.06, 16.79, 17.1, n)
  turn(copper, [[RL - 0.05, 12.2], [RL + 0.12, 12.2], [3.97, 12.3], [3.99, 12.95], [RU - 0.05, 13.06]], n)
  if (detail) for (let i = 0; i < 56; i++) block(copper, (360 * i) / 56, 3.9, 4.04, -0.018, 0.018, 12.31, 12.96)

  // portholes: a blue frame in a ring of standing bricks
  for (let k = 0; k < 8; k++) {
    const P = face(RU, az(k)), z = 13.78, s = detail ? 24 : 12
    archBand(brick, P, 0, z, 0.5, 0.68, 0.06, s, 0, 360)
    archBand(blue, P, 0, z, 0.4, 0.51, 0.12, s, 0, 360)
    relief(glass, P, Array.from({ length: s }, (_, i): UZ => [0.42 * Math.cos((2 * Math.PI * i) / s), z + 0.42 * Math.sin((2 * Math.PI * i) / s)]), 0.05)
  }
  // small gables with copper copings over the tall windows, flower boxes
  for (const w of wins) if (!w.post && w.z0 > 3) {
    const P = face(RL, az(w.k)), h = w.w / 2, base = w.z1 + 0.06, top = w.z1 + (w.k % 2 ? 0.47 : 0.57)
    relief(brick, P, [[-h - 0.02, base], [h + 0.02, base], [0, top - 0.02]], 0.06)
    for (const s of [-1, 1]) stroke(copper, P, [s * (h + 0.13), base - 0.02], [-s * 0.03, top + 0.03], detail ? 0.09 : 0.14, 0.16)
    if (w.k === 0 || w.k === 2 || w.k === 6) block(blue, az(w.k), RL - 0.12, RL + 0.27, -0.56, 0.56, 7.19, 7.49)
  }
  if (detail) for (let i = -4; i <= 4; i++) block(copper, W - i * 8 + 1, RL - 0.05, RL + 0.05, -0.09, 0.09, 0.42, 0.6)
  // rainwater pipes from two corners of the roof
  for (const s of [-1, 1]) {
    const a = W + s * 67.5, r = detail ? 0.06 : 0.09, m = detail ? 6 : 4
    rod(copper, at(a, 4.5, 0, 17.2), at(a, RU + 0.13, 0, 16.5), r, m); rod(copper, at(a, RU + 0.13, 0, 16.55), at(a, 4.09, 0, 13.2), r, m); rod(copper, at(a, 4.09, 0, 13.25), at(a, 4.09, 0, 12.2), r, m)
    rod(copper, at(a, 4.09, 0, 12.25), at(a, RL + 0.12, 0, 11.7), r, m); rod(copper, at(a, RL + 0.12, 0, 11.75), at(a, RL + 0.12, 0, 0), r, m)
  }

  // ================================================================ roof
  const ring = (r: number, z: number) => Array.from({ length: 8 }, (_, i) => at(W + 22.5 - 45 * i + 360, r, 0, z))
  const corner = (i: number, r: number, z: number) => at(W + 22.5 + 45 * i, r, 0, z)
  for (let i = 0; i < 8; i++) {
    const a = corner(i, RC, EAVE), b = corner(i - 1, RC, EAVE), top: V3 = [0, 0, APEX]
    poly(tiles, [a, b, top], [0, 0, 1])
    rod(tiles, corner(i, RC - 0.05, EAVE + 0.05), corner(i, 0.12, APEX - 0.06), detail ? 0.1 : 0.12, detail ? 6 : 4)
    if (detail) { // pantiles
      const f = W + 22.5 + 45 * i - 22.5, half = RC * Math.sin(Math.PI / 8)
      for (let j = -5; j <= 5; j++) {
        const u = (j * half) / 5.7, r1 = (Math.abs(u) / half) * RA + 0.12, p = (r: number, v: number, d: number) => at(f, r, v, roofAt(r) + d)
        poly(tiles, [p(RA, u - 0.09, -0.01), p(RA, u, 0.075), p(r1, u, 0.075), p(r1, u - 0.09, -0.01)], at(f, 1, -1.5, 1)); poly(tiles, [p(RA, u + 0.09, -0.01), p(RA, u, 0.075), p(r1, u, 0.075), p(r1, u + 0.09, -0.01)], at(f, 1, 1.5, 1))
        poly(tiles, [p(RA, u - 0.09, -0.01), p(RA, u + 0.09, -0.01), p(RA, u, 0.075)], at(f, 1, 0, 0))
      }
    }
  }
  // the copper eave: gutter edge, fascia, soffit
  copper.loft([ring(RC - 0.12, EAVE - 0.4), ring(RC - 0.06, EAVE - 0.38), ring(RC - 0.02, EAVE - 0.08), ring(RC + 0.05, EAVE - 0.06), ring(RC + 0.05, EAVE + 0.02), ring(RC - 0.02, EAVE + 0.02)])
  { const o = ring(RC - 0.12, EAVE - 0.4), i = ring(RU - 0.06, EAVE - 0.4); for (let k = 0; k < 8; k++) poly(copper, [o[k], o[(k + 1) % 8], i[(k + 1) % 8], i[k]], [0, 0, -1]) }
  if (detail) for (let i = 0; i < 8; i++) for (let j = -3; j <= 3; j++) block(copper, W + 45 * i, RA - 0.12, RA - 0.005, j * 0.44 - 0.015, j * 0.44 + 0.015, EAVE - 0.37, EAVE - 0.08)
  // triangular glass dormers
  for (const k of [1, 3, 5, 7]) {
    const a = az(k), r0 = 3.46, z0 = roofAt(r0), z1 = 19.6, r1 = ((APEX - z1) * RA) / (APEX - EAVE), h = 0.96
    const L = at(a, r0, -h, z0), Rr = at(a, r0, h, z0), F = at(a, r0, 0, z1), B = at(a, r1 - 0.1, 0, z1), t = detail ? 0.055 : 0.08
    poly(glass, [L, Rr, F], at(a, 1, 0, 0)); poly(glass, [L, F, B], at(a, 0, -1, 1)); poly(glass, [Rr, F, B], at(a, 0, 1, 1))
    for (const [p, q] of [[L, Rr], [L, F], [Rr, F], [F, B], [L, B], [Rr, B]] as [V3, V3][]) rod(blue, p, q, t)
    if (detail && (k === 1 || k === 7)) { rod(copper, at(a, 2.0, 0.1, roofAt(2) - 0.1), at(a, 2.0, 0.1, roofAt(2) + 0.42), 0.06, 6); rod(blue, at(a, 2.0, 0.1, roofAt(2) + 0.4), at(a, 2.0, 0.1, roofAt(2) + 0.5), 0.1, 6) }
  }
  if (detail) for (const r of [1.7, 2.15, 2.6]) { rod(tiles, at(W + 80, r, 0, roofAt(r) - 0.1), at(W + 80, r, 0, roofAt(r) + 0.3), 0.07, 6); rod(tiles, at(W + 80, r, 0, roofAt(r) + 0.28), at(W + 80, r, 0, roofAt(r) + 0.34), 0.13, 6) }
  block(copper, 57, 1.45, 2.25, -0.4, 0.4, 19.6, 20.95)
  // the finial: a green copper cone standing on its tip, with a lid
  turn(patina, [[0.3, APEX - 0.42], [0.13, APEX + 0.05], [0.1, APEX + 0.24], [0.39, APEX + 0.66], [0.39, APEX + 0.71], [0.12, APEX + 0.88], [0.06, APEX + 0.9], [0.06, APEX + 0.98], [0, APEX + 1.02]], detail ? 20 : 10)

  // ================================================================ annex and porch
  {
    const c = Math.sin(105 * RAD), s = Math.cos(105 * RAD), top = (x: number, y: number) => 3.6 - 0.23 * (x * c + y * s - 3.8)
    const plan: [number, number][] = [[1.6, -3.3], [5.97, -4.88], [7.06, -5.36], [7.75, -3.6], [7.65, -1.0], [7.65, 0.74], [3.4, 0.34]]
    const eave: [number, number][] = [[1.4, -3.5], [7.2, -5.65], [8.02, -3.6], [7.92, -1.0], [7.9, 1.0], [3.3, 0.55], [1.4, -2]]
    sheet(brick, eave.map(([x, y]) => [x, y, top(x, y)] as V3), 0.24)
    const side = (i: number, open?: (P: Face, l: number, h: (u: number) => number) => void) => {
      const a = plan[i], b = plan[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      const P: Face = (u, z, d = 0) => [a[0] + t[0] * u - t[1] * d, a[1] + t[1] * u + t[0] * d, z], h = (u: number) => { const p = P(u, 0); return top(p[0], p[1]) - 0.24 }
      poly(brick, [P(0, 0), P(l, 0), P(l, h(l) + 0.1), P(0, h(0) + 0.1)], [t[1], -t[0], 0]); open?.(P, l, h)
    }
    side(0, (P, l, h) => { // boards by the tower, a blue door, glass above
      const u0 = 1.25, u1 = l - 0.12
      relief(blue, P, [[u0, 0.45], [u1, 0.45], [u1, h(u1) - 0.12], [u0, h(u0) - 0.12]], 0.05); relief(blue, P, rect(u0 + 0.1, u0 + 1.05, 0, 0.6), 0.05)
      relief(glass, P, [[u0 + 0.1, 2.2], [u1 - 0.1, 2.2], [u1 - 0.1, h(u1) - 0.22], [u0 + 0.1, h(u0) - 0.22]], 0.11)
      for (const [a, b] of [[u0 + 0.2, u0 + 0.95], [u0 + 1.2, u1 - 0.1]]) relief(glass, P, rect(a, b, 0.55, 2.05), 0.11)
    })
    for (const i of [1, 2]) side(i)
    for (const i of [3, 4]) side(i, (P, l, h) => { relief(blue, P, [[0.15, 0.35], [l - 0.15, 0.35], [l - 0.15, h(l) - 0.12], [0.15, h(0) - 0.12]], 0.05); const m = 2; for (let j = 0; j < m; j++) { const a = 0.25 + ((l - 0.5) * j) / m + 0.03, b = 0.25 + ((l - 0.5) * (j + 1)) / m - 0.03; relief(glass, P, [[a, 0.45], [b, 0.45], [b, h(b) - 0.22], [a, h(a) - 0.22]], 0.11) } })
    side(5)
    block(brick, 61, 3.4, 5.2, -1.1, 1.1, 0, 2.55); block(copper, 61, 3.4, 5.35, -1.25, 1.25, 2.55, 2.7)
  }

  const layers: Layer[] = [
    { part: brick, material: finish('clinker', 0x9d6350) }, { part: copper, material: finish('brown-copper', 0x755b52) }, { part: tiles, material: finish('pantiles', 0x5b5d61) },
    { part: blue, material: finish('blue-paint', 0x47538c) }, { part: glass, material: PALETTE.window }, { part: patina, material: PALETTE.patina },
  ]
  for (const { part } of layers) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = lift(part.pos[i])
  return layers
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-wasserturm', 'Wasserturm Westerland', detail, build(detail), { bearing: 0, height: 24.4 })
