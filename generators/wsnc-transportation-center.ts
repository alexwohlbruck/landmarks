/**
 * Clark Campbell Transportation Center, 100 West Fifth Street,
 * Winston-Salem, NC: the downtown bus station.
 *
 * A shallow arched canopy covers four rows of bus bays; along its south edge
 * stands the terminal, a stone-panelled block with a glass hall wrapped round
 * its north front and both ends, and a glazed footbridge over Liberty Street.
 * OSM maps the canopy apart from the building, but they are one structure
 * above ground: the terminal's door canopies reach under the arch's edge and
 * the two outlines overlap, so this is one model.
 *
 * Frame: x along the terminal (east-north-east), y toward Fifth Street,
 * metres, turned 7.92 degrees anticlockwise from north (bearing 352.08), the
 * long axis of the OSM outlines. y = 0 (up) is 283.2 m NAVD88, the pavement
 * at the south-east corner; the ground climbs about 2 m to the west, so the
 * columns and walls there sink in by that much.
 *
 * Sources
 * - OpenStreetMap way/308109643 (building) and way/308109642 (canopy), ODbL.
 * - USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017), 0.5 m
 *   grid. Measured: canopy x +-31.5, y -16.2..31.4, its arch 11.8 m at the
 *   crown and 7.2 m at the sides (a circle of 109 m radius fits to 0.1 m);
 *   terminal x -29.7..29.9, y -31.4..-19.7, roof 15.2 m, parapet 16.1 m, plant
 *   well x -15.3..-8.2 with its floor at 11.1 m; glass hall 11.5 m; door
 *   canopies 5.35 m; footbridge top 9.7 m, y -26.5..-22.4, to x 51.5.
 * - NC OneMap orthophoto (latest), "NC OneMap terms: free and unrestricted
 *   use", https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *   the eight slatted openings in the canopy, roof colours, the slatted
 *   awning along the south wall.
 * - Photos, all on Wikimedia Commons (https://commons.wikimedia.org/wiki/):
 *   from the north, File:Central_Bus_Terminal,_Winston-Salem_Transit_Authority,_Winston-Salem,_NC_(49031017591).jpg
 *   from the north-west, File:Central_Bus_Terminal,_Winston-Salem_Transit_Authority,_Winston-Salem,_NC_(49031018786).jpg
 *   east end, File:Central_Bus_Terminal,_Winston-Salem_Transit_Authority,_Winston-Salem,_NC_(49030523578).jpg
 *   south-east corner, File:Central_Bus_Terminal,_Winston-Salem_Transit_Authority,_Winston-Salem,_NC_(49030523758).jpg
 *     all four Warren LeMay, CC0
 *   File:Clark_Campbell_Transportation_Center_(January_2023)_10.jpg (canopy, north-west)
 *   File:Clark_Campbell_Transportation_Center_(January_2023)_3.jpg (night, north-west)
 *   File:Clark_Campbell_Transportation_Center_(January_2023)_4.jpg (night, east end)
 *   File:Clark_Campbell_Transportation_Center_(January_2023)_5.jpg (canopy from the east)
 *   File:Clark_Campbell_Transportation_Center_(January_2023)_6.jpg (under the canopy)
 *   File:Clark_Campbell_Transportation_Center_(January_2023)_9.jpg (canopy, north-east)
 *     all six DiscoA340, CC BY-SA 4.0
 *
 * Estimated: column rows (from the photos and the platforms' shadow in the
 * lidar), the upper windows (three measured from the north-west photo through
 * its camera position, the pitch carried on symmetrically to seven), the
 * south and east windows (one oblique photo), mullion spacing, the
 * footbridge's underside at 5.7 m.
 *
 * Doubts: no photo shows the west end close up; its glass and canopy are in
 * the lidar and the orthophoto and are drawn like the east end's, without a
 * door. Left out: the round blue bay signs, painted column bases and flags,
 * too small; the Greyhound sign, a tenant's; the platforms' benches.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'

const ID = 'wsnc-transportation-center'
const PANEL = finish('stone', 0xe3d3b8)
const STEEL = finish('steel', 0xd9dcd8)
const TIMBER = finish('timber', 0xc79f74)
const HALL = windowVariant(2, 0xafc6d1)

const R = 109, CROWN = 11.8, HALF = 31.5, SOUTH = -16.2, NORTH = 31.4
/** The canopy's top surface. */
const arch = (x: number) => CROWN - (R - Math.sqrt(R * R - x * x))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
/** The pavement: it falls to the east. */
const ground = (x: number) => Math.max(0, 1.15 - 0.034 * x)

