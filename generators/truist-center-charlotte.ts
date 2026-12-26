/**
 * Truist Center (formerly Hearst Tower, 2002, Smallwood, Reynolds, Stewart,
 * Stewart), 214 N Tryon St, Charlotte — original procedural geometry, CC0-1.0.
 * bun generators/truist-center-charlotte.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * ground. Placed at bearing 48°, so the tower's faces, square to Uptown's
 * street grid, are square to this frame.
 *
 * A square tower of pale granite on the south half of the block. Each corner
 * is notched: the stone face stops short of the corner, steps back, and a
 * blue glazed bay turns the corner inside the notch. The step grows going
 * up, so the faces widen slightly towards the top. Silver wings flare from
 * the notches' heads and feet. Above the notch heads the middle of each face
 * carries on as a stone block ending in a tall pointed gable; around and
 * behind the four gables a steep hip roof of pale ribbed glass climbs to a
 * flat square with a small lantern. Podiums with a crenellated top fill the
 * rest of the block north and south.
 *
 * What makes it recognisable, each drawn as plain geometry:
 * - the four tall stone gables and the ribbed glass hip roof behind them;
 * - the blue glazed corner notches, flared at both ends;
 * - bold granite piers running the full height of each face and on into the
 *   gable, with blue glass between them: on each 32 m face two narrow outer
 *   bays and three wide inner ones, each wide bay split by a minor pier
 *   (Ken Lund's photo from Tryon St, counted on the upper floors);
 * - the podiums' crenellated parapet of pier caps (John Ashley's photo).
 *
 * Sources and trust:
 * - Footprint and peak: OSM's outline (way/131139746, height 200 m;
 *   published 659 ft, 201 m, 47 floors). OSM's building:parts carry no
 *   heights.
 * - Measured (lidar, Mecklenburg 2016, USGS 3DEP NC Phase 4, 1 m): the
 *   tower's plan (48 m square at the top, centred 17-18 m south of the
 *   anchor), the notch heads (168-174 m), the face tops (184-188 m) and the
 *   peak (200-201 m); the podiums, 54-59 m. The north podium was 48 m and
 *   the south-east one 42 m on main; both are raised to the lidar here.
 * - Estimated: the gable's pitch (kept from the approved model; lidar shows
 *   the face tops flat at 184-188 m because the gable is a thin screen), the
 *   bay widths (photo counts scaled to the 32 m face), the three-floor panel
 *   grouping (an abstraction of the real one-floor spandrels), the notch
 *   wings' size, the entrance bay's size (OSM entrance node on the west face).
 * - Earlier versions of this model were shaped against Google's 3D renders.
 *   That geometry is unchanged in silhouette; every dimension above is now
 *   checked against lidar and licensed photos instead.
 *
 * Photos (Wikimedia Commons): "Hearst Tower, Charlotte, North Carolina" (Ken
 * Lund, CC BY-SA 2.0); "Charlotte hearst tower" (patriarca12, CC BY 2.5);
 * "Hearst Tower in Charlotte" (Chuck Allen, CC BY-SA 2.0); "Hearst Tower 2"
 * (Backupcoolmen, public domain); "Hearst Tower, Charlotte, B&W" (John Ashley,
 * CC BY 2.0); "One South at the Plaza, Omni Hotel, Bank of America Corporate
 * Center, Truist Center, Ritz-Carlton" (Kiran891, CC BY-SA 4.0).
 *
 * SIGNS (December 2026 rework; lettered as the exception STYLE.md allows for
 * famous signs, at the owner's request). Four stand on the parapet since late
 * 2020: TRUIST towards Tryon and College Streets, the monogram on the other
 * two sides. White letters on tan panels as wide as the crown block, lit white.
 * - Letterforms: "Truist Financial logo.svg" (public domain, Wikimedia Commons).
 * - Photos (Wikimedia Commons, City Dweller 2, CC BY-SA 4.0): "CLT
 *   Truistsignstory 302.jpg" and "Truist Center Sign.jpg" by day; "Truist Center
 *   viewed from North Tryon St and East 5th St Late December 2025.jpg", "Truist
 *   Center December 2022.jpg" and "Truist Center Lights Mid April 2022.jpg" at
 *   night; "Truist Center Innovation Center November 2022.jpg" for the glass
 *   room. Flickr 54988952960 (David Becher, CC BY-SA 4.0) and 55177709135
 *   (xiquinho, CC BY 4.0), both December 2025. No open photo reads the College
 *   Street sign; its panel shows from behind in "CLT Truistsignstory 302.jpg".
 * - Size: from their share of the 25 m crown block: TRUIST 24.6 m, monogram 9 m.
 * - The real face ends in a flat parapet under the signs. The approved gables
 *   stay and rise behind them.
 * - Lines of light run up the glazed corners and round their heads. They change
 *   colour (purple in 2022, red in December 2025) and are drawn in the signs'
 *   white. The glass room on the north podium, with a flat roof edge where the
 *   crenellations were, is sized by eye from the two photos that show it.
 * Windows hidden between the tower and its podiums are gone, to pay for the
 * signs; frames and flat roofs share the granite and the crown's pale finish.
 * The detail model has its windows floor by floor.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { extrudeRings, svgRings } from './clt-duke-energy-plaza'

type XY = [number, number]
type V = V3
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
const rot = (p: XY, s: number): XY => {
  let [x, y] = p
  for (let k = 0; k < s; k++) [x, y] = [-y, x]
  return [x, y]
}
const L = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const unit = (a: V): V => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l] }
const cross3 = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot3 = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** "Truist Financial logo.svg": the wordmark, 177.4 x 34.4 about y 28.95, and the monogram, 58.2 x 57.8. */
const WORD = [
  'M134.62 11.72C135.34 11.71 136.67 11.81 137.56 11.94C138.45 12.07 140.05 12.47 143.04 13.49L143.04 16.53C143.03 18.2 142.95 19.54 142.85 19.5C142.75 19.46',
  ' 141.97 19.09 141.11 18.68C140.25 18.26 138.89 17.75 138.1 17.55C137.31 17.35 135.9 17.18 134.98 17.19C134.05 17.19 132.89 17.29 132.39 17.43C131.9 17.56',
  ' 131.1 18.01 130.63 18.44C130.1 18.92 129.68 19.58 129.53 20.17C129.4 20.69 129.35 21.47 129.43 21.9C129.5 22.33 129.86 23.01 130.23 23.42C130.59 23.84',
  ' 131.51 24.48 132.27 24.86C133.03 25.23 134.87 25.95 136.36 26.46C137.85 26.97 139.74 27.72 140.56 28.13C141.39 28.54 142.57 29.34 143.18 29.9C143.79 30.45',
  ' 144.53 31.34 144.83 31.86C145.13 32.39 145.51 33.41 145.68 34.13C145.86 34.89 145.92 36.1 145.85 37C145.77 37.85 145.47 39.19 145.17 39.98C144.76 41.07',
  ' 144.25 41.79 143.05 42.98C141.83 44.18 141.09 44.69 139.84 45.19C138.95 45.54 137.28 45.94 136.12 46.08C134.65 46.25 133.4 46.25 131.97 46.08C130.85 45.94',
  ' 129.22 45.62 128.37 45.38C127.51 45.13 126.29 44.7 124.52 43.92L124.52 40.81C124.52 39.11 124.57 37.71 124.64 37.71C124.71 37.71 125.27 38.02 125.9 38.39C126.53',
  ' 38.76 127.8 39.36 128.73 39.72C129.65 40.09 131 40.49 131.73 40.63C132.46 40.76 133.81 40.82 134.74 40.77C135.9 40.71 136.79 40.49 137.62 40.08C138.53',
  ' 39.63 138.96 39.23 139.38 38.42C139.76 37.68 139.91 37.06 139.85 36.4C139.8 35.87 139.58 35.15 139.35 34.79C139.13 34.43 138.54 33.87 138.04 33.54C137.55',
  ' 33.21 135.35 32.29 133.17 31.5C130.99 30.7 128.67 29.76 128.02 29.4C127.38 29.05 126.37 28.3 125.8 27.75C125.23 27.19 124.55 26.33 124.3 25.84C124.05',
  ' 25.35 123.71 24.24 123.54 23.39C123.31 22.19 123.3 21.47 123.52 20.17C123.67 19.25 124.07 17.93 124.4 17.24C124.73 16.56 125.49 15.51 126.08 14.92C126.68',
  ' 14.33 127.84 13.51 128.67 13.1C129.49 12.69 130.87 12.21 131.73 12.05C132.59 11.88 133.89 11.73 134.62 11.72ZM0 12.41L26.92 12.41L26.92 17.9L16.59 17.9L16.47',
  ' 45.47L10.58 45.59L10.58 17.9L0 17.9L0 12.41ZM34.89 12.38L42.86 12.47C50.42 12.55 50.92 12.58 52.28 13.09C53.08 13.38 54.16 13.88 54.69 14.18C55.22 14.49',
  ' 56.16 15.29 56.79 15.97C57.42 16.64 58.2 17.75 58.53 18.44C58.85 19.13 59.24 20.34 59.39 21.12C59.54 21.91 59.6 23.23 59.52 24.05C59.44 24.87 59.16 26.1',
  ' 58.89 26.79C58.62 27.48 58.11 28.47 57.75 28.98C57.39 29.5 56.44 30.39 55.65 30.96C54.86 31.54 53.69 32.16 51.92 32.7L52.55 33.48C52.9 33.9 53.75 35.27',
  ' 54.44 36.52C55.14 37.77 56.02 39.03 56.4 39.33C56.78 39.63 57.47 40 57.93 40.14C58.4 40.28 59.13 40.33 60.34 40.1L60.34 45.59L59.19 45.72C58.57 45.8 57.4',
  ' 45.76 56.61 45.63C55.82 45.51 54.63 45.18 53.97 44.89C53.26 44.58 52.29 43.86 51.6 43.13C50.87 42.34 49.88 40.79 48.92 38.91C48.08 37.26 47.03 35.58 46.59',
  ' 35.16C46.15 34.74 45.5 34.29 45.13 34.15C44.77 34.01 43.66 33.89 40.87 33.89L40.87 45.59L34.98 45.47L34.89 12.38ZM40.87 28.64C46.17 28.63 48.37 28.5 49.17',
  ' 28.34C49.97 28.18 51 27.77 51.46 27.43C51.91 27.1 52.55 26.29 52.87 25.64C53.27 24.83 53.46 24.05 53.46 23.15C53.46 22.22 53.29 21.5 52.86 20.65C52.42',
  ' 19.79 51.93 19.25 51.09 18.74L49.92 18.02L40.89 17.87L40.87 28.64ZM68.99 12.41L75 12.41L74.99 23.33C74.99 33.53 75.02 34.35 75.46 35.8C75.77 36.79 76.27',
  ' 37.73 76.85 38.4C77.35 38.98 78.31 39.73 78.97 40.06C79.99 40.58 80.49 40.68 82.33 40.69C84.1 40.69 84.72 40.59 85.7 40.15C86.36 39.84 87.25 39.25 87.68',
  ' 38.83C88.11 38.41 88.76 37.43 89.78 35.21L89.9 12.41L95.79 12.53L95.86 22.32C95.91 27.93 95.83 33.02 95.69 34.25C95.56 35.43 95.22 37.04 94.95 37.83C94.68',
  ' 38.62 93.99 39.96 93.41 40.81C92.83 41.67 91.78 42.81 91.07 43.35C90.36 43.9 89.32 44.57 88.76 44.85C88.2 45.12 87.06 45.53 86.24 45.75C85.32 45.99 83.81',
  ' 46.15 82.33 46.15C80.73 46.15 79.45 46.01 78.49 45.73C77.69 45.5 76.4 44.97 75.6 44.55C74.81 44.14 73.56 43.21 72.83 42.49C71.99 41.66 71.16 40.51 70.59',
  ' 39.38C70.04 38.28 69.56 36.86 69.35 35.68C69.09 34.22 69.01 31.28 69 23.09L68.99 12.41ZM107.21 12.41L113.22 12.41L113.22 45.59L107.33 45.47L107.21 12.41ZM150.48',
  ' 12.41L177.4 12.41L177.4 17.9L166.83 17.9L166.83 45.59L161.06 45.59L161.06 17.9L150.48 17.9L150.48 12.41Z',
].join('')
const MONOGRAM = [
  'M221.39 0.08C245.47 0.12 246.06 0.13 247.1 0.6C247.68 0.86 248.41 1.37 248.72 1.73C249.03 2.09 249.44 2.95 249.64 3.64C249.95 4.72 250 8.22 250.01 29C250.01',
  ' 48.16 249.94 53.33 249.69 54.18C249.52 54.77 249.16 55.58 248.89 55.97C248.62 56.37 247.86 56.96 246.03 57.88L221.15 57.88C207.47 57.88 195.87 57.8 195.37',
  ' 57.7C194.88 57.6 194.07 57.17 193.59 56.75C193.11 56.32 192.51 55.54 192.27 55.02C191.86 54.11 191.84 52.7 191.84 29C191.84 5.3 191.86 3.89 192.27 2.98C192.51',
  ' 2.46 193.11 1.68 193.59 1.25C194.11 0.8 194.84 0.42 195.37 0.34C195.87 0.26 196.38 0.16 196.51 0.12C196.65 0.07 207.84 0.05 221.39 0.08ZM196.88 26.26L211.3',
  ' 26.26L211.3 15.75L217.07 15.75L217.07 42.25L211.3 42.25L211.3 31.74L196.88 31.74L196.88 52.99L244.95 52.99L244.83 31.86L230.41 31.86L230.29 42.25L224.52',
  ' 42.25L224.52 15.75L230.29 15.75L230.29 26.26L244.83 26.14L244.92 5.01L196.88 5.01L196.88 26.26Z',
].join('')

