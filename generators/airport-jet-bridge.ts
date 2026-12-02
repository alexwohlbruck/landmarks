/**
 * One jet bridge for every airport in the second airports batch (Frankfurt,
 * Munich, Kansai, Narita, Toronto, Vancouver, Dulles, Sea-Tac), so they all
 * share the same section, cab and supports.
 *
 * A bridge is a line in plan: its first point at the building wall, its last
 * at the cab over the apron, any points between them where it turns (a
 * rotunda). Every bridge is
 *   - a box tunnel 3.6 m wide and 3.4 m tall with its floor at `z`;
 *   - started 0.8 m inside the wall, so it never stands off the building;
 *   - carried to the ground: in detail a post under every rotunda and the
 *     drive leg (two posts) near the cab; in low detail one slim leg there;
 *   - finished in detail with the cab, 4.6 m wide and 3.8 m tall, and a
 *     round rotunda at each turn.
 * Sizes are typical of the Thyssen, CIMC and JBT apron-drive bridges seen in
 * the batch's photos (all about the same size): one section for all of them,
 * so none reads flatter or fatter than another.
 *
 * Helper only: it writes no model of its own.
 */
import type { Part } from './mesh'
import { walls, cap, lathe, area, type XY } from './clt-terminal'

export const BRIDGE = { W: 3.6, H: 3.4, CAB_W: 4.6, CAB_H: 3.8, CAB_L: 3.0, INSET: 0.8, POST: 0.45, ROTUNDA: 2.4 }

const dist = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])

/** A box from a to b, w wide, z0..z1; `open` leaves off the end face at a (where it sits inside the wall). */
function slab(p: Part, a: XY, b: XY, w: number, z0: number, z1: number, bottom: boolean, open = false) {
  const L = dist(a, b); if (L < 0.3) return
  const n: XY = [(-(b[1] - a[1]) / L) * w / 2, ((b[0] - a[0]) / L) * w / 2]
  let q: XY[] = [[a[0] - n[0], a[1] - n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]]
  if (area(q) < 0) q = q.reverse()
  if (!open) walls(p, q, z0, z1)
  else {
    // the three faces other than the one at a (the edge q[3]->q[0] or q[0]->q[3])
    const atA = (i: number) => dist(q[i], [a[0] - n[0], a[1] - n[1]]) < 1e-6 || dist(q[i], [a[0] + n[0], a[1] + n[1]]) < 1e-6
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (!(atA(i) && atA(j))) p.quad([q[i][0], q[i][1], z0], [q[j][0], q[j][1], z0], [q[j][0], q[j][1], z1], [q[i][0], q[i][1], z1]) }
  }
  cap(p, q, z1); if (bottom) cap(p, q, z0, false)
}

function post(p: Part, c: XY, top: number, r = BRIDGE.POST) {
  if (top <= 0.2) return
  walls(p, [[c[0] - r, c[1] - r], [c[0] + r, c[1] - r], [c[0] + r, c[1] + r], [c[0] - r, c[1] + r]], 0, top)
}

/**
 * A jet bridge along `line` (building end first) with its floor at z over
 * the model's ground (y 0). `ground` gives the ground height under a point
 * when the apron is not flat at 0.
 */
