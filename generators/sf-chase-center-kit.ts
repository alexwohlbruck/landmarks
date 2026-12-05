/**
 * Shared kit for the Chase Center block at Mission Bay, San Francisco:
 * `sf-chase-center` (the arena), `sf-uber-hq-building-3` (the north tower on
 * Third and South Streets), `sf-uber-hq-building-4` (the south tower on Third
 * and 16th Streets) and `sf-thrive-city` (the pavilion, Che Fico, the retail
 * blocks, the podium terrace and stair, the spheres). Not a model itself:
 * importing it builds nothing. Original procedural geometry, CC0-1.0.
 *
 * Frame: every model of the block is written in one block frame, x east,
 * y north, z up, metres, origin at the arena's anchor (BLOCK_ANCHOR, the
 * drum's centre) on Terry A. François Blvd's grade. `save` shifts a model
 * to its own anchor before writing it, and `anchorAt` gives that anchor's
 * lng/lat the way the map places models (Web Mercator, scaled at the
 * anchor), so each model lands exactly where it stood when the block was one
 * model (PR #291).
 *
 * Materials (six, shared so the block reads as one set): one white for the
 * drum, roofs, copings and the pavilion disc; window for the arena's glass,
 * Building 3 and the storefronts; window-2 dark for Building 4; metal for
 * the bronze soffits and timber; chase-grey for cladding, joints, penthouses
 * and the sign letters; neon for the Chase octagon and the pavilion's LED
 * ribbon.
 *
 * OSM outlines fetched 2026-12; see each model's header for its evidence.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { prism, flat, offset, ccw, box, type XY } from './sf-de-young'
import clipping from 'polygon-clipping'

export { prism, flat, offset, ccw, box, type XY }

export const D2R = Math.PI / 180
/** The arena's anchor: the block frame's origin. */
export const BLOCK_ANCHOR = { lng: -122.38739618, lat: 37.76787393 }

