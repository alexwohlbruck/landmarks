/**
 * Deichtorhallen, north hall (Halle für aktuelle Kunst / "Internationale
 * Kunst"), Deichtorstraße 1, Hamburg-Altstadt: the larger of the two
 * former wholesale market halls of 1911-14 (Bauabteilung der Baudeputation
 * Hamburg, Albert Erbe and Fritz Schumacher's office), steel frame with
 * brick fronts, an exhibition hall since 1989: original procedural
 * geometry, CC0-1.0.
 * bun generators/hamburg-deichtorhallen-nord.ts
 * Writes models/hamburg-deichtorhallen-nord.glb (Low) and
 * models/hamburg-deichtorhallen-nord.detail.glb (High).
 * Also exports the small geometry kit (poly, box, extrude, wall faces,
 * arches, hip roofs) that generators/hamburg-deichtorhallen-sued.ts uses,
 * so this file must be merged first.
 *
 * Model frame: x across the hall (x+ = east-south-east, the railway side),
 * y along it (y+ = north-north-east, the Deichtorplatz/Klosterwall end,
 * y- = the south gable with the DEICHTORHALLEN sign, facing the south
 * hall), z up, metres; catalog bearing 4.95 (the long walls of the OSM
 * outline run at 4.95 / 184.95 deg). Origin = the area centroid of the OSM
 * outline way/23191265, 10.0067606 E, 53.5472563 N.
 *
 * What makes it the north Deichtorhalle, and how each is drawn
 * 1. A long (83.5 x 53.3 m) market hall: a high nave under a pale
 *    sage-green (weathered copper) roof with a bell-cast foot, low brick
 *    aisles either side under brown copper roofs.
 * 2. The two end gables: brick, bell-cast (curved) at the shoulders, white
 *    coping, white corner piers, and a huge segmental-arched window of dark
 *    steel mullions filling the gable over a white cornice; a white-framed
 *    entrance bay with four round-headed lights below.
 * 3. Two transverse gabled pavilions on each long side, brick fronts with
 *    the same bell-cast gable, a segmental arched window, white pilasters
 *    and a green door.
 * 4. Glazing: the steep bell-cast foot of the nave roof is glazed in long
 *    bands (OSM's 2.7 m skillion strips; teal in the orthophoto), and the
 *    aisle roofs carry rows of ridge skylights.
 * 5. A short brown ventilator box with a hipped top at mid-ridge.
 * Detail model adds: white frames round every aisle window, every mullion
 *   and two transoms in the arched windows, white voussoir blocks at the
 *   arch shoulders, door canopies, the brick plinth, eaves cornice blocks,
 *   pilaster capitals, louvre bands on the ventilator, skylight ridges.
 * Left out: the lettering DEICHTORHALLEN / INTERNATIONALE KUNST (not a
 *   famous sign in the STYLE.md sense), the exhibition banners, the steel
 *   entrance canopy on posts at the south-west corner (a later addition, a
 *   thin slab), the standing seams of the copper roofs.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: outline way/23191265 and its
 *   building:part ways 800391427 (whole, 12 m), 800391432 (nave, 20 m,
 *   gabled), 800391428/429 (2.7 m skillion strips each side of the nave),
 *   800391430/431 (transverse bays, 12 m). Plan from these.
 * - LGV Hamburg orthophoto 2024 (DOP Zeitreihe belaubt, 20 cm), Freie und
 *   Hansestadt Hamburg, Landesbetrieb Geoinformation und Vermessung (LGV),
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0),
 *   https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt : roof colours
 *   (sage-green nave, brown aisles and pavilions), the glazed bands at the
 *   foot of the nave roof, the skylight groups, the ventilator (about 18 x
 *   3 m, at mid-length), the transverse pavilions (about 12 m wide, about
 *   18-20 m in from each end; OSM has them 16.5 m from the south and 21 m
 *   from the north, the orthophoto about 18 and 20 m; centres here at
 *   y -24.4 and +21.2, between the two). The LGV LoD2-DE service
 *   (api.hamburg.de/datasets/v1/lod2_hamburg, same licence) timed out on
 *   every request during this build, so no LoD2 height was used.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "DTH Nordhalle", Deichtorhallen Hamburg GmbH, CC BY-SA 3.0 (south gable,
 *     frontal: the gable profile and the arch)
 *     https://commons.wikimedia.org/wiki/File:DTH_Nordhalle.jpg
 *   "Deichtorhallen (Hamburg-Altstadt).Internationale Kunst.1.ajb",
 *     Ajepbah, CC BY-SA 3.0 de (south gable, telephoto: mullions, voussoirs)
 *     https://commons.wikimedia.org/wiki/File:Deichtorhallen_(Hamburg-Altstadt).Internationale_Kunst.1.ajb.jpg
 *   "Hh-deichtorhalle-nord", Staro1, CC BY-SA 3.0 (west side and south
 *     gable: pavilions, ventilator, roof glazing)
 *     https://commons.wikimedia.org/wiki/File:Hh-deichtorhalle-nord.jpg
 *   "20230317 Deichtorhallen", Flocci Nivis, CC BY 4.0 (west side frontal)
 *     https://commons.wikimedia.org/wiki/File:20230317_Deichtorhallen.jpg
 *   "Deichtorhallen Hamburg-9112", Raimond Spekking, CC BY-SA 4.0 (from
 *     above, south-west: roofs, skylights, colours, 2025)
 *     https://commons.wikimedia.org/wiki/File:Deichtorhallen_Hamburg-9112.jpg
 *   "Hamburg-Altstadt - Deichtorhallen - 20170820093215", A. Darius,
 *     CC BY-SA 4.0 and "Hamburg HafenCity Deichtorhallen 14", J.-H. Janssen,
 *     CC BY-SA 4.0 (south gable and the west aisle end)
 *     https://commons.wikimedia.org/wiki/File:Hamburg-Altstadt_-_Deichtorhallen_-_20170820093215.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_HafenCity_Deichtorhallen_14.jpg
 * - Look-only: "Hamburg-20110317-0051-Deichtor" (GFDL 1.2), not relied on.
 *
 * Measured / published / estimated
 * - Plan: OSM (above), checked on the orthophoto. Outline x +-26.65,
 *   y +-41.7; nave x +-13.7, the glazed foot to +-16.4; aisles to +-26.65.
 * - Heights (all above the facade datum LIFT, below; add 1.0 m for
 *   heights above y = 0): estimated from "DTH Nordhalle" (frontal, scale from the
 *   32.8 m gable width): apex 19.0 (OSM 20), arch springing 5.2 and crown
 *   15.1 (half-width 11.75), corner piers 7.8, bell-cast foot to 11.4 at
 *   x 13.0, roof pitch 30 deg; aisle eaves 6.6 and aisle roof 7.9 at the
 *   nave (20230317 photo, warped); pavilion eaves 6.6, apex 11.2 (OSM 12;
 *   lowered so their ridges die into the glazed foot of the nave roof, as
 *   in the Spekking photo), pavilion arch 4.85 to 10.0, 7.8 m wide;
 *   ventilator 2.4 m over the ridge (Hh-deichtorhalle-nord). Aisle
 *   skylights: five groups of three ridge lights a side, 6.4 x 1.9 m,
 *   2.25 m apart (orthophoto, Spekking photo).
 * - Datum: the map's terrain (Mapterhorn) rises 0.3 to 3.2 m across the
 *   footprint, highest at the middle of the east (railway) side; the real
 *   forecourt is flat. Facades are drawn on a datum LIFT = 1.0 m above the
 *   lowest terrain point, with plain brick down to y = 0; the west side and
 *   both gables stand within about 1 m of that datum, the east wall sinks
 *   up to about 2 m into the terrain hump. Elevation 0.
 * - Colours from the daylight photos: red-brown brick, white coping,
 *   cornices and pilasters, sage-green nave roof, brown copper aisle and
 *   pavilion roofs and ventilator, dark steel mullions. The doors are dark
 *   green in reality; they are drawn in the brown copper material (six
 *   material cap).
 * - Unphotographed: the north gable and the east (railway) side; both are
 *   drawn like the south gable and the west side (the orthophoto shows the
 *   same roof plan on both sides).
 * - Night: the arched gable windows, the aisle windows and the pavilion
 *   windows are `window` (lit exhibition halls); the roof glazing and
 *   skylights are `glass` and stay dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type XY = [number, number]
/** Stand-off of everything set on a surface, against z-fighting. */
export const D = 0.06

