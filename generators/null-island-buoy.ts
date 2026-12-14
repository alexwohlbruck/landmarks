/**
 * Null Island buoy: PIRATA station 13010 "Soul", 0°N 0°E. Procedural, CC0-1.0.
 * bun generators/null-island-buoy.ts
 *
 * Map frame: x east, y north, z up, metres. The model's y = 0 is the bottom
 * of the hull; the catalog's `elevation: -0.4` sinks it to its waterline, so
 * the sea (z = 0 on the map, where there is no terrain) cuts the hull where
 * it floats. Everything is one glTF node pivoting at the waterline centre,
 * so it rocks and heaves like a buoy in a swell.
 *
 * An ATLAS (Autonomous Temperature Line Acquisition System) surface buoy, as
 * NOAA PMEL moored across the PIRATA array: a foam-filled toroid hull
 * painted in alternating orange-red and white quarters, carrying a three-
 * legged aluminium tower with a ring at the top, a white electronics tube up
 * the middle, and the wind, rain, humidity and radiation sensors around a
 * short mast. Station 13010 was moored at 0°N 0°E from 1997 (lost and
 * replaced in 1998) and moved to 0°N 3°W in March 2021 because of piracy in
 * the Gulf of Guinea (Wikipedia, "Null Island"). It is placed here at 0°, 0°,
 * where it made Null Island's name.
 *
 * Identity features, and the photo each comes from:
 * 1. The squat toroid hull in orange-red and white quarters, white centred
 *    between red ends when seen side on (NDBC photo of 13010; Ka'imimoana
 *    photo; US Navy photo; Ifremer photo 00651-76357).
 * 2. The tapering three-legged aluminium tower with its rungs and shelves
 *    (US Navy photo; NOAA Wea03361).
 * 3. The ring round the top of the tower (US Navy photo; NOAA Wea03361;
 *    Ifremer 00651-76320, where the ring shows end on as a circle).
 * 4. The white electronics tube and the mast above it with the propeller
 *    wind vane at the top (US Navy photo; NDBC photo of 13010).
 * 5. The white fender float hung on one leg (US Navy photo; NOAA Wea03361;
 *    Ka'imimoana photo).
 *
 * Sources (all evidence: public domain or CC BY):
 * - "Null-island-buoy.jpg", NOAA National Data Buoy Center, public domain.
 *   Station 13010 itself, at sea, side on. Low resolution.
 *   https://commons.wikimedia.org/wiki/File:Null-island-buoy.jpg
 * - "US Navy 080125-N-0193M-457 … repair a Pirata bouy …", U.S. Navy,
 *   public domain. A PIRATA ATLAS buoy at sea, close, nearly side on; the
 *   main source for the tower's proportions.
 *   https://commons.wikimedia.org/wiki/File:US_Navy_080125-N-0193M-457_Mineman_2nd_Class_Matthew_Rishovd,_left,_works_with_Mineman_2nd_Class_Kody_Egelhoff_repair_a_Pirata_bouy_for_the_National_Oceanic_and_Atmospheric_Administration._Repairing_bouys_is_part_of_the_Africa.jpg
 * - "NOAAS Ka'imimoana (R 333) servicing Atlas buoy", NOAA, public domain.
 *   An ATLAS buoy at sea with two people on it, for scale.
 *   https://commons.wikimedia.org/wiki/File:NOAAS_Ka_imimoana_(R_333)_servicing_Atlas_buoy.jpg
 * - "Wea03361 - Flickr - NOAA Photo Library", Paula Campbell, NOAA, public
 *   domain. A TAO ATLAS tower on deck, close: three legs, rungs, shelves,
 *   ring, electronics tube, navigation light.
 *   https://commons.wikimedia.org/wiki/File:Wea03361_-_Flickr_-_NOAA_Photo_Library.jpg
 * - "Déploiement de bouées PIRATA et d'un profileur Deep Arvor (Ifremer
 *   00651-76320)", Bernard Bourlès, CC BY 4.0. A PIRATA hull and tower on
 *   deck, tipped over: hull section and the ring end on.
 *   https://commons.wikimedia.org/wiki/File:D%C3%A9ploiement_de_bou%C3%A9es_PIRATA_et_d%27un_profileur_Deep_Arvor_(Ifremer_00651-76320).jpg
 * - "Déploiement de bouées PIRATA et d'un profileur Argo APEX (Ifremer
 *   00651-76357)", Jacques Grelet, CC BY 4.0. A PIRATA hull on its side:
 *   the hole and the four alternating quarters.
 *   https://commons.wikimedia.org/wiki/File:D%C3%A9ploiement_de_bou%C3%A9es_PIRATA_et_d%27un_profileur_Argo_APEX_(Ifremer_00651-76357).jpg
 * - Wikipedia, "Null Island": an ATLAS buoy, 3.8 m high; history above.
 *
 * Numbers:
 * - Height 3.8 m above the water to the top of the wind vane: published
 *   (Wikipedia).
 * - Hull 2.3 m across: the ATLAS hull's usual published diameter (NOAA PMEL's
 *   ATLAS description; recalled, the page could not be fetched to re-check).
 *   It agrees with the people standing on it in the Navy and Ka'imimoana
 *   photos.
 * - Everything else is measured off the US Navy photo, scaled by the hull's
 *   2.3 m: freeboard about 0.6 m; hull 1.0 m thick, so a draft of about
 *   0.4 m (estimated: no photo shows the waterline on a hull out of the
 *   water); the hole about 0.75 m across (Ifremer 00651-76357); the legs'
 *   feet 1.36 m apart on the near face, closing to 0.66 m at the top; rungs
 *   0.2 and 0.73 m above the hull, shelves at 1.53 and 2.1 m, the ring 1.1 m
 *   across at 2.2 m; the electronics tube's top about 2.65 m and the vane
 *   3.35 m above the hull.
 * - Colours from the photos: the hull's orange-red and its white, and the
 *   tower's bare aluminium, pulled to the palette's lightness.
 *
 * Simplified or left out: the "ATLAS" lettering on the white quarters (too
 * small to read on a map), the stainless bridle and mooring line under the
 * hull (under water), the cables, the antennas and the small sensor
 * brackets. Thin members are drawn a little thicker than they are (legs
 * 0.11 m against about 0.08 m), so they hold together at map distance.
 * Which way the quarters face is a guess: no source gives the buoy's heading,
 * and a moored buoy swings with the current anyway.
 *
 * It moves (experimental; see "Animation" in STYLE.md): one 12 s loop of
 * heave (±0.14 m), roll and pitch (up to about 8°) and a slow swing of a few
 * degrees about the mooring, summed from swells of 2.4 to 12 s. Real
 * equatorial swell is a little slower; this is livelier so it reads on a
 * map. Frame 0 is the static model.
 *
 * Night: the amber navigation light on the ring is a `lamp`. Nothing else
 * on the buoy is lit.
 */
