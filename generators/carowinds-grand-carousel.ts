/**
 * The Grand Carousel, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-grand-carousel.ts
 * writes models/carowinds-grand-carousel.glb and models/carowinds-grand-carousel.detail.glb
 *
 * Map frame: x east, y north, z up, metres; bearing 0. The origin is the
 * carousel's axis. Philadelphia Toboggan Company No. 67 (1923): Pleasure Park
 * and Mesker Park, Evansville, until 1973, Carowinds since 1979, and since
 * 2018 in this copper-coloured octagonal pavilion. y = 0 is the lowest map
 * terrain under the model; the pavilion's floor is G above it and heights
 * below are above that floor.
 *
 * Measured
 * - Plan: NC OneMap orthoimagery (latest), corrected for the lean of tall
 *   things (0.11 m east per metre, read off WindSeeker): the octagon, 20.6 m
 *   across its eaves; the raised roof's shadow; the entrance canopy; the booth.
 * - Heights and the machine: Jeremy Thompson's photo of the south side
 *   (53006091557), its camera fitted to that plan (eaves, clerestory, column and cupola, all within 2.5
 *   px): eave 3.95, clerestory eave 6.8, dome 10.2 m; columns, booth, sign.
 *   The eave's shadow in the aerial agrees with 3.95 m.
 * - 18 sections: the shields stand 20 degrees apart at the radius (7.7 m) where
 *   the rounding boards' lower edge is a true circle. Three outer rows of 18,
 *   less three places for each of two chariots, are the plaque's 48 jumpers.
 * - No lidar shows it: the 2016 flight is older than the pavilion and the
 *   December 2024 one stops at the state line, 19 m away.
 *
 * Published: the plaque beside it (photo 53007062565): PTC No. 67, 1923; 48
 *   jumping horses and two chariots in the outer rows, 20 small standers in the
 *   inner one; John Zalar the company's master carver, his share of No. 67 not
 *   known. Its "diameter of 68 feet" (20.7 m) is the pavilion's; the platform
 *   measures 15.3 m, about 50 feet.
 *
 * Photos (evidence)
 * - Jeremy Thompson, "Carowinds" (The Grand Carousel), 14 June 2023, CC BY 2.0,
 *   flickr.com/photos/rollercoasterphilosophy/ 53006091557 (the pavilion from
 *   the south), 53007062565 (plaque, platform), 53007169913 and 53006678846
 *   (horses, drum, cornice and bulbs close up).
 * - mliu92, "Carousel 0578", "Black Horse 0584", 29 June 2012, CC BY-SA 2.0,
 *   flickr.com/photos/mliu92/ 7470280088, 7470278416: horses, bulbs lit, at the
 *   old site.
 *
 * Estimated: the rows' radii, the colours of single horses, the far chariot
 * (a copy of the near one), the sweeps, the canopy's posts. No open photo shows
 * the north side; the octagon is taken as the same all round, as in the aerial.
 *
 * It moves (see "Animation" in STYLE.md): the machine is one node, turning
 * counter-clockwise once in 15 s; the jumpers ride four child nodes, a quarter
 * of a beat apart. Frame 0 is the photo's: a chariot by the exit gate.
 *
 * Night: the bulbs on the shields, rounding boards and inner cornice are lit
 * even by day, so they are `neon-bulb`; the strings on the eaves, hips and
 * cupola and the bulbs on the sweeps are `lamp-bulb`. The machine is washed by
 * its own bulbs (`_FLOODLIGHT`, estimated: no open night photo exists).
 *
 * No bare metal: the roof is copper-coloured painted sheet, still bright orange
 * after five years outdoors, and the horses' poles are too thin to read.
 *
 * Left out: fences, gates, planting, the safety signs and the horses' names.
 * The low model draws the outer row of horses only.
 */
import { Part, axisAngle, writeGlb, type ChannelSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { triangulate } from './bremen-baumwollboerse'
import { P, TAU, add, bar, box, deg, lathe, mul, poly, prism, setRotations } from './carowinds-windseeker'

// ------------------------------------------------------------ measured ----
const G = 0.25                                  // the floor above y = 0
const EAVE = 10.3, EAVE_Z = 3.95                // apothem and height of the gutter
const WALL = 4.4, WALL_Z = 6.22                 // the clerestory's wall, where the lower roof meets it
const UP = 4.82, UP_Z = 6.8                     // the raised roof's eave
const COL = 9.75                                // apothem of the columns
const N = 18, RIM = 7.7, DECK = 0.3             // sections, rounding boards' radius, platform top
const BOARD = 3.0, REST = deg(-70)              // boards' lower edge; where a chariot stands
const ROWS = [6.85, 5.85, 4.85], INNER = 3.85   // the rows of horses
const OCT = 1 / Math.cos(Math.PI / 8)

const M = {
  copper: finish('roof-copper', 0xc67f55, 0.6),   // the roofs; the chestnut horses, the shields
  white: finish('pavilion-white', 0xefeeea),      // columns, eaves, booth; the white horses
  teal: finish('board-green', 0x4f907c),          // the rounding boards' panels, the drum, the sign
  dark: finish('board-umber', 0x4b4547),          // the boards' ground, the ceiling; the black horses
  maroon: finish('carousel-maroon', 0x8c3a4e),    // mouldings, the chariots' scrolls, some trappings
  gold: finish('carousel-gold', 0xdfbe3c),        // the platform's skirt, the chariots' carving
  floor: finish('platform-maple', 0xcfa36c),
  grey: finish('horse-grey', 0xb9bec6),           // the grey horses; poles, booth fittings
  blue: finish('trappings-blue', 0x47a6d8),
  window: PALETTE.window,
  neon: finish('neon-bulb', 0xffd75e),
  lamp: finish('lamp-bulb', 0xe9e4d2),
}
type K = keyof typeof M
type Set = Record<K, Part>
const newSet = () => Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Set
/** The low model's six materials: what each finer one becomes there. */
const LOW: Partial<Record<K, K>> = { maroon: 'teal', dark: 'teal', floor: 'copper', grey: 'white', blue: 'teal', neon: 'gold' }

/** The octagon's corner k at an apothem: 0 is the east end of the south side, going counter-clockwise. */
const oct = (ap: number, k: number, z: number): V3 => P(ap * OCT, deg(-67.5 + 45 * k), z + G)
/** A frustum of the octagon: profile points as [apothem, z], left side out. */
const octLathe = (p: Part, prof: [number, number][]) => lathe(prof.map(([r, z]) => [r * OCT, z + G]), () => p, 8, true, deg(-67.5))
/** A flat polygon standing on a cylinder or a wall: [u, v] points through `at`. */
const face = (p: Part, pts: [number, number][], at: (u: number, v: number) => V3, out: V3) => poly(p, pts.map(([u, v]) => at(u, v)), out)
/** A bulb: a small pyramid pointing `out`, base of half-width w across `a` and `b`. */
function bulb(p: Part, c: V3, out: V3, side: V3, w: number) {
  const up: V3 = [out[1] * side[2] - out[2] * side[1], out[2] * side[0] - out[0] * side[2], out[0] * side[1] - out[1] * side[0]]
  const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => add(c, add(mul(side, s * w), mul(up, t * w)))), tip = add(c, mul(out, w * 1.6))
  for (let i = 0; i < 4; i++) { const m = mul(add(q[i], q[(i + 1) % 4]), 0.5); poly(p, [q[i], q[(i + 1) % 4], tip], add(add(m, mul(c, -1)), mul(out, w * 0.6))) }
}
/** Bulbs along a line, `step` apart. */
function string(p: Part, a: V3, b: V3, out: V3, step: number, w: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), n = Math.max(1, Math.round(l / step)), s = mul(d, 1 / l)
  for (let i = 0; i < n; i++) bulb(p, add(a, mul(d, (i + 0.5) / n)), out, s, w)
}

