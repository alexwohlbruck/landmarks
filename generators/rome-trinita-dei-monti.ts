/**
 * Trinità dei Monti, with its double staircase and the Sallustian obelisk,
 * Rome: procedural, CC0-1.0, no textures.
 *   bun generators/rome-trinita-dei-monti.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 343.2: the
 * model's x runs along the church's axis from the facade (-x, facing the
 * Spanish Steps) to the apse; the facade's line runs 343.2 degrees in OSM.
 * Origin: the centroid of the OSM outline way/54044477, 12.483719,
 * 41.906282.
 *
 * Modelled: the facade (1584-87) as one flat two-storey front with
 * pilasters, entablature and cornice; the portal with its columns, door
 * and pediment; the towers' lower windows, round windows, clock and
 * sundial; the great arched window in the upper centre and the balustrade
 * over it; the two bell towers' belfry stages with an arched opening and a
 * pediment on each face, corner pilasters, cornice, little lead domes,
 * lanterns and crosses; the nave behind under its terracotta roof, with
 * arched windows, the apse end and the south wing (OSM); the double
 * staircase of 35 steps a side along the front from the street to the
 * landing before the portal, with its front wall and balustrade; the
 * Sallustian obelisk on its stepped pedestal in the piazza in front.
 *
 * Not modelled: the convent beyond the outline, the piazza and street (the
 * map's), lettering, the arms over the windows.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the church way/54044477
 *   (building=church, no height); the north bell tower way/662757966 (part
 *   of the outline, used for the towers' plan); the stairs ways 202110425
 *   and 202110426 (35 steps each) and the front wall way/53732816; the
 *   obelisk way/202351242 (man_made=obelisk, obelisk:height 13.91, its
 *   base square ~3.7 m).
 * - Published (it.wikipedia "Chiesa della Trinità dei Monti", "Obelisco
 *   Sallustiano"): facade 1584-87; the obelisk 13.91 m, 30.45 m with its
 *   base and cross, raised here in 1789. The church floor over the street: 35 steps
 *   at the Spanish Steps' riser (23 m / 136), 5.9 m; this matches
 *   en.wikipedia's 29 m for the whole climb from Piazza di Spagna.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Hugo DK, "Scalinata della Trinità dei Monti.jpg", CC BY-SA 4.0 (the
 *     facade square on from the Spanish Steps: every height below, at about
 *     7.9 px/m over the 24 m front; the obelisk's height against it);
 *     https://commons.wikimedia.org/wiki/File:Scalinata_della_Trinit%C3%A0_dei_Monti.jpg
 *   2 Xosema, "Roma - Trinità dei Monti - 003.jpg", CC BY-SA 4.0 (the
 *     south tower and portal from below: belfry, pediments, dome, the
 *     obelisk's pedestal);
 *     https://commons.wikimedia.org/wiki/File:Roma_-_Trinit%C3%A0_dei_Monti_-_003.jpg
 *   3 Roma1314, "Trinità dei Monti, Roma.JPG", CC BY-SA 3.0 (the north
 *     tower, the upper storey's arched window, the clock, the obelisk).
 *     https://commons.wikimedia.org/wiki/File:Trinit%C3%A0_dei_Monti,_Roma.JPG
 *
 * Numbers
 * - From OSM: the plan (facade 24 m wide at x -29.6, towers 9.5 m wide,
 *   the nave 20.7 m wide and 47 m long, the south wing), the stairs' line
 *   and ends, the obelisk's place.
 * - Measured on photo 1 (over the church floor): lower storey 9.5 m, upper
 *   storey's cornice 17.7, belfry stage to 24.6, pediments to 26.4, the
 *   domes' lanterns to ~33.5 and the crosses to ~35.
 * - Estimated: the nave's eaves (11.6) and ridge (14.0, hidden behind the
 *   facade from the steps, as in photo 1); the south wing (9.5); the
 *   obelisk's pedestal tiers (photos 2 and 3, to 14 m); the shaft 13.91
 *   (1.5 m at the base, 0.9 at the top, pinkish-grey granite); 30.45 m to
 *   the cross with base, lily and cross (romaspqr.it, turismoroma.it).
 * - Doubt: OSM draws the centre of the facade 8 m behind the towers'
 *   fronts; the photos show one flat front, so the model fills that
 *   recess (inside the outline's bounding lines, a 4.5 m bay).
 *
 * Terrain and the Spanish Steps (lead review): Mapterhorn has only z13
 * here and it flattens the Pincian hill, so the drawn ground under the
 * church lies ~18 m below the real top of the Spanish Steps
 * (rome-spanish-steps, built to its real 23 m). So that the two meet, the
 * piazza before the church, its double staircase and the church stand on a
 * substructure: the Pincio's travertine retaining walls (piers, cornice)
 * run down to the drawn ground, with the street level H0 = 18.3 m over this
 * model's y = 0. H0 is the steps' 23 m plus their lowest drawn ground
 * (22.00 m) less this model's (26.70 m), both from `terrain.ts check`; the
 * map sinks both models by the same 0.30 m. The terrace's west edge runs
 * 0.6 m inside the steps' top walk (OSM way/202110422), so the two don't
 * overlap. Elevation 0, as for Santa Maria in Aracoeli on the Capitoline.
 *
 * Night: the facade, towers and obelisk are floodlit.
 */
