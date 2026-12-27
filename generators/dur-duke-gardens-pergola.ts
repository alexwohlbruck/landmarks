/**
 * Cindy Brodhead Pergola, the wisteria pergola at the head of the Terrace
 * Gardens, Sarah P. Duke Gardens, Durham, North Carolina. Designed by the
 * landscape architect Ellen Biddle Shipman, built 1938-39, restored 2014.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-duke-gardens-pergola.ts
 *
 * Writes the low model and the detail model. The front (+y) faces down the
 * terraces; the catalog's bearing turns it to 297 degrees. z = 0 is the foot
 * of the front steps.
 *
 * NOT IN OSM: no building or structure is mapped here (OSM API, December
 * 2026), so the placement replaces nothing and its position comes from the
 * aerials (+/- 0.4 m).
 * NOT MODELLED: the wisteria, which is planting, and the walk, its low walls
 * and the round patio behind, which are the garden's ground.
 *
 * PLAN, from NC OneMap aerials, 2016-19 above all, when the frame stood bare:
 *   a regular octagon 4.5 m from centre to post, one flat side to the steps;
 *   three rafter bays a side. The posts' spacing in the photos agrees.
 * HEIGHTS (no lidar; none published), scaled from the 3.44 m between posts:
 *   ring beam 3.05 above the floor (2009 photo, rear posts; +/- 0.15), 0.5
 *   deep; peak 2.1 above the beam (2022 photo; +/- 0.2); posts 0.22 square;
 *   ten risers of 0.16 (2009 and 2010 photos, counted; +/- 1), foot of the
 *   stair 7.1 from the centre (aerials).
 * ESTIMATED: the second ring of the roof, the stair rails' flare, bench sizes.
 *   The two piers at the back are placed from the 2009 view of the walk.
 * IRON: painted taupe grey, so not bare metal.
 *
 * PHOTOS (evidence):
 *   "love the wisteria on the pergola!" (3476744434), radical.librarian, CC BY 2.0, https://www.flickr.com/photos/radical_librarian/3476744434/
 *   LP--duke-gardens-wisteria (15032939953), Louise Python, CC BY 2.0, https://www.flickr.com/photos/louisepython/15032939953/
 *   LP--duke-gardens-wisteria (2) (15281824330), Louise Python, CC BY 2.0, https://www.flickr.com/photos/louisepython/15281824330/
 *   Another Bride Getting Pics at the Gazebo (5193031052), Ivy Dawned, CC BY-SA 2.0, https://www.flickr.com/photos/ivydawned/5193031052/
 *   Sarah P. Duke Gardens (4079301288), Dave Crosby, CC BY-SA 2.0, https://www.flickr.com/photos/wikidave/4079301288/
 *   Looking towards the pergola at the Sarah P. Duke Gardens Historic Terraces.jpg, Gaurav, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Looking_towards_the_pergola_at_the_Sarah_P._Duke_Gardens_Historic_Terraces.jpg
 *   NC OneMap orthoimagery, free and unrestricted use.
 * LOOK-ONLY: Sarah P. Duke Gardens Pergola in the Snow, Duke University
 *   Archives, CC BY-NC-SA 2.0, https://www.flickr.com/photos/dukeyearlook/11207084063/
 * HISTORY: https://gardens.duke.edu/pergola/
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { box } from './dur-11foot8-bridge'

type P2 = [number, number]
const R = 4.5, FLOOR = 1.6, STEPS = 10, RISE = FLOOR / STEPS, TREAD = 0.3
const POST = 0.22, BEAM0 = FLOOR + 3.05, BEAM1 = BEAM0 + 0.5, APEX = BEAM1 + 2.1
const rad = (d: number) => (d * Math.PI) / 180
/** Corner k of the octagon at radius r: flat faces to the front (+y) and back. */
const corner = (k: number, r = R): P2 => [r * Math.cos(rad(22.5 + 45 * k)), r * Math.sin(rad(22.5 + 45 * k))]
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

const RUN = (STEPS - 1) * TREAD + 0.3
/** Half the width between the stair rails, t from the posts (0) to the newels (1): close to straight, then flaring at the foot. */
const railX = (t: number) => corner(1)[0] + 0.25 * t + 0.95 * t ** 5

/** A straight bar of w (across, level) by h (its other way), from a to b, with open ends. */
function bar(p: Part, a: V3, b: V3, w: number, h: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t = d.map(v => v / l) as V3
  const flat = Math.hypot(t[0], t[1])
  const s: V3 = flat > 1e-3 ? [t[1] / flat, -t[0] / flat, 0] : [1, 0, 0]
  const u: V3 = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]]
  const at = (o: V3, i: number, j: number): V3 => [0, 1, 2].map(k => o[k] + s[k] * i * w / 2 + u[k] * j * h / 2) as V3
  const ring: P2[] = [[1, -1], [1, 1], [-1, 1], [-1, -1]]
  for (let k = 0; k < 4; k++) { const [i, j] = ring[k], [m, n] = ring[(k + 1) % 4]; p.quad(at(a, i, j), at(a, m, n), at(b, m, n), at(b, i, j)) }
}

