/**
 * Vortex, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-vortex.ts
 * Writes models/carowinds-vortex.glb and .detail.glb.
 *
 * Bolliger & Mabillard stand-up coaster, opened 14 March 1992. The track is not
 * built from a list of elements but from its measured rails (ROWS), so plan,
 * height and roll are the real ones: lift, pre-drop, a drop to the right, a
 * vertical loop, a rising right turn, an upward helix, a corkscrew, a rising
 * right turn, a helix down to the left and a left turn up into the brakes.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Park frame and track helpers
 * from ./carowinds-fury-325.ts; model origin at ANCHOR; heights in the data are
 * NAVD88 metres, DATUM is the model's y = 0.
 *
 * Sources
 * - USGS 3DEP lidar, USGS_LPC_SC_Northern_D24 (flown 9 December 2024) and
 *   USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019, public domain, together about
 *   20 returns per m2: track, roll, the track's cross-section, supports, ground,
 *   station roof and decks, brake and storage decks, the two small gables.
 * - NC OneMap orthoimagery (latest), NC OneMap terms: free and unrestricted
 *   use: footings, roof outlines, colours.
 * - OpenStreetMap (ODbL): order of the track, the station. OSM draws the helix
 *   before the brakes backwards; the lidar shows which pass lies on top.
 * - Published (RCDB 86, Wikipedia "Vortex (Carowinds)"): 90 ft (27.4 m) high,
 *   2,040 ft (622 m) long, 50 mph (80 km/h), two inversions.
 *
 * Photos (Wikimedia Commons, category "Vortex (Carowinds)")
 * - ThrillZing, 12 October 2024, CC BY 4.0: "The red and purple Vortex entrance
 *   sign under the trees" (the letters are traced from it), "Vortex's red vertical
 *   loop and black supports from the path", "Vortex's lift hill and black lattice
 *   supports", "A Vortex stand-up train climbing the lift under the red loop", "A
 *   Vortex stand-up train in the station with the Carowinds observation tower
 *   behind": colours as they are now, supports, the eaves and their lights.
 * - Jeremy Thompson, CC BY 2.0: "Vortex (Carowinds) 2023 1" (2023, from the
 *   Skytower: station, brakes, storage track), "Carowinds 023 (3145061684)" and
 *   "Carowinds 029 (3145077834)" (2008, from the Skytower: supports and footings),
 *   "Carowinds 018 (3145049824)" (2008: the track close up).
 *
 * Measured: rails and roll (about 0.1 m and 5 degrees; only the 17 m inside the
 * station are interpolated), the track's section (gauge 1.2 m, spine 0.6 m
 * wide, 0.2 to 0.9 m under the rail tops), most legs with their feet, roofs and
 * decks. Drawn length is 656 m along the rails against 622 m published: the plan
 * and heights are the survey's, so the ride isn't shrunk to fit.
 * Check: at the speeds the heights give, 83 km/h at most, the riders weigh 0.8 to
 * 1 g on top of the loop and feel little side load.
 * Estimated: upright columns straight under the track, where the lidar sees only
 * their footing, and the low piers where the track runs near the ground; the
 * station's rooms under the platforms, its doors and stairs' width; the brake
 * trestle's braces; the sign's exact place, size and height: trees hide it from
 * above, so it stands where the photo's position, its direction and the queue
 * path put it. Left out: fences, planting, speakers, the queue's paths.
 *
 * The close-up model moves (STYLE.md, "Animation"): one of the ride's two trains, six cars of
 * four standing places abreast, runs the measured track in a loop of about 90 s, empty, at
 * the speed the energy check gives; lift, station and brakes are paced by estimate.
 * Frame 0 has it standing in the station. The ride is still a stand-up: black
 * posts with red shoulder harnesses, from "A Vortex train on the low red track with
 * Nighthawk's yellow track behind" and "Vortex riders standing up on the lift hill"
 * (ThrillZing, 2024); the nose from "Carowinds 018 (3145049824)". The spacing of the rows, 1.55 m,
 * is judged from the riders' height; the small VORTEX on the nose is left out.
 *
 * Materials: track, supports and walkways are painted steel, so nothing is drawn as
 * bare metal; the control room's glazing is `window`.
 *
 * Sign: lettered in its real letterforms, although STYLE.md keeps lettering for
 * famous signs: this rework letters each ride's own name sign. No open night
 * photo shows the ride; the tubes under the walkways and the round lights in
 * the station's eaves are in the 2024 photos and are lit at night.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import type { Pt } from './lettering'
import type { TrackFrame } from './coaster-kit'
import { add, clearOf, dot, mul, nearest, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { train, type CarParts } from './coaster-train'
import { boxTrack, broadTrack, clip, cutout, report, toPark } from './carowinds-fury-325'

/**
 * Frames along a measured, closed track: rows of x, y, z (rail tops) and the
 * riders' up, evenly spaced, with `sub_` frames to a row. Shared with
 * ./carowinds-carolina-cyclone.ts.
 */
export function framesOf(rows: number[], origin: V3, sub_: number): TrackFrame[] {
  const n = rows.length / 6, at = (i: number) => rows.slice((((i % n) + n) % n) * 6, (((i % n) + n) % n) * 6 + 6), pts: number[][] = []
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    for (let k = 0; k < sub_; k++) { const u = k / sub_; pts.push(b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u))) }
  }
  const p = pts.map((q) => sub([q[0], q[1], q[2]], origin)), m = p.length
  let s = 0
  return pts.map((q, i) => {
    const t = unit(sub(p[(i + 1) % m], p[(i - 1 + m) % m])), v: V3 = [q[3], q[4], q[5]], up = unit(sub(v, mul(t, dot(v, t))))
    if (i) s += Math.hypot(...sub(p[i], p[i - 1]))
    return { p: p[i], t, up, left: cross(up, t), s }
  })
}
/** The point `l` to the left of the track's middle and `u` over its rails. */
export const on = (f: TrackFrame, l: number, u: number): V3 => add(f.p, add(mul(f.left, l), mul(f.up, u)))

/** Handrail posts and two bars along a line. */
export function rail(p: Part, pts: V3[], every = 2.6) {
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1], k = Math.max(1, Math.round(Math.hypot(...sub(b, a)) / every))
    for (const h of [0.55, 1.1]) tube(p, [add(a, [0, 0, h]), add(b, [0, 0, h])], [0.05, 0.05], 3)
    for (let j = i ? 1 : 0; j <= k; j++) { const c = add(a, mul(sub(b, a), j / k)); tube(p, [c, add(c, [0, 0, 1.1])], [0.05, 0.05], 3) }
  }
}

