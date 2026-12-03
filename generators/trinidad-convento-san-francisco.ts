/**
 * Convento de San Francisco de Asís (Museo Nacional de la Lucha contra
 * Bandidos), Trinidad — procedural, CC0-1.0, no textures.
 * bun generators/trinidad-convento-san-francisco.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 343°, the outline's
 * axis. Anchor at the area centroid of OSM relation/1516044's outer way
 * 106296398: -79.9850021, 21.8062873. The model's -y side (163°) is the
 * front on Calle Echerri, where the museum entrance (OSM node) and the bell
 * tower stand.
 *
 * Evidence
 * - OSM (measured): relation/1516044 (building, 2 levels): outer way
 *   106296398, x -16.6…17, y -32.1…29.8; inner way 106296400, the
 *   cloister, x -8.4…6.4, y -19.4…15.3.
 * - Published: the convent's church was rebuilt 1813; the bell tower
 *   (1925) is the skyline symbol of Trinidad (Wikipedia, "Trinidad, Cuba").
 * - Photos (Wikimedia Commons; looked at, not traced):
 *   tower and convent from above, Maesi64, CC0,
 *     https://commons.wikimedia.org/wiki/File:Iglesia_y_Convento_de_San_Francisco_-_Trinidad_-_01.jpg,
 *     https://commons.wikimedia.org/wiki/File:Iglesia_y_Convento_de_San_Francisco_-_Trinidad_-_03.jpg;
 *   from the street, Chris Brown, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:San_Francisco_de_Asis_(Trinidad,_Cuba).jpg;
 *   from the plaza, Ji-Elle, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Trinidad-Iglesia_San_Francisco.jpg.
 *
 * Numbers (estimated from the photos against the 9.5 m two-storey ranges)
 * - Ranges: two storeys to 9.5, a balustrade with urns, tile roofs inside.
 * - Tower: 7.8 m square shaft to 16 with its oculus; stepped stages to 21.5,
 *   26 and 29.5, each with an arched opening per face (the third with the
 *   clock); the low maroon-red cap to 32.3, lantern and cross to 34.2. The
 *   tower's position at the front's east end is placed from the photos.
 * Colours: yellow walls with white pilasters and cornices (the photos;
 *   older photos show it pale green).
 *
 * Night: floodlit (`_FLOODLIGHT`); windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]
const wall = new Part(), white = new Part(), win = new Part(), tile = new Part(), red = new Part()
function tri(p: Part, a: V3, b: V3, c: V3, n?: V3[]) { p.tri(a, b, c, undefined, undefined, undefined, n) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
/** A panel on a face a→b (outside on the right), s along from a; arched or square. */
function panel(p: Part, a: XY, b: XY, s: number, w: number, z0: number, z1: number, arch: boolean, off = 0.05) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const P = (u: number, z: number): V3 => [a[0] + t[0] * (s + u) + n[0] * off, a[1] + t[1] * (s + u) + n[1] * off, z]
  const r = w / 2, sp = arch ? z1 - r : z1
  quad(p, P(-r, z0), P(r, z0), P(r, sp), P(-r, sp))
  if (arch) for (let k = 0; k < 8; k++) {
    const a0 = (k * Math.PI) / 8, a1 = ((k + 1) * Math.PI) / 8
    tri(p, P(0, sp), P(r * Math.cos(a0), sp + r * Math.sin(a0)), P(r * Math.cos(a1), sp + r * Math.sin(a1)))
  }
}
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], seg = 12) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const nr = z1 - z0, nz = r0 - r1, l = Math.hypot(nr, nz) || 1
    for (let i = 0; i < seg; i++) {
      const a0 = (i * 2 * Math.PI) / seg, a1 = ((i + 1) * 2 * Math.PI) / seg
      const n0: V3 = [(Math.cos(a0) * nr) / l, (Math.sin(a0) * nr) / l, nz / l], n1: V3 = [(Math.cos(a1) * nr) / l, (Math.sin(a1) * nr) / l, nz / l]
      const P = (r: number, z: number, a: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
      if (r1 < 1e-6) tri(p, P(r0, z0, a0), P(r0, z0, a1), P(0, z1, 0), [n0, n1, [0, 0, 1]])
      else { tri(p, P(r0, z0, a0), P(r0, z0, a1), P(r1, z1, a1), [n0, n1, n1]); tri(p, P(r0, z0, a0), P(r1, z1, a1), P(r1, z1, a0), [n0, n1, n0]) }
    }
  }
}

