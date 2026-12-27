/**
 * The New York Times Building (620 Eighth Avenue) — procedural, CC0-1.0, no textures.
 * bun generators/nyc-new-york-times-building.ts   writes the low and the detail model
 *
 * Map frame: x = model east, y = model north (West 41st Street), z up,
 * metres; Eighth Avenue is the west side (x ≈ −62). Placed at bearing 29°,
 * the Manhattan grid. Anchor: area centroid of the OSM multipolygon
 * relation/1860567. z = 0 is the Eighth Avenue pavement, the lowest ground
 * (about 12.8 m NAVD88; 41st and 40th Streets rise about a metre eastward).
 *
 * The sign. The building's name in the newspaper's blackletter runs across
 * the Eighth Avenue screen, and people know the tower by it, so it is
 * lettered: the exception in STYLE.md for famous signs. The real letters are
 * black metal pieces on the ceramic rods (959 of them). They are traced from
 * Famartin's photo of 2024, flattened on the screen's own 1.524 m modules,
 * and the size and height come from Defears' aerial of 2018: 33.4 m wide and
 * 4.7 m high (published: 110 ft, 34 m, long), foot of the Y 15.6 m up. Unlit,
 * it stands black at night against the lit floors (Jleon's photo, 2010). The
 * same wordmark stands in pale metal over the lobby doors (detail only).
 * Shop signs at street level belong to tenants and are left out.
 *
 * Measured
 * - Lidar, USGS 3DEP NY_NewYorkCity (2014), heights above Eighth Avenue: roof
 *   227 m, core top 239 m, screens on Eighth Avenue and the east side to
 *   244 m, on 40th and 41st Streets to 249 m with poles above, mast collar
 *   266 m, mast tip 319 m; low-rise 22 m at its edges, 27 m along both
 *   sides, 30–34 m at its east end.
 * - A camera fitted to Defears' aerial (about 4 px in 3135): the Eighth
 *   Avenue screen starts 10 m up (OSM: 12) and is 26 modules, 39.6 m, wide
 *   (OSM: 43.6; the lidar's edges agree with 39.6). One open slot per
 *   storey, 22 + 22 of them 4.23 m apart, with two closed storeys between;
 *   closed again from 218 m to the roof. The slots leave a module at each end
 *   on the avenue and two and a half on the streets.
 * - The street screens stand centred on the tower (lidar and the fit): OSM
 *   has them 0.8 m too far west.
 * - OSM relation/1860567 and its parts: tower 138152327, core 260282082,
 *   low-rise 260282083, mast 260282087.
 *
 * Changed from the first model, which had these wrong: the four corner
 * recesses were covered with screens, and are open glass with steel columns
 * and X-bracing (each X two storeys high); the street screens are 5 m higher
 * than the avenue ones; the mast has its collar; the screens have their slots.
 *
 * Estimated: canopy depth and height (from Alberto-g-rovi's photo), the
 * brace and column widths (drawn a little heavy), rod density above the roof,
 * and the low-rise's screens, seen only at a slant.
 *
 * Bare metal: none. The rods are glazed ceramic and the steel is painted.
 *
 * Photos (Wikimedia Commons), also in the catalog: Ajay Suresh ×2 (CC BY
 * 2.0), Famartin (CC BY-SA 4.0), Alberto-g-rovi (CC BY 3.0), Defears (CC
 * BY-SA 4.0), Rhododendrites (CC BY-SA 4.0), Francisco Seoane Perez (CC BY
 * 2.0), Jleon (CC BY-SA 3.0), Jdforrester (CC BY 4.0), Cebete (CC BY 2.0),
 * Michal Osmenda (CC BY-SA 2.0).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, materialLimit } from './palette'
import { prism, massing, type Facade, type XY } from './nyc-570-lexington'
import { outlines, type Glyph } from './outline-letters'

const ID = 'nyc-new-york-times-building'
const ROOF = 227.3, CORE = 239.3, MAST = 319
const MODULE = 1.524, STOREY = 4.23, SLOT0 = 26.2

// --- The wordmark, traced at 102 px a metre: x from 18.5 m left of the screen's middle, y down from 21 m up.
const BOLD: Glyph[] = [
  { ring: [[207, 192], [199, 165], [203, 130], [222, 105], [255, 92], [300, 97], [335, 117], [375, 124], [405, 118], [418, 103], [410, 91], [388, 86], [405, 78], [430, 88], [446, 110], [446, 135], [430, 158], [400, 178], [365, 176], [325, 160], [290, 148], [250, 148], [222, 158], [213, 172]] },
  { ring: [[290, 178], [258, 186], [225, 215], [200, 255], [188, 300], [190, 345], [205, 385], [235, 410], [280, 424], [308, 430], [335, 446], [362, 430], [400, 408], [425, 380], [440, 345], [447, 308], [430, 335], [412, 365], [385, 384], [345, 392], [300, 383], [265, 350], [243, 310], [240, 270], [250, 235], [268, 205]] },
  { ring: [[286, 212], [344, 190], [344, 315], [288, 342]] },
  { ring: [[466, 153], [482, 153], [494, 132], [526, 104], [528, 385], [545, 398], [520, 410], [498, 430], [484, 408], [462, 402], [480, 385], [480, 165]] },
  { ring: [[548, 250], [583, 212], [628, 250], [630, 380], [620, 430], [595, 460], [545, 484], [575, 445], [580, 400], [580, 270]] },
  { ring: [[672, 262], [722, 242], [722, 375], [738, 398], [770, 398], [735, 430], [700, 405], [672, 385]] },
  { ring: [[722, 248], [768, 212], [797, 250], [797, 280], [766, 312], [745, 285]] },
  { ring: [[889, 180], [890, 135], [918, 104], [950, 106], [968, 120], [1097, 312], [1097, 425], [1040, 360], [956, 215], [946, 168], [925, 148], [902, 152]] },
  { ring: [[884, 263], [912, 232], [946, 222], [946, 278], [915, 275], [905, 300]] },
  { ring: [[863, 415], [875, 385], [905, 362], [950, 358], [1010, 375], [985, 390], [965, 425], [905, 415], [885, 430], [910, 468], [880, 452]] },
  { ring: [[1050, 133], [1080, 105], [1105, 128], [1130, 122], [1147, 90], [1154, 130], [1135, 155], [1110, 165], [1075, 165]] },
  { ring: [[1141, 262], [1191, 242], [1191, 375], [1207, 398], [1239, 398], [1204, 430], [1169, 405], [1141, 385]] },
  { ring: [[1191, 248], [1237, 212], [1266, 250], [1266, 280], [1235, 312], [1214, 285]] },
  { ring: [[1288, 200], [1318, 172], [1332, 202], [1380, 240], [1382, 375], [1396, 385], [1378, 425], [1350, 408], [1322, 385], [1322, 250], [1300, 225]] },
  { ring: [[1404, 245], [1448, 207], [1480, 245], [1476, 380], [1505, 400], [1480, 418], [1424, 392], [1424, 258]] },
  { ring: [[1503, 245], [1550, 207], [1568, 235], [1568, 375], [1505, 416], [1484, 400], [1520, 375], [1520, 258]] },
  { ring: [[1665, 162], [1668, 130], [1690, 112], [1745, 108], [1768, 140], [1770, 400], [1752, 418], [1712, 405], [1712, 300], [1694, 298], [1690, 324], [1660, 280], [1680, 256], [1712, 240], [1712, 150], [1690, 132]] },
  { ring: [[1845, 135], [1872, 98], [1882, 118], [1927, 122], [1909, 140], [1912, 490], [1890, 512], [1830, 506], [1780, 522], [1725, 534], [1685, 512], [1668, 480], [1678, 440], [1705, 418], [1720, 424], [1712, 448], [1740, 460], [1800, 458], [1845, 448]] },
  { ring: [[1947, 250], [1997, 235], [2037, 203], [2077, 232], [2102, 240], [2102, 375], [2077, 385], [2037, 422], [1997, 395], [1947, 380]], holes: [[[2003, 246], [2039, 238], [2048, 250], [2048, 375], [2027, 385], [2003, 372]]] },
  { ring: [[2149, 245], [2182, 203], [2215, 240], [2215, 385], [2229, 395], [2199, 417], [2162, 392], [2162, 250]] },
  { ring: [[2215, 236], [2252, 206], [2295, 205], [2285, 235], [2257, 258]] },
  { ring: [[2297, 133], [2317, 128], [2365, 96], [2368, 385], [2382, 400], [2347, 422], [2305, 400], [2319, 385], [2319, 145]] },
  { ring: [[2405, 225], [2432, 203], [2497, 203], [2487, 235], [2457, 252], [2420, 250], [2432, 272], [2495, 385], [2457, 420], [2442, 385], [2375, 288], [2413, 245]] },
  { ring: [[2586, 177], [2578, 150], [2582, 115], [2601, 90], [2634, 77], [2679, 82], [2714, 102], [2754, 109], [2784, 103], [2797, 88], [2789, 76], [2767, 71], [2784, 63], [2809, 73], [2825, 95], [2825, 120], [2809, 143], [2779, 163], [2744, 161], [2704, 145], [2669, 133], [2629, 133], [2601, 143], [2592, 157]] },
  { ring: [[2669, 163], [2637, 171], [2604, 200], [2579, 240], [2567, 285], [2569, 330], [2584, 370], [2614, 395], [2659, 409], [2687, 415], [2714, 431], [2741, 415], [2779, 393], [2804, 365], [2819, 330], [2826, 293], [2809, 320], [2791, 350], [2764, 369], [2724, 377], [2679, 368], [2644, 335], [2622, 295], [2619, 255], [2629, 220], [2647, 190]] },
  { ring: [[2665, 197], [2723, 175], [2723, 300], [2667, 327]] },
  { ring: [[2832, 150], [2872, 117], [2902, 150], [2867, 188]] },
  { ring: [[2825, 235], [2870, 199], [2917, 226], [2909, 250], [2909, 375], [2932, 385], [2902, 417], [2853, 382], [2854, 250]] },
  { ring: [[2943, 234], [2987, 197], [3029, 238], [3029, 375], [3047, 390], [3012, 417], [2975, 382], [2975, 250]] },
  { ring: [[3029, 238], [3042, 232], [3082, 197], [3125, 240], [3125, 380], [3097, 419], [3069, 382], [3069, 250]] },
  { ring: [[3125, 240], [3135, 232], [3175, 197], [3219, 238], [3219, 375], [3243, 385], [3205, 417], [3164, 382], [3164, 250]] },
  { ring: [[3284, 243], [3334, 223], [3334, 356], [3350, 379], [3382, 379], [3347, 411], [3312, 386], [3284, 366]] },
  { ring: [[3334, 229], [3380, 193], [3409, 231], [3409, 261], [3378, 293], [3357, 266]] },
  { ring: [[3450, 230], [3462, 210], [3509, 187], [3542, 210], [3567, 203], [3584, 173], [3584, 212], [3559, 236], [3519, 228], [3499, 240], [3499, 258], [3527, 272], [3577, 272], [3590, 295], [3587, 365], [3552, 390], [3512, 412], [3477, 398], [3459, 437], [3435, 395], [3439, 362], [3467, 345], [3499, 360], [3537, 362], [3542, 308], [3507, 308], [3467, 300], [3450, 275]] },
]
/** The hairlines, for the detail model: under 0.12 m wide. */
const HAIR: Glyph[] = [
  { ring: [[386, 170], [397, 170], [397, 248], [415, 268], [397, 290], [397, 384], [386, 384], [386, 290], [367, 268], [386, 248]] },
  { ring: [[762, 302], [772, 311], [722, 350], [722, 336]] },
  { ring: [[937, 165], [947, 185], [947, 362], [937, 362]] },
  { ring: [[1088, 160], [1099, 160], [1099, 318], [1088, 300]] },
  { ring: [[1231, 302], [1241, 311], [1191, 350], [1191, 336]] },
  { ring: [[1798, 112], [1809, 112], [1809, 258], [1846, 258], [1846, 280], [1809, 280], [1809, 400], [1798, 400]] },
  { ring: [[2763, 155], [2774, 155], [2774, 233], [2792, 253], [2774, 275], [2774, 369], [2763, 369], [2763, 275], [2744, 253], [2763, 233]] },
  { ring: [[3374, 283], [3384, 292], [3334, 331], [3334, 317]] },
]
const metres = (glyphs: Glyph[]): Glyph[] => {
  const at = ([x, y]: [number, number]): [number, number] => [x / 102 - 18.5, 21 - y / 102]
  return glyphs.map((g) => ({ ring: g.ring.map(at), holes: g.holes?.map((h) => h.map(at)) }))
}