/** A thin walkway along the track, `off` m out on one side (1 is the left) and `w` wide, with a handrail in the detail model. */
export function walkway(p: Part, F: TrackFrame[], side: number, o: { off: number; w: number; dz: number; rail: boolean }) {
  const keep = [F[0]]
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > (o.rail ? 3.2 : 9) || dot(f.t, l.t) < Math.cos(0.17)) keep.push(f) }
  if (keep[keep.length - 1] !== F[F.length - 1]) keep.push(F[F.length - 1])
  const T = o.rail ? 0.14 : 0.3, at = (f: TrackFrame, l: number, u: number) => on(f, side * l, o.dz + u), a = o.off, b = o.off + o.w
  for (let i = 0; i + 1 < keep.length; i++) {
    const f = keep[i], g = keep[i + 1]
    poly(p, [at(f, a, 0), at(f, b, 0), at(g, b, 0), at(g, a, 0)], f.up); poly(p, [at(f, a, -T), at(f, b, -T), at(g, b, -T), at(g, a, -T)], mul(f.up, -1))
    poly(p, [at(f, b, 0), at(f, b, -T), at(g, b, -T), at(g, b, 0)], mul(f.left, side)); poly(p, [at(f, a, 0), at(f, a, -T), at(g, a, -T), at(g, a, 0)], mul(f.left, -side))
  }
  for (const [f, s] of [[keep[0], -1], [keep[keep.length - 1], 1]] as [TrackFrame, number][]) poly(p, [at(f, a, 0), at(f, b, 0), at(f, b, -T), at(f, a, -T)], mul(f.t, s))
  if (o.rail) rail(p, keep.map((f) => at(f, b - 0.05, 0)), 3.4)
}

/** The catalog's anchor in the lidar's frame, which lies 0.75 m east and 1.5 m south of the state aerials and OSM (see ./carowinds-fury-325.ts). */
const ANCHOR = add([...toPark([-80.9416824, 35.1035607]), 0], [0.75, -1.5, 0])
/** How far the legs run on under their ground: the map's terrain is smoother than the lidar's. */
const SUNK = 0.4
const DATUM = 192.6 - SUNK
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z: number): V3 => sub([x, y, z], O)
/** Frames to a metre of track. */
const SUB = 2

