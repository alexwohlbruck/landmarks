/**
 * Paulinum (Aula und Universitätskirche St. Pauli) with the Neues Augusteum, Augustusplatz 10, Leipzig: 2007-2017, Erick van Egeraat.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/leipzig-paulinum.ts   writes models/leipzig-paulinum.glb and .detail.glb
 *   (DRAFT=1 skips the closing step, ONLY=low|detail writes one file)
 *
 * SOURCES
 *   OSM way/226096975, way/35479085 and their parts (ODbL): outlines, position, turn. DL-DE-BY-2.0 GeoSN DOM1, DGM1, LoD2 (geodaten.sachsen.de): heights, roofs, ground.
 *   de.wikipedia.org/wiki/Paulinum_(Universität_Leipzig): Erick van Egeraat, 2007-2017; roof of steel and glass, pitch 63 degrees, its ridge rising and falling, stone slats outside for shade.
 *   de.wikipedia.org/wiki/Augusteum_(Universität_Leipzig), /wiki/Schinkeltor: the Neues Augusteum by the same architect, the old portal by Karl Friedrich Schinkel in it.
 *   Photos (Wikimedia Commons):
 *   p1: "Leipzig - Augustusplatz + Neues Augusteum + Paulinum 04 ies.jpg", Frank Vincentz, CC BY-SA 3.0: the whole front in sunlight: camera solved, every width and height of the front measured in it
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Augustusplatz_%2B_Neues_Augusteum_%2B_Paulinum_04_ies.jpg
 *   p2: "Paulinum - Leipzig (DED5) - 2025-11-24 - 1.jpg", Chabe01, CC BY-SA 4.0: the front from below: tracery, rose, blue glass strips, roof edge
 *      https://commons.wikimedia.org/wiki/File:Paulinum_-_Leipzig_%28DED5%29_-_2025-11-24_-_1.jpg
 *   p3: "Leipzig - Neues Augusteum & Paulinum.jpg", Fred Romero, CC BY 2.0: the join of the two fronts, tracery
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Neues_Augusteum_%26_Paulinum.jpg
 *   p4: "Leipzig, Universität, das Paulinum.jpg", Dguendel, CC BY 4.0: from the north-east: north roof, its slit, the stone corner
 *      https://commons.wikimedia.org/wiki/File:Leipzig%2C_Universit%C3%A4t%2C_das_Paulinum.jpg
 *   p5: "Exterior of Paulinum-Leipzig University.jpg", Yair Haklai, CC BY-SA 4.0: the whole group from the east
 *      https://commons.wikimedia.org/wiki/File:Exterior_of_Paulinum-Leipzig_University.jpg
 *   p6: "Paulinum Rückseite.jpg", Andreas Wolf 01, CC0: straight west front: strips, bands, door
 *      https://commons.wikimedia.org/wiki/File:Paulinum_R%C3%BCckseite.jpg
 *   p7: "Paulinumbackside.JPG", Concord, CC BY-SA 3.0: west front
 *      https://commons.wikimedia.org/wiki/File:Paulinumbackside.JPG
 *   p8: "Exterior of Paulinum.jpg", Derbrauni, CC BY 4.0: court side: tower, louvres, Schinkeltor
 *      https://commons.wikimedia.org/wiki/File:Exterior_of_Paulinum.jpg
 *   p9: "Leipzig - Universitätsstraße - Uni + Paulinum + Neues Augusteum - Schinkeltor 01 ies.jpg", Frank Vincentz, CC BY-SA 3.0: court side: south wall, lecture hall, portal
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Universit%C3%A4tsstra%C3%9Fe_-_Uni_%2B_Paulinum_%2B_Neues_Augusteum_-_Schinkeltor_01_ies.jpg
 *   p10: "Leipzig - Universitätsstraße - Uni + Paulinum + Neues Augusteum - Schinkeltor 02 ies.jpg", Frank Vincentz, CC BY-SA 3.0: portal proportions
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Universit%C3%A4tsstra%C3%9Fe_-_Uni_%2B_Paulinum_%2B_Neues_Augusteum_-_Schinkeltor_02_ies.jpg
 *   p11: "Leipzig - Paulinum (3).jpg", Fred Romero, CC BY 2.0: south-west corner in sunlight
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Paulinum_%283%29.jpg
 *   p12: "Leipzig (Rathausturm, Neues Rathaus) 39 ies.jpg", Frank Vincentz, CC BY-SA 3.0: from above, south-west: roof screen, tower, ribbed roof
 *      https://commons.wikimedia.org/wiki/File:Leipzig_%28Rathausturm%2C_Neues_Rathaus%29_39_ies.jpg
 *   p13: "Blick vom Hauptpostamt Leipzig auf den Augustusplatz 02.jpg", Derbrauni, CC BY 4.0: from above, east
 *      https://commons.wikimedia.org/wiki/File:Blick_vom_Hauptpostamt_Leipzig_auf_den_Augustusplatz_02.jpg
 *   p14: "Leipzig - BlickVonHauptpostAufGewandhausPaulinumAbends002.jpg", Sipalius, CC BY-SA 4.0: evening: no floodlight, only lit rooms
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_BlickVonHauptpostAufGewandhausPaulinumAbends002.jpg
 *
 * ONE STRUCTURE
 *   The Neues Augusteum meets the Paulinum above ground: its front runs without a gap into the glass beside the gable, and the bell tower stands on both.
 *   So both are here. Cut at the Augusteum's own outline: the Hörsaalgebäude to the south and the bridge to the Café Felsche block to the north are other buildings.
 *
 * NUMBERS (metres over 113.8 m a.s.l.; the model's y 0 is 1.3)
 *   ridge 36.6 at the back, 54.3 at its crown, 47.6 at the front; bell tower 59.4; roof of the Augusteum 31 to 33.4; lecture hall 11.9 (DOM1, p1).
 *
 * DOUBTS
 *   No photo shows the north side behind the bridge: its strips follow the other sides. The south end next to the Hörsaalgebäude is plain.
 *   The bands and the staggered stone strips keep the rhythm and share of the photos, not each single course. The portal's reliefs are plain rosettes and leaves.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Wall, arr, at, box, grown, moulding, plate, turned, type P2 } from './leipzig-oper'
import { cullHidden } from './leipzig-thomaskirche'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'leipzig-paulinum'
const Z0 = 1.3 // y 0 of the model, in the heights used here (metres over 113.8 m a.s.l.)

// ---- the glass roof over the Paulinum, x towards the square, y north
const NY = 17.2, SY = -4.6, BX = -35.2, FX = 18.4
const RB: V3 = [BX, 4.6, 36.6], RP: V3 = [0.5, 4.8, 54.3], RF: V3 = [FX, 4.2, 47.6]
const NB: V3 = [BX, NY, 22.3], NK: V3 = [-9.5, NY, 33.8], NF: V3 = [FX, 16.8, 22.1]
const SB: V3 = [BX, SY, 26.5], SK: V3 = [-7.2, SY, 37.6], SF: V3 = [FX, SY, 28.77]
const SFOOT: V3 = [FX, -8.8, 19.8] // where the gable's southern edge ends

type Parts = Record<'lime' | 'white' | 'light' | 'dark' | 'metal' | 'win' | 'blue' | 'pale' | 'skin' | 'sand' | 'mid' | 'deep', Part>
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const x3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/** A repeatable dice. */
const dice = (seed: number) => () => { seed = (seed * 16807 + 11) % 2147483647; return seed / 2147483647 }
/** Height along a line of [s, z] points. */
const along = (l: P2[]) => (s: number) => { let i = 0; while (i + 2 < l.length && s > l[i + 1][0]) i++; const [a, b] = [l[i], l[i + 1]]; return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0]) }

