/**
 * Wasserkunst, Wismar: the twelve-sided Dutch Renaissance pump house on the
 * market square, built about 1579-1602 to Philipp Brandin's design, on the raised
 * platform of 1861: original procedural geometry, CC0-1.0.
 * bun generators/wismar-wasserkunst.ts
 * Writes models/wismar-wasserkunst.glb (Low) and
 * models/wismar-wasserkunst.detail.glb (High).
 *
 * Model frame: x east, y north, z up, metres, turned by bearing 358 so that
 * the door and the stairs face -y and the "Nix und Nixe" fountain +y. The
 * twelve-gon's faces lie on multiples of 30 degrees, its corners on 15 + 30k.
 * Origin = the middle of the platform, 11.466444 E, 53.891153 N, taken from
 * the orthophoto: OSM's outlines sit 1.4 m east of it (the nearby town hall
 * agrees between the two within 0.5 m).
 *
 * What makes it the Wasserkunst, and how each is drawn
 * 1. The bell-shaped copper roof, green since long before the newest photos
 *    (June 2026), twelve smooth-curved sides; standing seams in the detail.
 * 2. The open six-sided timber lantern, nearly black, under a second small
 *    bell with spire, gilt ball and weather vane.
 * 3. Twelve herm pillars: pedestal, tapering shaft, figure with head; gilt
 *    flutes beside the door, garlands and drops on the others. The figures
 *    are posed masses, not portraits.
 * 4. Twelve wrought-iron grilles of crossing bars with gilt rosettes, in the
 *    low model at half their density. The iron's pale grey shares the stone
 *    material to keep to six.
 * 5. Red inscription bands over and under the grilles, plain by intent; the
 *    two coats of arms on the north face.
 * 6. Twelve dragon waterspouts at the eave's corners.
 * 7. The round granite platform with its foot step, planted bed, railing,
 *    six amber lamps on pillars, south stairs, and the fountain with the
 *    bronze figures "Nix und Nixe" on the north.
 * Left out: the lettering, the small iron stars inside the grilles, the dark
 * weather stains on the copper's south side, the vents, the bollards.
 *
 * Night: the amber lamps and the gilt ornament share a `window` material and
 * glow; the pavilion's stone carries a soft floodlight. The only dusk photo
 * shows the Christmas lighting, so its strength is a guess.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: parts way/1208338392 (platform,
 *   1.2 m), 1208338393 (12 sides), 1208338394 (lantern), fountain
 *   way/1208338391. way/39386859 carries the Wasserkunst's Wikidata id but is
 *   the house Am Markt 19, 40 m to the east: not replaced.
 * - (c) GeoBasis-DE/M-V: DOM1 surface model, https://www.geodaten-mv.de/dienste/dom_wcs;
 *   DGM bare earth, https://www.geodaten-mv.de/dienste/dgm_wcs; digital
 *   orthophoto 20 cm, https://www.geodaten-mv.de/dienste/adv_dop.
 * - Published: twelve sides, limestone corners, copper hood with six-sided
 *   lantern, dates (https://de.wikipedia.org/wiki/Wasserkunst_Wismar).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Wismar, Wasserkunst -- 2024 -- 4761" (south-east, the proportions), Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar,_Wasserkunst_--_2024_--_4761.jpg
 *   "Wismar, Wasserkunst -- 2024 -- 4758" (south-east, with the platform), Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar,_Wasserkunst_--_2024_--_4758.jpg
 *   "Brunnenhaus, Wasserkunst Seitenansicht, Wismar" (south, the door and stairs), Holger Krause, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Brunnenhaus,_Wasserkunst_Seitenansicht,_Wismar.jpg
 *   "Brunnenhaus, Wasserkunst, Wismar" (north, the arms and the fountain), Holger Krause, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Brunnenhaus,_Wasserkunst,_Wismar.jpg
 *   "Wasserkunst in Wismar (2)" (north-north-east, from afar), Krzysztof Golik, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wasserkunst_in_Wismar_(2).jpg
 *   "Wasserkunst in Wismar (1)" (south-east), Krzysztof Golik, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wasserkunst_in_Wismar_(1).jpg
 *   "Wasserkunst Wismar 2026" (west-north-west, June 2026), Андрей Романенко, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wasserkunst_Wismar_2026.jpg
 *   "Brunnen Am Markt (Wismar) Wasserkunst" (south-west), OTFW, Berlin, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Brunnen_Am_Markt_(Wismar)_Wasserkunst.jpg
 *   "Wismar Wasserkunst 08" (south-west), J.-H. Janßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_Wasserkunst_08.jpg
 *   "Wismar - Wasserkunst Wismar - 20200816170244" (north, sunlit), QCA7, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wismar_-_Wasserkunst_Wismar_-_20200816170244.jpg
 *   "Brunnenhaus, Wasserkunst Detail, Wismar" (Nix und Nixe), Holger Krause, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Brunnenhaus,_Wasserkunst_Detail,_Wismar.jpg
 *   "Brunnen Am Markt (Wismar) Wasserkunst3" (Nix und Nixe from the side), OTFW, Berlin, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Brunnen_Am_Markt_(Wismar)_Wasserkunst3.jpg
 *   "Wasserkunst Wismar 02" (dusk in December, the lamps lit), Derbrauni, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Wasserkunst_Wismar_02.jpg
 *
 * Measured / estimated (z = 0 is the lowest ground at the foot step)
 * - Platform radius 6.9 m: orthophoto. Coping 1.45 m, about 1.1 m over the paving
 *   at its foot (0.2-0.5 m on the map's terrain): photo with a person beside
 *   it, OSM 1.2. The bed's rise to 2.1 m: photos, DOM1 (1.8 m).
 * - Every radius and height of the pavilion: pixels of the two upright
 *   photos by D. Rabich, scaled to the platform in the photo by K. Golik;
 *   eave 6.0 m, lantern roof's foot 11.8 m, its top 14.1 m, tip 16.9 m. DOM1's
 *   1 m cells give 13.2 m at the axis, as they should for this shape.
 * - Orientation: the six lamps and the stairs in the orthophoto, checked in
 *   the photos from north and south.
 * - Doubts: no published height was found. OSM tags 14 m and a smaller plan
 *   (pavilion 5.9 m across, platform 11.7 m) than the orthophoto shows.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type MaterialSpec, Part, type V3, writeGlb } from './mesh'
import { finish } from './palette'

type XY = [number, number]
const RAD = Math.PI / 180

// ===== Heights and radii (radii are to the twelve-gon's corners) ============
const BASE = 1.75 // the ground of the raised bed at the pavilion's wall
const CORE = 3.25
const EAVE = 6.0
/** The bell: corner radius and height from the eave to the lantern. */
const BELL: [number, number][] = [[3.74, 6.0], [3.28, 6.17], [2.86, 6.55], [2.54, 7.1], [2.34, 7.66], [2.17, 8.28], [2.0, 8.69], [1.74, 9.1], [1.42, 9.46], [1.02, 9.76]]
const CAP: [number, number][] = [[1.38, 12.28], [1.02, 12.6], [0.81, 13.08], [0.74, 13.55], [0.65, 13.95], [0.42, 14.35], [0.1, 14.75]]
/** The platform: foot step, battered wall, coping. */
const STEP = { r: 7.55, z: 0.46 }, WALL = { r0: 7.05, r1: 6.8, z: 1.21 }, COPE = { r0: 6.45, r1: 6.92, z: 1.45 }
/** The pavilion is drawn to the pixels of one photo, then scaled to the platform it stands on. */
const SCALE = 0.925, FLOOR = 2.1

