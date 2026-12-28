/**
 * Fury 325, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-fury-325.ts   (REPORT=1 for the element table and the energy check)
 * Writes models/carowinds-fury-325.glb, .detail.glb and .below.glb.
 *
 * Bolliger & Mabillard giga coaster, opened 28 March 2015, on both sides of
 * the state line. The track is not built from a list of elements but from its
 * measured centreline (ROWS), so plan, height and bank are the real ones.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Park frame about 80.943 W,
 * 35.103 N (ORIGIN), scaled as the map scales; model origin at ANCHOR; heights
 * in the data are NAVD88 metres, DATUM is the model's y = 0.
 *
 * Sources
 * - USGS 3DEP lidar, USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019, public
 *   domain, about 17 returns per m2 over the whole park. Every class is used:
 *   most of the track is classed as vegetation (5), the top of the lift as
 *   unassigned (1). Centreline, rail height, bank, supports, station roof,
 *   sheds, queue shades and both signs are measured in it.
 * - NC OneMap orthoimagery (latest), NC OneMap terms: free and unrestricted
 *   use: roof outlines and colours, footings, the shades.
 * - OpenStreetMap (ODbL): the order and direction of the track, the train
 *   shed's outline (way/886370855).
 * - Published (RCDB 12273, Wikipedia "Fury 325"): 325 ft (99.1 m) high, a
 *   320 ft drop at 81 degrees, 6,602 ft (2,012 m) long, 95 mph, a 190 ft
 *   barrel turn, a 91 degree overbanked horseshoe.
 *
 * Photos (Wikimedia Commons, category "Fury 325")
 * - ThrillZing, October 2024, CC BY 4.0: "Fury 325's lift hill beside the
 *   station's spiral stair tower", "Fury 325's lift hill and white truss
 *   supports from below the station", "Fury 325's white supports and teal
 *   track curving away from the 320-foot drop", "Fury 325's long teal airtime
 *   hills and white supports stretching over the lawn", "Fury 325's teal track
 *   sweeping over a white support", "Fury 325's drop curving down over the
 *   trees", "A Fury 325 train heading toward the turnaround with the drop
 *   behind", "The winged Fury 325 entrance sign above a planter on the
 *   Carowinds midway" (the sign's letters are traced from it), "The winged Fury
 *   325 sign in front of the white lift structure and hexagon entrance markers".
 * - "Fury 325 (Carowinds) 2.jpg", "4", "6", Jeremy Thompson, CC BY 2.0, 2023;
 *   "Fury 325 (Carowinds) 1.jpg", Martin Lewison, CC BY-SA 2.0, 2015;
 *   "Carowinds-Fury325Entry.JPG", Ronwen1, CC BY-SA 4.0, 2015: the station,
 *   its stairs and the entrance; "Painted fence next to Fury 325.jpg",
 *   Therguy10, CC BY-SA 4.0, 2025: the ride as it stands today.
 * Look-only (night): NewsPlusNotes, "Fury 325's Impressive Night Look",
 *   February 2015; ImagiNERDing, "Carowinds Fury 325 at Night!", April 2016:
 *   the lift glows green from LED strips along the track.
 *
 * Measured: the rail tops every 4 m (about 0.15 m), the bank (about 8
 * degrees), most of the 162 support legs with their feet, the ties and braces of the lift, the
 * roof planes, the place and size of both signs. Drawn length 1,987 m against
 * 2,012 published, steepest 81 degrees, crest 98 m over the ground under it.
 * The dive under the park's entrance walkway: the pit's terraces, walls and
 * floor, the walkway and the rails on both sides of it are measured in the
 * same lidar (about 0.1 m). Only the 11 m under the walkway itself are
 * interpolated: the rails run through their lowest point there, about 5 m under
 * the walkway. The on-ride video "Fury 325 Carowinds POV.webm" (Coaster Thrills,
 * 2022, CC BY 3.0, 40 to 43 s) shows the rest: the block walls, planted beds,
 * pillars, clear screens over the track, the stair, and the green hexagon frames
 * under the walkway, six of them, their size taken between the pillars. The
 * beds are `grass-bed`: the map's own shrubs (OSM natural=shrub) stand on them.
 * The fence round the pit and its rubble edge are left out.
 * A map that opens its ground (`opening`, docs/reference.md) draws
 * models/carowinds-fury-325.below.glb: the detail model with the whole pit. On
 * closed ground the map's own, softer trench shows under the walkway.
 * Estimated: the depth of the box spine (1.35 m, 2.15 m on the lift, from the
 * photos); columns straight under low track, which the lidar cannot see and the
 * photos show; the places of the lime pedestals; the station's rooms under the platform and its stairs; where
 * exactly the LED strips sit (drawn on the lime edge of the lift's spine).
 *
 * Signs: the winged entrance sign is lettered in its real letterforms, although
 * STYLE.md keeps lettering for famous signs: this rework letters each ride's
 * own name sign. The hexagon markers keep their F and arrows; "FAST LANE" and
 * "ENTRANCE" under them are 0.1 m high and left out, as are fences, planting
 * and the safety nets.
 *
 * The close-up models move (STYLE.md, "Animation"): one of the ride's trains, eight cars of four,
 * runs the measured track in a loop of about 2 min, empty. Its speed is the
 * energy check's; lift, station and brakes are paced by estimate. Frame 0 has
 * it standing in the station.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, catwalk, clearOf, dot, mul, nearest, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'

// -------------------------------------- shared with the other Carowinds coasters ----
/** Carowinds' park frame: metres east and north of this point, as the map scales them. */
export const ORIGIN: P2 = [-80.943, 35.103]
const MX = 111319.49 * Math.cos((ORIGIN[1] * Math.PI) / 180), MY = 111319.49
export const toPark = ([lon, lat]: P2): P2 => [(lon - ORIGIN[0]) * MX, (lat - ORIGIN[1]) * MY]
export const toLonLat = ([x, y]: P2): P2 => [ORIGIN[0] + x / MX, ORIGIN[1] + y / MY]

/**
 * Frames about every metre along a measured, closed centreline: rows of x, y,
 * z (rail tops) and bank in degrees, positive leaning the riders' up to the
 * left of travel. `s` is the distance along the track.
 */
export function measured(rows: number[], origin: V3, sub_ = 4): TrackFrame[] {
  const n = rows.length / 4, at = (i: number) => rows.slice((((i % n) + n) % n) * 4, (((i % n) + n) % n) * 4 + 4)
  const pts: { p: V3; b: number }[] = []
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    for (let k = 0; k < sub_; k++) {
      const u = k / sub_, q = [0, 1, 2, 3].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u ** 3))
      pts.push({ p: sub([q[0], q[1], q[2]], origin), b: (q[3] * Math.PI) / 180 })
    }
  }
  let s = 0
  return pts.map(({ p, b }, i) => {
    const m = pts.length, prev = pts[(i - 1 + m) % m].p, next = pts[(i + 1) % m].p, t = unit(sub(next, prev))
    if (i) s += Math.hypot(...sub(p, prev))
    const up0 = unit(sub([0, 0, 1], mul(t, t[2]))), left0 = cross(up0, t), up = add(mul(up0, Math.cos(b)), mul(left0, Math.sin(b)))
    return { p, t, up, left: cross(up, t), s }
  })
}

export interface Section { gauge: number; r: number; sides: number; top: number; depth: number; width: number }
const thin = (F: TrackFrame[], step: number, deg: number) => {
  const keep = [F[0]], c = Math.cos((deg * Math.PI) / 180), e = Math.cos((1.4 * deg * Math.PI) / 180)
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > step || dot(f.t, l.t) < c || dot(f.up, l.up) < e) keep.push(f) }
  return [...keep, F[0]]
}
const on = (f: TrackFrame, l: number, u: number): V3 => add(f.p, add(mul(f.left, l), mul(f.up, u)))
/** Sweeps a section (offset left, height over the rails, its normal in the same terms) along the frames, one part per side. */
function sweep(keep: TrackFrame[], sides: { p: Part; a: (f: TrackFrame) => P2; b: (f: TrackFrame) => P2; n: [P2, P2] }[]) {
  const dir = (f: TrackFrame, n: P2) => unit(add(mul(f.left, n[0]), mul(f.up, n[1])))
  for (let i = 0; i + 1 < keep.length; i++) for (const q of sides) {
    const f = keep[i], g = keep[i + 1], A = on(f, ...q.a(f)), B = on(f, ...q.b(f)), C = on(g, ...q.b(g)), D = on(g, ...q.a(g))
    q.p.tri(A, B, C, undefined, undefined, undefined, [dir(f, q.n[0]), dir(f, q.n[1]), dir(g, q.n[1])])
    q.p.tri(A, C, D, undefined, undefined, undefined, [dir(f, q.n[0]), dir(g, q.n[1]), dir(g, q.n[0])])
  }
}
/**
 * B&M's box track, one step finer: two rails, a box spine painted `rail` on
 * its top and sides and `under` beneath, and the V-shaped ties every `tie` m.
 * `depth` can change along the track (a lift's spine is far deeper).
 */
export function boxTrack(rail: Part, under: Part, F: TrackFrame[], o: Section & { tie: number; depthAt?: (f: TrackFrame) => number }) {
  const keep = thin(F, 9, 6.5), w = o.width / 2, d = o.depthAt ?? (() => o.depth), c = (v: P2) => () => v
  const ring = Array.from({ length: o.sides }, (_, k) => (k / o.sides) * 2 * Math.PI + Math.PI / o.sides)
  sweep(keep, [
    ...[1, -1].flatMap((sg) => ring.map((x, k) => {
      const y = ring[(k + 1) % o.sides], q = (g: number): P2 => [(sg * o.gauge) / 2 + Math.cos(g) * o.r, -o.r + Math.sin(g) * o.r]
      return { p: rail, a: c(q(x)), b: c(q(y)), n: [[Math.cos(x), Math.sin(x)], [Math.cos(y), Math.sin(y)]] as [P2, P2] }
    })),
    { p: rail, a: c([w, -o.top]), b: c([-w, -o.top]), n: [[0, 1], [0, 1]] },
    ...[1, -1].map((sg) => ({ p: rail, a: c([sg * w, -o.top]), b: (f: TrackFrame): P2 => [sg * w, -d(f)], n: [[sg, 0], [sg, 0]] as [P2, P2] })),
    { p: under, a: (f) => [w, -d(f)], b: (f) => [-w, -d(f)], n: [[0, -1], [0, -1]] },
  ])
  let run = 0
  for (let i = 1; i < F.length; i++) {
    run += Math.hypot(...sub(F[i].p, F[i - 1].p))
    if (run < o.tie) continue
    run = 0
    const f = F[i], h = mul(f.t, 0.1)
    for (const sg of [1, -1]) {
      const P = [on(f, sg * 0.1, -o.top + 0.02), on(f, (sg * o.gauge) / 2, -o.r), on(f, (sg * o.gauge) / 2, -o.r * 2), on(f, sg * w, -o.top - 0.4)]
      poly(rail, P.map((q) => add(q, h)), f.t); poly(rail, P.map((q) => sub(q, h)), mul(f.t, -1))
      poly(rail, [add(P[0], h), add(P[1], h), sub(P[1], h), sub(P[0], h)], f.up)
    }
  }
}
/** The low model's track: a broad band on a keel, `rail` on top and sides, `under` beneath. */
export function broadTrack(rail: Part, under: Part, F: TrackFrame[], o: { W: number; keel: number; depth: number; deg: number }) {
  const w = o.W / 2, k = o.keel / 2, c = (v: P2) => () => v
  sweep(thin(F, 24, o.deg), [
    { p: rail, a: c([w, 0]), b: c([-w, 0]), n: [[0, 1], [0, 1]] },
    ...[1, -1].map((sg) => ({ p: rail, a: c([sg * w, 0]), b: c([sg * k, -o.depth]), n: [[sg, -0.3], [sg, -0.3]] as [P2, P2] })),
    { p: under, a: c([k, -o.depth]), b: c([-k, -o.depth]), n: [[0, -1], [0, -1]] },
  ])
}


