/**
 * The Disneyland Hotel, Anaheim: its four towers. Procedural, CC0-1.0.
 * bun generators/dlr-disneyland-hotel.ts   (writes four models, each low and detail)
 *   dlr-disneyland-hotel-adventure   Adventure Tower, 1962 (Sierra, then Dreams Tower)
 *   dlr-disneyland-hotel-fantasy     Fantasy Tower, about 1969 (Marina Tower)
 *   dlr-disneyland-hotel-frontier    Frontier Tower, about 1978 (Bonita Tower)
 *   dlr-disneyland-hotel-discovery   Discovery Tower, 2023 (The Villas at Disneyland Hotel)
 * The towers stand apart, so each is a model of its own.
 *
 * Frame: bearing 359.48 (the walls run with the UTM grid), x east, y north, the
 * anchor in the middle of each block; for Discovery at a point in its south half.
 * y = 0 is the lowest ground by the walls; elevation 0. A ramp dips below the
 *   ground at Frontier's north-east corner and by Discovery's west wing, so those two
 *   towers stand 1.9 and 1.3 m over y = 0, their walls run down to it. Heights
 *   below are from each tower's own ground.
 *
 * Measured, USGS 3DEP lidar CA_CaliforniaGaps_B23 (flown 10 November 2023), to
 *   about 0.3 m: the walls' lines in plan; Adventure's roof 32.7 and screen 37.8;
 *   Fantasy's parapet 37, screen 40.4, stairs 38.4 and 39; Frontier's cornice 43.3,
 *   plant room 46.3 and lift tower 46.6; Discovery's roof 36.5, hood 38.6, lift
 *   rooms 39.5 and its west wing's steps at 15.3, 21.2, 24.7, 30.5 and 33.5.
 * Checked against the storeys (OSM: 11, 11, 13 and 12), which come out at 2.7 to
 *   3.1 m each, and by scaling Fantasy's height from its 78 m front in the
 *   view of 7 September 2013 (37 m).
 * Plan: OSM way/49808804, way/175144537, way/359506943 and way/1208517394. The
 *   outlines of the three older towers agree with the lidar within 2 m.
 *   Discovery's, still tagged as under construction, lies 10 m west of the
 *   building, so the lidar's plan is drawn. No open aerial since 2023 answered.
 * way/1597617976 is the hotel's grounds tagged as a building: never replace it.
 * Counted in photos: 16 bays on Adventure, 9 double bays on Fantasy, 18 bays and
 *   10 brackets on Frontier; rows of glass 10, 10 and 12. Scaled in photos:
 *   Discovery's front, its bays from one oblique view (about 1 m).
 * Colours: photos of 2013 to 2015 for the older towers, July 2026 for Discovery;
 *   the dark blue glass is drawn lighter, as STYLE.md asks.
 *
 * Estimated: the posts of Frontier's canopies (their place and height are OSM's and
 *   the lidar's); Frontier's south side, drawn as the north; Fantasy's west end;
 *   Adventure's ground floor; Frontier's ground-floor windows and its balconies'
 *   depth; the ribbons of windows on Discovery's west, south and north sides, which
 *   no open photo shows, and the order of its coloured tiles.
 * Left out: the recess between Discovery's tiles and its white frame, joints,
 *   railings behind the glass, antennas; the pools, the sorcerer's hat (gone from
 *   the site), the slide tower with its "Disneyland" sign, the convention centre
 *   and Fantasy's entrance canopy, which are separate structures.
 * Lettering: the red "Disneyland Hotel" signs on Adventure's north end and
 *   Fantasy's east end, beyond STYLE.md "Famous signs" at the user's wish. That they
 *   light up is assumed; the photos show them by day only.
 * Bare metal: none; the frames are painted.
 *
 * Architects: Irving Kurt Weber and Al Nicholson, the towers from 1962:
 *   https://www.ocarchitectureguide.com/anaheim/disneyland-hotel
 *   Marnell Architecture, Discovery Tower: https://glas-pro.com/project/villas-at-disneyland-hotel/
 *
 * Photos, all openly licensed:
 *   Disneyland Hotel (the pools and two towers from Frontier Tower, 7 September 2013), Steven Miller, CC BY 2.0,
 *     https://www.flickr.com/photos/aloha75/9764286103/
 *   Disneyland Hotel (Frontier from the north, 14 August 2013), HarshLight, CC BY 2.0,
 *     https://www.flickr.com/photos/harshlight/9597944570/
 *   Disneyland Hotel (28265001436).jpg (both signs, 2 January 2016), HarshLight, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:Disneyland_Hotel_(28265001436).jpg
 *   DisneylandHotel26 (24906794232).jpg (Fantasy's east end, 27 June 2015), Jennifer Lynn, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:DisneylandHotel26_(24906794232).jpg
 *   DisneylandHotel29 (24931517831).jpg (Adventure's east side, 27 June 2015), Jennifer Lynn, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:DisneylandHotel29_(24931517831).jpg
 *   Disneyland Hotel from Parking Structure 2014.JPG (from the north-east), Patrick Pelletier, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Disneyland_Hotel_from_Parking_Structure_2014.JPG
 *   Discovery Tower at Disneyland Hotel.jpg (16 July 2026), TalkTuahLunchly, CC BY 4.0,
 *     https://commons.wikimedia.org/wiki/File:Discovery_Tower_at_Disneyland_Hotel.jpg
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { Face, faces, fill, flat, inset, rect, rim, shell, type Rect, type XY } from './closer-kit'
import { Pen, strokes } from './lettering'
import { PALETTE, finish } from './palette'
import { writeBoth } from './wdw-dolphin'

// Every tower's frame: x east and y north along the walls, z up, from the
// middle of its own block. Metres.

const CREAM = finish('cream-render', 0xf0e6d6)
const TAN = finish('tan-render', 0xd2b094)
const FRAME = finish('blue-frame', 0x5b98cc)
/** The towers' blue mirror glass; the renderers add the sky. */
const BLUE = { ...PALETTE.window, color: 0x346aa2 }
const SIGN = finish('neon-sign-red', 0xb5333f)
const LAVENDER = finish('lavender-canopy', 0x8f8fd0)

