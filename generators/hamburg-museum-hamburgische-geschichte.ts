/**
 * Museum für Hamburgische Geschichte (hamburgmuseum), Holstenwall 24,
 * Hamburg-Neustadt: Fritz Schumacher's red-brick museum of 1914-22 on the
 * old Henricus bastion by the Wallanlagen, with its octagonal brick clock
 * tower on the steep hipped roof of the entrance hall, and the glass grid
 * shell over the L-shaped courtyard (von Gerkan, Marg und Partner with Jörg
 * Schlaich, 1989).
 * One building as OSM maps it (way/34766557). Original procedural geometry,
 * CC0-1.0.
 *
 * bun generators/hamburg-museum-hamburgische-geschichte.ts
 * Writes models/hamburg-museum-hamburgische-geschichte.glb (Low) and
 * models/hamburg-museum-hamburgische-geschichte.detail.glb (High).
 *
 * Model frame: x, y, z metres, z up, turned to the catalog bearing 346.8:
 * the OSM outline's edges run at 76.9 / 166.8 deg, so +y ("north") points
 * 346.8 deg (NNW) along the west front and +x ("east") points 76.8 deg, out
 * of the entrance toward the Holstenwall. Origin = the area centroid of
 * way/34766557: 9.973261 E, 53.551107 N. All "north/south/east/west" below
 * are in this frame.
 *
 * What makes it the Hamburg Museum, and how each is drawn
 * 1. The octagonal brick tower on the ridge of the entrance hall's roof: a
 *    chamfered square base with the gilt clock toward the entrance, a lower
 *    stage of round-arched windows, a slate ledge, an upper stage of oval
 *    windows, a cornice and a dark slate bell roof with the ship weathervane
 *    (the vane in the detail model). The roof is slate-black, not copper:
 *    every photo (2006-2015) shows dark grey slate.
 * 2. The steep dark tiled hipped roofs over dark red-brown clinker brick, the
 *    hall roof flared at the eaves like a bell.
 * 3. The entrance court on the east: the hall front between two projecting
 *    two-storey wings with steep roofs and a stone-framed window bay on each
 *    end, with its stone portal and balcony, two oval windows, a tiled pent
 *    roof, an attic storey with statue groups and two eyebrow dormers.
 * 4. The south front of the hall: four tall windows between statues and the
 *    pedimented dormer with the Hamburg arms under the tower.
 * 5. The glass roof over the L-shaped court: one continuous grid shell. A
 *    barrel over the long arm and a lower one over the short arm (17 and 14 m
 *    between the walls), swelling into a dome where they meet. Its edge lies
 *    on the ranges' tiled court slopes just above the eaves; at the north and
 *    south the barrel runs straight on until the tiles cut it, which gives
 *    the arched ends seen in the court photo and the round ends of the
 *    orthophoto. The form is that of an inflated skin over the L (h with
 *    lap h = -q, zero on the edge). Square grid of about 1.17 m as pale bars
 *    in the detail model, a few bold arches in the low one; the real bracing
 *    cables are left out. A tiled half cone closes the short arm's east end
 *    against a flat pale roof before the hall.
 * 6. The ranges round the court as one joined roof (joinedRoof): court slopes
 *    from one eave level, a mansard on the outer sides, ridges, hips and
 *    valleys as the planes' own intersections.
 * Secondary: the west front on the park (a long hall with five triple
 *    windows, five eyebrow dormers and a portal at either end), the
 *    north range with its mansard, three-light dormers and statues in niches,
 *    the stair tower's gable and the hall's hipped north pavilion with its
 *    pediment, balconies and blind stone portal, the south range with the
 *    arcade of the Villa Rücker in its taller middle, white-framed windows throughout.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: outline way/34766557 (plan,
 *   every jog of the walls) and the glass-roof part way/161885298
 *   (building:part, building:roof=glass), drawn about 2.5 m south-west of where the
 *   orthophoto shows the glass, so the glass follows the orthophoto.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm, "DOP Zeitreihe belaubt"),
 *   Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt:
 *   the roof plan (every ridge, hip and valley, turned into this frame with
 *   the grid convergence 0.78 deg), the tower's position on the hall ridge
 *   (26.75, 10.75) and its eaves (6.5 m across), the glass roof's outline
 *   (long arm 17.7 m wide, short arm 13.9 m, straight east end, tiled half
 *   cone beyond it), the dormers, the roof colour. The roofs lie about 0.7 m
 *   east and 0.9 m north of the OSM walls in it; that is taken off.
 * - gmp (https://www.gmp.de/de/projekte/410/) and sbp (project page and the
 *   data sheet of 2012 on web.archive.org): two barrel shells and a
 *   transition dome over an L of 1000 m2, spans 14 and 17 m, square grid
 *   1.17 m of 60 x 40 mm flat bars, diagonal cables, single glazing. Their
 *   photos were looked at only.
 * - LGV LoD2-DE building heights (api.hamburg.de lod2_hamburg, same licence):
 *   35.7 m over the lowest ground at its foot (20.8 m DHHN2016). With the
 *   hall ridge of 31 m below that puts the entrance's street about 4.5 m
 *   over the lowest ground: the bastion falls away from the Holstenwall.
 * - Map terrain: Mapterhorn z15 via tools/terrain.ts (see Ground).
 * - Published (https://de.wikipedia.org/wiki/Museum_f%C3%BCr_Hamburgische_Geschichte):
 *   Fritz Schumacher, built 1914-22 on the Henricus bastion, turned 45 deg
 *   to the Holstenwall; courtyard glass roof added later on the friends'
 *   initiative; closed for renovation until the end of 2028.
 * - Photos (Wikimedia Commons, Flickr), opened and compared:
 *   "Hh-hamburgmuseum", Staro1, CC BY-SA 3.0 (entrance front and tower, 2006)
 *     https://commons.wikimedia.org/wiki/File:Hh-hamburgmuseum.jpg
 *   "Hamburgmuseum.Haupteingang.wmt", Wolfgang Meinhart, CC BY-SA 3.0 (entrance court, 2011)
 *     https://commons.wikimedia.org/wiki/File:Hamburgmuseum.Haupteingang.wmt.JPG
 *   "Hamburg-museum-2005-09", Cts, CC BY-SA 3.0 (entrance front and tower)
 *     https://commons.wikimedia.org/wiki/File:Hamburg-museum-2005-09.png
 *   "Museum für Hamburgische Geschichte, Hamburg, Deutschland IMG 5426 edit",
 *     Christoph Braun, CC0 (entrance under scaffolding, 2012)
 *     https://commons.wikimedia.org/wiki/File:Museum_f%C3%BCr_Hamburgische_Geschichte,_Hamburg,_Deutschland_IMG_5426_edit.jpg
 *   "Hh-hamburgmuseum-sued", Staro1, CC BY-SA 3.0 (hall south front, dormer, tower)
 *     https://commons.wikimedia.org/wiki/File:Hh-hamburgmuseum-sued.jpg
 *   "Hamburg Museum, Hamburg P1994.314-1 original", Johann Hinrich W. Hamann,
 *     public domain (hall south front, after 1918)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Museum,_Hamburg_P1994.314-1_original.jpg
 *   "Holstenwall 24 (Hamburg-Neustadt).Südgiebel/.Turm.1/.Turm.3/.Nordfassade/
 *     .Nordgiebel (links)/.Nordgiebel (rechts)", Ajepbah, CC BY-SA 3.0 de (2015)
 *     https://commons.wikimedia.org/wiki/Category:Exterior_of_the_Museum_f%C3%BCr_Hamburgische_Geschichte
 *   "Museum für Hamburgische Geschichte Rückseite", Christoph Braun, CC0 (north panorama, 2011)
 *     https://commons.wikimedia.org/wiki/File:Museum_f%C3%BCr_Hamburgische_Geschichte_R%C3%BCckseite.jpg
 *   "Hamburg-Museum Rückseite in Planten un Blomen", Pauli-Pirat, CC BY-SA 4.0 (west front)
 *     https://commons.wikimedia.org/wiki/File:Hamburg-Museum_R%C3%BCckseite_in_Planten_un_Blomen.JPG
 *   "Hamburg Museum", Reading Tom, CC BY 2.0 (west front)
 *     https://www.flickr.com/photos/16801915@N06/5370380363
 *   "Hamburgmuseum.innenhof.wmt", Wolfgang Meinhart, CC BY-SA 3.0 (the court from the south under the glass:
 *     one eave level all round, the shell's arched edge on the north range's tiles, its lattice)
 *     https://commons.wikimedia.org/wiki/File:Hamburgmuseum.innenhof.wmt.JPG
 *   "MHG Rückerfassade", UweRohwedder, CC BY-SA 4.0 (south range, 2019)
 *     https://commons.wikimedia.org/wiki/File:MHG_R%C3%BCckerfassade.jpg
 *   "Bundesarchiv B 145 Bild-P066318", Köhler, CC BY-SA 3.0 de (the same, about 1930)
 *     https://commons.wikimedia.org/wiki/File:Bundesarchiv_B_145_Bild-P066318,_Hamburg,_Museum_f%C3%BCr_Hamburgische_Geschichte.jpg
 *   "Museum für Hamburgische Geschichte", andreasdantz, CC BY 2.0 (the blank lettered wall of the north-east wing)
 *     https://www.flickr.com/photos/29481208@N08/3624966783
 *   "Museum Hamburger Geschichte - panoramio", hh oldman, CC BY 3.0 (the same wall)
 *     https://commons.wikimedia.org/wiki/File:Museum_Hamburger_Geschichte_-_panoramio.jpg
 * - Look-only: "Hamburg-090613-0172-DSC 8269-Museum-Hamburger-Geschichte",
 *   Mbdortmund, GFDL 1.2 (a frontal view of the entrance; looked at, not
 *   relied on).
 *
 * Ground. The drawn ground is a hump: 4.2 m over its lowest point at the main
 * entrance, 3.7 on the north, 2.7 on the west, 0 at the south corners. The
 * street datum stands LIFT = 4.4 m over y = 0, the smallest that shows the
 * main entrance whole with its upper steps; the walls run down to y = 0 in
 * their own brick, so 1-2 m more wall shows on the north and west and up to
 * 4.4 m on the south, and every outer door has steps down to the drawn
 * ground (real at the entrance and the side doors, extended on the west). Nothing stays hidden. Catalog elevation stays 0.
 *
 * Heights (z over the street datum, estimated from the photos)
 * - The court's eave 17.0 on all sides (court photo: one level, 17.6 m over
 *   its floor by the 17 m arm). Court slopes 1.22 (51 deg), the south one
 *   1.03: from where the glass, 4.3-4.7 m high, meets the tiles in the
 *   orthophoto and the court photo. That gives the ranges' ridges 23.6 and
 *   the west hall's 27.0, which agrees with the west photos once their
 *   perspective is allowed for (hall ridge 10 m, side ridges 7 m over the
 *   eave).
 * - The glass: crown 4.7 over its foot in the long arm (22.0), 3.5 in the
 *   short one, 6.1 in the corner (23.5): computed form, +-0.7 m.
 * - Hall block eave 15.5, ridge 31.0; the north pavilion's eave 16.9, ridge 27.2
 *   (it dies into the hall's hip 7.7 m up the slope in the orthophoto),
 *   balconies 10.6; tower base top 32.6, shaft to 37.8,
 *   roof apex 40.9, vane to 43.4: from the entrance photos, scaled by the
 *   14.6 m entrance front (OSM) and checked with a perspective warp of the
 *   render to the photo (SCRATCH/persp.ts); the tower's stages in proportion
 *   to its 5.2 m shaft (orthophoto) from the Ajepbah close-ups.
 * - The ranges' outer eave 13.5, mansard curb 17.4: from the
 *   Nordfassade photo (storeys in proportion to the 2.2 m window pairs).
 * - South range's middle eave 16.9, ridge 23.9; link eave 16.5; the entrance
 *   court's wings two storeys, eave 11.1 level with the pent roof over the
 *   portal, ridge 20.6 (both entrance photos); stair tower eave 19.0, ridge 23.5: from photos and the
 *   orthophoto's hip geometry (slopes 40-50 deg).
 * - Windows, doors, dormers: from the photos above, in proportion.
 *
 * Doubts
 * - Every height is photo-scaled (+-1.5 m).
 * - The east range's yard front is unphotographed: the north range's window
 *   pairs under the five dormers of the orthophoto. The lower ends of the
 *   south front stay blank, as far as the photos show them.
 * - The north pavilion's front is hidden by trees in every photo but at its
 *   west end: four bays between the balconies, the east balcony as the west.
 * - The flat roof east of the glass, the lean-to and the flat dormer on the
 *   link are known only from the orthophoto; their heights are guesses.
 * - The wall with the large lettering and the bronze arms (dantz) is taken
 *   for the north-east wing's east face; the small lettering beside the
 *   window bay (panoramio) stands on the south-east wing.
 * - Statues, reliefs and the lettering are left as plain masses or out
 *   (lettering is not a famous sign).
 * - The museum is closed for renovation until 2028 and was under scaffolding
 *   in 2012 photos; it is modelled as finished.
 * - Night: windows and the entrance glow; no floodlighting is drawn, since
 *   no night photo was found.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Geometry helpers (after hamburg-laeiszhalle.ts) ========================
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (r: XY[], ccw: boolean) => ((area(r) > 0) === ccw ? r : [...r].reverse())
/** Ear clipping of a simple ring. */
function triangulate(outer: XY[]): XY[][] {
  const ring = orient(outer, true).slice()
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 20000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if (p === a || p === b || p === c) continue
        if (inTri(p, a, b, c)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx.map((i) => ring[i]))
  return tris
}
/** Each edge of a ring moved out by o (out = right of the direction of travel) and mitred. */
function offset(ring: XY[], o: number): XY[] {
  const n = ring.length
  const offs = ring.map((a, i) => {
    const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    return [[a[0] + nn[0] * o, a[1] + nn[1] * o], [b[0] + nn[0] * o, b[1] + nn[1] * o]] as [XY, XY]
  })
  return offs.map((e, i) => {
    const f = offs[(i + n - 1) % n]
    const [p1, p2] = f, [p3, p4] = e
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    if (Math.abs(d) < 1e-9) return p3
    const tt = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
    return [p1[0] + tt * (p2[0] - p1[0]), p1[1] + tt * (p2[1] - p1[1])] as XY
  })
}
/** A convex polygon, wound to face `out`. */
function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-7) part.tri(a, b, c)
  }
}
/** A flat cap over a simple ring. */
function cap(part: Part, ring: XY[], z: number, up = true) {
  for (const t of triangulate(ring)) poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
}
/** Walls along a ring (counter-clockwise) from z0 to z1, facing out. */
function walls(part: Part, ring: XY[], z0: number, z1: number, skip: (i: number) => boolean = () => false) {
  ring.forEach((a, i) => {
    if (skip(i)) return
    const b = ring[(i + 1) % ring.length]
    poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  })
}
/** A closed prism over a ring (any winding). */
function prism(part: Part, ring0: XY[], z0: number, z1: number, top: Part | null = part, bottom = false) {
  const ring = orient(ring0, true)
  walls(part, ring, z0, z1)
  if (top) cap(top, ring, z1, true)
  if (bottom) cap(part, ring, z0, false)
}
/** A band round a ring: from offset o0 to o1 (out of the wall), z0 to z1. */
function band(part: Part, ring: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean; skip?: (i: number) => boolean } = {}) {
  const Ao = offset(ring, o0), Bo = offset(ring, o1), n = ring.length
  for (let i = 0; i < n; i++) {
    if (opts.skip?.(i)) continue
    const j = (i + 1) % n, a = ring[i], b = ring[j]
    const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
    poly(part, [[Bo[i][0], Bo[i][1], z0], [Bo[j][0], Bo[j][1], z0], [Bo[j][0], Bo[j][1], z1], [Bo[i][0], Bo[i][1], z1]], out)
    const tp = opts.top === undefined ? part : opts.top
    if (tp) poly(tp, [[Ao[i][0], Ao[i][1], z1], [Ao[j][0], Ao[j][1], z1], [Bo[j][0], Bo[j][1], z1], [Bo[i][0], Bo[i][1], z1]], [0, 0, 1])
    if (opts.bottom !== false) poly(part, [[Ao[i][0], Ao[i][1], z0], [Ao[j][0], Ao[j][1], z0], [Bo[j][0], Bo[j][1], z0], [Bo[i][0], Bo[i][1], z0]], [0, 0, -1])
  }
}
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A box (axis-aligned), all six faces. */
function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = part, bottom = true) {
  prism(part, rect(x0, x1, y0, y1), z0, z1, top, bottom)
}
/** A vertical cylinder (or frustum) of n sides; optional caps. */
function cyl(part: Part, c: XY, r0: number, r1: number, z0: number, z1: number, n: number, topCap: Part | null = part, ph = 0, bottom = false) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + r * Math.sin(ph + (2 * Math.PI * i) / n), z])
  part.loft([ring(r0, z0), ring(r1, z1)])
  if (topCap && r1 > 1e-6) poly(topCap, ring(r1, z1), [0, 0, 1])
  if (bottom && r0 > 1e-6) poly(part, ring(r0, z0), [0, 0, -1])
}
/** A solid of revolution from a profile [[r, z], ...] bottom to top; closed at the top if r > 0. */
function revolve(part: Part, c: XY, prof: [number, number][], n: number, ph = 0, bottom = true) {
  const rings = prof.map(([r, z]) => Array.from({ length: n }, (_, i): V3 => [c[0] + Math.max(r, 1e-4) * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + Math.max(r, 1e-4) * Math.sin(ph + (2 * Math.PI * i) / n), z]))
  for (let k = 0; k < rings.length - 1; k++) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = rings[k][i], b = rings[k][j], c2 = rings[k + 1][j], d = rings[k + 1][i]
      const mx = (a[0] + b[0]) / 2 - c[0], my = (a[1] + b[1]) / 2 - c[1]
      const dr = prof[k][0] - prof[k + 1][0], dz = prof[k + 1][1] - prof[k][1]
      poly(part, [a, b, c2, d], [mx * dz, my * dz, Math.hypot(mx, my) * dr])
    }
  }
  const top = prof[prof.length - 1]
  if (top[0] > 1e-3) poly(part, rings[rings.length - 1], [0, 0, 1])
  if (bottom && prof[0][0] > 1e-3) poly(part, rings[0], [0, 0, -1])
}
/** A planar polygon given in (s, z) of a vertical plane: origin o, along t, facing n. */
function vpoly(part: Part, o: XY, t: XY, nrm: XY, pts: XY[], d = 0) {
  const P = ([s, z]: XY): V3 => [o[0] + t[0] * s + nrm[0] * d, o[1] + t[1] * s + nrm[1] * d, z]
  for (const tr of triangulate(pts)) poly(part, tr.map(P), [nrm[0], nrm[1], 0])
}

