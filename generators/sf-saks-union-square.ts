/**
 * Saks Fifth Avenue, San Francisco: 384 Post Street, on the north side of
 * Union Square at the corner of Post and Powell. Opened in 1981 (Hellmuth,
 * Obata & Kassabaum), closed in 2025; the building still stands.
 *
 * A five-storey store faced in pale stone. What people know it by:
 *  - the rounded corner at Post and Powell: a drum with a ring course at
 *    every floor, curved windows between round pilasters, and the brass main
 *    entrance at its foot;
 *  - the deep overhanging attic band that sweeps round that corner and along
 *    Post and Powell, with "SAKS FIFTH AVENUE" in big dark capitals along
 *    the Post face (to the square);
 *  - the stone grid: round half-columns, paired where the facade breaks into
 *    sections, a string course at every floor, square deep-set windows only
 *    on the top and first floors of the wide sections and on every floor of
 *    the narrow bay between them, blank stone panels elsewhere;
 *  - brass-framed shop windows with black awnings along the ground floor.
 *
 * Sources (open evidence only):
 *  - OSM way/32863589 (building=retail, height 27): the outline, rounded at
 *    the Post/Powell corner (fitted: radius 8.1 m). Neighbours: Beacon Grand
 *    way/32863429 (north, party wall), Tiffany way/35536963 (east, party
 *    wall); Beacon Grand's part way/148758721 only touches the north wall.
 *  - USGS lidar USGS_LPC_CA_NoCAL_Wildfires_B5b_2018 (flight 2018), 0.5 m
 *    grid: main roof 28.3 m, attic band top 31.0 m, about 3 m deep along Post
 *    and Powell and overhanging the walls by about 1.2 m, none along the
 *    east strip; a rooftop penthouse at the north-east (33.6 m, 36.1 m), a
 *    raised roof deck behind the Powell band at band height.
 *    All heights from the lowest ground under the outline, the Post sidewalk
 *    at the east party wall. Post falls 1.4 m eastward along the front,
 *    Powell climbs 3 m northward; the model sinks into it on that side.
 *  - Photos (Wikimedia Commons, Flickr):
 *    · Saks Fifth Avenue San Francisco 01.jpg and 02.jpg, Stilfehler,
 *      CC BY-SA 4.0 (the drum, the Powell and Post faces, ground floor);
 *    · Saks Fifth Avenue SF 1.JPG, BrokenSphere, CC BY-SA 3.0 (the Post face);
 *    · Saks fifth ave SF.JPG, Bigroger27509, CC BY 3.0 (window pattern and
 *      the lettering, nearly square on);
 *    · San Francisco, Union Square (6).jpg, Pierre André Leclercq,
 *      CC BY-SA 4.0 (the whole Post face, sections and bays);
 *    · Dewey Monument, Union Square.jpg, Supercarwaar, CC BY-SA 4.0;
 *    · Saks Fifth Avenue, boarded up, San Francisco (July 2020).jpg,
 *      Billie Grace Ward, CC BY 2.0 (shopfront columns, brass frames, awnings);
 *    · Saks San Francisco is now closed.jpg, Evan0512, CC BY-SA 4.0 (drum
 *      windows and rings, the entrance);
 *    · Union Square, San Francisco - panoramio (1).jpg, Alen Ištoković,
 *      CC BY 3.0, and "Saks Fifth Avenue and Tiffany & Co", Glen Bowman,
 *      CC BY 2.0 (Flickr 21001742889): from the south-east.
 *  - Colours from those daylight photos, pulled to the palette's lightness:
 *    the stone a warm pale grey-beige #e3dccd; the windows dark bronze-grey
 *    #5b5f63; the letters and awnings near black, drawn at the charcoal floor
 *    #4a4f57; brass #b8a06a. Night: the store is closed and empty, so its
 *    glass is a dark finish, not `window`; only the entrance doors glow.
 *  - Estimated from the photos: storey heights (ground floor 6.6 m, then
 *    5.2 m; band 27.4 to 31.0 m), the section and bay widths along Post
 *    (three 5.9 m bays, a 5 m narrow bay, three bays, a 2.8 m plain strip at
 *    the east end), the window sizes, the lettering (cap height 1.8 m, 30.6 m
 *    long, centred on the straight part of the band), the drum's windows.
 *
 * Doubts: no street photo shows the north half of the Powell face square on;
 * its window pattern repeats the Post logic (estimated). The drum's own small
 * "SAKS FIFTH AVENUE" over the door is in the detail model only. No photo
 * shows a second door on Post or Powell, so none is drawn. The lidar sits
 * about 1 m east of OSM here; OSM is used for the walls (shared with the
 * neighbours).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, rect, walls, cap, block } from './chi-aon-center'
import { Pen, strokes } from './lettering'

const ID = 'sf-saks-union-square'
const ANCHOR: [number, number] = [37.7886189, -122.4081063]
const BEARING = 350.8

const STONE = finish('saks-stone', 0xe3dccd)
// The store closed in 2025 and stands empty: its glass stays dark at night, so
// it takes a finish name rather than `window` (which the map lights).
const WIN = finish('saks-glass', 0x5b5f63, 0.35)
const DARK = finish('saks-black', 0x4a4f57)
const BRASS = finish('saks-brass', 0xb8a06a, 0.5)
const DOOR = PALETTE.entrance
const ROOF = PALETTE.roof

// ---------------------------------------------------------------- the plan
const XW = -25.9, XE = 25.4, YS = -20.8, YN = 20.8 // walls: Powell, party, Post, party
const C: XY = [-17.8, -12.7], R = 8.1 // the drum: centre and radius
const BAND_OUT = 1.2, BAND_DEEP = 3.0, BAND_END = 22.6 // the attic band
const S0 = 6.6, PITCH = 5.2, BAND0 = 27.4, BAND1 = 31.0, ROOF_Z = 28.3
const strings = [0, 1, 2, 3].map((k) => S0 + k * PITCH) // floor lines of storeys 1-4

/** Sidewalk height above the model's base (lidar: Post falls east, Powell climbs north). */
const g = (x: number, y: number) => Math.max(0, 0.7 - 0.0275 * x + 0.071 * (y + 21))

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())
const arcPts = (c: XY, r: number, t0: number, t1: number, n: number): XY[] =>
  Array.from({ length: n + 1 }, (_, i) => { const t = t0 + ((t1 - t0) * i) / n; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] as XY })
