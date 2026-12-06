/**
 * Royal Hawaiian Hotel ("the Pink Palace of the Pacific"), 2259 Kalākaua
 * Avenue, Waikīkī, Honolulu (1927; Warren & Wetmore; Spanish-Moorish /
 * Mission Revival) — original procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-royal-hawaiian-hotel.ts
 * writes models/hnl-royal-hawaiian-hotel.glb and .detail.glb (the 1927
 * building). The Mailani Tower (the separate 17-storey beach tower, OSM
 * way/146843467) is its own model, generators/hnl-royal-hawaiian-mailani-
 * tower.ts, which imports this file's kit. The two stand apart: only a one-storey lobby
 * (way/1115388334) runs between them; it is drawn with the historic
 * building, which replaces it (half of its OSM outline lies under the
 * model's ocean wing and loggia).
 *
 * ---------------------------------------------------------------------------
 * HISTORIC BUILDING (hnl-royal-hawaiian-hotel)
 *
 * Frame: x along the building's cross axis (bearing 81.7, toward Diamond
 * Head), y along its spine (bearing 351.7, mauka); catalog bearing 351.7.
 * Anchor = area centroid of OSM way/61759072: -157.8291523, 21.2773152.
 * The ocean (makai) is -y.
 *
 * Identity, in order: the bright pink stucco everywhere; the seven-storey
 * central spine with the bell tower over the entrance (square belfry stage,
 * octagonal lantern, dome and finial) on its Diamond Head side, flanked by
 * curved Mission shoulders; the stepped curvilinear gable with the crest on
 * the ocean end of the spine, over a two-storey pavilion; the two small
 * square towers with arched openings and green tile hip roofs behind that
 * gable and the smaller domed belvedere on the spine's mauka corner; the
 * five-storey ocean wing across the spine with green-roofed corner
 * pavilions and Mission parapet gables; the four-storey mauka wing and its
 * two legs round the forecourt; the five-storey Diamond Head leg running
 * to the beach; the arcaded entrance loggia; the low one- and two-storey
 * beach lanai wing on the Ewa side; green canvas awnings over the windows.
 *
 * Evidence
 * - OSM way/61759072 (building=hotel, levels 5, colour pink) gives the
 *   outline and the anchor. The outline is drawn loosely: the lidar and NAIP
 *   put the spine, the two mauka legs and the Diamond Head leg 5-7 m further
 *   toward Diamond Head than the outline (the Ewa lanai wing and the
 *   Mailani Tower agree with OSM to 1-3 m). The lidar plan is symmetric about
 *   the spine (legs and pavilions pair at x = 9.5 +- 38 and +- 44 m), the OSM
 *   one is not, so the massing follows the lidar and NAIP.
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020 collection), 1 m
 *   grid, read in this frame. Base: the lowest ground under the footprint,
 *   the mauka forecourt, NAVD88 1.8 m (y = 0); the beach front lies 0.5-1 m
 *   higher, the entrance drive 1 m higher. Measured above y = 0:
 *   spine x -0.75..20.25, y -28.5..59, roof 26.4, parapet 27.7;
 *   the belfry bay across the spine at y 12..20, 31.8; the bell tower about
 *   6.4 m square at x 14.6..21, its finial 43.8; the ocean gable 31.8 at its
 *   crown (x 3..18; drawn to 33.0, as the 1 m grid clips its narrow top
 *   step and the photos show it about 1.5 storeys over the shoulders); the two towers behind it (x 0..8.5 and 15.5..20.25,
 *   y -16.5..-9.5) eaves 32.0 and 31.6, ridges 33.5 and 32.4; the mauka
 *   belvedere at x -2.5..3, y 52.5..58.5, top 35.6; the ocean pavilion
 *   x 3..18, y -36..-28.5, 11.1; the ocean wing y -26..-10, x -40..58,
 *   roof 19.2, parapet 20.9, its Ewa pavilion (x -40..-28) eaves 22.0,
 *   ridge 23.7, its Diamond Head pavilion (x 50..58, y -17..-8) eaves 23.3,
 *   ridge 25.5; the Diamond Head leg x 42..58, y -56..-10, roof 19.3; a
 *   two-storey lanai along its Diamond Head side (x 58..62.5, 11.1) and
 *   along the ocean wing's front (x 18..42, y -29.5..-26, 11.1); the
 *   entrance loggia x 20.25..31, y -8..36, roof 7.6, parapet 8.6; a
 *   two-storey wing on the spine's Ewa side (x -11..-0.75, y 0..23, 11.4);
 *   the mauka wing y 44..59, x -36..54, roof 15.4, parapet 16.8, with
 *   flat-topped junction towers (x -35..-28 and 46..52.5, y 45..51) at 22.2
 *   and stair blocks beside the spine at 21.8; the legs x -36..-20 and
 *   40..54 running mauka to y 85 and 87, roof 15.4; the Ewa lanai wing
 *   x -44..0, y -63..-27 at 7.4, with a 5.2 m part and arm further Ewa;
 *   the one-storey lobby x 31..62.5, y -10..-3.5 at 5.4 and its arm
 *   x 62.5..66, y -22..-3.5 at 7.9.
 * - Published: opened 1 February 1927, Warren & Wetmore, six storeys over
 *   the ground floor, about 400 rooms (Wikipedia "Royal Hawaiian Hotel";
 *   NRHP). The Mailani Tower (formerly the Royal Tower) 1969, 17 storeys.
 * - USGS NAIP (public domain): plan, the pale flat roofs, the green tile
 *   hip roofs on the pavilions.
 * - Colours sampled from the daylight photos: stucco in sun #e8b3a4 to
 *   #ecb5a6 (w_lemay), drawn #ebb2a5; parapet copings and cornices a paler
 *   pink #f3cbc0; tile roofs and awnings #4e5e5e to #70898f, drawn green
 *   #6e9286; flat roofs pale grey #dde5df (panoramio, from above), drawn
 *   palette roof lightened to #c7cdcc.
 *
 * Photos (evidence):
 *  - The Royal Hawaiian (2024)-L1004805, -L1004750, -L1005118, Frank
 *    Schulenburg, CC BY-SA 4.0 (ocean front of the spine; the entrance
 *    arcade and sign)
 *    https://commons.wikimedia.org/wiki/File:The_Royal_Hawaiian_(2024)-L1004805.jpg
 *    https://commons.wikimedia.org/wiki/File:The_Royal_Hawaiian_(2024)-L1004750.jpg
 *    https://commons.wikimedia.org/wiki/File:The_Royal_Hawaiian_(2024)-L1005118.jpg
 *  - Royal Hawaiian Hotel, Kalakaua Avenue, Waikiki, Honolulu, HI (and
 *    -52273172458, -52273145421, -52273410664, -52273167013,
 *    -52273412974), w_lemay, CC BY-SA 2.0 (the entrance front with the bell
 *    tower; the tower bay; the ocean front; side wings)
 *    https://commons.wikimedia.org/wiki/File:Royal_Hawaiian_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI.jpg
 *    https://commons.wikimedia.org/wiki/File:Royal_Hawaiian_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52273145421.jpg
 *    https://commons.wikimedia.org/wiki/File:Royal_Hawaiian_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52273172458.jpg
 *    https://commons.wikimedia.org/wiki/File:Royal_Hawaiian_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52273410664.jpg
 *  - THE ROYAL HAWAIIAN A LUXURY COLLECTION RESORT - panoramio, 米田賢一,
 *    CC BY 3.0 (the roofscape from above: towers, domes, hip roofs, flat
 *    roofs) https://commons.wikimedia.org/wiki/File:THE_ROYAL_HAWAIIAN_A_LUXURY_COLLECTION_RESORT_-_panoramio.jpg
 *  - Corp2267 - Flickr - NOAA Photo Library, NOAA, public domain (the ocean
 *    front from the sea: gables, the two hip-roofed towers, the bell tower)
 *    https://commons.wikimedia.org/wiki/File:Corp2267_-_Flickr_-_NOAA_Photo_Library.jpg
 *  - Royal Hawaiian Hotel seen from the sea, Gerald Farinas, public domain
 *    https://commons.wikimedia.org/wiki/File:Royal_Hawaiian_Hotel_seen_from_the_sea.jpg
 *  - Royal-hawaiian.JPG and Royal-hawaiian from beach.JPG, moore,
 *    CC BY-SA 3.0 (the entrance arcade; the Mailani Tower from the beach)
 *    https://commons.wikimedia.org/wiki/File:Royal-hawaiian.JPG
 *    https://commons.wikimedia.org/wiki/File:Royal-hawaiian_from_beach.JPG
 *  - The pink palace.jpg, Royal Hawaiian.jpg, Royal Hawaiian Hotel.jpg,
 *    Janine (Flickr), CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:The_pink_palace.jpg
 *    https://commons.wikimedia.org/wiki/File:Royal_Hawaiian_Hotel.jpg
 *  - Diamond head from Sheraton Waikiki.JPG, Z001, public domain (the Ewa
 *    wings from above) https://commons.wikimedia.org/wiki/File:Diamond_head_from_Sheraton_Waikiki.JPG
 *  - Royal Hawaiian Resort.jpg, Daniel Ramirez, CC BY 2.0; The Royal
 *    Hawaiian Hotel, Waikiki.jpg, Seagerthomas, CC BY-SA 4.0 (from the sea,
 *    with the Mailani Tower)
 *    https://commons.wikimedia.org/wiki/File:Royal_Hawaiian_Resort.jpg
 *    https://commons.wikimedia.org/wiki/File:The_Royal_Hawaiian_Hotel,_Waikiki.jpg
 *  - Mauka view from the Royal Hawaiian 2024.jpg, Viriditas, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Mauka_view_from_the_Royal_Hawaiian_2024.jpg
 * Look-only (not relied on): Joel Abroad, "Main entrance with porte
 * cochere, Royal Hawaiian Hotel" (Flickr 3290048171, CC BY-NC-SA 2.0).
 * No commercial imagery.
 *
 * Estimated: storey heights (ground 4.6 m, upper 3.3 m) from the lidar
 * roofs and the photo storey counts; window sizes and bay pitch (3.6 m on
 * the spine, 3.4 m on the wings) from w_lemay's square-on photos; the
 * curvilinear gable and shoulder profiles drawn from the photos against
 * the lidar crown heights; the arch count of the loggia (eleven, the
 * porte-cochère arch wider) from w_lemay and Schulenburg L1005118.
 *
 * Low model: all the massing above, the towers, domes and hip roofs, the
 * gables, shoulders and parapet gables, the cornices and copings, window
 * panels grouped two storeys to a panel, the loggia arches, the ocean
 * pavilion's big windows. Detail model adds: windows per storey with
 * their green awnings, the iron balconies of the tower bay, the crests,
 * the tower's corner finials and arched openings on every stage, the
 * ocean pavilion's terrace railing, the loggia's piers.
 * Left out: the blue planter urns along the parapets (too small), the
 * fretwork, the window joinery, the cabanas and umbrellas on the beach.
 *
 * Doubts: the entrance is drawn on the spine's Diamond Head face, under the
 * tower, where the lidar puts the tower and the drive; the Ewa face of the
 * spine is drawn like it with plain bays. The mauka ends of the two legs
 * and the forecourt faces are plain (no photo). The Mission parapet gables
 * along the ocean wing are placed from the NOAA photo only.
 * Night: windows, the arcade and the tower's openings glow; the pink walls
 * of the spine and tower are floodlit (w_lemay's night courtyard view).
 *
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { area, cap, lathe, triangulate, walls, type XY } from './chi-aon-center'

const ID = 'hnl-royal-hawaiian-hotel'
const ANCHOR: [number, number] = [21.2773152, -157.8291523]
const BEARING = 351.7

// ---- kit ---------------------------------------------------------------------
export type F = { c: XY; u: XY; n: XY }
export function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
export const P = (f: F, s: number, o: number, z: number): V3 => [f.c[0] + f.u[0] * s + f.n[0] * o, f.c[1] + f.u[1] * s + f.n[1] * o, z]
export const N = (f: F, ds: number, dn: number, dz: number): V3 => [f.u[0] * ds + f.n[0] * dn, f.u[1] * ds + f.n[1] * dn, dz]
export const frame = (c: XY, u: XY): F => ({ c, u, n: [u[1], -u[0]] })
/** The four faces of an axis-aligned rectangle: south, east, north, west; s runs left to right seen from outside. */
export function faces(x0: number, x1: number, y0: number, y1: number) {
  return {
    S: { f: frame([x0, y0], [1, 0]), L: x1 - x0 },
    E: { f: frame([x1, y0], [0, 1]), L: y1 - y0 },
    N: { f: frame([x1, y1], [-1, 0]), L: x1 - x0 },
    W: { f: frame([x0, y1], [0, -1]), L: y1 - y0 },
  }
}
/** A box in a facade frame: s along, o out, z up. `skip` lists faces left off (f k l r t b). */
export function fbox(p: Part, f: F, s0: number, s1: number, o0: number, o1: number, z0: number, z1: number, skip = 'b') {
  const A = (s: number, o: number, z: number) => P(f, s, o, z)
  if (!skip.includes('f')) face(p, [A(s0, o1, z0), A(s1, o1, z0), A(s1, o1, z1), A(s0, o1, z1)], N(f, 0, 1, 0))
  if (!skip.includes('k')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o0, z1), A(s0, o0, z1)], N(f, 0, -1, 0))
  if (!skip.includes('l')) face(p, [A(s0, o0, z0), A(s0, o1, z0), A(s0, o1, z1), A(s0, o0, z1)], N(f, -1, 0, 0))
  if (!skip.includes('r')) face(p, [A(s1, o0, z0), A(s1, o1, z0), A(s1, o1, z1), A(s1, o0, z1)], N(f, 1, 0, 0))
  if (!skip.includes('t')) face(p, [A(s0, o0, z1), A(s1, o0, z1), A(s1, o1, z1), A(s0, o1, z1)], [0, 0, 1])
  if (!skip.includes('b')) face(p, [A(s0, o0, z0), A(s1, o0, z0), A(s1, o1, z0), A(s0, o1, z0)], [0, 0, -1])
}
/** An axis-aligned box. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  fbox(p, frame([x0, y0], [1, 0]), 0, x1 - x0, -(y1 - y0), 0, z0, z1, skip)
}
/** A flat panel on a facade (rectangle). */
export function panel(p: Part, f: F, s0: number, s1: number, z0: number, z1: number, o = 0.05) {
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
}
/** An arch-headed panel: rectangle to zr, then a semicircle of radius w/2. */
export function archPanel(p: Part, f: F, s: number, w: number, z0: number, zr: number, o = 0.05, seg = 8) {
  const pts: V3[] = [P(f, s - w / 2, o, z0), P(f, s + w / 2, o, z0)]
  for (let i = 0; i <= seg; i++) { const a = (Math.PI * i) / seg; pts.push(P(f, s + (w / 2) * Math.cos(a), o, zr + (w / 2) * Math.sin(a))) }
  face(p, pts, N(f, 0, 1, 0))
}
/** A disc on a facade. */
export function disc(p: Part, f: F, s: number, z: number, r: number, o: number, seg = 10) {
  const pts: V3[] = []
  for (let i = 0; i < seg; i++) { const a = (2 * Math.PI * i) / seg; pts.push(P(f, s + r * Math.cos(a), o, z + r * Math.sin(a))) }
  face(p, pts, N(f, 0, 1, 0))
}
/** A profile polygon (s, z), counter-clockwise, extruded on a facade from o0 to o1. */
export function slab(p: Part, f: F, prof0: XY[], o0: number, o1: number, sides = true) {
  const prof = area(prof0) < 0 ? prof0.slice().reverse() : prof0
  const tris = triangulate(prof)
  for (const [a, b, c] of tris) {
    face(p, [P(f, prof[a][0], o1, prof[a][1]), P(f, prof[b][0], o1, prof[b][1]), P(f, prof[c][0], o1, prof[c][1])], N(f, 0, 1, 0))
    face(p, [P(f, prof[a][0], o0, prof[a][1]), P(f, prof[b][0], o0, prof[b][1]), P(f, prof[c][0], o0, prof[c][1])], N(f, 0, -1, 0))
  }
  if (!sides) return
  for (let i = 0; i < prof.length; i++) {
    const [sa, za] = prof[i], [sb, zb] = prof[(i + 1) % prof.length]
    const L = Math.hypot(sb - sa, zb - za)
    if (L < 1e-6) continue
    face(p, [P(f, sa, o0, za), P(f, sb, o0, zb), P(f, sb, o1, zb), P(f, sa, o1, za)], N(f, (zb - za) / L, 0, -(sb - sa) / L))
  }
}
/** Points of an arc from angle a0 to a1 about (cs, cz), radius r, in (s, z). */
export const arc = (cs: number, cz: number, r: number, a0: number, a1: number, n: number): XY[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cs + r * Math.cos(a), cz + r * Math.sin(a)] as XY })
/**
 * A Mission (curvilinear) gable centred at s = c: from the parapet line zb at
 * +-hw, a convex sweep up to the shoulder, a step, a concave sweep to the
 * flat crown at zt over +-top. Counter-clockwise.
 */
