/**
 * Arch of Freedom of the Ukrainian People, Kyiv (1978-82, People's Friendship Arch until 2022) - procedural, CC0-1.0,
 * no textures.   bun generators/kyiv-arch-of-freedom.ts   (FAST=1 skips the search for open backs)
 *
 * The bare titanium arch alone: a semicircle on short straight legs. Each front steps back in five flat bands from the rim to
 * the narrow soffit; the back of the arch is a shallow valley between two bevelled rims; the skin is flat panels with
 * seams between them. On the south-west front the black "Crack of Friendship" sticker of 2018 is still there.
 * Writes the low model and models/kyiv-arch-of-freedom.detail.glb (seams as grooves, slots in the soffit).
 *
 * Frame: x along the arch (to the south-east foot, compass 130.3), y to the river side (north-east), z up, metres. Bearing 40.3,
 * anchor 30.5298903, 50.4544744 (middle of the OSM outline). z = 0 is the lowest ground under the arch, at the north-west
 * foot on the square; the south-east foot stands in a grass bank, so its leg runs on down inside the bank to z = 0.
 *
 * SOURCES
 * - OSM (ODbL) way/23692782: outline 65.0 x 6.4 m = the arch's span over the rims and its depth. Its tags height=1 and
 *   roof:height=25 are wrong.
 * - Published: 35 m high, titanium (uk.wikipedia.org "Арка Свободи українського народу", en.wikipedia.org "Arch of Freedom
 *   of the Ukrainian People"). The English page's "about 50 m in diameter" fits only the clear opening (51.6 m here).
 * - State: bronze workers removed 26 April 2022, granite group of the Pereiaslav Council 30 April 2024 (same pages; lb.ua,
 *   pravda.com.ua of 30 April 2024); the city said in April 2024 that the arch stays. The photo of 16 November 2025 shows
 *   the arch whole, the crack on it, and no sculpture.
 * - Photos (Wikimedia Commons, all licensed):
 *   Arch of Freedom of the Ukrainian people 2025 (Venzz, CC BY-SA 4.0): south-west front, crack, state of Nov 2025
 *   Арка Свободи українського народу 2020 03 (Володимир Сороколат, CC BY-SA 4.0): north-east front, camera fit
 *   Kyiv - Arch of Freedom of the Ukrainian People - 20140830151938 (Ccangul, CC BY-SA 4.0): back, bevels, panels, soffit
 *   Арка Свободи українського народу 1 (ViktoriaLi, CC BY-SA 4.0): back from the bank, valley, colour
 *   Арка дружбы народов, Киев, Украина (SAKRI, CC BY-SA 4.0): south-west front in sunlight
 *   Anastasiia Parkhimovych Photo 25 (Anastasiia Parkhimovych, CC BY-SA 4.0): south-west front, June 2022
 *   Anastasiia Parkhimovych photography; photo blackout2 (same author, CC BY-SA 4.0): warm light at night, October 2022
 *   Night view to UA-RU friendship monument, 2009 (Ivars Indāns, CC BY-SA 3.0): the former rainbow tubes
 *
 * MEASURED by a camera fit to 44 points of the 2020 photo (mean error 1.5 px of 1280): true semicircle (height/width 1.008);
 *   steps of 0.88 m at the crown, 1.5 times that at the feet; each step sets back 0.58 m; the south-east bank stands about
 *   2 m above the square. Scale from OSM.
 *   In the corner of each step runs a dark slot, seen in the zoomed photos with remains of the light tubes; the steps and slots
 *   are soiled almost black in every photo, hence their own dark finish.
 * ESTIMATED from photos: slot 0.34 m wide and 0.25 m deep, bevel 0.9 m wide, valley 0.9 m deep, 44 panels round the arch, which panels are darker, crack
 *   outline (traced, about 1 m wide, 11 degrees from the crown), soffit slots. Straight legs of 2.5 m follow from the published
 *   35 m; the fit alone would give about 1 m (33.5 m in all).
 * NIGHT: the newest night photos (2022) show warm light on the stepped fronts: `_FLOODLIGHT`. The rainbow tubes of 2009 are
 *   not drawn, no later open photo shows them.
 * ARCHITECTS as named by both Wikipedia pages: Ihor Ivanov, Serhii Myrhorodskyi, Kostiantyn Sydorov. Not in the credits: the
 *   one page about a person that the article links (Ivanov) does not list the arch.
 * LEFT OUT: the plain board-like box that stood on the round stage in 2025 (nature unknown, looks temporary), stage and steps,
 *   granite retaining wall and sign at the south-east foot, graffiti on the feet.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'

const CREST = 32.5, LEG = 2.5, HALF = 3.2, R = CREST - 0.4 // R: the fronts' outer edge
const S0 = 1.0, S = 0.88, GROW = 0.48, BACK = 0.58, SLOT = 0.25, SEGS = 44
type P2 = [number, number] // y, distance inward from R

/** The closed section at an angle: counter-clockwise seen from the end, from the valley over the +y front to the soffit and back. */
function section(grow: number): P2[] {
  const half: P2[] = [[HALF - 0.9, R - CREST], [HALF, 0]]
  for (let k = 0; k < 5; k++) { const t = (S0 + S * k) * grow; half.push([HALF - BACK * k, t]); if (k < 4) { const y = HALF - BACK * (k + 1); half.push([y - SLOT, t], [y - SLOT, t + 0.34], [y, t + 0.34]) } }
  return [[0, R - CREST + 0.9], ...half, ...half.map(([y, t]) => [-y, t] as P2).reverse()]
}
/** The section moved inward by d, corners mitred. */
function inset(q: P2[], d: number): P2[] {
  const n = q.length, nor = q.map((a, i) => { const b = q[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] })
  return q.map((p, i) => { const a = nor[(i + n - 1) % n], b = nor[i], k = d / (1 + a[0] * b[0] + a[1] * b[1]); return [p[0] + (a[0] + b[0]) * k, p[1] + (a[1] + b[1]) * k] })
}
/** A place on the arch: s runs from 0 (foot, north-west) over the legs and the half circle; th is the angle, or the leg's height. */
type St = { th: number; z: number }
const at = (s: St, [y, t]: P2): V3 => [-(R - t) * Math.cos(s.th), y, s.z + (R - t) * Math.sin(s.th)]
const growAt = (th: number) => 1 + GROW * (1 - Math.sin(th))