/** Drawn length, steepest pitch, tightest bends, and the train's energy from the crest `i0` to frame `i1`: head lost per metre is a + b x head. */
export function report(F: TrackFrame[], i0: number, i1: number, losses: P2, close = true) {
  const n = F.length, L = (i: number) => Math.hypot(...sub(F[(i + 1) % n].p, F[i % n].p)), deg = (x: number) => (x * 180) / Math.PI
  let len = 0
  for (let i = 0; i < n - (close ? 0 : 1); i++) len += L(i)
  const bend = F.map((f, i) => deg(Math.acos(Math.min(1, dot(f.t, F[(i + 1) % n].t)))) / (L(i) || 1)), roll = F.map((f, i) => deg(Math.acos(Math.min(1, dot(f.up, sub(F[(i + 1) % n].up, mul(f.t, dot(f.t, F[(i + 1) % n].up))))))) / (L(i) || 1))
  let e = F[i0].p[2] + 1, low = Infinity, lowS = 0, top = 0
  for (let i = i0; i !== i1; i = (i + 1) % n) { const h = e - F[i].p[2]; if (i !== i0 && h < low && L(i) > 0) { low = h; lowS = F[i].s } top = Math.max(top, h); e -= (losses[0] + losses[1] * h) * L(i) }
  const m = bend.indexOf(Math.max(...bend)), q = roll.indexOf(Math.max(...roll))
  console.log(`track ${len.toFixed(0)} m; steepest ${deg(Math.asin(Math.min(...F.map((f) => f.t[2])))).toFixed(1)} deg; tightest bend ${bend[m].toFixed(1)} deg/m at s ${F[m].s.toFixed(0)}; fastest roll ${roll[q].toFixed(1)} deg/m at s ${F[q].s.toFixed(0)}; most bank ${deg(Math.max(...F.map((f) => Math.acos(Math.max(-1, Math.min(1, dot(f.up, unit(sub([0, 0, 1], mul(f.t, f.t[2]))))))))) ).toFixed(0)} deg`)
  console.log(`energy: ${(Math.sqrt(2 * 9.81 * top) * 3.6).toFixed(0)} km/h at most, least head ${low.toFixed(1)} m at s ${lowS.toFixed(0)}${low < 0.8 ? '  WARNING: the train would stall' : ''}`)
}
/** Ear-clips a simple plan polygon into triangles. */
export function clip(P: Pt[]): [Pt, Pt, Pt][] {
  const cz = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  let q = [...P]
  if (q.reduce((s, p, i) => s + p[0] * q[(i + 1) % q.length][1] - q[(i + 1) % q.length][0] * p[1], 0) < 0) q = q.reverse()
  const out: [Pt, Pt, Pt][] = []
  while (q.length > 3) {
    const i = q.findIndex((b, k) => { const a = q[(k - 1 + q.length) % q.length], c = q[(k + 1) % q.length]; return cz(a, b, c) > 0 && q.every((x) => x === a || x === b || x === c || !(cz(a, b, x) >= 0 && cz(b, c, x) >= 0 && cz(c, a, x) >= 0)) })
    if (i < 0) break
    out.push([q[(i - 1 + q.length) % q.length], q[i], q[(i + 1) % q.length]]); q.splice(i, 1)
  }
  out.push([q[0], q[1], q[2]])
  return out
}
/** A flat cut-out standing on a sign: its front `w1` out, and with `w0` its edges and back. `place` maps (right, up, out) to the model. */
export function cutout(p: Part, P: Pt[], place: (u: number, v: number, w: number) => V3, w1: number, w0?: number, back = p) {
  const out = sub(place(0, 0, 1), place(0, 0, 0))
  for (const t of clip(P)) { poly(p, t.map(([u, v]) => place(u, v, w1)), out); if (w0 !== undefined) poly(back, t.map(([u, v]) => place(u, v, w0)), mul(out, -1)) }
  if (w0 === undefined) return
  const ccw = P.reduce((s, q, i) => s + q[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * q[1], 0) > 0 ? 1 : -1
  P.forEach((a, i) => { const b = P[(i + 1) % P.length], n = sub(place((b[1] - a[1]) * ccw, -(b[0] - a[0]) * ccw, 0), place(0, 0, 0)); poly(p, [place(...a, w0), place(...b, w0), place(...b, w1), place(...a, w1)], n) })
}

// ------------------------------------------------------------- Fury 325 ----
/** The anchor in the lidar's frame. The catalog places it 0.75 m west and 1.5 m north of this: the lidar (NAD83) lies that far from the state aerials and OSM, measured over the parking lots. */
const ANCHOR = toPark([-80.940255, 35.1052067])
/** How far the legs run on under their ground: the map's terrain is smoother than the lidar's, up to 1 m lower at a foot. */
const SUNK = 0.4
/** The lowest foot, in the trench under the entrance bridge. */
const DATUM = 186.7 - SUNK
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z: number): V3 => sub([x, y, z], O)

