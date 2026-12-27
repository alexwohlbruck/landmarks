/**
 * Vantage South End, 1100 S. Tryon St, South End, Charlotte: two 11-storey
 * office towers either side of a landscaped courtyard on Carson Blvd
 * (Vision Ventures / Childress Klein, completed 2021) — procedural, CC0-1.0.
 * bun generators/clt-vantage-south-end.ts writes the low model and .detail.glb.
 *
 * The two towers are different designs, so one model draws both:
 *  - West Tower (Winnifred St side; LendingTree, signs on the crown): a long
 *    wedge of pale reflective glass, its glass box cantilevered over a
 *    colonnade of round columns at the Carson Blvd end (Sixty Vines below),
 *    on a charcoal-brick base; its south part, toward the parking deck, is a
 *    grey precast grid with punched windows.
 *  - East Tower (S. Tryon St side; The Hartford, Alston & Bird, Grant
 *    Thornton): the same height and glass, with the courtyard face broken by
 *    a stack of angled, recessed balconies (the "sawtooth" seen from Carson),
 *    on a one-storey charcoal-brick base; its south part is precast too.
 * The plan reads as two mirrored wedges opening the courtyard toward Carson.
 *
 * Evidence:
 *  - OSM: way/1059944465 (West Tower, height 51, 11 levels), way/1059944467
 *    (East Tower, height 51, 11 levels). No building:parts. The parking deck
 *    way/875274994 (across Vantage Park Dr) is not drawn and not replaced.
 *  - USGS NAIP (public domain) for the plan, the white roofs, the mechanical
 *    screens on each roof and the stepped courtyard face of the East Tower.
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016 (1 m): flown before the
 *    towers were built, so used for the ground only. Ground under the
 *    footprints rises ~1.4 m from the West Tower's Winnifred face (y = 0) to
 *    the East Tower.
 *  - Photos (Wikimedia Commons, City Dweller 2, CC BY-SA 4.0, May 2024):
 *    https://commons.wikimedia.org/wiki/File:Vantage_South_End_viewed_from_the_Crown_of_the_Queen_City_Mid-May_2024.jpg (both towers from the north-east)
 *    https://commons.wikimedia.org/wiki/File:Vantage_South_End_from_The_Roman_Catholic_Diocese_Pastoral_Center_Mid-May_2024.jpg (West Tower from the north-west)
 *    https://commons.wikimedia.org/wiki/File:Vantage_South_End_along_Winnifred_Early_May_2024.jpg (West Tower, north corner, colonnade)
 *    https://commons.wikimedia.org/wiki/File:Vantage_South_End_along_South_Church_St_Mid-May_2024.jpg (West Tower from the west)
 *    https://commons.wikimedia.org/wiki/File:Vantage_South_End_Courtyard_on_West_Carson_Early_May_2024.jpg (courtyard: both towers' Carson ends, the sawtooth)
 *    https://commons.wikimedia.org/wiki/File:Vantage_South_End_sculptures_Mid-May_2024.jpg (East Tower courtyard face, brick base)
 *    https://commons.wikimedia.org/wiki/File:Vantage_South_End_along_West_Carson_Blvd_Mid-May_2024.jpg (West Tower cantilever and columns)
 *    https://commons.wikimedia.org/wiki/File:Vantage_South_End_from_South_Tryon_St_near_West_Morehead_St_Mid-May_2024.jpg (East Tower from up Tryon)
 *
 * SIGNS (December 2026 rework; lettered as the exception STYLE.md allows for
 * famous signs, at the owner's request). All three stand about a metre off the
 * glass, astride the top floor's fin, white with near-black returns:
 *  - "lendingtree" with its green leaf, on the West Tower's Carson Blvd
 *    (north-east) and Winnifred St (north-west) faces, 10.4 m long: traced from
 *    the Pastoral Center photo, checked against the Winnifred one, rectified on
 *    the fitted faces. LendingTree was still based here in mid-2026.
 *  - "THE HARTFORD" with its stag, on the East Tower's north-east face, 9.3 m
 *    long: traced from the South Tryon photo. That photo is soft, so the stag
 *    is a plain silhouette with two antlers.
 * The tenants' small plaques on the podium (Alston & Bird, Grant Thornton) and
 * the restaurants' signs are left out. No open night photo was found, so the
 * signs are left unlit.
 *
 * Heights: roofs 51 m above each tower's own ground (OSM height). MEASURED on
 * four of the photos, solving the cameras together against the plan (1 to 3 px):
 * storeys of 4.13 +- 0.05 m, the slab-edge fins 1.55 m below the top and every
 * storey under it, the East Tower 1.5 m above the West, the signs, and the line
 * where glass gives way to precast (model y = 0; it was at -10 on the West
 * Tower and missing on the East). The fins are dark on the two street faces and
 * pale on the others, with short dark ends at the street corners.
 * Estimated from the photos: the West Tower's glass box starting at 10.5 m and
 * its colonnade 9 m deep, the East Tower's brick base (6.5 m), the balcony
 * notches (position and size), the mechanical screens (4 m tall, plan from
 * NAIP), mullion spacing. The towers' published height was not found.
 *
 * The low model draws every second fin and pairs the storeys; the detail model
 * has them all. Doubts: no photo of the Vantage Park Dr ends; the East Tower's
 * Tryon face is seen only at a slant.
 *
 * Model frame: bearing 41 (model +y runs north-east along Winnifred St and
 * S. Tryon St; +x is south-east, toward Tryon); metres above the base.
 * Anchor: area centroid of the two towers.
 *
 * Exports the curtain-wall helpers used by clt-dfa-building and clt-110-east.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { triangulate } from './chi-aon-center'
import { strokes, type Pt } from './lettering'
import { save } from './avl-city-hall'
import { type Built, type XY, cap, clean, clip, prism, quad, softBox, tri, write } from './clt-highland-park-mill-3'

export type Face = { A: XY; B: XY; u: XY; o: XY; L: number }
export function facesOf(P: XY[]): Face[] {
  const Q = clean(P)
  return Q.map((A, i) => {
    const B = Q[(i + 1) % Q.length], L = Math.hypot(B[0] - A[0], B[1] - A[1])
    return { A, B, L, u: [(B[0] - A[0]) / L, (B[1] - A[1]) / L] as XY, o: [(B[1] - A[1]) / L, (A[0] - B[0]) / L] as XY }
  })
}
/** A point on a face: `s` along it, `d` out from it, at height z. */
export const at = (f: Face, s: number, d: number, z: number): V3 => [f.A[0] + f.u[0] * s + f.o[0] * d, f.A[1] + f.u[1] * s + f.o[1] * d, z]
/** A flat panel on a face, from s0 to s1 along it, z0..z1, `d` proud. */
export function panel(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d = 0.05) {
  quad(p, at(f, s0, d, z0), at(f, s1, d, z0), at(f, s1, d, z1), at(f, s0, d, z1), [f.o[0], f.o[1], 0])
}
/** A shallow box standing `d` proud of a face: a ledge, a mullion, a fin. */
export function ledge(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d: number) {
  const N: V3 = [f.o[0], f.o[1], 0]
  quad(p, at(f, s0, d, z0), at(f, s1, d, z0), at(f, s1, d, z1), at(f, s0, d, z1), N)
  quad(p, at(f, s0, 0, z1), at(f, s1, 0, z1), at(f, s1, d, z1), at(f, s0, d, z1), [0, 0, 1])
  quad(p, at(f, s0, 0, z0), at(f, s1, 0, z0), at(f, s1, d, z0), at(f, s0, d, z0), [0, 0, -1])
  quad(p, at(f, s0, 0, z0), at(f, s0, d, z0), at(f, s0, d, z1), at(f, s0, 0, z1), [-f.u[0], -f.u[1], 0])
  quad(p, at(f, s1, 0, z0), at(f, s1, d, z0), at(f, s1, d, z1), at(f, s1, 0, z1), [f.u[0], f.u[1], 0])
}
/** Walls of a ring between two heights (no lid). */
export function walls(p: Part, P: XY[], z0: number, z1: number) { prism(p, P, z0, z1, null) }
/**
 * A coped parapet: a pale lip `w` wide on top of the wall at `z`, an inner
 * face down to the roof deck at `z - h`, and the deck itself.
 */
