/**
 * Museum für Hamburgische Geschichte (hamburgmuseum), Holstenwall 24,
 * Hamburg-Neustadt: Fritz Schumacher's red-brick museum of 1914-22 on the
 * old Henricus bastion by the Wallanlagen, with its octagonal brick clock
 * tower on the steep hipped roof of the entrance hall, and the glass barrel
 * vault over the inner courtyard (von Gerkan, Marg und Partner, 1989).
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
 * 5. The glass barrel vault over the main courtyard and the smaller glass
 *    roof over the north-east court.
 * Secondary: the west front on the park (a long hall with five triple
 *    windows and five eyebrow dormers, a lower north block with a portal), the
 *    north range with its mansard, three-light dormers and statues in niches,
 *    the stair tower and hall gables on the north, the east range with its
 *    top-storey arcade on the service yard, white-framed windows throughout.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: outline way/34766557 (plan,
 *   every jog of the walls) and the glass-roof part way/161885298
 *   (building:part, building:roof=glass), drawn about 2.5 m west of where the
 *   orthophoto shows the vault, so the vault follows the orthophoto.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm, "DOP Zeitreihe belaubt"),
 *   Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt:
 *   the roof plan (every ridge, hip and valley, turned into this frame with
 *   the grid convergence 0.78 deg), the tower's position on the hall ridge
 *   (26.75, 10.75) and its eaves (6.5 m across), the vault (x -18.2..-1.0,
 *   ends at y -29.5 and +21), the north-east glass roof and its tiled
 *   half-cone, the dormers, the roof colour.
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
 *   "MHG Rückerfassade", UweRohwedder, CC BY-SA 4.0 (east range on the yard, 2019)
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
 * ground (real at the entrance and the side doors, extended on the west and
 * north). Nothing stays hidden. Catalog elevation stays 0.
 *
 * Heights (z over the street datum, estimated from the photos)
 * - West hall eave 17.0, ridge 25.0: from the two west photos (eave and
 *   ridge at 1.0 : 1.46 of each other in both; facade length from OSM).
 * - Hall block eave 15.5, ridge 31.0; tower base top 32.6, shaft to 37.8,
 *   roof apex 40.9, vane to 43.4: from the entrance photos, scaled by the
 *   14.6 m entrance front (OSM) and checked with a perspective warp of the
 *   render to the photo (SCRATCH/persp.ts); the tower's stages in proportion
 *   to its 5.2 m shaft (orthophoto) from the Ajepbah close-ups.
 * - North range eave 13.5, mansard curb 17.4, ridge 19.6: from the
 *   Nordfassade photo (storeys in proportion to the 2.2 m window pairs).
 * - East and south ranges eave 16.5, ridge 22.0-23.5; the entrance
 *   court's wings two storeys, eave 11.1 level with the pent roof over the
 *   portal, ridge 20.6 (both entrance photos); stair tower eave 19.0, ridge 23.5: from photos and the
 *   orthophoto's hip geometry (slopes 40-50 deg).
 * - Windows, doors, dormers: from the photos above, in proportion.
 *
 * Doubts
 * - Every height is photo-scaled (+-1.5 m).
 * - The south range's south front is unphotographed: plain windows in the
 *   rhythm of the other fronts. The west portal's real
 *   ground is level with its sill (2010s park photos).
 * - The wall with the large lettering and the bronze arms (dantz) is taken
 *   for the north-east wing's east face; the small lettering beside the
 *   window bay (panoramio) stands on the south-east wing.
 * - The east range's yard front is identified from its arcade and the blank
 *   wall beside it; its windows are from the 1930 and 2019 photos.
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
function roof(tile: Part, gab: Part, r: { x0: number; x1: number; y0: number; y1: number }, prof: Prof, axis: 'x' | 'y', ends: ['hip' | 'gable', 'hip' | 'gable'], soffit = true) {
  // local frame: u across the ridge, v along it
  const [u0, u1, v0, v1] = axis === 'y' ? [r.x0, r.x1, r.y0, r.y1] : [r.y0, r.y1, r.x0, r.x1]
  const X = (u: number, v: number, z: number): V3 => (axis === 'y' ? [u, v, z] : [v, u, z])
  const hu: V3 = axis === 'y' ? [1, 0, 0] : [0, 1, 0], hv: V3 = axis === 'y' ? [0, 1, 0] : [1, 0, 0]
  const ov = -prof[0][0], ze = prof[0][1], zw = ze - WALL_DROP
  const rings = prof.map(([d, z]) => {
    const ua = u0 + d, ub = u1 - d
    const va = ends[0] === 'hip' ? v0 + d : v0, vb = ends[1] === 'hip' ? v1 - d : v1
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

// ===== Plan (model frame, from OSM way/34766557 and the orthophoto) ==========
// West wing (the hall on the park) and its lower north block
const W = { x0: -35.43, x1: -17.17, y0: -26.79, y1: 18.5 }
const NW = { x0: -35.43, x1: -17.17, y0: 15.0, y1: 26.29 }
// North range (mansard), in two lengths (the north wall jogs at the stair tower)
const N1 = { x0: -16.1, x1: 16.75, y0: 19.5, y1: 27.81 }
const N2 = { x0: -31.64, x1: -16.1, y0: 19.5, y1: 28.69 }
const NP = { x0: -16.1, x1: -8.45, y0: 26.0, y1: 34.42 } // stair tower on the north
const S = { x0: -30.85, x1: 9.36, y0: -39.95, y1: -23.5 } // south range
const E = { x0: -0.4, x1: 9.36, y0: -39.95, y1: -9.0 } // east range on the yard
const C = { x0: -0.4, x1: 17.45, y0: -9.0, y1: 4.0 } // link to the hall
const H = { x0: 16.75, x1: 36.75, y0: -12.1, y1: 28.0 } // entrance hall under the big roof
const HN = { x0: 16.75, x1: 33.78, y0: 26.0, y1: 33.16 } // its north gable
const EF = { x0: 36.75, x1: 37.46, y0: 2.16, y1: 16.8 } // the entrance front
const NE = { x0: 36.75, x1: 48.15, y0: 16.8, y1: 28.51 }
const SE = { x0: 36.75, x1: 47.66, y0: -9.45, y1: 2.16 }
const VC = { x0: -17.17, x1: -0.4, y0: -23.5, y1: 19.5 } // main courtyard under the vault
const NC = { x0: -0.4, x1: 16.75, y0: 4.0, y1: 19.5 } // north-east court under glass
const TC: XY = [26.75, 10.75] // tower centre

const LIFT = 4.4 // the street datum over y = 0 (see Ground)

// ===== Heights and roof profiles =============================================
const P_W: Prof = [[-0.6, 17.0], [9.13, 25.0]]
const P_NW: Prof = [[-0.6, 15.5], [5.65, 21.0]]
const P_N: Prof = [[-0.45, 13.5], [1.5, 17.4], [4.155, 19.6]]
const P_N2: Prof = [[-0.45, 13.5], [1.5, 17.4], [4.595, 19.6]]
const P_NP: Prof = [[-0.4, 19.0], [3.825, 23.5]]
const P_S: Prof = [[-0.6, 16.5], [8.225, 23.5]]
const P_E: Prof = [[-0.6, 16.5], [4.88, 22.0]]
const P_C: Prof = [[-0.6, 16.5], [6.5, 22.0]]
const P_H: Prof = [[-0.75, 15.5], [1.4, 16.68], [10.0, 31.0]] // bell flare at the eaves
const P_HN: Prof = [[-0.6, 15.5], [1.2, 16.5], [8.515, 27.0]]
const P_WING: Prof = [[-0.6, 11.1], [0.8, 12.3], [5.855, 20.6]] // two storeys, then a steep roof
const P_SEW: Prof = [[-0.6, 11.1], [0.8, 12.3], [5.805, 20.6]]
const VC_TOP = 17.5, NC_TOP = 16.5
// tower
const TB = 32.6, T_APO = 2.6, T_L1 = TB + 3.3, T_L2 = TB + 3.65, T_TOP = TB + 5.2, T_COR = T_TOP + 0.32, T_APEX = T_COR + 3.0

// ===== The model =============================================================
function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), stone = new Part(), win = new Part(), glass = new Part(), door = new Part()
  const steps: (() => void)[] = [] // the doors' steps, built from y = 0 after the lift
  const ARC = detail ? 8 : 4
  const F = (a: XY, b: XY) => face(a, b, ARC)
  const dropW = (pr: Prof) => pr[0][1] - WALL_DROP

  // ---- bodies and roofs -------------------------------------------------------
  const body = (r: { x0: number; x1: number; y0: number; y1: number }, z1: number) => prism(brick, rect(r.x0, r.x1, r.y0, r.y1), 0, z1, null)
  body(W, dropW(P_W)); roof(tile, brick, W, P_W, 'y', ['hip', 'hip'])
  body(NW, dropW(P_NW)); roof(tile, brick, NW, P_NW, 'x', ['hip', 'hip'])
  body(N1, dropW(P_N)); roof(tile, brick, N1, P_N, 'x', ['hip', 'hip'])
  body(N2, dropW(P_N2)); roof(tile, brick, N2, P_N2, 'x', ['hip', 'hip'])
  body(NP, dropW(P_NP)); roof(tile, brick, NP, P_NP, 'y', ['hip', 'gable'])
  body(S, dropW(P_S)); roof(tile, brick, S, P_S, 'x', ['hip', 'hip'])
  body(E, dropW(P_E)); roof(tile, brick, E, P_E, 'y', ['hip', 'hip'])
  body(C, dropW(P_C)); roof(tile, brick, C, P_C, 'x', ['hip', 'hip'])
  body(H, dropW(P_H)); roof(tile, brick, H, P_H, 'y', ['hip', 'hip'])
  body(HN, dropW(P_HN)); roof(tile, brick, HN, P_HN, 'y', ['hip', 'gable'])
  body({ ...NE, x0: 33.78 }, dropW(P_WING)); roof(tile, brick, { ...NE, x0: 32.9 }, P_WING, 'x', ['gable', 'hip']) // runs into the hall's roof
  body(SE, dropW(P_SEW)); roof(tile, brick, { ...SE, x0: 32.9 }, P_SEW, 'x', ['gable', 'hip'])
  // the entrance front, a shallow projection under the hall's eaves
  prism(brick, rect(EF.x0, EF.x1, EF.y0, EF.y1), 0, 15.0, tile)
  // the two courts, filled to the glass roofs' springing
  prism(brick, rect(VC.x0, VC.x1, VC.y0, VC.y1), 0, VC_TOP, tile)
  prism(brick, rect(NC.x0, NC.x1, NC.y0, NC.y1), 0, NC_TOP, tile)

  // ---- the glass barrel vault (gmp 1989) ------------------------------------------
  {
    const xa = -18.2, xb = -1.0, xc = (xa + xb) / 2, R = (xb - xa) / 2, ya = -21.2, yb = 12.7, rise = 4.3, z0 = VC_TOP
    const K = detail ? 10 : 6, M = detail ? 12 : 6
    // cross-section: half-widths w_k and heights z_k, a segmental arch from spring (k = 0) to crown
    const Rc = (R * R + rise * rise) / (2 * rise), a0 = Math.asin(R / Rc)
    const sec: [number, number][] = Array.from({ length: K + 1 }, (_, k) => { const th = a0 * (1 - k / K); return [Rc * Math.sin(th), z0 + Rc * Math.cos(th) - (Rc - rise)] })
    for (let k = 0; k < K; k++) {
      const [w0, z0k] = sec[k], [w1, z1k] = sec[k + 1]
      for (const sg of [-1, 1]) poly(glass, [[xc + sg * w0, ya, z0k], [xc + sg * w0, yb, z0k], [xc + sg * w1, yb, z1k], [xc + sg * w1, ya, z1k]], [sg * (z1k - z0k), 0, w0 - w1])
      // the rounded ends: quarter domes over half circles of radius w_k
      for (const [yc, sg] of [[ya, -1], [yb, 1]] as [number, number][]) {
        for (let m = 0; m < M; m++) {
          const p0 = (Math.PI * m) / M, p1 = (Math.PI * (m + 1)) / M
          const pt = (w: number, p: number, z: number): V3 => [xc + w * Math.cos(p), yc + sg * w * Math.sin(p), z]
          const pm = (p0 + p1) / 2
          poly(glass, [pt(w0, p0, z0k), pt(w0, p1, z0k), pt(w1, p1, z1k), pt(w1, p0, z1k)], [Math.cos(pm) * (z1k - z0k), sg * Math.sin(pm) * (z1k - z0k), w0 - w1])
        }
      }
    }
    // a curb round the foot of the vault, so it sits on the court
    const curb: XY[] = []
    for (let m = 0; m <= M; m++) { const p = (Math.PI * m) / M; curb.push([xc + R * Math.cos(p), yb + R * Math.sin(p)]) }
    for (let m = 0; m <= M; m++) { const p = Math.PI + (Math.PI * m) / M; curb.push([xc + R * Math.cos(p), ya + R * Math.sin(p)]) }
    if (detail) {
      // ribs of the glazing: arches every 2.4 m and the ridge purlins, as thin white bands just over the glass
      for (let y = ya; y <= yb + 0.01; y += (yb - ya) / 14) {
        for (let k = 0; k < K; k++) {
          const [w0, z0k] = sec[k], [w1, z1k] = sec[k + 1]
          for (const sg of [-1, 1]) {
            const nx = sg * (z1k - z0k), nz = w0 - w1, l = Math.hypot(nx, nz), ox = (nx / l) * 0.07, oz = (nz / l) * 0.07
            poly(stone, [[xc + sg * w0 + ox, y - 0.06, z0k + oz], [xc + sg * w0 + ox, y + 0.06, z0k + oz], [xc + sg * w1 + ox, y + 0.06, z1k + oz], [xc + sg * w1 + ox, y - 0.06, z1k + oz]], [nx, 0, nz])
          }
        }
      }
    }
  }
  // ---- the north-east court's glass roof and its tiled half-cone -----------------------
  {
    const g = rect(0.6, 13.3, 6.0, 19.0), zr = NC_TOP + 1.9
    // a shallow hipped glass roof with a short ridge along y
    roof(glass, brick, { x0: 0.6, x1: 13.3, y0: 6.0, y1: 19.0 }, [[0, NC_TOP + 0.02], [6.35, zr]], 'y', ['hip', 'hip'], false)
    void g
    // the half-cone against the hall's west wall (dark tile in the orthophoto)
    const c: XY = [16.75, 11.25], rx = 3.4, ry = 6.2, n = detail ? 10 : 6, zt = NC_TOP + 3.4
    for (let i = 0; i < n; i++) {
      const p0 = Math.PI / 2 + (Math.PI * i) / n, p1 = Math.PI / 2 + (Math.PI * (i + 1)) / n
      const pa: V3 = [c[0] + rx * Math.cos(p0), c[1] + ry * Math.sin(p0), NC_TOP + 0.02], pb: V3 = [c[0] + rx * Math.cos(p1), c[1] + ry * Math.sin(p1), NC_TOP + 0.02]
      const pm = (p0 + p1) / 2
      poly(tile, [pa, pb, [c[0], c[1], zt]], [Math.cos(pm), Math.sin(pm), 0.8])
    }
    poly(brick, [[c[0], c[1] - ry, NC_TOP + 0.02], [c[0], c[1] + ry, NC_TOP + 0.02], [c[0], c[1], zt]], [1, 0, 0])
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
    f.block(stone, mid, f.L + 0.2, 14.55, 14.95, 0.3, stone, true)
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
    const x0 = 22.45, x1 = 29.95, xm = (x0 + x1) / 2, yf = H.y0, zt = 18.5, zp = 21.1
    const sl = slope([H.x0, H.y0], [H.x1, H.y0], P_H)
    const back = sl.d(zp + 0.3) + 0.3
    const fd = F([x0, yf], [x1, yf])
    poly(brick, [fd.P(0, 15.2), fd.P(fd.L, 15.2), fd.P(fd.L, zt), fd.P(0, zt)], fd.N)
    for (const [xx, sg] of [[x0, -1], [x1, 1]] as [number, number][]) poly(brick, [[xx, yf, 15.2], [xx, yf + back, 15.2], [xx, yf + back, zt], [xx, yf, zt]], [sg, 0, 0])
    // its gable: brick tympanum, stone coping; tile roof back into the hall roof
    const ov = 0.35
    poly(brick, [[x0, yf, zt], [x1, yf, zt], [xm, yf, zp]], [0, -1, 0])
    for (const [xx, sg] of [[x0 - ov, -1], [x1 + ov, 1]] as [number, number][]) {
      poly(tile, [[xx, yf - ov, zt - (ov * (zp - zt)) / (xm - x0)], [xx, yf + back, zt - (ov * (zp - zt)) / (xm - x0)], [xm, yf + back, zp + 0.05], [xm, yf - ov, zp + 0.05]], [sg * (zp - zt), 0, xm - x0])
      poly(tile, [[xx, yf - ov, zt - (ov * (zp - zt)) / (xm - x0) - 0.15], [xx, yf - ov, zt - (ov * (zp - zt)) / (xm - x0)], [xm, yf - ov, zp + 0.05], [xm, yf - ov, zp - 0.1]], [0, -1, 0])
      poly(tile, [[xx, yf - ov, zt - (ov * (zp - zt)) / (xm - x0) - 0.15], [xm, yf - ov, zp - 0.1], [xm, yf, zp - 0.1], [xx, yf, zt - (ov * (zp - zt)) / (xm - x0) - 0.15]], [sg * -(xm - x0), 0, -(zp - zt)])
    }
    f.block(stone, xm - H.x0, x1 - x0 + 0.3, zt - 0.3, zt, 0.25, stone, true) // the pediment's cornice
    for (let k = 0; k < 4; k++) aw(fd, (k + 0.5) * (fd.L / 4), 0.85, 16.0, 17.75, 2)
    if (detail) {
      fd.block(stone, fd.L / 2, 2.6, zt + 0.1, zt + 1.6, 0.25, stone, true) // the arms with the lions
      for (const s of [-0.35, fd.L + 0.35]) fd.block(stone, s, 0.5, 15.6, 17.9, 0.3, stone, true) // the dolphin volutes
    }
  }

  // ---- the link's south face (blank) and the east range on the yard ----------------------------------
  {
    const f = F([E.x1, E.y0], [E.x1, E.y1]) // runs north
    for (let k = 0; k < 8; k++) {
      const s = 2.6 + k * 3.7
      rw(f, s, 1.35, 1.7, 4.4)
      rw(f, s, 1.35, 5.6, 9.0, { transom: 0.7 })
      if (k < 6) {
        f.arched(win, s, 1.7, 10.2, 13.6) // the top-storey arcade
        if (detail) f.block(tile, s, 1.7, 10.2, 11.0, 0.16, tile, true) // its railing
      } else aw(f, s, 1.35, 10.4, 13.8)
      if (detail) f.quad(win, s, 1.35, 0.3, 0.9)
    }
    if (detail) f.block(stone, 6 * 3.7 + 0.8, 3.6, 9.9, 10.15, 0.7, stone, true) // balcony
    const sl = slope([E.x1, E.y0], [E.x1, E.y1], P_E)
    for (let k = 0; k < 6; k++) {
      if (detail) boxDormer(brick, tile, win, sl, 3.5 + k * 4.8, 0.9, 1.3, sl.z(0.9) + 1.3, 1, detail, stone)
    }
  }

  // ---- the south range (unphotographed: plain) --------------------------------------------------------
  {
    const f = F([S.x0, S.y0], [S.x1, S.y0])
    for (let k = 0; k < 11; k++) {
      const s = 2.2 + k * ((f.L - 4.4) / 10)
      rw(f, s, 1.35, 1.7, 4.4); rw(f, s, 1.35, 5.6, 9.0); rw(f, s, 1.35, 10.2, 13.4)
      if (detail) f.quad(win, s, 1.35, 0.3, 0.9)
    }
    const sl = slope([S.x0, S.y0], [S.x1, S.y0], P_S)
    // the flat-topped dormer in the middle (orthophoto) and small ones
    boxDormer(brick, tile, win, sl, -10.0 - S.x0, 1.2, 5.6, sl.z(1.2) + 1.6, 4, detail, stone)
    if (detail) for (const x of [-24, -18, -2, 4]) boxDormer(brick, tile, win, sl, x - S.x0, 1.0, 1.2, sl.z(1.0) + 1.2, 1, detail, stone)
    // its west end and the west wing's short south face
    const fw = F([S.x0, S.y1], [S.x0, S.y0])
    for (const s of [3.0, 6.6, 10.2]) { rw(fw, s, 1.35, 1.7, 4.4); rw(fw, s, 1.35, 5.6, 9.0); rw(fw, s, 1.35, 10.2, 13.4) }
    const fws = F([W.x0, W.y0], [S.x0, W.y0])
    rw(fws, fws.L / 2, 1.3, 1.7, 4.4); rw(fws, fws.L / 2, 1.3, 5.6, 9.0); rw(fws, fws.L / 2, 1.3, 10.2, 13.4)
  }

  // ---- the west front on the park ----------------------------------------------------------------------
  {
    const f = F([W.x0, NW.y1], [W.x0, W.y0]), sAt = (y: number) => NW.y1 - y // runs south
    // the hall: five bays of tall triple windows over shorter ones
    for (let k = 0; k < 5; k++) {
      const s = sAt(-7.0 + (2 - k) * 6.4)
      rw(f, s, 4.4, 9.0, 15.4, { bars: 3, transom: 0.8 })
      rw(f, s, 4.4, 2.6, 7.0, { bars: 3 })
      if (detail) f.quad(win, s, 4.4, 0.5, 1.4)
    }
    // the lower north block: small windows in three rows and the portal
    for (const y of [15.0, 19.6, 24.0]) { rw(f, sAt(y), 1.2, 1.4, 3.0); rw(f, sAt(y), 1.2, 6.6, 8.4); rw(f, sAt(y), 1.2, 11.4, 13.2) }
    f.block(stone, sAt(12.0), 2.7, 0.0, 4.3, 0.3, stone, true)
    f.arched(door, sAt(12.0), 1.5, 0.3, 2.9, 0.36)
    flight(f, sAt(12.0), 2.7, 0.3, 0.3, 14)
    if (detail) poly(stone, [f.P(sAt(12.0) - 1.45, 4.3, 0.24), f.P(sAt(12.0) + 1.45, 4.3, 0.24), f.P(sAt(12.0), 5.1, 0.24)], f.N)
    // five eyebrow dormers on the hall roof
    const sl = slope([W.x0, W.y1], [W.x0, W.y0], P_W)
    for (let k = 0; k < 5; k++) eyebrow(tile, win, sl, W.y1 - (-7.0 + (2 - k) * 6.4), 2.4, 2.8, 0.85, ARC + 2)
    // the north block's short north face
    const fn = F([NW.x0 + 3.79, NW.y1], [NW.x0, NW.y1])
    rw(fn, fn.L / 2, 1.2, 1.4, 3.0); rw(fn, fn.L / 2, 1.2, 6.6, 8.4); rw(fn, fn.L / 2, 1.2, 11.4, 13.2)
  }

  // ---- the north range: pairs of windows, statues in niches, a mansard with three-light dormers ----------------
  {
    const f1 = F([N1.x1, N1.y1], [NP.x1, N1.y1]) // runs west from the hall gable to the stair tower
    const f2 = F([NP.x0, N2.y1], [N2.x0, N2.y1]) // west of the stair tower
    const sl1 = slope([N1.x1, N1.y1], [N1.x0, N1.y1], P_N), sl2 = slope([N2.x1, N2.y1], [N2.x0, N2.y1], P_N2)
    const xs1 = [14.15, 9.15, 4.15, -0.85, -5.85], xs2 = [-19.3, -23.9, -28.5]
    for (const [f, xs, sl, r] of [[f1, xs1, sl1, N1], [f2, xs2, sl2, N2]] as [Face, number[], Slope, typeof N1][]) {
      const sOf = (x: number) => f.a[0] - x
      xs.forEach((x, i) => {
        pair(f, sOf(x), 2.6, 5.5); pair(f, sOf(x), 8.0, 11.2)
        if (detail) for (const ds of [-0.625, 0.625]) f.arched(win, sOf(x) + ds, 0.95, 0.3, 0.75)
        boxDormer(brick, tile, win, sl, r.x1 - x, 0.35, 2.6, 16.3, 3, detail, stone)
        if (detail && i < xs.length - 1) {
          const sn = (sOf(x) + sOf(xs[i + 1])) / 2
          for (const z of [3.3, 8.7]) { f.arched(brick, sn, 0.95, z - 0.3, z + 1.9, 0.03); statue(f, sn, z, 1.7, 0.2) }
        }
      })
      if (detail) f.block(stone, f.L / 2, f.L, 12.9, 13.28, 0.2, stone, true) // eaves cornice
    }
    // the north range's west end (beside the lower north block)
    const fw = F([N2.x0, N2.y1], [N2.x0, NW.y1])
    rw(fw, fw.L / 2, 1.0, 2.6, 5.5)
  }

  // ---- the stair tower on the north (Nordgiebel with the sun relief) ------------------------------------------
  {
    const f = F([NP.x1, NP.y1], [NP.x0, NP.y1]), m = f.L / 2
    pair(f, m, 1.5, 4.6, 1.3, 0.4); pair(f, m, 6.2, 9.4, 1.3, 0.4)
    for (const ds of [-0.85, 0.85]) aw(f, m + ds, 1.3, 10.9, 13.9); for (const ds of [-0.85, 0.85]) aw(f, m + ds, 1.3, 15.0, 17.9)
    if (detail) {
      f.block(stone, m, 3.6, 19.6, 21.4, 0.18, stone, true) // the sun relief
      f.block(stone, m, f.L + 0.3, 18.6, 18.78, 0.15, stone, true)
      const c = f.P(m, 0, 0)
      box(brick, c[0] - 0.4, c[0] + 0.4, c[1] - 0.8, c[1], 22.8, 24.0, stone) // apex pier
      revolve(stone, [c[0], c[1] - 0.4], [[0.35, 24.0], [0.5, 24.4], [0.45, 24.9], [0.2, 25.3], [0.02, 25.45]], 8) // the pine-cone finial
    }
    for (const f2 of [F([NP.x0, NP.y1], [NP.x0, N2.y1]), F([NP.x1, N1.y1], [NP.x1, NP.y1])]) { rw(f2, f2.L / 2, 1.1, 6.2, 9.4); rw(f2, f2.L / 2, 1.1, 10.9, 13.6) }
  }

  // ---- the hall's north gable (Nordgiebel with LIBERTATEM) and the north side of the north-east wing ---------------
  {
    const f = F([HN.x1, HN.y1], [HN.x0, HN.y1]), sOf = (x: number) => HN.x1 - x
    // the Renaissance portal (a spolia aedicule)
    f.block(stone, sOf(30.6), 3.0, 0.0, 6.0, 0.45, stone, true)
    f.arched(door, sOf(30.6), 1.6, 0.4, 3.4, 0.5)
    flight(f, sOf(30.6), 3.0, 0.4, 0.45, 12)
    if (detail) { poly(stone, [f.P(sOf(30.6) - 1.6, 6.0, 0.4), f.P(sOf(30.6) + 1.6, 6.0, 0.4), f.P(sOf(30.6), 6.9, 0.4)], f.N) }
    for (const x of [18.6, 21.0, 23.4, 25.8]) { aw(f, sOf(x), 1.3, 1.6, 6.4, 2); rw(f, sOf(x), 1.3, 7.6, 11.4) }
    rw(f, sOf(30.6), 1.6, 7.9, 11.4)
    f.block(stone, sOf(30.6), 2.8, 7.4, 7.65, 0.85, stone, true, 0.0) // balcony
    if (detail) {
      for (let i = 0; i <= 8; i++) f.block(tile, sOf(30.6) - 1.3 + (2.6 * i) / 8, 0.06, 7.65, 8.55, 0.8, tile, false, 0.74)
      f.block(tile, sOf(30.6), 2.7, 8.55, 8.63, 0.8, tile, true, 0.74)
    }
    // windows of the gable: a row under the LIBERTATEM tablet
    for (const x of [21.0, 23.2, 27.4, 29.6]) rw(f, sOf(x), 0.95, 16.4, 18.0)
    f.block(stone, sOf(25.27), 3.2, 16.2, 19.2, 0.2, stone, true) // the tablet and the lions
    if (detail) f.block(stone, sOf(25.27), f.L + 0.3, 15.28, 15.45, 0.2, stone, true)
    // the north-east wing's west face above the gable's eave line is hidden; its stub north face
    const fx = F([33.78, NE.y1], [33.78, HN.y1])
    void fx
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
