/**
 * Kimpton Hotel Arras (The Arras), 7 Patton Avenue, Asheville — original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-hotel-arras.ts   (writes the low and the detail GLB)
 *
 * The 1965 Northwestern Bank, later BB&T, tower, stripped to its frame and
 * reclad as an Art Deco hotel and condominium block that opened in 2019. Only
 * the present facade is modelled.
 *
 * Map frame: x, y, z up, metres; catalog bearing 347.77. +x is Pack Square,
 * -y is Patton Avenue. Anchor = centroid of OSM way/379472906.
 *
 * What makes it recognisable: green glass upper floors with white floor lines,
 * notched corner blocks of tan panels under a dark band, a pale stone base,
 * and pale piers running up the middle of every side into a stepped crown of
 * pointed ovals, floodlit at night.
 *
 * Evidence
 * - OSM way/379472906 for the plan's position. Its outline is 32.6 m wide, but
 *   the east 7 m is the street terrace: three cameras solved from photos give
 *   a tower 24.3 to 26.0 m wide, and the 2017 lidar 24.8 m. The tower stands
 *   on the outline's west, north and south edges.
 * - Lidar NC_Phase5_Buncombe_2017, 0.5 m grid, flown BEFORE the recladding:
 *   old roof 71.4, old parapet 72.7 over y = 0. It is used for the frame only.
 * - Heights of the new facade: scaled from the telephoto elevation (Asheville
 *   North Carolina Skyline) on the tower's 41 m side, tied to the lidar street
 *   by the solved cameras (about +-1 m). The new glass ends at 72.3, at the old
 *   parapet, which confirms them.
 * - Published: 228 ft (69.5 m), Skyscraper Center. That is the old parapet over
 *   the street; the crown measured here stands about 6 m higher.
 * - y = 0 is the ground at the north-west corner; Pack Square is 4.6 m up.
 *
 * Photos (all evidence)
 *  - The Arras, Asheville (March 2023) .. 13, DiscoA340, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/Category:The_Arras,_Asheville
 *  - The Arras.jpg, LittleT889, CC BY-SA 4.0 (north and east sides)
 *    https://commons.wikimedia.org/wiki/File:The_Arras.jpg
 *  - Moonlightmakers Bus 2022 Asheville NC, anoldent, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Moonlightmakers_Bus_2022_Asheville_NC.jpg
 *  - Asheville North Carolina Skyline July 2023, Asheville Photography, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Asheville_North_Carolina_Skyline_July_2023.jpg
 *  - Old BB&T Building, Asheville, NC (32869275498, 45829077065, 46019898304),
 *    Warren LeMay, CC0: the west side, in January 2019 with the new cladding
 *    going on.
 *  - USGS NAIP aerial, public domain. No commercial imagery.
 *
 * Doubts: the finished west side is not photographed; its bays are from the
 * construction photos and its colours from the other sides. The roof inside the
 * crown is estimated from the aerial. At night the flats' glass is `glass`, which
 * stays dark as photographed; the hotel floors glow. Wall lights, railing and
 * the small blade sign are left out.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'

const ID = 'avl-hotel-arras'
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
function box(p: Part, [x0, x1, y0, y1]: R4, z0: number, z1: number, c = 0, bottom = false) {
  const ring = (i: number, z: number): V3[] => [[x0 + i, y0 + i, z], [x1 - i, y0 + i, z], [x1 - i, y1 - i, z], [x0 + i, y1 - i, z]]
  p.loft(c ? [ring(0, z0), ring(0, z1 - c), ring(c, z1)] : [ring(0, z0), ring(0, z1)])
  p.cap(ring(c, z1), true)
  if (bottom) p.cap(ring(0, z0), false)
}
/** A wall from a to b, its outside on the right of a->b. */
type Wall = { a: P2; b: P2 }
const span = (w: Wall) => Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1])
const on = (w: Wall) => {
  const L = span(w), ex = (w.b[0] - w.a[0]) / L, ey = (w.b[1] - w.a[1]) / L
  return { ex, ey, at: (u: number, z: number, o: number): V3 => [w.a[0] + ex * u + ey * o, w.a[1] + ey * u - ex * o, z] }
}
/** A panel u0..u1, z0..z1 standing `d` proud of the wall, with sides back to `from` when it is thick. */
function panel(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, from = d) {
  const { ex, ey, at } = on(w)
  face(p, [at(u0, z0, d), at(u1, z0, d), at(u1, z1, d), at(u0, z1, d)], [ey, -ex, 0])
  if (d - from < 0.02) return
  face(p, [at(u0, z0, from), at(u0, z0, d), at(u0, z1, d), at(u0, z1, from)], [-ex, -ey, 0])
  face(p, [at(u1, z0, from), at(u1, z0, d), at(u1, z1, d), at(u1, z1, from)], [ex, ey, 0])
  face(p, [at(u0, z1, from), at(u1, z1, from), at(u1, z1, d), at(u0, z1, d)], [0, 0, 1])
  face(p, [at(u0, z0, from), at(u1, z0, from), at(u1, z0, d), at(u0, z0, d)], [0, 0, -1])
}
/** A flat bar of width `t` along a polyline of [u, z] points, `d` proud of the wall. */
function ribbon(p: Part, w: Wall, pts: P2[], t: number, d: number) {
  const { ex, ey, at } = on(w), side: [V3, V3][] = pts.map((q, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const nu = (-(b[1] - a[1]) / l) * (t / 2), nz = ((b[0] - a[0]) / l) * (t / 2)
    return [at(q[0] + nu, q[1] + nz, d), at(q[0] - nu, q[1] - nz, d)]
  })
  for (let i = 1; i < side.length; i++) face(p, [side[i - 1][0], side[i - 1][1], side[i][1], side[i][0]], [ey, -ex, 0])
}

