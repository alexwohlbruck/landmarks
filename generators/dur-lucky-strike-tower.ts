/**
 * Lucky Strike Water Tower, American Tobacco Campus, Durham, NC (way/117148486).
 *
 * A white steel water tower of about 1930 with the Lucky Strike roundel painted
 * on two opposite sides of its tank, over the canopied stage in the middle of
 * the old cigarette factory. The sign is the landmark, so both models letter it
 * in its real letterforms (the owner asked for real signs in this batch, which
 * goes beyond "Famous signs" in STYLE.md). This file also holds the helpers that
 * paint flat shapes on a cylinder; dur-lucky-strike-smokestack.ts imports them.
 *
 * Published: National Register nomination DH1872, American Tobacco Company
 *   Manufacturing Plant (https://files.nc.gov/ncdcr/nr/DH1872.pdf), item S-3:
 *   "Water Tower, ca. 1930. Cylindrical 100,000 gallon metal water tank with
 *   conical cap, raised 150 feet on steel legs; painted white with Lucky Strike
 *   logo."
 * Heights: a joint camera fit of four photos (1, 2, 3 and 4 below; 2-4 px rms at
 *   1280 px), scaled by the leg spacing in the aerials (12.9 m) and the distance
 *   to the smokestack, not by the published height. It puts the bottom of the
 *   tank 46 m (151 ft) above the pedestals, and its tank holds about 94,000
 *   gallons, so both published figures agree with it. Error about 3%.
 *   Measured so: balcony 50.2, eaves 57.9, apex 60.9, finial 61.3, strut rings at
 *   21.1, 30.8 and 40.3, canopy about 11 (+-0.7).
 * Plan: OSM outline (the stage canopy) and NC OneMap aerials of 2010, 2012-15,
 *   2020-23 and the latest: legs on a 12.9 m square, 1.7 m north-east of the
 *   canopy's centre.
 * Sign: traced from photo 1, unrolled from the tank with a camera fit: rings of
 *   1.68, 1.97, 2.21 and 2.30 m radius. Four photos agree that it faces 5.7
 *   degrees off the legs' axis, to 207 and, from photo 4, 27 degrees. Photos 5 and 6
 *   show the tank blank between them. The two signs look the same; only photos of
 *   the south-western one are close enough to trace.
 * Night: photos 7 and 8 show the tank floodlit from the balcony, the bowl and
 *   legs dim. Photo 9 has coloured Christmas lights, which are left out.
 *
 * Photos:
 *  1 https://commons.wikimedia.org/wiki/File:Lucky_Strike_Tower,_Durham_(April_2023)_17.jpg DiscoA340, CC BY-SA 4.0
 *  2 https://commons.wikimedia.org/wiki/File:SKYL023_Lucky_Strike_ATC_Skyline_DiscoverDurham.jpg Discover Durham, CC BY 4.0
 *  3 https://commons.wikimedia.org/wiki/File:Water_Tower,_American_Tobacco_Campus,_Durham,_NC_(49161408496).jpg Warren LeMay, CC0
 *    and https://commons.wikimedia.org/wiki/File:Lucky_strike_towers_american_tobacco_campus.jpg Joe Loong, CC BY-SA 2.0
 *  4 https://commons.wikimedia.org/wiki/File:SKYL066_Overcast_American_Tobacco_Campus_DiscoverDurham.jpg Discover Durham, CC BY 4.0
 *  5 https://www.flickr.com/photos/yeungb/9593621535 yeungb, CC BY 2.0
 *  6 https://commons.wikimedia.org/wiki/File:Lucky_Strike_Tower_(September_2022).jpg DiscoA340, CC BY-SA 4.0
 *  7 https://www.flickr.com/photos/gsciv/3886016232 George Chase, CC BY 2.0
 *  8 https://www.flickr.com/photos/moonlightbulb/6984212406 moonlightbulb, CC BY 2.0
 *  9 https://commons.wikimedia.org/wiki/File:Lucky_Strike_Water_Tower_at_Christmastime.jpg Willthacheerleader18, CC0
 *
 * Estimated: member thicknesses (thin rods drawn at 0.08 m), the number of
 * floodlights (three per sign in photo 1), the canopy's inner trusses. The brick
 * stage under the canopy is paving and left to the map.
 *
 * Frame: x to 122.5 degrees, y to 32.5 degrees (placement bearing 32.5), origin at
 * the centre of the canopy outline.
 */
