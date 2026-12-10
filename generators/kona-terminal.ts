/**
 * Ellison Onizuka Kona International Airport at Keāhole: the terminal, the
 * 600 m strip of open-air Hawaiian pavilions along the airport road, with
 * their covered walkways, gate gazebos, baggage claims, shops and
 * restaurants, and the 2017-2021 modernization buildings (security
 * checkpoint, baggage building, concessions, bag-drop canopies, apron
 * walkways, the Federal Inspection Service building) — original procedural
 * geometry, CC0-1.0.
 * bun generators/kona-terminal.ts   (writes the low model and the detail LOD)
 *
 * Map frame: x east, y north, z up, metres, turned to the bearing; origin on
 * the ground at the anchor. Anchor = area-weighted centroid of every way the
 * model replaces (-156.041171, 19.735672). Bearing 319.9: the pavilions and
 * walkways all sit on one grid, measured from the OSM edges (length-weighted
 * mean edge direction 49.9 / 319.9 degrees); the strip itself runs about
 * north-north-west, so it lies diagonally in the model frame.
 *
 * Identity, from the photos: dozens of low open-sided pavilions, each under a
 * steep Hawaiian hip roof of dark brown-grey shingle with a double pitch (a
 * broad low skirt, a kink, a steep upper hip, a short ridge with small
 * gablet vents), deep dark timber fascias, timber posts, set on a diagonal
 * grid and joined by flat walkway canopies with deep timber fascias on
 * concrete or timber posts. From the air the roofs are the identifier: a
 * field of brown pyramids among pale flat walkway roofs.
 *
 * Feature list (low / detail):
 * - double-pitch hip roofs with gablets on every pavilion and gazebo, real
 *   footprints and lidar peaks (both); ridge, hip and kink caps (detail);
 * - deep timber fascia and soffit under every roof (both);
 * - enclosed pavilion cores, dark under the eaves, with grouped shopfront /
 *   holdroom panels (both; per-bay panels in detail);
 * - open gate gazebos on posts (both; 3 posts a side in detail);
 * - flat walkway canopies with timber fascia and posts (both; posts every
 *   4.5 m and walkway lamps in detail);
 * - twin pavilions (way 152233030 "A", 152233015, 152233009) as two roofs
 *   with a flat link between, as the lidar shows (both);
 * - the modernization buildings as flat-roofed beige blocks with a timber
 *   fascia band and grouped windows; the FIS glazed on its airfield side;
 *   the apron gate walkways as white canopies (both);
 * - left out: the hula-dancer bronzes, lava-rock planters and walls, the
 *   orange petroglyph icons and ALOHA signs on the fascias (too small or
 *   lettering), louvered soffits, palms and banyans (the map's trees), the
 *   temporary white tents and portable buildings on the apron.
 *
 * Evidence
 * - OSM (API map call, Dec 2026): every building / building=roof way and the
 *   roof multipolygon relation 18948513 in the strip from about 19.733 to
 *   19.738 N; 80 elements, listed in DATA below and in `replaces`.
 * - Lidar: USGS 3DEP HI_Hawaii_Island_2017 (flight 2017), 1 m grid, three
 *   250 m tiles. Heights above a ground model (low tercile of ground returns
 *   within 20 m): pavilion eaves 3.2-4.2 m (the 10th percentile inside each
 *   outline), peaks 6.3-12.2 m (90th percentile of the central 44 %), canopy
 *   tops 3.0-4.5 m, flat blocks 3.5-6.1 m. The twin pavilions' two peaks and
 *   the low link between were read along their long axes.
 * - Post-2017 buildings (no lidar; construction pit in the 2017 flight):
 *   heights ESTIMATED from 2020-21 ground photos and published floor areas:
 *   checkpoint (way 152233036) 6.5 m; baggage building (804778595) 6.5 m;
 *   concessions/restrooms (1375095317, 1375095305, 152233031, 1375095304)
 *   4.6 m; 1375095316 5.0 m; FIS (524869313) 7.5 m; 1375095233 5.5 m;
 *   bag-drop and apron canopies 3.6 m.
 * - Published (Airport Improvement, "Kona Int'l Invests in Future with New
 *   Federal Inspection Services Facility and Terminal Upgrades", 2022):
 *   10,000 sq ft six-lane security screening building linking the former
 *   north and south terminals, an open-air courtyard instead of a roof
 *   between them, a 37,000 sq ft baggage handling building, 12,000 sq ft of
 *   concession and restroom buildings, 9,000 sq ft of bag-drop canopies
 *   (built Feb 2017-Mar 2020); FIS 32,700 sq ft, glass airfield side, opened
 *   Oct 2021.
 * - Pitches: the roof profile matched side-on to Farragutful 02 (baggage
 *   claim B): a broad skirt over 60 % of the half-width at 30 degrees, then a
 *   steep upper hip to the lidar peak (the maximum lidar return in the
 *   roof's central 44 %), never flatter than 52 degrees, and a 14 % gablet.
 *   On the small gazebos the 52-degree floor lifts the peak up to ~0.5 m
 *   over the 1 m lidar, which smooths their sharp tops (estimate).
 * - Ground: Mapterhorn terrain read in the model frame on a 10 m grid (the
 *   2017 dig at the centre replaced by its neighbourhood median); each
 *   building's heights sit on its own ground there; walls and posts run down
 *   to y = 0. Ground falls about 3 m from the south end to the north end.
 *   The base is lifted 0.9 m against the map's lowest ground so no visible
 *   top is buried (terrain check), so roofs stand up to ~0.6 m above the
 *   lidar heights. The map's lowest ground under the footprint is the bottom
 *   of that 2017 dig, about 3 m under the rest, and it sets y = 0, so every
 *   building is raised a further 3.0 m (PIT) to stand on the terrain round
 *   it rather than 3 m down in it; walls and posts still run down to y = 0,
 *   and over the dig they show as a plinth.
 * - Colours (daylight photos): roof shingle, a dark grey-brown: #737475
 *   cloudy and #455262 in shade (Thomas Tunsch, Farragutful 02), #3f444a /
 *   #272f3c at the eaves and at dawn (Famartin 2021), warmer #a38475 only in
 *   the low sun of aerial 7312 -> koa-roof-shingle #6c625a; fascia and posts #746964 / #655d53 (Thomas
 *   Tunsch a0004407) -> koa-timber #6a5c50; flat walkway roofs pale grey
 *   from the aerials -> #b3b2ab; modernization blocks beige (#ccc0a8, the
 *   baggage building in Famartin 2021) -> koa-wall #d2c4ad.
 * - Night: shopfront/holdroom panels are `window`; walkway lamps (`lamp`)
 *   along every canopy in the detail model (Famartin's 2021 night photos
 *   show the lit soffits); one lamp under each open gazebo in the low model.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - Ellison_Onizuka_Kona_International_Airport_Keāhole_Hawaii_7312.jpg and
 *   _7311.jpg, ImagePerson, CC BY 4.0 (aerials from the SSW, Feb 2017)
 * - Kona_International_Airport_01-08.jpg, Farragutful, CC BY-SA 4.0
 *   (Jan 2020: curbside, courtyard, baggage claim B)
 *   https://commons.wikimedia.org/wiki/File:Kona_International_Airport_02.jpg
 * - Keahole-Kona_International_Airport_(a0004402..a0004411)_-_panoramio.jpg,
 *   Thomas Tunsch, CC BY-SA 3.0 (2012: roof and fascia close-ups)
 * - Kona_International_Airport,_Kailua-Kona,_Hawaii_(4527287613), 2
 *   (4527919750), 3 (4527290575), Ken Lund, CC BY-SA 2.0 (2010, curbside)
 * - Kona_International_Airport_at_Keahole_Hawaii_(45553104864) etc.,
 *   dronepicr, CC BY 2.0 (2018, apron side)
 * - 2021-10-11_06_49_34_View_from_a_mobile_jetway_back_towards_the_terminal
 *   ... and the 2021-10-08 / 2021-10-11 open-air terminal views, Famartin,
 *   CC BY-SA 4.0 (gate pavilions from the apron, white apron walkway, the
 *   baggage building, night lighting)
 * USGS NAIP (2011 for Hawaii) for the plan only; it predates the 2017-21
 * work. No look-only sources; no commercial imagery.
 *
 * Excluded ways in the strip: way/459902101 (fire station), the airport
 * administration offices way/459902508 and way/459902507, the CBP office
 * way/459902503 and way/459902502, way/459902505, the Air Cargo building
 * way/524869315 and the cargo/GA cluster way/524869293, 524869295,
 * 524869297, 524869299, way/505863872, and the rental-car buildings east of
 * the road (way/460482401, 689959964, 689959966, 505862216-505862228,
 * 505862217/218, 505862219).
 *
 * Doubts: the checkpoint, concessions, baggage building and FIS forms are
 * plain flat-roofed blocks: no licensed photo or aerial newer than 2018
 * shows their roofs. The roof pitches are fitted (skirt fraction and angle
 * from one side-on photo, peak from lidar); the real skirts vary. Pavilion
 * cores are drawn inset 2.4 m under the eaves without per-building evidence
 * of which sides are open. 1375095269 and 1375095270 (small apron service
 * buildings) and 804918720 (the ground-transport canopy across the road)
 * are included as terminal structures; drop them if the lead disagrees.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { walls, cap, inset, clean, area, type XY } from './clt-terminal'

export const ID = 'kona-terminal'
export const ANCHOR: [number, number] = [-156.041171, 19.735672]
export const BEARING = 319.9

type Rec = {
  id: string; g: number; gl: number; k: 'hip' | 'canopy' | 'block'
  ring: XY[]; open?: boolean; eave?: number; peak?: number; h?: number; est?: boolean; hole?: XY[]; part?: number
}

/** World-facing direction of a model-frame normal (east, north). */
const B = (BEARING * Math.PI) / 180
const toWorld = ([x, y]: XY): XY => [x * Math.cos(B) + y * Math.sin(B), -x * Math.sin(B) + y * Math.cos(B)]