import { Part, axisAngle, cross, sub, writeGlb, type ChannelSpec, type MaterialSpec, type NodeSpec, type Quat, type V3 } from './mesh'

const TAU = Math.PI * 2
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

// --- Dimensions (pivot frame: origin at the waterline, on the axis) ----------
const DRAFT = 0.4             // hull bottom below the waterline
const HULL_TOP = 0.6          // freeboard
const R_OUT = 1.15            // 2.3 m across
const R_HOLE = 0.38           // the hole, about 0.75 m across
const DECK = HULL_TOP - 0.04  // where the tower's feet stand on the hull's crown
const FOOT_R = 0.8            // legs' feet: 1.36 m apart on a face
const TOP_R = 0.38            // legs' tops: 0.66 m apart on a face
const LEG_TOP = DECK + 2.12   // top shelf, 2.1 m above the hull
const RING_Z = DECK + 2.22    // the ring, 1.1 m across
const RING_R = 0.56
const VANE_Z = 3.8            // published height above the water

// --- Materials ---------------------------------------------------------------
const RED: MaterialSpec = { name: 'hull-orange-red', color: 0xd8573c, roughness: 0.6 }
const WHITE: MaterialSpec = { name: 'hull-white', color: 0xf1ede4, roughness: 0.6 }
const ALUMINIUM: MaterialSpec = { name: 'aluminium', color: 0xb8bdc1, roughness: 0.5 }
const INSTRUMENT: MaterialSpec = { name: 'instrument-white', color: 0xe9eaea, roughness: 0.5 }
const LAMP: MaterialSpec = { name: 'lamp', color: 0xe3a640, roughness: 0.4 }

const red = new Part(), white = new Part(), alu = new Part(), inst = new Part(), lamp = new Part()

