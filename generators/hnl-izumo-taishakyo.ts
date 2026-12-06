/**
 * Izumo Taishakyo Mission of Hawaii, 215 North Kukui Street at College
 * Walk, Honolulu (shrine of 1923, moved and rebuilt on this site in 1968)
 * — original procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-izumo-taishakyo.ts
 * writes models/hnl-izumo-taishakyo.glb and .detail.glb.
 *
 * Frame: x across (+x = bearing 55.6), y along the shrine (+y = bearing
 * 325.6, from the torii toward the back of the hall); catalog bearing
 * 325.6. Anchor -157.8609426, 21.3156663: the centre of the hall's roof as
 * the lidar shows it (OSM way/583035887 is drawn about 2.5 m west and
 * 1.5 m north of it).
 *
 * Identity, in order: the steep taisha-zukuri gable roof in grey shingle,
 * its ridge running from front to back, the entrance under the gable end;
 * the crossed chigi standing up at both gable ends and the katsuogi logs
 * across the ridge; the copper-green verges, ridge and eaves; the curved
 * (karahafu) porch roof over the front steps; the tan walls in a dark
 * brown frame with lattice windows, raised on a railed verandah; the white
 * concrete torii on Kukui Street with its up-swept kasagi; the little
 * green-roofed chozuya (water pavilion) beside it.
 *
 * Evidence
 * - OSM way/583035887 (the hall; no height), way/1339916424 (the porch
 *   roof), way/1339916425 (the chozuya roof), way/903890909 (the torii,
 *   ceremonial_gate=torii, colour=white).
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020), 0.5 m grid.
 *   Street level NAVD88 3.1 m (z = 0). Measured: the hall roof 15 m across
 *   by 18 m along, eaves 7.0, ridge 13.4 with the chigi to 15.5 at both
 *   ends and katsuogi bumps on the ridge; the porch roof 7.5 m wide, 8.0
 *   at its crown; the terrace about 1.1 m above the street; the front steps;
 *   the torii 22 m in front of the hall, its kasagi 11 m long, 6.2 at the
 *   middle and 7.1 at the tips; the chozuya roof 3.4.
 * - Colours sampled from sunlit photos: the grey shingle (deepened so the
 *   roof holds at map scale), the copper green, the tan walls and the dark
 *   brown timber, the white torii.
 *
 * Photos (evidence):
 *  - Izumo Taishakyo Mission of Hawaii, Kukui Street and College Walk,
 *    Chinatown, Honolulu, HI, w_lemay, CC BY-SA 2.0 (Commons; Flickr
 *    52164451295: the torii and the hall from the street; 52163963246: the
 *    side and the chigi; 52162937592: the front; others of the set for the
 *    porch, the verandah and the chozuya)
 *    https://commons.wikimedia.org/wiki/File:Izumo_Taishakyo_Mission_of_Hawaii,_Kukui_Street_and_College_Walk,_Chinatown,_Honolulu,_HI_-_52164451295.jpg
 *    https://commons.wikimedia.org/wiki/File:Izumo_Taishakyo_Mission_of_Hawaii,_Kukui_Street_and_College_Walk,_Chinatown,_Honolulu,_HI_-_52163963246.jpg
 *    https://commons.wikimedia.org/wiki/File:Izumo_Taishakyo_Mission_of_Hawaii,_Kukui_Street_and_College_Walk,_Chinatown,_Honolulu,_HI_-_52162937592.jpg
 * No commercial imagery.
 *
 * Estimated: the walls' line inside the eaves; the verandah's width and
 * height; window and post spacing; the porch roof's curve (from the
 * photos); the torii's post spacing; the chozuya's posts.
 *
 * Low model: the terrace and steps, the hall with its verandah, the roof
 * with its copper verges and ridge, chigi and three katsuogi, the porch
 * roof, the torii and the chozuya.
 * Detail model adds: posts on every bay, lattice bars, railing posts, the
 * shimenawa rope over the entrance, the torii's plaque.
 * Left out: the koinobori streamers, lanterns, planting, the fence.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, faces, slab, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-izumo-taishakyo'
const ANCHOR: [number, number] = [21.3156663, -157.8609426]
const BEARING = 325.6

type M = { roof: Part; copper: Part; tan: Part; brown: Part; white: Part; win: Part }
const mats = (): M => ({ roof: new Part(), copper: new Part(), tan: new Part(), brown: new Part(), white: new Part(), win: new Part() })

const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const quad = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true) {
  const r = rect(x0, x1, y0, y1)
  walls(p, r, z0, z1)
  if (top) cap(p, r, z1)
}
/** A vertical prism (n sides) about (cx, cy). */
function prism(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, n = 8, top = true) {
  const ring: XY[] = Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), cy + r * Math.sin((2 * Math.PI * (i + 0.5)) / n)] as XY)
  walls(p, ring, z0, z1)
  if (top) cap(p, ring, z1)
}
/** A horizontal log along x, centred at (cx, cy, cz). */
function log(p: Part, cx: number, cy: number, cz: number, len: number, r: number, n = 6) {
  const g = frame([cx - len / 2, cy], [0, 1]) // s = y - cy, o along +x
  const prof: XY[] = Array.from({ length: n }, (_, i) => [r * Math.cos((2 * Math.PI * i) / n), cz + r * Math.sin((2 * Math.PI * i) / n)] as XY)
  slab(p, g, prof, 0, len)
}