/** A flat piece on a wall, given as a counter-clockwise outline in (s, z). */
const flat = (p: Part, f: Wall, c: P2[], d = 0) => { for (let i = 1; i + 1 < c.length; i++) { const [a, b, e] = [c[0], c[i], c[i + 1]]; if (Math.abs((b[0] - a[0]) * (e[1] - a[1]) - (b[1] - a[1]) * (e[0] - a[0])) > 1e-5) p.tri(f.at(a[0], a[1], d), f.at(b[0], b[1], d), f.at(e[0], e[1], d)) } }
/** The part of the strip [a, b] x [u, v] that lies under the sloping line ta-tb. */
function under(a: number, b: number, u: number, v: number, ta: number, tb: number): P2[] {
  const q: P2[] = [[a, u], [b, u], [b, v], [a, v]], top = (s: number) => ta + ((tb - ta) * (s - a)) / (b - a), out: P2[] = []
  q.forEach((c, i) => {
    const n = q[(i + 1) % 4], dc = top(c[0]) - c[1], dn = top(n[0]) - n[1]
    if (dc >= -1e-9) out.push(c)
    if (dc * dn < -1e-12) { const t = dc / (dc - dn); out.push([c[0] + (n[0] - c[0]) * t, c[1] + (n[1] - c[1]) * t]) }
  })
  return out.length > 2 ? out : []
}
/** A straight bar between two points: `w` across, `h` along `up`; closed. */
function beam(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = [0, 0, 1], ends = true) {
  const t = unit(minus(b, a)), s = unit(x3(t, up)), u = unit(x3(s, t))
  const c = (o: V3) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as P2[]).map(([i, j]) => add(add(o, s, (i * w) / 2), u, (j * h) / 2)), A = c(a), B = c(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(A[j], A[i], B[i], B[j]) }
  if (ends) { p.quad(A[0], A[1], A[2], A[3]); p.quad(B[1], B[0], B[3], B[2]) }
}
/** A three-sided bar, the cheapest closed one. */
function rod(p: Part, a: V3, b: V3, r: number, up: V3) {
  const t = unit(minus(b, a)), s = unit(x3(t, up)), u = unit(x3(s, t)), c = (o: V3): V3[] => [add(add(o, s, -r), u, -r * 0.6), add(add(o, s, r), u, -r * 0.6), add(o, u, r)], A = c(a), B = c(b)
  for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; p.quad(A[j], A[i], B[i], B[j]) }
  p.tri(A[0], A[1], A[2]); p.tri(B[1], B[0], B[2])
}
/** A ring of tracery on a wall: two slopes meeting in a crest. */
function hoop(p: Part, f: Wall, s: number, z: number, r: number, w: number, d0: number, d1: number, n: number, from = 0, to = 2 * Math.PI) {
  const q = (k: number, i: number) => { const a = from + ((to - from) * i) / n, c = Math.cos(a), e = Math.sin(a), R = r + (k - 1) * w; return { p: f.at(s + R * c, z + R * e, k === 1 ? d1 : d0), n: f.lean((k - 1) * 1.1 * c, (k - 1) * 1.1 * e) } }
  for (let i = 0; i < n; i++) for (const k of [0, 1]) {
    const A = q(k, i), B = q(k + 1, i), C = q(k + 1, i + 1), D = q(k, i + 1)
    p.tri(A.p, B.p, C.p, undefined, undefined, undefined, [A.n, B.n, C.n]); p.tri(A.p, C.p, D.p, undefined, undefined, undefined, [A.n, C.n, D.n])
  }
}
/** A bar of tracery along a line of points on a wall, with the same crest. */
function rib(p: Part, f: Wall, l: P2[], w: number, d0: number, d1: number) {
  const N = l.map((_, i): P2 => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], h = Math.hypot(x, y); return [y / h, -x / h] })
  const q = (k: number, i: number) => ({ p: f.at(l[i][0] + (k - 1) * w * N[i][0], l[i][1] + (k - 1) * w * N[i][1], k === 1 ? d1 : d0), n: f.lean((k - 1) * 1.1 * N[i][0], (k - 1) * 1.1 * N[i][1]) })
  for (let i = 0; i + 1 < l.length; i++) for (const k of [0, 1]) {
    const A = q(k, i), B = q(k + 1, i), C = q(k + 1, i + 1), D = q(k, i + 1)
    p.tri(A.p, B.p, C.p, undefined, undefined, undefined, [A.n, B.n, C.n]); p.tri(A.p, C.p, D.p, undefined, undefined, undefined, [A.n, C.n, D.n])
  }
}
/** `n` steps along a curve from `a` over `m` to `b`. */
const bow = (a: P2, m: P2, b: P2, n: number): P2[] => arr(n + 1, (i): P2 => { const t = i / n, c = (k: 0 | 1) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * (2 * m[k] - (a[k] + b[k]) / 2) + t * t * b[k]; return [c(0), c(1)] })
/** The underside of a pointed arch at a distance from its axis: straight up to `zs`, then an arc to the point `za`. */
const ogiveZ = (h: number, zs: number, za: number) => { const e = za - zs, R = (h * h + e * e) / (2 * h); return (s: number) => zs + Math.sqrt(Math.max(0, R * R - (Math.min(h, Math.abs(s)) + R - h) ** 2)) }