type Parts = { roof: Part; timber: Part; wall: Part; flat: Part; win: Part; lamp: Part }
const P3 = (p: XY, z: number): V3 => [p[0], p[1], z]

function box(p: Part, cx: number, cy: number, hx: number, hy: number, z0: number, z1: number, ux: XY = [1, 0], top = false) {
  const vx: XY = [-ux[1], ux[0]]
  const r: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [cx + ux[0] * a * hx + vx[0] * b * hy, cy + ux[1] * a * hx + vx[1] * b * hy])
  walls(p, r, z0, z1)
  if (top) cap(p, r, z1)
}
/** A small bead (an octahedron) for a lamp. */
function bead(p: Part, c: V3, r: number) {
  const [x, y, z] = c
  const E: V3 = [x + r, y, z], Wv: V3 = [x - r, y, z], N: V3 = [x, y + r, z], S: V3 = [x, y - r, z], U: V3 = [x, y, z + r], D: V3 = [x, y, z - r]
  const ring = [E, N, Wv, S]
  for (let i = 0; i < 4; i++) { const a = ring[i], b = ring[(i + 1) % 4]; p.tri(a, b, U); p.tri(b, a, D) }
}

/**
 * Window panels along one wall a->b (counter-clockwise ring, so outward is
 * to the right), in bays no wider than `bay` with piers between.
 */
function bays(p: Part, a: XY, b: XY, z0: number, z1: number, bay: number, pier: number, end = 1.0) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 2 * end + 2) return
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const use = L - 2 * end, k = Math.max(1, Math.round((use + pier) / (bay + pier))), w = (use - (k - 1) * pier) / k
  for (let i = 0; i < k; i++) {
    const s0 = end + i * (w + pier), s1 = s0 + w
    const Q = (s: number, z: number): V3 => [a[0] + u[0] * s + n[0] * 0.05, a[1] + u[1] * s + n[1] * 0.05, z]
    p.quad(Q(s0, z0), Q(s1, z0), Q(s1, z1), Q(s0, z1))
  }
}

/**
 * The Kona pavilion roof on a rectangle: a broad low-pitched skirt from the
 * eave, a kink, a steep upper hip, and a short ridge closed by small vertical
 * gablets at its ends (photos: every pavilion has this double pitch and the
 * gablet vents at the top).
 */
