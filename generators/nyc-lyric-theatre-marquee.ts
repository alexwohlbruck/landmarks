/**
 * The Lyric Theatre's signs on 42nd Street, 213 West 42nd Street, Times
 * Square, Manhattan (theatre 1903, Victor Hugo Koehler; rebuilt behind its
 * old fronts as the Ford Center in 1998; the Lyric again since 2014).
 * Signage only. Procedural, CC0-1.0.
 *   bun generators/nyc-lyric-theatre-marquee.ts
 *
 * What makes it itself (photos below):
 * 1. the gold roof sign, about 12 m tall: LYRIC and THEATRE in blue, reading
 *    upward on a grey panel, either side of an oval with a lyre on a blue
 *    disc; a scallop shell at each end, a finial, and a field of bulbs down
 *    the street edge. The model before this one lacked it;
 * 2. a flat black marquee edged above and below with bulbs, on the narrow
 *    ornate portal of the old Lyric;
 * 3. the show's title standing over it.
 *
 * Lettering: the exception of STYLE.md's "Famous signs", and of the user's
 * sign rework (2026-12-26). The roof sign carries the theatre's own name, so
 * it is lettered, traced from s21 flattened through its fitted camera. The
 * title over the marquee changes with the show and its owner's campaigns
 * (three between 2018 and December 2021), so it stays a blank lit panel; the
 * nest and wings on the portal belong to the show and are left out.
 *
 * Night: the bulbs and the title are lit (a18 at dusk). No open night photo
 * shows the roof sign, so only its bulbs glow, not its letters.
 *
 * Frame: authored x, y, z with z up, facing -y with the reader's right along
 * +x; bearing 28.55 turns the face to 208.55 (SSW) and +x to ESE. The origin
 * is on the theatre's 42nd Street wall (OSM way/266034050), the plane y = 0,
 * at the middle of its 6.37 m front. OSM maps no marquee here.
 *
 * Measured (old figures in brackets), by camera fits of a18 and s21 held to
 * the OSM fronts and the 2014 USGS lidar:
 * - marquee 6.1 m wide, 5.35 m deep, 3.88 to 4.80 m (7.85 x 3.0 m, 4.05 to
 *   5.75: read off a18 without its perspective); lidar has its top at 4.9
 *   and its edge 5.75 m out;
 * - roof sign 1.4 m deep and 0.8 m thick, body 19.6 to 28.7 m, shells 18.65
 *   to 29.6 m, top of the finial 31.0 m (lidar 31.6; the frame cuts it off
 *   in s21); +-0.4 m.
 * MOVED: the real roof sign stands 1.8 m behind the front, over a roof about
 * 14 m high. OSM gives the whole theatre one height, 23.6 m, which would bury
 * LYRIC, so the sign stands 3.35 m nearer the street, just off the wall.
 * Estimated: the finial, the sign's east side (as the west, mirrored), the
 * brackets, the title's frame.
 *
 * Photos (Wikimedia Commons; EVIDENCE):
 * - s21 "Times Square Theatre NYC 3.jpg", Found5dollar, CC BY-SA 4.0, May
 *   2021: the roof sign from the west.
 *   https://commons.wikimedia.org/wiki/File:Times_Square_Theatre_NYC_3.jpg
 * - t94 "Times Sq Sep 2021 94.jpg", Epicgenius, CC BY-SA 4.0: the same, later.
 *   https://commons.wikimedia.org/wiki/File:Times_Sq_Sep_2021_94.jpg
 * - w03 "W 42 St Dec 2021 03.jpg", Epicgenius, CC BY-SA 4.0: the marquee.
 *   https://commons.wikimedia.org/wiki/File:W_42_St_Dec_2021_03.jpg
 * - a18 "Lyric Theatre - Harry Potter and the Cursed Child (48296064337).jpg",
 *   Ajay Suresh, CC BY 2.0: straight on, at dusk.
 *   https://commons.wikimedia.org/wiki/File:Lyric_Theatre_-_Harry_Potter_and_the_Cursed_Child_(48296064337).jpg
 * - r21 "Lyric Theatre Broadway-Harry Potter.jpg", Alberto-g-rovi, CC BY 3.0:
 *   the flat title of 2021.
 *   https://commons.wikimedia.org/wiki/File:Lyric_Theatre_Broadway-Harry_Potter.jpg
 *
 * Doubts: no open photo of this front after December 2021 (the 2026 series
 * on Commons shows the interior), so the title's frame may have changed.
 */
