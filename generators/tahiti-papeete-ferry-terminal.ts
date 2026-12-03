/**
 * Gare Maritime de Papeete (Papeete Ferry Terminal), Tahiti: procedural,
 * CC0-1.0, no textures.
 *   bun generators/tahiti-papeete-ferry-terminal.ts
 *
 * The Moorea ferry terminal on the Papeete harbour front, opened April 2012:
 * a long timber-posted hall in the Polynesian "fare" manner. An open
 * undercroft on round red-brown timber posts, a first-floor gallery right
 * round the building, a glazed upper hall, and a great dark shingled roof
 * in tiers: a skirt roof over the gallery, then hipped roofs with small
 * timber gablets at their tops, a cross roof over the middle bay and two
 * lower cross roofs over the bays on the harbour side. Two covered gangways
 * run 71 m out over the water from those bays to the ferry berths, at
 * gallery level, under a row of white tensile sails on masts.
 *
 * Writes two levels of detail in the same frame and materials:
 * - models/tahiti-papeete-ferry-terminal.glb (low, under 5,000 triangles);
 * - models/tahiti-papeete-ferry-terminal.detail.glb (under 40,000): rounder
 *   posts, the gallery and gangway balustrades, roof hip and ridge caps,
 *   shingle course steps, sail masts' tops and stays, the berth ramps'
 *   handrails.
 *
 * Frame: x = compass 72.5 (inland, away from the water), y = compass 342.5
 * (along the quay, towards Fare Ute), z up, metres. Placed at bearing 342.5.
 * Anchor: the area centroid of the OSM outline way/734654692
 * (-149.568913, -17.534776).
 * z = 0 is the harbour water under the gangways: the lowest ground under the
 * footprint. The quay the hall stands on is drawn at QUAY = 1.8 m above it
 * (estimated; no survey found; the coarse z12 Mapterhorn terrain here reads
 * 0.5-4.6 m under the hall), and every wall
 * and post runs down to z = 0 so none floats where the map's terrain is lower.
 * elevation: 0.
 *
 * Evidence
 * - OSM (ODbL): outline way/734654692 (building=yes, building:levels=2,
 *   amenity=ferry_terminal, source:geometry=Theodolite). In this frame it is
 *   orthogonal to within 0.2 m: a core x -12.55..13.95, y -59.1..58.95
 *   (26.5 x 118 m), three bays on the water side (x to -17.5 at
 *   y -43.4..-23.2, to -19.15 at y -13.6..12.7, to -18.15 at y 20.9..42.8)
 *   and one on the land side (x to 21.95 at y -14.1..13.4). Canopies
 *   way/1275872510 (building=roof, x -17.8..-89.4, y -32.1..-26.5, 5.1 m
 *   wide) and way/755341345 (building=roof, x -18.45..-89.5, y 34.1..38.7,
 *   3.5 m wide): the two covered gangways, which start at the water-side
 *   bays. Not covered by the model, and not in `replaces`: the shed
 *   way/734655129 south of the hall (it overlaps the outline by about 3 x 5 m
 *   at its north tip, but is a separate structure from 2013 aerial
 *   photogrammetry, not part of the terminal), and the light building
 *   way/734686685 north of it.
 * - Published: opened to the public 2 April 2012 after its inauguration on
 *   16 March; "three levels"; about 2.5 billion XPF; serves the Tahiti-Moorea
 *   ferries, about 1.7 million passengers a year (service-public.pf, "La gare
 *   maritime de Papeete sur la toile", April 2012,
 *   https://www.service-public.pf/dgen/la-gare-maritime-de-papeete-sur-la-toile/).
 *   No architect, height or section found.
 * - OSM around it, for reading the photo: the quay edge (man_made=quay
 *   way/753459564) at x = -46, and finger piers (man_made=pier) under the
 *   gangways (way/380103692, way/380103688, both x -45..-126) and a third
 *   south of the hall (way/380103690, y -86..-77, with a footbridge
 *   way/1563873768); a service road at x = -28 passes under both gangways
 *   (covered=yes there). The piers and quay are the map's; not modelled.
 * - Photos (EVIDENCE, Wikimedia Commons):
 *   "PF-papeete-hafen-2.jpg", Balou46, CC BY-SA 4.0, 2019-03-21, from a
 *     cruise ship about south-south-west of the hall (compass ~190-200 from
 *     it, a few degrees down), looking north over the southern pier and its
 *     footbridge, with the Aremiti ferries moored along the piers; the hall's
 *     south end and its harbour side, the south gangway in full:
 *     https://commons.wikimedia.org/wiki/File:PF-papeete-hafen-2.jpg
 *     (the main source for everything above the quay: tiers, gablets, posts,
 *     gallery, glazing, the gangway sails, the berth ramps, all colours).
 *   "PF-papeete-hafen-3.jpg", Balou46, CC BY-SA 4.0, 2019-03-21, the
 *     south-west corner and a berth from the cruise quay, at ground level:
 *     https://commons.wikimedia.org/wiki/File:PF-papeete-hafen-3.jpg
 *   "Yuan Wang 6 in port at Papeete 5.jpg", Michael R Perry, CC BY 2.0,
 *     2011-12-28, white sail canopies on masts beside the harbour, seen from
 *     above (the terminal was then being finished):
 *     https://commons.wikimedia.org/wiki/File:Yuan_Wang_6_in_port_at_Papeete_5.jpg
 *   No open photo was found of the land (east) side, the north end, from
 *   above, or at night; those faces repeat what the harbour side shows.
 *   Photos from before 2012 (Peter Gill 2008, Laurent Seignobos aerials) show
 *   the old ferry quay and were used only to rule them out.
 *
 * Numbers
 * - Measured (OSM): the whole plan above, the gangways' lines and widths.
 * - Estimated from PF-papeete-hafen-2, scaled by the gallery's height over
 *   the quay (about 5.7 m: the gangways meet the ferries' upper decks) and
 *   checked against the photo's height-to-length ratio from the same side:
 *   gallery deck DECK = 7.5 (5.7 over the quay); upper hall wall to the skirt
 *   eave at 11.4; skirt roof from 1.2 m outside the posts to the hall wall
 *   2.6 m inside them, rising to 13.5; main roofs from an eave at 13.9, a
 *   lower tier 2.4 m wide at slope 0.62, a 0.5 m step, then hips at slope
 *   0.6 to ridges at 20.4-22.0 m (about 20 m over the quay; the middle cross
 *   roof is a little higher, as in the photo); gablets in the top 45% of each
 *   hip end, the side bays' roofs lower than the long roof; posts about
 *   6.5 m apart, 0.9 m thick; the ground-floor hall set 5 m inside the
 *   posts; the gangway sails between 10.2 and 11.6 m on masts every ~7 m,
 *   from 2.2 m outside the bays; gangway piers every ~14 m; the berth heads
 *   (6 x 6 m platforms over the piers) and hooded boarding ramps turning
 *   8 m along the pier, down to 5.1 m.
 * - Colours from the daylight photo, pulled to the palette's lightness:
 *   near-black charcoal shingle roof (at STYLE.md's darkest, #4a4f57),
 *   red-brown timber posts, gablets as dark triangles filled by a light
 *   timber lattice with dark slats (the gablet takes the top half of each
 *   upper hip end), white walls, a white blind band 0.6-2.0 m above the
 *   gallery under the glass, white sails, dark glazing, grey steel.
 *
 * Night: no night photo found. The upper-hall and ground-floor glazing is
 * `window` (lit at night); the posts and gablet lattices carry a little
 * `_FLOODLIGHT`, the white gallery walls and sails a little more.
 *
 * Doubts: one good photo, from one side. The land side, the north end and
 * the ground floor's enclosure are drawn by symmetry and plain. The ridge
 * height (+-3 m), the gallery height (+-1 m), the arrangement of roof tiers
 * where the cross roofs meet the long roof, and the berth heads and ramps
 * are photo estimates; the far ends of the gangways are hidden by the ferries
 * in the photo. OSM says 2 levels; the press says three (the open ground
 * floor, the gallery floor and a mezzanine under the roof, it seems); the
 * model shows the open ground floor, the glazed gallery floor and the roof.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

const QUAY = 1.8
const DECK = 7.5
const WALL_TOP = 11.4
const SKIRT_TOP = 13.5
const EAVE = 13.9
const SLOPE = 0.62 // the lower tiers
const SLOPE_UP = 0.6 // the upper hips

/** The OSM outline in this frame, counter-clockwise from above, snapped to its axes. */
const OUTLINE: XY[] = ([
  [-12.55, -59.1], [-12.55, -43.4], [-17.5, -43.4], [-17.5, -23.2], [-12.55, -23.2], [-12.55, -13.6],
  [-19.15, -13.6], [-19.15, 12.7], [-12.55, 12.7], [-12.55, 20.9], [-18.15, 20.9], [-18.15, 42.8],
  [-12.55, 42.8], [-12.55, 58.95], [13.95, 58.95], [13.95, 13.4], [21.95, 13.4], [21.95, -14.1],
  [13.95, -14.1], [13.95, -59.1],
] as XY[]).reverse()

