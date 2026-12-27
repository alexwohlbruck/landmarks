/**
 * Truist Center (formerly Hearst Tower, 2002, Smallwood, Reynolds, Stewart,
 * Stewart), 214 N Tryon St, Charlotte — original procedural geometry, CC0-1.0.
 * bun generators/truist-center-charlotte.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * ground. Placed at bearing 48°, so the tower's faces, square to Uptown's
 * street grid, are square to this frame.
 *
 * A square tower of brown granite on the south half of the block. The middle of
 * each face rises to a flat parapet with small capped piers, over tall windows
 * with pointed tracery; a lower shoulder stands at each end. Between the faces
 * a glazed bay turns each corner, leaning out as it rises, under a silver cap
 * drawn out to a point. Behind the parapets a folded metal and glass roof peaks
 * at the middle of each side and falls in a fan of fins to every corner cap.
 * Podiums with a crenellated top fill the rest of the block north and south.
 *
 * What makes it recognisable, each drawn as plain geometry:
 * - the ribbed roof folding down to the corners between four flat-topped blocks;
 * - the four flared, pointed caps on the leaning glass corners;
 * - granite piers running the full height of each face, with 2, 3, 4, 3 and 2
 *   lights between them (grouped in the low model);
 * - the signs hung in front of the parapets.
 *
 * Evidence:
 * - Footprint: OSM's outline (way/131139746, height 200 m; published 659 ft,
 *   201 m, 47 floors). OSM's building:parts carry no heights.
 * - Lidar (Mecklenburg 2016, USGS 3DEP NC Phase 4, 0.5 m), turned into the
 *   tower's frame and folded over its four alike sides: centre 18.75 m south
 *   of the anchor; faces 24.2 to 25.8 m out; parapets 186 to 188 m; shoulders
 *   173 to 174 m; corner bays 168 to 170 m; the roof's top edge 198 m at mid
 *   side and 195 m at the corners; the ridges inside it 201 m where they cross;
 *   podiums 54 to 59 m.
 * - A joint fit of three cameras to that crown ("CLT Truistsignstory 302.jpg"
 *   from the east, "Truist Center Sign.jpg" from the north-west, "Truist Center
 *   Innovation Center November 2022.jpg" from the north-east; 1.1 to 1.6 px
 *   rms): blocks 22.2 +- 0.3 m wide, faces 31.9 +- 0.3 m, caps' points 25.4 +-
 *   0.2 m out, storeys 4.2 m, the glass corners leaning 3 cm per metre.
 * - Before December 2026 the model had four pointed gables and near-white
 *   stone, and its granite, not its glass, leaned out. No photo shows any of it.
 * - Estimated: the caps' thickness, the fins' depth, the roof's sunken courts
 *   (their depth is from lidar, their walls are plain), the entrance bay's size
 *   (OSM entrance node on the west face). The podiums' own glazed corners, with
 *   smaller caps of the same kind, are not drawn.
 * - The stone is the brown of the overcast photos, pulled to the palette's
 *   lightness; in full sun it looks beige.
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
 * two sides. White letters on tan boxes, here in the granite's colour, lit white.
 * - Letterforms: "Truist Financial logo.svg" (public domain, Wikimedia Commons).
 * - Photos (Wikimedia Commons, City Dweller 2, CC BY-SA 4.0): "CLT
 *   Truistsignstory 302.jpg" and "Truist Center Sign.jpg" by day; "Truist Center
 *   viewed from North Tryon St and East 5th St Late December 2025.jpg", "Truist
 *   Center December 2022.jpg" and "Truist Center Lights Mid April 2022.jpg" at
 *   night; "Truist Center Innovation Center November 2022.jpg" for the glass
 *   room. Flickr 54988952960 (David Becher, CC BY-SA 4.0) and 55177709135
 *   (xiquinho, CC BY 4.0), both December 2025; Flickr 54988664166 (David
 *   Becher, CC BY-SA 4.0) for the corner caps. "CLT Truistsignstory 302.jpg"
 *   reads the College Street sign, with the back of the Tryon Street one.
 * - Size, from the camera fit: TRUIST 22.7 +- 0.3 m wide with letters 4.2 m
 *   high, their feet at 183.0 +- 0.3 m; the monogram 7.4 +- 0.1 m square,
 *   centred at 186.5 +- 0.3 m. Both hang 1.6 m in front of the granite.
 * - Lines of light run up the glazed corners and round their heads. They change
 *   colour (purple in 2022, red in December 2025) and are drawn in the signs'
 *   white. The glass room on the north podium, with a flat roof edge where the
 *   crenellations were, is sized by eye from the two photos that show it.
 * Windows hidden between the tower and its podiums are gone, to pay for the
 * signs; flat roofs share the crown's finish.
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
  // Parts. Stone is the granite; metal the silver caps,
  // fins, posts and frames; windows the blue glass of the faces, notch the deeper
  // blue of the corner bays; roof the folded roof and the flat ones.
  const stone = new Part(), metal = new Part(), windows = new Part(), notch = new Part()
  const roof = new Part(), sign = new Part()
  const LEAN = .031 // how far the glazed corners lean out, metres per metre of height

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
  // Storeys are grouped three to a panel (STYLE.md, Windows): blue glass
  // between the piers, granite spandrels between groups. Groups count from
  // the ground, so they line up on every face.
  const FLOOR = 4.2, GROUP = detail ? FLOOR : 3 * FLOOR, SPANDREL = detail ? .9 : 2.1
  const groups = (z0: number, z1: number): [number, number][] => {
    const out: [number, number][] = []
    for (let g = Math.floor(z0 / GROUP); g * GROUP < z1; g++) {
      const lo = Math.max(g * GROUP + SPANDREL / 2, z0 + .3), hi = Math.min((g + 1) * GROUP - SPANDREL / 2, z1 - .3)
      if (hi - lo >= 1.8) out.push([lo, hi])
    }
    return out
  }

  // ---------- the tower ----------
  // All four sides are alike. On a side, u runs along the wall to the
  // reader's right and w is the distance out from the tower's centre.
  const TY = -18.75 // tower centre, south of the anchor (lidar)
  const T = (p: XY): XY => [p[0], p[1] + TY]
  const C = T([0, 0])
  const at3 = (s: number, u: number, w: number, z: number): V => [...T(rot([u, -w], s)), z] as V
  const dir = (s: number, u: number, w: number, z = 0): V => unit([...rot([u, -w], s), z] as V)
  /** A wall between two points of a side's plan, facing the reader when it runs to their right. */
  const run = (part: Part, s: number, a: XY, b: XY, z0: number, z1: number) =>
    part.quad(at3(s, a[0], a[1], z0), at3(s, b[0], b[1], z0), at3(s, b[0], b[1], z1), at3(s, a[0], a[1], z1))

  // The granite: a centre bay, two bays beside it and a lower shoulder bay at
  // each end, stepping back 0.5 m each time (the real wall bows by as much),
  // with a pier over every step.
  const SHOULDER = 16, BLOCK = 11.2
  const W_MID = 25.2, W_SIDE = 24.7, W_END = 24.2, PROUD_PIER = .55
  const Z_FOOT = 58       // the glazed corners stand on the podiums
  const Z_CORNER = 168.5  // and end here, under the pointed caps
  const Z_SHOULDER = 173, Z_BLOCK = 186, Z_MID = 187.3, Z_DECK = 184.3
  const PIERS: [number, number, number, number, number][] = [ // u0, u1, back, front, top
    [2.8, 4.9, W_SIDE, W_MID + PROUD_PIER, 187.4],
    [9.15, BLOCK, W_END, W_SIDE + PROUD_PIER, 186.4],
    [14.1, SHOULDER, W_END, W_END + PROUD_PIER, 173.6],
  ]
  /** The bays, right of the centre line: extent, wall plane, real and grouped lights, and the tall top light. */
  const SIDE_BAYS = [
    { u0: -2.8, u1: 2.8, w: W_MID, n: detail ? 4 : 2, top: [171.3, 183.4] },
    { u0: 4.9, u1: 9.15, w: W_SIDE, n: detail ? 3 : 2, top: [171.3, 183.4] },
    { u0: BLOCK, u1: 14.1, w: W_END, n: detail ? 2 : 1, top: [158.8, 170.4] },
  ]

  /** A granite pier with bevelled edges, and its pale cap. */
  function pier(s: number, u0: number, u1: number, back: number, front: number, z0: number, z1: number) {
    const B = .45, plan: XY[] = [[u0, back], [u0, front - B], [u0 + B, front], [u1 - B, front], [u1, front - B], [u1, back]]
    for (let i = 0; i < 5; i++) run(stone, s, plan[i], plan[i + 1], z0, z1)
    // where it stands above the parapet, its back shows
    run(stone, s, [u1, back], [u0, back], z1 > Z_BLOCK ? Z_BLOCK : Z_SHOULDER, z1)
    // the cap: a block a little wider than the pier, reaching back over the parapet
    const O = .15, H = 1, a = u0 - O, b = u1 + O, f = front + O, k = back - 1.2
    const c: XY[] = [[a, k], [a, f], [b, f], [b, k]]
    c.forEach((p, i) => run(metal, s, p, c[(i + 1) % 4], z1, z1 + H))
    metal.quad(at3(s, a, f, z1 + H), at3(s, b, f, z1 + H), at3(s, b, k, z1 + H), at3(s, a, k, z1 + H))
    if (detail) metal.quad(at3(s, a, k, z1), at3(s, b, k, z1), at3(s, b, f, z1), at3(s, a, f, z1))
  }

  const DOOR = 4.8, DOOR_H = 13.4
  for (let s = 0; s < 4; s++) {
    const west = s === 3
    const plane = (w: number) => { const c = T(rot([0, -w], s)); return face(c, c, 0, 200, rot([1, 0], s)) }
    // the stepped wall; each step is under a pier
    for (const g of [-1, 1]) {
      const seg = (u0: number, u1: number, w: number, z0: number, z1: number) =>
        g > 0 ? run(stone, s, [u0, w], [u1, w], z0, z1) : run(stone, s, [-u1, w], [-u0, w], z0, z1)
      seg(0, 3.85, W_MID, 0, Z_MID)
      seg(3.85, 10.1, W_SIDE, 0, Z_BLOCK)
      seg(10.1, SHOULDER, W_END, 0, Z_SHOULDER)
      for (const [u0, u1, back, front, top] of PIERS) g > 0 ? pier(s, u0, u1, back, front, 0, top) : pier(s, -u1, -u0, back, front, 0, top)
      // the walls that turn the shoulder's and the block's ends, back into the roof
      const end = (u: number, w0: number, w1: number, z0: number, z1: number) =>
        g > 0 ? run(stone, s, [u, w0], [u, w1], z0, z1) : run(stone, s, [-u, w1], [-u, w0], z0, z1)
      end(SHOULDER, W_END, 18, Z_FOOT - 1, Z_SHOULDER)
      end(BLOCK, W_SIDE, 15, Z_SHOULDER - 2, Z_BLOCK - 1)
      // two storeys of windows look out over the shoulder
      for (const [lo, hi] of [[176.4, 179.2], [180.3, 183.3]]) for (let k = 0; k < (detail ? 3 : 2); k++) {
        const d = detail ? .95 : 1.5, w0 = 23.9 - k * (detail ? 1.45 : 2.1), u = g * (BLOCK + PROUD)
        const a: XY = [u, w0], b: XY = [u, w0 - d]
        run(windows, s, g > 0 ? a : b, g > 0 ? b : a, lo, hi)
      }
      // parapets: their backs, and the flat roofs behind
      const flat = (part: Part, u0: number, u1: number, w0: number, w1: number, z: number) => {
        const [a, b] = g > 0 ? [u0, u1] : [-u1, -u0]
        part.quad(at3(s, a, w1, z), at3(s, b, w1, z), at3(s, b, w0, z), at3(s, a, w0, z))
      }
      const back = (u0: number, u1: number, w: number, z0: number, z1: number) =>
        g > 0 ? run(stone, s, [u1, w], [u0, w], z0, z1) : run(stone, s, [-u0, w], [-u1, w], z0, z1)
      flat(roof, 0, BLOCK - .7, 15, W_SIDE - .8, Z_DECK)
      flat(stone, 0, 3.85, W_SIDE - .8, W_MID, Z_MID); back(0, 3.85, W_SIDE - .8, Z_DECK, Z_MID)
      flat(stone, 3.85, BLOCK, W_SIDE - .8, W_SIDE, Z_BLOCK); back(3.85, BLOCK - .7, W_SIDE - .8, Z_DECK, Z_BLOCK)
      if (g > 0) run(stone, s, [3.85, W_MID], [3.85, W_SIDE - .8], Z_BLOCK, Z_MID)
      else run(stone, s, [-3.85, W_SIDE - .8], [-3.85, W_MID], Z_BLOCK, Z_MID)
      // the block's side parapet, a metre lower than its front
      flat(stone, BLOCK - .7, BLOCK, 15, W_SIDE - .8, Z_BLOCK - 1)
      if (g > 0) { run(stone, s, [BLOCK - .7, 15], [BLOCK - .7, W_SIDE - .8], Z_DECK, Z_BLOCK - 1); run(stone, s, [BLOCK, W_SIDE], [BLOCK, W_SIDE - .8], Z_BLOCK - 1, Z_BLOCK) }
      else { run(stone, s, [-BLOCK + .7, W_SIDE - .8], [-BLOCK + .7, 15], Z_DECK, Z_BLOCK - 1); run(stone, s, [-BLOCK, W_SIDE - .8], [-BLOCK, W_SIDE], Z_BLOCK - 1, Z_BLOCK) }
      run(stone, s, g > 0 ? [BLOCK, W_SIDE - .8] : [-BLOCK + .7, W_SIDE - .8], g > 0 ? [BLOCK - .7, W_SIDE - .8] : [-BLOCK, W_SIDE - .8], Z_BLOCK - 1, Z_BLOCK)
      flat(roof, BLOCK, SHOULDER, 18, W_END, Z_SHOULDER)
      // small pins along the parapets
      if (detail) for (const [u, w, z] of [[1, W_MID, Z_MID], [6.3, W_SIDE, Z_BLOCK], [7.75, W_SIDE, Z_BLOCK], [12.65, W_END, Z_SHOULDER]]) {
        const p: XY[] = [[g * u - .25, w - .5], [g * u - .25, w + .1], [g * u + .25, w + .1], [g * u + .25, w - .5]]
        p.forEach((q, i) => run(metal, s, q, p[(i + 1) % 4], z - 1.2, z + .7))
        metal.quad(at3(s, ...p[1], z + .7), at3(s, ...p[2], z + .7), at3(s, ...p[3], z + .7), at3(s, ...p[0], z + .7))
      }
    }
    // windows, and the tall top lights with their pointed tracery
    for (const g of [-1, 1]) for (const [i, bay] of SIDE_BAYS.entries()) {
      if (i === 0 && g < 0) continue
      const F = plane(bay.w), [u0, u1] = g > 0 ? [bay.u0, bay.u1] : [-bay.u1, -bay.u0]
      const gap = detail ? .35 : .55, light = (u1 - u0 - .2 - gap * (bay.n - 1)) / bay.n
      const row = (lo: number, hi: number) => {
        for (let k = 0; k < bay.n; k++) panel(windows, F, u0 + .1 + k * (light + gap), u0 + .1 + k * (light + gap) + light, lo, hi)
      }
      // The podiums stand close to the north-east and south-west faces and hide them up to their roofs.
      for (const [lo, hi] of groups(0, bay.top[0] - .7)) {
        if (s % 2 === 0 && hi < 54) continue
        if (west && i < 2 && lo < DOOR_H) { if (i === 1 && hi - DOOR_H - 2.2 > 2) row(DOOR_H + 2.2, hi); if (i === 0 && hi - DOOR_H - 2.2 > 2) row(DOOR_H + 2.2, hi); continue }
        row(lo, hi)
      }
      const [z0, z1] = bay.top, m = (u0 + u1) / 2
      row(z0, z1)
      const spread = i === 0 ? .7 : 0, spring = z1 - (i === 0 ? 6.4 : 5)
      for (const h of [-1, 1]) {
        const a = h < 0 ? u0 : u1, b = m + h * spread
        if (detail) rib(stone, P(F, a, spring), P(F, b, z1), F.n, .4, .4)
        else { // a flat strip from afar
          const q = [P(F, a, spring - .8, .12), P(F, a, spring + .8, .12), P(F, b + h * .25, z1, .12), P(F, b - h * .25, z1, .12)]
          triFacing(stone, q[0], q[1], q[2], F.n); triFacing(stone, q[0], q[2], q[3], F.n)
        }
      }
    }
    if (west) {
      // The main entrance (OSM's entrance node): a tall glazed bay in a granite frame under a canopy.
      const F = plane(W_MID)
      panel(windows, F, -DOOR, DOOR, 0, DOOR_H)
      raised(metal, [P(F, -DOOR - 1.4, DOOR_H), P(F, DOOR + 1.4, DOOR_H), P(F, DOOR + 1.4, DOOR_H + 1.6), P(F, -DOOR - 1.4, DOOR_H + 1.6)], F.n, 2.2)
    }

    // The corner to the right of this side. Up to the podium roofs it is a
    // plain corner with glazed bays; above, a glass bay that leans out going
    // up, from 3.5 m behind the granite to flush with it.
    const H0 = W_END, corner0: XY[] = [[SHOULDER, H0], [H0 - .5, H0]]
    run(stone, s, corner0[0], corner0[1], 0, Z_FOOT)
    run(stone, s, [H0 - .5, H0], [H0, H0 - .5], 0, Z_FOOT)
    run(stone, s, [H0, H0 - .5], [H0, SHOULDER], 0, Z_FOOT)
    cap(roof, [T(rot([SHOULDER, -H0], s)), T(rot([H0 - .5, -H0], s)), T(rot([H0, -H0 + .5], s)), T(rot([H0, -SHOULDER], s))], Z_FOOT, T(rot([SHOULDER, -SHOULDER], s)))
    const F0 = plane(H0)
    for (const [lo, hi] of groups(0, Z_FOOT)) for (const k of [0, 1]) for (const g of [0, 1]) {
      // this side's right end and the next side's left end, less what a podium hides
      if ((s + g) % 2 === 0 && hi < 54) continue
      const a = 17 + k * 3.4, b = a + 2.6
      if (!g) panel(notch, F0, a, b, lo, hi)
      else { const c = T(rot([H0, 0], s)); panel(notch, face(c, c, 0, 200, rot([0, 1], s)), -b, -a, lo, hi) }
    }
    const lean = (z: number) => 24 - LEAN * (166.6 - z), g0 = lean(Z_FOOT), g1 = lean(Z_CORNER), IN = SHOULDER - .1
    for (const flip of [false, true]) {
      const q = (u: number, w: number, z: number) => flip ? at3(s, w, u, z) : at3(s, u, w, z)
      const out = flip ? dir(s, 1, 0) : dir(s, 0, 1)
      const quad = (part: Part, a: V, b: V, c: V, d: V) => { triFacing(part, a, b, c, out); triFacing(part, a, c, d, out) }
      quad(notch, q(IN, g0, Z_FOOT), q(g0, g0, Z_FOOT), q(g1, g1, Z_CORNER), q(IN, g1, Z_CORNER))
      // floor lines, and the silver post up the corner
      for (let g = Math.ceil(Z_FOOT / GROUP); g * GROUP < Z_CORNER - 4; g++) {
        const z = g * GROUP, h = detail ? .4 : .5, a = lean(z - h) + PROUD, b = lean(z + h) + PROUD
        quad(stone, q(IN, a, z - h), q(a, a, z - h), q(b, b, z + h), q(IN, b, z + h))
      }
      const PW = 1, a = g0 + .12, b = g1 + .12
      quad(metal, q(a - PW, a, Z_FOOT), q(a, a, Z_FOOT), q(b, b, Z_CORNER - 2), q(b - PW, b, Z_CORNER - 2))
      // The cap: a silver band whose top edge turns up into a point thrown out from the corner.
      const A = q(IN, g1, 166.4), B = q(24.05, 24.05, 165.4), tip = q(25.4, 25.4, 170.9), K = q(22, 24.5, Z_CORNER), D = q(IN, 24.5, Z_CORNER)
      triFacing(metal, A, B, K, out); triFacing(metal, B, tip, K, out); triFacing(metal, A, K, D, out)
    }
    const top = (u: number, w: number) => at3(s, u, w, Z_CORNER)
    for (const [a, b] of [[[SHOULDER - .1, 24.5], [22, 24.5]], [[22, 24.5], [24.5, 22]], [[24.5, 22], [24.5, SHOULDER - .1]]] as [XY, XY][])
      triFacing(roof, top(15.9, 15.9), top(...a), top(...b), [0, 0, 1])
    triFacing(metal, top(22, 24.5), at3(s, 25.4, 25.4, 170.9), top(24.5, 22), dir(s, -1, -1, 1))
  }

  // ---------- the roof ----------
  // Metal and glass, folded: each side's top edge peaks at its middle and
  // sinks to the corners, and from there the roof falls to the corner bays,
  // steeply behind the granite block and less so along the corner. Fins run
  // down each half from the corner fold and the top edge, all parallel.
  // Inside the top edge are four sunken courts between two crossing ridges.
  const M: V = [0, 13.8, 198.2], K: V = [12.8, 12.8, 195], J: V = [0, 16.8, 184], H: V = [21.6, 21.6, Z_CORNER], LOW: V = [11.3, 21.8, Z_CORNER]
  const plane3 = (a: V, b: V, c: V) => { const n = normal(a, b, c); return (u: number, z: number) => (dot3(n, a) - n[0] * u - n[2] * z) / n[1] }
  const upper = plane3(M, K, J), lower = plane3(K, H, J)
  /** How far out the roof stands at (u, z), u > 0; the fold between the two planes runs from K to J. */
  const surface = (u: number, z: number) => z > 184 + 11 * u / 12.8 ? upper(u, z) : lower(u, z)
  const COURT = 10.7, ARM = 1.3, FLOOR_Z = 191.7, APEX = 201
  for (let s = 0; s < 4; s++) for (const g of [-1, 1]) {
    const q = ([u, w, z]: V): V => at3(s, g * u, w, z)
    const out = dir(s, g * .15, .9, .35)
    triFacing(roof, q(M), q(K), q(J), out)
    triFacing(roof, q(K), q(H), q(J), out)
    triFacing(roof, q(J), q(H), q(LOW), out)
    // the fins: from the corner fold, then from the top edge, down to the granite
    const starts: V[] = []
    for (const z of detail ? [194.6, 190.5, 186.3, 182.2, 178.3, 174.3] : [194.6, 190.5, 186.3, 182.2, 178.3]) { const k = 12.8 + (195 - z) * 8.8 / 26.5; starts.push([k - .25, 0, z]) }
    for (const u of [9.5, 6.2, 2.9]) starts.push([u, 0, 198.2 - u * .25 - .4])
    for (const [u, , z] of starts) {
      // each falls 1 m for .3 m along and .44 m out, as far as the deck, the shoulder or the corner bay
      let z1 = z
      while (z1 > Z_CORNER + .3) {
        const v = u - .3 * (z - z1), w = surface(Math.max(v, 0), z1)
        if (v < BLOCK ? z1 < Z_DECK || w > W_SIDE - 1 : v < SHOULDER && z1 < Z_SHOULDER) break
        z1 -= .1
      }
      const v = u - .3 * (z - z1), a = q([u, surface(u, z), z]), b = q([v, surface(v, z1), z1])
      // a fin of triangular section, its upper end sunk in the fold
      const n = dir(s, g * .15, .9, .35), side = unit(cross3(n, add(b, a, -1))), W = detail ? .3 : .45, D = detail ? .8 : .95
      const f = (p: V, x: number, d: number) => add(add(p, side, x), n, d), down = unit(add(b, a, -1))
      for (const h of [-1, 1]) {
        const m = unit(add(n, side, 2 * h))
        triFacing(metal, f(a, h * W, -.3), f(b, h * W, -.3), f(b, 0, D), m); triFacing(metal, f(a, h * W, -.3), f(b, 0, D), f(a, 0, D), m)
        if (detail || h > 0) { const e = h > 0 ? b : a; triFacing(metal, f(e, -W, -.3), f(e, W, -.3), f(e, 0, D), add([0, 0, 0], down, h)) }
      }
    }
    // the rim, its inner wall, and this half of the ridge to the centre
    const up: V = [0, 0, 1], I: V = [COURT, COURT, 195], R: V = [ARM, COURT, 198.2 + (APEX - 198.2) * .22], RM: V = [0, COURT, R[2]], X: V = [ARM, ARM, APEX - .3], O: V = [0, 0, APEX]
    triFacing(roof, q(M), q(K), q(I), up); triFacing(roof, q(M), q(I), q(R), up); triFacing(roof, q(M), q(R), q(RM), up)
    triFacing(roof, q(RM), q(R), q(X), up); triFacing(roof, q(RM), q(X), q(O), up)
    const drop = (p: V): V => [p[0], p[1], FLOOR_Z]
    const inner = dir(s, 0, -1), arm = dir(s, g, 0)
    triFacing(roof, q(I), q(R), q(drop(I)), inner); triFacing(roof, q(R), q(drop(R)), q(drop(I)), inner)
    triFacing(roof, q(R), q(X), q(drop(X)), arm); triFacing(roof, q(R), q(drop(X)), q(drop(R)), arm)
    triFacing(roof, q(drop(X)), q(drop(R)), q(drop(I)), up)
  }

  // ---------- the signs ----------
  // Each hangs in front of the parapet: white letters on a tan box, TRUIST
  // towards Tryon (north-west) and College (south-east) Streets, the monogram
  // on the other two sides.
  for (let s = 0; s < 4; s++) {
    const c0 = T(rot([0, -25.35], s)), F = face(c0, c0, 0, 200, rot([1, 0], s))
    const text = s % 2 === 1
    const S = text ? { half: 11.4, z0: 182.7, z1: 186.8, zm: 185.1, w: 22.7, uw: 177.4, um: 88.7, vm: 28.95, d: WORD }
      : { half: 3.7, z0: 182.8, z1: 190.2, zm: 186.5, w: 7.4, uw: 58.2, um: 220.92, vm: 28.97, d: MONOGRAM }
    const BOX = 1, DEPTH = .45, k = S.w / S.uw
    const c = [[-S.half, S.z0], [S.half, S.z0], [S.half, S.z1], [-S.half, S.z1]].map(([u, z]) => P(F, u, z))
    raised(stone, c, F.n, BOX)
    stone.quad(c[3], c[2], c[1], c[0])
    extrudeRings(sign, svgRings(S.d, 4, detail ? .05 : .9), DEPTH, (u, v, w) => P(F, (u - S.um) * k, S.zm - (v - S.vm) * k, BOX + w), detail ? sign : null)
  }
  // White lines of light up the glazed corners and round their caps.
  const glow = (a: V, b: V, out: V, w: number) => {
    const side = unit(cross3(add(b, a, -1), out)), lo = -.15
    const ring = (p: V) => [add(add(p, side, -w / 2), out, lo), add(add(p, side, -w / 2), out, w), add(add(p, side, w / 2), out, w), add(add(p, side, w / 2), out, lo)]
    const A = ring(a), B = ring(b), n = [add([0, 0, 0], side, -1), out, side] as V[]
    n.forEach((m, i) => { triFacing(sign, A[i], A[i + 1], B[i + 1], m); triFacing(sign, A[i], B[i + 1], B[i], m) })
  }
  for (let s = 0; s < 4; s++) {
    const w = detail ? .3 : .45, g0 = 24.1 - LEAN * (166.6 - Z_FOOT)
    glow(at3(s, g0, g0, Z_FOOT), at3(s, 24.1, 24.1, 165.6), dir(s, 1, 1), w)
    if (detail) glow(at3(s, SHOULDER, 24.5, Z_CORNER), at3(s, 22, 24.5, Z_CORNER), dir(s, 0, 1), w)
    glow(at3(s, 22, 24.5, Z_CORNER), at3(s, 25.3, 25.35, 170.8), dir(s, 0, 1), w)
    if (detail) glow(at3(s, 24.5, 22, Z_CORNER), at3(s, 24.5, SHOULDER, Z_CORNER), dir(s, 1, 0), w)
    glow(at3(s, 25.35, 25.3, 170.8), at3(s, 24.5, 22, Z_CORNER), dir(s, 1, 0), w)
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
        const half = len / 2 - 1.5, bar = (a: XY, b: XY, w: number) => rib(metal, P(F, a[0], a[1], PROUD), P(F, b[0], b[1], PROUD), F.n, w, .15)
        panel(windows, F, -half, half, ROOM, z1 - 1.2)
        raised(metal, [P(F, -half, ROOM - 5), P(F, half, ROOM - 5), P(F, half, ROOM), P(F, -half, ROOM)], F.n, .8)
        raised(metal, [P(F, -len / 2, z1 - 1.2), P(F, len / 2, z1 - 1.2), P(F, len / 2, z1 + .4), P(F, -len / 2, z1 + .4)], F.n, .8)
        for (const u of [-.5, 0, .5]) bar([u * half, ROOM], [u * half, z1 - 1.2], .4)
        if (detail) for (const sg of [-1, 1]) bar([0, z1 - 2], [sg * half, z1 - 7], .7)
        return
      }
      // the crenellations: caps 1.4 m wide, 3.2 m tall, every second pier
      for (let k = 0; k <= bays; k += 2) {
        const m = -len / 2 + k * bay, s0 = Math.max(-len / 2, m - 1.1), s1 = Math.min(len / 2, m + 1.1)
        raised(stone, [P(F, s0, z1 - 6), P(F, s1, z1 - 6), P(F, s1, z1 + 4.5), P(F, s0, z1 + 4.5)], F.n, .8)
        // its top and back, so the cap reads as a block from above
        stone.quad(P(F, s1, z1), P(F, s0, z1), P(F, s0, z1 + 4.5), P(F, s1, z1 + 4.5))
        metal.quad(P(F, s0, z1 + 4.5), P(F, s1, z1 + 4.5), P(F, s1, z1 + 4.5, .8), P(F, s0, z1 + 4.5, .8))
      }
    })
    cap(roof, ring, z1, c)
  }
  podium([[-27.8, 7.2], [28, 7.2], [28.1, 48.9], [21.5, 56.7], [-22, 56.2], [-21.9, 50.3], [-27.6, 50.3]], 57, [0, 33], [0], 3)
  podium([[-27.9, -57], [8, -57], [8, -44], [-27.9, -44]], 55, [-10, -50], [1, 2])
  podium([[8, -57], [25.8, -57], [25.8, -44], [8, -44]], 54, [17, -50], [2, 3])

  // ---------- materials ----------
  // Brown granite, which also makes the signs' boxes; blue glass in two blues
  // (the faces' and the deeper corner bays'); silver for the caps, fins and
  // posts; grey for the folded roof and the flat ones.
  return [
    { part: stone, material: finish('truist-granite', 0xb9a28f) },
    { part: windows, material: { ...PALETTE.window, color: 0x86a2bf } },
    { part: notch, material: windowVariant(2, 0x6587ae) },
    { part: metal, material: finish('truist-silver', 0xdde4e2) },
    { part: roof, material: { ...PALETTE.glass, color: 0xa7b3b9 } },
    { part: sign, material: finish('neon-truist-white', 0xf4f2f9) },
  ]
}

async function save(detail: boolean, maxTriangles: number, maxBytes: number) {
  const parts = build(detail)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > maxTriangles) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Truist Center', parts, {
    license: 'CC0-1.0', bearing: 48, elevation: 0, height: 201,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  })
  if (glb.length > maxBytes) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/truist-center-charlotte${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

await save(false, 6500, 256000)
await save(true, 40000, 1500000)