import { Part, writeGlb, sub, cross, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import type { Pt } from './lettering'

export const TAU = Math.PI * 2
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const off = (p: V3, d: V3, k: number): V3 => [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + d[2] * k]

/** Revolve (radius, z) points listed from the bottom up on the outside. `soft` smooths along the profile too. */
export function lathe(p: Part, prof: Pt[], seg: number, c: Pt = [0, 0], soft = false) {
  const nrm = prof.slice(1).map((b, i) => { const a = prof[i], dr = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dr, dz) || 1; return [dz / l, -dr / l] as Pt })
  const at = (q: Pt, a: number): V3 => [c[0] + q[0] * Math.cos(a), c[1] + q[0] * Math.sin(a), q[1]]
  const dir = (m: Pt, a: number): V3 => unit([m[0] * Math.cos(a), m[0] * Math.sin(a), m[1]])
  for (let k = 0; k < prof.length - 1; k++) {
    const m0 = soft && k ? [nrm[k][0] + nrm[k - 1][0], nrm[k][1] + nrm[k - 1][1]] as Pt : nrm[k]
    const m1 = soft && k < nrm.length - 1 ? [nrm[k][0] + nrm[k + 1][0], nrm[k][1] + nrm[k + 1][1]] as Pt : nrm[k]
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * TAU, b = ((i + 1) / seg) * TAU
      const q = [at(prof[k], a), at(prof[k], b), at(prof[k + 1], b), at(prof[k + 1], a)], n = [dir(m0, a), dir(m0, b), dir(m1, b), dir(m1, a)]
      if (prof[k][0] > 1e-6) p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]])
      if (prof[k + 1][0] > 1e-6) p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]])
    }
  }
}

/** A box member from a to b, `w` wide along `side` and `d` deep across it. */
export function beam(p: Part, a: V3, b: V3, w: number, d: number, side: V3, caps = false) {
  const t = unit(sub(b, a)), k = side[0] * t[0] + side[1] * t[1] + side[2] * t[2]
  const u = unit(off(side, t, -k)), v = cross(t, u)
  const ring = (o: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => off(off(o, u, i * w / 2), v, j * d / 2))
  const r0 = ring(a), r1 = ring(b)
  p.loft([r0, r1])
  if (caps) { p.cap(r0, false); p.cap(r1, true) }
}