/** A triangle whose winding follows its normals. */
function tri(p: Part, v: V3[], n: V3[]) {
  const face = cross(sub(v[1], v[0]), sub(v[2], v[0]))
  if (dot(face, add(add(n[0], n[1]), n[2])) >= 0) p.tri(v[0], v[1], v[2], undefined, undefined, undefined, n)
  else p.tri(v[0], v[2], v[1], undefined, undefined, undefined, [n[0], n[2], n[1]])
}

/** A round bar from a to b, smooth-shaded, with flat end caps. */
function bar(p: Part, a: V3, b: V3, r: number, n = 8, caps = true, r1 = r) {
  const T = unit(sub(b, a))
  let N = cross(T, [0, 0, 1])
  if (Math.hypot(...N) < 1e-6) N = cross(T, [1, 0, 0])
  N = unit(N)
  const B = unit(cross(T, N))
  const ring = (c: V3, rr: number) => Array.from({ length: n }, (_, i) => {
    const t = (i / n) * TAU
    const d = add(mul(N, Math.cos(t)), mul(B, Math.sin(t)))
    return { p: add(c, mul(d, rr)), n: d }
  })
  const ra = ring(a, r), rb = ring(b, r1)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    tri(p, [ra[i].p, ra[j].p, rb[j].p], [ra[i].n, ra[j].n, rb[j].n])
    tri(p, [ra[i].p, rb[j].p, rb[i].p], [ra[i].n, rb[j].n, rb[i].n])
  }
  if (!caps) return
  const back = mul(T, -1)
  for (let i = 1; i < n - 1; i++) {
    tri(p, [ra[0].p, ra[i].p, ra[i + 1].p], [back, back, back])
    tri(p, [rb[0].p, rb[i].p, rb[i + 1].p], [T, T, T])
  }
}

/** A vertical cylinder on the axis or beside it. */
const post = (p: Part, x: number, y: number, z0: number, z1: number, r: number, n = 12) =>
  bar(p, [x, y, z0], [x, y, z1], r, n)

// --- 1. The hull: a toroid of rounded section, in four quarters ---------------
// Section: a superellipse in (radius, height), its centre half way between the
// hole and the rim, so the sides are near vertical and the crown flattish.
{
  const rc = (R_OUT + R_HOLE) / 2, a = (R_OUT - R_HOLE) / 2
  const zc = (HULL_TOP - DRAFT) / 2, b = (HULL_TOP + DRAFT) / 2
  const E = 2.3
  const S = 20, AROUND = 40 // section points; segments around (10 per quarter)
  const section = Array.from({ length: S }, (_, k) => {
    const t = (k / S) * TAU
    const c = Math.cos(t), s = Math.sin(t)
    const u = Math.sign(c) * Math.abs(c) ** (2 / E), v = Math.sign(s) * Math.abs(s) ** (2 / E)
    // Normal from the gradient of |x/a|^E + |z/b|^E.
    const gx = Math.sign(u) * Math.abs(u) ** (E - 1) / a, gz = Math.sign(v) * Math.abs(v) ** (E - 1) / b
    const l = Math.hypot(gx, gz) || 1
    return { r: rc + a * u, z: zc + b * v, nr: gx / l, nz: gz / l }
  })
  const at = (k: number, t: number) => {
    const q = section[k % S]
    return { p: [q.r * Math.cos(t), q.r * Math.sin(t), q.z] as V3, n: [q.nr * Math.cos(t), q.nr * Math.sin(t), q.nz] as V3 }
  }
  for (let i = 0; i < AROUND; i++) {
    const t0 = (i / AROUND) * TAU, t1 = ((i + 1) / AROUND) * TAU
    // Quarters centred on the compass points: red east and west, white north
    // and south, so either broad side shows white between red ends.
    const quarter = Math.floor((((t0 + t1) / 2 + TAU / 8) % TAU) / (TAU / 4))
    const part = quarter % 2 ? white : red
    for (let k = 0; k < S; k++) {
      const p00 = at(k, t0), p01 = at(k + 1, t0), p10 = at(k, t1), p11 = at(k + 1, t1)
      tri(part, [p00.p, p10.p, p11.p], [p00.n, p10.n, p11.n])
      tri(part, [p00.p, p11.p, p01.p], [p00.n, p11.n, p01.n])
    }
  }
  // The deck plate across the hole, where the tower's centre post stands.
  post(alu, 0, 0, HULL_TOP - 0.16, HULL_TOP - 0.1, R_HOLE + 0.08, 16)
}