// ───────────────────────────── OSM outlines ─────────────────────────────
// [lng, lat], closing point dropped.
export const OSM: Record<string, [number, number][]> = {
  '579646390': [[-122.3879220, 37.7683973], [-122.3878524, 37.7684405], [-122.3877999, 37.7684737], [-122.3877221, 37.7685076], [-122.3876306, 37.7685422], [-122.3875545, 37.7685648], [-122.3874512, 37.7685860], [-122.3873481, 37.7685990], [-122.3872554, 37.7686030], [-122.3871495, 37.7685987], [-122.3870511, 37.7685848], [-122.3869845, 37.7685712], [-122.3868974, 37.7685457], [-122.3868257, 37.7685161], [-122.3867498, 37.7684853], [-122.3866747, 37.7684408], [-122.3867756, 37.7683423], [-122.3867361, 37.7682984], [-122.3866868, 37.7682388], [-122.3866422, 37.7681679], [-122.3865983, 37.7680819], [-122.3865685, 37.7679970], [-122.3865480, 37.7679293], [-122.3865318, 37.7678391], [-122.3865279, 37.7677437], [-122.3865271, 37.7676509], [-122.3865487, 37.7675556], [-122.3865978, 37.7674489], [-122.3866560, 37.7673647], [-122.3867208, 37.7672789], [-122.3869056, 37.7673744], [-122.3870554, 37.7672864], [-122.3871173, 37.7672556], [-122.3872018, 37.7672290], [-122.3872960, 37.7672011], [-122.3873882, 37.7671845], [-122.3874794, 37.7671750], [-122.3875738, 37.7671732], [-122.3876725, 37.7671845], [-122.3877731, 37.7672025], [-122.3878517, 37.7672275], [-122.3879300, 37.7672619], [-122.3880158, 37.7673086], [-122.3880717, 37.7673502], [-122.3881352, 37.7674125], [-122.3881888, 37.7674712], [-122.3882398, 37.7675577], [-122.3882593, 37.7676242], [-122.3882787, 37.7676817], [-122.3882841, 37.7677528], [-122.3882827, 37.7678217], [-122.3883149, 37.7678248], [-122.3883049, 37.7678752], [-122.3882988, 37.7679250], [-122.3882882, 37.7679569], [-122.3882840, 37.7679696], [-122.3882728, 37.7679951], [-122.3882613, 37.7680210], [-122.3882412, 37.7680623], [-122.3882117, 37.7681164], [-122.3881808, 37.7681588], [-122.3881439, 37.7682087], [-122.3881064, 37.7682516], [-122.3880668, 37.7682897], [-122.3880252, 37.7683268], [-122.3879854, 37.7683573]],
  '1410182008': [[-122.3878147, 37.7688012], [-122.3878086, 37.7687286], [-122.3877939, 37.7685903], [-122.3878174, 37.7685813], [-122.3878589, 37.7685632], [-122.3879052, 37.7685399], [-122.3879495, 37.7685155], [-122.3879997, 37.7684837], [-122.3880849, 37.7684254], [-122.3881010, 37.7684095], [-122.3881540, 37.7683623], [-122.3881915, 37.7683221], [-122.3882123, 37.7683040], [-122.3882385, 37.7682924], [-122.3882699, 37.7682832], [-122.3889162, 37.7682534], [-122.3889820, 37.7684496], [-122.3890237, 37.7687143], [-122.3889599, 37.7687210], [-122.3887803, 37.7687453], [-122.3887826, 37.7687615], [-122.3887648, 37.7687628], [-122.3887648, 37.7687689], [-122.3882511, 37.7688000], [-122.3882182, 37.7687984], [-122.3881835, 37.7687885], [-122.3881721, 37.7687817]],
  '723344417': [[-122.3887803, 37.7687453], [-122.3889599, 37.7687210], [-122.3889820, 37.7684496], [-122.3889162, 37.7682534], [-122.3882699, 37.7682832], [-122.3882385, 37.7682924], [-122.3882123, 37.7683040], [-122.3881915, 37.7683221], [-122.3881540, 37.7683623], [-122.3881010, 37.7684095], [-122.3880849, 37.7684254], [-122.3880715, 37.7684387], [-122.3880655, 37.7684567], [-122.3880660, 37.7684772], [-122.3880711, 37.7684981], [-122.3885959, 37.7684662], [-122.3886180, 37.7684668], [-122.3886388, 37.7684699], [-122.3886576, 37.7684747], [-122.3886736, 37.7684821], [-122.3886884, 37.7684885], [-122.3887018, 37.7684996], [-122.3887139, 37.7685097], [-122.3887239, 37.7685219], [-122.3887313, 37.7685357], [-122.3887367, 37.7685479], [-122.3887420, 37.7685627]],
  '760209334': [[-122.3880711, 37.7684981], [-122.3881143, 37.7687120], [-122.3881204, 37.7687307], [-122.3881298, 37.7687466], [-122.3881419, 37.7687609], [-122.3881560, 37.7687721], [-122.3881721, 37.7687817], [-122.3881835, 37.7687885], [-122.3882182, 37.7687984], [-122.3882511, 37.7688000], [-122.3887648, 37.7687689], [-122.3887648, 37.7687628], [-122.3887826, 37.7687615], [-122.3887803, 37.7687453], [-122.3887420, 37.7685627], [-122.3887367, 37.7685479], [-122.3887313, 37.7685357], [-122.3887239, 37.7685219], [-122.3887139, 37.7685097], [-122.3887018, 37.7684996], [-122.3886884, 37.7684885], [-122.3886736, 37.7684821], [-122.3886576, 37.7684747], [-122.3886388, 37.7684699], [-122.3886180, 37.7684668], [-122.3885959, 37.7684662]],
  '760209331': [[-122.3878086, 37.7687286], [-122.3878147, 37.7688012], [-122.3881721, 37.7687817], [-122.3881560, 37.7687721], [-122.3881419, 37.7687609], [-122.3881298, 37.7687466], [-122.3881204, 37.7687307], [-122.3881143, 37.7687120], [-122.3880711, 37.7684981], [-122.3880660, 37.7684772], [-122.3880655, 37.7684567], [-122.3880715, 37.7684387], [-122.3880849, 37.7684254], [-122.3879997, 37.7684837], [-122.3880232, 37.7687164]],
  '760209332': [[-122.3880232, 37.7687164], [-122.3879997, 37.7684837], [-122.3879495, 37.7685155], [-122.3879052, 37.7685399], [-122.3878589, 37.7685632], [-122.3878174, 37.7685813], [-122.3877939, 37.7685903], [-122.3878086, 37.7687286]],
  '760209333': [[-122.3889599, 37.7687210], [-122.3890237, 37.7687143], [-122.3889820, 37.7684496]],
  '1410183655': [[-122.3887984, 37.7671310], [-122.3888245, 37.7671400], [-122.3888518, 37.7671546], [-122.3888768, 37.7671750], [-122.3888922, 37.7671962], [-122.3889023, 37.7672296], [-122.3889261, 37.7672270], [-122.3889745, 37.7674928], [-122.3889050, 37.7676446], [-122.3883246, 37.7676804], [-122.3883122, 37.7675842], [-122.3882960, 37.7675251], [-122.3882666, 37.7674686], [-122.3882264, 37.7674072], [-122.3881866, 37.7673691], [-122.3881375, 37.7673266], [-122.3881030, 37.7673027], [-122.3880862, 37.7672874], [-122.3880762, 37.7672693], [-122.3880702, 37.7672448], [-122.3880665, 37.7671759], [-122.3881766, 37.7671686], [-122.3882645, 37.7671629], [-122.3887551, 37.7671308]],
  '579646392': [[-122.3889023, 37.7672296], [-122.3889439, 37.7674307], [-122.3889308, 37.7674313], [-122.3889321, 37.7674387], [-122.3884423, 37.7674681], [-122.3884188, 37.7674681], [-122.3884014, 37.7674644], [-122.3883826, 37.7674596], [-122.3883665, 37.7674533], [-122.3883518, 37.7674458], [-122.3883377, 37.7674368], [-122.3883256, 37.7674257], [-122.3883136, 37.7674103], [-122.3883042, 37.7673934], [-122.3882981, 37.7673780], [-122.3882579, 37.7671819], [-122.3882680, 37.7671803], [-122.3882645, 37.7671629], [-122.3881766, 37.7671686], [-122.3880665, 37.7671759], [-122.3880702, 37.7672448], [-122.3880762, 37.7672693], [-122.3880862, 37.7672874], [-122.3881030, 37.7673027], [-122.3881375, 37.7673266], [-122.3881866, 37.7673691], [-122.3882264, 37.7674072], [-122.3882666, 37.7674686], [-122.3882960, 37.7675251], [-122.3883122, 37.7675842], [-122.3883246, 37.7676804], [-122.3889050, 37.7676446], [-122.3889745, 37.7674928], [-122.3889261, 37.7672270]],
  '760209321': [[-122.3889023, 37.7672296], [-122.3888922, 37.7671962], [-122.3888768, 37.7671750], [-122.3888518, 37.7671546], [-122.3888245, 37.7671400], [-122.3887984, 37.7671310], [-122.3887551, 37.7671308], [-122.3882645, 37.7671629], [-122.3882680, 37.7671803], [-122.3882579, 37.7671819], [-122.3882981, 37.7673780], [-122.3883042, 37.7673934], [-122.3883136, 37.7674103], [-122.3883256, 37.7674257], [-122.3883377, 37.7674368], [-122.3883518, 37.7674458], [-122.3883665, 37.7674533], [-122.3883826, 37.7674596], [-122.3884014, 37.7674644], [-122.3884188, 37.7674681], [-122.3884423, 37.7674681], [-122.3889321, 37.7674387], [-122.3889308, 37.7674313], [-122.3889439, 37.7674307]],
  '760209330': [[-122.3877188, 37.7688325], [-122.3877127, 37.7687339], [-122.3877295, 37.7687334], [-122.3877282, 37.7687064], [-122.3876303, 37.7687138], [-122.3876376, 37.7687843], [-122.3875404, 37.7687917], [-122.3875625, 37.7686560], [-122.3873731, 37.7686673], [-122.3872145, 37.7686767], [-122.3872175, 37.7687031], [-122.3872219, 37.7687419], [-122.3872051, 37.7687429], [-122.3872186, 37.7688633]],
  '760209329': [[-122.3871160, 37.7688696], [-122.3871112, 37.7688205], [-122.3871039, 37.7687466], [-122.3868571, 37.7686989], [-122.3868323, 37.7687869], [-122.3867244, 37.7687938], [-122.3866574, 37.7687813], [-122.3865078, 37.7687535], [-122.3864830, 37.7688288], [-122.3864923, 37.7689041], [-122.3867210, 37.7688929], [-122.3867217, 37.7689030], [-122.3868430, 37.7688982], [-122.3868410, 37.7688860]],
  '760209327': [[-122.3867361, 37.7682984], [-122.3866458, 37.7683559], [-122.3865983, 37.7683862], [-122.3866325, 37.7684127], [-122.3866700, 37.7684376], [-122.3866747, 37.7684408], [-122.3867756, 37.7683423]],
  '760209335': [[-122.3889264, 37.7680750], [-122.3889392, 37.7680745], [-122.3889513, 37.7680697], [-122.3889667, 37.7680629], [-122.3889788, 37.7680538], [-122.3889895, 37.7680438], [-122.3890002, 37.7680273], [-122.3890123, 37.7680077], [-122.3890203, 37.7679860], [-122.3890250, 37.7679632], [-122.3890277, 37.7679409], [-122.3890277, 37.7679171], [-122.3890250, 37.7678943], [-122.3890176, 37.7678710], [-122.3890056, 37.7678482], [-122.3889935, 37.7678275], [-122.3889781, 37.7678068], [-122.3889647, 37.7677941], [-122.3889492, 37.7677846], [-122.3889345, 37.7677777], [-122.3889204, 37.7677734], [-122.3889124, 37.7677724], [-122.3889033, 37.7677726], [-122.3888939, 37.7677737], [-122.3888835, 37.7677769], [-122.3888715, 37.7677819], [-122.3888594, 37.7677896], [-122.3888470, 37.7678005], [-122.3888363, 37.7678124], [-122.3888265, 37.7678283], [-122.3888175, 37.7678492], [-122.3888125, 37.7678699], [-122.3888098, 37.7678930], [-122.3888094, 37.7679173], [-122.3888104, 37.7679433], [-122.3888165, 37.7679680], [-122.3888225, 37.7679873], [-122.3888312, 37.7680059], [-122.3888393, 37.7680199], [-122.3888503, 37.7680348], [-122.3888617, 37.7680469], [-122.3888772, 37.7680586], [-122.3888949, 37.7680674], [-122.3889073, 37.7680719], [-122.3889184, 37.7680745]],
  '1372789570': [[-122.3865314, 37.7681092], [-122.3865347, 37.7681387], [-122.3865480, 37.7682556], [-122.3865519, 37.7682893], [-122.3865750, 37.7684933], [-122.3864610, 37.7685014], [-122.3864223, 37.7681162]],
  '1372789557': [[-122.3865312, 37.7681021], [-122.3865304, 37.7680961], [-122.3865283, 37.7680763], [-122.3864097, 37.7680846], [-122.3864126, 37.7681104]],
  '1372789560': [[-122.3864932, 37.7680491], [-122.3864076, 37.7680554], [-122.3864106, 37.7680816], [-122.3864963, 37.7680753]],
  '1372789561': [[-122.3864333, 37.7678130], [-122.3864239, 37.7677241], [-122.3863820, 37.7677278], [-122.3863877, 37.7678147]],
  '1372789569': [[-122.3864239, 37.7677241], [-122.3864358, 37.7676298], [-122.3863903, 37.7676248], [-122.3863806, 37.7676770], [-122.3863820, 37.7677278]],
}
const KX = Math.cos(BLOCK_ANCHOR.lat * D2R) * 111320, KY = 111320
/** An OSM outline in the block frame, counter-clockwise. */
export const ring = (id: string): XY[] => ccw(OSM[id].map(([lng, lat]) => [(lng - BLOCK_ANCHOR.lng) * KX, (lat - BLOCK_ANCHOR.lat) * KY] as XY))
/** The area centroid of an OSM outline in the block frame. */
export function centroid(id: string): XY {
  const g = ring(id)
  let a = 0, cx = 0, cy = 0
  for (let i = 0; i < g.length; i++) {
    const [x0, y0] = g[i], [x1, y1] = g[(i + 1) % g.length], c = x0 * y1 - x1 * y0
    a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
  }
  return [cx / (3 * a), cy / (3 * a)]
}

