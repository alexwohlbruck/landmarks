/**
 * Hamburg Rathaus (Martin Haller and others, 1886-1897): original procedural
 * geometry, CC0-1.0.
 * bun generators/hamburg-rathaus.ts
 * Writes models/hamburg-rathaus.glb (Low) and
 * models/hamburg-rathaus.detail.glb (High: window surrounds and bars, the
 * emperors, roof lucarnes and cresting teeth, rounder turrets).
 *
 * Model frame: x along the front towards the north-west, y from the front to
 * the back, z up, metres. The placement's bearing (228.6) turns the front
 * to face north-east onto the Rathausmarkt. Origin = 9.99237 E, 53.55041 N.
 *
 * Ground. Heights in this file count from street level. Mapterhorn here
 * behaves like a surface model: it rises about 12 m from the front to the
 * back and north-west to south-east corners, where the real square and
 * courtyard look close to level. The street is written LIFT = 2 m above
 * y = 0 and the walls run down to y = 0, so up to about 2 m of plain base
 * can show at the front, the south-east front corner is buried about 2 m,
 * the back walls about 3 to 11 m (up to the balcony at the south-east) and
 * the courtyard about 5 to 6 m, which hides most of its arcade. (The terrain
 * check's own count, filled as Parchment draws it, is 6 m2 of visible ledges
 * buried by at most 0.4 m.) Catalog elevation stays 0 so the placement keeps
 * the fill.
 *
 * What makes it the Rathaus, and how each is drawn
 * 1. The 112 m tower: a sandstone shaft with dark rusticated corners, gilt
 *    clocks on four faces, three belfry arches a face, four stone gables,
 *    a steep copper roof, open copper stages with four spirelets, domes, a
 *    spire, the gilt ball and eagle.
 * 2. The long symmetrical front: arched rusticated ground storey, balcony,
 *    tall main windows under pediments, a third storey, eight bays a side.
 * 3. Steep green copper roofs with a row of stone dormer gables and ridge
 *    cresting, and the tall hipped roof behind the tower.
 * 4. Corner pavilions with stepped gables and figures; two onion-domed
 *    turrets on the Alter Wall end; two oriels and three tall arched windows
 *    on the south-east end.
 * 5. The courtyard front: an arcade, seven tall arched windows, four gables.
 *
 * Sources
 * - OSM way/142944431 (outline) and its building:part ways 255659996-998,
 *   255885434-435, 284404483-488, 284404490, 284404492-500, (c) OpenStreetMap
 *   contributors, ODbL: every plan line. Their heights were checked against
 *   the photos and mostly not followed.
 * - Published: tower 112 m, front 111 m wide, copper roofs, granite and
 *   sandstone (https://de.wikipedia.org/wiki/Hamburger_Rathaus,
 *   https://en.wikipedia.org/wiki/Hamburg_City_Hall).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg Rathausmarkt und Rathaus", Arnoldius, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Rathausmarkt_und_Rathaus.jpg
 *   "Hamburg 20260815 St. Petri Aussicht 04", NutzerAusBerlin, CC0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_St._Petri_Aussicht_04.jpg
 *   "Hamburg, Rathaus, Turm -- 2023 -- 6590", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Rathaus,_Turm_--_2023_--_6590.jpg
 *   "Hamburg - Rathaus - Innenhof 01", Llez, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Rathaus_-_Innenhof_01.jpg
 *   "Phb dt 7924 Rathaus", Dirtsc, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Phb_dt_7924_Rathaus.jpg
 *   "Rathaus Hamburg von Oben", NicoHH04, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rathaus_Hamburg_von_Oben.jpg
 *   "Rathaus (Hamburg-Altstadt).2.phb.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Rathaus_(Hamburg-Altstadt).2.phb.ajb.jpg
 *   "Rathaus (Hamburg-Altstadt).hf.phb.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Rathaus_(Hamburg-Altstadt).hf.phb.ajb.jpg
 *   "Hamburg, Rathaus -- 2016 -- 4175", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Rathaus_--_2016_--_4175.jpg
 *   "Hamburg Alter Wall", Uwe Rohwedder, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Alter_Wall.jpg
 *   "Rathaus Hamburg bei Nacht", Wassererkinding, CC0
 *     https://commons.wikimedia.org/wiki/File:Rathaus_Hamburg_bei_Nacht.jpg
 *   "Night views of the Hamburg City Hall, 2026", Thomas Dahlstrøm Nielsen, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Night_views_of_the_Hamburg_City_Hall,_2026.jpg
 *   "Hamburg, Rathaus -- 2023 -- 6597", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Rathaus_--_2023_--_6597.jpg
 *   "Hamburg - Rathaus - Fassade 01", Llez, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Rathaus_-_Fassade_01.jpg
 *   "Hamburger Rathaus von St-Petri", Daniel Ullrich, Threedots, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburger_Rathaus_von_St-Petri.jpg
 *   "Phb dt 8279 Rathaus", Dirtsc, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Phb_dt_8279_Rathaus.jpg
 *
 * Measured / published / estimated
 * - From OSM: the walls, pavilions, end projections, courtyard and the
 *   tower's place. The tower is drawn 11.8 m square (measured); OSM's part
 *   is 15 m wide.
 * - Measured on "St. Petri Aussicht 04" by fitting a camera (position,
 *   direction, focal length) to OSM plan points and the published 112 m, to
 *   about 1 m (rms 3.7 px at 1920 px wide): balcony 9.7 m, eaves 23.5 m,
 *   clock centre 42.5 m, belfry 50.5-55 m, stone shaft to 58 m, tower gables
 *   to 71 m, copper stages 74.5-83 m, domes and spire to 105 m, ball 106 m,
 *   front ridge 34.5 m, central ridge 43 m, south-east ridge 39 m, dormers
 *   to about 31-33 m, oriels to about 21 m.
 * - Measured on "Hamburg Rathausmarkt und Rathaus" (front, scaled to the
 *   above): storey and window heights and widths, bay spacing 4.5 m, dormer
 *   and pavilion gable shapes.
 * - Estimated from photos: the Alter Wall turrets' size and 43 m tips, the
 *   courtyard front's windows and gables, the back wings' roofs (31.5 m),
 *   the side walls' windows, all ornament.
 * - Invented or unseen: the flat roofs of the two light courts (21.8 m) and
 *   the windows of the back walls facing the Boerse, which no photo shows
 *   squarely. Statues are plain spikes. The Boerse is not part of the model.
 * - The spire, rod and ball are drawn about half again as thick as they
 *   are, so the tower's tip holds at phone sizes.
 * - Night: the front, the tower shaft and the front roof (brightest at the
 *   eaves) floodlit, from "Rathaus Hamburg bei Nacht". The map glows every
 *   window, though most are dark in the photo. Of the gilt only the clocks,
 *   the ball and the eagle are lit; the clock dials stay dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** Height of the street above the model's base; the walls run down to y = 0. */
