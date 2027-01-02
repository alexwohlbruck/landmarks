/**
 * Walt Disney World Swan, Michael Graves, 1990. Procedural, CC0-1.0.
 * bun generators/wdw-swan.ts   (writes the low and the detail model)
 *
 * Frame: bearing 136.4, so the front to the lagoon faces -y and x runs
 * south-west along the building. The anchor is on the axis, 12 m before the
 * long block. y = 0 is the ground, 1.5 m over the lagoon.
 *
 * Measured, USGS 3DEP lidar FL_Peninsular_FDEM_Orange_2018, less 1.5 m: the
 *   arched parapet (42.1 at the crown, 31.7 at the ends, fitted by a parabola),
 *   roofs 35.7, 30 and 27.4, plinths 41.9, swans' tops 55.9 (14 m over the
 *   plinth's rim; the hotel says 47 ft, 14.3 m), wings 22.6, shells' tops 33.8,
 *   the court's pavilion in its tiers to 14, the drum and the low halls.
 * Plan: OSM way/307639007; pavilion way/295797212; canopy way/1051656684.
 * Scaled in photos: 14 window bays of 4.1 m each side of the middle, storeys of
 *   2.75 m, six painted waves each side (centre, height and radius of each),
 *   the wings' three bands of waves round their portholes, the slate middle of
 *   their long sides, the dark balconied bay.
 * The swans' profile is traced from two photos of 2022, their width from the
 *   head-on photo of 2005; the shells from photos of 2008 and 2014.
 * Colours: photos of 2014 and 2022.
 * Night, photos of 2005 and 2008: the swans and the shells are floodlit.
 * Estimated: the rear is painted as the front is, as the architect's model in
 *   the hotel shows it; no open photo shows it built. Low halls and arrival
 *   side are plain, from the outline and the lidar. Roof colours. No aerial
 *   could be had: the NAIP servers were down.
 * Left out: the convention centre (way/295128319), the Swan Reserve
 *   (way/897732870), planting, water jets in the shells.
 * Lettering: no photo shows a name sign on the building, so there is none.
 *
 * Statues: designed by Graves, modelled by Gary Graham:
 * https://mouseplanet.com/talking-with-architect-michael-graves-about-the-swan-and-dolphin/7720/
 * Sizes: https://swandolphin.com/more/art/
 *
 * Photos, all openly licensed (none were look-only):
 *   Swan (11 July 2022), Eden, Janine and Jim, CC BY 2.0,
 *     https://www.flickr.com/photos/edenpictures/52210727030/
 *   Moon Over Swan Hotel (11 July 2022), Eden, Janine and Jim, CC BY 2.0,
 *     https://www.flickr.com/photos/edenpictures/52209255502/
 *   View from the Dolphin (3 May 2014), HarshLight, CC BY 2.0,
 *     https://www.flickr.com/photos/harshlight/14248547744/
 *   At Disney's Boardwalk 04.JPG (2014), Miosotis Jade, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:At_Disney%27s_Boardwalk_04.JPG
 *   Swan-hotel.jpg (January 2008), Traveler100, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Swan-hotel.jpg
 *   Wdw-swan-hotel.jpg (December 2005), Napnet, Public domain,
 *     https://commons.wikimedia.org/wiki/File:Wdw-swan-hotel.jpg
 *   The Swan (25 November 2005), Joe Shlabotnik, CC BY 2.0,
 *     https://www.flickr.com/photos/joeshlabotnik/1882813395/
 *   View from my room, looking towards the Swan (26 November 2005), Shaan Hurley, CC BY 2.0,
 *     https://www.flickr.com/photos/btl/518417627/
 *   Swan hotel, Disney World Florida (January 2008), Mark Hillary, CC BY 2.0,
 *     https://www.flickr.com/photos/markhillary/2210040445/
 *   The Swan Hotel (2007 or earlier), bonjourpeewee, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/70316967@N00/2216939109/
 *   Swan and Dolphin Hotel, Orlando, Florida LCCN2010630271.tif (2 May, year not read), Carol M. Highsmith, Public domain,
 *     https://commons.wikimedia.org/wiki/File:Swan_and_Dolphin_Hotel,_Orlando,_Florida_LCCN2010630271.tif
 *   WDW Swan & Dolphin.jpg (May 2010, the architect's model), Dunderklumpen, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:WDW_Swan_&_Dolphin.jpg
 */
import { Part, type V3 } from './mesh'
import { Face, faces, fill, inset, panes, rim, shaded, shell, type XY } from './closer-kit'
import { PALETTE, finish, windowVariant } from './palette'
import { AQUA, CORAL, GREEN, PALE, SEA, SHADE, away, block, body, box, paint, pane, porthole, read, skin, writeBoth } from './wdw-dolphin'

// x runs south-west along the building, y south-east (away from the lagoon),
// z up from the ground. All in metres.