// --------------------------------------------------------------- horses ----
/**
 * One horse about its pole: +x the way it goes, z above the platform. All the
 * big ones have one pose (the plaque says so): a gallop, forelegs tucked, head up.
 */
function horse(S: Set, coat: K, mane: K, trap: K, detail: boolean) {
  const c = S[coat], m = S[mane], t = S[trap]
  const ring = (x: number, w: number, z0: number, z1: number): V3[] => {
    const h = (z1 - z0) / 2, z = (z0 + z1) / 2
    return detail
      ? [[x, w, z - h * 0.4], [x, w, z + h * 0.4], [x, 0, z1], [x, -w, z + h * 0.4], [x, -w, z - h * 0.4], [x, 0, z0]]
      : [[x, w, z0], [x, w * 0.8, z1], [x, -w * 0.8, z1], [x, -w, z0]]
  }
  // a tapered limb or neck between two rectangular ends, in the horse's own plane
  const limb = (p: Part, a: [number, number], b: [number, number], ha: number, hb: number, w: number, y = 0, skip = 'a') => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
    const end = (q: [number, number], h: number): V3[] => [[q[0] + n[0] * h, y - w, q[1] + n[1] * h], [q[0] + n[0] * h, y + w, q[1] + n[1] * h], [q[0] - n[0] * h, y + w, q[1] - n[1] * h], [q[0] - n[0] * h, y - w, q[1] - n[1] * h]]
    prism(p, end(a, ha), end(b, hb), skip)
  }
  if (!detail) {
    prism(c, ring(-0.62, 0.17, 0.5, 0.95), ring(0.5, 0.17, 0.48, 0.95))
    prism(t, ring(-0.3, 0.2, 0.52, 1.0), ring(0.28, 0.2, 0.52, 1.0), 'ab')
    limb(m, [0.36, 0.82], [0.64, 1.42], 0.2, 0.12, 0.08)
    limb(c, [0.55, 1.4], [0.86, 1.14], 0.13, 0.07, 0.095, 0, '')
    limb(c, [-0.45, 0.6], [-0.72, 0.14], 0.14, 0.05, 0.13, 0, 'ab')
    limb(c, [0.42, 0.62], [0.72, 0.34], 0.12, 0.06, 0.13, 0, 'ab')
    return
  }
  const body: [number, number, number, number][] = [[-0.68, 0.09, 0.66, 0.9], [-0.46, 0.18, 0.48, 0.97], [0.4, 0.18, 0.46, 0.98], [0.58, 0.1, 0.6, 0.9]]
  for (let i = 0; i < 3; i++) prism(c, ring(...body[i]), ring(...body[i + 1]), i === 0 ? 'b' : i === 2 ? 'a' : 'ab')
  limb(c, [0.4, 0.8], [0.62, 1.3], 0.2, 0.12, 0.085)                     // neck
  limb(c, [0.55, 1.38], [0.9, 1.12], 0.13, 0.065, 0.07, 0, '')           // head
  limb(m, [0.2, 0.92], [0.5, 1.47], 0.07, 0.06, 0.05, 0, '')             // mane
  limb(m, [-0.66, 0.88], [-0.88, 0.32], 0.09, 0.03, 0.05, 0, '')         // tail
  for (const [y, k] of [[0.11, 0], [-0.11, 0.1]] as const) {
    limb(c, [-0.46 - k, 0.62], [-0.6 - k, 0.34], 0.12, 0.05, 0.05, y, 'ab') // hind legs, thrown back
    bar(c, [-0.6 - k, y, 0.36], [-0.62 - 2 * k, y, 0.05], 0.045, 3)
    limb(c, [0.42, 0.62], [0.74 - k, 0.52 - k], 0.1, 0.05, 0.05, y, 'ab')   // forelegs, tucked
    bar(c, [0.74 - k, y, 0.55 - k], [0.6 - k, y, 0.26 - k], 0.045, 3)
  }
  prism(t, ring(-0.4, 0.2, 0.62, 1.0), ring(0.2, 0.21, 0.5, 0.97), 'ab') // blanket
  prism(t, ring(0.36, 0.2, 0.56, 1.02), ring(0.46, 0.19, 0.56, 1.02), 'ab') // breast strap
  prism(S.maroon, [[-0.3, 0.12, 0.96], [0.12, 0.12, 0.92], [0.12, -0.12, 0.92], [-0.3, -0.12, 0.96]], [[-0.34, 0.13, 1.09], [0.16, 0.08, 1.04], [0.16, -0.08, 1.04], [-0.34, -0.13, 1.09]], 'a') // saddle
}
/** Coat, mane, trappings: greys with blue on the outside row, as the photos show. */
const HERD: [K, K, K][] = [['grey', 'dark', 'blue'], ['dark', 'dark', 'gold'], ['copper', 'dark', 'blue'], ['white', 'grey', 'maroon']]

