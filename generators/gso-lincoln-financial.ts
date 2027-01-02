/**
 * Lincoln Financial Building (built as the Jefferson-Pilot Building), 100
 * North Greene Street, Greensboro, North Carolina. Smallwood, Reynolds,
 * Stewart, Stewart, 1990. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-lincoln-financial.ts
 *
 * Writes the low and the detail model, and exports the facade helpers that
 * `gso-jefferson-standard.ts` (the 1923 tower next door) builds with. Both are
 * drawn in one frame: x along Market Street, y north (bearing 3.7), metres
 * about the centre of OSM way/208115796, z = 0 on the lowest ground here, the
 * north-west corner.
 *
 * HEIGHTS (no lidar covers Greensboro). Two sources agree on the top:
 *   published: 374 ft / 114 m, 20 floors (CTBUH,
 *     https://www.skyscrapercenter.com/building/lincoln-financial-building/9491,
 *     cited by Wikipedia's list of tallest buildings in North Carolina);
 *   camera fit: finials 115.2 +/- 1.3 above z = 0, so 114.0 above the Greene
 *     Street pavement, solved from four photos with the OSM outline.
 *   From the same fit: granite base 11.5 +/- 0.6, course 15.0, sill of the
 *     arches 53.7 +/- 0.8, lower cornice 66.05 +/- 0.9, attic 69.9, upper
 *     cornice 86.15 +/- 1.0, eave 91.9, top of the roof 107.2 (+/- 1.5).
 * PLAN: OSM way/208115796 for the base; the fit for the shaft, slots, upper
 *   stage and every window (+/- 0.3 m); NC OneMap orthophotos of 2012-15 and
 *   2016-19 for the roofs. OSM's parts are off: the notched part tagged 79 m is
 *   really the upper stage, the roof is about 64 degrees steep, not 52.
 * ESTIMATED: the north front copies the south one (it shows only in aerials),
 *   as do the link's north side and the lantern's north and east signs; the
 *   wall under the eaves; the terrace steps (aerial, one photo).
 * LEFT OUT: the banner on the terrace wall and the 2019 builders' hoist
 *   (temporary), the walkway to the bank on the north (no photo), street lamps
 *   and planting (not the building's), the curved screens on the link's roof.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: the LFG
 * display in the lantern in both models, "Lincoln Financial Group" over the
 * two street doors in the detail model.
 * NIGHT: no night photo was found, so only windows, doors and the LFG
 * display are lit.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0: Lincoln_Financial_Building,_Greensboro,_NC_(...).jpg
 *     48992704598, 48992705248, 48992709758 (2019)
 *   Warren LeMay, CC BY-SA 4.0: The_Lincoln_Financial_Building,_Greensboro,_NC.jpg
 *   Ptncsu12, CC BY-SA 3.0: Lincoln_Financial_Building.jpg (2014)
 *   Greensboro, NC (panoramio), CC BY-SA 3.0: Greene_St_near_Washington_St_
 *     Looking_N_on_Greene_Jefferson_Standard_Building_-_panoramio.jpg (2012)
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, ledge, type Wall, type XY } from './dur-hill-building'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

// ---- Facade helpers, shared with gso-jefferson-standard.ts

/** Points of a semicircle from left to right. */
const curve = (s: number, z: number, r: number, seg: number): Pt[] =>
  Array.from({ length: seg + 1 }, (_, i) => [s - r * Math.cos((Math.PI * i) / seg), z + r * Math.sin((Math.PI * i) / seg)])

/** A flat round-headed panel. */
export function archPanel(w: Wall, mat: string, s: number, r: number, z0: number, spring: number, d: number, seg = 6) {
  w.rect(mat, s - r, s + r, z0, spring, d)
  const c = curve(s, spring, r, seg)
  for (let i = 0; i < seg; i++) if (i > 0 || seg > 2) w.k.parts[mat].tri(w.p(s, spring, d), w.p(...c[i + 1], d), w.p(...c[i], d))
}

/** The wall over a round arch up to `top`, and the arch's soffit and jambs from depth d0 back to d1. */
export function archCut(w: Wall, mat: string, s: number, r: number, z0: number, spring: number, top: number, d0: number, d1: number, seg = 8, sill = true) {
  const c = curve(s, spring, r, seg), p = w.k.parts[mat]
  for (let i = 0; i < seg; i++) {
    const [a, b] = [c[i], c[i + 1]]
    if (top > spring) p.quad(w.p(...a, d0), w.p(...b, d0), w.p(b[0], top, d0), w.p(a[0], top, d0))
    p.quad(w.p(...a, d0), w.p(...a, d1), w.p(...b, d1), w.p(...b, d0))
  }
  w.cross(mat, s - r, z0, spring, d1, d0, true); w.cross(mat, s + r, z0, spring, d1, d0, false)
  if (sill) w.level(mat, s - r, s + r, z0, d1, d0)
}

/** A flat band between two radii, the front of a moulding. */
export function archBand(w: Wall, mat: string, s: number, r0: number, r1: number, spring: number, d: number, seg = 8) {
  const a = curve(s, spring, r0, seg), b = curve(s, spring, r1, seg)
  for (let i = 0; i < seg; i++) w.k.parts[mat].quad(w.p(...a[i], d), w.p(...a[i + 1], d), w.p(...b[i + 1], d), w.p(...b[i], d))
}

export function disc(w: Wall, mat: string, s: number, z: number, rs: number, rz: number, d: number, seg = 8) {
  const at = (i: number) => w.p(s + rs * Math.cos((2 * Math.PI * i) / seg), z + rz * Math.sin((2 * Math.PI * i) / seg), d)
  for (let i = 1; i < seg - 1; i++) w.k.parts[mat].tri(at(0), at(i), at(i + 1))
}