// ───────────────────────────── materials ─────────────────────────────
export type Mat = { part: Part; material: MaterialSpec }
export const M = {
  // one white for the drum's panels and the roof membrane (six materials at most)
  white: finish('chase-white', 0xe6e8e6),
  // the arena's glass and Building 3's green-grey glass
  glass: { ...PALETTE.window, color: 0x7b979c },
  // Building 4's dark reflective glass
  dark: windowVariant(2, 0x4f6479),
  bronze: { ...PALETTE.metal, color: 0x8f6f52 },
  // dark grey: the podium's cladding, penthouses, joints, the sign letters
  grey: finish('chase-grey', 0x565c64),
  neon: finish('neon-chase', 0x2f6dc0),
}
export type Parts = { white: Part; glass: Part; dark: Part; bronze: Part; grey: Part; neon: Part }
export const newParts = (): Parts => ({ white: new Part(), glass: new Part(), dark: new Part(), bronze: new Part(), grey: new Part(), neon: new Part() })
export const mats = (p: Parts): Mat[] => (Object.keys(M) as (keyof Parts)[]).map((k) => ({ part: p[k], material: M[k] }))

// ───────────────────────────── the drum's plan ─────────────────────────────
// Rim radius every 5 degrees from east, anticlockwise, lidar, with the prows
// taken out (the arena adds them back). The podium follows it too.
const RIM_BASE = [78.9, 78.2, 77.1, 76.6, 76.6, 76.1, 76.2, 76.9, 77.0, 77.3, 77.6, 77.9, 78.2, 78.4, 78.5, 78.6, 78.6, 78.5,
  78.4, 78.3, 78.1, 77.2, 76.0, 75.7, 75.0, 74.4, 73.9, 73.5, 73.1, 73.2, 73.9, 73.9, 73.4, 73.5, 74.8, 75.2,
  76.0, 77.2, 77.4, 78.4, 78.7, 79.4, 80.3, 81.0, 81.6, 82.0, 82.2, 81.9, 81.9, 82.3, 81.9, 80.7, 80.2, 79.3,
  78.9, 78.2, 77.1, 76.6, 75.5, 74.3, 73.9, 73.2, 73.8, 74.4, 75.0, 75.6, 76.2, 76.8, 77.3, 77.8, 78.3, 78.6]
