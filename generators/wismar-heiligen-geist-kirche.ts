/**
 * Heiligen-Geist-Kirche, Wismar: the brick Gothic church of the Holy Spirit
 * hospital, an aisleless hall under one steep tile roof, with the hospital's
 * Langes Haus and its half-timbered end house grown onto the north side.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/wismar-heiligen-geist-kirche.ts
 *
 * writes models/wismar-heiligen-geist-kirche.glb (low) and .detail.glb.
 *
 * Frame: x east along the nave, y north, z up, metres; bearing 339.5 (the
 * south wall of the OSM outline runs at 69.5 degrees true). Origin 11.46140 E,
 * 53.89210 N. The end walls and the Langes Haus are not square to the nave
 * and follow the OSM corners. y = 0 is the lowest ground, at the north-west
 * corner of the end house (DGM 4.4 in the state grid); the street rises to
 * 4.4 m over it at the south-east corner, so each wall's doors, sills and
 * plinths sit at that wall's own ground. Elevation 0.
 *
 * Features
 * 1. One steep tile roof over the long hall, its dark timber eave board.
 * 2. The bare west gable: three tall windows, six slits, two, one; stubs on
 *    the rake, a block and cross at the apex. The same gable, skewed 18
 *    degrees, at the east.
 * 3. The hexagonal ridge turret: slate base, open copper lantern, bell-cast
 *    cap, spirelet, gilt ball and vane.
 * 4. The row of eight stepped buttresses with tile caps along Luebsche
 *    Strasse, pointed windows and two portals between them.
 * 5. The half-timbered clock dormer and two small hatch dormers.
 * 6. The twin-gabled north chapel with white blind lancets.
 * 7. The Langes Haus: north gable with paired openings, the timber oriel,
 *    dormers, windows in three storeys; the green half-timbered end house.
 * Secondary: the copper-capped clock turret on the north eave, chimney, north
 * portal. Detail only: window tracery, arch frames and sills, set-off
 * slates, full timber framing, clock hands, bell, vane, downpipes, shafts of
 * the street front.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: ways 97819856, 97819852 and
 *   parts 688219289-688219291, 688219293, 688219296, 688220575, 688302146,
 *   688302147. Plan only: the part heights are rough, and the turret part
 *   lies 3.6 m too far east against the DOM and the orthophoto.
 * - (c) GeoBasis-DE/M-V, DOM1 surface model and DGM bare earth, 1 m,
 *   https://www.geodaten-mv.de/dienste/dom_wcs , .../dgm_wcs ; digital
 *   orthophoto, https://www.geodaten-mv.de/dienste/adv_dop .
 * - Photos (https://commons.wikimedia.org/wiki/File:<name>), opened and used:
 *   "Holy Spirit church in Wismar (1).jpg", "(2).jpg", "(3).jpg", Krzysztof
 *     Golik, 2023, CC BY-SA 4.0
 *   "Wismar-HeiligenGeistKirche1-Bubo.JPG", Bubo, 2015, CC BY-SA 3.0
 *   "Wismar, Heiligen-Geist-Kirche, Außenansicht.JPG" and "Wismar,
 *     Heiligen-Geist Dachreiter.JPG", Siegfried von Brilon, 2013, CC BY-SA 3.0
 *   "Wismar Heilig Geist Hof 01.jpg", "02", "03", "06", "07" and "Wismar
 *     Heilig Geist Hof Neustadt 1 1a 02.jpg", J.-H. Janßen, 2019, CC BY-SA 4.0
 *   "Wismar-Heilig-Geist-Hof.jpg", "Wismar-Heilig-Geist-Hof-01.jpg", Störfix,
 *     2021, CC BY-SA 3.0 de
 *   "Wismar Georgenkirche Blick auf Heiligen-Geist-Kapelle.JPG", Assenmacher,
 *     2015, CC BY-SA 4.0
 *   "11 Wismar Heilig Geist 007.jpg", "010", "012", Tilman2007,
 *     2009, CC BY-SA 3.0
 *   "Wismar 2010-by-RaBoe-055.jpg", Ra Boe, 2011, CC BY-SA 3.0 de
 *   "2012.02.25.120449 Heiligen-Geist-Kirche Wismar.jpg", "2012.02.25.120738
 *     ...", Hermann Luyken, 2012, CC0
 *   "2010 Heiligen Geist Kirche Wismar Neustädter Strassenseite.JPG", "2010
 *     Heiligen-Geist-Kirche Wismar Hinterhof.JPG", Alma, 2010, CC BY-SA 3.0
 *   "Wismar Heiligen-Geist-Kirche 2008-06-10 013.jpg", Niteshift, CC BY 3.0
 *
 * Measured: plan (OSM), ridges, eaves, roof slopes, turret position (DOM).
 * Estimated from photos scaled on those: turret stages, gable tops, windows,
 * buttress stages, dormers, oriel. Colours: sampled from sunlit photos, pulled
 * to the palette. Nothing is taken from a published drawing.
 *
 * Simplified: the timber of the clock dormer and the oriel shares the dark
 * finish with slate; the sage green timber of the end house shares the
 * turret's copper; the clock's gold is cream (six materials).
 * Doubts: the 2023-24 surveys show scaffolding on the north and south sides,
 * masked by hand; the west front of the Langes Haus is photographed only
 * obliquely, so its window rhythm is approximate; the north wall between the
 * chapel and the Langes Haus is mostly behind trees. No night photo was
 * found, so only the windows glow.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Roof profiles: [y or x, height of the tiles' top] =====================
const RIDGE_Y = -4, RIDGE = 26.3
const SOUTH: XY[] = [[RIDGE_Y, RIDGE], [-10, 16.1], [-12.75, 12.75]]
const NORTH: XY[] = [[RIDGE_Y, RIDGE], [0.5, 18.2], [4.5, 13.9]]
const NORTH_LONG: XY[] = [[0.3, 18.5], [0.5, 18.2], [4.1, 14.35], [7.05, 11.2]]
const at = (prof: XY[], y: number): number => {
  for (let i = 0; i < prof.length - 1; i++) {
    const [a, za] = prof[i], [b, zb] = prof[i + 1]
    if ((y - a) * (y - b) <= 0) return za + (zb - za) * (y - a) / (b - a)
  }
  throw new Error(`off the roof at ${y}`)
}
/** The skewed end walls: x at a given y. */
const westX = (y: number): number => -23.2 + (y + 11.8) * (2.8 / 15.7)
const eastX = (y: number): number => 17.75 + (y + 11.8) * (4.05 / 11.9)

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), dark = new Part()
  const white = new Part(), win = new Part(), patina = new Part()
  const AN = detail ? 6 : 4

  // ----- solids --------------------------------------------------------------
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a: V3, i: number) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) part.tri(pts[0], pts[i], pts[i + 1])
  }
  const area2 = (p: XY[]): number => p.reduce((s: number, a: XY, i: number) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  /** Ear clipping by index, for outlines with shoulders. */
  function ears(p: XY[]): [number, number, number][] {
    const ix = p.map((_: XY, i: number) => i), out: [number, number, number][] = []
    if (area2(p) < 0) ix.reverse()
    const cr = (a: XY, b: XY, c: XY): number => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (ix.length > 3) {
      let cut = false
      for (let i = 0; i < ix.length; i++) {
        const a = ix[(i + ix.length - 1) % ix.length], b = ix[i], c = ix[(i + 1) % ix.length]
        if (cr(p[a], p[b], p[c]) <= 1e-9) continue
        if (ix.some((q: number) => q !== a && q !== b && q !== c && cr(p[a], p[b], p[q]) >= -1e-9 && cr(p[b], p[c], p[q]) >= -1e-9 && cr(p[c], p[a], p[q]) >= -1e-9)) continue
        out.push([a, b, c]); ix.splice(i, 1); cut = true; break
      }
      if (!cut) ix.splice(0, 1)
    }
    out.push([ix[0], ix[1], ix[2]])
    return out
  }
  /** A closed body between two like outlines; `flat` is the outline in its own plane. */
  function span(part: Part, flat: XY[], a: V3[], b: V3[], skip: 'a' | 'b' | null = null) {
    const c: V3 = [0, 1, 2].map((k: number) => [...a, ...b].reduce((s: number, p: V3) => s + p[k], 0) / (2 * a.length)) as V3
    const d: V3 = [b[0][0] - a[0][0], b[0][1] - a[0][1], b[0][2] - a[0][2]]
    const sg = Math.sign(area2(flat)), n = a.length
    // The outline's outward side, from its winding and the two end planes.
    const tri = ears(flat)[0]
    const u = [1, 2].map((k: number): V3 => [0, 1, 2].map((m: number) => a[tri[k]][m] - a[tri[0]][m]) as V3)
    const nn: V3 = [u[0][1] * u[1][2] - u[0][2] * u[1][1], u[0][2] * u[1][0] - u[0][0] * u[1][2], u[0][0] * u[1][1] - u[0][1] * u[1][0]]
    const fwd = nn[0] * d[0] + nn[1] * d[1] + nn[2] * d[2] > 0 // counter-clockwise seen from b
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, q = [a[i], a[j], b[j], b[i]]
      if (sg > 0 === fwd) part.quad(q[0], q[1], q[2], q[3])
      else part.quad(q[3], q[2], q[1], q[0])
    }
    for (const [i, j, k] of ears(flat)) {
      if (skip !== 'a') poly(part, [a[i], a[j], a[k]], [-d[0], -d[1], -d[2]])
      if (skip !== 'b') poly(part, [b[i], b[j], b[k]], d)
    }
    return c
  }
  /** Outline (y,z) run along x between two ends that may be skewed. */
  const alongX = (part: Part, o: XY[], x0: (y: number) => number, x1: (y: number) => number) =>
    span(part, o, o.map(([y, z]: XY): V3 => [x0(y), y, z]), o.map(([y, z]: XY): V3 => [x1(y), y, z]))
  const prism = (part: Part, o: XY[], z0: number, z1: number) =>
    span(part, o, o.map(([x, y]: XY): V3 => [x, y, z0]), o.map(([x, y]: XY): V3 => [x, y, z1]))
  const k0 = (v: number) => (_: number): number => v
  function spin(part: Part, cx: number, cy: number, prof: XY[], n = 6, phase = 0) {
    const ring = ([r, z]: XY): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [cx + r * Math.cos(phase + 2 * Math.PI * i / n), cy + r * Math.sin(phase + 2 * Math.PI * i / n), z])
    for (let k = 0; k < prof.length - 1; k++) {
      const a = ring(prof[k]), b = ring(prof[k + 1])
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        if (prof[k][0] > 1e-6) part.tri(a[i], a[j], b[j])
        if (prof[k + 1][0] > 1e-6) part.tri(a[i], b[j], b[i])
      }
    }
    if (prof[0][0] > 1e-6) part.cap(ring(prof[0]), false)
    if (prof[prof.length - 1][0] > 1e-6) part.cap(ring(prof[prof.length - 1]), true)
  }

  // ----- walls ---------------------------------------------------------------
  /** The wall from a to b, seen from its right-hand (outer) side: s along it, h up, d out. */
  function wall(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), T: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], N: V3 = [T[1], -T[0], 0]
    const mT: V3 = [-T[0], -T[1], 0]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + T[0] * s + N[0] * d, a[1] + T[1] * s + N[1] * d, h]
    const quad = (part: Part, s0: number, s1: number, h0: number, h1: number, d = 0.06) =>
      poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], N)
    /** A pointed arch of real arcs: rise is its height over the springing, in widths. */
    const head = (c: number, w: number, apex: number, d: number, rise = 0.8, n = AN): V3[] => {
      const r = w / 2, H = w * rise, R = (r * r + H * H) / (2 * r), sp = apex - H, top = Math.atan2(H, R - r), pts: V3[] = []
      for (let i = 0; i <= 2 * n; i++) {
        const t = (i <= n ? i : 2 * n - i) / n, x = r - R + R * Math.cos(top * t)
        pts.push(P(c + (i <= n ? -x : x), sp + R * Math.sin(top * t), d))
      }
      return pts
    }
    const lancet = (part: Part, c: number, w: number, h0: number, apex: number, d = 0.06, rise = 0.8, n = AN) =>
      poly(part, [P(c + w / 2, h0, d), P(c - w / 2, h0, d), ...head(c, w, apex, d, rise, n)], N)
    const block = (part: Part, s0: number, s1: number, h0: number, h1: number, d: number, from = 0) => {
      poly(part, [P(s0, h0, d), P(s1, h0, d), P(s1, h1, d), P(s0, h1, d)], N)
      poly(part, [P(s0, h0, from), P(s0, h0, d), P(s0, h1, d), P(s0, h1, from)], mT)
      poly(part, [P(s1, h0, from), P(s1, h0, d), P(s1, h1, d), P(s1, h1, from)], T)
      poly(part, [P(s0, h1, from), P(s1, h1, from), P(s1, h1, d), P(s0, h1, d)], [0, 0, 1])
      poly(part, [P(s0, h0, from), P(s1, h0, from), P(s1, h0, d), P(s0, h0, d)], [0, 0, -1])
    }
    /** A slanting timber on the wall. */
    const brace = (part: Part, s0: number, h0: number, s1: number, h1: number, w: number, d: number) => {
      const x = w / 2 * Math.hypot(1, (s1 - s0) / (h1 - h0))
      poly(part, [P(s0 - x, h0, d), P(s0 + x, h0, d), P(s1 + x, h1, d), P(s1 - x, h1, d)], N)
      poly(part, [P(s0 - x, h0), P(s0 - x, h0, d), P(s1 - x, h1, d), P(s1 - x, h1)], mT)
      poly(part, [P(s0 + x, h0), P(s0 + x, h0, d), P(s1 + x, h1, d), P(s1 + x, h1)], T)
    }
    const surround = (part: Part, c: number, w: number, h0: number, apex: number, t: number, d: number, rise = 0.8) => {
      const o = [P(c - w / 2 - t, h0, d), ...head(c, w + 2 * t, apex + t * 1.15, d, rise), P(c + w / 2 + t, h0, d)]
      const i = [P(c - w / 2, h0, d), ...head(c, w, apex, d, rise), P(c + w / 2, h0, d)]
      const back = (p: V3): V3 => [p[0] - N[0] * d, p[1] - N[1] * d, p[2]]
      const mid = P(c, (h0 + apex) / 2)
      for (let k = 0; k < o.length - 1; k++) {
        const jamb = k === 0 || k === o.length - 2
        const ow: V3 = [(o[k][0] + o[k + 1][0]) / 2 - mid[0] - N[0] * d, (o[k][1] + o[k + 1][1]) / 2 - mid[1] - N[1] * d, jamb ? 0 : Math.max(0, (o[k][2] + o[k + 1][2]) / 2 - (apex - w))]
        poly(part, [o[k], o[k + 1], i[k + 1], i[k]], N)
        poly(part, [o[k], o[k + 1], back(o[k + 1]), back(o[k])], ow)
        poly(part, [i[k], i[k + 1], back(i[k + 1]), back(i[k])], [-ow[0], -ow[1], -ow[2]])
      }
    }
    /** A church window: glass; mullions; in the detail model a moulded frame and a dark sill. */
    const window = (c: number, w: number, h0: number, apex: number, lights: number, rise = 0.8) => {
      lancet(win, c, w, h0, apex, 0.06, rise)
      const bw = detail ? 0.16 : 0.22
      if (detail || w > 1.3) {
        if (!detail && w < 1.8) lights = 2
        const r = w / 2, H = w * rise, R = (r * r + H * H) / (2 * r)
        for (let k = 1; k < lights; k++) {
          const o = (k / lights - 0.5) * w, top = apex - H + Math.sqrt(Math.max(0, R * R - (Math.abs(o) + bw / 2 + R - r) ** 2)) - 0.12
          block(brick, c + o - bw / 2, c + o + bw / 2, h0, top, 0.16)
        }
      }
      if (detail) {
        surround(brick, c, w, h0, apex, 0.16, 0.22, rise)
        surround(brick, c, w + 0.32, h0, apex + 0.19, 0.16, 0.13, rise)
        sill(c, w + 0.45, h0)
      } else if (w > 1.2) sill(c, w + 0.3, h0)
    }
    const sill = (c: number, w: number, h: number, part: Part = dark) => block(part, c - w / 2, c + w / 2, h - 0.4, h, 0.26)
    /** A stepped buttress: two dark set-offs, a tiled top. */
    const buttress = (c: number, w: number, D: number, z1: number, z2: number, top: number) => {
      const r = 0.22, o: XY[] = [[-0.2, 0], [D, 0], [D, z1], [D - r, z1 + 0.45], [D - r, z2], [D - 2 * r, z2 + 0.45], [D - 2 * r, top - 0.75], [0, top], [-0.2, top]]
      span(brick, o, o.map(([d, h]: XY): V3 => P(c - w / 2, h, d)), o.map(([d, h]: XY): V3 => P(c + w / 2, h, d)))
      const lid = (part: Part, d0: number, h0: number, d1: number, h1: number, t: number, e: number) => {
        const q: XY[] = [[d0, h0], [d1, h1], [d1, h1 + t], [d0, h0 + t]]
        span(part, q, q.map(([d, h]: XY): V3 => P(c - w / 2 - e, h, d)), q.map(([d, h]: XY): V3 => P(c + w / 2 + e, h, d)))
      }
      lid(tile, D - 2 * r + 0.15, top - 0.75 - 0.15 * 0.75 / (D - 2 * r), -0.15, top + 0.15 * 0.75 / (D - 2 * r), 0.2, 0.07)
      if (detail) for (const [d, z] of [[D, z1], [D - r, z2]] as XY[]) lid(dark, d + 0.08, z - 0.16, d - r, z + 0.45, 0.12, 0.06)
    }
    /** A pointed portal: one or two brick orders, dark leaves. */
    const portal = (c: number, w: number, h0: number, apex: number) => {
      lancet(dark, c, w, h0, apex)
      surround(brick, c, w, h0, apex, 0.3, 0.26)
      if (detail) {
        surround(brick, c, w + 0.6, h0, apex + 0.35, 0.28, 0.14)
        block(dark, c - 0.05, c + 0.05, h0, apex - w * 0.55, 0.12)
        lancet(win, c, w * 0.8, apex - w * 0.8, apex - 0.14, 0.2)
      }
    }
    /** A casement window with timber bars and a brick sill. */
    const casement = (c: number, w: number, h0: number, h1: number, cols = 2, frame: Part = dark) => {
      quad(win, c - w / 2, c + w / 2, h0, h1)
      if (!detail) return
      for (let k = 1; k < cols; k++) { const x = c - w / 2 + w * k / cols; block(frame, x - 0.05, x + 0.05, h0, h1, 0.12) }
      block(frame, c - w / 2, c + w / 2, (h0 + h1 * 1.3) / 2.3 - 0.05, (h0 + h1 * 1.3) / 2.3 + 0.05, 0.12)
      block(dark, c - w / 2 - 0.1, c + w / 2 + 0.1, h0 - 0.16, h0, 0.16)
    }
    return { P, N, L, quad, lancet, head, block, brace, surround, window, sill, buttress, portal, casement }
  }

  /** A tile shell over a roof line, 0.35 m thick. */
  const shell = (part: Part, line: XY[], x0: (y: number) => number, x1: (y: number) => number, t = 0.35) =>
    alongX(part, [...line, ...[...line].reverse().map(([y, z]: XY): XY => [y, z - t])], x0, x1)

  // ===== The hall ============================================================
  const inW = (y: number): number => westX(y) + 0.35, inE = (y: number): number => eastX(y) - 0.35
  // The tiles run a little further into the gable walls than the brick, the eave board further still.
  const tW = (y: number): number => inW(y) - 0.1, tE = (y: number): number => inE(y) + 0.1, bW = (y: number): number => inW(y) + 0.1, bE = (y: number): number => inE(y) - 0.1
  alongX(brick, [[-11.8, 0], [4.1, 0], [4.1, at(NORTH, 4.1) - 0.3], [0.5, 17.9], [RIDGE_Y, RIDGE - 0.35], [-10, 15.8], [-11.8, at(SOUTH, -11.8) - 0.3]], inW, inE)
  shell(tile, [...SOUTH].reverse(), tW, tE)
  shell(tile, NORTH, tW, tE)
  // The north bays under the long slope between the Langes Haus and the chapel.
  alongX(brick, [[3.9, 0], [6.6, 0], [6.6, at(NORTH_LONG, 6.6) - 0.3], [3.9, at(NORTH_LONG, 4.1) - 0.2]], k0(-13.5), k0(5.8))
  shell(tile, NORTH_LONG.slice(1).map(([y, z]: XY): XY => [y, z + 0.08]), k0(-13.5), k0(6.1))
  // The dark timber eave boards.
  alongX(dark, [[-11.7, 11.75], [-12.05, 11.75], [-12.6, 12.55], [-11.7, 13.35]], bW, bE)
  alongX(dark, [[6.5, 10.5], [6.75, 10.5], [6.95, 10.9], [6.5, 11.35]], k0(-6.2), k0(5.9))
  // The roof's slab of a gable at each end.
  const gable: XY[] = (() => {
    const foot = 11.9, e = 0.35, slope = 1.72, a = RIDGE + 0.45
    const half: XY[] = []
    const z = (o: number): number => a - slope * o
    // From the apex block down one rake with its stubs, [offset from the ridge, height].
    const stubs = detail ? [2.75, 5.0] : [3.9]
    half.push([0.52, a + 0.75], [0.52, z(0.52)])
    for (const s of stubs) half.push([s - 0.22, z(s - 0.22)], [s - 0.22, z(s - 0.35) + 0.3], [s + 0.22, z(s - 0.35) + 0.3], [s + 0.22, z(s + 0.22)])
    half.push([7.2, z(7.2)], [7.2, z(7.2) + 1.0], [7.8, z(7.2) + 1.0], [7.8, foot])
    const r = half.map(([o, h]: XY): XY => [RIDGE_Y + o, h]), l = [...half].reverse().map(([o, h]: XY): XY => [RIDGE_Y - o, h])
    void e
    return [...l, ...r]
  })()
  const gableWall: XY[] = [[-11.8, 0], ...gable, [3.8, 0]]
  alongX(brick, gableWall, westX, (y: number) => westX(y) + 0.6)
  alongX(brick, gableWall, (y: number) => eastX(y) - 0.6, eastX)
  for (const ex of [(y: number) => westX(y) + 0.3, (y: number) => eastX(y) - 0.3]) {
    const x = ex(RIDGE_Y), z = RIDGE + 1.2
    if (!detail) continue
    prism(dark, [[x - 0.06, RIDGE_Y - 0.06], [x + 0.06, RIDGE_Y - 0.06], [x + 0.06, RIDGE_Y + 0.06], [x - 0.06, RIDGE_Y + 0.06]], z - 0.1, z + 1.5)
    prism(dark, [[x - 0.05, RIDGE_Y - 0.5], [x + 0.05, RIDGE_Y - 0.5], [x + 0.05, RIDGE_Y + 0.5], [x - 0.05, RIDGE_Y + 0.5]], z + 0.9, z + 1.02)
  }

  // ----- West front (north to south) -----------------------------------------
  const W = wall([westX(3.9), 3.9], [westX(-11.8), -11.8]) // s runs south
  const mid = 7.9
  for (const [k, apex] of [[-1, 11.35], [0, 11.5], [1, 11.65]] as XY[]) W.window(mid + k * 4.05, 1.95, 6.2, apex, 3, 0.62)
  for (let k = 0; k < 6; k++) W.lancet(dark, mid + (k - 2.5) * 1.6, 0.6, 13.8, 15.1, 0.06, 0.6, 2)
  for (const o of [-0.95, 0.95]) W.lancet(dark, mid + o, 0.6, 19.4, 20.7, 0.06, 0.6, 2)
  W.lancet(dark, mid, 0.6, 22.0, 23.3, 0.06, 0.6, 2)
  W.buttress(0.75, 1.35, 0.95, 5.0, 8.5, 12.3)
  W.buttress(W.L - 0.75, 1.35, 0.95, 5.0, 8.5, 12.6)
  W.lancet(dark, 2.5, 1.1, 1.4, 3.0, 0.06, 0.5)
  if (detail) {
    W.block(brick, 1.5, W.L - 1.5, 4.9, 5.2, 0.14)
    for (const c of [5.6, 10.6]) W.quad(dark, c - 0.45, c + 0.45, 2.1, 2.8)
    W.surround(brick, 2.5, 1.1, 1.4, 3.0, 0.22, 0.14, 0.5)
  }

  // ----- South front: s = x + 23.2 -------------------------------------------
  const S = wall([-23.2, -11.8], [17.75, -11.8]), sx = (x: number): number => x + 23.2
  for (const [x, w] of [[-21.75, 1.5], [-15.1, 1.45], [-9.5, 1.4], [-1.25, 1.4], [2.9, 1.4], [7.9, 1.6], [12.35, 1.9], [16.6, 1.4]] as XY[]) {
    const g = 2.6 + (x + 22) * 0.05
    S.buttress(sx(x), w, 1.3, g + 2.9, g + 5.4, 11.6)
  }
  for (const [x, w, z0] of [[-18.4, 1.9, 5.4], [-12.3, 1.8, 5.5], [-3.75, 1.95, 5.7], [0.85, 1.35, 5.8], [10.1, 1.4, 6.0], [14.45, 1.5, 6.1]] as V3[]) S.window(sx(x), w, z0, 10.9, 3, 0.85)
  S.portal(sx(-7.3), 1.35, 3.1, 6.6)
  S.portal(sx(5.35), 1.7, 3.7, 8.4)
  if (detail) {
    S.surround(brick, sx(-7.3), 1.9, 8.1, 9.6, 0.12, 0.08, 0.1)
    for (const [x, z] of [[-18.4, 2.5], [10.1, 4.0], [14.45, 4.2]] as XY[]) S.quad(dark, sx(x) - 0.4, sx(x) + 0.4, z, z + 0.8)
    for (const x of [-22.7, -2.25, 17.4]) S.block(dark, sx(x) - 0.07, sx(x) + 0.07, 2.4, 11.8, 0.16)
    // The gutter.
    alongX(dark, [[-12.7, 12.3], [-12.95, 12.3], [-12.95, 12.5], [-12.7, 12.5]], bW, bE)
  }

  // ----- Dormers on the street side ------------------------------------------
  /** A gabled dormer whose front stands at y = -f; it dies into the roof behind. */
  function dormer(x: number, w: number, f: number, z0: number, z1: number, rise: number, clock: boolean) {
    const yb = (h: number): number => { for (let y = -f; y < 0; y += 0.05) if (at(SOUTH, Math.min(RIDGE_Y, y)) > h + 0.1) return y; return RIDGE_Y }
    const r = w / 2, back = yb(z1 + rise) + 0.3
    const o: XY[] = [[x - r, z0 - 0.6], [x + r, z0 - 0.6], [x + r, z1], [x, z1 + rise], [x - r, z1]]
    span(brick, o, o.map(([a, z]: XY): V3 => [a, -f, z]), o.map(([a, z]: XY): V3 => [a, back, z]))
    const q = rise / r, e = 0.3, t = 0.28
    for (const g of [-1, 1]) {
      const l: XY[] = [[x, z1 + rise], [x, z1 + rise + t], [x + g * (r + e), z1 - q * e + t], [x + g * (r + e), z1 - q * e]]
      span(tile, l, l.map(([a, z]: XY): V3 => [a, -f - 0.25, z]), l.map(([a, z]: XY): V3 => [a, back, z]))
      const v = l.map(([a, z]: XY): XY => [a, z - 0.12])
      span(dark, v, v.map(([a, z]: XY): V3 => [a, -f - 0.35, z]), v.map(([a, z]: XY): V3 => [a, -f - 0.19, z]))
    }
    const F = wall([x - r, -f], [x + r, -f])
    if (!clock) { F.quad(dark, 0.12, w - 0.12, z0, z1 + 0.05, 0.07); return F }
    F.block(dark, 0, w, z1 - 0.2, z1 + 0.02, 0.12)
    for (const s of [0.12, w - 0.12]) F.block(dark, s - 0.12, s + 0.12, z0 - 0.5, z1 - 0.2, 0.1)
    if (detail) for (const s of [0.95, w - 0.95]) F.block(dark, s - 0.08, s + 0.08, z0 - 0.5, z1 - 0.2, 0.1)
    const c = w / 2, h = (z0 + z1) / 2 - 0.05
    F.block(dark, c - 0.62, c + 0.62, h - 0.68, h + 0.68, 0.2)
    // The hands, and in the detail model the hours.
    F.block(white, c - 0.06, c + 0.06, h - 0.1, h + 0.45, 0.27)
    F.block(white, c - 0.4, c - 0.06, h - 0.06, h + 0.06, 0.27)
    if (detail) {
      for (let k = 0; k < 12; k++) { const a = Math.PI * k / 6, u = c + 0.5 * Math.sin(a), v = h + 0.54 * Math.cos(a); if (k !== 9) F.quad(white, u - 0.04, u + 0.04, v - 0.05, v + 0.05, 0.26) }
      for (const g of [-1, 1]) {
        const C = g < 0 ? wall([x - r, -f + 2.4], [x - r, -f]) : wall([x + r, -f], [x + r, -f + 2.4])
        for (const s of [0.5, 1.2, 1.9]) C.block(dark, s - 0.09, s + 0.09, z0 + 0.9, z1 - 0.1, 0.08)
        C.block(dark, 0, 2.4, z1 - 0.3, z1 - 0.05, 0.08)
      }
    }
    return F
  }
  dormer(-2.7, 2.7, 11.3, 14.3, 16.5, 1.35, true)
  for (const x of [-14.3, 10.2]) dormer(x, 1.4, 10.9, 15.2, 16.4, 0.75, false)

  // ===== The ridge turret ====================================================
  {
    const x = -2.5, y = RIDGE_Y, ph = Math.PI / 6
    spin(dark, x, y, [[1.45, 22.6], [1.4, 28.0]], 6, ph)
    spin(patina, x, y, [[1.52, 27.95], [1.52, 28.22]], 6, ph)
    const n = 6, post = detail ? 0.15 : 0.2
    for (let i = 0; i < n; i++) {
      const a = ph + 2 * Math.PI * i / n
      spin(patina, x + 1.2 * Math.cos(a), y + 1.2 * Math.sin(a), [[post * 1.3, 28.1], [post * 1.3, 30.2]], 4, a)
      if (!detail) continue
      // The arched heads between the posts.
      const b = a + 2 * Math.PI / n, p0: XY = [x + 1.22 * Math.cos(b), y + 1.22 * Math.sin(b)], p1: XY = [x + 1.22 * Math.cos(a), y + 1.22 * Math.sin(a)]
      const A = wall(p1, p0)
      for (const g of [-1, 1]) {
        const o: XY[] = [[0, 30.1], [0.6, 30.1], [0.6, 29.75], [0.32, 29.55], [0, 29.1]].map(([u, h]: number[]): XY => [g < 0 ? u : A.L - u, h])
        span(patina, o, o.map(([s, h]: XY): V3 => A.P(s, h, -0.1)), o.map(([s, h]: XY): V3 => A.P(s, h, 0.06)))
      }
    }
    // The bell.
    spin(dark, x, y, [[0.4, 28.75], [0.34, 29.1], [0.16, 29.45], [0.1, 30.2]], 8)
    spin(patina, x, y, [[1.4, 30.05], [1.62, 30.3], [1.72, 30.5], [1.3, 30.72], [1.22, 31.1], [0.95, 31.5], [0.55, 31.8], [0.42, 32.6], [0.28, 33.3], [0.35, 33.4], [0.24, 33.55], [0.1, 35.1]], 6, ph)
    spin(dark, x, y, [[0.08, 34.95], [0.24, 35.1], [0.32, 35.32], [0.24, 35.54], [0.08, 35.68]], detail ? 10 : 6)
    if (detail) {
      spin(dark, x, y, [[0.05, 35.6], [0.05, 37.3]], 4)
      const v: XY[] = [[-0.1, 36.75], [0.5, 36.65], [0.7, 37.05], [0.35, 36.95], [0.1, 37.1], [-0.05, 37.35]]
      span(patina, v, v.map(([s, z]: XY): V3 => [x + s, y - 0.06, z]), v.map(([s, z]: XY): V3 => [x + s, y + 0.06, z]))
    }
  }

  // ===== The twin-gabled chapel at the north-east ============================
  const CN = 12.55
  {
    const bays: V3[] = [[13.85, 10.4, 17.35], [20.85, 17.35, 24.35]], ridge = 17.5, foot = 12.35
    const south = (x: number): number => Math.max(0.2, (x - 21.77) / 0.337 + 0.5)
    for (const [c, l, r] of bays) {
      const s = (ridge - foot) / 3.5, o: XY[] = [[l, 0], [r, 0], [r, foot], [c, ridge], [l, foot]]
      span(brick, o, o.map(([x, z]: XY): V3 => [x, Math.max(-0.5, south(x) - 0.4), z]), o.map(([x, z]: XY): V3 => [x, CN - 0.3, z]))
      for (const g of [-1, 1]) {
        const outer = (g < 0) === (c < 17), e = outer ? 3.85 : 3.5
        const q: XY[] = [[c, ridge], [c, ridge + 0.35], [c + g * e, ridge - s * e + 0.35], [c + g * e, ridge - s * e]]
        span(tile, q, q.map(([x, z]: XY): V3 => [x, Math.max(-0.9, south(x) - 0.6), z]), q.map(([x, z]: XY): V3 => [x, CN - 0.3, z]))
      }
    }
    // The wedge left by the skewed east wall, under a lean-to.
    const w: XY[] = [[24.3, 8.2], [24.5, 8.2], [25.9, 12.3], [24.3, 12.3]]
    span(brick, w, w.map(([x, y]: XY): V3 => [x, y, 0]), w.map(([x, y]: XY): V3 => [x, y, 12.1 - (x - 24.3) * 0.4]))
    span(dark, w, w.map(([x, y]: XY): V3 => [x, y, 12.1 - (x - 24.3) * 0.4]), w.map(([x, y]: XY): V3 => [x, y, 12.3 - (x - 24.3) * 0.4]))
    // The gables: one wall with two stepped peaks.
    const rake = (c: number): XY[] => {
      const pts: XY[] = [], n = detail ? 9 : 0, a = ridge + 0.75, s = 1.5, z = (o: number): number => a - s * o
      pts.push([0.28, a + 0.2], [0.28, detail ? z(0.28) - 0.1 : z(0.28)])
      // The crow-stepped brick rake.
      for (let k = 1; k <= n; k++) { const o = 0.28 + (3.1 - 0.28) * k / n; pts.push([o, z(o) + s * (3.1 - 0.28) / n - 0.1], [o, z(o) - (k < n ? 0.1 : 0)]) }
      if (!n) pts.push([3.1, z(3.1)])
      return [...[...pts].reverse().map(([o, h]: XY): XY => [c - o, h]), ...pts.map(([o, h]: XY): XY => [c + o, h])]
    }
    const line: XY[] = [[10.4, 0], [10.4, 13.2], ...rake(13.85), ...rake(20.85), [24.3, 13.2], [25.95, 12.1], [25.95, 0]]
    span(brick, line, line.map(([x, z]: XY): V3 => [x, CN, z]), line.map(([x, z]: XY): V3 => [x, CN - 0.6, z]))
    const n = wall([25.95, CN], [10.4, CN]), s = (x: number): number => 25.95 - x
    for (const c of [13.85, 20.85]) {
      n.window(s(c), detail ? 1.9 : 2.1, 5.0, 10.5, 4, 0.62)
      // The white blind lancets: a tall pair under one arch, one on each side.
      for (const g of [-1, 1]) {
        n.lancet(white, s(c) + g * 0.47, 0.62, 12.85, 16.1, 0.06, 0.7)
        n.lancet(white, s(c) + g * 1.75, 0.62, 12.85, 14.6, 0.06, 0.6)
        if (detail) {
          n.quad(dark, s(c) + g * 0.47 - 0.2, s(c) + g * 0.47 + 0.2, 13.3, 14.4, 0.12)
          n.surround(brick, s(c) + g * 1.75, 0.62, 12.85, 14.6, 0.14, 0.13, 0.6)
        }
      }
      if (detail) {
        n.surround(brick, s(c), 1.62, 12.85, 16.75, 0.16, 0.14, 0.62)
        n.lancet(white, s(c), 0.4, 16.05, 16.5, 0.06, 0.6)
      }
    }
    // The dark frieze, the plinth moulding, the buttresses.
    for (const c of [13.85, 20.85]) n.block(dark, s(c) - 2.6, s(c) + 2.6, 11.75, 12.2, 0.14)
    if (detail) {
      for (const c of [13.85, 20.85]) for (let k = 0; k < 13; k++) n.quad(brick, s(c) - 2.4 + k * 0.4 - 0.1, s(c) - 2.4 + k * 0.4 + 0.1, 11.85, 12.1, 0.2)
      n.block(brick, 0.3, n.L - 0.2, 4.2, 4.5, 0.16)
    }
    for (const x of [11.1, 17.35, 25.2]) n.buttress(s(x), 1.0, 1.1, 5.2, 8.6, 12.6)
    // The blocked arches at the foot of the wall.
    n.lancet(dark, s(12.6), 1.5, 1.6, 3.6, 0.06, 0.5)
    if (detail) n.surround(brick, s(12.6), 1.5, 1.6, 3.6, 0.2, 0.14, 0.5)
    const e = wall([eastX(1.2), 1.2], [25.95, CN])
    if (detail) e.lancet(dark, e.L * 0.55, 1.0, 7.2, 9.2, 0.06, 0.6)
    // Its short west wall, with a window.
    const w2 = wall([10.4, CN], [10.4, 4.2])
    w2.window(4.4, 1.4, 5.0, 9.6, 2)
  }

  // ----- The north side of the hall ------------------------------------------
  {
    const n = wall([5.8, 6.6], [-6.4, 6.6]), s = (x: number): number => 5.8 - x
    n.window(s(-3.6), 2.2, 4.7, 9.9, 4, 0.85)
    n.window(s(1.3), 2.0, 4.9, 9.9, 4, 0.85)
    n.lancet(dark, s(-3.4), 2.0, 0.6, 2.6, 0.06, 0.5)
    n.buttress(s(5.1), 1.0, 0.9, 4.8, 7.6, 10.4)
    n.buttress(s(-1.2), 0.9, 0.8, 4.6, 7.4, 10.2)
    if (detail) { n.block(brick, 1.2, 6.5, 3.6, 3.85, 0.14); n.surround(brick, s(-3.4), 2.0, 0.6, 2.6, 0.22, 0.16, 0.5) }
    // The recessed portal bay beside the chapel, its steps.
    const p = wall([10.4, 4.1], [5.8, 4.1])
    p.portal(2.3, 1.9, 3.3, 6.7)
    p.block(brick, 0.8, 3.8, 0, 3.3, 0.9)
    // The copper-capped clock turret on the eave.
    const T: XY = [4.6, 6.5], r = 0.95, o: XY[] = [[-r, -1.6], [r, -1.6], [r, r - 0.3], [-r, r - 0.3]].map(([a, b]: number[]): XY => [T[0] + a, T[1] + b])
    prism(dark, o, 10.2, 13.9)
    const f = wall([o[2][0], o[2][1]], [o[3][0], o[3][1]])
    f.block(white, r - 0.42, r + 0.42, 12.35, 13.2, 0.08)
    if (detail) {
      f.quad(dark, r - 0.06, r + 0.06, 12.7, 13.1, 0.15)
      for (const g of [-1, 1]) f.quad(brick, r + g * 0.65 - 0.14, r + g * 0.65 + 0.14, 10.8, 13.2)
      f.quad(brick, r - 0.4, r + 0.4, 10.7, 12.1)
    }
    const cy = (o[0][1] + o[2][1]) / 2
    const box = (h: number, e: number): V3[] => [[T[0] - r * e, cy - 1.12 * e, h], [T[0] + r * e, cy - 1.12 * e, h], [T[0] + r * e, cy + 1.12 * e, h], [T[0] - r * e, cy + 1.12 * e, h]]
    const caps = [box(13.8, 1.28), box(14.0, 1.28), box(14.5, 0.68), box(14.95, 0.36), box(16.8, 0.04)]
    patina.loft(caps); patina.cap(caps[0], false); patina.cap(caps[4], true)
  }

  // ===== The Langes Haus =====================================================
  const LW = (y: number): number => -20.25 + (y - 4.3) * (3.85 / 29.1), LE = (y: number): number => -6.45 + (y - 4.1) * (2.35 / 28)
  const NW: XY = [-16.4, 33.4], NE: XY = [-4.1, 32.1]
  const gy = (x: number): number => 33.4 - (x + 16.4) * (1.3 / 12.3) // the north wall
  {
    const y0 = 1.0, eaveW = 9.9, eaveE = 10.2, top = 16.0, rx0 = -13.6, rx1 = -10.25
    const sec = (y: (x: number) => number, w: number, e: number, rx: number, lo: number): V3[] =>
      [[w, y(w), 0], [e, y(e), 0], [e, y(e), eaveE - lo], [rx, y(rx), top - lo], [w, y(w), eaveW - lo]]
    const a = sec(() => y0, LW(y0) + 0.0, LE(y0), rx0, 0.3), g = (x: number): number => gy(x) - 0.3
    const b = sec(g, LW(33.1), LE(31.9), rx1, 0.3)
    span(brick, a.map((p: V3): XY => [p[0], p[2]]), a, b)
    // Tile slopes.
    const slope = (w: number, e: number, rx: number, y: (x: number) => number, side: -1 | 1): V3[] => {
      const z0 = side < 0 ? eaveW : eaveE, x0 = side < 0 ? w : e, k = (top - z0) / Math.abs(rx - x0), x1 = x0 + side * 0.5, z1 = z0 - k * 0.5
      return [[rx, y(rx), top], [x1, y(x1), z1], [x1, y(x1), z1 - 0.35], [rx, y(rx), top - 0.35]]
    }
    for (const side of [-1, 1] as (-1 | 1)[]) {
      const p = slope(LW(y0), LE(y0), rx0, () => (side < 0 ? 4.2 : y0 - 0.1), side), q = slope(LW(33.1), LE(31.9), rx1, (x: number): number => gy(x) - 0.18, side)
      span(tile, p.map((v: V3): XY => [v[0], v[2]]), p, q)
      // Eave gutter board.
      if (side > 0) {
        const e = (y: number, d: number, z: number): V3 => [LE(y) + d, y, z]
        const o = (y: number): V3[] => [e(y, -0.1, 9.35), e(y, 0.2, 9.35), e(y, 0.45, 9.6), e(y, -0.1, 9.8)]
        span(dark, o(5).map((v: V3): XY => [v[0], v[2]]), o(6.8), o(31.8))
      }
    }
    // ----- The north gable, stubs at its feet and on the apex.
    const G = wall(NE, NW), c = 6.15, half = 6.2, apex = 17.0, sl = 1.0
    const z = (o: number): number => apex - sl * o
    const l: XY[] = [[0, 0], [0, 11.9], [0.95, 11.9], [0.95, z(c - 0.95)], [c - 0.6, z(0.6)], [c - 0.6, 18.15], ...(detail ? [[c - 0.12, 18.15], [c - 0.12, 17.8], [c + 0.12, 17.8], [c + 0.12, 18.15]] as XY[] : []), [c + 0.6, 18.15], [c + 0.6, z(0.6)], [c + half, z(half)], [c + half, 0]]
    span(brick, l, l.map(([s, h]: XY): V3 => G.P(s, h, 0)), l.map(([s, h]: XY): V3 => G.P(s, h, -0.6)))
    // Pairs of openings: windows below, cream blind arches, belfry slits above.
    for (const g of [-1, 1]) {
      G.lancet(dark, c + g * 0.62, 0.8, 13.75, 15.55, 0.06, 0.75)
      G.quad(white, c + g * 0.62 - 0.4, c + g * 0.62 + 0.4, 12.65, 13.45)
      G.lancet(win, c + g * 0.62, 0.8, 11.05, 12.5, 0.06, 0.7)
      G.quad(white, c + g * 0.62 - 0.4, c + g * 0.62 + 0.4, 9.75, 10.85)
      G.lancet(win, c - 2.95 + g * 0.6, 0.75, 10.9, 12.2, 0.06, 0.7)
      G.quad(white, c - 2.95 + g * 0.6 - 0.37, c - 2.95 + g * 0.6 + 0.37, 9.95, 10.7)
      G.quad(win, c - 2.95 + g * 0.65 - 0.4, c - 2.95 + g * 0.65 + 0.4, 7.2, 9.1)
      if (detail) {
        G.surround(brick, c + g * 0.62, 0.8, 13.75, 15.55, 0.15, 0.16, 0.75)
        G.surround(brick, c + g * 0.62, 0.8, 9.75, 12.5, 0.15, 0.13, 0.7)
        G.surround(brick, c - 2.95 + g * 0.6, 0.75, 9.95, 12.2, 0.14, 0.13, 0.7)
        G.block(dark, c - 2.95 + g * 0.65 - 0.5, c - 2.95 + g * 0.65 + 0.5, 7.02, 7.2, 0.14)
      }
    }
    G.lancet(white, c - 2.5, 0.85, 12.65, 13.75, 0.06, 0.7)
    G.lancet(white, c + 2.5, 0.9, 10.9, 13.75, 0.06, 0.7)
    if (detail) {
      G.lancet(white, c + 4.35, 0.7, 10.5, 11.9, 0.06, 0.7)
      // The quatrefoil under the apex.
      G.quad(white, c - 0.4, c + 0.4, 16.12, 16.36); G.quad(white, c - 0.12, c + 0.12, 16.36, 16.64); G.quad(white, c - 0.12, c + 0.12, 15.84, 16.12)
    }

    // ----- The courtyard front, from south to north.
    const E = wall([LE(6.4), 6.4], [LE(31.9), 31.9]), sy = (y: number): number => (y - 6.4) * E.L / 25.5
    for (const [y, w] of [[9.2, 2.0], [13.2, 2.4], [17.4, 2.4], [21.6, 2.4], [25.0, 1.9]] as XY[]) {
      E.casement(sy(y), w, 3.3, 5.0, 3); E.casement(sy(y), w, 6.2, 7.6, 3)
      E.casement(sy(y), w * 0.75, 1.0, 2.3, 2)
      if (detail) E.surround(brick, sy(y), w * 0.75, 1.0, 2.75, 0.16, 0.12, 0.25)
    }
    E.casement(sy(25.0), 1.5, 8.1, 9.0, 2)
    // The oriel: dark timber over brick panels, under a swept slate cap.
    {
      const s0 = sy(27.0), s1 = sy(31.2), d = 1.5, m = (s0 + s1) / 2
      E.block(brick, s0, s1, 3.5, 7.0, d, -0.1)
      for (const h of [3.4, 4.75, 6.85]) E.block(dark, s0 - 0.08, s1 + 0.08, h, h + 0.25, d + 0.1, -0.1)
      const front = wall([E.P(s0, 0, d)[0], E.P(s0, 0, d)[1]], [E.P(s1, 0, d)[0], E.P(s1, 0, d)[1]])
      const north = wall([E.P(s1, 0, d)[0], E.P(s1, 0, d)[1]], [E.P(s1, 0, 0)[0], E.P(s1, 0, 0)[1]])
      const south = wall([E.P(s0, 0, 0)[0], E.P(s0, 0, 0)[1]], [E.P(s0, 0, d)[0], E.P(s0, 0, d)[1]])
      for (const f of [front, north, south]) {
        f.quad(win, 0.2, f.L - 0.2, 5.0, 6.85, 0.07)
        for (const s of [0.1, f.L - 0.1]) f.block(dark, s - 0.1, s + 0.1, 3.65, 6.85, 0.12)
        if (!detail) { if (f === front) f.block(dark, f.L / 2 - 0.1, f.L / 2 + 0.1, 5, 6.85, 0.12); continue }
        const n = f === front ? 4 : 2
        for (let k = 1; k < n; k++) f.block(dark, f.L * k / n - 0.06, f.L * k / n + 0.06, 5.0, 6.85, 0.13)
        f.block(dark, 0.2, f.L - 0.2, 5.95, 6.05, 0.15)
        const p = f === front ? 2 : 1
        for (let k = 0; k < p; k++) { const a0 = 0.35 + (f.L - 0.7) * k / p, a1 = 0.35 + (f.L - 0.7) * (k + 1) / p; f.brace(dark, a0, 3.65, a1, 4.75, 0.16, 0.08); f.brace(dark, a1, 3.65, a0, 4.75, 0.16, 0.12) }
      }
      const ring = (o: number, h: number, t: number): V3[] => [E.P(lp(s0 - o, m, t), h, -0.1), E.P(lp(s1 + o, m, t), h, -0.1), E.P(lp(s1 + o, m, t), h, (d + o) * (1 - t)), E.P(lp(s0 - o, m, t), h, (d + o) * (1 - t))]
      const R = [ring(0.4, 7.1, 0), ring(0.4, 7.25, 0), ring(0.4, 7.75, 0.42), ring(0.4, 8.9, 0.93)].map((r: V3[]) => [...r].reverse())
      dark.loft(R); dark.cap(R[0], false); dark.cap(R[3], true)
      // Its brackets.
      for (const s of [s0 + 0.15, s1 - 0.15]) {
        const o: XY[] = [[-0.1, 1.9], [0.15, 1.9], [d, 3.1], [d, 3.45], [-0.1, 3.45]]
        span(dark, o, o.map(([q, h]: XY): V3 => E.P(s - 0.12, h, q)), o.map(([q, h]: XY): V3 => E.P(s + 0.12, h, q)))
      }
      E.quad(dark, m - 0.7, m + 0.7, 0.7, 2.7)
    }

    // ----- The street front on Neustadt, from north to south.
    const w = wall(NW, [-20.25, 4.3]), sw = (y: number): number => (33.4 - y) * w.L / 29.1
    const cols: number[] = [31.2, 28.0, 24.8, 21.4, 18.0, 14.6, 11.2, 7.8]
    cols.forEach((y: number, k: number) => {
      const g = 0.3 + (33.4 - y) * 0.035, c = sw(y)
      if (k === 0) { w.quad(dark, c - 0.5, c + 0.5, g, g + 2.2); if (detail) w.block(brick, c - 0.75, c + 0.75, g + 2.2, g + 2.5, 0.14) }
      else w.casement(c, 1.15, g + 1.0, g + 2.7, 2)
      w.casement(c, 1.15, 4.1, 6.0, 2)
      w.lancet(win, c, 1.1, 7.0, 8.6, 0.06, 0.28)
      if (detail) {
        // The moulded shafts and their flat arches.
        w.surround(brick, c, 1.5, 3.4, 8.9, 0.16, 0.16, 0.28)
        w.block(dark, c - 0.6, c + 0.6, 6.85, 7.0, 0.14)
      }
    })
    w.buttress(0.5, 0.9, 0.7, 3.2, 5.6, 9.7)
    for (const y of [26.4, 16.3]) w.buttress(sw(y), 1.0, 0.8, 3.6, 5.8, 7.4)
    if (detail) for (const y of [32.4, 13.0, 5.2]) w.block(dark, sw(y) - 0.07, sw(y) + 0.07, 0.6, 9.5, 0.2)

    // ----- Dormers: shed-roofed boxes; the chimney.
    const rx = (y: number): number => rx0 + (y - y0) * (rx1 - rx0) / 31.5
    const shed = (side: -1 | 1, y: number, wd: number) => {
      const x0 = side < 0 ? LW(y) : LE(y), z0 = side < 0 ? eaveW : eaveE, k = (top - z0) / Math.abs(rx(y) - x0)
      const X = (o: number): number => x0 - side * o, H = (o: number): number => z0 + k * o
      const f = 1.1, zt = H(f) + 1.35, b = 3.6
      const o: XY[] = [[X(f), H(f) - 0.5], [X(f), zt], [X(b), zt + 0.55], [X(b), H(b) - 0.6]]
      span(brick, o, o.map(([x, h]: XY): V3 => [x, y - wd / 2, h]), o.map(([x, h]: XY): V3 => [x, y + wd / 2, h]))
      const lid: XY[] = [[X(f - 0.3), zt - 0.06], [X(f - 0.3), zt + 0.16], [X(b + 0.6), zt + 0.8], [X(b + 0.6), zt + 0.5]]
      span(dark, lid, lid.map(([x, h]: XY): V3 => [x, y - wd / 2 - 0.2, h]), lid.map(([x, h]: XY): V3 => [x, y + wd / 2 + 0.2, h]))
      const F = side < 0 ? wall([X(f), y + wd / 2], [X(f), y - wd / 2]) : wall([X(f), y - wd / 2], [X(f), y + wd / 2])
      F.quad(win, 0.2, wd - 0.2, H(f) + 0.1, zt - 0.15)
      if (detail) F.block(dark, wd / 2 - 0.06, wd / 2 + 0.06, H(f) + 0.1, zt - 0.15, 0.13)
    }
    shed(1, 27.8, 1.8); shed(1, 21.9, 1.8); shed(-1, 26.1, 1.5); shed(-1, 21.0, 1.5)
    prism(brick, [[-11.6, 24.2], [-10.4, 24.2], [-10.4, 25.8], [-11.6, 25.8]], 14.2, 16.8)
    prism(dark, [[-11.7, 24.1], [-10.3, 24.1], [-10.3, 25.9], [-11.7, 25.9]], 16.8, 17.0)
  }

  // ===== The half-timbered end house =========================================
  {
    const sw0: XY = [-16.35, 33.1], se: XY = [-7.55, 32.2], ne: XY = [-6.65, 39.9], nw: XY = [-15.5, 40.8]
    const top = 10.6, eave = 5.3, j = 2.75
    const lerp2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    const sec = (a: XY, b: XY): V3[] => { const m = lerp2(a, b, 0.5); return [[...a, 0], [...b, 0], [...b, eave], [...m, top], [...a, eave]] as V3[] }
    const s0 = sec(sw0, se), s1 = sec(nw, ne)
    const flat: XY[] = [[0, 0], [8.9, 0], [8.9, eave], [4.45, top], [0, eave]]
    span(brick, flat, s0, s1)
    const k = (top - eave) / 4.45
    for (const [a, b] of [[[0, 0.5], [0, 0.5]], [[0, 0.5], [0, 0.5]]].map((_: number[][], i: number): [number, number] => [0.5, i ? 1.07 : -0.07])) {
      const line = (p: XY, q: XY, over: number): V3[] => {
        const m = lerp2(p, q, a), e = lerp2(p, q, b), dx = nw[0] - sw0[0], dy = nw[1] - sw0[1], L = Math.hypot(dx, dy)
        const o = (v: XY): XY => [v[0] + dx / L * over, v[1] + dy / L * over], ez = eave - 0.07 * 8.9 * k
        return [[...o(m), top], [...o(m), top + 0.25], [...o(e), ez + 0.25], [...o(e), ez]] as V3[]
      }
      const p = line(sw0, se, 0.35), q = line(nw, ne, 0.35), fl: XY[] = [[0, 1], [0, 2], [5, -3], [5, -4]]
      span(tile, fl, p, q)
      // The barge boards.
      const v0 = line(nw, ne, 0.35), v1 = line(nw, ne, 0.47)
      span(dark, fl, v0.map(([x, y, z]: V3): V3 => [x, y, z - 0.08]), v1.map(([x, y, z]: V3): V3 => [x, y, z - 0.08]))
    }
    const N = wall(ne, nw), We = wall(nw, sw0), Ea = wall(se, ne), t = detail ? 0.2 : 0.32
    for (const f of [N, We, Ea]) {
      f.block(patina, 0, f.L, j, j + 0.35, 0.16)
      f.block(patina, 0, f.L, eave - (f === N ? 0.32 : 0.6), eave - (f === N ? 0 : 0.3), 0.1)
      const n = f === N ? (detail ? 6 : 3) : (detail ? 5 : 3)
      for (let i = 0; i <= n; i++) { const s = Math.min(f.L - t / 2, Math.max(t / 2, f.L * i / n)); f.block(patina, s - t / 2, s + t / 2, j + 0.35, eave - (f === N ? 0.32 : 0.6), 0.1) }
      if (!detail) continue
      const a = j + 0.35, b = eave - (f === N ? 0.32 : 0.6)
      f.brace(patina, f.L / n - 0.15, a, 0.25, b, 0.17, 0.16); f.brace(patina, f.L - f.L / n + 0.15, a, f.L - 0.25, b, 0.17, 0.16)
    }
    // The gable's posts, rails and braces.
    const L = N.L, roof = (s: number): number => top - Math.abs(s - L / 2) * (top - eave) / (L / 2)
    for (const s of detail ? [L / 6, L / 3, L / 2, L * 2 / 3, L * 5 / 6] : [L / 3, L * 2 / 3]) N.block(patina, s - t / 2, s + t / 2, eave, roof(s + (s < L / 2 ? -t / 2 : t / 2)) - 0.05, 0.1)
    for (const h of detail ? [6.6, 7.9, 9.2] : [7.6]) { const o = (top - h - 0.2) * L / 2 / (top - eave); N.block(patina, L / 2 - o, L / 2 + o, h, h + 0.2, 0.16) }
    if (detail) { N.brace(patina, L / 2 - 1.1, 6.8, L / 2 - 0.15, 7.9, 0.16, 0.22); N.brace(patina, L / 2 + 1.1, 6.8, L / 2 + 0.15, 7.9, 0.16, 0.22) }
    for (const s of [L * 0.25, L * 0.75]) { N.block(patina, s - 0.65, s + 0.65, 4.0, 5.75, 0.17); N.quad(win, s - 0.5, s + 0.5, 4.15, 5.6, 0.23); if (detail) { N.block(patina, s - 0.04, s + 0.04, 4.15, 5.6, 0.29); N.block(patina, s - 0.5, s + 0.5, 4.9, 4.98, 0.35) } }
    if (detail) N.quad(dark, L / 2 - 0.35, L / 2 + 0.35, 8.15, 9.05, 0.17)
    for (const [f, ss] of [[We, [0.31, 0.69]], [Ea, [0.2, 0.42, 0.78]]] as [ReturnType<typeof wall>, number[]][]) for (const q of ss) { const s = f.L * q; f.quad(win, s - 0.45, s + 0.45, 3.6, 4.65, 0.16); if (detail) f.block(dark, s - 0.04, s + 0.04, 3.6, 4.65, 0.23) }
    // Doors to the yard, small ground floor windows.
    N.lancet(dark, L * 0.3, 1.9, 0.4, 2.45, 0.06, 0.2); N.lancet(dark, L * 0.86, 1.0, 0.4, 2.4, 0.06, 0.2)
    if (detail) {
      N.lancet(dark, L * 0.68, 0.7, 0.4, 2.2, 0.06, 0.2); N.lancet(win, L * 0.54, 0.55, 1.3, 2.1, 0.06, 0.2)
      for (const q of [0.2, 0.5, 0.63, 0.88]) We.lancet(win, We.L * q, 0.6, 1.2, 2.1, 0.06, 0.2)
      for (const q of [0.25, 0.45, 0.75]) Ea.lancet(win, Ea.L * q, 0.5, 1.2, 2.0, 0.06, 0.2)
    }
    for (const q of [0.05, 0.36, 0.75]) We.buttress(Math.max(0.45, We.L * q), 0.7, 0.75, 1.4, 1.75, 2.75)
  }

  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: brick, material: finish('wismar-brick', 0xae7660) },
    { part: tile, material: finish('clay-tile', 0xc2745a) },
    { part: dark, material: finish('dark-timber', 0x6a6266) },
    { part: white, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: patina, material: finish('verdigris', 0x8fb8a2) },
  ]
  return parts
}

const lp = (a: number, b: number, t: number): number => a + (b - a) * t

if (import.meta.main) {
  const id = 'wismar-heiligen-geist-kirche'
  await Bun.write(`models/${id}.glb`, writeGlb(id, build(false)))
  await Bun.write(`models/${id}.detail.glb`, writeGlb(id, build(true)))
}
