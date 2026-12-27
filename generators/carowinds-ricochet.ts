/**
 * Ricochet, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-ricochet.ts
 * Writes models/carowinds-ricochet.glb and .detail.glb.
 *
 * A Mack Wilde Maus, Compact Park model, opened 2002. The track is not built
 * from a list of elements but from its measured rails (ROWS): station, lift,
 * a top level of flat, unbanked hairpins, a long straight under them, then two
 * lower laps of dips and hills. It is a flat ladder of two tube rails without a
 * spine, and it hangs on eight thick round columns whose star-shaped brackets
 * reach out to the hairpins; the low runs stand on short trestles.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Park frame and helpers from
 * ./carowinds-fury-325.ts and ./carowinds-vortex.ts; model origin at ANCHOR;
 * heights in the data are NAVD88 metres, DATUM is the model's y = 0.
 *
 * Sources
 * - USGS 3DEP lidar, USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019, public
 *   domain, about 19 returns per m2 here: track, columns and the height of their
 *   caps, spiral stairs, walkways, lift tower, station roof. The flight of
 *   December 2024 stops at the state line, south of this ride.
 * - NC OneMap orthoimagery (latest), NC OneMap terms: free and unrestricted
 *   use: the same layout today, colours, the star brackets, the storage track.
 * - OpenStreetMap (ODbL): order and direction of the track, the station; the
 *   way of the track where the station's roof and the top level hide it.
 * - Published (RCDB 1478, Coasterpedia): 45.9 ft (14 m) high, 1,213.9 ft (370 m)
 *   long, 28 mph (45 km/h). Coasterpedia: track green, supports blue and teal
 *   since 2014.
 *
 * Photos (Wikimedia Commons)
 * - ThrillZing, October 2024, CC BY 4.0: "The Ricochet marquee letters with the
 *   green wild mouse track above" (the letters are drawn from it), "A Ricochet car
 *   on the hairpin above the marquee letters".
 * - Jeremy Thompson, June 2023, CC BY 2.0: "Ricochet (Carowinds) 1" (station,
 *   sign, brackets, today's colours).
 * - Coasterman1234, 2007, CC BY-SA 3.0: "Ricochet (Full)", from the Skytower.
 * - "Carowinds 012", "Carowinds 013" and "Carowinds 022", May 2008, CC BY 2.0:
 *   brackets, trestles, walkways (the track was yellow then).
 *
 * Estimated: the trestles under the low runs, the two columns under the lift
 * (seen in the 2007 and 2008 photos), how many arms a star has, the station's
 * gables. Simplified by leaving out: electrical cabinets, air tanks, chains.
 * Also left out: fences, planting, the queue's ramp.
 *
 * Sign: the marquee is lettered in its real letterforms, although STYLE.md
 * keeps lettering for famous signs: this rework letters each ride's own name
 * sign. Its letters are set with bulbs, so they glow at night.
 *
 * The close-up model moves (STYLE.md, "Animation"): one car of two rows of two
 * runs the measured track, empty, at the speed the energy check gives; lift,
 * station and brakes are paced by estimate, and it does not wait at the block
 * brakes. Frame 0 stands in the station. The cars come in several colours: this
 * is the pale blue one of October 2024 ("A Ricochet car on the hairpin above the
 * marquee letters" and "A Ricochet car rounding the green track above the
 * marquee"); its side is from "Ricochet (Carowinds) 1", its front from
 * "Carowinds 013".
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, clearOf, dot, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { broadTrack, cutout, measured, report, toPark } from './carowinds-fury-325'
import { on, rail, walkway } from './carowinds-vortex'

/** The catalog's anchor in the lidar's frame, which lies 0.75 m east and 1.5 m south of the state aerials and OSM (see ./carowinds-fury-325.ts). */
const ANCHOR = add([...toPark([-80.9428463, 35.1042571]), 0], [0.75, -1.5, 0])
/** How far the legs run on under their ground: the map's terrain is smoother than the lidar's. */
const SUNK = 0.4
const GROUND = 193.3, DATUM = GROUND - SUNK
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z: number): V3 => sub([x, y, z], O)

