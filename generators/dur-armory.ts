/**
 * Durham Armory (National Guard Armory, later Central Civic Center), 212
 * Foster Street, Durham, North Carolina. Atwood and Weeks, 1935-1937.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-armory.ts
 *
 * Writes the low model and the detail model. x runs east, y north, turned to
 * the bearing of 1.2, from the mean of the outline of OSM way/32118740.
 * Heights below are above the kerb datum of the camera fit; LIFT puts the
 * lowest pavement (-0.5, Morgan Street) 0.3 m above the model's base, as the
 * map sinks a model by that much. The street climbs about 1.9 m to the south
 * end, in the photos and in the Mapterhorn z13 terrain alike.
 *
 * MEASURED (no lidar covers Durham): one camera fit of three photos (a1, a2,
 *   a4 below) to the outline and the aerials, 3 px rms: eaves 8.1, tower
 *   parapets 10.9, gable 12.0, chimney 16.7, roof deck 14.3, all +/- 0.3 m.
 *   Second source: the brick courses come out at 0.069 to 0.073 m, against
 *   0.068 for American brick with its joint, so heights are at most 5 per cent
 *   too large. Windows, doors, corbels and signs were read off the photos
 *   rectified with that fit, +/- 0.1 m.
 * PLAN: OSM outline; towers 5.15 m square, standing 0.35 m out of the walls;
 *   the roof's flat deck, the plant well and the shed from NC OneMap aerials.
 * ESTIMATED: the shed's height (4.4 m, from its shadow in the 2012-2015
 *   aerial); the plant in the well and the floor under it.
 * INFERRED, no photo: the east side. It repeats the upper windows, which the
 *   register gives for the whole building, and is plain below them. Plain
 *   too: the middle of the south wall behind a tree, and the shed's walls.
 * LEFT OUT: the junipers and urns along Foster Street, wires, and the small
 *   city logo on the blade sign.
 *
 * TERRAIN: the z13 grid has Morgan Street rise 1 m to the east where a2
 *   shows it level, so it hides the lowest steps of the north-east stoop.
 *
 * SIGNS: CENTRAL CIVIC CENTER over the door and ARMORY down the blade sign,
 *   traced from a4, only in the detail model: neither can be read from afar.
 *   This goes beyond STYLE.md "Famous signs"; the user asked for lettering.
 * NIGHT: no night photo. Windows glow, and the two lanterns by the door.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   a0 2008-07-14_Durham_Armory.jpg, Ildar Sagdejev, CC BY-SA 4.0
 *   Durham_Armory,_Durham,_NC_(<n>).jpg, all Warren LeMay, CC0, 2019:
 *   a1 49161308666, a2 49161309196, a3 49161309781, a4 49161310081,
 *   a5 49161544367, a6 49161545647
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * PUBLISHED: Downtown Durham Historic District, additional documentation
 *   (2012), https://files.nc.gov/ncdcr/nr/DH1692ad.pdf (architect, dates,
 *   materials, openings); Open Durham.
 */
import { bars, block, box, emit, pane, poly, reveal, sheet, Sunk, surround, undersides, Wall, type Open, type P2 } from './dur-duke-memorial-church'
import { Pen, strokes, type Pt } from './lettering'
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const LIFT = 0.8, FOOT = -LIFT
const XW = -20.9, XE = 4.5, YN = 23.4, YS = -23.9
/** How far the towers stand out of the walls, and their parapets beyond. */
const OUT = 0.35, LIP = 0.31, TW = 5.15
const EAVE = 8.08, DECK = 14.28, RUN = 9.52, SLOPE = (DECK - EAVE) / (RUN + 0.3)
/** The south towers' north faces, and the gabled wing's north edge. */
const YT = -9.28, YG = -14.45
/** The outline's centroid, where the model's origin goes. */
const ANCHOR: P2 = [-7.3, -0.4]