const LONG = 67.2, YF = 11.8, YB = 29.8, BASE = 22.6
/** The arched parapet. */
const arch = (x: number) => 42.1 - 0.00265 * x * x
const WING = 36.3, HALF = 9.7, TIP = -38.9, NOSE = -42, NOSE_HALF = 5.75
const FL = 2.75, BAY = 4.1, FIRST = 10.4
/** Centre of storey k over the line where the coral base ends (negative: below it). */
const rowZ = (k: number) => BASE + 1.4 + k * FL
/** The painted waves of one half: centre, radius and height of the crest. */
const WAVES: [number, number, number][] = [[14.9, 4.7, 38.2], [28.2, 4.3, 37.1], [39.2, 3.85, 35.2], [48.6, 3.2, 32.9], [56.4, 2.5, 30.7], [62.6, 1.8, 28.1]]

/**
 * A run of breaking waves (a Vitruvian scroll), the crests curling toward
 * +s: green below, with the wall's own coral undercutting every crest and
 * winding up inside it. `flip` turns the run round `f`'s origin.
 */
function waves(green: Part, coral: Part, f: Face, crests: [number, number, number][], from: number, to: number, base: number, o: { d: number; steps: number; flip?: boolean }) {
  const X = (r: XY[]): XY[] => o.flip ? r.map(([s, z]): XY => [-s, z]) : r
  const OUT: XY[] = [[-20, 1.3], [30, 1.32], [70, 1.3], [90, 1.24], [115, 1.06], [140, 0.8], [165, 0.56], [195, 0.4], [235, 0.26]]
  const IN: XY[] = [[-20, 0.99], [30, 0.98], [70, 0.94], [90, 0.86], [115, 0.64], [140, 0.38], [165, 0.14], [195, 0.02], [235, 0.14]]
  crests.forEach(([c, r, top], i) => {
    const z = top - r, n = o.steps, ring = (g: number, k: number): XY => [c + r * k * Math.cos(g), z + r * k * Math.sin(g)]
    // The foot of the trough in front of this crest and of the one behind it.
    const low = z - 1.28 * r, prev = crests[i - 1]
    const back = prev ? prev[0] + prev[1] * 0.55 : from, backLow = prev ? prev[2] - prev[1] - 1.28 * prev[1] : low
    const ahead = i + 1 < crests.length ? c + r * 0.55 : to
    // The crest, its long back, and the flat water under both.
    paint(green, f, X(Array.from({ length: n * 2 }, (_, j) => ring(j / n * Math.PI, 1))), o.d)
    const spine: XY[] = [ring(Math.PI * 0.62, 1), ring(Math.PI * 0.8, 1), ring(Math.PI * 0.95, 1.0)]
    const foot: XY = [Math.min(c - r * 0.6, Math.max(back, from)), prev ? Math.min(backLow, z) : z + r * 0.35]
    if (prev) paint(green, f, X([[foot[0], base], [c, base], ring(Math.PI * 0.5, 0.9), ...spine, [c - r * 1.12, z - r * 0.45], [(c - r * 1.2 + foot[0]) / 2, (z - r + foot[1]) / 2 - 0.1], foot]), o.d)
    else paint(green, f, X([[from, base], [c, base], ring(Math.PI * 0.5, 0.9), ...spine, [from, z - r * 0.15]].filter(([s], j) => j < 2 || j > 5 || s >= from) as XY[]), o.d)
    paint(green, f, X([[Math.max(from, c - r * 0.6), base], [ahead, base], [ahead, low + 0.05], [Math.max(from, c - r * 0.6), low + 0.05]]), o.d)
    // The coral tongue: under the crest from the front, up its back and in.
    const at = (a: number, k: number): XY => ring(-a * Math.PI / 180, k), m = Math.round(n * 1.5)
    const A = Array.from({ length: m + 1 }, (_, j) => -8 + 243 * j / m)
    paint(coral, f, X([...A.map((a) => at(a, read(OUT, a))), ...[...A].reverse().map((a) => at(a, read(IN, a)))]), o.d + 0.06)
  })
}

