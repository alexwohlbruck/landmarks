/**
 * St. Ann's Warehouse in the Tobacco Warehouse, 45 Water Street, DUMBO
 * (Brooklyn Bridge Park): procedural, CC0-1.0.
 * bun generators/nyc-st-anns-warehouse.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 1.5° (the OSM
 * outline's long sides). The origin is the area centroid of OSM
 * way/373709849 (St. Ann's Warehouse, amenity=theatre). The site is level
 * (Mapterhorn 0.3 m across), so elevation 0.
 *
 * The building. The Tobacco Warehouse, an 1860s brick warehouse of which
 * only the two-storey outer walls survived, pierced by round arches. In 2015
 * Marvel Architects put the theatre inside the old walls, with a band of
 * glass brick about seven feet tall over them; the triangle at the west end,
 * under the Brooklyn Bridge, stays an open-air shell, the Max Family Garden.
 * (marveldesigns.com; archpaper.com "Refurbin' Renewal", Nov 2015.)
 *
 * SIGN (lettered on the user's request, 2026-12-26, as an exception to
 * "famous signs only"): THEATER, seven neon channel letters one under the
 * other on a black pole at the Water Street and Old Dock Street corner,
 * facing Water Street. It is the building's only sign of size.
 *
 * Numbers:
 *   theatre plan 30.7 x 58.2 m: OSM way/373709849 (lidar agrees).
 *   garden walls: measured, lidar (OSM has no building for them; drawn but
 *     not in `replaces`).
 *   walls 7.7 m: measured, lidar (USGS NY_NewYorkCity, flown before the 2015
 *     theatre, when the whole warehouse was roofless).
 *   glass-brick band 2.1 m: published (archpaper.com), and it scales to 2.1 m
 *     in "corner" against the wall. Roof edge 0.2 m, dark, out over the band.
 *   openings: measured along each wall in the photos by perspective, scaled
 *     by the wall's known length and height.
 *     Water Street ("corner"): five bays, door-window-door-window-door at
 *       4.0, 9.7, 15.4, 21.1 and 26.8 m from Old Dock Street; doors 3.0 m
 *       wide to 3.45 m, ground windows 1.5 m from 1.1 to 3.6 m, a 1.6 m
 *       window from 4.9 to 6.65 m over every bay. The fifth is behind a tree
 *       and taken from the rhythm.
 *     Old Dock Street ("corner"): blank brick but for a door with a small
 *       window over it at 12.9 and 27.2 m; at 41.5 m the same is assumed, and
 *       at 54.5 m "room" shows one from inside.
 *     north wall ("room"): eight bays, window and arch in turn, the second
 *       bay with a big arch upstairs too.
 *     the garden's walls ("garden"): window and arch in turn below, a window
 *       over each, at the north wall's 3.84 m pitch.
 *     the wall between theatre and garden: blank ("garden", through an arch).
 *   sign: letters 0.51 m tall at a pitch of 0.586 m, top 7.6 m, scaled in
 *     "corner" against the wall. The low model's strokes are heavier.
 * The old model had a door and a window every 4.8 m on all four sides.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 *   corner "St. Ann's Warehouse in Brooklyn", Wgreaves, CC BY-SA 4.0
 *   room   "Tobacco Warehouse MB jeh", Jim.henderson, CC0 (the shell from
 *          inside in 2012, looking north)
 *   garden "St. Ann's Warehouse", Chrissy Fiorentini, CC BY-SA 4.0
 * Not used: "Tobacco Warehouse" on Commons, which names no author.
 *
 * Night: the glass brick glows (`window-2`, lit from inside in use). The
 * neon tubes glow in the tints they show by day in "corner"; no open night
 * photo was found, so their lit colours are an estimate.
 *
 * Doubts: the north wall was read before the theatre was built; the back of
 * the sign is drawn plain; the poem painted by the corner door is left out.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, windowVariant } from './palette'
import { capPoly, type XY } from './atl-flatiron-building'
import { save } from './avl-s-and-w-cafeteria'
import { outlines, type Pt } from './outline-letters'
import { Pen, strokes } from './lettering'

const WALL = 7.7, BAND = 2.1, ROOF = WALL + BAND + 0.2, T = 0.6
// The theatre rectangle (the OSM outline) and the garden's walls, in the turned frame.
const TX0 = -15.4, TX1 = 15.35, TY0 = -29.1, TY1 = 29.1
const GARDEN: XY[] = [[TX0, TY1], [-38, TY1], [-38, 20], [TX0 - 0.3, -27.5]]
const PITCH = 3.84

/** A round-headed opening: centre along the wall, width, sill and apex; `door` ones reach the ground. */
type Opening = { c: number; w: number; sill: number; apex: number; door?: boolean }

