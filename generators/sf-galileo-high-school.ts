/**
 * Galileo High School (Galileo Academy of Science and Technology), 1150
 * Francisco Street, San Francisco — the Van Ness Building (1921–24) with
 * its east wing round the courtyard, and the Galileo Gymnasium (1925) with
 * the field's grandstand across Bay Street. Original procedural geometry,
 * CC0-1.0.
 * bun generators/sf-galileo-high-school.ts
 *
 * Frame: built square to the street grid, u along Bay Street (east-ish),
 * v along Van Ness (north-ish), z up, metres, origin at the anchor; the
 * placement turns it by bearing 351.1°, the angle of the OSM outline's
 * long walls (8.9° anticlockwise of east). y = 0 is the field's level,
 * 22.2 m above NAVD88 (lidar), the lowest ground the model touches.
 *
 * Identity, each tied to a photo (credits below):
 *  1. A long cream four-storey block with a tan ground storey, paired
 *     sash windows in bays, a tan string course under the top storey and
 *     deep eaves with a brown hipped band (Daderot DSC04073; Goodshoped's
 *     view from Van Ness and Bay).
 *  2. The two open arcaded bridges over the Francisco and Bay Street
 *     entrances: three round arches on piers over a gated passage, an
 *     entablature and a pergola on top (Bahn Mi's Francisco entrance;
 *     Nouhailler's Bay Street entrance).
 *  3. The copper observatory dome on its square base at the north-east
 *     corner, beside a small tower with tall arched openings, and the open
 *     roof loggia with deep rafter eaves along Polk Street (Daderot
 *     DSC04075; Edmonds's Russian Hill skyline).
 *  4. The gymnasium: a tall pilastered box with a tan base, a window per
 *     bay under the cornice and a red tile hipped roof, with a lower tiled
 *     wing to the east (Goodshoped's 1925 gymnasium photo; NAIP).
 *
 * Evidence:
 *  - OSM: relation/1361062 (building=school, 4 levels; outer way/93703766,
 *    inner courtyard way/93703699); way/32839512 (Galileo Gymnasium);
 *    way/1457040875 (the grandstand). Plans here are those outlines turned
 *    into the grid frame, to 0.1 m.
 *  - USGS 3DEP lidar (USGS_LPC_CA_NoCAL_Wildfires_B5b_2018, 1 m): every
 *    height. Main roofs 23.4–23.6 over eaves at about 22.2; the Van Ness
 *    wing 17.6 (its ends 15.5); the raised pavilion on Polk 28.5 to a hip at
 *    31.6; the loggia roof 26.6–27.5; the dome's top 31.7; the penthouse on
 *    the west block 28–29; the courtyard annex 14.5; both bridges' pergolas
 *    22.5; the Bay Street canopy 10.4; the gym 37.2 eave and 40.8 ridge
 *    NAVD88 (15.0 / 18.6 here), its east wing 11.6 / 14.0; the stand's back
 *    5.6 over the field.
 *  - USGS 3DEP ground (lidar class 2 and the DEM): the field at 0.2, Bay
 *    Street 4.0–5.7, Van Ness 4.0–5.3, Francisco 5.2 at Van Ness rising to
 *    13.0 at Polk, the courtyard 7.2. The walls run down to y = 0 and sink
 *    into the slope on the uphill side.
 *  - USGS NAIP orthophoto: the plan, the C-shaped east wing round the
 *    courtyard, the brown hipped bands round the flat roofs, the red tile
 *    roofs of the gym and the courtyard annex, the dome.
 *  - Wikipedia: opened 1921, ground broken 4 Nov 1921, the Van Ness
 *    Building dedicated 30 Mar 1924, a wing soon after; an observatory.
 * Estimated from the photos: floor levels (every 4.3 m from 5.0), window
 *    sizes and bay widths (5.2 m, paired sashes), the arches' spring
 *    heights and pier widths, the pergola and loggia post spacing, the
 *    tower's openings, the gym's bay and window heights, the low tan block
 *    and canopy at the Bay Street entrance, the stand's eight steps.
 * Invented where no photo shows it: the courtyard faces' windows follow
 *    the street faces; the penthouse on the west block is a plain box.
 *
 * Night: the windows glow (`window`); nothing else is lit.
 *
 * Photos (Wikimedia Commons; licences in catalog references):
 *  - Galileo_High_School_-_San_Francisco,_CA_-_DSC04073.jpg — Daderot, CC0
 *  - Galileo_High_School_-_San_Francisco,_CA_-_DSC04075.jpg — Daderot, CC0
 *  - Galileo_Academy_of_Science_and_Technology_entrance.jpg — Bahn Mi at
 *    English Wikipedia, CC BY-SA 2.0
 *  - Galileo_Academy_of_Science_and_Technology,_1055_Bay_Street_entrance,_SF.jpg
 *    — Patrick Nouhailler, CC BY-SA 3.0
 *  - Intersection_of_Van_Ness_Avenue_and_Bay_Street_with_Galileo_Academy_...jpg
 *    — Goodshoped35110s, public domain
 *  - GalileoGymnasium1925AtVanNessAndBayStreet-1.jpg — Goodshoped35110s,
 *    public domain
 *  - Russian_Hill,_SF,_skyline.jpg — Stephen Edmonds, CC BY-SA 3.0
 * No commercial imagery, Street View or 3D tiles were used.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type P2 = [number, number]
const ANCHOR = { lng: -122.4241789, lat: 37.8037984 }
const BEARING = 351.1

// ---------------------------------------------------------------- ground
/** Street level outside a wall, from the lidar ground (see header). */
function ground(u: number, v: number): number {
  if (u > 2 && u < 36 && v > -27 && v < 27.5) return 7.2 // the courtyard
  if (v > 50) return v > 79 ? 0.3 : 4.2 // gym: Bay Street, or the field
  const north = 4.0 + (u + 55) * 0.0127
  const south = 5.2 + (u + 55) * 0.0725
  const t = Math.min(1, Math.max(0, (43 - v) / 86))
  return north + (south - north) * t
}