export function parapet(trim: Part, inner: Part, roof: Part, P: XY[], z: number, h: number, w = 0.5) {
  for (const f of facesOf(P)) {
    quad(trim, at(f, 0, 0.08, z), at(f, f.L, 0.08, z), at(f, f.L, -w, z), at(f, 0, -w, z), [0, 0, 1])
    quad(trim, at(f, 0, 0.08, z - 0.6), at(f, f.L, 0.08, z - 0.6), at(f, f.L, 0.08, z), at(f, 0, 0.08, z), [f.o[0], f.o[1], 0])
    quad(inner, at(f, 0, -w, z), at(f, f.L, -w, z), at(f, f.L, -w, z - h), at(f, 0, -w, z - h), [-f.o[0], -f.o[1], 0])
  }
  cap(roof, P, z - h)
}
/**
 * A curtain wall over a face between z0 and z1: pale floor lines every
 * `every` metres (one per two or three storeys) and mullions every `pitch`,
 * standing `d` proud of the glass.
 */
export function curtain(trim: Part, f: Face, s0: number, s1: number, z0: number, z1: number, every: number, pitch: number, d = 0.12, lw = 0.45) {
  for (let z = z0 + every; z < z1 - 1.5; z += every) ledge(trim, f, s0, s1, z - lw / 2, z + lw / 2, d)
  const n = Math.max(1, Math.round((s1 - s0) / pitch))
  for (let k = 1; k < n; k++) {
    const s = s0 + (k * (s1 - s0)) / n
    ledge(trim, f, s - 0.18, s + 0.18, z0, z1, d * 0.8)
  }
}
/** A round column, smooth-shaded. */
export function column(p: Part, c: XY, r: number, z0: number, z1: number, seg = 10) {
  for (let i = 0; i < seg; i++) {
    const a0 = (i / seg) * 2 * Math.PI, a1 = ((i + 1) / seg) * 2 * Math.PI
    const P = (a: number, z: number): V3 => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z]
    const N = (a: number): V3 => [Math.cos(a), Math.sin(a), 0]
    p.tri(P(a0, z0), P(a1, z0), P(a1, z1), undefined, undefined, undefined, [N(a0), N(a1), N(a1)])
    p.tri(P(a0, z0), P(a1, z1), P(a0, z1), undefined, undefined, undefined, [N(a0), N(a1), N(a0)])
  }
}
/** A flat triangle on a face (flush recess, sign), `d` proud. */
export function flushTri(p: Part, f: Face, a: [number, number], b: [number, number], c: [number, number], d = 0.06) {
  tri(p, at(f, a[0], d, a[1]), at(f, b[0], d, b[1]), at(f, c[0], d, c[1]), [f.o[0], f.o[1], 0])
}