const DOOR = (c: number, w = 3.0): Opening => ({ c, w, sill: 0.1, apex: 3.45, door: true })
const LOW = (c: number): Opening => ({ c, w: 1.5, sill: 1.1, apex: 3.6 })
const UP = (c: number, w = 1.6): Opening => ({ c, w, sill: 4.9, apex: 6.65 })

// Along each wall from its first corner, anticlockwise round the theatre.
const L = TX1 - TX0
const SOUTH = [4.0, 9.7, 15.4, 21.1, 26.8].flatMap((d, i) => [i % 2 ? LOW(L - d) : DOOR(L - d), UP(L - d)])
const EAST = [12.9, 27.2, 41.5, 54.5].flatMap((c) => [DOOR(c, 2.7), UP(c, 1.4)])
const NORTH = Array.from({ length: 8 }, (_, i) => {
  const c = L - PITCH * (i + 0.5) // from the west end, as the photo has them
  return [i % 2 ? { ...DOOR(c, 2.5), apex: 3.2 } : { ...LOW(c), sill: 0.75, apex: 3.1 }, i === 1 ? { c, w: 2.6, sill: 4.0, apex: 6.65 } : UP(c, 1.4)]
}).flat()
const shell = (length: number) => {
  const n = Math.floor(length / PITCH), m = (length - n * PITCH) / 2
  // Sills at 0.9 m, because the map's terrain rises 0.7 m across the garden.
  return Array.from({ length: n }, (_, i) => {
    const c = m + PITCH * (i + 0.5)
    return [i % 2 ? { c, w: 2.5, sill: 0.9, apex: 3.4 } : { c, w: 1.4, sill: 1.1, apex: 3.2 }, UP(c, 1.4)]
  }).flat()
}

function outline(o: Opening, n: number): Pt[] {
  const r = o.w / 2, zs = o.apex - r
  return [[o.c - r, o.sill], [o.c + r, o.sill], ...Array.from({ length: n + 1 }, (_, i): Pt => [o.c + r * Math.cos(Math.PI * i / n), zs + r * Math.sin(Math.PI * i / n)])]
}

