/**
 * Singapore Flyer, Marina Centre, Singapore (2005–2008, Kisho Kurokawa with
 * DP Architects; engineering Arup) — original procedural geometry, CC0-1.0.
 * bun generators/singapore-flyer.ts
 *
 * Map frame: x east, y north, z up, metres; origin under the hub, in the
 * wheel's plane, on the ground. The model is built with the wheel in the
 * y–z plane (axle along x) and placed at bearing 52°, so the wheel's plane
 * runs 52°/232° as OSM's stacked rim slices (way/492119925–492119974) do:
 * their centres lie on a line at bearing 52.0°, 142 m end to end.
 *
 * Identity, each tied to a photo (credits below):
 *  1. A huge, thin white wheel: an open lattice rim truss and a fan of fine
 *     cable spokes crossing to the hub (face-on from the bay, CEphoto; from
 *     below, Zairon).
 *  2. 28 dark capsules, short cylinders with their axis along the axle,
 *     hung on the OUTSIDE of the rim so they read as beads round it (CEphoto,
 *     Zairon; Rabich's close-up of a capsule from below).
 *  3. Two plain white columns, one either side of the wheel, carrying the
 *     axle at the hub: face-on they line up into a single pole, obliquely
 *     they read as a П (Rabich from Marina Bay Sands; Delso at night).
 *  4. The three-storey oval terminal of stepped terraces with planted roofs
 *     round a courtyard, into which the wheel's foot drops (Rabich from
 *     Marina Bay Sands).
 *
 * Published (Singapore Infopedia, National Library Board; the operator's fact
 * page; Wikipedia): 165 m tall, wheel 150 m across, 28 capsules for 28
 * people each, one turn in about 30 minutes, three-storey terminal.
 * OSM: the rim slices run to 165 m; the terminal outline is way/51761904
 * (an egg 123 m along the wheel's plane and 104 m across it, its middle
 * 11 m to the north-west of the wheel's plane); the strip way/230082125
 * (147 × 8 m) is the wheel's own outline.
 * Reconciled: rim outer chords at 75 m (150 m across), capsule centres at
 * 78.6 m, capsules 4.4 m across, so the top capsule's top is at 165 m: the
 * axle is at 84.2 m and the bottom capsule boards at 3.4 m, inside the
 * terminal's courtyard.
 * Estimated from the photos (Zairon's oblique view, scaled by the 150 m
 * wheel): rim truss 5.2 m deep along the axle and 4 m radially; hub 19 m
 * between its spoke flanges; columns 4.2 m across and 31 m apart, each
 * stayed fore and aft by cables to the ground about 52 m out; capsules 7 m long; 56 spokes
 * (the real wheel has more; STYLE.md's half-density rule for thin
 * members); terminal storeys 5 m, each tier set back about 3.5 m outside;
 * courtyard about 86 × 60 m.
 *
 * Ground: the map's terrain here is Mapterhorn z12 only, with a false bump
 * under the terminal (8.4 m in the raw tiles, 4.1 m once the map fills the
 * ground under the model's base), so the model stands 4.3 m up on a base
 * (see "Ground on the map" below); y = 0 is the lowest ground under it.
 *
 * Night: the rim and the columns carry LED strips, usually blue to violet
 * (Delso's night photo); a glowing material keeps its day colour, so here
 * they glow white: `neon-flyer-white`. The
 * capsules and the terminal's glass are lit inside: `window`.
 *
 * It turns (experimental; see "Animation" in STYLE.md), as the London Eye
 * here does: the wheel (rim, spokes, hub, brackets) is a node at the axle;
 * each capsule a child node turned back to stay level. 90 s a turn, 20
 * times the real speed. Direction: anticlockwise seen from the north-east;
 * not confirmed by an open source. Frame 0 is the static model.
 *
 * Photos (Wikimedia Commons; all EVIDENCE licences):
 *  - Singapore_Singapore-Flyer-Ferris-wheel-01.jpg — CEphoto, Uwe Aranas,
 *    CC BY-SA 3.0 (face-on across the bay)
 *  - Singapore_(SG),_View_from_Marina_Bay_Sands,_Singapore_Flyer_--_2019_--_4720.jpg
 *    — Dietmar Rabich, CC BY-SA 4.0 (from above, terminal and columns)
 *  - Singapore_(SG),_Singapore_Flyer_--_2019_--_4472.jpg — Dietmar Rabich,
 *    CC BY-SA 4.0 (a capsule from below)
 *  - Singapore_Singapore_Flyer_3.jpg — Zairon, CC BY-SA 4.0 (rim, spokes,
 *    column, from below)
 *  - Singapore_Singapore_Flyer_4.jpg — Zairon, CC BY-SA 4.0 (oblique: rim
 *    truss, capsules, hub, columns and stays)
 *  - Singapore_Flyer,_Singapore;_May_2012.jpg — Bernard Spragg, CC0 (rim
 *    truss and capsules)
 *  - Singapore_Flyer,_Singapur,_2023-08-16,_DD_132.jpg — Diego Delso,
 *    CC BY-SA 4.0 (night)
 * No commercial imagery, Street View or 3D tiles were used.
 */