// ---------------------------------------------------------------- geometry kit

/** A planar polygon, wound so its normal points along `n`. Fan from the first point. */
function face(p: Part, pts: V3[], n: V3) {
  const [a, b, c] = pts
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const k = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2]
  const q = k < 0 ? [...pts].reverse() : pts
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** Both windings: a thin sheet seen from either side. */
function sheet(p: Part, pts: V3[]) {
  for (let i = 1; i < pts.length - 1; i++) {
    p.tri(pts[0], pts[i], pts[i + 1])
    p.tri(pts[0], pts[i + 1], pts[i])
  }
}
const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2

/** Ear-clipping triangulation of a simple counter-clockwise ring. */
function triangulate(ring: XY[]): [number, number, number][] {
  const idx = ring.map((_, i) => i), out: [number, number, number][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    for (let i = 0; i < idx.length; i++) {
      const i0 = idx[(i + idx.length - 1) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length]
      const a = ring[i0], b = ring[i1], c = ring[i2]
      if (cr(a, b, c) <= 1e-9) continue
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inside(ring[j], a, b, c))) continue
      out.push([i0, i1, i2])
      idx.splice(i, 1)
      break
    }
  }
  out.push([idx[0], idx[1], idx[2]])
  return out
}

/** Offset a counter-clockwise ring inward by d (outward if d < 0); edges keep their directions. */
function offset(ring: XY[], d: number): XY[] {
  const n = ring.length
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: XY = [-e1[1], e1[0]], n2: XY = [-e2[1], e2[0]] // left = inward for CCW
    const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1])
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k] as XY
  })
}
function norm(v: XY): XY { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** A vertical prism over a ring, with caps. */
function prism(p: Part, ring: XY[], z0: number, z1: number, top = true, bottom = false) {
  const r = area(ring) < 0 ? [...ring].reverse() : ring
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  const tris = triangulate(r)
  if (top) for (const [i, j, k] of tris) p.tri([r[i][0], r[i][1], z1], [r[j][0], r[j][1], z1], [r[k][0], r[k][1], z1])
  if (bottom) for (const [i, j, k] of tris) p.tri([r[i][0], r[i][1], z0], [r[k][0], r[k][1], z0], [r[j][0], r[j][1], z0])
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
function box(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, bottom = false) {
  prism(p, rect(Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)), z0, z1, true, bottom)
}
/** A box between two plan points, `w` wide. */
function beam(p: Part, a: XY, b: XY, w: number, z0: number, z1: number) {
  const d = norm([b[0] - a[0], b[1] - a[1]]), s: XY = [-d[1] * w / 2, d[0] * w / 2]
  prism(p, [[a[0] - s[0], a[1] - s[1]], [b[0] - s[0], b[1] - s[1]], [b[0] + s[0], b[1] + s[1]], [a[0] + s[0], a[1] + s[1]]], z0, z1, true, true)
}
/** A round post, `n` sides, smooth-shaded. */
function post(p: Part, x: number, y: number, r: number, z0: number, z1: number, n: number) {
  for (let i = 0; i < n; i++) {
    const t0 = (i / n) * Math.PI * 2, t1 = ((i + 1) / n) * Math.PI * 2
    const c0: V3 = [Math.cos(t0), Math.sin(t0), 0], c1: V3 = [Math.cos(t1), Math.sin(t1), 0]
    const a: V3 = [x + r * c0[0], y + r * c0[1], z0], b: V3 = [x + r * c1[0], y + r * c1[1], z0]
    const c: V3 = [b[0], b[1], z1], d: V3 = [a[0], a[1], z1]
    p.tri(a, b, c, [0, 0], [0, 0], [0, 0], [c0, c1, c1])
    p.tri(a, c, d, [0, 0], [0, 0], [0, 0], [c0, c1, c0])
  }
}
/** A strut between two points in space, square, `w` thick. */
function strut(p: Part, a: V3, b: V3, w: number) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2])
  const t: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const up: V3 = Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const s1 = nrm3(cross3(t, up)), s2 = nrm3(cross3(t, s1)), h = w / 2
  const ring = (c: V3) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([u, v]) => [c[0] + (s1[0] * u + s2[0] * v) * h, c[1] + (s1[1] * u + s2[1] * v) * h, c[2] + (s1[2] * u + s2[2] * v) * h] as V3)
  const r0 = ring(a), r1 = ring(b)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, out: V3 = [(r0[i][0] + r0[j][0]) / 2 - a[0], (r0[i][1] + r0[j][1]) / 2 - a[1], (r0[i][2] + r0[j][2]) / 2 - a[2]]
    face(p, [r0[i], r0[j], r1[j], r1[i]], out)
  }
}
const cross3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const nrm3 = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** Points every <= `step` along each edge of a ring (corners included), `inset` inside it. */
function postSpots(ring: XY[], step: number, inset: number): XY[] {
  const r = offset(ring, inset), out: XY[] = []
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.max(1, Math.round(l / step))
    for (let k = 0; k < n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n])
  }
  return out
}

