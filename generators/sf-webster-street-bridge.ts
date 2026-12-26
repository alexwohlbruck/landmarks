/**
 * Webster Street Bridge, Japantown, San Francisco: the enclosed shopping
 * bridge over Webster Street between Japan Center West (the former Kintetsu
 * Mall) and the Kinokuniya Building, part of Minoru Yamasaki's Japan Center
 * (opened 1968). Original procedural geometry, CC0-1.0.
 * bun generators/sf-webster-street-bridge.ts   (writes the low and the detail GLB)
 *
 * Frame: the same turned grid as sf-japan-center-west, BEARING 350.7°: x
 * along the bridge (east-north-east, +x towards Japan Center West), y across
 * it (north-north-west, towards Post Street), z up, metres. Origin = the
 * area centroid of OSM way/148481441. The bridge stands on nothing the map
 * draws, so it is placed with `elevation` 3.8: y = 0 is the soffit at the
 * two ends, 3.8 m over the lowest ground under the outline (Webster Street,
 * 41.4 m NAVD88), i.e. 45.2 m NAVD88. It stops at the two buildings' walls
 * (x -17.8 at the Kinokuniya Building, +17.87 at Japan Center West) and
 * draws nothing past them.
 *
 * Identity:
 *  1. A long enclosed bridge, gently cambered (it rises 1 m to midspan, roof
 *     and soffit alike), in the Japan Center vocabulary: a deep dark edge
 *     beam, a band of white panels between dark posts, a dark rail, a glazed
 *     clerestory band, and a flat roof with a deep overhanging eave on knee
 *     brackets over every post (Pi.1415926535, Webster Street from Geary,
 *     2020; Ken Lund, "Skyway in the Japan Center", 2006).
 *  2. Six bays, posts every ~5.95 m (lidar ridges at the post brackets; the
 *     2020 photo).
 *  3. At night the clerestory and the shop windows behind it are lit
 *     (Wilson Hui, Post and Webster at night).
 *
 * Evidence
 * - OSM way/148481441 "Webster Street Bridge" (building=yes, bridge=yes,
 *   height 10, min_height 4, roof:shape round, roof:orientation across,
 *   layer 2): plan x -91.2..-55.5, y 2.3..17.6 in the JCW frame.
 *   way/996538299 (indoor room "Chameleon Vintage", ex-SF Taiko Dojo) lies
 *   inside the bridge outline at its east end: replaced here.
 *   The Kinokuniya Building, way/148481438, is a separate model (not drawn).
 * - USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight), 0.5 m grid in the
 *   turned frame: roof 50.4-50.5 m NAVD88 at the two ends rising to 51.5 at
 *   midspan (x -74, JCW frame), a parabola; the eave edges at y 3.2-3.3 and
 *   17.8-17.9 (14.6 m over the eaves; OSM's south edge is 0.9 m further
 *   south, the lidar wins); bracket bumps along both eaves about every 6 m.
 *   Webster Street under it 41.4-41.9 m.
 * - Published: Japan Center opened 28 March 1968, Minoru Yamasaki with
 *   Yoshiro Taniguchi (Wikipedia, "Japantown, San Francisco").
 * - Photos (all EVIDENCE): "Webster Street footbridge at Geary Boulevard,
 *   December 2020.jpg" (Pi.1415926535, CC BY-SA 4.0), the whole south side
 *   from Geary; Flickr 206312001 "Skyway in the Japan Center, Japantown"
 *   (Ken Lund, 2006, CC BY-SA 2.0), the side and soffit from below, the
 *   knee brackets and eave; Flickr 15762184395 "Japantown San Francisco"
 *   (Wilson Hui, CC BY 2.0), the north side at night; Flickr 41121385794
 *   "20252 Bridge Webster" (mliu92, CC BY-SA 2.0), the interior.
 * Estimated from the photos (scaled by the lidar roof): the soffit 4.9 m at
 *   midspan and 3.8 at the ends over the base (OSM min_height 4), the layer
 *   heights (edge beam 1.6, white panels 1.15, rail 0.45, clerestory 1.4,
 *   roof slab 0.7), the eave overhang (1.1 m past the walls), the clerestory's pale grey glass (blinds drawn in every daylight photo, so the lighter window variant), post and
 *   bracket sizes, the soffit's pale concrete, the two panels per bay.
 * Doubts: the north side is seen only at night; drawn as the south side.
 *   The roof's finish is not seen in any photo (drawn as Japan Center West's
 *   weathered white). OSM's "roof:shape round" is read as the camber the
 *   lidar and the 2020 photo show; the roof is flat across.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'

const BEARING = 350.7
const ANCHOR = { lng: -122.4313115, lat: 37.7850899 }
const ELEVATION = 3.8
const XW = -17.8, XE = 17.87 // the Kinokuniya Building's and Japan Center West's walls
const YC = 0.52 // the bridge's centre line (lidar eaves at 3.25 / 17.85 in the JCW frame)
const HW = 6.2, EAVE = 7.3 // half widths: walls, eave edge
const RISE = 1.0, HALF = (XE - XW) / 2, XM = (XE + XW) / 2
const camber = (x: number) => RISE * (1 - ((x - XM) / HALF) ** 2)
// layer tops over the soffit
const L_BEAM = 1.6, L_PANEL = 2.75, L_RAIL = 3.2, L_GLASS = 4.6, L_ROOF = 5.3

function build(D: boolean) {
  const wall = new Part(), frame = new Part(), roof = new Part(), win = new Part(), soffit = new Part()
  const q = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const g = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] >= 0) p.quad(a, b, c, d)
    else p.quad(a, d, c, b)
  }
  // stations along the span: enough to make the camber smooth
  const NS = D ? 24 : 12
  const xs = Array.from({ length: NS + 1 }, (_, i) => XW + ((XE - XW) * i) / NS)
  /** A band on one side (sy = -1 south, +1 north) at offset `y` from the centre line, z from z0 to z1 over the soffit, following the camber. */
  const band = (p: Part, sy: number, y: number, z0: number, z1: number, xa = XW, xb = XE) => {
    const pts = [xa, ...xs.filter((x) => x > xa + 1e-6 && x < xb - 1e-6), xb]
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], Y = YC + sy * y
      q(p, [a, Y, camber(a) + z0], [b, Y, camber(b) + z0], [b, Y, camber(b) + z1], [a, Y, camber(a) + z1], [0, sy, 0])
    }
  }
  /** A horizontal-ish surface between offsets y0..y1 at height z over the soffit, facing up or down. */
  const sheet = (p: Part, ya: number, yb: number, z: number, up: boolean) => {
    for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i], b = xs[i + 1]
      q(p, [a, YC + ya, camber(a) + z], [b, YC + ya, camber(b) + z], [b, YC + yb, camber(b) + z], [a, YC + yb, camber(a) + z], [0, 0, up ? 1 : -1])
    }
  }
  /** A box hanging on one side at station x (width w along x), from offset y0 to y1 outward, z0..z1 over the soffit at x. */
  const block = (p: Part, x: number, w: number, sy: number, y0: number, y1: number, z0: number, z1: number, top = true) => {
    const c = camber(x), a = x - w / 2, b = x + w / 2
    const Y0 = YC + sy * y0, Y1 = YC + sy * y1
    q(p, [a, Y1, c + z0], [b, Y1, c + z0], [b, Y1, c + z1], [a, Y1, c + z1], [0, sy, 0])
    q(p, [a, Y0, c + z0], [a, Y1, c + z0], [a, Y1, c + z1], [a, Y0, c + z1], [-1, 0, 0])
    q(p, [b, Y0, c + z0], [b, Y1, c + z0], [b, Y1, c + z1], [b, Y0, c + z1], [1, 0, 0])
    q(p, [a, Y0, c + z0], [b, Y0, c + z0], [b, Y1, c + z0], [a, Y1, c + z0], [0, 0, -1])
    if (top) q(p, [a, Y0, c + z1], [b, Y0, c + z1], [b, Y1, c + z1], [a, Y1, c + z1], [0, 0, 1])
  }

  for (const sy of [-1, 1]) {
    // the dark edge beam, white panel band, dark rail; glazed clerestory set
    // 0.3 m back under the eave
    band(frame, sy, HW, 0, L_BEAM)
    band(wall, sy, HW, L_BEAM, L_PANEL)
    band(frame, sy, HW, L_PANEL, L_RAIL)
    band(frame, sy, HW - 0.3, L_RAIL, L_GLASS)
    band(win, sy, HW - 0.25, L_RAIL + 0.08, L_GLASS - 0.08)
    sheet(frame, sy < 0 ? -HW : HW - 0.3, sy < 0 ? -(HW - 0.3) : HW, L_RAIL, true) // the rail's top
    // the eave: a dark fascia, its soffit
    band(frame, sy, EAVE, L_GLASS, L_ROOF)
    sheet(soffit, sy < 0 ? -EAVE : HW - 0.3, sy < 0 ? -(HW - 0.3) : EAVE, L_GLASS, false)
    // a chamfered top edge on the fascia
    for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i], b = xs[i + 1]
      const Yo = YC + sy * EAVE, Yi = YC + sy * (EAVE - 0.25)
      q(frame, [a, Yo, camber(a) + L_ROOF], [b, Yo, camber(b) + L_ROOF], [b, Yi, camber(b) + L_ROOF + 0.2], [a, Yi, camber(a) + L_ROOF + 0.2], [0, sy, 1])
    }
    // posts with knee brackets to the eave, six bays
    for (let k = 0; k <= 6; k++) {
      const x = XW + ((XE - XW) * k) / 6
      const xc = k === 0 ? x + 0.3 : k === 6 ? x - 0.3 : x
      block(frame, xc, 0.6, sy, HW - 0.05, HW + 0.35, 0, L_GLASS)
      block(frame, xc, 0.5, sy, HW + 0.35, EAVE - 0.05, L_GLASS - 0.85, L_GLASS, false)
      if (D) block(frame, xc, 0.4, sy, HW + 0.35, HW + 0.75, L_GLASS - 1.6, L_GLASS - 0.85, false)
      if (D && k < 6) {
        // a post between the two white panels of each bay, and the clerestory's mullions
        const xm = x + (XE - XW) / 12
        block(frame, xm, 0.22, sy, HW - 0.05, HW + 0.12, L_BEAM, L_PANEL, false)
        for (let m = 1; m < 6; m++) {
          const xq = x + ((XE - XW) / 6) * (m / 6)
          block(frame, xq, 0.1, sy, HW - 0.3, HW - 0.15, L_RAIL, L_GLASS, false)
        }
      }
    }
  }
  // the roof and the soffit
  sheet(roof, -(EAVE - 0.25), EAVE - 0.25, L_ROOF + 0.2, true)
  sheet(soffit, -HW, HW, 0, false)
  // ends against the two buildings (hidden in their walls; closed for other readers)
  for (const [x, sx] of [[XW, -1], [XE, 1]] as [number, number][]) {
    const c = camber(x)
    q(frame, [x, YC - EAVE, c], [x, YC + EAVE, c], [x, YC + EAVE, c + L_ROOF + 0.2], [x, YC - EAVE, c + L_ROOF + 0.2], [sx, 0, 0])
  }
  return { wall, frame, roof, win, soffit }
}

async function write(D: boolean) {
  const { wall, frame, roof, win, soffit } = build(D)
  const parts = [
    { part: wall, material: finish('jcw-panel', 0xf3f1eb) },
    { part: frame, material: finish('jcw-frame', 0x5d6064) },
    { part: roof, material: finish('jcw-roof', 0xe4e2db) },
    { part: win, material: windowVariant(2, 0xa9bccb) },
    { part: soffit, material: finish('bridge-soffit', 0xc9c4b8) },
  ]
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  const cap = D ? 40000 : 5000
  if (triangles > cap) throw new Error(`Triangle budget exceeded: ${triangles} > ${cap}`)
  const glb = writeGlb('Webster Street Bridge', parts, {
    license: 'CC0-1.0', bearing: BEARING, elevation: ELEVATION, anchor: [ANCHOR.lat, ANCHOR.lng], height: RISE + L_ROOF + 0.2,
    frame: 'Y up, -Z north, +X east, metres; origin at the soffit end, elevation 3.8 over the ground anchor',
    replaces: ['way/148481441', 'way/996538299'],
  })
  const max = D ? 1_500_000 : 256_000
  if (glb.length > max) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/sf-webster-street-bridge${D ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

if (import.meta.main) {
  await write(false)
  await write(true)
}