/** A slim engaged shaft of three faces. */
export function rib(w: Wall, mat: string, s: number, r: number, z0: number, z1: number, d = 0, out = r) {
  const q: Pt[] = [[s - r, d], [s - r * 0.5, d + out], [s + r * 0.5, d + out], [s + r, d]]
  for (let i = 0; i < 3; i++) w.k.parts[mat].quad(w.p(q[i][0], z0, q[i][1]), w.p(q[i + 1][0], z0, q[i + 1][1]), w.p(q[i + 1][0], z1, q[i + 1][1]), w.p(q[i][0], z1, q[i][1]))
}

/** A raised lozenge on a spandrel. */
export function lozenge(w: Wall, mat: string, s: number, z: number, r: number, d: number, h = 0.12) {
  const at = [[s - r, z], [s, z - r], [s + r, z], [s, z + r]] as Pt[], tip = w.p(s, z, d + h)
  for (let i = 0; i < 4; i++) w.k.parts[mat].tri(w.p(...at[i], d), w.p(...at[(i + 1) % 4], d), tip)
}

/** A turned shape about an upright axis: [radius, z] from the bottom up. */
export function turned(k: Kit, mat: string, x: number, y: number, prof: Pt[], n = 10) {
  const ring = (r: number, z: number) => Array.from({ length: n }, (_, i): V3 => [x + r * Math.cos((2 * Math.PI * i) / n), y + r * Math.sin((2 * Math.PI * i) / n), z])
  for (let j = 0; j + 1 < prof.length; j++) {
    const [r0, z0] = prof[j], [r1, z1] = prof[j + 1], a = ring(r0, z0), b = ring(r1, z1)
    const l = Math.hypot(r1 - r0, z1 - z0), nr = (z1 - z0) / l, nz = (r0 - r1) / l
    for (let i = 0; i < n; i++) {
      const m = (i + 1) % n, t = (q: number): V3 => [Math.cos((2 * Math.PI * q) / n) * nr, Math.sin((2 * Math.PI * q) / n) * nr, nz]
      if (r0 > 1e-6) k.parts[mat].tri(a[i], a[m], r1 > 1e-6 ? b[m] : b[i], undefined, undefined, undefined, [t(i), t(i + 1), t(i + 1)])
      if (r1 > 1e-6) k.parts[mat].tri(a[i], b[m], b[i], undefined, undefined, undefined, [t(i), t(i + 1), t(i)])
    }
  }
}

/** Corbels under a cornice, evenly spaced between the ends of a wall. */
export function corbels(w: Wall, mat: string, s0: number, s1: number, z0: number, z1: number, out: number, pitch: number) {
  const n = Math.max(1, Math.round((s1 - s0) / pitch)), p = (s1 - s0) / n
  for (let i = 0; i < n; i++) {
    const a = s0 + (i + 0.27) * p, b = s0 + (i + 0.73) * p
    w.rect(mat, a, b, z0 + 0.3, z1, out)
    w.cross(mat, a, z0 + 0.3, z1, 0, out, false); w.cross(mat, b, z0 + 0.3, z1, 0, out, true)
    w.k.parts[mat].quad(w.p(a, z0, 0), w.p(b, z0, 0), w.p(b, z0 + 0.3, out), w.p(a, z0 + 0.3, out))
  }
}

/** A box on a wall's face whose sides fall in to a point: a pinnacle on a pier. */
export function spire(k: Kit, mat: string, x: number, y: number, r: number, z0: number, z1: number, tip: number) {
  const sq = (h: number, z: number): V3[] => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]]
  k.parts[mat].loft([sq(r, z0), sq(r, z1), sq(r * 1.25, z1 + 0.15), sq(r * 1.25, z1 + 0.4), sq(r * 0.7, z1 + 0.45)])
  const b = sq(r * 0.7, z1 + 0.45)
  for (let i = 0; i < 4; i++) k.parts[mat].tri(b[i], b[(i + 1) % 4], [x, y, tip])
}

export type Shaft = {
  /** Middles of the double bays along the wall, and each window's offset and width. */
  bays: number[]; off: number; width: number
  /** Foot of the lowest storey, storey height and count; a window's foot and head within its storey. */
  z0: number; pitch: number; n: number; foot: number; head: number
  s0: number; s1: number; top: number
  /** Storeys joined in one panel of the low model. */
  group: number
  /** Bars down a window, as offsets from its middle. */
  bars: number[]
}

/** The office storeys: windows between slim shafts, with a lozenge on every spandrel. */
export function shaftWall(w: Wall, o: Shaft) {
  const k = w.k, cols = o.bays.flatMap((b) => [b - o.off, b + o.off]), h = o.width / 2
  if (!k.detail) {
    w.rect(k.main, o.s0, o.s1, o.z0, o.top)
    for (const s of cols) for (let i = o.n; i > 0; i -= o.group) w.rect('window', s - h, s + h, o.z0 + Math.max(0, i - o.group) * o.pitch + o.foot, o.z0 + (i - 1) * o.pitch + o.head, 0.04)
    return
  }
  const last = o.z0 + (o.n - 1) * o.pitch + o.head
  w.face(o.s0, o.s1, o.z0, o.top, cols.map((s) => ({ s, w: o.width, z0: o.z0 + o.foot, z1: last, depth: 0.35, sheet: 'window' })))
  for (const s of cols) {
    for (const b of o.bars) w.rect('trim', s + b - 0.04, s + b + 0.04, o.z0 + o.foot, last, -0.31)
    for (let i = 0; i + 1 < o.n; i++) {
      const a = o.z0 + i * o.pitch + o.head, b = o.z0 + (i + 1) * o.pitch + o.foot
      w.rect(k.main, s - h, s + h, a, b, -0.1)
      w.level(k.main, s - h, s + h, b, -0.35, -0.1); w.level(k.main, s - h, s + h, a, -0.35, -0.1, false)
      lozenge(w, k.main, s, (a + b) / 2, Math.min(0.42, (b - a) * 0.36), -0.1)
    }
  }
}