// ===== The kit (shared with hamburg-deichtorhallen-sued) ===================
/** A planar convex polygon, wound to face `out`. */
export function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-9) part.tri(a, b, c)
  }
}

/** An axis-aligned box; `skip` lists faces to leave out (-x +x -y +y -z +z). */
export function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '-z') {
  const has = (f: string) => !skip.split(' ').includes(f)
  if (has('-x')) poly(part, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (has('+x')) poly(part, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
  if (has('-y')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (has('+y')) poly(part, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (has('-z')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (has('+z')) poly(part, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
}

/** The whole section from a half profile [u, z] that starts at (half, 0) and ends at the apex (0, top). */
export function mirrorProfile(half: XY[]): XY[] {
  const right = half.filter(([u]) => u > 1e-6)
  return [...half, ...[...right].reverse().map(([u, z]): XY => [-u, z])]
}

/**
 * A section extruded along x or y from a0 to a1, centred on c in the other
 * axis. Vertical segments go to `wall`, sloped ones to `roof`, the end
 * faces (gables) to `cap` (default `wall`). The profile must be convex and
 * run counter-clockwise from the bottom right (as mirrorProfile returns it);
 * the bottom is left open (it stands on the ground).
 */
export function extrude(
  prof: XY[], axis: 'x' | 'y', c: number, a0: number, a1: number,
  wall: Part, roof: Part, opts: { caps?: [boolean, boolean]; cap?: Part; roofOnly?: boolean } = {},
) {
  const P = (u: number, z: number, a: number): V3 => (axis === 'x' ? [a, c + u, z] : [c + u, a, z])
  const N = (nu: number, nz: number): V3 => (axis === 'x' ? [0, nu, nz] : [nu, 0, nz])
  for (let i = 0; i < prof.length - 1; i++) {
    const [u0, z0] = prof[i], [u1, z1] = prof[i + 1]
    const vertical = Math.abs(u1 - u0) < 1e-6
    if (vertical && opts.roofOnly) continue
    const part = vertical ? wall : roof
    poly(part, [P(u0, z0, a0), P(u1, z1, a0), P(u1, z1, a1), P(u0, z0, a1)], N(z1 - z0, -(u1 - u0)))
  }
  const [c0, c1] = opts.caps ?? [true, true]
  const cap = opts.cap ?? wall
  const ax: V3 = axis === 'x' ? [1, 0, 0] : [0, 1, 0]
  if (c0) poly(cap, prof.map(([u, z]) => P(u, z, a0)), [-ax[0], -ax[1], 0])
  if (c1) poly(cap, prof.map(([u, z]) => P(u, z, a1)), ax)
}

/**
 * A vertical wall plane, for things set on it. `side` is its outward
 * direction; s is the world coordinate along the wall (y for an x wall, x
 * for a y wall), h the height, d the distance out from the wall.
 */
export function wallFace(side: 'x-' | 'x+' | 'y-' | 'y+', at: number) {
  const sg = side[1] === '+' ? 1 : -1
  const P = (s: number, h: number, d = D): V3 => (side[0] === 'x' ? [at + sg * d, s, h] : [s, at + sg * d, h])
  const N: V3 = side[0] === 'x' ? [sg, 0, 0] : [0, sg, 0]
  const rect = (part: Part, s0: number, s1: number, h0: number, h1: number, d = D) =>
    poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], N)
  const shape = (part: Part, pts: XY[], d = D) => poly(part, pts.map(([s, h]) => P(s, h, d)), N)
  /** A proud block from the wall out to d. */
  const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, skip = '-z') => {
    const a = P(s0, h0, 0), b = P(s1, h1, d)
    const sk = skip + (side[0] === 'x' ? (sg > 0 ? ' -x' : ' +x') : (sg > 0 ? ' -y' : ' +y'))
    box(part, Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1]), h0, h1, sk)
  }
  return { P, N, rect, shape, block, side, at }
}
export type WallFace = ReturnType<typeof wallFace>

/** Points of a segmental arch head from the right springing to the left, over centre sc. */
export function arcPts(sc: number, half: number, spring: number, crown: number, n: number): XY[] {
  const rise = crown - spring, R = (half * half + rise * rise) / (2 * rise), cz = crown - R
  const a0 = Math.asin(Math.min(1, half / R))
  const out: XY[] = []
  for (let i = 0; i <= n; i++) {
    const a = a0 - (2 * a0 * i) / n
    out.push([sc + R * Math.sin(a), cz + R * Math.cos(a)])
  }
  return out
}
/** Height of that arch's intrados at s (spring where outside it). */
export function arcZ(s: number, sc: number, half: number, spring: number, crown: number) {
  const rise = crown - spring, R = (half * half + rise * rise) / (2 * rise), cz = crown - R
  const dx = s - sc
  return Math.abs(dx) >= half ? spring : cz + Math.sqrt(R * R - dx * dx)
}

/** A hipped roof over x0..x1 x y0..y1 from eave height z0 to a ridge at z1, hips inset by `hip`. */
export function hipRoof(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, alongX = true, hip?: number) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  if (alongX) {
    const h = hip ?? (y1 - y0) / 2, r0 = Math.min(x0 + h, cx), r1 = Math.max(x1 - h, cx)
    poly(part, [[x0, y0, z0], [x1, y0, z0], [r1, cy, z1], [r0, cy, z1]], [0, -1, 1])
    poly(part, [[x0, y1, z0], [x1, y1, z0], [r1, cy, z1], [r0, cy, z1]], [0, 1, 1])
    poly(part, [[x0, y0, z0], [x0, y1, z0], [r0, cy, z1]], [-1, 0, 1])
    poly(part, [[x1, y0, z0], [x1, y1, z0], [r1, cy, z1]], [1, 0, 1])
  } else {
    const h = hip ?? (x1 - x0) / 2, r0 = Math.min(y0 + h, cy), r1 = Math.max(y1 - h, cy)
    poly(part, [[x0, y0, z0], [x0, y1, z0], [cx, r1, z1], [cx, r0, z1]], [-1, 0, 1])
    poly(part, [[x1, y0, z0], [x1, y1, z0], [cx, r1, z1], [cx, r0, z1]], [1, 0, 1])
    poly(part, [[x0, y0, z0], [x1, y0, z0], [cx, r0, z1]], [0, -1, 1])
    poly(part, [[x0, y1, z0], [x1, y1, z0], [cx, r1, z1]], [0, 1, 1])
  }
}

