/**
 * Perkins, Bostock and Rubenstein Libraries, Duke University West Campus,
 * Durham, North Carolina — original procedural geometry, CC0-1.0, no textures.
 * bun generators/dur-perkins-library.ts writes both levels, with the kit in
 * dur-allen-building.ts.
 *
 * One building above ground, of five parts: the Rubenstein Library (the
 * General Library, 1930, extended 1948, rebuilt inside 2015) with its tower on
 * the main quad; the Languages Building (1930), which stands wall to wall with
 * the lobby; Perkins (1969); Bostock (2005), joined to it by a bridge over a
 * walk; and the glass von der Heyden Pavilion (2005) between them. The Gray
 * Building touches the south-west corner but is no part of the library, so it
 * stays the map's own; the links to it stop at OSM's shared wall.
 *
 * Frame: x, y, z up, metres, turned to bearing 29.5; the front on the main
 * quad looks to -y. The origin is 36.002267, -78.938522. Heights in the code
 * are above the ground at the front, 4.7 m over the lowest, to the west
 * (map terrain, z13, the finest there is here). `elevation` is 0.
 *
 * Evidence
 *  - OpenStreetMap (ODbL): ways 391474817, 44055991, 44055992, 44073314 and
 *    44073315. The aerials of every year put the walls about 3 m further west
 *    (-x) than these outlines, and they agree with OSM's chapel beside them,
 *    so the plan here is the aerials'.
 *  - NC OneMap orthophotos of 2010 to the latest ("NC OneMap terms: free and
 *    unrestricted use"), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 *  - Duke University Directory of Buildings and Landscapes, 2017 draft
 *    (https://facilities.duke.edu/sites/default/files/Building-Landscape-Directory-Feb-draft-2017-compressed.pdf):
 *    dates and architects: Office of Horace Trumbauer; Perry, Shaw, Hepburn &
 *    Stewart; Shepley Bulfinch. Julian Abele as the campus's designer:
 *    https://en.wikipedia.org/wiki/Julian_Abele
 *  - Photos by Warren LeMay, 1 September 2019, CC0, Wikimedia Commons
 *    "Perkins Library, West Campus, Duke University, Durham, NC (N).jpg",
 *    https://commons.wikimedia.org/wiki/File:Perkins_Library,_West_Campus,_Duke_University,_Durham,_NC_(N).jpg:
 *      48960665911 the front from the quad; 48960374333 the tower's east side;
 *      48961100512 the arcade; 48960922851 the reading-room wing;
 *      48960747186 the entrance; 48960208838 and 48960200808 Languages, east;
 *      48960239403 and 48960235708 Languages, north, and the pavilion
 *    and "The Link, Perkins Library, West Campus, Duke University, Durham, NC (N).jpg":
 *      48960794506 and 48960798651 the north-east tower, bridge and 1969 bays;
 *      48960226753 the bridge; 48960772591 the tower from the north
 *  - "Bostock5.jpg", Bluedog423, public domain (Bostock from the south-west),
 *    https://commons.wikimedia.org/wiki/File:Bostock5.jpg
 *  - "VonderHeydenPavillion.jpg", self, public domain,
 *    https://commons.wikimedia.org/wiki/File:VonderHeydenPavillion.jpg
 *
 * Heights: pinhole cameras solved on the plan. Rubenstein tower 24.5 (two
 * photos), lobby tower 23.5, north-east tower 22.4 with its turret at 24.0,
 * the wing's parapet 13.5, bridge 13.8, Languages gables 13; +-0.5 m. Bostock
 * (one distant photo) +-1 m: bays 15.5, crown 22. No published height and no
 * lidar exist to check them.
 * Estimated: Perkins's west, north and south sides, which repeat the bays of
 * the east side as the aerials show them; Bostock's north, east and west sides,
 * which repeat its south side; the backs of Rubenstein and Languages (aerials);
 * the west pavilion of the front, half hidden by a tree in every photo.
 * Bostock is brown brick in reality; its tone is close enough to the stone's
 * to share it within six materials.
 *
 * Left out: carved tracery panels, niche statues and shields' charges, lamps,
 * the weather mast, terraces and free-standing walls. No sign on the building
 * is larger than a door plate. The zinc roofs are weathered matte: no bare metal.
 * Night: windows glow; the pavilion's glass is its walls and glows as a window.
 */
