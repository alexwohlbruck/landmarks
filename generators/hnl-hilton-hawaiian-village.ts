/**
 * Hilton Hawaiian Village Waikiki Beach Resort, Honolulu: procedural, CC0-1.0.
 * bun generators/hnl-hilton-hawaiian-village.ts
 *
 * The whole resort as one model (the user's choice), in two levels of detail:
 * models/hnl-hilton-hawaiian-village.glb (low) and .detail.glb (zoom 16+).
 *
 * Frame: placement bearing 332, so +x runs ENE along the towers' long axes
 * (OSM axes 58-67 deg) and +y NNW. Anchor -157.83706, 21.283014 = centroid of
 * the resort outline (way/162195336). Site is flat (Mapterhorn relief ~1-3 m
 * over 350 m); y = 0 ground, elevation 0; `tools/terrain.ts check` ok twice.
 *
 * Included (all inside the Hilton resort outline, OSM names and Wikidata):
 * - Rainbow Tower (1968, 31 storeys): way/497651726, part way/61720210,
 *   podium way/469560071, lobby link way/1112158428;
 * - Tapa Tower (1982): way/49342862, part way/162197168, Tapa Conference
 *   Center part way/1112158437;
 * - The Grand Islander (HGV, 2017): way/1112158435, part way/1112158436;
 * - Diamond Head Tower: way/496908763;
 * - Aliʻi Tower: way/1112158434, parts way/496908766, way/469560075,
 *   way/1112158433;
 * - Lagoon Tower: way/61720209;
 * - Kalia Tower (2001): way/61720207, parts way/1112158413, way/496908767;
 * - The Grand Waikikian (HGV, 2009): way/61720213;
 * - Grand Lobby way/61720481 (hipped roofs), parking way/61720208, and the
 *   low buildings way/1112158416, 1112158414, 1112158422, 1112158423,
 *   1112158424, 1112158439, 1112158440, 1112158444, AKALA Chapel
 *   way/1112158438, White Beach Chapel way/1112158420.
 * Left out: way/496908764 (hotel, 11 storeys, 29 m) east of the Diamond Head
 * Tower: it lies outside the resort outline and no source says it is
 * Hilton's; way/1112158415 (a 33 m2 kiosk). Ilikai, Hale Koa, Ramada, Palms
 * are outside the outline and not drawn. No ground, pools, lagoon or beach.
 *
 * Heights: measured, USGS 3DEP lidar HI_NOAAMauiOahu_2_B20 (NOAA Maui/Oahu
 * topobathy, B20 work unit, flown c. 2019-2020; it includes the 2017 Grand
 * Islander), 1 m grid, above ground (~2.5 m NAVD88):
 * Rainbow roof 84.6, core penthouse 94, podium 6.5; Tapa roof 106-108,
 * penthouse 113.5, mast 150 (lidar spike; OSM tower node says 152.4);
 * Grand Islander west 105 / east 109 (OSM's 120 is too high); Grand
 * Waikikian walls 104, crown to 111-112; Kalia 87, penthouse 93, wing 24;
 * Lagoon 69.5, penthouse 73; Diamond Head 47.5, terrace 36, penthouses 52;
 * Aliʻi 47.5, penthouse 52; parking 23.5; Tapa conference 16.5; low-rise
 * 5-11. Footprints: OSM, except Tapa Tower and Grand Islander, whose OSM
 * outlines sit ~6 m north of the lidar roofs (traced from leaning imagery);
 * those two towers follow the lidar. USGS NAIP checked for plan and roofs.
 *
 * Photos (EVIDENCE):
 * - Edmund Garman, "Rainbow Tower Waikiki (16178632002).jpg", CC BY 2.0
 *   (aerial from the SW): https://commons.wikimedia.org/wiki/File:Rainbow_Tower_Waikiki_(16178632002).jpg
 * - w_lemay, "Hilton Hawaiian Village, Kalia Road, Waikiki", CC BY-SA 2.0
 *   (the WSW mosaic face-on): https://www.flickr.com/photos/59081381@N03/52270945470
 * - Daniel Ramirez, "The Hilton and its lagoon. (4559500103).jpg", CC BY 2.0
 * - Antonio Salsedo, "Hilton Hawaiian Village Rainbow Tower ... Ala Wai Boat
 *   Harbor ... 2006.jpg", CC BY 3.0 (from the W)
 * - Sullynyflhi, "Rainbow Tower.jpg", public domain (from the W)
 * - verygreen, "Hilton Hawaiian Village from sea, Rainbow tower - panoramio.jpg",
 *   CC BY-SA 3.0 (from the S)
 * - Tony Hisgett, "Lagoon Waikiki Beach (30541908381).jpg" and "... 2
 *   (30629813435).jpg", "Grand Waikikian by Hilton (29913073614).jpg",
 *   "Lagoon Tower Night (30551030651).jpg", CC BY 2.0
 * - Bernard Spragg, "Hilton Waikiki Hawaii. (16545672009).jpg", CC0
 * - The Eloquent Peasant, "Grand Islander tower in the Hilton Hawaiian Village
 *   Waikīkī Beach Resort 02.jpg", CC BY-SA 4.0 (from the NE)
 * - Jason Trbovich, "Hilton Tapa Tower, Honolulu, Hawaii 01.jpg", CC BY 2.0
 * - Janine from Mililani, "Hilton hawaiian village.jpg", CC BY 2.0 (Grand
 *   Lobby's terracotta hipped roofs from above)
 * - mandolin davis, "Waikiki", CC BY-SA 2.0 (night):
 *   https://www.flickr.com/photos/43546149@N00/497384892
 * Look-only: none used.
 *
 * Features: Rainbow mosaics on both end walls (identity); slab towers with
 * grouped balcony panels (low: 2-3 bays x 3 storeys; detail: 1 bay x 2
 * storeys); Rainbow's overhanging roof cap and east-third core penthouse with
 * solid core strip; Tapa's T plan, solid west end wall and red/white masts;
 * Grand Islander's stepped top, teal glass stair halls, white trellis arcs;
 * Grand Waikikian's eaved green hipped crown with lantern and central
 * balcony stacks; Diamond Head Tower's ocean-side terrace; Aliʻi's L plan;
 * terracotta hipped Grand Lobby and chapels; parking deck openings.
 *
 * The mosaic (published: ~286 ft x 26 ft, ceramic tile, both ends): drawn
 * from the face-on photo, from just above the podium (6.8 m) to just under
 * the roof cap (83.8 m): one great arc of red-orange, yellow, green and blue
 * bands bowing to the viewer's left, sweeping the whole height (close to the
 * left edge at mid-height, its bands leaving through the top and bottom edges
 * on the right), on a red-orange ground, with a dark confetti field in the
 * top-left corner and inside the arc's upper part. Drawn 12 m wide on the
 * 24 m end wall (real ~8 m: widened 1.5x so it reads at phone size); the
 * same design on the ENE wall (only the WSW face was seen face-on).
 *
 * Materials (6): hilton-sand walls and flat roofs (sunlit render, pulled to
 * the palette); window, a dark warm grey-brown #6a6258 (the shadowed
 * balcony recesses, sampled #3c3c32 in c044 and pulled to the palette's
 * window lightness; also the mosaic's dark field); four
 * mosaic colours, shared: rainbow-orange also the terracotta hipped roofs and
 * mast bands, rainbow-green the Grand Waikikian crown, rainbow-blue the
 * Grand Islander's teal glass. Night: windows glow; the mosaic carries
 * _FLOODLIGHT (it is floodlit, night photo); no rooftop signs seen.
 *
 * Estimated: storey grouping and bay widths (~3.6-4 m from photos); mosaic
 * proportions and band widths; Grand Lobby pavilions fitted to the OSM
 * outline in a frame turned 43 deg, hip pitch ~30%; the second Tapa mast
 * (at OSM's tower node, ~138 m: two masts in photos, only one in lidar);
 * Grand Islander trellis arc size; chapel roofs.
 * Doubts: Kalia, Lagoon, Diamond Head and Aliʻi facades are generic
 * balconied slabs (few close photos); all towers share one sand colour
 * (real: the Rainbow Tower is a warmer tan, Tapa/Kalia whiter, Grand Waikikian tan with a brown
 * crown band, Grand Islander tan) because the mosaic needs four of the six
 * materials; flat roofs drawn in wall colour (no grey roof material).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { triangulate, inset, walls, onWall, type XY } from './chi-aon-center'

const ID = 'hnl-hilton-hawaiian-village'

// ---------------------------------------------------------------------------
// Plan data, model frame (bearing 332: +x ENE along the towers' long axes,
// +y NNW), metres from the anchor. OSM rings are counter-clockwise.

const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** An oriented rectangle: rect in a frame turned `deg` counter-clockwise. */
const orect = (r0: number, r1: number, s0: number, s1: number, deg: number): XY[] => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
  return rect(r0, r1, s0, s1).map(([r, q]) => [r * c - q * s, r * s + q * c] as XY)
}