const LEVELS = [5.0, 9.3, 13.6, 17.9] // floor levels of the main building
const EAVE = 22.2
const ROOF = 23.6

function build(D: boolean) {
  const S = new Part() // cream stucco
  const T = new Part() // tan base, string courses, trim
  const R = new Part() // red tile roofs: the gym and the courtyard annex
  const K = new Part() // the main building's grey-brown hipped bands and roofs
  const G = new Part() // windows
  const F = new Part() // flat roofs, concrete treads, gates

  // ------------------------------------------------------------ helpers
  const norm = (a: P2): P2 => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l] }
  /** Outward normal of edge a→b of a counter-clockwise polygon. */
  const outN = (a: P2, b: P2): P2 => norm([b[1] - a[1], a[0] - b[0]])
  /** Offset a counter-clockwise polygon outward by d (negative: inward). */
  function offset(poly: P2[], d: number): P2[] {
    const n = poly.length
    return poly.map((p, i) => {
      const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n]
      const n1 = outN(a, p), n2 = outN(p, b)
      const k = 1 + n1[0] * n2[0] + n1[1] * n2[1]
      return [p[0] + (d * (n1[0] + n2[0])) / k, p[1] + (d * (n1[1] + n2[1])) / k] as P2
    })
  }
  const ring = (poly: P2[], z: number): V3[] => poly.map(([u, v]) => [u, v, z])
  /** Ear-clipping triangulation of a simple counter-clockwise polygon. */
  function capPoly(p: Part, poly: P2[], z: number, up = true) {
    const idx = poly.map((_, i) => i)
    const crs = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    let guard = 0
    while (idx.length > 3 && guard++ < 1000) {
      for (let i = 0; i < idx.length; i++) {
        const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
        const a = poly[ia], b = poly[ib], c = poly[ic]
        if (crs(a, b, c) <= 1e-9) continue
        const inside = idx.some((j) => {
          if (j === ia || j === ib || j === ic) return false
          const q = poly[j]
          return crs(a, b, q) > 1e-9 && crs(b, c, q) > 1e-9 && crs(c, a, q) > 1e-9
        })
        if (inside) continue
        if (up) p.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z])
        else p.tri([a[0], a[1], z], [c[0], c[1], z], [b[0], b[1], z])
        idx.splice(i, 1)
        break
      }
    }
    const [a, b, c] = idx.map((i) => poly[i])
    if (up) p.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z])
    else p.tri([a[0], a[1], z], [c[0], c[1], z], [b[0], b[1], z])
  }
  const rect = (u0: number, u1: number, v0: number, v1: number): P2[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
  /** A plain box, sides and top (the bottom is never seen). */
  function box(p: Part, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, top: Part | null = p) {
    p.loft([ring(rect(u0, u1, v0, v1), z0), ring(rect(u0, u1, v0, v1), z1)])
    if (top) top.cap(ring(rect(u0, u1, v0, v1), z1), true)
  }
  /** A horizontal band standing `d` proud of a polygon's walls. */
  function band(p: Part, poly: P2[], z0: number, z1: number, d: number) {
    const o = offset(poly, d)
    p.loft([ring(o, z0), ring(o, z1)])
    p.loft([ring(o, z1), ring(poly, z1)])
    p.loft([ring(poly, z0), ring(o, z0)])
  }
  /** Eave: fascia and soffit `over` out, then a hipped band up to a flat roof. */
  function hipBand(poly: P2[], eave: number, top: number, over: number, inset: number, flat: Part | null = F) {
    const o = offset(poly, over), i = offset(poly, -inset)
    T.loft([ring(poly, eave - 0.35), ring(o, eave - 0.35)])
    T.loft([ring(o, eave - 0.35), ring(o, eave)])
    K.loft([ring(o, eave), ring(i, top)])
    if (flat) capPoly(flat, i, top)
  }
  /** A hipped roof over a rectangle, ridge along its longer side. */
  function hipRoof(u0: number, u1: number, v0: number, v1: number, eave: number, ridge: number, over: number, M: Part = R) {
    const a = u0 - over, b = u1 + over, c = v0 - over, d = v1 + over
    const w = b - a, h = d - c
    const e: V3[] = [[a, c, eave], [b, c, eave], [b, d, eave], [a, d, eave]]
    let r0: V3, r1: V3
    if (w >= h) { r0 = [a + h / 2, (c + d) / 2, ridge]; r1 = [b - h / 2, (c + d) / 2, ridge] }
    else { r0 = [(a + b) / 2, c + w / 2, ridge]; r1 = [(a + b) / 2, d - w / 2, ridge] }
    if (w >= h) {
      M.quad(e[0], e[1], r1, r0); M.quad(e[2], e[3], r0, r1)
      M.tri(e[1], e[2], r1); M.tri(e[3], e[0], r0)
    } else {
      M.quad(e[1], e[2], r1, r0); M.quad(e[3], e[0], r0, r1)
      M.tri(e[0], e[1], r0); M.tri(e[2], e[3], r1)
    }
    T.cap(e, false)
    T.loft([ring(rect(a, b, c, d), eave - 0.3), ring(rect(a, b, c, d), eave)])
    T.cap(ring(rect(a, b, c, d), eave - 0.3), false)
  }

  // Footprints that hide walls behind them: [poly-rect, top].
  const occ: Array<{ u0: number; u1: number; v0: number; v1: number; top: number }> = []
  const hidden = (u: number, v: number, z: number) => occ.some((o) => u > o.u0 && u < o.u1 && v > o.v0 && v < o.v1 && z < o.top)

  /** A flush window panel on the wall plane through edge a→b. */
  function panel(a: P2, b: P2, s0: number, s1: number, z0: number, z1: number, arch = false) {
    const n = outN(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const d: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const P = (s: number, z: number): V3 => [a[0] + d[0] * s + n[0] * 0.04, a[1] + d[1] * s + n[1] * 0.04, z]
    if (!arch) { G.quad(P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1)); return }
    const r = (s1 - s0) / 2, sc = s0 + r, zs = z1 - r, seg = D ? 8 : 6
    G.quad(P(s0, z0), P(s1, z0), P(s1, zs), P(s0, zs))
    for (let k = 0; k < seg; k++) {
      const t0 = (Math.PI * k) / seg, t1 = (Math.PI * (k + 1)) / seg
      G.tri(P(sc, zs), P(sc + r * Math.cos(t0), zs + r * Math.sin(t0)), P(sc + r * Math.cos(t1), zs + r * Math.sin(t1)))
    }
  }

  /** A small ledge (a sill) standing `dp` proud of the wall through a→b. */
  function ledge(a: P2, b: P2, s0: number, s1: number, z0: number, z1: number, dp: number) {
    const n = outN(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const d: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const P = (s: number, o: number, z: number): V3 => [a[0] + d[0] * s + n[0] * o, a[1] + d[1] * s + n[1] * o, z]
    T.quad(P(s0, dp, z0), P(s1, dp, z0), P(s1, dp, z1), P(s0, dp, z1))
    T.quad(P(s0, dp, z1), P(s1, dp, z1), P(s1, 0, z1), P(s0, 0, z1))
    T.quad(P(s0, 0, z0), P(s0, dp, z0), P(s0, dp, z1), P(s0, 0, z1))
    T.quad(P(s1, dp, z0), P(s1, 0, z0), P(s1, 0, z1), P(s1, dp, z1))
  }

  /**
   * Walls of a block: tan up to the floor level just over the street,
   * cream above, stepped every ~12 m along the slope; window bays per
   * storey where the wall is above ground and not hidden.
   */
  function walls(poly: P2[], eave: number, rows: number[], winH: number, bayW: number, opts: { tanMax?: number; hood?: number; skip?: (u: number, v: number) => boolean } = {}) {
    const n = poly.length
    for (let i = 0; i < n; i++) {
      const a = poly[i], b = poly[(i + 1) % n]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const nn = outN(a, b), d: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
      const at = (s: number): P2 => [a[0] + d[0] * s, a[1] + d[1] * s]
      const segs = Math.max(1, Math.round(L / 12))
      for (let k = 0; k < segs; k++) {
        const s0 = (L * k) / segs, s1 = (L * (k + 1)) / segs
        const m = at((s0 + s1) / 2), g = ground(m[0] + nn[0] * 2, m[1] + nn[1] * 2)
        let tan = LEVELS.find((l) => l >= g + 2.6) ?? LEVELS[2]
        tan = Math.min(tan, opts.tanMax ?? LEVELS[2], eave - 2)
        const p0 = at(s0), p1 = at(s1)
        T.quad([p0[0], p0[1], 0], [p1[0], p1[1], 0], [p1[0], p1[1], tan], [p0[0], p0[1], tan])
        S.quad([p0[0], p0[1], tan], [p1[0], p1[1], tan], [p1[0], p1[1], eave], [p0[0], p0[1], eave])
      }
      // windows
      const bays = Math.floor((L - 1.2) / bayW)
      if (bays < 1) continue
      const m0 = (L - bays * bayW) / 2
      for (let k = 0; k < bays; k++) {
        const sc = m0 + bayW * (k + 0.5)
        const c = at(sc), g = ground(c[0] + nn[0] * 2, c[1] + nn[1] * 2)
        if (opts.skip?.(c[0], c[1])) continue
        for (const z0 of rows) {
          const z1 = z0 + winH
          if (z0 < g + 0.5 || z1 > eave - 0.4) continue
          if (hidden(c[0] + nn[0] * 0.6, c[1] + nn[1] * 0.6, z1)) continue
          const pw = bayW * 0.62
          if (D) {
            const w = (pw - 0.4) / 2
            panel(a, b, sc - pw / 2, sc - pw / 2 + w, z0, z1)
            panel(a, b, sc + pw / 2 - w, sc + pw / 2, z0, z1)
            ledge(a, b, sc - pw / 2 - 0.15, sc + pw / 2 + 0.15, z0 - 0.22, z0, 0.14)
            if (opts.hood && z0 === opts.hood) ledge(a, b, sc - pw / 2 - 0.3, sc + pw / 2 + 0.3, z1 + 0.15, z1 + 0.5, 0.22)
          } else panel(a, b, sc - pw / 2, sc + pw / 2, z0, z1)
        }
      }
    }
  }

  // ------------------------------------------------------ main building
  // West block (the Van Ness Building) with its north and south pavilions.
  const WB: P2[] = [[-40, -33.2], [-10.8, -33.2], [-10.8, -40.3], [2.2, -40.3], [2.2, 40.6], [-10.8, 40.6], [-10.8, 32.3], [-40, 32.3]]
  // East wing, a C round the courtyard, with its central bay on Polk.
  const EW: P2[] = [[13.8, -40.2], [57.3, -40.2], [57.3, -13.5], [58.6, -13.5], [58.6, 14.4], [57.3, 14.4], [57.3, 40.7], [13.2, 40.7], [13.2, 39.5], [10.1, 39.5], [10.1, 26.9], [35.9, 26.9], [35.9, -26.4], [13.8, -26.4]]
  // The Van Ness wing, lower, with lower end pavilions.
  const VN_MID: P2[] = rect(-57.1, -39.9, -33.2, 32.3)
  const VN_N: P2[] = rect(-57.1, -39.9, 32.3, 40.4)
  const VN_S: P2[] = rect(-57.1, -39.9, -40.9, -33.2)

  occ.push(
    { u0: -40, u1: 2.2, v0: -33.2, v1: 32.3, top: ROOF }, { u0: -10.8, u1: 2.2, v0: -40.3, v1: 40.6, top: ROOF },
    { u0: 13.8, u1: 57.3, v0: -40.2, v1: -26.4, top: ROOF }, { u0: 35.9, u1: 57.3, v0: -26.4, v1: 26.9, top: ROOF },
    { u0: 10.1, u1: 57.3, v0: 26.9, v1: 40.7, top: ROOF }, { u0: 57.3, u1: 58.6, v0: -13.5, v1: 14.4, top: 27.4 },
    { u0: -57.1, u1: -39.9, v0: -33.2, v1: 32.3, top: 16.2 }, { u0: -57.1, u1: -39.9, v0: 32.3, v1: 40.4, top: 13.6 },
    { u0: -57.1, u1: -39.9, v0: -40.9, v1: -33.2, top: 13.6 },
    { u0: 2.2, u1: 12.6, v0: -6.6, v1: 6.4, top: 12.4 }, // courtyard annex
    { u0: 2.2, u1: 10.1, v0: 26.9, v1: 32.7, top: 21 }, { u0: 2.2, u1: 13.8, v0: -32.3, v1: -27.3, top: 21 }, // bridges
    { u0: 2.6, u1: 10.1, v0: 32.7, v1: 38.6, top: 10.6 }, // Bay Street canopy and tan block
    { u0: -16.9, u1: -10.8, v0: 32.3, v1: 35.9, top: 10.0 },
  )

  const rows4 = LEVELS.map((l) => l + 1.0)
  walls(WB, EAVE, rows4, 2.4, 5.2, { hood: rows4[1] })
  hipBand(WB, EAVE, ROOF, 0.9, 3.0)
  walls(EW, EAVE, rows4, 2.4, 5.2, { hood: rows4[1] })
  hipBand(EW, EAVE, ROOF, 0.9, 3.0)
  for (const poly of [WB, EW]) {
    band(T, poly, LEVELS[3] - 0.45, LEVELS[3] - 0.1, 0.14) // string course under the top storey
  }
  // Van Ness wing: tan storey, two cream storeys in the middle, one at the ends.
  walls(VN_MID, 16.2, [6.0, 9.9, 12.9], 2.3, 5.0)
  hipBand(VN_MID, 16.2, 17.7, 0.8, 2.6)
  for (const poly of [VN_N, VN_S]) {
    walls(poly, 13.6, [6.0, 9.9], 2.4, 5.0)
    hipBand(poly, 13.6, 15.3, 0.8, 2.2)
  }

  // Penthouse on the west block (lidar 28–29).
  box(S, -39.0, -31.0, -13, 13, ROOF, 28.4, F)
  band(T, rect(-39.0, -31.0, -13, 13), 27.8, 28.4, 0.3)

  // The courtyard annex with its tile roof (NAIP; lidar 14.5).
  {
    const A = rect(2.2, 12.6, -6.6, 6.4)
    walls(A, 12.4, [8.2], 2.4, 3.4, { tanMax: 9.3 })
    hipRoof(2.2, 12.6, -6.6, 6.4, 12.4, 14.8, 0.6)
  }
  // Low annex west of the north pavilion (lidar 10.3).
  box(T, -16.9, -10.9, 32.3, 35.9, 0, 10.0, F)

  // ------------------------------------------------- Polk Street roofline
  // The raised central bay with its hipped roof (lidar 28.5 → 31.6).
  {
    const P = rect(44, 58.6, -13.5, 14.4)
    walls(P, 27.4, [...rows4, 23.2], 2.4, 5.2, {
      skip: (u) => u < 57.0, // only the Polk face carries windows below the roof
    })
    hipRoof(44, 58.6, -13.5, 14.4, 27.4, 31.6, 0.8, K)
  }
  // The open loggia along Polk: posts and a hipped rafter roof.
  for (const [v0, v1] of [[-30, -13.5], [14.4, 26.2]] as P2[]) {
    const step = D ? 3.4 : 6.8
    const n = Math.max(2, Math.round((v1 - v0) / step))
    // chunky square piers, the outer row flush with the Polk wall (DSC04075)
    for (const u of [51.8, 56.9]) {
      for (let k = 0; k <= n; k++) {
        const v = v0 + 0.4 + ((v1 - v0 - 0.8) * k) / n
        box(S, u - 0.4, u + 0.4, v - 0.4, v + 0.4, ROOF, 26.0, null)
        box(T, u - 0.5, u + 0.5, v - 0.5, v + 0.5, 25.75, 26.0, null) // capital
      }
    }
    if (D) { // rails between the piers, and the rafter tails under the eave
      box(T, 56.85, 56.95, v0 + 0.4, v1 - 0.4, 24.6, 24.75)
      box(T, 51.75, 51.85, v0 + 0.4, v1 - 0.4, 24.6, 24.75)
      for (let v = v0 + 0.5; v < v1 - 0.3; v += 0.9) box(T, 57.3, 58.1, v - 0.09, v + 0.09, 25.82, 26.05)
    }
    hipRoof(50.9, 57.3, v0, v1, 26.3, 27.6, 1.0, K)
  }
  // The tower at the north-east corner, with tall arched openings.
  {
    const u0 = 52.3, u1 = 57.6, v0 = 29.6, v1 = 35.0, top = 28.4
    const tw = rect(u0, u1, v0, v1)
    S.loft([ring(tw, 0), ring(tw, top)])
    band(T, tw, top - 0.6, top, 0.3)
    F.cap(ring(tw, top), true)
    // two arched openings on the north, east and south faces above the roof
    const faces: [P2, P2][] = [[[u1, v0], [u1, v1]], [[u1, v1], [u0, v1]], [[u0, v0], [u1, v0]]]
    for (const [a, b] of faces) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (const s of [L * 0.3, L * 0.7]) panel(a, b, s - 0.65, s + 0.65, 24.0, 27.4, true)
    }
    band(T, tw, LEVELS[3] - 0.45, LEVELS[3] - 0.1, 0.18)
  }
  // The observatory dome on its square base.
  {
    const u0 = 46.0, u1 = 52.3, v0 = 27.0, v1 = 33.0, top = 27.0
    box(S, u0, u1, v0, v1, ROOF - 0.5, top, null)
    band(T, rect(u0, u1, v0, v1), top - 0.5, top, 0.25)
    F.cap(ring(rect(u0, u1, v0, v1), top), true)
    const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2, r = 2.95, z0 = 27.8
    const seg = D ? 20 : 14, lat = D ? 6 : 4
    const circ = (rr: number, z: number): V3[] => Array.from({ length: seg }, (_, k) => {
      const t = (2 * Math.PI * k) / seg
      return [cu + rr * Math.cos(t), cv + rr * Math.sin(t), z] as V3
    })
    S.loft([circ(r + 0.15, top), circ(r + 0.15, z0)])
    T.loft([circ(r + 0.15, z0), circ(r, z0)]) // a lip
    const rings: V3[][] = []
    for (let k = 0; k <= lat; k++) {
      const t = (Math.PI / 2) * (k / lat)
      rings.push(circ(Math.max(0.05, r * Math.cos(t)), z0 + r * Math.sin(t)))
    }
    T.loft(rings)
    T.cap(rings[lat], true)
    box(T, cu - 0.12, cu + 0.12, cv - 0.12, cv + 0.12, z0 + r - 0.05, z0 + r + 0.8)
  }

  // ------------------------------------------------------- the bridges
  /** One arcade wall between v0 and v1 (thickness), arches springing at zs. */
  function arcade(u0: number, u1: number, v0: number, v1: number, zb: number, zs: number, ztop: number, n: number, pier: number) {
    const span = (u1 - u0 - pier * (n + 1)) / n, r = span / 2
    const seg = D ? 10 : 6
    const zt = Math.max(ztop, zs + r)
    for (const [v, front] of [[v0, true], [v1, false]] as [number, boolean][]) {
      // face toward -v when front, +v when back
      const q = (a: V3, b: V3, c: V3, d: V3) => front ? S.quad(a, b, c, d) : S.quad(b, a, d, c)
      const t = (a: V3, b: V3, c: V3) => front ? S.tri(a, b, c) : S.tri(a, c, b)
      for (let k = 0; k <= n; k++) {
        const a = u0 + k * (pier + span)
        q([a, v, zb], [a + pier, v, zb], [a + pier, v, zs], [a, v, zs])
      }
      for (let k = 0; k < n; k++) {
        const a = u0 + pier + k * (pier + span), b = a + span, c = a + r
        const arc = Array.from({ length: seg + 1 }, (_, i) => {
          const th = Math.PI - (Math.PI * i) / seg
          return [c + r * Math.cos(th), v, zs + r * Math.sin(th)] as V3
        })
        const half = seg / 2
        for (let i = 0; i < half; i++) t([a, v, zt], arc[i], arc[i + 1])
        t([a, v, zt], arc[half], [c, v, zt])
        for (let i = half; i < seg; i++) t([b, v, zt], arc[i], arc[i + 1])
        t([b, v, zt], [c, v, zt], arc[half])
        // the tan archivolt round the arch, and the capitals
        for (let i = 0; i < seg; i++) {
          const th0 = Math.PI - (Math.PI * i) / seg, th1 = Math.PI - (Math.PI * (i + 1)) / seg, o = front ? -0.05 : 0.05
          const A = (rr: number, th: number): V3 => [c + rr * Math.cos(th), v + o, zs + rr * Math.sin(th)]
          const qq = (a1: V3, b1: V3, c1: V3, d1: V3) => front ? T.quad(a1, b1, c1, d1) : T.quad(b1, a1, d1, c1)
          qq(A(r, th0), A(r, th1), A(r + 0.4, th1), A(r + 0.4, th0))
        }
        // pier tops between arches above the spring line
        const pa = a - pier
        q([pa, v, zs], [a, v, zs], [a, v, zt], [pa, v, zt])
        if (k === n - 1) q([b, v, zs], [b + pier, v, zs], [b + pier, v, zt], [b, v, zt])
        // the arch's soffit and the piers' inner faces
        for (let i = 0; i < seg; i++) {
          const p0 = arc[i], p1 = arc[i + 1]
          S.quad([p0[0], v0, p0[2]], [p1[0], v0, p1[2]], [p1[0], v1, p1[2]], [p0[0], v1, p0[2]])
        }
        S.quad([a, v0, zb], [a, v1, zb], [a, v1, zs], [a, v0, zs])
        S.quad([b, v1, zb], [b, v0, zb], [b, v0, zs], [b, v1, zs])
      }
    }
    for (let k = 0; k <= n; k++) {
      const a = u0 + k * (pier + span)
      box(T, Math.max(u0 + 0.06, a - 0.12), Math.min(u1 - 0.06, a + pier + 0.12), v0 - 0.12, v1 + 0.12, zs - 0.35, zs)
    }
    // ends and top
    S.quad([u0, v1, zb], [u0, v0, zb], [u0, v0, zt], [u0, v1, zt])
    S.quad([u1, v0, zb], [u1, v1, zb], [u1, v1, zt], [u1, v0, zt])
  }
  /** A bridge: gated passage on piers, deck, two arcades, entablature, pergola. */
  function bridge(u0: number, u1: number, v0: number, v1: number, deck: number, outerAt: 'v0' | 'v1') {
    const n = 3, pier = (u1 - u0) > 10 ? 0.75 : 0.5
    // passage piers (the outer face's piers carry the gates)
    const span = (u1 - u0 - pier * (n + 1)) / n
    for (let k = 0; k <= n; k++) {
      const a = u0 + k * (pier + span)
      for (const [va, vb] of [[v0, v0 + 0.9], [v1 - 0.9, v1]] as P2[]) box(T, a, a + pier, va, vb, 0, deck, null)
    }
    // gates in the outer face
    const vo = outerAt === 'v0' ? v0 + 0.45 : v1 - 0.45
    for (let k = 0; k < n; k++) {
      const a = u0 + pier + k * (pier + span)
      box(F, a, a + span, vo - 0.05, vo + 0.05, 0, deck - 1.2, null)
    }
    // deck
    box(T, u0, u1, v0, v1, deck, deck + 0.7)
    // the arcades
    const zb = deck + 0.7, zs = zb + 2.5, zt = zs + span / 2 + 0.45
    arcade(u0, u1, v0, v0 + 0.6, zb, zs, zt, n, pier)
    arcade(u0, u1, v1 - 0.6, v1, zb, zs, zt, n, pier)
    if (D) for (const vv of [v0 + 0.3, v1 - 0.3]) for (let k = 0; k < n; k++) { // railings in the arch openings
      const a = u0 + pier + k * (pier + span)
      box(T, a - 0.05, a + span + 0.05, vv - 0.05, vv + 0.05, zb + 1.0, zb + 1.12)
    }
    // entablature on each arcade
    for (const [va, vb] of [[v0 - 0.15, v0 + 0.75], [v1 - 0.75, v1 + 0.15]] as P2[]) {
      box(S, u0 + 0.05, u1 - 0.05, va, vb, zt, zt + 1.1)
      box(T, u0 + 0.05, u1 - 0.05, va - 0.1, vb + 0.1, zt + 1.1, zt + 1.4)
    }
    // pergola: posts on the entablatures and beams across
    const zp = zt + 1.4, zp1 = 22.5
    const np = D ? 7 : 4
    for (let k = 0; k < np; k++) {
      const u = u0 + 0.25 + ((u1 - u0 - 0.5) * k) / (np - 1)
      for (const vv of [v0 + 0.3, v1 - 0.3]) box(S, u - 0.18, u + 0.18, vv - 0.18, vv + 0.18, zp, zp1 - 0.35, null)
      box(S, u - 0.14, u + 0.14, v0, v1, zp1 - 0.35, zp1)
    }
    for (const vv of [v0 + 0.3, v1 - 0.3]) box(S, u0, u1, vv - 0.15, vv + 0.15, zp1 - 0.6, zp1 - 0.35)
    // the lattice: slats along the bridge over the beams
    const ns = D ? 9 : 3
    for (let k = 0; k < ns; k++) {
      const vv = v0 + 0.8 + ((v1 - v0 - 1.6) * k) / (ns - 1)
      box(S, u0, u1, vv - 0.07, vv + 0.07, zp1, zp1 + 0.14)
    }
  }
  bridge(2.2, 13.8, -32.3, -27.3, 13.4, 'v0') // Francisco Street
  bridge(2.2, 10.1, 26.9, 32.7, 12.6, 'v1') // Bay Street

  // Bay Street entrance: low tan block with its arched window, a canopy, doors.
  {
    box(T, 2.6, 5.4, 32.7, 38.6, 0, 9.9, F)
    panel([5.4, 38.6], [2.6, 38.6], 0.6, 2.2, 5.6, 8.9, true)
    box(S, 2.6, 10.1, 32.7, 38.6, 9.9, 10.5)
    panel([10.1, 32.7], [2.6, 32.7], 1.2, 4.2, 4.9, 8.3) // the doors, under the canopy
    T.quad([10.1, 32.7, 0], [2.6, 32.7, 0], [2.6, 32.7, 9.9], [10.1, 32.7, 9.9]) // back wall
  }
  // Francisco Street entrance doors behind the gates (courtyard side), none modelled: open passage.

  // ------------------------------------------------------- gymnasium
  {
    const gu0 = -56.3, gu1 = -36.7, gv0 = 62.7, gv1 = 88.4, ge = 15.0
    const GY = rect(gu0, gu1, gv0, gv1)
    // walls: tan base, cream above
    const n = GY.length
    for (let i = 0; i < n; i++) {
      const a = GY[i], b = GY[(i + 1) % n]
      const nn = outN(a, b)
      const g = ground((a[0] + b[0]) / 2 + nn[0] * 2, (a[1] + b[1]) / 2 + nn[1] * 2)
      const tan = g + 1.8
      T.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], tan], [a[0], a[1], tan])
      S.quad([a[0], a[1], tan], [b[0], b[1], tan], [b[0], b[1], ge], [a[0], a[1], ge])
      // pilastered bays with a window each under the cornice
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), bays = Math.round(L / 6.4)
      const d: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
      const bw = L / bays
      for (let k = 0; k <= bays; k++) {
        const s = k * bw, w = k === 0 || k === bays ? 1.3 : 0.9
        const s0 = Math.max(0, s - w / 2), s1 = Math.min(L, s + w / 2)
        const P = (t: number, o: number, z: number): V3 => [a[0] + d[0] * t + nn[0] * o, a[1] + d[1] * t + nn[1] * o, z]
        const z0 = tan, z1 = ge - 0.9
        S.quad(P(s0, 0.3, z0), P(s1, 0.3, z0), P(s1, 0.3, z1), P(s0, 0.3, z1))
        S.quad(P(s0, 0, z0), P(s0, 0.3, z0), P(s0, 0.3, z1), P(s0, 0, z1))
        S.quad(P(s1, 0.3, z0), P(s1, 0, z0), P(s1, 0, z1), P(s1, 0.3, z1))
        S.quad(P(s0, 0.3, z1), P(s1, 0.3, z1), P(s1, 0, z1), P(s0, 0, z1))
      }
      for (let k = 0; k < bays; k++) {
        const sc = (k + 0.5) * bw
        const c = [a[0] + d[0] * sc, a[1] + d[1] * sc]
        if (c[0] > gu1 - 0.1 && c[1] < 78.9) continue // the east face behind the low wing
        const ww = Math.min(3.6, bw - 2.2)
        if (D) {
          const w = (ww - 0.3) / 3
          for (let j = 0; j < 3; j++) panel(a, b, sc - ww / 2 + j * (w + 0.15), sc - ww / 2 + j * (w + 0.15) + w, ge - 4.6, ge - 1.6)
        } else panel(a, b, sc - ww / 2, sc + ww / 2, ge - 4.6, ge - 1.6)
      }
    }
    band(T, GY, ge - 0.9, ge - 0.5, 0.45)
    hipRoof(gu0, gu1, gv0, gv1, ge, 18.6, 0.5)

    // the low east wing (lidar eave 11.6, ridge 14.0), arched windows on Bay
    const W = rect(-36.7, -5.7, 64.2, 78.8), we = 11.6
    for (let i = 0; i < 4; i++) {
      const a = W[i], b = W[(i + 1) % 4]
      if (i === 3) continue // its west side is the gym's wall
      const nn = outN(a, b)
      const g = ground((a[0] + b[0]) / 2 + nn[0] * 2, (a[1] + b[1]) / 2 + nn[1] * 2)
      const tan = (i === 2 ? 4.2 : g) + 1.8
      T.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], tan], [a[0], a[1], tan])
      S.quad([a[0], a[1], tan], [b[0], b[1], tan], [b[0], b[1], we], [a[0], a[1], we])
      if (i === 0) {
        const L = 31, nw = 5
        for (let k = 0; k < nw; k++) {
          const sc = (L * (k + 0.5)) / nw
          panel(a, b, sc - 1.0, sc + 1.0, g + 2.6, g + 6.6, true)
        }
      }
    }
    hipRoof(-36.7, -5.7, 64.2, 78.8, we, 14.0, 0.6)
  }

  // ------------------------------------------------------- grandstand
  {
    const u0 = -25.2, u1 = 24.5, vb = 78.8, vf = 89.5, steps = D ? 10 : 8, top = 5.6, front = 0.6
    for (let k = 0; k < steps; k++) {
      const va = vb + ((vf - vb) * k) / steps, vz = vb + ((vf - vb) * (k + 1)) / steps
      const z = top - ((top - front) * k) / steps, zn = top - ((top - front) * (k + 1)) / steps
      F.quad([u0, va, z], [u1, va, z], [u1, vz, z], [u0, vz, z]) // tread (up)
      S.quad([u0, vz, zn], [u1, vz, zn], [u1, vz, z], [u0, vz, z]) // riser facing the field
      // the risers' ends
      S.quad([u0, vz, 0], [u0, va, 0], [u0, va, z], [u0, vz, z])
      S.quad([u1, va, 0], [u1, vz, 0], [u1, vz, z], [u1, va, z])
    }
    S.quad([u0, vf, 0], [u1, vf, 0], [u1, vf, front], [u0, vf, front]) // front kerb
    // back wall to the lot, east of the gym's low wing (which backs the rest)
    const ub = -5.7
    S.quad([u1, vb, 0], [ub, vb, 0], [ub, vb, top], [u1, vb, top])
  }

  // Lowest point at y = 0 by construction.
  return { S, T, R, K, G, F }
}

async function write(D: boolean) {
  const { S, T, R, K, G, F } = build(D)
  const parts = [
    { part: S, material: PALETTE.stone },
    { part: T, material: finish('galileo-tan', 0xd8b89c) },
    { part: R, material: PALETTE.terracotta },
    { part: K, material: finish('galileo-slate', 0x86776f) },
    { part: G, material: PALETTE.window },
    { part: F, material: PALETTE.roof },
  ]
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  const cap = D ? 40000 : 6500
  if (triangles > cap) throw new Error(`Triangle budget exceeded: ${triangles} > ${cap}`)
  const glb = writeGlb('Galileo High School', parts, {
    license: 'CC0-1.0', bearing: BEARING, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: 31.7,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    replaces: ['relation/1361062', 'way/32839512', 'way/1457040875'],
  })
  const max = D ? 1_500_000 : 256_000
  if (glb.length > max) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/sf-galileo-high-school${D ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

await write(false)
await write(true)
