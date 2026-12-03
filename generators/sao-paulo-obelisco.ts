/**
 * Obelisco de São Paulo — Obelisco Mausoléu aos Heróis de 32 (1947–70,
 * inaugurated 1955; sculptor Galileo Ugo Emendabili, engineer Ulrich
 * Edler), Parque Ibirapuera, São Paulo — original procedural geometry,
 * CC0-1.0.
 * bun generators/sao-paulo-obelisco.ts [out.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6547380, -23.5847401) on the ground. Built turned to bearing
 * 52.9°: the model's x is the shaft's wider (7.8 m) side, its y the
 * narrower (6.6 m) one.
 *
 * What makes it the Obelisco: a tall, plain, slightly tapering shaft of
 * pale travertine, rectangular rather than square, with a very low
 * pyramidal cap; its lower part carved on every face with Emendabili's
 * reliefs of soldiers, in two staggered columns between carved words; a
 * small bronze door at its foot; and the round mausoleum terrace it stands
 * on, a travertine drum wall with a balustrade of stone posts and rails
 * and three arched openings into the mausoleum (p2).
 *
 * Sources:
 * - Plan: OSM way/125451290 (building, height 72.075, man_made obelisk,
 *   roof:shape pyramidal, source pmsp): 7.8 × 6.6 m at the foot.
 *   OSM way/125450979 (historic=monument, the memorial's grounds) and the
 *   ring of water inside it, way/1068369729, which runs round the north,
 *   east and south from 27 m out and leaves the south-west open: the
 *   terrace is drawn inside the water, 26 m in radius, and its arches face
 *   the open south-west, where p2 shows them with no water before them.
 * - Height: 72 m (pt/en.wikipedia; Wikidata Q2914792; OSM 72.075), taken
 *   from the street, so the shaft rises 69 m from the terrace.
 * - Taper: the shaft narrows to about 0.76 of its foot at the top (p1, p2,
 *   measured on the photos), so the top is 5.9 × 5.0 m; the cap rises
 *   about 1.6 m (p1, estimated).
 * - Reliefs: p6, a close view of one face at about 44 px a metre: eight
 *   figures, each 2–3 m tall and up to 3 m wide (a gun carriage wheel in
 *   one), four to a column in two staggered columns, from about 3 m to
 *   14.5 m above the terrace, with short carved words between them. p1,
 *   p7 and p8 show the same scheme on the other faces; each face is drawn
 *   with the same layout, mirrored on alternate faces (the real figures
 *   differ). The old model's single panel up to 26 m was wrong (p6).
 * - The door: p6, a narrow bronze door at the foot of one face, left of
 *   centre, about 0.9 × 2.3 m. Its face is not known; it is drawn on the
 *   south-west face, toward the mausoleum's entrance.
 * - Terrace: p2, p5 and p8: the drum wall about 3 m high to the terrace floor,
 *   three small round-headed openings side by side, stone posts about 1 m
 *   tall every 3 m or so with two green-painted rails; the inscription
 *   band (p8) is flush and left out. Its height is estimated against the
 *   posts and the people in p5.
 * - Colour: travertine, a warm pale grey (p1–p3); the door bronze, green
 *   with age (p6); the rails green (p5, p8).
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Obelisco de São Paulo 2019 04.jpg" — Mike Peel, CC BY-SA 4.0
 *   p2 "At Ibirapuera Park 2023 121.jpg" — Mike Peel, CC BY-SA 4.0 (from Av. Pedro Álvares Cabral)
 *   p3 "Obelisco de São Paulo - Brasil.jpg" — Davi Sanchez, CC BY 2.0 (far, from above)
 *   p4 "Obelisk of Sao Paulo.jpg" — Lucas B. Sales (Dornicke), public domain
 *   p5 "At Ibirapuera Park 2023 119.jpg" — Mike Peel, CC BY-SA 4.0 (the terrace wall and balustrade)
 *   p6 "Obelisco de São Paulo 2019 03.jpg" — Mike Peel, CC BY-SA 4.0 (one face's reliefs and the door)
 *   p7 "Obelisco de São Paulo, detalhe.JPG" — Dornicke, CC BY-SA 3.0 (reliefs, another face)
 *   p8 "Obelisco de São Paulo 01.jpg" — Dornicke, public domain (the balustrade and inscription)
 *
 * Estimated: the terrace's radius (from the water ring) and height, the
 * arches' size, each relief's outline. Left out: the carved words, the
 * reliefs' modelling, the ramp and stairs up to the terrace, the plaza.
 * Night: the shaft is floodlit from its foot.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const lawn = new Part(), stone = new Part(), relief = new Part(), cap = new Part(), door = new Part(), rail = new Part()

const H = 72, HX = 3.9, HY = 3.3, TOP = 0.76, CAP = 1.6
const TZ = 3.0 // the terrace floor
const ZS = H - CAP // top of the shaft
const at = (z: number) => 1 - (1 - TOP) * ((z - TZ) / (ZS - TZ))
const ring = (z: number, out = 0): V3[] => {
  const s = at(z)
  return [[-HX * s - out, -HY * s - out, z], [HX * s + out, -HY * s - out, z], [HX * s + out, HY * s + out, z], [-HX * s - out, HY * s + out, z]]
}

// ---- the terrace: a drum wall and its floor ----
const RT = 26, NT = 32
const circ = (r: number, z: number): V3[] =>
  Array.from({ length: NT }, (_, i) => [r * Math.cos((2 * Math.PI * i) / NT), r * Math.sin((2 * Math.PI * i) / NT), z] as V3)
stone.loft([circ(RT, 0), circ(RT, TZ - 0.3), circ(RT + 0.25, TZ - 0.3), circ(RT + 0.25, TZ), circ(RT - 0.6, TZ)])
// the terrace floor is lawn round a paved walk (p5, p6): a raised roof garden, so it is drawn
lawn.loft([circ(RT - 0.6, TZ), circ(RT - 0.6, TZ + 0.01)])
lawn.cap(circ(RT - 0.6, TZ + 0.01), true)

// the balustrade: stone posts and two rails, the rails broken by the posts
{
  const NP = 48
  for (let i = 0; i < NP; i++) {
    const q = (2 * Math.PI * (i + 0.5)) / NP
    const c: V3 = [Math.cos(q) * (RT - 0.05), Math.sin(q) * (RT - 0.05), TZ]
    const ux = Math.cos(q), uy = Math.sin(q), vx = -uy, vy = ux, h = 0.22
    const base = (z: number): V3[] => [
      [c[0] - ux * h - vx * h, c[1] - uy * h - vy * h, z], [c[0] + ux * h - vx * h, c[1] + uy * h - vy * h, z],
      [c[0] + ux * h + vx * h, c[1] + uy * h + vy * h, z], [c[0] - ux * h + vx * h, c[1] - uy * h + vy * h, z],
    ]
    stone.loft([base(TZ), base(TZ + 1.05)])
    stone.cap(base(TZ + 1.05), true)
  }
  // each rail a thin flat band, both faces drawn, a ring at two heights
  for (const z of [TZ + 0.55, TZ + 0.9]) {
    const a = circ(RT - 0.05, z - 0.06), b = circ(RT - 0.05, z + 0.06)
    for (let i = 0; i < NT; i++) {
      const j = (i + 1) % NT
      rail.quad(a[i], a[j], b[j], b[i])
      rail.quad(a[j], a[i], b[i], b[j])
    }
  }
}

// three round-headed openings into the mausoleum, facing the open
// south-west (model azimuth 172°, clockwise from +y, at bearing 52.9°)
{
  const az = ((225 - 52.9) * Math.PI) / 180
  for (const k of [-1, 0, 1]) {
    const a = az + (k * 2.8) / RT
    const nx = Math.sin(a), ny = Math.cos(a), tx = ny, ty = -nx
    const R = RT + 0.03, w = 1.0, spring = 1.9
    const P = (u: number, z: number): V3 => [nx * R + tx * u, ny * R + ty * u, z]
    const pts: V3[] = [P(w, 0.05), P(w, spring)]
    for (let i = 1; i < 8; i++) {
      const t = (Math.PI * i) / 8
      pts.push(P(w * Math.cos(t), spring + w * Math.sin(t)))
    }
    pts.push(P(-w, spring), P(-w, 0.05))
    // a fan from the sill's middle, wound to face outward
    const c = P(0, 0.05)
    for (let i = 0; i < pts.length - 1; i++) door.tri(c, pts[i + 1], pts[i])
  }
}

// ---- the shaft and its cap ----
stone.loft([ring(TZ), ring(ZS)])
{
  const r = ring(ZS), apex: V3 = [0, 0, H]
  for (let i = 0; i < 4; i++) cap.tri(r[i], r[(i + 1) % 4], apex)
}

/** A point on face i (0: -y, 1: +x, 2: +y, 3: -x) at u (0–1 along it, left to right seen from outside), height z, d out from it. */
function onFace(i: number, u: number, z: number, d: number): V3 {
  const r = ring(z), a = r[i], b = r[(i + 1) % 4]
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ml = Math.hypot(mx, my)
  return [a[0] + (b[0] - a[0]) * u + (mx / ml) * d, a[1] + (b[1] - a[1]) * u + (my / ml) * d, z]
}
/** A raised block on face i: u0–u1 across, z0–z1 up, d proud. */
function block(part: Part, i: number, u0: number, u1: number, z0: number, z1: number, d: number) {
  const q = [onFace(i, u0, z0, 0), onFace(i, u1, z0, 0), onFace(i, u1, z1, 0), onFace(i, u0, z1, 0)]
  const o = [onFace(i, u0, z0, d), onFace(i, u1, z0, d), onFace(i, u1, z1, d), onFace(i, u0, z1, d)]
  part.quad(o[0], o[1], o[2], o[3])
  for (let k = 0; k < 4; k++) part.quad(q[k], q[(k + 1) % 4], o[(k + 1) % 4], o[k])
}