function build(detail: boolean) {
  const stone = new Part(), patina = new Part(), dark = new Part(), gold = new Part(), red = new Part(), grass = new Part(), white = new Part()
  const hi = <T>(a: T, b: T): T => (detail ? a : b)

  /** A planar convex polygon, its winding chosen to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a: V3, i: number) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const p = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < p.length - 1; i++) part.tri(p[0], p[i], p[i + 1])
  }
  /** Compass azimuth (model frame) and radius to a point. */
  const at = (az: number, r: number, z: number): V3 => [r * Math.sin(az * RAD), r * Math.cos(az * RAD), z]
  /** A regular ring of `n` corners, the first at azimuth `a0`, counter-clockwise from above. */
  const ngon = (n: number, a0: number, r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => at(a0 - 360 * i / n, r, z))
  /** A solid of revolution over an n-gon: profile [radius, height] from the bottom up. */
  function turned(part: Part, n: number, a0: number, prof: [number, number][], o: { top?: boolean; bottom?: boolean; smooth?: boolean; round?: boolean; c?: XY } = {}) {
    const [cx, cy] = o.c ?? [0, 0], mv = (p: V3): V3 => [p[0] + cx, p[1] + cy, p[2]]
    const rings = prof.map(([r, z]: XY) => ngon(n, a0, r, z).map(mv)), ap = Math.cos(Math.PI / n)
    const slope = prof.map((_: XY, k: number): XY => {
      const a = prof[Math.max(0, k - 1)], b = prof[Math.min(prof.length - 1, k + 1)], dr = (b[0] - a[0]) * ap, dz = b[1] - a[1], l = Math.hypot(dr, dz) || 1
      return [dz / l, -dr / l]
    })
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, mid = a0 - 360 * (i + 0.5) / n
      for (let k = 0; k < prof.length - 1; k++) {
        const [a, b, c, d] = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]
        if (o.smooth || o.round) {
          const N = (kk: number, az: number): V3 => [slope[kk][0] * Math.sin(az * RAD), slope[kk][0] * Math.cos(az * RAD), slope[kk][1]]
          const ai = o.round ? a0 - 360 * i / n : mid, aj = o.round ? a0 - 360 * (i + 1) / n : mid
          if (prof[k][0] > 1e-3) part.tri(a, b, c, undefined, undefined, undefined, [N(k, ai), N(k, aj), N(k + 1, aj)])
          if (prof[k + 1][0] > 1e-3) part.tri(a, c, d, undefined, undefined, undefined, [N(k, ai), N(k + 1, aj), N(k + 1, ai)])
        } else {
          if (prof[k][0] > 1e-3) part.tri(a, b, c)
          if (prof[k + 1][0] > 1e-3) part.tri(a, c, d)
        }
      }
    }
    if (o.top) part.cap(rings[rings.length - 1], true)
    if (o.bottom) part.cap(rings[0], false)
  }

  /** A local frame: s to the right seen from outside, d outwards, h up. */
  function frame(az: number, r: number) {
    const o: XY = [Math.sin(az * RAD), Math.cos(az * RAD)], t: XY = [-o[1], o[0]]
    const P = (s: number, h: number, d = 0): V3 => [o[0] * (r + d) + t[0] * s, o[1] * (r + d) + t[1] * s, h]
    const N: V3 = [o[0], o[1], 0]
    const flat = (part: Part, pts: XY[], d: number) => poly(part, pts.map(([s, h]: XY) => P(s, h, d)), N)
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = 0.06) => flat(part, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], d)
    const bar = (part: Part, p: XY, q: XY, w: number, d: number) => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l * w / 2, ny = (q[0] - p[0]) / l * w / 2
      flat(part, [[p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny], [p[0] + nx, p[1] + ny]], d)
    }
    /** A block between two depths, tapering from [half width, depth] at the bottom to the same at the top. */
    const taper = (part: Part, s: number, h0: number, h1: number, d0: number, a: XY, b: XY, skip = '') => {
      const A: V3[] = [P(s - a[0], h0, d0), P(s + a[0], h0, d0), P(s + a[0], h0, a[1]), P(s - a[0], h0, a[1])]
      const B: V3[] = [P(s - b[0], h1, d0), P(s + b[0], h1, d0), P(s + b[0], h1, b[1]), P(s - b[0], h1, b[1])]
      poly(part, [A[3], A[2], B[2], B[3]], N)
      poly(part, [A[1], A[2], B[2], B[1]], [t[0], t[1], 0])
      poly(part, [A[0], A[3], B[3], B[0]], [-t[0], -t[1], 0])
      if (skip.includes('k') === false) poly(part, [A[0], A[1], B[1], B[0]], [-N[0], -N[1], 0])
      if (!skip.includes('t')) poly(part, B, [0, 0, 1])
      if (!skip.includes('b')) poly(part, A, [0, 0, -1])
    }
    const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = '') =>
      taper(part, (s0 + s1) / 2, h0, h1, d0, [(s1 - s0) / 2, d1], [(s1 - s0) / 2, d1], skip)
    const disc = (part: Part, s: number, h: number, w: number, d: number, n = 6, ht = w) =>
      flat(part, Array.from({ length: n }, (_, i): XY => [s + w * Math.cos(2 * Math.PI * (i + 0.5) / n), h + ht * Math.sin(2 * Math.PI * (i + 0.5) / n)]), d)
    /** A closed gilt boss standing off the wall: a low pyramid, so its side shows too. */
    const boss = (part: Part, s: number, h: number, w: number, d0: number, d1: number, n: number, ht = w) => {
      const pt = (i: number): V3 => P(s + w * Math.cos(2 * Math.PI * (i + 0.5) / n), h + ht * Math.sin(2 * Math.PI * (i + 0.5) / n), d0)
      for (let i = 0; i < n; i++) poly(part, [pt(i), pt(i + 1), P(s, h, d1)], N)
    }
    return { P, N, t, o, flat, quad, bar, taper, block, disc, boss }
  }
  /** A small round mass: an octahedron-like ball of `n` sides. */
  const ball = (part: Part, p: V3, r: number, n = hi(8, 6), squash = 1) => {
    const m = hi(3, 2), prof = Array.from({ length: 2 * m + 1 }, (_, k): XY => [r * Math.cos(Math.PI / 2 * (k / m - 1)), p[2] + r * squash * Math.sin(Math.PI / 2 * (k / m - 1))])
    turned(part, n, 0, prof, { round: true, c: [p[0], p[1]] })
  }
  /** A round or square bar between two points. */
  function rod(part: Part, a: V3, b: V3, w: number, w1 = w, n = 4) {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d)
    const u: V3 = Math.abs(d[2]) / l > 0.9 ? [1, 0, 0] : [-d[1] / Math.hypot(d[0], d[1]), d[0] / Math.hypot(d[0], d[1]), 0]
    const k = (u[0] * d[0] + u[1] * d[1] + u[2] * d[2]) / l / l, e: V3 = [u[0] - d[0] * k, u[1] - d[1] * k, u[2] - d[2] * k], el = Math.hypot(...e)
    const f: V3 = [e[0] / el, e[1] / el, e[2] / el], g: V3 = [(d[1] * f[2] - d[2] * f[1]) / l, (d[2] * f[0] - d[0] * f[2]) / l, (d[0] * f[1] - d[1] * f[0]) / l]
    const ring = (p: V3, r: number) => Array.from({ length: n }, (_, i): V3 => {
      const c = r * Math.cos(2 * Math.PI * (i + 0.5) / n), s = r * Math.sin(2 * Math.PI * (i + 0.5) / n)
      return [p[0] + f[0] * c + g[0] * s, p[1] + f[1] * c + g[1] * s, p[2] + f[2] * c + g[2] * s]
    })
    const A = ring(a, w / 2), B = ring(b, w1 / 2)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, m: V3 = [(A[i][0] + A[j][0]) / 2 - a[0], (A[i][1] + A[j][1]) / 2 - a[1], (A[i][2] + A[j][2]) / 2 - a[2]]
      poly(part, [A[i], A[j], B[j], B[i]], m)
    }
    poly(part, A, [-d[0], -d[1], -d[2]]); poly(part, B, d)
  }

  // ===== The raised platform =================================================
  const M = hi(48, 24)
  turned(stone, M, 0, [[STEP.r, 0], [STEP.r, STEP.z]])
  turned(stone, M, 0, [[STEP.r, STEP.z], [WALL.r0, STEP.z]])
  turned(stone, M, 0, [[WALL.r0, STEP.z], [WALL.r1, WALL.z]])
  turned(stone, M, 0, [[WALL.r1, WALL.z], [COPE.r1, WALL.z], [COPE.r1, COPE.z], [COPE.r0, COPE.z]])
  // the planted bed, rising to the pavilion
  turned(grass, M, 0, [[COPE.r0, COPE.z], [2.8, FLOOR + 0.06]])

  // The railing: a rail on posts, its crossed bars in the detail model.
  {
    const rr = 6.68, z0 = COPE.z, seg = (a0: number, a1: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, p = at(a, rr, 0), q = at(b, rr, 0)
        for (const [z, w] of detail ? [[z0 + 0.1, 0.06], [z0 + 0.62, 0.06]] : [[z0 + 0.6, 0.08]]) rod(dark, [p[0], p[1], z], [q[0], q[1], z], w)
        if (detail) {
          const mz = 3
          for (let k = 0; k < mz; k++) {
            const l = (u: number, z: number): V3 => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, z]
            const u0 = k / mz, u1 = (k + 1) / mz, b0 = z0 + 0.12, b1 = z0 + 0.6
            for (const [e, f] of [[u0, u1], [u1, u0]]) {
              const w = 0.018 / Math.hypot(q[0] - p[0], q[1] - p[1]) * 2
              for (const s of [-1, 1]) {
                const off = (v: V3): V3 => [v[0] + Math.sin((a + b) / 2 * RAD) * 0.012 * s, v[1] + Math.cos((a + b) / 2 * RAD) * 0.012 * s, v[2]]
                poly(dark, [l(e - w, b0), l(e + w, b0), l(f + w, b1), l(f - w, b1)].map(off), [Math.sin((a + b) / 2 * RAD) * s, Math.cos((a + b) / 2 * RAD) * s, 0])
              }
            }
            // the fleurons along the top rail
            const c = l(u0 + 0.5 / mz, z0 + 0.64)
            const tip: V3 = [c[0], c[1], z0 + 0.8], az = (a + b) / 2
            const e = at(az - 90, 0.045, 0), o = at(az, 0.02, 0)
            const K: V3[] = [[c[0] + e[0], c[1] + e[1], c[2]], [c[0] + o[0], c[1] + o[1], c[2]], [c[0] - e[0], c[1] - e[1], c[2]], [c[0] - o[0], c[1] - o[1], c[2]]]
            for (let g = 0; g < 4; g++) { const A = K[g], B = K[(g + 1) % 4]; poly(dark, [A, B, tip], [(A[0] + B[0]) / 2 - c[0], (A[1] + B[1]) / 2 - c[1], 0.05]) }
          }
        }
      }
    }
    for (let k = 0; k < 6; k++) {
      const a = 30 + 60 * k
      seg(a + 2, a + 58, hi(8, 4))
      const posts = a === 150 ? [15, 25.5, 34.5, 45] : [20, 40]
      for (const d of posts) {
        const p = at(a + d, rr, 0)
        rod(dark, [p[0], p[1], z0 - 0.02], [p[0], p[1], z0 + 0.82], hi(0.1, 0.13))
        if (detail) ball(dark, [p[0], p[1], z0 + 0.84], 0.06, 6)
      }
    }
  }

  // Six lamps on granite pillars.
  for (let k = 0; k < 6; k++) {
    const a = 30 + 60 * k, f = frame(a, 6.7), c: XY = [f.P(0, 0)[0], f.P(0, 0)[1]], z = COPE.z
    f.block(stone, -0.28, 0.28, 0.2, z + 0.22, -0.24, 0.3, 'b')
    f.taper(stone, 0, z + 0.22, z + 0.9, -0.2, [0.22, 0.2], [0.17, 0.16], 'b')
    const T = (part: Part, n: number, prof: XY[], o = {}) => turned(part, n, a, prof, { c, ...o })
    if (detail) T(dark, 8, [[0.15, z + 0.9], [0.15, z + 1.0], [0.09, z + 1.06], [0.13, z + 1.18], [0.07, z + 1.34], [0.06, z + 1.56], [0.17, z + 1.66]], { round: true, top: true })
    else T(dark, 6, [[0.15, z + 0.9], [0.1, z + 1.3], [0.16, z + 1.66]], { round: true, top: true })
    T(gold, 6, [[0.14, z + 1.66], [0.23, z + 2.06]])
    T(patina, 6, [[0.31, z + 2.03], [0.17, z + 2.2], [0.04, z + 2.38], [0.02, z + 2.5]], { bottom: true, top: true })
    if (detail) for (let i = 0; i < 6; i++) {
      const p = at(a + 60 * i, 0.15, 0), q = at(a + 60 * i, 0.24, 0)
      rod(dark, [c[0] + p[0], c[1] + p[1], z + 1.64], [c[0] + q[0], c[1] + q[1], z + 2.06], 0.04)
    }
    if (detail) for (const s of [-1, 1]) rod(dark, f.P(0, z + 1.5), f.P(0.26 * s, z + 1.5), 0.035)
  }

  // The stairs to the south gate, and the stepping stones up to the door.
  {
    const f = frame(180, 0)
    for (let i = 0; i < 5; i++) f.block(stone, -0.6 + i * 0.02, 0.6 - i * 0.02, 0, 0.5 + i * 0.18, 6.6, 8.3 - i * 0.28, 'bk')
    if (detail) for (let i = 0; i < 4; i++) f.block(stone, -0.35, 0.35, COPE.z - 0.1 + i * 0.12, COPE.z + 0.21 + i * 0.122, 3.65 + (3 - i) * 0.68, 4.15 + (3 - i) * 0.68, 'b')
  }

  // "Nix und Nixe", the two waterspouts on the north side.
  {
    const f = frame(0, 0), TOP = 0.89, K = 0.82, Z = (z: number) => TOP + (z - 1.0) * K
    f.block(stone, -0.5, 0.5, 0.2, TOP, 6.7, 7.5, 'bk')
    // the basin: a rim around a sunken floor
    const O: XY[] = [[-0.85, 7.3], [0.85, 7.3], [0.85, 8.2], [0.55, 8.65], [-0.55, 8.65], [-0.85, 8.2]], I: XY[] = [[-0.6, 7.45], [0.6, 7.45], [0.6, 8.15], [0.4, 8.42], [-0.4, 8.42], [-0.6, 8.15]]
    const V = ([s, d]: XY, h: number) => f.P(s, h, d)
    O.forEach((a: XY, i: number) => {
      const j = (i + 1) % O.length, b = O[j], ia = I[i], ib = I[j], m: V3 = [...f.P((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2 - 7.9)] as V3
      poly(stone, [V(a, 0), V(b, 0), V(b, 0.6), V(a, 0.6)], m)
      poly(stone, [V(a, 0.6), V(b, 0.6), V(ib, 0.6), V(ia, 0.6)], [0, 0, 1])
      poly(stone, [V(ia, 0.6), V(ib, 0.6), V(ib, 0.52), V(ia, 0.52)], [-m[0], -m[1], 0.01])
    })
    poly(dark, I.map((p: XY) => V(p, 0.52)), [0, 0, 1])
    for (const s of [-0.24, 0.24]) {
      const c = f.P(s, Z(0), 7.22), C: XY = [c[0], c[1]]
      turned(dark, hi(8, 6), 0, [[0.12, Z(0.98)], [0.1, Z(1.2)], [0.14, Z(1.42)], [0.055, Z(1.5)]], { round: true, c: C, top: true })
      ball(dark, [c[0], c[1], Z(1.61)], 0.09, hi(8, 6), 1.15)
      if (detail) {
        f.block(dark, s - 0.17, s + 0.17, Z(1.26), Z(1.34), 7.22, 7.38) // folded arms
        for (const k of [-1, 1]) rod(dark, f.P(s + k * 0.15, Z(1.44), 7.22), f.P(s + k * 0.17, Z(1.28), 7.3), 0.08)
        rod(dark, f.P(s, Z(1.1), 7.3), f.P(s, Z(0.9), 7.52), 0.15, 0.12, 6) // the fish's head, spouting
        // the scaly tail curling up behind
        const loop: V3[] = [f.P(s, Z(1.04), 7.14), f.P(s, Z(1.1), 6.98), f.P(s, Z(1.26), 6.95), f.P(s, Z(1.36), 7.02)]
        for (let i = 0; i < 3; i++) rod(dark, loop[i], loop[i + 1], 0.13 - i * 0.025, 0.11 - i * 0.025, 6)
      }
    }
  }

  // ===== The twelve-sided pavilion ===========================================
  const all = [stone, patina, dark, gold, red, grass, white], from = all.map((p: Part) => p.pos.length)
  const G0 = 2.36, G1 = 4.92, APO = CORE * Math.cos(15 * RAD) // the grille's sill and head; the wall plane
  turned(dark, 12, 15, [[CORE, 1.6], [CORE, 5.75]])
  turned(stone, 12, 15, [[CORE + 0.26, 1.6], [CORE + 0.26, BASE + 0.15], [CORE + 0.16, BASE + 0.15], [CORE + 0.16, G0], [CORE - 0.05, G0]])
  turned(stone, 12, 15, [[CORE - 0.05, G1], [CORE + 0.14, G1], [CORE + 0.14, 5.62], [CORE - 0.05, 5.62]])
  // the dark timber cornice and the copper bell
  turned(dark, 12, 15, detail ? [[3.3, 5.56], [3.44, 5.56], [3.44, 5.66], [3.56, 5.74], [3.6, 5.86], [3.74, 5.92], [3.74, EAVE]] : [[3.3, 5.56], [3.46, 5.56], [3.5, 5.72], [3.74, 5.88], [3.74, EAVE]])
  turned(patina, 12, 15, BELL, { smooth: true })
  turned(patina, 12, 15, [[3.74, EAVE - 0.05], [3.8, EAVE - 0.05], [3.8, EAVE + 0.02], [3.6, EAVE + 0.09]])

  for (let k = 0; k < 12; k++) {
    const az = 30 * k, f = frame(az, APO), door = k === 6, arms = k === 0
    const hw = 0.64
    // the wrought-iron grille: uprights and two sets of slanting bars
    const step = hi(hw / 2, hw), rise = hi(0.4, 0.62), bw = hi(0.05, 0.085), h0 = G0 + 0.04, h1 = G1 - 0.04
    for (let s = -hw + step; s < hw - 0.01; s += step) f.quad(stone, s - bw / 2, s + bw / 2, h0, h1, 0.06)
    const slope = rise / 2 / step
    for (const sg of [-1, 1]) for (let c = h0 - hw * slope * 2 + 0.02; c < h1 + hw * slope * 2; c += rise) {
      // the line h = c + sg * slope * s, clipped to the opening
      const y = (s: number) => c + sg * slope * s
      let s0 = -hw, s1 = hw
      const clip = (h: number) => (h - c) / (sg * slope)
      for (const h of [h0, h1]) {
        const x = clip(h)
        if ((h === h0) === (sg > 0)) s0 = Math.max(s0, x)
        else s1 = Math.min(s1, x)
      }
      if (s1 - s0 > 0.12) f.bar(stone, [s0, y(s0)], [s1, y(s1)], bw, 0.06)
    }
    // frame of the grille
    for (const s of [-1, 1]) f.quad(stone, s * hw - 0.04, s * hw + 0.04, h0, h1, 0.06)
    // gilt rosettes where the bars cross
    for (let i = -2; i <= 2; i++) {
      const s = i * hw / 2
      if (!detail && Math.abs(i) !== 1 && i !== 0) continue
      if (detail) for (let h = h0 + (i % 2 ? 0.02 : 0.22); h <= h1 + 0.01; h += 0.4) f.boss(gold, s, Math.min(h + 0.0, h1), 0.062, 0.07, 0.12, 6)
      else for (let h = h0 + (i ? 0.33 : 0.02 + 0.62); h < h1 - 0.1; h += 0.62) f.disc(gold, s, h, 0.085, 0.13, 4)
    }

    // the inscription bands: plain red panels
    const band = (CORE + 0.14) * Math.cos(15 * RAD) - APO, foot = (CORE + 0.16) * Math.cos(15 * RAD) - APO
    if (arms) for (const s of [-0.3, 0.3]) {
      // the two coats of arms: white shields with Wismar's red bars (the left one with Mecklenburg's
      // black bull beside them) in red and gilt mantling, under gilt helmets with red crests
      const sh: XY[] = [[s - 0.13, 5.31], [s + 0.13, 5.31], [s + 0.13, 5.17], [s, 5.05], [s - 0.13, 5.17]]
      for (const t of [-1, 1]) {
        f.flat(red, [[s + t * 0.17, 5.33], [s + t * 0.28, 5.27], [s + t * 0.26, 5.1], [s + t * 0.17, 5.1]], band + 0.06)
        f.flat(gold, [[s + t * 0.1, 5.4], [s + t * 0.22, 5.44], [s + t * 0.27, 5.32], [s + t * 0.12, 5.3]], band + 0.1)
      }
      f.flat(gold, [[s - 0.155, 5.33], [s + 0.155, 5.33], [s + 0.155, 5.16], [s, 5.02], [s - 0.155, 5.16]], band + 0.14) // the shield's gilt rim
      f.flat(white, sh, band + 0.18)
      const l = s < 0 ? s : s - 0.13
      for (const h of hi([5.25, 5.15], [5.2])) f.quad(red, l, s + 0.13, h - 0.03, h + 0.03, band + 0.22)
      if (s < 0 && detail) f.disc(dark, s - 0.065, 5.22, 0.045, band + 0.22, 6)
      f.disc(gold, s, 5.39, 0.07, band + 0.14, 6) // the helmet
      if (detail) f.disc(red, s, 5.49, 0.06, band + 0.14, 6) // its crest
    } else f.quad(red, -0.55, 0.55, 5.08, 5.48, band + 0.06)
    if (door) {
      f.block(stone, -0.66, 0.66, BASE, G0 + 0.02, 0.1, foot + 0.07, 'kb')
      if (detail) for (const s of [-0.48, -0.16, 0.16, 0.48]) f.quad(dark, s - 0.1, s + 0.1, BASE + 0.14, G0 - 0.08, foot + 0.13)
      else f.quad(dark, -0.5, 0.5, BASE + 0.14, G0 - 0.08, foot + 0.13)
    } else f.quad(red, -0.55, 0.55, BASE + 0.24, G0 - 0.07, foot + 0.06)

    // ----- the herm pier at the corner to the right of this face -----
    const h = frame(az + 15, CORE), plain = k === 5 || k === 6 || k === 7 // fluted shafts near the door
    h.block(stone, -0.27, 0.27, 1.6, 2.32, -0.2, 0.27, 'bk')
    h.block(stone, -0.21, 0.21, 2.32, 5.6, -0.2, 0.12, 'bk') // the pilaster behind
    h.taper(stone, 0, 2.42, 4.78, -0.1, [0.13, 0.2], [0.2, 0.24], 'bk')
    if (detail) h.block(stone, -0.17, 0.17, 2.3, 2.44, -0.1, 0.25, 'bk')
    h.block(stone, -0.25, 0.25, 4.78, 4.96, -0.1, 0.3, 'k')
    // the figure: torso, shoulders and head
    const q = h.P(0, 0, 0.2), Q: XY = [q[0], q[1]]
    if (detail) {
      h.taper(stone, 0, 4.96, 5.14, 0, [0.14, 0.3], [0.11, 0.27], 'bkt')
      h.taper(stone, 0, 5.14, 5.34, 0, [0.11, 0.27], [0.17, 0.32], 'bkt')
      h.taper(stone, 0, 5.34, 5.4, 0, [0.17, 0.32], [0.08, 0.24], 'bk')
      for (const s of [-1, 1]) rod(stone, h.P(s * 0.2, 5.35, 0.18), h.P(s * 0.2, 5.14, 0.2), 0.1, 0.09)
      if (k % 2) rod(stone, h.P(-0.2, 5.16, 0.24), h.P(0.06, 5.2, 0.34), 0.08)
      ball(stone, [Q[0], Q[1], 5.48], 0.1, 8, 1.2)
      if (k % 3 === 0) h.boss(gold, 0, 5.27, 0.12, 0.33, 0.4, 6, 0.06)
    } else {
      h.taper(stone, 0, 4.96, 5.36, 0, [0.13, 0.27], [0.19, 0.32], 'bk')
      ball(stone, [Q[0], Q[1], 5.47], 0.12)
    }
    // gilt ornament on the shaft: flutes beside the door, garlands and drops elsewhere
    const D = (z: number) => 0.2 + 0.04 * (z - 2.42) / 2.36
    if (!detail) h.flat(gold, [[-0.045, 2.9], [0.045, 2.9], [0.08, 4.5], [-0.08, 4.5]], 0.31)
    else if (plain) for (const s of [-0.09, 0, 0.09]) for (const [a, b] of [[2.6, 3.3], [3.4, 3.95], [4.05, 4.6]]) h.flat(gold, [[s * 0.8 - 0.024, a], [s * 0.8 + 0.024, a], [s * 1.1 + 0.026, b], [s * 1.1 - 0.026, b]], D(b) + 0.06)
    else {
      h.boss(gold, 0, 4.87, 0.075, 0.31, 0.38, 8)
      h.flat(gold, [[-0.07, 3.98], [0.07, 3.98], [0.03, 4.5], [-0.03, 4.5]], D(4.5) + 0.06)
      for (const s of [-1, 1]) for (const [z, o] of [[4.42, 0.06], [4.28, 0.11], [4.12, 0.14]] as XY[]) h.boss(gold, s * o, z, 0.034, D(4.5) + 0.04, D(4.5) + 0.1, 6)
      h.boss(stone, 0, 3.78, 0.1, D(4), D(4) + 0.08, 8)
      h.boss(gold, 0, 3.46, 0.045, D(3.5) + 0.02, D(3.5) + 0.1, 6, 0.06)
      h.boss(gold, 0, 2.74, 0.04, D(3) + 0.02, D(3) + 0.1, 6, 0.11)
      for (const s of [-0.19, 0.19]) for (const z of [2.75, 3.42, 4.05]) h.boss(gold, s, z, 0.035, 0.14, 0.21, 6, z < 3 ? 0.08 : 0.05)
    }

    // ----- the eave's dragon waterspout and the seam up the bell -----
    const g = frame(az + 15, 3.7)
    if (detail) {
      rod(patina, g.P(0, 5.97, -0.1), g.P(0, 5.98, 0.36), 0.14, 0.12, 6)
      rod(patina, g.P(0, 6.0, 0.34), g.P(0, 6.12, 0.62), 0.16, 0.08) // upper jaw
      rod(patina, g.P(0, 5.97, 0.34), g.P(0, 5.82, 0.58), 0.12, 0.05) // lower jaw
      for (const s of [-1, 1]) rod(patina, g.P(0, 6.04, 0.3), g.P(s * 0.15, 6.16, 0.2), 0.09, 0.03) // ears
      rod(patina, g.P(0, 6.02, 0.32), g.P(0, 6.4, 0.3), 0.045)
      rod(patina, g.P(-0.08, 6.3, 0.3), g.P(0.08, 6.3, 0.3), 0.045)
      // the standing seam, a small ridge over the corner
      for (let i = 0; i < BELL.length - 1; i++) {
        const [a, b] = [BELL[i], BELL[i + 1]].map(([r, z]: XY) => ({ m: at(az + 15, r + 0.045, z + 0.03), l: frame(az + 15, r - 0.03).P(-0.05, z), r: frame(az + 15, r - 0.03).P(0.05, z) }))
        for (const e of ['l', 'r'] as const) { const s = e === 'l' ? -1 : 1; poly(patina, [a[e], a.m, b.m, b[e]], [h.t[0] * s + h.o[0] * 0.2, h.t[1] * s + h.o[1] * 0.2, 0.3]) }
      }
    } else {
      rod(patina, g.P(0, 5.97, -0.1), g.P(0, 6.0, 0.6), 0.17, 0.12)
      rod(patina, g.P(0, 6.0, 0.4), g.P(0, 6.36, 0.36), 0.12, 0.04)
    }
  }

  // ===== The six-sided lantern ===============================================
  turned(patina, 6, 45, [[1.12, 9.62], [1.1, 9.86], [1.0, 10.1], [1.0, 10.18]])
  turned(dark, 6, 45, [[0.97, 10.18], [0.97, 10.72], [1.12, 10.8], [1.12, 10.94]], { top: true })
  for (let k = 0; k < 6; k++) {
    const a = 45 + 60 * k, h = frame(a, 0.86), f = frame(a + 30, 0.97 * Math.cos(30 * RAD))
    if (detail) {
      // the copper scroll ornament on the drum, and the carved posts
      f.disc(patina, 0, 10.46, 0.1, 0.07, 8, 0.15)
      for (const s of [-1, 1]) f.bar(patina, [s * 0.06, 10.48], [s * 0.3, 10.3], 0.08, 0.07)
      h.block(dark, -0.09, 0.09, 10.9, 12.1, -0.09, 0.07, 'tb')
      h.block(dark, -0.11, 0.11, 10.9, 11.08, -0.1, 0.13, 'tb')
      h.taper(dark, 0, 11.08, 11.5, 0, [0.06, 0.1], [0.1, 0.14], 'k')
      h.taper(dark, 0, 11.5, 11.78, 0, [0.07, 0.11], [0.1, 0.16], 'k')
      const p = h.P(0, 0, 0.09)
      ball(dark, [p[0], p[1], 11.88], 0.09, 6, 1.15)
    } else h.block(dark, -0.11, 0.11, 10.9, 12.1, -0.1, 0.11, 'tb')
  }
  turned(dark, 6, 45, [[1.02, 12.02], [1.14, 12.06], [1.16, 12.16], [1.34, 12.22], [1.34, 12.28]], { bottom: true })
  turned(patina, 6, 45, CAP, { smooth: true })
  turned(patina, 6, 45, [[1.34, 12.23], [1.41, 12.23], [1.41, 12.3], [1.3, 12.36]])
  turned(patina, 6, 45, [[0.12, 14.7], [0.035, 15.72]], { top: true })
  ball(gold, [0, 0, 15.85], 0.19, 8, 0.95)
  // the weather vane: scrolls, a gilt banner and a triple flower
  rod(patina, [0, 0, 15.95], [0, 0, 17.6], hi(0.05, 0.08))
  if (detail) {
    for (const s of [-1, 1]) for (const [c, z, r] of [[0.16, 16.22, 0.14], [0.14, 16.5, 0.12]]) {
      const n = 8, p = (i: number): V3 => [s * (c - r * Math.cos(2 * Math.PI * i / n)), 0, z + r * Math.sin(2 * Math.PI * i / n)]
      for (let i = 0; i < n; i++) rod(patina, p(i), p(i + 1), 0.035)
    }
    for (const s of [-1, 1]) {
      rod(patina, [0, 0, 17.2], [s * 0.2, 0, 17.4], 0.035)
      ball(patina, [s * 0.23, 0, 17.44], 0.06, 6)
      rod(patina, [0, 0, 17.2], [0, s * 0.2, 17.4], 0.035)
      ball(patina, [0, s * 0.23, 17.44], 0.06, 6)
    }
    ball(patina, [0, 0, 17.65], 0.07, 6)
  } else ball(patina, [0, 0, 17.5], 0.16, 6)
  const flag: XY[] = [[-0.34, 16.78], [0.1, 16.72], [0.42, 16.84], [0.42, 17.0], [0.1, 16.94], [-0.34, 16.98]]
  for (const [a, b] of [[0, 1], [1, 2]]) for (const s of [-1, 1]) {
    const q = [flag[a], flag[b], flag[5 - b], flag[5 - a]].map(([x, z]: XY): V3 => [x, 0.02 * s, z])
    poly(gold, q, [0, s, 0])
  }

  // Scale the pavilion (glTF frame: y is up).
  all.forEach((p: Part, i: number) => {
    for (let k = from[i]; k < p.pos.length; k += 3) {
      p.pos[k] *= SCALE
      p.pos[k + 1] = FLOOR + (p.pos[k + 1] - BASE) * SCALE
      p.pos[k + 2] *= SCALE
    }
  })
  return { stone, patina, dark, gold, red, grass, white }
}

