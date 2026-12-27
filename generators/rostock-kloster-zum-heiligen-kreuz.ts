/**
 * Kloster zum Heiligen Kreuz, Rostock: the Cistercian nunnery founded in
 * 1270, its church (the Universitätskirche) and the convent ranges round
 * the cloister, today the Kulturhistorisches Museum. Original procedural
 * geometry, CC0-1.0, no textures.  bun generators/rostock-kloster-zum-heiligen-kreuz.ts
 *
 * Writes two levels of detail in the same frame:
 *  - models/rostock-kloster-zum-heiligen-kreuz.glb, the low model;
 *  - models/rostock-kloster-zum-heiligen-kreuz.detail.glb, drawn from
 *    zoom 17: tracery in every church window, pale reveals round the gable
 *    niches, windows per storey on the ranges, the church roof's small
 *    dormers, the open lantern of the roof turret, weathercock and crosses,
 *    door leaves and the slate cappings of the buttress steps.
 *
 * One model (STYLE.md, "One building per model"): the church and the
 * ranges touch above ground. The north walk and north range stand against
 * the church's south wall, the east range runs up to it, and the west,
 * south and east ranges close the ring round the cloister garth, so all
 * of OSM relation/8511305 and the church outline way/34479566 are drawn
 * here. Left out, as separate buildings: way/165494774 (a 3 m outbuilding
 * north of the west range, not joined to it), way/34479560 (the
 * Klosterhof houses south-east), way/311528750 (a shed).
 *
 * Frame: x east, y north, z up, metres, turned to bearing -8.5 (the
 * church's long walls and the ranges run at 81.5 / 171.5 degrees), so +x
 * runs down the church to the choir. Anchor = the area centroid of the
 * church outline plus the convent's multipolygon, lng 12.132452,
 * lat 54.087441. z = 0 is the lowest ground under the footprint (DGM1, at
 * the north end of the west range); the ground rises about 1 m to the
 * church and about 2 m to the south range by the city wall, so the walls
 * there sink that much into the map's terrain. elevation 0.
 *
 * Identity, in order: the brick church with its huge steep red tile roof
 * over the low aisleless nave and the narrower, taller choir, one roof
 * plane over both, hipped round the 5/8 apse; the slender octagonal roof
 * turret with its open lantern and tall dark spire; the west front's
 * stepped gable with seven tall blind pointed niches, corner pinnacles and
 * a cross; big three-light pointed windows between stepped buttresses with
 * slate weatherings, the choir's tall windows and white plastered blind
 * windows under two white frieze bands; the convent's red-roofed ranges
 * round the cloister, the west range with its high north gable of grouped
 * niches, the south range's long roof down over the walk.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL), read in this frame: church
 *    way/34479566 (x -0.5..49, y 4..26) with parts 231937999 (nave and
 *    choir, nave y 5.3..24.7, choir y 9.4..20.8 east of x 32), 231937993
 *    (apse, to x 48.1), 231937994 (roof turret at x 23.7, y 15.0, r 1.3,
 *    tagged 32 m), 231938023 / 231938026 (porches, 2.5 m), 231938006 and
 *    231938000..020 (buttresses, 14 m), 231938022; convent multipolygon
 *    relation/8511305 (outer way/614919317, garth way/614919314) with
 *    parts 34479563 (west range, 15.7 m), 34479543 (its north wing,
 *    14.6 m), 34479572 (west annex, 12 m), 34479533 (link, 11.3 m),
 *    34479537 (south-west block, 10.5 m), 34479619 (south range),
 *    34479432 (north and east walks, 9 m), 231938025 (east range, 9 m).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Measured above z = 0:
 *    church ridge 30.4 (x 3..47), nave eaves 16.3, the roof plane slope
 *    1.45 (55 deg) carrying on over the choir, whose walls reach it at
 *    22.2 (1 m cells); the turret's cells to 36.9 (a needle is missed);
 *    west range ridge 17.0 at x -21, eaves 9.0; its north wing ridge 14.0,
 *    eaves 7.3; west annex ridge 13.6, eaves 8.2; north range ridge 12.0 at
 *    y 6, eaves 7.3; north walk lean-to 10.6 to 6.6; east range ridge 9.8
 *    at x 16.3, eaves 6.6, its east lean-to to 4.6; south range ridge 16.7
 *    at y -32, south eave 9.4, the north slope running down over the walk
 *    to 4.7 at the garth; south-west block flat at 9.2. OSM's 22.7 m for
 *    the church is too low for the measured ridge and is not used.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): plan, the red tile roofs,
 *    the dark roof of the west annex, the garth, the turret's place.
 *  - Mapterhorn terrain: flat within 2.4 m over the footprint.
 *  - Photos (Wikimedia Commons, all EVIDENCE):
 *    - Whgler, "Klosterkirche zum Heiligen Kreuz 2026a.jpg", CC BY 4.0:
 *      the choir and the nave's south side from the south-east; the
 *      choir's higher walls under the same roof plane.
 *    - Ch. Pagenkopf, "Universitätskirche.jpg", CC BY-SA 3.0: the south
 *      side, the white blind windows and frieze bands of the choir, the
 *      low white niches under the nave windows, the roof's small dormers.
 *    - Tmv23, "Kloster zum Heiligen Kreuz, Universitätskirche, WLM
 *      2011.jpg", CC BY-SA 3.0: the north side and the west gable from the
 *      north-west, the round stair turret, the window sizes.
 *    - Schiwago, "Rostock Kloster Giebel 2011-02-12.jpg", CC BY 2.5: the
 *      west gable close up (seven niches, two steps, pinnacles, cross) and
 *      the turret's lantern and flared spire.
 *    - Dietmar Rabich, "Rostock, Kloster zum Heiligen Kreuz, Klosterkirche
 *      -- 2024 -- 5308.jpg", CC BY-SA 4.0: the apse from the east.
 *    - Darkone, "Rostock Kirche Kloster zum Heiligen Kreuz.jpg",
 *      CC BY-SA 2.5: the apse from the south-east.
 *    - Schiwago, "Rostock Kloster zum Heiligen Kreuz 2008-02-16.jpg",
 *      CC BY-SA 3.0: the west range's north wing and its north gable.
 *    - Hajotthu, "Kloster z Heiligen Kreuz Rostock.JPG", CC BY-SA 3.0, and
 *      Matthias Süßen, "Kloster-Rostock-2026-09-msu-112-.jpg",
 *      CC BY-SA 4.0: the south range's east gable and the church's south
 *      side over the convent roofs, from the city wall.
 *    - Hajotthu, "Kloster z Heiligen Kreuz Innenhof.JPG", CC BY-SA 3.0:
 *      the garth, its east and north walks: casements under segmental
 *      arches, a door, round-arched openings, small windows above.
 *    - Hajotthu, "Kulturhistorischs Museum Rostock Eingang.JPG",
 *      CC BY-SA 3.0: the museum entrance, the whitewashed east lean-to
 *      with its green double door.
 *    - Derbrauni, "Kulturhistorisches Museum Rostock 01.jpg",
 *      CC BY-SA 4.0: the convent's east side.
 *  - Heights scaled from the photos: the west gable's steps (slope end
 *    28.2, step 31.1, top 34.0, half-widths 3.8 / 2.85 / 1.8 m), the
 *    turret (lantern 31.4..32.7, spire to 43.0, from the lantern's 2.7 m
 *    width in the north-west photo), the church windows (sills 4.6,
 *    heads 14.8; choir 4.2..18.6), the round turret's cone (to 16.5).
 * Look-only (not evidence, FAL is not an evidence licence; nothing in the
 * model rests on it): A.Savin, "Rostock asv2018-05 img52
 * HolyCrossAbbey.jpg", Free Art License, a view from the south-east.
 * No commercial imagery, no 3D city models.
 *
 * Left out: the garth's lawn and paths (the map's); the per-course
 * banding and glazed bricks of the church; the clock and the church's
 * small north-west buttress stair; the inner faces of the ranges' windows
 * where no photo shows them are estimated (see doubts).
 *
 * Doubts: the west side of the west range and the west annex, the south
 * range's south face and the garth faces of the south and west ranges are
 * not in the photos; the south range's garth face carries on the pattern of
 * the photographed walks, the others are an estimate (two rows of plain panels at the
 * bay spacing of the photographed north wing). The west annex's dark roof
 * is from the orthophoto only. The north wing's ridge sits about 1 m
 * east of the outline's centre in the 1 m surface model; it is drawn
 * centred, as OSM's walls give it.
 */