function pavilion(P: Parts, r: Rec, detail: boolean) {
  const ring = r.ring
  // the rectangle's frame: s along the long side, t across
  const e0: XY = [ring[1][0] - ring[0][0], ring[1][1] - ring[0][1]], e1: XY = [ring[2][0] - ring[1][0], ring[2][1] - ring[1][1]]
  const l0 = Math.hypot(...e0), l1 = Math.hypot(...e1)
  const c: XY = [(ring[0][0] + ring[2][0]) / 2, (ring[0][1] + ring[2][1]) / 2]
  let es: XY, et: XY, Bh: number, Ah: number
  if (l0 >= l1) { es = [e0[0] / l0, e0[1] / l0]; Bh = l0 / 2; Ah = l1 / 2 } else { es = [e1[0] / l1, e1[1] / l1]; Bh = l1 / 2; Ah = l0 / 2 }
  et = [-es[1], es[0]]
  const Q = (s: number, t: number, z: number): V3 => [c[0] + es[0] * s + et[0] * t, c[1] + es[1] * s + et[1] * t, z]
  const g = r.g, ze = g + r.eave!
  let zp = g + r.peak!
  const k = 0.6 * Ah
  let zk = ze + k * Math.tan((30 * Math.PI) / 180)
  zk = Math.min(zk, zp - 0.45 * (zp - ze))
  const A2 = Ah - k, B2 = Bh - k
  // the upper hip is never flatter than 52 degrees (photos); on the small gazebos this lifts the
  // peak up to ~0.5 m over the 1 m lidar, which smooths their sharp tops
  const m = Math.max((zp - zk) / A2, Math.tan((52 * Math.PI) / 180))
  zp = zk + m * A2
  const hg = 0.14 * (zp - zk), zg = zp - hg
  const sg = B2 - (zg - zk) / m, tg = A2 - (zg - zk) / m
  const roof = P.roof
  // skirt (4 trapezoids), counter-clockwise seen from above/outside
  const O = [Q(-Bh, -Ah, ze), Q(Bh, -Ah, ze), Q(Bh, Ah, ze), Q(-Bh, Ah, ze)]
  const K = [Q(-B2, -A2, zk), Q(B2, -A2, zk), Q(B2, A2, zk), Q(-B2, A2, zk)]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; roof.quad(O[i], O[j], K[j], K[i]) }
  // upper long planes (t<0 side and t>0 side)
  const Gs = (sgn: number, tsg: number): V3 => Q(sgn * sg, tsg * tg, zg)
  const R = (sgn: number) => Q(sgn * sg, 0, zp)
  // t<0: K0 -> K1 -> G(+,-) -> R+ -> R- -> G(-,-)
  const poly = (pts: V3[]) => { for (let i = 1; i < pts.length - 1; i++) roof.tri(pts[0], pts[i], pts[i + 1]) }
  poly([K[0], K[1], Gs(1, -1), R(1), R(-1), Gs(-1, -1)])
  poly([K[2], K[3], Gs(-1, 1), R(-1), R(1), Gs(1, 1)])
  // end planes (s>0 and s<0)
  poly([K[1], K[2], Gs(1, 1), Gs(1, -1)])
  poly([K[3], K[0], Gs(-1, -1), Gs(-1, 1)])
  // gablets: vertical triangles, the vent faces drawn in timber
  P.timber.tri(Gs(1, -1), Gs(1, 1), R(1))
  P.timber.tri(Gs(-1, 1), Gs(-1, -1), R(-1))
  if (detail) {
    // ridge and hip caps: low raised strips in the roof colour
    const w = 0.16, hgt = 0.14
    const strip = (a: V3, b: V3) => {
      const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(d[0], d[1]) || 1, n = [-d[1] / L * w, d[0] / L * w]
      const A1: V3 = [a[0] + n[0], a[1] + n[1], a[2]], A0: V3 = [a[0] - n[0], a[1] - n[1], a[2]]
      const B1: V3 = [b[0] + n[0], b[1] + n[1], b[2]], B0: V3 = [b[0] - n[0], b[1] - n[1], b[2]]
      const At: V3 = [a[0], a[1], a[2] + hgt], Bt: V3 = [b[0], b[1], b[2] + hgt]
      roof.quad(A0, B0, Bt, At); roof.quad(At, Bt, B1, A1)
    }
    strip(R(-1), R(1))
    for (let i = 0; i < 4; i++) strip(O[i], K[i])
    strip(K[0], Gs(-1, -1)); strip(K[1], Gs(1, -1)); strip(K[2], Gs(1, 1)); strip(K[3], Gs(-1, 1))
    // a pale kink line where the pitch changes: a small step strip on each side
    for (let i = 0; i < 4; i++) strip(K[i], K[(i + 1) % 4])
  }
  // the deep timber fascia and the soffit
  const outer: XY[] = [[-Bh, -Ah], [Bh, -Ah], [Bh, Ah], [-Bh, Ah]].map(([s, t]) => { const q = Q(s, t, 0); return [q[0], q[1]] as XY })
  const fz = ze - 0.6
  walls(P.timber, outer, fz, ze)
  cap(P.timber, outer, fz, false)
  // under the roof: an enclosed core (shops, counters, holdrooms) or posts
  const base = 0
  if (!r.open) {
    const d = Math.min(2.4, 0.22 * Ah + 0.6)
    const core = inset(outer, d)
    walls(P.timber, core, base, fz) // the recessed core reads dark under the eaves (photos)
    for (let i = 0; i < 4; i++) {
      const a = core[i], b = core[(i + 1) % 4]
      bays(P.win, a, b, g + 0.3, Math.min(g + 3.0, fz - 0.3), detail ? 2.6 : 6.5, detail ? 0.5 : 1.4)
    }
    if (detail) {
      // timber posts carrying the eave, about every 4 m round the perimeter
      const pr = inset(outer, 0.9)
      for (let i = 0; i < 4; i++) {
        const a = pr[i], b = pr[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 4))
        const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
        for (let j = 0; j < n; j++) box(P.timber, a[0] + u[0] * L * j / n, a[1] + u[1] * L * j / n, 0.2, 0.2, base, fz, u)
      }
    }
  } else {
    const pr = inset(outer, 1.1)
    const per = detail ? 3 : 1
    for (let i = 0; i < 4; i++) {
      const a = pr[i], b = pr[(i + 1) % 4], u: XY = [(b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1])]
      for (let j = 0; j < per; j++) {
        const t = j / per
        box(P.timber, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.3, 0.3, base, fz, u)
      }
    }
    // the open holdroom glows at night: a lit panel on the soffit's inner
    // field is invisible from above, so the lamps carry it instead
    bead(P.lamp, [c[0], c[1], fz - 0.25], detail ? 0.35 : 0.5)
  }
}

