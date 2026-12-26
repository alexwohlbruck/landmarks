/**
 * Apple Fifth Avenue (Bohlin Cywinski Jackson 2006; cube rebuilt with 15
 * panels 2011; store and plaza rebuilt by Foster + Partners 2017-19), the
 * glass cube on the General Motors Building plaza, 767 Fifth Avenue,
 * Manhattan. Procedural, CC0-1.0.
 *   bun generators/nyc-apple-fifth-avenue.ts
 *
 * Writes two GLBs in one frame: the landmark on closed ground, and
 * `.below.glb`, which a map draws instead where it opens its ground
 * (`opening`, docs/reference.md): the same cube over the real drop, with the
 * stair, the lift and the store below. See "The store below" further down.
 *
 * The first model here with translucent glass (STYLE.md, "Translucent
 * glass"): the cube is pale blue `glass` at opacity 0.3, double-sided, so the map
 * draws what stands inside it. An empty glass box reads as nothing, so the
 * cube carries what is really seen through it.
 *
 * What makes it itself, and the photo each comes from:
 * 1. a clear glass cube, 32 ft on a side, of three full-height panels a
 *    wall and three on the roof, on a pale stone plaza in front of the GM
 *    Building (a, t, v);
 * 2. the Apple logo hanging in the upper middle of the cube, facing Fifth
 *    Avenue, on a rod from the roof's beams (a, t, v, c);
 * 3. the mirror-steel cylinder of the lift at the centre, the spiral stair
 *    round it going down into the store (a, n, t);
 * 4. the glass entrance vestibule on the Fifth Avenue face (a, t, v);
 * 5. the plaza: eighteen round mirror-steel "sky lenses" in two 3 x 3
 *    groups north and south of the cube, flush round skylights, steps down
 *    to the Fifth Avenue sidewalk, and the planters round the secondary
 *    stairs at the ends (n, t, v, OSM).
 *
 * Frame: authored x east, y north, z up, metres (mesh.ts converts), turned
 * to the Manhattan grid: model north is up Fifth Avenue, bearing 29. In
 * that frame OSM's cube, plaza, lenses and planters all fall on the axes.
 * Origin: the centre of the cube (the centroid of OSM way/156958129),
 * -73.9729641, 40.7638426, on the sidewalk's level; the plaza deck is
 * H_P = 0.6 m above it.
 *
 * Published (Wikipedia, "Apple Fifth Avenue", citing the NYT, Foster +
 * Partners and Apple; https://en.wikipedia.org/wiki/Apple_Fifth_Avenue):
 * - cube 32 ft (9.75 m) on each side; 15 glass panels since 2011,
 *   unchanged in 2017-19: three a wall and three on the roof, so each wall
 *   shows two vertical joints and no horizontal ones (photos a, t agree);
 * - a mirrored stainless-steel cylinder holding the lift, 43 cantilevered
 *   steps round it, short glass walls on the steps;
 * - 18 sky lenses (reflective steel shells with glass tops, used as seats),
 *   nine each side of the entrance in three rows of three;
 * - 62 circular frosted skylights flush with the plaza's stone floor.
 * OSM (ODbL; https://www.openstreetmap.org, fetched 2026-11-02):
 * - cube way/156958129 (9.1 m square; the published 9.75 m is used);
 * - plaza multipolygon relation/17344272 and its outer way/1262390676: the
 *   Fifth Avenue edge at x = -12.4, the GM Building's face at x = 16.6,
 *   wider ends to x = 22.6, y from -30.6 to 30.1;
 * - the 18 sky lenses, way/1262390689-1262390706 (`window=skylight`),
 *   2.06 m across, centres used as mapped;
 * - steps down to the sidewalk: 2 (north), 3 (middle), 4 (south) steps
 *   over 1.3 m, way/1262390688, 1262390709, 1262390686, so the deck is
 *   about 0.6 m above the sidewalk; drawn as three 0.2 m steps along the
 *   whole edge, as photos t and a show;
 * - the secondary stairs and their 1 m retaining walls and planters,
 *   way/1262390669-1262390683.
 * Measured from photos, scaled by the cube's 9.75 m:
 * - logo 2.2 m tall, its centre 6.0 m above the floor (a, with the
 *   perspective of the cube's back edges); its width follows from the
 *   traced outline, 1.79 m (1.7 m was measured). It hangs under the
 *   western north-south roof beam, 3.25 m behind the west wall, not at the
 *   cube's centre (t and t vertical: it sits just behind the west wall,
 *   its rod rising straight into that beam);
 * - logo 0.2 m thick (t: its grey edge against the face, seen about 33
 *   degrees off square; a shows the edge only as a thin rim round the bite);
 * - the hanger (a, t vertical): one thin rod rises from the top of the
 *   leaf, near its left end (0.53 of the logo's width, a), straight up
 *   into the glass roof beam above, fixed with a clamp. The roof's glass
 *   beams run both ways, a 3 x 3 grid (a: the clamped beams receding from
 *   the west wall's joints; t, t vertical);
 * - lift cylinder 2.6 m across, standing 2.9 m above the floor (a);
 * - vestibule 3.4 m wide, 3.5 m tall, projecting 1.5 m (a: its underside
 *   shows as a 0.1 m band from the street; t);
 * - sky lenses about 0.45 m tall (n); flush skylights about 1.5 m across
 *   on a pitch of about 3.8 m (a: the row in front of the cube).
 * Estimated or invented:
 * - the flush skylights' layout: 51 discs on a 3.8 m grid clear of the
 *   cube and lenses, where the real 62 are spread over the plaza (n, t
 *   show rows of them; no plan was found);
 * - the stairwell: 3.4 m opening radius, treads 1.35-3.2 m from the
 *   centre, and its direction of turn. The real stair drops 7 m to the
 *   store; the model can't go below the street, so one turn of treads is
 *   drawn falling through the 0.6 m deck over the store's lit floor, which
 *   reads as a stair going down from above;
 * - the frame: the real cube is all but frameless (silicone joints, glass
 *   fins, small steel fittings). STYLE.md asks for a solid frame to carry
 *   the outline, so the edges are thin pale steel bars; the joints are glass
 *   fins 0.6 m deep (estimated), which the map draws nearly opaque edge-on;
 * - the hanger's size: the real rod is a few centimetres thick and too
 *   thin to read on the map (STYLE.md), so it is drawn 0.08 m, in a steel
 *   darker than the frame's so it reads through the glass;
 * - the roof beams' depth, 1.0 m: in t vertical the rod meets its beam
 *   about 1 m above the leaf, which with the logo's centre at 6.0 m would
 *   need beams 2 m deep; the beams look 0.6-1 m, so the drawn rod is
 *   about 2 m, twice the photo's;
 * - the east-west roof joints' thin steel seals: a, t show steel clamps on
 *   those beams, but which way the three roof panels' joints run is not
 *   clear, so both directions are sealed alike;
 * - the planters' tops, drawn as plain stone (they hold honey locusts).
 * The store below (the `.below.glb` only). Published:
 * - the stair drops 7 m on 43 cantilevered treads of stainless steel round
 *   the mirror-steel lift, carrying a floating cylinder of glass (Wikipedia;
 *   Apple's release of 2019-09-19,
 *   https://www.apple.com/newsroom/2019/09/apple-fifth-avenue-the-cube-is-back/).
 *   The all-glass stair of 2006 is gone;
 * - the lenses and skylights bring daylight into the store, whose ceiling is
 *   backlit to match it (the same release).
 * Seen in photos (s, o): a pale stone floor, rows of long oak tables on
 * square legs, pale walls, a dark video wall at one end, and the view down
 * through a lens's glass top.
 * Estimated:
 * - the stair's turn, one full turn anticlockwise going down from the door
 *   on the west (the turn already drawn above ground), which gives a going
 *   of 0.33 m on the walking line; its outer glass rail and
 *   the one round the well, 1 m tall;
 * - the ceiling, 1.4 m under the deck, so the room is 5.6 m tall: the
 *   release says only that it was raised;
 * - the room's plan, 26 x 44 m inside the plaza's own edges, and where the
 *   tables stand: 5.2 x 1.5 m, 0.92 m tall (s, by the people), clear of the
 *   stair. No plan was found, and nearly all of it is out of sight;
 * - the lenses' glass tops, clear here to see through, `window` above ground.
 * Left out below: goods, seats, trees, people, the doors behind the
 *   secondary stairs, which stay shut as above ground.
 * Left out: the honey locusts and benches in the groves at the ends, the
 *   doors, the balustrades round the stair, the GM Building itself (not
 *   replaced).
 *
 * The logo (traced): Wikimedia Commons, "Apple logo black.svg", one path
 * in a 814 x 1000 viewBox, the body with its bite then the leaf.
 *   https://commons.wikimedia.org/wiki/File:Apple_logo_black.svg
 * Commons marks it public domain: the shape is too simple for copyright.
 * It is still Apple's trademark; it is drawn here only because it is on
 * the building.
 *
 * Night (n, 2021): the cube is clear and dark, its inside lit: the steel
 * cylinder and the floor round it shine, the glass edges glow, the flush
 * skylights and the lens tops glow white from the store below. So the
 * steel and stone inside the cube carry `floodlight`, the skylights and
 * lens tops are `window`, and so is the store floor seen down the
 * stairwell (the same lit store; it was `entrance`, which glows alike, and
 * gave its material slot to the hanger), the logo is `neon-apple`, and the
 * glass stays `glass`. The hanger is floodlit like the steel, so the lit
 * logo isn't left floating.
 *
 * Photos (Wikimedia Commons; all EVIDENCE):
 * - a "Apple Fifth Avenue (51396585920).jpg", ajay_suresh, CC BY 2.0,
 *   2021-08-21: the Fifth Avenue (west) face, square on.
 *   https://commons.wikimedia.org/wiki/File:Apple_Fifth_Avenue_(51396585920).jpg
 * - t "Apple Store 5th Avenue.jpg" and "Apple Store 5th Avenue
 *   (vertical).jpg", Filip Troníček, CC BY-SA 4.0, 2023-04-30: from the
 *   south-west; the joints, the vestibule, the steps, the skylights.
 *   https://commons.wikimedia.org/wiki/File:Apple_Store_5th_Avenue.jpg
 *   https://commons.wikimedia.org/wiki/File:Apple_Store_5th_Avenue_(vertical).jpg
 * - v "View of Apple Fifth Avenue from Central Park.jpg", Filip Troníček,
 *   CC BY-SA 4.0, 2023: from the north-west, far.
 *   https://commons.wikimedia.org/wiki/File:View_of_Apple_Fifth_Avenue_from_Central_Park.jpg
 * - c "Apple Store Fifth Avenue 001.jpg", Kidfly182, CC BY-SA 4.0,
 *   2021-08-21: from the north-west, low.
 *   https://commons.wikimedia.org/wiki/File:Apple_Store_Fifth_Avenue_001.jpg
 * - n "Apple Fifth Avenue at night.jpg", Ɱ, CC BY-SA 4.0, 2021-06-02: from
 *   the east, at night, sky lenses in front.
 *   https://commons.wikimedia.org/wiki/File:Apple_Fifth_Avenue_at_night.jpg
 * - o "Apple Fifth through an oculus.jpg", Ɱ, CC BY-SA 4.0, 2021: down
 *   through a sky lens; the lens's steel shell and glass top.
 *   https://commons.wikimedia.org/wiki/File:Apple_Fifth_through_an_oculus.jpg
 * - g "Grand Army Plaza Dec 2020 11.jpg", Epicgenius, CC BY-SA 4.0: from
 *   the north up Fifth Avenue, far.
 *   https://commons.wikimedia.org/wiki/File:Grand_Army_Plaza_Dec_2020_11.jpg
 * - s "Apple Store 5th Avenue 2024.jpg", Seasider53, CC BY 4.0, 2024: the
 *   store, from the stair.
 *   https://commons.wikimedia.org/wiki/File:Apple_Store_5th_Avenue_2024.jpg
 * The NAIP orthophoto was tried and is useless here: the GM Building leans
 * over the plaza.
 *
 * Doubts: whether a second logo faces north and south (a shows a thin
 * edge-on sliver north of centre, t a faint second apple, either a
 * reflection or another logo; one logo, lit both sides, is drawn); the
 * logo's height against its rod (see the roof beams); the skylight layout; the
 * stair's turn; the plaza's height varies 0.3-0.65 m along the sidewalk.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { ccw, earcut, type XY } from './dc-nmaahc'

const glass = new Part(), steel = new Part(), logo = new Part(), stone = new Part(), lights = new Part(), hanger = new Part()

// ------------------------------------------------------------ dimensions
const H_P = 0.6 // plaza deck above the sidewalk
const S = 9.75 / 2 // the cube's half side
const H_C = H_P + 9.75 // the cube's top
const R_OPEN = 3.4 // stairwell opening
const R_CYL = 1.3 // lift cylinder
const R_STEP = 3.2 // treads' outer edge
const D_ROOF = 1.0 // the glass roof beams' depth (estimated: tv, the logo's rod meets one about a metre above the leaf)
const N = 24 // segments round the stairwell (corners of the cube's floor fall on them)

/** What `closed` drew: triangles from..to of a part, which the model of the open ground leaves out. */
const shut: { part: Part; from: number; to: number }[] = []
function closed(draw: () => void) {
  const all = [glass, steel, logo, stone, lights, hanger], from = all.map((p) => p.triangles)
  draw()
  all.forEach((part, i) => shut.push({ part, from: from[i], to: part.triangles }))
}

