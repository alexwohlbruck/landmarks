/**
 * Palacio de los Capitanes Generales (Museo de la Ciudad), Havana —
 * procedural, CC0-1.0, no textures.
 * bun generators/hav-capitanes-generales.ts
 *
 * Map frame: x east, y north, z up, metres; built in the palace's turned
 * frame. Anchor at the area centroid of OSM relation/161499's outer way
 * 23870828: -82.3502165, 23.1399813. Bearing 339°, the outline's axis: the
 * model's +x face (facing 69°) is the arcaded front on the Plaza de Armas.
 *
 * Evidence
 * - OSM (measured): relation/161499 (building=public, "Museo de la
 *   Ciudad", 3 levels, wikidata Q3844986): outer way/23870828, main block
 *   x -30.7…22.4, y -29.8…30.2, the arcade along the plaza x 22.2…30.4,
 *   y -28.3…28.3; inner way/36735015, the courtyard, x -19…5.7, y -7…12.6.
 * - Published: built 1776–1791 (Wikipedia, "Palacio de los Capitanes
 *   Generales"); baroque, two tall storeys round a courtyard with arcaded
 *   galleries, an arcade on the plaza.
 * - Photos (looked at, not traced):
 *   plaza front, jodastephen (Flickr), CC BY 2.0,
 *     https://www.flickr.com/photos/32781193@N00/6250844435;
 *   inside the arcade, Kurayba (Flickr), CC BY-SA 2.0,
 *     https://www.flickr.com/photos/48503330@N08/4679642535;
 *   the arcade, jodastephen (Flickr), CC BY 2.0,
 *     https://www.flickr.com/photos/32781193@N00/6251374784;
 *   courtyard, Laslovarga, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Palacio_de_los_Capitanes_Generales_-_Laslovarga02.JPG;
 *   courtyard 2024, Josefito123, CC0,
 *     https://commons.wikimedia.org/wiki/File:Palacio_de_los_Capitanes_Generales_La_Habana_20240420_124431.jpg;
 *   plaza front, early 1900s postcard, C. Chapman, public domain,
 *     https://commons.wikimedia.org/wiki/File:Havana_-_The_Palace_01.jpg
 *     (whole front, the raised central parapet).
 *
 * Numbers (estimated from the photos; no measured elevation was found)
 * - Arcade: ten arches on paired-column piers along the 56 m front, 4.2 m
 *   openings, imposts at 5.6, crowns 7.7; the arcade 5.7 m deep (inside
 *   photo); the upper storey carried over it on the OSM line.
 * - Storeys: ground to the belt at 9.3, upper storey with tall balcony
 *   windows 10.6–15.2, cornice 16.4, balustraded parapet to 17.6; the
 *   raised central parapet to 19.5 (postcard).
 * - Courtyard: two storeys of arcaded galleries (courtyard photos).
 *
 * Doubts
 * - The side and back streets (Obispo, O'Reilly, Mercaderes) are drawn
 *   with the front's storeys and windows; no licensed photo of them was
 *   found. The flat roofs are not photographed; drawn grey.
 * - The early postcards show a small turret over the north part; it is not
 *   in recent photos and is left out.
 * - The west wall follows OSM's slight skew; the plaza front is set
 *   straight at x 30.2 (OSM 30.0–30.4).
 *
 * Night: floodlit stone round the plaza (`_FLOODLIGHT` on the stone and
 * trim); the windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]
const stone = new Part(), trim = new Part(), roof = new Part(), win = new Part(), shade = new Part(), ceil = new Part()

function tri(p: Part, a: V3, b: V3, c: V3) { p.tri(a, b, c) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
type Face = { o: XY; t: XY; L: number }
const at = (f: Face, u: number, off: number, z: number): V3 => [f.o[0] + f.t[0] * u + f.t[1] * off, f.o[1] + f.t[1] * u - f.t[0] * off, z]
function panel(p: Part, f: Face, u: number, w: number, z0: number, z1: number, arch = false, off = 0.05) {
  const r = w / 2, sp = arch ? z1 - r : z1
  quad(p, at(f, u - r, off, z0), at(f, u + r, off, z0), at(f, u + r, off, sp), at(f, u - r, off, sp))
  if (arch) for (let k = 0; k < 8; k++) {
    const a0 = (k * Math.PI) / 8, a1 = ((k + 1) * Math.PI) / 8
    tri(p, at(f, u, off, sp), at(f, u + r * Math.cos(a0), off, sp + r * Math.sin(a0)), at(f, u + r * Math.cos(a1), off, sp + r * Math.sin(a1)))
  }
}
function band(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, out: number) {
  const zm = z0 + (z1 - z0) * 0.4
  quad(p, at(f, u0, 0, z0), at(f, u1, 0, z0), at(f, u1, out, zm), at(f, u0, out, zm))
  quad(p, at(f, u0, out, zm), at(f, u1, out, zm), at(f, u1, out, z1), at(f, u0, out, z1))
  quad(p, at(f, u0, out, z1), at(f, u1, out, z1), at(f, u1, 0, z1), at(f, u0, 0, z1))
}
const faceOf = (a: XY, b: XY): Face => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  return { o: a, t: [(b[0] - a[0]) / L, (b[1] - a[1]) / L], L }
}
const bays = (L: number, pitch: number, margin: number) => {
  const n = Math.max(1, Math.round((L - 2 * margin) / pitch))
  return Array.from({ length: n }, (_, k) => margin + ((L - 2 * margin) * (k + 0.5)) / n)
}
function inset(ring: XY[], d: number): XY[] {
  const n = ring.length
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], c = ring[(i + 1) % n]
    const l0 = Math.hypot(p[0] - a[0], p[1] - a[1]), l1 = Math.hypot(c[0] - p[0], c[1] - p[1])
    const n0: XY = [-(p[1] - a[1]) / l0, (p[0] - a[0]) / l0], n1: XY = [-(c[1] - p[1]) / l1, (c[0] - p[0]) / l1]
    const k = 1 + n0[0] * n1[0] + n0[1] * n1[1]
    return [p[0] + (d * (n0[0] + n1[0])) / k, p[1] + (d * (n0[1] + n1[1])) / k]
  })
}
function triangulate(ring: XY[]): [number, number, number][] {
  const idx = ring.map((_, i) => i), out: [number, number, number][] = []
  const area2 = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => area2(a, b, p) > 1e-9 && area2(b, c, p) > 1e-9 && area2(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let clipped = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const ar = area2(ring[i0], ring[i1], ring[i2])
      if (ar <= 1e-9) { if (Math.abs(ar) <= 1e-9) { idx.splice(k, 1); clipped = true; break } continue }
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inside(ring[j], ring[i0], ring[i1], ring[i2]))) continue
      out.push([i0, i1, i2]); idx.splice(k, 1); clipped = true; break
    }
    if (!clipped) throw new Error('triangulation failed')
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

// ---------------------------------------------------------------------------
// Plan (OSM, in the turned frame), counter-clockwise from above.

const OUTER: XY[] = [[-28.9, 29.7], [-30.7, -29.8], [22.2, -29.6], [22.4, -28.3], [30.2, -28.3], [30.2, 27.6], [29.3, 28.3], [22.6, 28.2], [22.1, 30.2]]
const COURT: XY[] = [[-19.1, -6.9], [5.6, -7.2], [5.8, 12.5], [-19.0, 12.7]] // counter-clockwise
const BELT = 9.3, CORN = 16.4, TOP = 17.6
const ARC_Y0 = -28.3, ARC_Y1 = 27.6, ARC_BACK = 24.5, ARC_FRONT = 30.2

// The outer walls, all but the plaza front's ground storey.
const isFront = (a: XY, b: XY) => a[0] > 29.5 && b[0] > 29.5
for (let i = 0; i < OUTER.length; i++) {
  const a = OUTER[i], b = OUTER[(i + 1) % OUTER.length], f = faceOf(a, b)
  const front = isFront(a, b)
  quad(stone, at(f, 0, 0, front ? BELT - 0.6 : 0), at(f, f.L, 0, front ? BELT - 0.6 : 0), at(f, f.L, 0, CORN), at(f, 0, 0, CORN))
  band(trim, f, 0, f.L, BELT - 0.4, BELT, 0.3)
  band(trim, f, 0, f.L, CORN - 0.5, CORN, 0.45)
  // Parapet and its coping (balustrade with urns in the photos).
  quad(trim, at(f, 0, 0, CORN), at(f, f.L, 0, CORN), at(f, f.L, 0, TOP), at(f, 0, 0, TOP))
  if (f.L < 3) continue
  for (const u of bays(f.L, 5.6, 1.6)) {
    // Upper storey: a tall window with its balcony and a carved head.
    panel(trim, f, u, 2.3, 10.2, 15.8, false, 0.03)
    panel(win, f, u, 1.7, 10.6, 15.2, true)
    band(trim, f, u - 1.3, u + 1.3, 10.2, 10.5, 0.6)
    if (!front) {
      panel(win, f, u, 1.5, 2.2, 5.6) // barred ground-floor windows
      panel(win, f, u, 1.1, 6.6, 8.0) // mezzanine lights
    }
  }
}
// Raised central parapet over the plaza front, with the arms (postcard).
{
  const f = faceOf([30.2, -4.5], [30.2, 4.5]), z = TOP
  quad(trim, at(f, 0, 0, z), at(f, f.L, 0, z), at(f, f.L, 0, z + 1.1), at(f, 0, 0, z + 1.1))
  quad(trim, at(f, 1.5, 0, z + 1.1), at(f, f.L - 1.5, 0, z + 1.1), at(f, f.L / 2 + 1.2, 0, z + 1.9), at(f, f.L / 2 - 1.2, 0, z + 1.9))
  const b = faceOf([30.2, 4.5], [29.4, 4.5]), c = faceOf([29.4, -4.5], [30.2, -4.5]), back = faceOf([29.4, 4.5], [29.4, -4.5])
  for (const g of [b, c]) quad(trim, at(g, 0, 0, z), at(g, g.L, 0, z), at(g, g.L, 0, z + 1.1), at(g, 0, 0, z + 1.1))
  quad(trim, at(back, 0, 0, z), at(back, back.L, 0, z), at(back, back.L, 0, z + 1.1), at(back, 0, 0, z + 1.1))
  quad(trim, at(back, 1.5, 0, z + 1.1), at(back, back.L - 1.5, 0, z + 1.1), at(back, back.L / 2 + 1.2, 0, z + 1.9), at(back, back.L / 2 - 1.2, 0, z + 1.9))
  quad(trim, [29.4, -4.5, z + 1.1], [30.2, -4.5, z + 1.1], [30.2, 4.5, z + 1.1], [29.4, 4.5, z + 1.1])
  const disc: V3[] = Array.from({ length: 10 }, (_, k) => at(f, f.L / 2 + 0.9 * Math.cos((k * Math.PI) / 5), 0.06, z + 0.9 + 0.9 * Math.sin((k * Math.PI) / 5)))
  for (let k = 1; k < 9; k++) tri(stone, disc[0], disc[k], disc[k + 1])
}

// ---------------------------------------------------------------------------
// The arcade on the plaza: ten round arches on paired-column piers, the
// spandrel wall over them carrying the upper storey, the timber ceiling,
// and the back wall with its doors and windows.

{
  const n = 10, L = ARC_Y1 - ARC_Y0, pitch = L / n, open = 4.2, r = open / 2, imp = 5.6, top = BELT - 0.6
  const f: Face = { o: [ARC_FRONT, ARC_Y0], t: [0, 1], L }
  for (let k = 0; k < n; k++) {
    const c = pitch * (k + 0.5)
    // Spandrel: fan between the arch and the band above.
    const seg = 8
    for (let s = 0; s < seg; s++) {
      const t0 = Math.PI - (s * Math.PI) / seg, t1 = Math.PI - ((s + 1) * Math.PI) / seg
      const A0 = at(f, c + r * Math.cos(t0), 0, imp + r * Math.sin(t0)), A1 = at(f, c + r * Math.cos(t1), 0, imp + r * Math.sin(t1))
      const T0 = at(f, c - pitch / 2 + (pitch * s) / seg, 0, top), T1 = at(f, c - pitch / 2 + (pitch * (s + 1)) / seg, 0, top)
      quad(stone, A0, A1, T1, T0)
      // The arch's underside, back into the arcade.
      const I0 = at(f, c + r * Math.cos(t0), -1.0, imp + r * Math.sin(t0)), I1 = at(f, c + r * Math.cos(t1), -1.0, imp + r * Math.sin(t1))
      quad(trim, A1, A0, I0, I1)
    }
    // Edge triangles from the impost line down to the arch spring.
    quad(stone, at(f, c - pitch / 2, 0, imp), at(f, c - r, 0, imp), at(f, c - r, 0, imp + 0.001), at(f, c - pitch / 2, 0, top))
    quad(stone, at(f, c + r, 0, imp), at(f, c + pitch / 2, 0, imp), at(f, c + pitch / 2, 0, top), at(f, c + r, 0, imp + 0.001))
    // Back wall: a door in every other bay, a window in the rest.
    const g: Face = { o: [ARC_BACK, ARC_Y0], t: [0, 1], L }
    if (k % 2 === 1) panel(win, g, c, 1.6, 1.8, 5.0)
  }
  // Piers: paired columns as a solid pier with a trim capital band.
  for (let k = 0; k <= n; k++) {
    const u = pitch * k
    const u0 = k === 0 ? 0 : u - (pitch - open) / 2, u1 = k === n ? L : u + (pitch - open) / 2
    const y0 = ARC_Y0 + u0, y1 = ARC_Y0 + u1, x0 = ARC_FRONT - 1.0, x1 = ARC_FRONT
    quad(stone, [x1, y0, 0], [x1, y1, 0], [x1, y1, imp], [x1, y0, imp])
    quad(stone, [x0, y1, 0], [x0, y0, 0], [x0, y0, imp], [x0, y1, imp])
    quad(stone, [x0, y0, 0], [x1, y0, 0], [x1, y0, imp], [x0, y0, imp])
    quad(stone, [x1, y1, 0], [x0, y1, 0], [x0, y1, imp], [x1, y1, imp])
    quad(trim, [x1 + 0.2, y0 - 0.2, imp - 0.4], [x1 + 0.2, y1 + 0.2, imp - 0.4], [x1, y1, imp], [x1, y0, imp])
  }
  // Inner face of the spandrel wall and the ceiling (timber, teal-green).
  quad(stone, [ARC_FRONT - 1.0, ARC_Y1, imp], [ARC_FRONT - 1.0, ARC_Y0, imp], [ARC_FRONT - 1.0, ARC_Y0, top], [ARC_FRONT - 1.0, ARC_Y1, top])
  quad(ceil, [ARC_BACK, ARC_Y1, top], [ARC_FRONT - 1.0, ARC_Y1, top], [ARC_FRONT - 1.0, ARC_Y0, top], [ARC_BACK, ARC_Y0, top])
  // Back wall of the arcade, and its ends.
  quad(shade, [ARC_BACK, ARC_Y0, 0], [ARC_BACK, ARC_Y1, 0], [ARC_BACK, ARC_Y1, top], [ARC_BACK, ARC_Y0, top]) // in the arcade's shade
  quad(stone, [ARC_BACK, ARC_Y1, 0], [ARC_FRONT, ARC_Y1, 0], [ARC_FRONT, ARC_Y1, top], [ARC_BACK, ARC_Y1, top])
  quad(stone, [ARC_FRONT, ARC_Y0, 0], [ARC_BACK, ARC_Y0, 0], [ARC_BACK, ARC_Y0, top], [ARC_FRONT, ARC_Y0, top])
}

// ---------------------------------------------------------------------------
// Courtyard: walls facing in, two storeys of arcaded galleries.

for (let i = 0; i < COURT.length; i++) {
  // Walk the court clockwise so the faces look into it.
  const a = COURT[(i + 1) % COURT.length], b = COURT[i], f = faceOf(a, b)
  quad(stone, at(f, 0, 0, 0), at(f, f.L, 0, 0), at(f, f.L, 0, CORN), at(f, 0, 0, CORN))
  band(trim, f, 0, f.L, 8.4, 8.8, 0.3)
  for (const u of bays(f.L, 4.0, 0.6)) {
    panel(shade, f, u, 3.0, 0, 6.6, true)
    panel(shade, f, u, 3.0, 9.4, 14.8, true)
  }
}

// Flat roofs behind the parapet, round the court (keyhole polygon).
{
  const O = inset(OUTER, 0.4), H = [...COURT].reverse()
  let bi = 0, bj = 0, best = Infinity
  O.forEach((p, i) => H.forEach((q, j) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < best) { best = d; bi = i; bj = j } }))
  const ring: XY[] = [...O.slice(0, bi + 1), ...H.slice(bj), ...H.slice(0, bj + 1), O[bi], ...O.slice(bi + 1)]
  // Nudge the duplicated bridge points apart a hair so ear clipping stays simple.
  const z = CORN + 0.2
  for (const [a, b, c] of triangulate(ring)) tri(roof, [...ring[a], z], [...ring[b], z], [...ring[c], z])
  // Inner face of the parapet.
  for (let i = 0; i < O.length; i++) {
    const a = O[(i + 1) % O.length], b = O[i]
    quad(trim, [...a, z] as V3, [...b, z] as V3, [...b, TOP] as V3, [...a, TOP] as V3)
    quad(trim, [...OUTER[i], TOP] as V3, [...OUTER[(i + 1) % OUTER.length], TOP] as V3, [...a, TOP] as V3, [...b, TOP] as V3)
  }
  // Court walls' tops.
  for (let i = 0; i < COURT.length; i++) {
    const a = COURT[i], b = COURT[(i + 1) % COURT.length]
    quad(stone, [...b, CORN] as V3, [...a, CORN] as V3, [...a, z] as V3, [...b, z] as V3)
  }
}

// ---------------------------------------------------------------------------
// Colours from the daylight photos: the coral limestone reads a warm
// grey-ochre, pulled to the palette's lightness; carved frames and the
// parapet paler; flat roofs grey; the arcade's timber ceiling the teal-green
// of the galleries; gallery and door openings in shadow.
const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: stone, material: { ...finish('havana-coral', 0xddd2bd), floodlight: flood } },
  { part: trim, material: { ...finish('havana-coral-trim', 0xe9dfcb), floodlight: flood } },
  { part: roof, material: PALETTE.roof },
  { part: win, material: PALETTE.window },
  { part: shade, material: finish('gallery-shade', 0x77706a) },
  { part: ceil, material: finish('ceiling-teal', 0x5f8a85) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Palacio de los Capitanes Generales', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 339, osm: 'relation/161499', height: 19.5,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-capitanes-generales.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
