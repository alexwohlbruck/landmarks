/**
 * Revolution Mill (Revolution Cotton Mills), 1200 Revolution Mill Drive,
 * Greensboro, North Carolina, 1900 with additions of 1904, 1909 and about 1915;
 * offices, homes and restaurants today. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-revolution-mill.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 *
 * IDENTITY: OSM relation/15050452, the joined buildings of the mill, checked
 *   against the National Register nomination and the NC OneMap aerials. Drawn
 *   with them, as parts of the works that OSM does not map as buildings: the
 *   yellow brick REVOLUTION chimney that stands against the south wall, the two
 *   boiler stacks (once joined to the engine room by brick passages, now alone on
 *   the plaza), the filter house and the red water tower (node/12168954445).
 *   NOT drawn, separate buildings that the map keeps: the six-storey 1250
 *   building (way/1125017089), the machine shop (way/1125017071), the carpenter
 *   shop (way/1125017102) and the Mill District tank (node/13378597652).
 * Frame: x along the mill, 12.2 degrees north of east, y across it, z up;
 *   placement bearing 347.8. Numbers are over the terrain grid's zero (218.80 m);
 *   GROUND, the creek bed under the east end, becomes z = 0.
 *
 * PUBLISHED, nomination (Laura A. W. Phillips, 1983), https://files.nc.gov/ncdcr/nr/GF0172.pdf:
 *   the two stacks 125 ft tall; weave shed of 1904 105 x 518 ft and 57 bays; the
 *   weaving addition 130 x 449 ft, 49 bays by 13; carding addition 130 x 542 ft;
 *   main mill 375 x 105 ft, 33 bays; bleachery 105 x 138 ft; storage building
 *   130 x 300 ft, three storeys; 50,000-gallon tank; one segmental-arched window
 *   to a bay on the north and south sides; monitor roofs; the chimney's red
 *   brick lettering. Architect: "Unknown", so nobody is credited.
 * PLAN: OSM, moved up to 5 m at the east end, where the state aerials and the
 *   nomination's lengths (430 m in all) agree against it. Monitors, links, fire
 *   walls, plant and the dark panels on the south-west monitor: aerials.
 * MEASURED, by solving photos 1, 2 and 3 together on the plan and terrain, tied
 *   to the 125 ft stacks (1 to 3 px in 1920): chimney 61 m (+/- 1.5), its
 *   girth and letters; water tower 23 m; eaves of the storage building 18.3, the
 *   bleachery 13.2, the main mill 15.3 (+/- 0.5); rows of windows. The tank as
 *   measured holds 50,000 gallons. The weave sheds' eaves (15.3) are from
 *   their shadows in the latest aerial, calibrated on those (+/- 0.8).
 * PHOTOS (evidence):
 *   1. "Revolution Cotton Mills (Greensboro, North Carolina) 1.jpg", Rhpotter,
 *      CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Revolution_Cotton_Mills_(Greensboro,_North_Carolina)_1.jpg
 *   2. "... 2.jpg", same author and licence, .../File:Revolution_Cotton_Mills_(Greensboro,_North_Carolina)_2.jpg
 *   3. "Revolution Cotton Mills 1.jpg", Upstateherd, 2015, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Revolution_Cotton_Mills_1.jpg
 *   4. "Revolution Cotton Mills.jpg", Upstateherd, 2015, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Revolution_Cotton_Mills.jpg
 *   5. "Revolution Mill, Cone Mills, Greensboro", greensboro365, CC BY 2.0,
 *      https://www.flickr.com/photos/89957600@N07/8304937203/
 *   Aerials: NC OneMap 2012-15, 2016-19 and latest, "free and unrestricted use".
 *
 * SIGN: REVOLUTION in the chimney's red brick, slab-serif letters traced from
 *   photo 1, facing west (its side worked out from photos 1 and 2).
 * NIGHT: no night photo; only windows are lit.
 * BARE METAL: none; the tank and its legs are painted. No lamp shows by day.
 * ESTIMATED: windows of the north sides and courts, which no photo shows since
 *   the works reopened (counts and arches from the nomination, sizes as on the
 *   south side); the white entrance link at the west end and the low block next
 *   to it (plan from the aerials, heights from shadows, walls plain); the stair
 *   heads on the storage building (+/- 1 m).
 * LEFT OUT: the concrete arches over the creek (no photo), loading docks, ramps
 *   and awnings, roof fans, the plaza.
 */