import { closed } from './close-backs'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { triangulate, type XY } from './chi-aon-center'
import { face, ngon, lathe, spire, walls, cap, rect, ccw, ball, discOn } from './munich-frauenkirche'
import { writeLods, fac, boxF as boxF0, pane, surround, tracery, archPts, wallSlab, bar, type Fac, type ArchKind } from './frankfurt-roemer'

const ID = 'rostock-kloster-zum-heiligen-kreuz'
const BEARING = -8.5

// ------------------------------------------------------------------ church
const YC = 15.0 // church axis
const NX0 = 1.6, NX1 = 32.0 // nave west wall, nave east end
const NY0 = 5.3, NY1 = 24.7 // nave walls
const CY0 = 9.35, CY1 = 20.65 // choir walls
const AX = 42.45 // centre of the apse polygon
const CA = YC - CY0 // apothem of the apse
const T8 = Math.tan(Math.PI / 8)
const ZR = 30.4 // ridge
const SL = (ZR - 16.3) / (YC - NY0) // roof slope
const ZEN = ZR - SL * (YC - NY0) // nave eaves 16.3
const ZEC = ZR - SL * CA // choir eaves 22.2
const TX = 23.7, TY = 15.0 // roof turret

// ---------------------------------------------------------------- helpers

/** boxF closed at the back too, so a block standing proud of its wall (a coping, a pinnacle, a buttress past a corner) has no open side. */
function boxF(p: Part, F: Fac, s0: number, s1: number, z0: number, z1: number, o0: number, o1: number, bottom = true) {
  boxF0(p, F, s0, s1, z0, z1, o0, o1, bottom)
  if (o0 <= 0) { const P = F.P; face(p, [P(s0, z0, o0), P(s1, z0, o0), P(s1, z1, o0), P(s0, z1, o0)], F.V(0, 0, -1)) }
}
type Map3 = (u: number, v: number, z: number) => V3
const MX: Map3 = (u, v, z) => [u, v, z]
const MY: Map3 = (u, v, z) => [v, u, z]
const MXf: Map3 = (u, v, z) => [u, -v, z]
const MYf: Map3 = (u, v, z) => [-v, u, z]

/**
 * A gabled range in a local frame (u along the ridge, v across): long
 * walls at v0 (top e0) and v1 (top e1), the ridge at v = vr, height zr;
 * end walls (with their gables) at u0 and u1 when `endsDrawn`. The roof
 * overhangs the eaves by `o` and the ends by `ends`. With vr == v1 it is a
 * lean-to whose high side stands against something (e1 = the low wall
 * top on that side, no plane beyond the ridge).
 */
function range(wall: Part, roof: Part, M: Map3, u0: number, u1: number, v0: number, v1: number, vr: number, zr: number, e0: number, e1: number, o = 0.4, ends = 0.25, endsDrawn: [boolean, boolean] = [true, true], walled: [boolean, boolean] = [true, true]) {
  const N = (nu: number, nv: number, nz: number) => M(nu, nv, nz)
  const shed = Math.abs(v1 - vr) < 1e-6
  // long walls
  if (walled[0]) face(wall, [M(u0, v0, 0), M(u1, v0, 0), M(u1, v0, e0), M(u0, v0, e0)], N(0, -1, 0))
  if (walled[1]) face(wall, [M(u0, v1, 0), M(u1, v1, 0), M(u1, v1, shed ? zr : e1), M(u0, v1, shed ? zr : e1)], N(0, 1, 0))
  // end walls with the gable
  const prof: [number, number][] = shed ? [[v0, 0], [v1, 0], [v1, zr], [v0, e0]] : [[v0, 0], [v1, 0], [v1, e1], [vr, zr], [v0, e0]]
  if (endsDrawn[0]) face(wall, prof.map(([v, z]) => M(u0, v, z)), N(-1, 0, 0))
  if (endsDrawn[1]) face(wall, prof.map(([v, z]) => M(u1, v, z)), N(1, 0, 0))
  // roof planes
  const ua = u0 - ends, ub = u1 + ends
  const s0 = (zr - e0) / (vr - v0)
  const lo0 = e0 - s0 * o
  face(roof, [M(ua, v0 - o, lo0), M(ub, v0 - o, lo0), M(ub, vr, zr), M(ua, vr, zr)], N(0, -s0, 1))
  face(roof, [M(ua, v0 - o, lo0 - 0.28), M(ub, v0 - o, lo0 - 0.28), M(ub, v0 - o, lo0), M(ua, v0 - o, lo0)], N(0, -1, 0))
  face(roof, [M(ua, v0 - o, lo0 - 0.28), M(ub, v0 - o, lo0 - 0.28), M(ub, v0, e0 - 0.1), M(ua, v0, e0 - 0.1)], N(0, 0, -1))
  for (const [u, s] of [[ua, -1], [ub, 1]] as [number, number][]) face(roof, [M(u, v0 - o, lo0 - 0.28), M(u, v0 - o, lo0), M(u, vr, zr), M(u, vr, zr - 0.3)], N(s, 0, 0))
  // the undersides of the verges, seen from below at the gables
  const under = (v: number, z: number) => { for (const [a, b] of [[ua, u0 + 0.02], [u1 - 0.02, ub]]) if (ends > 0) face(roof, [M(a, v, z - 0.28), M(b, v, z - 0.28), M(b, vr, zr - 0.3), M(a, vr, zr - 0.3)], N(0, 0, -1)) }
  under(v0 - o, lo0)
  if (!shed) under(v1 + o, e1 - ((zr - e1) / (v1 - vr)) * o)
  if (!shed) {
    const s1 = (zr - e1) / (v1 - vr)
    const lo1 = e1 - s1 * o
    face(roof, [M(ua, v1 + o, lo1), M(ub, v1 + o, lo1), M(ub, vr, zr), M(ua, vr, zr)], N(0, s1, 1))
    face(roof, [M(ua, v1 + o, lo1 - 0.28), M(ub, v1 + o, lo1 - 0.28), M(ub, v1 + o, lo1), M(ua, v1 + o, lo1)], N(0, 1, 0))
    face(roof, [M(ua, v1 + o, lo1 - 0.28), M(ub, v1 + o, lo1 - 0.28), M(ub, v1, e1 - 0.1), M(ua, v1, e1 - 0.1)], N(0, 0, -1))
    for (const [u, s] of [[ua, -1], [ub, 1]] as [number, number][]) face(roof, [M(u, v1 + o, lo1 - 0.28), M(u, v1 + o, lo1), M(u, vr, zr), M(u, vr, zr - 0.3)], N(s, 0, 0))
  }
}

