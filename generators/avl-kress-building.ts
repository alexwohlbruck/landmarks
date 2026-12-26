/**
 * S. H. Kress Building, 19-21 Patton Avenue, Asheville (E. J. T. Hoffman,
 * 1926-27) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-kress-building.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres; catalog bearing -15.2. The Patton Avenue
 * front faces -y, the long open side +x, College Street +y. Anchor =
 * centroid of OSM way/379485745.
 *
 * What makes it recognisable: a four-storey block, cream terracotta at the
 * Patton Avenue corner and tan brick beyond; bays outlined with strips of
 * orange and blue rosettes; the red "S. H. Kress & Co." band above the shops,
 * a storey lower at College Street; a deep cream cornice and a parapet with a
 * stepped KRESS pediment on each street side.
 *
 * Evidence
 * - Identity: National Register inventory of downtown Asheville, entry 194,
 *   "21 Patton Avenue. Kress Building. 1926-1927", now numbered 19-21:
 *   https://files.nc.gov/historic-preservation/nr/BN0003.pdf
 *   OSM's outline has no name; the Kress Emporium address node (19 Patton
 *   Avenue) and the free-standing east side in lidar, aerial and photos fix it.
 * - Plan: OSM way/379485745, a slight taper; the walls stand 0.45 m inside it
 *   so the cornice ends on the outline. The west side is a party wall.
 * - Heights (measured): USGS 3DEP lidar, NC_Phase5_Buncombe_2017, 0.5 m grid.
 *   y = 0 is College Street (668.5 m NAVD88); Patton Avenue 3.2-3.5, roof
 *   23.1, parapet 24.65, pediments 25.3, stair tower 30.1, other roof houses
 *   26.3-27. The lidar runs 2 m longer than OSM; it is fitted to the outline.
 * - Bays and storeys: photos 1-3 and 5 rectified, scaled to the outline and the
 *   lidar parapet. Sill heights are good to about 0.3 m.
 *
 * Photos (evidence)
 *  1 Kress Building, Asheville, NC (46690380472, 46690380582, 39778041503,
 *    39778042253), Warren LeMay, CC0
 *  2 Kress Emporium, Kress Building - downtown as the sun sets, denise
 *    carbonell, CC BY 2.0
 *  3 Kress Emporium, Asheville (March 2023), DiscoA340, CC BY-SA 4.0
 *  4 Kress Building - Asheville, NC, Upstateherd, CC BY-SA 4.0
 *  5 Kress Building Asheville 3, 4 and 6, Stilfehler, CC BY-SA 4.0
 *  all at https://commons.wikimedia.org/wiki/Category:Kress_Building,_Asheville
 *  - USGS NAIP aerial, public domain (pale roof). No commercial imagery.
 *
 * Simplified: the rosettes are orange diamonds, their blue parts left out; the
 * red band carries no lettering, only the pediments' KRESS in the detail model.
 * Doubts: no photo shows the west wall above the neighbour; it is plain brick.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type P2, type Wall, face, at, plate, rect, prism, span, word, save } from './avl-s-and-w-cafeteria'

/** The walls' corners, 0.45 m inside the outline on the three street sides. */
const SW: P2 = [-8.22, -20.26], SE: P2 = [7.78, -20.78], NE: P2 = [7.28, 20.83], NW: P2 = [-7.76, 21.09]
const S: Wall = { a: SW, b: SE }, E: Wall = { a: SE, b: NE }, N: Wall = { a: NE, b: NW }, W: Wall = { a: NW, b: SW }
/** The four storeys' window sills and heads; the lowest is the shop floor on Patton Avenue. */
const ROWS: P2[] = [[6.4, 8.95], [11, 13.35], [15.4, 17.7], [19.6, 21.6]]
const PAT = 3.2 // Patton Avenue's pavement