const DEG = Math.PI / 180

/** A local frame at a base point: du along u, o outward (right of u), z up. */
function frame(base: XY, u: XY) {
  const n: XY = [u[1], -u[0]]
  return (du: number, o: number, z: number): V3 => [base[0] + u[0] * du + n[0] * o, base[1] + u[1] * du + n[1] * o, z]
}
/** The drum surface: angle t (radians), radius R + o. */
const onDrum = (t: number, o: number, z: number): V3 => [C[0] + (R + o) * Math.cos(t), C[1] + (R + o) * Math.sin(t), z]
const drumFrame = (t: number) => frame([C[0] + R * Math.cos(t), C[1] + R * Math.sin(t)], [-Math.sin(t), Math.cos(t)])

/** A flat rectangle standing `o` out from a frame, du0..du1, z0..z1. */
function panel(p: Part, F: ReturnType<typeof frame>, du0: number, du1: number, z0: number, z1: number, o = 0.05) {
  p.quad(F(du0, o, z0), F(du1, o, z0), F(du1, o, z1), F(du0, o, z1))
}
/** A box proud of a frame by d: du0..du1, z0..z1 (back face left out). */
function proud(p: Part, F: ReturnType<typeof frame>, du0: number, du1: number, z0: number, z1: number, d: number, o0 = 0, bottom = true, top = true) {
  p.quad(F(du0, o0 + d, z0), F(du1, o0 + d, z0), F(du1, o0 + d, z1), F(du0, o0 + d, z1))
  p.quad(F(du0, o0, z0), F(du0, o0 + d, z0), F(du0, o0 + d, z1), F(du0, o0, z1))
  p.quad(F(du1, o0 + d, z0), F(du1, o0, z0), F(du1, o0, z1), F(du1, o0 + d, z1))
  if (top) p.quad(F(du0, o0 + d, z1), F(du1, o0 + d, z1), F(du1, o0, z1), F(du0, o0, z1))
  if (bottom) p.quad(F(du0, o0, z0), F(du1, o0, z0), F(du1, o0 + d, z0), F(du0, o0 + d, z0))
}
/** A round half-column on a frame at du, radius r, z0..z1. */
function halfColumn(p: Part, F: ReturnType<typeof frame>, du: number, r: number, z0: number, z1: number, seg: number) {
  const q = Array.from({ length: seg + 1 }, (_, k) => { const f = Math.PI - (Math.PI * k) / seg; return [du + r * Math.cos(f), r * Math.sin(f)] })
  for (let k = 0; k < seg; k++) p.quad(F(q[k][0], q[k][1], z0), F(q[k + 1][0], q[k + 1][1], z0), F(q[k + 1][0], q[k + 1][1], z1), F(q[k][0], q[k][1], z1))
}
/** A curved panel on the drum, t0..t1, o out. */
function drumPanel(p: Part, t0: number, t1: number, z0: number, z1: number, o: number, seg: number) {
  for (let k = 0; k < seg; k++) {
    const a = t0 + ((t1 - t0) * k) / seg, b = t0 + ((t1 - t0) * (k + 1)) / seg
    p.quad(onDrum(a, o, z0), onDrum(b, o, z0), onDrum(b, o, z1), onDrum(a, o, z1))
  }
}
/** A ring course round the drum: d out, z0..z1, with top and soffit. */
function drumRing(p: Part, t0: number, t1: number, z0: number, z1: number, d: number, seg: number) {
  for (let k = 0; k < seg; k++) {
    const a = t0 + ((t1 - t0) * k) / seg, b = t0 + ((t1 - t0) * (k + 1)) / seg
    p.quad(onDrum(a, d, z0), onDrum(b, d, z0), onDrum(b, d, z1), onDrum(a, d, z1))
    p.quad(onDrum(a, d, z1), onDrum(b, d, z1), onDrum(b, 0, z1), onDrum(a, 0, z1))
    p.quad(onDrum(a, 0, z0), onDrum(b, 0, z0), onDrum(b, d, z0), onDrum(a, d, z0))
  }
}

