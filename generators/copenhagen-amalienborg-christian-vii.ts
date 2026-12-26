/**
 * Christian VII's Palace (Moltke's Palace), Amalienborg, Copenhagen: the
 * south-west one of Nicolai Eigtved's four palaces round the octagon
 * (1750-60), the palest since its sandstone was restored. This file also holds
 * the shared kit, palace(): the other three import it with their own plans.
 *
 * Its own: three chimneys, two of dark brick and the right one pale; oak
 * doors, and oak gates as in August 2025 (older photos show black ones); no
 * clock; blind cellar openings under the pavilions; copper link roofs; a back
 * of dressed sandstone with three round-headed middle windows; the open
 * carriageway behind the right-hand link and the yard door under its hood.
 *
 * Not modelled here: Harsdorff's colonnade, which belongs to
 * copenhagen-amalienborg-christian-ix. Unphotographed and so left plain: the
 * yard side of the left-hand link and the low block behind it, and the ground
 * floors of the pavilions' yard sides. The left side's lower windows are seen
 * only from the air and in part.
 *
 * Frame: y = azimuth 70.72, out of the front to the square; x = the viewer's left.
 *
 * Photos measured or compared:
 *  - Facade of the Christian VII's Palæ.jpg, Neoclassicism Enthusiast, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Facade_of_the_Christian_VII%27s_Pal%C3%A6.jpg
 *  - MJK 52296 Christian VII's Palæ (Amalienborg).jpg, Martin Kraft, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:MJK_52296_Christian_VII%27s_Pal%C3%A6_(Amalienborg).jpg
 *  - Amalienborg Palace, 18th century (2) (36402217945).jpg, Richard Mortel from Riyadh, Saudi Arabia, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace,_18th_century_(2)_(36402217945).jpg
 *  - Amalienborg slott 3.JPG, Trond Arild Ydersbond, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_slott_3.JPG
 *  - København - panoramio (19).jpg, Nikolai Karaneschev, CC BY 3.0
 *    https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_-_panoramio_(19).jpg
 *  - Amalienborg, Copenhagen - 20250806 - 03.jpg, AleWi, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg,_Copenhagen_-_20250806_-_03.jpg
 *  - Amalienborg Palace (cropped).jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_(cropped).jpg
 *  - Amalienborg Palace 6.jpg, European Commission / Joshua Andrew Gross, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_6.jpg
 *  - Amalienborg Palace - aerial view.jpg, Rob Deutscher from Melbourne, Australia, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Palace_-_aerial_view.jpg
 *  - Amalienborg seen from Marmorkirken.JPG, SantaC, PD
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_seen_from_Marmorkirken.JPG
 *  - Amalienborg from top of church.jpg, Ib Rasmussen, PD
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_from_top_of_church.jpg
 *  - Amalienborg Slotsplads 7K.jpg, Ramblersen, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Amalienborg_Slotsplads_7K.jpg
 *  - MJK 52244 Colonnade (Amalienborg).jpg, Martin Kraft, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:MJK_52244_Colonnade_(Amalienborg).jpg
 * Names, architect and dates: https://en.wikipedia.org/wiki/Amalienborg, CC BY-SA 4.0
 *
 * Measured: plan, wings, chimney and vase places from OpenStreetMap (ODbL),
 * way/106105298 and its building:parts. Heights and bays from camera fits on
 * the frontal photos of Christian VII's Palace, checked on the others; the
 * four fronts share Eigtved's design and these heights. OSM's 19.7 m for the
 * corner pavilions is wrong: the photos give 12.1 m to the cornice and about
 * 16.3 m to the roof's peak.
 * Estimated: cornice projections, relief depth, side bays (within 0.4 m).
 * Simplified: rusticated joints, glazing bars, tiles and the carving of the
 * arms, putti, vases and reliefs. Lamps, sentry boxes, drainpipes and the
 * equestrian statue are separate things or street furniture: left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, Wall, arc, arched, face, grow, ngon, prism, ship, turned, up } from './copenhagen-rosenborg'

// ---------------------------------------------------------------- the shared kit
/** Materials by role; two roles may share one swatch to stay within six. */
export type Coat = Record<'stone' | 'render' | 'old' | 'tile' | 'glass' | 'white' | 'door' | 'sheet' | 'dormer', Swatch>
/** Where windows sit along a face, in metres from its first corner. */
export type Bays = {
  a: XY; b: XY
  attic?: number[]; upper?: number[]; ground?: number[]; cellar?: number[]
  /** Upper windows with round heads, up to z 12.1. */
  round?: number[]
  /** What the window surrounds are made of, if not sandstone. */
  trim?: keyof Coat
}
export type Gate = { at: number; hw: number; top: number; leaves: 'door' | 'open' | 'glazed'; z0?: number }
export type Wing = {
  /** Convex, any order round. `front` is its square-side edge, main block first. */
  link: XY[]; front: [XY, XY]
  /** Inner front, outer front, outer back, inner back. */
  pavilion: [XY, XY, XY, XY]
  chimney: XY
  /** A low block in the angle behind, 6.5 m high. */
  annex?: XY[]
  linkCellar: number[]; pavilionCellar: boolean
  /** Window faces besides the square front. */
  faces: Bays[]; gates: { face: number; gate: Gate }[]
  /** The street side has its three windows a floor. */
  street: boolean
  /** Walls where they are not all sandstone: ground floor, then upper floor. */
  skin?: { front?: Skin; back?: Skin; pavilion?: Skin; pavilionBack?: Skin }
}
type Skin = [keyof Coat, keyof Coat]
export type Dormer = { side: 'front' | 'back' | 'left' | 'right'; at: number; d: number; w?: number; h?: number; round?: boolean; roof: keyof Coat }
export type Palace = {
  main: { l: number; r: number; f: number; b: number }
  porch: { l: number; r: number; f: number }
  coat: Coat
  chimneys: { u: number; v: number; w: number; d: number; pale?: keyof Coat }[]
  roof: { l: number; r: number; f: number; b: number }
  wings: { left: Wing; right: Wing }
  /** Which main walls are plastered: right, back, left. */
  rendered: [boolean, boolean, boolean]
  faces: Bays[]
  /** Balustrade closed to a solid parapet on the back. */
  solidBack?: boolean
  dormers?: Dormer[]
  clock?: boolean
}

/** While building, z = 0 is the square's pavement and the walls run down to −FOOT. */
export const FOOT = 0.4
const B = -FOOT
export const BAND = 6.5, CORNICE = 16.1, RAIL = 17.6, RIDGE = 24.2, LINK = 12.05, WING = 12.6

/**
 * One of the four palaces. Plans are given as a viewer on the square sees
 * them: u to the right, v out towards the square. The model's x is −u.
 */