const LIFT = 2

type XY = [number, number]

/** Street-relative height to model height: 0 stays on the base. */
const Z = (z: number) => (z <= 0 ? 0 : z + LIFT)

// ===== Plan (local frame: x along the front, y back; OSM way/142944431) =====
const X0 = -0.4                       // axis of the front and the tower
const FRONT = -21.1, PAV = -23        // front wall and corner pavilions
const WL = -54.8, WR = 54.4           // end walls
const SEB = -57, SEY = 13.8           // the south-east end's central projection
const INNER = 44.3                    // inner edge of the end wings
const CY = 13.5, CX0 = -20.5, CX1 = 20.4, BACK = 22.6 // courtyard
const BASE = 9.7, EAVES = 23.5
const RIDGE = 34.5, FMID = -15         // the front roof's ridge
const TY = -20.35, TH = 5.9            // the tower's centre and half width
const CLOCK = 42.55                    // the clocks' centre height

/**
 * The model at one level of detail. `detail` adds what only shows close up:
 * window surrounds and bars, the columns and statues of the main floor, the
 * roofs' lucarnes and cresting teeth, and rounder turrets.
 */
function build(detail: boolean) {
const sand = new Part()   // upper walls
const rust = new Part()   // rusticated base, quoins, carved gables and dormers
const trim = new Part()   // cornices, balconies, surrounds
const copper = new Part() // roofs and the spire
const win = new Part()    // windows, clock dials, openings
const gold = new Part()   // the lit gilt: clocks, the ball and the eagle

/** A planar convex polygon, in street-relative heights, facing `out`. */
function poly(part: Part, pts: V3[], out: V3) {
  const q = pts.map(([x, y, z]): V3 => [x, y, Z(z)])
  let n: V3 = [0, 0, 0]
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) q.reverse()
  for (let i = 1; i < q.length - 1; i++) {
    const [a, b, c] = [q[0], q[i], q[i + 1]]
    const area = Math.hypot(
      (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]),
      (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]),
      (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]),
    )
    if (area > 1e-5) part.tri(a, b, c)
  }
}

/** A box between two corners; `skip` leaves faces off ('w', 'e', 's', 'n', 't', 'b'). */
function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  if (!skip.includes('s')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) poly(part, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) poly(part, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) poly(part, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
  if (!skip.includes('t')) poly(part, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) poly(part, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
}

/**
 * A wall's own frame: s runs along it, left to right seen from outside,
 * from `origin`; d is out of the wall.
 */
function face(origin: XY, out: XY) {
  const t: XY = [-out[1], out[0]]
  const P = (s: number, z: number, d = 0): V3 => [origin[0] + t[0] * s + out[0] * d, origin[1] + t[1] * s + out[1] * d, z]
  const N: V3 = [out[0], out[1], 0]
  const panel = (part: Part, s: number, w: number, z0: number, z1: number, d = 0.05) =>
    poly(part, [P(s - w / 2, z0, d), P(s + w / 2, z0, d), P(s + w / 2, z1, d), P(s - w / 2, z1, d)], N)
  /** A round-headed light: jambs to `spring`, then a semicircle. */
  const arch = (part: Part, s: number, w: number, z0: number, spring: number, d = 0.05, n = detail ? 8 : 5) => {
    const r = w / 2, pts: V3[] = [P(s - r, z0, d), P(s + r, z0, d)]
    for (let i = 0; i <= n; i++) pts.push(P(s + r * Math.cos(Math.PI * i / n), spring + r * Math.sin(Math.PI * i / n), d))
    poly(part, pts, N)
  }
  const disc = (part: Part, s: number, z: number, r: number, d = 0.05, n = 12) =>
    poly(part, Array.from({ length: n }, (_, i) => P(s + r * Math.cos(2 * Math.PI * i / n), z + r * Math.sin(2 * Math.PI * i / n), d)), N)
  const pediment = (part: Part, s: number, w: number, z0: number, z1: number, d = 0.12) =>
    poly(part, [P(s - w / 2, z0, d), P(s + w / 2, z0, d), P(s, z1, d)], N)
  /**
   * A stepped gable standing on the wall: `profile` is its right half as
   * [half width, height] from the foot up; mirrored, `depth` thick.
   */
  const gable = (part: Part, s: number, profile: [number, number][], d: number, depth: number, back = true, sides = true) => {
    const pts = profile[profile.length - 1][0] > 0 ? [...profile, [0, profile[profile.length - 1][1]] as [number, number]] : profile
    for (let i = 0; i < pts.length - 1; i++) {
      const [w0, z0] = pts[i], [w1, z1] = pts[i + 1]
      if (z1 > z0) {
        poly(part, [P(s - w0, z0, d), P(s + w0, z0, d), P(s + w1, z1, d), P(s - w1, z1, d)], N)
        if (back) poly(part, [P(s - w0, z0, d - depth), P(s + w0, z0, d - depth), P(s + w1, z1, d - depth), P(s - w1, z1, d - depth)], [-N[0], -N[1], 0])
      }
      if (sides) for (const side of [-1, 1]) {
        const du = (w1 - w0) * side, dz = z1 - z0
        const hint: V3 = [t[0] * side * Math.abs(dz) , t[1] * side * Math.abs(dz), -du * side]
        if (Math.abs(dz) < 1e-6) hint[2] = w1 < w0 ? 1 : -1
        poly(part, [P(s + side * w0, z0, d), P(s + side * w1, z1, d), P(s + side * w1, z1, d - depth), P(s + side * w0, z0, d - depth)], hint)
      }
    }
  }
  return { P, N, panel, arch, disc, pediment, gable }
}
type Face = ReturnType<typeof face>

/** A ring of `n` corners round (x, y), counter-clockwise from above, flats facing the axes. */
const ring = (x: number, y: number, r: number, z: number, n = 8): V3[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i + 0.5) * 2 * Math.PI / n - Math.PI / 2, k = r / Math.cos(Math.PI / n)
    return [x + k * Math.cos(a), y + k * Math.sin(a), Z(z)] as V3
  })
/** A solid of revolution as [radius, height] steps, closed on top. */
function turned(part: Part, x: number, y: number, steps: [number, number][], n = detail ? 12 : 8) {
  part.loft(steps.map(([r, z]) => ring(x, y, r, z, n)))
  const [r, z] = steps[steps.length - 1]
  if (r > 0.04) part.cap(ring(x, y, r, z, n), true)
}
/** A square-sectioned tapering stack, [half width, height] steps, closed on top. */
const square = (part: Part, x: number, y: number, steps: [number, number][]) => turned(part, x, y, steps, 4)