// ---------------------------------------------------------------- the model

function build(detail: boolean) {
  const roof = new Part(), timber = new Part(), white = new Part(), win = new Part(), steel = new Part(), lattice = new Part()

  // --- Ground floor: an enclosed hall 5 m inside the posts, glazed all round.
  const hall = offset(OUTLINE, 5.0)
  prism(white, hall, 0, DECK - 0.6, false)
  {
    const r = hall
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (l < 3) continue
      const d = norm([b[0] - a[0], b[1] - a[1]]), out: V3 = [d[1], -d[0], 0]
      const n = Math.max(1, Math.round(l / 6.5)), w = l / n
      for (let k = 0; k < n; k++) {
        const s0 = k * w + 0.6, s1 = (k + 1) * w - 0.6
        const P = (s: number, z: number): V3 => [a[0] + d[0] * s + out[0] * 0.05, a[1] + d[1] * s + out[1] * 0.05, z]
        face(win, [P(s0, QUAY), P(s1, QUAY), P(s1, QUAY + 3.4), P(s0, QUAY + 3.4)], out)
      }
    }
  }

  // --- Gallery deck: the whole outline, a slab 0.6 m deep with a timber fascia.
  prism(timber, OUTLINE, DECK - 0.6, DECK, true, true)

  // --- Posts: on the outline, ~6.5 m apart, full height from the quay to the skirt roof.
  const spots = postSpots(OUTLINE, 6.5, 0.55)
  for (const [x, y] of spots) post(timber, x, y, 0.45, 0, WALL_TOP + 0.2, detail ? 12 : 6)

  // --- Upper hall: walls 2.6 m inside the posts, glazed between piers, white blinds below.
  const hallUp = offset(OUTLINE, 2.6), BLIND = DECK + 2.0
  prism(white, hallUp, DECK, SKIRT_TOP + 0.2, false)
  for (let i = 0; i < hallUp.length; i++) {
    const a = hallUp[i], b = hallUp[(i + 1) % hallUp.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (l < 2.5) continue
    const d = norm([b[0] - a[0], b[1] - a[1]]), out: V3 = [d[1], -d[0], 0]
    const n = Math.max(1, Math.round(l / 6.5)), w = l / n
    for (let k = 0; k < n; k++) {
      const s0 = k * w + 0.45, s1 = (k + 1) * w - 0.45
      const P = (s: number, z: number, o = 0.05): V3 => [a[0] + d[0] * s + out[0] * o, a[1] + d[1] * s + out[1] * o, z]
      face(win, [P(s0, BLIND), P(s1, BLIND), P(s1, WALL_TOP - 0.3), P(s0, WALL_TOP - 0.3)], out)
      // the white blind band under the glass, set proud so it reads over the balustrade
      face(white, [P(s0 - 0.45, DECK + 0.6, 0.12), P(s1 + 0.45, DECK + 0.6, 0.12), P(s1 + 0.45, BLIND, 0.12), P(s0 - 0.45, BLIND, 0.12)], out)
      if (detail) for (let m = 1; m < 3; m++) { // mullions
        const s = s0 + ((s1 - s0) * m) / 3
        face(white, [P(s - 0.08, BLIND, 0.09), P(s + 0.08, BLIND, 0.09), P(s + 0.08, WALL_TOP - 0.3, 0.09), P(s - 0.08, WALL_TOP - 0.3, 0.09)], out)
      }
    }
  }

  // --- Gallery balustrade (detail): posts and a rail, 1.1 m.
  if (detail) {
    const r = offset(OUTLINE, 0.25)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      beam(steel, a, b, 0.08, DECK + 1.0, DECK + 1.1)
      beam(steel, a, b, 0.05, DECK + 0.5, DECK + 0.55)
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 1.6))
      for (let k = 0; k < n; k++) {
        const x = a[0] + ((b[0] - a[0]) * k) / n, y = a[1] + ((b[1] - a[1]) * k) / n
        box(steel, x - 0.04, y - 0.04, x + 0.04, y + 0.04, DECK, DECK + 1.0)
      }
    }
  }

  // --- Skirt roof over the gallery: from 1.2 m outside the posts to the hall wall.
  {
    const outer = offset(OUTLINE, -1.2), inner = hallUp, T = 0.35
    const top0 = outer.map((p) => [p[0], p[1], WALL_TOP] as V3), top1 = inner.map((p) => [p[0], p[1], SKIRT_TOP] as V3)
    roof.loft([top0, top1])
    const fas = outer.map((p) => [p[0], p[1], WALL_TOP - T] as V3)
    timber.loft([fas, top0])
    // soffit: faces down, between the fascia's foot and the wall
    for (let i = 0; i < outer.length; i++) {
      const j = (i + 1) % outer.length
      face(timber, [[outer[i][0], outer[i][1], WALL_TOP - T], [outer[j][0], outer[j][1], WALL_TOP - T], [inner[j][0], inner[j][1], WALL_TOP - T], [inner[i][0], inner[i][1], WALL_TOP - T]], [0, 0, -1])
    }
    if (detail) courses(roof, outer, inner, WALL_TOP, SKIRT_TOP, 2)
  }

  // --- Main roofs: hips with gablets, in two tiers. Long roof, the middle cross roof, two side roofs.
  const OV = 0.9
  hipRoof(roof, timber, lattice, { x0: -12.55 + 2.6 - OV, x1: 13.95 - 2.6 + OV, y0: -59.1 + 2.6 - OV, y1: 58.95 - 2.6 + OV, along: 'y', gablets: [true, true] }, detail)
  hipRoof(roof, timber, lattice, { x0: -19.15 + 2.6 - OV, x1: 21.95 - 2.6 + OV, y0: -14.1 + 2.6 - OV, y1: 13.4 - 2.6 + OV, along: 'x', gablets: [true, true] }, detail)
  hipRoof(roof, timber, lattice, { x0: -18.15 + 2.6 - OV, x1: 1.0, y0: 20.9 + 2.6 - OV, y1: 42.8 - 2.6 + OV, along: 'x', gablets: [true, false] }, detail)
  hipRoof(roof, timber, lattice, { x0: -17.5 + 2.6 - OV, x1: 1.0, y0: -43.4 + 2.6 - OV, y1: -23.2 - 2.6 + OV, along: 'x', gablets: [true, false] }, detail)

  // --- Gangways to the berths: from the water-side bays, 71 m out at gallery level.
  gangway(white, steel, timber, [-17.5, -29.55], [-89.4, -29.05], 5.1, detail)
  gangway(white, steel, timber, [-18.15, 35.85], [-89.5, 36.95], 3.5, detail)

  return [
    { part: roof, material: finish('fare-shingle', 0x4a4f57) },
    { part: timber, material: { ...finish('fare-timber', 0x9a644c), floodlight: (p: V3, n: V3) => (Math.abs(n[2]) > 0.5 ? 0 : p[2] < WALL_TOP + 0.3 ? 0.45 : p[2] > EAVE + 2 ? 0.7 : 0) } },
    { part: white, material: { ...PALETTE.trim, floodlight: (p: V3, n: V3) => (p[2] > DECK - 0.7 && p[2] < 12 ? 0.55 * (1 - Math.max(0, n[2])) : 0) } },
    { part: win, material: PALETTE.window },
    { part: steel, material: finish('gangway-steel', 0x8a97a6) },
    { part: lattice, material: { ...finish('gablet-lattice', 0xc9a87c), floodlight: () => 0.6 } },
  ] as { part: Part; material: MaterialSpec }[]
}

