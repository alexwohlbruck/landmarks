/**
 * Sprinkenhof, Hamburg (Hans and Oskar Gerson with Fritz Höger, 1927-1943):
 * original procedural geometry, CC0-1.0.
 * bun generators/hamburg-sprinkenhof.ts
 * Writes models/hamburg-sprinkenhof.glb (Low) and
 * models/hamburg-sprinkenhof.detail.glb (High: a window per bay and storey,
 * the east wing's round-headed top row, the gilt SPRINKENHOF lettering as
 * a row of gold blocks, the terrace railings on the south-west wing).
 * Polygon helpers come from hamburg-chilehaus.ts.
 *
 * Model frame: x east, y north, z up, metres, bearing 0. The plan is built
 * straight in the true-north frame from the OSM outlines. Origin = the area
 * centroid of the thirteen outlines, 10.0031730 E, 53.5488528 N.
 *
 * What makes it the Sprinkenhof, and how each is drawn
 * 1. The nine-storey central cube over the Springeltwiete: sheer brown
 *    clinker walls with a close grid of white windows, a pale green copper
 *    roof with stair and lift houses on it, a square courtyard.
 * 2. The two Springeltwiete passages through the cube's south and north
 *    wings, two storeys high, under flat canopies.
 * 3. The east wing (Innenbehörde): a long quarter-round sweep from
 *    Burchardstrasse into Johanniswall, a storey lower, under a dark flat
 *    roof, round-headed windows in its top row, a red stair house on top.
 * 4. The south-west wing on Burchardstrasse: a curved front with three
 *    setback storeys under rounded green copper eaves, a round stair tower
 *    where it meets the west block.
 * 5. The plain west block on Burchardplatz with the gilt name over its
 *    shops; the north wing on Altstaedter Strasse.
 * 6. Three courtyards: the west one under a glass roof, the middle one
 *    crossed by the street, the east one open.
 * Also: the cube's pale sawtooth frieze over the shops (detail; the doors
 * are glazed and share the window material to keep six materials). The
 * gilt lettering is detail only: at 200 px a 1 m band is under a pixel.
 * Left out: the diamond (Rauten) brick pattern and Kunstmann's terracotta
 * rosettes (too fine for either model; no textures), the sculptures.
 *
 * Sources
 * - OSM (c) OpenStreetMap contributors, ODbL: the outlines way/59496121,
 *   59496122, 59496125, 59496128, 59496129, 59496130, 59496133, 59496134,
 *   59496136, 59496138, 59496139, 59496141, 59496142: every plan line, the
 *   courtyards. The buildings north of Steinstrasse (way/59496120
 *   Bartholomay-Haus, 59496127, 59496132) are separate and not modelled.
 * - Hamburg LoD2-DE building model, Freie und Hansestadt Hamburg, LGV,
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0),
 *   https://api.hamburg.de/datasets/v1/lod2_hamburg: measuredHeight of the
 *   three parts, 35.09 m (central cube, DEHHALKAJ00011px), 32.75 m (west
 *   part, DEHHALKAJ000122h), 35.32 m (east wing, DEHHALKAJ0000zFv). Only
 *   those numbers are used, not the model's shape.
 * - LGV Hamburg true orthophoto 2024, 20 cm (DOP Zeitreihe belaubt),
 *   dl-de/by-2-0: plan, roof colours, the setback line on the cube, the
 *   glass roof, the round tower, the courtyard infill.
 * - Published (https://de.wikipedia.org/wiki/Sprinkenhof): nine storeys,
 *   1927-1943 in three phases, three courtyards, the Springeltwiete through
 *   the middle courtyard in two parallel lanes, the diamond clinker pattern,
 *   the round east corner of the Innenbehörde wing.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "2013-06-08 Highflyer HP L4745", Alchemist-hp, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Highflyer_HP_L4745.JPG
 *   "2013-06-08 Highflyer HP L4746", Alchemist-hp, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Highflyer_HP_L4746.JPG
 *   "2013-06-08 Projekt Heißluftballon - Highflyer DSCF0977", Martina Nolte, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_-_Highflyer_DSCF0977.jpg
 *   "20230317 Sprinkenhof 01", Flocci Nivis, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:20230317_Sprinkenhof_01.jpg
 *   "20230317 Sprinkenhof 04", Flocci Nivis, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:20230317_Sprinkenhof_04.jpg
 *   "Altstädter Straße", Bernhard Diener, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altst%C3%A4dter_Stra%C3%9Fe.jpg
 *   "Burchardstraße", Bernhard Diener, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Burchardstra%C3%9Fe.jpg
 *   "Chilehaus und Sprinkenhof (Hamburg-Altstadt).2.29133.29135.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Chilehaus_und_Sprinkenhof_(Hamburg-Altstadt).2.29133.29135.ajb.jpg
 *   "Hamburg, Kontorhausviertel, Sprinkenhof -- 2016 -- 3386", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Kontorhausviertel,_Sprinkenhof_--_2016_--_3386.jpg
 *   "Hamburg, am Johanniswall", Dguendel, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_am_Johanniswall.JPG
 *   "Hamburg.Sprinkenhof.Ecke.Johanniswall.wmt", Wolfgang Meinhart, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg.Sprinkenhof.Ecke.Johanniswall.wmt.jpg
 *   "Hamburg - Sprinkenhof (8)", Fred Romero from Paris, France, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Sprinkenhof_(8).jpg
 *   "Hamburg Sprinkenhof 14", J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Sprinkenhof_14.jpg
 *   "Hamburg Sprinkenhof west", Arnoldius, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Sprinkenhof_west.jpg
 *   "Johanniswall", Bernhard Diener, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Johanniswall.jpg
 *   "Phb dt 8256 Sprinkenhof", Dirtsc, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Phb_dt_8256_Sprinkenhof.jpg
 *   "Phb dt 8257 Sprinkenhof", Dirtsc, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Phb_dt_8257_Sprinkenhof.jpg
 * - No look-only sources were used.
 *
 * Measured / published / estimated
 * - Plan: OSM, checked against the 2024 orthophoto.
 * - Heights: central cube main cornice 31.6 m (ground storey 4.8 m and
 *   eight of 3.35 m, nine storeys as published), the roof houses to
 *   35.0 m (LoD2 35.09). The orthophoto's dark line round the cube's roof
 *   is read as a roofing strip, not a setback: the street photos show no
 *   setback storey. East wing 27.4 m: a ground storey and seven above on
 *   "Ecke Johanniswall", and on "Phb dt 8256" and "DSCF0977" its cornice
 *   is about 4 m (1.3 storeys) under the cube's, whose LoD2 top is 35.09 m.
 *   LoD2's 35.3 m for the east part therefore can't be its body: it is
 *   read as the stair and lift house on Johanniswall (modelled two storeys
 *   high, to 32.4 m) with the dishes and plant on it (not modelled). West block 28 m, from "Sprinkenhof west" (face 38 m wide in
 *   OSM, 0.70 as high). South-west wing: main cornice 23.6 m (ground storey
 *   and six on "20230317 Sprinkenhof 01"), three setbacks of 2.9 m to
 *   32.3 m (LoD2 32.75).
 * - Estimated: the setback depths (1.6 m a step on the south-west wing,
 *   from the orthophoto), the four roof houses on the cube (place and
 *   size from "Highflyer HP L4745"), the passages'
 *   place and size (8 m wide, 7.6 m high, at the courtyard's sides), the
 *   glass roof at 7 m, the courtyard infill, the round tower (4 m radius,
 *   to 33 m), the stair houses, the bays (2.1 to 2.65 m), the doors.
 * - Ground: the street is drawn level at y = 0.
 * - Invented or unseen: the courtyard fronts' window layout (seen only from
 *   above).
 * - Night: windows and shops lit; no floodlighting seen in photos.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, area, ccw, pointIn, clip, offset, untangle, cap, wall, along, panel, archPanel, rib, poly, bays } from './hamburg-chilehaus'

// ===== Plan (OSM, local metres) ==========================================
const OSM: Record<string, XY[]> = {
  '59496121': [[88.66, -13.71], [91.98, -10.25], [95.44, -6.38], [98.19, -2.39], [100.41, 1.94], [101.86, 7.02], [103.03, 12.55], [104.3, 21.33], [88.45, 23.6], [87.47, 15.87], [86.04, 8.78], [84.54, 5.27], [82.45, 1.94], [80.24, -0.31], [77.71, -2.33]],
  '59496122': [[10.41, 5.43], [8.77, 25.3], [-5.96, 24.21], [-4.17, 4.29]],
  '59496125': [[-42.85, 36.96], [-61.51, 35.99], [-58.51, -2.1], [-48.69, -1.24], [-40.6, 6.19], [-41.7, 21.58]],
  '59496128': [[16.53, -13.51], [12.25, -13.9], [-2.46, -15.58], [-0.99, -29.33], [-0.72, -31.67], [18.19, -29.82], [38.87, -27.88], [57.7, -25.68], [57.43, -23.17], [56.2, -12.43], [55.88, -9.52], [41.77, -11.15], [37.24, -11.57]],
  '59496129': [[54.37, 7.62], [52.84, 24.48], [52.37, 28.52], [37.8, 27.44], [39.89, 6.48]],
  '59496130': [[57.43, -23.17], [60.58, -23.0], [66.27, -22.36], [71.49, -21.8], [77.62, -20.05], [83.11, -17.66], [88.66, -13.71], [77.71, -2.33], [75.8, -3.62], [74.03, -4.57], [71.1, -5.65], [68.03, -6.27], [64.8, -6.68], [62.25, -6.9], [61.23, -7.56], [60.93, -8.5], [61.1, -11.97], [59.35, -12.16], [56.2, -12.43]],
  '59496133': [[55.88, -9.52], [54.37, 7.62], [39.89, 6.48], [41.77, -11.15]],
  '59496134': [[-53.82, -1.69], [-53.62, -3.86], [-52.7, -4.39], [-51.71, -4.97], [-50.51, -4.74], [-48.56, -7.87], [-41.74, -11.25], [-34.47, 2.75], [-40.6, 6.19], [-48.69, -1.24]],
  '59496136': [[-41.74, -11.25], [-29.67, -17.65], [-12.89, -26.94], [-10.16, -28.16], [-7.26, -28.93], [-4.05, -29.41], [-0.99, -29.33], [-2.46, -15.58], [-4.05, -15.4], [-5.56, -14.67], [-5.23, -13.86], [-5.37, -12.87], [-5.82, -12.22], [-6.85, -11.93], [-7.85, -12.25], [-11.3, -10.43], [-10.84, -9.53], [-22.3, -3.57], [-34.47, 2.75]],
  '59496138': [[-7.1, 39.6], [-5.96, 24.21], [8.77, 25.3], [13.02, 25.62], [33.24, 27.1], [37.8, 27.44], [52.37, 28.52], [51.23, 43.9], [31.63, 42.45], [11.17, 40.94]],
  '59496139': [[12.25, -13.9], [-2.46, -15.58], [-4.17, 4.29], [10.41, 5.43]],
  '59496141': [[51.23, 43.9], [65.2, 44.91], [79.22, 44.43], [92.62, 43.16], [103.33, 41.51], [102.97, 38.54], [107.08, 37.96], [106.47, 34.35], [104.3, 21.33], [88.45, 23.6], [79.29, 24.51], [70.57, 24.97], [52.84, 24.48], [52.37, 28.52]],
  '59496142': [[-7.1, 39.6], [-42.85, 36.96], [-41.7, 21.58], [-5.96, 24.21]],
}
/** The west courtyard, under its glass roof (the gap the outlines leave). */
const ATRIUM: XY[] = [[-41.7, 21.58], [-40.6, 6.19], [-34.47, 2.75], [-22.3, -3.57], [-10.84, -9.53], [-11.3, -10.43], [-7.85, -12.25], [-6.85, -11.93], [-5.82, -12.22], [-5.37, -12.87], [-5.23, -13.86], [-5.56, -14.67], [-4.05, -15.4], [-2.46, -15.58], [-4.17, 4.29], [-5.96, 24.21]]
const ATRIUM_ROOF = 7.0

