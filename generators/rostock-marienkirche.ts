/**
 * St. Marien (Marienkirche), Rostock: brick Gothic basilica, rebuilt from
 * about 1290 to the 15th century; the Westbau's tent roof, lantern and the
 * crossing turret of 1796. Original procedural geometry, CC0-1.0, no
 * textures.  bun generators/rostock-marienkirche.ts
 *
 * Writes two levels of detail in the same frame:
 *  - models/rostock-marienkirche.glb, the low model (<= 6,500 triangles);
 *  - models/rostock-marienkirche.detail.glb (<= 40,000), drawn from zoom
 *    16: tracery in every window, the tower niches split into their twin
 *    lancets, buttresses at their real count, eave friezes, roof dormers,
 *    the open arcades of both lanterns, the gable's blind arcades, the dark
 *    glazed brick courses as broad bands every 3.6 m, the arched friezes
 *    under the eaves and storey bands, crosses and weathercocks.
 *
 * Frame: x east, y north, z up, metres, turned to bearing -6.5 (the walls of
 * nave and transept, OSM way/206347763 and way/506731668, run at 83.5 and
 * 353.5 degrees), so +x runs down the church to the choir and -x to the
 * west tower. Anchor = area centroid of the OSM outline way/35870306,
 * lng 12.138747, lat 54.089501. z = 0 is the lowest ground under the
 * footprint (at the tower's north-west corner); the ground rises about
 * 1.2 m to the south-east, so the choir sinks that much into the map's
 * terrain. elevation 0.
 *
 * Identity, in order: the broad brick Westbau of three blocks, its centre
 * rising a storey higher, every face covered in rows of pale blind
 * twin-lancet niches between friezes; its red tile roofs, half-pyramids over
 * the side blocks, low behind their cornices, and a steep bell-cast tent roof over the
 * centre, crowned by the copper lantern (flared skirt, open octagonal
 * arcade, bell cap) and spire; the cross plan with a transept almost as long
 * as the church, aisleless and full height, its south arm ending in the
 * show front (stepped corner buttresses with pinnacle turrets, the
 * five-light window, the portal, the tall screen gable of blind arcades and a rose standing 3.6 m above
 * the ridge with a finial) and
 * its north arm in a polygon with three tall windows; the slender crossing
 * turret with its open lantern and tall spire; the steep dark metal roofs,
 * hipped round the 5/8 apse; the basilican nave and choir with clerestories
 * over high lean-to aisle roofs; the chapel ring round the ambulatory under
 * one sloping roof, with stair turrets with conical caps.
 *
 * Evidence
 *  - OSM (read in this frame): outline way/35870306; parts 206347763 (nave
 *    and choir, y -6.1..9.9, to x 25.2), 506731667 (aisles, y -19.3..21.8,
 *    x -25..18.5), 506731668 (transept, x -9.0..5.5, south front y -31.6),
 *    506731670 (north transept polygon, to y 31.3), 506785950 (apse, to x
 *    31), 206347824 (ambulatory and chapel ring, to x 41.2, drawn as its
 *    simplified outline), 506731669 / 206347793 / 506785947 / 507032335
 *    (Westbau x -37.6..-25.0, y -14.8..18.1, centre block y -6.1..9.9),
 *    206347827 / 506785948 (lantern at x -31.3, y 1.9), 292208509 (crossing
 *    turret), 506756160/161 and 506905661/662 (stair turrets), 844555499 /
 *    500 (low annexes beside the south front), 844555501..520 (buttresses).
 *  - Surface model, 1 m: © GeoBasis-DE/M-V, DOM1, WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs, and DGM1 (heights above
 *    the lowest ground under the footprint): high ridges 42.1 (nave,
 *    transept, choir alike); high eaves 32.6; aisle eaves 16.8, aisle roofs
 *    to 23.5 against the clerestory; chapel ring roof 16.8 to 24.0; Westbau
 *    side cornices 43.4, the side roofs to 49.4 (drawn as low slopes to
 *    48.8 behind the cornice, barely seen from the street), centre cornice
 *    50.6.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop: plan, roof colours, the
 *    red tile Westbau roofs against the grey metal roofs.
 *  - Published (de.wikipedia "Marienkirche (Rostock)"): tower 86.32 m;
 *    nave 31.5 m high inside, 11 m wide; two-bay nave, two-bay choir with a
 *    5/8 closure, ambulatory with five radial chapels, two chapels per
 *    aisle bay; the south transept a show front with a five-light window and
 *    a gable of blind arcades; the north end five-sided with three tall
 *    windows; the Westbau with three uniform storeys of blind pointed
 *    niches over its base, the centre one storey higher, a tent roof with a
 *    lantern; turret and tower top of 1796; copper roofs.
 *  - Heights scaled from the distant photos (An-d, north-north-west, and
 *    Moahim, north; both across the Warnow, near orthographic): from the centre cornice 50.6 at
 *    0.076 m per px, tent roof to 64.2, lantern to 75.2, spire to the
 *    86.3 m top (the tent roof is drawn to 66.0 with a short bell-cast eave
 *    and the lantern a little shorter, as the street photos show a steeper,
 *    narrower pyramid); Westbau stage friezes at 19.0, 27.1, 35.2 and 43.4;
 *    crossing turret to 63.5 (lantern 44.8-47.0). Window sizes and the
 *    south front from the 2022-2026 photos.
 *  - Photos (Wikimedia Commons, all EVIDENCE):
 *    - Whgler, "St. Marien Rostock 2026a.jpg", CC BY 4.0: south-west, the
 *      tower's south face, nave, south front.
 *    - Josef Streichholz, "Marienkirche Westbau.jpg" and "Marienkirche
 *      Rostock Chor.jpg", CC BY-SA 4.0: the Westbau from the north-west;
 *      the choir, chapel ring and north transept from the north-east.
 *    - Jojoo64, "Marienkirche Rostock Markt.jpg", CC BY-SA 4.0: south-east.
 *    - A.Savin, "Rostock asv2018-05 img38 NeuerMarkt.jpg", FAL: south-east.
 *    - Moahim, "WLM - 2020 - Rostock - Marienkirche und Böschung.jpg",
 *      CC BY-SA 4.0: the north side from across the Warnow.
 *    - An-d, "Rostock nördl Altstadt mit der Marienkirche.jpg",
 *      CC BY-SA 3.0: the tower top from the north-north-west.
 *    - Dietmar Rabich, "Rostock, Marienkirche -- 2024 -- 5441.jpg" and
 *      "... 5443.jpg", CC BY-SA 4.0: the choir roofs and turrets.
 *    - PtrQs, "20140327 Rostock Marienkirche DSC09871 PtrQs.jpg",
 *      CC BY-SA 4.0: the Westbau from the south-west.
 *    - Schiwago, "Rostock Marienkirche 2011-03-08.jpg", CC BY-SA 3.0:
 *      the Westbau and nave from the north-west.
 * No commercial imagery, no 3D city models. No look-only sources.
 *
 * Left out: the banded masonry in the low model (one brick colour there,
 * with only the dark storey friezes of the Westbau); the per-course glazed
 * stripes (the detail model draws only broad bands); the trefoil shapes of
 * the corbel friezes (drawn as plain pointed arches); the clock faces; the
 * north transept portal; the tympanum figures. The north transept end stays
 * a hipped polygon, as OSM, de.wikipedia and the north-east photo show it.
 *
 * Doubts: the ambulatory roof's inner edge and the chapel ring's plan are
 * simplified from OSM; the east faces of the Westbau and the north
 * transept's west side are seen only from far off; the lantern and spire
 * proportions come from distant photos; the 4 m annexes beside the south
 * front are from OSM only.
 */