// The middle of the rail tops, every 1.5 m from the station in the direction of travel: x, y, z. The track is never banked.
const ROWS = [
  4.5,123.31,194.34, 5.86,122.69,194.32, 7.22,122.06,194.3, 8.58,121.43,194.27, 9.93,120.78,194.25, 11.31,120.21,194.22, 12.79,120.09,194.2,
  14.1,120.76,194.2, 14.94,121.99,194.2, 15.35,123.43,194.19, 15.77,124.85,194.27, 16.4,126.14,194.71, 17.01,127.33,195.36, 17.61,128.48,196.12,
  18.18,129.64,196.88, 18.74,130.82,197.62, 19.27,132.01,198.35, 19.79,133.2,199.09, 20.35,134.38,199.83, 20.97,135.52,200.57, 21.65,136.64,201.3,
  22.29,137.77,202.04, 22.84,138.95,202.79, 23.36,140.13,203.54, 23.93,141.3,204.29, 24.51,142.46,205.04, 25.04,143.65,205.78, 25.55,144.83,206.54,
  26.15,145.99,207.29, 26.81,147.16,207.94, 27.49,148.42,208.35, 28.17,149.75,208.33, 28.83,151.07,208.07, 29.3,152.46,207.8, 29.35,153.93,207.57,
  28.66,155.22,207.42, 27.4,156.01,207.33, 26.04,156.63,207.25, 24.71,157.31,207.18, 23.39,158.02,207.15, 22.06,158.72,207.12, 20.74,159.41,207.06,
  19.38,160.05,207.01, 17.96,160.5,206.97, 16.47,160.52,206.94, 15.23,159.75,206.9, 14.76,158.37,206.85, 15.26,156.99,206.8, 16.37,156,206.74,
  17.68,155.29,206.68, 19.04,154.65,206.64, 20.38,153.99,206.59, 21.72,153.32,206.54, 23.07,152.67,206.5, 24.32,151.86,206.46, 25.16,150.64,206.42,
  25.21,149.16,206.37, 24.35,147.98,206.33, 22.93,147.57,206.28, 21.47,147.84,206.23, 20.1,148.46,206.18, 18.79,149.17,206.13, 17.45,149.85,206.09,
  16.13,150.54,206.04, 14.79,151.22,206, 13.37,151.68,205.98, 11.89,151.61,205.95, 10.69,150.77,205.89, 10.29,149.36,205.82, 10.81,147.99,205.77,
  11.92,146.99,205.72, 13.23,146.27,205.67, 14.58,145.62,205.62, 15.92,144.96,205.58, 17.26,144.29,205.54, 18.61,143.63,205.49, 19.95,142.98,205.44,
  21.16,142.1,205.4, 21.86,140.81,205.36, 21.61,139.37,205.3, 20.51,138.4,205.25, 19.05,138.18,205.21, 17.61,138.55,205.2, 16.26,139.2,205.15,
  14.92,139.87,205.09, 13.58,140.54,205.05, 12.26,141.24,205, 10.95,141.96,204.94, 9.59,142.59,204.9, 8.12,142.82,204.87, 6.75,142.3,204.82,
  5.91,141.09,204.77, 5.96,139.62,204.73, 6.84,138.44,204.68, 8.1,137.64,204.63, 9.45,137,204.58, 10.81,136.36,204.54, 12.14,135.68,204.49,
  13.46,134.96,204.44, 14.78,134.27,204.39, 16.13,133.63,204.36, 17.41,132.85,204.34, 18.28,131.66,204.31, 18.29,130.19,204.26, 17.42,129.01,204.2,
  16.03,128.54,204.15, 14.56,128.79,204.12, 13.21,129.44,204.08, 11.92,130.2,204.02, 10.6,130.9,203.97, 9.25,131.56,203.92, 7.92,132.24,203.86,
  6.56,132.85,203.81, 5.09,133.11,203.78, 3.66,132.75,203.74, 2.53,131.79,203.65, 1.76,130.52,203.52, 1.26,129.12,203.37, 0.99,127.65,203.22,
  1.02,126.17,203.06, 1.44,124.74,202.9, 2.21,123.47,202.75, 3.25,122.41,202.6, 4.49,121.6,202.45, 5.9,121.11,202.28, 7.37,120.99,202.12,
  8.83,121.25,201.95, 10.17,121.89,201.8, 11.32,122.83,201.64, 12.22,124.02,201.48, 12.82,125.38,201.32, 13.29,126.79,201.17, 13.83,128.18,201.07,
  14.46,129.54,201.03, 15.11,130.89,201.04, 15.78,132.23,201.06, 16.47,133.56,201.06, 17.13,134.9,201.05, 17.78,136.25,201.04, 18.43,137.6,201.03,
  19.11,138.94,201.11, 19.78,140.25,201.35, 20.42,141.55,201.73, 21.05,142.86,202.09, 21.72,144.18,202.27, 22.41,145.51,202.22, 23.05,146.86,202.07,
  23.69,148.2,201.91, 24.38,149.52,201.75, 25.1,150.83,201.6, 25.71,152.19,201.46, 25.98,153.64,201.31, 25.56,155.05,201.17, 24.47,156.05,201.06,
  23.16,156.77,201, 21.84,157.48,200.94, 20.5,158.14,200.88, 19.06,158.5,200.79, 17.62,158.16,200.69, 16.54,157.16,200.5, 15.8,155.93,200.12,
  15.21,154.74,199.44, 14.7,153.7,198.49, 14.22,152.76,197.43, 13.71,151.79,196.4, 13.17,150.71,195.52, 12.6,149.51,194.84, 11.99,148.22,194.38,
  11.34,146.89,194.13, 10.66,145.56,194.11, 9.97,144.25,194.32, 9.32,142.97,194.73, 8.74,141.74,195.36, 8.22,140.61,196.19, 7.7,139.59,197.16,
  7.19,138.59,198.14, 6.69,137.46,198.99, 6.12,136.21,199.58, 5.43,134.91,199.84, 4.72,133.6,199.81, 4.04,132.28,199.63, 3.39,130.94,199.46,
  2.75,129.59,199.33, 2.21,128.2,199.24, 1.99,126.73,199.18, 2.41,125.31,199.15, 3.47,124.27,199.09, 4.78,123.56,199.02, 6.12,122.9,198.97,
  7.44,122.19,198.92, 8.77,121.5,198.86, 10.18,121,198.82, 11.66,120.95,198.79, 12.97,121.61,198.75, 13.66,122.91,198.71, 13.88,124.39,198.62,
  14.27,125.82,198.39, 14.69,127.21,198.06, 14.94,128.63,197.63, 15.2,130.02,197.16, 15.59,131.4,196.71, 16.13,132.74,196.34, 16.77,134.08,196.15,
  17.39,135.41,196.4, 17.97,136.65,197.01, 18.57,137.84,197.69, 19.21,139.12,198.1, 19.85,140.46,198, 20.46,141.7,197.45, 21.06,142.82,196.65,
  21.68,143.97,195.92, 22.32,145.26,195.52, 22.97,146.6,195.56, 23.55,147.87,196.07, 24.12,149.04,196.82, 24.75,150.24,197.45, 25.44,151.53,197.73,
  25.94,152.94,197.73, 25.83,154.41,197.66, 24.95,155.6,197.6, 23.7,156.41,197.54, 22.36,157.07,197.46, 21.03,157.76,197.41, 19.73,158.51,197.38,
  18.39,159.18,197.35, 16.94,159.48,197.3, 15.49,159.15,197.26, 14.35,158.21,197.2, 13.59,156.94,196.98, 12.99,155.67,196.49, 12.33,154.44,195.93,
  11.65,153.15,195.62, 11.06,151.78,195.74, 10.48,150.43,196.01, 9.83,149.09,196.11, 9.17,147.75,195.97, 8.52,146.42,195.75, 7.85,145.09,195.56,
  7.15,143.78,195.38, 6.47,142.46,195.2, 5.81,141.12,195.05, 5.17,139.77,194.95, 4.48,138.44,194.89, 3.76,137.13,194.84, 3.07,135.81,194.78,
  2.46,134.44,194.73, 1.91,133.05,194.69, 1.44,131.62,194.65, 1.02,130.19,194.61, 0.65,128.74,194.57, 0.5,127.25,194.52, 0.88,125.82,194.46,
  1.85,124.7,194.41, 3.14,123.94,194.37,
]
/** The columns: where they stand. The heights at which they reach out follow from the track. */
const COLUMNS: P2[] = [[18.4, 157], [22.3, 150.5], [14.1, 148.7], [18.5, 141], [9.7, 139.7], [16.7, 130.45], [5, 130.3], [3.8, 126.4]]
/** The spiral stairs, and the height they climb to. */
const STAIRS: [number, number, number][] = [[19.3, 146.7, 206.1], [14, 137.6, 204.9], [8.5, 129.1, 203.9]]
/** Walkways beside the straights: from and to (frames of 0.75 m), and the side. */
const WALKS: [number, number, 1 | -1][] = [[76, 86, -1], [118, 129, 1], [163, 175, 1], [212, 226, 1], [286, 299, 1], [441, 450, -1], [470, 483, -1]]