/** A small crowning figure or finial: a slim four-sided spike with a waist. */
function figure(part: Part, x: number, y: number, z: number, h: number, r = 0.35) {
  square(part, x, y, detail ? [[r * 0.5, z], [r, z + h * 0.45], [r * 0.35, z + h * 0.7], [0.03, z + h]] : [[r, z], [0.03, z + h]])
}

const OUTLINE: XY[] = [
  [WL, PAV], [-INNER, PAV], [-INNER, FRONT], [INNER, FRONT], [INNER, PAV], [WR, PAV], [WR, 23], [INNER, 23], [INNER, BACK],
  [CX1, BACK], [CX1, CY], [CX0, CY], [CX0, BACK], [-INNER, BACK], [-INNER, 23], [WL, 23], [WL, SEY], [SEB, SEY], [SEB, -SEY], [WL, -SEY],
]
OUTLINE.forEach((a, i) => {
  const b = OUTLINE[(i + 1) % OUTLINE.length]
  const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
  poly(rust, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], BASE], [a[0], a[1], BASE]], out)
  poly(sand, [[a[0], a[1], BASE], [b[0], b[1], BASE], [b[0], b[1], EAVES], [a[0], a[1], EAVES]], out)
  // The balcony and the eaves cornice run round every wall.
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [out[0] / L, out[1] / L]
  const f = face(a, n)
  const band = (z0: number, z1: number, d: number) => {
    poly(trim, [f.P(-0.02, z0, d), f.P(L + 0.02, z0, d), f.P(L + 0.02, z1, d), f.P(-0.02, z1, d)], f.N)
    poly(trim, [f.P(0, z1, 0), f.P(L, z1, 0), f.P(L + 0.02, z1, d), f.P(-0.02, z1, d)], [0, 0, 1])
    if (!detail) return
    poly(trim, [f.P(0, z0, 0), f.P(L, z0, 0), f.P(L + 0.02, z0, d), f.P(-0.02, z0, d)], [0, 0, -1])
    for (const [s, o] of [[0, -1], [L, 1]]) poly(trim, [f.P(s, z0, 0), f.P(s + o * 0.02, z0, d), f.P(s + o * 0.02, z1, d), f.P(s, z1, 0)], [-n[1] * o, n[0] * o, 0])
  }
  if (L > 3) {
    band(BASE - 0.15, BASE + 0.35, 0.55)
    poly(rust, [f.P(0, BASE + 0.35, 0.45), f.P(L, BASE + 0.35, 0.45), f.P(L, BASE + 1.15, 0.45), f.P(0, BASE + 1.15, 0.45)], f.N)
  }
  band(EAVES - 0.75, EAVES + 0.1, 0.4)
})

// ===== Windows ==============================================================
/** One bay of the public fronts, ground floor to the eaves. */
function bay(f: Face, s: number, opts: { w?: number; pediment?: boolean; basement?: boolean } = {}) {
  const { w = 1.9, pediment = true, basement = detail } = opts
  if (basement) f.panel(win, s, w * 0.7, 1.0, 2.4)
  f.arch(win, s, w * 0.9, 3.8, 6.5, 0.05, detail ? 8 : 4)
  f.panel(win, s, w, 11.1, 14.9)
  if (pediment) f.pediment(trim, s, w * 1.9, 15.5, 17.3)
  else f.panel(trim, s, w * 1.3, 15.2, 15.9, 0.08)
  for (const e of [-1, 1]) f.panel(win, s + e * w * 0.27, w * 0.4, 18.9, 21.5)
  if (!detail) return
  // The voussoirs, the stone cross of the tall window and the sills.
  f.arch(trim, s, w * 1.16, 3.6, 6.5, 0.025, 8)
  f.panel(trim, s, 0.16, 11.1, 14.9, 0.08)
  f.panel(trim, s, w, 13.5, 13.7, 0.08)
  f.panel(trim, s, w * 1.5, 10.85, 11.1, 0.1)
  f.panel(trim, s, w * 1.4, 18.55, 18.85, 0.09)
  if (pediment) {
    f.panel(trim, s, w * 1.9, 15.15, 15.45, 0.14)
    f.pediment(rust, s, w * 1.2, 15.75, 16.8, 0.15)
    for (const e of [-1, 1]) f.panel(trim, s + e * (w / 2 + 0.22), 0.26, 11.1, 15.15, 0.1)
    const q = f.P(s, 0, 0.14)
    figure(rust, q[0], q[1], 17.2, 0.9, 0.2)
  }
}

const front = face([0, FRONT], [0, -1])
const BAYS = Array.from({ length: 8 }, (_, k) => 9 + 4.5 * k)
for (const side of [-1, 1]) {
  for (const o of BAYS) bay(front, X0 + side * o)
  // The bronze emperors in their niches between the main windows.
  for (let k = 0; k <= 6; k++) {
    const s = X0 + side * (11.25 + 4.5 * k)
    front.panel(rust, s, 0.85, 11.4, 13.9, 0.08)
    if (detail) {
      const q = front.P(s, 0, 0.28)
      figure(copper, q[0], q[1], 11.45, 2.2, 0.28)
      front.pediment(trim, s, 1.2, 14, 14.7, 0.1)
    }
  }
}

// The corner pavilions, with their rusticated quoins.
for (const x of [(WL - INNER) / 2, (WR + INNER) / 2]) {
  const f = face([0, PAV], [0, -1])
  bay(f, x, { w: 2.3 })
  for (const e of [-1, 1]) {
    f.panel(rust, x + e * 4.45, 1.35, BASE + 0.35, EAVES - 0.75, 0.1)
    f.panel(rust, x + e * 2.45, 0.8, 11.4, 13.9, 0.08)
  }
}