// --- 2. The tower: three legs, rungs, shelves --------------------------------
// One leg points south (toward the usual viewer), two north-east and north-west.
const LEGS = [-90, 30, 150].map((d) => (d * Math.PI) / 180)
const legAt = (t: number, z: number): V3 => {
  const f = (z - DECK) / (LEG_TOP - DECK)
  const r = FOOT_R + (TOP_R - FOOT_R) * f
  return [r * Math.cos(t), r * Math.sin(t), z]
}
for (const t of LEGS) {
  bar(alu, legAt(t, DECK - 0.02), legAt(t, LEG_TOP), 0.055, 8)
  // The gusset foot bolted to the hull's crown.
  bar(alu, legAt(t, DECK - 0.03), legAt(t, DECK + 0.16), 0.11, 6, true, 0.07)
}
// Rungs on every face at 0.2 and 0.73 m above the hull, shelves at 1.53 and
// 2.1 m: a triangle of bars, the shelves with a plate.
for (const z of [DECK + 0.2, DECK + 0.73, DECK + 1.53, LEG_TOP - 0.02]) {
  for (let i = 0; i < 3; i++) bar(alu, legAt(LEGS[i], z), legAt(LEGS[(i + 1) % 3], z), 0.032, 6, false)
}
for (const z of [DECK + 1.53, LEG_TOP - 0.02]) {
  const pts = LEGS.map((t) => legAt(t, z + 0.03))
  const n: V3 = [0, 0, 1], d: V3 = [0, 0, -1]
  tri(alu, pts, [n, n, n])
  tri(alu, pts.map((p) => [p[0], p[1], p[2] - 0.03] as V3), [d, d, d])
}

// --- 3. The ring round the top, on a stay from each leg's top ----------------
{
  const N = 24
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU, b = ((i + 1) / N) * TAU
    bar(alu, [RING_R * Math.cos(a), RING_R * Math.sin(a), RING_Z], [RING_R * Math.cos(b), RING_R * Math.sin(b), RING_Z], 0.04, 6, false)
  }
  for (const t of LEGS) {
    bar(alu, legAt(t, LEG_TOP - 0.25), [RING_R * Math.cos(t), RING_R * Math.sin(t), RING_Z], 0.03, 6, false)
    bar(alu, legAt(t, LEG_TOP), [RING_R * Math.cos(t), RING_R * Math.sin(t), RING_Z], 0.03, 6, false)
  }
}

// --- 4. Electronics tube, mast and sensors -----------------------------------
post(inst, 0, 0, HULL_TOP - 0.12, DECK + 2.0, 0.085, 12)      // the tube from the deck
post(inst, 0, 0, DECK + 2.0, DECK + 2.62, 0.13, 12)            // the wider top module
post(inst, 0, 0, DECK + 2.62, DECK + 2.67, 0.17, 12)           // the radiation sensor's disc
post(alu, 0, 0, DECK + 2.67, VANE_Z - 0.06, 0.035, 8)          // the mast
// The propeller vane: a boom across the mast's top, the fin on its tail and
// the propeller as a disc at its nose, facing west into the trade wind.
{
  const z = VANE_Z - 0.06
  bar(inst, [-0.2, 0, z], [0.34, 0, z], 0.03, 6)
  // The fin: a thin upright plate.
  const f0 = 0.2, f1 = 0.36
  bar(inst, [f0, 0, z + 0.03], [f1, 0, z + 0.03], 0.012, 4, true)
  for (const s of [1, -1]) {
    const n: V3 = [0, s, 0]
    tri(inst, [[f0, s * 0.012, z - 0.05], [f1, s * 0.012, z - 0.06], [f1, s * 0.012, z + 0.06]], [n, n, n])
    tri(inst, [[f0, s * 0.012, z - 0.05], [f1, s * 0.012, z + 0.06], [f0, s * 0.012, z + 0.06]], [n, n, n])
  }
  bar(alu, [-0.24, 0, z], [-0.2, 0, z], 0.12, 10, true)       // propeller disc
}
// Rain gauge: the tall white cylinder standing beside the module.
post(inst, 0.26, 0.14, DECK + 2.0, DECK + 2.72, 0.065, 10)
// Humidity and air-temperature sensor: the stacked plate shield on the south leg.
{
  const [x, y] = legAt(LEGS[0], DECK + 1.75)
  post(inst, x * 0.75, y * 0.75 - 0.05, DECK + 1.62, DECK + 1.84, 0.065, 10)
}