function build(detail: boolean) {
  const stone = new Part(), steel = new Part(), timber = new Part(), roof = new Part(), window = new Part(), hall = new Part()

  const box = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, faces = 'nsewtb') => {
    const q: Record<string, V3[]> = {
      s: [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], n: [[x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1]],
      e: [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], w: [[x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1]],
      t: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], b: [[x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0]],
    }
    for (const f of faces) part.quad(...(q[f] as [V3, V3, V3, V3]))
  }
  const post = (x: number, y: number, r: number, z0: number, z1: number, n = detail ? 8 : 6) => {
    for (let i = 0; i < n; i++) {
      const at = (j: number, z: number): V3 => [x + r * Math.cos((j / n) * 2 * Math.PI), y + r * Math.sin((j / n) * 2 * Math.PI), z]
      const nn = (j: number): V3 => [Math.cos((j / n) * 2 * Math.PI), Math.sin((j / n) * 2 * Math.PI), 0]
      const [a, b, c, d] = [at(i, z0), at(i + 1, z0), at(i + 1, z1), at(i, z1)]
      steel.tri(a, b, c, undefined, undefined, undefined, [nn(i), nn(i + 1), nn(i + 1)])
      steel.tri(a, c, d, undefined, undefined, undefined, [nn(i), nn(i + 1), nn(i)])
    }
  }
  /** A square rod between two points. */
  const rod = (a: V3, b: V3, w: number) => {
    const u = (p: V3): V3 => { const l = Math.hypot(...p); return [p[0] / l, p[1] / l, p[2] / l] }
    const d = u(sub(b, a)), s = u(cross(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), t = cross(s, d)
    const ring = (p: V3) => [[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([i, j]) => [0, 1, 2].map((k) => p[k] + ((s[k] * i + t[k] * j) * w) / 2) as V3)
    const r0 = ring(a), r1 = ring(b)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, n = cross(sub(r0[j], r0[i]), sub(r1[i], r0[i])), o = sub([0, 1, 2].map((k) => (r0[i][k] + r0[j][k]) / 2) as V3, a)
      if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] > 0) steel.quad(r0[i], r0[j], r1[j], r1[i])
      else steel.quad(r0[j], r0[i], r1[i], r1[j])
    }
  }

  // ---- the canopy ----------------------------------------------------------
  const THICK = 0.35
  /** A strip of roof following the arch, x0..x1 by y0..y1: metal above, timber below. */
  const vault = (x0: number, x1: number, y0: number, y1: number, top: Part, under: Part, lift = 0, thick = THICK, ends = true) => {
    const n = Math.max(1, Math.round((x1 - x0) / (detail ? 2.7 : 4.6)))
    const nn = (x: number, s: number): V3 => [(s * x) / R, 0, (s * Math.sqrt(R * R - x * x)) / R]
    for (let i = 0; i < n; i++) {
      const a = mix(x0, x1, i / n), b = mix(x0, x1, (i + 1) / n), za = arch(a) + lift, zb = arch(b) + lift
      const face = (part: Part, dz: number, s: number) => {
        const q: V3[] = [[a, y0, za - dz], [b, y0, zb - dz], [b, y1, zb - dz], [a, y1, za - dz]], m = [nn(a, s), nn(b, s), nn(b, s), nn(a, s)]
        part.tri(q[0], q[1], q[2], undefined, undefined, undefined, [m[0], m[1], m[2]])
        part.tri(q[0], q[2], q[3], undefined, undefined, undefined, [m[0], m[2], m[3]])
      }
      face(top, 0, 1); face(under, thick, -1)
      top.quad([a, y0, za - thick], [b, y0, zb - thick], [b, y0, zb], [a, y0, za])
      top.quad([b, y1, zb - thick], [a, y1, za - thick], [a, y1, za], [b, y1, zb])
    }
    if (!ends) return
    const [z0, z1] = [arch(x0) + lift, arch(x1) + lift]
    top.quad([x1, y0, z1 - thick], [x1, y1, z1 - thick], [x1, y1, z1], [x1, y0, z1])
    top.quad([x0, y1, z0 - thick], [x0, y0, z0 - thick], [x0, y0, z0], [x0, y1, z0])
  }
  // Two rows of slatted openings, the outer ones running to the side edges.
  const openX: [number, number][] = [[-HALF + 0.35, -19], [-12, -3.65], [3.65, 12], [19, HALF - 0.35]]
  const openY: [number, number][] = [[-7.2, 2.2], [13.5, 22.9]]
  for (const [y0, y1] of [[SOUTH, -7.2], [2.2, 13.5], [22.9, NORTH]]) vault(-HALF, HALF, y0, y1, steel, timber)
  for (const [y0, y1] of openY) {
    for (const [x0, x1] of [[-HALF, -HALF + 0.35], [-19, -12], [-3.65, 3.65], [12, 19], [HALF - 0.35, HALF]]) vault(x0, x1, y0, y1, steel, timber)
    const n = detail ? 8 : 4, w = detail ? 0.13 : 0.24
    for (const [x0, x1] of openX) for (let i = 0; i < n; i++) {
      const y = mix(y0, y1, (i + 0.5) / n)
      vault(x0, x1, y - w, y + w, steel, timber, -0.06, 0.25, false)
    }
  }
  // Steel beams run north-south over eight column lines, tapering past the
  // last columns to the roof's edges; the timber purlins lie across them.
  const lines = [-27.4, -19, -12, -3.65, 3.65, 12, 19, 27.4], rows = [-12, 3.4, 10.6, 26]
  for (const x of lines) {
    const z = arch(x) - THICK + 0.02, b = 0.16
    const side = (y0: number, y1: number, d0: number, d1: number) => {
      steel.quad([x + b, y0, z - d0], [x + b, y1, z - d1], [x + b, y1, z], [x + b, y0, z])
      steel.quad([x - b, y1, z - d1], [x - b, y0, z - d0], [x - b, y0, z], [x - b, y1, z])
      steel.quad([x - b, y1, z - d1], [x + b, y1, z - d1], [x + b, y0, z - d0], [x - b, y0, z - d0])
    }
    side(rows[0], rows[3], 0.75, 0.75); side(rows[3], NORTH - 0.5, 0.75, 0.12); side(SOUTH + 0.4, rows[0], 0.12, 0.75)
    for (const y of rows) post(x, y, detail ? 0.2 : 0.25, 0, z - 0.7)
  }
  if (detail) {
    // Purlins across the solid strips, and the crossed ties between columns.
    for (const [y0, y1, n] of [[SOUTH, -7.2, 6], [2.2, 13.5, 8], [22.9, NORTH, 6]]) for (let i = 0; i < n; i++) {
      const y = mix(y0, y1, (i + 0.5) / n)
      for (let k = 0; k < 12; k++) {
        const a = mix(-HALF + 0.3, HALF - 0.3, k / 12), b = mix(-HALF + 0.3, HALF - 0.3, (k + 1) / 12), za = arch(a) - THICK, zb = arch(b) - THICK, d = 0.24, w = 0.07
        timber.quad([a, y - w, za - d], [b, y - w, zb - d], [b, y - w, zb], [a, y - w, za])
        timber.quad([b, y + w, zb - d], [a, y + w, za - d], [a, y + w, za], [b, y + w, zb])
        timber.quad([a, y + w, za - d], [b, y + w, zb - d], [b, y - w, zb - d], [a, y - w, za - d])
      }
    }
    for (const y of rows) for (let i = 0; i < lines.length - 1; i++) {
      const [a, b] = [lines[i], lines[i + 1]], top = (x: number) => arch(x) - 1.1, low = (x: number) => ground(x) + 4.2
      rod([a, y, low(a)], [b, y, top(b)], 0.1); rod([a, y, top(a)], [b, y, low(b)], 0.1)
    }
  }

  // ---- the terminal --------------------------------------------------------
  const X0 = -29.7, X1 = 29.9, Y0 = -31.4, Y1 = -19.7, TOP = 16.1, DECK = 15.2, P = 0.45
  const WELL = { x0: -15.3, x1: -8.2, y0: -30, y1: -22.3, z: 11.1 }
  box(stone, X0, X1, Y0, Y1, 0, TOP, 'nsew')
  // The parapet: its coping, its back, and the roof inside it round the well.
  const frame = (part: Part, a: number[], b: number[], z: number) => {
    box(part, a[0], a[1], a[2], b[2], z, z, 't'); box(part, a[0], a[1], b[3], a[3], z, z, 't')
    box(part, a[0], b[0], b[2], b[3], z, z, 't'); box(part, b[1], a[1], b[2], b[3], z, z, 't')
  }
  const inner = [X0 + P, X1 - P, Y0 + P, Y1 - P], w = WELL
  /** Walls facing into a hollow. */
  const inside = (part: Part, [x0, x1, y0, y1]: number[], z0: number, z1: number) => {
    part.quad([x1, y0, z0], [x0, y0, z0], [x0, y0, z1], [x1, y0, z1]); part.quad([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1])
    part.quad([x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]); part.quad([x1, y1, z0], [x1, y0, z0], [x1, y0, z1], [x1, y1, z1])
  }
  frame(stone, [X0, X1, Y0, Y1], inner, TOP); inside(stone, inner, DECK, TOP)
  const kerb = [w.x0 - 0.35, w.x1 + 0.35, w.y0 - 0.35, w.y1 + 0.35], hole = [w.x0, w.x1, w.y0, w.y1]
  frame(roof, inner, kerb, DECK); box(stone, kerb[0], kerb[1], kerb[2], kerb[3], DECK, TOP, 'nsew')
  frame(stone, kerb, hole, TOP); inside(stone, hole, w.z, TOP); box(roof, w.x0, w.x1, w.y0, w.y1, w.z, w.z, 't')
  box(steel, -12, -8.9, -27.9, -24.7, w.z, 13.65, 'nsewt'); box(steel, -14.6, -13, -26.6, -23.2, w.z, 12.9, 'nsewt')

  // The glass hall: along the north front to the ground, and round both ends
  // above the door canopies. Pale mullions divide it.
  const G = 11.5, GY = -17.4, GX0 = -31.7, GX1 = 31.7, FOOT = 4.9, GS = -26.3
  box(hall, GX0, GX1, Y1, GY, 0, G - 0.3, 'new'); box(steel, GX0, GX1, Y1, GY, 0, 0.01, 's')
  box(hall, X1, GX1, GS, Y1, FOOT, G - 0.3, 'se'); box(hall, GX0, X0, GS, Y1, FOOT, G - 0.3, 'sw')
  // Its flat roof and the soffits of the overhanging ends.
  const lip = 0.12
  box(steel, GX0 - lip, GX1 + lip, Y1, GY + lip, G - 0.3, G, 'newtb')
  box(steel, X1, GX1 + lip, GS - lip, Y1, G - 0.3, G, 'setb'); box(steel, GX0 - lip, X0, GS - lip, Y1, G - 0.3, G, 'swtb')
  box(steel, X1, GX1, GS, Y1, FOOT - 0.15, FOOT, 'nseb'); box(steel, GX0, X0, GS, Y1, FOOT - 0.15, FOOT, 'nswb')
  // The hall's own back walls under the overhang close its ends.
  box(stone, X1, GX1, Y1, Y1 + 0.05, 0, FOOT, 's'); box(stone, GX0, X0, Y1, Y1 + 0.05, 0, FOOT, 's')
  const m = detail ? 0.07 : 0.11, o = 0.09
  const nx = detail ? 24 : 12, ny = detail ? 4 : 2, levels = detail ? [1.6, 3.25, 4.9, 6.5, 8.1, 9.7] : [4.9, 8.1]
  for (let i = 0; i <= nx; i++) { const x = mix(GX0 + m, GX1 - m, i / nx); box(steel, x - m, x + m, GY, GY + o, 0, G - 0.3, 'new') }
  for (const z of levels) box(steel, GX0, GX1, GY, GY + o * 0.8, z - m, z + m, 'ntb')
  for (const [x, s] of [[GX1, 1], [GX0, -1]]) {
    const [a, b] = s > 0 ? [x, x + o] : [x - o, x], f = s > 0 ? 'nse' : 'nsw'
    for (let i = 0; i <= ny; i++) { const y = mix(GS + m, Y1, i / ny); box(steel, a, b, y - m, y + m, FOOT, G - 0.3, f) }
    box(steel, a, b, GY - 2 * m, GY, 0, G - 0.3, f)
    for (const z of levels) box(steel, a, b, z < FOOT ? Y1 : GS, GY, z - m, z + m, s > 0 ? 'etb' : 'wtb')
  }

  // Doors: the glazed pairs under the middle canopy and at the east end, and
  // the pale service door in the stone beside it.
  const gx = ground(1), ge = ground(31)
  box(steel, -0.9, 2.9, GY, GY + 0.2, 0, gx + 2.75, 'newt')
  for (const [a, b] of [[-0.75, 0.95], [1.05, 2.75]]) box(window, a, b, GY, GY + 0.23, gx, gx + 2.4, 'n')
  box(steel, GX1, GX1 + 0.16, -19.6, -17.6, 0, ge + 2.75, 'nset')
  for (const [a, b] of [[-19.45, -18.65], [-18.55, -17.75]]) box(window, GX1, GX1 + 0.19, a, b, ge, ge + 2.4, 'e')
  box(steel, X1, X1 + 0.06, -21.8, -20.7, 0, ge + 2.4, 'nset')

  // Door canopies: thin roofs on posts, at the middle and round both corners.
  const C = 5.35, T = 0.28
  box(steel, -1.8, 3.8, GY, -15.7, C - T, C)
  box(steel, 28.6, 34.2, GY + 0.1, -15.7, C - T, C); box(steel, GX1 + 0.1, 34.2, -23.4, GY + 0.1, C - T, C)
  box(steel, -33.2, -28, GY + 0.1, -15.7, C - T, C); box(steel, -33.2, GX0 - 0.1, -23.4, GY + 0.1, C - T, C)
  for (const [x, y] of [[-1.5, -15.95], [3.5, -15.95], [33.9, -16], [33.9, -19.7], [33.9, -23.1], [-32.9, -16], [-32.9, -23.1]]) post(x, y, 0.13, 0, C - T, 6)
  post(GX1 - 0.15, GS + 0.15, 0.13, 0, FOOT - 0.15, 6); post(GX0 + 0.15, GS + 0.15, 0.13, 0, FOOT - 0.15, 6)
  // The awning along the south wall: a slatted shelf.
  if (detail) {
    box(steel, -29, 2, -33.05, -32.9, C - 0.2, C)
    for (let i = 0; i < 24; i++) { const x = mix(-28.9, 1.9, i / 23); box(steel, x - 0.12, x + 0.12, -32.9, Y0, C - 0.15, C - 0.03, 'ewtb') }
  } else box(steel, -29, 2, -33, Y0, C - 0.2, C, 'sewtb')

  // Punched windows. North: a row of broad lights above the hall's roof.
  const reveal = 0.03
  for (let i = -3; i <= 3; i++) {
    const x = i * 5.8
    box(window, x - 2.25, x + 2.25, Y1, Y1 + reveal, 11.95, 13.9, 'n')
    if (detail) box(stone, x - 2.4, x + 2.4, Y1, Y1 + 0.16, 11.72, 11.92, 'newt')
  }
  // East, on the stone beside the glass: two slots.
  for (const z of [9.1, 12.9]) box(window, X1, X1 + reveal, -30.6, -28.4, z, z + 0.95, 'e')
  // South: slots by the corner, then a run of squares high up.
  const south = (x: number, z: number, wd: number, h: number) => box(window, x - wd / 2, x + wd / 2, Y0 - reveal, Y0, z, z + h, 's')
  for (const z of [4.7, 9.1, 12.9]) south(28.1, z, 1.7, 0.95)
  south(18.5, 11.6, 1.1, 1.9); south(22, 7.4, 0.7, 2.3)
  for (let i = 0; i < 6; i++) south(12.5 - i * 2.6, 11.9, 1.5, 1.7)
  south(-8, 11.3, 1.3, 2.5); south(-11, 11.3, 1.3, 2.5)
  if (detail) {
    // The joints between the stone panels, as shallow raised courses.
    for (const z of [6.5, 11.1, 14.6]) { box(stone, X0 - 0.05, X1 + 0.05, Y0 - 0.05, Y0, z, z + 0.14, 'sewtb'); box(stone, X1, X1 + 0.05, Y0, GS, z, z + 0.14, 'etb'); box(stone, X0 - 0.05, X0, Y0, GS, z, z + 0.14, 'wtb') }
  }

  // ---- the footbridge over Liberty Street, to the parking deck ---------------
  const BX = 51.5, BY0 = -26.45, BY1 = -22.4
  box(steel, X1, BX, BY0, BY1, 5.7, 6.5); box(steel, X1, BX, BY0, BY1, 8.9, 9.7)
  box(hall, X1, BX, BY0 + 0.15, BY1 - 0.15, 6.5, 8.9, 'nse')
  const nb = detail ? 8 : 4
  for (let i = 0; i <= nb; i++) { const x = mix(33, BX - 0.1, i / nb); box(steel, x - 0.1, x + 0.1, BY0 + 0.05, BY1 - 0.05, 6.5, 8.9, 'nsew') }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: stone, material: PANEL },
    { part: steel, material: STEEL },
    // The bell lamps under the roof light its timber at night.
    { part: timber, material: { ...TIMBER, floodlight: (_p, n) => (n[2] < -0.5 ? 0.6 : 0.25) } },
    { part: roof, material: PALETTE.roof },
    { part: window, material: PALETTE.window },
    { part: hall, material: HALL },
  ]
  return writeGlb(ID, parts, { source: `generators/${ID}.ts` })
}

if (import.meta.main) {
  const dir = join(import.meta.dir, '..', 'models')
  writeFileSync(join(dir, `${ID}.glb`), build(false))
  writeFileSync(join(dir, `${ID}.detail.glb`), build(true))
}