// South-east end: three tall arched windows between two oriels.
{
  const f = face([SEB, 0], [-1, 0])
  for (const s of [-4.7, 0, 4.7]) {
    if (detail) f.arch(trim, s, 3.7, 10.9, 17.6, 0.04)
    f.arch(win, s, 2.9, 11.4, 17.6, 0.06)
    f.panel(trim, s, 0.2, 11.4, 18.9, 0.09)
    f.panel(trim, s, 2.9, 14.6, 14.85, 0.09)
    if (detail) for (const e of [-1, 1]) f.panel(trim, s + e * 0.75, 0.14, 11.4, 18.4, 0.09)
  }
  for (const s of [-7, -3.5, 0, 3.5, 7]) { f.arch(win, s, 1.7, 3.8, 6.5, 0.05, 6); f.panel(win, s, 1.3, 1.0, 2.4) }
  for (const e of [-1, 1]) f.panel(rust, e * 13.15, 1.2, BASE + 0.35, EAVES - 0.75, 0.1)
  const g = face([WL, 0], [-1, 0])
  for (const s of [-18.4, 18.4]) bay(g, s, { w: 2.1 })
  for (const s of [-22.3, 22.3]) g.panel(rust, s, 1.3, BASE + 0.35, EAVES - 0.75, 0.1)
}
// North-west end, on the Alter Wall.
{
  const f = face([WR, 0], [1, 0])
  for (const s of [-18.4, -4.8, 0, 4.8, 18.4]) bay(f, s, { w: 2.0 })
  for (const s of [-22.3, -7.6, 7.6, 22.3]) f.panel(rust, s, 1.25, BASE + 0.35, EAVES - 0.75, 0.1)
}
// The back: the wings beside the courtyard and the back corners.
for (const side of [-1, 1]) {
  const f = face([0, BACK], [0, 1])
  for (let k = 0; k < 5; k++) bay(f, -side * (23 + 4.6 * k), { pediment: false })
  const c = face([0, 23], [0, 1])
  for (const s of [47, 52]) bay(c, -side * s, { w: 2.0, pediment: false })
}
// The courtyard's side walls.
for (const [x, out] of [[CX0, 1], [CX1, -1]]) {
  const f = face([x, (CY + BACK) / 2], [out, 0])
  for (const s of [-2.2, 2.2]) bay(f, s, { w: 1.7, pediment: false, basement: false })
}
// The courtyard front: an arcade, a balcony and seven tall arched windows.
{
  const f = face([0, CY], [0, 1])
  for (let k = -3; k <= 3; k++) {
    const s = k * 4.57
    f.arch(win, s, 3.2, 0.3, 5.0)
    f.panel(win, s - 0.65, 0.95, 11.0, 12.8)
    f.panel(win, s + 0.65, 0.95, 11.0, 12.8)
    if (detail) f.arch(trim, s, 3.2, 14.1, 19.1, 0.04)
    f.arch(win, s, 2.5, 14.4, 19.1, 0.06)
    f.panel(trim, s, 0.18, 14.4, 20.3, 0.09)
    f.panel(trim, s, 2.5, 16.6, 16.8, 0.09)
    if (detail) {
      f.arch(trim, s, 3.7, 0.2, 5.0, 0.025, 8)
      if (k < 3) f.panel(rust, s + 2.285, 0.7, 11, 18.5, 0.1)
    }
  }
}

// ===== Roofs ================================================================
const crest = (a: V3, b: V3, h = 0.75) => {
  const pts: V3[] = [a, b, [b[0], b[1], b[2] + h], [a[0], a[1], a[2] + h]]
  const n: V3 = [b[1] - a[1], a[0] - b[0], 0]
  poly(copper, pts, n)
  poly(copper, pts, [-n[0], -n[1], 0])
  if (!detail) return
  const count = Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5)
  for (let i = 0; i <= count; i++) {
    const t = count ? i / count : 0.5
    square(copper, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, [[0.14, a[2] + h - 0.1], [0.02, a[2] + h + 0.55]])
  }
}
/** A roof ridged along x, over y0..y1; gable ends closed in copper. */
function roofX(x0: number, x1: number, y0: number, ym: number, y1: number, ridge: number) {
  poly(copper, [[x0, y0, EAVES], [x1, y0, EAVES], [x1, ym, ridge], [x0, ym, ridge]], [0, -1, 0.6])
  poly(copper, [[x0, y1, EAVES], [x1, y1, EAVES], [x1, ym, ridge], [x0, ym, ridge]], [0, 1, 0.6])
  for (const [x, o] of [[x0, -1], [x1, 1]]) poly(copper, [[x, y0, EAVES], [x, y1, EAVES], [x, ym, ridge]], [o, 0, 0])
  crest([x0, ym, ridge - 0.1], [x1, ym, ridge - 0.1])
}
/** A hipped roof on a rectangle, its ridge from (r0) to (r1). */
function hip(x0: number, x1: number, y0: number, y1: number, r0: XY, r1: XY, ridge: number) {
  const along = Math.abs(r1[0] - r0[0]) >= Math.abs(r1[1] - r0[1])
  const A: V3 = [r0[0], r0[1], ridge], B: V3 = [r1[0], r1[1], ridge]
  const sw: V3 = [x0, y0, EAVES], se: V3 = [x1, y0, EAVES], ne: V3 = [x1, y1, EAVES], nw: V3 = [x0, y1, EAVES]
  if (along) {
    poly(copper, [sw, se, B, A], [0, -1, 0.5]); poly(copper, [ne, nw, A, B], [0, 1, 0.5])
    poly(copper, [nw, sw, A], [-1, 0, 0.5]); poly(copper, [se, ne, B], [1, 0, 0.5])
  } else {
    poly(copper, [sw, se, A], [0, -1, 0.5]); poly(copper, [ne, nw, B], [0, 1, 0.5])
    poly(copper, [nw, sw, A, B], [-1, 0, 0.5]); poly(copper, [se, ne, B, A], [1, 0, 0.5])
  }
  crest([A[0], A[1], ridge - 0.1], [B[0], B[1], ridge - 0.1], 0.9)
}
const FBACK = -8.9
roofX(-49.5, 49.4, FRONT + 0.15, FMID, FBACK, RIDGE)
// The end wings, ridged along y, hipped into the back and front gables.
for (const [x0, x1] of [[WL + 0.15, -INNER], [INNER, WR - 0.15]]) {
  const xm = (x0 + x1) / 2
  poly(copper, [[x0, PAV + 0.5, EAVES], [x0, 22.6, EAVES], [xm, 22.6, 34.8], [xm, PAV + 0.5, 34.8]], [-1, 0, 0.5])
  poly(copper, [[x1, PAV + 0.5, EAVES], [x1, 22.6, EAVES], [xm, 22.6, 34.8], [xm, PAV + 0.5, 34.8]], [1, 0, 0.5])
  for (const [y, o] of [[PAV + 0.5, -1], [22.6, 1]]) poly(copper, [[x0, y, EAVES], [x1, y, EAVES], [xm, y, 34.8]], [0, o, 0])
  crest([xm, PAV + 0.5, 34.7], [xm, 22.6, 34.7])
}
// The taller roof over the south-east end.
hip(SEB + 0.2, -INNER + 0.4, -SEY, SEY, [-49.5, -7], [-49.5, 7.5], 39.3)
// The back wings.
roofX(-49.5, CX0, CY, 18, BACK - 0.15, 31.5)
roofX(CX1, 49.4, CY, 18, BACK - 0.15, 31.5)
// The great hipped roof behind the tower.
hip(CX0, CX1, FBACK, CY, [-10.4, 2.2], [9.4, 2.2], 43.2)
// The light courts between the wings, roofed low (hidden from the street).
for (const [x0, x1] of [[-INNER, CX0], [CX1, INNER]]) {
  const z = 21.8
  poly(copper, [[x0, FBACK, z], [x1, FBACK, z], [x1, CY, z], [x0, CY, z]], [0, 0, 1])
  for (const [x, o] of [[x0, 1], [x1, -1]]) poly(copper, [[x, FBACK, z], [x, CY, z], [x, CY, EAVES], [x, FBACK, EAVES]], [o, 0, 0])
  for (const [y, o] of [[FBACK, 1], [CY, -1]]) poly(copper, [[x0, y, z], [x1, y, z], [x1, y, EAVES], [x0, y, EAVES]], [0, o, 0])
}