// The middle of the rail tops, every 2 m from the station in the direction of travel: x, y, z, and the riders' up.
const ROWS = [
  123.22,83.33,199.62,0,0,1, 121.37,82.56,199.61,-.01,0,1, 119.52,81.8,199.59,-.01,-.01,1, 117.67,81.04,199.56,-.01,0,1,
  115.82,80.28,199.59,.05,.02,1, 113.99,79.51,199.8,.15,.07,.99, 112.21,78.73,200.27,.28,.12,.95, 110.51,77.98,200.98,.37,.16,.92,
  108.86,77.23,201.85,.41,.18,.89, 107.24,76.5,202.76,.42,.18,.89, 105.61,75.77,203.66,.41,.18,.89, 103.98,75.03,204.54,.4,.18,.9,
  102.35,74.27,205.42,.4,.19,.9, 100.72,73.5,206.29,.4,.19,.9, 99.1,72.73,207.17,.4,.19,.9, 97.47,71.97,208.04,.4,.18,.9,
  95.83,71.23,208.93,.4,.18,.9, 94.2,70.49,209.81,.4,.18,.9, 92.56,69.76,210.69,.4,.18,.9, 90.92,69.02,211.56,.4,.18,.9, 89.28,68.28,212.44,.4,.18,.9,
  87.64,67.54,213.31,.4,.18,.9, 86,66.81,214.19,.4,.18,.9, 84.36,66.08,215.07,.4,.18,.9, 82.72,65.34,215.95,.4,.18,.9, 81.1,64.59,216.84,.41,.19,.89,
  79.47,63.84,217.73,.4,.18,.9, 77.83,63.09,218.59,.37,.17,.91, 76.15,62.33,219.35,.31,.14,.94, 74.41,61.53,219.95,.21,.1,.97,
  72.63,60.7,220.28,.08,.04,1, 70.83,59.83,220.3,-.06,-.03,1, 69.05,58.96,220.03,-.17,-.09,.98, 67.29,58.12,219.57,-.22,-.12,.97,
  65.55,57.28,219.07,-.21,-.11,.97, 63.8,56.42,218.63,-.19,-.04,.98, 62.02,55.56,218.32,-.18,.07,.98, 60.19,54.79,218.08,-.2,.22,.95,
  58.29,54.23,217.82,-.22,.4,.89, 56.34,53.98,217.48,-.18,.57,.8, 54.4,54.09,217.02,-.07,.72,.69, 52.57,54.61,216.43,.11,.81,.58,
  50.95,55.52,215.7,.34,.81,.47, 49.66,56.77,214.84,.59,.72,.36, 48.73,58.24,213.87,.77,.57,.29, 48.15,59.81,212.78,.87,.42,.27,
  47.89,61.39,211.59,.91,.3,.27, 47.88,62.9,210.28,.94,.2,.28, 48.07,64.32,208.89,.95,.11,.29, 48.42,65.63,207.42,.95,.06,.32,
  48.92,66.86,205.93,.93,.02,.36, 49.55,68.01,204.41,.91,-.02,.41, 50.33,69.08,202.92,.88,-.06,.47, 51.25,70.1,201.47,.84,-.09,.53,
  52.31,71.07,200.08,.8,-.12,.59, 53.52,71.99,198.78,.75,-.14,.65, 54.85,72.84,197.56,.68,-.15,.71, 56.32,73.63,196.45,.61,-.17,.77,
  57.91,74.34,195.48,.53,-.21,.82, 59.63,74.98,194.68,.42,-.25,.87, 61.47,75.52,194.1,.3,-.25,.92, 63.38,75.96,193.74,.17,-.22,.96,
  65.34,76.32,193.59,.05,-.19,.98, 67.31,76.63,193.66,-.07,-.18,.98, 69.27,76.89,193.96,-.19,-.13,.97, 71.18,77.12,194.5,-.32,-.06,.94,
  73.01,77.32,195.27,-.44,-.01,.9, 74.74,77.53,196.25,-.55,.01,.84, 76.33,77.74,197.44,-.64,-.02,.77, 77.77,77.9,198.81,-.73,-.07,.68,
  79.03,77.99,200.36,-.81,-.09,.58, 80.07,78,202.07,-.88,-.09,.46, 80.86,77.99,203.9,-.94,-.13,.32, 81.34,77.97,205.84,-.97,-.2,.15,
  81.46,77.94,207.83,-.97,-.24,-.05, 81.14,77.85,209.8,-.93,-.23,-.29, 80.34,77.65,211.6,-.82,-.19,-.54, 79.07,77.33,213.11,-.65,-.14,-.75,
  77.46,76.93,214.21,-.42,-.09,-.9, 75.62,76.47,214.79,-.14,-.02,-.99, 73.7,75.97,214.76,.17,.06,-.98, 71.9,75.47,214.08,.47,.15,-.87,
  70.42,75.04,212.83,.71,.23,-.67, 69.36,74.7,211.17,.85,.29,-.44, 68.75,74.48,209.29,.91,.35,-.22, 68.56,74.34,207.31,.9,.43,-.02,
  68.76,74.27,205.32,.86,.48,.16, 69.32,74.26,203.41,.8,.5,.32, 70.21,74.33,201.62,.73,.48,.48, 71.38,74.45,200.01,.66,.44,.61,
  72.79,74.62,198.6,.57,.4,.72, 74.37,74.83,197.4,.48,.34,.81, 76.1,75.05,196.42,.39,.27,.88, 77.93,75.28,195.66,.3,.21,.93,
  79.84,75.51,195.12,.2,.2,.96, 81.79,75.78,194.77,.08,.23,.97, 83.76,76.12,194.62,-.02,.27,.96, 85.71,76.57,194.65,-.12,.24,.96,
  87.62,77.1,194.84,-.19,.15,.97, 89.49,77.7,195.2,-.24,.03,.97, 91.32,78.33,195.72,-.29,-.07,.95, 93.09,78.97,196.39,-.34,-.16,.93,
  94.82,79.57,197.2,-.38,-.24,.89, 96.49,80.11,198.16,-.43,-.32,.85, 98.1,80.58,199.24,-.46,-.39,.79, 99.66,80.97,200.43,-.48,-.47,.74,
  101.19,81.27,201.69,-.49,-.54,.69, 102.7,81.49,202.98,-.46,-.63,.62, 104.23,81.58,204.26,-.43,-.72,.55, 105.81,81.52,205.48,-.42,-.77,.48,
  107.44,81.29,206.62,-.44,-.78,.43, 109.1,80.84,207.63,-.5,-.76,.42, 110.75,80.12,208.5,-.58,-.69,.43, 112.3,79.09,209.22,-.67,-.57,.47,
  113.66,77.73,209.76,-.73,-.43,.53, 114.68,76.06,210.11,-.76,-.27,.59, 115.29,74.16,210.27,-.75,-.12,.65, 115.42,72.17,210.24,-.69,-.02,.73,
  115.17,70.2,210.02,-.61,0,.8, 114.64,68.31,209.62,-.53,-.05,.85, 113.98,66.51,209.07,-.43,-.15,.89, 113.28,64.78,208.37,-.29,-.29,.91,
  112.59,63.09,207.54,-.14,-.42,.9, 111.96,61.45,206.6,-.02,-.52,.86, 111.39,59.84,205.55,.06,-.58,.81, 110.9,58.27,204.41,.11,-.62,.78,
  110.49,56.72,203.21,.16,-.64,.75, 110.15,55.18,201.99,.22,-.63,.75, 109.9,53.6,200.78,.29,-.59,.75, 109.73,51.97,199.65,.35,-.53,.78,
  109.65,50.25,198.63,.41,-.44,.8, 109.7,48.45,197.76,.46,-.32,.83, 109.91,46.58,197.08,.52,-.18,.84, 110.33,44.7,196.57,.57,-.03,.82,
  110.95,42.83,196.22,.61,.13,.78, 111.78,41.02,196.02,.62,.27,.74, 112.81,39.31,195.93,.6,.4,.69, 114.04,37.74,195.94,.56,.52,.64,
  115.46,36.34,196.01,.51,.64,.58, 117.06,35.14,196.13,.44,.75,.5, 118.81,34.18,196.29,.34,.83,.44, 120.67,33.49,196.5,.2,.89,.41,
  122.61,33.11,196.74,.05,.91,.4, 124.59,33.07,197,-.11,.91,.4, 126.55,33.37,197.28,-.28,.86,.42, 128.41,34.01,197.59,-.43,.79,.44,
  130.13,34.98,197.91,-.57,.68,.45, 131.62,36.26,198.25,-.7,.55,.46, 132.82,37.82,198.59,-.79,.4,.47, 133.69,39.58,198.92,-.85,.24,.46,
  134.21,41.48,199.25,-.89,.08,.46, 134.39,43.44,199.58,-.89,-.08,.46, 134.21,45.4,199.92,-.85,-.24,.47, 133.66,47.29,200.26,-.78,-.41,.48,
  132.73,49.02,200.6,-.68,-.56,.48, 131.46,50.53,200.92,-.56,-.68,.47, 129.93,51.78,201.23,-.44,-.78,.45, 128.19,52.71,201.55,-.29,-.86,.41,
  126.31,53.28,201.87,-.12,-.92,.37, 124.35,53.46,202.19,.07,-.94,.34, 122.39,53.23,202.51,.25,-.91,.34, 120.52,52.63,202.83,.42,-.83,.36,
  118.79,51.69,203.15,.57,-.73,.37, 117.27,50.44,203.48,.7,-.61,.38, 116.02,48.92,203.81,.8,-.46,.39, 115.09,47.18,204.14,.86,-.28,.42,
  114.54,45.29,204.47,.89,-.09,.44, 114.38,43.33,204.79,.88,.09,.46, 114.62,41.38,205.1,.83,.27,.5, 115.24,39.5,205.41,.73,.41,.55,
  116.22,37.79,205.7,.6,.53,.6, 117.52,36.31,205.98,.45,.62,.64, 119.11,35.13,206.24,.3,.67,.68, 120.91,34.3,206.49,.14,.67,.73,
  122.84,33.83,206.7,.02,.64,.77, 124.82,33.71,206.88,-.08,.6,.8, 126.8,33.94,206.99,-.14,.57,.81, 128.72,34.48,207.02,-.19,.53,.83,
  130.54,35.29,206.96,-.21,.49,.85, 132.24,36.34,206.79,-.2,.45,.87, 133.79,37.57,206.5,-.17,.44,.88, 135.2,38.9,206.06,-.12,.45,.88,
  136.5,40.31,205.46,-.1,.49,.87, 137.67,41.75,204.72,-.09,.54,.84, 138.74,43.2,203.86,-.09,.57,.81, 139.72,44.65,202.9,-.06,.59,.81,
  140.65,46.1,201.88,0,.59,.81, 141.54,47.54,200.82,.06,.57,.82, 142.4,49,199.75,.1,.55,.83, 143.23,50.49,198.72,.08,.51,.85,
  144.07,52.05,197.77,.05,.46,.89, 144.93,53.67,196.98,.04,.37,.93, 145.83,55.35,196.38,.05,.25,.97, 146.75,57.08,196,.08,.11,.99,
  147.71,58.82,195.88,.09,-.06,.99, 148.74,60.53,196.05,.07,-.23,.97, 149.81,62.14,196.54,.04,-.4,.91, 150.93,63.6,197.31,.03,-.57,.82,
  152.09,64.87,198.33,.02,-.72,.7, 153.3,65.86,199.56,.01,-.85,.53, 154.59,66.52,200.94,-.02,-.94,.33, 155.93,66.79,202.39,-.02,-1,.06,
  157.3,66.65,203.83,.04,-.95,-.29, 158.69,66.06,205.13,.18,-.69,-.7, 160.1,65.05,206.1,.29,-.22,-.93, 161.53,63.74,206.55,.3,.21,-.93,
  162.99,62.39,206.42,.21,.51,-.84, 164.48,61.25,205.76,.07,.73,-.68, 165.98,60.48,204.69,-.03,.89,-.45, 167.43,60.13,203.37,-.06,.99,-.16,
  168.8,60.18,201.92,-.06,.99,.11, 170.11,60.61,200.47,-.08,.94,.34, 171.33,61.42,199.11,-.09,.83,.55, 172.45,62.56,197.92,-.05,.67,.74,
  173.5,63.97,196.97,.03,.46,.89, 174.53,65.55,196.3,.1,.25,.96, 175.59,67.2,195.93,.09,.07,.99, 176.69,68.86,195.85,.06,-.06,1,
  177.84,70.49,195.99,.03,-.17,.99, 179.04,72.06,196.31,.03,-.27,.96, 180.29,73.55,196.78,.04,-.38,.92, 181.61,74.94,197.37,.07,-.48,.87,
  182.98,76.22,198.05,.09,-.58,.81, 184.43,77.37,198.8,.1,-.68,.73, 185.98,78.35,199.6,.09,-.76,.64, 187.64,79.1,200.42,.03,-.83,.56,
  189.41,79.55,201.22,-.08,-.86,.5, 191.26,79.66,201.96,-.22,-.86,.47, 193.13,79.36,202.61,-.37,-.8,.47, 194.9,78.64,203.16,-.53,-.68,.5,
  196.47,77.49,203.6,-.66,-.53,.54, 197.7,75.96,203.96,-.74,-.34,.58, 198.48,74.15,204.22,-.77,-.14,.62, 198.74,72.19,204.39,-.76,.05,.65,
  198.46,70.22,204.48,-.71,.22,.67, 197.65,68.4,204.49,-.63,.38,.68, 196.38,66.87,204.43,-.52,.52,.67, 194.74,65.75,204.31,-.37,.62,.69,
  192.86,65.1,204.13,-.21,.63,.74, 190.89,64.91,203.92,-.09,.59,.8, 188.91,65.08,203.66,-.03,.51,.86, 186.99,65.54,203.38,-.02,.41,.91,
  185.13,66.22,203.08,-.05,.28,.96, 183.34,67.04,202.76,-.11,.14,.98, 181.6,67.96,202.44,-.18,0,.98, 179.86,68.9,202.12,-.25,-.13,.96,
  178.1,69.78,201.78,-.33,-.33,.89, 176.28,70.51,201.39,-.36,-.54,.76, 174.4,71.02,200.93,-.31,-.69,.65, 172.49,71.27,200.38,-.22,-.77,.59,
  170.59,71.23,199.78,-.11,-.81,.57, 168.74,70.89,199.12,.02,-.83,.55, 166.96,70.26,198.47,.18,-.83,.53, 165.3,69.34,197.86,.35,-.79,.5,
  163.8,68.12,197.34,.52,-.7,.49, 162.54,66.63,196.94,.66,-.58,.48, 161.54,64.94,196.62,.77,-.45,.46, 160.83,63.09,196.35,.85,-.31,.43,
  160.42,61.15,196.12,.92,-.14,.38, 160.37,59.16,196.01,.95,.07,.31, 160.74,57.2,196.08,.91,.29,.28, 161.51,55.37,196.25,.82,.48,.3,
  162.64,53.73,196.41,.7,.61,.36, 164.04,52.31,196.48,.58,.71,.4, 165.69,51.18,196.49,.44,.78,.44, 167.51,50.36,196.46,.3,.83,.48,
  169.44,49.87,196.43,.15,.84,.52, 171.43,49.69,196.4,.02,.82,.57, 173.42,49.84,196.35,-.09,.78,.62, 175.37,50.25,196.29,-.17,.72,.68,
  177.27,50.89,196.21,-.22,.65,.73, 179.1,51.7,196.14,-.26,.58,.77, 180.86,52.63,196.09,-.29,.53,.8, 182.56,53.69,196.05,-.31,.49,.82,
  184.18,54.86,196.01,-.3,.43,.85, 185.73,56.11,195.96,-.27,.35,.9, 187.24,57.43,195.9,-.23,.29,.93, 188.71,58.78,195.86,-.21,.25,.95,
  190.15,60.17,195.84,-.21,.22,.95, 191.54,61.61,195.85,-.23,.2,.95, 192.85,63.12,195.88,-.25,.17,.95, 194.1,64.68,195.97,-.29,.14,.95,
  195.28,66.28,196.15,-.37,.13,.92, 196.38,67.92,196.44,-.48,.12,.87, 197.34,69.63,196.83,-.59,.09,.81, 198.05,71.44,197.29,-.65,.01,.76,
  198.46,73.34,197.76,-.68,-.1,.73, 198.52,75.28,198.23,-.69,-.21,.7, 198.26,77.2,198.71,-.66,-.32,.68, 197.67,79.04,199.2,-.61,-.44,.66,
  196.77,80.75,199.69,-.55,-.54,.64, 195.56,82.28,200.14,-.47,-.63,.62, 194.09,83.58,200.51,-.38,-.68,.63, 192.39,84.6,200.75,-.26,-.68,.68,
  190.53,85.3,200.87,-.15,-.6,.78, 188.57,85.68,200.87,-.07,-.46,.89, 186.57,85.82,200.82,-.04,-.29,.96, 184.57,85.84,200.75,-.03,-.17,.98,
  182.58,85.82,200.69,-.03,-.09,1, 180.58,85.82,200.64,-.02,-.04,1, 178.58,85.85,200.6,-.02,-.01,1, 176.58,85.91,200.56,-.03,0,1,
  174.58,85.98,200.5,-.03,0,1, 172.58,86.04,200.43,-.03,0,1, 170.59,86.11,200.37,-.03,0,1, 168.59,86.18,200.3,-.04,0,1, 166.59,86.23,200.23,-.04,0,1,
  164.59,86.28,200.15,-.04,0,1, 162.6,86.33,200.07,-.03,0,1, 160.6,86.38,200.03,-.02,0,1, 158.6,86.44,200.01,0,0,1, 156.6,86.5,200,0,0,1,
  154.6,86.57,199.99,-.01,0,1, 152.6,86.62,199.96,-.02,0,1, 150.6,86.68,199.9,-.04,0,1, 148.61,86.74,199.82,-.04,0,1, 146.61,86.81,199.74,-.03,0,1,
  144.61,86.89,199.68,-.02,0,1, 142.61,86.97,199.65,-.01,0,1, 140.62,87.02,199.64,-.01,0,1, 138.62,87.02,199.62,-.01,0,1, 136.62,86.98,199.61,0,0,1,
  134.62,86.85,199.61,0,0,1, 132.64,86.6,199.61,0,0,1, 130.68,86.18,199.62,0,0,1, 128.77,85.59,199.62,0,0,1, 126.91,84.88,199.62,0,0,1,
  125.06,84.1,199.62,0,0,1,
]
/** Every support: the metre of track it carries, then its feet with the ground measured there. */
const SUPPORTS: [number, ...V3[]][] = [
  [16, [109.9, 73.8, 194.1], [107.1, 80.3, 194.4]],
  [28, [100.4, 68.9, 193.5], [97.1, 76.0, 194.1]],
  [40, [89.3, 67.2, 194.0], [87.0, 72.4, 193.4]],
  [51, [80.5, 62.7, 193.6], [77.5, 69.2, 193.6]],
  [61, [72.8, 57.1, 193.6], [69.3, 64.2, 193.5]],
  [70, [64.7, 53.4, 193.7], [61.3, 60.8, 193.5]],
  [78, [57.4, 54.4, 193.5]],
  [86, [48.0, 56.1, 193.2], [54.1, 62.6, 193.4]],
  [97, [47.9, 65.4, 193.5], [54.1, 62.6, 193.4]],
  [108, [52.5, 71.3, 193.5], [49.2, 73.0, 193.6]],
  [115, [57.4, 74.2, 193.0]],
  [127, [68.7, 76.8, 192.6]],
  [146, [85.3, 70.6, 193.7], [83.0, 79.3, 193.5]],
  [172, [68.9, 66.7, 193.4]],
  [186, [78.4, 75.3, 193.2]],
  [205, [96.0, 80.0, 194.2]],
  [215, [103.3, 86.1, 194.7], [103.8, 81.4, 194.4]],
  [223, [115.1, 86.5, 195.0], [110.5, 80.9, 194.7]],
  [231, [110.8, 73.6, 194.2], [115.8, 74.9, 194.6]],
  [241, [119.9, 62.5, 194.5], [113.5, 65.3, 194.5]],
  [252, [106.5, 59.2, 194.4], [110.2, 57.0, 194.7]],
  [262, [109.7, 48.1, 194.8]],
  [275, [115.1, 36.7, 194.7]],
  [287, [126.0, 33.3, 194.8]],
  [302, [133.1, 44.4, 194.8], [138.6, 44.0, 194.8]],
  [311, [130.2, 51.2, 194.7], [132.8, 54.1, 194.8]],
  [320, [121.8, 53.6, 194.8], [120.1, 57.0, 194.6]],
  [330, [111.4, 48.9, 194.8], [114.9, 46.8, 194.9]],
  [339, [111.8, 34.6, 194.9], [119.0, 39.4, 194.8]],
  [349, [125.0, 38.3, 194.8], [125.0, 30.3, 194.9]],
  [358, [134.3, 35.0, 194.9]],
  [368, [139.0, 43.6, 194.8], [142.6, 41.5, 194.8]],
  [379, [142.7, 51.0, 194.8]],
  [391, [149.5, 61.8, 194.6]],
  [403, [154.2, 72.3, 194.6], [159.0, 72.3, 194.8]],
  [419, [170.2, 54.7, 194.9], [165.4, 54.6, 194.9]],
  [437, [178.1, 71.0, 194.9]],
  [456, [190.6, 73.2, 194.9]],
  [463, [190.6, 73.2, 194.9], [201.2, 75.0, 195.0]],
  [477, [190.6, 73.2, 194.9]],
  [498, [172.1, 71.3, 194.8], [171.6, 73.7, 194.9]],
  [512, [161.4, 64.5, 194.7]],
  [528, [165.3, 51.4, 195.0]],
  [539, [175.9, 50.4, 194.7]],
  [550, [185.4, 55.9, 195.0]],
  [584, [193.7, 83.8, 194.8], [191.7, 81.2, 194.9]],
  [592, [186.1, 85.8, 194.8], [186.2, 83.2, 194.8]],]