// ===== Heights ============================================================
const BASE = 4.8                        // ground storey (shops)
const CUBE = 31.6, CUBE_TOP = 35.0      // central cube: cornice, roof houses
const EAST = 27.4                       // east wing
const WEST = 28.0                       // west block, north wing
const SW = [23.6, 26.5, 29.4, 32.3]     // south-west wing and its setbacks
const PASS = 7.6                        // Springeltwiete passages, clear height
const PASSAGES: [number, number][] = [[13, 21], [31, 39]]

type Kind = 'street' | 'court' | 'inner'
type Block = {
  ring: XY[]
  levels: number[]          // tier tops
  steps: number[]           // inset of each tier on street edges
  courtSteps?: number[]     // inset of each tier on courtyard edges
  from?: number             // underside (passages)
  roof: 'copper' | 'tar'
  bay: number
  storeys: number[]         // storey bottoms over BASE in the main tier, for the windows
  arched?: boolean          // round-headed top row
  base: 'shops' | 'tall'    // ground storey: shop windows, or two-storey shops (west block)
}

const storeys = (z0: number, z1: number, n: number) => Array.from({ length: n }, (_, i) => z0 + (z1 - z0) * i / n)

const blocks: Block[] = []
const cube = (r: XY[], from?: number): Block => ({ ring: ccw(r), levels: [CUBE], steps: [0], roof: 'copper', bay: 2.65, storeys: storeys(BASE, CUBE, 8), base: 'shops', from })
/** A cube wing cut across by the two passages. */
function passWing(r: XY[]) {
  const cuts = [-1e9, ...PASSAGES.flat(), 1e9]
  for (let i = 0; i + 1 < cuts.length; i++) {
    let p = clip(ccw(r), [cuts[i], 0], [1, 0])
    p = clip(p, [cuts[i + 1], 0], [-1, 0])
    if (p.length >= 3 && Math.abs(area(p)) > 1) blocks.push(cube(p, i % 2 === 1 ? PASS : undefined))
  }
}
passWing(OSM['59496128'])
passWing(OSM['59496138'])
for (const id of ['59496122', '59496139', '59496129', '59496133']) blocks.push(cube(OSM[id]))
for (const id of ['59496130', '59496121', '59496141']) blocks.push({ ring: ccw(OSM[id]), levels: [EAST], steps: [0], roof: 'tar', bay: 2.4, storeys: storeys(BASE, EAST, 7), arched: true, base: 'shops' })
for (const id of ['59496125', '59496142']) blocks.push({ ring: ccw(OSM[id]), levels: [WEST], steps: [0], roof: 'copper', bay: 2.1, storeys: storeys(7.0, WEST, 6), base: 'tall' })
for (const id of ['59496134', '59496136']) blocks.push({ ring: ccw(OSM[id]), levels: SW, steps: [0, 1.6, 3.2, 4.8], roof: 'copper', bay: 2.3, storeys: storeys(BASE, SW[0], 6), base: 'shops' })

