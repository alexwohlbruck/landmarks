/**
 * Marine Air Terminal, LaGuardia Airport, Queens (Delano & Aldrich, 1940): low and detail models.
 * Procedural, CC0-1.0, no textures.   bun generators/nyc-lga-marine-air-terminal.ts
 *
 * Map frame: x = model east, y = model north, z up, metres over the forecourt. Placed at bearing −8°,
 * the axis of the entrance pavilion, which faces model south. Anchor: centroid of OSM way/284852174.
 *
 * Reworked December 2026 from the 2025 model: the sign, the frieze, and the shape where it was wrong.
 *
 * Signs (STYLE.md letters only famous signs; the user asked for these)
 * - "MARINE AIR TERMINAL" standing on the canopy: aluminium capitals of even stroke, traced from
 *   "Nov 2025 16" (rectified), spaced as there. 6.9 m long and 0.41 m tall by a camera fitted to
 *   "Nov 2025 17"; 1.4 times that in the low model, so that it reads.
 * - The frieze of flying fish round the drum and the pavilion: each fish traced from "corner"
 *   (rectified) with its navy wave on light-blue tile. One fish to a 1.29 m tile: three to a window
 *   bay (96 round the drum), two on each front face, six down each side, all swimming to the
 *   reader's left, as "Nov 2025 01, 10 and 17" show. The low model draws two to a bay, larger, on a
 *   deeper band.
 * - Not drawn: the airlines' posters and the airport's yellow road signs (they change); the winged
 *   globes in the grilles over the doors (0.3 m).
 * - Night: no open night photo. A floodlight stands at each end of the sign, aimed at the front
 *   ("Nov 2025 16, 17"), so the front above the canopy and the letters are washed; the rest is dark.
 *
 * Measured
 * - Lidar: USGS 3DEP NY_NewYorkCity, flown 2014, 0.5 m grid, forecourt at 2.94 m NAVD88. Ground storey r
 *   22.05 m, parapet 5.25; upper storey r 19.7, parapet 9.15; clerestory r 12.9, 11.1; pavilion
 *   9.7 m wide to 11.3, flanks to 15.2 m wide and 9.15; canopy top 3.4, half an ellipse 14.2 x 3.4 m;
 *   the tank to 13.7. The 2025 model read the roofs behind the parapets (4.4, 8.2) as the walls' tops,
 *   so it was about 0.9 m too low, had 40 bays for 32, and a straight canopy.
 * - "Nov 2025 10" (fitted camera): 32 bays of 11.25 degrees, each a window of three lights 8.5 degrees
 *   wide between fluted dark-brick piers; the height of every band.
 * - "Nov 2025 17" (fitted camera, 4 px): the stepped frame, 6.9 m wide and 9.8 m tall outside, the
 *   window 4.3 m wide, 2 m back; the doors.
 * - New York State orthoimagery 2024: the wings, the glass skylight, the tank, the stair hood, the
 *   pinkish-brown roofs.
 *
 * Bare metal: the canopy's edge, the sign, the drip ledge and the clerestory's fascia are aluminium
 * that shines in "Nov 2025 01, 10 and 17". The window frames are painted.
 *
 * Estimated: the depth of the frame's steps (1 m each); the clerestory's walls and the stair hood
 * (aerial only); the vestibule on the east; the wings' window rhythm (4 m, from "Nov 2025 05").
 * Left out: flagpoles, masts, cameras, plant, gas pipes. Photos: see the catalog's references.
 */
import { Part, type V3 } from './mesh'
import { finish, FLOODLIGHT, PALETTE } from './palette'
import { capPoly, unit, quadN } from './nyc-570-lexington'
import { Pen, strokes } from './lettering'
import type { Pt } from './outline-letters'
import { type At, type XY, bar, rect, save, shape, wall } from './coney-kit'

