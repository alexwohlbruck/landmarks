/**
 * The Stevens Center, 405 West Fourth Street, Winston-Salem, NC: the 1929
 * Carolina Theatre and hotel, a performing arts centre of the UNC School of
 * the Arts since 1983.
 *
 * One joined building in three parts, all inside one OSM outline: the
 * eleven-storey brick tower on the corner of Fourth and Marshall, with its
 * cream crown and the theatre's lobby at its foot; the windowless brick
 * auditorium behind it; and the taller stage house at the north end.
 *
 * Frame: x along Fourth Street (east), y north, metres, turned to bearing
 * 352.5, the axis of the OSM outline and the lidar walls. y = 0 (up) is
 * 286.52 m NAVD88, the map's lowest ground under the footprint; the pavement
 * is 0.4 m above it at the front and climbs to 2.5 m along Marshall Street.
 * In the code heights are metres above the lidar's lowest ground (285.77 m)
 * and `B` is taken off on the way out.
 *
 * Sources
 * - OpenStreetMap way/601144468, ODbL.
 * - USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017), 0.5 m
 *   grid. Measured: tower x -14..15, y -29.4..-14.8, cornice 35.9, deck 35.0,
 *   the rooftop blocks at 40.0 (west) and 38.7 (north-east) and the chillers;
 *   auditorium x -12.9..13.9 to y 17.5, parapet 20.4 and 22.4 beside the tower,
 *   its low gabled roof 19.9 to 21.6; stage house to y 29.3, parapet 27.7;
 *   canopy 5.6, reaching y -31.5 and x 16.9.
 * - NC OneMap orthophotos 2016-2027, "NC OneMap terms: free and unrestricted
 *   use", https://services.nconemap.gov/secure/rest/services/Imagery: roof
 *   colours, the four long skylights on the stage house, the chillers.
 * - Photos on Flickr, October 2019, all Warren LeMay, CC0, from the south-east
 *   and the south: https://www.flickr.com/photos/warrenlemay/ 49030505038,
 *   49031010106, 49031228057, 49031228322 and 49031224747.
 * - https://www.flickr.com/photos/spurekar/46319315284/ (2019, under the
 *   canopy at night), Flickr user
 *   "spurekar", CC BY 2.0.
 * - https://commons.wikimedia.org/wiki/File:Stevens_Center_in_Winston-Salem.jpg
 *   (January 2023, night, the canopy, sign and doors), DiscoA340, CC BY-SA 4.0.
 * - UNCSA, 1 May 2026, https://www.uncsa.edu/chancellor/communications/20260501-stevens-center-phase-2-designs.aspx:
 *   closed for renovation since late 2023, reopening planned for 2029; the
 *   terracotta and roof have been replaced.
 *
 * Measured from the photos, through camera positions solved from the lidar's
 * corners: the window rows (3.0 m apart) and columns on both street fronts,
 * the belts, the glass wall, canopy, posts and signs.
 *
 * Estimated: ornament depths, the lobby's piers west of the middle, the fire
 * escape's flights.
 *
 * Doubts: no open photo is later than January 2023, and the 2024-27 orthophoto
 * shows both street fronts under scaffolding, so the building is drawn as it
 * stood before the works; the canopy may have changed. No photo shows the
 * west and north walls; they are plain brick, with the stage house's pale
 * cladding carried round. Left out: posters, banners and the box office sign.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type Face = 'n' | 's' | 'e' | 'w'

/**
 * Drawing on upright fronts. A point on a front is (u, d, z): `u` runs along
 * it in x or y, `d` stands out from the plane, `z` is up. `base` is taken off
 * every height.
 */