function build(det: boolean) {
  const m = { cream: new Part(), brick: new Part(), window: new Part(), red: new Part(), rose: new Part(), grey: new Part() }
  const LS = span(S), LE = span(E), LN = span(N)
  const us = (u: number) => (u * LS) / 15.45, un = (u: number) => (u * LN) / 15.5, ue = (x: number) => ((x - 4.55) * LE) / 37.35
  const split = ue(15.75) // where the terracotta corner ends on the east side

  // ---- the block and its roof
  for (const [w, a, b, p] of [[S, 0, LS, m.cream], [E, 0, split, m.cream], [E, split, LE, m.brick], [N, 0, LN, m.brick], [W, 0, span(W), m.brick]] as [Wall, number, number, Part][])
    rect(p, w, a, b, 0, 22.2, 0)
  for (const w of [S, E, N]) rect(m.cream, w, 0, span(w), 22.2, 23.1, 0)
  rect(m.brick, W, 0, span(W), 22.2, 24.4, 0, -0.35, true)
  face(m.cream, [SW, SE, NE, NW].map(([x, y]) => [x, y, 23.1] as V3), [0, 0, 1])

  // ---- frieze, cornice, parapet and pediments, round the three street sides
  /** A band along a wall, run past the open corners so neighbours meet. */
  const band = (p: Part, w: Wall, z0: number, z1: number, o: number, from = 0, a = 0, b = span(w), back = false) =>
    rect(p, w, a > 0 || w === S ? a : a - o, b < span(w) || w === N ? b : b + o, z0, z1, o, from, back)
  for (const w of [S, E, N]) {
    band(m.cream, w, 22.2, 22.36, 0.1)
    band(m.cream, w, 23, 23.3, 0.2)
    band(m.cream, w, 23.3, 23.62, 0.34)
    band(m.cream, w, 23.62, 23.9, 0.44, -0.4)
    rect(m.cream, w, w === S ? 0 : 0.05, span(w) - (w === N ? 0 : 0.05), 23.1, 24.5, -0.05, -0.4, true)
    if (det) { // dentils
      const n = Math.round(span(w) / 0.55)
      for (let i = 0; i < n; i++) { const u = ((i + 0.3) * span(w)) / n; rect(m.cream, w, u, u + 0.24, 22.8, 23, 0.14, 0) }
      rect(m.cream, w, 0.05, span(w) - 0.05, 24.5, 24.65, 0.02, -0.46, true)
    } else rect(m.cream, w, 0.05, span(w) - 0.05, 24.5, 24.65, -0.03, -0.42, true)
  }
  const pediment = (w: Wall, c: number, h: number) => {
    const o = 0.06, f = -0.48
    for (const s of [-1, 1]) { const a = c + s * h, b = c + s * (h + 0.55); rect(m.cream, w, Math.min(a, b), Math.max(a, b), 23.9, 24.95, 0.03, f + 0.02, true) }
    plate(m.cream, w, [[c - h, 23.9], [c + h, 23.9], [c + h, 25], [c + h * 0.62, 25.12], [c, 25.42], [c - h * 0.62, 25.12], [c - h, 25]], o, f, true)
    if (det) word(m.grey, w, 'KRESS', c, 24.12, 0.68, o, 0.17, 0.12)
    else rect(m.grey, w, c - h * 0.72, c + h * 0.72, 24.25, 24.75, o + 0.03, o + 0.03)
    if (det) for (const s of [-1, 1]) rect(m.cream, w, c + s * (h + 1.2) - 0.25, c + s * (h + 1.2) + 0.25, 24.6, 24.95, 0.05, -0.45, true)
  }
  pediment(S, us(7.72), 1.75); pediment(E, ue(10.15), 1.95); pediment(E, ue(37.8), 1.95); pediment(N, un(7.9), 1.75)
  if (det) for (const [w, u] of [[S, 0.5], [E, 0.55], [E, LE - 0.55], [N, LN - 0.55]] as [Wall, number][]) { // corner urns
    rect(m.cream, w, u - 0.28, u + 0.28, 24.6, 24.9, 0, -0.45, true); rect(m.cream, w, u - 0.16, u + 0.16, 24.9, 25.2, -0.1, -0.35, true)
  }
  const disc = (w: Wall, u: number) => plate(m.rose, w, Array.from({ length: 8 }, (_, i) => [u + 0.2 * Math.cos((i * Math.PI) / 4), 22.6 + 0.2 * Math.sin((i * Math.PI) / 4)] as P2), 0.04)

  // ---- windows: sashes in cream frames
  /** One opening from u0 to u1 holding `n` sash windows. */
  const sashes = (w: Wall, u0: number, u1: number, z0: number, z1: number, n: number, sill = true, gap = 0.16) => {
    rect(m.cream, w, u0 - 0.12, u1 + 0.12, z0 - 0.05, z1 + 0.12, 0.03)
    const b = (u1 - u0 + gap) / n, zm = z0 + (z1 - z0) * 0.5
    for (let i = 0; i < n; i++) {
      const a = u0 + i * b, c = a + b - gap
      if (det) { rect(m.window, w, a, c, z0, zm - 0.04, 0.06); rect(m.window, w, a, c, zm + 0.04, z1, 0.06) } else rect(m.window, w, a, c, z0, z1, 0.06)
    }
    if (sill) rect(m.cream, w, u0 - 0.2, u1 + 0.2, z0 - 0.25, z0 - 0.03, 0.15, 0)
  }
  /** A bay outlined with rosettes: strips at each side and over the head, storeys and spandrels between. */
  const bay = (w: Wall, l: number, r: number, bottom: number, n: number, rows: P2[], brick: boolean, wins: P2[] = [[l + 0.4, r - 0.4]]) => {
    const t = det ? 0.13 : 0.2, top = 22.02, step = det ? 0.52 : 1.05, d = det ? 0.125 : 0.19
    for (const u of [l, r]) rect(m.cream, w, u - t, u + t, bottom, top, 0.09, 0)
    rect(m.cream, w, l + t, r - t, top - 2 * t, top, 0.09, 0)
    const dia = (u: number, z: number) => plate(m.rose, w, [[u - d, z], [u, z - d], [u + d, z], [u, z + d]], 0.115)
    const nz = Math.floor((top - t - bottom - 0.2) / step)
    for (const u of [l, r]) for (let i = 0; i <= nz; i++) dia(u, top - t - i * step)
    const nu = Math.max(2, Math.round((r - l) / step))
    for (let i = 1; i < nu; i++) dia(l + ((r - l) * i) / nu, top - t)
    rows.forEach(([z0, z1], k) => {
      for (const [a, b] of wins) sashes(w, a, b, z0, z1, n, false)
      rect(m.cream, w, l + t, r - t, z0 - 0.27, z0 - 0.05, 0.13, 0) // sill course
      if (k < rows.length - 1) { // spandrel below the next storey
        const s0 = z1 + 0.42, s1 = rows[k + 1][0] - 0.42
        rect(m.cream, w, l + t, r - t, z1 + 0.14, z1 + 0.32, 0.1, 0)
        if (det) for (const [a, b, c, e] of [[l + 0.32, r - 0.32, s0, s0 + 0.07], [l + 0.32, r - 0.32, s1 - 0.07, s1], [l + 0.32, l + 0.39, s0 + 0.07, s1 - 0.07], [r - 0.39, r - 0.32, s0 + 0.07, s1 - 0.07]])
          rect(brick ? m.brick : m.cream, w, a, b, c, e, 0.05, 0)
      }
    })
  }
  const upper = ROWS.slice(1)
  // Patton Avenue: two windows, three, two
  bay(S, us(0.88), us(4.15), 10.9, 2, upper, false)
  bay(S, us(5.22), us(9.95), 10.9, 3, upper, false)
  bay(S, us(11.03), us(14.4), 10.9, 2, upper, false)
  for (const u of [0.42, 4.7, 10.5, 14.95]) disc(S, us(u))
  // the east side: three terracotta bays, three wide brick ones, two narrow
  for (const [l, r] of [[5.5, 8.22], [8.92, 11.62], [12.25, 14.95]]) bay(E, ue(l), ue(r), 10.9, 2, upper, false)
  for (const [a, b] of [[16.1, 20.65], [22.5, 27], [28.8, 33.2]]) for (const [z0, z1] of ROWS) sashes(E, ue(a), ue(b), z0, z1, 4)
  for (const [l, r] of [[35.25, 37.45], [38.15, 40.4]]) bay(E, ue(l), ue(r), 6.05, 2, ROWS, true)
  for (const u of [21.6, 28]) { // the drops between the wide windows
    const c = ue(u)
    for (const s of [-0.38, 0.38]) rect(m.cream, E, c + s - 0.12, c + s + 0.12, 20.6, 21.75, 0.05, 0)
    rect(m.rose, E, c - 0.5, c + 0.5, 21.65, 21.98, 0.08, 0)
  }
  for (const u of [5.05, 8.55, 11.95, 15.3, 21.6, 28, 34.4, 37.8, 41.2]) disc(E, ue(u))
  if (det) for (const u of [21, 27.3, 33.8]) rect(m.brick, E, ue(u) - 0.1, ue(u) + 0.1, 6.2, 22.2, 0.08, 0)
  // College Street: windows apart, together, apart
  bay(N, un(0.95), un(5.08), 6.05, 1, ROWS, true, [[un(1.45), un(2.65)], [un(3.38), un(4.58)]])
  bay(N, un(6.22), un(9.6), 6.05, 2, ROWS, true)
  bay(N, un(10.72), un(14.7), 6.05, 1, ROWS, true, [[un(11.2), un(12.35)], [un(13.07), un(14.22)]])
  for (const u of [0.45, 5.65, 10.15, 15.1]) disc(N, un(u))

  // ---- the red bands, with their diamonds and mouldings
  const store = (w: Wall, a: number, b: number, z: number, L: number, R: number) => { // z = the red's lower edge
    band(m.cream, w, z - 0.3, z - 0.02, 0.16, 0, a, b)
    rect(m.cream, w, a, b, z - 0.02, z + 0.95, 0.06, 0)
    band(m.cream, w, z + 0.95, z + 1.3, 0.2, 0, a, b)
    if (det) for (let u = a + 0.3; u < b - 0.2; u += 0.5) rect(m.rose, w, u - 0.1, u + 0.1, z + 1.04, z + 1.2, 0.22)
    rect(m.red, w, a + 0.2 + L * 0.95, b - 0.2 - R * 0.95, z + 0.06, z + 0.88, 0.1, 0.06)
    for (const [n, from, s] of [[L, a + 0.15, 1], [R, b - 0.15, -1]]) for (let i = 0; i < n; i++) {
      const c = from + s * (0.45 + i * 0.95), dia = (r: number, p: Part, o: number) => plate(p, w, [[c - r * 0.8, z + 0.47], [c, z + 0.47 - r], [c + r * 0.8, z + 0.47], [c, z + 0.47 + r]], o)
      rect(m.rose, w, c - 0.41, c + 0.41, z + 0.06, z + 0.88, 0.1, 0.06)
      dia(0.38, m.cream, 0.13); if (det) dia(0.23, m.grey, 0.15)
    }
  }
  store(S, 0, LS, 9.6, 1, 1); store(E, 0, split, 9.6, 1, 1)
  const ns = ue(33.75) // the College Street end's base starts here
  store(E, ns, LE, 4.75, 2, 2); store(N, 0, LN, 4.75, 1, 1)

  // ---- Patton Avenue's shopfront, turning the corner
  const shop = (w: Wall, a: number, b: number, bars: number, door?: P2) => {
    rect(m.grey, w, a, b, 0, 9.25, 0.03)
    const s = (b - a) / bars, k = det ? 1 : 2
    for (let i = 0; i < bars; i += k) rect(m.window, w, a + i * s + 0.05, Math.min(b, a + (i + k) * s) - 0.05, 7.45, 9.15, 0.06)
    rect(m.grey, w, a, b, 6.95, 7.4, 0.12, 0)
    const parts: P2[] = door ? [[a + 0.08, door[0] - 0.08], [door[1] + 0.08, b - 0.08]] : [[a + 0.08, (a + b) / 2 - 0.05], [(a + b) / 2 + 0.05, b - 0.08]]
    for (const [p, q] of parts) rect(m.window, w, p, q, PAT + 0.9, 6.85, 0.06)
    if (door) {
      rect(m.window, w, door[0], door[1], PAT + 2.75, 6.85, 0.06)
      const c = (door[0] + door[1]) / 2
      for (const [p, q] of [[door[0], c - 0.04], [c + 0.04, door[1]]]) rect(m.window, w, p, q, PAT + 0.35, PAT + 2.6, 0.06)
    }
  }
  shop(S, us(0.45), us(7.05), 9, [us(3.6), us(5.0)]); shop(S, us(7.65), us(14.55), 10, [us(10.65), us(12.4)])
  shop(E, ue(5.5), ue(8.45), 5)
  /** Rusticated cream piers beside the shopfronts. */
  const pier = (w: Wall, a: number, b: number, z0: number, z1: number) => {
    rect(m.cream, w, a, b, z0, z1, 0.08, 0)
    if (det) for (let z = z0 + 0.05; z < z1 - 0.4; z += 0.5) rect(m.cream, w, a < 0 ? a - 0.06 : a + 0.02, b - 0.02, z, z + 0.4, 0.14, 0.08)
  }
  for (const [a, b] of [[0, 0.45], [7.05, 7.65], [14.55, 15.45]]) pier(S, us(a), us(b), 4.1, 9.3)
  pier(E, -0.08, ue(5.5), 4.1, 9.3); pier(E, ue(8.45), ue(8.95), 4.1, 9.3); pier(E, ue(11.55), ue(12.05), 6, 9.3); pier(E, ue(15), split, 6, 9.3)
  for (const [a, b] of [[9.3, 11.1], [12.5, 14.55]]) {
    sashes(E, ue(a), ue(b), 6.4, 8.95, 2)
    if (det) for (const [x, z] of [[a, 5.75], [b, 5.75], [(a + b) / 2, 5.25], [a, 4.75], [b, 4.75]]) rect(m.rose, E, ue(x) - 0.14, ue(x) + 0.14, z - 0.14, z + 0.14, 0.03)
  }
  // granite foot, stepping down with the hill, and the cream basement storey over it
  rect(m.grey, S, 0, us(0.45), 0, 4.1, 0.12, 0); rect(m.grey, S, us(7.05), us(7.65), 0, 4.1, 0.12, 0); rect(m.grey, S, us(14.55), LS, 0, 4.1, 0.12, 0)
  rect(m.grey, E, -0.12, ue(5.5), 0, 4.1, 0.12, 0); rect(m.grey, E, ue(8.45), split, 0, 4.1, 0.1, 0)
  rect(m.grey, E, split, ns, 0, 4, 0.1, 0)
  rect(m.cream, E, split, ns, 4, 5.95, 0.06, 0); rect(m.cream, E, split, ns, 5.95, 6.12, 0.14, 0)
  if (det) for (const [a, b] of [[16, 20.8], [22.4, 27.1], [28.6, 33.3]]) { // its panels, and the barred basement lights
    for (const [p, q] of [[a, (a + b) / 2 - 0.15], [(a + b) / 2 + 0.15, b]]) rect(m.cream, E, ue(p), ue(q), 4.5, 5.6, 0.1, 0.06)
  }
  for (const [a, b] of [[22.7, 24.4], [25, 26.7], [29.2, 32]]) rect(m.window, E, ue(a), ue(b), 2.1, 3.2, 0.15)

  // ---- the College Street base: fluted panels over piers and shop windows
  rect(m.cream, E, ns, LE + 0.05, 0, 4.5, 0.05, 0); rect(m.cream, N, 0, LN, 0, 4.5, 0.05, 0)
  rect(m.grey, E, ns, LE + 0.13, 0, 0.95, 0.12, 0)
  const flute = (w: Wall, a: number, b: number) => {
    rect(m.cream, w, a, b, 3.62, 3.72, 0.12, 0)
    if (det) for (let u = a + 0.08; u < b - 0.1; u += 0.32) rect(m.cream, w, u, u + 0.16, 3.72, 4.32, 0.11, 0.05)
  }
  const e0 = ue(35.2), e1 = ue(40)
  flute(E, e0, e1)
  for (const [a, b] of [[ns, e0 - 0.1], [e1 + 0.1, LE + 0.12]]) rect(m.cream, E, a, b, 0.95, 4.45, 0.12, 0)
  rect(m.window, E, e0 + 0.35, e0 + 1.6, 1.75, 2.9, 0.1)
  rect(m.grey, E, e0 + 2.1, e1 - 0.2, 0.95, 3.5, 0.09); rect(m.window, E, e0 + 2.2, (e0 + 1.9 + e1) / 2 - 0.04, 1.05, 3.4, 0.12); rect(m.window, E, (e0 + 1.9 + e1) / 2 + 0.04, e1 - 0.3, 1.05, 3.4, 0.12)
  for (const [a, b] of [[1.6, 6.75], [7.35, 10.1], [10.65, 14.85]]) flute(N, un(a), un(b))
  for (const [a, b] of [[0, 1.5], [6.8, 7.3], [10.15, 10.6], [14.95, 15.5]]) rect(m.cream, N, un(a), un(b), 0.9, 4.45, 0.12, 0)
  for (const [a, b] of [[0, 2.4], [6.8, 7.3], [10.15, 10.6], [12.35, 13.7], [14.8, 15.5]]) rect(m.grey, N, un(a), un(b), 0, 0.9, 0.13, 0)
  for (const [a, b, low, n] of [[2.65, 4.65, 0.15, 2], [4.85, 6.75, 0.4, 1], [7.35, 9.4, 0.15, 2], [10.65, 12.3, 0.4, 1]]) { // doors and shop windows
    rect(m.grey, N, un(a), un(b), 0, 3.5, 0.08)
    const w = (un(b) - un(a) - 0.1) / n
    for (let i = 0; i < n; i++) rect(m.window, N, un(a) + 0.1 + i * w, un(a) + (i + 1) * w, low + 0.1, n > 1 ? 2.55 : 3.4, 0.11)
    if (n > 1) rect(m.window, N, un(a) + 0.1, un(b) - 0.1, 2.65, 3.4, 0.11)
  }
  rect(m.brick, N, un(13.75), un(14.75), 0.15, 3.2, 0.09)

  // ---- roof houses, from the lidar
  const house = (x0: number, x1: number, y0: number, y1: number, z: number, p: Part) => {
    prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 23, z, m.cream)
    if (det) for (const [a, b] of [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]] as [P2, P2][]) rect(m.cream, { a, b }, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), z - 0.18, z + 0.08, 0.08, -0.12, true)
  }
  house(-7.4, -3.1, 10.4, 20.4, 26.35, m.brick)
  house(-7.1, -3.7, 14.9, 19.4, 30.1, m.brick)
  house(-4.9, 0.6, -2.3, 5.1, 27, m.cream)
  house(-7.6, -4.4, -16.5, -7.8, 26.7, m.brick)
  house(5.35, 6.5, 17.6, 18.9, 26.6, m.brick)
  return m
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save('avl-kress-building', 'S. H. Kress Building', det, [
    { part: m.cream, material: finish('kress-terracotta', 0xf4ecda) },
    { part: m.brick, material: finish('kress-brick', 0xe3ca9c) },
    { part: m.window, material: PALETTE.window },
    { part: m.red, material: finish('kress-red', 0xc4514c) },
    { part: m.rose, material: finish('kress-rosette', 0xcf8258) },
    { part: m.grey, material: finish('kress-granite', 0x7f8387) },
  ], { anchor: [35.5950884, -82.5528524], bearing: -15.2, height: 30.1 })
}
