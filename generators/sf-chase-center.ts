/**
 * Chase Center, San Francisco: the Warriors' arena at Mission Bay and the
 * whole block it stands on, between Third Street (west), South Street
 * (north), Terry A. François Boulevard (east) and 16th Street (south): the
 * white drum of stepped bands under its rim, the two spiralling prows with
 * bronze soffits, the glass fronts to the bay and to Thrive City, the
 * shallow roof; the two Uber office towers on Third Street (Buildings 3 and
 * 4) with their five-storey wings, colonnades and penthouses; the two-storey
 * retail podium with its terraces along South Street and the bay side; the
 * Thrive City pavilion. Original procedural geometry, CC0-1.0.
 *   bun generators/sf-chase-center.ts
 * writes models/sf-chase-center.glb (low) and models/sf-chase-center.detail.glb.
 *
 * Evidence (open sources only):
 * - OSM outlines and parts, fetched 2026-12: arena way/579646390; Uber
 *   Building 3 way/1410182008 with parts 723344417 (wing), 760209334 (tower),
 *   760209331/332/333 (low retail); Building 4 way/1410183655 with parts
 *   579646392 (wing), 760209321 (tower); Thrive City 1372789570 (Che Fico),
 *   760209329, 760209330, 760209327 (north-east prow blade), 760209335 (the
 *   pavilion) and parts 1372789557/560 (canopies), 1372789561/569 (stairs).
 *   Left out, across the streets: 1047709622 and its bridges 1047709619/620,
 *   899281899 and its parts, 84821722/84821715, the garages 27369503 and
 *   84808580, 1340902907 (UCSF).
 * - Heights: USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023), DSM minus 3.4 m
 *   (Terry François Blvd, NAVD88). Rim 18.5-25.5 m rising to the north-west,
 *   roof crown 37-38 m; the prows are spiral steps of the rim at about 43 and
 *   312 degrees (from east, anticlockwise), standing up to 16 m proud; the
 *   bands under the rim step out about 1 m at 30 m and 2 m at 19-25 m;
 *   Building 3 roof 49 m (penthouse 54.5), Building 4 roof 50.5 m (penthouse
 *   55), both wings 27.5 m; a two-storey podium, top 8.5 m, runs round the
 *   north and east and is not mapped in OSM.
 * - Published facts: MANICA Architecture design architect, Kendall Heaton
 *   Associates architect of record, Gensler interiors; opened 6 Sept 2019,
 *   18,064 seats. The 1655/1725 Third St towers are 11 storeys.
 * - Photos (Wikimedia Commons): Christopher Michel "Chase Center - Warriors"
 *   (CC BY 2.0, aerial from the SSE); Tony Wasserman "Chase Center - East
 *   Side" (CC BY-SA 2.0); Dale Cruse "Chase Center San Francisco" (CC BY 2.0);
 *   9yz "Chase Center Thrive City & West Plaza - May 2025" and "UCSF-Chase
 *   Center Station - May 2025 Aerial (1)" (CC BY 4.0); Gregory Varnum "Chase
 *   Center - July 2019" 7561, 7576, 7605, 7729, 7753, 7904 (CC BY-SA 4.0).
 * Estimates: band depths and leans, glass set-backs, soffit depths, the
 * prow layer heights, the screen size, the pavilion's ribbon, floor height
 * 4.2 m, the colonnade depth (2.5 m), the penthouse plans, the roof logo
 * size (read off the aerial photo).
 * Placement: elevation 2.6 in the catalog. Mapterhorn dips about 2.5 m
 *   inside the drum (the bowl), and the map puts y = 0 at the lowest ground
 *   under the footprint, which would sink the whole block below the drawn
 *   streets; 2.6 m puts z = 0 back on Terry Francois Blvd (Third St and the
 *   plaza then sit 0.4-1 m into the drawn ground, as the real streets are
 *   about 0.9 m higher there).
 * Materials (six): one white for the drum and the roof membrane; window for
 *   the arena's glass and Building 3; window-2 dark for Building 4; metal
 *   for the bronze soffits and timber; chase-grey for cladding, joints and
 *   the sign letters (charcoal by day, unlit at night); neon for the Chase
 *   octagon and the pavilion's LED ribbon.
 * Doubts: the drum's panel pattern and the octagon logo are simplified;
 * the core-and-shell architect of the towers is unconfirmed; the podium
 * edge on the bay side is read from lidar alone; no night photo was found,
 * so the lit glass and the blue signage are a guess.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { prism, flat, offset, ccw, box, type XY } from './sf-de-young'
import { Pen, strokes } from './lettering'
import clipping from 'polygon-clipping'

const BEARING = 0
const ANCHOR = { lng: -122.38739618, lat: 37.76787393 }
const D2R = Math.PI / 180

// ───────────────────────────── OSM outlines ─────────────────────────────
// [lng, lat], closing point dropped.
const OSM: Record<string, [number, number][]> = {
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
const KX = Math.cos(ANCHOR.lat * D2R) * 111320, KY = 111320
const ring = (id: string): XY[] => ccw(OSM[id].map(([lng, lat]) => [(lng - ANCHOR.lng) * KX, (lat - ANCHOR.lat) * KY] as XY))

// ───────────────────────────── materials ─────────────────────────────
type Mat = { part: Part; material: MaterialSpec }
const M = {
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

// ───────────────────────────── the drum's plan ─────────────────────────────
// Rim radius every 5 degrees from east, anticlockwise, lidar, with the prows
// taken out (they are added back as PROW below).
const RIM_BASE = [78.9, 78.2, 77.1, 76.6, 76.6, 76.1, 76.2, 76.9, 77.0, 77.3, 77.6, 77.9, 78.2, 78.4, 78.5, 78.6, 78.6, 78.5,
  78.4, 78.3, 78.1, 77.2, 76.0, 75.7, 75.0, 74.4, 73.9, 73.5, 73.1, 73.2, 73.9, 73.9, 73.4, 73.5, 74.8, 75.2,
  76.0, 77.2, 77.4, 78.4, 78.7, 79.4, 80.3, 81.0, 81.6, 82.0, 82.2, 81.9, 81.9, 82.3, 81.9, 80.7, 80.2, 79.3,
  78.9, 78.2, 77.1, 76.6, 75.5, 74.3, 73.9, 73.2, 73.8, 74.4, 75.0, 75.6, 76.2, 76.8, 77.3, 77.8, 78.3, 78.6]
const SMOOTH = RIM_BASE.map((r, i, a) => (a[(i + 71) % 72] + 2 * r + a[(i + 1) % 72]) / 4)
const deg = (t: number) => ((t / D2R) % 360 + 360) % 360
/** Base rim radius at angle t (radians), cosine-interpolated. */
function R(t: number) {
  const f = deg(t) / 5, i = Math.floor(f) % 72, u = f - Math.floor(f)
  const a = SMOOTH[i], b = SMOOTH[(i + 1) % 72], w = (1 - Math.cos(Math.PI * u)) / 2
  return a + (b - a) * w
}
/** A smooth table in degrees → value, wrapping. */
function table(pts: [number, number][]) {
  return (t: number) => {
    const d = deg(t)
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, va] = pts[i], [b, vb] = pts[i + 1]
      if (d >= a && d <= b) { const u = (d - a) / (b - a), w = (1 - Math.cos(Math.PI * u)) / 2; return va + (vb - va) * w }
    }
    return pts[0][1]
  }
}
// The prows: how far the rim band stands out from the drum (lidar).
const NE_TIP = 43, SE_TIP = -48
function PROW(t: number) {
  const d = deg(t)
  if (d >= NE_TIP - 1e-6 && d <= 105) return 15 * Math.pow(1 - (d - NE_TIP) / (105 - NE_TIP), 1.4)
  if (d >= 312 - 1e-6) return 16.5 * Math.pow(1 - (d - 312) / 48, 1.4)
  return 0
}
// Top of the lowest (widest) white band, rising on the north-west (lidar ledges).
const Z_C = table([[0, 19], [43, 20], [70, 21], [100, 23], [120, 25], [160, 25.5], [184, 24], [210, 21.5], [240, 19.5], [270, 18.5], [300, 18.5], [330, 19], [360, 19]])
const TOP = 37.4

