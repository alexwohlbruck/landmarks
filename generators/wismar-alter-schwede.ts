/**
 * Alter Schwede, Am Markt 20/21, Wismar: the oldest town house on the market
 * square, about 1380, a Brick Gothic stepped gable: original procedural
 * geometry, CC0-1.0.
 * bun generators/wismar-alter-schwede.ts
 * Writes models/wismar-alter-schwede.glb (Low) and .detail.glb (High).
 *
 * Model frame: the gable looks to -x (west, onto the Markt), y to the north,
 * z up, metres; bearing 2.44 (the chord of the market front in the cadastre).
 * Origin = the centroid of the house's own lot, 11.4670273 E, 53.8913091 N.
 *
 * Which building it is
 * OSM's way/88515013 "Alter Schwede" covers TWO houses: this one on its south
 * half and the white stepped gable of Am Markt 22 ("Zur Wasserkunst") on its
 * north half. The cadastre (ALKIS) draws the party wall and gives the house
 * numbers 20/21 and 22; the orthophoto and the surface model show two
 * parallel roofs with a valley between. Only the southern house is modelled.
 * Listing the way in `replaces` also takes No. 22 off the map.
 *
 * What makes it the Alter Schwede, and how each is drawn
 * 1. The screen gable in three steps, 17 m high, its upper lancets open to
 *    the sky: real openings through a 0.5 m wall.
 * 2. Four half-octagonal piers with leafy dark canopies at every tier, ending
 *    in octagonal turrets with a finial.
 * 3. Five tiers of cusped lancets under dark glazed hoods, six to a tier
 *    below: windows, blind ones (tier 3, inner) and open ones.
 * 4. The dark frieze over the ground floor.
 * 5. The stepped, glazed portal, black boards in it with the Schwedenkopf in
 *    its niche, between two black nine-light windows under timber lintels.
 * 6. The steep roof of dark grey-brown tiles behind, lead gutters along both sides, and
 *    the arched brick wall across the gutter to No. 22.
 * Left out: the lettering (too small), parasols, flags and chairs, leaded
 * panes, downpipes' hoppers, three tiny roof lights.
 *
 * Night: no floodlight in the dusk photo; the windows glow, and so do the
 * open door and the head in its lit niche.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/88515013.
 * - (c) GeoBasis-DE/M-V: ALKIS cadastral map (building outline and lot),
 *   https://www.geodaten-mv.de/dienste/alkis_wms; DOM1 surface model,
 *   https://www.geodaten-mv.de/dienste/dom_wcs; DGM bare earth,
 *   https://www.geodaten-mv.de/dienste/dgm_wcs; digital orthophoto 20 cm,
 *   https://www.geodaten-mv.de/dienste/adv_dop.
 * - Date: https://de.wikipedia.org/wiki/Alter_Schwede_(Wismar)
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Am Markt 20 ("Alter Schwede") in Wismar (2018)" (square on; the gable's
 *     measures), JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Am_Markt_20_(%22Alter_Schwede%22)_in_Wismar_(2018).jpg
 *   "Am Markt 22 (zur Wasserkunst) und 20 (Alter Schwede) in Wismar" (sunlit;
 *     the brick's colour) and the same "am Abend" (dusk), JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Am_Markt_22_(zur_Wasserkunst)_und_20_(Alter_Schwede)_in_Wismar.jpg
 *     https://commons.wikimedia.org/wiki/File:Am_Markt_22_(zur_Wasserkunst)_und_20_(Alter_Schwede)_in_Wismar_am_Abend.jpg
 *   "Wismar, Am Markt 20,21 (2)" (square on, the ground floor free),
 *     Malchen53, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar,_Am_Markt_20,21_(2).JPG
 *   "SchwedeWismar1" and "SchwedeWismar2" (the portal, 2023), BiiJii, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:SchwedeWismar1.jpg
 *     https://commons.wikimedia.org/wiki/File:SchwedeWismar2.jpg
 *   "Wismar-Markt-Alte Schwede" (from the south-west), Sten Porse, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wismar-Markt-Alte_Schwede.jpg
 *   ""Alter Schwede", Wismar - panoramio" (from the west, far), kasselatze, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:%22Alter_Schwede%22,_Wismar_-_panoramio.jpg
 *   "Alter Schwede - panoramio" (from the west, close, a little to the south), Foto Fitti, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Alter_Schwede_-_panoramio.jpg
 *   "Marketplace Wismar - panoramio" (from the west-south-west), Tim Tregenza, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Marketplace_Wismar_-_panoramio.jpg
 *
 * Measured / estimated (z = 0 is the lowest ground, 14.1 m a.s.l.)
 * - Plan: ALKIS; front 13.0 m, depth 18.7 m.
 * - Roof: DOM1, ridge 15.35 m at the front, slope 1.3; the photos agree (the
 *   roof's edge shows in the corner of one open lancet).
 * - Gable: pixels of the square-on photos, scaled by the 13.0 m front.
 *   Screen top 17.0, finials 18.1 m. DOM1 reads 16-17 there, blurred.
 * - Estimated: the screen's thickness (0.5 m), the link wall's depth.
 * - Doubts: no licensed photo shows the rear or the party walls, so they are
 *   plain. The roof's colour rests on the orthophoto and slivers in photos.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type MaterialSpec, Part, type V3, writeGlb } from './mesh'
import { finish, PALETTE } from './palette'

// ===== A small kit for brick gables (shared with wismar-archidiakonat) =======
export type XY = [number, number]

/** A planar convex polygon, its winding chosen to face `out`. */
export function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a: V3, i: number) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const p = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < p.length - 1; i++) part.tri(p[0], p[i], p[i + 1])
}