// ===== Faces =================================================================
/** A wall face from a to b (counter-clockwise ring order); s runs along it, d out of it. */
function face(a: XY, b: XY, ARC: number) {
  const Lf = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / Lf, (b[1] - a[1]) / Lf], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.06) =>
    poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
  /** A round-headed (k = 1) or segmental (k < 1: rise / half width) outline. */
  const arch = (s: number, w: number, h0: number, spring: number, d: number, k = 1, n = ARC): V3[] => {
    const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
    if (k >= 0.999) for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos((Math.PI * i) / n), spring + (w / 2) * Math.sin((Math.PI * i) / n), d))
    else {
      const hw = w / 2, rise = k * hw, R = (hw * hw + rise * rise) / (2 * rise), zc = spring + rise - R, a0 = Math.asin(hw / R)
      const m = Math.max(2, Math.ceil(n / 2))
      for (let i = 0; i <= m; i++) { const th = -a0 + (2 * a0 * i) / m; pts.push(P(s + R * Math.sin(-th), zc + R * Math.cos(th), d)) }
    }
    return pts
  }
  const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06, k = 1) => poly(part, arch(s, w, h0, spring, d, k), N)
  /** An ellipse flush on the face. */
  const oval = (part: Part, s: number, zc: number, rw: number, rh: number, n: number, d = 0.06) =>
    poly(part, Array.from({ length: n }, (_, i) => P(s + rw * Math.cos((2 * Math.PI * i) / n), zc + rh * Math.sin((2 * Math.PI * i) / n), d)), N)
  /** An elliptical ring (frame) flush on the face, between radii (rw, rh) and (rw + f, rh + f). */
  const ovalRing = (part: Part, s: number, zc: number, rw: number, rh: number, f: number, n: number, d = 0.06) => {
    for (let i = 0; i < n; i++) {
      const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
      poly(part, [P(s + rw * Math.cos(a0), zc + rh * Math.sin(a0), d), P(s + (rw + f) * Math.cos(a0), zc + (rh + f) * Math.sin(a0), d), P(s + (rw + f) * Math.cos(a1), zc + (rh + f) * Math.sin(a1), d), P(s + rw * Math.cos(a1), zc + rh * Math.sin(a1), d)], N)
    }
  }
  /** A box proud of the face: front, ends, top and underside. */
  const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part, bottom = true, d0 = 0) => {
    const [p, q] = [s - w / 2, s + w / 2]
    poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
    poly(part, [P(p, h0, d0), P(p, h0, d), P(p, h1, d), P(p, h1, d0)], [-t[0], -t[1], 0])
    poly(part, [P(q, h0, d0), P(q, h0, d), P(q, h1, d), P(q, h1, d0)], [t[0], t[1], 0])
    if (top) poly(top, [P(p, h1, d0), P(q, h1, d0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
    if (bottom) poly(part, [P(p, h0, d0), P(q, h0, d0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
  }
  return { a, b, L: Lf, t, o, P, N, quad, arch, arched, oval, ovalRing, block }
}
type Face = ReturnType<typeof face>

// ===== Roofs =================================================================
/** A roof profile: [d, z] from the eave edge (d < 0 is the overhang) to the ridge (d = half span). */
type Prof = [number, number][]
const WALL_DROP = 0.22 // the wall stops this far under the eave line; the soffit closes the gap
/**
 * A roof over a rectangle: hipped or gabled at each end. `axis` is the
 * ridge's direction. Faces are tile; gable ends are brick, in the wall plane.
 */
function roof(tile: Part, gab: Part, r: { x0: number; x1: number; y0: number; y1: number }, prof: Prof, axis: 'x' | 'y', ends: ['hip' | 'gable' | 'open', 'hip' | 'gable'], soffit = true, su = 1, sv = 1) {
  // 'open': the roof starts on the hip plane of an equal roof that ends at v0. su, sv: the insets of the far side and far end, as shares of the profile's
  // local frame: u across the ridge, v along it
  const [u0, u1, v0, v1] = axis === 'y' ? [r.x0, r.x1, r.y0, r.y1] : [r.y0, r.y1, r.x0, r.x1]
  const X = (u: number, v: number, z: number): V3 => (axis === 'y' ? [u, v, z] : [v, u, z])
  const hu: V3 = axis === 'y' ? [1, 0, 0] : [0, 1, 0], hv: V3 = axis === 'y' ? [0, 1, 0] : [1, 0, 0]
  const ov = -prof[0][0], ze = prof[0][1], zw = ze - WALL_DROP
  const rings = prof.map(([d, z]) => {
    const ua = u0 + d, ub = u1 - (d > 0 ? d * su : d)
    const va = ends[0] === 'hip' ? v0 + d : ends[0] === 'open' ? v0 - d : v0, vb = ends[1] === 'hip' ? v1 - (d > 0 ? d * sv : d) : v1
    if (ends[0] === 'open') return { ua, ub, va, vb, z }
    return { ua, ub, va: Math.min(va, (v0 + v1) / 2), vb: Math.max(vb, (v0 + v1) / 2), z }
  })
  for (let k = 0; k < rings.length - 1; k++) {
    const p = rings[k], q = rings[k + 1]
    const up = (h: V3, sgn: number): V3 => [h[0] * sgn, h[1] * sgn, 0.6]
    poly(tile, [X(p.ua, p.va, p.z), X(p.ua, p.vb, p.z), X(q.ua, q.vb, q.z), X(q.ua, q.va, q.z)], up(hu, -1))
    poly(tile, [X(p.ub, p.va, p.z), X(p.ub, p.vb, p.z), X(q.ub, q.vb, q.z), X(q.ub, q.va, q.z)], up(hu, 1))
    if (ends[0] === 'hip') poly(tile, [X(p.ua, p.va, p.z), X(p.ub, p.va, p.z), X(q.ub, q.va, q.z), X(q.ua, q.va, q.z)], up(hv, -1))
    if (ends[1] === 'hip') poly(tile, [X(p.ua, p.vb, p.z), X(p.ub, p.vb, p.z), X(q.ub, q.vb, q.z), X(q.ua, q.vb, q.z)], up(hv, 1))
  }
  // gable walls
  for (const [e, v, sgn] of [[0, v0, -1], [1, v1, 1]] as [number, number, number][]) {
    if (ends[e] !== 'gable') continue
    const pts: XY[] = [[u0 - ov, zw]]
    for (const g of rings) pts.push([g.ua, g.z])
    for (let i = rings.length - 1; i >= 0; i--) pts.push([rings[i].ub, rings[i].z])
    pts.push([u1 + ov, zw])
    const clean = pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 1e-6)
    for (const tr of triangulate(clean)) poly(gab, tr.map(([u, z]) => X(u, v, z)), [hv[0] * sgn, hv[1] * sgn, 0])
  }
  if (!soffit) return
  // soffit and fascia
  if (ends[0] === 'hip' && ends[1] === 'hip') band(tile, orient(rect(r.x0, r.x1, r.y0, r.y1), true), 0, ov, zw, ze, { top: null })
  else {
    for (const [ua, sgn] of [[u0, -1], [u1, 1]] as [number, number][]) {
      const va = ends[0] === 'hip' ? v0 - ov : v0, vb = ends[1] === 'hip' ? v1 + ov : v1
      const uo = ua + sgn * ov
      poly(tile, [X(ua, va, zw), X(uo, va, zw), X(uo, vb, zw), X(ua, vb, zw)], [0, 0, -1])
      poly(tile, [X(uo, va, zw), X(uo, vb, zw), X(uo, vb, ze), X(uo, va, ze)], [hu[0] * sgn, hu[1] * sgn, 0])
    }
    for (const [e, v, sgn] of [[0, v0, -1], [1, v1, 1]] as [number, number, number][]) {
      if (ends[e] !== 'hip') continue
      const vo = v + sgn * ov
      poly(tile, [X(u0 - ov, v, zw), X(u1 + ov, v, zw), X(u1 + ov, vo, zw), X(u0 - ov, vo, zw)], [0, 0, -1])
      poly(tile, [X(u0 - ov, vo, zw), X(u1 + ov, vo, zw), X(u1 + ov, vo, ze), X(u0 - ov, vo, ze)], [hv[0] * sgn, hv[1] * sgn, 0])
    }
  }
}
/** z of a roof profile at inset d. */
function profZ(prof: Prof, d: number) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [d0, z0] = prof[k], [d1, z1] = prof[k + 1]
    if (d <= d1 || k === prof.length - 2) return z0 + ((d - d0) * (z1 - z0)) / (d1 - d0)
  }
  return prof[prof.length - 1][1]
}
/** d of a roof profile at height z (inverse of profZ). */
function profD(prof: Prof, z: number) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [d0, z0] = prof[k], [d1, z1] = prof[k + 1]
    if (z <= z1 || k === prof.length - 2) return d0 + ((z - z0) * (d1 - d0)) / (z1 - z0)
  }
  return prof[prof.length - 1][0]
}
/**
 * A roof side seen as a plane: the wall line from a to b (ccw ring order, the
 * roof rising to the left of travel), with the roof's profile.
 */