// ------------------------------------------------------------ helpers
/** An axis-aligned box; `bottom` adds the underside. */
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, bottom = false) {
  const c = (x: number, y: number, z: number): V3 => [x, y, z]
  p.quad(c(x0, y0, z1), c(x1, y0, z1), c(x1, y1, z1), c(x0, y1, z1))
  if (bottom) p.quad(c(x0, y0, z0), c(x0, y1, z0), c(x1, y1, z0), c(x1, y0, z0))
  p.quad(c(x0, y0, z0), c(x1, y0, z0), c(x1, y0, z1), c(x0, y0, z1))
  p.quad(c(x1, y1, z0), c(x0, y1, z0), c(x0, y1, z1), c(x1, y1, z1))
  p.quad(c(x1, y0, z0), c(x1, y1, z0), c(x1, y1, z1), c(x1, y0, z1))
  p.quad(c(x0, y1, z0), c(x0, y0, z0), c(x0, y0, z1), c(x0, y1, z1))
}
const ring = (cx: number, cy: number, r: number, z: number, n: number, a0 = 0): V3[] =>
  Array.from({ length: n }, (_, i) => {
    const a = a0 + (i / n) * Math.PI * 2
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
  })
/** A flat disc facing up. */
const disc = (p: Part, cx: number, cy: number, r: number, z: number, n: number) => p.cap(ring(cx, cy, r, z, n), true)

