/**
 * Catedral Ortodoxa Nuestra Señora de Kazán, Havana — procedural, CC0-1.0,
 * no textures.
 * bun generators/hav-catedral-ortodoxa.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 355° (the outline's
 * axis, 5° off north). Anchor at the area centroid of OSM way/574597439:
 * -82.3474467, 23.1350191. The church runs east–west: three apses at the
 * east end (+x), on Avenida del Puerto; the bell tower over the entrance
 * terrace at the west end.
 *
 * Evidence
 * - OSM (measured): outline way/574597439 (building=cathedral), x -11.1…
 *   11.6, y -9.6…9.6 in this frame, the east end bulging to 11.6 at the
 *   middle (the central apse); roof part way/574597431 (roof:shape=onion)
 *   x -5.8…2.7, y -4.1…4.4, the domes.
 * - Published: consecrated 2008, Russian Orthodox, five domes (the central
 *   one gilded) and a tented bell tower (Wikipedia, "Our Lady of Kazan
 *   Orthodox Cathedral, Havana").
 * - Photos (Wikimedia Commons; looked at, measured on the east view, not
 *   traced):
 *   from the north-east, Tacorontey, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Catedral_Ortodoxa_Rusa_Nuestra_Se%C3%B1ora_de_Kaz%C3%A1n,_Cuba.jpg;
 *   at night, unknown (Photo.rfd), CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Catedeal_ortodoxa_La_Habana.jpeg;
 *   from the street, Ντμίτρι, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Gavana_rus_cathedral.JPG;
 *   domes, JJ Merelo, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:Iglesia_ortodoxa_rusa._Havana._2011.jpg;
 *   the apses from the east, Martin Cígler, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Havana_-_panoramio_(10).jpg.
 *
 * Numbers (estimated from the east view at about 15.6 px/m over OSM's
 * 19.2 m east front)
 * - Body walls 10.5, three zakomari (round gables) a side to 13.2 with
 *   dark metal roofs behind them; apses: central r 4.0, sides r 2.8, walls
 *   9.5 with low conical roofs.
 * - Central drum r 2.6, 12.5–17, gilded onion to 21, cross to 22.8;
 *   corner drums r 1.4, 12.5–15.4, dark onions to 18.2, crosses to 19.6.
 * - Bell tower: octagon 4.6 m across over the west terrace; two open
 *   arcaded tiers to 17.4, a white tent spire with round lucarnes to 22.4,
 *   small gilded onion to 23.6, cross to 24.8.
 * - West terrace 3 m; the stair rises west along the south side to the
 *   tower's entrance arch (photos from the east and south-east show the
 *   tower left of the apses, over the stair).
 *
 * Doubts: the west and north sides are seen only at an angle; the plan of
 * the narthex under the tower is estimated. Terrain: Mapterhorn z12 here
 * slopes 3 m across the footprint toward the harbour where the real street
 * is level; see the report.
 *
 * Night: the white walls are floodlit warm (`_FLOODLIGHT`); the arches'
 * edges are lined with blue light (night photo), drawn as `neon-blue`
 * bands; the drum windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]
const white = new Part(), metal = new Part(), win = new Part(), gilt = new Part(), onion = new Part(), neon = new Part()

function tri(p: Part, a: V3, b: V3, c: V3, n?: V3[]) { p.tri(a, b, c, undefined, undefined, undefined, n) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
/** Revolve a profile of (r, z) about (cx, cy); smooth normals. a0..a1 limits the sweep. */
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], seg = 16, a0 = 0, a1 = 2 * Math.PI) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const nr = z1 - z0, nz = r0 - r1, l = Math.hypot(nr, nz) || 1
    for (let i = 0; i < seg; i++) {
      const b0 = a0 + ((a1 - a0) * i) / seg, b1 = a0 + ((a1 - a0) * (i + 1)) / seg
      const c0 = Math.cos(b0), s0 = Math.sin(b0), c1 = Math.cos(b1), s1 = Math.sin(b1)
      const n0: V3 = [(c0 * nr) / l, (s0 * nr) / l, nz / l], n1: V3 = [(c1 * nr) / l, (s1 * nr) / l, nz / l]
      const P = (r: number, z: number, c: number, s: number): V3 => [cx + r * c, cy + r * s, z]
      if (r1 < 1e-6) tri(p, P(r0, z0, c0, s0), P(r0, z0, c1, s1), P(0, z1, 1, 0), [n0, n1, [0, 0, 1]])
      else if (r0 < 1e-6) continue
      else {
        tri(p, P(r0, z0, c0, s0), P(r0, z0, c1, s1), P(r1, z1, c1, s1), [n0, n1, n1])
        tri(p, P(r0, z0, c0, s0), P(r1, z1, c1, s1), P(r1, z1, c0, s0), [n0, n1, n0])
      }
    }
  }
}
type Face = { o: XY; t: XY }
const at = (f: Face, u: number, off: number, z: number): V3 => [f.o[0] + f.t[0] * u + f.t[1] * off, f.o[1] + f.t[1] * u - f.t[0] * off, z]
function panel(p: Part, f: Face, u: number, w: number, z0: number, z1: number, off = 0.05) {
  const r = w / 2, sp = z1 - r
  quad(p, at(f, u - r, off, z0), at(f, u + r, off, z0), at(f, u + r, off, sp), at(f, u - r, off, sp))
  for (let k = 0; k < 6; k++) {
    const a0 = (k * Math.PI) / 6, a1 = ((k + 1) * Math.PI) / 6
    tri(p, at(f, u, off, sp), at(f, u + r * Math.cos(a0), off, sp + r * Math.sin(a0)), at(f, u + r * Math.cos(a1), off, sp + r * Math.sin(a1)))
  }
}
function cross(cx: number, cy: number, z0: number, h: number) {
  box(gilt, cx - 0.09, cx + 0.09, cy - 0.09, cy + 0.09, z0, z0 + h)
  box(gilt, cx - 0.09, cx + 0.09, cy - 0.5, cy + 0.5, z0 + h * 0.62, z0 + h * 0.74)
}

