/**
 * Neues Gewandhaus zu Leipzig, Augustusplatz 8: concert hall, 1977-1981, Rudolf Skoda with Eberhard Goeschel, Volker Sieg and
 * Winfried Sziegoleit. The third Gewandhaus. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/leipzig-gewandhaus.ts   writes models/leipzig-gewandhaus.glb and .detail.glb
 *
 * SOURCES
 *   OSM relation/152769 and its parts (ODbL): the plan. dl-de/by-2-0 GeoSN DOM1, DGM1, LoD2, DOP20 (geodaten.sachsen.de): heights, roofs.
 *   de.wikipedia.org/wiki/Gewandhaus_(Leipzig): architects, opening, the painting "Gesang vom Leben" by Sighard Gille.
 *   Photos (Wikimedia Commons):
 *   p1: "Neues Gewandhaus Leipzig 2011 Alupus.jpg", Appaloosa, edited by Alupus, CC BY-SA 3.0: front from the north-north-west: camera solved, every height and the front's grid measured in it
 *      https://commons.wikimedia.org/wiki/File:Neues_Gewandhaus_Leipzig_2011_Alupus.jpg
 *   p2: "Leipzig - Gewandhaus (3).jpg", Fred Romero, CC BY 2.0: straight front: mullions, stairs, wall lights, doors
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Gewandhaus_(3).jpg
 *   p3: "Leipzig - Gewandhaus (2).jpg", Fred Romero, CC BY 2.0: the ceiling painting close up, at night
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Gewandhaus_(2).jpg
 *   p4: "Konzertgebäude (Gewandhaus).jpg", Saarländer1950, CC BY-SA 3.0 de: front from the north-east, soffit
 *      https://commons.wikimedia.org/wiki/File:Konzertgeb%C3%A4ude_(Gewandhaus).jpg
 *   p5: "Neues Gewandhaus (close).jpg", Illustratedjc, CC BY-SA 4.0: front close up: panels, channels, mullions
 *      https://commons.wikimedia.org/wiki/File:Neues_Gewandhaus_(close).jpg
 *   p6: "Das Gewandhaus und der Mendebrunnen in Leipzig bei Nacht.jpg", Ichwarsnur, CC BY-SA 4.0: night: what is lit
 *      https://commons.wikimedia.org/wiki/File:Das_Gewandhaus_und_der_Mendebrunnen_in_Leipzig_bei_Nacht.jpg
 *   p7: "Leipzig - BlickVonHauptpostAufGewandhausPaulinumAbends002.jpg", Sipalius, CC BY-SA 4.0: night from above, north-east
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_BlickVonHauptpostAufGewandhausPaulinumAbends002.jpg
 *   p8: "Blick vom Hauptpostamt Leipzig auf den Augustusplatz 01.jpg", Derbrauni, CC BY 4.0: from above, north-east: roofs
 *      https://commons.wikimedia.org/wiki/File:Blick_vom_Hauptpostamt_Leipzig_auf_den_Augustusplatz_01.jpg
 *   p9: "Leipzig Neues Gewandhaus Seitenansicht.jpg", Andreas Praefcke, CC BY 3.0: east side: camera solved, panels, consoles and columns measured in it
 *      https://commons.wikimedia.org/wiki/File:Leipzig_Neues_Gewandhaus_Seitenansicht.jpg
 *   p10: "Leipzig - Universitätsstraße + Moritzbastei + Neues Gewandhaus 01 ies.jpg", Frank Vincentz, CC BY-SA 3.0: from the south-west
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Universit%C3%A4tsstra%C3%9Fe_+_Moritzbastei_+_Neues_Gewandhaus_01_ies.jpg
 *   p11: "Leipzig - Augustusplatz - Neues Gewandhaus 01 ies.jpg", Frank Vincentz, CC BY-SA 3.0: court and side entrance
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Augustusplatz_-_Neues_Gewandhaus_01_ies.jpg
 *   p12: "Neues Gewandhaus 02.jpg", Derbrauni, CC BY 4.0: the court, looking up
 *      https://commons.wikimedia.org/wiki/File:Neues_Gewandhaus_02.jpg
 *   p13: "Leipzig-Kurt-Masur-Platz-und-Moritzbastei-vNordOst-IMG 2256-8x3B-360x180G-PanoS-28-03-2025.jpg", Joachim Köhler, CC BY-SA 4.0: west and north-west sides
 *      https://commons.wikimedia.org/wiki/File:Leipzig-Kurt-Masur-Platz-und-Moritzbastei-vNordOst-IMG_2256-8x3B-360x180G-PanoS-28-03-2025.jpg
 *   p14: "Leipzig-Moritzbastei-und-City-Hochhaus-vSüdOst-IMG 2292-8x3B-360x180G-PanoS-28-03-2025.jpg", Joachim Köhler, CC BY-SA 4.0: south side, behind trees
 *      https://commons.wikimedia.org/wiki/File:Leipzig-Moritzbastei-und-City-Hochhaus-vS%C3%BCdOst-IMG_2292-8x3B-360x180G-PanoS-28-03-2025.jpg
 *   p15: "Leipzig-Roßplatz-vSüdOst-nGoldschmidtstraße -IMG 6811-5x5B-360x180G-PanoS-20-10-2024.jpg", Joachim Köhler, CC BY-SA 4.0: south-east side
 *      https://commons.wikimedia.org/wiki/File:Leipzig-Ro%C3%9Fplatz-vS%C3%BCdOst-nGoldschmidtstra%C3%9Fe_-IMG_6811-5x5B-360x180G-PanoS-20-10-2024.jpg
 *
 * NUMBERS
 *   Measured: plan (OSM, hall axis moved 0.6 m to the DOM1); tiers 5.7 / 9.65 / 13.55, hall roof 26.7 at the front, 28.1 at the wide
 *     corners, 30.0 at the ridge, 26.5 at the rear, small hall 17.1 to 17.6, plant room 16.4 (DOM1 and p1, p9 agree within 0.3 m);
 *     knee 19.3, glass top 17.1, the front's seven bays, bands and canopies, side panels, consoles, columns (p1, p9 through solved cameras).
 *   Counted: seven front panels, six on the long sides, two on the short ones, three behind.
 *   Estimated: the foyer's depth, floors, stairs and wall lights (p2, p3, p5); consoles on the west and south (p10, p13, p14, partly
 *     behind trees); ground floor of the south side; roof fittings from DOP20.
 *   Invented: the painting's pattern. It is a vault of five wide curved bands in two close tones, no copy of the picture.
 *
 * MATERIALS: the foyer's glass is translucent because the painting behind it is what the building is known for (p2, p3, p6). By day the
 *   front is dark and only hints at the inside, so it is denser than usual glass (0.72). It is real glazing, lit from inside after dark,
 *   so it is a `window`: the whole foyer glows warm, as in the night photos, and the floodlit inside shows through.
 *   No bare metal: the brown aluminium of the front is anodised and dull in p1 and p5. `neon-lantern` is the bulbs of the foyer's lights.
 * LEFT OUT: small signs (shop, box office, restaurant, letters about 0.3 m), event banners, the passages through the ground floor, the
 *   foot bridge to the MDR building (OSM way/1495669227, not part of this outline), the stone's single slabs (colour changes under 1 m).
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'

const ID = 'leipzig-gewandhaus'
type P2 = [number, number]
type Edge = 'open' | 'flush' | 'hidden'

// ---- colours (see the header)
const M = {
  sandstone: finish('gewandhaus-sandstone', 0xccb993),
  pale: finish('gewandhaus-pale', 0xfff2d2),
  bronze: finish('gewandhaus-bronze', 0x63503f),
  grey: finish('gewandhaus-grey', 0x959690),
  window: { ...PALETTE.window, color: 0x4a5855 } as Swatch,
  front: { ...PALETTE.window, name: 'window-front', color: 0x1e2423 } as Swatch,
}

// ---- plan, in metres: x along the front, y towards the square, before the shift to the anchor
const ANCHOR: P2 = [-17.1, -4.9] // the outline's centroid, 12.380358 51.337795
const CX = -4.6 // the hall's axis
const O: P2[] = [[13.5, -43.7], [32.9, 15.4], [27.8, 30.8], [20.4, 30.8], [20.4, 24], [-29.6, 24], [-29.6, 30.8], [-50.6, 30.7], [-62.4, -3.9], [-58.2, -5.6], [-58.1, -7.9], [-67.2, -11], [-53.3, -50.2], [-22.8, -51.2], [-20.7, -43.8]]
const OK: Edge[] = ['open', 'open', 'open', 'hidden', 'hidden', 'hidden', 'open', 'open', 'flush', 'flush', 'flush', 'flush', 'flush', 'flush', 'open']
const T3: P2[] = [[11.6, -37.2], [28.5, 16.9], [26, 24.6], [-48.6, 24.6], [-57.4, -3], [-58.1, -7.9], [-67.2, -11], [-53.3, -50.2], [-22.8, -51.2], [-20.7, -43.8], [-18.8, -37.2]]
const T3K: Edge[] = ['open', 'open', 'open', 'open', 'open', 'flush', 'flush', 'flush', 'flush', 'flush', 'open']
const COURT: P2[] = [[-44.5, -0.6], [-31.7, -0.7], [-27.7, -13], [-48.6, -13.1]] // clockwise: the court lies outside the building
const Z = { l1: 3.5, l1t: 5.7, l2: 7.6, l2t: 9.65, d2: 8.9, l3: 11.9, l3t: 13.55, d3: 13.2 }

// ---- the hall: half widths and heights at the front, the wide corner and the rear
type Ring = { f: [number, number, number]; m: [number, number, number]; w: [number, number, number]; r: [number, number, number] }
const TOP: Ring = { f: [23.0, 37.4, 26.7], m: [25.7, 30.2, 27.4], w: [28.4, 23, 28.1], r: [14.2, -21.3, 26.5] }
const KNEE: Ring = { f: [23.9, 38.8, 19.3], m: [26.55, 31.1, 16.8], w: [29.2, 23.4, 15.7], r: [14.6, -22, 16.2] }
const BASE: Ring = { f: [22.7, 36.3, 17.1], m: [24.7, 29.8, 15.7], w: [27.3, 22.8, 14.7], r: [13.3, -20.7, 14.9] }
const RIDGE = 0.85
const zt = (y: number) => lin(y, [[-30, 25.2], [-21.3, 26.5], [RIDGE, 30], [23, 28.1], [37.4, 26.7], [40, 26.4]])

// ---- small vector helpers
const lin = (x: number, t: P2[]) => { for (let i = 1; i < t.length; i++) if (x <= t[i][0] || i === t.length - 1) return t[i - 1][1] + ((x - t[i - 1][0]) / (t[i][0] - t[i - 1][0])) * (t[i][1] - t[i - 1][1]); return t[0][1] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const at = (p: P2, z: number): V3 => [p[0], p[1], z]

/** A closed block on eight corners: four of one end, counter-clockwise seen from outside it, then the four of the other end behind them. */
function hexa(p: Part, a: V3[], b: V3[], skip: '' | 'b' | 'a' | 'ab' = '') {
  if (!skip.includes('a')) p.quad(a[0], a[1], a[2], a[3])
  if (!skip.includes('b')) p.quad(b[3], b[2], b[1], b[0])
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(a[j], a[i], b[i], b[j]) }
}
/** A straight bar from `a` to `b`: `w` its half width sideways, `d` its depth along `out`, standing on the line. */
function bar(p: Part, a: V3, b: V3, w: number, out: V3, d: number, back = 0.05, ends = true, rear = false) {
  const t = unit(minus(b, a)), o = unit(add(out, t, -dot(out, t))), s = crs(o, t) // s to the right as seen from outside, with t up
  const c = (q: V3, i: number, j: number) => add(add(q, s, -i * w), o, j)
  const f = [c(a, -1, d), c(a, 1, d), c(b, 1, d), c(b, -1, d)], g = [c(a, -1, -back), c(a, 1, -back), c(b, 1, -back), c(b, -1, -back)]
  const ccw = dot(crs(minus(f[1], f[0]), minus(f[2], f[0])), o) > 0
  const F = ccw ? f : [f[1], f[0], f[3], f[2]], G = ccw ? g : [g[1], g[0], g[3], g[2]]
  p.quad(F[0], F[1], F[2], F[3])
  if (rear) p.quad(G[3], G[2], G[1], G[0])
  for (let i = 0; i < 4; i++) { if (!ends && i % 2 === 0) continue; const j = (i + 1) % 4; p.quad(F[j], F[i], G[i], G[j]) }
}
/** An upright box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = true) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([r(z0), r(z1)]); p.cap(r(z1), true); if (bottom) p.cap(r(z0), false)
}
/** A round column, smooth-shaded. */
function column(p: Part, x: number, y: number, r: number, z0: number, z1: number, n: number) {
  const c = (i: number, z: number): V3 => [x + r * Math.cos((i / n) * 2 * Math.PI), y + r * Math.sin((i / n) * 2 * Math.PI), z]
  const nn = (i: number): V3 => [Math.cos((i / n) * 2 * Math.PI), Math.sin((i / n) * 2 * Math.PI), 0]
  for (let i = 0; i < n; i++) {
    p.tri(c(i, z0), c(i + 1, z0), c(i + 1, z1), undefined, undefined, undefined, [nn(i), nn(i + 1), nn(i + 1)])
    p.tri(c(i, z0), c(i + 1, z1), c(i, z1), undefined, undefined, undefined, [nn(i), nn(i + 1), nn(i)])
  }
}
/** Triangles of a simple counter-clockwise polygon, by cutting ears. */
function ears(ring: P2[]): [P2, P2, P2][] {
  const q = [...ring], out: [P2, P2, P2][] = []
  const x = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const same = (a: P2, b: P2) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < 1e-9
  while (q.length > 3) {
    let done = false
    for (let i = 0; i < q.length && !done; i++) {
      const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length]
      if (x(a, b, c) <= 1e-9) { if (same(a, b) || same(b, c)) { q.splice(i, 1); done = true } continue }
      if (q.some((p) => !same(p, a) && !same(p, b) && !same(p, c) && x(a, b, p) >= -1e-9 && x(b, c, p) >= -1e-9 && x(c, a, p) >= -1e-9)) continue
      out.push([a, b, c]); q.splice(i, 1); done = true
    }
    if (!done) throw new Error('polygon is not simple')
  }
  out.push([q[0], q[1], q[2]])
  return out
}
/** A polygon with a clockwise hole, joined into one ring at the closest pair of corners. */
function bridged(o: P2[], h: P2[]): P2[] {
  let best = Infinity, bi = 0, bj = 0
  o.forEach((a, i) => h.forEach((b, j) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < best) { best = d; bi = i; bj = j } }))
  return [...o.slice(0, bi + 1), ...h.slice(bj), ...h.slice(0, bj + 1), ...o.slice(bi)]
}
function plate(p: Part, ring: P2[], z: number, up: boolean) {
  for (const [a, b, c] of ears(ring)) up ? p.tri(at(a, z), at(b, z), at(c, z)) : p.tri(at(a, z), at(c, z), at(b, z))
}
/** The ring moved inwards by its own distance on every edge (to the left of the direction of travel). */
function inset(r: P2[], d: number[]): P2[] {
  const n = r.length
  return r.map((q, i) => {
    const a = r[(i + n - 1) % n], c = r[(i + 1) % n], da = d[(i + n - 1) % n], dc = d[i]
    const u = [q[0] - a[0], q[1] - a[1]], v = [c[0] - q[0], c[1] - q[1]], lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1])
    const p1 = [q[0] - (u[1] / lu) * da, q[1] + (u[0] / lu) * da], p2 = [q[0] - (v[1] / lv) * dc, q[1] + (v[0] / lv) * dc]
    const k = u[0] * v[1] - u[1] * v[0]
    if (Math.abs(k) < 1e-6) return p1 as P2
    const t = ((p2[0] - p1[0]) * v[1] - (p2[1] - p1[1]) * v[0]) / k
    return [p1[0] + u[0] * t, p1[1] + u[1] * t]
  })
}
/** Upright faces along a ring; `skip` leaves edges out. Outward is to the right of the direction of travel. */
function walls(p: Part, r: P2[], z0: number, z1: number, skip: (i: number) => boolean = () => false) {
  r.forEach((a, i) => { if (skip(i)) return; const b = r[(i + 1) % r.length]; p.quad(at(a, z0), at(b, z0), at(b, z1), at(a, z1)) })
}

