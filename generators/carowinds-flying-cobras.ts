/**
 * The Flying Cobras, Carowinds: procedural, CC0-1.0.
 * bun generators/carowinds-flying-cobras.ts
 * Writes models/carowinds-flying-cobras.glb and .detail.glb.
 *
 * A Vekoma Boomerang, a shuttle: the train is pulled backwards up the rear
 * spike, runs through the station, the cobra roll and the loop, climbs the
 * front spike and does it all again backwards. The track is an open line and
 * is never closed. It is not built from a list of elements but from its
 * measured rails (ROWS), so plan, height and roll are the real ones.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Park frame and helpers from
 * ./carowinds-fury-325.ts and ./carowinds-vortex.ts; model origin at ANCHOR;
 * heights in the data are NAVD88 metres, DATUM is the model's y = 0.
 *
 * Sources
 * - USGS 3DEP lidar, public domain: USGS_LPC_SC_Northern_D24 (December 2024)
 *   and USGS_LPC_NC_Phase4_Mecklenburg_2016_LAS_2019, together about 45 returns
 *   per m2: the rails, their roll, the spikes' twin tubes, every leg of the
 *   A-frames, the tower's posts, masts and struts, the walkways, the spiral
 *   stair, roofs, tent and the line of the entrance gate.
 * - NC OneMap orthoimagery (latest), NC OneMap terms: free and unrestricted
 *   use: the same layout today, roofs, colours.
 * - OpenStreetMap (ODbL): order and direction of the track, the station.
 * - Published (RCDB 4269): 116.5 ft (35.5 m) high, 935 ft (285 m) long, 47 mph
 *   (76 km/h), three inversions. The measured track is 285 m long, its spikes
 *   stand at 45 degrees and end 36.5 m over the ground.
 *
 * Photos (Wikimedia Commons)
 * - ThrillZing, October 2024, CC BY 4.0: "The Flying Cobras entrance arch with
 *   the winged cobra logo and the boomerang track behind" (the sign is traced
 *   from it), "The Flying Cobras' track above the midway, strung with lights and
 *   fall garland", "The Flying Cobras' white supports and blue track from the
 *   queue", "A Flying Cobras train in the vertical loop between striped white
 *   supports", "A Flying Cobras train of yellow and red cars waiting in the
 *   station".
 * - Jeremy Thompson, June 2023, CC BY 2.0: "Flying Cobras 1", "Flying Cobras 3".
 * - Martin Lewison, June 2012, CC BY-SA 2.0: "Carolina Cobra 0522", "Where I Go
 *   0525" (the tower's bracing and the walkway's brackets; then orange and teal).
 *
 * Colours: blue track, white supports with red-striped legs, as in October
 * 2024. RCDB says track and train were repainted for the 2026 season; it does
 * not name the colours and no open photo of them was found.
 *
 * Estimated: the short pedestals under the low track (the track hides them from
 * the lidar; the photos show some), which legs carry stripes, the gate's
 * banners (blank here), the station's rooms. Left out: fences, queue
 * rails, planting, fans, the park's string lights. No photo shows the ride lit
 * at night, so nothing on it glows.
 *
 * Sign: the entrance sign is lettered in its real letterforms, although
 * STYLE.md keeps lettering for famous signs: this rework letters each ride's
 * own name sign.
 *
 * The close-up model moves (STYLE.md, "Animation"): the ride's one train, seven
 * cars of two rows of two, is towed backwards up the rear spike, let go, runs
 * through the station, the cobra roll and the loop, is pulled up the front spike
 * and does it all again backwards, empty. Its speed is the energy check's; the
 * chains, the pauses at the top and the station's brakes are estimates. Frame 0
 * stands in the station. Form and colours, one for each flyer's car, are from
 * "A yellow Flying Cobras car named Chet with checkered trim in the station",
 * "A Flying Cobras train starting out of the station below the loop" and "A
 * Flying Cobras train in the vertical loop ..." (ThrillZing, October 2024);
 * stars, checks and names are left out.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import type { TrackFrame } from './coaster-kit'
import { train, type CarParts } from './coaster-train'
import { add, clearOf, dot, mul, poly, slab, tube, unit, walls, type P2 } from './heidepark-krake'
import { cutout, report, toPark } from './carowinds-fury-325'
import { framesOf, on, rail, walkway } from './carowinds-vortex'

/** The catalog's anchor in the lidar's frame, which lies 0.35 m east and 0.75 m south of OSM here (measured on the station roof). */
const ANCHOR = add([...toPark([-80.9427914, 35.1026473]), 0], [0.35, -0.75, 0])
/** How far the legs run on under their ground: the map's terrain is smoother than the lidar's. */
const SUNK = 0.4
const GROUND = 195, DATUM = GROUND - SUNK
const O: V3 = [ANCHOR[0], ANCHOR[1], DATUM]
const M = (x: number, y: number, z: number): V3 => sub([x, y, z], O)
/** Frames to a metre of track. */
const SUB = 2

