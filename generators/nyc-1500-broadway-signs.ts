/**
 * The signs of 1500 Broadway, on the east side of Times Square between 43rd
 * and 44th Streets, as they were in May 2026. Procedural, CC0-1.0.
 *   bun generators/nyc-1500-broadway-signs.ts   (writes the low and the detail GLB)
 *
 * Signage only: replaces nothing. The building stays the map's extrusion of
 * OSM way/163629929 (base 25 m, tower way/260183841).
 *
 * THE STATE. The model used to show November 2021. Good Morning America left
 * Times Square Studios in June 2025, and the newest open photo (b1, 18 May
 * 2026) shows its corner painted dark, tickers and all, the big screen toward
 * 43rd Street gone, and a printed wrap in place of the one mid-block. That is
 * what is modelled now. The sidewalk shed of the works is left out as
 * temporary. North to south:
 * - the studio corner at 44th Street: two plain bands that carried the
 *   tickers, the glazing leaning in over them, a roll, and the banded wall
 *   with its blank middle panel. Unlit;
 * - three blank panels for the printed wrap (an advert);
 * - Carlo's Bakery: a red screen over the red neon name CARLO'S / TIMES
 *   SQUARE on its dark red board, with a striped awning (v9, January 2026,
 *   square-on; b1);
 * - "1500" down the pier at the middle of the block (there in 2021 and 2026);
 * - on the roof the floodlit billboard with its ten lamps, the curved screen
 *   round the tower's corner beside it, and the screen at 43rd Street.
 *
 * Lettering: STYLE.md letters only famous signs. The exception asked for in
 * the sign sweep of December 2026: the building's number and the bakery's
 * neon name, both permanent. Screens and boards carry passing adverts and are
 * plain blocks.
 *
 * Frame: x east, y north, z up, turned by bearing 16.51; the origin is the
 * middle of the Broadway front, which is x = 0 from y = -30.64 to 30.64.
 * z = 0 is the street, 1.1 m over the lidar tile's lowest point; the old
 * model read the lidar from that point, so its signs stood about 1 m high.
 *
 * Measured (USGS lidar NY_NewYorkCity, flown 2014, and a camera fit of b1 to
 * it; old values in brackets):
 * - the studio wall's top 19.1 m (20.3), its roll 11.4-12.6, glazing 7.6-11.4
 *   and lower bands 5.0-7.6 m (tickers 4.6-7.4, 11.6-13);
 * - the billboard 29.6-39.9 m, 23 m long (31-44, 16 m and curved);
 * - the curved screen 29.6-40.4 m, a cabinet of its own;
 * - the 43rd Street screen 28-37.2 m and 11.5 m round the corner (28-38, 4);
 * - Carlo's screen 6.6-7.9 m, 13.3 m long; the wrap 9.5-16.8 m;
 * - "1500" 20.7-24.7 m. In b1 it stands at 21.5-25.5; it is let down to stay
 *   on the map's 25 m wall, on a strip of its dark pier so that it reads.
 * Estimated: cabinet depths, the bakery board's height (from its door in v9),
 * where the name sits along it (v9 cuts off its right half, left blank).
 * CARLO'S is traced from b1, widened 1.45 times to v9's proportions.
 *
 * Bare metal: none claimed. The numerals may be brushed aluminium, but no
 * photo shows them shine. The old studio glazing is `glass`: dark at night.
 * Night: the three screens, the bakery's screen and neon glow; the billboard
 * is washed by its lamps. No open night photo since 2025 shows this front.
 *
 * Photos (all EVIDENCE):
 * - b1 "1500 Broadway (55282696232).jpg", Ajay Suresh, CC BY 4.0.
 *   https://commons.wikimedia.org/wiki/File:1500_Broadway_(55282696232).jpg
 * - v9 "2026-01-03 Venezuelan protests in NYC 009.jpg", SWinxy, CC BY 4.0.
 *   https://commons.wikimedia.org/wiki/File:2026-01-03_Venezuelan_protests_in_NYC_009.jpg
 * - e37, e42 "Times Sq Nov 2021 37.jpg" and "42.jpg", Epicgenius, CC BY-SA
 *   4.0: the corner lit, "1500", the billboard's lamps.
 *   https://commons.wikimedia.org/wiki/File:Times_Sq_Nov_2021_37.jpg (and _42)
 *
 * Doubts: the real studio corner is rounded inside OSM's sharp one, so the
 * model wraps outside it, as before; its 10 m return on 44th Street is an
 * estimate. The works may bring new signs.
 */