function slope(a: XY, b: XY, prof: Prof) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  /** a point at s along the wall, inset d (into the roof), height z */
  const P = (s: number, d: number, z: number): V3 => [a[0] + t[0] * s - n[0] * d, a[1] + t[1] * s - n[1] * d, z]
  return { L, t, n, P, z: (d: number) => profZ(prof, d), d: (z: number) => profD(prof, z) }
}
type Slope = ReturnType<typeof slope>
/** An eyebrow dormer: a segmental window standing at inset d0 with a tiled hood running back into the roof. */
function eyebrow(tile: Part, win: Part, sl: Slope, s: number, d0: number, w: number, rise: number, n: number) {
  const zb = sl.z(d0)
  const pts: [number, number][] = [] // (s offset, height above zb)
  for (let i = 0; i <= n; i++) {
    const th = Math.PI * (i / n)
    pts.push([-(w / 2) * Math.cos(th), rise * Math.pow(Math.sin(th), 0.8)])
  }
  // front window: lifted 0.06 out of the hood's front plane
  poly(win, pts.map(([ds, h]) => sl.P(s + ds, d0 - 0.06, zb + h)), [sl.n[0], sl.n[1], 0])
  // a frame lip in front (tile), so the hood's edge has thickness
  for (let i = 0; i < n; i++) {
    const [s0, h0] = pts[i], [s1, h1] = pts[i + 1]
    const back0 = sl.d(zb + h0 + 0.12) + 0.02, back1 = sl.d(zb + h1 + 0.12) + 0.02
    // hood top: from the front edge (raised 0.12) back to where it meets the roof
    poly(tile, [sl.P(s + s0 * 1.08, d0 - 0.1, zb + h0 + 0.12), sl.P(s + s1 * 1.08, d0 - 0.1, zb + h1 + 0.12), sl.P(s + s1 * 1.25, back1, zb + h1 + 0.12), sl.P(s + s0 * 1.25, back0, zb + h0 + 0.12)], [sl.n[0] * 0.3, sl.n[1] * 0.3, 1])
    // hood front lip
    poly(tile, [sl.P(s + s0, d0 - 0.1, zb + h0), sl.P(s + s1, d0 - 0.1, zb + h1), sl.P(s + s1 * 1.08, d0 - 0.1, zb + h1 + 0.12), sl.P(s + s0 * 1.08, d0 - 0.1, zb + h0 + 0.12)], [sl.n[0], sl.n[1], 0])
  }
}
/** A box dormer on a roof side: front face at inset d0, from the roof up to z1, running back into the roof. */
function boxDormer(wall: Part, tile: Part, win: Part, sl: Slope, s: number, d0: number, w: number, z1: number, lights: number, detail: boolean, frame: Part) {
  const zb = sl.z(d0) - 0.15, back = sl.d(z1 + 0.5) + 0.2
  const N: V3 = [sl.n[0], sl.n[1], 0], T: V3 = [sl.t[0], sl.t[1], 0]
  poly(wall, [sl.P(s - w / 2, d0, zb), sl.P(s + w / 2, d0, zb), sl.P(s + w / 2, d0, z1), sl.P(s - w / 2, d0, z1)], N)
  poly(wall, [sl.P(s - w / 2, d0, zb), sl.P(s - w / 2, back, zb), sl.P(s - w / 2, back, z1), sl.P(s - w / 2, d0, z1)], [-T[0], -T[1], 0])
  poly(wall, [sl.P(s + w / 2, d0, zb), sl.P(s + w / 2, back, zb), sl.P(s + w / 2, back, z1), sl.P(s + w / 2, d0, z1)], T)
  // the dormer's roof: a slab with a lip, slightly bellied in the detail model
  const ov = 0.25, zr = z1 + 0.3
  poly(tile, [sl.P(s - w / 2 - ov, d0 - ov, z1), sl.P(s + w / 2 + ov, d0 - ov, z1), sl.P(s + w / 2 + ov, back, zr), sl.P(s - w / 2 - ov, back, zr)], [N[0] * 0.2, N[1] * 0.2, 1])
  poly(tile, [sl.P(s - w / 2 - ov, d0 - ov, z1 - 0.12), sl.P(s + w / 2 + ov, d0 - ov, z1 - 0.12), sl.P(s + w / 2 + ov, d0 - ov, z1), sl.P(s - w / 2 - ov, d0 - ov, z1)], N)
  poly(tile, [sl.P(s - w / 2 - ov, d0 - ov, z1 - 0.12), sl.P(s + w / 2 + ov, d0 - ov, z1 - 0.12), sl.P(s + w / 2, d0, z1 - 0.12), sl.P(s - w / 2, d0, z1 - 0.12)], [0, 0, -1])
  for (const [sg, x] of [[-1, s - w / 2 - ov], [1, s + w / 2 + ov]] as [number, number][]) {
    poly(tile, [sl.P(x, d0 - ov, z1 - 0.12), sl.P(x, back, zr - 0.12), sl.P(x, back, zr), sl.P(x, d0 - ov, z1)], [T[0] * sg, T[1] * sg, 0])
    poly(tile, [sl.P(x, d0 - ov, z1 - 0.12), sl.P(x - sg * ov, d0 - ov, z1 - 0.12), sl.P(x - sg * ov, back, zr - 0.12), sl.P(x, back, zr - 0.12)], [0, 0, -1])
  }
  // windows
  const lw = (w - 0.5 - (lights - 1) * 0.18) / lights
  for (let i = 0; i < lights; i++) {
    const c = s - w / 2 + 0.25 + lw / 2 + i * (lw + 0.18)
    poly(win, [sl.P(c - lw / 2, d0 - 0.06, zb + 0.45), sl.P(c + lw / 2, d0 - 0.06, zb + 0.45), sl.P(c + lw / 2, d0 - 0.06, z1 - 0.3), sl.P(c - lw / 2, d0 - 0.06, z1 - 0.3)], N)
    if (detail) {
      // a white transom bar
      const zt = zb + 0.45 + (z1 - 0.3 - zb - 0.45) * 0.68
      poly(frame, [sl.P(c - lw / 2, d0 - 0.12, zt - 0.05), sl.P(c + lw / 2, d0 - 0.12, zt - 0.05), sl.P(c + lw / 2, d0 - 0.12, zt + 0.05), sl.P(c - lw / 2, d0 - 0.12, zt + 0.05)], N)
    }
  }
}

// ===== The ranges' roofs: one surface ==========================================
/** A roof plane z = c + gx x + gy y. */
type Plane = { c: number; gx: number; gy: number }
const pz = (P: Plane, p: XY) => P.c + P.gx * p[0] + P.gy * p[1]
type Edge = { prof: Prof; eave?: boolean } | null // eave: has a fascia and soffit; null: no roof plane (an end inside another roof, or a gable)
type RoofBody = { x0: number; x1: number; y0: number; y1: number; e: [Edge, Edge, Edge, Edge]; flushS?: boolean } // edges S, E, N, W; flushS: its south wall is also its neighbours', whose eaves stop at it
type Half = (p: XY) => number // kept where >= 0, linear
const EDGE_IN: XY[] = [[0, 1], [-1, 0], [0, -1], [1, 0]] // inward normals of S, E, N, W
const edgeD = (b: RoofBody, i: number, p: XY) => (i === 0 ? p[1] - b.y0 : i === 1 ? b.x1 - p[0] : i === 2 ? b.y1 - p[1] : p[0] - b.x0)
function clipTo(q: XY[], f: Half): XY[] {
  const res: XY[] = []
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length], fa = f(a), fb = f(b)
    if (fa >= -1e-9) res.push(a)
    if ((fa > 1e-9 && fb < -1e-9) || (fa < -1e-9 && fb > 1e-9)) { const k = fa / (fa - fb); res.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]) }
  })
  return res.length >= 3 && Math.abs(area(res)) > 2e-3 ? res : []
}
/** Every plane of a body; each profile is concave, so the body's roof is the lowest of them. */
const bodyPlanes = (b: RoofBody) => b.e.flatMap((e, i) => !e ? [] : e.prof.slice(0, -1).map(([d0, z0], k): Plane => {
  const [d1, z1] = e.prof[k + 1], m = (z1 - z0) / (d1 - d0), n = EDGE_IN[i], o: XY = [i === 1 ? b.x1 : b.x0, i === 2 ? b.y1 : b.y0]
  return { c: z0 - m * d0 - m * (n[0] * o[0] + n[1] * o[1]), gx: m * n[0], gy: m * n[1] }
}))
const overhang = (e: Edge) => (e ? -e.prof[0][0] : 0)
/** The height of the joined roofs at a point (the highest body there). */
function roofZ(bodies: RoofBody[], p: XY) {
  let z = -Infinity
  for (const b of bodies) if (b.e.every((e, i) => edgeD(b, i, p) >= -overhang(e) - 1e-9)) z = Math.max(z, Math.min(...bodyPlanes(b).map((P) => pz(P, p))))
  return z
}
/**
 * The joined roof of several bodies: each body's facets, less whatever lies
 * under another body's roof, so that hips, valleys and abutments are the
 * planes' own intersection lines and nothing is drawn inside anything else.
 */