import { Part, axisAngle, cross, sub, writeGlb, type ChannelSpec, type MaterialSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const TAU = Math.PI * 2
const H = 84.2            // axle height
const R_OUT = 75.0        // the rim's two outer chords
const W_OUT = 2.6         // their distance either side of the wheel's plane
const R_IN = 71.0         // the rim's inner chord, in the plane
const R_CAP = 78.6        // capsule centres
const BAYS = 28           // one rim bay per capsule
const SPOKES = 56
const HUB_X = 9.5         // hub ends, where the spokes meet it
const LIFT = 4.3         // see "Ground on the map"
const LEG_X = 15.5        // the columns, either side of the wheel

function build(D: boolean) {
const lit = new Part()      // rim and hub (turn with the wheel): lit at night
const cables = new Part()   // spokes
const frame = new Part()    // columns and axle (static): lit at night
const glass = new Part()    // one capsule's glass, shared by all 28
const shell = new Part()    // its grey end frames
const bracket = new Part()  // capsule hangers (turn with the wheel)
const wall = new Part()     // terminal slabs and walls
const glaze = new Part()    // terminal glass
const fascia = new Part()   // terminal's red-brown bands
const garden = new Part()   // planted roofs

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

/** A point on the wheel at radius r, angle t (0 = +y, π/2 = up), offset x along the axle; about the axle. */
const wheel = (r: number, t: number, x: number): V3 => [x, r * Math.cos(t), r * Math.sin(t)]

function tri(p: Part, v: V3[], n: V3[]) {
  const face = cross(sub(v[1], v[0]), sub(v[2], v[0]))
  if (dot(face, add(add(n[0], n[1]), n[2])) >= 0) p.tri(v[0], v[1], v[2], undefined, undefined, undefined, n)
  else p.tri(v[0], v[2], v[1], undefined, undefined, undefined, [n[0], n[2], n[1]])
}
function fan(p: Part, ring: V3[], n: V3) {
  for (let i = 1; i < ring.length - 1; i++) tri(p, [ring[0], ring[i], ring[i + 1]], [n, n, n])
}
/** A flat quad turned to face n. */
function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) {
  const f = cross(sub(b, a), sub(c, a))
  if (Math.hypot(...f) < 1e-9) return
  if (dot(f, n) >= 0) p.quad(a, b, c, d); else p.quad(d, c, b, a)
}

type Profile = [number, number][]
const rect = (a: number, b: number): Profile => [[-a, -b], [a, -b], [a, b], [-a, b]]
const circle = (r: number, n: number): Profile => Array.from({ length: n }, (_, i) => [r * Math.cos(i / n * TAU), r * Math.sin(i / n * TAU)])

/** Sweep a profile along a path; flat across the section, smooth along it. */
function sweep(p: Part, path: V3[], frames: { N: V3; B: V3 }[], profiles: Profile[], closed = false, caps = false) {
  const m = profiles[0].length
  const at = (i: number, k: number) => {
    const [a, b] = profiles[i][k]
    return add(path[i], add(mul(frames[i].N, a), mul(frames[i].B, b)))
  }
  const normal = (i: number, k: number) => {
    const [a, b] = profiles[i][k], [c, d] = profiles[i][(k + 1) % m]
    return unit(add(mul(frames[i].N, d - b), mul(frames[i].B, -(c - a))))
  }
  const last = closed ? path.length : path.length - 1
  for (let i = 0; i < last; i++) {
    const j = (i + 1) % path.length
    for (let k = 0; k < m; k++) {
      const l = (k + 1) % m
      const ni = normal(i, k), nj = normal(j, k)
      tri(p, [at(i, k), at(i, l), at(j, l)], [ni, ni, nj])
      tri(p, [at(i, k), at(j, l), at(j, k)], [ni, nj, nj])
    }
  }
  if (caps && !closed) {
    const n = path.length - 1
    fan(p, profiles[0].map((_, k) => at(0, k)), unit(sub(path[0], path[1])))
    fan(p, profiles[n].map((_, k) => at(n, k)), unit(sub(path[n], path[n - 1])))
  }
}
function across(T: V3, side: V3 = [0, 0, 1]) {
  let N = cross(side, T)
  if (Math.hypot(...N) < 1e-6) N = cross([0, 1, 0], T)
  N = unit(N)
  return { N, B: unit(cross(T, N)) }
}
function beam(p: Part, a: V3, b: V3, s0: Profile, s1: Profile, side: V3 = [0, 0, 1], caps = true) {
  const f = across(unit(sub(b, a)), side)
  sweep(p, [a, b], [f, f], [s0, s1], false, caps)
}

// --- Rim: a triangular truss ---------------------------------------------------
const ring = (r: number, x: number, n: number) => Array.from({ length: n }, (_, i) => wheel(r, i / n * TAU, x))
const radial = (path: V3[]) => path.map((q) => ({ N: unit([0, q[1], q[2]] as V3), B: [1, 0, 0] as V3 }))
for (const x of [-W_OUT, W_OUT]) {
  const path = ring(R_OUT, x, D ? 84 : 56)
  sweep(lit, path, radial(path), path.map(() => rect(0.6, 0.45)), true)
}
{
  const path = ring(R_IN, 0, D ? 84 : 56)
  sweep(lit, path, radial(path), path.map(() => rect(0.55, 0.4)), true)
}
// The lattice: a zigzag on each sloping face, two Vs per capsule bay, and a
// tie across the outer face at every capsule and between.
const PANELS = D ? BAYS * 2 : BAYS
for (let k = 0; k < PANELS; k++) {
  const t0 = k / PANELS * TAU, tm = (k + 0.5) / PANELS * TAU, t1 = (k + 1) / PANELS * TAU
  for (const x of [-W_OUT, W_OUT]) {
    beam(lit, wheel(R_OUT - 0.3, t0, x), wheel(R_IN + 0.25, tm, x * 0.12), circle(0.28, 3), circle(0.28, 3), [1, 0, 0], false)
    beam(lit, wheel(R_IN + 0.25, tm, x * 0.12), wheel(R_OUT - 0.3, t1, x), circle(0.28, 3), circle(0.28, 3), [1, 0, 0], false)
  }
  beam(lit, wheel(R_OUT, t0, -W_OUT + 0.4), wheel(R_OUT, t0, W_OUT - 0.4), circle(0.32, 3), circle(0.32, 3), [0, 0, 1], false)
}

// --- Spokes and hub ---------------------------------------------------------------
// Cables from the inner chord to the hub's two ends, alternately, each
// leaning a little ahead so the two fans cross, as the photos show.
const NSP = D ? SPOKES : SPOKES / 2
for (let k = 0; k < NSP; k++) {
  const t = (k + 0.5) / NSP * TAU
  const x = k % 2 ? HUB_X : -HUB_X
  const lean = (k % 2 ? 1 : -1) * 0.06
  beam(cables, wheel(2.8, t + lean * 8, x), wheel(R_IN - 0.3, t, 0), circle(0.16, 3), circle(0.16, 3), [1, 0, 0], false)
}
const hub = new Part()
beam(hub, [-HUB_X + 0.4, 0, 0], [HUB_X - 0.4, 0, 0], circle(1.5, 14), circle(1.5, 14), [0, 0, 1])
for (const s of [-1, 1]) beam(hub, [s * (HUB_X - 0.4), 0, 0], [s * (HUB_X + 0.3), 0, 0], circle(2.9, 14), circle(2.9, 14), [0, 0, 1])

// Capsule hangers: from the outer chords out to the capsule's cradle.
for (let k = 0; k < BAYS; k++) {
  const t = k / BAYS * TAU
  if (D) for (const x of [-W_OUT, W_OUT]) beam(bracket, wheel(R_OUT + 0.3, t, x), wheel(R_CAP - 1.9, t, x * 0.9), rect(0.3, 0.5), rect(0.3, 0.5), [1, 0, 0])
  if (D) beam(bracket, wheel(R_CAP - 2.1, t, -W_OUT - 0.3), wheel(R_CAP - 2.1, t, W_OUT + 0.3), rect(0.35, 0.35), rect(0.35, 0.35), [0, 0, 1])
  else beam(bracket, wheel(R_OUT + 0.3, t, 0), wheel(R_CAP - 2.0, t, 0), rect(0.4, 1.6), rect(0.4, 1.4), [1, 0, 0])
}

// --- Capsules ------------------------------------------------------------------------
/**
 * One capsule, centred on its node: a short cylinder 7 m long along the
 * axle and 4.4 m across, rounded at the ends, tinted glass between grey end
 * frames (Rabich's capsule from below).
 */
{
  const L = 3.5, R = 2.2, N = D ? 12 : 8
  const ringAt = (x: number, r: number) => Array.from({ length: N }, (_, i) => {
    const a = (i + 0.5) / N * TAU
    return [x, r * Math.cos(a), r * Math.sin(a)] as V3
  })
  const strip = (p: Part, A: V3[], B: V3[], nA: (q: V3) => V3, nB: (q: V3) => V3) => {
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N
      tri(p, [A[i], A[j], B[j]], [nA(A[i]), nA(A[j]), nB(B[j])])
      tri(p, [A[i], B[j], B[i]], [nA(A[i]), nB(B[j]), nB(B[i])])
    }
  }
  const side = (q: V3): V3 => unit([0, q[1], q[2]])
  for (const s of [-1, 1]) {
    const outer = ringAt(s * L, R * 0.88), mid = ringAt(s * (L - 0.45), R), inner = ringAt(s * (L - 0.9), R)
    if (D) { strip(shell, outer, mid, (q) => unit([s * 0.8, q[1] / R, q[2] / R]), side); strip(shell, mid, inner, side, side) }
    else strip(shell, outer, inner, (q) => unit([s * 0.8, q[1] / R, q[2] / R]), side)
    fan(glass, outer, [s, 0, 0])
  }
  strip(glass, ringAt(-L + 0.9, R), ringAt(L - 0.9, R), side, side)
}

