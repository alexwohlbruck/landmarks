/**
 * Guilford Building (built as the Greensboro Bank and Trust Company
 * Building), 301 South Elm Street, Greensboro, North Carolina. Charles C.
 * Hartmann, 1926-27. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-guilford-building.ts
 *
 * Writes the low and the detail model. Frame: x along February One Place, y
 * along Elm Street (bearing 2.75), metres about the middle of OSM
 * way/208194317. Heights are above the lowest ground under the building, its
 * north-east corner (250.15 m); the Elm Street pavement is 1.9 higher.
 *
 * HEIGHTS (no lidar covers Greensboro).
 *   OSM says 14 levels. No published height from an open source was found.
 *   counted in five photos: three storeys in the base and ten above, so 13; the
 *     pierced attic behind the crown makes the fourteenth.
 *   camera fit, three photos solved together with the OSM outline (residuals
 *     mostly under 3 px of 2000): name band 13.6 to 14.8 +/- 0.4, foot of the
 *     crown 46.1 +/- 0.6, lip 48.2, parapet of the south-west block 52.2 +/-
 *     0.7, stair house 55.6 +/- 0.8, which is 53.7 above Elm Street. Flagpole
 *     tip 64.1 +/- 1.
 * PLAN: OSM for the outline; the fit and NC OneMap orthophotos of 2012-15 and
 *   2016-19 for the light well over the south side, the two roof houses and
 *   the plant. Windows and bays from the fit, +/- 0.2 m.
 * ESTIMATED: the east wall (no photo; plain brick with the quoin at its north
 *   corner, as the aerials show the crown turning it by about 2.5 m); the two
 *   western pairs of windows in the light well, hidden in the only photo; the
 *   shopfronts at the east end of the north side, partly hidden by cars.
 * LEFT OUT: aerials, dish and the cabinets on the south wall; the glazed
 *   drive-in office in the car park (a separate structure in another lot);
 *   street trees, lamps and signals; tenants' signs and the smaller awning
 *   words; the shields' carving (drawn as plain shields).
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: the name cut
 * in the band on both streets, in Roman capitals with thick and thin strokes,
 * and THE GUILFORD BUILDING on the awning over the door. Both are half a metre
 * high or less, too small for the low model.
 * NIGHT: no night photo was found, so only windows, doors and the two wall
 * lanterns at the entrance are lit.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0 (2 Sept 2019): Greensboro_Bank_and_Trust_Company_
 *     Building,_Greensboro,_NC_(...).jpg: 48992679263, 48993222901,
 *     48993412507, 48993419422, 48993421692
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, ledge, type Wall, type XY } from './dur-hill-building'
import { disc, write } from './gso-lincoln-financial'
import { Pen, type Pt } from './lettering'
import { FLOODLIGHT, PALETTE, finish } from './palette'

const G = 0.45
const W = -22.88, E = 22.86, S = -11.62, N = 11.51
/** The light well: its west side, the step in it, its north wall and the step's south wall. */
const X1 = -7.3, X2 = 12.3, Y1 = -2.43, Y2 = -4.7
/** The base stops short of the south-east corner. */
const EB = 20.36
const BAND = 14.08, FOOT = 15.35, LEDGE = 46.55, LIP = 48.7, TOP = 49.5, LOW = 15.96, WELL = 49.8, BLOCK = 52.65, STAIR = 56.08
/** Window heads of the ten upper storeys; every window is 1.8 high. */
const HEAD = [17.2, ...Array.from({ length: 9 }, (_, i) => 20.2 + 3.23 * i)], TALL = 1.8
const STEP = 4.97, PAIR = 0.96