/** One simple ring from an outline and its holes, each joined by a slit to its nearest corner. */
function slit(r: XY[], holes: XY[][]): XY[] {
  let ring = r.slice()
  for (const h0 of holes) {
    const h = area(h0) > 0 ? h0.slice().reverse() : h0.slice()
    let best = [0, 0], d = Infinity
    for (let i = 0; i < ring.length; i++) for (let k = 0; k < h.length; k++) {
      const e = Math.hypot(ring[i][0] - h[k][0], ring[i][1] - h[k][1])
      if (e < d) { d = e; best = [i, k] }
    }
    const [i, k] = best, hk = [...h.slice(k), ...h.slice(0, k), h[k]]
    ring = [...ring.slice(0, i + 1), ...hk, ...ring.slice(i)]
  }
  return ring
}

/** A flat open canopy (the covered walkways): roof slab with a deep timber fascia, on posts. */
/** The post-2017 apron walkways to the gates: white steel canopies (Famartin 2021, from the jetway). */
const WHITE = new Set(['way/1375095271', 'way/1375095303'])

function canopy(P0: Parts, r: Rec, detail: boolean) {
  const P = WHITE.has(r.id) ? { ...P0, timber: P0.wall } : P0
  const ring = clean(r.ring, 0.3)
  const z = r.g + r.h!, fz = z - 0.9
  walls(P.timber, ring, fz, z)
  if (r.hole) {
    const h = clean(r.hole, 0.3) // counter-clockwise
    walls(P.timber, h.slice().reverse(), fz, z)
    const one = slit(ring, [h])
    cap(P.flat, one, z)
    cap(P.timber, one, fz, false) // underside
  } else {
    cap(P.flat, ring, z)
    cap(P.timber, ring, fz, false)
  }
  // posts: at the convex corners and along long edges, set in from the edge
  const base = 0
  const spacing = detail ? 4.5 : 16
  const pr = inset(ring, 0.7)
  const rings = r.hole ? [pr, inset(clean(r.hole, 0.3), -0.7).reverse()] : [pr]
  let lampRun = 0
  for (const q of rings) {
    for (let i = 0; i < q.length; i++) {
      const o = q[(i - 1 + q.length) % q.length], a = q[i], b = q[(i + 1) % q.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const convex = (a[0] - o[0]) * (b[1] - a[1]) - (a[1] - o[1]) * (b[0] - a[0]) > 0
      const u: XY = [(b[0] - a[0]) / (L || 1), (b[1] - a[1]) / (L || 1)]
      const lo = Math.hypot(a[0] - o[0], a[1] - o[1])
      if (convex && (detail || (L > 4.5 && lo > 4.5 && area(ring) > 50))) box(P.timber, a[0], a[1], 0.22, 0.22, base, fz, u)
      if (L < 2) continue
      const n = Math.max(1, Math.round(L / spacing))
      for (let j = 1; j < n; j++) box(P.timber, a[0] + u[0] * L * j / n, a[1] + u[1] * L * j / n, 0.22, 0.22, base, fz, u)
      // lamps under the fascia along the walkway (lit at night)
      const step = detail ? 6 : 36
      lampRun += L
      while (lampRun >= step) {
        lampRun -= step
        const s = L - lampRun
        if (detail) bead(P.lamp, [a[0] + u[0] * s - u[1] * 0.4, a[1] + u[1] * s + u[0] * 0.4, fz - 0.2], 0.22)
      }
    }
  }
}

/** A flat-roofed enclosed building: beige walls, the deep timber fascia band, grouped windows. */
function block(P: Parts, r: Rec, detail: boolean) {
  const ring = clean(r.ring, 0.3)
  const z = r.g + r.h!, fz = z - 0.8, base = 0
  walls(P.wall, ring, base, fz)
  walls(P.timber, ring, fz, z)
  if (detail) {
    // a coping lip and the roof sunk behind it
    const ins = inset(ring, 0.35)
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      P.timber.quad(P3(ring[i], z), P3(ring[j], z), P3(ins[j], z), P3(ins[i], z))
    }
    walls(P.timber, ins.slice().reverse(), z - 0.35, z)
    cap(P.flat, ins, z - 0.35)
  } else cap(P.flat, ring, z)
  const fis = r.id === 'way/524869313'
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 6) continue
    const n = toWorld([(b[1] - a[1]) / L, -(b[0] - a[0]) / L])
    if (fis && n[0] < -0.6) { bays(P.win, a, b, r.g + 0.4, fz - 0.6, detail ? 3 : 9, detail ? 0.25 : 0.6, 0.8); continue } // FIS: glazed airfield side
    bays(P.win, a, b, r.g + 0.9, Math.min(r.g + 3.2, fz - 0.4), detail ? 2.4 : 6.5, detail ? 0.6 : 1.6, 1.2)
  }
}

/**
 * How far the map's y = 0 lies under the ground the DATA offsets are measured
 * from. The map puts y = 0 at the lowest terrain under the footprint, which is
 * the bottom of the 2017 construction pit still in the terrain at the centre
 * (under the checkpoint, built since); measured against the map's raw and
 * filled terrain, every building's ground stands 2.6-3.0 m over it.
 */
const PIT = 3.0

export function build(detail: boolean) {
  const P: Parts = { roof: new Part(), timber: new Part(), wall: new Part(), flat: new Part(), win: new Part(), lamp: new Part() }
  const clipBox = process.env.KONA_CLIP?.split(',').map(Number) // debug: x0,y0,x1,y1 in the model frame
  for (const r0 of DATA) {
    const r = { ...r0, g: r0.g + PIT, gl: r0.gl + PIT }
    if (clipBox) {
      const cx = r.ring.reduce((s, p) => s + p[0], 0) / r.ring.length, cy = r.ring.reduce((s, p) => s + p[1], 0) / r.ring.length
      if (cx < clipBox[0] || cy < clipBox[1] || cx > clipBox[2] || cy > clipBox[3]) continue
    }
    if (r.k === 'hip') pavilion(P, r, detail)
    else if (r.k === 'canopy') canopy(P, r, detail)
    else block(P, r, detail)
  }
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: P.roof, material: finish('koa-roof-shingle', 0x6c625a) },
    { part: P.timber, material: finish('koa-timber', 0x6a5c50) },
    { part: P.wall, material: finish('koa-wall', 0xd2c4ad) },
    { part: P.flat, material: { ...PALETTE.roof, color: 0xb3b2ab } },
    { part: P.win, material: { ...PALETTE.window, color: 0x5b6670 } },
    { part: P.lamp, material: finish('lamp-walkway', 0x8a7d70) },
  ]
  return parts
}