// The middle of the rail tops, every 2 m from the rear spike's top to the front one's: x, y, z, and the riders' up. Two rows at either end lie beyond the track and only steer the curve.
const ROWS = [
  62.13,-65.14,234.33,-.55,.41,.72, 61.01,-64.28,232.9,-.56,.41,.71, 59.87,-63.42,231.5,-.56,.42,.71, 58.73,-62.56,230.1,-.56,.43,.71,
  57.61,-61.7,228.67,-.57,.43,.7, 56.5,-60.86,227.23,-.57,.43,.7, 55.39,-60.02,225.79,-.57,.43,.7, 54.27,-59.17,224.36,-.57,.43,.7,
  53.16,-58.32,222.92,-.57,.43,.7, 52.04,-57.47,221.49,-.56,.43,.7, 50.91,-56.61,220.07,-.56,.43,.71, 49.79,-55.76,218.65,-.57,.43,.7,
  48.67,-54.91,217.22,-.57,.43,.7, 47.56,-54.06,215.78,-.57,.43,.7, 46.43,-53.2,214.37,-.56,.42,.72, 45.27,-52.33,212.98,-.55,.41,.73,
  44.11,-51.44,211.61,-.54,.41,.73, 42.95,-50.56,210.23,-.55,.42,.72, 41.82,-49.7,208.82,-.57,.43,.7, 40.72,-48.87,207.36,-.58,.44,.68,
  39.63,-48.04,205.89,-.58,.44,.69, 38.51,-47.19,204.46,-.56,.43,.71, 37.37,-46.32,203.07,-.55,.42,.73, 36.19,-45.42,201.71,-.52,.4,.76,
  34.94,-44.47,200.47,-.45,.34,.82, 33.56,-43.43,199.46,-.35,.27,.9, 32.09,-42.31,198.69,-.27,.2,.94, 30.57,-41.15,198.1,-.2,.16,.97,
  29.01,-39.96,197.67,-.13,.1,.99, 27.42,-38.76,197.46,-.05,.04,1, 25.82,-37.55,197.4,-.01,.01,1, 24.23,-36.33,197.39,0,0,1,
  22.63,-35.12,197.38,0,0,1, 21.04,-33.91,197.38,0,0,1, 19.44,-32.69,197.39,0,0,1, 17.84,-31.48,197.39,0,0,1,
  16.25,-30.27,197.39,0,0,1, 14.65,-29.05,197.38,0,0,1, 13.06,-27.84,197.38,0,0,1, 11.46,-26.63,197.39,0,0,1,
  9.84,-25.45,197.38,.01,.02,1, 8.21,-24.28,197.39,.06,.05,1, 6.59,-23.1,197.48,.12,.03,.99, 4.98,-21.93,197.73,.19,-.05,.98,
  3.41,-20.78,198.2,.25,-.15,.96, 1.9,-19.66,198.89,.32,-.24,.92, .46,-18.6,199.8,.39,-.33,.86, -.86,-17.61,200.94,.48,-.41,.78,
  -2,-16.72,202.32,.58,-.48,.66, -2.95,-16,203.93,.66,-.54,.51, -3.62,-15.51,205.75,.75,-.59,.29, -3.87,-15.36,207.72,.81,-.59,-.02,
  -3.61,-15.63,209.68,.78,-.52,-.33, -2.89,-16.28,211.43,.69,-.37,-.62, -1.75,-17.31,212.69,.47,-.16,-.87, -.36,-18.62,213.25,.09,-.05,-.99,
  1.05,-20.03,213.15,-.37,-.12,-.92, 2.35,-21.44,212.57,-.68,-.21,-.7, 3.45,-22.82,211.63,-.86,-.2,-.47, 4.17,-24.23,210.41,-.97,-.16,-.16,
  4.35,-25.74,209.11,-.97,-.13,.22, 4.06,-27.35,207.96,-.86,-.08,.51, 3.48,-29.05,207.06,-.74,0,.67, 2.72,-30.79,206.46,-.63,.12,.77,
  1.8,-32.56,206.26,-.52,.3,.8, .78,-34.26,206.52,-.42,.5,.75, -.34,-35.77,207.19,-.36,.69,.63, -1.54,-37.01,208.22,-.33,.84,.42,
  -2.82,-37.88,209.48,-.35,.93,.1, -4.27,-38.29,210.8,-.32,.91,-.27, -5.91,-38.27,211.95,-.23,.82,-.53, -7.7,-37.99,212.8,-.13,.68,-.72,
  -9.59,-37.56,213.28,-.02,.39,-.92, -11.52,-37.06,213.22,.2,-.03,-.98, -13.28,-36.54,212.45,.48,-.32,-.82, -14.63,-36.1,211.05,.7,-.44,-.56,
  -15.43,-35.81,209.24,.84,-.48,-.25, -15.56,-35.77,207.26,.88,-.46,.12, -15.03,-36,205.35,.82,-.39,.42, -14.1,-36.41,203.62,.76,-.3,.57,
  -12.95,-36.93,202.06,.71,-.2,.68, -11.61,-37.53,200.7,.62,-.13,.78, -10.09,-38.18,199.58,.5,-.09,.86, -8.43,-38.87,198.68,.39,-.09,.92,
  -6.69,-39.59,198,.29,-.07,.96, -4.89,-40.33,197.52,.2,-.01,.98, -3.06,-41.09,197.24,.12,.04,.99, -1.22,-41.88,197.15,.02,.04,1,
  .62,-42.67,197.23,-.08,.02,1, 2.45,-43.44,197.49,-.17,.05,.98, 4.26,-44.19,197.95,-.26,.11,.96, 6,-44.92,198.61,-.34,.15,.93,
  7.68,-45.62,199.46,-.43,.19,.88, 9.25,-46.27,200.51,-.53,.24,.81, 10.68,-46.86,201.78,-.63,.28,.73, 11.94,-47.37,203.26,-.71,.32,.62,
  12.99,-47.76,204.92,-.78,.41,.48, 13.72,-47.97,206.77,-.84,.48,.23, 13.9,-47.88,208.75,-.89,.44,-.13, 13.39,-47.47,210.63,-.81,.32,-.5,
  12.24,-46.81,212.12,-.57,.22,-.79, 10.67,-45.97,213.01,-.25,.12,-.96, 8.92,-45.02,213.19,.09,-.04,-.99, 7.27,-44.1,212.59,.44,-.23,-.87,
  5.96,-43.33,211.29,.7,-.33,-.63, 5.13,-42.77,209.57,.86,-.37,-.34, 4.9,-42.49,207.61,.91,-.41,.03, 5.35,-42.57,205.67,.84,-.39,.38,
  6.3,-42.92,203.95,.74,-.31,.6, 7.55,-43.41,202.45,.65,-.25,.72, 8.95,-44,201.15,.55,-.28,.79, 10.44,-44.68,200,.42,-.35,.84,
  12.03,-45.42,199.02,.33,-.31,.89, 13.72,-46.18,198.26,.3,-.11,.95, 15.5,-46.93,197.73,.25,.08,.97, 17.35,-47.63,197.45,.12,.1,.99,
  19.23,-48.33,197.43,-.03,.06,1, 21.08,-49.07,197.65,-.15,.05,.99, 22.89,-49.84,198.04,-.22,.09,.97, 24.66,-50.61,198.58,-.27,.12,.95,
  26.41,-51.35,199.23,-.32,.14,.94, 28.12,-52.08,199.98,-.37,.16,.91, 29.77,-52.78,200.87,-.45,.19,.87, 31.32,-53.44,201.95,-.53,.23,.82,
  32.78,-54.07,203.18,-.58,.25,.77, 34.18,-54.66,204.48,-.61,.26,.75, 35.54,-55.24,205.84,-.63,.27,.72, 36.86,-55.8,207.24,-.65,.28,.71,
  38.16,-56.36,208.66,-.65,.28,.71, 39.47,-56.91,210.07,-.65,.28,.71, 40.79,-57.48,211.48,-.64,.27,.72, 42.11,-58.04,212.87,-.64,.27,.72,
  43.43,-58.6,214.27,-.64,.27,.71, 44.74,-59.16,215.69,-.66,.28,.7, 46.01,-59.7,217.14,-.67,.28,.69, 47.28,-60.24,218.59,-.66,.28,.69,
  48.58,-60.8,220.02,-.65,.28,.71, 49.91,-61.36,221.41,-.63,.27,.73, 51.25,-61.94,222.78,-.63,.27,.73, 52.58,-62.5,224.17,-.65,.28,.71,
  53.88,-63.05,225.6,-.67,.28,.69, 55.12,-63.59,227.07,-.68,.29,.67, 56.4,-64.13,228.52,-.63,.27,.73, 57.85,-64.75,229.75,-.5,.21,.84,
  59.47,-65.44,230.72,-.42,.18,.89, 61.09,-66.13,231.69,-.34,.15,.94, 62.54,-66.75,232.92,-.21,.09,1.05,
]
/** The columns: the metre of track they carry, where they meet (under the spine), then their feet. A foot marked `true` has a striped leg. */
const SUPPORTS: { s: number; feet: [number, number, boolean?][] }[] = [
  { s: 98, feet: [[-7.2, -10.4], [-9.4, -13.4]] },
  { s: 115, feet: [[8.5, -20.7], [8.9, -28.5, true]] },
  { s: 121, feet: [[6, -31.5], [1.2, -28.8]] },
  { s: 126, feet: [[3.5, -36], [-1.4, -33.3]] },
  { s: 132, feet: [[-4.8, -43.5, true], [2.4, -40]] },
  { s: 149, feet: [[-21.4, -35.3], [-19.9, -31.7]] },
  { s: 192, feet: [[16.9, -53, true], [19.6, -50.2, true]] },
  { s: 207, feet: [[2.2, -37.5], [-0.5, -40.2]] },
]
/** Metres of track that stand on a single column straight below. */
const PEDESTALS = [48, 53, 78, 84, 90.5, 156.5, 165, 171, 178, 184, 215.5, 222, 228, 233, 237]

