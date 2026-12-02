/**
 * Kansai International Airport control tower (Osaka Civil Aviation Bureau,
 * Kansai Airport Office; completed December 1992, Yasui Architects &
 * Engineers) — procedural, CC0-1.0, no textures.
 *
 *   bun generators/osaka-kansai-control-tower.ts
 *
 * Which building: OSM has no aeroway=tower or named tower on the island.
 * The tower stands at the north-east end of the bureau's office building
 * (way/385684371, height=40, its two round stair cores drawn as stubs),
 * joined to it by two skybridges; the untagged square way/529106758
 * (building=yes, 20 x 20 m) 10 m beyond the office's north-east end is its
 * plinth. Identity from the photos: every one shows the tower at the
 * office's north-east end, linked by two bridges, and the office's round
 * cores match the OSM stubs. The office itself is not drawn.
 *
 * Map frame: x and y in metres turned to bearing 51 (the office's and the
 * plinth's long axis, and Terminal 1's wing), z up. Anchor: the centroid of
 * way/529106758 (135.2390079, 34.4332634). y = 0 is the ground.
 *
 * Evidence
 * - OSM: way/529106758 (plinth), way/385684371 (the office, for the bridges'
 *   far end: its north-east face at y = -19.6).
 * - Height: about 86 m to the radome (the lead's brief; not found in a
 *   published source). Photo-scaled from
 *   Kansai_International_Airport_Control_Tower.JPG against the office
 *   (height=40 in OSM to its roof drum): 85 m to the radome top. Used 86.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Kansai_International_Airport_Control_Tower.JPG, "Own work" (uploader),
 *     CC BY-SA 3.0 (side-on from the apron: the open square frame with a
 *     ring beam every storey round a glazed core, legs splaying to the
 *     plinth, the white top block with window bands, dark cab, radome; two
 *     bridges to the office at about 19 and 28 m);
 *   Kansai_Control_Tower_1.jpg and Kansai_Control_Tower_2.jpg, Kekero,
 *     CC BY-SA 3.0 (from the landside road: the splayed legs, the frame's
 *     depth, the bridges);
 *   Kansai_International_Airport_Control_Tower_20160621.jpg, KishujiRapid,
 *     CC BY-SA 4.0 (the same side as the first, in sun);
 *   MLIT_KIX_Office_and_Control_Tower_20110114-001.jpg, J o, CC BY-SA 3.0
 *     (the frame's blue-green core glass);
 *   Air_Traffic_Control_Tower_@_KIX_RJBB_(460269057).jpg, Hideyuki KAMON,
 *     CC BY-SA 2.0 (the head from the terminal).
 * - Proportions scaled from the first photo (estimated): frame 15 m square
 *   on 1.2 m corner columns, a ring beam each 4.3 m storey from 13 to 67 m,
 *   core 9 m square; legs splaying from 15 m at 13 m to the 20 m plinth,
 *   plinth 4.5 m; top block 67-75 m, cab glass 75-79 m under an
 *   overhanging roof to 80 m, drum to 81.6 m, radome 4.4 m.
 * - Colours: pale grey steel frame and top block, pale blue-grey core glass
 *   (a light window variant, as the glass reads light in daylight),
 *   dark cab glass, white radome.
 * Doubts: the floor slabs behind the ring beams are drawn only in the
 *   detail model; the bridges' widths are
 *   estimated; the back (north-east) face is seen only obliquely.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE } from './palette'
import { lathe, cap, walls, type XY } from './clt-terminal'
import { writeModel } from './la-lax-tom-bradley-terminal'

export const ANCHOR = { lng: 135.2390079, lat: 34.4332634 }
export const BEARING = 51

const sq = (h: number, z: number, cx = 0, cy = 0): V3[] => [[cx + h, cy - h, z], [cx + h, cy + h, z], [cx - h, cy + h, z], [cx - h, cy - h, z]]
const box = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, bottom = false) => {
  const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  walls(p, r, z0, z1); cap(p, r, z1); if (bottom) cap(p, r, z0, false)
}
/** A square bar from P to Q, w wide. */
function bar(p: Part, P: V3, Q: V3, w: number) {
  const d = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]], L = Math.hypot(d[0], d[1], d[2])
  const t: V3 = [d[0] / L, d[1] / L, d[2] / L]
  const ref: V3 = Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
  const nz = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l] }
  const s = nz([t[1] * ref[2] - t[2] * ref[1], t[2] * ref[0] - t[0] * ref[2], t[0] * ref[1] - t[1] * ref[0]])
  const q = nz([t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]])
  const h = w / 2
  const ring = (C: V3) => [[h, h], [-h, h], [-h, -h], [h, -h]].map(([a, b]) => [C[0] + s[0] * a + q[0] * b, C[1] + s[1] * a + q[1] * b, C[2] + s[2] * a + q[2] * b] as V3)
  const r0 = ring(P), r1 = ring(Q)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(r0[i], r0[j], r1[j], r1[i]); p.quad(r0[i], r1[i], r1[j], r0[j]) }
}