/** The pavilion's carved stone is washed with light at night; the platform, roof and spire are not. */
const lit = (p: V3, n: V3) => (p[2] > 1.8 && p[2] < 5.7 && Math.hypot(p[0], p[1]) < 4 ? 0.45 * (1 - Math.max(0, n[2])) : 0)

for (const detail of [false, true]) {
  const m = build(detail)
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: m.stone, material: { ...finish('wasserkunst-stone', 0xcdc0af), floodlight: lit } },
    { part: m.patina, material: finish('wasserkunst-patina', 0x9bb19f) },
    { part: m.dark, material: finish('wasserkunst-timber', 0x4b4844) },
    { part: m.gold, material: { name: 'window', color: 0xd8a83f, roughness: 0.45 } },
    { part: m.red, material: finish('wasserkunst-red', 0xa1453e) },
    { part: m.grass, material: finish('grass', 0x9aa578) },
    { part: m.white, material: finish('wasserkunst-arms-white', 0xf2eee6) },
  ]
  const id = 'wismar-wasserkunst'
  const glb = writeGlb(id, parts, { name: 'Wasserkunst, Wismar', license: 'CC0-1.0' })
  const file = join(import.meta.dir, '..', 'models', `${id}${detail ? '.detail' : ''}.glb`)
  writeFileSync(file, glb)
  const triangles = parts.reduce((sum, p) => sum + p.part.triangles, 0)
  console.log(`${file}: ${triangles} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