// ---------------------------------------------------------------------------
// The body: a cross-in-square cube, white, with three zakomari a side.

const BX0 = -6.5, BX1 = 7.5, BY = 9.4, WALL = 10.5
box(white, BX0, BX1, -BY, BY, 0, WALL, null)
quad(metal, [BX0, -BY, WALL], [BX1, -BY, WALL], [BX1, BY, WALL], [BX0, BY, WALL])
/** Zakomari along a face: n round gables springing at the wall top, each a barrel vault back into the roof. */
function zakomari(f: Face, L: number, n: number, depth: number) {
  const w = L / n, r = w / 2, seg = 8
  for (let k = 0; k < n; k++) {
    const c = w * (k + 0.5)
    for (let s = 0; s < seg; s++) {
      const a0 = (s * Math.PI) / seg, a1 = ((s + 1) * Math.PI) / seg
      const p0 = (o: number) => at(f, c + r * Math.cos(a0), o, WALL + r * 0.95 * Math.sin(a0))
      const p1 = (o: number) => at(f, c + r * Math.cos(a1), o, WALL + r * 0.95 * Math.sin(a1))
      tri(white, at(f, c, 0, WALL), p0(0), p1(0)) // the gable face
      quad(metal, p1(0.25), p0(0.25), p0(-depth), p1(-depth)) // the vault roof behind it, its edge just proud
      quad(neon, p1(0.26), p0(0.26), p0(0), p1(0)) // the lit edge band
    }
  }
}
zakomari({ o: [BX0, -BY], t: [1, 0] }, BX1 - BX0, 3, 3.2)
zakomari({ o: [BX1, BY], t: [-1, 0] }, BX1 - BX0, 3, 3.2)
zakomari({ o: [BX1, -BY], t: [0, 1] }, 2 * BY, 3, 3.2)
zakomari({ o: [BX0, BY], t: [0, -1] }, 2 * BY, 3, 3.2)
// Tall round-headed windows, two tiers, in the bays under the gables.
for (const [f, L] of [[{ o: [BX0, -BY], t: [1, 0] }, BX1 - BX0], [{ o: [BX1, BY], t: [-1, 0] }, BX1 - BX0]] as [Face, number][]) {
  for (let k = 0; k < 3; k++) {
    const u = (L / 3) * (k + 0.5)
    panel(win, f, u, 1.0, 3.0, 5.6)
    panel(win, f, u, 1.0, 6.6, 9.4)
  }
}

