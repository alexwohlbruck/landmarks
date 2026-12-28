/**
 * Wait Chapel, Wake Forest University, Winston-Salem (Larson & Larson, 1956),
 * with the Divinity and Religious Studies wings: procedural, CC0-1.0.
 * bun generators/wsnc-wait-chapel.ts writes models/wsnc-wait-chapel.glb and
 * models/wsnc-wait-chapel.detail.glb (same frame and materials).
 *
 * Identity: OSM way/31267355 (Wait Chapel, wikidata Q7960384) and
 * way/31271378 (Divinity and Religious Studies). One building: the two OSM
 * outlines share their walls, and in the lidar the stage house (roof 20.3)
 * and both flat-roofed wings (15.1) stand directly against the chapel's
 * walls at full height, so they are modelled together and both are replaced.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 321.7 (the
 * mirror fit of the lidar roof; OSM's edges agree), x = 0 on the building's
 * axis. The portico faces -y (south-east), to Hearn Plaza. y keeps the lidar
 * grid's zero. Lidar and OSM outlines agree within about 1 m; no shift.
 * Ground: the terrain falls 4.5 m from the plaza (front) to the service
 * court behind the stage house. y = 0 is that lowest ground as the map draws
 * it (285.2 m, 0.1 m over the lidar grid's lowest point); the plaza is at 5.4
 * and the walls run down to 0. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017).
 * In the code L(h) turns metres above that grid's lowest ground (285.15 m)
 * into model heights. Portico floor 5.9, eaves 17.7, ridge 21.5; six columns
 * at x ±1.9, ±5.7, ±9.5 and one more down each side (raw returns between
 * floor and roof); tower base 12.7 m square, brick stage top 33.5, clock
 * stage cornice 40.3, belfry cornice 47.9, bell-cast cap to 50.8, lantern
 * 54.0, spire radius at each metre up to its tip, finial 72.3 (66.4 m above
 * the portico floor; Wikipedia gives the steeple 213 ft = 65 m); auditorium
 * walls 19.9, flat roof 23.9; shoulders beside the tower 19.3; stage house;
 * wings; the quarter-circle colonnades (deck 12.3, parapet 13.1).
 * From photos, scaled to those heights: the brick stage's belts, pilasters
 * and arched window, clock (3.2 m face), belfry openings, cap profile,
 * lantern oculi, corner obelisks, entablature with 11 triglyphs, doors,
 * the fan-headed windows and keystones of the front bays.
 *
 * Photos (evidence):
 *  c1 "Wait Chapel (2470678221).jpg", kyle tsui, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Wait_Chapel_(2470678221).jpg
 *     — the steeple from close below: pediments over the clocks, keystoned
 *     belfry arches, chamfered corners, Ionic pilaster capitals, finial.
 *  c2 "Wait Chapel Closeup.jpg", Wakediv, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wait_Chapel_Closeup.jpg
 *     — from the south corner: tower sides like its front, side column.
 *  c4 "WakeWaitChapel.jpg", JHMM13, public domain
 *     https://commons.wikimedia.org/wiki/File:WakeWaitChapel.jpg
 *  c5 "UpperQuad ACB.jpg", Jijithecat, public domain
 *     https://commons.wikimedia.org/wiki/File:UpperQuad_ACB.jpg
 *  c6 "WakeForestRolledQuad.jpg", JHMM13, public domain
 *     https://commons.wikimedia.org/wiki/File:WakeForestRolledQuad.jpg
 *  cd "WaitChapelatdusk.jpg", JHMM14, public domain
 *     https://commons.wikimedia.org/wiki/File:WaitChapelatdusk.jpg
 *  cn "WaitChapelAtNight.jpg", JHMM13, public domain
 *     https://commons.wikimedia.org/wiki/File:WaitChapelAtNight.jpg
 *     — night: belfry and clock stage floodlit white, cap fainter, body dark.
 *  f2 "Wake Forest", Kyle T., CC BY 2.0
 *     https://www.flickr.com/photos/wackyland/249324688/
 *     — the colonnade: paired square piers, entablature, open parapet.
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: roofs, plan; it leans enough to
 * show five tall windows on the south-west flank and six bays of windows, three
 * storeys, on the south-west wing.
 *
 * Estimated or doubtful: the flank windows' round heads (from the front
 * bays); the north-east side as the south-west one's mirror; the rear, which
 * no photo shows, is kept plain; five bays in each colonnade.
 * Left out: lettering on the frieze, clock numerals and hands' tracery,
 * louvre blades beyond a few bars, copper seams.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, materialLimit } from './palette'
import { type XY, type Face, arc, archBand, archShape, capRing, ccw, extrudeShape, flatShape, prism, rect } from './sea-tacoma-union-station'
import { box, column } from './nash-tennessee-state-capitol'

// ================================================================ kit (shared with wsnc-reynolda-hall)

/** Offset a convex counter-clockwise ring by d along its edge normals (negative: inward), mitred. */
export function offsetRing(r: XY[], d: number): XY[] {
  const n = r.length
  return r.map((p, i) => {
    const a = r[(i + n - 1) % n], c = r[(i + 1) % n]
    const u: XY = [p[0] - a[0], p[1] - a[1]], v: XY = [c[0] - p[0], c[1] - p[1]]
    const lu = Math.hypot(...u), lv = Math.hypot(...v)
    const n0: XY = [u[1] / lu, -u[0] / lu], n1: XY = [v[1] / lv, -v[0] / lv]
    const k = d / (1 + n0[0] * n1[0] + n0[1] * n1[1])
    return [p[0] + k * (n0[0] + n1[0]), p[1] + k * (n0[1] + n1[1])]
  })
}
export const at = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
/** Sloping faces between two rings of the same corner count, wound outward. */
export const slope = (p: Part, a: XY[], za: number, b: XY[], zb: number) => p.loft([at(a, za), at(b, zb)])
/** A solid ring between two heights, closed top and bottom. */
export function slab(p: Part, r: XY[], z0: number, z1: number, top: Part = p) {
  prism(p, top, r, z0, z1, 0)
  capRing(p, r, z0, false)
}
/** A cornice: a chamfered band growing by `out`, so its edge catches light. */
export function cornice(p: Part, r: XY[], z0: number, z1: number, out: number, top: Part = p) {
  const o = offsetRing(r, out), m = z0 + (z1 - z0) * 0.45
  slope(p, r, z0, o, m)
  slope(p, o, m, o, z1 - 0.08)
  const c = offsetRing(r, out - 0.08)
  slope(p, o, z1 - 0.08, c, z1)
  capRing(top, c, z1)
}
/** A parapet with a back to it: outer face, coping, inner face. */
export function parapet(p: Part, r: XY[], z0: number, z1: number, t = 0.4) {
  const i = offsetRing(r, -t)
  slope(p, r, z0, r, z1)
  const n = r.length
  for (let k = 0; k < n; k++) {
    const j = (k + 1) % n
    p.quad([...r[k], z1], [...r[j], z1], [...i[j], z1], [...i[k], z1])
    p.quad([...i[j], z0], [...i[k], z0], [...i[k], z1], [...i[j], z1])
  }
}
/** A section in (x, z) swept from y0 to y1, closed at both ends. */
export function sweepY(p: Part, sec: XY[], y0: number, y1: number) {
  const f: Face = { o: [0, y0, 0], n: [0, -1] }, s = ccw(sec)
  extrudeShape(p, f, s, y0 - y1, 0)
  flatShape(p, { o: [0, y1, 0], n: [0, 1] }, s.map(([x, z]) => [-x, z] as XY), 0)
}
export const rectS = (s: number, w: number, z0: number, z1: number): XY[] => [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]]