/** The same four in the low model's six materials. */
const HERD_LOW: [K, K, K][] = [['white', 'white', 'teal'], ['copper', 'copper', 'gold'], ['copper', 'white', 'teal'], ['white', 'copper', 'gold']]

// ----------------------------------------------------------------- sign ----
/** The sign's letters, traced from photo 53006091557 enlarged eight times; [outline, ...holes] in its pixels. */
type Pt = [number, number]
const LETTERS: Pt[][][] = [
  [[[520, 222], [505, 300], [490, 290], [470, 245], [440, 240], [400, 265], [385, 320], [395, 375], [430, 395], [460, 385], [462, 330], [437, 325], [435, 311], [520, 305], [500, 325], [500, 395], [455, 425], [390, 428], [335, 400], [313, 340], [322, 280], [355, 235], [410, 212], [480, 215]]], // G
  [[[525, 270], [610, 262], [650, 275], [655, 305], [635, 330], [610, 338], [650, 370], [690, 385], [735, 395], [700, 415], [655, 400], [600, 365], [580, 345], [578, 380], [590, 392], [528, 392], [538, 380], [538, 282]], [[578, 282], [578, 328], [605, 322], [615, 300], [605, 284]]], // R
  [[[690, 258], [715, 258], [768, 372], [785, 383], [700, 385], [713, 372], [706, 352], [668, 354], [660, 366], [648, 362], [655, 345]], [[689, 295], [675, 335], [701, 333]]], // A
  [[[745, 255], [795, 250], [860, 325], [860, 258], [846, 246], [889, 244], [885, 258], [885, 420], [868, 410], [782, 295], [782, 368], [797, 380], [750, 380], [762, 370], [762, 268]]], // N
  [[[891, 243], [985, 238], [1045, 262], [1068, 305], [1050, 350], [1000, 375], [890, 380], [903, 370], [903, 256]], [[945, 258], [945, 362], [985, 355], [1015, 310], [1000, 268], [970, 256]]], // D
  [[[322, 420], [305, 500], [292, 490], [275, 445], [240, 435], [212, 470], [205, 530], [220, 590], [250, 610], [285, 592], [297, 602], [265, 640], [215, 650], [165, 625], [138, 570], [135, 510], [160, 455], [210, 422], [270, 418]]], // C
  [[[325, 455], [345, 452], [400, 565], [418, 578], [340, 588], [350, 572], [342, 550], [305, 555], [295, 578], [308, 590], [272, 603], [285, 583]], [[326, 500], [310, 538], [337, 533]]], // A
  [[[395, 452], [500, 440], [545, 455], [550, 490], [525, 512], [510, 518], [560, 560], [610, 575], [640, 572], [610, 600], [560, 595], [500, 550], [470, 525], [470, 560], [482, 572], [423, 578], [428, 566], [428, 464]], [[470, 458], [470, 505], [495, 500], [508, 480], [498, 460]]], // R
  [Array.from({ length: 14 }, (_, i): Pt => [598 + 61 * Math.cos((i / 14) * TAU), 498 + 64 * Math.sin((i / 14) * TAU)]), Array.from({ length: 10 }, (_, i): Pt => [598 + 27 * Math.cos((i / 10) * TAU), 498 + 48 * Math.sin((i / 10) * TAU)])], // O
  [[[665, 425], [745, 420], [730, 432], [730, 520], [745, 540], [765, 535], [775, 510], [775, 432], [762, 421], [811, 418], [805, 430], [803, 510], [785, 550], [740, 562], [695, 550], [680, 520], [680, 437]]], // U
  [[[920, 425], [915, 475], [900, 470], [885, 440], [865, 440], [862, 458], [900, 480], [928, 505], [930, 535], [905, 555], [860, 560], [815, 555], [812, 505], [828, 510], [845, 540], [872, 543], [880, 525], [850, 500], [820, 480], [813, 450], [830, 425], [870, 416]]], // S
  [[[940, 420], [1065, 415], [1068, 460], [1055, 455], [1045, 435], [1000, 437], [1000, 475], [1025, 473], [1035, 462], [1035, 505], [1022, 495], [1000, 495], [1000, 538], [1050, 538], [1070, 515], [1078, 513], [1076, 556], [940, 560], [953, 548], [953, 432]]], // E
  [[[1080, 378], [1215, 375], [1175, 420], [1160, 480], [1165, 590], [1225, 590], [1265, 565], [1300, 565], [1280, 622], [1085, 605], [1105, 590], [1105, 420]]], // L
  // THE
  [[[170, 312], [214, 296], [216, 310], [201, 316], [208, 392], [194, 396], [188, 321], [172, 327]]],
  [[[219, 282], [231, 279], [236, 316], [246, 314], [242, 272], [254, 269], [262, 352], [250, 356], [247, 328], [237, 331], [241, 366], [229, 370]]],
  [[[264, 263], [308, 252], [309, 265], [277, 273], [280, 297], [298, 293], [299, 305], [281, 310], [284, 338], [311, 330], [312, 343], [272, 354]]],
  // the scrollwork below
  [[[665, 598], [740, 598], [722, 640], [700, 652], [682, 640]]],
  [[[700, 660], [722, 690], [722, 760], [750, 800], [722, 805], [700, 842], [680, 805], [650, 800], [680, 760], [680, 690]]],
  [[[368, 655], [450, 632], [500, 640], [560, 690], [610, 740], [668, 735], [640, 785], [590, 775], [520, 720], [450, 665]]],
  [[[1085, 645], [1000, 630], [900, 640], [845, 690], [800, 740], [735, 735], [765, 785], [815, 775], [885, 720], [960, 668]]],
]
/** The sign board's outline: notched corners and a drop in the lower edge. */
const BOARD_OUT: Pt[] = [[185, 165], [1245, 92], [1262, 130], [1325, 158], [1372, 145], [1370, 690], [1315, 695], [1300, 755], [1150, 750], [960, 810], [820, 885], [700, 905], [580, 880], [450, 790], [330, 755], [150, 755], [110, 690], [105, 245], [160, 225]]
const SIGN_Y = -11.66
/** The sign's pixels to the booth's south wall, through the fitted camera. */
const signAt = (d: number) => ([u, v]: Pt): V3 => [-2.959 + 0.0015811 * u + 0.0000101 * v, SIGN_Y - d, 2.441 - 0.0000982 * u - 0.0012366 * v + 0.0000001 * u * v + G]