function build(hi: boolean): Parts {
  const g: Parts = { lime: new Part(), white: new Part(), light: new Part(), dark: new Part(), metal: new Part(), win: new Part(), blue: new Part(), pale: new Part(), skin: new Part(), sand: new Part(), mid: new Part(), deep: new Part() }
  // six materials: the tones that lie close together share one
  g.blue = g.win; g.skin = g.win; g.pale = g.win; g.light = g.lime; g.mid = g.dark; g.deep = g.metal
  const louvre = g.metal

  // ================= the banded walls of the Paulinum
  /** Level bands of pale and dark stone under a sloping top, cut by upright strips of glass [s0, s1, foot]. */
  const banded = (f: Wall, top: P2[], strips: [number, number, number][], plain: number, seed: number, door?: [number, number, number]) => {
    const T = along(top), rnd = dice(seed), zm = Math.max(...top.map((q) => q[1])), bands: [number, number, Part][] = [[Z0, plain, g.dark]]
    for (let z = plain, k = 0; z < zm; k++) { // thin and thick courses by turns, paler towards the top
      const h = hi ? (k % 2 ? 0.12 + 0.2 * rnd() ** 2 + 0.006 * (z - plain) : 0.34 + Math.max(0.3, 0.95 - 0.025 * (z - plain)) * rnd()) : k % 2 ? 0.8 : 2.7
      bands.push([z, Math.min(zm, z + h), k % 2 ? g.light : g.dark]); z += h
    }
    const cut = [...new Set([0, f.w, ...top.map((q) => q[0]), ...strips.flatMap((q) => [q[0], q[1]]), ...(door ? [door[0], door[1]] : [])])].filter((s) => s >= 0 && s <= f.w).sort((a, b) => a - b)
    for (let i = 0; i + 1 < cut.length; i++) {
      const a = cut[i], b = cut[i + 1], m = (a + b) / 2; if (b - a < 1e-6) continue
      const st = strips.find((q) => q[0] < m && q[1] > m), end = st ? st[2] : 1e9, foot = door && door[0] < m && door[1] > m ? door[2] : 0
      for (const [u, v, p] of bands) { const U = Math.max(u, foot), V = Math.min(v, end); if (V - U > 1e-3) flat(p, f, under(a, b, U, V, T(a), T(b))) }
      if (!st) continue
      const d = -0.22
      flat(g.win, f, under(a, b, end, 1e3, T(a), T(b)), d)
      const e = (s: number, l: boolean) => { const q = [f.at(s, end, d), f.at(s, end, 0), f.at(s, T(s), 0), f.at(s, T(s), d)]; l ? g.metal.quad(q[1], q[0], q[3], q[2]) : g.metal.quad(q[0], q[1], q[2], q[3]) }
      e(a, true); e(b, false); g.metal.quad(f.at(a, end, 0), f.at(b, end, 0), f.at(b, end, d), f.at(a, end, d))
      if (hi) for (let z = end + 2 + rnd(); z < Math.min(T(a), T(b)) - 0.4; z += 1.5 + 2.4 * rnd()) f.ridge(g.metal, a, b, z - 0.07, z + 0.07, d, -0.08)
    }
    if (door) { // the portal: a deep opening with a glazed screen
      const [a, b, h] = door, d = -1
      f.rect(g.win, a, b, Z0, h, d); g.dark.quad(f.at(a, Z0, 0), f.at(a, Z0, d), f.at(a, h, d), f.at(a, h, 0)); g.dark.quad(f.at(b, Z0, d), f.at(b, Z0, 0), f.at(b, h, 0), f.at(b, h, d)); g.light.quad(f.at(a, h, d), f.at(b, h, d), f.at(b, h, 0), f.at(a, h, 0))
      if (hi) for (const t of [0.32, 0.5, 0.68]) f.ridge(g.metal, a + (b - a) * t - 0.08, a + (b - a) * t + 0.08, Z0, h, d, d + 0.14)
    }
  }
  const W = new Wall([BX, NY], [BX, SY]), nz = (y: number) => NY - y
  banded(W, [[0, NB[2]], [nz(RB[1]), RB[2]], [W.w, SB[2]]], [[nz(16.3), nz(15.5), 10.3], [nz(11.6), nz(11), 11.8], [nz(8.15), nz(7.25), 14.2], [nz(4.45), nz(3.85), 19.6], [nz(3.4), nz(1.7), 20.5], [nz(0.6), nz(-0.6), 9.3], [nz(-2.75), nz(-3.45), 20.4]], 10, 5, [nz(9.4), nz(3.4), 6.9])
  const S = new Wall([BX, SY], [FX, SY]), sx = (x: number) => x - BX
  banded(S, [[0, SB[2]], [sx(SK[0]), SK[2]], [S.w, SF[2]]], ([[-29.4, -28.3, 15.5], [-26, -24.2, 10.6], [-23.4, -22.5, 16.5], [-20.6, -18.7, 9.8], [-18.1, -17.3, 21.5], [-15.2, -13.4, 9.8], [-12.4, -11.7, 21], [-9.9, -8, 10.2], [-6, -5.2, 24.5], [-4.5, -2.6, 12]] as [number, number, number][]).map(([a, b, z]) => [sx(a), sx(b), z]), 10, 9)
  // north: banded at the back; towards the square the pale stone of the front turns the corner
  const N = new Wall([2, NY], [BX, NY]), sn = (x: number) => 2 - x, nk = NK[2] + ((NF[2] - NK[2]) * (2 - NK[0])) / (FX - NK[0])
  banded(N, [[0, nk], [sn(NK[0]), NK[2]], [N.w, NB[2]]], ([[-7.4, -8.2, 14], [-12.6, -14.2, 11], [-17.2, -18, 19], [-21.4, -23, 11], [-27.4, -28.4, 12]] as [number, number, number][]).map(([a, b, z]) => [sn(a), sn(b), z]), 10, 13)
  { const f = new Wall([FX, NF[1]], [2, NY]), n = hi ? 9 : 1, r = dice(3); arr(n, (i) => { const a = (f.w * i) / n, b = (f.w * (i + 1)) / n, t = (s: number) => NF[2] + ((nk - NF[2]) * s) / f.w; const j = hi ? 6 + 8 * r() : 8
    flat(i % 3 === 1 ? g.light : g.lime, f, [[a, Z0], [b, Z0], [b, j], [a, j]]); flat(i % 3 === 2 ? g.light : g.lime, f, [[a, j], [b, j], [b, t(b)], [a, t(a)]]) }) }

  // ================= the glass skin of the roof and its screen of level stone blades
  const sheets: [V3, V3, V3][] = [[NB, NK, RP], [NB, RP, RB], [NK, NF, RF], [NK, RF, RP], [SB, RB, RP], [SB, RP, SK], [SK, RP, RF], [SK, RF, SF]]
  for (const t of sheets) {
    let [a, b, c] = t, n = unit(x3(minus(b, a), minus(c, a))); if (n[2] < 0) { [b, c] = [c, b]; n = [-n[0], -n[1], -n[2]] }
    g.skin.tri(a, b, c)
    const off = hi ? 1.05 : 0.9, q = [a, b, c].map((v) => add(v, n, off)), zs = q.map((v) => v[2]), lo = Math.min(...zs), top = Math.max(...zs)
    const slot = (u: V3, v: V3): [V3, V3][] => { // nothing crosses the open slit near the ridge's crown
      const [l, r] = u[0] < v[0] ? [u, v] : [v, u], A = 4.2, B = 6.2, w = r[0] - l[0]
      if (w < 1e-6) return l[0] > A && l[0] < B ? [] : [[l, r]]
      const cutAt = (x: number) => mix(l, r, (x - l[0]) / w), out: [V3, V3][] = []
      if (l[0] < A) out.push([l, r[0] > A ? cutAt(A) : r]); if (r[0] > B) out.push([l[0] < B ? cutAt(B) : l, r]); return out
    }
    const o = unit([n[0], n[1], 0]), pitch = hi ? 1.55 : 3.6
    for (let k = Math.ceil((lo + 0.3) / pitch); k * pitch < top - 0.3; k++) {
      const z = k * pitch, e: V3[] = []
      q.forEach((u, i) => { const v = q[(i + 1) % 3]; if ((u[2] - z) * (v[2] - z) < 0) e.push(mix(u, v, (z - u[2]) / (v[2] - u[2]))) })
      if (e.length < 2 || Math.hypot(...minus(e[0], e[1])) < 0.7) continue
      for (const [u, v] of slot(e[0], e[1])) {
        if (Math.hypot(...minus(u, v)) < 0.5) continue
        const s = (x: V3): V3[] => [add([x[0], x[1], x[2] - 0.12], o, -0.45), add([x[0], x[1], x[2] + 0.1], o, 0.5), add([x[0], x[1], x[2] + 0.17], o, -0.2)], A = s(u), B = s(v), p = z > 45.5 && hi ? g.skin : g.metal
        const flip = x3(minus(v, u), o)[2] > 0
        for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; flip ? p.quad(A[i], A[j], B[j], B[i]) : p.quad(A[j], A[i], B[i], B[j]) }
        flip ? (p.tri(A[0], A[2], A[1]), p.tri(B[0], B[1], B[2])) : (p.tri(A[0], A[1], A[2]), p.tri(B[0], B[2], B[1]))
      }
    }
    // the steel that carries them, straight up the slope, on feet
    const level = unit([-n[1], n[0], 0]), h = q.map((v) => v[0] * level[0] + v[1] * level[1]), l0 = Math.min(...h), l1 = Math.max(...h), step = hi ? 2.3 : 9
    for (let k = Math.ceil((l0 + 0.5) / step); k * step < l1 - 0.4; k++) {
      const e: V3[] = []; q.forEach((u, i) => { const j = (i + 1) % 3, v = q[j], a0 = h[i] - k * step, b0 = h[j] - k * step; if (a0 * b0 < 0) e.push(mix(u, v, a0 / (a0 - b0))) })
      if (e.length < 2 || Math.hypot(...minus(e[0], e[1])) < 1) continue
      const m = mix(e[0], e[1], 0.5); if (m[0] > 3.9 && m[0] < 6.5) continue
      const [u, v] = e.map((w) => add(w, n, -0.2)); rod(g.light, u, v, hi ? 0.1 : 0.16, n)
      for (const t of hi ? [0.04, 0.5, 0.96] : [0.5]) { const w = mix(u, v, t); rod(g.light, add(w, n, 0.05), add(w, n, -off + 0.12), 0.08, level) }
    }
  }
  if (hi) for (const [a, b] of [[RB, RP], [RP, RF]] as [V3, V3][]) { // the frame along the ridge
    const L = Math.hypot(...minus(b, a)), n = Math.round(L / 2.4), up = (t: number, h: number): V3 => { const q = mix(a, b, t); return [q[0], q[1], q[2] + h] }
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; if (up(t, 0)[0] > 3.9 && up(t, 0)[0] < 6.5) continue; rod(g.light, up(t, -0.2), up(t, 1.75), 0.08, [1, 0, 0]) }
    for (const [u, v] of a === RB ? [[0.01, 1]] : [[0, 0.2], [0.33, 0.99]]) rod(g.light, up(u, 1.7), up(v, 1.7), 0.09, [0, 0, 1])
  }
  // the dark edge round the roof
  const rim = (a: V3, b: V3, o: V3) => beam(g.metal, add(a, o), add(b, o), 0.4, 0.5)
  rim(NB, RB, [0, 0, 0]); rim(RB, SB, [0, 0, 0]); rim(SB, SK, [0, 0, 0]); rim(SK, [2, SY, along([[SK[0], SK[2]], [FX, SF[2]]])(2)], [0, 0, 0]); rim(NB, NK, [0, 0, 0]); rim(NK, NF, [0, 0, 0])

  // ================= the front to the square, seen as s = y + 10 along it
  const F = new Wall([FX, -10], [FX, 20]), sy = (y: number) => y + 10, X = 0.95 // the stone slab stands X out of the glass
  const gN = (y: number) => RF[2] + ((NF[2] - RF[2]) * (y - RF[1])) / (NF[1] - RF[1]), gS = (y: number) => RF[2] + ((SFOOT[2] - RF[2]) * (y - RF[1])) / (SFOOT[1] - RF[1]), gable = (y: number) => (y < RF[1] ? gS(y) : gN(y))
  const L0 = -4.59, L1 = 13.82, SA: P2 = [4.39, 39.2], SH = 22.3, slab = (y: number) => (y < SA[0] ? SH + ((SA[1] - SH) * (y - L0)) / (SA[0] - L0) : SH + ((SA[1] - SH) * (L1 - y)) / (L1 - SA[0]))
  // the glass: a strip beside the slab down to the ground, then up round it to the roof's point
  flat(g.win, F, [[sy(-7.6), Z0], [sy(L0) + 0.01, Z0], [sy(L0) + 0.01, gable(L0)], [sy(-7.6), gable(-7.6)]])
  flat(g.win, F, [[sy(L0), SH - 0.4], [sy(SA[0]), SA[1] - 0.4], [sy(RF[1]), RF[2]], [sy(L0), gable(L0)]]); flat(g.win, F, [[sy(SA[0]), SA[1] - 0.4], [sy(L1), SH - 0.4], [sy(L1), gable(L1)], [sy(RF[1]), RF[2]]])
  g.metal.quad(F.at(sy(-7.6), Z0, -0.6), F.at(sy(-7.6), Z0, 0), F.at(sy(-7.6), gable(-7.6), 0), F.at(sy(-7.6), gable(-7.6), -0.6))
  // north of the slab a narrow bay of the same stone, a joint of blue glass between
  flat(g.lime, F, [[sy(L1 + 0.28), Z0], [sy(NF[1]), Z0], [sy(NF[1]), NF[2]], [sy(L1 + 0.28), gable(L1 + 0.28)]]); flat(g.blue, F, [[sy(L1), Z0], [sy(L1 + 0.28), Z0], [sy(L1 + 0.28), gable(L1 + 0.28)], [sy(L1), gable(L1)]])
  { // edges: a dark cap on the roof's line, a band of pale glass inside it
    beam(g.metal, F.at(sy(RF[1]), RF[2] + 0.1, 0.05), F.at(sy(NF[1]), NF[2] + 0.1, 0.05), 0.75, 0.62); { const y = -3.5, t = gable(y); beam(g.metal, F.at(sy(RF[1]), RF[2] + 0.1, 0.05), F.at(sy(y), t + 0.1, 0.05), 0.75, 0.62); beam(g.metal, F.at(sy(y), t, 0.03), F.at(sy(SFOOT[1]), SFOOT[2], 0.03), 0.14, 0.14) } // the dark edge ends at the Augusteum's roof (p1, p2); a thin line runs on along the glass
    for (const [y0, y1] of [[RF[1] - 0.95, SFOOT[1] + 2], [RF[1] + 0.95, L1 - 0.15]]) { // [y at the top, y at the foot]
      const m = Math.sign(y1 - y0), c = (y: number, w: number): P2 => [sy(y), gable(y) - w], q: P2[] = [c(y0, 0.2), c(y1, 0.2), c(y1, 1.75), c(y0, 1.75)]
      flat(g.light, F, m < 0 ? [q[1], q[2], q[3], q[0]] : [q[0], q[3], q[2], q[1]], 0.1)
      const lo = [q[3], q[2]].map((v) => [F.at(v[0], v[1], 0), F.at(v[0], v[1], 0.1)]); m < 0 ? g.light.quad(lo[1][0], lo[0][0], lo[0][1], lo[1][1]) : g.light.quad(lo[0][0], lo[1][0], lo[1][1], lo[0][1])
    }
  }
  const floors = [24.5, 28.7, 32.7, 36.6, 40.4, 44.2]
  for (const z of floors) { // floor lines, from the edge to the slab
    const yS = RF[1] - ((RF[2] - z) * (RF[1] - SFOOT[1])) / (RF[2] - SFOOT[2]) + 0.9, yN = RF[1] + ((RF[2] - z) * (NF[1] - RF[1])) / (RF[2] - NF[2]) - 0.9
    const cS = z > SA[1] ? null : SA[0] - ((SA[1] - z) * (SA[0] - L0)) / (SA[1] - SH), cN = z > SA[1] ? null : SA[0] + ((SA[1] - z) * (L1 - SA[0])) / (SA[1] - SH)
    for (const [a, b] of cS === null ? [[yS, yN]] : [[yS, cS], [cN!, Math.min(yN, L1)]]) if (b - a > 0.4) F.ridge(g.metal, sy(a), sy(b), z - 0.09, z + 0.09, 0, 0.12)
  }
  for (let z = hi ? 6 : 1e9; z < 23; z += 3.9) F.ridge(g.metal, sy(-7.6), sy(L0), z - 0.09, z + 0.09, 0, 0.12)
  if (hi) {
    for (const y of [-6.7, -6.2, -5.4]) F.ridge(g.light, sy(y) - 0.05, sy(y) + 0.05, Z0, gable(y) - 1.6, 0, 0.12)
    for (const [y, w] of [[-3.8, 0.5], [-1.95, 0.6], [-0.1, 0.34], [1.95, 0.5], [3.95, 0.4], [5.4, 0.5], [7.75, 0.5], [11, 0.5], [12.75, 0.5]]) { // printed panes, darker posts between
      const lo = (s: number) => slab(s) - 0.2, hiZ = (s: number) => gable(s) - 1.77, a = y - w / 2, b = y + w / 2; if (hiZ(y) - lo(y) < 1) continue
      const A: P2[] = [[sy(a), lo(a)], [sy(b), lo(b)], [sy(b), hiZ(b)], [sy(a), hiZ(a)]]; flat(g.blue, F, A, 0.07)
      g.metal.quad(F.at(A[0][0], A[0][1], 0), F.at(A[0][0], A[0][1], 0.07), F.at(A[3][0], A[3][1], 0.07), F.at(A[3][0], A[3][1], 0)); g.metal.quad(F.at(A[1][0], A[1][1], 0.07), F.at(A[1][0], A[1][1], 0), F.at(A[2][0], A[2][1], 0), F.at(A[2][0], A[2][1], 0.07))
    }
    for (const y of [-2.8, -1.1, 0.9, 2.9, 6.6, 8.7, 9.9, 11.9]) if (gable(y) - 1.7 - slab(y) > 1) F.ridge(g.metal, sy(y) - 0.06, sy(y) + 0.06, slab(y) - 0.2, gable(y) - 1.7, 0, 0.11)
  }

  // ---- the slab of pale limestone: strips of blue glass, the rose, the white arch
  const G = new Wall([FX + X, L0], [FX + X, L1]), gs = (y: number) => y - L0, AY = 5.9, RY = 4.85, RZ = 28.4
  const arch = { h: 4.28, zs: 12, za: 23.8 }, win = { h: 2.95, zs: 12.4, za: 19.8 }, pane = { h: 2.36, zs: 12.6, za: 18.8 }, SILL = 8, ro = 2.42, ri = 1.86
  const blueS: [number, number, number][] = [[-0.04, 0.45, 2], [1.34, 2.12, 21], [2.72, 3.1, 2], [3.43, 4.2, 2], [7.69, 8.75, 2], [9.17, 9.78, 2], [10.87, 11.26, 15.8]]
  // both arches as fixed polylines, so that the pieces on either side of a line share it
  const na = hi ? 12 : 5, nw = hi ? 9 : 4, nr = hi ? 10 : 4
  const poly = (o: typeof arch, n: number) => { const z = ogiveZ(o.h, o.zs, o.za); return along(arr(2 * n + 1, (i): P2 => { const v = o.h * Math.sin(((i / n - 1) * Math.PI) / 2); return [v, z(v)] })) }
  const aZ = poly(arch, na)
  {
    const cuts = [L0, L1, SA[0], ...(hi ? blueS : blueS.filter((_, i) => i !== 2)).flatMap(([a, b]) => [a, b]), ...arr(2 * na + 1, (i) => AY + arch.h * Math.sin(((i / na - 1) * Math.PI) / 2)), ...arr(2 * nr + 1, (i) => RY - ro * Math.cos((i / nr) * Math.PI / 2))].map((v) => Math.round(v * 1e5) / 1e5)
    const c = [...new Set(cuts)].sort((a, b) => a - b).filter((v, i, l) => i === 0 || v - l[i - 1] > 0.004)
    for (let i = 0; i + 1 < c.length; i++) {
      const a = c[i], b = c[i + 1], m = (a + b) / 2, st = (hi ? blueS : blueS.filter((_, k) => k !== 2)).find((q) => q[0] < m && q[1] > m)
      const cir = (y: number) => Math.sqrt(Math.max(0, ro * ro - (y - RY) ** 2))
      const spans: [P2, P2][] = [] // [z at a, z at b] from .. to
      let from: P2 = Math.abs(m - AY) < arch.h ? [aZ(a - AY), aZ(b - AY)] : [Z0, Z0]
      if (Math.abs(m - RY) < ro) { spans.push([from, [RZ - cir(a), RZ - cir(b)]]); from = [RZ + cir(a), RZ + cir(b)] }
      spans.push([from, [slab(a), slab(b)]])
      for (const [u, v] of spans) {
        const put = (p: Part, l: P2, h: P2) => flat(p, G, [[gs(a), l[0]], [gs(b), l[1]], [gs(b), h[1]], [gs(a), h[0]]])
        if (!st) put(g.lime, u, v)
        else if (st[2] > Math.max(...u) && st[2] < Math.min(...v)) { put(g.lime, u, [st[2], st[2]]); put(g.blue, [st[2], st[2]], v) } else put(st[2] >= Math.min(...v) ? g.lime : g.blue, u, v)
      }
    }
    if (hi) { const r = dice(21); for (const [a, b, z0] of blueS) for (let z = Math.max(z0, 5) + 1.2; z < Math.min(slab(a), slab(b)) - 0.5; z += 1.9 + 1.6 * r()) { // joints of the blue panes, clear of the arch and the rose
      const m = (a + b) / 2, d = Math.max(Math.abs(a - AY), Math.abs(b - AY)); if (Math.abs(m - AY) < arch.h + 0.2 && z < aZ(Math.min(Math.abs(a - AY), Math.abs(b - AY))) + 0.25 && d > 0) continue
      if (Math.hypot(Math.max(a - RY, RY - b, 0), z - RZ) < ro + 0.2) continue
      G.ridge(g.metal, gs(a), gs(b), z - 0.06, z + 0.06, 0, 0.08) } }
    for (const [a, b] of [[[L0, SH], SA], [[L1, SH], SA]] as [P2, P2][]) beam(g.light, G.at(gs(a[0]), a[1], 0), G.at(gs(b[0]), b[1], 0.02), 0.24, 0.3, [0, 0, 1])
    // its edges back to the glass
    for (const [u, v] of [[[L0, Z0], [L1, Z0]], [[L1, Z0], [L1, SH]], [[L1, SH], SA], [SA, [L0, SH]], [[L0, SH], [L0, Z0]]].slice(1) as [P2, P2][]) g.light.quad(G.at(gs(u[0]), u[1], 0), G.at(gs(u[0]), u[1], -X), G.at(gs(v[0]), v[1], -X), G.at(gs(v[0]), v[1], 0))
  }
  { // the white field with its window
    const D = 0.16, n = na, m = nw, wz = poly(win, nw)
    const cs = [...arr(2 * m + 1, (i) => win.h * Math.sin(((i / m - 1) * Math.PI) / 2)), ...arr(2 * n + 1, (i) => arch.h * Math.sin(((i / n - 1) * Math.PI) / 2))].sort((a, b) => a - b).filter((v, i, l) => i === 0 || v - l[i - 1] > 0.004), P = (s: number) => gs(AY + s)
    for (let i = 0; i + 1 < cs.length; i++) {
      const a = cs[i], b = cs[i + 1], c = (a + b) / 2, q = (l: P2, h: P2) => flat(g.white, G, [[P(a), l[0]], [P(b), l[1]], [P(b), h[1]], [P(a), h[0]]], D)
      if (Math.abs(c) < win.h) { q([Z0, Z0], [SILL, SILL]); q([wz(a), wz(b)], [aZ(a), aZ(b)]) } else q([Z0, Z0], [aZ(a), aZ(b)])
      const A = [G.at(P(a), aZ(a), D), G.at(P(b), aZ(b), D), G.at(P(b), aZ(b), 0), G.at(P(a), aZ(a), 0)]; g.white.quad(A[0], A[1], A[2], A[3])
    }
    g.white.quad(G.at(P(-arch.h), Z0, 0), G.at(P(-arch.h), Z0, D), G.at(P(-arch.h), arch.zs, D), G.at(P(-arch.h), arch.zs, 0)); g.white.quad(G.at(P(arch.h), Z0, D), G.at(P(arch.h), Z0, 0), G.at(P(arch.h), arch.zs, 0), G.at(P(arch.h), arch.zs, D))
    // the splay of the opening, and the glass at its back
    const depth = -0.6, half = (o: typeof win, k: number): P2 => { const w = o.h * Math.cos(((k / m) * Math.PI) / 2); return [w, ogiveZ(o.h, o.zs, o.za)(w)] }
    const line = (o: typeof win, foot: number): P2[] => [[-o.h, foot], ...arr(m + 1, (k): P2 => { const [w, z] = half(o, k); return [-w, z] }), ...arr(m, (k): P2 => { const [w, z] = half(o, m - 1 - k); return [w, z] }), [o.h, foot]]
    const O = line(win, SILL), I = line(pane, SILL + 0.75)
    O.forEach((_, i) => { const j = (i + 1) % O.length, a = O[i], b = O[j], c = I[j], d = I[i]; (i === O.length - 1 ? g.white : g.lime).quad(G.at(P(b[0]), b[1], D), G.at(P(a[0]), a[1], D), G.at(P(d[0]), d[1], depth), G.at(P(c[0]), c[1], depth)) })
    const half2 = I.length / 2; for (let k = 0; k + 1 < half2; k++) flat(g.pale, G, [[P(I[k][0]), I[k][1]], [P(-I[k][0]), I[k][1]], [P(-I[k + 1][0]), I[k + 1][1]], [P(I[k + 1][0]), I[k + 1][1]]], depth)
    // tracery (p2): seven lights in groups of two, three and two; the two main mullions bend in to the frame and hold three circles
    const w = (2 * pane.h) / 7, z0 = SILL + 0.7, d1 = depth + 0.3, W1 = w * 1.5, on = (l: P2[], m = 1) => l.map(([s, z]): P2 => [P(m * s), z]), bar = (l: P2[], m: number, t = 0.08, d = d1) => rib(g.white, G, on(l, m), t, depth, d)
    const frameAt = (z: number) => { const e = pane.za - pane.zs, R = (pane.h ** 2 + e * e) / (2 * pane.h); return Math.sqrt(R * R - Math.max(0, z - pane.zs) ** 2) - R + pane.h }
    for (const m of [-1, 1]) {
      bar([[W1, z0], ...bow([W1, 15.6], [0.95, 16.8], [frameAt(17.9), 17.9], hi ? 6 : 2)], m, hi ? 0.1 : 0.13)
      if (!hi) { bar([[W1, 13.6], [1.68, 14.8], [frameAt(13.6), 13.6]], m, 0.11); continue }
      bar([[pane.h - 0.03, z0], ...arr(9, (i): P2 => { const z = 12.6 + (6.1 * i) / 8; return [Math.max(0, frameAt(z) - 0.03), z] })], m, 0.06) // along the frame
      bar([[w / 2, z0], [w / 2, 15.35]], m); bar([[w * 2.5, z0], [w * 2.5, 13.45]], m)
      const F = frameAt(13.5) // the outer pair: two round heads, two circles, a pointed arch round them
      bar(bow([W1, 13.4], [W1 + w / 2, 13.76], [w * 2.5, 13.4], 6), m, 0.06); bar(bow([w * 2.5, 13.4], [(w * 2.5 + F) / 2, 13.76], [F, 13.4], 6), m, 0.06)
      bar([...bow([W1, 13.5], [1.2, 14.25], [1.68, 14.85], 5), ...bow([1.68, 14.85], [2.12, 14.25], [F, 13.5], 5).slice(1)], m)
      for (const s of [1.48, 1.86]) hoop(g.white, G, P(m * s), 14.08, 0.17, 0.045, depth, depth + 0.22, 8)
      // three curved daggers between it and the frame
      bar(bow([W1, 14.9], [1.62, 15.28], [frameAt(15), 15], 6), m, 0.06); bar(bow([W1, 15.3], [1.5, 15.95], [frameAt(16.95), 16.95], 6), m, 0.06); bar(bow([1.42, 15.35], [1.5, 15.9], [frameAt(16.2), 16.2], 5), m, 0.06)
      // the inner lights: pointed heads, stepped up to the middle one, with a circle over the outer two
      bar([...bow([w / 2, 14.8], [w / 2 + 0.07, 15.15], [w, 15.42], 4), ...bow([w, 15.42], [W1 - 0.07, 15.15], [W1, 14.8], 4).slice(1)], m, 0.065)
      bar(bow([w / 2, 15.35], [w / 2 - 0.07, 15.7], [0, 16], 4), m, 0.065)
      hoop(g.white, G, P(m * 0.65), 15.82, 0.31, 0.06, depth, d1, 11); hoop(g.white, G, P(m * 0.45), 16.86, 0.41, 0.07, depth, d1, 12)
    }
    if (hi) { bar(bow([-1.01, 16.42], [0, 16.27], [1.01, 16.42], 6), 1, 0.06); hoop(g.white, G, P(0), 17.72, 0.42, 0.07, depth, d1, 12); for (const z of [10.3, 11.6, 12.9]) G.ridge(g.metal, P(-pane.h), P(pane.h), z - 0.05, z + 0.05, depth, depth + 0.1) }
    else for (const [s, z, q] of [[-0.46, 16.5, 0.4], [0.46, 16.5, 0.4], [0, 17.5, 0.42]]) hoop(g.white, G, P(s), z, q, 0.1, depth, d1, 6)
  }
  { // the rose
    const D = 0.16, back = -0.4, n = hi ? 28 : 10, c = gs(RY), q = (r: number, i: number, d: number) => { const a = (i / n) * 2 * Math.PI; return G.at(c + r * Math.cos(a), RZ + r * Math.sin(a), d) }
    const inn = (i: number, s: number): V3 => { const a = (i / n) * 2 * Math.PI; return [0, s * Math.cos(a), s * Math.sin(a)] }
    // the ring's outer edge follows the hole cut in the slab, a little wider
    const R = ro + (hi ? 0.03 : 0.2)
    for (let i = 0; i < n; i++) {
      g.white.quad(q(ri, i, D), q(R, i, D), q(R, i + 1, D), q(ri, i + 1, D))
      const s = (r: number, d0: number, d1: number, o: number) => { const A = q(r, i, d0), B = q(r, i + 1, d0), C = q(r, i + 1, d1), E = q(r, i, d1), N = [inn(i, o), inn(i + 1, o)]; g.white.tri(A, B, C, undefined, undefined, undefined, [N[0], N[1], N[1]]); g.white.tri(A, C, E, undefined, undefined, undefined, [N[0], N[1], N[0]]) }
      s(R, -0.02, D, 1); s(ri, back, D, -1)
      g.pale.tri(G.at(c, RZ, back), q(ri, i, back), q(ri, i + 1, back))
    }
    // four round lobes, a slim petal between each two, five small rings in the middle
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2, on = (t: number, u: number, v: number): P2 => [c + u * Math.cos(t) - v * Math.sin(t), RZ + u * Math.sin(t) + v * Math.cos(t)], L = on(a, 1.17, 0)
      hoop(g.white, G, L[0], L[1], 0.61, hi ? 0.06 : 0.11, back, back + 0.24, hi ? 16 : 7)
      if (!hi) continue
      for (const v of [-0.24, 0.24]) { const q = on(a, 1.42, v); hoop(g.white, G, q[0], q[1], 0.2, 0.03, back, back + 0.12, 8) }
      const t = a + Math.PI / 4, side: P2[] = [[0.56, 0.08], [0.8, 0.17], [1.1, 0.26], [1.38, 0.3], [1.62, 0.2], [1.72, 0]]
      rib(g.white, G, [...side.map(([u, v]) => on(t, u, -v)), ...side.slice(0, -1).reverse().map(([u, v]) => on(t, u, v))], 0.05, back, back + 0.2)
      const e = on(a, 0.34, 0); hoop(g.white, G, e[0], e[1], 0.19, 0.045, back, back + 0.24, 9)
    }
    hoop(g.white, G, c, RZ, hi ? 0.16 : 0.4, hi ? 0.045 : 0.11, back, back + 0.26, hi ? 9 : 6)
    if (hi) hoop(g.white, G, c, RZ, ri - 0.05, 0.05, back, back + 0.2, n)
  }

  // ================= the leaning bell tower on the join
  {
    const b: P2[] = [[0.6, -11], [9.2, -11], [9.2, -3.6], [0.6, -3.6]], zb = 33, t: V3[] = [[0.6, -6.55, 59.4], [5.3, -6.75, 55.8], [5.3, -6.15, 55.8], [0.6, -5.95, 59.4]], p = g.light
    box(p, 0.6, 9.2, -11, -3.6, Z0, zb, false)
    const B = b.map((q) => at(q, zb))
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(B[i], B[j], t[j], t[i]) }
    p.quad(t[0], t[1], t[2], t[3])
    // upright seams of the metal sheets, louvres and slits
    const seam = (a: V3, c: V3, o: V3, w = 0.07) => rod(g.dark, add(a, o, 0.0), add(c, o, 0.0), w, o)
    if (hi) {
      const sN = unit(x3(minus(B[1], B[0]), minus(t[0], B[0]))), eN = unit(x3(minus(B[2], B[1]), minus(t[1], B[1])))
      for (let i = 1; i < 9; i++) seam(mix(B[0], B[1], i / 9), mix(t[0], t[1], i / 9), sN)
      for (let i = 1; i < 6; i++) seam(mix(B[1], B[2], i / 6), mix(t[1], t[2], i / 6), eN)
      for (let i = 1; i < 6; i++) { const y = -11 + (7.4 * i) / 6, k = (y + 11) / 7.4, h = mix(mix(B[0], B[3], k), mix(t[0], t[3], k), 0.86); seam([0.6, y, 16.6], [0.6, y, zb], [-1, 0, 0]); seam([0.6, y, zb], [0.6, h[1], h[2]], [-1, 0, 0]) }
      for (const [k, u, v, m] of [[0.32, 0.02, 0.34, 0], [0.55, 0.02, 0.6, 0], [0.55, 0.64, 0.74, 1]]) { // on the side to the square
        const q = (x: number, y: number) => add(mix(mix(B[1], B[2], x), mix(t[1], t[2], x), y), eN, 0.09), w = 0.045, A = [q(k - w, u), q(k + w, u), q(k + w, v), q(k - w, v)], bk = A.map((c) => add(c, eN, -0.12)), f = m ? g.metal : g.win
        f.quad(A[0], A[1], A[2], A[3]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; g.metal.quad(A[j], A[i], bk[i], bk[j]) }
      }
      const f = new Wall([0.6, -3.6], [0.6, -11]); f.block(g.metal, 2.6, 3.3, 44.2, 47, 0, 0.1); for (const [s, z] of [[4.4, 38.4], [3, 35.6]]) f.block(g.metal, s, s + 0.45, z, z + 1, 0, 0.1)
      f.block(g.win, 6.1, 6.6, 18.2, 25, 0, 0.09)
    }
    box(p, 0.6, 9.2, -3.7, 0.6, 31, 43, false) // the lift head between the tower and the roof
  }

  // ================= the Neues Augusteum
  /** A front of upright stone strips in broken tones with glass between, z0 up to the line t0-t1. */
  const strips = (f: Wall, z0: number, t0: number, t1: number, seed: number, wide = 0) => {
    const r = dice(seed), T = (s: number) => t0 + ((t1 - t0) * s) / f.w, tone = [g.light, g.dark, g.mid, g.light, g.dark], u = hi ? 1.7 : 4, n = Math.max(1, Math.round(f.w / u)), d = -0.2
    for (let i = 0; i < n; i++) {
      const a = (f.w * i) / n, e = (f.w * (i + 1)) / n, w = e - a, sh = wide || 0.3 + 0.2 * r(), b = a + w * (n === 1 ? 0.35 : sh * 0.5), c = e - w * (n === 1 ? 0.35 : sh * 0.5)
      for (const [p, q] of [[a, b], [c, e]] as P2[]) { // stone: pieces of uneven length
        let z = z0, k = Math.floor(r() * 5)
        while (z < Math.min(T(p), T(q)) - 0.5) { const l = Math.min(T(p), T(q)), v = hi ? z + 2 + 5.5 * r() : 1e9, end = v > l - 1.6; flat(tone[k % 5], f, end ? [[p, z], [q, z], [q, T(q)], [p, T(p)]] : [[p, z], [q, z], [q, v], [p, v]]); if (end) break; z = v; k += 1 + Math.floor(r() * 2) }
      }
      flat(g.win, f, [[b, z0], [c, z0], [c, T(c)], [b, T(b)]], d)
      const A = [b, c].map((s) => [f.at(s, z0, 0), f.at(s, z0, d), f.at(s, T(s), d), f.at(s, T(s), 0)]); g.metal.quad(A[0][0], A[0][1], A[0][2], A[0][3]); g.metal.quad(A[1][1], A[1][0], A[1][3], A[1][2])
      g.metal.quad(A[0][2], A[1][2], A[1][3], A[0][3]); if (z0 > Z0) g.metal.quad(A[0][0], A[1][0], A[1][1], A[0][1])
      if (hi) { for (let z = z0 + (z0 === Z0 ? 2.9 : 1.5) + 2 * r(); z < Math.min(T(b), T(c)) - 0.8; z += 1.6 + 2.6 * r()) f.ridge(g.metal, b, c, z - 0.07, z + 0.07, d, -0.07); if (r() < 0.3) { const m = b + (c - b) * 0.35; f.ridge(g.light, m - 0.05, m + 0.05, z0, Math.min(T(b), T(c)), d, 0.06) } }
    }
  }
  /** The all-glass storey above: panes with thin posts between the lines u0-u1 and v0-v1. */
  const gallery = (f: Wall, u0: number, u1: number, v0: number, v1: number) => {
    const U = (s: number) => u0 + ((u1 - u0) * s) / f.w, V = (s: number) => v0 + ((v1 - v0) * s) / f.w, n = Math.max(1, Math.round(f.w / (hi ? 1.25 : 5)))
    flat(g.win, f, [[0, U(0)], [f.w, U(f.w)], [f.w, V(f.w)], [0, V(0)]])
    const bar = (a: V3, b: V3) => beam(g.metal, a, b, 0.16, 0.22, [0, 0, 1], false); if (u0 !== Z0) bar(f.at(0, u0, 0), f.at(f.w, u1, 0))
    if (hi) for (let i = 1; i < n; i++) { const s = (f.w * i) / n; f.ridge(g.metal, s - 0.05, s + 0.05, U(s), V(s), 0, 0.1) }
  }
  const RX = 13, ridge = (y: number) => 33.4 + (2.1 * (y + 9)) / 55, wx = (y: number) => 2.35 + (0.95 * (y + 10.9)) / -60.7
  // plan from the south end north, with the roof's edge height at both ends of each length [x, y, x, y, z, z]
  const FR: [number, number, number, number, number, number][] = [[RX, -64.7, 18.5, -64.6, 28.6, 28.2], [18.5, -64.6, 18.6, -62.8, 28.2, 28.6], [18.6, -62.8, 20.1, -62.9, 28.6, 28.8], [20.1, -62.9, 20.2, -61.5, 28.8, 29.1], [20.2, -61.5, 21, -61.4, 29.1, 29.2], [21, -61.4, 21.1, -53.6, 29.2, 30.5], [21.1, -53.6, 22.4, -53.5, 30.5, 30.9], [22.4, -53.5, 22.4, -48.5, 30.9, 32.1], [22.4, -48.5, 22.5, -43.4, 32.1, 31.1], [22.5, -43.4, 21.4, -43.3, 31.1, 30.8], [21.4, -43.3, 21.5, -35.4, 30.8, 29.4], [21.5, -35.4, 20.6, -35.4, 29.4, 28.9], [20.6, -35.4, 20.6, -34, 28.9, 28.4], [20.6, -34, 18.6, -33.9, 28.4, 28.2]]
  FR.forEach(([x0, y0, x1, y1, a, b], i) => {
    const f = new Wall([x0, y0], [x1, y1]), cap = 0.95, dip = 3.4
    strips(f, Z0, a - cap - dip, b - cap - dip, 40 + i, f.w < 2.2 ? 0.5 : 0); gallery(f, a - cap - dip, b - cap - dip, a - cap, b - cap)
    beam(g.metal, f.at(-0.02, a - cap / 2, 0.02), f.at(f.w + 0.02, b - cap / 2, 0.02), 0.3, cap)
    if (i > 0 && Math.abs(y1 - y0) > 1) { const A: V3 = [x0, y0, a], B: V3 = [x1, y1, b], C: V3 = [RX, y1, ridge(y1)], D: V3 = [RX, y0, ridge(y0)]; g.metal.tri(A, B, C); g.metal.tri(A, C, D) }
  })
  // steps in the roof where the front jumps
  const facing = (p: Part, a: V3, b: V3, c: V3, o: V3) => { const n = x3(minus(b, a), minus(c, a)); n[0] * o[0] + n[1] * o[1] + n[2] * o[2] > 0 ? p.tri(a, b, c) : p.tri(a, c, b) }
  for (const i of [0, 2, 4, 6, 9, 11, 13]) {
    const [x0, y0, x1, y1, a, b] = FR[i], P: V3 = [x0, y0, a], Q: V3 = [x1, y1, b], R0: V3 = [RX, y0, ridge(y0)], R1: V3 = [RX, y1, ridge(y1)]
    facing(g.metal, P, Q, R0, [0, i < 7 ? -1 : 1, 0]); facing(g.metal, Q, R0, R1, [0, 0, 1])
  }
  { // the long plain length up to the church: glass storey, then the ribbed roof coming down over it
    const f = new Wall([18.6, -33.9], [18, -4.5]), e = 30.8
    strips(f, Z0, 24.3, 24.3, 71); gallery(f, 24.3, 24.3, 27.7, 27.7)
    f.rect(g.deep, 0, f.w, 27.7, e, 0.12); g.metal.quad(f.at(0, 27.7, 0), f.at(f.w, 27.7, 0), f.at(f.w, 27.7, 0.12), f.at(0, 27.7, 0.12))
    const A = f.at(0, e, 0.12), B: V3 = [18.12, -2.6, e], C: V3 = [RX, -2.6, ridge(-2.6)], D: V3 = [RX, -33.9, ridge(-33.9)], m = hi ? 12 : 6; for (let i = 0; i < m; i++) g.deep.quad(mix(A, B, i / m), mix(A, B, (i + 1) / m), mix(D, C, (i + 1) / m), mix(D, C, i / m))
    g.metal.tri([18.6, -33.9, 28.2], A, D)
    const n = hi ? 29 : 6, r = dice(17)
    for (let i = 0; i < n; i++) { const s = ((i + 0.5 + (hi ? 0.4 * (r() - 0.5) : 0)) / n) * (f.w - 0.8) + 0.4, w = hi ? 0.2 + 0.12 * r() : 0.6, y = -33.9 + (29.4 * s) / f.w, P = f.at(s, e, 0.12), Q: V3 = [RX, y, ridge(y)]
      f.block(louvre, s - w, s + w, 27.75, e + 0.05, 0.12, 0.27); beam(louvre, add(P, [-0.02, 0, 0.02]), add(Q, [0, 0, 0.02]), 2 * w, 0.24) }
    if (hi) f.block(g.win, 21.6, 22.2, 28, 30.4, 0.12, 0.4)
  }
  // the flat roof behind the ridge
  { const a: V3 = [wx(-3), -3, 33.4], b: V3 = [wx(-72), -72, 29.6], c: V3 = [RX, -72, 29.9], m: V3 = [RX, -64.7, ridge(-64.7)], d: V3 = [RX, -3, ridge(-3)]; g.metal.tri(b, c, m); g.metal.tri(b, m, a); g.metal.tri(a, m, d)
    if (hi) for (const [x, y, w, l] of [[6, -20, 1.6, 2.2], [5, -31, 1.2, 1.2], [8, -36, 2.2, 1.4], [5.5, -45, 1.4, 2], [7.5, -58, 1.6, 1.6]]) box(g.light, x, x + w, y, y + l, 30, ridge(y) + 0.9, false) }
  { // south end
    const e = new Wall([RX, -72], [RX, -64.7]), s = new Wall([wx(-72), -72], [RX, -72]); strips(e, Z0, 29.9, ridge(-64.7), 81); strips(s, Z0, 29.6, 29.9, 82)
  }
  { // west side over the court: glass, broken strips, a crown of dark louvres
    const f = new Wall([wx(-10.9), -10.9], [wx(-72), -72]), t = (s: number) => 33.4 - (3.8 * (s + 7.9)) / 69, n = hi ? 46 : 12, r = dice(29)
    strips(f, 19.6, 28.1, 24.9, 91); gallery(f, 16, 16, 19.6, 19.6)
    flat(g.deep, f, [[0, 28.1], [f.w, 24.9], [f.w, t(f.w)], [0, t(0)]], 0)
    for (let i = 0; i < n; i++) { const s = ((i + 0.5) / n) * f.w, w = hi ? 0.2 + 0.18 * r() : 0.9, u = 28.1 - (3.2 * s) / f.w; f.block(louvre, s - w, s + w, u - 0.05, t(s) + 0.12, 0, 0.2) }
    if (hi) beam(g.metal, f.at(0, 28.1, 0.05), f.at(f.w, 24.9, 0.05), 0.24, 0.24)
  }
  { // the glazed hall between, and the low foyer round the lecture hall
    const x = -7, zt = 16.4, f = new Wall([x, SY], [x + 0.6, -66.8])
    plate(g.light, [[x, SY], [x + 0.6, -71.8], [wx(-72) + 0.1, -71.8], [wx(-10) + 0.2, SY]], zt); gallery(f, 9, 9, 15.7, 15.7); beam(g.metal, f.at(0, zt - 0.3, 0), f.at(f.w, zt - 0.3, 0), 0.26, 0.76)
    strips(new Wall([x + 0.65, -71.8], [3.4, -71.8]), Z0, zt, zt, 95); beam(g.metal, [x + 0.6, -71.69, zt], [3.45, -71.69, zt], 0.3, 0.2); new Wall([x + 0.6, -66.8], [x + 0.65, -71.8]).rect(g.light, 0, 5, Z0, zt)
    const low: P2[] = [[-30.8, SY], [-30.8, -14.6], [-30, -45.8], [-29.9, -49.4], [-29.8, -59.1], [-29.7, -66.8], [x + 0.7, -66.8], [x + 0.1, SY]], z = 9.3
    plate(g.light, low, z)
    for (const [i, w] of [[0, 1], [2, 1], [4, 1]]) { void w; const q = new Wall(low[i], low[i + 1]); gallery(q, Z0, Z0, 8.7, 8.7); q.block(g.metal, -0.05, q.w + 0.05, 8.7, z, 0, 0.14); if (hi) q.ridge(g.metal, 0, q.w, 5.9, 6.05, 0, 0.12) }
    new Wall(low[1], low[2]).rect(g.metal, 0, 31.2, Z0, z); new Wall(low[3], low[4]).rect(g.metal, 0, 9.7, Z0, z); new Wall(low[5], low[6]).rect(g.dark, 0, 23.4, Z0, z)
  }
  { // the great lecture hall: one white shell, soft at every edge
    const y0 = -45.9, y1 = -14.4, x0 = -32.5, x1 = -6.8, H = 11.85, R = 2.4, k = hi ? 6 : 2, c = hi ? 6 : 2
    const plan = (i: number): { p: P2; n: P2 }[] => { // inset outline, counter-clockwise from the south-east
      const q = [{ p: [x1, y0 + i * 0.4] as P2, n: [0, -1] as P2 }]
      for (const [cx, cy, a0, rr] of [[x0, y0, 1.5, 2.2], [x0, y1, 1, 3.6]]) { const south = a0 === 1.5, r = Math.max(0.3, rr - i * 0.5), X = cx + i + r, Y = south ? cy + i * 0.6 + r : cy - i - r
        for (let j = 0; j <= c; j++) { const a = (south ? 1.5 : 1) * Math.PI - ((j / c) * Math.PI) / 2, u: P2 = [Math.cos(a), Math.sin(a)]; q.push({ p: [X + r * u[0], Y + r * u[1]], n: u }) } }
      q.push({ p: [x1, y1 - i], n: [0, 1] }); return q.reverse()
    }
    const lvl = arr(k + 1, (j) => { const a = (j / k) * (Math.PI / 2); return { i: R * (1 - Math.cos(a)), z: H - R + R * Math.sin(a), c: Math.cos(a), s: Math.sin(a) } }), sag = (v: V3): V3 => [v[0], v[1], v[2] - (1.45 * Math.max(0, (v[0] - x0) / (x1 - x0)) * Math.max(0, v[2] - 3)) / 9 - (1.1 * Math.max(0, (v[1] + 24) / 9.6) ** 2 * Math.max(0, v[2] - 6)) / 6]
    const rings = [{ i: 0, z: Z0, c: 1, s: 0 }, ...lvl].map((l) => plan(l.i).map((q) => ({ p: sag([q.p[0], q.p[1], l.z]), n: [q.n[0] * l.c, q.n[1] * l.c, l.s] as V3 })))
    for (let a = 0; a + 1 < rings.length; a++) for (let j = 0; j + 1 < rings[a].length; j++) { const A = rings[a][j], B = rings[a][j + 1], C = rings[a + 1][j + 1], D = rings[a + 1][j]; g.white.tri(A.p, B.p, C.p, undefined, undefined, undefined, [A.n, B.n, C.n]); g.white.tri(A.p, C.p, D.p, undefined, undefined, undefined, [A.n, C.n, D.n]) }
    const top = rings[rings.length - 1], n = top.length; for (let j = 0; j + 1 < n / 2; j++) { const q = [top[j], top[j + 1], top[n - 2 - j], top[n - 1 - j]]; const up: V3 = [0, 0, 1]; g.white.tri(q[0].p, q[1].p, q[2].p, undefined, undefined, undefined, [up, up, up]); if (j + 1 < n - 1 - j) g.white.tri(q[0].p, q[2].p, q[3].p, undefined, undefined, undefined, [up, up, up]) }
  }
  { // Schinkel's portal of the old Augusteum, set into the glass front
    const f = new Wall([-30.4, -49.3], [-30.4, -59.2]), p = g.sand, a = 2.5, b = 7.5, D = 0.95, zc = 8.6 // s from its north end; the middle bay stands D forward
    const wing = (u: number, v: number, l: boolean) => {
      const d0 = u + (l ? 0.95 : 0.35), d1 = d0 + 1.15
      f.rect(p, u, d0, Z0, zc); f.rect(p, d1, v, Z0, zc); f.rect(p, d0, d1, 6, zc); f.rect(g.win, d0, d1, Z0, 6, -0.3)
      p.quad(f.at(d0, Z0, 0), f.at(d0, Z0, -0.3), f.at(d0, 6, -0.3), f.at(d0, 6, 0)); p.quad(f.at(d1, Z0, -0.3), f.at(d1, Z0, 0), f.at(d1, 6, 0), f.at(d1, 6, -0.3)); p.quad(f.at(d0, 6, -0.3), f.at(d1, 6, -0.3), f.at(d1, 6, 0), f.at(d0, 6, 0))
      f.block(p, u - (l ? 0.2 : 0), v + (l ? 0 : 0.2), zc, zc + 0.55, -0.6, 0.3); if (hi) { f.block(p, u, v, zc - 0.75, zc - 0.62, 0, 0.1, 'tb'); f.block(p, l ? u + 0.4 : d0 - 0.1, l ? v - 0.15 : v - 0.4, 6.5, 7.4, 0, 0.08) }
      p.quad(f.at(l ? 0 : f.w, Z0, l ? -0.6 : 0), f.at(l ? 0 : f.w, Z0, l ? 0 : -0.6), f.at(l ? 0 : f.w, zc, l ? 0 : -0.6), f.at(l ? 0 : f.w, zc, l ? -0.6 : 0))
      // a palmette on the corner
      const s = l ? 0.35 : f.w - 0.35; if (hi) for (const t of [-1, -0.5, 0, 0.5, 1]) f.stud(p, [[s - 0.09 + t * 0.12, zc + 0.5], [s + 0.09 + t * 0.12, zc + 0.5], [s + t * 0.42 + 0.1, zc + 1.1 - Math.abs(t) * 0.25], [s + t * 0.42 - 0.1, zc + 1.12 - Math.abs(t) * 0.25]], -0.1, 0.12)
      if (hi) { f.block(p, s - 0.4, s + 0.4, zc + 0.5, zc + 0.68, -0.3, 0.2); new Wall(f.b, f.a).rect(p, f.w - s - 0.4, f.w - s + 0.4, zc + 0.5, zc + 0.68, 0.3)
        for (const t of [-1, -0.5, 0, 0.5, 1]) p.quad(f.at(s + 0.09 + t * 0.12, zc + 0.5, -0.1), f.at(s - 0.09 + t * 0.12, zc + 0.5, -0.1), f.at(s + t * 0.42 - 0.1, zc + 1.12 - Math.abs(t) * 0.25, -0.1), f.at(s + t * 0.42 + 0.1, zc + 1.1 - Math.abs(t) * 0.25, -0.1)) }
    }
    wing(0, a, true); wing(b, f.w, false)
    for (const [u, v] of [[a, a + 1.15], [b - 1.15, b]]) { // two carved piers
      f.block(p, u, v, Z0, zc - 0.35, 0, D, 'lr'); f.block(p, u - 0.08, v + 0.08, Z0, 3.9, 0, D + 0.1, 'lrt'); f.block(p, u - 0.08, v + 0.08, zc - 0.65, zc - 0.35, 0, D + 0.12, 'lrb')
      if (hi) for (let k = 0; k < 5; k++) { const m = (u + v) / 2, z = 4.35 + k * 0.68; f.stud(p, [[m, z - 0.24], [m + 0.17, z], [m, z + 0.24], [m - 0.17, z]], D, D + 0.12); for (const t of [-1, 1]) { const q: P2[] = [[m + t * 0.16, z + 0.1], [m + t * 0.42, z + 0.22], [m + t * 0.36, z + 0.44], [m + t * 0.12, z + 0.32]]; f.stud(p, t > 0 ? q : q.reverse(), D, D + 0.08) } }
    }
    f.block(p, a - 0.08, b + 0.08, zc - 0.35, zc + 0.25, 0, D + 0.06); f.block(p, a - 0.25, b + 0.25, zc + 0.25, zc + 0.6, -0.6, D + 0.3); f.rect(g.win, a + 1.15, b - 1.15, Z0, zc - 0.3, 0.05)
    if (hi) { for (const s of [4.05, 5, 5.95]) f.ridge(g.metal, s - 0.06, s + 0.06, Z0, zc - 0.35, 0.05, 0.18); f.ridge(g.metal, a + 1.15, b - 1.15, 5.9, 6.05, 0.05, 0.18) }
    // the parapet: a balustrade between two pedestals, a figure on each
    const zp = zc + 0.6, zq = zp + 1.25; for (const [u, v] of [[a, a + 1.05], [b - 1.05, b]]) { f.block(p, u, v, zp, zq, D - 1.05, D); new Wall(f.b, f.a).rect(p, f.w - v, f.w - u, zp, zq, 1.05 - D) }
    f.block(p, a + 1.05, b - 1.05, zq - 0.25, zq, D - 0.75, D - 0.3); new Wall(f.b, f.a).rect(p, f.w - b + 1.05, f.w - a - 1.05, zq - 0.25, zq, 0.75 - D); f.block(p, a + 1.05, b - 1.05, zp, zp + 0.15, D - 0.75, D - 0.3, 't')
    if (hi) for (let k = 0; k < 9; k++) { const q = f.at(a + 1.05 + 0.32 * (k + 0.5) + 0.02, 0, D - 0.52); turned(p, q[0], q[1], [[0.06, zp + 0.1], [0.12, zp + 0.35], [0.05, zp + 0.68], [0.08, zq - 0.22]], 6) }
    else { f.rect(p, a + 1.05, b - 1.05, zp, zq - 0.25, D - 0.5); new Wall(f.b, f.a).rect(p, f.w - b + 1.05, f.w - a - 1.05, zp, zq - 0.25, 0.5 - D) }
    for (const s of [a + 0.52, b - 0.52]) { const q = f.at(s, 0, D - 0.52); muse(p, q[0], q[1], zq, s < 5 ? 1 : -1, hi) }
  }
  if (hi) { // UNIVERSITÄT LEIPZIG, reading upwards beside the fold of the front
    const f = new Wall([22.4, -48.5], [22.5, -43.4]), G1: Record<string, string> = { U: '0600 0040 4046', N: '0006 0640 4046', I: '2026', V: '0620 2046', E: '4000 0006 0646 0333', R: '0006 0646 4643 4303 1340', S: '4606 0603 0343 4340 4000', T: '0646 2026', Ä: '0026 2640 1232 1718 3738', L: '0600 0040', P: '0006 0646 4643 4303', Z: '0646 4600 0040', G: '4606 0600 0040 4043 4323' }
    let z = 9; const k = 0.125, sB = 2.1, dd = 0.16
    for (const ch of 'UNIVERSITÄT LEIPZIG') { if (ch === ' ') { z += 0.45; continue } const nar = ch === 'I' ? 2 : 0
      for (const st of (G1[ch] ?? '').split(' ')) { const [x0, y0, x1, y1] = [...st].map(Number), A: P2 = [sB - y0 * k, z + (x0 - nar) * k], B: P2 = [sB - y1 * k, z + (x1 - nar) * k]; beam(g.white, f.at(A[0], A[1], dd), f.at(B[0], B[1], dd), 0.09, 0.09, f.lean(0, 0), true); }
      f.block(g.metal, sB - 0.4, sB - 0.34, z + 0.1, z + 0.16, -0.2, dd, ''); z += ch === 'I' ? 0.3 : 0.78 }
  }
  return g
}