/**
 * A pedimented portico roof on the axis `cx`, its front at yF facing `dir`
 * (-1 south, +1 north), running back to yB: raking cornice, recessed
 * tympanum, metal roof. ze, zr: roof top at eave and ridge.
 */
export function pediment(trim: Part, metal: Part, cx: number, w: number, yF: number, yB: number, dir: 1 | -1, ze: number, zr: number, t: number) {
  const lo = Math.min(yF, yB), hi = Math.max(yF, yB)
  const chev = (dz: number, th: number, g = 0): XY[] => [[cx - w - g, ze + dz], [cx - w - g, ze + dz - th], [cx, zr + dz - th], [cx + w + g, ze + dz - th], [cx + w + g, ze + dz], [cx, zr + dz]]
  sweepY(trim, chev(-0.12, t), lo, hi)
  sweepY(metal, chev(0, 0.12, 0.05), dir < 0 ? lo - 0.04 : lo, dir < 0 ? hi : hi + 0.04)
  // tympanum, half a metre back, and the horizontal cornice under it
  const yT = yF - dir * 0.55
  sweepY(trim, [[cx - w + 0.2, ze - t - 0.1], [cx + w - 0.2, ze - t - 0.1], [cx, zr - t - 0.05]], Math.min(yT, yB), Math.max(yT, yB))
  box(trim, cx - w, lo, cx + w, hi, ze - t - 0.12, ze - t + 0.18)
}

