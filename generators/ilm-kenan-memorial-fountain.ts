/**
 * Kenan Memorial Fountain, Market Street at Fifth Avenue, Wilmington, North
 * Carolina (Carrere & Hastings, New York, 1921; Indiana limestone; cut down to
 * its present size in 1953): procedural, CC0-1.0. Low and detail GLBs.
 * bun generators/ilm-kenan-memorial-fountain.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 354.7, the street
 * grid's. Heights in the code are over the street round the island, about 16.45
 * NAVD88; LIFT then raises everything but the feet, since the map seats a model
 * 0.3 m into the ground.
 * Origin: the fountain's centre in the lidar and the aerial, 1.5 m west-south-west
 * of OSM node/2980208963, which is a single surveyed point (amenity=fountain,
 * historic=memorial). OSM has no building or water area here, so nothing is
 * replaced, and the water standing in the raised basins, 0.8 to 1.9 m above the
 * street, is drawn by the model: the map has none to draw.
 *
 * What stands now: the bowl on its baluster, a plinth with four terrapins, a
 * raised middle basin, the eight-sided upper basin, eight scrolled fountainheads
 * with masks in pairs, four corner pools, and a planted kerbed island. The 1921
 * benches, outer steps and lower pool went in 1953 and are not drawn.
 *
 * MEASURED, lidar (USGS 3DEP NC_HurFlo_NOAA_14_2020, public domain), read
 * radially, over the street: bowl rim 4.35 (r 1.4); upper basin rim 1.55
 * (r 2.6 to 3.1), its water 1.3; corner pools 0.9, out to r 4.5 on the
 * diagonals; island edge 5.0 on the axes, 5.4 on the diagonals.
 * PUBLISHED: about 14 ft high, architects, stone, terrapins, the 1953 change
 * (https://docsouth.unc.edu/commland/monument/401/, which describes the plan as
 * a square first tier in eight segments with pools at the corners); 31 ft
 * square (OSM tags, from the same source and a survey).
 * PHOTO-SCALED from p1, which looks along a diagonal: the baluster, plinth,
 * middle basin, scrolls and their spacing, ledges, plaque, colours.
 * ESTIMATED: the other three quarters repeat the one photographed, as the plan
 * is symmetrical; plaques on all four sides (the source has 1953 tablets and
 * inscriptions on several faces, p1 shows one).
 *
 * Photo (evidence): p1 https://commons.wikimedia.org/wiki/File:Bellamy_Mansion_in_Wilmington,_NC_IMG_4280.JPG,
 *   Billy Hathorn, CC BY 3.0, 13 July 2012 (from the south-west). It is the only
 *   openly licensed photo of the fountain found. Aerial: USGS NAIP (public domain).
 * Look-only (all rights reserved, nothing taken from them): Cape Fear Museum's
 *   2005 album, https://www.flickr.com/photos/capefearmuseum/albums/72157713870981761
 *
 * Left out: jets and falling water, the bowl's carved band and swags beyond a
 * plain moulding, lettering, single plants. Night: DocSouth records lighting
 * added in 2012; its look is unknown, so the stone is lit only gently.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { type XY, type Face, prism, capRing, arc, onFace, extrudeShape, lathe, outward } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { writeLod, slab } from './ilm-federal-courthouse'

const RIM = 1.55, WALL = 3.1, HALF = 1.5 // upper basin: rim height, distance and half width of the four sides on the axes
const POOL = 0.9
const LIFT = 0.28 // the map seats a model 0.3 m into the ground: everything above the feet is raised by this

/** Offset a counter-clockwise convex ring by d, mitred, whatever its corners' angles. */
const grow = (ring: XY[], d: number): XY[] => ring.map((p, i) => {
  const m = outward(ring[(i + ring.length - 1) % ring.length], p), n = outward(p, ring[(i + 1) % ring.length]), k = d / (1 + m[0] * n[0] + m[1] * n[1])
  return [p[0] + k * (m[0] + n[0]), p[1] + k * (m[1] + n[1])]
})