const BLUE = finish('cobras-blue', 0x3560b4), WHITE = finish('cobras-white', 0xeceeec), RED = finish('cobras-red', 0xa8404a), SKY = finish('cobras-sky', 0x79bccd)
const CREAM = finish('cobras-cream', 0xe4d8bd), GOLD = finish('cobras-gold', 0xd9a14c), GREEN = finish('cobras-green', 0x4f9c88), WOOD = finish('cobras-wood', 0x8d6f5e)
type Parts = Record<'blue' | 'white' | 'red' | 'sky' | 'cream' | 'gold' | 'green' | 'wood', Part>
const MATS: [keyof Parts, Swatch][] = [['blue', BLUE], ['white', WHITE], ['red', RED], ['sky', SKY], ['cream', CREAM], ['gold', GOLD], ['green', GREEN], ['wood', WOOD]]
const parts = () => Object.fromEntries(MATS.map(([k]) => [k, new Part()])) as Parts
const Z: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** Half the gauge, the rails' radius, the spine's depth under the rail tops and its radius; the spikes stand on two tubes instead. */
const HALF = 0.62, RAIL = 0.08, SPINE = 0.8, TUBE = 0.25
/** The spikes' twin tubes: how far down and to the side, their radius, and where they end. */
const TWIN = { u: -0.55, l: 0.72, r: 0.2, to: 45, from: 245 }
const near = (s: number) => Math.round(s * SUB)
const thin = (F: TrackFrame[], step: number, deg: number) => {
  const keep = [F[0]], c = Math.cos((deg * Math.PI) / 180), e = Math.cos((1.4 * deg * Math.PI) / 180)
  for (const f of F) { const l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > step || dot(f.t, l.t) < c || dot(f.up, l.up) < e) keep.push(f) }
  if (keep[keep.length - 1] !== F[F.length - 1]) keep.push(F[F.length - 1])
  return keep
}
/** A tube that rides along the track, `l` to the left and `u` over the rail tops, closed at both ends. */
function pipe(p: Part, keep: TrackFrame[], l: number, u: number, r: number, n: number) {
  const N = (f: TrackFrame, k: number) => { const a = ((k + 0.5) / n) * 2 * Math.PI; return add(mul(f.left, Math.cos(a)), mul(f.up, Math.sin(a))) }, Q = (f: TrackFrame, k: number) => add(on(f, l, u), mul(N(f, k), r))
  for (let i = 0; i + 1 < keep.length; i++) for (let k = 0; k < n; k++) {
    const f = keep[i], g = keep[i + 1]
    p.tri(Q(f, k), Q(f, k + 1), Q(g, k + 1), undefined, undefined, undefined, [N(f, k), N(f, k + 1), N(g, k + 1)]); p.tri(Q(f, k), Q(g, k + 1), Q(g, k), undefined, undefined, undefined, [N(f, k), N(g, k + 1), N(g, k)])
  }
  for (const [f, s] of [[keep[0], -1], [keep[keep.length - 1], 1]] as [TrackFrame, number][]) poly(p, Array.from({ length: n }, (_, k) => Q(f, k)), mul(f.t, s))
}

/** Vekoma's track: two tube rails, a round spine, and ties that reach out from it and turn up to the rails. */
function fineTrack(p: Part, F: TrackFrame[]) {
  const keep = thin(F, 9, 9), mid = thin(F.slice(near(TWIN.to), near(TWIN.from) + 1), 9, 9)
  for (const g of [HALF, -HALF]) pipe(p, keep, g, -RAIL, RAIL, 4)
  pipe(p, mid, 0, -SPINE, TUBE, 6)
  for (const E of [F.slice(0, near(TWIN.to) + 1), F.slice(near(TWIN.from))]) for (const g of [1, -1]) pipe(p, thin(E, 9, 5), g * TWIN.l, TWIN.u, TWIN.r, 6)
  for (let i = 1; i < F.length - 1; i += 3) {
    const f = F[i], s = i / SUB, h = mul(f.t, 0.07), twin = s < TWIN.to || s > TWIN.from
    if (twin) {
      if (i % 2) continue
      // A cross pipe between the tubes, and a plate from each up to its rail.
      const a = on(f, TWIN.l, TWIN.u), b = on(f, -TWIN.l, TWIN.u); for (const [n, o] of [[f.up, 0.1], [mul(f.up, -1), 0.1]] as [V3, number][]) { const c = mul(n, o); poly(p, [add(add(a, c), h), add(sub(a, h), c), add(sub(b, h), c), add(add(b, h), c)], n) }
      for (const n of [1, -1]) poly(p, [add(add(a, mul(h, n)), mul(f.up, 0.1)), add(add(b, mul(h, n)), mul(f.up, 0.1)), add(sub(b, mul(f.up, 0.1)), mul(h, n)), add(sub(a, mul(f.up, 0.1)), mul(h, n))], mul(f.t, n))
      for (const g of [1, -1]) poly(p, [on(f, g * 0.6, -0.1), on(f, g * 0.86, -0.12), on(f, g * 0.86, TWIN.u + 0.1), on(f, g * 0.6, TWIN.u + 0.1)], f.t, true)
      continue
    }
    for (const g of [1, -1]) {
      const at = (l: number, u: number) => on(f, g * l, u), A = at(0.56, -0.1), B = at(0.76, -0.14), C = at(0.8, -0.52), D = at(0.16, -0.92), E = at(0.12, -0.6), H = at(0.58, -0.4)
      for (const q of [[A, B, C, H], [H, C, D, E]]) { poly(p, q.map((c) => add(c, h)), f.t); poly(p, q.map((c) => sub(c, h)), mul(f.t, -1)) }
      poly(p, [add(B, h), add(C, h), sub(C, h), sub(B, h)], mul(f.left, g)); poly(p, [add(H, h), add(E, h), sub(E, h), sub(H, h)], f.up); poly(p, [add(C, h), add(D, h), sub(D, h), sub(C, h)], mul(f.up, -1))
    }
  }
}
/** The low model's track: a broad open band on a keel, one flat box on the spikes. */
function band(p: Part, F: TrackFrame[]) {
  const w = 0.88, k = 0.32, deep = 1.05, keep = thin(F, 24, 11)
  for (let i = 0; i + 1 < keep.length; i++) {
    const f = keep[i], g = keep[i + 1]
    for (const [a, b, c, d, n] of [[w, 0, -w, 0, [0, 1]], [w, 0, k, -deep, [1, -0.4]], [-w, 0, -k, -deep, [-1, -0.4]], [k, -deep, -k, -deep, [0, -1]]] as [number, number, number, number, P2][]) {
      const N = (q: TrackFrame) => unit(add(mul(q.left, n[0]), mul(q.up, n[1]))), A = on(f, a, b), B = on(f, c, d), C = on(g, c, d), D = on(g, a, b)
      p.tri(A, B, C, undefined, undefined, undefined, [N(f), N(f), N(g)]); p.tri(A, C, D, undefined, undefined, undefined, [N(f), N(g), N(g)])
    }
  }
  for (const [f, s] of [[keep[0], -1], [keep[keep.length - 1], 1]] as [TrackFrame, number][]) poly(p, [on(f, w, 0), on(f, -w, 0), on(f, -k, -deep), on(f, k, -deep)], mul(f.t, s))
}