/** Write, with anything below the base (buried wall feet) raised to y = 0. */
export async function writeAtBase(b: Built, budget = 5000) {
  for (const { part } of b.parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = Math.max(0, part.pos[i])
  await write(b, budget)
}

// ---------------------------------------------------------------------------

const GLASS = windowVariant(2, 0x93afcb)
const DARK = finish('vantage-brick', 0x6b7078)
const WHITE = finish('vantage-white', 0xe4e8ea)
const PRECAST = finish('vantage-precast', 0xb9bcbd)
const LEAF = finish('vantage-lendingtree-green', 0x2f8f70)

/** Ground above base (lidar): ~0 on Winnifred, rising ~1.4 m to the East Tower. */
const ground = (x: number) => Math.max(0, Math.min(1.5, 0.024 * (x + 48)))

const WEST: XY[] = [[-49.8, -37.9], [-8.3, -37.8], [-8.7, -16.3], [-26.1, 49.3], [-49.0, 53.5]]
const EAST: XY[] = [[9.9, -37.6], [53.2, -37.7], [50.9, 36.1], [24.5, 41.2], [10.2, -16.3]]
const H = 51
const STOREY = 4.13
/** Where glass gives way to the precast grid, and the top fin's depth below the roof. */
const SPLIT = 0, FIN = 1.55

// --- The signs' letters: centre-lines in metres on the sign, traced from the rectified photos.

/** Points of an ellipse about c from angle a0 (degrees), turning `sweep`. */
const bow = (c: Pt, rx: number, ry: number, a0: number, sweep: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + (sweep * i) / n) * Math.PI) / 180; return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)] as Pt })