/** A vertical prism over a convex counter-clockwise ring. */
export function prism(part: Part, ring: XY[], z0: number, z1: number, caps = 'tb', topPart = part) {
  ring.forEach((a: XY, i: number) => {
    const b = ring[(i + 1) % ring.length]
    poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  })
  if (caps.includes('t')) poly(topPart, ring.map((p: XY): V3 => [p[0], p[1], z1]), [0, 0, 1])
  if (caps.includes('b')) poly(part, ring.map((p: XY): V3 => [p[0], p[1], z0]), [0, 0, -1])
}

export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** An opening in a wall: centre, half width, sill, spring and apex; `n` segments a side (0 = square head). */
export type Op = { c: number; w: number; z0: number; zs: number; za: number; n: number; round?: boolean }

/** The head of an opening from its right spring over the apex to the left one. */
export function head(o: Op, grow = 0): XY[] {
  const w = o.w + grow, za = o.za + grow * (o.round ? 1 : 1.25), h = za - o.zs
  if (o.n === 0) return [[o.c + w, za], [o.c - w, za]]
  const right: XY[] = []
  if (o.round) { // a segmental or semicircular head
    const r = (h * h + w * w) / (2 * h), a = Math.asin(Math.min(1, w / r)), q = h > w ? Math.PI - a : a
    for (let i = 0; i <= 2 * o.n; i++) { const t = q - (q * i) / o.n; right.push([o.c + r * Math.sin(t), za - r + r * Math.cos(t)]) }
    return right
  }
  const r = (h * h + w * w) / (2 * w), a = Math.atan2(h, r - w)
  for (let i = 0; i <= o.n; i++) { const t = (a * i) / o.n; right.push([o.c + w - r + r * Math.cos(t), o.zs + r * Math.sin(t)]) }
  right[o.n] = [o.c, za]
  return [...right, ...right.slice(0, -1).reverse().map(([s, z]: XY): XY => [2 * o.c - s, z])]
}