/** The capitals the two signs need, one unit high: [paths, width]. */
const GLYPH: Record<string, [Pt[][], number]> = {
  A: [[[[0, 0], [0.36, 1], [0.72, 0]], [[0.13, 0.35], [0.59, 0.35]]], 0.72],
  C: [new Pen().moveTo([0.7, 0.82]).cubicTo([0.5, 1.07], [0, 1.1], [0, 0.5], 5).cubicTo([0, -0.1], [0.5, -0.07], [0.7, 0.18], 5).paths, 0.7],
  E: [[[[0.52, 1], [0, 1], [0, 0], [0.52, 0]], [[0, 0.52], [0.46, 0.52]]], 0.52],
  I: [[[[0, 0], [0, 1]]], 0],
  L: [[[[0, 1], [0, 0], [0.5, 0]]], 0.5],
  M: [[[[0, 0], [0.06, 1], [0.42, 0.25], [0.78, 1], [0.84, 0]]], 0.84],
  N: [[[[0, 0], [0, 1], [0.64, 0], [0.64, 1]]], 0.64],
  O: [new Pen().circle([0.42, 0.5], 0.42, 0.5, 12).paths, 0.84],
  R: [[[[0, 0], [0, 1], [0.36, 1], [0.54, 0.88], [0.54, 0.64], [0.36, 0.5], [0, 0.5]], [[0.3, 0.5], [0.58, 0]]], 0.58],
  T: [[[[0, 1], [0.64, 1]], [[0.32, 1], [0.32, 0]]], 0.64],
  V: [[[[0, 1], [0.36, 0], [0.72, 1]]], 0.72],
  Y: [[[[0, 1], [0.35, 0.5], [0.7, 1]], [[0.35, 0.5], [0.35, 0]]], 0.7],
}

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(FOOT)
  const brick = part(), stone = part(), tile = part(), white = part(), glass = part(), roof = D ? part() : stone, dark = part(), shade = part(), lamp = part()
  const n = D ? 10 : 6

  /** Three narrow windows side by side, deep in the wall. */
  const triple = (u: number): Open[] => [-0.57, 0, 0.57].map((o) => ({ u: u + o, hw: 0.17, z0: 6.15, zs: 7.3 }))
  const slits = (w: Wall, hs: Open[]) => { for (const h of hs) if (D) { reveal(brick, w, h, 0, -0.25); pane(glass, w, h, -0.25) } else pane(glass, w, h, 0.04) }
  /** An arched opening of paired leaves under a fanlight. */
  const door = (u: number, z0 = 0.7): Open => ({ u, hw: 0.84, z0, zs: 3.87, rise: 0.84, n })
  const arched = (w: Wall, h: Open) => {
    const back = D ? -0.22 : 0.03, g = back + 0.03, b = back + 0.05
    if (D) reveal(brick, w, h, 0, back)
    pane(white, w, h, back)
    const fan: Open = { ...h, hw: 0.72, z0: 3.6, rise: 0.72 }
    pane(glass, w, fan, g)
    for (const s of [-1, 1]) pane(glass, w, { u: h.u + s * 0.38, hw: 0.27, z0: h.z0 + 1.25, zs: 3.3 }, g)
    if (!D) return
    bars(white, w, fan, [-0.3, 0.3], [3.98], 0.08, b)
    for (const s of [-1, 1]) {
      const leaf: Open = { u: h.u + s * 0.38, hw: 0.27, z0: h.z0 + 1.25, zs: 3.3 }
      bars(white, w, leaf, [0], [(leaf.z0 * 2 + 3.3) / 3, (leaf.z0 + 6.6) / 3], 0.04, b)
    }
    surround(shade, w, h, 0.42, 0.015, h.zs, false)
  }
  /** A half-round light over a sill, with a blind panel below it. */
  const lunette = (w: Wall, h: Open) => {
    const fan: Open = { ...h, z0: 3.15 }, lights: Open = { ...h, hw: h.hw - 0.13, rise: h.hw - 0.13, z0: 3.28 }
    const back = D ? -0.2 : 0.03
    if (D) { reveal(brick, w, h, 0, back); sheet(brick, w, h.u - h.hw, h.u + h.hw, h.z0, 3.1, [], back) }
    pane(white, w, fan, back); pane(glass, w, lights, back + 0.03)
    if (!D) return
    bars(white, w, lights, [-0.3, 0.3], [], 0.1, back + 0.05)
    block(stone, w, h.u - h.hw, h.u + h.hw, 3.03, 3.17, back, -0.02); block(stone, w, h.u - h.hw, h.u + h.hw, h.z0 - 0.1, h.z0, 0, 0.04)
    surround(shade, w, h, 0.38, 0.015, h.zs, false)
  }
  /** A sash window in a pale frame on a stone sill. */
  const sash = (w: Wall, u: number, z0: number, z1: number, hw: number, cols = 3, rows = 4) => {
    const o: Open = { u, hw, z0, zs: z1 }
    pane(white, w, { ...o, hw: hw + 0.09, z0: z0 - 0.08, zs: z1 + 0.09 }, 0.025); pane(glass, w, o, 0.05)
    if (!D) return
    bars(white, w, o, Array.from({ length: cols - 1 }, (_, i) => -hw + ((i + 1) * 2 * hw) / cols), Array.from({ length: rows - 1 }, (_, i) => z0 + ((i + 1) * (z1 - z0)) / rows), 0.045, 0.065)
    block(stone, w, u - hw - 0.15, u + hw + 0.15, z0 - 0.22, z0 - 0.08, 0, 0.1)
  }
  /** Small brick teeth and the white gutter along a wall's eaves. */
  const eaves = (w: Wall, u0: number, u1: number, z = EAVE, teeth = D) => {
    poly(white, [w.at(u0, z - 0.16, 0.3), w.at(u1, z - 0.16, 0.3), w.at(u1, z, 0.3), w.at(u0, z, 0.3)], w.n)
    poly(white, [w.at(u0, z - 0.16, 0), w.at(u1, z - 0.16, 0), w.at(u1, z - 0.16, 0.3), w.at(u0, z - 0.16, 0.3)], [0, 0, -1])
    if (!teeth) return
    block(brick, w, u0, u1, z - 0.3, z - 0.16, 0, 0.13)
    const k = Math.round((u1 - u0) / 0.7)
    for (let i = 0; i < k; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / k; block(brick, w, u - 0.15, u + 0.15, z - 0.42, z - 0.3, 0, 0.1) }
  }
  /** A downpipe with its hopper head. */
  const pipe = (w: Wall, u: number, z = EAVE) => { if (D) { block(white, w, u - 0.07, u + 0.07, FOOT + 0.9, z - 0.7, 0, 0.14); block(white, w, u - 0.15, u + 0.15, z - 0.7, z - 0.4, 0, 0.24) } }

  // ---- The drill hall's walls between the towers
  const west = new Wall([XW, YN + OUT - TW], [XW, YT]), W = (y: number) => YN + OUT - TW - y
  const bays = [17.03, 12.25, 7.5, 2.75, -2.05, -6.85].map(W)
  sheet(brick, west, -0.1, west.len + 0.1, FOOT, EAVE, D ? bays.flatMap((u) => [door(u), ...triple(u)]) : [])
  for (const u of bays) { arched(west, door(u)); slits(west, triple(u)) }
  eaves(west, 0, west.len); for (const y of [14.55, 4.95, -4.6]) pipe(west, W(y))
  const N0 = XE + OUT - TW, north = new Wall([N0, YN], [XW - OUT + TW, YN])
  const lun = [-3.25, -8.2, -13.1].map((x): Open => ({ u: N0 - x, hw: 0.93, z0: 0.9, zs: 3.77, rise: 0.93, n }))
  sheet(brick, north, -0.1, north.len + 0.1, FOOT, EAVE, D ? lun.flatMap((h) => [h, ...triple(h.u)]) : [])
  for (const h of lun) { lunette(north, h); slits(north, triple(h.u)) }
  eaves(north, 0, north.len); for (const u of [0.3, north.len - 0.3]) pipe(north, u)
  // The east side, from the west side's upper windows (no photo).
  const east = new Wall([XE, YT], [XE, YN + OUT - TW]), eb = bays.map((u) => east.len - u)
  sheet(brick, east, -0.1, east.len + 0.1, FOOT, EAVE, D ? eb.flatMap(triple) : [])
  for (const u of eb) slits(east, triple(u))
  eaves(east, 0, east.len, EAVE, false)

  // ---- Hipped tile roof round a flat deck, cut off at the plant well
  const at = (x: number, y: number, i: number): V3 => [x, y, EAVE + (i + 0.3) * SLOPE]
  const cut = YT - 0.05, ye = YN - RUN, yd = -5.29, cutIn = RUN - (yd - cut), inner = TW - OUT + 0.3
  for (const s of [-1, 1]) {
    const X = (i: number) => (s < 0 ? XW + i : XE - i)
    poly(tile, [at(X(-0.3), YN - 4.5, -0.3), at(X(4.5), YN - 4.5, 4.5), at(X(RUN), ye, RUN), at(X(RUN), yd, RUN), at(X(cutIn), cut, cutIn), at(X(-0.3), cut, -0.3)], [s, 0, 1])
  }
  poly(tile, [at(XW + 4.5, YN + 0.3, -0.3), at(XE - 4.5, YN + 0.3, -0.3), at(XE - 4.5, YN - 4.5, 4.5), at(XE - RUN, ye, RUN), at(XW + RUN, ye, RUN), at(XW + 4.5, YN - 4.5, 4.5)], [0, 1, 1])
  poly(tile, [at(XW + RUN, yd, RUN), at(XE - RUN, yd, RUN), at(XE - cutIn, cut, cutIn), at(XW + cutIn, cut, cutIn)], [0, -1, 1])
  const dk = [XW + RUN, XE - RUN] as const
  poly(white, [[dk[0], yd, DECK], [dk[1], yd, DECK], [dk[1], ye, DECK], [dk[0], ye, DECK]], [0, 0, 1])
  if (D) {
    // The deck's metal edge, and the long vent on it.
    for (const [x0, x1, y0, y1] of [[dk[0] - 0.12, dk[0] + 0.12, yd, ye], [dk[1] - 0.12, dk[1] + 0.12, yd, ye], [dk[0], dk[1], ye - 0.12, ye + 0.12], [dk[0], dk[1], yd - 0.12, yd + 0.12]]) box(roof, x0, x1, y0, y1, DECK - 0.1, DECK + 0.08)
    box(roof, -9.8, -6.6, 6.4, 6.9, DECK, DECK + 0.5)
  }
  const well = new Wall([XW + inner - 0.4, cut], [XE - inner + 0.4, cut])
  sheet(brick, well, 0, well.len, 8.9, [[0, at(0, 0, inner - 0.4)[2]], [cutIn - inner + 0.4, at(0, 0, cutIn)[2]], [well.len - cutIn + inner - 0.4, at(0, 0, cutIn)[2]], [well.len, at(0, 0, inner - 0.4)[2]]])
  poly(roof, [[XW + 4, YG - 0.2, 8.9], [XE - 4, YG - 0.2, 8.9], [XE - 4, cut, 8.9], [XW + 4, cut, 8.9]], [0, 0, 1])
  for (const x of [-13.2, -3.2]) box(white, x - 1.3, x + 1.3, -12.9, -11, 8.9, 11.2)
  if (D) { box(white, -11, -5.4, -10.9, -10.1, 8.9, 10.2); for (const x of [-10, -6.4]) box(roof, x - 0.5, x + 0.5, -12.8, -11.8, 8.9, 10.4) }

  // ---- The four corner towers
  const tower = (east_: boolean, south: boolean) => {
    const x0 = east_ ? XE + OUT - TW : XW - OUT, x1 = x0 + TW, y1 = south ? YT : YN + OUT, y0 = y1 - TW, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    const walls = [new Wall([x0, y0], [x1, y0]), new Wall([x1, y0], [x1, y1]), new Wall([x1, y1], [x0, y1]), new Wall([x0, y1], [x0, y0])]
    const street = [...(south ? [] : [2]), east_ ? 1 : 3], u = TW / 2
    walls.forEach((w, i) => {
      if (!street.includes(i)) {
        // Only the short return beside the hall's wall shows.
        const out = (i === 1 || i === 3) ? (i === 1 ? !south : south) : null
        if (i === 0) sheet(brick, w, east_ ? TW - 1.4 : 0, east_ ? TW : 1.4, FOOT, 8.8)
        else if (i === 2) sheet(brick, w, east_ ? 0 : TW - 1.4, east_ ? 1.4 : TW, FOOT, 8.8)
        else sheet(brick, w, out ? TW - 1.4 : 0, out ? TW : 1.4, FOOT, 8.8)
        return
      }
      const main = i === 2 ? door(u, 0.93) : i === 3 && !south ? door(u) : null
      const frame = i === 3 && south, hs = triple(u)
      sheet(brick, w, 0, TW, FOOT, 8.8, D ? [...(main ? [main] : []), ...hs] : [])
      slits(w, hs)
      if (main) arched(w, main)
      if (frame) {
        // The stone frame, crossed transom lights and plate glass on Foster Street.
        const o: Open = { u, hw: 0.95, z0: 2, zs: 4.72 }
        surround(stone, w, o, 0.42, 0.08, 1.2, D)
        pane(white, w, o, 0.03); pane(glass, w, { ...o, hw: 0.88, z0: 3.72, zs: 4.62 }, 0.05); pane(glass, w, { ...o, hw: 0.88, zs: 3.5 }, 0.05)
        if (D) {
          bars(white, w, { ...o, z0: 2, zs: 4.62 }, [-0.3, 0.3], [4.17], 0.07, 0.07)
          for (const c of [-0.59, 0, 0.59]) for (const z of [3.72, 4.19]) for (const s of [-1, 1]) {
            const a: P2 = [u + c - s * 0.27, z], b: P2 = [u + c + s * 0.27, z + 0.42]
            poly(white, [w.at(a[0] - 0.02, a[1], 0.066), w.at(a[0] + 0.02, a[1], 0.066), w.at(b[0] + 0.02, b[1], 0.066), w.at(b[0] - 0.02, b[1], 0.066)], w.n)
          }
        }
      }
      if (!D) return
      // Under the parapet: a row of corbels between two small round niches.
      for (let k = 0; k < 7; k++) block(brick, w, u - 1.08 + k * 0.32, u - 0.84 + k * 0.32, 8.5, 8.8, 0, 0.2)
      for (const s of [-1, 1]) {
        const niche: Open = { u: u + s * 1.75, hw: 0.22, z0: 8.1, zs: 8.42, rise: 0.22, n: 6 }
        pane(shade, w, niche, 0.02); surround(brick, w, niche, 0.12, 0.12, 8.1)
        for (const [z, d] of [[8.45, 0.2], [8.2, 0.1]]) block(brick, w, s < 0 ? 0 : TW - 0.28, s < 0 ? 0.28 : TW, z, 8.8, 0, d)
      }
    })
    const ring = (h: number, z: number): V3[] => [[cx - h, cy - h, z], [cx + h, cy - h, z], [cx + h, cy + h, z], [cx - h, cy + h, z]]
    const a = TW / 2, b = a + LIP, T = 0.36, top = 10.9, sill = 10.3
    brick.loft([ring(a, 8.7), ring(b, 9)]); stone.loft([ring(b, 9), ring(b, 9.38)])
    brick.loft([ring(b, 9.38), ring(b, sill)])
    // Six merlons to a side, the corner ones shared.
    const L = 2 * b, half = 0.19, notch = [-2, -1, 0, 1, 2].map((k) => b + k * 0.95)
    for (const [i, w] of [new Wall([cx - b, cy - b], [cx + b, cy - b]), new Wall([cx + b, cy - b], [cx + b, cy + b]), new Wall([cx + b, cy + b], [cx - b, cy + b]), new Wall([cx - b, cy + b], [cx - b, cy - b])].entries()) {
      const edge = [0, ...notch.flatMap((c) => [c - half, c + half]), L]
      for (let k = 0; k < edge.length - 1; k += 2) {
        const [p, q] = [edge[k], edge[k + 1]], h = top - 0.12
        poly(brick, [w.at(p, sill), w.at(q, sill), w.at(q, h), w.at(p, h)], w.n)
        poly(stone, [w.at(p, h), w.at(q, h), w.at(q, top, -0.1), w.at(p, top, -0.1)], [w.n[0], w.n[1], 1])
        const [p1, q1] = [k ? p : T, k < 10 ? q : L - T]
        poly(stone, [w.at(p, top, -0.1), w.at(q, top, -0.1), w.at(q1, top, -T), w.at(p1, top, -T)], [0, 0, 1])
        poly(brick, [w.at(p1, sill - 0.1, -T), w.at(q1, sill - 0.1, -T), w.at(q1, top, -T), w.at(p1, top, -T)], [-w.n[0], -w.n[1], 0])
        if (k) poly(brick, [w.at(p, sill), w.at(p, h), w.at(p, top, -0.1), w.at(p, top, -T), w.at(p, sill, -T)], w.dir(-1, 0))
        if (k < 10) poly(brick, [w.at(q, sill), w.at(q, h), w.at(q, top, -0.1), w.at(q, top, -T), w.at(q, sill, -T)], w.dir(1, 0))
      }
      for (const c of notch) {
        if (D && (i === 3 || i === 2 || east_)) block(stone, w, c - half - 0.06, c + half + 0.06, sill - 0.1, sill, -T, 0.07)
        else poly(stone, [w.at(c - half, sill), w.at(c + half, sill), w.at(c + half, sill, -T), w.at(c - half, sill, -T)], [0, 0, 1])
      }
    }
    // The stepped white cap inside the parapet.
    let last = b - T, z = 10.3
    poly(white, ring(last, z), [0, 0, 1])
    for (const [h, up] of D ? [[2.15, 11.3], [1.92, 11.55], [1.68, 11.8], [1.4, 12], [1.12, 12.2]] : [[2.15, 11.3], [1.68, 11.8], [1.12, 12.2]]) {
      white.loft([ring(h, z), ring(h, up)]); white.cap(ring(h, up), true); last = h; z = up
    }
  }
  for (const e of [false, true]) for (const s of [false, true]) tower(e, s)

  // ---- The gabled wing at the south end
  const YR = (YG + YS) / 2, front = new Wall([XW, YG], [XW, YS]), back = new Wall([XE, YS], [XE, YG]), F = (y: number) => YG - y
  for (const [w, foot] of [[front, 0], [back, front.len]] as [Wall, number][]) {
    // Raised gable: a stone coping that turns level over the south corner.
    const len = w.len, m = len / 2, S = (u: number) => (foot ? len - u : u), t = 0.28, T = -0.36
    const line: P2[] = [[S(0), 9.25], [S(m), 11.96], [S(len - 0.85), 9.25], [S(len), 9.25]]
    const top = foot ? [...line].reverse() : line, under = top.map(([u, z]): P2 => [u, z - t])
    sheet(brick, w, 0, len, FOOT, under); sheet(brick, w, 0, len, 7.6, under, [], T, true)
    for (let i = 0; i < 3; i++) {
      const [a, b, c, d] = [top[i], top[i + 1], under[i + 1], under[i]]
      poly(stone, [w.at(...a, 0.09), w.at(...b, 0.09), w.at(...c, 0.09), w.at(...d, 0.09)], w.n)
      poly(stone, [w.at(...a, 0.09), w.at(...b, 0.09), w.at(...b, T - 0.05), w.at(...a, T - 0.05)], [0, 0, 1])
      poly(stone, [w.at(...a, T - 0.05), w.at(...b, T - 0.05), w.at(...c, T - 0.05), w.at(...d, T - 0.05)], [-w.n[0], 0, 0])
      if (D) poly(stone, [w.at(...d, 0), w.at(...c, 0), w.at(...c, 0.09), w.at(...d, 0.09)], [0, 0, -1])
    }
    const e = S(len), q = foot ? -1 : 1
    poly(stone, [w.at(e, 9.25, 0.09), w.at(e, 9.25 - t, 0.09), w.at(e, 9.25 - t, T - 0.05), w.at(e, 9.25, T - 0.05)], w.dir(q, 0))
    poly(brick, [w.at(e, 7.6, 0), w.at(e, 9.25 - t, 0), w.at(e, 9.25 - t, T), w.at(e, 7.6, T)], w.dir(q, 0))
  }
  const plane = (x0: number, x1: number, y0: number, z0: number, y1: number, z1: number, p: Part) => poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  plane(XW + 0.3, XE - 0.3, YS - 0.3, 7.94, YR, 11.3, tile)
  plane(XW + 0.3, XE - 0.3, YR, 11.3, -16.6, 9.98, tile); plane(XW + 0.3, XE - 0.3, -16.6, 9.98, YG, 8.9, roof)
  const s = new Wall([XW, YS], [XE, YS])
  sheet(brick, s, 0, s.len, FOOT, 7.9); eaves(s, 0.3, s.len - 0.3, 7.94); pipe(s, 0.65, 7.94); pipe(s, s.len - 0.5, 7.94)
  for (const u of [1.85, 3.35, 7, 17.3, 18.6, 22.65, 24.25]) sash(s, u, 6, 7.5, 0.4, 3, 4)
  sash(s, 2.5, 2.3, 4.15, 0.5)
  const louvre = (w: Wall, o: Open) => { pane(D ? shade : stone, w, o, 0.03); if (D) for (let z = o.z0 + 0.1; z < o.zs; z += 0.17) block(white, w, o.u - o.hw, o.u + o.hw, z, z + 0.07, 0.03, 0.08) }
  louvre(s, { u: 8.65, hw: 0.55, z0: 6.75, zs: 7.4 }); if (D) louvre(s, { u: 7.8, hw: 0.55, z0: 3, zs: 4.15 })
  // The front: three sashes over the door and two windows, a louvre in the gable.
  for (const y of [-16.35, -19.08, -21.82]) sash(front, F(y), 5.92, 7.4, 0.4)
  for (const y of [-16.35, -21.8]) sash(front, F(y), 2.3, 4.15, 0.53)
  const vent: Open = { u: F(-19), hw: 0.27, z0: 9.2, zs: 10.15, rise: 0.27, n }
  louvre(front, vent); if (D) block(stone, front, vent.u - 0.38, vent.u + 0.38, 9.05, 9.2, 0, 0.08)
  const dc = F(-18.93), leaf: Open = { u: dc, hw: 0.86, z0: 1.4, zs: 4.18 }
  surround(stone, front, leaf, 0.27, 0.1, 1.2, D); pane(white, front, leaf, 0.03)
  const mid = new Wall([XW - 0.05, YG], [XW - 0.05, YS])
  for (const c of D ? [-0.55, 0, 0.55] : [0]) pane(glass, mid, { u: dc + c, hw: D ? 0.24 : 0.8, z0: 3.78, zs: 4.1 }, 0)
  for (const c of [-0.42, 0.42]) pane(glass, mid, { u: dc + c, hw: 0.27, z0: 2.5, zs: 3.4 }, 0)
  if (D) {
    const x = (u: number, z: number, hw: number, h: number) => { for (const q of [-1, 1]) poly(white, [mid.at(u - q * hw - 0.018, z, 0.015), mid.at(u - q * hw + 0.018, z, 0.015), mid.at(u + q * hw + 0.018, z + h, 0.015), mid.at(u + q * hw - 0.018, z + h, 0.015)], mid.n) }
    for (const c of [-0.55, 0, 0.55]) x(dc + c, 3.78, 0.22, 0.32)
    for (const c of [-0.42, 0.42]) { for (const a of [-0.135, 0.135]) for (const z of [2.5, 2.95]) x(dc + c + a, z, 0.12, 0.45); bars(white, mid, { u: dc + c, hw: 0.27, z0: 2.5, zs: 3.4 }, [0], [2.95], 0.03, 0.02) }
    poly(shade, [mid.at(dc - 0.012, 1.4, 0.01), mid.at(dc + 0.012, 1.4, 0.01), mid.at(dc + 0.012, 3.6, 0.01), mid.at(dc - 0.012, 3.6, 0.01)], mid.n)
  }
  block(dark, front, dc - 1.17, dc + 1.17, 4.32, 4.68, 0, 0.12); block(stone, front, dc - 1.4, dc + 1.4, 4.68, 4.84, 0, 0.3); block(stone, front, dc - 1.56, dc + 1.56, 4.84, 5, 0, 0.45)
  if (D) {
    // CENTRAL CIVIC CENTER: capitals 0.15 m high, evenly letterspaced.
    const text = 'CENTRAL CIVIC CENTER', cap = 0.15, gap = 0.42
    const adv = [...text].map((c) => (c === ' ' ? 0.55 : GLYPH[c][1] + gap)), total = adv.reduce((p, q) => p + q, 0) - gap, k = 2.08 / total
    let u = 0
    for (const [i, c] of [...text].entries()) {
      if (c !== ' ') strokes(white, GLYPH[c][0].map((q) => q.map(([a, b]): Pt => [dc - 1.04 + (u + a) * k, 4.415 + b * cap])), { width: 0.022, depth: 0.012, place: (a, b, o) => front.at(a, b, 0.12 + o) })
      u += adv[i]
    }
    // Lanterns either side: a dark case with a glowing face.
    for (const q of [-1.55, 1.55]) { block(dark, front, dc + q - 0.12, dc + q + 0.12, 3.62, 4.22, 0, 0.14); block(lamp, front, dc + q - 0.08, dc + q + 0.08, 3.68, 4.16, 0.14, 0.17) }
  }
  // The blade sign, facing up and down the street.
  const bx = XW - 0.12, by = -23.05
  box(dark, bx - 0.62, bx, by - 0.2, by + 0.2, 4.1, 6.65, true, true)
  box(dark, bx, XW, by - 0.06, by + 0.06, 4.5, 4.65, true, true); box(dark, bx, XW, by - 0.06, by + 0.06, 6.1, 6.25, true, true)
  if (D) for (const w of [new Wall([bx - 0.62, by - 0.2], [bx, by - 0.2]), new Wall([bx, by + 0.2], [bx - 0.62, by + 0.2])]) {
    [...'ARMORY'].forEach((c, i) => { const h = 0.22; strokes(white, GLYPH[c][0].map((q) => q.map(([a, b]): Pt => [0.31 + (a - GLYPH[c][1] / 2) * h, 5.48 - i * 0.255 + b * h * 0.86])), { width: 0.025, depth: 0.012, place: (a, b, o) => w.at(a, b, o) }) })
  }

  // The chimney rises through the south eaves, with a corbelled cap.
  const cx = -0.28, cy = -23.28, sq = (h: number, z: number): V3[] => [[cx - h, cy - h, z], [cx + h, cy - h, z], [cx + h, cy + h, z], [cx - h, cy + h, z]]
  brick.loft([sq(0.62, 7.5), sq(0.62, 15.9), sq(0.74, 16.12), sq(0.74, 16.5)]); stone.loft([sq(0.78, 16.5), sq(0.78, 16.7)]); stone.cap(sq(0.78, 16.7), true)
  if (D) { stone.cap(sq(0.78, 16.5), false); poly(dark, sq(0.35, 16.72), [0, 0, 1]); for (const [x, y] of [[-13.4, -21.6], [-10.2, -22.3], [-6.9, -21]]) box(white, x - 0.12, x + 0.12, y - 0.12, y + 0.12, 8.6, 11.3 - (YR - y) * 0.67 + 0.4); box(white, -13.7, -12.9, -19.6, -18.8, 11, 11.6) }

  // ---- Steps, ramp and planter
  for (const c of [XW - OUT + TW / 2, XE + OUT - TW / 2]) {
    const y0 = YN + OUT, y1 = y0 + 1.5, z = 0.9, steps = D ? 7 : 0
    box(brick, c - 1.3, c + 1.3, y0 - 0.1, y1, FOOT, z, false); poly(stone, [[c - 1.3, y0, z], [c + 1.3, y0, z], [c + 1.3, y1, z], [c - 1.3, y1, z]], [0, 0, 1])
    for (const q of [-1, 1]) {
      const X = (d: number) => c + q * (1.3 + d)
      if (steps) for (let i = 0; i < steps; i++) box(stone, Math.min(X(0), X((i + 1) * 0.3)), Math.max(X(0), X((i + 1) * 0.3)), y0, y1, i === steps - 1 ? FOOT : z - (i + 1) * 0.19 - 0.19, z - (i + 1) * 0.19)
      else { poly(stone, [[X(0), y0, z], [X(0), y1, z], [X(2.2), y1, -0.5], [X(2.2), y0, -0.5]], [0, 0, 1]); poly(brick, [[X(0), y1, z], [X(0), y1, FOOT], [X(2.2), y1, -0.5]], [0, 1, 0]) }
      if (!D) continue
      const w = q < 0 ? new Wall([X(2.3), y1 - 0.08], [X(0), y1 - 0.08]) : new Wall([X(0), y1 - 0.08], [X(2.3), y1 - 0.08]), hi = q < 0 ? w.len : 0, lo = q < 0 ? 0 : w.len
      for (const h of [0.5, 0.95]) for (const f of [1, -1]) poly(white, [w.at(lo, -0.5 + h, 0.02 * f), w.at(hi, z + h, 0.02 * f), w.at(hi, z + h + 0.06, 0.02 * f), w.at(lo, -0.44 + h, 0.02 * f)], [0, f > 0 ? w.n[1] : -w.n[1], 0])
      box(white, X(2.3) - 0.03, X(2.3) + 0.03, y1 - 0.11, y1 - 0.05, -0.6, 0.5); box(white, X(0) - 0.03, X(0) + 0.03, y1 - 0.11, y1 - 0.05, z, z + 1)
    }
    if (D) for (const h of [0.5, 0.95]) box(white, c - 1.3, c + 1.3, y1 - 0.1, y1 - 0.06, z + h, z + h + 0.06, true, true)
  }
  box(brick, XW - 1.75, XW, -14.7, -10.4, FOOT, 1.6, false); poly(stone, [[XW - 1.75, -14.7, 1.6], [XW, -14.7, 1.6], [XW, -10.4, 1.6], [XW - 1.75, -10.4, 1.6]], [0, 0, 1])
  // The ramp's landing at the door, falling to the south.
  const rx = XW - 1.6, rp: [number, number][] = [[-15, 1.45], [-20.2, 1.45], [-22.2, 1.25]]
  for (let i = 0; i < 2; i++) { const [[ya, za], [yb, zb]] = [rp[i], rp[i + 1]]; plane(rx, XW, ya, za, yb, zb, stone); poly(stone, [[rx, ya, FOOT], [rx, yb, FOOT], [rx, yb, zb], [rx, ya, za]], [-1, 0, 0]) }
  poly(stone, [[rx, -15, FOOT], [XW, -15, FOOT], [XW, -15, 1.45], [rx, -15, 1.45]], [0, 1, 0]); poly(stone, [[rx, -22.2, FOOT], [XW, -22.2, FOOT], [XW, -22.2, 1.25], [rx, -22.2, 1.25]], [0, -1, 0])
  if (D) for (let i = 0; i < 2; i++) {
    const [[ya, za], [yb, zb]] = [rp[i], rp[i + 1]]
    for (const h of [0.3, 0.6, 0.92]) for (const f of [-1, 1]) poly(white, [[rx + 0.08 + 0.02 * f, ya, za + h], [rx + 0.08 + 0.02 * f, yb, zb + h], [rx + 0.08 + 0.02 * f, yb, zb + h + 0.05], [rx + 0.08 + 0.02 * f, ya, za + h + 0.05]], [f, 0, 0])
    const k = i ? 1 : 4
    for (let j = 0; j < k + i; j++) { const t = i ? j : j / k, y = ya + (yb - ya) * t, z = za + (zb - za) * t; box(white, rx + 0.05, rx + 0.11, y - 0.03, y + 0.03, z, z + 0.97) }
  }

  // ---- The low shed on the east side
  const sx = 11.7, s0 = -9.2, s1 = 9.9
  for (const w of [new Wall([XE, s0], [sx, s0]), new Wall([sx, s0], [sx, s1])]) sheet(brick, w, 0, w.len, FOOT, w.len < 8 ? [[0, 4.1], [w.len, 3.6]] : 3.6)
  poly(roof, [[XE, s0, 4.1], [sx, s0, 3.6], [sx, s1 - 0.4, 3.6], [XE, s1 - 0.4, 4.1]], [0, 0, 1])
  box(brick, XE - 0.1, sx, s1 - 0.4, s1, FOOT, 4.4, false); poly(stone, [[XE, s1 - 0.4, 4.4], [sx, s1 - 0.4, 4.4], [sx, s1, 4.4], [XE, s1, 4.4]], [0, 0, 1])

  const parts = [
    { part: brick, material: finish('buff-brick', 0xdfcca6) },
    { part: stone, material: finish('grey-limestone', 0xcfc4b1) },
    { part: tile, material: finish('red-clay-tile', 0xb5644c) },
    { part: white, material: finish('white-paint', 0xf1ede4) },
    { part: glass, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
    { part: dark, material: finish('bronze-sign', 0x6b6259) },
    { part: shade, material: finish('buff-brick-shade', 0xcab48c) },
    { part: lamp, material: finish('neon-lantern', 0xe9e4d6) },
  ].filter((q, i, all) => q.part.triangles && all.findIndex((r) => r.part === q.part) === i)
  // Origin to the outline's centroid; positions are stored as (x, z, -y).
  for (const { part: p } of parts) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 2] += ANCHOR[1] }
  emit('dur-armory', 'Durham Armory', parts, {}, D)
}

if (import.meta.main) for (const detail of [false, true]) build(detail)