import { type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { type XY } from './chi-aon-center'
import { writeLod } from './clt-stadium-kit'
import { DUKE, gothic, type Wall } from './dur-allen-building'

type P2 = [number, number]
// The quad front stands 4.7 m over the lowest ground, by the west terrace.
const G = 4.7, B = -G

async function build(D: boolean) {
  const k = gothic(D, G), { stone, lime, slate, flat, win, warm, wall, quad, poly, box, bar, band, up, mass, rect, sq, point, gable, bay, buttress, pin, merlons, parapet, turret, door, stack, dormer } = k
  const S = (x0: number, x1: number, y: number) => wall([x0, y], [x1, y]), N = (x0: number, x1: number, y: number) => wall([x1, y], [x0, y])
  const E = (y0: number, y1: number, x: number) => wall([x, y0], [x, y1]), W = (y0: number, y1: number, x: number) => wall([x, y1], [x, y0])
  /** A band that stops at the gables standing in its way. */
  const gapped = (w: Wall, s0: number, s1: number, gaps: P2[], z: number, h: number, o: number) => { let a = s0; for (const [g0, g1] of gaps) { band(w, a, g0, z, h, o); a = g1 } band(w, a, s1, z, h, o) }
  const out = (w: Wall, o: number): Wall => ({ ...w, P: (s, z, q = 0) => w.P(s, z, q + o), xy: (s, q = 0) => w.xy(s, q + o) })

  // ================================================= Rubenstein Library, 1930
  // ---- the south range: an arcade of traceried windows, a storey set back over it
  { const x0 = -4.2, x1 = 32, Y = -71.6, U = -68, H = 10.9, a = S(x0, x1, Y), u = S(-13, x1, U), pitch = (14.7 - 10.2) / 3.4
    quad(stone, a, 0, a.L, B, 5.1); up(flat, [x0, Y, 5.1], [x1, Y, 5.1], [x1, U, 5.5], [x0, U, 5.5]); band(a, 0, a.L, 5.2, 0.24, 0.16); if (D) band(a, 0, a.L, 0.75, 0.2, 0.16)
    quad(stone, W(Y, U, x0), 0, U - Y, B, 5.1)
    // nine bays at 3.75 m, read off the front photo
    for (let i = 0; i < 9; i++) { const s = a.at(1.45 + 3.75 * i - 3.75); if (s > 1 && s < a.L - 1) point(a, s, 2.4, 1.15, 2.6, 4.0, 3, { f: 0.32 }) }
    for (let i = 0; i < 10; i++) { const s = a.at(-0.42 + 3.75 * i - 3.75); if (s > 0 && s < a.L) buttress(a, s, 0.34, B, [[2.9, 0.75], [5.0, 0.45]], 0.65, 0) }
    quad(stone, u, u.at(x0), u.L, 5.1, H); band(u, u.at(x0), u.L, 9.35, 0.18, 0.12)
    for (let i = 0; i < 9; i++) { const x = -2.3 + 3.75 * i; if (x > x0 + 0.8 && x < x1 - 1) { sq(u, u.at(x), 1.3, 5.9, 8.8, 2, { heads: true, bars: [7.7] }) } }
    up(slate, [-9, U, H - 0.4], [x1, U, H - 0.4], [x1, -64.4, 14.7], [-9, -64.4, 14.7]); up(slate, [-9, -64.4, 14.7], [x1, -64.4, 14.7], [x1, -61.4, 12.6], [-9, -61.4, 12.6]); gapped(u, u.at(x0), u.L, [2.7, 12.6, 22.6].map((c): P2 => [u.at(c - 2.4), u.at(c + 2.4)]), H, 0.25, 0.14)
    for (const c of [2.7, 12.6, 22.6]) { gable(u, u.at(c - 2.4), u.at(c + 2.4), H - 0.4, 12, 15, H - 0.4, pitch); sq(u, u.at(c), 2.8, 10.3, 11.8, 4) }
    for (const c of [-2.3, 7.7, 17.6, 28.2]) dormer(u, u.at(c), 1.9, H, 11.8, H - 0.4, pitch, 3)
  }
  // ---- the west pavilion of the front: a gable with an oriel between pinnacled buttresses
  { const x0 = -13, x1 = -4.2, Y = -74.6, s = S(x0, x1, Y), m = s.L / 2, e = E(Y, -61, x1), w = W(Y, -61, x0)
    for (const q of [s, e, w]) quad(stone, q, 0, q.L, B, 11.4)
    gable(s, 0, s.L, 11.4, 11.4, 15.7, 11.4, 1, { run: 13.6 }); sq(s, m, 2.6, 10.6, 12, 4); band(s, 0, s.L, 5.1, 0.2, 0.12)
    bay(s, m, 3.2, 2.3, 0.7, 5.6, 9.4, [[6.3, 8.7]], 3, { foot: 0.8, battle: true }); sq(s, m, 2.8, 1.2, 3.6, 3, { heads: true })
    for (const d of [0.15, s.L - 0.15]) { buttress(s, d, 0.55, B, [[5, 0.9], [9, 0.7]], 0.7); const [x, y] = s.xy(d, 0.2); pin(x, y, 0.38, 9, 13.4, 14.4) }
    for (const y of [-72.8]) for (const r of [[1.2, 3.6], [6, 8.6]] as P2[]) sq(e, e.at(y), 1.5, ...r, 2)
    for (const y of [-71, -66]) for (const r of [[1.2, 3.6], [6, 8.6]] as P2[]) sq(w, w.at(y), 1.8, ...r, 3) }
  // the low links to the Gray Building, flat and pale on the aerials
  { mass(rect(-19.6, -72.7, -13, -64), B, 8.6); const s = S(-19.6, -13, -72.7); parapet(s, 0, s.L, 8.6, 9.2); for (const c of [1.8, 4.9]) for (const r of [[1.2, 3.4], [5.4, 7.4]] as P2[]) sq(s, c, 2, ...r, 3)
    mass([[-26.1, -64], [-13, -64], [-13, -48.3], [-26.1, -48.3]], B, 10.2); const n = N(-26.1, -13, -48.3); parapet(n, 0, n.L, 10.2, 10.8); for (const c of [2.6, 6.6, 10.6]) for (const r of (D ? [[-1.6, 0.6], [2.6, 4.8], [6.8, 9]] : [[2.6, 4.8], [6.8, 9]]) as P2[]) sq(n, c, 2, ...r, 3, { hood: false }) }

  // ---- the tower on the corner of the two quads, 24.5 m
  { const x0 = 31.8, x1 = 43.2, y0 = -72.7, y1 = -61.3, T = 23.9, fl = 21.6, r = 1.75, ins = 0.45
    mass(rect(x0 + ins, y0 + ins, x1 - ins, y1 - ins), B, fl)
    for (const [x, y] of [[x0 + r, y0 + r], [x1 - r, y0 + r], [x1 - r, y1 - r], [x0 + r, y1 - r]]) turret(x, y, r, B, T, { bands: [22.1], merlon: 0.65 })
    const s = S(x0, x1, y0 + ins), e = E(y0, y1, x1 - ins), n = N(x0, x1, y1 - ins), w = W(y0, y1, x0 + ins)
    for (const q of [s, e, n, w]) {
      const m = q.L / 2, a = 3.1, b = q.L - 3.1
      parapet(q, a, b, fl, D ? 22.5 : 22.9, 0.45); if (D) { merlons(q, a, m - 0.35, 22.5, 0.5, 2, 0.45); merlons(q, m + 0.35, b, 22.5, 0.5, 2, 0.45) }
      // paired lancets with a pinnacled pier between
      for (const d of [-1.3, 1.3]) point(q, m + d, 1.1, 14.5, 19.9, 21, 1, { f: 0.36, plain: true })
      if (D) for (const d of [-1.3, 1.3]) { for (const z of [16.6, 20]) bar(q, [m + d - 0.55, z], [m + d + 0.55, z], 0.2, 0.1); bar(q, [m + d, 14.5], [m + d, 20], 0.09, 0.09) }
      box(stone, q, m - 0.35, m + 0.35, 14.4, 23.1, 0.3, { from: -0.45, top: D ? null : lime, back: true }); if (D) { const [x, y] = q.xy(m, -0.08); pin(x, y, 0.36, 22.6, 23.1, 24.1) }
      if (D) { const [x, y] = q.xy(m, 0.42); mass(rect(x - 0.2, y - 0.2, x + 0.2, y + 0.2), 13.2, 14.4, lime, lime); pin(x, y, 0.2, 14.4, 16, 16.6); band(q, a, b, 14.3, 0.22, 0.16) }
      if (q !== w && (D || q !== n)) for (const d of [2.55, q.L - 2.55]) buttress(q, d, 0.55, B, [[7, 1.2], [10.6, 0.85], [13, 0.55]], 1)
      if (D && (q === s || q === e)) for (const d of [0.6, q.L - 0.6]) buttress(q, d, 0.5, B, [[5.6, 0.75], [12.4, 0.5]], 0.9)
      if (D) band(q, 0, q.L, 0.9, 0.24, 0.2)
    }
    // the great window to the main quad
    point(s, s.L / 2, 3.6, 4.9, 14.2 - 3.6, 13.3, 5, { f: 0.55 })
    // the carved doorway to the east
    { const m = e.L / 2, p = out(e, 0.45); box(lime, e, m - 2.6, m + 2.6, 0, 5.6, 0.45); door(p, m, 2.1, 2.9, 4.6, 0.05, { f: 0.5, leaf: 2.7 })
      sq(e, m, 1.7, 6.1, 8.5, 2, { heads: true, bars: [7.7] }); if (D) { band(p, m - 2.7, m + 2.7, 5.75, 0.25, 0.1); for (const d of [-2.45, 2.45]) { const [x, y] = p.xy(m + d, 0.05); pin(x, y, 0.18, 5.6, 7, 7.9) } }
      box(lime, e, m - 2, m + 2, B, 0.05, 1.4) }
  }

  // ---- the reading-room wing on Perkins Quad: seven bays of paired lights in deep frames
  { const X = 40.8, y0 = -61.3, y1 = -26.7, a = E(y0, y1, X), n = 7, l = a.L / n, H = 13.4, rx = 37.2, pe = (18.6 - 12.9) / (X - rx)
    quad(stone, a, 0, a.L, B, H); band(a, 0, a.L, H, 0.28, 0.14); band(a, 0, a.L, 5.1, 0.24, 0.16); if (D) band(a, 0, a.L, 0.75, 0.2, 0.18)
    up(slate, [X, y0, 13.35], [X, y1, 13.35], [rx, y1, 18.6], [rx, y0, 18.6]); up(slate, [rx, y0, 18.6], [rx, y1, 18.6], [33.8, y1, 14.6], [33.8, y0, 14.6])
    for (let i = 0; i < n; i++) {
      const s = l * (i + 0.5)
      if (D) {
        // the outer arch, its stone spandrel, then two traceried lights over shields
        point(a, s, 3.3, 5.2, 10.3, 11.75, 2, { f: 0.34, p: lime, plain: true, foot: 5.15 }); poly(stone, a, [[s, 10.6], [s + 0.85, 11.15], [s, 11.6], [s - 0.85, 11.15]], 0.09)
        for (const d of [-0.78, 0.78]) point(a, s + d, 1.24, 7.2, 9.8, 10.85, 2, { f: 0.12, foot: 7.1, off: 0.04 })
        for (const d of [-1.1, -0.45, 0.45, 1.1]) poly(stone, a, [[s + d, 6.0], [s + d + 0.18, 6.3], [s + d + 0.18, 6.55], [s + d - 0.18, 6.55], [s + d - 0.18, 6.3]], 0.1)
      } else { poly(lime, a, k.arch(s, 3.9, 5.2, 10.4, 12), 0.03); for (const d of [-0.82, 0.82]) poly(win, a, k.arch(s + d, 1.3, 7.2, 9.9, 10.9), 0.07) }
      sq(a, s, 2.5, 1.05, 3.55, 3, { heads: true })
    }
    for (let i = 0; i <= n; i++) { const s = Math.min(a.L - 0.5, Math.max(0.5, l * i)); buttress(a, s, 0.42, B, [[4.9, 1.1], [8.9, 0.75]], 0.9); if (D) for (const d of [-0.34, 0.34]) buttress(a, s + d, 0.2, 8.9, [[11.7, 0.3]], 0.6) }
    // the north end: a gable with a tall traceried window beside the library doors
    const g = N(33.8, X, y1); poly(stone, g, [[0, B], [g.L, B], [g.L, 14.7], [X - rx, 18.75], [0, 13.35]], 0); bar(g, [0.1, 13.25], [X - rx, 18.6], 0.36, 0.08); bar(g, [X - rx, 18.6], [g.L, 14.55], 0.36, 0.08); point(g, g.L / 2, 2.6, 7, 10.6, 12.8, 4, { f: 0.36 })
    quad(stone, W(y0, y1, 33.8), 0, a.L, B, 14.6)
  }
  // ---- behind: the flat roofs and the big clerestory of the 2015 reading rooms
  mass(rect(-13, -61.5, 33.8, -31.3), B, 12.6); { const w = W(-48.3, -31.3, -13), n = N(-13, 24, -31.3); for (const r of (D ? [[-2.6, -0.4], [1.6, 3.8], [5.8, 8], [9.6, 11.6]] : [[1.6, 3.8], [5.8, 8]]) as P2[]) { for (const s of [4, 8.5, 13]) sq(w, s, 2.2, ...r, 3, { hood: false }); for (const s of [28, 33]) sq(n, s, 2.2, ...r, 3, { hood: false }) } }
  { const r0 = rect(-5.4, -60.8, 25, -31.6), r1 = rect(-3, -58.8, 22.6, -33.6); r0.forEach((a, i) => { const j = (i + 1) % 4; up(flat, [...a, 12.6], [...r0[j], 12.6], [...r1[j], 18.4], [...r1[i], 18.4]) }); up(flat, ...r1.map((p) => [...p, 18.4] as V3)) 
    if (D) for (const [y0, y1] of [[-52, -47.5], [-45.5, -41]]) { const q = (y: number, z: number): V3 => [-5.4 + ((z - 12.6) * 2.4) / 5.8 - 0.055, y, z + 0.023 + G]; win.quad(q(y1, 14.8), q(y0, 14.8), q(y0, 16.2), q(y1, 16.2)) } }
  mass(rect(30.8, -55, 33.8, -28), 12.6, 15.4)

  // ================================================= the entrance between the quads
  { const x0 = 24, x1 = 33.4, y0 = -26.1, y1 = -16, T = 22.9, fl = 20.6, r = 1.5, ins = 0.4
    mass(rect(x0 + ins, y0 + ins, x1 - ins, y1 - ins), B, fl)
    for (const [x, y] of [[x0 + r, y0 + r], [x1 - r, y0 + r], [x1 - r, y1 - r], [x0 + r, y1 - r]]) turret(x, y, r, B, T, { bands: [20.6], merlon: 0.6 })
    for (const q of [S(x0, x1, y0 + ins), E(y0, y1, x1 - ins), N(x0, x1, y1 - ins), W(y0, y1, x0 + ins)]) {
      const m = q.L / 2, a = 2.8, b = q.L - 2.8; parapet(q, a, b, fl, 21.7, 0.4); band(q, a, b, 20.6, 0.24); if (D) merlons(q, a, b, 21.7, 0.5, 3, 0.4)
      box(lime, q, m - 0.75, m + 0.75, 20.8, 23, 0.06, { from: -0.45, back: true })
      sq(q, m, 2.6, 16.2, 18.4, 3, { heads: true })
      if (D) for (const d of [1.45, q.L - 1.45]) sq(q, d, 0.7, 16, 17.8, 1, { hood: false })
    }
    const e = E(y0, y1, x1 - ins), m = e.L / 2
    bay(e, m, 4.4, 3.6, 0.55, 7, 14.3, [[7.4, 9.2], [11.2, 13.6]], 4, { battle: true }); for (const d of [-3.4, 3.4]) sq(e, m + d, 1.2, 7.3, 9.2, 2, { bars: [8.2] })
    // the porch of three pointed doors in warm oak
    const px = 41.3, p = E(-26.7, -15.6, px), at = (y: number) => p.at(y)
    mass([[33, -26.6], [px, -26.6], [px, -15.7], [33, -15.7]], B, 5.3); parapet(p, 0, p.L, 5.3, 6)
    for (const y of [-24.2, -21, -17.8]) { door(p, at(y), 2, 2.5, 3.75, 0.1, { f: 0.42, leaf: 2.45, fan: D ? undefined : warm }) }
    for (const y of [-25.9, -22.6, -19.4, -16.2]) buttress(p, at(y), 0.26, B, [[2.9, 0.6], [5.4, 0.35]], 0.9, 0)
    // the low roofs between the lobby and the 1969 block
    mass(rect(12.4, -31.3, 24.5, -8), B, 7.4); mass(rect(24, -16.4, 28, -8), B, 7.4)
    if (D) { const n = N(12.4, 27.5, -8); for (const s of [3, 7.5, 12]) sq(n, s, 2.4, 2, 5, 3, { hood: false }) }
    mass(rect(2, -31.3, 12.4, -14), B, 12.2)
  }

  // ================================================= the Languages Building, joined to the lobby
  { const EV = 9.7, R = 14, F: P2[] = [[2.2, 3.7], [5.7, 7.6]]
    // three gabled blocks round a long range with its ridge at x = 35.6
    const x0 = 28.6, x1 = 43, rx = 35.6, y0 = -13.5, y1 = 24, e = E(-7.8, 16.6, x1), w = W(-8, 17.5, x0), kE = (R - EV) / (x1 - rx), kW = (R - EV) / (rx - x0)
    quad(stone, e, 0, e.L, B, EV + 0.3); quad(stone, w, 0, w.L, B, EV + 0.3); up(slate, [x1, y0, EV], [x1, y1, EV], [rx, y1, R], [rx, y0, R]); up(slate, [x0, y0, EV], [x0, y1, EV], [rx, y1, R], [rx, y0, R])
    { const g = [-3, 4.6, 12.2].map((c): P2 => [e.at(c) - 2.6, e.at(c) + 2.6]); gapped(e, 0, e.L, g, 8.3, 0.18, 0.12); gapped(e, 0, e.L, g, EV + 0.35, 0.22, 0.14) }
    { const y = 4.6, s = e.at(y); gable(out(e, 0.6), s - 2.9, s + 2.9, B, 10.4, 13.1, EV, kE, { off: 0.0 }); for (const d of [-2.9, 2.9]) { const q = e.xy(s + d), r = e.xy(s + d, 0.6), v = d < 0 ? wall(q, r) : wall(r, q); quad(stone, v, 0, v.L, B, 10.4) }
      const o = out(e, 0.6); sq(o, s, 1.3, 7.5, 8.9, 2, { heads: true }); door(o, s, 1.7, 2.5, 3.3, 1.2, { f: 0.5, leaf: 2.5 }); box(stone, o, s - 1.7, s + 1.7, B, 1.15, 0.5, { top: lime }); const n = D ? 5 : 2; for (let i = 0; i < n; i++) box(lime, o, s - 2.4, s + 2.4, B, 1.15 - ((i + 1) * 0.95) / n, 0.5 + ((i + 1) * 2.1) / n, { from: 0.5 + (i * 2.1) / n })
      if (D) { poly(lime, o, [[s, 10.2], [s + 0.55, 10.8], [s, 11.4], [s - 0.55, 10.8]], 0.08); poly(lime, o, [[s - 1.4, 4.3], [s + 1.4, 4.3], [s, 5.3]], 0.25) } }
    for (const y of [-3, 12.2]) { const s = e.at(y); gable(e, s - 2.5, s + 2.5, EV, 10.5, 13.3, EV, kE, { finial: true }); sq(e, s, 2.8, 9.3, 10.5, 4); bay(e, s, 3, 2.6, 0.55, 5.6, 8.9, [[6, 8.1]], 3, { foot: 0.7 }); sq(e, s, 2, 2.2, 4.7, 3, { heads: true, bars: [3.8] }) }
    for (const y of [-6.4, 0.2, 8.9, 15.4]) for (const [a, b] of D ? [[2.2, 4.2], [6, 7.6]] : [[6, 7.6]]) sq(e, e.at(y), 1.2, a, b, 2, { heads: a < 3 })
    if (D) for (const [a, b] of [[-7.6, 1.9], [7.3, 16.4]]) { const r = E(a, b, 45.4); box(stone, r, 0, r.L, B, 1.1, 0, { from: -2.4, top: lime }); box(lime, r, 0, r.L, 1.85, 2, 0, { from: -0.3, bottom: true, back: true }); for (let s = 0.4; s < r.L; s += 0.75) box(lime, r, s - 0.11, s + 0.11, 1.1, 1.85, -0.04, { from: -0.26, top: null }) }
    // four west wall gables
    for (const y of [-5, 1.6, 8, 14]) { const s = w.at(y); gable(w, s - 2.4, s + 2.4, EV, 10.2, 12.9, EV, kW, { finial: true }); for (const [a, b] of D ? [...F, [9.4, 10.8]] : [F[1]]) sq(w, s, 2, a, b, 3) }
    // the end blocks: a long wall with two gables to the north, big coped gables east and west
    const block = (Y0: number, Y1: number, X0: number, X1: number, north: boolean) => {
      const s = S(X0, X1, Y0), n = N(X0, X1, Y1), m = (Y0 + Y1) / 2, h = (Y1 - Y0) / 2, kk = (R + 0.2 - EV) / h
      for (const q of [s, n]) quad(stone, q, 0, q.L, B, EV + 0.25)
      for (const q of [E(Y0, Y1, X1), W(Y0, Y1, X0)]) { quad(stone, q, 0, q.L, B, EV); gable(q, 0, q.L, EV, EV, R + 0.35, EV, kk, { run: (X1 - X0) / 2, finial: true })
        const east = q.xy(0)[0] === X1, c = q.L / 2; if (east && !north) continue
        sq(q, c, 2.6, 9.3, 11, 4, { heads: true }); for (const d of [-2.6, 2.6]) for (const [a, b] of D ? F : [F[1]]) sq(q, c + d, 1.6, a, b, 2) }
      band(n, 0, n.L, 7.95, 0.18, 0.12); if (D) band(n, 0, n.L, 2, 0.18, 0.14)
      if (north) { for (const x of [40.2, 33.7]) { const c = n.at(x); gable(n, c - 2.15, c + 2.15, EV, 10.3, 12.9, EV, kk, { finial: true }); sq(n, c, 2, 9.1, 10.6, 3, { heads: true }) }
        for (const [x, wd, q] of [[43.5, 1.4, 2], [40.2, 2, 3], [37, 1.3, 2], [33.7, 2, 3], [30.4, 1.3, 2]] as number[][]) { sq(n, n.at(x), wd, 5.75, 7.6, q, { bars: [6.95] }); sq(n, n.at(x), wd, 2.15, 3.7, q, { heads: true }) } }
    }
    block(16.8, 27.4, 27.2, 45.7, true); block(-15.6, -7.8, 29, 46.6, false)
    // the gable beside the library doors: an oriel over three small arched windows
    { const q = E(-15.6, -7.8, 46.6), c = q.L / 2; for (const d of [-2.3, 0, 2.3]) point(q, c + d, 1.05, 2.2, 3.2, 3.8, 2, { f: 0.28 }); bay(q, c, 3, 2, 0.75, 6, 9.2, [[6.6, 8.6]], 3, { foot: 1.1, battle: true }); sq(q, c, 2.3, 9.7, 10.9, 4); band(q, 0, q.L, 1.2, 0.3, 0.2) }
    stack(35.6, 15.2, 1.2, 2.4, 12.5, 14.8, 19.2, 5, lime, 1); stack(35.6, -6.8, 1.2, 2.2, 12.5, 15.4, 16.4, 1, stone, 1)
  }

  // ================================================= Perkins Library, 1969: folded prows between stone fins
  { const T = 15.4, PK = 16.7, d = 1.5
    // x and y of the block's corners, anticlockwise from the south-east
    const plan: XY[] = [[11, -14], [2, -14], [2, -23], [-34.4, -23], [-34.4, -13.8], [-44.6, -13.8], [-44.6, 24.6], [-36, 24.6], [-36, 32.8], [2.2, 32.8], [2.2, 24.4], [11, 24.4]].reverse() as XY[]
    mass(plan, B, T, flat)
    // the set-back roof behind the prows
    mass([[-39.5, -9], [-30.5, -9], [-30.5, -17.6], [-3, -17.6], [5.4, -9], [5.4, 19.6], [-2.4, 19.6], [-2.4, 27.6], [-31.4, 27.6], [-31.4, 19.6], [-39.5, 19.6]], T, 16.6, flat, flat)
    const prows = (w: Wall, s0: number, s1: number, bays: number, z0: number, low: boolean) => {
      const n = D ? bays : Math.round(bays * 0.6), l = (s1 - s0) / n
      for (let i = 0; i < n; i++) {
        const c = s0 + l * (i + 0.5), h = l * 0.3
        // the prow: a gabled hood of concrete, tall glass, ribbed panels under it
        const a: P2[] = [[c - h, 6.9], [c + h, 6.9], [c + h, T], [c, PK], [c - h, T]]
        for (const [p, q, side] of [[a[0], a[4], 1], [a[2], a[1], 1], [a[3], a[2], 0], [a[4], a[3], 0]] as [P2, P2, number][]) (side ? lime : flat).quad(w.P(...p, 0), w.P(...p, d), w.P(...q, d), w.P(...q, 0))
        const g: P2[] = [[c - h + 0.28, 9.6], [c + h - 0.28, 9.6], [c + h - 0.28, T - 0.25], [c, PK - 0.55], [c - h + 0.28, T - 0.25]]
        flat.tri(w.P(c + h, T, 0), w.P(c - h, T, 0), w.P(c, PK, 0))
        poly(lime, w, a, d - 0.02); poly(win, w, g, d + 0.03); if (D) { bar(w, [c, 9.6], [c, PK - 0.6], 0.12, d + 0.07); bar(w, [g[0][0], 13.4], [g[1][0], 13.4], 0.12, d + 0.07) }
        if (!D) quad(lime, w, c - h, c + h, 3.4, 6.9, 0.05)
        else if (low) { quad(win, w, c - h, c + h, z0, 3.4, 0.05); quad(lime, w, c - h, c + h, 3.4, 6.9, 0.45); lime.quad(w.P(c - h, 6.9, 0.45), w.P(c + h, 6.9, 0.45), w.P(c + h, 6.9, d - 0.02), w.P(c - h, 6.9, d - 0.02)); for (const [e, f, r] of [[c - h, 0, 0.45], [c + h, 0.45, 0]]) lime.quad(w.P(e, 3.4, f), w.P(e, 3.4, r), w.P(e, 6.9, r), w.P(e, 6.9, f)); if (D) for (const q of [-0.33, 0.33]) box(lime, w, c + q * h * 1.2 - 0.06, c + q * h * 1.2 + 0.06, 3.4, 6.9, 0.65, { from: 0.45, top: null }) }
        if (D) lime.quad(w.P(c - h, 6.9, 0), w.P(c + h, 6.9, 0), w.P(c + h, 6.9, d), w.P(c - h, 6.9, d))
      }
      for (let i = 0; i <= n; i++) { const c = s0 + l * i, h = l * 0.17; box(stone, w, c - h, c + h, B, T - 0.2, d - 0.15 + (D && i % 2 ? 0.35 : 0), { top: lime }) }
    }
    const e = E(-14, 24.4, 11), w = W(-13.8, 24.6, -44.6), n = N(-36, 2.2, 32.8), s = S(-34.4, 2, -23)
    prows(e, 1.2, e.L - 4, 10, 0.4, true); prows(w, 4, w.L - 1.2, 10, 0.4, true); prows(n, 6.5, n.L - 1.5, 9, 0.4, true); prows(s, 1.5, s.L - 5, 9, 0.4, true)
    // the stair tower over the south-west terrace, and the terrace
    mass(rect(-49, -31, -37.5, -13.8), B, 1.6, flat)
  }

  // ---- the link's own tower to the north-east, 2005: a square pier, a round turret, three tall lights
  { const x0 = -1, x1 = 7.6, y0 = 32.6, y1 = 41.4
    mass(rect(-1, y0, x1 - 0.6, y1 - 0.6), B, 19.8); mass(rect(x1 - 1.5, y0, x1 + 0.3, y0 + 2.4), B, 21.8); merlons(E(y0, y0 + 2.4, x1 + 0.3), 0, 2.4, 21.8, 0.6, 2, 0.5); merlons(S(x1 - 1.5, x1 + 0.3, y0), 0, 1.8, 21.8, 0.6, 2, 0.5)
    mass(rect(x0 - 0.2, y1 - 2, x0 + 1.7, y1 + 0.2), B, 21.8); merlons(N(x0 - 0.2, x0 + 1.7, y1 + 0.2), 0, 1.9, 21.8, 0.6, 2, 0.5)
    turret(x1 - 0.3, y1 - 0.4, 1.55, B, 23.4, { bands: D ? [22.9, 16.9, 5.6] : [22.9, 5.6], merlon: 0.6 }); if (D) { const t = E(y1 - 1, y1 + 0.2, x1 + 1.25); for (const z of [6.6, 9.9]) sq(t, 0.6, 0.45, z, z + 1.9, 1, { hood: false }) }
    const e = E(y0 + 2.4, y1 - 1.5, x1 - 0.6), n = N(x0 + 1.7, x1 - 1.5, y1 - 0.6)
    for (const q of [e, n]) {
      const m = q.L / 2; parapet(q, 0, q.L, 19.8, 20.4, 0.4); merlons(q, 0.1, q.L - 0.1, 20.4, 0.45, 3, 0.4)
      if (q === e) { for (const d of [-1.55, 0, 1.55]) { point(q, m + d, 1.05, 12.8, 17.2, 18, 2, { f: 0.24, plain: true }); quad(lime, q, m + d - 0.52, m + d + 0.52, 14.7, 15, 0.1) } } else sq(q, m, 1.6, 12.8, 15.4, 2, { bars: [14.6] })
      quad(lime, q, m - 2.2, m + 2.2, 5.5, 12.4, 0.06); for (const r of [[9.6, 11.5], [6.2, 8]] as P2[]) k.lights(q, m, 3.6, ...r, 4, { off: 0.06 })
      if (D) { for (const d of [-0.9, 0, 0.9]) box(lime, q, m + d - 0.1, m + d + 0.1, 5.5, 12.4, 0.22, { from: 0.06 }); for (const d of q === e ? [-2.3, -0.78, 0.78, 2.3] : [-2.2, 2.2]) box(lime, q, m + d - 0.13, m + d + 0.13, 5.5, 21.2, 0.24) }
      if (D) sq(q, m, 2.4, 2, 4, 3) }
    // the stone wall south of it, under the zinc roof
    const v = E(24.4, y0, 4.6); mass(rect(2, 24.4, 4.6, y0 + 0.2), B, 14.8); up(flat, [4.6, 24.4, 14.8], [4.6, y0, 14.8], [1, y0, 16.5], [1, 24.4, 16.5]); quad(stone, W(24.4, y0, 1), 0, y0 - 24.4, 14.5, 16.5); poly(stone, S(1, 4.6, 24.4), [[0, 14.8], [3.6, 14.8], [0, 16.5]], 0); sq(v, 5.3, 2.4, 12.9, 14.1, 4); sq(v, 3.6, 2, 9.6, 11.5, 3); band(v, 0, v.L, 12.4, 0.2, 0.14)
    // the octagonal stair at the north-west of the annexe, and the flat roof between
    mass(rect(-12.5, 32.8, -1, 41.2), B, 14.4); turret(-16.2, 36.8, 3.1, B, 15.6, { merlon: 0 })
  }

  // ---- the bridge to Bostock: a stone front with a great arch, a strip of glass, a zinc roof
  { const X = -4.7, Xw = -11.4, y0 = 41.2, y1 = 60.3, GZ = 1.2, H = 13.8, c = 51
    const cut = (w: Wall, mid: number, front: boolean) => {
      // wall pieces round three openings, then their reveals
      const op: [number, number, number, number][] = [[w.at(mid - 6.35), 1.9, 3.4, 5.1], [w.at(mid), 5.6, 5.8, 7.8], [w.at(mid + 6.35), 1.9, 3.4, 5.1]].sort((a, b) => a[0] - b[0]) as [number, number, number, number][]
      let s = 0; const top = 8.8
      quad(stone, w, 0, w.L, top, H)
      for (const [m, wd, zs, za] of op) {
        const h = k.head(m, wd, zs, za - zs), l = m - wd / 2, r = m + wd / 2; quad(stone, w, s, l, B, top); s = r
        for (let i = 0; i + 1 < h.length; i++) { const [a, b] = [h[i], h[i + 1]]; stone.quad(w.P(...b), w.P(...a), w.P(a[0], top), w.P(b[0], top)) }
        const lp: P2[] = [[l, B], [r, B], ...h], dp = wd > 3 ? 3.35 : 1.2; for (let i = 1; i < lp.length; i++) { const a = lp[i], b = lp[(i + 1) % lp.length]; lime.quad(w.P(...a), w.P(...b), w.P(...b, -dp), w.P(...a, -dp)) }
        if (wd < 3) poly(slate, w, [[l, B], [r, B], ...h], -1.2)
        // the moulded limestone frame
        const f = wd > 3 ? 0.65 : 0.36, o = k.head(m, wd + 2 * f, zs, (za - zs) + f * 1.15), i0: P2[] = [[r, GZ], ...h, [l, GZ]], o0: P2[] = [[r + f, GZ], ...o, [l - f, GZ]]
        if (wd > 3) for (let i = 0; i + 1 < o.length; i++) lime.quad(w.P(...o[i + 1], 0.05), w.P(...o[i], 0.05), w.P(o[i][0], 9, 0.05), w.P(o[i + 1][0], 9, 0.05))
        for (let i = 0; i + 1 < i0.length; i++) lime.quad(w.P(...i0[i], 0.08), w.P(...o0[i], 0.08), w.P(...o0[i + 1], 0.08), w.P(...i0[i + 1], 0.08))
      }
      quad(stone, w, s, w.L, B, top)
      const m = w.at(mid)
      quad(lime, w, m - 2.9, m + 2.9, 8.9, H - 0.2, 0.06); for (const d of [-1.7, -0.85, 0, 0.85, 1.7]) quad(win, w, m + d - 0.24, m + d + 0.24, 10, 11.75, 0.1)
      if (front && D) { for (const d of [-2.1, -1.27, -0.42, 0.42, 1.27, 2.1]) box(lime, w, m + d - 0.08, m + d + 0.08, 9.1, H - 0.5, 0.2, { from: 0.06 }); const q: P2[] = [[m, H - 1], [m + 0.45, H - 0.75], [m + 0.45, H - 0.1], [m, H + 0.12], [m - 0.45, H - 0.1], [m - 0.45, H - 0.75]]; poly(lime, w, q, 0.26) }
      if (front || D) for (const d of [-6.35, 6.35]) for (const r of [[10, 11.75], [6.8, 8.45]] as P2[]) sq(w, m + d, 1.2, ...r, 2, { hood: false })
      band(w, 0, w.L, H, 0.22, 0.12)
      for (const d of D ? [-8.6, -4, 4, 8.6] : [-4, 4]) buttress(w, m + d, 0.42, B, [[H - 1.2, 0.5]], 1); if (D) for (const d of [-8.6, -4, 4, 8.6]) for (const z of [5.7, 9.2]) box(lime, w, m + d - 0.5, m + d + 0.5, z - 0.3, z, 0.66, { bottom: true })
    }
    const a = E(y0, y1, X), b = W(y0, y1, Xw); cut(a, c, true); cut(b, c, false)
    // the soffit over the passage, the strip of glass, the zinc roof on its eaves
    const v = (x: number, y: number, z: number): V3 => [x, y, z + G]
    lime.quad(v(Xw, y0, 8.8), v(Xw, y1, 8.8), v(X, y1, 8.8), v(X, y0, 8.8))
    for (const w of [out(a, -0.5), out(b, -0.5)]) { quad(win, w, 0, w.L, H - 0.1, 14.75); if (D) for (let s = 1.2; s < w.L; s += 1.2) quad(flat, w, s - 0.05, s + 0.05, H, 14.75, 0.04) }
    up(lime, [Xw, y0, H], [Xw, y1, H], [X, y1, H], [X, y0, H])
    { const o = 0.15, m = (X + Xw) / 2; for (const [x, w] of [[X + o, out(a, o)], [Xw - o, out(b, o)]] as [number, Wall][]) { up(flat, [x, y0, 14.95], [x, y1, 14.95], [m, y1, 15.5], [m, y0, 15.5]); quad(flat, w, 0, w.L, 14.75, 14.95) } poly(flat, S(Xw - o, X + o, y0), [[0, 13.7], [X - Xw + 2 * o, 13.7], [X - Xw + 2 * o, 14.95], [(X - Xw) / 2 + o, 15.5], [0, 14.95]], 0); flat.quad(v(Xw - o, y0, 14.75), v(Xw - o, y1, 14.75), v(X + o, y1, 14.75), v(X + o, y0, 14.75)) }
  }

  // ================================================= Bostock Library, 2005
  { const x0 = -48.5, x1 = 1.8, y0 = 60.6, y1 = 97.6, H = 15.5
    mass([[x0, y0 + 0.3], [-12, y0 + 0.3], [x1, y0 + 0.3], [x1, y1], [x0, y1]], B, H, flat)
    for (const [w, a, b] of [[S(x0, x1, y0 + 0.3), 7.6, 36.4], [E(y0, y1, x1), 8, 37], [N(x0, x1, y1), 0, 50.3], [W(y0, y1, x0), 0, 29]] as [Wall, number, number][]) {
      parapet(w, a, b, H, H + 0.7, 0.4, lime)
      const n = Math.round((b - a) / 7.2), l = (b - a) / n
      for (let i = 0; i < n; i++) {
        const c = a + l * (i + 0.5), wd = l - 2.2
        // one sheet of glass a bay, zinc spandrels and fins in front of it
        quad(win, w, c - wd / 2, c + wd / 2, 3.4, 15, 0.06); for (const z of D ? [7.2, 10.9] : [9]) quad(flat, w, c - wd / 2, c + wd / 2, z - 0.45, z + 0.45, 0.1); quad(lime, w, c - wd / 2 - 0.1, c + wd / 2 + 0.1, 3.1, 3.4, 0.1)
        if (D) for (let j = 1; j < 5; j++) quad(flat, w, c - wd / 2 + (wd * j) / 5 - 0.06, c - wd / 2 + (wd * j) / 5 + 0.06, 3.4, 15, 0.14)
        if (D) for (const d of [-wd / 4, wd / 4]) sq(w, c + d, 1.5, -0.6, 1.8, 2, { hood: false })
      }
      for (let i = 0; i <= n; i++) { const c = Math.min(w.L - 0.8, Math.max(0.8, a + l * i)); box(stone, w, c - 0.75, c + 0.75, B, 16.4, 0.75, { from: -0.5, top: lime, back: true }); if (D) band(out(w, 0.75), c - 0.8, c + 0.8, 11, 0.22, 0.08) }
    }
    // the pale-crowned corner tower
    { const a = x0 - 0.3, b = -41, c = y0 - 0.4, d = 68, z = 19.2; mass(rect(a + 0.5, c + 0.5, b - 0.5, d - 0.5), B, z)
      for (const [x, y] of [[a, c], [b - 2, c], [b - 2, d - 2], [a, d - 2]]) mass(rect(x, y, x + 2, y + 2), B, 19.6, lime)
      for (const [x, y] of D ? [[a, c], [b - 2, c], [b - 2, d - 2], [a, d - 2]] : [[a, c]]) mass(rect(x + 0.45, y + 0.45, x + 1.55, y + 1.55), 19.6, x === a && y === c ? 22.1 : 21.7, lime, lime)
      for (const q of [S(a, b, c + 0.5), E(c, d, b - 0.5), N(a, b, d - 0.5), W(c, d, a + 0.5)]) {
        const m = q.L / 2, h = m - 2; parapet(q, 1.5, q.L - 1.5, z, 21, 0.35, lime); quad(win, q, m - h, m + h, 3.4, 18.4, 0.06); for (const e of D ? [7.2, 10.9, 14.6] : [9]) quad(flat, q, m - h, m + h, e - 0.45, e + 0.45, 0.1); quad(lime, q, m - h, m + h, 3.1, 3.4, 0.12)
        if (D) for (const e of [-0.3, 0.3]) box(flat, q, m + e - 0.1, m + e + 0.1, 3.4, 20.6, 0.45, { from: 0.06 }); if (D) for (const e of [-0.9, 0.9]) sq(q, m + e, 1, -0.6, 1.8, 1, { hood: false })
      }
      if (D) for (const [x, y] of [[a, c], [b - 2, c], [b - 2, d - 2], [a, d - 2]]) for (const q of [S(x, x + 2, y), E(y, y + 2, x + 2), N(x, x + 2, y + 2), W(y, y + 2, x)]) for (const e of [16.2, 11]) band(q, 0, 2, e, 0.24, 0.08) }
    // the block at the bridge, and the stone turret on its corner
    { mass(rect(-12.2, y0 - 0.3, -4.7, 68), H, 18.8); mass(rect(-4.7, y0 - 0.3, x1 - 0.9, 67.2), H, 16.8); const s = S(-12.2, x1 - 0.9, y0 - 0.3); quad(stone, s, 0, s.L, B, 16.8); quad(stone, E(y0 - 0.3, 61.2, x1 - 0.9), 0, 1.5, B, 16.8); band(s, 0, 7.5, 18.9, 0.3, 0.1); band(s, 7.5, s.L, 16.9, 0.3, 0.1)
      if (D) for (const z of [4, 7.4, 10.8]) sq(s, s.at(-1.6), 0.7, z, z + 1.8, 1, { hood: false }); for (const c of [-3.9, 0.3]) buttress(s, s.at(c), 0.5, B, [[5.6, 0.7], [16.6, 0.45]], 0.6)
      turret(x1 - 0.9, y0 - 0.2, 0.75, B, 17.2, { merlon: 0, bands: D ? [5.6, 11] : [] }); pin(x1 - 0.9, y0 - 0.2, 0.42, 17.2, 18.6, 19.5) }
    // the zinc penthouse
    mass(rect(-39.5, 70.6, -1.8, 95), H, 21.4, flat, flat); mass(rect(-41.7, 94.6, x1 - 2, 95.6), H, H + 1.6, flat, flat)
  }

  // ================================================= von der Heyden Pavilion, 2005: a glass box
  { const x0 = 14.2, x1 = 24.6, y0 = -5, y1 = 21, Z = 7.3, r = rect(x0, y0, x1, y1), GZ = 0.6, mx = (x0 + x1) / 2
    mass(r, B, Z, null, win)
    r.forEach((a, i) => {
      const w = wall(a, r[(i + 1) % 4]), n = Math.round(w.L / (D ? 3.7 : 5.2))
      quad(stone, w, 0, w.L, B, GZ, 0.05)
      for (const [z, h] of D ? [[2, 0.09], [3.5, 0.12], [4.2, 0.08], [4.9, 0.08], [5.6, 0.08], [6.3, 0.1]] : [[3.5, 0.2]]) quad(flat, w, 0, w.L, z - h / 2, z + h / 2, 0.05)
      for (let j = 0; j <= n; j++) { const s = Math.min(w.L - 0.1, Math.max(0.1, (w.L * j) / n)); D ? box(flat, w, s - 0.08, s + 0.08, GZ, Z, 0.14) : quad(flat, w, s - 0.13, s + 0.13, GZ, Z, 0.07) }
      // the crossed timber arches just inside, seen through the glass
      if (D) for (let j = 0; j < (w.L > 12 ? 2 : 1); j++) { const s = w.L > 12 ? w.L * (0.28 + 0.44 * j) : w.L / 2; for (const d of [-1, 1]) for (let q = 0; q < 4; q++) { const f = (t: number): P2 => [s + d * (-3.6 + 6.4 * t), GZ + 6 * Math.sin((t * Math.PI) / 2)]; bar(w, f(q / 4), f((q + 1) / 4), 0.24, 0.03, slate) } }
      box(flat, w, -0.25, w.L + 0.25, Z, Z + 0.25, 0.25, { bottom: true })
      const o: XY[] = [w.xy(-0.0, 0.0), w.xy(w.L, 0.0)], rg: XY[] = i === 0 ? [[mx, y0 + 5], [mx, y0 + 5]] : i === 2 ? [[mx, y1 - 5], [mx, y1 - 5]] : i === 1 ? [[mx, y0 + 5], [mx, y1 - 5]] : [[mx, y1 - 5], [mx, y0 + 5]]
      const z = Z + 0.25; i % 2 ? up(flat, [...o[0], z], [...o[1], z], [...rg[1], z + 1.1], [...rg[0], z + 1.1]) : up(flat, [...o[0], z], [...o[1], z], [...rg[0], z + 1.1])
    })
  }

  await writeLod('dur-perkins-library', 'Perkins, Bostock and Rubenstein Libraries', [
    { part: stone, material: DUKE.stone }, { part: lime, material: DUKE.lime }, { part: slate, material: DUKE.slate },
    { part: flat, material: finish('zinc-roof', 0xc4c9ca) }, { part: win, material: PALETTE.window }, { part: warm, material: finish('oak', 0xb98a56) },
  ], {}, D)
  console.log(Object.entries({ stone, lime, slate, flat, win, warm }).map(([n, p]) => `${n}:${p.triangles}`).join(' '))
}

if (import.meta.main) { await build(false); await build(true) }