/** Horizontal shingle-course steps on a sloped band between two rings (detail model). */
function courses(p: Part, outer: XY[], inner: XY[], z0: number, z1: number, n: number) {
  for (let k = 1; k <= n; k++) {
    const t = k / (n + 1), z = z0 + (z1 - z0) * t
    const ring = outer.map((o, i) => [o[0] + (inner[i][0] - o[0]) * t, o[1] + (inner[i][1] - o[1]) * t] as XY)
    const lip = ring.map((q) => [q[0], q[1], z + 0.12] as V3), foot = ring.map((q) => [q[0], q[1], z - 0.02] as V3)
    p.loft([foot, lip])
  }
}

type Hip = { x0: number; x1: number; y0: number; y1: number; along: 'x' | 'y'; gablets: [boolean, boolean] }

/**
 * A two-tier hipped roof over a rectangle: a lower tier from the eave, a
 * 0.5 m step, then a hip roof whose ends carry a vertical timber gablet in
 * their top part (or a plain hip where `gablets` is false). Built in a local
 * frame (u along the ridge, v across), then mapped to x/y.
 */
function hipRoof(roof: Part, timber: Part, lattice: Part, h: Hip, detail: boolean) {
  const alongY = h.along === 'y'
  const U0 = alongY ? h.y0 : h.x0, U1 = alongY ? h.y1 : h.x1, V0 = alongY ? h.x0 : h.y0, V1 = alongY ? h.x1 : h.y1
  const M = (u: number, v: number, z: number): V3 => (alongY ? [v, u, z] : [u, v, z])
  const T1 = 2.4, STEP = 0.5, LIP = 0.6, FAS = 0.3
  const z1 = EAVE + T1 * SLOPE
  // Lower tier: a frustum band from the eave ring to a ring T1 inside it.
  const ringAt = (d: number, z: number): V3[] => [M(U0 + d, V0 + d, z), M(U1 - d, V0 + d, z), M(U1 - d, V1 - d, z), M(U0 + d, V1 - d, z)]
  const ccw = (r: V3[]) => (alongY ? [...r].reverse() : r) // mapping u,v -> y,x mirrors the winding
  roof.loft([ccw(ringAt(0, EAVE)), ccw(ringAt(T1, z1))])
  timber.loft([ccw(ringAt(0, EAVE - FAS)), ccw(ringAt(0, EAVE))])
  bandDown(timber, ccw(ringAt(0, EAVE - FAS)), ccw(ringAt(T1, EAVE - FAS)))
  if (detail) {
    const o = ringAt(0, 0).map((q) => [q[0], q[1]] as XY), i = ringAt(T1, 0).map((q) => [q[0], q[1]] as XY)
    courses(roof, alongY ? [...o].reverse() : o, alongY ? [...i].reverse() : i, EAVE, z1, 1)
  }
  // The step: a riser at the tier's top ring, then the upper roof's eave LIP outside it.
  const zs = z1 + STEP
  timber.loft([ccw(ringAt(T1, z1)), ccw(ringAt(T1, zs - FAS))])
  bandDown(timber, ccw(ringAt(T1 - LIP, zs - FAS)), ccw(ringAt(T1, zs - FAS)))
  timber.loft([ccw(ringAt(T1 - LIP, zs - FAS)), ccw(ringAt(T1 - LIP, zs))])
  // Upper hip over the rectangle T1 - LIP inside the eave.
  const d0 = T1 - LIP, u0 = U0 + d0, u1 = U1 - d0, v0 = V0 + d0, v1 = V1 - d0
  const half = (v1 - v0) / 2, vc = (v0 + v1) / 2, zr = zs + half * SLOPE_UP
  const G = 0.5 // the gablet takes the top half of each hip end
  const dg = half * G, zg = zs + dg * SLOPE_UP
  const end = (atU0: boolean, gab: boolean) => {
    const ue = atU0 ? u0 : u1, s = atU0 ? 1 : -1
    const ug = ue + s * (gab ? dg : half) // where the ridge ends
    const outU: V3 = M(-s, 0, 0)
    if (gab) {
      face(roof, [M(ue, v0, zs), M(ue, v1, zs), M(ue + s * dg, v1 - dg, zg), M(ue + s * dg, v0 + dg, zg)], [outU[0], outU[1], 1])
      const tri: V3[] = [M(ug, v0 + dg, zg), M(ug, v1 - dg, zg), M(ug, vc, zr)]
      // the gablet: a dark shingle-coloured triangle...
      face(roof, tri, outU)
      // ...filled by a light timber lattice set just proud of it, crossed by dark slats
      const k = 0.8, c: V3 = [(tri[0][0] + tri[1][0] + tri[2][0]) / 3, (tri[0][1] + tri[1][1] + tri[2][1]) / 3, (tri[0][2] + tri[1][2] + tri[2][2]) / 3]
      const inner = tri.map((q) => [c[0] + (q[0] - c[0]) * k + outU[0] * 0.06, c[1] + (q[1] - c[1]) * k + outU[1] * 0.06, c[2] + (q[2] - c[2]) * k] as V3)
      face(lattice, inner, outU)
      {
        const ul = ug - s * 0.12, za = (c[2] - zg) * (1 - k) + zg, ha = (zr - zg) * k, wa = (vc - (v0 + dg)) * k
        const at = (v: number, z: number): V3 => M(ul, v, z)
        const top = (v: number) => za + ha * (1 - Math.abs(v - vc) / wa)
        for (const f of [-0.5, 0, 0.5]) { // vertical slats
          const v = vc + f * wa, w = 0.14
          face(roof, [at(v - w, za), at(v + w, za), at(v + w, top(v + w) - 0.05), at(v - w, top(v - w) - 0.05)], outU)
        }
        const zb = za + ha * 0.4, vb = wa * 0.6 - 0.1 // one horizontal slat
        face(roof, [at(vc - vb, zb - 0.12), at(vc + vb, zb - 0.12), at(vc + vb, zb + 0.12), at(vc - vb, zb + 0.12)], outU)
      }
      if (detail) {
        // the gablet's little eave: two bargeboards along its sloped edges
        strut(timber, M(ug - s * 0.2, v0 + dg - 0.3, zg - 0.15), M(ug - s * 0.2, vc, zr + 0.25), 0.3)
        strut(timber, M(ug - s * 0.2, v1 - dg + 0.3, zg - 0.15), M(ug - s * 0.2, vc, zr + 0.25), 0.3)
      }
    } else {
      face(roof, [M(ue, v0, zs), M(ue, v1, zs), M(ug, vc, zr)], [outU[0], outU[1], 1])
    }
    return ug
  }
  const ua = end(true, h.gablets[0]), ub = end(false, h.gablets[1])
  // The two long slopes: eave edge, hips up to the gablet's foot, gablet edge to the ridge.
  for (const side of [0, 1]) {
    const ve = side ? v1 : v0, sv = side ? -1 : 1
    // Split at the gablets' foot (zg), where the outline has a notch: two convex quads.
    const out = M(0, -sv, 0), nOut: V3 = [out[0], out[1], 1]
    const fa = M(u0 + dg, ve + sv * dg, zg), fb = M(u1 - dg, ve + sv * dg, zg)
    face(roof, [M(u0, ve, zs), M(u1, ve, zs), fb, fa], nOut)
    face(roof, [fa, fb, M(ub, vc, zr), M(ua, vc, zr)], nOut)
  }
  if (detail) {
    // ridge and hip caps
    strut(roof, M(ua, vc, zr + 0.1), M(ub, vc, zr + 0.1), 0.45)
    for (const [atU0, gab] of [[true, h.gablets[0]], [false, h.gablets[1]]] as [boolean, boolean][]) {
      const ue = atU0 ? u0 : u1, s = atU0 ? 1 : -1
      const top: [number, number] = gab ? [ue + s * dg, zg] : [ue + s * half, zr]
      for (const [ve, sv] of [[v0, 1], [v1, -1]]) {
        const vt = gab ? ve + sv * dg : vc
        strut(roof, M(ue, ve, zs + 0.1), M(top[0], vt, top[1] + 0.1), 0.35)
      }
    }
  }
}