export function swan(detail: boolean) {
  const P = () => new Part()
  const coral = P(), green = P(), sea = P(), win = P(), dark = P(), blue = P()
  const aqua = detail ? P() : sea, pale = detail ? P() : sea, shade = detail ? P() : dark, roof = detail ? P() : sea, navy = detail ? P() : win
  const D = 0.12
  /** A window: one by one close up. */
  const one = (f: Face, s: number, z: number, w = 1.7, h = 1.6, d = D + 0.14) => pane(win, f, s, z, w, h, d, detail ? shade : undefined)
  const rail = (f: Face, s0: number, s1: number, z: number, out: number, slab: Part) => {
    f.block(slab, { s0, s1, z0: z - 0.25, z1: z }, 0, out)
    f.panel(pale, { s0, s1, z0: z + 0.08, z1: z + 1.05 }, out - 0.05)
    const [a, b] = [f.at(s0, z, out - 0.08), f.at(s1, z, out - 0.08)], m: V3 = [-f.n[0], -f.n[1], 0], up = (v: V3): V3 => [v[0], v[1], z + 1.05]
    shaded(pale, [a, b, up(b), up(a)], [m, m, m, m])
  }

  // --- The long arched block. Front and back are painted alike.
  const n = detail ? 32 : 16
  const line = Array.from({ length: n + 1 }, (_, i) => -LONG + 2 * LONG * i / n)
  for (const f of [new Face([0, YF], [1, YF]), new Face([0, YB], [-1, YB])]) {
    paint(coral, f, [[-LONG, 0], [LONG, 0], ...[...line].reverse().map((s): XY => [s, arch(s)])])
    const s = f.n[1] < 0 ? 1 : -1, y = f.n[1] < 0 ? YF : YB
    for (let i = 0; i < n; i++) {
      const [a, b] = [line[i], line[i + 1]], u: V3 = [0, 0, 1], m: V3 = [0, s, 0]
      shaded(coral, [[a, y, arch(a)], [b, y, arch(b)], [b, y + s * 0.5, arch(b)], [a, y + s * 0.5, arch(a)]], [u, u, u, u])
      if (Math.abs(a + b) / 2 > 46 || Math.abs(a + b) / 2 < 26) shaded(coral, [[a, y + s * 0.5, 27.4], [b, y + s * 0.5, 27.4], [b, y + s * 0.5, arch(b)], [a, y + s * 0.5, arch(a)]], [m, m, m, m])
    }
    for (const flip of [false, true]) {
      waves(green, coral, f, WAVES, 8.2, LONG, BASE, { d: D, steps: detail ? 10 : 7, flip })
      const k0 = flip ? -1 : 1, front = f.n[1] < 0
      for (let i = 0; i < 14; i++) {
        const x = FIRST + i * BAY, high = Math.floor((arch(x) - 3.4 - rowZ(0)) / FL)
        const hidden = front && x > WING - HALF - 1 && x < WING + HALF + 1, lowest = hidden ? 0 : -8
        const slate = x < 13
        for (let k = high; k >= lowest; k -= detail ? 1 : 3) {
          if (detail) one(f, k0 * x, rowZ(k), 1.7, 1.6, slate && k < 0 ? 0.36 : D + 0.2)
          else { const last = Math.max(k - 2, lowest); f.panel(win, { s0: k0 * x - 1, s1: k0 * x + 1, z0: rowZ(last) - 0.8, z1: rowZ(k) + 0.8 }, slate && last < 0 ? 0.4 : D + 0.22) }
        }
      }
    }
    // The dark balconied bay in the middle, and the slate one under it.
    f.panel(blue, { s0: -13, s1: 13, z0: 0, z1: BASE }, 0.2)
    const mid = { s0: -8.2, s1: 8.2, z0: BASE, z1: 38.6 }, step = 16 / 6
    f.panel(shade, mid, 0.2)
    for (let k = 0; k < 6; k++) for (let i = 0; i < 4; i++) {
      const c = -6.15 + i * 4.1, z = BASE + 0.3 + k * step
      if (detail) { f.glass(navy, { s0: c - 1.75, s1: c + 1.75, z0: z, z1: z + 2.2 }, 0.28, 2, 1); rail(f, c - 1.6, c + 1.6, z, 1.5, shade) }
      else if (k % 2 === 0) f.panel(sea, { s0: c - 1.6, s1: c + 1.6, z0: z + 0.3, z1: z + 1.7 }, 0.3)
    }
    for (let k = -8; k < 0; k++) for (const c of [-6.2, -2.1, 2.1, 6.2]) {
      if (detail) { one(f, c, rowZ(k), 2, 1.7, 0.36); if (Math.abs(c) > 4 && k > -7) rail(f, c - 1.4, c + 1.4, rowZ(k) - 1.05, 1.3, blue) }
      else if (k % 4 === 0) f.panel(win, { s0: c - 1, s1: c + 1, z0: rowZ(k) - 0.8, z1: rowZ(k + 3) + 0.8 }, 0.4)
    }
  }
  const flatTop = (x0: number, x1: number, z: number) => fill(roof, [[x0, YF + 0.5], [x1, YF + 0.5], [x1, YB - 0.5], [x0, YB - 0.5]], z)
  flatTop(-24.9, 24.9, 35.7)
  for (const side of [-1, 1]) {
    const lo = (a: number, b: number): [number, number] => side > 0 ? [a, b] : [-b, -a]
    flatTop(...lo(46.7, 57), 30); flatTop(...lo(57, LONG), 27.4)
    const w = side > 0 ? new Face([57, YF + 0.5], [57, YB - 0.5]) : new Face([-57, YB - 0.5], [-57, YF + 0.5])
    w.panel(coral, { s0: 0, s1: w.length, z0: 27.4, z1: 30 })
    // The end wall, and the narrower green bay with round windows on it.
    const e = side > 0 ? new Face([LONG, YF], [LONG, YB]) : new Face([-LONG, YB], [-LONG, YF])
    e.panel(coral, { s0: 0, s1: e.length, z0: 0, z1: arch(LONG) })
    const [bx0, bx1] = lo(LONG, LONG + 2.5)
    box(green, roof, bx0, bx1, 14.6, 27.4, 0, 28.6)
    const g = side > 0 ? new Face([LONG + 2.5, 14.6], [LONG + 2.5, 27.4]) : new Face([-LONG - 2.5, 27.4], [-LONG - 2.5, 14.6])
    for (let k = -7; k < 2; k += 1) for (const s of [3.2, 9.6]) k % 2 ? porthole(win, g, s, rowZ(k), 0.8, D, detail ? 12 : 8) : detail && one(g, s, rowZ(k))
    // The green plinth, with a coping, and the swan on it.
    const [px0, px1] = lo(24.9, 46.7), ring: XY[] = [[px0, YF + 0.15], [px1, YF + 0.15], [px1, YB - 0.15], [px0, YB - 0.15]]
    block(green, roof, ring, 30, 41.9, 1.3, 0.5)
    if (detail) for (const q of faces(ring)) q.block(green, { s0: 0, s1: q.length, z0: 40.3, z1: 40.6 }, 0, 0.22)
    bird(sea, detail ? shade : null, (a, b, h) => [side * (37.5 + a), 20.8 + side * b, 40.6 + h], detail)
  }

  // --- The two wings toward the lagoon.
  for (const c of [-WING, WING]) {
    const ring: XY[] = [[c - HALF, TIP], [c + HALF, TIP], [c + HALF, YF], [c - HALF, YF]]
    const [ff, fr, , fl] = faces(ring)
    const back = inset(ring, 0.4), TOP = 23.3
    for (const f of [ff, fr, fl]) f.panel(coral, { s0: 0, s1: f.length, z0: 0, z1: TOP })
    rim(coral, ring, back, TOP); shell(coral, back, back, BASE, TOP, true); fill(roof, back, BASE)
    if (detail) for (const f of [fr, fl]) f.panel(pale, { s0: 0, s1: f.length, z0: TOP, z1: TOP + 0.9 }, -0.2)
    for (const f of [fr, fl]) {
      const bays = 12, w = f.length / bays, tipFirst = f === fr
      const at = (i: number) => tipFirst ? i : bays - 1 - i
      // Bays 5 to 8 from the tip are painted slate, with a tall glazed panel.
      const s0 = Math.min(at(4), at(7)) * w, s1 = s0 + 4 * w
      f.panel(blue, { s0, s1, z0: 0, z1: TOP }, 0.1)
      f.glass(navy, { s0: s0 + w + 0.3, s1: s1 - w - 0.3, z0: rowZ(-6), z1: rowZ(-2) + 0.7 }, 0.2, 4, 4)
      for (let k = -1; k >= -8; k--) {
        for (let i = 0; i < bays; i++) {
          const s = (i + 0.5) * w, j = at(i), slate = j > 3 && j < 8
          if (slate && (j === 5 || j === 6) && k < -1 && k > -7) continue
          if (detail) one(f, s, rowZ(k), 1.9, 1.9, 0.2)
          else if (k === -1 || k === -5) f.panel(win, { s0: s - 1, s1: s + 1, z0: rowZ(k - 3) - 0.9 + (k === -1 ? 0 : 0.6), z1: rowZ(k) + 0.9 }, 0.2)
        }
        if (detail && k > -7) for (const [a, b, part] of [[0, 4, coral], [4, 5, blue], [7, 8, blue], [8, 12, coral]] as const) {
          const [q0, q1] = tipFirst ? [a, b] : [bays - b, bays - a]
          rail(f, q0 * w + 0.25, q1 * w - 0.25, rowZ(k) - 1.1, 1.35, part)
        }
      }
      if (!detail) for (const k of [-2, -4, -6]) f.panel(sea, { s0: tipFirst ? 0.3 : s1 + 0.2, s1: tipFirst ? s0 - 0.2 : f.length - 0.3, z0: rowZ(k) - 1.1, z1: rowZ(k) - 0.1 }, 0.3)
    }
    for (const s of [2, 2 * HALF - 2]) {
      if (detail) for (let k = -1; k > -8; k--) one(ff, s, rowZ(k), 2.5, 2)
      else for (const k of [-2, -5]) ff.panel(win, { s0: s - 1.3, s1: s + 1.3, z0: rowZ(k - 1) - 1, z1: rowZ(k + 1) + 0.9 }, D)
      ff.panel(shade, { s0: s - 1.3, s1: s + 1.3, z0: 0, z1: 3.4 }, D)
    }
    // The green front that stands forward, with three bands of waves.
    const nose: XY[] = [[c - NOSE_HALF, NOSE], [c + NOSE_HALF, NOSE], [c + NOSE_HALF, TIP], [c - NOSE_HALF, TIP]]
    block(coral, roof, nose, 0, TOP, 0.5, 0.35)
    const f = new Face(nose[0], nose[1]), W = 2 * NOSE_HALF, sideF = [new Face(nose[1], nose[2]), new Face(nose[3], nose[0])]
    for (const q of [f, ...sideF]) q.panel(green, { s0: 0, s1: q.length, z0: 0, z1: 6 }, 0.06)
    // On the right-hand wing they curl the other way, as the whole front mirrors.
    const flip = c < 0
    for (const top of [22.65, 16.85, 11.3]) {
      const r = 1.62, crests = [2.35, 5.85, 9.35].map((s): [number, number, number] => [s, r, top])
      const g = flip ? new Face(nose[1], [nose[1][0] + 1, nose[1][1]]) : f
      waves(green, coral, g, crests, 0, W, top - 5.35, { d: 0.08, steps: detail ? 7 : 4, flip })
      for (const s of [2.35, 5.85, 9.35]) {
        const x = flip ? W - s : s
        porthole(win, f, x, top - r - 0.05, 0.82, 0.24, detail ? 14 : 8)
        detail ? one(f, x, top - r - 2.6, 1.35, 1.25, 0.24) : f.panel(win, { s0: x - 0.7, s1: x + 0.7, z0: top - r - 3.25, z1: top - r - 2 }, 0.24)
      }
      for (const q of sideF) q.panel(green, { s0: 0, s1: q.length, z0: top - 5.35, z1: top - 2.9 }, 0.06)
    }
    paint(shade, f, [[NOSE_HALF - 4.7, 0], [NOSE_HALF + 4.7, 0], [NOSE_HALF, 2.7]], 0.14)
    // The scallop shell on its plinth.
    box(green, green, c - 3.9, c + 3.9, -41.6, -35.8, BASE, 25.2)
    scallop(sea, [c, -39.2, 25.2], detail)
  }

  // --- The tented pavilion in the court and the passages to it.
  const C: XY = [0.3, -12.6]
  const oct = (r: number): XY[] => Array.from({ length: 8 }, (_, i): XY => { const g = (i + 0.5) / 4 * Math.PI; return [C[0] + r * Math.cos(g), C[1] + r * Math.sin(g)] })
  for (const [x0, x1] of [[-26.6, -8], [8.6, 26.6]]) {
    box(coral, aqua, x0, x1, -17.8, -9.6, 0, 5.8)
    for (const f of [new Face([x0, -17.8], [x1, -17.8]), new Face([x1, -9.6], [x0, -9.6])]) for (let i = 0; i < 4; i++) {
      const s = (i + 0.5) * f.length / 4
      f.glass(navy, { s0: s - 1.6, s1: s + 1.6, z0: 0.2, z1: 3.9 }, 0.1, 2, 1)
    }
  }
  box(coral, aqua, -4.4, 4.4, -6, YF, 0, 5.8)
  box(coral, aqua, -3.2, 3.8, -26, -20, 0, 5.8)
  const o1 = oct(9.2)
  shell(coral, o1, o1, 0, 8.7)
  for (const f of faces(o1)) {
    const m = f.length / 2, r = m - 0.7, k = detail ? 8 : 5
    const head = Array.from({ length: k + 1 }, (_, i): XY => { const g = i / k * Math.PI; return [m + r * Math.cos(g), 6 + 2.2 * Math.sin(g)] })
    const draw = () => paint(win, f, [[m + r, 0.2], ...head, [m - r, 0.2]], 0.1)
    detail ? panes(win, 3, 2, 0, draw, (v) => [(f.from(v) - m + r) / r * 1.5, v[2] / 4.1]) : draw()
  }
  tent(oct(10.2), oct(4.4), 8.4, 10.9, 0.9)
  const o2 = oct(4.2)
  shell(coral, o2, o2, 10.7, 12.6)
  if (detail) for (const f of faces(o2)) porthole(win, f, f.length / 2, 11.7, 0.6, 0.08, 10)
  tent(oct(4.7), oct(0.05), 12.4, 14, 0.5)
  /** A striped tent roof between two rings, with a hanging valance. */
  function tent(lo: XY[], hi: XY[], z0: number, z1: number, drop: number) {
    const m = detail ? 5 : 1
    lo.forEach((a, i) => {
      const b = lo[(i + 1) % lo.length], c = hi[i], d = hi[(i + 1) % hi.length]
      const mix = (p: XY, q: XY, t: number, z: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z]
      for (let j = 0; j < m; j++) {
        const part = (detail ? j : i) % 2 ? coral : (detail ? pale : sea), [t, u] = [j / m, (j + 1) / m]
        part.quad(mix(a, b, t, z0), mix(a, b, u, z0), mix(c, d, u, z1), mix(c, d, t, z1))
        part.quad(mix(a, b, t, z0 - drop), mix(a, b, u, z0 - drop), mix(a, b, u, z0), mix(a, b, t, z0))
      }
    })
    rim(coral, lo, inset(lo, 0.9), z0 - drop, false)
  }

  // --- Low halls behind and beside it, plain: outline and lidar only.
  const podium: XY[] = [[46, -22.2], [58, -22.2], [62, -26.9], [68, -30], [73.3, -31.1], [79.9, -29.5], [84.8, -25.5], [87.2, -22], [99.4, -22.5], [155.3, -54.7], [162.1, -42.8], [156.7, -39.8], [166.6, -22.6], [153, -14.8], [158.2, -5.8], [121, 15.6], [129.4, 28.2], [37.8, 66.4], [35.5, 61], [32.1, 58.1], [34.6, 42.6], [-41.4, 42.6], [-41.4, YB - 0.2], [LONG - 0.2, YB - 0.2], [LONG - 0.2, YF], [46, YF]]
  block(coral, roof, podium, 0, 6.6, 0.5)
  block(coral, roof, [[67.5, 15], [120, 15.2], [128, 28], [67.5, 53]], 6, 10.7, 0.4)
  // The banquet hall under its long hipped roof.
  const hall: XY[] = [[100.5, -23.2], [154.8, -54], [162, -42], [108.5, -9.5]], eave = inset(hall, -0.4)
  shell(coral, hall, hall, 6, 8.6)
  const [r0, r1]: V3[] = [[111, -20.5, 13], [151.5, -44, 13]], E = eave.map(([x, y]): V3 => [x, y, 8.6])
  roof.quad(E[0], E[1], r1, r0); roof.quad(E[2], E[3], r0, r1); roof.tri(E[1], E[2], r1); roof.tri(E[3], E[0], r0)
  // The round restaurant: a tiled drum under a shallow tent.
  const drum = (r: number, m = detail ? 32 : 16): XY[] => Array.from({ length: m }, (_, i): XY => [73.3 + r * Math.cos(i / m * 2 * Math.PI), -14.3 + r * Math.sin(i / m * 2 * Math.PI)])
  shell(coral, drum(13.2), drum(13.2), 0, 13.4); shell(aqua, drum(13.4), drum(0.05), 13.4, 18.5)
  if (detail) {
    faces(drum(13.2)).forEach((f, i) => {
      if (f.n[1] > 0.55) return
      f.glass(navy, { s0: 0.15, s1: f.length - 0.15, z0: 8.4, z1: 11.6 }, 0.08, 2, 2)
      f.block(pale, { s0: -0.08, s1: 0.08, z0: 0, z1: 13.4 }, 0, 0.14, { ends: false, top: false, under: false })
      for (const z of [2.4, 4.4, 6.4, 8.4, 10, 11.6]) f.panel(pale, { s0: 0, s1: f.length, z0: z - 0.07, z1: z + 0.07 }, 0.12)
    })
  } else faces(drum(13.2)).forEach((f) => { if (f.n[1] < 0.55) f.panel(win, { s0: 0.4, s1: f.length - 0.4, z0: 8.2, z1: 11.6 }, 0.1) })
  // The arrival side: the canopy, the covered way and its two turrets.
  box(aqua, aqua, -12.7, 12.8, 53, 78, 7.6, 10.3, true)
  for (const x of [-11, -3.7, 3.7, 11]) for (const y of [55, 76]) box(coral, coral, x - 0.9, x + 0.9, y - 0.9, y + 0.9, 0, 7.6)
  box(coral, aqua, -8, 5.5, 42.4, 53, 0, 8.4)
  block(coral, roof, [[-41, 42.4], [-31.4, 42.4], [-31.4, 57.7], [-48.1, 98.2], [-57.4, 94.2], [-41, 54.7]], 0, 5.4, 0.3)
  for (const x of [-35.8, 37.5]) {
    const t = (r: number): XY[] => Array.from({ length: 12 }, (_, i): XY => [x + r * Math.cos(i / 6 * Math.PI), 58.6 + r * Math.sin(i / 6 * Math.PI)])
    shell(coral, t(4.4), t(4.4), 0, 6.8); shell(aqua, t(4.7), t(0.05), 6.8, 9)
  }

  /** The birds and shells stand in floodlight. */
  const lit = (p: V3, m: V3) => (p[2] > 41 && Math.abs(p[0]) > 28 ? 1 - 0.25 * Math.min(1, (p[2] - 41) / 14) : p[2] > 25.1 && p[1] < -35 ? 1 : 0)
  return [
    { part: coral, material: { ...CORAL } }, { part: green, material: { ...GREEN } }, { part: sea, material: { ...SEA, floodlight: lit } },
    { part: win, material: { ...PALETTE.window } }, { part: blue, material: { ...finish('swan-slate', 0x5f7c86) } },
    ...(detail
      ? [{ part: aqua, material: { ...AQUA } }, { part: pale, material: { ...PALE } }, { part: shade, material: { ...SHADE } }, { part: roof, material: { ...PALETTE.roof } }, { part: navy, material: { ...windowVariant(2, 0x3f4a55) } }]
      : [{ part: dark, material: { ...SHADE } }]),
  ]
}