function missionProfile(c: number, hw: number, zb: number, zt: number, top = hw * 0.3, seg = 5): XY[] {
  const h = zt - zb, sh = zb + h * 0.5, w1 = hw - top
  const left: XY[] = []
  // a convex quarter-round from the parapet up to the shoulder
  const r1x = w1 * 0.4, r1z = sh - zb
  for (let i = 0; i <= seg; i++) { const a = Math.PI - (Math.PI / 2) * (i / seg); left.push([c - hw + r1x + r1x * Math.cos(a), zb + r1z * Math.sin(a)]) }
  // a short level step, then a concave sweep up to the crown
  const x2 = c - hw + r1x + w1 * 0.12, r2x = c - top - x2, r2z = zt - sh
  for (let i = 0; i <= seg; i++) { const b = (Math.PI / 2) * (i / seg); left.push([x2 + r2x * Math.sin(b), zt - r2z * Math.cos(b)]) }
  const right = left.map(([s, z]) => [2 * c - s, z] as XY).reverse()
  return [...left, ...right]
}
/** Concave shoulders either side of a raised bay: from the parapet at c +- hw up to the bay top at c +- bw. */
function shoulderProfile(c: number, hw: number, bw: number, zb: number, zt: number, seg = 5): XY[] {
  const left: XY[] = []
  for (let i = 0; i <= seg; i++) { const b = (Math.PI / 2) * (i / seg); left.push([c - hw + (hw - bw) * Math.sin(b), zt - (zt - zb) * Math.cos(b)]) }
  const right = left.map(([s, z]) => [2 * c - s, z] as XY).reverse()
  return [...left, ...right]
}
/** A gable or shoulder on a facade: the pink slab and a pale coping along its upper edges. */
function gable(m: M, f: F, prof: XY[], d = 0.5) {
  slab(m.pink, f, prof, -d, 0.0)
  const zb = Math.min(...prof.map((p) => p[1]))
  for (let i = 0; i < prof.length; i++) {
    const [sa, za] = prof[i], [sb, zb2] = prof[(i + 1) % prof.length]
    if (za <= zb + 1e-3 && zb2 <= zb + 1e-3) continue // the base
    const L = Math.hypot(sb - sa, zb2 - za); if (L < 1e-3) continue
    // outward normal of the edge in (s, z): the profile is counter-clockwise after slab()
    const ccw = area(prof) > 0 ? 1 : -1
    const ns = ccw * (zb2 - za) / L, nz = -ccw * (sb - sa) / L
    if (nz < -0.2) continue
    const t = 0.3, A: XY = [sa - ns * t, za - nz * t], B: XY = [sb - ns * t, zb2 - nz * t]
    face(m.trim, [P(f, sa, 0.06, za), P(f, sb, 0.06, zb2), P(f, B[0], 0.06, B[1]), P(f, A[0], 0.06, A[1])], N(f, 0, 1, 0))
  }
}
/** A hip roof over x0..x1, y0..y1 from z (eaves, with overhang `ov`) rising `rise`. */
export function hip(p: Part, x0: number, x1: number, y0: number, y1: number, z: number, rise: number, ov = 0.5) {
  const a = x0 - ov, b = x1 + ov, c = y0 - ov, d = y1 + ov
  const w = b - a, l = d - c
  let r0: V3, r1: V3
  if (w >= l) { const k = l / 2; r0 = [a + k, (c + d) / 2, z + rise]; r1 = [b - k, (c + d) / 2, z + rise] }
  else { const k = w / 2; r0 = [(a + b) / 2, c + k, z + rise]; r1 = [(a + b) / 2, d - k, z + rise] }
  const A: V3 = [a, c, z], B: V3 = [b, c, z], C: V3 = [b, d, z], D: V3 = [a, d, z]
  if (w >= l) {
    face(p, [A, B, r1, r0], [0, -1, 1]); face(p, [C, D, r0, r1], [0, 1, 1])
    face(p, [B, C, r1], [1, 0, 1]); face(p, [D, A, r0], [-1, 0, 1])
  } else {
    face(p, [B, C, r1, r0], [1, 0, 1]); face(p, [D, A, r0, r1], [-1, 0, 1])
    face(p, [A, B, r0], [0, -1, 1]); face(p, [C, D, r1], [0, 1, 1])
  }
  face(p, [A, B, C, D], [0, 0, -1])
}