const OSM = {
  // Kalia Tower tower part (way/1112158413) and its six-storey wing (way/496908767)
  kalia: [[115.6, 33.6], [113.6, 14.6], [135.5, 12.2], [136.6, 22.4], [146, 21.4], [150.8, 68], [139.6, 69.2], [141, 82.6], [120.8, 84.7], [120.2, 78.4]] as XY[],
  kaliaWing: [[101.3, 35], [104.7, 34.7], [109.6, 34.3], [115.6, 33.6], [120.2, 78.4], [114.6, 79], [108.9, 79.5], [105.1, 79.9]] as XY[],
  lagoon: [[-138, 83.9], [-67, 77.5], [-66.4, 85.1], [-65.1, 100.2], [-70, 100.7], [-136.1, 106.7]] as XY[],
  waikikian: [[27.8, 130.8], [27.7, 129.3], [7.5, 130.8], [7.3, 128.2], [0.4, 128.8], [-0.9, 110.1], [5.2, 109.6], [4.9, 105.8], [25.2, 104.2], [24.9, 99.8], [61, 96.6], [61.8, 108.4], [64.6, 108.2], [65.4, 119.9], [62.8, 120.1], [63.3, 128.4]] as XY[],
  alii: [[-82.2, -120.4], [-81.4, -142.9], [-19.2, -141], [-19.9, -123.4], [-49.6, -124.5], [-50.2, -111.3], [-49, -111.2], [-49.7, -93.7], [-89, -95.1], [-88.7, -102.8], [-88.4, -109.3], [-82.6, -109.1]] as XY[],
  aliiPodium: [[-88.7, -102.8], [-116.1, -103.7], [-115.4, -121.5], [-109.6, -121.1], [-82.2, -120.4], [-82.6, -109.1], [-88.4, -109.3]].reverse() as XY[],
  aliiPool: [[-109.6, -121.1], [-108.8, -143.7], [-81.4, -142.9], [-82.2, -120.4]].reverse() as XY[],
  rainbowPodium: [[-201.3, -30.1], [-182.2, -49], [-149.2, -49], [-142.4, -41.1], [-121.4, -41.3], [-121.4, -31.3]] as XY[],
  rainbowLink: [[-85.5, -8.2], [-87.5, -7.7], [-104.9, -7.2], [-104.7, 4.1], [-136.4, 4.8], [-136.6, -7.3], [-109.8, -7.6], [-109.9, -13.9], [-91.7, -14.4], [-91.4, -14.5]] as XY[],
  tapaConf: [[96.8, -60.9], [62, -62.3], [61.6, -54.4], [51.4, -54.8], [53.3, -89.7], [63, -89.4], [63.3, -97.6], [71.3, -97.3], [70.8, -83.3], [142.1, -81], [141.2, -59.4], [148, -59.1], [146.7, -27.1], [95.2, -29.3]] as XY[],
  islanderBase: [[70.8, -83.3], [71.3, -97.3], [71.2, -114], [98.8, -113.7], [99.6, -120.8], [143, -116.7], [147.4, -115.4], [149.3, -112.7], [147, -82.7], [142.1, -81]] as XY[],
  parking: [[-50.5, 94.6], [-51.4, 83.8], [-55.5, 37.3], [-5.8, 32.4], [87.7, 24.5], [100.4, 23.4], [101.3, 35], [105.1, 79.9], [105.7, 87.7], [106.1, 92.7], [61, 96.6], [24.9, 99.8], [-49.6, 106.3]] as XY[],
  north: [[27.8, 130.8], [-14.1, 133.9], [-14.6, 126.2], [-23.4, 126.8], [-24, 116.8], [-34.7, 117.6], [-34.6, 120.3], [-42.1, 120.8], [-42, 122.9], [-41.3, 132.6], [-54.2, 133.6], [-62.5, 134.2], [-63.1, 124.7], [-63.4, 120.8], [-68.4, 121.1], [-70, 100.7], [-65.1, 100.2], [-66.4, 85.1], [-63.1, 84.7], [-58.3, 84.4], [-51.4, 83.8], [-50.5, 94.6], [-49.6, 106.3], [24.9, 99.8], [25.2, 104.2], [4.9, 105.8], [5.2, 109.6], [-0.9, 110.1], [0.4, 128.8], [7.3, 128.2], [7.5, 130.8], [27.7, 129.3]] as XY[],
  shops1: [[91.2, 100.5], [92.5, 122.9], [81.6, 127.9], [66.8, 128.8], [65.3, 102.4], [74.2, 101.8], [74.5, 107.7], [83.9, 107.2], [83.5, 101]] as XY[],
  shops2: [[-55.5, 37.3], [-58.2, 8.2], [-36.1, 6.1], [-34.4, 24.3], [-6.8, 21.6], [-5.8, 32.4]] as XY[],
  kiosk1: [[-32.5, 9.5], [-32.9, 2.4], [-14.7, 1.4], [-14.3, 8.4]].reverse() as XY[],
  kiosk2: [[-22.6, 20.7], [-23.2, 11.5], [-12.5, 10.7], [-11.9, 19.9]].reverse() as XY[],
  bazaar: [[-20.6, -22.1], [-20.6, -34.6], [7.7, -34.7], [7.6, -22.1]].reverse() as XY[],
  shed1: [[40.3, 26.2], [39.7, 17.6], [59.7, 16.3], [60.2, 24.9]].reverse() as XY[],
  shed2: [[63.9, 24.6], [63.3, 15.9], [83.3, 14.6], [83.8, 23.2]].reverse() as XY[],
}