type Prof = { pts: [number, number][]; mats: Part[] } // (offset from R, z) bottom to top; a material per segment

/** The detail roof's rings: (fraction of the way out to the gutter, height). */
const DETAIL_ROOF_RINGS: [number, number][] = [[1, 38.1], [0.8, 39.6], [0.58, 40.6], [0.33, 41.3], [0, 41.6]]
const P = (t: number, o: number, z: number): V3 => { const r = R(t) + o; return [r * Math.cos(t), r * Math.sin(t), z] }
function nOut(t: number): [number, number] {
  const e = 0.004, a = P(t - e, 0, 0), b = P(t + e, 0, 0)
  const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty)
  return [ty / l, -tx / l]
}

// ───────────────────────────── build ─────────────────────────────
export function build(detail: boolean): Mat[] {
  const white = new Part(), glass = new Part(), dark = new Part(), bronze = new Part(), grey = new Part(), neon = new Part()
  const roof = white // the roof membrane reads as the same pale finish

  // ── the drum: profiles round it, sector by sector ──
  const zA = 32.5
  /** The side profile (white bands), with the prow folded in by e. */
  function side(t: number): Prof {
    const e = PROW(t), f = Math.min(1, e / 4)
    const zAp = zA + (21 - zA) * f
    const zB = Math.min(Z_C(t) + 6.5, 29.5, zAp - 2.5)
    const zC = Math.min(Z_C(t), zB - 3)
    const Dd = 2.0, Cc = 1.3, Bb = 0.6, Ln = 0.6, g = 0.45, gi = 0.3 // each band leans in 0.6 m from its foot
    const eo = e + 0.5 * f
    const pts: [number, number][] = [
      [-4, 0], [-4, 6.8], [Dd + Ln, 7.6], [Dd, zC - g], [Cc - gi, zC - g], [Cc - gi, zC], [Cc + Ln, zC], [Cc, zB - g], [Bb - gi, zB - g], [Bb - gi, zB],
      [Bb + Ln, zB], [Bb, zAp - g * (1 - f)], [-gi * (1 - f) + Bb * f, zAp - g * (1 - f)], [-gi * (1 - f) + Bb * f, zAp],
      [eo * 0.6 * f, zAp + 1.0 * f], [eo, zAp + 2.0 * f], [eo, zAp + 6.5 * f], [e - 2.5 * f, zAp + 6.5 * f], [e - 2.5 * f, zAp + 11.5 * f], [e, zAp + 11.5 * f], [e, TOP],
    ]
    const mats = [glass, bronze, white, grey, grey, white, white, grey, grey, white, white, grey, grey, bronze, bronze, white, white, glass, white, white]
    return { pts, mats }
  }
  /** The bay-side glass front: a leaning glass wall nearly to the rim, a row of columns in a dark recess above it, a deep bronze soffit. */
  const E_A = SE_TIP, E_B = NE_TIP, E_MID = (E_A + E_B) / 2, E_HALF = (E_B - E_A) / 2
  const sdeg = (t: number) => deg(t + Math.PI) - 180
  /** The glass top's offset: flatter than the rim, so deepest in the middle. */
  const gTop = (t: number) => { const u = Math.min(1, Math.abs(sdeg(t) - E_MID) / E_HALF); return -4.6 + 4.4 * Math.pow(u, 3) }
  const G_Z0 = 7.2, G_Z1 = 24, G_LEAN = 2.6, REC = 4.2, REC_Z = 26.4
  /** The glass's offset at height z (it leans out as it rises). */
  const gAt = (t: number, z: number) => gTop(t) - G_LEAN * (1 - (z - G_Z0) / (G_Z1 - G_Z0))
  /** The soffit's height at offset o, from the recess's top out to the rim. */
  const soffitZ = (t: number, o: number) => { const e = PROW(t), f = Math.min(1, e / 4), o0 = gTop(t) - REC, o1 = e + 0.5 * f, z1 = 32.2 - 3.4 * f; return REC_Z + ((z1 - REC_Z) * (o - o0)) / (o1 - o0) }
  function east(t: number): Prof {
    const e = PROW(t), f = Math.min(1, e / 4), eo = e + 0.5 * f, gt = gTop(t), gb = gt - G_LEAN, zS = 32.2 - 3.4 * f
    const pts: [number, number][] = [[gb - 2.2, 0], [gb - 2.2, 6.2], [gb, 6.4], [gb, G_Z0], [gt, G_Z1], [gt, G_Z1 + 0.8], [gt - REC, G_Z1 + 0.8], [gt - REC, REC_Z], [eo, zS],
      [eo, zS + 2.4 * f], [e - 2.5 * f, zS + 2.4 * f], [e - 2.5 * f, zS + 5.2 * f], [e, zS + 5.2 * f], [e, TOP]]
    const mats = [glass, white, white, glass, white, white, grey, bronze, white, white, glass, white, white]
    return { pts, mats }
  }
  /** The Thrive City glass front, under a sign band. */
  function west(): Prof {
    const zB = 29, g = 0.45, gi = 0.3
    const pts: [number, number][] = [[-1.5, 0], [-1.5, 21], [1.4, 21.5], [1.4, zB - g], [0.8 - gi, zB - g], [0.8 - gi, zB], [0.8, zB], [0.8, zA - g], [-gi, zA - g], [-gi, zA], [0, zA], [0, TOP]]
    const mats = [glass, bronze, white, grey, grey, white, white, grey, grey, white, white]
    return { pts, mats }
  }
  /** The roof, from the rim inward to the middle. */
  function roofProf(t: number): Prof {
    const e = PROW(t), r = R(t) - 15
    const rings: [number, number][] = detail ? DETAIL_ROOF_RINGS : [[1, 38.1], [0.62, 40.3], [0.3, 41.3], [0, 41.6]]
    const pts: [number, number][] = [[e, TOP], [-2, TOP], [-2, 36.1], [-13, 36.1], [-13, 34.1], [-15, 34.1], [-15, 38.1], ...rings.slice(1).map(([k, z]) => [r * k - R(t), z] as [number, number])]
    const mats = [white, white, roof, grey, roof, white, ...rings.slice(1).map(() => roof)]
    return { pts, mats }
  }
  const SECTORS: { a0: number; a1: number; f: (t: number) => Prof }[] = [
    { a0: SE_TIP, a1: NE_TIP, f: east },
    { a0: NE_TIP, a1: 122, f: side },
    { a0: 122, a1: 186, f: west },
    { a0: 186, a1: 360 + SE_TIP, f: side },
  ]
  const step = detail ? 2.5 : 7.5
  const stations: { t: number; s: Prof; r: Prof }[][] = SECTORS.map(({ a0, a1, f }) => {
    const n = Math.max(1, Math.ceil((a1 - a0) / step))
    return Array.from({ length: n + 1 }, (_, i) => { const t = (a0 + ((a1 - a0) * i) / n) * D2R; return { t, s: f(t), r: roofProf(t) } })
  })
  // strips between neighbouring stations: smooth round the drum, flat across the profile
  function strips(list: { t: number; p: Prof }[]) {
    for (let i = 0; i < list.length - 1; i++) {
      const A = list[i], B = list[i + 1]
      const na = nOut(A.t), nb = nOut(B.t)
      for (let k = 0; k < A.p.pts.length - 1; k++) {
        const [o0, z0] = A.p.pts[k], [o1, z1] = A.p.pts[k + 1], [p0, w0] = B.p.pts[k], [p1, w1] = B.p.pts[k + 1]
        const la = Math.hypot(o1 - o0, z1 - z0), lb = Math.hypot(p1 - p0, w1 - w0)
        if (la < 1e-4 && lb < 1e-4) continue
        const sn = (d0: number, dz: number, n: [number, number]): V3 => {
          const l = Math.hypot(d0, dz) || 1, no = dz / l, nz = -d0 / l
          return [no * n[0], no * n[1], nz]
        }
        const nA = la > 1e-4 ? sn(o1 - o0, z1 - z0, na) : sn(p1 - p0, w1 - w0, na)
        const nB = lb > 1e-4 ? sn(p1 - p0, w1 - w0, nb) : sn(o1 - o0, z1 - z0, nb)
        const a = P(A.t, o0, z0), b = P(B.t, p0, w0), c = P(B.t, p1, w1), d = P(A.t, o1, z1)
        const part = A.p.mats[k]
        if (triArea(a, b, c) > 1e-6) part.tri(a, b, c, undefined, undefined, undefined, [nA, nB, nB])
        if (triArea(a, c, d) > 1e-6) part.tri(a, c, d, undefined, undefined, undefined, [nA, nB, nA])
      }
    }
  }
  for (const list of stations) {
    strips(list.map(({ t, s }) => ({ t, p: s })))
    strips(list.map(({ t, r }) => ({ t, p: r })))
  }
  // end walls where one sector's profile meets the next's
  for (let k = 0; k < stations.length; k++) {
    const A = stations[k][stations[k].length - 1], B = stations[(k + 1) % stations.length][0]
    endWall(A.t, A.s, B.s)
  }
  function endWall(t: number, A: Prof, B: Prof) {
    const tang: V3 = [-Math.sin(t), Math.cos(t), 0] // toward the next sector
    const at = (p: Prof, z: number, up: boolean) => {
      for (let i = 0; i < p.pts.length - 1; i++) {
        const [o0, z0] = p.pts[i], [o1, z1] = p.pts[i + 1]
        if (z1 - z0 < 1e-6) continue
        if (up ? z >= z0 - 1e-6 && z < z1 - 1e-6 : z > z0 + 1e-6 && z <= z1 + 1e-6) return { o: o0 + ((o1 - o0) * (z - z0)) / (z1 - z0), m: p.mats[i] }
      }
      return { o: p.pts[up ? 0 : p.pts.length - 1][0], m: p.mats[p.mats.length - 1] }
    }
    const zs = [...new Set([...A.pts, ...B.pts].map((q) => +q[1].toFixed(4)))].sort((x, y) => x - y)
    for (let i = 0; i < zs.length - 1; i++) {
      const za = zs[i], zz = zs[i + 1]
      const a0 = at(A, za, true), a1 = at(A, zz, false), b0 = at(B, za, true), b1 = at(B, zz, false)
      const am = (a0.o + a1.o) / 2, bm = (b0.o + b1.o) / 2
      if (Math.abs(am - bm) < 1e-3) continue
      const outA = am > bm, m0 = outA ? a0.m : b0.m, part = m0 === bronze ? white : m0
      const want: V3 = outA ? tang : [-tang[0], -tang[1], 0]
      const q = [P(t, a0.o, za), P(t, b0.o, za), P(t, b1.o, zz), P(t, a1.o, zz)]
      facing(part, q[0], q[1], q[2], want)
      facing(part, q[0], q[2], q[3], want)
    }
  }

  // columns under the east rim, from the glass top to the soffit
  for (let a = -40; a <= 38; a += detail ? 6.5 : 13) {
    const t = a * D2R, o = gTop(t) - 1.4, c = P(t, o, 0)
    column(white, [c[0], c[1]], 0.75, G_Z1 + 0.8, soffitZ(t, o) + 0.1, detail ? 10 : 6)
  }
  // the big screen in front of the west glass
  {
    const t = 175 * D2R, c = P(t, 4.8, 0), rot = t + Math.PI / 2
    box(white, [c[0], c[1], 12.5], 12.4, 0.6, 7.2, rot, white)
    const n: V3 = [Math.cos(t), Math.sin(t), 0], u: V3 = [-Math.sin(t), Math.cos(t), 0], o: V3 = [c[0] + n[0] * 0.62, c[1] + n[1] * 0.62, 0]
    quadPlane(glass, o, u, n, -11.7, 11.7, 6.0, 19.0)
    for (const s of [-8, 8]) { const p = [c[0] + u[0] * s - n[0] * 1.6, c[1] + u[1] * s - n[1] * 1.6] as XY; column(grey, p, 0.5, 0, 5.4, 6) }
  }

  // ── the retail podium round the north and bay sides, terrace at 8.5 ──
  const PODIUM_TOP = 8.5
  {
    const outer: XY[] = [[78, -28.3], [82, -27.6], [82, -6.6], [88.5, -6.6], [88.3, 24], [86.2, 26.5], [83.5, 70.5], [85, 72], [84.5, 100], [80.5, 106], [79, 113.0],
      [15.2, 108.6], [-36.2, 102.6], [-35.6, 95.3], [-34.4, 80.3]]
    const arc: XY[] = []
    for (let a = 122; a >= -20; a -= detail ? 4 : 8) { const t = a * D2R, r = R(t) - 10; arc.push([r * Math.cos(t), r * Math.sin(t)]) }
    const poly = [...outer, ...arc]
    flat(roof, poly, PODIUM_TOP)
    // walls on the street sides only (the arc is inside the drum)
    for (let i = 0; i < outer.length; i++) {
      const a = outer[i], b = i + 1 < outer.length ? outer[i + 1] : arc[0]
      const isEast = a[0] > 86 && b[0] > 86 && a[1] < 25 && b[1] < 25 && a[1] > -7
      if (isEast) {
        // the bay-side lobby: glass under the terrace's fascia
        wallQuad(white, a, b, 6.6, PODIUM_TOP)
        const n = edgeNormal(a, b), ia: XY = [a[0] - n[0] * 1.6, a[1] - n[1] * 1.6], ib: XY = [b[0] - n[0] * 1.6, b[1] - n[1] * 1.6]
        wallQuad(glass, ia, ib, 0, 6.6)
        soffitQuad(bronze, a, b, ia, ib, 6.6)
        if (detail) for (let k = 0; k <= 8; k++) { const u = k / 8; column(grey, [a[0] + (b[0] - a[0]) * u - n[0] * 0.5, a[1] + (b[1] - a[1]) * u - n[1] * 0.5], 0.35, 0, 6.6, 8) }
      } else {
        wallQuad(grey, a, b, 0, PODIUM_TOP)
        const len = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (len > 4) storefront(a, b, 0.4, 5.2)
      }
    }
    // the bay-side stair down to 16th Street (1372789561, 1372789569)
    const steps = detail ? 14 : 5
    for (let k = 0; k < steps; k++) {
      const y0 = -6.6 - (21.1 * k) / steps, y1 = -6.6 - (21.1 * (k + 1)) / steps, z = PODIUM_TOP * (1 - k / steps) - 0.2
      prism(grey, [[82, y1], [89.3, y1], [89.3, y0], [82, y0]], 0, z, roof)
    }
  }
  /** Storefront glass on an outer wall. */
  function storefront(a: XY, b: XY, z0: number, z1: number) {
    const n = edgeNormal(a, b), d = 0.05
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.min(1.2, len * 0.1)
    const u: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
    const A: XY = [a[0] + u[0] * m + n[0] * d, a[1] + u[1] * m + n[1] * d], B: XY = [b[0] - u[0] * m + n[0] * d, b[1] - u[1] * m + n[1] * d]
    wallQuad(glass, A, B, z0, z1)
  }

  // the two retail blocks on South Street, and Building 3's one-storey parts
  for (const id of ['760209330', '760209329', '760209332']) {
    const g = ring(id)
    prism(grey, g, 0, 13, roof, 0.3)
    ringBand(glass, g, 0.6, 4.6, 0.05)
    ringBand(glass, g, 9.2, 12.2, 0.05)
  }
  prism(grey, ring('760209331'), 0, PODIUM_TOP, roof, 0.3)
  ringBand(glass, ring('760209331'), 0.6, 4.6, 0.05)
  prism(grey, ring('760209333'), 0, 9.5, roof)

  // Che Fico on the terrace: a glass room under a pergola roof, its canopies
  {
    const g = ring('1372789570')
    prism(glass, offset(g, -1.2), PODIUM_TOP, 12.1, null)
    prism(grey, g, 12.1, 13, roof)
    flat(bronze, g, 12.1, false)
    for (const id of ['1372789557', '1372789560']) { const h = ring(id); prism(grey, h, 11.4, 12, roof); flat(bronze, h, 11.4, false) }
    if (detail) for (const p of offset(g, -0.4)) column(grey, p, 0.18, PODIUM_TOP, 12.1, 6)
  }

  // ── the Thrive City pavilion: a glass rotunda under a white disc ──
  {
    const g = detail ? ring('760209335') : ring('760209335').filter((_, i) => i % 3 === 0)
    const core = offset(g, -4.2)
    prism(glass, core, 0, 11.4, null)
    // the disc: a thin white blade overhanging the glass all round
    prism(white, g, 11.4, 12.0, null)
    prism(white, offset(g, -1.5), 12.0, 12.7, roof, 0.5)
    ringCap(white, offset(g, -1.5), g, 12.0)
    flat(white, g, 11.4, false)
    // the blue LED ribbon round the glass, under the disc
    ringBand(neon, core, 8.6, 10.4, 0.08)
  }

  // ── the Uber towers ──
  officeTower(ring('760209334'), ring('723344417'), 49, 27.5, [-90, 84, 21, 11.5], 54.5, null, glass)
  officeTower(smooth(ring('760209321'), detail ? 2 : 1), smooth(ring('579646392'), detail ? 2 : 1), 50.5, 27.5, [-104, -66.5, 22, 13], 55, { a: [-119.58, -82.73], b: [-76.41, -79.15], at: 0.2 }, dark)

  function officeTower(tall: XY[], wing: XY[], hTall: number, hWing: number, ph: [number, number, number, number], hPh: number, slot: { a: XY; b: XY; at: number } | null, gl: Part) {
    const G = 5.5, FL = 4.2
    const u = clipping.union([[...tall, tall[0]]] as any, [[...wing, wing[0]]] as any) as any
    const core: XY[] = ccw((u[0][0] as XY[]).slice(0, -1))
    // the colonnade: glass set back under the floors above, a timber soffit
    prism(gl, offset(core, -2.5), 0, G, null)
    flat(bronze, core, G, false)
    if (detail) colonnade(core, 1.0, G)
    // the floors
    prism(gl, tall, G, hTall, roof, 0.5)
    prism(gl, wing, G, hWing, roof, 0.4)
    // parapets: a white coping round the roofs
    ringBand(white, wing, hWing - 0.9, hWing - 0.4, 0.06)
    ringBand(white, tall, hTall - 1.2, hTall - 0.5, 0.06)
    // floor lines: every floor in the detail model, every third in the low
    // Building 3 has deep grey spandrels, Building 4 thin light lines
    const sp = !slot, lm = sp ? grey : roof, hw = sp ? 0.55 : 0.25
    for (let z = G + FL, k = 1; z < hTall - 2; z += FL, k++) {
      if (!detail && k % (sp ? 2 : 3)) continue
      if (z < hWing - 2) ringBand(lm, wing, z - hw, z + hw, 0.06)
      ringBand(lm, tall, z - hw, z + hw, 0.06)
    }
    if (detail && sp) { fins(tall, G, hTall - 1.2, 3.0); fins(wing, G, hWing - 1.0, 3.0) }
    else if (detail) { mullions(tall, G, hTall - 1.2, 8.4); mullions(wing, G, hWing - 1.0, 8.4) }
    // the penthouse
    box(grey, [ph[0], ph[1], (hTall + hPh) / 2], ph[2], ph[3], (hPh - hTall) / 2, 3.3 * D2R, roof, 0.3)
    // timber: the roof's fascia, and the band up Building 4's 16th St face by the curved corner
    if (detail) { const fa = offset(tall, 0.7); prism(white, fa, hTall - 0.2, hTall + 0.4, null); flat(bronze, fa, hTall - 0.2, false); ringCap(white, tall, fa, hTall + 0.4) }
    if (slot) {
      const { a, b, at } = slot, n = edgeNormal(a, b), len = Math.hypot(b[0] - a[0], b[1] - a[1])
      const d: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], c: XY = [a[0] + (b[0] - a[0]) * at, a[1] + (b[1] - a[1]) * at]
      const p0: XY = [c[0] - d[0] * 4.5 + n[0] * 0.15, c[1] - d[1] * 4.5 + n[1] * 0.15], p1: XY = [c[0] + d[0] * 4.5 + n[0] * 0.15, c[1] + d[1] * 4.5 + n[1] * 0.15]
      wallQuad(bronze, p0, p1, G, hTall - 0.3)
    }
  }
  function colonnade(core: XY[], inset: number, h: number) {
    const path = offset(core, -inset)
    let carry = 0
    for (let i = 0; i < path.length; i++) {
      const a = path[i], b = path[(i + 1) % path.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      let s = carry
      while (s < l) { const u = s / l; column(grey, [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], 0.45, 0, h, 6); s += 9 }
      carry = s - l
    }
  }
  /** Vertical fins standing 0.5 m off the glass. */
  function fins(g: XY[], z0: number, z1: number, every: number) {
    let carry = every / 2
    for (let i = 0; i < g.length; i++) {
      const a = g[i], b = g[(i + 1) % g.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = edgeNormal(a, b), d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      let s = carry
      while (s < l) {
        const c: XY = [a[0] + d[0] * s, a[1] + d[1] * s], w = 0.12, dp = 0.5
        const p0: XY = [c[0] - d[0] * w, c[1] - d[1] * w], p1: XY = [c[0] + d[0] * w, c[1] + d[1] * w]
        const q0: XY = [p0[0] + n[0] * dp, p0[1] + n[1] * dp], q1: XY = [p1[0] + n[0] * dp, p1[1] + n[1] * dp]
        wallQuad(white, q0, q1, z0, z1); wallQuad(white, p0, q0, z0, z1); wallQuad(white, q1, p1, z0, z1)
        s += every
      }
      carry = s - l
    }
  }
  function mullions(g: XY[], z0: number, z1: number, every: number) {
    let carry = every / 2
    for (let i = 0; i < g.length; i++) {
      const a = g[i], b = g[(i + 1) % g.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = edgeNormal(a, b), d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      let s = carry
      while (s < l) {
        const c: XY = [a[0] + d[0] * s + n[0] * 0.07, a[1] + d[1] * s + n[1] * 0.07]
        wallQuad(roof, [c[0] - d[0] * 0.18, c[1] - d[1] * 0.18], [c[0] + d[0] * 0.18, c[1] + d[1] * 0.18], z0, z1)
        s += every
      }
      carry = s - l
    }
  }

  // ── detail: glazing lines on the arena's glass fronts, signs, roof lettering, spheres ──
  if (detail) {
    // east glass: transoms every 3.6 m, mullions every 2.5 deg
    const eo = (z: number, t: number) => gAt(t, z) + 0.06
    const E0 = (SE_TIP + 0.5) * D2R, E1 = (NE_TIP - 0.5) * D2R
    for (let z = G_Z0 + 3.4; z < G_Z1 - 0.5; z += 3.4) arcBand(white, E0, E1, (t) => eo(z, t), z - 0.12, z + 0.12, 64)
    for (let a = SE_TIP + 2.5; a < NE_TIP; a += 2.5) vLine(white, a * D2R, (z) => eo(z, a * D2R), G_Z0, G_Z1, 0.12)
    for (let a = SE_TIP + 2.5; a < NE_TIP; a += 5) { const t = a * D2R, c = P(t, gTop(t) - G_LEAN - 1.4, 0); column(white, [c[0], c[1]], 0.35, 0, 6.3, 8) }
    const wo = () => -1.5 + 0.06
    const W0 = 122 * D2R, W1 = 186 * D2R
    for (let z = 4.2; z < 21; z += 4.2) arcBand(roof, W0, W1, wo, z - 0.12, z + 0.12, 32)
    for (let a = 124; a < 186; a += 2.5) vLine(roof, a * D2R, wo, 0, 21, 0.12)
    // the signs: CHASE (octagon) CENTER, on the bay-side glass and on the west band
    sign(3 * D2R, 19.6, 3.4, (z, t) => eo(z, t) + 0.05)
    sign(160 * D2R, 25.2, 3.3, () => 1.45)
    // the roof lettering, read from the south
    roofWords(grey)
    // the drum's staggered panels: rows of panels tipped out at the top, so they catch the light
    drumPanels([[NE_TIP + 1, 121], [187, 359 + SE_TIP]])
    // the five steel spheres on the bay-side sidewalk
    for (const [x, y, r] of [[91.6, -13, 2.0], [93.4, -7.2, 2.2], [91.4, -1.4, 1.8], [93.2, 7.6, 2.1], [91.6, 13.4, 1.9]] as [number, number, number][]) sphere(roof, x, y, r)
  }

  function drumPanels(ranges: [number, number][]) {
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const faces = [2, 6, 10] // the D, C and B bands in side()'s profile
    for (const [d0, d1] of ranges) for (const fi of faces) for (const [s0, s1] of [[0.1, 0.46], [0.54, 0.9]]) {
      let a = d0 + rnd() * 4
      while (a < d1) {
        const len = 3 + rnd() * 4, b = Math.min(d1, a + len)
        if (b - a > 1.2) panel(a, b, fi, s0, s1)
        a = b + 1.5 + rnd() * 3.5
      }
    }
    function panel(a: number, b: number, fi: number, s0: number, s1: number) {
      const n = Math.max(1, Math.ceil((b - a) / 2.5))
      const at = (deg_: number, s: number, out: number): V3 => {
        const t = deg_ * D2R, q = side(t).pts, [o0, z0] = q[fi], [o1, z1] = q[fi + 1]
        if (z1 - z0 < 1.5) return P(t, o0, z0)
        return P(t, o0 + (o1 - o0) * s + out, z0 + (z1 - z0) * s)
      }
      const lo = 0.3, hi = 0.7
      for (let i = 0; i < n; i++) {
        const u = a + ((b - a) * i) / n, v = a + ((b - a) * (i + 1)) / n, nu = nOut(u * D2R), want: V3 = [nu[0], nu[1], 0.3]
        const A = at(u, s0, lo), B = at(v, s0, lo), C = at(v, s1, hi), D = at(u, s1, hi)
        facing(white, A, B, C, want); facing(white, A, C, D, want)
        const C0 = at(v, s1, 0), D0 = at(u, s1, 0)
        facing(white, D0, C0, C, [0, 0, 1]); facing(white, D0, C, D, [0, 0, 1])
        const A0 = at(u, s0, 0), B0 = at(v, s0, 0)
        facing(white, A0, B0, B, [0, 0, -1]); facing(white, A0, B, A, [0, 0, -1])
      }
      for (const [d, sgn] of [[a, -1], [b, 1]] as [number, number][]) {
        const t = d * D2R, tg: V3 = [-Math.sin(t) * sgn, Math.cos(t) * sgn, 0]
        facing(white, at(d, s0, 0), at(d, s1, 0), at(d, s1, hi), tg); facing(white, at(d, s0, 0), at(d, s1, hi), at(d, s0, lo), tg)
      }
    }
  }
  /** A band on a ring's walls, `d` proud of them. */
  function ringBand(part: Part, g: XY[], z0: number, z1: number, d: number) {
    const o = d ? offset(g, d) : g
    for (let i = 0; i < o.length; i++) wallQuad(part, o[i], o[(i + 1) % o.length], z0, z1)
  }
  function ringCap(part: Part, inner: XY[], outer: XY[], z: number) {
    for (let i = 0; i < inner.length; i++) {
      const j = (i + 1) % inner.length
      part.quad([...inner[i], z], [...outer[i], z], [...outer[j], z], [...inner[j], z])
    }
  }
  /** A horizontal band along the drum between angles, at offset o(t). */
  function arcBand(part: Part, t0: number, t1: number, o: (t: number) => number, z0: number, z1: number, n: number) {
    for (let i = 0; i < n; i++) {
      const a = t0 + ((t1 - t0) * i) / n, b = t0 + ((t1 - t0) * (i + 1)) / n
      const na = nOut(a), nb = nOut(b)
      const NA: V3 = [na[0], na[1], 0], NB: V3 = [nb[0], nb[1], 0]
      part.tri(P(a, o(a), z0), P(b, o(b), z0), P(b, o(b), z1), undefined, undefined, undefined, [NA, NB, NB])
      part.tri(P(a, o(a), z0), P(b, o(b), z1), P(a, o(a), z1), undefined, undefined, undefined, [NA, NB, NA])
    }
  }
  /** A vertical mullion on a leaning glass face, offset o(z). */
  function vLine(part: Part, t: number, o: (z: number) => number, z0: number, z1: number, hw: number) {
    const r = R(t), dt = hw / r
    const a = P(t - dt, o(z0), z0), b = P(t + dt, o(z0), z0), c = P(t + dt, o(z1), z1), d = P(t - dt, o(z1), z1)
    const n = nOut(t), want: V3 = [n[0], n[1], 0]
    facing(part, a, b, c, want); facing(part, a, c, d, want)
  }
  /** CHASE (octagon) CENTER: charcoal letters, the octagon in Chase blue (lit at night). */
  function sign(tc: number, zc: number, cap: number, o: (z: number, t: number) => number) {
    const pen = new Pen(), logo = new Pen()
    const w1 = word(pen, 'CHASE', 0)
    const oc = w1 + 0.42 + 0.5
    logo.circle([oc, 0.5], 0.36, 0.36, 8)
    const total = word(pen, 'CENTER', oc + 0.42 + 0.5)
    const r = R(tc)
    // Each letter follows the face at its own angle: the bay-side glass is
    // flatter than the rim, so it stands further out toward the sign's ends,
    // and an offset taken only at the centre buried the last letters.
    const place = (u: number, v: number, w: number): V3 => {
      const z = zc + (v - 0.5) * cap
      let oo = o(z, tc) + w, t = tc
      for (let k = 0; k < 3; k++) { t = tc + ((u - total / 2) * cap) / (r + oo); oo = o(z, t) + w }
      return P(t, oo, z)
    }
    strokes(grey, pen.paths, { width: 0.2, depth: 0.12, place })
    strokes(neon, logo.paths, { width: 0.34, depth: 0.16, place })
  }
  function roofWords(part: Part) {
    // read from the south-south-east, as the aerial shows them
    const cap = 9, rot = 12 * D2R, cs = Math.cos(rot), sn = Math.sin(rot)
    const dome = (x: number, y: number) => {
      // the roof as built: straight between the detail model's rings (a
      // smooth curve sank the logo where the rings stand above it)
      const t = Math.atan2(y, x), rr = Math.hypot(x, y) / (R(t) - 15)
      const rings = DETAIL_ROOF_RINGS
      if (rr >= 1) return 38.1
      for (let i = 0; i < rings.length - 1; i++) {
        const [k0, z0] = rings[i], [k1, z1] = rings[i + 1]
        if (rr <= k0 && rr >= k1) return z0 + ((k0 - rr) / (k0 - k1)) * (z1 - z0)
      }
      return 41.6
    }
    const on = (x0: number, y0: number, w: number): V3 => { const x = x0 * cs - y0 * sn, y = x0 * sn + y0 * cs; return [x, y, dome(x, y) + 0.12 + w] }
    for (const [text, vy] of [['CHASE', 2], ['CENTER', -12.5]] as [string, number][]) {
      const pen = new Pen(), w = word(pen, text, 0)
      strokes(part, pen.paths, { width: 0.2, depth: 0.03, place: (u, v, ww) => on((u - w / 2) * cap, vy + v * cap, ww) })
    }
    // the octagon: a broad ring round a square hole
    const pen = new Pen()
    const oct: [number, number][] = Array.from({ length: 9 }, (_, i) => [0.95 * Math.cos(((i + 0.5) * Math.PI) / 4), 0.95 * Math.sin(((i + 0.5) * Math.PI) / 4)])
    pen.moveTo(oct[0]); for (const q of oct.slice(1)) pen.lineTo(q)
    strokes(part, pen.paths, { width: 0.75, depth: 0.03, place: (u, v, ww) => on(u * cap, 24.5 + v * cap, ww) })
  }
  function sphere(part: Part, x: number, y: number, r: number) {
    const nu = 12, nv = 7
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const pt = (ii: number, jj: number): [V3, V3] => {
        const th = (2 * Math.PI * ii) / nu, ph = -Math.PI / 2 + (Math.PI * jj) / nv
        const n: V3 = [Math.cos(ph) * Math.cos(th), Math.cos(ph) * Math.sin(th), Math.sin(ph)]
        return [[x + r * n[0], y + r * n[1], r + r * n[2]], n]
      }
      const [a, na] = pt(i, j), [b, nb] = pt(i + 1, j), [c, nc] = pt(i + 1, j + 1), [d, nd] = pt(i, j + 1)
      if (j > 0) part.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
      if (j < nv - 1) part.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
    }
  }

  const out: Mat[] = [
    { part: white, material: M.white },
    { part: glass, material: M.glass },
    { part: dark, material: M.dark },
    { part: bronze, material: M.bronze },
    { part: grey, material: M.grey },
    { part: neon, material: M.neon },
  ]
  return out
}

// ───────────────────────────── helpers ─────────────────────────────
/** Round off a ring's curved corners (runs of short edges) by corner cutting. */
function smooth(g: XY[], passes = 2): XY[] {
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
function triArea(a: V3, b: V3, c: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  return Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2
}
function facing(part: Part, a: V3, b: V3, c: V3, want: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  if (Math.hypot(n[0], n[1], n[2]) < 1e-8) return
  if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0) part.tri(a, b, c)
  else part.tri(a, c, b)
}
/** Outward normal of a counter-clockwise ring's edge a→b. */
function edgeNormal(a: XY, b: XY): XY {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
  return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
}
/** A vertical wall a→b, facing right of a→b (outward on a ccw ring). */
function wallQuad(part: Part, a: XY, b: XY, z0: number, z1: number) {
  if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-4) return
  part.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
}
/** A downward-facing quad between an edge and its inset copy. */
function soffitQuad(part: Part, a: XY, b: XY, ia: XY, ib: XY, z: number) {
  part.quad([a[0], a[1], z], [ia[0], ia[1], z], [ib[0], ib[1], z], [b[0], b[1], z])
}
/** A plane rectangle: origin o, along u from s0 to s1, up from z0 to z1, facing n. */
function quadPlane(part: Part, o: V3, u: V3, n: V3, s0: number, s1: number, z0: number, z1: number) {
  const A: V3 = [o[0] + u[0] * s0, o[1] + u[1] * s0, z0], B: V3 = [o[0] + u[0] * s1, o[1] + u[1] * s1, z0]
  const C: V3 = [B[0], B[1], z1], D: V3 = [A[0], A[1], z1]
  facing(part, A, B, C, n); facing(part, A, C, D, n)
}
/** A round column. */
function column(part: Part, c: XY, r: number, z0: number, z1: number, n: number) {
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    const n0: V3 = [Math.cos(a0), Math.sin(a0), 0], n1: V3 = [Math.cos(a1), Math.sin(a1), 0]
    const A: V3 = [c[0] + r * n0[0], c[1] + r * n0[1], z0], B: V3 = [c[0] + r * n1[0], c[1] + r * n1[1], z0]
    part.tri(A, B, [B[0], B[1], z1], undefined, undefined, undefined, [n0, n1, n1])
    part.tri(A, [B[0], B[1], z1], [A[0], A[1], z1], undefined, undefined, undefined, [n0, n1, n0])
  }
}

