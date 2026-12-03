/**
 * Edifício Martinelli (Giuseppe Martinelli; Vilmos Fillinger, 1924–1934),
 * Avenida São João 35, Centro, São Paulo: original procedural geometry,
 * CC0-1.0, no textures.
 *   bun generators/sao-paulo-martinelli.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground
 * under the footprint. Anchor = OSM way/191607150's Nominatim centre,
 * lng -46.6352373, lat -23.5455242. Bearing 0: the plan is the OSM ring,
 * turned into metres about the anchor.
 *
 * Identity, in order: the great salmon-pink block, the first skyscraper in
 * São Paulo, its wings standing apart over deep light courts so that from
 * the street it reads as a row of towers; the vertical rhythm of window
 * bays between pink piers; the heavy rusticated base under a cornice; each
 * tower's crown: a bracketed red cornice, a pale attic with round-headed
 * windows, a steep slate mansard with dormers and oval oculi, and a flat
 * top inside a balustrade with obelisk finials; the stepped rooftop
 * villa (the "palacete" Martinelli built for his family) standing over the
 * middle.
 *
 * Evidence
 *  - Plan: OSM way/191607150 (building=yes, height 87.2, levels 30), every
 *    node: a long block with three wings on the south-west over light
 *    courts and shallow light wells on the north-east.
 *  - Heights: 105 m and 30 storeys (pt.wikipedia "Edifício Martinelli",
 *    "telhado 105 m"; 1934); OSM 87.2. Read here as: the main cornice at
 *    76 m (the red band), the towers' pavilion roofs to 87 m (OSM's
 *    87.2), the villa's belvedere to 105 m. Storey heights and the
 *    base cornice (8 storeys, 24 m) from m5, m18 and m24.
 *  - The map's terrain here is Mapterhorn z12 only (z13–z15 404) and
 *    rises about 20 m from the west end (the Anhangabaú side) to the east
 *    (Rua São Bento). y = 0 is the lowest ground; every height above is
 *    taken over the ground at the block's middle, which the terrain puts
 *    13 m above the west end (estimated), so the base is taller on the
 *    west, as the real building is over the valley.
 *  - The crowns: m9 (close-up of two towers and the villa) shows each
 *    tower's crown as it is: over the shaft's bracketed cornice a pale
 *    attic of two storeys with round-headed windows, a balustraded walk on
 *    the cornice, a red cornice, a steep slate mansard with a dormer a bay
 *    (under small pediments) and an oval oculus over each, then a red
 *    cornice and a flat top inside a balustrade with obelisk finials at the
 *    corners and between. The old model's hipped pavilion roofs were wrong
 *    (they read so only from the street, m24, m5). m75 shows the finials
 *    close up: obelisks on square pedestals. Heights: the attic 77.6–82.8,
 *    the mansard to 87.8, the coping at 88.5 (OSM's 87.2 is the towers'
 *    roof); measured on m9 and m24 in storeys.
 *  - The villa (m9): pale stepped storeys over the middle wing, each under
 *    a red cornice and a balustrade, and a belvedere with its own
 *    balustrade and finials to 105 m. Its plan is estimated (no aerial
 *    photo was found): 18 × 12 m and 14 × 6 m tiers and a 5.2 m belvedere
 *    in the middle of the block, turned with it.
 *  - The windows: m24 and m5 show a punched window a bay and a storey
 *    (3.25 m) on the shaft, taller ones (3.4 m storeys) on the seven base
 *    storeys, under a balcony course two storeys below the base cornice.
 *    The detail model draws every one, with the base's rustication as a
 *    proud course a storey; the low model groups them two storeys a
 *    panel. The base's windows run down to the street on every side, so
 *    the valley (west) end shows its lower storeys; the street storey has
 *    a tall dark shopfront or door a bay (m5, m18).
 *  - Rework 3 (the detail bar), from m-marbraga, m-agent, m-ofsp and m9:
 *    the rusticated quoins at every outer corner of the shaft (both
 *    models; the detail one adds the long-and-short blocks); the console
 *    stage, the shaft's last two storeys, under a string course with the
 *    big scroll brackets one a pier (detail); the balustrade round the
 *    base cornice's walk (a parapet in the low model, a rail on posts in
 *    the detail one, m-marbraga, m18); the attic's pilasters between the
 *    arched windows (detail, m9); the villa's colonnade of square piers
 *    carrying a balcony on its long sides (m75, m-k2, m9). The low model's
 *    balustrades became solid parapets, its railings and baluster rows
 *    moved to the detail model, and the detail balustrades' posts went
 *    from 0.6 to 1.2 m apart (a rail on posts, not every baluster).
 *  - Colour: the salmon pink of m24 and m5 (restored 2010s), pulled to the
 *    palette's lightness, #e6bcaa; the paler attic storeys #f1dccf (m24,
 *    m30); the cornice red #b86a55 (m30); the
 *    mansard slate grey #6e737b (m9, m30).
 *  - Photos (EVIDENCE):
 *    - m5 Mauro Cateb, "Edifício Martinelli - A.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Martinelli_-_A.jpg
 *    - m9 Diego Torres Silvestre from Sao Paulo, Brazil, "Martinelli Building (6965657403).jpg",
 *      CC BY 2.0. https://commons.wikimedia.org/wiki/File:Martinelli_Building_(6965657403).jpg
 *    - m18 "MARCO AURELIO ESPARZ…" (Panoramio), "Edifício Martinelli 05.jpg",
 *      CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Martinelli_05.jpg
 *    - m24 Wilfredor, "Edifício Martinelli, São Paulo (0001 103).jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Martinelli,_S%C3%A3o_Paulo_(0001_103).jpg
 *    - m30 Wilfredor, "Upper floors of the Edifício Martinelli, São
 *      Paulo.jpg", CC0. https://commons.wikimedia.org/wiki/File:Upper_floors_of_the_Edif%C3%ADcio_Martinelli,_S%C3%A3o_Paulo.jpg
 *    - m75 Wilfredor, "Martinelli building Terrace, São Paulo downtown,
 *      Brazil.jpg", CC BY-SA 4.0 (the finials).
 *      https://commons.wikimedia.org/wiki/File:Martinelli_building_Terrace,_S%C3%A3o_Paulo_downtown,_Brazil.jpg
 *    - m33 Werner Haberkorn / Fotolabor (Museu Paulista), "Prédio Martinelli
 *      e Banco do Estado", 1940s, public domain — the massing from the
 *      Anhangabaú. https://commons.wikimedia.org/wiki/File:Werner_Haberkorn_-_Pr%C3%A9dio_Martinelli_e_Banco_do_Estado_-_S%C3%A3o_Paulo_Fotolabor_1041.jpg
 *    - m-marbraga marbraga, "Martinelli Building.jpg", CC BY 2.0 (the quoins,
 *      the console stage, the base balustrade).
 *      https://commons.wikimedia.org/wiki/File:Martinelli_Building.jpg
 *    - m-agent Agent010, "Edifício Martinelli1.jpg", CC BY 4.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Martinelli1.jpg
 *    - m-ofsp Wilfredor, "Martinelli Building of Sao Paulo, Brazil.jpg", CC0
 *      (the shaft's corners and windows). https://commons.wikimedia.org/wiki/File:Martinelli_Building_of_Sao_Paulo,_Brazil.jpg
 *    - m-k2 Monica Kaneko, "Edifício Martinelli (4857466797).jpg", CC BY-SA
 *      2.0 (the villa's colonnade and balcony).
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_Martinelli_(4857466797).jpg
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Levels of detail: the low model (under 5,000 triangles) and a detail
 * model (models/sao-paulo-martinelli.detail.glb, from zoom 16).
 *
 * Invented or simplified: balustrades are solid parapets in the low model
 * and a rail on posts 1.2 m apart in the detail one; the dormers'
 * pediments are plain triangles; the brackets are plain blocks; the
 * window surrounds, sills and hoods, the console carving, the oculi's
 * cartouches and the clock (a street clock in the square, not on the
 * building) are left out (too fine for either model). The villa's
 * colonnade is drawn on its two long sides only; its pier count is
 * estimated. Doubts: the villa's plan and position; the crowns' storey
 * heights; the absolute heights on the coarse, steep terrain.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, at, capPoly, ccw, cornice, ledge, offset, wall } from './atl-flatiron-building'
import { gridGround, writeLod } from './sao-paulo-copan'

const ID = 'sao-paulo-martinelli'
const NAME = 'Edifício Martinelli'
const ANCHOR = { lng: -46.6352373, lat: -23.5455242 }

/** OSM way/191607150 in metres about the anchor. */
const OSM: XY[] = [
  [-12.49, 24.90], [-15.56, 20.00], [-13.43, 18.67], [-10.48, 16.85], [-8.42, 15.56], [-5.24, 20.66], [-3.34,
  19.55], [-1.29, 18.35], [1.18, 16.91], [3.38, 15.63], [0.29, 10.71], [3.01, 9.01], [5.19, 7.65], [7.56,
  6.18], [10.77, 11.32], [14.08, 9.38], [16.77, 7.82], [19.14, 6.42], [15.81, 1.08], [18.21, -0.41], [20.66,
  -1.93], [22.91, -3.34], [26.37, 2.21], [29.47, 0.40], [35.72, -3.25], [36.25, -6.21], [33.73, -11.07],
  [29.47, -19.27], [25.74, -26.47], [23.51, -30.76], [11.01, -24.00], [15.20, -16.79], [8.24, -12.75], [3.93,
  -20.16], [-5.04, -15.32], [-0.69, -7.87], [-7.69, -3.79], [-12.14, -11.47], [-21.34, -6.50], [-15.25, 3.95],
  [-22.71, 8.28], [-33.13, 14.33], [-31.92, 16.72], [-30.41, 19.73], [-28.81, 22.94], [-27.32, 25.91],
  [-25.56, 29.40], [-24.01, 29.79], [-21.82, 30.34], [-14.48, 26.07],
]