export function palace(S: Palace, D: boolean) {
  const swatches = [...new Set(Object.values(S.coat))]
  const parts = new Map(swatches.map((s) => [s, new Part()]))
  const P = Object.fromEntries(Object.entries(S.coat).map(([k, s]) => [k, parts.get(s)!])) as Record<keyof Coat, Part>
  const { stone, render, old, tile, glass, white, door, sheet } = P
  const m = (p: XY): XY => [-p[0], p[1]]
  const at = (p: XY, z: number): V3 => [-p[0], p[1], z]
  /** Counter-clockwise ring in the model's frame. */
  const ccw = (pts: XY[]): XY[] => {
    const r = pts.map(m)
    let s = 0
    r.forEach((p, i) => { const q = r[(i + 1) % r.length]; s += p[0] * q[1] - q[0] * p[1] })
    return s > 0 ? r : r.reverse()
  }
  /** The wall from a to b whose outside points away from `inside`, with distances counted from a. */
  const wall = (a: XY, b: XY, inside: XY) => {
    const A = m(a), Z = m(b), I = m(inside)
    const w = new Wall(A, Z)
    if ((I[0] - A[0]) * w.n[0] + (I[1] - A[1]) * w.n[1] < 0) return { w, s: (d: number) => d }
    const r = new Wall(Z, A)
    return { w: r, s: (d: number) => r.L - d }
  }
  const box = (p: Part, u0: number, v0: number, u1: number, v1: number, z0: number, z1: number, top = true) =>
    prism(p, ccw([[u0, v0], [u1, v0], [u1, v1], [u0, v1]]), z0, z1, top ? p : null)
  const shelf = (p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, ends = false) => {
    // A ledge without its back and, from afar, without its underside and, unless asked, its ends.
    w.rect(p, u0, u1, z0, z1, d1)
    face(p, [w.at(u0, z1, d0), w.at(u1, z1, d0), w.at(u1, z1, d1), w.at(u0, z1, d1)], [0, 0, 1])
    // Where it runs past the wall's corner it needs a back, and an end.
    for (const [a, b, u, k] of [[u0, Math.min(0, u1), u0, -1], [Math.max(w.L, u0), u1, u1, 1]]) if (b - a > 0.01) {
      face(p, [w.at(a, z0, d0), w.at(b, z0, d0), w.at(b, z1, d0), w.at(a, z1, d0)], [-w.n[0], -w.n[1], 0])
      if (!D) face(p, [w.at(u, z0, d0), w.at(u, z0, d1), w.at(u, z1, d1), w.at(u, z1, d0)], [w.t[0] * k, w.t[1] * k, 0])
    }
    if (!D && !ends) return
    if (D) face(p, [w.at(u0, z0, d0), w.at(u1, z0, d0), w.at(u1, z0, d1), w.at(u0, z0, d1)], [0, 0, -1])
    for (const [u, k] of [[u0, -1], [u1, 1]]) face(p, [w.at(u, z0, d0), w.at(u, z0, d1), w.at(u, z1, d1), w.at(u, z1, d0)], [w.t[0] * k, w.t[1] * k, 0])
  }
  /** A capital's scroll, seen from behind too. */
  const scroll = (w: Wall, u: number, z: number, q: number, d0: number, d1: number) => {
    w.solid(stone, ngon(u, z, q, 8), d0, d1)
    face(stone, ngon(u, z, q, 8).map(([a, b]) => w.at(a, b, d0)), [-w.n[0], -w.n[1], 0])
  }
  type Head = 'flat' | 'seg' | 'arch'
  const headed = (u: number, hw: number, z0: number, z1: number, h: Head): XY[] => {
    if (h === 'flat') return [[u - hw, z0], [u + hw, z0], [u + hw, z1], [u - hw, z1]]
    if (h === 'arch') return arched(u, hw, z0, z1 - hw, D ? 10 : 6)
    const rise = hw * 0.32, r = (hw * hw + rise * rise) / (2 * rise), a = (Math.asin(hw / r) * 180) / Math.PI
    return [[u - hw, z0], [u + hw, z0], ...arc(u, z1 - r, r, 90 - a, 90 + a, D ? 4 : 2)]
  }
  /** A white-framed window; close up its cross, stone surround and sill. */
  function light(w: Wall, u: number, z0: number, z1: number, hw: number, h: Head = 'flat', d = 0, dress = true, trim = stone) {
    const k = D ? 0.1 : 0
    if (D && dress) {
      const g = 0.24
      w.solid(trim, headed(u, hw + g, z0 - 0.06, z1 + g, h), d, d + 0.09)
      if (z1 - z0 > 2) shelf(trim, w, u - hw - 0.4, u + hw + 0.4, z0 - 0.28, z0 - 0.08, d, d + 0.24)
    }
    if (white !== stone || D) w.poly(white, headed(u, hw, z0, z1, h), d + 0.05 + k)
    const f = D ? 0.1 : 0.13
    w.poly(glass, headed(u, hw - f, z0 + f, z1 - f, h), d + 0.09 + k)
    if (!D) return
    const e = d + 0.13 + k
    w.rect(white, u - 0.06, u + 0.06, z0 + 0.05, z1 - 0.06, e)
    if (z1 - z0 > 2) {
      const t = h === 'arch' ? z1 - hw : z0 + (z1 - z0) * 0.55
      w.rect(white, u - hw + 0.05, u + hw - 0.05, t - 0.06, t + 0.06, e)
      if (z1 - z0 > 4) w.rect(white, u - hw + 0.05, u + hw - 0.05, z0 + 2.05, z0 + 2.17, e)
    }
  }
  /** A carved relief: a boss with leaves or trophies spreading either side; one flat patch from afar. */
  const relief = (w: Wall, u: number, z: number, hw: number, h: number, d = 0) => {
    if (!D) { w.poly(old, [[u - hw, z - h * 0.3], [u + hw, z - h * 0.3], [u + hw * 0.6, z + h * 0.45], [u - hw * 0.6, z + h * 0.45]], d + 0.05); return }
    w.solid(old, ngon(u, z, h * 0.36, 8), d, d + 0.2)
    for (const k of [-1, 1]) for (const [a, r] of [[62, 0.9], [30, 1], [4, 0.95], [-24, 0.8]]) {
      const t = (a * Math.PI) / 180, L = Math.min(hw, (h * 0.55) / Math.max(0.15, Math.abs(Math.sin(t)))) * r, q = h * 0.2
      const e: XY = [Math.cos(t), Math.sin(t)]
      const leaf: XY[] = [[u + k * e[0] * h * 0.2, z + e[1] * h * 0.2], [u + k * (e[0] * L * 0.65 + e[1] * q), z + e[1] * L * 0.65 - e[0] * q], [u + k * e[0] * L, z + e[1] * L], [u + k * (e[0] * L * 0.65 - e[1] * q), z + e[1] * L * 0.65 + e[0] * q]]
      w.solid(old, k > 0 ? leaf : leaf.reverse(), d, d + 0.13)
    }
  }
  function bays(f: Bays, inside: XY, d = 0) {
    const { w, s } = wall(f.a, f.b, inside), T = P[f.trim ?? 'stone']
    for (const x of f.attic ?? []) light(w, s(x), 13.05, 14.2, 0.8, 'flat', d, true, T)
    for (const x of f.upper ?? []) light(w, s(x), 7.45, 10.55, 0.8, 'flat', d, true, T)
    for (const x of f.round ?? []) { light(w, s(x), 7.25, 11.6, 0.85, 'arch', d, true, T); relief(w, s(x), 12.35, 0.95, 0.6, d) }
    for (const x of f.ground ?? []) light(w, s(x), 2.6, 5.2, 0.8, 'seg', d, true, T)
    for (const x of f.cellar ?? []) light(w, s(x), 0.35, 1.2, 0.78, 'flat', d, false)
    return { w, s }
  }
  /** A gateway or door under a flat arch, in its stone frame. */
  function gate(w: Wall, u: number, g: Gate, d = 0) {
    const z0 = g.z0 ?? 0
    if (D) w.solid(stone, headed(u, g.hw + 0.34, z0, g.top + 0.34, 'seg'), d, d + 0.14)
    const e = d + (D ? 0.2 : 0.06)
    w.poly(g.leaves === 'open' ? tile : door, headed(u, g.hw, z0, g.top, 'seg'), e)
    if (g.leaves === 'glazed') w.poly(glass, headed(u, g.hw - 0.15, g.top - 1.6, g.top - 0.15, 'seg'), e + 0.05)
    if (D && g.leaves === 'door') {
      // Two leaves, each with a tall panel, and the transom.
      for (const k of [-1, 1]) {
        w.box(door, u + k * g.hw * 0.52 - g.hw * 0.34, u + k * g.hw * 0.52 + g.hw * 0.34, z0 + 0.25, z0 + 1.75, e, e + 0.07)
        w.box(door, u + k * g.hw * 0.52 - g.hw * 0.34, u + k * g.hw * 0.52 + g.hw * 0.34, z0 + 1.95, z0 + 2.65, e, e + 0.07)
      }
      w.box(door, u - g.hw, u + g.hw, g.top - 1.3, g.top - 1.12, e, e + 0.1)
    }
  }
  const urn = (p: XY, z: number, h = 1.7, r = 0.46) => {
    const [x, y] = m(p)
    if (D) turned(old, x, y, [[z, r * 0.62], [z + h * 0.13, r * 0.62], [z + h * 0.15, r * 0.34], [z + h * 0.24, r * 0.34], [z + h * 0.45, r * 0.95], [z + h * 0.68, r], [z + h * 0.76, r * 0.62], [z + h * 0.84, r * 0.95], [z + h * 0.88, r * 0.6], [z + h, 0]], 8)
    else turned(old, x, y, [[z, r * 0.45], [z + h * 0.6, r * 1.1], [z + h, r * 0.4], [z + h, 0]], 4)
    if (D) for (const k of [-1, 1]) turned(old, x + k * r * 0.98, y, [[z + h * 0.55, 0], [z + h * 0.72, r * 0.2], [z + h * 0.92, 0]], 4)
  }
  const blob = (p: Part, c: V3, r: V3, n = 6) => {
    // A lump of carving: an ellipsoid of few faces.
    const [x, y, z] = at([c[0], c[1]], c[2]), rows = D ? [-90, -40, 0, 40, 90] : [-90, 0, 90]
    const q = (a: number, i: number): V3 => {
      const t = (a * Math.PI) / 180, b = ((i + 0.5) * 2 * Math.PI) / n
      return [x + r[0] * Math.cos(t) * Math.cos(b), y + r[1] * Math.cos(t) * Math.sin(b), z + r[2] * Math.sin(t)]
    }
    for (let k = 0; k < rows.length - 1; k++) for (let i = 0; i < n; i++) {
      if (k > 0) p.tri(q(rows[k], i), q(rows[k], i + 1), q(rows[k + 1], i + 1))
      if (k < rows.length - 2) p.tri(q(rows[k], i), q(rows[k + 1], i + 1), q(rows[k + 1], i))
      else if (k > 0) continue
    }
    const l = rows.length
    for (let i = 0; i < n; i++) p.tri(q(rows[l - 2], i), q(rows[l - 2], i + 1), q(90, i))
    if (l === 3) for (let i = 0; i < n; i++) p.tri(q(-90, i), q(0, i + 1), q(0, i))
    else for (let i = 0; i < n; i++) p.tri(q(-90, i), q(rows[1], i + 1), q(rows[1], i))
  }
  /** A robed statue on a plinth: legs in drapery, hips, chest, head and arms, one of them out or up. */
  function statue(p: XY, z: number, h = 2.45, arm: -1 | 1 = 1, raised = false) {
    const [x, y] = m(p)
    if (!D) { turned(old, x, y, [[z, 0.36], [z + h * 0.55, 0.26], [z + h * 0.78, 0.36], [z + h, 0.12]], 4); return }
    prism(old, ngon(x, y, 0.42, 4), z, z + h * 0.07)
    turned(old, x, y, [[z + h * 0.07, 0.44], [z + h * 0.3, 0.36], [z + h * 0.5, 0.4], [z + h * 0.6, 0.3], [z + h * 0.76, 0.42], [z + h * 0.82, 0.2], [z + h * 0.85, 0.1]], 8, true)
    blob(old, [p[0], p[1], z + h * 0.92], [0.19, 0.2, h * 0.085])
    const S0: V3 = [p[0] + arm * 0.36, p[1], z + h * 0.76]
    const limb = (a: V3, b: V3, r: number) => {
      const [A, Z] = [at([a[0], a[1]], a[2]), at([b[0], b[1]], b[2])]
      const o: V3[] = [[r, 0, 0], [0, r, 0], [-r, 0, 0], [0, -r, 0]]
      for (let i = 0; i < 4; i++) {
        const c = o[i], e = o[(i + 1) % 4], n: V3 = [c[0] + e[0], c[1] + e[1], 0]
        face(old, [[A[0] + c[0], A[1] + c[1], A[2]], [A[0] + e[0], A[1] + e[1], A[2]], [Z[0] + e[0], Z[1] + e[1], Z[2]], [Z[0] + c[0], Z[1] + c[1], Z[2]]], n)
      }
      blob(old, b, [r * 1.2, r * 1.2, r * 1.2], 4)
    }
    limb(S0, raised ? [p[0] + arm * 0.52, p[1] + 0.1, z + h * 1.02] : [p[0] + arm * 0.6, p[1] + 0.12, z + h * 0.56], 0.12)
    limb([p[0] - arm * 0.38, p[1], z + h * 0.76], [p[0] - arm * 0.46, p[1] + 0.14, z + h * 0.48], 0.12)
  }
  function chimney(c: { u: number; v: number; w: number; d: number; pale?: keyof Coat }, z0: number, z1: number) {
    const p = P[c.pale ?? 'old']
    box(p, c.u - c.w / 2, c.v - c.d / 2, c.u + c.w / 2, c.v + c.d / 2, z0, z1 - (D ? 0.3 : 0), !D)
    if (!D) return
    const r = ccw([[c.u - c.w / 2, c.v - c.d / 2], [c.u + c.w / 2, c.v - c.d / 2], [c.u + c.w / 2, c.v + c.d / 2], [c.u - c.w / 2, c.v + c.d / 2]])
    const g = grow(r, 0.14)
    old.loft([up(r, z1 - 0.45), up(g, z1 - 0.3), up(g, z1)])
    old.cap(up(g, z1), true)
  }
  /** A moulding round a ring: (z, projection) steps. */
  const mould = (p: Part | ((w: Wall) => Part), r: XY[], steps: XY[]) => {
    if (p instanceof Part) { p.loft(steps.map(([z, d]) => up(grow(r, d), z))); return }
    // Each wall's stretch in that wall's own stuff.
    const rings = steps.map(([z, d]) => up(grow(r, d), z))
    r.forEach((c, i) => {
      const j = (i + 1) % r.length, w = new Wall(c, r[j]), q = p(w)
      for (let k = 0; k + 1 < steps.length; k++) {
        const dz = steps[k + 1][0] - steps[k][0], dd = steps[k + 1][1] - steps[k][1]
        face(q, [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]], [w.n[0] * dz, w.n[1] * dz, -dd])
      }
    })
  }
  /** A parapet along a wall: pierced close up, with pedestals; solid from afar. */
  function balustrade(w: Wall, u0: number, u1: number, z0: number, z1: number, solid = false, gap = 3.4) {
    const d0 = -0.42, d1 = -0.08
    if (!D || solid) {
      w.rect(old, u0, u1, z0, z1, d1)
      face(old, [w.at(u0, z1, d1), w.at(u1, z1, d1), w.at(u1, z1, d0), w.at(u0, z1, d0)], [0, 0, 1])
      face(old, [w.at(u0, z0, d0), w.at(u1, z0, d0), w.at(u1, z1, d0), w.at(u0, z1, d0)], [-w.n[0], -w.n[1], 0])
      for (const [u, k] of [[u0, -1], [u1, 1]]) face(old, [w.at(u, z0, d0), w.at(u, z0, d1), w.at(u, z1, d1), w.at(u, z1, d0)], [w.t[0] * k, w.t[1] * k, 0])
      return
    }
    // Seen over the roof from behind, so everything has a back.
    const solid2 = (a: number, b: number, z: number, y: number, e0: number, e1: number) => {
      w.box(old, a, b, z, y, e0, e1)
      face(old, [w.at(a, z, e0), w.at(b, z, e0), w.at(b, y, e0), w.at(a, y, e0)], [-w.n[0], -w.n[1], 0])
    }
    solid2(u0, u1, z0, z0 + 0.42, d0, d1)
    solid2(u0, u1, z1 - 0.28, z1, d0 - 0.05, d1 + 0.05)
    const n = Math.max(1, Math.round((u1 - u0) / gap)), step = (u1 - u0) / n
    for (let i = 0; i <= n; i++) {
      const c = Math.min(u1 - 0.42, Math.max(u0 + 0.42, u0 + i * step))
      solid2(c - 0.42, c + 0.42, z0, z1 - 0.28, d0 - 0.06, d1 + 0.07)
      if (i === n) break
      const a = c + 0.42, e = Math.min(u1 - 0.42, u0 + (i + 1) * step) - 0.42, k = Math.max(1, Math.round((e - a) / 0.62))
      for (let j = 0; j < k; j++) { const x = a + ((j + 0.5) * (e - a)) / k; solid2(x - 0.19, x + 0.19, z0 + 0.42, z1 - 0.28, d0 + 0.08, d1 - 0.08) }
    }
  }

  // ---------------------------------------------------------------- main block
  const { l, r, f, b } = S.main, pl = S.porch.l, pr = S.porch.r, pf = S.porch.f
  const mid: XY = [(l + r) / 2, (f + b) / 2], C = (pl + pr) / 2
  const RP = 0.22 // the end bays stand a little proud
  const rl = C - 15, rr = C + 15
  const ring = (porch: boolean): XY[] => ccw([
    [l, b], [r, b], [r, f + RP], [rr, f + RP], [rr, f],
    ...(porch ? [[pr, f], [pr, pf], [pl, pf], [pl, f]] as XY[] : []),
    [rl, f], [rl, f + RP], [l, f + RP],
  ])
  const RT = ring(true), [xR, xB, xL] = S.rendered
  const sideMat = (w: Wall) => (w.n[0] < -0.9 && w.L > 10 ? xR : w.n[0] > 0.9 && w.L > 10 ? xL : w.n[1] < -0.9 && xB) ? render : stone
  const walls = (rg: XY[], z0: number, z1: number) => rg.forEach((p, i) => { const w = new Wall(p, rg[(i + 1) % rg.length]); w.rect(sideMat(w), 0, w.L, z0, z1) })
  walls(RT, B, 6.05)
  walls(ring(false), BAND, 14.6)
  walls(RT, 14.6, 15.4)
  const flat = (p: Part, pts: XY[], z: number, upward = true) => face(p, pts.map((q) => at(q, z)), [0, 0, upward ? 1 : -1])
  const porchPlan: XY[] = [[pl, f - 0.1], [pr, f - 0.1], [pr, pf], [pl, pf]]
  flat(stone, porchPlan, BAND)
  flat(stone, porchPlan, 14.6, false)
  mould(sideMat, RT, D ? [[6.0, 0], [6.12, 0.16], [6.35, 0.2], [6.42, 0.3], [BAND, 0.3], [BAND, 0]] : [[6.05, 0], [6.4, 0.25], [BAND, 0]])
  if (D) { mould(sideMat, RT, [[B, 0.09], [1.5, 0.09], [1.5, 0]]); mould(sideMat, RT, [[14.6, 0.05], [14.85, 0.08], [15, 0.16], [15.05, 0]]) }
  mould(sideMat, RT, D ? [[15.35, 0], [15.55, 0.22], [15.65, 0.55], [15.9, 0.62], [CORNICE, 0.78], [CORNICE, -0.5]] : [[15.35, 0], [CORNICE, 0.72], [CORNICE, -0.5]])
  RT.forEach((p, i) => {
    const w = new Wall(p, RT[(i + 1) % RT.length])
    if (w.L > 3) {
      const back = w.n[1] < -0.9
      balustrade(w, 0.05, w.L - 0.05, CORNICE - 0.05, RAIL, back && S.solidBack)
    } else if (w.L > 1) balustrade(w, 0.05, w.L - 0.3, CORNICE - 0.05, RAIL, true)
    else w.rect(old, 0, w.L, CORNICE, RAIL, -0.08)
  })

  // Hipped roof of black glazed tiles, its foot behind the parapet.
  const o = S.roof, ze = 16.3, h = (o.f - o.b) / 2, vm = (o.f + o.b) / 2
  flat(tile, [[l + 0.3, b + 0.3], [r - 0.3, b + 0.3], [r - 0.3, f - 0.1], [l + 0.3, f - 0.1]], ze - 0.05)
  flat(tile, [[pl + 0.3, f - 0.1], [pr - 0.3, f - 0.1], [pr - 0.3, pf - 0.3], [pl + 0.3, pf - 0.3]], ze - 0.05) // over the porch
  const E1: XY = [o.l + h, vm], E2: XY = [o.r - h, vm]
  for (const [pts, n] of [
    [[at([o.l, o.f], ze), at([o.r, o.f], ze), at(E2, RIDGE), at(E1, RIDGE)], [0, 1, 1]],
    [[at([o.l, o.b], ze), at([o.r, o.b], ze), at(E2, RIDGE), at(E1, RIDGE)], [0, -1, 1]],
    [[at([o.l, o.b], ze), at([o.l, o.f], ze), at(E1, RIDGE)], [1, 0, 1]],
    [[at([o.r, o.b], ze), at([o.r, o.f], ze), at(E2, RIDGE)], [-1, 0, 1]],
  ] as [V3[], V3][]) face(tile, pts, n)
  const slope = (RIDGE - ze) / h
  if (D) {
    // Ridge and hip tiles.
    const cap = (a: V3, c: V3) => {
      const t: XY = [c[0] - a[0], c[1] - a[1]], L = Math.hypot(...t), q: XY = [(-t[1] / L) * 0.2, (t[0] / L) * 0.2]
      for (const k of [1, -1]) face(tile, [[a[0], a[1], a[2] + 0.16], [c[0], c[1], c[2] + 0.16], [c[0] + k * q[0], c[1] + k * q[1], c[2] - 0.08], [a[0] + k * q[0], a[1] + k * q[1], a[2] - 0.08]], [k * q[0], k * q[1], 0.3])
    }
    cap(at(E1, RIDGE), at(E2, RIDGE))
    for (const [e, u] of [[E1, o.l], [E2, o.r]] as [XY, number][]) for (const v of [o.f, o.b]) cap(at([u, v], ze), at(e, RIDGE))
  }
  {
    // A short tiled saddle ties the back of the coat of arms to the roof.
    const zt = 20.4, v0 = pf - 0.85, v1 = o.f - (zt - ze) / slope, hw = 2.5
    for (const k of [-1, 1]) face(tile, [at([C, v0], zt), at([C, v1], zt), at([C + k * hw, o.f - 0.6], RAIL - 0.7), at([C + k * hw, v0], RAIL - 0.7)], [-k, 0, 1])
  }
  for (const q of S.dormers ?? []) {
    // A dormer: d is how far its face stands in from the eaves.
    const w = q.w ?? 1.15, h2 = q.h ?? 1.35
    const put = (t: number, d: number): XY => q.side === 'back' ? [q.at + t, o.b + d] : q.side === 'front' ? [q.at + t, o.f - d] : q.side === 'left' ? [o.l + d, q.at + t] : [o.r - d, q.at + t]
    const out = ({ back: [0, -1], front: [0, 1], left: [1, 0], right: [-1, 0] } as Record<string, XY>)[q.side]
    const z0 = ze + slope * q.d, z1 = z0 + h2, d1 = q.d + h2 / (slope - 0.3), z2 = ze + slope * d1
    const W2 = wall(put(-3, q.d), put(3, q.d), put(0, 9)), u = W2.s(3)
    const e = w / 2 + 0.12, zs = q.round ? z1 - w * 0.3 : z1
    // The cheeks' top: under the eaves line of a gabled roof. The front fills the gable.
    const zc = q.round ? z1 + 0.12 - ((0.12 + w * 0.3) * w) / 2 / e : z1, dc = q.d + (zc - z0) / (slope - 0.3)
    W2.w.poly(P[q.roof === 'dormer' ? 'white' : 'old'], q.round ? [[u - w / 2, z0 - 0.1], [u + w / 2, z0 - 0.1], [u + w / 2, zc], [u, z1 + 0.12], [u - w / 2, zc]] : headed(u, w / 2, z0 - 0.1, z1, 'flat'), 0)
    if (q.round) { W2.w.poly(white, ngon(u, z0 + h2 * 0.52, w * 0.36, D ? 12 : 8), 0.04); W2.w.poly(glass, ngon(u, z0 + h2 * 0.52, w * 0.28, D ? 12 : 8), 0.08) }
    else light(W2.w, u, z0 + 0.12, z1 - 0.12, w / 2 - 0.12, 'flat', 0, false)
    for (const k of [-1, 1]) {
      const [a, b2, c] = [put((k * w) / 2, q.d), put((k * w) / 2, dc), put((k * w) / 2, q.d)]
      const t = put(k, q.d), t0 = put(0, q.d)
      face(tile, [at(a, z0 - 0.1), at(b2, ze + slope * dc), at(c, zc)], [-(t[0] - t0[0]), t[1] - t0[1], 0])
    }
    if (q.round) for (const k of [-1, 1]) face(P[q.roof], [at(put(0, q.d - 0.15), z1 + 0.12), at(put(0, d1 + 0.1), z2 + 0.12), at(put(k * e, d1 - 0.2), zs + 0.3 * (d1 - q.d)), at(put(k * e, q.d - 0.15), zs)], [0, 0, 1])
    else face(P[q.roof], [at(put(-e, q.d - 0.15), z1), at(put(e, q.d - 0.15), z1), at(put(e, d1), z2 + 0.03), at(put(-e, d1), z2 + 0.03)], [out[0], out[1], 3])
  }
  for (const c of S.chimneys) chimney(c, Math.min(RIDGE - 1.4, RIDGE - 0.3 - Math.abs(c.v - vm) * slope - c.d * 0.5), 26.4)

  // ---------------------------------------------------------------- the front
  {
    const { w, s } = wall([l, f], [r, f], mid)
    const U = (du: number) => s(C + du - l)
    for (const k of [-1, 1]) {
      for (const [x, d] of [[9.4, 0], [12.95, 0], [17.5, RP], [21.1, RP]]) {
        const u = U(k * x)
        light(w, u, 13.05, 14.2, 0.82, 'flat', d)
        light(w, u, 7.45, 10.55, 0.82, 'flat', d)
        light(w, u, 2.6, 5.2, 0.82, 'seg', d)
        light(w, u, 0.35, 1.2, 0.78, 'flat', d, false)
        if (d) { relief(w, u, 11.85, 0.9, 0.95, d); relief(w, u, 5.65, 0.7, 0.35, d) }
        else if (D) w.box(stone, u - 0.9, u + 0.9, 11.4, 12.35, 0, 0.05)
      }
      // Ionic pilasters on the end bays.
      for (const x of [15.72, 19.3, 22.9]) {
        const u = U(k * x)
        shelf(stone, w, u - 0.62, u + 0.62, BAND, D ? 7.25 : 7.8, RP, RP + 0.26)
        if (D) shelf(stone, w, u - 0.55, u + 0.55, 7.25, 7.85, RP, RP + 0.2)
        shelf(stone, w, u - 0.44, u + 0.44, D ? 7.85 : 7.8, 14.6, RP, RP + 0.14)
        if (D) {
          shelf(stone, w, u - 0.5, u + 0.5, 14.35, 14.6, RP, RP + 0.26)
          for (const t of [-1, 1]) scroll(w, u + t * 0.46, 14.28, 0.2, RP + 0.1, RP + 0.32)
        }
        if (D) shelf(stone, w, u - 0.72, u + 0.72, 1.6, 5.9, RP, RP + 0.09)
      }
    }
    // The porch: round-headed windows behind six Ionic columns, doors below.
    const g = wall([pl, pf], [pr, pf], mid), G = (du: number) => g.s(C + du - pl)
    for (const x of [-5.13, 0, 5.13]) {
      const u = U(x)
      if (D) w.solid(stone, headed(u, 1.36, BAND, 12.7, 'arch'), 0, 0.12)
      light(w, u, 6.75, 12.4, 1.06, 'arch', D ? 0.03 : 0, false)
      if (D) {
        const a = arc(u, 11.34, 1.5, 20, 160, 6), c = arc(u, 11.45, 2.05, 28, 152, 6)
        for (let i = 0; i < 6; i++) w.solid(stone, [a[i], a[i + 1], c[i + 1], c[i]], 0, 0.2)
        for (let i = 0; i < 7; i++) {
          // Scrolls of leaves over the arch, thickest at the crown.
          const t = 36 + i * 18, k = 1 - Math.abs(i - 3) / 3
          const p = arc(u, 11.34, 1.5, t - 8, t + 8, 2), q = arc(u, 11.34, 1.78 + 0.5 * k, t - 5, t + 5, 2)
          w.solid(old, [p[0], p[1], p[2], q[2], [q[1][0], q[1][1] + 0.1], q[0]].reverse() as XY[], 0.05, 0.24)
        }
      }
      const q = G(x), hw = x ? 0.95 : 1.28, top = x ? 5.2 : 5.4, spring = top - hw
      if (D) g.w.solid(stone, headed(q, hw + 0.36, 0.3, top + 0.36, 'arch'), 0, 0.12)
      const d = D ? 0.18 : 0.06
      g.w.poly(door, headed(q, hw, 0.45, top, 'arch'), d)
      g.w.poly(glass, arc(q, spring + 0.1, hw - 0.14, 0, 180, D ? 10 : 6), d + 0.05)
      const wood = S.coat.door !== S.coat.tile
      if (x || !wood) {
        // Glazed leaves; the dark-painted doors are glazed nearly to the ground.
        const z0 = wood ? 1.95 : 1.55
        for (const k of [-1, 1]) g.w.rect(glass, q + k * hw * 0.5 - hw * 0.36, q + k * hw * 0.5 + hw * 0.36, z0, spring - 0.25, d + 0.05)
      } else if (D) for (const k of [-1, 1]) g.w.box(door, q + k * hw * 0.5 - hw * 0.34, q + k * hw * 0.5 + hw * 0.34, 1.15, 3.7, d, d + 0.08)
      if (D) {
        g.w.box(door, q - hw, q + hw, spring - 0.1, spring + 0.1, d, d + 0.12)
        relief(g.w, q, x ? 5.72 : 5.88, 0.8, x ? 0.45 : 0.5, 0.05)
      }
    }
    for (const x of [-7.2, -3.17, -1.95, 1.95, 3.17, 7.2]) {
      const [cx, cy] = m([C + x, pf - 0.55])
      box(stone, C + x - 0.6, pf - 1.15, C + x + 0.6, pf + 0.02, BAND, 7.45)
      if (D) {
        turned(stone, cx, cy, [[7.45, 0.5], [7.62, 0.52], [7.75, 0.42], [7.9, 0.46], [8, 0.37], [10.3, 0.37], [14.1, 0.31], [14.2, 0.37]], 12, true)
        box(stone, C + x - 0.42, pf - 0.97, C + x + 0.42, pf - 0.13, 14.38, 14.6, false)
        for (const v of [pf - 0.2, pf - 0.9]) for (const t of [-1, 1]) {
          const q = wall([C + x - 1, v], [C + x + 1, v], [C, v - 5])
          scroll(q.w, q.s(1 + t * 0.42), 14.3, 0.21, -0.1, 0.12)
        }
      } else turned(stone, cx, cy, [[7.45, 0.42], [14.2, 0.33], [14.3, 0.46], [14.6, 0.46]], 8, true)
    }
    // Iron balcony rails between the columns.
    if (D) for (const x of [-5.18, 0, 5.18]) {
      const n = 1.4, q = G(x)
      g.w.box(tile, q - n, q + n, 7.55, 7.65, -0.5, -0.4)
      g.w.box(tile, q - n, q + n, 6.6, 6.66, -0.5, -0.4)
      for (let i = 0; i <= 8; i++) g.w.box(tile, q - n + (i * n) / 4 - 0.03, q - n + (i * n) / 4 + 0.03, 6.6, 7.55, -0.48, -0.42)
    }
    // Steps.
    const n = D ? 3 : 1
    for (let i = 0; i < n; i++) box(old, C - 8.9 + i * 0.4, pf, C + 8.9 - i * 0.4, pf + 1.75 - i * 0.45, B, D ? 0.15 * (i + 1) : 0.42)

    // The coat of arms over the porch, with its supporters, and putti along the parapet.
    const v = pf - 0.3
    // Its stepped outline, (half-width, z) upwards; drawn in level strips, as it is not convex.
    const stepped: XY[] = [[3.6, RAIL], [3.5, 18.1], [2.9, 18.35], [2.75, 19.1], [2.2, 19.3], [2.05, 20.1], [2.35, 20.5], [1.7, 20.8], [1.75, 21.5], [1.2, 21.7], [0.9, 22.2]]
    const cs = wall([C - 5, v], [C + 5, v], mid)
    for (let i = 0; i + 1 < stepped.length; i++) {
      const [h0, z0] = stepped[i], [h1, z1] = stepped[i + 1], q: XY[] = [[5 - h0, z0], [5 + h0, z0], [5 + h1, z1], [5 - h1, z1]]
      cs.w.poly(old, q, 0.35)
      face(old, q.map(([x, z]) => cs.w.at(x, z, -0.5)), [0, -1, 0])
      for (const k of [-1, 1]) face(old, [cs.w.at(5 + k * h0, z0, -0.5), cs.w.at(5 + k * h0, z0, 0.35), cs.w.at(5 + k * h1, z1, 0.35), cs.w.at(5 + k * h1, z1, -0.5)], [cs.w.t[0] * k * (z1 - z0), cs.w.t[1] * k * (z1 - z0), h0 - h1])
    }
    face(old, [cs.w.at(4.1, 22.2, -0.5), cs.w.at(5.9, 22.2, -0.5), cs.w.at(5.9, 22.2, 0.35), cs.w.at(4.1, 22.2, 0.35)], [0, 0, 1])
    if (S.clock) {
      const K = wall([C - 5, pf], [C + 5, pf], mid)
      K.w.poly(white, ngon(5, 16.85, D ? 0.5 : 0.62, D ? 16 : 8), 0.12)
      if (D) { K.w.poly(old, ngon(5, 16.85, 0.6, 16), 0.08); K.w.rect(tile, 4.96, 5.04, 16.85, 17.22, 0.15); K.w.rect(tile, 5, 5.26, 16.81, 16.89, 0.15) }
    }
    if (!D) {
      cs.w.poly(stone, [[4.2, 20.6], [5, 19.75], [5.8, 20.6], [5.85, 21.7], [5, 21.95], [4.15, 21.7]], 0.42)
      for (const x of [-6.9, 6.9]) blob(old, [C + x, v, 18.5], [0.55, 0.45, 0.95], 5)
    } else {
      box(old, C - 2, pf - 0.5, C + 2, pf - 0.02, CORNICE, RAIL)
      // A moulded block with an inscription panel, garlanded, carries the shield.
      box(old, C - 1.75, v - 0.5, C + 1.75, v + 0.6, RAIL, 18.6); box(old, C - 1.95, v - 0.5, C + 1.95, v + 0.75, 18.6, 18.8)
      cs.w.solid(stone, [[4.2, 20.6], [5, 19.75], [5.8, 20.6], [5.85, 21.7], [5, 21.95], [4.15, 21.7]], 0.35, 0.75) // the shield
      blob(old, [C, v + 0.3, 19.3], [1.2, 0.4, 0.42], 8)
      blob(old, [C, v + 0.25, 22.35], [0.52, 0.42, 0.42], 8) // the crown
      blob(old, [C, v + 0.25, 22.8], [0.14, 0.14, 0.2], 6)
      for (const k of [-1, 1]) {
        const X = (x: number) => C + k * x
        blob(old, [X(1.45), v + 0.1, 20.55], [0.42, 0.4, 0.75]) // supporter's body
        blob(old, [X(1.35), v + 0.2, 21.5], [0.2, 0.2, 0.24])
        blob(old, [X(2.05), v + 0.15, 20], [0.75, 0.36, 0.36]) // legs
        blob(old, [X(1.95), v, 21.15], [0.24, 0.2, 0.75]) // wing or feathers
        blob(old, [X(2.75), v, 18.45], [0.75, 0.5, 0.85]); blob(old, [X(2.6), v + 0.1, 19.45], [0.24, 0.24, 0.3]) // trophies at its foot
        blob(old, [X(3.25), v + 0.15, 18.05], [0.42, 0.4, 0.45])
        blob(old, [X(7), v, 18.3], [0.52, 0.42, 0.72]); blob(old, [X(6.85), v + 0.1, 19.2], [0.24, 0.24, 0.27]) // corner putti
        blob(old, [X(5), v, 18.05], [0.36, 0.34, 0.5]); blob(old, [X(5), v + 0.05, 18.65], [0.2, 0.2, 0.22])
        for (const [x0, x1] of [[3.6, 4.7], [5.3, 6.5]]) for (let i = 0; i < 4; i++) {
          const t = (i + 0.5) / 4
          blob(old, [X(x0 + (x1 - x0) * t), v + 0.15, 17.85 - 0.12 * Math.sin(Math.PI * t) + 0.1], [0.2, 0.16, 0.15], 4)
        }
      }
    }
    // Flagstaff.
    const [fx, fy] = m([C, pf - 1.6])
    turned(white, fx, fy, D ? [[17, 0.11], [28, 0.09], [35.3, 0.05], [35.35, 0.11], [35.5, 0]] : [[18, 0.12], [35.4, 0.07]], D ? 6 : 3)

    // Vases and statues on the parapet.
    for (const k of [-1, 1]) {
      urn([C + k * 15.7, f + RP - 0.25], RAIL, 1.85, 0.55); urn([C + k * 22.9, f + RP - 0.25], RAIL, 1.85, 0.55)
      statue([C + k * 19.3, f + RP - 0.25], RAIL, 2.5, k as 1)
    }
  }
  for (const u of [l + 0.3, r - 0.3]) {
    urn([u, b + 0.3], RAIL, 1.75, 0.5)
    for (const v of [f - 7.6, f - 11.2]) urn([u, v], RAIL, 1.65, 0.46)
  }
  for (const y of S.faces) bays(y, mid)

  // ---------------------------------------------------------------- wings
  for (const [sgn, W] of [[-1, S.wings.left], [1, S.wings.right]] as [1 | -1, Wing][]) {
    const [IF, OF, OB, IB] = W.pavilion
    const pc: XY = [(IF[0] + OF[0] + OB[0] + IB[0]) / 4, (IF[1] + OF[1] + OB[1] + IB[1]) / 4]
    const lc: XY = [W.link.reduce((t, p) => t + p[0], 0) / W.link.length, W.link.reduce((t, p) => t + p[1], 0) / W.link.length]
    const link = ccw(W.link), pav = ccw(W.pavilion), K = W.skin ?? {}
    const back = K.back ?? ['stone', 'stone'], wing = P[back[0]]
    const near = (w: Wall, p: XY, q: XY) => {
      // Does this wall lie along the line p–q?
      const [a, b2] = [m(p), m(q)], n = Math.hypot(b2[0] - a[0], b2[1] - a[1])
      return [0, w.L].every((u) => { const c = w.at(u, 0, 0); return Math.abs((c[0] - a[0]) * (b2[1] - a[1]) - (c[1] - a[1]) * (b2[0] - a[0])) / n < 0.35 })
    }
    const skinned = (rg: XY[], z: number, pick: (w: Wall) => Skin | undefined) => rg.forEach((p, i) => {
      const w = new Wall(p, rg[(i + 1) % rg.length]), [g, u] = pick(w) ?? ['stone', 'stone']
      w.rect(P[g], 0, w.L, B, 6.1);
      w.rect(P[u], 0, w.L, 6.1, z)
      if (i === 0 && D) mould((q) => P[(pick(q) ?? ['stone'])[0]], rg, [[B, 0.08], [1.45, 0.08], [1.45, 0]]) // the plinth, mitred at the corners
    })
    skinned(link, LINK - 0.45, (w) => (near(w, W.front[0], W.front[1]) ? K.front : K.back))
    skinned(pav, LINK - 0.35, (w) => (near(w, IF, OF) || near(w, OF, OB) ? K.pavilion : K.pavilionBack ?? K.pavilion))
    const linkSkin = (w: Wall) => P[(near(w, W.front[0], W.front[1]) ? undefined : K.back?.[1]) ?? 'stone']
    const pavSkin = (w: Wall) => P[(near(w, IF, OF) || near(w, OF, OB) ? undefined : K.pavilionBack?.[1]) ?? 'stone']
    for (const [q, z, t, stone] of [[link, LINK - 0.5, LINK, linkSkin], [pav, LINK - 0.4, LINK + 0.12, pavSkin]] as [XY[], number, number, (w: Wall) => Part][]) {
      // The link's band ends a little lower, so that the two never share a plane where they meet.
      const zb = q === link ? 6.34 : 6.38
      mould(stone, q, D ? [[5.95, 0], [6.08, 0.15], [6.25, 0.24], [zb, 0.24], [zb, 0]] : [[6, 0], [6.35, 0.2], [6.4, 0]])
      mould(stone, q, D ? [[z, 0], [z + 0.15, 0.15], [z + 0.25, 0.4], [t, 0.52], [t, -0.4]] : [[z, 0], [t, 0.48], [t, -0.4]])
    }
    // The link's metal roof falls back from the parapet.
    const F = wall(W.front[0], W.front[1], lc)
    sheet.cap(up(grow(link, 0.1), LINK + 0.03), true)
    const [fa, fb] = [F.s(0), F.s(Math.hypot(W.front[1][0] - W.front[0][0], W.front[1][1] - W.front[0][1]))].sort((p, q) => p - q)
    F.w.box(stone, fa, fb, LINK, WING, -0.45, -0.05)
    face(sheet, [F.w.at(fa, WING, -0.45), F.w.at(fb, WING, -0.45), F.w.at(fb, LINK + 0.05, -3.6), F.w.at(fa, LINK + 0.05, -3.6)], [0, 0, 1])
    for (const x of [1.5, 4.9, 8.35]) light(F.w, F.s(x), 7.45, 10.5, 0.82)
    for (const x of [1.5, 8.35]) light(F.w, F.s(x), 2.55, 5.1, 0.82, 'seg')
    for (const x of W.linkCellar) light(F.w, F.s(x), 0.3, 1.1, 0.78, 'flat', 0, false)
    gate(F.w, F.s(4.9), { at: 4.9, hw: 1.6, top: 4.2, leaves: 'door' })
    relief(F.w, F.s(4.9), 5.15, 1.45, 0.75)
    for (const x of [2.9, 6.9]) { const p = F.w.at(F.s(x), 0, -0.25); urn([-p[0], p[1]], WING, 1.65, 0.44) }

    // The pavilion.
    for (const [a, c, n] of [[IF, OF, 2], [OF, OB, W.street ? 3 : 0]] as [XY, XY, number][]) {
      const L = Math.hypot(c[0] - a[0], c[1] - a[1]), xs = n === 2 ? [L / 2 - 1.95, L / 2 + 1.95] : n === 3 ? [L / 2 - 3.6, L / 2, L / 2 + 3.6] : []
      bays({ a, b: c, upper: xs, ground: xs, cellar: W.pavilionCellar ? xs : [] }, pc)
      if (D && !W.pavilionCellar && n === 2) { const { w, s } = wall(a, c, pc); for (const x of xs) w.box(stone, s(x) - 0.95, s(x) + 0.95, 0.3, 1.2, 0, 0.12) }
    }
    const top = grow(pav, -0.05)
    prism(stone, top, LINK + 0.1, WING + 0.15, null)
    const eave = grow(pav, -0.75)
    top.forEach((p, i) => { const j = (i + 1) % 4; face(tile, [[...p, WING + 0.15], [...top[j], WING + 0.15], [...eave[j], WING + 0.2], [...eave[i], WING + 0.2]], [0, 0, 1]) })
    {
      // A short ridge along the longer way.
      const q = eave, L = [0, 1].map((i) => Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1])), k = L[0] > L[1] ? 0 : 1
      const [a, b2, c, d] = [q[k], q[(k + 1) % 4], q[(k + 2) % 4], q[(k + 3) % 4]], half = L[1 - k] / 2, long = L[k]
      const tx = (b2[0] - a[0]) / long, ty = (b2[1] - a[1]) / long, zp = 16.3, z0 = WING + 0.2
      const m1: XY = [(a[0] + d[0]) / 2 + tx * half, (a[1] + d[1]) / 2 + ty * half], m2: XY = [(b2[0] + c[0]) / 2 - tx * half, (b2[1] + c[1]) / 2 - ty * half]
      const Z = (p: XY, z: number): V3 => [p[0], p[1], z]
      const cx = (a[0] + c[0]) / 2, cy = (a[1] + c[1]) / 2
      const outw = (p: XY, r2: XY): V3 => [(p[0] + r2[0]) / 2 - cx, (p[1] + r2[1]) / 2 - cy, 3]
      face(tile, [Z(a, z0), Z(b2, z0), Z(m2, zp), Z(m1, zp)], outw(a, b2)); face(tile, [Z(c, z0), Z(d, z0), Z(m1, zp), Z(m2, zp)], outw(c, d))
      face(tile, [Z(b2, z0), Z(c, z0), Z(m2, zp)], outw(b2, c)); face(tile, [Z(d, z0), Z(a, z0), Z(m1, zp)], outw(d, a))
    }
    {
      // The chimney stands square to the pavilion.
      const t = new Wall(m(IF), m(OF)).t, c = m(W.chimney), s = D ? 0.62 : 0.68
      const q = (k: number): XY[] => [[-k, -k], [k, -k], [k, k], [-k, k]].map(([a, b2]) => [c[0] + t[0] * a - t[1] * b2, c[1] + t[1] * a + t[0] * b2])
      prism(old, q(s), 15, D ? 17.45 : 17.8)
      if (D) { old.loft([up(q(s), 17.3), up(q(s + 0.14), 17.45), up(q(s + 0.14), 17.8)]); old.cap(up(q(s + 0.14), 17.8), true) }
    }
    const lerp2 = (a: XY, c: XY, t: number): XY => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t]
    const inn = (p: XY): XY => lerp2(p, pc, 0.07)
    const zt = WING + 0.15
    for (const p of [IF, OF, OB, IB]) urn(inn(p), zt, 1.7, 0.48)
    for (const t of [0.36, 0.66]) if (D || t < 0.5) urn(lerp2(inn(OF), inn(OB), t), zt, 1.6, 0.44)
    urn(lerp2(inn(OB), inn(IB), 0.5), zt, 1.6, 0.44)
    statue(lerp2(inn(IF), inn(OF), 0.5), zt, 2.3, sgn, true)

    if (W.annex) {
      const an = ccw(W.annex)
      prism(wing, an, B, 6.2, null)
      mould(stone, an, [[6.1, 0], [6.5, 0.2], [6.5, 0]])
      sheet.cap(up(an, 6.5), true)
    }
    const drawn = W.faces.map((y) => bays(y, lc))
    for (const { face: i, gate: g } of W.gates) gate(drawn[i].w, drawn[i].s(g.at), g)
  }

  return { P, D, C, m, at, wall, relief, scroll, headed, box, light, gate, urn, statue, blob, chimney, mould, balustrade, shelf, flat, ccw, slope, ze, bays,
    parts: swatches.map((s) => ({ part: parts.get(s)!, material: { ...s } })) }
}

