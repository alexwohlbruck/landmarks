/**
 * Irwin Belk Complex (Irwin Belk Stadium, Eddie C. McGirt Field), Johnson C.
 * Smith University, Charlotte, 2003; 4,500 seats. Procedural, CC0-1.0.
 *   bun generators/clt-irwin-belk-stadium.ts
 *
 * Frame: turned to bearing 331.3°, the line of the stand's front, so the
 * track's straights run along y and the one grandstand is on the west side.
 * Anchor: OSM centre of way/1273967346. Heights in the code
 * are above 0.3 m under the track; writing the model raises them by 3.2 m,
 * because z = 0 is the lowest ground touched, at the east masts' feet on the
 * creek bank. elevation 0. The hill behind the stand is about 5 m above the
 * track and an entrance bridge crosses the gap to it.
 *
 * Identity: one long pale concrete grandstand in two tiers with a cross
 * wall between; behind it a building with two stair towers, a press box in
 * the middle and a taller entrance tower at the end of the bridge; five
 * floodlight masts and a scoreboard round the track.
 *
 * Evidence
 * - OSM: way/1273967314 (the stand, symmetrical about y = -23.1),
 *   way/1273967315 (the bridge), way/1273967351 (the scoreboard).
 * - Lidar, USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019 (flown 2016), 1 m:
 *   all heights. Front wall 3.2; lower tier to 6.2; upper tier 8.8 to 12.6;
 *   back parapet 14.3; press box 16.4; stair towers 16.5 and 18.8; entrance
 *   tower 21.6; masts 28.4 (30.5 at the back); scoreboard top 15.4.
 * - NAIP (USGS): plan, near-white concrete, the joint between the tiers.
 * - Wikipedia and stadiumjourney.com: 2003, 4,500 seats, a single grandstand
 *   on the southwest sideline.
 * Doubts: no openly licensed photo of this stadium was found, from any side.
 * The massing is measured, the finishes are not: walls are drawn in the
 * palette's plain stone, and the back facade has no windows or doors because
 * nothing shows where they are. Inferred: the press box glazing toward the
 * field, the openings in the wall between the tiers (dark gaps in NAIP).
 * Left out: the track and field, the bull statue (no photo), the tents.
 */
import { Part } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { block, endWall, mast, panel, quad, railing, rake, subdivide, wall, writeLod, type Pair, type XY } from './clt-stadium-kit'

const Y0 = -75.5, Y1 = 29.3, YC = (Y0 + Y1) / 2
const sym = (d: number) => [YC - d, YC + d] as const // distances from the axis