// Apses at the east end: a large central one and two smaller, half-domed.
for (const [cy, r, h] of [[0, 4.0, 9.5], [-5.6, 2.8, 8.6], [5.6, 2.8, 8.6]] as [number, number, number][]) {
  lathe(white, BX1, cy, [[r, 0], [r, h]], 10, -Math.PI / 2, Math.PI / 2)
  lathe(metal, BX1, cy, [[r + 0.15, h], [r * 0.7, h + r * 0.2], [0, h + r * 0.3]], 10, -Math.PI / 2, Math.PI / 2) // low conical roof, as in the photos
  lathe(neon, BX1, cy, [[r + 0.02, h - 0.18], [r + 0.16, h]], 10, -Math.PI / 2, Math.PI / 2)
  for (const a of r > 3 ? [-0.75, 0, 0.75] : [-0.5, 0.5]) {
    const c = Math.cos(a), s = Math.sin(a), o = r + 0.04
    const f: Face = { o: [BX1 + o * c, cy + o * s], t: [-s, c] }
    panel(win, f, 0, r > 3 ? 1.0 : 0.85, 2.6, 5.2, 0)
    panel(win, f, 0, r > 3 ? 1.0 : 0.85, 6.2, 8.6, 0)
  }
}

// ---------------------------------------------------------------------------
// Domes: the central drum and gilded onion; four corner drums with dark
// onions. Onion profile: swelling to 1.25× the drum, pinched to a neck.

function dome(cx: number, cy: number, r: number, z0: number, drumTop: number, top: number, p: Part, windows: number) {
  lathe(white, cx, cy, [[r, z0], [r, drumTop]], 16)
  lathe(white, cx, cy, [[r, drumTop], [r + 0.2, drumTop + 0.15], [r + 0.2, drumTop + 0.4], [r, drumTop + 0.45]], 16)
  const h = top - drumTop - 0.45, b = drumTop + 0.45
  lathe(p, cx, cy, [[r * 1.08, b], [r * 1.25, b + h * 0.22], [r * 1.15, b + h * 0.45], [r * 0.7, b + h * 0.7], [r * 0.22, b + h * 0.9], [r * 0.12, b + h]], 16)
  lathe(gilt, cx, cy, [[r * 0.12, top], [r * 0.12, top + 0.3], [0, top + 0.35]], 6)
  for (let i = 0; i < windows; i++) {
    const a = ((i + 0.5) * 2 * Math.PI) / windows, c = Math.cos(a), s = Math.sin(a), o = r * Math.cos(Math.PI / 16) + 0.03
    panel(win, { o: [cx + o * c, cy + o * s], t: [-s, c] }, 0, Math.min(0.8, r * 0.45), z0 + (drumTop - z0) * 0.18, drumTop - 0.4, 0)
  }
  cross(cx, cy, top + 0.35, r > 2 ? 1.6 : 1.2)
}
const DC: XY = [-1.55, 0.15] // OSM's onion part
dome(DC[0], DC[1], 2.6, WALL, 17.0, 20.6, gilt, 8)
for (const [dx, dy] of [[-4.2, -4.6], [4.2, -4.6], [4.2, 4.6], [-4.2, 4.6]]) dome(DC[0] + dx + 0.6, DC[1] + dy, 1.4, WALL, 15.4, 18.0, onion, 4)

// ---------------------------------------------------------------------------
// The west end: terrace and stair, the narthex, the octagonal bell tower
// with two open tiers and the white tented spire.