// --- Columns and axle (static) --------------------------------------------------
for (const s of [-1, 1]) {
  // A plain round column, a little wider at the foot.
  beam(frame, [s * LEG_X, 0, 0], [s * LEG_X, 0, H + 1.0], circle(2.2, 14), circle(1.8, 14), [1, 0, 0])
  beam(frame, [s * LEG_X, 0, H - 1.6], [s * LEG_X, 0, H + 2.4], circle(2.4, 14), circle(2.4, 14), [1, 0, 0])
}
// The axle through the hub, out to the bearing housings on the columns' heads.
beam(frame, [-LEG_X - 2.4, 0, H], [LEG_X + 2.4, 0, H], circle(1.4, 14), circle(1.4, 14), [0, 0, 1])

// --- Terminal ------------------------------------------------------------------------
// OSM's outline of the terminal (way/51761904) in the model frame: x along the
// axle (south-east +), y along the wheel's plane (north-east +).
const OUTLINE: [number, number][] = [
  [-37, -1], [-40, 7], [-41, 19], [-40, 28], [-36, 38], [-33, 44], [-27, 49], [-20, 53], [-12, 55], [-4, 54], [2, 54], [21, 59],
  [27, 59], [36, 58], [43, 54], [49, 49], [54, 43], [60, 35], [63, 26], [63, 18], [63, 11], [59, 0], [52, -13], [42, -28],
  [30, -43], [20, -54], [12, -61], [4, -64], [-4, -64], [-9, -61], [-14, -56], [-20, -48], [-24, -37], [-27, -24], [-30, -15], [-35, -6],
]
const OC: [number, number] = [9, -3] // a point well inside, the courtyard's middle
const NA = D ? 72 : 40
/** Where a ray from the middle at angle a leaves the outline. */
function rayOut(a: number): number {
  const d = [Math.cos(a), Math.sin(a)]
  let best = 0
  for (let i = 0; i < OUTLINE.length; i++) {
    const p = OUTLINE[i], q = OUTLINE[(i + 1) % OUTLINE.length]
    const ex = q[0] - p[0], ey = q[1] - p[1], wx = p[0] - OC[0], wy = p[1] - OC[1]
    const den = d[0] * ey - d[1] * ex
    if (Math.abs(den) < 1e-9) continue
    const t = (wx * ey - wy * ex) / den, u = (wx * d[1] - wy * d[0]) / den
    if (t > 0 && u >= 0 && u <= 1) best = Math.max(best, t)
  }
  return best
}
const ANG = Array.from({ length: NA }, (_, i) => (i / NA) * TAU)
const RO = ANG.map(rayOut)
// The courtyard: an ellipse round the wheel's foot (86 × 60 m), clamped so
// the ring of building stays at least 14 m deep.
const CA = 30, CB = 43
const RI = ANG.map((a, i) => {
  const e = 1 / Math.sqrt((Math.cos(a) / CA) ** 2 + (Math.sin(a) / CB) ** 2)
  return Math.min(e, RO[i] - 14)
})
const pt = (i: number, r: number, z: number): V3 => [OC[0] + r * Math.cos(ANG[i % NA]), OC[1] + r * Math.sin(ANG[i % NA]), z]