const X0 = -16.3, X1 = 9.1, Y0 = -20.5, Y1 = 20.4
const BASE = 18.4, BAND = 40.2, GLASS = 72.3, PARAPET = 75.4, SIDE = 78.1, TOP = 80, FLOOR = 3.58
const STREET = 4.6
const DEEP = 0.5 // how far the glass sits behind the outline

/** The bays of one side, from its left corner: a wing, then piers and glass, mirrored. */
type Side = { w: Wall; wing: number; windows: number[]; pier: number; slot: number; centre: number; name: 'e' | 's' | 'w' | 'n' }
const LONG = { wing: 11.9, windows: [1.55, 5.45, 9.2], pier: 1.6, slot: 2.4, centre: 5.7 }
const SHORT = { wing: 8, windows: [1.6, 5.2], pier: 1.8, slot: 0, centre: 5.8 }
const SIDES: Side[] = [
  { name: 'e', w: { a: [X1, Y0], b: [X1, Y1] }, ...LONG },
  { name: 's', w: { a: [X0, Y0], b: [X1, Y0] }, ...SHORT },
  { name: 'w', w: { a: [X0, Y1], b: [X0, Y0] }, ...LONG },
  { name: 'n', w: { a: [X1, Y1], b: [X0, Y1] }, ...SHORT },
]
const inset = (d: number): R4 => [X0 + d, X1 - d, Y0 + d, Y1 - d]

