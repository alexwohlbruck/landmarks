/**
 * The Manor House at Graylyn, Winston-Salem (Luther Lashmit for Northup &
 * O'Brien, completed 1932): procedural, CC0-1.0.
 * bun generators/wsnc-graylyn.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 2.7, the axis of
 * OSM way/31307785 ("The Manor House"). Origin: that outline's centroid
 * (-80.283257, 36.118467). Way/1527306236 is the whole estate, and the Mews,
 * the cottage and the other buildings to the south and east stand apart; none
 * of them is drawn, nor is the open square terrace by the north-east wing.
 *
 * Measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017) at 0.5 m:
 * the eaves, ridges and roof decks, the tower, most chimneys and the flat
 * south block. Heights in the code are lidar metres above 280.17 m; B is the
 * lowest ground at the walls (the garden court, about 2 m below the drive).
 *
 * Photos (evidence):
 *  1 https://commons.wikimedia.org/wiki/File:Graylyn.jpg, Selleg17, CC BY-SA 4.0 (the whole east front)
 *  2 https://commons.wikimedia.org/wiki/File:Graylyn_2.jpg, Selleg17, CC BY-SA 4.0 (door and tower)
 *  3 https://commons.wikimedia.org/wiki/File:Graylyn_Manor_house.jpg, Graylynestate, CC BY-SA 3.0 (from above)
 *  4 https://commons.wikimedia.org/wiki/File:Graylyn_exterior_ca1932.jpg, unknown, CC BY 4.0 (from the lawn)
 *  5 https://www.flickr.com/photos/tulio22/79465775/, vincelaconte, CC BY-SA 2.0 (north-east wing)
 *  6 https://www.flickr.com/photos/tulio22/79465162/, vincelaconte, CC BY-SA 2.0 (from the south-east)
 * Roof plan, dormers and chimneys: NC OneMap state orthophotos (terms: free
 * and unrestricted use). Look-only: none.
 *
 * Estimated: window places along the front come from photo 1, a panorama, so
 * they may be off by half a metre. No open photo shows the garden (west) or
 * north sides: their roofs, dormers and chimneys are measured, and their
 * windows repeat the front's rhythm. The flat south block has no open photo
 * and its walls are left plain. The service block's roofs behind the
 * north-east wing are simplified. Left out: downpipes, urns, the flag, the
 * window shutters of photos 3 and 5 (gone by photo 1, 2019).
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type Fr, type Wall, P, W, arch, block, box, column, frame, hip, panel, poly, prism, sub, wall, writeBoth } from './wsnc-reynolda-house'

const B = 3.45 // lidar metres (above 280.17) of the model's y = 0
const EAVE = 13.8, DECK = 20.4

export function build(detail: boolean) {
  const stone = new Part(), slate = new Part(), trim = new Part(), brick = new Part(), win = new Part(), oak = new Part()
  const F = frame(0, 0, 0, B)

  /** A sash window in a pale stone frame. */
  const sash = (w: Wall, u: number, z0: number, z1: number, wd = 1.0, lights = 1) => {
    const h = wd / 2
    panel(trim, w, u - h - 0.14, u + h + 0.14, z0 - 0.16, z1 + 0.12, 0.025)
    for (let i = 0; i < lights; i++) {
      const a = u - h + (wd * i) / lights + (i ? 0.06 : 0), b = u - h + (wd * (i + 1)) / lights - (i < lights - 1 ? 0.06 : 0)
      panel(win, w, a, b, z0, z1, 0.05)
      if (!detail) continue
      panel(trim, w, a, b, (z0 + z1) / 2 - 0.04, (z0 + z1) / 2 + 0.04, 0.065)
      panel(trim, w, (a + b) / 2 - 0.025, (a + b) / 2 + 0.025, z0, z1, 0.06)
    }
    if (detail) block(trim, w, u - h - 0.2, u + h + 0.2, z0 - 0.26, z0 - 0.1, 0.12)
  }
  /** A round-headed dormer: its front stands at x = 0 of `f`, which runs back into the roof. */
  const roundDormer = (f: Fr, z0: number, depth = 2.6) => {
    const r = 0.62, zs = z0 + 1.5, n = detail ? 10 : 6
    const prof: [number, number][] = [[-r, z0 - 0.5], [r, z0 - 0.5]]
    for (let i = 0; i <= n; i++) prof.push([r * Math.cos((Math.PI * i) / n), zs + r * Math.sin((Math.PI * i) / n)])
    prism(f, prof, 0, depth, [null, slate, ...Array(n).fill(slate), slate], trim, null)
    arch(win, wall(f, 0, r, 0, -r), r, 0.4, z0 + 0.2, zs, 0.04, n)
    if (detail) {
      const w = wall(f, 0, r, 0, -r)
      panel(trim, w, r - 0.4, r + 0.4, z0 + 0.95, z0 + 1.02, 0.055)
      panel(trim, w, r - 0.025, r + 0.025, z0 + 0.2, zs + 0.38, 0.05)
    }
  }
  /** A small square-headed dormer with a hipped top, as on the low end of the north-east wing. */
  const squareDormer = (f: Fr, z0: number, depth = 2.4) => {
    box(trim, f, 0, depth, -0.6, 0.6, z0 - 0.5, z0 + 1.5, { top: null })
    hip(slate, f, [-0.12, depth, -0.72, 0.72], z0 + 1.55, [0.75, depth, 0, 0], z0 + 2.15, trim, 0.12)
    const w = wall(f, 0, 0.6, 0, -0.6)
    panel(win, w, 0.2, 1.0, z0 + 0.1, z0 + 1.3, 0.04)
    if (detail) { panel(trim, w, 0.2, 1.0, z0 + 0.67, z0 + 0.73, 0.055); panel(trim, w, 0.575, 0.625, z0 + 0.1, z0 + 1.3, 0.05) }
  }
  /** A tall brick stack with a corbelled head and clay pots. */
  const chimney = (f: Fr, x: number, y: number, lx: number, ly: number, z0: number, z1: number) => {
    const a = lx / 2, b = ly / 2
    box(brick, f, x - a, x + a, y - b, y + b, z0, z1 - 1.0, { top: null })
    box(brick, f, x - a - 0.1, x + a + 0.1, y - b - 0.1, y + b + 0.1, z1 - 1.0, z1 - 0.35, { bottom: true })
    const n = 3, long = lx > ly
    if (detail) for (let i = 0; i < n; i++) { // pots, and the flue ribs down the shaft
      const t = ((i - 1) * Math.max(lx, ly)) / 3.1, px = x + (long ? t : 0), py = y + (long ? 0 : t)
      column(brick, f, px, py, 0.17, 0.14, z1 - 0.35, z1 + 0.15, 8)
      const top = Array.from({ length: 8 }, (_, k) => P(f, px + 0.14 * Math.cos((Math.PI * k) / 4), py + 0.14 * Math.sin((Math.PI * k) / 4), z1 + 0.15))
      brick.cap(top, true)
      if (long) box(brick, f, px - 0.16, px + 0.16, y - b - 0.09, y + b + 0.09, z0, z1 - 1.0, { top: null })
      else box(brick, f, x - a - 0.09, x + a + 0.09, py - 0.16, py + 0.16, z0, z1 - 1.0, { top: null })
    }
    else box(brick, f, x - a * 0.7, x + a * 0.7, y - b * 0.7, y + b * 0.7, z1 - 0.35, z1 + 0.1)
  }
  /** A big round arch glazed as a doorway, with a ring of voussoirs. */
  const archway = (w: Wall, u: number, r: number, z0: number, zs: number) => {
    const n = detail ? 12 : 8
    arch(trim, w, u, r + 0.35, z0, zs, 0.025, n)
    arch(win, w, u, r, z0, zs, 0.045, n)
    panel(trim, w, u - r, u + r, zs - 0.12, zs + 0.06, 0.06)
    if (detail) for (const o of [-0.5, 0.5]) panel(trim, w, u + o * r - 0.05, u + o * r + 0.05, z0, zs, 0.06)
  }

  // ------------------------------------------------- the main range, north-south
  const XW = -11.35, XE = 3.05, YS = -24.7, YN = 15.2
  box(stone, F, XW, XE, -20, YN, 0, EAVE - 0.25, { top: null })
  hip(slate, F, [XW - 0.35, XE + 0.35, YS, YN + 0.35], EAVE, [-5.7, -2.2, -18.6, 9.4], DECK, trim)
  // the lightwell of plant on the deck, behind a low kerb
  box(slate, F, -5.3, -2.6, -18.0, 8.4, DECK - 0.1, DECK + 0.4)
  // the bay at its south end stands a little forward
  box(stone, F, 0, XE + 0.35, YS, -15.3, 0, EAVE - 0.25, { top: null })
  box(trim, F, 0, XE + 0.6, YS - 0.2, -15.1, EAVE - 0.25, EAVE, { bottom: true })

  // garden wings either end, and the block south of them
  const garden = (y0: number, y1: number, x: number) => {
    const c = (y0 + y1) / 2
    box(stone, F, x, 0, y0, y1, 0, EAVE - 0.25, { top: null })
    hip(slate, F, [x - 0.35, 2.6, y0 - 0.35, y1 + 0.35], EAVE, [x + 4.6, -2.0, c, c], 18.8, trim)
  }
  garden(-24.35, -14.6, -24.7); garden(5.6, 15.2, -16.5)
  box(stone, F, -6.6, 2.25, -32.0, -24, 0, EAVE - 0.25, { top: null })
  hip(slate, F, [-6.95, 2.6, -32.3, -20], EAVE, [-2.15, -2.05, -28.4, -20], 18.3, trim)
  { // the flat-roofed south block, with a coping
    const x0 = -7.2, x1 = 2.5, y0 = -52.8, y1 = -32.0, z = 13.35, t = 0.4
    box(stone, F, x0, x1, y0, y1, 0, z - 0.2, { top: null })
    for (const [a, b, c, d] of [[x0 - 0.1, x1 + 0.1, y0 - 0.1, y0 + t], [x0 - 0.1, x0 + t, y0 + t, y1], [x1 - t, x1 + 0.1, y0 + t, y1]])
      box(trim, F, a, b, c, d, 12.3, z, { bottom: false })
    trim.cap([P(F, x0, y0, 12.35), P(F, x1, y0, 12.35), P(F, x1, y1, 12.35), P(F, x0, y1, 12.35)], true)
    box(trim, F, -5.2, -1.0, -35.6, -32.0, 12.35, 14.5)
  }
  { // the round stair turret in its angle
    const n = detail ? 16 : 10, c = [-7.6, -32.6]
    column(stone, F, c[0], c[1], 1.6, 1.6, 0, 14.4, n)
    cone(slate, c[0], c[1], 1.85, 14.4, 17.3, n)
  }
  { // the bowed two-storey bay on the south wing
    const n = detail ? 12 : 8
    const pt = (i: number, z: number, g = 0) => { const a = Math.PI + (Math.PI * i) / n; return P(F, -12 + (3 + g) * Math.cos(a), -24.35 + (2.9 + g) * Math.sin(a), z) }
    const c = (z: number) => P(F, -12, -24.35, z)
    for (let i = 0; i < n; i++) {
      stone.quad(pt(i, 0), pt(i + 1, 0), pt(i + 1, 11.1), pt(i, 11.1))
      trim.quad(pt(i, 11.1, 0.12), pt(i + 1, 11.1, 0.12), pt(i + 1, 11.45, 0.12), pt(i, 11.45, 0.12))
      trim.tri(c(11.45), pt(i, 11.45, 0.12), pt(i + 1, 11.45, 0.12))
      trim.tri(c(11.1), pt(i + 1, 11.1, 0.12), pt(i, 11.1, 0.12))
      if (i % 2 === (n / 2) % 2 || n === 8) for (const [z0, z1] of [[6.7, 8.6], [9.2, 10.7]]) {
        const m = (k: number, z: number) => pt(i + k, z, 0.05)
        win.quad(m(0.18, z0), m(0.82, z0), m(0.82, z1), m(0.18, z1))
      }
    }
  }

  function cone(p: Part, x: number, y: number, r: number, z0: number, z1: number, n: number, a0 = 0, f = F) {
    const q = (i: number) => P(f, x + r * Math.cos(a0 + (2 * Math.PI * i) / n), y + r * Math.sin(a0 + (2 * Math.PI * i) / n), z0)
    const top = P(f, x, y, z1), low = P(f, x, y, z0)
    for (let i = 0; i < n; i++) { p.tri(q(i), q(i + 1), top); p.tri(q(i + 1), q(i), low) }
  }

  // ----------------------------------------------------- the east (entrance) front
  const east = wall(F, XE, -20, XE, YN), bay = wall(F, XE + 0.35, YS, XE + 0.35, -15.3)
  const E = (y: number) => y + 20, DOOR = -8.4
  for (const y of [-14.0, -11.6, -5.2, -1.7]) sash(east, E(y), 11.5, 13.0)
  for (const y of [-14.0, -1.9]) sash(east, E(y), 7.0, 8.7)
  sash(east, E(DOOR), 11.75, 13.15, 1.75, 2)
  panel(trim, east, E(DOOR) - 1.35, E(DOOR) + 1.35, 11.4, 13.5, 0.02)
  for (const s of [-1, 1]) sash(east, E(DOOR + s * 3.1), 7.2, 8.7, 0.45)
  if (detail) sash(east, E(-0.6), 7.2, 8.6, 0.3)
  { // the stone doorcase under its scrolled pediment
    const u = E(DOOR), z0 = 5.95
    for (const s of [-1, 1]) {
      block(trim, east, u + s * 1.32 - 0.42, u + s * 1.32 + 0.42, z0, 9.7, 0.45)
      if (detail) block(trim, east, u + s * 1.32 - 0.5, u + s * 1.32 + 0.5, z0, z0 + 0.5, 0.53), block(trim, east, u + s * 1.32 - 0.48, u + s * 1.32 + 0.48, 9.35, 9.7, 0.52)
      // a scroll at each end: a quarter curve rising inwards to a boss
      const n = detail ? 8 : 5, r = 0.95, uo = u + s * 1.95
      const pts = Array.from({ length: n + 1 }, (_, i) => [uo - s * r * (1 - Math.cos((Math.PI / 2) * (i / n))), 10.75 + r * Math.sin((Math.PI / 2) * (i / n))])
      const outer: [number, number][] = pts.map(([a, z]) => [a, z]) as [number, number][]
      const front = outer.map(([a, z]) => W(east, a, z, 0.5)), base = W(east, uo - s * r, 10.75, 0.5)
      for (let i = 0; i < n; i++) {
        const [a, b] = [i, i + 1], ba = W(east, outer[a][0], outer[a][1], 0), bb = W(east, outer[b][0], outer[b][1], 0)
        if (s > 0) { trim.tri(base, front[a], front[b]); trim.quad(front[a], ba, bb, front[b]) }
        else { trim.tri(base, front[b], front[a]); trim.quad(front[b], bb, ba, front[a]) }
      }
      block(trim, east, uo - s * r - 0.01, uo - s * r + 0.01, 10.75, 10.75 + r, 0.5)
    }
    block(trim, east, u - 1.74, u + 1.74, 9.6, 10.35, 0.38)
    if (detail) block(trim, east, u - 0.2, u + 0.2, 9.5, 10.4, 0.52)
    block(trim, east, u - 2.0, u + 2.0, 10.35, 10.75, 0.6)
    block(trim, east, u - 0.75, u + 0.75, 10.75, 11.2, 0.3)
    panel(oak, east, u - 0.9, u + 0.9, z0, 9.6, 0.05)
    panel(win, east, u - 0.75, u + 0.75, 8.55, 9.4, 0.07)
    if (detail) for (const s of [-1, 1]) for (const [a, b] of [[6.2, 7.1], [7.25, 8.3]]) block(oak, east, u + s * 0.42 - 0.27, u + s * 0.42 + 0.27, a, b, 0.09, 0.05)
    // two round steps
    const n = detail ? 14 : 8
    for (const [r, z] of [[3.3, 5.85], [2.75, 6.05]]) for (let i = 0; i < n; i++) {
      const q = (k: number, h: number) => { const a = -Math.PI / 2 + (Math.PI * k) / n; return P(F, XE + 0.72 * r * Math.cos(a), DOOR + r * Math.sin(a), h) }
      trim.quad(q(i, 0), q(i + 1, 0), q(i + 1, z), q(i, z))
      trim.tri(P(F, XE, DOOR, z), q(i, z), q(i + 1, z))
    }
  }
  const S = (y: number) => y - YS
  sash(bay, S(-18.3), 11.4, 13.0, 1.1); sash(bay, S(-22.0), 11.4, 13.0, 1.1)
  archway(bay, S(-19.6), 1.35, 5.9, 7.9)

  // dormers on the slopes: x runs into the roof
  const onEast = (y: number, z = 14.55) => roundDormer(sub(F, XE + 0.35 - (z - EAVE) / 1.2 + 0.1, y, 180), z)
  for (const y of [-19.9, -10.7, -7.1, -3.5]) onEast(y)
  for (const y of [-13.0, -1.6, 3.0]) roundDormer(sub(F, XW - 0.35 + 0.5, y, 0), 14.55)
  for (const x of [-17.9, -12.4, -8.3]) roundDormer(sub(F, x, -24.7 + 0.6, -90), 14.55)
  for (const x of [-19.0, -13.0]) roundDormer(sub(F, x, -14.25 - 0.6, 90), 14.55)
  for (const x of [-8.6, -6.2, -3.8]) roundDormer(sub(F, x, 15.55 - 0.6, 90), 14.55)

  // ---------------------------------------------------- windows of the other sides
  const sides: [Wall, number[]][] = [
    [wall(F, XW, 5.6, XW, -14.6), [2.2, 5.7, 9.2, 12.7, 16.2]],
    [wall(F, 0, -14.6, -24.7, -14.6), [13.8, 17.6, 21.4]],
    [wall(F, -24.7, -14.6, -24.7, -24.35), [2.4, 7.35]],
    [wall(F, -24.7, -24.35, -6.6, -24.35), [2.3, 6.0]],
    [wall(F, -16.5, 15.2, -16.5, 5.6), [2.4, 7.2]],
    [wall(F, -5.9, 15.2, -16.5, 15.2), [2.0, 5.3, 8.6]],
  ]
  for (const [w, us] of sides) for (const u of us) { sash(w, u, 11.5, 13.0); sash(w, u, 7.0, 8.8) }

  // ------------------------------------------------------------ the octagon tower
  {
    const cx = 3.95, cy = 4.25, a = 3.7, r = a / Math.cos(Math.PI / 8), z = 15.05
    const v = (i: number, h: number, g = 1) => P(F, cx + r * g * Math.cos(Math.PI / 8 + (Math.PI * i) / 4), cy + r * g * Math.sin(Math.PI / 8 + (Math.PI * i) / 4), h)
    for (let i = 0; i < 8; i++) stone.quad(v(i, 0), v(i + 1, 0), v(i + 1, z), v(i, z))
    const ring = (h: number, g: number) => Array.from({ length: 8 }, (_, i) => v(i, h, g))
    trim.loft([ring(z - 0.3, 1.03), ring(z, 1.07)])
    trim.cap(ring(z - 0.3, 1.03), false)
    cone(slate, cx, cy, r * 1.09, z, 22.9, 8, Math.PI / 8)
    column(oak, F, cx, cy, 0.05, 0.05, 22.8, 24.4, 6)
    if (detail) { // the weathervane
      box(oak, F, cx - 0.55, cx + 0.55, cy - 0.03, cy + 0.03, 23.5, 23.58, { bottom: true })
      box(oak, F, cx - 0.03, cx + 0.03, cy - 0.55, cy + 0.55, 23.5, 23.58, { bottom: true })
      box(oak, F, cx - 0.4, cx + 0.5, cy - 0.03, cy + 0.03, 24.05, 24.25, { bottom: true })
    }
    // faces: 0 is north-east, 6 south, 7 south-east (i to i + 1 has its middle at 45 (i + 1) degrees)
    const face = (i: number): Wall => {
      const q = (k: number) => [cx + r * Math.cos(Math.PI / 8 + (Math.PI * k) / 4), cy + r * Math.sin(Math.PI / 8 + (Math.PI * k) / 4)]
      const [p0, p1] = [q(i), q(i + 1)]
      return wall(F, p0[0], p0[1], p1[0], p1[1])
    }
    const se = face(6), e = face(7), m = se.L / 2
    // the tall balconied window and the brick-gabled light over it
    sash(se, m, 8.55, 11.35, 1.25)
    panel(trim, se, m - 0.95, m + 0.95, 8.4, 11.75, 0.02)
    block(trim, se, m - 1.15, m + 1.15, 7.95, 8.2, 0.7)
    if (detail) {
      for (const o of [-0.95, -0.35, 0.35, 0.95]) block(trim, se, m + o - 0.1, m + o + 0.1, 7.5, 7.95, 0.45)
      for (const [u0, u1, d0, d1] of [[-1.12, 1.12, 0.62, 0.68], [-1.12, -1.06, 0, 0.62], [1.06, 1.12, 0, 0.62]]) block(oak, se, m + u0, m + u1, 9.0, 9.08, d1, d0)
      for (let i = 0; i <= 8; i++) block(oak, se, m - 1.1 + (2.2 * i) / 8 - 0.025, m - 1.1 + (2.2 * i) / 8 + 0.025, 8.2, 9.0, 0.67, 0.62)
    }
    block(brick, se, m - 0.62, m + 0.62, 13.0, 15.35, 0.2)
    const gb = [W(se, m - 0.8, 15.3, 0.32), W(se, m + 0.8, 15.3, 0.32), W(se, m, 16.75, 0.32)]
    poly(brick, gb)
    const back = W(se, m, 16.75, -2.4), bl = W(se, m - 0.8, 15.3, -1.4), br = W(se, m + 0.8, 15.3, -1.4)
    poly(slate, [gb[1], br, back, gb[2]]); poly(slate, [gb[2], back, bl, gb[0]]); poly(brick, [gb[0], bl, br, gb[1]])
    panel(trim, se, m - 0.4, m + 0.4, 12.85, 15.15, 0.22); panel(win, se, m - 0.28, m + 0.28, 12.95, 15.05, 0.24)
    sash(e, m, 9.6, 12.0, 0.5); sash(e, m, 13.4, 14.3, 0.5)
  }

  // --------------------------------------------------------- the north-east wing
  {
    const f = sub(F, 7.7, 7.2, -44.7), v0 = 1.05, v1 = 12.45, uT = 19.4, uE = 33.55, c = 6.6
    box(stone, f, -6, uT, v0, v1, 0, EAVE - 0.45, { top: null })
    hip(slate, f, [-9.5, uT + 0.35, v0 - 0.35, v1 + 0.35], EAVE - 0.2, [-7.5, 15.6, 4.9, 8.3], 18.2, trim)
    box(slate, f, -5.2, 14.6, 5.4, 7.8, 18.1, 18.5)
    box(stone, f, uT - 1, uE, v0, v1, 0, 10.2, { top: null })
    hip(slate, f, [uT - 0.1, uE + 0.35, v0 - 0.35, v1 + 0.35], 10.4, [17.0, 28.0, 6.55, 6.65], 15.8, trim)
    const s = wall(f, 0, v0, uE, v0), n = wall(f, uE, v1, 0, v1), e = wall(f, uE, v0, uE, v1)

    // the gabled bay beside the tower: a stone bow, a balcony, a French window
    {
      const u = 5.3, h = 2.35, g = sub(f, u, v0 - 0.42, -90)
      prism(g, [[-h + 0.35, 5], [h - 0.35, 5], [h - 0.35, 13.7], [0, 16.4], [-h + 0.35, 13.7]], 0, 1.0, [null, stone, null, null, stone], stone, null)
      for (const k of [-1, 1]) { // the gable's slates
        const q = (y: number, z: number, x: number) => P(g, x, y, z)
        const a = [q(k * h, 13.45, -0.15), q(0, 16.75, -0.15), q(0, 16.75, 3.9), q(k * h, 13.45, 0.6)]
        poly(slate, k > 0 ? a : a.reverse())
        const lo = [q(k * h, 13.45, -0.15), q(k * (h - 0.3), 13.45, -0.15), q(0, 16.35, -0.15), q(0, 16.75, -0.15)]
        poly(slate, k > 0 ? lo : lo.reverse())
        const un = [q(k * h, 13.45, -0.15), q(k * h, 13.45, 0.6), q(0, 16.75, 0.6), q(0, 16.75, -0.15)]
        poly(slate, k > 0 ? un : un.reverse())
      }
      const w = wall(g, 0, h, 0, -h)
      sash(w, h, 10.95, 13.0, 1.4, 2)
      // the bow: a flat front between two curved shoulders
      const m = detail ? 5 : 3, hw = 2.35, out = 1.75
      const pts: [number, number][] = []
      for (let i = 0; i <= m; i++) { const a = (Math.PI / 2) * (i / m); pts.push([u - 1.55 - (hw - 1.55) * Math.cos(a), v0 - out * (0.35 + 0.65 * Math.sin(a)) * (i ? 1 : 0)]) }
      for (const [a, b] of [...pts].reverse()) pts.push([2 * u - a, b])
      for (const [p, z0, z1, gr] of [[stone, 0, 10.3, 0], [trim, 10.3, 10.65, 0.1]] as const) {
        const q = (i: number, z: number) => P(f, u + (pts[i][0] - u) * (1 + gr / 2), pts[i][1] - (pts[i][1] < v0 ? gr : 0), z)
        for (let i = 0; i < pts.length - 1; i++) p.quad(q(i, z0), q(i + 1, z0), q(i + 1, z1), q(i, z1))
        if (p === trim) { const r = pts.map((_, i) => q(i, z1)); poly(trim, r); poly(trim, pts.map((_, i) => q(i, z0)).reverse()) }
      }
      const b = wall(f, u - 1.55, v0 - out, u + 1.55, v0 - out)
      panel(trim, b, 0.12, 2.98, 5.8, 10.2, 0.02)
      panel(brick, b, 0.3, 2.8, 5.9, 7.0, 0.04)
      for (const [a, d] of [[0.3, 0.85], [0.98, 2.12], [2.25, 2.8]]) { panel(win, b, a, d, 7.2, 8.85, 0.045); panel(win, b, a, d, 9.0, 9.9, 0.045) }
      if (detail) { // the wrought balcony rail
        for (let i = 0; i < pts.length - 1; i++) {
          const r = wall(f, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1])
          block(oak, r, 0, r.L, 11.55, 11.63, 0.1, 0.03)
          const k = Math.max(1, Math.round(r.L / 0.35))
          for (let j = 0; j < k; j++) block(oak, r, (r.L * j) / k, (r.L * j) / k + 0.05, 10.65, 11.55, 0.09, 0.04)
        }
      }
    }
    for (const u of [8.4, 10.4, 14.3, 16.5]) { sash(s, u, 11.4, 12.95); sash(s, u, 7.2, 8.9) }
    // the stair's tall slot, stone-framed with a brick panel between its lights
    panel(trim, s, 11.75, 12.95, 8.3, 13.25, 0.02)
    panel(brick, s, 11.95, 12.75, 10.75, 11.55, 0.04)
    sash(s, 12.35, 8.7, 10.7, 0.8); sash(s, 12.35, 11.65, 13.0, 0.8)
    if (detail) sash(s, 12.35, 6.0, 7.2, 0.7)
    archway(s, 21.6, 1.05, 5.55, 7.4)
    sash(s, 28.2, 7.0, 8.4, 0.8)
    for (const u of [22.1, 25.0, 27.8]) squareDormer(sub(f, u, 1.35, -90), 11.0)
    for (const u of [21.5, 24.3, 27.1]) squareDormer(sub(f, u, 12.15, 90), 11.0)
    for (const v of [4.4, 8.6]) squareDormer(sub(f, uE - 0.3, v, 180), 11.0)
    for (const u of [3.2, 7.2, 11.2]) sash(n, u, 6.8, 8.4)
    for (const u of [3.4, 8.2]) sash(e, u, 6.8, 8.4)

    // the service court behind: a hipped cross wing over a low flat block
    box(stone, f, -3.6, 19.9, v1 - 0.5, 20.4, 0, 9.8, { top: slate })
    box(stone, f, 4.8, 14.6, v1 - 0.5, 18.0, 0, 13.2, { top: null })
    hip(slate, f, [4.45, 14.95, 8.0, 18.35], 13.4, [9.6, 9.8, 8.0, 14.2], 16.9, trim)

    chimney(f, 4.4, 3.4, 1.5, 1.3, 14.5, 20.0)
    chimney(f, 13.6, 9.4, 1.4, 2.0, 15.5, 20.3)
  }

  // ----------------------------------------------------------- the other stacks
  for (const [x, y, lx, ly, z] of [[1.0, -16.2, 2.0, 1.25, 23.0], [0.2, 0.2, 2.0, 1.25, 22.4], [-5.9, 1.2, 1.1, 2.4, 23.2], [-5.9, -11.2, 1.1, 2.4, 23.0], [-15.6, -19.4, 1.2, 2.2, 22.8], [-2.6, -24.6, 2.2, 1.1, 22.4], [-10.6, 11.0, 1.1, 2.0, 22.5]])
    chimney(F, x, y, lx, ly, 14.8, z)

  return [
    { part: stone, material: finish('fieldstone', 0xc9b192) },
    { part: slate, material: finish('slate', 0x949ea6) },
    { part: trim, material: finish('limestone', 0xe6d6b8) },
    { part: brick, material: finish('brick', 0xa87463) },
    { part: win, material: PALETTE.window },
    { part: oak, material: finish('oak', 0x5e5049) },
  ]
}

if (import.meta.main) await writeBoth('wsnc-graylyn', build)