/** Ear-clip a simple polygon; corners in either order. */
function ears(poly: Pt[]): [Pt, Pt, Pt][] {
  const area = poly.reduce((s, p, i) => { const q = poly[(i + 1) % poly.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  const pts = area > 0 ? [...poly] : [...poly].reverse(), out: [Pt, Pt, Pt][] = []
  const turn = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (pts.length > 3) {
    const n = pts.length
    let i = 0
    for (; i < n; i++) {
      const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n]
      if (turn(a, b, c) <= 1e-9) continue
      if (!pts.some((q) => q !== a && q !== b && q !== c && turn(a, b, q) >= 0 && turn(b, c, q) >= 0 && turn(c, a, q) >= 0)) break
    }
    if (i === n) throw new Error('polygon does not triangulate')
    out.push([pts[(i + n - 1) % n], pts[i], pts[(i + 1) % n]])
    pts.splice(i, 1)
  }
  out.push([pts[0], pts[1], pts[2]])
  return out
}

/** Where a sign's (u to the reader's right, v up) lands on the model, with the outward normal there. */
export type Wrap = (u: number, v: number) => { p: V3; n: V3 }

/** A sign wrapped on an upright cylinder or cone about c, its middle facing `face` (radians, map frame). */
export function wrap(c: Pt, radius: (z: number) => number, z0: number, face: number, lift: number, turnR = radius(z0)): Wrap {
  return (u, v) => {
    const a = face + u / turnR, r = radius(z0 + v) + lift, n: V3 = [Math.cos(a), Math.sin(a), 0]
    return { p: [c[0] + r * n[0], c[1] + r * n[1], z0 + v], n }
  }
}

/** Paint a polygon, its corners laid on the wrapped surface. */
export function paint(part: Part, poly: Pt[], at: Wrap) {
  for (const t of ears(poly)) {
    const [a, b, c] = t.map(([u, v]) => at(u, v))
    part.tri(a.p, b.p, c.p, undefined, undefined, undefined, [a.n, b.n, c.n])
  }
}

/** Paint a ring between two radii, or a disc cut in upright strips so that it follows the curve. */
export function paintRing(part: Part, r0: number, r1: number, seg: number, at: Wrap) {
  const P = (r: number, i: number): Pt => [r * Math.cos((i / seg) * TAU), r * Math.sin((i / seg) * TAU)]
  for (let i = 0; i < (r0 ? seg : seg / 2); i++) {
    if (r0) paint(part, [P(r0, i), P(r1, i), P(r1, i + 1), P(r0, i + 1)], at)
    else {
      const q = [P(r1, i), P(r1, i + 1), P(r1, seg - i - 1), P(r1, seg - i)]
      paint(part, i === 0 ? [q[0], q[1], q[2]] : i === seg / 2 - 1 ? [q[0], q[1], q[3]] : q, at)
    }
  }
}

/**
 * The tank's LUCKY STRIKE, as polygons in the pixels of the unrolled photo 1
 * (280 px to the metre, the roundel's centre at 532, 392). R is three pieces
 * round its counter.
 */
const LETTERS: Pt[][] = [
  [[163, 148], [217, 152], [213, 322], [266, 324], [262, 378], [160, 374]], // L
  [[267, 150], [334, 150], [330, 300], [336, 315], [347, 320], [358, 315], [362, 300], [364, 152], [420, 152], [415, 325], [398, 362], [350, 382], [300, 374], [275, 345], [267, 300]], // U
  [[557, 158], [500, 164], [452, 200], [427, 262], [426, 310], [442, 355], [482, 384], [550, 386], [552, 335], [510, 330], [482, 303], [476, 262], [491, 225], [520, 211], [557, 211]], // C
  [[574, 160], [625, 160], [623, 238], [653, 162], [715, 165], [660, 283], [713, 390], [655, 388], [621, 312], [620, 388], [567, 385]], // K
  [[725, 165], [782, 167], [805, 220], [830, 172], [883, 172], [830, 290], [828, 392], [772, 390], [776, 285]], // Y
  [[252, 424], [205, 419], [160, 435], [143, 478], [155, 513], [218, 556], [224, 584], [203, 602], [192, 575], [155, 577], [162, 612], [195, 640], [240, 638], [268, 607], [273, 562], [250, 525], [200, 494], [189, 475], [197, 456], [215, 455], [225, 468], [262, 465]], // S
  [[272, 415], [384, 420], [382, 468], [355, 466], [351, 642], [297, 642], [302, 464], [270, 462]], // T
  [[390, 420], [443, 421], [441, 643], [386, 642]], // R, stem
  [[443, 421], [480, 422], [523, 440], [536, 480], [526, 530], [500, 556], [442, 566], [441, 525], [478, 520], [490, 491], [475, 465], [443, 465]], // R, bowl
  [[442, 566], [500, 556], [537, 645], [483, 645]], // R, leg
  [[547, 423], [604, 425], [600, 650], [543, 648]], // I
  [[617, 428], [671, 430], [667, 500], [695, 432], [756, 434], [702, 545], [755, 660], [697, 658], [664, 580], [667, 655], [613, 652]], // K
  [[768, 434], [880, 440], [878, 488], [822, 486], [820, 525], [872, 527], [870, 575], [817, 572], [815, 612], [870, 614], [868, 663], [768, 657]], // E
]
/** Metres about the roundel's centre; the photo's own tilt (3 px in 100) taken out. */
const word = LETTERS.map((l) => l.map(([x, y]) => [(x - 526) / 280, (398 - (y - (x - 532) * 0.03)) / 280] as Pt))

function build(fine: boolean) {
  const white = new Part(), red = new Part(), gold = new Part(), black = new Part(), under = new Part()
  const SEG = fine ? 48 : 32, C: Pt = [-0.2, 1.7]
  const R = 3.39, FLOOR = 50.2, EAVE = 57.9

  // Tank: hemispherical bowl, shell, and a conical roof with a wide eave.
  const n = fine ? 10 : 8
  const bowl = Array.from({ length: n + 1 }, (_, i): Pt => { const a = (i / n) * Math.PI / 2; return [R * Math.sin(a), FLOOR - 3.3 * Math.cos(a)] })
  lathe(white, bowl, SEG, C, true)
  // The rings above the balcony carry the floodlighting, which is set per vertex.
  lathe(white, [[R, FLOOR], [R, FLOOR + 0.25], [R, 54], [R, EAVE]], SEG, C)
  lathe(white, [[R, EAVE], [4.02, EAVE - 0.12], [4.02, EAVE + 0.06], [3.2, EAVE + 0.62], [0, 60.9]], SEG, C)
  lathe(white, [[0.1, 60.7], [0.1, 60.95], [0.24, 61.1], [0.2, 61.28], [0, 61.35]], 8, C)

  // Balcony: a floor with a fascia, and in the detail model a rail on posts and three floodlights to a sign.
  lathe(white, [[R, FLOOR - 0.12], [4.08, FLOOR - 0.12], [4.08, FLOOR + 0.14], [R, FLOOR + 0.14]], SEG, C)
  const polar = (r: number, a: number, z: number): V3 => [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a), z]
  const SIGN = [0, 1].map((k) => -Math.PI / 2 + (5.7 * Math.PI) / 180 + k * Math.PI)
  if (fine) {
    for (const z of [FLOOR + 0.65, FLOOR + 1.12]) for (let i = 0; i < 48; i++) beam(white, polar(4.0, (i / 48) * TAU, z), polar(4.0, ((i + 1) / 48) * TAU, z), 0.08, 0.08, [0, 0, 1])
    for (let i = 0; i < 24; i++) beam(white, polar(4.0, (i / 24) * TAU, FLOOR + 0.1), polar(4.0, (i / 24) * TAU, FLOOR + 1.12), 0.08, 0.08, [1, 0, 0])
  }
  if (fine) for (const s of SIGN) for (const d of [-0.63, 0, 0.63]) {
    const a = s + d
    beam(white, polar(4.0, a, FLOOR + 1.1), polar(4.0, a, FLOOR + 1.4), 0.1, 0.1, [1, 0, 0])
    beam(white, polar(4.0, a, FLOOR + 1.38), polar(3.9, a, FLOOR + 1.85), 0.45, 0.4, [-Math.sin(a), Math.cos(a), 0], true)
  }

  // The two signs.
  for (const s of SIGN) {
    const at = wrap(C, () => R, 54.35, s, fine ? 0.04 : 0.05), S = fine ? 48 : 32
    paintRing(red, 0, 1.68, S, at)
    paintRing(white, 1.68, 1.97, S, at)
    paintRing(gold, 1.97, 2.2, S, at)
    paintRing(black, 2.2, 2.32, S, at)
    const top = wrap(C, () => R, 54.35, s, fine ? 0.08 : 0.1)
    // The low model's words are a tenth larger, as far as the red disc allows, to read sooner.
    const k = fine ? 1 : 1.1
    for (const l of word) paint(white, l.map(([u, v]) => [u * k, v * k] as Pt), top)
  }

  // Riser, with the collar where it meets the bowl.
  lathe(white, [[0.62, 0], [0.62, 46.5], [0.95, 47.05]], fine ? 20 : 14, C)

  // Four legs, battered, on flared pedestals.
  const leg = (i: number, z: number): V3 => { const a = Math.PI / 4 + (i * Math.PI) / 2, r = 9.15 + (3.42 - 9.15) * (z / FLOOR); return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a), z] }
  const FOOT = 0.75, TOP = FLOOR - 0.12
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2, out: V3 = [Math.cos(a), Math.sin(a), 0], tan: V3 = [-Math.sin(a), Math.cos(a), 0]
    const lo = leg(i, FOOT), hi = leg(i, TOP)
    if (!fine) beam(white, lo, hi, 0.52, 0.52, tan)
    else {
      // A channel, open outward, its flanges laced with flat bars.
      beam(white, off(lo, out, -0.19), off(hi, out, -0.19), 0.46, 0.08, tan)
      for (const s of [-1, 1]) beam(white, off(lo, tan, s * 0.2), off(hi, tan, s * 0.2), 0.08, 0.46, tan)
      const bars = 60
      for (let k = 0; k < bars; k++) {
        const s = k % 2 ? 1 : -1, p = off(off(mix(lo, hi, k / bars), out, 0.2), tan, -s * 0.18), q = off(off(mix(lo, hi, (k + 1) / bars), out, 0.2), tan, s * 0.18)
        beam(white, p, q, 0.09, 0.05, tan)
      }
    }
    const f = leg(i, 0), sq = (h: number, z: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]) => [f[0] + x, f[1] + y, z])
    // The terrain rises about 0.8 m to the west, so those two pedestals stand taller.
    const up = i === 1 || i === 2 ? 0.6 : 0
    white.loft([sq(1.0, 0), sq(0.95, 0.3 + up), sq(0.5, 0.85 + up)])
    white.cap(sq(0.5, 0.85 + up), true)
  }

  // Strut rings, and crossed tie rods in every panel (detail only).
  const RINGS = [11.4, 21.1, 30.8, 40.3]
  for (const z of RINGS) for (let i = 0; i < 4; i++) beam(white, leg(i, z), leg(i + 1, z), 0.3, 0.26, [0, 0, 1])
  if (fine) {
    const zs = [1.1, ...RINGS, TOP - 0.3]
    for (let k = 0; k < zs.length - 1; k++) for (let i = 0; i < 4; i++) {
      beam(white, leg(i, zs[k]), leg(i + 1, zs[k + 1]), 0.08, 0.08, [0, 0, 1])
      beam(white, leg(i + 1, zs[k]), leg(i, zs[k + 1]), 0.08, 0.08, [0, 0, 1])
    }
  }

  // The stage canopy: a white deck in a ring of lattice trusses.
  const X = 6.99, Y = 7.92, LO = 10, HI = 11
  const rect = (x: number, y: number, z: number): V3[] => [[-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z]]
  white.loft([rect(X, Y, HI - 0.18), rect(X, Y, HI)])
  white.cap(rect(X, Y, HI), true)
  under.cap(rect(X, Y, HI - 0.18), false)
  const truss = (a: V3, b: V3, bars: number, w: number, topToo: boolean) => {
    const lo = (t: number): V3 => { const q = mix(a, b, t); return [q[0], q[1], LO + w / 2] }, hi = (t: number): V3 => { const q = mix(a, b, t); return [q[0], q[1], HI - 0.18 - (topToo ? 0 : w / 2)] }
    beam(white, lo(0), lo(1), w, w, [0, 0, 1], true)
    for (let k = 0; k < bars; k++) beam(white, k % 2 ? hi(k / bars) : lo(k / bars), k % 2 ? lo((k + 1) / bars) : hi((k + 1) / bars), w * 0.75, w * 0.75, cross([0, 0, 1], sub(b, a)))
  }
  const e = 0.1, cs = rect(X - e, Y - e, HI)
  for (let i = 0; i < 4; i++) truss(cs[i], cs[(i + 1) % 4], fine ? 24 : 12, fine ? 0.13 : 0.2, true)
  if (fine) for (const x of [-4.2, -1.4, 1.4, 4.2]) truss([x, -Y + 0.2, HI], [x, Y - 0.2, HI], 20, 0.12, true)

  // Floodlit from the balcony: the shell and its signs bright, the eave less, the rest a faint spill.
  const flood = (p: V3, m: V3) => {
    if (p[2] > FLOOR + 0.2 && p[2] < EAVE + 0.01) return m[2] < -0.5 ? 0.7 : 1 - 0.35 * Math.max(0, (p[2] - 54) / 4)
    if (p[2] > EAVE) return 0.1
    return p[2] > FLOOR - 3.4 ? 0.25 : 0.05
  }
  return [
    { part: white, material: { ...finish('tower-white', 0xf2f0ea), floodlight: flood } },
    { part: red, material: { ...finish('strike-red', 0xcf4b3d), floodlight: flood } },
    { part: gold, material: { ...finish('strike-gold', 0xd9ab57), floodlight: flood } },
    { part: black, material: { ...finish('strike-black', 0x4a4f57), floodlight: flood } },
    { part: under, material: PALETTE.roof },
  ]
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const parts = build(fine), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    if (triangles > (fine ? 40000 : 5000)) throw new Error(`Triangle budget exceeded: ${triangles}`)
    const glb = writeGlb('Lucky Strike Water Tower', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres, origin at ground', height: 61.35, bearing: 32.5 })
    const file = `dur-lucky-strike-tower${fine ? '.detail' : ''}.glb`
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  }
}