/** Where a column stands: a pale block just over the ground. */
function footing(P: Parts, [x, y]: P2, w: number) { const R: P2[] = [[x - w, y - w], [x + w, y - w], [x + w, y + w], [x - w, y + w]]; walls(P.cream, R, 0, GROUND + 0.12 - DATUM); poly(P.cream, R.map(([a, b]) => [a, b, GROUND + 0.12 - DATUM] as V3), Z) }

function supports(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 0.95, hi: 1.7, w: 1.4, depth: 1.05 }), sides = fine ? 8 : 4, met: string[] = [], r = fine ? 0.29 : 0.36
  for (const { s, feet } of SUPPORTS) {
    const f = F[near(s)], spine = on(f, 0, -SPINE), F2 = feet.map(([x, y]) => M(x, y, GROUND - SUNK)), mid = mul(add(F2[0], F2[1]), 0.5)
    // The legs meet in a white head, and a blue saddle carries it to the spine.
    const down = Math.abs(f.up[2]) < 0.45 ? unit(add(unit([mid[0] - spine[0], mid[1] - spine[1], 0]), [0, 0, -1.3])) : unit(add(mul(unit([mid[0] - spine[0], mid[1] - spine[1], 0]), 0.12), DOWN)), head = add(spine, mul(down, 1.35))
    feet.forEach(([x, y, striped], i) => {
      const a = F2[i], side = mul(unit([a[0] - head[0], a[1] - head[1], 0]), 0.3), b = add(head, side)
      tube(P.white, [a, b], [r, r], sides); if (!free([a, b], r, near(s), 6)) met.push(`${s}:${i}`)
      if (fine) footing(P, [M(x, y, 0)[0], M(x, y, 0)[1]], 0.42)
      if (striped) for (let k = 0; k < 5; k++) { const at = (t: number) => add(a, mul(sub(b, a), t)), t = 0.6 + k * 0.055; if (fine || k % 2 === 0) tube(P.red, [at(t), at(t + (fine ? 0.028 : 0.06))], [r + 0.025, r + 0.025], sides) }
    })
    tube(P.white, [sub(head, mul(down, 0.18)), add(head, mul(down, 0.35))], [0.5, 0.5], sides, 'both')
    tube(P.blue, [spine, sub(head, mul(down, 0.18))], [0.22, 0.42], fine ? 6 : 4)
  }
  for (const s of PEDESTALS) {
    const f = F[near(s)], c = on(f, 0, -SPINE), top = c[2] - (c[2] > 3.5 ? 0.9 : 0.42)
    tube(P.white, [[c[0], c[1], GROUND - SUNK - DATUM], [c[0], c[1], top]], [r, r], sides); tube(P.blue, [[c[0], c[1], top], c], [r + 0.02, 0.2], fine ? 6 : 4)
    if (!free([[c[0], c[1], 0], [c[0], c[1], top]], r, near(s), 6)) met.push(`pedestal ${s}`)
    if (fine) { tube(P.white, [[c[0], c[1], top - 0.08], [c[0], c[1], top + 0.02]], [r + 0.12, r + 0.12], sides, true); footing(P, [c[0], c[1]], 0.42) }
  }
  if (met.length) console.log('in the train\'s way:', met.join(' | '))
}

/** The white tower under the two spikes: upright posts, leaning masts and struts from two footings, tied and cross-braced. */
function tower(P: Parts, F: TrackFrame[], fine: boolean) {
  const free = clearOf(F, { hw: 0.95, hi: 1.7, w: 1.4, depth: 0.85 }), met: string[] = [], n = fine ? 6 : 4, R = fine ? 0.27 : 0.34, T = fine ? 0.12 : 0.18, X = fine ? 0.07 : 0.13
  type Line = [V3, V3]
  const L = { rp: [[48.8, -54.6, 194.6], [48.4, -54.7, 215.3]], fp: [[46.2, -59.6, 194.6], [46.2, -59.75, 215.6]], rm: [[49.2, -54.8, 194.6], [57.68, -61.57, 226.4]], fm: [[46.4, -59.75, 194.6], [56.3, -63.95, 226.8]], rs: [[49.3, -55.1, 195.2], [38.6, -47.15, 203]], fs: [[46.4, -59.6, 195.2], [35.6, -55.05, 203]] } as Record<string, Line>
  const at = ([a, b]: Line, z: number): V3 => { const k = (z - a[2]) / (b[2] - a[2]); return M(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, z) }
  const bar = (a: V3, b: V3, r: number, k = 3) => { tube(P.white, [a, b], [r, r], k); const e = a[2] > b[2] ? a : b, own = F.reduce((m, f, i) => (Math.hypot(...sub(f.p, e)) < Math.hypot(...sub(F[m].p, e)) ? i : m), 0); if (!free([a, b], r, own, 9)) met.push(`(${add(a, O).map((v) => v.toFixed(0))})-(${add(b, O).map((v) => v.toFixed(0))})`) }
  for (const [a, b] of Object.values(L)) bar(M(...a), M(...b), R, n)
  // Each pair is tied across, and crossed between the ties.
  const pair = (a: Line, b: Line, zs: number[], heavy: number[]) => zs.forEach((z, i) => {
    if (i || z > 200) bar(at(a, z), at(b, z), heavy.includes(z) ? T * 1.6 : T, heavy.includes(z) ? n : 3)
    const y = zs[i + 1]; if (y === undefined) return
    bar(at(a, z), at(b, y), X); if (fine) bar(at(b, z), at(a, y), X)
  })
  pair(L.rp, L.fp, [195.6, 202.5, 208.5, 214.7], [214.7]); pair(L.rm, L.fm, [195.6, 201.5, 207, 212.3, 217, 221.7, 226], [212.3, 226]); pair(L.rs, L.fs, [195.8, 199.2, 202.9], [202.9])
  for (const [a, b] of [['rp', 'rm'], ['fp', 'fm']]) {
    bar(at(L[a], 214.7), at(L[b], 212.3), T * 1.6, n)
    for (const [y, z] of [[202.5, 201.5], [208.5, 207]]) bar(at(L[a], y), at(L[b], z), T)
    if (fine) for (const [y, z] of [[202.5, 207], [208.5, 212.3]]) bar(at(L[a], y), at(L[b], z), X)
  }
  if (fine) for (const k of ['rp', 'fp']) { const q = at(L[k], 195); footing(P, [q[0], q[1]], 1) }
  // The landings: over the top, at the catch car's stop, and beside the front stairs.
  const deck = (p: Part, q: V3[], posts = true) => { poly(p, q, Z); poly(p, q.map((c) => add(c, [0, 0, -0.16])), DOWN); const m = mul(q.reduce(add), 1 / q.length); q.forEach((a, i) => { const b = q[(i + 1) % q.length], c = sub(mul(add(a, b), 0.5), m); poly(p, [a, b, add(b, [0, 0, -0.16]), add(a, [0, 0, -0.16])], [c[0], c[1], 0]) }); if (fine && posts) rail(p, [...q, q[0]], 3) }
  deck(P.blue, [at(L.rm, 221.9), at(L.fm, 221.9), add(at(L.fm, 221.9), [1.9, -1.4, 0]), add(at(L.rm, 221.9), [1.9, -1.4, 0])])
  const a = F[0], b = F[F.length - 1], ta = unit([-a.t[0], -a.t[1], 0]), tb = unit([b.t[0], b.t[1], 0]), z = 230.1 - DATUM, end = (f: TrackFrame, t: V3, l: number, k: number): V3 => { const q = add(add(f.p, mul(f.left, l)), mul(t, k)); return [q[0], q[1], z] }
  deck(P.blue, [end(a, ta, -1.9, 0.15), end(a, ta, 0.9, 0.15), end(b, tb, 0.9, 0.15), end(b, tb, -1.9, 0.15), end(b, tb, -1.9, 1.4), end(a, ta, -1.9, 1.4)])
  for (const s of [251.5, 257.5, 263.5, 269.5]) { const f = F[near(s)], t = unit([f.t[0], f.t[1], 0]), q = (l: number, k: number): V3 => { const c = add(add(f.p, mul(f.left, l)), mul(t, k)); return [c[0], c[1], f.p[2] - 0.35] }; deck(P.blue, [q(-1.75, 0), q(-3, 0), q(-3, 2.4), q(-1.75, 2.4)]) }
  if (met.length) console.log('tower in the train\'s way:', met.join(' | '))
}