/** A vertical plane: s runs to the reader's right as seen from outside, o is metres out of it. */
type Plane = { at: XY; dir: XY; length: number }
const point = (p: Plane, s: number, z: number, o: number): V3 =>
  [p.at[0] + p.dir[0] * s + p.dir[1] * o, p.at[1] + p.dir[1] * s - p.dir[0] * o, z]

type Side = 'front' | 'back' | 'left' | 'right' | 'top' | 'bottom'
/** A box on a plane, with only the sides asked for. */
function box(part: Part, p: Plane, [s0, s1]: XY, [z0, z1]: XY, [o0, o1]: XY, sides: Side[]) {
  const v = (s: number, z: number, o: number) => point(p, s, z, o)
  if (sides.includes('front')) part.quad(v(s0, z0, o1), v(s1, z0, o1), v(s1, z1, o1), v(s0, z1, o1))
  if (sides.includes('back')) part.quad(v(s1, z0, o0), v(s0, z0, o0), v(s0, z1, o0), v(s1, z1, o0))
  if (sides.includes('left')) part.quad(v(s0, z0, o0), v(s0, z0, o1), v(s0, z1, o1), v(s0, z1, o0))
  if (sides.includes('right')) part.quad(v(s1, z0, o1), v(s1, z0, o0), v(s1, z1, o0), v(s1, z1, o1))
  if (sides.includes('top')) part.quad(v(s0, z1, o1), v(s1, z1, o1), v(s1, z1, o0), v(s0, z1, o0))
  if (sides.includes('bottom')) part.quad(v(s0, z0, o0), v(s1, z0, o0), v(s1, z0, o1), v(s0, z0, o1))
}
const ROUND: Side[] = ['front', 'back', 'left', 'right', 'top']
const ALL: Side[] = [...ROUND, 'bottom']

