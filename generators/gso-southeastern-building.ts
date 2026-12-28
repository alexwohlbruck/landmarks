/**
 * Southeastern Building (built as the American Exchange National Bank), 100
 * North Elm Street, Greensboro, North Carolina. Raleigh James Hughes,
 * 1918-20; east annex 1927. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-southeastern-building.ts
 *
 * Writes the low and the detail model. Frame: x along Market Street, y along
 * Elm Street (bearing 3.65), metres about the middle of OSM way/414240431.
 * Heights are above the lowest ground under the building (253.8 m).
 *
 * ONE BUILDING: the 1927 annex is part of this model. It carries on the same
 * limestone front, courses, cornice and storeys along Market Street, shares
 * the OSM outline and is let as the same apartment house. Only a break in the
 * cornice shows the join.
 *
 * HEIGHTS (no lidar covers Greensboro).
 *   counted in both corner photos: 9 storeys, as published (NC Architects &
 *     Builders; OSM's 8 is wrong).
 *   camera fit, two photos solved together with the OSM outline (residuals
 *     under 3 px of 2000): cornice top 34.2 +/- 0.6, belt 29.5, Greek key
 *     12.3 +/- 0.3, cornice of the base 9.5 +/- 0.2. Emporis gives 31.1 m to
 *     the main roof, under the 1.5 m cornice: they agree to about 2 m.
 * PLAN: OSM for the length and the annex; the fit and NC OneMap orthophotos of
 *   2012-15 and 2016-19 for the west front, which is 16.7 m wide, not the 19.7
 *   of the outline, and for the light wells, roof house and low court.
 *   Windows and bays from the fit, +/- 0.3 m.
 * ESTIMATED: the height of the roof house (4 m) and of the low court (one
 *   base storey); the north and east walls, which no open photo shows, are
 *   left plain. The photos show only the white edge of the east wall.
 * LEFT OUT: the rooftop condensers' pipes, the FDC sign, banner and street
 *   lamps, the letter-sized key pattern (drawn as a band of blocks).
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: the name on
 * the glass over the Elm Street door, detail model only.
 * NIGHT: no night photo was found, so only windows, the door and the lanterns
 * beside it are lit.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0 (2 Sept 2019): Southeastern_Building,_Greensboro,_NC_
 *     (48992702948).jpg, (48993239426).jpg, (48993244331).jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, ledge, type Wall, type XY } from './dur-hill-building'
import { corbels, disc, turned, write } from './gso-lincoln-financial'
import { Pen } from './lettering'
import { FLOODLIGHT, PALETTE, finish } from './palette'

const G = 0.3
const W = -24.3, E = 24.13, S = -16.36, N = 0.33, NB = 19.3
/** Where the main block ends and the annex begins. */
const J0 = 9.3, J1 = 10.4
const ARCH = 7.6, FRIEZE = 8.18, BC = 9.83, KEY = 12.63, BELT = 29.8, TOP = 34.48
/** Heads and sills of storeys 3 to 9. */
const HEAD = [12.05, 15.34, 18.6, 21.9, 25.2, 28.55, 32.35], SILL = HEAD.map((z) => z - 2.05)
/** How far the wall lies behind the fronts of the piers: on Elm Street, on Market Street, beside the side door, in the annex's openings. */
const ELM = 0.9, MARKET = 0.45, SIDE = 0.2, DEEP = 1.2