// Mapterhorn z13 under the site (tools/terrain.ts grid, 4 m step): rows z = -y from -56 to 56, columns x from -56 to 56.
const GRID = [
  [6.7, 7.0, 7.2, 7.5, 7.8, 8.1, 8.3, 8.5, 8.8, 9.1, 9.4, 9.7, 9.9, 10.2, 10.6, 10.8, 11.0, 11.4, 11.7, 11.9, 12.2, 12.5, 12.8, 13.0, 13.3, 13.6, 13.9, 14.1, 14.3],
  [6.5, 6.8, 7.0, 7.2, 7.5, 7.8, 8.1, 8.3, 8.5, 8.9, 9.2, 9.4, 9.7, 10.0, 10.3, 10.5, 10.8, 11.1, 11.4, 11.7, 11.9, 12.2, 12.5, 12.8, 13.0, 13.3, 13.6, 13.9, 14.1],
  [6.2, 6.5, 6.7, 7.0, 7.2, 7.6, 7.9, 8.1, 8.3, 8.7, 9.0, 9.2, 9.4, 9.7, 10.0, 10.3, 10.5, 10.8, 11.1, 11.4, 11.6, 11.9, 12.3, 12.5, 12.8, 13.0, 13.3, 13.6, 13.9],
  [5.8, 6.2, 6.5, 6.7, 7.0, 7.3, 7.6, 7.8, 8.1, 8.4, 8.7, 9.0, 9.2, 9.4, 9.8, 10.1, 10.3, 10.6, 10.9, 11.2, 11.4, 11.7, 11.9, 12.3, 12.5, 12.7, 13.0, 13.4, 13.6],
  [5.6, 5.9, 6.2, 6.5, 6.7, 7.0, 7.3, 7.6, 7.8, 8.1, 8.4, 8.7, 8.9, 9.2, 9.6, 9.8, 10.1, 10.4, 10.7, 11.0, 11.2, 11.4, 11.6, 12.0, 12.3, 12.5, 12.8, 13.1, 13.4],
  [5.4, 5.6, 5.9, 6.3, 6.5, 6.7, 7.1, 7.4, 7.6, 7.9, 8.2, 8.5, 8.7, 9.0, 9.4, 9.6, 9.8, 10.1, 10.5, 10.7, 10.9, 11.2, 11.4, 11.8, 12.1, 12.3, 12.6, 12.9, 13.2],
  [5.1, 5.4, 5.7, 6.0, 6.3, 6.5, 6.9, 7.2, 7.4, 7.7, 8.0, 8.3, 8.5, 8.8, 9.1, 9.4, 9.6, 9.8, 10.1, 10.5, 10.7, 10.9, 11.2, 11.6, 11.8, 12.1, 12.3, 12.7, 12.9],
  [4.9, 5.2, 5.5, 5.8, 6.0, 6.3, 6.6, 6.9, 7.1, 7.4, 7.7, 8.0, 8.3, 8.5, 8.7, 9.1, 9.4, 9.6, 9.9, 10.2, 10.5, 10.7, 11.0, 11.3, 11.6, 11.8, 12.0, 12.3, 12.7],
  [4.7, 4.9, 5.2, 5.5, 5.8, 6.0, 6.3, 6.6, 6.9, 7.1, 7.4, 7.7, 8.0, 8.2, 8.5, 8.8, 9.1, 9.4, 9.6, 9.9, 10.2, 10.5, 10.7, 11.0, 11.3, 11.6, 11.8, 12.1, 12.5],
  [4.4, 4.7, 4.9, 5.3, 5.6, 5.8, 6.1, 6.4, 6.7, 6.9, 7.1, 7.4, 7.7, 8.0, 8.2, 8.5, 8.8, 9.1, 9.3, 9.6, 10.0, 10.2, 10.5, 10.8, 11.1, 11.4, 11.6, 11.9, 12.3],
  [4.2, 4.4, 4.7, 5.1, 5.3, 5.5, 5.9, 6.2, 6.4, 6.7, 6.9, 7.1, 7.5, 7.8, 8.0, 8.3, 8.6, 8.9, 9.1, 9.4, 9.8, 10.0, 10.2, 10.6, 10.9, 11.1, 11.4, 11.7, 12.0],
  [4.0, 4.2, 4.5, 4.9, 5.1, 5.3, 5.6, 5.9, 6.2, 6.4, 6.7, 6.9, 7.3, 7.6, 7.8, 8.1, 8.4, 8.7, 8.9, 9.2, 9.5, 9.8, 10.0, 10.3, 10.6, 10.9, 11.1, 11.3, 11.7],
  [3.8, 4.0, 4.2, 4.5, 4.8, 5.1, 5.3, 5.6, 6.0, 6.2, 6.4, 6.7, 7.1, 7.3, 7.5, 7.8, 8.1, 8.4, 8.7, 8.9, 9.2, 9.5, 9.8, 10.0, 10.3, 10.7, 10.9, 11.1, 11.4],
  [3.5, 3.7, 4.0, 4.2, 4.6, 4.9, 5.1, 5.4, 5.7, 6.0, 6.2, 6.4, 6.7, 7.1, 7.3, 7.5, 7.8, 8.2, 8.4, 8.6, 9.0, 9.3, 9.5, 9.8, 10.0, 10.3, 10.6, 10.9, 11.1],
  [3.2, 3.5, 3.7, 4.0, 4.3, 4.6, 4.8, 5.1, 5.4, 5.7, 6.0, 6.2, 6.5, 6.8, 7.1, 7.3, 7.6, 8.0, 8.2, 8.4, 8.8, 9.1, 9.3, 9.5, 9.7, 10.0, 10.4, 10.6, 10.9],
  [2.9, 3.2, 3.5, 3.7, 4.0, 4.3, 4.6, 4.8, 5.1, 5.5, 5.7, 5.9, 6.3, 6.6, 6.8, 7.1, 7.4, 7.7, 8.0, 8.2, 8.5, 8.8, 9.1, 9.3, 9.5, 9.8, 10.2, 10.4, 10.6],
  [2.6, 3.0, 3.3, 3.5, 3.8, 4.1, 4.4, 4.6, 4.9, 5.3, 5.5, 5.7, 6.1, 6.4, 6.6, 6.8, 7.1, 7.4, 7.7, 7.9, 8.2, 8.5, 8.8, 9.1, 9.3, 9.6, 10.0, 10.2, 10.4],
  [2.4, 2.8, 3.0, 3.3, 3.6, 3.9, 4.2, 4.4, 4.7, 5.0, 5.3, 5.5, 5.7, 6.1, 6.4, 6.6, 6.8, 7.2, 7.5, 7.7, 7.9, 8.3, 8.6, 8.8, 9.1, 9.3, 9.7, 9.9, 10.2],
  [2.2, 2.6, 2.8, 3.0, 3.3, 3.6, 3.9, 4.1, 4.4, 4.7, 5.0, 5.3, 5.5, 5.8, 6.2, 6.4, 6.6, 6.9, 7.2, 7.5, 7.7, 8.0, 8.3, 8.6, 8.8, 9.0, 9.4, 9.7, 9.9],
  [1.9, 2.2, 2.5, 2.8, 3.0, 3.3, 3.7, 3.9, 4.1, 4.4, 4.8, 5.0, 5.2, 5.5, 5.8, 6.1, 6.4, 6.6, 6.9, 7.2, 7.5, 7.7, 8.0, 8.4, 8.6, 8.8, 9.2, 9.5, 9.7],
  [1.7, 2.0, 2.3, 2.6, 2.8, 3.1, 3.5, 3.7, 3.9, 4.1, 4.4, 4.8, 5.0, 5.2, 5.5, 5.9, 6.1, 6.3, 6.7, 7.0, 7.2, 7.5, 7.8, 8.1, 8.4, 8.6, 9.0, 9.3, 9.5],
  [1.4, 1.8, 2.1, 2.3, 2.6, 2.9, 3.2, 3.4, 3.7, 3.9, 4.2, 4.5, 4.8, 5.0, 5.3, 5.7, 5.9, 6.1, 6.5, 6.8, 7.0, 7.3, 7.6, 7.9, 8.1, 8.4, 8.6, 9.0, 9.2],
  [1.2, 1.5, 1.9, 2.1, 2.3, 2.6, 2.9, 3.2, 3.4, 3.7, 4.0, 4.3, 4.6, 4.8, 5.1, 5.4, 5.7, 5.9, 6.2, 6.5, 6.8, 7.0, 7.3, 7.6, 7.9, 8.1, 8.4, 8.7, 9.0],
  [1.0, 1.2, 1.6, 1.9, 2.1, 2.3, 2.7, 3.0, 3.2, 3.4, 3.7, 4.1, 4.3, 4.5, 4.8, 5.1, 5.4, 5.7, 5.9, 6.2, 6.6, 6.8, 7.0, 7.4, 7.7, 7.9, 8.1, 8.4, 8.7],
  [0.7, 1.0, 1.3, 1.6, 1.9, 2.1, 2.4, 2.7, 3.0, 3.2, 3.4, 3.8, 4.1, 4.3, 4.5, 4.9, 5.2, 5.4, 5.7, 6.0, 6.3, 6.5, 6.8, 7.2, 7.4, 7.7, 7.9, 8.1, 8.4],
  [0.5, 0.7, 1.0, 1.3, 1.6, 1.8, 2.1, 2.4, 2.7, 3.0, 3.2, 3.5, 3.9, 4.1, 4.3, 4.7, 5.0, 5.2, 5.5, 5.8, 6.1, 6.3, 6.6, 6.9, 7.2, 7.4, 7.6, 7.9, 8.2],
  [0.3, 0.5, 0.8, 1.0, 1.4, 1.6, 1.8, 2.2, 2.5, 2.7, 3.0, 3.3, 3.6, 3.8, 4.1, 4.5, 4.7, 5.0, 5.2, 5.5, 5.8, 6.1, 6.3, 6.6, 6.9, 7.2, 7.4, 7.7, 8.1],
  [0.1, 0.4, 0.7, 0.9, 1.2, 1.4, 1.6, 2.0, 2.3, 2.5, 2.8, 3.1, 3.4, 3.6, 3.8, 4.1, 4.5, 4.7, 4.9, 5.2, 5.6, 5.8, 6.1, 6.3, 6.7, 7.0, 7.2, 7.4, 7.7],
  [0.0, 0.2, 0.5, 0.7, 0.9, 1.2, 1.4, 1.7, 2.0, 2.3, 2.5, 2.7, 3.1, 3.4, 3.6, 3.9, 4.2, 4.5, 4.7, 5.0, 5.3, 5.6, 5.8, 6.1, 6.3, 6.7, 6.9, 7.2, 7.4],
]
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, prism, rect, smooth, type XY } from './dc-wwii-memorial'