// --- The four screens: front plane, foot, top rail, how many closed modules at each end of a slot, poles.
const AVENUE = 26 * MODULE, STREET = 17 * MODULE
type Screen = Plane & { foot: number; rail: number; pole: number; margin: number; poles: number[]; first: number }
const west: Screen = { at: [-62.2, 19.3], dir: [0, -1], length: AVENUE, foot: 10, rail: 244, pole: 247, margin: 1, poles: [2, 4, 7, 10, 13, 16, 19, 22, 24], first: 0 }
const east: Screen = { ...west, at: [-12.6, 19.3 - AVENUE], dir: [0, 1], foot: 22, first: 1 }
const north: Screen = { at: [-37.5 + STREET / 2, 28.6], dir: [-1, 0], length: STREET, foot: 6.3, rail: 249, pole: 252.5, margin: 2.5, poles: [3.5, 5.5, 8.5, 11.5, 13.5], first: -4 }
const south: Screen = { ...north, at: [-37.5 - STREET / 2, -30.1], dir: [1, 0] }

function build(detail: boolean) {
  const glass = new Part(), screen = new Part(), roof = new Part(), steel = new Part(), mast = new Part(), sign = new Part()
  const canopy = new Part(), yellow = new Part(), lamp = new Part()

  // --- Glass body: the cruciform plan, its end floors reaching out behind the screens: from 24 m up over the avenue, from the ground on the east.
  const X0 = -59.6, X1 = -15.4, Y0 = -23.6, Y1 = 22, P0 = -50.3, P1 = -24.7
  const plan: XY[] = [[X0, Y0], [P0, Y0], [P0, -29.7], [P1, -29.7], [P1, Y0], [X1, Y0], [X1, Y1], [P1, Y1], [P1, 28.2], [P0, 28.2], [P0, Y1], [X0, Y1]]
  prism({ wall: glass, win: null, roof, ring: plan, z0: 0, z1: ROOF, facade: null, bevel: 0.1 })
  const reach: Plane[] = [{ at: [-61.9, 21.4], dir: [0, -1], length: 44.4 }, { at: [-13, -23], dir: [0, 1], length: 44.4 }]
  for (const [i, p] of reach.entries()) {
    box(glass, p, [0, p.length], [i ? 0 : 24, ROOF], [-2.5, 0], ['front', 'left', 'right'])
    box(roof, p, [0, p.length], [24, ROOF], [-2.5, 0], ['top'])
    if (!i) box(screen, p, [-0.05, p.length + 0.05], [23.6, 24.4], [-2.5, 0.05], ['front', 'left', 'right', 'bottom'])
    if (!detail) continue
    // White spandrels on the glazed ends that show beside the screen.
    for (let k = 1; k < 48; k++) {
      const z = 24 + k * STOREY, band: XY = [z - 0.45, z + 0.45]
      box(screen, p, [-0.05, 2.6], band, [-2.3, 0.05], ['front', 'left'])
      box(screen, p, [p.length - 2.6, p.length + 0.05], band, [-2.3, 0.05], ['front', 'right'])
    }
  }

  // --- The corner recesses: storey beams, X-bracing between the steel columns.
  const bay = P0 - X0
  const recesses: { face: Plane; back: Plane; outer: 0 | 1 }[] = [
    { face: { at: [P0, Y1], dir: [-1, 0], length: bay }, back: { at: [P0, 28.2], dir: [0, -1], length: 6.2 }, outer: 1 },
    { face: { at: [X1, Y1], dir: [-1, 0], length: bay }, back: { at: [P1, Y1], dir: [0, 1], length: 6.2 }, outer: 0 },
    { face: { at: [X0, Y0], dir: [1, 0], length: bay }, back: { at: [P0, Y0], dir: [0, -1], length: 6.1 }, outer: 0 },
    { face: { at: [P1, Y0], dir: [1, 0], length: bay }, back: { at: [P1, -29.7], dir: [0, 1], length: 6.1 }, outer: 1 },
  ]
  const brace = detail ? 0.18 : 0.26
  for (const { face, back, outer } of recesses) {
    for (let k = 0; k < 26; k++) {
      const lo = 7.9 + k * 2 * STOREY, hi = lo + 2 * STOREY
      const top = Math.min(hi, ROOF)
      const beam = detail ? 0.35 : 0.45
      box(steel, face, [0, bay], [lo - beam, lo + beam], [0, 0.5], detail ? ['front', 'top', 'bottom'] : ['front'])
      if (detail) {
        box(steel, face, [0, bay], [lo + STOREY - 0.25, lo + STOREY + 0.25], [0, 0.12], ['front'])
        for (const z of [lo, lo + STOREY]) if (z < ROOF - 1) box(steel, back, [0, back.length], [z - 0.3, z + 0.3], [0, 0.12], ['front'])
      }
      // The top storeys and the closed ones in the middle have one diagonal, up to the inner column.
      const single = k === 13 || k === 25
      for (const up of single ? [outer === 0] : [true, false]) {
        const [za, zb] = up ? [lo, top] : [top, lo], t = brace * 1.35, out = 0.42
        const a = (z: number, o: number) => point(face, 0, z, o), b = (z: number, o: number) => point(face, bay, z, o)
        steel.quad(a(za - t, out), b(zb - t, out), b(zb + t, out), a(za + t, out))
        if (!detail) continue
        steel.quad(a(za + t, out), b(zb + t, out), b(zb + t, 0.15), a(za + t, 0.15))
        steel.quad(a(za - t, 0.15), b(zb - t, 0.15), b(zb - t, out), a(za - t, out))
      }
    }
    box(steel, face, [0, bay], [ROOF - 0.5, ROOF + 0.4], [0, 0.5], ['front', 'back', 'top'])
    // Outer column at the corner of the frame, inner one where the plan steps out. Both rise past the roof.
    const w = detail ? 0.5 : 0.65, so = outer ? bay - 0.3 : 0.3, si = outer ? 0.55 : bay - 0.55
    box(steel, face, [so - w, so + w], [0, 237], [-0.4, 0.6], ROUND)
    box(steel, face, [si - w * 0.8, si + w * 0.8], [0, 232.5], [-0.2, 0.6], ROUND)
  }

  // --- The rod screens.
  const slots = [...Array(46).keys()].filter((k) => k !== 22 && k !== 23)
  for (const f of [west, east, north, south]) {
    const { length: L, foot, rail } = f, m = f.margin * MODULE, back = foot < 24
    const heights: XY[] = []
    if (detail) for (const k of f.first < 0 ? [...Array(-f.first).keys()].map((i) => i + f.first).concat(slots) : slots.slice(f.first)) heights.push([SLOT0 + k * STOREY - 0.6, SLOT0 + k * STOREY + 0.6])
    else for (let k = f.first < 0 ? f.first : f.first * 2; k < 46; k += 2) if (k !== 22) heights.push([SLOT0 + (k + 0.5) * STOREY - 0.95, SLOT0 + (k + 0.5) * STOREY + 0.95])
    // Closed ends the full height, strips between the slots.
    box(screen, f, [0, m], [foot, ROOF], [-0.3, 0], detail ? ROUND : ['front', 'left', 'back', 'top'])
    box(screen, f, [L - m, L], [foot, ROOF], [-0.3, 0], detail ? ROUND : ['front', 'right', 'back', 'top'])
    box(screen, f, [0, L], [foot, foot], [-0.3, 0], ['bottom'])
    const edges = [foot, ...heights.flat(), ROOF]
    for (let i = 0; i < edges.length; i += 2) {
      const sides: Side[] = ['front']
      if (detail || i === edges.length - 2) sides.push('top')
      if (detail && i) sides.push('bottom')
      if (back && i === 0) sides.push('back')
      box(screen, f, [m, L - m], [edges[i], edges[i + 1]], [-0.3, 0], sides)
    }
    // Above the roof the rods thin out: fewer to each tier of the frame.
    const tiers = Math.round((rail - ROOF) / 4.2), th = (rail - ROOF) / tiers
    for (let t = 0; t < tiers; t++) {
      const n = detail ? (t ? 5 : 6) : 2, h = (detail ? [0.56, 0.32, 0.2, 0.16, 0.14] : [1.3, 0.8, 0.5, 0.4, 0.35])[t]
      for (let i = 0; i < n; i++) {
        const z = ROOF + (t + (i + 0.5) / n) * th
        box(screen, f, [0, L], [z - h / 2, z + h / 2], [-0.12, 0], ['front', 'back'])
      }
      const r = detail ? 0.16 : 0.25
      box(steel, f, [0, L], [ROOF + (t + 1) * th - r, ROOF + (t + 1) * th + r], [-0.45, -0.14], detail ? ['front', 'back', 'top', 'bottom'] : ['front', 'back'])
    }
    const pw = detail ? 0.2 : 0.32
    for (const at of f.poles) box(steel, f, [at * MODULE - pw, at * MODULE + pw], [ROOF - 0.5, f.pole], [-1.1, -0.46], ROUND)
    if (detail) for (let i = 0; i <= Math.round(L / MODULE); i++) {
      const s = Math.min(L - 0.06, Math.max(0.06, i * MODULE))
      box(steel, f, [s - 0.06, s + 0.06], [foot - 0.2, rail + 1.1], [0, 0.05], ['front'])
      box(steel, f, [s - 0.06, s + 0.06], [ROOF, rail + 1.1], [-0.13, 0], ['back'])
    }
  }

  // --- The sign.
  const onScreen = (u: number, v: number, w: number) => point(west, AVENUE / 2 + u, v, 0.06 + w)
  outlines(sign, metres(BOLD), { depth: detail ? 0.22 : 0.1, place: onScreen, flat: !detail })
  if (detail) outlines(sign, metres(HAIR), { depth: 0.22, place: onScreen, flat: true })

  // --- Core and mast.
  const core: XY[] = [[-41.2, -23.7], [-34.3, -23.7], [-34.3, -15.6], [-27.1, -15.6], [-27.1, 14.2], [-34.3, 14.2], [-34.3, 22], [-41.2, 22], [-41.2, 14.1], [-47.8, 14.1], [-47.8, -15.7], [-41.2, -15.7]]
  prism({ wall: roof, win: null, roof, ring: core, z0: ROOF - 0.5, z1: CORE, facade: null, bevel: 0.3 })
  const n = detail ? 14 : 8, fat = detail ? 1 : 1.25
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [-37.4 + r * Math.cos(i / n * 2 * Math.PI), -0.7 + r * Math.sin(i / n * 2 * Math.PI), z] as V3)
  mast.loft([ring(0.9 * fat, CORE - 0.2), ring(0.88 * fat, 265)])
  mast.loft([ring(1.2 * fat, 264.8), ring(1.75 * fat, 265.3), ring(1.75 * fat, 266.4)])
  mast.cap(ring(1.2 * fat, 264.8), false)
  mast.cap(ring(1.75 * fat, 266.4), true)
  mast.loft([ring(0.7 * fat, 266.3), ring(0.48 * fat, 288), ring(0.18 * fat, MAST)])
  mast.cap(ring(0.18 * fat, MAST), true)

  // --- Street level on Eighth Avenue: columns, the beam over the lobby, canopies.
  const front: Plane = { at: [X0, Y1], dir: [0, -1], length: Y1 - Y0 }
  const pitch = (front.length - 0.6) / 5
  for (let k = 1; k < 5; k++) box(steel, front, [0.3 + k * pitch - 0.5, 0.3 + k * pitch + 0.5], [0, 24], [-0.1, 0.8], ['front', 'left', 'right'])
  box(steel, front, [0, front.length], [7.5, 8.3], [0, 0.5], ['front', 'top', 'bottom'])
  const canopies: [Plane, number][] = [[{ at: [-60.4, 22.6], dir: [0, -1], length: 46.8 }, 5], [{ ...north, at: [north.at[0], 28.3] }, 4.4], [{ ...south, at: [south.at[0], -29.8] }, 3.4]]
  for (const [p, out] of canopies) {
    if (!detail) { box(steel, p, [0, p.length], [4.6, 5], [0, out], ALL); continue }
    box(canopy, p, [0, p.length], [4.72, 4.8], [0, out], ALL)
    for (const o of [0.1, out * 0.36, out * 0.68, out]) box(steel, p, [0, p.length], [4.8, 4.98], [o - 0.1, o + 0.1], ['front', 'back', 'top'])
    const count = Math.round(p.length / 3.05)
    for (let i = 0; i < count; i++) {
      const s = (i + 0.5) * p.length / count
      box(steel, p, [s - 0.1, s + 0.1], [4.4, 5.05], [0, out + 0.5], ALL)
      // The yellow reflectors on the outriggers, with their lamps hung under them.
      box(yellow, p, [s - 0.4, s + 0.4], [5.4, 6.25], [out + 0.15, out + 0.65], ALL)
      box(steel, p, [s - 0.07, s + 0.07], [5, 5.4], [out + 0.33, out + 0.47], ['front', 'back', 'left', 'right'])
      for (const d of [-0.3, 0.3]) box(lamp, p, [s + d - 0.11, s + d + 0.11], [5.02, 5.28], [out + 0.3, out + 0.52], ALL)
    }
  }
  // Lobby glazing bars and the glazed porch, with the wordmark over it.
  if (detail) {
    for (let k = 0; k < 5; k++) for (const f of [1 / 3, 2 / 3]) { const s = 0.3 + (k + f) * pitch; box(steel, front, [s - 0.08, s + 0.08], [0, 7.5], [0, 0.15], ['front', 'left', 'right']) }
    for (const z of [1.7, 3, 4.3]) box(steel, front, [0, front.length], [z - 0.05, z + 0.05], [0, 0.1], ['front', 'top'])
    const c = front.length / 2
    box(glass, front, [c - 2.8, c + 2.8], [0, 2.7], [0, 2], ['front', 'left', 'right'])
    box(steel, front, [c - 3, c + 3], [2.7, 2.95], [0, 2.3], ALL)
    for (let i = 0; i <= 6; i++) { const s = c - 2.75 + i * 5.5 / 6; box(steel, front, [s - 0.05, s + 0.05], [0, 2.7], [1.95, 2.06], ['front', 'left', 'right']) }
    const small = metres(BOLD).map((g) => ({ ...g, ring: g.ring.map(([u, v]) => [u * 0.13, 3.05 + (v - 15.6) * 0.13] as XY), holes: g.holes?.map((h) => h.map(([u, v]) => [u * 0.13, 3.05 + (v - 15.6) * 0.13] as XY)) }))
    outlines(screen, small, { depth: 0.05, place: (u, v, w) => point(front, c + u, v, 1.9 + w), flat: true })
  }

  // --- The low-rise round its birch court, screened on both streets.
  const lowF: Facade = { bay: 6.2, ratio: 0.85, floor: STOREY, group: detail ? 1 : 2, spandrel: 1.3, sill: 1, head: 1.2, ground: 0.6, minLength: 4 }
  massing({
    wall: screen, win: glass, roof, facade: lowF, bevel: 0.35,
    boxes: [
      [-13, -28.6, 60.5, -9.6, 22.3], [-13, 12.6, 60.5, 29.6, 22.3], [9.4, -9.6, 60.5, 12.6, 22.3],
      [-6, -22.8, 60.5, -17, 27.3], [-6, 16, 60.5, 22, 27.3], [48, -13, 60.5, 10, 32],
    ],
  })
  const streets: Plane[] = [{ at: [60.2, 30.2], dir: [-1, 0], length: 73.2 }, { at: [-13, -29.2], dir: [1, 0], length: 73.2 }]
  for (const p of streets) {
    const cuts = detail ? [9.3, 13.53, 17.76] : [13.5], half = detail ? 0.6 : 0.95
    const edges = [6.3, ...cuts.flatMap((z) => [z - half, z + half]), 23.2]
    for (let i = 0; i < edges.length; i += 2) box(screen, p, [0, p.length], [edges[i], edges[i + 1]], [-0.25, 0], i + 2 === edges.length ? ['front', 'back', 'left', 'right', 'top'] : ['front', 'left', 'right', 'top', 'bottom'])
    if (detail) for (let i = 0; i <= 16; i++) { const s = Math.min(p.length - 0.1, Math.max(0.1, i * p.length / 16)); box(steel, p, [s - 0.1, s + 0.1], [6.1, 23.6], [0, 0.05], ['front']) }
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: glass, material: PALETTE.window },
    { part: screen, material: finish('nyt-screen', 0xdcdbd4) },
    { part: roof, material: PALETTE.roof },
    { part: steel, material: finish('nyt-steel', 0x98a5b1) },
    { part: mast, material: finish('nyt-mast', 0xe6e8e8) },
    { part: sign, material: finish('nyt-sign', 0x2b2e33) },
    { part: canopy, material: PALETTE.glass },
    { part: yellow, material: finish('nyt-yellow', 0xe9b62f) },
    { part: lamp, material: finish('lamp', 0xd8dadb) },
  ].filter(({ part }) => part.triangles > 0)
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > (detail ? 40000 : 5000)) throw new Error(`${ID}: triangle budget exceeded: ${triangles}`)
  if (parts.length > materialLimit(parts.map((p) => p.material.name), detail)) throw new Error(`${ID}: too many materials`)
  const glb = writeGlb('The New York Times Building', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 29, osm: 'relation/1860567', height: MAST })
  if (glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`${ID}: file budget exceeded: ${glb.length}`)
  Bun.write(new URL(`../models/${ID}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(`${detail ? 'detail' : 'low'}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
}

build(false)
build(true)
