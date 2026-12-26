/**
 * Shell Service Station, 1111 East Sprague Street, Winston-Salem, NC (1930).
 *
 * A filling station in the form of a scallop shell, the last of at least
 * eight built for Quality Oil, listed on the National Register in 1976
 * (NRIS 76001322) and restored by Preservation North Carolina. This model
 * draws the restored state: the shell, the flat-roofed room behind it, the
 * wash shelter beside it and the two visible-register pumps in front.
 *
 * Frame: origin at the middle of the shell's rim, x east, y north, metres.
 * The door faces south to Sprague Street; the shell is square to north, so
 * the bearing is 0. y = 0 (up) is the paving at the pumps, the lowest ground
 * under the model; the ground rises about 0.25 m to the back room, which
 * sinks in by that much.
 *
 * Sources
 * - OpenStreetMap way/1352436146 (ODbL): the shell's outline and identity.
 *   Nothing else on the lot is mapped.
 * - USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017), 0.5 m
 *   grid. Measured: shell about 7.0 m wide and 4.1 m deep, 5.9 m to the top;
 *   back room x -1.1..2.5, y to 4.4, roof 2.7 falling to 2.35 m; shelter's
 *   east edge x -3.75, y -2.1..4.7, 3.1 m high; pumps at x +-2.2, y -3.35,
 *   3.2 m high.
 * - NC OneMap orthophoto (latest), "NC OneMap terms: free and unrestricted
 *   use", https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *   plan, the shelter's west edge, the pale metal roofs.
 * - Wikipedia, "Shell Service Station (Winston-Salem, North Carolina)":
 *   dates, history, what was restored.
 * - Photos, all on Wikimedia Commons (https://commons.wikimedia.org/wiki/):
 *   front, File:Shell_service_station,_1111_East_Sprague_Street,_Winston-Salem,_2025-02-28-2.jpg,
 *     Cbaile19, CC0
 *   front right, File:Shell_service_station,_1111_East_Sprague_Street,_Winston-Salem,_2025-02-28-1.jpg,
 *     Cbaile19, CC0
 *   front left, File:Shell_service_station,_1111_East_Sprague_Street,_Winston-Salem,_2025-02-28-3.jpg,
 *     Cbaile19, CC0
 *   east, File:Shell_service_station,_1111_East_Sprague_Street,_Winston-Salem,_2025-02-28.jpg,
 *     Cbaile19, CC0
 *   east with the back room, File:Shell-Shaped_Shell_Service_Station,_Waughtown,_Winston-Salem,_NC_(49036350896).jpg,
 *     Warren LeMay, CC0
 *   south-west, File:Shell-Shaped_Shell_Service_Station,_Waughtown,_Winston-Salem,_NC_(49035853358).jpg,
 *     Warren LeMay, CC0
 *   from across the street, File:Shell_Service_Station_-_Winston-Salem.jpg,
 *     Upstateherd, CC BY-SA 4.0
 *
 * Estimated, from the photos: the rim's outline (scaled to the lidar width
 * and height), the door (0.91 m leaf, 2.4 m frame), the overhang at 2.76 m,
 * the side windows, 15 flutes across the front with their number carried over
 * the back, the shelter's six posts and the pumps' stages. The flutes are
 * drawn about half as deep again as they are, so they read on a phone.
 *
 * Doubts: no photo shows the back (north) or the back room's west and north
 * walls, which are left plain. Left out: the pole sign at the street corner,
 * 15 m away; the picket fence, kerbs and ramp, which are site works; the
 * lettering on the pump globes, too small at 0.5 m.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'wsnc-shell-station'
const YELLOW = finish('shell-yellow', 0xf6cb3c)
const GROOVE = finish('shell-groove', 0xc7952a)
const RED = finish('shell-red', 0xc4382f)
const WHITE = { ...PALETTE.trim, color: 0xf7f4ec }

type VN = { p: V3; n: V3 }
type Plane = (p: V3) => number // <= 0 inside
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]

/** Cut a convex polygon by a plane into its inside and outside. */
function cut(poly: VN[], f: Plane): [VN[], VN[]] {
  const inside: VN[] = [], outside: VN[] = []
  poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length], fa = f(a.p), fb = f(b.p)
    if (fa <= 1e-7) inside.push(a)
    if (fa >= -1e-7) outside.push(a)
    if ((fa > 1e-7 && fb < -1e-7) || (fa < -1e-7 && fb > 1e-7)) {
      const t = fa / (fa - fb), m = { p: mix3(a.p, b.p, t), n: unit(mix3(a.n, b.n, t)) }
      inside.push(m); outside.push(m)
    }
  })
  return [inside, outside]
}