const TAU = Math.PI * 2

const stone = new Part() // travertine and white stucco walls
const trim = new Part() // pilasters, cornices, balustrades, pediments, clock faces
const tiles = new Part() // the nave's and wing's terracotta roofs
const lead = new Part() // the towers' little domes and lanterns
const glazing = new Part() // windows, belfry openings, the doors
const granite = new Part() // the obelisk's shaft

function tri(p: Part, a: V3, b: V3, c: V3, dir: V3) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
  if (n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) { tri(p, a, b, c, dir); tri(p, a, c, d, dir) }
function lathe(p: Part, cx: number, cy: number, prof: Array<[number, number]>, n: number, phase = 0, crease = 100) {
  smooth(p, m => m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
    const a = phase + (TAU * i) / n
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
  }))), crease)
}
function ground(x: number, y: number) {
  const fx = Math.min(27.999, Math.max(0, (x + 56) / 4)), fz = Math.min(27.999, Math.max(0, (-y + 56) / 4))
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j
  return (GRID[j][i] * (1 - u) + GRID[j][i + 1] * u) * (1 - v) + (GRID[j + 1][i] * (1 - u) + GRID[j + 1][i + 1] * u) * v
}
/**
 * A flat opening on a wall facing -x (the facade) or ±x/±y: centre (cy, z
 * range) on the plane `at(u, z)`, width w, round-headed if `round`.
 */