import { Part, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { Pen, strokes } from './lettering'
import { outlines, type Glyph } from './outline-letters'
import { box, face, on, save, strut, wall } from './nyc-two-times-square-signs'

type P2 = [number, number]

const HOST_H = 25 // OSM height of way/163629929
/** The host outline in this frame (way/163629929), counter-clockwise. */
const HOST: P2[] = [[40.91, 23.32], [3.05, 31.43], [0, 30.64], [0, -30.64], [36.29, -38.8], [41.3, -17.26], [32.17, -15.25]]

// ------------------------------------------------------------ helpers
const norm2 = (v: P2): P2 => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/** A quad wound so its face points along `want`. */
function quadOut(p: Part, a: V3, b: V3, c: V3, d: V3, want: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0) p.quad(a, b, c, d)
  else p.quad(d, c, b, a)
}

type Face = { z0: number; z1: number; part: Part }
/**
 * A cabinet between a back path and a front path (same point count, same
 * direction) from z0 to z1. The front face carries `faces` (screens) and is
 * `body` elsewhere; back, top, bottom and ends are `body`.
 */
function cabinet(back: P2[], front: P2[], z0: number, z1: number, faces: Face[], body: Part) {
  const n = back.length
  const cuts = [...new Set([z0, z1, ...faces.flatMap((f) => [f.z0, f.z1])])].sort((a, b) => a - b)
  for (let i = 0; i < n - 1; i++) {
    const out: V3 = [front[i][0] + front[i + 1][0] - back[i][0] - back[i + 1][0], front[i][1] + front[i + 1][1] - back[i][1] - back[i + 1][1], 0]
    for (let k = 0; k < cuts.length - 1; k++) {
      const a = cuts[k], b = cuts[k + 1]
      const part = faces.find((f) => f.z0 <= a + 1e-6 && f.z1 >= b - 1e-6)?.part ?? body
      quadOut(part, [front[i][0], front[i][1], a], [front[i + 1][0], front[i + 1][1], a], [front[i + 1][0], front[i + 1][1], b], [front[i][0], front[i][1], b], out)
    }
    const inn: V3 = [-out[0], -out[1], 0]
    quadOut(body, [back[i][0], back[i][1], z0], [back[i + 1][0], back[i + 1][1], z0], [back[i + 1][0], back[i + 1][1], z1], [back[i][0], back[i][1], z1], inn)
    quadOut(body, [back[i][0], back[i][1], z1], [back[i + 1][0], back[i + 1][1], z1], [front[i + 1][0], front[i + 1][1], z1], [front[i][0], front[i][1], z1], [0, 0, 1])
    quadOut(body, [back[i][0], back[i][1], z0], [back[i + 1][0], back[i + 1][1], z0], [front[i + 1][0], front[i + 1][1], z0], [front[i][0], front[i][1], z0], [0, 0, -1])
  }
  for (const [i, j] of [[0, 1], [n - 1, n - 2]]) {
    const d = norm2([back[i][0] - back[j][0], back[i][1] - back[j][1]])
    quadOut(body, [back[i][0], back[i][1], z0], [front[i][0], front[i][1], z0], [front[i][0], front[i][1], z1], [back[i][0], back[i][1], z1], [d[0], d[1], 0])
  }
}

/**
 * The outline polyline `pts` (walked with the building on its right)
 * offset `d` outward, each joint rounded with radius `r` in `k` steps.
 * Paths with the same pts and k have matching points.
 */
