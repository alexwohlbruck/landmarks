/**
 * The covered walkway between the Swan and the Dolphin, Michael Graves, 1990.
 * Procedural, CC0-1.0. bun generators/wdw-swan-dolphin-walkway.ts
 *
 * Frame: bearing 136.4, the Dolphin at -y, the Swan at +y; the anchor is on
 * the axis of the causeway. y = 0 is the lagoon, which the awning to the boat
 * landing stands in; the causeway is 1.5 m up, so the posts on land start 1.5 m
 * under the ground.
 *
 * Measured, USGS 3DEP lidar FL_Peninsular_FDEM_Orange_2018: awning ridges 5.9
 *   on the arms, 6.7 round the Swan's court, 5.8 on the arc and 5.4 over the
 *   water, kiosks 7.7, gates 8.8 m over the lagoon.
 * Plan: OSM way/317926340, its two sides made alike (they agree to 1 m).
 * From photos: gabled awnings in pale and grey-green stripes (blue and orange
 *   until about 2006), trellis posts, coral kiosks under striped cones, gates
 *   with gabled tents. The stripes are drawn wider and fewer than they are.
 * Night, photos of 2005 and 2014: a string of lamps under the awnings.
 * Estimated: post spacing (4.4 m), openings of the kiosks, rails.
 * Left out: the landing's deck, the paving, planting.
 *
 * Architect: https://en.wikipedia.org/wiki/Walt_Disney_World_Dolphin
 *
 * Photos, all openly licensed (none were look-only):
 *   View from the Dolphin (3 May 2014), HarshLight, CC BY 2.0,
 *     https://www.flickr.com/photos/harshlight/14248547744/
 *   Dolphin Reflection (14 July 2022), Eden, Janine and Jim, CC BY 2.0,
 *     https://www.flickr.com/photos/edenpictures/52214793132/
 *   Swan-hotel.jpg (January 2008), Traveler100, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Swan-hotel.jpg
 *   Dolphin-hotel-2.jpg (January 2008), Traveler100, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Dolphin-hotel-2.jpg
 *   At Disney's Boardwalk 03.JPG (2014), Miosotis Jade, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:At_Disney%27s_Boardwalk_03.JPG
 *   Dolphin Hotel, Exterior at Night (December 2014), Jared, CC BY 2.0,
 *     https://www.flickr.com/photos/jared422/16862084728/
 */
import { Part, type V3 } from './mesh'
import { Face, faces, fill, inset, shaded, shell, unit, type XY } from './closer-kit'
import { finish } from './palette'
import { AQUA, CORAL, PALE, SHADE, bead, box, writeBoth } from './wdw-dolphin'

// x runs south-west, y south-east from the Dolphin (-y) to the Swan (+y), z
// up from the lagoon. All in metres.

const ARM = 7.9, GROUND = 1.5