function build(fine: boolean) {
  const iron = new Part(), wall = new Part(), pale = new Part()
  const oct = (r: number, z: number) => Array.from({ length: 8 }, (_, k) => [...corner(k, r), z] as V3)

  // Stone podium with a pale coping, and the flagged floor.
  wall.loft([oct(R + 0.2, 0), oct(R + 0.2, FLOOR - 0.16)])
  pale.loft([oct(R + 0.28, FLOOR - 0.16), oct(R + 0.28, FLOOR)])
  pale.cap(oct(R + 0.28, FLOOR), true)
  { const a = oct(R + 0.2, FLOOR - 0.16), b = oct(R + 0.28, FLOOR - 0.16); for (let k = 0; k < 8; k++) { const j = (k + 1) % 8; pale.quad(b[k], a[k], a[j], b[j]) } }

  // Front steps, each wider than the one above.
  const y0 = corner(1, R + 0.28)[1], half = (i: number) => railX(Math.max(0, i * TREAD - 0.12) / RUN) + 0.1
  for (let i = 1; i < STEPS; i++) box(pale, -half(i), half(i), y0 + (i - 1) * TREAD - (i === 1 ? 0.1 : 0), y0 + i * TREAD, 0, FLOOR - i * RISE, { s: false, bottom: false })

  // Eight posts: four corner slats and one on each face, tied by small bands; low, one square shaft.
  for (let k = 0; k < 8; k++) {
    const [x, y] = corner(k), a = rad(22.5 + 45 * k), c = Math.cos(a), s = Math.sin(a), h = POST / 2
    const at = (u: number, v: number, z: number): V3 => [x + u * c - v * s, y + u * s + v * c, z]
    const shaft = (u: number, v: number, w: number, z0: number, z1: number, cap: boolean) => {
      const q = (z: number) => [at(u - w, v - w, z), at(u + w, v - w, z), at(u + w, v + w, z), at(u - w, v + w, z)]
      iron.loft([q(z0), q(z1)])
      if (cap) { iron.cap(q(z1), true); iron.cap(q(z0), false) }
    }
    if (!fine) { shaft(0, 0, h, FLOOR, BEAM0, false); continue }
    for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) if (u || v) shaft(u * (h - 0.03), v * (h - 0.03), 0.03, FLOOR + 0.1, BEAM0 - 0.08, false)
    for (const z of [0.75, 1.55, 2.35]) shaft(0, 0, h - 0.045, FLOOR + z, FLOOR + z + 0.05, true)
    shaft(0, 0, h + 0.03, FLOOR, FLOOR + 0.1, true)
    shaft(0, 0, h + 0.04, BEAM0 - 0.08, BEAM0, true)
  }

  // The ring beam: a deep board below and above, thin louvres between.
  const boards: P2[] = fine ? [[0, 0.13], [0.19, 0.045], [0.275, 0.045], [0.36, 0.045], [0.445, 0.055]] : [[0, 0.5]]
  for (const [z, t] of boards) {
    const lo = BEAM0 + z, hi = lo + t, o = oct(R + 0.14, lo), O = oct(R + 0.14, hi), i = oct(R - 0.14, lo), I = oct(R - 0.14, hi)
    for (let k = 0; k < 8; k++) { const j = (k + 1) % 8; iron.quad(o[k], o[j], O[j], O[k]); iron.quad(i[j], i[k], I[k], I[j]); iron.quad(o[j], o[k], i[k], i[j]); iron.quad(O[k], O[j], I[j], I[k]) }
  }

  // The open roof: hips, rafters between them, and rings across.
  const top: V3 = [0, 0, APEX], eave = oct(R + 0.05, BEAM1 + 0.03)
  const rings = fine ? [0.33, 0.66] : [0.45], per = fine ? 3 : 1
  for (let k = 0; k < 8; k++) for (let m = 0; m < per; m++) {
    const e = mix(eave[k], eave[(k + 1) % 8], m / per), w = m ? 0.07 : fine ? 0.1 : 0.14, end = m ? 0.93 : 1
    bar(iron, e, mix(e, top, end), w, m ? 0.07 : 0.12)
  }
  for (const t of rings) for (let k = 0; k < 8; k++) bar(iron, mix(eave[k], top, t), mix(eave[(k + 1) % 8], top, t), fine ? 0.05 : 0.11, 0.06)
  // The boss at the peak, with its short finial.
  const hub = (r: number, z: number) => Array.from({ length: 8 }, (_, k) => [...corner(k, r), z] as V3)
  iron.loft([hub(0.16, APEX - 0.1), hub(0.16, APEX + 0.08), hub(0.05, APEX + 0.14), hub(0.03, APEX + 0.42)]); iron.cap(hub(0.03, APEX + 0.42), true); iron.cap(hub(0.16, APEX - 0.1), false)

  // Railings on the six closed sides: a panel crossed corner to corner with a ring at its heart.
  const top0 = FLOOR + 0.95
  for (const k of [0, 2, 3, 4, 6, 7]) {
    const a = corner(k), b = corner((k + 1) % 8)
    const at = (t: number, z: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z]
    const r = (t0: number, z0: number, t1: number, z1: number, w = 0.04) => bar(iron, at(t0, z0), at(t1, z1), w, w)
    const lo = FLOOR + 0.1, hi = top0
    if (!fine) { r(0.04, hi, 0.96, hi, 0.09); r(0.04, lo + 0.05, 0.96, lo + 0.05, 0.08); r(0.06, lo, 0.94, hi, 0.07); r(0.06, hi, 0.94, lo, 0.07); continue }
    r(0.03, hi, 0.97, hi, 0.05); r(0.03, lo, 0.97, lo); r(0.03, hi - 0.1, 0.97, hi - 0.1, 0.03)
    for (const t of [0.05, 0.16, 0.22, 0.5, 0.78, 0.84, 0.95]) r(t, lo, t, hi, 0.03)
    const top1 = hi - 0.1, zc = (lo + top1) / 2
    r(0.22, lo, 0.78, top1, 0.03); r(0.22, top1, 0.78, lo, 0.03); r(0.22, zc, 0.78, zc, 0.03)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    for (let i = 0; i < 8; i++) { const c = (n: number): [number, number] => [0.5 + (0.13 / L) * Math.cos(rad(45 * n)), zc + 0.13 * Math.sin(rad(45 * n))]; r(...c(i), ...c(i + 1), 0.03) }
  }

  // The stair rails, sweeping down and out from the front posts to a newel.
  const y1 = corner(1)[1]
  for (const s of [-1, 1]) {
    const plan = (t: number): P2 => [s * railX(t), y1 + (RUN + 0.2) * (t - 0.06 * t ** 5)]
    const step = (t: number) => { const n = Math.ceil((plan(t)[1] - y0) / TREAD); return n >= STEPS ? 0 : FLOOR - Math.max(0, n) * RISE }
    const rail = (t: number): V3 => [...plan(t), 0.92 + FLOOR * (1 - t) ** 1.2]
    const ts = fine ? [0, 0.15, 0.3, 0.45, 0.6, 0.7, 0.8, 0.87, 0.94, 1] : [0, 0.4, 0.7, 0.87, 1]
    for (let i = 1; i < ts.length; i++) bar(iron, rail(ts[i - 1]), rail(ts[i]), fine ? 0.055 : 0.1, fine ? 0.055 : 0.1)
    const m = fine ? 24 : 5
    for (let i = 1; i <= m; i++) { const q = rail(i / m), w = i === m ? 0.06 : fine ? 0.025 : 0.055; bar(iron, [q[0], q[1], step(i / m)], [q[0], q[1], q[2] + (i === m ? 0.12 : 0)], w, w) }
  }

  // The rubble piers either side of the way in from the round patio behind.
  for (const s of [-1, 1]) {
    const x = s * 2.35, y = -5.75
    box(wall, x - 0.5, x + 0.5, y - 0.42, y + 0.42, 0, FLOOR + 0.85, { top: false, bottom: false })
    box(pale, x - 0.58, x + 0.58, y - 0.5, y + 0.5, FLOOR + 0.85, FLOOR + 0.98, {})
  }

  // Slatted benches along the two side railings.
  if (fine) for (const s of [-1, 1]) {
    const x = s * (corner(0)[0] - 0.35)
    for (let i = 0; i < 4; i++) bar(iron, [x - s * 0.13 * i, -1.05, FLOOR + 0.44], [x - s * 0.13 * i, 1.05, FLOOR + 0.44], 0.09, 0.03)
    for (let i = 0; i < 4; i++) bar(iron, [x + s * (0.07 + 0.03 * i), -1.05, FLOOR + 0.54 + 0.11 * i], [x + s * (0.07 + 0.03 * i), 1.05, FLOOR + 0.54 + 0.11 * i], 0.03, 0.08)
    for (const y of [-0.95, 0.95]) { bar(iron, [x + s * 0.05, y, FLOOR], [x + s * 0.16, y, FLOOR + 0.95], 0.05, 0.05); bar(iron, [x - s * 0.42, y, FLOOR], [x - s * 0.42, y, FLOOR + 0.62], 0.05, 0.05); bar(iron, [x + s * 0.08, y, FLOOR + 0.62], [x - s * 0.44, y, FLOOR + 0.62], 0.05, 0.04) }
  }

  return [
    { part: iron, material: finish('taupe-iron', 0xa5a394, 0.7) },
    { part: wall, material: finish('duke-rubble', 0xa89d8d, 0.9) },
    { part: pale, material: finish('sandstone-steps', 0xd6ccb4) },
  ]
}

for (const fine of [false, true]) {
  const parts = build(fine), glb = writeGlb('Cindy Brodhead Pergola, Sarah P. Duke Gardens', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres, origin at ground' })
  const file = `dur-duke-gardens-pergola${fine ? '.detail' : ''}.glb`
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  console.log(`${file}: ${parts.reduce((s, { part }) => s + part.triangles, 0)} triangles, ${glb.length} bytes; ${parts.map(p => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
}