import { Part, type V3, writeGlb } from './mesh'
import { finish } from './palette'
import { Pen, strokes } from './lettering'
import { arc, outlines, type Pt } from './outline-letters'
import { box, face, strut, wall } from './nyc-two-times-square-signs'

const ID = 'nyc-lyric-theatre-marquee'
const FRONT = wall([0, 0], [1, 0]) // s = x, d = out toward the street, -y

// The roof sign: middle of its thickness and depth, half thickness, half depth.
const SX = -0.41, SY = -0.85, HT = 0.4, HD = 0.7

/** Capitals one high: centre-lines and the width each takes. LYRIC is heavy, THEATRE light. */
const CAP: Record<string, [number, (p: Pen) => unknown]> = {
  L: [0.62, (p) => p.moveTo([0.1, 1]).lineTo([0.1, 0.1]).lineTo([0.6, 0.1])],
  Y: [0.78, (p) => { p.moveTo([0.04, 1]).lineTo([0.38, 0.45]).lineTo([0.38, 0]); p.moveTo([0.72, 1]).lineTo([0.38, 0.45]) }],
  R: [0.76, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 0.9]).lineTo([0.38, 0.9]).cubicTo([0.72, 0.9], [0.72, 0.42], [0.38, 0.42], 5).lineTo([0.1, 0.42]); p.moveTo([0.38, 0.42]).lineTo([0.68, 0]) }],
  I: [0.34, (p) => p.moveTo([0.12, 0]).lineTo([0.12, 1])],
  C: [0.76, (p) => p.moveTo([0.72, 0.8]).cubicTo([0.5, 1.0], [0.06, 0.95], [0.06, 0.5], 5).cubicTo([0.06, 0.05], [0.5, 0], [0.72, 0.2], 5)],
  T: [0.68, (p) => { p.moveTo([0, 1]).lineTo([0.6, 1]); p.moveTo([0.3, 1]).lineTo([0.3, 0]) }],
  H: [0.78, (p) => { p.moveTo([0.04, 0]).lineTo([0.04, 1]); p.moveTo([0.6, 0]).lineTo([0.6, 1]); p.moveTo([0.04, 0.5]).lineTo([0.6, 0.5]) }],
  E: [0.68, (p) => { p.moveTo([0.52, 1]).lineTo([0.04, 1]).lineTo([0.04, 0]).lineTo([0.52, 0]); p.moveTo([0.04, 0.5]).lineTo([0.46, 0.5]) }],
  A: [0.78, (p) => { p.moveTo([0, 0]).lineTo([0.32, 1]).lineTo([0.64, 0]); p.moveTo([0.12, 0.36]).lineTo([0.52, 0.36]) }],
}
const line = (word: string) => {
  const pen = new Pen()
  let u = 0
  for (const c of word) { const g = new Pen(); CAP[c][1](g); pen.add(g, u); u += CAP[c][0] }
  return { paths: pen.paths, length: u - 0.12 }
}
/** A half scallop shell, 2a wide and b high, with five lobes. */
const shell = (a: number, b: number, n: number): Pt[] => Array.from({ length: 5 * n + 1 }, (_, i) => {
  const t = (Math.PI * i) / (5 * n), r = 0.86 + 0.14 * Math.abs(Math.sin(5 * t))
  return [a * Math.cos(t) * r, b * Math.sin(t) * r]
})
/** A small lit bulb on a plane: a four-sided stud pointing along `d`; r1, r2 span the plane. */
function stud(p: Part, c: V3, r1: V3, r2: V3, d: V3) {
  const at = (a: number, b: number, k: number) => [0, 1, 2].map((i) => c[i] + a * r1[i] + b * r2[i] + k * d[i]) as V3
  const e = [at(1, 0, 0), at(0, 1, 0), at(-1, 0, 0), at(0, -1, 0)], tip = at(0, 0, 1)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(p, [e[i], e[j], tip], [0, 1, 2].map((k) => e[i][k] + e[j][k] - 2 * c[k] + d[k]) as V3) }
}

