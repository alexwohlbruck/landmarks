/**
 * Michigan Stadium, "the Big House" (1927, Bernard L. Green for the Osborn
 * Engineering Co.; 2010 renovation by HNTB with Workshop Architects), Ann
 * Arbor, Michigan — original procedural geometry, CC0-1.0, no textures.
 *   bun generators/a2-michigan-stadium.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the field runs
 * north-south). The anchor is the area centroid of the outline, OSM
 * way/40976130 (outer of relation/1637002), 42.2658778, -83.7487018. The
 * field's centre is 1.76 m east and 0.62 m north of it.
 *
 * z = 0 is the field. The bowl is dug into the ground: the street outside
 * stands 13 m above the field on the west (Main Street), 10.5 m on the east
 * and 15-16 m at the two ends (lidar ground returns just outside the
 * outline). The 2016 lidar and Mapterhorn both show the pit, so the map's
 * terrain already holds the field at the bottom of the bowl and the model
 * needs no `elevation`: the map puts y = 0 on the lowest ground under the
 * model, which is the field. (Checked: `terrain.ts check --elevation -13`,
 * the street's depth, buries 95% of the model's tops by up to 13 m.) The outer walls run down to z = 0 and sink into
 * the berm, as STYLE.md asks of uphill walls.
 *
 * What makes it the Big House, from the photos:
 *  1. One huge, shallow, unbroken bowl of blue bleachers, round-ended, with
 *     no upper deck (Lectrician2 aerial; Ken Lund, field level).
 *  2. The 2010 side structures: a long block of navy suites and press box
 *     along each sideline, held at each end by tall red-brick towers with
 *     tall arched windows (aerial; Dwight Burdette from the south-west;
 *     Michael Barera 251, the west face on Main Street).
 *  3. The two video boards of 2023 over the end rims: navy slabs wider than
 *     half the end, on eight pale columns, a great maize block M on the back
 *     and the screens towards the field (GoBlue9, September 2023).
 *  4. The low navy fascia ringing the rim at the two ends, over the open
 *     steel concourse, the bowl barely rising above the street outside
 *     (Barera 248; Ken Lund).
 *  5. Brick: the outer arcade on Main Street, the east wing's big arched
 *     windows (Barera 251; Bgirardot) and the low brick wall round the
 *     field (Ken Lund, field level).
 *
 * Sources:
 * - Plan: OSM relation/1637002 (outer way/40976130, inner field
 *   way/118928958), the bowl part relation/21070731 (outer
 *   way/1535859829), the side structures way/560433245 (west) and
 *   way/560433244 (east), the boards way/560433246 (south) and
 *   way/560433247 (north). The bowl is drawn in 64 steps about the field's
 *   centre: RF the field edge (OSM inner), RR the bowl's outer edge (OSM
 *   part), RO the outline (OSM).
 * - Heights: USGS 3DEP lidar, USGS_LPC_MI_31Co_Washtenaw_2016_LAS_2019
 *   (flight 2016, after the 2010 renovation), 1 m grid. Measured: the field
 *   (z 0); the rake (a near-straight profile, z = top * t^p, p 1.1
 *   along the sides, 1.0 at the north end, 1.15 at the south); the top row
 *   per step (HT0: 21-22 m along the sidelines, 23-26 m at the ends, where
 *   the fascia rises over it; drawn level at 21.5 and 24.5 m); the
 *   west and east main blocks 40.5-40.7 m with a raised middle to 43.3 m
 *   on the west; the four brick end towers 45.2-45.9 m; the west arcade
 *   35.4-36.7 m; the east brick wing 35.3-36.7 m; the east stair tower
 *   45.8 m.
 *   The suites' field faces from OSM, checked against the lidar edge.
 * - Published: opened 1927; capacity 107,601 (OSM, Wikipedia); the 2010
 *   renovation added the two side structures (Wikipedia, "Michigan
 *   Stadium").
 * - The boards (changed in both models, December 2026; the first version
 *   had those of 2011-2022). Published in the press of August 2023 (Sports
 *   Video Group and others): 179 by 62 ft over all (54.6 x 18.9 m), screens
 *   152 by 55 ft (46.3 x 16.8 m). Estimated from two photos: the south
 *   board's field side (GoBlue9, 9 September 2023), its camera solved from
 *   the field's corners and lines alone, comes out 55.2 m wide with its foot
 *   at 26.7 m and its top at 45.7 m; the north board's back (GoBlue9,
 *   1 September 2023) has its foot 0.8 m over the bowl's rim, which the lidar
 *   puts at 26 m. Drawn: foot 26.8 m, top 45.7 m, both good to about 1 m (a
 *   solve that also uses the suites' roof corner fits worse and says 2 to
 *   3 m lower). The back is the NORTH board: the gate signs under it read 36,
 *   34, 33, 32 from left to right, and the sections count clockwise. From
 *   it: eight columns 6.08 m apart, the outer two 2.2 m and the others
 *   1.5 m thick, and the M, 19.2 x 13.65 m and its outline.
 *   Assumed: the same columns under the south board, of which no photo from
 *   outside after 2023 was found; the depth (3.2 m, as OSM's footprints of
 *   the older boards); the centres (those footprints'). The south board's M
 *   rests on photos of the older board: Lectrician2, 2021; Barera 248, 2013.
 * - Estimated: the fascia's depth (4 m) and the concourse
 *   recess under it (2.5 m); the suite glazing bands (three, from the
 *   aerial); the arched windows' pitch and sizes (Barera 251, Bgirardot);
 *   the field wall (1.5 m, Ken Lund, lidar).
 * - Left out of the low model: the field and the ground (the map's), aisles and rails, the
 *   painted maize M in the east stands, the "MICHIGAN STADIUM" lettering on
 *   the boards, flags, rooftop plant, the Circle of Champions
 *   colonnade and the brick gate piers outside the outline.
 *
 * Photos (Wikimedia Commons; EVIDENCE):
 * - Lectrician2, "Michigan Stadium Aerial.jpg", CC BY-SA 4.0 (drone, from
 *   the south).
 * - Chris Cafiero, "My experience of flying my drone around Michigan
 *   Stadium aka The Big House - 03.05.22 - was not good.webm", CC BY 3.0
 *   (drone, over the south-east tower looking north).
 * - Dwight Burdette, "Michigan Stadium and Crisler Arena, Ann Arbor,
 *   Michigan.JPG", CC BY 3.0 (from the south-west, far).
 * - Dwight Burdette, "Michigan Stadium at Night, University of Michigan,
 *   Ann Arbor, Michigan - panoramio.jpg", CC BY 3.0 (night, south-east).
 * - Michael Barera, "University of Michigan August 2013 248 (Michigan
 *   Stadium).jpg" and "... 251 (Michigan Stadium).jpg", CC BY-SA 4.0 (the
 *   south end and board; the west face on Main Street).
 * - Ken Lund, "Michigan Stadium, University of Michigan, Ann Arbor,
 *   Michigan (21556601710).jpg" and "(21718534636).jpg", CC BY-SA 2.0 (the
 *   south board from below; the bowl from field level).
 * - Bgirardot, "Michigan Stadium and Chrysler Arena, Ann Arbor, MI,
 *   January 6, 2014.JPG", CC0 (the east wing's arched windows).
 * - Ajay Suresh, "Michigan Stadium Entry (8295130075).jpg", CC BY 2.0.
 *
 * Doubts: the outer faces of the north-east and north-west towers are
 * seen only far off in the aerial; their windows are carried round from
 * the photographed faces. The board heights are from a photo, not lidar
 * (lidar gives only their tops).
 *
 * Detail model
 * ------------
 * models/a2-michigan-stadium.detail.glb (<= 40,000 triangles, 1.5 MB), drawn
 * from zoom 16: buildDetail() below. The low model is not touched by it.
 *
 * What it adds, and where each thing comes from:
 *  - The bowl in 28 steps (about three real rows each) on the low model's
 *    rake, cut by the 44 real aisles, 17 of them starting part of the way up
 *    (endpoints read from NAIP and the aerial, about 1 m). The walkway round
 *    the bowl at 75-79% of the rake with a portal beside each aisle over it,
 *    the paler upper rows (benches with the concrete between them), the dark
 *    chair rows high in the middle of the west stand, the white wheelchair
 *    decks of the east stand, and the players' tunnel at the 50-yard line.
 *    The treads stand up to 0.4 m over the low model's smooth rake: lower,
 *    the map's terrain came through them.
 *  - THE SEATS' BLOCK M: maize seats in the east stand, a block M (24.3 m
 *    along the stand, 16.5 m deep in plan, 25 rows) in a square frame (50.2 by
 *    38 m; the front bar 9 rows, the top bar 6, the sides 5.7 m). It reads
 *    upright from the field. Measured in the 2021 aerial (rows, shape) and
 *    NAIP (position). Seen unchanged on 23 October 2021 (Maize & Blue
 *    Nation). No later photo found shows these seats empty.
 *  - The suites from the 2018 photo across the field, scaled between the
 *    lidar's roof and top row: an open concourse, two glazed levels (the lower
 *    one an open terrace on the east), the west side's taller press box and its
 *    extra level, the blank navy top, floodlight racks on both roofs.
 *  - The four brick corners as two bodies each, a square corner tower and a
 *    curved wall: both are 45-46 m high, but a notch 2.7 m wide with its roof
 *    at 41 m runs in between them, over a glazed slot (lidar at all four;
 *    Barera 251). From the street it looks like a step in height. The low
 *    model fills it. Also their arched windows with navy panels, blind arches,
 *    flared cornices and four brick courses (Burdette, 13 cm proud).
 *  - The west arcade as a wall before a light well (lidar, NAIP), 17 deep
 *    arches a storey, tops at 22.4 and 33.2 m, upper sills at 26 m (Barera
 *    251 by the camera's pitch; the lidar's well floor is at 26). Really they
 *    are open to the well; here a dark back closes them at 1.5 m. The east
 *    wing's 14 glazed arches over 14 open ones with a balustrade, and the
 *    glazing above its roof (Burdette from the north-east).
 *  - On the boards' field sides (GoBlue9's photo of the south one; the north
 *    one is taken to be the same): a middle screen between two side panels,
 *    left blank, "MICHIGAN STADIUM" over them and a small M at each end; the
 *    columns' gusseted feet, which the north-west column lacks.
 *  - Under the ends' fascia: the open concourse 5 m deep with steel posts and
 *    braces, and two round brick rooms (aerial). Eight flagpoles an end.
 *
 * Camera: the aerial was solved from the towers, boards and field lines, but
 * misses its points by up to 30 px of 3840 and drapes the stands about 3 m
 * too far south, so it gives shapes and row counts and NAIP the positions.
 *
 * Estimated: the suites' levels (about 0.3 m), concourse depth, portal size
 * (2.3 m by three steps), lamp and post spacing, flagpole places, roof
 * plant, the depth of recesses, the light well's floor, the tower doors.
 * Simplified, for want of a seventh material: the seats' block M has the
 * boards' maize, though in 2021 it was a much paler cream yellow, and the
 * courses have the walls' brick, though they are darker. Club seats are two
 * long rows; the arches' reveals are navy, for the shade in them. Left out: aisle rails, trees, ticket
 * buildings and gate piers outside the outline, flags, the V trusses over the
 * end gates, the horizontal ribs of the fascia.
 *
 * Night: the maize is no longer `neon`, as the seats share it; the boards'
 * letters are floodlit instead. Screens are `window`, the lamps `neon-floodlight`.
 *
 * More photos (Wikimedia Commons; EVIDENCE):
 * - SecretName101, "View from box 20181006 125308.jpg", CC BY 4.0 (the west
 *   suites and portals from across the field).
 * - Maize & Blue Nation, "UM Northwestern 10.23.21 0016 (51628468694).jpg" and
 *   "UM Rutgers 09.25.21 973 (51524499580).jpg", CC BY 2.0 (the east suites,
 *   the maize seats, the boards' field side).
 * - Steven Depolo, "Big House Michigan Football Game vs Oregon State
 *   (21391804311).jpg", CC BY 2.0 (floodlights, 2015).
 * - GoBlue9, "New Michigan Stadium Video Scoreboard Facade.jpg" and "Michigan
 *   Stadium with Video Scoreboard.jpg", CC BY-SA 4.0 (the 2023 boards; the
 *   concourse steel).
 * - OSM's two footprints (version of July 2026) are still the older boards'
 *   and lie inside the new ones, so `replaces` still holds.
 */
import { Pen, strokes } from './lettering'
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'

const seats = new Part(), stone = new Part(), brick = new Part(), navy = new Part(), win = new Part(), maize = new Part()

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]

/** A triangle wound to face `hint`. */
function tri(p: Part, A: V3, B: V3, C: V3, hint: V3) {
  const n = cross(sub(B, A), sub(C, A))
  if (Math.hypot(...n) < 1e-9) return
  if (dot(n, hint) >= 0) p.tri(A, B, C)
  else p.tri(A, C, B)
}
/** A planar quad wound to face `hint`. */
function quad(p: Part, P: V3[], hint: V3) {
  tri(p, P[0], P[1], P[2], hint)
  tri(p, P[0], P[2], P[3], hint)
}