/** The stairs up the spikes, the white walkway inside the cobra roll with its spiral stair. */
function walks(P: Parts, F: TrackFrame[], fine: boolean) {
  walkway(P.blue, F.slice(0, near(46) + 1), -1, { off: 0.72, w: 1.05, dz: -0.3, rail: fine }); walkway(P.blue, F.slice(near(222)), -1, { off: 0.72, w: 1.05, dz: -0.3, rail: fine })
  // The deck is level across while the track above it banks: metre of track, height.
  const D = ([[112, 208], [114, 207.45], [116, 206.95], [118, 206.45], [120, 205.95], [122, 205.7], [124, 205.6], [126, 205.7], [128, 206.1], [130, 206.6], [132, 207.05], [134, 207.6]] as P2[]).filter((_, i) => fine || i % 3 === 0 || i === 11)
  const Q = D.map(([s, h]) => { const f = F[near(s)], r = unit([f.t[1], -f.t[0], 0]), q = (w: number): V3 => [f.p[0] + r[0] * w, f.p[1] + r[1] * w, h - DATUM], n = Math.abs(s - 123) / 11; return { r, a: q(0.62 + n * 0.1), b: q(2 + n * 0.3), f } }), T: V3 = [0, 0, fine ? -0.15 : -0.35]
  /** Whether a line keeps out of the cars' way, 0.78 m to either side and 1.6 m up. */
  const passes = (w: V3[], i: number) => w.every((a, k) => !k || Array.from({ length: 31 }, (_, m) => add(w[k - 1], mul(sub(a, w[k - 1]), m / 30))).every((c) => F.slice(near(D[i][0] - 8), near(D[i][0] + 8)).every((f) => { const v = sub(c, f.p), u = dot(v, f.up); return Math.abs(dot(v, f.t)) > 0.3 || Math.abs(dot(v, f.left)) > 0.92 || u < -0.3 || u > 1.72 })))
  for (let i = 0; i + 1 < Q.length; i++) {
    const { a, b, r } = Q[i], g = Q[i + 1]
    poly(P.white, [a, b, g.b, g.a], Z); poly(P.white, [a, b, g.b, g.a].map((c) => add(c, T)), DOWN); poly(P.white, [b, g.b, add(g.b, T), add(b, T)], r); poly(P.white, [a, g.a, add(g.a, T), add(a, T)], mul(r, -1))
    // Brackets from the spine carry it, bent round the train where the track hangs over ("Where I Go 0525").
    if (fine && i % 2 === 0) { const f = Q[i].f, g = dot(f.left, r) < 0 ? -1 : 1, c = on(f, 0, -SPINE), e = add(b, [0, 0, -0.2]), way = [[c, e], ...[1, 1.2, 1.4].flatMap((l) => [g, -g].flatMap((k) => [[c, on(f, k * l, -0.5), e], [c, on(f, k * l, -0.5), on(f, k * l, 1.8), e]]))].find((w) => passes(w, i)); if (way) tube(P.white, way, way.map(() => 0.08), 4); else console.log('no way for the bracket at', D[i][0]) }
  }
  for (const [q, s] of [[Q[0], -1], [Q[Q.length - 1], 1]] as [(typeof Q)[0], number][]) poly(P.white, [q.a, q.b, add(q.b, T), add(q.a, T)], mul(q.f.t, s))
  if (fine) { rail(P.white, Q.map((q) => add(q.b, mul(q.r, -0.05))), 3); rail(P.white, [Q[0].b, Q[0].a], 3); rail(P.white, [Q[Q.length - 1].b, Q[Q.length - 1].a], 3) }
  const c = M(1.55, -27.35, 0), top = 206.2 - DATUM, g = GROUND - DATUM, n = fine ? 34 : 9, turn = 7.2 * Math.PI, end = Math.atan2(-29.3 + 27.35, 2.1 - 1.55)
  tube(P.white, [[c[0], c[1], 0], [c[0], c[1], top + 1.1]], [0.11, 0.11], fine ? 6 : 4, true)
  let last: V3 | undefined
  for (let i = 0; i < n; i++) {
    const a = end - turn * (1 - (i + 1) / n), z = g + ((top - g) * (i + 1)) / n, w = fine ? 0.36 : 0.7, e = (b: number, r: number): V3 => [c[0] + Math.cos(b) * r, c[1] + Math.sin(b) * r, z]
    poly(P.white, [e(a - w, 0.08), e(a - w, 0.95), e(a + w, 0.95), e(a + w, 0.08)], Z, true)
    if (fine && i % 3 === 0) { const h = add(e(a, 0.95), [0, 0, 1]); tube(P.white, [e(a, 0.95), h], [0.04, 0.04], 3); if (last) tube(P.white, [last, h], [0.045, 0.045], 3); last = h }
  }
}