async function build(D: boolean) {
  const conc = new Part(), stone = new Part(), bench = new Part(), roof = new Part(), win = new Part(), lamp = new Part(), steel = new Part()
  const tier = (xf: number, xb: number): Pair[] => subdivide([{ f: [xf, Y0], b: [xb, Y0] }, { f: [xf, Y1], b: [xb, Y1] }], 11.6)
  const lower = tier(-43.1, -50.6), upper = tier(-53, -61.2), inner = (P: Pair[]) => (i: number) => i > 0 && i < P.length - 1
  // lower tier
  rake(lower, 3.2, () => 6.2, () => bench, D ? 8 : 0, conc, inner(lower))
  wall(conc, lower.map((p) => p.f), 0, () => 3.4, 1)
  // the cross wall with its openings, and the aisle on top
  quad(conc, [[-50.6, Y0, 6.2], [-50.6, Y1, 6.2], [-50.6, Y1, 8.8], [-50.6, Y0, 8.8]], [1, 0, 0])
  for (let i = 0; i < 9; i++) { const c = 11.6 * (i + 0.5) + 0.2; panel(win, [-50.6, Y0], [-50.6, Y1], c - 1.1, c + 1.1, 6.25, 8.4) }
  quad(conc, [[-50.6, Y0, 8.8], [-50.6, Y1, 8.8], [-53, Y1, 8.8], [-53, Y0, 8.8]], [0, 0, 1])
  // upper tier
  rake(upper, 8.9, () => 12.6, () => bench, D ? 9 : 0, conc, inner(upper))
  quad(conc, [[-53, Y0, 8.8], [-53, Y1, 8.8], [-53, Y1, 8.9], [-53, Y0, 8.9]], [1, 0, 0])
  quad(conc, [[-61.2, Y0, 12.6], [-61.2, Y1, 12.6], [-61.9, Y1, 12.6], [-61.9, Y0, 12.6]], [0, 0, 1])
  // ends
  for (const [q, s] of [[0, -1], [1, 1]] as const) {
    const y = q ? Y1 : Y0
    endWall(stone, { f: [-43.1, y], b: [-50.6, y] }, 0, 3.4, 6.2, [0, s, 0])
    endWall(stone, { f: [-50.6, y], b: [-53, y] }, 0, 8.8, 8.8, [0, s, 0])
    endWall(stone, { f: [-53, y], b: [-61.9, y] }, 0, 8.9, 12.9, [0, s, 0])
  }
  // the back wall and parapet
  block(stone, -62.4, Y0, -61.9, Y1, 0, 14.0, conc); block(conc, -62.5, Y0 - 0.05, -61.8, Y1 + 0.05, 14.0, 14.3)

  // the building behind: a middle block between two stair towers, symmetrical
  const [ma, mb] = sym(20.7)
  block(stone, -65.3, ma, -62.4, mb, 0, 13.1, roof); block(conc, -65.45, ma, -65.0, mb, 13.1, 14.4)
  block(stone, -66.4, ma, -65.3, mb, 0, 9.2, conc)
  for (const s of [-1, 1]) {
    const a = YC + s * 20.7, b = YC + s * 30.5, c = YC + s * 24.2
    block(stone, -66.8, Math.min(a, b), -61.2, Math.max(a, b), 0, 16.1, roof); block(conc, -66.95, Math.min(a, b) - 0.1, -61.1, Math.max(a, b) + 0.1, 16.1, 16.5, roof)
    block(stone, -66.8, Math.min(a, c), -62.5, Math.max(a, c), 16.5, 18.4, roof); block(conc, -66.95, Math.min(a, c) - 0.1, -62.4, Math.max(a, c) + 0.1, 18.4, 18.8, roof)
  }
  // the press box over the back rows
  const [pa, pb] = sym(10.4)
  block(stone, -65.2, pa, -59.4, pb, 11.8, 13.5); block(win, -65.1, pa + 0.1, -59.5, pb - 0.1, 13.5, 15.6); block(conc, -65.4, pa - 0.2, -59.1, pb + 0.2, 15.6, 16.4, roof, true)
  const n = D ? 9 : 5
  for (let i = 0; i <= n; i++) panel(conc, [-59.5, pa + 0.1], [-59.5, pb - 0.1], Math.max(0, (20.6 * i) / n - 0.13), Math.min(20.6, (20.6 * i) / n + 0.13), 13.5, 15.6, 0.06)
  // the entrance tower and its bridge from the hill
  const [ta, tb] = sym(2.3)
  block(stone, -68.8, ta, -64.3, tb, 0, 20.9, roof); block(conc, -69.1, ta - 0.3, -64, tb + 0.3, 20.9, 21.6, roof, true)
  block(conc, -76, YC - 4.6, -66.4, YC + 4.6, 4.3, 5.1, conc, true)
  for (const y of [YC - 4.6, YC + 4.3]) block(conc, -76, y, -66.4, y + 0.3, 5.1, 6.1)

  // scoreboard on two posts north-east of the track (OSM line, lidar top)
  {
    const a: XY = [47.5, 48.9], b: XY = [36.9, 56.4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m: XY = [u[1], -u[0]]
    const at = (s: number, d: number): XY => [a[0] + u[0] * s + m[0] * d, a[1] + u[1] * s + m[1] * d]
    // the face looks south-west, down the field: left of a -> b
    const bx = (s0: number, s1: number, d0: number, d1: number, z0: number, z1: number, p: Part) => {
      const poly: XY[] = [at(s0, d0), at(s1, d0), at(s1, d1), at(s0, d1)]
      for (const z of [z0]) quad(p, poly.map((q) => [q[0], q[1], z]) as [any, any, any, any], [0, 0, -1])
      wall(p, [poly[0], poly[3], poly[2], poly[1], poly[0]], z0, () => z1, m[0] * u[1] - m[1] * u[0] > 0 ? -1 : 1)
      wall(p, [poly[0], poly[3], poly[2], poly[1], poly[0]], z0, () => z1, m[0] * u[1] - m[1] * u[0] > 0 ? 1 : -1)
      quad(p, poly.map((q) => [q[0], q[1], z1]) as [any, any, any, any], [0, 0, 1])
    }
    bx(0, L, -0.5, 0.5, 8.4, 15.4, steel)
    panel(win, at(L, -0.5), at(0, -0.5), 1, L - 1, 9.2, 13.4, 0.06)
    for (const s of [2.5, L - 3.1]) bx(s, s + 0.6, -0.3, 0.3, 0, 8.4, steel)
  }
  if (D) {
    railing(steel, [[-43.2, Y0], [-43.2, Y1]], () => 3.4, 3.5)
    railing(steel, [[-50.7, Y0], [-50.7, Y1]], () => 8.8, 3.5)
  }
  for (const [x, y] of [[-44.8, 34], [-44.8, -78]] as XY[]) mast(roof, lamp, [x, y], [10, YC], 0, 28.4, D)
  for (const [x, y] of [[61.3, -55.6], [60.9, 7.9]] as XY[]) mast(roof, lamp, [x, y], [0, y], 0, 28.4, D)
  mast(roof, lamp, [-67.3, -32.6], [0, -32.6], 0, 30.5, D, 6.6)

  if (!D) stone.take(conc) // the low model's six materials: the two pale tones share one
  await writeLod('clt-irwin-belk-stadium', 'Irwin Belk Stadium', [
    { part: conc, material: finish('belk-concrete', 0xe9e4da) },
    { part: stone, material: PALETTE.stone },
    { part: bench, material: finish('belk-bench', 0xcfd2d2) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: lamp, material: FLOODLIGHT },
    { part: steel, material: finish('belk-steel', 0x59616a) },
  ], { bearing: 331.3, osm: 'way/1273967314', height: 33.7 }, D, 3.2)
}
if (import.meta.main) { await build(false); await build(true) }