/**
 * Set a finished palace on its ground: y = 0 is the lowest ground under it and
 * the pavement of the square lies `rise` higher, so the walls run down to 0.
 */
export function stand(parts: { part: Part; material: Swatch }[], rise = FOOT) {
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = part.pos[i] < B + 1e-4 ? 0 : part.pos[i] + rise
  return parts
}

/** The back's eleven bays, paired towards the ends. Metres from the middle. */
export const BACK = [-21.1, -17.5, -12.95, -9.4, -4.4, 0, 4.4, 9.4, 12.95, 17.5, 21.1]
/** The side's five bays, from the back corner. */
export const SIDE = [2.75, 6.3, 9.85, 13.4, 16.95]

/** A flight of steps up to a garden door, with iron rails. */
export function gardenSteps(K: ReturnType<typeof palace>, u: number, v: number, z: number) {
  const { box, P, D } = K
  box(P.old, u - 1.7, v - 1.9, u + 1.7, v, -FOOT, z)
  const n = D ? 4 : 1
  for (let i = 0; i < n; i++) box(P.old, u + 1.7, v - 1.75, u + 1.7 + ((n - i) * 1.5) / n, v - 0.15, -FOOT, D ? (z * (i + 1)) / (n + 1) : z * 0.5)
  if (!D) return
  for (const [a, b, c, d] of [[u - 1.7, v - 1.9, u + 1.7, v - 1.84], [u - 1.7, v - 1.9, u - 1.64, v]]) {
    box(P.tile, a, b, c, d, z + 0.85, z + 0.93)
    for (let i = 0; i <= 4; i++) { const x = a + ((c - a - 0.06) * i) / 4, y = b + ((d - b - 0.06) * i) / 4; box(P.tile, x, y, x + 0.06, y + 0.06, z, z + 0.85) }
  }
}