// --- 5. The fender float hung on the east leg, and the navigation light ------
{
  const t = LEGS[1]
  const a = legAt(t, DECK + 0.95), b = legAt(t, DECK + 1.58)
  const out: V3 = [Math.cos(t) * 0.14, Math.sin(t) * 0.14, 0]
  bar(inst, add(a, out), add(b, out), 0.1, 12)
  bar(inst, add(add(a, out), [0, 0, -0.04]), add(a, out), 0.07, 12, true)
  bar(inst, add(b, out), add(add(b, out), [0, 0, 0.04]), 0.07, 12, true)
}
{
  const t = LEGS[2] + 0.5
  const x = RING_R * Math.cos(t), y = RING_R * Math.sin(t)
  post(alu, x, y, RING_Z, RING_Z + 0.05, 0.06, 10)
  post(lamp, x, y, RING_Z + 0.05, RING_Z + 0.16, 0.055, 10)
}

// --- Motion ------------------------------------------------------------------
/**
 * One 12 s loop. Every term is a sine of a period dividing 12 s, so the loop
 * is seamless, and each is zero at t = 0, so frame 0 is the static model.
 */
const LOOP = 12
const STEP = 0.2
const times = Array.from({ length: Math.round(LOOP / STEP) + 1 }, (_, i) => i * STEP)
const wave = (t: number, period: number, phase = 0) => Math.sin((TAU * t) / period + phase) - Math.sin(phase)
const DEG = Math.PI / 180
const qmul = (a: Quat, b: Quat): Quat => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
]
const PIVOT: V3 = [0, 0, DRAFT]
const heave = times.map((t) => 0.1 * wave(t, 4) + 0.04 * wave(t, 3, 1))
const translation: V3[] = times.map((t, i) => [
  PIVOT[0] + 0.04 * wave(t, 6, 0.5),
  PIVOT[1] + 0.03 * wave(t, 4, 2),
  PIVOT[2] + heave[i],
])
const rotation: Quat[] = times.map((t) => {
  // The buoy tilts with the slope of the swell: a quarter period ahead of the heave.
  const roll = (5.5 * wave(t, 4, Math.PI / 2) + 2 * wave(t, 2.4, 0.7)) * DEG   // about north
  const pitch = (4.5 * wave(t, 6, Math.PI / 2) + 1.5 * wave(t, 3, 2.2)) * DEG  // about east
  const swing = 4 * wave(t, 12) * DEG                                          // about the mooring
  return qmul(axisAngle([0, 0, 1], swing), qmul(axisAngle([0, 1, 0], roll), axisAngle([1, 0, 0], pitch)))
})
// The last keyframe equals the first, so the loop is seamless.
for (const v of [translation[0], translation.at(-1)!, rotation[0], rotation.at(-1)!]) {
  if (v.some((x, k) => Math.abs(x - (v.length === 4 ? [0, 0, 0, 1] : PIVOT)[k]) > 1e-9)) throw new Error('loop does not start and end at rest')
}

const nodes: NodeSpec[] = [{
  name: 'buoy',
  translation: PIVOT,
  parts: [
    { part: red, material: RED },
    { part: white, material: WHITE },
    { part: alu, material: ALUMINIUM },
    { part: inst, material: INSTRUMENT },
    { part: lamp, material: LAMP },
  ],
}]
const channels: ChannelSpec[] = [
  { node: 0, path: 'translation', values: translation },
  { node: 0, path: 'rotation', values: rotation },
]

const triangles = nodes[0].parts.reduce((n, { part }) => n + part.triangles, 0)
console.log(nodes[0].parts.map(({ part, material }) => `${material.name}: ${part.triangles}`).join('\n'))
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Null Island buoy', [], {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres, origin at the hull bottom', height: DRAFT + VANE_Z, bearing: 0,
}, { nodes, animation: { name: 'bob', times, channels } })
await Bun.write(new URL('../models/null-island-buoy.glb', import.meta.url), glb)
console.log(`null-island-buoy.glb: ${triangles} triangles, ${glb.length} bytes, ${LOOP} s loop`)