if (detail) {
  // The little copper lucarnes high on the roofs.
  const lucarne = (x: number, y: number, z: number, out: XY) => {
    const f = face([x, y], out)
    f.gable(copper, 0, [[0.5, z], [0.5, z + 0.9], [0, z + 1.7]], 0.2, 0.9, false)
    f.disc(rust, 0, z + 0.65, 0.28, 0.23, 6)
  }
  const up = (z: number) => FRONT + 0.15 + (z - EAVES) / (RIDGE - EAVES) * (FMID - FRONT - 0.15)
  for (const side of [-1, 1]) for (const o of BAYS.slice(0, 7)) lucarne(X0 + side * (o + 2.25), up(29.8) - 0.05, 29.8, [0, -1])
  for (const y of [-4.5, 0, 4.5]) lucarne(SEB + 0.2 + (30 - EAVES) / (39.3 - EAVES) * 7.5, y, 30, [-1, 0])
  for (const y of [-14, -4, 4, 14]) lucarne(WR - 0.15 - (28.6 - EAVES) / (34.8 - EAVES) * 4.9, y, 28.6, [1, 0])
}

// ===== Dormers and gables ===================================================
/** A stone dormer standing on the eaves, its little copper roof running back. */
function dormer(f: Face, s: number, w = 3.0, top = 31, run = 2.7) {
  const h = w / 2, z = EAVES
  f.gable(rust, s, detail
    ? [[h, z], [h, z + 3.6], [h * 1.06, z + 3.7], [h * 1.06, z + 4], [h * 0.66, z + 4.2], [h * 0.56, z + 5.5], [h * 0.66, z + 5.6], [h * 0.32, z + 5.9], [0, top]]
    : [[h, z], [h, z + 3.9], [h * 0.62, z + 4.1], [h * 0.5, z + 5.5], [0, top]], 0.12, 0.45, false, detail)
  for (const e of [-1, 1]) f.panel(win, s + e * w * 0.15, w * 0.22, z + 1.1, z + 3.2, 0.17)
  if (detail) {
    f.panel(trim, s, w * 0.72, z + 3.35, z + 3.6, 0.2)
    f.panel(trim, s, w * 0.72, z + 0.8, z + 1.05, 0.2)
    f.disc(trim, s, z + 4.75, 0.34, 0.17, 6)
  }
  for (const e of [-1, 1]) {
    if (detail) {
      const q = f.P(s + e * h * 0.88, 0, -0.1)
      square(rust, q[0], q[1], [[0.24, z + 3.9], [0.02, z + 5.5]])
    }
    poly(rust, [f.P(s + e * h, z, -0.3), f.P(s + e * h, z + 3.4, -0.3), f.P(s + e * h, z + 3.4, -run * 0.7), f.P(s + e * h, z, -0.3)], [e * -f.N[1], e * f.N[0], 0])
    poly(copper, [f.P(s + e * h, z + 3.4, -0.3), f.P(s, z + 5, -0.3), f.P(s, z + 5, -run), f.P(s + e * h, z + 3.4, -run * 0.7)], [e * -f.N[1], e * f.N[0], 1])
  }
  const q = f.P(s, 0, -0.1)
  if (detail) figure(copper, q[0], q[1], top - 0.15, 1.4, 0.22)
}
for (const side of [-1, 1]) for (const o of BAYS) dormer(front, X0 + side * o)
// The back wings' dormers, fewer and plainer.
for (const side of [-1, 1]) {
  const f = face([0, BACK], [0, 1])
  for (const k of [0.5, 2.5]) dormer(f, -side * (23 + 4.6 * k), 2.7, 29.8, 2.3)
}
// Small dormers on both ends, between the big gables.
{
  const se = face([SEB, 0], [-1, 0])
  for (const s of [-3.2, 3.2]) dormer(se, s, 2.4, 29.4, 1.9)
  const seo = face([WL, 0], [-1, 0])
  for (const s of [-17.2, 17.2]) dormer(seo, s, 2.5, 29.6, 2.2)
  const nw = face([WR, 0], [1, 0])
  for (const s of [-17.2, -6.9, 6.9, 17.2]) dormer(nw, s, 2.5, 29.6, 2.2)
}

/** A tall Renaissance gable with a statue: the corner pavilions and the ends. */
function bigGable(f: Face, s: number, halfW: number, top: number, d = 0.15, statue = 3.2) {
  const z = EAVES, H = top - z, h = halfW
  f.gable(rust, s, detail ? [
    [h, z], [h, z + H * 0.08], [h * 0.74, z + H * 0.14], [h * 0.72, z + H * 0.43], [h * 0.8, z + H * 0.43], [h * 0.8, z + H * 0.47],
    [h * 0.46, z + H * 0.58], [h * 0.42, z + H * 0.76], [h * 0.5, z + H * 0.78], [h * 0.24, z + H * 0.84], [h * 0.22, z + H * 0.92], [0, top],
  ] : [[h, z], [h * 0.74, z + H * 0.14], [h * 0.72, z + H * 0.45], [h * 0.45, z + H * 0.58], [h * 0.4, z + H * 0.77], [0, top]], d, 0.9)
  if (detail) {
    // Stone bands between the storeys and the volutes' knobs.
    for (const [zz, u] of [[0.02, 1], [0.44, 0.8], [0.77, 0.48]]) f.panel(trim, s, 2 * h * u * 0.96, z + H * zz, z + H * zz + 0.28, d + 0.08)
    for (const e of [-1, 1]) {
      f.panel(trim, s + e * h * 0.52, 0.3, z + H * 0.14, z + H * 0.43, d + 0.07)
      for (const [u, zz] of [[0.62, 0.55], [0.34, 0.88]]) f.disc(rust, s + e * h * u, z + H * zz, 0.35, d + 0.04, 6)
    }
  }
  for (const e of [-1, 1]) {
    f.arch(win, s + e * h * 0.19, h * 0.24, z + H * 0.19, z + H * 0.33, d + 0.05, 4)
    for (const [u, zz, hh] of detail ? [[0.9, 0.08, 0.28], [0.66, 0.47, 0.22], [0.36, 0.78, 0.16]] : []) {
      const q = f.P(s + e * h * u, 0, d - 0.35)
      square(rust, q[0], q[1], [[0.3, z + H * zz], [0.02, z + H * (zz + hh)]])
    }
  }
  if (detail || h > 4) f.disc(trim, s, z + H * 0.66, Math.min(0.75, h * 0.15), d + 0.05, 8)
  const q = f.P(s, 0, d - 0.45)
  figure(copper, q[0], q[1], top - 0.2, statue, 0.55)
}
// Front corner pavilions and their back twins.
for (const x of [(WL - INNER) / 2, (WR + INNER) / 2]) {
  bigGable(face([0, PAV], [0, -1]), x, 4.9, 38)
  bigGable(face([0, 23], [0, 1]), -x, 4.7, 36.5)
}
// The ends: two gables over the south-east oriels, one on the Alter Wall.
for (const s of [-9.8, 9.8]) bigGable(face([SEB, 0], [-1, 0]), s, 2.9, 34.8, 0.15, 2.2)
bigGable(face([WR, 0], [1, 0]), 0, 4.2, 37, 0.15, 2.8)
// The courtyard front's four gables.
for (const s of [-13.7, -4.6, 4.6, 13.7]) bigGable(face([0, CY], [0, 1]), s, 3.2, 34, 0.15, 2.4)
if (detail) {
  // The two little oriels at the ends of the courtyard front.
  for (const x of [CX0 + 1.5, CX1 - 1.5]) {
    turned(rust, x, CY, [[0.2, 7.6], [1.25, 9.6]], 8)
    turned(sand, x, CY, [[1.25, 9.6], [1.25, 19.2]], 8)
    turned(trim, x, CY, [[1.25, 19.2], [1.45, 19.5], [1.25, 19.9]], 8)
    turned(copper, x, CY, [[1.25, 19.9], [0.9, 21], [0.05, 22.2]], 8)
    const f = face([x, CY + 1.25], [0, 1])
    for (const z of [11, 15.4]) f.panel(win, 0, 0.75, z, z + 2.8)
  }
}
// The tall gables on the courtyard's side walls.
for (const [x, out] of [[CX0, 1], [CX1, -1]]) bigGable(face([x, (CY + BACK) / 2], [out, 0]), 0, 3.4, 32.6, 0.15, 1.8)