export class Kit {
  constructor(private base: number) {}
  private down = ([x, y, z]: V3): V3 => [x, y, z - this.base]
  quad(part: Part, a: V3, b: V3, c: V3, d: V3) {
    const q = [a, b, c, d].map(this.down)
    part.tri(q[0], q[1], q[2])
    if (Math.hypot(c[0] - d[0], c[1] - d[1], c[2] - d[2]) > 1e-6) part.tri(q[0], q[2], q[3])
  }
  /** Walls between rings of the same corners, counter-clockwise from above, leaving out some edges. */
  loft(part: Part, rings: V3[][], skip: number[] = []) {
    const n = rings[0].length
    for (let i = 0; i < n; i++) if (!skip.includes(i)) for (let r = 0; r + 1 < rings.length; r++) this.quad(part, rings[r][i], rings[r][(i + 1) % n], rings[r + 1][(i + 1) % n], rings[r + 1][i])
  }
  cap(part: Part, ring: V3[], up = true) { part.cap(ring.map(this.down), up) }
  box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, faces = 'nsewtb') {
    const q: Record<string, V3[]> = {
      s: [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], n: [[x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1]],
      e: [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], w: [[x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1]],
      t: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], b: [[x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0]],
    }
    for (const f of faces) this.quad(part, ...(q[f] as [V3, V3, V3, V3]))
  }
  at(face: Face, plane: number, u: number, d: number, z: number): V3 {
    return face === 'n' ? [u, plane + d, z] : face === 's' ? [u, plane - d, z] : face === 'e' ? [plane + d, u, z] : [plane - d, u, z]
  }
  /** A quad on a front, its corners given as seen with u running right on 's' and 'e'. */
  private on(part: Part, face: Face, plane: number, q: [number, number, number][]) {
    const p = q.map(([u, d, z]) => this.at(face, plane, u, d, z))
    if (face === 's' || face === 'e') this.quad(part, p[0], p[1], p[2], p[3])
    else this.quad(part, p[1], p[0], p[3], p[2])
  }
  panel(part: Part, face: Face, plane: number, u0: number, u1: number, z0: number, z1: number, d = 0) {
    this.on(part, face, plane, [[u0, d, z0], [u1, d, z0], [u1, d, z1], [u0, d, z1]])
  }
  /** A block standing on a front: front, sides and top; `also` adds 'b' (underside) and 'k' (back). */
  slab(part: Part, face: Face, plane: number, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, also = 'b') {
    this.panel(part, face, plane, u0, u1, z0, z1, d1)
    this.on(part, face, plane, [[u1, d1, z0], [u1, d0, z0], [u1, d0, z1], [u1, d1, z1]])
    this.on(part, face, plane, [[u0, d0, z0], [u0, d1, z0], [u0, d1, z1], [u0, d0, z1]])
    this.on(part, face, plane, [[u0, d1, z1], [u1, d1, z1], [u1, d0, z1], [u0, d0, z1]])
    if (also.includes('b')) this.on(part, face, plane, [[u0, d0, z0], [u1, d0, z0], [u1, d1, z0], [u0, d1, z0]])
    if (also.includes('k')) this.on(part, face, plane, [[u1, d0, z0], [u0, d0, z0], [u0, d0, z1], [u1, d0, z1]])
  }
  /**
   * A moulding along a front: [d, z] points from the bottom up. `m0` and `m1`
   * mitre its ends: 1 round an outer corner, -1 into an inner one, 0 square.
   */
  run(part: Part, face: Face, plane: number, u0: number, u1: number, prof: [number, number][], m0 = 0, m1 = 0) {
    const a = (d: number) => u0 - m0 * d, b = (d: number) => u1 + m1 * d
    for (let i = 0; i + 1 < prof.length; i++) {
      const [d, z] = prof[i], [e, y] = prof[i + 1]
      this.on(part, face, plane, [[a(d), d, z], [b(d), d, z], [b(e), e, y], [a(e), e, y]])
    }
    // The ends, fanned from the top against the wall, which sees every point.
    const [d0, z0] = prof[prof.length - 1]
    for (let i = 0; i + 2 < prof.length; i++) {
      const [d, z] = prof[i], [e, y] = prof[i + 1]
      if (!m1) this.tri(part, face, plane, [b(d0), d0, z0], [b(e), e, y], [b(d), d, z])
      if (!m0) this.tri(part, face, plane, [a(d0), d0, z0], [a(d), d, z], [a(e), e, y])
    }
  }
  /** A triangle on a front, wound like `on`. */
  tri(part: Part, face: Face, plane: number, a: [number, number, number], b: [number, number, number], c: [number, number, number]) {
    const p = [a, b, c].map(([u, d, z]) => this.down(this.at(face, plane, u, d, z)))
    if (face === 's' || face === 'e') part.tri(p[0], p[1], p[2])
    else part.tri(p[0], p[2], p[1])
  }
  /** A square post standing out from a front: its four sides. */
  post(part: Part, face: Face, plane: number, u: number, d: number, r: number, z0: number, z1: number) {
    const [x, y] = this.at(face, plane, u, d, 0)
    this.box(part, x - r, x + r, y - r, y + r, z0, z1, 'nsew')
  }
  /** A turned shape about an upright axis: [radius, z] from the bottom up, smooth round it. */
  lathe(part: Part, x: number, y: number, prof: number[][], n: number) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI
      const p = (t: number, [r, z]: number[]) => this.down([x + r * Math.cos(t), y + r * Math.sin(t), z])
      for (let j = 0; j + 1 < prof.length; j++) {
        const [r0, z0] = prof[j], [r1, z1] = prof[j + 1], l = Math.hypot(r1 - r0, z1 - z0) || 1
        const nn = (t: number): V3 => [((z1 - z0) / l) * Math.cos(t), ((z1 - z0) / l) * Math.sin(t), (r0 - r1) / l]
        if (r0 > 0) part.tri(p(a, prof[j]), p(b, prof[j]), p(b, prof[j + 1]), undefined, undefined, undefined, [nn(a), nn(b), nn(b)])
        if (r1 > 0) part.tri(p(a, prof[j]), p(b, prof[j + 1]), p(a, prof[j + 1]), undefined, undefined, undefined, [nn(a), nn(b), nn(a)])
      }
    }
  }
}

