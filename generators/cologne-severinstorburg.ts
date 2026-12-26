/**
 * Severinstorburg, Köln: the southern gate of the medieval city wall on the
 * Chlodwigplatz. A six-sided tuff tower with battlements stands on a broad
 * base with the open passage; round brick turrets sit on the two field-side
 * corners. On the west hang a small hall, the stairs and terrace on the town
 * side, a length of the old city wall and the planted bank before it.
 *
 * Frame: x east, y north, z up, metres; the origin is near the middle of the
 * gate, north is the town side (Severinstrasse), south the Chlodwigplatz.
 * z = 0 is 49.1 m above sea level.
 *
 * Measured. Plan: OSM way/42693266 and its building parts (ODbL), checked on
 * the orthophoto. Heights of the tower, eaves, roofs, wall-walk, terrace and
 * bank: surface model DOM of Geobasis NRW (dl-de/zero-2-0). Openings, arches,
 * strings, battlements, balcony, turrets, hall front and the blind arches of
 * the wall: read off the photographs through cameras solved against that
 * geometry; field side, town side and surface model agree within 0.2 m.
 *
 * Estimated: depth of reveals and mouldings, the vault behind the gate arches,
 * the profile of the brackets, the lower part of the west and east sides, the
 * town face of the city wall and its arch, the back slope of the hall roof.
 * Invented: the place of each single block, boulder and repair patch, and the
 * regular rows they lie in. Left out: figures and flags, lamps, signs, wires,
 * lightning rods, the iron gate of the stairs, trees, the metro entrance.
 * No licensed night photograph was found: only the windows glow.
 *
 * Photographs, all Wikimedia Commons:
 *  - Severinstorburg Köln-0410 and -3132, Raimond Spekking, CC BY-SA 4.0
 *  - Friedensdemonstration statt Rosenmontagszug, Solidarität Ukraine,
 *    Köln-0319 and -0155, Raimond Spekking, CC BY-SA 4.0
 *  - Severinstorburg, Köln (1), (2), (3), © 1971markus, CC BY-SA 4.0
 *  - Köln severinstorburg01 and 02, Hans Peter Schaefer, CC BY-SA 3.0
 *  - Severinstorburg-Köln-110; Severinstorburg Köln Chlodwigplatz,
 *    HOWI (Horsch, Willy), CC BY 3.0
 *  - Ballonfahrt Köln 20130810 273 and 275, Atamari, CC BY-SA 3.0
 *  - NRW, Cologne - Severinstorburg 02, Островский Александр, Киев, CC BY-SA 3.0
 *  - Chlodwigplatz Severinstorburg Köln-Altstadt Süd, Pedelecs, CC BY-SA 3.0 de
 * Drawings: Cölner Thorburgen und Befestigungen 1180 - 1882, sheets 4 to 7,
 * Architecten- und Ingenieur-Verein für Niederrhein und Westfalen, public domain.
 */
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'cologne-severinstorburg'
type P2 = [number, number]

// ================ surfaces: s left to right seen from outside, t up, d out
type Surf = (s: number, t: number, d: number) => V3
/** Upright wall from a to b, seen from its right hand side; t = height. */
const wall = (a: P2, b: P2): Surf => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return (s, t, d) => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, t]
}
const len2 = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** The outside of a round turret: s along the wall from due east, counter-clockwise. */
const drum = (cx: number, cy: number, r: number): Surf => (s, t, d) => [cx + (r + d) * Math.cos(s / r), cy + (r + d) * Math.sin(s / r), t]
const flat = (z: number): Surf => (s, t, d) => [s, t, z + d]

const quad = (p: Part, a: V3, b: V3, c: V3, d: V3) => p.quad(a, b, c, d)
const rect = (p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d = 0) => { if (s1 - s0 > 1e-4 && t1 - t0 > 1e-4) quad(p, f(s0, t0, d), f(s1, t0, d), f(s1, t1, d), f(s0, t1, d)) }
/** A box on a surface, without its back ('k' in `also` adds it); `skip` leaves out l, r, b, t; `seg` bends it round a drum. */
function bar(p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d0: number, d1: number, skip = '', also = '', seg = 1) {
  if (seg > 1) { for (let i = 0; i < seg; i++) bar(p, f, s0 + ((s1 - s0) * i) / seg, s0 + ((s1 - s0) * (i + 1)) / seg, t0, t1, d0, d1, skip.replace(/[lr]/g, '') + (i || skip.includes('l') ? 'l' : '') + (i < seg - 1 || skip.includes('r') ? 'r' : ''), also); return }
  rect(p, f, s0, s1, t0, t1, d1)
  if (!skip.includes('l')) quad(p, f(s0, t0, d0), f(s0, t0, d1), f(s0, t1, d1), f(s0, t1, d0))
  if (!skip.includes('r')) quad(p, f(s1, t0, d1), f(s1, t0, d0), f(s1, t1, d0), f(s1, t1, d1))
  if (!skip.includes('b')) quad(p, f(s0, t0, d0), f(s1, t0, d0), f(s1, t0, d1), f(s0, t0, d1))
  if (!skip.includes('t')) quad(p, f(s0, t1, d1), f(s1, t1, d1), f(s1, t1, d0), f(s0, t1, d0))
  if (also.includes('k')) quad(p, f(s1, t0, d0), f(s0, t0, d0), f(s0, t1, d0), f(s1, t1, d0))
}
/** A closed box in the model's own axes. */
const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => bar(p, flat(0), x0, x1, y0, y1, z0, z1, '', 'k')
/** Triangles of a simple counter-clockwise polygon. */
function ears(q: P2[]): [number, number, number][] {
  const ix = q.map((_, i) => i), out: [number, number, number][] = []
  const area = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (ix.length > 3) {
    let best = -1, worst = -1
    for (let i = 0; i < ix.length; i++) {
      const [a, b, c] = [ix[(i + ix.length - 1) % ix.length], ix[i], ix[(i + 1) % ix.length]], K = area(q[a], q[b], q[c])
      if (K <= 1e-9) { if (Math.abs(K) <= 1e-9) { best = i; break } continue }
      if (ix.some((k) => k !== a && k !== b && k !== c && area(q[a], q[b], q[k]) >= -1e-9 && area(q[b], q[c], q[k]) >= -1e-9 && area(q[c], q[a], q[k]) >= -1e-9)) continue
      const w = K / Math.max(len2(q[a], q[b]), len2(q[b], q[c]), len2(q[c], q[a])) ** 2
      if (w > worst) { worst = w; best = i }
    }
    if (best < 0) throw new Error('polygon does not close ' + JSON.stringify(q))
    const n = ix.length, a = ix[(best + n - 1) % n], b = ix[best], c = ix[(best + 1) % n]
    if (Math.abs(area(q[a], q[b], q[c])) > 1e-9) out.push([a, b, c])
    ix.splice(best, 1)
  }
  out.push([ix[0], ix[1], ix[2]])
  return out
}
/** A polygon (s, t), counter-clockwise from outside, on a surface at d. */
const poly = (p: Part, f: Surf, q: P2[], d = 0) => { for (const [a, b, c] of ears(q)) p.tri(f(q[a][0], q[a][1], d), f(q[b][0], q[b][1], d), f(q[c][0], q[c][1], d)) }
/** The edge of an outline, from d0 out to d1; `inward` looks into the hole. */
const rim = (p: Part, f: Surf, q: P2[], d0: number, d1: number, inward = false, open = false) => {
  for (let i = 0; i < q.length - (open ? 1 : 0); i++) {
    const [a, b] = inward ? [q[(i + 1) % q.length], q[i]] : [q[i], q[(i + 1) % q.length]]
    if (len2(a, b) > 1e-4) quad(p, f(a[0], a[1], d0), f(b[0], b[1], d0), f(b[0], b[1], d1), f(a[0], a[1], d1))
  }
}

/** An opening: its box, and how high its arched head rises (0 = straight). */
type Hole = { a: number; b: number; t0: number; t1: number; rise?: number }
const headOf = (h: Hole, n: number): P2[] => { // right to left
  if (!h.rise) return [[h.b, h.t1], [h.a, h.t1]]
  const w = (h.b - h.a) / 2, R = (w * w + h.rise * h.rise) / (2 * h.rise), c = (h.a + h.b) / 2, e = Math.asin(Math.min(1, w / R)), E = h.rise > w ? Math.PI - e : e
  return Array.from({ length: n + 1 }, (_, i) => { const x = E - (2 * E * i) / n; return [c + R * Math.sin(x), h.t1 - R + R * Math.cos(x)] })
}
const outline = (h: Hole, n: number): P2[] => [[h.a, h.t0], [h.b, h.t0], ...headOf(h, n)]
/** The outline moved outward by w. */
const grow = (q: P2[], w: number): P2[] => q.map((p, i) => {
  const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length], l0 = len2(a, p) || 1, l1 = len2(p, b) || 1
  const m: P2 = [(p[1] - a[1]) / l0, -(p[0] - a[0]) / l0], k: P2 = [(b[1] - p[1]) / l1, -(b[0] - p[0]) / l1], h = 1 + m[0] * k[0] + m[1] * k[1]
  return [p[0] + ((m[0] + k[0]) * w) / h, p[1] + ((m[1] + k[1]) * w) / h]
})
/** The same for an arch that stands on two level feet, from right to left. */
const swell = (q: P2[], w: number): P2[] => grow(q, w).map((p, i) => (i === 0 ? [q[0][0] + w, q[0][1]] : i === q.length - 1 ? [q[i][0] - w, q[i][1]] : p))
/** A wall with openings that do not overlap. `more` are extra cuts, to follow a drum; `arch` is a gateway cut out at the foot. */
function pierced(p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, holes: Hole[], n: number, d = 0, more: number[] = [], arch: P2[] = []) {
  const foot = (s: number) => { for (let i = 1; i + 2 < arch.length; i++) if (s <= arch[i][0] + 1e-9 && s >= arch[i + 1][0] - 1e-9) return arch[i][1] + ((arch[i + 1][1] - arch[i][1]) * (s - arch[i][0])) / (arch[i + 1][0] - arch[i][0]); return t0 }
  const cuts = [...new Set([s0, s1, ...more, ...arch.map((q) => q[0]), ...holes.flatMap((h) => [h.a, h.b])])].filter((s) => s >= s0 - 1e-6 && s <= s1 + 1e-6).sort((a, b) => a - b)
  for (let i = 0; i + 1 < cuts.length; i++) {
    const [a, b] = [cuts[i], cuts[i + 1]], m = (a + b) / 2
    let t = t0
    if (arch.length && m > arch[arch.length - 1][0] && m < arch[0][0]) { const up = Math.min(t1, ...holes.filter((h) => h.a < m && h.b > m).map((h) => h.t0)); quad(p, f(a, foot(a), d), f(b, foot(b), d), f(b, up, d), f(a, up, d)); t = up }
    for (const h of holes.filter((h) => h.a < m && h.b > m).sort((x, y) => x.t0 - y.t0)) { if (h.t0 > t) rect(p, f, a, b, t, h.t0, d); t = h.t1 }
    rect(p, f, a, b, t, t1, d)
  }
  for (const h of holes) if (h.rise) {
    const q = headOf(h, n), k = q.length >> 1
    if (q[k][1] < h.t1 - 1e-4) p.tri(f(h.b, h.t1, d), f(h.a, h.t1, d), f(q[k][0], q[k][1], d)) // an odd number of pieces has a flat top
    for (let i = 0; i < k; i++) p.tri(f(h.b, h.t1, d), f(q[i + 1][0], q[i + 1][1], d), f(q[i][0], q[i][1], d))
    for (let i = k; i + 1 < q.length; i++) p.tri(f(h.a, h.t1, d), f(q[i + 1][0], q[i + 1][1], d), f(q[i][0], q[i][1], d))
  }
}
/** An arch standing on the ground, from its right foot over the top to the left; `rise` above half the width makes it pointed. */
const gateway = (c: number, w: number, zs: number, rise: number, n: number): P2[] => {
  const pointed = rise > w + 0.05, R = pointed ? (w * w + rise * rise) / (2 * w) : w, o = R - w, e = pointed ? Math.acos(o / R) : Math.PI / 2, H = pointed ? R : rise, h: P2[] = []
  for (let i = 0; i <= n; i++) h.push([c - o + R * Math.cos((e * i) / n), zs + H * Math.sin((e * i) / n)])
  return [[c + w, 0], ...h, ...h.slice(0, -1).reverse().map(([s, t]) => [2 * c - s, t] as P2), [c - w, 0]]
}
/** The wall between two such arches, the outer one given first. */
const horseshoe = (p: Part, f: Surf, o: P2[], i: P2[], d = 0) => {
  const m = o.length >> 1, k = i.length >> 1 // the two halves meet at the top
  poly(p, f, [...o.slice(0, m + 1), ...i.slice(0, k + 1).reverse()], d); poly(p, f, [...o.slice(m), ...i.slice(k).reverse()], d)
}
/** The band between two sloping rings of points, facing up: `o` outside, `i` inside, both counter-clockwise. */
const band = (p: Part, o: V3[], i: V3[]) => {
  let a = 0, b = 0; const D = (x: V3, y: V3) => Math.hypot(x[0] - y[0], x[1] - y[1])
  while (a < o.length - 1 || b < i.length - 1) {
    if (b === i.length - 1 || (a < o.length - 1 && D(o[a + 1], i[b]) < D(o[a], i[b + 1]))) { p.tri(o[a], o[a + 1], i[b]); a++ } else { p.tri(o[a], i[b + 1], i[b]); b++ }
  }
}