const GREEN = finish('ricochet-green', 0x4ba36f), BLUE = finish('ricochet-blue', 0x3d74bd), TEAL = finish('ricochet-teal', 0x35a5a3), CREAM = finish('ricochet-cream', 0xeae4d3)
const WOOD = finish('ricochet-wood', 0x9a8d7d), ROOF = finish('ricochet-roof', 0x6d9a87), LAMP = finish('lamp-marquee', 0xfff0cd)
type Parts = Record<'green' | 'blue' | 'teal' | 'cream' | 'wood' | 'roof' | 'lamp', Part>
const MATS: [keyof Parts, Swatch][] = [['green', GREEN], ['blue', BLUE], ['teal', TEAL], ['cream', CREAM], ['wood', WOOD], ['roof', ROOF], ['lamp', LAMP]]
const parts = () => Object.fromEntries(MATS.map(([k]) => [k, new Part()])) as Parts
const Z: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** Half the gauge and the rails' radius. */
const HALF = 0.48, RAIL = 0.065
const FEET = GROUND - SUNK - DATUM, FLOOR = GROUND - DATUM

/** Mack's mouse track: two tube rails joined by rungs and slanting ties, all in one plane. */
function ladder(p: Part, F: TrackFrame[], closed = true) {
  const keep = [F[0]], n = 4
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > 9 || dot(f.t, l.t) < Math.cos(0.17)) keep.push(f) }
  keep.push(closed ? F[0] : F[F.length - 1])
  for (const g of [HALF, -HALF]) {
    const N = (f: TrackFrame, k: number) => { const a = ((k + 0.5) / n) * 2 * Math.PI; return add(mul(f.left, Math.cos(a)), mul(f.up, Math.sin(a))) }, Q = (f: TrackFrame, k: number) => add(on(f, g, -RAIL), mul(N(f, k), RAIL))
    for (let i = 0; i + 1 < keep.length; i++) for (let k = 0; k < n; k++) {
      const f = keep[i], h = keep[i + 1]
      p.tri(Q(f, k), Q(f, k + 1), Q(h, k + 1), undefined, undefined, undefined, [N(f, k), N(f, k + 1), N(h, k + 1)]); p.tri(Q(f, k), Q(h, k + 1), Q(h, k), undefined, undefined, undefined, [N(f, k), N(h, k + 1), N(h, k)])
    }
  }
  // Rungs 1.5 m apart, one slanting tie between each two.
  for (let i = 0; i < F.length; i += 2) {
    const a = F[i], b = closed ? F[(i + 2) % F.length] : F[i + 2], bar = (q: V3, r: V3) => tube(p, [q, r], [0.05, 0.05], 3)
    bar(on(a, HALF, -0.1), on(a, -HALF, -0.1)); if (b) bar(on(a, HALF, -0.1), on(b, -HALF, -0.1))
  }
}