// ---------------------------------------------------------------------------
// Materials: six, shared by both levels of detail.

/** Is p on one of the Rainbow Tower's mosaic walls? (the floodlit part at night) */
const onMosaic = (p: V3) => (p[0] < -196 || (p[0] > -112 && p[0] < -109)) && p[1] > -33 && p[1] < -7 && p[2] > 6
const lit = (p: V3) => (onMosaic(p) ? 1 : 0)
const MAT = {
  wall: finish('hilton-sand', 0xe4d4b3),
  win: { ...PALETTE.window, color: 0x6a6258 },
  red: { ...finish('rainbow-orange', 0xdc6643), floodlight: lit } as MaterialSpec,
  yellow: { ...finish('rainbow-yellow', 0xe8cb55), floodlight: lit } as MaterialSpec,
  green: { ...finish('rainbow-green', 0x86b878), floodlight: lit } as MaterialSpec,
  blue: { ...finish('rainbow-blue', 0x4d8ccf), floodlight: lit } as MaterialSpec,
}
type Parts = Record<keyof typeof MAT, Part>

// ---------------------------------------------------------------------------
// Helpers

/** Walls from z0 to z1 with a bevelled top edge and a flat top. */
function block(P: Parts, r: XY[], z0: number, z1: number, bevel = 0.4, top: Part = P.wall) {
  const ins = inset(r, bevel)
  walls(P.wall, r, z0, z1 - bevel)
  walls(P.wall, r, z1 - bevel, z1, ins)
  flat(top, ins, z1)
}
function flat(p: Part, r: XY[], z: number, up = true) {
  for (const [a, b, c] of triangulate(r)) {
    const A: V3 = [r[a][0], r[a][1], z], B: V3 = [r[b][0], r[b][1], z], C: V3 = [r[c][0], r[c][1], z]
    if (up) p.tri(A, B, C); else p.tri(A, C, B)
  }
}
/** A thin slab overhanging ring r by `over`, from z0 to z1 (a roof cap or eave). */
function slab(P: Parts, r: XY[], z0: number, z1: number, over: number, top: Part = P.wall) {
  const o = inset(r, -over)
  walls(P.wall, o, z0, z1)
  flat(top, o, z1)
  flat(P.wall, o, z0, false)
}
/** A hipped roof over an oriented rectangle, eaves at z0, `over` past the walls. */
function hip(p: Part, r0: number, r1: number, s0: number, s1: number, deg: number, z0: number, rise: number, over = 0.8) {
  r0 -= over; r1 += over; s0 -= over; s1 += over
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
  const T = (r: number, q: number, z: number): V3 => [r * c - q * s, r * s + q * c, z]
  const w = Math.min(r1 - r0, s1 - s0) / 2
  const zt = z0 + rise
  if (r1 - r0 >= s1 - s0) {
    const m = (s0 + s1) / 2, ra = r0 + w, rb = r1 - w
    p.quad(T(r0, s0, z0), T(r1, s0, z0), T(rb, m, zt), T(ra, m, zt))
    p.quad(T(r1, s1, z0), T(r0, s1, z0), T(ra, m, zt), T(rb, m, zt))
    p.tri(T(r1, s0, z0), T(r1, s1, z0), T(rb, m, zt))
    p.tri(T(r0, s1, z0), T(r0, s0, z0), T(ra, m, zt))
  } else {
    const m = (r0 + r1) / 2, sa = s0 + w, sb = s1 - w
    p.quad(T(r1, s0, z0), T(r1, s1, z0), T(m, sb, zt), T(m, sa, zt))
    p.quad(T(r0, s1, z0), T(r0, s0, z0), T(m, sa, zt), T(m, sb, zt))
    p.tri(T(r0, s0, z0), T(r1, s0, z0), T(m, sa, zt))
    p.tri(T(r1, s1, z0), T(r0, s1, z0), T(m, sb, zt))
  }
  // soffit
  p.quad(T(r0, s0, z0), T(r0, s1, z0), T(r1, s1, z0), T(r1, s0, z0))
}