/** A wall's frame: s from its left end seen from outside, d out of it. */
export function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0], B: V3 = [-o[0], -o[1], 0]
  const dir = (s: number, h: number): V3 => [t[0] * s, t[1] * s, h]
  const flat = (part: Part, pts: XY[], d: number, back = false) => poly(part, pts.map(([s, h]: XY) => P(s, h, d)), back ? B : N)
  const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, back = false) => flat(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], d, back)
  /** A block from d0 to d1; `skip` leaves out hidden sides (l, r, t, b, k = back). */
  const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d1: number, skip = 'k', d0 = 0) => {
    quad(part, s0, s1, h0, h1, d1)
    if (!skip.includes('k')) quad(part, s0, s1, h0, h1, d0, true)
    if (!skip.includes('l')) poly(part, [P(s0, h0, d0), P(s0, h0, d1), P(s0, h1, d1), P(s0, h1, d0)], dir(-1, 0))
    if (!skip.includes('r')) poly(part, [P(s1, h0, d0), P(s1, h0, d1), P(s1, h1, d1), P(s1, h1, d0)], dir(1, 0))
    if (!skip.includes('t')) poly(part, [P(s0, h1, d0), P(s1, h1, d0), P(s1, h1, d1), P(s0, h1, d1)], [0, 0, 1])
    if (!skip.includes('b')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h0, d1), P(s0, h0, d1)], [0, 0, -1])
  }
  /** A convex plate standing from d0 to d1, with its edges. */
  const plate = (part: Part, pts: XY[], d1: number, d0 = 0, back = false) => {
    flat(part, pts, d1)
    if (back) flat(part, pts, d0, true)
    const cs = pts.reduce((m: number, p: XY) => m + p[0] / pts.length, 0), ch = pts.reduce((m: number, p: XY) => m + p[1] / pts.length, 0)
    pts.forEach((p: XY, i: number) => {
      const q = pts[(i + 1) % pts.length], nx: XY = [q[1] - p[1], p[0] - q[0]], k = (p[0] - cs) * nx[0] + (p[1] - ch) * nx[1] < 0 ? -1 : 1
      poly(part, [P(p[0], p[1], d0), P(q[0], q[1], d0), P(q[0], q[1], d1), P(p[0], p[1], d1)], dir(nx[0] * k, nx[1] * k))
    })
  }
  /** One cell of wall with an opening through its face, at depth d (and its back). */
  const cell = (part: Part, s0: number, s1: number, h0: number, h1: number, op: Op | null, d = 0, back = false) => {
    if (!op) { quad(part, s0, s1, h0, h1, d, back); return }
    const H = head(op), l = op.c - op.w, r = op.c + op.w
    if (l - s0 > 1e-3) quad(part, s0, l, h0, h1, d, back)
    if (s1 - r > 1e-3) quad(part, r, s1, h0, h1, d, back)
    if (op.z0 - h0 > 1e-3) quad(part, l, r, h0, op.z0, d, back)
    for (let i = 0; i < H.length - 1; i++) {
      const p = H[i], q = H[i + 1]
      if (p[0] - q[0] > 1e-3) flat(part, [q, p, [p[0], h1], [q[0], h1]], d, back)
    }
  }
  const outline = (op: Op, grow = 0): XY[] => [[op.c - op.w - grow, op.z0], [op.c + op.w + grow, op.z0], ...(op.n ? head(op, grow) : [[op.c + op.w + grow, op.za + grow], [op.c - op.w - grow, op.za + grow]] as XY[])]
  /** The reveal of an opening between two depths. */
  const reveal = (part: Part, op: Op, d0: number, d1: number, sill = true) => {
    const q = outline(op)
    q.forEach((p: XY, i: number) => {
      const e = q[(i + 1) % q.length]
      if (Math.hypot(e[0] - p[0], e[1] - p[1]) < 1e-3 || (i === 0 && !sill)) return
      poly(part, [P(p[0], p[1], d0), P(e[0], e[1], d0), P(e[0], e[1], d1), P(p[0], p[1], d1)], dir(p[1] - e[1], e[0] - p[0]))
    })
  }
  /** The panel that fills an opening at depth d. */
  const fill = (part: Part, op: Op, d: number) => flat(part, outline(op), d)
  /** An arched band round an opening's head, standing out of the wall. */
  const hood = (part: Part, op: Op, b: number, d1: number, opts: { drop?: number; d0?: number; inner?: boolean; gap?: number; ends?: boolean } = {}) => {
    const { drop = 0, d0 = 0, inner = false, gap = 0, ends = true } = opts
    const I = head(op, gap), O = head(op, gap + b)
    if (drop) { I.unshift([I[0][0], op.zs - drop]); O.unshift([O[0][0], op.zs - drop]); const k = I.length - 1; I.push([I[k][0], op.zs - drop]); O.push([O[k][0], op.zs - drop]) }
    for (let i = 0; i < I.length - 1; i++) {
      flat(part, [I[i], O[i], O[i + 1], I[i + 1]], d1)
      const u: XY = [O[i + 1][1] - O[i][1], O[i][0] - O[i + 1][0]]
      poly(part, [P(...O[i], d0), P(...O[i + 1], d0), P(...O[i + 1], d1), P(...O[i], d1)], dir(u[0], u[1]))
      if (inner) poly(part, [P(...I[i], d0), P(...I[i + 1], d0), P(...I[i + 1], d1), P(...I[i], d1)], dir(-u[0], -u[1]))
    }
    if (ends) for (const k of [0, I.length - 1]) poly(part, [P(...I[k], d0), P(...O[k], d0), P(...O[k], d1), P(...I[k], d1)], [0, 0, -1])
  }
  return { L, P, N, t, o, flat, quad, block, plate, cell, reveal, fill, hood, outline }
}
export type Face = ReturnType<typeof face>

/** A prism standing on a face's frame: `prof` is a convex outline in (s, d), from left to right and out. */
export function shaft(part: Part, f: Face, c: number, lo: XY[], hi: XY[], z0: number, z1: number, o: { top?: boolean; bottom?: boolean; closed?: boolean } = {}) {
  const A = lo.map(([s, d]: XY) => f.P(c + s, z0, d)), B = hi.map(([s, d]: XY) => f.P(c + s, z1, d))
  const m: V3 = [0, 1, 2].map((k: number) => A.reduce((t: number, p: V3) => t + p[k] / A.length, 0)) as V3
  for (let i = 0; i < A.length - (o.closed ? 0 : 1); i++) {
    const j = (i + 1) % A.length
    const e: V3 = [(A[i][0] + A[j][0]) / 2 - m[0], (A[i][1] + A[j][1]) / 2 - m[1], 0]
    // outward: perpendicular to the edge in plan, away from the middle
    const g: V3 = [A[j][1] - A[i][1], A[i][0] - A[j][0], 0], k = g[0] * e[0] + g[1] * e[1] < 0 ? -1 : 1
    poly(part, [A[i], A[j], B[j], B[i]], [g[0] * k, g[1] * k, 0])
  }
  if (o.top) poly(part, B, [0, 0, 1])
  if (o.bottom) poly(part, A, [0, 0, -1])
}
export const grow = (p: XY[], k: number): XY[] => p.map(([s, d]: XY): XY => [s + Math.sign(s) * k, d > 0.01 ? d + k : d])
export const ngon = (r: number, n: number, d = 0, turn = 0.5): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [r * Math.cos((2 * Math.PI * (i + turn)) / n), d + r * Math.sin((2 * Math.PI * (i + turn)) / n)])

