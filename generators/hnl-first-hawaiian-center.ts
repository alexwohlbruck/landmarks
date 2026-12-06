/**
 * First Hawaiian Center, 999 Bishop Street, downtown Honolulu (1996; Kohn
 * Pedersen Fox with Architects Hawaii) — original procedural geometry,
 * CC0-1.0, no textures.
 *   bun generators/hnl-first-hawaiian-center.ts
 * writes models/hnl-first-hawaiian-center.glb and .detail.glb.
 *
 * Frame: x east, y north (catalog bearing 0). Anchor = area centroid of the
 * OSM outline way/171281353: -157.8616136, 21.3078430.
 *
 * Identity, in order: the tallest tower in Hawaii, a wedge-shaped slab in
 * two steps — the dark glass main block (131 m) and a lower tan-granite band
 * along its mauka (north-east) side (121 m) with a grid of punched windows;
 * on the makai (west-south-west) face a screen of tall vertical glass fins
 * standing off the curtain wall and stopping short of the top; a granite
 * pier at the screen's south end; the seven-storey granite podium wrapping
 * the south and west sides, with the tall glazed gallery storey at its foot
 * (the former Contemporary Museum gallery).
 *
 * Evidence
 * - OSM way/171281353 (outline, 50 levels) and its parts way/496123126
 *   (50 levels, height 133), way/496123127 (46 levels, height 124) and
 *   way/500386605 (7 levels, height 23). The parts agree with the lidar to
 *   1-3 m; the plan follows them.
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020), 1 m grid. Base:
 *   the lowest ground at the footprint, the plaza at the south-west corner,
 *   NAVD88 2.7 m (z = 0). Measured above z = 0: main roof 130.6 inside a
 *   parapet at 131.6 (one cell at 132.9, a roof fixture, left out); the
 *   mauka band roof 121.4, parapet 122.9; a strip about 3 m wide at 121
 *   along the makai face (the top of the fin screen); the podium 20.3.
 * - Published: 131 m (429 ft), 30 storeys, completed 1996 (Wikipedia
 *   "First Hawaiian Center"; matches the lidar).
 * - Colours sampled from photos: granite #d7d5d2 (f9, overcast) to warm tan
 *   in sun (f1), drawn #cdb898; the curtain wall dark grey-green
 *   (#2c3431 to #4b5554), drawn with the palette's window.
 *
 * Photos (evidence):
 *  - First Hawaiian Center 01.jpg, Flip Flops Hawaii, CC BY-SA 2.0 (the
 *    makai fin screen, the granite pier and the glass end, from the south)
 *    https://commons.wikimedia.org/wiki/File:First_Hawaiian_Center_01.jpg
 *  - First Hawaiian Center 02.jpg, The Eloquent Peasant, CC BY-SA 2.0 (the
 *    south corner and the granite podium)
 *    https://commons.wikimedia.org/wiki/File:First_Hawaiian_Center_02.jpg
 *  - First Hawaiian Center, Honolulu, Hawaii, Ken Lund, CC BY-SA 2.0
 *    (Flickr 4550128914: the glass main block over the lower granite band,
 *    the fin screen's edge) https://www.flickr.com/photos/75683070@N00/4550128914
 *  - Downtown Honolulu from Pūowaina (Punchbowl Crater).jpg,
 *    ArdentArbitration, CC0 (the skyline from mauka)
 *    https://commons.wikimedia.org/wiki/File:Downtown_Honolulu_from_P%C5%ABowaina_(Punchbowl_Crater).jpg
 * No commercial imagery.
 *
 * Estimated: storey height 4.2 m on the tower; fin depth (1.8 m), spacing
 * and thickness; the granite band's window bays (3 m); the gallery glazing.
 *
 * Low model: the podium with its gallery glazing and window band, the
 * glass main block with a pale floor line every second storey, the granite
 * band with full-height window strips, the fin screen (a fin every 3 m), the
 * granite pier, the roofs and parapets. Detail model adds: a floor line per
 * storey, punched windows per storey on the granite band, a fin every 1.5 m,
 * podium window bays.
 * Left out: the roof fixtures, signs, the plaza planting.
 */