export function walkway(detail: boolean) {
  const aqua = new Part(), coral = new Part(), post = new Part(), pale = new Part(), lamp = new Part()
  const down: V3 = [0, 0, -1]

  /**
   * A gabled awning along a line of plan points: two striped slopes, a flat
   * lining, a hanging valance, and posts in pairs under its edges.
   */
  function awning(line: XY[], half: number, eave: number, ridge: number, foot = 0) {
    const dir = line.map((_, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)]; return unit(b[0] - a[0], b[1] - a[1]) })
    const side = (i: number, k: number): XY => {
      // At a bend the offset lengthens, so that the awning keeps its width.
      const a = line[Math.max(0, i - 1)], b = line[Math.max(1, i)], t = unit(b[0] - a[0], b[1] - a[1]), c = Math.max(0.6, t[0] * dir[i][0] + t[1] * dir[i][1])
      return [line[i][0] + dir[i][1] * k / c, line[i][1] - dir[i][0] * k / c]
    }
    for (let i = 0; i + 1 < line.length; i++) {
      const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = unit(b[0] - a[0], b[1] - a[1])
      const mix = (p: XY, q: XY, u: number, z: number): V3 => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, z]
      // One pale stripe to each breadth of awning cloth.
      const cloth = detail ? 2 : 7, n = Math.max(1, Math.round(L / cloth)), w = detail ? 0.24 : 0.2
      for (const k of [-1, 1]) {
        const [e0, e1] = [side(i, k * half), side(i + 1, k * half)], rise = ridge - eave, l = Math.hypot(rise, half)
        const nn: V3 = [t[1] * k * rise / l, -t[0] * k * rise / l, half / l], flat: V3 = [t[1] * k, -t[0] * k, 0], inn: V3 = [-flat[0], -flat[1], 0]
        for (let j = 0; j < n; j++) for (const [u0, u1, part] of [[j / n, (j + 1 - w) / n, aqua], [(j + 1 - w) / n, (j + 1) / n, pale]] as const) {
          shaded(part, [mix(e0, e1, u0, eave), mix(e0, e1, u1, eave), mix(a, b, u1, ridge), mix(a, b, u0, ridge)], [nn, nn, nn, nn])
          shaded(part, [mix(e0, e1, u0, eave - 0.45), mix(e0, e1, u1, eave - 0.45), mix(e0, e1, u1, eave), mix(e0, e1, u0, eave)], [flat, flat, flat, flat])
        }
        if (detail) shaded(aqua, [[...e0, eave - 0.45], [...e1, eave - 0.45], [...e1, eave], [...e0, eave]], [inn, inn, inn, inn])
        // Posts, and between them a rail.
        const m = Math.max(1, Math.round(L / (detail ? 4.4 : 11)))
        for (let j = 0; j <= m; j++) {
          if (j === m && i + 2 < line.length) continue
          const [x, y] = mix(e0, e1, j / m, 0), cx = x - flat[0] * 0.35, cy = y - flat[1] * 0.35, r = detail ? 0.13 : 0.22
          if (!detail) { column(cx, cy, r, foot, eave); bead(lamp, [cx + flat[0] * 0.4, cy + flat[1] * 0.4, eave - 0.75], 0.32, flat); continue }
          // Close up each is a trellis: two uprights with rungs.
          for (const s of [-0.34, 0.34]) column(cx + t[0] * s, cy + t[1] * s, r * 0.6, foot, eave)
          const f = new Face([cx - flat[1] * -0.34, cy + flat[0] * -0.34], [cx - flat[1] * 0.34, cy + flat[0] * 0.34])
          for (let z = GROUND + 0.7; z < eave - 0.3; z += 1.7) for (const g of [f, new Face([cx - flat[1] * 0.34, cy + flat[0] * 0.34], [cx - flat[1] * -0.34, cy + flat[0] * -0.34])]) g.panel(post, { s0: 0, s1: g.length, z0: z, z1: z + 0.1 }, 0.05)
          bead(lamp, [cx + inn[0] * 0.3, cy + inn[1] * 0.3, eave - 0.35], 0.17, inn)
          if (j < m) {
            const [x1, y1] = mix(e0, e1, (j + 1) / m, 0), A: XY = [x - flat[0] * 0.35, y - flat[1] * 0.35], B: XY = [x1 - flat[0] * 0.35, y1 - flat[1] * 0.35]
            for (const g of [new Face(A, B), new Face(B, A)]) for (const z of [1.65, 2.35]) g.panel(aqua, { s0: 0.5, s1: g.length - 0.5, z0: z, z1: z + 0.1 }, 0.02)
          }
        }
      }
      const [p0, p1, q0, q1] = [side(i, -half), side(i + 1, -half), side(i, half), side(i + 1, half)]
      shaded(aqua, [[...p0, eave - 0.02], [...q0, eave - 0.02], [...q1, eave - 0.02], [...p1, eave - 0.02]], [down, down, down, down])
    }
    // Gable ends.
    for (const [i, s] of [[0, -1], [line.length - 1, 1]] as const) {
      const [l, r] = [side(i, -half), side(i, half)], m: V3 = [dir[i][0] * s, dir[i][1] * s, 0]
      aqua.tri([...l, eave], [...r, eave], [...line[i], ridge], undefined, undefined, undefined, [m, m, m])
    }
  }
  function column(x: number, y: number, r: number, z0: number, z1: number) {
    const q: XY[] = [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]]
    shell(post, q, q, z0, z1)
  }

  /** A round coral kiosk under a striped cone, open between its piers. */
  function kiosk(x: number, y: number, r: number) {
    if (!detail) {
      const six = (k: number): XY[] => Array.from({ length: 6 }, (_, i): XY => [x + k * Math.cos(i / 3 * Math.PI), y + k * Math.sin(i / 3 * Math.PI)])
      const wall = six(r), eave = six(r + 0.3)
      shell(coral, wall, wall, 0, 5.5)
      faces(wall).forEach((f) => f.panel(post, { s0: 0.6, s1: f.length - 0.6, z0: 1.5, z1: 4.4 }, 0.06))
      eave.forEach((a, i) => { const b = eave[(i + 1) % 6], part = i % 2 ? pale : aqua; part.tri([...a, 5.9], [...b, 5.9], [x, y, 7.7]); part.quad([...a, 5.4], [...b, 5.4], [...b, 5.9], [...a, 5.9]) })
      return
    }
    const n = 8, ring = (k: number): XY[] => Array.from({ length: n }, (_, i): XY => { const g = (i + 0.5) / n * 2 * Math.PI; return [x + k * Math.cos(g), y + k * Math.sin(g)] })
    const wall = ring(r), inner = ring(r - 0.45), eave = ring(r + 0.3), TOP = 5.9
    shell(coral, wall, wall, 4.5, TOP); shell(coral, inner, inner, 4.5, TOP, true)
    faces(wall).forEach((f, i) => {
      const j = (i + 1) % n, w = 0.42
      // Two half piers to a side, with a sill between them on every other one.
      for (const [a, b] of [[0, w], [f.length - w, f.length]]) f.block(coral, { s0: a, s1: b, z0: 0, z1: 4.5 }, -0.45, 0, { ends: true, top: false, under: false })
      if (i % 2) f.block(coral, { s0: w, s1: f.length - w, z0: 0, z1: 2.5 }, -0.3, 0, { ends: false, top: true, under: false })
      f.block(coral, { s0: 0, s1: f.length, z0: 4.5, z1: 4.5 }, -0.45, 0, { ends: false, top: false, under: true })
      const m = 5, tip: V3 = [x, y, 7.7], [a, b] = [eave[i], eave[j]]
      const at = (t: number, z: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z]
      for (let k = 0; k < m; k++) {
        const part = k % 2 ? pale : aqua
        part.tri(at(k / m, TOP), at((k + 1) / m, TOP), tip)
        part.quad(at(k / m, TOP - 0.45), at((k + 1) / m, TOP - 0.45), at((k + 1) / m, TOP), at(k / m, TOP))
      }
    })
    fill(aqua, eave, TOP - 0.44, false)
  }

  /** A tall gate: coral piers under a gabled tent, its ridge along x or y. */
  function gate(x0: number, x1: number, y0: number, y1: number, alongX: boolean) {
    const WALL = 5.8, TOP = 8.8, ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    shell(coral, ring, ring, 4.7, WALL + 0.2)
    fill(coral, ring, 4.7, false)
    const xs = alongX ? [x0, x1 - 0.9] : [x0, x1 - 0.9], ys = detail && Math.abs(y1 - y0) > 8 ? [y0, y0 + (y1 - y0) / 3 - 0.45, y0 + (y1 - y0) * 2 / 3 - 0.45, y1 - 0.9] : [y0, y1 - 0.9]
    for (const x of xs) for (const y of ys) box(coral, coral, x, x + 0.9, y, y + 0.9, 0, 4.7)
    const o = inset(ring, -0.35), m = detail ? 9 : 3
    const [a0, a1, b0, b1] = alongX ? [o[0], o[1], o[2], o[3]] : [o[1], o[2], o[3], o[0]]
    const mid = (p: XY, q: XY): XY => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    const r0 = mid(a0, b1), r1 = mid(a1, b0)
    const mix = (p: XY, q: XY, t: number, z: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z]
    for (let j = 0; j < m; j++) for (const [u0, u1, part] of [[j / m, (j + 0.72) / m, aqua], [(j + 0.72) / m, (j + 1) / m, pale]] as const) {
      part.quad(mix(a0, a1, u0, WALL), mix(a0, a1, u1, WALL), mix(r0, r1, u1, TOP), mix(r0, r1, u0, TOP))
      part.quad(mix(b1, b0, u1, WALL), mix(b1, b0, u0, WALL), mix(r0, r1, u0, TOP), mix(r0, r1, u1, TOP))
    }
    aqua.tri([...a1, WALL], [...b0, WALL], [...r1, TOP]); aqua.tri([...b1, WALL], [...a0, WALL], [...r0, TOP])
    o.forEach((a, i) => { const b = o[(i + 1) % 4]; aqua.quad([...a, WALL - 0.5], [...b, WALL - 0.5], [...b, WALL], [...a, WALL]) })
    fill(aqua, o, WALL - 0.5, false)
  }

  for (const s of [-1, 1]) {
    // The two arms over the causeway, broken by the gates at the ferry landing.
    awning([[s * ARM, -44.6], [s * ARM, -7]], 2.35, 4.6, 5.9)
    awning([[s * ARM, 4.7], [s * ARM, 42.4]], 2.35, 4.6, 5.9)
    gate(s * ARM - 2.6, s * ARM + 2.6, -7, 4.7, true)
    // Kiosks where the arms turn, and the square round the Swan's forecourt.
    for (const [x, y, r] of [[7.7, -47, 2.5], [8.3, 44.8, 2.4], [14.4, 43.6, 2.7], [14.4, 77.6, 2.7]]) kiosk(s * x, y, r)
    awning([[s * 14.4, 46.2], [s * 14.4, 75]], 1.95, 5.2, 6.7)
    awning([[s * 3.4, 77.2], [s * 11.8, 77.2]], 2.5, 5.2, 6.7)
    // The arc round the Dolphin's fountain.
    awning([[9.6, -48.6], [15.7, -52], [20.6, -58], [22.5, -65.6], [21.6, -72.4], [18.4, -79.3], [12.6, -85], [7.2, -87.4]].map(([x, y]): XY => [s * x, y]), 1.95, 4.4, 5.8)
  }
  gate(-3.3, 3.3, 69.7, 80, false)
  // The awning out over the water to the boat landing.
  awning([[-23.4, -1.8], [-10.5, -1.8]], 2.3, 4.3, 5.4)

  return [
    { part: aqua, material: { ...finish('awning-green', 0x9fbdb5) } }, { part: coral, material: { ...CORAL } },
    { part: post, material: { ...SHADE } }, { part: pale, material: { ...PALE } },
    { part: lamp, material: { ...finish('lamp-awning', AQUA.color) } },
  ]
}

if (import.meta.main) await writeBoth('wdw-swan-dolphin-walkway', 'Swan and Dolphin walkway', walkway)