const RED = finish('vortex-red', 0xc93f38), BLACK = finish('vortex-black', 0x43474e), TEAL = finish('vortex-teal', 0x4fa692), PALE = finish('vortex-pale', 0xcfc6b8), WINDOW = finish('window', 0x64798a)
const YELLOW = finish('vortex-yellow', 0xe6cf4f), PURPLE = finish('vortex-purple', 0x7d4a9a), LAMP = finish('lamp-tubes', 0xd6d8d6)
type Parts = Record<'red' | 'black' | 'teal' | 'pale' | 'window' | 'yellow' | 'purple' | 'lamp', Part>
const MATS: [keyof Parts, Swatch][] = [['red', RED], ['black', BLACK], ['teal', TEAL], ['pale', PALE], ['window', WINDOW], ['yellow', YELLOW], ['purple', PURPLE], ['lamp', LAMP]]
const parts = (): Parts => ({ red: new Part(), black: new Part(), teal: new Part(), pale: new Part(), window: new Part(), yellow: new Part(), purple: new Part(), lamp: new Part() })
const Z: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** The spine box under the rail tops. */
const TOP = 0.2, DEPTH = 0.9

function supports(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 1.25, hi: 2.3, w: 1.3, depth: DEPTH }), r = fine ? 0.23 : 0.38, met: string[] = []
  for (const [s, ...feet] of SUPPORTS) {
    const f = F[s * SUB], low = f.p[2] - (feet[0][2] - DATUM) < 3.2, head = on(f, 0, -DEPTH + 0.1)
    for (const [x, y, g] of feet) {
      const q = M(x, y, g), foot: V3 = [q[0], q[1], q[2] - SUNK], R = low ? r * 1.25 : r
      if (!free([foot, head], 0.26, s * SUB, 6)) met.push(`${s} (${x}, ${y})`)
      tube(P.black, [foot, head], [R, R], fine ? 7 : 4)
      if (!fine) continue
      const w = low ? 0.7 : 0.95, ring: P2[] = [[q[0] - w, q[1] - w], [q[0] + w, q[1] - w], [q[0] + w, q[1] + w], [q[0] - w, q[1] + w]]
      walls(P.pale, ring, Math.max(0, foot[2]), q[2] + 0.35); poly(P.pale, ring.map(([a, b]) => [a, b, q[2] + 0.35] as V3), Z)
      // The bolted flanges between the lengths of tube.
      const d = sub(head, foot), L = Math.hypot(...d), u = mul(d, 1 / L)
      for (let z = 9; z < L - 4; z += 10) tube(P.black, [add(foot, mul(u, z)), add(foot, mul(u, z + 0.22))], [R * 1.35, R * 1.35], 6, 'both')
    }
    // The red saddle that widens from the column's head to the spine.
    if (fine) { const lo = on(f, 0, -DEPTH - 0.42), c = mul(f.t, 0.34), e = mul(f.t, 0.8), l = mul(f.left, 0.3), up = on(f, 0, -DEPTH + 0.02)
      for (const g of [1, -1]) { poly(P.red, [add(add(lo, c), mul(l, g)), add(sub(lo, c), mul(l, g)), add(sub(up, e), mul(l, g)), add(add(up, e), mul(l, g))], mul(f.left, g)); poly(P.red, [add(add(lo, mul(c, g)), l), sub(add(lo, mul(c, g)), l), sub(add(up, mul(e, g)), l), add(add(up, mul(e, g)), l)], mul(f.t, g)) }
      poly(P.red, [add(add(lo, c), l), sub(add(lo, c), l), sub(sub(lo, c), l), add(sub(lo, c), l)], mul(f.up, -1)) }
  }
  if (met.length) console.log('in the train\'s way:', met.join(' | '))
}