/** White letters on the door's glass: a bold serif in capitals and small letters, capital height 1. */
function doorText(text: string) {
  const pen = new Pen(), x = 0.66
  let u = 0
  const bowl = (p: Pen, c: number) => p.circle([c, 0.32], 0.2, 0.32, 8)
  const stem = (p: Pen, s: number, top: number, low = 0) => { p.moveTo([s - 0.1, top]).lineTo([s, top]).lineTo([s, low]); p.moveTo([s - 0.1, low]).lineTo([s + 0.1, low]) }
  const g: Record<string, [number, (p: Pen) => void]> = {
    '1': [0.4, (p) => stem(p, 0.16, 0.98)],
    '0': [0.6, (p) => p.circle([0.27, 0.5], 0.21, 0.48, 8)],
    '.': [0.24, (p) => p.moveTo([0.08, 0]).lineTo([0.08, 0.14])],
    N: [0.86, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1]).lineTo([0.68, 0]).lineTo([0.68, 1])],
    E: [0.72, (p) => { p.moveTo([0.6, 0.8]).lineTo([0.6, 0.97]).lineTo([0.12, 0.97]).lineTo([0.12, 0.03]).lineTo([0.62, 0.03]).lineTo([0.62, 0.2]); p.moveTo([0.12, 0.52]).lineTo([0.48, 0.52]) }],
    S: [0.66, (p) => p.moveTo([0.52, 0.8]).cubicTo([0.4, 1.1], [0.06, 1], [0.09, 0.73], 4).cubicTo([0.12, 0.5], [0.54, 0.54], [0.54, 0.27], 4).cubicTo([0.54, -0.08], [0.14, -0.06], [0.07, 0.2], 4)],
    B: [0.72, (p) => { p.moveTo([0.12, 0.03]).lineTo([0.12, 0.97]).lineTo([0.32, 0.97]).cubicTo([0.6, 0.95], [0.6, 0.54], [0.3, 0.53], 4).lineTo([0.12, 0.53]); p.moveTo([0.3, 0.53]).cubicTo([0.68, 0.52], [0.68, 0.03], [0.3, 0.03], 4).lineTo([0.12, 0.03]) }],
    l: [0.32, (p) => stem(p, 0.14, 1)], i: [0.32, (p) => { stem(p, 0.14, x); p.moveTo([0.14, 0.85]).lineTo([0.14, 0.98]) }],
    t: [0.42, (p) => { p.moveTo([0.17, 0.9]).lineTo([0.17, 0.12]).lineTo([0.34, 0.04]); p.moveTo([0.04, x]).lineTo([0.34, x]) }],
    r: [0.46, (p) => { stem(p, 0.14, x); p.moveTo([0.14, 0.45]).lineTo([0.27, 0.64]).lineTo([0.4, 0.58]) }],
    n: [0.66, (p) => { stem(p, 0.14, x); p.moveTo([0.14, 0.48]).quadTo([0.48, 0.86], [0.48, 0.4], 4).lineTo([0.48, 0]) }],
    m: [0.98, (p) => { stem(p, 0.14, x); for (const s of [0.14, 0.47]) p.moveTo([s, 0.48]).quadTo([s + 0.33, 0.86], [s + 0.33, 0.4], 4).lineTo([s + 0.33, 0]) }],
    h: [0.66, (p) => { stem(p, 0.14, 1); p.moveTo([0.14, 0.48]).quadTo([0.48, 0.86], [0.48, 0.4], 4).lineTo([0.48, 0]) }],
    u: [0.66, (p) => { p.moveTo([0.04, x]).lineTo([0.14, x]).lineTo([0.14, 0.22]).quadTo([0.18, -0.12], [0.48, 0.14], 4); p.moveTo([0.48, x]).lineTo([0.48, 0]) }],
    o: [0.58, (p) => bowl(p, 0.27)], e: [0.54, (p) => p.moveTo([0.07, 0.36]).lineTo([0.44, 0.36]).cubicTo([0.42, 0.76], [0.07, 0.74], [0.07, 0.32], 5).cubicTo([0.07, -0.04], [0.36, -0.06], [0.46, 0.14], 4)],
    a: [0.56, (p) => { p.moveTo([0.1, 0.52]).cubicTo([0.16, 0.72], [0.4, 0.7], [0.4, 0.44], 4).lineTo([0.4, 0.03]).lineTo([0.5, 0.03]); p.moveTo([0.4, 0.38]).cubicTo([0, 0.32], [0, 0], [0.2, 0.03], 4).lineTo([0.4, 0.16]) }],
    s: [0.48, (p) => p.moveTo([0.38, 0.52]).cubicTo([0.3, 0.74], [0.04, 0.66], [0.08, 0.46], 3).cubicTo([0.12, 0.3], [0.4, 0.38], [0.38, 0.17], 3).cubicTo([0.34, -0.04], [0.1, -0.02], [0.06, 0.14], 3)],
    d: [0.62, (p) => { bowl(p, 0.26); p.moveTo([0.36, 1]).lineTo([0.47, 1]).lineTo([0.47, 0]) }],
    g: [0.58, (p) => { p.circle([0.26, 0.42], 0.17, 0.23, 8); p.moveTo([0.2, 0.18]).cubicTo([0.1, 0.02], [0.52, 0.12], [0.48, -0.12], 4).cubicTo([0.4, -0.34], [0.02, -0.3], [0.08, -0.1], 4) }],
    ' ': [0.3, () => {}],
  }
  for (const c of text) { const [adv, draw] = g[c], p = new Pen(); draw(p); pen.add(p, u); u += adv }
  return { paths: pen.paths, width: u }
}

