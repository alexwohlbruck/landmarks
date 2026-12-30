/**
 * The TKTS booth and its red steps (2008; Perkins Eastman from the
 * competition design by Choi Ropiha, glass by Dewhurst Macfarlane), Father
 * Duffy Square, Times Square, Manhattan. Procedural, CC0-1.0.
 *   bun generators/nyc-tkts-red-steps.ts   (writes the low and the detail GLB)
 *
 * What it is: a glass wedge between Broadway and Seventh Avenue at 47th
 * Street. Its roof is a flight of 27 wide steps of red glass, lit from inside,
 * rising north to a landing behind a glass wall, past which a sheet of red
 * glass sticks out over the ticket windows. Under the high end stands the
 * booth, a white shell like an arch with rounded shoulders, floodlit at night.
 *
 * Lettering: STYLE.md letters only famous signs. The booth's own name is the
 * exception the user asked for in the sign sweep of December 2026. The "tkts"
 * logotype is traced as filled outlines from t10 (a pylon close by, squared
 * up), not strokes of even width as before. It stands
 * - large and red on both flanks of the shell (east t4, west t11, t12);
 * - in white, reading downwards, on both faces of the two pylons (north t2,
 *   t3, t13; south t9, t11, t12);
 * - ten times along the outer glass over the windows, the second one from the
 *   east red (t3, t5; the old model had eight, on the booth itself). Too small
 *   to read from afar: a band of the two colours in the low model.
 * Left blank or out: the show boards on the pylons (changing content, drawn as
 * dark panels), "a service of Theatre Development Fund", the web address and
 * the window numbers.
 *
 * Map frame: x east, y north, z up, metres, built turned to bearing 29 (the
 * Manhattan grid), so +y is "uptown". Origin: the centroid of OSM
 * way/258619240, which the model replaces. y = 0 is the plaza.
 *
 * Measured from USGS 3DEP lidar (NY_NewYorkCity, flown 2014, 0.5 m grid) in
 * this frame, plaza at 1.45 on its scale (old model's values in brackets):
 * - the flight rises 0.262 m per metre (0.307) over y -9..5, so the first
 *   riser is at y = -10.6 (-10.4), where the plaza is 0.3 m higher than at the
 *   ticket windows, and the last at 6.6 (5.2);
 * - landing and canopy 5.0 m up (4.8), the canopy's edge at y = 10.0 (9.8);
 * - east side x = 6.2; west side x = -(5.85 + 0.25 y), splayed as in OSM and
 *   in the city's footprint (their north-west corners -8.5 and -8.3);
 * - the pylons, 4.9 m (4.5), about (11.0, 7.6) and (-11.9, 7.9).
 * From photos, by fitted cameras: the glass wall under the canopy. t3 and t5
 * together put it at y = 7.8 +- 0.4 and its width at 13.9 m, as the lidar
 * does; t4 puts it at 8.6 +- 0.2; OSM's outline ends at 8.4. Drawn at 8.3, so
 * the canopy sticks out 1.7 m (0.8). The balustrade is the same glass carried
 * 1.4 m above the landing (1.1).
 * From t5 squared up on that wall: the shell's outline, 3.4 m tall in the
 * middle and 13.4 m wide (3.0; drawn 3.3 to stay under the flight), the frieze 2.57-3.18 m up, the ticket windows
 * to 2.0 m, the counter at 1.0 m, thirteen beams under the landing.
 * From t13 squared up: the pylon, 1.6 m wide, its letters and its boards.
 * Published: 27 steps; twelve windows; opened 16 October 2008 (Wikipedia,
 * "TKTS"); competition design by Choi Ropiha, design by Perkins Eastman
 * (Perkins Eastman's project page). Riser 4.7 / 27 = 0.174 m.
 * Estimated: the shell's length and how it stoops under the flight (t4 shows
 * only its north half), the pylons' depth, the beams' depth.
 *
 * Night (t5, t9, t11, t12, t14): the steps glow red, `neon-tkts-red`, the
 * treads a little deeper; the shell and the underside of the flight are
 * floodlit warm white, `_FLOODLIGHT`; the pylons' faces glow red with white
 * letters. The glass walls stay dark and clear.
 * Materials: the walls are see-through, so they are the one translucent
 * `glass`. No surface is bare metal: rails and beams are too thin to read as
 * steel and the band along the flight is painted.
 *
 * Photos (Wikimedia Commons; all EVIDENCE):
 * - t1 "TKTS red stairs jeh.JPG", Jim.henderson, public domain: the flight
 *   from the south-east with Father Duffy, the white stringer, the glass.
 *   https://commons.wikimedia.org/wiki/File:TKTS_red_stairs_jeh.JPG
 * - t2 "TKTS 47 st jeh.JPG", Jim.henderson, public domain: the north face
 *   and booth from 47th St, the NE pylon, the red canopy edge (2008).
 *   https://commons.wikimedia.org/wiki/File:TKTS_47_st_jeh.JPG
 * - t3 "Time Square - TKTS Stand (48193461362).jpg", Ajay Suresh, CC BY 2.0:
 *   straight on from the north, both pylons, platform rail (2019).
 *   https://commons.wikimedia.org/wiki/File:Time_Square_-_TKTS_Stand_(48193461362).jpg
 * - t4 "TKTS Booth @ Times Square (3619286756).jpg", Rob Young, CC BY 2.0:
 *   from the south-east; the east face, its red "tkts", the stringer.
 *   https://commons.wikimedia.org/wiki/File:TKTS_Booth_@_Times_Square_(3619286756).jpg
 * - t5 "TKTS - Times Square, New York, NY, USA - August 19, 2015 01.jpg",
 *   Giorgio Galeotti, CC BY 4.0: the north face at night, the red-edged
 *   canopy, the lit booth and frieze. Night reference.
 *   https://commons.wikimedia.org/wiki/File:TKTS_-_Times_Square,_New_York,_NY,_USA_-_August_19,_2015_01.jpg
 * - t9 "Times Square New York (11600389534).jpg", Mack Male, CC BY-SA 2.0:
 *   the flight lit at night from the south-west, a pylon's south face.
 *   https://commons.wikimedia.org/wiki/File:Times_Square_New_York_(11600389534).jpg
 * - t10 "Tickets, tickets, tickets (5948993972).jpg", Missi, CC BY 2.0: the
 *   east pylon and the glass corner close by; the logotype's trace.
 *   https://commons.wikimedia.org/wiki/File:Tickets,_tickets,_tickets_(5948993972).jpg
 * - t11 "Times Square New York (11600844266).jpg", Mack Male, CC BY-SA 2.0:
 *   the west flank and pylon at night.
 *   https://commons.wikimedia.org/wiki/File:Times_Square_New_York_(11600844266).jpg
 * - t12 "Half Price TIckets (29529570295).jpg", Paul Sableman, CC BY 2.0: the
 *   west flank, its red "tkts", the pylon; night, 2016.
 *   https://commons.wikimedia.org/wiki/File:Half_Price_TIckets_(29529570295).jpg
 * - t13 "Times Sq Apr 2017 02.jpg", Epicgenius, CC BY-SA 4.0: the east pylon
 *   and the north face square on.
 *   https://commons.wikimedia.org/wiki/File:Times_Sq_Apr_2017_02.jpg
 * - t14 "Wet Night in Times Square (pano).jpg", Eric Kilby, CC BY-SA 2.0: the
 *   lit east flank.
 *   https://commons.wikimedia.org/wiki/File:Wet_Night_in_Times_Square_(pano).jpg
 * - t15 "2009 New York City Times Square 01.jpg", Nicholas Hartmann, CC BY-SA
 *   4.0: from above; the splay of the flight, both pylons.
 *   https://commons.wikimedia.org/wiki/File:2009_New_York_City_Times_Square_01.jpg
 *
 * Doubts: the steps are one even flight; the handrails that part it are left
 * out. The canopy's overhang rests on camera fits that differ by 0.8 m. The
 * pylons' places are good to about half a metre.
 * The map's terrain is up to 0.45 m higher at the foot of the flight than the
 * lidar's ground, so the two lowest steps can sink into it.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'
import { outlines, curve, type Glyph, type Pt } from './outline-letters'
import { box, face, on, strut, wall, type Wall } from './nyc-two-times-square-signs'

const Y0 = -10.6, YT = 6.62, YW = 8.3, YN = 10 // first riser, last riser, glass wall, canopy edge
const H = 5, N = 27, FOOT = 0.3, R = (H - FOOT) / N, T = (YT - Y0) / (N - 1)
const XE = 6.2, RAIL = 1.4, BAND = 0.5
const xW = (y: number) => -(5.85 + 0.25 * y)
/** The line through the feet of the risers: the top of the white band. */
const line = (y: number) => Math.min(H - R, Math.max(0, FOOT + ((y - Y0) * R) / T))
const under = (y: number) => Math.max(0, line(y) - BAND)
const YS = Y0 + ((BAND - FOOT) * T) / R // where the band's lower edge leaves the ground