// --- Plan (model frame, bearing −8°), from the lidar ---
const C: XY = [-5.45, 0.6]
const R = { ground: 22.05, upper: 19.7, inner: 12.9 }
const BAYS = 32, FISH = 96, BAY = (2 * Math.PI) / BAYS
/** Bay k's left edge; a pier stands on the axis at the south. */
const bayAt = (k: number) => -Math.PI / 2 + k * BAY
const PX = -5.5, CENTRE = 4.85, FLANK = 7.6, Y_CENTRE = -25.5, Y_FLANK = -25.05
const WINGS: XY[][] = [
  [[-25.6, 10.4], [-14.1, 21.9], [-23.7, 31.6], [-35.3, 20.1]],
  [[3.1, 21.8], [14.6, 10.3], [24.4, 20.1], [12.9, 31.6]],
]
const VEST: XY[] = [[14.7, -6.5], [18.3, -8.5], [19.2, -3.9], [17.9, -4.5], [15.8, -2.9]]

// --- Heights ---
const Z = {
  socle: 0.8, dark: 3.35, ledge0: 4.05, ledge1: 4.22, low: 5.25, lowRoof: 4.35, // ground storey and wings
  sill: 5.3, head: 7.05, stone0: 7.88, tile0: 8, tile1: 8.52, stone1: 8.64, up: 9.15, upRoof: 8.15, // upper storey
  inner: 11.1, centre: 11.3,
}

// --- One flying fish, traced from "corner.jpg" (rectified), metres: u from the start of its 1.3 m tile, v up the tile ---
const TILE = 1.3
const FISH_FINE: Pt[] = [
  [0.12, 0.215], [0.155, 0.275], [0.21, 0.317], [0.3, 0.36], [0.435, 0.384], // head
  [0.5, 0.455], [0.575, 0.505], [0.655, 0.53], [0.665, 0.49], [0.64, 0.44], // first wing
  [0.7, 0.485], [0.77, 0.515], [0.85, 0.525], [0.79, 0.445], [0.745, 0.363], // second wing
  [0.9, 0.336], [1.04, 0.297], [1.165, 0.24], [1.13, 0.185], [0.97, 0.228], [0.82, 0.258], [0.68, 0.264], // tail
  [0.67, 0.23], [0.58, 0.234], [0.49, 0.255], [0.37, 0.218], [0.25, 0.2], [0.16, 0.198], // belly
]
const FISH_BOLD: Pt[] = [[0.1, 0.21], [0.24, 0.35], [0.44, 0.39], [0.62, 0.56], [0.66, 0.44], [0.86, 0.55], [0.76, 0.37], [1.18, 0.26], [1.12, 0.16], [0.68, 0.24], [0.25, 0.17]]
/** The dark-blue wave behind it, running along the top of the tile into the oval round the tail. */
const WAVE: Pt[] = [[0.48, 0.235], [0.64, 0.148], [0.8, 0.107], [0.93, 0.098], [1.05, 0.125], [1.14, 0.21], [1.175, 0.3], [1.155, 0.41], [1.09, 0.48], [1.0, 0.52], [0.02, 0.52], [0.31, 0.357]]

// --- MARINE AIR TERMINAL, traced from "Nov 2025 16.jpg" (rectified): cap height 1, stems 0.17 wide ---
const LETTERS: Record<string, (p: Pen) => Pen> = {
  M: (p) => p.moveTo([0.09, 0]).lineTo([0.09, 1]).moveTo([0.71, 0]).lineTo([0.71, 1]).moveTo([0.1, 0.93]).lineTo([0.4, 0.32]).lineTo([0.7, 0.93]),
  A: (p) => p.moveTo([0.08, 0]).lineTo([0.36, 0.92]).lineTo([0.44, 0.92]).lineTo([0.72, 0]).moveTo([0.17, 0.28]).lineTo([0.63, 0.28]),
  R: (p) => p.moveTo([0.09, 0]).lineTo([0.09, 0.915]).lineTo([0.3, 0.915]).cubicTo([0.6, 0.915], [0.6, 0.43], [0.3, 0.43]).lineTo([0.09, 0.43]).moveTo([0.3, 0.43]).lineTo([0.51, 0]),
  I: (p) => p.moveTo([0.09, 0]).lineTo([0.09, 1]),
  N: (p) => p.moveTo([0.09, 0]).lineTo([0.09, 1]).moveTo([0.66, 0]).lineTo([0.66, 1]).moveTo([0.12, 0.93]).lineTo([0.63, 0.07]),
  E: (p) => p.moveTo([0.6, 0.915]).lineTo([0.09, 0.915]).lineTo([0.09, 0.085]).lineTo([0.62, 0.085]).moveTo([0.09, 0.52]).lineTo([0.52, 0.52]),
  T: (p) => p.moveTo([0, 0.915]).lineTo([0.72, 0.915]).moveTo([0.36, 0.9]).lineTo([0.36, 0]),
  L: (p) => p.moveTo([0.09, 1]).lineTo([0.09, 0.085]).lineTo([0.56, 0.085]),
}
/** Left edge of each letter on the baseline, as in the photo. */
const SIGN: [string, number][] = [['M', 0], ['A', 1.15], ['R', 2.25], ['I', 3.17], ['N', 3.65], ['E', 4.8], ['A', 6.65], ['I', 7.75], ['R', 8.2], ['T', 10.04], ['E', 11.05], ['R', 11.9], ['M', 12.75], ['I', 13.75], ['N', 14.2], ['A', 15.15], ['L', 16.12]]
const SIGN_W = 16.7, CAP = 0.415