type Facade = {
  col: number // panel width target, m
  gap: number // pier between panels, m
  rows: number // number of storey groups
  sgap: number // spandrel between groups, m
  end?: number // solid wall kept at each end of a face, m
  minLen?: number
  maxLen?: number
  skip?: [number, number, number, number][] // world boxes whose panels are left out
  centre?: number // only the middle share of faces longer than 30 m
  out?: number
}
/** Window panels on every face of ring r, grouped in bays and storey groups. */
function facade(p: Part, r: XY[], z0: number, z1: number, f: Facade) {
  const end = f.end ?? 1.2, out = f.out ?? 0.05
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const { L, P } = onWall(a, b)
    if (L < (f.minLen ?? 5) || L > (f.maxLen ?? 1e9)) continue
    let s0 = end, s1 = L - end
    if (f.centre && L > 30) { const m = L / 2, h = (L * f.centre) / 2; s0 = m - h; s1 = m + h }
    const n = Math.max(1, Math.round((s1 - s0) / f.col)), w = (s1 - s0) / n
    const h = (z1 - z0) / f.rows
    for (let k = 0; k < n; k++) {
      const sa = s0 + k * w + f.gap / 2, sb = s0 + (k + 1) * w - f.gap / 2
      const cs = Array.from({ length: 11 }, (_, q) => P(sa + ((sb - sa) * q) / 10, 0))
      if (f.skip?.some(([x0, x1, y0, y1]) => cs.some((c) => c[0] > x0 && c[0] < x1 && c[1] > y0 && c[1] < y1))) continue
      for (let j = 0; j < f.rows; j++) {
        const za = z0 + j * h + f.sgap / 2, zb = z0 + (j + 1) * h - f.sgap / 2
        p.quad(P(sa, za, out), P(sb, za, out), P(sb, zb, out), P(sa, zb, out))
      }
    }
  }
}