/** A downward-facing band between two rings at the same height. */
function bandDown(p: Part, outer: V3[], inner: V3[]) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    face(p, [outer[i], outer[j], inner[j], inner[i]], [0, 0, -1])
  }
}

/**
 * A covered gangway from the bay face A out to the berth head B, at gallery
 * level: a steel deck on paired piers, white hypar sails on masts, and a
 * berth head with a ramp down towards the ferries.
 */
function gangway(white: Part, steel: Part, timber: Part, A: XY, B: XY, width: number, detail: boolean) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = norm([B[0] - A[0], B[1] - A[1]]), s: XY = [-d[1], d[0]]
  const P = (t: number, w: number, z: number): V3 => [A[0] + d[0] * t + s[0] * w, A[1] + d[1] * t + s[1] * w, z]
  const P2 = (t: number, w: number): XY => [A[0] + d[0] * t + s[0] * w, A[1] + d[1] * t + s[1] * w]
  const hw = width / 2 - 0.2
  // Deck: a girder 0.8 m deep.
  prism(steel, [P2(-0.5, -hw), P2(L, -hw), P2(L, hw), P2(-0.5, hw)], DECK - 0.8, DECK, true, true)
  // Low solid sides (the glazed balustrade reads as a pale band).
  for (const w of [-hw, hw]) {
    const o = w < 0 ? -1 : 1
    prism(white, [P2(0, w - 0.06 * o), P2(L, w - 0.06 * o), P2(L, w + 0.06 * o), P2(0, w + 0.06 * o)].map((q) => q) as XY[], DECK, DECK + 1.1)
  }
  // Piers every ~14 m: two columns and a cap beam, down to the water.
  const nP = Math.round(L / 14)
  for (let k = 1; k <= nP; k++) {
    const t = (L * k) / nP - (k === nP ? 3 : 0)
    for (const w of [-hw + 0.4, hw - 0.4]) { const c = P2(t, w); box(steel, c[0] - 0.3, c[1] - 0.3, c[0] + 0.3, c[1] + 0.3, 0, DECK - 0.8) }
    if (detail) strut(steel, P(t, -hw + 0.4, 1.5), P(t, hw - 0.4, DECK - 1.0), 0.18)
  }
  // Masts and sails: bays of ~7.1 m from just outside the eave, hypar sails with alternate corners high.
  const T0 = 2.2 // clear of the skirt roof's eave
  const nB = Math.max(1, Math.round((L - T0) / 7.1)), bl = (L - T0) / nB, LO = DECK + 2.7, HI = DECK + 4.1, MW = 0.28
  const sw = width / 2 + 0.3
  for (let k = 0; k <= nB; k++) {
    const t = T0 + k * bl
    for (const side of [-1, 1]) {
      const high = (k + (side > 0 ? 1 : 0)) % 2 === 0
      const top = (high ? HI : LO) + (high ? 1.6 : 0.3)
      const c = P2(t, side * (hw + 0.1))
      box(white, c[0] - MW / 2, c[1] - MW / 2, c[0] + MW / 2, c[1] + MW / 2, DECK, top)
      if (detail && high) strut(steel, P(t, side * (hw + 0.1), top - 0.1), P(t + (k < nB ? bl * 0.5 : -bl * 0.5), side * sw, LO + 0.4), 0.06)
    }
  }
  for (let k = 0; k < nB; k++) {
    const t0 = T0 + k * bl, t1 = T0 + (k + 1) * bl
    const zA = k % 2 === 0 ? HI : LO, zB = k % 2 === 0 ? LO : HI
    // corners: (t0,-) zA, (t1,-) zB, (t1,+) zA, (t0,+) zB: a saddle across the bay
    const q: V3[] = [P(t0, -sw, zA), P(t1, -sw, zB), P(t1, sw, zA), P(t0, sw, zB)]
    sheet(white, [q[0], q[1], q[2]])
    sheet(white, [q[0], q[2], q[3]])
  }
  // Berth head: a platform over the pier, and a hooded boarding ramp turning down to the ferry's side.
  const hd = 3.0
  prism(steel, [P2(L - 1, -hd), P2(L + 5, -hd), P2(L + 5, hd), P2(L - 1, hd)], DECK - 0.8, DECK, true, true)
  for (const [t, w] of [[L - 0.5, -hd + 0.5], [L - 0.5, hd - 0.5], [L + 4.5, -hd + 0.5], [L + 4.5, hd - 0.5]]) {
    const c = P2(t, w)
    box(steel, c[0] - 0.25, c[1] - 0.25, c[0] + 0.25, c[1] + 0.25, 0, DECK - 0.8)
  }
  // The ramp: from the platform's side, 8 m along the pier, down to the ferry's upper deck at DECK - 2.4.
  const side = A[1] > 0 ? 1 : -1 // outward from the terminal's middle
  const rt0 = L + 0.5, rt1 = L + 3.5, w0 = side * hd, w1 = side * (hd + 8), zt = DECK, zb = DECK - 2.4
  const R = (t: number, w: number, z: number) => P(t, w, z)
  const sN: V3 = [s[0] * side, s[1] * side, 0]
  face(steel, [R(rt0, w0, zt), R(rt1, w0, zt), R(rt1, w1, zb), R(rt0, w1, zb)], [0, 0, 1])
  face(steel, [R(rt0, w0, zt - 0.4), R(rt1, w0, zt - 0.4), R(rt1, w1, zb - 0.4), R(rt0, w1, zb - 0.4)], [0, 0, -1])
  for (const t of [rt0, rt1]) face(steel, [R(t, w0, zt - 0.4), R(t, w1, zb - 0.4), R(t, w1, zb), R(t, w0, zt)], [d[0] * (t === rt1 ? 1 : -1), d[1] * (t === rt1 ? 1 : -1), 0])
  face(steel, [R(rt0, w1, zb - 0.4), R(rt1, w1, zb - 0.4), R(rt1, w1, zb), R(rt0, w1, zb)], sN)
  const hoodN = detail ? 8 : 4, tc = (rt0 + rt1) / 2, hr = (rt1 - rt0) / 2 + 0.1
  for (let i = 0; i < hoodN; i++) {
    const a0 = Math.PI * (i / hoodN), a1 = Math.PI * ((i + 1) / hoodN)
    const t0 = tc - Math.cos(a0) * hr, t1 = tc - Math.cos(a1) * hr, h0 = Math.sin(a0) * 0.9, h1 = Math.sin(a1) * 0.9
    sheet(white, [R(t0, w0, zt + 1.6 + h0), R(t0, w1 - side, zb + 1.6 + h0), R(t1, w1 - side, zb + 1.6 + h1), R(t1, w0, zt + 1.6 + h1)])
  }
  if (detail) for (const t of [rt0, rt1]) {
    strut(steel, R(t, w0, zt + 1.0), R(t, w1, zb + 1.0), 0.06)
    for (let k = 0; k <= 4; k++) { const w = w0 + ((w1 - w0) * k) / 4, z = zt + ((zb - zt) * k) / 4; strut(steel, R(t, w, z), R(t, w, z + 1.0), 0.08) }
  }
  void timber
}

// ---------------------------------------------------------------- write

const ID = 'tahiti-papeete-ferry-terminal'
const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 342.5, osm: 'way/734654692' }
for (const detail of [false, true]) {
  const parts = build(detail)
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  const cap = detail ? 40000 : 5000
  if (triangles > cap) throw new Error(`${ID}: ${triangles} triangles, over ${cap}`)
  const glb = writeGlb('Gare Maritime de Papeete', parts, extras)
  if (glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`${ID}: ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${(glb.length / 1024).toFixed(1)} KiB`)
}