// ---- the reliefs: eight figures a face in two staggered columns (p6) ----
// [u centre, z centre above the terrace, width m, height m]
const FIGS: [number, number, number, number][] = [
  [0.22, 12.9, 1.5, 2.8], [0.72, 13.0, 2.1, 2.3],
  [0.53, 10.2, 1.5, 3.0], [0.17, 9.5, 1.5, 2.4],
  [0.73, 6.9, 2.6, 3.0], [0.25, 7.1, 1.4, 2.0],
  [0.17, 4.6, 1.5, 2.6], [0.6, 4.3, 3.0, 3.1],
]
for (let i = 0; i < 4; i++) {
  const faceW = i % 2 === 0 ? 2 * HX : 2 * HY
  for (const [uc0, zc, w, h] of FIGS) {
    const uc = i % 2 === 0 ? uc0 : 1 - uc0 // mirrored on alternate faces
    const z0 = TZ + zc - h / 2, z1 = TZ + zc + h / 2
    const hu = w / faceW / 2 // half the width, as a fraction of the face
    // a figure: legs, body, head, as three stacked blocks narrowing up
    block(relief, i, uc - hu, uc + hu, z0, z0 + h * 0.45, 0.22)
    block(relief, i, uc - hu * 0.8, uc + hu * 0.8, z0 + h * 0.45, z0 + h * 0.84, 0.3)
    block(relief, i, uc - hu * 0.3, uc + hu * 0.3, z0 + h * 0.84, z1, 0.26)
  }
}