/** Mapterhorn z12 under the site (`terrain.ts grid`, 10 m steps, -40 to 40, rows north to south). */
const TERRAIN = [
  [0.0, 3.7, 7.4, 11.1, 14.5, 17.6, 19.2, 20.0, 20.0],
  [1.5, 5.2, 8.9, 12.6, 16.1, 19.2, 21.0, 22.2, 22.6],
  [2.9, 6.6, 10.3, 14.1, 17.5, 20.6, 22.6, 24.1, 25.0],
  [3.7, 7.3, 10.9, 14.6, 18.1, 21.2, 23.4, 25.1, 26.3],
  [4.4, 7.9, 11.5, 15.1, 18.5, 21.7, 24.0, 25.9, 27.4],
  [5.0, 8.4, 11.9, 15.4, 18.6, 21.7, 24.2, 26.3, 27.9],
  [5.5, 8.9, 12.3, 15.7, 18.8, 21.7, 24.2, 26.3, 28.0],
  [6.0, 9.2, 12.6, 16.0, 18.9, 21.7, 24.0, 26.0, 27.7],
  [7.0, 10.0, 13.1, 16.3, 19.0, 21.6, 23.6, 25.4, 27.0],
]
const RAW = gridGround(TERRAIN, 40, 10, 0)
const LOW = Math.min(...OSM.map(RAW))
const ground = (p: XY) => Math.max(0, RAW(p) - LOW)