export type Glazing = { trim: Part; win: Part; detail: boolean }
/** A rectangular sash window: a pale surround, the glass, and in detail its sill and a cross of bars. */
export function sash(g: Glazing, f: Face, s: number, w: number, z0: number, z1: number, b = 0.16) {
  if (g.detail) {
    extrudeShape(g.trim, f, rectS(s, w + 2 * b, z0 - b, z1 + b), 0, 0.07)
    extrudeShape(g.trim, f, rectS(s, w + 2 * b + 0.2, z0 - b - 0.14, z0 - b + 0.02), 0, 0.16)
  } else flatShape(g.trim, f, rectS(s, w + 2 * b, z0 - b, z1 + b), 0.03)
  flatShape(g.win, f, rectS(s, w, z0, z1), g.detail ? 0.1 : 0.07)
  if (g.detail) {
    flatShape(g.trim, f, rectS(s, 0.08, z0, z1), 0.13)
    flatShape(g.trim, f, rectS(s, w, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05), 0.14)
  }
}
/** A round-headed window or fanlight (z0 = zs: a lunette), with a stone surround and, on request, a keystone. */
export function roundWindow(g: Glazing, f: Face, s: number, w: number, z0: number, zs: number, o: { b?: number; key?: number; bars?: number; lights?: number } = {}) {
  const b = o.b ?? 0.2, n = g.detail ? 12 : 8
  flatShape(g.win, f, archShape(s, w, z0, zs, n), 0.05)
  if (g.detail) extrudeShape(g.trim, f, archBand(s, zs, w / 2, w / 2 + b, z0, n), 0, 0.12)
  else flatShape(g.trim, f, archShape(s, w + 2 * b, z0, zs, n), 0.02)
  if (o.key) extrudeShape(g.trim, f, [[s - 0.2, zs + w / 2 + 0.05], [s + 0.2, zs + w / 2 + 0.05], [s + 0.32, zs + w / 2 + o.key], [s - 0.32, zs + w / 2 + o.key]], 0, 0.16)
  if (!g.detail) return
  const lights = o.lights ?? 3
  for (let k = 1; k < lights; k++) {
    const x = s - w / 2 + (w * k) / lights
    const top = zs + Math.sqrt(Math.max(0, (w / 2) ** 2 - (x - s) ** 2)) - 0.03
    flatShape(g.trim, f, rectS(x, 0.09, z0, top), 0.08)
  }
  for (let k = 1; k <= (o.bars ?? 0); k++) {
    const z = z0 + ((zs - z0) * k) / (o.bars ?? 1)
    flatShape(g.trim, f, rectS(s, w, z - 0.05, z + 0.05), 0.09)
  }
}