/** A robed figure, 2.5 m tall, `m` turns the raised arm. */
function muse(p: Part, x: number, y: number, z: number, m: number, hi: boolean) {
  const n = hi ? 9 : 5, W: V3 = [-1, 0, 0]
  box(p, x - 0.36, x + 0.36, y - 0.36, y + 0.36, z, z + 0.14, false)
  const prof: [number, number, number, number][] = [[0.34, 0.3, 0.1, 0], [0.31, 0.26, 0.5, 0.01], [0.27, 0.22, 1, 0.03], [0.29, 0.22, 1.25, 0.03], [0.23, 0.18, 1.5, 0], [0.31, 0.19, 1.85, 0], [0.26, 0.15, 2.02, 0], [0.08, 0.08, 2.08, 0], [0.075, 0.08, 2.17, 0]] // [half width, half depth, height, sway]
  const rows = hi ? prof : prof.filter((_, i) => [0, 2, 5, 8].includes(i)), P = (r: (typeof prof)[0], i: number) => { const a = (i / n) * 2 * Math.PI, w = 1 + (hi && r[2] < 1.4 ? 0.09 * (i % 2 ? 1 : -1) : 0), u: V3 = [Math.cos(a) * r[1] * w, Math.sin(a) * r[0] * w + m * r[3], 0]; return { p: [x + u[0], y + u[1], z + r[2]] as V3, n: unit([Math.cos(a) / r[1], Math.sin(a) / r[0], 0.4]) } }
  for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < n; i++) { const [A, B, C, D] = [P(rows[k], i), P(rows[k], i + 1), P(rows[k + 1], i + 1), P(rows[k + 1], i)]; p.tri(A.p, B.p, C.p, undefined, undefined, undefined, [A.n, B.n, C.n]); p.tri(A.p, C.p, D.p, undefined, undefined, undefined, [A.n, C.n, D.n]) }
  turned(p, x - 0.02, y, [[0, z + 2.12], [0.12, z + 2.2], [0.145, z + 2.33], [0.1, z + 2.46], [0, z + 2.52]], hi ? 8 : 5)
  if (!hi) return
  const arm = (a: V3, b: V3, c: V3) => { for (const [u, v] of [[a, b], [b, c]] as [V3, V3][]) beam(p, u, v, 0.14, 0.14, W) }, q = (u: number, v: number, w: number): V3 => [x + u, y + m * v, z + w]
  arm(q(0, 0.27, 1.88), q(-0.08, 0.36, 1.45), q(-0.24, 0.02, 1.52)); arm(q(0, -0.27, 1.88), q(-0.1, -0.34, 1.5), q(-0.26, -0.06, 1.98))
  // the cloak across the front
  p.quad(q(-0.24, -0.26, 1.72), q(-0.26, 0.3, 1.1), q(-0.3, 0.28, 0.5), q(-0.29, -0.24, 0.85)); p.quad(q(-0.29, -0.24, 0.85), q(-0.3, 0.28, 0.5), q(-0.26, 0.3, 1.1), q(-0.24, -0.26, 1.72))
}