/** "lendingtree", the l's left edge at 0, baseline 0; x-height 1.25, ascender 1.72. */
function lendingtree(fine: boolean): Pt[][] {
  const n = fine ? 14 : 7, m = fine ? 5 : 3, X = 1.12, lo = 0.13, out: Pt[][] = []
  const e = (x: number) => out.push([[x - 0.42, 0.6], [x + 0.42, 0.6], ...bow([x, 0.625], 0.43, 0.5, 8, 292, n)])
  const nn = (x: number, w: number) => out.push([[x, 0], [x, X + 0.08]], [[x, 0.78], ...bow([x + w - 0.36, 0.78], 0.36, X - 0.78, 110, -110, m), [x + w, 0]])
  out.push([[0.15, 1.72], [0.15, 0.3], [0.2, 0.02]])
  e(0.93)
  nn(1.7, 0.73)
  out.push([[3.75, 1.72], [3.75, 0]], [[3.75, X], ...bow([3.3, 0.625], 0.44, 0.5, 80, 200, n), [3.75, lo]])
  out.push([[4.17, 0], [4.17, 1.22]])
  nn(4.52, 0.73)
  out.push([[6.43, X], ...bow([5.98, 0.65], 0.44, 0.48, 80, 200, n), [6.43, 0.18]], [[6.43, X], [6.43, 0.05], ...bow([6.1, -0.02], 0.33, 0.28, -10, -80, m), [5.72, -0.27]])
  out.push([[6.95, 1.62], [6.95, 0.38], ...bow([7.17, 0.35], 0.22, 0.22, 190, 80, m), [7.38, 0.13]], [[6.95, X], [7.4, X]])
  out.push([[7.62, 0], [7.62, X + 0.08]], [[7.62, 0.8], ...bow([7.98, 0.8], 0.36, X - 0.8, 160, -70, m), [8.2, X]])
  e(8.78); e(9.95)
  return out
}
/** The leaf over its i, and the arrow in it. */
const LEAF_SHAPE: Pt[] = [[4.27, 1.32], [4.74, 1.32], [5.11, 1.38], [5.34, 1.56], [5.46, 1.86], [5.59, 2.87], [4.89, 2.79], [4.49, 2.67], [4.17, 2.42], [4.03, 2.07], [4.01, 1.39], [4.82, 2.15], [4.36, 1.97], [4.39, 2.32], [4.69, 2.47], [5.27, 2.57], [5.21, 2.02], [5.07, 1.79], [4.84, 1.72], [4.57, 1.72]]