function offsetPath(pts: P2[], d: number, r: number, k = 6): P2[] {
  const dirs = pts.slice(1).map((p, i) => norm2([p[0] - pts[i][0], p[1] - pts[i][1]]))
  const nrm = dirs.map(([x, y]): P2 => [-y, x]) // left = outside
  const line = (i: number, p: P2): P2 => [p[0] + nrm[i][0] * d, p[1] + nrm[i][1] * d]
  const out: P2[] = [line(0, pts[0])]
  for (let j = 1; j < pts.length - 1; j++) {
    const a = dirs[j - 1], b = dirs[j]
    const phi = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1])))
    // the mitre point of the two offset lines
    const m: P2 = [pts[j][0] + (nrm[j - 1][0] + nrm[j][0]) / (1 + Math.cos(phi)) * d, pts[j][1] + (nrm[j - 1][1] + nrm[j][1]) / (1 + Math.cos(phi)) * d]
    const t = r * Math.tan(phi / 2)
    const t1: P2 = [m[0] - a[0] * t, m[1] - a[1] * t]
    const c: P2 = [t1[0] - nrm[j - 1][0] * r, t1[1] - nrm[j - 1][1] * r]
    const s0 = Math.atan2(t1[1] - c[1], t1[0] - c[0])
    for (let i = 0; i <= k; i++) {
      const s = s0 - (phi * i) / k // a right turn runs clockwise
      out.push([c[0] + r * Math.cos(s), c[1] + r * Math.sin(s)])
    }
  }
  out.push(line(pts.length - 2, pts[pts.length - 1]))
  return out
}