/** Roman capitals, height 1, as thick and thin strokes with serifs. */
function roman(text: string) {
  const thick = new Pen(), thin = new Pen()
  type Draw = (k: Pen, t: Pen) => void
  const ser = (t: Pen, s: number, v: number, r = 0.11) => t.moveTo([s - r, v]).lineTo([s + r, v])
  const g: Record<string, [number, Draw]> = {
    G: [0.92, (k, t) => { t.moveTo([0.76, 0.8]).quadTo([0.62, 0.99], [0.44, 0.98], 3); k.moveTo([0.44, 0.97]).cubicTo([-0.02, 0.92], [-0.02, 0.08], [0.44, 0.03], 6); t.moveTo([0.44, 0.02]).quadTo([0.64, 0.01], [0.76, 0.1], 2); k.moveTo([0.74, 0.08]).lineTo([0.74, 0.42]); ser(t, 0.74, 0.43) }],
    R: [0.78, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); ser(t, 0.14, 0.02); t.moveTo([0.04, 0.98]).lineTo([0.36, 0.97]); k.moveTo([0.36, 0.97]).cubicTo([0.6, 0.92], [0.6, 0.55], [0.36, 0.5], 4); t.moveTo([0.36, 0.5]).lineTo([0.14, 0.5]); k.moveTo([0.34, 0.5]).lineTo([0.7, 0.03]) }],
    E: [0.68, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); t.moveTo([0.04, 0.97]).lineTo([0.54, 0.97]).lineTo([0.55, 0.84]); t.moveTo([0.14, 0.52]).lineTo([0.44, 0.52]); t.moveTo([0.04, 0.03]).lineTo([0.56, 0.03]).lineTo([0.58, 0.17]) }],
    N: [0.88, (k, t) => { t.moveTo([0.16, 0]).lineTo([0.16, 0.97]); ser(t, 0.16, 0.02); k.moveTo([0.1, 0.98]).lineTo([0.72, 0.03]); t.moveTo([0.72, 0]).lineTo([0.72, 0.98]); ser(t, 0.72, 0.98) }],
    S: [0.64, (k, t) => { t.moveTo([0.48, 0.8]).quadTo([0.42, 0.97], [0.28, 0.98], 2); k.moveTo([0.28, 0.97]).cubicTo([0.02, 0.94], [0.04, 0.66], [0.28, 0.54], 3).cubicTo([0.6, 0.4], [0.56, 0.06], [0.3, 0.03], 3); t.moveTo([0.3, 0.02]).quadTo([0.12, 0.02], [0.06, 0.2], 2) }],
    B: [0.74, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); t.moveTo([0.04, 0.97]).lineTo([0.34, 0.97]); k.moveTo([0.34, 0.97]).cubicTo([0.56, 0.92], [0.56, 0.58], [0.34, 0.53], 4); t.moveTo([0.14, 0.53]).lineTo([0.34, 0.53]); k.moveTo([0.34, 0.53]).cubicTo([0.64, 0.48], [0.64, 0.06], [0.34, 0.03], 4); t.moveTo([0.34, 0.03]).lineTo([0.04, 0.03]) }],
    O: [0.98, (k, t) => { k.moveTo([0.4, 0.98]).cubicTo([-0.04, 0.9], [-0.04, 0.1], [0.4, 0.02], 6); t.moveTo([0.4, 0.98]).lineTo([0.5, 0.98]); k.moveTo([0.5, 0.02]).cubicTo([0.94, 0.1], [0.94, 0.9], [0.5, 0.98], 6); t.moveTo([0.4, 0.02]).lineTo([0.5, 0.02]) }],
    A: [0.86, (k, t) => { t.moveTo([0.1, 0.02]).lineTo([0.4, 0.98]); k.moveTo([0.38, 1]).lineTo([0.72, 0]); t.moveTo([0.2, 0.34]).lineTo([0.58, 0.34]); ser(t, 0.1, 0.02); ser(t, 0.72, 0.02) }],
    K: [0.8, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); ser(t, 0.14, 0.98); ser(t, 0.14, 0.02); t.moveTo([0.14, 0.42]).lineTo([0.6, 0.97]); ser(t, 0.6, 0.98); k.moveTo([0.3, 0.58]).lineTo([0.72, 0.02]) }],
    D: [0.88, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); t.moveTo([0.04, 0.97]).lineTo([0.34, 0.97]); k.moveTo([0.34, 0.97]).cubicTo([0.84, 0.88], [0.84, 0.12], [0.34, 0.03], 6); t.moveTo([0.34, 0.03]).lineTo([0.04, 0.03]) }],
    T: [0.72, (k, t) => { k.moveTo([0.32, 0]).lineTo([0.32, 0.97]); ser(t, 0.32, 0.02); t.moveTo([0.02, 0.82]).lineTo([0.04, 0.97]).lineTo([0.6, 0.97]).lineTo([0.62, 0.82]) }],
    U: [0.84, (k, t) => { ser(t, 0.14, 0.98); k.moveTo([0.14, 0.98]).lineTo([0.14, 0.3]).quadTo([0.16, 0.02], [0.4, 0.02], 4); t.moveTo([0.4, 0.02]).quadTo([0.64, 0.02], [0.66, 0.3], 3).lineTo([0.66, 0.98]); ser(t, 0.66, 0.98) }],
    C: [0.86, (k, t) => { t.moveTo([0.74, 0.78]).quadTo([0.62, 0.99], [0.44, 0.98], 3); k.moveTo([0.44, 0.97]).cubicTo([-0.02, 0.92], [-0.02, 0.08], [0.44, 0.03], 6); t.moveTo([0.44, 0.02]).quadTo([0.64, 0.02], [0.75, 0.22], 3) }],
    M: [1.02, (k, t) => { t.moveTo([0.1, 0.02]).lineTo([0.2, 0.98]); ser(t, 0.1, 0.02); k.moveTo([0.2, 1]).lineTo([0.48, 0.06]); t.moveTo([0.48, 0.04]).lineTo([0.76, 0.98]); k.moveTo([0.76, 1]).lineTo([0.86, 0]); ser(t, 0.86, 0.02) }],
    P: [0.7, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); ser(t, 0.14, 0.02); t.moveTo([0.04, 0.97]).lineTo([0.36, 0.97]); k.moveTo([0.36, 0.97]).cubicTo([0.62, 0.92], [0.62, 0.5], [0.36, 0.45], 4); t.moveTo([0.36, 0.45]).lineTo([0.14, 0.45]) }],
    Y: [0.78, (k, t) => { k.moveTo([0.06, 0.98]).lineTo([0.36, 0.48]).lineTo([0.36, 0]); t.moveTo([0.36, 0.48]).lineTo([0.66, 0.98]); ser(t, 0.66, 0.98); ser(t, 0.36, 0.02) }],
    H: [0.88, (k, t) => { for (const s of [0.14, 0.7]) { k.moveTo([s, 0]).lineTo([s, 1]); ser(t, s, 0.02); ser(t, s, 0.98) } t.moveTo([0.14, 0.5]).lineTo([0.7, 0.5]) }],
    I: [0.36, (k, t) => { k.moveTo([0.16, 0]).lineTo([0.16, 1]); ser(t, 0.16, 0.02); ser(t, 0.16, 0.98) }],
    L: [0.66, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); ser(t, 0.14, 0.98); t.moveTo([0.04, 0.03]).lineTo([0.54, 0.03]).lineTo([0.56, 0.2]) }],
    F: [0.62, (k, t) => { k.moveTo([0.14, 0]).lineTo([0.14, 1]); ser(t, 0.14, 0.02); t.moveTo([0.04, 0.97]).lineTo([0.52, 0.97]).lineTo([0.53, 0.82]); t.moveTo([0.14, 0.5]).lineTo([0.42, 0.5]) }],
    ' ': [0.62, () => {}],
  }
  let u = 0
  const gap = 0.2
  for (const c of text) { const [adv, draw] = g[c], a = new Pen(), b = new Pen(); draw(a, b); thick.add(a, u); thin.add(b, u); u += adv + gap }
  return { thick: thick.paths, thin: thin.paths, width: u - gap }
}