/** A tapering box beam, deep at the hub and shallow at its tip. */
function arm(p: Part, a: V3, b: V3, d0: number, d1: number, w: number) {
  const s = mul(unit(cross(Z, sub(b, a))), w / 2), q = (c: V3, d: number, k: number): [V3, V3] => [add(c, mul(s, k)), add(add(c, mul(s, k)), [0, 0, -d])], [A, B] = q(a, d0, 1), [C, D] = q(b, d1, 1), [E, F] = q(a, d0, -1), [G, H] = q(b, d1, -1)
  poly(p, [A, C, D, B], s); poly(p, [E, G, H, F], mul(s, -1)); poly(p, [A, E, G, C], Z); poly(p, [B, F, H, D], DOWN); poly(p, [C, D, H, G], sub(b, a))
}

function supports(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 0.75, hi: 1.75, w: 1.05, depth: 0.12 }), held = new Set<number>(), n = F.length, sides = fine ? 10 : 5, met: string[] = [], R = fine ? 0.38 : 0.44
  for (const [x, y] of COLUMNS) {
    const c = M(x, y, 0), at = (z: number): V3 => [c[0], c[1], z], reach = (f: TrackFrame) => Math.hypot(f.p[0] - c[0], f.p[1] - c[1])
    // Every pass of the track within reach is a level the column holds.
    const near = F.map((f, i) => i).filter((i) => reach(F[i]) < 4.4 && F[i].p[2] - FLOOR > 3.4), levels: number[][] = []
    for (const i of near) { const l = levels[levels.length - 1]; if (l && i - l[l.length - 1] <= 2) l.push(i); else levels.push([i]) }
    levels.sort((a, b) => F[a[0]].p[2] - F[b[0]].p[2]); let top = 0
    const highest = levels[levels.length - 1]
    for (const L of levels) {
      const hub = L.reduce((s, i) => s + F[i].p[2], 0) / L.length - 0.62, tips: { a: number; i: number }[] = [], p = L === highest ? P.teal : P.blue
      const order = [...L].sort((i, j) => (L === highest ? 0 : reach(F[i]) - reach(F[j])))
      for (const i of order) {
        const f = F[i], a = Math.atan2(f.p[1] - c[1], f.p[0] - c[0]), d = reach(f)
        if (d < 1 || tips.some((t) => Math.abs(Math.atan2(Math.sin(a - t.a), Math.cos(a - t.a))) < (L === highest ? 0.78 : 1.1)) || (L !== highest && tips.length > 2)) continue
        const o = unit([f.p[0] - c[0], f.p[1] - c[1], 0]), from = add(at(hub), mul(o, R * 0.7)), to = add(on(f, 0, -0.13), mul(o, 0.4))
        if (!free([add(from, [0, 0, -0.2]), sub(add(to, [0, 0, -0.1]), mul(o, 0.4))], 0.1, i, 6)) continue
        arm(p, from, to, 0.52, 0.16, fine ? 0.2 : 0.26); tips.push({ a, i }); for (let k = -3; k <= 3; k++) held.add((i + k + n) % n)
      }
      if (!tips.length) continue
      tube(p, [at(hub - 0.62), at(hub + 0.08)], [R + 0.16, R + (L === highest ? 0.3 : 0.16)], sides, true); top = Math.max(top, hub)
    }
    tube(P.blue, [at(FEET), at(top)], [R, R], sides)
    if (!free([at(FLOOR), at(top)], R, highest[Math.floor(highest.length / 2)], 0)) met.push(`column ${x}, ${y}`)
    if (fine) for (const z of [0.12, top * 0.5]) tube(P.blue, [at(FLOOR + z - 0.1), at(FLOOR + z + 0.02)], [R + 0.12, R + 0.12], sides, true)
  }
  // One plain column holds the south end of the top level; it stands on the station's platform.
  { const i = F.reduce((m, f, j) => (f.p[2] - FLOOR > 8 && Math.hypot(f.p[0] + O[0] - 6, f.p[1] + O[1] - 121.1) < Math.hypot(F[m].p[0] + O[0] - 6, F[m].p[1] + O[1] - 121.1) ? j : m), 80), t = on(F[i], 0, -0.12)
    tube(P.blue, [[t[0], t[1], FEET], t], [0.2, 0.2], fine ? 8 : 4); if (!free([[t[0], t[1], FLOOR], add(t, [0, 0, -0.3])], 0.2, i, 3)) met.push('south column') }
  // The low runs stand on trestles of two raking legs.
  let bents = 0
  for (let i = 14, last = -9; i < n; i++) {
    const f = F[i], h = f.p[2] - FLOOR
    if (i > 22 && i < 70 || held.has(i) || h > 6.6 || h < 0.7 || i - last < 6 || (i > 366 && i < 388)) continue
    const l = unit([f.left[0], f.left[1], 0]), t = on(f, 0, -0.14), q = [1, -1].map((g): [V3, V3] => [add([t[0], t[1], FEET], mul(l, g * (0.45 + h * 0.11))), add(t, mul(l, g * 0.42))])
    if (!q.every(([a, b]) => free([a, sub(b, [0, 0, 0.3])], 0.1, i, 3))) continue
    for (const [a, b] of q) tube(P.blue, [a, b], fine ? [0.12, 0.12] : [0.17, 0.17], 4)
    if (fine && h > 1.8) tube(P.blue, [mul(add(q[0][0], q[0][1]), 0.5), mul(add(q[1][0], q[1][1]), 0.5)], [0.07, 0.07], 3)
    last = i; bents++
  }
  console.log(`${bents} trestles${met.length ? `; in the train's way: ${met.join(' | ')}` : ''}`)
}