// ------------------------------------------------------------- pavilion ----
function pavilion(S: Set, detail: boolean) {
  const foot = UP_Z + 0.386 * (UP - 0.85) // the raised roof runs up to the cupola
  octLathe(S.copper, [[EAVE + 0.05, EAVE_Z - 0.06], [EAVE + 0.05, EAVE_Z + 0.02], [WALL, WALL_Z]])
  octLathe(S.white, [[9.55, 3.4], [9.85, 3.4], [9.85, 3.72], ...(detail ? [[10.05, 3.74], [10.05, 3.82]] as [number, number][] : []), [EAVE, 3.8], [EAVE, EAVE_Z]])
  octLathe(S[detail ? 'dark' : 'white'], [[0, 5.75], [WALL, 5.7], [9.55, 3.62], [9.55, 3.4]]) // the roof's underside
  octLathe(S.white, [[WALL, WALL_Z - 0.1], [WALL, UP_Z - 0.12]])
  octLathe(S.copper, [[WALL, UP_Z - 0.12], [UP, UP_Z - 0.12], [UP, UP_Z], [0.85, foot]])
  // cupola: louvred drum, bell roof, dome
  octLathe(S.copper, [[0.88, foot - 0.05], [0.88, 9.02], [1.2, 9.02], [1.2, 9.14], [0.72, 9.55]])
  lathe([[0.72, 9.55], [0.68, 9.8], [0.5, 10.05], ...(detail ? [[0.27, 10.18]] as [number, number][] : []), [0, 10.23]].map(([r, z]) => [r, z + G]), () => S.copper, detail ? 16 : 8, false, deg(-67.5))
  bar(S.white, [0, 0, 10.15 + G], [0, 0, 10.6 + G], detail ? 0.025 : 0.05, 3)
  for (let k = 0; k < 8; k++) {
    const a = deg(-90 + 45 * k), o = P(1, a, 0), t: V3 = [-o[1], o[0], 0]
    const at = (r: number) => (u: number, v: number): V3 => add(add(mul(o, r), mul(t, u)), [0, 0, v + G])
    // three lights in each clerestory side, and a louvre in the cupola
    if (detail) for (let i = -1; i <= 1; i++) face(S.window, [[i * 1.16 - 0.54, 6.33], [i * 1.16 + 0.54, 6.33], [i * 1.16 + 0.54, 6.6], [i * 1.16 - 0.54, 6.6]], at(WALL + 0.02), o)
    else face(S.window, [[-1.7, 6.32], [1.7, 6.32], [1.7, 6.61], [-1.7, 6.61]], at(WALL + 0.02), o)
    face(S.white, [[-0.23, 8.42], [0.23, 8.42], [0.23, 8.95], [-0.23, 8.95]], at(0.9), o)
    if (detail) for (let i = 0; i < 3; i++) face(S.grey, [[-0.18, 8.48 + i * 0.16], [0.18, 8.48 + i * 0.16], [0.18, 8.56 + i * 0.16], [-0.18, 8.56 + i * 0.16]], at(0.915), o)
    // column
    const c = mul(oct(COL, k, 0), 1), sq = (h: number, z: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([u, v]) => { const e = deg(-67.5 + 45 * k), co = Math.cos(e), si = Math.sin(e); return [c[0] + u * co - v * si, c[1] + u * si + v * co, z] })
    const sides = detail ? 10 : 6
    const shaft = (prof: [number, number][]) => { const q = new Part(); lathe(prof, () => q, sides); for (let i = 0; i < q.pos.length; i += 9) { const v = [0, 3, 6].map((j): V3 => [q.pos[i + j] + c[0], -q.pos[i + j + 2] + c[1], q.pos[i + j + 1]]), n = [0, 3, 6].map((j): V3 => [q.nrm[i + j], -q.nrm[i + j + 2], q.nrm[i + j + 1]]); S.white.tri(v[0], v[1], v[2], undefined, undefined, undefined, n) } }
    if (detail) {
      prism(S.white, sq(0.36, 0), sq(0.36, G + 0.06), 'a')
      shaft([[0.35, G + 0.06], [0.33, G + 0.18], [0.285, G + 0.2], [0.23, G + 3.2], [0.3, G + 3.32]])
      prism(S.white, sq(0.31, G + 3.32), sq(0.31, G + 3.42), 'b')
    } else shaft([[0.29, 0], [0.24, G + 3.42]])
    // strings of bulbs: both eaves, the hips and the cupola's roof
    const e0 = oct(EAVE + 0.04, k, EAVE_Z - 0.03), e1 = oct(EAVE + 0.04, k + 1, EAVE_Z - 0.03), step = detail ? 0.85 : 2.1, w = detail ? 0.05 : 0.11
    const s = deg(-45 + 45 * k)
    string(S.lamp, e0, e1, P(1, s, 0), step, w)
    string(S.lamp, oct(UP + 0.02, k, UP_Z - 0.05), oct(UP + 0.02, k + 1, UP_Z - 0.05), P(1, s, 0), detail ? 0.75 : 1.8, w)
    if (detail) {
      string(S.lamp, oct(EAVE - 0.2, k, EAVE_Z + 0.12), oct(WALL + 0.1, k, WALL_Z), [0, 0, 1], 0.9, w)
      string(S.lamp, oct(UP - 0.1, k, UP_Z + 0.06), oct(0.95, k, foot), [0, 0, 1], 0.9, w)
      string(S.lamp, oct(1.22, k, 9.08), oct(1.22, k + 1, 9.08), P(1, s, 0), 0.33, 0.035)
      const seam = (r0: number, z0: number, r1: number, z1: number, f: number) => { // standing seams run up the slope and die into the hips
        const h = Math.tan(Math.PI / 8), u = f * r0 * h, r = Math.max(r1, Math.abs(u) / h), at = (q: number) => add(add(mul(o, q), mul(t, u)), [0, 0, z0 + (z1 - z0) * (r0 - q) / (r0 - r1) + G])
        const w = mul(t, 0.035), a = at(r0), b = at(r), up: V3 = [0, 0, 0.06]
        poly(S.copper, [add(a, w), add(b, w), add(b, up), add(a, up)], t); poly(S.copper, [add(a, mul(w, -1)), add(b, mul(w, -1)), add(b, up), add(a, up)], mul(t, -1))
      }
      for (const f of [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75]) seam(EAVE, EAVE_Z + 0.02, WALL, WALL_Z, f)
      for (const f of [-0.6, -0.2, 0.2, 0.6]) seam(UP, UP_Z, 0.85, foot, f)
      bar(S.copper, oct(EAVE, k, EAVE_Z), oct(WALL, k, WALL_Z), 0.05, 3)  // the ridge caps on the hips
      bar(S.copper, oct(UP, k, UP_Z), oct(0.85, k, foot), 0.05, 3)
    }
  }

  // The entrance canopy on the west and south-west: a shed roof falling outward.
  const inn: Pt[] = [[-10.75, 2.4], [-10.6, -4.85], [-5.9, -9.3]], out: Pt[] = [[-13.4, 2.4], [-13.3, -5.95], [-7.78, -11.2]], zi = 3.1, zo = 2.83
  for (let i = 0; i < 2; i++) {
    const top = [[...inn[i], zi + G], [...inn[i + 1], zi + G], [...out[i + 1], zo + G], [...out[i], zo + G]] as V3[], low = top.map(([x, y, z]): V3 => [x, y, z - 0.18])
    poly(S.copper, top, [0, 0, 1]); poly(S.white, low, [0, 0, -1])
    const mid = mul(top.reduce(add, [0, 0, 0] as V3), 0.25)
    for (let j = 0; j < 4; j++) {
      if (j === (i ? 3 : 1)) continue                                     // the mitre where the two lengths meet
      const a = top[j], b = top[(j + 1) % 4], n: V3 = [b[1] - a[1], a[0] - b[0], 0], m = mul(add(a, b), 0.5)
      poly(S.white, [a, b, low[(j + 1) % 4], low[j]], n[0] * (m[0] - mid[0]) + n[1] * (m[1] - mid[1]) > 0 ? n : mul(n, -1))
    }
    for (const [line, z] of [[inn, zi], [out, zo]] as const) for (const f of i ? [0.04, 0.5, 0.95] : [0.04, 0.5]) {
      const x = line[i][0] + (line[i + 1][0] - line[i][0]) * f, y = line[i][1] + (line[i + 1][1] - line[i][1]) * f, c = [-10.2, -3.2], l = Math.hypot(c[0] - x, c[1] - y), k = line === out ? 0.2 / l : 0
      bar(S.white, [x + (c[0] - x) * k, y + (c[1] - y) * k, 0], [x + (c[0] - x) * k, y + (c[1] - y) * k, z + G - 0.15], 0.11, detail ? 4 : 3)
    }
  }

  // The operator's booth: hipped roof, a cupola with four gables, the sign.
  const x0 = -3.03, x1 = -0.64, y0 = SIGN_Y, y1 = -9.27, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, o = 0.42
  box(S.white, x0, x1, y0, y1, 0, 2.65 + G, 'ab')
  const sq = (h: number, z: number): V3[] => [[cx - h, cy - h, z + G], [cx + h, cy - h, z + G], [cx + h, cy + h, z + G], [cx - h, cy + h, z + G]]
  prism(S.white, sq(1.195 + o, 2.62), sq(1.195 + o, 2.74), 'b')
  prism(S.copper, sq(1.195 + o, 2.74), sq(0.36, 4.02), 'ab')
  prism(S.white, sq(0.34, 3.95), sq(0.34, 4.45), 'ab')
  for (const [dx, dy] of [[1, 0], [0, 1]]) {
    const g = (s: number, u: number, z: number): V3 => [cx + dx * s - dy * u, cy + dy * s + dx * u, z + G]
    for (const s of [-1, 1]) {
      poly(S.white, [g(s * 0.4, -0.38, 4.42), g(s * 0.4, 0.38, 4.42), g(s * 0.4, 0, 4.8)], [dx * s, dy * s, 0])
      const q = [g(-0.47, s * 0.47, 4.38), g(0.47, s * 0.47, 4.38), g(0.47, 0, 4.86), g(-0.47, 0, 4.86)]
      poly(S.copper, q, [0, 0, 1]); poly(S.white, q, [0, 0, -1])
    }
  }
  box(S.window, x1 - 0.1, x1 + 0.03, -10.82, -9.45, 0.9 + G, 1.9 + G, 'ab')
  const tri = (p: Part, rings: Pt[][], d: number, dx = 0, dy = 0) => { for (const t of triangulate(rings[0], rings.slice(1))) poly(p, t.map(([u, v]) => signAt(d)([u + dx, v + dy])), [0, -1, 0]) }
  if (!detail) {
    tri(S.teal, [[[105, 160], [1370, 100], [1370, 720], [700, 905], [105, 745]]], 0.06)
    return
  }
  for (const y of [-10.36, -9.92]) box(S.white, x1 + 0.02, x1 + 0.05, y - 0.03, y + 0.03, 0.9 + G, 1.9 + G, 'ab')
  box(S.grey, x1, x1 + 0.28, -10.75, -9.7, 0.12 + G, 0.62 + G, 'a')       // the air conditioner
  for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) for (const f of [-0.66, -0.33, 0, 0.33, 0.66]) { // the booth's seams
    const h = 1.615, u = f * h, q = Math.max(0.36, Math.abs(u)), at = (d: number): V3 => [cx + dx * d - dy * u, cy + dy * d + dx * u, 2.74 + 1.28 * (h - d) / (h - 0.36) + G], a = at(h), b = at(q), w: V3 = [-dy * 0.03, dx * 0.03, 0], up: V3 = [0, 0, 0.05]
    poly(S.copper, [add(a, w), add(b, w), add(b, up), add(a, up)], w); poly(S.copper, [add(a, mul(w, -1)), add(b, mul(w, -1)), add(b, up), add(a, up)], mul(w, -1))
  }
  for (let k = 0; k < 4; k++) {
    const a = sq(1.195 + o, 2.76)[k], b = sq(0.38, 4.02)[k], c = sq(1.195 + o, 2.72)[(k + 1) % 4]
    string(S.lamp, a, b, [0, 0, 1], 0.35, 0.04)
    string(S.lamp, add(a, [0, 0, -0.06]), add(c, [0, 0, -0.02]), [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][k] as V3, 0.45, 0.04)
  }
  const ctr = [735, 480], grow = (k: number): Pt[] => BOARD_OUT.map(([u, v]) => [ctr[0] + (u - ctr[0]) * k, ctr[1] + (v - ctr[1]) * (1 + (k - 1) * 1.6)])
  const edge = grow(1.02)
  tri(S.maroon, [edge], 0.05)
  edge.forEach((q, i) => { const r = edge[(i + 1) % edge.length], n: V3 = [-(r[1] - q[1]), 0, -(r[0] - q[0])], m = [(q[0] + r[0]) / 2 - ctr[0], (q[1] + r[1]) / 2 - ctr[1]]; poly(S.maroon, [signAt(0)(q), signAt(0)(r), signAt(0.05)(r), signAt(0.05)(q)], n[0] * m[0] - n[2] * m[1] > 0 ? n : mul(n, -1)) })
  tri(S.teal, [grow(0.96)], 0.056)
  for (let i = 0; i < 19; i++) {                                          // the board's pale stripes
    const u = 205 + i * 58, low = u < 330 ? 730 : u < 580 ? 740 + (u - 330) * 0.42 : u < 820 ? 845 : u < 1150 ? 850 - (u - 820) * 0.36 : 725
    tri(S.blue, [[[u, 190 - u * 0.055], [u + 20, 190 - u * 0.055], [u + 20, low], [u, low]]], 0.06)
  }
  for (const l of LETTERS) { tri(S.maroon, [l[0]], 0.07, 9, 9); tri(S.white, l, 0.09) }
}