/** Clip a polygon in (s, z) to z >= zb (above) or z <= zb (below). */
function clipZ(poly: XY[], zb: number, above: boolean): XY[] {
  const inside = (p: XY) => (above ? p[1] >= zb - 1e-9 : p[1] <= zb + 1e-9)
  const out: XY[] = []
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length]
    if (inside(a)) out.push(a)
    if (inside(a) !== inside(b)) {
      const t = (zb - a[1]) / (b[1] - a[1])
      out.push([a[0] + (b[0] - a[0]) * t, zb])
    }
  }
  return out
}
const areaSZ = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2

/** Highest point of the outline over s (its top edge). */
function topAt(poly: XY[], s: number): number {
  let best = -Infinity
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length]
    if ((a[0] - s) * (b[0] - s) > 0 || Math.abs(b[0] - a[0]) < 1e-9) continue
    const t = (s - a[0]) / (b[0] - a[0])
    best = Math.max(best, a[1] + (b[1] - a[1]) * t)
  }
  return best
}

type Niche = { c: number; hw: number; zs: number; apex: number }

/**
 * A gable face with tall blind pointed niches: the outline (in (s, z) on
 * facade F, counter-clockwise) stands `t` proud of the wall from zb up,
 * with the niches cut into it from zb, so their backs are the wall
 * behind. Below zb a plain band of the same depth. Each niche fits under
 * the outline less `margin`. Returns the niches drawn.
 */
function nicheGable(brick: Part, F: Fac, outline: XY[], zb: number, z0: number, cs: number[], hw: number, t: number, margin: number, n: number, minH = 1.2): Niche[] {
  const poly = areaSZ(outline) < 0 ? [...outline].reverse() : outline
  const up = clipZ(poly, zb, true)
  const niches: Niche[] = []
  for (const c of cs) {
    const top = Math.min(topAt(poly, c - hw), topAt(poly, c + hw), topAt(poly, c)) - margin
    const zs = top - 1.732 * hw
    if (zs < zb + minH) continue
    niches.push({ c, hw, zs, apex: top })
  }
  niches.sort((a, b) => a.c - b.c)
  // the bottom edge of `up`: both ends at zb, running +s
  let k = up.findIndex((p, i) => { const q = up[(i + 1) % up.length]; return Math.abs(p[1] - zb) < 1e-6 && Math.abs(q[1] - zb) < 1e-6 && q[0] > p[0] })
  const comb: XY[] = []
  for (let i = 0; i < up.length; i++) {
    comb.push(up[i])
    if (i === k) for (const ni of niches) comb.push([ni.c - ni.hw, zb], ...archPts(ni.c, ni.hw, ni.zs, 'pointed', n), [ni.c + ni.hw, zb])
  }
  wallSlab(brick, F.a, F.b, comb, t, 0)
  if (zb > z0 + 0.05) {
    const low = clipZ(clipZ(poly, z0, true), zb, false)
    if (low.length >= 3) wallSlab(brick, F.a, F.b, low, t, 0)
  }
  void k
  return niches
}

/** A buttress on facade F at s: two stages, the steps capped with sloped slate. */
function buttress(brick: Part, dark: Part, F: Fac, s: number, w: number, d: number, z1: number, z2: number, detail: boolean) {
  const st: [number, number, number][] = [[0, z1, d], [z1, z2, d * 0.6]]
  for (const [za, zb, dd] of st) {
    boxF(brick, F, s - w / 2, s + w / 2, za, zb, -0.2, dd, false)
    // weathering: sloping from the front up to the wall (or the next stage)
    const rise = dd * 0.9
    const back = zb === z1 ? d * 0.6 : 0
    const P = F.P
    face(dark, [P(s - w / 2, zb, dd), P(s + w / 2, zb, dd), P(s + w / 2, zb + rise * (dd - back) / dd, back), P(s - w / 2, zb + rise * (dd - back) / dd, back)], F.V(0, 1, 1))
    for (const sg of [-1, 1]) face(brick, [P(s + sg * w / 2, zb, dd), P(s + sg * w / 2, zb, back), P(s + sg * w / 2, zb + rise * (dd - back) / dd, back)], F.V(sg, 0, 0))
    // the weathering's back, open where a buttress stands past its wall's end
    if (back === 0) face(brick, [P(s - w / 2, zb, 0), P(s + w / 2, zb, 0), P(s + w / 2, zb + rise, 0), P(s - w / 2, zb + rise, 0)], F.V(0, 0, -1))
    if (detail) boxF(dark, F, s - w / 2 - 0.05, s + w / 2 + 0.05, zb - 0.12, zb + 0.06, dd - 0.06, dd + 0.08)
  }
}

/** A pointed opening: glass (or plaster, for a blind window), a brick reveal, tracery in the detail model. */
function lancet(P: { glass: Part; brick: Part }, F: Fac, c: number, hw: number, z0: number, zs: number, lights: number, detail: boolean, kind: ArchKind = 'pointed') {
  pane(P.glass, F, c, hw, z0, zs, kind, 0.06, detail ? 8 : 6)
  surround(P.brick, F, c, hw, z0, zs, kind, 0.22, 0.12, detail ? 8 : 6)
  for (const s of [c - hw - 0.22, c + hw]) P.brick.quad(F.P(s, z0, 0), F.P(s + 0.22, z0, 0), F.P(s + 0.22, z0, 0.12), F.P(s, z0, 0.12)) // its feet from below
  if (detail && lights > 1) tracery(P.brick, F, c, hw, z0, zs, kind, lights, 0.15, 0.1)
}

/**
 * A garth window of the walks: a tall mullioned casement under a segmental
 * brick arch. The arch and the casement's bars only in the detail model.
 */