const SMOOTH = RIM_BASE.map((r, i, a) => (a[(i + 71) % 72] + 2 * r + a[(i + 1) % 72]) / 4)
export const deg = (t: number) => ((t / D2R) % 360 + 360) % 360
/** Base rim radius at angle t (radians), cosine-interpolated. */
export function R(t: number) {
  const f = deg(t) / 5, i = Math.floor(f) % 72, u = f - Math.floor(f)
  const a = SMOOTH[i], b = SMOOTH[(i + 1) % 72], w = (1 - Math.cos(Math.PI * u)) / 2
  return a + (b - a) * w
}

// The arena's prow tips (degrees from east, anticlockwise, lidar) and its
// bay-side glass front between them. The podium's terrace runs in to it.
export const NE_TIP = 43, SE_TIP = -48
const E_MID = (SE_TIP + NE_TIP) / 2, E_HALF = (NE_TIP - SE_TIP) / 2
const sdeg = (t: number) => deg(t + Math.PI) - 180
/** The bay-side glass top's offset from R: flatter than the rim, so deepest in the middle. */
export const gTop = (t: number) => { const u = Math.min(1, Math.abs(sdeg(t) - E_MID) / E_HALF); return -4.6 + 4.4 * Math.pow(u, 3) }
export const G_Z0 = 7.2, G_Z1 = 24, G_LEAN = 2.6
/** The bay-side glass's offset at height z (it leans out as it rises). */
export const gAt = (t: number, z: number) => gTop(t) - G_LEAN * (1 - (z - G_Z0) / (G_Z1 - G_Z0))