const BAR = { ends: true, top: false, under: false }, SHELF = { ends: false, top: true, under: true }, SLAB = { ends: true, top: true, under: true }

/** An upright box with a flat lid; `under` closes its foot. */
function box(wall: Part, top: Part, ring: XY[], z0: number, z1: number, under = false) {
  shell(wall, ring, ring, z0, z1)
  fill(top, ring, z1)
  if (under) fill(wall, ring, z0, false)
}
/** Walls up to a parapet of `width`, and the roof `drop` below its top. */
function tray(wall: Part, roof: Part, ring: XY[], z0: number, z1: number, drop: number, width: number) {
  const edge = inset(ring, 0.15), back = inset(ring, width)
  shell(wall, ring, ring, z0, z1 - 0.15)
  shell(wall, ring, edge, z1 - 0.15, z1)
  rim(wall, edge, back, z1)
  shell(wall, back, back, z1 - drop, z1, true)
  fill(roof, back, z1 - drop)
}
/** Upright bars centred on `at` (metres along the wall). */
const uprights = (f: Face, p: Part, at: number[], w: number, z0: number, z1: number, d0: number, d1: number) =>
  at.forEach((s) => f.block(p, { s0: s - w / 2, s1: s + w / 2, z0, z1 }, d0, d1, BAR))
const shelves = (f: Face, p: Part, at: number[], h: number, s0: number, s1: number, d0: number, d1: number) =>
  at.forEach((z) => f.block(p, { s0, s1, z0: z - h / 2, z1: z + h / 2 }, d0, d1, SHELF))
/** `n + 1` even steps from `a` to `b`. */
const steps = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n)

/** The two lines of the sign in the park's own lettering, traced from hl4 as strokes with a capital one unit high. */
function signPaths(n: number): [Pen, Pen] {
  const G: Record<string, [number, (p: Pen) => void]> = {
    D: [0.98, (p) => { p.moveTo([-0.12, 1.06]).quadTo([0.02, 0.9], [0.24, 0.95], n).cubicTo([0.62, 1], [0.86, 0.8], [0.84, 0.48], n).cubicTo([0.8, 0.2], [0.55, 0.06], [0.28, 0.08], n).quadTo([0.12, 0.08], [-0.02, -0.06], n); p.moveTo([0.27, 0.93]).lineTo([0.27, 0.1]) }],
    i: [0.28, (p) => { p.moveTo([0.02, 0.62]).lineTo([0.13, 0.56]).lineTo([0.13, 0.1]).lineTo([0.24, 0.04]); p.moveTo([0.08, 0.88]).lineTo([0.18, 0.8]) }],
    s: [0.42, (p) => { p.moveTo([0.36, 0.56]).quadTo([0.08, 0.68], [0.09, 0.48], n).lineTo([0.33, 0.24]).quadTo([0.34, 0], [0.04, 0.1], n) }],
    n: [0.52, (p) => { p.moveTo([0.02, 0.62]).lineTo([0.12, 0.54]).lineTo([0.12, 0.02]); p.moveTo([0.12, 0.46]).quadTo([0.38, 0.72], [0.4, 0.46], n).lineTo([0.4, 0.1]).lineTo([0.5, 0.04]) }],
    e: [0.46, (p) => { p.moveTo([0.12, 0.3]).lineTo([0.38, 0.42]).quadTo([0.34, 0.64], [0.2, 0.58], n).quadTo([0.06, 0.5], [0.09, 0.24], n).quadTo([0.16, -0.02], [0.4, 0.12], n) }],
    y: [0.54, (p) => { p.moveTo([0.04, 0.62]).lineTo([0.12, 0.54]).lineTo([0.14, 0.16]).lineTo([0.38, 0.08]); p.moveTo([0.4, 0.62]).lineTo([0.4, 0.06]).quadTo([0.36, -0.28], [0.08, -0.22], n) }],
    l: [0.3, (p) => { p.moveTo([0.04, 1.08]).lineTo([0.13, 0.98]).lineTo([0.13, 0.1]).lineTo([0.26, 0.04]) }],
    a: [0.5, (p) => { p.moveTo([0.1, 0.56]).quadTo([0.36, 0.68], [0.36, 0.46], n).lineTo([0.36, 0.1]).lineTo([0.48, 0.04]); p.moveTo([0.36, 0.38]).quadTo([0.06, 0.32], [0.1, 0.14], n).quadTo([0.18, 0], [0.36, 0.14], n) }],
    d: [0.52, (p) => { p.moveTo([0.38, 0.56]).quadTo([0.1, 0.62], [0.1, 0.3], n).quadTo([0.12, 0], [0.38, 0.12], n); p.moveTo([0.28, 1.08]).lineTo([0.38, 0.96]).lineTo([0.38, 0.06]) }],
    H: [0.86, (p) => { p.moveTo([-0.1, 1.06]).quadTo([0.06, 0.9], [0.26, 0.94], n).lineTo([0.26, 0.1]).quadTo([0.12, 0.08], [0, -0.06], n); p.moveTo([0.26, 0.54]).lineTo([0.66, 0.54]); p.moveTo([0.6, 1.06]).lineTo([0.68, 0.94]).lineTo([0.68, 0.1]).lineTo([0.8, 0.02]) }],
    o: [0.5, (p) => { p.moveTo([0.24, 0.6]).quadTo([0.06, 0.52], [0.08, 0.3], n).quadTo([0.1, 0.04], [0.24, 0.04], n).quadTo([0.42, 0.12], [0.4, 0.34], n).quadTo([0.38, 0.56], [0.24, 0.6], n) }],
    t: [0.38, (p) => { p.moveTo([0.16, 0.86]).lineTo([0.16, 0.14]).quadTo([0.2, 0.02], [0.34, 0.1], n); p.moveTo([0.02, 0.58]).lineTo([0.34, 0.6]) }],
  }
  const line = (word: string) => {
    const all = new Pen()
    let u = 0
    for (const c of word) { const g = new Pen(); G[c][1](g); all.add(g, u); u += G[c][0] }
    return all.translate(-u / 2 + 0.02)
  }
  return [line('Disneyland'), line('Hotel')]
}
/** The sign on a wall: `s` its middle, `z` the upper line's foot, `cap` a capital's height. */
function sign(p: Part, f: Face, s: number, z: number, cap: number, drop: number, detail: boolean, out = 0) {
  const n = detail ? 4 : 2
  signPaths(n).forEach((pen, i) => strokes(p, pen.paths, {
    width: detail ? 0.15 : 0.18, depth: 0.22, flat: !detail,
    place: (u, v, w) => f.at(s + (u - (i ? 0.1 : 0)) * cap, z - i * drop + v * cap, w + out),
  }))
}