/** The lift: its truss with the stairs beside it, two columns, the square tower and the landing on top. */
function lift(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 0.75, hi: 1.75, w: 1.05, depth: 0.12 }), L = F.slice(24, 57), a = L[0], b = L[L.length - 1], r = fine ? 0.09 : 0.14, met: string[] = []
  walkway(P.blue, L, -1, { off: 0.6, w: 1.05, dz: -0.18, rail: fine })
  // Two deep girders carry track and stairs.
  for (const g of [0.55, -1.6]) { const p = on(a, g, -0.15), q = on(b, g, -0.15), n = mul(a.left, g > 0 ? 1 : -1), d: V3 = [0, 0, fine ? -0.42 : -0.5]; poly(P.blue, [p, q, add(q, d), add(p, d)], n, true) }
  for (const i of [36, 46]) { const f = F[i], c = on(f, -0.5, -0.5); tube(P.blue, [[c[0], c[1], FEET], c], [0.24, 0.24], fine ? 8 : 4); if (!free([[c[0], c[1], FLOOR], add(c, [0, 0, -0.6])], 0.24, i, 3)) met.push(`lift column ${i}`) }
  const C = ([[26, 146.4], [27.5, 145.7], [30.8, 151.5], [29, 152.3]] as P2[]).map(([x, y]) => M(x, y, 0)), at = (i: number, z: number): V3 => [C[i][0], C[i][1], z], top = 206.95 - DATUM, zs = [FLOOR + 0.3, 200.1 - DATUM, top]
  C.forEach((_, i) => {
    const j = (i + 1) % 4; tube(P.blue, [at(i, FEET), at(i, top)], [r * 1.7, r * 1.7], fine ? 6 : 4)
    for (const z of zs.slice(1)) tube(P.blue, [at(i, z), at(j, z)], [r, r], 4)
    for (let k = 0; k < 2; k++) if (i !== 1 || fine) { const p = at(i, zs[k]), q = at(j, zs[k + 1]); if (free([p, q], 0.06, 60, 9)) tube(P.blue, [p, q], [r * 0.7, r * 0.7], 3); if (fine && free([at(j, zs[k]), at(i, zs[k + 1])], 0.06, 60, 9)) tube(P.blue, [at(j, zs[k]), at(i, zs[k + 1])], [r * 0.7, r * 0.7], 3) }
    if (!free([at(i, FLOOR), at(i, top - 0.4)], r * 1.7, 60, 8)) met.push(`tower post ${i}`)
  })
  const S = F.slice(56, 70), side = (g: number) => S.map((f): V3 => { const q = on(f, g, 0); return [q[0], q[1], top + 0.12] })
  for (const [g0, g1] of [[0.62, 1.15], [-0.62, -1.85]]) {
    const A = side(g0), B = side(g1), e = S.length - 1; for (const s of fine ? [0, 4, 8] : [0]) { const t = fine ? Math.min(e, s + 4 + (s === 8 ? 1 : 0)) : e; const q = [A[s], B[s], B[t], A[t]]; poly(P.blue, q, Z); poly(P.blue, q.map((c) => add(c, [0, 0, -0.12])), DOWN); poly(P.blue, [B[s], B[t], add(B[t], [0, 0, -0.12]), add(B[s], [0, 0, -0.12])], mul(S[s].left, Math.sign(g1))) }
    if (fine) rail(P.blue, [0, 4, 8, e].map((k) => B[k]), 2.4)
  }
  if (met.length) console.log('in the train\'s way:', met.join(' | '))
}