const LIFT = 13 // the block's middle stands 13 m over the west end on the map's ground
const BASE = LIFT + 24, CORNICE = LIFT + 76
const CONSOLE = 2 * 3.25 // the console stage: the shaft's last two storeys under the main cornice (m9)
/** The block's axes: its length runs to bearing 121°, its depth to 31°. */
const U: XY = [0.857, -0.515], VV: XY = [0.515, 0.857]

/** A closed ring without the nodes that lie within `tol` of the line through their neighbours. */
export function dropInline(ring: XY[], tol: number): XY[] {
  const r = [...ring]
  for (let changed = true; changed && r.length > 3;) {
    changed = false
    for (let i = 0; i < r.length; i++) {
      const a = r[(i - 1 + r.length) % r.length], p = r[i], b = r[(i + 1) % r.length]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L > 0 && Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L < tol) {
        r.splice(i, 1)
        changed = true
        break
      }
    }
  }
  return r
}

type Sizes = { detail: boolean; bay: number; group: number; post: number; arcSegs: number }
const LOW_LOD: Sizes = { detail: false, bay: 3.3, group: 2, post: 4.5, arcSegs: 4 }
const DETAIL: Sizes = { detail: true, bay: 2.2, group: 1, post: 1.2, arcSegs: 8 }

/** Plan point from the block's own axes: u along bearing 121°, v along 31°. */
const uv = (u: number, v: number): XY => [u * U[0] + v * VV[0], u * U[1] + v * VV[1]]
const rectUV = (u0: number, u1: number, v0: number, v1: number): XY[] => ccw([uv(u0, v0), uv(u1, v0), uv(u1, v1), uv(u0, v1)])

/**
 * The four towers the block rises in, read off the OSM ring in the block's
 * axes: the west end, and three wings running right through it, each with
 * its own crown (m24, m5, p83).
 */
const TOWERS: [number, number, number, number][] = [
  [-37, -23.6, -4.7, 14.9],
  [-15.1, -4.5, -16.4, 15.1],
  [3.5, 13.6, -15.5, 15.3],
  [21.6, 36, -14.9, 15.5],
]

/** Wall a→b's frame: P(s, z, d) is s metres along it, d out of it. */
function frame(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  return { L, t, n, P: (s: number, z: number, d = 0.06): V3 => [a[0] + t[0] * s + n[0] * d, a[1] + t[1] * s + n[1] * d, z] }
}

/** The bays of a wall of length L: centres, `bay` metres or so apart, a margin kept at each end. */
function bayCentres(L: number, bay: number, margin = 0.9) {
  const n = Math.max(1, Math.round((L - 2 * margin) / bay)), w = (L - 2 * margin) / n
  return { n, w, at: Array.from({ length: n }, (_, k) => margin + (k + 0.5) * w) }
}

/**
 * Punched windows on the wall a→b (outside on the right): one a bay, a
 * storey each (or `group` storeys to a panel), on the building's own floor
 * grid from z0 in steps of `pitch`, `w` wide and `h` tall over a 0.9 m sill.
 */