function build(detail: boolean) {
  // Parts. Stone is the granite; trim the brighter frames, tracery, ribs and
  // the silver wings; windows the blue glass of the faces, notch the deeper
  // blue of the corner bays; roof the crown's pale glass; deck the flat roofs.
  const stone = new Part(), panels = new Part(), windows = new Part(), notch = new Part()
  const roof = new Part(), sign = new Part()
  // The flat roofs share the crown's pale finish and the frames the granite's,
  // to leave two materials for the signs.
  const deck = roof, trim = stone

  // ---------- helpers ----------

  /** Unit normal of the plane through three points. */
  function normal(a: V, b: V, c: V): V {
    return unit(cross3(add(b, a, -1), add(c, a, -1)))
  }
  function triFacing(part: Part, a: V, b: V, c: V, n: V) {
    if (dot3(normal(a, b, c), n) >= 0) part.tri(a, b, c)
    else part.tri(a, c, b)
  }
  const wall = (part: Part, a: XY, b: XY, z0: number, z1: number) =>
    part.quad(at(a, z0), at(b, z0), at(b, z1), at(a, z1))
  /** Fan cap over a ring that is star-shaped about `c`. */
  function cap(part: Part, ring: XY[], z: number, c: XY) {
    ring.forEach((a, i) => part.tri(at(c, z), at(a, z), at(ring[(i + 1) % ring.length], z)))
  }
  /**
   * A strip raised `t` off a plane with outward normal `n`: the polygon `pts`
   * (on the plane, convex) lifted, plus its side walls down to the plane,
   * less the one after point `butted`, which stands against other stone.
   */
  function raised(part: Part, pts: V[], n: V, t: number, butted = -1) {
    const top = pts.map((p) => add(p, n, t))
    for (let i = 1; i < top.length - 1; i++) triFacing(part, top[0], top[i], top[i + 1], n)
    const c = pts.reduce((m, p) => add(m, p, 1 / pts.length), [0, 0, 0] as V)
    pts.forEach((a, i) => {
      if (i === butted) return
      const b = pts[(i + 1) % pts.length], e = add(add(a, b, 1), c, -2)
      const out = unit(add(e, n, -dot3(e, n)))
      triFacing(part, a, b, top[(i + 1) % pts.length], out)
      triFacing(part, a, top[(i + 1) % pts.length], top[i], out)
    })
  }
  /** A raised rib of width `w` along a→b on a plane with normal `n`. */
  function rib(part: Part, a: V, b: V, n: V, w: number, t: number, butted = -1) {
    const side = unit(cross3(n, add(b, a, -1)))
    raised(part, [add(a, side, -w / 2), add(b, side, -w / 2), add(b, side, w / 2), add(a, side, w / 2)], n, t, butted)
  }

  // ---------- facades ----------
  // A face is a plane that may lean slightly (the shaft flares): its centre
  // line runs c0 at z0 to c1 at z1, `t` runs along it. Points on it are
  // (s, z): s metres from the centre line, at height z.
  type Face = { c0: XY; c1: XY; z0: number; z1: number; t: XY; n: V }
  function face(c0: XY, c1: XY, z0: number, z1: number, t: XY): Face {
    const a: V = at(c0, z0), b: V = at([c0[0] + t[0], c0[1] + t[1]], z0), c: V = at(c1, z1)
    let n = normal(a, b, c)
    const out: XY = [t[1], -t[0]] // outward is to the right of t
    if (n[0] * out[0] + n[1] * out[1] < 0) n = [-n[0], -n[1], -n[2]]
    return { c0, c1, z0, z1, t, n }
  }
  function P(F: Face, s: number, z: number, lift = 0): V {
    const k = (z - F.z0) / (F.z1 - F.z0), c = L(F.c0, F.c1, k)
    return [c[0] + F.t[0] * s + F.n[0] * lift, c[1] + F.t[1] * s + F.n[1] * lift, z + F.n[2] * lift]
  }
  const PROUD = .05
  /** A flat panel on the face, standing just proud of it. */
  function panel(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number) {
    part.quad(P(F, s0, z0, PROUD), P(F, s1, z0, PROUD), P(F, s1, z1, PROUD), P(F, s0, z1, PROUD))
  }
  /** A granite pier standing `t` proud of the face, from z0 to z1. */
  function pier(F: Face, s0: number, s1: number, z0: number, z1: number, t = PIER_T, part = stone) {
    raised(part, [P(F, s0, z0), P(F, s1, z0), P(F, s1, z1), P(F, s0, z1)], F.n, t, 0)
  }

  // Storeys are grouped three to a panel (STYLE.md, Windows): blue glass
  // between the piers, granite spandrels between groups. Groups count from
  // the ground, so they line up on every face.
  const FLOOR = 4.2, GROUP = detail ? FLOOR : 3 * FLOOR, SPANDREL = detail ? .9 : 2.1
  const groups = (z0: number, z1: number): [number, number][] => {
    const out: [number, number][] = []
    for (let g = Math.floor(z0 / GROUP); g * GROUP < z1; g++) {
      const lo = Math.max(g * GROUP + SPANDREL / 2, z0 + .8), hi = Math.min((g + 1) * GROUP - SPANDREL / 2, z1 - .8)
      if (hi - lo >= (detail ? 1.8 : 3)) out.push([lo, hi])
    }
    return out
  }

  /**
   * The bay layout of a 32 m tower face, s from the centre line. Major piers
   * at ±3.9 and ±11.7 stand proud; between them the glass bays, each wide one
   * split in two by a minor pier left flush (the wall shows through).
   */
  const PIER_W = 1.8, PIER_T = .6, MINOR = .9
  const MAJORS = [-11.7, -3.9, 3.9, 11.7]
  const BAYS: [number, number][] = [
    [-15.4, -12.6], // outer
    [-10.6, -8.45], [-7.15, -5.0],
    [-2.8, -.65], [.65, 2.8],
    [5.0, 7.15], [8.45, 10.6],
    [12.6, 15.4],
  ]
  function towerFace(F: Face, z0: number, z1: number, keep = (s0: number, s1: number) => true) {
    for (const [lo, hi] of groups(z0, z1)) for (const [s0, s1] of BAYS) if (keep(s0, s1)) panel(windows, F, s0, s1, lo, hi)
  }

  // ---------- the tower ----------
  const TY = -17           // tower centre, south of the anchor
  const A = 16.5           // half-width of each face's stone
  const G = 7              // a notch's glazing, seen square on
  const D0 = 0.9, D1 = 3.9 // the notch's step back at its foot and head: the flare
  const Z_NOTCH0 = 58      // notches start above the base, just clear of the podiums (photo)
  const Z_HOOD = 165       // notch heads; the crown starts
  const PEAK = 200
  const T = (p: XY): XY => [p[0], p[1] + TY]
  const C = T([0, 0])
  const CH = .5 // chamfer on the convex stone edges

  /**
   * The south-east corner's run of the plan at step `d`: the stone face's
   * chamfered end, the step back, the two panes of the glazed notch, the step
   * out and the next face's chamfered end.
   */
  const corner = (d: number): XY[] => {
    const h = A + G + d
    return [[A - CH, -h], [A, -h + CH], [A, -h + d], [h - d, -h + d], [h - d, -A], [h - CH, -A], [h, -A + CH]]
  }
  const shaftWall = (part: Part, a0: XY, b0: XY, a1: XY, b1: XY) =>
    part.quad(at(a0, Z_NOTCH0), at(b0, Z_NOTCH0), at(b1, Z_HOOD), at(a1, Z_HOOD))
  /** A pane of the notch glazing, with a pale floor line every group. */
  function notchPane(a0: XY, b0: XY, a1: XY, b1: XY) {
    notch.quad(at(a0, Z_NOTCH0), at(b0, Z_NOTCH0), at(b1, Z_HOOD), at(a1, Z_HOOD))
    const len = Math.hypot(b0[0] - a0[0], b0[1] - a0[1])
    const F = face(L(a0, b0, .5), L(a1, b1, .5), Z_NOTCH0, Z_HOOD, [(b0[0] - a0[0]) / len, (b0[1] - a0[1]) / len])
    for (let g = Math.ceil(Z_NOTCH0 / GROUP); g * GROUP < Z_HOOD - 2; g++) panel(trim, F, -len / 2, len / 2, g * GROUP - (detail ? .3 : .4), g * GROUP + (detail ? .3 : .4))
  }

  // base: the full square with chamfered corners, up to the notch feet. The
  // face bays carry on down; the corner zones, under the notches, are blue
  // glass like the notches themselves (as in the photos from Tryon St).
  const H0 = A + G + D0
  {
    const ring: XY[] = []
    for (let s = 0; s < 4; s++) {
      const r = (p: XY) => T(rot(p, s))
      const a = r([-H0 + CH, -H0]), b = r([H0 - CH, -H0]), c = r([H0, -H0 + CH])
      wall(stone, a, b, 0, Z_NOTCH0)
      wall(stone, b, c, 0, Z_NOTCH0)
      ring.push(a, b)
      const F = face(r([0, -H0]), r([0, -H0]), 0, Z_NOTCH0, rot([1, 0], s))
      // The main entrance is on the west face (OSM's entrance node): a tall
      // glazed bay in a granite frame under a pale canopy.
      const west = s === 3, DOOR = 5.2, DOOR_H = 13.4
      // The podiums stand 2.6 m off the north and south faces and hide them up to their roofs.
      const seen = groups(0, Z_NOTCH0).filter(([, hi]) => s % 2 === 1 || hi > 54)
      for (const [lo, hi] of seen) for (const [s0, s1] of BAYS)
        if (!(west && lo < DOOR_H && s1 > -DOOR - 1.5 && s0 < DOOR + 1.5)) panel(windows, F, s0, s1, lo, hi)
      for (const sg of [-1, 1]) {
        for (const [lo, hi] of seen) {
          if (west && lo < DOOR_H) continue
          for (const k of [0, 1]) panel(notch, F, sg * (17.4 + k * 3.4), sg * (19.9 + k * 3.4), lo, hi)
        }
        for (const m of MAJORS) pier(F, m - PIER_W / 2, m + PIER_W / 2, 0, Z_NOTCH0)
        pier(F, sg * 16.3 - .9, sg * 16.3 + .9, 0, Z_NOTCH0)
      }
      if (west) {
        panel(windows, F, -DOOR, DOOR, 0, DOOR_H)
        raised(trim, [P(F, -DOOR - 1.4, DOOR_H), P(F, DOOR + 1.4, DOOR_H), P(F, DOOR + 1.4, DOOR_H + 1.6), P(F, -DOOR - 1.4, DOOR_H + 1.6)], F.n, 2.2)
      }
    }
    cap(deck, ring, Z_NOTCH0, C)
  }
  // shaft: stone faces with their piers and bays, the notches' stepped
  // returns, their glazed corners
  const h0 = A + G + D0, h1 = A + G + D1
  const shaftFaces: Face[] = []
  for (let s = 0; s < 4; s++) {
    const r = (p: XY) => T(rot(p, s))
    const lo = corner(D0).map(r), hi = corner(D1).map(r)
    stone.quad(at(r([-A + CH, -h0]), Z_NOTCH0), at(r([A - CH, -h0]), Z_NOTCH0), at(r([A - CH, -h1]), Z_HOOD), at(r([-A + CH, -h1]), Z_HOOD))
    const F = face(r([0, -h0]), r([0, -h1]), Z_NOTCH0, Z_HOOD, rot([1, 0], s))
    shaftFaces.push(F)
    towerFace(F, Z_NOTCH0, Z_HOOD)
    // the outer majors and the face's end piers stop at the hood; the inner
    // ones carry on up the crown block (below)
    for (const m of [-11.7, 11.7]) pier(F, m - PIER_W / 2, m + PIER_W / 2, Z_NOTCH0, Z_HOOD)
    for (const m of [-3.9, 3.9]) pier(F, m - PIER_W / 2, m + PIER_W / 2, Z_NOTCH0, Z_HOOD)
    for (const sg of [-1, 1]) pier(F, sg * 15.9 - .5, sg * 15.9 + .5, Z_NOTCH0, Z_HOOD, .35)
    shaftWall(stone, lo[0], lo[1], hi[0], hi[1])
    shaftWall(stone, lo[1], lo[2], hi[1], hi[2])
    notchPane(lo[2], lo[3], hi[2], hi[3])
    notchPane(lo[3], lo[4], hi[3], hi[4])
    shaftWall(stone, lo[4], lo[5], hi[4], hi[5])
    shaftWall(stone, lo[5], lo[6], hi[5], hi[6])
    // the notch head, closed over at the hood
    cap(deck, [hi[2], hi[3], hi[4], r([A, -A])], Z_HOOD, r([A, -A]))
  }

  // ---------- the crown ----------
  // The middle of each face rises past the hood as a stone block eight metres
  // deep that ends in a tall pointed gable: a bright stone frame round blue
  // glass, the inner piers rising into it and a pointed arch in its middle
  // bay. Around and behind the gables a hip roof of pale glass, pleated with
  // pale ribs, climbs from the notch heads to a 28 m square and a small
  // lantern. Silver wings flare from the notch heads and feet.
  const BLOCK_A = 12.6, BLOCK_DEPTH = 8
  const Z_EAVE = 183, Z_APEX = 196   // the gable's springing and apex
  const SCREEN = 1
  const Z_ROOF = 196, ROOF_TOP = 14, LANTERN = 6
  const FRAME = 1.9

  /** A silver wing: a square foot flaring out and up to a point, leaning to (dx, dy). */
  function wing(r3: (x: number, y: number, z: number) => V, c1: XY, z: number, rise: number, reach: number) {
    const sq: XY[] = [[c1[0] - .9, c1[1] - .9], [c1[0] + .9, c1[1] - .9], [c1[0] + .9, c1[1] + .9], [c1[0] - .9, c1[1] + .9]]
    const apex = r3(c1[0] + reach, c1[1] - reach, z + rise)
    const ring = sq.map((p) => r3(p[0], p[1], z - .3))
    const mid = r3(c1[0], c1[1], z)
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % 4], e = add(add(a, b, .5), mid, -1)
      triFacing(trim, a, b, apex, unit([e[0], e[1], .4]))
    })
  }

  {
    const h = h1
    const slope = (Z_APEX - Z_EAVE) / BLOCK_A
    const zf = Z_EAVE + slope * CH // the gable's foot, over the chamfers
    const half = BLOCK_A - CH, rise = Z_APEX - zf
    const cosA = half / Math.hypot(half, rise)
    /** The gable's inner edge (under the frame) at s. */
    const zIn = (s: number) => zf + rise * (1 - Math.abs(s) / half) - FRAME / cosA
    for (let s = 0; s < 4; s++) {
      const r = (p: XY) => T(rot(p, s))
      const r3 = (x: number, y: number, z: number): V => [...r([x, y]), z] as V
      const out: V = [...rot([0, -1], s), 0] as V
      const yb = -h + BLOCK_DEPTH
      // the block: chamfered front corners, walls to the eave, a gabled top
      const fl = r([-BLOCK_A + CH, -h]), fr = r([BLOCK_A - CH, -h])
      const cl = r([-BLOCK_A, -h + CH]), cr = r([BLOCK_A, -h + CH])
      const bl = r([-BLOCK_A, yb]), br = r([BLOCK_A, yb])
      stone.quad(at(fl, Z_HOOD), at(fr, Z_HOOD), at(fr, zf), at(fl, zf))
      stone.quad(at(fr, Z_HOOD), at(cr, Z_HOOD), at(cr, Z_EAVE), at(fr, zf))
      stone.quad(at(cl, Z_HOOD), at(fl, Z_HOOD), at(fl, zf), at(cl, Z_EAVE))
      wall(stone, cr, br, Z_HOOD, Z_EAVE)
      wall(stone, bl, cl, Z_HOOD, Z_EAVE)
      wall(stone, br, bl, Z_HOOD, Z_EAVE)
      stone.quad(at(fl, Z_EAVE), at(fr, Z_EAVE), at(br, Z_EAVE), at(bl, Z_EAVE))
      stone.tri(at(fr, Z_EAVE), at(cr, Z_EAVE), at(br, Z_EAVE))
      stone.tri(at(fl, Z_EAVE), at(bl, Z_EAVE), at(cl, Z_EAVE))
      // the block's face: the same bays as the shaft, up to the gable's foot
      const F = face(r([0, -h]), r([0, -h]), Z_HOOD, PEAK, rot([1, 0], s))
      towerFace(F, Z_HOOD, zf, (s0, s1) => Math.abs(s0) < half && Math.abs(s1) < half)
      // The gable is a screen a metre thick standing on the block's front,
      // free of the roof behind it: a solid triangular prism.
      const ridgeF = r3(0, -h, Z_APEX), ridgeB = r3(0, -h + SCREEN, Z_APEX)
      for (const sg of [-1, 1]) {
        const fF = r3(sg * half, -h, zf), fB = r3(sg * half, -h + SCREEN, zf)
        const hint = add([0, 0, 1], [...rot([sg, 0], s), 0] as V, slope)
        triFacing(stone, fF, ridgeF, ridgeB, hint)
        triFacing(stone, fF, ridgeB, fB, hint)
      }
      triFacing(stone, r3(half, -h + SCREEN, zf), r3(-half, -h + SCREEN, zf), ridgeB, [-out[0], -out[1], 0])
      for (const sg of [-1, 1]) triFacing(stone, r3(sg * half, -h, zf), r3(sg * BLOCK_A, -h + CH, Z_EAVE), r3(sg * half, -h + SCREEN, zf), [0, 0, 1])
      // the gable's face: blue glass inside a bold, bright frame
      triFacing(windows, add(r3(-half, -h, zf), out, PROUD), add(r3(half, -h, zf), out, PROUD), add(ridgeF, out, PROUD), out)
      const sinA = rise / Math.hypot(half, rise)
      const innerApex = r3(0, -h, Z_APEX - FRAME / cosA)
      for (const sg of [-1, 1]) {
        const footO = r3(sg * half, -h, zf), footI = r3(sg * (half - FRAME / sinA), -h, zf)
        raised(trim, [footO, ridgeF, innerApex, footI], out, .7)
      }
      // a sill across the gable's foot
      const SILL = 1.3, inset = SILL / Math.tan(Math.atan2(rise, half))
      raised(trim, [r3(-half, -h, zf), r3(half, -h, zf), r3(half - inset, -h, zf + SILL), r3(-half + inset, -h, zf + SILL)], out, .5)
      // the inner majors carry on up the block and into the gable, ending
      // under the frame; the outer ones end at the block's corners in caps
      for (const m of [-3.9, 3.9]) {
        const s0 = m - PIER_W / 2, s1 = m + PIER_W / 2
        raised(stone, [P(F, s0, Z_HOOD), P(F, s1, Z_HOOD), P(F, s1, zIn(s1)), P(F, s0, zIn(s0))], F.n, PIER_T)
      }
      for (const m of [-11.7, 11.7]) pier(F, m - PIER_W / 2, Math.sign(m) * half, Z_HOOD, zf + 1.5)
      // a pointed arch in the middle bay, between the inner majors
      const legZ = zf + SILL + 3.5, archTop = Z_APEX - FRAME / cosA - 2.2
      for (const sg of [-1, 1]) {
        rib(trim, P(F, sg * 3.0, zf + SILL), P(F, sg * 3.0, legZ), F.n, .7, .45)
        rib(trim, P(F, sg * 3.0, legZ), P(F, 0, archTop), F.n, .7, .45)
      }
      rib(trim, P(F, 0, zf + SILL), P(F, 0, archTop), F.n, .5, .3)
      // the shaft's stone shoulders either side of the block, at the hood
      deck.quad(at(r([BLOCK_A, -h]), Z_HOOD), at(r([A - CH, -h]), Z_HOOD), at(r([A, -h + CH]), Z_HOOD), at(r([BLOCK_A, -h + CH]), Z_HOOD))
      deck.quad(at(r([BLOCK_A, -h + CH]), Z_HOOD), at(r([A, -h + CH]), Z_HOOD), at(r([A, yb]), Z_HOOD), at(r([BLOCK_A, yb]), Z_HOOD))
      deck.quad(at(r([-A + CH, -h]), Z_HOOD), at(r([-BLOCK_A, -h]), Z_HOOD), at(r([-BLOCK_A, yb]), Z_HOOD), at(r([-A, yb]), Z_HOOD))
      deck.tri(at(r([-A + CH, -h]), Z_HOOD), at(r([-A, yb]), Z_HOOD), at(r([-A, -h + CH]), Z_HOOD))
      // Wings: each notch's two outer stone corners flare out and up into a
      // pointed silver wing, at its head and again at its foot, all leaning
      // towards the south-east corner, (+x, −y) in this frame.
      for (const c1 of [[A - .9, -h + .9], [h - .9, -A + .9]] as XY[]) wing(r3, c1, Z_HOOD, 7, 2.4)
      for (const c1 of [[A - .9, -h0 + .9], [h0 - .9, -A + .9]] as XY[]) wing(r3, c1, Z_NOTCH0, 5, 1.6)
    }
    // the hip roof: pale glass, pleated with bright ribs from the eaves up
    const R = h - D1
    const base = [0, 1, 2, 3].map((s) => T(rot([R, -R], s)))
    const top = [0, 1, 2, 3].map((s) => T(rot([ROOF_TOP, -ROOF_TOP], s)))
    const lerp3 = (a: V, b: V, t: number): V => add(a, add(b, a, -1), t)
    for (let i = 0; i < 4; i++) {
      const j = (i + 3) % 4 // corners run SE, NE, NW, SW; face i spans corner j → i
      const b0 = at(base[j], Z_HOOD), b1 = at(base[i], Z_HOOD), t1 = at(top[i], Z_ROOF), t0 = at(top[j], Z_ROOF)
      roof.quad(b0, b1, t1, t0)
      const n = normal(b0, b1, t1)
      const lift = (p: V): V => add(p, n, .05)
      const mb = lerp3(b0, b1, .5)
      for (const [cb, ct] of [[b0, t0], [b1, t1]] as [V, V][]) {
        // the hip itself, half a rib on each facet
        const inward = unit(add(mb, cb, -1))
        raised(trim, [lift(cb), lift(ct), lift(add(ct, inward, .7)), lift(add(cb, inward, .7))], n, .35)
      }
      // pleats: ribs straight up the facet from the eave to the top square
      for (let k = 1; k < 9; k++) rib(trim, lift(lerp3(b0, b1, k / 9)), lift(lerp3(t0, t1, k / 9)), n, 1.0, .35, 3)
    }
    cap(deck, top, Z_ROOF, C)
    const lr = [0, 1, 2, 3].map((s) => T(rot([LANTERN, -LANTERN], s)))
    lr.forEach((a, i) => wall(trim, a, lr[(i + 1) % 4], Z_ROOF, PEAK - 2))
    lr.forEach((a, i) => roof.tri(at(a, PEAK - 2), at(lr[(i + 1) % 4], PEAK - 2), at(C, PEAK)))
  }

  // ---------- the signs ----------
  // Each stands on the parapet at the foot of a gable: white letters on a
  // tan box as wide as the crown block, TRUIST towards Tryon
  // (north-west) and College (south-east) Streets, the monogram on the other
  // two sides.
  for (let s = 0; s < 4; s++) {
    const F = face(T(rot([0, -h1], s)), T(rot([0, -h1], s)), 0, PEAK, rot([1, 0], s))
    const text = s % 2 === 1
    const S = text ? { half: 12.7, z0: 184.7, z1: 190, w: 24.6, uw: 177.4, um: 88.7, vm: 28.95, d: WORD } : { half: 4.5, z0: 183.3, z1: 192.3, w: 9, uw: 58.2, um: 220.92, vm: 28.97, d: MONOGRAM }
    const BOX = 1.1, DEPTH = .45, k = S.w / S.uw, zm = (S.z0 + S.z1) / 2
    const c = [[-S.half, S.z0], [S.half, S.z0], [S.half, S.z1], [-S.half, S.z1]].map(([u, z]) => P(F, u, z))
    raised(panels, c, F.n, BOX)
    panels.quad(c[3], c[2], c[1], c[0])
    extrudeRings(sign, svgRings(S.d, 4, detail ? .05 : .9), DEPTH, (u, v, w) => P(F, (u - S.um) * k, zm - (v - S.vm) * k, BOX + w))
  }
  // White lines of light up the glazed corners and round the notch heads.
  const glow = (a: V, b: V, out: V, w: number) => {
    const side = unit(cross3(add(b, a, -1), out)), lo = -.15
    const ring = (p: V) => [add(add(p, side, -w / 2), out, lo), add(add(p, side, -w / 2), out, w), add(add(p, side, w / 2), out, w), add(add(p, side, w / 2), out, lo)]
    const A = ring(a), B = ring(b), n = [add([0, 0, 0], side, -1), out, side] as V[]
    n.forEach((m, i) => { triFacing(sign, A[i], A[i + 1], B[i + 1], m); triFacing(sign, A[i], B[i + 1], B[i], m) })
  }
  for (let s = 0; s < 4; s++) {
    const r = (p: XY) => T(rot(p, s)), lo = corner(D0).map(r), hi = corner(D1).map(r)
    const dir = (x: number, y: number, z = 0): V => unit([...rot([x, y], s), z] as V)
    const w = detail ? .4 : .6
    glow(at(lo[3], Z_NOTCH0), at(hi[3], Z_HOOD), dir(1, -1), w)
    glow(at(hi[2], Z_HOOD), at(hi[3], Z_HOOD), dir(0, -1), w)
    glow(at(hi[3], Z_HOOD), at(hi[4], Z_HOOD), dir(1, 0), w)
  }

  // ---------- podiums ----------
  // Footprints from the OSM outline; heights from lidar (54-59 m). Windows in
  // pairs between granite piers, three floors to a panel, and a crenellated
  // parapet: a pier cap standing over every second pier.
  const P_BAY = 4.2, P_WIN = 2.2
  /**
   * `blind` lists the edges that face the tower or another podium, where nobody
   * sees a window; `room` is the edge with the glass-fronted event room.
   */
  const ROOM = 37
  function podium(ring: XY[], z1: number, c: XY, blind: number[], room = -1) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      wall(stone, a, b, 0, z1)
      const len = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (len < 4) return
      const t: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
      const F = face(L(a, b, .5), L(a, b, .5), 0, z1, t)
      const bays = Math.max(1, Math.round(len / P_BAY)), bay = len / bays
      if (!blind.includes(i)) for (const [lo, hi] of groups(0, i === room ? ROOM - 5 : z1 - 2.5))
        for (let k = 0; k < bays; k++) {
          const m = -len / 2 + (k + .5) * bay
          panel(windows, F, m - P_WIN / 2, m + P_WIN / 2, lo, hi)
        }
      if (i === room) {
        // One sheet of glass under a flat roof, on a plain band; its trusses close up.
        const half = len / 2 - 1.5, bar = (a: XY, b: XY, w: number) => rib(trim, P(F, a[0], a[1], PROUD), P(F, b[0], b[1], PROUD), F.n, w, .15)
        panel(windows, F, -half, half, ROOM, z1 - 1.2)
        raised(trim, [P(F, -half, ROOM - 5), P(F, half, ROOM - 5), P(F, half, ROOM), P(F, -half, ROOM)], F.n, .8)
        raised(trim, [P(F, -len / 2, z1 - 1.2), P(F, len / 2, z1 - 1.2), P(F, len / 2, z1 + .4), P(F, -len / 2, z1 + .4)], F.n, .8)
        for (const u of [-.5, 0, .5]) bar([u * half, ROOM], [u * half, z1 - 1.2], .4)
        if (detail) for (const sg of [-1, 1]) bar([0, z1 - 2], [sg * half, z1 - 7], .7)
        return
      }
      // the crenellations: caps 1.4 m wide, 3.2 m tall, every second pier
      for (let k = 0; k <= bays; k += 2) {
        const m = -len / 2 + k * bay, s0 = Math.max(-len / 2, m - 1.1), s1 = Math.min(len / 2, m + 1.1)
        raised(stone, [P(F, s0, z1 - 6), P(F, s1, z1 - 6), P(F, s1, z1 + 4.5), P(F, s0, z1 + 4.5)], F.n, .8)
        // its top, so the cap reads as a block from above
        trim.quad(P(F, s0, z1 + 4.5), P(F, s1, z1 + 4.5), P(F, s1, z1 + 4.5, .8), P(F, s0, z1 + 4.5, .8))
      }
    })
    cap(deck, ring, z1, c)
  }
  podium([[-27.8, 10], [28, 10], [28.1, 48.9], [21.5, 56.7], [-22, 56.2], [-21.9, 50.3], [-27.6, 50.3]], 57, [0, 33], [0], 3)
  podium([[-27.9, -57], [8, -57], [8, -44], [-27.9, -44]], 55, [-10, -50], [1, 2])
  podium([[8, -57], [25.8, -57], [25.8, -44], [8, -44]], 54, [17, -50], [2, 3])

  // ---------- materials ----------
  // Pale granite, blue glass in two blues (the faces' and the deeper corner
  // notches'), bright trim for the gable frames, roof ribs and wings, the
  // crown's pale glass, and grey flat roofs.
  return [
    { part: stone, material: finish('truist-granite', 0xeeeae2) },
    { part: windows, material: { ...PALETTE.window, color: 0x86a2bf } },
    { part: notch, material: windowVariant(2, 0x6587ae) },
    { part: panels, material: finish('truist-sign-panel', 0xb39a84) },
    { part: roof, material: { ...PALETTE.glass, color: 0xc8d8e4 } },
    { part: sign, material: finish('neon-truist-white', 0xf4f2f9) },
  ]
}

async function save(detail: boolean, maxTriangles: number, maxBytes: number) {
  const parts = build(detail)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > maxTriangles) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Truist Center', parts, {
    license: 'CC0-1.0', bearing: 48, elevation: 0, height: 200,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  })
  if (glb.length > maxBytes) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/truist-center-charlotte${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

await save(false, 6500, 256000)
await save(true, 40000, 1500000)