export function save(id: string, name: string, build: (detail: boolean) => Array<{ part: Part; material: MaterialSpec }>) {
  for (const detail of [false, true]) {
    const parts = build(detail), glb = writeGlb(id, parts, { name, license: 'CC0-1.0' })
    writeFileSync(join(import.meta.dir, '..', 'models', `${id}${detail ? '.detail' : ''}.glb`), glb)
    console.log(`${id}${detail ? '.detail' : ''}: ${parts.reduce((s: number, p: { part: Part }) => s + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}

// ===== The house =============================================================
const NW: XY = [-8.93, 6.03], SW: XY = [-8.93, -6.98], SE: XY = [9.76, -4.39], NE: XY = [9.86, 5.41]
const T = 0.5 // the gable screen's thickness
const LEDGE = 8.6 // the gutters beside the roof, and the gable's shoulders
/** The tiers' floors: frieze top, then the string courses, then the top. */
const Z = [6.02, 8.38, 10.44, 12.66, 14.82, 17.0]
const PIER_IN = 1.72, PIER_OUT = 5.11, STEP2 = 3.64, EDGE = 5.62

function build(detail: boolean) {
  const brick = new Part(), glaze = new Part(), win = new Part(), tile = new Part(), lead = new Part(), lit = new Part()
  const hi = <T>(a: T, b: T): T => (detail ? a : b)
  const F = face(NW, SW), C = F.L / 2, n = hi(4, 2)

  // ----- side and rear walls, gutters, roof ----------------------------------
  const bx = -8.93 + T
  for (const [a, b] of [[SW, SE], [SE, NE], [NE, NW]] as [XY, XY][]) face(a, b).quad(brick, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), 0, LEDGE, 0)
  poly(brick, [NW, SW, SE, NE].map((p: XY): V3 => [p[0], p[1], 0]), [0, 0, -1])
  poly(lead, [[bx, 6.03, LEDGE], [bx, -6.91, LEDGE], [SE[0], SE[1], LEDGE], [NE[0], NE[1], LEDGE]], [0, 0, 1])
  {
    const r0: V3 = [bx, -0.5, 15.35], r1: V3 = [9.8, -0.45, 15.2]
    const s0: V3 = [bx, -5.95, LEDGE], s1: V3 = [9.76, -4.39, LEDGE], n0: V3 = [bx, 4.6, LEDGE], n1: V3 = [9.85, 4.55, LEDGE]
    for (const [a, b, o] of [[s0, s1, -1], [n0, n1, 1]] as [V3, V3, number][]) {
      // the eaves splay with the lot, so the slope is slightly twisted: one normal keeps it a single plane to the eye
      const N: V3 = [0, (o * 1.27) / 1.616, 1 / 1.616]
      tile.tri(a, b, r1, undefined, undefined, undefined, [N, N, N]); tile.tri(a, r1, r0, undefined, undefined, undefined, [N, N, N])
    }
    poly(brick, [s1, n1, r1], [1, 0, 0])
    if (detail) { // the ridge tiles
      const w = 0.16
      for (const s of [-1, 1]) poly(tile, [[bx, -0.5, 15.5], [9.8, -0.45, 15.35], [9.8, -0.45 + s * w, 15.07], [bx, -0.5 + s * w, 15.22]], [0, s, 0.5])
      poly(tile, [[9.8, -0.45, 15.35], [9.8, -0.45 - w, 15.07], [9.8, -0.45 + w, 15.07]], [1, 0, 0])
    }
  }

  // ----- the gable: cells of wall, tier by tier ------------------------------
  type Kind = 'window' | 'open' | 'blind'
  type Lancet = { x: number; tier: number; kind: Kind }
  const lancets: Lancet[] = []
  for (let k = 0; k < 5; k++) {
    lancets.push({ x: 0.575, tier: k, kind: k === 4 ? 'open' : 'window' })
    if (k < 4) lancets.push({ x: 2.92, tier: k, kind: k < 2 ? 'window' : k === 2 ? 'blind' : 'open' })
    if (k < 3) lancets.push({ x: 4.02, tier: k, kind: k < 2 ? 'window' : 'open' })
  }
  const opOf = (l: Lancet, m: number): Op => {
    const z = Z[l.tier], w = 0.31
    if (l.tier === 0) return { c: C + m * l.x, w, z0: 6.33, zs: 7.12, za: 7.62, n }
    if (l.tier === 4) return { c: C + m * l.x, w, z0: z + 0.42, zs: z + 0.95, za: z + 1.42, n }
    return { c: C + m * l.x, w, z0: z + 0.12, zs: z + 0.92, za: z + 1.46, n }
  }
  for (const m of [-1, 1]) {
    const at = (a: number, b: number): XY => (m > 0 ? [C + a, C + b] : [C - b, C - a])
    for (let k = 0; k < 5; k++) {
      const spans: [number, number, number | null][] = k === 4 ? [[0, 1.5, 0.575], [1.5, 2.22, null]]
        : k === 3 ? [[0, 1.72, 0.575], [1.72, STEP2, 2.92]]
          : [[0, 1.72, 0.575], [1.72, 3.5, 2.92], [3.5, EDGE, 4.02]]
      for (const [a, b, x] of spans) {
        const [s0, s1] = at(a, b), l = lancets.find((q: Lancet) => q.tier === k && q.x === x)
        const op = l ? opOf(l, m) : null
        F.cell(brick, s0, s1, Z[k], Z[k + 1], op)
        // the screen's back, seen over the roof
        const z0 = Math.max(Z[k], LEDGE)
        if (k) F.cell(brick, s0, s1, z0, Z[k + 1], l?.kind === 'open' ? op : null, -T, true)
        else continue
        if (op && l) F.reveal(brick, op, 0, l.kind === 'open' ? -T : l.kind === 'blind' ? -0.14 : -0.06)
      }
    }
    for (const l of lancets) {
      const op = opOf(l, m)
      if (l.tier === 0) F.reveal(brick, op, 0, -0.06)
      if (l.kind === 'window') F.fill(win, op, -0.06)
      if (l.kind === 'blind') F.fill(brick, op, -0.14)
      F.hood(glaze, op, hi(0.15, 0.17), 0.1, { inner: true, drop: hi(0, 0.1) })
      if (detail) {
        // the hood's crockets and finial, the jambs' alternate glazed headers
        const O = head(op, 0.2)
        // crockets as small leaves pointing out from the hood (square blocks met the jambs' headers
        // in plus signs between the lancets); the lowest pair is left off for the same reason
        for (const i of [2, 3, 5, 6]) {
          const ox = O[i][0] - op.c, oz = O[i][1] - op.zs, l = Math.hypot(ox, oz), u: XY = [ox / l, oz / l], t: XY = [-u[1], u[0]]
          F.plate(glaze, [[O[i][0] - u[0] * 0.04, O[i][1] - u[1] * 0.04], [O[i][0] + t[0] * 0.06, O[i][1] + t[1] * 0.06], [O[i][0] + u[0] * 0.17, O[i][1] + u[1] * 0.17], [O[i][0] - t[0] * 0.06, O[i][1] - t[1] * 0.06]], 0.16, 0.02)
        }
        F.plate(glaze, [[op.c, op.za + 0.15], [op.c + 0.09, op.za + 0.3], [op.c, op.za + 0.46], [op.c - 0.09, op.za + 0.3]], 0.1)
        // (not on the side facing the other lancet of a pair: there the pier's own headers run, and
        // the two crossed into plus signs)
        const paired = (q: number) => lancets.some((o) => o.tier === l.tier && [m, -m].some((k: number) => { const e = opOf(o, k).c - op.c; return q * e > 0.01 && Math.abs(e) < 1.3 }))
        for (let z = op.z0 + 0.04, i = 0; z < op.zs - 0.16; z += 0.26, i++) for (const q of [-1, 1]) if (!paired(q)) F.block(glaze, op.c + q * 0.43 - 0.08, op.c + q * 0.43 + 0.08, z, z + 0.14, 0.07)
      }
      if (l.tier === 4) { // the brick steps that hide the ridge
        const s0 = op.c - m * op.w, s1 = s0 + m * 0.3
        F.block(brick, Math.min(s0, s1), Math.max(s0, s1), op.z0, op.z0 + 0.32, -0.06, 'b' + (m > 0 ? 'l' : 'r'), -T + 0.06)
      }
    }
    // the shoulders beside the screen, and the steps' ends
    const [a0, a1] = at(EDGE, C)
    F.quad(brick, a0, a1, Z[0], LEDGE, 0)
    F.block(lead, a0, a1, LEDGE, LEDGE + 0.12, 0.08, m > 0 ? 'l' : 'r', -T - 0.06)
    for (const [x, z0, z1] of [[EDGE, LEDGE, Z[3]], [STEP2, Z[3], Z[4]], [2.22, Z[4], Z[5]]] as [number, number, number][])
      poly(brick, [F.P(C + m * x, z0, 0), F.P(C + m * x, z0, -T), F.P(C + m * x, z1, -T), F.P(C + m * x, z1, 0)], [0, -m, 0])
    // dark copings on the steps
    for (const [x0, x1, z] of [[STEP2, EDGE + 0.07, Z[3]], [2.22, STEP2 + 0.07, Z[4]]] as [number, number, number][]) {
      const [s0, s1] = at(x0, x1)
      F.block(glaze, s0, s1, z, z + 0.14, 0.12, m > 0 ? 'l' : 'r', -T - 0.06)
    }
    // string courses between the piers
    for (let k = 1; k < 5; k++) {
      for (const [x0, x1] of [[0, PIER_IN - 0.46], ...(k < 4 ? [[PIER_IN + 0.46, k < 3 ? PIER_OUT - 0.44 : STEP2]] : [])] as XY[]) {
        const [s0, s1] = at(x0, x1)
        F.block(glaze, s0, s1, Z[k] - 0.13, Z[k] + 0.06, 0.09, (x0 === 0 ? (m > 0 ? 'l' : 'r') : '') + 'k')
      }
    }
    // the strip between the paired lancets
    if (detail) for (let z = 6.2; z < Z[3] + 2.0; z += 0.42) if (z < Z[3] - 0.3 || z > Z[3] + 0.2) F.block(glaze, C + m * 3.47 - 0.07, C + m * 3.47 + 0.07, z, z + 0.24, 0.16)
  }
  F.block(glaze, C - 2.22, C + 2.22, Z[5], Z[5] + 0.14, 0.12, '', -T - 0.06)
  if (detail) for (let z = 6.2; z < Z[5] - 0.3; z += 0.42) F.block(glaze, C - 0.07, C + 0.07, z, z + 0.24, 0.16)

  // ----- the four piers, their canopies and turrets --------------------------
  const prof: XY[] = [[-0.46, 0], [-0.24, 0.3], [0.24, 0.3], [0.46, 0]]
  for (const c of [-PIER_OUT, -PIER_IN, PIER_IN, PIER_OUT]) {
    const inner = Math.abs(c) < 3, top = inner ? Z[5] + 0.14 : Z[3] + 0.14, s = C + c
    shaft(brick, F, s, prof, prof, Z[0] + 0.24, top)
    // the cap runs back over the coping
    const cap: XY[] = [[-0.5, -T - 0.1], [-0.5, 0.02], [-0.28, 0.36], [0.28, 0.36], [0.5, 0.02], [0.5, -T - 0.1]]
    shaft(glaze, F, s, cap, cap, top, top + 0.12, { top: true, bottom: true, closed: true })
    const z1 = top + 0.12, z2 = z1 + 0.62, sides = hi(8, 6), d = -0.1
    shaft(brick, F, s, ngon(0.33, sides, d), ngon(0.33, sides, d), z1, z2, { closed: true })
    shaft(glaze, F, s, ngon(0.4, sides, d), ngon(0.4, sides, d), z2, z2 + 0.12, { closed: true, top: true, bottom: true })
    shaft(glaze, F, s, ngon(hi(0.13, 0.16), hi(6, 4), d), ngon(hi(0.08, 0.1), hi(6, 4), d), z2 + 0.12, z2 + hi(0.32, 0.5), { closed: true, top: true })
    if (detail) shaft(glaze, F, s, ngon(0.14, 6, d), ngon(0.04, 6, d), z2 + 0.3, z2 + 0.52, { closed: true, top: true, bottom: true })
    for (let k = 0; k < (inner ? 5 : 3); k++) {
      // a canopy of dark leafwork under each string course
      const zt = Z[k + 1] - hi(0.04, 0.0), zb = zt - hi(0.86, 0.7)
      if (!detail) { shaft(glaze, F, s, grow(prof, 0.09), grow(prof, 0.07), zb, zt, { top: true, bottom: true }); continue }
      const q = prof.map(([x, y]: XY): XY => [F.P(s + x, 0, y)[0], F.P(s + x, 0, y)[1]])
      shaft(glaze, F, s, grow(prof, 0.09), grow(prof, 0.12), zb + 0.22, zb + 0.36, { top: true, bottom: true })
      for (let i = 0; i < 3; i++) {
        const f = face(q[i], q[i + 1]), w = f.L / 2 - 0.06, op: Op = { c: f.L / 2, w: w - 0.02, z0: zb, zs: zb, za: zb + 0.3, n: 2 }
        f.hood(glaze, op, 0.08, 0.1, { inner: true })
        // the leaf over it: a tall lozenge with two side leaves
        f.plate(glaze, [[f.L / 2 - w * 0.8, zb + 0.44], [f.L / 2, zb + 0.34], [f.L / 2 + w * 0.8, zb + 0.44], [f.L / 2, zt]], 0.13)
        for (const m of [-1, 1]) f.block(glaze, f.L / 2 + m * w * 0.72 - 0.055, f.L / 2 + m * w * 0.72 + 0.055, zb + 0.5, zb + 0.66, 0.1)
      }
    }
    // the glazed rolls at the pier's two front corners
    if (detail) for (const x of [-0.24, 0.24]) for (let z = Z[0] + 0.3; z < top - 0.25; z += 0.42) {
      const k = Z.findIndex((v: number) => z < v) - 1
      if (k >= 0 && z + 0.24 > Z[k + 1] - 0.92) continue
      const r: XY[] = [[-0.09, -0.06], [-0.07, 0.07], [0.07, 0.07], [0.09, -0.06]]
      shaft(glaze, F, s + x, r.map(([p, q]: XY): XY => [p, q + 0.3]), r.map(([p, q]: XY): XY => [p, q + 0.3]), z, z + 0.24, { top: true, bottom: true })
    }
  }

  // ----- the frieze ----------------------------------------------------------
  {
    const a = C - 5.95, b = C + 5.95, cells = 36
    F.block(glaze, a, b, 5.42, 6.02, 0.16)
    F.block(glaze, a, b, 5.9, 6.1, 0.3)
    F.block(brick, a + 0.3, b - 0.3, 6.1, 6.28, 0.12)
    if (detail) {
      F.block(glaze, a, b, 5.36, 5.48, 0.24)
      // the openwork tiles: a lattice of lozenges with brick showing through
      for (let i = 0; i < cells; i++) {
        const s = a + ((i + 0.5) * (b - a)) / cells
        F.plate(brick, [[s - 0.1, 5.69], [s, 5.59], [s + 0.1, 5.69], [s, 5.79]], 0.22, 0.16)
      }
    }
  }

  // ----- the ground floor ----------------------------------------------------
  const PC = C - 0.17
  const portal: Op = { c: PC, w: 1.32, z0: 0, zs: 3.45, za: 5.22, n: hi(7, 4) }
  const bigs: Op[] = [{ c: C - 3.77, w: 1.37, z0: 1.5, zs: 4.55, za: 4.55, n: 0 }, { c: C + 3.5, w: 1.45, z0: 1.5, zs: 4.55, za: 4.55, n: 0 }]
  F.cell(brick, 0, PC - 1.9, 0, Z[0], bigs[0]); F.cell(brick, PC - 1.9, PC + 1.85, 0, Z[0], portal); F.cell(brick, PC + 1.85, F.L, 0, Z[0], bigs[1])
  // the portal's orders, stepping back into the wall
  {
    F.hood(glaze, portal, 0.16, 0.12, { drop: 3.4 })
    const orders = hi(5, 3), step = 0.38 / orders, deep = 0.45 / orders
    for (let i = 0; i < orders; i++) {
      const g = -i * step, o: Op = { ...portal, w: portal.w + g, za: portal.za + g * 1.35 }, next: Op = { ...portal, w: portal.w + g - step, za: portal.za + (g - step) * 1.35 }
      const p = i % 2 ? glaze : brick
      F.reveal(p, o, -i * deep, -(i + 1) * deep, false)
      const A = head(o), B = head(next), d = -(i + 1) * deep
      A.unshift([A[0][0], 0]); B.unshift([B[0][0], 0]); A.push([A[A.length - 1][0], 0]); B.push([B[B.length - 1][0], 0])
      for (let j = 0; j < A.length - 1; j++) F.flat(p, [A[j], B[j], B[j + 1], A[j + 1]], d)
      if (detail && p === brick) // alternate glazed bricks on the plain orders
        for (const m of [-1, 1]) for (let z = 0.5; z < 3.4; z += 0.5) F.block(glaze, PC + m * (o.w - step / 2) - step / 2 + 0.01, PC + m * (o.w - step / 2) + step / 2 - 0.01, z, z + 0.25, d + 0.06, 'k', d)
    }
    const door: Op = { ...portal, w: portal.w - 0.38, za: portal.za - 0.38 * 1.35 }
    F.fill(glaze, door, -0.45)
    if (detail) for (let i = 0; i < 3; i++) F.block(lead, PC - 0.94 - i * 0.1, PC + 0.94 + i * 0.1, 0, 0.6 - i * 0.15, 0.3 + i * 0.28 - 0.28, 'kb', -0.45 + i * 0.4)
    else F.block(lead, PC - 1.0, PC + 1.0, 0, 0.45, 0.3, 'kb', -0.45)
    // the lit doorway, the beam that carries the name, the Schwedenkopf in its niche
    F.quad(lit, PC - 0.44, PC + 0.44, 0.6, 2.62, -0.39)
    if (detail) {
      F.quad(glaze, PC - 0.44, PC - 0.1, 0.6, 2.62, -0.33)
      F.block(glaze, PC - 0.94, PC + 0.94, 2.76, 3.06, -0.3, 'k', -0.45)
      F.block(glaze, PC - 0.36, PC - 0.28, 3.12, 3.92, -0.28, 'k', -0.45); F.block(glaze, PC + 0.28, PC + 0.36, 3.12, 3.92, -0.28, 'k', -0.45)
      F.block(glaze, PC - 0.36, PC + 0.36, 3.92, 4.0, -0.24, 'k', -0.45); F.block(lead, PC - 0.38, PC + 0.38, 3.06, 3.13, -0.22, 'k', -0.45)
      const h = (r: number, e = 0): XY[] => ngon(r, 8, -0.24 + e)
      shaft(lit, F, PC, h(0.11), h(0.17), 3.13, 3.3, { closed: true }); shaft(lit, F, PC, h(0.17), h(0.17), 3.3, 3.54, { closed: true })
      shaft(brick, F, PC, h(0.22), h(0.15), 3.54, 3.74, { closed: true, top: true, bottom: true })
      F.block(glaze, PC - 0.12, PC + 0.12, 3.33, 3.38, 0.0, '', -0.2)
    }
    else F.block(lit, PC - 0.17, PC + 0.17, 3.2, 3.66, -0.36, 'k', -0.45)
  }
  // the two big windows: nine lights in black timber under long lintels
  for (const [i, o] of bigs.entries()) {
    F.reveal(brick, o, 0, -0.12)
    F.fill(win, o, -0.12)
    const b = hi(0.11, 0.13), l = o.c - o.w, r = o.c + o.w, d = -0.02
    for (const s of [l, r - b]) F.block(glaze, s, s + b, o.z0, o.za, d, 'ktb', -0.12)
    for (const z of [o.z0, o.za - b]) F.block(glaze, l + b, r - b, z, z + b, d, 'klr', -0.12)
    for (const k of [1, 2]) {
      const s = l + ((r - l) * k) / 3, z = o.z0 + ((o.za - o.z0) * k) / 3 + 0.04
      F.block(glaze, s - b / 2, s + b / 2, o.z0 + b, o.za - b, d, 'ktb', -0.12)
      for (let j = 0; j < 3; j++) F.block(glaze, l + ((r - l) * j) / 3 + (j ? b / 2 : b), l + ((r - l) * (j + 1)) / 3 - (j < 2 ? b / 2 : b), z - b / 2, z + b / 2, d, 'klr', -0.12)
    }
    F.block(glaze, o.c - o.w - 0.5 + (i ? 0.06 : 0), o.c + o.w + 0.5 - (i ? 0 : 0.06), o.za, o.za + 0.21, 0.09)
    F.block(brick, l - 0.05, r + 0.05, o.z0 - 0.1, o.z0, 0.1)
    if (detail) F.hood(brick, { c: o.c, w: o.w + 0.22, z0: 4.7, zs: 4.82, za: 5.16, n: 5, round: true }, 0.2, 0.07, { inner: true })
  }
  // downpipes at both ends of the front
  if (detail) for (const s of [0.1, F.L - 0.1]) F.block(lead, s - 0.07, s + 0.07, 0.1, 8.4, 0.16, 'k')

  // ----- the arched brick wall over the gutter to No. 22 ---------------------
  {
    const a = 0.0, b = C - EDGE + 0.02, d1 = -T - 0.1, d0 = d1 - 0.35, zt = 12.2
    const o: Op = { c: b - 0.42, w: 0.42, z0: LEDGE, zs: 10.35, za: 10.6, n: hi(4, 2), round: true }
    // it stands on a brick foot at the party wall and leans on the gable
    F.cell(brick, a, b, LEDGE, zt, o, d1); F.cell(brick, a, b, LEDGE, zt, o, d0, true); F.reveal(brick, o, d1, d0, false)
    poly(brick, [F.P(a, LEDGE, d0), F.P(a, LEDGE, d1), F.P(a, zt, d1), F.P(a, zt, d0)], [0, 1, 0])
    poly(brick, [F.P(b, LEDGE, d0), F.P(b, LEDGE, d1), F.P(b, zt, d1), F.P(b, zt, d0)], [0, -1, 0])
    F.block(tile, a, b, zt, zt + 0.16, d1 + 0.1, '', d0 - 0.1)
  }

  return [
    { part: brick, material: finish('schwede-brick', 0xae6f58) },
    { part: glaze, material: finish('schwede-glaze', 0x4c4745, 0.6) },
    { part: win, material: PALETTE.window },
    { part: tile, material: finish('schwede-tile', 0x8b8380) },
    { part: lead, material: PALETTE.roof },
    { part: lit, material: PALETTE.entrance },
  ]
}

if (import.meta.main) save('wismar-alter-schwede', 'Alter Schwede, Wismar', build)