// ===== Turrets ==============================================================
// The onion-domed turrets on the Alter Wall end.
for (const y of [-11.7, 11.7]) {
  const x = WR, n = detail ? 8 : 6
  turned(rust, x, y, [[0.4, 9], [1.75, 12]], n)
  turned(sand, x, y, [[1.75, 12], [1.75, 27.4]], n)
  turned(trim, x, y, [[1.75, 27.4], [2.15, 27.8], [2.15, 28.4], [1.8, 28.6]], n)
  turned(copper, x, y, detail
    ? [[1.75, 28.6], [2.25, 30], [2.1, 31.4], [1.3, 32.8], [0.75, 33.5], [0.75, 35.6], [1.05, 35.9], [0.8, 36.6], [0.35, 37.4], [0.5, 38], [0.16, 39], [0.07, 42.6]]
    : [[1.75, 28.6], [2.25, 30.2], [1.4, 32.7], [0.75, 33.5], [0.75, 35.6], [1.0, 36], [0.25, 37.8], [0.07, 42.6]], n)
  turned(copper, x, y, [[0.07, 42.3], [0.28, 42.7], [0.03, 43.3]], 4)
  // The faces that look out of the wall (flats of the turret).
  for (let k = 0; k < n; k++) {
    const a = k * 2 * Math.PI / n - Math.PI / 2, ox = Math.cos(a), oy = Math.sin(a)
    if (ox < -0.2) continue
    const f = face([x + ox * 1.75, y + oy * 1.75], [ox, oy])
    for (const z of [13.5, 19.2, 24]) f.panel(win, 0, 0.75, z, z + 2.6)
    if (detail) f.panel(win, 0, 0.35, 33.8, 35.3, -0.95)
  }
}
// The two oriels with their caps on the south-east end.
for (const y of [-9.8, 9.8]) {
  const x = SEB, n = detail ? 8 : 6
  turned(rust, x, y, [[0.3, 7], [1.7, 10]], n)
  turned(sand, x, y, [[1.7, 10], [1.7, 19.8]], n)
  turned(trim, x, y, [[1.7, 19.8], [2.0, 20.2], [1.75, 20.7]], n)
  turned(copper, x, y, [[1.75, 20.7], [1.55, 21.8], [0.8, 22.8], [0.15, 23.5], [0.05, 24.6]], n)
  for (let k = 0; k < n; k++) {
    const a = k * 2 * Math.PI / n - Math.PI / 2, ox = Math.cos(a), oy = Math.sin(a)
    if (ox > 0.2) continue
    const f = face([x + ox * 1.7, y + oy * 1.7], [ox, oy])
    for (const z of [11.3, 15.8]) f.panel(win, 0, 0.75, z, z + 3)
  }
}

// ===== The tower ============================================================
const TF: [XY, XY][] = [
  [[X0, TY - TH], [0, -1]], [[X0 + TH, TY], [1, 0]], [[X0, TY + TH], [0, 1]], [[X0 - TH, TY], [-1, 0]],
]
const tbox = (part: Part, half: number, z0: number, z1: number, skip = 'b') => box(part, X0 - half, X0 + half, TY - half, TY + half, z0, z1, skip)