// ------------------------------------------------------------ the lettering
/** CARLO'S, the big C one high, traced from b1 and widened to v9's square-on proportions. */
const CARLOS = [
  { ring: [[0.722,0.994],[0.834,0.995],[1.077,0.936],[1.157,0.936],[1.209,0.95],[1.225,0.902],[1.164,0.784],[1.103,0.727],[1.031,0.7],[0.986,0.702],[0.943,0.72],[0.85,0.848],[0.768,0.9],[0.681,0.9],[0.623,0.883],[0.541,0.834],[0.478,0.77],[0.396,0.593],[0.389,0.52],[0.422,0.38],[0.484,0.31],[0.557,0.267],[0.642,0.241],[0.795,0.236],[0.979,0.282],[1.015,0.275],[0.935,0.175],[0.748,0.065],[0.609,0.032],[0.478,0.032],[0.313,0.082],[0.193,0.175],[0.125,0.293],[0.099,0.411],[0.106,0.489],[0.162,0.652],[0.246,0.761],[0.316,0.82],[0.544,0.947]] },
  { ring: [[1.414,0.876],[1.441,0.875],[1.457,0.852],[1.457,0.77],[1.509,0.525],[1.509,0.43],[1.543,0.38],[1.585,0.359],[1.618,0.368],[1.647,0.398],[1.72,0.707],[1.711,0.748],[1.644,0.773],[1.638,0.793],[1.743,0.844],[1.875,0.868],[2.007,0.864],[2.105,0.838],[2.152,0.813],[2.208,0.739],[2.205,0.684],[2.127,0.607],[2.021,0.566],[2.094,0.502],[2.131,0.425],[2.175,0.407],[2.175,0.384],[2.114,0.32],[2.073,0.305],[2.007,0.305],[1.937,0.357],[1.931,0.525],[1.869,0.593],[1.988,0.639],[2.017,0.693],[2.017,0.748],[1.991,0.78],[1.934,0.809],[1.905,0.798],[1.846,0.511],[1.82,0.457],[1.82,0.38],[1.847,0.343],[1.836,0.329],[1.644,0.323],[1.585,0.341],[1.546,0.327],[1.308,0.339],[1.298,0.361],[1.344,0.398],[1.338,0.489],[1.321,0.5],[1.103,0.427],[1.087,0.411],[1.109,0.37],[1.098,0.345],[0.945,0.356],[0.945,0.376],[1.027,0.425],[1.276,0.766],[1.254,0.825]] },
  { ring: [[2.297,0.839],[2.494,0.836],[2.53,0.82],[2.472,0.761],[2.385,0.375],[2.395,0.355],[2.501,0.38],[2.658,0.48],[2.683,0.598],[2.712,0.648],[2.825,0.75],[3.022,0.827],[3.12,0.823],[3.174,0.8],[3.245,0.734],[3.276,0.611],[3.238,0.484],[3.138,0.361],[3.029,0.302],[2.97,0.286],[2.857,0.286],[2.742,0.334],[2.667,0.441],[2.581,0.288],[2.522,0.305],[2.171,0.32],[2.234,0.411],[2.311,0.775],[2.276,0.816]], holes: [[[3.046,0.693],[3.015,0.666],[3.033,0.634],[3.016,0.608],[2.962,0.6],[2.916,0.612],[2.864,0.668],[2.841,0.639],[2.852,0.507],[2.916,0.439],[2.983,0.418],[3.042,0.421],[3.109,0.448],[3.197,0.548],[3.197,0.63],[3.157,0.68],[3.115,0.695]]] },
  { ring: [[3.503,0.803],[3.641,0.8],[3.734,0.777],[3.787,0.784],[3.789,0.698],[3.747,0.662],[3.695,0.668],[3.638,0.73],[3.576,0.764],[3.519,0.743],[3.487,0.702],[3.524,0.655],[3.695,0.606],[3.782,0.552],[3.779,0.393],[3.7,0.323],[3.582,0.282],[3.431,0.282],[3.319,0.305],[3.233,0.297],[3.223,0.33],[3.251,0.38],[3.364,0.48],[3.387,0.461],[3.392,0.375],[3.457,0.327],[3.516,0.321],[3.595,0.37],[3.612,0.439],[3.586,0.484],[3.555,0.503],[3.371,0.553],[3.302,0.62],[3.309,0.684],[3.342,0.725],[3.396,0.766]] },
  { ring: [[3.338,0.903],[3.397,0.894],[3.408,0.852],[3.374,0.798],[3.325,0.764],[3.292,0.759],[3.278,0.77],[3.328,0.807],[3.302,0.875]] },
] as Glyph[]
/** The address numerals, one high (b1). */
const NUM: Record<string, Glyph> = {
  1: { ring: [[0.24, 0], [0.56, 0], [0.56, 1], [0.12, 1], [0.12, 0.82], [0.24, 0.82]] },
  5: { ring: [[0.12, 0], [0.5, 0], [0.62, 0.08], [0.68, 0.2], [0.68, 0.48], [0.6, 0.6], [0.48, 0.65], [0.32, 0.65], [0.32, 0.8], [0.66, 0.8], [0.66, 1], [0.04, 1], [0.04, 0.46], [0.36, 0.46], [0.4, 0.42], [0.4, 0.24], [0.36, 0.19], [0.3, 0.2], [0.3, 0.32], [0.02, 0.32], [0.02, 0.12]] },
  0: { ring: [[0.16, 0], [0.54, 0], [0.66, 0.08], [0.7, 0.2], [0.7, 0.8], [0.66, 0.92], [0.54, 1], [0.16, 1], [0.04, 0.92], [0, 0.8], [0, 0.2], [0.04, 0.08]], holes: [[[0.28, 0.24], [0.42, 0.24], [0.42, 0.76], [0.28, 0.76]]] },
}
/** Plain capitals one high, for TIMES SQUARE under the name. */
const CAP: Record<string, [number, (p: Pen) => unknown]> = {
  T: [0.6, (p) => { p.moveTo([0, 1]).lineTo([0.6, 1]); p.moveTo([0.3, 1]).lineTo([0.3, 0]) }],
  I: [0, (p) => p.moveTo([0, 0]).lineTo([0, 1])],
  M: [0.8, (p) => p.moveTo([0, 0]).lineTo([0.1, 1]).lineTo([0.4, 0.2]).lineTo([0.7, 1]).lineTo([0.8, 0])],
  E: [0.48, (p) => { p.moveTo([0.48, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.48, 0]); p.moveTo([0, 0.52]).lineTo([0.42, 0.52]) }],
  S: [0.52, (p) => p.moveTo([0.5, 0.82]).cubicTo([0.4, 1.08], [0.02, 1.08], [0.02, 0.75], 4).cubicTo([0.02, 0.45], [0.52, 0.56], [0.52, 0.26], 4).cubicTo([0.52, -0.08], [0.08, -0.08], [0, 0.18], 4)],
  Q: [0.9, (p) => { p.circle([0.45, 0.5], 0.45, 0.5, 12); p.moveTo([0.55, 0.25]).lineTo([0.85, -0.08]) }],
  U: [0.64, (p) => p.moveTo([0, 1]).lineTo([0, 0.32]).cubicTo([0, -0.1], [0.64, -0.1], [0.64, 0.32], 6).lineTo([0.64, 1])],
  A: [0.74, (p) => { p.moveTo([0, 0]).lineTo([0.37, 1]).lineTo([0.74, 0]); p.moveTo([0.13, 0.32]).lineTo([0.61, 0.32]) }],
  R: [0.56, (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.28, 1]).cubicTo([0.62, 1], [0.62, 0.46], [0.28, 0.46], 5).lineTo([0, 0.46]); p.moveTo([0.3, 0.46]).lineTo([0.56, 0]) }],
}