/** The podium's terrace height (Thrive City), which Building 3's low retail part matches. */
export const PODIUM_TOP = 8.5

// ───────────────────────────── helpers ─────────────────────────────
/** Round off a ring's curved corners (runs of short edges) by corner cutting. */
export function smooth(g: XY[], passes = 2): XY[] {
  let r = g
  for (let k = 0; k < passes; k++) {
    const out: XY[] = []
    for (let i = 0; i < r.length; i++) {
      const p = r[(i + r.length - 1) % r.length], c = r[i], nx = r[(i + 1) % r.length]
      const l0 = Math.hypot(c[0] - p[0], c[1] - p[1]), l1 = Math.hypot(nx[0] - c[0], nx[1] - c[1])
      if (l0 < 7 && l1 < 7) out.push([c[0] * 0.75 + p[0] * 0.25, c[1] * 0.75 + p[1] * 0.25], [c[0] * 0.75 + nx[0] * 0.25, c[1] * 0.75 + nx[1] * 0.25])
      else out.push(c)
    }
    r = out
  }
  return r
}
export function triArea(a: V3, b: V3, c: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  return Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2
}
export function facing(part: Part, a: V3, b: V3, c: V3, want: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  if (Math.hypot(n[0], n[1], n[2]) < 1e-8) return
  if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0) part.tri(a, b, c)
  else part.tri(a, c, b)
}
/** Outward normal of a counter-clockwise ring's edge a→b. */
export function edgeNormal(a: XY, b: XY): XY {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
}
/** A vertical wall a→b, facing right of a→b (outward on a ccw ring). */
export function wallQuad(part: Part, a: XY, b: XY, z0: number, z1: number) {
  if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-4) return
  part.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
}
/** A downward-facing quad between an edge and its inset copy. */
export function soffitQuad(part: Part, a: XY, b: XY, ia: XY, ib: XY, z: number) {
  part.quad([a[0], a[1], z], [ia[0], ia[1], z], [ib[0], ib[1], z], [b[0], b[1], z])
}
/** A plane rectangle: origin o, along u from s0 to s1, up from z0 to z1, facing n. */
export function quadPlane(part: Part, o: V3, u: V3, n: V3, s0: number, s1: number, z0: number, z1: number) {
  const A: V3 = [o[0] + u[0] * s0, o[1] + u[1] * s0, z0], B: V3 = [o[0] + u[0] * s1, o[1] + u[1] * s1, z0]
  const C: V3 = [B[0], B[1], z1], D: V3 = [A[0], A[1], z1]
  facing(part, A, B, C, n); facing(part, A, C, D, n)
}
/** A round column. */
export function column(part: Part, c: XY, r: number, z0: number, z1: number, n: number) {
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    const n0: V3 = [Math.cos(a0), Math.sin(a0), 0], n1: V3 = [Math.cos(a1), Math.sin(a1), 0]
    const A: V3 = [c[0] + r * n0[0], c[1] + r * n0[1], z0], B: V3 = [c[0] + r * n1[0], c[1] + r * n1[1], z0]
    part.tri(A, B, [B[0], B[1], z1], undefined, undefined, undefined, [n0, n1, n1])
    part.tri(A, [B[0], B[1], z1], [A[0], A[1], z1], undefined, undefined, undefined, [n0, n1, n0])
  }
}
/** A band on a ring's walls, `d` proud of them. */
export function ringBand(part: Part, g: XY[], z0: number, z1: number, d: number) {
  const o = d ? offset(g, d) : g
  for (let i = 0; i < o.length; i++) wallQuad(part, o[i], o[(i + 1) % o.length], z0, z1)
}
export function ringCap(part: Part, inner: XY[], outer: XY[], z: number) {
  for (let i = 0; i < inner.length; i++) {
    const j = (i + 1) % inner.length
    part.quad([...inner[i], z], [...outer[i], z], [...outer[j], z], [...inner[j], z])
  }
}
/** Storefront glass on an outer wall. */
export function storefront(glass: Part, a: XY, b: XY, z0: number, z1: number) {
  const n = edgeNormal(a, b), d = 0.05
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.min(1.2, len * 0.1)
  const u: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
  const A: XY = [a[0] + u[0] * m + n[0] * d, a[1] + u[1] * m + n[1] * d], B: XY = [b[0] - u[0] * m + n[0] * d, b[1] - u[1] * m + n[1] * d]
  wallQuad(glass, A, B, z0, z1)
}
/** A low retail block: grey walls, a white roof, storefront bands at street level and on the upper floor. */
export function retailBlock(p: Parts, g: XY[], h: number, upper: boolean) {
  prism(p.grey, g, 0, h, p.white, 0.3)
  ringBand(p.glass, g, 0.6, 4.6, 0.05)
  if (upper) ringBand(p.glass, g, 9.2, 12.2, 0.05)
}