function opening(p: Part, at: (u: number, z: number) => V3, dir: V3, cu: number, w: number, z0: number, z1: number, round: boolean) {
  const h = w / 2, spring = round ? z1 - h : z1
  quad(p, at(cu - h, z0), at(cu + h, z0), at(cu + h, spring), at(cu - h, spring), dir)
  if (round) for (let k = 0; k < 6; k++) {
    const a0 = (Math.PI * k) / 6, a1 = (Math.PI * (k + 1)) / 6
    tri(p, at(cu, spring), at(cu + h * Math.cos(a0), spring + h * Math.sin(a0)), at(cu + h * Math.cos(a1), spring + h * Math.sin(a1)), dir)
  }
}
/** A flat disc on the facade (x = const, facing -x). */
function disc(p: Part, x: number, y: number, z: number, r: number, n = 12) {
  for (let k = 0; k < n; k++) {
    const a0 = (TAU * k) / n, a1 = (TAU * (k + 1)) / n
    tri(p, [x, y, z], [x, y + r * Math.cos(a0), z + r * Math.sin(a0)], [x, y + r * Math.cos(a1), z + r * Math.sin(a1)], [-1, 0, 0])
  }
}
/** A triangular pediment slab, in a vertical plane given by `at(u, z)` and its normal, d thick. */
function pediment(p: Part, at: (u: number, z: number, w: number) => V3, u0: number, u1: number, z0: number, rise: number, d: number) {
  extrude(p, [[u0, z0], [u1, z0], [(u0 + u1) / 2, z0 + rise]], 0, d, (u, v, w) => at(u, v, w))
}