// ---- the shell's surface -------------------------------------------------

/** The rim, right half, from the top down to the ground: where front and back meet. */
const RIM: [number, number][] = [
  [0, 5.92], [1.0, 5.83], [1.85, 5.52], [2.6, 5.0], [3.1, 4.35], [3.38, 3.6], [3.42, 2.8], [3.28, 1.9], [3.05, 1.0], [2.78, 0],
]
/** Rim points sampled by arc length, so flutes come out equal in width there. */
const rimTable = (() => {
  const pts: { a: number; x: number; z: number }[] = []
  let a = 0
  const get = (i: number): [number, number] => i < 0 ? [-RIM[-i][0], RIM[-i][1]] : i >= RIM.length ? [2 * RIM.at(-1)![0] - RIM.at(-2)![0], -1] : RIM[i]
  for (let i = 0; i < RIM.length - 1; i++) for (let k = 0; k < 12; k++) {
    const t = k / 12, [p, q, r, s] = [get(i - 1), get(i), get(i + 1), get(i + 2)]
    const f = (j: 0 | 1) => 0.5 * (2 * q[j] + (r[j] - p[j]) * t + (2 * p[j] - 5 * q[j] + 4 * r[j] - s[j]) * t * t + (3 * q[j] - p[j] - 3 * r[j] + s[j]) * t ** 3)
    const x = f(0), z = f(1), prev = pts.at(-1)
    if (prev) a += Math.hypot(x - prev.x, z - prev.z)
    pts.push({ a, x, z })
  }
  const prev = pts.at(-1)!, [x, z] = RIM.at(-1)!
  pts.push({ a: a + Math.hypot(x - prev.x, z - prev.z), x, z })
  return pts
})()
const A_END = rimTable.at(-1)!.a
function rim(a: number): [number, number] {
  const s = Math.sign(a) || 1, q = Math.min(Math.abs(a), A_END)
  const i = Math.max(1, rimTable.findIndex((p) => p.a >= q)), p0 = rimTable[i - 1], p1 = rimTable[i]
  const t = (q - p0.a) / (p1.a - p0.a)
  return [s * mix(p0.x, p1.x, t), mix(p0.z, p1.z, t)]
}
/** The rim's outward direction in its own upright plane. */
function rimOut(a: number): V3 {
  const e = 0.05, [x0, z0] = rim(Math.max(a - e, -A_END)), [x1, z1] = rim(Math.min(a + e, A_END))
  return unit([-(z1 - z0), 0, x1 - x0])
}

const FLUTE = 0.78 // width at the rim
const FLUTES = 7 // each side of the middle one
const A_FLUTED = FLUTE * (FLUTES + 0.5) // below this the side wall is plain, round the windows
const A_DOOR = FLUTE * 2.5 // the flutes that stop at the overhang

/** Where a rib starts on the ground: across the front, then round to the side. */
function foot(a: number, depth: number): [number, number] {
  const s = Math.sign(a) || 1, q = Math.abs(a)
  // Plan: a superellipse, 2.78 m by `depth`; `f` runs 0 at the middle to 1 at the side.
  const f = q < A_DOOR ? 0.27 * (q / A_DOOR) : q < A_FLUTED ? mix(0.27, 0.86, (q - A_DOOR) / (A_FLUTED - A_DOOR)) : mix(0.86, 1, (q - A_FLUTED) / (A_END - A_FLUTED))
  const w = (f * Math.PI) / 2, k = 2 / 2.5
  return [s * 2.78 * Math.sin(w) ** k, depth * Math.max(0, Math.cos(w)) ** k]
}

