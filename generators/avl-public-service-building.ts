/**
 * Public Service Building, 91 Patton Avenue, Asheville — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/avl-public-service-building.ts   (writes the low and the detail GLB)
 *
 * An eight-storey office tower of 1929 by Beacham & LeGrand for the Coxe
 * Estate: red brick on two storeys of cream terracotta, with a terracotta
 * crown of four arches under a blue and gold tiled panel.
 *
 * Map frame: x, y, z up, metres; catalog bearing 346.3. -y is Patton Avenue,
 * +y is Wall Street. Anchor = centroid of OSM way/379470280.
 *
 * Evidence
 * - OSM way/379470280 (addr 91 Patton Avenue): plan and position, 13.5 x 28.2 m.
 * - National Register, Downtown Asheville Historic District (BN0003), entry 204:
 *   identity, date, architects, eight storeys, brick and polychrome terracotta;
 *   89 Patton next door is a separate two-storey building and is not modelled.
 *   https://files.nc.gov/ncdcr/nr/BN0003.pdf
 * - Lidar NC_Phase5_Buncombe_2017, measured over y = 0 (Patton Avenue): roof
 *   29.7, side parapet 30.7, end parapets 31.4, penthouse 34.8, Wall Street 5.1.
 *   Shapes only: it lies about 1.9 m south of the OSM outline here.
 * - Storey pitch (3.2 m), window sizes and the crown: scaled from the telephoto
 *   front view (Asheville 1, 2) and tied to the lidar parapet, about +-0.2 m.
 *   The eleven bays of the long sides: from the view from the Wall Street
 *   garage (31801754287), assuming the side is symmetrical, as it looks.
 *
 * Photos (all evidence), under https://commons.wikimedia.org/wiki/
 *  Category:Public_Service_Building,_Asheville
 *  - Public Service Building Asheville 1, 2, 3, Stilfehler, CC BY-SA 4.0
 *  - Asheville, NC January 2020 - Patton Ave, chucka_nc, CC BY-SA 2.0 (front, east side)
 *  - Public Service Building - Ca. 1925, Upstateherd, CC BY-SA 4.0 (front)
 *  - Downtown Asheville Historic District 02, Elisa.rolle, CC BY-SA 4.0 (front)
 *  - Public Service Building, Asheville, NC (31801754287, 45827775795: west side
 *    and penthouse; 31801753847, 31801753497, 45827775145: Wall Street front),
 *    Warren LeMay, CC0
 *  - Public Service Building, Asheville, NC Feb 2019 1, 2, anoldent, CC BY-SA 2.0
 *
 * Doubts: the east side's lower rows and the penthouse's south and east walls
 * are not photographed; the east side repeats the west. No night photo, so only
 * the windows glow. Left out: lettering, rams' heads, shields' relief, the
 * window frames' green, the credit union's sign.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'avl-public-service-building'
type P2 = [number, number]
type R4 = [number, number, number, number]
function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** A box [x0, x1, y0, y1] between two heights, its top edge chamfered by `c`. */
function box(p: Part, [x0, x1, y0, y1]: R4, z0: number, z1: number, c = 0, bottom = false, top: Part = p) {
  const ring = (i: number, z: number): V3[] => [[x0 + i, y0 + i, z], [x1 - i, y0 + i, z], [x1 - i, y1 - i, z], [x0 + i, y1 - i, z]]
  p.loft(c ? [ring(0, z0), ring(0, z1 - c), ring(c, z1)] : [ring(0, z0), ring(0, z1)])
  top.cap(ring(c, z1), true)
  if (bottom) p.cap(ring(0, z0), false)
}
/** A wall from a to b, its outside on the right of a->b; u runs from its middle. */
type Wall = { a: P2; b: P2 }
const on = (w: Wall) => {
  const L = Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1]), ex = (w.b[0] - w.a[0]) / L, ey = (w.b[1] - w.a[1]) / L
  const mx = (w.a[0] + w.b[0]) / 2, my = (w.a[1] + w.b[1]) / 2
  return { ex, ey, at: (u: number, z: number, o: number): V3 => [mx + ex * u + ey * o, my + ey * u - ex * o, z] }
}
/** A flat polygon of [u, z] points, `d` proud of the wall. */
function shape(p: Part, w: Wall, pts: P2[], d: number) {
  const { ex, ey, at } = on(w)
  face(p, pts.map(([u, z]) => at(u, z, d)), [ey, -ex, 0])
}
/** A panel u0..u1, z0..z1 standing `d` proud of the wall, with sides back to `from` when it is thick. */
function panel(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, from = d) {
  const { ex, ey, at } = on(w)
  shape(p, w, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d)
  if (d - from < 0.02) return
  face(p, [at(u0, z0, from), at(u0, z0, d), at(u0, z1, d), at(u0, z1, from)], [-ex, -ey, 0])
  face(p, [at(u1, z0, from), at(u1, z0, d), at(u1, z1, d), at(u1, z1, from)], [ex, ey, 0])
  face(p, [at(u0, z1, from), at(u1, z1, from), at(u1, z1, d), at(u0, z1, d)], [0, 0, 1])
  face(p, [at(u0, z0, from), at(u1, z0, from), at(u1, z0, d), at(u0, z0, d)], [0, 0, -1])
}
const arc = (u: number, z: number, r: number, n: number, a0 = 0, a1 = Math.PI): P2[] =>
  Array.from({ length: n + 1 }, (_, i): P2 => { const t = a0 + ((a1 - a0) * i) / n; return [u + r * Math.cos(t), z + r * Math.sin(t)] })