function walk(glass: Part, brick: Part, dark: Part, F: Fac, s: number, detail: boolean, z0 = 1.9, z1 = 4.0, hw = 0.75) {
  glass.quad(F.P(s - hw, z0, 0.06), F.P(s + hw, z0, 0.06), F.P(s + hw, z1, 0.06), F.P(s - hw, z1, 0.06))
  if (!detail) return
  bar(dark, F, [[s, z0], [s, z1]], 0.14, 0.03, 0.13)
  bar(dark, F, [[s - hw, (z0 + z1) / 2 + 0.1], [s + hw, (z0 + z1) / 2 + 0.1]], 0.12, 0.03, 0.12)
  surround(brick, F, s, hw + 0.12, z0 - 0.2, z1 + 0.05, 'seg', 0.2, 0.12, 6)
}

/** A row of plain window panels on a facade, one per bay. */
function panels(win: Part, F: Fac, s0: number, s1: number, step: number, hw: number, z0: number, z1: number, skip: (s: number) => boolean = () => false) {
  const n = Math.max(1, Math.floor((s1 - s0) / step))
  const pad = (s1 - s0 - (n - 1) * step) / 2
  for (let i = 0; i < n; i++) {
    const s = s0 + pad + i * step
    if (skip(s)) continue
    const P = F.P
    win.quad(P(s - hw, z0, 0.06), P(s + hw, z0, 0.06), P(s + hw, z1, 0.06), P(s - hw, z1, 0.06))
  }
}

/** A cross: shaft and arm, `h` tall, in the plane across `alongX`. */
function crossAt(p: Part, x: number, y: number, z0: number, h: number, alongY: boolean, r = 0.12) {
  const box = (x0: number, y0: number, x1: number, y1: number, za: number, zb: number) => { walls(p, rect(x0, y0, x1, y1), za, zb); cap(p, rect(x0, y0, x1, y1), zb); face(p, [[x0, y0, za], [x1, y0, za], [x1, y1, za], [x0, y1, za]], [0, 0, -1]) }
  box(x - r, y - r, x + r, y + r, z0, z0 + h)
  const za = z0 + h * 0.66, arm = h * 0.3
  if (alongY) box(x - r, y - arm, x + r, y + arm, za - r, za + r)
  else box(x - arm, y - r, x + arm, y + r, za - r, za + r)
}