/** The box along `a` to `b`, `w` wide and `h` high, its top on the line. */
const beam = (p: Part, a: V3, b: V3, w: number, h: number) => { const d = sub(b, a), n = mul(unit(cross(Z, d)), w / 2), u = unit(cross(d, n)); slab(p, sub(mul(add(a, b), 0.5), mul(u[2] < 0 ? mul(u, -1) : u, h / 2)), mul(d, 0.5), n, mul(u, h / 2)) }

/** What runs along the lift and the brakes: walkways, the chain's return trough, the trestle, the storage track beside it. */
function yard(P: Parts, F: TrackFrame[], fine: boolean) {
  const span = (a: number, b: number) => F.slice(a * SUB, b * SUB + 1), post = (p: Part, x: number, y: number, z0: number, z1: number, r = 0.14) => tube(p, [M(x, y, z0), M(x, y, z1)], [r, r], 4, true)
  for (const [a, b] of [[9, 68], [597, 644]]) for (const side of [1, -1]) walkway(P.black, span(a, b), side, { off: 0.78, w: 1.12, dz: 0.12, rail: fine })
  // The landing under the crest, where the walkways' stairs end.
  { const f = F[73 * SUB], c = add(f.p, [0, 0, -1.5]), t = unit([f.t[0], f.t[1], 0]), l: V3 = [-t[1], t[0], 0]
    for (const g of [1, -1]) { slab(P.black, add(c, mul(l, 1.45 * g)), mul(t, 1.7), mul(l, 0.55), [0, 0, 0.09]); if (fine) rail(P.black, [add(add(c, mul(l, 2 * g)), mul(t, -1.7)), add(add(c, mul(l, 2 * g)), mul(t, 1.7))]) } }
  const A = F[67 * SUB].p, B = F[14 * SUB].p
  beam(P.red, [A[0], A[1], 217 - DATUM], [B[0], B[1], 198.7 - DATUM], 0.36, 0.4)
  // The brake run's trestle: pairs of posts under a cross beam.
  const G = 194.3, pair = (x: number, y0: number, y1: number, top: number, z0 = G - 0.5) => { for (const y of [y0, y1]) post(P.black, x, y, z0, top, fine ? 0.15 : 0.22); beam(P.black, M(x, y0, top), M(x, y1, top), 0.3, 0.3) }
  for (const x of [135.3, 144.5, 157, 169, 181]) { const y = F[Math.round((186.1 - x + 592) * SUB)].p[1] + O[1]; pair(x, y - 1.7, y + 1.7, 198.7) }
  if (fine) for (const y of [85.2, 88.6]) for (const [a, b] of [[135.3, 144.5], [144.5, 135.3]]) tube(P.black, [M(a, y, G), M(b, y, 198.2)], [0.08, 0.08], 4)
  // The storage track, its walkways, the floor under it and the lifting frames.
  const Y = 81.75, H = 199.9
  beam(P.red, M(146.5, Y, H - 0.2), M(172.4, Y, H - 0.2), 0.62, 0.7)
  if (fine) for (const g of [0.6, -0.6]) beam(P.red, M(146.5, Y + g, H), M(172.4, Y + g, H), 0.16, 0.16)
  for (const g of [1, -1]) { beam(P.black, M(146.5, Y + g * 1.35, H + 0.1), M(172.4, Y + g * 1.35, H + 0.1), 0.9, 0.14); if (fine) rail(P.black, [M(146.5, Y + g * 1.75, H + 0.1), M(172.4, Y + g * 1.75, H + 0.1)], 4.3) }
  beam(P.black, M(146.5, Y, 197.9), M(172.4, Y, 197.9), 3.6, 0.15)
  for (const x of fine ? [147.2, 153.3, 159.2, 165.2, 170.8] : [147.2, 159.2, 170.8]) { const top = x > 165 ? 203.2 : H; for (const g of [1.75, -1.75]) post(P.black, x, Y + g, G - 0.4, top, 0.13); if (x > 165) beam(P.black, M(x, Y - 1.75, 203.3), M(x, Y + 1.75, 203.3), 0.26, 0.26) }
  if (fine) for (const g of [1.75, -1.75]) for (const [a, b] of [[165.2, 170.8], [170.8, 165.2]]) tube(P.black, [M(a, Y + g, G), M(b, Y + g, 197.7)], [0.08, 0.08], 4)
  // Teal gables over the path where it passes under the brakes.
  for (const x of [133.3, 146.4]) {
    const q = (dx: number, y: number, z: number) => M(x + dx, y, z)
    for (const g of [1, -1]) { const S = [q(0, 84.5, 197.6), q(0, 89.5, 197.6), q(g * 1.75, 89.5, 196.75), q(g * 1.75, 84.5, 196.75)]; poly(P.teal, S, Z); poly(P.black, S.map((c) => add(c, [0, 0, -0.12])), DOWN); poly(P.teal, [S[2], S[3], add(S[3], [0, 0, -0.12]), add(S[2], [0, 0, -0.12])], [g, 0, 0]) }
    for (const [y, o] of [[84.5, -1], [89.5, 1]]) poly(P.teal, [q(-1.75, y, 196.75), q(1.75, y, 196.75), q(0, y, 197.6)], [0, o, 0], true)
    for (const g of [1.6, -1.6]) for (const y of [84.7, 89.3]) post(P.black, x + g, y, G - 0.4, 196.8, 0.09)
  }
  // The fluorescent tubes under the edges of the brakes' and the lift's walkways.
  for (const [a, b] of [[599, 643], [12, 64]]) for (let s = a; s < b; s += fine ? 3 : 6) for (const g of [1, -1]) { const f = F[s * SUB]; slab(P.lamp, on(f, g * 1.94, -0.12), mul(f.t, fine ? 0.6 : 0.9), mul(f.left, 0.05), mul(f.up, 0.05)) }
}