/** A tier of the ring: outer wall inset `ins` from the outline, glass with a slab band, from z0 to z1. */
function tier(ins: number, z0: number, z1: number, roofTo: number) {
  const zs = z0 + 1.8
  // The glass stands 0.6 m back from the slab edge; in the low model it is
  // flush, so the band and the glass stay one piece without the ledge.
  const GS = D ? 0.6 : 0
  for (let i = 0; i < NA; i++) {
    const j = i + 1
    const a0 = pt(i, RO[i] - ins, 0), a1 = pt(j, RO[j % NA] - ins, 0)
    const out: V3 = unit([a0[0] + a1[0] - 2 * OC[0], a0[1] + a1[1] - 2 * OC[1], 0])
    const at = (k: number, r: number, z: number) => pt(k, r, z)
    // slab edge (red-brown on the lowest tier, white above), then glass set back 0.6 m
    quadN(z0 === 0 ? fascia : wall, at(i, RO[i] - ins, z0), at(j, RO[j % NA] - ins, z0), at(j, RO[j % NA] - ins, zs), at(i, RO[i] - ins, zs), out)
    quadN(glaze, at(i, RO[i] - ins - GS, zs), at(j, RO[j % NA] - ins - GS, zs), at(j, RO[j % NA] - ins - GS, z1), at(i, RO[i] - ins - GS, z1), out)
    if (D) quadN(wall, at(i, RO[i] - ins, zs), at(j, RO[j % NA] - ins, zs), at(j, RO[j % NA] - ins - GS, zs), at(i, RO[i] - ins - GS, zs), [0, 0, 1])
    // courtyard side: glass behind a slab edge
    const ii = RI[i], jj = RI[j % NA]
    quadN(z0 === 0 ? fascia : wall, at(i, ii, z0), at(j, jj, z0), at(j, jj, zs), at(i, ii, zs), [-out[0], -out[1], 0])
    quadN(glaze, at(i, ii + GS, zs), at(j, jj + GS, zs), at(j, jj + GS, z1), at(i, ii + GS, z1), [-out[0], -out[1], 0])
    if (D) quadN(wall, at(i, ii, zs), at(j, jj, zs), at(j, jj + GS, zs), at(i, ii + GS, zs), [0, 0, 1])
    // roof of this tier: a planted terrace out to the next tier's wall (or all of it)
    quadN(garden, at(i, ii + GS, z1), at(j, jj + GS, z1), at(j, RO[j % NA] - roofTo, z1), at(i, RO[i] - roofTo, z1), [0, 0, 1])
    // parapet edge at the terrace's lip, a red-brown band
    quadN(fascia, at(i, RO[i] - ins - GS, z1), at(j, RO[j % NA] - ins - GS, z1), at(j, RO[j % NA] - ins - GS, z1 + 1.1), at(i, RO[i] - ins - GS, z1 + 1.1), out)
    if (D) quadN(fascia, at(i, RO[i] - ins - GS, z1 + 1.1), at(j, RO[j % NA] - ins - GS, z1 + 1.1), at(j, RO[j % NA] - ins - GS - 0.3, z1 + 1.1), at(i, RO[i] - ins - GS - 0.3, z1 + 1.1), [0, 0, 1])
  }
}
tier(0, 0, 5.0, 3.5)
tier(3.5, 5.0, 10.0, 7.0)
tier(7.0, 10.0, 15.0, 7.6)
/** A closed box with chosen faces (no bottom). */
function boxN(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true) {
  if (top) quadN(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
  quadN(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
  quadN(p, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0])
  quadN(p, [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [-1, 0, 0])
  quadN(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
}
// The boarding deck along the wheel's foot (Rabich from above): a white
// deck at the capsules' floor level, 3.1 m up, over a glazed hall, in a
// courtyard garden.
boxN(glaze, -8.0, 8.0, -23.5, 23.5, 0, 2.5, false)
boxN(wall, -8.5, 8.5, -24, 24, 2.5, 3.1)
// A canopy over each end of the deck, where the queue meets it.
for (const f of [-1, 1]) {
  if (D) boxN(wall, -8.5, 8.5, f > 0 ? 17 : -24, f > 0 ? 24 : -17, 6.4, 6.8)
  if (D) for (const x of [-8.0, 8.0]) for (const y of [f * 17.5, f * 23.5]) boxN(wall, x - 0.2, x + 0.2, y - 0.2, y + 0.2, 3.1, 6.4, false)
}
// Footings under the columns.
for (const s of [-1, 1]) boxN(wall, s * LEG_X - 3.2, s * LEG_X + 3.2, -3.2, 3.2, 0, 1.2)

// Cable stays from each column's head down fore and aft in the wheel's
// plane, a fan of three each way (Zairon's oblique view), aimed about 52 m
// out and ending where they meet the terminal's roofs or the courtyard.
/** The top of the terminal (or the courtyard floor) at a point. */
function terminalTop(x: number, y: number): number {
  const a = Math.atan2(y - OC[1], x - OC[0]), r = Math.hypot(x - OC[0], y - OC[1])
  const i = Math.round(((a + TAU) % TAU) / TAU * NA) % NA
  if (r < RI[i] || r > RO[i]) return 0
  return r < RO[i] - 7 ? 15 : r < RO[i] - 3.5 ? 10 : 5
}
for (const s of [-1, 1]) for (const f of [-1, 1]) for (let c = 0; c < (D ? 3 : 2); c++) {
  const head: V3 = [s * LEG_X, f * 1.2, H - 6 - c * 3.0]
  const aim: V3 = [s * (LEG_X + 1.5), f * (52 + c * 2.5), 0]
  let foot = aim
  for (let t = 0.3; t <= 1; t += 0.002) {
    const q = add(head, mul(sub(aim, head), t))
    if (q[2] <= terminalTop(q[0], q[1]) + 0.3) { foot = q; break }
  }
  beam(frame, head, foot, circle(0.28, 4), circle(0.28, 4), [1, 0, 0], false)
}

// --- Ground on the map ------------------------------------------------------
// Mapterhorn has only z12 tiles here, and they show a false bump in the
// middle of the flat reclaimed land under the terminal (the photos show the
// courtyard at street level): 8.4 m in the raw tiles, 4.1 m once the map
// fills the ground under the model's base (tools/terrain.ts check: LIFT 3
// leaves tops 1.1 m under, 4 clears them).
// As for havana-capitolio, the whole model stands LIFT m up on a plain base:
// the terminal's outline is carried down to y = 0 by a wall, and the
// courtyard gets a paved floor at LIFT. If the map gets a finer DEM here,
// LIFT should go back to 0.
for (const p of [frame, wall, glaze, fascia, garden]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
for (let i = 0; i < NA; i++) {
  const j = (i + 1) % NA
  const a0 = pt(i, RO[i], 0), a1 = pt(j, RO[j], 0)
  const out: V3 = unit([a0[0] + a1[0] - 2 * OC[0], a0[1] + a1[1] - 2 * OC[1], 0])
  quadN(fascia, a0, a1, pt(j, RO[j], LIFT), pt(i, RO[i], LIFT), out)
  tri(garden, [[OC[0], OC[1], LIFT], pt(i, RI[i], LIFT), pt(j, RI[j], LIFT)], [[0, 0, 1], [0, 0, 1], [0, 0, 1]])
}

// --- Materials --------------------------------------------------------------------
const LIT: MaterialSpec = finish('neon-flyer-white', 0xe6ebf2, 0.5)
const CABLE: MaterialSpec = finish('cable', 0xb4bcc4, 0.5)
const GLASS: MaterialSpec = { ...PALETTE.window, color: 0x55707c }
const SHELL: MaterialSpec = finish('flyer-white', 0xeeeeea, 0.6)
const FASCIA: MaterialSpec = finish('flyer-terracotta', 0x9a5a43)
const GARDEN: MaterialSpec = finish('roof-garden', 0x8b9f7c)

// --- Motion -----------------------------------------------------------------------
const LOOP = 90
const KEYS = 48
const times = Array.from({ length: KEYS + 1 }, (_, i) => (i / KEYS) * LOOP)
const turned = times.map((_, i) => (i / KEYS) * TAU)
const AXLE: V3 = [1, 0, 0]
const wheelTurn: Quat[] = turned.map((a) => axisAngle(AXLE, a))
const level: Quat[] = turned.map((a) => axisAngle(AXLE, -a))

const nodes: NodeSpec[] = [{
  name: 'wheel',
  translation: [0, 0, H + LIFT],
  parts: [{ part: lit, material: LIT }, { part: cables, material: CABLE }, { part: hub, material: LIT }, { part: bracket, material: SHELL }],
}]
const channels: ChannelSpec[] = [{ node: 0, path: 'rotation', values: wheelTurn }]
const capsule = [{ part: glass, material: GLASS }, { part: shell, material: SHELL }]
for (let k = 0; k < BAYS; k++) {
  const t = -Math.PI / 2 + k / BAYS * TAU // capsule 1 at the bottom, at the platform
  nodes.push({ name: `capsule-${k + 1}`, parent: 0, translation: wheel(R_CAP, t, 0), parts: capsule })
  channels.push({ node: nodes.length - 1, path: 'rotation', values: level })
}

const parts = [
  { part: frame, material: LIT }, { part: wall, material: SHELL }, { part: glaze, material: GLASS },
  { part: fascia, material: FASCIA }, { part: garden, material: GARDEN },
]
return { parts, nodes, channels, times }
}

async function write(D: boolean) {
const { parts, nodes, channels, times } = build(D)
const drawn = new Map<string, number>()
for (const { part, material } of [...parts, ...nodes.flatMap((n) => n.parts)])
  drawn.set(material.name, (drawn.get(material.name) ?? 0) + part.triangles)
let triangles = 0
for (const n of nodes) for (const { part } of n.parts) triangles += part.triangles
for (const { part } of parts) triangles += part.triangles
console.log([...drawn].map(([name, n]) => `${name}: ${n}`).join(', '))
const mats = new Set([...parts, ...nodes.flatMap((n) => n.parts)].map((p) => p.material.name))
if (mats.size > 6) throw new Error(`too many materials: ${[...mats].join(', ')}`)
if (triangles > (D ? 40000 : 6500)) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Singapore Flyer', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres, origin at ground', height: 165, bearing: 52,
}, { nodes, animation: { name: 'turn', times, channels } })
if (glb.length > (D ? 1536 : 250) * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
const file = D ? 'singapore-flyer.detail.glb' : 'singapore-flyer.glb'
await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
}
await write(false)
await write(true)