function build(fine: boolean) {
  const light = new Part(), mid = new Part(), step = new Part(), foot = new Part(), seam = new Part(), black = new Part()
  const st: St[] = [{ th: 0, z: 0 }]
  for (let i = 0; i <= SEGS; i++) st.push({ th: (Math.PI * i) / SEGS, z: LEG })
  st.push({ th: Math.PI, z: 0 })
  const ring = (s: St, d = 0) => { const q = section(growAt(s.th)); return (d ? inset(q, d) : q).map(p => at(s, p)) }
  /** s moved a little along the arch, for the seams. */
  const shift = (i: number, d: number): St => {
    const s = st[i], up = d > 0 ? i < 1 : i <= 1, down = d > 0 ? i >= st.length - 2 : i > st.length - 2
    return up ? { th: 0, z: s.z + d } : down ? { th: Math.PI, z: s.z - d } : { th: s.th + d / R, z: LEG }
  }
  const between = (A: V3[], B: V3[], pick: (k: number) => Part) => A.forEach((a, k) => { const j = (k + 1) % A.length; pick(k).quad(a, B[k], B[j], A[j]) })
  const G = 0.045, n = section(1).length, h = (n - 1) / 2
  /** Which side of the section an edge is: the back's skin, a step with its dark slot, or a band. */
  const kind = (k: number) => { const j = Math.min(k, n - 1 - k); return j < 2 ? 'skin' : j === h || (j - 2) % 4 === 0 ? 'band' : 'step' }
  for (let i = 0; i + 1 < st.length; i++) {
    const a = fine && i > 0 && i <= SEGS ? shift(i, G) : st[i], b = fine && i < SEGS ? shift(i + 1, -G) : st[i + 1]
    const top = Math.max(at(st[i], [0, 0])[2], at(st[i + 1], [0, 0])[2]), dark = top < (i < 20 ? 5 : 8.5)
    between(ring(a), ring(b), k => kind(k) === 'step' ? step : dark && kind(k) === 'skin' ? foot : kind(k) === 'skin' && (i * 7 + k * 5 + ((i * k) % 3)) % 5 < 2 ? mid : light)
    if (fine && i > 0 && i <= SEGS) { // the groove at the start of this panel; none at the south-east springing, which is inside the bank
      const p = ring(shift(i, -G)), q = ring(a), p1 = ring(shift(i, -G), 0.07), q1 = ring(a, 0.07)
      between(p, p1, () => seam); between(p1, q1, () => seam); between(q1, q, () => seam)
    }
  }
  // ends, flat on z = 0: each step is a rectangle under the arch
  for (const s of [st[0], st[st.length - 1]]) {
    const q = section(growAt(s.th)), tri = (a: P2, b: P2, c: P2) => { const [A, B, C] = [a, b, c].map(p => at(s, p)); if (cross(sub(B, A), sub(C, A))[2] < 0) foot.tri(A, B, C); else foot.tri(A, C, B) }
    const m = n - 1, M = (k: number) => q[1 + m - 1 - k], H = (k: number) => q[1 + k] // matching points of both halves
    for (const [u, v] of [[H(0), H(1)], [H(1), H(2)], [H(2), M(2)], [M(2), M(1)], [M(1), M(0)]]) tri(q[0], u, v) // round the valley
    for (let k = 2; k < m / 2 - 1; k++) { if (Math.abs(H(k)[1] - H(k + 1)[1]) < 1e-6) continue; tri(H(k), H(k + 1), M(k + 1)); tri(H(k), M(k + 1), M(k)) }
  }
  crack(black)
  if (fine) for (const deg of [62, 90, 118]) for (const dy of [-0.42, 0.42]) for (const ds of [-0.3, 0.3]) { // openings in the soffit, as dark covers
    const th = (deg * Math.PI) / 180, t = (S0 + S * 4) * growAt(th), c = (y: number, s: number, d: number) => at({ th: th + s / 27, z: LEG }, [y, t + d])
    const q = (d: number) => [c(dy - 0.27, ds - 0.14, d), c(dy + 0.27, ds - 0.14, d), c(dy + 0.27, ds + 0.14, d), c(dy - 0.27, ds + 0.14, d)]
    prism(black, q(-0.1), q(0.07))
  }
  return { light, mid, step, foot, seam, black }
}