import { closed } from './close-backs'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { ccw, post, strip, ridgeRoof, walls, cap, inset, rect, lathe, spire, along, face, ngon, rectOn, discOn, bbox, ball, pointedOn, type XY } from './munich-frauenkirche'
import { writeLods } from './frankfurt-roemer'

const ID = 'rostock-marienkirche'
const BEARING = -6.5

// ---------------------------------------------------------------- plan
const YC = 1.9 // axis of nave and choir
const XC = -1.75 // axis of the transept
const HN = 8.0 // half-width of the high nave and choir (outer faces)
const YS = -19.3, YN = 21.8 // aisle walls
const WB0 = -37.6, WB1 = -25.0 // Westbau west and east faces
const WBS = -14.8, WBN = 18.1 // Westbau south and north faces
const WC0 = YC - HN, WC1 = YC + HN // centre block
const XT0 = -9.0, XT1 = 5.5 // transept walls
const TS = -31.6 // south front
const TNC = 24.0 // centre of the north polygon
const APX = 23.3 // centre of the apse polygon
const T8 = Math.tan(Math.PI / 8)

// heights
const ZE = 32.6, ZR = 42.1 // high eave, ridge
const ZA0 = 16.8, ZA1 = 23.5, ZAM = 24.0 // aisle eave, lean-to tops (nave, choir)
const ZW1 = 43.4, ZW2 = 50.6 // Westbau side and centre cornices
const BANDS = [19.0, 27.1, 35.2]
const ZP = 66.0 // top of the tent roof (the lantern's foot)
const LX = -31.3, LY = YC // the lantern

/** A closed prism (walls and top) over a ring. */
function prism(p: Part, top: Part, r: XY[], z0: number, z1: number) {
  walls(p, r, z0, z1)
  cap(top, r, z1)
}

/** One wall quad from a to b (outward to the right of a→b), z0..z1. */
function wallSeg(p: Part, a: XY, b: XY, z0: number, z1: number) {
  const { n } = along(a, b)
  face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [n[0], n[1], 0])
}

/** Distance along a→b of the point nearest p. */
const sAt = (a: XY, b: XY, p: XY) => {
  const { u } = along(a, b)
  return (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]
}

/** Nearest point on an open polyline. */
function nearestOn(line: XY[], p: XY): XY {
  let best: XY = line[0], bd = Infinity
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (L * L)))
    const q: XY = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    const d = Math.hypot(q[0] - p[0], q[1] - p[1])
    if (d < bd) { bd = d; best = q }
  }
  return best
}

// Every colour lies at least 6 cm in front of the one behind it (closer planes flicker). In the
// detail model the glazed brick bands are the first layer, so what lies over them starts one further out.
const STEP = 0.06
const base = (detail: boolean) => (detail ? STEP : 0)

/** The edge of a pointed panel standing `out` from its wall (jambs and sill, and with `arch` the arch), so nobody sees behind it. */
function reveal(p: Part, a: XY, b: XY, c: number, hw: number, z0: number, zs: number, out: number, seg: number, arch: boolean) {
  const { P, u } = along(a, b)
  const edge = (s0: number, za: number, s1: number, zb: number, ds: number, dz: number) =>
    face(p, [P(s0, za, 0), P(s1, zb, 0), P(s1, zb, out), P(s0, za, out)], [u[0] * ds, u[1] * ds, dz])
  for (const s of [-1, 1]) {
    edge(c + s * hw, z0, c + s * hw, zs, s, 0)
    if (arch) for (let k = 0; k < seg; k++) {
      const t0 = ((k / seg) * Math.PI) / 3, t1 = (((k + 1) / seg) * Math.PI) / 3
      edge(c + s * hw * (2 * Math.cos(t0) - 1), zs + 2 * hw * Math.sin(t0), c + s * hw * (2 * Math.cos(t1) - 1), zs + 2 * hw * Math.sin(t1), s * Math.cos((t0 + t1) / 2), Math.sin((t0 + t1) / 2))
    }
  }
  edge(c - hw, z0, c + hw, z0, 0, -1)
}

/** A course along a polyline (or ring), one STEP proud, mitred round its corners; with `edges` also its top and underside next to the corners, where one sees behind it. */
function course(p: Part, line: XY[], closed: boolean, z0: number, z1: number, edges = false) {
  const n = line.length, N = closed ? n : n - 1
  const mitre = (i: number) => { // at point i, how far past it the course runs
    if (!closed && (i === 0 || i === n - 1)) return 0
    const u = along(line[(i + n - 1) % n], line[i % n]).u, v = along(line[i % n], line[(i + 1) % n]).u
    const turn = Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1])
    return STEP * Math.tan(turn / 2)
  }
  for (let i = 0; i < N; i++) {
    const a = line[i], b = line[(i + 1) % n], L = along(a, b).L, e0 = mitre(i), e1 = mitre(i + 1)
    rectOn(p, a, b, (L + e1 - e0) / 2, (L + e0 + e1) / 2, z0, z1, STEP)
    if (!edges) continue
    const { P } = along(a, b)
    for (const [z, up] of [[z0, -1], [z1, 1]]) {
      if (e0) face(p, [P(0, z), P(0.4, z), P(0.4, z, STEP), P(-e0, z, STEP)], [0, 0, up])
      if (e1) face(p, [P(L - 0.4, z), P(L, z), P(L + e1, z, STEP), P(L - 0.4, z, STEP)], [0, 0, up])
    }
  }
}

/**
 * A pointed window on wall a→b: a pale surround, the glass, and (when
 * `lights` > 1) flush tracery bars dividing it into its lights, stopped under
 * the arch.
 */
function lancet(P: { win: Part; stone: Part }, a: XY, b: XY, c: number, hw: number, z0: number, zs: number, lights = 1, surround = 0.22, detail = false, jambs = detail) {
  const o = base(detail)
  if (jambs) {
    if (surround > 0) reveal(P.stone, a, b, c, hw + surround, z0 - surround * 0.7, zs, o + STEP, 5, detail)
    reveal(P.win, a, b, c, hw, z0, zs, o + 2 * STEP, 5, detail)
  }
  if (surround > 0) pointedOn(P.stone, a, b, c, hw + surround, z0 - surround * 0.7, zs, o + STEP, 5)
  pointedOn(P.win, a, b, c, hw, z0, zs, o + 2 * STEP, 5)
  if (lights > 1) {
    const w = Math.min(0.2, hw * 0.12)
    for (let k = 1; k < lights; k++) {
      const x = c - hw + (2 * hw * k) / lights
      rectOn(P.stone, a, b, x, w / 2, z0, zs + (detail ? 0.25 * hw : 0), o + 3 * STEP)
    }
    if (detail && lights >= 3) {
      // A transom at the springing and a ring in the head.
      rectOn(P.stone, a, b, c, hw, zs - 0.15, zs + 0.05, o + 3 * STEP)
      ringOn(P.stone, a, b, c, zs + hw * 0.85, hw * 0.48, 0.16, o + 3 * STEP)
    }
  }
}

/** A flat ring (annulus) on a wall. */
function ringOn(p: Part, a: XY, b: XY, c: number, z: number, r: number, w: number, out = 0.08, seg = 12) {
  const { P } = along(a, b)
  for (let k = 0; k < seg; k++) {
    const t0 = (k / seg) * 2 * Math.PI, t1 = ((k + 1) / seg) * 2 * Math.PI
    const o0 = P(c + r * Math.cos(t0), z + r * Math.sin(t0), out), o1 = P(c + r * Math.cos(t1), z + r * Math.sin(t1), out)
    const i0 = P(c + (r - w) * Math.cos(t0), z + (r - w) * Math.sin(t0), out), i1 = P(c + (r - w) * Math.cos(t1), z + (r - w) * Math.sin(t1), out)
    p.quad(i0, o0, o1, i1)
  }
}