export type M = { pink: Part; trim: Part; roof: Part; tile: Part; win: Part; door: Part }
export const mats = (): M => ({ pink: new Part(), trim: new Part(), roof: new Part(), tile: new Part(), win: new Part(), door: new Part() })

/**
 * A flat-roofed block: pink walls 0..par, a pale coping, the roof sunk to
 * zr, and a cornice band under the parapet. Walls listed in `open` (S E N W)
 * are left off where another block covers them.
 */
function flat(m: M, x0: number, x1: number, y0: number, y1: number, zr: number, par: number, open = '', corn = true, z0 = 0) {
  const fs = faces(x0, x1, y0, y1)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    if (open.includes(k)) continue
    const { f, L } = fs[k]
    face(m.pink, [P(f, 0, 0, z0), P(f, L, 0, z0), P(f, L, 0, par - 0.3), P(f, 0, 0, par - 0.3)], N(f, 0, 1, 0))
    // coping: a lip 0.3 high, 0.12 proud
    fbox(m.trim, f, -0.12, L + 0.12, -0.45, 0.12, par - 0.3, par, 'b')
    if (corn && par - zr > 0.6) fbox(m.trim, f, -0.2, L + 0.2, -0.05, 0.2, zr - 0.45, zr - 0.1, '')
  }
  // inner parapet face and roof
  const i = 0.45
  const ring: XY[] = [[x0 + i, y0 + i], [x1 - i, y0 + i], [x1 - i, y1 - i], [x0 + i, y1 - i]]
  for (let k = 0; k < 4; k++) {
    const a = ring[k], b = ring[(k + 1) % 4]
    const nx = -(b[1] - a[1]), ny = b[0] - a[0]
    face(m.pink, [[a[0], a[1], zr], [b[0], b[1], zr], [b[0], b[1], par - 0.3], [a[0], a[1], par - 0.3]], [nx, ny, 0])
  }
  cap(m.roof, ring, zr)
}