// ---------------------------------------------------------------------------
// The Rainbow mosaic: on the face a→b, from s0 to s1 along it and z0 to z1.
// u runs 0-1 left to right as seen from outside, v 0-1 bottom to top.
//
// One great arc of rainbow bands bows to the viewer's left: it leaves the
// panel's right edge near the top and the bottom and comes within ~15% of
// the left edge at mid-height. Outside it the wall is red-orange below and
// a dark confetti ground in the top-left; inside it a dark field in the upper
// half over red-orange. A second, shorter arc crosses the very top.

function mosaic(P: Parts, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, K: number, detail: boolean) {
  const { P: W } = onWall(a, b)
  const out = 0.06
  const pt = (u: number, v: number): V3 => W(s0 + (s1 - s0) * u, z0 + (z1 - z0) * v, out)
  // horizontal position of the arc's outer (red) edge at height v
  const arc = (v: number) => 0.05 + 0.6 * Math.pow(Math.abs(2 * v - 1), 2)
  const bands = [0.2, 0.16, 0.15, 0.15] // red, yellow, green, blue widths (share of panel width)
  const bandMat = [P.red, P.yellow, P.green, P.blue]
  const outside = (v: number) => (v > 0.9 ? P.win : P.red)
  const inner = (v: number) => (v > 0.6 && v < 0.76 ? P.win : P.red)
  const quadUV = (p: Part, ua0: number, ub0: number, ua1: number, ub1: number, v0: number, v1: number) => {
    const c = (x: number) => Math.max(0, Math.min(1, x))
    ua0 = c(ua0); ub0 = c(ub0); ua1 = c(ua1); ub1 = c(ub1)
    if (ub0 - ua0 < 1e-3 && ub1 - ua1 < 1e-3) return
    if (ub0 - ua0 < 1e-3) p.tri(pt(ua0, v0), pt(ub1, v1), pt(ua1, v1))
    else if (ub1 - ua1 < 1e-3) p.tri(pt(ua0, v0), pt(ub0, v0), pt(ua1, v1))
    else p.quad(pt(ua0, v0), pt(ub0, v0), pt(ub1, v1), pt(ua1, v1))
  }
  for (let k = 0; k < K; k++) {
    const v0 = k / K, v1 = (k + 1) / K, vm = (v0 + v1) / 2
    const e0 = [arc(v0)], e1 = [arc(v1)]
    for (const w of bands) { e0.push(e0[e0.length - 1] + w); e1.push(e1[e1.length - 1] + w) }
    // outside the arc
    quadUV(outside(vm), 0, e0[0], 0, e1[0], v0, v1)
    for (let i = 0; i < 4; i++) {
      // the red band merges with the red ground below; keep it apart above
      const m = i === 0 && vm < 0.9 ? P.red : bandMat[i]
      quadUV(m, e0[i], e0[i + 1], e1[i], e1[i + 1], v0, v1)
    }
    quadUV(inner(vm), e0[4], 1, e1[4], 1, v0, v1)
  }
  if (detail) {
    // the dark ovals and confetti patches inside the arc, as bold blocks
    for (const [u0, u1, v0, v1, m] of [
      [0.66, 0.98, 0.36, 0.42, P.win], [0.7, 0.98, 0.18, 0.22, P.win],
    ] as [number, number, number, number, Part][]) {
      const lift = (u: number, v: number): V3 => W(s0 + (s1 - s0) * u, z0 + (z1 - z0) * v, out + 0.04)
      m.quad(lift(u0, v0), lift(u1, v0), lift(u1, v1), lift(u0, v1))
    }
  }
}