// ------------------------------------------------------------ the model
const U44: P2 = [0.9778, -0.2095]
const V1: P2 = [0, 30.64], V2: P2 = [3.05, 31.43]
const corner = (y0: number, len44: number): P2[] => [[0, y0], V1, V2, [V2[0] + U44[0] * len44, V2[1] + U44[1] * len44]]
const BACK = 0.3
const FRONT = wall([0, 30.64], [0, -30.64]) // Broadway: s = 30.64 - y, to the reader's right
const S = (y: number) => 30.64 - y

export function build(det: boolean) {
  const frame = new Part(), shell = new Part(), glass = new Part(), blue = new Part(), amber = new Part(), red = new Part()
  const vinyl = new Part(), pale = new Part(), panel = new Part(), gold = new Part(), lamp = new Part()
  const k = det ? 6 : 3

  // ---- the old Times Square Studios corner, dark since the studio left
  {
    const pts = corner(5, 10), b = offsetPath(pts, BACK, 0.2, k)
    const path = (d: number, r: number) => offsetPath(pts, d, r, k)
    // the lower fascia, two flat bands that carried the tickers
    cabinet(b, path(2.2, 3), 5.0, 6.3, [], shell)
    cabinet(b, path(2.6, 3.4), 6.3, 7.6, [], shell)
    // the studio's glazing, leaning in toward the top
    const f0 = path(2.4, 3.2), f1 = path(1.5, 2.3)
    for (let i = 0; i < f0.length - 1; i++) {
      const P = (q: P2, z: number): V3 => [q[0], q[1], z], a = f0[i], c = f0[i + 1], out: V3 = [a[1] - c[1], c[0] - a[0], 0]
      face(glass, [P(a, 7.6), P(c, 7.6), P(f1[i + 1], 11.4), P(f1[i], 11.4)], out)
    }
    for (const [i, j] of [[0, 1], [f0.length - 1, f0.length - 2]]) {
      const w: V3 = [f0[i][0] - f0[j][0], f0[i][1] - f0[j][1], 0]
      face(frame, [[...f0[i], 7.6], [...b[i], 7.6], [...b[i], 11.4], [...f1[i], 11.4]], w)
    }
    if (det) { // its mullions along Broadway
      const n = 9
      for (let i = 0; i <= n; i++) {
        const y = 5.1 + (22.5 * i) / n
        strut(frame, [-2.43, y, 7.6], [-1.53, y, 11.4], 0.07)
      }
      strut(frame, [-1.78, 5.1, 10.4], [-1.78, 27.6, 10.4], 0.06)
    }
    // the roll over the windows, then the banded wall with its blank panel
    cabinet(b, path(2.2, 3), 11.4, 12.6, [], shell)
    const top = 19.1, bands = 5, step = (top - 12.6) / bands
    const f = path(1.4, 2.6), g = path(1.15, 2.35)
    if (!det) cabinet(b, f, 12.6, top, [], shell)
    else for (let i = 0; i < bands; i++) {
      const z = 12.6 + i * step
      cabinet(b, f, z + (i ? 0.12 : 0), z + step, [], shell)
      if (i) cabinet(b, g, z, z + 0.12, [], frame)
    }
    cabinet(b, path(1.55, 2.75), top, top + 0.25, [], frame)
    box(shell, FRONT, S(21.5), S(11.2), 12.6, top, 1.4, 1.55, 'b')
    // the piers that carry it to the pavement
    const pier = (a: P2, c: P2) => cabinet(offsetPath([a, c], BACK, 0), offsetPath([a, c], 0.9, 0), 0, 5, [], frame)
    pier([0, 5], [0, 6]); pier([0, 17], [0, 18])
    pier([V2[0] + U44[0] * 9, V2[1] + U44[1] * 9], [V2[0] + U44[0] * 10, V2[1] + U44[1] * 10])
    pier(V1, V2)
  }

  // ---- the printed wrap over the glazing south of it: three blank panels
  for (const [y0, y1] of [[4.4, 1.3], [0.4, -4.8], [-5.7, -11.1]]) {
    box(vinyl, FRONT, S(y0), S(y1), 9.5, 16.8, 0.3, 0.42, 'b')
    if (det) for (let i = 1; i < 4; i++) { const s = S(y0) + (y0 - y1) * i / 4; box(frame, FRONT, s - 0.06, s + 0.06, 9.5, 16.8, 0.42, 0.55, 'btu') }
  }
  for (const y of [0.85, -5.25, -11.5]) box(frame, FRONT, S(y) - 0.3, S(y) + 0.3, 7.9, 17.4, 0.3, 0.7, 'b')

  // ---- Carlo's Bakery: the red screen over the neon name
  {
    const s0 = S(2.3), s1 = S(-11)
    box(red, FRONT, s0, s1, 6.55, 7.9, 0.3, 1.6, 'b')
    box(panel, FRONT, s0 + 0.1, s1 - 0.1, 3.2, 6.55, 0.3, 1.45, 'bt')
    const c = 2.0, at = (u: number, v: number, w: number) => on(FRONT, s0 + 0.45 + u * c, 3.85 + v * c, 1.45 + w)
    outlines(red, CARLOS, { depth: det ? 0.22 : 0.05, flat: !det, side: gold, place: at })
    if (det) {
      const h = 0.34, gap = 0.3, word = [...'TIMES SQUARE'], width = word.reduce((t, ch) => t + (ch === ' ' ? 0.4 : CAP[ch][0] + gap), -gap), m = 4.7 / width
      let u0 = 0
      for (const ch of word) {
        if (ch === ' ') { u0 += 0.4; continue }
        const p = new Pen(), u1 = u0
        CAP[ch][1](p)
        strokes(gold, p.paths, { width: 0.2, depth: 0.06, flat: true, place: (u, v, w) => on(FRONT, s0 + 2.45 + (u1 + u) * m, 3.62 + v * h, 1.45 + w) })
        u0 += CAP[ch][0] + gap
      }
      // the striped awning under it
      const n = 26
      for (let i = 0; i < n; i++) {
        const a = s0 + 0.1 + (s1 - s0 - 0.2) * i / n, b = s0 + 0.1 + (s1 - s0 - 0.2) * (i + 1) / n
        face(i % 2 ? gold : red, [on(FRONT, a, 2.85, 1.9), on(FRONT, b, 2.85, 1.9), on(FRONT, b, 3.2, 1.45), on(FRONT, a, 3.2, 1.45)], [-1, 0, 0.6])
      }
      face(panel, [on(FRONT, s0 + 0.1, 2.85, 1.9), on(FRONT, s1 - 0.1, 2.85, 1.9), on(FRONT, s1 - 0.1, 3.19, 1.4), on(FRONT, s0 + 0.1, 3.19, 1.4)], [1, 0, -1])
    }
  }

  // ---- the address, down its dark pier, toward the pier's south edge as in b1
  box(frame, FRONT, S(-11.7), S(-13.8), 17.4, 24.95, 0.3, 0.42, 'b')
  ;[...'1500'].forEach((ch, i) => outlines(pale, [NUM[ch]], {
    depth: det ? 0.18 : 0.05, flat: !det,
    place: (u, v, w) => on(FRONT, S(-12.8) + u * 0.95, 23.75 - i * 1.02 + v * 0.95, 0.42 + w),
  }))

  // ---- on the roof: the floodlit billboard and the curved screen beside it
  {
    const board = wall([6.7, 15.4], [3.9, -7.5]), L = Math.hypot(2.8, 22.9), z0 = 29.6, z1 = 39.9
    box(frame, board, 0, L, z0, z1, -0.7, 0, 'f')
    { const q = (s: number, z: number) => on(board, s, z, 0); face(vinyl, [q(0, z0), q(L, z0), q(L, z1), q(0, z1)], [board.u[1], -board.u[0], 0]) }
    for (const s of det ? [1, 6, 11.5, 17, 22] : [1, 11.5, 22]) box(frame, board, s - 0.2, s + 0.2, HOST_H, z0, -0.6, -0.2, 'tu')
    box(frame, board, 0.4, L, 28.0, det ? 28.2 : 28.5, -0.3, 2.3) // the catwalk
    if (det) {
      for (let i = 0; i < 10; i++) {
        const s = 2.6 + i * 1.95, a = on(board, s, 28.2, 1.7), b = on(board, s, 28.75, 2)
        strut(frame, a, b, 0.05)
        // each lamp: a dark housing, its lens turned up at the board
        const c = on(board, s, 28.95, 2), n: V3 = [-board.u[1] * 0.72, board.u[0] * 0.72, 0.69], r = 0.34
        const e: V3 = [board.u[0], board.u[1], 0], g: V3 = [n[1] * e[2] - n[2] * e[1], n[2] * e[0] - n[0] * e[2], n[0] * e[1] - n[1] * e[0]]
        const ring = Array.from({ length: 8 }, (_, j): V3 => { const t = Math.PI * j / 4; return [0, 1, 2].map((x) => c[x] + (e[x] * Math.cos(t) + g[x] * Math.sin(t)) * r + n[x] * 0.18) as V3 })
        const tail = [0, 1, 2].map((x) => c[x] - n[x] * 0.28) as V3
        face(lamp, ring, n)
        for (let j = 0; j < 8; j++) { const p = ring[j], q = ring[(j + 1) % 8]; face(frame, [p, q, tail], [0, 1, 2].map((x) => p[x] + q[x] - 2 * c[x] - n[x] * 0.1) as V3) }
      }
      for (let i = 0; i <= 11; i++) { const s = 0.6 + i * 2.05; box(frame, board, s - 0.03, s + 0.03, 28.2, 29.2, 2.2, 2.26, 'tu') }
      box(frame, board, 0.6, L, 29.15, 29.22, 2.2, 2.27)
      // braces behind
      for (const s of [6, 17]) strut(frame, on(board, s, 38, -0.7), on(board, s, HOST_H + 0.2, -3.6), 0.12)
    }
    // the curved screen, round the tower's corner toward 44th Street
    const n = det ? 8 : 4, face2: P2[] = [], back2: P2[] = []
    for (let i = 0; i <= n; i++) { const t = Math.PI - (Math.PI * 0.47 * i) / n; face2.push([18 + 11 * Math.cos(t), 15.8 + 8.2 * Math.sin(t)]); back2.push([18 + 10.2 * Math.cos(t), 15.8 + 7.4 * Math.sin(t)]) }
    cabinet(back2, face2, 29.6, 40.4, [{ z0: 29.85, z1: 40.15, part: blue }], frame)
    for (const i of [0, n / 2, n]) { const [x, y] = back2[i]; cabinet([[x, y - 0.2], [x, y + 0.2]], [[x + 0.4, y - 0.2], [x + 0.4, y + 0.2]], HOST_H, 29.6, [], frame) }
  }
  { // the screen at 43rd Street, round the base's corner
    const x0 = 5.5, y0 = -31.2, x1 = 17, y1 = y0 - (x1 - x0) * 0.2244, z0 = 28, z1 = 37.2
    cabinet([[x1, y1 + 1], [x0 + 1, y0 + 1], [x0 + 1, -23.4]], [[x1, y1], [x0, y0], [x0, -23.4]], z0, z1, [{ z0: z0 + 0.3, z1: z1 - 0.3, part: amber }], frame)
    for (const [x, y] of [[x0 + 0.5, -24.2], [x0 + 0.5, y0 + 0.7], [11.5, -31.7], [x1 - 0.5, y1 + 0.8]]) cabinet([[x - 0.2, y - 0.2], [x - 0.2, y + 0.2]], [[x + 0.2, y - 0.2], [x + 0.2, y + 0.2]], HOST_H, z0, [], frame)
  }
  return { frame, shell, glass, blue, amber, red, vinyl, pale, panel, gold, lamp }
}