function punched(p: Part, a: XY, b: XY, z0: number, z1: number, pitch: number, w: number, h: number, s: Sizes) {
  const { L, P } = frame(a, b)
  if (L < 2.4) return
  const { at } = bayCentres(L, s.bay)
  const ww = Math.min(w, (L - 1.8) / at.length - 0.5)
  if (ww < 0.5) return
  for (const c of at) {
    const plan = (sv: number): XY => { const q = P(sv, 0, 0); return [q[0], q[1]] }
    const g = Math.max(ground(plan(c - ww / 2)), ground(plan(c + ww / 2)))
    // the storeys above the street and its shopfront storey here, then their panels, `group` storeys each (the last may be shorter)
    const floors: number[] = []
    for (let z = z0; z + 0.9 + h <= z1 + 0.01; z += pitch) if (z + 0.9 >= g + 4.6) floors.push(z)
    for (let f = 0; f < floors.length; f += s.group) {
      const za = floors[f] + 0.9, zb = floors[Math.min(floors.length, f + s.group) - 1] + 0.9 + h
      p.quad(P(c - ww / 2, za), P(c + ww / 2, za), P(c + ww / 2, zb), P(c - ww / 2, zb))
    }
  }
}

/**
 * The street storey's shopfronts and doors (m5, m18, m-square): a tall dark
 * opening a bay, 0.3 to 4 m over the street wherever the street is.
 */
function shopfront(p: Part, a: XY, b: XY) {
  const { L, P } = frame(a, b)
  if (L < 3) return
  const { at, w } = bayCentres(L, 3.4, 0.9)
  const plan = (sv: number): XY => { const q = P(sv, 0, 0); return [q[0], q[1]] }
  for (const c of at) {
    const h = w / 2 - 0.45
    if (h < 0.5) continue
    const g = Math.max(ground(plan(c - h)), ground(plan(c + h)))
    p.quad(P(c - h, g + 0.3), P(c + h, g + 0.3), P(c + h, g + 4.0), P(c - h, g + 4.0))
  }
}

/** Round-headed windows, one a bay, from z0 to the arch's crown at z1 (the attic storeys, p83). */
function arched(p: Part, a: XY, b: XY, z0: number, z1: number, w: number, s: Sizes) {
  const { L, P } = frame(a, b)
  const { at } = bayCentres(L, s.bay, 1.2)
  const r = w / 2, spring = z1 - r
  for (const c of at) {
    p.quad(P(c - r, z0), P(c + r, z0), P(c + r, spring), P(c - r, spring))
    for (let k = 0; k < s.arcSegs; k++) {
      const a0 = (k / s.arcSegs) * Math.PI, a1 = ((k + 1) / s.arcSegs) * Math.PI
      p.tri(P(c, spring), P(c + r * Math.cos(a0), spring + r * Math.sin(a0)), P(c + r * Math.cos(a1), spring + r * Math.sin(a1)))
    }
  }
}

/** A box between plan corners in a wall frame: from s0 to s1 along, d0 to d1 out, z0 to z1 (no bottom). */
function lump(p: Part, P: (s: number, z: number, d?: number) => V3, s0: number, s1: number, d0: number, d1: number, z0: number, z1: number, top = true) {
  p.quad(P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1))
  p.quad(P(s1, z0, d1), P(s1, z0, d0), P(s1, z1, d0), P(s1, z1, d1))
  p.quad(P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0))
  if (top) p.quad(P(s0, z1, d1), P(s1, z1, d1), P(s1, z1, d0), P(s0, z1, d0))
}

/**
 * A balustrade round a counter-clockwise ring at z: a coping rail on posts
 * (balusters every `post` metres in the detail model, piers a bay apart in
 * the low one), set `back` metres in from the ring's edge.
 */
function balustrade(rail: Part, posts: Part, ring: XY[], z: number, h: number, back: number, s: Sizes) {
  const r = offset(ring, -back)
  for (let i = 0; i < r.length; i++) {
    const { L, P } = frame(r[i], r[(i + 1) % r.length])
    // the coping: a bar 0.22 m tall and 0.4 m deep
    lump(rail, P, 0, L, -0.4, 0, z + h - 0.22, z + h)
    rail.quad(P(L, z + h - 0.22, -0.4), P(0, z + h - 0.22, -0.4), P(0, z + h, -0.4), P(L, z + h, -0.4))
    rail.quad(P(0, z + h - 0.22, 0), P(L, z + h - 0.22, 0), P(L, z + h - 0.22, -0.4), P(0, z + h - 0.22, -0.4))
    if (s.detail) lump(rail, P, 0, L, -0.45, 0.02, z, z + 0.2) // the plinth
    const n = Math.max(1, Math.round(L / s.post)), w = s.detail ? 0.2 : 0.4
    for (let k = 0; k <= n; k++) {
      const c = Math.min(L - w / 2, Math.max(w / 2, (k * L) / n))
      lump(posts, P, c - w / 2, c + w / 2, -0.32, -0.08, z + (s.detail ? 0.2 : 0), z + h - 0.22, false)
      posts.quad(P(c + w / 2, z, -0.32), P(c - w / 2, z, -0.32), P(c - w / 2, z + h - 0.22, -0.32), P(c + w / 2, z + h - 0.22, -0.32))
    }
  }
}

