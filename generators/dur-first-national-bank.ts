/**
 * First National Bank Building (now the City View Building, home of the
 * Center for Community Self-Help), 123 West Main Street at Corcoran Street,
 * Durham, North Carolina. Milburn, Heister & Company, 1913-15. Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-first-national-bank.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * x runs along Main Street (positive away from Corcoran Street), y towards
 * Main Street (bearing 34.9), z up. z = 0 is the lowest ground, the back of
 * the building; Main Street is G = 1.4 m higher (camera fit, and 1 m to 1.5 m
 * in the USGS 3DEP bare earth).
 *
 * IDENTITY: OSM way/32347983, tagged City View Building, 123 West Main
 *   Street, Milburn and Heister, 1915; the National Register gives that
 *   address, architect and date for the First National Bank and Office
 *   Building, and Open Durham places it on the south-east corner.
 * PLAN: that OSM outline; light court, penthouse and rear block from the NC
 *   OneMap orthophoto, +/- 0.7 m.
 * HEIGHTS (no lidar covers Durham, and no published height was found), above
 *   Main Street: cornice top 30.2, foot of the eighth floor 24.8, belt
 *   cornice 8.7, storey pitch 3.32, each +/- 0.5 m. All are from one camera
 *   fit of seven photos with the OSM corners; the bays it gives are regular
 *   to 0.1 m on both fronts. A rougher check supports its scale to about 6%:
 *   it makes two passers-by in photo 49161389681 1.70 to 1.83 m tall.
 * PUBLISHED, Downtown Durham Historic District (1977),
 *   https://files.nc.gov/ncdcr/nr/DH1692.pdf, and its additional
 *   documentation (2012), https://files.nc.gov/ncdcr/nr/DH1692ad.pdf: eight
 *   storeys, four bays by seven, limestone base with paired and triple
 *   windows, three arched bays on Corcoran Street, blond brick shaft with
 *   rusticated end bays, ornate top storey and cornice, iron canopy.
 * ESTIMATED: penthouse height (3 m, from its shadow), roof level, the court's
 *   floor, the lower windows of the side walls.
 * LEFT PLAIN: the light court and the rear block, which no photo shows closely.
 * LEFT OUT: the terracotta's garlands and scrolls beyond raised frames, bosses
 *   and a serrated crest; the credit union's sign; the fenced yard behind.
 *
 * NIGHT: no openly licensed night photo was found, so only windows glow.
 *
 * PHOTOS (evidence), Warren LeMay, CC0, 2019,
 *   https://commons.wikimedia.org/wiki/File:First_National_Bank_Building,_Durham,_NC_(<n>).jpg
 *   n = 49160908778, 49161389681, 49161435466, 49161438706, 49161624462,
 *   49161625712, 49161673792, 49161674897
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, ledge, type Hole, type Wall, type XY } from './dur-hill-building'
import { PALETTE, finish } from './palette'

const G = 1.4
const W = -9.85, E = 8.35, N = 16.7, S = -13.8
/** Window centres of the two fronts, on the plan's axes. */
const MAIN = [5.76, 1.49, -2.78, -7.05], SIDE = [14.05, 10, 5.94, 1.88, -2.18, -6.24, -10.3]
/** Window heads of storeys 3 to 7; the eighth's is 27. */
const HEADS = [10.45, 13.85, 17.2, 20.5, 23.8].map((z) => z + G), TOP_HEAD = 27 + G
/** The third floor's windows stand straight on the belt cornice. */
const sill = (z: number) => Math.max(z - 2.05, BELT + 0.12)
const BELT = 8.7 + G, ATTIC = 24.8 + G, CORNICE = 27.9 + G, CREST = 30.2 + G, DECK = 28.2 + G