/** A glass ridge skylight on a roof plane z(x, y), ridge along x, base buried 0.1. */
export function prism(part: Part, x0: number, x1: number, yc: number, w: number, h: number, zf: (x: number, y: number) => number) {
  const b = (x: number, y: number): V3 => [x, y, zf(x, y) - 0.1]
  const r = (x: number): V3 => [x, yc, zf(x, yc) + h]
  const [ya, yb] = [yc - w / 2, yc + w / 2]
  poly(part, [b(x0, ya), b(x1, ya), r(x1), r(x0)], [0, -1, 1])
  poly(part, [b(x0, yb), b(x1, yb), r(x1), r(x0)], [0, 1, 1])
  poly(part, [b(x0, ya), b(x0, yb), r(x0)], [-1, 0, 0])
  poly(part, [b(x1, ya), b(x1, yb), r(x1)], [1, 0, 0])
}

/** White coping bands along a gable's sloped edges, drawn on the gable face. */
export function coping(f: WallFace, part: Part, prof: XY[], c: number, w: number, d = D) {
  for (let i = 0; i < prof.length - 1; i++) {
    const [u0, z0] = prof[i], [u1, z1] = prof[i + 1]
    if (Math.abs(u1 - u0) < 1e-6) continue
    const L = Math.hypot(u1 - u0, z1 - z0), nu = -(z1 - z0) / L, nz = (u1 - u0) / L // inward
    f.shape(part, [[c + u0, z0], [c + u1, z1], [c + u1 + nu * w, z1 + nz * w], [c + u0 + nu * w, z0 + nz * w]], d)
  }
}