/** Window bays along a facade: centres from `cs`, panels w wide over the given z rows. */
export function bays(p: Part, f: F, cs: number[], w: number, rows: [number, number][], o = 0.05) {
  for (const c of cs) for (const [z0, z1] of rows) panel(p, f, c - w / 2, c + w / 2, z0, z1, o)
}
/** Evenly spaced bay centres between s0 and s1 at about `pitch`. */
export function spaced(s0: number, s1: number, pitch: number): number[] {
  const n = Math.max(1, Math.round((s1 - s0) / pitch))
  return Array.from({ length: n }, (_, i) => s0 + ((i + 0.5) * (s1 - s0)) / n)
}
/** Storey rows: floors starting at z0 every h, n floors; grouped g to a panel (low) or one each (detail). */
export function storeys(z0: number, h: number, n: number, det: boolean, g = 2, sill = 0.95, head = 2.55): [number, number][] {
  const out: [number, number][] = []
  if (det) { for (let i = 0; i < n; i++) out.push([z0 + i * h + sill, z0 + i * h + head]); return out }
  for (let i = 0; i < n; i += g) { const k = Math.min(g, n - i); out.push([z0 + i * h + sill, z0 + (i + k - 1) * h + head]) }
  return out
}
/** Windows with awnings (detail) or grouped panels (low). */
function windows(m: M, f: F, cs: number[], w: number, z0: number, h: number, n: number, det: boolean) {
  const rows = storeys(z0, h, n, det)
  bays(m.win, f, cs, w, rows)
  if (!det) return
  for (const c of cs) for (const [, z1] of rows) awning(m.tile, f, c, w + 0.3, z1 + 0.15)
}
/** A canvas awning over a window: sloped top and two cheeks. */
function awning(p: Part, f: F, c: number, w: number, z: number, d = 0.7, drop = 0.6) {
  const a = c - w / 2, b = c + w / 2
  face(p, [P(f, a, 0.05, z), P(f, b, 0.05, z), P(f, b, d, z - drop), P(f, a, d, z - drop)], N(f, 0, drop, d))
  face(p, [P(f, a, 0.05, z), P(f, a, d, z - drop), P(f, a, 0.05, z - drop)], N(f, -1, 0, 0))
  face(p, [P(f, b, 0.05, z), P(f, b, 0.05, z - drop), P(f, b, d, z - drop)], N(f, 1, 0, 0))
}