// The rail tops, every 4 m from the lift's crest in the direction of travel: x, y, z, bank.
const ROWS = [
  205.61,335.64,287.98,0, 209.1,337.13,286.74,0, 212.14,338.39,284.45,0, 214.67,339.29,281.45,0, 216.73,339.96,278.05,0, 218.42,340.55,274.46,0,
  219.86,341.1,270.75,0, 221.1,341.61,266.98,0, 222.19,342.08,263.15,0, 223.16,342.45,259.28,0, 224,342.71,255.38,0, 224.71,342.93,251.44,0,
  225.36,343.17,247.5,0, 225.98,343.38,243.55,0, 226.6,343.62,239.61,0, 227.29,343.91,235.69,0, 228.13,344.26,231.8,0, 229.22,344.65,227.99,0,
  230.62,345.14,224.29,0, 232.34,345.76,220.75,0, 234.33,346.49,217.37,0, 236.57,347.34,214.19,0, 239.03,348.29,211.19,0, 241.71,349.3,208.41,0,
  244.57,350.37,205.85,0, 247.59,351.51,203.51,0, 250.76,352.68,201.4,0, 254.05,353.9,199.5,0, 257.45,355.17,197.84,-1, 260.94,356.48,196.42,0,
  264.5,357.83,195.24,0, 268.12,359.21,194.28,1, 271.78,360.62,193.56,2, 275.48,362.05,193.07,2, 279.2,363.46,192.8,2, 282.95,364.82,192.76,1,
  286.71,366.15,192.97,0, 290.44,367.49,193.4,-2, 294.14,368.84,194.05,-4, 297.79,370.2,194.93,-5, 301.33,371.64,196.06,-2, 304.7,373.23,197.43,8,
  307.93,374.95,198.99,22, 311.06,376.68,200.71,36, 314.11,378.34,202.59,45, 317.03,380.07,204.63,49, 319.72,382,206.77,50, 322.18,384.16,208.99,50,
  324.43,386.49,211.27,48, 326.52,388.92,213.62,47, 328.47,391.29,216.12,45, 330.3,393.55,218.82,42, 332.15,395.79,221.56,32,
  334.05,398.07,224.23,16, 335.92,400.4,226.9,-8, 337.69,402.75,229.61,-36, 339.47,405.08,232.3,-65, 341.37,407.4,234.93,-89,
  343.4,409.69,237.46,-104, 345.63,411.93,239.84,-109, 348.17,414.04,241.97,-109, 351.07,415.96,243.8,-107, 354.3,417.56,245.31,-105,
  357.83,418.66,246.5,-103, 361.58,419.12,247.37,-102, 365.39,418.86,247.88,-101, 369.08,417.81,248.03,-101, 372.46,415.99,247.81,-101,
  375.37,413.55,247.21,-100, 377.73,410.65,246.25,-100, 379.48,407.41,245.06,-102, 380.63,403.97,243.65,-105, 381.27,400.53,241.92,-105,
  381.56,397.25,239.77,-99, 381.65,394.11,237.35,-88, 381.6,390.98,234.88,-73, 381.36,387.81,232.48,-54, 380.98,384.71,230,-34,
  380.61,381.72,227.36,-17, 380.32,378.78,224.66,-7, 380.07,375.81,221.99,-5, 379.85,372.79,219.38,-8, 379.72,369.72,216.82,-11,
  379.71,366.61,214.32,-13, 379.81,363.44,211.9,-14, 380,360.2,209.58,-15, 380.3,356.87,207.41,-16, 380.75,353.46,205.39,-16,
  381.35,349.99,203.53,-14, 382.14,346.47,201.87,-5, 383.14,342.9,200.43,10, 384.33,339.33,199.17,28, 385.63,335.75,198.04,44,
  386.97,332.14,197.14,55, 388.36,328.49,196.48,62, 389.98,324.92,196,65, 391.88,321.48,195.68,66, 393.97,318.12,195.56,66, 396.17,314.83,195.62,65,
  398.51,311.65,195.88,64, 401.05,308.63,196.29,62, 403.77,305.8,196.84,60, 406.65,303.16,197.51,58, 409.69,300.73,198.28,58,
  412.89,298.55,199.13,60, 416.24,296.61,200.04,62, 419.67,294.88,201.04,63, 423.19,293.39,202.12,62, 426.78,292.1,203.25,58, 430.38,290.9,204.44,49,
  433.96,289.61,205.66,36, 437.53,288.23,206.83,19, 441.13,286.88,207.99,-1, 444.76,285.67,209.17,-25, 448.41,284.47,210.26,-49,
  452.08,283.18,211.16,-70, 455.75,281.85,211.89,-85, 459.4,280.48,212.56,-95, 462.99,278.95,213.18,-101, 466.49,277.17,213.61,-104,
  469.87,275.15,213.65,-103, 473.02,272.86,213.25,-99, 475.84,270.27,212.5,-94, 478.28,267.37,211.56,-90, 480.34,264.24,210.55,-88,
  482.01,260.91,209.47,-89, 483.23,257.45,208.26,-89, 484.04,253.9,206.92,-89, 484.49,250.31,205.48,-86, 484.65,246.7,203.98,-80,
  484.49,243.07,202.48,-72, 483.98,239.42,201.09,-63, 483.16,235.76,199.77,-53, 482.05,232.19,198.39,-38, 480.65,228.75,196.97,-21,
  479.03,225.34,195.71,-5, 477.34,221.86,194.74,3, 475.68,218.3,194.03,5, 474.04,214.69,193.56,4, 472.39,211.08,193.35,3, 470.7,207.47,193.45,2,
  469.01,203.89,193.86,0, 467.34,200.32,194.5,-1, 465.7,196.78,195.33,-3, 464.06,193.27,196.3,-4, 462.37,189.82,197.41,-1, 460.6,186.44,198.63,8,
  458.81,183.08,199.84,25, 457.13,179.62,200.92,46, 455.7,176.01,201.8,67, 454.43,172.31,202.58,85, 453.22,168.62,203.39,97, 452.11,164.92,204.2,104,
  451.25,161.14,204.84,107, 450.65,157.24,205.17,108, 450.23,153.3,205.18,107, 450.03,149.35,204.93,106, 450.09,145.42,204.4,106,
  450.37,141.55,203.58,104, 450.83,137.8,202.43,99, 451.45,134.13,201.08,87, 452.24,130.48,199.74,72, 453.25,126.84,198.51,57,
  454.59,123.29,197.39,43, 456.28,119.87,196.33,30, 458.15,116.51,195.36,17, 460.09,113.15,194.54,6, 462.14,109.8,194.06,-2, 464.35,106.51,194.01,-4,
  466.64,103.26,194.35,-3, 468.89,100.05,195.03,-2, 471.03,96.87,196.07,-5, 473.01,93.72,197.44,-15, 474.87,90.62,199.07,-30,
  476.59,87.57,200.91,-43, 478.01,84.5,202.92,-51, 478.96,81.32,205.04,-53, 479.41,78.04,207.2,-55, 479.4,74.76,209.41,-58, 478.96,71.62,211.72,-62,
  478.05,68.67,214.12,-66, 476.63,65.97,216.52,-71, 474.72,63.59,218.88,-76, 472.33,61.64,221.16,-83, 469.53,60.27,223.33,-88,
  466.44,59.61,225.4,-91, 463.31,59.77,227.46,-92, 460.4,60.83,229.53,-92, 457.91,62.76,231.52,-92, 456.08,65.4,233.37,-91, 455.11,68.55,235.07,-90,
  454.93,72.03,236.6,-84, 455.15,75.76,237.81,-72, 455.37,79.67,238.48,-54, 455.53,83.7,238.44,-36, 455.78,87.66,237.66,-25, 456.19,91.41,236.2,-22,
  456.7,94.89,234.18,-22, 457.27,98.11,231.78,-17, 457.86,101.07,229.11,-6, 458.43,103.8,226.2,9, 458.98,106.33,223.12,19, 459.5,108.75,219.94,21,
  460,111.08,216.73,18, 460.53,113.38,213.49,12, 461.06,115.67,210.26,7, 461.54,118.01,207.05,3, 461.94,120.47,203.94,1, 462.31,123.15,201.01,0,
  462.7,126.09,198.35,0, 463.13,129.25,195.95,0, 463.59,132.6,193.8,1, 464.07,136.14,192.12,2, 464.57,139.82,190.72,3, 465.08,143.55,189.6,4,
  465.59,147.29,188.78,4, 466.1,151.01,188.25,3, 466.61,154.74,188.03,3, 467.13,158.47,188.11,3, 467.64,162.2,188.5,2, 468.15,165.93,189.18,1,
  468.67,169.66,190.2,1, 469.19,173.37,191.55,0, 469.7,177.01,193.24,0, 470.21,180.57,194.98,0, 470.7,184.05,196.91,0, 471.16,187.48,198.92,-1,
  471.6,190.88,200.98,-1, 472.09,194.26,203.06,-2, 472.64,197.62,205.16,-3, 473.23,200.94,207.31,0, 473.84,204.24,209.5,11, 474.43,207.58,211.61,31,
  474.9,211.01,213.59,56, 475.2,214.48,215.51,78, 475.31,217.95,217.42,96, 475.16,221.5,219.09,106, 474.68,225.18,220.3,109,
  473.81,228.94,221.03,110, 472.53,232.63,221.37,109, 470.83,236.14,221.33,107, 468.77,239.41,220.83,103, 466.42,242.4,219.91,93,
  463.86,245.18,218.79,77, 461.11,247.79,217.64,56, 458.2,250.19,216.4,32, 455.22,252.42,214.98,13, 452.22,254.6,213.47,2, 449.19,256.79,212.04,-1,
  446.14,258.99,210.68,1, 443.11,261.24,209.33,4, 440.13,263.54,207.97,6, 437.18,265.87,206.61,7, 434.26,268.24,205.25,7, 431.38,270.67,203.9,6,
  428.54,273.15,202.57,5, 425.71,275.65,201.24,4, 422.89,278.17,199.95,3, 420.07,280.72,198.71,2, 417.24,283.3,197.58,1, 414.39,285.92,196.61,0,
  411.48,288.55,195.86,0, 408.53,291.18,195.35,0, 405.56,293.81,195.19,1, 402.6,296.46,195.46,1, 399.68,299.09,196.1,1, 396.83,301.68,197.1,0,
  394.07,304.19,198.51,-1, 391.43,306.57,200.31,-2, 388.91,308.83,202.42,-2, 386.52,310.97,204.8,-2, 384.25,313.06,207.34,-2,
  382.03,315.13,209.94,-2, 379.76,317.16,212.52,-2, 377.4,319.19,215.03,-2, 374.98,321.27,217.47,-1, 372.51,323.48,219.76,-1, 369.94,325.84,221.76,0,
  367.2,328.33,223.34,0, 364.29,330.93,224.36,0, 361.3,333.6,224.75,0, 358.29,336.27,224.47,1, 355.36,338.88,223.54,1, 352.57,341.37,222.05,1,
  349.97,343.75,220.1,1, 347.53,345.96,217.79,1, 345.22,347.99,215.21,1, 343.03,349.9,212.44,2, 340.94,351.74,209.56,3, 338.87,353.58,206.67,3,
  336.73,355.49,203.89,4, 334.48,357.52,201.3,4, 332.07,359.7,198.99,4, 329.49,362.02,197.03,4, 326.76,364.47,195.48,1, 323.9,367.01,194.42,-9,
  320.97,369.61,193.8,-24, 318.14,372.35,193.57,-40, 315.57,375.31,193.67,-52, 313.34,378.54,194,-57, 311.54,382.02,194.44,-59,
  310.21,385.68,195.01,-62, 309.38,389.44,195.78,-66, 309.04,393.22,196.74,-70, 309.21,396.98,197.76,-73, 309.92,400.66,198.79,-76,
  311.14,404.2,199.81,-78, 312.78,407.57,200.82,-78, 314.78,410.77,201.78,-75, 317.15,413.7,202.68,-72, 319.95,416.23,203.6,-69,
  323.11,418.3,204.56,-68, 326.52,419.97,205.48,-67, 330.12,421.25,206.32,-65, 333.85,422.08,207.16,-62, 337.64,422.41,208.04,-61,
  341.46,422.23,208.91,-61, 345.24,421.55,209.72,-61, 348.93,420.41,210.44,-62, 352.49,418.86,211.05,-62, 355.84,416.88,211.56,-63,
  358.93,414.49,211.93,-65, 361.74,411.76,212.15,-67, 364.25,408.74,212.2,-68, 366.38,405.45,212.08,-69, 368.09,401.92,211.82,-69,
  369.4,398.23,211.44,-69, 370.29,394.44,210.95,-69, 370.77,390.6,210.32,-70, 370.86,386.75,209.51,-70, 370.59,382.95,208.54,-69,
  369.96,379.22,207.43,-68, 368.97,375.6,206.23,-68, 367.63,372.12,204.95,-68, 365.95,368.82,203.61,-67, 363.96,365.71,202.25,-67,
  361.67,362.8,200.89,-68, 359.08,360.16,199.54,-68, 356.21,357.81,198.23,-68, 353.05,355.74,197.08,-66, 349.64,354,196.14,-62,
  346.01,352.67,195.34,-59, 342.24,351.83,194.58,-58, 338.38,351.52,193.9,-59, 334.51,351.73,193.49,-57, 330.66,352.36,193.49,-48,
  326.84,353.23,193.86,-33, 323.07,354.22,194.52,-16, 319.39,355.29,195.51,-4, 315.88,356.44,196.94,1, 312.55,357.63,198.78,1,
  309.37,358.82,200.87,-1, 306.24,359.98,203.08,-2, 303.05,361.1,205.25,-2, 299.73,362.23,207.2,-1, 296.25,363.44,208.82,-1, 292.63,364.72,210.02,0,
  288.89,366.03,210.74,0, 285.09,367.36,210.95,-1, 281.3,368.69,210.63,-1, 277.6,370.03,209.79,-1, 274.02,371.31,208.48,-2, 270.59,372.52,206.76,-2,
  267.31,373.66,204.74,-2, 264.15,374.79,202.55,-3, 261.01,375.96,200.37,-2, 257.76,377.12,198.39,3, 254.34,378.22,196.72,14,
  250.77,379.19,195.33,28, 247.09,379.99,194.25,42, 243.29,380.57,193.56,51, 239.41,380.74,193.23,56, 235.55,380.25,193.12,59,
  231.82,379.11,193.23,60, 228.26,377.5,193.67,61, 224.96,375.53,194.47,61, 221.97,373.2,195.5,61, 219.36,370.54,196.71,58, 217.11,367.66,198.13,48,
  215.1,364.68,199.77,31, 213.19,361.69,201.55,14, 211.36,358.7,203.46,1, 209.64,355.66,205.41,-5, 207.93,352.52,207.25,-6, 206.16,349.26,208.79,-5,
  204.31,345.85,209.86,-3, 202.42,342.33,210.38,-2, 200.49,338.8,210.32,-1, 198.54,335.32,209.72,-4, 196.6,331.94,208.65,-13,
  194.78,328.63,207.23,-28, 193.1,325.38,205.6,-45, 191.35,322.25,203.87,-56, 189.28,319.38,202.11,-59, 186.76,316.87,200.42,-54,
  183.83,314.76,198.87,-41, 180.57,312.99,197.52,-24, 177.11,311.38,196.43,-9, 173.52,309.83,195.79,0, 169.85,308.33,195.65,2,
  166.15,306.87,195.96,2, 162.49,305.44,196.64,0, 158.91,304.01,197.65,-1, 155.39,302.57,198.88,-1, 151.93,301.15,200.28,-1, 148.49,299.76,201.77,0,
  145.05,298.38,203.29,0, 141.59,296.99,204.74,0, 138.07,295.57,206.04,-1, 134.47,294.11,207.08,-1, 130.8,292.63,207.73,-1, 127.09,291.13,208,0,
  123.39,289.6,207.97,0, 119.7,288.02,207.8,0, 116.02,286.48,207.57,0, 112.3,285.02,207.36,0, 108.58,283.57,207.21,0, 104.87,282.07,207.07,0,
  101.17,280.56,206.88,0, 97.47,279.07,206.66,0, 93.76,277.59,206.44,0, 90.05,276.1,206.11,0, 86.35,274.66,205.61,0, 82.68,273.21,204.91,0,
  79.05,271.74,204.09,0, 75.44,270.26,203.21,0, 71.82,268.79,202.36,0, 68.19,267.33,201.51,0, 64.57,265.88,200.62,0, 60.96,264.39,199.76,0,
  57.33,262.87,199.18,0, 53.65,261.37,198.94,0, 49.94,259.88,198.83,0, 46.24,258.37,198.7,0, 42.54,256.87,198.56,0, 38.83,255.37,198.43,0,
  35.14,253.81,198.29,0, 31.37,252.26,198.16,0, 27.39,251.18,198.05,0, 23.29,251.35,197.92,0, 19.7,253.3,197.79,0, 17.52,256.82,197.65,0,
  17.35,260.97,197.5,0, 19.17,264.66,197.36,0, 22.35,267.3,197.25,0, 26.11,269.02,197.16,0, 29.95,270.34,197.03,0, 33.73,271.65,196.89,0,
  37.49,273.02,196.78,0, 41.24,274.39,196.73,0, 45.01,275.74,196.7,0, 48.77,277.09,196.68,0, 52.53,278.47,196.62,0, 56.27,279.88,196.55,0,
  59.98,281.36,196.52,0, 63.7,282.83,196.52,0, 67.46,284.18,196.54,0, 71.27,285.4,196.56,0, 75.09,286.63,196.51,0, 78.82,288.06,196.55,0,
  82.35,289.6,197.2,0, 85.59,291.01,198.83,0, 88.63,292.21,201.13,0, 91.61,293.31,203.57,0, 94.63,294.42,205.96,0, 97.65,295.54,208.33,0,
  100.66,296.69,210.7,0, 103.66,297.83,213.08,0, 106.67,298.95,215.47,0, 109.68,300.06,217.85,0, 112.7,301.17,220.24,0, 115.71,302.29,222.62,0,
  118.73,303.41,224.99,0, 121.74,304.55,227.36,0, 124.75,305.7,229.74,0, 127.75,306.85,232.12,0, 130.76,307.97,234.51,0, 133.77,309.09,236.89,0,
  136.78,310.21,239.27,0, 139.79,311.34,241.66,0, 142.79,312.47,244.05,0, 145.81,313.56,246.43,0, 148.85,314.64,248.8,0, 151.86,315.75,251.18,0,
  154.86,316.91,253.57,0, 157.88,318.04,255.94,0, 160.91,319.12,258.31,0, 163.94,320.21,260.68,0, 166.95,321.34,263.06,0, 169.94,322.51,265.45,0,
  172.93,323.68,267.84,0, 175.92,324.83,270.23,0, 178.93,325.96,272.61,0, 181.95,327.08,274.99,0, 184.97,328.19,277.36,0, 187.99,329.3,279.74,0,
  190.99,330.43,282.14,0, 194.05,331.54,284.51,0, 197.34,332.66,286.54,0, 200.94,333.87,287.84,0,
]
/** Frame numbers (about metres from the crest) of the parts of the ride. */
const LIFT: P2 = [1836, 2004], BRAKES: P2 = [1645, 1800], CREST_END = 14