function build(fine: boolean) {
  const S = new Part(), P = new Part(), B = new Part(), G = new Part(), W = new Part(), L = new Part(), N = new Part()

  // ================= the storeys round the hall
  /** A band of sandstone: outer face, underside, parapet and the deck behind it. */
  const slab = (r: P2[], k: Edge[], z0: number, z1: number, deck: number, deckPart: Part) => {
    const inn = inset(r, k.map((e) => (e === 'hidden' ? 0 : 0.42))), hInn = inset(COURT, COURT.map((_, i) => (i === 2 ? 0 : 0.42)))
    const bev = fine ? 0.12 : 0
    const edge = (ring: P2[], inner: P2[], kinds: Edge[]) => ring.forEach((a, i) => {
      if (kinds[i] === 'hidden') return
      const b = ring[(i + 1) % ring.length], c = inner[i], d = inner[(i + 1) % ring.length]
      const a2: P2 = bev ? [a[0] + (c[0] - a[0]) * bev / 0.42, a[1] + (c[1] - a[1]) * bev / 0.42] : a, b2: P2 = bev ? [b[0] + (d[0] - b[0]) * bev / 0.42, b[1] + (d[1] - b[1]) * bev / 0.42] : b
      S.quad(at(a, z0), at(b, z0), at(b, z1 - bev), at(a, z1 - bev))
      if (bev) S.quad(at(a, z1 - bev), at(b, z1 - bev), at(b2, z1), at(a2, z1))
      S.quad(at(a2, z1), at(b2, z1), at(d, z1), at(c, z1))
      S.quad(at(d, deck), at(c, deck), at(c, z1), at(d, z1))
    })
    edge(r, inn, k)
    edge(COURT, hInn, COURT.map((_, i) => (i === 2 ? 'hidden' : 'flush')))
    plate(P, bridged(r, COURT), z0, false)
    plate(deckPart, bridged(inn, hInn), deck, true)
  }
  slab(O, OK, Z.l1, Z.l1t, Z.l1t - 0.12, G)
  slab(O, OK, Z.l2, Z.l2t, Z.d2, G)
  slab(T3, T3K, Z.l3, Z.l3t, Z.d3, G)
  // the parapets reach 40 cm past the foyer's piers: their ends there
  for (const [x, f] of [[20.4, -1], [-29.6, 1]]) for (const [z0, z1] of [[Z.l1, Z.l1t - 0.12], [Z.l2, Z.l2t - 0.12]]) {
    const q: V3[] = [[x, 30.38, z0], [x, 30.8, z0], [x, 30.8, z1], [x, 30.38, z1]]
    if (f < 0) q.reverse()
    S.quad(q[0], q[1], q[2], q[3])
  }
  // and the strip of wall between the piers and the first window
  for (const [x0, x1] of [[20.3, 20.92], [-30.12, -29.5]]) S.quad([x1, 30.3, Z.l1t - 0.12], [x0, 30.3, Z.l1t - 0.12], [x0, 30.3, Z.l2], [x1, 30.3, Z.l2])
  // the court's south side is the small hall's blank wall
  { const a: P2 = [COURT[2][0] + 0.6, COURT[2][1]], b: P2 = [COURT[3][0] - 0.6, COURT[3][1]]; S.quad(at(a, Z.l1), at(b, Z.l1), at(b, 13.58), at(a, 13.58)); S.quad(at(b, Z.d3 - 0.1), at(a, Z.d3 - 0.1), at(a, 13.58), at(b, 13.58)) }

  /** A band of windows between two of them: one sheet of glass, mullions in front. */
  const band = (r: P2[], z0: number, z1: number, skip: (i: number) => boolean, bay: number, phase = 0) => {
    walls(W, r, z0, z1, skip)
    r.forEach((a, i) => {
      if (skip(i)) return
      const b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], o: V3 = [t[1], -t[0], 0]
      const q = (s: number, z: number): V3 => [a[0] + t[0] * s, a[1] + t[1] * s, z]
      const n = Math.max(1, Math.round(l / (fine ? bay : bay * 1.5))), post = (s: number, w: number) => bar(B, q(s, z0), q(s, z1), w, o, 0.14, 0.02, false)
      if (l < 1.4) { if (fine) post(l / 2, l / 2 - 0.05); return }
      for (let j = fine ? 0 : 1; j <= (fine ? n : n - 1); j++) {
        const s = Math.min(l - 0.2, Math.max(0.2, (j / n) * l + phase))
        post(s, j === 0 || j === n ? 0.2 : 0.24)
        if (!fine || j === n) continue
        const m = l / n
        for (const k of [1, 2, 3, 4, 5]) post(s + (m * k) / 6, k % 2 ? 0.055 : 0.13)
      }
      if (fine) for (const z of [z0 + 0.16, z1 - 0.02]) bar(B, q(0.1, z), q(l - 0.1, z), 0.09, o, 0.1, 0.02, false)
    })
  }
  const bandO = inset(O, O.map(() => 0.46)), bandC = inset(COURT, COURT.map(() => 0.46))
  const hid = (k: Edge[]) => (i: number) => k[i] === 'hidden'
  band(bandO, Z.l1t - 0.12, Z.l2, hid(OK), 7.8)
  band(bandC, Z.l1t - 0.12, Z.l2, (i) => i === 2, 6.4)
  band(inset(T3, T3K.map((k) => (k === 'open' ? 1.25 : 0.46))), Z.d2, Z.l3, () => false, 7.8)
  band(bandC, Z.d2, Z.l3, (i) => i === 2, 6.4)

  /** The blocks of stone on the parapets: one over and one under every window band, chamfered below. */
  const blocks = (a: P2, b: P2, n: number, lead = 0) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], o: V3 = [t[1], -t[0], 0]
    const q = (s: number, d: number, z: number): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, z]
    for (let i = 0; i < n; i++) {
      const s = lead + ((i + 0.5) / n) * (l - lead)
      for (const [w, z0, z1, cut, d] of [[1.72, 3.95, 5.95, 0.6, 0.55], [1.38, 7.15, 9.75, 0.55, 0.42]]) {
        const out: [number, number][] = [[-w + cut, z0], [w - cut, z0], [w, z0 + cut], [w, z1], [-w, z1], [-w, z0 + cut]]
        const lo = fine ? 0.2 : 0 // the foot leans back a little
        const f = out.map(([u, z]) => q(s + u, z === z0 ? d - lo : d, z)), g = out.map(([u, z]) => q(s + u, -0.06, z))
        S.quad(f[0], f[1], f[2], f[5]); S.quad(f[5], f[2], f[3], f[4])
        for (let k = 0; k < 6; k++) { const m = (k + 1) % 6; S.quad(f[m], f[k], g[k], g[m]) }
        // its back, where it hangs in front of the glass or stands above the parapet
        if (fine && w < 1.5) S.quad(q(s + w - 0.02, -0.06, z0 + cut), q(s - w + 0.02, -0.06, z0 + cut), q(s - w + 0.02, -0.06, Z.l2), q(s + w - 0.02, -0.06, Z.l2)), S.quad(g[1], g[0], g[5], g[2])
        if (fine || w < 1.5) S.quad(q(s + w, -0.06, w < 1.5 ? Z.l2t - 0.15 : Z.l1t - 0.15), q(s - w, -0.06, w < 1.5 ? Z.l2t - 0.15 : Z.l1t - 0.15), g[4], g[3])
      }
    }
  }
  blocks(O[0], O[1], 8)
  blocks(O[1], O[2], 2)
  blocks(O[6], O[7], 3)
  blocks(O[7], O[8], 5)
  blocks(O[11], O[12], 5)
  blocks(O[14], O[0], 4)

  // ================= the ground floor: grey stone and glass set back behind round columns
  const core: [P2, 'stone' | 'glass'][] = [
    [[12.6, -42.7], 'stone'], [[20.2, -19.3], 'stone'], [[17, -18.2], 'glass'], [[27.3, 13.2], 'glass'], [[22.4, 27.5], 'glass'], [[20.4, 28], 'stone'],
    [[17.4, 28], 'stone'], [[-26.6, 28], 'stone'], [[-29.6, 28], 'glass'], [[-47.9, 27.2], 'glass'], [[-58.4, -5], 'stone'], [[-58, -9.2], 'glass'], [[-61.5, -10.5], 'glass'], [[-60.6, -16.1], 'stone'],
    [[-63.9, -17.3], 'stone'], [[-55.9, -39.9], 'stone'], [[-53.1, -38.9], 'glass'], [[-50.9, -46.2], 'glass'], [[-24.6, -47], 'glass'], [[-23.4, -42.8], 'stone']]
  core.forEach(([a, kind], i) => {
    const b = core[(i + 1) % core.length][0], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], o: V3 = [t[1], -t[0], 0]
    const q = (s: number, z: number): V3 => [a[0] + t[0] * s, a[1] + t[1] * s, z]
    if (i === 6) return // the foyer's doors stand there
    if (kind === 'glass') {
      const foot = 0.25
      G.quad(q(0, 0), q(l, 0), q(l, foot), q(0, foot))
      W.quad(q(0, foot), q(l, foot), q(l, Z.l1), q(0, Z.l1))
      const n = Math.max(1, Math.round(l / (fine ? 2.6 : 7.8)))
      for (let j = 0; j <= n; j++) bar(B, q(Math.min(l - 0.12, Math.max(0.12, (j / n) * l)), 0), q(Math.min(l - 0.12, Math.max(0.12, (j / n) * l)), Z.l1), fine ? 0.07 : 0.14, o, 0.16, 0.02, false)
      return
    }
    // stone, with a strip of glass under the ceiling and tall windows where the photos show them
    const top = l > 12 ? 2.95 : Z.l1, wins = l > 12 ? Math.round(l / 4.2) : 0
    if (top < Z.l1) { W.quad(q(0, top), q(l, top), q(l, Z.l1), q(0, Z.l1)); if (fine) for (let j = 0; j <= wins * 2; j++) bar(B, q(Math.min(l - 0.12, Math.max(0.12, (j / wins / 2) * l)), top), q(Math.min(l - 0.12, Math.max(0.12, (j / wins / 2) * l)), Z.l1), 0.09, o, 0.1, 0.02, false) }
    let s0 = 0
    const back = (s: number, z: number) => add(q(s, z), o, -0.3)
    for (let j = 0; j < wins; j++) {
      const c = ((j + 0.5) / wins) * l, w = 0.6, s1 = c - w, s2 = c + w
      G.quad(q(s0, 0), q(s1, 0), q(s1, top), q(s0, top))
      G.quad(q(s1, 0), q(s2, 0), q(s2, 0.8), q(s1, 0.8))
      G.quad(q(s1, 0.8), q(s2, 0.8), back(s2, 0.8), back(s1, 0.8))
      G.quad(q(s1, 0), back(s1, 0), back(s1, top), q(s1, top)); G.quad(back(s2, 0), q(s2, 0), q(s2, top), back(s2, top))
      W.quad(back(s1, 0.8), back(s2, 0.8), back(s2, Z.l1), back(s1, Z.l1))
      if (fine) { bar(B, back(c, 0.8), back(c, top), 0.05, o, 0.08, 0.02, false) }
      s0 = s2
    }
    G.quad(q(s0, 0), q(l, 0), q(l, top), q(s0, top))
  })
  // the court's ground floor
  inset(COURT, COURT.map(() => 1.6)).forEach((a, i, r) => {
    const b = r[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], o: V3 = [t[1], -t[0], 0], q = (s: number, z: number): V3 => [a[0] + t[0] * s, a[1] + t[1] * s, z]
    W.quad(at(a, 0), at(b, 0), at(b, Z.l1), at(a, Z.l1))
    for (let j = 0, n = fine ? 5 : 2; j <= n; j++) { const s = Math.min(l - 0.12, Math.max(0.12, (j / n) * l)); bar(B, q(s, 0), q(s, Z.l1), 0.08, o, 0.16, 0.02, false) }
  })
  const seg = fine ? 14 : 6, row = (a: P2, b: P2, n: number, from = 0, to = 1) => { for (let i = 0; i < n; i++) { const t = from + ((to - from) * i) / Math.max(1, n - 1); column(P, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.55, 0, Z.l1, seg) } }
  const col = inset(O, O.map(() => 1.4))
  row(col[0], col[1], 5, 0.47, 0.985)
  row(col[1], col[2], 2, 0.45, 0.9)
  row(col[6], col[7], 3, 0.2, 0.98)
  row(col[7], col[8], 5, 0.19, 0.95)
  row(col[11], col[12], 2, 0.06, 0.2)
  row(col[11], col[12], 2, 0.86, 0.985)
  row(col[12], col[13], 7, 0.13, 0.97)

  // ================= the hall
  const K = (r: Ring, k: keyof Ring, side: number): V3 => [CX + side * r[k][0], r[k][1], r[k][2]]
  const skinT = 0.34
  /** One face of the raised body: stone panels with pale channels between them. Corners as seen from outside: bottom left, bottom right. */
  const skin = (bl: V3, br: V3, tl: V3, tr: V3, n: number, zb: (t: number) => number, crest: (p: V3) => number, gap = 0.5) => {
    const nrm = unit(crs(minus(br, bl), minus(tl, bl))), wid = Math.hypot(...minus(br, bl))
    const p = (t: number, top: boolean): V3 => { const q = top ? mix(tl, tr, t) : mix(bl, br, t); return top ? [q[0], q[1], crest(q)] : [q[0], q[1], zb(t)] }
    for (let i = 0; i < n; i++) {
      const g = gap / 2 / wid, t0 = i / n + (i ? g : 0), t1 = (i + 1) / n - (i < n - 1 ? g : 0)
      const f = [p(t0, false), p(t1, false), add(p(t1, true), [0, 0, 1], 0.14), add(p(t0, true), [0, 0, 1], 0.14)], b = f.map((q) => add(q, nrm, -skinT))
      S.quad(f[0], f[1], f[2], f[3])
      const side = [i > 0, true, i < n - 1, true]
      S.quad(f[1], f[0], b[0], b[1]) // foot
      S.quad(f[3], f[2], b[2], b[3]) // crest
      S.quad(add(b[2], [0, 0, 1], -0.25), add(b[3], [0, 0, 1], -0.25), b[3], b[2]) // its back above the coping
      if (side[0]) S.quad(f[0], f[3], b[3], b[0])
      if (side[2]) S.quad(f[2], f[1], b[1], b[2])
      if (i < n - 1) { // the channel
        const u0 = t1, u1 = (i + 1) / n + g, c = (t: number, top: boolean): V3 => { const q = add(p(t, top), nrm, -skinT + 0.02); return top ? [q[0], q[1], crest(q) + 0.015] : q }
        P.quad(c(u0, false), c(u1, false), c(u1, true), c(u0, true))
        P.quad(p(u0, false), p(u1, false), c(u1, false), c(u0, false)) // its foot, seen from above
      }
    }
    return nrm
  }
  const longFoot = (t: number) => lin(t, [[0, KNEE.w[2]], [1 / 6, 15.35], [5 / 6, 15.35], [1, KNEE.r[2]]])
  const under = (a: V3, b: V3, c: V3, d: V3) => P.quad(a, b, c, d) // a soffit
  for (const s of [1, -1]) {
    const f = (a: V3, b: V3, ta: V3, tb: V3, n: number, z: (t: number) => number) => (s > 0 ? skin(b, a, tb, ta, n, (t) => z(1 - t), (q) => zt(q[1])) : skin(a, b, ta, tb, n, z, (q) => zt(q[1])))
    // the splayed front quarter in two panels, the long side in six; every point runs from the front to the rear
    f(K(KNEE, 'f', s), K(KNEE, 'w', s), K(TOP, 'f', s), K(TOP, 'w', s), 2, (t) => lin(t, [[0, KNEE.f[2]], [0.5, KNEE.m[2]], [1, KNEE.w[2]]]))
    f(K(KNEE, 'w', s), K(KNEE, 'r', s), K(TOP, 'w', s), K(TOP, 'r', s), 6, longFoot)
    const q4 = (a: V3, b: V3, c: V3, d: V3) => (s > 0 ? under(a, b, c, d) : under(b, a, d, c))
    q4(K(KNEE, 'f', s), K(KNEE, 'm', s), K(BASE, 'm', s), K(BASE, 'f', s))
    q4(K(KNEE, 'm', s), K(KNEE, 'w', s), K(BASE, 'w', s), K(BASE, 'm', s))
    const st = [0, 1 / 6, 5 / 6, 1]
    for (let i = 0; i < 3; i++) {
      const k = (t: number): V3 => { const q = mix(K(KNEE, 'w', s), K(KNEE, 'r', s), t); return [q[0], q[1], longFoot(t)] }, b = (t: number): V3 => { const q = mix(K(BASE, 'w', s), K(BASE, 'r', s), t); return [q[0], q[1], lin(t, [[0, BASE.w[2]], [1 / 6, 14.35], [5 / 6, 14.35], [1, BASE.r[2]]])] }
      q4(k(st[i]), k(st[i + 1]), b(st[i + 1]), b(st[i]))
      const g = (v: V3): V3 => [v[0], v[1], Z.d3 - 0.1]
      s < 0 ? P.quad(b(st[i + 1]), b(st[i]), g(b(st[i])), g(b(st[i + 1]))) : P.quad(b(st[i]), b(st[i + 1]), g(b(st[i + 1])), g(b(st[i])))
    }
  }
  const [kfe, kfw, kre, krw] = [K(KNEE, 'f', 1), K(KNEE, 'f', -1), K(KNEE, 'r', 1), K(KNEE, 'r', -1)]
  skin(kfe, kfw, K(TOP, 'f', 1), K(TOP, 'f', -1), 7, () => KNEE.f[2], (q) => zt(q[1]))
  skin(krw, kre, K(TOP, 'r', -1), K(TOP, 'r', 1), 3, () => KNEE.r[2], (q) => zt(q[1]))
  under(kfw, kfe, K(BASE, 'f', 1), K(BASE, 'f', -1))
  under(kre, krw, K(BASE, 'r', -1), K(BASE, 'r', 1))
  { const a = K(BASE, 'r', -1), b = K(BASE, 'r', 1); P.quad([a[0], a[1], Z.d3 - 0.1], [b[0], b[1], Z.d3 - 0.1], b, a) }
  // roof: a pale coping, then three planes of grey felt a little lower
  const hw = (y: number, d: number) => lin(y, [[-21.3, 14.2], [23, 28.4], [37.4, 23]]) - d
  const ys = [-21.3, RIDGE, 23, 37.4], rim = 1.15, drop = 0.3
  const oy = (i: number) => (i === 0 ? ys[0] + 0.3 : i === 3 ? ys[3] - 0.3 : ys[i])
  const inY = (y: number, i: number) => (i === 0 ? y + rim : i === 3 ? y - rim : y), outX = (i: number) => hw(oy(i), 0.3), inX = (i: number) => hw(inY(ys[i], i), rim * 1.08)
  const o3 = (i: number, s: number): V3 => [CX + s * outX(i), oy(i), zt(oy(i))], i3 = (i: number, s: number, d = 0): V3 => [CX + s * inX(i), inY(ys[i], i), zt(inY(ys[i], i)) - d]
  for (let i = 0; i < 3; i++) {
    P.quad(i3(i, 1), o3(i, 1), o3(i + 1, 1), i3(i + 1, 1)); P.quad(o3(i, -1), i3(i, -1), i3(i + 1, -1), o3(i + 1, -1))
    P.quad(i3(i + 1, 1, drop), i3(i, 1, drop), i3(i, 1), i3(i + 1, 1)); P.quad(i3(i, -1, drop), i3(i + 1, -1, drop), i3(i + 1, -1), i3(i, -1))
    G.quad(i3(i, -1, drop), i3(i, 1, drop), i3(i + 1, 1, drop), i3(i + 1, -1, drop))
  }
  P.quad(o3(0, -1), o3(0, 1), i3(0, 1), i3(0, -1)); P.quad(i3(3, -1), i3(3, 1), o3(3, 1), o3(3, -1))
  P.quad(i3(0, 1, drop), i3(0, -1, drop), i3(0, -1), i3(0, 1)); P.quad(i3(3, -1, drop), i3(3, 1, drop), i3(3, 1), i3(3, -1))
  if (fine) {
    for (const y of [24, RIDGE]) bar(P, [CX - hw(y, 1.3), y, zt(y) - drop], [CX + hw(y, 1.3), y, zt(y) - drop], 0.22, [0, 0, 1], 0.14, 0.1)
    for (let i = 0; i < 6; i++) { const x = CX - 11.9 + i * 4.8, y = RIDGE + 2.4; box(P, x - 0.7, x + 0.7, y - 0.35, y + 0.35, zt(y) - drop - 0.1, zt(y) + 0.25, false) }
  }

  // ================= the foyer
  const gz = (z: number) => 35.1 + ((z - 3.9) / 13.2) * 1.2, gh = (z: number) => 21.4 + ((z - 3.9) / 13.2) * 1.3
  const FG = (h: number, z: number): V3 => [CX + h, gz(z), z], outN: V3 = unit([0, 13.2, -1.2])
  const ret = (s: number, t: number, z: number): V3 => { const top = 17.1 - 1.35 * t, k = (z - 3.9) / (17.1 - 3.9); return [CX + s * (gh(z) + (1.55 + 0.35 * k) * t), gz(z) - (4.7 + 1.1 * k) * t, Math.min(z, top)] }
  L.quad(FG(gh(3.9), 3.9), FG(-gh(3.9), 3.9), FG(-gh(17.1), 17.1), FG(gh(17.1), 17.1))
  for (const s of [1, -1]) { const q = [ret(s, 1, 3.9), ret(s, 0, 3.9), ret(s, 0, 17.1), ret(s, 1, 17.1)]; s > 0 ? L.quad(q[0], q[1], q[2], q[3]) : L.quad(q[1], q[0], q[3], q[2]) }
  const majors = [-17.25, -10.35, -3.45, 3.45, 10.35, 17.25], minors = [-20.7, -13.8, -6.9, 0, 6.9, 13.8, 20.7]
  for (const h of majors) bar(B, FG(h, 3.95), FG(h, 18.2), 0.2, outN, 0.62, 0.02, true, true)
  for (const h of minors) bar(B, FG(h, 3.95), FG(h, 17.15), 0.12, outN, 0.3, 0.02, false, true)
  for (const s of [1, -1]) {
    bar(B, ret(s, 0, 3.95), ret(s, 0, 17.1), 0.16, [s * 0.6, 0.8, 0], 0.22, 0.02, true, true)
    const so: V3 = [s * 0.955, 0.3, 0]
    for (const t of fine ? [0.36, 0.72, 0.97] : [0.5, 0.97]) bar(B, ret(s, t, 3.95), ret(s, t, 17.1), t > 0.9 ? 0.16 : 0.12, so, 0.26, 0.02, true, true)
    for (const z of [11.5, 14.3]) bar(B, ret(s, 0, z), ret(s, 1, z), 0.09, so, 0.2, 0.02, false, true)
    bar(B, ret(s, 0, 8.2), ret(s, 1, 8.2), 0.4, so, 0.5, 0.02, true, true)
    bar(B, ret(s, 0, 4.5), ret(s, 1, 4.5), 0.6, so, 0.5, 0.02, true, true)
  }
  for (const z of [11.5, 14.3, 17.0]) bar(B, FG(-gh(z), z), FG(gh(z), z), z > 16 ? 0.1 : 0.09, outN, 0.2, 0.02, false, true)
  // the two brown bands: broken at every main post; over the doors the lower one steps forward as three canopies
  const stops = [-21.9, ...majors, 21.9]
  for (let i = 0; i < 7; i++) {
    const a = stops[i] + (i ? 0.32 : 0), b = stops[i + 1] - (i < 6 ? 0.32 : 0), mid = i >= 2 && i <= 4
    const ring = (z: number, d: number, cut: number): V3[] => { const y = 35.2; return [[CX + b, y, z], [CX + b, y + d - cut, z], [CX + b - cut, y + d, z], [CX + a + cut, y + d, z], [CX + a, y + d - cut, z], [CX + a, y, z]] }
    const block = (z0: number, z1: number, d: number, cut: number, low = 0) => { const r0 = ring(z0, d - low, cut), r1 = ring(z1, d, cut); B.loft([r0, r1]); B.cap(r1, true); B.cap(r0, false) }
    const side = (z0: number, z1: number, d: number) => (fine ? block(z0, z1, d, 0.15) : box(B, CX + a, CX + b, 35.2, 35.2 + d, z0, z1))
    side(7.8, 8.6, 1.35)
    mid ? block(3.85, 5.1, 2.3, 0.9, 0.35) : side(3.85, 5.1, 1.0)
  }
  // inside: floors, back wall, ceiling, and the painting on the hall's leaning underside
  const HW = 22, back = 24.3
  const roomFloor = (z: number, up: Part, t: number) => {
    const y1 = gz(z) - 0.25, h1 = gh(z) - 0.3, r: P2[] = [[CX - HW, back], [CX + HW, back], [CX + HW, 30.2], [CX + h1, y1], [CX - h1, y1], [CX - HW, 30.2]]
    plate(up, r, z, true)
    if (t) { plate(P, r, z - t, false); walls(P, r, z - t, z, (i) => i !== 3) }
  }
  roomFloor(4.15, P, 0); roomFloor(8.1, P, 0.35)
  for (const s of [1, -1]) {
    const x = CX + s * HW, q: V3[] = [[x, back, 3.9], [x, 28.2, 3.9], [x, 28.2, 17.1], [x, back, 17.1]]
    s > 0 ? P.quad(q[1], q[0], q[3], q[2]) : P.quad(q[0], q[1], q[2], q[3])
    const a: V3 = [CX + s * 18, 36.3, 17.1], b = K(BASE, 'f', s), c: V3 = [CX + s * 24.6, 30.3, 15.85], d: V3 = [CX + s * 18, 30.3, 17.1]
    s > 0 ? (P.tri(a, b, c), P.tri(a, c, d)) : (P.tri(a, c, b), P.tri(a, d, c))
    s > 0 ? P.quad([CX + 18, back, 17.1], [CX + 18, 30.3, 17.1], [CX + 22.2, 30.3, 17.1], [CX + 22.2, back, 17.1]) : P.quad([CX - 22.2, back, 17.1], [CX - 22.2, 30.3, 17.1], [CX - 18, 30.3, 17.1], [CX - 18, back, 17.1])
  }
  P.quad([CX - 18, back, 17.1], [CX - 18, 36.3, 17.1], [CX + 18, 36.3, 17.1], [CX + 18, back, 17.1])
  // "Gesang vom Leben" on the hall's leaning underside: one painted vault of wide curved bands in two close tones
  const wide = (v: number) => 10 + 4.4 * v, vault = (u: number, v: number): V3 => [CX + wide(v) * (1 - 2 * u), 25 + 6 * v, 4.15 + 12.95 * v]
  const nx = fine ? 28 : 6, sweep = [0, 0.2, 0.44, 0.66, 0.86, 1], tone = [S, G, S, G, S]
  const edge = (k: number, u: number) => sweep[k] + (k === 0 || k === 5 ? 0 : 0.075 * Math.sin(Math.PI * (1.35 * u + 0.3 * k)) - 0.03)
  for (let k = 0; k < 5; k++) for (let i = 0; i < nx; i++) { const a = i / nx, b = (i + 1) / nx; tone[k].quad(vault(a, edge(k, a)), vault(b, edge(k, b)), vault(b, edge(k + 1, b)), vault(a, edge(k + 1, a))) }
  for (const s of [1, -1]) { // its plain flanks
    const u = s > 0 ? 0 : 1, c = (v: number): V3 => [CX + s * 22.05, back, vault(u, v)[2]]
    const v = [0, 1, 2, 3, 4, 5].map((k) => edge(k, u))
    for (let k = 0; k < 5; k++) { const a = vault(u, v[k]), b = vault(u, v[k + 1]); s > 0 ? B.quad(c(v[k]), a, b, c(v[k + 1])) : B.quad(a, c(v[k]), c(v[k + 1]), b) }
  }
  // the white stairs at both ends, two flights over each other
  for (const s of [1, -1]) for (const z of [4.15, 8.1]) {
    const y0 = 32.4, y1 = 34.2, X = (h: number) => CX + s * h, up = 2.05
    const lo = [[13.6, z - 0.02], [18.6, z + up], [21.4, z + up]] as P2[], th = 0.62
    for (let i = 0; i < 2; i++) {
      const [h0, z0] = lo[i], [h1, z1] = lo[i + 1], q = (h: number, y: number, zz: number): V3 => [X(h), y, zz]
      const a = [q(h0, y1, z0), q(h1, y1, z1), q(h1, y1, z1 + th), q(h0, y1, z0 + th)], b = [q(h0, y0, z0), q(h1, y0, z1), q(h1, y0, z1 + th), q(h0, y0, z0 + th)]
      s > 0 ? hexa(P, [a[1], a[0], a[3], a[2]], [b[1], b[0], b[3], b[2]]) : hexa(P, a, b)
      if (fine) {
        bar(B, q(h0, y1 - 0.1, z0 + th + 0.82), q(h1, y1 - 0.1, z1 + th + 0.82), 0.05, [0, 1, 0], 0.05, 0.05)
        for (const t of i ? [0.02, 0.5, 0.98] : [0.02, 0.33, 0.66]) { const h = h0 + (h1 - h0) * t, zz = z0 + (z1 - z0) * t + th; bar(B, q(h, y1 - 0.1, zz - 0.1), q(h, y1 - 0.1, zz + 0.82), 0.045, [0, 1, 0], 0.04, 0.04, false) }
      }
    }
  }
  if (fine) {
    // balustrades behind the glass and two round columns
    for (const z of [4.15, 8.1]) {
      const y = gz(z) - 0.7
      bar(B, [CX + 13.2, y, z + 0.95], [CX - 13.2, y, z + 0.95], 0.05, [0, 1, 0], 0.05, 0.05)
      for (let i = 0; i <= 12; i++) bar(B, [CX + 13.2 - i * 2.2, y, z - 0.05], [CX + 13.2 - i * 2.2, y, z + 0.92], 0.045, [0, 1, 0], 0.04, 0.04, false)
    }
    for (const s of [1, -1]) column(G, CX + s * 16.2, 30.6, 0.5, 4.1, 17.2, 12)
    // the wall lights: a bronze arm with two rows of bulbs
    const light = (h: number, y: number, z: number) => {
      bar(B, [CX + h + 0.6, y, z], [CX + h - 0.6, y, z], 0.05, [0, 1, 0], 0.08, 0.08)
      for (const u of [-0.55, -0.33, 0.33, 0.55]) for (const v of [0.05, -0.31]) box(N, CX + h + u - 0.09, CX + h + u + 0.09, y - 0.09, y + 0.09, z + v, z + v + 0.26)
      bar(B, [CX + h, y, z - 0.05], [CX + h, y - 0.7, z - 0.05], 0.05, [0, 0, 1], 0.1, 0.02)
    }
    for (const s of [1, -1]) {
      for (const z of [6.4, 10.2, 13.4]) light(s * 16.2, 31.75, z)
      for (const z of [6.5, 9.9]) light(s * 10.2, 33.4, z)
      light(s * 3.4, 33.4, 6.5)
    }
    for (const s of [1, -1]) for (const [h, z] of [[16.2, 0], [10.2, 0], [10.2, 1], [3.4, 0]]) { const zz = z ? 9.9 : 6.5; if (h < 16) bar(B, [CX + s * h, 32.7, z ? 8.05 : 4.1], [CX + s * h, 32.7, zz], 0.07, [0, 1, 0], 0.07, 0.07, false) }
  }
  // the ground floor under it: glass, three brown door boxes with bronze doors
  const y0 = 33.6
  const gy = (h: number, z: number, o = 0): V3 => [CX + h, y0 + o, z]
  G.quad(gy(HW, 0), gy(-HW, 0), gy(-HW, 0.2), gy(HW, 0.2))
  W.quad(gy(HW, 0.2), gy(-HW, 0.2), gy(-HW, 3.95), gy(HW, 3.95))
  P.quad([CX - HW, 28, 3.85], [CX - HW, 35.2, 3.85], [CX + HW, 35.2, 3.85], [CX + HW, 28, 3.85])
  for (let i = 0, n = fine ? 18 : 6; i <= n; i++) { const h = -HW + 0.1 + ((2 * HW - 0.2) * i) / n; if ([-6.9, 0, 6.9].some((c) => Math.abs(h - c) < 2.4)) continue; bar(B, gy(h, 0), gy(h, 3.86), 0.08, [0, 1, 0], 0.16, 0.02, false) }
  for (const c of [-6.9, 0, 6.9]) {
    const f = y0 + 1.25
    // the frame: two posts, a middle post, a lintel; the leaves stand back between them
    for (const [a, b, z0, z1] of [[-2.45, -2.05, 0, 3], [-0.25, 0.25, 0, 3], [2.05, 2.45, 0, 3], [-2.05, -0.25, 2.5, 3], [0.25, 2.05, 2.5, 3]]) box(B, CX + c + a, CX + c + b, y0 + 0.02, f, z0, z1, z0 > 0)
    for (const m of [-1.15, 1.15]) {
      const d = f - 0.35, leaf = (a: number, b: number) => { // one leaf: a dark frame round its pane
        const x0 = CX + c + m + a, x1 = CX + c + m + b, e = 0.16, q = (x: number, z: number, o = 0): V3 => [x, d - o, z]
        const r: [number, number][] = [[x1, 0], [x0, 0], [x0, 2.5], [x1, 2.5]], n: [number, number][] = [[x1 - e, 0.75], [x0 + e, 0.75], [x0 + e, 2.3], [x1 - e, 2.3]]
        for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; B.quad(q(...r[k]), q(...r[l]), q(...n[l]), q(...n[k])); if (fine) B.quad(q(...n[k]), q(...n[l]), q(...n[l], 0.12), q(...n[k], 0.12)) }
        W.quad(q(...n[0], fine ? 0.12 : 0), q(...n[1], fine ? 0.12 : 0), q(...n[2], fine ? 0.12 : 0), q(...n[3], fine ? 0.12 : 0))
      }
      if (fine) { leaf(-0.9, -0.02); leaf(0.02, 0.9) } else W.quad([CX + c + m + 0.9, d, 0], [CX + c + m - 0.9, d, 0], [CX + c + m - 0.9, d, 2.5], [CX + c + m + 0.9, d, 2.5])
    }
  }
  // the white piers that carry the hall at its front corners, and the smaller ones behind them
  for (const s of [1, -1]) {
    const X = (h: number) => CX + s * h, b = (h0: number, h1: number, y0: number, y1: number, z0: number, z1: number) => box(P, Math.min(X(h0), X(h1)), Math.max(X(h0), X(h1)), y0, y1, z0, z1, false)
    b(22, 25, 28, 30.4, 0, 16.5)
    // at the foot the pier comes forward to the glass
    { const h0 = 21.9, h1 = 24.4, q = (h: number, y: number, z: number): V3 => [X(h), y, z], ya = 30.35, yb = 33.9
      const f = [q(h1, yb - 0.9, 0), q(h0, yb, 0), q(h0, yb, 3.84), q(h1, yb - 0.9, 3.84)], g = [q(h1, ya, 0), q(h0, ya, 0), q(h0, ya, 3.84), q(h1, ya, 3.84)]
      s > 0 ? hexa(P, f, g, 'b') : hexa(P, [f[1], f[0], f[3], f[2]], [g[1], g[0], g[3], g[2]], 'b') }
    b(25.6, 27.2, 25, 27.2, Z.d2 - 0.05, 15.8)
    // dark glass between them, down to the terrace
    const x = X(24.7), q: V3[] = [[x, 22.7, Z.d2], [x, 28.1, Z.d2], [x, 28.1, 16.2], [x, 22.7, 16.2]]
    s > 0 ? W.quad(q[0], q[1], q[2], q[3]) : W.quad(q[1], q[0], q[3], q[2])
    // the pocket beside the foyer: its floor, the ceiling out to the hall's foot, the end wall under the hall
    { const a = K(BASE, 'm', s), c = K(BASE, 'w', s), d: V3 = [x, c[1], 14.9], lo = (v: V3): V3 => [v[0], v[1], Z.d3 - 0.1], xi = X(21.9)
      s > 0 ? P.tri(a, c, d) : P.tri(a, d, c)
      P.quad(lo(c), lo(d), d, c); P.quad(lo(d), lo(c), c, d)
      const xo = X(25.05); G.quad([Math.min(xo, xi), 22.6, Z.d2], [Math.max(xo, xi), 22.6, Z.d2], [Math.max(xo, xi), 28.1, Z.d2], [Math.min(xo, xi), 28.1, Z.d2]) }
    if (fine) for (const y of [24.9, 26.4, 27.9]) bar(B, [x, y, Z.d2], [x, y, 15.9], 0.09, [s, 0, 0], 0.14, 0.02, false)
    if (fine) for (const z of [11.5, 13.9]) bar(B, [x, 24.6, z], [x, 28, z], 0.08, [s, 0, 0], 0.12, 0.02, false)
  }

  // ================= the small hall (Mendelssohn-Saal), above the terrace
  {
    const cx = -38.3, foot: P2[] = [[cx - 10.1, -43.4], [cx + 10.1, -43.4], [cx + 15.9, -26.1], [cx + 11.4, -13.4], [cx - 11.4, -13.4], [cx - 15.9, -26.1]]
    const head = inset(foot, foot.map(() => 0.45)), mz = (y: number) => lin(y, [[-44, 17.05], [-26.1, 17.6], [-13, 17.1]])
    const n = [4, 3, 2, 5, 2, 3]
    foot.forEach((a, i) => { const j = (i + 1) % 6, b = foot[j]; skin(at(a, Z.d3 - 0.05), at(b, Z.d3 - 0.05), at(head[i], 17), at(head[j], 17), n[i], () => Z.d3 - 0.05, (q) => mz(q[1]), fine ? 0.3 : 0.4) })
    const rimO = inset(head, head.map(() => 0.3)), rimI = inset(head, head.map(() => 0.95))
    rimO.forEach((a, i) => {
      const j = (i + 1) % 6, b = rimO[j], c = rimI[i], d = rimI[j]
      P.quad(at(a, mz(a[1])), at(b, mz(b[1])), at(d, mz(d[1])), at(c, mz(c[1])))
      P.quad(at(d, mz(d[1]) - 0.25), at(c, mz(c[1]) - 0.25), at(c, mz(c[1])), at(d, mz(d[1])))
    })
    const e = (i: number) => at(rimI[i], mz(rimI[i][1]) - 0.25)
    G.quad(e(0), e(1), e(2), e(5)); G.quad(e(5), e(2), e(3), e(4))
  }

  // ================= on the roofs
  const top = (p: Part, x0: number, x1: number, y0: number, y1: number, z1: number, z0 = Z.d3) => box(p, x0, x1, y0, y1, z0 - 0.05, z1, false)
  top(P, -13.9, 4.4, -28.4, -23.2, 16.4) // plant room behind the hall
  if (fine) top(G, -9.4, 4, -27.9, -23.7, 16.75, 16.4)
  top(G, -57.1, -52.4, -9.6, -4.4, 15.1) // stair head
  top(G, -46, -41.6, 7.4, 14.4, 14.3) // skylights over the west wing
  if (fine) {
    top(P, -45.6, -44.2, 8, 13.6, 14.6, 14.3); top(P, -43.4, -42, 8, 13.6, 14.6, 14.3)
    // coolers in two rows beside the small hall, one drum a fan
    for (const [a, b] of [[[-23.9, -10.9], [-20.2, -21.4]], [[-21.2, -27.6], [-25, -39]]] as [P2, P2][]) {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], v = [-u[1], u[0]]
      const c = (s: number, w: number, z: number): V3 => [a[0] + u[0] * s + v[0] * w, a[1] + u[1] * s + v[1] * w, z]
      const r = (z: number) => [c(0, -1, z), c(l, -1, z), c(l, 1, z), c(0, 1, z)]
      P.loft([r(Z.d3 - 0.05), r(14.9)]); P.cap(r(14.9), true)
      for (let i = 0; i < 6; i++) for (const w of [-0.5, 0.5]) { const q = c(((i + 0.5) / 6) * l, w, 0); column(B, q[0], q[1], 0.36, 14.85, 15.05, 8); const ring = Array.from({ length: 8 }, (_, k): V3 => [q[0] + 0.36 * Math.cos((k * Math.PI) / 4), q[1] + 0.36 * Math.sin((k * Math.PI) / 4), 15.05]); B.cap(ring, true) }
    }
    // flagpoles on the terraces beside the front
    for (const x of [-47.5, -41.2, -34.6, 24.2]) column(P, x, 29.8, 0.07, Z.d2, 14.4, 6)
  }

  // ---- night: the foyer behind the glowing glass is lit; warm light under the hall and on the piers
  const inside = (p: V3) => Math.abs(p[0] - CX) < 22.3 && p[1] > 24.2 && p[1] < gz(p[2]) - 0.1 && p[2] > 3.95 && p[2] < 17.2
  const lit = (p: V3, n: V3) => {
    if (inside(p)) return n[2] > 0.9 ? 0.4 : p[2] < 8 ? 0.8 : 1
    if (p[1] > 28 && Math.abs(p[0] - CX) < 25.2 && p[2] < 16.6 && Math.abs(n[2]) < 0.5) return 0.55
    if (p[1] > 22 && p[2] > 14.5 && n[2] < -0.35) return 0.5
    if (p[2] > 15 && n[1] > 0.5 && p[1] > 30) return 0.14
    if (p[2] > 15 && Math.abs(n[0]) > 0.5 && Math.abs(n[2]) < 0.4) return 0.12
    return 0
  }
  const mat = (s: Swatch, more: Partial<MaterialSpec> = {}): MaterialSpec => ({ ...s, ...more })
  return [
    { part: S, material: mat(M.sandstone, { floodlight: lit }) },
    { part: P, material: mat(M.pale, { floodlight: lit }) },
    { part: B, material: mat(M.bronze, fine ? { floodlight: (p, n) => (inside(p) ? 0.5 * lit(p, n) : 0) } : {}) },
    { part: G, material: mat(M.grey, { floodlight: (p, n) => (inside(p) ? 0.8 * lit(p, n) : 0) }) },
    { part: W, material: mat(M.window) },
    { part: L, material: mat(M.front, { opacity: 0.72, doubleSided: true }) },
    { part: N, material: mat(finish('neon-lantern', 0xefdcb8, 0.6)) },
  ]
}

if (import.meta.main) {
  mkdirSync('models', { recursive: true })
  for (const [detail, maxTris, maxBytes] of [[false, 6200, 239.5e3], [true, 38000, 1.42e6]] as [boolean, number, number][]) {
    const parts = build(detail), tris = () => parts.reduce((s, p) => s + p.part.triangles, 0)
    for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] -= ANCHOR[0]; part.pos[i + 2] += ANCHOR[1] }
    const shift = (f?: (p: V3, n: V3) => number) => f && ((p: V3, n: V3) => f([p[0] + ANCHOR[0], p[1] + ANCHOR[1], p[2]], n))
    for (const p of parts) p.material.floodlight = shift(p.material.floodlight)
    const before = tris(), added = process.env.DRAFT ? 0 : closeUp(parts, roomFor(before, maxTris, writeGlb(ID, parts).length, maxBytes))
    const glb = writeGlb(ID, parts, { license: 'CC0-1.0' })
    writeFileSync(`models/${ID}${detail ? '.detail' : ''}.glb`, glb)
    console.log(detail ? 'detail' : 'low', tris(), 'triangles,', added, 'closing,', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
