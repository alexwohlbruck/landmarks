/**
 * Planetarium Hamburg (former Wasserturm Winterhude), Linnering 1, in the
 * Stadtpark: the water tower of 1912-16 by Oskar Menzel, a planetarium since
 * 1930, as it stands today after the 2015-17 conversion: original procedural
 * geometry, CC0-1.0.
 * bun generators/hamburg-planetarium.ts
 * Writes models/hamburg-planetarium.glb (Low) and
 * models/hamburg-planetarium.detail.glb (High).
 *
 * Model frame: x, y, z = east, north, up in the turned frame, metres;
 * catalog bearing 22.8, so the front (the Stadtpark axis, real bearing 112.8)
 * looks along +x. The geometry is drawn about the centre of the drum (T) and
 * shifted by TX so the origin is the area centroid of the OSM outline
 * way/316456276 (10.0089161 E, 53.5973317 N); T lies 3.81 m east of it.
 *
 * What makes it the Planetarium, and how each is drawn
 * 1. The massive brick tower, 38.5 m to the viewing platform: round at the
 *    back, a square block at the front, deep red-brown clinker with a pale
 *    stone coping.
 * 2. The front to the Stadtpark: two plain pylons framing a niche; in it a
 *    convex wall with five tall round-headed openings between pilasters,
 *    the gilt "PLANETARIUM" letters and a pale cornice, and over it a great
 *    round arch with the Hamburg arms.
 * 3. The drum of the former tank on the platform: slit windows, a pale
 *    band, a ring of round portholes, a pale dentil cornice and the shallow
 *    dark-brown copper dome with a mast.
 * 4. The colonnade round the foot: twenty brick piers under a pale
 *    entablature and a green copper roof, on a granite podium with the
 *    cascade and stairs at the front.
 * 5. The tall round-headed windows of the round body and the slit windows
 *    above them; the 2017 foyer ring round the back (brick wall with
 *    doors, its roof the terrace at podium level).
 *
 * The 2015-17 extension (OSM way/825390694 and the terrace way/316456274):
 * Wikipedia says the ring foundation was opened on three sides for a second,
 * lower foyer level with ground-level entrances; photo "mai2023 01" shows its
 * brick ring wall with the door "Eingang Nord" meeting the tower's podium.
 * It meets the tower above ground, so by the one-building rule it is in this
 * model. The two small service huts west of it (way/825398014, -015) stand
 * apart and are left to the map.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: outline way/316456276
 *   (building=yes, architect Oskar Menzel, start_date 1913, wikidata
 *   Q961913) and its parts: body way/316456245 (45 m), platform slab
 *   way/316456248 (45-47), drum way/316456273 (45-64.5, dome, roof height
 *   7.5), drum cornice way/316456272 (57-58), convex front wall
 *   way/316456244 (4.5-30), colonnade roof way/316456275 (12-12.5), the
 *   twenty piers way/316456252-271 (4.5-12), podium way/316456274 (0-4.5),
 *   (OSM heights are used for the plan only; see the heights below),
 *   cascade basins way/316456247 (0.8-1.6) and way/316456249 (0-0.8),
 *   pedestals way/316456250, -251 (3.8), foyer ring way/825390694 (4.5),
 *   the flank stairs way/46241546 and way/46241554 (25 steps each).
 *   In the turned frame the plan is exact geometry: a circle of 14.5 m
 *   radius at the back, straight sides tangent to it, the front 16.55 m out
 *   with the niche 2.05 m deep and 17.1 m wide; the drum 13.3 m in OSM,
 *   drawn 12.4 m with its cornice at 13.05 (orthophoto: dome 26 m across;
 *   photo mai2023 05: drum 0.85 of the front's width); the convex
 *   wall an arc of 16.4 m radius about a point 0.5 m east of T; the piers on
 *   a circle of 18.3 m and on the lines y = +-17.8.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm), Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0): plan
 *   checked (front, drum 26-27 m across), the brown copper dome and its
 *   walkway on the west side, the green colonnade roof, the grey terrace,
 *   the lift housings at the front corners of the platform.
 *   The LoD2-DE service (api.hamburg.de) timed out on three tries while this
 *   was built, so no LoD2 height was used; see the heights below.
 * - Published: de.wikipedia "Planetarium Hamburg" ("knapp 65 m hoch",
 *   platform 45 m, the 2015-17 conversion) and "Wasserturm
 *   Hamburg-Winterhude" (64.5 m, platform 42 m, tank 23 m across, datum);
 *   see the heights below for why the model is lower.
 * - Photos (Wikimedia Commons, Category:Planetarium Hamburg), opened and
 *   compared:
 *   "Planetarium hh mai2023 01" to "09", Dirtsc, CC BY-SA 4.0 (the front
 *     from the Stadtpark axis (05) for the scale of every height; north side
 *     (01) with the foyer ring and the colonnade; south-east corner (08))
 *     https://commons.wikimedia.org/wiki/File:Planetarium_hh_mai2023_05.jpg
 *     https://commons.wikimedia.org/wiki/File:Planetarium_hh_mai2023_01.jpg
 *     https://commons.wikimedia.org/wiki/File:Planetarium_hh_mai2023_08.jpg
 *   "Luftbild Wasserturm Winterhude 64m ... Foto Wolfgang Pehlemann
 *     DSC08411", Wolfgang Pehlemann, CC BY-SA 3.0 de (aerial from the
 *     south-west: the dome, drum, platform and colonnade)
 *     https://commons.wikimedia.org/wiki/File:Luftbild_Wasserturm_Winterhude_64m_Bj_1916_ab_1930_Planetarium_Hamburg_-_Foto_Wolfgang_Pehlemann_DSC08411.jpg
 *   "Planetarium (Hamburg-Winterhude).21233.ajb", Ajepbah, CC BY-SA 3.0 de
 *     (the niche, arch and letters from below)
 *     https://commons.wikimedia.org/wiki/File:Planetarium_(Hamburg-Winterhude).21233.ajb.jpg
 *   "Planetarium Seite", Pauli-Pirat, CC BY-SA 4.0 (the south side: tall
 *     windows, slits, drum)
 *     https://commons.wikimedia.org/wiki/File:Planetarium_Seite.jpg
 *   "Planetarium(Hamburg)-2025-09-msu---", Matthias Süßen, CC BY-SA 4.0
 *     (the front at night: what is lit)
 *     https://commons.wikimedia.org/wiki/File:Planetarium(Hamburg)-2025-09-msu---.jpg
 *   "Planetarium im Stadtpark in Hamburg-Winterhude 1", "2", Claus-Joachim
 *     Dickow, CC BY-SA 3.0 (the front)
 *     https://commons.wikimedia.org/wiki/File:Planetarium_im_Stadtpark_in_Hamburg-Winterhude_1.jpg
 *   No look-only sources were used.
 *
 * Measured / published / estimated
 * - Plan: OSM (above), checked on the orthophoto.
 * - Heights: measured on photos, because they disagree with the published
 *   figures (below). Photo "mai2023 05" (frontal, telephoto from about
 *   300 m) scaled by the front's width, 29.0 m between the pylons' outer
 *   faces (OSM, checked on the orthophoto; the photo's drum cornice then
 *   measures 26 m, as the orthophoto's dome does): podium 4.1 (terrain
 *   plateau 4.3, used), colonnade roof 11.5, cornice of the convex wall
 *   26.0, arch crown 33.5, platform 39.0 above the lawn. The night photo
 *   "msu---" (frontal, level camera) gives 3.5, 10.9, 24.9, 32.1 and 37.5.
 *   Used: podium 4.3, entablature 10.0-11.3, band 10.4-11.0, openings
 *   11.4-21.2 (1.35 m wide), convex cornice 25.0-25.6, arch radius 5.8
 *   springing 27.0, platform 38.5. The drum from "mai2023 05" as heights
 *   over the platform line (no ground error), fitted on a perspective
 *   render: EXIF gives 14 mm on APS-C, so the camera stood 299 m from the
 *   front face; the model was warped to that pinhole camera (1.6 m up) and
 *   the drum and dome set until their apparent heights over the platform
 *   matched the photo's against the front's width (drum to the cornice
 *   0.356 of the width, dome 0.143). Drum: slit zone to +7.5, band
 *   +7.5-8.0, porthole zone to +11.7, cornice to +13.5; dome crown +17.7
 *   (a rise of 4.2 m; OSM's roof:height 7.5 is too high); mast to +20.1.
 *   So 56.2 m to the crown and 58.6 m to the mast top.
 *   Published: 64.5 m high, platform 42 m (de.wikipedia "Wasserturm
 *   Hamburg-Winterhude"; "Planetarium Hamburg" says 45 m; OSM 45 and 64.5).
 *   That article puts the top water level 45 m over the "Niveau" and 62.5 m
 *   over NN, so its datum is 17.5 m NN, while the map's ground here is about
 *   22 m: the published heights seem to count from some 4.5 m below the
 *   lawn, which brings the platform to about 37.5 m, as the photos show.
 *   The LoD2-DE service timed out on every try, so nothing checked this:
 *   doubt +-1.5 m on every height, and the lead should check the total
 *   against LoD2 when the service answers.
 * - Window places: tall windows of the round body every 14.5 deg, 1.5 m
 *   wide, 12.0-21.25 m (photos "Seite", "mai2023 01", aerial); slits in
 *   four rows above; drum slits and portholes 24 round (night photo: 9-10
 *   across the half seen).
 * - Colours sampled from the daylight photos: deep red-brown clinker, pale
 *   cream stone and granite, green-grey copper of the colonnade roof,
 *   dark brown copper dome (orthophoto, aerial), gilt letters.
 * - Ground: the real ground is near level, 22.1-22.8 m NHN all round (LGV
 *   Hamburg DGM1, 1 m bare-earth model, dl-de/by-2-0). The map's terrain
 *   (Mapterhorn) carries the terrace itself as a plateau, and the site
 *   draws it unfilled: up to 4.5 m above the model's y = 0 under the
 *   terrace and 2-4 m under the flank stairs, so a terrace at 4.3 m sank
 *   into it. All heights above count from a street datum LIFT = 1.2 m over
 *   y = 0, with the podium, the foyer ring, the basins and the stairs'
 *   cheeks running down to y = 0 as plain wall: the terrace stands at 5.5,
 *   0.9 m clear, and the stairs' lowest step just above the ground.
 *   Still in the false bank at the foot of the foyer ring where the terrain
 *   is drawn unfilled: most of the north and south foyer doors and the
 *   lower part of the west one. Elevation 0.
 * - Materials: the lit letters are `neon` in their gilt colour (detail
 *   only); the terrace round the colonnade, grey paving in the orthophoto,
 *   shares the pale stone of the podium ("Kalksteinpodest") to stay within
 *   six materials. The great arch's hood and lunette, deep in shade in
 *   every daylight photo, reuse the dark copper-brown so the arch reads
 *   from the Stadtpark at phone size.
 * - Night (photo "msu---"): the front pylons and the convex wall are
 *   floodlit from below, the five openings glow, the letters are lit, the
 *   drum's slits and portholes glow; the dome is dark.
 * - Doubts: the west and north faces above the colonnade are seen only in
 *   the aerial and "mai2023 01" and are drawn like the south; the positions
 *   of the foyer doors other than "Eingang Nord" are assumed (west, south);
 *   the hedges on the foyer ring and the water of the cascade and its pool
 *   are left out; the heights (above) rest on photos, not LoD2.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'

type XY = [number, number]

// ===== Dimensions (tower frame, origin at the drum's centre T) =============
const TX = 3.81 // T lies this far west of the outline centroid (the anchor)
const R = 14.5 // round body
const FX = 16.55 // front face of the pylons
const NX = 14.5 // back of the niche
const NY = 8.55 // niche half-width
const RB = 16.0 // base storey behind the colonnade
const RC = 19.0 // colonnade roof edge
const RP = 18.3 // pier circle
const PY = 17.8 // pier line on the straight sides
const RD = 12.4 // drum
const POD = 4.3 // podium top
const ENT = 10.0 // underside of the entablature
const CAN = 11.3 // colonnade roof
const TOP = 38.5 // platform
const COP = 38.1 // foot of the coping
const CR = 16.4, CX = 0.5 // convex front wall: radius and centre x
const CW0 = 25.0, CW1 = 25.6 // its cornice
const BZ0 = 10.4, BZ1 = 11.0 // the pale band over the ground storey
const AR = 5.8, AS = 27.0 // the great arch: radius, springing
const D0 = TOP, DB = TOP + 7.5, DB1 = TOP + 8.0, DC0 = TOP + 11.7, DC1 = TOP + 13.5, DOME = TOP + 17.7, MAST = TOP + 20.1
/** The street above y = 0; see Ground. */
const LIFT = 1.2
const SO = 0.07 // stand-off of panels from the wall behind them
const SLITS = [[25.0, 26.6], [28.6, 29.9], [32.0, 33.6], [35.2, 36.4]] // slit windows of the body

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), dome = new Part(), roofc = new Part(), win = new Part(), neon = new Part()

  // ----- Helpers -------------------------------------------------------------
  const nrm = (a: V3, b: V3, c: V3): V3 => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  }
  /** A planar polygon (convex or not, ear-clipped), its winding chosen to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    // Newell normal.
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : [...q]
    const N: V3 = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [-n[0], -n[1], -n[2]] : n
    const idx = pts.map((_, i) => i)
    let guard = 0
    while (idx.length > 3 && guard++ < 10000) {
      let cut = false
      for (let i = 0; i < idx.length; i++) {
        const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length]
        const [a, b, c] = [pts[ia], pts[ib], pts[ic]]
        const cr = nrm(a, b, c)
        if (cr[0] * N[0] + cr[1] * N[1] + cr[2] * N[2] <= 1e-12) continue
        // No other vertex inside the ear.
        let inside = false
        for (const j of idx) {
          if (j === ia || j === ib || j === ic) continue
          const p = pts[j]
          const s1 = nrm(a, b, p), s2 = nrm(b, c, p), s3 = nrm(c, a, p)
          const d1 = s1[0] * N[0] + s1[1] * N[1] + s1[2] * N[2], d2 = s2[0] * N[0] + s2[1] * N[1] + s2[2] * N[2], d3 = s3[0] * N[0] + s3[1] * N[1] + s3[2] * N[2]
          if (d1 >= -1e-12 && d2 >= -1e-12 && d3 >= -1e-12) { inside = true; break }
        }
        if (inside) continue
        part.tri(a, b, c)
        idx.splice(i, 1)
        cut = true
        break
      }
      if (!cut) break
    }
    if (idx.length === 3) {
      const [a, b, c] = idx.map((i) => pts[i])
      const cr = nrm(a, b, c)
      if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-9) part.tri(a, b, c)
    }
  }
  const quad = (part: Part, a: V3, b: V3, c: V3, d: V3, out: V3) => poly(part, [a, b, c, d], out)
  /** An axis-aligned box: its four sides, and its top and bottom if asked. */
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true, bottom = false) {
    const c: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    for (let i = 0; i < 4; i++) wall(part, c[i], c[(i + 1) % 4], z0, z1)
    if (top) poly(part, at(c, z1), [0, 0, 1])
    if (bottom) poly(part, at(c, z0), [0, 0, -1])
  }
  /** Vertical wall along a 2D edge a->b (outside to the right of travel, for a CCW outline). */
  function wall(part: Part, a: XY, b: XY, z0: number, z1: number) {
    if (z1 <= z0) return
    const out: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
    quad(part, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], out)
  }
  const at = (p: XY[], z: number): V3[] => p.map(([x, y]) => [x, y, z] as V3)
  /** Arc points about (cx, cy) radius r from angle a0 to a1 (degrees), n segments. */
  const arc = (r: number, a0: number, a1: number, n: number, cx = 0, cy = 0): XY[] =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180
      return [cx + r * Math.cos(t), cy + r * Math.sin(t)] as XY
    })
  /** The D outline at radius r: from (x1, r) west, round the back, east to (x1, -r). */
  const dPath = (r: number, x1: number, n = detail ? 36 : 28): XY[] => [[x1, r], ...arc(r, 90, 270, n), [x1, -r]]
  /** A strip between two paths of equal length at height z, facing up or down. */
  function strip(part: Part, a: XY[], b: XY[], z: number, up: boolean) {
    for (let i = 0; i < a.length - 1; i++) quad(part, [a[i][0], a[i][1], z], [a[i + 1][0], a[i + 1][1], z], [b[i + 1][0], b[i + 1][1], z], [b[i][0], b[i][1], z], [0, 0, up ? 1 : -1])
  }
  /** Walls along an open path, outside to the right of travel. */
  const pathWall = (part: Part, p: XY[], z0: number, z1: number) => { for (let i = 0; i < p.length - 1; i++) wall(part, p[i], p[i + 1], z0, z1) }

  /** A frame on a vertical plane: origin o (2D), outward normal n; s runs to the right seen from outside. */
  function frame(o: XY, n: XY) {
    const t: XY = [-n[1], n[0]]
    const P = (s: number, z: number, d = 0): V3 => [o[0] + n[0] * d + t[0] * s, o[1] + n[1] * d + t[1] * s, z]
    const N: V3 = [n[0], n[1], 0]
    const panel = (part: Part, s: number, w: number, z0: number, z1: number, d = SO) =>
      quad(part, P(s - w / 2, z0, d), P(s + w / 2, z0, d), P(s + w / 2, z1, d), P(s - w / 2, z1, d), N)
    /** A round-headed panel: jambs to the springing, then a semicircle. */
    const arched = (part: Part, s: number, w: number, z0: number, spring: number, d = SO, m = detail ? 8 : 6) => {
      const pts: V3[] = [P(s - w / 2, z0, d), P(s + w / 2, z0, d)]
      for (let i = 0; i <= m; i++) pts.push(P(s + (w / 2) * Math.cos((Math.PI * i) / m), spring + (w / 2) * Math.sin((Math.PI * i) / m), d))
      poly(part, pts, N)
    }
    /** A disc on the plane. */
    const disc = (part: Part, s: number, zc: number, r: number, d = SO, m = 8) =>
      poly(part, Array.from({ length: m }, (_, i) => P(s + r * Math.cos((2 * Math.PI * i) / m), zc + r * Math.sin((2 * Math.PI * i) / m), d)), N)
    /** A block standing out of the plane by d (sides, front, top; bottom if asked). */
    const block = (part: Part, s: number, w: number, z0: number, z1: number, d: number, top = true, bottom = false, back = 0) => {
      const [p, q] = [s - w / 2, s + w / 2]
      quad(part, P(p, z0, d), P(q, z0, d), P(q, z1, d), P(p, z1, d), N)
      quad(part, P(p, z0, back), P(p, z0, d), P(p, z1, d), P(p, z1, back), [-t[0], -t[1], 0])
      quad(part, P(q, z0, back), P(q, z0, d), P(q, z1, d), P(q, z1, back), [t[0], t[1], 0])
      if (top) quad(part, P(p, z1, back), P(q, z1, back), P(q, z1, d), P(p, z1, d), [0, 0, 1])
      if (bottom) quad(part, P(p, z0, back), P(q, z0, back), P(q, z0, d), P(p, z0, d), [0, 0, -1])
    }
    return { P, N, t, panel, arched, disc, block }
  }
  /** The frame on a circle of radius r about c, at angle a (degrees). */
  const radial = (r: number, a: number, c: XY = [0, 0]) => {
    const th = (a * Math.PI) / 180, n: XY = [Math.cos(th), Math.sin(th)]
    return frame([c[0] + n[0] * r, c[1] + n[1] * r], n)
  }

  // ===== Podium (granite) and the 2017 foyer ring (brick) ====================
  const RF = 27.5, FC: XY = [-0.6, 0] // foyer ring wall (OSM way/825390694's outer edge) and its centre
  const cres = (y: number): XY => [CX + Math.sqrt(CR * CR - y * y), y]
  {
    const ring = arc(RF, 90, 270, detail ? 40 : 32, FC[0], FC[1])
    const notch = Array.from({ length: 13 }, (_, i) => cres(-NY + (2 * NY * i) / 12))
    // CCW outline of the podium; the notch runs from (17.2, -NY) west to the convex wall, along it north, back east.
    const ol: XY[] = [[17.2, 18.6], [6.5, 18.6], [6.5, RF], ...ring, [6.5, -RF], [6.5, -18.6], [17.2, -18.6], [17.2, -NY], ...notch, [17.2, NY]]
    for (let i = 0; i < ol.length; i++) {
      const a = ol[i], b = ol[(i + 1) % ol.length]
      const onRing = Math.hypot(a[0] - FC[0], a[1]) > RF - 0.01 && Math.hypot(b[0] - FC[0], b[1]) > RF - 0.01
      const inNotch = a[0] < 17.15 && b[0] < 17.15 && Math.abs(a[1]) <= NY + 1e-6 && Math.abs(b[1]) <= NY + 1e-6 && a[0] > 14 && b[0] > 14
      wall(onRing ? brick : stone, a, b, inNotch ? 1.6 : 0, POD)
    }
    poly(stone, at(ol, POD), [0, 0, 1])
    // The foyer doors: Eingang Nord, and its twins west and south.
    for (const a of [100, 180, 260]) {
      const f = radial(RF, a, FC)
      f.panel(win, 0, 2.8, 0.02, 3.0, SO + 0.02) // over the street, so it is lifted whole
      f.block(stone, 0, 3.6, 3.0, 3.35, 0.25, true, true)
    }
    // Cascade basins (OSM 0.8 and 1.6 m) and the pedestals.
    const b1 = Array.from({ length: 13 }, (_, i) => { const y = -NY + (2 * NY * i) / 12; return [cres(y)[0] + 2.3 * Math.sqrt(1 - (y / NY) ** 2) + 0.05, y] as XY })
    const b0 = Array.from({ length: 13 }, (_, i) => { const y = -10 + (20 * i) / 12; return [17.2 + 3.3 * Math.sqrt(Math.max(0, 1 - (y / 10) ** 2)), y] as XY })
    // Upper basin: between the convex wall and b1, 0..1.6.
    pathWall(stone, b1, 0, 1.6)
    poly(stone, at([...notch.slice().reverse(), ...b1], 1.6), [0, 0, 1])
    // Lower basin: from the podium front out to b0, 0..0.8.
    pathWall(stone, b0, 0, 0.8)
    poly(stone, at(b0, 0.8), [0, 0, 1])
    for (const s of [-1, 1]) {
      const y0 = s > 0 ? 10.2 : -13.0, y1 = s > 0 ? 13.0 : -10.2
      const f = frame([17.2, (y0 + y1) / 2], [1, 0])
      f.block(stone, 0, y1 - y0, 0, 3.8, 0.8, true, false, 0)
    }
    // Stairs up the flanks (photo mai2023 08): from the lawn at x = 17.2 west to the podium at x = 6.5.
    // 25 steps (OSM step_count of way/46241546 and way/46241554), which run over the same stretch.
    const n = detail ? 25 : 8, run = (17.4 - 6.5) / n
    for (const s of [-1, 1]) {
      const yi = s * 18.6, yo = s * 24.2
      const prof: XY[] = [[17.4, 0]]
      for (let k = 0; k < n; k++) prof.push([17.4 - run * k, (POD * (k + 1)) / n], [17.4 - run * (k + 1), (POD * (k + 1)) / n])
      // risers and treads across the stair
      for (let i = 0; i < prof.length - 1; i++) {
        const [a, b] = [prof[i], prof[i + 1]]
        const out: V3 = a[0] === b[0] ? [1, 0, 0] : [0, 0, 1]
        quad(stone, [a[0], yi, a[1]], [b[0], yi, b[1]], [b[0], yo, b[1]], [a[0], yo, a[1]], out)
      }
      // the outer cheek
      poly(stone, [...prof.map(([x, z]) => [x, yo, z] as V3), [6.5, yo, 0]], [0, s, 0])
    }
  }

  // ===== Base storey behind the colonnade (4.5 - 10.9) ======================
  {
    const p = dPath(RB, FX)
    pathWall(brick, p, POD, ENT)
    // The wing faces beside the pylons.
    wall(brick, [FX, R], [FX, RB], POD, ENT)
    wall(brick, [FX, -RB], [FX, -R], POD, ENT)
    if (detail) {
      // Round-headed windows and doors in the bays between the piers (photo mai2023 01).
      for (const a of [180, 166.75, 193.25, 152.5, 207.5, 137.5, 222.5, 122.5, 237.5, 107.5, 252.5]) {
        const f = radial(RB, a)
        if (a === 180) {
          f.panel(win, 0, 1.8, POD, 6.7)
          f.arched(win, 0, 2.6, 7.0, 7.6)
          f.block(stone, 0, 3.2, 6.7, 7.0, 0.25, true, true)
        } else f.arched(win, 0, 1.2, 5.6, 8.1)
      }
      for (const s of [-1, 1]) for (const x of [4.05, 8.9, 13.6]) frame([x, s * RB], [0, s]).arched(win, 0, 1.2, 5.6, 8.1)
    }
  }

  // ===== Colonnade: piers, entablature, copper roof ==========================
  {
    const pierAt = (x: number, y: number, n: XY) => {
      const f = frame([x - n[0] * 0.6, y - n[1] * 0.6], n)
      f.block(brick, 0, 1.15, POD, ENT, 1.2, false, false, 0)
      quad(brick, f.P(-0.575, POD, 0), f.P(-0.575, ENT, 0), f.P(0.575, ENT, 0), f.P(0.575, POD, 0), [-n[0], -n[1], 0])
      if (detail) f.block(stone, 0, 1.35, ENT - 0.35, ENT, 1.3, false, true, -0.1) // capital
    }
    for (const d of [6, 20.5, 35, 50, 65, 80]) for (const a of [180 - d, 180 + d]) {
      const th = (a * Math.PI) / 180
      pierAt(RP * Math.cos(th), RP * Math.sin(th), [Math.cos(th), Math.sin(th)])
    }
    for (const s of [-1, 1]) for (const x of [1.6, 6.5, 11.25, 15.95]) pierAt(x, s * PY, [0, s])
    // The slab: soffit, fascia, roof, front ends.
    const inner = dPath(R, FX), base = dPath(RB, FX), outer = dPath(RC, FX)
    strip(stone, base, outer, ENT, false)
    pathWall(stone, outer, ENT, CAN - 0.5)
    pathWall(roofc, outer, CAN - 0.5, CAN)
    strip(roofc, inner, outer, CAN, true)
    for (const s of [-1, 1]) {
      wall(stone, [FX, s > 0 ? R : -RC], [FX, s > 0 ? RC : -R], ENT, CAN - 0.5)
      wall(roofc, [FX, s > 0 ? R : -RC], [FX, s > 0 ? RC : -R], CAN - 0.5, CAN)
    }
    if (detail) {
      // Dentil course and a fillet under the fascia (photo mai2023 01).
      const o2 = dPath(RC + 0.12, FX)
      pathWall(stone, o2, ENT + 0.35, ENT + 0.55)
      strip(stone, outer, o2, ENT + 0.35, false)
      strip(stone, outer, o2, ENT + 0.55, true)
    }
  }

  // ===== The body (12.5 - 45) and pylons ====================================
  const body: XY[] = [[FX, -R], [FX, -NY], [NX, -NY], [NX, NY], [FX, NY], [FX, R], ...arc(R, 90, 270, detail ? 48 : 32), [FX, -R]]
  body.pop() // closed implicitly
  for (let i = 0; i < body.length; i++) {
    const a = body[i], b = body[(i + 1) % body.length]
    if (a[0] === NX && b[0] === NX) continue // the niche: below
    const front = a[0] >= NX - 1e-6 && b[0] >= NX - 1e-6 && !(Math.abs(a[1]) === R && Math.abs(b[1]) === R)
    // Pylon fronts and inner sides stand on the podium; the rest rises from the colonnade roof.
    wall(brick, a, b, front ? POD : CAN, COP)
  }
  // Pylon fronts below the podium top are inside the podium; the inner sides of the pylons meet the basins.
  // Coping: a pale band 0.15 proud, then the platform.
  const off = 0.15
  const bodyO: XY[] = body.map(([x, y]) => {
    if (Math.abs(x - FX) < 1e-6 && Math.abs(Math.abs(y) - R) < 1e-6) return [x + off, y + Math.sign(y) * off]
    if (Math.abs(x - FX) < 1e-6) return [x + off, y + Math.sign(y) * -off]
    if (Math.abs(x - NX) < 1e-6) return [x + off, y + Math.sign(y) * -off]
    const r = Math.hypot(x, y)
    return [(x * (r + off)) / r, (y * (r + off)) / r]
  })
  for (let i = 0; i < bodyO.length; i++) wall(stone, bodyO[i], bodyO[(i + 1) % bodyO.length], COP, TOP)
  for (let i = 0; i < body.length; i++) {
    const j = (i + 1) % body.length
    quad(stone, [body[i][0], body[i][1], COP], [body[j][0], body[j][1], COP], [bodyO[j][0], bodyO[j][1], COP], [bodyO[i][0], bodyO[i][1], COP], [0, 0, -1])
  }
  poly(roofc, at(bodyO, TOP), [0, 0, 1]) // the platform: green-grey (OSM roof:colour, orthophoto)

  // ----- The niche: convex wall, cornice, arch --------------------------------
  {
    const n = detail ? 16 : 12
    const cw = Array.from({ length: n + 1 }, (_, i) => cres(-NY + (2 * NY * i) / n))
    pathWall(brick, cw, POD, CW0)
    // Cornice 0.35 proud, ending against the pylons.
    const cwo = Array.from({ length: n + 1 }, (_, i) => {
      const y = -NY + (2 * NY * i) / n, r = CR + 0.35
      return [CX + Math.sqrt(r * r - y * y), y] as XY
    })
    pathWall(stone, cwo, CW0, CW1)
    strip(stone, cw, cwo, CW0, false)
    poly(stone, at([[NX, -NY], ...cwo, [NX, NY]], CW1), [0, 0, 1])
    // The band at 12 m under the openings.
    const cwb = cw.map(([x, y]) => { const r = CR + 0.25, yy = y; return [CX + Math.sqrt(r * r - yy * yy), yy] as XY })
    pathWall(stone, cwb, BZ0, BZ1)
    strip(stone, cw, cwb, BZ0, false)
    strip(stone, cw, cwb, BZ1, true)
    // Five round-headed openings between pilasters.
    const at2 = (y: number) => { const a = (Math.asin(y / CR) * 180) / Math.PI; return radial(CR, a, [CX, 0]) }
    for (const y of [-5.7, -2.85, 0, 2.85, 5.7]) {
      const f = at2(y)
      f.arched(win, 0, 1.35, BZ1 + 0.4, 20.5)
      if (detail) {
        // Brick arch ring and the corbelled panel above (photo ajb).
        f.block(brick, 0, 1.9, 21.6, 22.2, 0.15, true, true)
        f.block(brick, 0, 1.6, 22.2, 22.6, 0.08, true, false)
        // Lit panels under the band, with the spouts of the cascade.
        f.panel(brick, 0, 1.4, POD + 0.6, BZ0 - 0.3, 0.1)
        f.block(stone, 0, 0.5, POD + 0.4, POD + 0.9, 0.45, true, true)
      }
    }
    for (const y of [-7.15, -4.275, -1.425, 1.425, 4.275, 7.15]) {
      const f = at2(y)
      f.block(brick, 0, 0.95, BZ1, 23.0, 0.35, true, false)
    }
    // The letters PLANETARIUM, gilt, on the band (detail).
    if (detail) {
      const pen = new Pen()
      let u = 0
      const W = 0.86, G = 0.5 // letter width and gap between stroke centres, cap height 1
      const L = (ch: string) => {
        const x0 = u
        switch (ch) {
          case 'P': pen.moveTo([x0, 0]).lineTo([x0, 1]).lineTo([x0 + W * 0.55, 1]).arc([x0 + W * 0.55, 0.74], -Math.PI, 6).lineTo([x0, 0.48]); break
          case 'L': pen.moveTo([x0, 1]).lineTo([x0, 0]).lineTo([x0 + W * 0.8, 0]); break
          case 'A': pen.moveTo([x0, 0]).lineTo([x0 + W / 2, 1]).lineTo([x0 + W, 0]); pen.moveTo([x0 + W * 0.22, 0.38]).lineTo([x0 + W * 0.78, 0.38]); break
          case 'N': pen.moveTo([x0, 0]).lineTo([x0, 1]).lineTo([x0 + W, 0]).lineTo([x0 + W, 1]); break
          case 'E': pen.moveTo([x0 + W * 0.8, 1]).lineTo([x0, 1]).lineTo([x0, 0]).lineTo([x0 + W * 0.8, 0]); pen.moveTo([x0, 0.5]).lineTo([x0 + W * 0.7, 0.5]); break
          case 'T': pen.moveTo([x0, 1]).lineTo([x0 + W, 1]); pen.moveTo([x0 + W / 2, 1]).lineTo([x0 + W / 2, 0]); break
          case 'R': pen.moveTo([x0, 0]).lineTo([x0, 1]).lineTo([x0 + W * 0.55, 1]).arc([x0 + W * 0.55, 0.74], -Math.PI, 6).lineTo([x0, 0.48]); pen.moveTo([x0 + W * 0.45, 0.48]).lineTo([x0 + W * 0.9, 0]); break
          case 'I': pen.moveTo([x0, 0]).lineTo([x0, 1]); break
          case 'U': pen.moveTo([x0, 1]).lineTo([x0, 0.42]).arc([x0 + W / 2, 0.42], Math.PI, 8).lineTo([x0 + W, 1]); break
          case 'M': pen.moveTo([x0, 0]).lineTo([x0, 1]).lineTo([x0 + W * 0.55, 0.2]).lineTo([x0 + W * 1.1, 1]).lineTo([x0 + W * 1.1, 0]); break
        }
        // Advance by the letter's own width (stroke centres) and one even gap.
        const adv: Record<string, number> = { P: W * 0.55 + 0.26, L: W * 0.8, A: W, N: W, E: W * 0.8, T: W, R: W * 0.9, I: 0, U: W, M: W * 1.1 }
        u += adv[ch] + G
      }
      for (const ch of 'PLANETARIUM') L(ch)
      const total = u - G, scale = 1.05
      const z0 = 23.4
      const place = (uu: number, v: number, w: number): V3 => {
        const y = (uu - total / 2) * scale // facing west from the lawn, the reader's right is north (+y)
        const r = CR + w + 0.06
        const a = Math.asin(y / CR)
        return [CX + r * Math.cos(a), y, z0 + v * scale]
      }
      strokes(neon, pen.paths, { width: 0.22, depth: 0.2, place })
    }
    // The back of the niche above the cornice, with the great arch cut in.
    const m = detail ? 16 : 12
    const ap: XY[] = Array.from({ length: m + 1 }, (_, i) => [AR * Math.cos((Math.PI * i) / m), AS + AR * Math.sin((Math.PI * i) / m)]) // (y, z), from +y over to -y
    const F = (y: number, z: number, x = NX): V3 => [x, y, z]
    const Nf: V3 = [1, 0, 0]
    quad(brick, F(NY, CW1), F(AR, CW1), F(AR, COP), F(NY, COP), Nf)
    quad(brick, F(-AR, CW1), F(-NY, CW1), F(-NY, COP), F(-AR, COP), Nf)
    for (let i = 0; i < m; i++) quad(brick, F(ap[i][0], ap[i][1]), F(ap[i + 1][0], ap[i + 1][1]), F(ap[i + 1][0], COP), F(ap[i][0], COP), Nf)
    // The splayed hood (photo ajb): the arch of 5.8 m at the face narrows to 4.4 m at the lunette 1.8 m back.
    const XB = NX - 1.8, AI = 4.4
    const ip: XY[] = Array.from({ length: m + 1 }, (_, i) => [AI * Math.cos((Math.PI * i) / m), AS + AI * Math.sin((Math.PI * i) / m)])
    // The hood lies in deep shade in every daylight photo: its soffit and lunette take the dark copper-brown.
    poly(dome, [F(AI, CW1, XB), ...ip.map(([y, z]) => F(y, z, XB)), F(-AI, CW1, XB)], Nf)
    for (let i = 0; i < m; i++) {
      const [a, b, c, d] = [ap[i], ap[i + 1], ip[i + 1], ip[i]]
      const my = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2 - AS, l = Math.hypot(my, mz)
      quad(dome, F(a[0], a[1], NX), F(d[0], d[1], XB), F(c[0], c[1], XB), F(b[0], b[1], NX), [(AR - AI) / 1.8, -my / l, -mz / l])
    }
    quad(dome, F(AR, CW1, NX), F(AI, CW1, XB), F(AI, AS, XB), F(AR, AS, NX), [(AR - AI) / 1.8, -1, 0])
    quad(dome, F(-AR, CW1, NX), F(-AR, AS, NX), F(-AI, AS, XB), F(-AI, CW1, XB), [(AR - AI) / 1.8, 1, 0])
    quad(stone, F(AI, CW1, XB), F(AR, CW1, NX), F(-AR, CW1, NX), F(-AI, CW1, XB), [0, 0, 1])
    // The arms of Hamburg in the arch (detail): a shield with its castle as a bold mass.
    if (detail) {
      const f = frame([XB, 0], [1, 0])
      const sh: V3[] = [f.P(-1.1, 30.8, 0.25), f.P(1.1, 30.8, 0.25), f.P(1.1, 28.8, 0.25), f.P(0.55, 27.9, 0.25), f.P(0, 27.6, 0.25), f.P(-0.55, 27.9, 0.25), f.P(-1.1, 28.8, 0.25)]
      poly(brick, sh, [1, 0, 0])
      const back = sh.map(([, y, z]) => [XB, y, z] as V3)
      for (let i = 0; i < sh.length; i++) { const j = (i + 1) % sh.length; quad(brick, back[i], back[j], sh[j], sh[i], [0, ((sh[i][1] + sh[j][1]) / 2), ((sh[i][2] + sh[j][2]) / 2) - 29.2]) }
      f.block(brick, 0, 1.1, 28.4, 29.8, 0.45, true, true)
      for (const s of [-0.4, 0, 0.4]) f.block(brick, s, 0.26, 29.8, s === 0 ? 30.5 : 30.2, 0.45, true, false)
    }
  }

  // ----- Facade windows of the body --------------------------------------------
  {
    const angles: number[] = []
    for (let k = -6; k <= 6; k++) angles.push(180 + k * 14.5)
    for (const a of angles) {
      const f = radial(R, a)
      f.arched(win, 0, 1.5, 12.0, 21.25)
      if (detail) {
        // The tall recessed bay: brick strips either side, the stepped corbel head.
        for (const s of [-1.2, 1.2]) f.block(brick, s, 0.35, CAN, 22.6, 0.18, true, false)
        f.block(brick, 0, 2.75, 22.6, 23.1, 0.22, true, true)
        f.block(brick, 0, 2.75, 23.4, 23.8, 0.14, true, true)
        // Slit windows above, in four rows.
        for (const [z0, z1] of SLITS) f.panel(win, 0.4, 0.42, z0, z1)
      }
    }
    if (detail) {
      // Slit windows on the straight sides and the pylons (photo Seite, night photo).
      for (const s of [-1, 1]) {
        for (const x of [4.2, 9.6]) for (const [z0, z1] of [[21.0, 22.4], ...SLITS]) frame([x, s * R], [0, s]).panel(win, 0, 0.42, z0, z1)
        frame([15.5, s * R], [0, s]).panel(win, 0, 0.42, 32.5, 35.5)
        // Pylon front: one slit near the top.
        frame([FX, s * 11.525], [1, 0]).panel(win, 0, 0.42, 32.5, 36.3)
      }
    }
    // The blind round arch low on each pylon front (photos Dickow 2, mai2023 05): a brick ring on jambs.
    for (const s of [-1, 1]) {
      const pf = frame([FX, s * 11.525], [1, 0])
      const m = detail ? 8 : 6, rr = 1.15, rw = 0.4, zs = 8.2, d = 0.15
      for (let i = 0; i < m; i++) {
        const t0 = (Math.PI * i) / m, t1 = (Math.PI * (i + 1)) / m, tm = (t0 + t1) / 2
        const p = (t: number, r: number, dd: number) => pf.P(r * Math.cos(t), zs + r * Math.sin(t), dd)
        const rad: V3 = [pf.t[0] * Math.cos(tm), pf.t[1] * Math.cos(tm), Math.sin(tm)]
        quad(brick, p(t1, rr, d), p(t0, rr, d), p(t0, rr + rw, d), p(t1, rr + rw, d), [1, 0, 0])
        quad(brick, p(t0, rr + rw, 0), p(t1, rr + rw, 0), p(t1, rr + rw, d), p(t0, rr + rw, d), rad)
        quad(brick, p(t0, rr, 0), p(t1, rr, 0), p(t1, rr, d), p(t0, rr, d), [-rad[0], -rad[1], -rad[2]])
      }
      for (const j of [-1, 1]) pf.block(brick, j * (rr + rw / 2), rw, POD + 0.4, zs, d, false, true)
    }
    // The pale band at 12 m across the pylon fronts and the wing faces (night photo).
    for (const s of [-1, 1]) {
      const f = frame([FX, s * (R + NY) / 2], [1, 0])
      f.block(stone, 0, R - NY, BZ0, BZ1, 0.25, true, true)
    }
  }

  // ===== Platform: lift housings and railing =================================
  for (const s of [-1, 1]) {
    // Lift and stair housings at the front corners of the platform (orthophoto, aerial).
    const [y0, y1] = s > 0 ? [11.0, 13.6] : [-13.6, -11.0]
    box(brick, 11.6, 14.2, y0, y1, TOP, TOP + 2.8, false, false)
    box(stone, 11.45, 14.35, y0 - 0.15, y1 + 0.15, TOP + 2.8, TOP + 3.1, true, true)
  }
  if (detail) {
    // The platform railing: a rail on posts just inside the coping.
    const rail = (p: XY[], closed: boolean) => {
      for (let i = 0; i < p.length - (closed ? 0 : 1); i++) {
        const a = p[i], b = p[(i + 1) % p.length]
        const L = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (L < 0.05) continue
        const n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]
        const f = frame([(a[0] + b[0]) / 2 - n[0] * 0.04, (a[1] + b[1]) / 2 - n[1] * 0.04], n)
        f.block(stone, 0, L, TOP + 1.0, TOP + 1.1, 0.08, true, true, 0)
        quad(stone, f.P(-L / 2, TOP + 1.0, 0), f.P(-L / 2, TOP + 1.1, 0), f.P(L / 2, TOP + 1.1, 0), f.P(L / 2, TOP + 1.0, 0), [-n[0], -n[1], 0])
        const k = Math.max(1, Math.round(L / 2.2))
        for (let j = 0; j < k; j++) f.block(stone, -L / 2 + ((j + 0.5) * L) / k, 0.08, TOP, TOP + 1.0, 0.08, false, false, 0)
      }
    }
    const inset = (p: XY[]) => p.map(([x, y]) => {
      const sy = Math.sign(y)
      if (x === FX && Math.abs(y) === R) return [FX - 0.25, sy * (R - 0.25)] as XY
      if (x === FX) return [FX - 0.25, sy * (NY + 0.25)] as XY
      if (x === NX) return [NX - 0.25, sy * (NY + 0.25)] as XY
      const r = Math.hypot(x, y); return [(x * (r - 0.25)) / r, (y * (r - 0.25)) / r] as XY
    })
    rail(inset(body), true)
  }

  // ===== The drum and the dome ================================================
  const seg = detail ? 48 : 32
  const circ = (r: number, z: number, n = seg): V3[] => Array.from({ length: n }, (_, i) => { const t = (2 * Math.PI * i) / n; return [r * Math.cos(t), r * Math.sin(t), z] as V3 })
  brick.loft([circ(RD, D0), circ(RD, DB)])
  stone.loft([circ(RD + 0.12, DB), circ(RD + 0.12, DB1)])
  { const a = circ(RD, DB), b = circ(RD + 0.12, DB); for (let i = 0; i < seg; i++) quad(stone, a[i], b[i], b[(i + 1) % seg], a[(i + 1) % seg], [0, 0, -1]) }
  { const a = circ(RD, DB1), b = circ(RD + 0.12, DB1); for (let i = 0; i < seg; i++) quad(stone, a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i], [0, 0, 1]) }
  brick.loft([circ(RD, DB1), circ(RD, DC0)])
  // The cornice: a flared pale band.
  const RK = 13.05
  stone.loft([circ(RD, DC0), circ(RD + 0.25, DC0 + 0.5), circ(RK, DC0 + 0.9), circ(RK, DC1)])
  // The dome: a spherical cap from the cornice's edge, rise 5.3.
  {
    const a = RK - 0.15, h = DOME - DC1, Rs = (a * a + h * h) / (2 * h)
    const rings: V3[][] = [circ(RK, DC1)]
    const m = detail ? 10 : 7
    // a narrow pale eave ring first (aerial: a white rim)
    for (let i = 0; i <= m; i++) {
      const r = a * (1 - i / m)
      const z = DC1 + (Math.sqrt(Rs * Rs - r * r) - (Rs - h))
      rings.push(i === m ? [[0, 0, DOME]] as V3[] : circ(Math.max(r, 0.01), z))
    }
    // eave flat (stone) between RK and a
    { const o = rings[0], i0 = rings[1]; for (let i = 0; i < seg; i++) quad(stone, i0[i], o[i], o[(i + 1) % seg], i0[(i + 1) % seg], [0, 0, 1]) }
    for (let k = 1; k < rings.length - 1; k++) {
      const lo = rings[k], hi = rings[k + 1]
      if (hi.length === 1) { for (let i = 0; i < seg; i++) dome.tri(lo[i], lo[(i + 1) % seg], hi[0]); continue }
      for (let i = 0; i < seg; i++) dome.quad(lo[i], lo[(i + 1) % seg], hi[(i + 1) % seg], hi[i])
    }
    // The mast at the crown and its little platform.
    const mast = (r: number, z0: number, z1: number, part: Part, n = 8) => {
      const lo = circ(r, z0, n), hi = circ(r, z1, n)
      part.loft([lo, hi]); part.cap(hi, true)
    }
    mast(0.9, DOME - 0.2, DOME + 0.5, stone)
    mast(0.12, DOME + 0.5, MAST, stone, 6)
    if (detail) {
      // The walkway up the west side of the dome (orthophoto, aerial).
      const steps = 10
      for (let i = 0; i < steps; i++) {
        const r0 = a - 0.2 - ((a - 1.2) * i) / steps, r1 = a - 0.2 - ((a - 1.2) * (i + 1)) / steps
        const z = (r: number) => DC1 + (Math.sqrt(Rs * Rs - r * r) - (Rs - h)) + 0.12
        const f0: V3 = [-r0, 0, z(r0)], f1: V3 = [-r1, 0, z(r1)]
        for (const s of [-0.45, 0.45]) {
          quad(stone, [f0[0], s - 0.06, f0[2]], [f1[0], s - 0.06, f1[2]], [f1[0], s + 0.06, f1[2] + 0.0], [f0[0], s + 0.06, f0[2]], [0, 0, 1])
          quad(stone, [f0[0], s, f0[2] - 0.12], [f1[0], s, f1[2] - 0.12], [f1[0], s, f1[2] + 0.8], [f0[0], s, f0[2] + 0.8], [0, s, 0])
          quad(stone, [f0[0], s, f0[2] - 0.12], [f0[0], s, f0[2] + 0.8], [f1[0], s, f1[2] + 0.8], [f1[0], s, f1[2] - 0.12], [0, -s, 0])
        }
      }
    }
  }
  // Drum openings: 24 slits below the band, 24 portholes above, offset half a bay.
  for (let k = 0; k < 24; k++) {
    const a = k * 15 + 7.5
    const f = radial(RD, a)
    f.panel(win, 0, 0.55, D0 + 1.0, DB - 0.7)
    f.disc(win, 0, (DB1 + DC0) / 2, 0.38, SO, detail ? 10 : 8)
    if (detail) {
      // Brick pilasters between the slits and a fillet under the band.
      radial(RD, a + 7.5).block(brick, 0, 0.6, D0, DB, 0.12, false, false)
    }
  }
  if (detail) {
    // Dentils under the cornice.
    for (let k = 0; k < 96; k++) radial(RD, k * 3.75 + 1.875).block(stone, 0, 0.3, DC0 - 0.35, DC0, 0.22, true, true)
  }

  return { brick, stone, dome, roofc, win, neon }
}