function build(detail: boolean) {
  const k = new Kit({
    brick: finish('buff-brick', 0xe6d9c0),
    stone: PALETTE.stone,
    trim: finish('white-paint', 0xf6f1e6),
    window: PALETTE.window,
    canopy: finish('maroon-iron', 0x8f4a54),
    roof: PALETTE.roof,
  }, 'brick', detail)

  /** Panes in a white frame, filling an opening whose back is `trim`. */
  const sash = (w: Wall, s: number, width: number, z0: number, z1: number, d: number, cols = 2, rail = 0.5) => {
    const e = 0.1
    if (!detail) return w.rect('window', s - width / 2 + e, s + width / 2 - e, z0 + e, z1 - e, d)
    const bar = 0.11, pane = (width - 2 * e - (cols - 1) * bar) / cols, mid = z0 + (z1 - z0) * rail
    for (let i = 0; i < cols; i++) {
      const a = s - width / 2 + e + i * (pane + bar)
      w.rect('window', a, a + pane, z0 + e, mid - 0.04, d); w.rect('window', a, a + pane, mid + 0.04, z1 - e, d)
    }
  }
  const hole = (s: number, w: number, z0: number, z1: number, depth = 0.2): Hole => ({ s, w, z0, z1, depth, sheet: 'trim' })

  // ---- The two street fronts
  const main = k.wall([E, N], [W, N]), side = k.wall([W, N], [W, S])
  const fronts: [Wall, number[]][] = [[main, MAIN.map((u) => E - u)], [side, SIDE.map((v) => N - v)]]
  for (const [w, at] of fronts) {
    // Brick shaft.
    const holes = at.flatMap((s) => HEADS.map((z) => hole(s, 2, sill(z), z)))
    w.face(0, w.L, BELT - 0.2, ATTIC, holes)
    for (const h of holes) sash(w, h.s, h.w, h.z0, h.z1, -0.16)
    // Rusticated end bays: courses of brick standing out, cut by the windows.
    if (detail) for (const [a, b, s] of [[0.32, at[0] + 2.1, at[0]], [at[at.length - 1] - 2.1, w.L - 0.32, at[at.length - 1]]]) {
      for (let z = BELT + 0.12; z < ATTIC - 0.9; z += 0.67) {
        const inWindow = HEADS.some((h) => z + 0.55 > h - 2.1 && z < h)
        for (const [c, d] of inWindow ? [[a, s - 1.06], [s + 1.06, b]] : [[a, b]]) w.block('brick', c, d, z, z + 0.55, 0, 0.1, true)
      }
    }
    if (detail) for (const s of at) {
      for (const z of HEADS.slice(1)) w.block('stone', s - 1.15, s + 1.15, sill(z) - 0.17, sill(z), 0, 0.12, true)
      // The seventh floor's flat arches and keystones.
      w.block('stone', s - 1.3, s + 1.3, HEADS[4], HEADS[4] + 0.42, 0, 0.06, true)
      w.block('stone', s - 0.17, s + 0.17, HEADS[4], HEADS[4] + 0.55, 0, 0.14, true)
    }
    // Eighth floor in pale terracotta.
    const top = w.out(0.05), tops = at.map((s) => hole(s, 2, TOP_HEAD - 1.95, TOP_HEAD, 0.25))
    top.face(0, top.L, ATTIC, CORNICE, tops, 'stone')
    if (w === main) top.cross('stone', 0, ATTIC, CORNICE, -0.05, 0, false); else top.cross('stone', top.L, ATTIC, CORNICE, -0.05, 0, true)
    for (const h of tops) {
      sash(top, h.s, h.w, h.z0, h.z1, -0.21)
      if (detail) {
        top.block('stone', h.s - 1.3, h.s + 1.3, h.z1, h.z1 + 0.3, 0, 0.16, true)
        for (const o of [-1.3, 1]) top.block('stone', h.s + o, h.s + o + 0.3, h.z1 - 0.9, h.z1, 0, 0.16, true)
      }
    }
    const last = at.length - 1
    const piers = [(at[0] - 1.3) / 2, ...at.slice(1).map((s, i) => (s + at[i]) / 2), (at[last] + 1.3 + w.L) / 2]
    piers.forEach((s, i) => {
      const boss = i < 2 || i > last - 1
      if (!detail) return top.block('stone', s - 0.45, s + 0.45, ATTIC + 0.15, CORNICE, 0, 0.12)
      for (const o of boss ? [0] : [-0.36, 0.36]) top.block('stone', s + o - (boss ? 0.36 : 0.26), s + o + (boss ? 0.36 : 0.26), ATTIC + 0.25, CORNICE - 0.35, 0, 0.12)
      if (boss) top.block('stone', s - 0.36, s + 0.36, CORNICE - 0.85, CORNICE - 0.15, 0, 0.3, true)
    })
  }

  // ---- Limestone base
  const o = 0.12
  const bMain = k.wall([E, N + o], [W - o, N + o]), bSide = k.wall([W - o, N + o], [W - o, S])
  const pair = (s: number) => [s - 0.78, s + 0.78]
  const street = (w: Wall, at: number[], plain: number[], foot: number) => {
    const g = plain.flatMap((s) => pair(s).map((p) => hole(p, 1.08, 1.25 + G, 3.68 + G, 0.22)))
    const upper = at.filter((s) => !arched.includes(s) || w === bMain).map((s) => hole(s, 2.55, 4.95 + G, 6.32 + G, 0.22))
    w.face(0, w.L, 0, BELT - 1.6, [...g, ...upper], 'stone')
    for (const h of g) sash(w, h.s, h.w, h.z0, h.z1, -0.18, 1)
    for (const h of upper) sash(w, h.s, h.w, h.z0, h.z1, -0.18, 3)
    if (detail) for (const h of upper) w.block('stone', h.s - 1.15, h.s + 1.15, 4.0 + G, 4.72 + G, 0, 0.06, true)
    if (detail) for (const s of plain) w.block('stone', s - 1.5, s + 1.5, 1.07 + G, 1.25 + G, 0, 0.14, true)
    const last = at.length - 1
    const piers = [0.52, ...at.slice(1).map((s, i) => (s + at[i]) / 2), w.L - 0.55]
    piers.forEach((s, i) => {
      const half = i === 0 || i === last + 1 ? 0.5 : 0.52
      w.block('stone', s - half, s + half, 0, 6.65 + G, 0, 0.2)
      w.block('stone', s - half - 0.08, s + half + (i === last + 1 ? 0.05 : 0.08), 6.65 + G, 7.0 + G, 0, 0.32, true)
      if (detail) w.block('stone', s - half - 0.06, s + half + (i === last + 1 ? 0.05 : 0.06), 0, foot, 0, 0.3)
    })
    // Water table, broken only by the front door.
    if (w === bSide) w.block('stone', 0, w.L, 0, 0.55 + G, 0, 0.1)
    else { w.block('stone', 0, door - 1.35, 0, 0.55 + G, 0, 0.1); w.block('stone', door + 1.35, w.L, 0, 0.55 + G, 0, 0.1) }
  }
  const sAt = SIDE.map((v) => N + o - v), mAt = MAIN.map((u) => E - u), arched = sAt.slice(2, 5), door = mAt[2]
  street(bMain, mAt, mAt.filter((_, i) => i !== 2), 0.5 + G)
  street(bSide, sAt, sAt.filter((s) => !arched.includes(s)), 0.5 + G)
  // Three round-headed banking-hall windows.
  for (const s of arched) {
    const r = 1.05, zc = 5.1 + G, n = detail ? 12 : 8, d = 0.03
    const arc = (q: number, dd: number, i: number) => bSide.p(s - q * Math.cos((Math.PI * i) / n), zc + q * Math.sin((Math.PI * i) / n), dd)
    bSide.rect('trim', s - r - 0.1, s + r + 0.1, 1.25 + G, zc, d)
    sash(bSide, s, 2 * r + 0.1, 1.3 + G, zc - 0.12, d + 0.04)
    for (let i = 0; i < n; i++) {
      k.parts.window.tri(bSide.p(s, zc + 0.02, d + 0.04), arc(r - 0.05, d + 0.04, i + 1), arc(r - 0.05, d + 0.04, i))
      k.parts.trim.quad(arc(r - 0.05, d + 0.04, i), arc(r - 0.05, d + 0.04, i + 1), arc(r + 0.1, d + 0.04, i + 1), arc(r + 0.1, d + 0.04, i))
      k.parts.stone.quad(arc(r + 0.1, 0.13, i), arc(r + 0.1, 0.13, i + 1), arc(r + 0.4, 0.13, i + 1), arc(r + 0.4, 0.13, i))
      k.parts.stone.quad(arc(r + 0.4, 0.13, i), arc(r + 0.4, 0.13, i + 1), arc(r + 0.4, 0, i + 1), arc(r + 0.4, 0, i))
      if (detail) k.parts.stone.quad(arc(r + 0.1, 0, i), arc(r + 0.1, 0, i + 1), arc(r + 0.1, 0.13, i + 1), arc(r + 0.1, 0.13, i))
    }
    bSide.block('stone', s - 0.2, s + 0.2, zc + r - 0.05, zc + r + 0.5, 0, 0.26, true)
    if (detail) bSide.block('stone', s - 1.4, s + 1.4, 1.07 + G, 1.25 + G, 0, 0.14, true)
  }
  // The base's free ends, back to the plain walls.
  bMain.cross('stone', 0, 0, BELT - 1.6, -o, 0, false); bSide.cross('stone', bSide.L, 0, BELT - 1.6, -o, 0, true)
  // Front door: two glazed leaves and a transom under the iron canopy.
  bMain.rect('trim', door - 1.32, door + 1.32, G, 3.6 + G, 0.03)
  for (const c of [-0.62, 0.62]) bMain.rect('window', door + c - 0.54, door + c + 0.54, G + 0.2, 2.45 + G, 0.07)
  bMain.rect('window', door - 1.16, door + 1.16, 2.65 + G, 3.5 + G, 0.07)
  {
    const a = door - 3.15, b = door + 3.15, z = 3.62 + G
    bMain.block('canopy', a, b, z, z + 0.6, 0.12, 2, true)
    // Its cresting: low scallops, rising to an arch in the middle and to the corners.
    const n = detail ? 24 : 8, c = k.parts.canopy
    const rise = (t: number) => 0.14 + 0.42 * Math.max(0, 1 - (Math.abs(t) / 0.55) ** 2) + 0.22 * Math.max(0, Math.abs(t) - 0.8) / 0.2
    const strip = (w: Wall, s0: number, s1: number, at: (t: number) => number, m: number) => {
      for (let i = 0; i < m; i++) {
        const p = s0 + ((s1 - s0) * i) / m, q = s0 + ((s1 - s0) * (i + 1)) / m
        const hp = at(i / m) + (detail && i % 2 ? 0.07 : 0), hq = at((i + 1) / m) + (detail && i % 2 === 0 ? 0.07 : 0)
        c.quad(w.p(p, z + 0.6), w.p(q, z + 0.6), w.p(q, z + 0.6 + hq), w.p(p, z + 0.6 + hp))
        c.quad(w.p(q, z + 0.6), w.p(p, z + 0.6), w.p(p, z + 0.6 + hp), w.p(q, z + 0.6 + hq))
      }
    }
    strip(bMain.out(2), a, b, (t) => rise(2 * t - 1), n)
    const y = N + 0.12
    strip(k.wall([E - a, y], [E - a, y + 2]), 0, 2, (t) => 0.14 + 0.22 * t * t, 4)
    strip(k.wall([E - b, y + 2], [E - b, y]), 0, 2, (t) => 0.14 + 0.22 * (1 - t) ** 2, 4)
    if (detail) bMain.block('canopy', a - 0.08, b + 0.08, z - 0.12, z + 0.08, 0.12, 2.1, true)
  }

  // ---- Courses that run round the two fronts
  const course = (run: Wall[], prof: number[][], mat: string) => {
    run.forEach((_, i) => ledge(k, run, i, prof, mat))
    // Close the two ends, fanned from the wall.
    const zs = prof.map((p) => p[1]), mid = [Math.min(...prof.map((p) => p[0])), (Math.min(...zs) + Math.max(...zs)) / 2]
    const first = run[0], last = run[run.length - 1]
    for (let i = 0; i + 1 < prof.length; i++) {
      const [p, q] = [prof[i], prof[i + 1]]
      k.parts[mat].tri(first.p(0, mid[1], mid[0]), first.p(0, p[1], p[0]), first.p(0, q[1], q[0]), undefined, undefined, undefined, Array(3).fill([-first.u[0], -first.u[1], 0]))
      k.parts[mat].tri(last.p(last.L, mid[1], mid[0]), last.p(last.L, p[1], p[0]), last.p(last.L, q[1], q[0]), undefined, undefined, undefined, Array(3).fill([last.u[0], last.u[1], 0]))
    }
  }
  const run = [main, side]
  const B = BELT - G
  course(run, [[0.12, B - 1.6], [0.2, B - 1.55], [0.2, B - 0.75], [0.3, B - 0.65], [0.3, B - 0.42], [0.86, B - 0.36], [0.92, B - 0.1], [0, B + 0.08]].map(([d, z]) => [d, z + G]), 'stone')
  course(run, [[0.05, ATTIC - 0.32], [0.22, ATTIC - 0.2], [0.22, ATTIC - 0.02], [0.05, ATTIC + 0.12]], 'stone')
  if (detail) for (const w of run) {
    const n = Math.round(w.L / 1.12)
    for (let i = 0; i < n; i++) { const s = ((i + 0.5) * w.L) / n; w.block('stone', s - 0.24, s + 0.24, BELT - 0.72, BELT - 0.4, 0.3, 0.78, true) }
  }
  // Main cornice, returned a metre along the plain side walls.
  const crown = [k.wall([E, N - 0.9], [E, N]), main, side, k.wall([W, S], [W + 0.9, S])]
  course(crown, [[0.05, CORNICE - 0.05], [0.25, CORNICE + 0.12], [0.25, CORNICE + 0.4], [0.78, CORNICE + 1.05], [0.92, CORNICE + 1.1], [0.92, CORNICE + 1.6], [0.78, CORNICE + 1.68], [0.9, CREST - 0.12], [0.75, CREST], [-0.35, CREST], [-0.35, DECK]], 'stone')
  if (detail) for (const w of [main, side]) {
    const n = Math.round(w.L / 0.72)
    for (let i = 0; i < n; i++) {
      const s = ((i + 0.5) * w.L) / n
      // Brackets under the soffit, dentils below them, palmettes on the crest.
      w.block('stone', s - 0.17, s + 0.17, CORNICE + 0.52, CORNICE + 0.98, 0.25, 0.8, true)
      for (const c of [-0.18, 0.18]) w.block('stone', s + c - 0.09, s + c + 0.09, CORNICE + 0.16, CORNICE + 0.36, 0.25, 0.36, true)
      for (const [f, flip] of [[0.72, 1], [0.6, -1]]) k.parts.stone.tri(w.p(s - 0.26 * flip, CREST, f), w.p(s + 0.26 * flip, CREST, f), w.p(s, CREST + 0.26, f))
      k.parts.stone.quad(w.p(s - 0.26, CREST, 0.6), w.p(s - 0.26, CREST, 0.72), w.p(s, CREST + 0.26, 0.72), w.p(s, CREST + 0.26, 0.6))
      k.parts.stone.quad(w.p(s + 0.26, CREST, 0.72), w.p(s + 0.26, CREST, 0.6), w.p(s, CREST + 0.26, 0.6), w.p(s, CREST + 0.26, 0.72))
    }
  }

  // ---- White-painted side and back walls, light court and rear block
  const PAR = 28.9 + G, COURT = 9 + G, X = 2.1, Y0 = -3.7, Y1 = 7.4, RX0 = -4.55, RX1 = 3.85, RY = -18.75
  const plain = (w: Wall, z0: number, at: number[], first: number, width: number) => {
    const holes = at.flatMap((s) => [...HEADS.slice(first), TOP_HEAD].map((z) => hole(s, width, z - 2, z)))
    w.face(0, w.L, z0, PAR, holes, 'trim')
    for (const h of holes) sash(w, h.s, h.w, h.z0, h.z1, -0.16, 1)
  }
  plain(k.wall([W, S], [RX0, S]), 0, [3.55], 0, 1.5)
  plain(k.wall([RX1, S], [E, S]), 0, [], 0, 1)
  k.wall([E, S], [E, N]).rect('trim', 0, Y1 - S, 0, COURT + 1)
  plain(k.wall([E, S], [E, Y0]), COURT + 1, [], 0, 1)
  plain(k.wall([E, Y0], [X, Y0]), COURT, [], 0, 1)
  plain(k.wall([X, Y0], [X, Y1]), COURT, [], 0, 1)
  plain(k.wall([X, Y1], [E, Y1]), COURT, [], 0, 1)
  k.wall([E, Y0], [E, Y1]).behind('trim', 0, Y1 - Y0, COURT, COURT + 1)
  // The three-storey neighbour hides this wall below its roof.
  k.wall([E, Y1], [E, N]).rect('trim', 0, N - Y1, 0, 13 + G)
  plain(k.wall([E, Y1], [E, N]), 13 + G, [1.3, 5.9], 2, 1.35)
  k.lid([[X, Y0], [E, Y0], [E, Y1], [X, Y1]], COURT, 'roof')
  const rear: XY[] = [[RX0, RY], [RX1, RY], [RX1, S], [RX0, S]]
  for (const w of k.ring(rear).filter((_, i) => i !== 2)) w.rect('trim', 0, w.L, 0, PAR - 0.15)
  k.roof(rear, PAR, PAR - 0.6, 0.3, 'roof', 0.15, 'trim')
  // Roof, its parapet low on the plain sides and behind the cornice in front.
  k.roof([[W + 0.1, S], [E, S], [E, Y0], [X, Y0], [X, Y1], [E, Y1], [E, N - 0.1], [W + 0.1, N - 0.1]], PAR + 0.15, DECK, 0.35, 'roof', 0.15, 'trim')
  k.box([[-2.4, 7.6], [4.7, 7.6], [4.7, 12.4], [-2.4, 12.4]], DECK, DECK + 3, 'trim', 'roof')
  if (detail) for (const [x, y] of [[-4.2, 10.2], [-4.4, -8.5], [-7, -10.3], [-1.8, -5.6]]) k.box([[x - 0.6, y - 0.45], [x + 0.6, y - 0.45], [x + 0.6, y + 0.45], [x - 0.6, y + 0.45]], DECK, DECK + 0.8, 'trim')
  return k
}

if (import.meta.main) {
  // The anchor is the outline's centroid: (-0.76, 0.17) in the frame above.
  for (const detail of [false, true]) await build(detail).write('dur-first-national-bank', `dur-first-national-bank${detail ? '.detail' : ''}.glb`, -0.76, 0.17)
}