// ----------------------------------------------------------- the machine ----
/** What stands still inside the platform: the drum, with its arched mirrors and green cove. */
function drum(S: Set, detail: boolean) {
  const k = detail ? N : 9
  lathe([[1.95, 0], [1.95, 1.95 + G]], () => S.teal, k, true, deg(-80))
  lathe([[1.95, 1.95 + G], [2.15, 2.3 + G], [2.7, 2.5 + G]], () => S.teal, k, true, deg(-80))
  if (detail) for (let i = 0; i < N; i++) {
    const a = deg(-70 + i * 20), o = P(1, a, 0), t: V3 = [-o[1], o[0], 0], at = (u: number, v: number): V3 => add(add(mul(o, 1.94), mul(t, u)), [0, 0, v + G])
    face(S.gold, [[-0.27, 0.5], [0.27, 0.5], [0.27, 1.5], [0.14, 1.72], [-0.14, 1.72], [-0.27, 1.5]], at, o)
    bar(S.blue, P(1.97, a + deg(10), 1.95 + G), P(2.72, a + deg(10), 2.45 + G), 0.04, 3)
  }
}

/** The turning machine about its axis, at rest with a chariot at -70 degrees: platform, boards, sweeps, chariots, poles. */
function machine(S: Set, detail: boolean, poles: [number, number, number][]) {
  const k = detail ? 54 : N, z = (h: number) => h + G
  lathe([[RIM, z(0.12)], [RIM, z(DECK)]], () => S.gold, k, false, REST)
  lathe([[RIM, z(DECK)], [3.2, z(DECK)]], () => S.floor, detail ? 36 : N, true, REST)
  // the ceiling of canvas and the 18 sweeps under it
  lathe([[2.7, z(3.55)], [RIM - 0.05, z(3.35)]], () => S.dark, N, true, REST - deg(10))
  // inner cornice, with its row of bulbs
  lathe([[2.72, z(2.5)], [2.78, z(3.15)], [2.72, z(3.55)]], () => S.dark, detail ? N * 2 : N, true, REST - deg(10))
  for (let i = 0; i < N; i++) {
    const a = REST + deg(20 * i), b = a + deg(10)                         // the section's middle, and the sweep where a shield hangs
    const on = (r: number, c: number) => (u: number, v: number): V3 => P(r, c + u, z(v))
    const m = P(1, a, 0), s = P(1, b, 0), h = deg(10)
    if (detail) bar(S.grey, P(2.75, b, z(3.42)), P(RIM - 0.1, b, z(3.24)), 0.05, 3)
    // rounding board: one flat panel in three facets, with a crest that rises in the middle
    const xs = detail ? [-1, -0.55, -0.18, 0.18, 0.55, 1] : [-1, 0, 1], top = detail ? [3.66, 3.76, 4.02, 4.02, 3.76, 3.66] : [3.7, 4.0, 3.7]
    for (let j = 0; j < xs.length - 1; j++) {
      const q: Pt[] = [[xs[j] * h, BOARD], [xs[j + 1] * h, BOARD], [xs[j + 1] * h, top[j + 1]], [xs[j] * h, top[j]]]
      face(S.dark, q, on(RIM, a), m)
      if (detail) {
        face(S.maroon, [[q[0][0], BOARD], [q[1][0], BOARD], [q[1][0], BOARD + 0.07], [q[0][0], BOARD + 0.07]], on(RIM + 0.03, a), m)
        face(S.maroon, [[q[0][0], top[j] - 0.09], [q[1][0], top[j + 1] - 0.09], q[2], q[3]], on(RIM + 0.03, a), m)
      }
    }
    face(S.dark, [[-h, BOARD], [h, BOARD], [h, top[0]], [0, 4], [-h, top[0]]], on(RIM - (detail ? 0.16 : 0.04), a), mul(m, -1)) // their back
    if (detail) for (const c of [-0.4, 0.4]) {                                        // two green panels, each with a pale edge line
      const w = 0.15, hi = 3.77
      face(S.teal, [[(c - w) * h, BOARD + 0.1], [(c + w) * h, BOARD + 0.1], [(c + w) * h, hi], [(c - w) * h, hi]], on(RIM + 0.05, a), m)
      for (const e of [-1, 1]) face(S.teal, [[(c + e * 0.22 - 0.022) * h, BOARD + 0.1], [(c + e * 0.22 + 0.022) * h, BOARD + 0.1], [(c + e * 0.22 + 0.022) * h, hi], [(c + e * 0.22 - 0.022) * h, hi]], on(RIM + 0.05, a), m)
    }
    // shield: a scrolled gold plaque with a pale field and a ring of bulbs
    const at = (r: number) => (u: number, v: number): V3 => add(add(mul(s, r), mul([-s[1], s[0], 0], u)), [0, 0, z(v)])
    const plaque: Pt[] = detail ? [[0, 2.88], [0.17, 2.98], [0.3, 3.1], [0.26, 3.34], [0.32, 3.62], [0.2, 3.76], [0.12, 3.92], [-0.12, 3.92], [-0.2, 3.76], [-0.32, 3.62], [-0.26, 3.34], [-0.3, 3.1], [-0.17, 2.98]] : [[0, 2.85], [0.32, 3.1], [0.32, 3.68], [0, 3.95], [-0.32, 3.68], [-0.32, 3.1]]
    face(S[detail ? 'copper' : 'gold'], plaque, at(RIM + 0.14), s)
    face(S.white, [[0, 3.1], [0.13, 3.2], [0.14, 3.58], [-0.14, 3.58], [-0.13, 3.2]], at(RIM + 0.16), s)
    if (detail) {
      for (let j = 0; j < 10; j++) { const e = (j / 10) * TAU, u = 0.2 * Math.cos(e), v = 3.38 + 0.31 * Math.sin(e); face(S.neon, [[u - 0.026, v], [u, v - 0.026], [u + 0.026, v], [u, v + 0.026]], at(RIM + 0.17), s) }
      for (let j = 0; j < 6; j++) { const e = ((j + 0.5) / 6 - 0.5) * 2 * h; face(S.neon, [[e - 0.004, BOARD - 0.02], [e + 0.004, BOARD - 0.02], [e + 0.004, BOARD + 0.045], [e - 0.004, BOARD + 0.045]], on(RIM + 0.05, a), m) }
      for (let j = 0; j < 4; j++) { const e = ((j + 0.5) / 4 - 0.5) * 2 * h; face(S.neon, [[e - 0.008, 2.52], [e + 0.008, 2.52], [e + 0.008, 2.57], [e - 0.008, 2.57]], on(2.82, a), m) }
      face(S.gold, [[-0.06, 2.6], [0.06, 2.6], [0.12, 3.05], [-0.12, 3.05]], at(2.84), s)
      for (let j = 0; j < 5; j++) { const c = P(3.5 + j * 0.9, b, z(3.32 - j * 0.03)); poly(S.lamp, [[c[0] - 0.05, c[1], c[2]], [c[0], c[1] - 0.05, c[2]], [c[0] + 0.05, c[1], c[2]], [c[0], c[1] + 0.05, c[2]]], [0, 0, -1]) }
    } else {
      const c = P(5.5, b, z(3.28)); bar(S.lamp, P(RIM + 0.06, b + deg(6), z(BOARD - 0.03)), P(RIM + 0.06, b + deg(14), z(BOARD - 0.03)), 0.03, 3)
      poly(S.lamp, [[c[0] - 0.12, c[1], c[2]], [c[0], c[1] - 0.12, c[2]], [c[0] + 0.12, c[1], c[2]], [c[0], c[1] + 0.12, c[2]]], [0, 0, -1])
    }
  }
  for (const [r, a, w] of poles) bar(S.grey, P(r, a, z(DECK)), P(r, a, z(3.36)), w, 3)
  for (const c of [REST, REST + Math.PI]) chariot(S, detail, c)
}