// Every support: its place along the track, its head, its feet with the ground there, the tubes' radius.
const SUPPORTS: { s: number; r: number; head?: V3; feet: V3[] }[] = [
  { s: 1875, r: 0.42, head: M(110.9, 300.1, 213.9), feet: [M(114.1, 291.4, 191), M(110.9, 300.6, 191)] },
  { s: 1920, r: 0.62, head: M(143.2, 312.6, 242.4), feet: [M(146.8, 304.1, 190.4), M(137.7, 327.7, 190)] },
  { s: 1963, r: 0.66, head: M(175.9, 324.9, 265.6), feet: [M(161, 351.8, 189.6), M(175.6, 324.6, 190)] },
  { s: 26, r: 0.66, head: M(219, 340.9, 268.2), feet: [M(211.9, 312.8, 189.6), M(195.3, 357.1, 190.1)] },
  { s: 65, r: 0.5, head: M(226.8, 343.7, 230.4), feet: [M(208.3, 326.5, 190.2), M(201.6, 344.6, 190.3), M(233.6, 346.4, 190.8)] },
  { s: 101, r: 0.42, head: M(247.2, 351.6, 201.6), feet: [M(240.5, 348.8, 190.9), M(239.4, 352.2, 190.8)] },
  { s: 112, r: 0.42, head: M(256.9, 355, 196), feet: [M(254.7, 354.3, 190.9)] },
  { s: 163, r: 0.42, head: M(303.9, 372.6, 195.6), feet: [M(304.4, 369.4, 191.4)] },
  { s: 172, r: 0.42, head: M(312.2, 376.2, 199), feet: [M(314.3, 372.3, 191.4), M(312, 376.6, 191.4)] },
  { s: 184, r: 0.42, head: M(320.8, 382, 205.1), feet: [M(325.7, 376, 191.6), M(320.6, 382.4, 191.2)] },
  { s: 198, r: 0.42, head: M(329.1, 390.8, 214), feet: [M(329.1, 390.8, 191.2), M(339.6, 382.6, 191.7)] },
  { s: 223, r: 0.46, head: M(337.6, 406.8, 231.4), feet: [M(360, 397.1, 191.4), M(337.3, 406.8, 190.9)] },
  { s: 246, r: 0.56, head: M(351, 419.7, 244.4), feet: [M(346.7, 429.4, 190.7), M(360, 398.3, 191.4)] },
  { s: 262, r: 0.58, head: M(368.4, 421.2, 247.8), feet: [M(367.9, 421, 190.9), M(359.8, 394, 191.7)] },
  { s: 279, r: 0.46, head: M(381.7, 409.9, 245.6), feet: [M(388.4, 413.9, 191.7), M(362.8, 397.8, 191.6)] },
  { s: 303, r: 0.46, head: M(385, 389.7, 233.8), feet: [M(383.6, 390, 192.1), M(361.7, 396.7, 191.6)] },
  { s: 327, r: 0.46, head: M(379.7, 371.7, 216.4), feet: [M(365.3, 372.5, 191.7), M(379.5, 371.7, 192)] },
  { s: 343, r: 0.42, head: M(380, 358.2, 206.4), feet: [M(372.2, 357.4, 193.2), M(379.4, 358.1, 193.3)] },
  { s: 357, r: 0.42, head: M(381.8, 346.4, 200.4), feet: [M(377.9, 345.4, 193.6), M(382.5, 345.9, 193.6)] },
  { s: 418, r: 0.42, head: M(414.9, 296.4, 197.9), feet: [M(413.1, 293.2, 193.6), M(414.9, 295.8, 193.6)] },
  { s: 433, r: 0.42, head: M(427.5, 290.7, 201.8), feet: [M(425.7, 285.1, 193.4), M(427.3, 290.7, 193.5)] },
  { s: 448, r: 0.42, head: M(441.6, 287, 206.6), feet: [M(440.3, 279.1, 192.9), M(441.6, 286.9, 192.9)] },
  { s: 466, r: 0.42, head: M(458.5, 282.9, 210.8), feet: [M(446.5, 273.5, 192.9), M(458.7, 283.2, 192.4)] },
  { s: 485, r: 0.42, head: M(474.6, 273.7, 211.2), feet: [M(462.3, 263.8, 192.5), M(475.3, 274.1, 192)] },
  { s: 500, r: 0.42, head: M(483.7, 262, 208.4), feet: [M(470.8, 257.4, 192.4), M(484, 262.1, 191.7)] },
  { s: 513, r: 0.42, head: M(487, 249.4, 203.8), feet: [M(477.2, 250, 192.2), M(487.6, 249.3, 191.8)] },
  { s: 526, r: 0.42, head: M(485.7, 236.9, 199.6), feet: [M(479.7, 239.2, 192), M(486, 236.8, 191.9)] },
  { s: 591, r: 0.42, head: M(455.8, 180.6, 199.9), feet: [M(451.9, 182.6, 192.5), M(455.5, 180.7, 192.4)] },
  { s: 607, r: 0.42, head: M(449.8, 166.3, 203.8), feet: [M(440.7, 167.6, 192.8), M(449.9, 166.3, 192.2)] },
  { s: 624, r: 0.42, head: M(447.4, 149.1, 204.4), feet: [M(437.7, 150.3, 192.7), M(447.5, 149.1, 192.5)] },
  { s: 640, r: 0.42, head: M(449.3, 133.6, 200.8), feet: [M(443.6, 132.2, 192.5), M(449.3, 133.6, 192.4)] },
  { s: 690, r: 0.42, head: M(475, 92.1, 196.8), feet: [M(471.9, 90.4, 192.5)] },
  { s: 701, r: 0.42, head: M(479.6, 82.5, 201.6), feet: [M(472.2, 80.2, 192.5), M(480.2, 82.7, 192.5)] },
  { s: 716, r: 0.42, head: M(480.9, 70.4, 211.2), feet: [M(470.2, 73.6, 192.6), M(484.6, 69.2, 192.6)] },
  { s: 731, r: 0.44, head: M(474.6, 59, 220.4), feet: [M(468.3, 74.1, 192.6), M(475.6, 56.6, 192.6)] },
  { s: 744, r: 0.48, head: M(462.3, 58.1, 226), feet: [M(469.8, 75.9, 192.6), M(461.8, 56.8, 192.6)] },
  { s: 758, r: 0.46, head: M(452.5, 67.1, 234), feet: [M(473, 74.3, 192.6), M(448.5, 65.9, 193.2)] },
  { s: 787, r: 0.42, head: M(455, 93.4, 234), feet: [M(449, 94.4, 193.1), M(467.9, 91.3, 192.5)] },
  { s: 815, r: 0.42, head: M(460.2, 111.6, 213), feet: [M(454.4, 108.3, 192.6), M(458.7, 107.1, 192.6)] },
  { s: 831, r: 0.42, head: M(461.7, 121.7, 200.3), feet: [M(464.9, 114.6, 192.5), M(461.4, 114.8, 192.4)] },
  { s: 844, r: 0.42, feet: [M(463.4, 131.9, 190.8)] },
  { s: 861, r: 0.42, feet: [M(465.5, 145.2, 186.9)] },
  { s: 876, r: 0.42, feet: [M(467.3, 163.1, 186.7)] },
  { s: 898, r: 0.42, feet: [M(469.8, 184.1, 191.6)] },
  { s: 920, r: 0.42, head: M(473.2, 201.5, 205.4), feet: [M(473.4, 201.5, 191.6), M(481.8, 199.5, 191.2)] },
  { s: 941, r: 0.42, head: M(477.4, 219.2, 216.4), feet: [M(463.2, 218.7, 192.5), M(482.3, 219.3, 191.7)] },
  { s: 964, r: 0.42, head: M(471, 240.1, 219.4), feet: [M(475.5, 243.1, 192.3), M(458, 231.3, 192.5)] },
  { s: 989, r: 0.42, head: M(451.8, 255, 211.8), feet: [M(443.5, 248.2, 193), M(452.4, 254.9, 192.8)] },
  { s: 1009, r: 0.42, head: M(436.6, 266, 204.6), feet: [M(431.6, 261.8, 193.2), M(436.9, 265.6, 193)] },
  { s: 1027, r: 0.42, head: M(424, 276.8, 199), feet: [M(421.9, 274.5, 193.4), M(424.4, 277.2, 193.4)] },
  { s: 1080, r: 0.42, head: M(386.7, 310.8, 203.2), feet: [M(387.9, 310.1, 193.4), M(390.9, 315.5, 193.5)] },
  { s: 1104, r: 0.42, head: M(372, 323.7, 217.8), feet: [M(371.9, 323.9, 193.2), M(380, 332.6, 193.3)] },
  { s: 1138, r: 0.42, head: M(349.2, 344.3, 217), feet: [M(357.1, 352.9, 193.1), M(349.3, 344.3, 193.3)] },
  { s: 1161, r: 0.42, head: M(336.8, 355.4, 201.9), feet: [M(336, 355.2, 191.6), M(340.8, 360, 191.7)] },
  { s: 1175, r: 0.42, feet: [M(329.9, 366.1, 191.3), M(327.1, 363.4, 191)] },
  { s: 1213, r: 0.42, head: M(306.9, 394.7, 195.6), feet: [M(312.1, 394.3, 191.1), M(306.4, 394.8, 190.9)] },
  { s: 1230, r: 0.42, head: M(311.5, 410.9, 200.9), feet: [M(318.5, 406.3, 190.8), M(311.5, 410.8, 190.8)] },
  { s: 1247, r: 0.42, head: M(324.2, 422, 204.5), feet: [M(329, 411.4, 190.7), M(324.3, 421.7, 190.5)] },
  { s: 1265, r: 0.42, head: M(343.5, 424, 207.6), feet: [M(341.2, 409.5, 190.9), M(343.5, 424.1, 190.6)] },
  { s: 1289, r: 0.42, head: M(363.6, 412.5, 210.8), feet: [M(351.1, 401.3, 191.2), M(363.8, 412.6, 191.4)] },
  { s: 1315, r: 0.42, head: M(372.6, 388.5, 208.2), feet: [M(358.5, 388.3, 191.7), M(373, 388.5, 191.9)] },
  { s: 1338, r: 0.42, head: M(367, 366.7, 201.8), feet: [M(359.3, 371.5, 191.6), M(367.3, 366.6, 191.6)] },
  { s: 1399, r: 0.42, head: M(312.7, 357.6, 197.1), feet: [M(311.6, 354.3, 191.2), M(313, 358, 191.2)] },
  { s: 1417, r: 0.42, head: M(297.6, 362.9, 206.2), feet: [M(297.5, 362.9, 191.4), M(294.7, 354.5, 191.3)] },
  { s: 1446, r: 0.42, head: M(272.8, 371.8, 206), feet: [M(275.8, 380.1, 190.9), M(272.8, 371.7, 190.9)] },
  { s: 1463, r: 0.42, head: M(259.2, 376.8, 197.1), feet: [M(260.4, 380.2, 191), M(258.9, 376.5, 191)] },
  { s: 1510, r: 0.42, feet: [M(217.6, 369, 190.5), M(214.4, 371.6, 190.6)] },
  { s: 1532, r: 0.42, head: M(207.5, 352.1, 205.6), feet: [M(199.5, 356.2, 190.3), M(207.7, 352.2, 190.3)] },
  { s: 1560, r: 0.42, head: M(195.3, 329, 205.5), feet: [M(187.2, 332.6, 190.1), M(195.7, 328.8, 190.1)] },
  { s: 1576, r: 0.42, head: M(187.8, 317.3, 198.8), feet: [M(193.2, 313.3, 189.5), M(187.6, 317.5, 189.6)] },
  { s: 1590, r: 0.42, feet: [M(175.9, 307.4, 189.4), M(172.7, 313.1, 190)] },
  { s: 1605, r: 0.42, feet: [M(165.3, 302.9, 189.4), M(159.8, 307, 190.1)] },
  { s: 1621, r: 0.42, head: M(147.6, 299.4, 199.6), feet: [M(150, 293.6, 190.5), M(145.6, 304.8, 190.4)] },
  { s: 1638, r: 0.42, head: M(132.6, 293.6, 205.8), feet: [M(130, 300.2, 190.7), M(135.2, 287, 190.7)] },
  { s: 1657, r: 0.42, head: M(115.1, 286.1, 205.9), feet: [M(115.8, 283.3, 191), M(113.8, 290.2, 191)] },
  { s: 1672, r: 0.42, head: M(101.2, 280.6, 205.3), feet: [M(101.1, 277.8, 191.2), M(99.7, 284, 191.1)] },
  { s: 1687, r: 0.42, head: M(87.3, 275, 204.3), feet: [M(84.5, 280.8, 191.4), M(89.3, 268.2, 191.3)] },
  { s: 1703, r: 0.42, head: M(73, 269.4, 201.2), feet: [M(71.7, 273.2, 191.7), M(73.9, 267.6, 191.6)] },
  { s: 1720, r: 0.42, feet: [M(55.4, 258.1, 191.9), M(55.6, 265.2, 191.9)] },
  { s: 1735, r: 0.42, feet: [M(43.6, 260.4, 191.9), M(42, 254.6, 191.8)] },
  { s: 1748, r: 0.42, feet: [M(32.4, 256, 191.8), M(31, 250.4, 191.8)] },
  { s: 1762, r: 0.42, feet: [M(20.6, 255.4, 191.8)] },
  { s: 1772, r: 0.42, feet: [M(18.9, 262.6, 191.7)] },
  { s: 1822, r: 0.42, feet: [M(65, 281.6, 191.8), M(63.8, 285.4, 191.8)] },
  { s: 1835, r: 0.42, feet: [M(76.6, 285.6, 191.5), M(75.6, 289.4, 191.5)] },
]
/** The lime pedestals under the track where it runs low: frame, ground. Their places are estimated from the photos. */
const PEDESTALS: P2[] = [[130, 191.0], [143, 191.2], [380, 193.7], [392, 193.7], [548, 191.9], [569, 191.8], [664, 192.5], [676, 192.6], [1045, 193.6], [1060, 193.4], [1183, 191.6], [1196, 191.4], [1371, 191.7], [1383, 190.9], [1482, 190.9], [1494, 190.7]]
/** Ties and braces of the lift and the drop, end to end. */
const BRACES: [V3, V3, number][] = [
  [M(169.2, 337.4, 228), M(175.8, 325.6, 228), 0.42],
  [M(207.5, 348.7, 228.4), M(215.6, 326.8, 228.4), 0.42],
  [M(175.3, 326.6, 190), M(168.8, 338.3, 227.8), 0.4],
  [M(211.4, 314.2, 190), M(207.1, 348.9, 227.4), 0.42],
]
/** Short arms from the track (frame number) to another support: the helix rests on two of the barrel turn's struts, the pull-out is braced to its column. */
const HUNG: [number, V3][] = [[1300, M(369.8, 402.4, 211.4)], [1308, M(372.4, 393.4, 210.6)], [90, M(232.2, 345.7, 202)]]