function walks(P: Parts, F: TrackFrame[], fine: boolean) {
  for (const [a, b, s] of WALKS) walkway(P.blue, F.slice(a, b + 1), s, { off: 0.58, w: 0.95, dz: -0.16, rail: fine })
  for (const [x, y, z1] of STAIRS) {
    const c = M(x, y, 0), top = z1 - DATUM, n = fine ? 30 : 9, turn = top * 0.62 * Math.PI
    tube(P.blue, [[c[0], c[1], FEET], [c[0], c[1], top + 1]], [0.11, 0.11], fine ? 6 : 4, true)
    let last: V3 | undefined
    for (let i = 0; i < n; i++) {
      const a = turn * ((i + 1) / n), z = FLOOR + ((top - FLOOR) * (i + 1)) / n, w = fine ? 0.34 : 0.7, e = (b: number, r: number): V3 => [c[0] + Math.cos(b) * r, c[1] + Math.sin(b) * r, z]
      poly(P.blue, [e(a - w, 0.08), e(a - w, 0.8), e(a + w, 0.8), e(a + w, 0.08)], Z, true)
      if (fine && i % 3 === 0) { const h = add(e(a, 0.8), [0, 0, 1]); if (last) tube(P.blue, [last, h], [0.045, 0.045], 3); last = h }
    }
  }
  // The ride photo's hut under the lift.
  const K = ([[22.15, 133.9], [19.65, 133.1], [18.95, 135.4], [21.35, 136.2]] as P2[]).map(([x, y]) => { const q = M(x, y, 0); return [q[0], q[1]] as P2 }), m: P2 = [(K[0][0] + K[2][0]) / 2, (K[0][1] + K[2][1]) / 2], eave = 195.7 - DATUM, E = K.map(([x, y]): V3 => [m[0] + (x - m[0]) * 1.18, m[1] + (y - m[1]) * 1.18, eave])
  walls(P.wood, K, 0, eave); poly(P.wood, E, DOWN)
  E.forEach((c, i) => { const d = E[(i + 1) % 4]; poly(P.roof, [c, d, [m[0], m[1], 196.5 - DATUM]], [(c[0] + d[0]) / 2 - m[0], (c[1] + d[1]) / 2 - m[1], 2]) })
  // The storage track east of the lift, on its low deck.
  const a = M(24.3, 131.6, 194.35), b = M(19.6, 121.8, 194.35), d = sub(b, a), len = Math.hypot(...d), t = unit(d), left = cross(Z, t), steps = Math.round(len / 0.75), Q = Array.from({ length: steps + 1 }, (_, i): TrackFrame => ({ p: add(a, mul(d, i / steps)), t, up: Z, left, s: (i / steps) * len }))
  if (fine) ladder(P.green, Q, false); else slab(P.green, add(mul(add(a, b), 0.5), [0, 0, -0.1]), mul(d, 0.5), mul(left, 0.55), [0, 0, 0.1])
  slab(P.wood, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (194.1 - DATUM) / 2], mul(d, 0.5), mul(left, 0.95), [0, 0, (194.1 - DATUM) / 2], 'd')
}

