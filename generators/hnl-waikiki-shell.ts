/**
 * The Tom Moffatt Waikīkī Shell, Kapiʻolani Park, Honolulu (1956, an
 * open-air amphitheatre run by the Blaisdell Center) — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/hnl-waikiki-shell.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 227.5: model +y faces the
 * audience lawn to the south-west, +x is to the north-west. Anchor =
 * -157.81815, 21.26847, on the shell's axis about 5 m behind its mouth.
 *
 * What makes it recognisable: a free-standing white arch rib, semi-
 * elliptical, 23 m high and about 50 m across, standing just in front of a
 * white shell of nested, telescoping semi-elliptical bands that step down
 * and narrow towards the back, so from the lawn it reads as a ribbed
 * quarter dome over the stage; low flat-roofed wings run out on both sides.
 *
 * Evidence
 * - OSM: building way/1111853140 "Waikiki Shell" (the shell, stage and
 *   wings); the theatre way/116792767 (with the seating lawn, Q7960024).
 *   The footprint's front edge runs straight for 51 m at y 9.5 (the rib's
 *   feet); the wings reach x ±32, y -7..7; the back to about y -11.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 0.5 m grid, read in
 *   the model frame. Above ground_min (the lawn is about 1 m): the rib's
 *   crest 23 m at y 6-8, still 16-17 m at x ±18; the shell's crest falls
 *   19 m (y 4), 17-18 (y 0), 16 (y -4), 14 (y -8), 12 (y -12), 10 (y -14),
 *   its width shrinking with it; the back at y -15; the wings and stage
 *   house a flat 7 m from x -30 to 32 over y -8..4.
 * - Estimated from the photos against those heights: five shell bands of
 *   about 3.5 m each, each a little lower and narrower than the one in
 *   front, plus a last band closed by the back wall; the rib about 1.3 m
 *   deep in elevation and 2 m thick, with sky between it and the first
 *   band at the top; the stage floor 1.2 m; the stage's back wall a third
 *   of the way in.
 * - Colours from the photos: white shell bands, a weathered cream rib and
 *   wings, a dark stage.
 *
 * Photos (all evidence):
 *  - Waikikishell.jpg, Michael Whalen, CC BY-SA 2.0 (from the lawn)
 *    https://commons.wikimedia.org/wiki/File:Waikikishell.jpg
 *  - Waikiki Shell Amphitheater.jpg, Eric Tessmer, CC BY 2.0 (aerial)
 *    https://commons.wikimedia.org/wiki/File:Waikiki_Shell_Amphitheater.jpg
 *  - WaikikiShell2010.jpg, Travis.Thurston, CC BY-SA 3.0 (the bands from inside, at night)
 *    https://commons.wikimedia.org/wiki/File:WaikikiShell2010.jpg
 *  - Waikiki Shell, bitterbuick, CC BY-SA 2.0 (from Diamond Head: the side
 *    and the sloping back)
 *    https://www.flickr.com/photos/16937513@N02/2122439160
 *  - Waikiki Shell, Richard Merlander, CC BY 2.0 (aerial)
 *    https://www.flickr.com/photos/93772168@N07/49256780427
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0. The drawn terrain is nearly flat here (0.2-1.1 m under the
 * footprint, a low hump at the stage); the walls run down to y = 0.
 *
 * Low model: the rib, six tapering shell bands (a smooth sweep outside,
 * stepped rings inside), the back wall, the stage floor and back wall, the
 * wings.
 * Detail model adds: smoother curves, a lip on each band's front edge,
 * the rib's raised edges, the stage's front steps, wing roof edges and
 * doors.
 *
 * Left out: the seating lawn and the reserved seats (ground), the light
 * towers, the trees.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const ID = 'hnl-waikiki-shell'
const ANCHOR: [number, number] = [21.26847, -157.81815]
const BEARING = 227.5

const STAGE = 1.2
/** Shell bands, front to back: [front y, back y, half-width, crest]. */
const BANDS: [number, number, number, number][] = [
  [7.0, 3.5, 19.5, 19.5],
  [3.5, 0.0, 17.0, 17.8],
  [0.0, -3.5, 14.8, 16.2],
  [-3.5, -7.0, 12.8, 14.6],
  [-7.0, -10.5, 10.8, 12.6],
  [-10.5, -14.5, 8.8, 10.6],
]
const TH = 0.6 // band thickness, and the step between bands
const BACK: [number, number] = [7.4, 9.8] // the last band's half-width and crest at the back wall
const RIB = { yf: 9.2, yb: 7.2, a: 25, h: 23, d: 1.3 }