/** A pale blind niche of the Westbau (twin lancets in the detail model). */
function niche(P: { stone: Part; brick: Part }, a: XY, b: XY, c: number, hw: number, z0: number, zs: number, detail: boolean) {
  // Two pale lancets with a brick pier between them, under the niche's arch.
  const lw = hw * 0.38
  for (const d of [-1, 1]) pointedOn(P.stone, a, b, c + d * hw * 0.5, lw, z0, zs + 0.2 * hw, detail ? 4 * STEP : STEP, detail ? 5 : 3)
  if (detail) {
    // The arch's pale outline and the roundel in its head.
    ringOn(P.stone, a, b, c, zs + hw * 1.05, hw * 0.34, 0.12, 4 * STEP, 10)
    pointedOn(P.stone, a, b, c, hw + 0.12, z0 - 0.12, zs, 2 * STEP, 6)
    pointedOn(P.brick, a, b, c, hw, z0, zs, 3 * STEP, 6)
    reveal(P.stone, a, b, c, hw + 0.12, z0 - 0.12, zs, 2 * STEP, 6, true)
    reveal(P.brick, a, b, c, hw, z0, zs, 3 * STEP, 6, true)
    rectOn(P.stone, a, b, c, hw + 0.12, z0 - 0.3, z0 - 0.12, 2 * STEP)
  }
}

/** A weathercock blade: an (x, z) outline in the plane y = y0, 4 cm thick, closed. */
function plate(p: Part, _x0: number, y0: number, ck: XY[]) {
  face(p, ck.map(([x, z]) => [x, y0 + 0.02, z] as V3), [0, 1, 0])
  face(p, ck.map(([x, z]) => [x, y0 - 0.02, z] as V3), [0, -1, 0])
  for (let i = 0; i < ck.length; i++) {
    const [xa, za] = ck[i], [xb, zb] = ck[(i + 1) % ck.length]
    face(p, [[xa, y0 - 0.02, za], [xb, y0 - 0.02, zb], [xb, y0 + 0.02, zb], [xa, y0 + 0.02, za]], [zb - za, 0, -(xb - xa)])
  }
}

/** An octagonal turret: shaft z0..z1, cornice, conical (8-sided) cap to tip. */
function turret(P: { brick: Part; roof: Part; stone: Part }, cx: number, cy: number, r: number, z0: number, z1: number, tip: number, detail: boolean) {
  const o = ngon(cx, cy, r, 8)
  walls(P.brick, o, z0, z1)
  if (z0 > 25) cap(P.brick, o, z0, false) // standing out over its buttress
  const oc = ngon(cx, cy, r + 0.18, 8)
  walls(P.stone, oc, z1 - 0.35, z1)
  cap(P.stone, oc, z1 - 0.35, false)
  cap(P.stone, oc, z1) // the cornice's top, round the spire's foot
  spire(P.roof, ngon(cx, cy, r + 0.08, 8), z1, [cx, cy, tip])
  if (detail) {
    lathe(P.roof, cx, cy, [[0.07, tip - 0.1], [0.07, tip + 0.9], [0, tip + 0.9]], 4)
    ball(P.roof, cx, cy, tip + 0.95, 0.16, 6)
  }
}

/** A gabled dormer standing on a roof plane rising from eave E (along u, outward n). */
function gabledDormer(P: { tile: Part; brick: Part; win: Part }, E: XY, u: XY, n: XY, z0: number, s: number, a: number, t0: number, w: number, h: number, gh: number, glow = true) {
  const Q = (aa: number, t: number, z: number): V3 => [E[0] + u[0] * aa - n[0] * t, E[1] + u[1] * aa - n[1] * t, z]
  const zf = z0 + s * t0, zt = zf + h, za = zt + gh
  const tb = (za - z0) / s // where the ridge meets the roof
  const tw = (zt - z0) / s // where the eaves meet the roof
  const N: V3 = [n[0], n[1], 0]
  // front wall with its gable
  face(P.brick, [Q(a - w, t0, zf), Q(a + w, t0, zf), Q(a + w, t0, zt), Q(a, t0, za), Q(a - w, t0, zt)], N)
  if (glow) face(P.win, [Q(a - w * 0.4, t0 - 0.06, zf + h * 0.25), Q(a + w * 0.4, t0 - 0.06, zf + h * 0.25), Q(a + w * 0.4, t0 - 0.06, zt - 0.25), Q(a - w * 0.4, t0 - 0.06, zt - 0.25)], N)
  // cheeks
  face(P.brick, [Q(a - w, t0, zf), Q(a - w, t0, zt), Q(a - w, tw, zt)], [-u[0], -u[1], 0])
  face(P.brick, [Q(a + w, t0, zf), Q(a + w, tw, zt), Q(a + w, t0, zt)], [u[0], u[1], 0])
  // the two roof planes, slightly overhanging
  const o = 0.25
  for (const s of [-1, 1]) {
    const e = zt - o * gh / w, q = [Q(a + s * (w + o), t0 - o, e), Q(a, t0 - o, za), Q(a, tb, za), Q(a + s * (w + o), tw + 0.3, e)]
    const up: V3 = [s * u[0] * gh, s * u[1] * gh, w]
    face(P.tile, q, up)
    face(P.tile, q, [-up[0], -up[1], -up[2]]) // seen from below at the overhang
  }
}

/** A small box dormer on a metal roof (detail model). */
function boxDormer(roof: Part, front: Part, E: XY, u: XY, n: XY, z0: number, s: number, a: number, t0: number, w: number, h: number) {
  const Q = (aa: number, t: number, z: number): V3 => [E[0] + u[0] * aa - n[0] * t, E[1] + u[1] * aa - n[1] * t, z]
  const zf = z0 + s * t0, zt = zf + h, t1 = t0 + h / s + 0.6
  face(front, [Q(a - w, t0, zf), Q(a + w, t0, zf), Q(a + w, t0, zt), Q(a - w, t0, zt)], [n[0], n[1], 0])
  face(roof, [Q(a - w, t0, zt), Q(a + w, t0, zt), Q(a + w, t1, z0 + s * t1), Q(a - w, t1, z0 + s * t1)], [n[0] * 0.3, n[1] * 0.3, 1])
  face(roof, [Q(a - w, t0, zf), Q(a - w, t0, zt), Q(a - w, t1, z0 + s * t1)], [-u[0], -u[1], 0])
  face(roof, [Q(a + w, t0, zf), Q(a + w, t1, z0 + s * t1), Q(a + w, t0, zt)], [u[0], u[1], 0])
}

/** A cross finial (detail): a post with a cross arm, in plane facing `ax`. */
function cross(p: Part, x: number, y: number, z0: number, h: number, alongX: boolean) {
  const r = 0.09
  bbox(p, p, x - r, y - r, x + r, y + r, z0, z0 + h, 0.02)
  const za = z0 + h * 0.68, arm = h * 0.28
  const [hx, hy] = alongX ? [arm, r] : [r, arm]
  bbox(p, p, x - hx, y - hy, x + hx, y + hy, za - r, za + r, 0.02)
  cap(p, rect(x - hx, y - hy, x + hx, y + hy), za - r, false)
}