// The body: Powell wall, the drum, Post wall, the party walls.
const DRUM_SEG_LO = 8, DRUM_SEG_HI = 16
// Deep slots either side of the drum (Stilfehler 01) set it apart from the flat faces.
const SLOT_W = 1.2, SLOT_D = 0.9
const body = (seg: number): XY[] => ccw([
  [XE, YS], [XE, YN], [XW, YN], [XW, C[1] + SLOT_W], [XW + SLOT_D, C[1] + SLOT_W], [XW + SLOT_D, C[1]], [XW, C[1]],
  ...arcPts(C, R, 180 * DEG, 270 * DEG, seg).slice(1, -1),
  [C[0], YS], [C[0], YS + SLOT_D], [C[0] + SLOT_W, YS + SLOT_D], [C[0] + SLOT_W, YS],
])
// The attic band: an L round the corner, rounded at the corner and at its east end.
const bandRing = (seg: number): XY[] => {
  // the corner overhangs the drum by 2 m (photos), more than the 1.2 m along the sides
  const ro = 7.4, ri = ro - BAND_DEEP
  const yo = YS - BAND_OUT, xo = XW - BAND_OUT, yi = YS + (BAND_DEEP - BAND_OUT), xi = XW + (BAND_DEEP - BAND_OUT)
  return ccw([
    ...arcPts([BAND_END - BAND_OUT, YS], BAND_OUT, 0, -90 * DEG, 4), // east end, round
    ...arcPts([xo + ro, yo + ro], ro, 270 * DEG, 180 * DEG, seg),
    [xo, YN], [xi, YN],
    ...arcPts([xo + ro, yo + ro], ri, 180 * DEG, 270 * DEG, seg),
    [BAND_END, yi],
  ])
}

// Facade bays. Each wall runs from the drum outward; `cols` are half-column
// centres (pairs where sections meet), `bays` the window bays between them
// with the storeys (1-4) that have windows.
type Bay = { c: number; w: number; rows: number[] }
const POST = { // along x, wall y = YS, from the drum tangent (x = -17.8) east
  cols: [-16.1, -11.0, -5.6, -0.65, 0.45, 4.55, 5.65, 11.3, 17.0, 21.5, 22.6],
  bays: [
    { c: -13.55, w: 3.2, rows: [1, 4] }, { c: -8.3, w: 3.2, rows: [1, 4] }, { c: -3.1, w: 3.1, rows: [1, 4] },
    { c: 2.5, w: 2.7, rows: [1, 2, 3, 4] },
    { c: 8.5, w: 3.3, rows: [1, 4] }, { c: 14.15, w: 3.3, rows: [1, 4] }, { c: 19.25, w: 3.0, rows: [1, 4] },
  ] as Bay[],
}
const POWELL = { // along -y from the drum tangent (y = -12.7) north; du = -12.7 - y... expressed as y
  cols: [-11.0, -6.3, -1.7, -0.6, 3.5, 4.6, 10.0, 15.4, 20.3],
  bays: [
    { c: -8.65, w: 3.0, rows: [4] }, { c: -4.0, w: 3.0, rows: [4] },
    { c: 1.45, w: 2.6, rows: [1, 2, 3, 4] },
    { c: 7.3, w: 3.2, rows: [1, 4] }, { c: 12.7, w: 3.2, rows: [1, 4] }, { c: 17.85, w: 3.0, rows: [1, 4] },
  ] as Bay[],
}
// The drum's windows (angle centre, half-width in degrees) and its pilasters.
const DRUM_WIN = [{ t: 196, h: 7.5 }, { t: 225, h: 11 }, { t: 254, h: 7.5 }]
const DRUM_COLS = [183, 208.5, 241.5, 267]