const TEAL = finish('fury-teal', 0x4fa3c4), LIME = finish('fury-lime', 0xc3d455), DARK = finish('fury-charcoal', 0x4a4f57), WHITE = finish('fury-white', 0xeceeea), GREEN = finish('neon-fury-green', 0xaed04f)
type Parts = Record<'teal' | 'lime' | 'white' | 'dark' | 'roof' | 'green' | 'path' | 'concrete' | 'stone' | 'block' | 'grass' | 'bed' | 'hive', Part>
const MATS: [keyof Parts, Swatch][] = [['teal', TEAL], ['lime', LIME], ['white', WHITE], ['dark', DARK], ['roof', PALETTE.roof], ['green', GREEN], ['path', finish('path', 0xd9d2c4)], ['concrete', finish('fury-tan', 0xb9a88f)], ['stone', PALETTE.stone], ['block', finish('fury-block', 0xaaa197)], ['grass', finish('grass', 0x9fb27c)], ['bed', finish('grass-bed', 0xb08a6c)], ['hive', finish('neon-fury-hive', 0x2fe36b)]]
const parts = (): Parts => ({ teal: new Part(), lime: new Part(), white: new Part(), dark: new Part(), roof: new Part(), green: new Part(), path: new Part(), concrete: new Part(), stone: new Part(), block: new Part(), grass: new Part(), bed: new Part(), hive: new Part() })
const Z: V3 = [0, 0, 1]

/** The spine is 1.35 m deep, and 2.15 m up the lift. */
const depthAt = (i: number) => { const e = (a: number, b: number) => { const u = Math.max(0, Math.min(1, (i - a) / (b - a))); return u * u * (3 - 2 * u) }; return 1.35 + 0.8 * e(1838, 1850) * (1 - e(1975, 1992)) }

function supports(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 1.3, hi: 1.9, w: 1.7, depth: 1.35 }), sides = fine ? 8 : 4
  const met: string[] = []
  const arm = (i: number, h: V3, r: number) => { const f = F[i], b = on(f, 0, -(depthAt(i) - 0.3)); if (Math.hypot(...sub(b, h)) > 0.25) tube(P.white, [h, b], [r * 0.9, r * 0.9], sides) }
  const bold = fine ? 0 : 0.35 // the low model's tubes are drawn thicker, to read from far off
  for (const q of SUPPORTS) {
    // The frame the head carries: the nearest one within 8 m of the one named.
    let i = q.s
    if (q.head) for (let k = q.s - 8; k <= q.s + 8; k++) { const j = (k + F.length) % F.length; if (Math.hypot(...sub(on(F[j], 0, -1.35), q.head)) < Math.hypot(...sub(on(F[i], 0, -1.35), q.head))) i = j }
    const d = depthAt(i), under = on(F[i], 0, -(d - 0.25)), head = q.head ?? under
    // A head measured beside the spine's edge is drawn under the spine; one that really stands off it gets its arm.
    const near = Math.hypot(...sub(under, head)) < 1.1, H = near ? under : head
    for (const [x, y, g] of q.feet) {
      const foot: V3 = [x, y, g - SUNK]
      // The struts at 279 and 303 touch the spine of the helix they carry.
      if (!free([foot, H], q.r, i, 9) && !(q.s === 279 || q.s === 303)) met.push(`${q.s} (${(x + O[0]).toFixed(0)}, ${(y + O[1]).toFixed(0)})`)
      tube(P.white, [foot, H], [q.r + bold, q.r + bold], sides, near ? false : true)
      if (!fine) continue
      const u = unit(sub(H, foot)), L = Math.hypot(...sub(H, foot)), s = q.r * 1.5
      const ring: P2[] = [[x - s, y - s], [x + s, y - s], [x + s, y + s], [x - s, y + s]]
      walls(P.roof, ring, g - 0.4, g + 0.18); poly(P.roof, ring.map(([a, b]) => [a, b, g + 0.18] as V3), Z)
      // The bolted flanges between the lengths of tube.
      for (let z = 14; z < L - 8; z += 16) tube(P.white, [add(foot, mul(u, z)), add(foot, mul(u, z + 0.3))], [q.r * 1.3, q.r * 1.3], sides, 'both')
    }
    if (!near) arm(i, H, q.r + bold)
  }
  for (const [a, b, r] of BRACES) { tube(P.white, [a, b], [r + bold / 2, r + bold / 2], sides); if (!free([a, b], r, -1)) met.push(`brace from (${(a[0] + O[0]).toFixed(0)}, ${(a[1] + O[1]).toFixed(0)})`) }
  if (fine) for (const [i, h] of HUNG) arm(i, h, 0.4)
  for (const [i, g] of PEDESTALS) {
    const f = F[i], c = on(f, 0, -(fine ? 1.3 : 2)), a = unit([f.t[0], f.t[1], 0]), b: V3 = [-a[1], a[0], 0], z = Math.max(0, g - DATUM - 0.7)
    const at = (l: number, w: number, zz: number): V3 => [c[0] + a[0] * l + b[0] * w, c[1] + a[1] * l + b[1] * w, zz], T = [[-0.8, -0.42], [0.8, -0.42], [0.8, 0.42], [-0.8, 0.42]]
    T.forEach(([l, w], k) => { const [m, v] = T[(k + 1) % 4], top = c[2] + 0.1; if (top - z > 0.3) poly(P.lime, [at(l * 0.6, w, z), at(m * 0.6, v, z), at(m, v, top + (f.t[2] * m) / Math.hypot(f.t[0], f.t[1])), at(l, w, top + (f.t[2] * l) / Math.hypot(f.t[0], f.t[1]))], sub(at((l + m) / 2, (w + v) / 2, 0), at(0, 0, 0))) })
  }
  if (met.length) console.log('in the train\'s way:', met.join(' | '))
}