// ---------------------------------------------------------------- Adventure

/** 1962: a slab running north to south, two glass walls hung on it under a roof screen. */
export function adventure(detail: boolean) {
  const cream = new Part(), tan = new Part(), frame = new Part(), glass = new Part(), roof = new Part(), red = new Part()
  const X = 10, G = 11, Y = 39.5, YG = 38.4, FOOT = 3.7, HEAD = 32.7, TOP = 37.8
  tray(cream, roof, rect(-X, -Y, X, Y), 0, TOP, TOP - HEAD, 0.6)
  // The plant room down the middle, and the beams that brace the screen.
  box(tan, roof, rect(-5, -37.4, 5, 14.5), HEAD, 36.9)
  for (const y of steps(-Y, Y, 8).slice(1, 8)) for (const [a, b] of y < 14 ? [[-X + 0.6, -5], [5, X - 0.6]] : [[-X + 0.6, X - 0.6]])
    box(cream, cream, rect(a, y - 0.3, b, y + 0.3), 36.9, 37.6, true)

  const side: Face[] = [new Face([G, -YG], [G, YG]), new Face([-G, YG], [-G, -YG])]
  side.forEach((f, west) => {
    const L = f.length, floors = steps(FOOT, HEAD - 0.9, 10)
    f.glass(glass, { s0: 0, s1: L, z0: FOOT, z1: HEAD - 0.9 }, -0.25, 17, 10)
    f.block(frame, { s0: 0, s1: L, z0: HEAD - 0.9, z1: HEAD + 0.1 }, -1, 0, SLAB)
    // Sixteen bays and, at each end, half a one.
    const bay = (i: number) => 1.2 + (L - 2.4) * i / 16
    uprights(f, frame, detail ? [0.15, ...steps(0, 16, 16).map(bay), L - 0.15] : [0.2, ...steps(0, 8, 8).map((i) => bay(i * 2)), L - 0.2], detail ? 0.3 : 0.5, FOOT, HEAD - 0.9, -0.25, 0)
    shelves(f, frame, floors.slice(0, 10).filter((_, i) => detail || i % 2 === 0), detail ? 0.3 : 0.45, 0, L, -0.25, 0.05)
    // The ends and underside of the glass box.
    for (const [s, k] of [[0, -1], [L, 1]] as const) {
      const n: V3 = [f.along[0] * k, f.along[1] * k, 0]
      const e = k > 0 ? new Face([f.at(s, 0)[0], f.at(s, 0)[1]], [f.at(s, 0, -1)[0], f.at(s, 0, -1)[1]]) : new Face([f.at(s, 0, -1)[0], f.at(s, 0, -1)[1]], [f.at(s, 0)[0], f.at(s, 0)[1]])
      if (e.n[0] * n[0] + e.n[1] * n[1] < 0) throw new Error('end faces inward')
      e.glass(glass, { s0: 0, s1: 1, z0: FOOT, z1: HEAD - 0.9 }, 0, 1, 10)
    }
    flat(cream, f.at(0, FOOT, -1), f.at(L, FOOT, -1), f.at(L, FOOT, 0), f.at(0, FOOT, 0), [0, 0, -1])
    // The ground floor behind the columns.
    const wall = new Face([f.at(0, 0, -1)[0], f.at(0, 0, -1)[1]], [f.at(L, 0, -1)[0], f.at(L, 0, -1)[1]])
    for (let i = 0; i < 8; i++) wall.glass(glass, { s0: bay(i * 2) + 0.6, s1: bay(i * 2 + 2) - 0.6, z0: 0.5, z1: 3.1 }, 0.05, 4, 1)
    // Over the west glass, eight tan screens between white posts; the east side is blank.
    if (west) for (let i = 0; i < 8; i++) {
      const s = steps(0.6, L - 0.6, 8)
      wall.panel(tan, { s0: s[i] + 0.3, s1: s[i + 1] - 0.3, z0: HEAD + 0.1, z1: TOP - 0.7 }, 0.04)
    }
  })

  const ends: Face[] = [new Face([-X, -Y], [X, -Y]), new Face([X, Y], [-X, Y])]
  ends.forEach((f, north) => {
    const m = X, on = (a: number, b: number, z0: number, z1: number): Rect => ({ s0: m + a, s1: m + b, z0, z1 })
    f.panel(tan, on(-2.1, 2.1, 0, TOP - 0.9), 0.04)
    for (const [a, b] of [[-9.1, -4.1], [4.1, 9.1]]) {
      f.panel(tan, on(a, b, 0, north ? 28.9 : 31.9), 0.04)
      f.panel(tan, on(a, b, 32.4, TOP - 0.9), 0.04)
      if (north) f.glass(glass, on(a, b, 29, 31.8), 0.05, 4, 1)
    }
    // The two white fins stand a little proud.
    for (const [a, b] of [[-4.1, -2.1], [2.1, 4.1]]) f.block(cream, on(a, b, 0, TOP - 0.5), 0, 0.3, { ends: detail, top: true, under: false })
    if (detail && !north) for (const z of steps(3.4, 28.6, 9)) f.panel(roof, on(-0.65, 0.65, z, z + 0.75), 0.08)
    if (north) sign(red, f, m, 27.6, 1.25, 1.75, detail, 0.3)
  })
  return paint([cream, CREAM], [tan, TAN], [frame, FRAME], [glass, BLUE], [roof, PALETTE.roof], [red, SIGN])
}