export function build(D: boolean): Array<{ part: Part; material: Swatch }> {
  const q = { stone: new Part(), win: new Part(), dark: new Part(), brass: new Part(), door: new Part(), roof: new Part() }
  const dseg = D ? DRUM_SEG_HI : DRUM_SEG_LO
  const colSeg = D ? 6 : 4, colR = 0.5

  // ---- body and roof
  const B = body(dseg)
  walls(q.stone, B, 0, ROOF_Z)
  cap(q.roof, B, ROOF_Z)

  // ---- the attic band and its lettering
  const BR = bandRing(dseg)
  block(q.stone, q.stone, BR, BAND0, BAND1, 0.45) // its top edge rounded off
  cap(q.stone, BR, BAND0, false)
  {
    // SAKS FIFTH AVENUE: a humanist sans with pointed A and V (Bigroger27509,
    // Leclercq): cap height 1.8 m, 30.6 m long, on the Post face.
    const { pen, width } = word('SAKS FIFTH AVENUE', 0.39, 1.25)
    const H = 30.6 / width, x0 = 2.4 - 15.3, zc = (BAND0 + BAND1) / 2 - H / 2
    strokes(q.dark, pen.paths, { width: 0.19, depth: 0.14, place: (u, v, w) => [x0 + u * H, YS - BAND_OUT - w, zc + v * H] })
  }

  // ---- the flat faces: string courses, half-columns, windows, shopfronts
  const post = frame([0, YS], [1, 0]) // du = x
  const powell = frame([XW, 0], [0, -1]) // du = -y
  const faces = [
    { F: post, spec: POST, d0: C[0] + SLOT_W, d1: XE, sign: 1, gnd: (du: number) => g(du, YS) },
    { F: powell, spec: POWELL, d0: -YN, d1: -C[1] - SLOT_W, sign: -1, gnd: (du: number) => g(XW, -du) },
  ]
  for (const { F, spec, d0, d1, sign, gnd } of faces) {
    const at = (c: number) => c * sign // spec positions are x (Post) or y (Powell); du = x or -y
    for (const s of strings) proud(q.stone, F, d0, d1, s - 0.6, s, 0.3)
    proud(q.stone, F, d0, d1, BAND0 - 0.35, BAND0, 0.3, 0, true, false) // the band's foot course
    for (const c of spec.cols) halfColumn(q.stone, F, at(c), colR, gnd(at(c)), BAND0 - 0.35, colSeg)
    for (const bay of spec.bays) {
      const u = at(bay.c), h = bay.w / 2
      for (let r = 1; r <= 4; r++) {
        const z = strings[r - 1]
        if (bay.rows.includes(r)) {
          panel(q.win, F, u - h, u + h, z + 1.0, z + 4.2, 0.03)
          { // pale surrounds standing out of the wall: the windows read deep-set
            proud(q.stone, F, u - h - 0.3, u - h, z + 0.8, z + 4.4, 0.18)
            proud(q.stone, F, u + h, u + h + 0.3, z + 0.8, z + 4.4, 0.18)
            proud(q.stone, F, u - h - 0.3, u + h + 0.3, z + 4.2, z + 4.4, 0.18, 0, true, true)
            proud(q.stone, F, u - h - 0.3, u + h + 0.3, z + 0.8, z + 1.0, 0.18)
          }
        } else if (D) {
          proud(q.stone, F, u - h - 0.4, u + h + 0.4, z + 0.5, z + 4.3, 0.07) // a blank stone panel
        }
      }
      // the shopfront: brass frame, glass, black awning
      const z0 = gnd(u) + 0.35, zt = Math.min(S0 - 1.6, z0 + 4.0)
      const left = Math.max(...spec.cols.filter((c) => c < bay.c)), right = Math.min(...spec.cols.filter((c) => c > bay.c))
      const sw = Math.min(right - bay.c, bay.c - left) - colR - 0.05
      panel(q.brass, F, u - sw, u + sw, z0 - 0.2, zt + 0.25, 0.04)
      panel(q.win, F, u - sw + 0.25, u + sw - 0.25, z0, zt, 0.07)
      if (D) for (const m of [-1 / 3, 1 / 3]) panel(q.brass, F, u + m * sw * 2 - 0.06, u + m * sw * 2 + 0.06, z0, zt, 0.09)
      awning(q.dark, F, u - sw + 0.1, u + sw - 0.1, zt - 0.1, D)
    }
    if (D) { // the column bases and the band's corbel line
      for (const c of spec.cols) proud(q.stone, F, at(c) - colR - 0.05, at(c) + colR + 0.05, gnd(at(c)), gnd(at(c)) + 0.6, colR + 0.05)
    }
  }
  // the plain east strip on Post (no band above it): a coping
  proud(q.stone, post, BAND_END, XE, ROOF_Z - 0.4, ROOF_Z + 0.3, 0.25)

  // ---- the drum
  const t0 = 180 * DEG, t1 = 270 * DEG
  for (const s of strings) drumRing(q.stone, t0, t1, s - 0.8, s, 0.65, dseg)
  drumRing(q.stone, t0, t1, BAND0 - 0.5, BAND0, 0.65, dseg)
  for (const a of DRUM_COLS) halfColumn(q.stone, drumFrame(a * DEG), 0, colR + 0.05, g(...dxy(a)), BAND0 - 0.35, colSeg)
  for (const w of DRUM_WIN) {
    const a0 = (w.t - w.h) * DEG, a1 = (w.t + w.h) * DEG, n = D ? 4 : 2
    for (let r = 1; r <= 4; r++) drumPanel(q.win, a0, a1, strings[r - 1] + 0.4, strings[r - 1] + 4.4, 0.04, n)
    const gz = g(...dxy(w.t)) + 0.3
    if (w.t === 225) {
      // the main entrance: brass portal, glass doors, a ring with the name
      drumPanel(q.brass, a0 - 1.5 * DEG, a1 + 1.5 * DEG, gz - 0.3, S0 - 1.2, 0.05, n)
      drumPanel(q.door, a0, a1, gz - 0.3, gz + 3.2, 0.09, n)
      drumPanel(q.win, a0, a1, gz + 3.5, S0 - 1.5, 0.09, n)
      if (D) {
        const { pen, width } = word('SAKS FIFTH AVENUE', 0.3, 1.1)
        const H = 0.32, L = width * H, tc = 225 * DEG, rr = R + 0.45
        strokes(q.dark, pen.paths, { width: 0.16, depth: 0.04, place: (u, v, wd) => { const t = tc + (L / 2 - u * H) / rr; return onDrum(t, 0.45 + wd, S0 - 0.45 + v * H) } })
      }
    } else {
      drumPanel(q.brass, a0 - 1.5 * DEG, a1 + 1.5 * DEG, gz - 0.3, S0 - 1.2, 0.05, n)
      drumPanel(q.win, a0, a1, gz, S0 - 1.5, 0.09, n)
    }
  }

  // ---- the roof: deck behind the Powell band, the penthouses
  box(q.roof, q.roof, XW + BAND_DEEP - BAND_OUT + 0.2, -14.5, -15, 9, ROOF_Z, BAND1 - 0.1)
  box(q.stone, q.roof, 8, -5, 24.5, 20.5, ROOF_Z, 33.6)
  box(q.stone, q.roof, 9, 9, 18, 20.5, 33.6, 36.1)
  if (D) {
    box(q.roof, q.roof, -12.5, -13, -9, -7, ROOF_Z, 29.4)
    box(q.roof, q.roof, -5, 2, -1, 6, ROOF_Z, 29.2)
    box(q.roof, q.roof, 12, -2, 16, 2, 33.6, 34.8)
  }

  return [
    { part: q.stone, material: STONE },
    { part: q.win, material: WIN },
    { part: q.dark, material: DARK },
    { part: q.brass, material: BRASS },
    { part: q.door, material: DOOR },
    { part: q.roof, material: ROOF },
  ]
}