/** An obelisk finial on a pedestal (p75): `h` tall, standing at c on z. */
function finial(p: Part, c: XY, z: number, h: number, s: Sizes) {
  const sq = (r: number, zz: number): V3[] => [[c[0] - r, c[1] - r, zz], [c[0] + r, c[1] - r, zz], [c[0] + r, c[1] + r, zz], [c[0] - r, c[1] + r, zz]]
  const ped = 0.32 * h
  p.loft([sq(0.42, z), sq(0.42, z + ped)])
  p.loft([sq(0.42, z + ped), sq(0.25, z + ped + 0.15), sq(0.17, z + h - 0.5)])
  const tip: V3 = [c[0], c[1], z + h]
  const top = sq(0.17, z + h - 0.5)
  for (let k = 0; k < 4; k++) p.tri(top[k], top[(k + 1) % 4], tip)
  if (s.detail) p.loft([sq(0.42, z + ped - 0.12), sq(0.5, z + ped - 0.04), sq(0.42, z + ped)])
}

/**
 * The tower's mansard (p83, p98): a steep slate slope from z0 to z1,
 * stepping in by `inset`, with a dormer a bay in its lower half (detail:
 * a proud dormer under a pediment) and an oval oculus over each.
 */
function mansard(slate: Part, win: Part, trim: Part, roof: Part, ring: XY[], z0: number, z1: number, inset: number, s: Sizes) {
  const inner = offset(ring, -inset)
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    const b0: V3 = [ring[i][0], ring[i][1], z0], b1: V3 = [ring[j][0], ring[j][1], z0]
    const t0: V3 = [inner[i][0], inner[i][1], z1], t1: V3 = [inner[j][0], inner[j][1], z1]
    slate.quad(b0, b1, t1, t0)
    const { L } = frame(ring[i], ring[j])
    const e: V3 = [b1[0] - b0[0], b1[1] - b0[1], 0], up: V3 = [t0[0] - b0[0], t0[1] - b0[1], t0[2] - b0[2]]
    const nn: V3 = [e[1] * up[2] - e[2] * up[1], e[2] * up[0] - e[0] * up[2], e[0] * up[1] - e[1] * up[0]]
    const nl = Math.hypot(...nn), off = (d: number): V3 => [(nn[0] / nl) * d, (nn[1] / nl) * d, (nn[2] / nl) * d]
    const S = (u: number, hgt: number, d = 0.06): V3 => {
      const f = u / L, o = off(d)
      const lo: V3 = [b0[0] + (b1[0] - b0[0]) * f, b0[1] + (b1[1] - b0[1]) * f, z0]
      const hi: V3 = [t0[0] + (t1[0] - t0[0]) * f, t0[1] + (t1[1] - t0[1]) * f, z1]
      return [lo[0] + (hi[0] - lo[0]) * hgt + o[0], lo[1] + (hi[1] - lo[1]) * hgt + o[1], lo[2] + (hi[2] - lo[2]) * hgt + o[2]]
    }
    const { at } = bayCentres(L, s.bay, 1.4)
    const { P } = frame(ring[i], ring[j])
    for (const c of at) {
      if (s.detail) {
        // a proud dormer: cheeks, front with its window, and a pediment
        const hw = 0.75, zt = z0 + (z1 - z0) * 0.5
        lump(trim, P, c - hw, c + hw, -inset * 0.5, 0.25, z0, zt, false)
        win.quad(P(c - 0.5, z0 + 0.3, 0.3), P(c + 0.5, z0 + 0.3, 0.3), P(c + 0.5, zt - 0.25, 0.3), P(c - 0.5, zt - 0.25, 0.3))
        trim.tri(P(c - hw - 0.1, zt, 0.3), P(c + hw + 0.1, zt, 0.3), P(c, zt + 0.6, 0.3))
        roof.quad(P(c - hw - 0.1, zt, 0.3), P(c, zt + 0.6, 0.3), P(c, zt + 0.6, -inset * 0.5), P(c - hw - 0.1, zt, -inset * 0.5))
        roof.quad(P(c, zt + 0.6, 0.3), P(c + hw + 0.1, zt, 0.3), P(c + hw + 0.1, zt, -inset * 0.5), P(c, zt + 0.6, -inset * 0.5))
      } else {
        const hw = 0.55
        win.quad(S(c - hw, 0.08), S(c + hw, 0.08), S(c + hw, 0.45), S(c - hw, 0.45))
      }
      // the oculus, an upright oval with a pale frame in the detail model
      const n = s.detail ? 10 : 6, rx = 0.55, rz = 0.13
      const ring2 = Array.from({ length: n }, (_, k) => {
        const a = (k / n) * Math.PI * 2
        return (sc: number, d: number) => S(c + rx * sc * Math.cos(a), 0.72 + rz * sc * Math.sin(a), d)
      })
      for (let k = 1; k < n - 1; k++) win.tri(ring2[0](1, 0.1), ring2[k](1, 0.1), ring2[k + 1](1, 0.1))
      if (s.detail) for (let k = 0; k < n; k++) {
        const q = (k + 1) % n
        trim.quad(ring2[k](1.35, 0.08), ring2[q](1.35, 0.08), ring2[q](1, 0.08), ring2[k](1, 0.08))
      }
    }
  }
  capPoly(roof, inner, z1, true)
}

