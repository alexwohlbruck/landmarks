/**
 * Statens Museum for Kunst (SMK, the National Gallery of Denmark),
 * Copenhagen — procedural, CC0-1.0, no textures. Writes the low model and
 * the detail model. bun generators/copenhagen-smk.ts
 *
 * Vilhelm Dahlerup and Georg E.W. Møller's museum of 1889–96: a triumphal
 * arch of an entrance with paired red granite columns, long wings under a
 * carved frieze, and corner pavilions with the royal arms, brick panels in
 * pale limestone under copper roofs. Behind it stands the long pale extension
 * of 1998 by Anna Maria Indrio and Mads Møller (C.F. Møller): a prow at the
 * west end and a box on tall piers over the park path, joined to the old rear
 * wall by a glazed
 * street. They meet above ground, so they are one model.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 352.3°: −y is the front (south-south-east, to Sølvgade), +y the park. Anchor
 * 12.5783542, 55.6887908, the outline's centroid. The wall, turning and
 * shipping helpers come from copenhagen-rosenborg.ts.
 *
 * Evidence
 * - OSM way/25451395: the plan of every wall. It has no building:parts. Its
 *   height, 35 m, fits the top of the flagpole over the forecourt.
 * - Published: architects and dates (da. and en.wikipedia "Statens Museum for
 *   Kunst"). No published height was found.
 * - Photos, all EVIDENCE:
 *   - Jiří Komárek, "Statens Museum for Kunst, København", CC BY-SA 4.0 — the whole front; heights and widths measured on it.
 *     https://commons.wikimedia.org/wiki/File:Statens_Museum_for_Kunst,_K%C3%B8benhavn.jpg
 *   - Jakub Hałun, "Copenhagen, view from Rundetårn with Rosenborg Castle, 20220617 1004 6716", CC BY-SA 4.0 — roofs, solar panels, west side and extension from above; heights measured.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen,_view_from_Rundet%C3%A5rn_with_Rosenborg_Castle,_20220617_1004_6716.jpg
 *   - Cristina Bejarano from mostly NY and sometimes sti, "Danish National Gallery extension and park", CC BY 2.0 — the prow, corner window and colonnade of the extension.
 *     https://commons.wikimedia.org/wiki/File:Danish_National_Gallery_extension_and_park.jpg
 *   - dbaron, "Statens Museum for Kunst", CC BY-SA 2.0 — the same end, raking along the park front; its openings measured.
 *     https://www.flickr.com/photos/14869313@N00/57246540
 *   - e49, "Statens Museum for Kunst-side 1", Public domain — the front from the south-west, roof and flagpole.
 *     https://commons.wikimedia.org/wiki/File:Statens_Museum_for_Kunst-side_1.jpg
 *   - Peter Alstrup, Luxuspapirfabrik, Frederica, "Kunstmuseet, København, 1896-1912", Public domain — the east side, about 1900.
 *     https://commons.wikimedia.org/wiki/File:Kunstmuseet,_K%C3%B8benhavn,_1896-1912.jpg
 *   - Daderot, "Statens Museum for Kunst, exterior - Copenhagen - DSC08295", CC0 — the entrance and colours.
 *     https://commons.wikimedia.org/wiki/File:Statens_Museum_for_Kunst,_exterior_-_Copenhagen_-_DSC08295.JPG
 *   - EliziR, "Copenhague-København (desembre 2013) - panoramio (21)", CC BY-SA 3.0 — the front from the south-west in winter, without leaves.
 *     https://commons.wikimedia.org/wiki/File:Copenhague-K%C3%B8benhavn_(desembre_2013)_-_panoramio_(21).jpg
 *   - Helen Ilus, "National Gallery of Denmark Walkway", CC BY-SA 4.0 — the glazed street, looking west.
 *     https://commons.wikimedia.org/wiki/File:National_Gallery_of_Denmark_Walkway.jpg
 *   - malouette from Frederiksberg / Copenhagen, Denmark, "Statens Museum for Kunst", CC BY-SA 2.0 — the glazed street, looking east.
 *     https://commons.wikimedia.org/wiki/File:Statens_Museum_for_Kunst.jpg
 *   - Guillaume Baviere from Copenhagen, Denmark, "Copenhagen 2015-02-15 (16598631485)", CC BY-SA 2.0 — the glass wall of the hall, from inside.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_2015-02-15_(16598631485).jpg
 *   - pellesten, "Statens Museum for Kunst", CC BY 2.0 — the corner window, from inside.
 *     https://www.flickr.com/photos/82976024@N00/4612258442
 *   - malouette, "Statens Museum for Kunst", CC BY-SA 2.0 — the end gallery with its skylight and tall window, from inside.
 *     https://www.flickr.com/photos/56959502@N00/425224824
 * - LOOK-ONLY, not used for any shape or colour: annindk's eight views of the
 *   extension (Flickr, CC BY-NC-SA 2.0) and Beth M527, "Modern extension,
 *   Danish National Museum of Art" (Flickr, CC BY-NC 2.0). They agree with
 *   what the raking view above shows of the park front.
 *
 * Measured by fitting each photo's camera to the OSM plan: all levels of the
 * front (string course 11.8 over the forecourt, cornice 19.5, attic 22.2);
 * the ridges and the glass roof (Round Tower view and front view together);
 * the extension's top 25, soffit 15 and west openings over its foot (two
 * photos agree within 0.4 m); pier spacing about 11 m; both side walls'
 * window rows. Expect ±0.5 m in height, ±1 m along the park front.
 *
 * Estimated: the glass wall's line under the box and how far east the piers
 * run (five are in the photo, eight are drawn at the same spacing); the
 * depth of the roof monitor; the third and fourth windows of the east side,
 * repeated from the two in the photo; the old roofs behind the wings, flat
 * here.
 *
 * Plain because no licensed photo shows them: the extension's east end and
 * the solid part of its park front there, the north ends of the pavilions'
 * sides, the wings' rear roofs.
 *
 * Simplified: reliefs as low blocks, no gilt inscription on the attic, the
 * old rear front inside the glazed street not drawn, granite columns in the
 * brick colour (six materials). Banners, pond and forecourt left out.
 *
 * Ground: the forecourt lies about 4.7 m over the lowest ground under the
 * footprint, which is at the north-east (Mapterhorn), so the walls run down
 * to y = 0 and the steps' foot is at 5.0. Elevation 0.
 *
 * Night: no licensed night photo was found, so nothing is floodlit; windows
 * glow and the glazed street stays dark.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, arc, face, ngon, prism, profile, rectRing, ship, turned, up } from './copenhagen-rosenborg'

/** The string course round the whole old building, above the model's base; heights below are given from it. */
const S = 16.7

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), copper = new Part(), pale = new Part(), glass = new Part(), win = new Part()
  const XC = 17.8, XP = 52.65, XO = 71.7 // half-widths: centre, inner and outer faces of the pavilions
  const YC = -36.4, YW = -29.65, YP = -34.9, YR = 3.9 // fronts of centre, wings and pavilions; rear wall
  const YM = YC - 0.45 // the columned middle of the centre
  const CORN = S + 7.65, PAR = S + 8.75, EAVE = S + 4.95

  /** A string course or cornice along a wall: a chamfered ledge close up, a flat band from afar. */
  function band(p: Part, w: Wall, z0: number, z1: number, d: number, u0 = 0, u1 = w.L) {
    if (!detail) { w.box(p, u0, u1, z0, z1, 0, d * 0.7); return }
    const m = z0 + (z1 - z0) * 0.55
    face(p, [w.at(u0, z0), w.at(u1, z0), w.at(u1, m, d), w.at(u0, m, d)], [w.n[0], w.n[1], -1])
    w.rect(p, u0, u1, m, z1 - 0.06, d)
    face(p, [w.at(u0, z1 - 0.06, d), w.at(u1, z1 - 0.06, d), w.at(u1, z1, 0), w.at(u0, z1, 0)], [0, 0, 1])
    for (const [u, s] of [[u0, -1], [u1, 1]]) face(p, [w.at(u, z0), w.at(u, m, d), w.at(u, z1 - 0.06, d), w.at(u, z1)], [w.t[0] * s, w.t[1] * s, 0])
  }
  /** A window with its dark frame bars: three lights wide with a transom, as on all the old fronts. */
  function pane(w: Wall, u: number, hw: number, z0: number, z1: number, d = 0) {
    w.rect(win, u - hw, u + hw, z0, z1, d + 0.05)
    if (!detail) return
    const b = 0.05, bar = (a: number, c: number, e: number, f: number) => w.rect(glass, a, c, e, f, d + 0.09)
    for (const k of [-0.33, 0.33]) bar(u + k * hw * 2 * 0.95 - b, u + k * hw * 2 * 0.95 + b, z0, z1)
    for (const t of [0.24, 0.76]) bar(u - hw, u + hw, z0 + (z1 - z0) * t - b, z0 + (z1 - z0) * t + b)
  }
  /** A pilaster with its base and Corinthian capital as plain blocks. */
  function pilaster(w: Wall, u: number, hw: number, z0: number, z1: number, d = 0.22) {
    if (!detail) { w.rect(stone, u - hw, u + hw, z0, z1, 0.07); return }
    w.box(stone, u - hw, u + hw, z0, z1 - 0.7, 0, d)
    w.box(stone, u - hw - 0.1, u + hw + 0.1, z0, z0 + 0.35, 0, d + 0.1)
    w.solid(stone, [[u - hw, z1 - 0.75], [u + hw, z1 - 0.75], [u + hw + 0.17, z1], [u - hw - 0.17, z1]], 0, d + 0.12)
  }
  /** A brick panel on a stone wall. */
  const panel = (w: Wall, u0: number, u1: number, z0: number, z1: number, d = detail ? 0.03 : 0.05) => w.rect(brick, Math.min(u0, u1), Math.max(u0, u1), z0, z1, d)
  /**
   * A brick side wall with stone at its front corner (at y), base and head. They
   * meet edge to edge: nothing laid over the brick stands out past the corner.
   */
  function sideWall(w: Wall, y: number, strip: number) {
    const c = w.uy(y), far = c > 1 ? 0 : w.L, e = c > 1 ? c - strip : strip
    w.rect(brick, Math.min(e, far), Math.max(e, far), S - 8.2, CORN - 1.4)
    w.rect(stone, Math.min(c, e), Math.max(c, e), S - 8.2, CORN - 1.4)
    w.rect(stone, 0, w.L, 0, S - 8.2); w.rect(stone, 0, w.L, CORN - 1.4, PAR)
  }
  /** A flat solar field: its corners on the roof, raised by `h` along `out`, with its edges closed. */
  function field(g: V3[], out: V3, h: number) {
    const l = Math.hypot(...out), q = g.map((p) => p.map((v, k) => v + (out[k] / l) * h) as V3), m = [0, 1, 2].map((k) => g.reduce((t, p) => t + p[k], 0) / g.length)
    face(glass, q, out)
    g.forEach((a, i) => { const j = (i + 1) % g.length, b = g[j]; face(glass, [a, b, q[j], q[i]], [0, 1, 2].map((k) => (a[k] + b[k]) / 2 - m[k]) as V3) })
  }
  /** Rusticated blocks up a stone strip: alternate courses stand out. */
  function quoins(w: Wall, u0: number, u1: number, z0: number, z1: number) {
    if (!detail) return
    const n = Math.round((z1 - z0) / 1.15), h = (z1 - z0) / n
    for (let i = 0; i < n; i++) w.box(stone, u0, u1, z0 + i * h + 0.06, z0 + (i + 1) * h - 0.06, 0, 0.09)
  }
  /** The big bands every old wall shares. */
  function courses(w: Wall, top: boolean, e = 0) {
    band(stone, w, S - 0.55, S, 0.42, -e, w.L + e)
    band(stone, w, S - 8.35, S - 7.95, 0.24, -e, w.L + e)
    if (top) { band(stone, w, CORN - 0.6, CORN, 0.85, -e * 2, w.L + e * 2); if (detail) band(stone, w, S + 6.2, S + 6.45, 0.12) }
  }

  // ---------------------------------------------------------------- side pavilions
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -XO : XP, x1 = s < 0 ? -XP : XO
    const F = new Wall([x0, YP], [x1, YP])
    const outer = s < 0 ? new Wall([-XO, YR], [-XO, YP]) : new Wall([XO, YP], [XO, YR])
    const inner = s < 0 ? new Wall([-XP, YP], [-XP, YR]) : new Wall([XP, YR], [XP, YP])
    F.rect(stone, 0, F.L, 0, PAR)
    const c = F.L / 2
    for (const k of [-1, 1]) {
      panel(F, c + k * 4.2, c + k * 7.75, S - 7.7, S - 0.95); panel(F, c + k * 4.2, c + k * 7.75, S + 0.45, S + 6.15)
      panel(F, c + k * 3.4, c + k * 8.1, CORN + 0.25, PAR - 0.22)
      pilaster(F, c + k * 2.75, 0.42, S - 7.9, S - 0.6); pilaster(F, c + k * 2.75, 0.42, S + 0.05, S + 6.2)
      for (const [z0, z1] of [[S - 7.9, S - 0.6], [S, S + 6.2]]) { quoins(F, c + k * 7.8 - (k < 0 ? 1.6 : 0), c + k * 7.8 + (k > 0 ? 1.6 : 0), z0, z1); quoins(F, c + k * 3.75 - 0.42, c + k * 3.75 + 0.42, z0, z1) }
    }
    pane(F, c, 1.5, S - 7.2, S - 1.75)
    if (detail) { F.box(stone, c - 1.95, c + 1.95, S - 1.7, S - 1.3, 0, 0.16); for (const k of [-1, 1]) F.box(stone, c + k * 1.72 - 0.18, c + k * 1.72 + 0.18, S - 7.5, S - 1.7, 0, 0.12) }
    // The carved panel with the royal arms: wreathed oval of patinated bronze under a crown.
    F.rect(pale, c - 1.95, c + 1.95, S + 0.75, S + 6.05, 0.06)
    const oval = (rx: number, rz: number, n: number): XY[] => arc(0, 0, 1, 0, 360, n).slice(0, -1).map(([a, b]) => [c + a * rx, S + 3.7 + b * rz])
    if (detail) {
      F.solid(pale, oval(1.15, 1.45, 12), 0.05, 0.3); F.poly(copper, oval(0.72, 0.98, 12), 0.33)
      F.solid(pale, [[c - 0.55, S + 5.15], [c + 0.55, S + 5.15], [c + 0.75, S + 5.75], [c, S + 5.95], [c - 0.75, S + 5.75]], 0.05, 0.32)
      for (const k of [-1, 1]) {
        F.solid(pale, [[c + k * 0.35, S + 0.95], [c + k * 1.5, S + 1.0], [c + k * 1.7, S + 1.9], [c + k * 0.9, S + 2.25]], 0.05, 0.24)
        F.solid(pale, [[c + k * 1.35, S + 2.3], [c + k * 1.8, S + 2.3], [c + k * 1.65, S + 4.6], [c + k * 1.4, S + 4.6]], 0.05, 0.22)
        F.solid(pale, [[c + k * 1.0, S + 5.0], [c + k * 1.75, S + 4.9], [c + k * 1.7, S + 5.85], [c + k * 1.1, S + 5.7]], 0.05, 0.2)
        F.box(stone, c + k * 2.08 - 0.1, c + k * 2.08 + 0.1, S + 0.6, S + 6.2, 0, 0.16)
      }
    } else F.poly(copper, oval(0.8, 1.1, 12), 0.12)
    courses(F, true, 0.42)
    if (detail) for (let u = 3; u < F.L - 1; u += 3.2) F.rect(win, u - 0.5, u + 0.5, S - 9.55, S - 8.95, 0.05)

    // The outer sides: brick, the west one with three pilastered bays, the east one with plain framed windows.
    sideWall(outer, YP, 1.5)
    if (detail) panel(outer, 1, outer.L - 1, CORN + 0.25, PAR - 0.22)
    const corner = outer.uy(YP), dir = corner > 1 ? -1 : 1
    outer.rect(stone, dir < 0 ? 0 : 1.5, dir < 0 ? corner - 1.5 : outer.L, S - 1.25, S - 0.5, 0.05)
    for (const [z0, z1] of [[S - 7.9, S - 0.6], [S, S + 6.2]]) {
      quoins(outer, Math.min(corner, corner + dir * 1.5), Math.max(corner, corner + dir * 1.5), z0, z1)
    }
    for (const [i, y] of (s < 0 ? [-32.0, -25.1, -17.4, -9.7] : [-30.5, -24.1, -17.7, -11.3]).entries()) {
      const u = outer.uy(y) + (i === 0 && s < 0 ? dir * 0.45 : 0)
      if (i && s < 0) { outer.rect(stone, u - 2.3, u + 2.3, S, S + 6.2, 0.05); for (const k of [-1, 1]) pilaster(outer, u + k * 2.05, 0.36, S + 0.05, S + 6.2, 0.18) }
      const fr = (hw: number, z0: number, z1: number) => { if (detail) outer.box(stone, u - hw - 0.3, u + hw + 0.3, z0 - 0.3, z1 + 0.35, 0, 0.12); else outer.rect(stone, u - hw - 0.3, u + hw + 0.3, z0 - 0.25, z1 + 0.3, 0.05); pane(outer, u, hw, z0, z1, detail ? 0.12 : 0.05) }
      fr(1.2, S + 0.7, S + 5.4)
      fr(1.05, S - 7.6, S - 4.5)
      if (detail) outer.box(stone, u - 1.6, u + 1.6, S - 4.15, S - 3.9, 0, 0.28)
      fr(0.95, S - 3.3, S - 1.9)
    }
    courses(outer, true)
    // The inner side stands over the wing and shows only at its front end.
    sideWall(inner, YP, 1.5)
    if (detail) panel(inner, 1, inner.L - 1, CORN + 0.25, PAR - 0.22)
    courses(inner, true)

    // Hipped copper roof with its eaves cresting, corner acroteria and grey solar panels.
    const E = PAR + 0.2, o = 0.12, R = S + 13.1, xm = (x0 + x1) / 2, ys = -23.5, yn = -11, YN = -2.5
    const A: V3 = [x0 - o, YP - o, E], B: V3 = [x1 + o, YP - o, E], C: V3 = [x1 + o, YN, E], D: V3 = [x0 - o, YN, E], P: V3 = [xm, ys, R], Q: V3 = [xm, yn, R]
    face(copper, [A, B, P], [0, -1, 1]); face(copper, [B, C, Q, P], [1, 0, 1]); face(copper, [C, D, Q], [0, 1, 1]); face(copper, [D, A, P, Q], [-1, 0, 1])
    for (const w of [new Wall([A[0], A[1]], [B[0], B[1]]), new Wall([B[0], B[1]], [B[0], YR]), new Wall([A[0], YR], [A[0], A[1]])]) w.rect(copper, 0, w.L, PAR - 0.05, E)
    face(copper, [[x0 - o, YN, E], [x1 + o, YN, E], [x1 + o, YR, E], [x0 - o, YR, E]], [0, 0, 1])
    { const e = s < 0 ? [-70.6, x0 - o] : [x1 + o, 70.6]; new Wall([e[0], YR], [e[1], YR]).rect(copper, 0, Math.abs(e[0] - e[1]), PAR, E) } // its north edge past the glazed street
    /** A solar field on a hip slope: a quad inset between two heights, raised a little. */
    const pv = (e0: V3, e1: V3, r0: V3, r1: V3, out: V3, t0: number, t1: number, a: number, b: number) => {
      const at = (u: number, t: number) => [0, 1, 2].map((k) => (e0[k] * (1 - u) + e1[k] * u) * (1 - t) + (r0[k] * (1 - u) + r1[k] * u) * t) as V3
      field([at(a, t0), at(b, t0), at(b, t1), at(a, t1)], out, 0.3)
    }
    if (s < 0) { pv(A, B, P, P, [0, -4.5, 7.4], 0.17, 0.72, 0.02, 0.98); pv(D, A, Q, P, [-4.5, 0, 9.5], 0.17, 0.72, 0.03, 0.98); pv(B, C, P, Q, [4.5, 0, 9.5], 0.17, 0.72, 0.02, 0.97) }
    else pv(D, A, Q, P, [-4.5, 0, 9.5], 0.2, 0.75, 0.12, 0.7)
    for (const x of [x0, x1]) {
      const h = 1.0, d = x === x0 ? 1 : -1
      { face(copper, [[x, YP - 0.1, E], [x + d * 0.8, YP - 0.1, E], [x + d * 0.35, YP - 0.1, E + h * 0.6], [x, YP - 0.1, E + h]], [0, -1, 0]); face(copper, [[x, YP - 0.1, E], [x, YP + 0.7, E], [x, YP + 0.25, E + h * 0.6], [x, YP - 0.1, E + h]], [-d, 0, 0]); face(copper, [[x + d * 0.8, YP - 0.1, E], [x, YP + 0.7, E], [x, YP - 0.1, E + h]], [d, 1, 0.5]) }
    }
    if (detail) for (let u = 1.4; u < F.L - 1; u += 1.35) F.box(copper, u - 0.16, u + 0.16, E, E + 0.24, -0.05, 0.12)
  }

  // ---------------------------------------------------------------- the wings
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -XP : XC, x1 = s < 0 ? -XC : XP
    const w = new Wall([x0, YW], [x1, YW])
    w.rect(stone, 0, w.L, 0, EAVE)
    const st = w.L / 6
    for (let i = 0; i < 6; i++) {
      const u = (i + 0.5) * st
      pane(w, u, 1.08, S - 7.3, S - 2.35, detail ? 0 : 0.05)
      if (!detail) w.rect(pale, u - 1.3, u + 1.3, S - 7.5, S - 2.12, 0.05)
      if (detail) { w.box(stone, u - 1.4, u + 1.4, S - 2.3, S - 2.0, 0, 0.14); for (const k of [-1, 1]) w.box(stone, u + k * 1.24 - 0.14, u + k * 1.24 + 0.14, S - 7.5, S - 2.3, 0, 0.1) }
      for (const k of [-1, 1]) pilaster(w, u + k * 2.02, 0.4, S - 7.9, S - 1.95)
      if (i) panel(w, u - st / 2 - 0.46, u - st / 2 + 0.46, S - 7.7, S - 2.0)
      if (detail) w.rect(win, u - 0.45, u + 0.45, S - 9.55, S - 8.95, 0.05)
    }
    courses(w, false)
    if (detail) band(stone, w, S - 1.95, S - 1.7, 0.2)
    // The carved frieze, with its portrait medallions.
    w.rect(pale, 0.5, w.L - 0.5, S + 1.65, S + 3.35, 0.05)
    if (detail) {
      for (const z of [S + 1.45, S + 3.35]) w.box(stone, 0.3, w.L - 0.3, z, z + 0.2, 0, 0.16)
      for (let i = 0; i < 6; i++) { const u = (i + 0.5) * st; w.solid(pale, arc(u, S + 2.5, 0.72, 0, 360, 12).slice(0, -1), 0.05, 0.22); w.poly(stone, arc(u, S + 2.5, 0.5, 0, 360, 10).slice(0, -1), 0.26)
        w.solid(pale, [[u - 0.2, S + 2.15], [u + 0.2, S + 2.15], [u + 0.24, S + 2.7], [u, S + 2.92], [u - 0.24, S + 2.7]], 0.26, 0.36)
        // Scrolls either side, as low blocks.
        for (const k of [-1, 1]) for (const [a, z, r] of [[1.35, 2.35, 0.42], [2.2, 2.65, 0.38]] as [number, number, number][]) w.solid(pale, arc(u + k * a, S + z, r, 0, 360, 6).slice(0, -1), 0.05, 0.14)
      }
    }
    band(stone, w, EAVE - 0.65, EAVE, 0.5)
    // Copper front slope behind a crested eave, three solar fields, and a flat roof behind.
    const y0 = YW - 0.5, y1 = -23.4, zr = S + 7.0, z0 = EAVE + 0.2
    w.rect(copper, 0, w.L, EAVE, z0, 0.5); face(copper, [w.at(0, z0, 0.5), w.at(w.L, z0, 0.5), [x1, y1, zr], [x0, y1, zr]], [0, -1, 1.5])
    face(pale, [[x0, y1, zr], [x1, y1, zr], [x1, YR, zr], [x0, YR, zr]], [0, 0, 1])
    for (let i = 0; i < 3; i++) {
      const a = x0 + 1.2 + i * 11.55, b = a + 9.9, h = 0.4, za = z0 + (zr - z0) * 0.22 + h, ya = y0 + (y1 - y0) * 0.22, zb = zr + h
      face(glass, [[a, ya, za], [b, ya, za], [b, y1, zb], [a, y1, zb]], [0, -1, 2])
      face(glass, [[a, ya, za], [b, ya, za], [b, ya, za - h], [a, ya, za - h]], [0, -1, 0])
      for (const [x, q] of [[a, -1], [b, 1]]) face(glass, [[x, ya, za], [x, y1, zb], [x, y1, zb - h], [x, ya, za - h]], [q, 0, 0])
      face(glass, [[a, y1, zb], [b, y1, zb], [b, y1, zb - h], [a, y1, zb - h]], [0, 1, 0])
    }
    if (detail) for (let u = 0.6; u < w.L; u += 1.3) w.box(copper, u - 0.17, u + 0.17, z0, z0 + 0.28, 0.3, 0.5)
  }

  // ---------------------------------------------------------------- the entrance block
  {
    const n = detail ? 14 : 10
    // Flanks and the brick strips beside the porch.
    const L = new Wall([-XC, YR], [-XC, YC]), Rr = new Wall([XC, YC], [XC, YR])
    for (const w of [L, Rr]) {
      sideWall(w, YC, 1.3)
      const c = w.uy(YC), d = c > 1 ? -1 : 1
      quoins(w, Math.min(c, c + d * 1.3), Math.max(c, c + d * 1.3), S - 7.9, S - 0.6); quoins(w, Math.min(c, c + d * 1.3), Math.max(c, c + d * 1.3), S, S + 6.2)
      courses(w, true)
    }
    for (const k of [-1, 1]) {
      const a = Math.min(k * 12.9, k * XC), b = Math.max(k * 12.9, k * XC), q = new Wall([a, YC], [b, YC])
      q.rect(stone, 0, q.L, 0, PAR)
      const t = k < 0 ? 1.35 : 0.35
      panel(q, t, t + 3.2, S - 7.7, S - 0.95); panel(q, t, t + 3.2, S + 0.45, S + 6.1)
      for (const [z0, z1] of [[S - 7.9, S - 0.6], [S, S + 6.2]]) quoins(q, k < 0 ? 0 : q.L - 1.3, k < 0 ? 1.3 : q.L, z0, z1)
      courses(q, true)
      face(stone, [[k * 12.9, YC, 0], [k * 12.9, YM, 0], [k * 12.9, YM, PAR], [k * 12.9, YC, PAR]], [k, 0, 0])
    }
    // The columned middle: upper wall pierced by the great arch.
    const m = new Wall([-12.9, YM], [12.9, YM]), mu = (x: number) => x + 12.9
    const ri = 3.95, sp = S + 1.1, top = S + 6.1
    for (const k of [-1, 1]) m.rect(stone, Math.min(mu(k * ri), mu(k * 12.9)), Math.max(mu(k * ri), mu(k * 12.9)), S - 1.35, top)
    const A = arc(mu(0), sp, ri, 0, 180, n)
    for (let i = 0; i < n; i++) m.poly(stone, [A[i], [A[i][0], top], [A[i + 1][0], top], A[i + 1]])
    m.rect(stone, 0, m.L, top, CORN)
    // Archivolt with its keystone.
    const O = arc(mu(0), sp, ri + 0.85, 0, 180, n)
    for (let i = 0; i < n; i++) {
      m.poly(pale, [A[i], O[i], O[i + 1], A[i + 1]], 0.1)
      if (detail) face(pale, [m.at(...O[i], 0), m.at(...O[i + 1], 0), m.at(...O[i + 1], 0.1), m.at(...O[i], 0.1)], [O[i][0] - mu(0), 0, O[i][1] - sp])
    }
    for (const k of [-1, 1]) m.rect(pale, Math.min(mu(k * ri), mu(k * (ri + 0.85))), Math.max(mu(k * ri), mu(k * (ri + 0.85))), S, sp, 0.1)
    if (detail) { m.solid(pale, [[mu(-0.35), S + 5.0], [mu(0.35), S + 5.0], [mu(0.5), S + 6.1], [mu(-0.5), S + 6.1]], 0, 0.35)
      for (const k of [-1, 1]) m.solid(pale, [[mu(k * 2.6), S + 5.75], [mu(k * 4.95), S + 5.75], [mu(k * 4.95), S + 3.1], [mu(k * 4.55), S + 3.5]], 0, 0.07) }
    // The exedra: a half-round niche with a half dome, stone inside.
    const yc = YM + 1.0, rn = ri, N = n, at = (i: number, j: number): V3 => {
      const a = (i / N) * Math.PI, e = (j / (N / 2)) * (Math.PI / 2)
      return [rn * Math.cos(a) * Math.cos(e), yc + rn * 1.05 * Math.sin(a) * Math.cos(e), sp + rn * Math.sin(e)]
    }
    const inn = (p: V3): V3 => [-p[0], yc - p[1], sp - p[2]]
    for (let i = 0; i < N; i++) {
      const p = at(i, 0), q = at(i + 1, 0)
      face(stone, [[p[0], p[1], S - 9.4], [q[0], q[1], S - 9.4], q, p], [-(p[0] + q[0]), 2 * yc - p[1] - q[1], 0])
      for (let j = 0; j < N / 2; j++) { const c = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]; face(stone, c, inn(c[0])) }
    }
    for (let i = 0; i < n; i++) face(stone, [m.at(...A[i], 0), m.at(...A[i + 1], 0), m.at(...A[i + 1], -1.0), m.at(...A[i], -1.0)], [mu(0) - A[i][0], 0, sp - A[i][1] - 0.01])
    for (const k of [-1, 1]) face(stone, [[k * ri, YM, S - 9.4], [k * ri, yc, S - 9.4], [k * ri, yc, sp], [k * ri, YM, sp]], [-k, 0, 0])
    // Porch bays behind the columns, open under the entablature.
    const YB = YM + 5.2, fl = S - 9.4
    for (const k of [-1, 1]) {
      const a = Math.min(k * 5.1, k * 12.0), b = Math.max(k * 5.1, k * 12.0), bw = new Wall([a, YB], [b, YB])
      bw.rect(stone, 0, bw.L, fl, S - 1.35)
      const u = bw.ux(k * 8.1); bw.rect(win, u - 0.75, u + 0.75, fl + 0.7, S - 3.8, 0.05)
      face(stone, [[a, YM, S - 1.35], [b, YM, S - 1.35], [b, YB, S - 1.35], [a, YB, S - 1.35]], [0, 0, -1])
      face(stone, [[k * 12.0, YM, fl], [k * 12.0, YB, fl], [k * 12.0, YB, S - 1.35], [k * 12.0, YM, S - 1.35]], [-k, 0, 0])
      face(stone, [[k * 5.1, YM, fl], [k * 5.1, YB, fl], [k * 5.1, YB, S - 1.35], [k * 5.1, YM, S - 1.35]], [k, 0, 0])
      m.rect(stone, Math.min(mu(k * 12), mu(k * 12.9)), Math.max(mu(k * 12), mu(k * 12.9)), 0, S - 1.35)
      m.rect(stone, Math.min(mu(k * ri), mu(k * 5.1)), Math.max(mu(k * ri), mu(k * 5.1)), fl, S - 1.35)
      // Column pairs in red granite on tall stone pedestals.
      for (const [x, y] of [[k * 12.05, YM - 0.55], [k * 5.75, YM - 0.55], [k * 10.9, YM + 1.6], [k * 6.9, YM + 0.6]]) {
        const zp = S - 7.95
        prism(stone, rectRing(x - 0.62, y - 0.62, x + 0.62, y + 0.62), fl - 0.6, zp)
        if (detail) { profile(stone, rectRing(x - 0.62, y - 0.62, x + 0.62, y + 0.62), [[zp - 0.35, 0], [zp - 0.25, 0.12], [zp, 0.12]], true); turned(stone, x, y, [[zp, 0.62], [zp + 0.2, 0.62], [zp + 0.35, 0.48]], 12) }
        turned(brick, x, y, [[zp, 0.46], [S - 2.2, 0.39]], detail ? 12 : 8, true)
        if (detail) turned(pale, x, y, [[S - 2.2, 0.4], [S - 2.05, 0.46], [S - 1.55, 0.66], [S - 1.35, 0.7]], 8)
        else turned(pale, x, y, [[S - 2.2, 0.42], [S - 1.35, 0.68]], 4)
        pale.cap(up(ngon(x, y, detail ? 0.7 : 0.68, detail ? 8 : 4), S - 1.35), true)
      }
      // Pilaster strips, roundel in a brick field.
      for (const x of [k * 12.1, k * 5.5]) { m.rect(pale, mu(x) - 0.4, mu(x) + 0.4, S + 0.1, S + 6.0, 0.08); if (detail) { m.box(pale, mu(x) - 0.4, mu(x) + 0.4, S, S + 6.05, 0, 0.3); m.box(pale, mu(x) - 0.5, mu(x) + 0.5, S + 5.75, S + 6.1, 0, 0.42); band(stone, m, S - 1.35, S, 0.75, mu(x) - 0.95, mu(x) + 0.95) } }
      panel(m, mu(k * 8.8) - 1.75, mu(k * 8.8) + 1.75, S + 1.7, S + 5.5)
      if (detail) for (const [a0, a1, z0, z1] of [[-2.15, 2.15, 1.3, 1.6], [-2.15, 2.15, 5.6, 5.9], [-2.15, -1.85, 1.6, 5.6], [1.85, 2.15, 1.6, 5.6]]) m.box(stone, mu(k * 8.8) + a0, mu(k * 8.8) + a1, S + z0, S + z1, 0, 0.14)
      m.poly(pale, arc(mu(k * 8.8), S + 3.6, 1.4, 0, 360, detail ? 16 : 12).slice(0, -1), 0.1)
      if (detail) {
        m.solid(pale, arc(mu(k * 8.8), S + 3.6, 1.42, 0, 360, 16).slice(0, -1), 0, 0.2); m.poly(stone, arc(mu(k * 8.8), S + 3.6, 1.12, 0, 360, 16).slice(0, -1), 0.23)
        // Its figure group: one seated and one standing figure, leaning together.
        const o = mu(k * 8.8), fig = (pts: XY[], hx: number, hz: number) => { m.solid(pale, pts.map(([a, z]) => [o + k * a, S + z] as XY), 0.23, 0.42); m.solid(pale, arc(o + k * hx, S + hz, 0.15, 0, 360, 6).slice(0, -1), 0.23, 0.44) }
        fig([[-0.75, 2.85], [-0.1, 2.85], [0.0, 3.35], [-0.35, 3.55], [-0.5, 4.05], [-0.75, 4.0]], -0.6, 4.2)
        fig([[0.25, 2.8], [0.65, 2.85], [0.7, 3.7], [0.45, 4.15], [0.15, 4.0], [0.3, 3.5]], 0.42, 4.33)
      }
    }
    band(stone, m, S - 0.55, S, 0.5, 0, mu(-ri - 0.3)); band(stone, m, S - 0.55, S, 0.5, mu(ri + 0.3), m.L)
    // The doors: a red granite frame, bronze-grey leaves with a tall light over them.
    {
      const y = yc + rn * 1.05 - 0.55, w = new Wall([-2.2, y], [2.2, y])
      w.box(brick, 0.25, 4.15, fl, S - 2.0, -0.6, 0); w.rect(win, 0.95, 3.45, S - 5.4, S - 2.75, 0.05); w.rect(glass, 0.95, 3.45, S - 7.9, S - 5.4, 0.05)
      if (detail) { w.rect(stone, 2.15, 2.25, S - 7.9, S - 5.4, 0.08); w.rect(stone, 0.95, 3.45, S - 5.5, S - 5.35, 0.08)
        // The shell of the half dome's lunette.
        w.poly(pale, arc(2.2, S + 0.35, 2.45, 0, 180, 12), 0.12); w.poly(stone, arc(2.2, S + 1.1, 0.42, 0, 360, 10).slice(0, -1), 0.17) }
      for (let i = 0; i < (detail ? 5 : 2); i++) { const k = detail ? 5 : 2, z = (1.5 * (k - i)) / k; prism(stone, rectRing(-2.6, y - 0.5 - (i + 1) * (2 / k), 2.6, y + 0.4), fl, fl + z) }
    }
    // Porch floor and the great steps with their cheek blocks.
    prism(stone, rectRing(-12.9, YM - 1.3, 12.9, YB), 0, fl)
    {
      const k = detail ? 10 : 6, run = 4.3, foot = S - 11.7
      for (let i = 0; i < k; i++) { const y0 = YM - 1.3 - ((i + 1) * run) / k, z = fl - (i * (fl - foot)) / k; prism(stone, rectRing(-13.6, y0, 13.6, y0 + run / k), 0, z) }
      for (const s of [-1, 1]) prism(stone, rectRing(s * 14.4 - 0.8, YM - 4.6, s * 14.4 + 0.8, YC + 0.1), 0, fl + 0.05)
    }
    // Cornice, attic with its four posts and stone urns.
    if (detail) { band(stone, m, CORN - 0.6, CORN, 1.0, -0.5, m.L + 0.5); for (let u = 0.3; u < m.L; u += 0.95) m.box(stone, u, u + 0.4, CORN - 0.95, CORN - 0.6, 0, 0.55); band(stone, m, S + 6.1, S + 6.4, 0.22) } else m.box(stone, -0.4, m.L + 0.4, CORN - 0.6, CORN, 0, 0.7)
    const AT = S + 10.4
    prism(stone, rectRing(-12.9, YM, 12.9, YM + 0.8), CORN, AT)
    for (const x of [-12.5, -5.55, 5.55, 12.5]) {
      prism(stone, rectRing(x - 0.42, YM - 0.22, x + 0.42, YM + 0.62), CORN, AT + 0.15)
      turned(pale, x, YM + 0.2, detail ? [[AT + 0.15, 0.3], [AT + 0.3, 0.14], [AT + 0.55, 0.36], [AT + 0.85, 0.38], [AT + 1.35, 0.02]] : [[AT + 0.15, 0.2], [AT + 0.7, 0.42], [AT + 1.35, 0.02]], detail ? 10 : 5, true)
    }
    for (const [a, b] of [[-12.0, -6.05], [-5.05, 5.05], [6.05, 12.0]]) { m.box(stone, mu(a), mu(b), CORN + 0.35, CORN + 0.6, 0, 0.12); m.box(stone, mu(a), mu(b), AT - 0.4, AT - 0.1, 0, 0.12) }
    // Lower roofs behind the parapets, then the drum and hipped copper roof.
    face(copper, [[-XC, YC, PAR], [XC, YC, PAR], [XC, YR, PAR], [-XC, YR, PAR]], [0, 0, 1])
    prism(stone, rectRing(-12.9, YM + 0.8, 12.9, 0.1), PAR - 0.1, AT, null)
    const e = 0.35, Rz = S + 15.5, a: V3 = [-12.9 - e, YM + 0.4, AT], b: V3 = [12.9 + e, YM + 0.4, AT], c: V3 = [12.9 + e, 0.4, AT], d: V3 = [-12.9 - e, 0.4, AT], p: V3 = [0, -16.5, Rz], q: V3 = [0, -6.5, Rz]
    face(copper, [a, b, p], [0, -1, 2]); face(copper, [b, c, q, p], [1, 0, 1]); face(copper, [c, d, q], [0, 1, 1]); face(copper, [d, a, p, q], [-1, 0, 1])
    // Grey fields on the west and south slopes.
    const W = (y: number, t: number): V3 => [a[0] * (1 - t), y, AT + (Rz - AT) * t]
    field([W(-20.5, 0.28), W(-6.5, 0.28), W(-7, 0.78), W(-17.5, 0.78)], [-(Rz - AT), 0, -a[0]], 0.3) 
    const Sf = (x: number, t: number): V3 => [x, a[1] + (p[1] - a[1]) * t, AT + (Rz - AT) * t]
    if (detail) field([Sf(6.2, 0.18), Sf(8.8, 0.18), Sf(6.2, 0.42), Sf(4.2, 0.42)], [0, -(Rz - AT), p[1] - a[1]], 0.25)
    // The plant room behind, and the flagpole.
    prism(pale, rectRing(-9, 0.5, 5, YR), PAR, S + 12.3); turned(pale, -1.2, -9.5, [[S + 14, 0.14], [S + 22.5, detail ? 0.08 : 0.12]], 6)
    if (detail) prism(brick, rectRing(-8.6, 1.2, -7.4, 2.4), S + 12.3, S + 14.0)
  }

  // ---------------------------------------------------------------- the glazed street
  const YE = 12.2, ZH = S + 11.0, ZL = S + 9.0, XS = 70.6, T = 25.3 // T: the extension's roof
  {
    // Old rear wall up to the glass, then the glazed upstand and the sloping roof.
    const back = new Wall([-XS, YR], [XS, YR])
    back.rect(stone, 0, back.L, S + 6.5, PAR)
    for (const [a, b] of [[XO, XS], [-XS, -XO]]) new Wall([a, YR], [b, YR]).rect(stone, 0, a - b, 0, PAR) // the pavilions' rear past the glass
    face(glass, [[-XS, YR, PAR], [XS, YR, PAR], [XS, YR, ZH], [-XS, YR, ZH]], [0, -1, 0])
    face(glass, [[-XS, YR, ZH], [XS, YR, ZH], [XS, YE, ZL], [-XS, YE, ZL]], [0, 1, 4])
    const nb = detail ? 30 : 20
    for (let i = 0; i <= nb; i++) {
      const x = -XS + (2 * XS * i) / nb, h = detail ? 0.1 : 0.14, r = 0.14
      face(pale, [[x - h, YR, ZH + r], [x + h, YR, ZH + r], [x + h, YE, ZL + r], [x - h, YE, ZL + r]], [0, 1, 4])
      if (detail) for (const s of [-1, 1]) face(pale, [[x + s * h, YR, ZH], [x + s * h, YE, ZL], [x + s * h, YE, ZL + r], [x + s * h, YR, ZH + r]], [s, 0, 0])
      back.rect(pale, back.ux(x) - h, back.ux(x) + h, S + 8.9, ZH, 0.08)
    }
    if (detail) for (const t of [0.25, 0.5, 0.75]) { const y = YR + (YE - YR) * t, z = ZH + (ZL - ZH) * t; face(pale, [[-XS, y - 0.08, z + 0.09], [XS, y - 0.08, z + 0.05], [XS, y + 0.08, z + 0.05], [-XS, y + 0.08, z + 0.05]], [0, 0, 1]) }
    back.box(pale, 0, back.L, ZH - 0.05, ZH + 0.2, -0.15, 0.12)
    const street = new Wall([XS, YR], [-XS, YR]); street.rect(pale, 0, street.L, ZH - 0.05, ZH + 0.2, 0.15) // its north side
    // The curb that carries the glass over the extension's flat roof.
    new Wall([XS, YE], [-XS, YE]).rect(pale, 0, 2 * XS, T, ZL)
    for (const s of [-1, 1]) {
      const e = s < 0 ? new Wall([-XS, YE], [-XS, YR]) : new Wall([XS, YR], [XS, YE])
      const zt = (u: number) => (s < 0 ? ZL + ((ZH - ZL) * u) / e.L : ZH + ((ZL - ZH) * u) / e.L)
      e.poly(glass, [[0, 0], [e.L, 0], [e.L, zt(e.L)], [0, zt(0)]])
      const k = detail ? 6 : 3
      for (let i = 0; i <= k; i++) { const u = 0.12 + ((e.L - 0.24) * i) / k; e.rect(pale, u - 0.09, u + 0.09, 0, zt(u) - 0.05, 0.08) }
      for (const z of detail ? [7.5, 10.7, 13.9, 17.1, 20.3, 23.5] : [7.5, 15.5, 23.5]) e.rect(pale, 0, e.L, z - 0.09, z + 0.09, 0.08)
    }
  }

  // ---------------------------------------------------------------- the 1998 extension
  {
    const U = 15.2
    const nc = detail ? 10 : 7
    // The prow: a 4 m wide end face and a curved flank running back to the west wall.
    const cv: XY[] = Array.from({ length: nc + 1 }, (_, i) => { const t = i / nc, a = (1 - t) ** 2, b = 2 * t * (1 - t), c = t * t; return [a * -83.3 + b * -77.0 + c * -71.4, a * 26.9 + b * 24.2 + c * 23.3] })
    const N0: XY = [-83.3, 31.05], NB: XY = [-24.3, 31.2], NC: XY = [-23.5, 38.5], NE: XY = [91.5, 22.5]
    const along = (x: number): number => NC[1] + ((x - NC[0]) * (NE[1] - NC[1])) / (NE[0] - NC[0])
    const XE = 62, G1: XY = [XE, along(XE) - 4.2]
    const ring: [XY, XY, number][] = [[N0, cv[0], 0]]
    for (let i = 0; i < nc; i++) ring.push([cv[i], cv[i + 1], 0])
    // The wing's west wall returns to the glass, which is set back from it as from the old wall (OSM).
    ring.push([cv[nc], [-71.4, YE], 0], [[-71.4, YE], [-70.6, YE], 0], [[70.6, YE], [80.4, YE], 0], [[80.4, YE], [80.5, 18.4], 0], [[80.5, 18.4], [91.4, 18.5], 0], [[91.4, 18.5], NE, 0], [NE, [XE, along(XE)], 0], [[XE, along(XE)], NC, U], [NC, NB, U], [NB, N0, 0])
    for (const [a, b, z0] of ring) {
      const w = new Wall(a, b)
      w.rect(pale, 0, w.L, z0, T)
      if (detail) { w.box(pale, 0, w.L, T - 0.05, T + 0.14, -0.4, 0.05); new Wall(b, a).rect(pale, 0, w.L, T, T + 0.14, 0.4) } // coping, with its inner side
    }
    // Flat roof in convex pieces, and the soffit over the colonnade.
    face(pale, up([...cv, [-71.4, 31.1], N0], T), [0, 0, 1])
    face(pale, up([[-71.4, YE], [-24.3, YE], NB, [-71.4, 31.1]], T), [0, 0, 1])
    face(pale, up([[-24.3, YE], [80.4, YE], [80.5, 18.4], [80.5, along(80.5)], NC, NB], T), [0, 0, 1])
    face(pale, up([[80.5, 18.4], [91.4, 18.5], NE, [80.5, along(80.5)]], T), [0, 0, 1])
    face(pale, up([NB, G1, [XE, along(XE)], NC], U), [0, 0, -1])
    // Glass monitor over the end gallery (seen over the west wall from the Round Tower).
    prism(glass, rectRing(-70, 14, -58, 21), T, T + 1.5)
    if (detail) for (let x = -70; x < -58.1; x += 2) for (const y of [14, 21]) prism(pale, rectRing(x + 0.12, y - 0.06, x + 0.28, y + 0.06), T, T + 1.55)
    // The glass wall behind the colonnade, with its mullions and transoms, and the solid end.
    const g = new Wall(G1, NB)
    g.rect(win, 0, g.L, 2.8, U); g.rect(pale, 0, g.L, 0, 2.8)
    new Wall([XE, along(XE)], G1).rect(pale, 0, 4.2, 0, U)
    const lines = (w: Wall, u0: number, u1: number, z0: number, z1: number, step: number, zs: number[], d = 0.08) => {
      const k = Math.max(1, Math.round((u1 - u0) / step)), h = detail ? 0.08 : 0.14
      for (let i = detail ? 0 : 1; i <= (detail ? k : k - 1); i++) { const u = u0 + ((u1 - u0) * i) / k; w.rect(glass, u - h, u + h, z0, z1, d) }
      for (const z of zs) w.rect(glass, u0, u1, z - h, z + h, d)
    }
    lines(g, 0, g.L, 2.8, U, detail ? 2.75 : 11, detail ? [5.8, 8.9, 12.0] : [8.9])
    for (let i = 0, x = -22.9; x < XE; i++, x += 11.2) {
      const c = i ? x : -22.95
      const q: XY[] = [[c - 0.55, along(c - 0.55) - 1.65], [c + 0.55, along(c + 0.55) - 1.65], [c + 0.55, along(c + 0.55) - 0.02], [c - 0.55, along(c - 0.55) - 0.02]]
      prism(pale, q, 0, U, null)
    }
    // North face of the western part.
    const n = new Wall(NB, N0), nu = (x: number) => n.ux(x)
    const lit = (x0: number, x1: number, z0: number, z1: number, step: number, zs: number[]) => {
      const a = nu(x1), b = nu(x0)
      n.rect(win, a, b, z0, z1, 0.05); lines(n, a, b, z0, z1, step, detail ? zs : [], 0.1)
    }
    lit(-46.5, -24.6, 2.8, U - 0.3, detail ? 2.75 : 11, [5.8, 8.9, 12.0])
    lit(-78.9, -73.6, 12.2, 22.3, 2.7, [15.5, 19])
    lit(-49.2, -45.6, 18.3, 22.4, 1.8, [20.3])
    n.rect(win, nu(-51.6), nu(-52.8), 18.4, 22.9, 0.05)
    n.rect(glass, nu(-59), nu(-79.8), 8.6, 9.2, 0.05); n.rect(glass, nu(-48.5), nu(-62), 7.3, 7.9, 0.05)
    n.rect(glass, nu(-67.5), nu(-79.3), 1.9, 6.6, 0.05)
    // West wall: gallery window, and the dark service bay under it running round into the curve.
    const w = new Wall(cv[nc], [-71.4, YE])
    w.rect(win, 0.35, 2.55, 15.5, 22.5, 0.05); if (detail) { w.rect(pale, 1.85, 1.95, 15.5, 22.5, 0.09); for (const z of [16.5, 20.5]) w.rect(pale, 0.35, 2.55, z - 0.05, z + 0.05, 0.09) }
    w.rect(glass, 0, 5.7, 2.4, 6.9, 0.05); w.rect(win, 5.75, 8.5, 2.4, 6.9, 0.05)
    if (detail) { for (const u of [6.65, 7.6]) w.rect(pale, u - 0.05, u + 0.05, 2.4, 6.9, 0.09); for (const z of [3.5, 4.65, 5.8]) w.rect(pale, 5.75, 8.5, z - 0.05, z + 0.05, 0.09) }
    { const k = nc - Math.round(nc * 0.3); for (let i = k; i < nc; i++) { const q = new Wall(cv[i], cv[i + 1]); q.rect(glass, 0, q.L, 2.4, 6.9, 0.05) } }
    // The box over the colonnade looks west through a corner window.
    const bw = new Wall(NC, NB)
    const bu = bw.uy(35.35); bw.rect(win, bu, bw.L - 0.05, 16.7, 23.1, 0.05)
    if (detail) { bw.rect(pale, bu + 1.55, bu + 1.65, 16.7, 23.1, 0.09); bw.rect(pale, bu, bw.L - 0.05, 21.3, 21.4, 0.09); bw.rect(pale, bu, bw.L - 0.05, 17.6, 17.7, 0.09) }
  }

  return [
    { part: brick, material: finish('smk-brick', 0xd09468) },
    { part: stone, material: finish('smk-stone', 0xd0c4b0) },
    { part: copper, material: finish('smk-copper', 0x93c4a9) },
    { part: pale, material: finish('smk-pale-stone', 0xe1dfd9) },
    { part: glass, material: { ...PALETTE.glass, color: 0x7f8c94 } },
    { part: win, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  const extras = { title: 'Statens Museum for Kunst' }
  ship('Statens Museum for Kunst', 'copenhagen-smk', build(false), extras, 6500, 250_000)
  ship('Statens Museum for Kunst (detail)', 'copenhagen-smk.detail', build(true), extras, 40_000, 1_500_000)
}
