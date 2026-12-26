/**
 * Ally Charlotte Center (601 S Tryon St, 2021, Crescent Communities;
 * Gensler), Charlotte — original procedural geometry, CC0-1.0.
 * bun generators/clt-ally-center.ts writes models/clt-ally-center.glb (low) and
 * .detail.glb (detail) from one builder.
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor (the
 * centroid of the OSM outline way/1046738978) on the lowest ground. Placed at
 * bearing 49.2, square to Uptown's grid: -x faces South Tryon Street
 * (north-west), +y faces Stonewall Street (north-east).
 *
 * Identity, in order:
 *  - a plain 26-storey slab, long side on Tryon, under a white screen crown
 *    carrying the magenta "ally" sign near the south-west end of its Tryon and
 *    back faces, the whole screen glowing at night;
 *  - its two facets: most of the tower is a grey aluminium grid, one cell to
 *    two storeys with a thin spandrel between, while the north corner (Tryon
 *    and Stonewall) is a sheer flush glass block, banded at every storey,
 *    standing a little proud of the grid;
 *  - the tall glazed lobby on Tryon and the low brick retail podium at each
 *    end.
 *
 * Evidence:
 *  - OSM: outline way/1046738978 (tagged 130 m, 26 levels, Q48840112),
 *    parts way/1351695576 (the tower, 110 m: a 40 x 75 m rectangle),
 *    way/1351695577 and way/1351695578 (7 m retail at the north-east and
 *    south-west ends), way/1351695582-585 (rooftop plant, 117-123 m, inside
 *    the screen). Plan measured from these.
 *  - Published: 378 ft / 115.2 m, 26 floors, completed 2021 (CTBUH, via
 *    Wikipedia "Ally Charlotte Center" and "List of tallest buildings in
 *    Charlotte"). The 115.2 m is taken as the screen's top; OSM's 130 m on the
 *    outline matches no photo and is not used.
 *  - Lidar: USGS_LPC_NC_Phase4_Mecklenburg_2016 (flown 2016-17) predates the
 *    tower (the site was a surface lot); not used for heights.
 *  - Photos (Wikimedia Commons, daylight):
 *    "Ally Charlotte Center.jpg" (Jt12081988, CC BY-SA 4.0, elevated, from
 *    across Tryon: the grid, the flush corner block, the screen and sign,
 *    https://commons.wikimedia.org/wiki/File:Ally_Charlotte_Center.jpg);
 *    "Ally Charlotte Center S Tryon St.jpg" (City Dweller 2, CC BY-SA 4.0,
 *    the Tryon face and lobby,
 *    https://commons.wikimedia.org/wiki/File:Ally_Charlotte_Center_S_Tryon_St.jpg);
 *    "Ally Center Charlotte May 2022.jpg" (City Dweller 2, CC BY-SA 4.0, from
 *    Tryon to the north-east,
 *    https://commons.wikimedia.org/wiki/File:Ally_Center_Charlotte_May_2022.jpg);
 *    "Ally building 2019.jpg" (Cmett003, CC BY-SA 4.0, under construction:
 *    the two facets meeting,
 *    https://commons.wikimedia.org/wiki/File:Ally_building_2019.jpg);
 *    "Ally Charlotte Center Restaurants Along South Tryon Late March 2024.jpg"
 *    and "Ally Charlotte Center Dos Caminos Late March 2024.jpg" (City
 *    Dweller 2, CC BY-SA 4.0, the brick podium,
 *    https://commons.wikimedia.org/wiki/File:Ally_Charlotte_Center_Restaurants_Along_South_Tryon_Late_March_2024.jpg,
 *    https://commons.wikimedia.org/wiki/File:Ally_Charlotte_Center_Dos_Caminos_Late_March_2024.jpg).
 *    Mapillary was searched; its nearby images show only the street.
 *    No commercial imagery. No look-only sources were used.
 *
 *  - Photo, night: "Legacy Union November 2022.jpg" (City Dweller 2, CC BY-SA
 *    4.0, https://commons.wikimedia.org/wiki/File:Legacy_Union_November_2022.jpg):
 *    the tower at the left edge, its screen lit pale violet-white all along,
 *    the joints between the panels dark.
 *  - The screen: backlit opal polycarbonate, 25 ft high, with "the large Ally
 *    logo on the Northwest and Southeast elevations" (Building Enclosure,
 *    https://www.buildingenclosureonline.com/articles/90380-center-caps-tower-with-custom-engineered-polycarbonate-system;
 *    facts only).
 *  - Look-only: EXTECH's press photos on that article's agency page
 *    (https://www.heatherwestpr.com/clients/client-news/ally-charlotte-center,
 *    all rights reserved): they show the back face's sign, also at its
 *    south-west end.
 *
 * THE SIGN. STYLE.md letters only famous signs; this one is lettered as part of
 * the 2026 sign sweep the owner asked for (a building's own crown logo). It is
 * traced from Jt12081988's photo, where it is lit, with the horizontals
 * squared up: a round one-storey "a" whose bowl stays open at the foot, two
 * plain l's, and a straight-tailed y. City Dweller 2's Tryon photo shows the
 * same letters unlit, dark plum. Scaled to the 25 ft screen and the 9.6 m bay
 * the real word is 11 m long and 6.8 m high; the approved crown here is only
 * 6.2 m high, so it is drawn at 0.88 of that. `neon-ally-magenta` is its lit
 * colour; the screen is `neon-ally-screen`. The back face's sign has the same
 * letters: that it is there is published, but its place along the face rests
 * on the look-only photo.
 *
 * Counted on the Tryon and Stonewall photos: twelve two-storey rows; on Tryon
 * five bays and a half, on Stonewall two and a half, ending on half bays at the
 * open corners, so a bay is 9.6 m; three lobby bays next to the flush block.
 *
 * Estimated: the roof at 109 m and the screen 109-115.2 m; the lobby 13 m
 * (three storeys); the flush block's extent (22 m along Tryon, 16 m along
 * Stonewall) and its 0.8 m projection, read off the photos; the podium's
 * brick, a buff between the red and the tan brick the photos show.
 *
 * Doubts: no open photo shows the south-east (back) and south-west faces, which
 * are drawn as the same grid. The real screen stops half a bay short of the
 * south and east corners and is about 1.4 m taller; the approved crown is
 * kept. OSM's 123 m plant box is not drawn, as nothing shows above the screen.
 * Left out: mullions, the shops' signs, the plaza and the JW Marriott next door.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { cap, inset, onWall, panel, rect, triangulate, walls, type XY } from './chi-aon-center'
import { save } from './avl-city-hall'
import { Pen, strokes } from './lettering'

const BEARING = 49.2
const ANCHOR: [number, number] = [35.2227002, -80.8488837]

// Plan (OSM way/1351695576): x -20.9..19.1, y -33.6..41.3.
const X0 = -20.9, X1 = 19.1, Y0 = -33.6, Y1 = 41.3
/** The grid faces sit this far behind the flush corner block. */
const STEP = 0.8
/** The flush block: the north corner, 22 m along Tryon and 16 m along Stonewall. */
const FX = X0 + 16, FY = Y1 - 22
const LOBBY = 13, ROOF = 109, TOP = 115.2, CELL = 8
/** The grid's bay; it ends on half a bay at the open corners. */
const BAY = 9.6
/** How deep the glass sits in the grid (detail model). */
const REVEAL = 0.55