// ------------------------------------------------------------ the plaza deck
// Stone boxes from the sidewalk to the deck, tiled round the cube's square
// and the two secondary stairwells (way/1262390669-1262390683).
const X_W = -11.1, X_E = 16.6, X_END = 22.6
const Y_S = -30.64, Y_N = 30.11
const slots = [
  { x0: 6.07, x1: 13.63, y0: 25.39, y1: 27.32, wall: 25.39, side: 1 }, // north
  { x0: 6.1, x1: 13.65, y0: -27.85, y1: -25.95, wall: -25.95, side: -1 }, // south
]
box(stone, X_W, Y_S, 0, -S, Y_N, H_P) // west of the cube
closed(() => {
  box(stone, -S, Y_S, 0, S, -S, H_P) // south of the cube
  box(stone, -S, S, 0, S, Y_N, H_P) // north of the cube
})
box(stone, S, slots[1].y1, 0, X_E, slots[0].y0, H_P) // east of the cube, between the stairwells
for (const s of slots) {
  const [ya, yb] = s.side > 0 ? [s.y1, Y_N] : [Y_S, s.y0]
  box(stone, S, ya, 0, X_E, yb, H_P) // beyond the stairwell
  box(stone, S, s.y0, 0, s.x0, s.y1, H_P) // west of it
  box(stone, s.x1, s.y0, 0, X_E, s.y1, H_P) // east of it
  // the wide end of the plaza, out to the GM Building's wings
  const [e0, e1] = s.side > 0 ? [15.08, Y_N] : [Y_S, -15.54]
  box(stone, X_E, e0, 0, X_END, e1, H_P)
  // the stairwell: steps down westward to the store's door, its floor lit
  for (let k = 0; k < 4; k++) {
    const x1 = s.x1 - k * ((s.x1 - s.x0) / 4)
    box(stone, x1 - (s.x1 - s.x0) / 4, s.y0, 0, x1, s.y1, H_P * (1 - (k + 1) / 5))
  }
  // a 1 m parapet on its plaza side and the planter beyond (OSM: retaining walls, height 1)
  box(stone, s.x0, s.wall - (s.side > 0 ? 0.3 : 0), H_P, s.x1, s.wall + (s.side > 0 ? 0 : 0.3), H_P + 1.0)
  box(stone, s.x1 - 0.3, s.y0, H_P, s.x1, s.y1, H_P + 1.0)
  const [p0, p1] = s.side > 0 ? [s.y1, Y_N] : [Y_S, s.y0]
  box(stone, 4.04, p0, H_P, 14.6, p1, H_P + 1.0)
}
// three risers down to the Fifth Avenue sidewalk along the whole edge
for (let k = 0; k < 2; k++) box(stone, X_W - (k + 1) * 0.43, Y_S, 0, X_W - k * 0.43, Y_N, H_P - (k + 1) * 0.2)