export function build(detail: boolean) {
  const steel = new Part(), core = new Part(), glass = new Part(), white = new Part(), roof = new Part(), base = new Part()
  const F = 7.5, Z0 = 13, ZF = 67, STEP = 4.3
  // --- plinth (OSM 20 x 20 m) with a chamfered top edge
  base.loft([sq(10, 0), sq(10, 4.0), sq(9.5, 4.5)]); roof.cap(sq(9.5, 4.5), true)
  // --- the glazed core, plinth to the top block
  core.loft([sq(4.5, 4.5), sq(4.5, ZF)])
  // --- splayed legs: from the plinth's corners up to the frame's corners
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    bar(steel, [sx * 9.0, sy * 9.0, 4.5], [sx * F, sy * F, Z0 + 0.6], 1.4)
    if (detail) bar(steel, [sx * 4.6, sy * 4.6, 4.5], [sx * (F - 0.6), sy * (F - 0.6), Z0], 0.8) // inner brace
    // corner column, frame base to the top block
    box(steel, sx * F - 0.6, sy * F - 0.6, sx * F + 0.6, sy * F + 0.6, Z0, ZF)
  }
  // --- ring beams: every storey, each a band round the frame (the detail model adds the floor slabs)
  const every = 1
  for (let k = 0, z = Z0; z < ZF - 1; k++, z += STEP) {
    if (k % every) continue
    const t = 0.7
    // four beams between the corner columns
    box(steel, -F + 0.6, -F - 0.4, F - 0.6, -F + 0.4, z - t, z)
    box(steel, -F + 0.6, F - 0.4, F - 0.6, F + 0.4, z - t, z)
    box(steel, -F - 0.4, -F + 0.6, -F + 0.4, F - 0.6, z - t, z)
    box(steel, F - 0.4, -F + 0.6, F + 0.4, F - 0.6, z - t, z)
    if (detail) { // the floor slab between frame and core
      box(steel, -F + 0.4, -F + 0.4, -4.5, F - 0.4, z - 0.25, z)
      box(steel, 4.5, -F + 0.4, F - 0.4, F - 0.4, z - 0.25, z)
    }
  }
  // --- the top block: white, with two glazed bands, bevelled at the top
  white.loft([sq(F + 0.6, ZF), sq(F + 0.6, 74.5), sq(F + 0.1, 75)])
  white.cap(sq(F + 0.6, ZF), false)
  white.cap(sq(F + 0.1, 75), true) // the cab stands on it
  for (let f = 0; f < 4; f++) {
    const a = (f * Math.PI) / 2, n: XY = [Math.cos(a), Math.sin(a)], u: XY = [-n[1], n[0]]
    for (const [z0, z1] of [[68.6, 70.4], [71.6, 73.4]]) {
      const P = (s: number, z: number): V3 => [n[0] * (F + 0.66) + u[0] * s, n[1] * (F + 0.66) + u[1] * s, z]
      core.quad(P(-6.2, z0), P(6.2, z0), P(6.2, z1), P(-6.2, z1))
    }
  }
  // --- the cab: octagonal dark glass leaning out, overhanging white roof, drum, radome
  const seg = 8, a0 = Math.PI / 8
  lathe(glass, 0, 0, [[6.4, 75], [7.0, 79]], seg, a0)
  lathe(white, 0, 0, [[7.0, 79], [7.6, 79], [7.6, 79.8], [7.3, 80.1], [3.0, 80.1]], seg, a0)
  lathe(white, 0, 0, [[3.0, 80.1], [3.0, 81.6], [0.01, 81.6]], detail ? 16 : 10)
  const R = 2.2, C = 83.8, nn = detail ? 10 : 6
  lathe(white, 0, 0, Array.from({ length: nn + 1 }, (_, i) => { const a = -Math.PI / 2 + (Math.PI * i) / nn; return [Math.max(0.01, R * Math.cos(a)), C + R * Math.sin(a)] as XY }), detail ? 20 : 10)
  // --- the two skybridges to the office's north-east face (y = -19.6)
  for (const [z0, z1] of [[18.2, 21.4], [26.8, 30.0]]) {
    box(steel, -5.0, -19.6, -0.6, -F + 0.2, z0, z1, true)
    const P = (x: number, y: number, z: number): V3 => [x, y, z]
    for (const [x, sgn] of [[-5.06, -1], [-0.54, 1]] as [number, number][]) {
      const A = P(x, -19.0, z0 + 0.6), B = P(x, -F - 0.2, z0 + 0.6), Cc = P(x, -F - 0.2, z1 - 0.6), D = P(x, -19.0, z1 - 0.6)
      if (sgn > 0) core.quad(A, B, Cc, D); else core.quad(B, A, D, Cc)
    }
  }
  const mats: Array<{ part: Part; material: MaterialSpec }> = [
    { part: steel, material: finish('kix-tower-steel', 0xd3d6d6) },
    { part: core, material: { name: 'window', color: 0x9db8c6, roughness: 0.35 } },
    { part: glass, material: { name: 'glass', color: 0x4f5d68, roughness: 0.3 } },
    { part: white, material: PALETTE.trim },
    { part: roof, material: PALETTE.roof },
    { part: base, material: finish('kix-tower-base', 0xb7babb) },
  ]
  return mats
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 86 }
  await writeModel('osaka-kansai-control-tower.glb', 'Kansai International Airport Control Tower', build(false), { ...o, maxTris: 5000, maxBytes: 250_000 })
}