/** Everything over the street goes up by LIFT (Part stores y up); what stands at y = 0 stays, so the walls run down to it. */
const lifted = (part: Part) => { for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-4) part.pos[i] += LIFT }

/** The floodlights stand at the foot of the front: the east faces, fading upward. */
const flood = (p: V3, n: V3) => {
  // p, n in the map frame (x east, y north, z up), after the shift by TX
  if (n[0] < 0.4 || p[0] < 13 + TX) return 0
  return Math.max(0, Math.min(1, 1.15 - (p[2] - LIFT) / 42))
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    for (const part of Object.values(m)) {
      lifted(part)
      for (let i = 0; i < part.pos.length; i += 3) part.pos[i] += TX
    }
    const parts: { part: Part; material: MaterialSpec }[] = [
      { part: m.brick, material: { ...finish('planetarium-brick', 0x8c5243), floodlight: flood } as MaterialSpec },
      { part: m.stone, material: { ...finish('planetarium-stone', 0xddd6c8), floodlight: flood } as MaterialSpec },
      { part: m.dome, material: { ...finish('planetarium-dome-copper', 0x6c5550, 0.6) } },
      { part: m.roofc, material: { ...finish('planetarium-copper-green', 0x86a596, 0.7) } },
      { part: m.win, material: { ...PALETTE.window } },
    ]
    if (m.neon.triangles) parts.push({ part: m.neon, material: { ...finish('neon-planetarium-gilt', 0xd8b25c, 0.5) } })
    const name = detail ? 'hamburg-planetarium.detail' : 'hamburg-planetarium'
    const glb = writeGlb('hamburg-planetarium', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