function joinedRoof(tile: Part, bodies: RoofBody[]) {
  const planes = bodies.map(bodyPlanes)
  const cover = (j: number, i: number, P: Plane): Half[] => [
    ...[0, 1, 2, 3].map((k): Half => (p) => edgeD(bodies[j], k, p) + (k === 0 && bodies[j].flushS ? 0.6 : 0)),
    ...planes[j].map((Q): Half => (p) => pz(Q, p) - pz(P, p) + (j < i ? 1e-6 : -1e-6)),
  ]
  bodies.forEach((b, i) => {
    const o = b.e.map(overhang)
    planes[i].forEach((P, k) => {
      let q: XY[] = rect(b.x0 - o[3], b.x1 + o[1], b.y0 - o[0], b.y1 + o[2])
      planes[i].forEach((Q, m) => { if (m !== k && q.length) q = clipTo(q, (p) => pz(Q, p) - pz(P, p) - (m < k ? 1e-7 : 0)) })
      let pieces = q.length ? [q] : []
      bodies.forEach((_, j) => {
        if (j === i) return
        const hs = cover(j, i, P)
        pieces = pieces.flatMap((piece) => {
          let inside = piece
          for (const h of hs) { inside = clipTo(inside, h); if (!inside.length) return [piece] } // untouched
          const out: XY[][] = []
          let rest = piece
          for (const h of hs) { const cutOff = clipTo(rest, (p) => -h(p)); if (cutOff.length) out.push(cutOff); rest = clipTo(rest, h); if (!rest.length) break }
          return out
        })
      })
      for (const piece of pieces) poly(tile, piece.map((p): V3 => [p[0], p[1], pz(P, p)]), [0, 0, 1])
    })
    // the eaves: fascia and soffit, where no other roof covers them
    b.e.forEach((e, k) => {
      if (!e?.eave) return
      const ov = overhang(e), ze = e.prof[0][1], zw = ze - WALL_DROP, n = EDGE_IN[k]
      const c: XY[] = rect(b.x0, b.x1, b.y0, b.y1), A = c[k], B = c[(k + 1) % 4]
      const dir: XY = [Math.sign(B[0] - A[0]), Math.sign(B[1] - A[1])]
      const oa = b.e[(k + 3) % 4] ? overhang(b.e[(k + 3) % 4]) : 0, ob = b.e[(k + 1) % 4] ? overhang(b.e[(k + 1) % 4]) : 0
      const a0: XY = [A[0] - dir[0] * oa, A[1] - dir[1] * oa], L = Math.hypot(B[0] - A[0], B[1] - A[1]) + oa + ob
      const at = (s: number, d: number): XY => [a0[0] + dir[0] * s - n[0] * d, a0[1] + dir[1] * s - n[1] * d]
      let runs: [number, number][] = [[0, L]]
      bodies.forEach((_, j) => {
        if (j === i) return
        let lo = 0, hi = L
        const flat: Plane = { c: zw, gx: 0, gy: 0 }
        for (const h of cover(j, i, flat)) {
          const f0 = h(at(0, ov)), f1 = h(at(L, ov))
          if (f0 < 0 && f1 < 0) { lo = 1; hi = 0; break }
          if (f0 < 0) lo = Math.max(lo, (L * f0) / (f0 - f1)); else if (f1 < 0) hi = Math.min(hi, (L * f0) / (f0 - f1))
        }
        if (hi - lo < 1e-3) return
        runs = runs.flatMap(([p, q]): [number, number][] => [[p, Math.min(q, lo)], [Math.max(p, hi), q]]).filter(([p, q]) => q - p > 0.02) as [number, number][]
      })
      for (const [p, q] of runs) {
        const [a1, b1, a2, b2] = [at(p, ov), at(q, ov), at(p, 0), at(q, 0)]
        poly(tile, [[a1[0], a1[1], zw], [b1[0], b1[1], zw], [b1[0], b1[1], ze], [a1[0], a1[1], ze]], [-n[0], -n[1], 0])
        poly(tile, [[a1[0], a1[1], zw], [b1[0], b1[1], zw], [b2[0], b2[1], zw], [a2[0], a2[1], zw]], [0, 0, -1])
        // where the eave stops at a flush wall its end is closed
        const zr = ze + ov * (e.prof[1][1] - ze) / (e.prof[1][0] - e.prof[0][0])
        if (k === 0 && bodies.some((o) => o.flushS && o.y0 === b.y0 && o !== b)) for (const [u, v, sg] of [[a1, a2, -1], [b1, b2, 1]] as [XY, XY, number][])
          if (sg < 0 ? p > 0.01 : q < L - 0.01) poly(tile, [[u[0], u[1], zw], [v[0], v[1], zw], [v[0], v[1], zr], [u[0], u[1], ze]], [dir[0] * sg, dir[1] * sg, 0])
      }
    })
  })
}

// ===== Plan (model frame, from OSM way/34766557 and the orthophoto) ==========
// The court is an L: a long arm x CW..CE from CS to CN and a short arm east of it from CI to CN.
const CW = -19.0, CE = -1.6, CS = -24.9, CI = 3.0, CN = 17.0
const W = { x0: -35.43, x1: CW, y0: -26.79, y1: 18.3 } // the hall on the park
const N1 = { x0: -12.3, x1: 16.75, y0: CN, y1: 27.81 } // the north range, in two lengths: its north wall
const N2 = { x0: -31.64, x1: -12.3, y0: CN, y1: 28.69 } // jogs at the stair tower
const NP = { x0: -16.1, x1: -8.45, y0: 22.41, y1: 34.42 } // stair tower on the north
const S = { x0: -30.85, x1: 9.36, y0: -39.95, y1: CS } // south range
const SC = { x0: -20.7, x1: 0.8, y0: -39.95, y1: -28.0 } // its taller middle, the front with the Villa Rücker arches
const E = { x0: CE, x1: 9.36, y0: -39.95, y1: CI } // east range on the yard
const C = { x0: CE, x1: 17.45, y0: -9.0, y1: CI } // link to the hall
const H = { x0: 16.75, x1: 36.75, y0: -12.1, y1: 28.0 } // entrance hall under the big roof
const HN = { x0: 16.75, x1: 33.78, y0: 28.0, y1: 31.0 } // its narrower north end
const HP = { x0: 20.4, x1: 31.2, y0: 25.0, y1: 33.16 } // the north pavilion before it
const ZB = 10.6 // the balconies on the low blocks either side of the pavilion
const EF = { x0: 36.75, x1: 37.46, y0: 2.16, y1: 16.8 } // the entrance front
const NE = { x0: 36.75, x1: 48.15, y0: 16.8, y1: 28.51 }
const SE = { x0: 36.75, x1: 47.66, y0: -9.45, y1: 2.16 }
const TC: XY = [26.75, 10.75] // tower centre

const SHELL: number[] = [] // the court roof's heights, solved once for both models
const LIFT = 4.4 // the street datum over y = 0 (see Ground)

// ===== Heights and roof profiles =============================================
const EAVE = 17.0, RIDGE = 23.6, KC = (RIDGE - EAVE) / 5.41 // the court's eave (one level all round), the ranges' ridges, the court slopes
const KS = (RIDGE - EAVE) / 6.4 // the south range's court slope, a little flatter
const P_CT: Prof = [[-0.3, EAVE - 0.3 * KC], [9, EAVE + 9 * KC]], P_CTS: Prof = [[-0.3, EAVE - 0.3 * KS], [9, EAVE + 9 * KS]]
/** The mansard on the ranges' outer sides: eave 13.5, curb 17.4 at 1.5 m in, then up to the ridge at inset d. */
const mansard = (d: number): Prof => [[-0.45, 13.5], [1.5, 17.4], [d, RIDGE]]
const RX = CW - 5.41 // the ridge of the two short returns beside the hall
const P_N = mansard(5.4), P_N2 = mansard(6.28), P_NW = mansard(RX - N2.x0)
const P_S = mansard(8.65), P_SW = mansard(RX - S.x0), P_E = mansard(5.55)
const P_W: Prof = [[-0.6, EAVE], [8.215, EAVE + 8.215 * KC]], P_WN: Prof = [[-0.6, EAVE], [6.5, EAVE + 8.215 * KC]], P_WS: Prof = [[-0.6, EAVE], [7.9, EAVE + 8.215 * KC]]
const P_NP: Prof = [[-0.4, 19.0], [3.825, 23.5]]
const P_SC: Prof = [[-0.6, 16.9], [6.95, 23.9]], P_SCE: Prof = [[-0.6, 16.9], [5.0, 23.9]]
const P_C: Prof = [[-0.6, 16.5], [6.59, RIDGE]]
const eave = (prof: Prof): Edge => ({ prof, eave: true }), court = (prof: Prof = P_CT): Edge => ({ prof })
const RANGES: RoofBody[] = [ // edges S, E, N, W
  { ...W, e: [eave(P_WS), court(), eave(P_WN), eave(P_W)] },
  { ...N1, x1: 23.0, e: [court(), null, eave(P_N), null] },
  { ...N2, e: [court(), null, eave(P_N2), eave(P_NW)] },
  { ...N2, x1: CW, y0: 8.0, e: [null, court(), eave(P_N2), eave(P_NW)] }, // the return beside the hall
  { ...NP, e: [null, eave(P_NP), null, eave(P_NP)] },
  { ...S, e: [eave(P_S), eave(P_E), court(P_CTS), eave(P_SW)] },
  { ...S, x1: CW, y1: -16.0, e: [eave(P_S), court(), null, eave(P_SW)] }, // the return beside the hall
  { ...SC, flushS: true, e: [eave(P_SC), eave(P_SCE), court([[0, 23.9 - 5 * 0.927], [5, 23.9]]), eave(P_SCE)] },
  { ...E, e: [eave(P_S), eave(P_E), court(), court()] },
  { ...C, x1: 23.0, e: [eave(P_C), null, court(), court()] },
]
const P_H: Prof = [[-0.75, 15.5], [1.4, 16.68], [10.0, 31.0]] // bell flare at the eaves
const P_HP: Prof = [[-0.6, 16.9], [0.9, 17.9], [5.4, 27.2]]
const P_WING: Prof = [[-0.6, 11.1], [0.8, 12.3], [5.855, 20.6]] // two storeys, then a steep roof
const P_SEW: Prof = [[-0.6, 11.1], [0.8, 12.3], [5.805, 20.6]]
// tower
const TB = 32.6, T_APO = 2.6, T_L1 = TB + 3.3, T_L2 = TB + 3.65, T_TOP = TB + 5.2, T_COR = T_TOP + 0.32, T_APEX = T_COR + 3.0