if (import.meta.main) {
  mkdirSync('models', { recursive: true })
  for (const [detail, maxTris, maxBytes] of [[false, 6400, 239e3], [true, 38000, 1.43e6]] as [boolean, number, number][]) {
    if (process.env.ONLY && process.env.ONLY !== (detail ? 'detail' : 'low')) continue
    const g = build(detail), parts: { part: Part; material: MaterialSpec }[] = ([
      [g.lime, finish('paulinum-pale-stone', 0xbfbcb5)], [g.white, finish('paulinum-white-stone', 0xf0eeea)], [g.dark, finish('paulinum-dark-stone', 0x6e6e6a)], [g.metal, finish('paulinum-dark-metal', 0x45464c)],
      [g.win, { ...PALETTE.window, color: 0x18a09e }], [g.sand, finish('schinkeltor-sandstone', 0xc2ab8b)],
    ] as [Part, MaterialSpec][]).filter(([p], i, l) => p.triangles > 0 && l.findIndex((q) => q[0] === p) === i).map(([part, material]) => ({ part, material }))
    for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= Z0
    const tris = () => parts.reduce((s, p) => s + p.part.triangles, 0), gone = process.env.DRAFT ? 0 : cullHidden(parts, 0.25), before = tris()
    const added = process.env.DRAFT ? 0 : closeUp(parts, roomFor(before, maxTris, writeGlb(ID, parts).length, maxBytes))
    const glb = writeGlb(ID, parts, { license: 'CC0-1.0' })
    writeFileSync(`models/${ID}${detail ? '.detail' : ''}.glb`, glb)
    console.log(detail ? 'detail' : 'low', tris(), 'triangles,', gone, 'hidden ones out,', added, 'closing,', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