import { Part, writeGlb } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-first-hawaiian-center'
const ANCHOR: [number, number] = [21.307843, -157.8616136]
const BEARING = 0

type M = { stone: Part; trim: Part; fin: Part; roof: Part; win: Part; door: Part }
const mats = (): M => ({ stone: new Part(), trim: new Part(), fin: new Part(), roof: new Part(), win: new Part(), door: new Part() })

const PODIUM = 20.3, MAIN_ROOF = 130.6, MAIN_TOP = 131.6, BAND_ROOF = 121.4, BAND_TOP = 122.9, SCREEN = 121.0, FL = 4.2
const POD: XY[] = [[-18.4, 30.1], [-25.5, 26.1], [-36.1, 18.1], [-44.7, 10.1], [16.0, -38.8], [27.0, -30.4], [36.2, -22.7], [31.0, -17.0], [22.8, -22.8], [12.5, -22.9], [4.1, -22.2]]
const MAIN: XY[] = [[4.1, -22.2], [12.5, -23.0], [22.8, -22.8], [31.0, -17.0], [-12.8, 33.1], [-18.4, 30.1]]
const BAND: XY[] = [[26.9, -12.5], [37.6, -3.2], [-1.9, 33.4], [-8.9, 28.6]]

const ccw = (r: XY[]) => {
  let a = 0
  for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1] }
  return a > 0 ? r : [...r].reverse()
}
const edgeFrame = (a: XY, b: XY): [F, number] => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [frame(a, [(b[0] - a[0]) / L, (b[1] - a[1]) / L]), L]
}
const quad = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
/** Offset a convex-ish ring by d (positive outward). */
function offset(r: XY[], d: number): XY[] {
  const n = r.length
  return r.map((p, i) => {
    const a = r[(i - 1 + n) % n], b = r[(i + 1) % n]
    const l1 = Math.hypot(p[0] - a[0], p[1] - a[1]), l2 = Math.hypot(b[0] - p[0], b[1] - p[1])
    const n1: XY = [(p[1] - a[1]) / l1, -(p[0] - a[0]) / l1], n2: XY = [(b[1] - p[1]) / l2, -(b[0] - p[0]) / l2]
    const bx = n1[0] + n2[0], by = n1[1] + n2[1], bl = Math.hypot(bx, by) || 1
    const k = d / Math.max(0.35, (bx / bl) * n1[0] + (by / bl) * n1[1])
    return [p[0] + (bx / bl) * k, p[1] + (by / bl) * k]
  })
}
/** A flat roof inside a ring with a parapet from roof to top: inner faces, coping. */
function roofWithParapet(m: M, r: XY[], roof: number, top: number, coping: Part) {
  const inn = offset(r, -0.5)
  cap(m.roof, inn, roof)
  walls(coping, [...inn].reverse(), roof, top)
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length
    face(coping, [[r[i][0], r[i][1], top], [r[j][0], r[j][1], top], [inn[j][0], inn[j][1], top], [inn[i][0], inn[i][1], top]], [0, 0, 1])
  }
}

function podium(m: M, det: boolean) {
  const r = ccw(POD)
  walls(m.stone, r, 0, PODIUM)
  cap(m.roof, r, PODIUM)
  for (let i = 0; i < r.length; i++) {
    const [f, L] = edgeFrame(r[i], r[(i + 1) % r.length])
    fbox(m.trim, f, 0, L, -0.3, 0.15, PODIUM - 0.7, PODIUM + 0.6, det ? 'b' : 'bk')
    if (L < 6) continue
    // the tall glazed gallery storey and the office floors' window band
    const bays = det ? Math.max(1, Math.round((L - 2) / 6)) : 1
    const w = (L - 2) / bays
    for (let k = 0; k < bays; k++) {
      const s0 = 1 + k * w + (det ? 0.6 : 0), s1 = 1 + (k + 1) * w - (det ? 0.6 : 0)
      quad(m.win, f, s0, s1, 0.05, 0.4, 8.2)
      for (const z of det ? [10.6, 13.6, 16.6] : [10.6]) quad(m.win, f, s0, s1, 0.05, z, z + (det ? 1.9 : 7.9))
    }
  }
  // entrance doors on Bishop Street (south-east face) and under the gallery
  const [fe] = edgeFrame([16.0, -38.8], [27.0, -30.4])
  quad(m.door, fe, 3.5, 9.5, 0.08, 0, 3.8)
}