function build(det: boolean) {
  const m = { stone: new Part(), tan: new Part(), dark: new Part(), white: new Part(), window: new Part(), glass: new Part() }

  box(m.stone, inset(0), 0, BASE, 0.3)
  box(m.white, inset(DEEP), BASE - 0.4, GLASS + 0.4)
  // corner blocks: tan panels below the dark band, the tan parapet on top
  for (const sx of [0, 1]) for (const sy of [0, 1]) {
    const corner = (d: number, back = 0): R4 => [sx ? X1 - SHORT.wing + back : X0 + d, sx ? X1 - d : X0 + SHORT.wing - back, sy ? Y1 - LONG.wing + back : Y0 + d, sy ? Y1 - d : Y0 + LONG.wing - back]
    box(m.tan, corner(0.15), BASE - 0.3, BAND - 0.7)
    box(m.dark, corner(0), BAND - 0.8, BAND, 0.15, true)
    box(m.tan, corner(0.35), GLASS, PARAPET, 0.25, true)
  }
  // the white screen wall behind the parapet, and what stands on the roof inside it
  box(m.white, inset(2.7), GLASS, 77.3, 0.2)
  box(m.white, [-9, 1.5, -6, 5.5], 77, 78.6, 0.2)

  for (const s of SIDES) {
    const L = span(s.w), mid = L / 2, half = s.centre / 2, long = s.slot > 0
    /** Both mirror images of a strip. */
    const both = (u0: number, u1: number, f: (a: number, b: number, k: number) => void) => { f(u0, u1, 0); f(L - u1, L - u0, 1) }
    const inner = mid - half - s.pier // the centre pier's outer edge
    const slot0 = inner - s.slot

    // ---- the upper floors: nine storeys of glass
    const rows = det ? 9 : 3, n = 9 / rows
    for (let r = 0; r < rows; r++) {
      const z1 = GLASS - r * n * FLOOR, z0 = z1 - n * FLOOR + 0.78
      both(DEEP + 0.25, s.wing, (a, b) => {
        panel(m.glass, s.w, a, b, z0, z1, 0.05 - DEEP)
        for (const f of det ? [0.25, 0.5, 0.75] : long ? [1 / 3, 2 / 3] : [0.5]) { const u = a + (b - a) * f, t = det ? 0.07 : 0.13; panel(m.white, s.w, u - t, u + t, z0, z1, 0.12 - DEEP) }
      })
    }
    // ---- the middle bays: glass from the stone base to the crown
    const all = det ? 15 : 5, k = 15 / all
    for (let r = 0; r < all; r++) {
      const z1 = GLASS - r * k * FLOOR, z0 = Math.max(BASE + 0.35, z1 - k * FLOOR + 0.78)
      const pane = z1 > BAND ? m.glass : m.window
      panel(pane, s.w, mid - half, mid + half, z0, z1, 0.05 - DEEP)
      const bars = det && r < 2 ? [-1, 1].map((i) => (i * s.centre) / 6) : det ? [-s.centre / 4, 0, s.centre / 4] : []
      for (const o of bars) panel(m.white, s.w, mid + o - (r < 2 ? 0.16 : 0.06), mid + o + (r < 2 ? 0.16 : 0.06), z0, z1, 0.14 - DEEP)
      if (long) both(slot0, inner, (a, b) => {
        panel(pane, s.w, a, b, z0, z1, 0.05 - DEEP)
        if (det) panel(m.white, s.w, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, z0, z1, 0.12 - DEEP)
      })
    }

    // ---- the tan wings: a window a storey, and two storeys under the dark frame
    for (const u of s.windows) both(u, u + 2.5, (a, b) => {
      const tall: P2[] = det ? [[36.9, 39.3], [33.1, 36.2]] : [[33.1, 39.3]]
      const low: P2[] = det ? [[29.3, 32], [25.7, 28.3], [22.1, 24.7], [18.75, 21.2]] : [[25.7, 32], [18.75, 24.7]]
      for (const [z0, z1] of [...tall, ...low]) {
        panel(m.window, s.w, a, b, z0, z1, -0.1)
        if (!det) continue
        panel(m.white, s.w, (a + b) / 2 - 0.06, (a + b) / 2 + 0.06, z0, z1, -0.05)
        panel(m.white, s.w, a, b, z0 + 0.65, z0 + 0.75, -0.05)
      }
      if (det) for (const [z0] of low.slice(0, 3)) panel(m.tan, s.w, a - 0.15, b + 0.15, z0 - 0.4, z0 - 0.1, 0.02, -0.15)
    })
    // dark strips that hang from the band between the windows
    const strips = [s.windows[0] - 0.75, ...s.windows.slice(1).map((u, i) => (u + s.windows[i] + 2.5) / 2)]
    for (const u of strips) both(u - 0.35, u + 0.35, (a, b) => panel(m.dark, s.w, a, b, 32.6, BAND - 0.5, 0.08, -0.15))

    // ---- piers, in lengths so the floodlighting can fall off up them
    const pier = (u0: number, u1: number, top: number, back: number) => {
      const cuts = [BASE - 0.2, 25, 36.2, 43, 50, 58, 66, GLASS]
      for (let i = 1; i < cuts.length; i++) {
        const { ex, ey, at } = on(s.w), z0 = cuts[i - 1], z1 = cuts[i]
        face(m.stone, [at(u0, z0, 0.25), at(u1, z0, 0.25), at(u1, z1, 0.25), at(u0, z1, 0.25)], [ey, -ex, 0])
        face(m.stone, [at(u0, z0, -DEEP), at(u0, z0, 0.25), at(u0, z1, 0.25), at(u0, z1, -DEEP)], [-ex, -ey, 0])
        face(m.stone, [at(u1, z0, -DEEP), at(u1, z0, 0.25), at(u1, z1, 0.25), at(u1, z1, -DEEP)], [ex, ey, 0])
      }
      panel(m.stone, s.w, u0, u1, GLASS, top, 0.25, back)
      const { at } = on(s.w) // the back of the pier, over the roof
      face(m.stone, [at(u0, GLASS, back), at(u1, GLASS, back), at(u1, top, back), at(u0, top, back)], [-on(s.w).ey, on(s.w).ex, 0])
    }
    both(inner, inner + s.pier, (a, b) => {
      pier(a, b, TOP, -3.4)
      panel(m.dark, s.w, (a + b) / 2 - 0.4, (a + b) / 2 + 0.4, BASE - 2.6, 36.3, 0.5, -0.05)
    })
    if (long) both(slot0 - s.pier, slot0, (a, b) => pier(a, b, SIDE, -2.4))

    // ---- the crown: pointed ovals between the centre piers, fins beside them
    const crown = (a: number, b: number, z1: number, back: number) => {
      panel(m.stone, s.w, a, b, GLASS - 0.05, z1, -0.25, back)
      const { ex, ey, at } = on(s.w)
      face(m.stone, [at(a, GLASS, back), at(b, GLASS, back), at(b, z1, back), at(a, z1, back)], [-ey, ex, 0])
      panel(m.white, s.w, a, b, GLASS + 0.1, GLASS + 0.7, 0.05, -0.25)
      panel(m.white, s.w, a, b, z1 - 0.6, z1 + 0.05, 0.05, -0.25)
    }
    crown(mid - half, mid + half, 79.4, -3.4)
    const cell = s.centre / 3, zc = 76, h = 2.75, seg = det ? 12 : 8
    for (let i = 0; i < 3; i++) for (const side of [-1, 1]) {
      const c = mid - half + cell * (i + 0.5), pts: P2[] = []
      for (let j = 0; j <= seg; j++) { const t = -1 + (2 * j) / seg; pts.push([c + side * (cell / 2 - 0.12) * Math.cos((t * Math.PI) / 2) , zc + t * h]) }
      ribbon(m.white, s.w, pts, 0.3, -0.12)
    }
    for (const o of [-0.5, 0.5]) panel(m.white, s.w, mid + o * cell - 0.13, mid + o * cell + 0.13, GLASS + 0.7, 78.8, 0.05, -0.25)
    if (long) both(slot0, inner, (a, b) => {
      crown(a, b, 77.3, -2.4)
      const f = det ? 5 : 3
      for (let i = 0; i < f; i++) { const u = a + ((b - a) * (i + 0.5)) / f; panel(m.white, s.w, u - 0.13, u + 0.13, GLASS + 0.7, 77, 0.05, -0.25) }
    })
    // the tan parapet's white strips and its leaf pattern
    const strip = long ? 4 : 3, step = (s.wing - 0.6) / strip
    both(0.35, s.wing - 0.25, (a, b, k) => {
      for (let i = 0; i <= strip; i++) if (det || i % 2 === 0) {
        const u = k ? b - i * step : a + i * step
        const c = Math.min(b - 0.15, Math.max(a + 0.15, u))
        panel(m.white, s.w, c - 0.12, c + 0.12, GLASS, PARAPET + 0.25, -0.15, -0.6)
        panel(m.white, { a: s.w.b, b: s.w.a }, L - c - 0.12, L - c + 0.12, PARAPET - 0.25, PARAPET + 0.25, 0.6) // seen over the roof
      }
      if (det) for (let i = 0; i < strip; i++) for (let j = 0; j < 4; j++) {
        const u = a + i * step + 0.25, z = GLASS + 0.35 + j * 0.62, w = (step - 0.5) / 2
        const { at } = on(s.w), y = i % 2 ? 1 : -1
        for (const q of [0, 1]) { // raised ribs, meeting in the middle of each panel
          const za = q ? z + 0.5 : z, zb = q ? z : z + 0.5, u0 = u + q * w, flip = y > 0 ? 0 : 0.5
          const za1 = flip ? z + 0.5 - (za - z) : za, zb1 = flip ? z + 0.5 - (zb - z) : zb
          const A = at(u0, za1, -0.33), B = at(u0 + w, zb1, -0.33), C = at(u0 + w, zb1 + 0.22, -0.18), D = at(u0, za1 + 0.22, -0.18)
          face(m.tan, [A, B, C, D], [on(s.w).ey, -on(s.w).ex, 0])
          face(m.tan, [D, C, at(u0 + w, zb1 + 0.24, -0.34), at(u0, za1 + 0.24, -0.34)], [0, 0, 1])
        }
      }
    })

    // ---- the stone base: two-storey windows over a glass canopy, shopfronts under it
    const CANOPY = 10.4, foot = s.name === 'n' ? 3.4 : 5
    const opening = (a: number, b: number, fan: boolean) => {
      panel(m.window, s.w, a, b, 10.9, 17.1, 0.05)
      panel(m.window, s.w, a, b, foot, 9.5, 0.05)
      if (!det) { if (fan) for (const o of [-1, 1]) ribbon(m.white, s.w, [[0.04, 11], [0.1, 14], [0.24, 16], [0.45, 17]].map(([f, z]): P2 => [(a + b) / 2 + o * f * (b - a), z]), 0.3, 0.1); return }
      panel(m.white, s.w, a, b, 14.3, 14.6, 0.1)
      const g = (b - a) / 2, c = (a + b) / 2
      if (fan) for (const o of [-1, 1]) { // the metal fans: arcs opening out of the sill
        for (const [r, z] of [[0.96, 17.1], [0.62, 15.2], [0.3, 14.2]] as P2[]) {
          const pts: P2[] = []
          for (let j = 0; j <= 6; j++) { const t = j / 6; pts.push([c + o * g * (0.05 + (r - 0.05) * t * t), 10.95 + (z - 10.95) * Math.sin((t * Math.PI) / 2) ** 0.8]) }
          ribbon(m.white, s.w, pts, 0.16, 0.15)
        }
        ribbon(m.dark, s.w, [[c + o * g * 0.95, 11.6], [c + o * g * 0.75, 13.2], [c, 15]], 0.16, 0.18)
      } else panel(m.white, s.w, c - 0.06, c + 0.06, 10.9, 17.1, 0.1)
      panel(m.white, s.w, a, b, 7.9, 8.05, 0.1)
      panel(m.white, s.w, c - 0.06, c + 0.06, foot, 9.5, 0.1)
    }
    s.windows.forEach((u, i) => both(u, u + 2.5, (a, b) => opening(a, b, s.name === 'n' || (s.name !== 'w' && i === s.windows.length - 1))))
    if (long) both(slot0 + 0.1, inner - 0.1, (a, b) => opening(a, b, s.name === 'e'))
    opening(mid - half + 0.2, mid + half - 0.2, s.name === 'e')
    if (s.name === 'e') { // the hotel entrance from Pack Square
      panel(m.stone, s.w, mid - 2.1, mid + 2.1, STREET - 0.6, STREET + 3.3, 0.3, 0)
      panel(m.window, s.w, mid - 1.8, mid + 1.8, STREET - 0.6, STREET + 2.9, 0.35)
      if (det) for (const o of [-0.9, 0, 0.9]) panel(m.dark, s.w, mid + o - 0.05, mid + o + 0.05, STREET - 0.6, STREET + 2.9, 0.4)
    }
    if (det) panel(m.stone, s.w, 0.05, L - 0.05, 9.65, 10, 0.14, 0)
    const canopy = (a: number, b: number) => {
      panel(m.dark, s.w, a, b, CANOPY, CANOPY + 0.3, 2.1, 0)
      if (!det) return
      const c = Math.round((b - a) / 4)
      for (let i = 0; i <= c; i++) { // the hangers
        const u = a + 0.3 + ((b - a - 0.6) * i) / c, { ex, ey, at } = on(s.w), t = 0.07
        panel(m.dark, s.w, u - 0.22, u + 0.22, 12.9, 14.1, 0.2, 0)
        const p0 = at(u, 13.5, 0.15), p1 = at(u, CANOPY + 0.3, 1.9)
        for (const o of [-t, t]) {
          const q = [p0, p1].map((p): V3 => [p[0] + ex * o, p[1] + ey * o, p[2]])
          face(m.dark, [q[0], q[1], [q[1][0], q[1][1], q[1][2] + 0.14], [q[0][0], q[0][1], q[0][2] + 0.14]], [ex * o, ey * o, 0])
        }
        const top = [-t, t].map((o) => [p0, p1].map((p): V3 => [p[0] + ex * o, p[1] + ey * o, p[2] + 0.14]))
        face(m.dark, [top[0][0], top[0][1], top[1][1], top[1][0]], [ey, -ex, 1])
      }
    }
    if (long) { canopy(0.6, s.wing - 0.4); canopy(s.wing + 0.4, L - s.wing - 0.4); canopy(L - s.wing + 0.4, L - 0.6) }
    else both(0.6, inner - 0.2, canopy)
  }

  // ---- night: spotlights at the piers' feet and over the dark strips, a lit cornice
  const long = (p: V3) => Math.min(Math.abs(p[0] - X0), Math.abs(p[0] - X1)) < 0.6
  const up = (n: V3) => (n[2] > 0.5 ? 0.1 : 1)
  const stone = (p: V3, n: V3) => {
    if (p[2] < BASE) return 0
    const along = long(p) ? Math.abs(p[1] - (Y0 + Y1) / 2) : Math.abs(p[0] - (X0 + X1) / 2)
    const from = along < 4.9 ? 36.2 : BASE - 0.2
    if (p[2] < from - 0.1) return 0
    if (p[2] > GLASS + 1) return 0.8 * up(n)
    return Math.max(0.35, 1 - (p[2] - from) / 45) * up(n)
  }
  const crownLight = (p: V3, n: V3) => (p[2] < GLASS - 0.1 ? 0 : Math.max(0.25, 0.9 - (p[2] - GLASS) / 9) * up(n))
  const inside = (p: V3) => p[0] > X0 + 2.4 && p[0] < X1 - 2.4 && p[1] > Y0 + 2.4 && p[1] < Y1 - 2.4
  return writeGlb(ID, [
    { part: m.stone, material: { ...finish('arras-stone', 0xece3d6), floodlight: stone } },
    { part: m.tan, material: { ...finish('arras-tan', 0xd0bea8), floodlight: crownLight } },
    { part: m.dark, material: finish('arras-bronze', 0x6b6462) },
    { part: m.white, material: { ...finish('arras-white', 0xd8dedf), floodlight: (p, n) => (inside(p) || p[2] < GLASS + 0.09 ? 0 : crownLight(p, n)) } },
    { part: m.window, material: windowVariant(2, 0x6f9f97) },
    // the flats' glass, all but dark in every night photo, so the lit piers read
    { part: m.glass, material: finish('glass', 0x6f9f97, 0.35) },
  ])
}

for (const det of [false, true]) await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url), build(det))