// ------------------------------------------------------------ the cube's floor, stairwell and lift
// The floor inside the cube: its square, less the round stairwell. With
// N = 24 starting at 45 degrees, the square's corners fall on the rays.
{
  const sq = (a: number): V3 => {
    const c = Math.cos(a), s = Math.sin(a), t = S / Math.max(Math.abs(c), Math.abs(s))
    return [c * t, s * t, H_P]
  }
  for (let i = 0; i < N; i++) {
    const a0 = Math.PI / 4 + (i / N) * Math.PI * 2, a1 = Math.PI / 4 + ((i + 1) / N) * Math.PI * 2
    const i0: V3 = [R_OPEN * Math.cos(a0), R_OPEN * Math.sin(a0), H_P], i1: V3 = [R_OPEN * Math.cos(a1), R_OPEN * Math.sin(a1), H_P]
    stone.quad(i0, sq(a0), sq(a1), i1)
    // the stairwell's wall, facing in, down to the store
    closed(() => stone.quad([i1[0], i1[1], 0], [i0[0], i0[1], 0], i0, i1))
  }
  // the store's lit floor at the bottom of the well, lit like the skylights
  closed(() => disc(lights, 0, 0, R_OPEN, 0.02, N))
}
// The lift: a mirror-steel cylinder from the store to 2.9 m above the floor.
{
  const lo = ring(0, 0, R_CYL, 0, 16), hi = ring(0, 0, R_CYL, H_P + 2.9, 16)
  steel.loft([lo, hi])
  steel.cap(hi, true)
}
// The stair: one turn of cantilevered treads round the lift, falling from
// the floor to the store (compressed; see the header). It starts at the
// west, by the door, and turns anticlockwise seen from above.
function stair(TREADS: number, ARC: number, first: number, rise: number) {
  const PITCH = (Math.PI * 2) / TREADS, T = 0.07
  for (let k = 0; k < TREADS; k++) {
    const a0 = Math.PI + k * PITCH + PITCH * 0.14, a1 = a0 + PITCH * ARC
    const z1 = first - k * rise, z0 = z1 - T
    const pt = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
    const top = [pt(R_CYL, a0, z1), pt(R_STEP, a0, z1), pt(R_STEP, a1, z1), pt(R_CYL, a1, z1)]
    const bot = [pt(R_CYL, a0, z0), pt(R_STEP, a0, z0), pt(R_STEP, a1, z0), pt(R_CYL, a1, z0)]
    steel.quad(top[0], top[1], top[2], top[3])
    steel.quad(bot[0], bot[3], bot[2], bot[1])
    steel.quad(bot[1], bot[2], top[2], top[1]) // outer edge
    steel.quad(bot[0], bot[1], top[1], top[0]) // leading edge
    steel.quad(bot[2], bot[3], top[3], top[2]) // trailing edge
  }
}
closed(() => stair(24, 0.72, H_P - 0.03, (H_P - 0.12) / 24))