/** Translate everything a part holds by (dx, dy) in the map frame. */
export function shift(part: Part, dx: number, dy: number) {
  for (let i = 0; i < part.pos.length; i += 3) {
    part.pos[i] += dx
    part.pos[i + 2] -= dy
  }
}

// ===== North hall dimensions (see header) ==================================
const L = 1.0 // facade datum above the lowest terrain point
const XO = 26.65, YO = 41.7 // outline
const XN = 16.4 // nave incl. its glazed bell-cast foot
const APEX = 19.0, FOOT = 7.8
const AISLE_EAVE = 6.6, AISLE_TOP = 7.9
const BAYS = [-24.4, 21.2], BAY_HALF = 5.95, BAY_FRONT = 26.95, BAY_IN = 12.0
const BAY_APEX = 11.2
const ARCH = { half: 11.75, spring: 5.2, crown: 15.1 }

const z = (h: number) => h + L
const lift = (p: XY[]): XY[] => p.map(([u, h]) => [u, h === 0 ? 0 : h + L])
/** The nave section: walls to the corner piers, bell-cast foot, 30 deg roof. */
const NAVE_HALF: XY[] = [[XN, 0], [XN, FOOT], [16.1, 9.0], [15.4, 10.0], [14.3, 10.8], [13.0, 11.4], [0, APEX]]
const NAVE = lift(mirrorProfile(NAVE_HALF))
const BAY_HALF_PROF: XY[] = [[BAY_HALF, 0], [BAY_HALF, AISLE_EAVE], [5.8, 7.5], [5.4, 8.4], [4.8, 9.1], [4.1, 9.5], [0, BAY_APEX]]
const BAY = lift(mirrorProfile(BAY_HALF_PROF))
/** Main roof height at |x| on the 30 deg part. */
const naveZ = (x: number) => z(APEX - ((APEX - 11.4) * Math.abs(x)) / 13.0)
const aisleZ = (x: number) => z(AISLE_EAVE + ((AISLE_TOP - AISLE_EAVE) * (XO - Math.abs(x))) / (XO - XN))