function build(detail: boolean) {
  const brick = new Part(), band = new Part(), roof = new Part(), win = new Part(), door = new Part(), sign = new Part(), stone = new Part()
  const tube = { white: new Part(), red: new Part(), blue: new Part(), yellow: new Part() }
  const SEG = detail ? 8 : 4

  /** The frame of a wall from a to b: s along it, z up, d out of it to the right of travel. */
  const frame = (a: XY, b: XY) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
    return { len, P: (s: number, z: number, d = 0): V3 => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, z] }
  }
  const fan = (p: Part, ring: V3[]) => { for (let i = 1; i < ring.length - 1; i++) p.tri(ring[0], ring[i], ring[i + 1]) }

  /** A theatre wall: brick with its arches filled by doors and shuttered windows, set back in the detail model. */
  function filled(a: XY, b: XY, openings: Opening[]) {
    const { len, P } = frame(a, b), back = 0.25
    if (detail && openings.length) outlines(brick, [{ ring: [[0, 0], [len, 0], [len, WALL], [0, WALL]], holes: openings.map((o) => outline(o, SEG)) }], { depth: 0, flat: true, place: (u, v, w) => P(u, v, w) })
    else brick.quad(P(0, 0), P(len, 0), P(len, WALL), P(0, WALL))
    for (const o of openings) {
      const ring = outline(o, SEG), into = o.door ? door : win
      fan(into, ring.map(([s, z]) => P(s, z, detail ? -back : 0.05)))
      if (!detail) continue
      for (let i = 0; i < ring.length; i++) { // the reveal
        const p = ring[i], q = ring[(i + 1) % ring.length]
        brick.quad(P(p[0], p[1]), P(q[0], q[1]), P(q[0], q[1], -back), P(p[0], p[1], -back))
      }
      const r = o.w / 2
      if (!o.door) slab(stone, P, o.c - r - 0.2, o.c + r + 0.2, o.sill - 0.18, o.sill, 0.1)
      else for (const k of [-1, 1]) slab(stone, P, o.c + k * (r + 0.17) - 0.17, o.c + k * (r + 0.17) + 0.17, 0, 1.2, 0.04) // granite jamb blocks
      if (o.door) win.quad(P(o.c - 0.04, 0.1, -back + 0.03), P(o.c + 0.04, 0.1, -back + 0.03), P(o.c + 0.04, o.apex - 0.1, -back + 0.03), P(o.c - 0.04, o.apex - 0.1, -back + 0.03))
    }
  }
  /** A thin block standing d out of a wall: front, top, underside and ends. */
  function slab(p: Part, P: (s: number, z: number, d?: number) => V3, s0: number, s1: number, z0: number, z1: number, d: number) {
    p.quad(P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d))
    p.quad(P(s0, z1, d), P(s1, z1, d), P(s1, z1), P(s0, z1))
    p.quad(P(s0, z0), P(s1, z0), P(s1, z0, d), P(s0, z0, d))
    p.quad(P(s0, z0), P(s0, z0, d), P(s0, z1, d), P(s0, z1))
    p.quad(P(s1, z0, d), P(s1, z0), P(s1, z1), P(s1, z1, d))
  }
  /** A garden wall, its arches open right through. */
  function open(a: XY, b: XY, openings: Opening[]) {
    const { len, P } = frame(a, b), rings = openings.map((o) => outline(o, SEG))
    const face = { ring: [[0, 0], [len, 0], [len, WALL], [0, WALL]] as Pt[], holes: rings }
    outlines(brick, [face], { depth: 0, flat: true, place: (u, v, w) => P(u, v, w) })
    outlines(brick, [{ ring: face.ring.map(([u, v]) => [-u, v] as Pt), holes: rings.map((r) => r.map(([u, v]) => [-u, v] as Pt)) }], { depth: 0, flat: true, place: (u, v, w) => P(-u, v, -T - w) })
    for (const ring of rings) for (let i = 0; i < ring.length; i++) {
      const p = ring[i], q = ring[(i + 1) % ring.length]
      brick.quad(P(p[0], p[1]), P(q[0], q[1]), P(q[0], q[1], -T), P(p[0], p[1], -T))
    }
    brick.quad(P(0, WALL, 0), P(len, WALL, 0), P(len, WALL, -T), P(0, WALL, -T))
    if (detail) for (const o of openings) if (o.sill > 0.95) slab(stone, P, o.c - o.w / 2 - 0.15, o.c + o.w / 2 + 0.15, o.sill - 0.18, o.sill, 0.1)
  }
  /** The iron tie-rod crosses between the bays, at both floors. */
  function crosses(a: XY, b: XY, at: number[]) {
    const { P } = frame(a, b)
    for (const s of at) for (const z of [4.25, 6.95]) for (const k of [-1, 1]) {
      const h = 0.3, w = 0.07
      door.quad(P(s - k * h - w, z - h, 0.06), P(s - k * h + w, z - h, 0.06), P(s + k * h + w, z + h, 0.06), P(s + k * h - w, z + h, 0.06))
    }
  }

  // ------------------------------------------------------------ the theatre ---
  const TH: XY[] = [[TX0, TY0], [TX1, TY0], [TX1, TY1], [TX0, TY1]]
  ;[SOUTH, EAST, NORTH, []].forEach((o, i) => filled(TH[i], TH[(i + 1) % 4], o))
  if (detail) {
    crosses(TH[0], TH[1], [1.1, 6.8, 12.5, 18.2, 23.9, 29.7])
    crosses(TH[1], TH[2], Array.from({ length: 14 }, (_, i) => 4 + 3.9 * i).filter((s) => EAST.every((o) => Math.abs(o.c - s) > 1.7)))
    crosses(TH[2], TH[3], Array.from({ length: 7 }, (_, i) => PITCH * (i + 1)))
  }
  // The glass-brick band, 0.2 m out over the wall tops, its soffit, and the dark roof edge out over that.
  {
    const ring = (o: number): XY[] => [[TX0 - o, TY0 - o], [TX1 + o, TY0 - o], [TX1 + o, TY1 + o], [TX0 - o, TY1 + o]]
    const at = (r: XY[], z: number) => r.map(([x, y]): V3 => [x, y, z])
    const top = WALL + BAND, eave = detail ? 0.5 : 0.2
    band.loft([at(ring(0), WALL), at(ring(0.2), WALL), at(ring(0.2), top)])
    if (detail) { // the steel channel the glass stands on
      door.loft([at(ring(0.2), WALL - 0.02), at(ring(0.26), WALL - 0.02), at(ring(0.26), WALL + 0.1), at(ring(0.2), WALL + 0.1)])
      door.loft([at(ring(0.2), top), at(ring(eave), top)])
    }
    door.loft([at(ring(eave), top), at(ring(eave), ROOF)])
    capPoly(roof, ring(eave), ROOF, true)
  }

  // ------------------------------------------------------------- the garden ---
  for (let i = 0; i < GARDEN.length - 1; i++) {
    const a = GARDEN[i], b = GARDEN[i + 1]
    open(a, b, shell(Math.hypot(b[0] - a[0], b[1] - a[1])))
  }

  // --------------------------------------------------------------- the sign ---
  // THEATER down a black pole, facing Water Street (south). Letter units: 1 = the letter's 0.51 m.
  {
    const H = 0.51, STEP = 0.586, X = TX1 + 0.3, Y = TY0 + 0.6, TOP = 7.6, W = 0.86
    const px = X + W * H + 0.02, r = 0.09
    const post: XY[] = [[px - r, Y + 0.03], [px + r, Y + 0.03], [px + r, Y + 0.21], [px - r, Y + 0.21]]
    sign.loft([post.map(([x, y]): V3 => [x, y, 0]), post.map(([x, y]): V3 => [x, y, TOP - 0.1])])
    capPoly(sign, post, TOP - 0.1, true)
    // Centre-lines, from the photo: a plain bold sans.
    const glyph: Record<string, (p: Pen) => void> = {
      T: (p) => p.moveTo([0, 0.9]).lineTo([W, 0.9]).moveTo([W / 2, 0.9]).lineTo([W / 2, 0]),
      H: (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([W - 0.1, 0]).lineTo([W - 0.1, 1]).moveTo([0.1, 0.5]).lineTo([W - 0.1, 0.5]),
      E: (p) => p.moveTo([W, 0.9]).lineTo([0.1, 0.9]).lineTo([0.1, 0.1]).lineTo([W, 0.1]).moveTo([0.1, 0.5]).lineTo([W - 0.1, 0.5]),
      A: (p) => p.moveTo([0.05, 0]).lineTo([W / 2, 0.93]).lineTo([W - 0.05, 0]).moveTo([0.2, 0.3]).lineTo([W - 0.2, 0.3]),
      R: (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.9]).lineTo([0.5, 0.9]).quadTo([W - 0.08, 0.9], [W - 0.08, 0.67], 3).quadTo([W - 0.08, 0.44], [0.5, 0.44], 3).lineTo([0.1, 0.44]).moveTo([0.5, 0.44]).lineTo([W - 0.05, 0]),
    }
    const tint = [tube.white, tube.yellow, tube.red, tube.blue, tube.white, tube.white, tube.red] // the main tube in each letter
    ;[...'THEATER'].forEach((ch, i) => {
      const pen = new Pen(), z = TOP - H - i * STEP
      glyph[ch](pen)
      const place = (u: number, v: number, w: number): V3 => [X + u * H, Y - w, z + v * H]
      if (!detail) { strokes(tube.white, pen.paths, { lines: [0.1, 0.9], width: 0.26, depth: 0.02, flat: true, place }); return }
      strokes(sign, pen.paths, { lines: [0.1, 0.9], width: 0.26, depth: 0.12, back: true, place: (u, v, w) => { const p = place(u, v, 0); return [p[0], p[1] + 0.1 - w, p[2]] } })
      strokes(tint[i], pen.paths, { lines: [0.1, 0.9], width: 0.08, depth: 0.05, flat: true, place })
    })
  }
  return { brick, band, roof, win, door, sign, stone, tube }
}