function build(detail: boolean) {
  const k = new Kit({
    brick: finish('tan-brown-brick', 0xb38e71),
    terra: finish('pale-grey-terra-cotta', 0xdbddd8, 0.75),
    window: { ...PALETTE.window, color: 0x7893aa },
    red: finish('red-paint', 0xbd6450),
    dark: finish('dark-iron', 0x54504d),
    roof: finish('grey-roof', 0x9a9d9c),
    ...(detail ? { party: finish('old-red-brick', 0xba8265), trim: finish('white-sashes', 0xeeeeea), letters: finish('cut-shadow', 0x62625e), shade: finish('carved-grey', 0xb7bab6), entrance: { ...PALETTE.entrance, color: 0x6f7f86 }, lantern: { ...FLOODLIGHT, name: 'neon-lantern' } } : {}),
  }, 'brick', detail)
  const party = detail ? 'party' : 'brick', leaf = detail ? 'entrance' : 'window', sash = detail ? 'trim' : 'window'
  const west = k.wall([W, N], [W, S]), north = k.wall([E, N], [W, N])
  const onW = (y: number) => N - y, onN = (x: number) => E - x
  const pairs = Array.from({ length: 9 }, (_, i) => onN((i - 4) * STEP)), mid = west.L / 2
  const northCols = pairs.flatMap((s) => [s - PAIR, s + PAIR]).sort((a, b) => a - b)
  const westCols = [-7.23, 0, 7.23].flatMap((g) => [-2.22, 0, 2.22].map((o) => mid + g + o))

  // ---- Ten storeys of sash windows in brick
  /** One strip of white sashes behind each column of windows, closed by brick between the storeys. */
  const windows = (w: Wall, cols: number[], width: number, s0: number, s1: number, z0: number, z1: number, heads: number[]) => {
    const h = width / 2, lo = heads[0] - TALL, hi = heads.at(-1)!
    if (!detail) {
      w.rect('brick', s0, s1, z0, z1)
      for (const s of cols) for (let i = heads.length % 2 ? -1 : 0; i < heads.length; i += 2) {
        const a = heads[Math.max(0, i)] - TALL, b = heads[i + 1]
        w.rect('window', s - h, s + h, a, b, 0.04)
        if (i >= 0) w.rect('brick', s - h, s + h, heads[i] + 0.35, heads[i + 1] - TALL - 0.35, 0.07)
      }
      return
    }
    w.rect('brick', s0, s1, z0, lo); w.rect('brick', s0, s1, hi, z1)
    let at = s0
    for (const s of cols) {
      w.rect('brick', at, s - h, lo, hi); at = s + h
      w.cross('brick', s - h, lo, hi, -0.2, 0, true); w.cross('brick', s + h, lo, hi, -0.2, 0, false)
      heads.forEach((t, i) => {
        const b = t - TALL, m = b + 0.86
        w.rect('trim', s - h, s + h, b, t, -0.2)
        w.rect('window', s - h + 0.12, s + h - 0.12, b + 0.12, m - 0.05, -0.17); w.rect('window', s - h + 0.12, s + h - 0.12, m + 0.05, t - 0.1, -0.17)
        w.level('brick', s - h, s + h, t, -0.2, 0, false)
        w.level('terra', s - h, s + h, b, -0.2, 0.06)
        if (i) { w.rect('brick', s - h, s + h, heads[i - 1], b - 0.16); w.rect('terra', s - h - 0.06, s + h + 0.06, b - 0.16, b, 0.06) }
      })
    }
    w.rect('brick', at, s1, lo, hi)
  }
  windows(west, westCols, 1.32, 0, west.L, FOOT, LEDGE, HEAD)
  windows(north, northCols, 1.14, 0, north.L, FOOT, LEDGE, HEAD)
  // The south side: a blank wall on Elm Street, then the light well above the base.
  const block = k.wall([W, S], [X1, S]), side = k.wall([X1, S], [X1, Y1]), well = k.wall([X1, Y1], [X2, Y1]), step = k.wall([X2, Y1], [X2, Y2]), nose = k.wall([X2, Y2], [E, Y2])
  const RX = -18
  block.rect('brick', 0, block.L, 14.49, TOP - 0.1); block.rect('brick', RX - W, block.L, TOP - 0.1, BLOCK)
  side.rect('brick', 0, side.L, LOW - 1, BLOCK)
  const wellCols = [-2, -1, 0, 1].map((i) => 5.24 + i * STEP).flatMap((x) => [x - 0.98 - X1, x + 0.98 - X1]).filter((s) => s > 1)
  windows(well, wellCols, 1.18, 0, well.L, LOW - 1, WELL, HEAD.map((z, i) => (i ? z + 0.15 : z)))
  step.rect('brick', 0, step.L, LOW - 1, WELL)
  const T0 = 17.15 - X2
  nose.rect('brick', 0, T0, LOW - 1, WELL); nose.rect('brick', T0, nose.L, LOW - 1, STAIR)
  for (let i = 1; i < 10; i += 1) nose.rect(sash, 1.45, 2.65, HEAD[i] - 1.9, HEAD[i] + 0.2, 0.03)
  if (detail) for (let i = 1; i < 10; i++) for (const [a, b] of [[-1.78, -0.9], [-0.8, 0.08]]) nose.rect('window', 1.57, 2.53, HEAD[i] + a, HEAD[i] + b, 0.05)
  nose.rect('red', 3.1, 4.9, 18, 45.9, 0.03)
  if (detail) nose.rect('window', 3.7, 4.55, 46.95, 48.2, 0.04)
  const east = k.wall([E, Y2], [E, N])
  east.rect('brick', 0, east.L, 0, LEDGE); east.rect('brick', 0, 7.3, LEDGE, STAIR)
  east.rect('brick', 7.3, east.L - 2.5, LEDGE, TOP)

  // ---- Quoins of terra cotta up the corners
  for (const [w, a, b] of [[west, 0, 0.6], [west, west.L - 0.6, west.L], [north, 0, 0.6], [north, north.L - 0.6, north.L]] as [Wall, number, number][]) w.rect('terra', a, b, FOOT, LEDGE - 0.4, 0.05)
  block.rect('terra', 0, 0.75, 0, TOP, 0.05); east.rect('terra', east.L - 0.6, east.L, 0, TOP, 0.05)

  // ---- Crown: a ledge, a pierced attic between flared brackets, a rolled gutter with palmettes
  type Prof = [number, number][]
  const run = [k.wall([E, N - 2.5], [E, N]), north, west]
  const cap = (w: Wall, s: number, prof: Prof, last: boolean) => {
    for (let j = 0; j + 1 < prof.length; j++) {
      const [d0, z0] = prof[j], [d1, z1] = prof[j + 1]
      if (d1 < 0 || (!d0 && !d1)) continue
      const a = w.p(s, z0, 0), b = w.p(s, z0, d0), c = w.p(s, z1, d1), e = w.p(s, z1, 0)
      if (d0) { if (last) k.parts.terra.tri(a, c, b); else k.parts.terra.tri(a, b, c) }
      if (d1 && z1 > z0) { if (last) k.parts.terra.tri(a, e, c); else k.parts.terra.tri(a, c, e) }
    }
  }
  const course = (walls: Wall[], prof: Prof) => { walls.forEach((_, i) => ledge(k, walls, i, prof, 'terra')); cap(walls[0], 0, prof, false); cap(walls.at(-1)!, walls.at(-1)!.L, prof, true) }
  course(run, detail
    ? [[0, LEDGE - 0.55], [0.12, LEDGE - 0.45], [0.12, LEDGE - 0.3], [0.32, LEDGE - 0.18], [0.32, LEDGE], [0.06, LEDGE + 0.04], [0.06, 47.75], [0.18, 48.25], [0.66, LIP - 0.05], [0.72, LIP], [0.72, LIP + 0.2], [0.9, LIP + 0.32], [0.9, LIP + 0.58], [0.7, TOP], [-0.45, TOP + 0.02]]
    : [[0, LEDGE - 0.45], [0.32, LEDGE - 0.15], [0.06, LEDGE + 0.04], [0.06, 47.75], [0.72, LIP], [0.88, LIP + 0.45], [0.7, TOP], [-0.45, TOP + 0.02]])
  for (const [w, cols] of [[west, westCols], [north, northCols]] as [Wall, number[]][]) {
    const c = [...cols].sort((a, b) => a - b), at = [0.5, ...c.slice(1).map((s, i) => (s + c[i]) / 2), w.L - 0.5]
    for (const s of c) {
      w.rect('dark', s - 0.6, s + 0.6, 46.75, 47.65, 0.08)
      if (!detail) continue
      // White lattice: an upright and a cross in each opening.
      const bar = (a: Pt, b: Pt, h: number) => k.parts.terra.quad(w.p(a[0], a[1] - h, 0.11), w.p(b[0], b[1] - h, 0.11), w.p(b[0], b[1] + h, 0.11), w.p(a[0], a[1] + h, 0.11))
      bar([s - 0.6, 46.82], [s + 0.6, 47.58], 0.07); bar([s - 0.6, 47.58], [s + 0.6, 46.82], 0.07); w.rect('terra', s - 0.05, s + 0.05, 46.75, 47.65, 0.115)
    }
    for (const [i, s] of at.entries()) {
      const face: Pt[] = detail ? [[0.24, LEDGE], [0.24, 47.55], [0.36, 48.1], [0.72, LIP + 0.02]] : [[0.26, LEDGE], [0.26, 47.5], [0.72, LIP + 0.02]]
      const p = k.parts.terra
      // Three ribs a bracket in the detail model.
      for (const [a, b] of detail ? [[-0.42, -0.2], [-0.11, 0.11], [0.2, 0.42]] : [[-0.4, 0.4]]) {
        for (let j = 0; j + 1 < face.length; j++) p.quad(w.p(s + a, face[j][1], face[j][0]), w.p(s + b, face[j][1], face[j][0]), w.p(s + b, face[j + 1][1], face[j + 1][0]), w.p(s + a, face[j + 1][1], face[j + 1][0]))
        if (detail ? a < -0.4 : true) for (let j = 1; j + 1 < face.length; j++) p.tri(w.p(s + a, LEDGE, 0.05), w.p(s + a, face[j + 1][1], face[j + 1][0]), w.p(s + a, face[j][1], face[j][0]))
        if (detail ? b > 0.4 : true) for (let j = 1; j + 1 < face.length; j++) p.tri(w.p(s + b, LEDGE, 0.05), w.p(s + b, face[j][1], face[j][0]), w.p(s + b, face[j + 1][1], face[j + 1][0]))
      }
      if (detail) {
        w.rect('terra', s - 0.2, s + 0.2, LEDGE, 47.6, 0.17)
        if (i && i < at.length - 1) { w.block('terra', s - 0.3, s + 0.3, 45.95, LEDGE - 0.2, 0, 0.26, true); w.block('terra', s - 0.13, s + 0.13, 45.65, 45.95, 0, 0.2, true) }
      }
      // Palmettes on the gutter, a small one between each two.
      const leafAt = (c: number, r: number, h: number) => {
        const z = TOP - 0.12, q: Pt[] = detail ? [[c - r, z], [c + r, z], [c + r * 1.05, z + h * 0.45], [c, z + h], [c - r * 1.05, z + h * 0.45]] : [[c - r * 1.2, z], [c + r * 1.2, z], [c, z + h]]
        for (let j = 1; j + 1 < q.length; j++) { p.tri(w.p(...q[0], 0.8), w.p(...q[j], 0.8), w.p(...q[j + 1], 0.8)); p.tri(w.p(...q[0], 0.7), w.p(...q[j + 1], 0.7), w.p(...q[j], 0.7)) }
      }
      if (i && i < at.length - 1) leafAt(s, 0.44, 1.0)
      if (detail && i < at.length - 1) leafAt((s + at[i + 1]) / 2, 0.24, 0.65)
    }
  }
  // Upright leaves on the corners.
  for (const [x, y] of [[W - 0.5, N + 0.5], [W - 0.45, S + 0.45], [E + 0.5, N + 0.5]] as XY[]) {
    const at = (r: number, z: number) => [[x - r, y - r, z], [x + r, y - r, z], [x + r, y + r, z], [x - r, y + r, z]] as [number, number, number][]
    k.parts.terra.loft([at(0.2, TOP), at(0.32, TOP + 0.5), at(0.22, TOP + 1.0), at(0.02, TOP + 1.5)])
  }

  // ---- Roofs, the block over Elm Street, the stair house and the plant in the well
  const deck = 48.4
  const inner: XY[] = [[W + 0.45, S + 0.4], [RX, S + 0.4], [RX, Y1 + 0.4], [X2, Y1 + 0.4], [X2, Y2 + 0.4], [17.17, Y2 + 0.4], [17.17, 2.6], [E - 0.4, 2.6], [E - 0.4, N - 0.45], [W + 0.45, N - 0.45]]
  k.lid(inner, deck, 'roof')
  // Backs of the parapets; those of the south side stand higher.
  const backs = k.ring(inner), tops = [TOP - 0.1, 0, WELL, WELL, WELL, 0, 0, TOP, TOP + 0.02, TOP + 0.02]
  backs.forEach((w, i) => { if (tops[i]) w.behind(i > 6 ? 'terra' : 'brick', 0, w.L, deck, tops[i]) })
  const lip = (a: XY, b: XY, z: number, t = 0.4) => k.wall(a, b).level('terra', 0, Math.hypot(b[0] - a[0], b[1] - a[1]), z, -t, 0)
  lip([W, S], [RX, S], TOP - 0.1); lip([X1, Y1], [X2, Y1], WELL); lip([X2 + 0, Y2], [17.17, Y2], WELL); lip([X2, Y1], [X2, Y2], WELL); lip([E, 2.6], [E, N], TOP)
  const house = (r: XY[], z: number, open: number[]) => { k.ring(r).forEach((w, i) => { if (!open.includes(i)) w.rect('brick', 0, w.L, deck, z) }); k.roof(r, z + 0.02, z - 0.7, 0.35, 'roof', 0.05) }
  house([[RX, S], [X1, S], [X1, Y1], [RX, Y1]], BLOCK, [0, 1]); house([[17.17, Y2], [E, Y2], [E, 2.6], [17.17, 2.6]], STAIR, [0, 1])
  k.box([[-2.6, 3.2], [2.2, 3.2], [2.2, 6.6], [-2.6, 6.6]], deck, deck + 2, 'terra', 'roof')
  {
    // Flagpole behind the crown on Elm Street; two photos agree on its foot and tip.
    const [x, y, r] = [-21.8, 0, 0.09]
    if (detail) k.box([[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]], deck, 64.5, 'dark')
  }
  // Flat roof over the base, with rows of condensers.
  const flat: XY[] = [[X1, S], [EB, S], [EB, Y2], [X2, Y2], [X2, Y1], [X1, Y1]]
  k.lid(flat, LOW - 0.6, 'roof')
  for (const [a, b] of [[flat[0], flat[1]], [flat[1], flat[2]]] as [XY, XY][]) { const w = k.wall(a, b); w.behind('brick', 0, w.L, LOW - 0.6, LOW, -0.35); w.level('brick', 0, w.L, LOW, -0.35, 0) }
  if (detail) for (const [x, n] of [[-5.6, 1], [-4, 2], [-0.8, 2], [2.8, 3], [9.4, 1]]) for (let i = 0; i < n; i++) k.box([[x + i * 1.25, -9.8], [x + i * 1.25 + 1.1, -9.8], [x + i * 1.25 + 1.1, -6.4], [x + i * 1.25, -6.4]], LOW - 0.6, LOW + 1.5, 'trim')
  else k.box([[-5.6, -9.8], [6.4, -9.8], [6.4, -6.4], [-5.6, -6.4]], LOW - 0.6, LOW + 1.4, 'terra')

  // ---- Fire stair: a landing at every storey, flights between, two posts
  {
    const a = 3.05, b = 7.9, d = 1.95, lv = Array.from({ length: 9 }, (_, i) => 44.25 - 3.23 * i), p = k.parts.dark
    for (const [i, z] of lv.entries()) {
      nose.block('dark', a, b, z - 0.14, z, 0, d, true)
      if (detail) for (const h of [0.5, 1.0]) { nose.rect('dark', a, b, z + h - 0.04, z + h + 0.04, d); nose.behind('dark', a, b, z + h - 0.04, z + h + 0.04, d - 0.03) }
      if (i === lv.length - 1) continue
      // A flight, as a sloping slab seen from both sides.
      const s0 = i % 2 ? b - 0.5 : a + 1.9, s1 = i % 2 ? a + 1.9 : b - 0.5, z1 = z - 3.23
      const q = [nose.p(s0, z, 0.9), nose.p(s1, z1, 0.9), nose.p(s1, z1, 1.7), nose.p(s0, z, 1.7)] as const
      p.quad(q[0], q[1], q[2], q[3]); p.quad(q[3], q[2], q[1], q[0])
      const f = [nose.p(s0, z - 0.15, 1.72), nose.p(s1, z1 - 0.15, 1.72), nose.p(s1, z1 + 0.15, 1.72), nose.p(s0, z + 0.15, 1.72)] as const
      if (s1 > s0) p.quad(f[0], f[1], f[2], f[3]); else p.quad(f[1], f[0], f[3], f[2])
    }
    for (const s of [a + 1.55, b - 0.08]) { nose.block('dark', s - 0.08, s + 0.08, LOW - 0.6, 45.3, d - 0.16, d); nose.behind('dark', s - 0.08, s + 0.08, LOW - 0.6, 45.3, d - 0.16) }
  }

  // ---- Base: three storeys of grey terra cotta
  /** A steel window: one sheet with its bars in front. */
  const glazing = (w: Wall, a: number, b: number, z0: number, z1: number, d: number, rows: number[], cols: number[]) => {
    w.rect('window', a, b, z0, z1, d)
    if (!detail) return
    for (const z of [z0 + 0.05, ...rows, z1 - 0.05]) w.rect('trim', a, b, z - 0.05, z + 0.05, d + 0.04)
    for (const s of [a + 0.05, ...cols, b - 0.05]) w.rect('trim', s - 0.05, s + 0.05, z0, z1, d + 0.05)
  }
  const P0 = 9.5, P1 = 10.9, HI = 13.6
  /** A bay two storeys high: glass, red panel, glass, sunk between its piers. */
  const bay = (w: Wall, a: number, b: number, z0: number, thirds: boolean) => {
    const d = detail ? -0.4 : -0.3, c = thirds ? [a + (b - a) * 0.3, a + (b - a) * 0.7] : []
    const n = Math.round((P0 - z0) / 1.02), rows = Array.from({ length: n - 1 }, (_, i) => z0 + ((i + 1) * (P0 - z0)) / n)
    glazing(w, a, b, z0, P0, d, rows, c); glazing(w, a, b, P1, HI, d, [11.8, 12.7], c)
    w.rect('red', a, b, P0, P1, d + 0.08)
    w.cross('terra', a, z0, HI, d, 0, true); w.cross('terra', b, z0, HI, d, 0, false); w.level('terra', a, b, z0, d, 0); w.level('terra', a, b, HI, d, 0, false)
    if (!detail) return
    const xs = thirds ? [a, ...c, b] : [a, b]
    for (let i = 0; i + 1 < xs.length; i++) w.block('red', xs[i] + 0.16, xs[i + 1] - 0.16, P0 + 0.2, P1 - 0.2, d + 0.08, d + 0.14, true)
  }
  // North front, nine equal bays. The two nearest Elm Street and the third have shorter windows.
  north.rect('terra', 0, north.L, HI, FOOT)
  const sill = (i: number) => (i > 5 ? 6.45 : 5.05), ground = (x: number) => 0.55 + (1.85 * (E - x)) / (E - W)
  {
    let at = 0
    ;[...pairs].sort((a, b) => a - b).forEach((s, i) => {
      const x = E - s, z0 = sill(i), base = ground(x) + 0.1, head = i > 5 ? 4.45 : 4.0, h = i > 6 ? 1.6 : 1.1
      north.rect('terra', at, s - 1.5, 0, HI); at = s + 1.5
      bay(north, s - 1.5, s + 1.5, z0, true)
      if (detail && i < 8) for (const e of [s + STEP / 2 - 0.62, s + STEP / 2 + 0.62]) north.rect('shade', e - 0.03, e + 0.03, sill(i) + 0.5, HI - 0.35, 0.012)
      // Shopfront below, over a red stall-riser.
      north.rect('terra', s - 1.5, s + 1.5, head, z0)
      const riser = base + 0.4, d = -0.35
      for (const e of [-1, 1]) if (h < 1.5) north.rect('terra', s + e * (1.5 + h) / 2 - (1.5 - h) / 2, s + e * (1.5 + h) / 2 + (1.5 - h) / 2, 0, head)
      const [a, b] = [s - Math.min(h, 1.5), s + Math.min(h, 1.5)]
      north.rect('red', a, b, 0, riser, d); glazing(north, a, b, riser, head, d, i > 5 ? [] : [head - 0.6], [(a + b) / 2 - 0.35])
      if (detail && i < 6 && i > 1) north.rect(leaf, b - 0.62, b - 0.08, base, 3.35, d + 0.07)
      north.cross('terra', a, 0, head, d, 0, true); north.cross('terra', b, 0, head, d, 0, false); north.level('terra', a, b, head, d, 0, false)
    })
    north.rect('terra', at, north.L, 0, HI)
  }
  // Elm Street: a triple bay either side of the entrance.
  west.rect('terra', 0, west.L, HI, FOOT)
  for (const e of [-1, 1]) {
    const v = (o: number) => mid + e * o, span = (a: number, b: number): [number, number] => (e > 0 ? [v(a), v(b)] : [v(b), v(a)])
    const lights: [number, number][] = [span(4.3, 5.05), span(5.55, 8.55), span(9.1, 9.85)]
    lights.forEach(([a, b], i) => bay(west, a, b, 6.45, i === 1))
    for (const [a, b] of [span(9.85, 11.57), span(8.55, 9.1), span(5.05, 5.55), span(3.35, 4.3)]) west.rect('terra', a, b, 6.45, HI)
    if (detail) for (const o of [10.2, 11.2]) west.rect('shade', v(o) - 0.03, v(o) + 0.03, 6.9, HI - 0.35, 0.012)
    // Shop window under the awning.
    const [a, b] = span(4.6, 9.6), [c, f] = span(9.6, 11.57), [p, q] = span(3.35, 4.6)
    west.rect('terra', c, f, 0, 6.45); west.rect('terra', p, q, 0, 6.45); west.rect('terra', a, b, 4.5, 6.45)
    west.rect('red', a, b, 0, 2.6, -0.35); glazing(west, a, b, 2.6, 4.5, -0.35, [], [1, 2, 3].map((i) => a + ((b - a) * i) / 4))
    west.cross('terra', a, 0, 4.5, -0.35, 0, true); west.cross('terra', b, 0, 4.5, -0.35, 0, false)
  }
  // The entrance, a frame of stone standing forward, with three windows over it.
  {
    const f = west.out(0.4), a = mid - 4.0, b = mid + 4.0, oa = mid - 2.95, ob = mid + 2.95, top = 10.4, lintel = 9.2, d = detail ? -0.75 : -0.5
    f.rect('terra', a, oa, 0, top); f.rect('terra', ob, b, 0, top); f.rect('terra', oa, ob, lintel, top)
    f.cross('terra', a, 0, top, -0.4, 0, false); f.cross('terra', b, 0, top, -0.4, 0, true)
    f.cross('terra', oa, 0, lintel, d, 0, true); f.cross('terra', ob, 0, lintel, d, 0, false); f.level('terra', oa, ob, lintel, d, 0, false)
    glazing(f, oa, ob, 6.2, lintel, d, [7.2, 8.2], [mid - 1, mid + 1])
    f.rect('terra', oa, ob, 4.6, 6.2, d)
    f.rect(leaf, oa + 0.5, ob - 0.5, 0, 4.6, d); f.rect('terra', oa, oa + 0.5, 0, 4.6, d + 0.02); f.rect('terra', ob - 0.5, ob, 0, 4.6, d + 0.02)
    f.block('terra', a - 0.1, b + 0.1, top, top + 0.3, -0.45, 0.18, true)
    west.rect('terra', mid - 3.35, mid + 3.35, 10.4, HI)
    for (const s of [-2.05, 0, 2.05]) {
      if (!detail) { west.rect('window', mid + s - 0.72, mid + s + 0.72, 10.95, 13.45, 0.04); continue }
      west.rect('trim', mid + s - 0.76, mid + s + 0.76, 10.9, 13.5, 0.03)
      for (const [lo, hi] of [[11.0, 12.12], [12.24, 13.4]]) west.rect('window', mid + s - 0.66, mid + s + 0.66, lo, hi, 0.05)
      for (const o of [-0.22, 0.22]) west.rect('trim', mid + s + o - 0.03, mid + s + o + 0.03, 11, 13.4, 0.065)
    }
    if (detail) {
      for (const s of [-1.02, 1.02]) west.block('terra', mid + s - 0.18, mid + s + 0.18, 10.7, 13.6, 0, 0.16)
      // Long scrolls that lean against the three windows.
      for (const e of [-1, 1]) {
        const q: Pt[] = [[2.95, 10.75], [3.55, 10.75], [3.5, 11.2], [3.3, 11.9], [3.2, 12.6], [3.2, 13.3], [2.95, 13.6]], p = k.parts.terra
        for (let j = 1; j + 1 < q.length; j++) { const [m, n] = e > 0 ? [q[j], q[j + 1]] : [q[j + 1], q[j]]; p.tri(west.p(mid + e * q[0][0], q[0][1], 0.3), west.p(mid + e * m[0], m[1], 0.3), west.p(mid + e * n[0], n[1], 0.3)) }
        for (let j = 0; j < q.length; j++) { const m = q[j], n = q[(j + 1) % q.length], [r, t] = e > 0 ? [m, n] : [n, m]; p.quad(west.p(mid + e * r[0], r[1], 0.3), west.p(mid + e * r[0], r[1], 0), west.p(mid + e * t[0], t[1], 0), west.p(mid + e * t[0], t[1], 0.3)) }
        // Its two curls.
        for (const [o, z, r] of [[3.48, 11.12, 0.36], [3.32, 13.42, 0.28]]) { disc(west, 'terra', mid + e * o, z, r, r, 0.36, 10); disc(west, 'shade', mid + e * o, z, r * 0.45, r * 0.45, 0.38, 8) }
        // Joints of the rusticated frame, and a lantern on it.
        for (let z = 3.2; z < 10; z += 0.62) f.rect('shade', mid + e * 3.35 - 0.36, mid + e * 3.35 + 0.36, z, z + 0.05, 0.012)
        const s = mid + e * 3.45
        f.block('dark', s - 0.15, s + 0.15, 5.85, 6.0, 0, 0.34, true); f.block('lantern', s - 0.12, s + 0.12, 5.3, 5.85, 0.04, 0.3, true); f.block('dark', s - 0.1, s + 0.1, 5.12, 5.3, 0, 0.24, true)
      }
      for (let i = 0; i < 8; i++) f.rect('shade', mid - 2.8 + i * 0.8 - 0.025, mid - 2.8 + i * 0.8 + 0.025, 9.65, 10.3, 0.012)
      for (const s of [-1.2, 0, 1.2]) f.rect('trim', mid + s - 0.07, mid + s + 0.07, 1.9, 4.6, d + 0.04)
      f.rect('trim', oa + 0.5, ob - 0.5, 4.15, 4.27, d + 0.05)
    }
  }
  // Moulding under the name band, shields and sunk panels, the name itself.
  const street = [north, west]
  course(street, detail ? [[0, BAND - 0.24], [0.14, BAND - 0.1], [0.14, BAND + 0.02], [0, BAND + 0.08]] : [[0, BAND - 0.22], [0.14, BAND], [0, BAND + 0.08]])
  course(street, detail ? [[0, 15.2], [0.09, 15.26], [0.09, FOOT + 0.02], [0, FOOT + 0.06]] : [[0, 15.2], [0.09, FOOT], [0, FOOT + 0.05]])
  if (detail) {
    const line = roman('GREENSBORO BANK AND TRUST COMPANY')
    const shield = (w: Wall, s: number) => {
      // A carved square with a paler shield on it.
      w.rect('shade', s - 0.55, s + 0.55, 14.24, 15.12, 0.012)
      const q: Pt[] = [[s - 0.32, 15.02], [s - 0.34, 14.62], [s - 0.2, 14.42], [s, 14.32], [s + 0.2, 14.42], [s + 0.34, 14.62], [s + 0.32, 15.02]]
      for (let j = 1; j + 1 < q.length; j++) k.parts.terra.tri(w.p(...q[0], 0.03), w.p(...q[j], 0.03), w.p(...q[j + 1], 0.03))
    }
    for (const [w, from, to] of [[west, onW(8.74), west.L - onW(8.74)], [north, onN(10.36), onN(-10.5)]] as [Wall, number, number][]) {
      const h = 0.52, s = (from + to) / 2, set = (to - from) / (line.width * h)
      // Stretched a little to the measured ends of the line.
      const spread = (paths: Pt[][]) => paths.map((p) => p.map(([u, v]) => [u * set, v] as Pt))
      write(w, 'letters', spread(line.thick), line.width * set, s, 14.44, h, 0, 0.15, 0.015, true, [0.05, 0.95])
      write(w, 'letters', spread(line.thin), line.width * set, s, 14.44, h, 0, 0.09, 0.012, true, [0.02, 0.98])
      for (const e of [from - 0.55, to + 0.55]) { const p = k.parts.letters; p.quad(w.p(e, 14.52, 0.012), w.p(e + 0.08, 14.7, 0.012), w.p(e, 14.88, 0.012), w.p(e - 0.08, 14.7, 0.012)) }
      shield(w, 0.85); shield(w, w.L - 0.85)
    }
    for (const x of [4 * STEP - STEP / 2, 3 * STEP - STEP / 2]) for (const e of [-1, 1]) shield(north, onN(e * x))
  }
  // South party wall of older, redder brick, stepping up where a taller neighbour stood.
  const south = k.wall([W, S], [EB, S])
  south.rect(party, 0, 15.6, 0, 14.49); south.rect(party, X1 - W, south.L, 0, LOW)
  south.rect(party, 7, X1 - W, 14.49, 22.6, detail ? 0.08 : 0.03)
  south.level(party, 7, X1 - W, 22.6, 0, 0.08); south.cross(party, 7, 14.49, 22.6, 0, 0.08, false); south.cross(party, X1 - W, 14.49, 22.6, 0, 0.08, true)
  k.wall([EB, S], [EB, Y2]).rect(party, 0, Y2 - S, 0, LOW)
  nose.rect('brick', EB - X2, nose.L, 0, LOW - 1)

  // ---- Barrel awnings
  /** Quarter-round canvas from s0 to s1; `mitre` runs an end round the corner. */
  const awning = (w: Wall, s0: number, s1: number, zt: number, lip: number, out: number, m0 = false, m1 = false) => {
    const n = detail ? 5 : 2, val = 0.42, q: Pt[] = [[out, lip], [out, lip + val]], h = zt - lip - val
    for (let i = 1; i <= n; i++) { const t = (Math.PI * i) / (2 * n); q.push([out * Math.cos(t), lip + val + h * Math.sin(t)]) }
    const a = (d: number) => s0 - (m0 ? d : 0), b = (d: number) => s1 + (m1 ? d : 0), p = k.parts.red
    for (let i = 0; i + 1 < q.length; i++) { const [d0, z0] = q[i], [d1, z1] = q[i + 1]; p.quad(w.p(a(d0), z0, d0), w.p(b(d0), z0, d0), w.p(b(d1), z1, d1), w.p(a(d1), z1, d1)) }
    p.quad(w.p(s0, lip, 0), w.p(s1, lip, 0), w.p(b(out), lip, out), w.p(a(out), lip, out))
    for (let i = 0; i + 1 < q.length; i++) {
      if (!m0) p.tri(w.p(s0, lip, 0), w.p(s0, q[i + 1][1], q[i + 1][0]), w.p(s0, q[i][1], q[i][0]))
      if (!m1) p.tri(w.p(s1, lip, 0), w.p(s1, q[i][1], q[i][0]), w.p(s1, q[i + 1][1], q[i + 1][0]))
    }
  }
  awning(north, 0.3, onN(-8.35), 5.02, 4.05, 0.85); awning(north, onN(-11.25), north.L, 6.25, 4.5, 1.15, false, true)
  awning(west, 0, mid - 4.05, 6.25, 4.5, 1.15, true); awning(west, mid + 4.05, west.L, 6.25, 4.5, 1.15)
  awning(west.out(0.4), mid - 3.0, mid + 3.0, 6.25, 4.5, 1.15)
  if (detail) {
    const l = roman('THE GUILFORD BUILDING'), h = 5.0 / l.width
    write(west.out(1.55), 'trim', l.thick, l.width, mid, 4.58, h, 0, 0.17, 0.02, true, [0.05, 0.95]); write(west.out(1.55), 'trim', l.thin, l.width, mid, 4.58, h, 0, 0.11, 0.015, true, [0.02, 0.98])
  }
  for (const part of Object.values(k.parts)) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = Math.max(0, part.pos[i] - G)
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-guilford-building', `gso-guilford-building${detail ? '.detail' : ''}.glb`, 0, 0)
}