// ===== Edge kinds =========================================================
/** The y where a vertical line at x meets a ring's south (s < 0) or north face. */
function faceY(r: XY[], x: number, s: number) {
  const ys: number[] = []
  r.forEach((a, i) => {
    const c = r[(i + 1) % r.length]
    if ((a[0] - x) * (c[0] - x) <= 0 && a[0] !== c[0]) ys.push(a[1] + (c[1] - a[1]) * (x - a[0]) / (c[0] - a[0]))
  })
  return s < 0 ? Math.min(...ys) : Math.max(...ys)
}
const top = (b: Block) => b.levels[b.levels.length - 1]
function classify(b: Block): { kind: Kind[]; nb: (Block | undefined)[] } {
  const r = b.ring, kind: Kind[] = [], nb: (Block | undefined)[] = []
  r.forEach((a, i) => {
    const c = r[(i + 1) % r.length], { L, o } = along(a, c)
    let inner = 0, court = 0, who: Block | undefined
    for (const f of [0.25, 0.5, 0.75]) {
      const p: XY = [a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f]
      const probe: XY = [p[0] + o[0] * 0.6, p[1] + o[1] * 0.6]
      const q = blocks.find((q) => q !== b && pointIn(probe, q.ring))
      if (q) { inner++; who = q; continue }
      for (let d = 1.5; d < 50; d += 1) {
        const x: XY = [p[0] + o[0] * d, p[1] + o[1] * d]
        if (blocks.some((q) => pointIn(x, q.ring))) { court++; break }
      }
    }
    // inner only where the neighbour covers the whole edge; a partly
    // covered edge keeps its wall (the hidden part stands inside the neighbour)
    kind.push(L < 1e-3 || inner === 3 ? 'inner' : court + inner >= 2 ? 'court' : 'street')
    nb.push(inner === 3 ? who : undefined)
  })
  return { kind, nb }
}
const edges = new Map(blocks.map((b) => [b, classify(b)]))