function station(P: Parts, F: TrackFrame[], fine: boolean) {
  // Along the platform (u, from the roof's west end, in the direction of travel), across it (v, north), height.
  const e = unit([18.3, 7.4, 0]), n: V3 = [-e[1], e[0], 0]
  const S = (u: number, v: number, z: number): V3 => add(M(39.3, 272.3, z), add(mul(e, u), mul(n, v)))
  const box = (p: Part, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, skip = '') => slab(p, S((u0 + u1) / 2, (v0 + v1) / 2, (z0 + z1) / 2), mul(e, (u1 - u0) / 2), mul(n, (v1 - v0) / 2), [0, 0, (z1 - z0) / 2], skip)
  const L = 19.7, G = 191.4, FLOOR = 196.95, t = 0.35
  // ---- the roof: one ridge over the track, a plain north slope, two gablets to the south.
  const ridge = 203.8, EN = 9, zn = 199.3, ES = -6.5, zs = 200.5, tip = -8.3, zg = 202.1, meet = -3.4
  const top: V3[][] = [[S(0, 0, ridge), S(L, 0, ridge), S(L, EN, zn), S(0, EN, zn)]]
  const edge: V3[] = [S(0, ES, zs)]
  for (const [a, c, b] of [[1.4, 5.4, 9.5], [9.5, 13.6, 17.6]]) {
    const A = S(a, ES, zs), B = S(b, ES, zs), T = S(c, tip, zg), Q = S(c, meet, zg)
    top.push([A, T, Q], [B, T, Q]); edge.push(A, T, B)
    top.push([S(a, 0, ridge), S(c, 0, ridge), Q, A], [S(c, 0, ridge), S(b, 0, ridge), B, Q])
  }
  edge.push(S(L, ES, zs)); top.push([S(0, 0, ridge), S(1.4, 0, ridge), S(1.4, ES, zs), S(0, ES, zs)], [S(17.6, 0, ridge), S(L, 0, ridge), S(L, ES, zs), S(17.6, ES, zs)])
  for (const q of top) { poly(P.roof, q, Z); poly(P.white, q.map((c) => add(c, [0, 0, -t])), [0, 0, -1]) }
  const rim = [S(0, EN, zn), S(0, 0, ridge), ...edge, S(L, 0, ridge), S(L, EN, zn)], mid = S(L / 2, 0, 200)
  rim.forEach((a, i) => { const b = rim[(i + 1) % rim.length], d = sub(b, a); let o: V3 = [d[1], -d[0], 0]; if (dot(o, sub(a, mid)) < 0) o = mul(o, -1); poly(P.white, [a, b, add(b, [0, 0, -t]), add(a, [0, 0, -t])], o) })
  const roofZ = (v: number) => (v > 0 ? ridge - (v * (ridge - zn)) / EN : ridge + (v * (ridge - zs)) / -ES) - t
  for (const v of [-5.6, 7.6]) for (const u of fine ? [0.6, 6.8, 13, 19.1] : [0.6, 19.1]) { const c = S(u, v, 0); tube(P.white, [[c[0], c[1], FLOOR - DATUM - 0.1], [c[0], c[1], roofZ(v) - DATUM + 0.1]], [0.24, 0.24], 4) }
  // ---- the two platforms either side of the track, on grey rooms.
  const tv = 1.0
  // The close-up model's platforms keep off the train: their edges follow the track, further out where it falls away under the floor.
  const mids = F.filter((f) => { const q = sub(f.p, S(L / 2, tv, FLOOR)); return Math.abs(dot(q, n)) < 6 && Math.abs(dot(q, e)) < 17 && Math.abs(q[2]) < 3 && dot(f.t, e) > 0.7 }).map((f) => { const q = sub(f.p, S(0, 0, FLOOR)); return { u: dot(q, e), v: dot(q, n), low: q[2] < -0.12 } })
  const track = (u: number) => mids.reduce((a, b) => (Math.abs(b.u - u) < Math.abs(a.u - u) ? b : a)), edgeAt = (u: number, s: number) => { const m = track(u); return s < 0 ? Math.min(tv - 1.05, m.v - (m.low ? 1.36 : 1.1)) : Math.max(tv + 1.05, m.v + (m.low ? 1.36 : 1.1)) }
  for (const [v0, v1, u1] of [[-7, tv - 1.05, 24], [tv + 1.05, 8, L]]) {
    if (fine) {
      const s = v0 < 0 ? -1 : 1, far = s < 0 ? v0 : v1, us = [-0.6, 3, 7, 11, 15, Math.min(19, u1), ...(u1 > 20 ? [20.5, 22, u1] : [u1])], q = (u: number, v: number, z: number) => S(u, v, z), up: V3 = [0, 0, 1]
      us.forEach((b, i) => {
        if (!i || b - us[i - 1] < 0.01) return
        const a = us[i - 1], ea = edgeAt(a, s), eb = edgeAt(b, s), t0 = FLOOR - 0.3, face = (p: Part, z0: number, z1: number, v: (u: number) => number, o: V3) => poly(p, [q(a, v(a), z0), q(b, v(b), z0), q(b, v(b), z1), q(a, v(a), z1)], o), rim = (u: number) => (u === a ? ea : eb)
        poly(P.white, [q(a, ea, FLOOR), q(b, eb, FLOOR), q(b, far, FLOOR), q(a, far, FLOOR)], up); poly(P.white, [q(a, ea, t0), q(b, eb, t0), q(b, far, t0), q(a, far, t0)], [0, 0, -1])
        face(P.white, t0, FLOOR, rim, mul(n, -s)); face(P.white, t0, FLOOR, () => far, mul(n, s))
        if (b <= L + 0.01) { face(P.roof, G, t0, rim, mul(n, -s)); face(P.roof, G, t0, () => far, mul(n, s)) }
      })
      const cap = (p: Part, u: number, z0: number, z1: number, o: V3) => poly(p, [q(u, edgeAt(u, s), z0), q(u, far, z0), q(u, far, z1), q(u, edgeAt(u, s), z1)], o)
      cap(P.white, -0.6, FLOOR - 0.3, FLOOR, mul(e, -1)); cap(P.white, u1, FLOOR - 0.3, FLOOR, e); cap(P.roof, -0.6, G, FLOOR - 0.3, mul(e, -1)); cap(P.roof, Math.min(u1, L), G, FLOOR - 0.3, e)
      if (u1 > L) for (const v of [v0 + 0.3, edgeAt(u1 - 0.35, s) - 0.3]) box(P.white, u1 - 0.5, u1 - 0.2, v - 0.15, v + 0.15, G, FLOOR - 0.3, 'dD')
      continue
    }
    box(P.roof, -0.6, Math.min(u1, L), v0, v1, G, FLOOR - 0.3, 'dD')
    box(P.white, -0.6, u1, v0, v1, FLOOR - 0.3, FLOOR)
    if (u1 > L) for (const v of [v0 + 0.3, v1 - 0.3]) box(P.white, u1 - 0.5, u1 - 0.2, v - 0.15, v + 0.15, G, FLOOR - 0.3, 'dD')
  }
  // Doors and openings of the rooms, on the plaza side.
  for (const [a, b] of fine ? [[2, 4.6], [7, 8.2], [10.4, 13], [15.2, 17.6]] : [[2, 8], [11, 17]]) poly(P.dark, [S(a, -7.03, 191.9), S(b, -7.03, 191.9), S(b, -7.03, 194.6), S(a, -7.03, 194.6)], mul(n, -1))
  if (fine) {
    const rail = (pts: V3[], p = P.white) => { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], k = Math.max(1, Math.round(Math.hypot(...sub(b, a)) / 2.4)); for (const h of [0.55, 1.1]) tube(p, [add(a, [0, 0, h]), add(b, [0, 0, h])], [0.05, 0.05], 3); for (let j = 0; j <= k; j++) { const c = add(a, mul(sub(b, a), j / k)); tube(p, [c, add(c, [0, 0, 1.1])], [0.05, 0.05], 3) } } }
    rail([S(-0.6, Math.min(-0.4, track(-0.6).v - 1.45), FLOOR), S(-0.6, -6.9, FLOOR), S(14.6, -6.9, FLOOR)]); rail([S(16.8, -6.9, FLOOR), S(23.9, -6.9, FLOOR), S(23.9, -3.6, FLOOR)]); rail([S(-0.6, Math.max(2.4, track(-0.6).v + 1.45), FLOOR), S(-0.6, 7.9, FLOOR), S(L, 7.9, FLOOR)])
    // Two flights of stairs: down from the south edge along the platform, and from its east end. Their feet run on 0.3 m into the map's ground.
    const stairs = (a: V3, b: V3, side: V3, w: number) => {
      const d = sub(b, a), N = Math.round(-d[2] / 0.46)
      for (let i = 0; i < N; i++) { const c = add(a, mul(d, (i + 0.5) / N)); slab(P.roof, c, mul([d[0], d[1], 0], 0.42 / N), mul(side, w / 2), [0, 0, 0.09], 'aAbB') }
      for (const s of [1, -1]) { const o = mul(side, (s * w) / 2); slab(P.roof, add(add(a, mul(d, 0.5)), o), mul(d, 0.5), mul(side, 0.06), [0, 0, 0.2], 'aA'); rail([add(a, o), add(b, o)], P.roof) }
    }
    stairs(S(15.6, -8.0, FLOOR), S(26.2, -8.0, 191), n, 1.9); box(P.roof, 14.6, 16.6, -9, -7, FLOOR - 0.25, FLOOR)
    stairs(S(24, -2.2, FLOOR), S(34.1, -2.2, 190.9), n, 2)
  }
  // The photo shop's low roof beside it (The Hive at 325).
  { const q: P2[] = [[37.6, 266.6], [40.6, 263], [47, 264.2], [48, 268.4], [44, 271.6], [40, 270.6]], R = q.map(([x, y]) => M(x, y, 0)).map((c) => [c[0], c[1]] as P2)
    walls(P.roof, R, G - DATUM, 195.4 - DATUM); walls(P.dark, R, 195.4 - DATUM, 195.9 - DATUM); const a = M(41, 266.4, 196.8), b = M(45.4, 267, 196.8)
    R.forEach((c, i) => { const d = R[(i + 1) % R.length], z = 195.9 - DATUM, m = i < 2 || i === 5 ? a : b, k = (i + 1) % 6 < 2 || (i + 1) % 6 === 5 ? a : b; poly(P.dark, [[...c, z], [...d, z], k] as V3[], Z); if (m !== k) poly(P.dark, [[...c, z], k, m] as V3[], Z) }) }

  // ---- the train shed north of the lift's foot (way/886370855), and the transfer track to it.
  { const q = [[64.2, 298.6], [80.5, 304.5], [84.3, 294.0], [68.0, 288.2]].map(([x, y]) => { const c = M(x, y, 0); return [c[0], c[1]] as P2 })
    const cap = (p: Part, z0: number, z1: number, topP = p) => { walls(p, q, z0 - DATUM, z1 - DATUM); poly(topP, q.map((c) => [...c, z1 - DATUM] as V3), Z); poly(p, q.map((c) => [...c, z0 - DATUM] as V3), [0, 0, -1]) }
    cap(P.white, 199.9, 200.4, P.roof); cap(P.white, 195.3, 195.7)
    q.forEach((a, i) => { const b = q[(i + 1) % 4], c: P2 = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2]; for (const k of fine ? (i % 2 ? [0, 0.5] : [0, 0.33, 0.67]) : [0]) { const p: P2 = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], o: P2 = [p[0] + (c[0] - p[0]) * 0.06, p[1] + (c[1] - p[1]) * 0.06]; tube(P.white, [[...o, 190.4 - DATUM], [...o, 200 - DATUM]], [0.2, 0.2], 4) } })
    if (fine) {
      const c = unit(sub(M(80.5, 304.5, 0), M(64.2, 298.6, 0))), w = unit(sub(M(68, 288.2, 0), M(64.2, 298.6, 0)))
      for (const v of [1.8, 3.3, 5.6, 7.1]) { const a = add(M(64.2, 298.6, 196.05), mul(w, v)); slab(P.teal, add(a, mul(c, 1.4)), mul(c, 14.6), mul(w, 0.12), [0, 0, 0.12]) }
      for (const u of [-12.4, -7, -1.5]) { const a = add(add(M(64.2, 298.6, 195.4), mul(c, u)), mul(w, 4.4)); slab(P.white, a, mul(c, 0.2), mul(w, 5), [0, 0, 0.25]); for (const v of [-4.4, 4.4]) { const f = add(a, mul(w, v)); tube(P.white, [[f[0], f[1], 191 - DATUM], f], [0.18, 0.18], 4) } }
    } }

  // ---- the queue's pale green shades, long hexagons on two posts.
  { const d = unit([0.93, 0.37, 0]), w: V3 = [-d[1], d[0], 0]
    for (const [x, y, z] of [[72.8, 279.4, 195.1], [76.4, 282.7, 194.9], [80.2, 282.6, 195.1], [83.8, 285.0, 194.9], [75.4, 276.2, 194.4], [81.0, 279.6, 194.5]]) {
      const c = M(x, y, z), hex = [[-2.4, 0], [-1.2, 1.5], [1.2, 1.5], [2.4, 0], [1.2, -1.5], [-1.2, -1.5]].map(([a, b]) => add(add(c, add(mul(d, a), mul(w, b))), [0, 0, b * 0.12]))
      poly(P.lime, hex, Z); poly(P.lime, hex.map((q) => add(q, [0, 0, -0.2])), [0, 0, -1])
      hex.forEach((a, i) => { const b = hex[(i + 1) % 6]; poly(P.roof, [a, b, add(b, [0, 0, -0.2]), add(a, [0, 0, -0.2])], sub(mul(add(a, b), 0.5), c)) })
      for (const s of fine ? [-1.2, 1.2] : [0]) { const p = add(c, mul(d, s)); tube(P.roof, [[p[0], p[1], 191 - DATUM], add(p, [0, 0, -0.1])], [0.12, 0.12], 4) }
    } }

  // ---- the spiral stair up to the brakes.
  { const c = M(73.4, 273.6, 0), at = (a: number, r: number, z: number): V3 => [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, z - DATUM], z0 = 191.6, z1 = 202.6
    tube(P.roof, [at(0, 0, z0 - 0.5), at(0, 0, z1 + 1)], [0.14, 0.14], 5, true)
    const N = fine ? 30 : 0, a0 = 0.6
    for (let i = 0; i < N; i++) { const a = a0 + i * 0.52, b = a + 0.5, z = z0 + ((i + 1) / N) * (z1 - z0); poly(P.roof, [at(0, 0, z), at(a, 1.15, z), at(b, 1.15, z)], Z); poly(P.roof, [at(0, 0, z - 0.06), at(a, 1.15, z - 0.06), at(b, 1.15, z - 0.06)], [0, 0, -1]); tube(P.roof, [at(a, 1.15, z + 1), at(b, 1.15, z + 1 + (z1 - z0) / N)], [0.05, 0.05], 3); if (i % 2) tube(P.roof, [at(a, 1.15, z), at(a, 1.15, z + 1)], [0.04, 0.04], 3) }
    if (fine) slab(P.white, add(M(73.1, 271.9, 202.6), [0, 0, 0]), [0.8, 0.3, 0], [-0.4, 1.1, 0], [0, 0, 0.08]) }
}