// ------------------------------------------------------------------- build
function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), dark = new Part(), plaster = new Part(), glass = new Part(), door = new Part()
  const GB = { glass, brick }, PB = { glass: plaster, brick }

  // ================================================================ church
  // Nave walls to the eaves; choir walls to the roof plane.
  walls(brick, rect(NX0, NY0, NX1, NY1), 0, ZEN)
  const V = [[AX + CA * T8, CY0], [AX + CA, YC - CA * T8], [AX + CA, YC + CA * T8], [AX + CA * T8, CY1]] as XY[]
  const choir: XY[] = [[NX1, CY0], ...V, [NX1, CY1]]
  walls(brick, choir, 0, ZEC)
  // The nave's east wall stubs beside the choir, rising with the roof to a
  // raised verge.
  {
    const s = fac([NX1, NY0], [NX1, CY0]), n = fac([NX1, CY1], [NX1, NY1])
    wallSlab(brick, s.a, s.b, [[0, ZEN - 0.3], [CY0 - NY0, ZEN - 0.3], [CY0 - NY0, ZEC + 0.45], [0, ZEN + 0.45]], 0.8, -0.8)
    wallSlab(brick, n.a, n.b, [[0, ZEN - 0.3], [NY1 - CY1, ZEN - 0.3], [NY1 - CY1, ZEN + 0.45], [0, ZEC + 0.45]], 0.8, -0.8)
  }
  // Cornice lips (brick) and the choir's two white frieze bands.
  {
    const lip = (a: XY, b: XY, z: number) => { const F = fac(a, b); boxF(brick, F, 0, F.L, z - 0.5, z - 0.05, -0.1, 0.22) }
    lip([NX0, NY0], [NX1 - 0.07, NY0], ZEN); lip([NX1 - 0.07, NY1], [NX0, NY1], ZEN)
    for (let i = 0; i < choir.length - 1; i++) {
      const F = fac(choir[i], choir[i + 1])
      boxF(brick, F, 0, F.L, ZEC - 0.6, ZEC - 0.05, -0.1, 0.25)
      for (const zb of [ZEC - 2.9, ZEC - 1.6]) boxF(plaster, F, 0.05, F.L - 0.05, zb, zb + 0.42, -0.05, 0.06, false)
    }
  }

  // The roof: one plane each side over nave and choir, hipped round the apse.
  {
    const o = 0.45, xw = NX0 + 0.4
    const zAt = (d: number) => ZR - SL * d // d = distance from the ridge
    const k = (CA + o) / CA
    const Vo = V.map(([x, y]) => [AX + (x - AX) * k, YC + (y - YC) * k] as XY)
    const zo = zAt(CA + o)
    const plane = (ring: XY[], sgn: number) => {
      const r = ccw(ring)
      for (const [a, b, c] of triangulate(r)) face(tile, [a, b, c].map((i) => [r[i][0], r[i][1], zAt(Math.abs(r[i][1] - YC))] as V3), [0, sgn * SL, 1])
    }
    plane([[xw, NY0 - o], [NX1, NY0 - o], [NX1, CY0 - o], Vo[0], [AX, YC], [xw, YC]], -1)
    plane([[xw, NY1 + o], [xw, YC], [AX, YC], Vo[3], [NX1, CY1 + o], [NX1, NY1 + o]], 1)
    const A: V3 = [AX, YC, ZR]
    for (let i = 0; i < 3; i++) {
      const a = Vo[i], b = Vo[i + 1], m: XY = [(a[0] + b[0]) / 2 - AX, (a[1] + b[1]) / 2 - YC]
      face(tile, [[a[0], a[1], zo], [b[0], b[1], zo], A], [m[0] * SL, m[1] * SL, CA])
    }
    // fascias round the eaves
    const eave = (a: XY, b: XY, z: number) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), n: V3 = [dy / L, -dx / L, 0]
      face(tile, [[a[0], a[1], z - 0.3], [b[0], b[1], z - 0.3], [b[0], b[1], z], [a[0], a[1], z]], n)
      face(tile, [[a[0], a[1], z - 0.3], [b[0], b[1], z - 0.3], [b[0] - n[0] * o, b[1] - n[1] * o, z - 0.05 + o * SL * 0], [a[0] - n[0] * o, a[1] - n[1] * o, z - 0.05]], [0, 0, -1])
    }
    eave([xw, NY0 - o], [NX1, NY0 - o], zAt(YC - NY0 + o))
    eave([NX1, NY1 + o], [xw, NY1 + o], zAt(YC - NY0 + o))
    // the nave eaves' open east ends, beside the choir
    for (const sg of [-1, 1]) {
      const yw = YC + sg * (YC - NY0), z = zAt(YC - NY0 + o)
      face(tile, [[NX1, yw + sg * o, z - 0.3], [NX1, yw + sg * o, z], [NX1, yw, ZEN], [NX1, yw, z - 0.05]], [1, 0, 0])
      face(tile, [[xw, yw + sg * o, z - 0.3], [xw, yw + sg * o, z], [xw, yw, ZEN], [xw, yw, z - 0.05]], [-1, 0, 0])
    }
    eave([NX1, CY0 - o], Vo[0], zo)
    for (let i = 0; i < 3; i++) eave(Vo[i], Vo[i + 1], zo)
    eave(Vo[3], [NX1, CY1 + o], zo)
    // detail: small box dormers in rows, as the photos show (half as many)
    if (detail) {
      for (const [sg, xs] of [[-1, [8, 17, 30, 36]], [1, [10, 19, 30, 37]]] as [number, number[]][]) {
        for (const x of xs) {
          const d0 = (x > NX1 ? CA : YC - NY0) * 0.5, z0 = zAt(d0)
          const y0 = YC + sg * d0, h = 0.75, w = 0.55
          const y1 = YC + sg * (d0 - h / SL - 0.4)
          face(dark, [[x - w, y0, z0], [x + w, y0, z0], [x + w, y0, z0 + h], [x - w, y0, z0 + h]], [0, sg, 0])
          face(tile, [[x - w - 0.1, y0 + sg * 0.1, z0 + h], [x + w + 0.1, y0 + sg * 0.1, z0 + h], [x + w + 0.1, y1, zAt(Math.abs(y1 - YC))], [x - w - 0.1, y1, zAt(Math.abs(y1 - YC))]], [0, sg * 0.25, 1])
          { const d = 0.07, zb = zAt(Math.abs(y1 - YC)); face(tile, [[x - w - 0.1, y0 + sg * 0.1, z0 + h - d], [x + w + 0.1, y0 + sg * 0.1, z0 + h - d], [x + w + 0.1, y1, zb - d], [x - w - 0.1, y1, zb - d]], [0, 0, -1])
            face(tile, [[x - w - 0.1, y0 + sg * 0.1, z0 + h - d], [x + w + 0.1, y0 + sg * 0.1, z0 + h - d], [x + w + 0.1, y0 + sg * 0.1, z0 + h], [x - w - 0.1, y0 + sg * 0.1, z0 + h]], [0, sg, 0])
            for (const e of [-1, 1]) face(tile, [[x + e * (w + 0.1), y0 + sg * 0.1, z0 + h - d], [x + e * (w + 0.1), y1, zb - d], [x + e * (w + 0.1), y1, zb], [x + e * (w + 0.1), y0 + sg * 0.1, z0 + h]], [e, 0, 0]) }
          for (const e of [-1, 1]) face(tile, [[x + e * w, y0, z0], [x + e * w, y0, z0 + h], [x + e * w, YC + sg * (d0 - h / SL), z0 + h]], [e, 0, 0])
        }
      }
    }
  }

  // West gable: stepped, seven blind niches, corner pinnacles, a cross.
  {
    const F = fac([NX0, NY1], [NX0, NY0]), W = F.L, m = W / 2
    const steps: [number, number][] = [[3.8, 28.2], [2.85, 31.1], [1.8, 34.0]]
    const out: XY[] = [[0, ZEN], [W, ZEN], [W, ZEN + 0.4]]
    // right side going up, then the steps, then down the left
    out.push([m + steps[0][0], steps[0][1]], [m + steps[1][0], steps[0][1]], [m + steps[1][0], steps[1][1]], [m + steps[2][0], steps[1][1]], [m + steps[2][0], steps[2][1]])
    out.push([m - steps[2][0], steps[2][1]], [m - steps[2][0], steps[1][1]], [m - steps[1][0], steps[1][1]], [m - steps[1][0], steps[0][1]], [m - steps[0][0], steps[0][1]], [0, ZEN + 0.4])
    // the gable's body, flush with the wall and as thick as the roof end
    wallSlab(brick, F.a, F.b, out, 0.7, -0.7)
    const cs = [-3, -2, -1, 0, 1, 2, 3].map((k) => m + k * 2.45)
    const ns = nicheGable(brick, F, out, ZEN + 0.7, ZEN, cs, 0.72, 0.35, 0.55, detail ? 8 : 6, 0.5)
    // three small windows up the middle niche
    for (const z of [ZEN + 2.2, ZEN + 6.0, ZEN + 9.8]) pane(glass, F, m, 0.34, z, z + 1.3, 'round', 0.06, detail ? 8 : 5)
    if (detail) for (const ni of ns) surround(plaster, F, ni.c, ni.hw - 0.07, ZEN + 0.7, ni.zs, 'pointed', 0.13, 0.42, 8)
    // copings on the steps (slate) and the corner pinnacles
    const P = F.P
    for (const [hw, z] of steps) for (const sg of [-1, 1]) boxF(dark, F, m + (sg < 0 ? -hw - 0.1 : 0), m + (sg < 0 ? 0 : hw + 0.1), z, z + 0.18, -0.75, 0.5)
    for (const sc of [0.6, W - 0.6]) {
      boxF(brick, F, sc - 0.6, sc + 0.6, ZEN - 1.5, ZEN + 2.4, -0.7, 0.45)
      const C = P(sc, 0, -0.12)
      spire(dark, ngon(C[0], C[1], 0.8, 4, Math.PI / 4), ZEN + 2.4, [C[0], C[1], ZEN + 4.0])
    }
    const C = P(m, 0, -0.2)
    crossAt(dark, C[0], C[1], steps[2][1], 2.6, true, detail ? 0.11 : 0.16)
    // the west wall below: three lancets and an oculus (south half hidden by
    // the north range and the stair turret)
    lancet(GB, F, m - 1.85, 0.62, 5.0, 11.4, 2, detail)
    lancet(GB, F, m, 0.75, 4.2, 12.4, 2, detail)
    lancet(GB, F, m + 1.85, 0.62, 5.0, 11.4, 2, detail)
    discOn(glass, F.a, F.b, m, 14.3, 0.75, 0.06, detail ? 12 : 8)
  }

  // North wall: buttresses at the bays, a blind niche in the west bay and
  // three-light windows in the others.
  {
    const F = fac([NX1, NY1], [NX0, NY1]), sAt = (x: number) => NX1 - x
    for (const x of [2.3, 8.5, 13.95, 19.55, 24.95]) buttress(brick, dark, F, sAt(x), 1.0, 1.2, 8.5, 13.6, detail)
    buttress(brick, dark, F, sAt(29.6), 3.0, 1.0, 8.5, 14.2, detail)
    pane(plaster, F, sAt(5.45), 1.25, 4.6, 12.6, 'pointed', 0.06, 6)
    surround(brick, F, sAt(5.45), 1.25, 4.6, 12.6, 'pointed', 0.22, 0.12, 6)
    for (const [x, hw, l] of [[11.2, 1.25, 3], [16.75, 1.25, 3], [22.25, 1.25, 3]] as [number, number, number][]) lancet(GB, F, sAt(x), hw, 4.6, 12.6, l, detail)
    lancet(GB, F, sAt(26.75), 0.95, 5.2, 13.0, 2, detail)
  }
  // South wall of the nave: windows over the walk and the east range, the
  // two big bays east of the porch with low white niches under them.
  {
    const F = fac([NX0, NY0], [NX1, NY0]), sAt = (x: number) => x - NX0
    for (const x of [5.45, 11.2, 16.75]) lancet(GB, F, sAt(x), 0.95, 11.6, 13.4, 2, detail)
    for (const x of [26.85, 32.65]) buttress(brick, dark, F, sAt(x), 1.0, 1.1, 8.5, 13.6, detail)
    for (const x of [24.15, 29.75]) {
      lancet(GB, F, sAt(x), 1.25, 4.8, 12.6, 3, detail)
      for (const d of [-0.85, 0.85]) {
        pane(plaster, F, sAt(x) + d, 0.62, 1.1, 2.6, 'pointed', 0.06, 4)
        surround(brick, F, sAt(x) + d, 0.62, 1.1, 2.6, 'pointed', 0.14, 0.08, 4)
      }
    }
    // the south porch: a slate lean-to in the corner of the east range and the
    // first buttress (Whgler's photo), with a pointed door. The ground here
    // lies 1.3 to 1.9 m over z = 0, so porches and doors stand on that.
    range(brick, dark, MX, 19.6, 23.2, 2.6, NY0, NY0, 7.2, 4.4, 4.4, 0.25, 0.1, [true, true], [true, false])
    const Fp = fac([19.6, 2.6], [23.2, 2.6])
    pane(door, Fp, 1.8, 0.75, 1.7, 3.1, 'pointed', 0.06, 6)
    surround(brick, Fp, 1.8, 0.75, 1.7, 3.1, 'pointed', 0.22, 0.12, 6)
  }
  // Choir: buttresses, windows and white blind windows.
  {
    const sides: [XY, XY][] = [[[NX1, CY0], V[0]], [V[0], V[1]], [V[1], V[2]], [V[2], V[3]], [V[3], [NX1, CY1]]]
    const zw0 = 4.2, zs = 18.6 - 1.732 * 1.3
    // south side: blind (white) bay, then a window
    {
      const F = fac(...sides[0])
      buttress(brick, dark, F, 37.7 - NX1, 1.0, 1.3, 9.0, 17.5, detail)
      lancet(PB, F, 34.85 - NX1, 1.3, zw0, zs, 1, false)
      lancet(GB, F, 40.6 - NX1, 1.3, zw0, zs, 3, detail)
    }
    {
      const F = fac(...sides[4])
      lancet(GB, F, F.L - (34.85 - NX1), 1.3, zw0, zs, 3, detail)
      lancet(GB, F, F.L - (40.6 - NX1), 1.3, zw0, zs, 3, detail)
      buttress(brick, dark, F, F.L - (42.25 - NX1), 1.0, 1.3, 9.0, 17.5, detail)
      buttress(brick, dark, F, F.L - (37.7 - NX1), 1.0, 1.3, 9.0, 17.5, detail)
      // the north porch: a low lean-to along the choir
      range(brick, tile, MXf, NX1 - 0.4, 37.1, -22.1, -CY1, -CY1, 5.4, 4.5, 4.5, 0.3, 0.2, [true, true], [true, false])
      const Fn = fac([37.1, 22.1], [NX1 - 0.4, 22.1])
      pane(door, Fn, 2.4, 0.7, 1.5, 3.1, 'pointed', 0.06, 6)
      surround(brick, Fn, 2.4, 0.7, 1.5, 3.1, 'pointed', 0.2, 0.1, 6)
    }
    // apse facets: window, white blind window, window; buttresses at the corners
    for (const i of [1, 2, 3]) {
      const F = fac(...sides[i])
      lancet(i === 2 ? PB : GB, F, F.L / 2, 1.3, zw0, zs, i === 2 ? 1 : 3, detail)
    }
    for (const v of [V[0], V[1], V[2], V[3]]) {
      const dx = v[0] - AX, dy = v[1] - YC, l = Math.hypot(dx, dy), n: XY = [dx / l, dy / l]
      const a: XY = [v[0] - n[1] * 0.5, v[1] + n[0] * 0.5], b: XY = [v[0] + n[1] * 0.5, v[1] - n[0] * 0.5]
      const F = fac(b, a)
      buttress(brick, dark, F, F.L / 2, 1.0, 1.4, 9.0, 17.5, detail)
    }
    // the weathercock on the apse's hip (detail) and a cross on the ridge's
    // east end
    if (detail) {
      lathe(dark, AX, YC, [[0.06, ZR - 0.2], [0.06, ZR + 2.0], [0, ZR + 2.0]], 4)
      ball(dark, AX, YC, ZR + 1.2, 0.16, 6)
      // the cock: a plate 4 cm thick, its two faces apart and its edges closed
      const ck: XY[] = [[AX - 0.45, ZR + 1.7], [AX + 0.5, ZR + 1.7], [AX + 0.3, ZR + 2.35], [AX - 0.2, ZR + 2.15]]
      face(dark, ck.map(([x, z]) => [x, YC + 0.02, z] as V3), [0, 1, 0])
      face(dark, ck.map(([x, z]) => [x, YC - 0.02, z] as V3), [0, -1, 0])
      for (let i = 0; i < 4; i++) {
        const [x0, z0] = ck[i], [x1, z1] = ck[(i + 1) % 4]
        face(dark, [[x0, YC - 0.02, z0], [x1, YC - 0.02, z1], [x1, YC + 0.02, z1], [x0, YC + 0.02, z0]], [z1 - z0, 0, -(x1 - x0)])
      }
    } else lathe(dark, AX, YC, [[0.09, ZR - 0.2], [0.09, ZR + 1.8], [0, ZR + 1.8]], 4)
  }

  // The roof turret: an octagonal clad base, the open lantern, a flared
  // spire, ball and cross.
  {
    const r = 1.3, z0 = ZR - 2.2, zl0 = 31.4, zl1 = 32.7
    lathe(dark, TX, TY, [[r, z0], [r, zl0], [r + 0.15, zl0], [r + 0.15, zl0 + 0.2], [0, zl0 + 0.2]], 8, Math.PI / 8)
    // lantern: eight posts round a slim core
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8
      const cx = TX + (r - 0.12) * Math.cos(a), cy = TY + (r - 0.12) * Math.sin(a)
      const q = ngon(cx, cy, detail ? 0.15 : 0.2, 4, a + Math.PI / 4)
      walls(dark, q, zl0 + 0.2, zl1)
    }
    lathe(dark, TX, TY, [[detail ? 0.55 : 0.85, zl0 + 0.2], [detail ? 0.55 : 0.85, zl1]], 8, Math.PI / 8)
    // cornice and the flared foot of the spire
    lathe(dark, TX, TY, [[0, zl1], [r + 0.2, zl1], [r + 0.25, zl1 + 0.25], [r + 0.05, zl1 + 0.45], [0.95, zl1 + 1.2], [0.75, zl1 + 2.2], [0, 43.0]], 8, Math.PI / 8)
    ball(dark, TX, TY, 43.0, 0.16, 6)
    crossAt(dark, TX, TY, 43.1, 1.4, true, detail ? 0.06 : 0.09)
  }

  // The round stair turret at the west front's south corner.
  {
    const cx = 0.2, cy = 7.6, r = 1.7
    lathe(brick, cx, cy, [[r, 0], [r, 12.8]], 12)
    lathe(brick, cx, cy, [[r, 12.4], [r + 0.2, 12.6], [r + 0.2, 12.9], [0, 12.9]], 12)
    lathe(tile, cx, cy, [[r + 0.1, 12.75], [r + 0.35, 12.75], [0.05, 16.5], [0, 16.5]], 12)
  }

  // ============================================================== convent
  const twoRows = (F: Fac, s0: number, s1: number, step: number, z1: number, rows: [number, number][], skip?: (s: number) => boolean) => {
    for (const [za, zb] of rows) if (zb < z1 - 0.4) panels(glass, F, s0, s1, step, detail ? 0.5 : 0.55, za, zb, skip)
  }
  // West range: ridge along y at x -20.95, eaves 9.0, gables at both ends.
  const WX0 = -27.2, WX1 = -14.7, WY0 = -23.6, WY1 = 6.4
  range(brick, tile, MY, WY0, WY1, WX0, WX1, (WX0 + WX1) / 2, 17.0, 9.0, 9.0, 0.4, 0.25)
  // Its north wing, lower: ridge 14.0, eaves 7.3, north gable with niches.
  const NWX0 = -28.5, NWX1 = -17.3, NWY0 = WY1, NWY1 = 36.5
  range(brick, tile, MY, NWY0, NWY1, NWX0, NWX1, (NWX0 + NWX1) / 2, 14.0, 7.3, 7.3, 0.4, 0.4, [false, true])
  // West annex (dark roof): ridge along x at y 3.6.
  const AY0 = -1.5, AY1 = 8.7
  range(brick, dark, MX, -41.1, WX0, AY0, AY1, (AY0 + AY1) / 2, 13.6, 8.2, 8.2, 0.35, 0.07, [true, true])
  // North range: x -17.5..-0.5, ridge along x at y 6.0, 12.0, eaves 7.3.
  range(brick, tile, MX, -17.5, -0.5, 1.0, 11.0, 6.0, 12.0, 7.3, 7.3, 0.35, 0.2)
  // North walk: a lean-to against the church, x -0.5..13.2.
  range(brick, tile, MX, -0.5, 13.2, 0.5, NY0, NY0, 10.6, 6.6, 6.6, 0.35, 0.07, [true, true], [true, false])
  // East range: ridge along y at x 16.35 from the church to the south range.
  range(brick, tile, MY, -27.5, NY0, 13.2, 19.5, 16.35, 9.8, 6.6, 6.6, 0.35, 0.07, [true, false])
  // its east lean-to, whitewashed: the museum's entrance from the Klosterhof
  range(plaster, tile, MYf, -20.1, -3.3, -22.6, -19.5, -19.5, 6.4, 4.6, 4.6, 0.3, 0.15, [true, true], [true, false])
  // South range: ridge along x at y -32, the north slope down over the walk.
  const SX0 = -14.9, SX1 = 15.2, SY0 = -37.6, SY1 = -22.8
  range(brick, tile, MX, SX0, SX1, SY0, SY1, -32.0, 16.7, 9.4, 4.7, 0.4, 0.4)
  // South-west block: flat roof with a low parapet.
  walls(brick, rect(-21.9, -31.2, SX0, WY0), 0, 9.5)
  cap(brick, rect(-21.9, -31.2, SX0, WY0), 9.5)
  cap(dark, rect(-21.6, -30.9, SX0 - 0.3, WY0 - 0.3), 9.2)
  walls(brick, [...rect(-21.6, -30.9, SX0 - 0.3, WY0 - 0.3)].reverse(), 9.2, 9.5)

  // Gables with niches: the north wing's north gable, the south range's
  // east gable, the west range's north gable over the wing's roof.
  {
    const F = fac([NWX1, NWY1], [NWX0, NWY1]), W = F.L, m = W / 2
    const out: XY[] = [[0, 7.3], [W, 7.3], [W, 7.38], [m, 14.08], [0, 7.38]] // the verge 8 cm over the roof plane
    const ns = nicheGable(brick, F, out, 7.9, 7.3, [m - 3.4, m - 2.3, m - 1.15, m, m + 1.15, m + 2.3, m + 3.4], 0.42, 0.3, 0.5, detail ? 8 : 6, 1.0)
    for (const ni of ns) if (Math.abs(ni.c - m) < 1.2) pane(glass, F, ni.c, ni.hw * 0.75, 8.2, ni.zs, 'pointed', 0.06, detail ? 8 : 5)
    if (detail) for (const ni of ns) surround(plaster, F, ni.c, ni.hw - 0.07, 7.9, ni.zs, 'pointed', 0.11, 0.37, 8)
    // the two rows of windows on its long sides (photo: east side)
    const Fe = fac([NWX1, NWY0], [NWX1, NWY1]), Fw = fac([NWX0, NWY1], [NWX0, NWY0])
    twoRows(Fe, 5.0, Fe.L - 0.5, 3.0, 7.3, [[0.9, 2.6], [4.6, 5.6]])
    twoRows(Fw, 0.5, Fw.L - 1.0, 3.0, 7.3, [[0.9, 2.6], [4.6, 5.6]])
  }
  {
    const F = fac([SX1, SY0], [SX1, SY1]), W = F.L
    const out: XY[] = [[0, 9.4], [W, 4.7], [W, 4.78], [-32.0 - SY0, 16.78], [0, 9.48]] // the verge 8 cm over the roof plane
    const c = -32.0 - SY0
    const ns = nicheGable(brick, F, out, 10.0, 9.4, [c - 3.0, c - 1.5, c, c + 1.5, c + 3.0], 0.5, 0.3, 0.5, detail ? 8 : 6, 1.0)
    if (detail) for (const ni of ns) surround(plaster, F, ni.c, ni.hw - 0.07, 10.0, ni.zs, 'pointed', 0.11, 0.37, 8)
    panels(glass, F, 1.0, 7.0, 2.6, 0.5, 2.1, 3.7)
    panels(glass, F, 1.0, 7.0, 2.6, 0.45, 5.2, 6.8)
  }
  {
    // the west range's north gable above the wing's roof
    const F = fac([WX1, WY1], [WX0, WY1]), W = F.L, m = W / 2
    const out: XY[] = [[0, 9.0], [W, 9.0], [W, 9.08], [m, 17.08], [0, 9.08]] // the verge 8 cm over the roof plane
    const ns = nicheGable(brick, F, out, 12.0, 9.0, [m - 2.4, m - 1.2, m, m + 1.2, m + 2.4], 0.42, 0.2, 0.45, detail ? 8 : 6, 0.8)
    if (detail) for (const ni of ns) surround(plaster, F, ni.c, ni.hw - 0.07, 12.0, ni.zs, 'pointed', 0.11, 0.27, 8)
  }

  // Windows of the ranges (estimates where no photo shows the side).
  {
    const R2: [number, number][] = [[1.9, 3.5], [5.0, 6.6]]
    // west range, both long sides (the west side above the annex only north and south of it)
    const Fw = fac([WX0, WY1], [WX0, WY0]), Fe = fac([WX1, WY0], [WX1, WY1])
    twoRows(Fw, 0.5, Fw.L - 0.5, 3.0, 9.0, R2, (s) => s < WY1 - AY0 + 0.8)
    twoRows(Fe, 0.5, Fe.L - 6.0, 3.0, 9.0, [[1.0, 2.8], [4.8, 6.4]])
    // the annex's south and west faces
    const Fa = fac([-41.1, AY0], [WX0, AY0]), Faw = fac([-41.1, AY1], [-41.1, AY0])
    twoRows(Fa, 0.5, Fa.L - 0.5, 2.8, 8.2, [[1.9, 3.5], [4.6, 6.2]])
    twoRows(Faw, 0.5, Faw.L - 0.5, 2.6, 8.2, [[1.9, 3.5], [4.6, 6.2]])
    // south range: south face two rows, garth face pointed walk openings
    const Fs = fac([SX0, SY0], [SX1, SY0]), Fg = fac([SX1, SY1], [SX0, SY1])
    twoRows(Fs, 0.5, Fs.L - 0.5, 3.0, 9.4, [[2.1, 3.8], [5.4, 7.0]])
    for (let s = 2.0; s < Fg.L - 1.5; s += 3.2) walk(glass, brick, dark, Fg, s, detail, 1.9, 3.8)
    // east range, garth face (Hajotthu's courtyard photo): mullioned windows
    // under segmental arches, the door in the second bay, small windows over
    const Fg2 = fac([13.2, NY0 - 0.01], [13.2, -22.8])
    for (let i = 0, s = 6.4; s < Fg2.L - 1.0; s += 3.2, i++) {
      if (i !== 1) { walk(glass, brick, dark, Fg2, s, detail); continue }
      pane(glass, Fg2, s, 0.7, 2.0, 4.1, 'flat', 0.06)
      pane(dark, Fg2, s, 0.7, 0, 2.0, 'flat', 0.06)
      if (detail) { surround(brick, Fg2, s, 0.87, 0, 4.15, 'seg', 0.2, 0.12, 6); bar(dark, Fg2, [[s, 2.0], [s, 4.1]], 0.12, 0.03, 0.13) }
    }
    panels(glass, Fg2, 5.4, Fg2.L - 0.6, 2.15, 0.34, 5.0, 6.0)
    const Fe2 = fac([19.5, -20.1], [19.5, NY0])
    panels(glass, Fe2, 17.2, Fe2.L - 0.5, 3.0, 0.45, 4.9, 5.9)
    // the entrance front: a green double door between casements
    const Fe3 = fac([22.6, -20.1], [22.6, -3.3]), em = Fe3.L / 2
    for (const d of [-6.9, -4.6, -2.3, 2.3, 4.6, 6.9]) {
      pane(glass, Fe3, em + d, 0.5, 2.5, 4.2, 'flat', 0.06)
      if (detail) { surround(dark, Fe3, em + d, 0.5, 2.5, 4.2, 'flat', 0.12, 0.1); bar(dark, Fe3, [[em + d, 2.5], [em + d, 4.2]], 0.1, 0.03, 0.13) }
    }
    pane(door, Fe3, em, 0.8, 1.6, 3.6, 'flat', 0.06)
    pane(glass, Fe3, em, 0.7, 3.7, 4.05, 'flat', 0.06)
    if (detail) { surround(door, Fe3, em, 0.8, 1.6, 4.15, 'flat', 0.16, 0.14); bar(dark, Fe3, [[em, 1.6], [em, 3.6]], 0.06, 0.03, 0.13) }
    // north walk and north range, garth faces: round-arched openings, a row of
    // small round-arched windows over them (the same photo)
    const Fn = fac([-0.5, 0.5], [13.2, 0.5])
    for (let s = 1.6; s < Fn.L - 0.6; s += 2.6) {
      pane(glass, Fn, s, 0.55, 1.7, 3.1, 'round', 0.06, detail ? 8 : 5)
      pane(glass, Fn, s, 0.3, 4.6, 5.5, 'round', 0.06, detail ? 6 : 4)
      if (detail) { surround(brick, Fn, s, 0.55, 1.7, 3.1, 'round', 0.18, 0.12, 8); surround(brick, Fn, s, 0.3, 4.6, 5.5, 'round', 0.14, 0.12, 6) }
    }
    const Fr = fac([-14.7, 1.0], [-0.5, 1.0])
    twoRows(Fr, 0.5, Fr.L - 0.5, 3.0, 7.3, [[0.9, 2.6], [4.4, 5.8]])
    const Fr2 = fac([-0.5, 11.0], [-17.3, 11.0])
    twoRows(Fr2, 0.5, Fr2.L - 0.5, 3.0, 7.3, [[0.9, 2.6], [4.4, 5.8]])
  }

  // Night: the church floodlit, the convent dark.
  const church = (p: V3) => p[0] > 0 && p[1] > 3
  const floodBrick = (p: V3, n: V3) => (church(p) ? (n[2] > 0.7 ? 0.2 : 0.85) : 0)
  const floodTile = (p: V3, n: V3) => (church(p) && p[2] > 15 ? 0.45 : 0)
  return [
    { part: brick, material: { ...finish('kreuz-brick', 0xab8a6c), floodlight: floodBrick } },
    { part: tile, material: { ...finish('kreuz-tile', 0xc0704f), floodlight: floodTile } },
    { part: dark, material: { ...finish('kreuz-slate', 0x5e5650), floodlight: (p: V3) => (p[0] > 20 && p[0] < 27 && p[2] > 28 ? 0.5 : 0) } },
    { part: plaster, material: { ...finish('kreuz-plaster', 0xe4dccf), floodlight: (p: V3) => (church(p) ? 0.85 : 0) } },
    { part: glass, material: { ...PALETTE.window } },
    { part: door, material: finish('kreuz-door', 0x6f8f6a) },
  ]
}

if (import.meta.main) await writeLods(ID, 'Kloster zum Heiligen Kreuz', [54.087441, 12.132452], BEARING, closed(build(false), 250_000), closed(build(true), 1_500_000))