/** The timber station: `t` along the track to the east-south-east, `u` across it to the north-north-east, from a point on the ridge. */
function station(P: Parts, F: TrackFrame[], fine: boolean) {
  const e: V3 = [0.9075, -0.42, 0], n: V3 = [0.42, 0.9075, 0], S = (t: number, u: number, z: number): V3 => add(M(5.5, 122.7, z), add(mul(e, t), mul(n, u)))
  const box = (p: Part, t0: number, t1: number, u0: number, u1: number, z0: number, z1: number, skip = '') => slab(p, S((t0 + t1) / 2, (u0 + u1) / 2, (z0 + z1) / 2), mul(e, (t1 - t0) / 2), mul(n, (u1 - u0) / 2), [0, 0, (z1 - z0) / 2], skip)
  const T0 = -5.6, T1 = 7.2, RIDGE = 198.1, EAVE = 197.1, U = 2.8, DECK = 194.35, TH = 0.14
  /** A roof sheet: green tin above, timber below and round the edge. */
  const sheet = (q: V3[]) => { poly(P.roof, q, Z); const d = q.map((c) => add(c, [0, 0, -TH])); poly(P.wood, d, DOWN); const m = mul(q.reduce(add), 1 / q.length); q.forEach((a, i) => { const j = (i + 1) % q.length, o = sub(mul(add(a, q[j]), 0.5), m); poly(P.roof, [a, q[j], d[j], d[i]], [o[0], o[1], 0]) }) }
  for (const g of [1, -1]) sheet([S(T0, g * U, EAVE), S(T1, g * U, EAVE), S(T1, 0, RIDGE), S(T0, 0, RIDGE)])
  // Two gables look out to the path, with white lattice between their beams.
  for (const [c, w] of [[-3.9, 1.7], [2.3, 3.1]]) {
    const f = -3.25, r = (z: number) => -U * ((RIDGE - z) / (RIDGE - EAVE)), h = RIDGE - 0.06
    for (const g of [1, -1]) sheet([S(c, f, h), S(c + g * w, f, EAVE), S(c + g * w, r(EAVE) + 0.1, EAVE), S(c, -0.1, h)])
    poly(P.cream, [S(c - w + 0.15, f + 0.15, EAVE - 0.1), S(c + w - 0.15, f + 0.15, EAVE - 0.1), S(c, f + 0.15, h - 0.14)], mul(n, -1), true)
    if (fine) { const z = (k: number) => EAVE - 0.05 + k; for (const [p, q] of [[[-w, 0], [w, 0]], [[0, 0], [0, h - EAVE - 0.1]], [[-w * 0.5, 0], [0, (h - EAVE) * 0.55]], [[w * 0.5, 0], [0, (h - EAVE) * 0.55]]] as [P2, P2][]) tube(P.wood, [S(c + p[0], f + 0.1, z(p[1])), S(c + q[0], f + 0.1, z(q[1]))], [0.08, 0.08], 4, 'both') }
  }
  // The deck on both sides of the track, its skirt and pickets.
  const mid = dot(sub(F[2].p, S(0, 0, 0)), n)
  for (const [u0, u1] of [[-U - 0.2, mid - 0.7], [mid + 0.7, U]]) { box(P.wood, T0, T1, u0, u1, DECK - 0.15, DECK); box(P.wood, T0 + 0.1, T1 - 0.1, u0 + 0.05, u1 - 0.05, DATUM, DECK - 0.15, 'dD') }
  for (const t of fine ? [T0 + 0.3, -2.2, -0.3, 5.2, T1 - 0.2] : [T0 + 0.3, T1 - 0.2]) for (const u of [-U + 0.15, U - 0.15]) box(P.wood, t - 0.11, t + 0.11, u - 0.11, u + 0.11, DECK, EAVE + 0.02, 'dD')
  if (fine) {
    for (const g of [T0 + 0.1, T1 - 0.1]) rail(P.wood, [S(g, -U - 0.1, DECK), S(g, mid - 0.8, DECK)], 1.4)
    rail(P.wood, [S(T0 + 0.1, -U - 0.1, DECK), S(T1 - 0.1, -U - 0.1, DECK)], 1.2)
    // The balustrade's pickets, two to a board.
    for (let t = T0 + 0.3; t < T1 - 0.2; t += 0.42) poly(P.wood, [S(t, -U - 0.12, DECK), S(t + 0.2, -U - 0.12, DECK), S(t + 0.2, -U - 0.12, DECK + 1), S(t, -U - 0.12, DECK + 1)], mul(n, -1), true)
  }
  // RICOCHET stands on the roof over the big gable: square-cut letters 1.25 m high on two rails.
  const H = 1.25, W = 0.74, G = 0.2, k = 0.16, q = new Pen(), line = (o: number, pts: number[][], open: boolean) => {
    const p = pts.map(([x, y]) => [o + k / 2 + x * (W - k), k / 2 + y * (H - k)] as Pt), m = p.length - 1
    // Open stems and bars run on to the letter's edge.
    if (open) { const grow = (a: Pt, c: Pt): Pt => { const d = Math.hypot(a[0] - c[0], a[1] - c[1]); return [a[0] + ((a[0] - c[0]) / d) * (k / 2), a[1] + ((a[1] - c[1]) / d) * (k / 2)] }, s = grow(p[0], p[1]); p[m] = grow(p[m], p[m - 1]); p[0] = s }
    q.moveTo(p[0]); for (const c of p.slice(1)) q.lineTo(c) }
  const C = [[1, 0.7], [1, 0.86], [0.75, 1], [0.25, 1], [0, 0.86], [0, 0.14], [0.25, 0], [0.75, 0], [1, 0.14], [1, 0.3]], GLYPH: Record<string, number[][][]> = {
    R: [[[0, 0], [0, 1], [0.75, 1], [1, 0.86], [1, 0.62], [0.75, 0.48], [0, 0.48]], [[0.7, 0.48], [1, 0.34], [1, 0]]], I: [[[0, 0], [0, 1]]], C: [C], O: [[[0.25, 0], [0, 0.14], [0, 0.86], [0.25, 1], [0.75, 1], [1, 0.86], [1, 0.14], [0.75, 0], [0.25, 0]]],
    H: [[[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, 0.5], [1, 0.5]]], E: [[[1, 1], [0, 1], [0, 0], [1, 0]], [[0, 0.52], [0.8, 0.52]]], T: [[[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]] }
  let x = 0
  for (const c of 'RICOCHET') { for (const l of GLYPH[c]) line(x, l, 'RIHTE'.includes(c)); x += (c === 'I' ? k : W) + G }
  const total = x - G, base = 198.25, w0 = -2.75, place = (u: number, v: number, w: number): V3 => S(2.4 - total / 2 + u, w0 - w, base + v)
  strokes(P.cream, q.paths, { width: fine ? k : k + 0.03, depth: 0.14, place, flat: !fine, back: fine })
  if (!fine) strokes(P.cream, q.paths, { width: k + 0.03, depth: 0.0, place: (u, v, w) => S(2.4 + total / 2 - u, w0 + 0.02 + w, base + v), flat: true })
  strokes(P.lamp, q.paths, { width: 0.09, depth: 0.01, place: (u, v, w) => place(u, v, w + 0.15), flat: true })
  for (const v of fine ? [0.3, 0.85] : [0.5]) tube(P.roof, [S(2.4 - total / 2, w0 + 0.06, base + v), S(2.4 + total / 2, w0 + 0.06, base + v)], [0.05, 0.05], 3, 'both')
  for (const t of fine ? [-2.8, -1, 1, 2.8] : [-2.8, 2.8]) { tube(P.roof, [S(2.4 + t, w0 + 0.08, 197.1), S(2.4 + t, w0 + 0.08, base + 0.9)], [0.05, 0.05], 3); if (fine) tube(P.roof, [S(2.4 + t, w0 + 1.1, 197.5), S(2.4 + t, w0 + 0.08, base + 0.8)], [0.04, 0.04], 3) }
}

const SHELL = finish('ricochet-car', 0xb4cfe8), NAVY = finish('ricochet-navy', 0x2f4f96), BLACK = finish('ricochet-black', 0x2a2c30)
/**
 * The car: a pale shell with fluted flanks on a navy band and a black tray, two
 * rows of two, a hoop beside every seat and a bar across each row. x forward,
 * y left, z up from the rails; the wheels stand 1 m apart.
 */
function car(): CarParts {
  const shell = new Part(), navy = new Part(), black = new Part()
  // The flanks: the nose, then the wing of either seat back, with the way in before each.
  const flank: Pt[] = [[-1.12, 0.62], [1.22, 0.62], [1.27, 0.86], [1.08, 1.04], [0.86, 1.02], [0.74, 0.76], [0.42, 0.76], [0.3, 1.02], [0.06, 1.34], [-0.1, 1.36], [-0.24, 0.76], [-0.6, 0.76], [-0.72, 1.02], [-0.94, 1.34], [-1.1, 1.34], [-1.16, 0.9]]
  for (const s of [1, -1]) cutout(shell, flank, (u, v, w) => [u, s * w, v], 0.7, 0.58)
  // The nose, its hood and the two seat backs across the car.
  const across = (p: Part, q: [number, number][], n: V3[], w: number) => { for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]]; poly(p, [[a[0], w, a[1]], [a[0], -w, a[1]], [b[0], -w, b[1]], [b[0], w, b[1]]], n[i]) } }
  across(shell, [[1.22, 0.62], [1.27, 0.86], [1.08, 1.04], [0.8, 1.06], [0.76, 0.66]], [[1, 0, 0], [1, 0, 1], [0, 0, 1], [-1, 0, 0]], 0.6)
  for (const x of [0, -1]) across(shell, [[x - 0.17, 0.62], [x - 0.12, 1.36], [x + 0.04, 1.36], [x + 0.26, 0.8]], [[-1, 0, 0], [0, 0, 1], [1, 0, 0.4]], 0.6)
  slab(navy, [0.05, 0, 0.56], [1.22, 0, 0], [0, 0.73, 0], [0, 0, 0.07])
  slab(black, [0.05, 0, 0.38], [1.12, 0, 0], [0, 0.64, 0], [0, 0, 0.12], 'D')
  for (const x of [0.45, -0.55]) {
    slab(black, [x, 0, 0.72], [0.28, 0, 0], [0, 0.58, 0], [0, 0, 0.08], 'd')
    for (const y of [0.3, -0.3]) slab(black, [x - 0.24, y, 1.1], [0.06, 0, 0.02], [0, 0.23, 0], [-0.1, 0, 0.26], 'dA')
    for (const s of [1, -1]) tube(black, [[x - 0.12, s * 0.64, 0.98], [x - 0.1, s * 0.64, 1.5], [x - 0.34, s * 0.64, 1.52], [x - 0.42, s * 0.64, 1.28]], [0.032, 0.032, 0.032, 0.032], 3)
    tube(black, [[x + 0.16, 0.56, 1.1], [x + 0.16, -0.56, 1.1]], [0.045, 0.045], 4)
  }
  for (const x of [0.5, -0.5]) for (const s of [1, -1]) {
    // Two running wheels on a carrier that reaches down past the rail.
    slab(black, [x, s * (HALF + 0.1), 0], [0.12, 0, 0], [0, 0.05, 0], [0, 0, 0.28])
    for (const d of [0.13, -0.13]) tube(black, [[x + d, s * (HALF - 0.05), 0.1], [x + d, s * (HALF + 0.05), 0.1]], [0.1, 0.1], 7, 'both')
  }
  return [{ part: shell, material: SHELL }, { part: navy, material: NAVY }, { part: black, material: BLACK }]
}