// The rusticated ground storey with the portal.
box(rust, X0 - 6.4, X0 + 6.4, -26.75, TY, 0, BASE + 0.1, 'bn')
{
  const f = face([X0, -26.75], [0, -1])
  f.arch(trim, 0, 4.9, 0, 5.4, 0.04, 10)
  f.arch(win, 0, 3.7, 0, 5.4, 0.07, 10)
  box(trim, X0 - 6.7, X0 + 6.7, -27.35, -26.2, BASE - 0.15, BASE + 0.4, '')
  f.panel(rust, 0, 13.2, BASE + 0.4, BASE + 1.25, 0.55)
  for (const s of [-4.6, 4.6]) f.panel(win, s, 1.2, 3.6, 6.2)
}
tbox(sand, TH, BASE, 56.8, 'bt')
// Rusticated corner strips up the shaft.
for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
  const cx = X0 + sx * (TH - 0.62), cy = TY + sy * (TH - 0.62)
  box(rust, cx - 0.85, cx + 0.85, cy - 0.85, cy + 0.85, BASE, 56.8, 'bt')
}
{
  // The bay over the portal: balcony window, columns, statues, arms and the phoenix niche.
  const f = face([X0, TY - TH], [0, -1])
  f.arch(trim, 0, 4.0, 10.9, 16.2, 0.1)
  f.arch(win, 0, 3.0, 11.2, 16.2, 0.14)
  f.panel(trim, 0, 0.2, 11.2, 17.6, 0.18)
  f.panel(trim, 0, 3.0, 14.3, 14.55, 0.18)
  f.disc(rust, 0, 19, 0.95, 0.12, 8)
  for (const s of [-3.0, 3.0]) box(trim, X0 + s - 0.32, X0 + s + 0.32, TY - TH - 0.75, TY - TH, 11, 20.2)
  box(trim, X0 - 4.4, X0 + 4.4, TY - TH - 0.8, TY - TH, 20.2, 21.1, 'n')
  for (const s of [-3.4, -1.9, 1.9, 3.4]) figure(copper, X0 + s, TY - TH - 0.55, 21.1, 2.7, 0.45)
  f.pediment(trim, 0, 4.4, 26.3, 27.8)
  f.panel(trim, 0, 2.5, 24.0, 26.3, 0.12)
  f.panel(rust, 0, 1.0, 24.4, 25.9, 0.16)
  box(trim, X0 - 1.15, X0 + 1.15, TY - TH - 0.7, TY - TH, 30.3, 31.0, '')
  f.panel(rust, 0, 1.9, 31, 34.4, 0.12)
  f.arch(copper, 0, 0.9, 31.4, 33.2, 0.16, 6)
  f.pediment(rust, 0, 2.5, 34.4, 36.2, 0.16)
  figure(copper, X0, TY - TH - 0.25, 35.9, 1.4, 0.35)
}
// The clocks: a gilt square filled by a dark dial, with gilt numerals and a
// gilt inner ring (High) and hands. The dial is red and black in reality; the
// six materials leave it the brown of the rustication, kept dark at night.
for (const [o, n] of TF) {
  const f = face(o, n)
  f.panel(trim, 0, 5.7, 39.7, 45.4, 0.04)
  f.panel(gold, 0, 5.0, 40.05, 45.05, 0.08)
  f.disc(rust, 0, CLOCK, 2.38, 0.12, detail ? 24 : 12)
  f.disc(gold, 0, CLOCK, 0.32, 0.18, 6)
  if (detail) {
    /** A gilt bar from radius r0 to r1 at angle a. */
    const mark = (a: number, r0: number, r1: number, w0: number, w1: number) => {
      const c = Math.cos(a), q = Math.sin(a)
      const at = (r: number, w: number) => f.P(c * r - q * w, CLOCK + q * r + c * w, 0.16)
      poly(gold, [at(r0, w0), at(r0, -w0), at(r1, -w1), at(r1, w1)], f.N)
    }
    for (let h = 0; h < 12; h++) mark(h * Math.PI / 6, 1.55, 2.15, 0.09, 0.14)
    for (let k = 0; k < 24; k++) {
      const at = (i: number, r: number) => f.P(r * Math.cos(i * Math.PI / 12), CLOCK + r * Math.sin(i * Math.PI / 12), 0.15)
      poly(gold, [at(k, 1.22), at(k + 1, 1.22), at(k + 1, 1.36), at(k, 1.36)], f.N)
    }
  }
  // The hands, at ten past ten.
  for (const [a, l] of [[150, 1.4], [30, 1.9]]) {
    const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), w = 0.14
    poly(gold, [f.P(-s * w, CLOCK + c * w, 0.2), f.P(s * w, CLOCK - c * w, 0.2), f.P(c * l, CLOCK + s * l, 0.2)], f.N)
  }
}
// The cornice and balcony below the belfry.
tbox(trim, TH + 0.55, 46.6, 47.6, '')
tbox(rust, TH + 0.35, 47.6, 48.8)
for (const [o, n] of TF) {
  const f = face(o, n)
  for (const s of [-2.3, 0, 2.3]) {
    f.arch(trim, s, 1.85, 50.2, 54.1, 0.04, detail ? 8 : 4)
    f.arch(rust, s, 1.25, 50.5, 54.1, 0.08, detail ? 8 : 4)
  }
  if (detail) {
    for (const s of [-3.45, -1.15, 1.15, 3.45]) f.panel(trim, s, 0.4, 49.2, 55.4, 0.14)
    for (let k = -5; k <= 5; k++) f.panel(trim, k * 1.05, 0.3, 47.75, 48.7, 0.42)
    for (let k = -4; k <= 4; k++) f.panel(trim, k * 1.2, 0.45, 45.7, 46.55, 0.1)
    for (const z of [26.5, 33, 37.5]) for (const e of [-1, 1]) if (n[1] >= 0) f.panel(rust, e * 1.4, 0.9, z, z + 2)
  }
}
tbox(trim, TH + 0.6, 56.8, 58.2, '')
// Four stone gables over the cornice, a knight on each.
for (const [o, n] of TF) {
  const f = face(o, n)
  f.gable(rust, 0, detail
    ? [[2.85, 58.2], [2.85, 62.8], [3.1, 62.9], [3.1, 63.4], [1.75, 64.4], [1.6, 67.6], [1.9, 67.9], [0.9, 68.4], [0.85, 69.6], [0, 71]]
    : [[2.85, 58.2], [2.95, 63.2], [1.7, 64.4], [1.55, 68], [0, 71]], 0, 1.5, detail)
  for (const e of [-1, 1]) {
    f.arch(win, e * 0.62, 0.85, 59.4, 61.5, 0.06, detail ? 8 : 4)
    if (detail) {
      f.panel(trim, e * 1.7, 0.35, 58.4, 62.7, 0.08)
      const k = f.P(e * 1.75, 0, -0.35)
      square(rust, k[0], k[1], [[0.22, 64.2], [0.02, 66.2]])
    }
    const q = f.P(e * 2.5, 0, -0.4)
    square(rust, q[0], q[1], [[0.32, 63.4], [0.02, 66]])
  }
  f.disc(trim, 0, 66, 0.75, 0.06, 8)
  if (detail) for (const [z, w] of [[62.9, 5.9], [67.7, 3.3]]) f.panel(trim, 0, w, z, z + 0.35, 0.1)
  const q = f.P(0, 0, -0.6)
  figure(copper, q[0], q[1], 70.7, 3, 0.45)
}
for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
  const x = X0 + sx * (TH - 0.45), y = TY + sy * (TH - 0.45)
  square(rust, x, y, detail ? [[0.8, 58.2], [0.7, 60.4], [0.98, 60.7], [0.5, 62.3], [0.03, 64.4]] : [[0.85, 58.2], [0.85, 60.6], [0.03, 64.4]])
  if (detail) figure(copper, x, y, 63.8, 2.8, 0.35)
}
// The steep copper roof, then the open copper stages.
square(copper, X0, TY, [[5.35, 58.2], [4.35, 62.5], [3.65, 67], [3.1, 71.5], [2.8, 74.5]])
square(copper, X0, TY, [[2.8, 74.5], [2.8, 76.3], [3.15, 76.9], [3.15, 77.7], [2.85, 78.4], [2.95, 78.45], [2.95, 79.5], [2.4, 79.55], [2.4, 82.5], [3.1, 82.7], [3.1, 83.4], [2.1, 83.5]])
for (const [, n] of TF) {
  const at = (half: number) => face([X0 + n[0] * half, TY + n[1] * half], n)
  const frieze = at(2.8), arcade = at(2.4)
  for (const s of [-1.65, -0.55, 0.55, 1.65]) frieze.disc(rust, s, 75.4, 0.42, 0.05, detail ? 10 : 6)
  for (const s of [-1.55, -0.52, 0.52, 1.55]) arcade.arch(rust, s, 0.8, 79.7, 81.9, 0.05, detail ? 6 : 4)
  if (detail) for (let k = -3; k <= 3; k++) at(2.95).panel(rust, k * 0.8, 0.28, 78.65, 79.3, 0.04)
  // The arcade's posts stand proud at its corners.
  for (const e of [-1, 1]) {
    const q = at(2.75).P(e * 2.75, 0, 0)
    square(copper, q[0], q[1], [[0.22, 79.5], [0.22, 82.7]])
  }
}
for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
  const x = X0 + sx * 2.5, y = TY + sy * 2.5
  turned(copper, x, y, detail
    ? [[0.55, 83.4], [0.62, 84.9], [0.3, 85.6], [0.45, 86.2], [0.16, 87], [0.07, 90.6]]
    : [[0.6, 83.4], [0.55, 85], [0.2, 86], [0.07, 90.6]], detail ? 8 : 4)
  turned(copper, x, y, [[0.06, 90.4], [0.26, 90.9], [0.02, 91.6]], 4)
}
turned(copper, X0, TY, detail
  ? [[2.0, 83.4], [1.95, 84.9], [1.6, 86.8], [1.15, 88.3], [1.3, 88.6], [1.1, 88.7], [1.1, 91.3], [1.42, 91.5], [1.42, 92], [1.2, 92.1], [1.15, 93], [0.8, 94], [0.42, 94.6], [0.5, 94.9], [0.85, 95.5], [0.72, 96.3], [0.36, 96.9], [0.66, 97.2], [0.52, 97.5], [0.24, 104], [0.44, 104.4], [0.2, 104.9], [0.18, 105.9]]
  : [[2.0, 83.4], [1.8, 85.8], [1.15, 88.4], [1.1, 91.3], [1.45, 91.7], [1.15, 93], [0.42, 94.6], [0.88, 95.6], [0.5, 96.8], [0.54, 97.4], [0.24, 104], [0.2, 105.9]], 8)