/** "THE" over "HARTFORD", the box's left edge at 0, HARTFORD's baseline 0; capitals 0.86 tall. */
function hartford(fine: boolean): Pt[][] {
  const h = 0.86, b = 0.08, t = h - b, n = fine ? 5 : 3, out: Pt[][] = []
  const at = (x: number, y: number, ...ps: Pt[][]) => { for (const p of ps) out.push(p.map(([u, v]) => [x + u, y + v] as Pt)) }
  const T = (x: number, y: number) => at(x, y, [[0, t], [0.78, t]], [[0.39, t], [0.39, 0]])
  const HH = (x: number, y: number) => at(x, y, [[0, 0], [0, h]], [[0.63, 0], [0.63, h]], [[0, h / 2], [0.63, h / 2]])
  const R = (x: number) => at(x, 0, [[0, 0], [0, t], [0.22, t], ...bow([0.22, 0.6], 0.24, t - 0.6, 90, -180, n), [0, 0.42]], [[0.2, 0.42], [0.56, 0]])
  T(2.0, 1.07); HH(3.02, 1.07); at(4.06, 1.07, [[0.46, b], [0, b], [0, t], [0.46, t]], [[0, h / 2], [0.4, h / 2]])
  HH(2.12, 0); at(3.06, 0, [[0, 0], [0.38, h], [0.76, 0]], [[0.14, 0.24], [0.62, 0.24]]); R(4.16); T(4.8, 0)
  at(5.9, 0, [[0, 0], [0, t], [0.48, t]], [[0, 0.42], [0.42, 0.42]])
  out.push(bow([6.98, h / 2], 0.41, h / 2 - b, 90, 360, fine ? 16 : 10)); out[out.length - 1].pop(); out[out.length - 1].push(out[out.length - 1][0])
  R(7.76); at(8.66, 0, [[0, b], [0, t], [0.22, t], ...bow([0.22, h / 2], 0.4, h / 2 - b, 90, -180, n + 1), [0, b]])
  return out
}
/** The stag in its box: the dark field, the white base and the animal. */
const STAG: Pt[] = [[0.3, 0.18], [0.56, 0.18], [0.72, 0.32], [1.2, 0.46], [1.56, 0.42], [1.56, 1.2], [1.46, 1.36], [1.48, 1.62], [1.42, 1.8], [1.08, 1.8], [1.06, 1.56], [1.1, 1.34], [0.92, 1.1], [0.42, 0.98], [0.26, 0.78], [0.31, 0.55], [0.48, 0.36]]