// ------------------------------------------------------------ checks and output
/** Distance from p to the host outline, negative inside it. */
function outlineDistance(p: P2): number {
  let inside = false, best = Infinity
  for (let i = 0, j = HOST.length - 1; i < HOST.length; j = i++) {
    const [ax, ay] = HOST[j], [bx, by] = HOST[i]
    if ((ay > p[1]) !== (by > p[1]) && p[0] < ((bx - ax) * (p[1] - ay)) / (by - ay) + ax) inside = !inside
    const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / (dx * dx + dy * dy)))
    best = Math.min(best, Math.hypot(p[0] - ax - t * dx, p[1] - ay - t * dy))
  }
  return inside ? -best : best
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  // the low model's name panel and studio wall share the frame's charcoal, its numerals the billboard's pale
  const merge = (to: Part, p: Part) => { to.pos.push(...p.pos); to.nrm.push(...p.nrm); to.uv.push(...p.uv); p.pos.length = 0 }
  if (!det) { merge(m.frame, m.shell); merge(m.frame, m.panel); merge(m.vinyl, m.pale) }
  const parts = [
    { part: m.frame, material: finish('sign-frame', 0x4a4f57) },
    { part: m.shell, material: finish('studio-shell', 0x5c5a5b) },
    { part: m.glass, material: finish('glass-studio', 0x6c767b, 0.3) },
    { part: m.blue, material: finish('neon-screen-blue', 0x3f68c8) },
    { part: m.amber, material: finish('neon-screen-amber', 0xe0a048) },
    { part: m.red, material: finish('neon-carlos-red', 0xdf3340) },
    {
      part: m.vinyl,
      // printed vinyl, not a screen: unlit by name, washed by its lamps
      material: { ...finish('billboard-vinyl', 0xcfc6b6), floodlight: (p: V3, n: V3) => (p[2] > 29 && Math.hypot(n[0], n[1]) > 0.5 ? 1 - 0.05 * (p[2] - 29.6) : 0) },
    },
    { part: m.pale, material: finish('sign-steel', 0xd9dcdc) },
    { part: m.panel, material: finish('carlos-panel', 0x8c3a38) },
    { part: m.gold, material: finish('carlos-gold', 0xd0a45c) },
    { part: m.lamp, material: FLOODLIGHT },
  ]
  let nearest = Infinity
  for (const { part } of parts)
    for (let i = 0; i < part.pos.length; i += 3)
      if (part.pos[i + 1] < HOST_H - 1e-6) nearest = Math.min(nearest, outlineDistance([part.pos[i], -part.pos[i + 2]]))
  if (nearest < 0.2 - 1e-6) throw new Error(`a sign under the host's height is ${nearest.toFixed(2)} m from its outline`)
  await save('nyc-1500-broadway-signs', '1500 Broadway signs', det, parts, 16.51)
}