/**
 * The big scroll brackets of the console stage under the main cornice (m9:
 * about a storey tall, one between each pair of window bays): detail only.
 */
function consoles(p: Part, ring: XY[], z: number, s: Sizes) {
  for (let i = 0; i < ring.length; i++) {
    const { L, P } = frame(ring[i], ring[(i + 1) % ring.length])
    if (L < 2.4) continue
    const { at, w } = bayCentres(L, s.bay, 0.9)
    const piers = [0.9, ...at.map((c) => c + w / 2)]
    for (const c of piers) {
      lump(p, P, c - 0.35, c + 0.35, 0, 0.9, z - 2.6, z, false)
      p.quad(P(c + 0.35, z - 2.6, 0.9), P(c - 0.35, z - 2.6, 0.9), P(c - 0.35, z - 2.6, 0), P(c + 0.35, z - 2.6, 0)) // underside
    }
  }
}

/**
 * The rusticated quoins at every outer corner of the shaft (m-ofsp,
 * m-marbraga, m-agent): a proud pier `w` wide each way and `d` out, from
 * z0 to z1. The detail model adds the long-and-short blocks: a further
 * proud block every other storey.
 */
function quoins(p: Part, ring: XY[], z0: number, z1: number, w: number, d: number, s: Sizes, storey = 3.25) {
  const n = ring.length
  const nrm = (t: XY): XY => [t[1], -t[0]]
  const dir = (a: XY, b: XY): XY => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L] }
  for (let i = 0; i < n; i++) {
    const a = ring[(i - 1 + n) % n], q = ring[i], b = ring[(i + 1) % n]
    const t1 = dir(a, q), t2 = dir(q, b)
    if (t1[0] * t2[1] - t1[1] * t2[0] < 0.5) continue // only the outer, square-ish corners
    const l1 = Math.hypot(q[0] - a[0], q[1] - a[1]), l2 = Math.hypot(b[0] - q[0], b[1] - q[1])
    if (l1 < 2 * w + 0.5 || l2 < 2 * w + 0.5) continue
    const n1 = nrm(t1), n2 = nrm(t2)
    const pier = (ww: number, dd: number, za: number, zb: number, top: boolean) => {
      const A: XY = [q[0] - t1[0] * ww, q[1] - t1[1] * ww], E: XY = [q[0] + t2[0] * ww, q[1] + t2[1] * ww]
      const B: XY = [A[0] + n1[0] * dd, A[1] + n1[1] * dd], D: XY = [E[0] + n2[0] * dd, E[1] + n2[1] * dd]
      const C: XY = [q[0] + (n1[0] + n2[0]) * dd, q[1] + (n1[1] + n2[1]) * dd]
      const line = [A, B, C, D, E]
      for (let k = 0; k < 4; k++) {
        const u = line[k], v = line[k + 1]
        p.quad([u[0], u[1], za], [v[0], v[1], za], [v[0], v[1], zb], [u[0], u[1], zb])
      }
      if (top) { p.quad([q[0], q[1], zb], [A[0], A[1], zb], [B[0], B[1], zb], [C[0], C[1], zb]); p.quad([q[0], q[1], zb], [C[0], C[1], zb], [D[0], D[1], zb], [E[0], E[1], zb]) }
      p.quad([q[0], q[1], za], [C[0], C[1], za], [B[0], B[1], za], [A[0], A[1], za]) // undersides, seen from the street
      p.quad([q[0], q[1], za], [E[0], E[1], za], [D[0], D[1], za], [C[0], C[1], za])
    }
    pier(w, d, z0, z1, true)
    if (s.detail) for (let z = z0 + storey * 0.25; z + storey * 0.6 < z1; z += storey * 2) pier(w + 0.2, d + 0.12, z, z + storey * 0.6, true)
  }
}

/** A solid parapet (the low model's balustrade): a band `h` tall and 0.35 m thick round a ring, `back` in from its edge. */
function parapet(p: Part, ring: XY[], z: number, h: number, back: number) {
  const o = offset(ring, -back), i = offset(ring, -back - 0.35)
  wall(p, o, z, z + h)
  p.loft([at(i, z + h), at(i, z)])
  ledge(p, o, i, z + h)
}