// ------------------------------------------------------------ the glass cube
// Outward-wound walls and roof, double-sided in the material.
{
  const c = (x: number, y: number, z: number): V3 => [x, y, z]
  glass.quad(c(-S, -S, H_P), c(S, -S, H_P), c(S, -S, H_C), c(-S, -S, H_C)) // south
  glass.quad(c(S, S, H_P), c(-S, S, H_P), c(-S, S, H_C), c(S, S, H_C)) // north
  glass.quad(c(S, -S, H_P), c(S, S, H_P), c(S, S, H_C), c(S, -S, H_C)) // east
  // the west wall, round the vestibule's opening
  const VW = 1.7, VH = H_P + 3.5, VD = 1.5
  glass.quad(c(-S, S, H_P), c(-S, VW, H_P), c(-S, VW, H_C), c(-S, S, H_C))
  glass.quad(c(-S, -VW, H_P), c(-S, -S, H_P), c(-S, -S, H_C), c(-S, -VW, H_C))
  glass.quad(c(-S, VW, VH), c(-S, -VW, VH), c(-S, -VW, H_C), c(-S, VW, H_C))
  glass.quad(c(-S, -S, H_C), c(S, -S, H_C), c(S, S, H_C), c(-S, S, H_C)) // roof
  // the vestibule: a glass box on the Fifth Avenue face
  const X = -S - VD
  glass.quad(c(X, VW, H_P), c(X, -VW, H_P), c(X, -VW, VH), c(X, VW, VH))
  glass.quad(c(X, -VW, H_P), c(-S, -VW, H_P), c(-S, -VW, VH), c(X, -VW, VH))
  glass.quad(c(-S, VW, H_P), c(X, VW, H_P), c(X, VW, VH), c(-S, VW, VH))
  glass.quad(c(X, -VW, VH), c(-S, -VW, VH), c(-S, VW, VH), c(X, VW, VH))
  // the frame: corners, eaves and sills, thin pale steel
  const F = 0.09, J = 0.05
  for (const [x, y] of [[-S, -S], [S, -S], [S, S], [-S, S]]) box(steel, x - F, y - F, H_P, x + F, y + F, H_C + F)
  box(steel, -S - F, -S - F, H_C - F, S + F, -S + F, H_C + F)
  box(steel, -S - F, S - F, H_C - F, S + F, S + F, H_C + F)
  box(steel, -S - F, -S + F, H_C - F, -S + F, S - F, H_C + F)
  box(steel, S - F, -S + F, H_C - F, S + F, S - F, H_C + F)
  box(steel, -S - F, -S - F, H_P, S + F, -S + F, H_P + 0.1)
  box(steel, -S - F, S - F, H_P, S + F, S + F, H_P + 0.1)
  box(steel, S - F, -S + F, H_P, S + F, S - F, H_P + 0.1)
  box(steel, -S - F, VW, H_P, -S + F, S - F, H_P + 0.1)
  box(steel, -S - F, -S + F, H_P, -S + F, -VW, H_P + 0.1)
  // The panel joints: a glass fin standing in from each, and a glass beam
  // under each roof joint. Three panels a side, so joints at ±S/3. Seen
  // edge-on the fins draw as the cube's tinted vertical lines.
  const D = 0.6
  for (const t of [-S / 3, S / 3]) {
    glass.quad(c(t, -S, H_P), c(t, -S + D, H_P), c(t, -S + D, H_C), c(t, -S, H_C)) // south fins
    glass.quad(c(t, S - D, H_P), c(t, S, H_P), c(t, S, H_C), c(t, S - D, H_C)) // north fins
    glass.quad(c(S - D, t, H_P), c(S, t, H_P), c(S, t, H_C), c(S - D, t, H_C)) // east fins
    glass.quad(c(-S, t, VH), c(-S + D, t, VH), c(-S + D, t, H_C), c(-S, t, H_C)) // west fins, over the vestibule
    glass.quad(c(t, -S, H_C - D_ROOF), c(t, S, H_C - D_ROOF), c(t, S, H_C), c(t, -S, H_C)) // roof beams, north-south
    box(steel, t - J, -S + F, H_C - J, t + J, S - F, H_C + J) // the roof joints' thin seals
    // and east-west: the roof's beams make a 3 x 3 grid (a: the clamped
    // beams receding from the west wall's joints; t, tv)
    glass.quad(c(-S, t, H_C - D_ROOF), c(S, t, H_C - D_ROOF), c(S, t, H_C), c(-S, t, H_C))
    box(steel, -S + F, t - J, H_C - J, S - F, t + J, H_C + J)
  }
  // the vestibule's edges
  for (const y of [-VW, VW]) {
    box(steel, X - J, y - J, H_P, X + J, y + J, VH)
    box(steel, X - J, y - J, VH - J, -S, y + J, VH + J)
  }
  box(steel, X - J, -VW + J, VH - J, X + J, VW - J, VH + J)
  box(steel, -S - J, -VW, VH - J, -S + J, VW, VH + J)
}

// ------------------------------------------------------------ the logo
// The Apple logo traced from its SVG (Wikimedia Commons, see the header):
// one path, the bitten body then the leaf, in a 814 x 1000 viewBox. The
// curves are flattened, ear-clipped (the bite makes the outline concave, so
// a fan from the centre fails) and extruded 0.2 m, facing Fifth Avenue
// (west). Both faces glow; the edge is dark steel (t: grey metal).
const APPLE_SVG =
  'M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z'

/** Flatten an SVG path of M/L/H/V/C/S/Z commands (either case) into closed rings, `steps` points per curve. */
function flattenPath(d: string, steps: number): XY[][] {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? []
  const rings: XY[][] = []
  let ring: XY[] = [], cmd = '', i = 0, x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0
  const num = () => Number(tokens[i++])
  const close = () => {
    const [a, b] = [ring[0], ring[ring.length - 1]]
    if (ring.length && Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6) ring.pop()
    if (ring.length > 2) rings.push(ring)
    ring = []
  }
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++]
    const rel = cmd === cmd.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0
    switch (cmd.toUpperCase()) {
      case 'M':
        close()
        x = ox + num(); y = oy + num(); sx = x; sy = y; cx = x; cy = y
        ring.push([x, y])
        cmd = rel ? 'l' : 'L' // further pairs are lines
        break
      case 'L': x = ox + num(); y = oy + num(); cx = x; cy = y; ring.push([x, y]); break
      case 'H': x = (rel ? x : 0) + num(); cx = x; cy = y; ring.push([x, y]); break
      case 'V': y = (rel ? y : 0) + num(); cx = x; cy = y; ring.push([x, y]); break
      case 'C':
      case 'S': {
        const smooth = cmd.toUpperCase() === 'S'
        const x1 = smooth ? 2 * x - cx : ox + num(), y1 = smooth ? 2 * y - cy : oy + num()
        const x2 = ox + num(), y2 = oy + num(), x3 = ox + num(), y3 = oy + num()
        for (let k = 1; k <= steps; k++) {
          const t = k / steps, u = 1 - t
          ring.push([
            u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
            u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
          ])
        }
        cx = x2; cy = y2; x = x3; y = y3
        break
      }
      case 'Z': close(); x = sx; y = sy; cx = x; cy = y; break
      default: throw new Error(`flattenPath: unsupported command ${cmd}`)
    }
  }
  close()
  return rings
}
/** Drop points closer than `min` to the last kept one, so short curves don't spend triangles. */
function thin(r: XY[], min: number): XY[] {
  const out: XY[] = []
  for (const p of r) if (!out.length || Math.hypot(p[0] - out[out.length - 1][0], p[1] - out[out.length - 1][1]) >= min) out.push(p)
  if (out.length > 3 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < min) out.pop()
  return out
}