/** The station, in its own axes: `a` along the track towards the brakes, `b` to the north, from the middle of the roof. */
function station(P: Parts, fine: boolean) {
  const e: V3 = unit([0.9205, 0.3907, 0]), n: V3 = [-e[1], e[0], 0], S = (a: number, b: number, z: number): V3 => add(M(122.5, 83.5, z), add(mul(e, a), mul(n, b)))
  const box = (p: Part, a0: number, a1: number, b0: number, b1: number, z0: number, z1: number, skip = '') => slab(p, S((a0 + a1) / 2, (b0 + b1) / 2, (z0 + z1) / 2), mul(e, (a1 - a0) / 2), mul(n, (b1 - b0) / 2), [0, 0, (z1 - z0) / 2], skip)
  const ring: P2[] = [[-6.7, -7.2], [-2, -7.2], [-2, -3.6], [8.2, -3.6], [8.2, 6.3], [2.8, 6.3], [2.8, 8], [-1.3, 8], [-1.3, 6.3], [-6.7, 6.3]]
  /** The ring moved `d` m inwards; it is square-cornered and counter-clockwise. */
  const inset = (d: number): P2[] => ring.map((q, i) => { const p = ring[(i + 9) % 10], r = ring[(i + 1) % 10], u = [Math.sign(q[0] - p[0]), Math.sign(q[1] - p[1])], v = [Math.sign(r[0] - q[0]), Math.sign(r[1] - q[1])]; return [q[0] + d * (-u[1] - v[1]), q[1] + d * (u[0] + v[0])] })
  const EAVE = 202.55, LIP = 205.05, FLAT = 204.2, lip = inset(0.95), inner = inset(1.35), wall = inset(0.9)
  ring.forEach((q, i) => {
    const j = (i + 1) % 10, d = sub([ring[j][0], ring[j][1], 0], [q[0], q[1], 0]), out = unit(add(mul(e, d[1]), mul(n, -d[0]))), at = (R: P2[], k: number, z: number) => S(R[k][0], R[k][1], z)
    poly(P.teal, [at(ring, i, EAVE), at(ring, j, EAVE), at(lip, j, LIP), at(lip, i, LIP)], add(out, [0, 0, 0.5]))
    poly(P.teal, [at(ring, i, EAVE - 0.25), at(ring, j, EAVE - 0.25), at(ring, j, EAVE), at(ring, i, EAVE)], out)
    poly(P.teal, [at(lip, i, LIP), at(lip, j, LIP), at(inner, j, FLAT), at(inner, i, FLAT)], add(mul(out, -1), [0, 0, 0.5]))
  })
  const flat = (p: Part, R: P2[], z: number, out: V3) => { for (const t of clip(R as Pt[])) poly(p, t.map(([a, b]) => S(a, b, z)), out) }
  flat(P.pale, inner, FLAT, Z); flat(P.black, ring, EAVE - 0.25, DOWN)
  if (fine) { box(P.pale, 0.2, 1.8, 2.4, 3.8, FLAT, FLAT + 0.9, 'd'); box(P.pale, 0.8, 2.2, -1.6, -0.4, FLAT, FLAT + 0.9, 'd') }
  // The storey under the platforms, and the two platforms with the track's slot between them.
  const G = 194.9, FLOOR = 199.75, T0 = -1.45, T1 = 0.5
  for (const [b0, b1, a0, a1] of [[T1, 6.1, -6, 7.6], [-3.4, T0, -6, 7.6], [-6.4, -3.4, -6, -2.6]]) box(P.pale, a0, a1, b0, b1, G - 0.9, FLOOR - 0.3, 'dD')
  box(P.black, -6.4, 8, T1, 6.2, FLOOR - 0.3, FLOOR); box(P.black, -6.4, 8, -7, T0, FLOOR - 0.3, FLOOR)
  for (const a of fine ? [0.4, 4, 7.6] : [7.6]) box(P.black, a - 0.12, a + 0.12, -6.9, -6.66, G - 0.6, FLOOR - 0.3, 'dD')
  // Doors and openings of the lower storey, posts and a control room above.
  for (const [a, w, z] of fine ? [[-4.4, 1.2, 2.2], [-1, 2.2, 2.3], [3, 1.2, 2.2], [5.6, 1.8, 2.3]] : [[-1, 2.2, 2.3], [5, 2.2, 2.3]]) { poly(P.black, [S(a - w / 2, 6.13, G), S(a + w / 2, 6.13, G), S(a + w / 2, 6.13, G + z), S(a - w / 2, 6.13, G + z)], n) }
  for (const a of fine ? [-5.9, -1.2, 2.7, 7.4] : [-5.9, 7.4]) for (const b of [5.6, -3.1]) box(P.black, a - 0.16, a + 0.16, b - 0.16, b + 0.16, FLOOR, EAVE - 0.2, 'dD')
  box(P.pale, -5.8, -2.9, -6.3, -3.6, FLOOR, EAVE - 0.2, 'dD')
  for (const [q, o] of [[[[-5.83, -5.9], [-5.83, -4]], mul(e, -1)], [[[-5.4, -6.33], [-3.3, -6.33]], mul(n, -1)]] as [P2[], V3][]) poly(fine ? P.window : P.black, [S(...q[0], FLOOR + 1), S(...q[1], FLOOR + 1), S(...q[1], FLOOR + 2.3), S(...q[0], FLOOR + 2.3)], o)
  if (fine) {
    rail(P.black, [S(-2.4, -6.9, FLOOR), S(1.9, -6.9, FLOOR)]); rail(P.black, [S(3.4, -6.9, FLOOR), S(7.9, -6.9, FLOOR), S(7.9, -1.6, FLOOR)]); rail(P.black, [S(7.9, 0.7, FLOOR), S(7.9, 6.1, FLOOR), S(-6.3, 6.1, FLOOR), S(-6.3, 0.7, FLOOR)])
    // The stairs: down along the south edge to a landing, and back to the ground, 0.3 m into the map's.
    const flight = (a: V3, b: V3) => {
      const d = sub(b, a), side = mul(n, 0.75), N = Math.round(Math.abs(d[2]) / 0.3)
      for (let i = 0; i < N; i++) { const c = add(a, mul(d, (i + 0.5) / N)); slab(P.pale, c, mul([d[0], d[1], 0], 0.46 / N), side, [0, 0, 0.05], 'bB') }
      for (const s of [1, -1]) rail(P.black, [add(a, mul(side, s)), add(b, mul(side, s))])
    }
    flight(S(2.4, -7.8, FLOOR), S(5.5, -7.8, 197.75)); box(P.pale, 5.4, 7.5, -10.2, -7, 197.6, 197.75); flight(S(5.5, -9.4, 197.75), S(0.15, -9.4, G - 0.7)); box(P.pale, 1.9, 3.4, -8.5, -6.9, FLOOR - 0.12, FLOOR)
    for (const a of [5.6, 7.3]) box(P.black, a - 0.08, a + 0.08, -10.1, -9.94, G - 0.6, 197.6, 'dD')
  }
  // The round lights in the eaves.
  for (const [a, b] of [[-6.2, 5.8], [-6.2, 1.8], [-6.2, -3], [-6.2, -6.7], [-2.5, -6.7], [3, -3.1], [7.7, -3.1], [7.7, 1.4], [7.7, 5.8], [3, 5.8]]) slab(P.lamp, S(a, b, EAVE - 0.3), mul(e, 0.22), mul(n, 0.22), [0, 0, 0.05])
}