type P2 = [number, number]
const area2 = (r: P2[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const ccw = (r: P2[]) => (area2(r) < 0 ? [...r].reverse() : r)

/** Ear clipping for a simple polygon, counter-clockwise. */
function earcut(ring: P2[]): [number, number, number][] {
  const idx = ring.map((_, i) => i), out: [number, number, number][] = []
  const cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: P2, a: P2, b: P2, c: P2) => cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
      const a = ring[ia], b = ring[ib], c = ring[ic]
      if (cr(a, b, c) <= 1e-9) continue
      if (idx.some((j) => j !== ia && j !== ib && j !== ic && inside(ring[j], a, b, c))) continue
      out.push([ia, ib, ic])
      idx.splice(i, 1)
      cut = true
      break
    }
    if (cut) continue
    // what is left may be collinear points with no area: that is done
    if (Math.abs(area2(idx.map((i) => ring[i]))) < 1e-9) return out
    throw new Error(`earcut: no ear left with ${idx.length} vertices`)
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

/** A flat polygon at height z, facing up or down. */
function flat(p: Part, ring: P2[], z: number, up = true) {
  const r = ccw(ring)
  for (const [a, b, c] of earcut(r)) tri(p, [...r[a], z] as V3, [...r[b], z] as V3, [...r[c], z] as V3, [0, 0, up ? 1 : -1])
}

/** A vertical prism on a plan ring; `top` takes the roof; `under` closes the bottom too. */
function prism(side: Part, ring: P2[], z0: number, z1: number, top: Part = side, under = false) {
  const r = ccw(ring)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const n: V3 = [b[1] - a[1], a[0] - b[0], 0]
    quad(side, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], n)
  }
  flat(top, r, z1)
  if (under) flat(side, r, z0, false)
}

/** The outward edges of a ring (counter-clockwise), with their outward normals. */
function edges(ring: P2[]) {
  const r = ccw(ring)
  return r.map((a, i) => {
    const b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    return { a, b, L, n: [(b[1] - a[1]) / L, (a[0] - b[0]) / L] as P2 }
  })
}

/** A flat panel on a wall from a to b (plan), set 0.06 m proud along n. */
function panel(p: Part, a: P2, b: P2, n: P2, z0: number, z1: number) {
  const o = 0.06
  const A: V3 = [a[0] + n[0] * o, a[1] + n[1] * o, z0], B: V3 = [b[0] + n[0] * o, b[1] + n[1] * o, z0]
  quad(p, [A, B, [B[0], B[1], z1], [A[0], A[1], z1]], [n[0], n[1], 0])
}

/** A round-headed window: a panel of width w centred at c on the wall, jambs z0..z1, a semicircle on top. */
function arched(p: Part, c: P2, u: P2, n: P2, w: number, z0: number, z1: number) {
  const h = w / 2, o = 0.06
  const at = (s: number, z: number): V3 => [c[0] + u[0] * s + n[0] * o, c[1] + u[1] * s + n[1] * o, z]
  const hint: V3 = [n[0], n[1], 0]
  quad(p, [at(-h, z0), at(h, z0), at(h, z1), at(-h, z1)], hint)
  const seg = 8, ctr = at(0, z1)
  for (let i = 0; i < seg; i++) {
    const t0 = (i / seg) * Math.PI, t1 = ((i + 1) / seg) * Math.PI
    tri(p, ctr, at(h * Math.cos(t0), z1 + h * Math.sin(t0)), at(h * Math.cos(t1), z1 + h * Math.sin(t1)), hint)
  }
}

/** A vertical cylinder of `seg` sides. */
function column(p: Part, x: number, y: number, r: number, z0: number, z1: number, seg = 12) {
  for (let i = 0; i < seg; i++) {
    const a0 = (i / seg) * Math.PI * 2, a1 = ((i + 1) / seg) * Math.PI * 2
    const A: P2 = [x + r * Math.cos(a0), y + r * Math.sin(a0)], B: P2 = [x + r * Math.cos(a1), y + r * Math.sin(a1)]
    const m = (a0 + a1) / 2
    quad(p, [[A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], [A[0], A[1], z1]], [Math.cos(m), Math.sin(m), 0])
  }
}

// ---------------------------------------------------------------------------
// The bowl, about the field's centre, in 64 steps of 5.625 degrees
// counter-clockwise from east. RF the field edge, RR the bowl's outer edge,
// RO the outline (all OSM); HT the top of the stands (lidar).
const CX = 1.76, CY = 0.62
const RF = [30.0, 30.1, 30.5, 31.2, 32.3, 33.7, 35.7, 38.3, 41.8, 46.5, 52.8, 59.5, 62.3, 63.2, 62.3, 61.4, 60.9, 61.1, 61.8, 63.2, 65.3, 66.5, 65.7, 61.7, 55.7, 50.8, 47.1, 44.3, 42.2, 40.7, 39.6, 39.0, 38.7, 38.8, 39.3, 40.2, 41.6, 43.5, 46.0, 49.4, 53.8, 59.7, 64.6, 66.3, 65.8, 63.8, 62.2, 61.2, 60.8, 61.0, 61.8, 62.9, 62.9, 60.6, 55.4, 48.5, 43.1, 39.2, 36.4, 34.2, 32.6, 31.5, 30.6, 30.2]
const RR = [87.6, 87.9, 89.0, 91.1, 94.3, 98.5, 102.6, 107.2, 110.2, 118.4, 121.2, 122.4, 123.4, 123.7, 122.8, 122.4, 121.6, 122.0, 123.6, 125.1, 126.7, 127.1, 126.6, 126.1, 123.9, 115.5, 112.5, 108.2, 104.4, 100.5, 97.8, 96.2, 95.6, 95.9, 97.2, 100.3, 103.8, 107.8, 110.7, 113.9, 123.6, 125.9, 127.1, 128.4, 127.6, 126.8, 125.2, 123.8, 123.0, 123.5, 123.9, 125.2, 124.5, 123.9, 122.3, 120.0, 111.6, 107.8, 104.3, 99.8, 95.3, 91.9, 89.5, 88.1]
const RO = [110.5, 110.9, 112.4, 116.1, 118.9, 124.4, 127.6, 133.3, 133.9, 118.4, 121.2, 122.4, 123.4, 123.7, 122.8, 122.4, 121.6, 122.0, 123.6, 125.1, 126.7, 127.1, 126.6, 126.1, 123.9, 142.7, 138.0, 132.4, 118.9, 114.5, 112.3, 111.8, 111.1, 111.6, 111.9, 113.4, 117.4, 130.7, 137.0, 141.8, 123.6, 125.9, 127.1, 128.4, 127.6, 126.8, 125.2, 123.8, 123.0, 123.5, 123.9, 125.2, 124.5, 123.9, 122.3, 120.0, 118.1, 134.9, 129.5, 125.0, 120.4, 116.0, 113.0, 111.2]
const N = RF.length
const wrap = (k: number) => ((k % N) + N) % N
// the rim at the ends (where the bowl is the outline) and along the sides (under the suites)
const isEnd = (k: number) => RO[wrap(k)] - RR[wrap(k)] < 1
// one rim height for the ends and one for the sides, the lidar's medians
// (per step 21.0-22.0 m along the sides, 23.1-25.9 m at the ends): the top
// row is level all round, and the scatter is rails, flags and people
const HT = Array.from({ length: N }, (_, k) => (isEnd(k) ? 24.5 : 21.5))
const ang = (k: number) => (wrap(k) / N) * Math.PI * 2
const at = (k: number, r: number, z: number): V3 => [CX + r * Math.cos(ang(k)), CY + r * Math.sin(ang(k)), z]
const out = (k: number): V3 => [Math.cos(ang(k) + Math.PI / N), Math.sin(ang(k) + Math.PI / N), 0]
const inw = (k: number): V3 => mul(out(k), -1)

const WALL = 1.5 // the brick wall round the field (Ken Lund; lidar 1.7-2.0 m at the first row)
const FASCIA = 4.0, RECESS = 2.5 // the navy fascia at the ends, and the concourse under it
const BANDS = [0, 0.25, 0.5, 0.75, 1]
// the rake's curve, z = top * t^p, fitted to the lidar: near straight along
// the sides and at the north end, whose low rows stand ~0.9 m higher than
// the south end's
const rake = (kk: number) => (Math.sin(ang(kk)) > 0.5 ? 1.0 : Math.sin(ang(kk)) < -0.5 ? 1.15 : 1.1)
for (let k = 0; k < N; k++) {
  const k1 = k + 1, end = isEnd(k) && isEnd(k1)
  const top = (kk: number) => (isEnd(kk) ? HT[wrap(kk)] - 2.0 : HT[wrap(kk)]) // the top row
  const rt = (kk: number) => (isEnd(kk) ? RR[wrap(kk)] - 3.0 : RR[wrap(kk)]) // where it stands
  const rf = (kk: number) => RF[wrap(kk)]
  // the field wall
  quad(brick, [at(k, rf(k), 0), at(k1, rf(k1), 0), at(k1, rf(k1), WALL), at(k, rf(k), WALL)], inw(k))
  // the rake, in four bands
  const p = (kk: number, t: number): V3 => at(kk, rf(kk) + 0.6 + (rt(kk) - rf(kk) - 0.6) * t, WALL + (top(kk) - WALL) * Math.pow(t, rake(kk)))
  quad(seats, [at(k, rf(k), WALL), at(k1, rf(k1), WALL), p(k1, 0), p(k, 0)], [0, 0, 1])
  for (let i = 0; i < BANDS.length - 1; i++) {
    quad(seats, [p(k, BANDS[i]), p(k1, BANDS[i]), p(k1, BANDS[i + 1]), p(k, BANDS[i + 1])], add(inw(k), [0, 0, 2.5]))
  }
  if (end) {
    const RRk = RR[wrap(k)], RRk1 = RR[wrap(k1)], hk = HT[wrap(k)], hk1 = HT[wrap(k1)]
    // the walkway behind the top row, the fascia's inner face, its top, its outer face
    const ta = top(k), tb = top(k1)
    quad(stone, [p(k, 1), p(k1, 1), at(k1, RRk1 - 0.8, tb), at(k, RRk - 0.8, ta)], [0, 0, 1])
    quad(navy, [at(k, RRk - 0.8, ta), at(k1, RRk1 - 0.8, tb), at(k1, RRk1 - 0.8, hk1), at(k, RRk - 0.8, hk)], inw(k))
    quad(navy, [at(k, RRk - 0.8, hk), at(k1, RRk1 - 0.8, hk1), at(k1, RRk1, hk1), at(k, RRk, hk)], [0, 0, 1])
    quad(navy, [at(k, RRk, hk - FASCIA), at(k1, RRk1, hk1 - FASCIA), at(k1, RRk1, hk1), at(k, RRk, hk)], out(k))
    // the concourse under it, recessed into shadow, down into the berm
    quad(navy, [at(k, RRk, hk - FASCIA), at(k1, RRk1, hk1 - FASCIA), at(k1, RRk1 - RECESS, hk1 - FASCIA), at(k, RRk - RECESS, hk - FASCIA)], [0, 0, -1])
    quad(navy, [at(k, RRk - RECESS, 0), at(k1, RRk1 - RECESS, 0), at(k1, RRk1 - RECESS, hk1 - FASCIA), at(k, RRk - RECESS, hk - FASCIA)], out(k))
  } else {
    // along the sides the top row meets the suites: a low back wall, run down
    // to the field level so no gap shows between the stands and the towers.
    // It stands on the top row's own edge, so where a side step meets an end
    // (the end's top row is 3 m in from the rim) there is no gap either.
    const ta = top(k), tb = top(k1), ra = rt(k), rb = rt(k1)
    quad(navy, [at(k, ra, ta), at(k1, rb, tb), at(k1, rb, tb + 1.2), at(k, ra, ta + 1.2)], inw(k))
    quad(navy, [at(k, ra, ta + 1.2), at(k1, rb, tb + 1.2), at(k1, rb + 0.6, tb + 1.2), at(k, ra + 0.6, ta + 1.2)], [0, 0, 1])
    quad(navy, [at(k, ra + 0.6, 0), at(k1, rb + 0.6, 0), at(k1, rb + 0.6, tb + 1.2), at(k, ra + 0.6, ta + 1.2)], out(k))
  }
}
// close the ends of each end's fascia and concourse: an end starts on ray
// k + 1 when the step k -> k + 1 enters it, and stops on ray k when it leaves
for (let k = 0; k < N; k++) {
  if (isEnd(k) === isEnd(k + 1)) continue
  const starts = isEnd(k + 1), kk = starts ? k + 1 : k
  const r = RR[wrap(kk)], h = HT[wrap(kk)]
  const t: V3 = [-Math.sin(ang(kk)), Math.cos(ang(kk)), 0] // counter-clockwise along the rim
  quad(navy, [at(kk, r - 3.0, 0), at(kk, r, 0), at(kk, r, h), at(kk, r - 3.0, h)], starts ? mul(t, -1) : t)
}