/**
 * One swan, 14 m over its plinth and 14.5 m long, breast outward (+a), with
 * its wings raised either side of the neck. Profile traced from the photos of
 * July 2022, width from the one seen head-on.
 */
function bird(p: Part, dark: Part | null, at: (a: number, b: number, h: number) => V3, detail: boolean) {
  const n = detail ? 14 : 8
  body(p, detail
    ? [{ a: -7.2, h: 3.5, r: 0.2, w: 0.5 }, { a: -6, h: 2.3, r: 0.8, w: 1.3 }, { a: -4.4, h: 2.4, r: 2, w: 3 }, { a: -1.6, h: 3, r: 3, w: 4.3 }, { a: 1.8, h: 3.4, r: 3.4, w: 4.6 }, { a: 4.6, h: 3.3, r: 3, w: 3.8 }, { a: 6.2, h: 3, r: 2.1, w: 2.6 }, { a: 7, h: 2.7, r: 1, w: 1.2 }]
    : [{ a: -7.2, h: 3.4, r: 0.2, w: 0.5 }, { a: -4.4, h: 2.4, r: 2, w: 3 }, { a: 1, h: 3.3, r: 3.4, w: 4.6 }, { a: 5.8, h: 3, r: 2.4, w: 3 }], at, n)
  // The neck, head and bill.
  body(p, detail
    ? [{ a: 5.1, h: 3, r: 2, w: 2.4 }, { a: 4.7, h: 5.2, r: 1.75, w: 1.8 }, { a: 3.7, h: 7.1, r: 1.35, w: 1.35 }, { a: 2.6, h: 9, r: 1.05, w: 1.05 }, { a: 1.9, h: 10.9, r: 0.88, w: 0.9 }, { a: 1.75, h: 12.3, r: 0.85, w: 0.86 }, { a: 2.35, h: 13.5, r: 0.9, w: 0.86 }, { a: 3.45, h: 13.75, r: 1.05, w: 0.95 }, { a: 4.35, h: 13, r: 1.02, w: 0.95 }, { a: 4.75, h: 11.9, r: 0.72, w: 0.75 }, { a: 4.95, h: 10.6, r: 0.48, w: 0.55 }, { a: 5.1, h: 9.5, r: 0.28, w: 0.36 }]
    : [{ a: 5, h: 3.4, r: 1.9, w: 2 }, { a: 3.4, h: 7.8, r: 1.3, w: 1.3 }, { a: 1.9, h: 11.4, r: 0.95, w: 0.95 }, { a: 2.7, h: 13.6, r: 0.95, w: 0.95 }, { a: 4.4, h: 12.9, r: 1, w: 0.95 }, { a: 5.1, h: 9.6, r: 0.35, w: 0.45 }], at, detail ? 10 : 6)
  // Each wing is a shell of the egg the bird fits in: front edge, back edge.
  const FRONT: XY[] = [[1, 2.7], [2, 3.4], [3.4, 3.6], [5, 3], [6.3, 2.2], [8.7, -0.1], [11, -1.6], [12.6, -2.4], [14, -2.9]]
  const BACK: XY[] = [[1, -4.4], [3, -4.9], [5, -5.35], [7, -5.4], [9, -5.1], [11, -4.55], [12.6, -3.8], [14, -3]]
  const m = detail ? 13 : 4, q = detail ? 6 : 3
  for (const s of [-1, 1]) {
    const row = (h: number, off: number) => Array.from({ length: q + 1 }, (_, j): V3 => {
      const t = j / q, [fa, ba] = [read(FRONT, h), read(BACK, h)]
      // Feather tips scallop the back edge.
      const nick = detail && j === q ? 0.42 * Math.abs(Math.sin((h - 1) * Math.PI / 2.17)) : 0
      const a = fa + (ba - fa) * t - nick
      const w = 5 * Math.sqrt(Math.max(0.05, 1 - (Math.max(0, h - 4) / 11.2) ** 2)) * Math.sqrt(Math.max(0.1, 1 - (Math.max(0, a - 1) / 6) ** 2)) * (1 - 0.25 * t * t)
      return at(a, s * (w - off), h)
    })
    const hs = Array.from({ length: m + 1 }, (_, i) => 1 + 13 * i / m), th = 0.55
    const outer = hs.map((h) => row(h, 0)), inner = hs.map((h) => row(h, th * (h > 13 ? 0.4 : 1)))
    const way = away(outer, false, () => at(0, 0, 4))
    skin(p, outer, false, way); skin(p, inner, false, -way as 1 | -1)
    // Close the edge between the two faces, front and back.
    for (const j of [0, q]) for (let i = 0; i < m; i++) {
      const v = [outer[i][j], outer[i + 1][j], inner[i + 1][j], inner[i][j]], d = at(j ? -1 : 1, 0, 0.35), z0 = at(0, 0, 0), nn: V3 = [d[0] - z0[0], d[1] - z0[1], d[2] - z0[2]]
      const l = Math.hypot(...nn), k: V3 = [nn[0] / l, nn[1] / l, nn[2] / l]
      shaded(p, v, [k, k, k, k])
    }
    if (dark) {
      // Lines of feathers drawn on the wing, and the eye.
      for (const [t0, h0, h1] of [[0.36, 3, 9.5], [0.6, 2.4, 11], [0.82, 2.6, 11.6]]) {
        const N = 7, pt = (i: number, o: number): V3 => { const h = h0 + (h1 - h0) * i / N, t = t0 - 0.16 * Math.sin(i / N * Math.PI), r = row(h, -0.24), x = Math.min(q - 0.01, t * q), g = Math.floor(x), v = x - g, A = r[g], B = r[g + 1]; return [A[0] + (B[0] - A[0]) * v, A[1] + (B[1] - A[1]) * v, A[2] + (B[2] - A[2]) * v + o] }
        for (let i = 0; i < N; i++) { const b = at(0, s, 0), z0 = at(0, 0, 0), nn: V3 = [0, b[1] - z0[1], 0]; shaded(dark, [pt(i, 0), pt(i + 1, 0), pt(i + 1, 0.2), pt(i, 0.2)], [nn, nn, nn, nn]) }
      }
      const E = Array.from({ length: 8 }, (_, i): V3 => at(3.95 + 0.26 * Math.cos(i / 4 * Math.PI), s * 0.98, 13.35 + 0.26 * Math.sin(i / 4 * Math.PI)))
      const b = at(0, s, 0), z0 = at(0, 0, 0), nn: V3 = [0, b[1] - z0[1], 0]
      for (let i = 1; i < 7; i++) dark.tri(E[0], E[i], E[i + 1], undefined, undefined, undefined, [nn, nn, nn])
    }
  }
}