// ---------------------------------------------------------------- levels

let G0 = Infinity // the lowest drawn ground under the model (the map stands it there)
for (let x = -47; x <= 30; x += 1) for (let y = -19; y <= 19; y += 1) G0 = Math.min(G0, ground(x, y))

// The street before the church (the top of the Spanish Steps) stands H0
// over this model's y = 0: the steps' top is 23 m over their own y = 0, and
// the two y = 0s lie 17.5 m apart on the map's ground (terrain.ts check:
// lowest drawn ground 22.00 m under the steps, 26.70 m under this model; see header).
const H0 = 22.0 + 23 - 26.70
const F = H0 + 35 * (23 / 136) // the church floor: 35 steps of the Spanish Steps' riser over the street
const FX = -29.6 // the facade's plane (OSM tower fronts)
const L1 = F + 9.5, L2 = F + 17.7 // the facade's lower and upper storeys (photo 1)
const AX = 1.3 // the facade's axis
const TOWERS = [-5.95, 8.55] // the towers' centre lines (OSM)

// ---------------------------------------------------------------- the church

// The facade block: the two tower bases and the centre between them, as
// one flat front (see the header), to the upper storey's cornice.
prism(stone, [[FX, -10.7], [-20.9, -10.7], [-20.9, 13.3], [FX, 13.3]], 0, L2 - 0.8, 0)
prism(trim, [[FX - 0.5, -11.0], [-20.7, -11.0], [-20.7, 13.6], [FX - 0.5, 13.6]], L2 - 0.8, L2, 0.2)
prism(trim, [[FX - 0.45, -10.95], [-20.8, -10.95], [-20.8, 13.55], [FX - 0.45, 13.55]], L1 - 1.2, L1, 0.15) // the entablature
// pilasters: the facade's corners, the towers' inner edges, the portal's sides
const front = (u: number, z: number): V3 => [FX - 0.05, u, z]
for (const y of [-10.0, -2.0, 4.6, 12.6]) for (const [z0, z1] of [[F, L1 - 1.2], [L1, L2 - 0.8]]) prism(trim, rect(FX - 0.2, y, 0.25, 0.65), z0, z1, 0.05)
// the portal: columns, door, pediment; a round window over it
for (const y of [AX - 2.1, AX + 2.1]) lathe(trim, FX - 0.6, y, [[0.4, F], [0.36, F + 6.0], [0.5, F + 6.4]], 8)
opening(glazing, front, [-1, 0, 0], AX, 2.4, F, F + 5.0, false)
prism(trim, rect(FX - 0.35, AX, 0.35, 2.6), F + 6.4, F + 7.0, 0.05)
pediment(trim, (u, z, w) => [FX - 0.05 - w, u, z], AX - 2.7, AX + 2.7, F + 7.0, 1.6, 0.5)
// the tower bases: a tall window and a round window on each, a clock above
for (const y of TOWERS) {
  opening(glazing, front, [-1, 0, 0], y, 1.6, F + 1.8, F + 4.8, false)
  prism(trim, rect(FX - 0.1, y, 0.1, 1.1), F + 1.6, F + 5.0, 0)
  disc(glazing, FX - 0.12, y, F + 6.6, 0.7, 10)
  disc(trim, FX - 0.06, y, L1 + 3.6, 1.6, 14) // the clock (left) and sundial
}
// the upper storey's centre: the great arched window in its arch
opening(trim, front, [-1, 0, 0], AX, 5.6, L1 + 0.6, L2 - 1.4, true)
opening(glazing, (u, z) => [FX - 0.1, u, z], [-1, 0, 0], AX, 4.2, L1 + 1.2, L2 - 2.1, true)
// the balustrade over the centre
prism(trim, rect(FX + 0.4, AX, 0.3, 2.6), L2, L2 + 1.4, 0.06)
prism(stone, rect(-23.0, AX, 2.4, 2.5), L2, L2 + 1.2, 0) // the roof's end behind it
// The belfry stages: an arched opening on each face, cornice, a pediment
// on each face, the little lead dome, its lantern and cross.
for (const y of TOWERS) {
  const x = -25.2, h = 3.5
  prism(stone, rect(x, y, h, h), L2, L2 + 6.9, 0)
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    const at = (u: number, z: number): V3 => (dx ? [x + dx * (h + 0.05), y + u, z] : [x + u, y + dy * (h + 0.05), z])
    opening(glazing, at, [dx, dy, 0], 0, 2.4, L2 + 1.6, L2 + 6.0, true)
    for (const s of [-1, 1]) {
      const a = (u: number, z: number): V3 => (dx ? [x + dx * (h + 0.2), y + u, z] : [x + u, y + dy * (h + 0.2), z])
      quad(trim, a(s * 2.9, L2), a(s * 3.5, L2), a(s * 3.5, L2 + 6.9), a(s * 2.9, L2 + 6.9), [dx, dy, 0])
    }
    pediment(trim, (u, z, w) => (dx ? [x + dx * (h + 0.3 - w), y + u, z] : [x + u, y + dy * (h + 0.3 - w), z]), -h - 0.3, h + 0.3, L2 + 7.4, 1.8, 0.6)
  }
  prism(trim, rect(x, y, h + 0.35, h + 0.35), L2 + 6.9, L2 + 7.4, 0.15)
  prism(stone, rect(x, y, h - 0.5, h - 0.5), L2 + 7.4, L2 + 8.4, 0)
  lathe(lead, x, y, [[2.2, L2 + 8.4], [2.15, L2 + 9.4], [1.65, L2 + 11.0], [0.85, L2 + 12.1], [0.55, L2 + 12.5], [0.01, L2 + 12.5]], 12, 0, 40)
  lathe(lead, x, y, [[0.55, L2 + 12.5], [0.5, L2 + 13.6], [0.7, L2 + 13.8], [0.01, L2 + 14.4]], 8)
  prism(lead, rect(x, y, 0.09, 0.09), L2 + 14.4, L2 + 16.0, 0)
  prism(lead, rect(x, y, 0.09, 0.55), L2 + 15.2, L2 + 15.38, 0)
}

