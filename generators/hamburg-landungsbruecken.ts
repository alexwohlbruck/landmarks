/**
 * St. Pauli-Landungsbrücken, the reception building (Abfertigungsgebäude,
 * Raabe & Wöhlecke, 1907-1909, tuff stone): original procedural geometry,
 * CC0-1.0.
 * bun generators/hamburg-landungsbruecken.ts
 * Writes models/hamburg-landungsbruecken.glb (Low) and
 * models/hamburg-landungsbruecken.detail.glb (High: the bays set back in the
 * wall, white window frames with glazing bars, paired columns, every fin of
 * the bronze facade, the iron railing's bars, clock figures).
 *
 * Model frame: x east, y north, z up, metres, bearing 0. The building's
 * street (north) wall runs due east-west; its river (south) wall closes
 * in towards the west at about 5 degrees, so the building is 26 m deep at
 * the east end and 11 m at the west end. Origin = the OSM outline's
 * centroid, 9.968709 E, 53.545637 N.
 *
 * Only the stone building is modelled. The floating pontoons and the
 * covered bridges from them to the building (OSM way/430783808,
 * 430783810, 430783812, 430783814, 430783818, building=bridge) are not
 * part of it and are left to the map: they float on the river, apart from
 * the building, and meet it only at the arch portals.
 *
 * Ground. Mapterhorn smooths the quay into the river here: across the
 * footprint it falls from about 4.3 m (north wall, street) to about 1 m
 * (south wall, river promenade), where the real street and promenade are
 * nearly level (LGV LoD2 puts every building of the complex on ground at
 * 5-6 m DHHN2016). The map stands the model on the lowest point, so the
 * street is written LIFT = 3 m above y = 0 and every wall runs down to
 * y = 0: up to 3 m of plain base shows on the river side (where the real
 * quay wall drops to the pontoons), and the street side sinks up to about
 * 1.3 m into the map's slope, so the street's doors and
 * portals stand on a sill 0.9 m up, where the map draws the pavement, and
 * the passages' floors rise to it. Catalog elevation stays 0. terrain.ts check: ok, ok.
 *
 * What makes it the Landungsbrücken, and how each is drawn
 * 1. The long (205 m) low tuff hall with its roof terrace and iron railing.
 *    One stone throughout: its ledges are the same tuff, so no pale string
 *    courses are drawn, and nothing crosses an opening (checked: only
 *    glazing bars and frames lie in front of glass).
 *    River front, five bays to a wing: the outer wings with square-headed
 *    windows in two rows, the inner wings round-headed, three lights to a
 *    bay, paired columns between.
 *    Street front: the inner wings in round-headed bays, window and shop
 *    door in turn; the outer wings with a stair arch between two smaller
 *    ones; a dark plinth; a raised parapet over the middle.
 * 2. The bridge portals under the two domes and the two end blocks: wide
 *    flat arches on the river, round ones on the street, open right through
 *    the building. The wall round them is plain stone, no pale surround.
 * 3. The two gateways between tall pylons: a flat arch with set-back
 *    glazing under a copper-edged segmental gable; on the street a round
 *    arch and a copper barrel gable between two copper-roofed stair houses.
 * 4. The two domes: a foot, a ring of small lights, a ledge, a leaning
 *    storey with its lights in threes, a green copper dome without finial.
 * 5. The clock tower (Pegelturm) at the north-east corner: a leaning square
 *    shaft on a battered foot, an oval window between columns, three louvre
 *    openings, the tide gauge, white-faced clocks under a white band, corner
 *    knobs, a lantern and a pointed copper cap.
 * 6. The west block with its flared copper skirt, box dormers, hip and
 *    corner turret; the east block with its brown metal roof and four-arch
 *    front, and the glazed restaurant hall beside it.
 * 7. The modern infill between the domes: a dark bronze curtain wall of
 *    three glazed floors behind upright fins, the top leaning back, and a
 *    set-back storey.
 *
 * Sources
 * - OSM way/809288741 (outline, "Abfertigungsgebäude Landungsbrücken") and
 *   its building:part ways (listed in the catalog's replaces), (c)
 *   OpenStreetMap contributors, ODbL: every plan line, the domes' and the
 *   tower's places and sizes.
 * - LGV Hamburg 2024 true orthophoto (DOP, 20 cm), Freie und Hansestadt
 *   Hamburg, LGV, Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0):
 *   the plan of the end blocks' roofs, the tower's square, roof colours.
 * - LGV Hamburg LoD2-DE building heights (measuredHeight only, same
 *   licence): the terrace walls about 9 m (8.15 m and 9 m over ground), the
 *   modern block 13.8 m, the east part 26 m (the tower, truncated).
 * - Published: 205 m long, tuff, 1907-1909, Raabe & Wöhlecke, sculpture by
 *   Arthur Bock, the tide gauge halfway up the tower's river face
 *   (https://de.wikipedia.org/wiki/St._Pauli-Landungsbrücken).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg, Blick von Steinwerder auf die St. Pauli-Landungsbrücken",
 *     Thoroe, CC BY-SA 3.0 de (the river front, 2024; heights measured on it)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Blick_von_Steinwerder_auf_die_St._Pauli-Landungsbrücken.jpg
 *   "Hamburg 20260815 St. Pauli-Landungsbrücken 02", NutzerAusBerlin, CC0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_St._Pauli-Landungsbrücken_02.jpg
 *   "Landungsbrücken (Hamburg-St. Pauli).1.phb.ajb", .2, .3 and
 *     ".Pegelturm.phb.ajb", Ajepbah, CC BY-SA 3.0 de (aerials, 2013)
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken_(Hamburg-St._Pauli).1.phb.ajb.jpg
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken_(Hamburg-St._Pauli).2.phb.ajb.jpg
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken_(Hamburg-St._Pauli).3.phb.ajb.jpg
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken_(Hamburg-St._Pauli).Pegelturm.phb.ajb.jpg
 *   "Landungsbrücken building Hamburg" (and 2, 3), Steven Lek, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken_building_Hamburg.jpg
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken_building_Hamburg_3.jpg
 *   "Hamburg Landungsbruecken", Ad Meskens, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Landungsbruecken.jpg
 *   "Hamburg, Blick von der Elbphilharmonie zu den St. Pauli
 *     Landungsbrücken", Dguendel, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Blick_von_der_Elbphilharmonie_zu_den_St._Pauli_Landungsbrücken.jpg
 *   "Hh-bruecke4", Staro1 at German Wikipedia, CC BY-SA 3.0 (the street side
 *     of the east dome and the bays beside it, close up)
 *     https://commons.wikimedia.org/wiki/File:Hh-bruecke4.jpg
 *   "Парковка перед дебаркадерами Санкт-Паули (St. Pauli Landing Stages) -
 *     panoramio", tiger rus, CC BY 3.0 (the street front from the gateway to
 *     the infill)
 *   "Blick auf das Gebäude der Landungsbrücken", Klaus Bärwinkel, CC BY 3.0
 *     (the tower, the east front, the street side of the east block)
 *   "Bei den St. Pauli-Landungsbrücken (Hamburg-St. Pauli).29986.29987.ajb",
 *     Ajepbah, CC BY-SA 3.0 de (the west block's turret, roof and west front)
 *   "Hamburg, Ehemaliges Abfertigungsgebäude der Landungsbrücken 01-11",
 *     Anastasiya Lvova, CC BY-SA 4.0 (columns, colonettes, the tuff's colour)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Ehemaliges_Abfertigungsgebäude_der_Landungsbrücken_07.jpg
 *   "Landungsbrücken-HH-bei-Nacht", Juicebable, CC BY-SA 4.0 (night)
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken-HH-bei-Nacht.jpg
 *
 * Measured / published / estimated
 * - From OSM: the outline, the end blocks, the drums (radius 6 m), the
 *   infill and its set-back storey, the stair houses, the tower's place.
 * - From the orthophoto: the roofs of the end blocks and the restaurant
 *   hall, the tower's square.
 * - Measured on the full-size Steinwerder photo (0.052 m a pixel, fixed on
 *   the two gateways' axes in OSM; it puts the domes, the west block and the
 *   east corner within 1 m of OSM), heights counted from the promenade: the
 *   terrace's ledge 7.9 m and railing 9 m, window rows 1.6-3.6 and
 *   4.85-6.4 m, every river bay's place and width, the portals' arches (9.7
 *   and 5.2 m wide, crowns 6.7 and 6.0 m), pylons 13.3 m, gables 10.2 m, the
 *   dome blocks' parapet 9.15 m, drum ledge 12.4 m, dome tops 18.3 m, the
 *   infill's bands (glass 1.4-3.2, 4.5-6.4, 7.7-9 m, top 10.5 m), eaves
 *   11.4 m, east roof 16.6 m, west roof 18.6 m. The dome blocks come out
 *   13 m wide, a little wider than OSM's 11-12 m; the photo is followed.
 *   The tower's heights (clock 24 m, tip 35.6 m) as before, from the same
 *   photo; no published height was found.
 * - Estimated from photos taken at an angle: the street front's arch sizes
 *   and bay spacing, the west block's west front, the tower's openings.
 * - Inferred: the street front of the western outer wing repeats the
 *   eastern one (no close photo of it); the west block's street windows.
 * - Not modelled: reliefs and lettering, the gauge's digits, banners in the
 *   gateways, the ramps and stairs inside the portals. The seated figures on
 *   the street piers and the bearded head by the east block are plain masses.
 * - Night: windows and the gateways' glazing glow. The night photo shows the
 *   building mostly dark, so no floodlight is set.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** Height of the street above the model's base; walls run down to y = 0. */
const LIFT = 3
const Z = (z: number) => (z <= 0 ? 0 : z + LIFT)
type XY = [number, number]

// ===== Plan (OSM way/809288741, local metres) ===============================
const NY = 9.3                                   // the street wall
const SY = (x: number) => -0.91 - 0.0865 * (x + 100.5) // the river wall
const TERR = 8.0, RAIL = 9.0                      // terrace, top of its railing
const WB = { x0: -116.6, x1: -100.0, y0: -1.3, y1: 10.7 } // west block
const EX0 = 75.0, EX1 = 83.7                       // east block (south = SY)
const TW = { x: 87.5, y: 5.8, h: 3.6 }            // the clock tower
const DOMES = [{ x: -36.5, y: 1.55, x0: -42.9, x1: -29.8 }, { x: 12.85, y: 1.4, x0: 6.2, x1: 18.8 }]
/** The gateways: axis on the river front, axis on the street front (OSM). */
const PORTALS = [{ s: -71.6, n: -70.95 }, { s: 46.8, n: 48.55 }]
const PYL = 5.9                                    // pylon centres from the gateway's axis

type XZ = [number, number]
/** An opening in a wall: foot from a to b at z0, its head as points from a to b. */
type Opening = { a: number; b: number; z0: number; top: XZ[]; dep: number; back?: Part }