/** A chariot: two scrolled, painted sides with benches between, clear of the horses before, behind and inside it. */
function chariot(S: Set, detail: boolean, a: number) {
  const o = P(1, a, 0), t: V3 = [-o[1], o[0], 0]
  const at = (r: number) => (u: number, v: number): V3 => add(add(mul(o, r), mul(t, u)), [0, 0, v + DECK + G])
  const disc = (u: number, v: number, ru: number, rv: number, n: number, f = 0): Pt[] => Array.from({ length: n }, (_, i) => [u + ru * Math.cos((i / n) * TAU + f), v + rv * Math.sin((i / n) * TAU + f)])
  const both = (p: Part, pts: Pt[], r: number, d: number) => prism(p, pts.map(([u, v]) => at(r - d)(u, v)), pts.map(([u, v]) => at(r + d)(u, v)))
  /** A heart, its point down, standing on the chariot's side: a carved rim round a painted field. */
  const heart = (u: number, v: number, w: number, h: number): Pt[] => ([[0, -0.5], [0.3, -0.24], [0.46, 0.1], [0.42, 0.38], [0.22, 0.5], [0, 0.4], [-0.22, 0.5], [-0.42, 0.38], [-0.46, 0.1], [-0.3, -0.24]] as Pt[]).map(([x, y]) => [u + x * w, v + y * h])
  const n = detail ? 10 : 8
  for (const [r, f] of detail ? [[7.05, 1], [5.3, -1]] : [[7.05, 1]]) {
    const out = mul(o, f), rail = S[detail ? 'copper' : 'gold']
    const panel = (q: Part, pts: Pt[], d: number, dir: V3) => { for (const t of triangulate(pts)) face(q, t as Pt[], at(r + d), dir) }
    both(rail, [[-1, 0.3], [-0.5, 0.16], [0.6, 0.16], [1.15, 0.24], [1.24, 0.46], [0.8, 0.52], [-0.95, 0.56]], r, 0.05)
    for (const [u, v, w, h, rim] of [[-0.6, 0.93, 0.98, 0.98, 'maroon'], [0.38, 0.84, 0.84, 0.84, 'copper']] as [number, number, number, number, K][]) {
      const edge = heart(u, v, w, h)
      panel(S[rim], edge, f * 0.06, out); panel(S[rim], edge, -f * 0.05, mul(out, -1))
      edge.forEach((a, i) => { const b = edge[(i + 1) % edge.length], m = add(at(0)((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), mul(at(0)(u, v - 0.05), -1)); poly(S[rim], [at(r + f * 0.06)(...a), at(r + f * 0.06)(...b), at(r - f * 0.05)(...b), at(r - f * 0.05)(...a)], m) })
      panel(S[detail ? 'blue' : 'white'], heart(u, v + 0.01, w * 0.76, h * 0.76), f * 0.075, out)
      if (detail) { // the painted figures: a seated woman and a cherub
        face(S.white, disc(u + 0.05, v + 0.12, 0.09, 0.09, 6), at(r + f * 0.085), out)
        face(S[u < 0 ? 'maroon' : 'white'], [[u - 0.22, v - 0.2], [u + 0.1, v - 0.24], [u + 0.16, v + 0.02], [u - 0.02, v + 0.06]], at(r + f * 0.085), out)
      }
    }
    for (const u of [-0.58, 0.45]) {
      both(S.teal, disc(u, 0.27, 0.26, 0.26, n), r + f * 0.09, 0.03)
      if (detail) { face(S.dark, disc(u, 0.27, 0.19, 0.19, 8), at(r + f * 0.125), out); face(S.gold, disc(u, 0.27, 0.08, 0.08, 6), at(r + f * 0.13), out) }
    }
  }
  const bench = (u0: number, u1: number, z0: number, z1: number, p: Part) => prism(p, [[u0, 5.3], [u1, 5.3], [u1, 7], [u0, 7]].map(([u, r]) => at(r)(u, z0)), [[u0, 5.3], [u1, 5.3], [u1, 7], [u0, 7]].map(([u, r]) => at(r)(u, z1)), 'a')
  bench(-0.85, -0.45, 0, 0.42, S.maroon); bench(-0.95, -0.85, 0, 1.1, S.maroon)
  if (detail) { bench(0.3, 0.65, 0, 0.42, S.maroon); bench(0.65, 0.73, 0, 0.95, S.maroon) }
}

// --------------------------------------------------------------- motion ----
const LOOP = 15, KEYS = 60, BOBS = 4, LIFT = 0.26, PHASES = 4
const times = Array.from({ length: KEYS + 1 }, (_, i) => (i / KEYS) * LOOP)
const spin: Quat[] = times.map((_, i) => axisAngle([0, 0, 1], (i / KEYS) * TAU))
const bob = (g: number) => times.map((_, i): V3 => [0, 0, 0.14 + (LIFT / 2) * (Math.sin((BOBS * i / KEYS + g / PHASES) * TAU))])

/** Bulbs overhead: what faces out and up under them is washed, and nothing outside the machine is. */
const washed = (_: V3, n: V3): number => (n[2] < -0.5 ? 0.15 : 0.55)
/** The same for what stands still: only the drum in the middle, not the pavilion. */
const drumWashed = (p: V3, n: V3): number => (Math.hypot(p[0], p[1]) < 2.9 && p[2] < 3 + G ? washed(p, n) : 0)

async function write(detail: boolean) {
  const fixed = newSet(), turn = newSet()
  pavilion(fixed, detail)
  drum(fixed, detail)
  // the jumpers: row, section; three places in a section and chariots in two of them
  const spots: { r: number; a: number; row: number; i: number }[] = []
  ROWS.forEach((r, row) => { for (let i = 0; i < N; i++) if (i % 9) spots.push({ r, a: REST + deg(20 * i + (row === 2 ? -3 : 0)), row, i }) })
  if (spots.length !== 48) throw new Error(`${spots.length} jumpers, not 48`)
  const herd = detail ? spots : spots.filter((s) => s.row === 0)
  const inner = detail ? Array.from({ length: 20 }, (_, i) => REST + (i / 20) * TAU) : []
  machine(turn, detail, [...herd.map((s): [number, number, number] => [s.r, s.a, detail ? 0.028 : 0.045]), ...inner.map((a): [number, number, number] => [INNER, a, 0.028])])

  const list = (s: Set, light = washed) => {
    const out = newSet()
    for (const k of Object.keys(M) as K[]) { const q = s[k], o = out[detail ? k : LOW[k] ?? k]; for (const f of ['pos', 'nrm', 'uv'] as const) for (const v of q[f]) o[f].push(v) }
    return (Object.keys(M) as K[]).filter((k) => out[k].triangles).map((k) => ({ part: out[k], material: /^(neon|lamp|window)/.test(M[k].name) ? M[k] : { ...M[k], floodlight: light } }))
  }
  const root = list(fixed, drumWashed)

  const nodes: NodeSpec[] = [{ name: 'carousel', translation: [0, 0, 0], parts: list(turn) }]
  const channels: ChannelSpec[] = [{ node: 0, path: 'rotation', values: spin }]
  for (let g = 0; g < PHASES; g++) { const v = bob(g); nodes.push({ name: `jumpers-${g}`, parent: 0, translation: v[0], parts: [] }); channels.push({ node: g + 1, path: 'translation', values: v }) }
  const breeds = (detail ? HERD : HERD_LOW).map(([c, m, t]) => { const s = newSet(); horse(s, c, m, t, detail); return list(s) })
  const pony = HERD.map(([c, m, t]) => { const s = newSet(); horse(s, c, m, t, false); return list(s) })
  const rotations = new Map<string, Quat>()
  const stand = (name: string, parent: number, r: number, a: number, parts: NodeSpec['parts']) => {
    rotations.set(name, axisAngle([0, 0, 1], a + Math.PI / 2))            // counter-clockwise, the way an American carousel turns
    nodes.push({ name, parent, translation: P(r, a, DECK + G), parts })
  }
  herd.forEach((s, j) => stand(`horse-${j + 1}`, 1 + ((s.i + s.row * 2) % PHASES), s.r, s.a, (s.row === 2 ? pony : breeds)[s.row === 0 ? [0, 0, 1, 0, 2, 0, 3, 1][s.i % 8] : (s.i + s.row) % 4]))
  inner.forEach((a, j) => stand(`stander-${j + 1}`, 0, INNER, a, pony[j % 4]))

  const glb = setRotations(writeGlb('The Grand Carousel', root, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 10.6 + G, osm: 'way/886367048',
  }, { nodes, animation: { name: 'ride', times, channels } }), rotations)
  const per = new Map<string, number>()
  for (const { part, material } of [...root, ...nodes.flatMap((n) => n.parts)]) per.set(material.name, (per.get(material.name) ?? 0) + part.triangles)
  const count = [...per.values()].reduce((a, b) => a + b, 0)
  if (count > (detail ? 40_000 : 5000) || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`Over budget: ${count} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/carowinds-grand-carousel${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${count} triangles, ${glb.length} bytes\n  ${[...per].map(([k, v]) => `${k} ${v}`).join(', ')}`)
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