// The nave behind the facade under its terracotta roof, the apse end and
// the south wing (OSM).
const EAVES = F + 11.6, RIDGE = F + 14.0
prism(stone, [[-20.9, -9.6], [26.2, -9.6], [26.2, 11.1], [-20.9, 11.1]], 0, EAVES, 0)
prism(trim, [[-20.9, -9.9], [26.5, -9.9], [26.5, 11.4], [-20.9, 11.4]], EAVES - 0.6, EAVES, 0.15)
{
  const yc = 0.75, hw = 10.65
  for (const s of [-1, 1]) {
    const e = yc + s * (hw + 0.3)
    quad(tiles, [-20.9, e, EAVES], [26.5, e, EAVES], [26.5, yc, RIDGE], [-20.9, yc, RIDGE], [0, s, 1])
  }
  tri(stone, [26.2, yc - hw, EAVES], [26.2, yc + hw, EAVES], [26.2, yc, RIDGE], [1, 0, 0])
  // clerestory-height windows along the nave's sides, one per chapel bay
  for (let x = -16; x < 24; x += 6.5) for (const s of [-1, 1]) {
    const yy = s < 0 ? -9.65 : 11.15
    opening(glazing, (u, z) => [x + u, yy, z], [0, s, 0], 0, 1.8, F + 8.0, F + 11.6, true)
  }
}
prism(stone, [[26.2, -6.3], [30.3, -6.3], [30.3, 7.5], [26.2, 7.5]], 0, EAVES - 2.0, 0)
prism(tiles, [[26.0, -6.5], [30.5, -6.5], [30.5, 7.7], [26.0, 7.7]], EAVES - 2.0, EAVES - 1.2, 0.6)
prism(stone, [[4.0, -18.45], [13.05, -18.45], [13.05, -9.6], [4.0, -9.6]], 0, F + 9.5, 0)
prism(tiles, [[3.8, -18.65], [13.25, -18.65], [13.25, -9.6], [3.8, -9.6]], F + 9.5, F + 10.6, 1.0)
for (const x of [6.0, 8.5, 11.0]) for (const z of [F + 2.0, F + 6.0]) opening(glazing, (u, zz) => [x + u, -18.5, zz], [0, -1, 0], 0, 1.3, z, z + 2.2, false)