// --- the hall (lidar) ---
const YF = -8.6, YB = 9.6 // the roof's gable ends
const WX = 5.6, WY0 = -7.0, WY1 = 8.2 // the walls
const DECK = 2.4, TERR = 1.0
// the main roof's half-section: x, z of its top surface
const SEC: XY[] = [[7.4, 6.9], [5.0, 8.4], [3.0, 10.0], [0.6, 12.2], [0, 12.4]]
const THK = 0.35
const secTop = (): XY[] => [...SEC.map(([x, z]) => [-x, z] as XY), ...SEC.slice(0, -1).reverse().map(([x, z]) => [x, z] as XY)]
/** z of the roof's underside at |x|. */
function under(x: number) {
  const a = Math.abs(x)
  for (let i = 0; i < SEC.length - 1; i++) {
    const [x0, z0] = SEC[i], [x1, z1] = SEC[i + 1]
    if (a <= x0 && a >= x1) return z0 + ((a - x0) / (x1 - x0)) * (z1 - z0) - THK
  }
  return SEC[SEC.length - 1][1] - THK
}

function hall(m: M, det: boolean) {
  // terrace and front steps
  box(m.roof, -8.2, 8.2, -12.2, 10.0, 0, TERR)
  for (let i = 0; i < 5; i++) box(m.white, -2.2, 2.2, -13.9 + i * 0.5, -11.4, 0, 0.5 * (i + 1) - 0.05 * i, true)
  // verandah: deck, skirt, rail
  const dk = rect(-WX - 1.3, WX + 1.3, WY0 - 1.2, WY1 + 0.6)
  walls(m.brown, dk, TERR, DECK)
  cap(m.brown, dk, DECK)
  const D4 = faces(-WX - 1.3, WX + 1.3, WY0 - 1.2, WY1 + 0.6)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = D4[k]
    const segs: [number, number][] = k === 'S' ? [[0, L / 2 - 2.3], [L / 2 + 2.3, L]] : [[0, L]]
    for (const [a, b] of segs) {
      fbox(m.brown, f, a, b, -0.12, 0, DECK + 0.8, DECK + 0.95, 'b')
      fbox(m.brown, f, a, b, -0.1, 0, DECK + 0.1, DECK + 0.2, 'b')
      const n = Math.max(1, Math.round((b - a) / (det ? 0.6 : 1.8)))
      for (let j = 0; j <= n; j++) { const s = a + ((b - a) * j) / n; fbox(m.brown, f, s - 0.06, s + 0.06, -0.1, 0, DECK, DECK + 0.95, 'b') }
    }
  }
  // walls: tan below, a brown beam band above, the gable boards brown
  const w = rect(-WX, WX, WY0, WY1)
  walls(m.tan, w, DECK, 6.4)
  walls(m.brown, w, 6.4, under(WX) + 0.05)
  for (const [y, front] of [[WY0, true], [WY1, false]] as const) {
    const f = frame([0, y], front ? [1, 0] : [-1, 0])
    const top = secTop().filter(([x]) => Math.abs(x) <= WX).map(([x, z]) => [x, z - THK] as XY)
    const prof: XY[] = [[-WX, under(WX)], ...top, [WX, under(WX)]]
    const pr = front ? prof : prof.map(([x, z]) => [-x, z] as XY)
    slab(m.brown, f, [[pr[0][0], 6.4], ...pr, [pr[pr.length - 1][0], 6.4]], -0.05, 0.05, false)
  }
  // posts, windows and doors
  const W4 = faces(-WX, WX, WY0, WY1)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = W4[k]
    const bays = k === 'S' || k === 'N' ? 3 : 5
    const pt = L / bays
    for (let j = 0; j <= bays; j++) if (det || j === 0 || j === bays || bays === 5) fbox(m.brown, f, j * pt - 0.16, j * pt + 0.16, 0, 0.14, DECK, 6.4, 'bk')
    fbox(m.brown, f, 0, L, 0, 0.12, 5.75, 6.0, 'bk') // the head beam
    for (let j = 0; j < bays; j++) {
      const c = (j + 0.5) * pt, hw = Math.min(1.1, pt / 2 - 0.4)
      if (k === 'S') quad(m.win, f, c - hw, c + hw, 0.06, DECK + 0.1, 5.5) // lattice doors
      else if (k !== 'N') {
        quad(m.win, f, c - hw, c + hw, 0.06, 3.9, 5.4)
        if (det) for (let q = 1; q < 4; q++) fbox(m.brown, f, c - hw + (2 * hw * q) / 4 - 0.03, c - hw + (2 * hw * q) / 4 + 0.03, 0.06, 0.1, 3.9, 5.4, 'bk')
      }
    }
  }
}