const LOGO_H = 2.2 // the viewBox's 1000 units; the width follows, 1.79 m
const LOGO_Z = H_P + 6.0 // the logo's middle (a)
const LOGO_X = -S / 3 // under the western north-south roof beam, just behind the west wall (t, tv)
const LOGO_D = 0.1 // half its thickness, 0.2 m (t: the grey edge against the face, seen 33 degrees off square)
const SVG_W = 814, SVG_H = 1000, K = LOGO_H / SVG_H
// SVG (x right, y down) seen from the west -> model: right is south (-y), up is z
const fromSvg = (q: XY): XY => [(q[0] - SVG_W / 2) * K, (SVG_H / 2 - q[1]) * K]
const at = (q: XY, x: number): V3 => [LOGO_X + x, -q[0], LOGO_Z + q[1]]
const [appleBody, appleLeaf] = flattenPath(APPLE_SVG, 6).map((r) => ccw(thin(r.map(fromSvg), 0.03)))
for (const poly of [appleBody, appleLeaf]) {
  // counter-clockwise as seen from the west, so as is it faces west
  for (const [a, b, c] of earcut(poly)) {
    logo.tri(at(poly[a], -LOGO_D), at(poly[b], -LOGO_D), at(poly[c], -LOGO_D)) // west face
    logo.tri(at(poly[a], LOGO_D), at(poly[c], LOGO_D), at(poly[b], LOGO_D)) // east face
  }
  for (let k = 0; k < poly.length; k++) {
    const a = poly[k], b = poly[(k + 1) % poly.length]
    hanger.quad(at(a, LOGO_D), at(b, LOGO_D), at(b, -LOGO_D), at(a, -LOGO_D)) // the edge
  }
}

// The hanger (a, tv): one thin rod from the top of the leaf, near its left
// end, straight up into the glass roof beam above, with a steel clamp
// where it meets the beam. Real: a rod a few centimetres thick; drawn
// 0.08 m and dark, so it reads through the glass at map distance.
{
  const R = 0.04, u = (431 - SVG_W / 2) * K // a: the rod at 0.53 of the logo's width
  // the leaf's top edge above u, where the rod meets it
  let v = -Infinity
  for (let k = 0; k < appleLeaf.length; k++) {
    const p = appleLeaf[k], q = appleLeaf[(k + 1) % appleLeaf.length]
    if ((p[0] - u) * (q[0] - u) <= 0 && p[0] !== q[0]) v = Math.max(v, p[1] + ((u - p[0]) / (q[0] - p[0])) * (q[1] - p[1]))
  }
  const foot = at([u, v], 0)
  box(hanger, LOGO_X - R, foot[1] - R, foot[2] - 0.08, LOGO_X + R, foot[1] + R, H_C - D_ROOF) // the rod, its foot in the leaf
  box(hanger, LOGO_X - 0.12, foot[1] - 0.15, H_C - D_ROOF - 0.06, LOGO_X + 0.12, foot[1] + 0.15, H_C - D_ROOF + 0.3, true) // the clamp on the beam
}

// ------------------------------------------------------------ sky lenses and skylights
// The 18 sky lenses where OSM maps them: low mirror-steel shells, 2.06 m
// across and about 0.45 m tall, their glass tops glowing from the store.
const LENSES: [number, number][] = [
  [2.86, -12.41], [2.85, -15.48], [2.84, -18.6], [-0.14, -18.63], [-0.14, -15.51], [-0.12, -12.44],
  [-3.16, -18.63], [-3.15, -15.51], [-3.14, -12.45], [-3.0, 14.75], [-2.99, 17.82], [-3.01, 11.63],
  [0.01, 11.63], [0.02, 14.75], [0.03, 17.82], [3.02, 17.85], [3.0, 14.78], [3.0, 11.66],
]
for (const [x, y] of LENSES) {
  const n = 12, base = ring(x, y, 0.82, H_P, n), rim = ring(x, y, 1.03, H_P + 0.4, n), lip = ring(x, y, 0.92, H_P + 0.45, n)
  steel.loft([base, rim, lip])
  closed(() => disc(lights, x, y, 0.92, H_P + 0.45, n))
}
// Flush skylights, ~1.5 m discs on an estimated 3.8 m grid clear of the
// cube, the lenses and the groves at the ends.
let skylights = 0
for (let j = -6; j <= 6; j++) {
  const y = j * 3.8
  for (const x of [-8.6, -4.8, 0, 4.8, 8.6, 12.4]) {
    if (Math.abs(x) < 6.5 && Math.abs(y) < 6.6) continue
    if (Math.abs(x) < 5 && Math.abs(y) > 9.8 && Math.abs(y) < 19.8) continue
    disc(lights, x, y, 0.7, H_P + 0.012, 12)
    skylights++
  }
}