function build(detail: boolean) {
  const k = new Kit({
    lime: finish('cream-limestone', 0xe2dac9),
    window: { ...PALETTE.window, color: 0x68808a },
    frame: finish('dark-frames', 0x454b4e),
    plain: finish('white-party-wall', 0xdedbd2),
    roof: finish('white-roof', 0xd6d8d6),
    ...(detail ? { shade: finish('carved-shadow', 0xcbc2b0), entrance: { ...PALETTE.entrance, color: 0x59615f }, letters: PALETTE.trim, lantern: { ...FLOODLIGHT, name: 'neon-lantern' } } : {}),
  }, 'lime', detail)
  const west = k.wall([W, N], [W, S]), south = k.wall([W, S], [E, S])
  const fronts = [west, south]
  const onW = (y: number) => N - y, onS = (x: number) => x - W

  // ---- Office storeys: pairs of windows with sunk panels between the storeys
  type Col = { s: number; w: number; pair: boolean; rows: number[] }
  const all = [0, 1, 2, 3, 4, 5, 6], cols: Col[][] = [[], []]
  for (const y of [-2.55, -4.6, -7.3, -9.32, -12.08, -14.12]) cols[0].push({ s: onW(y), w: 1.2, pair: true, rows: all })
  cols[1].push({ s: onS(-21.25), w: 1.12, pair: false, rows: all })
  for (let i = 0; i < 5; i++) for (const o of [-0.88, 0.88]) cols[1].push({ s: onS(-16.52 + 4.28 * i + o), w: 1.05, pair: true, rows: all })
  for (const x of [5.2, 6.85]) cols[1].push({ s: onS(x), w: 1.05, pair: true, rows: [0, 1, 2, 3, 4, 5] })
  cols[1].push({ s: onS(5.8), w: 1.1, pair: false, rows: [6] }, { s: onS(9.75), w: 1.12, pair: false, rows: all })
  for (let i = 0; i < 4; i++) cols[1].push({ s: onS(14.62 + 2.78 * i), w: 1.1, pair: true, rows: all })
  fronts.forEach((w, f) => {
    if (!detail) {
      w.rect('lime', 0, w.L, BC - 0.4, TOP - 1)
      for (const c of cols[f]) for (const [a, b] of [[0, 0], [1, 1], [2, 3], [4, 5], [6, 6]]) if (c.rows.includes(a)) {
        w.rect('window', c.s - c.w / 2, c.s + c.w / 2, SILL[a], HEAD[b], 0.04)
        if (a !== b) w.rect('lime', c.s - c.w / 2, c.s + c.w / 2, HEAD[a] + 0.25, SILL[b] - 0.25, 0.07)
      }
      return
    }
    // One wall per storey, so that the pair bays of storeys 4 to 8 can sink between their piers.
    const cut = [BC - 0.4, KEY + 0.4, ...HEAD.slice(1, 5).map((h, i) => (h + SILL[i + 2]) / 2), BELT - 0.4, TOP - 1]
    all.forEach((r) => {
      const [z0, z1] = [cut[r], cut[r + 1]], here = cols[f].filter((c) => c.rows.includes(r)).sort((a, b) => a.s - b.s)
      let at = 0
      for (const c of here) {
        const a = c.s - c.w / 2, b = c.s + c.w / 2, h = HEAD[r], s = SILL[r], sunk = c.pair && r > 0 && r < 6
        w.rect('lime', at, a, z0, z1); at = b
        const dl = sunk && r > 1 ? -0.12 : 0, dh = sunk && r < 5 ? -0.12 : 0
        w.rect('lime', a, b, z0, s, dl); w.rect('lime', a, b, h, z1, dh)
        if (dl) { w.cross('lime', a, z0, s, dl, 0, true); w.cross('lime', b, z0, s, dl, 0, false) }
        if (dh) {
          w.cross('lime', a, h, z1, dh, 0, true); w.cross('lime', b, h, z1, dh, 0, false)
          // The sunk panel between two storeys, a shade darker inside its frame.
          w.rect('shade', a + 0.14, b - 0.14, h + 0.36, h + 0.86, dh + 0.015)
          w.block('lime', a, b, h + 1.02, h + 1.12, dh, dh + 0.09, true)
        }
        w.rect('frame', a, b, s, h, -0.16)
        w.cross('lime', a, s, h, -0.16, 0, true); w.cross('lime', b, s, h, -0.16, 0, false)
        w.level('lime', a, b, s, -0.16, dl); w.level('lime', a, b, h, -0.16, dh, false)
        const m = (s + h) / 2
        for (const [lo, hi] of [[s + 0.1, m - 0.04], [m + 0.04, h - 0.09]]) w.rect('window', a + 0.1, b - 0.1, lo, hi, -0.13)
      }
      w.rect('lime', at, w.L, z0, z1)
    })
  })

  // ---- Courses along both fronts, closed at their free ends
  type Prof = [number, number][]
  const cap = (w: Wall, s: number, prof: Prof, last: boolean, mat = 'lime') => {
    for (let j = 0; j + 1 < prof.length; j++) {
      const [d0, z0] = prof[j], [d1, z1] = prof[j + 1]
      if (d1 < 0 || (!d0 && !d1)) continue
      const a = w.p(s, z0, 0), b = w.p(s, z0, d0), c = w.p(s, z1, d1), e = w.p(s, z1, 0)
      if (d0) { if (last) k.parts[mat].tri(a, c, b); else k.parts[mat].tri(a, b, c) }
      if (d1 && z1 > z0) { if (last) k.parts[mat].tri(a, e, c); else k.parts[mat].tri(a, c, e) }
    }
  }
  const course = (run: Wall[], prof: Prof) => { run.forEach((_, i) => ledge(k, run, i, prof)); cap(run[0], 0, prof, false); cap(run.at(-1)!, run.at(-1)!.L, prof, true) }
  course(fronts, detail ? [[0, BC - 0.55], [0.18, BC - 0.5], [0.18, BC - 0.4], [0.42, BC - 0.2], [0.42, BC - 0.04], [0.12, BC + 0.02], [0, BC + 0.2]] : [[0, BC - 0.5], [0.42, BC - 0.15], [0, BC + 0.1]])
  course(fronts, detail ? [[0, KEY - 0.22], [0.14, KEY - 0.06], [0.14, KEY], [0.06, KEY], [0.06, KEY + 0.6], [0, KEY + 0.62]] : [[0, KEY - 0.2], [0.14, KEY], [0, KEY + 0.1]])
  course(fronts, detail ? [[0, BELT - 0.7], [0.12, BELT - 0.62], [0.12, BELT - 0.4], [0.3, BELT - 0.3], [0.34, BELT - 0.04], [0, BELT + 0.04]] : [[0, BELT - 0.6], [0.32, BELT - 0.25], [0, BELT]])
  if (detail) for (const w of fronts) {
    // The Greek key, as blocks.
    const n = Math.round(w.L / 0.75), p = w.L / n
    w.rect('shade', 0, w.L, KEY + 0.12, KEY + 0.48, 0.07)
    for (let i = 0; i < n; i++) { const a = (i + 0.2) * p; w.rect('lime', a, a + 0.6 * p, KEY + (i % 2 ? 0.12 : 0.26), KEY + (i % 2 ? 0.34 : 0.48), 0.085) }
  }
  // Main cornice on modillions; it breaks back between the old block and the annex.
  const crown = (out: number): Prof => detail
    ? [[0, 32.72], [0.12, 32.8], [0.12, 32.95], [0.26, 33.1], [0.26, 33.62], [out - 0.32, 33.66], [out - 0.3, 33.95], [out - 0.18, 34.02], [out, 34.38], [out, TOP], [-0.5, TOP + 0.02]]
    : [[0, 32.75], [0.26, 33.1], [out - 0.32, 33.6], [out, 34.36], [out, TOP], [-0.5, TOP + 0.02]]
  const main = k.wall([W, S], [J0, S]), joint = k.wall([J0, S], [J1, S]), annex = k.wall([J1, S], [E, S])
  course([west, main], crown(1.25)); course([joint], crown(0.92))
  course([annex, k.wall([E, S], [E, S + 0.9])], crown(1.25))
  if (detail) for (const w of [west, main, annex]) corbels(w.out(0.26), 'lime', 0, w.L, 33.3, 33.64, 0.5, 0.92)

  // ---- Base: two-storey order of Doric columns between broad piers
  const back = [west.out(-ELM), south.out(-MARKET)], split = onS(12), order = onS(3.7), side = south.out(-SIDE)
  /** A pier on the front plane; its sides reach back to the wall. */
  const pier = (w: Wall, a: number, b: number) => {
    w.rect('lime', a, b, 0, ARCH)
    const deep = (at: number) => (w === west ? ELM : at < order ? MARKET : at < split ? SIDE : DEEP)
    if (a > 0.01) w.cross('lime', a, 0, ARCH, -deep(a), 0, false)
    if (b < w.L - 0.01) w.cross('lime', b, 0, ARCH, -deep(b), 0, true)
    const s = Math.max(0, a), prof = detail ? [[0, 7.12], [0.1, 7.2], [0.14, 7.45], [0, 7.5]] : [[0, 7.15], [0.13, 7.4], [0, 7.5]]
    for (let j = 0; j + 1 < prof.length; j++) w.k.parts.lime.quad(w.p(s, prof[j][1], prof[j][0]), w.p(b, prof[j][1], prof[j][0]), w.p(b, prof[j + 1][1], prof[j + 1][0]), w.p(s, prof[j + 1][1], prof[j + 1][0]))
    if (detail) w.block('lime', a, b, 0, 1.0, 0, 0.09)
  }
  const column = (w: Wall, s: number) => {
    const [x, y] = w.p(s, 0, -0.85), n = detail ? 12 : 8
    w.block('lime', s - 1.0, s + 1.0, 0, 1.45, -ELM, 0.05)
    turned(k, 'lime', x, y, detail ? [[0.88, 1.4], [0.78, 6.82], [0.82, 6.86], [0.98, 7.08], [0.98, 7.18]] : [[0.88, 1.4], [0.78, 6.75], [1.0, 7.18]], n)
    w.block('lime', s - 1.08, s + 1.08, 7.16, ARCH, -ELM, 0.06, true)
    // Flutes, as darker strips up the shaft.
    if (detail) for (let i = 0; i < 7; i++) {
      const t = (Math.PI * (i + 0.5)) / 7, at = (o: number, r: number, z: number) => w.p(s - r * Math.cos(t + o), z, -0.85 + r * Math.sin(t + o))
      k.parts.shade.quad(at(-0.06, 0.89, 1.5), at(0.06, 0.89, 1.5), at(0.06, 0.79, 6.68), at(-0.06, 0.79, 6.68))
    }
  }
  /** Dark-framed window in the recessed wall, with bars across it at the given heights. */
  const pane = (w: Wall, a: number, b: number, z0: number, z1: number, bars: number[] = [], mid = false) => {
    if (!detail) { w.rect('window', a, b, z0, z1, 0.04); return }
    w.rect('frame', a, b, z0, z1, 0.03)
    const zs = [z0, ...bars, z1], xs = mid ? [a, (a + b) / 2, b] : [a, b]
    for (let i = 0; i + 1 < zs.length; i++) for (let j = 0; j + 1 < xs.length; j++) w.rect('window', xs[j] + 0.07, xs[j + 1] - 0.07, zs[i] + 0.06, zs[i + 1] - 0.06, 0.055)
  }
  /** The moulded panel with bosses between the two storeys of the base. */
  const label = (w: Wall, a: number, b: number) => {
    if (!detail) return
    w.block('lime', a, b, 5.2, 5.38, 0, 0.12, true); w.block('lime', a, b, 4.98, 5.08, 0, 0.07, true)
    w.block('lime', a, b, 4.56, 4.62, 0, 0.05, true)
    const n = Math.max(3, Math.round((b - a) / 0.5)); for (let i = 0; i < n; i++) disc(w, 'shade', a + ((i + 0.5) * (b - a)) / n, 4.8, 0.1, 0.1, 0.02, 6)
  }
  fronts.forEach((w, f) => {
    for (const [from, to, d] of f ? [[0, order, MARKET], [order, split, SIDE], [split, w.L, DEEP]] : [[0, w.L, ELM]]) { w.rect('lime', from, to, 0, ARCH, -d); w.level('lime', from, to, ARCH, -d, 0, false) }
    w.rect('lime', 0, w.L, ARCH, BC - 0.4)
    // Frieze of discs between triglyphs; the annex goes without.
    if (!detail) return
    const end = f ? onS(12) : w.L, n = Math.round(end / 1.18), p = end / n
    w.block('lime', 0, end, FRIEZE - 0.12, FRIEZE, 0, 0.06, true)
    for (let i = 0; i < n; i++) {
      disc(w, 'shade', (i + 0.5) * p, 8.72, 0.34, 0.34, 0.012, 10); disc(w, 'lime', (i + 0.5) * p, 8.76, 0.32, 0.32, 0.03, 10)
      for (const o of [-0.13, 0, 0.13]) if (i) w.rect('shade', i * p + o - 0.03, i * p + o + 0.03, 8.32, 9.18, 0.012)
    }
  })
  // Elm Street: piers on the corners, two columns, the door between them.
  pier(west, 0, onW(-1.7)); pier(west, onW(-14.45), west.L)
  for (const y of [-5.75, -10.4]) column(west, onW(y))
  for (const y of [-3.1, -13.05]) {
    const w = back[0], s = onW(y)
    for (const o of [-0.74, 0.74]) { pane(w, s + o - 0.52, s + o + 0.52, 5.6, 7.35, [6.45]); pane(w, s + o - 0.52, s + o + 0.52, 1.65, 4.17, detail ? [2.7, 3.7] : []) }
    label(w, s - 1.35, s + 1.35)
  }
  {
    const w = back[0], s = onW(-8.05)
    for (const o of [-1, 0, 1]) pane(w, s + o * 0.95 - 0.38, s + o * 0.95 + 0.38, 5.75, 7.35, [6.5])
    w.block('lime', s - 1.75, s + 1.75, 5.25, 5.6, 0, 0.5, true)
    w.block('lime', s - 1.45, s - 1.0, 0.3, 4.5, 0, 0.18); w.block('lime', s + 1.0, s + 1.45, 0.3, 4.5, 0, 0.18); w.block('lime', s - 1.45, s + 1.45, 4.05, 4.5, 0, 0.18, true)
    if (!detail) w.rect('frame', s - 1, s + 1, 0.3, 4.05, 0.04)
    else {
      w.rect('frame', s - 1, s + 1, 0.3, 4.05, 0.03); w.rect('window', s - 0.92, s + 0.92, 2.72, 3.97, 0.06)
      for (const e of [-1, 1]) {
        w.rect('entrance', s + e * 0.47 - 0.4, s + e * 0.47 + 0.4, 0.4, 2.62, 0.06)
        // Scrolled bracket, and a lantern on the wall beside it.
        w.block('lime', s + e * 1.58 - 0.14, s + e * 1.58 + 0.14, 4.25, 5.25, 0, 0.34, true); w.block('lime', s + e * 1.58 - 0.11, s + e * 1.58 + 0.11, 3.95, 4.25, 0, 0.18, true)
        w.block('frame', s + e * 1.75 - 0.1, s + e * 1.75 + 0.1, 2.35, 2.62, 0, 0.16); w.block('lantern', s + e * 1.75 - 0.09, s + e * 1.75 + 0.09, 2.18, 2.35, 0, 0.14, true)
      }
      for (let i = 0; i < 11; i++) w.block('shade', s - 1.3 + i * 0.25, s - 1.2 + i * 0.25, 4.98, 5.18, 0, 0.1, true)
      for (const [t, z] of [['100 N. Elm Street', 3.58], ['Southeastern', 3.2], ['Building', 2.86]] as const) { const l = doorText(t); write(w, 'letters', l.paths, l.width, s, z, Math.min(0.23, 1.68 / l.width), 0.065, 0.14, 0.01) }
    }
  }
  // Market Street: a window bay, five tall lights between four columns, two window bays, the annex's three openings.
  const sb = back[1]
  const piers: [number, number][] = [[W, -22.55], [-19.95, -17.75], [2.75, 4.75], [7.0, 9.05], [10.75, 13.1], [15.4, 16.95], [19.25, 20.8], [23.1, E]]
  for (const [a, b] of piers) pier(south, onS(a), onS(b))
  for (const x of [-14.38, -10.1, -5.82, -1.54]) column(south, onS(x))
  for (const [x, w] of [[-21.25, 1.1], [5.85, 1.05], [9.9, 1.0]]) {
    const s = onS(x), sb = x > 0 ? side : back[1]
    pane(sb, s - w / 2, s + w / 2, 5.6, 7.35, [6.45])
    if (x === 5.85) {
      sb.rect('frame', s - 0.5, s + 0.5, 0.4, 2.7, 0.04)
      if (detail) { sb.block('lime', s - 0.8, s + 0.8, 3.05, 3.2, 0, 0.16, true); sb.block('lime', s - 0.68, s + 0.68, 2.8, 3.05, 0, 0.08) }
    } else pane(sb, s - w / 2, s + w / 2, 1.7, 4.17, detail ? [2.7, 3.7] : [])
    label(sb, s - 0.85, s + 0.85)
  }
  for (let i = 0; i < 5; i++) {
    const s = onS(-16.52 + 4.28 * i), z0 = i ? 1.95 : 0.35, h = 1.03, t = 0.28
    if (!detail) { sb.rect('frame', s - h, s + h, z0, 7.4, 0.03); sb.rect('window', s - h + t, s + h - t, z0 + (i ? t : 0), 7.4 - t, 0.06); continue }
    // Pierced metal border round each light, dotted with paler rosettes.
    sb.rect('frame', s - h, s + h, z0, 7.4, 0.03)
    const lo = z0 + (i ? t : 0.05), hi = 7.4 - t, xs = [s - h + t, s - 0.32, s + 0.32, s + h - t], zs = [lo, ...(i ? [] : [2.3]), 3.6, 5.3, hi]
    for (let a = 0; a < 3; a++) for (let b = 0; b + 1 < zs.length; b++) sb.rect(b === 0 && !i && a === 1 ? 'entrance' : 'window', xs[a] + 0.035, xs[a + 1] - 0.035, zs[b] + 0.035, zs[b + 1] - 0.035, 0.06)
    for (let z = z0 + 0.3; z < 7.2; z += 0.46) for (const e of [-1, 1]) disc(sb, 'shade', s + e * (h - 0.13), z, 0.07, 0.1, 0.045, 4)
    for (let q = -2; q <= 2; q++) disc(sb, 'shade', s + q * 0.36, 7.27, 0.1, 0.07, 0.045, 4)
  }
  {
    const s = onS(14.25)
    const b = south.out(-DEEP)
    b.rect('frame', s - 0.55, s + 0.55, 0.4, 3.1, 0.04)
    if (detail) { b.block('lime', s - 0.85, s + 0.85, 4.0, 4.15, 0, 0.3, true); b.rect('shade', s - 0.55, s + 0.55, 3.2, 3.9, 0.03) }
  }

  // ---- Unseen sides, plain: the light well on the north, the annex's wing and its low court
  const ring: XY[] = [[W, S], [E, S], [E, -4.9], [17.7, -4.9], [17.7, 13], [E, 13], [E, NB], [11.3, NB], [11.3, -5.58], [8.7, -5.58], [8.7, N], [2.7, N], [2.7, -2.4], [-8.6, -2.4], [-8.6, N], [W, N]]
  k.ring(ring).forEach((w, i) => { if (i > 0 && i < 15) w.rect('plain', 0, w.L, 0, TOP - 0.05) })
  const inner = (z: number) => k.roof(ring, TOP + 0.02, z, 0.45, 'roof', 0.1, 'plain')
  inner(TOP - 0.9)
  k.box([[17.7, -4.9], [E, -4.9], [E, 13], [17.7, 13]], 0, BC - 0.6, 'plain', 'roof')
  // Roof house, stepped in plan, and the condensers behind the parapet.
  const R = TOP - 0.9, house: XY[] = [[-18, -4.7], [-13.1, -4.7], [-13.1, -7.3], [-8.6, -7.3], [-8.6, -0.1], [-18, -0.1]]
  k.ring(house).forEach((w) => w.rect('plain', 0, w.L, R, R + 4)); k.roof(house, R + 4.05, R + 3.7, 0.25, 'roof', 0.05, 'plain')
  if (detail) {
    for (let i = 0; i < 9; i++) for (const y of [-5, -8]) { const x = -6 + i * 1.5; k.box([[x, y - 0.45], [x + 0.8, y - 0.45], [x + 0.8, y + 0.45], [x, y + 0.45]], R, R + 0.95, 'shade') }
    for (let i = 0; i < 3; i++) for (const y of [-6, -8.2]) { const x = 13.2 + i * 1.5; k.box([[x, y - 0.45], [x + 0.8, y - 0.45], [x + 0.8, y + 0.45], [x, y + 0.45]], R, R + 0.95, 'shade') }
  }
  // Everything was measured above the map's local zero; the lowest ground here is G above it.
  for (const part of Object.values(k.parts)) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = Math.max(0, part.pos[i] - G)
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-southeastern-building', `gso-southeastern-building${detail ? '.detail' : ''}.glb`, 0, 0)
}