/** A closed block between two matching quads. */
function prism(p: Part, a: V3[], b: V3[]) {
  const c = [0, 1, 2].map(k => [...a, ...b].reduce((s, v) => s + v[k], 0) / 8) as V3
  const f = (q: V3[]) => { const n = cross(sub(q[1], q[0]), sub(q[2], q[0])), o = sub(q[0], c); if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] > 0) p.quad(q[0], q[1], q[2], q[3]); else p.quad(q[3], q[2], q[1], q[0]) }
  f(a); f(b); a.forEach((_, i) => { const j = (i + 1) % 4; f([a[i], a[j], b[j], b[i]]) })
}

/** The sticker on the south-west front: per band its left and right edge, top and bottom, in metres from the crown (traced). */
const CRACK: [number, number, number, number][] = [[6.6, 7.6, 6.3, 7.1], [6.2, 7, 5.8, 6.5], [5, 6.4, 5.2, 6], [5.3, 6.4, 5.6, 6.2], [5.4, 6.1, 5.25, 5.45]]
function crack(p: Part) {
  const pt = (x: number, t: number, y: number, g: number): V3 => { const r = R - t * g; return [x, y, LEG + Math.sqrt(r * r - x * x)] }
  const g = growAt(Math.PI / 2 + 0.2)
  CRACK.forEach(([a0, b0, a1, b1], k) => {
    const y = -(HALF - BACK * k), t0 = k ? S0 + S * (k - 1) : 0.02, t1 = S0 + S * k
    const q = (yy: number) => [pt(a0, t0 - (k ? 0.05 : 0), yy, g), pt(b0, t0 - (k ? 0.05 : 0), yy, g), pt(b1, t1 + 0.07, yy, g), pt(a1, t1 + 0.07, yy, g)]
    prism(p, q(y - 0.07), q(y + 0.1))
    if (k === 4) return
    const [a2, b2] = CRACK[k + 1], e = (t: number) => [pt(a1, t, y - 0.06, g), pt(b1, t, y - 0.06, g), pt(b2, t, y + BACK, g), pt(a2, t, y + BACK, g)]
    prism(p, e(t1 - 0.1), e(t1 + 0.08)) // the same sticker on the step's underside
  })
}

// Night: warm light in the steps of the fronts, the rim and the back nearly dark.
const lit = (p: V3, n: V3) => {
  const r = Math.hypot(p[0], Math.max(0, p[2] - LEG)), front = Math.abs(n[1]) > 0.8, g = growAt(Math.atan2(Math.max(0, p[2] - LEG), Math.abs(p[0])))
  if (r > R + 0.05) return 0.06
  return front ? (Math.abs(p[1]) > HALF - 0.2 ? 0.45 : 1) : r < R - 4.2 * g ? 0.45 : 0.6
}
const mat = (name: string, color: number, rough: number): MaterialSpec => ({ ...finish(name, color, rough, 1), floodlight: lit })
const TITANIUM = mat('titanium', 0xd3d2ce, 0.72), MID = mat('titanium-2', 0xc3c3bf, 0.7), FOOT = mat('titanium-foot', 0xa3a39f, 0.7)
const STEP = { ...finish('step-shade', 0x6c7073, 0.8), floodlight: lit }, SEAM = finish('seam', 0x8d9193, 0.8), BLACK = finish('crack', 0x4a4f57, 0.85)

if (import.meta.main) for (const [file, fine, maxTris, maxBytes] of [['kyiv-arch-of-freedom.glb', false, 5000, 240 * 1024], ['kyiv-arch-of-freedom.detail.glb', true, 38000, 1400 * 1024]] as const) {
  const m = build(fine)
  const list = [{ part: m.light, material: TITANIUM }, { part: m.mid, material: MID }, { part: m.step, material: STEP }, { part: m.foot, material: FOOT }, { part: m.seam, material: SEAM }, { part: m.black, material: BLACK }].filter(l => l.part.triangles)
  const count = () => list.reduce((s, l) => s + l.part.triangles, 0), glb = () => writeGlb('Arch of Freedom of the Ukrainian People', list, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the middle of the arch on the lowest ground', bearing: 40.3, elevation: 0 })
  const added = process.env.FAST ? 0 : closeUp(list, roomFor(count(), maxTris, glb().length, maxBytes)), out = glb()
  if (count() > maxTris || out.length > maxBytes) throw new Error(`${file}: ${count()} triangles, ${out.length} bytes`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url), out)
  console.log(`${file}: ${count()} triangles (${added} closing), ${out.length} bytes`)
}