// ───────────────────────────── the Uber towers ─────────────────────────────
/**
 * An Uber office tower: a five-storey wing and the tall block, a colonnade
 * at the base, floor lines, a penthouse. Building 3 has deep grey spandrels
 * and white fins (no slot); Building 4 thin light lines, mullions and a
 * timber band (slot).
 */
export function officeTower(p: Parts, detail: boolean, tall: XY[], wing: XY[], hTall: number, hWing: number, ph: [number, number, number, number], hPh: number, slot: { a: XY; b: XY; at: number } | null, gl: Part) {
  const roof = p.white
  const G = 5.5, FL = 4.2
  const u = clipping.union([[...tall, tall[0]]] as any, [[...wing, wing[0]]] as any) as any
  const core: XY[] = ccw((u[0][0] as XY[]).slice(0, -1))
  // the colonnade: glass set back under the floors above, a timber soffit
  prism(gl, offset(core, -2.5), 0, G, null)
  flat(p.bronze, core, G, false)
  if (detail) colonnade(p.grey, core, 1.0, G)
  // the floors
  prism(gl, tall, G, hTall, roof, 0.5)
  prism(gl, wing, G, hWing, roof, 0.4)
  // parapets: a white coping round the roofs
  ringBand(p.white, wing, hWing - 0.9, hWing - 0.4, 0.06)
  ringBand(p.white, tall, hTall - 1.2, hTall - 0.5, 0.06)
  // floor lines: every floor in the detail model, every third in the low
  // Building 3 has deep grey spandrels, Building 4 thin light lines
  const sp = !slot, lm = sp ? p.grey : roof, hw = sp ? 0.55 : 0.25
  for (let z = G + FL, k = 1; z < hTall - 2; z += FL, k++) {
    if (!detail && k % (sp ? 2 : 3)) continue
    if (z < hWing - 2) ringBand(lm, wing, z - hw, z + hw, 0.06)
    ringBand(lm, tall, z - hw, z + hw, 0.06)
  }
  if (detail && sp) { fins(p.white, tall, G, hTall - 1.2, 3.0); fins(p.white, wing, G, hWing - 1.0, 3.0) }
  else if (detail) { mullions(roof, tall, G, hTall - 1.2, 8.4); mullions(roof, wing, G, hWing - 1.0, 8.4) }
  // the penthouse
  box(p.grey, [ph[0], ph[1], (hTall + hPh) / 2], ph[2], ph[3], (hPh - hTall) / 2, 3.3 * D2R, roof, 0.3)
  // timber: the roof's fascia, and the band up Building 4's 16th St face by the curved corner
  if (detail) { const fa = offset(tall, 0.7); prism(p.white, fa, hTall - 0.2, hTall + 0.4, null); flat(p.bronze, fa, hTall - 0.2, false); ringCap(p.white, tall, fa, hTall + 0.4) }
  if (slot) {
    const { a, b, at } = slot, n = edgeNormal(a, b), len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const d: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], c: XY = [a[0] + (b[0] - a[0]) * at, a[1] + (b[1] - a[1]) * at]
    const p0: XY = [c[0] - d[0] * 4.5 + n[0] * 0.15, c[1] - d[1] * 4.5 + n[1] * 0.15], p1: XY = [c[0] + d[0] * 4.5 + n[0] * 0.15, c[1] + d[1] * 4.5 + n[1] * 0.15]
    wallQuad(p.bronze, p0, p1, G, hTall - 0.3)
  }
}
function colonnade(part: Part, core: XY[], inset: number, h: number) {
  const path = offset(core, -inset)
  let carry = 0
  for (let i = 0; i < path.length; i++) {
    const a = path[i], b = path[(i + 1) % path.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    let s = carry
    while (s < l) { const u = s / l; column(part, [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], 0.45, 0, h, 6); s += 9 }
    carry = s - l
  }
}
/** Vertical fins standing 0.5 m off the glass. */
function fins(part: Part, g: XY[], z0: number, z1: number, every: number) {
  let carry = every / 2
  for (let i = 0; i < g.length; i++) {
    const a = g[i], b = g[(i + 1) % g.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = edgeNormal(a, b), d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    let s = carry
    while (s < l) {
      const c: XY = [a[0] + d[0] * s, a[1] + d[1] * s], w = 0.12, dp = 0.5
      const p0: XY = [c[0] - d[0] * w, c[1] - d[1] * w], p1: XY = [c[0] + d[0] * w, c[1] + d[1] * w]
      const q0: XY = [p0[0] + n[0] * dp, p0[1] + n[1] * dp], q1: XY = [p1[0] + n[0] * dp, p1[1] + n[1] * dp]
      wallQuad(part, q0, q1, z0, z1); wallQuad(part, p0, q0, z0, z1); wallQuad(part, q1, p1, z0, z1)
      s += every
    }
    carry = s - l
  }
}
function mullions(part: Part, g: XY[], z0: number, z1: number, every: number) {
  let carry = every / 2
  for (let i = 0; i < g.length; i++) {
    const a = g[i], b = g[(i + 1) % g.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = edgeNormal(a, b), d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    let s = carry
    while (s < l) {
      const c: XY = [a[0] + d[0] * s + n[0] * 0.07, a[1] + d[1] * s + n[1] * 0.07]
      wallQuad(part, [c[0] - d[0] * 0.18, c[1] - d[1] * 0.18], [c[0] + d[0] * 0.18, c[1] + d[1] * 0.18], z0, z1)
      s += every
    }
    carry = s - l
  }
}

// ───────────────────────────── placement and writing ─────────────────────────────
/**
 * The lng/lat of a point `o` metres (east, north) from BLOCK_ANCHOR, as the
 * map places models: Web Mercator, metres scaled at the block anchor.
 */
export function anchorAt(o: XY): { lng: number; lat: number } {
  const merc = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * D2R) / 2))
  const EARTH = 6371008.8, phi0 = BLOCK_ANCHOR.lat * D2R
  // a metre in Mercator radians at the anchor
  const unit = 1 / (EARTH * Math.cos(phi0))
  const lng = BLOCK_ANCHOR.lng + (o[0] * unit) / D2R
  const y = merc(BLOCK_ANCHOR.lat) + o[1] * unit
  const lat = (2 * Math.atan(Math.exp(y)) - Math.PI / 2) / D2R
  return { lng, lat }
}

/** Shift a block-frame model so that `o` (east, north, metres) becomes its origin. */
function shift(parts: Mat[], o: XY) {
  // Part stores the glTF frame: (x, y, z)_map → (x, z, -y)
  for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] -= o[0]; part.pos[i + 2] += o[1] }
}

export type SaveOpts = { name: string; origin: XY; elevation: number; height: number; maxTris: number; maxBytes: number }
export async function save(file: string, parts: Mat[], o: SaveOpts) {
  const used = parts.filter((m) => m.part.triangles > 0)
  const tris = used.reduce((n, m) => n + m.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  if (tris > o.maxTris) throw new Error(`${file}: triangle budget exceeded: ${tris}`)
  shift(used, o.origin)
  const a = anchorAt(o.origin)
  const glb = writeGlb(o.name, used, {
    license: 'CC0-1.0', bearing: 0, elevation: o.elevation, anchor: [a.lat, a.lng], height: o.height,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  })
  if (glb.length > o.maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes; ` + used.map((m) => `${m.material.name} ${m.part.triangles}`).join(', '))
}
