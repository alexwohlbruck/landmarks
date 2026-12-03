/**
 * Monumento a Antonio Maceo, Plaza de la Revolución, Santiago de Cuba —
 * procedural, CC0-1.0, no textures. Sculpture: bold simple masses.
 * bun generators/santiago-de-cuba-antonio-maceo.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor at the OSM
 * monument node/4988298222 (the statue): -75.815681, 20.038842.
 *
 * Evidence
 * - OSM: node/4988298222 (historic=monument, "Antonio Maceo"); the
 *   memorial's area way/319317949 (historic=monument, not a building); the
 *   plaza way/373164754 to the south. No building or building:part is
 *   mapped under the monument, so `replaces` is empty.
 * - Published: by Alberto Lescay and architect José Antonio Choy, 1991;
 *   the bronze equestrian Maceo 16 m high, with 23 steel machetes rising
 *   from the ground (Wikipedia, "Plaza de la Revolución (Santiago de
 *   Cuba)").
 * - Photos (Wikimedia Commons; looked at, not traced):
 *   from the plaza, Dirk van der Made, CC BY-SA 2.5,
 *     https://commons.wikimedia.org/wiki/File:Antonio_Maceo_monument.jpg,
 *     and https://commons.wikimedia.org/wiki/File:DirkvdM_monumento_antonio_maceo.jpg (CC BY-SA 3.0);
 *   the statue, BluesyPete, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Maceo_Santiago.jpg,
 *     https://commons.wikimedia.org/wiki/File:CubaMaceo_01.JPG.
 *
 * Numbers (estimated from the plaza photos against the published 16 m
 * statue)
 * - Statue: a 2 m granite plinth, the angular rock base, the rearing horse
 *   to about 15 (head west, forelegs raised), the rider with his arm flung
 *   up and west to about 17.
 * - Machetes: 23 blades in a row 14–48 m west of the statue, rising west
 *   at 60–75°, a near-vertical blade crossed by a long one at 47° at the
 *   west end reaching about 25 m, the rest falling to about 10 m toward the
 *   statue (photos). Blade
 *   2.6 m wide, 0.6 m thick (broad, so they read at phone size) (drawn a little thicker than the steel).
 * - The grassy mound and steps are ground and are left to the map.
 *
 * Note for the maintainer: the monument is a 1991 artwork (Lescay); it is
 * drawn as an abstract massing of the landmark, not a copy of the
 * sculpture's surfaces.
 *
 * Night: the statue and blades are floodlit (`_FLOODLIGHT`).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const bronze = new Part(), blade = new Part(), stone = new Part()
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { p.tri(a, b, c); p.tri(a, c, d) }
/** An oriented box: base centre c, axis u (unit, the long direction), across w (unit, horizontal), sizes. */
function obox(p: Part, c: V3, u: V3, w: V3, len: number, wid: number, th: number) {
  const n: V3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]
  const P = (a: number, b: number, d: number): V3 => [c[0] + u[0] * a + w[0] * b + n[0] * d, c[1] + u[1] * a + w[1] * b + n[1] * d, c[2] + u[2] * a + w[2] * b + n[2] * d]
  const hw = wid / 2, ht = th / 2
  const v = [P(0, -hw, -ht), P(0, hw, -ht), P(0, hw, ht), P(0, -hw, ht), P(len, -hw, -ht), P(len, hw, -ht), P(len, hw, ht), P(len, -hw, ht)]
  const faces = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [0, 4, 7, 3]]
  for (const f of faces) {
    const [a, b, cc, d] = f.map((i) => v[i])
    // wind outward: compare with the direction from the box centre
    const m: V3 = [(a[0] + cc[0]) / 2, (a[1] + cc[1]) / 2, (a[2] + cc[2]) / 2]
    const ctr = P(len / 2, 0, 0)
    const e1: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2: V3 = [cc[0] - a[0], cc[1] - a[1], cc[2] - a[2]]
    const nn: V3 = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
    const out = (m[0] - ctr[0]) * nn[0] + (m[1] - ctr[1]) * nn[1] + (m[2] - ctr[2]) * nn[2]
    if (out >= 0) quad(p, a, b, cc, d); else quad(p, d, cc, b, a)
  }
}
const unit = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
const Y: V3 = [0, 1, 0]