// ------------------------------------------------------------------ Fantasy

/** About 1969: nine double bays on both long sides, hoods over the top storey, a stair at each end. */
export function fantasy(detail: boolean) {
  const cream = new Part(), tan = new Part(), frame = new Part(), glass = new Part(), roof = new Part(), red = new Part(), lavender = new Part()
  const X = 39, Y = 10.6, OUT = 0.9, FOOT = 6.4, SKY = 31.1, HEAD = 35.1, TOP = 37
  tray(cream, roof, rect(-X, -Y, X, Y), 0, TOP, 1.5, 0.5)
  // Plant room behind its screen, and the lift room standing in it.
  tray(tan, roof, rect(-16.6, -9, 18, 8.4), 35.5, 40.4, 3.6, 0.35)
  box(tan, roof, rect(-5.2, -8.6, 14, 1.4), 36.8, 40.2)
  box(cream, roof, rect(-X - 0.1, -4, -X + 4, 3), 0, 39)

  for (const f of [new Face([-X, -Y], [X, -Y]), new Face([X, Y], [-X, Y])]) {
    const L = f.length, at = (i: number) => 0.6 + (L - 1.2) * i / 9
    f.glass(glass, { s0: 0.3, s1: L - 0.3, z0: FOOT, z1: HEAD }, 0.35, 18, 10)
    f.block(tan, { s0: 0, s1: L, z0: HEAD, z1: TOP - 0.25 }, 0, OUT - 0.2, SLAB)
    f.block(frame, { s0: 0.1, s1: L - 0.1, z0: FOOT - 0.7, z1: FOOT }, 0, 0.7, SLAB)
    // Blue piers up to the hoods, a pale post on each hood's edge.
    uprights(f, frame, steps(0, 9, 9).map(at), detail ? 0.85 : 1, FOOT, SKY, 0.3, 0.75)
    for (const s of steps(0, 9, 9).map(at)) f.block(cream, { s0: s - 0.45, s1: s + 0.45, z0: SKY - 0.2, z1: TOP + 0.1 }, 0.3, OUT + 0.25, SLAB)
    const floors = steps(FOOT, SKY, 9).slice(1)
    shelves(f, frame, floors.filter((_, i) => detail || i % 2 === 0), detail ? 0.28 : 0.45, 0.3, L - 0.3, 0.35, 0.65)
    if (detail) uprights(f, frame, Array.from({ length: 9 }, (_, i) => at(i + 0.5)), 0.22, FOOT, HEAD, 0.35, 0.5)
    // The returns of the glass box at both ends.
    for (const [s, k] of [[0.3, -1], [L - 0.3, 1]] as const) {
      const [a, b] = [f.at(s, 0, 0), f.at(s, 0, 0.35)].map((v): XY => [v[0], v[1]])
      new Face(k > 0 ? b : a, k > 0 ? a : b).panel(frame, { s0: 0, s1: 0.35, z0: FOOT, z1: HEAD })
    }
  }
  // The pool side's arcade: a white ledge over a glazed ground floor.
  {
    const f = new Face([-37, -Y - 4.3], [38, -Y - 4.3]), inner = new Face([-X, -Y], [X, -Y])
    f.block(cream, { s0: 0, s1: f.length, z0: 3.9, z1: 5.7 }, -4.3, 0, SLAB)
    const posts = steps(0.4, f.length - 0.4, 9)
    for (const s of posts) f.block(cream, { s0: s - 0.3, s1: s + 0.3, z0: 0, z1: 3.9 }, -0.8, -0.2, BAR)
    for (const s of posts) { const [x, y] = f.at(s, 0, -0.8); flat(cream, [x - 0.3, y, 0], [x + 0.3, y, 0], [x + 0.3, y, 3.9], [x - 0.3, y, 3.9], [0, 1, 0]) }
    for (let i = 0; i < 9; i++) inner.glass(glass, { s0: 2 + posts[i] + 0.6, s1: 2 + posts[i + 1] - 0.6, z0: 0.3, z1: 3.4 }, 0.05, 4, 1)
    if (detail) box(lavender, lavender, [[-19.5, -14.9], [-18.5, -17], [-12, -17.2], [-11, -14.9]], 3.7, 6.2, true)
  }
  // The east end, with the sign beside the stair; the west end is estimated from it.
  const east = new Face([X, -Y], [X, Y])
  east.panel(tan, { s0: 3.7, s1: 7.1, z0: 0, z1: 25.6 }, 0.04)
  box(cream, roof, rect(X, -3.4, X + 3.5, 1.6), 0, 38.4)
  new Face([X + 3.5, -3.4], [X + 3.5, 1.6]).panel(tan, { s0: 0.6, s1: 4.4, z0: 0, z1: 37 }, 0.04)
  east.panel(tan, { s0: 12.4, s1: 16, z0: 0, z1: 25.6 }, 0.04)
  if (detail) for (const z of [31.1, 28.4, 25.7, 23]) east.panel(tan, { s0: 0.3, s1: z > 25 ? 7 : 3.7, z0: z - 0.05, z1: z + 0.05 }, 0.05)
  sign(red, east, 3.6, 28.7, 1.2, 1.75, detail)
  for (const s of [4, 14.8]) new Face([-X, Y], [-X, -Y]).panel(tan, { s0: s, s1: s + 3.4, z0: 0, z1: 25.6 }, 0.04)
  return paint([cream, CREAM], [tan, TAN], [frame, FRAME], [glass, BLUE], [roof, PALETTE.roof], [red, SIGN], [lavender, LAVENDER])
}