// ---------------------------------------------------------------------------
// The side structures (2010): OSM way/560433245 (west) and way/560433244
// (east), split by the lidar into brick towers, a navy suite block and brick
// outer wings. Heights above the field, lidar.
type Block = { ring: P2[]; h: number; mat: Part; base: number }
const W_ST = 13, E_ST = 10.5 // the street outside, above the field
const blocks: Record<string, Block> = {
  wArcade: { ring: [[-115.1, -56.5], [-108.5, -56.5], [-108.5, 55.0], [-115.1, 55.0]], h: 36.0, mat: brick, base: W_ST },
  wMain: { ring: [[-108.5, -57.0], [-93.6, -57.0], [-94.0, -17.8], [-94.6, 44.7], [-94.6, 55.0], [-108.5, 55.0]], h: 40.6, mat: navy, base: W_ST },
  wMid: { ring: [[-107.5, -17.0], [-94.2, -17.0], [-94.4, 14.0], [-107.5, 14.0]], h: 43.4, mat: navy, base: W_ST },
  swTower: { ring: [[-113.5, -56.5], [-113.6, -63.4], [-112.5, -73.7], [-110.9, -82.3], [-108.7, -87.3], [-104.7, -97.3], [-97.6, -92.7], [-98.4, -56.5]], h: 45.5, mat: brick, base: W_ST },
  swWedge: { ring: [[-98.4, -57.0], [-97.6, -92.7], [-91.7, -88.9], [-82.2, -82.6], [-91.8, -56.7]], h: 41.0, mat: navy, base: W_ST },
  nwTower: { ring: [[-115.0, 55.0], [-115.1, 61.8], [-114.5, 68.7], [-113.4, 76.0], [-112.2, 80.6], [-111.1, 84.4], [-107.4, 94.2], [-98.0, 89.3], [-98.5, 55.0]], h: 45.5, mat: brick, base: W_ST },
  nwWedge: { ring: [[-98.5, 55.0], [-98.0, 89.3], [-95.1, 85.5], [-89.4, 82.4], [-84.9, 80.2], [-91.7, 63.6], [-94.6, 55.0]], h: 41.0, mat: navy, base: W_ST },
  eWing: { ring: [[103.0, -56.0], [112.8, -56.0], [112.8, 32.5], [103.0, 32.5]], h: 35.5, mat: brick, base: E_ST },
  eWing2: { ring: [[103.0, 43.7], [112.3, 43.7], [112.3, 58.0], [103.0, 58.0]], h: 35.5, mat: brick, base: E_ST },
  eStair: { ring: [[100.0, 32.5], [112.9, 32.5], [112.9, 43.7], [100.0, 43.7]], h: 45.8, mat: brick, base: E_ST },
  eMain: { ring: [[89.9, -56.0], [103.0, -56.0], [103.0, 58.0], [88.5, 58.0], [88.7, 46.2], [89.9, -44.7]], h: 40.5, mat: navy, base: E_ST },
  neTower: { ring: [[93.0, 58.0], [111.4, 58.0], [111.4, 62.2], [108.0, 71.0], [106.8, 77.4], [105.2, 83.7], [104.0, 87.6], [99.9, 97.3], [92.0, 92.7]], h: 45.5, mat: brick, base: E_ST },
  neWedge: { ring: [[88.5, 58.0], [93.0, 58.0], [92.0, 92.7], [90.9, 90.0], [86.7, 87.6], [82.5, 85.2], [77.7, 82.5], [85.9, 66.0]], h: 41.0, mat: navy, base: E_ST },
  seTower: { ring: [[93.0, -56.0], [110.6, -56.0], [110.4, -61.9], [110.1, -66.6], [109.4, -71.2], [107.7, -80.3], [106.4, -84.2], [102.4, -93.8], [93.5, -88.6]], h: 45.5, mat: brick, base: E_ST },
  seWedge: { ring: [[89.9, -56.0], [93.0, -56.0], [93.5, -88.6], [89.1, -85.1], [85.0, -82.7], [80.0, -79.8], [88.1, -60.7]], h: 41.0, mat: navy, base: E_ST },
}
for (const b of Object.values(blocks)) prism(b.mat, b.ring, 0, b.h, stone)
// a stone coping round the brick towers' tops
for (const key of ['swTower', 'nwTower', 'neTower', 'seTower', 'eStair']) {
  const b = blocks[key]
  for (const e of edges(b.ring)) panel(stone, e.a, e.b, e.n, b.h - 1.0, b.h)
}

/** Window bands on the field faces of the suites: three levels over the top rows. */
const fieldFace = (b: Block, inward: (n: P2) => boolean, levels: [number, number][]) => {
  for (const e of edges(b.ring)) {
    if (!inward(e.n) || e.L < 4) continue
    for (const [z0, z1] of levels) panel(win, e.a, e.b, e.n, z0, Math.min(z1, b.h - 0.8))
  }
}
const SUITES: [number, number][] = [[23.5, 27.5], [29.0, 32.8], [34.5, 39.4]]
// a face looks at the field when its normal points back towards the centre
const towardsField = (b: Block) => (n: P2) => {
  const r = ccw(b.ring), cx = r.reduce((s, p) => s + p[0], 0) / r.length, cy = r.reduce((s, p) => s + p[1], 0) / r.length
  return n[0] * (CX - cx) + n[1] * (CY - cy) > 0.5 * Math.hypot(CX - cx, CY - cy)
}
for (const key of ['wMain', 'swWedge', 'nwWedge', 'eMain', 'neWedge', 'seWedge']) fieldFace(blocks[key], towardsField(blocks[key]), SUITES)
fieldFace(blocks.wMid, towardsField(blocks.wMid), [[40.6 + 0.6, 43.4]])