/** The plain surface: a rib rises from its foot, swells, and rolls over to the rim. */
function base(front: boolean, a: number, t: number): V3 {
  const [rx, rz] = rim(a), [bx, d] = foot(a, front ? 1.98 : 1.5), s = front ? -1 : 1
  const out = rimOut(a), drop = 0.28 * Math.min(1, rz / 3)
  const p0: V3 = [bx, s * d, 0]
  const p1: V3 = [mix(bx, rx, 0.5), s * d * (front ? 1.42 : 1.12), rz * 0.55]
  const p2: V3 = [rx - out[0] * drop, s * d * (front ? 1.06 : 1.0), rz - out[2] * drop]
  const p3: V3 = [rx, 0, rz]
  const u = 1 - t, c = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3]
  return [0, 1, 2].map((k) => c[0] * p0[k] + c[1] * p1[k] + c[2] * p2[k] + c[3] * p3[k]) as V3
}
function baseNormal(front: boolean, a: number, t: number): V3 {
  const e = 0.01, t0 = Math.max(0, t - e), t1 = Math.min(1, t + e)
  const a0 = Math.max(-A_END, a - e), a1 = Math.min(A_END, a + e)
  const n = unit(cross(sub(base(front, a1, t), base(front, a0, t)), sub(base(front, a, t1), base(front, a, t0))))
  return front ? n : [-n[0], -n[1], -n[2]]
}

/** One strip of the surface between two rim positions, raised by `lift(u)` at u across it. */
type Strip = { a0: number; a1: number; lift: (u: number) => number; us: number[]; groove?: boolean }
function strips(detail: boolean): Strip[] {
  // A flute climbs outward to a sharp lip, with a softer crease half way, and
  // drops to the next in a narrow groove, drawn darker as its shadow is.
  const h = 0.11, g = detail ? 0.07 : 0.11
  const side = (u: number) => h * (detail ? 0.8 * u + 0.2 * (u < 0.5 ? 2 * u : Math.max(0, 1 - 8 * (u - 0.5)) + Math.max(0, u - 0.62) / 0.38) : u)
  const us = detail ? [0, 0.25, 0.5, 0.62, 0.8, 1] : [0, 0.5, 1]
  const back = (list: number[]) => list.map((u) => 1 - u).reverse()
  const c = FLUTE / 2, out: Strip[] = [
    { a0: -c + g, a1: c - g, lift: () => h * 0.7, us: detail ? [0, 0.33, 0.67, 1] : [0, 0.5, 1] },
    { a0: c - g, a1: c, lift: (u) => h * 0.7 * (1 - u), us: [0, 1], groove: true },
    { a0: -c, a1: -c + g, lift: (u) => h * 0.7 * u, us: [0, 1], groove: true },
  ]
  for (let k = 0; k < FLUTES; k++) {
    const a0 = FLUTE * (k + 0.5), a2 = a0 + FLUTE, a1 = a2 - g
    out.push({ a0, a1, lift: side, us }, { a0: -a1, a1: -a0, lift: (u) => side(1 - u), us: back(us) })
    out.push({ a0: a1, a1: a2, lift: (u) => h * (1 - u), us: [0, 1], groove: true }, { a0: -a2, a1: -a1, lift: (u) => h * u, us: [0, 1], groove: true })
  }
  const low = [0, 0.3, 0.6, 1]
  out.push({ a0: A_FLUTED, a1: A_END, lift: () => 0, us: low }, { a0: -A_END, a1: -A_FLUTED, lift: () => 0, us: back(low) })
  return out
}
function point(front: boolean, s: Strip, u: number, t: number): V3 {
  const a = mix(s.a0, s.a1, u), k = Math.min(1, Math.max(0, (t - 0.7) / 0.3)), blend = k * k * (3 - 2 * k)
  // On the rim both halves lift the same way, so they meet.
  const dir = unit(mix3(baseNormal(front, a, Math.min(t, 0.985)), rimOut(a), blend))
  return add(base(front, a, t), dir, s.lift(u) * (0.45 + 0.55 * Math.min(1, t / 0.45)))
}
function normal(front: boolean, s: Strip, u: number, t: number): V3 {
  // The last ribs shrink to a point on the ground, where only the side is left to face.
  const a = mix(s.a0, s.a1, u)
  if (Math.abs(a) > A_END - 0.2) return [Math.sign(a), 0, 0]
  const e = 0.02, u0 = Math.max(0, u - e), u1 = Math.min(1, u + e), t0 = Math.max(0, t - e), t1 = Math.min(1, t + e)
  const n = unit(cross(sub(point(front, s, u1, t), point(front, s, u0, t)), sub(point(front, s, u, t1), point(front, s, u, t0))))
  return front ? n : [-n[0], -n[1], -n[2]]
}