/** An open octagonal arcade: posts on a ring with a slim core, z0..z1. */
function arcade(p: Part, cx: number, cy: number, r: number, core: number, z0: number, z1: number, detail: boolean) {
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4
    post(p, p, cx + r * Math.cos(ang), cy + r * Math.sin(ang), detail ? 0.16 : 0.22, z0, z1, ang)
  }
  lathe(p, cx, cy, [[core, z0], [core, z1]], 8, Math.PI / 8)
  if (detail) {
    // Round arch heads between the posts.
    for (let i = 0; i < 8; i++) {
      const a0 = (i * Math.PI) / 4, a1 = ((i + 1) * Math.PI) / 4
      const A: XY = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], B: XY = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)]
      const { L, P, n } = along(A, B)
      const hw = L / 2, zs = z1 - hw - 0.1, seg = 6
      const N: V3 = [n[0], n[1], 0]
      // spandrel: rectangle above the arch minus the semicircle, as a fan
      for (let k = 0; k < seg; k++) {
        const t0 = (k / seg) * Math.PI, t1 = ((k + 1) / seg) * Math.PI
        const q0 = P(hw + hw * Math.cos(t0), zs + hw * Math.sin(t0), 0.02), q1 = P(hw + hw * Math.cos(t1), zs + hw * Math.sin(t1), 0.02)
        const corner = k < seg / 2 ? P(L, z1, 0.02) : P(0, z1, 0.02)
        face(p, [q0, q1, corner], N)
      }
      face(p, [P(0, z1, 0.02), P(L, z1, 0.02), P(hw, z1, 0.02)], N)
    }
  }
}