// ---------------------------------------------------------------------------

function build(detail: boolean) {
  const P = Object.fromEntries(Object.keys(MAT).map((k) => [k, new Part()])) as Parts
  // storey groups: about three storeys a group in the low model, two in the detail
  const G = (storeys: number) => Math.max(1, Math.round(storeys / (detail ? 2 : 3)))
  const bay = (w: number) => (detail ? w : w * 2)
  const bay3 = (w: number) => (detail ? w : w * 3)
  const PG = detail ? 0.8 : 1.0, SG = detail ? 1.0 : 1.5

  // --- Rainbow Tower (1968): 31 storeys, slab 86 x 24 m on lidar ----------
  {
    const x0 = -197, x1 = -111, y0 = -32, y1 = -8, top = 84.6
    block(P, OSM.rainbowPodium, 0, 6.5)
    block(P, OSM.rainbowLink, 0, 5.5)
    walls(P.wall, rect(x0, x1, y0, y1), 0, top)
    slab(P, rect(x0, x1, y0, y1), top, top + 1.2, 0.7)
    // the lift and stair core rises as a penthouse at the east third
    block(P, rect(-146, -131, -29, -11), top + 1.2, 94)
    // long faces: balconies in bays, the core strip solid
    facade(P.win, rect(x0, x1, y0, y1), 7, 83.5, {
      col: bay(3.9), gap: PG, rows: G(30), sgap: SG, minLen: 40, end: 1.5,
      skip: [[-147, -132, -40, 0]],
    })
    // end walls: a balcony column either side of the 8 m mosaic
    for (const [a, b] of [[[x0, y1], [x0, y0]], [[x1, y0], [x1, y1]]] as [XY, XY][]) {
      const L = 24, m0 = L / 2 - 6, m1 = L / 2 + 6
      const { P: W } = onWall(a, b)
      const h = (83.5 - 7) / G(30)
      for (const [sa, sb] of [[1.4, m0 - 0.7], [m1 + 0.7, L - 1.4]]) {
        const cols = detail ? 2 : 1, w = (sb - sa) / cols
        for (let c = 0; c < cols; c++) for (let j = 0; j < G(30); j++) {
          const za = 7 + j * h + 0.5, zb = 7 + (j + 1) * h - 0.5
          const s = sa + c * w + (c ? 0.3 : 0), e = sa + (c + 1) * w - (c < cols - 1 ? 0.3 : 0)
          P.win.quad(W(s, za, 0.05), W(e, za, 0.05), W(e, zb, 0.05), W(s, zb, 0.05))
        }
      }
      mosaic(P, a, b, m0, m1, 6.8, 83.8, detail ? 64 : 18, detail)
    }
  }

  // --- Tapa Tower (1982): 34 storeys; slab and east cross-wing on lidar --
  {
    const slabR = rect(16, 92, -61, -38), wing = rect(55, 92, -67, -30)
    block(P, OSM.tapaConf, 0, 16.5)
    for (const r of [slabR, wing]) walls(P.wall, r, 16.5, 106)
    const plan: XY[] = [[16, -61], [55, -61], [55, -67], [92, -67], [92, -30], [55, -30], [55, -38], [16, -38]]
    block(P, plan, 106, 108, 0.4)
    block(P, rect(34, 60, -54, -42), 108, 113.5)
    // balconies on the long faces; the west end wall is solid (its relief panels)
    facade(P.win, plan, 18, 104, { col: bay(3.8), gap: PG, rows: G(32), sgap: SG, minLen: 9, end: 1.4, skip: [[10, 20, -70, -30]] })
    // the antenna masts: lidar's 150 m mast at the west end, OSM's tower node east
    for (const [x, y, h] of [[24, -59, 150], [76, -56, 138]]) {
      const n = detail ? 8 : 4, w = detail ? 0.7 : 1.1
      for (let i = 0; i < n; i++) {
        const za = 108 + ((h - 108) * i) / n, zb = 108 + ((h - 108) * (i + 1)) / n
        const p = i % 2 ? P.wall : P.red
        walls(p, rect(x - w, x + w, y - w, y + w), za, zb)
      }
      flat(P.red, rect(x - w, x + w, y - w, y + w), h)
    }
  }

  // --- The Grand Islander (2017): 38 storeys, stepped top, on lidar ------
  {
    block(P, OSM.islanderBase, 0, 17)
    const w = rect(76, 100, -116.8, -92), e = rect(100, 146, -117.5, -90)
    walls(P.wall, w, 17, 105); walls(P.wall, e, 17, 109)
    slab(P, w, 105, 106.2, 0.9); slab(P, e, 109, 110.2, 0.9)
    facade(P.win, w, 19, 104, { col: bay3(3.6), gap: PG, rows: G(30), sgap: SG, minLen: 9, skip: [[86.2, 89.8, -125, -80], [122.2, 125.8, -125, -80]] })
    facade(P.win, e, 19, 108, { col: bay3(3.6), gap: PG, rows: G(31), sgap: SG, minLen: 9, skip: [[86.2, 89.8, -125, -80], [122.2, 125.8, -125, -80]] })
    // the teal glass stair halls, full height on the long faces
    for (const [x, yn, top] of [[88, -92, 104], [124, -90, 108]]) {
      P.blue.quad([x + 1.6, yn + 0.06, 18], [x - 1.6, yn + 0.06, 18], [x - 1.6, yn + 0.06, top], [x + 1.6, yn + 0.06, top])
      P.blue.quad([x - 1.6, (x < 100 ? -116.86 : -117.56), 18], [x + 1.6, (x < 100 ? -116.86 : -117.56), 18], [x + 1.6, (x < 100 ? -116.86 : -117.56), top], [x - 1.6, (x < 100 ? -116.86 : -117.56), top])
    }
    // the white trellis arcs over the crown
    const arcs = detail ? [80, 88, 96, 104, 112, 120, 128, 136, 142] : [82, 98, 114, 130, 142]
    for (const x of arcs) {
      const z = x < 100 ? 106.2 : 110.2, seg = detail ? 6 : 3
      for (let i = 0; i < seg; i++) {
        const t0 = (i / seg) * Math.PI, t1 = ((i + 1) / seg) * Math.PI
        const yA = -104 - 12 * Math.cos(t0), yB = -104 - 12 * Math.cos(t1)
        const zA = z + 4 * Math.sin(t0), zB = z + 4 * Math.sin(t1)
        walls(P.wall, rect(x - 0.6, x + 0.6, Math.min(yA, yB), Math.max(yA, yB)), Math.min(zA, zB), Math.max(zA, zB) + 0.6)
      }
    }
  }

  // --- Diamond Head Tower (1987): 14 storeys over a terraced ocean side --
  {
    block(P, rect(-14, 64, -140, -126), 0, 6.5)
    block(P, rect(-12, 64, -133, -126), 6.5, 36)
    const a = rect(-14, 29, -126, -108), b = rect(33, 63, -126, -108)
    block(P, a, 0, 47.5); block(P, b, 0, 47.5)
    block(P, rect(28, 34, -124, -110), 0, 36)
    block(P, rect(10, 19, -121, -106), 47.5, 52); block(P, rect(36, 41, -121, -110), 47.5, 52)
    facade(P.win, a, 8, 46.5, { col: bay3(4), gap: PG, rows: G(13), sgap: SG, minLen: 15 })
    facade(P.win, b, 8, 46.5, { col: bay3(4), gap: PG, rows: G(13), sgap: SG, minLen: 15 })
    facade(P.win, rect(-12, 64, -133, -126), 8, 35, { col: bay3(4), gap: PG, rows: G(9), sgap: SG, minLen: 30, skip: [[-20, 70, -129, -120]] })
  }

  // --- Aliʻi Tower (1987): 14 storeys, L plan (way/496908766) -----------
  {
    block(P, OSM.aliiPodium, 0, 8.5)
    block(P, OSM.aliiPool, 0, 5)
    block(P, OSM.alii, 0, 47.5)
    block(P, rect(-82, -66, -119, -112), 47.5, 52)
    facade(P.win, OSM.alii, 9, 46.5, { col: bay3(4), gap: PG, rows: G(13), sgap: SG, minLen: 9 })
  }

  // --- Lagoon Tower (1980s): 24 storeys ---------------------------------
  {
    block(P, OSM.lagoon, 0, 69.5)
    block(P, rect(-90, -80, 86, 101), 69.5, 73)
    facade(P.win, OSM.lagoon, 6, 68.5, { col: bay3(3.8), gap: PG, rows: G(23), sgap: SG, minLen: 9 })
  }

  // --- Kalia Tower (2001): 25 storeys and its six-storey wing ------------
  {
    block(P, OSM.kaliaWing, 0, 24)
    facade(P.win, OSM.kaliaWing, 4, 23, { col: bay3(4), gap: PG, rows: G(6), sgap: SG, minLen: 30 })
    block(P, OSM.kalia, 0, 87)
    block(P, rect(134, 146, 36, 51), 87, 93)
    facade(P.win, OSM.kalia, 8, 86, { col: bay3(3.8), gap: PG, rows: G(25), sgap: SG, minLen: 9 })
  }

  // --- The Grand Waikikian (2009): 38 storeys, green hipped crown --------
  {
    const gw = OSM.waikikian
    walls(P.wall, gw, 0, 104)
    const crown = rect(-1, 65, 97, 131)
    slab(P, crown, 104, 105.5, 1.4, P.green)
    hip(P.green, -1, 65, 97, 131, 0, 105.5, 5.5, 0)
    hip(P.green, 27, 37, 109, 119, 0, 109.5, 3.5, 0.4)
    facade(P.win, gw, 20, 102, { col: bay(3.6), gap: PG, rows: G(34), sgap: SG, minLen: 9, centre: 0.45 })
  }

  // --- Low-rise: Grand Lobby, parking, shops, chapels -------------------
  {
    // the Grand Lobby's pavilions (way/61720481), in a frame turned 43 degrees
    const lob: [number, number, number, number][] = [[-93.7, -60.3, -25.7, 0.6], [-60.3, -43.6, -33.7, 3.8], [-92.7, -60.3, 0.6, 14.5], [-84.9, -48, 14.5, 36.6], [-83.5, -67, 36.6, 52]]
    for (const [r0, r1, s0, s1] of lob) {
      walls(P.wall, orect(r0, r1, s0, s1, 43), 0, 6)
      hip(P.red, r0, r1, s0, s1, 43, 6, Math.min(r1 - r0, s1 - s0) * 0.3, 1.0)
    }
    block(P, OSM.parking, 0, 23.5)
    facade(P.win, OSM.parking, 2.5, 22.5, { col: detail ? 9 : 24, gap: 2, rows: detail ? 6 : 2, sgap: detail ? 1.6 : 3, minLen: 15 })
    block(P, OSM.north, 0, 11)
    block(P, OSM.shops1, 0, 8)
    block(P, OSM.shops2, 0, 10)
    for (const r of [OSM.kiosk1, OSM.kiosk2]) block(P, r, 0, 5)
    block(P, OSM.bazaar, 0, 8)
    for (const r of [OSM.shed1, OSM.shed2]) block(P, r, 0, 9.5)
    if (detail) for (const r of [OSM.north, OSM.shops1, OSM.shops2, OSM.bazaar, OSM.rainbowPodium, OSM.aliiPodium])
      facade(P.win, r, 1.0, r === OSM.north ? 10 : r === OSM.shops2 ? 9 : 7.5, { col: detail ? 4 : 8, gap: 1.2, rows: 1, sgap: 0.8, minLen: 8 })
    // AKALA Chapel (way/1112158438) and the White Beach Chapel (way/1112158420)
    walls(P.wall, rect(-6, 17, -84, -66), 0, 6)
    hip(P.red, -6, 17, -84, -66, 0, 6, 5, 0.8)
    walls(P.wall, rect(-191, -150, 129, 140), 0, 5)
    hip(P.red, -191, -150, 129, 140, 0, 5, 3, 0.8)
  }
  return P
}

async function write(file: string, P: Parts, maxTris: number, maxBytes: number) {
  const parts = (Object.keys(MAT) as (keyof typeof MAT)[]).map((k) => ({ part: P[k], material: MAT[k] as MaterialSpec })).filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Hilton Hawaiian Village', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 332, elevation: 0,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
