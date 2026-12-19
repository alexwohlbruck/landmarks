/**
 * St. Pauli-Landungsbrücken, the reception building (Abfertigungsgebäude,
 * Raabe & Wöhlecke, 1907-1909, tuff stone): original procedural geometry,
 * CC0-1.0.
 * bun generators/hamburg-landungsbruecken.ts
 * Writes models/hamburg-landungsbruecken.glb (Low) and
 * models/hamburg-landungsbruecken.detail.glb (High: windows per storey and
 * opening, the terrace balustrades, the drums' windows, dormers, the
 * tower's corbels and corner knobs, voussoirs round the big arches).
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
 * 1.3 m into the map's slope, so the plinth course is drawn on the river
 * fronts only. Catalog elevation stays 0. terrain.ts check: ok, ok.
 *
 * What makes it the Landungsbrücken, and how each is drawn
 * 1. The long (205 m) low tuff hall on the quay with a roof terrace and a
 *    balustrade, its river front in five bays: arch portals to the bridges
 *    under the two domes and the two end blocks, and two gateways framed
 *    by tall stone pylons, with rows of arched and square windows between.
 * 2. The two domed towers: a square stone block over a bridge arch, a
 *    drum with a ring of windows, a green copper dome.
 * 3. The clock tower (Pegelturm) at the north-east corner: a square stone
 *    shaft with the tide gauge halfway up its river face, clocks on four
 *    faces high under a cornice, an octagonal lantern and a pointed green
 *    copper cap; its stone weathered darker than the hall. The shaft is
 *    7.2 m square (OSM 7.4 x 5.8 m; Steven Lek 3 shows it broad).
 * 4. The two end blocks: the west pavilion with its steep green copper
 *    hipped roof, dormers and a little domed corner turret; the east block
 *    with its brown metal hipped roof over a four-arch arcade.
 * 5. The modern infill between the domes (1970s-80s, dark bronze ribbon
 *    facade with a glazed top storey), and the small copper-roofed stair
 *    houses on the terrace.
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
 *   "Hamburg, Ehemaliges Abfertigungsgebäude der Landungsbrücken 07-11",
 *     Anastasiya Lvova, CC BY-SA 4.0 (the tuff's colour and texture)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Ehemaliges_Abfertigungsgebäude_der_Landungsbrücken_07.jpg
 *   "Landungsbrücken-HH-bei-Nacht", Juicebable, CC BY-SA 4.0 (night)
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken-HH-bei-Nacht.jpg
 *
 * Measured / published / estimated
 * - From OSM: the outline, the end blocks, the dome blocks, the drums
 *   (radius 6 m) and domes, the modern block and its glazed top, the
 *   terrace stair houses, the tower's place.
 * - From the orthophoto: the east block's hipped roof over x 64-84, the
 *   tower 6.4 m square, the west block's roof and turret.
 * - Measured on the Steinwerder photo (scale from OSM spacings, about
 *   0.09 m a pixel, levels counted up from the terrace parapet's 9 m from
 *   LoD2): pylons 14 m, dome tops 18.5-19 m, drum cornice 15 m, east block
 *   eaves 11.5 m and ridge 17 m (OSM 17 m), west block eaves 11.5 m and
 *   roof top 18.5 m (OSM says 16 m; the photo shows a steeper roof), the
 *   turret's dome to 25 m (OSM 25 m), the tower's cornice 27.5 m, lantern
 *   to 30 m, cap tip 35 m, clocks' centre 24.2 m, gauge 19.8-21.8 m.
 *   No published tower height was found; LoD2 truncates it at 25 m.
 * - Estimated from photos: every window and arch size, the arcade spacing
 *   on the street front, the pylons' and the gateways' shapes.
 * - Not modelled: sculpture and reliefs, lettering, the tide gauge's
 *   digits (a pale panel), the umbrellas and tents on the terrace.
 * - Night: windows and the arch portals' glazing glow. The night photo
 *   shows the building mostly dark, so no floodlight is set.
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
const TERR = 8.0, PARA = 9.0                      // terrace roof, parapet top
const WB = { x0: -116.6, x1: -100.0, y0: -1.3, y1: 10.7 } // west block
const EB = { x0: 64.0, x1: 83.4, y1: NY }        // east block (south = SY)
const TW = { x: 87.5, y: 5.8, h: 3.6 }            // the clock tower
const DOMES = [{ x: -36.6, y: 1.6, x0: -43.0, x1: -30.4 }, { x: 12.6, y: 1.5, x0: 6.7, x1: 17.4 }]
const PORTALS = [-71.5, 47.0]
const PYL = 6.0                                    // pylon centres from the portal axis

function build(detail: boolean) {
  const tuff = new Part()   // walls
  const trim = new Part()   // cornices, balustrades, dials, sills
  const cop = new Part()    // green copper
  const brown = new Part()  // brown metal roofs, the modern block's facade
  const win = new Part()    // windows and openings
  const deck = brown        // the terrace's paving and flat roofs read the same grey-brown
  const tower = new Part()  // the clock tower's darker stone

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
    return { L, P, N, at, panel, arch, archRing, disc, slab }
  }
  type Face = ReturnType<typeof face>

  /** A run of square windows: two storeys grouped in the low model, one per storey close up. */
  function squareBays(f: Face, x0: number, x1: number, n: number, rows: [number, number][], w = 2.2) {
    const s0 = f.at(x0), s1 = f.at(x1), step = (s1 - s0) / n
    for (let i = 0; i < n; i++) {
      const s = s0 + step * (i + 0.5)
      if (!detail) for (const [z0, z1] of rows) f.panel(win, s, w * 0.8, z0, z1)
      else {
        for (const [z0, z1] of rows) {
          for (const e of [-1, 1]) f.panel(win, s + e * w * 0.24, w * 0.36, z0, z1)
          f.panel(trim, s, w * 1.0, z0 - 0.22, z0, 0.1)
        }
        f.slab(tuff, s + step / 2 - 0.3, s + step / 2 + 0.3, 0.75, TERR - 0.55, 0.22)
      }
    }
  }
  /** A run of round-headed windows with small square ones under them. */
  function archBays(f: Face, x0: number, x1: number, n: number) {
    const s0 = f.at(x0), s1 = f.at(x1), step = (s1 - s0) / n
    for (let i = 0; i < n; i++) {
      const s = s0 + step * (i + 0.5)
      f.arch(win, s, 2.0, 3.6, 5.3)
      f.panel(win, s, 1.4, 1.1, 2.8)
      if (detail) {
        f.slab(tuff, s + step / 2 - 0.35, s + step / 2 + 0.35, 0.75, TERR - 0.55, 0.22)
        f.panel(trim, s, 0.12, 1.1, 2.8, 0.12)
        f.archRing(trim, s, 1.0, 1.3, 5.3, 0.12, 8)
        f.panel(trim, s, 0.12, 3.6, 6.3, 0.12)
        f.panel(trim, s, 2.6, 3.35, 3.6, 0.1)
      }
    }
  }
  /** The street front's arcade: tall round arches at the pavement. */
  function arcade(f: Face, x0: number, x1: number, n: number, w = 3.4, spring = 3.8) {
    const s0 = f.at(x0), s1 = f.at(x1), step = (s1 - s0) / n
    for (let i = 0; i < n; i++) {
      const s = s0 + step * (i + 0.5)
      f.arch(win, s, w, 0.05, spring)
      if (detail) f.archRing(trim, s, w / 2, w / 2 + 0.4, spring, 0.12, 8)
    }
  }

  // ===== The hall and its terrace ===========================================
  const OUT: XY[] = [
    [WB.x0, WB.y1], [WB.x1, WB.y1], [WB.x1, NY], [EB.x1, NY], [EB.x1, -1], [EB.x1 - 1.4, -14.83], [82.13, SY(82.13)],
    [WB.x1, SY(WB.x1)], [WB.x1, WB.y0], [WB.x0, WB.y0],
  ]
  // The lower hall: everything up to the terrace, plus a plinth course.
  walls(tuff, OUT, 0, TERR)
  cap(deck, OUT, TERR, true)
  // Parapets along both long fronts, between the end blocks.
  const south = face([-100.5, SY(-100.5)], [EB.x0, SY(EB.x0)])
  const north = face([EB.x0, NY], [WB.x1, NY])
  for (const f of [south, north]) {
    f.slab(trim, -0.1, f.L + 0.1, TERR - 0.55, TERR - 0.15, 0.27)      // cornice
    if (f === south) f.slab(trim, 0, f.L, 0.35, 0.75, 0.12)            // plinth course
    // The balustrade: a solid parapet in the low model, rail on posts close up.
    if (!detail) f.slab(tuff, 0, f.L, TERR, PARA, -0.4)
    else {
      f.slab(tuff, 0, f.L, TERR, TERR + 0.25, -0.4)
      f.slab(trim, 0, f.L, PARA - 0.18, PARA, -0.5)
      for (let s = 0.6; s < f.L - 0.3; s += 1.5) f.slab(tuff, s - 0.12, s + 0.12, TERR + 0.25, PARA - 0.18, -0.3)
    }
  }
  // South (river) front, west to east.
  squareBays(south, -100.0, -79.4, 6, [[1.5, 3.4], [4.3, 6.3]])
  archBays(south, -63.6, -43.0, 6)
  archBays(south, 17.4, 39.9, 6)
  squareBays(south, 54.1, EB.x0, 3, [[1.5, 3.4], [4.3, 6.3]])
  // North (street) front: arcades, west to east.
  arcade(north, -100.0, -79.4, 5)
  arcade(north, -63.6, -43.0, 5)
  arcade(north, 17.4, 39.9, 5)
  arcade(north, 54.1, EB.x0, 2)
  for (const f of [south, north]) {
    // Small windows over the arcade and over the arched rows, a band per section.
    if (f === north) for (const [x0, x1, n] of [[-100.0, -79.4, 5], [-63.6, -43.0, 5], [17.4, 39.9, 5], [54.1, EB.x0, 2]] as [number, number, number][]) {
      const s0 = f.at(x0), s1 = f.at(x1), step = (s1 - s0) / n
      for (let i = 0; i < n; i++) f.panel(win, s0 + step * (i + 0.5), 2.0, 5.6, 6.9)
    }
  }

  // ===== The two gateways with their pylons =================================
  for (const px of PORTALS) {
    for (const f of [south, north]) {
      const s = f.at(px)
      f.arch(win, s, 8.2, 0.05, 3.4)
      f.archRing(trim, s, 4.1, 4.75, 3.4, 0.12, detail ? 12 : 8)
      if (f === north) continue
      // The pylons: tall square piers standing out from the river front.
      for (const e of [-1, 1]) {
        const c = s + e * PYL, q = f.P(c, 0, 0.25)
        turnedSquare(tuff, q[0], q[1], [[0.95, 0], [0.95, 13.4]])
        turnedSquare(trim, q[0], q[1], [[1.1, 13.4], [1.1, 13.75]])
        turnedSquare(tuff, q[0], q[1], [[1.0, 13.75], [0.25, 14.6]])
        if (detail) turnedSquare(trim, q[0], q[1], [[1.1, TERR - 0.55], [1.1, TERR - 0.15]])
      }
      // The bridge wall between the pylons over the parapet, with a segmental top.
      const n = detail ? 10 : 6, pts: V3[] = [f.P(s - PYL + 0.95, PARA, 0.2), f.P(s + PYL - 0.95, PARA, 0.2)]
      for (let i = 0; i <= n; i++) {
        const u = -1 + 2 * (1 - i / n)
        pts.push(f.P(s + u * (PYL - 0.95), PARA + 0.4 + 1.2 * (1 - u * u), 0.2))
      }
      poly(tuff, pts, f.N)
      const back = pts.map(([x, y, z]): V3 => [x - f.N[0] * 0.6, y - f.N[1] * 0.6, z])
      poly(tuff, back, [-f.N[0], -f.N[1], 0])
      for (let i = 2; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], c = back[i + 1], d = back[i]
        poly(tuff, [a, b, c, d], [0, 0, 1])
      }
    }
  }
  /** A square-sectioned stack, [half width, height] steps, closed on top. */
  function turnedSquare(part: Part, x: number, y: number, steps: [number, number][]) {
    part.loft(steps.map(([r, z]) => [[x - r, y - r, Z(z)], [x + r, y - r, Z(z)], [x + r, y + r, Z(z)], [x - r, y + r, Z(z)]] as V3[]))
    const [r, z] = steps[steps.length - 1]
    if (r > 0.04) part.cap([[x - r, y - r, Z(z)], [x + r, y - r, Z(z)], [x + r, y + r, Z(z)], [x - r, y + r, Z(z)]], true)
  }

  // ===== The domed towers ===================================================
  for (const d of DOMES) {
    // The stone block over the bridge arch, a little above the parapet.
    const ring: XY[] = [[d.x0, SY(d.x0)], [d.x1, SY(d.x1)], [d.x1, NY], [d.x0, NY]]
    walls(tuff, ring, TERR - 0.2, 10.6)
    cap(deck, ring, 10.6, true)
    const fs = face([d.x0, SY(d.x0)], [d.x1, SY(d.x1)]), fn = face([d.x1, NY], [d.x0, NY])
    for (const f of [fs, fn]) {
      const s = f.L / 2
      f.arch(win, s, 7.4, 0.05, 3.6)
      f.archRing(trim, s, 3.7, 4.3, 3.6, 0.12, detail ? 12 : 8)
      f.slab(trim, -0.15, f.L + 0.15, 10.3, 10.75, 0.2)
      // Corner piers.
      for (const c of [0.8, f.L - 0.8]) f.slab(tuff, c - 0.8, c + 0.8, 0, 10.3, 0.33)
    }
    // Drum, cornice, dome.
    turned(tuff, d.x, d.y, [[6.0, 10.6], [6.0, 14.6]], detail ? 20 : 14)
    turned(trim, d.x, d.y, [[6.0, 14.6], [6.35, 14.85], [6.35, 15.25], [5.9, 15.25]], detail ? 20 : 14)
    const prof: [number, number][] = []
    const R = 5.8, H = 3.6, m = detail ? 8 : 5
    for (let i = 0; i <= m; i++) {
      const a = (Math.PI / 2) * i / m
      prof.push([Math.max(R * Math.cos(a), 0.0), 15.25 + H * Math.sin(a)])
    }
    prof[prof.length - 1][0] = 0.7
    turned(cop, d.x, d.y, prof, detail ? 20 : 14, true)
    turned(cop, d.x, d.y, [[0.7, prof[prof.length - 1][1]], [0.45, 19.2], [0.1, 19.5]], 8)
    // The drum's windows: a ring of square lights.
    const nw = detail ? 12 : 8
    for (let i = 0; i < nw; i++) {
      const a = (i + 0.5) * 2 * Math.PI / nw, w = detail ? 1.2 : 1.8
      const c: XY = [d.x + 6.04 * Math.cos(a), d.y + 6.04 * Math.sin(a)], t: XY = [-Math.sin(a), Math.cos(a)]
      poly(win, [[c[0] - t[0] * w / 2, c[1] - t[1] * w / 2, 12.1], [c[0] + t[0] * w / 2, c[1] + t[1] * w / 2, 12.1],
        [c[0] + t[0] * w / 2, c[1] + t[1] * w / 2, 14.0], [c[0] - t[0] * w / 2, c[1] - t[1] * w / 2, 14.0]], [Math.cos(a), Math.sin(a), 0])
    }
  }

  // ===== The modern infill between the domes ================================
  {
    const x0 = DOMES[0].x1, x1 = DOMES[1].x0
    const ring: XY[] = [[x0, SY(x0)], [x1, SY(x1)], [x1, NY], [x0, NY]]
    walls(tuff, ring, TERR - 0.2, 10.2)
    cap(deck, ring, 10.2, true)
    for (const f of [face([x0, SY(x0)], [x1, SY(x1)]), face([x1, NY], [x0, NY])]) {
      // Bronze ribbon facade: dark panels across the two upper storeys, glazed at the pavement.
      f.slab(brown, 0.3, f.L - 0.3, 3.6, 10.0, 0.15)
      if (!detail) { f.panel(win, f.L / 2, f.L - 1.4, 4.2, 6.2, 0.21); f.panel(win, f.L / 2, f.L - 1.4, 7.2, 9.2, 0.21) }
      else for (let s = 1.2; s < f.L - 1; s += 1.6) { f.panel(win, s + 0.6, 1.25, 4.2, 6.2, 0.21); f.panel(win, s + 0.6, 1.25, 7.2, 9.2, 0.21) }
      f.panel(win, f.L / 2, f.L - 1.2, 0.3, 3.2, 0.06)
    }
    // The glazed top storey, set back.
    const g: XY[] = [[-26.5, -5.2], [2.75, -7.5], [2.75, 6.8], [-26.5, 6.8]]
    walls(brown, g, 10.2, 13.2)
    cap(deck, g, 13.2, true)
    for (let i = 0; i < 4; i++) {
      const a = g[i], b = g[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = face(a, b)
      if (detail) for (let s = 0.9; s < L - 0.9; s += 1.8) f.panel(win, s + 0.45, 1.4, 10.7, 12.6)
      else f.panel(win, L / 2, L - 1.2, 10.9, 12.5)
    }
  }

  // ===== The west block =====================================================
  {
    const { x0, x1, y0, y1 } = WB
    box(tuff, x0, x1, y0, y1, 0, 11.5)
    const fs = face([x0, y0], [x1, y0]), fn = face([x1, y1], [x0, y1]), fw = face([x0, y1], [x0, y0]), fe = face([x1, y0], [x1, y1])
    for (const f of [fs, fn, fw, fe]) {
      f.slab(trim, -0.15, f.L + 0.15, 11.2, 11.7, 0.3)
      if (f === fs) f.slab(trim, 0.08, f.L - 0.08, 0.35, 0.75, 0.12)
      f.slab(trim, -0.15, f.L + 0.15, 7.6, 7.92, 0.15)
      for (const c of [0.7, f.L - 0.7]) f.slab(tuff, c - 0.7, c + 0.7, 0, 11.2, 0.22)
    }
    // River front: the bridge arch and a row of windows over it.
    fs.arch(win, fs.L / 2, 8.4, 0.05, 3.0)
    fs.archRing(trim, fs.L / 2, 4.2, 4.85, 3.0, 0.12, detail ? 12 : 8)
    for (const f of [fs, fn]) for (let i = 0; i < 5; i++) {
      const s = f.L / 2 + (i - 2) * 2.4
      if (detail) f.panel(win, s, 1.3, 8.5, 10.6)
      else if (i % 2 === 0) f.panel(win, s + (i === 0 ? 1.2 : i === 4 ? -1.2 : 0), i === 2 ? 1.3 : 3.7, 8.5, 10.6)
    }
    // Street and end fronts.
    fn.arch(win, fn.L / 2, 5.6, 0.05, 3.6)
    fw.arch(win, fw.L / 2, 5.0, 0.05, 3.4)
    fe.arch(win, fe.L / 2, 4.0, 0.05, 3.2)
    for (const f of [fw, fe]) for (const e of [-1, 0, 1]) f.panel(win, f.L / 2 + e * 3, 1.3, 8.5, 10.6)
    fw.arch(win, fw.L / 2, 1.0, 5.2, 6.2)
    // The steep green copper roof, with dormers.
    hip(cop, x0 - 0.35, x1 + 0.35, y0 - 0.35, y1 + 0.35, 11.7, 18.3, 0)
    const dorm = (x: number, y: number, ny: number) => {
      // A small gabled dormer facing ±y, its window on the face.
      const w = 1.5, dd = 1.6
      const yf = y, yb = y - ny * dd
      for (const xx of [x - w / 2, x + w / 2]) poly(cop, [[xx, yf, 12.7], [xx, yb, 13.9], [xx, yb, 14.6], [xx, yf, 14.6]], [xx < x ? -1 : 1, 0, 0])
      poly(tuff, [[x - w / 2, yf, 12.7], [x + w / 2, yf, 12.7], [x + w / 2, yf, 14.6], [x, yf, 15.3], [x - w / 2, yf, 14.6]], [0, ny, 0])
      poly(win, [[x - w * 0.32, yf + ny * 0.06, 13.0], [x + w * 0.32, yf + ny * 0.06, 13.0], [x + w * 0.32, yf + ny * 0.06, 14.3], [x - w * 0.32, yf + ny * 0.06, 14.3]], [0, ny, 0])
      for (const e of [-1, 1]) poly(cop, [[x + e * (w / 2 + 0.15), yf + ny * 0.1, 14.5], [x, yf + ny * 0.1, 15.4], [x, yb, 15.4], [x + e * (w / 2 + 0.15), yb, 14.5]], [e * 0.6, 0, 1])
    }
    const xs = detail ? [-112.6, -110.2, -107.8, -105.4, -103.0] : [-111.4, -108.3, -105.2]
    for (const x of xs) { dorm(x, y0 + 1.3, -1); dorm(x, y1 - 1.3, 1) }
    // The domed corner turret at the north-west.
    const tx = -114.0, ty = 8.7
    turnedSquare(tuff, tx, ty, [[1.95, 11.5], [1.95, 19.6]])
    turnedSquare(trim, tx, ty, [[2.1, 19.6], [2.1, 20.0]])
    turned(tuff, tx, ty, [[1.55, 20.0], [1.55, 22.6]], detail ? 12 : 8)
    const tp: [number, number][] = []
    for (let i = 0; i <= 4; i++) { const a = (Math.PI / 2) * i / 4; tp.push([Math.max(1.75 * Math.cos(a), 0.25), 22.6 + 1.9 * Math.sin(a)]) }
    turned(cop, tx, ty, tp, detail ? 12 : 8, true)
    turned(cop, tx, ty, [[0.25, 24.5], [0.06, 25.2]], 6)
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2
      const c: XY = [tx + 1.57 * Math.cos(a), ty + 1.57 * Math.sin(a)], t: XY = [-Math.sin(a), Math.cos(a)]
      poly(win, [[c[0] - t[0] * 0.4, c[1] - t[1] * 0.4, 20.6], [c[0] + t[0] * 0.4, c[1] + t[1] * 0.4, 20.6], [c[0] + t[0] * 0.4, c[1] + t[1] * 0.4, 22.1], [c[0] - t[0] * 0.4, c[1] - t[1] * 0.4, 22.1]], [Math.cos(a), Math.sin(a), 0])
    }
  }

  // ===== The east block =====================================================
  {
    const x0 = EB.x0, x1 = EB.x1, yN = EB.y1
    const ring: XY[] = [[x0, SY(x0)], [82.13, SY(82.13)], [x1 - 1.4, -14.83], [x1, -1], [x1, yN], [x0, yN]]
    walls(tuff, ring, 0, 11.4)
    const fs = face([x0, SY(x0)], [82.13, SY(82.13)]), fe = face([x1 - 1.4, -14.83], [x1, -1]), fn = face([x1, yN], [x0, yN])
    for (const f of [fs, fe, fn]) {
      f.slab(trim, -0.15, f.L + 0.15, 11.0, 11.5, 0.3)
      if (f === fs) f.slab(trim, 0, f.L, 0.35, 0.75, 0.12)
      f.slab(trim, -0.05, f.L + 0.05, 7.3, 7.65, 0.15)
    }
    // River front: two storeys of windows, then the bridge arch.
    const sArch = fs.at(78.4)
    fs.arch(win, sArch, 6.6, 0.05, 3.3)
    fs.archRing(trim, sArch, 3.3, 3.9, 3.3, 0.12, detail ? 12 : 8)
    const s0 = fs.at(65.2), s1 = fs.at(73.6)
    for (let i = 0; i < 2; i++) {
      const s = s0 + (s1 - s0) * (i + 0.5) / 2
      if (!detail) fs.panel(win, s, 3.0, 1.5, 6.3)
      else for (const [a, b] of [[1.5, 3.4], [4.3, 6.3]]) for (const e of [-1, 1]) fs.panel(win, s + e * 0.75, 1.2, a, b)
    }
    // The upper storey's windows on every front.
    const upper = (f: Face, n: number, from: number, to: number) => {
      for (let i = 0; i < n; i++) {
        const s = from + (to - from) * (i + 0.5) / n
        if (!detail) f.panel(win, s, 2.4, 8.3, 10.5)
        else { for (const e of [-1, 0, 1]) f.panel(win, s + e * 0.78, 0.66, 8.3, 10.5); f.panel(trim, s, 2.6, 8.05, 8.3, 0.1) }
      }
    }
    upper(fs, 5, 0.8, fs.L - 0.8)
    upper(fe, 4, 0.6, fe.L - 0.6)
    upper(fn, 4, 7.0, fn.L - 0.6)
    // East front: the four-arch arcade.
    for (let i = 0; i < 4; i++) {
      const s = 0.6 + (fe.L - 1.2) * (i + 0.5) / 4
      fe.arch(win, s, 2.9, 0.05, 4.0)
      if (detail) fe.archRing(trim, s, 1.45, 1.85, 4.0, 0.12, 8)
    }
    // Street front: the big gateway beside the tower, and two arches.
    const sg = fn.at(80.0)
    fn.arch(win, sg, 4.6, 0.05, 5.0)
    fn.archRing(trim, sg, 2.3, 2.9, 5.0, 0.12, detail ? 10 : 8)
    for (const x of [74.0, 69.0]) fn.arch(win, fn.at(x), 3.0, 0.05, 3.8)
    // The brown metal hipped roof, a monitor on top, a chimney.
    hip(brown, x0 - 0.3, x1 + 0.3, SY(x1) - 0.3, yN + 0.3, 11.5, 16.4, 1.2)
    box(brown, 70.5, 77.0, -9.5, 2.5, 15.4, 17.0)
    box(tuff, 72.6, 73.6, 1.5, 2.56, 15.0, 18.4)
    if (detail) box(tuff, 79.5, 80.3, -3.0, -2.2, 14.0, 17.4)
  }

  // ===== The clock tower (Pegelturm) ========================================
  {
    const { x, y, h } = TW
    const cx0 = x - h, cx1 = x + h, cy0 = y - h, cy1 = y + h
    turnedSquare(tower, x, y, [[h + 0.35, 0], [h + 0.35, 2.6], [h, 3.1], [h, 25.6]])
    turnedSquare(trim, x, y, [[h + 0.3, 25.6], [h + 0.3, 26.6], [h + 0.1, 26.6]])
    turnedSquare(tower, x, y, [[h + 0.1, 26.6], [h + 0.1, 27.5], [1.0, 27.5]])
    // Corner knobs on the parapet.
    for (const [ex, ey] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) turnedSquare(tower, x + ex * (h - 0.25), y + ey * (h - 0.25), [[0.42, 27.5], [0.42, 28.3], [0.1, 28.8]])
    const faces = [face([cx0, cy0], [cx1, cy0]), face([cx1, cy0], [cx1, cy1]), face([cx1, cy1], [cx0, cy1]), face([cx0, cy1], [cx0, cy0])]
    faces.forEach((f, k) => {
      // Clock dial: a pale disc in a dark ring.
      f.disc(win, h, 24.2, 1.25, 0.06, detail ? 20 : 14)
      f.disc(trim, h, 24.2, 1.05, 0.12, detail ? 20 : 14)
      if (detail) {
        f.panel(win, h, 0.12, 24.2, 25.0, 0.18)
        f.panel(win, h + 0.25, 0.5, 24.15, 24.27, 0.18)
        // Corbel band under the clock stage and slit windows.
        for (let i = 0; i < 5; i++) f.slab(tower, 0.7 + i * (f.L - 1.4) / 4 - 0.25, 0.7 + i * (f.L - 1.4) / 4 + 0.25, 13.4, 14.4, 0.25)
        f.slab(tower, 0.2, f.L - 0.2, 14.4, 14.8, 0.3)
        f.panel(win, h, 0.7, 16.0, 17.6)
      } else f.slab(tower, 0.2, f.L - 0.2, 13.6, 14.6, 0.25)
      f.arch(win, h, 0.8, 9.0, 9.8, 0.06, 6)
      if (k === 0) {
        // The tide gauge, halfway up the river face.
        f.panel(win, h, 1.9, 19.7, 21.9, 0.06)
        f.panel(trim, h, 1.5, 19.95, 21.65, 0.12)
        if (detail) for (const z of [20.5, 21.1]) f.panel(win, h, 1.5, z, z + 0.08, 0.18)
      }
      if (k === 2) f.arch(win, h, 1.8, 0.05, 2.0)
    })
    // The octagonal lantern and the pointed copper cap.
    turned(tower, x, y, [[1.95, 27.5], [1.95, 30.1]], 8)
    const nl = 8
    for (let i = 0; i < nl; i++) {
      const a = i * 2 * Math.PI / nl, c: XY = [x + 1.862 * Math.cos(a), y + 1.862 * Math.sin(a)], t: XY = [-Math.sin(a), Math.cos(a)]
      poly(win, [[c[0] - t[0] * 0.35, c[1] - t[1] * 0.35, 28.1], [c[0] + t[0] * 0.35, c[1] + t[1] * 0.35, 28.1], [c[0] + t[0] * 0.35, c[1] + t[1] * 0.35, 29.6], [c[0] - t[0] * 0.35, c[1] - t[1] * 0.35, 29.6]], [Math.cos(a), Math.sin(a), 0])
    }
    turned(trim, x, y, [[1.95, 30.1], [2.3, 30.3], [2.3, 30.55]], 8)
    turned(cop, x, y, [[2.3, 30.55], [1.6, 31.6], [0.9, 33.1], [0.2, 34.7]], 8)
    turned(cop, x, y, [[0.2, 34.7], [0.32, 35.0], [0.08, 35.6]], 6)
  }

  // ===== Stair houses and the west hall on the terrace ======================
  {
    // West group (OSM 697589996, 697589999, 697590000) and the hall behind it (697590001).
    for (const [a, b, yc] of [[-78.7, -63.2, 0], [40.8, 56.3, 0]] as [number, number, number][]) {
      const y0 = 5.5, y1 = 8.9, m0 = a + 3.6, m1 = b - 3.6
      for (const [p, q] of [[a, m0], [m1, b]]) {
        box(tuff, p, q, y0, y1, TERR, TERR + 2.6)
        hip(cop, p - 0.2, q + 0.2, y0 - 0.2, y1 + 0.2, TERR + 2.6, TERR + 4.2, 0)
      }
      box(tuff, m0, m1, y0 + 0.2, y1 - 0.2, TERR, TERR + 2.0)
      // A barrel roof across the middle house.
      const n = detail ? 8 : 5
      for (let i = 0; i < n; i++) {
        const a0 = Math.PI * i / n, a1 = Math.PI * (i + 1) / n, r = (y1 - y0) / 2, yc2 = (y0 + y1) / 2
        poly(cop, [[m0, yc2 - r * Math.cos(a0), TERR + 2.0 + 0.9 * Math.sin(a0)], [m1, yc2 - r * Math.cos(a0), TERR + 2.0 + 0.9 * Math.sin(a0)],
          [m1, yc2 - r * Math.cos(a1), TERR + 2.0 + 0.9 * Math.sin(a1)], [m0, yc2 - r * Math.cos(a1), TERR + 2.0 + 0.9 * Math.sin(a1)]], [0, -Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2)])
      }
      for (const xx of [m0, m1]) {
        const pts: V3[] = []
        for (let i = 0; i <= n; i++) { const t = Math.PI * i / n; pts.push([xx, (y0 + y1) / 2 - (y1 - y0) / 2 * Math.cos(t), TERR + 2.0 + 0.9 * Math.sin(t)]) }
        poly(tuff, pts, [xx === m0 ? -1 : 1, 0, 0])
      }
      if (detail) for (const xx of [a + 1.8, b - 1.8]) { poly(win, [[xx - 0.6, y0 - 0.06, TERR + 0.2], [xx + 0.6, y0 - 0.06, TERR + 0.2], [xx + 0.6, y0 - 0.06, TERR + 2.1], [xx - 0.6, y0 - 0.06, TERR + 2.1]], [0, -1, 0]) }
      void yc
    }
    // The west hall's brown roof between the gateway's pylons.
    box(tuff, -78.6, -64.4, -1.6, 5.3, TERR, TERR + 1.1)
    hip(brown, -78.9, -64.1, -1.9, 5.5, TERR + 1.1, TERR + 3.3, 0.6)
  }

  return { tuff, trim, cop, brown, win, tower }
}

// Colours sampled from the Steinwerder, Steven Lek and 2026 photos (olive grey-brown
// tuff, the tower's weathered darker), pulled up to palette lightness only.
const tuffMat: MaterialSpec = finish('lb-tuff', 0x9c8d72)
for (const detail of [false, true]) {
  const m = build(detail)
  const parts = [
    { part: m.tuff, material: tuffMat },
    { part: m.tower, material: finish('lb-tower-stone', 0x7f7260) },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xd6cbb6 } },
    { part: m.cop, material: finish('lb-copper', 0x8ab9a1) },
    { part: m.brown, material: finish('lb-roof', 0x80766e) },
    { part: m.win, material: { ...PALETTE.window, color: 0x3d4650 } },
  ]
  const name = detail ? 'hamburg-landungsbruecken.detail' : 'hamburg-landungsbruecken'
  const glb = writeGlb('hamburg-landungsbruecken', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