export function build(det: boolean) {
  const dark = new Part(), title = new Part(), bulb = new Part(), gold = new Part(), panel = new Part(), blue = new Part(), cream = new Part(), door = new Part()

  // ---- marquee
  const X0 = -3.2, X1 = 2.92, YF = 5.35, Z0 = 3.88, Z1 = 4.8
  box(dark, FRONT, X0, X1, Z0, Z1, 0.1, YF)
  const step = det ? 0.27 : 0.5, r = det ? 0.07 : 0.11
  for (const z of [Z1 - 0.08, Z0 + 0.08]) for (const [a, b, d] of [[[X0, -YF], [X1, -YF], [0, -1, 0]], [[X0, -0.4], [X0, -YF], [-1, 0, 0]], [[X1, -0.4], [X1, -YF], [1, 0, 0]]] as [Pt, Pt, V3][]) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / step), t: V3 = [((b[0] - a[0]) / l) * r, ((b[1] - a[1]) / l) * r, 0]
    for (let i = 0; i < n; i++) { const k = (i + 0.5) / n; stud(bulb, [a[0] + (b[0] - a[0]) * k + d[0] * 0.01, a[1] + (b[1] - a[1]) * k + d[1] * 0.01, z], t, [0, 0, r], [d[0] * r, d[1] * r, 0]) }
  }
  if (det) for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) stud(bulb, [X0 + 0.7 + i * 1.18, -0.9 - j * 1.15, Z0 - 0.01], [0.1, 0, 0], [0, 0.1, 0], [0, 0, -0.08]) // downlights
  // the title: one blank lit panel on its frame, set back from the edge (r21)
  box(dark, FRONT, -2.95, 2.67, 5.15, 6.95, 3.35, 3.6)
  box(title, FRONT, -2.85, 2.57, 5.25, 6.85, 3.6, 3.66, 'b')
  for (const x of [-2.2, -0.14, 1.92]) { box(dark, FRONT, x - 0.06, x + 0.06, Z1, 5.15, 3.4, 3.55, 'tu'); if (det) strut(dark, [x, -3.4, 6.6], [x, -1.6, Z1], 0.05) }
  // the doors, down to the pavement
  box(dark, FRONT, -1.95, 2.1, 0, 3.5, 0.1, 0.3, 'u')
  if (det) for (let i = 0; i < 4; i++) box(door, FRONT, -1.7 + i * 0.93, -0.87 + i * 0.93, 0.1, 3.3, 0.3, 0.33, 'bu')
  else face(door, [[-1.7, -0.32, 0.1], [1.92, -0.32, 0.1], [1.92, -0.32, 3.3], [-1.7, -0.32, 3.3]], [0, -1, 0])

  // ---- roof sign
  /** On the west (-1) or east (+1) face: u to the reader's right, z up, w out of the face. */
  const on = (s: number, t = HT) => (u: number, z: number, w: number): V3 => [SX + s * (t + w), SY + s * u, z]
  /** A shape right through the sign, 2t thick. */
  const through = (p: Part, ring: Pt[], t: number) => {
    outlines(p, [{ ring }], { depth: 2 * t, place: (u, z, w) => on(-1, -t)(u, z, w) })
    outlines(p, [{ ring }], { depth: 0, flat: true, place: on(1, t) })
  }
  box(gold, wall([SX, 0], [SX + 1, 0]), -HT, HT, 19.6, 28.7, -SY - HD, -SY + HD)
  const lobes = det ? 5 : 2
  through(gold, shell(0.82, 1.0, lobes).map(([u, z]): Pt => [u, 28.6 + z]), HT + 0.08)
  through(gold, shell(0.82, 1.0, lobes).map(([u, z]): Pt => [u, 19.65 - z]), HT + 0.08)
  if (det) for (const s of [-1, 1]) for (const [z, k] of [[28.62, 1], [19.63, -1]]) { // the shells' ribs and scrolls
    const rib = new Pen()
    for (const a of [36, 72, 108, 144]) { const t = (a * Math.PI) / 180; rib.moveTo([0.2 * Math.cos(t), z + k * 0.2 * Math.sin(t)]).quadTo([0.5 * Math.cos(t), z + k * 0.62 * Math.sin(t)], [0.7 * Math.cos(t), z + k * 0.84 * Math.sin(t)], 3) }
    for (const e of [-1, 1]) rib.moveTo([e * 0.68, z + k * 0.14]).circle([e * 0.68, z + k * 0.14], 0.08, 0.08, 8)
    strokes(panel, rib.paths, { width: 0.05, depth: 0.03, flat: true, place: on(s, HT + 0.08) })
  }
  box(gold, wall([SX, 0], [SX + 1, 0]), -0.36, 0.36, 29.3, 29.95, -SY - 0.42, -SY + 0.42, 'u') // the finial
  through(gold, arc([0, 30.4], 0.44, 0.5, 0, 360, det ? 14 : 8).slice(1), 0.26)
  if (det) { through(gold, [[-0.12, 30.8], [0.12, 30.8], [0.05, 31.05], [-0.05, 31.05]], 0.1); for (const s of [-1, 1]) outlines(cream, [{ ring: arc([0, 30.4], 0.2, 0.24, 0, 360, 12).slice(1) }], { depth: 0.05, place: on(s, 0.26) }) }
  // the oval, as thick as it is proud, and the lyre
  through(gold, arc([0, 24], 1.05, 0.74, 0, 360, det ? 28 : 14).slice(1), HT + 0.12)
  const words = [{ ...line('LYRIC'), z0: 20.52, len: 2.0, w: 0.21 }, { ...line('THEATRE'), z0: 25.15, len: 2.9, w: det ? 0.1 : 0.17 }]
  for (const s of [-1, 1]) {
    for (const [z0, z1] of [[19.7, 23.4], [24.6, 28.6]]) face(panel, [[-0.43, z0], [0.43, z0], [0.43, z1], [-0.43, z1]].map(([u, z]) => on(s)(u, z, 0.02)), [s, 0, 0])
    if (det) for (const zt of [28.55, 23.2]) for (const k of [-1, 1]) { // the dark chevrons in the gold strips
      const q = (u: number, z: number) => on(s)(k * u * -s, z, 0.02), slope = k * -s
      const lo = slope > 0 ? 0.35 : 0, hi = 0.35 - lo
      face(dark, [q(0.46, zt), q(0.66, zt), q(0.66, zt - 0.75 - hi), q(0.46, zt - 0.75 - lo)], [s, 0, 0])
      face(dark, [q(0.46, zt - 1.45 - lo), q(0.66, zt - 1.45 - hi), q(0.66, zt - 1.9 - hi), q(0.46, zt - 1.9 - lo)], [s, 0, 0])
    }
    // the words read upward: a letter's right is up, its head to the reader's left
    for (const { paths, length, z0, len, w } of words) strokes(blue, paths, { width: w, depth: 0.05, flat: !det, place: (x, y, d) => on(s)(0.25 - y * 0.5, z0 + (x * len) / length, 0.03 + d) })
    outlines(blue, [{ ring: arc([0, 24], 0.5, 0.5, 0, 360, det ? 24 : 12).slice(1) }], { depth: 0.03, flat: true, place: on(s, HT + 0.12) })
    const lyre = new Pen()
    for (const k of [-1, 1]) lyre.moveTo([k * 0.3, 24.33]).cubicTo([k * 0.16, 24.36], [k * 0.12, 24.2], [k * 0.22, 24.05], det ? 5 : 3).cubicTo([k * 0.36, 23.85], [k * 0.22, 23.66], [0, 23.66], det ? 5 : 4)
    if (det) { lyre.moveTo([-0.17, 24.2]).lineTo([0.17, 24.2]); for (const x of [-0.07, 0, 0.07]) lyre.moveTo([x, 24.2]).lineTo([x, 23.75]) }
    const n = det ? lyre.paths.length - 3 : lyre.paths.length
    strokes(det ? cream : panel, lyre.paths.slice(0, n), { width: 0.1, depth: 0.05, flat: true, place: on(s, HT + 0.12) })
    if (det) strokes(cream, lyre.paths.slice(n), { width: 0.025, depth: 0.04, flat: true, place: on(s, HT + 0.12) })
  }
  // bulbs down the street edge, all lit
  const ye = SY - HD
  if (!det) for (const [z0, z1] of [[19.8, 23.3], [24.7, 28.4]]) face(bulb, [[SX - 0.3, ye - 0.02, z0], [SX + 0.3, ye - 0.02, z0], [SX + 0.3, ye - 0.02, z1], [SX - 0.3, ye - 0.02, z1]], [0, -1, 0])
  else {
    for (const [z0, z1] of [[19.8, 23.25], [24.75, 28.5]]) for (let j = 0, z = z0 + 0.1; z < z1; z += 0.22, j++) for (let i = 0; i < 4; i++) stud(bulb, [SX - 0.29 + i * 0.17 + (j % 2) * 0.07, ye - 0.01, z], [0.055, 0, 0], [0, 0, 0.055], [0, -0.05, 0])
    // a single row round each oval
    for (const s of [-1, 1]) for (let i = 0; i < 22; i++) { const a = (2 * Math.PI * i) / 22; stud(bulb, on(s, HT + 0.13)(0.98 * Math.cos(a), 24 + 0.67 * Math.sin(a), 0), [0, 0.035, 0], [0, 0, 0.035], [s * 0.035, 0, 0]) }
  }
  for (const z of [21.2, 23.2]) strut(dark, [SX, SY + HD, z], [SX, -0.05, z], 0.12) // its fixings
  return { dark, title, bulb, gold, panel, blue, cream, door }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  if (!det) { m.dark.pos.push(...m.door.pos); m.dark.nrm.push(...m.door.nrm); m.dark.uv.push(...m.door.uv); m.door.pos = [] } // six materials
  const parts = [
    { part: m.dark, material: finish('lyric-marquee-black', 0x3b3d43) },
    { part: m.title, material: finish('neon-lyric-gold', 0xe7b24a) },
    { part: m.bulb, material: finish('neon-lyric-bulb', 0xf3e6c4) },
    { part: m.gold, material: finish('lyric-sign-gold', 0xdcb587) },
    { part: m.panel, material: finish('lyric-sign-panel', 0x9a8f88) },
    { part: m.blue, material: finish('lyric-sign-blue', 0x2f4a94) },
    { part: m.cream, material: finish('lyric-sign-cream', 0xe9e2bd) },
    { part: m.door, material: finish('entrance', 0x6a4a3c) },
  ].filter((x) => x.part.pos.length)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('Lyric Theatre Marquee', parts, {
    license: 'CC0-1.0', bearing: 28.55, elevation: 0, height: top,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', replaces: [],
  })
  console.log(`${ID}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes, top ${top.toFixed(2)}, ${parts.length} materials; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