type M = { white: Part; band: Part; wing: Part; roof: Part; dark: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** Point on a semi-ellipse of half-width a and crest h, t in [0, π]. */
const E = (a: number, h: number, t: number, y: number): V3 => [a * Math.cos(t), y, h * Math.sin(t)]
/** Outward normal of that ellipse at t. */
const EN = (a: number, h: number, t: number): V3 => [h * Math.cos(t), 0, a * Math.sin(t)]

/**
 * A tapering band: semi-elliptical, (af, hf) at its front yf narrowing to
 * (ab, hb) at its back yb; outside, inside (th in), and both end rings.
 */
function taper(out: Part, inn: Part, yb: number, yf: number, af: number, hf: number, ab: number, hb: number, th: number, seg: number) {
  for (let i = 0; i < seg; i++) {
    const t0 = (Math.PI * i) / seg, t1 = (Math.PI * (i + 1)) / seg, tm = (t0 + t1) / 2
    const n = EN(af, hf, tm), up = (af - ab) / (yf - yb)
    const no: V3 = [n[0], up * Math.hypot(n[0], n[2]), n[2]]
    face(out, [E(ab, hb, t0, yb), E(ab, hb, t1, yb), E(af, hf, t1, yf), E(af, hf, t0, yf)], no)
    face(inn, [E(ab - th, hb - th, t0, yb), E(ab - th, hb - th, t1, yb), E(af - th, hf - th, t1, yf), E(af - th, hf - th, t0, yf)], [-no[0], -no[1], -no[2]])
    face(out, [E(af - th, hf - th, t0, yf), E(af, hf, t0, yf), E(af, hf, t1, yf), E(af - th, hf - th, t1, yf)], [0, 1, 0])
    face(out, [E(ab - th, hb - th, t0, yb), E(ab, hb, t0, yb), E(ab, hb, t1, yb), E(ab - th, hb - th, t1, yb)], [0, -1, 0])
  }
}
/** A semi-elliptical vault band between yb and yf: outside, inside, the two end rings. */
function vault(out: Part, inn: Part, yb: number, yf: number, a: number, h: number, th: number, seg: number, ends = 'fb') {
  const ai = a - th, hi = h - th
  for (let i = 0; i < seg; i++) {
    const t0 = (Math.PI * i) / seg, t1 = (Math.PI * (i + 1)) / seg, tm = (t0 + t1) / 2
    const n = EN(a, h, tm)
    face(out, [E(a, h, t0, yb), E(a, h, t1, yb), E(a, h, t1, yf), E(a, h, t0, yf)], n)
    face(inn, [E(ai, hi, t0, yb), E(ai, hi, t1, yb), E(ai, hi, t1, yf), E(ai, hi, t0, yf)], [-n[0], 0, -n[2]])
    if (ends.includes('f')) face(out, [E(ai, hi, t0, yf), E(a, h, t0, yf), E(a, h, t1, yf), E(ai, hi, t1, yf)], [0, 1, 0])
    if (ends.includes('b')) face(out, [E(ai, hi, t0, yb), E(a, h, t0, yb), E(a, h, t1, yb), E(ai, hi, t1, yb)], [0, -1, 0])
  }
}

function build(det: boolean): M {
  const m: M = { white: new Part(), band: new Part(), wing: new Part(), roof: new Part(), dark: new Part() }
  const seg = det ? 32 : 14

  // ---- the free-standing arch rib
  vault(m.wing, m.wing, RIB.yb, RIB.yf, RIB.a, RIB.h, RIB.d, seg + 2)
  if (det) {
    // raised edges on the rib's faces
    vault(m.wing, m.wing, RIB.yf, RIB.yf + 0.15, RIB.a + 0.1, RIB.h + 0.1, 0.35, seg + 2)
    vault(m.wing, m.wing, RIB.yb - 0.15, RIB.yb, RIB.a + 0.1, RIB.h + 0.1, 0.35, seg + 2)
  }

  // ---- the shell's bands
  // each band tapers to just over the next one's front, so the outside
  // reads as one sweep down to the back and the inside steps in rings
  BANDS.forEach(([yf, yb, a, h], k) => {
    const [ab, hb] = k + 1 < BANDS.length ? [BANDS[k + 1][2] + TH, BANDS[k + 1][3] + TH] : BACK
    taper(m.white, m.band, yb, yf, a, h, ab, hb, TH, seg)
    if (det) vault(m.white, m.band, yf - 0.35, yf, a - TH + 0.04, h - TH + 0.04, 0.25, seg, 'b')
  })
  // the back wall closing the last band
  {
    const [, yb] = BANDS[BANDS.length - 1], [a, h] = BACK
    const pts: V3[] = []
    // 3 cm behind the last band's end ring, so the two never share a plane
    for (let i = 0; i <= seg; i++) pts.push(E(a, h, (Math.PI * i) / seg, yb - 0.03))
    face(m.white, pts, [0, -1, 0])
    face(m.band, pts.map(([x, , z]) => [x, yb + 0.02, z] as V3), [0, 1, 0])
  }

  // ---- the stage: floor, back wall a third of the way in
  {
    const a0 = BANDS[0][2] - TH
    box(m.roof, -a0, a0, BANDS[BANDS.length - 1][1] - 0.08, BANDS[0][0], 0, STAGE, 'b') // its back face just proud of the back wall
    box(m.dark, -9, 9, -3.0, -2.6, STAGE, 5.5, 'b')
    // an apron in front of the first band, up to the rib
    box(m.roof, -16, 16, BANDS[0][0], RIB.yf, 0, STAGE, 'b')
    if (det) for (let k = 0; k < 3; k++) box(m.roof, -6, 6, RIB.yf + k * 0.35, RIB.yf + (k + 1) * 0.35, 0, STAGE - (k + 1) * 0.35, 'b')
  }

  // ---- the wings and stage house either side
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? -33 : 17, x1 = s < 0 ? -17 : 32
    box(m.wing, x0, x1, -7, 7, 0, 6.6, 'bt')
    box(m.roof, x0 - 0.3, x1 + 0.3, -7.3, 7.3, 6.6, 7.0, 'b')
    if (det) {
      for (const xx of [x0 + 3, x1 - 3]) box(m.dark, xx - 0.9, xx + 0.9, 7.0, 7.03, 0.3, 2.6, 'bs')
      box(m.wing, x0 + 1, x1 - 1, -5, 5, 7.0, 7.9)
    }
  }
  return m
}

const MAXH = RIB.h + (0.1)
function save(det: boolean) {
  const m = build(det)
  const lit = (p: V3, n: V3) => (n[1] > 0.3 || n[2] < 0 ? 0.8 : 0.1)
  const parts = [
    { part: m.white, material: { ...finish('shell-white', 0xf2f0ea), floodlight: lit } },
    { part: m.band, material: { ...finish('shell-inner', 0xe4e1d8), floodlight: () => 0.9 } },
    { part: m.wing, material: finish('rib-cream', 0xdcd2bd) },
    { part: m.roof, material: finish('roof-grey', 0x9d9b95) },
    { part: m.dark, material: finish('stage-dark', 0x3a3c40) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Waikīkī Shell', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