const TX = -8.8, TY = -4.6, TR = 2.3 // tower axis (south half of the west end, as the photos from the east show) and half-width
box(white, -11.1, BX0, -7.0, 9.4, 0, 3.0)
// Stair up the south side of the terrace, rising west to the tower, inside the outline.
for (let k = 0; k < 8; k++) {
  const x1 = BX0 - k * 0.575, z = ((k + 1) * 3.0) / 8
  box(white, x1 - 0.575, x1, -9.4, -7.0, 0, z)
}
box(white, -10.6, BX0, -2.3, 6.5, 3.0, 9.0) // narthex, north of the tower
quad(metal, [-10.6, -2.3, 9.0], [BX0, -2.3, 9.0], [BX0, 6.5, 9.0], [-10.6, 6.5, 9.0])
panel(win, { o: [-10.6, 6.5], t: [0, -1] }, 4.4, 1.8, 3.0, 6.6) // west door glazing
const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => {
  const a = ((k + 0.5) * Math.PI) / 4
  return [TX + r * Math.cos(a), TY + r * Math.sin(a), z]
})
function octPrism(p: Part, r: number, z0: number, z1: number) {
  const a = oct(r, z0), b = oct(r, z1)
  for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; quad(p, a[i], a[j], b[j], b[i]) }
}
function octCap(p: Part, r: number, z: number) {
  const a = oct(r, z)
  for (let i = 1; i < 7; i++) tri(p, a[0], a[i], a[i + 1])
}
// Tower: solid shaft from the terrace to 9, then two arcaded tiers, each a ring of arched
// openings, the upper narrower.
octPrism(white, TR, 3.0, 9.9)
panel(onion, { o: [TX + TR * Math.cos(Math.PI / 8) + 0.03, TY], t: [0, 1] }, 0, 1.4, 3.0, 6.4, 0) // the entrance arch
octCap(white, TR + 0.25, 9.9)
for (const [r, z0, z1] of [[TR, 9.9, 13.9], [TR * 0.82, 14.4, 17.4]] as [number, number, number][]) {
  octPrism(white, r, z0, z1)
  const side = 2 * r * Math.sin(Math.PI / 8)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a), o = r * Math.cos(Math.PI / 8) + 0.03
    panel(onion, { o: [TX + o * c, TY + o * s], t: [-s, c] }, 0, side * 0.62, z0 + 0.4, z1 - 0.4, 0) // the open arch, in shadow
  }
  lathe(white, TX, TY, [[r * 1.06, z1], [r * 1.16, z1 + 0.25], [r * 1.16, z1 + 0.5], [r * 0.82, z1 + 0.5]], 8, Math.PI / 8, Math.PI / 8 + 2 * Math.PI)
}
// Tent spire with its round lucarnes, the small gilded onion and cross.
{
  const r0 = TR * 0.8, z0 = 17.9, z1 = 22.4
  const a = oct(r0, z0), b = oct(0.22, z1)
  for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; quad(white, a[i], a[j], b[j], b[i]) }
  for (const [t, rr] of [[0.25, 0.28], [0.55, 0.2]] as [number, number][]) for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 // face centres (the octagon's corners sit at odd eighths)
    const rad = (r0 + (0.22 - r0) * t) * Math.cos(Math.PI / 8) + 0.05, z = z0 + (z1 - z0) * t
    const s = Math.sin(ang), cc = Math.cos(ang), P = (u: number, w: number): V3 => [TX + rad * cc - s * u, TY + rad * s + cc * u, z + w]
    for (let k = 0; k < 6; k++) {
      const q0 = (k * Math.PI) / 3, q1 = ((k + 1) * Math.PI) / 3
      tri(onion, P(0, 0), P(rr * Math.cos(q0), rr * Math.sin(q0)), P(rr * Math.cos(q1), rr * Math.sin(q1)))
    }
  }
  lathe(gilt, TX, TY, [[0.35, 22.3], [0.55, 22.7], [0.45, 23.1], [0.12, 23.5], [0.08, 23.6]], 10)
  cross(TX, TY, 23.6, 1.2)
}

// ---------------------------------------------------------------------------
// Colours: white plaster (pulled to the palette's lightness), dark grey
// metal roofs and arch edges, gold leaf on the central onion and the
// crosses, the four corner onions a blue-black pulled to charcoal; the blue
// lighting of the arch edges as neon in its own colour.
const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.25 : 1)
const parts = [
  { part: white, material: { ...finish('white-plaster', 0xf3efe6), floodlight: flood } },
  { part: metal, material: finish('dark-metal', 0x5c636b) },
  { part: win, material: PALETTE.window },
  { part: gilt, material: { ...finish('gilt', 0xd9b866), floodlight: () => 1 } },
  { part: onion, material: finish('onion-dark', 0x4a4f57) },
  { part: neon, material: finish('neon-blue', 0x8fb6e0) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Catedral Ortodoxa Nuestra Señora de Kazán', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 355, osm: 'way/574597439', height: 24.8,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-catedral-ortodoxa.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