const ID = 'wsnc-stevens-center'
const BRICK = finish('red-brick', 0xba8a68)
const CREAM = finish('stone', 0xf1e2c4)
const BRONZE = finish('canopy-bronze', 0x4d4a49)
const SIGN = finish('neon-sign', 0xfbf3dc)
const B = 0.75

const W = -14, E = 15, S = -29.4, T = -14.8
const AW = -12.9, AE = 13.9, AN = 17.5, SN = 29.3
const BELT = 8.2, CROWN = 28.45, CORNICE = 34.7, TOP = 35.9
const ROWS = Array.from({ length: 7 }, (_, i) => 27.4 - i * 2.98)

function build(detail: boolean) {
  const brick = new Part(), cream = new Part(), window = new Part(), roof = new Part(), bronze = new Part(), sign = new Part()
  const k = new Kit(B)

  // ---- the tower ------------------------------------------------------------
  for (const [f, at, a, b] of [['s', S, W, E], ['e', E, S, T]] as [Face, number, number, number][]) {
    k.panel(cream, f, at, a, b, B, BELT); k.panel(brick, f, at, a, b, BELT, CROWN); k.panel(cream, f, at, a, b, CROWN, TOP)
  }
  k.panel(brick, 'w', W, S, T, B, TOP); k.panel(brick, 'n', T, W, E, B, TOP)
  const P = 0.5
  k.box(roof, W + P, E - P, S + P, T - P, 35, 35, 't')
  k.loft(cream, [[[W + P, S + P, 35], [E - P, S + P, 35], [E - P, T - P, 35], [W + P, T - P, 35]].reverse() as V3[], [[W + P, S + P, TOP], [E - P, S + P, TOP], [E - P, T - P, TOP], [W + P, T - P, TOP]].reverse() as V3[]])
  k.box(cream, W, E, S, S + P, TOP, TOP, 't'); k.box(cream, W, E, T - P, T, TOP, TOP, 't')
  k.box(cream, W, W + P, S + P, T - P, TOP, TOP, 't'); k.box(cream, E - P, E, S + P, T - P, TOP, TOP, 't')
  // The deep cornice, and the belts under the crown and over the second floor.
  const fronts = (part: Part, prof: [number, number][]) => { k.run(part, 's', S, W, E, prof, 0, 1); k.run(part, 'e', E, S, T, prof, 1, 0) }
  fronts(cream, [[0, CORNICE - 0.35], [0.25, CORNICE - 0.2], [0.35, CORNICE + 0.15], [0.9, CORNICE + 0.65], [0.9, TOP - 0.12], [0.6, TOP], [0, TOP]])
  fronts(cream, [[0, CROWN - 0.15], [0.25, CROWN], [0.25, CROWN + 0.25], [0, CROWN + 0.4]])
  fronts(cream, [[0, BELT - 0.3], [0.18, BELT - 0.2], [0.18, BELT + 0.05], [0, BELT + 0.12]])

  // Window columns: 2-2-3-2-2 on Fourth Street, 2-1-2 on Marshall.
  const south = [[-12.6, -10.6], [-7.05, -5.1], [-1.75, -0.1, 1.55], [4.9, 6.85], [10.4, 12.4]]
  const east = [[-27.8, -25.95], [-23.05], [-20.1, -18.05]]
  const sash = (f: Face, at: number, u: number, w: number, z: number, h: number) => {
    if (detail) {
      k.panel(cream, f, at, u - w / 2 - 0.13, u + w / 2 + 0.13, z - h / 2 - 0.05, z + h / 2 + 0.13, 0.03)
      k.slab(bronze, f, at, u - w / 2 - 0.18, u + w / 2 + 0.18, z - h / 2 - 0.2, z - h / 2 - 0.05, 0, 0.12)
    }
    k.panel(window, f, at, u - w / 2, u + w / 2, z - h / 2, z + h / 2, 0.055)
  }
  const column = (f: Face, at: number, u: number, w: number, rows: number[]) => {
    if (detail) { for (const z of rows) sash(f, at, u, w, z, 1.65); return }
    for (let i = 0; i < rows.length; i += 2) {
      const a = rows[i], b = rows[Math.min(i + 1, rows.length - 1)]
      k.panel(window, f, at, u - w / 2, u + w / 2, b - 0.85, a + 0.85, 0.05)
    }
  }
  /** A round-headed window: jambs up to `spring`, then a half circle. */
  const arched = (f: Face, at: number, u: number, w: number, z0: number, spring: number, part: Part, d: number) => {
    const r = w / 2, n = detail ? 10 : 8
    k.panel(part, f, at, u - r, u + r, z0, spring, d)
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI, b = ((i + 1) / n) * Math.PI
      k.tri(part, f, at, [u, d, spring], [u + r * Math.cos(a), d, spring + r * Math.sin(a)], [u + r * Math.cos(b), d, spring + r * Math.sin(b)])
    }
  }
  const crown = (f: Face, at: number, u: number) => {
    if (detail) { sash(f, at, u, 0.95, 30.25, 1.55); arched(f, at, u, 1.45, 32.3, 33.25, cream, 0.12); arched(f, at, u, 1, 32.35, 33.3, window, 0.15) }
    else arched(f, at, u, 1.05, 29.45, 33.4, window, 0.05)
  }
  south.forEach((g, i) => g.forEach((u) => { column('s', S, u, i === 2 ? 1 : 1.1, i === 2 ? ROWS.slice(0, 3) : ROWS); crown('s', S, u) }))
  east.flat().forEach((u) => { column('e', E, u, 1.1, ROWS); crown('e', E, u) })
  // Brick strips divide the shaft, carried up as pilasters through the crown.
  const strip = (f: Face, at: number, u: number) => {
    k.slab(brick, f, at, u - 0.42, u + 0.42, BELT, CROWN, 0, 0.14)
    k.slab(cream, f, at, u - 0.5, u + 0.5, CROWN + 0.4, CORNICE - 0.35, 0, 0.18)
  }
  for (const u of [-8.85, -3.3, 3.1, 8.65]) strip('s', S, u)
  for (const u of [-24.5, -21.6]) strip('e', E, u)
  for (const [f, at, a, b] of [['s', S, W, W + 0.7], ['s', S, E - 0.9, E], ['e', E, S, S + 0.7], ['e', E, T - 0.9, T]] as [Face, number, number, number][]) k.slab(cream, f, at, a, b, CROWN + 0.4, CORNICE - 0.35, 0, 0.18)
  if (detail) {
    // Slim half-columns between the paired windows, brackets under the cornice.
    for (const [f, at, us] of [['s', S, south], ['e', E, east]] as [Face, number, number[][]][]) for (const g of us) {
      const ends = [g[0] - 0.95, ...g.slice(1).map((u, i) => (u + g[i]) / 2), g[g.length - 1] + 0.95]
      for (const u of ends) k.slab(cream, f, at, u - 0.13, u + 0.13, CROWN + 0.4, CORNICE - 0.35, 0, 0.2)
    }
    for (const [f, at, a, b] of [['s', S, W, E], ['e', E, S, T]] as [Face, number, number, number][]) {
      const n = Math.round((b - a) / 0.97)
      for (let i = 0; i < n; i++) { const u = a + ((b - a) * (i + 0.5)) / n; k.slab(cream, f, at, u - 0.2, u + 0.2, CORNICE + 0.05, CORNICE + 0.6, 0.2, 0.75) }
      // The crest of small shells along the cornice.
      for (let i = 0; i < n; i += 2) { const u = a + ((b - a) * (i + 1)) / n; k.tri(cream, f, at, [u - 0.42, 0.55, TOP], [u + 0.42, 0.55, TOP], [u, 0.55, TOP + 0.4]); k.tri(cream, f, at, [u + 0.42, 0.54, TOP], [u - 0.42, 0.54, TOP], [u, 0.54, TOP + 0.4]) }
    }
  }
  // The shields where the crown meets the shaft.
  const shield = (f: Face, at: number, u: number, r: number) => {
    const n = detail ? 12 : 8, z = CROWN + 0.15
    for (let i = 0; i < n; i++) {
      const p = (j: number, s: number, d: number): [number, number, number] => [u + r * 0.75 * s * Math.cos((j / n) * 2 * Math.PI), d, z + r * s * Math.sin((j / n) * 2 * Math.PI)]
      k.tri(cream, f, at, [u, 0.75, z], p(i, 0.6, 0.65), p(i + 1, 0.6, 0.65))
      for (const [s0, d0, s1, d1] of [[0.6, 0.65, 1, 0.45], [1, 0.45, 1, 0]]) { k.tri(cream, f, at, p(i, s0, d0), p(i, s1, d1), p(i + 1, s1, d1)); k.tri(cream, f, at, p(i, s0, d0), p(i + 1, s1, d1), p(i + 1, s0, d0)) }
    }
  }
  shield('s', S, -0.1, 1.05); shield('e', E, -23.05, 0.75)

  // The glass wall set into the middle bay in the 1980s.
  const G0 = -2.85, G1 = 2.65, GB = 8.45, GT = 19.1
  k.panel(window, 's', S, G0, G1, GB, GT, 0.05)
  const nx = detail ? 5 : 3, nz = detail ? 8 : 4, m = detail ? 0.06 : 0.11
  for (let i = 0; i <= nx; i++) { const u = G0 + ((G1 - G0) * i) / nx; k.slab(cream, 's', S, u - m, u + m, GB, GT, 0, 0.13) }
  for (let i = 0; i <= nz; i++) { const z = GB + ((GT - GB) * i) / nz; k.slab(cream, 's', S, G0, G1, z - m, z + m, 0, 0.11) }

  // Second floor: cream stone, a pediment over every window.
  const pediment = (f: Face, at: number, u: number) => {
    k.panel(window, f, at, u - 0.5, u + 0.5, 5.75, 7.45, 0.05)
    const a = u - 0.95, b = u + 0.95, z = 7.75, h = 8.75, d = 0.3
    if (!detail) return
    k.tri(cream, f, at, [a, d, z], [b, d, z], [u, d, h])
    const slope = (x0: number, z0: number, x1: number, z1: number) => { k.tri(cream, f, at, [x0, d, z0], [x1, d, z1], [x1, 0, z1]); k.tri(cream, f, at, [x0, d, z0], [x1, 0, z1], [x0, 0, z0]) }
    slope(a, z, u, h); slope(u, h, b, z); slope(b, z, a, z)
    for (const s of [-0.72, 0.72]) k.slab(cream, f, at, u + s - 0.14, u + s + 0.14, 5.7, z, 0, 0.18)
  }
  south.flat().forEach((u) => pediment('s', S, u)); east.flat().forEach((u) => pediment('e', E, u))
  if (!detail) for (const [f, at, us] of [['s', S, south.flat()], ['e', E, east.flat()]] as [Face, number, number[]][]) for (const u of us) {
    k.tri(cream, f, at, [u - 0.95, 0.19, 8.1], [u + 0.95, 0.19, 8.1], [u, 0.19, 8.95])
  }

  // Street floor: lattice windows between stone piers, the doors in the middle.
  const GR = 1.25
  const grid = (f: Face, at: number, a: number, b: number) => {
    k.panel(window, f, at, a, b, GR + 0.9, 4.35, 0.05)
    if (!detail) return
    const n = Math.round((b - a) / 0.8)
    for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n; k.slab(cream, f, at, u - 0.05, u + 0.05, GR + 0.9, 4.35, 0, 0.1) }
    for (const z of [2.15, 2.9, 3.65, 4.35]) k.slab(cream, f, at, a, b, z - 0.05, z + 0.05, 0, 0.09)
  }
  for (const [a, b] of [[10.4, 13.6], [6, 8.9], [-8.2, -5], [-12.8, -9.8]]) grid('s', S, a, b)
  for (const [a, b] of [[-28, -25.6], [-22.6, -20.8]]) grid('e', E, a, b)
  k.panel(window, 's', S, -2.8, 3.4, GR, 4.35, 0.05)
  k.slab(cream, 's', S, -2.8, 3.4, 3.5, 3.65, 0, 0.35)
  for (let i = 0; i <= 4; i++) { const u = -2.8 + 1.55 * i; k.slab(bronze, 's', S, u - 0.16, u + 0.16, GR, 3.5, 0, 0.12) }
  if (detail) for (let i = 0; i < 4; i++) { const u = -2.8 + 1.55 * (i + 0.5); k.slab(bronze, 's', S, u - 0.62, u + 0.62, GR, GR + 0.45, 0, 0.1); k.slab(bronze, 's', S, u - 0.05, u + 0.05, GR, 3.5, 0, 0.1) }

  // ---- the canopy: a barrel roof on posts along both streets -------------------
  const D0 = 0.15, D1 = 1.95, Z0 = 4.45, Z1 = 4.85
  const barrel = (f: Face, at: number, a: number, b: number) => {
    const r = (D1 - D0) / 2, c = (D0 + D1) / 2, n = detail ? 8 : 6
    const p = (i: number): [number, number] => [c + r * Math.cos((i / n) * Math.PI), Z1 + r * 0.95 * Math.sin((i / n) * Math.PI)]
    // Outer to inner over the top, with half-round ends, and a flat soffit.
    k.run(bronze, f, at, a, b, Array.from({ length: n + 1 }, (_, i) => p(i)))
  }
  const corner = 0.4
  k.box(bronze, W, E + D1, S - D1, S - D0, Z0, Z1); k.box(bronze, E + D0, E + D1, S - D0, -15.6, Z0, Z1)
  barrel('s', S, W, E - corner - 0.9); barrel('e', E, S + corner, -15.6)
  // Posts, in pairs by the corner, with pale capitals (gilt on the real ones).
  const posts: [number, number][] = [[E + D1 - 0.15, S - D1 + 0.15], ...[-13.4, -9.6, -5.8, -3, 3, 6.4, 9.8, 13.3].map((x) => [x, S - D1 + 0.15] as [number, number]), ...[-26.2, -23.2, -20.2, -17.6, -15.8].map((y) => [E + D1 - 0.15, y] as [number, number])]
  for (const [x, y] of posts) {
    k.box(bronze, x - 0.1, x + 0.1, y - 0.1, y + 0.1, B, Z0, 'nsew')
    if (detail) { k.box(bronze, x - 0.17, x + 0.17, y - 0.17, y + 0.17, B, 1.95, 'nsewt'); k.lathe(cream, x, y, [[0.12, 3.3], [0.24, 3.7], [0, 3.7]], 6); k.box(bronze, x - 0.07, x + 0.07, y - 0.07, y + 0.07, Z1, 6.05, 'nsewt') }
  }
  if (detail) {
    // The open top rail between the post heads, and lit bulbs under the edge.
    k.box(bronze, W + 0.6, E + D1 - 0.1, S - D1 + 0.11, S - D1 + 0.19, 5.75, 5.85); k.box(bronze, E + D1 - 0.19, E + D1 - 0.11, S - D1 + 0.19, -15.8, 5.75, 5.85)
    for (let i = 0; i < 28; i++) { const x = W + 0.5 + i * 1.08; k.box(sign, x - 0.06, x + 0.06, S - D1 - 0.06, S - D1, 4.52, 4.64) }
    for (let i = 0; i < 13; i++) { const y = -30.3 + i * 1.12; k.box(sign, E + D1, E + D1 + 0.06, y - 0.06, y + 0.06, 4.52, 4.64) }
  }
  // The lit name boards: over the doors, and at the Marshall Street end.
  const board = (f: Face, at: number, a: number, b: number, z0: number, z1: number) => {
    k.slab(bronze, f, at, a - 0.18, b + 0.18, z0 - 0.18, z1 + 0.18, 0, 0.3, 'bk')
    k.panel(sign, f, at, a, b, z0, z1, 0.33)
  }
  board('s', S - D1, -1.5, 2, 5, 6.5); board('e', E + D1, -17.4, -15.5, 5, 6.4)
  if (detail) for (const x of [-2.6, 3.1]) {
    // The ring either side of the board.
    const n = 12, r = 0.72, z = 5.65
    for (let i = 0; i < n; i++) {
      const p = (j: number, s: number): V3 => [x + s * Math.cos((j / n) * 2 * Math.PI), S - D1 - 0.1, z + s * Math.sin((j / n) * 2 * Math.PI)]
      const q = (v: V3): V3 => [v[0], v[1] + 0.12, v[2]]
      const [a, b, c, d] = [p(i, r - 0.12), p(i, r), p(i + 1, r), p(i + 1, r - 0.12)]
      k.quad(bronze, a, b, c, d); k.quad(bronze, q(d), q(c), q(b), q(a)); k.quad(bronze, b, q(b), q(c), c); k.quad(bronze, a, d, q(d), q(a))
    }
  }

  // ---- rooftop of the tower ------------------------------------------------------
  // The machine rooms on the west, in two heights, and the round-flued chimney.
  k.box(brick, W, -9.8, -26.6, -15.3, 35, 39.8, 'nse'); k.panel(brick, 'w', W, -26.6, -15.3, TOP, 39.8); k.box(cream, W, -9.8, -26.6, -15.3, 39.8, 39.8, 't')
  k.box(brick, -9.8, -8, -26.6, -19.6, 35, 38.4, 'nse'); k.box(cream, -9.8, -8, -26.6, -19.6, 38.4, 38.4, 't')
  k.box(brick, 12.2, 14.7, -15.6, -13.1, 19, 38.2, 'nsewb'); k.box(cream, 12.1, 14.8, -15.7, -13, 38.2, 38.7); k.lathe(bronze, 13.45, -14.35, [[0.85, 38.7], [0.85, 38.75], [0, 38.75]], detail ? 12 : 8)
  for (const x of [-2.5, 3.2, 8.4]) {
    k.box(roof, x - 1.4, x + 1.4, -23.4, -18.2, 35, 37.5, 'nsewt')
    if (detail) for (const y of [-22.4, -20.8, -19.2]) for (const s of [-0.65, 0.65]) k.lathe(bronze, x + s, y, [[0.52, 37.5], [0.52, 37.7], [0, 37.7]], 8)
  }

  // ---- the auditorium ---------------------------------------------------------------
  const PA = 20.4, HI = 22.4, STEP = -3.3, q = 0.4
  k.panel(brick, 'e', AE, T, STEP, B, HI); k.panel(brick, 'e', AE, STEP, AN, B, PA)
  k.panel(brick, 'w', AW, T, STEP, B, HI); k.panel(brick, 'w', AW, STEP, AN, B, PA)
  // Parapets: tops, backs and the step's end.
  for (const [a, b, z] of [[T, STEP, HI], [STEP, AN, PA]]) {
    k.box(brick, AW, AW + q, a, b, 19, z, 'te'); k.box(brick, AE - q, AE, a, b, 19, z, 'tw')
  }
  k.box(brick, AW, AW + q, STEP, STEP, PA, HI, 'n'); k.box(brick, AE - q, AE, STEP, STEP, PA, HI, 'n')
  // A low gable, flattening beside the tower.
  const mid = (AW + AE) / 2, side = 19.9, ridge = 21.6
  for (const [y0, y1, a, b] of [[-3.5, AN, side, side], [-10, -3.5, ridge, side], [T, -10, ridge, ridge]]) {
    k.quad(roof, [AW + q, y0, a], [mid, y0, ridge], [mid, y1, ridge], [AW + q, y1, b]); k.quad(roof, [mid, y0, ridge], [AE - q, y0, a], [AE - q, y1, b], [mid, y1, ridge])
  }
  // The stage house: brick below, pale cladding above.
  const ST = 27.7, SD = 26.5, SB = 20.4
  for (const [f, at, a, b] of [['e', AE, AN, SN], ['n', SN, AW, AE], ['w', AW, AN, SN]] as [Face, number, number, number][]) { k.panel(brick, f, at, a, b, B, SB); k.panel(cream, f, at, a, b, SB, ST) }
  k.panel(cream, 's', AN, AW, AE, 19.5, ST)
  k.box(roof, AW + q, AE - q, AN + q, SN - q, SD, SD, 't')
  const o: V3[] = [[AW, AN, ST], [AE, AN, ST], [AE, SN, ST], [AW, SN, ST]], n: V3[] = [[AW + q, AN + q, ST], [AE - q, AN + q, ST], [AE - q, SN - q, ST], [AW + q, SN - q, ST]]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; k.quad(cream, o[i], o[j], n[j], n[i]); k.quad(cream, [n[j][0], n[j][1], SD], [n[i][0], n[i][1], SD], n[i], n[j]) }
  // Four long smoke hatches.
  for (const x of [-7.2, -2.4, 2.8, 7.8]) k.box(cream, x - 0.9, x + 0.9, 19.5, 27, SD, SD + 0.45, 'nsewt')
  // Marshall Street wall: shallow piers, stone coping, the fire escape.
  if (detail) {
    for (const y of [-9.5, -3.6, 2.2, 8, 13.8, 19.6, 25.4]) k.slab(brick, 'e', AE, y - 0.35, y + 0.35, B, 19.6, 0, 0.12)
    k.slab(brick, 'e', AE, STEP, SN, 19.5, 19.85, 0, 0.14)
  }
  k.slab(cream, 'e', AE, STEP, AN, PA - 0.18, PA, 0, 0.1); k.slab(cream, 'e', AE, T, STEP, HI - 0.18, HI, 0, 0.1)
  k.panel(bronze, 'e', AE, 3.9, 5, 10.25, 12.4, 0.05); k.panel(bronze, 'e', AE, 15.6, 16.9, 2.7, 4.9, 0.05)
  k.slab(bronze, 'e', AE, 3.2, 6.6, 10.05, 10.2, 0, 1.3)
  const flight = (y0: number, z0: number, y1: number, z1: number) => {
    // A solid sloping band: the stair seen from the street.
    const c: V3[] = [[AE + 0.15, y0, z0], [AE + 1.2, y0, z0], [AE + 1.2, y1, z1], [AE + 0.15, y1, z1]], up = (v: V3): V3 => [v[0], v[1], v[2] + 0.3]
    k.quad(bronze, up(c[0]), up(c[1]), up(c[2]), up(c[3])); k.quad(bronze, c[3], c[2], c[1], c[0]); k.quad(bronze, c[1], c[2], up(c[2]), up(c[1])); k.quad(bronze, c[3], c[0], up(c[0]), up(c[3]))
    k.quad(bronze, c[2], c[3], up(c[3]), up(c[2]))
  }
  flight(6.6, 9.9, 16.4, 2.5)
  if (detail) {
    for (const z of [10.7, 11.2]) { k.slab(bronze, 'e', AE, 3.2, 6.6, z, z + 0.07, 1.23, 1.3, 'bk'); k.box(bronze, AE, AE + 1.3, 3.2, 3.27, z, z + 0.07) }
    for (let i = 0; i <= 3; i++) k.post(bronze, 'e', AE, 3.25 + i * 1.1, 1.26, 0.04, 10.2, 11.25)
    for (let i = 0; i <= 6; i++) { const t = i / 6; k.post(bronze, 'e', AE, 6.6 + 9.8 * t, 1.16, 0.04, 10.1 - 7.4 * t, 11.2 - 7.4 * t) }
    const y0 = 6.6, y1 = 16.4, r = (y: number) => 11.2 - (7.4 * (y - y0)) / (y1 - y0)
    for (const x of [AE + 1.12, AE + 1.2]) { const c: V3[] = [[x, y0, r(y0) - 0.08], [x, y1, r(y1) - 0.08], [x, y1, r(y1)], [x, y0, r(y0)]]; if (x > AE + 1.15) k.quad(bronze, c[0], c[1], c[2], c[3]); else k.quad(bronze, c[1], c[0], c[3], c[2]) }
    k.quad(bronze, [AE + 1.12, y0, r(y0)], [AE + 1.2, y0, r(y0)], [AE + 1.2, y1, r(y1)], [AE + 1.12, y1, r(y1)])
    k.quad(bronze, [AE + 1.12, y1, r(y1) - 0.08], [AE + 1.2, y1, r(y1) - 0.08], [AE + 1.2, y0, r(y0) - 0.08], [AE + 1.12, y0, r(y0) - 0.08])
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: brick, material: BRICK },
    { part: cream, material: CREAM },
    { part: window, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
    { part: bronze, material: BRONZE },
    { part: sign, material: SIGN },
  ]
  return writeGlb(ID, parts, { source: `generators/${ID}.ts` })
}

if (import.meta.main) {
  const dir = join(import.meta.dir, '..', 'models')
  writeFileSync(join(dir, `${ID}.glb`), build(false))
  writeFileSync(join(dir, `${ID}.detail.glb`), build(true))
}