if (import.meta.main) {
  const F = measured(ROWS.flatMap((v, i) => (i % 3 === 2 ? [v, 0] : [v])), O, 2)
  report(F, F.reduce((b, f, i) => (f.p[2] > F[b].p[2] ? i : b), 0), F.length - 14, [0.01, 0.012])
  for (const fine of [false, true]) {
    const P = parts()
    if (fine) ladder(P.green, F); else broadTrack(P.green, P.green, F, { W: 1.3, keel: 1, depth: 0.35, deg: 17 })
    supports(P, F, fine); lift(P, F, fine); walks(P, F, fine); station(P, F, fine)
    // The slanted ends of the lowest legs stop at y = 0.
    for (const [k] of MATS) { const q = P[k].pos; for (let i = 1; i < q.length; i += 3) q[i] = Math.max(0, q[i]) }
    if (!fine) { P.cream.pos.push(...P.wood.pos); P.cream.nrm.push(...P.wood.nrm); P.cream.uv.push(...P.wood.uv); P.wood = new Part() }
    const used = MATS.filter(([k]) => P[k].triangles), out = new URL(`../models/carowinds-ricochet${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    const run = fine ? train(F, [car()], { start: 3, lift: F[24].s, crest: F.reduce((b, f) => (f.p[2] > b.p[2] ? f : b)).s, brake: F[F.length - 14].s, creep: 2, chain: 2, losses: [0.01, 0.012], dwell: 8 }, { pitch: 2.4, base: 1, off: 0.05, twist: 1.5 }) : undefined
    if (run) console.log(run.report)
    const glb = writeGlb('Ricochet', used.map(([k, material]) => ({ part: P[k], material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, height: 14, trackLength: 370 }, run)
    await Bun.write(out, glb)
    console.log(`${fine ? 'detail' : 'low'}: ${MATS.reduce((s, [k]) => s + P[k].triangles, 0)} triangles, ${glb.length} bytes; ${used.map(([k, m]) => `${m.name} ${P[k].triangles}`).join(', ')}; ${F.length} frames`)
  }
}