function build(detail: boolean) {
  const brick = new Part(), trim = new Part(), green = new Part(), copper = new Part(), win = new Part(), glass = new Part()

  // ----- the nave -------------------------------------------------------------
  extrude(NAVE, 'y', 0, -YO, YO, brick, green)
  // The glazed bell-cast foot: glass bands on its three upper facets, in
  // runs between the pavilions (the steep bottom facet stays roof).
  const footRuns: [number, number][] = [[-40.6, -31.0], [-17.8, 14.6], [27.8, 40.6]]
  for (const sx of [-1, 1]) {
    for (let k = 2; k < 5; k++) {
      const [u0, h0] = NAVE_HALF[k], [u1, h1] = NAVE_HALF[k + 1]
      const Lg = Math.hypot(u1 - u0, h1 - h0), nu = (h1 - h0) / Lg, nz = -(u1 - u0) / Lg
      const off = 0.07
      for (const [a, b] of footRuns) {
        const step = 5.4, n = Math.max(1, Math.round((b - a) / step)), len = (b - a) / n
        for (let i = 0; i < n; i++) {
          const ya = a + i * len + 0.3, yb = a + (i + 1) * len - 0.3
          const p = (u: number, h: number, y: number): V3 => [sx * (u + nu * off), y, z(h) + nz * off]
          poly(glass, [p(u0, h0, ya), p(u1, h1, ya), p(u1, h1, yb), p(u0, h0, yb)], [sx * nu, 0, nz])
        }
      }
    }
  }

  // ----- the aisles, cut round the pavilions ------------------------------------
  const AISLE: XY[] = [[0, 0], [XO - XN, 0], [XO - XN, z(AISLE_EAVE)], [0, z(AISLE_TOP)]]
  const spans: [number, number][] = []
  {
    const cuts = BAYS.map((b) => [b - BAY_HALF, b + BAY_HALF]).sort((p, q) => p[0] - q[0])
    let y = -YO
    for (const [a, b] of cuts) { spans.push([y, a]); y = b }
    spans.push([y, YO])
  }
  for (const sx of [-1, 1]) {
    for (const [a, b] of spans) {
      // profile in u = x measured outward from the nave wall
      const prof: XY[] = AISLE.map(([u, h]): XY => [u, h])
      const P = (u: number, h: number, y: number): V3 => [sx * (XN + u), y, h]
      // walls / roof
      poly(brick, [P(prof[1][0], 0, a), P(prof[1][0], 0, b), P(prof[2][0], prof[2][1], b), P(prof[2][0], prof[2][1], a)], [sx, 0, 0])
      poly(copper, [P(prof[2][0], prof[2][1], a), P(prof[2][0], prof[2][1], b), P(prof[3][0], prof[3][1], b), P(prof[3][0], prof[3][1], a)], [sx * 0.13, 0, 1])
      // end walls (the outer ends are the facade, the inner ends meet a pavilion)
      for (const [y, s] of [[a, -1], [b, 1]] as [number, number][]) poly(brick, prof.map(([u, h]) => P(u, h, y)), [0, s, 0])
    }
  }
  // Aisle skylights: groups of three ridge lights across the aisle roof.
  const skyGroups = [-36.5, -11.6, -2.0, 7.6, 34.0]
  for (const sx of [-1, 1]) {
    for (const g of skyGroups) {
      for (const dy of [-2.25, 0, 2.25]) {
        const x0 = sx > 0 ? 18.2 : -24.6, x1 = sx > 0 ? 24.6 : -18.2
        prism(glass, x0, x1, g + dy, 1.9, 0.6, (x) => aisleZ(x))
        if (detail) prism(copper, x0 - 0.05, x1 + 0.05, g + dy, 0.16, 0.62, (x) => aisleZ(x))
      }
    }
  }

  // ----- the transverse pavilions -------------------------------------------------
  for (const yc of BAYS) {
    for (const sx of [-1, 1]) {
      const xa = sx * BAY_IN, xb = sx * BAY_FRONT
      extrude(BAY, 'x', yc, Math.min(xa, xb), Math.max(xa, xb), brick, copper, { caps: sx > 0 ? [true, true] : [true, true] })
      const f = wallFace(sx > 0 ? 'x+' : 'x-', xb)
      const S = (u: number) => yc + u // along the front (y), mirrored the same both sides
      // white pilasters at the corners, white coping, cornice
      for (const u of [-1, 1]) f.block(trim, S(u * (BAY_HALF - 0.45)) - 0.45, S(u * (BAY_HALF - 0.45)) + 0.45, 0, z(AISLE_EAVE + 0.6), 0.2)
      coping(f, trim, BAY, yc, 0.4)
      f.block(trim, S(-BAY_HALF + 0.45), S(BAY_HALF - 0.45), z(4.5), z(4.85), 0.16)
      // arched window over the cornice, door below
      const arch = arcPts(yc, 3.9, z(4.85), z(10.0), detail ? 12 : 8)
      f.shape(win, [[yc - 3.9, z(4.85)], [yc + 3.9, z(4.85)], ...arch.slice(1, -1)].map(([s, h]): XY => [s, h]))
      f.rect(copper, yc - 1.7, yc + 1.7, z(0), z(4.1))
      if (!detail) for (const u of [-3.6, 3.6]) f.rect(win, S(u) - 0.8, S(u) + 0.8, z(1.0), z(4.1))
      if (detail) {
        // mullions in the arch, frames, canopy over the door, pilaster caps
        for (let k = -3; k <= 3; k++) {
          const s = yc + k * 1.1, top = arcZ(s, yc, 3.9, z(4.85), z(10.0)) - 0.05
          if (top > z(5.1)) f.rect(copper, s - 0.07, s + 0.07, z(4.85), top, 2 * D)
        }
        f.rect(copper, yc - 3.85, yc + 3.85, z(7.6), z(7.75), 2 * D)
        for (const u of [-3.6, 3.6]) f.rect(trim, S(u) - 0.95, S(u) + 0.95, z(0.85), z(4.25))
        for (const u of [-3.6, 3.6]) f.rect(win, S(u) - 0.8, S(u) + 0.8, z(1.0), z(4.1), 2 * D)
        f.block(copper, yc - 2.2, yc + 2.2, z(4.15), z(4.4), 1.0)
        for (const u of [-1, 1]) f.block(trim, S(u * (BAY_HALF - 0.6)) - 0.6, S(u * (BAY_HALF - 0.6)) + 0.6, z(AISLE_EAVE + 0.6), z(AISLE_EAVE + 0.9), 0.3)
        // voussoir blocks at the arch shoulders
        for (const u of [-1, 1]) f.shape(trim, [[yc + u * 3.0, z(9.55)], [yc + u * 3.9, z(8.1)], [yc + u * 4.55, z(8.5)], [yc + u * 3.45, z(10.2)]].map(([s, h]): XY => [s, h]), 2 * D)
      }
    }
  }

  // ----- the end gables -------------------------------------------------------------
  for (const sy of [-1, 1]) {
    const f = wallFace(sy > 0 ? 'y+' : 'y-', sy * YO)
    // corner piers with capitals, white coping
    for (const u of [-1, 1]) {
      f.block(trim, u * XN - 0.55, u * XN + 0.55, 0, z(FOOT), 0.22)
      f.block(trim, u * XN - 0.75, u * XN + 0.75, z(FOOT - 0.5), z(FOOT), 0.34)
    }
    coping(f, trim, NAVE, 0, 0.55)
    // cornice under the arch
    f.block(trim, -XN + 0.6, XN - 0.6, z(ARCH.spring - 0.4), z(ARCH.spring), 0.18)
    // the great arched window
    const A = arcPts(0, ARCH.half, z(ARCH.spring), z(ARCH.crown), detail ? 20 : 14)
    f.shape(win, [[-ARCH.half, z(ARCH.spring)], [ARCH.half, z(ARCH.spring)], ...A.slice(1, -1)])
    // its dark steel frame: two broad piers, mullions, transoms (low: every other)
    const pitch = 1.1, nm = Math.floor(ARCH.half / pitch)
    for (let k = -nm; k <= nm; k++) {
      const s = k * pitch, broad = Math.abs(Math.abs(s) - 5.5) < 0.56
      if (!detail && !broad && k % 2 !== 0) continue
      const top = arcZ(s, 0, ARCH.half, z(ARCH.spring), z(ARCH.crown)) - 0.05
      const w = broad ? 0.32 : detail ? 0.09 : 0.11
      if (top > z(ARCH.spring) + 0.5) f.rect(copper, s - w, s + w, z(ARCH.spring), top, 2 * D)
    }
    if (detail) for (const h of [8.4, 11.6]) {
      const hw = Math.sqrt(Math.max(0, (() => { const r = ARCH.crown - ARCH.spring, R = (ARCH.half ** 2 + r * r) / (2 * r); return R * R - (h - (ARCH.crown - R)) ** 2 })()))
      f.rect(copper, -hw + 0.1, hw - 0.1, z(h) - 0.07, z(h) + 0.07, 2 * D)
    }
    // voussoir blocks at the arch shoulders
    for (const u of [-1, 1]) f.shape(trim, [[u * 9.0, z(12.4)], [u * 10.2, z(11.0)], [u * 11.2, z(11.75)], [u * 10.1, z(13.2)]], 2 * D)
    // the entrance bay: white surround, four round-headed lights
    f.block(trim, -5.6, 5.6, 0, z(ARCH.spring - 0.4), 0.12)
    const g = wallFace(sy > 0 ? 'y+' : 'y-', sy * (YO + 0.12))
    for (const s of [-3.9, -1.3, 1.3, 3.9]) {
      const head = arcPts(s, 1.05, z(3.1), z(4.15), detail ? 8 : 6)
      g.shape(win, [[s - 1.05, z(0.5)], [s + 1.05, z(0.5)], ...head])
    }
    // side windows of the aisle ends and a side door
    for (const sx of [-1, 1]) {
      for (const k of [0, 1, 2]) {
        const s = sx * (18.6 + k * 2.75)
        f.rect(trim, s - 1.15, s + 1.15, z(0.75), z(4.95))
        f.rect(win, s - 0.95, s + 0.95, z(0.9), z(4.8), 2 * D)
      }
      f.rect(copper, sx * 8.5 - 1.4, sx * 8.5 + 1.4, z(0), z(3.6), detail ? 0.14 : D)
      if (detail) f.block(copper, sx * 8.5 - 1.8, sx * 8.5 + 1.8, z(3.7), z(3.95), 0.9)
      // eaves cornice of the aisle end
      f.block(trim, sx > 0 ? XN + 0.6 : -XO, sx > 0 ? XO : -XN - 0.6, z(AISLE_EAVE - 0.35), z(AISLE_EAVE), 0.16)
    }
    if (detail) f.block(brick, -XO, XO, 0, z(0.5), 0.08)
  }

  // ----- the long sides -------------------------------------------------------------
  for (const sx of [-1, 1]) {
    const f = wallFace(sx > 0 ? 'x+' : 'x-', sx * XO)
    for (const [a, b] of spans) {
      f.block(trim, a + 0.02, b - 0.02, z(AISLE_EAVE - 0.4), z(AISLE_EAVE), 0.16)
      f.block(trim, a + 0.02, b - 0.02, z(5.05), z(5.3), 0.1)
      if (detail) f.block(brick, a + 0.02, b - 0.02, 0, z(0.5), 0.08)
      const n = Math.max(1, Math.round((b - a) / 4.0)), pitch = (b - a) / n
      for (let i = 0; i < n; i++) {
        const s = a + pitch * (i + 0.5)
        f.rect(trim, s - 1.2, s + 1.2, z(0.75), z(4.75))
        f.rect(win, s - 1.0, s + 1.0, z(0.9), z(4.6), 2 * D)
        if (detail) {
          f.rect(trim, s - 0.85, s + 0.85, z(5.45), z(6.05))
          // a mullion and a transom in each window, brick piers between
          f.rect(trim, s - 0.06, s + 0.06, z(0.9), z(4.6), 3 * D)
          f.rect(trim, s - 1.0, s + 1.0, z(3.35), z(3.47), 3 * D)
          if (i > 0) f.block(brick, s - pitch / 2 - 0.3, s - pitch / 2 + 0.3, z(0.5), z(5.05), 0.12)
        }
      }
    }
  }

  // ----- ridge caps (detail) -----------------------------------------------------
  if (detail) {
    const cap = (x0: number, x1: number, y0: number, y1: number, h: number) => {
      const w = 0.16
      if (x1 - x0 > y1 - y0) {
        poly(copper, [[x0, -w, h - 0.12], [x1, -w, h - 0.12], [x1, 0, h + 0.12], [x0, 0, h + 0.12]].map(([x, y, q]): V3 => [x, y0 + y, q]), [0, -1, 1])
        poly(copper, [[x0, w, h - 0.12], [x1, w, h - 0.12], [x1, 0, h + 0.12], [x0, 0, h + 0.12]].map(([x, y, q]): V3 => [x, y0 + y, q]), [0, 1, 1])
      } else {
        poly(green, [[-w, y0, h - 0.12], [-w, y1, h - 0.12], [0, y1, h + 0.12], [0, y0, h + 0.12]], [-1, 0, 1])
        poly(green, [[w, y0, h - 0.12], [w, y1, h - 0.12], [0, y1, h + 0.12], [0, y0, h + 0.12]], [1, 0, 1])
      }
    }
    cap(0, 0, -YO, -9.3, z(APEX))
    cap(0, 0, 9.3, YO, z(APEX))
    for (const yc of BAYS) for (const sx of [-1, 1]) cap(Math.min(sx * 12.5, sx * BAY_FRONT), Math.max(sx * 12.5, sx * BAY_FRONT), yc, yc, z(BAY_APEX))
  }

  // ----- the ventilator on the ridge -------------------------------------------------
  {
    const hx = 1.8, hy = 9.0, top = z(APEX + 1.6)
    box(copper, -hx, hx, -hy, hy, naveZ(hx) - 0.5, top, '-z +z')
    hipRoof(copper, -hx - 0.25, hx + 0.25, -hy - 0.25, hy + 0.25, top, z(APEX + 2.4), false, 1.0)
    // the overhang's underside
    poly(copper, [[-hx - 0.25, -hy - 0.25, top], [hx + 0.25, -hy - 0.25, top], [hx + 0.25, hy + 0.25, top], [-hx - 0.25, hy + 0.25, top]], [0, 0, -1])
    if (detail) for (const sx of [-1, 1]) {
      const f = wallFace(sx > 0 ? 'x+' : 'x-', sx * hx)
      for (let k = -3; k <= 3; k++) f.rect(trim, k * 2.4 - 0.8, k * 2.4 + 0.8, top - 1.0, top - 0.35)
    }
  }
  return { brick, trim, green, copper, win, glass }
}

// ===== Materials ============================================================
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: finish('dth-brick', 0xa45a46) as MaterialSpec },
      { part: m.trim, material: { ...PALETTE.trim } },
      { part: m.green, material: finish('dth-roof-green', 0x93a68e) },
      { part: m.copper, material: finish('dth-copper-brown', 0x7f6a5a, 0.7) },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.glass, material: { ...PALETTE.glass } },
    ]
    const name = detail ? 'hamburg-deichtorhallen-nord.detail' : 'hamburg-deichtorhallen-nord'
    const glb = writeGlb('hamburg-deichtorhallen-nord', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