import { Kit, Wall, type XY } from './dur-hill-building'
import { opening } from './dur-yuille-warehouse'
import { Pen, strokes, type Pt } from './lettering'
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'

const GROUND = 0.6
type Row = readonly [number, number]
/** Sill and crown of the two main storeys, the weave sheds' basement, and the storage building. */
const UP: Row = [11.1, 14.4], LOW: Row = [6.3, 9.6], CELLAR: Row = [8.8, 10], STORE: Row[] = [[14.9, 17.7], [10.6, 13.7], [6.3, 9.4]]
/** The chimney: centre, and [height, radius] up its shaft. */
const C = { x: 48, y: -40.8, pale: 59, turn: (191 * Math.PI) / 180 }
const SHAFT = [[3, 2.42], [15, 2.22], [34, 2.02], [C.pale, 1.93]]
const T = { x: 96.5, y: 53.5, r: 2.9, z0: 22.6, z1: 30, tip: 31.8, strut: 14.9, turn: (132 * Math.PI) / 180 }

function build(fine: boolean) {
  const k = new Kit({
    brick: finish('red-brick', 0xa9705b),
    window: PALETTE.window,
    white: finish('white-roof', 0xebe5da),
    dark: finish(fine ? 'dark-panels' : 'dark-brick', fine ? 0x59626b : 0x6d625c),
    buff: finish('yellow-brick', 0xd9b581),
    red: finish('tank-red', 0xad4249),
    ...(fine ? {
      umber: finish('brown-brick', 0x806959),
      cream: finish('cream-brick', 0xe3dac0),
      concrete: finish('concrete', 0xcfc2a6),
      letter: finish('letter-brick', 0x964f43),
      pipe: finish('grey-metal', 0xb4b8ba),
    } : {}),
  }, 'brick', fine)
  const m = (name: string, low: string) => (fine ? name : low)
  const UMBER = m('umber', 'dark'), CREAM = m('cream', 'white'), CONCRETE = m('concrete', 'buff'), LETTER = m('letter', 'brick')
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

  /** A mill window: a white frame under a flat brick arch, or in the low model its glass alone. */
  const light = (w: Wall, s: number, hw: number, [a, b]: Row, r = 0.28) => {
    if (!fine) { w.rect('window', s - hw, s + hw, a, b, 0.05); return }
    opening(w, 'white', s, hw, a, b, 0.03, r, r ? 3 : 0)
    opening(w, 'window', s, hw - 0.13, a + 0.13, b - 0.13, 0.05, r, r ? 3 : 0)
    if (b - a > 2) w.rect('white', s - hw + 0.13, s + hw - 0.13, (a + b) / 2 - 0.06, (a + b) / 2 + 0.06, 0.06)
  }
  /** `n` bays of windows between two points of a wall seen from outside, left to right. */
  const bays = (a: XY, b: XY, n: number, rows: Row[], hw = 0.95, keep: (x: number, y: number, r: number) => boolean = () => true, arch = 0.28) => {
    const w = k.wall(a, b), p = w.L / n
    for (let i = 0; i < n; i++) { const [x, y] = w.p((i + 0.5) * p, 0); rows.forEach((r, j) => { if (keep(x, y, j)) light(w, (i + 0.5) * p, hw, r, arch) }) }
    return w
  }
  const flat = (r: XY[], top: number, wall = 'brick', z = GROUND, lip = 'white') => {
    k.parts[wall].loft([r.map(([x, y]) => [x, y, z] as V3), r.map(([x, y]) => [x, y, top] as V3)])
    if (!fine) { k.lid(r, top, 'white'); return }
    k.roof(r, top + 0.15, top - 0.15, 0.35, 'white', 0.08, lip)
  }
  /** A long shed: a low roof with white eaves on its long sides, and a glazed monitor. */
  const shed = (x0: number, x1: number, y0: number, y1: number, eave: number, rise: number, mon?: { x0: number; x1: number; y0: number; y1: number; top: number; roof?: string }, o: [number, number] = [0.6, 0.6]) => {
    const p = k.parts, c = mon ? (mon.y0 + mon.y1) / 2 : (y0 + y1) / 2, top = eave + rise, t = 0.35
    p.brick.loft([rect(x0, x1, y0, y1).map(([x, y]) => [x, y, GROUND] as V3), rect(x0, x1, y0, y1).map(([x, y]) => [x, y, eave] as V3)])
    for (const [x, a, b] of [[x1, y0, y1], [x0, y1, y0]]) p.brick.tri([x, a, eave], [x, b, eave], [x, c, top])
    p.white.quad([x0, y0 - o[0], eave], [x1, y0 - o[0], eave], [x1, c, top], [x0, c, top])
    p.white.quad([x1, y1 + o[1], eave], [x0, y1 + o[1], eave], [x0, c, top], [x1, c, top])
    if (o[0]) k.wall([x0, y0], [x1, y0]).block('white', 0, x1 - x0, eave - t, eave, 0, o[0], true)
    if (o[1]) k.wall([x1, y1], [x0, y1]).block('white', 0, x1 - x0, eave - t, eave, 0, o[1], true)
    if (!mon) return
    const at = rect(mon.x0, mon.x1, mon.y0, mon.y1), z = eave + 0.2
    k.box(at, z, mon.top, 'white', mon.roof ?? 'white')
    for (const [a, b] of [[at[0], at[1]], [at[2], at[3]]] as const) {
      const w = k.wall(a, b), n = fine ? Math.round(w.L / 5.6) : 1, s = w.L / n, lo = top - 0.05 - (rise * (mon.y1 - mon.y0)) / 2 / (c - y0)
      for (let i = 0; i < n; i++) w.rect('window', i * s + 0.3, (i + 1) * s - 0.3, lo + 0.3, mon.top - 0.35, 0.05)
    }
  }
  /** A fire wall standing a little over the roofs, across the mill. */
  const firewall = (x: number, y0: number, y1: number, top: number, t = 0.25) => k.box(rect(x - t, x + t, y0, y1), 11, top, 'brick')

  // ---- North range: the weaving addition, the weave shed, the bleachery
  shed(-210.5, -74, 10.7, 50.8, 15.3, 0.9, { x0: -200, x1: -79, y0: 27.5, y1: 36.5, top: 17.9 })
  shed(-74, 83.5, 10, 43, 15.3, 0.9, { x0: -71, x1: 80, y0: 23, y1: 31.5, top: 17.9 })
  shed(83.5, 125.4, 9.5, 43, 13.2, 0.8, { x0: 87, x1: 123, y0: 23, y1: 31, top: 16.2 })
  firewall(-74, 10.5, 51.2, 16.8); firewall(83.5, 9.8, 43.4, 16.8)
  const porches = [[-174.5, -160.5, 50.8, 60.7], [-108.8, -94.8, 50.8, 60.3], [-38.8, -24.5, 43, 52.8], [-5.8, 8.2, 43, 52.6]]
  for (const [a, b, c, d] of porches) flat(rect(a, b, c, d), 15.4)
  const porch = (x: number) => porches.some(([a, b]) => x > a - 1 && x < b + 1)
  bays([-74, 50.8], [-210.5, 50.8], 49, [UP], 0.95, (x) => !porch(x))
  bays([83.5, 43], [-74, 43], 57, [UP, CELLAR], 0.95, (x, _, r) => !porch(x) && (!r || x > 12))
  bays([-210.5, 50.8], [-210.5, 10.7], 13, [UP])
  bays([125.4, 43], [83.5, 43], 14, [[9, 12.7]], 1, (x) => x < 103 || x > 118)
  // The courts between the ranges: on the north range, clear of the links.
  const link = (x: number) => (x > -196 && x < -184) || (x > -157 && x < -112) || (x > -34 && x < -6) || x > 42.5
  bays([-210.5, 10.7], [-74, 10.7], 49, [UP, CELLAR], 0.95, (x) => !link(x))
  bays([-74, 10], [83.5, 10], 57, [UP, CELLAR], 0.95, (x) => !link(x))

  // ---- South range: the carding addition, the picker rooms, the first mill
  shed(-211, -44.5, -53, -12, 15.3, 0.9, { x0: -207.5, x1: -47, y0: -37.5, y1: -26.5, top: 18, roof: 'dark' })
  flat(rect(-44.5, -30, -53, -4.7), 16.3, 'brick', GROUND, 'brick')
  shed(-30, 62, -38.4, -4.7, 15.3, 0.9, { x0: -22.5, x1: 59, y0: -27, y1: -17.7, top: 17.8 })
  flat(rect(-30, 19.5, -46, -38.2), 15.3)
  const S = [UP, LOW]
  bays([-211, -53], [-44.5, -53], 59, S)
  const tower = k.wall([-44.5, -53], [-30, -53])
  for (const s of [2.2, 7.2, 12.3]) for (const r of S) light(tower, s, 0.6, r)
  for (const s of [0.45, 4.7, 9.7, 14]) tower.block('brick', s - 0.45, s + 0.45, GROUND, 15.6, 0, 0.3)
  bays([-30, -46], [19.5, -46], 17, S); bays([19.5, -38.4], [62, -38.4], 14, S)
  bays([62, -38.4], [62, -4.7], 9, S, 0.95, (_, y) => y < -11 || y > -8)
  bays([-211, -12], [-211, -53], 13, S)
  bays([-44.5, -12], [-211, -12], 59, S, 0.95, (x) => !((x > -196 && x < -184) || (x > -157 && x < -112)))
  bays([44, -4.7], [-6, -4.7], 17, S)

  // ---- Links across the courts
  flat(rect(-127.5, -113, -12.2, 10.9), 15.2)
  flat(rect(-155.5, -127.3, -12.2, -1.5), 18)
  flat(rect(-33.5, -7, -5, 12.2), 16.5); flat(rect(43.5, 62, -5, 10.2), 15.2)
  k.box(rect(-194.5, -186, -12.6, 0), 10.5, 16.6, 'white', 'white', true); k.box(rect(-195.5, -185.5, 0, 14), 10.5, 17.2, 'white', 'white', true)
  k.box(rect(-194, -186.5, -12, 10.7), GROUND, 10.6, 'white')

  // ---- Dye rooms: concrete frames with broad steel windows, and a brick block
  flat(rect(72, 80.6, -0.3, 9.7), 13)
  flat(rect(80.5, 123.5, -7, 9.6), 13.1, CONCRETE)
  const steel: Row[] = [[10.7, 12.75], [6.6, 8.8]]
  const front = bays([80.5, -7], [123.5, -7], 7, steel, 2.35, () => true, 0)
  if (fine) for (let i = 0; i < 7; i++) for (const d of [-0.78, 0.78]) for (const [a, b] of steel) front.rect('white', (i + 0.5) * front.L / 7 + d - 0.05, (i + 0.5) * front.L / 7 + d + 0.05, a + 0.13, b - 0.13, 0.06)
  bays([123.5, -7], [123.5, 9], 3, [steel[0]], 2, () => true, 0)
  bays([72, -0.3], [80.5, -0.3], 2, [[9.8, 12.2]], 1.7, () => true, 0)

  // ---- The storage and shipping building of three storeys, over the creek
  shed(125.4, 218.5, 9, 50, 18.3, 1)
  k.parts.brick.loft([rect(125.1, 125.6, 8.6, 50.5).map(([x, y]) => [x, y, 8] as V3), rect(125.1, 125.6, 8.6, 50.5).map(([x, y]) => [x, y, 19.7] as V3)])
  k.lid(rect(125.1, 125.6, 8.6, 50.5), 19.7, 'brick')
  flat(rect(218.5, 233.5, 38, 50), 18.3)
  bays([125.4, 9], [218.5, 9], 29, STORE, 0.95, (x) => Math.abs(x - 213.7) > 1)
  bays([218.5, 50], [125.4, 50], 29, STORE)
  bays([218.5, 9], [218.5, 38], 9, STORE); bays([233.5, 50], [218.5, 50], 5, STORE); bays([218.5, 38], [233.5, 38], 5, STORE); bays([233.5, 38], [233.5, 50], 4, STORE)
  const south = k.wall([125.4, 9], [218.5, 9])
  // Loading doors, painted red.
  for (const [a, b] of STORE.slice(0, 2)) opening(south, 'red', 213.7 - 125.4, 1.25, a - 0.2, b, 0.05, 0.4, fine ? 3 : 0)
  for (const [r, z] of [[rect(214.5, 220.5, 40, 48), 21.3], [rect(126, 130.5, 33, 38), 21.4]] as const) flat(r, z, 'brick', 18, 'brick')
  // Roof plant in pale housings.
  for (const [x, y] of [[147.5, 34], [163.5, 34], [189.5, 34], [147.5, 21.5], [168.8, 21.5], [189.5, 21.5]]) k.box(rect(x, x + 10, y, y + 3.6), 18.4, 21.6, CREAM)

  // ---- The filter house
  flat(rect(106.5, 117, 43, 55.5), 12.9)
  bays([117, 55.5], [106.5, 55.5], 3, [[9.5, 12.1]], 0.55); bays([106.5, 55.5], [106.5, 45], 3, [[9.5, 12.1]], 0.7)

  if (fine) {
    // Ducts from the bleachery's roof to the dye rooms.
    for (const r of [rect(88, 89.2, 4, 19), rect(88, 104, 18.6, 19.8), rect(90.8, 92, 4, 16.6), rect(90.8, 104, 15.6, 16.8)]) k.box(r, 14.6, 15.8, 'pipe', 'pipe', true)
    // Joints between the dark panels.
    const w = k.wall([-207.5, -32], [-47, -32])
    for (let i = 1; i < 29; i++) w.level('pipe', i * 5.53 - 0.06, i * 5.53 + 0.06, 18.02, -5.5, 5.5)
    for (const d of [-2.75, 0, 2.75]) w.level('pipe', 0, w.L, 18.02, d - 0.06, d + 0.06)
  }

  // ---- Chimney and stacks
  const N = fine ? 24 : 12
  /** A round shaft with smooth sides, from [height, radius] rings. */
  const round = (mat: string, x: number, y: number, prof: number[][], n = N, cap = '') => {
    for (let j = 0; j + 1 < prof.length; j++) for (let i = 0; i < n; i++) {
      const [z0, r0] = prof[j], [z1, r1] = prof[j + 1], a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI, s = r0 - r1, h = z1 - z0, l = Math.hypot(s, h)
      const p = (t: number, r: number, z: number): V3 => [x + r * Math.cos(t), y + r * Math.sin(t), z], q = (t: number): V3 => [(Math.cos(t) * h) / l, (Math.sin(t) * h) / l, s / l]
      if (r0) k.parts[mat].tri(p(a, r0, z0), p(b, r0, z0), p(b, r1, z1), undefined, undefined, undefined, [q(a), q(b), q(b)])
      if (r1) k.parts[mat].tri(p(a, r0, z0), p(b, r1, z1), p(a, r1, z1), undefined, undefined, undefined, [q(a), q(b), q(a)])
    }
    if (cap) k.parts[cap].cap(Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, [z, r] = prof.at(-1)!; return [x + r * Math.cos(a), y + r * Math.sin(a), z] as V3 }), true)
  }
  round('buff', C.x, C.y, SHAFT)
  round(CREAM, C.x, C.y, fine ? [[59, 1.93], [61, 1.93], [61, 1.99], [61.2, 1.99], [61.2, 1.93], [63.6, 1.96], [64, 2.08], [64.6, 2.08], [65, 2.2], [65.6, 2.2]] : [[59, 1.93], [63.6, 1.95], [64.8, 2.2], [65.6, 2.2]], N, 'dark')
  for (const [x, mat] of [[78, UMBER], [84.7, 'brick']] as const) {
    round(mat, x, -33, [[3, 1.98], [15, 1.75], [40.2, 1.3], [40.9, 1.42], [41.8, 1.42]], fine ? 20 : 10)
    round(m('concrete', 'white'), x, -33, [[41.8, 1.45], [42.1, 1.45]], fine ? 20 : 10, 'dark')
  }
  // The name down the shaft, in slab-serif capitals of red brick.
  const radius = (z: number) => { const i = SHAFT.findIndex(([h], j) => j && z <= h), [a, r] = SHAFT[i - 1], [b, q] = SHAFT[i]; return r + ((q - r) * (z - a)) / (b - a) }
  ;[...'REVOLUTION'].forEach((c, i) => {
    const base = 55.8 - 3.05 * i, h = 2.15, [thick, thin, width] = glyph(c)
    for (const [pen, weight] of [[thick, 0.2], [thin, 0.115]] as const)
      strokes(k.parts[LETTER], pen.paths.map((p) => split(p, 0.2)), { lines: [0.1, 0.9], width: weight, depth: 0, flat: true, place: (u, v, w) => {
        const z = base + v * h, r = radius(z) * (fine ? 1 : 1.015) + 0.05 + w, t = C.turn + ((u - width / 2) * h) / radius(z)
        return [C.x + r * Math.cos(t), C.y + r * Math.sin(t), z]
      } })
  })

  // ---- The water tower
  const { x, y } = T
  round('red', x, y, [[T.z0, T.r], [T.z1, T.r]]); round('red', x, y, [[T.z1 - 0.15, 3.15], [T.tip, 0]])
  round('dark', x, y, [[T.z0 - 0.35, 3.5], [T.z0, 3.5]]); ringLid(T.z0, 3.5, 'red')
  // The dished bottom, seen from below, and the underside of the eaves.
  round('red', x, y, [[20.4, 0], [T.z0 - 0.35, 3.5]])
  if (fine) under(T.z1 - 0.15, 3.15, 'dark')
  round(m('pipe', 'white'), x, y, [[7.5, 0.28], [20.7, 0.28]], fine ? 10 : 5)
  function ringLid(z: number, r: number, mat: string) { k.parts[mat].cap(Array.from({ length: N }, (_, i) => [x + r * Math.cos((i / N) * 2 * Math.PI), y + r * Math.sin((i / N) * 2 * Math.PI), z] as V3), true) }
  function under(z: number, r: number, mat: string) { k.parts[mat].cap(Array.from({ length: N }, (_, i) => [x + r * Math.cos((i / N) * 2 * Math.PI), y + r * Math.sin((i / N) * 2 * Math.PI), z] as V3), false) }
  const foot = (i: number, z: number): V3 => { const r = 4.35 - ((z - 8.5) / 13.8) * 1.45, a = T.turn + (i * Math.PI) / 2; return [x + r * Math.cos(a), y + r * Math.sin(a), z] }
  /** A square bar between two points. */
  const bar = (mat: string, a: V3, b: V3, t: number) => {
    const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d), f = d.map((v) => v / l), up = Math.abs(f[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1]
    const cr = (p: number[], q: number[]) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]
    const s = cr(f, up), sl = Math.hypot(...s), u = s.map((v) => v / sl), w = cr(u, f)
    const ring = (o: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([g, h]) => o.map((v, i) => v + ((g * u[i] + h * w[i]) * t) / 2) as V3)
    const A = ring(a), B = ring(b)
    // u, w and -f make a right-handed frame, so the ring runs clockwise along f.
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; k.parts[mat].quad(A[j], A[i], B[i], B[j]) }
  }
  for (let i = 0; i < 4; i++) {
    bar('red', foot(i, 7), foot(i, T.z0 - 0.3), fine ? 0.32 : 0.5)
    bar('red', foot(i, T.strut), foot(i + 1, T.strut), fine ? 0.25 : 0.32)
    if (!fine) continue
    for (const [a, b] of [[8.8, T.strut], [T.strut, 21.8]]) { bar('red', foot(i, a), foot(i + 1, b), 0.1); bar('red', foot(i + 1, a), foot(i, b), 0.1) }
  }
  if (fine) for (let i = 0; i < 16; i++) {
    const p = (j: number, z: number): V3 => [x + 3.45 * Math.cos((j / 16) * 2 * Math.PI), y + 3.45 * Math.sin((j / 16) * 2 * Math.PI), z]
    bar('dark', p(i, T.z0), p(i, T.z0 + 1.05), 0.08); bar('dark', p(i, T.z0 + 1.05), p(i + 1, T.z0 + 1.05), 0.08)
  }
  return k
}