if (import.meta.main) for (const detail of [false, true]) {
  const m = build(detail)
  // The low model draws the pole with the doors' steel.
  if (!detail) { m.door.pos.push(...m.sign.pos); m.door.nrm.push(...m.sign.nrm); m.door.uv.push(...m.sign.uv) }
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.brick, material: finish('tobacco-brick', 0xb0664e) },
    { part: m.band, material: windowVariant(2, 0xa9bfb0) },
    { part: m.roof, material: finish('tobacco-roof', 0xc9c4ba) },
    { part: m.win, material: finish('tobacco-shutter', 0x5c6267) },
    { part: m.door, material: finish('tobacco-door', 0x4a4f57) },
    { part: m.tube.white, material: finish('neon-white', 0xe6e2d4) },
    ...(detail ? [
      { part: m.sign, material: finish('theater-sign', 0x4a4f50) },
      { part: m.stone, material: finish('tobacco-stone', 0x9c948a) },
      { part: m.tube.red, material: finish('neon-red', 0xd8545a) },
      { part: m.tube.blue, material: finish('neon-blue', 0x6f9ed6) },
      { part: m.tube.yellow, material: finish('neon-yellow', 0xe0c06a) },
    ] : []),
  ]
  await save('nyc-st-anns-warehouse', "St. Ann's Warehouse", detail, parts, { bearing: 1.5, elevation: 0, height: ROOF, osm: 'way/373709849' })
}