const XC = -0.4 // the axis of the passage
/** The tower: three sides to the field, two to the wings, one to the town; counter-clockwise from above. */
const TOWER: P2[] = [[-2.85, -6.45], [2.5, -6.45], [5.15, -3.45], [5.15, 6.4], [-5.35, 6.4], [-5.35, -3.45]]
const rad = Math.PI / 180

function build(hi: boolean) {
  const tuff = new Part(), stone = new Part(), brick = new Part(), dark = new Part(), win = new Part(), grass = new Part()
  const N = hi ? 8 : 3
  let seed = 11
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  /** The same reveal for the low model: neighbouring sides share their corners, half the bytes. */
  const softRim = (p: Part, f: Surf, q: P2[], d0: number, d1: number) => {
    const o = grow(q, -1), n = q.map((c, i): V3 => { const a = f(c[0], c[1], d1), b = f(o[i][0], o[i][1], d1), v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l] })
    for (let i = 0; i < q.length; i++) {
      const j = (i + 1) % q.length, a = f(q[j][0], q[j][1], d0), b = f(q[i][0], q[i][1], d0), c = f(q[i][0], q[i][1], d1), e = f(q[j][0], q[j][1], d1)
      p.tri(a, b, c, undefined, undefined, undefined, [n[j], n[i], n[i]]); p.tri(a, c, e, undefined, undefined, undefined, [n[j], n[i], n[j]])
    }
  }
  /** The sides and the pane of an opening. */
  const pane = (p: Part, f: Surf, h: Hole, depth: number, back: Part | null, d = 0, n = N) => { const q = outline(h, n); if (hi) rim(p, f, q, d - depth, d, true); else softRim(p, f, q, d - depth, d); if (back) poly(back, f, q, d - depth) }
  /** A stone frame round an opening, proud of the wall by e, its sides closed. */
  const frame = (p: Part, f: Surf, h: Hole, w: number, e = 0.08) => {
    const q = outline(h, N), o = grow(q, w)
    for (let i = 0; i < q.length; i++) { const j = (i + 1) % q.length; quad(p, f(...o[i], e), f(...o[j], e), f(...q[j], e), f(...q[i], e)) }
    rim(p, f, o, 0, e); rim(p, f, q, 0, e, true)
  }
  /** Glazing bars of a tall round-headed window: a dark frame, `ts` give the heights of the cross bars. */
  const glazing = (f: Surf, h: Hole, depth: number, ts: number[], w = 0.08) => {
    if (!hi) return
    const q = outline(h, N), i = grow(q, -w), e = -depth + 0.12
    for (let k = 0; k < q.length; k++) { const j = (k + 1) % q.length; quad(dark, f(...q[k], e), f(...q[j], e), f(...i[j], e), f(...i[k], e)) }
    rim(dark, f, i, -depth, e, true)
    for (const [k, t] of ts.entries()) { const b = k ? 0.035 : 0.06; bar(dark, f, h.a + w * 0.9, h.b - w * 0.9, t - b, t + b, -depth, e - 0.01, 'lr') }
  }
  /** Dark casement just inside a straight-headed opening. */
  const frameIn = (f: Surf, h: Hole, depth: number) => { const w = 0.06, e = -depth + 0.1; bar(dark, f, h.a, h.a + w, h.t0, h.t1, -depth, e, 'lbt'); bar(dark, f, h.b - w, h.b, h.t0, h.t1, -depth, e, 'rbt'); bar(dark, f, h.a + w, h.b - w, h.t0, h.t0 + w, -depth, e, 'lrb'); bar(dark, f, h.a + w, h.b - w, h.t1 - w, h.t1, -depth, e, 'lrt') }
  /** The ring of wedge stones over a round head, a little proud. */
  const archStones = (f: Surf, h: Hole, w: number) => { const i = headOf(h, N), o = headOf({ a: h.a - w, b: h.b + w, t0: 0, t1: h.t1 + w, rise: (h.rise ?? 0) + w }, N), e = 0.07
    for (let k = 0; k < N; k++) { quad(stone, f(...i[k], e), f(...o[k], e), f(...o[k + 1], e), f(...i[k + 1], e)); quad(stone, f(...o[k], e), f(...o[k], 0), f(...o[k + 1], 0), f(...o[k + 1], e)); quad(stone, f(...i[k], 0), f(...i[k], e), f(...i[k + 1], e), f(...i[k + 1], 0)) }
    quad(stone, f(...i[0], 0), f(...o[0], 0), f(...o[0], e), f(...i[0], e)); quad(stone, f(...o[N], 0), f(...i[N], 0), f(...i[N], e), f(...o[N], e)) }
  /** A round bar along a path, with closed ends. */
  const tube = (p: Part, path: V3[], r: number, k = 6) => {
    const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], X = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], U = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
    const R = path.map((q, i) => { const t = U(sub(path[Math.min(path.length - 1, i + 1)], path[Math.max(0, i - 1)])), u = Math.abs(t[1]) > 0.9 ? U(X(t, [1, 0, 0])) : U(X(t, [0, 1, 0])), v = X(t, u); return Array.from({ length: k }, (_, j): V3 => { const a = (2 * Math.PI * j) / k, c = r * Math.cos(a), s = r * Math.sin(a); return [q[0] + u[0] * c + v[0] * s, q[1] + u[1] * c + v[1] * s, q[2] + u[2] * c + v[2] * s] }) })
    for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j < k; j++) quad(p, R[i][j], R[i][(j + 1) % k], R[i + 1][(j + 1) % k], R[i + 1][j])
    for (let j = 1; j + 1 < k; j++) { p.tri(R[0][0], R[0][j + 1], R[0][j]); const z = R[R.length - 1]; p.tri(z[0], z[j], z[j + 1]) }
  }
  const mirror = (q: P2[]): P2[] => q.map(([s, t]) => [-s, t] as P2).reverse()
  /** Rows of basalt boulders set in the masonry; `free` says where they may lie. */
  const rows = (f: Surf, s0: number, s1: number, t0: number, t1: number, free: (a: number, b: number, z0: number, z1: number) => boolean = () => true, big = 1) => {
    const n = Math.max(1, Math.round((t1 - t0) / ((hi ? 0.5 : 0.62) * big))), step = (t1 - t0) / n, h = step * (hi ? 0.84 : 1)
    for (let k = 0; k < n; k++) for (let s = s0 + rnd() * 0.2; s < s1 - 0.32; ) {
      const w = Math.min(((hi ? 0.42 : 0.62) + rnd() * (hi ? 0.36 : 0.4)) * big, s1 - s), z = t0 + k * step + (step - h) / 2, j = hi ? (rnd() - 0.5) * 0.06 : 0
      if (free(s, s + w, z, z + h)) {
        if (!hi) { // a flat pyramid whose rim lies inside the wall; one shared normal, so it costs five corners
          const o = f(0, 0, 0), u = f(0, 0, 1), up: V3 = [u[0] - o[0], u[1] - o[1], u[2] - o[2]], tip = f(s + w / 2, z + h / 2, 0.12), x = w * 0.09, y = h * 0.09, q = ((rnd() < 0.5 ? [[s, z + y], [s + w - x, z], [s + w, z + h - y], [s + x, z + h]] : [[s + x, z], [s + w, z + y], [s + w - x, z + h], [s, z + h - y]]) as P2[]).map(([a, b]) => f(a, b, -0.013))
          for (let i = 0; i < 4; i++) dark.tri(q[i], q[(i + 1) % 4], tip, undefined, undefined, undefined, [up, up, up])
        }
        else { const c = h * 0.3, y = z + j, q: P2[] = [[s, y + h * 0.5], [s + c, y], [s + w - c * 0.6, y], [s + w, y + h * 0.45], [s + w - c, y + h], [s + c * 0.7, y + h]]; poly(dark, f, q, 0.08); rim(dark, f, q, 0, 0.08) }
      }
      s += w + (hi ? 0.08 : 0.03)
    }
  }
  /** Rough-faced ashlar: raised blocks with open joints. */
  const rustic = (f: Surf, s0: number, s1: number, t0: number, t1: number, free: (a: number, b: number, z0: number, z1: number) => boolean = () => true) => {
    if (!hi) return
    const n = Math.round((t1 - t0) / 0.44), step = (t1 - t0) / n
    for (let k = 0; k < n; k++) for (let s = s0; s < s1 - 0.05; ) {
      let w = 0.55 + rnd() * 0.5; if (s1 - s - w < 0.45) w = s1 - s
      const a = s + (s > s0 ? 0.05 : 0), b = s + w - (s1 - s - w > 0.01 ? 0.05 : 0), z0 = t0 + k * step + 0.05, z1 = t0 + (k + 1) * step - 0.05
      if (free(a, b, z0, z1)) { const e = 0.09, x = rnd(); bar(x < 0.07 ? tuff : stone, f, a, b, z0, z1, 0, e) }
      s += w
    }
  }
  /** Older, darker stones showing in the smooth tuff. */
  const patch = (f: Surf, c: number, z: number, w: number, h: number, n: number) => { if (hi) for (let i = 0; i < n; i++) { const s = c + (rnd() - 0.5) * w, t = z + (Math.round(((rnd() - 0.5) * h) / 0.2)) * 0.2, l = 0.3 + rnd() * 0.45; bar(stone, f, s, s + l, t, t + 0.15, 0, 0.07) } }
  const clear = (hs: Hole[], m = 0.12) => (a: number, b: number, z0: number, z1: number) => !hs.some((h) => a < h.b + m && b > h.a - m && z0 < h.t1 + m && z1 > h.t0 - m)

  /** A battlement: wall, gaps with ridged sills, merlons under small gabled caps. S0 and S1 give its ends at each depth. */
  const parapet = (f: Surf, S0: (d: number) => number, S1: (d: number) => number, gaps: P2[], zi: number, zb: number, zs: number, ze: number, zr: number, D: number, body: Part, cap: Part, free0 = false, free1 = false, slits: number[] = []) => {
    const back: Surf = (s, t, d) => f(-s, t, -D - d), m = -D / 2, o = hi ? 0.07 : 0
    rect(body, f, S0(0), S1(0), zb, zs); rect(body, back, -S1(-D), -S0(-D), zi, zs)
    for (const [a, b] of gaps) { // the sill
      const lip = 0.1, r = zs + 0.36
      quad(cap, f(a, zs + lip, o), f(b, zs + lip, o), f(b, r, m), f(a, r, m)); quad(cap, f(b, zs + lip, -D - o), f(a, zs + lip, -D - o), f(a, r, m), f(b, r, m))
      quad(cap, f(a, zs, o), f(b, zs, o), f(b, zs + lip, o), f(a, zs + lip, o)); quad(cap, f(b, zs, -D - o), f(a, zs, -D - o), f(a, zs + lip, -D - o), f(b, zs + lip, -D - o))
      if (!hi) continue
      quad(cap, f(a, zs, 0), f(b, zs, 0), f(b, zs, o), f(a, zs, o)); quad(cap, f(b, zs, -D), f(a, zs, -D), f(a, zs, -D - o), f(b, zs, -D - o))
      for (const [s, e] of [[a, -1], [b, 1]]) { const q: V3[] = [f(s, zs, 0), f(s, zs, o), f(s, zs + lip, o), f(s, zs + lip, 0)], k: V3[] = [f(s, zs, -D), f(s, zs, -D - o), f(s, zs + lip, -D - o), f(s, zs + lip, -D)]; if (e < 0) { quad(cap, q[0], q[1], q[2], q[3]); quad(cap, k[1], k[0], k[3], k[2]) } else { quad(cap, q[1], q[0], q[3], q[2]); quad(cap, k[0], k[1], k[2], k[3]) } }
    }
    const edge = [NaN, ...gaps.flat(), NaN]
    for (let i = 0; i < edge.length; i += 2) {
      const first = i === 0, last = i + 2 === edge.length, a = (d: number) => (first ? S0(d) : edge[i]), b = (d: number) => (last ? S1(d) : edge[i + 1])
      const fa = !first || free0, fb = !last || free1, c = slits[i >> 1], sl: Hole[] = hi && c ? [{ a: c - 0.05, b: c + 0.05, t0: zs + 0.05, t1: ze - 0.2 }] : []
      pierced(body, f, a(0), b(0), zs, ze, sl, 2); pierced(body, back, -b(-D), -a(-D), zs, ze, sl.map((h) => ({ ...h, a: -h.b, b: -h.a })), 2); for (const h of sl) rim(body, f, outline(h, 1), -D, 0, true)
      if (fa) quad(body, f(a(0), first ? zb : zs, -D), f(a(0), first ? zb : zs, 0), f(a(0), ze, 0), f(a(0), ze, -D)); if (fb) quad(body, f(b(0), last ? zb : zs, 0), f(b(0), last ? zb : zs, -D), f(b(0), ze, -D), f(b(0), ze, 0))
      const v = hi ? 0.04 : 0, A = (d: number) => a(d) - (fa ? v : 0), B = (d: number) => b(d) + (fb ? v : 0), z = ze + 0.1, p = o, n = -D - o
      quad(cap, f(A(p), ze, p), f(B(p), ze, p), f(B(p), z, p), f(A(p), z, p)); quad(cap, f(B(n), ze, n), f(A(n), ze, n), f(A(n), z, n), f(B(n), z, n))
      quad(cap, f(A(p), z, p), f(B(p), z, p), f(B(m), zr, m), f(A(m), zr, m)); quad(cap, f(B(n), z, n), f(A(n), z, n), f(A(m), zr, m), f(B(m), zr, m))
      if (hi) quad(cap, f(A(n), ze, n), f(B(n), ze, n), f(B(p), ze, p), f(A(p), ze, p))
      if (fa) { quad(cap, f(A(n), ze, n), f(A(p), ze, p), f(A(p), z, p), f(A(n), z, n)); cap.tri(f(A(n), z, n), f(A(p), z, p), f(A(m), zr, m)) }
      if (fb) { quad(cap, f(B(p), ze, p), f(B(n), ze, n), f(B(n), z, n), f(B(p), z, p)); cap.tri(f(B(p), z, p), f(B(n), z, n), f(B(m), zr, m)) }
    }
  }

  // ================ the base, field side: rough ashlar, pointed gate, four small windows
  const FY = -6.5, X0 = -7.8, X1 = 7.25, ZB = 10.3, front = wall([0, FY], [1, FY])
  const na = hi ? 9 : 5, order1 = gateway(XC, 3.63, 4.1, 4.2, na), order2 = gateway(XC, 2.64, 4.1, 3.32, na), cave = gateway(XC, 3.4, 4.1, 3.5, na)
  const small: Hole[] = [[-6.54, -5.89, 8.1, 9], [-4.55, -3.86, 8.1, 9], [3.12, 3.75, 7.9, 8.9], [5.5, 6.09, 7.9, 8.9]].map(([a, b, t0, t1]) => ({ a, b, t0, t1 }))
  {
    pierced(stone, front, X0, X1, 0, ZB, small, 2, 0, [], order1)
    for (const h of small) { pane(stone, front, h, 0.35, win); if (hi) frameIn(front, h, 0.35) }
    // the gate steps in twice
    const f1: Surf = (s, t, d) => front(s, t, d - 0.45), depth = 1.75
    rim(stone, front, order1, -0.45, 0, true, true); horseshoe(stone, f1, order1, order2)
    rim(stone, front, order2, -depth, -0.45, true, true)
    horseshoe(stone, (s, t, d) => [-s, FY + depth + d, t], mirror(cave), mirror(order2)) // seen from inside the passage
    // rough blocks beside the smooth panel of the gate
    const no = clear([...small, { a: 4.25, b: 4.95, t0: 2.2, t1: 2.95 }], 0.06)
    rustic(front, X0, -4.68, 0.42, 9.2, no); rustic(front, 3.98, X1, 0.42, 9.2, no)
    bar(stone, front, X0, -4.68, 0, 0.42, 0, 0.16, 'b'); bar(stone, front, 3.98, X1, 0, 0.42, 0, 0.16, 'b')
    if (hi) bar(dark, front, 4.3, 4.88, 2.25, 2.9, 0, 0.07) // the plaque
    // imposts and the round moulding that runs up the outer arch
    for (const e of [-1, 1]) {
      const X = (a: number, b: number): P2 => (e > 0 ? [XC + a, XC + b] : [XC - b, XC - a])
      box(stone, ...X(2.55, 3.72), FY + 0.36, FY + depth - 0.1, 3.86, 4.18); box(stone, ...X(3.54, 4.3), FY - 0.14, FY + 0.5, 3.87, 4.17)
      if (hi) { const c: P2 = [XC + e * 3.52, FY + 0.2]; tube(stone, [[c[0], c[1], 0], [c[0], c[1], 3.95]], 0.16) }
    }
    if (hi) tube(stone, order1.slice(1, -1).map(([s, t]) => { const k = 0.97; return [XC + (s - XC) * k, FY + 0.2, 4.1 + (t - 4.1) * k] as V3 }), 0.17)
    // the arch stones
    { const o = swell(order1.slice(1, -1), 0.62), i = swell(order1.slice(1, -1), 0.06), e = 0.07; for (let k = 0; k + 1 < o.length; k++) { quad(tuff, front(...i[k], e), front(...o[k], e), front(...o[k + 1], e), front(...i[k + 1], e)); quad(tuff, front(...o[k], e), front(...o[k], 0), front(...o[k + 1], 0), front(...o[k + 1], e)); quad(tuff, front(...i[k], 0), front(...i[k], e), front(...i[k + 1], e), front(...i[k + 1], 0)) }
      for (const [k, r] of [[0, 1], [o.length - 1, 0]]) { const p = i[k], q = o[k]; if (r) quad(tuff, front(...p, 0), front(...q, 0), front(...q, e), front(...p, e)); else quad(tuff, front(...q, 0), front(...p, 0), front(...p, e), front(...q, e)) } }
  }
  // the passage: vault and side walls, the town arch
  const TY = 6.6, TU = 6.4, town = wall([0, TY], [-1, TY]), townU = wall([0, TU], [-1, TU]) // here s = -x
  const arch = gateway(-XC, 3.04, 4.1, 3.01, na)
  {
    const y0 = FY + 1.75, y1 = TY - 1.3
    for (let i = 0; i + 1 < cave.length; i++) { const [a, b] = [cave[i], cave[i + 1]]; quad(i === 0 || i + 2 === cave.length ? stone : brick, [a[0], y1, a[1]], [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]]) }
    rim(stone, town, arch, -1.3, 0, true, true); horseshoe(stone, (s, t, d) => [s, y1 - d, t], cave, mirror(arch))
    for (const e of [-1, 1]) { const X = (a: number, b: number): P2 => (e > 0 ? [XC + a, XC + b] : [XC - b, XC - a]); box(stone, ...X(2.94, 3.62), TY - 1.2, TY + 0.12, 3.84, 4.12) }
    { // arch stones
      const i = arch.slice(1, -1), o = swell(i, 0.4), e = 0.08; for (let k = 0; k + 1 < o.length; k++) { quad(tuff, town(...i[k], e), town(...o[k], e), town(...o[k + 1], e), town(...i[k + 1], e)); quad(tuff, town(...o[k], e), town(...o[k], 0), town(...o[k + 1], 0), town(...o[k + 1], e)); quad(tuff, town(...i[k], 0), town(...i[k], e), town(...i[k + 1], e), town(...i[k + 1], 0)) }
    }
    // the portcullis
    const y = y0 + 0.2, top = (x: number) => 4.1 + 3.5 * Math.sqrt(Math.max(0, 1 - ((x - XC) / 3.4) ** 2)) + 0.05, dx = hi ? 0.345 : 0.69, m = hi ? 8 : 4, w = hi ? 0.075 : 0.11
    for (let i = -m; i <= m; i++) {
      const x = XC + i * dx; if (Math.abs(x - XC) > 2.95) continue
      const g = wall([x, y - 0.06], [x + 1, y - 0.06]), tip: V3 = [x, y, 5]
      if (!hi) { const z = top(x); poly(dark, g, [[0, 5], [w, 5.4], [w, z], [-w, z], [-w, 5.4]], -0.06); poly(dark, (s, t) => g(-s, t, -0.06), [[0, 5], [w, 5.4], [w, z], [-w, z], [-w, 5.4]]); continue } // two faces back to back
      bar(dark, g, -w, w, 5.4, top(x), -0.12, 0, 'bt', 'k')
      const q: V3[] = [[x - w, y - 0.06, 5.4], [x + w, y - 0.06, 5.4], [x + w, y + 0.06, 5.4], [x - w, y + 0.06, 5.4]]; for (let k = 0; k < 4; k++) dark.tri(q[(k + 1) % 4], q[k], tip)
    }
    box(dark, XC - 2.95, XC + 2.95, y - 0.13, y + 0.13, 5.92, 6.24)
  }

  // ================ the town side
  const W0 = -8.1, W1 = 7.4, ZS = 8
  {
    pierced(stone, town, -W1, -W0, 0, ZS - 0.1, [], 2, 0, [], arch)
    // the string and the step above it
    quad(stone, town(-W1, ZS - 0.1, 0), town(-W0, ZS - 0.1, 0), town(-W0, ZS - 0.04, 0.12), town(-W1, ZS - 0.04, 0.12)); rect(stone, town, -W1, -W0, ZS - 0.04, ZS + 0.06, 0.12); quad(stone, town(-W1, ZS + 0.06, 0.12), town(-W0, ZS + 0.06, 0.12), townU(-W0, ZS + 0.2, 0), townU(-W1, ZS + 0.2, 0))
    for (const s of [-W1, -W0]) { const q: V3[] = [town(s, ZS - 0.1, 0), town(s, ZS - 0.04, 0.12), town(s, ZS + 0.06, 0.12), townU(s, ZS + 0.2, 0), townU(s, ZS - 0.1, 0)]; for (let k = 1; k < 4; k++) if (s > 0) stone.tri(q[0], q[k + 1], q[k]); else stone.tri(q[0], q[k], q[k + 1]) }
    // boulders to the left of the gate, corner stones, the ledge over them
    rows(town, -W1 + 1.0, -4.3, 0.1, 3.95); bar(stone, town, -W1, -3.72, 4.04, 4.22, 0, 0.12, 'r')
    if (hi) for (let i = 0; i < 19; i++) { const w = i % 2 ? 0.95 : 0.6; bar(tuff, town, -W1, -W1 + w, 0.12 + i * 0.41 + (i > 9 ? 0.08 : 0), 0.46 + i * 0.41 + (i > 9 ? 0.08 : 0), 0, 0.07) }
    // round-headed door over the stairs
    const niche: Hole = { a: 5.6, b: 7.26, t0: 3.5, t1: 6.6, rise: 0.83 }, leaf: Hole = { a: 5.92, b: 6.98, t0: 3.5, t1: 5.75 }
    { const o = outline(niche, N), e = 0.1; for (let k = 1; k < o.length; k++) { const j = (k + 1) % o.length, g = grow(o, 0.32); quad(tuff, town(...g[k], e), town(...g[j], e), town(...o[j], e), town(...o[k], e)) } rim(tuff, town, grow(o, 0.32), 0, e); rim(tuff, town, o, 0, e, true) }
    poly(tuff, town, outline(niche, N), 0.03 + 0.03); bar(dark, town, leaf.a, leaf.b, leaf.t0, leaf.t1, 0.06, 0.13, 'b'); if (hi) for (const s of [6.18, 6.72]) bar(win, town, s - 0.17, s + 0.17, 4.75, 5.55, 0.13, 0.2)
  }
  // openings of the upper town side
  const up: Hole[] = [-3.4, -1.11, 1.25, 3.53].map((s) => ({ a: s - 0.45, b: s + 0.45, t0: 19.66, t1: 21.92, rise: 0.45 })), lo: Hole[] = [-3.42, -1.15, 1.3, 3.56].map((s) => ({ a: s - 0.45, b: s + 0.45, t0: 14.15, t1: 16.4, rise: 0.45 }))
  const big: Hole[] = [[-3.76, -1.78], [2.17, 4.13]].map(([a, b]) => ({ a, b, t0: 8.97, t1: 12.1, rise: 0.99 })), side: Hole[] = [[-6.2, -5.46], [6.02, 6.76]].map(([a, b]) => ({ a, b, t0: 8.95, t1: 10.85, rise: 0.37 }))
  const eastLoft: Hole = { a: -5.88, b: -5.24, t0: 14.15, t1: 15.2 }, westLoft: Hole = { a: 6.1, b: 6.72, t0: 14.25, t1: 15.25 }
  const ZT = 25.2, EV = 15.4, BE = 12.7, BW = 13.5
  {
    pierced(tuff, townU, -5.15, 5.35, ZS + 0.2, ZT, [...up, ...lo, ...big], N); pierced(tuff, townU, -W1, -5.15, ZS + 0.2, BE, [side[0]], N); pierced(tuff, townU, 5.35, -W0, ZS + 0.2, BW, [side[1]], N)
    pierced(brick, townU, -W1, -5.15, BE, EV, [eastLoft], 2); pierced(brick, townU, 5.35, -W0, BW, EV, [westLoft], 2)
    for (const h of [...up, ...lo]) { pane(tuff, townU, h, 0.4, win); glazing(townU, h, 0.4, [h.t0 + 1.65, h.t0 + 0.55, h.t0 + 1.1]); bar(dark, townU, h.a - 0.04, h.b + 0.04, h.t0 - 0.16, h.t0, 0, 0.08) }
    for (const h of side) { pane(tuff, townU, h, 0.4, win); glazing(townU, h, 0.4, [h.t0 + 1.4]); if (hi) bar(stone, townU, h.a - 0.04, h.b + 0.04, h.t0 - 0.18, h.t0, 0, 0.08) }
    for (const h of [eastLoft, westLoft]) { pane(dark, townU, h, 0.3, win); if (hi) { bar(stone, townU, h.a - 0.12, h.b + 0.12, h.t0 - 0.14, h.t0, 0, 0.12); frameIn(townU, h, 0.3) } }
    for (const h of big) { // a cross window under a walled-up arch
      pane(tuff, townU, h, 0.16, null); const d = -0.16, m = (h.a + h.b) / 2, L: Hole[] = [[h.a + 0.1, m - 0.1, 0, 1.34], [m + 0.1, h.b - 0.1, 0, 1.34], [h.a + 0.1, m - 0.1, 1.48, 2.03], [m + 0.1, h.b - 0.1, 1.48, 2.03]].map(([a, b, x, y]) => ({ a, b, t0: h.t0 + x, t1: h.t0 + y })), ts = h.t0 + 2.12
      pierced(stone, townU, h.a, h.b, h.t0, ts, L, 2, d); poly(tuff, townU, [[h.a, ts], [h.b, ts], ...headOf(h, N)], d); for (const l of L) { pane(stone, townU, l, 0.26, win, d); if (hi) frameIn((s, t, x) => townU(s, t, x + d), l, 0.26) }
      bar(stone, townU, h.a - 0.1, h.b + 0.1, h.t0 - 0.16, h.t0, 0, 0.12)
    }
    if (hi) for (const h of [...up, ...lo, ...big]) archStones(townU, h, h.b - h.a > 1 ? 0.34 : 0.22)
    patch(townU, -1.6, 23.9, 3, 1, 9); patch(townU, 2.6, 23.4, 3, 1.6, 12); patch(townU, -2, 18.2, 4, 1.5, 7); patch(townU, 5.5, 12.8, 0.6, 1, 4)
    // rainwater pipe, and the hoist
    if (hi) { bar(dark, townU, 4.3, 4.72, 24.1, 24.6, 0, 0.3); bar(dark, townU, 4.44, 4.58, ZS + 0.12, 24.1, -0.02, 0.16); bar(dark, town, 4.44, 4.58, 0, ZS + 0.2, 0.13, 0.27, 'b', 'k')
      bar(dark, townU, -0.7, -0.54, 24.35, 24.5, -0.1, 1.9, '', 'k'); tube(dark, [townU(-0.62, 23.2, -0.05), townU(-0.62, 24.4, 1.0)], 0.05); bar(dark, townU, -0.78, -0.46, 23, 23.35, 0, 0.1) }
  }

  // ================ the sides of the base and of the lofts over them
  const westW = wall([W0, TY], [X0, FY]), eastW = wall([X1, FY], [W1, TY]), LW = len2([W0, TY], [X0, FY]), LE = len2([X1, FY], [W1, TY]) // s from the town on the west, from the field on the east
  const yE = (y: number) => y - FY, yW = (y: number) => TY - y
  {
    const lofts = [-1.2, 0.68, 2.76, 4.93], u0 = TY - TU
    const gate: Hole = { a: yE(-4), b: yE(-1.65), t0: 0, t1: 2.3, rise: 0.3 }, blind: Hole = { a: yE(0), b: yE(2.95), t0: 0, t1: 5.6, rise: 1.4 }, tall: Hole = { a: yE(0.95), b: yE(1.85), t0: 8.45, t1: 11, rise: 0.45 }, square: Hole = { a: yE(-2.85), b: yE(-2.2), t0: 7.9, t1: 8.9 }, slit: Hole = { a: yE(-1.62), b: yE(-1.42), t0: 10.5, t1: 11.3 }
    const eb = lofts.map((y): Hole => ({ a: yE(y) - 0.3, b: yE(y) + 0.3, t0: 14.2, t1: 15.25 })), wb = lofts.map((y): Hole => ({ a: yW(y) - 0.3, b: yW(y) + 0.3, t0: 14.2, t1: 15.25 }))
    pierced(stone, eastW, 0, LE, 0, ZS, [gate, blind, { ...square, t1: ZS }], hi ? 8 : 5)
    pierced(stone, eastW, 0, LE - u0, ZS, ZB, [{ ...square, t0: ZS }, { ...tall, t1: ZB, rise: 0 }], N); pierced(stone, eastW, yE(-2.2), LE - u0, ZB, BE, [{ ...tall, t0: ZB }, slit], N); pierced(brick, eastW, yE(-2.2), LE - u0, BE, EV, eb, 2)
    pane(dark, eastW, gate, 0.35, dark); pane(stone, eastW, blind, 0.16, tuff, 0, hi ? 8 : 5); pane(stone, eastW, tall, 0.16, tuff); pane(dark, eastW, square, 0.35, win); pane(stone, eastW, slit, 0.3, dark)
    const wick: Hole = { a: yW(-0.7), b: yW(-0.95), t0: 8.2, t1: 9.2 }, sq: Hole = { a: yW(-0.95), b: yW(-1.4), t0: 11.8, t1: 12.75 }
    pierced(stone, westW, 0, LW, 0, ZS, [], 2); pierced(tuff, westW, u0, LW, ZS, ZB, [wick], 2); pierced(tuff, westW, u0, yW(-2.5), ZB, BW, [sq], 2); pierced(brick, westW, u0, yW(-2.5), BW, EV, wb, 2)
    for (const h of [wick, sq]) pane(tuff, westW, h, 0.35, dark)
    for (const [f, hs] of [[eastW, eb], [westW, wb]] as [Surf, Hole[]][]) for (const h of hs) { pane(dark, f, h, 0.3, win); if (hi) { bar(stone, f, h.a - 0.12, h.b + 0.12, h.t0 - 0.14, h.t0, 0, 0.12); frameIn(f, h, 0.3) } }
    if (hi) {
      { const o = headOf(gate, 8), e = 0.07, g = headOf({ a: gate.a - 0.1, b: gate.b + 0.1, t0: 0, t1: 3.1, rise: 0.75 }, 8); for (let k = 0; k < 8; k++) { quad(tuff, eastW(...o[k], e), eastW(...g[k], e), eastW(...g[k + 1], e), eastW(...o[k + 1], e)); quad(tuff, eastW(...g[k], e), eastW(...g[k], 0), eastW(...g[k + 1], 0), eastW(...g[k + 1], e)); quad(tuff, eastW(...o[k], 0), eastW(...o[k], e), eastW(...o[k + 1], e), eastW(...o[k + 1], 0)) } const a = o[0], b = g[0], c = o[8], d = g[8]; quad(tuff, eastW(...a, 0), eastW(...b, 0), eastW(...b, e), eastW(...a, e)); quad(tuff, eastW(...d, 0), eastW(...c, 0), eastW(...c, e), eastW(...d, e)) }
      bar(stone, eastW, (gate.a + gate.b) / 2 - 0.05, (gate.a + gate.b) / 2 + 0.05, 0, 2.24, -0.35, -0.28, 'bt')
      archStones(eastW, tall, 0.2); archStones(eastW, blind, 0.32)
      rustic(eastW, 0, 1.3, 0.2, 9.6); rustic(westW, LW - 1.9, LW, 1.2, 9.6)
    }
    bar(dark, eastW, yE(1.5), yE(2.75), 0, 2.4, -0.16, -0.09, 'b') // the small door in the blind arch
    const keep = clear([{ ...gate, t1: 3.2 }, blind, square, { a: yE(-3), b: yE(-1.2), t0: 5.7, t1: 8.2 }], 0.22)
    rows(eastW, 1.55, yE(-0.1), 0.15, 6.6, keep); rows(eastW, yE(3.3), LE - 1.0, 0.15, 3.9)
    rows(westW, yW(-0.95), LW - 2.05, 1.6, 9.4, (a, b, z0) => rnd() > (z0 > 5.6 && z0 < 6.6 ? 0.9 : 0.12))
    // stone trough on brackets below the square window
    { const a = yE(-2.95), b = yE(-1.35); bar(stone, eastW, a, b, 7.0, 7.9, 0, 0.75); bar(dark, eastW, a - 0.06, b + 0.06, 7.9, 8.0, 0, 0.82); for (const s of [a + 0.05, b - 0.4]) { const q: V3[] = [eastW(s, 6.1, 0), eastW(s, 7, 0), eastW(s, 7, 0.7), eastW(s, 6.7, 0.6)], k = q.map((v, i) => eastW(s + 0.35, [6.1, 7, 7, 6.7][i], [0, 0, 0.7, 0.6][i])); quad(dark, q[0], q[3], q[2], q[1]); quad(dark, k[0], k[1], k[2], k[3]); quad(dark, q[0], k[0], k[3], q[3]); quad(dark, q[3], k[3], k[2], q[2]) } }
    // stub of the string course, and a beam end, beside each turret
    bar(dark, westW, yW(0.1), yW(-1.95), BW - 0.02, BW + 0.16, 0, 0.12); bar(dark, eastW, yE(-1.95), yE(-0.6), BW - 0.02, BW + 0.16, 0, 0.12)
    if (hi) { bar(dark, eastW, yE(-0.95), yE(-0.75), 12.85, 13.1, 0, 0.9); bar(dark, westW, yW(-0.75), yW(-0.95), 12.85, 13.1, 0, 0.9) }
    // the top of the base in front of the tower
    poly(stone, flat(ZB), [[X0, FY], [X1, FY], [X1 + 0.05, -2], [5, -2], [5, -3.6], [2.4, -6.4], [-2.8, -6.4], [-5.2, -3.6], [-5.2, -2], [X0 - 0.1, -2]])
  }

  // ================ the tower above the base
  {
    const L = TOWER.map((p, i) => len2(p, TOWER[(i + 1) % 6])), S = TOWER.map((p, i) => wall(p, TOWER[(i + 1) % 6]))
    const turn = TOWER.map((p, i) => { const a = TOWER[(i + 5) % 6], b = TOWER[(i + 1) % 6], x = Math.atan2(b[1] - p[1], b[0] - p[0]) - Math.atan2(p[1] - a[1], p[0] - a[0]); return Math.tan((((x + 9 * Math.PI) % (2 * Math.PI)) - Math.PI) / 2) })
    const s0 = (i: number) => (d: number) => -turn[i] * d, s1 = (i: number) => (d: number) => L[i] + turn[(i + 1) % 6] * d
    const at = (c: number, t0: number, t1: number, w = 0.58): Hole => ({ a: c - w / 2, b: c + w / 2, t0, t1, rise: w / 2 })
    // glazed openings and one or two that are walled up
    const x = (v: number) => v + 2.85, H: [number, Hole, boolean][] = [
      [0, at(x(-1.27), 19.82, 22.05), true], [0, at(x(0.74), 19.82, 22.05), true], [0, at(x(-1.4), 14.35, 16.55, 0.66), true], [0, at(x(0.75), 14.35, 16.55, 0.66), true], [0, at(x(-1.51), 10.55, 12.45, 0.66), true], [0, at(x(0.56), 10.55, 12.45, 0.66), true],
      [1, at(1.95, 19.8, 21.95), true], [5, at(L[5] - 1.95, 19.8, 21.95), true],
      ...[2.15, 4.7, 7.25].map((s): [number, Hole, boolean] => [2, at(s, 19.85, 22.05), true]), ...[2.45, 5, 7.55].map((s): [number, Hole, boolean] => [4, at(s, 19.85, 22.05), true]),
    ]
    for (let i = 0; i < 6; i++) {
      const hs = H.filter((h) => h[0] === i)
      if (i !== 3) pierced(tuff, S[i], 0, L[i], i === 2 || i === 4 ? 14.6 : ZB, ZT, hs.map((h) => h[1]), N)
      for (const [, h, open] of hs) { pane(tuff, S[i], h, open ? 0.4 : 0.2, open ? win : stone); if (open) glazing(S[i], h, 0.4, h.t0 > 12 ? [h.t0 + 1.5, h.t0 + 0.75] : [h.t0 + 0.9], 0.06); if (hi) archStones(S[i], h, 0.2) }
      // string course
      const prof: P2[] = [[0, ZT - 0.03], [0.12, ZT + 0.03], [0.12, ZT + 0.15], [0, ZT + 0.24]]
      for (let k = 0; k < 3; k++) { const [a, z0] = prof[k], [b, z1] = prof[k + 1]; quad(dark, S[i](s0(i)(a), z0, a), S[i](s1(i)(a), z0, a), S[i](s1(i)(b), z1, b), S[i](s0(i)(b), z1, b)) }
      const gaps: P2[] = i === 0 ? [[1.21, 1.93], [3.3, 4.05]] : i === 1 || i === 5 ? [[0.66, 1.36], [2.64, 3.34]] : i === 3 ? [[1.49, 2.2], [3.73, 4.44], [5.99, 6.7], [8.26, 8.98]] : (i === 4 ? [1.22, 3.44, 5.64, 7.88] : [1.29, 3.53, 5.73, 7.95]).map((s) => [s, s + 0.68] as P2)
      parapet(S[i], s0(i), s1(i), gaps, 24.8, ZT, 25.82, 27.05, 27.58, 0.55, tuff, dark)
    }
    patch(S[0], 1.5, 18.6, 3, 1, 6); patch(S[4], 5, 18.9, 6, 0.8, 12); patch(S[2], 5, 19, 6, 0.8, 8); patch(S[5], 1.5, 17.8, 1.5, 2, 5); patch(S[1], 2.6, 18.3, 1.5, 2, 6)
    // roof, the little roof hut and the flagpoles
    poly(dark, flat(24.8), TOWER.map((_, i) => { const p = S[i](s0(i)(-0.5), 0, -0.5); return [p[0], p[1]] as P2 }))
    const c: P2 = [-2.45, -4.1], r = 1.25, oct = (R: number, z: number) => Array.from({ length: 8 }, (_, k): V3 => [c[0] + R * Math.cos((k + 0.5) * 45 * rad), c[1] + R * Math.sin((k + 0.5) * 45 * rad), z]), a = oct(r, 24.8), b = oct(r, 26.35), e = oct(r + 0.16, 26.35), g = oct(r + 0.16, 26.45), tip: V3 = [c[0], c[1], 27.75]
    for (let k = 0; k < 8; k++) { const j = (k + 1) % 8; quad(tuff, a[k], a[j], b[j], b[k]); quad(dark, b[k], b[j], e[j], e[k]); quad(dark, e[k], e[j], g[j], g[k]); dark.tri(g[k], g[j], tip) }
    if (hi) for (const [px, py, z] of [[-0.07, 5.55, 33.3], [0.2, -5.7, 34.4]]) { tube(tuff, [[px, py, 24.7], [px, py, z]], 0.07); tube(dark, [[px, py, z - 0.02], [px, py, z + 0.16]], 0.13) }
  }

  // ================ the balcony over the gate
  {
    const Y = -7.6, z0 = 10.32, z1 = 11.3, w = 0.24, P: P2[] = [[-4.3, -6.45], [-3.4, Y], [2.75, Y], [3.75, -6.45]], q: P2[] = [[-3.98, -6.45], [-3.4 + w * 0.47, Y + w], [2.75 - w * 0.47, Y + w], [3.43, -6.45]]
    const o = (d: number): P2[] => [[P[0][0] - d * 1.3, P[0][1]], [P[1][0] - d * 0.5, Y - d], [P[2][0] + d * 0.5, Y - d], [P[3][0] + d * 1.3, P[3][1]]], i = (d: number): P2[] => [[q[0][0] + d * 1.3, q[0][1]], [q[1][0] + d * 0.5, Y + w + d], [q[2][0] - d * 0.5, Y + w + d], [q[3][0] - d * 1.3, q[3][1]]]
    const T = (p: P2, z: number): V3 => [p[0], p[1], z], strip = (m: Part, a: P2[], za: number, b: P2[], zb: number) => { for (let k = 0; k < 3; k++) quad(m, T(a[k], za), T(a[k + 1], za), T(b[k + 1], zb), T(b[k], zb)) }
    strip(stone, P, z0, P, z1); strip(stone, [...q].reverse(), z0 - 0.02, [...q].reverse(), z1); strip(dark, P, z1, o(0.07), z1); strip(dark, o(0.07), z1, o(0.07), z1 + 0.1); strip(dark, o(0.07), z1 + 0.1, i(0.05), z1 + 0.1); strip(dark, [...i(0.05)].reverse(), z1, [...i(0.05)].reverse(), z1 + 0.1); strip(dark, i(0.05), z1, q, z1)
    // floor slab with its moulding
    strip(dark, o(-0.12), z0 - 0.2, o(0.08), z0 - 0.08); strip(dark, o(0.08), z0 - 0.08, o(0.08), z0); strip(dark, o(0.08), z0, P, z0)
    poly(dark, (s, t, d) => [s, -t, z0 - 0.2 - d], [...o(-0.12)].map(([x, y]) => [x, -y] as P2).reverse()); poly(stone, flat(z0 - 0.02), q)
    for (const x of [-3.18, -1.72, -0.28, 1.13, 2.6]) { // the brackets
      const g: Surf = (s, t, d) => front(x + s, t, d), b = 0.21, v: P2[] = hi ? [[0, 8.62], [0.24, 8.68], [0.3, 9.0], [0.45, 9.1], [0.5, 9.55], [0.72, 9.75], [0.98, 9.95], [1.0, z0 - 0.2]] : [[0, 8.62], [0.3, 8.75], [0.95, z0 - 0.2]]
      for (let k = 0; k + 1 < v.length; k++) { const [d0, t0] = v[k], [d1, t1] = v[k + 1]; quad(dark, g(-b, t0, d0), g(b, t0, d0), g(b, t1, d1), g(-b, t1, d1)); quad(dark, g(b, t0, d0), g(b, t0, 0), g(b, t1, 0), g(b, t1, d1)); quad(dark, g(-b, t0, 0), g(-b, t0, d0), g(-b, t1, d1), g(-b, t1, 0)) }
    }
    if (hi) for (const x of [-3.72, -2.55, -2.15, -1.15, -0.75, 0.25, 0.65, 1.62, 2.05, 3.0]) bar(stone, front, x - 0.13, x + 0.13, 8.66, 8.98, 0, 0.24)
    if (hi) bar(stone, front, -3.9, 3.1, 8.98, 9.1, 0, 0.09)
  }

  // ================ the two turrets on the corners
  for (const e of [1, -1]) {
    const cx = e > 0 ? 4.95 : -5.2, cy = -3.8, r = 3.08, F = drum(cx, cy, r), A = (a: number) => (e > 0 ? a : 180 - a) * rad * r, lo = Math.min(A(-136), A(41)), hiS = Math.max(A(-136), A(41)), step = hi ? 0.54 : 1.3
    const cuts = Array.from({ length: Math.ceil((hiS - lo) / step) - 1 }, (_, i) => lo + ((hiS - lo) * (i + 1)) / Math.ceil((hiS - lo) / step))
    const H = (c: number, w: number, t0: number, t1: number, rise = 0): Hole => ({ a: A(c) - w / 2, b: A(c) + w / 2, t0, t1, rise })
    const ring = (m: Part, prof: P2[]) => { const ss = [lo, ...cuts, hiS]; for (let k = 0; k + 1 < ss.length; k++) for (let j = 0; j + 1 < prof.length; j++) { const [d0, z0] = prof[j], [d1, z1] = prof[j + 1]; quad(m, F(ss[k], z0, d0), F(ss[k + 1], z0, d0), F(ss[k + 1], z1, d1), F(ss[k], z1, d1)) } }
    const Z1 = 13.48, Z2 = 13.68
    // lower storey: door to the balcony, a single and a double window, a low stone-framed loop
    const door = H(-122, 0.95, ZB + 0.09, 13.2, 0.3), one = H(-45, 0.78, 11.1, 13.2, 0.25), two = [-0.42, 0.42].map((o) => { const h = H(0, 0.68, 11.1, 13.2, 0.25); return { ...h, a: h.a + o, b: h.b + o } }), loop = H(-81, 1.35, 10.8, 11.3)
    const thin = (h: Hole) => Array.from({ length: Math.max(0, Math.round((h.b - h.a) / 0.5) - 1) }, (_, i) => h.a + ((h.b - h.a) * (i + 1)) / Math.round((h.b - h.a) / 0.5))
    const inside = (hs: Hole[]) => cuts.filter((c) => !hs.some((h) => c > h.a - 0.16 && c < h.b + 0.16))
    const hs1 = [door, one, ...two, loop]; pierced(brick, F, lo, hiS, ZB, Z1, hs1, N, 0, [...inside(hs1), ...thin(loop)])
    for (const h of hs1) if (h.rise && hi) brick.tri(F(h.a, h.t1, 0), F((h.a + h.b) / 2, h.t1, 0), F(h.b, h.t1, 0)) // the head bulges past the flat wall above it
    for (const h of [one, ...two]) { pane(dark, F, h, 0.28, win); if (hi) { bar(dark, F, h.a, h.b, 12.28, 12.42, -0.28, -0.02, 'lr'); frameIn(F, { ...h, t1: 12.28, rise: 0 }, 0.28) } }
    pane(dark, F, { ...door, t1: 13.2 }, 0.28, dark); if (hi) for (const o of [-0.24, 0, 0.24]) bar(win, F, A(-122) + o - 0.09, A(-122) + o + 0.09, 12.5, 12.98, -0.28, -0.2)
    if (!hi) bar(win, F, A(-122) - 0.36, A(-122) + 0.36, 12.45, 12.98, -0.28, -0.2)
    if (hi) { // quoins round the openings
      frame(dark, F, one, 0.17); frame(dark, F, { a: two[0].a, b: two[1].b, t0: 11.1, t1: 13.24, rise: 0 }, 0.15); frame(dark, F, door, 0.17)
      for (let k = 0; k < 4; k++) for (const h of [one, { ...two[0], b: two[1].b }]) for (const [s, d] of [[h.a - 0.17, -1], [h.b + 0.17, 1]]) bar(dark, F, d < 0 ? s - 0.16 : s, d < 0 ? s : s + 0.16, 11.1 + k * 0.56, 11.36 + k * 0.56, 0, 0.08, d < 0 ? 'r' : 'l')
    }
    const slot = (h: Hole, w: number) => { pierced(stone, (s, t, d) => F(s, t, d - 0.3), h.a, h.b, h.t0, h.t1, [], 2, 0, thin(h)); for (const [s, g] of [[h.a, 1], [h.b, -1]]) { const q: V3[] = [F(s, h.t0, 0), F(s, h.t0, -0.3), F(s, h.t1, -0.3), F(s, h.t1, 0)]; if (g > 0) quad(stone, q[0], q[1], q[2], q[3]); else quad(stone, q[1], q[0], q[3], q[2]) }
      const n = Math.max(1, Math.round((h.b - h.a) / 0.5)); for (let k = 0; k < n; k++) { const a = h.a + ((h.b - h.a) * k) / n, b = h.a + ((h.b - h.a) * (k + 1)) / n; quad(stone, F(a, h.t0, 0), F(b, h.t0, 0), F(b, h.t0, -0.3), F(a, h.t0, -0.3)); quad(stone, F(a, h.t1, -0.3), F(b, h.t1, -0.3), F(b, h.t1, 0), F(a, h.t1, 0)) }
      if (!hi) return
      const d = 0.09; bar(stone, F, h.a - w, h.b + w, h.t0 - w, h.t0, 0, d, '', '', n); bar(stone, F, h.a - w, h.b + w, h.t1, h.t1 + w, 0, d, '', '', n); bar(stone, F, h.a - w, h.a, h.t0, h.t1, 0, d, 'bt'); bar(stone, F, h.b, h.b + w, h.t0, h.t1, 0, d, 'bt') }
    slot(loop, 0.17)
    // upper storey under the eaves: tall openings and small loops in turn
    const tall = [-99, -61, -23, 11].map((a) => H(a, 0.56, 14.42, 15.25)), loops = [-118, -80, -42, -6, 27].map((a) => H(a, 0.62, 14.4, 14.76)), hs2 = [...tall, ...(hi ? loops : [])]
    pierced(brick, F, lo, hiS, Z2, 15.55, hs2, 2, 0, inside(hs2))
    for (const h of tall) { pane(dark, F, h, 0.3, win); if (hi) { bar(stone, F, h.a - 0.12, h.b + 0.12, h.t0 - 0.1, h.t0 + 0.07, 0, 0.1); for (const [a, b] of [[h.a - 0.14, h.a], [h.b, h.b + 0.14]]) bar(stone, F, a, b, h.t0, h.t1, 0, 0.08, 'b') } }
    if (hi) for (const h of loops) slot(h, 0.12)
    // string course and corbel
    ring(dark, [[0, Z1 - 0.04], [0.12, Z1 + 0.02], [0.12, Z2 - 0.06], [0, Z2 + 0.04]])
    ring(dark, hi ? [[-0.48, 8.95], [-0.36, 9.2], [-0.08, 9.6], [0.05, 9.88], [0.05, 9.95], [0.17, 10.02], [0.17, 10.2], [0, 10.4]] : [[-0.48, 8.95], [0, 9.75], [0.17, 10.02], [0.17, 10.2], [0, 10.4]])
    if (hi) for (let a = -118; a < 36; a += 7.5) { if (a > -65 && a < -30) continue; const s = A(a), m: Surf = (x, t, k) => F(s + x, t, k); const q: P2[] = [[-0.3, 9.2], [-0.02, 9.6], [0.11, 9.86]]; for (let k = 0; k < 2; k++) quad(dark, m(-0.09, q[k][1], q[k][0]), m(0.09, q[k][1], q[k][0]), m(0.09, q[k + 1][1], q[k + 1][0]), m(-0.09, q[k + 1][1], q[k + 1][0])); quad(dark, m(-0.09, 9.2, -0.42), m(0.09, 9.2, -0.42), m(0.09, 9.2, -0.3), m(-0.09, 9.2, -0.3)); quad(dark, m(-0.09, 9.86, 0.11), m(0.09, 9.86, 0.11), m(0.09, 9.86, -0.05), m(-0.09, 9.86, -0.05))
      for (const g of [-1, 1]) for (let k = 0; k < 2; k++) { const v: V3[] = [m(g * 0.09, q[k][1], q[k][0]), m(g * 0.09, q[k][1], q[k][0] - 0.25), m(g * 0.09, q[k + 1][1], q[k + 1][0] - 0.25), m(g * 0.09, q[k + 1][1], q[k + 1][0])]; if (g > 0) quad(dark, v[0], v[1], v[2], v[3]); else quad(dark, v[1], v[0], v[3], v[2]) } }
    // the corner of the base, with its small sloping cap
    { const kx = e > 0 ? X1 : X0, M = (x: number, y: number, z: number): V3 => [kx + e * x, y, z], face = (...q: V3[]) => { const p = e > 0 ? q : [...q].reverse(); for (let k = 1; k + 1 < p.length; k++) stone.tri(p[0], p[k], p[k + 1]) }
      const o = 0.1, a = M(-1.05, FY - o, ZB), b = M(o, FY - o, ZB), c = M(o, -5.4, ZB), z = 0.12, u = (p: V3): V3 => [p[0], p[1], p[2] + z], tip = M(-0.45, -5.95, ZB + 0.55)
      face(a, b, u(b), u(a)); face(b, c, u(c), u(b)); face(u(a), u(b), tip); face(u(b), u(c), tip); face(M(-1.05, FY + 0.1, ZB), M(-0.1, FY + 0.1, ZB), b, a); face(M(-0.1, FY + 0.1, ZB), M(-0.1, -5.4, ZB), c, b); face(M(-1.05, FY + 0.1, ZB), a, u(a), tip); face(c, M(-0.1, -5.4, ZB), tip, u(c)) }

    // ---- roof: a lean-to along the tower that turns into a faceted cone over the turret
    const wx = e > 0 ? 5.15 : -5.35, ex = e > 0 ? W1 : W0, R = 3.44, Q = (a: number): P2 => [cx + e * R * Math.cos(a * rad), cy + R * Math.sin(a * rad)], px = (d: number) => ex + e * d
    const eave: P2[] = [[px(0.32), TU + 0.28], [px(0.32), -1.75], Q(18), Q(-22), Q(-61), Q(-100), Q(-136)], zE = 15.32, th = 0.14, top: V3 = [cx + e * 0.75, -4.2, 18.78], R0: V3 = [wx, TU + 0.28, 17.7], Rm: V3 = [wx, -2.35, 17.7], Rc: V3 = [wx - e * 0.03, -3.47, 18.6]
    const up3 = (p: P2, z = zE + th): V3 => [p[0], p[1], z], tri = (m: Part, a: V3, b: V3, c: V3) => (e > 0 ? m.tri(a, c, b) : m.tri(a, b, c)), qd = (m: Part, a: V3, b: V3, c: V3, d: V3) => { tri(m, a, b, c); tri(m, a, c, d) }
    // wound for the east side seen from above when read against the clock
    qd(dark, up3(eave[0]), up3(eave[1]), Rm, R0); tri(dark, up3(eave[1]), top, Rm); tri(dark, Rm, top, Rc)
    for (let k = 1; k + 1 < eave.length; k++) tri(dark, up3(eave[k]), up3(eave[k + 1]), top)
    tri(dark, up3(eave[6]), Rc, top)
    for (let k = 0; k + 1 < eave.length; k++) { const a = eave[k], b = eave[k + 1]; qd(dark, up3(a, zE), up3(b, zE), up3(b), up3(a)) } // fascia
    { const ev = eave.map((p, i): P2 => (i ? p : [p[0], p[1] - 0.1])), wl: P2[] = [[ex - e * 0.4, TU + 0.18], [ex - e * 0.4, -1.75], ...[18, -22, -61, -100, -136].map((a): P2 => [cx + e * 3.0 * Math.cos(a * rad), cy + 3.0 * Math.sin(a * rad)])]; for (let k = 0; k + 1 < eave.length; k++) qd(dark, up3(wl[k], zE), up3(wl[k + 1], zE), up3(ev[k + 1], zE), up3(ev[k], zE)) }
    { // the boarded gable to the town
      const y = TU + 0.28, g = (d: number): V3[] => [[px(0.32), y - d, zE], [px(0.32), y - d, zE + th], [wx, y - d, 17.7], [wx, y - d, zE]], q = g(0.1), v = g(0); qd(dark, v[0], q[0], q[1], v[1]); quad(dark, ...(e > 0 ? [q[0], q[3], q[2], q[1]] : [q[0], q[1], q[2], q[3]]) as [V3, V3, V3, V3])
      qd(dark, v[2], q[2], q[1], v[1]); const u: V3[] = [[px(0.32), y - 0.1, zE], [wx, y - 0.1, zE], [wx, TU - 0.05, zE], [px(0.32), TU - 0.05, zE]]; quad(dark, ...(e > 0 ? [u[1], u[0], u[3], u[2]] : u) as [V3, V3, V3, V3])
      const yw = hi ? y : y - 0.1, w: V3[] = [[wx, yw, zE], [wx, TU, zE], [wx, TU, 17.7], [wx, yw, 17.7]]; qd(dark, w[3], w[2], w[1], w[0])
      if (hi) for (let k = 1; k < 9; k++) { const x = wx + e * (0.27 * k), h = zE + th + ((17.7 - zE - th) * (Math.abs(px(0.32) - x))) / Math.abs(px(0.32) - wx); bar(stone, wall([x, y - 0.1], [x - 1, y - 0.1]), -0.03, 0.03, zE + 0.05, h - 0.12, 0, 0.06) }
    }
    if (hi && e > 0) box(brick, 6.1, 6.75, -0.95, -0.4, 16.4, 18.25), box(dark, 6.02, 6.83, -1.03, -0.32, 18.25, 18.36)
  }

  // ================ the hall on the west side, against the city wall
  const TZ = 3.6 // the terrace it stands on
  {
    const xW = -13.25, yN = 6.36, y0 = 1.1, nF = wall([0, yN], [-1, yN]), wF = wall([xW, yN], [xW, yN - 1]), sl = 0.86, zAt = (x: number) => 9.15 + sl * (x - xW), xp = -10.3, zp = zAt(xp)
    const door: Hole = { a: 8.86, b: 9.5, t0: TZ - 0.1, t1: 5.95, rise: 0.32 }, lo: Hole = { a: 11.25, b: 11.83, t0: 4.25, t1: 5.9, rise: 0.29 }, hs: Hole[] = [door, lo, ...[9.14, 11, 11.9].map((s): Hole => ({ a: s - 0.27, b: s + 0.27, t0: 7.2, t1: 8.8, rise: 0.27 }))], slits: Hole[] = hi ? [9.3, 9.65].map((s) => ({ a: s - 0.07, b: s + 0.07, t0: 10.3, t1: 10.8 })) : []
    pierced(tuff, nF, 8, -xW, 0, zAt(xW), hs, N); pierced(tuff, nF, 8, -xp, zAt(xW), zp, slits, 2); tuff.tri(nF(-xp, zAt(xW), 0), nF(-xW, zAt(xW), 0), nF(-xp, zp, 0))
    for (const h of slits) pane(tuff, nF, h, 0.2, dark)
    for (const h of hs) { pane(tuff, nF, h, 0.3, h === door ? dark : win); if (h !== door) glazing(nF, h, 0.3, [h.t0 + 1.1], 0.06); if (hi) archStones(nF, h, 0.18) }
    const w: Hole = { a: 2.9, b: 3.4, t0: 7, t1: 8, rise: 0.25 }; pierced(tuff, wF, 0, yN - y0, 0, zAt(xW), [w], N); pane(tuff, wF, w, 0.3, win); patch(wF, 1.3, 7.2, 1.8, 3, 22); if (hi) bar(stone, wF, 0, 4.4, 9.0, 9.15, 0, 0.12, '')
    // roof: one slope to the west, hipped at both ends
    const o = 0.32, yS = (x: number) => 1.02 - 0.1466 * (x + 13.87), x1 = -8.02, za = zAt(xW - o) + 0.16, A: V3 = [xW - o, yN + 0.2, za], B: V3 = [xp, yN + 0.2, zp + 0.16], C: V3 = [x1, yN + 0.2, zp + 0.16], D: V3 = [x1, 4.35, zAt(x1) + 0.16], E: V3 = [x1, 2.1, zAt(x1) + 0.16], G: V3 = [x1, yS(x1), 10.4], K: V3 = [xp, yS(xp), 10.4], M: V3 = [xW - o, yS(xW - o), za], dn = (p: V3): V3 => [p[0], p[1], p[2] - 0.16]
    quad(dark, D, A, M, E); dark.tri(D, B, A); dark.tri(D, C, B); dark.tri(E, M, K); dark.tri(E, K, G)
    for (const [a, b] of [[A, M], [B, A], [C, B], [M, K], [K, G]] as [V3, V3][]) quad(dark, dn(a), dn(b), b, a)
    const wl = (x: number, y: number, z: number): V3 => [x, y, z], ip = 0.05
    quad(dark, dn(M), dn(A), wl(xW + ip, yN + 0.2, zAt(xW + ip)), wl(xW + ip, yS(xW), zAt(xW + ip))); quad(dark, dn(A), dn(B), wl(xp, yN - ip, zp), wl(xW - o, yN - ip, zAt(xW - o))); quad(dark, dn(B), dn(C), wl(x1, yN - ip, zp), wl(xp, yN - ip, zp))
    box(dark, -13.0, -12.2, 2.0, 2.7, 9.6, 10.75); if (hi) tube(dark, [[-12.6, 2.35, 10.7], [-12.6, 2.35, 11.7]], 0.12)
  }

  // ================ what is left of the city wall
  const Q0: P2 = [-26.9, 5.75], Q1: P2 = [-13.87, 0.34], Q2: P2 = [-7.8, -0.55], f1 = wall(Q0, Q1), f2 = wall(Q1, Q2), L1 = len2(Q0, Q1), L2 = len2(Q1, Q2), ZW = 9.8, TH = 2.88
  {
    const c = 5.4, zc = 1.97, ro = 3.55, ri = 2.65, c2 = 13.35
    // the broken end steps back as it rises
    const f1b: Surf = (s, t, d) => f1(-s, t, -TH - d), end = 1.5
    for (const [a, z0, z1] of [[0, 0, 5.3], [0.45, 5.3, 7.7], [0.95, 7.7, 9.45]]) bar(stone, f1, a, end, z0, z1, -TH, 0, 'rb', 'k')
    rect(stone, (s, t, d) => f1(end - d, t, s - TH), 0, TH, 9.45, ZW)
    rect(stone, f1, end, L1, 0, 8.95); rect(tuff, f1, end, L1, 8.95, ZW)
    if (hi) for (let i = 0; i < 46; i++) { // rough ends of the old stones; two grids, so that no two faces share a plane
      const old = rnd() < 0.55, q = (v: number, g: number) => Math.round(v / g) * g + (old ? g / 2 : 0), t = q(0.9 + rnd() * 8.1, 0.2), w = 0.3 + 0.16 * Math.floor(rnd() * 4), h = rnd() < 0.5 ? 0.2 : 0.4, s = q(0.1 + rnd() * (TH - w - 0.3), 0.16), a = t + h < 5.2 ? 0 : t > 5.3 && t + h < 7.6 ? 0.45 : t > 7.7 && t + h < 9.4 ? 0.95 : -1
      if (a >= 0) bar(old ? dark : tuff, (x, z, d) => f1(a - d, z, x - TH), s, s + w, t, t + h, 0, old ? 0.13 : 0.23)
    }
    // its town side, with one of the old arches
    const kB = 10.05, nicheB: Hole = { a: -8.3, b: -3.7, t0: 3.6, t1: 8.2, rise: 2.3 }
    pierced(stone, f1b, -kB, -end, 0, ZW, [nicheB], hi ? 10 : 5); pane(stone, f1b, nicheB, 1.3, stone, 0, hi ? 10 : 5); if (hi) archStones(f1b, nicheB, 0.35); { rows(f1b, -3.3, -end, TZ + 0.2, 8.6); rows(f1b, -kB + 0.1, -8.75, TZ + 0.2, 6) }
    { const a = f1(kB, 0, -TH), b = f1(12.1, 0, -1.64), k = f1(L1, 0, -1.64), g = wall([b[0], b[1]], [a[0], a[1]]), h = wall([k[0], k[1]], [b[0], b[1]]); rect(stone, g, 0, Math.hypot(a[0] - b[0], a[1] - b[1]), 0, ZW); rect(stone, h, 0, L1 - 12.1, 0, ZW) }
    const topF: Surf = (s, t, d) => f1(s, ZW + d, -t); poly(stone, topF, [[end, 0], [L1, 0], [L1, 1.64], [12.1, 1.64], [kB, TH], [end, TH]])
    poly(stone, (s, t, d) => f2(s, ZW + d, -t), [[0, 0], [L2, 0], [L2, 1.7], [0, 1.7]]); rect(stone, (s, t, d) => f2(L2 - s, t, -1.7 - d), 0, L2, 0, ZW)
    // field side: boulders, the outlines of two arches, loops
    const inRing = (s: number, z: number, m: number, a: number) => { const q = Math.hypot(s - m, z - zc); return q < ro + a && q > ri - a }
    const okay = (a: number, b: number, z0: number, z1: number) => { const lim = z0 > 7.4 ? 13.75 : z0 > 6.4 ? 13.1 : z0 > 5 ? 12.4 : 14; if (b > lim) return false
      for (const m of [c, c2]) for (const s of [a, (a + b) / 2, b]) for (const z of [z0, z1]) if (inRing(s, z, m, 0.02)) return false
      if ((a + b) / 2 > 10.3 && z0 < 5.3 && Math.hypot((a + b) / 2 - c2, z0 - zc) < ri) return false
      return !(a < 5.9 && b > 4.7 && z1 > 6 && z0 < 7.2) && !(a < 12.95 && b > 12.15 && z1 > 6.1 && z0 < 7.15) }
    rows(f1, 0.9, 14, 2.6, 8.85, okay)
    const ringAt = (m: number, a0: number, a1: number) => { const n = Math.round(((a1 - a0) / 180) * (hi ? 22 : 10)), e = 0.07, V = (r: number, k: number): P2 => { const a = (a0 + ((a1 - a0) * k) / n) * rad; return [m + r * Math.cos(a), zc + r * Math.sin(a)] }
      for (let k = 0; k < n; k++) { const [i0, i1, o0, o1] = [V(ri, k), V(ri, k + 1), V(ro, k), V(ro, k + 1)]; quad(tuff, f1(...i0, e), f1(...o0, e), f1(...o1, e), f1(...i1, e)); quad(tuff, f1(...o0, e), f1(...o0, 0), f1(...o1, 0), f1(...o1, e)); quad(tuff, f1(...i0, 0), f1(...i0, e), f1(...i1, e), f1(...i1, 0)) }
      const a = V(ri, 0), b = V(ro, 0), x = V(ri, n), y = V(ro, n); quad(tuff, f1(...a, 0), f1(...b, 0), f1(...b, e), f1(...a, e)); quad(tuff, f1(...y, 0), f1(...x, 0), f1(...x, e), f1(...y, e)) }
    ringAt(c, 5, 175); ringAt(c2, 100, 175)
    for (const s of [5.3, 12.55]) { bar(dark, f1, s - 0.4, s - 0.08, 6.15, 7.05, 0, 0.1); bar(dark, f1, s + 0.08, s + 0.4, 6.15, 7.05, 0, 0.1); if (hi) bar(dark, f1, s - 0.55, s + 0.5, 7.08, 7.3, 0, 0.12) }
    // the stretch next to the gate, rebuilt in smooth stone
    const lancet: Hole = { a: 2.95, b: 3.39, t0: 6, t1: 7.2, rise: 0.22 }
    rect(stone, f2, 0, L2, 0, 5.5); pierced(tuff, f2, 0, L2, 5.5, ZW, [lancet], N); pane(tuff, f2, lancet, 0.35, win); if (hi) frame(tuff, f2, lancet, 0.2, 0.14)
    rows(f2, 0.1, L2 - 0.1, 5.28, 5.72); if (hi) { patch(f2, 1.2, 7, 1.4, 2, 10); patch(f1, 4, 9.6, 3, 0.8, 8) }
    rows(f2, 0.4, 2.8, 3.3, 5.3, () => rnd() > 0.45, 0.8)
    // battlements
    const bend = Math.tan((Math.atan2(Q2[1] - Q1[1], Q2[0] - Q1[0]) - Math.atan2(Q1[1] - Q0[1], Q1[0] - Q0[0])) / 2)
    bar(tuff, f1, end + 0.1, 2.8, ZW, 10.1, -0.55, 0, 'b', 'k')
    parapet(f1, () => 2.8, (d) => L1 + bend * d, [[6.25, 7.1], [10.58, 11.1]], ZW, ZW, 10.1, 11.12, 11.5, 0.55, tuff, stone, true, false, [4.65, 8.9, 12.9])
    const peep: Hole = { a: 3.8, b: 4.24, t0: 10.5, t1: 11.1 }
    parapet(f2, (d) => -bend * d, () => L2 - 0.1, [[1.22, 1.72]], ZW, ZW, 10.35, 11.4, 11.78, 0.55, tuff, stone, true)
    bar(dark, f2, peep.a, peep.b, peep.t0, peep.t1, 0, 0.07); if (hi) bar(stone, f2, peep.a - 0.1, peep.b + 0.1, peep.t0 - 0.16, peep.t0, 0, 0.14)
  }

  // ================ terrace and stairs on the town side
  {
    const xa = -4.75, xb = -7.6, xc = -13.2, yo = 9, yi = 7.35, xe = -21.2, nF = wall([0, yo], [-1, yo]), fl = (x: number) => (x > xb ? TZ : x < xc ? 0.55 : TZ + ((0.55 - TZ) * (x - xb)) / (xc - xb))
    poly(stone, flat(TZ), [[xa, 6.55], [xa, yo], [xb, yo], [xb, yi], [xe, yi], [-20.7, 5.9], [-16.3, 4.2], [-15, 2], [-13, 2], [-13, 6.2], [-8, 6.2], [-8, 6.55]])
    rect(stone, wall([xa, 6.5], [xa, yo]), 0, yo - 6.5, 0, TZ) // towards the gate
    poly(stone, nF, [[-xa, 0], [-xc, 0], [-xc, 0.55], [-xb, TZ], [-xa, TZ]])
    rows(nF, -xa + 0.45, -xc, 0.1, 3.05, (a, b, z0, z1) => z1 < fl(-b) - 0.3); rows(wall([xa, 6.5], [xa, yo]), 0.3, 2.3, 0.1, 3.05)
    bar(stone, nF, -xa, -xb, 3.2, TZ, 0, 0.1, 'r')
    // steps between the outer rail and the terrace wall
    const m = hi ? 18 : 6
    for (let i = 0; i < m; i++) { const x0 = xb + ((xc - xb) * i) / m, x1 = xb + ((xc - xb) * (i + 1)) / m, z0 = TZ - ((TZ - 0.55) * i) / m, z1 = TZ - ((TZ - 0.55) * (i + 1)) / m; quad(stone, [x1, yi, z1 + 0], [x0, yi, z1], [x0, yo, z1], [x1, yo, z1]); quad(stone, [x0, yo, z1], [x0, yi, z1], [x0, yi, z0], [x0, yo, z0]) }
    rect(stone, wall([xc, yo], [xc, yi]), 0, yo - yi, 0, 0.55)
    const iF = wall([0, yi], [-1, yi]); rect(stone, iF, -xb, -xe, 0, TZ); rows(iF, 9, 13.4, 0.4, 3.2, (a, b, z0) => z0 > fl(-(a + b) / 2) + 0.2); bar(stone, iF, -xb, -xe, TZ - 0.28, TZ + 0.06, 0, 0.09, 'lr', 'k')
    // solid stone rails with small arched openings
    const rail = (f: Surf, s0: number, s1: number, holes: number, open0: boolean, open1: boolean) => { // f: t above the floor, outer face
      const T = 0.24, H = 0.78, w = (s1 - s0) / Math.max(1, holes), hs: Hole[] = hi ? Array.from({ length: holes }, (_, i) => ({ a: s0 + (i + 0.5) * w - 0.14, b: s0 + (i + 0.5) * w + 0.14, t0: 0.14, t1: 0.62, rise: 0.14 })) : [], b: Surf = (s, t, d) => f(-s, t, -T - d), o = 0.06
      pierced(stone, f, s0, s1, 0, H, hs, 4); pierced(stone, b, -s1, -s0, 0, H, hs.map((h) => ({ ...h, a: -h.b, b: -h.a })), 4); for (const h of hs) rim(stone, f, outline(h, 4), -T, 0, true)
      bar(stone, f, s0, s1, H, H + 0.14, -T - o, o, `${open0 ? '' : 'l'}${open1 ? '' : 'r'}`, 'k'); if (open0) quad(stone, f(s0, 0, -T), f(s0, 0, 0), f(s0, H, 0), f(s0, H, -T)); if (open1) quad(stone, f(s1, 0, 0), f(s1, 0, -T), f(s1, H, -T), f(s1, H, 0)) }
    const up: Surf = (s, t, d) => nF(s, TZ + t, d), eF = wall([xa, 6.55], [xa, yo])
    rail(up, -xa, -xb, 6, true, true); rail((s, t, d) => eF(s, TZ + t, d), 0, yo - 6.55 - 0.24, 4, false, false)
    rail((s, t, d) => nF(s, fl(-s) + t, d), -xb, -xc, 11, false, true)
    // iron railing on the terrace wall
    if (hi) { const g: Surf = (s, t, d) => iF(s, TZ + t, d - 0.1); for (const t of [0.12, 0.88]) bar(dark, g, -xb, 20.6, t, t + 0.06, -0.06, 0, '', 'k'); for (let s = -xb + 0.05; s < 20.6; s += 0.32) bar(dark, g, s, s + 0.05, 0, 0.9, -0.055, -0.005, 'bt', 'k') }
    // the paved slope west of the stairs, and round the end
    const xs = -13.75, foot = 9.25, zt = TZ - 0.28, a: V3 = [xs, yi, zt], b: V3 = [xe, yi, zt], c: V3 = [-24.9, foot, 0.2], d: V3 = [xs, foot, 0], t: V3 = [-25.6, 8.35, 0.6]
    const slope: Surf = (s, u, h) => { const n = Math.hypot(foot - yi, zt), q = u / zt; return [-s, foot + (yi - foot) * q + (h * zt) / n, u + (h * (foot - yi)) / n] }
    quad(stone, [d[0], d[1], 0], [c[0], c[1], 0], b, a); rows(slope, -xs + 0.1, 21.1, 0.2, zt - 0.1, undefined, 1.15); rows(slope, 21.1, 24.4, 0.2, zt - 0.1, (p, q, z0, z1) => q < 24.6 - (z1 / zt) * 3.7, 1.15)
    stone.tri([xs, yi, 0], [xs, foot, 0], a); stone.tri([c[0], c[1], 0], [t[0], t[1], 1.0], b); stone.tri([c[0], c[1], 0], [t[0], t[1], 0], [t[0], t[1], 1.0])
    // ground between the slope and the wall
    { const T: V3 = [t[0], t[1], 1.0], B: V3 = [xe, yi, TZ], P: V3 = [-20.7, 5.9, TZ]; stone.tri(T, P, B); stone.tri(T, B, b); stone.tri(T, [-25.8, 8.3, 1.0], P) }
  }

  // ================ the planted bank on the field side, inside its stone kerb
  {
    const foot: P2[] = [[-25.2, 9.35], [-28.5, 9.6], [-31.9, 9], [-32.5, 5.2], [-31, 2.8], [-28.3, 0.2], [-25.8, -2.3], [-21.8, -6.1], [-19.3, -8.7], [-17.3, -9.8], [-10, -9.9], [-8.5, -8.9], [-7.65, -6.35]], top = foot.map(([x]) => (x < -28 ? 0.95 : 0.8))
    const ins = foot.map((p, i): P2 => { const a = foot[Math.max(0, i - 1)], b = foot[Math.min(foot.length - 1, i + 1)], l = len2(a, b), w = 0.36; return [p[0] - ((b[1] - a[1]) / l) * w, p[1] + ((b[0] - a[0]) / l) * w] })
    for (let i = 0; i + 1 < foot.length; i++) { const f = wall(foot[i], foot[i + 1]), l = len2(foot[i], foot[i + 1]), [z0, z1] = [top[i], top[i + 1]]
      quad(stone, f(0, 0, 0), f(l, 0, 0), f(l, z1, 0), f(0, z0, 0)); quad(stone, [...foot[i], z0], [...foot[i + 1], z1], [...ins[i + 1], z1], [...ins[i], z0])
      if (i < 5) rows(f, 0.05, l - 0.05, 0.42, 0.8) }
    quad(stone, [...ins[0], 0], [...foot[0], 0], [...foot[0], top[0]], [...ins[0], top[0]])
    const inner: V3[] = [[-25.5, 8.3, 1.05], [-26.6, 5.85, 1.9], [-23, 4.35, 2.68], [-19, 2.7, 2.96], [-13.87, 0.6, 2.9], [-7.8, -0.3, 2.75], [-7.75, -3.4, 2.2], [-7.65, -6.2, 1.3]]
    band(grass, ins.map((p, i): V3 => [p[0], p[1], top[i]]), inner)
    for (const [a, b] of [[[...ins[0], top[0]], inner[0]], [inner[7], [...ins[12], top[12]]]] as [V3, V3][]) quad(grass, [b[0], b[1], 0], [a[0], a[1], 0], a, b)
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: tuff, material: finish('severinstor-tuff', 0xd0bfa0) },
    { part: stone, material: finish('severinstor-stone', 0xbdad94) },
    { part: brick, material: finish('severinstor-brick', 0xa58a72) },
    { part: dark, material: finish('severinstor-basalt', 0x635d58) },
    { part: win, material: { ...PALETTE.window, color: 0x5a6b7a } },
    { part: grass, material: finish('grass', 0x7d775c) },
  ]
  return parts
}

for (const hi of [false, true]) {
  const parts = build(hi), title = 'Severinstorburg, Köln'
  const tris = parts.reduce((n, { part }) => n + part.triangles, 0), bytes = writeGlb(title, parts).length
  if (!process.env.OPEN) closeUp(parts, roomFor(tris, hi ? 36000 : 6400, bytes, hi ? 1.42e6 : 246e3))
  const out = writeGlb(title, parts), n = parts.reduce((n, { part }) => n + part.triangles, 0)
  await Bun.write(`${import.meta.dir}/../models/${ID}${hi ? '.detail' : ''}.glb`, out)
  console.log(`${hi ? 'detail' : 'low'}: ${tris} triangles, ${n} closed, ${(out.length / 1000).toFixed(0)} KB`)
}