// ---------------------------------------------------------------------------
// The ranges round the cloister: OSM outer and inner rings.
const OUT: XY[] = [[17.0, 29.0], [-9.5, 29.7], [-16.1, 29.8], [-16.2, 21.1], [-16.4, -8.1], [-16.6, -22.4], [-16.5, -32.1], [5.5, -28.3], [16.9, -26.6]]
const IN: XY[] = [[5.3, 15.0], [-8.3, 15.3], [-8.5, -19.4], [6.4, -17.5]] // clockwise from above (faces look into the court)
const H = 9.5
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  quad(wall, [...a, 0], [...b, 0], [...b, H], [...a, H])
  quad(white, [...a, H], [...b, H], [...b, H + 1.0], [...a, H + 1.0]) // cornice and balustrade
  const n = Math.round(L / 4.2)
  for (let k = 0; k < n; k++) {
    const s = ((k + 0.5) * L) / n
    panel(win, a, b, s, 1.3, 1.0, 3.8, false)
    panel(win, a, b, s, 1.3, 5.6, 8.2, false)
  }
}
for (let i = 0; i < IN.length; i++) {
  const a = IN[i], b = IN[(i + 1) % IN.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  quad(wall, [...a, 0], [...b, 0], [...b, H], [...a, H])
  const n = Math.round(L / 3.4)
  for (let k = 0; k < n; k++) {
    panel(win, a, b, ((k + 0.5) * L) / n, 2.0, 0, 3.6, true) // cloister arcades, in shade
    panel(win, a, b, ((k + 0.5) * L) / n, 2.0, 5.0, 8.4, true)
  }
}
// Tile roofs: a lean-to on each range, sloping in to the cloister.
for (let i = 0; i < 4; i++) {
  const o0 = [OUT[0], OUT[2], OUT[6], OUT[8]][i], o1 = [OUT[2], OUT[6], OUT[8], OUT[0]][i]
  const i0 = [IN[0], IN[1], IN[2], IN[3]][i], i1 = [IN[1], IN[2], IN[3], IN[0]][i]
  quad(tile, [...o0, H + 2.2], [...o1, H + 2.2], [...i1, H] as V3, [...i0, H] as V3)
}
// Front wall's curved gable over the old church (the photos' bell-shaped
// parapet between the street front and the tower).
{
  const a: XY = OUT[6], b: XY = OUT[7], L = Math.hypot(b[0] - a[0], b[1] - a[1]), mid = L * 0.38
  const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const P = (s: number, z: number): V3 => [a[0] + t[0] * s + n[0] * 0.02, a[1] + t[1] * s + n[1] * 0.02, z]
  const prof: [number, number][] = [[-5, 0], [-4.2, 1.2], [-2.6, 1.5], [-1.6, 3.0], [0, 3.6], [1.6, 3.0], [2.6, 1.5], [4.2, 1.2], [5, 0]]
  for (let k = 0; k < prof.length - 1; k++) quad(white, P(mid + prof[k][0], H + 1), P(mid + prof[k + 1][0], H + 1), P(mid + prof[k + 1][0], H + 1 + prof[k + 1][1]), P(mid + prof[k][0], H + 1 + prof[k][1]))
  panel(win, a, b, mid, 2.2, 0, 4.2, true, 0.06) // the church door
}

// ---------------------------------------------------------------------------
// The bell tower at the front's east end.
{
  const cx = 12.6, cy = -23.2
  const stages: [number, number, number][] = [[3.9, 0, 16], [3.3, 16.6, 21.5], [2.9, 22.1, 26], [2.4, 26.6, 29.5]]
  stages.forEach(([h, z0, z1], i) => {
    box(wall, cx - h, cx + h, cy - h, cy + h, z0, z1, null)
    box(white, cx - h - 0.3, cx + h + 0.3, cy - h - 0.3, cy + h + 0.3, z1, z1 + 0.6)
    for (const [x, y] of [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]]) box(white, x - 0.35, x + 0.35, y - 0.35, y + 0.35, Math.max(z0, H + 1), z1, null) // white corner pilasters
    const faces: [XY, XY][] = [[[cx - h, cy - h], [cx + h, cy - h]], [[cx + h, cy - h], [cx + h, cy + h]], [[cx + h, cy + h], [cx - h, cy + h]], [[cx - h, cy + h], [cx - h, cy - h]]]
    for (const [a, b] of faces) {
      if (i === 0) { panel(white, a, b, h, 1.6, 12.6, 14.2, false, 0.04); panel(win, a, b, h, 1.0, 12.9, 13.9, false, 0.07) } // oculus frame
      if (i === 1) panel(win, a, b, h, 2.1, 17.3, 20.9, true)
      if (i === 2) panel(win, a, b, h, 1.9, 22.7, 25.5, true)
      if (i === 3) panel(white, a, b, h, 1.4, 27.4, 28.8, false, 0.06) // the clock
    }
  })
  // Urns on the balustrade round the shaft's foot (Maesi64's photo), as
  // small blocks.
  for (const [x, y] of [[cx - 4.4, cy - 4.4], [cx + 4.4, cy - 4.4], [cx + 4.4, cy + 4.4], [cx - 4.4, cy + 4.4]]) box(white, x - 0.3, x + 0.3, y - 0.3, y + 0.3, H + 1, H + 2.2)
  lathe(white, cx, cy, [[2.5, 30.1], [2.6, 30.3], [2.2, 30.4]], 12)
  lathe(red, cx, cy, [[2.2, 30.4], [2.05, 31.2], [1.5, 31.9], [0.6, 32.25], [0.3, 32.3]], 12)
  lathe(white, cx, cy, [[0.4, 32.2], [0.4, 32.8], [0.55, 32.95], [0, 33.1]], 8)
  box(white, cx - 0.08, cx + 0.08, cy - 0.08, cy + 0.08, 33.1, 34.2)
  box(white, cx - 0.35, cx + 0.35, cy - 0.08, cy + 0.08, 33.7, 33.85)
}

const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: wall, material: { ...finish('sanfrancisco-yellow', 0xf0d58f), floodlight: flood } },
  { part: white, material: { ...finish('white-trim', 0xfbf6ea), floodlight: flood } },
  { part: win, material: PALETTE.window },
  { part: tile, material: PALETTE.terracotta },
  { part: red, material: { ...finish('maroon-dome', 0xa85a58), floodlight: flood } },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Convento de San Francisco de Asís', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 343, osm: 'relation/1516044', height: 34.2,
})
const out = new URL('../models/trinidad-convento-san-francisco.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