const inside = (p: XY, poly: XY[]) => {
  let hit = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j]
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) hit = !hit
  }
  return hit
}

function build(det: boolean) {
  const buff = new Part(), brick = new Part(), win = new Part(), blue = new Part(), yellow = new Part(), steel = new Part()
  const stone = det ? new Part() : buff, roof = det ? new Part() : brick, navy = new Part(), glass = new Part(), lens = new Part()
  const N = det ? 64 : 32 // facets round the drum
  const P = (r: number, a: number, z: number): V3 => [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a), z]
  const nrm = (a: number): V3 => [Math.cos(a), Math.sin(a), 0]
  const pav: XY[] = [[PX - FLANK, Y_CENTRE], [PX + FLANK, Y_CENTRE], [PX + FLANK, -8], [PX - FLANK, -8]]
  const hidden = (r: number, a: number, polys: XY[][]) => polys.some((q) => inside([C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)], q))
  const block: XY[] = [[PX - CENTRE, Y_CENTRE], [PX + CENTRE, Y_CENTRE], [PX + CENTRE, -8], [PX - CENTRE, -8]]
  const LOWER = [pav, ...WINGS], UPPER = [pav], INNER = [block]
  const facets = Array.from({ length: N }, (_, k) => [bayAt((k * BAYS) / N), bayAt(((k + 1) * BAYS) / N)])

  /** A band of the round wall, left out where the pavilion or a wing covers it. */
  const ring = (p: Part, r: number, z0: number, z1: number, over: XY[][]) => {
    for (const [a, b] of facets) if (!(hidden(r, a, over) && hidden(r, b, over))) quadN(p, P(r, a, z0), P(r, b, z0), P(r, b, z1), P(r, a, z1), [nrm(a), nrm(b), nrm(b), nrm(a)])
  }
  const flat = (p: Part, r0: number, r1: number, z: number, up = true, over: XY[][] = []) => {
    for (const [a, b] of facets) {
      if (over.length && hidden(r1, a, over) && hidden(r1, b, over)) continue
      if (up) p.quad(P(r0, a, z), P(r1, a, z), P(r1, b, z), P(r0, b, z)); else p.quad(P(r0, b, z), P(r1, b, z), P(r1, a, z), P(r0, a, z))
    }
  }
  /** The top and back of a round parapet `t` thick. */
  const parapet = (r: number, z: number, deck: number, over: XY[][], t = 0.35) => {
    flat(stone, r - t, r, z, true, over)
    for (const [a, b] of facets) if (!(hidden(r, a, over) && hidden(r, b, over))) buff.quad(P(r - t, b, deck), P(r - t, a, deck), P(r - t, a, z), P(r - t, b, z))
  }
  /** The round wall as a wall to draw on: s along it, to the reader's right, from angle a. */
  const round = (r: number, a: number): At => (s, z, d = 0) => P(r + d, a + s / r, z)

  /** Fish along a wall, n of them on length L from s0. */
  const frieze = (at: At, L: number, n: number) => {
    const k = L / n / TILE, h = det ? 1 : 1.25
    for (let i = 0; i < n; i++) {
      const put = (g: Pt[]) => g.map(([u, v]) => [(i * TILE + u) * k, det ? Z.tile0 + v : (Z.tile0 + Z.tile1) / 2 + (v - 0.33) * h * k] as Pt)
      if (det) shape(navy, at, put(WAVE), 0.02)
      shape(yellow, at, put(det ? FISH_FINE : FISH_BOLD), 0.06)
    }
  }
  const T0 = det ? Z.tile0 : 7.8, T1 = det ? Z.tile1 : 8.7 // the band is drawn deeper in the low model so that it reads

  // --- The ground storey ---
  ring(buff, R.ground, 0, Z.socle, LOWER)
  ring(brick, R.ground, Z.socle, Z.dark, LOWER)
  ring(buff, R.ground, Z.dark, Z.low, LOWER)
  const L0 = det ? Z.ledge0 : 3.95, L1 = det ? Z.ledge1 : 4.25
  ring(steel, R.ground + 0.42, L0, L1, LOWER)
  flat(steel, R.ground, R.ground + 0.42, L1, true, LOWER)
  flat(buff, R.ground, R.ground + 0.42, L0, false, LOWER)
  parapet(R.ground, Z.low, Z.lowRoof, LOWER)
  flat(roof, R.upper, R.ground - 0.3, Z.lowRoof, true)
  // --- The upper storey ---
  ring(buff, R.upper, Z.lowRoof, Z.sill, UPPER)
  ring(brick, R.upper, Z.sill, Z.head, UPPER)
  ring(buff, R.upper, Z.head, det ? Z.stone0 : T0, UPPER)
  if (det) { ring(stone, R.upper + 0.03, Z.stone0, Z.tile0, UPPER); ring(stone, R.upper + 0.03, Z.tile1, Z.stone1, UPPER) }
  ring(blue, R.upper, T0, T1, UPPER)
  ring(buff, R.upper, det ? Z.stone1 : T1, Z.up, UPPER)
  parapet(R.upper, Z.up, Z.upRoof, UPPER)
  flat(roof, R.inner - 0.3, R.upper - 0.3, Z.upRoof)
  // --- Windows: one wide window of three lights in each bay, between fluted dark-brick piers ---
  for (let k = 0; k < BAYS; k++) {
    const mid = bayAt(k + 0.5), w = (8.5 * Math.PI) / 180
    for (const [r, z0, z1, over] of [[R.ground, 1.05, 3.15, LOWER], [R.upper, 5.5, 6.95, UPPER]] as [number, number, number, XY[][]][]) {
      if ([-0.45, 0, 0.45].some((q) => hidden(r + 0.3, mid + q * BAY, over))) continue
      const at = round(r, mid), W = w * r
      if (!det) { rect(win, at, -W / 2, W / 2, z0, z1, 0.04); continue }
      const rows = r === R.ground ? 4 : 3, cw = W / 3, ch = (z1 - z0) / rows
      for (let i = 0; i < 3; i++) for (let j = 0; j < rows; j++) rect(win, at, -W / 2 + i * cw + 0.06, -W / 2 + (i + 1) * cw - 0.06, z0 + j * ch + 0.04, z0 + (j + 1) * ch - 0.04, 0.04)
      // the pier's flutes
      const pier = (BAY - w) * r
      for (const q of [-0.25, 0.05, 0.35]) bar(brick, at, W / 2 + pier * (q + 0.3) , W / 2 + pier * (q + 0.3) + 0.16, z0, z1, 0, 0.09, 'lr')
    }
  }
  // --- The frieze round the drum ---
  {
    const n = det ? FISH : BAYS * 2, step = (2 * Math.PI) / n
    for (let k = 0; k < n; k++) {
      const a = -Math.PI / 2 + k * step
      if (hidden(R.upper + 0.1, a + step * 0.12, UPPER) || hidden(R.upper + 0.1, a + step * 0.9, UPPER)) continue
      frieze(round(R.upper, a), step * R.upper, 1)
    }
  }
  // --- The clerestory drum over the rotunda, its metal fascia, the skylight, the tank and the stair hood ---
  ring(stone, R.inner - 0.25, Z.upRoof, Z.inner - 0.55, INNER)
  ring(steel, R.inner, Z.inner - 0.55, Z.inner, INNER)
  flat(roof, 0, R.inner, Z.inner)
  const turned = (p: Part, x: number, y: number, prof: [number, number][], n: number) => {
    for (let i = 0; i < prof.length - 1; i++) for (let k = 0; k < n; k++) {
      const [r0, z0] = prof[i], [r1, z1] = prof[i + 1], a = (k / n) * 2 * Math.PI, b = ((k + 1) / n) * 2 * Math.PI
      const q = (r: number, t: number, z: number): V3 => [x + r * Math.cos(t), y + r * Math.sin(t), z], m = (t: number) => unit([Math.cos(t) * (z1 - z0), Math.sin(t) * (z1 - z0), r0 - r1])
      if (r1 < 0.01) p.tri(q(r0, a, z0), q(r0, b, z0), q(0, a, z1), undefined, undefined, undefined, [m(a), m(b), [0, 0, 1]])
      else quadN(p, q(r0, a, z0), q(r0, b, z0), q(r1, b, z1), q(r1, a, z1), [m(a), m(b), m(b), m(a)])
    }
  }
  const SKY: [number, number][] = [[3.75, Z.inner + 0.45], [3.1, Z.inner + 0.95], [1.8, Z.inner + 1.45], [0, Z.inner + 1.65]]
  turned(steel, C[0], C[1], [[3.85, Z.inner], [3.75, Z.inner + 0.45]], det ? 24 : 16)
  turned(det ? glass : steel, C[0], C[1], SKY, det ? 24 : 12)
  if (det) for (let k = 0; k < 12; k++) { // the skylight's ribs
    const a = (k / 12) * 2 * Math.PI, d = 0.05
    for (let i = 0; i < SKY.length - 1; i++) {
      const p = (j: number, s: number): V3 => [C[0] + SKY[j][0] * Math.cos(a) - s * d * Math.sin(a), C[1] + SKY[j][0] * Math.sin(a) + s * d * Math.cos(a), SKY[j][1] + 0.05]
      steel.quad(p(i, -1), p(i, 1), p(i + 1, 1), p(i + 1, -1))
    }
  }
  turned(stone, -5.4, 12.9, [[2.4, Z.upRoof], [2.4, 13.6], [0, 13.75]], det ? 20 : 12)
  {
    const q: XY[] = [[-14.7, 10], [-12.3, 11.3], [-15.3, 16.2], [-18, 13.7]], top = [11.1, 11.1, 9.4, 9.4]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; buff.quad([...q[i], Z.upRoof], [...q[j], Z.upRoof], [...q[j], top[j]], [...q[i], top[i]]) }
    steel.quad([...q[0], top[0]], [...q[1], top[1]], [...q[2], top[2]], [...q[3], top[3]])
  }

  // --- The wings: one storey, in the ground storey's bands ---
  for (const w of WINGS) {
    for (let i = 0; i < 4; i++) {
      const a = w[i], b = w[(i + 1) % 4], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      if (Math.hypot(m[0] - C[0], m[1] - C[1]) < R.ground + 0.5) continue // against the drum
      const { L, at } = wall(a, b)
      rect(buff, at, 0, L, 0, Z.socle, 0); rect(brick, at, 0, L, Z.socle, Z.dark, 0); rect(buff, at, 0, L, Z.dark, Z.low, 0)
      bar(steel, at, -0.42, L + 0.42, L0, L1, 0, 0.42, 't')
      buff.quad(at(-0.42, L0, 0), at(L + 0.42, L0, 0), at(L + 0.42, L0, 0.42), at(-0.42, L0, 0.42))
      const n = Math.round(L / 4), s = L / n
      for (let k = 0; k < n; k++) {
        const x0 = k * s + s * 0.14, W = s * 0.72
        if (!det) rect(win, at, x0, x0 + W, 1.05, 3.15, 0.04)
        else for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) rect(win, at, x0 + (c * W) / 3 + 0.06, x0 + ((c + 1) * W) / 3 - 0.06, 1.05 + r * 0.525 + 0.04, 1.05 + (r + 1) * 0.525 - 0.04, 0.04)
      }
      buff.quad(at(L, Z.lowRoof, -0.35), at(0, Z.lowRoof, -0.35), at(0, Z.low, -0.35), at(L, Z.low, -0.35))
      stone.quad(at(0, Z.low, 0), at(L, Z.low, 0), at(L, Z.low, -0.35), at(0, Z.low, -0.35))
    }
    capPoly(roof, w, Z.lowRoof)
  }
  {
    for (let i = 0; i < VEST.length; i++) {
      const { L, at } = wall(VEST[i], VEST[(i + 1) % VEST.length])
      rect(brick, at, 0, L, 0, 3.35, 0); rect(buff, at, 0, L, 3.35, 3.9, 0)
    }
    capPoly(roof, VEST, 3.9)
  }

  // --- The entrance pavilion ---
  const front = wall([PX - 20, Y_CENTRE], [PX + 20, Y_CENTRE]), F: At = (s, z, d = 0) => front.at(s + 20, z, d) // s from the axis
  const yb = -10.5
  for (const q of [-1, 1]) {
    const x0 = PX + q * CENTRE, x1 = PX + q * FLANK, yj = C[1] - Math.sqrt(R.upper ** 2 - (x1 - C[0]) ** 2)
    const faces: [XY, XY, number][] = q < 0 ? [[[x1, yj], [x1, Y_FLANK], 6], [[x1, Y_FLANK], [x0, Y_FLANK], 2]] : [[[x0, Y_FLANK], [x1, Y_FLANK], 2], [[x1, Y_FLANK], [x1, yj], 6]]
    for (const [a, b, n] of faces) {
      const { L, at } = wall(a, b)
      rect(buff, at, 0, L, 0, det ? Z.stone0 : T0, 0)
      if (det) { rect(stone, at, 0, L, Z.stone0, Z.tile0, 0.03); rect(stone, at, 0, L, Z.tile1, Z.stone1, 0.03) }
      rect(blue, at, 0, L, T0, T1, 0); rect(buff, at, 0, L, det ? Z.stone1 : T1, Z.up, 0)
      frieze(at, L, det ? n : n === 6 ? 4 : 2)
      if (n === 2) { const s = q < 0 ? 1.1 : 1; rect(win, at, s, s + 0.65, 1.3, 2.35, 0.04) }
      stone.quad(at(0, Z.up, 0), at(L, Z.up, 0), at(L, Z.up, -0.35), at(0, Z.up, -0.35))
      buff.quad(at(L, Z.upRoof, -0.35), at(0, Z.upRoof, -0.35), at(0, Z.up, -0.35), at(L, Z.up, -0.35))
      if (det && n === 6 && q < 0) rect(win, at, 0.35, 1.55, 5.6, 6.9, 0.04) // the side window next to the drum (photo 01)
    }
    const deck: XY[] = q < 0 ? [[x1, Y_FLANK], [x0, Y_FLANK], [x0, yj - 0.5], [x1, yj]] : [[x0, Y_FLANK], [x1, Y_FLANK], [x1, yj], [x0, yj - 0.5]]
    capPoly(roof, deck, Z.upRoof + 0.02)
    // the centre block's side over the flank, and its return in front of it
    const side = q < 0 ? wall([x0, yb], [x0, Y_CENTRE]) : wall([x0, Y_CENTRE], [x0, yb])
    rect(buff, side.at, 0, side.L, Z.upRoof, Z.centre, 0)
    const ret = q < 0 ? wall([x0, Y_FLANK], [x0, Y_CENTRE]) : wall([x0, Y_CENTRE], [x0, Y_FLANK])
    rect(buff, ret.at, 0, ret.L, 0, Z.upRoof, 0)
    if (det && q < 0) { rect(win, side.at, 9.4, 11, 9.3, 10, 0.04); rect(win, side.at, 5.6, 6.8, 9.3, 10, 0.04) }
  }
  // The front: a buff field round the stepped dark-brick frame of the tall window.
  const O = 3.43, O1 = 2.85, S1 = 2.5, G = 2.17, zO = 9.77, zO1 = 9.2, zS = 8.78, zG = 8.5, zC = 3.2, D1 = -1, D2 = -2
  // The floodlight is given per vertex, so whatever it washes is cut at the canopy's top and once above it.
  const cuts = (z0: number, z1: number) => { const c = [z0, ...[3.4, 6.5].filter((z) => z > z0 && z < z1), z1]; return c.slice(1).map((z, i): [number, number] => [c[i] === 3.4 ? 3.41 : c[i], z]) }
  const lit = (p: Part, s0: number, s1: number, z0: number, z1: number, d: number) => { for (const [a, b] of cuts(z0, z1)) rect(p, F, s0, s1, a, b, d) }
  lit(buff, -CENTRE, -O, 0, Z.centre, 0); lit(buff, O, CENTRE, 0, Z.centre, 0); rect(buff, F, -O, O, zO, Z.centre, 0)
  lit(brick, -O, -O1, 0, zO, 0); lit(brick, O1, O, 0, zO, 0); rect(brick, F, -O1, O1, zO1, zO, 0)
  const reveal = (w: number, top: number, d0: number, d1: number, z0 = 0) => {
    for (const [a, b] of cuts(z0, top)) {
      brick.quad(F(-w, a, d0), F(-w, a, d1), F(-w, b, d1), F(-w, b, d0))
      brick.quad(F(w, a, d1), F(w, a, d0), F(w, b, d0), F(w, b, d1))
    }
    brick.quad(F(-w, top, d1), F(w, top, d1), F(w, top, d0), F(-w, top, d0))
  }
  reveal(O1, zO1, 0, D1)
  lit(brick, -O1, -S1, 0, zO1, D1); lit(brick, S1, O1, 0, zO1, D1); rect(brick, F, -S1, S1, zS, zO1, D1)
  reveal(S1, zS, D1, D2, zC)
  lit(brick, -S1, -G, zC, zS, D2); lit(brick, G, S1, zC, zS, D2); rect(brick, F, -G, G, zG, zS, D2)
  rect(win, F, -G, G, zC, zG, D2)
  for (const [w, d0, d1] of [[O1, 0, D1], [S1, D1, D2]]) brick.quad(F(-w, 3.38, d0), F(w, 3.38, d0), F(w, 3.38, d1), F(-w, 3.38, d1)) // the sill, level with the canopy
  if (det) {
    for (let i = 0; i <= 4; i++) { const s = -G + (i * 2 * G) / 4; bar(steel, F, s - 0.05, s + 0.05, zC, zG, D2, D2 + 0.1, 'lr') }
    for (let k = 0; k < 5; k++) rect(steel, F, -G, G, zG - k * 1.05 - (k ? 0.04 : 0.1), zG - k * 1.05 + (k ? 0.04 : 0), D2 + 0.06)
  }
  // The doors under the canopy, in a metal frame with a grille over them.
  rect(brick, F, -S1, S1, 2.6, zC, D1)
  rect(win, F, -S1, S1, 0.05, 2.6, D1 + 0.01)
  if (det) {
    for (const s of [-S1, -S1 / 2, 0, S1 / 2, S1]) rect(steel, F, Math.max(-S1, s - 0.08), Math.min(S1, s + 0.08), 0, 2.6, D1 + 0.05)
    rect(steel, F, -S1, S1, 2.02, 2.12, D1 + 0.06); rect(steel, F, -S1, S1, 2.5, 2.6, D1 + 0.06)
  }
  stone.quad(F(-CENTRE, Z.centre, 0), F(CENTRE, Z.centre, 0), F(CENTRE, Z.centre, -0.35), F(-CENTRE, Z.centre, -0.35))
  capPoly(roof, [[PX - CENTRE, Y_CENTRE + 0.35], [PX + CENTRE, Y_CENTRE + 0.35], [PX + CENTRE, yb], [PX - CENTRE, yb]], Z.centre - 0.1)
  buff.quad(F(CENTRE, Z.centre - 0.1, -0.35), F(-CENTRE, Z.centre - 0.1, -0.35), F(-CENTRE, Z.centre, -0.35), F(CENTRE, Z.centre, -0.35))

  // --- The canopy: half an ellipse in plan (lidar), a bare-metal edge round a dark soffit ---
  {
    const n = det ? 24 : 12, z0 = 3.02, z1 = 3.4, a = 7.1, b = 3.4
    const e = Array.from({ length: n + 1 }, (_, i): XY => { const t = Math.PI + (Math.PI * i) / n; return [PX + a * Math.cos(t), Y_FLANK + b * Math.sin(t)] })
    const m = e.map(([x, y]): V3 => unit([(x - PX) / (a * a), (y - Y_FLANK) / (b * b), 0]))
    for (let i = 0; i < n; i++) quadN(steel, [...e[i], z0], [...e[i + 1], z0], [...e[i + 1], z1], [...e[i], z1], [m[i], m[i + 1], m[i + 1], m[i]])
    capPoly(brick, e, z1); capPoly(brick, e, z0, false)
    // the letters stand on it, in one straight line
    const k = det ? 1 : 1.4, cap = CAP * k, y = Y_FLANK - (det ? 2.7 : 2.2) // the larger low sign stands further in, where the canopy is wide enough
    const pen = new Pen()
    for (const [c, u] of SIGN) pen.add(LETTERS[c](new Pen()), u)
    strokes(steel, pen.paths, { width: det ? 0.17 : 0.21, depth: det ? 0.12 : 0.05, back: det, flat: !det, place: (u, v, w) => [PX - 0.35 + (u - SIGN_W / 2) * cap, y - w * cap, z1 + 0.06 + v * cap] })
    if (det) { // the rail they stand on, and the floodlight at each end
      bar(brick, F, -0.35 - (SIGN_W * CAP) / 2, -0.35 + (SIGN_W * CAP) / 2, z1, z1 + 0.07, 2.2, 2.3)
      for (const q of [-1, 1]) {
        const s = -0.35 + q * ((SIGN_W * CAP) / 2 + 0.3)
        bar(brick, F, s - 0.17, s + 0.17, z1 + 0.05, z1 + 0.3, 2.05, 2.35)
        lens.quad(F(s + 0.14, z1 + 0.08, 2.04), F(s - 0.14, z1 + 0.08, 2.04), F(s - 0.14, z1 + 0.27, 2.04), F(s + 0.14, z1 + 0.27, 2.04))
      }
    }
  }
  return { buff, brick, win, blue, yellow, steel, stone, roof, navy, glass, lens }
}

