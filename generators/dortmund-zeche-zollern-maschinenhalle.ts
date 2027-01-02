/**
 * Maschinenhalle of the colliery Zeche Zollern II/IV, Dortmund-Bövinghausen
 * (1902-03, portal by Bruno Möhring; LWL industrial museum). Low and detail models.
 *
 * Frame: x along the hall (east), y north, z up, metres; the portal faces -y.
 * Bearing 31.24 from the OSM long side. Origin: axis of the transept, 1.1 m west
 * and 0.3 m south of the centroid of the OSM outline (7.3354196 E, 51.5179159 N).
 * z = 0 is 123.05 m above sea level, the lowest map terrain below the hall.
 *
 * One model: way/53555622 alone. The boiler house (way/53555623) stands about
 * 5 m east across an alley and is not joined above ground; the winding towers,
 * shaft hall, administration, workshop and the small wash house stand apart.
 * The hoisting ropes to the south winding tower are left out.
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/53555622.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Wikimedia Commons photos, all after the frame was repainted green:
 *  - DO Zollern Maschinenhalle Portal.jpg — ZornigeAmeise2017, CC BY-SA 4.0 (2017-11-14)
 *    https://commons.wikimedia.org/wiki/File:DO_Zollern_Maschinenhalle_Portal.jpg
 *  - DO Zollern Maschinenhalle.jpg — ZornigeAmeise2017, CC BY-SA 4.0 (2017-11-14)
 *    https://commons.wikimedia.org/wiki/File:DO_Zollern_Maschinenhalle.jpg
 *  - DO-Zeche Zollern-Maschinenhalle 01.jpg — Dat doris, CC BY-SA 4.0 (2018-08-18)
 *    https://commons.wikimedia.org/wiki/File:DO-Zeche_Zollern-Maschinenhalle_01.jpg
 *  - Dortmund - Zeche Zollern24 - Kühlturmgelände+Maschinenhalle+Toilettengebäude+Schacht4+Grubenlüfter 01 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_K%C3%BChlturmgel%C3%A4nde+Maschinenhalle+Toilettengeb%C3%A4ude+Schacht4+Grubenl%C3%BCfter_01_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle (Zollern Schacht2) 01 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_(Zollern_Schacht2)_01_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle (Zollern Schacht2) 02 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_(Zollern_Schacht2)_02_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 01 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_01_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 02 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_02_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 03 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_03_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 04 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_04_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 05 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_05_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 06 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_06_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 07 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_07_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 09 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_09_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 10 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_10_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 11 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_11_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 12 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_12_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle 13 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-11-21)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle_13_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle+Zentralplatz (Zollern Schacht2) 01 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-03-29)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle+Zentralplatz_(Zollern_Schacht2)_01_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Maschinenhalle+Zentralplatz+Kesselhaus1 01 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-11-21)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Maschinenhalle+Zentralplatz+Kesselhaus1_01_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Zentralplatz+Maschinenhalle 01 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-11-21)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Zentralplatz+Maschinenhalle_01_ies.jpg
 *  - Dortmund - Zeche Zollern24 - Zentralplatz+Schacht2+Maschinenhalle 01 ies.jpg — Frank Vincentz, CC BY-SA 3.0 (2014-11-21)
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Zeche_Zollern24_-_Zentralplatz+Schacht2+Maschinenhalle_01_ies.jpg
 *  - Dortmund-Lütgendortmund-Zeche Zollern DSC1521.jpg — Rainer Halama, CC BY-SA 4.0 (2019-11-09)
 *    https://commons.wikimedia.org/wiki/File:Dortmund-L%C3%BCtgendortmund-Zeche_Zollern_DSC1521.jpg
 *  - Eingangsportal Machinenhalle Zeche Zollern Dortmund.JPG — User:Itti, CC BY-SA 4.0 (2018-08-18)
 *    https://commons.wikimedia.org/wiki/File:Eingangsportal_Machinenhalle_Zeche_Zollern_Dortmund.JPG
 *  - Eingangstor zur Maschinenhalle der Zeche Zollern.jpg — GZagatta, CC BY-SA 4.0 (2022-11-20)
 *    https://commons.wikimedia.org/wiki/File:Eingangstor_zur_Maschinenhalle_der_Zeche_Zollern.jpg
 *  - Nordrhein-Westfalen, Dortmund, Zeche Zollern NIK 6418.jpg — Nightflyer, CC BY 4.0 (2019-04-06)
 *    https://commons.wikimedia.org/wiki/File:Nordrhein-Westfalen,_Dortmund,_Zeche_Zollern_NIK_6418.jpg
 *  - WLM-DE-NW-2018-Dortmund-Bövinghausen-Zeche Zollern-9880.jpg — Rainer Halama, CC BY-SA 4.0 (2018-07-01)
 *    https://commons.wikimedia.org/wiki/File:WLM-DE-NW-2018-Dortmund-B%C3%B6vinghausen-Zeche_Zollern-9880.jpg
 *  - Zeche Zollern - Maschinenhalle (01).jpg — © 1971markus, CC BY-SA 4.0 (2018-08-18)
 *    https://commons.wikimedia.org/wiki/File:Zeche_Zollern_-_Maschinenhalle_(01).jpg
 *  - Zeche Zollern - Maschinenhalle (02).jpg — © 1971markus, CC BY-SA 4.0 (2018-08-18)
 *    https://commons.wikimedia.org/wiki/File:Zeche_Zollern_-_Maschinenhalle_(02).jpg
 *  - Zeche Zollern - Maschinenhalle (03).jpg — © 1971markus, CC BY-SA 4.0 (2018-08-18)
 *    https://commons.wikimedia.org/wiki/File:Zeche_Zollern_-_Maschinenhalle_(03).jpg
 *  - Zeche Zollern - Maschinenhalle (04).jpg — © 1971markus, CC BY-SA 4.0 (2018-08-18)
 *    https://commons.wikimedia.org/wiki/File:Zeche_Zollern_-_Maschinenhalle_(04).jpg
 *  - Zeche Zollern - Maschinenhalle (05).jpg — © 1971markus, CC BY-SA 4.0 (2018-08-18)
 *    https://commons.wikimedia.org/wiki/File:Zeche_Zollern_-_Maschinenhalle_(05).jpg
 *  - Zeche Zollern - Maschinenhalle (06).jpg — © 1971markus, CC BY-SA 4.0 (2018-08-18)
 *    https://commons.wikimedia.org/wiki/File:Zeche_Zollern_-_Maschinenhalle_(06).jpg
 *  - Zeche Zollern - Maschinenhalle (07).jpg — © 1971markus, CC BY-SA 4.0 (2018-08-18)
 *    https://commons.wikimedia.org/wiki/File:Zeche_Zollern_-_Maschinenhalle_(07).jpg
 *  - Zeche Zollern Maschinenhalle Eingang NW.jpg — Arnoldius, CC BY-SA 4.0 (2016-09-21)
 *    https://commons.wikimedia.org/wiki/File:Zeche_Zollern_Maschinenhalle_Eingang_NW.jpg
 *  - Zeche Zollern Maschinenhalle Eingang SW.jpg — Arnoldius, CC BY-SA 4.0 (2016-09-21)
 *    https://commons.wikimedia.org/wiki/File:Zeche_Zollern_Maschinenhalle_Eingang_SW.jpg
 *
 * Measured (LoD2, surface model, orthophoto): walls 97.0 x 22.7 m, transept
 *    19.9 m wide and 27.8 m deep, roof edges, ridges (143.8 and 143.7 m), roof
 *    slopes, ridge lanterns, chimney plan and top, annex plan and height. The OSM
 *    outline follows the roof and reaches 2 m too far east; the survey is used.
 *    LoD2 carries the transept gable over the annex; photos show it does not.
 * Read from photos: every bay, post, brace and window (frontal photo of 2014,
 *    scaled by the wall width), the great arches (semi-ellipses, 13.5 x 5.1 m),
 *    portal, steps, mast spacing (6.8 and 2.3 m off the axis), rope ports.
 * Estimated: depths of posts and braces (somewhat bolder than built), depth of
 *    the porch 1.5 m, mast depth 0.9 m, roof thickness.
 * Seen only at a slant or not at all: the east end below 5 m (no door drawn), west
 *    side of the annex, brick under the windows at the far north-east.
 * Simplified: the grapes and leaves of the leaded glass as a mosaic of
 *    blue-green, red, gold and white panes, the canopy ornament as nested half
 *    rounds; roofing and steel share one slate colour to keep six materials. No clock: none shows on the outside in any photo.
 * Colours: photos 053, 054 (2018) and 023, 029 (2014).
 * Night: a photo of 2018-07-01 shows the hall lit inside and weak uplights on
 *    the south wall: windows glow, the brick there has a low floodlight share.
 * Ground: doors and steps stand on the map terrain at their own wall; the lowest
 *    treads are lifted to 0.6 m to clear its humps, walls run down to 0.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { at, block, box, face, flat, panel, poly, type Face, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

const ID = 'dortmund-zeche-zollern-maschinenhalle'

// ===== Measures (metres; z = 0 is 123.05 m above sea level) ====================
const XW = -49, XE = 48, YS = -11.35, YN = 11.35 // main hall walls
const GX = 10, GS = -14, GN = 13.8 // transept walls
const RIDGE = 20.75, PITCH = 0.5494, EAVE = 12.65 // main roof: ridge, slope, half-width of the roof
const GR = 20.65, GP = 0.62, GE = 11.05 // transept roof
const TH = 0.3 // roof thickness
const PL = 2.0 // top of the brick plinth
const LV = [PL, 5.05, 8.05, 11.0, 13.95] // frame levels, the same all round the hall
const hMain = (y: number) => RIDGE - PITCH * Math.abs(y)
const hGab = (x: number) => GR - GP * Math.abs(x)
const WT = hMain(YS) - TH + 0.08 // top of the long walls, just inside the roof slab
const S_POSTS = [-49, -45, -39.95, -37.45, -32.4, -28.4, -23.55, -18.7, -13.8, -10, 10, 13.8, 18.75, 23.7, 28.65, 33.6, 38.55, 43.5, 48]
type Fn = (s: number) => number

export function build(detail: boolean) {
  const brick = new Part(), steel = new Part(), win = new Part(), roof = steel, stone = new Part(), amber = new Part(), teal = new Part()

  // ----- small tools -------------------------------------------------------------
  /** Wall piece between two verticals with sloping foot and head. */
  const strip = (part: Part, F: Face, s0: number, s1: number, b0: number, b1: number, t0: number, t1: number, d = 0) => {
    const q: V3[] = [F.P(s0, b0, d), F.P(s1, b1, d), F.P(s1, t1, d), F.P(s0, t0, d)]
    if (t0 - b0 < 1e-3) q.splice(3, 1)
    else if (t1 - b1 < 1e-3) q.splice(2, 1)
    if (q.length >= 3 && s1 - s0 > 1e-4) poly(part, q, [F.n[0], F.n[1], 0])
  }
  /** A flat bar lying on a face from (s, z) to (s, z): front and two edges; e closes the ends. */
  const strap = (part: Part, F: Face, a: XY, b: XY, w: number, d: number, e = false) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m: XY = [-u[1] * w / 2, u[0] * w / 2]
    const p = (c: XY, k: number, o: number) => F.P(c[0] + m[0] * k, c[1] + m[1] * k, o)
    poly(part, [p(a, -1, d), p(b, -1, d), p(b, 1, d), p(a, 1, d)], [F.n[0], F.n[1], 0])
    for (const k of [-1, 1]) poly(part, [p(a, k, 0), p(b, k, 0), p(b, k, d), p(a, k, d)], [F.t[0] * m[0] * k, F.t[1] * m[0] * k, m[1] * k])
    if (e) for (const [c, k] of [[a, -1], [b, 1]] as [XY, number][]) poly(part, [p(c, -1, 0), p(c, 1, 0), p(c, 1, d), p(c, -1, d)], [F.t[0] * u[0] * k, F.t[1] * u[0] * k, u[1] * k])
  }
  /** A bead with slanting flanks, for relief that has to catch the light head-on. */
  const bead = (part: Part, F: Face, a: XY, b: XY, w: number, d: number) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m: XY = [-u[1] * w / 2, u[0] * w / 2]
    const p = (c: XY, k: number, o: number) => F.P(c[0] + m[0] * k, c[1] + m[1] * k, o)
    for (const k of [-1, 1]) poly(part, [p(a, k, 0), p(b, k, 0), p(b, 0, d), p(a, 0, d)], [F.t[0] * m[0] * k + F.n[0] * 0.01, F.t[1] * m[0] * k + F.n[1] * 0.01, m[1] * k])
    for (const [c, k] of [[a, -1], [b, 1]] as [XY, number][]) poly(part, [p(c, -1, 0), p(c, 1, 0), p(c, 0, d)], [F.t[0] * u[0] * k, F.t[1] * u[0] * k, u[1] * k])
  }
  const cross = (F: Face, s0: number, s1: number, z0: number, z1: number, w: number, d: number) => { strap(steel, F, [s0, z0], [s1, z1], w, d); strap(steel, F, [s0, z1], [s1, z0], w, d) }
  type Arch = { c: number; a: number; sill: number; spring: number; rise: number }
  const N = detail ? 14 : 8
  const arc = (w: Arch, n = N, g = 0): XY[] => Array.from({ length: n + 1 }, (_: unknown, k: number): XY => [w.c - (w.a + g) * Math.cos((Math.PI * k) / n), w.spring + (w.rise + g) * Math.sin((Math.PI * k) / n)])
  const headAt = (w: Arch, s: number) => { const t = (s - w.c) / w.a; return Math.abs(t) >= 1 ? w.spring : w.spring + w.rise * Math.sqrt(1 - t * t) }
  const halfAt = (w: Arch, z: number) => (z <= w.spring ? w.a : w.a * Math.sqrt(Math.max(0, 1 - ((z - w.spring) / w.rise) ** 2)))
  /** Wall from s0 to s1, foot z0, head top(s) (straight between the breaks), with one arched opening. */
  const archWall = (F: Face, s0: number, s1: number, z0: number, top: Fn, w: Arch, brk: number[] = []) => {
    const run = (a: number, b: number) => { const c = [a, ...brk.filter((s: number) => s > a + 1e-3 && s < b - 1e-3), b]; for (let i = 0; i + 1 < c.length; i++) strip(brick, F, c[i], c[i + 1], z0, z0, top(c[i]), top(c[i + 1])) }
    if (!detail) { run(s0, s1); return }
    run(s0, w.c - w.a); run(w.c + w.a, s1)
    if (w.sill > z0) strip(brick, F, w.c - w.a, w.c + w.a, z0, z0, w.sill, w.sill)
    const p = arc(w)
    for (let i = 0; i < N; i++) strip(brick, F, p[i][0], p[i + 1][0], p[i][1], p[i + 1][1], top(p[i][0]), top(p[i + 1][0]))
  }
  /** Glass, reveal, rim and bars of an arched window. bold: mullions; fine: thin bars. */
  const G = 0.22
  const glaze = (F: Face, w: Arch, o: { bold: number[]; fine?: number[]; trans: number[]; fineT?: number[]; sillAt?: Fn; rim?: number }) => {
    const p = arc(w), d = detail ? -G : 0.06, nn: V3 = [F.n[0], F.n[1], 0], foot = o.sillAt
    if (foot) {
      // finer steps along the foot, the head following the same chords as the wall
      const hd: Fn = (s: number) => { for (let i = 0; i < N; i++) if (s <= p[i + 1][0] + 1e-6) { const t = (s - p[i][0]) / (p[i + 1][0] - p[i][0]); return p[i][1] + (p[i + 1][1] - p[i][1]) * t } return p[N][1] }
      const ss = [...p.map((q: XY) => q[0]), ...[-4.05, -3.99, -3.3, -2.5, -1.7, -0.8, 0, 0.8, 1.7, 2.5, 3.3, 3.99, 4.05].map((k: number) => w.c + k)].sort((a: number, b: number) => a - b)
      for (let i = 0; i + 1 < ss.length; i++) strip(win, F, ss[i], ss[i + 1], foot(ss[i] + 1e-4), foot(ss[i + 1] - 1e-4), hd(ss[i]), hd(ss[i + 1]), d)
    }
    else { panel(win, F, { s0: w.c - w.a, s1: w.c + w.a, z0: w.sill, z1: w.spring }, d); poly(win, p.map((q: XY) => F.P(q[0], q[1], d)), nn) }
    const r = o.rim ?? 0.14, q = arc(w, N, r), D = detail ? 0.1 : 0.14
    if (detail || w.a > 4) for (let i = 0; i < N; i++) {
      const [a, b, c, e] = [p[i], p[i + 1], q[i + 1], q[i]], m: XY = [(a[0] + b[0]) / 2 - w.c, (a[1] + b[1]) / 2 - w.spring + 0.01]
      poly(steel, [F.P(a[0], a[1], D), F.P(b[0], b[1], D), F.P(c[0], c[1], D), F.P(e[0], e[1], D)], nn)
      if (detail) poly(steel, [F.P(e[0], e[1], 0), F.P(c[0], c[1], 0), F.P(c[0], c[1], D), F.P(e[0], e[1], D)], [F.t[0] * m[0], F.t[1] * m[0], m[1]])
      poly(steel, [F.P(a[0], a[1], d), F.P(b[0], b[1], d), F.P(b[0], b[1], D), F.P(a[0], a[1], D)], [-F.t[0] * m[0], -F.t[1] * m[0], -m[1]])
    }
    if (detail || w.a > 4) for (const k of [0, 1]) poly(steel, [F.P(q[k ? N : 0][0], w.spring, 0), F.P(q[k ? N : 0][0], w.spring, D), F.P(p[k ? N : 0][0], w.spring, D), F.P(p[k ? N : 0][0], w.spring, 0)], [0, 0, -1])
    if (detail) {
      for (const k of [-1, 1]) poly(steel, [F.P(w.c + k * w.a, foot ? foot(w.c + k * w.a) : w.sill, -G), F.P(w.c + k * w.a, foot ? foot(w.c + k * w.a) : w.sill, 0), F.P(w.c + k * w.a, w.spring, 0), F.P(w.c + k * w.a, w.spring, -G)], [-F.t[0] * k, -F.t[1] * k, 0])
      if (!foot) poly(steel, [F.P(w.c - w.a, w.sill, -G), F.P(w.c + w.a, w.sill, -G), F.P(w.c + w.a, w.sill, 0), F.P(w.c - w.a, w.sill, 0)], [0, 0, 1])
    }
    const vert = (s: number, bw: number, bd: number) => { const h = Math.min(headAt(w, s - bw / 2), headAt(w, s + bw / 2)); box(steel, F, s - bw / 2, s + bw / 2, foot ? Math.min(foot(s - bw / 2), foot(s + bw / 2)) : w.sill, h, d, d + bd, 'tb') }
    const hor = (z: number, bw: number, bd: number) => { const h = halfAt(w, z + bw / 2); box(steel, F, w.c - h, w.c + h, z - bw / 2, z + bw / 2, d, d + bd, 'lr') }
    for (const s of o.bold) vert(s, detail ? 0.12 : 0.2, detail ? 0.16 : 0.1)
    for (const z of o.trans) hor(z, detail ? 0.14 : 0.22, detail ? 0.17 : 0.11)
    if (detail) { for (const s of o.fine ?? []) vert(s, 0.036, 0.09); for (const z of o.fineT ?? []) hor(z, 0.036, 0.1) }
  }
  const post = (F: Face, s: number, w: number, z0: number, z1: number, d = 0.2, d0 = 0) => box(steel, F, s - w / 2, s + w / 2, z0, z1, d0, d, 'tb')
  /** Brick plinth with its pale cap. */
  const plinth = (F: Face, s0: number, s1: number, z = PL) => { box(brick, F, s0, s1, 0, z - 0.14, 0, 0.14, 'tb'); box(stone, F, s0 - 0.06, s1 + 0.06, z - 0.14, z, 0, 0.22) }
  /** A bay of crossed braces over the frame levels. */
  const kBay = (F: Face, s0: number, s1: number, z0 = PL, top = WT) => {
    const m = (s0 + s1) / 2, z = [z0, ...LV.filter((v: number) => v > z0 + 0.1), top].filter((v: number) => v <= top)
    for (let i = 0; i + 1 < z.length; i++) if (z[i + 1] - z[i] > 2) cross(F, s0, s1, z[i], z[i + 1], detail ? 0.15 : 0.24, detail ? 0.1 : 0.14)
    if (detail) { strap(steel, F, [m, z0], [m, top], 0.09, 0.07); for (const v of z.slice(1, -1)) strap(steel, F, [s0, v], [s1, v], 0.09, 0.07) }
  }
  const wing: Fn = () => WT

  // ----- roofs -------------------------------------------------------------------
  const X0 = XW - 1.2, X1 = XE + 1.2, Y0 = GS - 1.3, Y1 = GN + 1.3, yv = (GR - RIDGE) / -PITCH, e0 = hMain(EAVE)
  for (const sy of [-1, 1]) {
    const g = sy < 0 ? Y0 : Y1, up: V3 = [0, 0, 1]
    for (const [x, sx] of [[X0, -1], [X1, 1]]) {
      poly(roof, [[x, sy * EAVE, e0], [sx * GE, sy * EAVE, e0], [0, sy * yv, GR], [0, 0, RIDGE], [x, 0, RIDGE]], up)
      poly(roof, [[0, sy * yv, GR], [sx * GE, sy * EAVE, e0], [sx * GE, g, e0], [0, g, GR]], up)
      // fascias
      poly(steel, [[x, sy * EAVE, e0 - TH], [sx * GE, sy * EAVE, e0 - TH], [sx * GE, sy * EAVE, e0], [x, sy * EAVE, e0]], [0, sy, 0])
      poly(steel, [[x, sy * EAVE, e0 - TH], [x, 0, RIDGE - TH], [x, 0, RIDGE], [x, sy * EAVE, e0]], [sx, 0, 0])
      poly(steel, [[0, g, GR - TH], [sx * GE, g, e0 - TH], [sx * GE, g, e0], [0, g, GR]], [0, sy, 0])
      poly(steel, [[sx * GE, sy * EAVE, e0 - TH], [sx * GE, g, e0 - TH], [sx * GE, g, e0], [sx * GE, sy * EAVE, e0]], [sx, 0, 0])
      // soffits
      const dn: V3 = [0, 0, -1], z = (y: number) => hMain(y) - TH, q = (a: number) => hGab(a) - TH, wx = sx < 0 ? XW : XE, wg = sy < 0 ? GS : GN
      poly(steel, [[x, sy * EAVE, z(EAVE)], [x, 0, z(0)], [wx - sx * 0.1, 0, z(0)], [wx - sx * 0.1, sy * EAVE, z(EAVE)]], dn)
      poly(steel, [[wx - sx * 0.1, sy * EAVE, z(EAVE)], [sx * GE, sy * EAVE, z(EAVE)], [sx * 9.8, sy * 11.24, z(11.24)], [wx - sx * 0.1, sy * 11.24, z(11.24)]], dn)
      poly(steel, [[0, g, q(0)], [sx * GE, g, q(GE)], [sx * GE, wg - sy * 0.1, q(GE)], [0, wg - sy * 0.1, q(0)]], dn)
      poly(steel, [[sx * GE, wg - sy * 0.1, q(GE)], [sx * 9.8, wg - sy * 0.1, q(9.8)], [sx * 9.8, sy * 11.24, q(9.8)], [sx * GE, sy * EAVE, q(GE)]], dn)
      if (detail) {
        // zinc gutters along the eaves
        const F = sy < 0 ? face([x, -EAVE], [sx * GE, -EAVE]) : face([sx * GE, EAVE], [x, EAVE]), L = F.L
        const R = F.n[1] * sy > 0 ? F : face(F.P(F.L, 0, 0).slice(0, 2) as XY, F.a)
        box(stone, R, 0, L, e0 - 0.2, e0 - 0.02, 0, 0.16, '')
      }
    }
  }
  if (detail) {
    // purlin heads under the overhanging verges
    for (const [sx, wx] of [[-1, XW], [1, XE]]) for (const sy of [-1, 1]) for (const y of [1.4, 3.6, 5.9, 8.1, 10.3, 12.2]) { const z = hMain(y) - TH; block(steel, Math.min(wx, wx + sx * 1.02), Math.max(wx, wx + sx * 1.02), sy * y - 0.13, sy * y + 0.13, z - 0.34, z + 0.05, 't') }
    for (const [sy, wy] of [[-1, GS], [1, GN]]) for (const sx of [-1, 1]) for (const x of [1.9, 3.9, 5.9, 7.9, 9.8]) { const z = hGab(x) - TH; block(steel, sx * x - 0.12, sx * x + 0.12, Math.min(wy, wy + sy * 1.1), Math.max(wy, wy + sy * 1.1), z - 0.3, z + 0.05, 't') }
    // ribs across the roofing, as the seams with their snow hooks
    for (const x of S_POSTS.filter((v: number) => v > XW && v < XE && Math.abs(v) > 11)) for (const sy of [-1, 1]) {
      const a = Math.abs(x) > 13 && ((x > 13.7 && x < 38.6) || (x < -13.7 && x > -37.5)) ? 1.4 : 0.02, b = EAVE - 0.05, w = 0.05
      const P = (y: number, dx: number, h: number): V3 => [x + dx, sy * y, hMain(y) + h]
      poly(roof, [P(a, -w, 0), P(b, -w, 0), P(b, 0, 0.07), P(a, 0, 0.07)], [-1, 0, 0.4]); poly(roof, [P(a, w, 0), P(b, w, 0), P(b, 0, 0.07), P(a, 0, 0.07)], [1, 0, 0.4])
      poly(roof, [P(b, -w, 0), P(b, w, 0), P(b, 0, 0.07)], [0, sy, 0])
    }
  }
  // ridge lanterns with their louvres
  for (const [a, b] of [[-37.45, -13.8], [13.8, 38.55]]) {
    const hb = 1.3, zt = 21.35, o = 0.85, ro = 1.72, rz = 22.1, re = 21.42, t = 0.14
    for (const sy of [-1, 1]) {
      const F = sy < 0 ? face([a, -hb], [b, -hb]) : face([b, hb], [a, hb]), zb = hMain(hb) - 0.05
      panel(steel, F, { s0: 0, s1: F.L, z0: zb, z1: zt + 0.1 }, 0)
      if (detail) {
        for (let k = 0; k < 4; k++) box(brick, F, 0, F.L, zb + 0.28 + k * 0.27, zb + 0.42 + k * 0.27, 0, 0.1, 'lr')
        for (let k = 0, n = 10; k <= n; k++) { const s = Math.min(F.L - 0.08, Math.max(0.08, (k * F.L) / n)); box(steel, F, s - 0.08, s + 0.08, zb, zt + 0.1, 0, 0.17, 'tb') }
      } else box(brick, F, 0.3, F.L - 0.3, zb + 0.35, zt - 0.1, 0, 0.1)
      poly(roof, [[a - o, sy * ro, re], [b + o, sy * ro, re], [b + o, 0, rz], [a - o, 0, rz]], [0, 0, 1])
      poly(steel, [[a - o, sy * ro, re - t], [b + o, sy * ro, re - t], [b + o, 0, rz - t], [a - o, 0, rz - t]], [0, 0, -1])
      poly(steel, [[a - o, sy * ro, re - t], [b + o, sy * ro, re - t], [b + o, sy * ro, re], [a - o, sy * ro, re]], [0, sy, 0])
      for (const [x, n] of [[a - o, -1], [b + o, 1]]) poly(steel, [[x, sy * ro, re - t], [x, 0, rz - t], [x, 0, rz], [x, sy * ro, re]], [n, 0, 0])
    }
    for (const [x, n] of [[a, -1], [b, 1]]) poly(steel, [[x, 0, RIDGE - 0.05], [x, -hb, hMain(hb) - 0.05], [x, -hb, 21.45], [x, 0, 21.99], [x, hb, 21.45], [x, hb, hMain(hb) - 0.05]], [n, 0, 0])
  }

  // ----- long walls ----------------------------------------------------------------
  const wingWin = (F: Face, s0: number, s1: number, gate = false) => {
    const c = (s0 + s1) / 2, h = (s1 - s0) / 2, w: Arch = { c, a: h - 0.2, sill: LV[1], spring: LV[3], rise: 1.45 }
    archWall(F, s0, s1, 0, wing, w)
    glaze(F, w, { bold: [c - h / 2, c, c + h / 2].slice(...(detail ? [0, 3] : [1, 2])), trans: detail ? [LV[2], LV[3]] : [LV[2]], fine: [-5, -4, -2, -1, 1, 2, 4, 5].map((k: number) => c + (k * h) / 6), fineT: [5.65, 6.25, 6.85, 7.45, 8.64, 9.23, 9.82, 10.41, 11.7] })
    box(steel, F, s0 + 0.1, s1 - 0.1, LV[1] - 0.14, LV[1], 0, 0.12, 'lr')
    if (detail) for (const k of [-0.5, 0, 0.5]) {
      if (!gate) strap(steel, F, [c + k * h, PL], [c + k * h, LV[1] - 0.14], 0.08, 0.07)
      strap(steel, F, [c + k * h, headAt(w, c + k * h) + 0.1], [c + k * h, WT], 0.08, 0.07)
    }
    if (gate) {
      // the green double door under the last window (photo of 2018)
      const g0 = 0.85
      box(steel, F, s0 + 0.2, s1 - 0.2, 0, LV[1] - 0.14, 0, detail ? 0.1 : 0.12, 'tb')
      if (detail) { for (const k of [-0.93, 0, 0.93]) box(steel, F, c + k * h - 0.05, c + k * h + 0.05, g0, LV[1] - 0.14, 0.1, 0.17, 'b'); for (const k of [-0.13, 0.13]) box(stone, F, c + k * h - 0.04, c + k * h + 0.04, g0 + 1, g0 + 2.5, 0.1, 0.18) }
    }
  }
  /** Bay kinds along a wall, west to east: k braces, w window, g window over a gate, r rope ports, b blank. */
  const long = (south: boolean, x0: number, x1: number, kinds: string) => {
    const F = south ? face([x0, YS], [x1, YS]) : face([x1, YN], [x0, YN]), at_ = (x: number) => (south ? x - x0 : x1 - x)
    const P = S_POSTS.filter((x: number) => x >= x0 && x <= x1)
    ;[...kinds].forEach((k: string, i: number) => {
      const a = Math.min(at_(P[i]), at_(P[i + 1])), b = Math.max(at_(P[i]), at_(P[i + 1])), c = (a + b) / 2
      if (k === 'w' || k === 'g') { wingWin(F, a, b, k === 'g'); return }
      panel(brick, F, { s0: a, s1: b, z0: 0, z1: WT }, 0)
      if (k === 'k') kBay(F, a, b)
      else if (detail) for (const v of LV.slice(1, 4)) strap(steel, F, [a, v], [b, v], 0.09, 0.07)
      if (k === 'r') for (const z of [LV[1] + 0.6, LV[3] + 0.6]) {
        // iron covers of the old hoisting-rope ports
        const n = detail ? 12 : 6, o = Array.from({ length: n }, (_: unknown, j: number): XY => [c + 0.62 * Math.cos((2 * Math.PI * j) / n), z + 0.5 * Math.sin((2 * Math.PI * j) / n)])
        poly(roof, o.map((p: XY) => F.P(p[0], p[1], 0.14)), [F.n[0], F.n[1], 0])
        o.forEach((p: XY, j: number) => { const q = o[(j + 1) % n]; poly(roof, [F.P(p[0], p[1], 0), F.P(q[0], q[1], 0), F.P(q[0], q[1], 0.14), F.P(p[0], p[1], 0.14)], [F.t[0] * (p[0] + q[0] - 2 * c), F.t[1] * (p[0] + q[0] - 2 * c), p[1] + q[1] - 2 * z]) })
      }
      if (k === 'r' && detail) for (const e of [-0.66, 0.66]) strap(steel, F, [c + e, PL], [c + e, WT], 0.09, 0.08)
    })
    P.forEach((x: number) => { if (Math.abs(x) > GX && x > XW && x < XE) { post(F, at_(x), detail ? 0.3 : 0.4, PL, WT, 0.2, -G); if (detail) { const s = at_(x); poly(steel, [F.P(s - 0.13, WT - 1.0, 0.2), F.P(s + 0.13, WT - 1.0, 0.2), F.P(s + 0.13, WT - 0.35, 1.0), F.P(s - 0.13, WT - 0.35, 1.0)], [F.n[0], F.n[1], -1]); for (const e of [-1, 1]) poly(steel, [F.P(s + 0.13 * e, WT - 1.0, 0.2), F.P(s + 0.13 * e, WT - 0.35, 1.0), F.P(s + 0.13 * e, WT + 0.05, 0.2)], [F.t[0] * e, F.t[1] * e, 0]) ; poly(steel, [F.P(s - 0.13, WT - 0.35, 1.0), F.P(s + 0.13, WT - 0.35, 1.0), F.P(s + 0.13, WT + 0.05, 0.2), F.P(s - 0.13, WT + 0.05, 0.2)], [F.n[0], F.n[1], 1]) } } })
    if (x0 === XW) { const s = at_(XW); box(steel, F, Math.min(s, Math.abs(s - 0.3)), Math.max(s, Math.abs(s - 0.3)), PL, WT, 0, 0.22, 'tb') }
    if (x1 === XE) { const s = at_(XE); box(steel, F, Math.min(s, Math.abs(s - 0.3)), Math.max(s, Math.abs(s - 0.3)), PL, WT, 0, 0.22, 'tb') }
    const gate = kinds.indexOf('g')
    if (gate >= 0) { const a = at_(P[gate]), b = at_(P[gate + 1]); plinth(F, 0, a + 0.05); plinth(F, b - 0.05, F.L) } else plinth(F, 0, F.L)
    if (detail) for (const x of [28.65, -28.4, XW + 0.18, XE - 0.18]) if (x > x0 && x < x1) { const s = at_(x), D = 0.2; box(stone, F, s - 0.07, s + 0.07, 0.1, WT - 0.6, D, D + 0.17); box(stone, F, s - 0.07, s + 0.07, WT - 0.78, WT - 0.6, D + 0.17, EAVE - 11.35 + 0.1) ; box(stone, F, s - 0.07, s + 0.07, WT - 0.6, e0 - 0.15, EAVE - 11.35 - 0.06, EAVE - 11.35 + 0.1) }
  }
  long(true, XW, -GX, 'krbrkwwwk')
  long(true, GX, XE, 'kwwwwwgk')
  long(false, GX, XE, 'kwwwwwwk')
  long(false, XW, -GX, 'kwbwkwwwk')

  // chimney on the north side
  {
    const x0 = 17.85, x1 = 19.7, y1 = 13.6
    block(brick, x0 - 0.13, x1 + 0.13, 11.0, y1 + 0.1, 0, 8.05, 'b'); block(brick, x0, x1, 11.0, y1, 8.05, 20.75, 'b')
    block(stone, x0 - 0.08, x1 + 0.08, 10.92, y1 + 0.08, 20.75, 20.9)
    if (detail) block(steel, x0 - 0.22, x1 + 0.22, 11.2, y1 + 0.22, 7.95, 8.12)
  }

  // ----- the gabled ends of hall and transept ----------------------------------------
  const BIG = { a: 6.75, sill: LV[1], spring: LV[3], rise: 5.1 }
  /** Window bars shared by the four great arched windows. */
  const bigBars = (c: number, posts: number[]) => {
    const m: number[] = [], f: number[] = []
    for (let i = 0; i + 1 < posts.length; i++) for (const t of [1 / 3, 2 / 3]) m.push(c + posts[i] + (posts[i + 1] - posts[i]) * t)
    for (let i = 0; i + 1 < posts.length; i++) for (const t of [1, 2, 4, 5, 7, 8].map((k: number) => k / 9)) f.push(c + posts[i] + (posts[i + 1] - posts[i]) * t)
    const ok = (s: number) => Math.abs(s - c) < BIG.a - 0.3
    return { bold: detail ? m.filter(ok) : [], fine: f.filter(ok), trans: detail ? [LV[2], LV[3], LV[4]] : [LV[2], LV[3]], fineT: [5.65, 6.25, 6.85, 7.45, 8.64, 9.23, 9.82, 10.41, 11.59, 12.18, 12.77, 13.36, 14.5, 15.05] }
  }
  /** Brick above the arch: verticals and slanting straps (detail). */
  const crown = (F: Face, w: Arch, top: Fn, posts: number[], slant: boolean) => {
    if (!detail) return
    for (let i = 0; i + 1 < posts.length; i++) {
      const a = posts[i], b = posts[i + 1], cut = [a, a + (b - a) / 3, a + (2 * (b - a)) / 3, b]
      for (const s of cut.slice(1, 3)) if (Math.abs(s) < w.a) strap(steel, F, [w.c + s, headAt(w, w.c + s) + 0.12], [w.c + s, top(w.c + s)], 0.08, 0.07)
      if (slant && Math.abs(a + b) < 13) for (let j = 0; j < 3; j++) { const o = a + b < 0, lo = o ? cut[j + 1] : cut[j], hi = o ? cut[j] : cut[j + 1]; if (Math.abs(lo) < w.a - 0.4) strap(steel, F, [w.c + lo, headAt(w, w.c + lo) + 0.1], [w.c + hi, top(w.c + hi) - 0.1], 0.1, 0.09) }
    }
  }

  // transept: south front with the portal, north front over the annex
  for (const south of [true, false]) {
    const F = south ? face([-GX, GS], [GX, GS]) : face([GX, GN], [-GX, GN]), C = GX, w: Arch = { c: C, ...BIG }
    const top: Fn = (s: number) => hGab(s - C) - TH + 0.08, posts = [-7, -4.05, 0, 4.05, 7]
    // portal curves, in s from the axis
    const ringT: Fn = (s: number) => 0.63 + Math.sqrt(5.97 ** 2 - s * s), ringW = 0.44
    const E = { a: 3.55, b: 2.25, z: 3.5 }, FL = 1.05, JW = 2.6
    const elT: Fn = (s: number) => E.z + E.b * Math.sqrt(Math.max(0, 1 - (s / E.a) ** 2)), elB: Fn = (s: number) => E.z - E.b * Math.sqrt(Math.max(0, 1 - (s / E.a) ** 2))
    if (!south) {
      archWall(F, 0, 2 * C, 0, top, w, [C])
      glaze(F, w, bigBars(C, posts))
    } else {
      // side parts with the outer thirds of the window
      const foot: Fn = (s: number) => (Math.abs(s - C) < 4.0 ? ringT(s - C) - 0.05 : LV[1])
      const ta = Math.asin(-(E.z - elB(JW)) / E.b), tb = Math.asin((elT(2.72) - E.z) / E.b)
      const curve = [...new Set([3.55, 2.6, ...Array.from({ length: detail ? 19 : 6 }, (_: unknown, k: number) => Math.round(E.a * Math.cos(ta + ((tb - ta) * k) / (detail ? 18 : 5)) * 1e4) / 1e4)])].filter((u: number) => u >= 2.6).sort((a: number, b: number) => b - a)
      const cuts = detail ? [-6.75, -4.05, ...curve.map((u: number) => -u), -2, -1.3, -0.65, 0, 0.65, 1.3, 2, ...curve.slice().reverse(), 4.05, 6.75] : [-6.75, -4.05, ...curve.map((u: number) => -u), -1.4, 0, 1.4, ...curve.slice().reverse(), 4.05, 6.75]
      if (detail) {
        const p = arc(w)
        strip(brick, F, 0, C - w.a, 0, 0, top(0), top(C - w.a)); strip(brick, F, C + w.a, 2 * C, 0, 0, top(C + w.a), top(2 * C))
        for (let i = 0; i < N; i++) strip(brick, F, p[i][0], p[i + 1][0], p[i][1], p[i + 1][1], top(p[i][0]), top(p[i + 1][0]))
      } else {
        strip(brick, F, 0, C - w.a, 0, 0, top(0), top(C - w.a)); strip(brick, F, C + w.a, 2 * C, 0, 0, top(C + w.a), top(2 * C))
        for (const [a, b] of [[-6.75, 0], [0, 6.75]]) strip(brick, F, C + a, C + b, LV[1] + 1.4, LV[1] + 1.4, top(C + a), top(C + b))
        for (const e of [-1, 1]) { const a = Math.min(e * 6.75, e * 3.55), b = Math.max(e * 6.75, e * 3.55); strip(brick, F, C + a, C + b, 5.0, 5.0, LV[1] + 1.4, LV[1] + 1.4) }
      }
      for (let i = 0; i + 1 < cuts.length; i++) {
        const a = cuts[i], b = cuts[i + 1], o = Math.max(Math.abs(a), Math.abs(b))
        if (o > 4.06) { strip(brick, F, C + a, C + b, 0, 0, LV[1], LV[1]); continue }
        if (o > 3.56) { strip(brick, F, C + a, C + b, 0, 0, 5.0, 5.0); continue }
        if (o > 2.61) { strip(brick, F, C + a, C + b, 0, 0, elB(a), elB(b)); strip(brick, F, C + a, C + b, elT(a), elT(b), ringT(a), ringT(b)) } else strip(stone, F, C + a, C + b, 0, 0, FL, FL)
      }
      glaze(F, w, { ...bigBars(C, posts), sillAt: foot })
      // low: what stands behind the glass panel between the ring and the sill line is the panel itself
    }
    // posts, frame band, braces
    const pw = detail ? 0.28 : 0.38, pd = 0.22, L4 = LV[4]
    for (const s of posts) post(F, C + s, pw, Math.abs(s) < 5 ? (s === 0 ? headAt(w, C) + 0.05 : south ? 2.4 : PL) : south ? 2.4 : PL, top(C + s) - (Math.abs(s) > 0 ? 0.1 : 0.05), pd, 0)
    for (const s of posts.slice(1, 4)) box(steel, F, C + s - pw / 2, C + s + pw / 2, south ? (s === 0 ? ringT(0) - 0.1 : LV[1]) : LV[1], headAt(w, C + s) + 0.1, detail ? -G : 0.06, pd, 'tb')
    for (const e of [-1, 1]) box(steel, F, e < 0 ? -0.22 : 2 * C - 0.3, e < 0 ? 0.3 : 2 * C + 0.22, PL, top(0) - 0.02, 0, pd, 'tb')
    for (const e of [-1, 1]) {
      const a = C + e * 7, b = C + e * 9.85, m = (a + b) / 2, lo = Math.min(a, b), hi = Math.max(a, b), lev = [LV[1], LV[2], LV[3], L4]
      for (let i = 0; i < 3; i++) if (detail) { cross(F, lo, m, lev[i], lev[i + 1], 0.13, 0.1); cross(F, m, hi, lev[i], lev[i + 1], 0.13, 0.1) } else cross(F, lo, hi, lev[i], lev[i + 1], 0.22, 0.14)
      if (detail) { strap(steel, F, [m, LV[1]], [m, top(m) - 0.05], 0.09, 0.07); for (const v of lev.slice(1)) strap(steel, F, [lo, v], [hi, v], 0.09, 0.07); strap(steel, F, [m, L4], [a, 15.3], 0.12, 0.09); strap(steel, F, [m, L4], [b, 14.2], 0.12, 0.09) }
      box(steel, F, lo - 2.95 * (e > 0 ? 1 : 0), hi + 2.95 * (e < 0 ? 1 : 0), 4.88, 5.14, 0, 0.16, 'lr')
      if (south) {
        box(steel, F, e < 0 ? 0 : C + 3.2, e < 0 ? C - 3.2 : 2 * C, PL, 2.45, 0, 0.17)
        // the low row of panels: flared posts, arched heads and crosses
        const cols = [4.05, 5.52, 7, 8.42, 9.85]
        for (let i = 0; i < 4; i++) {
          const p0 = C + e * cols[i], p1 = C + e * cols[i + 1], q0 = Math.min(p0, p1) + 0.12, q1 = Math.max(p0, p1) - 0.12
          cross(F, q0, q1, 2.45, 4.88, detail ? 0.1 : 0.15, detail ? 0.09 : 0.12)
          if (detail) { // arched head: two corner plates
            for (const [x, k] of [[q0, 1], [q1, -1]]) { poly(steel, [F.P(x, 4.88, 0.13), F.P(x, 4.5, 0.13), F.P(x + k * 0.22, 4.76, 0.13), F.P(x + k * 0.58, 4.88, 0.13)], [F.n[0], F.n[1], 0]); for (const [u, v] of [[[x, 4.5], [x + k * 0.22, 4.76]], [[x + k * 0.22, 4.76], [x + k * 0.58, 4.88]]] as [XY, XY][]) poly(steel, [F.P(u[0], u[1], 0), F.P(v[0], v[1], 0), F.P(v[0], v[1], 0.13), F.P(u[0], u[1], 0.13)], [F.t[0] * k * 0.6, F.t[1] * k * 0.6, -0.6]) }
          }
          if (i % 2 === 0) post(F, C + e * cols[i + 1], detail ? 0.2 : 0.26, 2.4, 4.9, 0.17)
        }
        plinth(F, e < 0 ? -0.14 : C + JW, e < 0 ? C - JW : 2 * C + 0.14)
      }
    }
    if (!south) plinth(F, -0.14, 2 * C + 0.14)
    crown(F, w, top, posts, true)

    if (south) {
      // ----- the portal: horseshoe opening, white reveal, glazed screen, canopy --------
      const D1 = 1.5, n = detail ? 18 : 5, S = (u: number, z: number, d: number) => F.P(C + u, z, d)
      const t0 = Math.asin(-(E.z - elB(JW)) / E.b), t1 = Math.asin((elT(2.72) - E.z) / E.b)
      const side = (e: number): XY[] => [[e * JW, FL], ...Array.from({ length: n + 1 }, (_: unknown, k: number): XY => { const t = t0 + ((t1 - t0) * k) / n; return [e * E.a * Math.cos(t), E.z + E.b * Math.sin(t)] })]
      for (const e of [-1, 1]) {
        const p = side(e)
        for (let i = 0; i + 1 < p.length; i++) { const mz = (p[i][1] + p[i + 1][1]) / 2; poly(stone, [S(p[i][0], p[i][1], 0), S(p[i + 1][0], p[i + 1][1], 0), S(p[i + 1][0], p[i + 1][1], -D1), S(p[i][0], p[i][1], -D1)], i === 0 ? [-e, 0, 0] : [-e * p[i][0] * e, 0, (E.z - mz) * 1.5]) }
      }
      poly(stone, [S(-JW, FL, 0.1), S(JW, FL, 0.1), S(JW, FL, -D1), S(-JW, FL, -D1)], [0, 0, 1])
      // canopy: an arched slab from the screen to 0.6 m before the wall
      const cT: Fn = (u: number) => 6.22 - 0.0746 * u * u, cB: Fn = (u: number) => 5.55 - 0.0726 * u * u
      const us = Array.from({ length: (detail ? 20 : 6) + 1 }, (_: unknown, k: number) => -2.82 + (5.64 * k) / (detail ? 20 : 6)), DC = 0.62
      for (let i = 0; i + 1 < us.length; i++) {
        const [a, b] = [us[i], us[i + 1]]
        poly(steel, [S(a, cB(a), DC), S(b, cB(b), DC), S(b, cT(b), DC), S(a, cT(a), DC)], [0, -1, 0])
        poly(steel, [S(a, cT(a), 0), S(b, cT(b), 0), S(b, cT(b), DC), S(a, cT(a), DC)], [0, 0, 1])
        poly(steel, [S(a, cB(a), -D1), S(b, cB(b), -D1), S(b, cB(b), DC), S(a, cB(a), DC)], [0, 0, -1])
        // the arched band on the wall over it
      }
      for (const e of [-1, 1]) { poly(steel, [S(e * 2.82, cB(2.82), 0), S(e * 2.82, cB(2.82), DC), S(e * 2.82, cT(2.82), DC), S(e * 2.82, cT(2.82), 0)], [e, 0, 0]); if (cB(2.72) > elT(2.72)) poly(steel, [S(e * 2.72, elT(2.72) - 0.02, 0), S(e * 2.72, elT(2.72) - 0.02, -D1), S(e * 2.72, cB(2.72) + 0.06, -D1), S(e * 2.72, cB(2.72) + 0.06, 0)], [-e, 0, 0]) }
      const vs = Array.from({ length: (detail ? 24 : 8) + 1 }, (_: unknown, k: number) => -4.05 + (8.1 * k) / (detail ? 24 : 8))
      for (let i = 0; i + 1 < vs.length; i++) {
        const [a, b] = [vs[i], vs[i + 1]], d = 0.2, lo: Fn = (u: number) => ringT(u) - ringW
        poly(steel, [S(a, lo(a), d), S(b, lo(b), d), S(b, ringT(b), d), S(a, ringT(a), d)], [0, -1, 0])
        poly(steel, [S(a, ringT(a), detail ? -G : 0), S(b, ringT(b), detail ? -G : 0), S(b, ringT(b), d), S(a, ringT(a), d)], [0, 0, 1])
        poly(steel, [S(a, lo(a), 0), S(b, lo(b), 0), S(b, lo(b), d), S(a, lo(a), d)], [0, 0, -1])
      }
      // raised frames and whiplash ornament of the four canopy panels
      for (const u of [-2.6, -1.11, 0, 1.11, 2.6]) box(steel, F, C + u - 0.07, C + u + 0.07, cB(u) - 0.04, cT(u) + 0.1, DC, DC + 0.09)
      if (detail) {
        const G2 = face(F.P(0, 0, DC).slice(0, 2) as XY, F.P(F.L, 0, DC).slice(0, 2) as XY), mid: Fn = (u: number) => (cB(u) + cT(u)) / 2
        for (let i = 0; i + 1 < us.length; i++) for (const [f, o] of [[cT, -0.05], [cB, 0.05]] as [Fn, number][]) strap(steel, G2, [C + us[i], f(us[i]) + o], [C + us[i + 1], f(us[i + 1]) + o], 0.09, 0.07)
        // each panel: three nested half rounds with tendrils curling off the outer one
        for (const [a, b] of [[-2.5, -1.2], [-1.02, -0.09], [0.09, 1.02], [1.2, 2.5]]) {
          const m = (a + b) / 2, w = (b - a) / 2, pt = (rx: number, rz: number, an: number): XY => { const u = m + rx * Math.cos(an); return [C + u, mid(u) - 0.19 + rz * Math.sin(an)] }
          for (const [rx, rz, k] of [[0.2, 0.08, 4], [0.42, 0.18, 6], [0.66, 0.28, 8]]) for (let j = 0; j < k; j++) bead(steel, G2, pt(rx * w, rz, (Math.PI * j) / k), pt(rx * w, rz, (Math.PI * (j + 1)) / k), 0.085, 0.09)
          for (const an of [0.12, 0.3, 0.5, 0.7, 0.88]) bead(steel, G2, pt(0.66 * w, 0.28, Math.PI * an), pt(0.9 * w, 0.4, Math.PI * (an + (m < 0 ? 0.09 : -0.09))), 0.085, 0.09)
        }
        // the steel rim of the horseshoe on the brick
        for (const e of [-1, 1]) { const p = side(e).slice(1); for (let i = 0; i + 1 < p.length; i++) { const g = (q: XY): XY => [C + q[0] * 1.012, E.z + (q[1] - E.z) * 1.012]; if (p[i + 1][1] < 5.0 && p[i][1] > 2.5) strap(steel, F, g(p[i]), g(p[i + 1]), 0.09, 0.05) } }
      }
      // posts before the opening, standing on the stair newels
      for (const e of [-1, 1]) box(steel, F, C + e * 2.72 - 0.11, C + e * 2.72 + 0.11, 1.9, cT(2.72) + 0.12, DC - 0.24, DC + 0.02, 'K')
      // screen: glass, then frame bars and doors
      const q = [...side(1), [2.72, cB(2.72)] as XY], hi = us.filter((u: number) => Math.abs(u) < 2.7).reverse().map((u: number): XY => [u, cB(u)]), qq = [...q, ...hi, ...q.slice().reverse().map((p: XY): XY => [-p[0], p[1]])]
      poly(win, [S(0, FL, -D1), ...qq.map((p: XY) => S(p[0], p[1], -D1))], [0, -1, 0])
      const Fs = face(F.P(0, 0, -D1).slice(0, 2) as XY, F.P(F.L, 0, -D1).slice(0, 2) as XY), T = 4.45
      const bx = (part: Part, a: number, b: number, z0: number, z1: number, d: number, d0 = 0, skip = '') => box(part, Fs, C + a, C + b, z0, z1, d0, d, skip)
      // measured on the frontal photos: the head of the glass, the edges of the golden arch, the gable over the doors
      const gT: Fn = (u: number) => 5.36 - 0.13 * u * u, inU: Fn = (z: number) => 2.08 * Math.sqrt(Math.max(0, 1 - ((z - 2.1) / 2.37) ** 2)), outZ: Fn = (u: number) => (Math.abs(u) >= 2.42 ? 2.1 : 2.1 + 2.61 * Math.sqrt(1 - (u / 2.42) ** 2)), gab: Fn = (u: number) => 5.02 - 0.46 * Math.abs(u)
      const DP = 0.06, pane = (part: Part, p: XY[]) => poly(part, p.map((q: XY) => S(q[0], q[1], -D1 + DP)), [0, -1, 0])
      bx(steel, -JW, JW, FL, 2.05, 0.14, 0, 'b')
      for (const u of [-1.08, 1.08]) bx(steel, u - 0.1, u + 0.1, FL, cB(1.08) + 0.02, 0.24, 0, 'tb')
      bx(steel, -0.09, 0.09, FL, T, 0.22, 0, 'tb'); bx(steel, -3.3, 3.3, T - 0.09, T + 0.09, 0.2)
      // golden arch
      const am = detail ? 12 : 5, A0 = 0.0, A1 = Math.acos(1.22 / 2.42)
      const arch = (k: number, a: number, b: number): XY => { const t = A0 + ((A1 - A0) * k) / am; return [a * Math.cos(t), 2.1 + b * Math.sin(t)] }
      for (const e of [-1, 1]) for (let k = 0; k < am; k++) {
        const g = detail ? 0.05 : 0, q4 = [arch(k + g, 2.42, 2.61), arch(k + 1 - g, 2.42, 2.61), arch(k + 1 - g, 2.08, 2.37), arch(k + g, 2.08, 2.37)].map((p: XY): XY => [e * Math.max(1.18, p[0]), p[1]])
        pane(amber, q4)
      }
      if (detail) {
        /** One leaded pane, u outward, cut by a foot and a head line. */
        const cell = (part: Part, e: number, u0: number, u1: number, z0: number, z1: number, lo: Fn, hi: Fn) => {
          const g = 0.013, a = u0 + g, b = u1 - g, p: XY[] = [[a, Math.max(z0 + g, lo(a))], [b, Math.max(z0 + g, lo(b))], [b, Math.min(z1 - g, hi(b))], [a, Math.min(z1 - g, hi(a))]]
          const l = p[3][1] - p[0][1], r2 = p[2][1] - p[1][1]
          if (Math.max(l, r2) < 0.05) return
          if (l < 0.01) p.splice(3, 1), (p[0][1] = p[2][1] < p[1][1] ? p[0][1] : Math.min(p[0][1], p[2][1])); else if (r2 < 0.01) p.splice(2, 1), (p[1][1] = Math.min(p[1][1], p[2][1]))
          if (p.length === 3 && Math.abs((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (p[1][1] - p[0][1])) < 2e-3) return
          pane(part, p.map((q: XY): XY => [e * q[0], q[1]]))
        }
        const none: Fn = () => -9, sky: Fn = () => 99
        // door leaves: seven rows of chequer, then four rows all pale, under an arched head
        const lf = 0.18, lw = 0.76, head: Fn = (u: number) => 4.1 + 0.13 * (1 - ((u - lf - lw / 2) / (lw / 2)) ** 2)
        for (const e of [-1, 1]) {
          for (let i = 0; i < 4; i++) for (let j = 0; j < 11; j++) if (j > 6 || (i + j) % 2 === 0) cell(stone, e, lf + (i * lw) / 4, lf + ((i + 1) * lw) / 4, 2.12 + j * 0.19, 2.12 + (j + 1) * 0.19, none, head)
          for (let i = 0; i < 6; i++) { const a = lf + (i * lw) / 6, b = lf + ((i + 1) * lw) / 6; poly(steel, [S(e * a, head(a), 0.12 - D1), S(e * b, head(b), 0.12 - D1), S(e * b, T - 0.08, 0.12 - D1), S(e * a, T - 0.08, 0.12 - D1)], [0, -1, 0]); poly(steel, [S(e * a, head(a), -D1), S(e * b, head(b), -D1), S(e * b, head(b), 0.12 - D1), S(e * a, head(a), 0.12 - D1)], [0, 0, -1]) }
          for (const u of [lf - 0.045, lf + lw + 0.02]) bx(steel, Math.min(e * (u - 0.045), e * (u + 0.045)), Math.max(e * (u - 0.045), e * (u + 0.045)), 2.05, T - 0.08, 0.14, 0, 'tb')
          // side lights: chequer inside the golden arch
          for (let i = 0; i < 5; i++) for (let j = 0; j < 11; j++) {
            const u0 = 1.2 + i * 0.19, z0 = 2.12 + j * 0.19, g = 0.013, ub = Math.min(u0 + 0.19 - g, inU(z0) - 0.03), ut = Math.min(u0 + 0.19 - g, inU(z0 + 0.19) - 0.03)
            if (!(j > 6 || (i + j) % 2 === 0) || ub - u0 < 0.05) continue
            pane(stone, (ut - u0 < 0.04 ? [[u0 + g, z0 + g], [ub, z0 + g], [u0 + g, z0 + 0.17]] : [[u0 + g, z0 + g], [ub, z0 + g], [ut, z0 + 0.19 - g], [u0 + g, z0 + 0.19 - g]]).map((q: number[]): XY => [e * q[0], q[1]]))
          }
          // iron rib along the outside of the arch
          for (let k = 0; k < am; k++) { const a = arch(k, 2.46, 2.65), b = arch(k + 1, 2.46, 2.65); strap(steel, Fs, [C + e * a[0], a[1]], [C + e * b[0], b[1]], 0.06, 0.14) }
          // coloured glass between the arch and the head: a red border, then blue-green, gold and white
          const lo: Fn = (u: number) => outZ(u) + 0.09, mix = [teal, teal, amber, teal, stone, teal, brick]
          for (let i = 0; i < 6; i++) for (let j = 0; j < 14; j++) {
            const u0 = 1.2 + i * 0.205, z0 = 2.5 + j * 0.2, uc = u0 + 0.1, zc = z0 + 0.1, up = zc > T
            if (zc < outZ(uc)) continue
            if (z0 < T - 0.09 && z0 + 0.2 > T - 0.09) { cell(zc - outZ(uc) < 0.3 ? brick : mix[(2 * i + 3 * j) % 7], e, u0, u0 + 0.205, z0, T - 0.1, lo, sky); continue }
            if (z0 < T + 0.1 && up) { cell(mix[(2 * i + 3 * j) % 7], e, u0, u0 + 0.205, T + 0.1, z0 + 0.2, none, gT); continue }
            cell(up && zc > gT(uc) - 0.22 ? brick : !up && zc - outZ(uc) < 0.3 ? brick : mix[(2 * i + 3 * j) % 7], e, u0, u0 + 0.205, z0, z0 + 0.2, up ? none : lo, up ? gT : sky)
          }
          // over the doors: gold and white under the gable line, blue-green above it
          for (let i = 0; i < 5; i++) { const u0 = i * 0.192, u1 = u0 + 0.192; cell(i < 2 ? stone : amber, e, u0, u1, T + 0.1, T + 0.3, none, (u: number) => gab(u) - 0.05); cell(amber, e, u0, u1, T + 0.3, T + 0.6, none, (u: number) => gab(u) - 0.05); cell(i % 2 ? teal : i ? stone : amber, e, u0, u1, T + 0.1, 5.18, (u: number) => gab(u) + 0.05, (u: number) => gT(u) - 0.17); cell(i % 3 === 2 ? teal : brick, e, u0, u1, 5.0, 5.5, (u: number) => Math.max(gT(u) - 0.17, gab(u) + 0.05), gT) }
          strap(steel, Fs, [C, 5.02], [C + e * 0.98, 4.57], 0.08, 0.2); strap(steel, Fs, [C, 4.8], [C + e * 0.6, 4.53], 0.035, 0.12); strap(steel, Fs, [C + e * 0.25, 4.9], [C + e * 0.98, 4.55], 0.03, 0.12)
          // the round ends beside the posts: rings of small panes
          for (let k = 0; k < 13; k++) for (let j = 0; j < 3; j++) {
            const ts = t0 + 0.1, te = t1 - 0.12, tt = (x: number) => ts + ((te - ts) * x) / 13, rr = 0.76 + j * 0.065
            const c = [[k + 0.06, rr + 0.005], [k + 0.06, rr + 0.06], [k + 0.94, rr + 0.06], [k + 0.94, rr + 0.005]].map(([x, q2]): XY => [e * E.a * q2 * Math.cos(tt(x)), E.z + E.b * q2 * Math.sin(tt(x))])
            if (c.every((q2: XY) => Math.abs(q2[0]) > 2.7)) pane([teal, brick, teal, amber, stone][(k + 2 * j) % 5], c)
          }
          // iron tassels hanging along the rim
          for (let k = 1; k < 13; k++) { const t = t0 + 0.05 + ((t1 - t0 - 0.1) * k) / 13, u = E.a * 0.955 * Math.cos(t), z = E.z + E.b * 0.955 * Math.sin(t); if (u > 2.75) bx(steel, Math.min(e * (u - 0.05), e * (u + 0.05)), Math.max(e * (u - 0.05), e * (u + 0.05)), z - 0.09, z + 0.09, 0.2) }
          for (const u of [2.92, 3.12]) { const h = 0.8 * E.b * Math.sqrt(1 - (u / E.a) ** 2); bx(steel, Math.min(e * (u - 0.018), e * (u + 0.018)), Math.max(e * (u - 0.018), e * (u + 0.018)), E.z - h, E.z + h, 0.16) }
          bx(steel, Math.min(e * 2.5, e * 2.68), Math.max(e * 2.5, e * 2.68), 1.9, cB(2.6), 0.24, 0, 'tb')
          // push rails across the leaves
          for (const dz of [0, 0.07, 0.14]) for (const [a, b, za, zb] of [[0.14, 0.4, 2.34, 2.32], [0.4, 0.7, 2.32, 2.27], [0.7, 0.98, 2.27, 2.19]]) strap(steel, Fs, [C + e * a, za + dz], [C + e * b, zb + dz], 0.03, 0.17)
          bx(steel, Math.min(e * 0.1, e * 0.17), Math.max(e * 0.1, e * 0.17), 2.15, 2.6, 0.26, 0.14)
          // panelled feet: an eight-sided frame round a row of studs
          for (const [a, b, m] of [[0.24, 0.88, 5], [1.3, 2.38, 9]]) {
            const F3 = face(F.P(0, 0, -D1 + 0.14).slice(0, 2) as XY, F.P(F.L, 0, -D1 + 0.14).slice(0, 2) as XY)
            for (const [g, w2] of [[0, 0.05], [0.075, 0.03]]) { const o: XY[] = [[a + g, 1.45], [a + g + 0.1, 1.29 + g], [b - g - 0.1, 1.29 + g], [b - g, 1.45], [b - g, 1.65], [b - g - 0.1, 1.81 - g], [a + g + 0.1, 1.81 - g], [a + g, 1.65]]; o.forEach((v: XY, k: number) => { const n2 = o[(k + 1) % 8]; bead(steel, F3, [C + e * v[0], v[1]], [C + e * n2[0], n2[1]], w2 * 1.5, 0.06) }) }
            for (let k = 0; k < m; k++) { const u = a + 0.2 + ((b - a - 0.4) * k) / (m - 1); box(steel, F3, C + e * u - 0.032, C + e * u + 0.032, 1.518, 1.582, 0, 0.07, '') }
          }
        }
        // sheet over the glass, tassels and the hanging iron lances
        for (let i = 0; i < 14; i++) { const a = -2.7 + (5.4 * i) / 14, b = a + 5.4 / 14; poly(steel, [S(a, gT(a), 0.12 - D1), S(b, gT(b), 0.12 - D1), S(b, cB(b) + 0.03, 0.12 - D1), S(a, cB(a) + 0.03, 0.12 - D1)], [0, -1, 0]); poly(steel, [S(a, gT(a), -D1), S(b, gT(b), -D1), S(b, gT(b), 0.12 - D1), S(a, gT(a), 0.12 - D1)], [0, 0, -1]) }
        for (let k = -14; k <= 14; k++) {
          const u = k * 0.172, v = Math.abs(u); if (Math.abs(v - 1.08) < 0.12) continue
          const top2 = gT(u) + 0.06, foot2 = v < 1 ? gab(u) + 0.04 : Math.max(outZ(u) + 0.12, 3.15 + (2.4 - v) * 0.35), tip = Math.max(foot2 + 0.05, top2 - 0.33 - (v < 1 ? 0 : 0.25))
          bx(steel, u - 0.045, u + 0.045, gT(u) + 0.0, gT(u) + 0.13, 0.27, 0.1)
          bx(steel, u - 0.014, u + 0.014, foot2, top2, 0.3, 0.27, 'tK')
          bx(steel, u - 0.033, u + 0.033, tip - 0.07, tip + 0.07, 0.32, 0.26, 'K')
        }
        bx(steel, -0.3, 0.3, T - 0.06, T + 0.1, 0.27, 0.18)
      } else for (const e of [-1, 1]) {
        const ab = (a: number, b: number): [number, number] => [Math.min(e * a, e * b), Math.max(e * a, e * b)]
        for (const [a, b, z0, z1] of [[0.16, 0.92, 2.15, 4.2]]) { const [x0, x1] = ab(a, b); pane(stone, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) }
        pane(stone, ([[1.22, 2.15], [2.0, 2.15], [1.82, 3.2], [1.22, 3.95]] as XY[]).map((q2: XY): XY => [e * q2[0], q2[1]]))
        pane(teal, ([[1.22, 4.56], [2.35, 4.56], [1.22, 5.1]] as XY[]).map((q2: XY): XY => [e * q2[0], q2[1]])); pane(teal, ([[2.7, 2.6], [3.3, 3.5], [2.7, 4.3]] as XY[]).map((q2: XY): XY => [e * q2[0], q2[1]]))
      }
      // fan of steps between swept cheeks with stone bollards
      const ns = detail ? 6 : 3, m = detail ? 8 : 3
      for (let k = 0; k < ns; k++) {
        const f = k / (ns - 1 || 1), wx = 2.35 + 1.25 * f, dd = 0.55 + 1.5 * f, z = FL - (k * (FL - 0.45)) / ns
        const e = Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const u = -wx + (2 * wx * i) / m; return [u, dd + 0.38 * (1 - (u / wx) ** 2)] })
        const pts: XY[] = [[-wx, 0], ...e, [wx, 0]]
        poly(stone, [S(0, z, 0), ...pts.slice(0).map((p: XY) => S(p[0], z, p[1]))], [0, 0, 1])
        for (let i = 0; i + 1 < pts.length; i++) poly(stone, [S(pts[i][0], 0, pts[i][1]), S(pts[i + 1][0], 0, pts[i + 1][1]), S(pts[i + 1][0], z, pts[i + 1][1]), S(pts[i][0], z, pts[i][1])], [pts[i][0] + pts[i + 1][0], i === 0 || i === pts.length - 2 ? 0 : -3, 0])
      }
      const drum = (u: number, d: number, rs: number[][], seg: number) => {
        const R = (r0: number, z: number, m = 0) => Array.from({ length: seg }, (_: unknown, i: number): V3 => { const r = r0 * (i % 2 ? 1 - m : 1); return S(u + r * Math.cos((2 * Math.PI * i) / seg), z, d - r * Math.sin((2 * Math.PI * i) / seg)) })
        for (let i = 0; i + 1 < rs.length; i++) { const a = R(rs[i][0], rs[i][1], rs[i][2]), b = R(rs[i + 1][0], rs[i + 1][1], rs[i + 1][2]); for (let j = 0; j < seg; j++) { const k = (j + 1) % seg, an = (2 * Math.PI * (j + 0.5)) / seg; poly(stone, [a[j], a[k], b[k], b[j]], [Math.cos(an), Math.sin(an) , rs[i][0] > rs[i + 1][0] && rs[i + 1][1] - rs[i][1] < 0.2 ? 0.6 : 0]) } }
        const l = rs[rs.length - 1]; poly(stone, R(l[0], l[1]), [0, 0, 1])
      }
      for (const e of [-1, 1]) {
        drum(e * 2.78, 0.5, detail ? [[0.38, 0], [0.38, 1.45], [0.4, 1.55, 0.1], [0.45, 1.72, 0.06], [0.45, 1.86], [0.4, 1.9]] : [[0.42, 0], [0.42, 1.9]], detail ? 20 : 6)
        const c: [number, number, number][] = [[2.85, 0.75, 1.75], [2.98, 1.15, 1.2], [3.3, 1.6, 0.82], [3.75, 1.88, 0.68], [4.45, 2.0, 0.64]], hw = 0.24
        const sec = c.map((p, i: number) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(4, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, nd = -(b[0] - a[0]) / l; return [[p[0] + nx * hw, p[1] + nd * hw], [p[0] - nx * hw, p[1] - nd * hw], p[2]] as [XY, XY, number] })
        for (let i = 0; i < 4; i++) {
          const [a, b] = [sec[i], sec[i + 1]]
          poly(stone, [S(e * a[0][0], a[2], a[0][1]), S(e * b[0][0], b[2], b[0][1]), S(e * b[1][0], b[2], b[1][1]), S(e * a[1][0], a[2], a[1][1])], [0, 0, 1])
          for (const k of [0, 1]) { const u = a[k] as XY, v = b[k] as XY, o = a[1 - k] as XY; poly(stone, [S(e * u[0], 0, u[1]), S(e * v[0], 0, v[1]), S(e * v[0], b[2], v[1]), S(e * u[0], a[2], u[1])], [e * (u[0] - o[0]), -(u[1] - o[1]), 0]) }
        }
        drum(e * 4.45, 2.0, [[0.5, 0], [0.5, 0.68]], detail ? 12 : 6)
        drum(e * 4.45, 2.0, detail ? [[0.31, 0.68], [0.31, 0.78], [0.28, 0.82], [0.33, 1.4], [0.38, 1.43, 0.14], [0.37, 1.58, 0.12], [0.16, 1.78, 0.1], [0.13, 1.8], [0.13, 1.87]] : [[0.3, 0.68], [0.36, 1.5], [0.12, 1.84]], detail ? 16 : 5)
      }
    }
    // return walls of the transept
    for (const e of [-1, 1]) {
      const y0 = south ? GS : YN, y1 = south ? YS : GN, R = e > 0 ? face([GX, y0], [GX, y1]) : face([-GX, y1], [-GX, y0]), wt = hGab(GX) - TH + 0.08
      panel(brick, R, { s0: 0, s1: R.L, z0: 0, z1: wt }, 0)
      kBay(R, 0, R.L, south ? LV[1] : PL, wt)
      const out = (e > 0) === south ? 0 : R.L // the free corner
      box(steel, R, out === 0 ? 0 : R.L - 0.3, out === 0 ? 0.3 : R.L, PL, wt, 0, 0.22, 'tb')
      plinth(R, 0, R.L)
      if (south) {
        // glazed panel with a cross, beside the porch
        box(steel, R, 0, R.L, 4.88, 5.14, 0, 0.16, 'lr'); box(steel, R, 0, R.L, PL, 2.45, 0, 0.17)
        panel(win, R, { s0: 0.3, s1: R.L - 0.3, z0: 2.45, z1: 4.88 }, 0.06); cross(R, 0.3, R.L - 0.3, 2.45, 4.88, 0.12, 0.14)
        for (const s of [0.3, R.L - 0.3]) post(R, s, 0.14, 2.45, 4.88, 0.17)
      }
      if (detail) { const s = out === 0 ? R.L - 0.35 : 0.35; box(stone, R, s - 0.07, s + 0.07, 0.1, 13.5, 0, 0.3) }
    }
  }

  // gabled ends with their free-standing lattice masts
  for (const west of [true, false]) {
    const F = west ? face([XW, YN], [XW, YS]) : face([XE, YS], [XE, YN]), C = YN, w: Arch = { c: C, ...BIG }, M = [-6.8, -2.3, 2.3, 6.8]
    const top: Fn = (s: number) => hMain(s - C) - TH + 0.08
    archWall(F, 0, 2 * C, 0, top, w, [C])
    glaze(F, w, { ...bigBars(C, M), bold: detail ? bigBars(C, M).bold : [] })
    crown(F, w, top, M, false)
    // amber panes along the sill
    if (detail) for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) { const a = C + M[i] + 0.12, st = (M[i + 1] - M[i] - 0.24) / 3; box(amber, F, a + k * st + 0.1, a + (k + 1) * st - 0.1, LV[1] + 0.06, 6.0, -G, -G + 0.05, '') } else box(amber, F, C - 6.6, C + 6.6, LV[1] + 0.05, 6.0, 0.06, 0.12, '')
    for (const e of [-1, 1]) {
      const a = Math.min(C + e * 6.8, C + e * 11.35), b = Math.max(C + e * 6.8, C + e * 11.35)
      kBay(F, a, b, PL, 14.0)
      box(steel, F, e < 0 ? -0.22 : 2 * C - 0.32, e < 0 ? 0.32 : 2 * C + 0.22, PL, top(0) - 0.02, 0, 0.22, 'tb')
      if (detail) { const m = (a + b) / 2, i = C + e * 6.8; strap(steel, F, [m, 14], [m, top(m) - 0.05], 0.09, 0.07); strap(steel, F, [m, 14], [i, 16.1], 0.13, 0.09); strap(steel, F, [a, 13.95], [b, 13.95], 0.09, 0.07) }
    }
    box(steel, F, C - 6.8, C + 6.8, LV[1] - 0.16, LV[1], 0, 0.14, 'lr')
    // masts: a flange on the wall, a flange standing clear of it, lattice between
    const DM = 0.88, zb = west ? 1.0 : 1.35
    M.forEach((v: number, i: number) => {
      const s = C + v, zt = hMain(v) - TH - 0.02, foot = west && (i === 1 || i === 2) ? 1.05 : zb
      box(steel, F, s - 0.15, s + 0.15, foot, zt, 0, 0.28, 'b'); box(steel, F, s - 0.2, s + 0.2, foot, zt, DM, DM + 0.12, 'bK')
      box(stone, F, s - 0.42, s + 0.42, 0, foot, 0, DM + 0.3)
      const h = detail ? 0.8 : 3.6, n = Math.round((zt - foot) / h), q = (zt - foot) / n, bw = detail ? 0.09 : 0.2
      for (let k = 0; k < n; k++) for (const o of [0, 1]) {
        const z0 = foot + k * q + (o ? q : 0), z1 = foot + k * q + (o ? 0 : q), d0 = 0.26, d1 = DM + 0.02
        // a flat bar in the mast's own plane, square to the wall
        const l = Math.hypot(d1 - d0, z1 - z0), ez = ((d1 - d0) / l) * bw / 2, ed = (-(z1 - z0) / l) * bw / 2, hw = detail ? 0.1 : 0.12
        const c = (d: number, z: number, m: number, side: number) => F.P(s + side * hw, z + m * ez, d + m * ed)
        if (!detail && o) continue
        for (const side of [-1, 1]) poly(steel, [c(d0, z0, -1, side), c(d1, z1, -1, side), c(d1, z1, 1, side), c(d0, z0, 1, side)], [F.t[0] * side, F.t[1] * side, 0])
        for (const m of [-1, 1]) poly(steel, [c(d0, z0, m, -1), c(d1, z1, m, -1), c(d1, z1, m, 1), c(d0, z0, m, 1)], [F.n[0] * m * ed, F.n[1] * m * ed, m * ez])
      }
    })
    // plinth between the mast feet; on the west also round the steps
    const cut = M.map((v: number) => C + v)
    const seg: [number, number][] = [[-0.14, cut[0]], [cut[0], cut[1]], [cut[1], cut[2]], [cut[2], cut[3]], [cut[3], 2 * C + 0.14]]
    seg.forEach(([a, b], i: number) => { if (!(west && i === 2)) plinth(F, a, b) })
    if (detail) for (let i = 0; i < 3; i++) if (!(west && i === 1)) for (const t of [1 / 3, 2 / 3]) { const s = C + M[i] + (M[i + 1] - M[i]) * t; strap(steel, F, [s, PL], [s, LV[1] - 0.16], 0.09, 0.07) }
    if (west) {
      // sheet-iron door panel with the arched amber fanlight, and four rounded steps
      const fl = 1.05, dw = 1.95, W2: Arch = { c: C, a: 1.88, sill: 2.55, spring: 3.0, rise: 1.6 }, d = 0.14
      box(steel, F, C - 2.25, C + 2.25, 0, LV[1] - 0.16, 0, d, 'tb')
      const p = arc(W2, 10), r = arc({ ...W2, a: 1.6, rise: 1.32 }, 10)
      poly(win, [F.P(C - 1.6, 2.8, d + 0.06), F.P(C + 1.6, 2.8, d + 0.06), ...r.slice().reverse().map((q: XY) => F.P(q[0], q[1], d + 0.06))], [F.n[0], F.n[1], 0])
      for (let i = 0; i < 10; i++) {
        poly(amber, [p[i], p[i + 1], r[i + 1], r[i]].map((q: XY) => F.P(q[0], q[1], d + 0.06)), [F.n[0], F.n[1], 0])
        const m = p[i][0] + p[i + 1][0] - 2 * C; poly(steel, [F.P(p[i][0], p[i][1], d), F.P(p[i + 1][0], p[i + 1][1], d), F.P(p[i + 1][0], p[i + 1][1], d + 0.06), F.P(p[i][0], p[i][1], d + 0.06)], [F.t[0] * m, F.t[1] * m, 2])
      }
      const lowBar: XY[] = [[C - 1.88, 2.55], [C + 1.88, 2.55], [C + 1.88, 3.0], [C + 1.6, 3.0], [C + 1.6, 2.8], [C - 1.6, 2.8], [C - 1.6, 3.0], [C - 1.88, 3.0]]
      for (const ix of [[0, 1, 4, 5], [1, 2, 3, 4], [7, 0, 5, 6]]) poly(amber, ix.map((j: number) => F.P(lowBar[j][0], lowBar[j][1], d + 0.06)), [F.n[0], F.n[1], 0])
      box(steel, F, C - 1.95, C + 1.95, 2.45, 2.55, d, d + 0.12)
      for (const u of [-0.72, 0.72]) box(steel, F, C + u - 0.07, C + u + 0.07, fl, 4.0, d, d + 0.14, 'b')
      box(steel, F, C - 0.72, C + 0.72, 3.9, 4.02, d, d + 0.13)
      if (detail) {
        for (const u of [-1.3, -0.36, 0, 0.36, 1.3]) box(steel, F, C + u - 0.03, C + u + 0.03, 2.55, Math.abs(u) > 1 ? 3.95 : 3.9, d, d + 0.11)
        for (const z of [3.0, 3.45]) box(steel, F, C - 1.8, C + 1.8, z - 0.03, z + 0.03, d, d + 0.11)
        for (const e of [-1, 1]) { strap(stone, face(F.P(0, 0, d).slice(0, 2) as XY, F.P(F.L, 0, d).slice(0, 2) as XY), [C + e * 0.12, 1.65], [C + e * 0.5, 2.2], 0.07, 0.07, true); strap(stone, face(F.P(0, 0, d).slice(0, 2) as XY, F.P(F.L, 0, d).slice(0, 2) as XY), [C + e * 0.12, 1.65], [C + e * 0.42, 1.55], 0.07, 0.07, true) }
      }
      void dw
      const ns = detail ? 5 : 3
      for (let k = 0; k < ns; k++) {
        const f = k / (ns - 1), wx = 2.05 + (k ? 0.75 + 0.85 * f : 0), dd = (k ? 1.05 : 1.0) + 1.1 * f, z = fl - (k * (fl - 0.45)) / ns, b = 0.55 * (k ? 1 : 0.2)
        const pts: XY[] = [[-wx, 0], [-wx, dd - b], [-wx + b * 0.3, dd - b * 0.3], [-wx + b, dd], [wx - b, dd], [wx - b * 0.3, dd - b * 0.3], [wx, dd - b], [wx, 0]]
        poly(stone, pts.map((q: XY) => F.P(C + q[0], z, q[1])), [0, 0, 1])
        for (let i = 0; i < 7; i++) { const q = pts[i], r2 = pts[i + 1], G2 = [r2[1] - q[1], r2[0] - q[0]]; poly(stone, [F.P(C + q[0], 0, q[1]), F.P(C + r2[0], 0, r2[1]), F.P(C + r2[0], z, r2[1]), F.P(C + q[0], z, q[1])], [F.t[0] * -G2[0] + F.n[0] * G2[1], F.t[1] * -G2[0] + F.n[1] * G2[1], 0]) }
      }
      // small office window beside the door
      const o = { s0: C - 5.1, s1: C - 3.8, z0: 3.15, z1: 4.75 }
      box(steel, F, o.s0 - 0.1, o.s1 + 0.1, o.z0 - 0.1, o.z1 + 0.1, 0, 0.1); panel(win, F, o, detail ? 0.16 : 0.155)
      if (detail) for (const [x0, x1, z0, z1] of [[o.s0, o.s1, o.z0, o.z0], [o.s0, o.s1, o.z1, o.z1], [o.s0, o.s0, o.z0, o.z1], [o.s1, o.s1, o.z0, o.z1]]) poly(steel, [F.P(x0, z0, 0.1), F.P(x1, z1, 0.1), F.P(x1, z1, 0.16), F.P(x0, z0, 0.16)], x0 === x1 ? [F.t[0] * (x0 < C - 4.5 ? -1 : 1), F.t[1] * (x0 < C - 4.5 ? -1 : 1), 0] : [0, 0, z0 < 4 ? -1 : 1])
      if (detail) { box(steel, F, C - 4.5, C - 4.4, o.z0, o.z1, 0.1, 0.24); box(steel, F, o.s0, o.s1, 3.9, 4.0, 0.1, 0.24) }
    }
  }

  // ----- the flat annex on the north side ---------------------------------------------
  {
    const y1 = 21.4, x = 9.8, H = 4.75, P2 = 2.15
    const o: XY[] = [[-x, GN], [x, GN], [x, y1], [-x, y1]]
    const N2 = face(o[2], o[3]), E2 = face(o[1], o[2]), W2 = face(o[3], o[0]), sx = (v: number) => x - v
    for (const F of [N2, E2, W2]) { panel(brick, F, { s0: 0, s1: F.L, z0: 0, z1: H }, 0); plinth(F, F === N2 ? -0.14 : 0, F === N2 ? F.L + 0.14 : F.L, P2); box(steel, F, 0, F.L, H - 0.3, H, 0, 0.14) }
    const r = 0.55, q: XY[] = [[-x - r, GN], [x + r, GN], [x + r, y1 + r], [-x - r, y1 + r]]
    flat(roof, q, H + 0.25); flat(steel, q, H, false)
    for (let i = 1; i < 4; i++) { const F = face(q[i], q[(i + 1) % 4]); panel(stone, F, { s0: 0, s1: F.L, z0: H, z1: H + 0.25 }, 0) }
    const wp = [-9.68, -7.1, -4.1, 0.05, 4.2, 7.2, 9.68]
    for (const v of wp) post(N2, sx(v), 0.22, P2, H, 0.16)
    cross(N2, sx(9.7), sx(7.2), P2, H - 0.3, 0.12, 0.1); cross(N2, sx(-7.1), sx(-9.7), P2, H - 0.3, 0.12, 0.1)
    const pane = (F: Face, a: number, b: number, z0: number, z1: number, bars: number) => { box(steel, F, a - 0.1, b + 0.1, z0 - 0.1, z1 + 0.1, 0, 0.08); box(win, F, a, b, z0, z1, 0.08, 0.15); if (detail) for (let k = 1; k < bars; k++) box(steel, F, a + ((b - a) * k) / bars - 0.04, a + ((b - a) * k) / bars + 0.04, z0, z1, 0.15, 0.22) }
    for (const [a, b] of [[4.5, 6.7], [1.0, 3.2], [-2.4, -0.3]]) pane(N2, sx(b), sx(a), P2 + 0.15, 3.85, 3)
    box(stone, N2, sx(-2.75), sx(-3.8), 0.9, 3.4, 0, 0.24, '') // the plain door
    // east side: two arched windows and a braced bay (photo 012); west side taken as plain
    for (const s of [1.55, 4.0]) { const w: Arch = { c: s, a: 1.05, sill: P2 + 0.05, spring: 3.35, rise: 0.75 }, p = arc(w, 8)
      const full: XY[] = [[s - 1.05, w.sill], [s + 1.05, w.sill], ...p.slice().reverse()]
      poly(win, full.map((v: XY) => E2.P(v[0], v[1], 0.08)), [1, 0, 0])
      full.forEach((v: XY, i: number) => { const u = full[(i + 1) % full.length]; if (Math.hypot(u[0] - v[0], u[1] - v[1]) > 1e-6) poly(steel, [E2.P(v[0], v[1], 0), E2.P(u[0], u[1], 0), E2.P(u[0], u[1], 0.08), E2.P(v[0], v[1], 0.08)], [0, (u[0] + v[0]) / 2 - s, (u[1] + v[1]) / 2 - 3.1]) })
      if (detail) { box(steel, E2, s - 0.05, s + 0.05, w.sill, 4.05, 0.08, 0.15); box(steel, E2, s - 1, s + 1, 3.3, 3.4, 0.08, 0.15) } }
    for (const s of [0.2, 2.78, 5.3, 7.45]) { post(E2, s, 0.2, P2, H, 0.16); post(W2, E2.L - s, 0.2, P2, H, 0.16) }
    cross(E2, 5.3, 7.45, P2, H - 0.3, 0.12, 0.1); cross(W2, 0.15, 2.3, P2, H - 0.3, 0.12, 0.1)
  }

  const wash = (p: V3, n: V3) => (n[1] < -0.5 && p[2] < 14 ? 0.32 * (1 - p[2] / 20) : 0)
  return [
    { part: brick, material: { ...finish('zollern-brick', 0xa97361), floodlight: wash } },
    { part: steel, material: finish('zollern-green-steel', 0x535f60) },
    { part: win, material: PALETTE.window },
    { part: stone, material: finish('zollern-pale-stone', 0xc9bea9) },
    { part: amber, material: windowVariant(2, 0xcf9f45) },
    { part: teal, material: windowVariant(3, 0x2f8f93) },
  ] as { part: Part; material: MaterialSpec }[]
}

if (import.meta.main) {
  void at
  for (const detail of [false, true]) {
    const file = `models/${ID}${detail ? '.detail' : ''}.glb`, parts = build(detail)
    writeFileSync(new URL(`../${file}`, import.meta.url), writeGlb(ID, parts, { license: 'CC0-1.0' }))
    console.log(file, parts.reduce((n: number, p) => n + p.part.triangles, 0), 'triangles', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