/** The y of the "ally" wordmark; the a and the two l's are strokes. Units: 49 to the real sign's metre, baseline 0. */
const Y: XY[] = [[400, -60], [462, -60], [540, 196], [482, 196], [451, 99], [416, 196], [360, 196], [424, 15]]
const LOGO = 0.88 / 49

function build(detail: boolean) {
  // Roofs share the frame's grey, which keeps the model to six materials.
  const frame = new Part(), glass = new Part(), sheer = new Part(), screen = new Part(), brick = new Part(), sign = new Part()

  /** A solid strip on wall a→b, from `o0` to `o1` outside it, open at the back. */
  const bar = (p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, o0: number, o1: number) => {
    const { P } = onWall(a, b)
    p.quad(P(s0, z0, o1), P(s1, z0, o1), P(s1, z1, o1), P(s0, z1, o1))
    p.quad(P(s0, z1, o1), P(s1, z1, o1), P(s1, z1, o0), P(s0, z1, o0))
    p.quad(P(s0, z0, o0), P(s1, z0, o0), P(s1, z0, o1), P(s0, z0, o1))
    p.quad(P(s0, z0, o0), P(s0, z0, o1), P(s0, z1, o1), P(s0, z1, o0))
    p.quad(P(s1, z0, o1), P(s1, z0, o0), P(s1, z1, o0), P(s1, z1, o1))
  }

  // --- The grid tower: aluminium frame, two storeys to a cell.
  const G: XY[] = rect(X0 + STEP, Y0, X1, Y1 - STEP)
  if (detail) walls(glass, inset(G, REVEAL), 0, ROOF)
  else walls(frame, G, 0, ROOF)
  cap(frame, G, ROOF)
  /** One face of the grid between s0 and s1: piers at `piers`, glass between, the lobby's tall bays at `tall`. */
  const face = (a: XY, b: XY, s0: number, s1: number, piers: number[], tall: number[] = []) => {
    const w = 0.55
    // A bay runs between piers; at an open corner it runs to the end of the wall.
    const ends = [s0, ...piers.filter(p => p > s0 + 1 && p < s1 - 1), s1]
    const isPier = (s: number) => piers.some(p => Math.abs(p - s) < 0.01)
    const levels = [LOBBY]
    for (let z = LOBBY + CELL; z <= ROOF + 0.1; z += CELL) levels.push(z)
    for (let i = 0; i < ends.length - 1; i++) {
      const p = ends[i] + (isPier(ends[i]) ? w : detail ? 0 : 0.35), q = ends[i + 1] - (isPier(ends[i + 1]) ? w : detail ? 0 : 0.35)
      const lobby = tall.includes(i)
      if (!detail) {
        panel(glass, a, b, p, q, 0.6, LOBBY - 0.5)
        for (const z of levels.slice(0, -1)) panel(glass, a, b, p, q, z + 0.5, z + CELL - 0.5)
        continue
      }
      // the pale spandrel at the middle floor of each cell
      for (const z of levels.slice(0, -1)) panel(frame, a, b, p, q, z + CELL / 2 - 0.45, z + CELL / 2 + 0.45, 0.08 - REVEAL)
      if (!lobby) for (const z of [4.6, 8.8]) panel(frame, a, b, p, q, z - 0.45, z + 0.45, 0.08 - REVEAL)
    }
    if (!detail) return
    for (const p of piers) bar(frame, a, b, Math.max(s0, p - w), Math.min(s1, p + w), 0, ROOF, -REVEAL, 0)
    for (const z of levels) bar(frame, a, b, s0, s1, z === ROOF ? ROOF - 0.9 : z - 0.6, z === ROOF ? ROOF : z + 0.6, -REVEAL, 0.02)
  }
  {
    const [sw, se, ne, nw] = G
    const L = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])
    const run = (from: number, n: number, pitch: number) => Array.from({ length: n }, (_, i) => from + i * pitch)
    // Tryon (-x), from the flush block south-west: five bays and a half, the first three the lobby.
    const tryon = L(nw, sw), flushT = Y1 - STEP - FY
    face(nw, sw, flushT, tryon, run(flushT + 0.55, 6, BAY), [0, 1, 2])
    // South-west end: half a bay, three bays, half a bay. The south-east (back) face the same with seven.
    const end = L(sw, se), back = L(se, ne)
    face(sw, se, 0, end, run((end - 3 * BAY) / 2, 4, BAY))
    face(se, ne, 0, back, run(4.8, 8, (back - 9.6) / 7))
    // Stonewall (+y), from the open east corner: half a bay and two bays to the flush block.
    const stone = L(ne, nw), flushS = FX - (X0 + STEP), s1 = stone - flushS
    face(ne, nw, 0, s1, run(s1 - 0.55 - 2 * BAY, 3, BAY))
  }

  // --- The flush corner block: sheer glass, a pale spandrel at every floor.
  {
    const F: XY[] = rect(X0, FY, FX, Y1)
    walls(sheer, F, 0, ROOF)
    cap(frame, F, ROOF)
    for (const i of [2, 3]) {
      const a = F[i], b = F[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const band = (z0: number, z1: number) => panel(frame, a, b, 0, L, z0, z1, 0.05)
      for (let z = LOBBY - CELL; z < ROOF - 1; z += CELL / 2) band(z - 0.6, z + 0.6)
      band(ROOF - 0.7, ROOF)
      // the block's returns, where it stands proud of the grid
      panel(frame, a, b, i === 2 ? 0 : L - 0.35, i === 2 ? 0.35 : L, 0, ROOF, 0.06)
    }
  }

  // --- The screen crown: opal panels, lit from behind all round, flush with the grid's faces.
  const S: XY[] = rect(X0 + STEP, Y0, X1, Y1 - STEP)
  {
    walls(screen, S, ROOF, TOP - 0.4)
    const T: XY[] = rect(X0 + STEP + 0.3, Y0 + 0.3, X1 - 0.3, Y1 - STEP - 0.3)
    walls(screen, S, TOP - 0.4, TOP, T)
    // a shallow well inside, so it reads as a screen, not a solid box
    const I: XY[] = rect(X0 + STEP + 0.7, Y0 + 0.7, X1 - 0.7, Y1 - STEP - 0.7)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      frame.quad([T[i][0], T[i][1], TOP], [T[j][0], T[j][1], TOP], [I[j][0], I[j][1], TOP], [I[i][0], I[i][1], TOP])
    }
    walls(frame, [...I].reverse(), TOP - 2.5, TOP)
    cap(frame, I, TOP - 2.5)
    // the joints between its panels, one to a bay
    if (detail) for (let i = 0; i < 4; i++) {
      const a = S[i], b = S[(i + 1) % 4], { L } = onWall(a, b), n = Math.round(L / BAY)
      for (let k = 1; k < n; k++) panel(frame, a, b, (k * L) / n - 0.07, (k * L) / n + 0.07, ROOF, TOP - 0.4, 0.04)
    }
  }

  // --- The "ally" wordmark near the south-west end of the Tryon and the back faces.
  {
    const width = 540 * LOGO, base = ROOF + 0.12 + 60 * LOGO, end = Y0 + 4.8
    const n = detail ? 22 : 12
    const word = new Pen()
    // a: a round bowl left open at its foot, running over the top and down into the stem
    const c: XY = [96, 98], r = 67, from = (-80 * Math.PI) / 180
    word.moveTo([c[0] + r * Math.cos(from), c[1] + r * Math.sin(from)]).arc(c, -(280 * Math.PI) / 180, n).lineTo([c[0] + r, 0])
    word.moveTo([233, 0]).lineTo([233, 268])
    word.moveTo([315, 0]).lineTo([315, 268])
    const faces: ((u: number, v: number, w: number) => V3)[] = [
      (u, v, w) => [S[0][0] - w, end + width - u * LOGO, base + v * LOGO], // Tryon: the reader's right is south-west
      (u, v, w) => [S[1][0] + w, end + u * LOGO, base + v * LOGO], // the back: the reader's right is north-east
    ]
    const depth = 0.7
    for (const place of faces) {
      strokes(sign, word.paths, { width: 57, depth, place })
      for (const [i, j, k] of triangulate(Y)) sign.tri(place(...Y[i], depth), place(...Y[j], depth), place(...Y[k], depth))
      Y.forEach((a, i) => { const b = Y[(i + 1) % Y.length]; sign.quad(place(...a, 0), place(...b, 0), place(...b, depth), place(...a, depth)) })
    }
  }

  // --- Podium: buff brick retail at both ends, 7 m (OSM).
  {
    const NE: XY[] = [[-23.4, 41.3 - STEP], [19.1, 41.3 - STEP], [19.1, 43.7], [-23.3, 43.8]]
    const SW: XY[] = [[-17.3, -39.5], [-13.2, -39.5], [-13.3, -43.1], [7.3, -43.1], [7.3, -46.5], [24.9, -46.5], [24.9, -29.0], [19.1, -29.0], [19.1, -33.6], [-17.3, -33.6]]
    for (const P of [NE, SW]) {
      walls(brick, P, 0, 7)
      cap(frame, P, 7)
      for (let i = 0; i < P.length; i++) {
        const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (L < 8) continue
        const n = Math.round(L / 5.5), w = (L - (n + 1) * 1.2) / n
        for (let k = 0; k < n; k++) {
          const s = 1.2 + k * (w + 1.2)
          if (!detail) { panel(glass, a, b, s, s + w, 0.6, 5.0); continue }
          panel(glass, a, b, s, s + w, 0.3, 3.7)
          panel(glass, a, b, s, s + w, 4.5, 6.1)
        }
        // the flat canopy over the shopfronts
        if (detail && i !== (P === NE ? 0 : 8)) bar(frame, a, b, 0.6, L - 0.6, 3.9, 4.2, 0, 1.2)
      }
    }
  }
  // the entrance canopy, in the lobby's middle bay
  if (detail) {
    const [sw, , , nw] = G, s = Y1 - STEP - FY + 0.55 + BAY
    bar(frame, nw, sw, s + 0.8, s + BAY - 0.8, 4.4, 4.8, -REVEAL, 2.4)
  }

  return [
    { part: frame, material: finish('ally-aluminium', 0xc9cdcf) },
    { part: glass, material: { ...PALETTE.window, color: 0x6f8f98 } },
    { part: sheer, material: windowVariant(2, 0x86a9b8) },
    { part: screen, material: finish('neon-ally-screen', 0xe5e2ed) },
    { part: brick, material: finish('ally-brick', 0xc29a7c) },
    { part: sign, material: finish('neon-ally-magenta', 0xd548ca, 0.6) },
  ]
}

if (import.meta.main) for (const detail of [false, true]) await save('clt-ally-center', 'Ally Charlotte Center', ANCHOR, BEARING, build(detail), detail)