/** VORTEX over the queue's entrance, traced from ThrillZing's photo; pixels of its 1,920 px wide copy. */
function sign(P: Parts, fine: boolean) {
  const g = 194.35, c = M(110.4, 117.4, g), K = 370, at = (u: number, v: number, w: number): V3 => add(c, [-w, -u, v]), px = (a: number[][]): Pt[] => a.map(([x, y]) => [(x - 1010) / K, 3.35 - (y - 720) / K])
  const board = [[225, 580], [395, 582], [425, 605], [455, 585], [955, 590], [1610, 598], [1640, 700], [1905, 900], [1890, 952], [1340, 948], [1340, 850], [740, 848], [655, 862], [560, 838], [490, 785], [155, 1100]]
  const edge = [[240, 592], [392, 592], [420, 622], [458, 597], [960, 600], [1590, 604], [1618, 705], [1880, 905], [1378, 906], [1378, 812], [745, 815], [655, 832], [575, 812], [510, 760], [190, 1030]]
  const oval = (x: number, y: number, a: number, b: number, N: number) => Array.from({ length: N }, (_, i) => [x + a * Math.cos((i / N) * 2 * Math.PI), y + b * Math.sin((i / N) * 2 * Math.PI)]), N = fine ? 16 : 10
  const yellow = [[[252, 604], [388, 604], [400, 662], [455, 608], [598, 608], [215, 985]], oval(657, 712, 124, 104, N),
    [[765, 610], [930, 612], [978, 640], [982, 675], [935, 708], [1032, 800], [795, 802], [820, 660]], [[985, 612], [1155, 612], [1165, 668], [1130, 672], [1168, 800], [1060, 800], [1045, 672], [990, 672]],
    [[1165, 612], [1310, 612], [1330, 700], [1350, 730], [1392, 795], [1220, 798]], [[1322, 608], [1410, 608], [1475, 660], [1478, 612], [1575, 612], [1600, 700], [1850, 890], [1680, 890], [1580, 800], [1577, 888], [1395, 890], [1395, 740]]]
  const red = [[[275, 625], [365, 625], [380, 692], [458, 628], [556, 628], [262, 900]], oval(657, 712, 99, 82, N),
    [[832, 630], [925, 631], [955, 650], [948, 674], [897, 705], [985, 776], [928, 774], [880, 728], [864, 776], [826, 776], [855, 668]], [[1003, 630], [1140, 630], [1145, 652], [1107, 655], [1134, 778], [1085, 778], [1062, 655], [1008, 655]],
    [[1190, 630], [1318, 630], [1322, 650], [1238, 652], [1246, 680], [1305, 681], [1311, 710], [1254, 712], [1268, 750], [1345, 752], [1358, 778], [1250, 778]], [[1350, 630], [1405, 632], [1485, 690], [1488, 630], [1558, 630], [1575, 720], [1780, 865], [1690, 862], [1545, 745], [1545, 862], [1425, 862], [1422, 700]]]
  cutout(P.black, px(board), at, 0.12, -0.12)
  if (fine) cutout(P.purple, px(edge), at, 0.15)
  for (const l of yellow) cutout(P.yellow, px(l), at, 0.18)
  for (const l of red) cutout(P.red, px(l), at, fine ? 0.25 : 0.21, fine ? 0.18 : undefined)
  if (fine) { cutout(P.yellow, px(oval(657, 702, 42, 42, 12)), at, 0.28); cutout(P.purple, px(oval(657, 700, 17, 24, 8)), at, 0.31) }
  // The two raking posts it hangs between.
  for (const [u, s] of [[-2.2, -1], [2.35, 1]]) tube(P.black, [at(u + s * 0.75, -0.4, 0), at(u - s * 0.1, 3, 0)], [0.13, 0.13], fine ? 7 : 4)
}