/** One open scallop, 10 m wide and 8.6 m tall, its hollow turned to the lagoon over a curled lower lip. */
function scallop(p: Part, [cx, cy, z0]: V3, detail: boolean) {
  const ring = (r: number, n: number): XY[] => Array.from({ length: n }, (_, i): XY => [cx + r * Math.cos(i / n * 2 * Math.PI), cy + r * Math.sin(i / n * 2 * Math.PI)])
  const k = detail ? 14 : 8
  shell(p, ring(2.5, k), ring(1.35, k), z0, z0 + 0.9); shell(p, ring(1.35, k), ring(2.1, k), z0 + 0.9, z0 + 1.7); shell(p, ring(2.1, k), ring(1, k), z0 + 1.7, z0 + 3.3); fill(p, ring(1, k), z0 + 3.3)
  const H = z0 + 2.3, LOBES = 11, per = detail ? 4 : 1, n = LOBES * per, rows = detail ? 5 : 2, SPAN = 118 * Math.PI / 180
  /** The upright half: a fan of ribs, hollowed and leaning back in the middle. */
  const pt = (i: number, j: number, off: number): V3 => {
    const g = -SPAN + 2 * SPAN * j / n, t = i / rows, lobe = detail ? Math.abs(Math.sin(j / per * Math.PI)) : j % 2 ? 0.8 : 0.2
    const R = (4.75 + 1.65 * Math.cos(g / 2) ** 2) * (0.93 + 0.11 * lobe), r = 0.35 + (R - 0.35) * t
    const hollow = 1.7 * Math.sin(Math.PI * Math.min(1, t * 0.92)) ** 1 - 0.35 * lobe * t
    return [cx + r * Math.sin(g), cy - 0.6 + hollow + off, H + r * Math.cos(g)]
  }
  const grid = (off: number) => Array.from({ length: rows + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => pt(i, j, off)))
  const face = grid(0), back = grid(0.45)
  // The front looks to -y, the back to +y.
  skin(p, face, false, away(face, false, () => [cx, cy + 99, H])); skin(p, back, false, away(back, false, () => [cx, cy - 99, H]))
  for (let j = 0; j < n; j++) {
    const g = -SPAN + 2 * SPAN * (j + 0.5) / n, m: V3 = [Math.sin(g), 0, Math.cos(g)]
    shaded(p, [face[rows][j], face[rows][j + 1], back[rows][j + 1], back[rows][j]], [m, m, m, m])
  }
  // The lower lip: a shallow dish reaching forward.
  const L = detail ? 12 : 6
  const lip = (r: number, z: number) => Array.from({ length: L + 1 }, (_, j): V3 => { const g = Math.PI + Math.PI * j / L; return [cx + 4.4 * r * Math.cos(g), cy - 0.3 + 3.1 * r * Math.sin(g), z] })
  const top = [lip(0.05, H - 0.5), lip(0.6, H - 0.45), lip(0.92, H + 0.1), lip(1, H + 0.35)], low = [lip(1, H + 0.35), lip(0.95, H - 0.1), lip(0.45, H - 0.85), lip(0.4, H - 0.6)]
  skin(p, top, false, away(top, false, () => [cx, cy, H - 99])); skin(p, low, false, away(low, false, () => [cx, cy, H + 99]))
}

if (import.meta.main) await writeBoth('wdw-swan', 'Walt Disney World Swan', swan)