function roof(m: M, det: boolean) {
  const top = secTop()
  const prof: XY[] = [...top, ...top.slice().reverse().map(([x, z]) => [x, z - THK] as XY)]
  const f = frame([0, YF], [1, 0]) // s = x, o toward -y
  slab(m.roof, f, prof, -(YB - YF), 0)
  // copper verges on both gable ends, eave fascias, ridge
  const wx = 1 + 0.07 / SEC[0][0]
  const band: XY[] = [...top.map(([x, z]) => [x * wx, z + 0.07] as XY), ...top.slice().reverse().map(([x, z]) => [x * wx, z - 0.6] as XY)] // stands 0.07 proud of the shingle
  slab(m.copper, f, band, -0.12, 0.08)
  slab(m.copper, f, band, -(YB - YF) - 0.08, -(YB - YF) + 0.12)
  for (const sx of [-1, 1]) {
    const x = sx * SEC[0][0]
    box(m.copper, Math.min(x + sx * 0.07, x - sx * 0.1), Math.max(x + sx * 0.07, x - sx * 0.1), YF - 0.07, YB + 0.07, SEC[0][1] - 0.45, SEC[0][1] + 0.02, false) // its face 0.07 out from the shingle's edge
  }
  box(m.copper, -0.5, 0.5, YF + 0.1, YB - 0.1, 12.15, 12.75)
  // chigi: two boards crossing over each gable end
  for (const y of [YF + 0.25, YB - 0.25]) {
    const g = frame([0, y + 0.13], [1, 0])
    for (const sx of [-1, 1]) slab(m.copper, g, [[sx * 0.55, 12.1], [sx * 0.1, 12.1], [-sx * 1.75, 15.5], [-sx * 1.3, 15.5]], 0, 0.26)
  }
  // katsuogi: logs across the ridge
  for (const y of [YF + 1.4, 0.5, YB - 1.4]) log(m.copper, 0, y, 13.05, 2.8, 0.32, det ? 8 : 6)
}