/** The station's hipped roof, platform and ramps, the drive shed under the tower, the queue's tent. */
function buildings(P: Parts, F: TrackFrame[], fine: boolean) {
  const e = unit([0.767, -0.641, 0]), n: V3 = [-e[1], e[0], 0], S = (u: number, a: number, z: number): V3 => add(M(18.1, -32.45, z), add(mul(e, u), mul(n, a)))
  const box = (p: Part, u0: number, u1: number, a0: number, a1: number, z0: number, z1: number, skip = '') => slab(p, S((u0 + u1) / 2, (a0 + a1) / 2, (z0 + z1) / 2), mul(e, (u1 - u0) / 2), mul(n, (a1 - a0) / 2), [0, 0, (z1 - z0) / 2], skip)
  const U = 9.8, A = 3.85, EAVE = 199.35, RIDGE = 200.5, H = 3.3
  const ring = [S(-U, -A, EAVE), S(U, -A, EAVE), S(U, A, EAVE), S(-U, A, EAVE)], r0 = S(-U + H, 0, RIDGE), r1 = S(U - H, 0, RIDGE)
  poly(P.white, [ring[0], ring[1], r1, r0], add(mul(n, -1), mul(Z, 3))); poly(P.white, [ring[2], ring[3], r0, r1], add(n, mul(Z, 3))); poly(P.white, [ring[1], ring[2], r1], add(e, mul(Z, 3))); poly(P.white, [ring[3], ring[0], r0], add(mul(e, -1), mul(Z, 3)))
  const low = ring.map((c) => add(c, [0, 0, -0.25])); ring.forEach((c, i) => { const j = (i + 1) % 4; poly(P.white, [c, ring[j], low[j], low[i]], [n, e, n, e].map((v, k) => mul(v, [-1, 1, 1, -1][k]))[i]) }); poly(P.white, low, DOWN)
  // The standing seams, and the platforms either side of the track.
  if (fine) for (let u = -U + 1.4; u < U; u += 1.4) { const k = Math.min(1, (U - Math.abs(u)) / H); for (const g of [1, -1]) { const c = S(u, g * A, EAVE + 0.02), d = S(u, g * A * (1 - k), EAVE + (RIDGE - EAVE) * k + 0.02); tube(P.white, [c, d], [0.05, 0.05], 3) } }
  const f = F[near(65)], off = dot(sub(f.p, S(0, 0, 197)), n), FLOOR = 197.35
  // The track runs 2.7 degrees off the roof's line: the platforms' inner edges follow the track.
  const edged = (a0: number, a1: number) => {
    const g = a0 > -A + 0.5 ? 1 : -1, slope = dot(f.t, n) / dot(f.t, e), at = (u: number) => off + (u - dot(sub(f.p, S(0, 0, 197)), e)) * slope + g * 0.95, far = g > 0 ? a1 : a0, V = U - 0.6
    const top = [S(-V, at(-V), FLOOR), S(V, at(V), FLOOR), S(V, far, FLOOR), S(-V, far, FLOOR)], mid = mul(add(top[0], top[2]), 0.5), T: V3 = [0, 0, -0.2]
    poly(P.cream, top, Z); poly(P.cream, top.map((c) => add(c, T)), DOWN)
    top.forEach((c, i) => { const d = top[(i + 1) % 4], o = sub(mul(add(c, d), 0.5), mid), w = sub(d, c), q: V3 = [w[1], -w[0], 0]; poly(P.cream, [c, d, add(d, T), add(c, T)], dot(q, o) > 0 ? q : mul(q, -1)) })
  }
  for (const [a0, a1] of [[off + 0.95, A - 0.3], [-A + 0.3, off - 0.95]]) { if (fine) edged(a0, a1); else box(P.cream, -U + 0.6, U - 0.6, a0, a1, FLOOR - 0.2, FLOOR); box(P.wood, -U + 0.8, U - 0.8, a0 + 0.1, a1 - 0.1, 194.6, FLOOR - 0.2, 'dD') }
  for (const u of fine ? [-9, -4.5, 0, 4.5, 9] : [-9, 9]) for (const a of [-A + 0.25, A - 0.25]) box(P.white, u - 0.1, u + 0.1, a - 0.1, a + 0.1, FLOOR, EAVE - 0.25, 'dD')
  if (fine) for (const a of [-A + 0.35, A - 0.35]) rail(P.wood, [S(-U + 0.7, a, FLOOR), S(U - 0.7, a, FLOOR)], 2.2)
  for (const [q0, q1, z0, z1] of [[[9.6, -19.8], [23.4, -29.6], 195.9, FLOOR], [[27.2, -43.6], [16, -36.9], 196.3, FLOOR]] as [P2, P2, number, number][]) {
    const a = M(...q0, z0), b = M(...q1, z1), d = sub(b, a), w = mul(unit(cross(Z, d)), 0.95), g = GROUND - SUNK - DATUM
    slab(P.cream, add(mul(add(a, b), 0.5), [0, 0, -0.1]), mul(d, 0.5), w, [0, 0, 0.1])
    if (fine) for (const k of [1, -1]) { rail(P.wood, [add(a, mul(w, k)), add(b, mul(w, k))], 2.6); poly(P.wood, [add(add(a, mul(w, k)), [0, 0, -0.2]), add(add(b, mul(w, k)), [0, 0, -0.2]), [b[0] + w[0] * k, b[1] + w[1] * k, g], [a[0] + w[0] * k, a[1] + w[1] * k, g]], mul(w, k), true) }
  }
  // The shed, with one slope to the south-east.
  const C: P2[] = ([[38.1, -41.8], [41.6, -44.6], [35, -53.4], [31.5, -51]] as P2[]).map(([x, y]) => { const q = M(x, y, 0); return [q[0], q[1]] }), zs = [199, 197.7, 197.7, 199].map((z) => z - DATUM), roof = C.map(([x, y], i) => [x, y, zs[i]] as V3)
  walls(P.cream, C.map(([x, y]) => { const m = [C.reduce((s, q) => s + q[0], 0) / 4, C.reduce((s, q) => s + q[1], 0) / 4]; return [x + (m[0] - x) * 0.06, y + (m[1] - y) * 0.06] as P2 }), 0, zs.map((z) => z - 0.12))
  poly(P.white, roof, Z); poly(P.white, roof.map((c) => add(c, [0, 0, -0.18])), DOWN); roof.forEach((c, i) => { const d = roof[(i + 1) % 4], m = mul(add(c, d), 0.5), o = sub(m, mul(add(roof[0], roof[2]), 0.5)); poly(P.white, [c, d, add(d, [0, 0, -0.18]), add(c, [0, 0, -0.18])], [o[0], o[1], 0]) })
  // The tent: two peaks over six posts.
  const t = (x: number, y: number, z: number) => M(x, y, z), W = [t(-13.1, -24.4, 197.6), t(-8.1, -27.2, 197.6), t(-3.1, -30, 197.6), t(-5.2, -34.3, 197.6), t(-10.2, -31.6, 197.6), t(-15.2, -28.8, 197.6)]
  for (const [q, k] of [[[W[0], W[1], W[4], W[5]], t(-11.55, -28, 199.45)], [[W[1], W[2], W[3], W[4]], t(-6.65, -30.8, 199.45)]] as [V3[], V3][]) q.forEach((a, i) => {
    const b = q[(i + 1) % 4], s = (c: V3): V3 => { const m = add(mul(c, 0.4), mul(k, 0.6)); return [m[0], m[1], c[2] + (k[2] - c[2]) * 0.42] }, o = add(sub(mul(add(a, b), 0.5), k), [0, 0, 6])
    if (fine) { poly(P.cream, [a, b, s(b), s(a)], o, true); poly(P.cream, [s(a), s(b), k], o, true) } else poly(P.cream, [a, b, k], o, true)
  })
  for (const c of W) tube(P.white, [[c[0], c[1], 0], c], fine ? [0.08, 0.08] : [0.14, 0.14], 4)
}