function build(s: Sizes) {
  const pink = new Part(), win = new Part(), red = new Part(), slate = new Part(), roof = new Part(), attic = new Part()

  const ring = ccw(dropInline(OSM, 0.3)) // OSM's in-line nodes merged, so each wall is one face
  const SHAFT = CORNICE - 2 // the shaft's last storey, under the bracketed cornice
  wall(pink, ring, 0, CORNICE)

  // --- The base storeys: rusticated, a heavy cornice over them, tall windows.
  const BP = 3.4, SP = 3.25 // base and shaft storey heights
  cornice(pink, ring, BASE, 1.4, 0.6, pink)
  cornice(pink, ring, BASE - 2 * BP, 0.6, 0.3, pink) // the balcony course two storeys under it (m5)
  if (s.detail) for (let k = 0; k < 5; k++) {
    // the rusticated base's courses: a proud band under each storey's sills
    const z = BASE - 7 * BP + k * BP + 0.15, o = offset(ring, 0.14)
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], A = o[i], B = o[(i + 1) % ring.length]
      if (Math.max(ground(a), ground(b)) > z) continue
      pink.quad([A[0], A[1], z], [B[0], B[1], z], [B[0], B[1], z + 0.5], [A[0], A[1], z + 0.5])
      pink.quad([A[0], A[1], z + 0.5], [B[0], B[1], z + 0.5], [b[0], b[1], z + 0.5], [a[0], a[1], z + 0.5])
    }
  }
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    // the base's windows run down to the street on every side, so the
    // valley (west) end, where the ground falls away, shows its lower storeys
    punched(win, a, b, BASE - 11 * BP, BASE - 0.6, BP, 1.5, 2.3, s)
    punched(win, a, b, BASE + 1.4, CORNICE - CONSOLE - 1.0, SP, 1.2, 1.9, s)
    // the console stage's two storeys (m9): one panel a bay in the low model, a window a storey in the detail one
    punched(win, a, b, CORNICE - CONSOLE - 0.4, CORNICE - 0.35, SP, 1.2, 1.9, s)
    shopfront(win, a, b)
  }
  // the balustrade round the base cornice's walk (m-marbraga, m18): a rail on posts in the detail model, a parapet in the low one
  if (s.detail) balustrade(pink, pink, ring, BASE + 1.4, 1.0, -0.55, s) // on the cornice's 0.6 m projection
  else parapet(pink, ring, BASE + 1.4, 0.9, -0.5)
  // the shaft's corner quoins (m-ofsp, m-marbraga), to the console stage
  quoins(pink, ring, BASE + 1.4, CORNICE - CONSOLE - 0.9, 1.1, 0.5, s)
  // the console stage: a string course under it, and its brackets in the detail model (m9)
  cornice(pink, ring, CORNICE - CONSOLE - 0.9, 0.6, 0.35, null)
  if (s.detail) consoles(pink, ring, CORNICE, s)
  cornice(red, ring, CORNICE, 1.6, 0.9, roof)
  if (s.detail) balustrade(attic, attic, ring, CORNICE + 1.6, 1.1, 0.2, s) // round the cornice's walk (p83)

  // --- Each tower's crown (p83, p98): a pale attic of two storeys with
  // round-headed windows, a red cornice, the slate mansard with its dormers
  // and oculi, and a flat top inside a balustrade with obelisk finials at
  // its corners and between.
  const Z0 = CORNICE + 1.6, ZA = Z0 + 5.2, ZM = ZA + 1.0 + 4.0, ZT = ZM + 0.7 // the top at 88.5 m, OSM's 87.2 plus the coping
  TOWERS.forEach(([u0, u1, v0, v1], k) => {
    if (k === 2) return // the middle wing carries the villa
    const r = rectUV(u0, u1, v0, v1)
    wall(attic, r, Z0, ZA)
    for (let i = 0; i < 4; i++) arched(win, r[i], r[(i + 1) % 4], Z0 + 0.9, ZA - 0.7, 1.4, s)
    // the attic's pilasters between the arched windows (m9): detail only
    if (s.detail) for (let i = 0; i < 4; i++) {
      const { L, P } = frame(r[i], r[(i + 1) % 4])
      const { at: cs, w } = bayCentres(L, s.bay, 1.2)
      for (const c of [1.2, ...cs.map((x) => x + w / 2)]) lump(attic, P, c - 0.22, c + 0.22, 0, 0.18, Z0, ZA, false)
    }
    cornice(red, r, ZA, 1.0, 0.5, roof)
    const m = rectUV(u0 + 0.1, u1 - 0.1, v0 + 0.1, v1 - 0.1)
    mansard(slate, win, attic, roof, m, ZA + 1.0, ZM, 0.9, s)
    const top = rectUV(u0 + 0.9, u1 - 0.9, v0 + 0.9, v1 - 0.9)
    cornice(red, top, ZM, 0.7, 0.35, roof)
    if (s.detail) balustrade(red, attic, top, ZT, 1.1, 0.0, s)
    else parapet(attic, top, ZT, 1.1, 0.0)
    const fu = [u0 + 1.1, u1 - 1.1], fv = s.detail ? [v0 + 1.1, (v0 + v1) / 2, v1 - 1.1] : [v0 + 1.1, v1 - 1.1]
    for (const uu of fu) for (const vv of fv) finial(attic, uv(uu, vv), ZT, 3.2, s)
    if (s.detail && u1 - u0 > 12) for (const vv of [v0 + 1.1, v1 - 1.1]) finial(attic, uv((u0 + u1) / 2, vv), ZT, 3.2, s)
  })

  // --- The villa on the middle wing (p83): pale stepped storeys, each
  // under a red cornice and a balustrade, and the belvedere over them with
  // its own balustrade and finials, to 105 m.
  const [u0, u1, v0, v1] = TOWERS[2]
  // Tier 1 (m75, m-k2, m9): its long sides stand back behind a colonnade
  // of square piers carrying a balcony with a balustrade; tier 2 over it.
  const ZL = Z0 + 4.2
  const tiers: [XY[], number, number][] = [
    [rectUV(u0 + 2.4, u1 - 2.4, v0 + 3, v1 - 3), Z0, LIFT + 86],
    [rectUV(u0 + 2, u1 - 2, v0 + 8, v1 - 8), LIFT + 87.2, LIFT + 93],
  ]
  for (const [r, za, zb] of tiers) {
    wall(attic, r, za - 0.5, zb)
    for (let i = 0; i < 4; i++) punched(win, r[i], r[(i + 1) % 4], za, zb - 0.6, SP, 1.1, 1.8, { ...s, group: 1 })
    cornice(red, r, zb, 1.2, 0.5, roof)
    if (s.detail) balustrade(attic, attic, offset(r, 0.5), zb + 1.2, 1.0, 0.25, s)
    else parapet(attic, offset(r, 0.5), zb + 1.2, 1.0, 0.25)
  }
  for (const [ua, ub] of [[u0 + 0.6, u0 + 2.4], [u1 - 2.4, u1 - 0.6]]) {
    const out = ua < (u0 + u1) / 2 ? ua : ub, inn = ua < (u0 + u1) / 2 ? ub : ua
    // the balcony slab over the colonnade
    const slab = rectUV(ua, ub, v0 + 3, v1 - 3)
    wall(attic, slab, ZL, ZL + 0.45)
    capPoly(roof, slab, ZL + 0.45, true)
    capPoly(attic, slab, ZL, false)
    // the piers, about 3 m apart (4.4 m in the low model)
    const len = v1 - v0 - 6, n = Math.max(2, Math.round(len / (s.detail ? 3.0 : 4.4)))
    const pu = out + (inn - out) * 0.25
    for (let k = 0; k <= n; k++) {
      const vv = v0 + 3 + 0.35 + (k * (len - 0.7)) / n
      const pr = rectUV(pu - 0.3, pu + 0.3, vv - 0.3, vv + 0.3)
      wall(attic, pr, Z0, ZL)
    }
    // the balcony's balustrade on its outer edge
    const a = uv(out, out < inn ? v1 - 3 : v0 + 3), b = uv(out, out < inn ? v0 + 3 : v1 - 3)
    const { L, P } = frame(a, b)
    const r0 = ZL + 0.45 + (s.detail ? 0.8 : 0), railPart = s.detail ? red : attic
    lump(railPart, P, 0, L, -0.35, 0, r0, ZL + 1.45)
    railPart.quad(P(L, r0, -0.35), P(0, r0, -0.35), P(0, ZL + 1.45, -0.35), P(L, ZL + 1.45, -0.35)) // its back
    if (s.detail) railPart.quad(P(0, r0, 0), P(0, r0, -0.35), P(L, r0, -0.35), P(L, r0, 0)) // and underside
    if (s.detail) for (let k = 0; k <= Math.round(L / s.post); k++) {
      const c = Math.min(L - 0.1, Math.max(0.1, (k * L) / Math.round(L / s.post)))
      lump(attic, P, c - 0.1, c + 0.1, -0.28, -0.08, ZL + 0.45, ZL + 1.25, false)
    }
  }
  const bu = (u0 + u1) / 2, bv = (v0 + v1) / 2
  const bel = rectUV(bu - 2.6, bu + 2.6, bv - 2.6, bv + 2.6)
  wall(attic, bel, LIFT + 94, LIFT + 100.6)
  for (let i = 0; i < 4; i++) punched(win, bel[i], bel[(i + 1) % 4], LIFT + 94.2, LIFT + 100, 3.2, 1.0, 1.7, { ...s, bay: 2.6, group: 1 })
  cornice(red, bel, LIFT + 100.6, 0.6, 0.35, roof)
  if (s.detail) balustrade(red, attic, offset(bel, 0.35), LIFT + 101.2, 1.0, 0.1, s)
  else parapet(attic, offset(bel, 0.35), LIFT + 101.2, 1.0, 0.1)
  for (const [du, dv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) finial(attic, uv(bu + du * 2.55, bv + dv * 2.55), LIFT + 101.2, 2.8, s) // to 105 m

  return [
    { part: pink, material: finish('martinelli-pink', 0xe6bcaa) },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('martinelli-cornice', 0xb86a55) },
    { part: slate, material: finish('martinelli-mansard', 0x6e737b) },
    { part: roof, material: PALETTE.roof },
    { part: attic, material: finish('martinelli-attic', 0xf1dccf) },
  ]
}

if (import.meta.main) {
  const extras = { anchor: ANCHOR, bearing: 0 }
  await writeLod(`${ID}.glb`, NAME, build(LOW_LOD), extras, 5000, 250_000)
  await writeLod(`${ID}.detail.glb`, NAME, build(DETAIL), extras, 40_000, 1536 * 1024)
}