export function gateBridge(p: Part, line: XY[], z: number, detail: boolean, ground: (q: XY) => number = () => 0) {
  if (line.length < 2) return
  const { W, H, CAB_W, CAB_H, CAB_L, INSET, ROTUNDA } = BRIDGE
  // pull the root INSET into the wall
  const a = line[0], b = line[1], L0 = dist(a, b) || 1
  const pts: XY[] = [[a[0] - ((b[0] - a[0]) / L0) * INSET, a[1] - ((b[1] - a[1]) / L0) * INSET], ...line.slice(1)]
  const end = pts[pts.length - 1], prev = pts[pts.length - 2], Le = dist(prev, end) || 1
  const u: XY = [(end[0] - prev[0]) / Le, (end[1] - prev[1]) / Le], v: XY = [-u[1], u[0]]
  // the drive leg: two posts under the tunnel near the cab
  const legAt = Math.min(Le * 0.5, CAB_L + 3), legC: XY = [end[0] - u[0] * legAt, end[1] - u[1] * legAt]
  const legs = () => {
    for (const s of [-1, 1]) {
      const c: XY = [legC[0] + v[0] * s * (W / 2 - 0.5), legC[1] + v[1] * s * (W / 2 - 0.5)]
      post(p, c, z - ground(c))
    }
  }
  if (!detail) {
    // one straight box from the wall to the cab, on a single three-sided leg
    slab(p, pts[0], end, W, z, z + H, false, true)
    const r = 0.5, g = z - ground(legC)
    if (g > 0.2) walls(p, [0, 1, 2].map((i) => [legC[0] + r * Math.cos(i * 2.0944), legC[1] + r * Math.sin(i * 2.0944)] as XY), 0, g)
    return
  }
  const tunnelEnd: XY = [end[0] - u[0] * CAB_L, end[1] - u[1] * CAB_L]
  const legsOf = [...pts.slice(0, -1), tunnelEnd]
  for (let i = 0; i < legsOf.length - 1; i++) slab(p, legsOf[i], legsOf[i + 1], W, z, z + H, true)
  // the cab, a little wider and taller, sitting 0.2 m lower
  slab(p, [tunnelEnd[0] - u[0] * 0.3, tunnelEnd[1] - u[1] * 0.3], end, CAB_W, z - 0.2, z - 0.2 + CAB_H, true)
  // a rotunda on its post at each turn
  for (const q of pts.slice(1, -1)) {
    lathe(p, q[0], q[1], [[0.01, z - 0.3], [ROTUNDA, z - 0.3], [ROTUNDA, z + H + 0.3], [0.01, z + H + 0.3]], 8)
    lathe(p, q[0], q[1], [[0.7, ground(q)], [0.7, z - 0.3]], 6)
  }
  legs()
}

/** A straight bridge: from `root` on the wall, out along `out` for `len`, turned `skew` degrees with a rotunda 2.4 m out. */
export function skewLine(root: XY, out: XY, len: number, skew: number): XY[] {
  const t = (skew * Math.PI) / 180, u: XY = [out[0] * Math.cos(t) - out[1] * Math.sin(t), out[0] * Math.sin(t) + out[1] * Math.cos(t)]
  const r0: XY = [root[0] + out[0] * 2.4, root[1] + out[1] * 2.4]
  return [root, r0, [r0[0] + u[0] * len, r0[1] + u[1] * len]]
}

/** The nearest point on any of the rings' edges to q. */
function nearestOnRings(q: XY, rings: XY[][]): XY {
  let best: XY = q, d = Infinity
  for (const ring of rings) for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1
    const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / L2))
    const c: XY = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])], e = dist(c, q)
    if (e < d) { d = e; best = c }
  }
  return best
}

/**
 * OSM aeroway=jet_bridge lines (building end first) as bridges fixed to the
 * wall: each line's first point moved onto the nearest edge of the `rings`.
 * Lines under 4 m or over 50 m are skipped. Low detail leaves out bridges
 * whose roots crowd within `crowd` metres of one already drawn.
 */
export function wallBridges(p: Part, lines: XY[][], rings: XY[][], z: number, detail: boolean, o: { crowd?: number; ground?: (q: XY) => number } = {}) {
  const kept: XY[] = []
  for (const l of lines) {
    if (l.length < 2) continue
    const c = nearestOnRings(l[0], rings), rest = dist(c, l[1]) < 0.5 ? l.slice(2) : l.slice(1)
    if (!rest.length) continue
    const line: XY[] = [c, ...rest], len = line.slice(1).reduce((s, q, i) => s + dist(line[i], q), 0)
    if (len < 4 || len > 50) continue
    if (!detail && o.crowd && kept.some((k) => dist(k, c) < o.crowd!)) continue
    kept.push(c)
    gateBridge(p, line, z, detail, o.ground)
  }
}