/** "tkts" with the k 1 tall, its left edge at u = 0 (t10). `n` segments a curve. */
function logo(n: number): Glyph[] {
  const t = (x: number, top: number): Glyph => ({ ring: [
    [x + 0.1, top], [x + 0.283, top], [x + 0.283, 0.745], [x + 0.405, 0.745], [x + 0.405, 0.59], [x + 0.283, 0.59],
    ...curve([x + 0.283, 0.22], [x + 0.283, 0.135], [x + 0.405, 0.142], n), ...curve([x + 0.405, 0], [x + 0.1, -0.05], [x + 0.1, 0.17], n + 1),
    [x + 0.1, 0.59], [x, 0.59], [x, 0.745], [x + 0.1, 0.745]] })
  const k: Glyph = { ring: [[0.415, 0], [0.605, 0], [0.605, 0.235], [0.69, 0.32], [0.862, 0], [1.08, 0], [0.82, 0.465], [1.065, 0.745], [0.87, 0.745], [0.605, 0.46], [0.605, 1], [0.415, 1]] }
  const s: Glyph = { ring: [
    ...curve([1.957, 0.535], [1.95, 0.79], [1.677, 0.785], n), ...curve([1.677, 0.785], [1.38, 0.785], [1.364, 0.54], n), ...curve([1.364, 0.54], [1.365, 0.37], [1.6, 0.325], n),
    ...curve([1.6, 0.325], [1.79, 0.295], [1.78, 0.21], n), ...curve([1.78, 0.21], [1.76, 0.12], [1.66, 0.125], n), ...curve([1.66, 0.125], [1.54, 0.125], [1.535, 0.258], n),
    ...curve([1.347, 0.258], [1.35, -0.01], [1.66, -0.01], n), ...curve([1.66, -0.01], [1.975, -0.005], [1.983, 0.25], n), ...curve([1.983, 0.25], [1.98, 0.42], [1.74, 0.47], n),
    ...curve([1.74, 0.47], [1.54, 0.5], [1.545, 0.565], n), ...curve([1.545, 0.565], [1.56, 0.65], [1.67, 0.65], n), ...curve([1.67, 0.65], [1.775, 0.645], [1.785, 0.535], n)] }
  const clean = (g: Glyph): Glyph => ({ ring: g.ring.filter((p, i, a) => { const q = a[(i + a.length - 1) % a.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6 }) })
  return [t(0, 0.936), k, t(0.98, 0.955), s].map(clean)
}
const WORD = 1.983

// The shell's outline in the plane of the ticket windows: half-width, height (t5).
const ARCH: Pt[] = [[6.55, 0], [6.72, 1.23], [6.62, 2.08], [6.36, 2.55], [5.8, 2.88], [4.8, 3.1], [3.15, 3.24], [0, 3.32]]

function build(det: boolean) {
  const red = new Part(), tread = new Part(), glass = new Part(), band = new Part(), shell = new Part(), dark = new Part(), booth = new Part(), white = new Part(), grey = new Part(), steel = new Part()
  const EAST: Wall = wall([XE, Y0], [XE, YW]), WEST: Wall = wall([xW(YW), YW], [xW(Y0), Y0]), NORTH: Wall = wall([XE, YW], [xW(YW), YW])
  const E: V3 = [1, 0, 0], W: V3 = [-1, -0.25, 0], up: V3 = [0, 0, 1], down: V3 = [0, 0, -1]

  // ---------------------------------------------------------- the flight
  for (let k = 1; k <= N; k++) {
    const y = Y0 + (k - 1) * T, y2 = k === N ? YW : y + T, z0 = FOOT + (k - 1) * R, z1 = z0 + R
    face(red, [[xW(y), y, k > 1 ? z0 : 0], [XE, y, k > 1 ? z0 : 0], [XE, y, z1], [xW(y), y, z1]], [0, -1, 0])
    face(tread, [[xW(y), y, z1], [XE, y, z1], [XE, y2, z1], [xW(y2), y2, z1]], up)
    // the step's ends, above the band
    for (const [x, o] of [[() => XE, E], [xW, W]] as [(y: number) => number, V3][]) {
      const end: V3[] = [[x(y), y, z0], [x(y2), y2, line(y2)], [x(y2), y2, z1], [x(y), y, z1]]
      face(red, k === N ? end : [end[0], end[2], end[3]], o)
    }
  }
  // the white band along both sides and the pale underside between them
  for (const [a, b] of [[Y0, YS], [YS, YT], [YT, YW]]) {
    for (const [x, o] of [[() => XE, E], [xW, W]] as [(y: number) => number, V3][]) {
      const q: V3[] = [[x(a), a, line(a)], [x(b), b, line(b)], [x(b), b, under(b)], [x(a), a, under(a)]]
      face(band, q, o)
    }
    if (a !== Y0) face(shell, [[xW(a), a, under(a)], [XE, a, under(a)], [XE, b, under(b)], [xW(b), b, under(b)]], [0, 0.26, -1])
  }
  face(band, [[XE, YW, under(YW)], [xW(YW), YW, under(YW)], [xW(YW), YW, H], [XE, YW, H]], [0, 1, 0])

  // ---------------------------------------------------------- the canopy, a sheet of red glass
  const cw = xW(YW), c0 = H - 0.12
  face(red, [[cw, YW, H], [XE, YW, H], [XE, YN, H], [cw, YN, H]], up)
  face(red, [[cw, YW, c0], [XE, YW, c0], [XE, YN, c0], [cw, YN, c0]], down)
  face(red, [[cw, YN, c0], [XE, YN, c0], [XE, YN, H], [cw, YN, H]], [0, 1, 0])
  face(red, [[XE, YW, c0], [XE, YN, c0], [XE, YN, H], [XE, YW, H]], E)
  face(red, [[cw, YW, c0], [cw, YN, c0], [cw, YN, H], [cw, YW, H]], [-1, 0, 0])

  // ---------------------------------------------------------- the glass walls, carried up as balustrades
  const G = 0.06, top = (y: number) => line(y) + R + RAIL
  for (const [x, o] of [[() => XE + G, E], [(y: number) => xW(y) - G, W]] as [(y: number) => number, V3][])
    for (const [a, b] of [[Y0, YT], [YT, YW + G]])
      face(glass, [[x(a), a, 0], [x(b), b, 0], [x(b), b, top(b)], [x(a), a, top(a)]], o)
  for (const [z0, z1] of [[0, c0], [H, H + RAIL]])
    face(glass, [[XE + G, YW + G, z0], [cw - G, YW + G, z0], [cw - G, YW + G, z1], [XE + G, YW + G, z1]], [0, 1, 0])
  if (det) {
    // the handrail's line along the flight and the landing, and the joints of the panes
    const rail = (x: (y: number) => number, a: number, b: number) => strut(steel, [x(a), a, top(a) - 0.22], [x(b), b, top(b) - 0.22], 0.03)
    for (const x of [() => XE - 0.05, (y: number) => xW(y) + 0.05]) { rail(x, Y0, YT); rail(x, YT, YW - 0.05) }
    strut(steel, [XE - 0.05, YW - 0.05, H + RAIL - 0.22], [cw + 0.05, YW - 0.05, H + RAIL - 0.22], 0.03)
    const l = XE - cw
    for (let i = 0; i <= 7; i++) for (const [z0, z1] of [[0, c0], [H, H + RAIL]]) box(steel, NORTH, i * l / 7 - 0.02, i * l / 7 + 0.02, z0, z1, G, G + 0.03, 'btu')
    for (let i = 0; i < 9; i++) {
      const y = Y0 + ((YW - Y0) * i) / 9
      box(steel, EAST, y - Y0 - 0.02, y - Y0 + 0.02, 0, top(y), G, G + 0.03, 'bu')
      const s = (YW - y) * Math.hypot(1, 0.25)
      box(steel, WEST, s - 0.02, s + 0.02, 0, top(y), G, G + 0.03, 'bu')
    }
    // thirteen beams under the landing, following the flight down to the shell
    for (let i = 0; i < 13; i++) {
      const u = 0.03 + (0.94 * i) / 12, x = (y: number) => XE + (xW(y) - XE) * u, a = YW - 0.1, m = YT - 0.4, b = 2.2
      for (const [p, q] of [[a, m], [m, b]]) {
        const zp = under(p), zq = under(q), d = 0.32
        for (const s of [-1, 1]) face(steel, [[x(p) + s * 0.06, p, zp], [x(q) + s * 0.06, q, zq], [x(q) + s * 0.06, q, zq - d], [x(p) + s * 0.06, p, zp - d]], [s, 0, 0])
        face(steel, [[x(p) - 0.06, p, zp - d], [x(p) + 0.06, p, zp - d], [x(q) + 0.06, q, zq - d], [x(q) - 0.06, q, zq - d]], down)
      }
      face(steel, [[x(a) - 0.06, a, under(a)], [x(a) + 0.06, a, under(a)], [x(a) + 0.06, a, under(a) - 0.32], [x(a) - 0.06, a, under(a) - 0.32]], [0, 1, 0])
    }
  }

  // ---------------------------------------------------------- the booth's shell
  const FRONT = YW - 0.5, A = ARCH[1][0]
  const stoop = (y: number) => Math.min(1, (under(y) - 0.02) / 3.32)
  // half-width, height -> plan; the west side follows the splay, and the shell stoops under the flight
  const at = (y: number, w: number, z: number): V3 => { const e = XE - 0.28, west = xW(y) + 0.3; return [(e + west) / 2 + (w / A) * (e - west) / 2, y, z * stoop(y)] }
  const arch: Pt[] = [...(det ? ARCH : ARCH.filter((_, i) => i !== 2 && i !== 5)), ...(det ? ARCH : ARCH.filter((_, i) => i !== 2 && i !== 5)).slice(0, -1).reverse().map(([w, z]): Pt => [-w, z])]
  const ys = [FRONT, 3, 0, -3.7]
  for (let j = 0; j + 1 < ys.length; j++) for (let i = 0; i + 1 < arch.length; i++) {
    const [p, q] = [arch[i], arch[i + 1]], mid = (p[0] + q[0]) / 2
    face(shell, [at(ys[j], ...p), at(ys[j], ...q), at(ys[j + 1], ...q), at(ys[j + 1], ...p)], [mid / 6, 0, (p[1] + q[1]) / 3.4 - 0.2])
  }
  face(shell, arch.map((p) => at(ys[3], ...p)), [0, -1, 0])
  // its front: a pale rim, dark over the windows, frosted glass below
  const SILL = 2
  const cutAt = (z: number) => { let i = 0; while (ARCH[i + 1][1] < z) i++; const [a, b] = [ARCH[i], ARCH[i + 1]]; return a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) }
  const inner = (w: number, z: number): Pt => [w * 0.975, z * 0.965]
  face(shell, arch.map((p) => at(FRONT, ...p)), [0, 1, 0])
  const w2 = cutAt(SILL) * 0.975, y1 = FRONT + 0.03, y2 = FRONT + 0.05
  const above = arch.filter((p) => p[1] > SILL + 0.2).map((p) => inner(...p))
  face(dark, [[w2, SILL] as Pt, ...above, [-w2, SILL] as Pt].map((p) => at(y1, ...p)), [0, 1, 0])
  const below = arch.filter((p) => p[1] < SILL).map((p) => inner(...p)), half = below.length / 2
  face(booth, [...below.slice(0, half), [w2, SILL] as Pt, [-w2, SILL] as Pt, ...below.slice(half)].map((p) => at(y1, ...p)), [0, 1, 0])
  const BOOTH = wall([at(y2, 6.3, 0)[0], y2], [at(y2, -6.3, 0)[0], y2]), l = BOOTH.o[0] - at(y2, -6.3, 0)[0]
  box(det ? steel : dark, BOOTH, 0, l, 0.95, 1.05, 0, det ? 0.16 : 0.04, 'b')
  if (det) for (let i = 0; i < 12; i++) {
    const s = ((i + 0.5) * l) / 12
    box(dark, BOOTH, s - 0.42, s + 0.1, 1.78, SILL, 0, 0.02, 'btulr') // the opening over the pane
    box(dark, BOOTH, s + 0.12, s + 0.16, 1.05, SILL, 0, 0.02, 'btulr')
  }

  // ---------------------------------------------------------- the lettering
  // On the flanks, bent over the shell; read from outside, so it runs north on the east side and south on the west.
  const cap = 2.25, base = 0.38, word = logo(det ? 5 : 2)
  const flat = new Part()
  outlines(flat, word, { depth: 0, flat: true, place: (u, v, w) => [u, -w, v] })
  const bends = ARCH.slice(1).map(([, z]) => (z - base) / cap)
  for (const s of [1, -1]) {
    const y0 = s > 0 ? 3.05 : 3.05 + WORD * cap
    const put = ([u, v]: Pt): V3 => {
      const y = y0 + s * u * cap, z = base + v * cap; let i = 0
      while (i < ARCH.length - 2 && ARCH[i + 1][1] < z - 1e-6) i++
      const [a, b] = [ARCH[i], ARCH[i + 1]], [x] = at(y, s * (a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1])), z)
      return [x + s * 0.05, y, z + 0.02]
    }
    for (let i = 0; i < flat.pos.length; i += 9) {
      let rest: Pt[] = [0, 3, 6].map((j) => [flat.pos[i + j], flat.pos[i + j + 1]])
      for (const v of [...bends, 9]) { // cut each triangle where the shell bends
        const cut = (keep: (p: Pt) => boolean) => rest.flatMap((p, k): Pt[] => {
          const q = rest[(k + 1) % rest.length], t = (v - p[1]) / (q[1] - p[1])
          return [...(keep(p) ? [p] : []), ...(keep(p) !== keep(q) && t > 1e-6 && t < 1 - 1e-6 ? [[p[0] + (q[0] - p[0]) * t, v] as Pt] : [])]
        })
        const low = cut((p) => p[1] <= v), high = cut((p) => p[1] > v)
        if (low.length > 2) face(red, low.map(put), [s, 0, 0.1])
        rest = high
        if (rest.length < 3) break
      }
    }
  }
  // the frieze on the outer glass, ten times, the second red
  const f0 = 0.48, pitch = 1.28, fz = 2.57, fc = 0.61
  if (det) {
    const small = logo(3)
    for (let i = 0; i < 10; i++) outlines(i === 1 ? red : grey, small, { depth: 0.02, flat: true, place: (u, v, w) => on(NORTH, f0 + i * pitch + u * fc, fz + v * fc, G + 0.01 + w) })
  } else for (const [p, a, b] of [[band, 0, 1], [red, 1, 2], [band, 2, 10]] as [Part, number, number][])
    face(p, [on(NORTH, f0 + a * pitch, fz, G + 0.03), on(NORTH, f0 + b * pitch, fz, G + 0.03), on(NORTH, f0 + b * pitch, fz + 0.4, G + 0.03), on(NORTH, f0 + a * pitch, fz + 0.4, G + 0.03)], [0, 1, 0])

  // ---------------------------------------------------------- the pylons
  const PW = 1.6, PD = 0.5, PH = 4.9
  for (const [cx, cy] of [[11, 7.6], [-11.9, 7.9]]) for (const s of [1, -1]) {
    const w = wall([cx + (s * PW) / 2, cy + (s * PD) / 2], [cx - (s * PW) / 2, cy + (s * PD) / 2])
    box(red, w, 0, PW, 0.18, PH, -PD / 2, 0, 'bulr')
    box(steel, w, 0, PW, 0, 0.18, -PD / 2, 0, 'but')
    box(steel, w, 0, PW, 0, PH, -PD / 2, 0, 'bftu')
    // reading downwards: the text runs down, its feet to the reader's left
    outlines(white, word, { depth: 0.03, flat: true, place: (u, v, d) => on(w, 0.435 + v * 0.915, 4.72 - u * 0.993, 0.01 + d) })
    for (const [a, b] of [[1.94, 2.41], [1.17, 1.69]]) box(dark, w, 0.25, 1.4, a, b, 0, 0.03, 'btulr')
  }
  return { red, tread, band, shell, dark, booth, white, grey, steel, glass }
}