for (let i = 0; i < 8; i++) {
  const a = (i / 8) * 2 * Math.PI, n: XY = [Math.cos(a), Math.sin(a)]
  face([X0 + n[0] * 1.1, TY + n[1] * 1.1], n).arch(rust, 0, 0.6, 89.0, 90.7, 0.05, 4)
}
if (detail) {
  // The crockets up the spire and the small lucarnes on the dome.
  for (let k = 0; k < 6; k++) {
    const z = 98.2 + k * 0.95, r = 0.36 - k * 0.035
    square(copper, X0, TY, [[r * 0.6, z], [r * 1.5, z + 0.3], [r * 0.5, z + 0.6]])
  }
  for (const [, n] of TF) face([X0 + n[0] * 1.75, TY + n[1] * 1.75], n).gable(copper, 0, [[0.42, 84.2], [0.42, 85.5], [0, 86.6]], 0.2, 0.6, false)
}
// The gilt ball, its rod and the eagle.
turned(gold, X0, TY, [[0.18, 105.5], [0.66, 105.9], [0.82, 106.45], [0.66, 107], [0.18, 107.3]], detail ? 12 : 6)
turned(gold, X0, TY, [[0.17, 107.2], [0.14, 110.2]], 4)
for (const y of [-0.12, 0.12]) {
  const pts: V3[] = [[X0, TY + y, 109.6], [X0 + 0.75, TY + y, 110.5], [X0 + 0.55, TY + y, 111.5], [X0, TY + y, 112], [X0 - 0.55, TY + y, 111.5], [X0 - 0.75, TY + y, 110.5]]
  poly(gold, pts, [0, y, 0])
}

  return { sand, rust, trim, copper, win, gold }
}

// ===== Materials ============================================================
/**
 * The floodlighting: the fronts washed from the balcony, the tower shaft lit
 * up to the belfry, the foot of the front roof lit green from the eaves.
 */
function floodlit(p: V3, n: V3, share: number) {
  if (n[2] > 0.6 || n[2] < -0.6) return 0
  const [x, y] = p, z = p[2] - LIFT
  const tower = Math.abs(x - X0) < 7.6 && y < TY + TH + 0.4 && y > -28
  const front = n[1] < -0.5 && y < -18
  if (tower && z > 23) return z < 58.5 ? share : z < 74 ? 0.35 * share : 0
  if (front) return (z < BASE - 0.2 ? 0.7 : z <= EAVES + 0.2 ? 1 : 0.12) * share
  return z <= EAVES + 0.2 ? 0.18 * share : 0
}
/** Whether a vertex lies on a clock dial, which stays dark against the lit shaft. */
function onDial(p: V3) {
  const dx = Math.abs(p[0] - X0), dy = Math.abs(p[1] - TY)
  return Math.abs(Math.max(dx, dy) - TH) < 0.3 && Math.hypot(Math.min(dx, dy), p[2] - LIFT - CLOCK) < 2.45
}
const mat = (swatch: { name: string; color: number; roughness?: number }, share = 0): MaterialSpec =>
  share ? { ...swatch, floodlight: (p, n) => floodlit(p, n, share) } : { ...swatch }
const copperMat: MaterialSpec = {
  ...finish('rathaus-copper', 0x6fa791),
  floodlight: (p, n) => {
    const z = p[2] - LIFT
    const frontRoof = n[1] < -0.3 && p[1] < FMID + 0.5 && z > EAVES - 0.2 && z < RIDGE + 1.5
    return frontRoof ? Math.max(0.6, 1 - 0.4 * (z - EAVES) / (RIDGE - EAVES)) : 0
  },
}

for (const detail of [false, true]) {
  const m = build(detail)
  const parts = [
    { part: m.sand, material: mat(finish('rathaus-sandstone', 0xd9c8ac), 1) },
    { part: m.rust, material: { ...finish('rathaus-rustication', 0xa18a6e), floodlight: (p: V3, n: V3) => onDial(p) ? 0 : floodlit(p, n, 0.85) } },
    { part: m.trim, material: mat({ ...PALETTE.trim, color: 0xeee0c6 }, 1) },
    { part: m.copper, material: copperMat },
    { part: m.win, material: { ...PALETTE.window } },
    { part: m.gold, material: { ...finish('neon-rathaus-gold', 0xf0c95a, 0.5) } },
  ]
  const name = detail ? 'hamburg-rathaus.detail' : 'hamburg-rathaus'
  const glb = writeGlb('hamburg-rathaus', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