const dxy = (a: number): [number, number] => [C[0] + R * Math.cos(a * DEG), C[1] + R * Math.sin(a * DEG)]

function box(p: Part, top: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const r = rect(x0, y0, x1, y1)
  walls(p, r, z0, z1)
  cap(top, r, z1)
}
/** A shop awning on a frame: a sloped canvas with a valance and side cheeks. */
function awning(p: Part, F: ReturnType<typeof frame>, du0: number, du1: number, z: number, D: boolean) {
  const out = 1.1, drop = 0.9, val = 0.3
  const a0 = F(du0, 0.1, z), a1 = F(du1, 0.1, z), b0 = F(du0, out, z - drop), b1 = F(du1, out, z - drop)
  p.quad(b0, b1, a1, a0) // the canvas, facing up and out
  p.quad(a0, a1, b1, b0) // and its underside
  const c0 = F(du0, out, z - drop - val), c1 = F(du1, out, z - drop - val)
  p.quad(c0, c1, b1, b0)
  if (D) {
    p.tri(F(du0, 0.1, z), F(du0, out, z - drop - val), F(du0, out, z - drop))
    p.tri(F(du1, 0.1, z), F(du1, out, z - drop), F(du1, out, z - drop - val))
  }
}

// ---------------------------------------------------------------- lettering
// Centre-lines for the Saks capitals, cap height 1: open humanist sans, the A
// and V pointed, K's arms meeting the stem, S with round bowls.
const G: Record<string, { w: number; draw: (p: Pen) => void }> = {
  S: { w: 0.52, draw: (p) => { p.moveTo([0.5, 0.86]).cubicTo([0.44, 1.02], [0.03, 1.03], [0.03, 0.75]).cubicTo([0.03, 0.5], [0.52, 0.53], [0.52, 0.25]).cubicTo([0.52, -0.04], [0.05, -0.04], [0.0, 0.15]) } },
  A: { w: 0.76, draw: (p) => { p.moveTo([0, 0]).lineTo([0.38, 1]).lineTo([0.76, 0]); p.moveTo([0.14, 0.34]).lineTo([0.62, 0.34]) } },
  K: { w: 0.58, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.56, 1]).lineTo([0.02, 0.4]); p.moveTo([0.2, 0.6]).lineTo([0.6, 0]) } },
  F: { w: 0.46, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.46, 1]); p.moveTo([0, 0.53]).lineTo([0.38, 0.53]) } },
  I: { w: 0, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]) } },
  T: { w: 0.66, draw: (p) => { p.moveTo([0, 1]).lineTo([0.66, 1]); p.moveTo([0.33, 1]).lineTo([0.33, 0]) } },
  H: { w: 0.64, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.64, 0]).lineTo([0.64, 1]); p.moveTo([0, 0.52]).lineTo([0.64, 0.52]) } },
  V: { w: 0.8, draw: (p) => { p.moveTo([0, 1]).lineTo([0.4, 0]).lineTo([0.8, 1]) } },
  E: { w: 0.48, draw: (p) => { p.moveTo([0.48, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.48, 0]); p.moveTo([0, 0.52]).lineTo([0.42, 0.52]) } },
  N: { w: 0.66, draw: (p) => { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.66, 0]).lineTo([0.66, 1]) } },
  U: { w: 0.62, draw: (p) => { p.moveTo([0, 1]).lineTo([0, 0.34]).cubicTo([0, -0.1], [0.62, -0.1], [0.62, 0.34]).lineTo([0.62, 1]) } },
}
/** Lay out a line: `gap` between letters, `space` for a word space (cap-height units). */
function word(text: string, gap: number, space: number) {
  const pen = new Pen()
  let x = 0
  for (const ch of text) {
    if (ch === ' ') { x += space - gap; continue }
    const g1 = new Pen(); G[ch].draw(g1)
    pen.add(g1, x)
    x += G[ch].w + gap
  }
  return { pen, width: x - gap }
}

async function write(file: string, parts: { part: Part; material: Swatch }[], maxTri: number, maxBytes: number) {
  const used = parts.filter((x) => x.part.triangles > 0)
  const tris = used.reduce((s, x) => s + x.part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  const glb = writeGlb('Saks Fifth Avenue San Francisco', used, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 36.1,
    replaces: ['way/32863589'],
  })
  if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: budget exceeded: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write(`${ID}.glb`, build(false), 6500, 250_000)
  await write(`${ID}.detail.glb`, build(true), 40_000, 1536 * 1024)
}