/** A small square tower with arched openings and a green tile hip roof. */
function hipTower(m: M, x0: number, x1: number, y0: number, y1: number, zb: number, ze: number, ridge: number, det: boolean) {
  box(m.pink, x0, x1, y0, y1, zb, ze - 0.35, 'b')
  box(m.trim, x0 - 0.15, x1 + 0.15, y0 - 0.15, y1 + 0.15, ze - 0.35, ze, 'b')
  hip(m.tile, x0, x1, y0, y1, ze, ridge - ze, 0.45)
  const fs = faces(x0, x1, y0, y1)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = fs[k]
    const n = L > 6 ? 3 : 2, w = Math.min(0.9, (L - 1.2) / n - 0.5)
    for (const c of spaced(0.4, L - 0.4, (L - 0.8) / n)) archPanel(m.win, f, c, w, ze - 2.6, ze - 1.0 - w / 2, 0.05, det ? 8 : 4)
  }
}

/** A domed belvedere or bell-tower top: square stage, (octagonal lantern), dome, finial. */
function domedTower(m: M, cx: number, cy: number, half: number, z0: number, zStage: number, lantern: [number, number] | null, rDome: number, zTop: number, det: boolean) {
  box(m.pink, cx - half, cx + half, cy - half, cy + half, z0, zStage - 0.45, 'b')
  box(m.trim, cx - half - 0.25, cx + half + 0.25, cy - half - 0.25, cy + half + 0.25, zStage - 0.45, zStage, 'b')
  const fs = faces(cx - half, cx + half, cy - half, cy + half)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = fs[k]
    const w = Math.min(1.5, L * 0.3)
    archPanel(m.win, f, L / 2, w, z0 + 0.8, zStage - 1.2 - w / 2, 0.05, det ? 8 : 6)
    if (det) for (const s of [0.25, L - 0.25]) fbox(m.trim, f, s - 0.25, s + 0.25, -0.25, 0.25, zStage, zStage + 0.9, 'b') // corner finial piers
  }
  let z = zStage
  if (lantern) {
    const [rL, zL] = lantern
    lathe(m.pink, cx, cy, [[rL, z], [rL, zL - 0.35]], 8, Math.PI / 8)
    lathe(m.trim, cx, cy, [[rL + 0.2, zL - 0.35], [rL + 0.2, zL], [0.01, zL]], 8, Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4, a2 = a + Math.PI / 4, ac = (a + a2) / 2
      const ap = rL * Math.cos(Math.PI / 8)
      const f = frame([cx + ap * Math.cos(ac) - Math.sin(ac) * 0, cy + ap * Math.sin(ac)], [-Math.sin(ac), Math.cos(ac)])
      archPanel(m.win, f, 0, rL * 0.45, z + 0.35, zL - 0.9 - rL * 0.22, 0.04, det ? 6 : 3)
    }
    z = zL
  }
  const seg = det ? 12 : 10, prof: XY[] = []
  for (let i = 0; i <= 6; i++) { const a = (Math.PI / 2) * (i / 6); prof.push([Math.max(0.01, rDome * Math.cos(a)), z + rDome * 1.1 * Math.sin(a)]) }
  lathe(m.pink, cx, cy, prof, seg)
  const zt = z + rDome * 1.1
  lathe(m.trim, cx, cy, [[0.3, zt - 0.05], [0.35, zt + 0.25], [0.18, zt + 0.4], [0.3, zt + 0.6], [0.01, zTop]], 8)
}