/**
 * The sign's letters as centre-lines, cap height 1, in a wide geometric
 * sans like Chase's wordmark. Returns the advance past the last letter.
 */
function word(pen: Pen, text: string, x0: number) {
  let x = x0
  for (const ch of text) {
    const X = (u: number) => x + u
    switch (ch) {
      case 'C': pen.moveTo([X(0.72), 0.82]).arc([X(0.42), 0.5], 1.42 * Math.PI, 10); break
      case 'H': pen.moveTo([X(0), 0]).lineTo([X(0), 1]); pen.moveTo([X(0.7), 0]).lineTo([X(0.7), 1]); pen.moveTo([X(0), 0.5]).lineTo([X(0.7), 0.5]); break
      case 'A': pen.moveTo([X(0), 0]).lineTo([X(0.38), 1]).lineTo([X(0.76), 0]); pen.moveTo([X(0.15), 0.34]).lineTo([X(0.61), 0.34]); break
      case 'S': pen.moveTo([X(0.68), 0.84]).cubicTo([X(0.6), 1.02], [X(0.04), 1.04], [X(0.05), 0.74], 5).cubicTo([X(0.06), 0.5], [X(0.68), 0.56], [X(0.68), 0.26], 5).cubicTo([X(0.68), -0.04], [X(0.08), -0.03], [X(0.0), 0.16], 5); break
      case 'E': pen.moveTo([X(0.64), 1]).lineTo([X(0), 1]).lineTo([X(0), 0]).lineTo([X(0.64), 0]); pen.moveTo([X(0), 0.5]).lineTo([X(0.55), 0.5]); break
      case 'N': pen.moveTo([X(0), 0]).lineTo([X(0), 1]).lineTo([X(0.7), 0]).lineTo([X(0.7), 1]); break
      case 'T': pen.moveTo([X(0), 1]).lineTo([X(0.72), 1]); pen.moveTo([X(0.36), 1]).lineTo([X(0.36), 0]); break
      case 'R': pen.moveTo([X(0), 0]).lineTo([X(0), 1]).lineTo([X(0.42), 1]).arc([X(0.42), 0.75], -Math.PI, 6).lineTo([X(0), 0.5]); pen.moveTo([X(0.34), 0.5]).lineTo([X(0.7), 0]); break
    }
    x += ({ C: 0.84, H: 0.7, A: 0.76, S: 0.68, E: 0.64, N: 0.7, T: 0.72, R: 0.7 } as Record<string, number>)[ch] + 0.34
  }
  return x - 0.34
}

// ───────────────────────────── write ─────────────────────────────
async function save(file: string, parts: Mat[], maxTris: number, maxBytes: number) {
  const used = parts.filter((m) => m.part.triangles > 0)
  const tris = used.reduce((n, m) => n + m.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  if (tris > maxTris) throw new Error(`${file}: triangle budget exceeded: ${tris}`)
  const glb = writeGlb('Chase Center', used, {
    license: 'CC0-1.0', bearing: BEARING, elevation: 2.6, anchor: [ANCHOR.lat, ANCHOR.lng], height: 55,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes; ` + used.map((m) => `${m.material.name} ${m.part.triangles}`).join(', '))
}

if (import.meta.main) {
  await save('sf-chase-center.glb', build(false), 6500, 250_000)
  await save('sf-chase-center.detail.glb', build(true), 40_000, 1_536_000)
}