function build(detail: boolean) {
  const tuff = new Part()   // walls, ledges, columns, the tower
  const trim = new Part()   // white window frames, dials, the tower's white band
  const cop = new Part()    // green copper
  const brown = new Part()  // brown metal roofs, the terrace's paving
  const win = new Part()    // glazing
  const dark = new Part()   // bronze facade, iron railings, the street plinth, deep shade

  /** A planar polygon in street heights, wound to face `out`. Fan from the first point. */
  function poly(part: Part, pts: V3[], out: V3, lift = true) {
    const q = pts.map(([x, y, z]): V3 => [x, y, lift ? Z(z) : z])
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) q.reverse()
    for (let i = 1; i < q.length - 1; i++) part.tri(q[0], q[i], q[i + 1])
  }
  /** A flat polygon (any simple shape) at height z, ear-clipped. */
  function cap(part: Part, ring: XY[], z: number, up = true) {
    let pts = ring.map((p, i) => i)
    const area = ring.reduce((s, a, i) => { const b = ring[(i + 1) % ring.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
    if (area < 0) pts.reverse()
    const P = (i: number) => ring[i]
    const crossz = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    const inside = (p: XY, a: XY, b: XY, c: XY) => crossz(a, b, p) > 1e-9 && crossz(b, c, p) > 1e-9 && crossz(c, a, p) > 1e-9
    let guard = 0
    while (pts.length > 3 && guard++ < 10000) {
      for (let k = 0; k < pts.length; k++) {
        const ia = pts[(k + pts.length - 1) % pts.length], ib = pts[k], ic = pts[(k + 1) % pts.length]
        const a = P(ia), b = P(ib), c = P(ic)
        if (crossz(a, b, c) <= 1e-9) continue
        if (pts.some((j) => j !== ia && j !== ib && j !== ic && inside(P(j), a, b, c))) continue
        poly(part, [[a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z]], [0, 0, up ? 1 : -1])
        pts.splice(k, 1)
        break
      }
    }
    if (pts.length === 3) poly(part, pts.map((i) => [P(i)[0], P(i)[1], z] as V3), [0, 0, up ? 1 : -1])
  }
  /** Vertical walls round a ring (any winding) from z0 to z1. */
  function walls(part: Part, ring: XY[], z0: number, z1: number) {
    const area = ring.reduce((s, a, i) => { const b = ring[(i + 1) % ring.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
    const r = area < 0 ? [...ring].reverse() : ring
    r.forEach((a, i) => {
      const b = r[(i + 1) % r.length]
      poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
    })
  }
  function prism(part: Part, ring: XY[], z0: number, z1: number, roofPart = part) {
    walls(part, ring, z0, z1)
    cap(roofPart, ring, z1, true)
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
    prism(part, rect(x0, x1, y0, y1), z0, z1)
  }
  /** A hipped roof over a rectangle: eaves at z0, ridge at z1, ridge along the longer side. */
  function hip(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, flat = 0) {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, d = y1 - y0
    const inset = Math.min(w, d) / 2 - flat
    const r0: XY = [x0 + inset, y0 + inset], r1: XY = [x1 - inset, y1 - inset]
    const tx0 = w >= d ? r0[0] : cx - flat, tx1 = w >= d ? r1[0] : cx + flat
    const ty0 = w >= d ? cy - flat : r0[1], ty1 = w >= d ? cy + flat : r1[1]
    poly(part, [[x0, y0, z0], [x1, y0, z0], [tx1, ty0, z1], [tx0, ty0, z1]], [0, -1, 1])
    poly(part, [[x1, y1, z0], [x0, y1, z0], [tx0, ty1, z1], [tx1, ty1, z1]], [0, 1, 1])
    poly(part, [[x0, y1, z0], [x0, y0, z0], [tx0, ty0, z1], [tx0, ty1, z1]], [-1, 0, 1])
    poly(part, [[x1, y0, z0], [x1, y1, z0], [tx1, ty1, z1], [tx1, ty0, z1]], [1, 0, 1])
    if (tx1 - tx0 > 0.01 && ty1 - ty0 > 0.01) poly(part, [[tx0, ty0, z1], [tx1, ty0, z1], [tx1, ty1, z1], [tx0, ty1, z1]], [0, 0, 1])
    poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }
  /** A ring of n corners round (x, y), counter-clockwise from above. */
  const ringAt = (x: number, y: number, r: number, z: number, n: number): V3[] =>
    Array.from({ length: n }, (_, i) => {
      const a = (i + 0.5) * 2 * Math.PI / n
      return [x + r * Math.cos(a), y + r * Math.sin(a), Z(z)] as V3
    })
  /** A solid of revolution as [radius, height] steps, closed on top. */
  function turned(part: Part, x: number, y: number, steps: [number, number][], n: number, smooth = false) {
    const rings = steps.map(([r, z]) => ringAt(x, y, r, z, n))
    if (!smooth) part.loft(rings)
    else {
      // Smooth shading on domes: normals from the profile's slope.
      for (let k = 0; k < rings.length - 1; k++) {
        const nr = (s: number) => {
          const a = steps[Math.max(0, s - 1)], b = steps[Math.min(steps.length - 1, s + 1)]
          return [b[1] - a[1], a[0] - b[0]] as [number, number] // (dr, dz) rotated: outward
        }
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n
          const ang = (m: number) => (m + 0.5) * 2 * Math.PI / n
          const N = (m: number, s: number): V3 => { const [a, b] = nr(s); const l = Math.hypot(a, b) || 1; return [Math.cos(ang(m)) * a / l, Math.sin(ang(m)) * a / l, b / l] }
          const b0 = rings[k][i], b1 = rings[k][j], t0 = rings[k + 1][i], t1 = rings[k + 1][j]
          part.tri(b0, b1, t1, [0, 0], [0, 0], [0, 0], [N(i, k), N(j, k), N(j, k + 1)])
          if (steps[k + 1][0] > 0.02) part.tri(b0, t1, t0, [0, 0], [0, 0], [0, 0], [N(i, k), N(j, k + 1), N(i, k + 1)])
        }
      }
    }
    const [r, z] = steps[steps.length - 1]
    if (r > 0.04) part.cap(ringAt(x, y, r, z, n), true)
  }

  /**
   * A wall's own frame from a to b, outward to the right of a->b:
   * s runs along it from a, z up, d out of the wall.
   */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, z: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, z]
    const N: V3 = [o[0], o[1], 0]
    /** s along the wall for a world x (or y, for a wall running north-south). */
    const at = (v: number) => Math.abs(t[0]) > 0.5 ? (v - a[0]) / t[0] : (v - a[1]) / t[1]
    const panel = (part: Part, s: number, w: number, z0: number, z1: number, d = 0.06) =>
      poly(part, [P(s - w / 2, z0, d), P(s + w / 2, z0, d), P(s + w / 2, z1, d), P(s - w / 2, z1, d)], N)
    /** The edges of a panel, back to the wall: b(ottom), t(op), l(eft), r(ight). */
    const edges = (part: Part, s: number, w: number, z0: number, z1: number, d: number, which: string) => {
      const a = s - w / 2, b = s + w / 2
      if (which.includes('l')) poly(part, [P(a, z0, 0), P(a, z0, d), P(a, z1, d), P(a, z1, 0)], [-t[0], -t[1], 0])
      if (which.includes('r')) poly(part, [P(b, z0, 0), P(b, z0, d), P(b, z1, d), P(b, z1, 0)], [t[0], t[1], 0])
      if (which.includes('t')) poly(part, [P(a, z1, 0), P(b, z1, 0), P(b, z1, d), P(a, z1, d)], [0, 0, 1])
      if (which.includes('b')) poly(part, [P(a, z0, 0), P(b, z0, 0), P(b, z0, d), P(a, z0, d)], [0, 0, -1])
    }
    /** A round-headed opening: jambs to `spring`, then a semicircle of radius w/2. */
    const arch = (part: Part, s: number, w: number, z0: number, spring: number, d = 0.06, n = detail ? 10 : 6) => {
      const r = w / 2, pts: V3[] = [P(s - r, z0, d), P(s + r, z0, d)]
      for (let i = 0; i <= n; i++) pts.push(P(s + r * Math.cos(Math.PI * i / n), spring + r * Math.sin(Math.PI * i / n), d))
      poly(part, pts, N)
    }
    /** A stone ring round an arch (voussoirs), between radii r0 and r1. */
    const archRing = (part: Part, s: number, r0: number, r1: number, spring: number, d = 0.12, n = 10) => {
      for (let i = 0; i < n; i++) {
        const a0 = Math.PI * i / n, a1 = Math.PI * (i + 1) / n
        poly(part, [
          P(s + r0 * Math.cos(a0), spring + r0 * Math.sin(a0), d), P(s + r1 * Math.cos(a0), spring + r1 * Math.sin(a0), d),
          P(s + r1 * Math.cos(a1), spring + r1 * Math.sin(a1), d), P(s + r0 * Math.cos(a1), spring + r0 * Math.sin(a1), d),
        ], N)
      }
    }
    const disc = (part: Part, s: number, z: number, r: number, d = 0.06, n = 14) =>
      poly(part, Array.from({ length: n }, (_, i) => P(s + r * Math.cos(2 * Math.PI * i / n), z + r * Math.sin(2 * Math.PI * i / n), d)), N)
    /** A slab standing proud of the wall (a pier, a band), with its sides and top. */
    const slab = (part: Part, s0: number, s1: number, z0: number, z1: number, d: number) => {
      poly(part, [P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d)], N)
      poly(part, [P(s0, z1, 0), P(s1, z1, 0), P(s1, z1, d), P(s0, z1, d)], [0, 0, 1])
      poly(part, [P(s0, z0, 0), P(s0, z0, d), P(s0, z1, d), P(s0, z1, 0)], [-t[0], -t[1], 0])
      poly(part, [P(s1, z0, 0), P(s1, z1, 0), P(s1, z1, d), P(s1, z0, d)], [t[0], t[1], 0])
      if (z0 > 0.01) poly(part, [P(s0, z0, 0), P(s1, z0, 0), P(s1, z0, d), P(s0, z0, d)], [0, 0, -1])
    }
    return { L, P, N, at, panel, edges, arch, archRing, disc, slab }
  }
  type Face = ReturnType<typeof face>

  /** An arch's head: a (half) ellipse of half width h and rise r over `spring`. */
  const head = (c: number, h: number, spring: number, r: number, n = detail ? 12 : 6): XZ[] =>
    Array.from({ length: n + 1 }, (_, i) => [c - h * Math.cos(Math.PI * i / n), spring + r * Math.sin(Math.PI * i / n)] as XZ)
  const arched = (c: number, h: number, z0: number, spring: number, r: number, dep: number, back?: Part, n?: number): Opening =>
    ({ a: c - h, b: c + h, z0, top: head(c, h, spring, r, n), dep, back })
  const square = (c: number, h: number, z0: number, z1: number, dep: number, back?: Part): Opening =>
    ({ a: c - h, b: c + h, z0, top: [[c - h, z1], [c + h, z1]], dep, back })
  /** The wall of face f from s0 to s1, really cut open at each opening, with reveals and a back. */
  function wall(f: Face, s0: number, s1: number, zb: number, zt: number, all: Opening[], part = tuff) {
    const ops = all.filter((o) => o.dep || !o.back)
    const q = (a: number, b: number, z0: number, z1: number) => { if (b - a > 0.005 && z1 - z0 > 0.005) f.panel(part, (a + b) / 2, b - a, z0, z1, 0) }
    let s = s0
    for (const o of [...ops].sort((m, n) => m.a - n.a)) {
      q(s, o.a, zb, zt)
      if (o.z0 > 0.03 || zb < o.z0) q(o.a, o.b, zb, o.z0)
      for (let i = 0; i < o.top.length - 1; i++) {
        const [a, za] = o.top[i], [b, zb2] = o.top[i + 1]
        if (b - a > 0.001) poly(part, [f.P(a, za), f.P(b, zb2), f.P(b, zt), f.P(a, zt)], f.N)
      }
      s = o.b
      if (!o.dep) continue
      const pts: XZ[] = [[o.a, o.z0], ...o.top.filter(([x, z], i) => !(i === 0 && z - o.z0 < 0.01) && !(i === o.top.length - 1 && z - o.z0 < 0.01)), [o.b, o.z0]]
      for (let i = 0; i < pts.length; i++) {
        const [a, za] = pts[i], [b, zb2] = pts[(i + 1) % pts.length]
        if (Math.hypot(a - b, za - zb2) < 0.01) continue
        // The reveal faces the opening's middle.
        const nx = zb2 - za, nz = a - b, t = [f.P(1, 0)[0] - f.P(0, 0)[0], f.P(1, 0)[1] - f.P(0, 0)[1]]
        poly(part, [f.P(a, za), f.P(b, zb2), f.P(b, zb2, -o.dep), f.P(a, za, -o.dep)], [t[0] * nx, t[1] * nx, nz])
      }
      if (o.back) poly(o.back, [f.P(o.a, o.z0, -o.dep), f.P(o.b, o.z0, -o.dep), ...[...o.top].reverse().map(([x, z]) => f.P(x, z, -o.dep))], f.N)
    }
    q(s, s1, zb, zt)
  }
  /** A passage through the building between an opening on face f and one on face g behind it. */
  function passage(f: Face, o: Opening, g: Face, r: Opening) {
    const A = [[o.a, o.z0] as XZ, ...o.top, [o.b, o.z0] as XZ].map(([x, z]) => f.P(x, z))
    const B = [[r.a, r.z0] as XZ, ...r.top, [r.b, r.z0] as XZ].map(([x, z]) => g.P(x, z)).reverse()
    const mid = (Q: V3[]): V3 => [(Q[0][0] + Q[Q.length - 1][0]) / 2, Q[0][1], 2.4]
    const ca = mid(A), cb = mid(B)
    for (let i = 0; i < A.length - 1; i++) {
      if (Math.hypot(A[i][0] - A[i + 1][0], A[i][2] - A[i + 1][2]) < 0.01) continue
      for (const t of [[A[i], A[i + 1], B[i + 1]], [A[i], B[i + 1], B[i]]] as V3[][]) {
        const c = t.reduce((m, v) => [m[0] + v[0] / 3, m[1] + v[1] / 3, m[2] + v[2] / 3], [0, 0, 0])
        poly(tuff, t, [(ca[0] + cb[0]) / 2 - c[0], 0, 2.4 - c[2]])
      }
    }
    poly(brown, [A[0], A[A.length - 1], B[B.length - 1], B[0]], [0, 0, 1])
  }

  /**
   * One light on face f between s0 and s1: a white frame, the glass, close up
   * its bars. `cut` rounds the head to a circle [centre, spring, radius].
   */
  function light(f: Face, s0: number, s1: number, z0: number, z1: number, d: number, cut?: [number, number, number], bars = 2) {
    const shape = (part: Part, m: number, off: number) => {
      const a = s0 + m, b = s1 - m, top = (x: number) => cut ? cut[1] + Math.sqrt(Math.max(0, (cut[2] - m) ** 2 - (x - cut[0]) ** 2)) : z1 - m
      const n = cut ? (detail ? 4 : 2) : 1, pts: V3[] = [f.P(a, z0 + m, off), f.P(b, z0 + m, off)]
      for (let i = 0; i <= n; i++) { const x = b + (a - b) * i / n; pts.push(f.P(x, top(x), off)) }
      poly(part, pts, f.N)
      return top
    }
    if (!detail) { shape(win, 0.03, d + 0.06); return }
    shape(trim, 0, d + 0.06)
    const top = shape(win, 0.09, d + 0.12), c = (s0 + s1) / 2, zt = Math.min(top(c), cut ? Math.min(top(s0 + 0.1), top(s1 - 0.1)) : 99)
    f.panel(trim, c, 0.05, z0 + 0.09, top(c), d + 0.18)
    for (let i = 1; i <= bars; i++) { const z = z0 + (zt - z0) * i / (bars + 1); f.panel(trim, c, s1 - s0 - 0.18, z - 0.025, z + 0.025, d + 0.24) }
  }
  /** The hall's window bay: lights in two rows, the upper row under an arch or square. */
  const D = detail ? 0.3 : 0 // (the low model paints the bays flat on the wall)
  function bay(f: Face, c: number, round: boolean, half = 1.5, lights = 3, z0 = 1.6, lower = true): Opening {
    const w = 2 * half / lights
    if (!detail && round) {
      const h = head(c, half - 0.12, 6.4 - half, half - 0.12, 6)
      poly(win, [f.P(c - half + 0.12, 4.9 - 0.02, -D + 0.06), f.P(c + half - 0.12, 4.9 - 0.02, -D + 0.06), ...[...h].reverse().map(([x, z]) => f.P(x, z, -D + 0.06))], f.N)
    }
    for (let i = 0; i < lights; i++) {
      const a = c - half + w * i + (i ? 0.1 : 0.06), b = c - half + w * (i + 1) - (i < lights - 1 ? 0.1 : 0.06)
      if (lower) light(f, a, b, z0 + 0.06, 3.6, -D)
      if (detail || !round) light(f, a, b, 4.85, 6.36, -D, round ? [c, 6.4 - half, half - 0.05] : undefined, 1)
    }
    if (detail) for (let i = 1; i < lights; i++) {
      const m = c - half + w * i, t = f.P(1, 0), u = f.P(0, 0)
      f.panel(tuff, m, 0.14, 3.6, 4.86, -0.18)
      for (const e of [-1, 1]) poly(tuff, [f.P(m + e * 0.07, 3.6, -D), f.P(m + e * 0.07, 4.86, -D), f.P(m + e * 0.07, 4.86, -0.18), f.P(m + e * 0.07, 3.6, -0.18)], [(t[0] - u[0]) * e, (t[1] - u[1]) * e, 0])
      for (const [z, e] of [[3.6, -1], [4.86, 1]]) poly(tuff, [f.P(m - 0.07, z, -D), f.P(m + 0.07, z, -D), f.P(m + 0.07, z, -0.18), f.P(m - 0.07, z, -0.18)], [0, 0, e])
    }
    return round ? arched(c, half, z0, 6.4 - half, half, D, tuff, detail ? 12 : 6) : square(c, half, z0, 6.42, D, tuff)
  }
  /** A pair of engaged columns with plinth and abacus, in front of the wall. */
  function pair(f: Face, c: number, z0: number, z1: number) {
    if (!detail) return
    f.slab(tuff, c - 0.58, c + 0.58, z0 - 0.4, z0, 0.42)
    f.slab(tuff, c - 0.55, c + 0.55, z1 - 0.3, z1, 0.4)
    for (const e of [-1, 1]) {
      const m = 6, ring = (r: number, z: number): V3[] => Array.from({ length: m + 1 }, (_, i) => f.P(c + e * 0.29 + r * Math.cos(Math.PI * i / m), z, r * 1.25 * Math.sin(Math.PI * i / m)))
      const A = ring(0.27, z0), B = ring(0.22, z1 - 0.3)
      for (let i = 0; i < m; i++) { const t = Math.PI * (i + 0.5) / m, q = f.P(Math.cos(t), 0, Math.sin(t)), o = f.P(0, 0, 0); poly(tuff, [A[i], A[i + 1], B[i + 1], B[i]], [q[0] - o[0], q[1] - o[1], 0]) }
    }
  }
  /** The iron terrace railing from s0 to s1 on face f, just inside the wall's edge. */
  function railing(f: Face, s0: number, s1: number) {
    const bar = (a: number, b: number, z0: number, z1: number, t: number) => {
      const Q = (s: number, z: number, d: number) => f.P(s, z, -0.2 + d), I: V3 = [-f.N[0], -f.N[1], 0]
      poly(dark, [Q(a, z0, t), Q(b, z0, t), Q(b, z1, t), Q(a, z1, t)], f.N)
      poly(dark, [Q(a, z0, -t), Q(b, z0, -t), Q(b, z1, -t), Q(a, z1, -t)], I)
      if (b - a > 1) {
        poly(dark, [Q(a, z1, -t), Q(b, z1, -t), Q(b, z1, t), Q(a, z1, t)], [0, 0, 1])
        poly(dark, [Q(a, z0, -t), Q(b, z0, -t), Q(b, z0, t), Q(a, z0, t)], [0, 0, -1])
      } else for (const [x, e] of [[a, -1], [b, 1]]) poly(dark, [Q(x, z0, -t), Q(x, z0, t), Q(x, z1, t), Q(x, z1, -t)], [e * (f.P(1, 0)[0] - f.P(0, 0)[0]), e * (f.P(1, 0)[1] - f.P(0, 0)[1]), 0])
    }
    bar(s0, s1, RAIL - 0.08, RAIL, 0.05)
    if (detail) bar(s0, s1, TERR + 0.12, TERR + 0.18, 0.03)
    const n = Math.max(1, Math.round((s1 - s0) / (detail ? 0.45 : 5)))
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0) * i / n, post = i % 5 === 0 || i === n, w = !detail ? 0.06 : post ? 0.04 : 0.018
      const c = Math.min(s1 - w, Math.max(s0 + w, s))
      const foot = detail ? TERR + 0.18 : TERR
      if (post && detail) bar(c - w, c + w, TERR, RAIL - 0.08, 0.03)
      else for (const g of [1, -1]) poly(dark, [f.P(c - w, foot, -0.2), f.P(c + w, foot, -0.2), f.P(c + w, RAIL - 0.08, -0.2), f.P(c - w, RAIL - 0.08, -0.2)], [f.N[0] * g, f.N[1] * g, 0])
    }
  }
  /** The street openings stand on this level, about where the map draws the street. */
  const SILL = 0.9
  const ledge = (f: Face, a: number, b: number) => f.slab(tuff, a, b, 7.55, TERR, 0.22)
  /** A square-sectioned stack, [half width, height] steps, closed on top. */
  function turnedSquare(part: Part, x: number, y: number, steps: [number, number][]) {
    part.loft(steps.map(([r, z]) => [[x - r, y - r, Z(z)], [x + r, y - r, Z(z)], [x + r, y + r, Z(z)], [x - r, y + r, Z(z)]] as V3[]))
    const [r, z] = steps[steps.length - 1]
    if (r > 0.04) part.cap([[x - r, y - r, Z(z)], [x + r, y - r, Z(z)], [x + r, y + r, Z(z)], [x - r, y + r, Z(z)]], true)
  }

  // ===== The two long fronts ================================================
  const south = face([-100, SY(-100)], [82.13, SY(82.13)])
  const north = face([EX1, NY], [WB.x1, NY])
  /** A wing's wall from x0 to x1 on face f with its window bays. */
  const span = (f: Face, x0: number, x1: number, zt: number, ops: Opening[]) => {
    const a = f.at(x0), b = f.at(x1)
    wall(f, Math.min(a, b), Math.max(a, b), 0, zt, ops)
  }
  /** Five river bays between x0 and x1, centred on cs; the first and last may be two-light. */
  function riverWing(x0: number, x1: number, cs: number[], round: boolean, two: number[] = []) {
    const ops = cs.map((x, i) => bay(south, south.at(x), round, two.includes(i) ? 1.05 : 1.5, two.includes(i) ? 2 : 3))
    span(south, x0, x1, TERR, ops)
    for (let i = 0; i < cs.length - 1; i++) pair(south, (south.at(cs[i]) + south.at(cs[i + 1])) / 2, 2.0, round ? 3.7 : 6.2)
    const a = south.at(x0), b = south.at(x1)
    ledge(south, a, b); railing(south, a + 0.1, b - 0.1)
  }
  riverWing(-100, -78.5, [-97.2, -93.0, -88.5, -84.1, -80.1], false, [0, 4])
  riverWing(-64.7, DOMES[0].x0, [-62.6, -58.3, -53.8, -49.4, -45.0], true)
  riverWing(DOMES[1].x1, 39.9, [21.0, 25.4, 29.8, 34.2, 38.1], true)
  riverWing(53.7, EX0, [55.5, 59.6, 63.9, 68.3, 72.6], false)

  /** The street plinth, dark, between the doors and arches. */
  function plinth(f: Face, a: number, b: number, gaps: [number, number][]) {
    let s = a
    const piece = (p: number, q: number) => { if (q - p > 0.05) detail ? f.slab(dark, p, q, 0, 1.2, 0.08) : f.panel(dark, (p + q) / 2, q - p, 0, 1.2, 0.08) }
    for (const [g, h] of [...gaps].sort((p, q) => p[0] - q[0])) { piece(s, g); s = h }
    piece(s, b)
  }
  /** A raised solid parapet with two piers, in the railing's line over the middle bay. */
  function parapet(f: Face, c: number, h: number) {
    f.slab(tuff, c - h, c + h, TERR, 9.35, 0.05)
    poly(tuff, [f.P(c - h, TERR, -0.4), f.P(c + h, TERR, -0.4), f.P(c + h, 9.35, -0.4), f.P(c - h, 9.35, -0.4)], [-f.N[0], -f.N[1], 0])
    poly(tuff, [f.P(c - h, 9.35, -0.4), f.P(c + h, 9.35, -0.4), f.P(c + h, 9.35, 0), f.P(c - h, 9.35, 0)], [0, 0, 1])
    for (const e of [-1, 1]) {
      const q = f.P(c + e * (h + 0.3), 0, -0.1)
      turnedSquare(tuff, q[0], q[1], [[0.02, 7.2], [0.36, 7.2], [0.36, 9.7]])
    }
  }
  /** Street front beside a dome: three window bays and two shop doors, all round-headed. */
  function streetArches(x0: number, x1: number) {
    const f = north, s0 = Math.min(f.at(x0), f.at(x1)), s1 = Math.max(f.at(x0), f.at(x1)), step = (s1 - s0) / 5, gaps: [number, number][] = []
    const ops = [0, 1, 2, 3, 4].map((i) => {
      const c = s0 + step * (i + 0.5), door = i % 2 === 1, o = bay(f, c, true, 1.38, 3, door ? SILL : 1.3, !door)
      if (door) {
        gaps.push([c - 1.38, c + 1.38])
        light(f, c - 1.1, c + 1.1, SILL + 0.04, 3.5, -D, undefined, 0)
        if (detail) f.panel(trim, c, 2.0, 2.9, 3.0, -D + 0.24)
      }
      return o
    })
    wall(f, s0, s1, 0, TERR, ops)
    plinth(f, s0, s1, gaps)
    if (detail) for (let i = 1; i < 5; i++) pair(f, s0 + step * i, 1.7, 3.7)
    ledge(f, s0, s1)
    const m = (s0 + s1) / 2
    parapet(f, m, 2.2)
    railing(f, s0 + 0.1, m - 2.9); railing(f, m + 2.9, s1 - 0.1)
  }
  streetArches(-63.2, DOMES[0].x0)
  streetArches(DOMES[1].x1, 40.8)
  /** Street front of the outer wings: narrow windows, a stair arch between two smaller arches, narrow windows. */
  function streetStairs(x0: number, x1: number) {
    const f = north, s0 = Math.min(f.at(x0), f.at(x1)), s1 = Math.max(f.at(x0), f.at(x1)), m = (s0 + s1) / 2
    const ops: Opening[] = [
      arched(m, 1.7, SILL, 4.9, 1.7, 1.4, dark), arched(m - 3.5, 1.2, SILL, 4.9, 1.2, 1.0, dark), arched(m + 3.5, 1.2, SILL, 4.9, 1.2, 1.0, dark),
    ]
    wall(f, s0, s1, 0, TERR, ops)
    plinth(f, s0, s1, ops.map((o) => [o.a, o.b] as [number, number]))
    for (const e of [-1, 1]) {
      // The stairs' sloping stone cheeks inside the smaller arches.
      const c = m + e * 3.5, o = c - e * 1.2, i = c + e * 1.2
      poly(tuff, [f.P(o, SILL, -0.3), f.P(i, SILL, -0.3), f.P(i, 3.8, -0.3), f.P(o, 1.6, -0.3)], f.N)
      for (const k of [-1, 0, 1]) {
        const w = m + e * 7.4 + k * 1.0
        if (Math.abs(w - m) + 0.35 > (s1 - s0) / 2) continue
        light(f, w - 0.33, w + 0.33, 4.1, 6.5, 0)
        if (detail) light(f, w - 0.33, w + 0.33, 1.7, 2.7, 0, undefined, 1)
      }
    }
    ledge(f, s0, s1)
    parapet(f, m, 2.4)
    railing(f, s0 + 0.1, m - 3.1); railing(f, m + 3.1, s1 - 0.1)
  }
  streetStairs(WB.x1, -78.7)
  streetStairs(56.3, EX0)

  // The terrace: one flat deck over the whole hall.
  cap(brown, [[WB.x1, SY(WB.x1)], [EX0, SY(EX0)], [EX0, NY], [WB.x1, NY]], TERR, true)

  // ===== The two gateways ===================================================
  for (const p of PORTALS) {
    // River front: a wide flat arch, set-back glazing, two pylons, a copper-edged gable.
    const f = south, c = f.at(p.s), n = detail ? 14 : 6, W = 4.95
    span(f, p.s < 0 ? -78.5 : 39.9, p.s < 0 ? -64.7 : 53.7, TERR, [arched(c, 4.75, 0.02, 4.5, 2.35, 0.9, tuff)])
    const glass = head(c, 3.95, 4.5, 2.0, n)
    poly(win, [f.P(c - 3.95, 2.4, -0.84), f.P(c + 3.95, 2.4, -0.84), ...[...glass].reverse().map(([x, z]) => f.P(x, z, -0.84))], f.N)
    const under = (x: number) => 4.5 + 2.0 * Math.sqrt(Math.max(0, 1 - ((x - c) / 3.95) ** 2))
    const k = detail ? 9 : 3
    for (let i = 1; i < k; i++) { const x = c - 3.95 + 7.9 * i / k; f.panel(dark, x, 0.1, 2.4, under(x), -0.78) }
    for (const z of detail ? [3.4, 4.7] : [4.0]) f.panel(dark, c, 2 * 3.95 * Math.sqrt(Math.max(0, 1 - (Math.max(0, z - 4.5) / 2.0) ** 2)), z - 0.05, z + 0.05, -0.72)
    // The gable: stone below, a copper band along its curved edge.
    const top = (u: number) => 8.3 + 1.9 * (1 - u * u)
    for (let i = 0; i < n; i++) {
      const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n, a = c + u0 * W, b = c + u1 * W
      poly(tuff, [f.P(a, TERR), f.P(b, TERR), f.P(b, top(u1) - 0.5), f.P(a, top(u0) - 0.5)], f.N)
      poly(cop, [f.P(a, top(u0) - 0.5, 0.12), f.P(b, top(u1) - 0.5, 0.12), f.P(b, top(u1), 0.12), f.P(a, top(u0), 0.12)], f.N)
      poly(tuff, [f.P(a, top(u0) - 0.5, 0), f.P(b, top(u1) - 0.5, 0), f.P(b, top(u1) - 0.5, 0.12), f.P(a, top(u0) - 0.5, 0.12)], [0, 0, -1])
      poly(cop, [f.P(a, top(u0), 0.12), f.P(b, top(u1), 0.12), f.P(b, top(u1), -0.7), f.P(a, top(u0), -0.7)], [0, 0, 1])
      poly(tuff, [f.P(a, TERR, -0.7), f.P(b, TERR, -0.7), f.P(b, top(u1), -0.7), f.P(a, top(u0), -0.7)], [-f.N[0], -f.N[1], 0])
    }
    for (const e of [-1, 1]) {
      const q = f.P(c + e * PYL, 0, 0.2)
      turnedSquare(tuff, q[0], q[1], [[0.97, 0], [0.97, 10.7], [0.7, 11.3], [0.7, 12.9], [0.8, 12.9], [0.8, 13.3]])
      if (detail) for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
        poly(dark, dx ? [[q[0] + dx * 0.76, q[1] - 0.18, 11.8], [q[0] + dx * 0.76, q[1] + 0.18, 11.8], [q[0] + dx * 0.76, q[1] + 0.18, 12.7], [q[0] + dx * 0.76, q[1] - 0.18, 12.7]]
          : [[q[0] - 0.18, q[1] + dy * 0.76, 11.8], [q[0] + 0.18, q[1] + dy * 0.76, 11.8], [q[0] + 0.18, q[1] + dy * 0.76, 12.7], [q[0] - 0.18, q[1] + dy * 0.76, 12.7]], [dx, dy, 0])
      }
    }
    // Street front: two copper-roofed stair houses flush with the wall, a round arch and a barrel gable between.
    const g = north, sc = g.at(p.n), x0 = p.n - 7.75, x1 = p.n + 7.75, y0 = 5.5, H = 10.7
    const a0 = Math.min(g.at(x0), g.at(x1)), a1 = Math.max(g.at(x0), g.at(x1))
    wall(g, a0, a1, 0, TERR, [arched(sc, 2.85, SILL, 3.6, 2.85, 0.6, tuff)])
    plinth(g, a0, a1, [[sc - 2.85, sc + 2.85]])
    const inner = head(sc, 2.4, 3.6, 2.4)
    poly(win, [g.P(sc - 2.4, SILL + 0.04, -0.54), g.P(sc + 2.4, SILL + 0.04, -0.54), ...[...inner].reverse().map(([x, z]) => g.P(x, z, -0.54))], g.N)
    for (const e of detail ? [-1.6, -0.8, 0, 0.8, 1.6] : [-0.8, 0.8]) g.panel(dark, sc + e, 0.08, SILL + 0.04, 3.6 + Math.sqrt(2.4 ** 2 - e * e), -0.48)
    for (const z of [2.6, 3.7]) g.panel(dark, sc, 4.75, z - 0.06, z + 0.06, -0.42)
    for (const e of [-1, 1]) {
      const cx = p.n + e * 5.95, ring = rect(cx - 1.8, cx + 1.8, y0, NY)
      walls(tuff, ring, TERR, H)
      hip(cop, cx - 2.1, cx + 2.1, y0 - 0.3, NY + 0.3, H, 12.3, 0.45)
      const fs = face([cx - 1.8, y0], [cx + 1.8, y0]), s = g.at(cx)
      if (p.n > 0) light(fs, 1.8 - 0.55, 1.8 + 0.55, TERR + 0.1, TERR + 2.2, 0) // (the west houses back on to the hall)
      for (const k of [-0.95, 0, 0.95]) light(g, s + k - 0.28, s + k + 0.28, 9.0, 10.3, 0, undefined, 1)
    }
    // The barrel between them, its street gable a round-topped wall with a copper edge.
    const m = detail ? 10 : 4, R = 4.15, bz = (u: number) => 8.6 + 1.9 * Math.sqrt(Math.max(0, 1 - u * u * 0.96))
    for (const e of [-1, 1]) poly(cop, [[p.n + e * R, NY, bz(e) - 0.14], [p.n + e * R, NY + 0.2, bz(e) - 0.14], [p.n + e * R, NY + 0.2, bz(e) + 0.12], [p.n + e * R, NY, bz(e) + 0.12]], [e, 0, 0])
    for (let i = 0; i < m; i++) {
      const u0 = -1 + 2 * i / m, u1 = -1 + 2 * (i + 1) / m, a = p.n + u0 * R, b = p.n + u1 * R
      for (const [y, ny] of [[NY, 1], [y0 + 0.3, -1]]) poly(tuff, [[a, y, TERR], [b, y, TERR], [b, y, bz(u1)], [a, y, bz(u0)]], [0, ny, 0])
      poly(cop, [[a, y0 + 0.1, bz(u0) + 0.12], [b, y0 + 0.1, bz(u1) + 0.12], [b, NY + 0.2, bz(u1) + 0.12], [a, NY + 0.2, bz(u0) + 0.12]], [0, 0, 1])
      poly(cop, [[a, NY + 0.2, bz(u0) - 0.14], [b, NY + 0.2, bz(u1) - 0.14], [b, NY + 0.2, bz(u1) + 0.12], [a, NY + 0.2, bz(u0) + 0.12]], [0, 1, 0])
      poly(cop, [[a, NY, bz(u0) - 0.14], [b, NY, bz(u1) - 0.14], [b, NY + 0.2, bz(u1) - 0.14], [a, NY + 0.2, bz(u0) - 0.14]], [0, 0, -1])
      poly(cop, [[a, y0 + 0.1, bz(u0)], [b, y0 + 0.1, bz(u1)], [b, y0 + 0.1, bz(u1) + 0.12], [a, y0 + 0.1, bz(u0) + 0.12]], [0, -1, 0])
      poly(cop, [[a, y0 + 0.1, bz(u0)], [b, y0 + 0.1, bz(u1)], [b, y0 + 0.3, bz(u1)], [a, y0 + 0.3, bz(u0)]], [0, 0, -1])
    }
  }

  // ===== The domed towers ===================================================
  DOMES.forEach((d) => {
    const fs = south, a = fs.at(d.x0), b = fs.at(d.x1), c = (a + b) / 2, up = 9.15
    const fn = north, na = fn.at(d.x1), nb = fn.at(d.x0), nc = (na + nb) / 2
    const oS = arched(c, 4.7, 0.02, 4.4, 2.35, 0), oN = arched(nc, 3.2, SILL, 2.6, 3.2, 0)
    wall(fs, a, b, 0, up, [oS])
    wall(fn, na, nb, 0, TERR, [oN])
    plinth(fn, na, nb, [[oN.a, oN.b]])
    passage(fs, oS, fn, oN)
    // The river side's solid parapet, and its two corner piers.
    const I: V3 = [-fs.N[0], -fs.N[1], 0]
    poly(tuff, [fs.P(a, TERR, -0.6), fs.P(b, TERR, -0.6), fs.P(b, up, -0.6), fs.P(a, up, -0.6)], I)
    poly(tuff, [fs.P(a, up, -0.6), fs.P(b, up, -0.6), fs.P(b, up, 0), fs.P(a, up, 0)], [0, 0, 1])
    if (d.x < 0) poly(tuff, [fs.P(a, TERR, -0.6), fs.P(a, TERR, 0), fs.P(a, up, 0), fs.P(a, up, -0.6)], [-1, 0, 0])
    else poly(tuff, [fs.P(b, TERR, -0.6), fs.P(b, TERR, 0), fs.P(b, up, 0), fs.P(b, up, -0.6)], [1, 0, 0])
    for (const s of [a + 1.0, b - 1.0]) {
      const q = fs.P(s, 0, -0.68)
      turnedSquare(tuff, q[0], q[1], [[0.84, 0], [0.84, 10.35], [0.92, 10.35], [0.92, 10.7]])
    }
    // The street side's round gable over the arch (BRÜCKE 4) between two piers with seated figures.
    const n = detail ? 14 : 6, W = 4.4, gt = (u: number) => TERR + 0.55 * (1 - u * u)
    for (let i = 0; i < n; i++) {
      const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n, p0 = nc + u0 * W, p1 = nc + u1 * W
      if (gt(u1) + gt(u0) > 2 * TERR + 0.02) {
        poly(tuff, [fn.P(p0, TERR, -0.5), fn.P(p1, TERR, -0.5), fn.P(p1, gt(u1), -0.5), fn.P(p0, gt(u0), -0.5)], [0, -1, 0])
        poly(tuff, [fn.P(p0, TERR, 0), fn.P(p1, TERR, 0), fn.P(p1, gt(u1), 0), fn.P(p0, gt(u0), 0)], fn.N)
      }
      poly(cop, [fn.P(p0, gt(u0) - 0.2, 0.14), fn.P(p1, gt(u1) - 0.2, 0.14), fn.P(p1, gt(u1) + 0.06, 0.14), fn.P(p0, gt(u0) + 0.06, 0.14)], fn.N)
      poly(cop, [fn.P(p0, gt(u0) + 0.06, 0.14), fn.P(p1, gt(u1) + 0.06, 0.14), fn.P(p1, gt(u1) + 0.06, -0.5), fn.P(p0, gt(u0) + 0.06, -0.5)], [0, 0, 1])
      poly(cop, [fn.P(p0, gt(u0) - 0.2, 0), fn.P(p1, gt(u1) - 0.2, 0), fn.P(p1, gt(u1) - 0.2, 0.14), fn.P(p0, gt(u0) - 0.2, 0.14)], [0, 0, -1])
      poly(tuff, [fn.P(p0, gt(u0), -0.5), fn.P(p1, gt(u1), -0.5), fn.P(p1, gt(u1) + 0.06, -0.5), fn.P(p0, gt(u0) + 0.06, -0.5)], [0, -1, 0])
    }
    for (const s of [na + 1.1, nb - 1.1]) {
      const q = fn.P(s, 0, -0.75), y = q[1]
      turnedSquare(tuff, q[0], y, [[0.98, 1.2], [0.98, 9.0]])
      fn.slab(dark, s - 1.0, s + 1.0, 0, 1.2, 0.28)
      // Arthur Bock's seated figure, as a plain massing: block, body, knees, head.
      if (detail) box(tuff, q[0] - 0.75, q[0] + 0.75, y - 0.85, y - 0.35, 9.0, 11.1)
      part4(tuff, q[0], y, detail ? [[0.62, -0.3, 0.45, 9.0], [0.68, -0.3, 0.3, 10.1], [0.5, -0.3, 0.15, 10.7]] : [[0.7, -0.6, 0.5, 9.0], [0.45, -0.5, 0.1, 11.0]])
      if (detail) box(tuff, q[0] - 0.55, q[0] + 0.55, y + 0.45, y + 0.9, 9.0, 9.95)
      if (detail) part4(tuff, q[0], y, [[0.22, -0.3, 0.15, 10.7], [0.26, -0.3, 0.25, 11.0], [0.15, -0.25, 0.1, 11.35]])
    }
    // The drum: a plain foot, a ring of small lights between broad piers, a
    // ledge, then the leaning upper storey with its lights in threes.
    const N = detail ? 32 : 12
    turned(tuff, d.x, d.y, detail ? [[5.75, TERR], [5.75, 9.7], [5.95, 9.75], [5.95, 10.2], [5.6, 10.3], [5.6, 11.8], [6.05, 12.0], [6.05, 12.4], [5.72, 12.5], [5.1, 14.75], [5.35, 14.8], [5.35, 15.05]]
      : [[5.6, TERR], [5.6, 11.8], [6.05, 12.0], [6.05, 12.4], [5.72, 12.5], [5.1, 14.75], [5.3, 15.05]], N)
    const prof: [number, number][] = [], m = detail ? 8 : 4
    for (let i = 0; i <= m; i++) { const t = (Math.PI / 2) * i / m; prof.push([Math.max(5.2 * Math.cos(t), 0.25), 15.05 + 3.3 * Math.sin(t)]) }
    turned(cop, d.x, d.y, prof, N, true)
    for (let i = 0; i < N; i++) {
      const group = detail ? i % 4 : i % 2
      if (!group) continue
      const t = 2 * Math.PI * i / N, k = Math.cos(Math.PI / N), T: XY = [-Math.sin(t), Math.cos(t)]
      const lightAt = (w: number, z0: number, r0: number, z1: number, r1: number) => poly(win, [[-w, r0, z0], [w, r0, z0], [w, r1, z1], [-w, r1, z1]].map(([e, r, z]) =>
        [d.x + (r * k + 0.07) * Math.cos(t) + T[0] * e, d.y + (r * k + 0.07) * Math.sin(t) + T[1] * e, z] as V3), [Math.cos(t), Math.sin(t), 0.2])
      const R = (z: number) => 5.72 + (5.1 - 5.72) * (z - 12.5) / 2.25
      lightAt(detail ? 0.3 : 0.95, 13.0, R(13.0), 14.4, R(14.4))
      lightAt(detail ? 0.24 : 0.75, 10.75, 5.6, 11.45, 5.6)
    }
  })
  /** A lump lofted through [half width, back, front, height] sections about (x, y). */
  function part4(part: Part, x: number, y: number, st: [number, number, number, number][]) {
    part.loft(st.map(([w, b, f, z]) => [[x - w, y + b, Z(z)], [x + w, y + b, Z(z)], [x + w, y + f, Z(z)], [x - w, y + f, Z(z)]] as V3[]))
    const [w, b, f, z] = st[st.length - 1]
    part.cap([[x - w, y + b, Z(z)], [x + w, y + b, Z(z)], [x + w, y + f, Z(z)], [x - w, y + f, Z(z)]], true)
  }

  // ===== The modern infill between the domes ================================
  {
    const x0 = DOMES[0].x1, x1 = DOMES[1].x0, V = 9.0, T = 10.4, BACK = 1.2
    const sides = [{ f: south, a: south.at(x0), b: south.at(x1), foot: 1.4 }, { f: north, a: north.at(x1), b: north.at(x0), foot: 2.7 }]
    for (const { f, a, b, foot } of sides) {
      wall(f, a, b, 0, foot, [])
      // The dark bronze curtain wall stands 0.3 m proud, its top storey leaning back.
      const d = 0.3, L = b - a
      poly(dark, [f.P(a, foot, 0), f.P(b, foot, 0), f.P(b, foot, d), f.P(a, foot, d)], [0, 0, -1])
      f.panel(dark, (a + b) / 2, L, foot, V, d)
      poly(dark, [f.P(a, V, d), f.P(b, V, d), f.P(b, T, -BACK), f.P(a, T, -BACK)], [f.N[0], f.N[1], 0.6])
      for (const [s, e] of [[a, -1], [b, 1]]) poly(dark, [f.P(s, foot, 0), f.P(s, foot, d), f.P(s, V, d), f.P(s, V, 0)], [(f.P(1, 0)[0] - f.P(0, 0)[0]) * e, 0, 0])
      // Three glazed floors between bronze spandrels; the fins run in front of both.
      const n = detail ? 31 : 9, step = L / n, up: V3 = [f.N[0], f.N[1], 0.6]
      const bands: XZ[] = f === south ? [[1.55, 3.2], [4.5, 6.3], [7.6, 8.95]] : [[2.9, 3.9], [4.5, 6.3], [7.6, 8.95]]
      const lean = (z: number, o: number) => f.P(0, 0, 0) && (d - (d + BACK) * (z - V) / (T - V) + o)
      for (let i = 0; i < n; i++) {
        const s = a + step * (i + 0.5), w = step - (detail ? 0.16 : 0.26)
        for (const [z0, z1] of bands) f.panel(win, s, w, z0, z1, d + 0.06)
        poly(win, [f.P(s - w / 2, 9.15, lean(9.15, 0.08)), f.P(s + w / 2, 9.15, lean(9.15, 0.08)), f.P(s + w / 2, 10.1, lean(10.1, 0.08)), f.P(s - w / 2, 10.1, lean(10.1, 0.08))], up)
        if (detail) poly(win, [f.P(s - w / 2, 10.1, lean(10.1, 0)), f.P(s + w / 2, 10.1, lean(10.1, 0)), f.P(s + w / 2, 10.1, lean(10.1, 0.08)), f.P(s - w / 2, 10.1, lean(10.1, 0.08))], [0, 0, 1])
      }
      for (let i = 0; i <= n; i++) {
        const w = detail ? 0.06 : 0.12, s = Math.min(b - w - 0.01, Math.max(a + w + 0.01, a + step * i)), o = detail ? 0.26 : 0.09
        const tx = f.P(1, 0)[0] - f.P(0, 0)[0], ty = f.P(1, 0)[1] - f.P(0, 0)[1]
        poly(dark, [f.P(s - w, foot, d + o), f.P(s + w, foot, d + o), f.P(s + w, V, d + o), f.P(s - w, V, d + o)], f.N)
        poly(dark, [f.P(s - w, V, d + o), f.P(s + w, V, d + o), f.P(s + w, T, -BACK + 0.1), f.P(s - w, T, -BACK + 0.1)], up)
        if (!detail) {
          // only the outer sides of the two end fins can be looked behind
          for (const e of i === 0 ? [-1] : i === n ? [1] : []) poly(dark, [f.P(s + e * w, V, d), f.P(s + e * w, V, d + o), f.P(s + e * w, T, -BACK + 0.1), f.P(s + e * w, T, -BACK)], [tx * e, ty * e, 0])
          continue
        }
        poly(dark, [f.P(s - w, foot, d), f.P(s + w, foot, d), f.P(s + w, foot, d + o), f.P(s - w, foot, d + o)], [0, 0, -1])
        poly(dark, [f.P(s - w, T, -BACK), f.P(s + w, T, -BACK), f.P(s + w, T, -BACK + 0.1), f.P(s - w, T, -BACK + 0.1)], [0, 0, 1])
        for (const e of [-1, 1]) poly(dark, [f.P(s + e * w, foot, d), f.P(s + e * w, foot, d + o), f.P(s + e * w, V, d + o), f.P(s + e * w, T, -BACK + 0.1), f.P(s + e * w, T, -BACK), f.P(s + e * w, V, d)], [tx * e, ty * e, 0])
      }
      if (f === north) f.panel(win, (a + b) / 2, L - 0.6, 1.1, 2.5, 0.06)
    }
    const S = sides[0], Nn = sides[1]
    const pA = S.f.P(S.a, 0, -BACK), pB = S.f.P(S.b, 0, -BACK), pC = Nn.f.P(Nn.a, 0, -BACK), pD = Nn.f.P(Nn.b, 0, -BACK)
    cap(brown, [[pA[0], pA[1]], [pB[0], pB[1]], [pC[0], pC[1]], [pD[0], pD[1]]], T, true)
    for (const [p, q, e] of [[S.a, Nn.b, -1], [S.b, Nn.a, 1]]) {
      const A = (z: number, o: number) => S.f.P(p, z, o), B = (z: number, o: number) => Nn.f.P(q, z, o)
      poly(dark, [A(TERR, 0.3), B(TERR, 0.3), B(V, 0.3), B(T, -BACK), A(T, -BACK), A(V, 0.3)], [e, 0, 0])
    }
    // The set-back top storey: glass under a leaning bronze skirt.
    const g: XY[] = [[-26.2, -5.0], [2.2, -7.4], [2.7, 6.8], [-25.7, 6.8]], cx = -11.8, cy = -0.2
    const inn = g.map(([x, y]): XY => [x - Math.sign(x - cx) * 0.9, y - Math.sign(y - cy) * 0.9])
    walls(dark, g, T, 12.2)
    cap(brown, inn, 13.4, true)
    for (let i = 0; i < 4; i++) {
      const a = g[i], b = g[(i + 1) % 4], f = face(a, b), n = Math.round(f.L / (detail ? 1.15 : 3.4)), step = f.L / n
      const ia = inn[i], ib = inn[(i + 1) % 4]
      poly(dark, [[a[0], a[1], 12.2], [b[0], b[1], 12.2], [ib[0], ib[1], 13.4], [ia[0], ia[1], 13.4]], [f.N[0], f.N[1], 1])
      for (let k = 0; k < n; k++) {
        f.panel(win, step * (k + 0.5), step - 0.18, T + 0.4, 12.0)
        if (detail) f.edges(win, step * (k + 0.5), step - 0.18, T + 0.4, 12.0, 0.06, 't' + (k ? '' : 'l') + (k === n - 1 ? 'r' : ''))
      }
    }
  }

  // ===== The west block =====================================================
  {
    const { x0, x1, y0, y1 } = WB, E = 11.35
    const fs = face([x0, y0], [x1, y0]), fn = face([x1, y1], [x0, y1]), fw = face([x0, y1], [x0, y0]), fe = face([x1, y0], [x1, y1])
    const oS = arched(fs.at(-107.8), 4.7, 0.02, 4.3, 2.4, 0), oN = arched(fn.at(-106.2), 2.9, SILL, 3.0, 2.9, 0)
    wall(fs, 0, fs.L, 0, E, [oS]); wall(fn, 0, fn.L, 0, E, [oN]); passage(fs, oS, fn, oN)
    wall(fw, 0, fw.L, 0, E, [arched(fw.L / 2 + 0.6, 2.2, 0.02, 3.2, 2.2, 0.7, dark)]); wall(fe, 0, fe.L, 0, E, [])
    plinth(fn, 0, fn.L, [[oN.a, oN.b]])
    // Over the river arch: one wide window, one single, a row of four; a slit beside the arch.
    const at = (x: number) => fs.at(x)
    light(fs, at(-112.7), at(-111.8), 8.8, 10.3, 0); light(fs, at(-111.7), at(-110.8), 8.8, 10.3, 0)
    light(fs, at(-108.9), at(-108.0), 8.8, 10.6, 0)
    for (const x of [-105.2, -104.1, -103.0, -101.9]) light(fs, at(x) - 0.4, at(x) + 0.4, 8.8, 10.6, 0)
    light(fs, at(-101.3) - 0.22, at(-101.3) + 0.22, 4.9, 6.3, 0, undefined, 1)
    for (const s of [3.6, 5.2, 6.8]) light(fn, s - 0.45, s + 0.45, 8.8, 10.4, 0)
    // West front: four small lights between corbelled colonettes.
    for (let i = 0; i < 4; i++) light(fw, 5.0 + i * 1.15, 5.6 + i * 1.15, 9.3, 10.5, 0)
    if (detail) for (let i = 0; i < 5; i++) { fw.slab(tuff, 4.58 + i * 1.15, 4.86 + i * 1.15, 9.0, 10.9, 0.28); fw.slab(tuff, 4.52 + i * 1.15, 4.92 + i * 1.15, 8.6, 9.0, 0.36) }
    fs.slab(tuff, 0, fs.L, 10.95, E, 0.2); fe.slab(tuff, 0, fe.L, 10.95, E, 0.2)
    fn.slab(tuff, 0, fn.L - 4.65, 10.95, E, 0.2); fw.slab(tuff, 4.55, fw.L, 10.95, E, 0.2) // (both stop at the turret)
    // The copper roof: a steep flared skirt, then a hip that oversails it.
    const o = 0.55, k = 0.75, q = (e: number, z: number): V3[] => [[x0 - e, y0 - e, z], [x1 + e, y0 - e, z], [x1 + e, y1 + e, z], [x0 - e, y1 + e, z]]
    const rings = [q(o, E), q(0, 12.1), q(-k, 14.1)]
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, n = [[0, -1], [1, 0], [0, 1], [-1, 0]][i]
      poly(cop, [rings[r][i], rings[r][j], rings[r + 1][j], rings[r + 1][i]], [n[0], n[1], 0.3])
    }
    poly(tuff, rings[0], [0, 0, -1])
    hip(cop, x0 + 0.08, x1 - 0.08, y0 + 0.08, y1 - 0.08, 14.1, 18.6, 0)
    // The dormers: flat boxes of lights standing in the skirt.
    const dormer = (f: Face, c: number, n: number) => {
      const w = n * 0.72 + 0.3, d = -0.12
      poly(cop, [f.P(c - w / 2, 12.45, d), f.P(c + w / 2, 12.45, d), f.P(c + w / 2, 14.1, d), f.P(c - w / 2, 14.1, d)], f.N)
      for (const e of [-1, 1]) { const t = f.P(1, 0), u = f.P(0, 0); poly(cop, [f.P(c + e * w / 2, 12.45, d), f.P(c + e * w / 2, 14.1, d), f.P(c + e * w / 2, 14.1, -0.8), f.P(c + e * w / 2, 12.45, -0.3)], [(t[0] - u[0]) * e, (t[1] - u[1]) * e, 0]) }
      for (let i = 0; i < n; i++) { const s = c + (i - (n - 1) / 2) * 0.72; light(f, s - 0.31, s + 0.31, 12.6, 13.9, d) }
    }
    dormer(fs, at(-112.0), 3); dormer(fs, at(-105.3), 5); dormer(fe, fe.L / 2, 5); dormer(fw, 8.0, 2); dormer(fn, 5.5, 3)
    // The turret at the north-west corner: a leaning square shaft, corner piers
    // round a columned opening, a cone, a small round lantern and a copper cap.
    const tx = -114.35, ty = 8.55
    turnedSquare(tuff, tx, ty, [[2.32, 0], [2.32, 11.4], [2.1, 17.2]])
    turnedSquare(tuff, tx, ty, [[1.55, 17.2], [1.55, 19.9]])
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) turnedSquare(tuff, tx + a * 1.5, ty + b * 1.5, [[0.46, 17.2], [0.42, 20.4]])
    turned(tuff, tx, ty, [[1.3, 19.6], [1.85, 19.6], [1.8, 20.2], [1.35, 21.2], [1.35, 22.7]], detail ? 16 : 8)
    const cp: [number, number][] = [[1.3, 22.7], [1.5, 22.7]]
    for (let i = 1; i <= 5; i++) { const a = (Math.PI / 2) * i / 5; cp.push([Math.max(1.45 * Math.cos(a), 0.3), 22.9 + 2.0 * Math.sin(a)]) }
    turned(cop, tx, ty, cp, detail ? 16 : 8, true)
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
      const c: XY = [tx + dx * 1.55, ty + dy * 1.55], f = face([c[0] + dy * 1, c[1] - dx * 1], [c[0] - dy * 1, c[1] + dx * 1])
      const g = f.N[0] * dx + f.N[1] * dy > 0 ? f : face([c[0] - dy * 1, c[1] + dx * 1], [c[0] + dy * 1, c[1] - dx * 1])
      light(g, 0.68, 1.32, 17.7, 19.2, 0)
      if (detail) for (const e of [0.42, 1.58]) g.slab(tuff, e - 0.14, e + 0.14, 17.2, 19.4, 0.24)
    }
    const tw = face([tx - 2.32, ty + 2.32], [tx - 2.32, ty - 2.32])
    light(tw, 2.7, 3.7, 9.3, 11.2, 0)
  }

  // ===== The east block =====================================================
  {
    const E = 11.4, SE: XY = [82.13, SY(82.13)]
    const fs = south, fe = face(SE, [EX1, 2.6]), fn = north
    const a = fs.at(EX0), b = fs.at(82.13), na = fn.at(EX1), nb = fn.at(EX0)
    const oS = arched(fs.at(78.6), 2.6, 0.02, 3.6, 2.3, 0), oN = arched(fn.at(79.3), 2.5, SILL, 2.8, 2.5, 0)
    wall(fs, a, b, 0, E, [oS]); wall(fn, na, nb, 0, E, [oN]); passage(fs, oS, fn, oN)
    plinth(fn, na, nb, [[oN.a, oN.b]])
    const fw = face([EX0, NY], [EX0, SY(EX0)])
    fw.panel(tuff, fw.L / 2, fw.L, TERR, E, 0)
    // East front: four round arches to the quay, over them four wide windows on a sloping metal apron.
    const step = fe.L / 4
    wall(fe, 0, fe.L, 0, E, [0, 1, 2, 3].map((i) => arched(step * (i + 0.5), 1.5, 0.02, 3.6, 1.5, 0.5, dark)))
    wall(face([EX1, 2.6], [EX1, NY]), 0, NY - 2.6, 0, E, [])
    for (let i = 0; i < 4; i++) {
      const c = step * (i + 0.5)
      for (let k = 0; k < 4; k++) light(fe, c - 1.56 + k * 0.78 + 0.04, c - 0.78 + k * 0.78 - 0.04, 8.6, 10.6, 0)
      poly(brown, [fe.P(c - 1.95, 7.6, 0.35), fe.P(c + 1.95, 7.6, 0.35), fe.P(c + 1.95, 8.5, 0.05), fe.P(c - 1.95, 8.5, 0.05)], [fe.N[0], fe.N[1], 0.4])
      for (const e of [-1, 1]) poly(brown, [fe.P(c + e * 1.95, 7.6, 0), fe.P(c + e * 1.95, 7.6, 0.35), fe.P(c + e * 1.95, 8.5, 0.05), fe.P(c + e * 1.95, 8.5, 0)], [0.1 * e, e, 0])
      poly(brown, [fe.P(c - 1.95, 7.6, 0), fe.P(c + 1.95, 7.6, 0), fe.P(c + 1.95, 7.6, 0.35), fe.P(c - 1.95, 7.6, 0.35)], [0, 0, -1])
    }
    // River front over the arch: three pairs of lights.
    for (const x of [76.7, 78.7, 80.7]) for (const e of [-0.33, 0.33]) light(fs, fs.at(x) + e - 0.3, fs.at(x) + e + 0.3, 8.8, 10.6, 0)
    // Street front: three small windows, and the round gable line over BRÜCKE 3.
    for (const x of [77.6, 79.3, 81.0]) light(fn, fn.at(x) - 0.42, fn.at(x) + 0.42, 9.2, 10.5, 0, undefined, 1)
    {
      const c = fn.at(79.3), n = detail ? 12 : 6, W = 3.6, t = (u: number) => 7.3 + 1.0 * (1 - u * u)
      for (let i = 0; i < n; i++) {
        const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n, p = c + u0 * W, q = c + u1 * W
        poly(tuff, [fn.P(p, t(u0) - 0.3, 0.2), fn.P(q, t(u1) - 0.3, 0.2), fn.P(q, t(u1), 0.2), fn.P(p, t(u0), 0.2)], fn.N)
        poly(tuff, [fn.P(p, t(u0), 0), fn.P(q, t(u1), 0), fn.P(q, t(u1), 0.2), fn.P(p, t(u0), 0.2)], [0, 0, 1])
        poly(tuff, [fn.P(p, t(u0) - 0.3, 0), fn.P(q, t(u1) - 0.3, 0), fn.P(q, t(u1) - 0.3, 0.2), fn.P(p, t(u0) - 0.3, 0.2)], [0, 0, -1])
      }
      for (const [s, e] of [[c - W, 1], [c + W, -1]]) poly(tuff, [fn.P(s, 7.0, 0), fn.P(s, 7.0, 0.2), fn.P(s, 7.3, 0.2), fn.P(s, 7.3, 0)], [e, 0, 0])
    }
    // The pier with the bearded head at the block's north-west corner.
    turnedSquare(tuff, EX0 - 0.1, NY - 0.55, [[0.75, TERR], [0.75, 9.4], [0.5, 9.6], [0.5, 12.3], [0.7, 12.5], [0.7, 13.1]])
    // Eaves, the steep brown skirt, the long hipped roof along the block, chimneys.
    const e = 0.45, eave: XY[] = [[EX0 - e, SY(EX0) - e], [SE[0] + e, SE[1] - e], [EX1 + 0.15, 2.6], [EX1 + 0.15, NY + e], [EX0 - e, NY + e]]
    const kink: XY[] = [[EX0 + 0.25, SY(EX0) + 0.3], [SE[0] - 0.3, SE[1] + 0.3], [EX1 - 0.5, 2.6], [EX1 - 0.5, NY - 0.3], [EX0 + 0.25, NY - 0.3]]
    const r0: V3 = [78.6, -11.6, 16.6], r1: V3 = [79.4, 5.2, 16.6]
    cap(tuff, eave, E, false)
    const N5: V3[] = [[0, -1, 0.4], [1, 0, 0.4], [1, 0, 0.4], [0, 1, 0.4], [-1, 0, 0.4]]
    for (let i = 0; i < 5; i++) {
      const j = (i + 1) % 5
      poly(brown, [[eave[i][0], eave[i][1], E], [eave[j][0], eave[j][1], E], [kink[j][0], kink[j][1], 13.2]], N5[i])
      poly(brown, [[eave[i][0], eave[i][1], E], [kink[j][0], kink[j][1], 13.2], [kink[i][0], kink[i][1], 13.2]], N5[i])
    }
    const K = (i: number): V3 => [kink[i][0], kink[i][1], 13.2]
    poly(brown, [K(0), K(1), r0], [0, -1, 1]); poly(brown, [K(1), K(2), r0], [1, 0, 1]); poly(brown, [K(2), r1, r0], [1, 0, 1]); poly(brown, [K(2), K(3), r1], [1, 0, 1])
    poly(brown, [K(3), K(4), r1], [0, 1, 1]); poly(brown, [K(4), K(0), r0], [-1, 0, 1]); poly(brown, [K(4), r0, r1], [-1, 0, 1])
    box(tuff, 80.6, 81.5, -7.4, -6.5, 14.0, 17.8)
    if (detail) { box(tuff, 80.5, 81.6, -7.5, -6.4, 17.8, 18.2); poly(tuff, [[80.5, -7.5, 17.8], [81.6, -7.5, 17.8], [81.6, -6.4, 17.8], [80.5, -6.4, 17.8]], [0, 0, -1]) }
    // The glazed restaurant hall beside it on the terrace, under a flat brown hip.
    const g: XY[] = [[64.8, -10.6], [EX0, -11.5], [EX0, 6.9], [65.9, 7.3]]
    walls(dark, g, TERR, 11.2)
    for (const i of [0, 3, 2]) {
      const p = g[i], q = g[(i + 1) % 4], f = face(p, q), n = Math.max(1, Math.round(f.L / (detail ? 1.5 : 4))), st = f.L / n
      if (i === 2 || i === 0 || i === 3) for (let k = 0; k < n; k++) {
        f.panel(win, st * (k + 0.5), st - 0.14, TERR + 0.3, 10.8)
        if (detail && (!k || k === n - 1)) f.edges(win, st * (k + 0.5), st - 0.14, TERR + 0.3, 10.8, 0.06, (k ? '' : 'l') + (k === n - 1 ? 'r' : ''))
      }
    }
    const o: XY[] = [[64.2, -11.2], [EX0, -12.1], [EX0, 7.5], [65.3, 7.9]], t: XY[] = [[67.4, -8.0], [EX0, -8.6], [EX0, 4.2], [68.2, 4.5]]
    cap(dark, o, 11.2, false); cap(brown, t, 12.4, true)
    for (const i of [0, 2, 3]) { const j = (i + 1) % 4; poly(brown, [[o[i][0], o[i][1], 11.2], [o[j][0], o[j][1], 11.2], [t[j][0], t[j][1], 12.4], [t[i][0], t[i][1], 12.4]], i === 0 ? [0, -1, 2] : i === 2 ? [0, 1, 2] : [-1, 0, 2]) }
  }

  // ===== The clock tower (Pegelturm) ========================================
  {
    const { x, y, h } = TW, top = 0.28 // the shaft leans in by 0.28 m to the clock stage
    const H = (z: number) => h - top * Math.max(0, Math.min(1, (z - 7.2) / 14.8))
    turnedSquare(tuff, x, y, [[h + 0.45, 0], [h + 0.45, 2.6], [h, 4.2], [h, 7.2], [H(22), 22], [H(22) + 0.12, 22.4], [H(22) + 0.12, 25.9]])
    turnedSquare(trim, x, y, [[H(22) + 0.4, 25.9], [H(22) + 0.4, 26.35]])
    turnedSquare(tuff, x, y, [[H(22) + 0.3, 26.35], [H(22) + 0.3, 27.5]])
    { const r = H(22) + 0.4, i = H(22) + 0.1, R = rect(x - r, x + r, y - r, y + r), I = rect(x - i, x + i, y - i, y + i)
      for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; poly(tuff, [[...R[k], 25.9] as V3, [...R[l], 25.9] as V3, [...I[l], 25.9] as V3, [...I[k], 25.9] as V3], [0, 0, -1]) } }
    // Corner knobs on the parapet.
    for (const [ex, ey] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) turnedSquare(tuff, x + ex * (h - 0.4), y + ey * (h - 0.4), [[0.42, 27.5], [0.42, 28.1], [0.15, 28.45]])
    const F = (r: number) => [face([x - r, y - r], [x + r, y - r]), face([x + r, y - r], [x + r, y + r]), face([x + r, y + r], [x - r, y + r]), face([x - r, y + r], [x - r, y - r])]
    const clock = F(H(22) + 0.12)
    clock.forEach((f) => {
      const c = f.L / 2
      f.disc(dark, c, 24.0, 1.4, 0.06, detail ? 28 : 14)
      f.disc(trim, c, 24.0, 1.28, 0.12, detail ? 28 : 14)
      if (detail) {
        for (let i = 0; i < 12; i++) {
          const t = Math.PI * i / 6, u: XZ = [Math.sin(t), Math.cos(t)], w = 0.05
          poly(dark, [[0.92, -w], [0.92, w], [1.18, w], [1.18, -w]].map(([r, e]) => f.P(c + u[0] * r + u[1] * e, 24.0 + u[1] * r - u[0] * e, 0.18)), f.N)
        }
        for (const [t, l, w] of [[0.35, 0.95, 0.05], [-1.9, 0.62, 0.07]]) { const u: XZ = [Math.sin(t), Math.cos(t)]; poly(dark, [[-0.15, -w], [-0.15, w], [l, w], [l, -w]].map(([r, e]) => f.P(c + u[0] * r + u[1] * e, 24.0 + u[1] * r - u[0] * e, 0.24)), f.N) }
      } else { f.panel(dark, c, 0.1, 24.0, 24.95, 0.18); f.panel(dark, c + 0.3, 0.6, 23.95, 24.05, 0.18) }
    })
    // Every opening follows the shaft's lean: a panel between two heights, d metres off the wall.
    const onShaft = (part: Part, k: number, s: number, w: number, z0: number, z1: number, d: number) => {
      const Q = (e: number, z: number) => { const f = F(H(z))[k]; return f.P(f.L / 2 + s + e, z, d) }
      poly(part, [Q(-w / 2, z0), Q(w / 2, z0), Q(w / 2, z1), Q(-w / 2, z1)], F(H(z0))[k].N)
    }
    for (const k of [0, 1, 2, 3]) {
      // The three louvre openings between stout colonettes over the hall's roof line.
      for (const e of [-1, 0, 1]) onShaft(dark, k, e * 1.15, 0.75, 11.6, 13.6, 0.06)
      if (detail) for (const e of [-1, 1]) { onShaft(tuff, k, e * 0.575, 0.3, 11.6, 13.6, 0.18); onShaft(tuff, k, e * 0.575, 0.42, 13.3, 13.6, 0.24) }
      const gauge = k === 0 || k === 2
      if (gauge) {
        // The tide gauge: a dark frame, white fields, dark figures' lines.
        onShaft(dark, k, 0.3, 1.9, 17.0, 20.0, 0.06)
        onShaft(trim, k, 0.3, 1.5, 17.25, 19.75, 0.12)
        for (const z of detail ? [18.05, 18.9] : [18.5]) onShaft(dark, k, 0.3, 1.5, z, z + 0.08, 0.18)
        if (k === 2) onShaft(dark, k, 0.3, 0.45, 21.0, 21.9, 0.06)
      } else { onShaft(trim, k, 0.2, 0.75, 17.3, 19.0, 0.06); onShaft(win, k, 0.2, 0.55, 17.4, 18.9, 0.12) }
    }
    // The oval window between two squat columns on the free east, north and south faces.
    for (const k of [0, 1, 2]) {
      const f = F(h)[k], c = f.L / 2, n = detail ? 20 : 10
      const oval = (part: Part, a: number, b: number, d: number) => poly(part, Array.from({ length: n }, (_, i) => f.P(c + a * Math.cos(2 * Math.PI * i / n), 5.9 + b * Math.sin(2 * Math.PI * i / n), d)), f.N)
      if (k !== 2) { oval(trim, 0.6, 1.2, 0.06); oval(win, 0.48, 1.08, 0.12); if (detail) { f.panel(trim, c, 0.05, 4.85, 6.95, 0.18); for (const z of [5.4, 6.4]) f.panel(trim, c, 0.9, z - 0.025, z + 0.025, 0.24) } }
      if (k !== 2) for (const e of [-1, 1]) {
        const q = f.P(c + e * 1.9, 0, 0.35)
        turnedSquare(tuff, q[0], q[1], [[0.02, 1.9], [0.62, 3.1], [0.62, 4.3]])
        turned(tuff, q[0], q[1], [[0.42, 4.3], [0.36, 6.6]], detail ? 10 : 6)
        turnedSquare(tuff, q[0], q[1], [[0.3, 6.6], [0.6, 6.6], [0.6, 7.2]])
      }
    }
    // The street door and the plinth's dark foot.
    { const f = F(h + 0.45)[2]; f.slab(dark, 0, f.L / 2 - 0.65, 0, 1.0, 0.06); f.slab(dark, f.L / 2 + 0.65, f.L, 0, 1.0, 0.06); f.panel(dark, f.L / 2, 1.1, 0.05, 2.4, 0.06) }
    // The lantern and the pointed copper cap with its ball finial.
    const m = detail ? 16 : 8
    turned(tuff, x, y, [[2.1, 27.5], [2.1, 27.9], [1.85, 27.95], [1.85, 30.1], [2.25, 30.35], [2.25, 30.6]], m)
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, r = 1.85 * Math.cos(Math.PI / m) + 0.06, c: XY = [x + r * Math.cos(a), y + r * Math.sin(a)], w = detail ? 0.3 : 0.42, t: XY = [-Math.sin(a) * w, Math.cos(a) * w]
      poly(dark, [[c[0] - t[0], c[1] - t[1], 28.2], [c[0] + t[0], c[1] + t[1], 28.2], [c[0] + t[0], c[1] + t[1], 29.8], [c[0] - t[0], c[1] - t[1], 29.8]], [Math.cos(a), Math.sin(a), 0])
    }
    turned(cop, x, y, [[2.4, 30.6], [2.3, 31.0], [1.55, 32.3], [0.85, 33.6], [0.3, 34.6], [0.22, 34.9]], m)
    { const r = 2.4, R0 = ringAt(x, y, r, 30.6, m); cop.cap(R0, false) }
    turned(tuff, x, y, [[0.22, 34.9], [0.45, 35.15], [0.45, 35.4], [0.2, 35.6]], 8)
  }

  // ===== The restaurant hall between the west gateway's pylons ==============
  {
    const g: XY[] = [[-78.4, -1.2], [-64.8, -2.0], [-63.8, 5.0], [-78.4, 5.0]]
    walls(dark, g, TERR, 10.6)
    for (const i of [0, 1, 3]) { // (the fourth side backs on to the stair houses)
      const f = face(g[i], g[(i + 1) % 4]), n = Math.max(1, Math.round(f.L / (detail ? 1.5 : 4))), st = f.L / n
      for (let k = 0; k < n; k++) {
        f.panel(win, st * (k + 0.5), st - 0.14, TERR + 0.3, 10.2)
        if (detail && (!k || k === n - 1)) f.edges(win, st * (k + 0.5), st - 0.14, TERR + 0.3, 10.2, 0.06, (k ? '' : 'l') + (k === n - 1 ? 'r' : ''))
      }
    }
    hip(brown, -78.8, -63.6, -2.3, 5.35, 10.6, 11.7, 1.4)
  }

  return { tuff, trim, cop, brown, win, dark }
}

// Colours sampled from the Steinwerder, Steven Lek and 2026 photos (olive
// grey-brown tuff, one stone from the hall to the tower), pulled up to palette
// lightness only.
const tuffMat: MaterialSpec = finish('lb-tuff', 0xa39374)
for (const detail of [false, true]) {
  const m = build(detail)
  const parts = [
    { part: m.tuff, material: tuffMat },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xe6e1d5 } },
    { part: m.cop, material: finish('lb-copper', 0x8ab9a1) },
    { part: m.brown, material: finish('lb-roof', 0x80766e) },
    { part: m.dark, material: finish('lb-bronze', 0x595049) },
    { part: m.win, material: { ...PALETTE.window, color: 0x3d4650 } },
  ]
  const name = detail ? 'hamburg-landungsbruecken.detail' : 'hamburg-landungsbruecken'
  const glb = writeGlb('hamburg-landungsbruecken', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