// ===== Build ==============================================================
function build(detail: boolean) {
  const brick = new Part(), win = new Part(), green = new Part(), roof = new Part(), gold = new Part(), frieze = new Part()
  const door = win // glazed doors, lit at night like the shops

  for (const b of blocks) {
    const { kind, nb } = edges.get(b)!
    const from = b.from ?? 0
    let ring = b.ring
    let kinds = kind
    let nbs = nb
    for (let k = 0; k < b.levels.length; k++) {
      const z0 = k === 0 ? from : b.levels[k - 1], z1 = b.levels[k]
      if (k > 0) {
        // step back on edges open to the air at this height
        const d = b.ring.map((_, i) => {
          if (kind[i] === 'inner' && nb[i] && top(nb[i]!) > z0 + 0.1) return 0
          return kind[i] === 'court' ? b.courtSteps?.[k] ?? b.steps[k] : b.steps[k]
        })
        const r2 = untangle(offset(b.ring, d), kind.map((_, i) => i))
        ring = r2; kinds = r2.tags!.map((i) => kind[i]); nbs = r2.tags!.map((i) => nb[i])
      }
      ring.forEach((a, i) => {
        const c = ring[(i + 1) % ring.length], n = nbs[i], kd = kinds[i]
        if (kd === 'inner' && n) {
          const nt = top(n)
          if (n.from && k === 0) wall(brick, a, c, 0, n.from)             // a passage's side
          if (nt < z1 - 0.05) wall(brick, a, c, Math.max(z0, nt), z1)     // over a lower neighbour
          if (nt < z1 - 0.05 && k === 0) windows(a, c, Math.max(z0, nt), z1, k, kd)
          // a stepped neighbour (the south-west wing) leaves this wall open
          // in the notches its setbacks cut at the ends of the shared edge
          if (n.levels.length > 1 && b.levels.length === 1 && nt > z1 - 0.05) wall(brick, a, c, Math.max(z0, n.levels[0]), z1)
          return
        }
        wall(brick, a, c, z0, z1)
        windows(a, c, z0, z1, k, kd)
        // copper eave on the south-west wing's steps
        if (b.levels.length > 2 && kd === 'street') eave(a, c, z1)
        else if (k === b.levels.length - 1) coping(a, c, z1)
      })
      cap(b.roof === 'copper' ? green : roof, ring, z1)
      if (k === 0 && from > 0) cap(brick, ring, from, false)
    }

    function windows(a: XY, c: XY, z0: number, z1: number, k: number, kd: Kind) {
      const { L } = along(a, c)
      if (L < 1.6) return
      // courtyards (seen only from above): two bays and two storeys to a panel
      const pair = !detail && kd === 'court' && L > 6
      const centres = bays(L, pair ? 2 * b.bay : b.bay, 0.5)
      const w = Math.min(pair ? 2 * b.bay - 1.6 : detail ? 1.3 : 1.5, L - 0.6)
      // the rows: main tier storeys, or one row a setback storey
      let rows: [number, number, boolean][] = []
      if (k === 0) {
        const s = b.storeys, h = s.length > 1 ? s[1] - s[0] : 3
        const fl = Math.max(z0, kd === 'court' && pointIn(probeOf(a, c), ATRIUM) ? ATRIUM_ROOF + 0.4 : 0)
        const st = s.map((z, i) => [z + 0.9, z + h - 0.6, !!b.arched && i === s.length - 1] as [number, number, boolean]).filter((q) => q[0] > fl)
        // street fronts: a near-square panel per bay and storey with brick
        // all round, as the real punched windows; courtyards grouped
        if (detail || kd === 'street') rows = st
        else for (let i = 0; i < st.length; i += 2) {
          const g = st.slice(i, i + 2)
          rows.push([g[0][0] + 0.1, g[g.length - 1][1], false])
        }
      } else rows = [[z0 + 0.7, z1 - 0.7, false]]
      for (const s of centres) for (const [r0, r1, arch] of rows) {
        if (r1 > z1 || r0 < z0) continue
        if (arch && detail) archPanel(win, a, c, s, w, r0, r1 - w / 2)
        else panel(win, a, c, s - w / 2, s + w / 2, r0, r1)
      }
      if (k !== 0 || z0 > 0.1) return
      // ground storey
      if (kd !== 'street') return
      const shopTop = b.base === 'tall' ? 6.4 : BASE - 0.8
      const sc = bays(L, detail ? 5.2 : 10.4, 0.8)
      const sw = (detail ? 3.8 : 9.0)
      for (const s of sc) panel(win, a, c, s - Math.min(sw, L - 1) / 2, s + Math.min(sw, L - 1) / 2, 0.4, shopTop)
      // the cube's pale sawtooth frieze over the shops (detail)
      if (detail && b.levels[0] === CUBE) {
        const { P, N } = along(a, c), z = BASE - 0.4, tw = 1.2
        poly(frieze, [P(0, z, 0.06), P(L, z, 0.06), P(L, z + 0.22, 0.06), P(0, z + 0.22, 0.06)], N)
        for (let t = 0; t + tw <= L; t += tw) poly(frieze, [P(t, z + 0.22, 0.06), P(t + tw, z + 0.22, 0.06), P(t + tw / 2, z + 0.95, 0.06)], N)
      }
    }
    function probeOf(a: XY, c: XY): XY {
      const { o } = along(a, c)
      return [(a[0] + c[0]) / 2 + o[0] * 3, (a[1] + c[1]) / 2 + o[1] * 3]
    }
    /** The roof's edge: a pale copper coping, or the east wing's dark roof lip. */
    function coping(a: XY, c: XY, z: number) {
      const { L, P, N } = along(a, c)
      if (L < 0.3) return
      if (b.roof === 'copper') poly(green, [P(0, z - 0.45, 0.02), P(L, z - 0.45, 0.02), P(L, z + 0.25, 0.25), P(0, z + 0.25, 0.25)], [N[0], N[1], 0.3])
      else poly(roof, [P(0, z, 0), P(L, z, 0), P(L, z + 1.0, -1.4), P(0, z + 1.0, -1.4)], [N[0], N[1], 1.4])
    }
    function eave(a: XY, c: XY, z: number) {
      const { L, P, N } = along(a, c)
      if (L < 0.3) return
      // a rounded copper edge: a slanted face out and up
      poly(green, [P(0, z - 0.5, 0), P(L, z - 0.5, 0), P(L, z + 0.15, 0.55), P(0, z + 0.15, 0.55)], [N[0], N[1], 0.6])
      // its top, back over the terrace, so the edge is closed from above
      poly(green, [P(0, z + 0.15, -0.3), P(L, z + 0.15, -0.3), P(L, z + 0.15, 0.55), P(0, z + 0.15, 0.55)], [0, 0, 1])
      if (detail) {
        // the terrace railing: a rail on posts, a little back from the edge
        rib(green, a, c, 0, L, z + 1.0, z + 1.12, -0.55, -0.45)
        for (const m of bays(L, 2.4, 0.3)) rib(green, a, c, m - 0.05, m + 0.05, z + 0.15, z + 1.0, -0.55, -0.45, false)
      }
    }
  }

  // ----- glass roof over the west courtyard
  cap(win, ATRIUM, ATRIUM_ROOF)

  // ----- the middle courtyard's low infill at its north end
  box(roof, brick, [[15, 14], [31, 14.5], [31, 24], [15, 23.5]], 0, 4.5)

  // ----- round stair tower where the west block meets the south-west wing
  {
    const n = detail ? 20 : 12, R = 4.0, cx = -45.0, cy = 3.0, z1 = 33.0
    const pts: XY[] = Array.from({ length: n }, (_, i) => [cx + R * Math.cos(2 * Math.PI * i / n), cy + R * Math.sin(2 * Math.PI * i / n)])
    pts.forEach((a, i) => wall(brick, a, pts[(i + 1) % n], WEST - 0.5, z1))
    cap(green, pts, z1)
  }

  // ----- stair and lift houses on the cube, at the courtyard's corners
  for (const [x, y] of [[6, -19], [46, -18], [4, 33], [45, 35]] as XY[])
    box(green, brick, [[x - 4, y - 2.5], [x + 4, y - 2.5], [x + 4, y + 2.5], [x - 4, y + 2.5]], CUBE, CUBE_TOP)

  // ----- stair houses: the red one on the east wing, one on the north
  box(roof, brick, [[61, -19.5], [69, -19], [69, -12], [61, -12.5]], EAST, EAST + 3.4)
  // the stair and lift house on Johanniswall, two storeys over the roof:
  // with its dishes and plant it is the east part's highest point (LoD2 35.3)
  box(roof, brick, [[90, 35], [100, 34.5], [100.5, 40.5], [90.5, 41]], EAST, EAST + 5.0)

  // ----- passage canopies: flat slabs over the openings
  for (const [x0, x1] of PASSAGES) {
    for (const [id, s] of [['59496128', -1], ['59496138', 1]] as [string, number][]) {
      let y0 = faceY(OSM[id], x0 - 0.6, s), y1 = faceY(OSM[id], x1 + 0.6, s)
      // where the front bends between the ends, set the slab out to clear it
      let pen = 0
      for (let x = x0 - 0.6; x <= x1 + 0.6; x += 0.1) pen = Math.max(pen, s * (faceY(OSM[id], x, s) - (y0 + (y1 - y0) * (x - x0 + 0.6) / (x1 - x0 + 1.2))))
      y0 += s * pen; y1 += s * pen
      const q: V3[] = [[x0 - 0.6, y0, 0], [x1 + 0.6, y1, 0], [x1 + 0.6, y1 + s * 2.4, 0], [x0 - 0.6, y0 + s * 2.4, 0]]
      const at = (z: number) => q.map((v) => [v[0], v[1], z] as V3)
      poly(roof, at(PASS + 0.35), [0, 0, 1])
      poly(roof, at(PASS), [0, 0, -1])
      poly(roof, [[x1 + 0.6, y1 + s * 2.4, PASS], [x0 - 0.6, y0 + s * 2.4, PASS], [x0 - 0.6, y0 + s * 2.4, PASS + 0.35], [x1 + 0.6, y1 + s * 2.4, PASS + 0.35]], [0, s, 0])
    }
  }
  // doors: Johanniswall (three arches, Innenbehörde), Altstaedter Strasse 6, Burchardstrasse 8 and 14
  const doors: [XY, XY, number, number, number][] = [
    [[104.3, 21.33], [106.47, 34.35], 3.0, 2.4, 3],
    [[104.3, 21.33], [106.47, 34.35], 6.5, 2.4, 3],
    [[104.3, 21.33], [106.47, 34.35], 10.0, 2.4, 3],
    [[31.63, 42.45], [11.17, 40.94], 10.2, 2.4, 3.2],
    [[-0.72, -31.67], [18.19, -29.82], 5.0, 2.2, 3.2],
    [[38.87, -27.88], [57.7, -25.68], 8.0, 2.2, 3.2],
  ]
  for (const [a, c, s, w, h] of doors) {
    if (detail) archPanel(door, a, c, s, w, 0, h - w / 2, 0.07)
    else panel(door, a, c, s - w / 2, s + w / 2, 0, h, 0.07)
  }

  // ----- the gilt name: west block over the shops, the cube over the
  // south passage, the east corner (detail only)
  if (detail) {
    const name: [XY, XY, number, number][] = [
      [[-61.51, 35.99], [-58.51, -2.1], 19.1, 8.0],
      [[-0.72, -31.67], [18.19, -29.82], 17.0, 6.0],
      [[98.19, -2.39], [100.41, 1.94], 2.4, 13.9],
    ]
    for (const [a, c, s, z] of name) {
      const { L } = along(a, c)
      const n = 11, sp = Math.min(1.5, (L - 1) / n)
      for (let i = 0; i < n; i++) {
        const m = s + (i - (n - 1) / 2) * sp
        if (m < 0.4 || m > L - 0.4) continue
        rib(gold, a, c, m - 0.32, m + 0.32, z, z + 0.95, 0, 0.12)
      }
    }
  }

  return { brick, win, green, roof, gold, frieze }

  function box(topPart: Part, side: Part, r: XY[], z0: number, z1: number) {
    const rr = ccw(r)
    rr.forEach((a, i) => wall(side, a, rr[(i + 1) % rr.length], z0, z1))
    cap(topPart, rr, z1)
  }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: { part: Part; material: MaterialSpec }[] = [
      { part: m.brick, material: finish('sprinkenhof-clinker', 0x624c42, 0.9) },
      { part: m.win, material: { ...PALETTE.window, color: 0xbcbfbb } },
      { part: m.green, material: finish('sprinkenhof-copper', 0x93a39d) },
      { part: m.roof, material: { ...PALETTE.roof, color: 0x77736f } },
      { part: m.frieze, material: finish('sprinkenhof-frieze', 0xc9c2b4) },
      { part: m.gold, material: finish('sprinkenhof-gilt', 0xc9a447, 0.4) },
    ].filter((p) => p.part.triangles > 0)
    const name = detail ? 'hamburg-sprinkenhof.detail' : 'hamburg-sprinkenhof'
    const glb = writeGlb('hamburg-sprinkenhof', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((s, p) => s + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  }
}