// ------------------------------------------------------------ write
// Night: the steel inside the cube (lift, treads, frame, vestibule) and the
// floor inside it are floodlit; the deck's own corners sit on the cube's
// edge, so the stone's test is strictly inside, to keep the wash in.
const inCube = (p: V3) => Math.abs(p[1]) < S + 0.3 && p[0] > -S - 1.8 && p[0] < S + 0.3
const parts: { part: Part; material: MaterialSpec }[] = [
  { part: glass, material: { ...PALETTE.glass, color: 0x7fc4de, opacity: 0.3, doubleSided: true } },
  { part: steel, material: { ...finish('steel', 0xc9d0d5, 0.35), floodlight: (p: V3) => (inCube(p) ? 0.9 : 0) } },
  { part: logo, material: { ...finish('neon-apple', 0xf3e9c6), doubleSided: false } },
  { part: hanger, material: { ...finish('steel-2', 0x6f777d, 0.4), floodlight: () => 0.9 } },
  { part: stone, material: { ...finish('plaza-granite', 0xc3c6c1), floodlight: (p: V3) => (Math.abs(p[0]) < S - 0.01 && Math.abs(p[1]) < S - 0.01 ? 0.7 : 0) } },
  { part: lights, material: windowVariant(2, 0xa7b1b8) },
]
const OUT = new URL('../models/', import.meta.url).pathname
async function write(name: string, parts: { part: Part; material: MaterialSpec }[], most: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > most) throw new Error(`Triangle budget exceeded: ${triangles}`)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('Apple Fifth Avenue', parts, {
    license: 'CC0-1.0', bearing: 29, elevation: 0, height: top,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
    replaces: ['way/156958129'],
  })
  if (glb.length > 250_000) throw new Error(`File budget exceeded: ${glb.length}`)
  await Bun.write(`${OUT}${name}.glb`, glb)
  console.log(`${name}: ${triangles} triangles (${skylights} skylights), ${glb.length} bytes, ${top.toFixed(1)} m`)
}
await write('nyc-apple-fifth-avenue', parts, 5000)