// ---- parts ---------------------------------------------------------------

function build(detail: boolean) {
  const yellow = new Part(), groove = new Part(), red = new Part(), white = new Part(), pane = new Part(), roof = new Part()
  const BAND = 0.36 // the red skirting

  const fan = (part: Part, poly: VN[]) => {
    for (let i = 1; i < poly.length - 1; i++) {
      const [a, b, c] = [poly[0], poly[i], poly[i + 1]]
      if (Math.hypot(...cross(sub(b.p, a.p), sub(c.p, a.p))) < 1e-6) continue
      part.tri(a.p, b.p, c.p, undefined, undefined, undefined, [a.n, b.n, c.n])
    }
  }
  /** Yellow (or a groove's darker shade) above the skirting, red below it. */
  const paint = (poly: VN[], above = yellow) => {
    const [low, high] = cut(poly, (p) => p[2] - BAND)
    if (low.length > 2) fan(red, low)
    if (high.length > 2) fan(above, high)
  }
  const flat = (part: Part | null, pts: V3[], toward: V3) => {
    let n = unit(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])))
    if (dot(n, toward) < 0) n = [-n[0], -n[1], -n[2]]
    const poly = pts.map((p) => ({ p, n }))
    if (part) fan(part, poly)
    else paint(poly)
  }
  const box = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = true) => {
    const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    part.loft([r(z0), r(z1)]); part.cap(r(z1), true)
    if (under) part.cap(r(z0), false)
  }
  /** A round solid from (radius, height) stages, smooth round its sides. */
  const turned = (part: Part, cx: number, cy: number, stages: [number, number][], n = detail ? 14 : 8) => {
    const at = (r: number, z: number, i: number): V3 => [cx + r * Math.cos((i / n) * 2 * Math.PI), cy + r * Math.sin((i / n) * 2 * Math.PI), z]
    for (let k = 0; k < stages.length - 1; k++) {
      const [r0, z0] = stages[k], [r1, z1] = stages[k + 1]
      for (let i = 0; i < n; i++) {
        const nn = (j: number): V3 => unit([Math.cos((j / n) * 2 * Math.PI) * (z1 - z0), Math.sin((j / n) * 2 * Math.PI) * (z1 - z0), r0 - r1])
        const [a, b, c, d] = [at(r0, z0, i), at(r0, z0, i + 1), at(r1, z1, i + 1), at(r1, z1, i)]
        if (r0 > 0) part.tri(a, b, c, undefined, undefined, undefined, [nn(i), nn(i + 1), nn(i + 1)])
        if (r1 > 0) part.tri(a, c, d, undefined, undefined, undefined, [nn(i), nn(i + 1), nn(i)])
      }
    }
  }
  /** A square bar between two points. */
  const bar = (part: Part, a: V3, b: V3, w: number) => {
    const d = unit(sub(b, a)), s = unit(cross(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), t = cross(s, d)
    const ring = (p: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => add(add(p, s, (i * w) / 2), t, (j * w) / 2))
    const r0 = ring(a), r1 = ring(b), m = mix3(a, b, 0.5)
    for (let i = 0; i < 4; i++) {
      const q = [r0[i], r0[(i + 1) % 4], r1[(i + 1) % 4], r1[i]]
      flat(part, q, sub(mix3(q[0], q[2], 0.5), m))
    }
    flat(part, r0, sub(a, b)); flat(part, r1, sub(b, a))
  }

  // Openings cut into the shell: planes bounding each, and where a cut edge
  // goes at the back of the reveal.
  type Opening = { front: boolean; planes: Plane[]; back: (p: V3) => V3; middle: V3 }
  const DOOR_Y = -1.7, DW = 0.62, DH = 2.38, SPLAY = 0.9, SOFFIT = 0.6
  const deep = (p: V3) => DOOR_Y - p[1]
  const doorway: Opening = {
    front: true,
    planes: [(p) => p[0] - DW - SPLAY * deep(p), (p) => -p[0] - DW - SPLAY * deep(p), (p) => p[2] - DH - SOFFIT * deep(p)],
    back: (p) => [(p[0] * DW) / (DW + SPLAY * deep(p)), DOOR_Y, (p[2] * DH) / (DH + SOFFIT * deep(p))],
    middle: [0, -2.2, 1.2],
  }
  const WX = 2.3
  const side = (sx: number, front: boolean, y0: number, y1: number, z0: number, z1: number): Opening => ({
    front,
    planes: [(p) => 1.6 - sx * p[0], (p) => y0 - p[1], (p) => p[1] - y1, (p) => z0 - p[2], (p) => p[2] - z1],
    back: (p) => [sx * WX, p[1], p[2]],
    middle: [sx * 3, (y0 + y1) / 2, (z0 + z1) / 2],
  })
  const windows = [side(1, false, 0.1, 0.95, 0.72, 2.3), side(-1, false, 0.14, 0.9, 0.72, 2.2), side(-1, true, -1.0, -0.14, 0.72, 2.3)]
  const openings = [doorway, ...windows]

  const surface = (front: boolean, poly: VN[], colour: Part) => {
    let left = [poly]
    for (const o of openings) {
      if (o.front !== front) continue
      const next: VN[][] = []
      for (const piece of left) {
        let inside = piece
        for (const f of o.planes) {
          const [i, x] = cut(inside, f)
          if (x.length > 2) next.push(x)
          inside = i
          if (inside.length < 3) break
        }
        if (inside.length < 3) continue
        // The cut's own edges carry the reveal.
        inside.forEach((a, i) => {
          const b = inside[(i + 1) % inside.length]
          if (Math.hypot(...sub(a.p, b.p)) < 1e-4) return
          if (!o.planes.some((f) => Math.abs(f(a.p)) < 1e-5 && Math.abs(f(b.p)) < 1e-5)) return
          flat(null, [a.p, b.p, o.back(b.p), o.back(a.p)], sub(o.middle, a.p))
        })
      }
      left = next
    }
    left.forEach((p) => paint(p, colour))
  }

  const ts = detail ? [0, 0.06, 0.13, 0.2, 0.28, 0.36, 0.44, 0.52, 0.6, 0.68, 0.76, 0.84, 0.92, 1] : [0, 0.12, 0.26, 0.4, 0.54, 0.68, 0.84, 1]
  for (const front of [true, false]) for (const s of strips(detail)) {
    const colour = s.groove ? groove : yellow
    const grid = ts.map((t) => s.us.map((u) => ({ p: point(front, s, u, t), n: normal(front, s, u, t) })))
    for (let j = 0; j < ts.length - 1; j++) for (let i = 0; i < s.us.length - 1; i++) {
      const [a, b, c, d] = [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]]
      surface(front, [a, b, c], colour); surface(front, [a, c, d], colour)
    }
  }

  // The door: a red frame and leaf with a tall light in it.
  const south = (part: Part, x0: number, x1: number, z0: number, z1: number, y: number) => flat(part, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], [0, -1, 0])
  south(red, -DW, DW, 0, DH, DOOR_Y)
  if (detail) {
    // The frame stands out from the leaf.
    box(red, -DW, -0.46, DOOR_Y - 0.09, DOOR_Y, 0, DH); box(red, 0.46, DW, DOOR_Y - 0.09, DOOR_Y, 0, DH); box(red, -0.46, 0.46, DOOR_Y - 0.09, DOOR_Y, 2.24, DH)
  }
  south(pane, -0.35, 0.35, 0.42, 2.06, DOOR_Y - 0.02)
  const mw = detail ? 0.045 : 0.07
  for (const x of [-0.2, 0.2]) south(yellow, x - mw / 2, x + mw / 2, 0.42, 2.06, DOOR_Y - 0.035)
  for (const z of [0.55, 1.92]) south(yellow, -0.35, 0.35, z - mw / 2, z + mw / 2, DOOR_Y - 0.04)

  // Side windows: a red frame, with bars close up.
  for (const o of windows) {
    const s = Math.sign(o.middle[0]), [, y, z] = o.middle, w = o === windows[0] ? 0.425 : o.front ? 0.43 : 0.38, h = o === windows[1] ? 0.74 : 0.79
    const face = (part: Part, y0: number, y1: number, z0: number, z1: number, x: number) => flat(part, [[s * x, y0, z0], [s * x, y1, z0], [s * x, y1, z1], [s * x, y0, z1]], [s, 0, 0])
    face(red, y - w, y + w, z - h, z + h, WX)
    face(pane, y - w + 0.11, y + w - 0.11, z - h + 0.11, z + h - 0.11, WX + 0.02)
    if (detail) for (const k of [-0.5, 0, 0.5]) face(red, y + k * (w - 0.11) - 0.02, y + k * (w - 0.11) + 0.02, z - h + 0.11, z + h - 0.11, WX + 0.035)
  }

  // The room behind, its roof falling to the back.
  {
    const [x0, x1, y0, y1] = [-1.1, 2.5, 0.9, 4.4], z = (y: number) => mix(2.72, 2.3, (y - 1.3) / 3.1)
    for (const x of [x0, x1]) flat(null, [[x, y0, 0], [x, y1, 0], [x, y1, z(y1)], [x, y0, z(y0)]], [x === x0 ? -1 : 1, 0, 0])
    flat(null, [[x0, y1, 0], [x1, y1, 0], [x1, y1, z(y1)], [x0, y1, z(y1)]], [0, 1, 0])
    const o = 0.16, ring = (dz: number): V3[] => [[x0 - o, y0, z(y0) + dz], [x1 + o, y0, z(y0) + dz], [x1 + o, y1 + o, z(y1 + o) + dz], [x0 - o, y1 + o, z(y1 + o) + dz]]
    roof.loft([ring(0), ring(0.13)]); roof.cap(ring(0.13), true); roof.cap(ring(0), false)
    const east = (part: Part, ya: number, yb: number, za: number, zb: number, x: number) => flat(part, [[x, ya, za], [x, yb, za], [x, yb, zb], [x, ya, zb]], [1, 0, 0])
    east(red, 2.0, 3.25, 0.85, 2.27, x1 + 0.02)
    east(pane, 2.12, 3.13, 0.97, 2.15, x1 + 0.035)
    if (detail) for (const y of [2.37, 2.625, 2.88]) east(red, y - 0.02, y + 0.02, 0.97, 2.15, x1 + 0.05)
  }

  // The wash shelter: six posts, beams, rafters whose tails show, a metal roof.
  {
    const [x0, x1, y0, y1] = [-8.0, -3.75, -2.1, 4.7], w = detail ? 0.15 : 0.17
    const posts = [-1.75, 1.3, 4.35], xs = [-7.55, -4.3]
    for (const x of xs) {
      for (const y of posts) {
        box(white, x - w, x + w, y - w, y + w, 0, 2.62, false)
        if (detail) { box(white, x - 0.23, x + 0.23, y - 0.23, y + 0.23, 0, 0.42); box(white, x - 0.2, x + 0.2, y - 0.2, y + 0.2, 2.5, 2.62) }
      }
      box(white, x - 0.1, x + 0.1, y0, y1, 2.6, 2.84)
      if (detail) for (let i = 0; i < 2; i++) {
        bar(white, [x, posts[i], 1.95], [x, posts[i] + 0.65, 2.6], 0.1)
        bar(white, [x, posts[i + 1], 1.95], [x, posts[i + 1] - 0.65, 2.6], 0.1)
      }
    }
    if (detail) for (const y of posts) { bar(white, [xs[0], y, 1.95], [xs[0] + 0.65, y, 2.6], 0.1); bar(white, [xs[1], y, 1.95], [xs[1] - 0.65, y, 2.6], 0.1); box(white, xs[0], xs[1], y - 0.08, y + 0.08, 2.6, 2.84) }
    const n = detail ? 12 : 6
    for (let i = 0; i < n; i++) {
      const y = mix(y0 + 0.08, y1 - 0.08, i / (n - 1)), t = detail ? 0.055 : 0.09
      box(white, x0, x1, y - t, y + t, 2.84, 3.02)
    }
    box(roof, x0 + 0.12, x1 - 0.12, y0, y1, 3.02, 3.1)
  }

  // The two gravity pumps: yellow and red on the left, red and yellow on the right.
  // The paving is 0.1 m higher at the right one (terrain grid), so it stands `g` up.
  for (const [x, body, fittings, g] of [[-2.2, yellow, red, 0], [2.2, red, yellow, 0.1]] as [number, Part, Part, number][]) {
    const y = -3.35, up = (stages: [number, number][]) => stages.map(([r, z]): [number, number] => [r, z ? z + g : 0])
    turned(white, x, y, up([[0.55, 0], [0.55, 0.22], [0, 0.22]]))
    turned(body, x, y, up([[0.27, 0.22], [0.25, 0.3], [0.25, 1.86]]))
    turned(fittings, x, y, up([[0.25, 1.86], [0.3, 1.88], [0.3, 1.98], [0, 1.98]]))
    turned(roof, x, y, up([[0.2, 1.98], [0.2, 2.62]]))
    turned(fittings, x, y, up([[0.2, 2.6], [0.35, 2.6], [0.33, 2.74], [0.1, 2.8], [0.07, 2.88]]))
    if (detail) {
      for (let k = 0; k < 6; k++) { const q = (k / 6) * 2 * Math.PI; bar(fittings, [x + 0.24 * Math.cos(q), y + 0.24 * Math.sin(q), 1.95 + g], [x + 0.24 * Math.cos(q), y + 0.24 * Math.sin(q), 2.65 + g], 0.035) }
      bar(fittings, [x + 0.25, y, 1.8 + g], [x + 0.36, y, 1.8 + g], 0.07); bar(fittings, [x + 0.36, y, 1.76 + g], [x + 0.36, y, 2.0 + g], 0.07)
    }
    // The globe: a flat round lamp, a yellow face in a white field and red rim.
    const n = detail ? 16 : 10, zc = 3.1 + g, disc = (r: number, dy: number): V3[] => Array.from({ length: n }, (_, i) => [x + r * Math.cos((i / n) * 2 * Math.PI), y + dy, zc + r * Math.sin((i / n) * 2 * Math.PI)] as V3)
    const near = disc(0.25, -0.09), far = disc(0.25, 0.09)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; red.quad(near[i], far[i], far[j], near[j]); }
    const face = (part: Part, r: number, off: number) => { flat(part, disc(r, -off), [0, -1, 0]); flat(part, disc(r, off), [0, 1, 0]) }
    face(red, 0.25, 0.09)
    face(white, 0.21, 0.1)
    face(yellow, 0.14, 0.11)
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: yellow, material: YELLOW },
    { part: groove, material: GROOVE },
    { part: red, material: RED },
    { part: white, material: WHITE },
    { part: pane, material: PALETTE.window },
    { part: roof, material: { ...PALETTE.roof, color: 0xb9bfc1 } },
  ]
  return writeGlb(ID, parts, { source: `generators/${ID}.ts` })
}

if (import.meta.main) {
  const dir = join(import.meta.dir, '..', 'models')
  writeFileSync(join(dir, `${ID}.glb`), build(false))
  writeFileSync(join(dir, `${ID}.detail.glb`), build(true))
}