/** A pressed shell for a train's car: a convex side profile of (x, z) points, `hw` to either side; `skip` leaves out edges by number. */
export function shell(p: Part, side: P2[], hw: number, skip: number[] = []) {
  const m = side.reduce((a, q): P2 => [a[0] + q[0] / side.length, a[1] + q[1] / side.length], [0, 0] as P2)
  for (const s of [1, -1]) poly(p, side.map(([x, z]) => [x, s * hw, z]), [0, s, 0])
  side.forEach(([x, z], i) => {
    if (skip.includes(i)) return
    const [u, w] = side[(i + 1) % side.length], n: V3 = [w - z, 0, x - u], out = n[0] * ((x + u) / 2 - m[0]) + n[2] * ((z + w) / 2 - m[1]) > 0 ? n : mul(n, -1)
    poly(p, [[x, hw, z], [u, hw, w], [u, -hw, w], [x, -hw, z]], out)
  })
}

/** Metres from one car to the next. */
const PITCH = 1.55
/**
 * The train: six cars, each one row of four standing places; black floor and posts, red
 * harnesses over the shoulders, a low black nose with a yellow blaze edged in red. x forward,
 * y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const make = (nose: boolean): CarParts => {
    const black = new Part(), red = new Part(), yellow = new Part()
    slab(black, [0, 0, 0.38], [0.72, 0, 0], [0, 1.03, 0], [0, 0, 0.07])
    for (const s of [1, -1]) {
      slab(black, [-0.3, s * 0.68, 0.1], [0.24, 0, 0], [0, 0.09, 0], [0, 0, 0.2], 'D')
      slab(black, [-0.42, s * 1.01, 0.62], [0.24, 0, 0], [0, 0.04, 0], [0, 0, 0.2], 'd')
    }
    for (const y of [0.75, 0.25, -0.25, -0.75]) {
      // The post with its saddle, the head rest, and the harness from behind the shoulders down to the chest.
      slab(black, [-0.36, y, 1.15], [0.07, 0, 0], [0, 0.1, 0], [-0.06, 0, 0.72], 'dD')
      slab(black, [-0.16, y, 1.12], [0.16, 0, 0.02], [0, 0.08, 0], [0, 0, 0.05], 'a')
      slab(black, [-0.4, y, 2.02], [0.1, 0, 0], [0, 0.13, 0], [-0.02, 0, 0.17], 'd')
      for (const s of [1, -1]) slab(red, [-0.25, y + s * 0.13, 1.76], [0.2, 0, -0.06], [0, 0.045, 0], [0.09, 0, 0.24])
    }
    if (nose) {
      const top: P2[] = [[0.72, 0.86], [1.25, 0.8], [1.72, 0.55], [1.78, 0.4]], w = 1.05
      shell(black, [[0.72, 0.16], [1.55, 0.18], ...[...top].reverse()], w)
      // The blaze widens towards the riders, yellow on a red border.
      const strip = (p: Part, half: number[], h: number) => { for (let i = 0; i + 1 < top.length; i++) { const [a, b] = [top[i], top[i + 1]], n = unit([a[1] - b[1], 0, b[0] - a[0]]), q = (c: P2, y: number): V3 => add([c[0], y, c[1]], mul(n, h)); poly(p, [q(a, half[i]), q(a, -half[i]), q(b, -half[i + 1]), q(b, half[i + 1])], n) } }
      strip(red, [0.85, 0.6, 0.4, 0.36], 0.015); strip(yellow, [0.6, 0.42, 0.27, 0.24], 0.03)
      slab(black, [0.74, 0, 0.98], [0.03, 0, 0], [0, 1.02, 0], [0, 0, 0.16], 'd')
      for (const s of [1, -1]) slab(black, [1.15, s * 0.68, 0.1], [0.24, 0, 0], [0, 0.09, 0], [0, 0, 0.2], 'D')
    }
    return [{ part: black, material: BLACK }, { part: red, material: RED }, ...(nose ? [{ part: yellow, material: YELLOW }] : [])]
  }
  const first = make(true), rest = make(false)
  return Array.from({ length: 6 }, (_, i) => (i ? rest : first))
}

if (import.meta.main) {
  const F = framesOf(ROWS, O, 2 * SUB), N = F.length
  report(F, F.reduce((b, f, i) => (f.p[2] > F[b].p[2] ? i : b), 0), 590 * SUB, [0.008, 0.0005])
  const crest = F.reduce((a, b) => (b.p[2] > a.p[2] ? b : a)).s, platform = nearest(F, M(122.8, 83.4, 199.6)).s
  for (const fine of [false, true]) {
    const run = fine ? train(F, trainCars(), { start: platform, lift: F[9 * SUB].s, crest, brake: F[590 * SUB].s, creep: 2.5, chain: 2.6, losses: [0.008, 0.0005], dwell: 10 }, { pitch: PITCH, base: 1.1, off: 0.05, twist: 1.5 }) : undefined
    const P = parts()
    if (fine) boxTrack(P.red, P.red, F, { gauge: 1.2, r: 0.095, sides: 4, top: TOP, depth: DEPTH, width: 0.58, tie: 2 })
    else broadTrack(P.red, P.red, F, { W: 1.9, keel: 1.1, depth: 1.05, deg: 15 })
    supports(P, F, fine); yard(P, F, fine); station(P, fine); sign(P, fine)
    // The slanted ends of the lowest legs stop at y = 0.
    for (const [k] of MATS) { const q = P[k].pos; for (let i = 1; i < q.length; i += 3) q[i] = Math.max(0, q[i]) }
    const used = MATS.filter(([k]) => P[k].triangles), out = new URL(`../models/carowinds-vortex${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    const glb = writeGlb('Vortex', used.map(([k, material]) => ({ part: P[k], material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, height: 27.4, trackLength: 622 }, run)
    if (run) console.log(run.report)
    await Bun.write(out, glb)
    console.log(`${fine ? 'detail' : 'low'}: ${MATS.reduce((s, [k]) => s + P[k].triangles, 0)} triangles, ${glb.length} bytes; ${used.map(([k, m]) => `${m.name} ${P[k].triangles}`).join(', ')}; ${N} frames`)
  }
}