const disc = (u: number, z: number, r: number, n: number) => arc(u, z, r, n, 0, 2 * Math.PI).slice(1)

const X = 6.8, Y = 14.15
const IN = 0.45 // how far the middle bays stand back between the corner towers
const PAV = 3.35 // inner edge of the corner towers
const ROOF = 29.7, PARAPET = 30.7, WALL_ST = 5.1
const TOPS = [11.6, 14.8, 18, 21.2, 24.4] // heads of the third to seventh floor windows
const H = 1.95
const TOP8 = 27.95, SILL8 = 26.1
const BAYS = [-2.55, -0.85, 0.85, 2.55]
const SIDE: [number, number][] = [[0, 1.4], [2.55, 1.4], [5.1, 1.4], [7.65, 1.4], [10.2, 1.05], [12.15, 1.05]]

function build(det: boolean) {
  const m = { brick: new Part(), stone: new Part(), window: new Part(), roof: new Part(), blue: new Part(), gold: new Part() }
  const seg = det ? 12 : 8

  // ---- masses: the brick shaft, its corner towers, the roof and the penthouse
  box(m.brick, [-X, X, -Y + IN, Y - IN], 0, ROOF, 0, false, m.roof)
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x: P2 = sx < 0 ? [-X, -PAV] : [PAV, X], y: P2 = sy < 0 ? [-Y, -Y + 1] : [Y - 1, Y]
    box(m.brick, [...x, ...y], 0, PARAPET - 0.2)
  }
  for (const sx of [-1, 1]) box(m.brick, sx < 0 ? [-X, -X + 0.45, -Y + 0.5, Y - 0.5] : [X - 0.45, X, -Y + 0.5, Y - 0.5], ROOF - 0.2, PARAPET - 0.25)
  const PH: R4 = [-X, -0.8, -9.6, 0.4]
  box(m.brick, PH, ROOF - 0.3, 34.3, 0, false, m.roof)
  const phw: Wall[] = [{ a: [PH[0], PH[3]], b: [PH[0], PH[2]] }, { a: [PH[1], PH[2]], b: [PH[1], PH[3]] }, { a: [PH[0], PH[2]], b: [PH[1], PH[2]] }, { a: [PH[1], PH[3]], b: [PH[0], PH[3]] }]
  phw.forEach((w, i) => { // its crenellated parapet, and three portholes to the west
    const half = i < 2 ? 5 : 3, us = i < 2 ? [-4.35, -1.55, 1.55, 4.35] : [-2.35, 2.35]
    for (const u of us) {
      panel(m.brick, w, Math.max(-half, u - 0.65), Math.min(half, u + 0.65), 34.2, 34.75, 0.06, -0.5)
      panel(m.stone, w, Math.max(-half, u - 0.7), Math.min(half, u + 0.7), 34.75, 34.95, 0.12, -0.55)
      const b: Wall = { a: w.b, b: w.a }
      panel(m.brick, b, Math.max(-half, -u - 0.65), Math.min(half, -u + 0.65), 34.25, 34.95, 0.5)
    }
    if (i === 0) for (const u of [-2.95, 0, 2.95]) {
      shape(m.stone, w, disc(u, 33.1, 0.55, seg), 0.03)
      shape(m.window, w, disc(u, 33.1, 0.4, seg), 0.07)
    }
  })
  if (det) for (const [x, y] of [[2.4, 5.4], [2.6, -2.8], [2, -8.8]] as P2[]) box(m.roof, [x - 0.9, x + 0.9, y - 1.6, y + 1.6], ROOF, ROOF + 1)

  // ---- the two ends
  const front: Wall = { a: [-X, -Y], b: [X, -Y] }, rear: Wall = { a: [X, Y], b: [-X, Y] }
  for (const w of [front, rear]) {
    const pat = w === front, g = pat ? 0 : WALL_ST
    const both = (f: (s: number) => void) => { f(-1); f(1) }
    /** A strip given on the right-hand tower, mirrored for the left. */
    const strip = (s: number, a: number, b: number): P2 => (s > 0 ? [a, b] : [-b, -a])

    // windows of the third to seventh floors: single in the towers, four between piers in the middle
    const groups: P2[] = det ? TOPS.map((t): P2 => [t - H, t]) : [[TOPS[0] - H, TOPS[0]], [TOPS[1] - H, TOPS[2]], [TOPS[3] - H, TOPS[4]]]
    for (const [z0, z1] of groups) {
      both((s) => panel(m.window, w, s * 5.15 - 0.55, s * 5.15 + 0.55, z0, z1, 0.05))
      for (const u of BAYS) {
        panel(m.window, w, u - 0.52, u + 0.52, z0, z1, 0.05 - IN)
        if (det) panel(m.stone, w, u - 0.55, u + 0.55, z0 - 0.18, z0, 0.12 - IN, -IN)
      }
      if (det) both((s) => panel(m.stone, w, s * 5.15 - 0.62, s * 5.15 + 0.62, z0 - 0.16, z0, 0.1, 0))
    }
    for (const u of [-1.7, 0, 1.7]) panel(m.brick, w, u - 0.33, u + 0.33, 9.6, 25.9, -0.1, -IN)

    // ---- the terracotta base
    const lintel = pat ? 4.1 : 8.5
    both((s) => { const [a, b] = strip(s, 3.15, X + 0.05); panel(m.stone, w, a, b, 0, 9.6, 0.12, -1) })
    panel(m.stone, w, -3.15, 3.15, lintel, 9.4, 0.12, -1)
    panel(m.stone, w, -3.6, 3.6, 9.05, 9.4, 0.4, 0.1) // the bracketed cornice
    if (det) for (let i = 0; i < 8; i++) panel(m.stone, w, -3.45 + i * 0.95, -3.2 + i * 0.95, 8.65, 9.06, 0.36, 0.1)
    both((s) => { const [a, b] = strip(s, 3.6, X + 0.1); panel(m.stone, w, a, b, 9.2, 9.45, 0.2, 0.1) })
    // stone blocks stepping up into the brick
    if (det) { both((s) => { for (const [u0, u1] of [[3.35, 4.1], [6.2, X]]) { const [a, b] = strip(s, u0, u1); panel(m.stone, w, a, b, 9.6, 10.05, 0.05, 0) } }); for (const u of [-1.7, 0, 1.7]) panel(m.stone, w, u - 0.36, u + 0.36, 9.4, 10.1, 0.02 - 0.05, -IN) }
    if (pat) {
      // second-floor windows, with green and red tile between the middle four
      const z0 = 5.7, z1 = 7.75
      both((s) => { panel(m.window, w, s * 5.15 - 0.6, s * 5.15 + 0.6, z0, z1, 0.17) })
      for (const u of BAYS) panel(m.window, w, u - 0.52, u + 0.52, z0, z1, 0.17)
      if (det) {
        for (const u of [-1.7, 0, 1.7]) {
          panel(m.brick, w, u - 0.22, u + 0.22, z0, z1, 0.17)
          shape(m.gold, w, disc(u, 6.7, 0.2, 8), 0.21)
        }
        both((s) => { // brick set among the blocks beside the corner windows
          for (const [u0, u1, a, b] of [[3.95, 4.3, 6.1, 7.2], [6, 6.35, 6.1, 7.2], [3.75, 4.2, 8, 8.2], [5.6, 6.1, 8.4, 8.6]]) { const [p, q] = strip(s, u0, u1); panel(m.brick, w, p, q, a, b, 0.16) }
          panel(m.stone, w, s * 5.15 - 0.85, s * 5.15 + 0.85, 4.75, 5.45, 0.5, 0.1); panel(m.stone, w, s * 5.15 - 0.95, s * 5.15 + 0.95, 5.45, 5.62, 0.58, 0.1)
        })
        panel(m.stone, w, -0.75, 0.75, 4.35, 4.75, 0.2, 0.1)
      } else both((s) => panel(m.stone, w, s * 5.15 - 0.9, s * 5.15 + 0.9, 4.8, 5.6, 0.55, 0.1))
      // the shopfront, and an arched door either side of it
      panel(m.window, w, -3.15, 3.15, 0.55, lintel, -0.4)
      panel(m.stone, w, -3.15, 3.15, 0, 0.6, -0.2, -1)
      if (det) { panel(m.roof, w, -3.15, 3.15, 2.75, 3, -0.28, -0.4); for (const u of [-1.05, 1.05]) panel(m.roof, w, u - 0.05, u + 0.05, 0.6, 4.1, -0.3, -0.4) }
      both((s) => {
        const u = s * 5.15
        panel(m.brick, w, u - 0.75, u + 0.75, 0.15, 2.6, 0.17)
        shape(m.window, w, arc(u, 2.7, 0.75, seg), 0.17)
        if (det) { panel(m.stone, w, u - 0.85, u + 0.85, 2.55, 2.75, 0.24, 0.1); panel(m.stone, w, u - 0.04, u + 0.04, 0.15, 2.6, 0.21) }
      })
    } else {
      // Wall Street: the lobby recess, drawn shallow, between two shop windows
      panel(m.window, w, -3.15, 3.15, 5.7, lintel, -0.4)
      panel(m.brick, w, -1.3, 1.3, WALL_ST, 7.4, -0.36)
      if (det) { panel(m.roof, w, -3.15, 3.15, 7.45, 7.7, -0.28, -0.4); for (const u of [-1.35, 0, 1.35]) panel(m.roof, w, u - 0.07, u + 0.07, WALL_ST, lintel, -0.26, -0.4) }
      both((s) => {
        const u = s * 5.15
        shape(m.window, w, [[u - 1, 5.75], [u + 1, 5.75], [u + 1, 7.65], [u + 0.85, 8], [u - 0.85, 8], [u - 1, 7.65]], 0.17)
        if (det) for (const o of [-0.75, -0.25, 0.25, 0.75]) shape(m.brick, w, [[u + o - 0.1, 8.05], [u + o + 0.1, 8.05], [u + o * 1.15 + 0.13, 8.45], [u + o * 1.15 - 0.13, 8.45]], 0.16)
      })
    }

    // ---- the eighth floor: four arches under the tiled panel
    panel(m.stone, w, -PAV, PAV, 24.85, 29.6, 0.08 - IN, -IN)
    panel(m.stone, w, -PAV, PAV, 25.85, SILL8 + 0.02, 0.22 - IN, -IN)
    panel(m.stone, w, -PAV - 0.02, PAV + 0.02, 30.6, 31.4, 0.18 - IN, -1)
    const back: Wall = { a: w.b, b: w.a }
    panel(m.stone, back, -PAV - 0.02, PAV + 0.02, ROOF, 31.4, 1)
    panel(m.brick, w, -PAV, PAV, 28.4, 30.65, 0.1 - IN)
    panel(m.blue, w, -PAV + 0.12, PAV - 0.12, 28.45, 30.5, 0.14 - IN)
    const cols = det ? 13 : 7, rows = det ? 3 : 2, step = (2 * PAV - 0.24) / cols, arm = step * 0.43, t = step * 0.14, pitch = det ? step : 0.66, up = Math.min(arm, pitch * 0.43)
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { // gold crosses in rows
      const u = -PAV + 0.12 + step * (i + 0.5), z = 30.5 - pitch * (j + 0.5)
      panel(m.gold, w, u - arm, u + arm, z - t, z + t, 0.17 - IN)
      shape(m.gold, w, [[u - t, z + t], [u + t, z + t], [u + t, z + up], [u - t, z + up]], 0.17 - IN)
      shape(m.gold, w, [[u - t, z - up], [u + t, z - up], [u + t, z - t], [u - t, z - t]], 0.17 - IN)
    }
    for (const u of BAYS) {
      const { ex, ey, at } = on(w), o = arc(u, 28.45, 0.84, seg)
      shape(m.stone, w, [[u - 0.84, 28.2], [u + 0.84, 28.2], ...o], 0.32 - IN)
      for (let i = 0; i < seg; i++) { // the thickness of the arch
        const [a, b] = [o[i], o[i + 1]], mid = Math.PI * (i + 0.5) / seg, c = Math.cos(mid)
        face(m.stone, [at(a[0], a[1], 0.1 - IN), at(b[0], b[1], 0.1 - IN), at(b[0], b[1], 0.32 - IN), at(a[0], a[1], 0.32 - IN)], [ex * c, ey * c, Math.sin(mid)])
      }
      face(m.stone, [at(u - 0.84, 28.2, 0.05 - IN), at(u + 0.84, 28.2, 0.05 - IN), at(u + 0.84, 28.2, 0.32 - IN), at(u - 0.84, 28.2, 0.32 - IN)], [0, 0, -1])
      shape(m.window, w, disc(u, 28.55, 0.34, 8), 0.36 - IN)
      panel(m.window, w, u - 0.52, u + 0.52, SILL8, TOP8, 0.13 - IN)
      if (det) shape(m.stone, w, [[u - 0.26, 25.72], [u + 0.26, 25.72], [u + 0.26, 25.3], [u, 25.02], [u - 0.26, 25.3]], 0.14 - IN)
    }
    for (const u of det ? [-3.2, -1.7, 0, 1.7, 3.2] : [-1.7, 0, 1.7]) { const h = Math.abs(u) > 3 ? 0.14 : 0.27; panel(m.stone, w, u - h, u + h, SILL8 - 0.1, 28.22, 0.36 - IN, -IN) }
    if (det) for (const u of [-1.7, 0, 1.7]) panel(m.stone, w, u - 0.36, u + 0.36, 28, 28.3, 0.44 - IN, -IN)

    // ---- the corner towers' heads
    both((s) => {
      for (const [u0, u1] of [[PAV - 0.08, 4.55], [5.75, X + 0.08]]) {
        const [a, b] = strip(s, u0, u1)
        panel(m.stone, w, a, b, 24.75, 30.75, 0.14, -0.9)
        panel(m.stone, w, a - 0.1, b + 0.1, 30.75, 31, 0.26, -1)
        panel(m.stone, back, -b, -a, ROOF, 31, 1.04)
        const c = (a + b) / 2, r = 0.32
        const foot = 26.75
        shape(m.brick, w, det ? [[c - r * 0.45, foot], [c + r * 0.45, foot], [c + r * 0.45, foot + 0.3], [c + r, foot + 0.3], [c + r, 28.4], [c - r, 28.4], [c - r, foot + 0.3], [c - r * 0.45, foot + 0.3]].filter((_, i) => ![2, 7].includes(i)) as P2[] : [[c - r, 27], [c + r, 27], [c + r, 29.6], [c - r, 29.6]], 0.18)
        if (det) for (const z of [28.75, 29.3]) panel(m.brick, w, c - r, c + r, z, z + 0.28, 0.18)
      }
      const [i0, i1] = strip(s, 4.5, 5.8)
      panel(m.stone, w, i0, i1, 25.75, SILL8, 0.14, 0)
      panel(m.window, w, s * 5.15 - 0.55, s * 5.15 + 0.55, SILL8, TOP8, 0.05)
      panel(m.stone, w, i0, i1, 28.35, 28.5, 0.08, 0)
      panel(m.stone, w, i0, i1, PARAPET - 0.22, PARAPET, 0.05, -0.9)
      if (det) for (const o of [-0.3, 0.3]) panel(m.stone, w, s * 5.15 + o - 0.08, s * 5.15 + o + 0.08, 29.3, 29.6, 0.2, 0)
      if (pat) { // the corbelled balcony, on four brackets
        panel(m.stone, w, s * 5.15 - 1.05, s * 5.15 + 1.05, 25.4, 26.25, 0.85, 0.1)
        for (const o of det ? [-0.9, -0.3, 0.3, 0.9] : [-0.75, 0.75]) panel(m.stone, w, s * 5.15 + o - 0.13, s * 5.15 + o + 0.13, 24.75, 25.4, 0.65, 0)
      } else { // Wall Street has a brick panel in its place
        const [a, b] = strip(s, PAV + 0.25, X - 0.25)
        panel(m.stone, w, a - 0.3, b + 0.3, 24.75, 25.8, 0.12, 0)
        panel(m.brick, w, a, b, 25, 25.6, 0.17)
      }
      const { at } = on(w), q = at(s * (PAV + 0.05), 0, -IN - 0.3) // a ball on each end of the coping
      const n = det ? 10 : 8, R = 0.42, rings = [0, 0.5, 0.87].map((k) => Array.from({ length: n }, (_, i): V3 => { const T = (2 * Math.PI * i) / n, r = R * Math.sqrt(1 - k * k); return [q[0] + r * Math.cos(T), q[1] + r * Math.sin(T), 31.38 + R * k] }))
      m.stone.loft(rings); m.stone.cap(rings[2], true)
    })
  }

  // ---- the long sides: eleven bays between stone-trimmed corners
  for (const w of [{ a: [-X, Y], b: [-X, -Y] }, { a: [X, -Y], b: [X, Y] }] as Wall[]) {
    const all = SIDE.flatMap(([u, ww]) => (u ? [[-u, ww], [u, ww]] : [[u, ww]])) as [number, number][]
    const groups: P2[] = det ? TOPS.map((t): P2 => [t - H, t]) : [[TOPS[0] - H, TOPS[0]], [TOPS[1] - H, TOPS[2]], [TOPS[3] - H, TOPS[4]]]
    for (const [u, ww] of all) {
      for (const [z0, z1] of [...groups, [SILL8, TOP8]] as P2[]) panel(m.window, w, u - ww / 2, u + ww / 2, z0, z1, 0.05)
      if (det) { for (const [z0] of groups) panel(m.stone, w, u - ww / 2 - 0.05, u + ww / 2 + 0.05, z0 - 0.14, z0, 0.08, 0); panel(m.stone, w, u - ww / 2, u + ww / 2, 28.35, 28.5, 0.1, 0) }
    }
    panel(m.stone, w, -Y, Y, 25.75, 26, 0.14, 0)
    // piers between the top windows, each with a stone cap over the parapet
    for (const u of [-6.35, -3.82, -1.28, 1.28, 3.82, 6.35]) {
      panel(m.brick, w, u - 0.35, u + 0.35, 26, 30.65, 0.12, 0)
      panel(m.stone, w, u - 0.45, u + 0.45, 30.62, 30.9, 0.2, -0.5)
    }
    panel(m.stone, w, -Y + 1, Y - 1, PARAPET - 0.27, PARAPET - 0.12, 0.05, -0.5)
    for (const s of [-1, 1]) {
      const st = (a: number, b: number): P2 => (s > 0 ? [a, b] : [-b, -a])
      const [p0, p1] = st(8.65, Y); panel(m.stone, w, p0, p1, 24.7, 24.95, 0.12, 0) // the lower string course
      for (const [a, b, z] of [[8.65, 9.55, 24.4], [10.85, 11.5, 28.6], [12.8, Y + 0.03, 24.4]]) {
        const [u0, u1] = st(a, b)
        panel(m.stone, w, u0, u1, z, 30.7, 0.14, -0.5)
        panel(m.stone, w, u0 - 0.06, u1 + 0.06, 30.7, 30.98, 0.24, -0.6)
        if (b - a > 0.7) panel(m.brick, w, u0 + 0.22, u1 - 0.22, 26.7, 29.5, 0.18)
      }
      if (det) { const [a, b] = st(11.05, 11.3); panel(m.stone, w, a, b, 24.9, 25.8, 0.12, 0) }
    }
  }

  return writeGlb(ID, [
    { part: m.brick, material: finish('psb-brick', 0xa66a5a) },
    { part: m.stone, material: finish('psb-terracotta', 0xeadfc4) },
    { part: m.window, material: PALETTE.window },
    { part: m.roof, material: PALETTE.roof },
    { part: m.blue, material: finish('psb-blue-tile', 0x4a5fae) },
    { part: m.gold, material: finish('psb-gold-tile', 0xe3c35e) },
  ])
}

for (const det of [false, true]) await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url), build(det))