// ----------------------------------------------------------------- Frontier

/** About 1978: the tallest, eighteen bays under a deep tan cornice on brackets. */
export function frontier(detail: boolean) {
  const cream = new Part(), tan = new Part(), frame = new Part(), glass = new Part(), roof = new Part()
  const X = 42.2, Y = 9.7, FOOT = 5.8, SKY = 38.2, HEAD = 41.2, TOP = 43.3
  shell(cream, rect(-X, -Y, X, Y), rect(-X, -Y, X, Y), 0, HEAD)
  const crown = rect(-43.2, -10.9, 43.2, 10.8)
  fill(cream, crown, HEAD, false)
  tray(tan, roof, crown, HEAD, TOP, 1, 0.5)
  box(tan, roof, rect(-4.7, -6.8, 14.3, 3.4), 42.3, 46.3)
  // The entrance canopies on the pool side.
  for (const [a, b, d] of [[-41.2, -23.4, 15], [-4.6, 4.4, 14.5]]) {
    box(cream, roof, rect(a, Y, b, d), 4.1, 4.8, true)
    for (const s of [a + 0.8, b - 0.8]) shell(cream, rect(s - 0.25, d - 1, s + 0.25, d - 0.5), rect(s - 0.25, d - 1, s + 0.25, d - 0.5), 0, 4.1)
  }
  // The lift and stair tower on the south side, and the low block at its foot.
  box(cream, roof, rect(0.8, -18.4, 11.2, -6.8), 0, 46.6)
  box(cream, roof, rect(-10.2, -16.4, 15.6, -Y), 0, 4.4)

  for (const [f, north] of [[new Face([X, Y], [-X, Y]), true], [new Face([-X, -Y], [X, -Y]), false]] as const) {
    const L = f.length, at = (i: number) => 1 + (L - 2) * i / 18
    // The stair tower hides part of the south wall.
    const free = (s: number) => north || s < 43 || s > 53.4
    const runs: [number, number, number][] = north ? [[1, L - 1, 18]] : [[1, 43, 9], [53.4, L - 1, 7]]
    for (const [a, b, n] of runs) {
      f.glass(glass, { s0: a, s1: b, z0: FOOT, z1: SKY }, 0.1, n, 11)
      f.glass(glass, { s0: a, s1: b, z0: SKY, z1: HEAD }, 0.05, n, 1)
      f.block(frame, { s0: a, s1: b, z0: FOOT - 0.6, z1: FOOT }, 0, 0.45, SLAB)
      shelves(f, frame, steps(FOOT, SKY, 11).slice(1, 11).filter((_, i) => detail || i % 2), detail ? 0.45 : 0.6, a, b, 0.1, 0.35)
      // The top storey's balcony, one shallow run in front of its glass.
      f.block(frame, { s0: a, s1: b, z0: SKY - 0.3, z1: SKY + 0.95 }, 0, 0.75, SLAB)
    }
    const bays = steps(0, 18, 18).filter((i) => free(at(i)))
    uprights(f, frame, bays.filter((i) => detail || i % 2 === 0).map(at), detail ? 0.7 : 0.9, FOOT, HEAD, 0.05, 0.42)
    for (const i of bays.filter((i) => i % 2 === 0)) f.block(cream, { s0: at(i) - 0.35, s1: at(i) + 0.35, z0: HEAD - 0.9, z1: HEAD }, 0, 1, { ends: true, top: false, under: true })
    if (north) for (const [a, b] of [[4, 14], [26, 38], [44, 56], [66, 80]]) f.glass(glass, { s0: a, s1: b, z0: 0.4, z1: 4 }, 0.05, 5, 1)
  }
  // Small blue balconies on the ends, by the north corner.
  if (detail) for (const f of [new Face([X, -Y], [X, Y]), new Face([-X, Y], [-X, -Y])]) {
    const s = f.n[0] > 0 ? 17.2 : 2.2
    for (const z of steps(FOOT, SKY, 11).slice(1)) {
      f.block(frame, { s0: s - 1.6, s1: s + 1.6, z0: z - 0.15, z1: z + 1 }, 0, 1.3, SLAB)
      f.glass(glass, { s0: s - 1.1, s1: s + 1.1, z0: z + 1.02, z1: z + 2.3 }, 0.05, 1, 1)
    }
  }
  return raise(1.9, paint([cream, CREAM], [tan, TAN], [frame, FRAME], [glass, BLUE], [roof, PALETTE.roof]))
}