// ===== The model =============================================================
function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), stone = new Part(), win = new Part(), glass = new Part(), door = new Part()
  const steps: (() => void)[] = [] // the doors' steps, built from y = 0 after the lift
  const ARC = detail ? 8 : 4
  const F = (a: XY, b: XY) => face(a, b, ARC)
  const dropW = (pr: Prof) => pr[0][1] - WALL_DROP

  /** A pedimented dormer facing north (sg 1) or south (-1): front at yf, foot zf, eaves zt, ridge zp, running `back` into the roof. */
  const pediment = (sg: number, x0: number, x1: number, yf: number, zf: number, zt: number, zp: number, back: number) => {
    const fd = sg < 0 ? F([x0, yf], [x1, yf]) : F([x1, yf], [x0, yf]), xm = (x0 + x1) / 2, ov = 0.35
    const yo = yf + sg * ov, yb = yf - sg * back, dz = (zp - zt) / (xm - x0), ze = zt - ov * dz
    poly(brick, [[x0, yf, zf], [x1, yf, zf], [x1, yf, zt], [x0, yf, zt]], [0, sg, 0])
    poly(brick, [[x0, yf, zt], [x1, yf, zt], [xm, yf, zp]], [0, sg, 0])
    for (const [xw, sx] of [[x0, -1], [x1, 1]] as [number, number][]) {
      const xx = xw + sx * ov
      poly(brick, [[xw, yf, zf], [xw, yb, zf], [xw, yb, zt], [xw, yf, zt]], [sx, 0, 0])
      // tiles, the verge's edge and underside, the eave's underside and edge
      poly(tile, [[xx, yo, ze], [xx, yb, ze], [xm, yb, zp + 0.05], [xm, yo, zp + 0.05]], [sx * dz, 0, 1])
      poly(tile, [[xx, yo, ze - 0.15], [xx, yo, ze], [xm, yo, zp + 0.05], [xm, yo, zp - 0.1]], [0, sg, 0])
      poly(tile, [[xx, yo, ze - 0.15], [xm, yo, zp - 0.1], [xm, yf, zp - 0.1], [xx, yf, ze - 0.15]], [-sx * dz, 0, -1])
      poly(tile, [[xx, yo, ze - 0.15], [xw, yo, zt - 0.15], [xw, yb, zt - 0.15], [xx, yb, ze - 0.15]], [0, 0, -1])
      poly(tile, [[xx, yo, ze - 0.15], [xx, yb, ze - 0.15], [xx, yb, ze], [xx, yo, ze]], [sx, 0, 0])
    }
    return fd
  }
  // ---- bodies and roofs -------------------------------------------------------
  const body = (r: { x0: number; x1: number; y0: number; y1: number }, z1: number) => prism(brick, rect(r.x0, r.x1, r.y0, r.y1), 0, z1, null)
  for (const [r, z] of [[W, 17.0], [N1, 13.5], [N2, 13.5], [S, 13.5], [SC, 16.9], [E, 13.5], [C, 16.5], [NP, 19.0]] as [typeof W, number][]) body(r, z - WALL_DROP)
  joinedRoof(tile, RANGES)
  { // the stair tower's gable
    const [x0, x1, y] = [NP.x0, NP.x1, NP.y1], zw = P_NP[0][1] - WALL_DROP
    poly(brick, [[x0 - 0.4, y, zw], [x1 + 0.4, y, zw], [x1 + 0.4, y, 19.0], [(x0 + x1) / 2, y, 23.5], [x0 - 0.4, y, 19.0]], [0, 1, 0])
  }
  body(H, dropW(P_H)); roof(tile, brick, H, P_H, 'y', ['hip', 'hip'])
  // its north end: the hall's west slope runs on, the east one starts further in; a hip; before it the pavilion's own
  // hipped roof, and low blocks with a balcony on either side of the pavilion
  body(HN, dropW(P_H)); roof(tile, brick, HN, P_H, 'y', ['open', 'hip'], true, 0.703, 0.75)
  prism(brick, rect(HP.x0, HP.x1, HN.y1 - 0.5, HP.y1), ZB, dropW(P_HP), null); roof(tile, brick, HP, P_HP, 'y', ['gable', 'hip'], true, 1, 0.9)
  prism(brick, rect(HN.x0, HN.x1, HN.y1, HP.y1), 0, ZB, stone)
  body({ ...NE, x0: 33.78 }, dropW(P_WING)); roof(tile, brick, { ...NE, x0: 32.9 }, P_WING, 'x', ['gable', 'hip']) // runs into the hall's roof
  body(SE, dropW(P_SEW)); roof(tile, brick, { ...SE, x0: 32.9 }, P_SEW, 'x', ['gable', 'hip'])
  // the entrance front, a shallow projection under the hall's eaves
  prism(brick, rect(EF.x0, EF.x1, EF.y0, EF.y1), 0, 15.0, tile)
  // ---- the glass roof over the L-shaped court (gmp and Schlaich 1989): one grid shell ----------
  {
    // Its edge lies on the ranges' tiled court slopes, 0.3 m in from the eaves.
    const xw = CW - 0.3, xe = CE + 0.3, ys = CS - 0.3, yi = CI - 0.3, yn = CN + 0.3, xEnd = 12.7
    const z0 = EAVE + 0.3 * KC - 0.05, rise = 4.7
    // The form of an inflated skin over the L: its height h solves lap(h) = -q with h = 0 on the edge. The arms
    // come out as barrels and the corner swells into a dome between them. Both arms run on past their ends.
    const hs = 0.3, ix = (x: number) => (x - xw) / hs, y00 = ys - 9, y11 = yn + 9
    const NX = Math.round((26 - xw) / hs), NY = Math.round((y11 - y00) / hs), q = (8 * rise) / ((xe - xw) * (xe - xw))
    const hh = SHELL.length ? SHELL : new Array((NX + 1) * (NY + 1)).fill(0) as number[]
    if (!SHELL.length) {
      const inside = (x: number, y: number) => x > xw + 0.01 && (x < xe - 0.01 || (y > yi + 0.01 && y < yn - 0.01))
      const idx: number[] = []
      for (let j = 0; j <= NY; j++) for (let i = 1; i <= NX; i++) if (inside(xw + i * hs, y00 + j * hs)) idx.push(j * (NX + 1) + i)
      const w = NX + 1, get = (n: number, d: number, back: number) => (n + d < 0 || n + d >= hh.length ? hh[n + back] : hh[n + d])
      for (let it = 0; it < 900; it++) for (const n of idx) {
        const right = n % w === NX ? hh[n - 1] : hh[n + 1]
        hh[n] += 1.93 * ((hh[n - 1] + right + get(n, -w, w) + get(n, w, -w) + q * hs * hs) / 4 - hh[n])
      }
      SHELL.push(...hh)
    }
    const h = (x: number, y: number) => {
      const u = Math.max(0, Math.min(NX - 1e-6, ix(x))), v = Math.max(0, Math.min(NY - 1e-6, (y - y00) / hs)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, w = NX + 1
      return z0 + (hh[j * w + i] * (1 - a) + hh[j * w + i + 1] * a) * (1 - b) + (hh[(j + 1) * w + i] * (1 - a) + hh[(j + 1) * w + i + 1] * a) * b
    }
    // Where the long arm's barrel runs into the tiles of the north and south ranges.
    const meets = (x: number, y: number, dir: number) => {
      let a = y, b = y + dir * 7
      if (h(x, a) <= roofZ(RANGES, [x, a]) + 0.02) return a
      for (let k = 0; k < 40; k++) { const m = (a + b) / 2; if (h(x, m) > roofZ(RANGES, [x, m])) a = m; else b = m }
      return a
    }
    const lines = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
    // The steel grid is 1.17 m square; the mesh follows it (detail) or every second line, longer on the straight barrel (low).
    const xs = lines(xw, xe, detail ? 16 : 8), yc = lines(yi, yn, detail ? 12 : 6), xc = lines(xe, xEnd, detail ? 12 : 4)
    const pitch = (yn - yi) / 12
    const south = detail ? lines(0, 23, 23).map((k) => yi - pitch * (23 - k)) : [20, 16, 12, 8, 4, 2].map((k) => yi - k * pitch)
    const ends = detail ? 5 : 3
    const ysAll = [...Array.from({ length: ends }, (_, k) => ys - (ends - k) * (6 / ends)), ...south.filter((y) => y > ys + 0.3 && y < yi - 0.1), ...(detail ? [] : [ys]), ...yc, ...Array.from({ length: ends }, (_, k) => yn + (k + 1) * (5.4 / ends))].sort((a, b) => a - b)
    const yS = xs.map((x) => meets(x, ys, -1)), yN = xs.map((x) => meets(x, yn, 1))
    const on = (x: number, y: number): V3 => [x, y, h(x, y)]
    const main = ysAll.map((y) => xs.map((x, i) => on(x, Math.max(yS[i], Math.min(yN[i], y)))))
    const arm = yc.map((y) => xc.map((x) => on(x, y)))
    const nrm = (p: V3): V3 => { const e = 0.35, gx = (h(p[0] + e, p[1]) - h(p[0] - e, p[1])) / (2 * e), gy = (h(p[0], p[1] + e) - h(p[0], p[1] - e)) / (2 * e), l = Math.hypot(gx, gy, 1); return [-gx / l, -gy / l, 1 / l] }
    const apart = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 0.02
    const tri = (a: V3, b: V3, c: V3) => { if (apart(a, b) && apart(b, c) && apart(a, c)) glass.tri(a, b, c, undefined, undefined, undefined, [nrm(a), nrm(b), nrm(c)]) }
    for (const g of [main, arm]) for (let j = 0; j < g.length - 1; j++) for (let i = 0; i < g[j].length - 1; i++) {
      const [a, b, c, d] = [g[j][i], g[j][i + 1], g[j + 1][i + 1], g[j + 1][i]]
      tri(a, b, c); tri(a, c, d)
    }
    // The grid's bars, as thin pale strips just over the glass: every line in the detail model, a few bold arches in the low.
    const bar = (a: V3, b: V3, w: number) => {
      if (!apart(a, b)) return
      const n: V3 = nrm([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]), t: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...t), off = detail ? 0.12 : 0.2
      const s: V3 = [((n[1] * t[2] - n[2] * t[1]) / l) * w / 2, ((n[2] * t[0] - n[0] * t[2]) / l) * w / 2, ((n[0] * t[1] - n[1] * t[0]) / l) * w / 2]
      const P = (p: V3, k: number): V3 => [p[0] + s[0] * k + n[0] * off, p[1] + s[1] * k + n[1] * off, p[2] + s[2] * k + n[2] * off]
      poly(stone, [P(a, -1), P(b, -1), P(b, 1), P(a, 1)], n)
    }
    const J = ysAll.length
    if (detail) {
      for (let j = 0; j < J; j++) for (let i = 0; i < xs.length - 1; i++) if (ysAll[j] > yS[i] && ysAll[j] < yN[i] || ysAll[j] > yS[i + 1] && ysAll[j] < yN[i + 1]) bar(main[j][i], main[j][i + 1], 0.09)
      for (let i = 1; i < xs.length; i++) for (let j = 0; j < J - 1; j++) if (i < xs.length - 1 || (ysAll[j] >= yi - 0.01 && ysAll[j + 1] <= yn + 0.01)) bar(main[j][i], main[j + 1][i], 0.09)
      for (let j = 1; j < yc.length - 1; j++) for (let i = 0; i < xc.length - 1; i++) bar(arm[j][i], arm[j][i + 1], 0.09)
      for (let i = 1; i < xc.length - 1; i++) for (let j = 0; j < yc.length - 1; j++) bar(arm[j][i], arm[j + 1][i], 0.09)
    } else {
      const bold = [...south.slice(0, 5), yc[0], yc[2], yc[4], yc[6]]
      for (let j = 0; j < J; j++) if (bold.includes(ysAll[j])) for (let i = 0; i < xs.length - 1; i++) bar(main[j][i], main[j][i + 1], 0.16)
      for (const i of [2]) for (let j = 0; j < yc.length - 1; j++) bar(arm[j][i], arm[j + 1][i], 0.16)
    }
    // The edge beam: a pale kerb along the whole foot of the glass, on the tiles.
    const kerb = (pts: V3[], out: (p: V3) => XY) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [a, b] = [pts[i], pts[i + 1]]
        if (!apart(a, b)) continue
        const A = (p: V3, d: number, u: number): V3 => { const o = out(p); return [p[0] + o[0] * d, p[1] + o[1] * d, p[2] + u] }
        const m = out(a)
        poly(stone, [A(a, -0.1, 0.16), A(b, -0.1, 0.16), A(b, 0.22, 0.16), A(a, 0.22, 0.16)], [0, 0, 1])
        poly(stone, [A(a, 0.22, -0.3), A(b, 0.22, -0.3), A(b, 0.22, 0.16), A(a, 0.22, 0.16)], [m[0], m[1], 0])
        poly(stone, [A(a, -0.1, -0.3), A(b, -0.1, -0.3), A(b, -0.1, 0.16), A(a, -0.1, 0.16)], [-m[0], -m[1], 0])
      }
    }
    const mid = (xw + xe) / 2, R = (xe - xw) / 2
    const endOut = (sg: number) => (p: V3): XY => { const u = Math.max(-1, Math.min(1, (p[0] - mid) / R)); return [u * 0.8, sg * Math.sqrt(Math.max(0, 1 - u * u * 0.64))] }
    kerb([on(xw, ys), on(xw, yn)], () => [-1, 0]); kerb([on(xe, ys), on(xe, yi)], () => [1, 0])
    kerb([on(xe, yi), on(xEnd, yi)], () => [0, -1]); kerb([on(xe, yn), on(xEnd, yn)], () => [0, 1])
    kerb(xs.map((x, i) => on(x, yN[i])), endOut(1)); kerb(xs.map((x, i) => on(x, yS[i])), endOut(-1))
    kerb(yc.map((y) => on(xEnd, y)), () => [1, 0])
    // East of the short arm: a tiled half cone falling from the end arch to a flat pale roof before the hall.
    const TX1 = 18.6, ym = (yi + yn) / 2, ry = (yn - yi) / 2
    poly(stone, [[xEnd - 0.5, CI - 0.4, EAVE], [TX1, CI - 0.4, EAVE], [TX1, CN + 0.4, EAVE], [xEnd - 0.5, CN + 0.4, EAVE]], [0, 0, 1])
    const foot = (y: number): V3 => [xEnd + 0.1 + 3.6 * Math.sqrt(Math.max(0, 1 - ((y - ym) / ry) ** 2)), y, EAVE - 0.05]
    for (let j = 0; j < yc.length - 1; j++) {
      const [a, b] = [on(xEnd, yc[j]), on(xEnd, yc[j + 1])], [c, d] = [foot(yc[j + 1]), foot(yc[j])]
      a[2] += 0.04; b[2] += 0.04
      const up: V3 = [0.6, (yc[j] + yc[j + 1]) / 2 > ym ? 0.3 : -0.3, 1]
      poly(tile, [a, b, c], up); poly(tile, [a, c, d], up)
    }
    // On the link's court slope: a lean-to over the flat roof's south side, a flat-topped dormer.
    const cz = (y: number) => EAVE + KC * (CI - y)
    {
      const [x0, x1, y1, zt] = [12.9, 17.4, CI + 0.35, 19.0], y0 = CI - (zt + 0.7 - EAVE) / KC
      poly(brick, [[x0, y1, EAVE - 0.05], [x1, y1, EAVE - 0.05], [x1, y1, zt], [x0, y1, zt]], [0, 1, 0])
      for (const [x, sg] of [[x0, -1], [x1, 1]]) poly(brick, [[x, y1, EAVE - 0.05], [x, y1, zt], [x, y0, zt + 0.7], [x, CI, EAVE - 0.05]], [sg, 0, 0])
      poly(tile, [[x0 - 0.15, y1 + 0.2, zt], [x1 + 0.15, y1 + 0.2, zt], [x1 + 0.15, y0 - 0.1, zt + 0.72], [x0 - 0.15, y0 - 0.1, zt + 0.72]], [0, 0.2, 1])
      poly(tile, [[x0 - 0.15, y1 + 0.2, zt - 0.14], [x1 + 0.15, y1 + 0.2, zt - 0.14], [x1 + 0.15, y1 + 0.2, zt], [x0 - 0.15, y1 + 0.2, zt]], [0, 1, 0])
      poly(tile, [[x0 - 0.15, y1 + 0.2, zt - 0.14], [x1 + 0.15, y1 + 0.2, zt - 0.14], [x1 + 0.15, y0 - 0.1, zt + 0.58], [x0 - 0.15, y0 - 0.1, zt + 0.58]], [0, 0, -1])
      for (const [x, sg] of [[x0 - 0.15, -1], [x1 + 0.15, 1]]) poly(tile, [[x, y1 + 0.2, zt - 0.14], [x, y1 + 0.2, zt], [x, y0 - 0.1, zt + 0.72], [x, y0 - 0.1, zt + 0.58]], [sg, 0, 0])
    }
    prism(tile, rect(5.3, 7.3, -2.0, 1.6), cz(1.6) - 0.2, 22.6, tile)
  }


  // ---- windows ---------------------------------------------------------------------
  /** A rectangular window: panel, and in the detail model a sill and a white cross of bars. */
  const rw = (f: Face, s: number, w: number, z0: number, z1: number, o: { bars?: number; transom?: number; sill?: boolean; frame?: number } = {}) => {
    f.quad(win, s, w, z0, z1)
    if (!detail) return
    if (o.sill !== false) f.block(stone, s, w + 0.2, z0 - 0.16, z0, 0.16, stone, true)
    const nb = o.bars ?? (w > 1.6 ? 2 : 1)
    for (let i = 1; i < nb; i++) f.quad(stone, s - w / 2 + (w * i) / nb, 0.1, z0, z1, 0.12)
    if (o.transom !== 0) {
      const zt = z0 + (z1 - z0) * (o.transom ?? 0.72)
      f.quad(stone, s, w, zt - 0.05, zt + 0.05, 0.12)
    }
    if (o.frame) {
      const fr = o.frame
      f.quad(stone, s, w + 2 * fr, z1, z1 + fr)
      f.quad(stone, s - w / 2 - fr / 2, fr, z0, z1)
      f.quad(stone, s + w / 2 + fr / 2, fr, z0, z1)
    }
  }
  /** A round-headed window. */
  const aw = (f: Face, s: number, w: number, z0: number, z1: number, bars = 1) => {
    f.arched(win, s, w, z0, z1 - w / 2)
    if (!detail) return
    f.block(stone, s, w + 0.2, z0 - 0.16, z0, 0.16, stone, true)
    for (let i = 1; i < bars; i++) f.quad(stone, s - w / 2 + (w * i) / bars, 0.09, z0, z1 - w / 2, 0.12)
    f.quad(stone, s, w, z1 - w / 2 - 0.05, z1 - w / 2 + 0.05, 0.12)
  }
  /** A pair of windows (the north range's rhythm). */
  const pair = (f: Face, s: number, z0: number, z1: number, w = 0.95, gap = 0.3) => {
    rw(f, s - (w + gap) / 2, w, z0, z1); rw(f, s + (w + gap) / 2, w, z0, z1)
  }
  /** A statue: plinth, body and head, standing on a corbel at height z on face f. */
  const statue = (f: Face, s: number, z: number, h: number, d = 0.45) => {
    f.block(stone, s, 0.7, z - 0.35, z, d + 0.15, stone, true)
    const c = f.P(s, 0, 0), dir = f.o
    const cx = c[0] + dir[0] * (d * 0.65), cy = c[1] + dir[1] * (d * 0.65)
    cyl(stone, [cx, cy], 0.26, 0.2, z, z + h * 0.8, 6, stone)
    cyl(stone, [cx, cy], 0.13, 0.13, z + h * 0.8, z + h, 6, stone)
  }

  // ---- the entrance front (east) -------------------------------------------------------------
  {
    const f = F([EF.x1, EF.y0], [EF.x1, EF.y1]), mid = f.L / 2 // s runs south to north
    // big windows flanking the portal
    for (const s of [mid - 4.75, mid + 4.75]) rw(f, s, 2.7, 1.1, 5.0, { bars: 3, frame: 0.2 })
    // the stone portal: two fluted pilasters, an entablature with the arms, the arched oak door
    f.block(stone, mid, 4.6, 0.0, 6.2, 0.3, stone, false)
    if (!detail) { f.arched(win, mid, 2.3, 3.4, 3.5, 0.36); f.quad(door, mid, 2.3, 0.35, 3.4, 0.36) }
    if (detail) {
      f.arched(win, mid, 2.3, 3.4, 3.5, 0.36) // the glazed fanlight over the doors
      f.quad(door, mid, 2.3, 0.35, 3.4, 0.36)
      f.block(door, mid, 2.3, 3.3, 3.45, 0.48, door, true, 0.36)
      f.quad(door, mid, 0.1, 3.45, 4.62, 0.42)
      for (const sg of [-1, 1]) {
        f.quad(tile, mid + sg * 0.05, 0.03, 0.4, 3.3, 0.42) // the joint of the two leaves
        for (let i = 0; i < 4; i++) f.block(door, mid + sg * 0.58, 0.56, 0.75 + i * 0.63, 1.27 + i * 0.63, 0.44, door, true, 0.36) // their carved panels
        f.block(stone, mid + sg * 1.87, 0.66, 0.35, 5.75, 0.42, stone, false, 0.3) // fluted pilasters
        for (let i = 0; i < 4; i++) f.quad(tile, mid + sg * (1.87 - 0.21 + i * 0.14), 0.05, 0.7, 5.5, 0.48)
      }
      f.block(stone, mid, 1.4, 4.78, 5.95, 0.44, stone, true, 0.3) // the cartouche with the arms
    }
    flight(f, mid, 6.2, 0.35, 0.3, 7)
    // balcony and the triple window over the portal, with a little pediment
    f.block(stone, mid, 4.0, 6.2, 6.5, 0.9, stone, true, 0.3)
    rw(f, mid, 2.9, 6.6, 9.6, { bars: 3, frame: 0.25 })
    f.block(stone, mid, 3.6, 9.85, 10.25, 0.18, stone, true)
    if (detail) {
      // pediment and the balcony's railing (a rail on posts)
      poly(stone, [f.P(mid - 1.8, 10.25, 0.12), f.P(mid + 1.8, 10.25, 0.12), f.P(mid, 10.9, 0.12)], f.N)
      f.block(tile, mid, 3.9, 7.25, 7.33, 0.86, tile, true, 0.8)
      for (let i = 0; i <= 8; i++) f.block(tile, mid - 1.9 + (3.8 * i) / 8, 0.06, 6.5, 7.25, 0.86, tile, false, 0.8)
    }
    // oval windows in stone frames
    for (const s of [mid - 4.3, mid + 4.3]) {
      f.oval(win, s, 8.6, 0.55, 0.78, detail ? 16 : 8)
      if (detail) f.ovalRing(stone, s, 8.6, 0.55, 0.78, 0.22, 16)
    }
    // the tiled pent roof between the first floor and the attic
    {
      const z0 = 11.1, z1 = 11.6, d = 0.75
      poly(tile, [f.P(0, z0, d), f.P(f.L, z0, d), f.P(f.L, z1, 0), f.P(0, z1, 0)], [f.N[0], f.N[1], 1.4])
      poly(tile, [f.P(0, z0 - 0.12, d), f.P(f.L, z0 - 0.12, d), f.P(f.L, z0, d), f.P(0, z0, d)], f.N)
      poly(tile, [f.P(0, z0 - 0.12, 0), f.P(f.L, z0 - 0.12, 0), f.P(f.L, z0 - 0.12, d), f.P(0, z0 - 0.12, d)], [0, 0, -1])
      for (const s of [0, f.L]) poly(tile, [f.P(s, z0 - 0.12, 0), f.P(s, z0 - 0.12, d), f.P(s, z0, d), f.P(s, z1, 0)], [f.t[0] * (s ? 1 : -1), f.t[1] * (s ? 1 : -1), 0])
    }
    // the attic: three pairs of windows between pilasters, the cornice and four statue groups
    for (const s of [mid - 4.4, mid, mid + 4.4]) pair(f, s, 12.05, 13.45, 1.05, 0.38)
    f.block(stone, mid, f.L, 14.55, 14.95, 0.3, stone, true)
    for (const s of [0.3, 5.0, 9.6, 14.3]) {
      f.block(stone, s, 0.9, 14.95, 15.45, 0.45, stone, false)
      if (detail) {
        f.block(brick, s, 0.7, 11.65, 14.55, 0.16, brick, false)
        for (const ds of [-0.25, 0.25]) {
          const c = f.P(s + ds, 0, 0)
          cyl(stone, [c[0] + f.o[0] * 0.2, c[1] + f.o[1] * 0.2], 0.22, 0.16, 15.45, 16.45, 6, stone)
          cyl(stone, [c[0] + f.o[0] * 0.2, c[1] + f.o[1] * 0.2], 0.11, 0.11, 16.45, 16.75, 6, stone)
        }
      }
    }
    if (detail) for (const s of [mid - 4.4, mid, mid + 4.4]) f.block(stone, s, 1.3, 13.75, 14.15, 0.1, stone, true) // gilt reliefs over the attic windows
    // two eyebrow dormers on the hall roof's east slope
    const sl = slope([H.x1, H.y0], [H.x1, H.y1], P_H)
    for (const y of [EF.y0 + 3.2, EF.y1 - 3.2]) eyebrow(tile, win, sl, y - H.y0, 2.2, 3.2, 0.95, ARC + 2)
  }

  // ---- the entrance court's wings ---------------------------------------------------------------
  {
    // north-east wing, south face (on the court) and south-east wing, north face
    const fN = F([NE.x1, NE.y0], [EF.x1, NE.y0]) // runs west
    const fS = F([EF.x1, SE.y1], [SE.x1, SE.y1]) // runs east
    for (const [f, rev] of [[fN, false], [fS, true]] as [Face, boolean][]) {
      for (const k of [0, 1, 2]) {
        const st = (f.L - 4.6) / 2, c = 1.6 + k * st, s = rev ? f.L - c : c
        rw(f, s, 1.3, 1.2, 4.9, { bars: 2 }); rw(f, s, 1.3, 6.3, 9.5, { bars: 2 })
      }
      // the side door near the court's inner corner, on its steps
      const sd = rev ? 0.95 : f.L - 0.95
      f.block(stone, sd, 1.6, 0.0, 3.4, 0.12, stone, false)
      f.quad(door, sd, 1.1, 0.3, 2.9, 0.18)
      flight(f, sd, 1.6, 0.3, 0.12, 5)
    }
    // the wings' east faces: next to the court a stone-framed bay of three
    // lights in four rows over a panelled base, then blank brick
    const bay = (f: Face, s: number) => {
      f.block(stone, s, 3.2, 0, 10.3, 0.14, stone, false)
      for (const [z0, z1] of [[1.2, 3.1], [3.7, 5.8], [6.2, 8.2], [8.6, 9.9]]) {
        if (!detail) { f.quad(win, s, 2.6, z0, z1, 0.2); continue }
        for (const k of [-0.95, 0, 0.95]) { f.quad(win, s + k, 0.7, z0, z1, 0.2); f.quad(stone, s + k, 0.06, z0, z1, 0.26) }
      }
    }
    const fE = F([NE.x1, NE.y0], [NE.x1, NE.y1]), fE2 = F([SE.x1, SE.y0], [SE.x1, SE.y1])
    if (detail) {
      f_plinth(fE); f_plinth(fE2)
      for (const [z, w, k] of [[9.5, 4.4, -0.4], [8.75, 5.2, 0], [8.0, 4.1, 0.55]]) fE.block(stone, 7.8 + k, w, z, z + 0.5, 0.08, stone, true) // the gilt lettering's three lines, as bands
      fE.block(tile, 7.8, 2.1, 5.0, 7.2, 0.14, tile, true) // the bronze arms
      for (const z of [4.2, 3.6, 3.0]) fE2.block(stone, 6.6, 2.4, z, z + 0.28, 0.08, stone, true) // the small gilt lettering by the south wing's bay
    }
    bay(fE, 2.4); bay(fE2, fE2.L - 2.4)
    // north face of the north-east wing, south face of the south-east wing
    const fNn = F([NE.x1, NE.y1], [33.78, NE.y1]), fSs = F([36.75, SE.y0], [SE.x1, SE.y0])
    for (const f of [fNn, fSs]) for (let k = 0; k < 4; k++) {
      const s = 1.8 + k * ((f.L - 3.6) / 3)
      rw(f, s, 1.3, 1.2, 4.6); rw(f, s, 1.3, 6.3, 9.3)
    }
    // dormers where the orthophoto shows them
    const slope4: [Slope, number[], number][] = [
      [slope([NE.x1, NE.y1], [33.78, NE.y1], P_WING), [NE.x1 - 40.2], 2.4], [slope([32.9, NE.y0], [NE.x1, NE.y0], P_WING), [44 - 32.9], 1.3],
      [slope([SE.x1, SE.y1], [32.9, SE.y1], P_SEW), [SE.x1 - 43, SE.x1 - 37.6], 1.4],
    ]
    if (detail) for (const [sl, ss, w] of slope4) for (const s of ss) boxDormer(brick, tile, win, sl, s, 0.9, w, sl.z(0.9) + 1.4, w > 2 ? 3 : 1, detail, stone)
  }
  /** Steps from a door's sill down to y = 0, w wide, starting d0 out of the face: the map's ground hides what it covers. */
  function flight(f: Face, s: number, w: number, sill: number, d0: number, most: number) {
    const rise = 0.2, tread = 0.34
    for (let k = 0; k < most; k++) {
      const z = sill + LIFT - rise * (k + 1), a = d0 + tread * k
      if (z > 0.2) steps.push(() => f.block(stone, s, w, 0, z, a + tread, stone, false, a))
    }
  }
  function f_plinth(f: Face) { f.block(stone, f.L / 2, f.L, 0, 0.8, 0.08, stone, false) }

  // ---- the hall's south front: four tall windows between statues, the pedimented dormer -----------
  {
    const f = F([H.x0, H.y0], [H.x1, H.y0]), cx = 26.2 - H.x0
    for (let k = 0; k < 4; k++) {
      const s = cx + (k - 1.5) * 3.9
      rw(f, s, 2.4, 6.0, 12.8, { bars: 4, transom: 0.85 })
      rw(f, s, 2.0, 1.6, 4.6, { bars: 3 })
      if (detail) {
        f.quad(win, s, 2.0, 0.3, 0.9) // basement lights
        f.quad(brick, s, 2.9, 13.0, 13.4, 0.1) // the brick relieving arch over the window, as a lintel band
      }
    }
    if (detail) for (let k = 0; k < 5; k++) statue(f, cx + (k - 2) * 3.9, 11.0, 1.9)
    // the pedimented dormer (Zwerchhaus) with four arched windows and the Hamburg arms
    const x0 = 22.45, x1 = 29.95, xm = (x0 + x1) / 2, zt = 18.5
    const sl = slope([H.x0, H.y0], [H.x1, H.y0], P_H)
    const fd = pediment(-1, x0, x1, H.y0, 15.2, zt, 21.1, sl.d(21.4) + 0.3)
    f.block(stone, xm - H.x0, x1 - x0, zt - 0.3, zt, 0.25, stone, true) // the pediment's cornice
    for (let k = 0; k < 4; k++) aw(fd, 0.6 + (k + 0.5) * ((fd.L - 1.2) / 4), 0.85, 16.0, 17.75, 2)
    if (detail) {
      fd.block(stone, fd.L / 2, 2.6, zt + 0.1, zt + 1.6, 0.25, stone, true) // the arms with the lions
      for (const s of [0.23, fd.L - 0.23]) fd.block(stone, s, 0.46, 15.6, 17.9, 0.3, stone, true) // the dolphin volutes
    }
  }

  // ---- the ranges' fronts under the mansard: pairs of windows, three-light dormers standing on the eave ----
  /** One bay: a pair of windows on two floors, a basement light, its dormers. */
  const bayN = (f: Face, sl: Slope | null, s: number, sd = s, light = true) => {
    pair(f, s, 2.6, 5.5); pair(f, s, 8.0, 11.2)
    if (detail && light) for (const ds of [-0.625, 0.625]) f.arched(win, s + ds, 0.95, 0.5, 0.95)
    if (!sl) return
    boxDormer(brick, tile, win, sl, sd, -0.1, 2.6, 17.0, 3, detail, stone)
    if (detail) boxDormer(tile, tile, win, sl, sd, 2.1, 1.2, sl.z(2.1) + 0.95, 1, detail, stone)
  }
  { // the east range on the yard: five bays (dormers from the orthophoto; its windows are not photographed)
    const f = F([E.x1, E.y0], [E.x1, C.y0]), sl = slope([E.x1, E.y0], [E.x1, C.y0], P_E)
    for (let k = 0; k < 5; k++) bayN(f, sl, -31.3 + k * 4.9 - E.y0, undefined, k < 4) // the map's ground covers the last basement lights
    if (detail) f.block(stone, f.L / 2, f.L, 12.9, 13.28, 0.2, stone, true) // eaves cornice
  }

  // ---- the south range: its taller middle with the arches of the Villa Rücker, plain lower ends ------------
  {
    const f = F([SC.x0, S.y0], [SC.x1, S.y0]), m = f.L / 2
    for (let k = -2; k <= 2; k++) {
      const s = m + k * 2.05
      rw(f, s, 1.3, 3.3, 6.1); rw(f, s, 1.3, 7.4, 10.0)
      f.arched(win, s, 1.45, 10.7, 14.2) // the open arcade of the top floor
      if (detail) {
        f.block(tile, s, 1.45, 10.7, 11.6, 0.16, tile, true) // its railing
        if (k < 2) f.block(brick, s + 1.025, 0.4, 7.2, 14.6, 0.14, brick) // the piers between
        f.quad(win, s, 1.1, 0.5, 1.7)
      }
    }
    for (const sg of [-1, 1]) {
      const c = m + sg * 7.9
      for (const d of [-0.95, 0.95]) { rw(f, c + d, 1.3, 3.3, 6.1); rw(f, c + d, 1.3, 7.4, 10.0); if (detail) f.quad(win, c + d, 0.9, 0.5, 1.7) }
      aw(f, c, 1.45, 11.0, 14.6, 2) // the arched window on a balcony
      f.block(stone, c, 3.0, 10.55, 10.8, 0.7, stone, true)
      if (detail) {
        for (let i = 0; i <= 8; i++) f.block(tile, c - 1.4 + 0.35 * i, 0.06, 10.8, 11.65, 0.64, tile, false, 0.58)
        f.block(tile, c, 2.9, 11.65, 11.73, 0.64, tile, true, 0.58)
        for (const d of [-1.55, -1.25, 1.25, 1.55]) f.block(brick, c + d, 0.16, 11.9, 16.3, 0.1, brick) // the paired strips
      }
    }
    f.block(stone, m, f.L, 2.6, 2.85, 0.15, stone, true) // the string course over the basement
    if (detail) for (const d of [-3.6, -1.8, 0, 1.8, 3.6]) f.block(stone, m + d, d ? 1.2 : 1.6, 6.45, d ? 6.95 : 7.15, 0.14, stone, true) // the arms and garlands, as low blocks
    f.block(stone, m + 4.1, 2.9, 0, 2.5, 0.12, stone, false)
    f.arched(door, m + 4.1, 2.3, 0.1, 1.25, 0.18) // the gateway (1930 photo)
    // High in two halves: the extra feet make the map read the low south-east corner, as it does in Low, so both stand at one height
    if (detail) for (const d of [-0.725, 0.725]) flight(f, m + 4.1 + d, 1.45, 0.1, 0.12, 14)
    else flight(f, m + 4.1, 2.9, 0.1, 0.12, 14)
    const sc = slope([SC.x0, S.y0], [SC.x1, S.y0], P_SC)
    boxDormer(brick, tile, win, sc, -11.4 - SC.x0, 1.3, 6.0, sc.z(1.3) + 1.5, detail ? 7 : 4, detail, stone) // the long dormer
    const sl = slope([S.x0, S.y0], [S.x1, S.y0], P_S)
    for (const x of [-26.2, 5.1]) boxDormer(brick, tile, win, sl, x - S.x0, -0.1, 2.6, 17.0, 3, detail, stone)
    // its west end on the park: three windows on two floors, two dormers
    const fw = F([S.x0, W.y0], [S.x0, S.y0]), sw = slope([S.x0, W.y0], [S.x0, S.y0], P_SW)
    for (const s of [2.6, 6.6, 10.6]) { rw(fw, s, 1.7, 2.6, 5.5, { bars: 2 }); rw(fw, s, 1.7, 8.0, 11.2, { bars: 2 }); if (detail) fw.arched(win, s, 0.95, 0.3, 0.75) }
    for (const s of [4.2, 9.0]) boxDormer(brick, tile, win, sw, s, -0.1, 2.4, 17.0, 2, detail, stone)
  }

  // ---- the west front on the park ----------------------------------------------------------------------
  {
    const f = F([W.x0, W.y1], [W.x0, W.y0]), ym = -4.2, sAt = (y: number) => W.y1 - y // runs south
    // the hall: five bays of tall triple windows over shorter ones
    for (let k = -2; k <= 2; k++) {
      const s = sAt(ym + k * 6.4)
      rw(f, s, 4.4, 9.0, 15.4, { bars: 3, transom: 0.8 })
      rw(f, s, 4.4, 2.6, 7.0, { bars: 3 })
      if (detail) f.quad(win, s, 4.4, 0.5, 1.4)
    }
    // a portal under two small windows at either end
    for (const sg of [-1, 1]) {
      const s = sAt(ym + sg * 19.0)
      rw(f, s, 1.4, 6.5, 8.1); rw(f, s, 1.4, 11.3, 13.5)
      f.block(stone, s, 2.7, 0.0, 4.3, 0.3, stone, true)
      f.arched(door, s, 1.5, 0.3, 2.9, 0.36)
      flight(f, s, 2.7, 0.3, 0.3, 14)
      if (detail) poly(stone, [f.P(s - 1.45, 4.3, 0.24), f.P(s + 1.45, 4.3, 0.24), f.P(s, 5.1, 0.24)], f.N)
    }
    // five eyebrow dormers on the hall roof
    const sl = slope([W.x0, W.y1], [W.x0, W.y0], P_W)
    for (let k = -2; k <= 2; k++) eyebrow(tile, win, sl, sAt(ym + k * 6.4), 2.4, 2.8, 0.85, ARC + 2)
  }

  // ---- the north range: pairs of windows, statues in niches, a mansard with three-light dormers ----------------
  {
    const f1 = F([N1.x1, N1.y1], [NP.x1, N1.y1]) // runs west from the hall gable to the stair tower
    const f2 = F([NP.x0, N2.y1], [N2.x0, N2.y1]) // west of the stair tower
    const sl1 = slope([N1.x1, N1.y1], [N1.x0, N1.y1], P_N), sl2 = slope([N2.x1, N2.y1], [N2.x0, N2.y1], P_N2)
    const xs1 = [14.15, 9.15, 4.15, -0.85, -5.85], xs2 = [-17.9, -22.5, -27.1]
    for (const [f, xs, sl, r] of [[f1, xs1, sl1, N1], [f2, xs2, sl2, N2]] as [Face, number[], Slope, typeof N1][]) {
      const sOf = (x: number) => f.a[0] - x
      xs.forEach((x, i) => {
        bayN(f, x < -25 ? null : sl, sOf(x), r.x1 - x) // the orthophoto shows no dormer beside the west corner
        if (detail && i < xs.length - 1) {
          const sn = (sOf(x) + sOf(xs[i + 1])) / 2
          for (const z of [3.3, 8.7]) { f.arched(brick, sn, 0.95, z - 0.3, z + 1.9, 0.03); statue(f, sn, z, 1.7, 0.2) }
        }
      })
      if (detail) f.block(stone, f.L / 2, f.L, 12.9, 13.28, 0.2, stone, true) // eaves cornice
    }
    // the north range's west end: three windows on two floors and a dormer
    const fw = F([N2.x0, N2.y1], [N2.x0, W.y1])
    for (const s of [1.6, 5.2, 8.8]) { rw(fw, s, 1.7, 2.6, 5.5, { bars: 2 }); rw(fw, s, 1.7, 8.0, 11.2, { bars: 2 }); if (detail) fw.arched(win, s, 0.95, 0.3, 0.75) }
    boxDormer(brick, tile, win, slope([N2.x0, N2.y1], [N2.x0, W.y1], P_NW), 5.2, -0.1, 2.6, 17.0, 3, detail, stone)
    // small dormers on the court slopes, over the glass
    if (detail) {
      const cn = slope([N2.x0, CN], [H.x0, CN], P_CT), ce = slope([CE, CI], [CE, CS], P_CT)
      for (const x of [2.3, 7.1, 11.9]) boxDormer(tile, tile, win, cn, x - N2.x0, 2.3, 1.2, cn.z(2.3) + 0.95, 1, detail, stone)
      for (let k = 0; k < 5; k++) boxDormer(tile, tile, win, ce, CI + 4.2 + k * 4.35, 1.7, 1.2, ce.z(1.7) + 0.95, 1, detail, stone)
    }
  }

  // ---- the stair tower on the north (Nordgiebel with the sun relief) ------------------------------------------
  {
    const f = F([NP.x1, NP.y1], [NP.x0, NP.y1]), m = f.L / 2
    pair(f, m, 1.5, 4.6, 1.3, 0.4); pair(f, m, 6.2, 9.4, 1.3, 0.4)
    for (const ds of [-0.85, 0.85]) aw(f, m + ds, 1.3, 10.9, 13.9); for (const ds of [-0.85, 0.85]) aw(f, m + ds, 1.3, 15.0, 17.9)
    if (detail) {
      f.block(stone, m, 3.6, 19.6, 21.4, 0.18, stone, true) // the sun relief
      f.block(stone, m, f.L, 18.6, 18.78, 0.15, stone, true)
      const c = f.P(m, 0, 0)
      box(brick, c[0] - 0.4, c[0] + 0.4, c[1] - 0.8, c[1], 22.8, 24.0, stone) // apex pier
      revolve(stone, [c[0], c[1] - 0.4], [[0.35, 24.0], [0.5, 24.4], [0.45, 24.9], [0.2, 25.3], [0.02, 25.45]], 8) // the pine-cone finial
    }
    for (const f2 of [F([NP.x0, NP.y1], [NP.x0, N2.y1]), F([NP.x1, N1.y1], [NP.x1, NP.y1])]) { rw(f2, f2.L / 2, 1.1, 6.2, 9.4); rw(f2, f2.L / 2, 1.1, 10.9, 13.6) }
  }

  // ---- the hall's north end: the pavilion's front, the balconies, the portal in the west return wall ---------------
  {
    const f = F([HN.x1, HP.y1], [HN.x0, HP.y1]), sOf = (x: number) => HN.x1 - x
    for (const x of [18.55, 22.2, 24.6, 27.0, 29.4, 32.5]) {
      const end = x < HP.x0 || x > HP.x1
      aw(f, sOf(x), 1.3, 1.6, 6.4, 2); rw(f, sOf(x), 1.3, 7.4, end ? 9.9 : 10.4)
      if (!end) rw(f, sOf(x), 1.3, 12.2, 15.6)
    }
    const fb = F([HN.x1, HN.y1], [HN.x0, HN.y1])
    for (const x of [18.55, 32.5]) fb.quad(win, sOf(x), 1.2, ZB + 0.15, 13.2) // the balcony doors
    if (detail) {
      f.block(stone, sOf((HP.x0 + HP.x1) / 2), HP.x1 - HP.x0, 16.3, 16.6, 0.2, stone, true) // eaves cornice
      const rail = (a: XY, b: XY) => { // bars and a handrail, closed on every side, just inside the edge from a to b
        const g = F(a, b), n = Math.max(2, Math.round(g.L / 0.36))
        const bar = (s: number, w: number, d0: number, d1: number, z0: number, z1: number, under: boolean) => {
          const u = g.P(s - w / 2, 0, d0), v = g.P(s + w / 2, 0, d1)
          box(stone, Math.min(u[0], v[0]), Math.max(u[0], v[0]), Math.min(u[1], v[1]), Math.max(u[1], v[1]), z0, z1, under ? stone : null, under)
        }
        for (let i = 0; i <= n; i++) bar(0.09 + ((g.L - 0.18) * i) / n, 0.07, -0.12, -0.05, ZB, ZB + 0.95, false)
        bar(g.L / 2, g.L - 0.08, -0.13, -0.04, ZB + 0.95, ZB + 1.04, true)
      }
      rail([HP.x0, HP.y1], [HN.x0, HP.y1]); rail([HN.x0, HP.y1], [HN.x0, HN.y1])
      rail([HN.x1, HP.y1], [HP.x1, HP.y1]); rail([HN.x1, HN.y1], [HN.x1, HP.y1])
    }
    // the pediment with the arms, the lions and the LIBERTATEM tablet, set back behind the pavilion's eaves
    const sl = slope([HP.x1, HP.y1], [HP.x0, HP.y1], P_HP), fd = pediment(1, 22.6, 29.0, HP.y1 - 0.45, 16.95, 19.2, 21.9, sl.d(22.2) * 0.9)
    fd.block(stone, fd.L / 2, 2.6, 17.7, 20.6, 0.2, stone, true)
    if (detail) {
      fd.block(stone, fd.L / 2, fd.L, 19.0, 19.2, 0.12, stone, true)
      for (const ds of [-2.25, 2.25]) rw(fd, fd.L / 2 + ds, 1.0, 17.85, 18.75)
    }
    // the Baroque portal re-erected round a blind brick panel
    const fp = F([HN.x0, HP.y1], [HN.x0, N1.y1]), c = fp.L / 2
    for (const ds of [-1.3, 1.3]) {
      fp.block(stone, c + ds, 0.55, 0, 4.7, 0.3, stone, true)
      if (detail) fp.block(stone, c + ds, 0.75, 4.1, 4.75, 0.42, stone, true)
    }
    fp.block(stone, c, 3.5, 4.75, 5.5, 0.4, stone, true)
    fp.arched(stone, c, 3.0, 5.5, 5.5, 0.3, 0.7)
    fp.block(stone, c, 2.05, 4.35, 4.75, 0.2, stone, true)
  }

  // ---- the tower ----------------------------------------------------------------------------------
  {
    const hb = 3.4, ch = 1.0, oct = (r: number): XY[] => Array.from({ length: 8 }, (_, i) => [TC[0] + r * Math.cos((Math.PI * i) / 4 + Math.PI / 8) / Math.cos(Math.PI / 8), TC[1] + r * Math.sin((Math.PI * i) / 4 + Math.PI / 8) / Math.cos(Math.PI / 8)])
    // chamfered square base with a stone cap
    const base: XY[] = [[TC[0] - hb + ch, TC[1] - hb], [TC[0] + hb - ch, TC[1] - hb], [TC[0] + hb, TC[1] - hb + ch], [TC[0] + hb, TC[1] + hb - ch], [TC[0] + hb - ch, TC[1] + hb], [TC[0] - hb + ch, TC[1] + hb], [TC[0] - hb, TC[1] + hb - ch], [TC[0] - hb, TC[1] - hb + ch]]
    prism(brick, base, 24.0, TB - 0.25, null)
    band(stone, base, -0.02, 0.12, TB - 0.25, TB, { top: stone })
    cap(stone, offset(base, -0.02), TB, true)
    // the clock on the east face
    const fc = F([TC[0] + hb, TC[1] - hb + ch], [TC[0] + hb, TC[1] + hb - ch])
    fc.oval(stone, fc.L / 2, 29.6, 1.2, 1.2, detail ? 20 : 12)
    if (detail) {
      fc.oval(tile, fc.L / 2, 29.6, 0.8, 0.8, 16, 0.12)
      fc.block(stone, fc.L / 2 + 0.02, 0.08, 29.6, 30.35, 0.16, stone, true)
      fc.block(stone, fc.L / 2 + 0.22, 0.48, 29.56, 29.64, 0.16, stone, true)
      // the stone balls on the base's corners
      for (const p of [base[1], base[2], base[3], base[4], base[5], base[6], base[7], base[0]].filter((_, i) => i % 2 === 0)) {
        const q: XY = [TC[0] + (p[0] - TC[0]) * 0.93, TC[1] + (p[1] - TC[1]) * 0.93]
        revolve(stone, q, [[0.01, TB], [0.22, TB + 0.08], [0.3, TB + 0.3], [0.22, TB + 0.52], [0.01, TB + 0.6]], 6)
      }
    }
    // the octagonal shaft: lower stage, slate ledge, upper stage
    const sh = oct(T_APO)
    prism(brick, sh, TB, T_TOP, null)
    // a slate ledge between the stages
    band(tile, sh, 0, 0.22, T_L1, T_L1 + 0.12, { top: null })
    for (let i = 0; i < 8; i++) {
      const a = sh[i], b = sh[(i + 1) % 8], A = offset(sh, 0.22), Bq = offset(sh, 0)
      poly(tile, [[A[i][0], A[i][1], T_L1 + 0.12], [A[(i + 1) % 8][0], A[(i + 1) % 8][1], T_L1 + 0.12], [Bq[(i + 1) % 8][0], Bq[(i + 1) % 8][1], T_L2], [Bq[i][0], Bq[i][1], T_L2]], [b[1] - a[1], a[0] - b[0], 1.2])
    }
    for (let i = 0; i < 8; i++) {
      const f = F(sh[i], sh[(i + 1) % 8])
      aw(f, f.L / 2, 0.95, TB + 0.25, TB + 2.55)
      f.oval(win, f.L / 2, TB + 4.45, 0.3, 0.38, detail ? 12 : 6)
      if (detail) {
        f.ovalRing(stone, f.L / 2, TB + 4.45, 0.3, 0.38, 0.1, 12)
        f.block(brick, 0.12, 0.24, TB, T_TOP, 0.12, brick, false) // corner pilasters
      }
    }
    // cornice and the slate bell roof
    band(stone, sh, 0, 0.5, T_TOP, T_COR, { top: null })
    const rf = (r: number): [number, number] => [r, 0]
    void rf
    const prof: [number, number][] = [[T_APO + 0.55, T_COR], [T_APO + 0.25, T_COR + 0.45], [T_APO - 0.45, T_COR + 1.35], [T_APO - 1.4, T_COR + 2.3], [0.35, T_APEX - 0.1], [0.12, T_APEX]]
    revolve(tile, TC, prof.map(([r, z]) => [r / Math.cos(Math.PI / 8), z] as [number, number]), 8, Math.PI / 8)
    // finial and weathervane
    if (detail) {
      cyl(win, TC, 0.25, 0.08, T_APEX, T_APEX + 0.6, 6, win)
      cyl(win, TC, 0.05, 0.05, T_APEX + 0.6, T_APEX + 2.5, 4, win)
      // the ship (a gilt plate) and the arrow
      const z = T_APEX + 1.3
      for (const sg of [-1, 1]) poly(stone, [[TC[0] + 0.1, TC[1] + sg * 0.012, z], [TC[0] + 0.95, TC[1] + sg * 0.012, z], [TC[0] + 0.8, TC[1] + sg * 0.012, z + 0.75], [TC[0] + 0.25, TC[1] + sg * 0.012, z + 0.75]], [0, sg, 0])
      for (const sg of [-1, 1]) poly(stone, [[TC[0] - 0.9, TC[1] + sg * 0.012, z - 0.1], [TC[0] - 0.4, TC[1] + sg * 0.012, z - 0.25], [TC[0] - 0.4, TC[1] + sg * 0.012, z + 0.05]], [0, sg, 0])
    } else cyl(tile, TC, 0.16, 0.04, T_APEX, T_APEX + 1.6, 4, tile)
  }

  // The whole model stands on the street datum, LIFT over y = 0: everything
  // above the walls' foot moves up and the walls stretch down to y = 0.
  for (const part of [brick, tile, stone, win, glass, door]) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-4) part.pos[i] += LIFT
  for (const st of steps) st()
  return { brick, tile, stone, win, glass, door }
}

// ===== Materials ==============================================================
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('mhg-brick', 0x8b5446) } as MaterialSpec },
      { part: m.tile, material: { ...finish('mhg-tile', 0x6a6d72) } as MaterialSpec },
      { part: m.stone, material: { ...finish('mhg-sandstone', 0xdcd3c3) } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.glass, material: { ...PALETTE.glass } },
      { part: m.door, material: { ...PALETTE.entrance, color: 0x8a6a4e } },
    ]
    const name = detail ? 'hamburg-museum-hamburgische-geschichte.detail' : 'hamburg-museum-hamburgische-geschichte'
    const glb = writeGlb('hamburg-museum-hamburgische-geschichte', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