// ---------------------------------------------------------------- Christian VII's Palace
const ID = 'copenhagen-amalienborg-christian-vii'
const sandstone = finish('amalienborg-sandstone', 0xe6dabf)
const spec: Palace = {
  main: { l: -23.19, r: 24.19, f: 5.9, b: -13.45 },
  porch: { l: -7.43, r: 8.31, f: 7.26 },
  roof: { l: -21.69, r: 22.7, f: 4.4, b: -11.95 },
  coat: {
    stone: sandstone, render: sandstone, white: sandstone,
    old: finish('amalienborg-weathered', 0xa79c8a), tile: finish('amalienborg-tile', 0x4e5158),
    glass: PALETTE.window, door: finish('amalienborg-oak', 0xb98548), sheet: PALETTE.copper, dormer: sandstone,
  },
  chimneys: [{ u: 0.47, v: -3.8, w: 2, d: 1.1 }, { u: 12.3, v: -3.85, w: 2.1, d: 1.55, pale: 'white' }, { u: -10.56, v: -3.7, w: 2.1, d: 1.55 }],
  rendered: [false, false, false],
  faces: [
    { a: [24.2, -13.45], b: [-23.18, -13.45], attic: BACK.map((x) => 23.69 + x), upper: BACK.filter((x) => Math.abs(x) > 5).map((x) => 23.69 + x), round: [-4.4, 0, 4.4].map((x) => 23.69 + x),
      ground: BACK.filter((x) => x).map((x) => 23.69 + x), cellar: BACK.filter((x) => x).map((x) => 23.69 + x) },
    { a: [24.2, -13.45], b: [24.19, 5.9], attic: SIDE, upper: SIDE.slice(0, 4), ground: SIDE.slice(0, 4), cellar: [6.3, 13.4] },
    { a: [-23.18, -13.45], b: [-23.19, 5.9], attic: SIDE, upper: SIDE.slice(0, 4), ground: SIDE.slice(0, 3) },
  ],
  wings: {
    left: {
      link: [[-23.19, 5.27], [-29.59, 11.78], [-35.21, 6.29], [-30.31, 1.26], [-23.19, 1.23]],
      front: [[-23.19, 5.27], [-29.59, 11.78]],
      pavilion: [[-29.28, 12.08], [-35.9, 18.85], [-44.4, 10.4], [-37.86, 3.7]],
      chimney: [-36.9, 11.25],
      annex: [[-30.62, 1.58], [-33.66, 4.7], [-37.15, 1.31], [-34.1, -1.81]],
      linkCellar: [1.5], pavilionCellar: false, street: false, gates: [],
      faces: [{ a: [-37.86, 3.7], b: [-44.4, 10.4], upper: [2.5, 6.6] }],
    },
    right: {
      link: [[24.18, 4.53], [31.46, 11.63], [37.05, 5.93], [32.03, 1.05], [24.18, 1.02]],
      front: [[24.18, 4.53], [31.46, 11.63]],
      pavilion: [[31.05, 12.05], [37.19, 18.03], [46.0, 8.9], [39.92, 2.99]],
      chimney: [38.55, 10.5],
      linkCellar: [1.5], pavilionCellar: false, street: true,
      faces: [
        { a: [24.18, 1.02], b: [32.03, 1.05], upper: [5.2], ground: [2.3, 5.2] },
        { a: [32.03, 1.05], b: [37.05, 5.93], upper: [1.6, 5.2], ground: [] },
        { a: [39.92, 2.99], b: [46, 8.9], upper: [2.4, 6], ground: [] },
      ],
      gates: [{ face: 1, gate: { at: 2.9, hw: 1.5, top: 4.2, leaves: 'open' } }],
    },
  },
}