// ------------------------------------------------------------ the store below
// The same landmark without what only stands in for the drop, over the room.
const DROP = 7, TREADS = 43 // Wikipedia
const Z_F = H_P - DROP // the store's floor
const Z_CEIL = H_P - 1.4
const ROOM = { x0: -10.4, x1: 15.6, y0: -22, y1: 22 }
{
  const open = new Map(parts.map(({ part }) => [part, new Part()]))
  for (const [part, copy] of open) {
    const gone = shut.filter((s) => s.part === part)
    for (let t = 0; t < part.triangles; t++) {
      if (gone.some((s) => t >= s.from && t < s.to)) continue
      copy.pos.push(...part.pos.slice(t * 9, t * 9 + 9))
      copy.nrm.push(...part.nrm.slice(t * 9, t * 9 + 9))
      copy.uv.push(...part.uv.slice(t * 6, t * 6 + 6))
    }
  }
  const [cube, metal, floor, lamps] = [glass, steel, stone, lights].map((p) => open.get(p)!)
  const oak = new Part()

  /** A level rectangle, facing up or down, with a round hole of `n` sides at (cx, cy). */
  const holed = (p: Part, x0: number, y0: number, x1: number, y1: number, cx: number, cy: number, r: number, n: number, z: number, up: boolean) => {
    const put = (a: V3, b: V3, c: V3) => (up ? p.tri(a, b, c) : p.tri(a, c, b))
    const edge = (a: number) => {
      const c = Math.cos(a), s = Math.sin(a)
      const tx = c > 1e-9 ? (x1 - cx) / c : c < -1e-9 ? (x0 - cx) / c : Infinity, ty = s > 1e-9 ? (y1 - cy) / s : s < -1e-9 ? (y0 - cy) / s : Infinity
      return { p: [cx + c * Math.min(tx, ty), cy + s * Math.min(tx, ty), z] as V3, onX: tx < ty }
    }
    const hole = ring(cx, cy, r, z, n)
    for (let i = 0; i < n; i++) {
      const a = edge((i / n) * Math.PI * 2), b = edge(((i + 1) / n) * Math.PI * 2), h0 = hole[i], h1 = hole[(i + 1) % n]
      put(h0, a.p, b.p)
      put(h0, b.p, h1)
      if (a.onX !== b.onX) put(a.p, [a.onX ? a.p[0] : b.p[0], a.onX ? b.p[1] : a.p[1], z], b.p) // the corner between them
    }
  }
  const plain = (p: Part, x0: number, y0: number, x1: number, y1: number, z: number) => p.cap([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], false)

  // The deck north and south of the cube, with a hole under each lens.
  const columns = [-S, -1.65, 1.4, S]
  for (const rows of [[-20.15, -17.05, -13.95, -10.9], [10.1, 13.2, 16.3, 19.4]]) {
    const [y0, y1] = [rows[0], rows[3]], south = y1 < 0
    const [a0, a1, b0, b1] = south ? [Y_S, y0, y1, -S] : [S, y0, y1, Y_N]
    box(floor, -S, a0, 0, S, a1, H_P)
    box(floor, -S, b0, 0, S, b1, H_P)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        const cell = [columns[i], rows[j], columns[i + 1], rows[j + 1]] as const
        const lens = LENSES.find(([x, y]) => x > cell[0] && x < cell[2] && y > cell[1] && y < cell[3])
        if (!lens) throw new Error('a cell of the deck without its lens')
        const [x, y] = lens, n = 12
        holed(floor, ...cell, x, y, 0.82, n, H_P, true)
        disc(cube, x, y, 0.92, H_P + 0.45, n) // the glass top
        lamps.loft([ring(x, y, 0.82, Z_CEIL, n).reverse(), ring(x, y, 0.82, H_P, n).reverse()]) // the shaft's inside, bright as the store's ceiling
      }
  }
  // The lit ceiling faces down, so the shafts need no holes in it: from above it isn't there.
  plain(lamps, ROOM.x0, ROOM.y0, -S, ROOM.y1, Z_CEIL)
  plain(lamps, S, ROOM.y0, ROOM.x1, ROOM.y1, Z_CEIL)
  plain(lamps, -S, ROOM.y0, S, -S, Z_CEIL)
  plain(lamps, -S, S, S, ROOM.y1, Z_CEIL)
  holed(lamps, -S, -S, S, S, 0, 0, R_OPEN, N, Z_CEIL, false)

  // the room
  const corners = (z: number): V3[] => [[ROOM.x0, ROOM.y0, z], [ROOM.x1, ROOM.y0, z], [ROOM.x1, ROOM.y1, z], [ROOM.x0, ROOM.y1, z]]
  floor.cap(corners(Z_F), true)
  floor.loft([corners(Z_F).reverse(), corners(Z_CEIL).reverse()])
  floor.loft([ring(0, 0, R_OPEN, Z_CEIL, N, Math.PI / 4).reverse(), ring(0, 0, R_OPEN, H_P, N, Math.PI / 4).reverse()]) // the well

  // the lift and the stair, all the way down
  metal.loft([ring(0, 0, R_CYL, Z_F, 16), ring(0, 0, R_CYL, 0, 16)])
  const from = steel.triangles, rise = DROP / (TREADS + 1)
  stair(TREADS, 0.86, H_P - rise, rise)
  metal.pos.push(...steel.pos.slice(from * 9)); metal.nrm.push(...steel.nrm.slice(from * 9)); metal.uv.push(...steel.uv.slice(from * 6))
  // its glass, a cylinder of it hanging on the treads' ends, and the rail round the well
  const helix = (i: number, up: number): V3 => {
    const a = Math.PI + (i / TREADS) * Math.PI * 2
    return [(R_STEP + 0.03) * Math.cos(a), (R_STEP + 0.03) * Math.sin(a), H_P - (i + 0.5) * rise + up]
  }
  for (let i = 0; i < TREADS; i += 2) {
    const j = Math.min(i + 2, TREADS)
    cube.quad(helix(i, -0.12), helix(j, -0.12), helix(j, 1), helix(i, 1))
  }
  const rail = (z: number) => ring(0, 0, R_OPEN + 0.06, z, N, Math.PI / 4), low = rail(H_P), high = rail(H_P + 1)
  // open to the door, on the west: the sides whose middle is within 30 degrees of it
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, a = Math.atan2(low[i][1] + low[j][1], low[i][0] + low[j][0])
    if (Math.PI - Math.abs(a) > Math.PI / 6) cube.quad(low[i], low[j], high[j], high[i])
  }

  // the tables under the well and the lenses; legs only where the well shows them
  for (const x of [-7.3, 0, 7.6])
    for (let k = -6; k <= 6; k++) {
      const y = k * 3.1, L = 5.2 / 2, W = 0.75
      if (x === 0 ? Math.abs(k) < 2 : Math.abs(k) > 2) continue
      box(oak, x - L, y - W, Z_F + 0.8, x + L, y + W, Z_F + 0.92)
      if (Math.hypot(x, y) < 9)
        for (const lx of [x - L + 0.1, x + L - 0.24]) for (const ly of [y - W + 0.1, y + W - 0.24]) box(oak, lx, ly, Z_F, lx + 0.14, ly + 0.14, Z_F + 0.8)
    }

  // One steel for all here: the oak needs the hanger's place among the six.
  const rod = open.get(hanger)!
  metal.pos.push(...rod.pos); metal.nrm.push(...rod.nrm); metal.uv.push(...rod.uv)
  const look = (part: Part) => parts.find((p) => p.part === part)!.material
  /** The store is lit day and night, so all below the deck is. */
  const store = (above: (p: V3, n: V3) => number, inside: number) => (p: V3, n: V3) => (p[2] < -0.05 || (p[2] < H_P - 0.05 && Math.hypot(p[0], p[1]) < R_OPEN + 0.01) ? inside : above(p, n))
  await write('nyc-apple-fifth-avenue.below', [
    { part: cube, material: look(glass) },
    { part: metal, material: { ...look(steel), floodlight: store(look(steel).floodlight!, 0.9) } },
    { part: open.get(logo)!, material: look(logo) },
    { part: floor, material: { ...look(stone), floodlight: store(look(stone).floodlight!, 0.8) } },
    { part: lamps, material: look(lights) },
    { part: oak, material: { ...finish('oak', 0xd0a878), floodlight: () => 0.8 } },
  ], 5500)
  // the ground goes under the whole deck but its edges, which stand on it
  const [x0, x1, y0, y1] = [-10.6, 15.8, -22.2, 22.2] // the room and its walls
  console.log(`opening: ${JSON.stringify([[[x0, y0], [x1, y0], [x1, y1], [x0, y1]]])}`)
}