// ---- the bronze door at the foot of the south-west face (face 0, -y) ----
{
  const fw = 2 * HX, u0 = 0.15, u1 = u0 + 0.9 / fw
  const q = [onFace(0, u0, TZ, 0.03), onFace(0, u1, TZ, 0.03), onFace(0, u1, TZ + 2.3, 0.03), onFace(0, u0, TZ + 2.3, 0.03)]
  door.quad(q[0], q[1], q[2], q[3])
}

const flood = (p: V3) => Math.max(0.2, 0.9 - p[2] / 120)
const parts = [
  { part: stone, material: { ...finish('travertine', 0xd5cdbf), floodlight: flood } },
  { part: relief, material: { ...finish('travertine-relief', 0xc2b9aa), floodlight: flood } },
  { part: cap, material: { ...finish('travertine-cap', 0xcbc3b5), floodlight: flood } },
  { part: door, material: finish('obelisco-bronze', 0x5d6b62) },
  { part: lawn, material: finish('obelisco-lawn', 0x9fae86) },
  { part: rail, material: { ...finish('obelisco-rail', 0x5f8378), doubleSided: true } },
]
const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Obelisco de São Paulo', parts, {
  license: 'CC0-1.0', bearing: 52.9, elevation: 0, height: H,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/125451290'],
  artist: 'Galileo Emendabili',
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = process.argv[2] ?? new URL('../models/sao-paulo-obelisco.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