/** The entrance gate and its sign, traced from ThrillZing's photo; pixels of a 1,590 px wide crop, 540 to the metre, levelled. */
function gate(P: Parts, fine: boolean) {
  const G = ([[-15.6, -18.2], [-17.2, -19], [-18.7, -21.5], [-18.9, -23.3]] as P2[]).map(([x, y]) => M(x, y, 0)), z = (h: number) => 195.2 + h - DATUM, tall = [false, true, true, false]
  G.forEach((c, i) => {
    const h = tall[i] ? 4.75 : 3.55, w = fine ? 0.12 : 0.15, box = (p: Part, k: number, a: number, b: number) => slab(p, [c[0], c[1], (z(a) + z(b)) / 2], [k, 0, 0], [0, k, 0], [0, 0, (z(b) - z(a)) / 2], a < 0 ? 'd' : '')
    box(P.wood, w, -0.5, h); if (!fine) return
    box(P.sky, 0.19, -0.5, 0.5); box(P.blue, 0.15, 2.1, 2.55); box(P.sky, 0.19, 2.55, 3.05); box(P.gold, 0.16, 1.9, 1.98); box(P.sky, 0.17, h - 0.35, h - 0.25); box(P.gold, 0.16, h, h + 0.07)
    tube(P.white, [[c[0], c[1], z(h)], [c[0], c[1], z(h + 0.75)]], [0.05, 0.05], 3); const a: V3 = [c[0], c[1], z(h + 0.72)]; poly(P.red, [a, add(a, [0.1, -0.5, -0.12]), add(a, [0, 0, -0.28])], [1, 0.2, 0], true)
  })
  for (let i = 0; i < 3; i++) {
    const a = G[i], b = G[i + 1], d = mul(sub(b, a), 0.5), m = mul(add(a, b), 0.5), o = mul(unit(cross(d, Z)), 0.06)
    slab(P.sky, [m[0], m[1], z(2.8)], d, o, [0, 0, 0.18])
    if (i === 1) { if (fine) slab(P.sky, [m[0], m[1], z(4.28)], d, mul(o, 0.8), [0, 0, 0.05]) } else { slab(P.cream, [m[0], m[1], z(1.45)], mul(d, 0.72), mul(o, 0.5), [0, 0, 1.05]); if (fine) slab(P.sky, [m[0], m[1], z(0.35)], d, mul(o, 0.8), [0, 0, 0.12]) }
  }
  const r = unit(sub(G[2], G[1])), o: V3 = [r[1], -r[0], 0], c = mul(add(G[1], G[2]), 0.5), at = (u: number, v: number, w: number): V3 => add([c[0], c[1], z(2.98)], add(mul(r, u), add(mul(o, w + 0.1), [0, 0, v]))), px = (q: number[][]): Pt[] => q.map(([x, y]) => [(x - 770) / 540, (700 - y - (x - 770) * 0.035) / 540])
  const green = fine ? P.green : P.sky
  cutout(P.blue, px([[245, 300], [290, 235], [400, 170], [650, 105], [1000, 105], [1190, 180], [1250, 240], [1262, 310], [1230, 400], [1160, 480], [900, 690], [760, 705], [640, 680], [340, 490], [270, 410]]), at, 0.03, -0.03)
  cutout(P.blue, px([[80, 535], [125, 500], [520, 488], [960, 470], [1170, 465], [1240, 452], [1430, 445], [1458, 600], [1420, 632], [990, 655], [930, 665], [540, 670], [280, 690], [110, 690], [78, 660]]), at, 0.07, -0.03)
  const wingL = [[285, 65], [400, 95], [530, 140], [515, 230], [560, 300], [500, 385], [395, 350], [330, 290], [290, 215], [258, 160], [252, 108]], wingR = [[1212, 80], [1240, 110], [1230, 155], [1185, 235], [1150, 285], [1090, 315], [1020, 330], [960, 365], [830, 330], [940, 260], [950, 190], [1030, 155]]
  for (const w of [wingL, wingR]) cutout(P.cream, px(w), at, 0.06, fine ? 0 : undefined)
  cutout(green, px([[510, 200], [530, 150], [600, 105], [760, 85], [880, 90], [990, 110], [1028, 150], [980, 190], [930, 190], [955, 220], [945, 260], [880, 290], [830, 310], [820, 355], [790, 320], [700, 330], [600, 300], [540, 260]]), at, 0.09, fine ? 0.02 : undefined)
  const pen = (L: number[][][]) => { const q = new Pen(); for (const l of L) { const k = px(l); q.moveTo(k[0]); for (const m of k.slice(1)) q.lineTo(m) } return q.paths }, put = (w: number) => (u: number, v: number, k: number) => at(u, v, w + k)
  const word = pen([
    [[278, 580], [276, 560], [258, 545], [152, 548], [135, 565], [135, 622], [152, 638], [258, 633], [276, 616], [278, 600]],
    [[352, 545], [368, 530], [470, 524], [488, 538], [490, 610], [474, 627], [368, 634], [352, 618], [352, 545]],
    [[548, 520], [700, 514], [718, 530], [718, 556], [700, 574], [575, 580]], [[700, 574], [722, 592], [722, 610], [702, 626], [548, 632]], [[575, 520], [575, 630]],
    [[772, 508], [925, 500], [945, 515], [945, 550], [928, 566], [802, 573]], [[802, 508], [802, 632]], [[928, 566], [950, 588], [952, 625]],
    [[1032, 622], [1032, 520], [1055, 500], [1150, 494], [1180, 514], [1185, 614]], [[1032, 574], [1183, 566]],
    [[1416, 502], [1410, 482], [1270, 488], [1248, 505], [1250, 530], [1270, 546], [1400, 540], [1422, 555], [1425, 582], [1405, 600], [1255, 606], [1250, 588]],
  ])
  strokes(P.white, word, { width: 0.115, depth: 0.01, place: put(0.075), flat: true }); strokes(P.red, word, { width: 0.07, depth: 0.01, place: put(0.09), flat: true })
  const script = [[[500, 328], [560, 312], [640, 305], [672, 312], [660, 345], [620, 400], [560, 455], [510, 478]], [[535, 388], [600, 386], [655, 376]], [[775, 308], [720, 365], [660, 430], [648, 450], [670, 455], [705, 430], [745, 385], [725, 420], [735, 442], [770, 425], [815, 380], [760, 455], [688, 532]],
    [[838, 392], [815, 430], [830, 446], [890, 390], [868, 442]], [[872, 420], [915, 390], [930, 397], [915, 435], [935, 441], [975, 415]], [[1072, 380], [1020, 380], [978, 410], [972, 438], [1000, 441], [1095, 392], [1040, 440], [965, 525]]]
  strokes(P.gold, pen(script), { width: fine ? 0.055 : 0.07, depth: 0.01, place: put(0.115), flat: true })
  if (!fine) return
  cutout(P.gold, px([[640, 225], [680, 180], [760, 168], [782, 185], [765, 235], [785, 290], [740, 330], [660, 290]]), at, 0.1)
  cutout(P.red, px([[815, 200], [850, 165], [920, 135], [990, 145], [1000, 165], [930, 165], [880, 200], [840, 255], [805, 240]]), at, 0.1)
  strokes(P.white, pen([[[858, 175], [935, 200], [945, 225]], [[855, 105], [905, 108]]]), { width: 0.02, depth: 0.01, place: put(0.1), flat: true })
  strokes(P.white, pen([[[355, 378], [410, 370], [482, 374]], [[430, 372], [390, 420], [355, 455]], [[470, 374], [425, 442], [465, 408], [455, 440], [512, 410], [490, 408], [480, 440], [522, 425]]]), { width: 0.022, depth: 0.01, place: put(0.1), flat: true })
  // Feathers.
  strokes(P.blue, pen([[[262, 112], [520, 185]], [[270, 165], [515, 215]], [[300, 215], [530, 255]], [[335, 285], [555, 290]], [[1235, 112], [955, 200]], [[1225, 160], [950, 235]], [[1180, 230], [945, 265]], [[1145, 285], [880, 300]]]), { width: 0.014, depth: 0.01, place: put(0.065), flat: true })
}