/** Points no further apart than `step`, so that strokes follow the round shaft. */
function split(p: Pt[], step: number): Pt[] {
  return p.flatMap((b, i) => { if (!i) return [b]; const a = p[i - 1], n = Math.max(1, Math.ceil(Math.abs(b[0] - a[0]) / step)); return Array.from({ length: n }, (_, j) => [a[0] + ((b[0] - a[0]) * (j + 1)) / n, a[1] + ((b[1] - a[1]) * (j + 1)) / n] as Pt) })
}

/** The chimney's capitals, 1 high: heavy strokes, light strokes and serifs, and the width. */
function glyph(c: string): [Pen, Pen, number] {
  const a = new Pen(), b = new Pen(), t = 0.0575, hi = 1 - t
  const serif = (x0: number, x1: number, z: number) => b.moveTo([x0, z]).lineTo([x1, z])
  switch (c) {
    case 'R': a.moveTo([0.2, 0]).lineTo([0.2, 1]); b.moveTo([0, hi]).lineTo([0.5, hi]); a.moveTo([0.5, 0.92]).quadTo([0.72, 0.9], [0.7, 0.72], 2).quadTo([0.7, 0.55], [0.5, 0.52], 2); b.moveTo([0.2, 0.5]).lineTo([0.52, 0.5]); a.moveTo([0.46, 0.48]).lineTo([0.72, 0.06]); serif(0, 0.4, t); serif(0.6, 0.9, t); return [a, b, 0.88]
    case 'E': a.moveTo([0.2, 0]).lineTo([0.2, 1]); serif(0, 0.8, hi); serif(0, 0.82, t); serif(0.2, 0.55, 0.52); b.moveTo([0.76, 1]).lineTo([0.76, 0.78]); b.moveTo([0.78, 0]).lineTo([0.78, 0.25]); b.moveTo([0.55, 0.4]).lineTo([0.55, 0.64]); return [a, b, 0.84]
    case 'V': a.moveTo([0.17, 0.95]).lineTo([0.46, 0.02]); b.moveTo([0.46, 0.02]).lineTo([0.76, 0.95]); serif(0, 0.36, hi); serif(0.6, 0.92, hi); return [a, b, 0.92]
    case 'O': a.circle([0.43, 0.5], 0.34, 0.42, 14); return [a, b, 0.86]
    case 'L': a.moveTo([0.22, 0]).lineTo([0.22, 1]); serif(0, 0.44, hi); serif(0, 0.84, t); b.moveTo([0.78, 0]).lineTo([0.78, 0.3]); return [a, b, 0.84]
    case 'U': a.moveTo([0.2, 0.95]).lineTo([0.2, 0.34]).quadTo([0.22, 0.09], [0.45, 0.09], 3); b.moveTo([0.45, 0.06]).quadTo([0.72, 0.06], [0.72, 0.36], 3).lineTo([0.72, 0.95]); serif(0, 0.4, hi); serif(0.56, 0.9, hi); return [a, b, 0.9]
    case 'T': a.moveTo([0.43, 0]).lineTo([0.43, 1]); serif(0, 0.86, hi); b.moveTo([0.05, 1]).lineTo([0.05, 0.76]); b.moveTo([0.81, 1]).lineTo([0.81, 0.76]); serif(0.23, 0.63, t); return [a, b, 0.86]
    case 'I': a.moveTo([0.43, 0]).lineTo([0.43, 1]); serif(0.2, 0.66, hi); serif(0.2, 0.66, t); return [a, b, 0.86]
    case 'N': b.moveTo([0.18, 0]).lineTo([0.18, 1]); a.moveTo([0.2, 0.93]).lineTo([0.7, 0.07]); b.moveTo([0.72, 0]).lineTo([0.72, 1]); serif(0, 0.26, hi); serif(0, 0.36, t); serif(0.54, 0.9, hi); return [a, b, 0.9]
    default: throw new Error(`no letter ${c}`)
  }
}

if (import.meta.main) {
  const id = 'gso-revolution-mill'
  for (const fine of [false, true]) {
    const k = build(fine)
    for (const p of Object.values(k.parts)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] - GROUND)
    await k.write(id, `${id}${fine ? '.detail' : ''}.glb`, 0, 0)
  }
}