// ---------------------------------------------------------------------------
// The statue: angular rock base rising in a sweep, the rearing horse
// (head west), the rider with his right arm flung out.
{
  obox(stone, [-4, 0, 1.0], [1, 0, 0], Y, 10, 7, 2.0) // granite plinth, 2 m
  // The rock sweep the horse rears from: broad tilted slabs.
  obox(bronze, [4.2, 0, 2.6], unit([-0.6, 0, 1]), Y, 8.0, 4.4, 3.2)
  obox(bronze, [2.4, 0, 2.6], unit([-0.3, 0, 1]), Y, 6.4, 4.0, 2.8)
  // Horse: hind legs, a big body rising west at ~45°, neck, head, the
  // raised forelegs reaching forward.
  obox(bronze, [1.6, 0, 2.0], unit([-0.2, 0, 1]), Y, 5.6, 2.4, 2.4) // hind quarters and legs
  obox(bronze, [2.0, 0, 7.0], unit([-1, 0, 1.0]), Y, 7.2, 2.8, 3.2) // body
  obox(bronze, [-2.6, 0, 11.6], unit([-0.5, 0, 1]), Y, 3.6, 1.8, 2.0) // neck
  obox(bronze, [-4.6, 0, 14.4], unit([-1, 0, -0.45]), Y, 2.6, 1.3, 1.5) // head
  for (const s of [-0.7, 0.7]) obox(bronze, [-2.2, s, 10.0], unit([-1, 0, -0.35]), Y, 4.0, 0.8, 0.8) // forelegs, raised
  // Rider: thighs over the body, torso, head, the arm flung up and west,
  // the cloak behind.
  obox(bronze, [0.6, 0, 10.4], unit([-0.15, 0, 1]), Y, 4.2, 2.2, 1.8)
  obox(bronze, [0.0, 0, 14.6], [0, 0, 1], Y, 1.5, 1.1, 1.1)
  obox(bronze, [-0.2, -0.8, 13.6], unit([-1, -0.1, 0.75]), Y, 4.2, 0.7, 0.7) // arm
  obox(bronze, [2.0, 0, 9.6], unit([0.35, 0, 1]), Y, 4.4, 2.6, 0.8) // cloak
}

// ---------------------------------------------------------------------------
// The machetes: 23 blades along the row west of the statue, leaning east.
{
  // Each blade's foot is east of its tip: they rise leaning west, toward
  // the open end of the row (photos from the plaza); at the west end a
  // near-vertical blade crossed by a long one at about 47°.
  const N = 23
  for (let k = 0; k < N; k++) {
    const t = k / (N - 1) // 0 at the west end
    const x = -48 + t * 34 + (k % 2) * 0.5
    const y = ((k * 37) % 7) - 3 // a loose double row
    let len = 23 - t * 13, lean = 60 + 15 * (((k * 13) % 5) / 4) // degrees above the ground
    if (k === 0) { lean = 88; len = 25 }
    if (k === 1) { lean = 47; len = 30 }
    const a = (lean * Math.PI) / 180
    obox(blade, [k === 1 ? x + 14 : x, y, 0.3], unit([-Math.cos(a), 0, Math.sin(a)]), Y, len, 2.6, 0.6)
  }
}

const flood = (_p: V3, n: V3): number => (n[2] > 0.8 ? 0.3 : 1)
const parts = [
  { part: bronze, material: { ...finish('bronze', 0x5a5f58), floodlight: flood } },
  { part: blade, material: { ...finish('machete-steel', 0x8a4c3c), floodlight: flood } },
  { part: stone, material: finish('granite', 0xb9b4ab) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Monumento a Antonio Maceo', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 0, osm: 'node/4988298222', height: 26,
})
const out = new URL('../models/santiago-de-cuba-antonio-maceo.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