/** Lit by the lamps under the flight: the shell and the soffit, not the band outside or the pylons. */
const lit = (p: V3, n: V3) => (n[2] < -0.5 ? 0.7 : p[1] >= YW || p[0] > XE - 0.05 || p[0] < xW(p[1]) + 0.05 ? 0 : 0.85)
/** Move all of `from` into `to`: the low model has six materials. */
const merge = (to: Part, ...from: Part[]) => { for (const f of from) { for (const k of ['pos', 'nrm', 'uv'] as const) to[k] = to[k].concat(f[k]); f.pos = [] } }
for (const det of [false, true]) {
  const m = build(det)
  if (!det) { merge(m.shell, m.band, m.booth, m.steel) }
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: m.red, material: finish('neon-tkts-red', 0xd8343a, 0.4) },
    { part: m.tread, material: finish('neon-tkts-tread', 0xb02a33, 0.3) },
    { part: m.white, material: finish('neon-tkts-white', 0xf4eee8) },
    { part: m.band, material: finish('band-white', 0xd5d8d8, 0.6) },
    { part: m.shell, material: { ...finish('booth-shell', 0xf1e8d8), floodlight: lit } },
    { part: m.dark, material: finish('booth-dark', 0x4f555b) },
    { part: m.booth, material: { ...finish('booth-frosted', 0xc6cfcd), floodlight: () => 0.55 } },
    { part: m.grey, material: { ...finish('frieze-grey', 0xa9adb0), floodlight: () => 0.45 } },
    { part: m.steel, material: finish('rail-steel', 0xb4b9bc) },
    { part: m.glass, material: { name: 'glass', color: 0x8cc6dd, roughness: 0.2, opacity: 0.22, doubleSided: true } },
  ].filter((x) => x.part.triangles)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('TKTS booth and red steps', parts, {
    license: 'CC0-1.0', bearing: 29, elevation: 0, height: top,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', replaces: ['way/258619240'],
  })
  const name = `nyc-tkts-red-steps${det ? '.detail' : ''}`
  console.log(`${name}: ${triangles} triangles, ${glb.length} bytes, ${top.toFixed(1)} m; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url).pathname, glb)
}