export type Crown = { s: number; r: number; off: number; half: number; z0: number; sill: number; spring: number; big: number; top: number; depth: number; eye: number }

/** A great arch over a pair of round-headed windows, with a bull's-eye between their heads. */
export function crownBay(w: Wall, o: Crown, mat = w.k.main) {
  const { detail } = w.k, seg = detail ? 12 : 6, back = -o.depth
  if (detail) {
    archCut(w, mat, o.s, o.r, o.z0, o.big, o.top, 0, back / 2, seg)
    archBand(w, mat, o.s, o.r - 0.35, o.r, o.big, back / 2, seg)
    archCut(w, mat, o.s, o.r - 0.35, o.z0, o.big, 0, back / 2, back, seg)
    for (const e of [-1, 1]) w.rect(mat, o.s + e * (o.r - 0.175) - 0.175, o.s + e * (o.r - 0.175) + 0.175, o.z0, o.big, back / 2)
    archPanel(w, mat, o.s, o.r - 0.35, o.z0, o.big, back, seg)
  } else {
    archCut(w, mat, o.s, o.r, o.z0, o.big, o.top, 0, back, seg, false)
    archPanel(w, mat, o.s, o.r, o.z0, o.big, back, seg)
  }
  for (const e of [-1, 1]) archPanel(w, 'window', o.s + e * o.off, o.half, o.sill, o.spring, back + 0.04, detail ? 8 : 4)
  disc(w, 'window', o.s, o.eye, o.half * 0.5, o.half * 0.5, back + 0.04, detail ? 10 : 6)
}

/** Letters laid on a wall: `at` is the middle of the line at its foot, `h` the capitals' height. */
export function write(w: Wall, mat: string, paths: Pt[][], width: number, s: number, z: number, h: number, d: number, stroke: number, depth: number, flat = true, lines?: number[]) {
  strokes(w.k.parts[mat], paths, { lines, width: stroke, depth, flat, place: (u, v, n) => w.p(s + (u - width / 2) * h, z + v * h, d + n) })
}

// ---- The building

const CX = -22.1, CY = -4
/** Half sizes: shaft, slot in each front, back of the slot; upper stage; base. */
const H = 20.2, Q = 3.4, B = 17.6, U1 = 18, U2 = 16.2, UC = 12.3, P = 20.55
const FLOOR = 3.3, BASE = 11.5, COURSE = 15, BAND = 53.7, LOWER = 66.05, ATTIC = 69.9, UPPER = 86.15, EAVE = 91.9, CROWN = 107.2
const PITCH = (BAND - COURSE) / 10
/** The link to the older tower: its south and north fronts, and the older tower's stepped west wall. */
const LS = -16.5, LN = 17.1, E1 = 28.62, E2 = 31, EJ = -5.7

const xy = (p: [number, number][]): XY[] => p.map(([x, y]) => [x + CX, y + CY])
/** Tower and link in plan, counter-clockwise from the south-west corner. */
const plan = (h: number, q: number, b: number, inset = 0, slots = true): XY[] => xy([
  [-h, -h], ...(slots ? [[-q, -h], [-q, -b], [q, -b], [q, -h]] : []) as XY[], [h, -h], [h, LS + inset], [E1, LS + inset], [E1, EJ], [E2, EJ], [E2, LN - inset], [h, LN - inset],
  [h, h], ...(slots ? [[q, h], [q, b], [-q, b], [-q, h]] : []) as XY[], [-h, h], ...(slots ? [[-h, q], [-b, q], [-b, -q], [-h, -q]] : []) as XY[],
])

/** "Lincoln Financial Group", an old-style serif in capitals and small letters, capital height 1. */
function nameplate() {
  const pen = new Pen(), x = 0.66
  let u = 0
  const add = (adv: number, draw: (p: Pen) => void) => { const p = new Pen(); draw(p); pen.add(p, u); u += adv }
  const foot = (p: Pen, s: number, v: number, r = 0.1) => p.moveTo([s - r, v]).lineTo([s + r, v])
  const letters: Record<string, () => void> = {
    L: () => add(0.72, (p) => { foot(p, 0.15, 0.97); p.moveTo([0.15, 1]).lineTo([0.15, 0.04]).lineTo([0.58, 0.04]).lineTo([0.62, 0.24]) }),
    F: () => add(0.72, (p) => { foot(p, 0.15, 0.03); p.moveTo([0.15, 0]).lineTo([0.15, 0.96]).lineTo([0.6, 0.96]).lineTo([0.63, 0.78]); p.moveTo([0.15, 0.52]).lineTo([0.5, 0.52]) }),
    G: () => add(0.98, (p) => { p.moveTo([0.8, 0.8]).quadTo([0.68, 0.98], [0.47, 0.97], 4).cubicTo([-0.05, 0.95], [-0.05, 0.03], [0.5, 0.03], 7).quadTo([0.7, 0.03], [0.8, 0.14], 3).lineTo([0.8, 0.44]).lineTo([0.6, 0.44]) }),
    i: () => add(0.32, (p) => { foot(p, 0.15, 0.03); p.moveTo([0.05, x - 0.04]).lineTo([0.15, x]).lineTo([0.15, 0]); p.moveTo([0.15, 0.86]).lineTo([0.15, 0.95]) }),
    l: () => add(0.32, (p) => { foot(p, 0.15, 0.03); p.moveTo([0.05, 0.98]).lineTo([0.15, 1.02]).lineTo([0.15, 0]) }),
    n: () => add(0.64, (p) => { foot(p, 0.15, 0.03); foot(p, 0.5, 0.03); p.moveTo([0.05, x - 0.04]).lineTo([0.15, x]).lineTo([0.15, 0]); p.moveTo([0.15, 0.5]).quadTo([0.5, 0.86], [0.5, 0.42], 5).lineTo([0.5, 0]) }),
    c: () => add(0.54, (p) => p.moveTo([0.47, 0.54]).cubicTo([0.3, 0.76], [0.05, 0.62], [0.05, 0.32], 5).cubicTo([0.05, 0], [0.33, -0.06], [0.48, 0.13], 5)),
    o: () => add(0.63, (p) => p.circle([0.3, 0.33], 0.25, 0.31, 10)),
    a: () => add(0.55, (p) => { p.moveTo([0.09, 0.52]).cubicTo([0.15, 0.7], [0.4, 0.7], [0.4, 0.46], 5).lineTo([0.4, 0.06]).lineTo([0.5, 0.04]); p.moveTo([0.4, 0.38]).cubicTo([0, 0.32], [0, 0], [0.2, 0.03], 5).lineTo([0.4, 0.16]) }),
    r: () => add(0.44, (p) => { foot(p, 0.15, 0.03); p.moveTo([0.05, x - 0.04]).lineTo([0.15, x]).lineTo([0.15, 0]); p.moveTo([0.15, 0.46]).quadTo([0.24, 0.68], [0.4, 0.6], 3) }),
    u: () => add(0.65, (p) => { p.moveTo([0.04, x - 0.03]).lineTo([0.14, x - 0.03]).lineTo([0.14, 0.24]).quadTo([0.16, -0.12], [0.48, 0.14], 5); p.moveTo([0.38, x - 0.03]).lineTo([0.48, x - 0.03]).lineTo([0.48, 0.03]).lineTo([0.58, 0.03]) }),
    p: () => add(0.66, (p) => { foot(p, 0.15, -0.29); p.moveTo([0.05, x - 0.04]).lineTo([0.15, x]).lineTo([0.15, -0.32]); p.moveTo([0.15, 0.48]).cubicTo([0.35, 0.78], [0.6, 0.6], [0.6, 0.34], 5).cubicTo([0.6, 0.02], [0.35, -0.08], [0.15, 0.1], 5) }),
    ' ': () => { u += 0.32 },
  }
  for (const c of 'Lincoln Financial Group') letters[c]()
  return { paths: pen.paths, width: u }
}