/** The bee over FURY 325 at the ride's entrance, traced from ThrillZing's square-on photo; pixels of its 1,501 px wide copy. */
function sign(P: Parts, fine: boolean) {
  const r = unit([0.92, -0.393, 0]), o: V3 = [r[1], -r[0], 0], c = M(35.12, 246.67, DATUM)
  const at = (u: number, v: number, w: number): V3 => add(add(c, mul(r, u)), add(mul(o, w), [0, 0, v - DATUM]))
  const K = 191, px = (a: number[][], lift = false): Pt[] => a.map(([x, y]) => { const u = (x - 727) / K; return [u, 196.3 - (y - 575) / K + (lift && u < 0 ? -u * 0.16 : 0)] })
  const board = [[222, 888], [640, 868], [850, 855], [1235, 812], [1130, 938], [1165, 1090], [1118, 1195], [905, 1200], [868, 1165], [760, 1212], [680, 1212], [775, 1150], [810, 1097], [500, 1120], [290, 1185], [322, 985]]
  const inner = [[250, 900], [640, 882], [850, 868], [1200, 830], [1116, 940], [1149, 1088], [1107, 1181], [912, 1186], [868, 1147], [760, 1198], [722, 1200], [792, 1150], [830, 1083], [500, 1106], [304, 1166], [336, 982]]
  cutout(P.white, px(board), at, 0.2, -0.2, P.dark)
  cutout(P.dark, px(inner), at, 0.23)
  const letters: number[][][] = [
    [[308, 925], [508, 911], [470, 955], [420, 960], [408, 978], [462, 975], [432, 1010], [402, 1012], [385, 1108], [330, 1122], [362, 962], [345, 958]],
    [[512, 912], [572, 908], [572, 985], [582, 1000], [606, 1000], [610, 908], [676, 900], [684, 1032], [560, 1048], [530, 1040], [512, 1015]],
    [[716, 898], [778, 896], [782, 1022], [724, 1027]], [[778, 896], [865, 888], [886, 902], [886, 928], [778, 931]], [[836, 929], [886, 928], [886, 955], [868, 968], [836, 962]], [[779, 948], [836, 946], [836, 966], [780, 968]],
    [[800, 972], [868, 968], [890, 962], [908, 1010], [908, 1070], [880, 1120], [835, 1155], [790, 1172], [820, 1140], [838, 1095], [845, 1050], [835, 1005]],
    [[898, 888], [946, 886], [956, 930], [1022, 935], [1030, 912], [1008, 882], [1122, 874], [1088, 920], [1118, 1085], [1060, 1070], [946, 1062], [948, 1046], [1050, 1046], [1036, 974], [935, 972], [906, 950]],
    [[410, 1118], [560, 1080], [700, 1060], [812, 1048], [808, 1062], [700, 1072], [560, 1094]],
  ]
  for (const l of letters) cutout(P.white, px(l), at, fine ? 0.33 : 0.26, fine ? 0.22 : undefined)
  // The number, in strokes.
  const pen = new Pen(), q = (x: number, y: number) => px([[x, y]])[0]
  for (const s of [[[925, 1110], [985, 1108], [977, 1138], [968, 1167], [895, 1168]], [[935, 1138], [977, 1138]], [[1005, 1108], [1060, 1106], [1052, 1137], [1000, 1138], [990, 1168], [1045, 1167]], [[1132, 1104], [1082, 1106], [1075, 1135], [1122, 1135], [1112, 1166], [1062, 1168]]]) s.forEach(([x, y], i) => (i ? pen.lineTo(q(x, y)) : pen.moveTo(q(x, y))))
  if (fine) strokes(P.white, pen.paths, { width: 0.085, depth: 0.07, place: (u, v, w) => at(u, v, w + 0.23) })
  else for (const l of pen.paths) for (let i = 0; i + 1 < l.length; i++) {
    const [a, b] = [l[i], l[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), x = ((b[0] - a[0]) / L) * 0.05, y = ((b[1] - a[1]) / L) * 0.05
    poly(P.white, [at(a[0] - x + y, a[1] - y - x, 0.26), at(b[0] + x + y, b[1] + y - x, 0.26), at(b[0] + x - y, b[1] + y + x, 0.26), at(a[0] - x - y, a[1] - y + x, 0.26)], o)
  }
  // The wings, three feathers a side, and the bee's head.
  for (const f of [[[845, 830], [1328, 575], [1313, 608], [880, 832]], [[862, 842], [1295, 632], [1263, 692], [930, 838]], [[880, 852], [1335, 695], [1243, 806], [960, 842]], [[600, 835], [125, 675], [160, 706], [570, 838]], [[615, 848], [160, 722], [208, 778], [580, 850]], [[625, 864], [133, 783], [212, 864], [560, 868]]]) cutout(P.white, px(f, true), at, 0.08, -0.08, P.roof)
  const ball = (p: Part, m: V3, a: V3, b: V3, d: V3, N: number) => { const R = N / 2, v = (i: number, j: number) => { const th = (i / N) * 2 * Math.PI, ph = (j / R) * Math.PI, k: V3 = [Math.sin(ph) * Math.cos(th), Math.sin(ph) * Math.sin(th), Math.cos(ph)]; return { q: add(m, add(add(mul(a, k[0]), mul(b, k[1])), mul(d, k[2]))), n: unit(add(add(mul(a, k[0] / dot(a, a)), mul(b, k[1] / dot(b, b))), mul(d, k[2] / dot(d, d)))) } }
    for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { const A = v(i, j), B = v(i + 1, j), C = v(i + 1, j + 1), D = v(i, j + 1); if (j + 1 < R) p.tri(A.q, C.q, D.q, undefined, undefined, undefined, [A.n, C.n, D.n]); if (j) p.tri(A.q, B.q, C.q, undefined, undefined, undefined, [A.n, B.n, C.n]) } }
  const [hu, hv] = q(700, 806), N = fine ? 10 : 6
  ball(P.roof, at(hu, hv, 0.4), mul(r, 0.36), mul(o, 0.46), [0, 0, 0.44], N)
  for (const [x, w] of [[694, 0.76], [642, 0.66]]) { const [u, v] = q(x, 806); ball(P.lime, at(u, v, w), mul(unit(add(r, mul(o, -0.35))), 0.17), mul(o, 0.16), [0, 0, 0.21], fine ? 8 : 4) }
  if (fine) { cutout(P.roof, px([[634, 860], [735, 866], [672, 902]]), at, 0.55, 0.2); for (const x of [648, 668]) { const [u, v] = q(x, 745); tube(P.roof, [at(u, v, 0.6), at(u + 0.02, v + 0.3, 0.75), at(u + 0.16, v + 0.52, 0.8)], [0.035, 0.03, 0.02], 3) } }
  // The rock of hexagons it stands on.
  const B = px([[440, 1310], [500, 1180], [1000, 1180], [1050, 1310]]), z0 = 191.3
  const f = (u: number, v: number, w: number) => at(u, v, w), lo = (i: number, w: number) => f(B[i][0] + (i ? 0.15 : -0.15), z0, w), hi = (i: number, w: number) => f(B[i][0], B[i][1], w)
  poly(P.dark, [lo(0, 0.9), lo(3, 0.9), hi(2, 0.35), hi(1, 0.35)], o); poly(P.dark, [lo(0, -0.9), lo(3, -0.9), hi(2, -0.35), hi(1, -0.35)], mul(o, -1)); poly(P.dark, [hi(1, 0.35), hi(2, 0.35), hi(2, -0.35), hi(1, -0.35)], Z)
  poly(P.dark, [lo(0, 0.9), hi(1, 0.35), hi(1, -0.35), lo(0, -0.9)], mul(r, -1)); poly(P.dark, [lo(3, 0.9), hi(2, 0.35), hi(2, -0.35), lo(3, -0.9)], r)
}

// The dive: metres along the track from its lowest point, and to its left; heights NAVD88.
const dive = (s: number, n: number, z: number): V3 => M(466.6 + 0.13621 * s - 0.99068 * n, 154.7 + 0.99068 * s + 0.13621 * n, z)
const DECK = 5.6, deckAt = (n: number) => 193.05 + 0.026 * n
/** The walkway's pillars, metres left of the track; pairs stand on both its edges. */
const PILLARS = [-11, -3.5, 3.5, 10.5]
/** The park's entrance walkway, which bridges the pit, from `n0` to `n1` across the track; with `foot` its pillars go down into the pit. */
function walkway(P: Parts, fine: boolean, n0: number, n1: number, foot = false) {
  const top = (s: number, n: number, up = 0) => dive(s, n, deckAt(n) + up), under = 192, along = (e: number): V3 => sub(dive(e, 0, 0), dive(0, 0, 0)), left = sub(dive(0, 1, 0), dive(0, 0, 0))
  /** A block square to the walkway; `open` leaves out the ends nobody sees. */
  const block = (p: Part, s0: number, s1: number, a: number, b: number, z0: number, z1: number, base = true) => {
    const c = dive((s0 + s1) / 2, (a + b) / 2, (z0 + z1) / 2)
    slab(p, c, mul(along(1), Math.abs(s1 - s0) / 2), mul(left, Math.abs(b - a) / 2), [0, 0, (z1 - z0) / 2], base ? '' : 'd')
  }
  poly(P.path, [top(-DECK, n0), top(DECK, n0), top(DECK, n1), top(-DECK, n1)], Z)
  poly(P.concrete, [dive(-DECK, -11, under + 0.4), dive(DECK, -11, under + 0.4), dive(DECK, 11, under + 0.4), dive(-DECK, 11, under + 0.4)], [0, 0, -1])
  for (const e of [1, -1]) {
    const out = along(e), a = e * (DECK + 0.45), b = e * (DECK - 0.05)
    // The tan edge beam and its kerb.
    poly(P.concrete, [dive(a, n0, under), dive(a, n1, under), top(a, n1, 0.4), top(a, n0, 0.4)], out)
    poly(P.concrete, [top(a, n0, 0.4), top(a, n1, 0.4), top(b, n1, 0.4), top(b, n0, 0.4)], Z)
    poly(P.concrete, [top(b, n0), top(b, n1), top(b, n1, 0.4), top(b, n0, 0.4)], mul(out, -1))
    poly(P.concrete, [dive(a, n0, under), dive(a, n1, under), dive(b, n1, under), dive(b, n0, under)], [0, 0, -1])
    for (const n of PILLARS) {
      const mid = Math.abs(n) < 5, s0 = e * (DECK - 0.35), s1 = e * (DECK + 0.95)
      block(P.concrete, s0, s1, n - 0.6, n + 0.6, foot ? (mid ? 188.6 : 190.6) : 191, 195.85, false)
      block(P.stone, e * (DECK - 0.45), e * (DECK + 1.05), n - 0.7, n + 0.7, 195.85, 196.1)
      if (foot && mid) block(P.stone, e * (DECK - 0.45), e * (DECK + 1.05), n - 0.7, n + 0.7, 186.6, 188.6, false)
    }
    // Clear screens as high as the pillars' heads over the track, dark railings beside them.
    const c = e * (DECK + 0.2), rail = fine ? 0.045 : 0.09
    for (const [a0, a1, h, posts] of [[-2.9, 2.9, 195.4, 3], [n0, -11.6, 194.7, 1], [-10.4, -4.1, 194.7, 4], [4.1, 9.9, 194.7, 4], [11.1, n1, 194.7, 2]] as [number, number, number, number][]) {
      if (!fine && h < 195) continue
      for (const z of h > 195 ? [193.6, h] : [193.75, h]) tube(P.dark, [dive(c, a0, z), dive(c, a1, z)], [rail, rail], 4)
      if (!fine) { poly(P.roof, [dive(c, a0, 193.6), dive(c, a1, 193.6), dive(c, a1, h), dive(c, a0, h)], out, true); continue }
      for (let k = 0; k <= posts; k++) { const n = a0 + ((a1 - a0) * k) / posts; tube(P.dark, [dive(c, n, 193.4), dive(c, n, h)], [0.05, 0.05], 4) }
      if (h > 195) poly(P.roof, [dive(c, a0, 193.6), dive(c, a1, 193.6), dive(c, a1, h), dive(c, a0, h)], out, true)
      else for (let n = a0 + 0.35; n < a1; n += 0.35) poly(P.dark, [dive(c, n - 0.03, 193.7), dive(c, n + 0.03, 193.7), dive(c, n + 0.03, h), dive(c, n - 0.03, h)], out, true)
    }
  }
}
/** The six hexagon frames the train runs through under the walkway: green LED strips, neon so that they glow at night. The low model has the two at the mouths. */
function hive(P: Parts, fine: boolean) {
  const H: P2[] = [[-1.55, 186.65], [1.55, 186.65], [2.75, 189.35], [1.55, 192.1], [-1.55, 192.1], [-2.75, 189.35]], w = fine ? 0.1 : 0.16
  for (const k of fine ? [0, 1, 2, 3, 4, 5] : [0, 5]) { const s = -5.75 + k * 2.3; H.forEach(([n, z], i) => { const [m, y] = H[(i + 1) % 6]; tube(P.hive, [dive(s, n, z), dive(s, m, y)], [w, w], 4) }) }
}
/** The pit under a map that opens its ground: a floor and two terraces between concrete walls, and the ground round it out to OPENING. */
const OPENING: P2[] = [[-22.5, -12], [22.5, -12], [22.5, 16], [-22.5, 16]]
function pit(P: Parts) {
  type Fn = (s: number) => number
  const at = (rows: P2[]): Fn => (s) => { let i = 1; while (i < rows.length - 1 && s > rows[i][0]) i++; const [a, u] = rows[i - 1], [b, w] = rows[i]; return u + (w - u) * Math.max(0, Math.min(1, (s - a) / (b - a))) }
  const even = (rows: P2[]): Fn => { const g = at(rows); return (s) => g(Math.abs(s)) }
  const E0 = -19.3, E1 = 21, B = 188.8, A = 190.9
  const floor = even([[0, 186.4], [6, 186.8], [8, 187], [10, 187.45], [14, 188.05], [18, 188.5], [21, 188.6]])
  const cl = even([[0, 5], [10.5, 5], [12, 7], [21, 7]]), cr: Fn = () => -5
  const wl = even([[0, 7], [6.3, 7], [8, 8.8], [12.5, 9], [14.5, 11], [18, 11], [19.3, 8], [21, 8]]), wr: Fn = () => -7
  const span = (a: number, b: number) => [a, ...[-18, -14.5, -14, -12.5, -12, -10.5, -10, -8, -6.3, -6, 0, 6, 6.3, 8, 10, 10.5, 12, 12.5, 14, 14.5, 18, 19.3].filter((s) => s > a + 0.01 && s < b - 0.01), b]
  const level = (p: Part, S: number[], a: Fn, b: Fn, za: Fn, zb: Fn) => S.slice(1).forEach((t, i) => poly(p, [dive(S[i], a(S[i]), za(S[i])), dive(t, a(t), za(t)), dive(t, b(t), zb(t)), dive(S[i], b(S[i]), zb(S[i]))], Z))
  const wall = (S: number[], n: Fn, z0: Fn, z1: Fn, side: number) => S.slice(1).forEach((t, i) => poly(P.block, [dive(S[i], n(S[i]), z0(S[i])), dive(t, n(t), z0(t)), dive(t, n(t), z1(t)), dive(S[i], n(S[i]), z1(S[i]))], sub(dive(0, side, 0), dive(0, 0, 0))))
  const k = (v: number): Fn => () => v, all = span(E0, E1), along = (e: number): V3 => sub(dive(e, 0, 0), dive(0, 0, 0))
  level(P.stone, all, cr, cl, floor, floor)
  level(P.bed, all, wr, cr, k(B), k(B)); level(P.bed, all, cl, wl, k(B), k(B))
  wall(all, cr, floor, k(B), 1); wall(all, cl, floor, k(B), -1)
  // The walls round the terraces: up to the walkway under it, to the planted shelf beside it, to the ground beyond.
  wall(span(-DECK, DECK), wr, k(B), k(192.35), 1); wall(span(-DECK, DECK), wl, k(B), k(192.35), -1)
  for (const [a, b, z, right] of [[DECK, 11, A, true], [-11, -DECK, A, true], [11, E1, 192.7, true], [E0, -11, 192.7, true], [DECK, 17.5, A, false], [-17, -DECK, A, false], [17.5, E1, 191.9, false], [E0, -17, 192.3, false]] as [number, number, number, boolean][]) wall(span(a, b), right ? wr : wl, k(B), k(z), right ? 1 : -1)
  for (const e of [1, -1]) {
    const [a, b] = e > 0 ? [DECK, 11] : [-11, -DECK], far = e * 11, le = e > 0 ? 17.5 : -17, lz = e > 0 ? 191.9 : 192.3, S = e > 0 ? span(DECK, le) : span(le, -DECK)
    level(P.bed, [a, b], k(-11.2), wr, k(A), k(A)); wall([a, b], k(-11.2), k(A), k(192.7), 1)
    poly(P.block, [dive(far, -11.2, A), dive(far, -7, A), dive(far, -7, 192.7), dive(far, -11.2, 192.7)], along(-e))
    level(P.bed, S, wl, k(13.5), k(A), k(A + 0.1)); level(P.bed, S, k(13.5), k(16), k(A + 0.1), k(192.2))
    poly(P.block, [dive(le, wl(le), A), dive(le, 13.5, A + 0.1), dive(le, 16, 192.2), dive(le, wl(le), lz)], along(-e))
    // The walkway's own banks stand on the shelves.
    for (const [n0, n1] of [[-11.2, -7], [7, 16]]) poly(P.block, [dive(e * DECK, n0, A), dive(e * DECK, n1, A), dive(e * DECK, n1, 192.4), dive(e * DECK, n0, 192.4)], along(e))
    // The ground round the pit, beside it and past its ends.
    level(P.grass, [a, b], k(-12), k(-11.2), k(192.7), k(192.7))
    const edge = e > 0 ? E1 : E0, o = e * 22.5, side = e > 0 ? [11, E1] : [E0, -11]
    level(P.grass, side, k(-12), wr, k(192.6), k(192.7))
    level(P.grass, e > 0 ? span(17.5, E1) : span(E0, -17), wl, k(16), k(lz), k(192.3))
    const N = [-12, -7, -2, 2, 7, 11, 16], inn = e > 0 ? [192.6, 191.4, 190.1, 190.1, 191.4, 191.9, 192.3] : [192.6, 192.2, 191.2, 191.2, 191.8, 192.3, 192.3], out = e > 0 ? [192.5, 191.2, 190.1, 190.1, 191.4, 191.9, 192.4] : [192.5, 191.9, 191.3, 191.5, 192, 192.4, 192.5]
    for (let i = 1; i < N.length; i++) {
      poly(N[i] <= 11 && N[i - 1] >= -7 ? P.bed : P.grass, [dive(edge, N[i - 1], inn[i - 1]), dive(edge, N[i], inn[i]), dive(o, N[i], out[i]), dive(o, N[i - 1], out[i - 1])], Z)
      if (N[i] <= 11 && N[i - 1] >= -7) { const f0 = B - 0.5; poly(P.block, [dive(edge, N[i - 1], f0), dive(edge, N[i], f0), dive(edge, N[i], inn[i]), dive(edge, N[i - 1], inn[i - 1])], along(-e)) }
    }
  }
  // The metal stair up the north-west corner, with its railings.
  const N = 12, a = [6.6, 188.6], b = [11.4, 191.9]
  for (let i = 0; i < N; i++) {
    const n = a[0] + ((b[0] - a[0]) * (i + 0.5)) / N, z = a[1] + ((b[1] - a[1]) * (i + 1)) / N, w = (b[0] - a[0]) / N / 2
    slab(P.dark, dive(20, n, z - 0.06), mul(along(1), 0.65), mul(sub(dive(0, 1, 0), dive(0, 0, 0)), w), [0, 0, 0.06])
  }
  for (const q of [19.35, 20.65]) for (const up of [0.5, 1]) tube(P.dark, [dive(q, a[0], a[1] + up), dive(q, b[0], b[1] + up)], [0.045, 0.045], 4)
}

/** The honeycomb of entrance markers across the queue's mouth. */
function markers(P: Parts, fine: boolean) {
  const r = unit([0.303, -0.953, 0]), o: V3 = [r[1], -r[0], 0], c = M(57.12, 255.18, DATUM), S = 0.72
  const at = (u: number, v: number, w: number): V3 => add(add(c, mul(r, u)), add(mul(o, w), [0, 0, v - DATUM]))
  const hex = (u: number, v: number, s: number): Pt[] => [30, 90, 150, 210, 270, 330].map((a) => [u + s * Math.cos((a * Math.PI) / 180), v + s * Math.sin((a * Math.PI) / 180)])
  const row = 195.2
  for (const [u, v, k] of [[-3.6, row, ''], [-2.35, row, 'v'], [-1.1, row, 'F'], [0.15, row, 'v'], [-2.98, row + 1.08, ''], [-4.2, row - 1.08, ''], [2.4, row - 1.08, '']] as [number, number, string][]) {
    cutout(P.lime, hex(u, v, S), at, 0.12, -0.12)
    if (k !== 'F') { cutout(P.dark, hex(u, v, S * 0.82), at, 0.14); cutout(P.dark, hex(u, v, S * 0.82).map(([a, b]): Pt => [a, b]), (a, b, w) => at(a, b, -w), 0.14) }
    if (k === 'v' && fine) cutout(P.lime, [[u - 0.38, v - 0.2], [u + 0.38, v - 0.2], [u, v - 0.42]], at, 0.16)
    if (k === 'F') cutout(P.dark, [[u - 0.42, v + 0.36], [u, v + 0.42], [u + 0.42, v + 0.36], [u + 0.3, v + 0.16], [u + 0.02, v + 0.16], [u + 0.02, v + 0.06], [u + 0.26, v + 0.06], [u + 0.18, v - 0.1], [u + 0.02, v - 0.1], [u - 0.03, v - 0.46], [u - 0.2, v - 0.36], [u - 0.2, v + 0.16], [u - 0.32, v + 0.16]], at, 0.16)
  }
  for (const [u, z] of [[-4.2, 193.5], [2.4, 193.5], [-1.72, 194.9], [0.15, 194.6]]) tube(P.dark, [at(u, 191.4, 0), at(u, z, 0)], [0.1, 0.1], 4)
}

/**
 * The train: eight cars of four seats in a row, teal shells on a black chassis
 * with lime side panels, a low black nose in front (A Fury 325 train heading
 * toward the turnaround, ThrillZing). x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const make = (nose: boolean): CarParts => {
    const teal = new Part(), lime = new Part(), dark = new Part()
    slab(dark, [0, 0, 0.42], [0.93, 0, 0], [0, 0.62, 0], [0, 0, 0.14])
    for (const s of [1, -1]) {
      slab(dark, [0, s * 0.84, 0.02], [0.34, 0, 0], [0, 0.11, 0], [0, 0, 0.26], s > 0 ? 'b' : 'B')
      slab(lime, [-0.05, s * 1.12, 0.72], [0.42, 0, 0.06], [0, 0.1, 0], [-0.08, 0, 0.17])
    }
    for (const y of [0.93, 0.31, -0.31, -0.93]) {
      slab(teal, [0.1, y, 0.94], [0.3, 0, 0.04], [0, 0.26, 0], [0, 0, 0.09])
      slab(teal, [-0.32, y, 1.42], [0.08, 0, 0.02], [0, 0.26, 0], [-0.16, 0, 0.5])
    }
    if (nose) { slab(dark, [1.2, 0, 0.55], [0.35, 0, 0], [0, 0.75, 0], [0, 0, 0.3]); slab(dark, [1.3, 0, 0.98], [0.2, 0, -0.1], [0, 0.55, 0], [-0.1, 0, 0.14], 'd') }
    return [{ part: teal, material: TEAL }, { part: lime, material: LIME }, { part: dark, material: DARK }]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 8 }, (_, i) => (i ? rest : first))
}
/** Metres from one car to the next. */
const PITCH = 1.95

if (import.meta.main) {
  const F = measured(ROWS, O)
  report(F, 0, BRAKES[0], [0.009, 0.0003])
  const build = (fine: boolean, below = false) => {
    const P = parts(), span = ([a, b]: P2) => F.slice(a, b)
    if (fine) boxTrack(P.teal, P.lime, F, { gauge: 1.5, r: 0.12, sides: 4, top: 0.27, depth: 1.35, width: 0.95, tie: 2.5, depthAt: (f) => depthAt(F.indexOf(f)) })
    else broadTrack(P.teal, P.lime, F, { W: 3.7, keel: 2.2, depth: 2.2, deg: 13 })
    supports(P, F, fine)
    // The stair up the left of the lift, round the crest, and the walkway on the right of the brakes and the curve into the station.
    const lift = [...span([LIFT[0] + 6, F.length]), ...F.slice(0, CREST_END)]
    catwalk(fine ? P.roof : P.white, lift, { off: fine ? 1.0 : 1.86, w: 1.1, dz: 0.1, sides: [1], rail: fine ? P.white : undefined })
    catwalk(P.white, span(BRAKES), { off: fine ? 1.0 : 1.86, w: 1.25, dz: 0.12, sides: [-1], rail: fine ? P.white : undefined })
    if (fine) catwalk(P.white, span([1810, LIFT[0] + 6]), { off: 1.0, w: 1.25, dz: 0.12, sides: [1], rail: P.white })
    // The LED strips: the lime edge along both sides of the lift's spine.
    const lit = thin([...span([LIFT[0] + 2, F.length]), ...F.slice(0, 4)], 12, 5).slice(0, -1), hw = fine ? 0.5 : 1.16
    for (let i = 0; i + 1 < lit.length; i++) for (const sg of [1, -1]) {
      const a = lit[i], b = lit[i + 1], d = (f: TrackFrame) => (fine ? depthAt(F.indexOf(f)) : 2.2), h = fine ? 0.4 : 0.9
      poly(P.green, [on(a, sg * hw, -d(a) - 0.02), on(b, sg * hw, -d(b) - 0.02), on(b, sg * (hw + (fine ? 0 : 0.31)), -d(b) + h), on(a, sg * (hw + (fine ? 0 : 0.31)), -d(a) + h)], mul(a.left, sg))
    }
    station(P, F, fine); sign(P, fine); markers(P, fine)
    walkway(P, fine, -12, below ? 16 : 13, below)
    hive(P, fine)
    if (below) pit(P)
    for (const [k] of MATS) for (let i = 1; i < P[k].pos.length; i += 3) P[k].pos[i] = Math.max(0, P[k].pos[i])
    return P
  }
  const platform = nearest(F, add(M(39.3, 272.3, 197), mul(unit([18.3, 7.4, 0]), 9.8)))
  for (const level of ['', '.detail', '.below']) {
    const fine = level !== '', run = fine ? train(F, trainCars(), { start: platform.s, lift: F[LIFT[0]].s, crest: F[F.length - 1].s, brake: F[BRAKES[0]].s, creep: 3, chain: 6, losses: [0.009, 0.0003], dwell: 10 }, { pitch: PITCH, base: 1.2, off: 0.06, twist: 1.5 }) : undefined
    const P = build(level !== '', level === '.below'), used = MATS.filter(([k]) => P[k].triangles), out = new URL(`../models/carowinds-fury-325${level}.glb`, import.meta.url).pathname
    const glb = writeGlb('Fury 325', used.map(([k, material]) => ({ part: P[k], material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 99, trackLength: 2012 }, run)
    if (run) console.log(run.report)
    await Bun.write(out, glb)
    console.log(`${level.slice(1) || 'low'}: ${MATS.reduce((s, [k]) => s + P[k].triangles, 0)} triangles, ${glb.length} bytes; ${used.map(([k, m]) => `${m.name} ${P[k].triangles}`).join(', ')}`)
  }
  console.log('opening', JSON.stringify([OPENING.map(([s, n]) => { const q = dive(s, n, DATUM); return [q[0], -q[1]].map((v) => Math.round(v * 100) / 100) })]))
}