/** Tall round-headed windows on the towers' outer faces, one per long face. */
for (const key of ['swTower', 'nwTower', 'neTower', 'seTower', 'eStair']) {
  const b = blocks[key], facing = towardsField(b)
  for (const e of edges(b.ring)) {
    if (e.L < 6.5 || facing(e.n)) continue
    const mid: P2 = [(e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2], u: P2 = [(e.b[0] - e.a[0]) / e.L, (e.b[1] - e.a[1]) / e.L]
    // facing a neighbour block (the wings) the face is hidden below their roofs
    const z0 = key === 'eStair' ? 36.5 : b.base + 3.5
    const pair = e.L > 14 ? [-e.L / 4, e.L / 4] : [0]
    for (const s of pair) arched(win, [mid[0] + u[0] * s, mid[1] + u[1] * s], u, e.n, 2.6, z0, b.h - 4.6)
  }
}
// the west arcade on Main Street: two storeys of round-headed arches
{
  const x = -115.1, n: P2 = [-1, 0], u: P2 = [0, -1]
  for (let y = -51.5; y <= 51; y += 6.4) {
    arched(win, [x, y], u, n, 3.6, W_ST + 2.0, W_ST + 8.0)
    arched(win, [x, y], u, n, 3.6, W_ST + 12.5, W_ST + 18.5)
  }
}
// the east wing: one storey of big arched windows, a glazed band over them
{
  const n: P2 = [1, 0], u: P2 = [0, 1]
  for (const [x, y0, y1] of [[112.8, -51, 28], [112.3, 47.5, 54]]) {
    for (let y = y0; y <= y1; y += 7.0) arched(win, [x, y], u, n, 4.2, 22.0, 28.5)
  }
  for (const [x, y0, y1] of [[112.8, -55, 32], [112.3, 44.2, 57.5]]) panel(win, [x, y0], [x, y1], n, 32.0, 34.6)
}

// ---------------------------------------------------------------------------
// The video boards of 2023 on the end rims: navy slabs 179 by 62 ft on eight
// pale columns, the block M on their backs, the screens towards the field.
// Heights by two camera solves (see the header): foot 26.8 m, top 45.7 m.
const BOARD_W = 54.6, BOARD_H = 18.9, BOARD_TOP = 45.7, BOARD_D = 3.2
const SCREEN = { half: 23.15, z0: 0.3, z1: 16.8 } // 152 by 55 ft; heights above the board's foot
const BOARDS = [{ x: -0.7, y: -124.8, back: -1 }, { x: -4.2, y: 124.4, back: 1 }] // OSM's centres of the older boards
const COLUMN_X = [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((k) => k * 6.08), columnR = (i: number) => (i === 0 || i === 7 ? 1.1 : 0.76)

/** The block M, traced from the north board in GoBlue9's photo of 2023, squared up; both axes 0-1, counter-clockwise. */
const BLOCK_M: P2[] = [[0, 0], [0.37, 0], [0.37, 0.278], [0.292, 0.278], [0.292, 0.551], [0.5, 0.165], [0.708, 0.551], [0.708, 0.278], [0.63, 0.278], [0.63, 0], [1, 0], [1, 0.278], [0.922, 0.278], [0.922, 0.72], [1, 0.72], [1, 1], [0.706, 1], [0.5, 0.61], [0.294, 1], [0, 1], [0, 0.72], [0.078, 0.72], [0.078, 0.278], [0, 0.278]]
const M_ASPECT = 0.711, M_WIDTH = 19.2, M_MID = 9.5 // its middle above the board's foot

for (const { x, y, back } of BOARDS) {
  const z0 = BOARD_TOP - BOARD_H, x0 = x - BOARD_W / 2, x1 = x + BOARD_W / 2, yf = y - (back * BOARD_D) / 2, yb = y + (back * BOARD_D) / 2
  prism(navy, [[x0, yf], [x1, yf], [x1, yb], [x0, yb]], z0, BOARD_TOP, navy, true)
  COLUMN_X.forEach((c, i) => column(stone, x + c, y, columnR(i), 0, z0 + 0.1))
  const fy = yf - back * 0.08, my = yb + back * 0.08
  quad(win, [[x - SCREEN.half, fy, z0 + SCREEN.z0], [x + SCREEN.half, fy, z0 + SCREEN.z0], [x + SCREEN.half, fy, z0 + SCREEN.z1], [x - SCREEN.half, fy, z0 + SCREEN.z1]], [0, -back, 0])
  // the M is the same from left to right, so it needs no turning for the north board
  const ring = ccw(BLOCK_M), P = ring.map(([u, v]): V3 => [x + (u - 0.5) * M_WIDTH, my, z0 + M_MID + (v - 0.5) * M_ASPECT * M_WIDTH])
  for (const [a, b, c] of earcut(ring)) tri(maize, P[a], P[b], P[c], [0, back, 0])
}

// ---------------------------------------------------------------------------
// Palette, from the daylight photos, pulled to the palette's lightness: the
// bleachers a slate blue; the concrete walkways, the columns and the roofs
// `stone`; the 2010 brick a warm red; the suites, fascia and boards Michigan
// navy (a dark identity colour, kept at charcoal's lightness); the glazing
// `window`; the M maize, lit at night.
const parts = [
  { part: seats, material: finish('big-house-seat-blue', 0x8193b2) },
  { part: stone, material: PALETTE.stone },
  { part: brick, material: finish('big-house-brick', 0xb8735b) },
  { part: navy, material: finish('big-house-navy', 0x46536f) },
  { part: win, material: PALETTE.window },
  { part: maize, material: finish('neon-big-house-maize', 0xeac13a) },
]

// ---------------------------------------------------------------------------
// The detail model (models/a2-michigan-stadium.detail.glb, from zoom 16).
// Same frame, outlines and heights as the low model above; see "Detail
// model" in the header for its sources.
type Kit = { seats: Part; stone: Part; brick: Part; navy: Part; win: Part; lamp: Part; maize: Part }


/** The slab-serif capitals of "MICHIGAN STADIUM" as centre-lines (cap height 1) with their widths. */
function capital(c: string): { pen: Pen; w: number } {
  const p = new Pen(), line = (...q: P2[]) => { p.moveTo(q[0]); for (const r of q.slice(1)) p.lineTo(r) }
  const lo = 0.1, hi = 0.9
  const slab = (x: number, y: number, h = 0.21) => line([x - h, y], [x + h, y])
  switch (c) {
    case 'I': line([0.25, lo], [0.25, hi]); slab(0.25, lo, 0.25); slab(0.25, hi, 0.25); return { pen: p, w: 0.5 }
    case 'C': line([0.74, 0.62], [0.74, 0.76], [0.6, hi], [0.26, hi], [0.1, 0.74], [0.1, 0.26], [0.26, lo], [0.6, lo], [0.74, 0.24], [0.74, 0.36]); return { pen: p, w: 0.84 }
    case 'G': line([0.74, 0.64], [0.74, 0.76], [0.6, hi], [0.26, hi], [0.1, 0.74], [0.1, 0.26], [0.26, lo], [0.74, lo], [0.74, 0.44]); line([0.48, 0.44], [0.88, 0.44]); return { pen: p, w: 0.9 }
    case 'H': for (const x of [0.21, 0.79]) { line([x, lo], [x, hi]); slab(x, lo); slab(x, hi) } line([0.21, 0.5], [0.79, 0.5]); return { pen: p, w: 1 }
    case 'A': line([0.2, lo], [0.5, hi], [0.8, lo]); line([0.3, 0.36], [0.7, 0.36]); slab(0.2, lo, 0.2); slab(0.8, lo, 0.2); slab(0.42, hi, 0.16); return { pen: p, w: 1 }
    case 'N': line([0.22, lo], [0.22, hi], [0.78, lo], [0.78, hi]); slab(0.22, lo); slab(0.78, hi); slab(0.14, hi, 0.13); return { pen: p, w: 1 }
    case 'S': line([0.68, 0.66], [0.68, 0.78], [0.56, hi], [0.24, hi], [0.1, 0.78], [0.1, 0.62], [0.24, 0.52], [0.56, 0.48], [0.7, 0.38], [0.7, 0.22], [0.56, lo], [0.24, lo], [0.12, 0.22], [0.12, 0.34]); return { pen: p, w: 0.8 }
    case 'T': line([0.45, lo], [0.45, hi]); line([0.1, 0.66], [0.1, hi], [0.8, hi], [0.8, 0.66]); slab(0.45, lo); return { pen: p, w: 0.9 }
    case 'D': line([0.22, lo], [0.22, hi]); line([0, hi], [0.6, hi], [0.8, 0.72], [0.8, 0.28], [0.6, lo], [0, lo]); return { pen: p, w: 0.9 }
    case 'U': line([0.2, hi], [0.2, 0.26], [0.34, lo], [0.62, lo], [0.76, 0.26], [0.76, hi]); slab(0.2, hi, 0.2); slab(0.76, hi, 0.2); return { pen: p, w: 0.96 }
  }
  throw new Error(`no capital ${c}`)
}

/** The bowl's levels as shares of the way from the first row to the top row: about three real rows a step. */
const LEVELS = [0, 0.0405, 0.081, 0.1145, 0.148, 0.181, 0.212, 0.243, 0.274, 0.312, 0.35, 0.391, 0.432, 0.4585, 0.485, 0.511, 0.5375, 0.564, 0.604, 0.641, 0.678, 0.713, 0.748, 0.79, 0.832, 0.874, 0.916, 0.958, 1]
const DECK = 17, WALK = 22, TUNNEL_STEPS = 5, PORTAL_STEPS = 3 // the east deck, the walkway round the bowl, the holes' depth
/** The aisles, counter-clockwise from the 50-yard line in the east: two points each (NAIP); `half` ones start at the first point. */
const AISLES: { a: P2; b: P2; half?: boolean }[] = [
  ...[0, 1, 2, 3].map((k) => ({ a: [32, 0.3 + 12.9 * k] as P2, b: [88, 0.3 + 13 * k] as P2 })),
  { a: [46, 49], b: [87, 52], half: true }, { a: [32, 52.4], b: [84, 70] }, { a: [40, 64], b: [74, 86], half: true },
  { a: [35, 69], b: [63, 106], half: true }, { a: [23.6, 61], b: [44, 112] }, { a: [20.4, 75], b: [25, 117], half: true },
  { a: [10, 63], b: [9, 116] }, { a: [-3, 63], b: [-4, 118] }, { a: [-16, 63], b: [-17, 118] },
  { a: [-26.6, 74], b: [-32.4, 116], half: true }, { a: [-30, 62], b: [-52, 114] }, { a: [-40.6, 68], b: [-69, 103], half: true },
  { a: [-45, 62.4], b: [-81, 88], half: true }, { a: [-38, 52], b: [-89, 70] }, { a: [-51, 48], b: [-95, 51], half: true },
  ...[3, 2, 1, 0, -1, -2, -3].map((k) => ({ a: [-39, 13 * k] as P2, b: [-95, 13 * k] as P2 })),
  { a: [-50, -51], b: [-94, -58], half: true }, { a: [-36, -52.4], b: [-88, -78] }, { a: [-44, -65], b: [-77, -93], half: true },
  { a: [-38.4, -70.6], b: [-64, -109], half: true }, { a: [-26.4, -61], b: [-47, -116] }, { a: [-24, -76], b: [-28.5, -119], half: true },
  { a: [-14, -62], b: [-12.8, -118] }, { a: [-1, -61], b: [0, -118] }, { a: [12, -62], b: [13.2, -118] },
  { a: [23, -76], b: [28.6, -118], half: true }, { a: [25, -62], b: [48, -116] }, { a: [37, -70], b: [64, -104], half: true },
  { a: [42, -64], b: [73, -91], half: true }, { a: [33, -52], b: [80, -76] }, { a: [48, -50], b: [88, -57], half: true },
  ...[-3, -2, -1].map((k) => ({ a: [32, 0.3 + 12.9 * k] as P2, b: [88, 0.3 + 13 * k] as P2 })),
]

/**
 * The maize seats of the east stand between two levels: spans [from, to] in
 * metres along the stand from the 50-yard line, at the front and at the back
 * of the step. A block M, 24 m wide and 25 rows high, stands in a square
 * frame 50 m wide; measured in the 2021 aerial and in NAIP.
 */
function maizeSpans(k: number): { front: P2; back: P2 }[] {
  const t0 = LEVELS[k], t1 = LEVELS[k + 1], out: { front: P2; back: P2 }[] = []
  const flatSpan = (a: number, b: number) => out.push({ front: [a, b], back: [a, b] })
  const F = 25.1, G = 19.4
  if ((k >= 2 && k < 5) || k === 20 || k === 21) { flatSpan(-F, F); return out }
  if (k < 5 || k > 21) return out
  flatSpan(-F, -G); flatSpan(G, F)
  if (k < 8 || k > 16) return out
  const outer = k < 10 || k > 14 ? 12.15 : 11.1 // the feet's and the top's slabs stand out past the stems
  const v = (t: number) => Math.max(0, (6.3 * (t - 0.312)) / 0.12), n = (t: number) => Math.max(0, (5 * (t - 0.4585)) / 0.1055)
  if (k < 12) {
    const stem = k < 10 ? 5 : 6.3
    out.push({ front: [-outer, -stem], back: [-outer, -stem] }, { front: [stem, outer], back: [stem, outer] })
    if (k >= 9) out.push({ front: [-v(t0), v(t0)], back: [-v(t1), v(t1)] })
  } else if (k === 12) flatSpan(-outer, outer)
  else out.push({ front: [-outer, -n(t0)], back: [-outer, -n(t1)] }, { front: [n(t0), outer], back: [n(t1), outer] })
  return out
}

function buildDetail(): Kit {
  const D: Kit = { seats: new Part(), stone: new Part(), brick: new Part(), navy: new Part(), win: new Part(), lamp: new Part(), maize: new Part() }
  const lerp2 = (a: P2, b: P2, f: number): P2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
  const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  const up3 = (p: P2, z: number): V3 => [p[0], p[1], z]
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
  /** A box: centre, long axis u, half length, half depth. */
  const box = (p: Part, c: P2, u: P2, hl: number, hd: number, z0: number, z1: number, under = true, top: Part = p) => {
    const v: P2 = [-u[1], u[0]], q = (s: number, d: number): P2 => [c[0] + u[0] * s + v[0] * d, c[1] + u[1] * s + v[1] * d]
    prism(p, [q(-hl, -hd), q(hl, -hd), q(hl, hd), q(-hl, hd)], z0, z1, top, under)
  }
  /** A rib on a wall: a box whose back, at `at0`, is left out because the wall hides it. n points out of the wall. */
  const rib = (p: Part, c: P2, u: P2, n: P2, hl: number, out: number, z0: number, z1: number, ends = true) => {
    const q = (s: number, d: number, z: number): V3 => [c[0] + u[0] * s + n[0] * d, c[1] + u[1] * s + n[1] * d, z], U: V3 = [u[0], u[1], 0]
    quad(p, [q(-hl, out, z0), q(hl, out, z0), q(hl, out, z1), q(-hl, out, z1)], [n[0], n[1], 0])
    for (const m of [-1, 1]) quad(p, [q(m * hl, 0, z0), q(m * hl, out, z0), q(m * hl, out, z1), q(m * hl, 0, z1)], mul(U, m))
    if (!ends) return
    quad(p, [q(-hl, 0, z1), q(hl, 0, z1), q(hl, out, z1), q(-hl, out, z1)], UP)
    quad(p, [q(-hl, 0, z0), q(hl, 0, z0), q(hl, out, z0), q(-hl, out, z0)], DOWN)
  }
  /** A three-sided bar between two points, one flat below, its ends open (they sit in other parts). */
  const bar = (p: Part, A: V3, B: V3, w: number) => {
    const d = sub(B, A), L = Math.hypot(...d), side = mul([-d[1], d[0], 0], 1 / Math.hypot(d[0], d[1])), up = mul(cross(d, side), 1 / L)
    const c = (E: V3, i: number): V3 => { const t = ((i * 120 - 30) * Math.PI) / 180; return add(E, add(mul(side, w * 0.62 * Math.cos(t)), mul(up, w * 0.62 * Math.sin(t)))) }
    for (let i = 0; i < 3; i++) quad(p, [c(A, i), c(A, i + 1), c(B, i + 1), c(B, i)], sub(mul(add(c(A, i), c(A, i + 1)), 0.5), A))
  }
  /** A quad with a normal of its own at each corner, so that neighbours round a curve share corners. */
  const strip = (p: Part, q: V3[], n: V3[]) => { p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]]) }
  /** A round column, or a cone when the radii differ, smooth all round. */
  const round = (p: Part, x: number, y: number, r0: number, r1: number, z0: number, z1: number, seg = 12) => {
    const n = (i: number): V3 => [Math.cos((i / seg) * Math.PI * 2), Math.sin((i / seg) * Math.PI * 2), 0], q = (i: number, r: number, z: number): V3 => [x + n(i)[0] * r, y + n(i)[1] * r, z]
    for (let i = 0; i < seg; i++) strip(p, [q(i, r0, z0), q(i + 1, r0, z0), q(i + 1, r1, z1), q(i, r1, z1)], [n(i), n(i + 1), n(i + 1), n(i)])
  }

  // ------------------------------------------------------------------ bowl
  const RT = RR.map((r, k) => (isEnd(k) ? r - 3 : r))
  /** Where the line from p along d leaves a ring drawn as radii about the field's centre. */
  const leave = (p: P2, d: P2, radii: number[], grow = 0): P2 => {
    let best = -Infinity
    for (let k = 0; k < N; k++) {
      const a = at(k, radii[k] + grow, 0), b = at(k + 1, radii[wrap(k + 1)] + grow, 0), ex = b[0] - a[0], ey = b[1] - a[1]
      const den = d[0] * ey - d[1] * ex
      if (Math.abs(den) < 1e-9) continue
      const s = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / den, f = ((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / den
      if (f >= -1e-9 && f <= 1 + 1e-9) best = Math.max(best, s)
    }
    return [p[0] + d[0] * best, p[1] + d[1] * best]
  }
  type Station = { W: P2; A: P2; B: P2; C: P2; end: boolean; top: number; pow: number }
  const station = (p: P2, d: P2): Station => {
    const L = Math.hypot(...d), u: P2 = [d[0] / L, d[1] / L]
    // the first row's edge: the nearest crossing of the inner ring outward from the field side of p
    const inner = leave(p, u, RF, 0.6), B = leave(p, u, RT)
    const th = Math.atan2(B[1] - CY, B[0] - CX), kk = wrap(Math.round((((th + Math.PI * 2) % (Math.PI * 2)) / (Math.PI * 2)) * N * 1000) / 1000)
    const end = (kk >= 8.7 && kk <= 24.3) || (kk >= 40.7 && kk <= 55.3), s = Math.sin(th)
    const f = Math.min(1, Math.max(0, (Math.abs(s) - 0.35) / 0.3)), pow = 1.1 + f * (s > 0 ? -0.1 : 0.05)
    return { W: leave(p, u, RF), A: inner, B, C: leave(p, u, RR), end, top: end ? HT[16] - 2 : HT[0], pow }
  }
  const T = (k: number) => LEVELS[k]
  /** The way a riser faces at a station: back along the station's line, averaged round a corner by itself. */
  const facing = (s: Station): V3 => { const L = dist(s.A, s.B); return [(s.A[0] - s.B[0]) / L, (s.A[1] - s.B[1]) / L, 0] }
  const plan = (s: Station, t: number) => lerp2(s.A, s.B, t)
  const rise = (s: Station, t: number) => WALL + (s.top - WALL) * Math.pow(t, s.pow)
  /** The height of step k's tread at a station: near the rake at its back, so that the map's terrain stays under it. */
  const tread = (s: Station, k: number) => rise(s, T(k) + (T(k + 1) - T(k)) * 0.88)

  type Seg = { a: Station; b: Station; aisle: number; bay: number; first: boolean } // aisle: its first stone step, or -1
  const stations: Station[] = [], segs: Omit<Seg, 'a' | 'b'>[] = []
  const sides = AISLES.map((l) => {
    const d: P2 = [l.b[0] - l.a[0], l.b[1] - l.a[1]], L = Math.hypot(...d), n: P2 = [-d[1] / L, d[0] / L] // n: counter-clockwise
    // start the lines on the field, so that the inner ring is met going outward
    const p: P2 = l.a
    const mk = (o: number) => station([p[0] + n[0] * o, p[1] + n[1] * o], d)
    const s0 = mk(-0.65), s1 = mk(0.65), t = l.half ? dist(s0.A, [l.a[0] - n[0] * 0.65, l.a[1] - n[1] * 0.65]) / dist(s0.A, s0.B) : 0
    return { s0, s1, from: l.half ? LEVELS.findIndex((v) => v >= t) : 0 }
  })
  sides.forEach((s, i) => {
    const e = sides[(i + 1) % sides.length]
    stations.push(s.s0); segs.push({ aisle: s.from, bay: i, first: false })
    stations.push(s.s1); segs.push({ aisle: -1, bay: i, first: true })
    // a station in the middle of the bays that turn a corner
    const da: P2 = [s.s1.B[0] - s.s1.A[0], s.s1.B[1] - s.s1.A[1]], db: P2 = [e.s0.B[0] - e.s0.A[0], e.s0.B[1] - e.s0.A[1]]
    if (Math.abs(da[0] * db[1] - da[1] * db[0]) / Math.hypot(...da) / Math.hypot(...db) > 0.26) {
      const m = lerp2(s.s1.A, e.s0.A, 0.5), q = lerp2(s.s1.B, e.s0.B, 0.5)
      stations.push(station(m, [q[0] - m[0], q[1] - m[1]])); segs.push({ aisle: -1, bay: i, first: false })
    }
  })
  const PORTAL = 2.3, MOUTH = 3.2
  const S = stations.length
  segs.forEach((g, i) => {
    const a = stations[i], b = stations[(i + 1) % S], half: V3 = [(a.A[0] + b.A[0]) / 2, (a.A[1] + b.A[1]) / 2, 0]
    const o: V3 = [(a.B[0] + b.B[0]) / 2 - half[0], (a.B[1] + b.B[1]) / 2 - half[1], 0], inward = mul(o, -1)
    const P = (f: number, t: number, z: (s: Station) => number): V3 => {
      const p = lerp2(plan(a, t), plan(b, t), f)
      return [p[0], p[1], z(a) + (z(b) - z(a)) * f]
    }
    const fa = facing(a), fb = facing(b), face = (f: number): V3 => { const v: V3 = [fa[0] + (fb[0] - fa[0]) * f, fa[1] + (fb[1] - fa[1]) * f, 0]; return mul(v, 1 / Math.hypot(...v)) }
    /** A strip of wall along the bay, its normals turning with the bowl: m 1 faces the field, -1 away from it. */
    const wall = (p: Part, q: V3[], m: number) => { const n0 = mul(fa, m), n1 = mul(fb, m); strip(p, q, [n0, n1, n1, n0]) }
    const chord = (t: number) => dist(plan(a, t), plan(b, t))
    const mid = lerp2(plan(a, 0.7), plan(b, 0.7), 0.5)
    const east = mid[0] > 45 && Math.abs(mid[1]) < 74, eastWalk = mid[0] > 60 && Math.abs(mid[1]) < 54
    const club = mid[0] < -60 && Math.abs(mid[1]) < 26
    const mouth = g.first && g.bay === 0, isAisle = g.aisle >= 0
    const hole = (k: number, t: number) => {
      if (g.first && k > WALK && k <= WALK + PORTAL_STEPS) return PORTAL / chord(t)
      if (mouth && k < TUNNEL_STEPS) return MOUTH / chord(t)
      return 0
    }
    for (let k = 0; k < LEVELS.length - 1; k++) {
      const t0 = T(k), t1 = T(k + 1), deck = k === WALK || (k === DECK && east)
      const zLow = (s: Station) => (k ? tread(s, k - 1) : WALL), z = (s: Station) => tread(s, k)
      const base = deck || (isAisle && k >= g.aisle) ? D.stone : club && k >= 25 ? D.navy : D.seats
      type Span = { part: Part; f0: number; f1: number; g0: number; g1: number } // front f0-f1, back g0-g1
      let spans: Span[] = [{ part: base, f0: hole(k, t0), f1: 1, g0: hole(k, t1), g1: 1 }]
      if (base === D.seats && mid[0] > 0 && Math.abs(mid[1]) < 27) {
        // cut the maize seats out of the blue ones
        const frac = (y: number, t: number) => { const ya = plan(a, t)[1], yb = plan(b, t)[1]; return Math.min(1, Math.max(0, (y - ya) / (yb - ya))) }
        const s0 = spans[0], cuts: Span[] = []
        let f = s0.f0, h = s0.g0
        for (const m of maizeSpans(k).sort((p, q) => p.front[0] + p.back[0] - q.front[0] - q.back[0])) {
          const e = [frac(m.front[0] + 0.3, t0), frac(m.front[1] + 0.3, t0), frac(m.back[0] + 0.3, t1), frac(m.back[1] + 0.3, t1)]
          const f0 = Math.max(f, e[0]), f1 = Math.max(f, e[1]), g0 = Math.max(h, e[2]), g1 = Math.max(h, e[3])
          if (f1 - f0 < 1e-4 && g1 - g0 < 1e-4) continue
          cuts.push({ part: D.seats, f0: f, f1: f0, g0: h, g1: g0 }, { part: D.maize, f0, f1, g0, g1 })
          f = f1; h = g1
        }
        cuts.push({ part: D.seats, f0: f, f1: 1, g0: h, g1: 1 })
        spans = cuts.filter((c) => c.f1 - c.f0 > 1e-4 || c.g1 - c.g0 > 1e-4)
      }
      for (const c of spans) {
        if (c.f1 - c.f0 > 1e-4) strip(c.part, [P(c.f0, t0, zLow), P(c.f1, t0, zLow), P(c.f1, t0, z), P(c.f0, t0, z)], [face(c.f0), face(c.f1), face(c.f1), face(c.f0)])
        // the upper rows' benches are paler, with the concrete showing between them
        const split = k > WALK && c.part !== D.stone ? 0.72 : 1, tm = t0 + (t1 - t0) * split
        const m0 = c.f0 + (c.g0 - c.f0) * split, m1 = c.f1 + (c.g1 - c.f1) * split
        strip(c.part, [P(c.f0, t0, z), P(c.f1, t0, z), P(m1, tm, z), P(m0, tm, z)], [UP, UP, UP, UP])
        if (split < 1) strip(D.stone, [P(m0, tm, z), P(m1, tm, z), P(c.g1, t1, z), P(c.g0, t1, z)], [UP, UP, UP, UP])
      }
    }
    // the wall round the field and its coping, open at the players' tunnel
    {
      const f = mouth ? MOUTH / chord(0) : 0
      const w0 = lerp2(a.W, b.W, f), w1 = b.W, a0 = lerp2(a.A, b.A, f), a1 = b.A
      wall(D.brick, [up3(w0, 0), up3(w1, 0), up3(w1, WALL), up3(w0, WALL)], 1)
      quad(D.stone, [up3(w0, WALL), up3(w1, WALL), up3(a1, WALL), up3(a0, WALL)], UP)
    }
    /** A wall 0.25 m thick along the bay's side line at share f(t), standing on z0, over the steps. */
    const cheek = (p: Part, f: (t: number) => number, dir: number, ta: number, tb: number, z0: number | null, za: number, zb: number, cap = false) => {
      const q0 = P(f(ta), ta, (s) => tread(s, WALK)), q1 = P(f(tb), tb, (s) => tread(s, WALK)), u = Math.hypot(q1[0] - q0[0], q1[1] - q0[1])
      const nn: V3 = [(-(q1[1] - q0[1]) / u) * dir * 0.25, ((q1[0] - q0[0]) / u) * dir * 0.25, 0]
      const lo = z0 ?? q0[2] - 0.02, C = [q0, q1, add(q1, nn), add(q0, nn)].map((v): P2 => [v[0], v[1]]), H = [za, zb, zb, za]
      const v = (i: number, topp: boolean): V3 => [C[i][0], C[i][1], topp ? H[i] : lo]
      quad(p, [v(0, true), v(1, true), v(2, true), v(3, true)], UP)
      const cen = lerp2(C[0], C[2], 0.5)
      for (let i = 0; i < 4; i++) {
        if (i === 1 && !cap) continue // its far end stands against the back wall
        const j = (i + 1) % 4, m = lerp2(C[i], C[j], 0.5)
        const e: P2 = [C[j][1] - C[i][1], C[i][0] - C[j][0]], sg = Math.sign(e[0] * (m[0] - cen[0]) + e[1] * (m[1] - cen[1]))
        quad(p, [v(i, false), v(j, false), v(j, true), v(i, true)], [e[0] * sg, e[1] * sg, 0])
      }
    }
    if (g.first) {
      // a portal: its floor, its dark mouth, and the parapet round it
      const ta = T(WALK + 1), tb = T(WALK + 1 + PORTAL_STEPS), w = (t: number) => PORTAL / chord(t), zf = (s: Station) => tread(s, WALK)
      quad(D.stone, [P(0, ta, zf), P(w(ta), ta, zf), P(w(tb), tb, zf), P(0, tb, zf)], UP)
      const zb = (s: Station) => tread(s, WALK + PORTAL_STEPS)
      quad(D.navy, [P(0, tb, zf), P(w(tb), tb, zf), P(w(tb), tb, zb), P(0, tb, zb)], inward)
      const h0 = tread(a, WALK + 1) + 0.8, h1 = tread(a, WALK + PORTAL_STEPS) + 0.9
      cheek(D.stone, () => 0, 1, ta, tb, null, h0, h1)
      cheek(D.stone, w, -1, ta, tb, null, h0, h1)
      const b0 = P(0, tb, zb), b1 = P(w(tb), tb, zb), io = mul(inward, 0.25 / Math.hypot(...inward))
      const e = (v: V3, d: number, z: number): V3 => [v[0] + io[0] * d, v[1] + io[1] * d, z], lo = h1 - 1.1
      quad(D.stone, [e(b0, 1, lo), e(b1, 1, lo), e(b1, 1, h1), e(b0, 1, h1)], inward)
      quad(D.stone, [e(b0, 0, lo), e(b1, 0, lo), e(b1, 0, h1), e(b0, 0, h1)], o)
      quad(D.stone, [e(b0, 0, h1), e(b1, 0, h1), e(b1, 1, h1), e(b0, 1, h1)], UP)
      quad(D.stone, [e(b0, 0, lo), e(b1, 0, lo), e(b1, 1, lo), e(b0, 1, lo)], DOWN)
    }
    if (mouth) {
      const tb = T(TUNNEL_STEPS), w = (t: number) => MOUTH / chord(t)
      quad(D.navy, [P(0, tb, () => 0), P(w(tb), tb, () => 0), P(w(tb), tb, (s) => tread(s, TUNNEL_STEPS - 1)), P(0, tb, (s) => tread(s, TUNNEL_STEPS - 1))], inward)
      const back = 0.6 / dist(a.A, a.B)
      cheek(D.brick, () => 0, 1, -back, tb, 0, WALL + 0.9, tread(a, TUNNEL_STEPS - 1) + 0.9, true)
      cheek(D.brick, w, -1, -back, tb, 0, WALL + 0.9, tread(a, TUNNEL_STEPS - 1) + 0.9, true)
    }
    // the east stand's long white decks for wheelchairs, with their navy fronts
    if (!isAisle && (east || eastWalk)) for (const [k, on] of [[DECK, east], [WALK, eastWalk]] as [number, boolean][]) {
      if (!on) continue
      const t0 = T(k) + 0.004, t1 = t0 + 0.024, z = tread(a, k), q = (f: number, t: number): P2 => { const v = P(f, t, () => 0); return [v[0], v[1]] }
      prism(D.navy, [q(0.02, t0), q(0.98, t0), q(0.98, t1), q(0.02, t1)], z - 0.1, z + 1.0, D.stone)
    }

    // the rim
    const zt = (s: Station) => tread(s, LEVELS.length - 2), last = P(0, 1, zt), next = P(1, 1, zt)
    if (a.end && b.end) {
      const top = a.top, h = HT[16], pull = (s: Station, d: number): P2 => { const L = dist(s.A, s.C); return lerp2(s.C, s.A, d / L) }
      const q = (d: number, z: number): V3[] => [up3(pull(a, d), z), up3(pull(b, d), z)]
      wall(D.stone, [last, next, up3(b.B, top), up3(a.B, top)], 1)
      quad(D.stone, [up3(a.B, top), up3(b.B, top), q(0.8, top)[1], q(0.8, top)[0]], UP)
      const ring = (p: Part, d0: number, z0: number, d1: number, z1: number, m: number) => { const e = q(d0, z0), f = q(d1, z1), c = [e[0], e[1], f[1], f[0]]; if (d0 === d1) wall(p, c, m); else quad(p, c, m > 0 ? UP : DOWN) }
      ring(D.navy, 0.8, top, 0.8, h, 1)
      ring(D.navy, 0.8, h, 0, h, 1)
      ring(D.navy, 0, h - FASCIA, 0, h, -1)
      ring(D.navy, 0, h - FASCIA, UNDER, h - FASCIA, -1)
      ring(D.navy, UNDER, 0, UNDER, h - FASCIA, -1)
    } else {
      // under the suites: a low wall behind the top row
      const w = 0.6, off = (s: Station): P2 => { const L = dist(s.A, s.B); return lerp2(s.B, s.A, -w / L) }
      const h = (s: Station) => s.top + 1.2
      wall(D.navy, [last, next, up3(b.B, h(b)), up3(a.B, h(a))], 1)
      quad(D.navy, [up3(a.B, h(a)), up3(b.B, h(b)), up3(off(b), h(b)), up3(off(a), h(a))], UP)
      wall(D.navy, [up3(off(a), 0), up3(off(b), 0), up3(off(b), h(b)), up3(off(a), h(a))], -1)
    }
    if (a.end !== b.end) {
      // the end of the concourse and its fascia: a wall across the rim
      const s = a.end ? a : b, L = dist(s.A, s.C), c = lerp2(s.C, s.A, (UNDER / 2 + 0.02) / L)
      box(D.navy, c, [(s.C[0] - s.A[0]) / L, (s.C[1] - s.A[1]) / L], UNDER / 2, 0.25, 0, HT[16] - 0.02, false)
    }
  })

  // the steel under the fascia at the two ends: posts, a bottom chord and braces
  {
    const posts: { p: P2; run: number }[] = []
    let run = 0
    // start where the south end begins, so that neither end is cut in two
    const from = stations.findIndex((s, i) => s.end && !stations[(i + S - 1) % S].end)
    for (let j = 0; j < S; j++) {
      const i = (from + j) % S, s = stations[i]
      if (!s.end) { run++; continue }
      if (segs[i].first) continue // one post per aisle and one per mid-bay
      posts.push({ p: lerp2(s.C, s.A, 0.7 / dist(s.A, s.C)), run })
    }
    const zc = HT[16] - FASCIA, zb = zc - 2.0
    posts.forEach(({ p, run: r }, i) => {
      box(D.seats, p, [1, 0], 0.27, 0.27, 0, zc, false)
      const n = posts[i + 1]
      if (!n || n.run !== r) return
      bar(D.seats, up3(p, zb), up3(n.p, zb), 0.34)
      if (i % 2) bar(D.seats, up3(p, zb), up3(n.p, zc), 0.26)
      else bar(D.seats, up3(n.p, zb), up3(p, zc), 0.26)
    })
    // the two round brick rooms under the south stand, west of the board
    for (const [x, r] of [[-33, 4.6], [-22, 3.8]]) {
      const c = leave([CX, CY], [x - CX, -113 - CY], RR), L = dist([CX, CY], c), k = lerp2(c, [CX, CY], (UNDER + 0.6) / L)
      round(D.brick, k[0], k[1], r, r, 0, zc, 20)
      flat(D.brick, Array.from({ length: 20 }, (_, i): P2 => [k[0] + r * Math.cos((i * Math.PI) / 10), k[1] + r * Math.sin((i * Math.PI) / 10)]), zc) // they stand out a little past the fascia
    }
    // eight flagpoles on each end's rim
    for (const s of [1, -1]) for (const x of s > 0 ? [-79, -64, -49, -36.5, 28, 42, 60, 74] : [-79, -64, -48, -33, 34, 46, 60, 74]) { // clear of the boards
      const y = s * Math.sqrt(Math.max(1, 122.5 ** 2 - x ** 2)), c = leave([CX, CY], [x, y], RR), p = lerp2(c, [CX, CY], 0.4 / dist(c, [CX, CY]))
      round(D.stone, p[0], p[1], 0.16, 0.16, HT[16] - 0.2, HT[16] + 9, 6)
      flat(D.stone, Array.from({ length: 6 }, (_, i): P2 => [p[0] + 0.16 * Math.cos((i * Math.PI) / 3), p[1] + 0.16 * Math.sin((i * Math.PI) / 3)]), HT[16] + 9)
    }
  }

  // ------------------------------------------------------- the side buildings
  type Hole = { s0: number; s1: number; z0: number; z1: number; d: number; back?: Part; floor?: Part; posts?: number; seat?: boolean; bars?: Part }
  /** A wall from a to b, normal n, with rectangular recesses. */
  const holeWall = (p: Part, a: P2, b: P2, n: P2, z0: number, z1: number, holes: Hole[]) => {
    const L = dist(a, b), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], N3: V3 = [n[0], n[1], 0], U: V3 = [u[0], u[1], 0]
    const q = (s: number, d: number, z: number): V3 => [a[0] + u[0] * s - n[0] * d, a[1] + u[1] * s - n[1] * d, z]
    const zs = [...new Set([z0, z1, ...holes.flatMap((h) => [h.z0, h.z1])])].sort((x, y) => x - y)
    for (let i = 0; i + 1 < zs.length; i++) {
      const lo = zs[i], hi = zs[i + 1], cut = holes.filter((h) => h.z0 < hi - 1e-6 && h.z1 > lo + 1e-6).sort((x, y) => x.s0 - y.s0)
      let s = 0
      for (const h of [...cut, { s0: L, s1: L }]) {
        if (h.s0 - s > 1e-6) quad(p, [q(s, 0, lo), q(h.s0, 0, lo), q(h.s0, 0, hi), q(s, 0, hi)], N3)
        s = h.s1
      }
    }
    for (const h of holes) {
      quad(h.back ?? D.win, [q(h.s0, h.d, h.z0), q(h.s1, h.d, h.z0), q(h.s1, h.d, h.z1), q(h.s0, h.d, h.z1)], N3)
      quad(h.floor ?? p, [q(h.s0, 0, h.z0), q(h.s1, 0, h.z0), q(h.s1, h.d, h.z0), q(h.s0, h.d, h.z0)], UP)
      quad(p, [q(h.s0, 0, h.z1), q(h.s1, 0, h.z1), q(h.s1, h.d, h.z1), q(h.s0, h.d, h.z1)], DOWN)
      quad(p, [q(h.s0, 0, h.z0), q(h.s0, h.d, h.z0), q(h.s0, h.d, h.z1), q(h.s0, 0, h.z1)], U)
      quad(p, [q(h.s1, 0, h.z0), q(h.s1, h.d, h.z0), q(h.s1, h.d, h.z1), q(h.s1, 0, h.z1)], mul(U, -1))
      if (h.posts) {
        const m = Math.max(1, Math.round((h.s1 - h.s0) / h.posts)), deep = h.d > 1
        for (let i = 1; i < m; i++) {
          const c = q(h.s0 + ((h.s1 - h.s0) * i) / m, deep ? 1.0 : h.d, 0)
          if (deep) box(D.stone, [c[0], c[1]], u, 0.3, 0.3, h.z0, h.z1, false)
          else rib(h.bars ?? p, [c[0], c[1]], u, n, 0.14, 0.2, h.z0, h.z1, false)
        }
      }
      if (h.seat) {
        // two rows of club seats behind the front
        for (const [d, z] of [[0.55, 0.5], [1.55, 0.95]]) {
          const c0 = q(h.s0 + 0.6, d, 0), c1 = q(h.s1 - 0.6, d, 0)
          box(D.seats, [(c0[0] + c1[0]) / 2, (c0[1] + c1[1]) / 2], u, (h.s1 - h.s0) / 2 - 0.6, 0.38, h.z0 - 0.05, h.z0 + z, false)
        }
      }
    }
  }
  type Arch = { cs: number[]; r: number; sill: number; spring: number; d: number; back?: Part; reveal?: Part }
  /** A wall band from s = 0 to L with round-headed openings, `d` deep; with no back they go through the wall to its rear face. */
  const archWall = (p: Part, o: P2, u: P2, n: P2, L: number, z0: number, z1: number, a: Arch, ring = 0) => {
    const N3: V3 = [n[0], n[1], 0], U: V3 = [u[0], u[1], 0], K = 8
    const q = (s: number, d: number, z: number): V3 => [o[0] + u[0] * s - n[0] * d, o[1] + u[1] * s - n[1] * d, z]
    const arc = (c: number, r: number, i: number): P2 => [c - r * Math.cos((i / K) * Math.PI), a.spring + r * Math.sin((i / K) * Math.PI)]
    for (const [d, m] of (a.back ? [[0, 1]] : [[0, 1], [a.d, -1]]) as [number, number][]) {
      const h = mul(N3, m)
      let s = 0
      for (const c of [...a.cs, L + a.r]) {
        if (c - a.r - s > 1e-6) quad(p, [q(s, d, z0), q(c - a.r, d, z0), q(c - a.r, d, z1), q(s, d, z1)], h)
        s = c + a.r
        if (c > L) break
        if (a.sill - z0 > 1e-6) quad(p, [q(c - a.r, d, z0), q(c + a.r, d, z0), q(c + a.r, d, a.sill), q(c - a.r, d, a.sill)], h)
        for (let i = 0; i < K; i++) {
          const e = arc(c, a.r, i), f = arc(c, a.r, i + 1)
          quad(p, [q(e[0], d, e[1]), q(f[0], d, f[1]), q(f[0], d, z1), q(e[0], d, z1)], h)
        }
      }
    }
    for (const c of a.cs) {
      quad(D.stone, [q(c - a.r, 0, a.sill), q(c + a.r, 0, a.sill), q(c + a.r, a.d, a.sill), q(c - a.r, a.d, a.sill)], UP)
      for (const m of [-1, 1]) quad(a.reveal ?? p, [q(c + m * a.r, 0, a.sill), q(c + m * a.r, a.d, a.sill), q(c + m * a.r, a.d, a.spring), q(c + m * a.r, 0, a.spring)], mul(U, -m))
      for (let i = 0; i < K; i++) {
        const e = arc(c, a.r, i), f = arc(c, a.r, i + 1)
        // the reveal starts at the front of the ring, where there is one
        const rn = (j: number, m: number): V3 => { const w = (j / K) * Math.PI; return add(mul(U, m * Math.cos(w)), [0, 0, -m * Math.sin(w)]) }, fr = ring ? -0.14 : 0
        strip(a.reveal ?? p, [q(e[0], fr, e[1]), q(f[0], fr, f[1]), q(f[0], a.d, f[1]), q(e[0], a.d, e[1])], [rn(i, 1), rn(i + 1, 1), rn(i + 1, 1), rn(i, 1)])
        if (a.back) tri(a.back, q(c, a.d, a.spring), q(e[0], a.d, e[1]), q(f[0], a.d, f[1]), N3)
        if (ring) {
          const E = arc(c, a.r + ring, i), F = arc(c, a.r + ring, i + 1), w = -0.14
          quad(p, [q(e[0], w, e[1]), q(f[0], w, f[1]), q(F[0], w, F[1]), q(E[0], w, E[1])], N3)
          strip(p, [q(E[0], 0, E[1]), q(F[0], 0, F[1]), q(F[0], w, F[1]), q(E[0], w, E[1])], [rn(i, -1), rn(i + 1, -1), rn(i + 1, -1), rn(i, -1)])
        }
      }
      if (ring) for (const m of [-1, 1]) quad(p, [q(c + m * a.r, 0, a.spring), q(c + m * (a.r + ring), 0, a.spring), q(c + m * (a.r + ring), -0.14, a.spring), q(c + m * a.r, -0.14, a.spring)], DOWN)
      if (a.back) quad(a.back, [q(c - a.r, a.d, a.sill), q(c + a.r, a.d, a.sill), q(c + a.r, a.d, a.spring), q(c - a.r, a.d, a.spring)], N3)
    }
  }
  /** A ring moved outward by d, its corners mitred. */
  const grow = (ring: P2[], d: number): P2[] => {
    const e = edges(ring)
    return e.map((f, i) => {
      const g = e[(i + e.length - 1) % e.length], k = 1 + f.n[0] * g.n[0] + f.n[1] * g.n[1]
      return [f.a[0] + ((f.n[0] + g.n[0]) * d) / k, f.a[1] + ((f.n[1] + g.n[1]) * d) / k]
    })
  }
  const near = (a: P2, b: P2) => dist(a, b) < 0.05
  /** Walls of a block, each edge through `face`; edges it declines are plain. */
  const walls = (p: Part, ring: P2[], h: number, face: (a: P2, b: P2, n: P2, L: number) => boolean) => {
    for (const e of edges(ring)) if (!face(e.a, e.b, e.n, e.L)) quad(p, [up3(e.a, 0), up3(e.b, 0), up3(e.b, h), up3(e.a, h)], [e.n[0], e.n[1], 0])
  }

  // the navy suites. Levels from the 2018 photo across the field: an open
  // concourse behind the top row, two levels of boxes, the blank top.
  const OPEN = [22.9, 25.3], LOW = [28.0, 30.6], HIGH = [31.8, 34.6]
  const suite = (west: boolean, a: P2, b: P2, n: P2, h: number, c0: number, c1: number, extra: (s: (y: number) => number) => Hole[] | null) => {
    const L = dist(a, b), sY = (y: number) => (L * (y - a[1])) / (b[1] - a[1])
    const span = (z: number[], d: number, more: Partial<Hole>): Hole => ({ s0: c0, s1: L - c1, z0: z[0], z1: z[1], d, ...more })
    holeWall(D.navy, a, b, n, 0, h, [
      span(OPEN, 2.6, { floor: D.stone, posts: 9, seat: !west }),
      span(LOW, west ? 0.5 : 2.4, { floor: D.stone, posts: west ? 4.4 : 9, seat: !west }),
      ...(extra(sY) ?? [span(HIGH, 0.45, { posts: 4.4 })]),
    ])
  }
  type Side = { west: boolean; main: P2[]; wedges: P2[][] }
  const structures: Side[] = [
    { west: true, main: [[-108.5, -57], [-93.6, -57], [-94.6, 55], [-108.5, 55]], wedges: [[[-98.4, -57], [-97.6, -92.7], [-82.2, -82.6], [-93.6, -57]], [[-98.5, 55], [-94.6, 55], [-84.9, 80.2], [-98, 89.3]]] },
    { west: false, main: [[89.9, -56], [103, -56], [103, 58], [88.5, 58]], wedges: [[[88.5, 58], [93, 58], [92, 92.7], [77.7, 82.5]], [[89.9, -56], [80, -79.8], [93.5, -88.6], [93, -56]]] },
  ]
  const lampLines: [P2, P2, P2][] = []
  for (const { west, main, wedges } of structures) {
    const H = west ? blocks.wMain.h : blocks.eMain.h, HW = blocks.swWedge.h, toField = west ? 1 : -1
    walls(D.navy, main, H, (a, b, n) => {
      if (n[0] * toField < 0.9) return false
      suite(west, a, b, n, H, 0.3, 0.3, (s) => {
        const hole = (y0: number, y1: number, z0: number, z1: number, posts: number): Hole => ({ s0: Math.min(s(y0), s(y1)), s1: Math.max(s(y0), s(y1)), z0, z1, d: 0.45, posts })
        // the west side's press box: a taller glazed level in its south half, one more level over the middle
        return west ? [hole(-56, -20.5, 31.8, 35.4, 4.4), hole(-19, 54.6, 31.8, 34.6, 4.4), hole(-16, 14, 36.4, 38.2, 4.4)] : null
      })
      lampLines.push([a, b, n])
      return true
    })
    flat(D.stone, main, H)
    for (const w of wedges) {
      const s = Math.sign(w.reduce((t, p) => t + p[1], 0))
      walls(D.navy, w, HW, (a, b, n, L) => {
        if (Math.abs(a[1]) > 78 && Math.abs(b[1]) > 78 && n[1] * s > 0.5) {
          // the end over the gate: two glazed levels, the open concourse, the dark way through beneath
          const tipFirst = Math.abs(a[0]) < Math.abs(b[0]), c0 = tipFirst ? 3.2 : 0.6, c1 = tipFirst ? 0.6 : 3.2, g = 0
          holeWall(D.navy, a, b, n, 0, HW, [
            { s0: c0, s1: L - c1, z0: g, z1: 20.3, d: 4.5, back: D.navy }, { s0: c0, s1: L - c1, z0: OPEN[0], z1: OPEN[1], d: 2.4, floor: D.stone },
            { s0: 0.6, s1: L - 0.6, z0: LOW[0], z1: LOW[1], d: 0.4, posts: 2.8 }, { s0: 0.6, s1: L - 0.6, z0: HIGH[0], z1: HIGH[1], d: 0.4, posts: 2.8 },
          ])
          const m = lerp2(a, b, tipFirst ? 0.34 : 0.66)
          box(D.brick, [m[0] - n[0] * 0.9, m[1] - n[1] * 0.9], [(b[0] - a[0]) / L, (b[1] - a[1]) / L], 0.8, 0.8, 0, 18.6, false, D.stone)
          box(D.stone, [m[0] - n[0] * 0.9, m[1] - n[1] * 0.9], [(b[0] - a[0]) / L, (b[1] - a[1]) / L], 0.3, 0.3, 18.6, 20.3, false)
          return true
        }
        if (n[0] * toField < 0.5) return false
        const tip = Math.abs(a[1]) > Math.abs(b[1])
        suite(west, a, b, n, HW, tip ? 3.2 : 0.3, tip ? 0.3 : 3.2, () => null)
        lampLines.push([a, b, n])
        return true
      })
      flat(D.stone, w, HW)
    }
    // plant on the roof (the aerial): pale boxes in a row, clear of the raised middle
    const x = west ? -101.5 : 96.5
    for (const [y, l, w, h] of west ? [[-52, 4.5, 1.7, 2.4], [-40, 5, 1.7, 2.4], [-27, 3.4, 1.4, 1.7], [22, 3, 1.5, 1.8], [33, 5, 1.7, 2.4], [46, 4.4, 1.7, 2.4]] : [[-50, 4.5, 1.8, 2.4], [-38, 4.6, 1.7, 2.4], [-24, 5, 1.7, 2.4], [-9, 3.2, 1.5, 1.8], [8, 5, 1.7, 2.4], [22, 4.4, 1.7, 2.4], [37, 5, 1.7, 2.4], [50, 3.6, 1.6, 2]])
      box(D.stone, [x, y], [0, 1], l, w, H - 0.05, H + h, false)
  }
  prism(D.navy, blocks.wMid.ring, blocks.wMain.h - 0.1, blocks.wMid.h, D.stone)

  // the floodlights in rows along the roofs' field edges, with gaps in the middle (2018 and 2021 photos)
  for (const [a, b, n] of lampLines) {
    const L = dist(a, b), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = Math.floor(L / 6.6), z = Math.abs(a[1]) > 60 || Math.abs(b[1]) > 60 ? 41 : 40.5
    for (let i = 0; i < m; i++) {
      const s = (L - (m - 1) * 6.6) / 2 + i * 6.6, p: P2 = [a[0] + u[0] * s - n[0] * 0.7, a[1] + u[1] * s - n[1] * 0.7]
      if (Math.abs(p[1]) < (a[0] < 0 ? 18 : 5)) continue
      // a rack: a long box on two posts, its lamps in three groups
      box(D.navy, p, u, 3.1, 0.22, z + 0.8, z + 1.6)
      for (const o of [-2, 0, 2]) {
        const f: P2 = [p[0] + n[0] * 0.22 + u[0] * o, p[1] + n[1] * 0.22 + u[1] * o]
        panel(D.lamp, [f[0] - u[0] * 0.8, f[1] - u[1] * 0.8], [f[0] + u[0] * 0.8, f[1] + u[1] * 0.8], n, z + 0.95, z + 1.48)
      }
      for (const o of [-1.9, 1.9]) box(D.navy, [p[0] + u[0] * o, p[1] + u[1] * o], u, 0.09, 0.09, z - 0.05, z + 0.81, false)
    }
  }

  // the brick towers: a square corner tower with a tall arched window on
  // either face, a glazed slot, and a curved wall with blind arches
  const COURSES = [21.6, 27.9, 33.5, 39.7] // the darker brick bands (Burdette from the north-east; Barera 251)
  const course = (a: P2, b: P2, n: P2, z: number, h = 0.8) => {
    const o = 0.13, q = (p: P2, d: number, y: number): V3 => [p[0] + n[0] * d, p[1] + n[1] * d, y], N3: V3 = [n[0], n[1], 0]
    quad(D.brick, [q(a, o, z), q(b, o, z), q(b, o, z + h), q(a, o, z + h)], N3)
    quad(D.brick, [q(a, 0, z + h), q(b, 0, z + h), q(b, o, z + h), q(a, o, z + h)], UP)
    quad(D.brick, [q(a, 0, z), q(b, 0, z), q(b, o, z), q(a, o, z)], DOWN)
    const u: V3 = [b[0] - a[0], b[1] - a[1], 0]
    quad(D.brick, [q(a, 0, z), q(a, o, z), q(a, o, z + h), q(a, 0, z + h)], mul(u, -1))
    quad(D.brick, [q(b, 0, z), q(b, o, z), q(b, o, z + h), q(b, 0, z + h)], u)
  }
  const crown = (ring: P2[], h: number) => {
    // the flared brick cornice and its pale coping
    prism(D.brick, grow(ring, 0.3), h - 1.9, h - 0.4, D.brick, true)
    prism(D.stone, grow(ring, 0.45), h - 0.4, h, D.stone, true)
  }
  // ring indices of the faces: tower faces, the glazed slot, the blind arches
  const TOWERS: { key: string; ground: number; tower: number[]; slot: number; notch: [number, number]; blind: number[] }[] = [
    { key: 'swTower', ground: 15.9, tower: [4, 5], slot: 3, notch: [3.0, 9], blind: [0, 1, 2] },
    { key: 'nwTower', ground: 15.8, tower: [5, 6], slot: 4, notch: [0, 2.8], blind: [0, 1, 2] },
    { key: 'neTower', ground: 11.0, tower: [6, 7], slot: 5, notch: [0, 2.8], blind: [2, 3, 4] },
    { key: 'seTower', ground: 11.2, tower: [6, 7], slot: 5, notch: [1.4, 9], blind: [1, 2, 3, 4] },
  ]
  for (const { key, ground, tower, slot, notch, blind } of TOWERS) {
    const { ring, h } = blocks[key], N = ring.length, idx = (a: P2, b: P2) => ring.findIndex((p, i) => { const q = ring[(i + 1) % N]; return (near(p, a) && near(q, b)) || (near(p, b) && near(q, a)) })
    // The corner tower and the curved wall are two bodies of one height: a
    // notch 2.7 m wide, its roof at 41 m, runs in between them from the glazed
    // slot to the suites' roof (lidar, all four corners). The low model fills it.
    const P0 = ring[slot], P1 = ring[slot + 1], SL = dist(P0, P1), su: P2 = [(P1[0] - P0[0]) / SL, (P1[1] - P0[1]) / SL]
    const inn: P2 = -su[1] * Math.sign(CX - P0[0]) > 0 ? [-su[1], su[0]] : [su[1], -su[0]]
    const A = lerp2(P0, P1, Math.max(0, notch[0]) / SL), B = lerp2(P0, P1, Math.min(SL, notch[1]) / SL)
    const exit = (p: P2): [number, P2] => { // where a line in from the street leaves the ring at its far side
      let best: [number, P2] = [-1, p], far = 1
      ring.forEach((a, i) => {
        const b = ring[(i + 1) % N], e: P2 = [b[0] - a[0], b[1] - a[1]], den = inn[0] * e[1] - inn[1] * e[0]
        if (i === slot || Math.abs(den) < 1e-9) return
        const t = ((a[0] - p[0]) * e[1] - (a[1] - p[1]) * e[0]) / den, f = ((a[0] - p[0]) * inn[1] - (a[1] - p[1]) * inn[0]) / den
        if (t > far && f >= 0 && f <= 1) { far = t; best = [i, [p[0] + inn[0] * t, p[1] + inn[1] * t]] }
      })
      return best
    }
    const [ea, A1] = exit(A), [eb, B1] = exit(B)
    if (ea !== eb) throw new Error(`${key}: the notch leaves by two faces`)
    const body = (from: P2, start: number, end: number, to: P2, back: P2): P2[] => {
      const r: P2[] = [from]
      for (let i = start; ; i = (i + 1) % N) { r.push(ring[i]); if (i === end) break }
      return [...r, to, back].filter((p, i, l) => dist(p, l[(i + 1) % l.length]) > 0.02)
    }
    const corner = body(B, slot + 1, eb, B1, B), curved = body(A1, (ea + 1) % N, slot, A, A1)
    {
      const G = 1.0, o: P2 = [-inn[0], -inn[1]], g = (p: P2): P2 => [p[0] + inn[0] * G, p[1] + inn[1] * G], a = g(A), b = g(B), c = lerp2(a, b, 0.5), hw = dist(a, b) / 2
      quad(D.win, [up3(a, 0), up3(b, 0), up3(b, 41), up3(a, 41)], [o[0], o[1], 0])
      quad(D.stone, [up3(a, 41), up3(b, 41), up3(B1, 41), up3(A1, 41)], UP)
      for (const z of [40.2, 34.6, 29.2, 23.8, ground + 3]) rib(D.navy, c, su, o, hw, 0.3, z, z + 0.8)
      for (const m of [-0.33, 0.33]) rib(D.navy, [c[0] + su[0] * m * hw * 1.0, c[1] + su[1] * m * hw * 1.0], su, o, 0.08, 0.14, 0, 40.2, false)
    }
    for (const part of [corner, curved]) walls(D.brick, part, h - 1.8, (a, b, n, L) => {
      const i = idx(a, b), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], on = (s: number, d = 0): P2 => [a[0] + u[0] * s + n[0] * d, a[1] + u[1] * s + n[1] * d]
      if (tower.includes(i)) {
        const c = L / 2, r = 1.3, sill = ground + 3.2, spring = 39
        archWall(D.brick, a, u, n, L, 0, h - 1.8, { cs: [c], r, sill, spring, d: 0.5, back: D.win }, 0.55)
        // the navy panels between its lights, and a mullion
        for (const z of [38.5, 32.9, 27.9, 22.9]) if (z > sill + 2) rib(D.navy, on(c, -0.5), u, n, r, 0.24, z, z + 0.7)
        rib(D.navy, on(c, -0.5), u, n, 0.09, 0.17, sill, spring, false)
        for (const m of [-1, 1]) {
          // the jambs' moulding under the arch ring
          rib(D.brick, on(c + m * (r + 0.275)), u, n, 0.275, 0.14, sill - 0.5, spring)
        }
        for (const z of COURSES) if (z > ground + 1) {
          course(on(0), on(c - r - 0.62), n, z)
          course(on(c + r + 0.62), on(L), n, z)
        }
        // doors at the foot of the end faces
        if (Math.abs(n[1]) > 0.7) for (const [s, w, t] of [[c, 1.25, 2.7], [c - 2.7, 0.6, 2.3], [c + 2.7, 0.6, 2.3]])
          rib(D.navy, on(s), u, n, w, 0.1, ground - 1, ground + t)
        return true
      }
      if (i < 0) { // what is left of the slot's edge beside the glass
        const on0 = (p: P2) => Math.abs((p[0] - P0[0]) * inn[0] + (p[1] - P0[1]) * inn[1]) < 0.05
        if (on0(a) && on0(b)) for (const z of COURSES) course(a, b, n, z)
        return false
      }
      if (blind.includes(i)) {
        quad(D.brick, [up3(a, 0), up3(b, 0), up3(b, h - 1.8), up3(a, h - 1.8)], [n[0], n[1], 0])
        const r = Math.min(1.5, L * 0.27), spring = 38.6, place = (x: number, v: number, w: number): V3 => up3(on(L / 2 + x, w), v), foot = Math.max(ground, 13) + 1
        strokes(D.brick, new Pen().moveTo([-r, foot]).lineTo([-r, spring]).arc([0, spring], -Math.PI, 6).lineTo([r, foot]).paths, { width: 0.42, depth: 0.2, place })
        for (const z of COURSES) course(a, b, n, z)
        return true
      }
      return false
    })
    crown(corner, h)
    crown(curved, h)
  }
  // the east stair tower, with a tall strip window
  {
    const { ring, h } = blocks.eStair
    walls(D.brick, ring, h - 1.8, (a, b, n, L) => {
      if (n[0] < 0.9) { if (Math.abs(n[1]) > 0.9) course(a, b, n, 40.6); return false }
      holeWall(D.brick, a, b, n, 0, h - 1.8, [{ s0: 2.2, s1: 4.4, z0: 12, z1: 43.2, d: 0.6, posts: 1.1, bars: D.navy }])
      for (const z of [17, 22.6, 28.2, 33.8, 39.4]) rib(D.navy, [a[0] - 0.6, a[1] + 3.3], [0, 1], n, 1.1, 0.3, z, z + 0.8)
      for (const z of COURSES) { course([a[0], a[1]], [a[0], a[1] + 2.0], n, z); course([a[0], a[1] + 4.6], b, n, z) }
      return true
    })
    crown(ring, h)
  }
  // the east wing: big glazed arches over an open arcade (Burdette from the north-east)
  for (const [key, cs] of [['eWing', Array.from({ length: 12 }, (_, i) => 5 + i * 7)], ['eWing2', [3.8, 10.5]]] as [string, number[]][]) {
    const { ring, h } = blocks[key]
    walls(D.brick, ring, h - 0.4, (a, b, n, L) => {
      if (n[0] < 0.9) return false
      const u: P2 = [0, 1]
      archWall(D.brick, a, u, n, L, 0, 20.4, { cs, r: 1.7, sill: 0, spring: 16.6, d: 1.6, back: D.navy, reveal: D.navy })
      for (const c of cs) { // the concourse's balustrade, from jamb to jamb
        const q = (y: number, d: number, z: number): V3 => [a[0] - 1.6 + d, a[1] + c + y, z]
        quad(D.seats, [q(-1.7, 0.3, 11.4), q(1.7, 0.3, 11.4), q(1.7, 0.3, 12.7), q(-1.7, 0.3, 12.7)], [1, 0, 0])
        quad(D.seats, [q(-1.7, 0, 12.7), q(1.7, 0, 12.7), q(1.7, 0.3, 12.7), q(-1.7, 0.3, 12.7)], UP)
        quad(D.seats, [q(-1.7, 0, 11.4), q(1.7, 0, 11.4), q(1.7, 0.3, 11.4), q(-1.7, 0.3, 11.4)], DOWN)
      }
      archWall(D.brick, a, u, n, L, 20.4, h - 0.4, { cs, r: 2.1, sill: 23.1, spring: 29.4, d: 0.5, back: D.win }, 0.5)
      for (const c of cs) {
        rib(D.navy, [a[0] - 0.5, a[1] + c], u, n, 2.1, 0.22, 28.7, 29.4)
        for (const m of [-0.7, 0.7]) rib(D.navy, [a[0] - 0.5, a[1] + c + m], u, n, 0.07, 0.13, 23.1, 28.7, false)
      }
      course(a, b, n, 21.2, 0.7)
      course(a, b, n, h - 2.0, 0.7)
      // the piers' lines between the arches
      for (let i = 0; i + 1 < cs.length; i++) { const m = (cs[i] + cs[i + 1]) / 2; for (const [z0, z1] of [[0, 21.2], [21.9, h - 2]]) rib(D.brick, [a[0], a[1] + m], u, n, 0.35, 0.24, z0, z1) }
      return true
    })
    prism(D.stone, grow(ring, 0.3), h - 0.4, h, D.stone, true)
  }
  // over it the glazed top of the main block, between navy fins
  for (const [y0, y1] of [[-55.6, 32.2], [44, 57.6]]) {
    panel(D.win, [103, y0], [103, y1], [1, 0], 36.2, 39.7)
    const m = Math.round((y1 - y0) / 5.5)
    for (let i = 0; i <= m; i++) rib(D.navy, [103, y0 + 0.35 + ((y1 - y0 - 0.7) * i) / m], [0, 1], [1, 0], 0.35, 0.85, 35.4, 40.5)
  }
  // the west arcade on Main Street: a free-standing wall of two storeys of
  // open arches, tied back to the suites over an open light well (lidar, NAIP)
  {
    const { ring, h } = blocks.wArcade, x = ring[0][0], y0 = ring[0][1], y1 = ring[2][1], TH = 1.8, L = y1 - y0, n: P2 = [-1, 0], u: P2 = [0, -1]
    const cs = Array.from({ length: 17 }, (_, i) => y1 - 51 + i * 6.375), WELL = 25.8
    // heights from Barera 251 by the camera's pitch, the sills agreeing with the lidar's well floor
    archWall(D.brick, [x, y1], u, n, L, 0, WELL, { cs, r: 1.75, sill: 0, spring: 20.6, d: 1.5, back: D.navy, reveal: D.navy })
    archWall(D.brick, [x, y1], u, n, L, WELL, h - 0.4, { cs, r: 1.75, sill: 26, spring: 31.4, d: 1.5, back: D.navy, reveal: D.navy })
    quad(D.brick, [[x + TH, y0, WELL], [x + TH, y1, WELL], [x + TH, y1, h - 0.4], [x + TH, y0, h - 0.4]], [1, 0, 0])
    for (const [y, m] of [[y0, -1], [y1, 1]]) quad(D.brick, [[x, y, 0], [x + TH, y, 0], [x + TH, y, h - 0.4], [x, y, h - 0.4]], [0, m, 0])
    prism(D.stone, [[x - 0.3, y0], [x + TH + 0.2, y0], [x + TH + 0.2, y1], [x - 0.3, y1]], h - 0.4, h, D.stone, true)
    course([x, y1], [x, y0], n, 24.9, 0.7)
    course([x, y1], [x, y0], n, h - 2.0, 0.7)
    quad(D.stone, [[x + TH, y0, WELL], [-108.5, y0, WELL], [-108.5, y1, WELL], [x + TH, y1, WELL]], UP)
    for (let i = 0; i <= 17; i++) {
      const y = i === 0 ? y1 - 0.9 : i === 17 ? y0 + 0.9 : y1 - (cs[i - 1] + cs[i]) / 2
      if (i > 0 && i < 17) { for (const [z0, z1] of [[0, 24.9], [25.6, h - 2]]) rib(D.brick, [x, y], u, n, 0.35, 0.24, z0, z1) }
      box(D.navy, [(x + TH - 108.5) / 2, y], [1, 0], (-108.5 - x - TH) / 2 + 0.05, 0.35, 33.2, 34.8)
      if (Math.abs(y + 1.5) > 16) rib(D.navy, [-108.5, y], [0, 1], n, 0.4, 0.95, 34.8, 40.6)
    }
    // the pale beam across each upper arch
    for (const c of cs) rib(D.stone, [x + 1.5, y1 - c], u, n, 1.75, 1.0, 29.9, 30.8)
  }

  // ------------------------------------------------------------ scoreboards
  const blockM = (cx: number, zc: number, w: number, y: number, out: number, depth: number) => {
    // `out` is the side the reader stands on: -1 south, 1 north
    const h = w * M_ASPECT, R = ccw(BLOCK_M), P = (i: number, d: number): V3 => [cx - out * (R[i][0] - 0.5) * w, y + out * d, zc + (R[i][1] - 0.5) * h]
    for (const [a, b, c] of earcut(R)) tri(D.maize, P(a, depth), P(b, depth), P(c, depth), [0, out, 0])
    if (depth > 0.1) R.forEach((p, i) => { const j = (i + 1) % R.length, q = R[j]; quad(D.maize, [P(i, 0), P(j, 0), P(j, depth), P(i, depth)], [-out * (q[1] - p[1]), 0, -(q[0] - p[0])]) })
  }
  const WORDS = 'MICHIGAN STADIUM', GAP = 0.13, SPACE = 0.5, M_W = 1.22
  const wordWidth = [...WORDS].reduce((s, c) => s + (c === ' ' ? SPACE : (c === 'M' ? M_W : capital(c).w) + GAP), -GAP)
  for (const { x: xm, y, back } of BOARDS) {
    const z0 = BOARD_TOP - BOARD_H, x0 = xm - BOARD_W / 2, x1 = xm + BOARD_W / 2, yf = y - (back * BOARD_D) / 2, yb = y + (back * BOARD_D) / 2
    prism(D.navy, [[x0, yf], [x1, yf], [x1, yb], [x0, yb]], z0, BOARD_TOP, D.navy, true)
    prism(D.navy, [[x0 + 0.8, y - 1.2], [x1 - 0.8, y - 1.2], [x1 - 0.8, y + 1.2], [x0 + 0.8, y + 1.2]], z0 - 0.4, z0, D.navy, true)
    // the field side: the middle screen and the two side panels, the name over
    // them, the Ms beside them (GoBlue9, 9 September 2023: the south board)
    const f = -back
    for (const [a, b] of [[-SCREEN.half, -13.55], [-13.3, 13.3], [13.55, SCREEN.half]])
      prism(D.win, [[xm + a, yf], [xm + b, yf], [xm + b, yf + f * 0.12], [xm + a, yf + f * 0.12]], z0 + SCREEN.z0, z0 + SCREEN.z1, D.win, true)
    const cap = 25.6 / wordWidth, zl = z0 + 17.9 - cap / 2
    let s = -wordWidth / 2
    const letters = new Part(), FLAT = 0.09 // the small letters stand 9 cm off the board, without sides
    for (const c of WORDS) {
      if (c === ' ') { s += SPACE; continue }
      const at0 = s
      if (c === 'M') blockM(xm - f * (at0 + M_W / 2) * cap, zl + cap / 2, M_W * cap, yf, f, FLAT)
      else strokes(letters, capital(c).pen.paths, { width: 0.2, depth: FLAT, place: (a: number, b: number, d: number): V3 => [xm - f * (at0 + a) * cap, yf + f * d, zl + b * cap] })
      s += (c === 'M' ? M_W : capital(c).w) + GAP
    }
    for (let i = 0; i < letters.pos.length; i += 9) { // their faces only; a Part keeps (x, z, -y)
      const v = (k: number): V3 => [letters.pos[i + k], -letters.pos[i + k + 2], letters.pos[i + k + 1]]
      if (-letters.nrm[i + 2] * f > 0.9) D.maize.tri(v(0), v(3), v(6))
    }
    for (const m of [-1, 1]) blockM(xm + m * 25.25, z0 + 10.5, 2.2, yf, f, FLAT)
    // the back: the great M (the north one's photographed in 2023, the south one's in 2021 on the older board)
    blockM(xm, z0 + M_MID, M_WIDTH, yb, back, 0.3)
    COLUMN_X.forEach((c, i) => {
      const cx = xm + c, rr = columnR(i)
      if (back === 1 && i === 0) { round(D.stone, cx, y, rr, rr, 0, z0 - 0.3); return } // the north-west one stands lower, without a foot
      round(D.stone, cx, y, rr, rr, 16.9, z0 - 0.3)
      // its gusseted foot
      round(D.stone, cx, y, rr + 0.6, rr + 0.6, 0, 16.9)
      round(D.stone, cx, y, rr + 0.6, rr, 16.9, 17.8)
    })
  }

  // round off the arithmetic's noise, so that corners which should be one are written once
  for (const p of Object.values(D)) {
    p.pos = p.pos.map((v: number) => Math.round(v * 10000) / 10000 + 0)
    p.nrm = p.nrm.map((v: number) => Math.round(v * 5000) / 5000 + 0)
  }
  return D
}
const UNDER = 5 // how far the open concourse reaches in under the ends' fascia, in the detail model