async function build(detail: boolean) {
  const stone = new Part(), carved = new Part(), water = new Part(), bronze = new Part(), bed = new Part(), kerb = new Part()
  const SEG = detail ? 32 : 16

  /** A ring wall: outer face, coping with a small lip, inner face down to zi. */
  const basin = (outer: XY[], w: number, z0: number, z1: number, zi: number, lip: number) => {
    const inner = grow(outer, -w), top = grow(outer, lip)
    prism(stone, null, outer, z0, z1 - 0.16)
    prism(stone, null, top, z1 - 0.16, z1)
    outer.forEach((a, i) => {
      const j = (i + 1) % outer.length, b = outer[j], n = outward(a, b)
      const v = (p: XY, z: number): V3 => [p[0], p[1], z]
      quadO(stone, v(a, z1 - 0.16), v(b, z1 - 0.16), v(top[j], z1 - 0.16), v(top[i], z1 - 0.16), [0, 0, -1])
      quadO(stone, v(top[i], z1), v(top[j], z1), v(inner[j], z1), v(inner[i], z1), [0, 0, 1])
      quadO(stone, v(inner[i], zi), v(inner[j], zi), v(inner[j], z1), v(inner[i], z1), [-n[0], -n[1], 0])
    })
    capRing(water, inner, zi)
  }

  // ============================================================ the planted island in its granite kerb
  const island = (h: number, r: number): XY[] => [0, 90, 180, 270].flatMap((q) => {
    const a = ((q + 45) * Math.PI) / 180, c = (h - r) * Math.SQRT2
    return arc(c * Math.cos(a), c * Math.sin(a), r, q, q + 90, detail ? 8 : 4)
  })
  const K = 0.42, k0 = island(5.05, 4.2), k1 = island(4.98, 4.13), k2 = island(4.72, 3.87), b1 = island(4.5, 3.65)
  prism(kerb, null, k0, 0, K - 0.07)
  k0.forEach((_, i) => {
    const j = (i + 1) % k0.length, v = (r: XY[], m: number, z: number): V3 => [r[m][0], r[m][1], z]
    quadO(kerb, v(k0, i, K - 0.07), v(k0, j, K - 0.07), v(k1, j, K), v(k1, i, K), [k0[i][0], k0[i][1], 4])
    quadO(kerb, v(k1, i, K), v(k1, j, K), v(k2, j, K), v(k2, i, K), [0, 0, 1])
    quadO(bed, v(k2, i, K), v(k2, j, K), v(b1, j, K + 0.16), v(b1, i, K + 0.16), [k0[i][0], k0[i][1], 6])
  })
  capRing(bed, b1, K + 0.16)

  // ============================================================ the upper basin
  const oct: XY[] = [[WALL, -HALF], [WALL, HALF], [HALF, WALL], [-HALF, WALL], [-WALL, HALF], [-WALL, -HALF], [-HALF, -WALL], [HALF, -WALL]]
  basin(oct, 0.5, 0, RIM, 1.32, 0.07)
  prism(stone, stone, grow(oct, 0.09), 0, 0.72)
  if (detail) prism(carved, stone, grow(oct, 0.05), 0.72, 0.8)

  // ============================================================ four corner pools
  for (const q of [45, 135, 225, 315]) {
    const a = (q * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
    const P = ([u, d]: XY): XY => [c * d - s * u, s * d + c * u]
    const ring = ([[-1.02, 2.9], [-1.8, 4.2], [-1.48, 4.55], [1.48, 4.55], [1.8, 4.2], [1.02, 2.9]] as XY[]).map(P)
    basin(ring, 0.3, 0, POOL, 0.78, 0.05)
  }

  // ============================================================ the sides: ledge, plaque, and a pair of scrolled fountainheads
  /** One scroll: a coil at the wall's rim that sweeps down and out to a volute carrying a mask. */
  const scroll = (f: Face, s: number) => {
    const w = 0.58, n = detail ? 10 : 5
    slab(stone, f, s - 0.33, s + 0.33, 0, 0.84, -0.3, 1.36) // its back, like the coil's, reaches the diagonal wall
    const prof: XY[] = [
      [-0.3, 0.8], [1.3, 0.8],
      ...arc(1.14, 1.06, 0.27, -50, 110, n), // the outer volute
      [0.85, 1.21], [0.62, 1.17], [0.44, 1.23], [0.35, 1.35], // the sagging back
      ...arc(0.14, 1.46, 0.21, -20, 170, n), [-0.07, 1.42], [-0.3, 1.42], // the coil at the rim
    ]
    const at = (g: number, [d, z]: XY): V3 => onFace(f, s + g * w / 2, z, d)
    const t: V3 = [-f.n[1], f.n[0], 0]
    prof.forEach((a, i) => {
      const b = prof[(i + 1) % prof.length], e: XY = [b[1] - a[1], -(b[0] - a[0])]
      quadO(carved, at(-1, a), at(1, a), at(1, b), at(-1, b), [f.n[0] * e[0], f.n[1] * e[0], e[1]])
    })
    for (const g of [-1, 1]) {
      const side: Face = { o: onFace(f, s + (g * w) / 2, 0), n: [t[0] * g, t[1] * g] }
      // seen on the side, d runs with or against that face's own s
      const flip = -t[1] * g * f.n[0] + t[0] * g * f.n[1]
      extrudeShape(carved, side, prof.map(([d, z]): XY => [d * flip, z]), 0, 0.001, false)
      if (detail) { // the volutes' eyes
        extrudeShape(carved, side, arc(1.14 * flip, 1.06, 0.15, 0, 324, 9), 0, 0.06)
        extrudeShape(carved, side, arc(0.14 * flip, 1.46, 0.11, 0, 324, 9), 0, 0.06)
      }
    }
    // the mask on the outer end: a face with brow, nose and curled hair
    slab(carved, f, s - 0.2, s + 0.2, 0.84, 1.26, 1.3, 1.45)
    if (detail) {
      slab(carved, f, s - 0.22, s + 0.22, 1.13, 1.21, 1.43, 1.51)
      slab(carved, f, s - 0.045, s + 0.045, 0.99, 1.15, 1.43, 1.54)
      slab(carved, f, s - 0.1, s + 0.1, 0.89, 0.94, 1.43, 1.49)
      for (const g of [-1, 1]) slab(carved, f, s + g * 0.26 - 0.06, s + g * 0.26 + 0.06, 1.0, 1.18, 1.28, 1.42)
    }
  }
  for (const q of [0, 90, 180, 270]) {
    const a = (q * Math.PI) / 180, n: XY = [Math.round(Math.cos(a)), Math.round(Math.sin(a))]
    const f: Face = { o: [n[0] * WALL, n[1] * WALL, 0], n }
    slab(stone, f, -HALF, HALF, 0, 0.66, 0, 0.85)
    slab(bronze, f, -0.55, 0.55, 0.88, 1.28, 0, 0.1)
    for (const g of [-1, 1]) scroll(f, g * 1.45)
  }

  // ============================================================ the middle basin, round between four projecting blocks
  lathe(stone, 0, 0, [[0.78, 1.28], [0.8, 1.55], [0.95, 1.78], [1.0, 1.9], [1.06, 1.93], [1.06, 2.04], [0.9, 2.04], [0.88, 1.96]], SEG)
  capRing(water, arc(0, 0, 0.89, 0, 360, SEG).slice(0, -1), 1.97)
  for (const q of [0, 90, 180, 270]) {
    const a = (q * Math.PI) / 180, n: XY = [Math.round(Math.cos(a)), Math.round(Math.sin(a))], f: Face = { o: [0, 0, 0], n }
    slab(stone, f, -0.3, 0.3, 1.28, 1.9, 0.6, 0.98)
    slab(stone, f, -0.35, 0.35, 1.9, 2.06, 0.6, 1.12)
    // the plinth's arm and the terrapin on it, looking out
    slab(stone, f, -0.27, 0.27, 1.9, 2.3, 0, 0.8)
    if (detail) slab(stone, f, -0.32, 0.32, 1.95, 2.08, 0, 0.86)
    terrapin(f, 0.56, 2.3)
  }
  function terrapin(f: Face, d: number, z: number) {
    const rings: V3[][] = (detail ? [[1, 0.03], [0.97, 0.1], [0.7, 0.19], [0.3, 0.23]] : [[1, 0.02], [0.8, 0.16], [0.35, 0.22]]).map(([k, h]) => arc(0, 0, 1, 0, 360, detail ? 12 : 8).slice(0, -1).map(([x, y]) => onFace(f, y * 0.2 * k, z + h, d + x * 0.27 * k)))
    // onFace's s runs to the left of the outward axis's right hand: put the ring counter-clockwise from above
    const area = rings[0].reduce((t, p, i, r) => { const q = r[(i + 1) % r.length]; return t + p[0] * q[1] - q[0] * p[1] }, 0)
    if (area < 0) rings.forEach((r) => r.reverse())
    carved.loft(rings); carved.cap(rings[rings.length - 1], true); carved.cap(rings[0], false)
    slab(carved, f, -0.055, 0.055, z + 0.08, z + 0.2, d + 0.18, d + 0.42) // head
    if (detail) for (const g of [-1, 1]) for (const e of [-0.13, 0.13]) slab(carved, f, g * 0.17 - 0.05, g * 0.17 + 0.05, z, z + 0.08, d + e - 0.05, d + e + 0.07) // feet
  }

  // ============================================================ plinth, baluster and bowl
  box(stone, -0.5, -0.5, 0.5, 0.5, 1.9, 2.3)
  lathe(stone, 0, 0, [[0.47, 2.3], [0.47, 2.4], [0.38, 2.46], [0.36, 2.56], [0.3, 2.62]], detail ? 24 : 12)
  lathe(stone, 0, 0, [[0.25, 2.6], [0.235, 2.75], [0.25, 3.0], [0.31, 3.25], [0.335, 3.42], [0.29, 3.54]], detail ? 24 : 12)
  if (detail) for (let k = 0; k < 8; k++) { // the baluster's lobes
    const a = ((k + 0.5) / 8) * 2 * Math.PI
    lathe(carved, 0.19 * Math.cos(a), 0.19 * Math.sin(a), [[0.05, 2.62], [0.06, 2.8], [0.085, 3.05], [0.135, 3.28], [0.15, 3.42], [0.02, 3.55]], 8)
  }
  lathe(stone, 0, 0, [[0.3, 3.5], [0.32, 3.54], [0.32, 3.6], [0.26, 3.64], [0.26, 3.76], [0.33, 3.8]], detail ? 24 : 12)
  lathe(stone, 0, 0, [[0.33, 3.8], [0.8, 3.86], [1.14, 3.98], [1.3, 4.1], [1.33, 4.12], [1.36, 4.26], [1.42, 4.28], [1.42, 4.37], [1.3, 4.37], [1.27, 4.28]], detail ? 40 : 20)
  if (detail) lathe(carved, 0, 0, [[1.31, 4.12], [1.375, 4.15], [1.385, 4.2], [1.36, 4.25]], 40)
  capRing(water, arc(0, 0, 1.28, 0, 360, detail ? 40 : 20).slice(0, -1), 4.31)

  // glTF frame, y up: the feet stay at 0, all else goes up by LIFT
  for (const p of [stone, carved, water, bronze, bed, kerb]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT
  const lit = (p: V3, n: V3) => (n[2] > 0.7 || p[2] < 0.7 + LIFT ? 0 : 0.35)
  const stoneM = { ...finish('kenan-limestone', 0xd3c6ad), floodlight: lit }
  const carvedM = { ...finish('kenan-limestone-carved', 0xdfcfae), floodlight: lit }
  await writeLod('ilm-kenan-memorial-fountain', 'Kenan Memorial Fountain', [
    { part: stone, material: stoneM },
    { part: carved, material: carvedM },
    { part: water, material: finish('basin-water', 0xb4cfcb, 0.4) },
    { part: bronze, material: finish('kenan-bronze', 0x8a8572) },
    { part: bed, material: finish('foliage', 0x8fa672) },
    { part: kerb, material: finish('kenan-kerb', 0xc9bda8) },
  ], { bearing: 354.7, height: 4.37 + LIFT, replaces: [] }, detail)
}

if (import.meta.main) { await build(false); await build(true) }
