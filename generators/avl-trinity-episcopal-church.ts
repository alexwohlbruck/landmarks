/**
 * Trinity Episcopal Church, Church and Aston Streets, Asheville (Bertram
 * Grosvenor Goodhue, 1912-1913), with its parish house — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/avl-trinity-episcopal-church.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres; catalog bearing 347, so the street front
 * faces -x. Anchor = centroid of OSM way/490448535.
 *
 * What makes it recognisable: the blunt red-brick corner tower with a gable
 * roof of its own, paired belfry arches with green copper louvres and a small
 * copper fleche; the steep front gable with its great traceried window between
 * stepped piers; the rock-faced stone base that grows down the hill; the long
 * slate roof that flares over low aisles; the gabled transepts; the arched
 * brick porch and stair on the south side; the red doors.
 *
 * Evidence
 * - OSM: way/490448535, one outline over the church, the parish house behind
 *   it, the south building and the hall. They touch above ground, so all are
 *   here, and the outline covers nothing else.
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 0.5 m grid, about 1.5-2 m south
 *   of the outline; positions follow the outline. y = 0 is 3.5 m over its
 *   ground_min, the ground at the hall's south-east corner; the street stands
 *   at 5.2 by the tower and 3.7 at the south-west corner. Measured: nave ridge
 *   20.6, break of slope 14 and eaves 10.9; transept ridges 16; tower ridge
 *   26.2, gable coping 26.9, fleche 29.1; stair turret 19.2; chimney 20.2;
 *   flat south aisle 10.1; parish house ridge 11.2 and eaves 9.6; south
 *   building ridge 13.9, eaves 10.1, west bay 12.1; hall ridge 11.8, eaves 6.2.
 * - USGS NAIP aerial: roof plan and roof colours.
 * - Estimated from the photos, scaled to the lidar heights: every opening,
 *   buttress, string course, the porch, its stair and the stone base (7.0).
 * - Look-only references: none.
 *
 * Photos (evidence): Warren LeMay, "Trinity Episcopal Church, Asheville, NC",
 * CC0, Commons files (45830206655), (45830206825), (45830206885),
 * (45830206975, doorway), (45830207175), (45830207355), (45830207535),
 * (46021009854), (46021010484), (46021010564), (46021010824, courtyard),
 * (46692849202) and (46692849302, south building):
 *   https://commons.wikimedia.org/wiki/File:Trinity_Episcopal_Church,_Asheville,_NC_(45830206655).jpg
 * and Upstateherd, "Trinity Episcopal Church - 1912.jpg", CC BY-SA 4.0:
 *   https://commons.wikimedia.org/wiki/File:Trinity_Episcopal_Church_-_1912.jpg
 *
 * Doubts: no photo shows the hall, the parish house's long sides or the
 * church's east end, so their walls are plain brick. The south building's
 * east half and its small south porch are seen only obliquely.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Wall, box, face, prism, rect, save, type P2 } from './avl-ymi-building'

const ID = 'avl-trinity-episcopal-church'
const BASE = 7.0 // top of the rock-faced stone
const RY = 11.3 // the nave's ridge line
const NAVE: P2[] = [[0, 20.6], [5.2, 14], [9.35, 10.9]] // offset from the ridge, height
const FX = -34.9, EX = 2.45 // front and east end
const T = { x0: FX, x1: -29.2, y0: 15.6, y1: 21.6, eave: 22.9, ridge: 26.2 }
const TY = (T.y0 + T.y1) / 2, TX = -13.75 // tower ridge; transept centre

function build(det: boolean) {
  const m = { brick: new Part(), trim: new Part(), slate: new Part(), patina: new Part(), window: new Part(), door: new Part() }
  const west = (x: number, y1: number, y0: number) => new Wall([x, y1], [x, y0])
  const east = (x: number, y0: number, y1: number) => new Wall([x, y0], [x, y1])
  const south = (y: number, x0: number, x1: number) => new Wall([x0, y], [x1, y])
  const north = (y: number, x1: number, x0: number) => new Wall([x1, y], [x0, y])

  // ---- helpers
  /** A pitched roof along x or y: profile from the ridge out, with a dark underside and fascia. */
  const roof = (alongX: boolean, a: number, b: number, c: number, prof: P2[], sides: number[] = [1, -1], t = 0.22) => {
    const at = (l: number, o: number, z: number): V3 => (alongX ? [l, c + o, z] : [c + o, l, z])
    const dir = (l: number, o: number, z: number): V3 => (alongX ? [l, o, z] : [o, l, z])
    for (const s of sides) for (let i = 0; i + 1 < prof.length; i++) {
      const [o0, z0] = prof[i], [o1, z1] = prof[i + 1]
      face(m.slate, [at(a, s * o0, z0), at(b, s * o0, z0), at(b, s * o1, z1), at(a, s * o1, z1)], [0, 0, 1])
      for (const [l, k] of [[a, -1], [b, 1]]) face(m.slate, [at(l, s * o0, z0), at(l, s * o1, z1), at(l, s * o1, z1 - t), at(l, s * o0, z0 - t)], dir(k, 0, 0))
      if (i + 2 === prof.length) {
        face(m.slate, [at(a, s * o1, z1), at(b, s * o1, z1), at(b, s * o1, z1 - t), at(a, s * o1, z1 - t)], dir(0, s, 0))
        face(m.slate, [at(a, s * o1, z1 - t), at(b, s * o1, z1 - t), at(b, s * (o1 - 1), z1 - t), at(a, s * (o1 - 1), z1 - t)], [0, 0, -1])
      }
    }
  }
  const ridge = (alongX: boolean, a: number, b: number, c: number, z: number) => {
    const h = 0.14
    if (alongX) box(m.patina, a, b, c - h, c + h, z - 0.12, z + 0.1); else box(m.patina, c - h, c + h, a, b, z - 0.12, z + 0.1)
  }
  /** Brick up to a profile of [u, z] points, drawn in strips so steps and hollows stay true. */
  const strips = (w: Wall, prof: P2[], z0: number, d = 0) => {
    for (let i = 0; i + 1 < prof.length; i++) {
      const [u0, a] = prof[i], [u1, b] = prof[i + 1]
      if (u1 - u0 > 0.01) w.put(m.brick, [[u0, z0], [u1, z0], [u1, b], [u0, a]], d)
    }
  }
  /** A parapet wall: brick both sides, pale coping along the top. */
  const parapet = (w: Wall, prof: P2[], z0: number, thick: number) => {
    const back = new Wall([w.at(w.l, 0, -thick)[0], w.at(w.l, 0, -thick)[1]], [w.at(0, 0, -thick)[0], w.at(0, 0, -thick)[1]])
    strips(w, prof, z0); strips(back, [...prof].reverse().map(([u, z]) => [w.l - u, z] as P2), z0)
    const n = prof.length - 1, c = 0.24, o = 0.07
    for (const [i, k] of [[0, -1], [n, 1]]) { const [u, z] = prof[i]; face(m.brick, [w.at(u, z0), w.at(u, z), w.at(u, z, -thick), w.at(u, z0, -thick)], [w.t[0] * k, w.t[1] * k, 0]) }
    for (let i = 0; i < n; i++) {
      const [u0, a] = prof[i], [u1, b] = prof[i + 1]
      if (u1 - u0 < 0.01) { // the riser of a step
        const k = a > b ? 1 : -1, lo = Math.min(a, b), hi = Math.max(a, b)
        face(m.brick, [w.at(u0, lo), w.at(u0, hi), w.at(u0, hi, -thick), w.at(u0, lo, -thick)], [w.t[0] * k, w.t[1] * k, 0])
        continue
      }
      const f0 = i === 0 || prof[i - 1][1] < a - 0.01 && prof[i - 1][0] > u0 - 0.01 ? u0 - o : u0, f1 = i === n - 1 || prof[i + 2][1] < b - 0.01 && prof[i + 2][0] < u1 + 0.01 ? u1 + o : u1
      const s: P2[] = [[f0, a - 0.05], [f1, b - 0.05], [f1, b + c], [f0, a + c]]
      w.put(m.trim, s, o, -thick - o); back.put(m.trim, s.map(([u, z]) => [w.l - u, z] as P2), o)
    }
  }
  /** A low pointed (Tudor) or lancet head: convex, apex at spring + rise. */
  const pointed = (c: number, w: number, z0: number, spring: number, rise: number, seg = det ? 10 : 6): P2[] => {
    const s: P2[] = [[c - w / 2, z0], [c + w / 2, z0]]
    for (let i = 0; i <= seg; i++) { const t = 1 - (2 * i) / seg; s.push([c + (t * w) / 2, spring + rise * (1 - Math.abs(t) ** 1.7)]) }
    return s
  }
  const headAt = (u: number, w: number, spring: number, rise: number) => spring + rise * (1 - Math.min(1, Math.abs((2 * u) / w)) ** 1.7)
  /** A traceried window: pale surround, dark glass, mullions and a fork of tracery in the head. */
  const great = (w: Wall, c: number, wd: number, z0: number, spring: number, rise: number, lights: number, bar = 0.15) => {
    w.put(m.trim, pointed(c, wd + 0.6, z0 - 0.25, spring, rise + 0.32), 0.1)
    w.put(m.window, pointed(c, wd, z0, spring, rise), 0.14)
    const k = wd / lights
    for (let i = 1; i < lights; i++) { const u = -wd / 2 + i * k; w.rect(m.trim, c + u - bar / 2, c + u + bar / 2, z0, headAt(u, wd, spring, rise) - 0.12, 0.17) }
    if (det) for (let i = 0; i < lights; i++) { // each light closes in a small pointed head
      const u = -wd / 2 + (i + 0.5) * k, z = Math.min(spring - 0.1, headAt(Math.abs(u) + k / 2, wd, spring, rise) - 0.75)
      for (const s of [-1, 1]) w.put(m.trim, [[c + u + (s * k) / 2, z], [c + u + (s * k) / 2, z + 0.2], [c + u, z + 0.55], [c + u, z + 0.35]], 0.18)
    }
  }
  /** Square-headed stone window of n lights. */
  const lights = (w: Wall, c: number, wd: number, z0: number, z1: number, n: number, d = 0, fr = 0.2) => {
    w.rect(m.trim, c - wd / 2 - fr, c + wd / 2 + fr, z0 - fr, z1 + fr, d + 0.05)
    if (!det) { w.rect(m.window, c - wd / 2, c + wd / 2, z0, z1, d + 0.09); return }
    const k = wd / n
    for (let i = 0; i < n; i++) w.put(m.window, pointed(c - wd / 2 + (i + 0.5) * k, k - 0.12, z0, z1 - 0.38, 0.36, 4), d + 0.09)
  }
  /** White casement of the parish buildings: toothed stone surround, mullion and transom. */
  const casement = (w: Wall, c: number, wd: number, z0: number, z1: number) => {
    w.rect(m.trim, c - wd / 2 - 0.2, c + wd / 2 + 0.2, z0 - 0.2, z1 + 0.25, 0.05)
    w.rect(m.window, c - wd / 2, c + wd / 2, z0, z1, 0.09)
    if (det) { w.rect(m.trim, c - 0.06, c + 0.06, z0, z1, 0.12); w.rect(m.trim, c - wd / 2, c + wd / 2, z1 - (z1 - z0) * 0.36, z1 - (z1 - z0) * 0.36 + 0.1, 0.12) }
  }
  /** Red doors under a pointed stone hood. */
  const portal = (w: Wall, c: number, wd: number, z0: number, spring: number, rise: number, d = 0) => {
    w.put(m.trim, pointed(c, wd + 0.8, z0, spring, rise + 0.45), d + 0.22, d)
    w.put(m.door, pointed(c, wd, z0, spring, rise), d + 0.26)
    if (det) w.rect(m.trim, c - 0.03, c + 0.03, z0, spring, d + 0.28)
  }
  /** The rock-faced base and its pale weathering along a wall. */
  const plinth = (w: Wall, u0: number, u1: number, top = BASE) => { w.rect(m.slate, u0, u1, 0, top - 0.25, 0.14, 0); w.rect(m.trim, u0, u1, top - 0.3, top, 0.2, 0) }

  // ---- the nave
  const S = south(RY - 8.85, FX, EX), N = north(RY + 8.85, EX, FX) // u from the west on S, from the east on N
  const wallTop = 11.05, sx = (x: number) => x - FX, nx = (x: number) => EX - x
  S.rect(m.brick, 0, sx(-9), 0, wallTop); N.rect(m.brick, 0, N.l, 0, wallTop)
  roof(true, FX + 0.6, EX - 0.4, RY, NAVE, [1]); roof(true, FX + 0.6, -9, RY, NAVE, [-1])
  roof(true, -9, EX - 0.4, RY, [NAVE[0], [4.2, 15.27]], [-1])
  ridge(true, FX + 0.6, EX - 0.4, RY, 20.6)
  south(RY - 4, -9, EX).rect(m.brick, 0, EX + 9, 10, 15.4) // clerestory wall over the flat south aisle
  east(-9, RY - 9, RY - 4).put(m.brick, [[0, 10], [5, 10], [5, 15.3], [3.85, 13.95], [0, 11.1]], 0)
  box(m.brick, -9.2, 1.6, 2.5, RY - 3.9, 0, 10.1); face(m.slate, [[-9, 2.7, 10.13], [1.5, 2.7, 10.13], [1.5, RY - 4, 10.13], [-9, RY - 4, 10.13]], [0, 0, 1])
  const EW = east(EX, RY - 4.1, RY + 8.85)
  parapet(EW, [[0, 15.4], [4.1, 20.9], [9.3, 14.3], [12.95, 11.5]], 0, 0.6)
  // chimney
  box(m.brick, -10.4, -8.9, 6.1, 7.5, 12, 20.1)
  box(m.trim, -10.46, -8.84, 6.04, 7.56, 18, 18.2)
  if (det) for (const o of [-0.35, 0.35]) { south(6.1, -10.4, -8.9).rect(m.window, 0.6 + o, 0.9 + o, 18.5, 19.7, 0.03); west(-10.4, 7.5, 6.1).rect(m.window, 0.55 + o, 0.85 + o, 18.5, 19.7, 0.03) }

  // aisle windows and buttresses, three to a side west of the transepts
  for (const [x, n] of [[-27.4, 3], [-23.6, 3], [-19.6, 3]]) {
    lights(S, sx(x), 2, 8.9, 10.35, n)
    if (x > -27) lights(N, nx(x + 0.2), 2, 8.9, 10.35, n)
  }
  for (const x of [-25.5, -21.6]) { box(m.brick, x - 0.4, x + 0.4, RY - 9.25, RY - 8.8, 0, 10.6); box(m.brick, x - 0.2, x + 0.6, RY + 8.8, RY + 9.25, 0, 10.6); box(m.trim, x - 0.45, x + 0.45, RY - 9.3, RY - 8.8, BASE - 0.2, BASE); box(m.trim, x - 0.25, x + 0.65, RY + 8.8, RY + 9.3, BASE - 0.2, BASE) }
  S.rect(m.trim, 5, sx(-17.4), BASE - 0.2, BASE, 0.1, 0); N.rect(m.trim, nx(-17.4), nx(-27.3), BASE - 0.2, BASE, 0.1, 0)
  for (const x of [-6.6, -1.6]) lights(N, nx(x), 2, 8.9, 10.35, 3)

  // ---- the transepts
  for (const s of [1, -1]) {
    const y = s > 0 ? 22.6 : 0.4, h = 3.45
    const w = s > 0 ? north(y, TX + h, TX - h) : south(y, TX - h, TX + h)
    strips(w, [[0, 12.2], [h, 15.95], [2 * h, 12.2]], 0)
    for (const [x, k] of [[TX - h, -1], [TX + h, 1]]) face(m.brick, [[x, y, 0], [x, RY + s * 5, 0], [x, RY + s * 5, 12.3], [x, y, 12.3]], [k, 0, 0])
    roof(false, Math.min(y + s * 0.1, RY + s * 3.7), Math.max(y + s * 0.1, RY + s * 3.7), TX, [[0, 16.05], [h + 0.3, 11.95]])
    ridge(false, Math.min(y + s * 0.1, RY + s * 3.7), Math.max(y + s * 0.1, RY + s * 3.7), TX, 16.05)
    great(w, h, 2.5, 9.1, 11.2, 1.75, 4, 0.12)
    if (s > 0) lights(w, h, 1.5, 5.6, 6.6, 2)
  }

  // ---- the front: stepped gable, great window between piers, aisle wall
  const F = west(FX, T.y0, RY - 8.95), fu = (y: number) => T.y0 - y, ax = fu(RY)
  parapet(F, [[0, 16.6], [ax, 21.6], [fu(7.75), 16.9], [fu(7.75), 16.2], [fu(6.4), 15.4], [fu(6.4), 13.7], [fu(RY - 8.95), 11.7]], 0, 0.7)
  for (const y of [14.55, 8.05]) { F.rect(m.brick, fu(y) - 0.5, fu(y) + 0.5, 0, 15.7, 0.5, 0); F.put(m.trim, rect(fu(y) - 0.55, fu(y) + 0.55, 15.7, 16), 0.58, 0); F.rect(m.brick, fu(y) - 0.4, fu(y) + 0.4, 16, 17.2, 0.25, 0); F.rect(m.trim, fu(y) - 0.45, fu(y) + 0.45, 17.2, 17.45, 0.32, 0) }
  great(F, ax, 4.3, 11.2, 16, 1.95, det ? 6 : 4)
  F.put(m.trim, [[ax - 1.55, 19.3], [ax + 1.55, 19.3], [ax + 1.55, 19.5], [ax - 1.55, 19.5]], 0.08)
  if (det) { F.rect(m.trim, ax - 0.25, ax + 0.25, 20.2, 20.8, 0.1); for (const z of [10.1, 9.3, 8.5]) F.rect(m.trim, ax - 2.65, ax + 2.65, z, z + 0.3, 0.16, 0) } else F.rect(m.trim, ax - 2.6, ax + 2.6, 9.4, 9.8, 0.12, 0)
  F.rect(m.brick, fu(6.5), fu(5.9), 0, 13.2, 0.3, 0)
  lights(F, fu(4.2), 0.6, 9.4, 11, 1)
  plinth(F, 0, F.l)
  for (const [y, w] of [[14.55, 1], [8.05, 1], [6.2, 0.6]]) { F.rect(m.slate, fu(y) - w / 2 - 0.1, fu(y) + w / 2 + 0.1, 0, BASE - 0.25, 0.62, 0); F.rect(m.trim, fu(y) - w / 2 - 0.1, fu(y) + w / 2 + 0.1, BASE - 0.25, BASE + 0.1, 0.68, 0) }
  F.rect(m.trim, fu(4.1) - 0.8, fu(4.1) + 0.8, 3.7, 6.5, 0.18); F.rect(m.door, fu(4.1) - 0.5, fu(4.1) + 0.5, 3.8, 6.2, 0.22)
  for (const y of [12.6, 10.2]) { F.rect(m.trim, fu(y) - 0.7, fu(y) + 0.7, 5.3, 6.4, 0.18); F.rect(m.window, fu(y) - 0.55, fu(y) + 0.55, 5.4, 6.25, 0.22) }
  plinth(S, 0, 4.6)

  // ---- the tower
  const tp: P2[] = [[T.x0, T.y0], [T.x1, T.y0], [T.x1, T.y1], [T.x0, T.y1]]
  prism(m.brick, tp, 0, T.eave, false, false)
  const w3 = 2 * (T.y1 - TY)
  const TW = west(T.x0, T.y1, T.y0), TE = east(T.x1, T.y0, T.y1), TN = north(T.y1, T.x1, T.x0), TS = south(T.y0, T.x0, T.x1)
  const gab: P2[] = [[0, 24], [0.75, 24], [w3 / 2, 26.7], [w3 - 0.75, 24], [w3, 24]]
  parapet(TW, gab, T.eave, 0.75); parapet(TE, gab, T.eave, 0.75)
  roof(true, T.x0 + 0.7, T.x1 - 0.7, TY, [[0, T.ridge], [3.45, 22.5]])
  ridge(true, T.x0 + 0.7, T.x1 - 0.7, TY, T.ridge)
  // corner piers on the two long faces, set back twice as they climb
  for (const [w, s] of [[TN, 1], [TS, -1]] as [Wall, number][]) for (const e of [0, 1]) {
    const a = e ? w.l - 1.35 : 0, b = e ? w.l : 1.35
    w.rect(m.brick, a, b, s > 0 ? 0 : 14, 18.3, 0.45, 0); w.rect(m.trim, a, b, 18.3, 18.55, 0.45, 0)
    w.rect(m.brick, e ? a + 0.3 : a, e ? b : b - 0.3, 18.55, 21.6, 0.25, 0); w.rect(m.trim, e ? a + 0.3 : a, e ? b : b - 0.3, 21.6, 21.85, 0.25, 0)
  }
  for (const w of [TW, TE]) { w.rect(m.trim, 0, w.l, 18.3, 18.55, 0.12, 0); w.rect(m.trim, 0.1, w.l - 0.1, 24.0, 24.2, 0.08, 0) }
  const louvre = (w: Wall, c: number, wd: number) => {
    w.put(m.trim, pointed(c, wd + 0.5, 18.7, 21.7, 1.25), 0.08)
    w.put(m.window, pointed(c, wd, 18.8, 21.7, 0.98), 0.12)
    const n = det ? 6 : 3, k = 2.1 / n
    for (let i = 0; i < n; i++) w.rect(m.patina, c - wd / 2, c + wd / 2, 18.8 + i * k, 18.8 + i * k + k * 0.52, det ? 0.24 : 0.17, 0.1)
    if (det) { w.rect(m.trim, c - 0.05, c + 0.05, 20.95, 22.5, 0.16); w.rect(m.trim, c - wd / 2, c + wd / 2, 20.95, 21.07, 0.17) }
  }
  for (const w of [TW, TE]) for (const s of [-1, 1]) louvre(w, w3 / 2 + s * 0.8, 1.2)
  for (const w of [TN, TS]) louvre(w, w.l / 2, 1.35)
  // west face openings, then the door on the north with its steps
  lights(TW, w3 / 2, 1.3, 8.7, 10.1, 2); lights(TW, w3 / 2, 0.45, 13, 14.9, 1, 0, 0.14)
  lights(TN, TN.l / 2, 0.45, 13, 14.9, 1, 0, 0.14)
  plinth(TW, 0, TW.l)
  portal(TN, TN.l / 2, 1.75, 6.85, 8.9, 0.75)
  for (const e of [0, 1]) { const a = e ? TN.l - 1.4 : -0.1, b = e ? TN.l + 0.1 : 1.4; TN.rect(m.slate, a, b, 0, BASE - 0.25, 0.6, 0); TN.rect(m.trim, a, b, BASE - 0.25, BASE + 0.05, 0.66, 0) }
  const cd = (T.x0 + T.x1) / 2, nst = det ? 7 : 4
  for (let i = 0; i < nst; i++) { const o = (i * 2.1) / nst, z = 6.85 - (i * 1.0) / (nst - 1); box(m.trim, cd - 1.5 - o * 0.5, cd + 1.5 + o * 0.5, T.y1, T.y1 + 1 + o, 0, z) }
  // the stair turret against the east side
  box(m.brick, T.x1 - 0.1, -27.4, 18.6, T.y1 + 0.2, 0, 17.9)
  face(m.slate, [[T.x1, 18.5, 19.2], [T.x1, T.y1 + 0.35, 19.2], [-27.2, T.y1 + 0.35, 17.8], [-27.2, 18.5, 17.8]], [1, 0, 1])
  for (const [y, k] of [[18.6, -1], [T.y1 + 0.2, 1]]) face(m.brick, [[T.x1, y, 17.8], [-27.4, y, 17.8], [T.x1, y, 19.1]], [0, k, 0])
  box(m.trim, T.x1, -27.33, 18.6, T.y1 + 0.27, 17, 17.2)
  // the fleche and its cross
  const fx = cd + 0.2
  {
    const sq = (h: number, z: number): V3[] => [[fx - h, TY - h, z], [fx + h, TY - h, z], [fx + h, TY + h, z], [fx - h, TY + h, z]]
    m.patina.loft([sq(0.42, 25.7), sq(0.34, 26.5), sq(0.07, 28.6)]); m.patina.cap(sq(0.07, 28.6), true)
    const t = det ? 0.06 : 0.09
    box(m.patina, fx - t, fx + t, TY - t, TY + t, 28.5, 29.7); box(m.patina, fx - t, fx + t, TY - 0.36, TY + 0.36, 29.15, 29.15 + 2 * t, true)
  }

  // ---- the south porch: stone base, brick gable, arch towards the court, stair beside it
  const px0 = -33.4, px1 = -29.9, py = -0.5, pn = 2.5, pc = (px0 + px1) / 2
  box(m.slate, px0 - 0.12, px1 + 0.12, py - 0.12, pn, 0, BASE - 0.2); box(m.trim, px0 - 0.2, px1 + 0.2, py - 0.2, pn, BASE - 0.2, BASE + 0.1)
  for (const x of [px0, px1 - 0.75]) box(m.brick, x, x + 0.75, py, py + 0.6, BASE, 10)
  const PS = south(py, px0, px1), arch = pointed((px1 - px0) / 2, 2, 7.2, 9.1, 0.95, 8)
  // brick over the arch: the gable less the opening, in strips
  const top = (u: number) => 11.9 - Math.abs(u - (px1 - px0) / 2) * 1.05
  const hd = arch.slice(2).reverse()
  for (const w of [PS, north(py + 0.6, px1, px0)]) {
    for (let i = 0; i + 1 < hd.length; i++) w.put(m.brick, [hd[i], hd[i + 1], [hd[i + 1][0], top(hd[i + 1][0])], [hd[i][0], top(hd[i][0])]], 0)
    for (const [a, b] of [[0, 0.75], [2.75, 3.5]]) w.put(m.brick, [[a, 9], [b, 9], [b, top(b)], [a, top(a)]], 0)
  }
  for (let i = 0; i + 1 < hd.length; i++) { // pale arch ring and its soffit
    const [a, b] = [hd[i], hd[i + 1]], g = (p: P2): P2 => { const du = p[0] - 1.75; return [1.75 + du * 1.24, p[1] + 0.26] }
    PS.put(m.trim, [a, b, g(b), g(a)], 0.08); face(m.trim, [PS.at(...a, 0.08), PS.at(...b, 0.08), PS.at(...b, -0.6), PS.at(...a, -0.6)], [0, 0, -1])
  }
  for (const u of [0.63, 2.87]) PS.rect(m.trim, u - 0.12, u + 0.12, 7.2, 9.1, 0.08)
  for (const s of [-1, 1]) { // raking copings
    const e: P2 = [1.75 + s * 1.85, top(1.75 + s * 1.85)], q: P2[] = [e, [1.75, 11.9], [1.75, 12.2], [e[0], e[1] + 0.3]]
    PS.put(m.trim, q, 0.08, -0.6); new Wall([px1, py + 0.6], [px0, py + 0.6]).put(m.trim, q.map(([u, z]) => [3.5 - u, z] as P2), 0.05)
  }
  roof(false, py + 0.55, pn + 0.4, pc, [[0, 11.4], [1.95, 9.75]], [1, -1], 0.15)
  for (const x of [px0, px1 - 0.3]) { box(m.brick, x, x + 0.3, py + 0.5, pn, BASE, 8); box(m.brick, x, x + 0.3, py + 0.5, py + 0.95, 8, 10); box(m.brick, x, x + 0.3, pn - 0.6, pn, 8, 10) }
  west(px0, pn, py).rect(m.trim, 0.45, 2.2, 7.8, 8.05, 0.06, 0)
  if (det) { PS.rect(m.trim, 0.75, 2.75, 7.95, 8.15, 0.05, -0.3); for (let i = 0; i < 5; i++) PS.rect(m.trim, 1.0 + i * 0.34, 1.14 + i * 0.34, 7.1, 7.95, 0, -0.2) } else PS.rect(m.trim, 0.75, 2.75, 7.1, 8.15, 0, -0.3)
  const ns = det ? 14 : 5, sy0 = -4.2, sy1 = 1.2
  for (let i = 0; i < ns; i++) box(m.brick, px1 + 0.1, -27.5, sy0 + ((sy1 - sy0) * i) / ns, i === ns - 1 ? pn : sy0 + ((sy1 - sy0) * (i + 1)) / ns, 0, 3.7 + (3.3 * (i + 1)) / ns)
  { // the stair's side wall and its sloping coping
    const w = east(-27.1, sy0 + 0.4, pn), p: P2[] = [[0, 5], [0.5, 5], [3.4, 8], [w.l, 8]]
    parapet(w, p, 0, 0.45)
  }

  // ---- parish house: the wing behind the court
  const prof = (h: number, r: number, e: number): P2[] => [[0, r], [h, e]]
  const wy = -3.05
  box(m.brick, -8.5, 20, -9, 2.85, 0, 9.55)
  { // hipped at the court end
    const r0: V3 = [-2.5, wy, 11.25], r1: V3 = [20, wy, 11.25], y0 = -9.4, y1 = 3.2, z = 9.55
    face(m.slate, [[-8.9, y0, z], [20.2, y0, z], r1, r0], [0, 0, 1]); face(m.slate, [[-8.9, y1, z], [20.2, y1, z], r1, r0], [0, 0, 1])
    face(m.slate, [[-8.9, y0, z], [-8.9, y1, z], r0], [0, 0, 1]); face(m.brick, [[20, y0 + 0.4, 9.5], [20, y1 - 0.4, 9.5], r1], [1, 0, 0])
    prism(m.slate, [[-8.9, y0], [20.2, y0], [20.2, y1], [-8.9, y1]], z - 0.2, z, true, false)
  }
  box(m.brick, 19.9, 26, -8.9, 2.85, 0, 6.5); roof(true, 20, 29, wy, prof(6.2, 9.9, 6.6))
  strips(east(20.02, -9, 2.85), [[0, 9.5], [11.85, 9.5]], 6)
  // court front: limestone centre with the red door, brick corner blocks
  const CW = west(-8.5, 2.85, -9), cu = 6.3
  CW.rect(m.trim, cu - 2.6, cu + 2.6, 0, 6.3, 0.12, 0); portal(CW, cu, 1.8, 3.2, 5.0, 0.55, 0.12)
  lights(CW, cu, 2, 7.3, 8.8, 3); for (const s of [-1, 1]) { casement(CW, cu + s * 2.05, 0.6, 7.4, 8.7); CW.rect(m.window, cu + s * 2.05 - 0.28, cu + s * 2.05 + 0.28, 4.3, 5.8, 0.16) }
  parapet(west(-10.35, 0.4, -0.7), [[0, 10.4], [1.1, 10.4]], 0, 1.9)
  const block: P2[] = [[-8.6, -13.4], [-4.7, -13.4], [-4.7, -8.9], [-8.6, -8.9]]
  prism(m.brick, block, 0, 9.8); face(m.slate, [[-8.4, -13.4, 9.84], [-4.9, -13.4, 9.84], [-4.9, -9, 9.84], [-8.4, -9, 9.84]], [0, 0, 1])
  parapet(west(-8.6, -8.9, -13.4), [[0, 10.4], [4.5, 10.4]], 0, 0.35)
  const BW = west(-8.6, -8.9, -13.4)
  BW.rect(m.trim, 0, 4.4, 0, 6.1, 0.08, 0); BW.rect(m.door, 0.9, 1.9, 3.2, 5.3, 0.12); casement(BW, 3.3, 0.9, 3.9, 5.4); casement(BW, 1.3, 0.8, 7.2, 8.9); casement(BW, 3.2, 0.8, 7.2, 8.9)
  box(m.brick, -7.4, -6.6, -10.6, -9.8, 9.8, 12.2)

  // ---- the south building
  const gy = -18.55, sx0 = -22.2, sx1 = 1.6, sS = -23.8, sN = -13.3
  box(m.brick, sx0, sx1, sS, sN, 0, 10.12)
  roof(true, sx0 + 0.4, sx1 - 0.4, gy, prof(5.75, 13.9, 10))
  const gable = (l: number, e: number, r: number): P2[] => [[0, e], [0.6, e], [l / 2, r], [l - 0.6, e], [l, e]]
  parapet(west(sx0, sN, sS), gable(10.5, 11, 14.35), 0, 0.5); parapet(east(sx1, sS, sN), gable(10.5, 11, 14.2), 0, 0.5)
  box(m.brick, -24.6, sx0 + 0.1, sS + 0.6, -17.6, 0, 9.9)
  const bay = west(-24.65, -17.6, sS + 0.6)
  parapet(bay, [[0, 10.3], [0.9, 10.3], [2.6, 12], [3.4, 12], [5.1, 10.5], [5.6, 10.5]], 0, 0.5)
  for (const s of [-1, 1]) face(m.slate, [[-24.2, -20.6, 11.6], [sx0, -20.6, 11.6], [sx0, -20.6 + s * 3.3, 9.85], [-24.2, -20.6 + s * 3.3, 9.85]], [0, s, 2])
  lights(bay, 2.8, 0.4, 7.6, 9.7, 1, 0, 0.16)
  const BS = south(sS + 0.6, -24.65, sx0)
  lights(BS, 1.3, 0.7, 6.8, 9.2, 1); BS.rect(m.trim, 0.7, 1.9, 0.9, 3.6, 0.06); BS.rect(m.door, 0.85, 1.75, 0.95, 3.35, 0.1)
  const SS = south(sS, sx0, sx1), SN = north(sN, sx1, sx0)
  for (const u of [2.2, 5.4, 8.6]) { casement(SS, u, 1.2, 1, 3); casement(SS, u, 1.2, 4.1, 6.2); casement(SS, u, 1.2, 7.3, 9.2) }
  SS.rect(m.trim, 10.8, 11.1, 0.9, 9.6, 0.1, 0); SS.rect(m.trim, 13.9, 14.2, 0.9, 9.6, 0.1, 0); casement(SS, 12.5, 1.2, 5.6, 9.2); casement(SS, 16, 1.2, 7.3, 9.2)
  // its small gabled porch
  box(m.brick, -8.2, -4.4, -26, sS, 0, 3.4); roof(false, -26.1, sS, -6.3, prof(2.2, 5.5, 3.3), [1, -1], 0.15)
  const PP = south(-26, -8.2, -4.4); strips(PP, [[0, 3.4], [1.9, 5.3], [3.8, 3.4]], 3.3); PP.put(m.trim, pointed(1.9, 2, 0.8, 2.7, 0.8, 6), 0.05); PP.put(m.window, pointed(1.9, 1.5, 0.8, 2.6, 0.65, 6), 0.09)
  for (const x of [-20.2, -17.2, -14.2, -11.2]) { casement(SN, sx1 - x, 1.2, 4.1, 6.1); casement(SN, sx1 - x, 1.2, 7.3, 9.3) }
  if (det) for (const w of [S, SS]) for (let u = 1; u < (w === S ? 25 : 23); u += 1.2) w.put(m.slate, rect(u - 0.07, u + 0.07, w === S ? 10.5 : 9.6, w === S ? 10.72 : 9.8), 0.45, 0) // rafter feet

  // ---- the hall across the back
  const hx = 31.05
  box(m.brick, 24.3, 37.8, -15.9, 10.3, 0, 6.08)
  roof(false, -15.6, 10, hx, prof(7.05, 11.8, 6.05))
  parapet(south(-15.95, 24.25, 37.85), gable(13.6, 7, 12.2), 0, 0.5); parapet(north(10.35, 37.85, 24.25), gable(13.6, 7, 12.1), 0, 0.5)
  return m
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save(ID, 'Trinity Episcopal Church', det, [
    { part: m.brick, material: finish('trinity-brick', 0xb5654f) },
    { part: m.trim, material: finish('limestone', 0xd3c6ae) },
    { part: m.slate, material: finish('slate-and-rock', 0x97978f) },
    { part: m.patina, material: PALETTE.copper },
    { part: m.window, material: PALETTE.window },
    { part: m.door, material: finish('door-red', 0xb03a3f) },
  ], [35.5926762, -82.5525476], 347, 29.7)
}