if (import.meta.main) {
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  for (const { part, material } of parts) console.log(material.name.padEnd(24), part.triangles)
  if (triangles > 6500) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Michigan Stadium', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 0, osm: 'relation/1637002',
  })
  if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
  const outPath = new URL('../models/a2-michigan-stadium.glb', import.meta.url).pathname
  await Bun.write(outPath, glb)
  console.log(`${outPath}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)

  const d = buildDetail()
  const fine: { part: Part; material: MaterialSpec }[] = [
    { part: d.seats, material: finish('big-house-seat-blue', 0x8193b2) },
    { part: d.stone, material: PALETTE.stone },
    { part: d.brick, material: finish('big-house-brick', 0xb8735b) },
    { part: d.navy, material: finish('big-house-navy', 0x46536f) },
    { part: d.win, material: PALETTE.window },
    { part: d.lamp, material: FLOODLIGHT },
    // the same maize paints the seats, which are dark at night, and the boards' letters, which are lit
    { part: d.maize, material: { ...finish('big-house-maize', 0xeac13a), floodlight: (p: V3) => (Math.abs(p[1]) > 115 ? 1 : 0) } },
  ]
  const fineTriangles = fine.reduce((s, { part }) => s + part.triangles, 0)
  for (const { part, material } of fine) console.log(material.name.padEnd(24), part.triangles)
  if (fineTriangles > 40000) throw new Error(`Detail triangle budget exceeded: ${fineTriangles}`)
  const fineGlb = writeGlb('Michigan Stadium', fine, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 0, osm: 'relation/1637002',
  })
  console.log(`detail: ${fineTriangles} triangles, ${fineGlb.length} bytes`)
  if (fineGlb.length > 1500000) throw new Error(`Detail file budget exceeded: ${fineGlb.length}`)
  const finePath = new URL('../models/a2-michigan-stadium.detail.glb', import.meta.url).pathname
  await Bun.write(finePath, fineGlb)
  console.log(`${finePath}: ${fineTriangles} triangles, ${fineGlb.length} bytes`)
}