// ---------------------------------------------------------------- the substructure

// The Pincio's terrace: the piazza before the church at the steps' top,
// held up to H0 by travertine retaining walls with piers and a cornice
// (the map's z13 ground lies ~17.5 m lower here; see the header). The
// church's own walls run down to the ground beneath it.
const TERRACE: XY[] = [[-38.54, 20.49], [-44.06, 16.17], [-46.51, 12.96], [-48.49, 9.5], [-49.73, 5.73], [-50.42, 1.19], [-50.19, -6.96], [-49.69, -8.91], [-48.13, -13.74], [-45.91, -17.24], [-42.18, -20.95], [-34.84, -21.67], [-29.6, -21.7], [-29.6, 20.9]]
extrude(stone, TERRACE, 0, H0)
for (const [a, b] of [[-34.84, -21.7], [-29.6, -21.7], [-38.54, 20.49], [-29.6, 20.9]] as XY[]) prism(trim, rect(a, b, 0.6, 0.6), 0, H0 - 0.3, 0)
prism(trim, [[-34.0, -22.0], [-29.6, -22.0], [-29.6, -21.4], [-34.0, -21.4]], H0 - 0.8, H0, 0.1)
prism(trim, [[-38.0, 20.6], [-29.6, 20.6], [-29.6, 21.2], [-38.0, 21.2]], H0 - 0.8, H0, 0.1)
// the terrace line round the church
prism(trim, [[FX - 0.3, -10.95], [26.5, -10.95], [26.5, 13.55], [FX - 0.3, 13.55]], H0 - 0.8, H0, 0.1)
prism(trim, [[3.8, -18.7], [13.25, -18.7], [13.25, -10.9], [3.8, -10.9]], H0 - 0.8, H0, 0.1)
for (let x = -24; x < 26; x += 8) for (const y of [-9.85, 11.35]) prism(trim, rect(x, y, 0.6, 0.35), 0, H0 - 0.8, 0)

// ---------------------------------------------------------------- the double staircase

// Two flights of 35 steps along the front, from the street at each end up
// to the landing before the portal (OSM ways 202110425 and 202110426), on
// a solid substructure, with the front wall and its balustrade.
const SX0 = -32.9, SX1 = FX // the flights' outer and inner edges
const R = (F - H0) / 35
function step(x0: number, x1: number, y0: number, y1: number, h: number, part = stone) {
  prism(part, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], H0 - 0.5, h, 0)
}
for (let k = 0; k < 35; k++) {
  step(SX0, SX1, -15.9 + (k * 14.9) / 35, -15.9 + ((k + 1) * 14.9) / 35, H0 + (k + 1) * R)
  step(SX0, SX1, 18.4 - ((k + 1) * 15.6) / 35, 18.4 - (k * 15.6) / 35, H0 + (k + 1) * R)
}
step(SX0, SX1, -1.0, 2.8, F)
// the front wall with its balustrade, its top following the flights
{
  const hAt = (y: number) => H0 + (y < -1.0 ? Math.max(0, (y + 15.9) / 14.9) : y > 2.8 ? Math.max(0, (18.4 - y) / 15.6) : 1) * (F - H0)
  const ys = [-16.2, -8.5, -1.0, 2.8, 10.6, 18.7]
  for (let i = 0; i < ys.length - 1; i++) {
    const y0 = ys[i], y1 = ys[i + 1], h0 = hAt(y0) + 1.0, h1 = hAt(y1) + 1.0
    const P = (y: number, z: number, x: number): V3 => [x, y, z]
    for (const [x, d] of [[-33.45, -1], [-32.9, 1]] as const) quad(trim, P(y0, H0, x), P(y1, H0, x), P(y1, h1, x), P(y0, h0, x), [d, 0, 0])
    quad(trim, P(y0, h0, -33.45), P(y1, h1, -33.45), P(y1, h1, -32.9), P(y0, h0, -32.9), [0, 0, 1])
  }
  for (const y of [-16.2, 18.7]) quad(trim, [-33.45, y, H0], [-32.9, y, H0], [-32.9, y, H0 + 1.2], [-33.45, y, H0 + 1.2], [0, Math.sign(y), 0])
}