/** The face standing on edge a→b of a counter-clockwise ring, s = 0 at its middle. */
export function edgeFace(a: XY, b: XY): Face {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return { o: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], n: [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
}

export async function emit(id: string, name: string, make: (detail: boolean) => { part: Part; material: MaterialSpec }[], extras: Record<string, unknown>, lowMax: number) {
  for (const detail of [false, true]) {
    const parts = make(detail).filter((p) => p.part.triangles)
    const n = parts.reduce((t, p) => t + p.part.triangles, 0)
    const glb = writeGlb(name, parts, { license: 'CC0-1.0', elevation: 0, frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', ...extras })
    const max = detail ? 40_000 : lowMax, bytes = detail ? 1_500_000 : 250_000
    if (parts.length > materialLimit(parts.map((p) => p.material.name), detail) || n > max || glb.length > bytes) throw new Error(`${id}: over budget: ${n} triangles, ${glb.length} bytes, ${parts.length} materials`)
    const out = new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${n} triangles, ${glb.length} bytes`)
  }
}

// ================================================================ Wait Chapel
/** Lidar height above the grid's lowest ground → model height. */
const BASE = 0.1
const L = (h: number) => h - BASE
const mirror = (half: XY[]): XY[] => ccw([...half, ...half.map(([x, y]) => [-x, y] as XY).reverse()])
const oct = (cy: number, apothem: number): XY[] => arc(0, cy, apothem / Math.cos(Math.PI / 8), 22.5, 382.5, 8).slice(0, -1)
const chamferedSquare = (cy: number, h: number, flat: number): XY[] => [[-flat, cy - h], [flat, cy - h], [h, cy - flat], [h, cy + flat], [flat, cy + h], [-flat, cy + h], [-h, cy + flat], [-h, cy - flat]]
const SIDES: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]
const TY = -21.2 // tower centre

function build(D: boolean) {
  const brick = new Part(), trim = new Part(), copper = new Part(), flat = new Part(), win = new Part(), dark = new Part()
  const g: Glazing = { trim, win, detail: D }

  // ------------------------------------------------------------ auditorium
  const body = mirror([[9.9, -14.6], [17.6, -13.3], [21.2, -6.5], [13.2, 26.3]])
  prism(brick, null, body, 0, L(19.6), 0)
  parapet(trim, offsetRing(body, 0.12), L(19.6), L(20.0), 0.7)
  slope(copper, offsetRing(body, -0.55), L(19.75), offsetRing(body, -5), L(23.8))
  const crown = offsetRing(body, -5)
  slope(copper, crown, L(23.8), offsetRing(body, -5.1), L(24.0))
  capRing(flat, offsetRing(body, -5.1), L(24.0))
  for (let i = 0; i < body.length; i++) {
    const a = body[i], b = body[(i + 1) % body.length], f = edgeFace(a, b), len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const front = a[1] < -6 && b[1] < -6 && f.n[1] < 0 && len < 12
    if (front) {
      // the front bays: a stone belt, and on it a fan window under a keystone
      extrudeShape(trim, f, rectS(0, len, L(14.45), L(14.85)), 0, 0.12)
      roundWindow(g, f, 0, 2.4, L(14.87), L(14.95), { key: 1.5, lights: 4 })
    } else if (len > 25 && Math.abs(f.n[0]) > 0.5) {
      // the long flanks: five tall round-headed windows (aerial)
      const sgn = f.n[0] > 0 ? 1 : -1
      for (const y of [-3.6, 1.5, 6.6, 11.7, 16.6]) roundWindow(g, f, (sgn * (y - f.o[1])) / Math.cos(0.238), 2.3, L(8.4), L(16.4), { key: 0.7, bars: 4 })
    }
  }

  // ------------------------------------------------------------ stage house and rear block
  box(brick, -9.2, 26, 9.2, 39.7, 0, L(18.3), flat)
  for (const sx of [-1, 1]) box(trim, sx < 0 ? -9.3 : 8.5, 26.3, sx < 0 ? -8.5 : 9.3, 39.8, L(17.9), L(18.95))
  sweepY(brick, [[-6, L(18.2)], [6, L(18.2)], [0, L(20.2)]], 26, 39.6)
  sweepY(copper, [[-6.4, L(18.3)], [-6.4, L(18.15)], [0, L(20.2)], [6.4, L(18.15)], [6.4, L(18.3)], [0, L(20.4)]], 25, 39.9)
  box(brick, -9.2, 39.6, 9.2, 46.3, 0, L(11.0), null)
  sweepY(brick, [[-9.2, L(11)], [9.2, L(11)], [0, L(12.75)]], 39.6, 46.2)
  sweepY(copper, [[-9.6, L(11.1)], [-9.6, L(10.85)], [0, L(12.75)], [9.6, L(10.85)], [9.6, L(11.1)], [0, L(12.95)]], 39.7, 46.6)

  // ------------------------------------------------------------ Divinity wings
  for (const sx of [-1, 1]) {
    const w = ccw(([[10, 19.9], [27.8, 19.9], [27.8, 41.6], [17.5, 41.6], [17.5, 36.3], [9, 36.3], [9, 26]] as XY[]).map(([x, y]) => [sx * x, y] as XY))
    prism(brick, null, w, 0, L(15.15), 0)
    capRing(flat, w, L(15.15))
    // parapet only round the free walls: the coping stands on the outer edge
    const cop = (x0: number, y0: number, x1: number, y1: number) => box(trim, Math.min(sx * x0, sx * x1), y0, Math.max(sx * x0, sx * x1), y1, L(15.0), L(15.75))
    cop(14.6, 19.8, 27.9, 20.2); cop(27.5, 20.2, 27.9, 41.7); cop(17.4, 41.3, 27.5, 41.7); cop(17.4, 36.4, 17.8, 41.3); cop(9.3, 36.0, 17.8, 36.4)
    const f: Face = { o: [sx * 27.8, 30.7, 0], n: [sx, 0] }
    for (let k = 0; k < 6; k++) {
      const s = (k - 2.5) * 3.25
      if (D) for (const z of [5.2, 8.7, 12.0]) sash(g, f, s, 1.5, L(z), L(z + 2.0))
      else { sash(g, f, s, 1.6, L(5.2), L(7.2)); sash(g, f, s, 1.6, L(8.7), L(14.0)) }
    }
  }

  // ------------------------------------------------------------ shoulders beside the tower, portico
  box(brick, -9.9, -24.1, 9.9, -14.3, 0, L(19.3), flat)
  for (const sx of [-1, 1]) box(trim, sx < 0 ? -10 : 9.5, -24.2, sx < 0 ? -9.5 : 10, -14.4, L(19.0), L(19.9))
  const FL = L(5.9), ENT = L(14.9)
  box(trim, -10.9, -32.4, 10.9, -23.5, 0, FL, trim)
  box(trim, -11.4, -32.9, 11.4, -23.8, 0, FL - 0.18, trim)
  const col = (x: number, y: number) => column(trim, trim, x, y, 0.8, FL, ENT, { base: 0, capH: 0.75, flare: true, segs: D ? 20 : 10, ax: 1.9, ay: 1.9 })
  for (const x of [-9.5, -5.7, -1.9, 1.9, 5.7, 9.5]) col(x, -31)
  for (const x of [-9.5, 9.5]) { col(x, -27); box(trim, x - 0.65, -24.7, x + 0.65, -24, FL, ENT, null) }
  // entablature: a hollow frame over the columns, and the ceiling inside it
  box(trim, -10.2, -31.7, 10.2, -24, ENT, L(16.0))
  box(trim, -10.15, -31.65, 10.15, -24, L(16.0), L(17.2))
  if (D) {
    box(trim, -10.3, -31.8, 10.3, -24, L(15.88), L(16.02))
    const tri = (f: Face, s: number) => { for (const k of [-0.24, 0, 0.24]) extrudeShape(trim, f, rectS(s + k, 0.15, L(16.02), L(17.0)), 0, 0.12) }
    for (let k = 0; k < 11; k++) tri({ o: [0, -31.65, 0], n: [0, -1] }, -9.5 + k * 1.9)
    for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) tri({ o: [sx * 10.15, -27.8, 0], n: [sx, 0] }, (k - 1.5) * 1.95)
  }
  pediment(trim, copper, 0, 10.75, -32.4, -24.1, -1, L(17.75), L(21.6), 0.55)
  // the way in: the tower's own front stands forward between the side doors
  const door: Face = { o: [0, TY - 6.35, 0], n: [0, -1] }
  extrudeShape(trim, door, archBand(0, L(9.45), 1.05, 1.45, FL, 10), 0, 0.2)
  flatShape(win, door, archShape(0, 2.1, L(9.35), L(9.45), 10), 0.05)
  flatShape(dark, door, rectS(0, 2.1, FL, L(9.0)), 0.06)
  extrudeShape(trim, door, rectS(0, 2.1, L(9.0), L(9.35)), 0, 0.12)
  sash(g, door, 0, 2.3, L(13.1), L(14.7))
  for (const sx of [-1, 1]) {
    const f: Face = { o: [sx * 7.6, -24.1, 0], n: [0, -1] }
    flatShape(trim, f, rectS(0, 2.0, FL, L(9.0)), 0.03)
    flatShape(dark, f, rectS(0, 1.4, FL, L(8.6)), 0.07)
  }
  if (D) { // door leaves and the fanlight's bars
    flatShape(trim, door, rectS(0, 0.08, FL, L(9.0)), 0.09)
    for (const s of [-0.5, 0.5]) flatShape(win, door, rectS(s, 0.62, L(7.2), L(8.8)), 0.09)
    for (const a of [45, 90, 135]) {
      const c = Math.cos((a * Math.PI) / 180), q = Math.sin((a * Math.PI) / 180), h = 0.04
      flatShape(trim, door, [[c * 0.2 - q * h, L(9.45) + q * 0.2 + c * h], [c * 0.2 + q * h, L(9.45) + q * 0.2 - c * h], [c + q * h, L(9.45) + q - c * h], [c - q * h, L(9.45) + q + c * h]], 0.08)
    }
  }

  // ------------------------------------------------------------ the tower's brick stages
  const sq = (h: number) => rect(-h, TY - h, h, TY + h)
  prism(brick, null, sq(6.35), 0, L(24.3), 0)
  slab(trim, sq(6.5), L(24.3), L(24.9))
  prism(brick, null, sq(6.2), L(24.9), L(31.5), 0)
  slab(trim, sq(6.28), L(25.9), L(26.35))
  for (const n of SIDES) {
    const f: Face = { o: [n[0] * 6.2, TY + n[1] * 6.2, 0], n }
    for (const s of [-5.6, -2.55, 2.55, 5.6]) {
      extrudeShape(brick, f, rectS(s, 1.2, L(24.9), L(31.5)), 0, 0.16)
      extrudeShape(trim, f, rectS(s, 1.3, L(25.85), L(26.5)), 0, 0.26)
      extrudeShape(trim, f, rectS(s, D ? 1.1 : 1.4, L(31.05), L(31.55)), 0, 0.28)
      if (D) for (const v of [-0.55, 0.55]) extrudeShape(trim, f, arc(s + v, L(31.2), 0.24, 0, 360, 8).slice(0, -1) as XY[], 0, 0.34)
    }
    roundWindow(g, f, 0, 2.4, L(26.5), L(29.9), { b: 0.18, bars: 3, lights: 4 })
  }
  slab(trim, sq(6.3), L(31.5), L(32.4))
  cornice(trim, sq(6.35), L(32.4), L(33.45), 0.35, copper)
  slope(copper, sq(6.6), L(33.45), sq(5.0), L(33.75))
  // brick quoins up the corners of the base
  if (D) for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (let z = 6.2; z < 24; z += 0.95) {
    const x = sx * 6.1, y = TY + sy * 6.1
    box(brick, x - 0.33, y - 0.33, x + 0.33, y + 0.33, L(z), L(z + 0.72))
  }
  // corner obelisks on copper pedestals
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = sx * 5.6, y = TY + sy * 5.6, ring = (h: number) => rect(x - h, y - h, x + h, y + h)
    slab(copper, ring(0.48), L(33.4), L(34.85))
    slope(trim, ring(0.3), L(34.85), ring(0.42), L(35.2)); slope(trim, ring(0.42), L(35.2), ring(0.27), L(36.3))
    slope(trim, ring(0.27), L(36.3), ring(0.02), L(36.75))
  }

  // ------------------------------------------------------------ clock stage: a chamfered square, pedimented over each clock
  const clock = chamferedSquare(TY, 5.0, 3.05)
  prism(trim, null, clock, L(33.6), L(39.5), 0)
  cornice(trim, clock, L(39.5), L(40.3), 0.4, copper)
  slope(copper, offsetRing(clock, 0.3), L(40.3), oct(TY, 3.95), L(41.3))
  for (const n of SIDES) {
    const f: Face = { o: [n[0] * 5.0, TY + n[1] * 5.0, 0], n }
    extrudeShape(trim, f, [[-3.35, L(40.2)], [3.35, L(40.2)], [0, L(41.4)]], -1.3, 0.42)
    extrudeShape(copper, f, [[-3.45, L(40.18)], [0, L(41.4)], [3.45, L(40.18)], [3.45, L(40.3)], [0, L(41.52)], [-3.45, L(40.3)]], -1.3, 0.46)
    if (D) for (const s of [-2.75, 2.75]) extrudeShape(trim, f, rectS(s, 0.6, L(33.9), L(39.5)), 0, 0.1)
    const c: XY = [0, L(37.2)], disc = (r: number, k: number) => arc(c[0], c[1], r, 0, 360, k).slice(0, -1) as XY[]
    if (D) extrudeShape(trim, f, disc(2.0, 24), 0, 0.08)
    flatShape(dark, f, disc(1.65, D ? 24 : 16), 0.1)
    flatShape(trim, f, disc(1.45, D ? 24 : 16), 0.12)
    for (let k = 0; k < 12; k++) { // the hour marks
      if (!D && k % 3) continue
      const a = (k * Math.PI) / 6, q = Math.cos(a), r = Math.sin(a), h = D ? 0.08 : 0.13
      flatShape(dark, f, [[r * 0.95 - q * h, c[1] + q * 0.95 + r * h], [r * 0.95 + q * h, c[1] + q * 0.95 - r * h], [r * 1.38 + q * h, c[1] + q * 1.38 - r * h], [r * 1.38 - q * h, c[1] + q * 1.38 + r * h]], 0.14)
    }
    const hand = (deg: number, l: number, h: number) => { const a = (deg * Math.PI) / 180, q = Math.cos(a), r = Math.sin(a); flatShape(dark, f, [[-q * h - r * 0.3, c[1] + r * h - q * 0.3], [q * h - r * 0.3, c[1] - r * h - q * 0.3], [r * l, c[1] + q * l]], 0.16) }
    hand(300, 0.95, 0.14); hand(60, 1.3, 0.1) // ten past ten
  }

  // ------------------------------------------------------------ belfry, cap, lantern, spire
  const bel = oct(TY, 3.85)
  prism(trim, null, bel, L(41.0), L(47.2), 0)
  slab(trim, oct(TY, 3.98), L(41.0), L(41.45))
  cornice(trim, bel, L(47.2), L(47.95), 0.35, copper)
  for (let i = 0; i < 8; i++) {
    const f = edgeFace(bel[i], bel[(i + 1) % 8])
    flatShape(dark, f, archShape(0, 2.0, L(41.45), L(45.65), D ? 12 : 8), 0.03)
    extrudeShape(trim, f, archBand(0, L(45.65), 1.0, 1.25, L(41.45), D ? 12 : 8), 0, 0.14)
    if (D) {
      for (const s of [-1, 1]) extrudeShape(trim, f, rectS(s * 1.27, 0.5, L(45.5), L(45.7)), 0, 0.2)
      extrudeShape(trim, f, [[-0.13, L(46.6)], [0.13, L(46.6)], [0.22, L(47.15)], [-0.22, L(47.15)]], 0, 0.24)
      for (let k = 0; k < 7; k++) flatShape(copper, f, rectS(0, 1.98, L(41.9 + k * 0.6), L(42.0 + k * 0.6)), 0.06)
    }
  }
  const prof: [number, number][] = [[4.15, 47.95], [3.75, 48.25], [3.5, 48.7], [3.38, 49.3], [3.12, 50.0], [2.7, 50.5], [2.15, 50.85]]
  for (let k = 0; k + 1 < prof.length; k++) slope(copper, oct(TY, prof[k][0]), L(prof[k][1]), oct(TY, prof[k + 1][0]), L(prof[k + 1][1]))
  const lan = oct(TY, 2.05)
  prism(copper, null, lan, L(50.8), L(53.5), 0)
  cornice(copper, lan, L(53.5), L(54.0), 0.35)
  for (let i = 1; i < 8; i += 2) { // the four faces square to the tower
    const f = edgeFace(lan[i], lan[(i + 1) % 8]), el = (k: number): XY[] => arc(0, 0, 1, 0, 360, D ? 16 : 8).slice(0, -1).map(([x, z]) => [x * 0.42 * k, L(52.2) + z * 0.6 * k] as XY)
    flatShape(trim, f, el(1.25), 0.03); flatShape(dark, f, el(1), 0.06)
    if (D) { flatShape(trim, f, rectS(0, 0.07, L(51.65), L(52.75)), 0.08); flatShape(trim, f, rectS(0, 0.8, L(52.17), L(52.24)), 0.08) }
  }
  const sp: [number, number][] = [[2.35, 54.0], [1.85, 54.5], [1.6, 55.3], [1.42, 57.5], [0.2, 69.0]]
  for (let k = 0; k + 1 < sp.length; k++) slope(copper, oct(TY, sp[k][0]), L(sp[k][1]), oct(TY, sp[k + 1][0]), L(sp[k + 1][1]))
  slab(copper, oct(TY, 0.32), L(68.7), L(69.0))
  ball(copper, 0, TY, L(69.85), 0.6, D ? 14 : 8, D ? 8 : 5)
  box(copper, -0.09, TY - 0.09, 0.09, TY + 0.09, L(70.3), L(72.3))
  // the finial's three prongs, facing the quad
  extrudeShape(copper, { o: [0, TY, 0], n: [0, -1] }, [[-0.62, L(71.75)], [-0.5, L(71.2)], [0, L(70.95)], [0.5, L(71.2)], [0.62, L(71.75)], [0.36, L(71.35)], [0, L(71.18)], [-0.36, L(71.35)]], -0.07, 0.07)
  flatShape(copper, { o: [0, TY, 0], n: [0, 1] }, [[-0.62, L(71.75)], [-0.5, L(71.2)], [0, L(70.95)], [0.5, L(71.2)], [0.62, L(71.75)], [0.36, L(71.35)], [0, L(71.18)], [-0.36, L(71.35)]], 0.07)

  // ------------------------------------------------------------ the quarter-circle colonnades
  for (const sx of [-1, 1]) colonnade(trim, sx, D)

  const up = (n: V3) => (n[2] > 0.7 ? 0.25 : 1)
  const lit = (p: V3, n: V3) => {
    const h = p[2] + BASE
    if (h > 40.9 && Math.abs(p[1] - TY) < 5) return 0.95 * up(n)
    if (h > 33.5 && Math.hypot(p[0], p[1] - TY) < 9) return 0.75 * up(n)
    if (h > 31 && Math.abs(p[1] - TY) < 7.2 && Math.abs(p[0]) < 7.2) return 0.35 * up(n)
    if (p[1] < -30 && h > 5.8 && h < 17.8 && n[1] < 0.3) return 0.12
    return 0
  }
  const cap = (p: V3, n: V3) => { const h = p[2] + BASE; return h > 47.9 && Math.abs(p[1] - TY) < 5 ? Math.max(0.06, 0.4 - (h - 48) * 0.035) : 0 }
  return [
    { part: brick, material: { ...finish('wait-brick', 0xbd7b64), floodlight: (p: V3, n: V3) => (p[2] > L(24) && n[2] < 0.7 ? 0.15 : 0) } },
    { part: trim, material: { ...finish('wait-cream', 0xf4ecd8), floodlight: lit } },
    { part: copper, material: { ...finish('wait-green-copper', 0x86b0a2), floodlight: cap } },
    { part: flat, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('wait-louvre', 0x4d5a58) },
  ]
}

/** A small sphere, smooth. */
function ball(p: Part, cx: number, cy: number, cz: number, r: number, n: number, m: number) {
  const v = (i: number, j: number): V3 => { const a = (2 * Math.PI * i) / n, b = Math.PI * (j / m - 0.5); return [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)] }
  const P = (q: V3): V3 => [cx + q[0] * r, cy + q[1] * r, cz + q[2] * r]
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const a = v(i, j), b = v(i + 1, j), c = v(i + 1, j + 1), d = v(i, j + 1)
    if (j > 0) p.tri(P(a), P(b), P(c), undefined, undefined, undefined, [a, b, c])
    if (j < m - 1) p.tri(P(a), P(c), P(d), undefined, undefined, undefined, [a, c, d])
  }
}

/** Two rows of square piers carrying a flat deck with a parapet, from the auditorium's corner to the residence hall. */
function colonnade(trim: Part, sx: number, D: boolean) {
  const C: XY = [9.9, -24], R = 17.1, W = 2.1, A1 = 58, bays = 5
  const pt = (a: number, r: number): XY => { const t = (a * Math.PI) / 180; return [sx * (C[0] + r * Math.cos(t)), C[1] + r * Math.sin(t)] }
  const n = D ? 20 : 10
  const band = (r0: number, r1: number, z0: number, z1: number) => {
    const ring: XY[] = []
    for (let k = 0; k <= n; k++) ring.push(pt((A1 * k) / n, r1))
    for (let k = n; k >= 0; k--) ring.push(pt((A1 * k) / n, r0))
    const c = ccw(ring)
    prism(trim, trim, c, z0, z1, 20)
    capRing(trim, c, z0, false)
  }
  band(R - W, R + W, L(11.2), L(12.25))
  if (D) band(R - W - 0.15, R + W + 0.15, L(11.95), L(12.28))
  for (const r of [R - W + 0.12, R + W - 0.12]) {
    if (!D) { band(r - 0.12, r + 0.12, L(12.25), L(13.1)); continue }
    band(r - 0.14, r + 0.14, L(12.95), L(13.12))
    for (let k = 0; k <= 23; k++) pier(pt(0.4 + ((A1 - 0.8) * k) / 23, r), 0.4 + ((A1 - 0.8) * k) / 23, k % 4 ? 0.07 : 0.2, L(12.2), L(13.0))
  }
  function pier(p: XY, a: number, h: number, z0: number, z1: number) {
    const t = (sx * a * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t)
    const ring = ([[-h, -h], [h, -h], [h, h], [-h, h]] as XY[]).map(([u, v]) => [p[0] + u * c - v * s, p[1] + u * s + v * c] as XY)
    prism(trim, trim, ring, z0, z1, 0)
  }
  for (let k = 0; k <= bays; k++) for (const r of [R - W + 0.4, R + W - 0.4]) {
    const a = 1.5 + (47 * k) / bays
    pier(pt(a, r), a, 0.33, 0.5, L(11.2))
    if (D) pier(pt(a, r), a, 0.45, L(10.95), L(11.25))
  }
}

if (import.meta.main)
  await emit('wsnc-wait-chapel', 'Wait Chapel', build, { bearing: 321.7, height: L(72.3), replaces: ['way/31267355', 'way/31271378'] }, 6500)