/** The two floodlights on the canopy wash the pavilion's front and the letters. */
const wash = (p: V3, n: V3) => (n[1] < -0.5 && Math.abs(p[0] - PX) < CENTRE + 0.1 && p[1] < Y_CENTRE + 2.2 && p[2] > 3.4 ? Math.max(0, 0.75 - (p[2] - 3.4) * 0.08) : 0)

for (const det of [false, true]) {
  const g = build(det)
  await save('Marine Air Terminal', 'nyc-lga-marine-air-terminal', det, [
    { part: g.buff, material: { ...finish('mat-buff-brick', 0xdcc0a0), floodlight: wash } },
    { part: g.brick, material: det ? { ...finish('mat-dark-brick', 0x5f4f49), floodlight: wash } : finish('mat-brown', 0x957062) },
    { part: g.win, material: PALETTE.window },
    { part: g.blue, material: finish('mat-tile-blue', det ? 0x7ba4d0 : 0x6c93c8) },
    { part: g.yellow, material: finish('mat-fish-yellow', 0xefcb57) },
    { part: g.steel, material: { ...finish('mat-aluminium', 0xd3d6d8, 0.38, 1), floodlight: wash } },
    ...(det ? [
      { part: g.stone, material: finish('mat-stone', 0xe6d8c8) },
      { part: g.roof, material: finish('mat-roof', 0xb58a7b) },
      { part: g.navy, material: finish('mat-tile-navy', 0x42609f) },
      { part: g.glass, material: PALETTE.glass },
      { part: g.lens, material: FLOODLIGHT },
    ] : []),
  ], { bearing: -8, osm: 'way/284852174', height: 13.75 })
}