function porch(m: M, det: boolean) {
  // the karahafu: a cusped curve across, ends curling up
  const half: XY[] = [[4.0, 6.35], [3.3, 6.0], [2.4, 6.15], [1.4, 6.8], [0.6, 7.5], [0, 7.7]]
  const top: XY[] = [...half.map(([x, z]) => [-x, z] as XY), ...half.slice(0, -1).reverse()]
  const Y0 = -7.2, Y1 = -11.7
  const f = frame([0, Y1], [1, 0])
  slab(m.roof, f, [...top, ...top.slice().reverse().map(([x, z]) => [x, z - 0.3] as XY)], -(Y0 - Y1), 0)
  const k = 1 + 0.07 / 4.0
  slab(m.copper, f, [...top.map(([x, z]) => [x * k, z + 0.07] as XY), ...top.slice().reverse().map(([x, z]) => [x * k, z - 0.65] as XY)], -0.1, 0.12)
  for (const x of [-3.3, 3.3]) for (const y of [-8.3, -11.1]) box(m.brown, x - 0.17, x + 0.17, y - 0.17, y + 0.17, y < -10 ? TERR + 0.6 : DECK, 6.0, false)
  fbox(m.brown, frame([0, -11.1], [1, 0]), -3.5, 3.5, -0.15, 0.15, 5.6, 6.0, '') // the tie beam
  if (det) {
    // the shimenawa rope, thick in the middle, and its tassels
    log(m.tan, 0, -11.0, 5.2, 4.6, 0.32, 8)
    for (const x of [-1.6, -0.5, 0.6, 1.7]) box(m.tan, x - 0.15, x + 0.15, -11.1, -10.9, 4.3, 4.95)
  }
}

function torii(m: M, det: boolean) {
  const Y = -22.0, CX = -0.5, H = 5.5, SP = 2.9
  const f = frame([CX, Y + 0.35], [1, 0]) // s = x - CX, o toward -y
  const zt = (s: number) => 6.55 + 0.55 * Math.pow(Math.abs(s) / H, 2.4)
  const ss = [-H, -4, -2.5, -1, 0, 1, 2.5, 4, H]
  const prof: XY[] = [...ss.map((s) => [s, zt(s)] as XY), ...ss.slice().reverse().map((s) => [s * 0.93, zt(s) - 0.62] as XY)]
  slab(m.white, f, prof, 0, 0.7)
  fbox(m.white, f, -SP - 1.2, SP + 1.2, 0.17, 0.53, 4.85, 5.35, '') // nuki
  for (const sx of [-1, 1]) prism(m.white, CX + sx * SP, Y, 0.38, 0, 6.2, det ? 12 : 8, false)
  fbox(m.white, f, -0.3, 0.3, 0.2, 0.5, 5.35, 6.0, 'b') // gakuzuka
  if (det) fbox(m.brown, f, -0.45, 0.45, -0.02, 0.18, 5.4, 6.15, '') // the plaque
}

function chozuya(m: M) {
  const cx = 5.5, cy = -19.5
  for (const dx of [-1.1, 1.1]) for (const dy of [-1.1, 1.1]) box(m.brown, cx + dx - 0.1, cx + dx + 0.1, cy + dy - 0.1, cy + dy + 0.1, 0, 2.3, false)
  const f = frame([cx, cy - 1.8], [1, 0])
  const top: XY[] = [[-1.9, 2.2], [0, 3.35], [1.9, 2.2]]
  slab(m.copper, f, [...top, ...top.slice().reverse().map(([x, z]) => [x, z - 0.18] as XY)], -3.6, 0)
  box(m.roof, cx - 0.6, cx + 0.6, cy - 0.4, cy + 0.4, 0, 0.8)
}

function build(det: boolean): M {
  const m = mats()
  hall(m, det)
  roof(m, det)
  porch(m, det)
  torii(m, det)
  chozuya(m)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.roof, material: finish('izumo-shingle', 0x6c675f) },
    { part: m.copper, material: finish('izumo-copper', 0x5c8f7c) },
    { part: m.tan, material: finish('izumo-tan', 0xc6a57a) },
    { part: m.brown, material: finish('izumo-timber', 0x5a4535) },
    { part: m.white, material: finish('izumo-torii-white', 0xe9e9e3) },
    { part: m.win, material: PALETTE.window },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Izumo Taishakyo Mission of Hawaii', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 15.5 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