function mainBlock(m: M, det: boolean) {
  const r = ccw(MAIN)
  walls(m.win, r, 0, MAIN_TOP)
  roofWithParapet(m, r, MAIN_ROOF, MAIN_TOP, m.win)
  // pale floor lines on the curtain wall (detail only: in the low model they alias into dots)
  if (!det) return
  const step = 1
  for (let i = 0; i < r.length; i++) {
    const [f, L] = edgeFrame(r[i], r[(i + 1) % r.length])
    if (L < 3) continue
    for (let k = 0; PODIUM + k * FL < MAIN_ROOF - 2; k += step) {
      const z = PODIUM + k * FL
      quad(m.trim, f, 0, L, 0.04, z, z + 0.35)
    }
  }
}

function graniteBand(m: M, det: boolean) {
  const r = ccw(BAND)
  walls(m.stone, r, 0, BAND_TOP)
  roofWithParapet(m, r, BAND_ROOF, BAND_TOP, m.trim)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    // the side against the main block shows no windows
    if (Math.hypot((a[0] + b[0]) / 2 - 9, (a[1] + b[1]) / 2 - 8) < 3) continue
    const [f, L] = edgeFrame(a, b)
    // the tall glazed storey at the foot, between granite piers
    const g = Math.max(1, Math.round((L - 2) / 6)), gw = (L - 2) / g
    for (let k = 0; k < (det ? g : 1); k++) quad(m.win, f, det ? 1 + k * gw + 0.6 : 1, det ? 1 + (k + 1) * gw - 0.6 : L - 1, 0.05, 0.4, 8.2)
    const n = Math.max(1, Math.round(L / 3)), w = L / n
    for (let k = 0; k < n; k++) {
      const s0 = k * w + 0.6, s1 = (k + 1) * w - 0.6
      if (!det) { quad(m.win, f, s0, s1, 0.05, PODIUM + 0.8, BAND_ROOF - 3.2); continue }
      for (let j = 0; PODIUM + j * FL < BAND_ROOF - 4; j++) quad(m.win, f, s0, s1, 0.05, PODIUM + j * FL + 0.8, PODIUM + j * FL + 3.6)
    }
  }
}

function screen(m: M, det: boolean) {
  // the makai face of the main block runs from (-18.4, 30.1) to (4.1, -22.2); outward is west-south-west
  const [f, L] = edgeFrame([-18.4, 30.1], [4.1, -22.2])
  const pitch = det ? 1.5 : 3.0, D = 1.8, T = 0.3
  for (let s = 1.5; s < L - 3.5; s += pitch) fbox(m.fin, f, s - T / 2, s + T / 2, 0, D, PODIUM, SCREEN, 'kb')
  // the head of the screen and the granite pier at its south end
  fbox(m.fin, f, 0.5, L - 3, D - 0.25, D, SCREEN - 0.6, SCREEN, '')
  fbox(m.stone, f, L - 3.2, L + 0.2, 0, D + 0.4, PODIUM, 124.0, 'kb')
}

function build(det: boolean): M {
  const m = mats()
  podium(m, det)
  mainBlock(m, det)
  graniteBand(m, det)
  screen(m, det)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.stone, material: finish('fhc-granite', 0xcdb898) },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xd9dcda } },
    { part: m.fin, material: finish('fhc-glass-fin', 0x8f9a98) },
    { part: m.roof, material: { ...PALETTE.roof, color: 0xb9b6ae } },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('First Hawaiian Center', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAIN_TOP })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