function buildVantage(detail: boolean): Built {
  const glass = new Part(), win = new Part(), dark = new Part(), white = new Part(), pre = new Part(), green = new Part()
  const step = detail ? 1 : 2
  /** Heights of the slab-edge fins between z0 and the top. */
  const fins = (z0: number, top: number) => {
    const out: { z: number; k: number }[] = []
    for (let k = detail ? 0 : 1; top - FIN - k * STOREY > z0 + 1.5; k += step) out.push({ z: top - FIN - k * STOREY, k })
    return out
  }
  /** A glass face: mullions, and its fins, dark from s0 to s1 on a street front and pale elsewhere. */
  const curtainWall = (f: Face, z0: number, top: number, darkRun: (k: number) => [number, number]) => {
    const n = Math.max(1, Math.round(f.L / (detail ? 3.1 : 9)))
    for (let k = 1; k < n; k++) { const s = (k * f.L) / n, w = detail ? 0.06 : 0.14; panel(white, f, s - w, s + w, z0, top - 0.6, 0.05) }
    const h = detail ? 0.22 : 0.3
    for (const { z, k } of fins(z0, top)) {
      const [a, b] = darkRun(k)
      if (b > a) ledge(dark, f, a, b, z - h, z + h, 0.45)
      if (a > 0.01) panel(white, f, 0, a, z - h, z + h, 0.1)
      if (b < f.L - 0.01) panel(white, f, b, f.L, z - h, z + h, 0.1)
    }
  }
  /** A precast face: a window to a bay and storey, and the brick band along the top. */
  const grid = (f: Face, z0: number, top: number) => {
    const n = Math.floor(f.L / 3.6), s0 = (f.L - n * 3.6) / 2
    for (let k = 0; k < n; k++) for (let j = 0; top - 2.2 - (j + 1) * STOREY > z0 - 1; j += step) {
      const z = top - 2.2 - j * STOREY
      panel(win, f, s0 + 3.6 * k + 0.6, s0 + 3.6 * (k + 1) - 0.6, Math.max(z0 + 0.5, z - step * STOREY + 1.1), z)
    }
    panel(dark, f, 0, f.L, top - 1.7, top - 0.6, 0.1)
  }
  const isCut = (f: Face) => Math.abs(f.o[1]) > 0.99 && Math.abs(f.A[1] - SPLIT) < 0.1 && Math.abs(f.B[1] - SPLIT) < 0.1
  /** One tower's walls above z0: glass to the north of the split, precast to the south. */
  const tower = (P: XY[], z0: number, top: number, darkRun: (f: Face, k: number) => [number, number]) => {
    for (const f of facesOf(clip(P, [0, SPLIT], [1, 0]))) {
      if (isCut(f)) continue
      panel(glass, f, 0, f.L, z0, top - 0.6, 0)
      curtainWall(f, z0, top, (k) => darkRun(f, k))
    }
    for (const f of facesOf(clip(P, [0, SPLIT], [-1, 0]))) {
      if (isCut(f)) continue
      panel(pre, f, 0, f.L, z0, top - 0.6, 0)
      grid(f, z0, top)
    }
    parapet(white, white, white, P, top, 1.6)
  }
  /** Base windows along a face, `rows` of heights above the ground at each bay. */
  const shopfront = (f: Face, rows: (gz: number) => [number, number][]) => {
    const n = Math.floor(f.L / 6.2), s0 = (f.L - n * 6.2) / 2
    for (let k = 0; k < n; k++) {
      const s = s0 + 6.2 * (k + 0.5)
      for (const [a, b] of rows(ground(f.A[0] + f.u[0] * s))) panel(win, f, s - 2.4, s + 2.4, a, b)
    }
  }
  /**
   * Lettering `off` metres out from a face, its u = 0 at `s` along it and its baseline at z:
   * white faces over near-black returns, which outline each letter as on the real signs.
   */
  const letters = (f: Face, s: number, z: number, off: number, paths: Pt[][], width: number) => {
    const place = (u: number, v: number, w: number): V3 => at(f, s + u, off + w, z + v), rim = detail ? 0.09 : 0.2
    strokes(dark, paths, { width: width + rim, depth: detail ? 0.25 : 0, place, flat: !detail })
    strokes(white, paths, { width, depth: detail ? 0.29 : 0.06, place, flat: true })
  }
  const shape = (p: Part, f: Face, s: number, z: number, off: number, ring: Pt[], sides = 0) => {
    const area = ring.reduce((t, a, i) => { const b = ring[(i + 1) % ring.length]; return t + a[0] * b[1] - b[0] * a[1] }, 0)
    const R = area > 0 ? ring : [...ring].reverse(), N: V3 = [f.o[0], f.o[1], 0], P = (q: Pt, d: number) => at(f, s + q[0], d, z + q[1])
    for (const [a, b, c] of triangulate(R)) tri(p, P(R[a], off), P(R[b], off), P(R[c], off), N)
    if (sides) R.forEach((a, i) => { const b = R[(i + 1) % R.length]; dark.quad(P(a, off - sides), P(b, off - sides), P(b, off), P(a, off)) })
  }

  // --- West Tower.
  {
    const g = ground(-49), top = g + H, box = g + 10.5
    // Dark fins the length of Winnifred St; on Carson only their stepped ends at the corner.
    tower(WEST, box, top, (f, k) => f.o[0] < -0.9 ? [0, f.L] : f.o[1] > 0.9 ? [f.L - Math.min(f.L, 1.5 + 1.2 * k), f.L] : [0, 0])
    walls(dark, WEST, box - 0.9, box) // the slab edge under the box
    cap(dark, WEST, box - 0.9, false)
    // Brick base, set back under the box; the Carson end opens as a
    // colonnade 9 m deep, with round columns carrying the box.
    const base: XY[] = [[-49.3, -37.4], [-8.8, -37.3], [-9.2, -16.3], [-24.5, 41.0], [-48.6, 44.5]]
    walls(dark, base, -0.6, box - 0.9)
    for (const f of facesOf(base)) if (f.L >= 10) shopfront(f, (gz) => [[gz + 0.3, g + 5.4], [g + 6.3, box - 1.6]])
    for (const c of [[-46.2, 51.2], [-37.0, 49.8], [-28.0, 48.0], [-47.0, 47.5]] as XY[]) column(pre, c, 0.55, -0.6, box - 0.9, detail ? 14 : 8)
    // Mechanical screen (NAIP: a long box down the roof's middle).
    softBox(pre, [[-36, -24], [-21, -24], [-21, 20], [-36, 20]], top - 1.6, top + 3.2, 0.4, pre)

    const F = facesOf(WEST), word = lendingtree(detail)
    for (const [f, s] of [[F.find((q) => q.o[1] > 0.9)!, 6.95], [F.find((q) => q.o[0] < -0.9)!, 8.15]] as [Face, number][]) {
      letters(f, s, top - 2.75, 0.8, word, detail ? 0.27 : 0.29)
      shape(green, f, s, top - 2.75, detail ? 1.12 : 0.92, LEAF_SHAPE, detail ? 0.28 : 0)
    }
  }

  // --- East Tower.
  {
    const g = ground(10), top = ground(30) + H, base = g + 6.5
    const F = facesOf(EAST)
    tower(EAST, base, top, (f, k) => f.o[0] > 0.9 ? [0, f.L] : f.o[1] > 0.9 ? [0, Math.min(f.L, 0.9 + 1.3 * k)] : [0, 0])
    walls(dark, EAST, -0.6, base)
    for (const f of F) {
      panel(white, f, 0, f.L, base - 0.5, base, 0.1)
      shopfront(f, (gz) => [[Math.max(gz + 0.3, g + 0.4), base - 1.0]])
    }
    // The courtyard face's angled balcony recesses: a staggered stack of
    // dark wedges, one per storey, up to the precast (the courtyard photos).
    const yard = F.find((f) => f.o[0] < -0.9 && f.L > 40)!
    for (let k = 1; top - FIN - k * STOREY > base + 0.5; k++) {
      const z = top - FIN - k * STOREY + 0.35, s = 29 + (k % 2 ? -4 : 4) // on the glass, short of the precast at 42 m
      flushTri(win, yard, [s - 9, z], [s + 9, z], [k % 2 ? s - 9 : s + 9, z + 3.4], 0.14)
    }
    softBox(pre, [[24, -24], [39, -24], [39, 18], [24, 18]], top - 1.6, top + 3.2, 0.4, pre)

    const f = F.find((q) => q.o[1] > 0.9)!, s = 9.12, z = top - 2.2
    letters(f, s, z, 0.8, hartford(detail), detail ? 0.16 : 0.18)
    shape(dark, f, s, z, detail ? 1.05 : 0.82, [[0, 0.02], [1.6, 0.02], [1.6, 1.15], [0, 1.15]], detail ? 0.25 : 0)
    panel(white, f, s, s + 1.6, z + 0.02, z + 0.2, detail ? 1.07 : 0.9)
    shape(white, f, s, z, detail ? 1.09 : 0.95, STAG)
    strokes(white, [[[1.12, 1.76], [0.8, 1.82], [0.56, 2.02]], [[1.4, 1.76], [1.72, 1.88], [1.9, 2.08]], ...(detail ? [[[0.84, 1.8], [0.76, 2.04]], [[1.64, 1.86], [1.7, 2.06]]] as Pt[][] : [])], { width: 0.1, depth: 0.15, place: (u, v, w) => at(f, s + u, (detail ? 0.94 : 0.8) + w, z + v), flat: true })
  }

  return {
    id: 'clt-vantage-south-end', name: 'Vantage South End', anchor: [0, 0] as XY, height: ground(30) + H + 3.2,
    parts: [
      { part: glass, material: GLASS },
      { part: win, material: PALETTE.window },
      { part: dark, material: DARK },
      { part: white, material: WHITE },
      { part: pre, material: PRECAST },
      { part: green, material: LEAF },
    ],
  }
}

/** Write the low and the detail model, both with buried wall feet raised to y = 0. */
export async function writeLevels(build: (detail: boolean) => Built, anchor: [number, number], bearing: number) {
  for (const detail of [false, true]) {
    const b = build(detail)
    for (const { part } of b.parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = Math.max(0, part.pos[i])
    await save(b.id, b.name, anchor, bearing, b.parts, detail)
  }
}

if (import.meta.main) await writeLevels(buildVantage, [35.2196437, -80.8535481], 41)