const YELLOW = finish('cobras-yellow', 0xf0c51e), ORANGE = finish('cobras-orange', 0xd9562c), OLIVE = finish('cobras-olive', 0x6f7549), DARK = finish('cobras-dark', 0x26282b)
/** Metres from one car to the next. */
const PITCH = 2.65
/**
 * The train: Vekoma's MK-1212 cars, a low tub with an armrest wing beside every
 * seat, black seats and vests, wheels between the cars; the first has a nose.
 * x forward, y left, z up from the rails.
 */
function trainCars(): CarParts[] {
  const make = (paint: Swatch, first: boolean, last: boolean): CarParts => {
    const body = new Part(), dark = new Part()
    slab(dark, [0, 0, 0.24], [1.24, 0, 0], [0, 0.42, 0], [0, 0, 0.1], 'D')
    for (const x of last ? [PITCH / 2 - 0.05, -PITCH / 2 + 0.2] : [PITCH / 2 - 0.05]) for (const s of [1, -1]) slab(dark, [x, s * (HALF + 0.05), 0.04], [0.32, 0, 0], [0, 0.09, 0], [0, 0, 0.22], s > 0 ? 'b' : 'B')
    slab(body, [-0.05, 0, 0.5], [1.12, 0, 0], [0, 0.72, 0], [0, 0, 0.16])
    for (const x of [0.32, -0.86]) {
      // The seats' shell across the car, its wings, the pads and the head rests.
      slab(body, [x - 0.12, 0, 0.98], [0.11, 0, 0], [0, 0.56, 0], [-0.12, 0, 0.36], 'd')
      for (const s of [1, -1]) slab(body, [x + 0.1, s * 0.7, 0.86], [0.3, 0, 0.03], [0, 0.07, 0], [-0.1, 0, 0.24], 'd')
      slab(dark, [x + 0.22, 0, 0.7], [0.24, 0, 0], [0, 0.56, 0], [0, 0, 0.09], 'da')
      for (const y of [0.3, -0.3]) {
        slab(dark, [x - 0.12, y, 1.26], [0.1, 0, 0], [0, 0.19, 0], [-0.06, 0, 0.22], 'd')
        // The vest: over the shoulders and down to the lap.
        tube(dark, [[x - 0.26, y, 1.34], [x - 0.02, y, 1.5], [x + 0.26, y, 1.32], [x + 0.2, y, 0.9]], [0.05, 0.08, 0.08, 0.05], 3)
      }
    }
    if (first) {
      const q = (x: number, y: number, z: number): V3 => [x, y, z], w = 0.72, t = 0.44
      poly(body, [q(1.06, w, 1.02), q(1.06, -w, 1.02), q(1.9, -t, 0.66), q(1.9, t, 0.66)], [0.4, 0, 1]); poly(body, [q(1.9, t, 0.66), q(1.9, -t, 0.66), q(1.8, -t, 0.38), q(1.8, t, 0.38)], [1, 0, 0]); poly(body, [q(1.8, t, 0.38), q(1.8, -t, 0.38), q(1.06, -w, 0.34), q(1.06, w, 0.34)], [0, 0, -1])
      for (const s of [1, -1]) poly(body, [q(1.06, s * w, 1.02), q(1.9, s * t, 0.66), q(1.8, s * t, 0.38), q(1.06, s * w, 0.34)], [0.3, s, 0])
      poly(dark, [q(1.05, w, 1.02), q(1.05, -w, 1.02), q(0.94, -w, 0.64), q(0.94, w, 0.64)], [-1, 0, 0.2])
    }
    return [{ part: body, material: paint }, { part: dark, material: DARK }]
  }
  const paints = [YELLOW, RED, ORANGE, RED, WHITE, SKY, OLIVE]
  return paints.map((c, i) => make(c, i === 0, i === paints.length - 1))
}

if (import.meta.main) {
  // Two rows at either end only steer the curve: a shuttle's track is open.
  const all = framesOf(ROWS, O, 2 * SUB), F = all.slice(4 * SUB, all.length - 11), s0 = F[0].s
  for (const f of F) f.s -= s0
  // The chain on the front spike takes the train before it runs out of speed.
  report(F, 6 * SUB, 262 * SUB, [0.008, 0.0005], false)
  for (const fine of [false, true]) {
    const P = parts()
    if (fine) fineTrack(P.blue, F); else band(P.blue, F)
    supports(P, F, fine); tower(P, F, fine); walks(P, F, fine); buildings(P, F, fine); gate(P, fine)
    // The slanted ends of the lowest legs stop at y = 0.
    for (const [k] of MATS) { const q = P[k].pos; for (let i = 1; i < q.length; i += 3) q[i] = Math.max(0, q[i]) }
    if (!fine) { for (const k of ['green', 'wood'] as const) { const t = k === 'wood' ? P.cream : P.sky; t.pos.push(...P[k].pos); t.nrm.push(...P[k].nrm); t.uv.push(...P[k].uv); P[k] = new Part() } }
    const used = MATS.filter(([k]) => P[k].triangles), out = new URL(`../models/carowinds-flying-cobras${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    const run = fine ? train(F, trainCars(), { start: 65, back: 14, front: 271, catch: 245, chain: 2.2, losses: [0.008, 0.0005], brakes: { from: 54, to: 80, slow: 5, stop: 4 }, dwell: 10, hold: 1.5 }, { pitch: PITCH, base: PITCH - 0.2, off: 0.05, twist: 1.5 }) : undefined
    if (run) console.log(run.report)
    const glb = writeGlb('The Flying Cobras', used.map(([k, material]) => ({ part: P[k], material })), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, height: 35.5, trackLength: 285 }, run)
    await Bun.write(out, glb)
    console.log(`${fine ? 'detail' : 'low'}: ${MATS.reduce((s, [k]) => s + P[k].triangles, 0)} triangles, ${glb.length} bytes; ${used.map(([k, m]) => `${m.name} ${P[k].triangles}`).join(', ')}; ${F.length} frames`)
  }
}