function build(detail: boolean) {
  const brick = new Part(), roof = new Part(), tile = new Part(), stone = new Part(), win = new Part(), copper = new Part()
  /** A row of small pale pointed arches (the arched frieze) hanging under zTop. */
  const archRow = (a: XY, b: XY, c: number, hw: number, zTop: number) => {
    const n = Math.max(1, Math.round((2 * hw) / 1.15)), w = (2 * hw) / n, ah = w * 0.34
    for (let k = 0; k < n; k++) pointedOn(stone, a, b, c - hw + w * (k + 0.5), ah, zTop - 0.75, zTop - 1.73 * ah, STEP, 3)
  }
  const BS = { brick, stone }, WS = { win, stone }, TR = { brick, roof, stone }

  // ============================================================ Westbau
  const sideN = rect(WB0, WC1, WB1, WBN), sideS = rect(WB0, WBS, WB1, WC0), centre = rect(WB0, WC0, WB1, WC1)
  walls(brick, sideN, 0, ZW1)
  walls(brick, sideS, 0, ZW1)
  walls(brick, centre, 0, ZW2)
  // Cornices (a brick lip with a pale frieze under it).
  const lip = (r: XY[], z: number) => {
    const o = inset(r, -0.3)
    walls(brick, o, z - 0.45, z)
    cap(brick, o, z - 0.45, false)
    cap(brick, o, z)
  }
  lip(sideN, ZW1)
  lip(sideS, ZW1)
  lip(centre, ZW2)
  const whole = rect(WB0, WBS, WB1, WBN)
  const [wS, wE, wN, wW] = [[whole[0], whole[1]], [whole[1], whole[2]], [whole[2], whole[3]], [whole[3], whole[0]]] as [XY, XY][]
  // Frieze bands between the storeys (all faces; the east face only above
  // the aisle roofs, beside the nave).
  for (const zb of [...BANDS, ZW1 - 0.45]) {
    const fr = (a: XY, b: XY, c: number, hw: number) => {
      rectOn(copper, a, b, c, hw, zb - 0.75, zb, STEP)
      if (detail) archRow(a, b, c, hw, zb - 0.8)
    }
    for (const [a, b] of [wS, wN, wW]) fr(a, b, along(a, b).L / 2, along(a, b).L / 2 + STEP)
    if (zb > 25) {
      for (const [y0, y1] of [[WBS - STEP, WC0], [WC1, WBN + STEP]]) fr(wE[0], wE[1], sAt(wE[0], wE[1], [WB1, (y0 + y1) / 2]), (y1 - y0) / 2)
    }
  }
  // Centre block's top storey frieze, west and east.
  const cW: [XY, XY] = [[WB0, WC1], [WB0, WC0]], cE: [XY, XY] = [[WB1, WC0], [WB1, WC1]]
  for (const [a, b] of [cW, cE]) rectOn(copper, a, b, HN, HN, ZW2 - 1.15, ZW2 - 0.45, STEP)

  // Niches: three a storey on the north and south faces, two on each side
  // block's west face, one large one on the centre block; the east faces of
  // the side blocks above the aisle roofs.
  const stages = [[BANDS[0], BANDS[1]], [BANDS[1], BANDS[2]], [BANDS[2], ZW1 - 0.45]]
  for (const [z0, z1] of stages) {
    const zn0 = z0 + 0.8
    for (const [a, b] of [wS, wN]) for (const k of [1, 3, 5]) niche(BS, a, b, (along(a, b).L * k) / 6, 1.45, zn0, z1 - 1.0 - 1.73 * 1.45, detail)
    for (const yc of [WBS + (WC0 - WBS) * 0.3, WBS + (WC0 - WBS) * 0.72, WC1 + (WBN - WC1) * 0.28, WC1 + (WBN - WC1) * 0.7]) {
      niche(BS, wW[0], wW[1], sAt(wW[0], wW[1], [WB0, yc]), 1.25, zn0, z1 - 1.0 - 1.73 * 1.25, detail)
      if (z0 > 25) niche(BS, wE[0], wE[1], sAt(wE[0], wE[1], [WB1, yc]), 1.25, zn0, z1 - 1.0 - 1.73 * 1.25, detail)
    }
    niche(BS, wW[0], wW[1], sAt(wW[0], wW[1], [WB0, YC]), 1.8, zn0, z1 - 1.0 - 1.73 * 1.8, detail)
  }
  // Ground storey: pale niches on the north and south faces, a window in
  // each side block's west face, the west portal.
  for (const [a, b] of [wS, wN]) for (const k of [1, 3, 5]) niche(BS, a, b, (along(a, b).L * k) / 6, 1.45, 7.0, BANDS[0] - 1.3 - 1.73 * 1.45, detail)
  for (const yc of [(WBS + WC0) / 2, (WC1 + WBN) / 2]) lancet(WS, wW[0], wW[1], sAt(wW[0], wW[1], [WB0, yc]), 1.3, 5.5, 14.3, 2, 0.25, detail)
  {
    const c = sAt(wW[0], wW[1], [WB0, YC])
    pointedOn(stone, wW[0], wW[1], c, 2.2, 0, 5.2, base(detail) + STEP, 6)
    pointedOn(copper, wW[0], wW[1], c, 1.35, 0, 4.4, base(detail) + 2 * STEP, 6)
    niche(BS, wW[0], wW[1], c, 1.5, 10.2, BANDS[0] - 1.0 - 1.73 * 1.5, detail)
  }
  // The belfry storey of the centre block: three tall twin openings, west and
  // east, louvred (dark), in pale surrounds.
  for (const [a, b] of [cW, cE]) {
    for (const d of [-4.6, 0, 4.6]) {
      const c = HN + d
      pointedOn(stone, a, b, c, 1.35, ZW1 + 0.2, ZW2 - 1.5 - 1.73 * 1.35, STEP, 5)
      pointedOn(copper, a, b, c, 1.05, ZW1 + 0.45, ZW2 - 1.5 - 1.73 * 1.35, 2 * STEP, 5)
      if (detail) rectOn(stone, a, b, c, 0.11, ZW1 + 0.45, ZW2 - 1.5 - 1.73 * 1.35 + 0.5, 3 * STEP)
    }
  }

  // Side roofs: half-pyramids against the centre block, red tile, a gabled
  // dormer on each outer face.
  const SR = -0.05, ZSE = ZW1 - 0.1, ZSA = 48.8
  for (const s of [-1, 1]) {
    const yo = s > 0 ? WBN + SR : WBS - SR, yi = s > 0 ? WC1 : WC0
    const A: V3 = [(WB0 + WB1) / 2, yi, ZSA]
    const pW: V3 = [WB0 - SR, yi, ZSE], pE: V3 = [WB1 + SR, yi, ZSE], oW: V3 = [WB0 - SR, yo, ZSE], oE: V3 = [WB1 + SR, yo, ZSE]
    face(tile, [pW, oW, A], [-1, 0, 0.8])
    face(tile, [oW, oE, A], [0, s, 0.8])
    face(tile, [oE, pE, A], [1, 0, 0.8])
    // Fascia.
    const slope = (ZSA - ZSE) / Math.abs(yo - yi)
    const E: XY = [WB0 - SR, yo], u: XY = [1, 0], n: XY = [0, s]
    if (detail) gabledDormer({ tile, brick, win }, E, u, n, ZSE, slope, (WB1 - WB0) / 2 + SR, 1.4, 1.5, 1.4, 1.3)
  }

  // The tent roof: bell-cast eave, then steep to the lantern's base.
  {
    const R0 = rect(WB0 - 0.6, WC0 - 0.6, WB1 + 0.6, WC1 + 0.6)
    const R1 = rect(WB0 + 0.4, WC0 + 0.4, WB1 - 0.4, WC1 - 0.4)
    const R2 = rect(LX - 1.3, LY - 1.3, LX + 1.3, LY + 1.3)
    walls(tile, R0, ZW2 - 0.65, ZW2 - 0.4)
    cap(tile, R0, ZW2 - 0.65, false)
    walls(tile, R0, ZW2 - 0.4, ZW2 + 0.9, R1)
    walls(tile, R1, ZW2 + 0.9, ZP - 1.2, R2)
    cap(tile, R2, ZP - 1.2)
    if (detail) {
      // Small dormers on the west and east faces (seen in the photos).
      for (const s of [-1, 1]) {
        const x0 = s < 0 ? WB0 + 0.4 : WB1 - 0.4
        const run = Math.abs(x0 - (s < 0 ? LX - 1.3 : LX + 1.3)), sl = (ZP - 1.2 - ZW2 - 0.9) / run
        boxDormer(tile, copper, [x0, WC1 - 0.4], [0, -1], [s, 0], ZW2 + 0.9, sl, HN - 0.4, 3.2, 0.45, 0.9)
      }
    }
  }

  // The lantern: flared skirt, drum, open arcade, cornice, bell cap, spire.
  lathe(copper, LX, LY, [[0, ZP - 1.5], [2.15, ZP - 1.5], [1.95, ZP - 0.8], [1.6, ZP + 0.1], [1.4, ZP + 0.9], [1.35, ZP + 1.6], [0, ZP + 1.6]], 8, Math.PI / 8)
  const ZL0 = ZP + 1.6, ZL1 = ZP + 4.3
  arcade(copper, LX, LY, 1.22, 0.74, ZL0, ZL1, detail)
  if (detail) {
    // The gallery rail round the arcade's foot.
    const g = ngon(LX, LY, 1.6, 8)
    walls(copper, g, ZL0, ZL0 + 0.7)
    walls(copper, [...ngon(LX, LY, 1.5, 8)].reverse(), ZL0, ZL0 + 0.7)
    cap(copper, ngon(LX, LY, 1.6, 8), ZL0 - 0.05, false)
    cap(copper, ngon(LX, LY, 1.6, 8), ZL0 - 0.01) // the gallery floor past the skirt
    // the rail's top
    const go = ngon(LX, LY, 1.6, 8), gi = ngon(LX, LY, 1.5, 8)
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; face(copper, [[go[i][0], go[i][1], ZL0 + 0.7], [go[j][0], go[j][1], ZL0 + 0.7], [gi[j][0], gi[j][1], ZL0 + 0.7], [gi[i][0], gi[i][1], ZL0 + 0.7]], [0, 0, 1]) }
  }
  lathe(copper, LX, LY, [[0, ZL1], [1.6, ZL1], [1.65, ZL1 + 0.3], [1.42, ZL1 + 0.55], [1.5, ZL1 + 1.05], [1.3, ZL1 + 1.75], [0.85, ZL1 + 2.45], [0.56, ZL1 + 2.9], [0.56, ZL1 + 3.6], [0.74, ZL1 + 3.85], [0.62, ZL1 + 4.3], [0.45, ZL1 + 5.1]], 8, Math.PI / 8)
  const ZT = 86.3
  lathe(copper, LX, LY, [[0.45, ZL1 + 5.1], [0.25, ZL1 + 8.6], [0, ZT - 0.8]], 8, Math.PI / 8)
  ball(copper, LX, LY, ZT - 0.55, 0.32, 8)
  if (detail) {
    // The weathercock: a flat cockerel blade on its rod.
    lathe(copper, LX, LY, [[0.05, ZT - 0.3], [0.05, ZT], [0, ZT]], 4)
    plate(copper, LX, LY, [[LX - 0.45, ZT - 0.1], [LX + 0.5, ZT - 0.1], [LX + 0.3, ZT + 0.55], [LX - 0.2, ZT + 0.35]])
  } else lathe(copper, LX, LY, [[0.07, ZT - 0.3], [0.07, ZT], [0, ZT]], 4)

  // ===================================================== high outline
  // Nave and choir to the 5/8 apse (outer faces).
  const H: XY[] = [[WB1, YC - HN], [APX + HN * T8, YC - HN], [APX + HN, YC - HN * T8], [APX + HN, YC + HN * T8], [APX + HN * T8, YC + HN], [WB1, YC + HN]]
  // Transept to its 5/8 north end.
  const TW: XY[] = [[XT0, TS], [XT1, TS], [XT1, TNC + 7.25 * T8], [XC + 7.25 * T8, TNC + 7.25], [XC - 7.25 * T8, TNC + 7.25], [XT0, TNC + 7.25 * T8]]

  // High walls (the parts under the aisle roofs are hidden).
  // (their open tops stay under the roof planes, which cross the wall line at ZE + 0.36)
  for (let i = 0; i < H.length - 1; i++) wallSeg(brick, H[i], H[i + 1], 20, ZE + 0.25)
  walls(brick, TW, 0, ZE + 0.25)

  /** An eave's underside: level from the fascia's foot (a→b) back to the wall (wa→wb). */
  const soffit = (a: XY, b: XY, wa: XY, wb: XY, z: number) => face(roof, [[a[0], a[1], z], [b[0], b[1], z], [wb[0], wb[1], z], [wa[0], wa[1], z]], [0, 0, -1])

  // Main roofs: the nave and choir gabled against the Westbau and hipped
  // round the apse; the transept gabled at the south front, hipped round
  // the north polygon. Where they cross they meet in valleys.
  const OV = 0.45, ZEV = ZE - 0.15
  {
    const ring = inset(H, -OV)
    ring[0][0] = WB1 - 0.2; ring[ring.length - 1][0] = WB1 - 0.2
    ridgeRoof(roof, null, ring, ZEV, (v, i) => (i === 0 || i === ring.length - 1 ? [WB1 - 0.2, YC, ZR] : [APX, YC, ZR]))
    for (let i = 0; i < ring.length - 1; i++) {
      wallSeg(roof, ring[i], ring[i + 1], ZEV - 0.3, ZEV)
      soffit(ring[i], ring[i + 1], H[i], H[i + 1], ZEV - 0.3)
    }
  }
  {
    const ring = inset(TW, -OV)
    ring[0][1] = TS + 0.6; ring[1][1] = TS + 0.6
    ridgeRoof(roof, null, ring, ZEV, (v, i) => (i <= 1 ? [XC, TS + 0.6, ZR] : [XC, TNC, ZR]))
    for (let i = 1; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      wallSeg(roof, ring[i], ring[j], ZEV - 0.3, ZEV)
      const wall = (k: number): XY => [TW[k][0], Math.max(TW[k][1], TS + 0.6)] // up to the gable
      soffit(ring[i], ring[j], wall(i), wall(j), ZEV - 0.3)
    }
  }

  // Clerestory windows: two per bay; the apse facets one each.
  const clerestory = (a: XY, b: XY, cs: number[], hw: number) => {
    for (const c of cs) lancet(WS, a, b, c, hw, 24.7, 29.3, detail ? 2 : 1, 0.2, detail)
  }
  // nave (x -25..-9), south and north
  const navePairs = (x0: number, bay: number) => [x0 + bay * 0.3, x0 + bay * 0.7, x0 + bay * 1.3, x0 + bay * 1.7]
  {
    const xs = navePairs(WB1, (XT0 - WB1) / 2)
    const sa: XY = [WB1, YC - HN], sb: XY = [XT0, YC - HN]
    clerestory(sa, sb, xs.map((x) => x - WB1), 0.85)
    const na: XY = [XT0, YC + HN], nb: XY = [WB1, YC + HN]
    clerestory(na, nb, xs.map((x) => XT0 - x), 0.85)
    for (const x of [WB1 + (XT0 - WB1) / 2]) {
      strip(brick, [x - 0.5, YC - HN], [x + 0.5, YC - HN], -1, 0.35, ZA1 - 0.5, ZE - 0.3)
      strip(brick, [x - 0.5, YC + HN], [x + 0.5, YC + HN], 1, 0.35, ZA1 - 0.5, ZE - 0.3)
    }
  }
  // choir (x 5.5..26.6) and apse
  {
    const bay = (APX - XT1) / 2
    const xs = navePairs(XT1, bay)
    clerestory(H[0], H[1], xs.map((x) => x - WB1), 0.9)
    clerestory(H[4], H[5], xs.map((x) => H[4][0] - x), 0.9)
    for (const k of [1, 2, 3]) {
      const a = H[k], b = H[k + 1], L = along(a, b).L
      clerestory(a, b, [L / 2], 1.1)
    }
    // the short bits of the polygon's sides past the last bay
    for (const x of [XT1 + bay, APX]) {
      strip(brick, [x - 0.5, YC - HN], [x + 0.5, YC - HN], -1, 0.4, ZAM - 0.5, ZE - 0.3)
      strip(brick, [x - 0.5, YC + HN], [x + 0.5, YC + HN], 1, 0.4, ZAM - 0.5, ZE - 0.3)
    }
    // the pale sill band over the ambulatory roof
    for (let i = 0; i < H.length - 1; i++) {
      if (H[i][0] < XT1 && H[i + 1][0] < XT1) continue
      const a: XY = H[i][0] < XT1 ? [XT1, H[i][1]] : H[i], b: XY = H[i + 1][0] < XT1 ? [XT1, H[i + 1][1]] : H[i + 1]
      const L = along(a, b).L
      rectOn(stone, a, b, L / 2, L / 2, ZAM + 0.2, ZAM + 0.6, STEP)
    }
  }

  // ============================================================ aisles
  // Nave aisles: walls to the eave, lean-to roofs to the clerestory, two
  // windows a bay (one per chapel), buttresses between the bays.
  for (const s of [-1, 1]) {
    const yo = s < 0 ? YS : YN, yi = YC + s * HN
    const r = s < 0 ? rect(WB1, YS, XT0, yi) : rect(WB1, yi, XT0, YN)
    walls(brick, r, 0, ZA0 + 0.15)
    const o = 0.35
    const ye = yo + s * o
    face(roof, [[WB1, ye, ZA0], [XT0, ye, ZA0], [XT0, yi, ZA1], [WB1, yi, ZA1]], [0, s, Math.abs(yo - yi) / (ZA1 - ZA0)])
    face(roof, [[WB1, ye, ZA0 - 0.3], [XT0, ye, ZA0 - 0.3], [XT0, ye, ZA0], [WB1, ye, ZA0]], [0, s, 0])
    soffit([WB1, ye], [XT0, ye], [WB1, yo], [XT0, yo], ZA0 - 0.3)
    // the eave's west end
    face(roof, [[WB1, ye, ZA0 - 0.3], [WB1, yo, ZA0 - 0.3], [WB1, yo, ZA0 + 0.17], [WB1, ye, ZA0]], [-1, 0, 0])
    face(brick, [[WB1, yo, ZA0 + 0.15], [WB1, yi, ZA0 + 0.15], [WB1, yi, ZA1]], [-1, 0, 0])
    const a: XY = s < 0 ? [WB1, YS] : [XT0, YN], b: XY = s < 0 ? [XT0, YS] : [WB1, YN]
    const xs = navePairs(WB1, (XT0 - WB1) / 2)
    for (const x of xs) lancet(WS, a, b, sAt(a, b, [x, yo]), 1.05, 3.6, 11.6, detail ? 3 : 2, 0.22, detail)
    for (const x of [WB1 + 0.4, WB1 + (XT0 - WB1) / 2]) {
      const y0 = s < 0 ? YS - 1.1 : YN, y1 = s < 0 ? YS : YN + 1.1
      bbox(brick, brick, x - 0.6, y0, x + 0.6, y1, 0, ZA0 - 1.5, 0.35)
    }
    rectOn(stone, a, b, along(a, b).L / 2, along(a, b).L / 2, ZA0 - 1.0, ZA0 - 0.5, STEP)
  }

  // Choir aisles, ambulatory and chapel ring: walls to the eave, one
  // sloping roof up to the high choir.
  const O: XY[] = [[XT1, YS], [22.4, YS], [27.6, -17.0], [29.4, -14.0], [34.6, -13.2], [37.9, -9.3], [37.6, -5.2], [40.9, -2.6], [41.1, 2.8], [38.0, 5.8], [38.8, 10.0], [35.6, 14.6], [30.0, 16.0], [27.8, 18.9], [22.4, YN], [XT1, YN]]
  {
    for (let i = 0; i < O.length - 1; i++) wallSeg(brick, O[i], O[i + 1], 0, ZA0 + 0.15)
    const Oo = O.map((p, i) => {
      if (i === 0 || i === O.length - 1) return [p[0], p[1] + (i === 0 ? -0.35 : 0.35)] as XY
      const prev = O[i - 1], next = O[i + 1]
      const n1 = along(prev, p).n, n2 = along(p, next).n
      const m: XY = [n1[0] + n2[0], n1[1] + n2[1]], ml = Math.hypot(m[0], m[1]) || 1
      const k = 0.35 / Math.max(0.5, (n1[0] * m[0] + n1[1] * m[1]) / ml)
      return [p[0] + (m[0] / ml) * k, p[1] + (m[1] / ml) * k] as XY
    })
    const Hin: XY[] = H.slice(0)
    Hin[0] = [XT1, YC - HN]; Hin[Hin.length - 1] = [XT1, YC + HN]
    const T = O.map((p) => nearestOn(Hin, p))
    T[0] = [XT1, YC - HN]; T[T.length - 1] = [XT1, YC + HN]
    for (let i = 0; i < O.length - 1; i++) {
      const a = Oo[i], b = Oo[i + 1], ta = T[i], tb = T[i + 1]
      const { n } = along(O[i], O[i + 1])
      face(roof, [[a[0], a[1], ZA0], [b[0], b[1], ZA0], [tb[0], tb[1], ZAM]], [n[0], n[1], 1.2])
      if (Math.hypot(ta[0] - tb[0], ta[1] - tb[1]) > 0.05) face(roof, [[a[0], a[1], ZA0], [tb[0], tb[1], ZAM], [ta[0], ta[1], ZAM]], [n[0], n[1], 1.2])
      face(roof, [[a[0], a[1], ZA0 - 0.3], [b[0], b[1], ZA0 - 0.3], [b[0], b[1], ZA0], [a[0], a[1], ZA0]], [n[0], n[1], 0])
      soffit(a, b, O[i], O[i + 1], ZA0 - 0.3)
    }
    course(stone, O, false, ZA0 - 1.0, ZA0 - 0.5)
    // The pale frieze under the eave, windows: two a bay on the aisle
    // walls, one big two-light window in each chapel facet.
    for (let i = 0; i < O.length - 1; i++) {
      const a = O[i], b = O[i + 1], L = along(a, b).L
      if (i === 0 || i === O.length - 2) {
        const bay = (APX - XT1) / 2
        for (const x of navePairs(XT1, bay)) lancet(WS, a, b, sAt(a, b, [x, a[1]]), 1.0, 3.6, 11.6, detail ? 3 : 2, 0.22, detail, true)
      } else if (L > 3.4) lancet(WS, a, b, L / 2, Math.min(1.5, L * 0.26), 3.4, 11.4, detail ? 3 : 2, 0.22, detail, true)
    }
    // Buttresses between the choir aisle bays.
    for (const x of [XT1 + (APX - XT1) / 2]) {
      bbox(brick, brick, x - 0.6, YS - 1.1, x + 0.6, YS, 0, ZA0 - 1.5, 0.35)
      bbox(brick, brick, x - 0.6, YN, x + 0.6, YN + 1.1, 0, ZA0 - 1.5, 0.35)
    }
  }

  // Buttresses from OSM (south front, north polygon, chapel ring), 12 m,
  // with sloped weatherings; the two at the south front are stepped and
  // carry the pinnacle turrets.
  const buttress = (px: number, py: number, nx: number, ny: number, w: number, d0: number, z1: number) => {
    // its back starts 0.4 inside, so no gap shows at a corner where the walls fall away
    const cx = px - nx * 0.4, cy = py - ny * 0.4, d = d0 + 0.4
    // a buttress of width w standing d out from a wall whose outward normal is (nx, ny)
    const tx = -ny, ty = nx
    const r: XY[] = ccw([[cx - tx * w / 2, cy - ty * w / 2], [cx + tx * w / 2, cy + ty * w / 2], [cx + tx * w / 2 + nx * d, cy + ty * w / 2 + ny * d], [cx - tx * w / 2 + nx * d, cy - ty * w / 2 + ny * d]])
    walls(brick, r, 0, z1)
    // weathering sloping out
    const top: V3[] = [[cx - tx * w / 2, cy - ty * w / 2, z1 + d * 0.9], [cx + tx * w / 2, cy + ty * w / 2, z1 + d * 0.9], [cx + tx * w / 2 + nx * d, cy + ty * w / 2 + ny * d, z1], [cx - tx * w / 2 + nx * d, cy - ty * w / 2 + ny * d, z1]]
    face(brick, top, [nx, ny, 1])
    face(brick, [[top[1][0], top[1][1], z1], top[2], top[1]], [tx, ty, 0])
    face(brick, [[top[0][0], top[0][1], z1], top[0], top[3]], [-tx, -ty, 0])
  }
  // north transept polygon: at its five corners
  {
    const corners: XY[] = [TW[2], TW[3], TW[4], TW[5]]
    const nrm = (a: XY): XY => { const dx = a[0] - XC, dy = a[1] - TNC, l = Math.hypot(dx, dy); return [dx / l, dy / l] }
    for (const c of corners) { const [nx, ny] = nrm(c); buttress(c[0], c[1], nx, ny, 1.4, 1.9, 12.0) }
    buttress(XT0, TNC - 0.6, -1, 0, 1.3, 1.7, 12.0)
    buttress(XT1, TNC - 0.6, 1, 0, 1.3, 1.7, 12.0)
  }
  // chapel ring: between the chapels
  for (const i of [2, 4, 6, 9, 11, 13]) {
    const p = O[i], q = O[i - 1], r = O[i + 1]
    const n1 = along(q, p).n, n2 = along(p, r).n
    const m: XY = [n1[0] + n2[0], n1[1] + n2[1]], ml = Math.hypot(m[0], m[1])
    const nx = m[0] / ml, ny = m[1] / ml
    buttress(p[0], p[1], nx, ny, 1.3, 1.6, ZA0 - 1.6)
    // a pinnacle on its head, standing over the eave
    const px = p[0] + nx * 0.75, py = p[1] + ny * 0.75
    const pq = ngon(px, py, 0.55, 4, Math.PI / 4 + Math.atan2(ny, nx))
    walls(brick, pq, ZA0 - 1.6, ZA0 + 1.4)
    spire(roof, ngon(px, py, 0.65, 4, Math.PI / 4 + Math.atan2(ny, nx)), ZA0 + 1.4, [px, py, ZA0 + 4.4])
  }

  // Stair turrets: two in the angles of the chapel ring, two at the apse.
  turret(TR, 30.6, -13.8, 1.4, 0, 17.6, 23.6, detail)
  turret(TR, 31.2, 15.5, 1.4, 0, 17.6, 23.6, detail)
  turret(TR, 25.3, -6.1, 1.35, 20, ZE + 0.2, 39.0, detail)
  turret(TR, 25.3, 9.9, 1.35, 20, ZE + 0.2, 39.0, detail)

  // ======================================================= south front
  {
    const a: XY = [XT0, TS], b: XY = [XT1, TS], c = XC - XT0
    // the gable, standing a little proud of the roof
    const gy0 = TS - 0.05, gy1 = TS + 0.9
    const ZG = ZR + 3.6 // the gable's apex, standing above the ridge
    const prof: [number, number][] = [[XT0 - 0.2, ZE - 0.55], [XT1 + 0.2, ZE - 0.55], [XT1 + 0.2, ZE + 0.6], [XC, ZG], [XT0 - 0.2, ZE + 0.6]]
    const P = (p: [number, number], y: number): V3 => [p[0], y, p[1]]
    face(brick, prof.map((p) => P(p, gy0)), [0, -1, 0])
    face(brick, prof.map((p) => P(p, gy1)).reverse(), [0, 1, 0])
    for (let i = 0; i < prof.length; i++) {
      const p = prof[i], q = prof[(i + 1) % prof.length]
      const dx = q[0] - p[0], dz = q[1] - p[1]
      face(brick, [P(p, gy0), P(q, gy0), P(q, gy1), P(p, gy1)], [dz, 0, -dx])
    }
    // the five-light window, the portal, the blind arcades and the rose
    lancet(WS, a, b, c, 2.9, 10.6, 25.6, 5, 0.32, detail)
    pointedOn(stone, a, b, c, 2.15, 0, 4.6, base(detail) + STEP, 6)
    pointedOn(copper, a, b, c, 1.3, 0, 3.9, base(detail) + 3 * STEP, 6)
    pointedOn(brick, a, b, c, 1.55, 4.3, 4.6, base(detail) + 2 * STEP, 6)
    const rake = (d: number) => ZG - ((ZG - ZE - 0.6) * Math.abs(d)) / 7.45
    const panels = detail ? [-5.6, -4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2, 5.6] : [-4.8, -2.4, 0, 2.4, 4.8]
    const phw = detail ? 0.5 : 0.85
    for (const d of panels) {
      const top = rake(Math.abs(d) + phw) - 0.7
      const zs = top - 1.73 * phw
      if (zs < ZE + 0.6) continue
      const z0 = Math.abs(d) < 0.1 ? 37.8 : ZE + 0.4
      if (Math.abs(d) < 0.1 && zs < z0 + 0.5) continue
      pointedOn(stone, [XT0 - 0.2, gy0], [XT1 + 0.2, gy0], c + 0.2 + d, phw, z0, zs, STEP, 4)
    }
    discOn(stone, [XT0 - 0.2, gy0], [XT1 + 0.2, gy0], c + 0.2, 36.1, 1.25, STEP, 12)
    rectOn(stone, a, b, c, 7.25, ZE - 1.3, ZE - 0.6, STEP)
    if (detail) ringOn(brick, [XT0 - 0.2, gy0], [XT1 + 0.2, gy0], c + 0.2, 36.1, 0.75, 0.15, 2 * STEP, 12)
    // the stepped corner buttresses and their pinnacle turrets
    for (const [x0, x1] of [[-9.1, -7.4], [3.4, 5.3]]) {
      bbox(brick, brick, x0, TS - 2.9, x1, TS, 0, 12.0, 0.4)
      bbox(brick, brick, x0 + 0.1, TS - 1.9, x1 - 0.1, TS, 0, 22.0, 0.4)
      bbox(brick, brick, x0 + 0.2, TS - 1.1, x1 - 0.2, TS, 0, 30.6, 0.3)
      turret(TR, (x0 + x1) / 2, TS - 0.5, 1.3, 30.6, 38.4, 44.0, detail)
    }
    // the finial on the apex
    walls(brick, ngon(XC, (gy0 + gy1) / 2, 0.55, 4, Math.PI / 4), ZG - 1.0, ZG + 1.4)
    spire(roof, ngon(XC, (gy0 + gy1) / 2, 0.65, 4, Math.PI / 4), ZG + 1.4, [XC, (gy0 + gy1) / 2, ZG + 4.2])
    // the low annexes beside the front (OSM, 4 m)
    for (const [x0, x1] of [[-11.7, XT0], [XT1, 9.7]]) {
      walls(brick, rect(x0, TS, x1, -19.1), 0, 4.0)
      cap(roof, rect(x0, TS, x1, -19.1), 4.0)
    }
  }

  // Glazed brick bands (detail): the boldest of the dark glazed courses,
  // drawn broad and far apart (thin stripes would shimmer); windows and
  // niches sit over them.
  if (detail) {
    const bands = (ring: XY[], z0: number, z1: number, closed: boolean) => {
      for (let z = z0; z < z1 - 0.6; z += 3.6) course(copper, ring, closed, z, z + 0.6, true)
    }
    bands(H, 24.6, ZE - 1.6, false)
    for (const [ring, closed] of [[H, false], [TW, true], [O, false]] as [XY[], boolean][]) {
      const n = closed ? ring.length : ring.length - 1, zt = ring === O ? ZA0 - 0.3 : ZE - 0.2
      for (let i = 0; i < n; i++) {
        const a = ring[i], b = ring[(i + 1) % ring.length], L = along(a, b).L
        if (ring === TW && (i === 0 || (b[1] < YN && a[1] < YN && i !== 0))) continue
        archRow(a, b, L / 2, L / 2 - 0.2, zt)
      }
    }
    bands([...TW, TW[0]], 1.4, ZE - 1.6, false) // starting and ending behind the south-west buttress
    bands(O, 1.4, ZA0 - 1.9, false)
    for (const s of [-1, 1]) bands(s < 0 ? [[WB1, YC - HN], [WB1, YS], [XT0, YS]] : [[XT0, YN], [WB1, YN], [WB1, YC + HN]], 1.4, ZA0 - 1.6, false)
    bands([[WB1, WBN], [WB0, WBN], [WB0, WBS], [WB1, WBS]], 1.4, BANDS[0] - 1.6, false)
  }

  // ===================================================== transept sides
  {
    const lean = (y: number) => {
      const yi = y < YC ? YC - HN : YC + HN, yo = y < YC ? YS : YN
      if ((y < YC && y < yo) || (y >= YC && y > yo)) return 0
      if (Math.abs(y - YC) < HN) return 99
      return ZA0 + ((ZAM - ZA0) * (yo - y)) / (yo - yi)
    }
    const ysW = [TS + 4.2, -18.0, -11.0, 14.2, 19.8]
    for (const [a, b] of [[TW[5], TW[0]], [TW[1], TW[2]]] as [XY, XY][]) {
      for (const y of ysW) {
        const lz = lean(y)
        if (lz > 90) continue
        const z0 = Math.max(5.5, lz + 1.6)
        lancet(WS, a, b, sAt(a, b, [a[0], y]), 1.25, z0, 27.6, detail ? 3 : 2, 0.24, detail)
      }
    }
    // north polygon: three tall windows
    for (const k of [2, 3, 4]) {
      const a = TW[k], b = TW[k + 1], L = along(a, b).L
      lancet(WS, a, b, L / 2, 1.45, 5.5, 26.6, detail ? 3 : 2, 0.25, detail)
    }
  }

  // ===================================================== crossing turret
  {
    const cx = XC, cy = YC, z0 = ZR - 2.5
    lathe(copper, cx, cy, [[1.75, z0], [1.75, 44.6], [2.0, 44.75], [2.0, 45.0], [0, 45.0]], 8, Math.PI / 8)
    arcade(copper, cx, cy, 1.5, 0.9, 45.0, 47.2, detail)
    lathe(copper, cx, cy, [[0, 47.2], [1.95, 47.2], [1.95, 47.55], [1.55, 48.1], [1.35, 48.4]], 8, Math.PI / 8)
    lathe(copper, cx, cy, [[1.35, 48.4], [0.6, 55.0], [0, 63.0]], 8, Math.PI / 8)
    ball(copper, cx, cy, 63.2, 0.22, 6)
    if (detail) {
      lathe(copper, cx, cy, [[0.05, 63.3], [0.05, 63.9], [0, 63.9]], 4)
      plate(copper, cx, cy, [[cx - 0.35, 63.55], [cx + 0.4, 63.55], [cx + 0.2, 64.05], [cx - 0.15, 63.9]])
      // crosses on the apse and the north hip (the south gable ends in its finial)
      cross(copper, APX, YC, ZR, 2.4, false)
      cross(copper, XC, TNC, ZR, 2.0, true)
      // small box dormers on the main roofs (half as dense as the real ones)
      const sl = (ZR - ZEV) / (HN + OV)
      for (const s of [-1, 1]) {
        const E: XY = [WB1, YC + s * (HN + OV)], u: XY = [1, 0], n: XY = [0, s]
        for (const x of [-21, -13, 9, 13.5, 18]) boxDormer(roof, roof, E, u, n, ZEV, sl, x - WB1, 3.0, 0.45, 0.8)
        const Et: XY = [XC + s * (7.25 + OV), TS], ut: XY = [0, 1], nt: XY = [s, 0]
        for (const y of [-26, -20, -14, 14, 19]) boxDormer(roof, roof, Et, ut, nt, ZEV, (ZR - ZEV) / (7.25 + OV), y - TS, 3.0, 0.45, 0.8)
      }
    }
  }

  // Night: the church is floodlit, the tower brightest.
  const tower = (p: V3) => p[0] < WB1 + 0.5
  const floodBrick = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : tower(p) ? 0.95 : 0.65)
  const floodTile = (p: V3, n: V3) => (n[2] > 0.9 ? 0.25 : 0.6)
  const floodCopper = (p: V3) => (p[2] > 44 ? 0.55 : 0.3)
  return [
    { part: brick, material: { ...finish('marien-brick', 0xa9875f), floodlight: floodBrick } },
    { part: roof, material: finish('marien-roof', 0x6a625b) },
    { part: tile, material: { ...finish('marien-tile', 0xc86b4c), floodlight: floodTile } },
    { part: stone, material: { ...finish('marien-plaster', 0xd9c9ab), floodlight: (p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : 0.85) } },
    { part: win, material: { ...PALETTE.window } },
    { part: copper, material: { ...finish('marien-copper', 0x5e504b), floodlight: floodCopper } },
  ]
}

if (import.meta.main) await writeLods(ID, 'St. Marien', [54.089501, 12.138747], BEARING, closed(build(false), 250_000), closed(build(true), 1_500_000))