export const replaces = () => [...new Set(DATA.map((r) => r.id))].sort()

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const triangles = used.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Kona International Airport Terminal', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
    bearing: BEARING, elevation: 0, replaces: replaces(),
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = process.env.KONA_OUT ? `${process.env.KONA_OUT}/${file}` : new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

// ---------------------------------------------------------------------------
// Data: every OSM way the model replaces, in the model frame (metres, turned
// to the bearing), with its ground offset g (mean) / gl (lowest) above the
// footprint's lowest ground, and lidar heights above its own ground.
export const DATA: Rec[] = [
  {"id":"way/152232992","g":1.89,"gl":1.77,"k":"hip","open":true,"ring":[[109.09,144.35],[96.53,144.37],[96.51,132.75],[109.06,132.72]],"eave":3.6,"peak":8.0},
  {"id":"way/152232999","g":2.91,"gl":2.85,"k":"hip","open":true,"ring":[[-47.65,2.63],[-60.3,2.6],[-60.27,-9.04],[-47.63,-9.02]],"eave":3.7,"peak":8.1},
  {"id":"way/152233000","g":3.6,"gl":3.39,"k":"hip","open":false,"ring":[[-80.32,-128.16],[-53.48,-128.74],[-53.0,-106.79],[-79.84,-106.21]],"eave":4.2,"peak":8.4},
  {"id":"way/152233001","g":1.93,"gl":1.87,"k":"hip","open":false,"ring":[[136.23,112.9],[136.28,93.5],[155.39,93.55],[155.34,112.95]],"eave":3.9,"peak":12.3},
  {"id":"way/152233004","g":3.06,"gl":2.84,"k":"hip","open":false,"ring":[[-1.68,-40.03],[-1.82,-21.78],[-18.73,-21.91],[-18.58,-40.16]],"eave":3.4,"peak":10.6},
  {"id":"way/152233005","g":3.13,"gl":2.98,"k":"hip","open":true,"ring":[[-47.53,-12.16],[-60.18,-12.18],[-60.15,-23.84],[-47.5,-23.81]],"eave":3.3,"peak":8.0},
  {"id":"way/152233007","g":3.2,"gl":3.08,"k":"hip","open":false,"ring":[[-5.87,-51.56],[-28.11,-51.53],[-28.13,-71.85],[-5.89,-71.87]],"eave":3.8,"peak":12.2},
  {"id":"way/152233008","g":2.39,"gl":2.25,"k":"hip","open":false,"ring":[[10.75,22.22],[10.82,2.65],[28.72,2.71],[28.65,22.28]],"eave":3.2,"peak":7.5},
  {"id":"way/152233009","g":2.64,"gl":2.48,"k":"hip","open":false,"ring":[[37.06,-41.48],[37.02,-24.47],[19.98,-24.5],[20.02,-41.51]],"eave":3.6,"peak":10.5,"part":0},
  {"id":"way/152233009","g":2.64,"gl":2.48,"k":"hip","open":false,"ring":[[37.01,-20.47],[36.98,-3.46],[19.94,-3.49],[19.97,-20.5]],"eave":3.6,"peak":10.5,"part":1},
  {"id":"way/152233009","g":2.64,"gl":2.48,"k":"canopy","ring":[[32.76,-24.47],[32.75,-20.47],[24.23,-20.49],[24.24,-24.49]],"h":3.6,"part":2},
  {"id":"way/152233010","g":1.84,"gl":1.77,"k":"hip","open":true,"ring":[[94.22,131.24],[81.72,131.24],[81.72,119.1],[94.22,119.1]],"eave":3.5,"peak":8.0},
  {"id":"way/152233011","g":2.91,"gl":2.85,"k":"hip","open":true,"ring":[[-60.39,4.9],[-47.75,4.93],[-47.78,16.59],[-60.42,16.56]],"eave":3.9,"peak":8.5},
  {"id":"way/152233013","g":2.14,"gl":2.06,"k":"hip","open":false,"ring":[[123.34,103.48],[106.02,103.51],[105.99,86.78],[123.31,86.75]],"eave":3.4,"peak":10.6},
  {"id":"way/152233014","g":1.79,"gl":1.72,"k":"hip","open":true,"ring":[[81.64,133.27],[93.21,133.25],[93.23,144.63],[81.66,144.65]],"eave":3.7,"peak":8.0},
  {"id":"way/152233015","g":2.23,"gl":2.04,"k":"hip","open":false,"ring":[[125.74,46.85],[125.68,64.09],[109.01,64.02],[109.07,46.79]],"eave":3.7,"peak":10.7,"part":0},
  {"id":"way/152233015","g":2.23,"gl":2.04,"k":"hip","open":false,"ring":[[125.66,68.09],[125.6,85.32],[108.93,85.26],[109.0,68.02]],"eave":3.7,"peak":10.7,"part":1},
  {"id":"way/152233015","g":2.23,"gl":2.04,"k":"canopy","ring":[[121.51,64.07],[121.49,68.07],[113.16,68.04],[113.18,64.04]],"h":3.6,"part":2},
  {"id":"way/152233016","g":3.49,"gl":3.23,"k":"hip","open":false,"ring":[[-46.53,-46.5],[-37.29,-46.49],[-37.3,-37.97],[-46.54,-37.98]],"eave":3.2,"peak":6.3},
  {"id":"way/152233017","g":1.63,"gl":1.48,"k":"hip","open":true,"ring":[[93.14,147.42],[93.09,158.97],[81.87,158.92],[81.92,147.37]],"eave":3.9,"peak":8.6},
  {"id":"way/152233018","g":1.7,"gl":1.43,"k":"hip","open":true,"ring":[[79.85,144.83],[67.2,144.86],[67.18,133.21],[79.83,133.19]],"eave":3.8,"peak":8.5},
  {"id":"way/152233022","g":2.24,"gl":2.06,"k":"canopy","ring":[[78.0,29.63],[95.99,29.57],[95.94,46.94],[87.74,46.97],[77.95,47.0]],"h":3.4,"est":false},
  {"id":"way/152233023","g":3.02,"gl":2.91,"k":"hip","open":true,"ring":[[-45.52,-9.02],[-32.84,-8.99],[-32.87,2.66],[-45.55,2.63]],"eave":3.7,"peak":8.2},
  {"id":"way/152233025","g":3.12,"gl":2.97,"k":"hip","open":false,"ring":[[-7.25,-15.62],[-7.51,-3.92],[-17.08,-4.13],[-16.82,-15.84]],"eave":3.3,"peak":7.9},
  {"id":"way/152233030","g":1.83,"gl":1.66,"k":"hip","open":false,"ring":[[135.27,120.37],[157.27,120.28],[157.36,141.74],[135.36,141.82]],"eave":3.5,"peak":12.2,"part":0},
  {"id":"way/152233030","g":1.83,"gl":1.66,"k":"hip","open":false,"ring":[[168.07,120.23],[190.07,120.15],[190.16,141.6],[168.16,141.69]],"eave":3.5,"peak":12.2,"part":1},
  {"id":"way/152233030","g":1.83,"gl":1.66,"k":"canopy","ring":[[157.29,125.64],[168.09,125.6],[168.14,136.33],[157.34,136.37]],"h":3.6,"part":2},
  {"id":"way/152233031","g":2.38,"gl":2.2,"k":"block","ring":[[38.31,-9.58],[55.96,-9.74],[55.99,7.18],[38.35,7.35]],"h":4.6,"est":true},
  {"id":"way/152233032","g":2.93,"gl":2.84,"k":"hip","open":true,"ring":[[-74.66,-9.08],[-62.01,-9.05],[-62.05,2.61],[-74.69,2.57]],"eave":3.6,"peak":8.3},
  {"id":"way/152233034","g":1.68,"gl":1.53,"k":"block","ring":[[188.61,154.68],[188.8,174.16],[184.25,174.24],[171.39,174.44],[170.15,174.46],[169.96,154.99]],"h":5.2,"est":false},
  {"id":"way/152233035","g":3.61,"gl":3.45,"k":"hip","open":false,"ring":[[-35.14,-105.82],[-35.25,-83.57],[-56.01,-83.67],[-55.9,-105.92]],"eave":4.1,"peak":12.5},
  {"id":"way/152233036","g":2.07,"gl":1.72,"k":"block","ring":[[21.42,22.19],[28.65,22.16],[61.9,22.07],[61.79,55.18],[61.76,62.97],[21.27,63.09]],"h":6.5,"est":true},
  {"id":"way/459900436","g":2.16,"gl":2.03,"k":"hip","open":false,"ring":[[110.08,142.73],[110.14,131.09],[121.56,131.15],[121.51,142.79]],"eave":4.0,"peak":7.9},
  {"id":"way/459901655","g":1.84,"gl":1.63,"k":"hip","open":false,"ring":[[83.01,105.27],[95.69,105.26],[95.7,117.51],[83.02,117.52]],"eave":3.2,"peak":7.9},
  {"id":"way/459901657","g":1.99,"gl":1.85,"k":"hip","open":false,"ring":[[87.47,102.81],[87.31,87.73],[101.83,87.58],[101.99,102.66]],"eave":3.2,"peak":7.7},
  {"id":"way/459902102","g":3.58,"gl":3.54,"k":"block","ring":[[-121.32,-137.44],[-123.81,-139.99],[-129.61,-146.0],[-126.21,-149.29],[-120.38,-154.91],[-118.57,-153.03],[-115.11,-156.37],[-108.65,-149.69]],"h":3.6,"est":false},
  {"id":"way/524869301","g":3.57,"gl":3.24,"k":"hip","open":true,"ring":[[-57.72,-25.63],[-57.63,-36.84],[-46.55,-36.75],[-46.64,-25.54]],"eave":3.5,"peak":7.6},
  {"id":"way/524869303","g":3.27,"gl":3.05,"k":"hip","open":true,"ring":[[-19.87,0.13],[-31.75,0.1],[-31.72,-11.47],[-19.85,-11.45]],"eave":3.6,"peak":7.7},
  {"id":"way/524869313","g":3.81,"gl":3.59,"k":"block","ring":[[-234.52,-217.16],[-196.66,-253.82],[-145.7,-201.31],[-151.73,-195.48],[-161.62,-185.91],[-179.5,-168.58],[-183.56,-164.64]],"h":7.5,"est":true},
  {"id":"way/804778595","g":1.87,"gl":1.34,"k":"block","ring":[[25.48,126.15],[-47.19,52.8],[-38.87,44.57],[-19.01,24.94],[53.66,98.31]],"h":6.5,"est":true},
  {"id":"way/804918720","g":2.94,"gl":2.6,"k":"canopy","ring":[[114.67,-1.33],[72.01,-44.2],[75.95,-48.11],[118.61,-5.23]],"h":3.8,"est":false},
  {"id":"way/804949493","g":3.53,"gl":3.33,"k":"block","ring":[[-83.74,-78.08],[-83.85,-85.38],[-89.18,-85.26],[-89.21,-87.08],[-91.96,-87.01],[-92.08,-93.88],[-92.17,-99.79],[-89.37,-99.86],[-89.45,-104.12],[-71.24,-104.54],[-71.27,-106.4],[-67.21,-106.48],[-66.77,-78.47]],"h":5.2,"est":false},
  {"id":"way/1375095224","g":3.03,"gl":2.97,"k":"canopy","ring":[[-11.29,-47.86],[0.45,-47.66],[0.29,-41.42],[-11.44,-41.61]],"h":3.0,"est":false},
  {"id":"way/1375095225","g":3.11,"gl":3.06,"k":"hip","open":true,"ring":[[-21.11,-40.12],[-20.9,-50.27],[-11.24,-50.07],[-11.45,-39.92]],"eave":3.7,"peak":6.7},
  {"id":"way/1375095228","g":3.4,"gl":2.88,"k":"canopy","ring":[[-62.79,-72.61],[-62.93,-46.48],[-62.52,-39.45],[-65.22,-30.2],[-69.23,-31.92],[-66.15,-42.01],[-66.23,-46.15],[-66.73,-72.55]],"h":3.6,"est":true},
  {"id":"way/1375095231","g":3.5,"gl":3.4,"k":"canopy","ring":[[-129.72,-134.3],[-123.81,-139.99],[-121.32,-137.44],[-113.97,-129.84],[-119.87,-124.14]],"h":3.6,"est":true},
  {"id":"way/1375095232","g":3.4,"gl":3.32,"k":"canopy","ring":[[-143.78,-134.2],[-104.56,-93.72],[-109.67,-88.78],[-148.9,-129.26]],"h":3.6,"est":true},
  {"id":"way/1375095233","g":3.74,"gl":3.56,"k":"block","ring":[[-153.98,-178.01],[-161.62,-185.91],[-151.73,-195.48],[-116.31,-158.84],[-120.38,-154.91],[-126.21,-149.29],[-133.96,-157.31]],"h":5.5,"est":true},
  {"id":"way/1375095242","g":3.47,"gl":3.26,"k":"canopy","ring":[[-35.22,-90.36],[-27.99,-90.37],[-28.06,-76.29],[-28.09,-71.85],[-28.13,-65.37],[-35.36,-65.36],[-35.31,-74.15],[-35.26,-83.69]],"h":3.2,"est":false},
  {"id":"way/1375095255","g":1.59,"gl":1.46,"k":"canopy","ring":[[184.25,174.24],[184.28,177.36],[171.42,177.57],[171.39,174.44]],"h":4.4,"est":false},
  {"id":"way/1375095256","g":1.76,"gl":1.74,"k":"canopy","ring":[[190.05,129.8],[202.1,129.74],[202.09,135.27],[190.05,135.32]],"h":3.2,"est":false},
  {"id":"way/1375095257","g":1.74,"gl":1.67,"k":"canopy","ring":[[187.33,141.59],[187.32,149.05],[169.47,149.13],[169.48,141.68]],"h":3.2,"est":false},
  {"id":"way/1375095258","g":1.73,"gl":1.56,"k":"canopy","ring":[[154.49,141.74],[154.48,149.15],[138.83,149.21],[138.85,141.81]],"h":3.5,"est":false},
  {"id":"way/1375095260","g":1.83,"gl":1.8,"k":"canopy","ring":[[93.2,134.98],[96.58,134.98],[96.54,143.11],[93.16,143.11]],"h":3.5,"est":false},
  {"id":"way/1375095261","g":1.82,"gl":1.77,"k":"canopy","ring":[[81.73,131.24],[91.66,131.22],[91.65,133.26],[81.72,133.27]],"h":3.5,"est":false},
  {"id":"way/1375095262","g":1.81,"gl":1.71,"k":"canopy","ring":[[105.95,144.35],[105.94,147.43],[96.53,147.45],[96.53,144.37]],"h":3.3,"est":false},
  {"id":"way/1375095263","g":1.64,"gl":1.58,"k":"canopy","ring":[[93.13,148.79],[95.17,148.79],[95.13,157.28],[93.1,157.29]],"h":4.0,"est":false},
  {"id":"way/1375095264","g":1.72,"gl":1.69,"k":"canopy","ring":[[93.15,144.63],[93.14,147.42],[83.39,147.44],[83.39,144.65]],"h":4.0,"est":false},
  {"id":"way/1375095265","g":1.75,"gl":1.72,"k":"canopy","ring":[[79.82,134.18],[81.72,134.16],[81.68,143.43],[79.78,143.43]],"h":3.9,"est":false},
  {"id":"way/1375095269","g":1.48,"gl":1.35,"k":"block","ring":[[37.18,116.19],[53.13,100.54],[57.87,105.38],[41.92,121.01]],"h":3.5,"est":false},
  {"id":"way/1375095270","g":1.34,"gl":1.26,"k":"block","ring":[[27.55,126.24],[34.36,119.33],[38.93,123.82],[32.12,130.73]],"h":6.0,"est":false},
  {"id":"way/1375095271","g":1.19,"gl":0.9,"k":"canopy","ring":[[86.32,177.13],[50.44,140.29],[50.86,133.87],[55.63,129.39],[52.99,126.59],[63.47,116.69],[68.18,121.67],[53.5,135.5],[53.47,136.9],[53.45,138.52],[70.29,155.41],[87.94,173.12],[89.45,172.99],[91.5,172.81],[103.17,160.39],[108.49,165.39],[98.64,175.9],[95.94,173.37],[92.21,177.35]],"h":3.6,"est":true},
  {"id":"way/1375095289","g":2.2,"gl":2.08,"k":"canopy","ring":[[77.95,47.0],[70.72,47.01],[70.77,29.64],[78.0,29.63]],"h":3.4,"est":false},
  {"id":"way/1375095292","g":2.32,"gl":2.21,"k":"canopy","ring":[[6.43,6.55],[10.82,6.53],[10.75,22.22],[13.77,22.22],[13.77,24.28],[6.38,24.31]],"h":4.0,"est":true},
  {"id":"way/1375095293","g":2.71,"gl":2.56,"k":"canopy","ring":[[17.39,-3.7],[17.42,-21.86],[8.15,-21.83],[8.16,-24.91],[17.04,-24.96],[17.07,-41.38],[20.02,-41.4],[19.94,-3.49],[19.91,0.42],[12.38,0.45],[12.39,-3.68]],"h":3.5,"est":false},
  {"id":"way/1375095294","g":2.71,"gl":2.61,"k":"block","ring":[[8.15,-21.83],[17.42,-21.86],[17.39,-3.7],[12.39,-3.68],[8.11,-3.66],[8.13,-11.47]],"h":6.1,"est":false},
  {"id":"way/1375095295","g":2.78,"gl":2.61,"k":"hip","open":false,"ring":[[8.19,2.14],[-5.58,2.19],[-5.63,-11.42],[8.13,-11.48]],"eave":3.2,"peak":8.0},
  {"id":"way/1375095296","g":2.81,"gl":2.76,"k":"hip","open":false,"ring":[[17.04,-24.85],[0.12,-24.88],[0.15,-41.42],[17.07,-41.38]],"eave":3.8,"peak":10.3},
  {"id":"way/1375095297","g":2.21,"gl":2.08,"k":"canopy","ring":[[55.99,7.18],[56.02,14.23],[38.36,14.38],[38.35,7.35]],"h":3.6,"est":true},
  {"id":"way/1375095298","g":2.92,"gl":2.88,"k":"canopy","ring":[[-47.63,-7.79],[-45.46,-7.77],[-45.53,1.04],[-47.72,1.03]],"h":3.6,"est":false},
  {"id":"way/1375095299","g":2.87,"gl":2.83,"k":"canopy","ring":[[-62.03,-8.01],[-60.22,-8.0],[-60.3,2.6],[-49.4,2.63],[-49.43,4.93],[-60.33,4.91],[-62.14,4.91],[-62.12,2.6]],"h":3.7,"est":false},
  {"id":"way/1375095300","g":2.96,"gl":2.95,"k":"canopy","ring":[[-60.2,-9.04],[-60.17,-12.18],[-47.6,-12.17],[-47.64,-9.02]],"h":3.5,"est":false},
  {"id":"way/1375095301","g":3.19,"gl":2.95,"k":"canopy","ring":[[-37.35,-37.96],[-37.28,-46.5],[-35.47,-46.5],[-30.24,-46.49],[-30.34,-34.3],[-42.18,-34.32],[-42.2,-31.25],[-42.25,-25.76],[-42.35,-12.8],[-36.06,-12.79],[-36.06,-14.95],[-31.83,-14.95],[-22.74,-14.94],[-22.59,-34.33],[-28.24,-34.33],[-28.12,-48.69],[-28.11,-51.56],[-20.95,-51.53],[-20.87,-50.22],[-20.91,-48.7],[-21.12,-40.12],[-21.05,-38.04],[-18.6,-38.04],[-18.72,-21.91],[-18.81,-11.46],[-19.85,-11.45],[-31.65,-11.47],[-32.83,-11.47],[-32.84,-8.99],[-45.44,-9.01],[-46.78,-9.01],[-46.64,-25.61],[-46.55,-36.76],[-46.54,-37.98]],"h":3.5,"est":false},
  {"id":"way/1375095302","g":3.54,"gl":3.48,"k":"canopy","ring":[[-58.84,-74.13],[-58.77,-83.7],[-56.0,-83.67],[-52.6,-83.67],[-52.68,-74.13]],"h":3.3,"est":false},
  {"id":"way/1375095303","g":2.52,"gl":2.21,"k":"canopy","ring":[[-86.6,-13.75],[-88.48,-15.83],[-77.29,-26.08],[-73.17,-21.58],[-87.92,-8.08],[-88.07,-5.75],[-88.22,-3.54],[-72.26,12.44],[-54.26,30.46],[-52.86,30.45],[-51.17,30.42],[-38.73,17.89],[-35.79,20.81],[-33.66,22.92],[-44.42,33.74],[-46.67,31.5],[-49.46,34.3],[-55.07,34.62],[-92.52,-1.56],[-91.39,-9.38]],"h":3.6,"est":true},
  {"id":"way/1375095304","g":3.51,"gl":3.34,"k":"block","ring":[[-62.93,-46.48],[-62.79,-72.61],[-62.77,-74.12],[-58.84,-74.13],[-52.68,-74.13],[-35.31,-74.15],[-35.36,-65.36],[-35.46,-48.68],[-35.47,-46.5],[-37.28,-46.5],[-46.46,-46.49]],"h":4.6,"est":true},
  {"id":"way/1375095305","g":2.38,"gl":2.21,"k":"block","ring":[[-11.51,24.36],[-11.5,21.09],[-11.45,5.69],[6.44,5.63],[6.43,6.55],[6.38,24.31]],"h":4.6,"est":true},
  {"id":"way/1375095310","g":3.58,"gl":3.5,"k":"canopy","ring":[[-56.0,-86.35],[-62.9,-86.36],[-62.76,-102.12],[-55.91,-102.11]],"h":3.7,"est":false},
  {"id":"way/1375095311","g":3.6,"gl":3.43,"k":"canopy","ring":[[-51.15,-105.81],[-51.05,-117.28],[-44.53,-117.25],[-44.62,-105.81]],"h":3.3,"est":false},
  {"id":"way/1375095312","g":1.92,"gl":1.71,"k":"canopy","ring":[[79.31,72.21],[79.29,77.29],[59.73,77.35],[59.75,72.27],[61.72,72.27]],"h":4.0,"est":false},
  {"id":"way/1375095313","g":2.28,"gl":2.2,"k":"canopy","ring":[[83.6,68.46],[83.65,55.11],[87.7,55.1],[87.68,64.05],[104.57,64.0],[104.63,46.92],[109.08,46.91],[108.93,85.26],[105.42,85.27],[105.48,68.41],[88.35,68.47]],"h":4.1,"est":false},
  {"id":"way/1375095314","g":2.24,"gl":2.06,"k":"hip","open":false,"ring":[[88.23,68.46],[105.48,68.41],[105.54,85.27],[88.29,85.33]],"eave":3.6,"peak":10.6},
  {"id":"way/1375095315","g":2.3,"gl":2.25,"k":"hip","open":false,"ring":[[104.63,46.92],[104.59,64.1],[87.68,64.05],[87.72,46.87]],"eave":3.7,"peak":10.3},
  {"id":"way/1375095316","g":2.15,"gl":1.85,"k":"block","ring":[[79.31,72.21],[61.72,72.27],[61.76,62.97],[61.79,55.18],[83.65,55.11],[83.6,68.46],[83.6,72.2]],"h":5.0,"est":true},
  {"id":"way/1375095317","g":1.67,"gl":1.51,"k":"block","ring":[[59.73,77.35],[79.29,77.29],[79.22,96.01],[71.76,96.04],[59.67,96.08]],"h":4.6,"est":true},
  {"id":"relation/18948513","g":2.04,"gl":1.77,"k":"canopy","ring":[[94.22,119.1],[83.01,119.13],[83.02,117.53],[95.65,117.48],[95.69,105.26],[95.69,103.53],[106.02,103.51],[121.99,103.46],[121.98,105.76],[125.52,105.75],[125.6,85.21],[125.69,59.26],[133.55,59.24],[133.42,96.82],[136.28,96.8],[136.24,112.9],[155.35,112.83],[174.47,112.77],[174.44,120.26],[135.4,120.37],[131.14,120.39],[131.14,122.39],[126.32,122.4],[126.33,118.61],[125.14,118.62],[125.08,131.14],[121.56,131.15],[110.14,131.18],[94.18,131.24]],"h":3.4,"est":false,"hole":[[99.28,120.3],[97.25,120.31],[97.21,127.83],[111.27,127.81],[115.04,127.8],[120.7,127.8],[120.77,113.3],[118.49,113.3],[118.52,108.05],[99.34,108.08],[99.3,116.18]]},
]

if (import.meta.main) {
  if (process.argv.includes('--replaces')) console.log(JSON.stringify(replaces()))
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
