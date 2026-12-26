/**
 * Odd Fellows Hall, 422 North Trade Street, Winston-Salem, NC: the Sovereign
 * Grand Lodge of the Independent Order of Odd Fellows. A four-storey
 * lodge hall with one rich front: tan brick, a deep bracketed cornice under a
 * low gabled parapet, a white balcony with the order's three links, big
 * second-floor windows and an open porch behind a steel arcade. The other
 * walls are plain white render.
 *
 * Frame: the front faces +x (east, Trade Street), y north, metres, turned to
 * bearing 352.7. y = 0 (up) is 284.98 m NAVD88, the pavement in front of the
 * building. In the code heights are metres above the lidar's lowest ground
 * (284.43 m) and `B` is taken off on the way out.
 *
 * Identity: the sign over the door ("The Sovereign Grand Lodge / Independent
 * Order of Odd Fellows") and the street number 422 on it; the neighbour to the
 * south carries 418. The county's National Register list has no Odd Fellows
 * building.
 *
 * Sources
 * - OpenStreetMap way/601144453, ODbL: the 39.8 x 15.9 m outline.
 * - USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017), 0.5 m
 *   grid. Measured: the walls (0.2 m outside the outline), the roof falling
 *   from 18.8 at the front to 17.9 at the back, the front parapet 19.2 to 19.7,
 *   the cornice 17.9 and its reach, the stepped south parapet, the rooftop plant.
 * - NC OneMap orthophotos, "NC OneMap terms: free and unrestricted use",
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *   the white roof, its plant, the short return of the cornice.
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/):
 *   File:Odd_Fellows_Hall,_Winston-Salem,_2025-02-28-1.jpg (south-east, south wall),
 *   File:Odd_Fellows_Hall,_Winston-Salem,_2025-02-28-2.jpg (front),
 *   File:Odd_Fellows_Hall,_Winston-Salem,_2025-02-28-3.jpg (door and sign),
 *   File:Odd_Fellows_Hall,_Winston-Salem,_2025-02-28-4.jpg (the links), all Cbaile19, CC0
 *   File:Trade_Street,_4th_Street,_Winston-Salem,_NC_(49031235977).jpg
 *   (north-east, north wall), Warren LeMay, CC0
 *   File:Winston-Salem_Storefront_(31371169970).jpg (the porch at night),
 *   Paul Sableman, CC BY 2.0
 *
 * Measured from the photos, scaled to the lidar's corners: every opening, the
 * courses, the balcony's posts and brackets, the arch and its columns.
 *
 * Estimated: the porch's depth (2.6 m), the slots and fins of the side walls
 * within about a metre, ornament depths.
 *
 * Doubts: no photo shows the back wall, drawn plain; the lidar has something
 * small standing against it, left out. Left out: the sign's lettering, the
 * gate's scrolls, the globe lights under the balcony (unlit in the night photo).
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Kit, type Face } from './wsnc-stevens-center'

const ID = 'wsnc-odd-fellows-hall'
const BRICK = finish('tan-brick', 0xc4a98a)
const CREAM = finish('stone', 0xeee0c8)
const WHITE = finish('trim', 0xf4f2ec)
const ROOF = finish('roof', 0xd3d7d8)
const STEEL = finish('dark-steel', 0x666b69)
const B = 0.55

const E = 20.1, W = -20.1, N = 8.1, S = -8.1
const PIER = 5.2, CAP = 15.6, ARCH = 16.1, PAR = 19.2
/** The porch: the back wall's plane and the ceiling. */
const DEEP = E - 2.6, HEAD = 4.3

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), white = new Part(), window = new Part(), roof = new Part(), steel = new Part()
  const k = new Kit(B)

  // ---- walls and roof ------------------------------------------------------------
  k.panel(brick, 'e', E, S, N, PIER, ARCH); k.panel(stone, 'e', E, S, N, ARCH, 17.95); k.panel(brick, 'e', E, S, N, 17.95, PAR)
  k.panel(white, 'e', E, S, N, HEAD, PIER)
  k.panel(white, 'w', W, S, N, B, 17.95)
  // North: level parapet. South: it steps down toward the back.
  k.panel(white, 'n', N, W, E, B, PAR)
  const steps: [number, number, number][] = [[W, -8.5, 18.5], [-8.5, 1.5, 18.9], [1.5, 11.5, 19.1], [11.5, 14.8, 19.7], [14.8, E - 0.4, 19.4]]
  for (const [a, b, z] of steps) {
    k.panel(white, 's', S, a, b, B, z); k.box(white, a, b, S, S + 0.35, z, z, 't')
    k.quad(white, [b, S + 0.35, 17.8], [a, S + 0.35, 17.8], [a, S + 0.35, z], [b, S + 0.35, z])
  }
  steps.forEach(([a, b, z], i) => { const n = steps[i + 1]; if (n && n[2] > z) k.box(white, b, b, S, S + 0.35, z, n[2], 'w'); if (n && n[2] < z) k.box(white, b, b, S, S + 0.35, n[2], z, 'e') })
  k.panel(white, 's', S, E - 0.4, E, B, PAR)
  k.box(white, E - 0.4, E - 0.4, S, S + 0.35, PAR, 19.4, 'e')
  k.box(white, W, W, S, S + 0.35, 17.95, 18.5, 'w'); k.box(white, W, W, N - 0.35, N, 17.95, PAR, 'w')
  k.box(white, W, E - 0.4, N - 0.35, N, PAR, PAR, 't'); k.box(white, W, E - 0.4, N - 0.35, N - 0.35, 17.8, PAR, 's')
  k.quad(roof, [W, S + 0.35, 17.95], [E - 0.4, S + 0.35, 18.8], [E - 0.4, N - 0.35, 18.8], [W, N - 0.35, 17.95])
  if (detail) for (const x of [14.3, 9.2]) {
    // Two flat fins on the south wall above the neighbour, sloped at the top.
    k.slab(white, 's', S, x - 0.5, x + 0.5, 9, x > 10 ? 14.8 : 13.8, 0, 0.3)
  }
  // The front parapet: shoulders, then a low gable, with cream coping.
  {
    const x0 = E - 0.4, prof: [number, number][] = [[S, PAR], [-5.5, PAR], [-5.5, 19.42], [0, 19.72], [5.5, 19.42], [5.5, PAR], [N, PAR]]
    for (let i = 0; i + 1 < prof.length; i++) {
      const [a, za] = prof[i], [b, zb] = prof[i + 1]
      if (a === b) { k.box(stone, x0 - 0.06, E + 0.08, a - 0.07, a + 0.07, PAR - 0.12, 19.42 + 0.06); continue }
      if (za !== PAR || zb !== PAR) k.quad(brick, [E, a, PAR], [E, b, PAR], [E, b, zb], [E, a, za])
      k.quad(brick, [x0, b, 17.8], [x0, a, 17.8], [x0, a, za], [x0, b, zb])
      const X = E + 0.08, x = x0 - 0.06, l = 0.12, t = 0.06
      k.quad(stone, [X, a, za - l], [X, b, zb - l], [X, b, zb + t], [X, a, za + t]); k.quad(stone, [x, b, zb - l], [x, a, za - l], [x, a, za + t], [x, b, zb + t])
      k.quad(stone, [x, a, za + t], [X, a, za + t], [X, b, zb + t], [x, b, zb + t]); k.quad(stone, [x, b, zb - l], [X, b, zb - l], [X, a, za - l], [x, a, za - l])
    }
    for (const [y, f] of [[S, 's'], [N, 'n']] as [number, string][]) { k.box(brick, x0, E, y, y, B + 5, PAR, ''); k.box(stone, x0 - 0.06, E + 0.08, y, y, PAR - 0.12, PAR + 0.06, f) }
  }
  // The brick turns the corners; the render starts behind it.
  for (const f of ['n', 's'] as Face[]) {
    const at = f === 'n' ? N : S
    k.slab(brick, f, at, E - 0.55, E, PIER, ARCH, 0, 0.04); k.slab(stone, f, at, E - 1.2, E, ARCH, 17.9, 0, 0.04); k.slab(brick, f, at, E - 0.55, E, 17.9, PAR - 0.12, 0, 0.04)
  }

  /** A course across the front that returns round both corners. */
  const course = (part: Part, prof: [number, number][], ret: number) => {
    k.run(part, 'e', E, S, N, prof, 1, 1); k.run(part, 'n', N, E - ret, E, prof, 0, 1); k.run(part, 's', S, E - ret, E, prof, 0, 1)
  }
  course(stone, [[0, 16.02], [0.15, 16.06], [0.22, 16.3], [0.05, 16.38]], 0.9)
  course(stone, [[0.05, 16.72], [0.3, 16.86], [0.34, 17.1], [1.02, 17.42], [1.02, 17.62], [1.2, 17.75], [1.2, 17.92], [0, 18.02]], 1.3)
  if (detail) {
    for (let i = 0; i < 25; i++) { const y = -7.75 + (i * 15.5) / 24; k.slab(stone, 'e', E, y - 0.19, y + 0.19, 17.04, 17.42, 0.25, 0.92) }
    for (const f of ['n', 's'] as Face[]) for (const x of [E - 0.95, E - 0.3]) k.slab(stone, f, f === 'n' ? N : S, x - 0.19, x + 0.19, 17.04, 17.42, 0.25, 0.92)
    // A bold course of blocks for the dentils.
    for (let i = 0; i < 40; i++) { const y = -8 + (i * 16) / 39; k.slab(stone, 'e', E, y - 0.1, y + 0.1, 16.62, 16.86, 0.03, 0.27) }
  } else for (let i = 0; i < 13; i++) { const y = -7.6 + (i * 15.2) / 12; k.slab(stone, 'e', E, y - 0.33, y + 0.33, 17, 17.42, 0.25, 0.92) }

  // ---- the front ---------------------------------------------------------------------
  for (const [a, b] of [[S, -7.3], [-0.45, 0.45], [7.3, N]]) {
    k.slab(brick, 'e', E, a, b, PIER, CAP, 0, 0.16)
    k.slab(stone, 'e', E, a, b, CAP - 0.02, 16.05, 0, 0.2)
    if (!detail) continue
    // The end capitals turn the corners.
    const cap: [number, number][] = [[0.16, 15.72], [0.26, 15.76], [0.34, 15.95], [0.34, 16.06], [0, 16.08]]
    k.run(stone, 'e', E, a, b, cap, a === S ? 1 : 0, b === N ? 1 : 0)
    if (a === S) k.run(stone, 's', S, E - 0.75, E, [[0, 15.6], ...cap], 0, 1)
    if (b === N) k.run(stone, 'n', N, E - 0.75, E, [[0, 15.6], ...cap], 0, 1)
  }
  const mull = (y: number, z0: number, z1: number) => k.slab(steel, 'e', E, y - 0.06, y + 0.06, z0, z1, 0, 0.1)
  for (const s of [-1, 1]) {
    const span = (a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a])
    // Third and fourth floors: narrow, wide, narrow.
    const threes = [span(1.2, 2.36), span(2.93, 4.75), span(5.33, 6.48)]
    for (const [a, b] of threes) {
      k.panel(window, 'e', E, a, b, 13.8, 15.6, 0.05)
      k.panel(window, 'e', E, a, b, 9.95, 12.39, 0.05)
      if (detail) { k.slab(stone, 'e', E, a, b, 12.95, 13.46, 0, 0.06); if (b - a > 1.5) { mull(a + 0.42, 13.8, 15.6); mull(b - 0.42, 13.8, 15.6); mull((a + b) / 2, 9.95, 11.8); k.slab(steel, 'e', E, a, b, 11.75, 11.87, 0, 0.1) } }
    }
    if (!detail) { const [a, b] = span(1.2, 6.48); k.panel(stone, 'e', E, a, b, 12.95, 13.46, 0.05) }
    // Cream mouldings frame each group.
    const [a, b] = span(0.8, 6.87)
    for (const [z0, z1] of [[13.62, 15.95], [10.3, 12.76]]) {
      k.slab(stone, 'e', E, a, b, z1 - 0.14, z1, 0, 0.1)
      k.slab(stone, 'e', E, a, a + 0.14, z0, z1 - 0.14, 0, 0.1); k.slab(stone, 'e', E, b - 0.14, b, z0, z1 - 0.14, 0, 0.1)
    }
    k.slab(brick, 'e', E, a, b, 13.6, 13.74, 0, 0.14)
    // Second floor: three big windows, under one lintel and over one sill.
    for (const [c, d] of [span(0.54, 2.42), span(2.88, 4.76), span(5.22, 7.1)]) {
      k.panel(window, 'e', E, c, d, 5.85, 8.48, 0.05)
      if (detail) { mull(c + 0.45, 5.85, 8.48); mull(d - 0.45, 5.85, 8.48); k.slab(steel, 'e', E, c, d, 7.7, 7.82, 0, 0.1) }
    }
    const [c, d] = span(0.45, 7.3)
    k.slab(stone, 'e', E, c, d, 8.5, 8.8, 0, 0.1); k.slab(stone, 'e', E, c, d, 5.68, 5.85, 0, 0.16)
    if (detail) for (const [p, q] of [span(1.3, 2.3), span(2.95, 4.65), span(5.3, 6.4)]) k.slab(stone, 'e', E, p, q, 8.98, 9.32, 0, 0.05)
  }

  // ---- the balcony ----------------------------------------------------------------------
  {
    const Y = 7.05, D = 1.3, posts = [0.93, 2.62, 4.93, 6.82].flatMap((y) => [-y, y]).sort((a, b) => a - b)
    k.slab(white, 'e', E, -Y, Y, 9.55, 9.8, 0, D); k.slab(white, 'e', E, -Y - 0.12, Y + 0.12, 9.7, 9.86, 0, D + 0.12)
    const rail = 10.86, foot = 9.86
    // A scrolled bracket under each post, as one stepped curve.
    for (const y of posts) {
      const w = 0.17, prof: [number, number][] = detail ? [[0, 8.6], [0.28, 8.62], [0.4, 8.85], [0.55, 9.05], [1.05, 9.2], [1.12, 9.55]] : [[0, 8.6], [0.4, 8.75], [1.1, 9.2], [1.1, 9.55]]
      k.run(white, 'e', E, y - w, y + w, [...prof, [0, 9.55]])
      k.slab(white, 'e', E, y - 0.23, y + 0.23, foot, rail + 0.1, D - 0.4, D + 0.04, 'k')
    }
    // The panel with the three links.
    k.slab(white, 'e', E, -0.7, 0.7, foot, rail, D - 0.28, D - 0.08, 'k')
    if (detail) for (const [c, h] of [[-0.36, 0], [0.36, 0], [0, 0.05]]) link(steel, k, E + D - (h ? 0.055 : 0.065), c, 10.36 + h)
    // Rail and balusters, or a solid band in the low model.
    const front = (a: number, b: number, n: number) => {
      if (!detail) { k.slab(white, 'e', E, a, b, foot, rail, D - 0.28, D - 0.12, 'k'); return }
      k.slab(white, 'e', E, a, b, rail - 0.16, rail, D - 0.32, D - 0.06, 'kb'); k.slab(white, 'e', E, a, b, foot, foot + 0.12, D - 0.32, D - 0.06, 'k')
      for (let i = 0; i < n; i++) baluster(E + D - 0.19, a + ((b - a) * (i + 0.5)) / n)
    }
    const baluster = (x: number, y: number) => k.lathe(white, x, y, [[0.06, foot + 0.12], [0.13, foot + 0.34], [0.05, foot + 0.56], [0.1, foot + 0.72], [0.05, rail - 0.16]], 6)
    for (let i = 0; i + 1 < posts.length; i++) if (i !== 3) front(posts[i] + 0.23, posts[i + 1] - 0.23, i === 1 || i === 5 ? 4 : 3)
    for (const [f, at] of [['n', Y - 0.42], ['s', -Y + 0.42]] as [Face, number][]) {
      if (!detail) { k.slab(white, f, at, E, E + D - 0.4, foot, rail, 0, 0.16, 'k'); continue }
      k.slab(white, f, at, E, E + D - 0.4, rail - 0.16, rail, 0, 0.26, 'kb'); k.slab(white, f, at, E, E + D - 0.4, foot, foot + 0.12, 0, 0.26, 'k')
      for (const x of [0.2, 0.55]) baluster(E + x, f === 'n' ? at + 0.13 : at - 0.13)
    }
  }

  // ---- the street floor -------------------------------------------------------------------
  course(white, [[0, 4.6], [0.1, 4.62], [0.14, 4.8], [0.4, 5], [0.5, 5.05], [0.5, 5.2], [0, 5.28]], 0.9)
  for (const [a, b] of [[S, -7.35], [-0.42, 0.42], [7.35, N]]) {
    k.panel(white, 'e', E, a, b, B, HEAD)
    if (b < N) k.box(white, DEEP, E, b, b, B, HEAD, 'n')
    if (a > S) k.box(white, DEEP, E, a, a, B, HEAD, 's')
  }
  for (const [a, b] of [[-7.35, -0.42], [0.42, 7.35]]) {
    k.panel(white, 'e', DEEP, a, b, B, HEAD); k.box(white, DEEP, E, a, b, HEAD, HEAD, 'b')
    k.box(roof, DEEP, E, a, b, B + 0.02, B + 0.02, 't')
  }
  // Behind it: four windows and the main door.
  for (const [a, b] of [[-6.95, -5.35], [-4.6, -3.1], [-2.3, -0.8], [5.2, 6.8]]) k.panel(window, 'e', DEEP, a, b, 1.25, 2.95, 0.05)
  k.panel(steel, 'e', DEEP, 1.25, 3.7, 3, 3.3, 0.06); k.panel(window, 'e', DEEP, 1.25, 3.7, 3.4, 3.8, 0.05); k.panel(window, 'e', DEEP, 1.25, 3.7, B + 0.05, 2.9, 0.05)
  if (detail) for (const y of [1.3, 1.85, 2.5, 3.1, 3.65]) k.slab(steel, 'e', DEEP, y - 0.06, y + 0.06, B, 2.9, 0, 0.12)
  // The steel frame: posts, a transom beam and an arch on two iron columns.
  const bar = (a: number, b: number, z0: number, z1: number) => k.slab(steel, 'e', E, a, b, z0, z1, -0.3, -0.04, 'kb')
  const post = (y: number, w = 0.13) => bar(y - w, y + w, B, 4.18)
  bar(-7.35, -0.42, 4.18, HEAD); bar(0.42, 7.35, 4.18, HEAD)
  for (const y of [-7.24, -4.97, -2.69, -0.53, 4.9, 7.24]) post(y, y === -4.97 || y === -2.69 || y === 4.9 ? 0.13 : 0.11)
  for (const [a, b] of [[-7.13, -5.1], [-4.84, -2.82], [-2.56, -0.64], [5.03, 7.13]]) bar(a, b, 2.8, 3.1)
  const ay = 2.62, r0 = 1.18, r1 = 1.5, az = 2.72, n = detail ? 12 : 8
  bar(0.42, ay - r0, 2.72, 3.02); bar(ay + r0, 4.77, 2.72, 3.02)
  for (let i = 0; i < n; i++) {
    const p = (j: number, r: number, d: number): V3 => { const t = (j / n) * Math.PI; return [E + d, ay - r * Math.cos(t), Math.min(4.2, az + r * Math.sin(t))] }
    for (const [d, o] of [[-0.02, 1], [-0.32, 0]]) { const q = [p(i, r0, d), p(i, r1, d), p(i + 1, r1, d), p(i + 1, r0, d)]; if (o) q.reverse(); k.quad(steel, q[0], q[1], q[2], q[3]) }
    k.quad(steel, p(i, r0, -0.32), p(i + 1, r0, -0.32), p(i + 1, r0, -0.02), p(i, r0, -0.02))
    k.quad(steel, p(i, r1, -0.02), p(i + 1, r1, -0.02), p(i + 1, r1, -0.32), p(i, r1, -0.32))
  }
  k.slab(steel, 'e', E, ay - 0.17, ay + 0.17, 3.84, 4.2, -0.02, 0.08)
  for (const s of [-1, 1]) k.lathe(steel, E - 0.17, ay + s * (r0 + 0.16), detail ? [[0.17, B], [0.17, 0.75], [0.12, 1.1], [0.15, 1.15], [0.09, 1.25], [0.08, 2.5], [0.16, 2.72]] : [[0.13, B], [0.09, 1.2], [0.12, 2.72]], detail ? 10 : 6)
  if (detail) {
    // The iron fence, as a rail on bars, with the gate left open.
    for (const [a, b] of [[-7.13, -5.1], [-4.84, -2.82], [-2.56, -0.64], [0.64, 1.2], [4.04, 4.77], [5.03, 7.13]]) {
      for (const z of [B + 0.12, 1.75]) k.slab(steel, 'e', E, a, b, z, z + 0.07, -0.2, -0.14, 'kb')
      const m = Math.max(2, Math.round((b - a) / 0.29))
      for (let i = 0; i < m; i++) { const y = a + ((b - a) * (i + 0.5)) / m; k.box(steel, E - 0.195, E - 0.145, y - 0.025, y + 0.025, B, 2, 'nsewt') }
    }
  }

  // ---- side walls and roof -------------------------------------------------------------------
  for (const [z0, z1] of [[12.75, 13.95], [8.1, 9.35], [3.85, 5.1]]) k.panel(window, 'n', N, 16.45, 16.9, z0, z1, 0.05)
  k.panel(steel, 's', S, 11.9, 12.5, 15.2, 15.7, 0.05)
  const plant = (x0: number, x1: number, y0: number, y1: number, z: number) => k.box(roof, x0, x1, y0, y1, 18.2, z, 'nsewt')
  plant(0, 3.2, -3.6, -1.4, 20.5); plant(-0.6, 2.6, -0.9, 1.9, 20.6); k.box(white, -3.4, -0.9, -2.2, 1.6, 18.1, 19.2, 'nsewt')

  // Lamps in the porch ceiling wash its back wall.
  const wash = (p: V3, m: V3) => (p[0] < E - 2 && p[0] > E - 3 && p[2] + B < 4.5 && m[0] > 0.7 ? 0.35 : 0)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: brick, material: BRICK }, { part: stone, material: CREAM }, { part: white, material: { ...WHITE, floodlight: wash } },
    { part: window, material: PALETTE.window }, { part: roof, material: ROOF }, { part: steel, material: STEEL },
  ]
  return writeGlb(ID, parts, { source: `generators/${ID}.ts` })
}

/** One of the order's links: a flat oval ring on the balcony's panel. */
function link(part: Part, k: Kit, x: number, cy: number, cz: number) {
  const n = 16, at = (i: number, a: number, b: number): V3 => { const t = (i / n) * 2 * Math.PI; return [x, cy + a * Math.cos(t), cz + b * Math.sin(t)] }
  for (let i = 0; i < n; i++) k.quad(part, at(i, 0.2, 0.09), at(i, 0.29, 0.17), at(i + 1, 0.29, 0.17), at(i + 1, 0.2, 0.09))
}

if (import.meta.main) {
  const dir = join(import.meta.dir, '..', 'models')
  writeFileSync(join(dir, `${ID}.glb`), build(false))
  writeFileSync(join(dir, `${ID}.detail.glb`), build(true))
}