/** The lantern's LED display: LFG in squared letters. */
function lfg() {
  const pen = new Pen()
  pen.moveTo([0.08, 1]).lineTo([0.08, 0.08]).lineTo([0.56, 0.08])
  pen.moveTo([0.88, 0]).lineTo([0.88, 0.92]).lineTo([1.4, 0.92]); pen.moveTo([0.88, 0.52]).lineTo([1.28, 0.52])
  pen.moveTo([2.2, 0.92]).lineTo([1.78, 0.92]).lineTo([1.68, 0.8]).lineTo([1.68, 0.2]).lineTo([1.78, 0.08]).lineTo([2.18, 0.08]).lineTo([2.18, 0.46]).lineTo([1.96, 0.46])
  return { paths: pen.paths, width: 2.28 }
}

function build(detail: boolean) {
  const k = new Kit({
    stone: finish('pale-precast', 0xe9e3d6),
    granite: finish('grey-granite', 0xd3d8da, 0.7),
    window: { ...PALETTE.window, color: 0x4f6479 },
    copper: finish('green-roof', 0x9ab9b0, 0.7),
    panel: finish('display-panel', 0x4a4f57),
    neon: finish('neon-lfg', 0xe58a4a),
    ...(detail ? { trim: finish('cream-frames', 0xf3efe2), entrance: PALETTE.entrance, letters: finish('bronze-letters', 0x54524e), roof: finish('white-roof', 0xd8dbda), rail: finish('grey-railing', 0x87928f) } : {}),
  }, 'stone', detail)
  const deck = detail ? 'roof' : 'granite', leaf = detail ? 'entrance' : 'window'

  const body = k.ring(xy([[-H, -H], [H, -H], [H, H], [-H, H]])) // south, east, north, west
  const fronts = [body[0], body[2], body[3]]
  const lower = [7.9, 15.9]

  // ---- Shaft and lower arches
  for (const w of fronts) {
    const m = w.L / 2
    for (const [side, a, b] of [[-1, 0, m - Q], [1, m + Q, w.L]]) {
      const bays = lower.map((c) => m + side * c)
      // The storey between the base and the first course, then ten alike.
      shaftWall(w, { bays, off: 1.58, width: 2.3, z0: BASE, pitch: COURSE - BASE, n: 1, foot: 0.35, head: 2.45, s0: a, s1: b, top: COURSE, group: 1, bars: [-0.72, 0.72] })
      shaftWall(w, { bays, off: 1.58, width: 2.3, z0: COURSE, pitch: PITCH, n: 10, foot: 0.35, head: 2.5, s0: a, s1: b, top: BAND, group: 2, bars: [-0.72, 0.72] })
      const zc = 63.55, r = 3.5
      let at = a
      for (const c of [...bays].sort((p, q) => p - q)) {
        w.rect('stone', at, c - r, BAND, zc); at = c + r
        crownBay(w, { s: c, r, off: 1.6, half: 1.1, z0: BAND, sill: BAND + 0.4, spring: 58.7, big: 59, top: zc, depth: 0.5, eye: 61.15 })
        if (detail) for (const z of [55.9, 57.7]) for (const e of [-1.6, 1.6]) w.rect('trim', c + e - 1.1, c + e + 1.1, z, z + 0.09, -0.43)
      }
      w.rect('stone', at, b, BAND, zc); w.rect('stone', a, b, zc, 64.5)
      // Piers between the double bays, and slim shafts between the windows.
      const mid = m + side * 11.9, edge = m + side * 4.05, corner = m + side * 19.7
      for (const s of detail ? [mid, edge] : [mid]) w.block('stone', s - 0.42, s + 0.42, BASE, BAND, 0, 0.22)
      w.block('stone', corner - 0.5, corner + 0.5, BASE, BAND, 0, 0.12)
      if (detail) for (const c of bays) for (const o of [-3.05, 0, 3.05]) { rib(w, 'stone', c + o, 0.24, BASE, BAND, 0, 0.26); rib(w, 'stone', c + o * 0.98, 0.18, BAND, 58.9, o ? -0.25 : -0.5, 0.24) }
      if (detail) corbels(w, 'stone', a, b, zc, 64.6, 0.6, 1.05)
    }
    // The glass slot in the middle runs up into the upper stage.
    const s = w.out(B - H)
    w.cross('stone', m - Q, BASE, LOWER, B - H, 0, true); w.cross('stone', m + Q, BASE, LOWER, B - H, 0, false)
    s.rect('window', m - Q, m + Q, BASE + 2, ATTIC - 0.75)
    s.rect('stone', m - Q, m + Q, BASE, BASE + 2, 0.02)
    s.block('stone', m - 0.5, m + 0.5, BASE + 2, 79.4, 0, 0.28)
    for (const e of [-1, 1]) s.block('stone', m + e * 3 - 0.4, m + e * 3 + 0.4, BASE + 2, 79.4, 0, 0.28)
    if (detail) {
      for (let z = COURSE + PITCH / 2; z < ATTIC - 1; z += PITCH / 2) for (const e of [-1, 1]) s.rect('trim', m + e * 1.55 - 1.05, m + e * 1.55 + 1.05, z, z + 0.1, 0.05)
      for (const e of [-1, 1]) s.rect('trim', m + e * 2.0 - 0.04, m + e * 2.0 + 0.04, COURSE, ATTIC - 0.75, 0.05)
    }
  }
  // East side: only the corners show beside the link.
  body[1].rect('stone', 0, H + LS, 0, 64.5); body[1].rect('stone', H + LN, 2 * H, 0, 64.5)

  // ---- Link to the older tower: glass bays between slim piers
  const link = [k.wall([H + CX, LS + CY], [E1 + CX, LS + CY]), k.wall([E2 + CX, LN + CY], [H + CX, LN + CY])]
  for (const w of link) {
    w.rect('window', 0, w.L, COURSE, 64.5); w.rect('stone', 0, w.L, BASE, COURSE)
    for (const s of [0.4, w.L * 0.38, w.L * 0.69, w.L - 0.25]) w.block('stone', s - 0.4, Math.min(w.L, s + 0.4), COURSE, 64.5, 0, 0.3)
    for (const s of [w.L * 0.21, w.L * 0.54, w.L * 0.84]) w.rect('window', s - 0.75, s + 0.75, BASE + 0.4, BASE + 2.5, 0.04)
    if (detail) {
      for (let z = COURSE + PITCH / 2; z < 64; z += PITCH / 2) w.rect('trim', 0, w.L, z, z + 0.1, 0.05)
      corbels(w, 'stone', 0, w.L, 63.55, 64.6, 0.6, 1.05)
    }
  }
  // Its east wall, against the older tower, shows only above that one's cornice.
  for (const [x, a, b] of [[E1, LS, EJ], [E2, EJ, LN]]) {
    const w = k.wall([x + CX, a + CY], [x + CX, b + CY])
    w.rect('granite', 0, b - a, 0, 9.5); w.rect('stone', 0, b - a, 9.5, 66.1) // granite where the tower's base meets it
  }
  const step = k.wall([E1 + CX, EJ + CY], [E2 + CX, EJ + CY])
  step.rect('granite', 0, E2 - E1, 0, 9.5); step.rect('stone', 0, E2 - E1, 9.5, 66.1)

  // ---- Courses, lower cornice, attic: each breaks off at the glass slots
  const runs = (ring: XY[]) => {
    const walls = k.ring(ring), out: Wall[][] = []
    const slot = (w: Wall) => Math.abs(w.L - 2 * Q) < 0.3 && Math.hypot((w.a[0] + w.b[0]) / 2 - CX, (w.a[1] + w.b[1]) / 2 - CY) < B + 0.1
    const from = walls.findIndex(slot)
    for (let i = 0; i < walls.length; i++) { const w = walls[(from + i) % walls.length]; if (slot(w)) out.push([]); else out.at(-1)!.push(w) }
    return out
  }
  const course = (rs: Wall[][], prof: number[][]) => { for (const r of rs) r.forEach((_, i) => ledge(k, r, i, prof)) }
  const main = runs(plan(H, Q, B))
  course(main, detail ? [[0, COURSE - 0.55], [0.42, COURSE - 0.3], [0.42, COURSE], [0, COURSE + 0.1]] : [[0, COURSE - 0.4], [0.4, COURSE - 0.2], [0, COURSE + 0.1]])
  // The course under the arches stops at the link.
  const onLink = (w: Wall) => Math.max(w.a[0], w.b[0]) > CX + H + 0.01
  const band = main.flatMap((r) => { const i = r.findIndex(onLink), j = r.findLastIndex(onLink); return i < 0 ? [r] : [r.slice(0, i), r.slice(j + 1)] })
  course(band, detail ? [[0, BAND - 0.65], [0.42, BAND - 0.35], [0.42, BAND], [0, BAND + 0.12]] : [[0, BAND - 0.5], [0.4, BAND - 0.25], [0, BAND + 0.12]])
  course(main, [[0, 64.35], [0.72, 64.6], [0.72, LOWER - 0.12], ...(detail ? [[0.6, LOWER]] : []), [-1.05, LOWER + 0.05]])
  const attic = plan(H - 1, Q + 0.1, B, 1)
  for (const w of runs(attic).flat()) {
    w.rect('stone', 0, w.L, LOWER, ATTIC - 0.15)
    if (w.L > 15 && w.L < 17) {
      const from = Math.hypot(w.a[0] - CX, w.a[1] - CY) > 20, at = (v: number) => (from ? H - 1 - v : v - Q - 0.1)
      for (const v of [6.3, 9.45, 14.3, 17.45]) w.rect('window', at(v) - 1.05, at(v) + 1.05, 66.65, 68.35, 0.04)
      for (const v of detail ? [4.2, 7.9, 11.9, 15.9, 18.7] : [11.9]) w.block('stone', at(v) - 0.32, at(v) + 0.32, LOWER, ATTIC + 0.12, 0, 0.18)
    } else if (onLink(w) && w.L > 8 && Math.abs(w.n[1]) > 0.9) for (const v of [0.2, 0.45, 0.7]) w.rect('window', v * w.L - 0.85, v * w.L + 0.85, 66.65, 68.35, 0.04)
  }
  k.roof(attic, ATTIC, ATTIC - 0.7, 0.4, deck)

  // ---- Upper stage: three great arches a side, notched corners
  const up: XY[] = xy([0, 1, 2, 3].flatMap((i) => ([[-UC, -U1], [UC, -U1], [UC, -U2], [U2, -U2], [U2, -UC]] as XY[]).map(([x, y]): XY => (i === 0 ? [x, y] : i === 1 ? [-y, x] : i === 2 ? [-x, -y] : [y, -x]))))
  k.ring(up).forEach((w, i) => {
    const z0 = ATTIC - 0.75, zc = 83.75, kind = i % 5
    if (kind === 0) {
      const m = w.L / 2, r = 3.45
      let at = 0
      for (const o of [-8, 0, 8]) {
        const mid = o === 0 && i !== 5
        w.rect('stone', at, m + o - r, z0, zc); at = m + o + r
        crownBay(w, { s: m + o, r, off: 1.62, half: 1.05, z0, sill: mid ? z0 : 71.2, spring: 78.6, big: 79.25, top: zc, depth: U1 - B, eye: 81.15 })
        if (detail) for (const z of [72.7, 74.6, 76.5, 78.4]) for (const e of [-1.62, 1.62]) w.rect('trim', m + o + e - 1.05, m + o + e + 1.05, z, z + 0.09, B - U1 + 0.07)
        if (detail) for (const e of [-2.95, 0, 2.95]) if (!mid) rib(w, 'stone', m + o + e, 0.2, z0, 78.9, B - U1, 0.24)
      }
      w.rect('stone', at, w.L, z0, zc)
    } else if (kind === 2 || kind === 3) {
      const s = kind === 2 ? 2.05 : w.L - 2.05
      if (detail) {
        archCut(w, 'stone', s, 1.45, z0, 78.4, zc, 0, -0.3, 10)
        w.rect('stone', 0, s - 1.45, z0, zc); w.rect('stone', s + 1.45, w.L, z0, zc)
        archPanel(w, 'stone', s, 1.45, z0, 78.4, -0.3, 10)
        archPanel(w, 'window', s, 1.1, 71.2, 78.4, -0.26, 8)
        for (const z of [72.7, 74.6, 76.5, 78.4]) w.rect('trim', s - 1.1, s + 1.1, z, z + 0.09, -0.23)
      } else { w.rect('stone', 0, w.L, z0, zc); archPanel(w, 'window', s, 1.1, 71.2, 78.4, 0.04, 4) }
    } else w.rect('stone', 0, w.L, z0, zc)
    w.rect('stone', 0, w.L, zc, 84.6)
    if (detail) corbels(w, 'stone', 0, w.L, zc, 84.75, 0.65, 1.05)
  })
  k.course(up, [[0, 84.5], [0.83, 84.75], [0.83, UPPER - 0.12], [0.7, UPPER], [-0.9, UPPER + 0.05]])
  const parapet = k.inset(up, 0.85)
  k.ring(parapet).forEach((w) => {
    w.rect('stone', 0, w.L, UPPER, 87.35)
    if (detail && w.L > 20) for (let i = 0; i <= 6; i++) { const s = 0.3 + (i * (w.L - 0.6)) / 6; w.block('stone', s - 0.22, s + 0.22, UPPER, 87.75, -0.4, 0.14) }
  })
  k.roof(parapet, 87.5, UPPER + 0.2, 0.4, deck)
  for (const x of [-1, 1]) for (const y of [-1, 1]) spire(k, 'stone', CX + x * 13.3, CY + y * 13.3, 0.62, UPPER, 89.4, 91.8)

  // ---- Pyramid roof and its lantern
  const sq = (h: number) => xy([[-h, -h], [h, -h], [h, h], [-h, h]]), lift = (r: XY[], z: number) => r.map(([x, y]): V3 => [x, y, z])
  const E = 12.2, T = 4.75
  k.parts.stone.loft([lift(sq(11.8), UPPER + 0.2), lift(sq(11.8), EAVE)])
  k.parts.copper.loft([lift(sq(E), EAVE - 0.05), lift(sq(E), EAVE + 0.2), lift(sq(T), CROWN)])
  k.parts.copper.cap(lift(sq(E), EAVE - 0.05), false)
  k.lid(sq(T), CROWN, 'panel')
  if (detail) for (const w of k.ring(sq(E))) {
    // Standing seams, each ending on a hip or at the lantern.
    const rise = CROWN - EAVE - 0.2, l = Math.hypot(rise, E - T), up2 = (E - T) / l, out = rise / l
    for (let i = 1; i < 20; i++) {
      const s = (i * w.L) / 20, t = Math.min(1, Math.min(s, w.L - s) / (E - T)), p = k.parts.copper, h = 0.1
      const at = (e: number, q: number, v: number) => w.p(s + e, EAVE + 0.2 + rise * q + up2 * v, -(E - T) * q + out * v)
      p.quad(at(-0.07, 0, 0), at(0, 0, h), at(0, t, h), at(-0.07, t, 0)); p.quad(at(0, 0, h), at(0.07, 0, 0), at(0.07, t, 0), at(0, t, h))
    }
  }
  const sign = lfg()
  for (const w of k.ring(sq(4.35))) {
    const m = w.L / 2
    w.rect('stone', 0, w.L, CROWN - 0.3, 107.95); w.rect('panel', m - 2.85, m + 2.85, 107.95, 110.6, -0.12)
    w.block('stone', 0, w.L, 110.6, 112.3, -0.5, 0, true)
    for (const e of [-1, 1]) w.block('stone', m + e * 3.3 - 0.45, m + e * 3.3 + 0.45, 107.9, 110.7, -0.5, 0)
    w.behind('stone', 0.5, w.L - 0.5, CROWN, 112.25, -0.5)
    if (detail) for (const e of [-1.9, 0, 1.9]) w.rect('trim', m + e - 0.05, m + e + 0.05, 110.75, 112.2, 0.03)
    write(w, 'neon', sign.paths, sign.width, m, 108.35, 1.85, -0.08, 0.17, 0)
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) spire(k, 'stone', CX + x * 4.2, CY + y * 4.2, 0.68, CROWN - 1.5, 113.1, 115.2)

  // ---- Granite base with arched windows, and the two street doors
  const base = plan(P, Q, B, -1.25, false)
  const text = nameplate()
  k.ring(base).forEach((w) => {
    const m = w.L / 2, front = w.L > 40, r = 2.12
    if (!front) { w.rect('granite', 0, w.L, 0, 9.5); w.rect('stone', 0, w.L, 9.5, BASE - 0.45); return }
    const south = w.n[1] < -0.9, west = w.n[0] < -0.9, door = south || west
    let at = 0
    for (const o of [-15.8, -7.9, 7.9, 15.8]) {
      const s = m + o, d = detail ? -0.8 : -0.5
      // The portal takes the middle of the two street fronts.
      if (door && o === 7.9) { w.rect('granite', at, m - 4.6, 0, 9.5); w.rect('granite', m + 4.6, s - r, 0, 9.5) } else w.rect('granite', at, s - r, 0, 9.5)
      at = s + r
      w.rect('granite', s - r, s + r, 0, 3.85)
      archCut(w, 'granite', s, r, 3.85, 6.9, 9.5, 0, d, detail ? 12 : 8)
      archPanel(w, 'window', s, r, 3.85, 6.9, d, detail ? 12 : 8)
      w.block('stone', s - r, s + r, 5.9, 6.9, d, d + 0.2, true)
      if (detail) {
        for (const e of [-0.72, 0.72]) for (const [a, b] of [[3.85, 5.9], [6.9, 8.85]]) w.block('trim', s + e - 0.1, s + e + 0.1, a, b, d, d + 0.12)
        for (const [a, b] of [[3.85, 4.0], [5.2, 5.35]]) w.rect('trim', s - r, s + r, a, b, d + 0.1)
        for (const e of [-1, 1]) w.rect('trim', s + e * (r - 0.08) - 0.08, s + e * (r - 0.08) + 0.08, 3.85, 6.9, d + 0.08)
        archBand(w, 'trim', s, r - 0.16, r, 6.9, d + 0.08, 12)
      }
    }
    w.rect('granite', at, w.L, 0, 9.5); w.rect('stone', 0, w.L, 9.5, BASE - 0.45)
    if (!door) return

    // The portal: an arch between two round columns under a gable.
    const f = w.out(0.35), R = 2.5, spring = 6.9, back = detail ? -2.6 : -1.2
    f.rect('stone', m - 4.6, m - R, 0, 12.55); f.rect('stone', m + R, m + 4.6, 0, 12.55); f.rect('stone', m - R, m + R, 0, FLOOR); f.rect('stone', m - R, m + R, 9.5, 12.55)
    archCut(f, 'stone', m, R, FLOOR, spring, 9.5, 0, back, detail ? 12 : 8)
    archPanel(f, 'window', m, R, FLOOR, spring, back, detail ? 12 : 8)
    f.rect(leaf, m - 1.6, m + 1.6, FLOOR, 5.7, back + 0.06)
    for (const e of [-1, 1]) f.cross('stone', m + e * 4.6, 0, 12.55, -0.5, 0, e > 0)
    const g = k.parts.stone, eaves = m + 4, gable: Pt[] = [[2 * m - eaves, 12.55], [eaves, 12.55], [m, 13.9]]
    g.tri(f.p(...gable[0], 0.15), f.p(...gable[1], 0.15), f.p(...gable[2], 0.15))
    g.quad(f.p(...gable[1], 0.15), f.p(...gable[1], -0.75), f.p(...gable[2], -0.75), f.p(...gable[2], 0.15))
    g.quad(f.p(...gable[2], 0.15), f.p(...gable[2], -0.75), f.p(...gable[0], -0.75), f.p(...gable[0], 0.15))
    f.level('stone', gable[0][0], gable[1][0], 12.55, 0, 0.15, false); f.level('stone', m - 4.6, m + 4.6, 12.55, -0.75, 0)
    for (const e of [-1, 1]) {
      const [x, y] = f.p(m + e * 4.95, 0, 0.15), n2 = detail ? 14 : 6
      turned(k, 'stone', x, y, detail ? [[0.7, 0], [0.7, 9.4], [0.82, 9.45], [0.82, 9.75], [0.74, 9.8], [0.74, 10.8], [1.15, 11.3], [1.15, 11.95], [0.5, 12], [0.4, 12.6]] : [[0.7, 0], [0.7, 10.7], [1.15, 11.3], [1.15, 11.95], [0.4, 12]], n2)
      turned(k, 'stone', x, y, detail ? [[0, 12.45], [0.33, 12.6], [0.47, 12.95], [0.33, 13.28], [0, 13.42]] : [[0, 12], [0.45, 12.9], [0, 13.4]], detail ? 12 : 5)
    }
    if (detail) {
      archBand(f, 'trim', m, R, R + 0.45, spring, 0.05, 12)
      f.block('stone', m - 0.35, m + 0.35, 9.0, 10.3, 0, 0.45, true)
      for (const s of [-1.6, 0, 1.6]) f.rect('trim', m + s - 0.05, m + s + 0.05, FLOOR, s ? 8.6 : 9.3, back + 0.1)
      for (const z of [5.7, 7.1]) f.rect('trim', m - R, m + R, z, z + 0.12, back + 0.1)
      // The sunk panel that carries the name.
      f.block('stone', m - 2.7, m + 2.7, 11.95, 12.08, 0, 0.07, true); f.block('stone', m - 2.7, m + 2.7, 10.85, 10.95, 0, 0.07)
      write(f, 'letters', text.paths, text.width, m, 11.28, 3.85 / text.width, 0, 0.15, 0.05)
      disc(f, 'trim', m, 13.1, 0.34, 0.34, 0.18, 12)
    }
  })
  // Closes the foot of the slots and the ledge round the shaft.
  k.lid(base, BASE, 'stone')
  const cornice: number[][] = detail
    ? [[0, 9.45], [0.16, 9.5], [0.16, 9.75], [0.02, 9.8], [0.02, 10.9], [0.3, 11.02], [0.3, 11.2], [0.55, 11.28], [0.55, 11.44], [-0.5, BASE + 0.05]]
    : [[0, 9.45], [0.12, 9.5], [0.12, 10.95], [0.55, 11.2], [0.55, 11.44], [-0.5, BASE + 0.05]]
  // It breaks off behind the columns of the two portals.
  const parts: Wall[][] = [[]]
  for (const w of k.ring(base)) {
    const at = (v: number): XY => { const [x, y] = w.p(v, 0); return [x, y] }
    if (w.L > 40 && w.n[1] < 0.9) { parts.at(-1)!.push(k.wall(w.a, at(w.L / 2 - 4.7))); parts.push([k.wall(at(w.L / 2 + 4.7), w.b)]) } else parts.at(-1)!.push(w)
  }
  const joined = [parts[1], [...parts[2], ...parts[0]]]
  course(joined, cornice)

  // ---- Raised terrace along Greene Street and Market Street
  const X = -46.6, S = -26.2, W0 = CX - P, S0 = CY - P, NE = 16.55
  const slabs: XY[] = [[X, NE], [X, S], [-2, S], [-2, S0], [W0, S0], [W0, NE]]
  const edge = [k.wall(slabs[0], slabs[1]), k.wall(slabs[1], slabs[2]), k.wall(slabs[2], slabs[3]), k.wall(slabs[5], slabs[0])]
  for (const w of edge) w.rect('granite', 0, w.L, 0, FLOOR)
  k.lid(slabs, FLOOR, deck)
  edge.slice(0, 2).forEach((w, j) => {
    const mid = j === 0 ? NE - CY : CX - X, posts = [0.55, mid - 11.6, mid - 4.6, mid + 4.6, mid + 11.6, w.L - 0.55].filter((s) => s > 0.4 && s < w.L - 0.4)
    for (const s of posts) w.block('stone', s - 0.5, s + 0.5, FLOOR - 0.6, FLOOR + 1.15, -0.9, 0.08)
    for (const s of posts) w.behind('stone', s - 0.5, s + 0.5, FLOOR, FLOOR + 1.15, -0.9)
    // A landing at the portal, with a flight down each way.
    const rest = w.out(2.3)
    rest.rect('granite', mid - 3.6, mid + 3.6, 0, FLOOR); rest.level(deck, mid - 3.6, mid + 3.6, FLOOR, -2.3, 0)
    const steps = detail ? 10 : 3, run2 = 4
    // Each flight ends on its own stretch of pavement; Market Street climbs to the east.
    const fall = (e: number) => (j === 0 ? 2.6 : e < 0 ? 1.6 : 1.05)
    for (const e of [-1, 1]) for (let i = 0; i < steps; i++) {
      const a = mid + e * (3.6 + (i * run2) / steps), b = mid + e * (3.6 + ((i + 1) * run2) / steps), z = FLOOR - ((i + 1) * fall(e)) / (steps + 1), hi = FLOOR - (i * fall(e)) / (steps + 1), [p, q] = [Math.min(a, b), Math.max(a, b)]
      rest.rect('granite', p, q, 0, z); rest.level('granite', p, q, z, -2.3, 0); rest.cross('granite', a, z, hi, -2.3, 0, e > 0)
      if (i === steps - 1) rest.cross('granite', b, 0, z, -2.3, 0, e > 0)
    }
    if (detail) {
      const bar = (line: Wall, a: number, b: number, za: number, zb: number) => {
        const p = k.parts.rail
        for (const h of [0.12, 1.0]) for (const [d, t] of [[0, 1], [-0.08, -1]]) {
          const q = [line.p(a, za + h, d), line.p(b, zb + h, d), line.p(b, zb + h + 0.09, d), line.p(a, za + h + 0.09, d)] as const
          if (t > 0) p.quad(q[0], q[1], q[2], q[3]); else p.quad(q[3], q[2], q[1], q[0])
        }
        const c = Math.max(1, Math.round((b - a) / 1.3))
        for (let i = 0; i <= c; i++) { const s = a + ((b - a) * i) / c, z = za + ((zb - za) * i) / c; line.rect('rail', s - 0.05, s + 0.05, z, z + 1.05, 0.01); line.behind('rail', s - 0.05, s + 0.05, z, z + 1.05, -0.09) }
      }
      const rail = w.out(-0.35)
      for (let i = 0; i + 1 < posts.length; i++) { const a = posts[i] + 0.5, b = posts[i + 1] - 0.5; if (b < mid - 3 || a > mid + 3) bar(rail, a, b, FLOOR, FLOOR) }
      const o = rest.out(-0.1)
      bar(o, mid - 3.6, mid + 3.6, FLOOR, FLOOR); bar(o, mid - 7.6, mid - 3.6, FLOOR - fall(-1), FLOOR); bar(o, mid + 3.6, mid + 7.6, FLOOR, FLOOR - fall(1))
    }
  })
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-lincoln-financial', `gso-lincoln-financial${detail ? '.detail' : ''}.glb`, CX, CY)
}