function build(D: boolean) {
  const K = palace(spec, D)
  const { wall, P, D: d } = K
  // The garden door in the middle of the back, up its steps.
  const back = wall([24.2, -13.45], [-23.18, -13.45], [0, 0]), u = back.s(23.69)
  back.w.poly(P.white, [[u - 0.8, 1.6], [u + 0.8, 1.6], [u + 0.8, 5.2], [u - 0.8, 5.2]], 0.08)
  back.w.rect(P.glass, u - 0.65, u + 0.65, 2.5, 5.05, 0.13)
  gardenSteps(K, 0.5, -13.45, 1.6)
  // The cellar door on the yard side, under a small curved hood.
  const side = wall([24.2, -13.45], [24.19, 5.9], [0, 0]), y = side.s(9.85)
  side.w.rect(P.tile, y - 0.7, y + 0.7, -FOOT, 1.75, d ? 0.13 : 0.07)
  if (d) side.w.solid(P.old, [[y - 1.2, 1.85], [y + 1.2, 1.85], [y + 0.7, 2.2], [y - 0.7, 2.2]], 0, 0.9)
  return stand(K.parts)
}

if (import.meta.main) {
  const extras = { landmark: "Christian VII's Palace, Amalienborg, Copenhagen", height: 35.9 }
  ship(ID, ID, build(false), extras, 8000, 250_000)
  ship(ID, `${ID}.detail`, build(true), extras, 40000, 1_500_000)
}