// ---------------------------------------------------------------- the Sallustian obelisk

// On its pedestal in the piazza before the church (OSM way/202351242, the
// base 3.7 m square; obelisk:height 13.91).
{
  const [ox, oy] = [-44.77, -1.32], r = -0.11 // turned to the OSM square
  const g = H0 // on the raised piazza
  prism(stone, rect(ox, oy, 1.85, 1.85, r), g, g + 0.8, 0.1)
  prism(stone, rect(ox, oy, 1.6, 1.6, r), g + 0.8, g + 7.0, 0.1)
  prism(trim, rect(ox, oy, 1.75, 1.75, r), g + 7.0, g + 7.7, 0.15)
  prism(stone, rect(ox, oy, 1.15, 1.15, r), g + 7.7, g + 12.5, 0.08)
  prism(trim, rect(ox, oy, 1.3, 1.3, r), g + 12.5, g + 13.3, 0.12)
  prism(stone, rect(ox, oy, 0.85, 0.85, r), g + 13.3, g + 14.0, 0.05)
  const S = 14.0, T = S + 13.91 - 0.7
  smooth(granite, m => {
    const sq = (hw: number, z: number): V3[] => rect(ox, oy, hw, hw, r).map(([x, y]) => [x, y, z] as V3)
    m.loft([sq(0.75, g + S), sq(0.45, g + T)])
    const tip: V3 = [ox, oy, g + T + 0.7], top = sq(0.45, g + T)
    for (let k = 0; k < 4; k++) m.tri(top[k], top[(k + 1) % 4], tip)
  }, 30)
  // the star, the lily and the cross: 30.45 m in all (romaspqr.it)
  prism(lead, rect(ox, oy, 0.08, 0.08), g + T + 0.6, g + 30.45, 0)
  lathe(lead, ox, oy, [[0.01, g + T + 1.3], [0.5, g + T + 1.55], [0.01, g + T + 1.8]], 8)
  prism(lead, rect(ox, oy, 0.08, 0.4), g + 29.75, g + 29.92, 0)
}

// ---------------------------------------------------------------- write

const lit = (k: number) => (p: V3, n: V3) => (n[0] < -0.5 || p[0] < -32 ? 1 : k) * (n[2] > 0.7 ? 0.4 : 1)
const PARTS_OUT = [
  // Colours from photos 1-3, pulled to the palette's lightness: the white
  // stucco and travertine front, whiter trim, terracotta roofs, the domes'
  // lead, the obelisk's pinkish granite.
  { part: stone, material: { ...finish('travertine', 0xebe4d6), floodlight: lit(0.25) } },
  { part: trim, material: { ...PALETTE.trim, floodlight: lit(0.25) } },
  { part: tiles, material: PALETTE.terracotta },
  { part: lead, material: { ...finish('lead', 0x9fa4a8), floodlight: lit(0.3) } },
  { part: glazing, material: PALETTE.window },
  { part: granite, material: { ...finish('obelisk-granite', 0xcbbdb7), floodlight: () => 0.9 } },
]
const triangles = PARTS_OUT.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Trinità dei Monti', PARTS_OUT, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 343.2, osm: 'way/54044477',
})
console.log(PARTS_OUT.map(({ part, material }) => `${material.name}: ${part.triangles}t`).join(', '))
console.log(`${triangles} triangles, ${glb.length} bytes`)
if (triangles > 6500) throw new Error(`triangle budget exceeded: ${triangles}`)
if (glb.length > 250 * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
await Bun.write(new URL('../models/rome-trinita-dei-monti.glb', import.meta.url).pathname, glb)