// ---- the building ------------------------------------------------------------
const CX = 9.75 // spine centre
const SX0 = -0.75, SX1 = 20.25, SY0 = -28.5, SY1 = 59
const S_ROOF = 26.4, S_PAR = 27.7
const GF = 4.6, FH = 3.3 // ground floor, upper storeys

function build(det: boolean): M {
  const m = mats()

  // -- the spine
  flat(m, SX0, SX1, SY0, SY1, S_ROOF, S_PAR)
  {
    const fs = faces(SX0, SX1, SY0, SY1)
    // Diamond Head (entrance) face: bays either side of the tower bay, above the loggia
    const E = fs.E
    const left = spaced(-SY0 - 28.5 + 0.8, -SY0 + 12 - 0.8, 3.6).map((s) => s) // y -28.5..12
    const right = spaced(-SY0 + 20 + 0.8, -SY0 + 59 - 0.8, 3.6)
    windows(m, E.f, [...left, ...right], 1.25, GF, FH, 6, det)
    // tower bay (y 12..20): triple windows on floors 2, 4, 6 and the crest
    const tb = -SY0 + 16
    for (const fl of [1, 3, 5]) {
      panel(m.win, E.f, tb - 1.6, tb + 1.6, GF + fl * FH + 0.6, GF + fl * FH + 2.7)
      if (det) {
        fbox(m.trim, E.f, tb - 1.9, tb + 1.9, 0, 0.7, GF + fl * FH + 0.3, GF + fl * FH + 0.45, 'b') // balcony slab
        fbox(m.trim, E.f, tb - 1.9, tb + 1.9, 0.6, 0.7, GF + fl * FH + 0.45, GF + fl * FH + 1.4, 'bt') // rail band
        awning(m.tile, E.f, tb, 3.6, GF + fl * FH + 2.9, 0.6, 0.4)
      }
    }
    for (const fl of [0, 2, 4]) for (const ds of [-1.2, 0, 1.2]) panel(m.win, E.f, tb + ds - 0.4, tb + ds + 0.4, GF + fl * FH + 1.0, GF + fl * FH + 2.2)
    // the tower bay pilasters
    for (const s of [tb - 4, tb + 4]) fbox(m.trim, E.f, s - 0.4, s + 0.4, 0, 0.3, GF, S_PAR + 0.3, 'b')
    // Ewa face: plain bays
    windows(m, fs.W.f, spaced(0.8, fs.W.L - 0.8, 3.6).filter((s) => { const y = SY1 - s; return !(y > 0 && y < 23) || true }), 1.25, GF, FH, 6, det)
    // mauka end (north face): five bays
    windows(m, fs.N.f, spaced(1.5, fs.N.L - 1.5, 3.7), 1.25, GF, FH, 6, det)
    // ocean end: the gable face, five bays with the centre one doubled
    const S = fs.S
    windows(m, S.f, [CX - SX0 - 7.2, CX - SX0 - 3.6, CX - SX0 + 3.6, CX - SX0 + 7.2], 1.25, 11.2, FH, 4, det)
    for (const fl of [0, 1, 2, 3]) panel(m.win, S.f, CX - SX0 - 1.2, CX - SX0 + 1.2, 11.2 + fl * FH + 0.8, 11.2 + fl * FH + 2.6)
    if (det) for (const fl of [1, 3]) fbox(m.trim, S.f, CX - SX0 - 1.6, CX - SX0 + 1.6, 0, 0.6, 11.2 + fl * FH + 0.3, 11.2 + fl * FH + 1.2, 'b')
    windows(m, S.f, [CX - SX0 - 7.2, CX - SX0 - 3.6, CX - SX0, CX - SX0 + 3.6, CX - SX0 + 7.2].filter((s) => Math.abs(s - (CX - SX0)) > 6), 1.25, GF, FH, 2, det)
    // the stepped ocean gable with its crest
    gable(m, S.f, missionProfile(CX - SX0 + 0.75, 7.5, S_PAR - 0.3, 33.0, 2.2, 6), 0.6)
    disc(m.tile, S.f, CX - SX0 + 0.75, 30.0, 1.4, 0.14, det ? 12 : 8) // the crest (blue-green shield)
    lathe(m.trim, ...(P(S.f, CX - SX0 + 0.75, -0.3, 0).slice(0, 2) as [number, number]), [[0.35, 33.0], [0.4, 33.5], [0.01, 34.4]], 6)
  }

  // the belfry bay across the spine, with Mission shoulders on both long faces
  flat(m, SX0, SX1, 12, 20, 31.4, 31.86, '', false) // coping 0.06 over the shoulder gables' tops
  for (const sd of [-1, 1]) {
    const f = sd > 0 ? frame([SX1, 0], [0, 1]) : frame([SX0, 0], [0, -1])
    const c = sd > 0 ? 16 : -16
    if (sd > 0) gable(m, f, shoulderProfile(c, 9.0, 4.0, S_PAR - 0.3, 31.8))
    // the Ewa face: a broad Mission gable with the crest over the belfry bay
    else gable(m, f, missionProfile(c, 7.5, S_PAR - 0.3, 34.2, 1.8, 6), 0.4)
    disc(m.tile, f, c, sd > 0 ? 29.6 : 30.6, 1.0, 0.06, det ? 12 : 8) // coat of arms
  }
  // the bell tower on the Diamond Head face of the spine
  domedTower(m, 17.6, 16, 3.4, 31.8, 38.4, [2.4, 41.0], 2.3, 44.4, det)

  // the mauka belvedere on the spine's Ewa corner, and the raised mauka parapet
  domedTower(m, 0.25, 55.5, 2.75, S_PAR - 0.2, 32.4, null, 2.2, 35.6, det)
  flat(m, 3.0, SX1 - 0.06, 54.5, SY1, 26.9, 27.5, 'N', false) // kept off the spine parapet's inner face
  // the two hip-roofed towers behind the ocean gable
  hipTower(m, 0.0, 8.5, -16.5, -9.5, S_ROOF, 32.0, 33.5, det)
  hipTower(m, 15.5, 20.25, -16.5, -9.5, S_ROOF, 31.6, 32.4, det)

  // the ocean pavilion: two storeys, three big windows, a terrace on top
  flat(m, 3.0, 18.0, -36.0, SY0, 11.1, 11.9, 'N')
  {
    const fs = faces(3.0, 18.0, -36.0, SY0)
    for (const c of [3.0, 7.5, 12.0]) panel(m.win, fs.S.f, c, c + 3.0, 1.0, 4.4)
    for (const c of [2.2, 5.9, 9.6, 13.3]) panel(m.win, fs.S.f, c - 0.6, c + 0.6, 6.4, 9.4)
    if (det) for (const c of [4.5, 9.0, 13.5]) awning(m.tile, fs.S.f, c, 3.4, 4.7, 1.0, 0.5)
    for (const k of ['E', 'W'] as const) windows(m, fs[k].f, [3.75], 1.2, 0, 4.6, 2, det)
  }

  // the one-storey lobby (OSM way/1115388334) between the ocean wing and the
  // drive, with its arm toward the Mailani Tower: lidar 5.4 and 7.9 m
  flat(m, 31.0, 62.5, -10.0, -3.5, 5.4, 6.0, 'SW', false)
  flat(m, 62.5, 66.0, -22.0, -3.5, 7.9, 8.4, '', false)
  {
    const a = faces(31.0, 62.5, -10.0, -3.5), b = faces(62.5, 66.0, -22.0, -3.5)
    for (const c of spaced(0.5, a.N.L - 0.5, 4.0)) panel(m.win, a.N.f, c - 1.5, c + 1.5, 0.6, 4.4)
    for (const c of spaced(0.5, b.E.L - 0.5, 4.0)) panel(m.win, b.E.f, c - 1.5, c + 1.5, 0.6, 6.4)
    for (const c of spaced(0.3, b.N.L - 0.3, 3.0)) panel(m.win, b.N.f, c - 1.2, c + 1.2, 0.6, 6.4)
  }

  // -- the ocean wing across the spine (five storeys) and its pavilions
  flat(m, -40.0, 58.0, -26.0, -10.0, 19.2, 20.9)
  {
    const fs = faces(-40.0, 58.0, -26.0, -10.0)
    const skip = (x: number) => (x > SX0 - 1 && x < SX1 + 1)
    for (const k of ['S', 'N'] as const) {
      const f = fs[k].f, L = fs[k].L
      const cs = spaced(13.0, L - 9.0, 3.4).filter((s) => !skip(k === 'S' ? -40 + s : 58 - s))
      windows(m, f, cs, 1.2, GF, FH, 4, det)
      if (det || k === 'S') windows(m, f, cs.filter((_, i) => i % 2 === 0), 1.2, 0.0, GF, 1, det)
    }
    // Mission parapet gables along the ocean front, two each side of the spine
    for (const x of [-20.5, -9.0, 30.0, 41.5]) {
      const s = x + 40
      gable(m, fs.S.f, missionProfile(s, 2.8, 20.6, 23.2, 0.8, 4), 0.52) // deeper than the coping, off its back face
      if (det) disc(m.tile, fs.S.f, s, 21.6, 0.45, 0.05, 8)
    }
  }
  // Ewa pavilion
  flat(m, -40.0, -28.0, -26.0, -10.0, 21.6, 22.0, '', false)
  hip(m.tile, -40.0, -28.0, -26.0, -10.0, 22.0, 1.7, 0.5)
  {
    const fs = faces(-40.0, -28.0, -26.0, -10.0)
    for (const k of ['S', 'W', 'N'] as const) windows(m, fs[k].f, spaced(1.2, fs[k].L - 1.2, 3.6), 1.2, GF, FH, 5, det)
  }
  // Diamond Head pavilion
  flat(m, 50.0, 58.0, -17.0, -8.0, 22.9, 23.3, '', false)
  hip(m.tile, 50.0, 58.0, -17.0, -8.0, 23.3, 2.2, 0.5)
  {
    const fs = faces(50.0, 58.0, -17.0, -8.0)
    for (const k of ['N', 'E'] as const) windows(m, fs[k].f, spaced(1.0, fs[k].L - 1.0, 3.4), 1.2, GF, FH, 5, det)
  }

  // -- the Diamond Head leg to the beach, with its lanai
  flat(m, 42.0, 58.0, -56.0, -26.0, 19.3, 20.9, 'N')
  {
    const fs = faces(42.0, 58.0, -56.0, -26.0)
    windows(m, fs.W.f, spaced(1.5, fs.W.L - 1.5, 3.4), 1.2, GF, FH, 4, det)
    windows(m, fs.E.f, spaced(1.5, fs.E.L - 1.5, 3.4), 1.2, 11.2, FH, 2, det)
    windows(m, fs.S.f, spaced(1.5, fs.S.L - 1.5, 3.4), 1.2, GF, FH, 4, det)
    gable(m, fs.S.f, missionProfile(8.0, 6.0, 20.6, 23.0, 1.4, 5))
    windows(m, fs.W.f, spaced(1.5, fs.W.L - 1.5, 3.4).filter((_, i) => i % 2 === 1), 1.4, 0, GF, 1, det)
  }
  flat(m, 58.0, 62.5, -56.0, -17.0, 11.1, 11.8, 'W')
  {
    const f = faces(58.0, 62.5, -56.0, -17.0).E
    for (const c of spaced(0.5, f.L - 0.5, 3.4)) { archPanel(m.door, f.f, c, 2.2, 0.0, 3.0, 0.05, det ? 8 : 4); panel(m.win, f.f, c - 0.6, c + 0.6, 6.0, 9.4) }
  }
  flat(m, SX1, 42.0, -29.5, -26.0, 11.1, 11.8, 'N')
  {
    const f = faces(SX1, 42.0, -29.5, -26.0).S
    for (const c of spaced(0.5, f.L - 0.5, 3.6)) { archPanel(m.door, f.f, c, 2.4, 0.0, 3.2, 0.05, det ? 8 : 4); panel(m.win, f.f, c - 0.6, c + 0.6, 6.2, 9.4) }
  }

  // -- the entrance loggia on the spine's Diamond Head side
  flat(m, SX1, 31.0, -8.0, 36.0, 7.6, 8.6, 'W')
  {
    const fs = faces(SX1, 31.0, -8.0, 36.0)
    const E = fs.E.f, L = fs.E.L
    const n = 11, pitch = L / n
    for (let i = 0; i < n; i++) {
      const c = (i + 0.5) * pitch, mid = i === 5
      const w = mid ? pitch - 0.7 : pitch - 1.1
      archPanel(m.door, E, c, w, 0.0, mid ? 5.6 - w / 2 : 5.2 - w / 2, 0.05, det ? 10 : 6)
      if (det) fbox(m.trim, E, c + pitch / 2 - 0.45, c + pitch / 2 + 0.45, 0, 0.35, 0, 5.2, 'b')
    }
    // the sign band and pilasters over the porte-cochère arch
    fbox(m.trim, E, 5.5 * pitch - 3.0, 5.5 * pitch + 3.0, 0, 0.3, 6.0, 7.0, 'b')
    for (const k of ['S', 'N'] as const) for (const c of spaced(0.5, fs[k].L - 0.5, 3.6)) archPanel(m.door, fs[k].f, c, 2.4, 0, 3.4, 0.05, det ? 8 : 4)
  }

  // -- the two-storey wing on the spine's Ewa side
  flat(m, -11.0, SX0, 0.0, 23.0, 11.0, 11.8, 'E')
  {
    const fs = faces(-11.0, SX0, 0.0, 23.0)
    windows(m, fs.W.f, spaced(1, fs.W.L - 1, 3.6), 1.3, 0.6, 4.6, 2, det)
  }

  // -- the mauka wing, its junction towers and stair blocks, and the two legs
  flat(m, -36.0, 54.0, 44.0, 59.0, 15.4, 16.8)
  {
    const fs = faces(-36.0, 54.0, 44.0, 59.0)
    for (const k of ['S', 'N'] as const) {
      const f = fs[k].f, L = fs[k].L
      const cs = spaced(17.0, L - 15.0, 3.4).filter((s) => { const x = k === 'S' ? -36 + s : 54 - s; return x < SX0 - 1 || x > SX1 + 1 })
      windows(m, f, cs, 1.2, 4.2, FH, 3, det)
    }
  }
  for (const [x0, x1] of [[-35.0, -28.0], [46.0, 52.5]]) {
    flat(m, x0, x1, 45.0, 51.0, 21.6, 22.2, '', false)
    const fs = faces(x0, x1, 45.0, 51.0)
    for (const k of ['S', 'E', 'W'] as const) windows(m, fs[k].f, [fs[k].L / 2], 1.2, 15.4, FH, 1, det)
  }
  flat(m, -6.0, SX0, 48.0, 54.0, 21.4, 21.8, 'E', false)
  flat(m, SX1, 24.0, 48.0, 54.0, 21.6, 22.0, 'W', false)
  for (const [x0, x1, y1] of [[-36.0, -20.0, 85.0], [40.0, 54.0, 87.0]]) {
    flat(m, x0, x1, 59.0, y1, 15.4, 16.8, 'S')
    const fs = faces(x0, x1, 59.0, y1)
    for (const k of ['E', 'W'] as const) windows(m, fs[k].f, spaced(1.5, fs[k].L - 1.5, 3.4), 1.2, 4.2, FH, 3, det)
    windows(m, fs.N.f, spaced(1.5, fs.N.L - 1.5, 3.4), 1.2, 4.2, FH, 3, det)
    gable(m, fs.N.f, missionProfile(fs.N.L / 2, fs.N.L / 2 - 1.5, 16.5, 18.6, 1.6, 5))
  }

  // -- the low beach lanai wing on the Ewa side
  flat(m, -44.0, 0.0, -63.0, -26.0, 7.0, 7.8, 'N')
  {
    const fs = faces(-44.0, 0.0, -63.0, -26.0)
    for (const k of ['S', 'E'] as const) for (const c of spaced(1.0, fs[k].L - 1.0, 4.0)) panel(m.door, fs[k].f, c - 1.4, c + 1.4, 0.6, 4.6)
  }
  flat(m, -54.0, -44.0, -52.0, -26.0, 4.8, 5.4, 'E')
  {
    // the arm running Ewa from the pavilion (OSM outline)
    const ring: XY[] = [[-46.8, -17.2], [-59.5, -8.1], [-66.4, -17.7], [-55.4, -25.5], [-52.4, -27.6], [-44.0, -27.6], [-44.0, -17.2]]
    walls(m.pink, ring, 0, 5.4) // counter-clockwise already
    cap(m.roof, ring, 5.4)
  }
  return m
}

const lit = (p: V3, n: V3) => (n[2] > 0.8 ? 0.2 : Math.max(0, Math.min(1, (p[2] - 4) / 40)) * (p[0] > -2 && p[0] < 23 ? 1 : 0.45))
export function write(id: string, name: string, anchor: [number, number], bearing: number, m: M, det: boolean, height: number, flood?: (p: V3, n: V3) => number, trimColor = 0xf3cbc0) {
  const parts = [
    { part: m.pink, material: { ...finish('rh-pink', 0xebb2a5), floodlight: flood } },
    { part: m.trim, material: { ...PALETTE.trim, color: trimColor } },
    { part: m.roof, material: { ...PALETTE.roof, color: 0xc7cdcc } },
    { part: m.tile, material: finish('rh-green-tile', 0x6e9286) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor, bearing, height })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${id}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) {
  for (const det of [false, true]) {
    write(ID, 'Royal Hawaiian Hotel', ANCHOR, BEARING, build(det), det, 43.8, lit)
  }
}