// ---------------------------------------------------------------- Discovery

const WHITE = finish('white-panel', 0xf2f0ea), WOOD = finish('brown-panel', 0x8a5f4c), GOLD = finish('gold-panel', 0xecb257), RED = finish('red-panel', 0xb0525a)
const PANE = { ...PALETTE.window, color: 0x5f83a6 }
const TILES = [finish('tile-blue', 0x4a78b8), finish('tile-green', 0x7fa356), finish('tile-plum', 0x96588c)]
const RAIL = { ...PALETTE.glass, name: 'glass', opacity: 0.45, doubleSided: true }

/** 2023: a glazed slab in a white hood, a balcony block with a screen of coloured tiles, and a wing stepping down to the west. */
export function discovery(detail: boolean) {
  const white = new Part(), wood = new Part(), gold = new Part(), red = new Part(), glass = new Part(), roof = new Part(), rail = new Part(), tiles = TILES.map(() => new Part())
  // Site coordinates less (104, 82).
  const W = -11.3, E = 8.2, LIP = 11.4, N = 42.3, S = -3, ROOF = 36.5, HOOD = 38.6, SOFFIT = 35.6
  const floors = steps(5.1, SOFFIT, 10), rise = floors[1] - floors[0]

  // The main slab and the block south of it.
  tray(white, roof, [[W, -24.6], [9.4, -24.6], [9.4, S], [E, S], [E, 38.4], [W, 38.4]], 0, ROOF, 0.4, 0.4)
  box(white, roof, rect(W, -34.8, 4.5, -24.6), 0, ROOF)
  box(white, roof, rect(W + 0.4, -14.5, -2.4, -4), ROOF - 0.4, 39.5)
  box(white, roof, rect(W + 0.4, -30, -4, -19.5), ROOF - 0.4, 39.5)

  // The hood: a white edge out over the front, its gold underside rising to it, and a wall closing its north end.
  const back = 5.6
  box(white, white, [[back, S], [LIP, S], [LIP, N], [back, N]], HOOD - 0.7, HOOD)
  flat(gold, [E, S, SOFFIT + 0.5], [LIP, S, HOOD - 0.7], [LIP, N - 0.6, HOOD - 0.7], [E, N - 0.6, SOFFIT + 0.5], [0.6, 0, -0.8])
  flat(white, [back, S, ROOF], [E, S, ROOF], [LIP, S, HOOD - 0.7], [back, S, HOOD - 0.7], [0, -1, 0])
  flat(white, [back, S, ROOF], [back, N, ROOF], [back, N, HOOD - 0.7], [back, S, HOOD - 0.7], [-1, 0, 0])
  // The end wall, and the gold face splayed back from its edge.
  box(white, white, rect(-2, N - 0.7, LIP, N), 0, HOOD - 0.7)
  flat(white, [-2, 38.4, 0], [-2, N - 0.7, 0], [-2, N - 0.7, HOOD - 0.7], [-2, 38.4, HOOD - 0.7], [-1, 0, 0])
  fill(white, rect(-2, 38.4, back, N - 0.7), HOOD - 0.7)
  flat(gold, [E - 1.8, 38.1, 0], [LIP, N - 0.7, 0], [LIP, N - 0.7, HOOD - 0.7], [E - 1.8, 38.1, HOOD - 1.2], [0.75, -0.66, 0])

  // Its front, from the south: a white frame, ribbons of glass, a red frame, a column of balconies.
  const f = new Face([E, S], [E, 38.4]), A = 1.7, B = 28.5, C = 34.6, D = 41.2
  f.glass(glass, { s0: A, s1: B, z0: 0.3, z1: SOFFIT }, 0.05, 20, 11)
  for (const s of [5.6, 13.6, 21.6]) f.panel(gold, { s0: s, s1: s + 1.5, z0: 5.1, z1: SOFFIT }, 0.08)
  f.block(white, { s0: 0, s1: A, z0: 0, z1: SOFFIT + 0.5 }, 0, 0.9, SLAB)
  f.block(white, { s0: 0, s1: B, z0: SOFFIT - 0.5, z1: SOFFIT + 0.5 }, 0, 0.9, SLAB)
  floors.slice(0, 10).forEach((z, i) => {
    if (!detail && i % 2) return
    const h = detail ? 1 : 1.5
    f.block(wood, { s0: A, s1: B, z0: z - h * 0.75, z1: z }, 0.05, 0.3, SHELF)
    f.block(white, { s0: A, s1: B, z0: z, z1: z + h * 0.28 }, 0.05, 0.6, SHELF)
  })
  if (detail) uprights(f, wood, steps(A, B, 20).slice(1, 20), 0.1, 5.1, SOFFIT, 0.05, 0.14)
  for (const [a, b] of [[B, B + 1.1], [C - 1.1, C]]) f.block(red, { s0: a, s1: b, z0: 0, z1: 36.6 }, 0, 1.9, SLAB)
  f.block(red, { s0: B + 1.1, s1: C - 1.1, z0: 35.6, z1: 36.6 }, 0, 1.9, SHELF)
  f.glass(glass, { s0: B + 1.1, s1: C - 1.1, z0: 0.3, z1: 35.6 }, 0.9, 3, 11)
  shelves(f, white, floors.slice(0, 11).filter((_, i) => detail || i % 2 === 0), 0.35, B + 1.1, C - 1.1, 0.9, 1.3)
  if (detail) uprights(f, wood, [B + 2.4, C - 2.4], 0.1, 0.3, 35.6, 0.9, 1)
  // The balconies stand in front of the dark recess of their rooms.
  f.panel(wood, { s0: C, s1: D, z0: 0, z1: SOFFIT + 0.4 }, 0.06)
  if (detail) f.glass(glass, { s0: C + 0.5, s1: C + 3.6, z0: 5.1, z1: SOFFIT }, 0.1, 2, 10)
  f.block(wood, { s0: C + 4.3, s1: C + 5.5, z0: 0, z1: SOFFIT }, 0, 1.5, BAR)
  floors.filter((_, i) => detail || i % 2 === 0).forEach((z) => {
    f.block(white, { s0: C, s1: D + 0.6, z0: z - 0.3, z1: z + (detail ? 0.05 : 0.3) }, 0, 2, SLAB)
    if (detail && z < 35) f.panel(rail, { s0: C, s1: C + 4.3, z0: z + 0.05, z1: z + 1.1 }, 1.95)
  })

  // The balcony block, whose front leans out to the south.
  const p = (y: number, out = 0): XY => [14 + (S - y) * 0.12 + out, y]
  const south = -23.4, ring: XY[] = [[9.4, south], p(south), p(S), [9.4, S]]
  tray(white, roof, ring, ROOF - 1, ROOF + 0.4, 0.4, 0.4)
  fill(white, ring, ROOF - 1, false)
  flat(wood, [9.46, south, 0], [9.46, S, 0], [9.46, S, ROOF - 1], [9.46, south, ROOF - 1], [1, 0, 0])
  const e = new Face(p(south), p(S)), len = e.length, deep = 4.7
  for (const s of [2, 14.6]) new Face([9.46, south], [9.46, S]).glass(glass, { s0: s, s1: s + 3.6, z0: 5.1, z1: ROOF - 1 }, 0.05, 2, 10)
  for (const s of [6.4, 13.6]) e.block(wood, { s0: s - 0.7, s1: s + 0.7, z0: 0, z1: ROOF - 1 }, -deep + 0.4, -1.6, BAR)
  floors.slice(0, 10).forEach((z, i) => {
    const runs: [number, number][] = i % 2 === 0 ? [[0, len]] : detail ? [[0.6, 6.4], [13.6, len]] : []
    for (const [a, b] of runs) {
      e.block(white, { s0: a, s1: b, z0: z - 0.25, z1: z + 0.1 }, -deep, 0, SLAB)
      e.block(wood, { s0: a, s1: b, z0: z - 0.75, z1: z - 0.25 }, -deep, -0.15, { ends: true, top: false, under: true })
      if (detail) e.panel(rail, { s0: a, s1: b, z0: z + 0.1, z1: z + 1.15 }, -0.08)
    }
  })
  // Coloured tiles down its north end, three to a course; a dark lattice down the south.
  const t = new Face(p(S), [9.4, S]), paints = [tiles[0], red, tiles[1], gold, tiles[2], tiles[0], wood, tiles[1], red, tiles[0], tiles[2], gold, tiles[1]]
  const courses = detail ? 40 : 12, up = (ROOF - 1 - 3.2) / courses, wide = (t.length - 0.6) / 3
  for (let i = 0; i < courses; i++) for (let j = 0; j < 3; j++) {
    const z = 3.2 + i * up, c = detail ? paints[(i * 5 + j * 4 + (i * j) % 3) % paints.length] : [red, gold, roof, wood][(i * 3 + j * 2 + (i >> 1)) % 4]
    t.block(c, { s0: 0.3 + j * wide, s1: 0.3 + (j + 1) * wide - 0.1, z0: z, z1: z + up * (detail ? 0.62 : 0.8) }, -0.25, 0.2, detail ? SLAB : SHELF)
  }
  for (const s of [0.15, t.length - 0.15]) t.block(wood, { s0: s - 0.12, s1: s + 0.12, z0: 0, z1: ROOF - 1 }, -0.3, 0.1, BAR)
  {
    const [q, r] = [[9.4, south] as XY, p(south)], a = new Face(q, r), b = new Face(r, q)
    for (const g of [a, b]) {
      const M = g.length, k = detail ? 5 : 3
      for (const s of steps(0.12, M - 0.12, k)) g.panel(wood, { s0: s - 0.12, s1: s + 0.12, z0: 0, z1: ROOF - 1 }, 0.02)
      for (const z of steps(3, ROOF - 2, detail ? 30 : 10)) g.panel(wood, { s0: 0, s1: M, z0: z, z1: z + (detail ? 0.25 : 0.6) }, 0.03)
    }
  }

  // The west wing, stepping down.
  const y0 = -26.2, y1 = -4.7
  const treads: [number, number, number][] = [[-54, -45, 15.3], [-45, -37, 21.2], [-37, -29, 24.7], [-29, -22.5, 30.5], [-22.5, W, 33.5]]
  treads.forEach(([a, b, z], i) => {
    const lower = i ? treads[i - 1][2] - 0.4 : 0, r = rect(a, y0, b, y1)
    for (const g of faces(r)) {
      if (g.n[0] > 0.5) continue
      g.panel(white, { s0: 0, s1: g.length, z0: g.n[0] < -0.5 ? lower : 0, z1: z })
    }
    rim(white, r, inset(r, 0.4), z)
    shell(white, inset(r, 0.4), inset(r, 0.4), z - 0.4, z, true)
    fill(roof, inset(r, 0.4), z - 0.4)
  })
  box(white, roof, rect(-57.8, y0, -54, -16.5), 0, 15.5)
  box(white, roof, rect(-32.5, y1, -27.5, -1.6), 0, 24.8)
  // No open photo shows these sides: plain ribbons in the front's rhythm.
  const ribbons = (g: Face, a: number, b: number, top: number) => {
    const n = Math.floor((top - 1.6 - 5.1) / rise), size = detail ? 1 : 2
    for (let i = 0; i + size <= n; i += size) g.glass(glass, { s0: a, s1: b, z0: 5.1 + i * rise + 0.5, z1: 5.1 + (i + size) * rise - 0.55 }, 0.05, Math.max(1, Math.round((b - a) / 1.35)), size)
  }
  for (const [a, b, z] of treads) {
    ribbons(new Face([a, y0], [b, y0]), 1, b - a - 1, z)
    if (a !== -37) ribbons(new Face([b, y1], [a, y1]), 1, b - a - 1, z)
  }
  ribbons(new Face([W, 38.4], [W, y1]), 1.5, 20.5, ROOF)
  ribbons(new Face([W, 38.4], [W, y1]), 22.5, 41.5, ROOF)
  ribbons(new Face([W, -34.8], [4.5, -34.8]), 1.5, 14.3, ROOF)
  ribbons(new Face([4.5, -34.8], [4.5, -24.6]), 1.5, 8.7, ROOF)
  return raise(1.3, paint([white, WHITE], [wood, WOOD], [gold, GOLD], [red, RED], [glass, PANE], [roof, PALETTE.roof], ...tiles.map((q, i): [Part, MaterialSpec] => [q, TILES[i]]), [rail, RAIL]))
}

/**
 * Lift a tower drawn from its own ground by `by`, running its walls down to
 * y = 0: a ramp dips below that ground at one corner, and y = 0 is the lowest.
 */
function raise(by: number, parts: { part: Part; material: MaterialSpec }[]) {
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 0.01) part.pos[i] += by
  return parts
}
/** The parts that hold anything, with their finishes. */
const paint = (...list: [Part, MaterialSpec][]) => list.filter(([part]) => part.triangles).map(([part, material]) => ({ part, material: { ...material } }))

export const TOWERS = { adventure, fantasy, frontier, discovery }
if (import.meta.main) for (const [name, make] of Object.entries(TOWERS))
  await writeBoth(`dlr-disneyland-hotel-${name}`, `Disneyland Hotel, ${name[0].toUpperCase()}${name.slice(1)} Tower`, make)
