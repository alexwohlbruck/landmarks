/**
 * St. Nikolai, Kiel: the medieval main church on the Alter Markt, encased in
 * dark red and glazed brick in the 1870s-80s, bombed in 1944 and rebuilt by 1950.
 *
 * Sources (shape evidence)
 * - Outline and 12 building:parts: OpenStreetMap way/28199918 and
 *   way/731117435..446, (c) OpenStreetMap contributors, ODbL.
 * - LoD2 building, DGM1 terrain and DOP20 orthophoto: GeoBasis-DE/LVermGeo SH,
 *   CC BY 4.0, https://www.schleswig-holstein.de/LVERMGEOSH/
 * - Photos on Wikimedia Commons (all looked at, several solved for their camera):
 *   "Nikolaikirche (Kiel 37.771).jpg", Christoph Freitag, CC BY-SA 3.0 de (south side, main fit)
 *   "Nikolaikirche, Kiel-Altstadt - 2026.jpg", DYVER, CC BY-SA 4.0 (present roof colour)
 *   "NIcolaikirche Kiel entrance.JPG", Helge Hoifodt, CC BY-SA 3.0 (west front)
 *   "Kiel IMG 3753 nikolaikirche.JPG", Bjoertvedt, CC BY-SA 3.0 (north-east)
 *   "2010-07-28 - Kieler Nikolai-Kirche - panoramio.jpg", Edgar El, CC BY 3.0 (north-east)
 *   "Nikolaikirche Kiel 0345.JPG", Arne List, CC BY-SA 3.0 (floodlit, north-west)
 *   Ruediger Stehn, CC BY-SA 2.0: "Fast freie Sicht 1", "Rathausturm (03)",
 *   "Nikolaikirche Kiel (20)", "(22)", "(25)", "(28)", "Kirche und Kran (2)",
 *   "An der Nikolaikirche", "Am Alten Markt (08)".
 *
 * Measured from LoD2/OSM: plan, nave ridge 29.5 and 45 degree slope, choir ridge
 * 26.1, tower plan 11.3 m, tower eaves 35, gable tips 44.7, spire tip 71.4, chapel
 * and annex eaves. Measured in the solved photos: every window, string and buttress
 * height (about +-0.3 m), clocks, belfry, ball 73, cock 75.6, fleche 47/49.
 * No published height of the spire was found; the heights above are above the
 * model's zero, 5.08 m above sea level, 1.0-1.7 m under the pavement.
 * Estimated: depths of recesses and buttresses, the two south aisle triple windows
 * behind trees, the hidden parts of the north portal, the glass porch's frame.
 * Doubts: roof tiles were dark brown until about 2020 and are orange-red in 2026;
 * the copper's back slopes may be darker than its sunny side.
 *
 * Features: eight-sided copper spire between four brick gables with clocks;
 * louvred belfry windows; west front with great window, round window and gabled
 * portal of four stepped orders; steep tiled nave with copper fleche; lower choir with
 * tall glass strips; south chapel; stepped north-east annex; set-off buttresses.
 * Left out: Barlach's "Geistkaempfer", which stands on its own pedestal in the
 * square at the north-west corner (OSM node/622346457); notice boards, rainpipes.
 *
 * Frame: x along the nave, bearing 1, anchor 10.14019 E 54.32282 N.
 */
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

// ---------------------------------------------------------------------------
// A small brick kit, shared with kiel-petruskirche.ts: walls with real
// openings. An opening is a hole cut in its wall with closed sides and
// whatever lies behind it set back inside, so nothing floats on a wall.

export type P2 = [number, number]
/** A wall plane: `o` is s = 0, `n` its outward normal (level); s runs to the right as seen from outside. A battered wall leans back by `k` per metre of height. */
export type Face = { o: V3; u: V3; n: V3; k?: number }
export const face = (x: number, y: number, nx: number, ny: number): Face => {
  const l = Math.hypot(nx, ny)
  return { o: [x, y, 0], u: [-ny / l, nx / l, 0], n: [nx / l, ny / l, 0] }
}
/** The face of a wall from a to b (counter-clockwise plan, so the outside is on the right); s = 0 at the middle. */
export const faceAB = (a: P2, b: P2): Face => face((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, b[1] - a[1], a[0] - b[0])
export const pt = (f: Face, s: number, z: number, d = 0): V3 => {
  const e = d - (f.k ?? 0) * z
  return [f.o[0] + f.u[0] * s + f.n[0] * e, f.o[1] + f.u[1] * s + f.n[1] * e, f.o[2] + z]
}

export type Hole = {
  /** Outline in the wall, counter-clockwise from outside. */
  ring: P2[]
  /** Outline at the back, as many points; the same as `ring` unless the sides are splayed. */
  to?: P2[]
  depth: number
  /** Colour of the sides: one, or one per edge (courses of glazed and plain brick). */
  side?: Part | ((i: number, n: number) => Part)
  /** No sides, for a shallow opening in a low model. */
  bare?: boolean
  /** What closes it. Left out where `holes[0].ring` is the back outline (orders of a portal) or nothing is behind. */
  back?: Part
  holes?: Hole[]
}

const area = (r: P2[]) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
const within = (a: P2, b: P2, c: P2, p: P2) => orient(a, b, p) >= -1e-9 && orient(b, c, p) >= -1e-9 && orient(c, a, p) >= -1e-9
const same = (a: P2, b: P2) => Math.abs(a[0] - b[0]) < 1e-7 && Math.abs(a[1] - b[1]) < 1e-7

/** Triangles of a polygon with holes, by ear clipping. */
export function triangulate(outline: P2[], holes: P2[][] = []): [P2, P2, P2][] {
  let ring = area(outline) < 0 ? [...outline].reverse() : [...outline]
  const inner = holes.map((h) => (area(h) > 0 ? [...h].reverse() : [...h]))
  const right = (h: P2[]) => h.reduce((b, p, i) => (p[0] > h[b][0] ? i : b), 0)
  inner.sort((a, b) => b[right(b)][0] - a[right(a)][0])
  const cuts = (a: P2, b: P2, r: P2[]) => r.some((p, i) => {
    const q = r[(i + 1) % r.length]
    if (same(p, a) || same(q, a) || same(p, b) || same(q, b)) return false
    return orient(a, b, p) * orient(a, b, q) < 1e-12 && orient(p, q, a) * orient(p, q, b) < 1e-12
  })
  inner.forEach((h, k) => {
    const m = right(h), a = h[m]
    // the nearest corner of the ring that sees this one, on the side where the ring is open
    const order = ring.map((p, i) => i).sort((i, j) => Math.hypot(ring[i][0] - a[0], ring[i][1] - a[1]) - Math.hypot(ring[j][0] - a[0], ring[j][1] - a[1]))
    const at = order.find((i) => {
      const b = ring[i], p = ring[(i + ring.length - 1) % ring.length], q = ring[(i + 1) % ring.length]
      const open = orient(p, b, q) > 0 ? orient(p, b, a) > 1e-9 && orient(b, q, a) > 1e-9 : orient(p, b, a) > 1e-9 || orient(b, q, a) > 1e-9
      return open && !cuts(a, b, ring) && inner.slice(k).every((r) => !cuts(a, b, r))
    })
    if (at === undefined) throw new Error('triangulate: no bridge to a hole at ' + a)
    ring = [...ring.slice(0, at + 1), ...h.slice(m), ...h.slice(0, m + 1), ...ring.slice(at)]
  })
  const out: [P2, P2, P2][] = [], idx = ring.map((_, i) => i)
  const inside = (a: P2, b: P2, c: P2, p: P2) => orient(a, b, p) > 1e-9 && orient(b, c, p) > 1e-9 && orient(c, a, p) > 1e-9
  let loose = false
  while (idx.length > 3) {
    let best = -1, score = -1
    const bent = idx.filter((_, i) => orient(ring[idx[(i + idx.length - 1) % idx.length]], ring[idx[i]], ring[idx[(i + 1) % idx.length]]) <= 1e-9)
    for (let i = 0; i < idx.length; i++) {
      const a = ring[idx[(i + idx.length - 1) % idx.length]], b = ring[idx[i]], c = ring[idx[(i + 1) % idx.length]], o = orient(a, b, c)
      if (o < 1e-9) continue
      if (bent.some((j) => { const p = ring[j]; return !same(p, a) && !same(p, b) && !same(p, c) && (loose ? inside : within)(a, b, c, p) })) continue
      const e = Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), Math.hypot(b[0] - c[0], b[1] - c[1]), Math.hypot(c[0] - a[0], c[1] - a[1]))
      if (o / (e * e) > score) { score = o / (e * e); best = i }
    }
    if (best < 0) { // only points in a line are left at some corner
      best = idx.findIndex((_, i) => Math.abs(orient(ring[idx[(i + idx.length - 1) % idx.length]], ring[idx[i]], ring[idx[(i + 1) % idx.length]])) < 1e-9)
      if (best < 0) { if (loose) throw new Error('triangulate: stuck'); loose = true; continue }
      idx.splice(best, 1)
      continue
    }
    loose = false
    const n = idx.length
    out.push([ring[idx[(best + n - 1) % n]], ring[idx[best]], ring[idx[(best + 1) % n]]])
    idx.splice(best, 1)
  }
  if (Math.abs(orient(ring[idx[0]], ring[idx[1]], ring[idx[2]])) > 1e-9) out.push([ring[idx[0]], ring[idx[1]], ring[idx[2]]])
  const full = area(outline) * Math.sign(area(outline)) - holes.reduce((q, h) => q + Math.abs(area(h)), 0), got = out.reduce((q, [a, b, c]) => q + orient(a, b, c) / 2, 0)
  if (Math.abs(full - got) > 1e-4 * full + 1e-6) throw new Error(`triangulate: covers ${got} of ${full}`)
  return out
}

/** A flat wall of any outline with openings, `d` in front of its plane. */
export function wall(p: Part, f: Face, outline: P2[], holes: Hole[] = [], d = 0) {
  for (const [a, b, c] of triangulate(outline, holes.map((h) => h.ring))) p.tri(pt(f, a[0], a[1], d), pt(f, b[0], b[1], d), pt(f, c[0], c[1], d))
  for (const h of holes) opening(p, f, h, d)
}
function opening(p: Part, f: Face, h: Hole, d: number) {
  const to = h.to ?? h.ring, n = h.ring.length, e = d - h.depth
  if (h.depth > 0 && !h.bare) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, part = typeof h.side === 'function' ? h.side(i, n) : h.side ?? p
    const a = pt(f, ...h.ring[i], d), b = pt(f, ...h.ring[j], d), c = pt(f, ...to[j], e), g = pt(f, ...to[i], e)
    part.tri(a, b, c); part.tri(a, c, g)
  }
  if (h.back) wall(h.back, f, to, h.holes, e)
  else for (const k of h.holes ?? []) opening(p, f, k, e)
}

export const rect = (s0: number, s1: number, z0: number, z1: number): P2[] => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]
export const circle = (s: number, z: number, r: number, n = 16): P2[] => Array.from({ length: n }, (_, i) => [s + r * Math.cos(((i + 0.5) * 2 * Math.PI) / n), z + r * Math.sin(((i + 0.5) * 2 * Math.PI) / n)])
/**
 * An arched opening about `s`, half-width `h`, from the sill `z0`, springing
 * at `zs`, its two arcs of radius `R` (R = h is a semicircle, more is
 * pointed). `k` segments a side, `j` courses on each jamb. Starts at the
 * lower left corner: edge 0 is the sill.
 */
export function arch(s: number, h: number, z0: number, zs: number, R = h, k = 4, j = 1): P2[] {
  const t = Math.acos(Math.min(1, (R - h) / R)), r: P2[] = []
  for (let i = 0; i < j; i++) r.push([h, z0 + ((zs - z0) * i) / j])
  for (let i = 0; i <= k; i++) r.push([h - R + R * Math.cos((t * i) / k), zs + R * Math.sin((t * i) / k)])
  const left = [...r].reverse().slice(1).map(([x, z]) => [-x, z] as P2) // from the crown's neighbour down to the sill
  return [left[left.length - 1], ...r, ...left.slice(0, -1)].map(([x, z]) => [s + x, z])
}
/** The height of such an arch over its springing. */
export const rise = (h: number, R: number) => Math.sqrt(R * R - (R - h) * (R - h))

/** A plate standing out from a wall, from depth d0 (in the wall) to d1, with closed sides. */
export function plate(p: Part, f: Face, outline: P2[], d1: number, d0 = -0.05, holes: Hole[] = [], side: Part = p) {
  wall(p, f, outline, holes, d1)
  const r = area(outline) < 0 ? [...outline].reverse() : outline
  r.forEach((a, i) => { const b = r[(i + 1) % r.length]; side.quad(pt(f, ...a, d0), pt(f, ...b, d0), pt(f, ...b, d1), pt(f, ...a, d1)) })
}
export const box = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = -0.05) => plate(p, f, rect(s0, s1, z0, z1), d1, d0)
/** A bar between two points of a wall, `w` wide. */
export function bar(p: Part, f: Face, a: P2, b: P2, w: number, d1: number, d0: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * w / 2, z = ((b[0] - a[0]) / l) * w / 2
  plate(p, f, [[a[0] - x, a[1] - z], [b[0] - x, b[1] - z], [b[0] + x, b[1] + z], [a[0] + x, a[1] + z]], d1, d0)
}
/** A profile in (out, up) drawn along a wall from s0 to s1; `mat` names each edge's part. The profile is counter-clockwise with out to the right. */
export function profile(p: Part, f: Face, s0: number, s1: number, r: P2[], mat: (i: number) => Part | null = () => p) {
  for (const [a, b, c] of triangulate(r)) {
    p.tri(pt(f, s1, a[1], a[0]), pt(f, s1, c[1], c[0]), pt(f, s1, b[1], b[0]))
    p.tri(pt(f, s0, a[1], a[0]), pt(f, s0, b[1], b[0]), pt(f, s0, c[1], c[0]))
  }
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length], q = mat(i)
    if (q) q.quad(pt(f, s0, a[1], a[0]), pt(f, s1, a[1], a[0]), pt(f, s1, b[1], b[0]), pt(f, s0, b[1], b[0]))
  })
}
/** A stepped buttress at `s`: stages of [top of its front, depth], bottom up, each closed by a dark weathering of slope `m`. */
export function buttress(p: Part, dark: Part, f: Face, s: number, w: number, stages: P2[], m = 1.3) {
  const r: P2[] = [[-0.05, 0], [stages[0][1], 0]], slope: number[] = []
  stages.forEach(([z, d], i) => {
    const next = stages[i + 1]?.[1] ?? -0.05
    r.push([d, z]); slope.push(r.length - 1); r.push([next, z + (d - next) * m])
  })
  profile(p, f, s - w / 2, s + w / 2, r, (i) => (slope.includes(i) ? dark : i === 0 || i === r.length - 1 ? null : p))
}

/** A roof plane: `ring` its upper side, `t` thick, with its underside and edges. */
export function slab(p: Part, ring: V3[], t: number, edges = ring.map((_, i) => i)) {
  p.cap(ring, true)
  const low = ring.map(([x, y, z]) => [x, y, z - t] as V3)
  p.cap(low, false)
  for (const i of edges) { const j = (i + 1) % ring.length; p.quad(low[i], low[j], ring[j], ring[i]) }
}
/** A solid between two level rings of as many points, counter-clockwise from above. */
export function solid(p: Part, rings: V3[][], top = true, bottom = true) {
  p.loft(rings)
  if (top) p.cap(rings[rings.length - 1], true)
  if (bottom) p.cap(rings[0], false)
}
export const ngon = (x: number, y: number, z: number, r: number, n: number, a0 = 0): V3[] => Array.from({ length: n }, (_, i) => { const a = a0 + (i * 2 * Math.PI) / n; return [x + r * Math.cos(a), y + r * Math.sin(a), z] })
export function ball(p: Part, x: number, y: number, z: number, r: number, n = 8) {
  const m = 4, at = (i: number) => { const a = -Math.PI / 2 + (Math.PI * i) / m; return ngon(x, y, z + r * Math.sin(a), Math.max(0.001, r * Math.cos(a)), n) }
  p.loft(Array.from({ length: m + 1 }, (_, i) => at(i)))
}
/** A roof cone from a ring to a point. */
export const cone = (p: Part, ring: V3[], tip: V3) => ring.forEach((a, i) => p.tri(a, ring[(i + 1) % ring.length], tip))
/** Counts, closes loose edges and writes one level of detail. */
export function finishModel(id: string, detail: boolean, parts: { part: Part; material: MaterialSpec }[], tris: number, bytes: number) {
  const used = parts.filter((q) => q.part.triangles > 0), n = used.reduce((a, q) => a + q.part.triangles, 0)
  const c = closeUp(used, roomFor(n, tris, writeGlb(id, used).length, bytes))
  const glb = writeGlb(id, used, { license: 'CC0-1.0' }), file = `${import.meta.dir}/../models/${id}${detail ? '.detail' : ''}.glb`
  Bun.write(file, glb)
  console.log(file.split('/').pop(), n, '+', c, 'triangles', glb.length, 'bytes', used.length, 'materials')
}

// ---------------------------------------------------------------------------
// St. Nikolai

const CY = 3.75, RIDGE = 29.5 // the roof's axis and height; its slope is 45 degrees
const X0 = -27.5, X1 = 9.7, YS = -9.9, YN = 17.6, YNW = 18.7 // nave walls; the north-west bay stands out
const TX0 = -28.15, TX1 = -16.85, TCY = 4.15, TH = 5.65, TCX = (TX0 + TX1) / 2 // tower
const T_EAVE = 35, T_GABLE = 44.7, SPIRE = 71.4
const roofZ = (y: number) => RIDGE - Math.abs(y - CY)
const T = 0.4 // roof thickness

/** Night: the west front and the tower are floodlit from the square, the fleche on its own (Arne List's night photo). */
const flood = (p: V3, n: V3) => {
  if (p[2] > 26 && p[0] > 4) return p[2] > 31.5 ? 0.75 : 0
  const tower = p[0] < TX1 + 1 && p[2] > 24
  if (p[0] < X0 + 1.5 && n[0] < -0.3) return p[2] > T_EAVE + 10 ? 0.5 : 1
  return tower ? (p[2] > T_EAVE + 10 ? 0.45 : 0.45) : 0
}

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), copper = new Part(), win = new Part(), dark = new Part(), gold = new Part()
  const K = detail ? 8 : 3 // segments a side of a big arch
  const k = detail ? 4 : 2 // of a small one
  /** A pane set back in the masonry; in the low model cut flush into the wall. */
  const pane = (ring: P2[], back = win, depth = 0.22): Hole => (detail ? { ring, depth, side: dark, back } : { ring, depth: 0, back })

  /** The west part's window: an oculus over `lights` lancets, sunk in one pointed recess with a glazed edge. */
  const window = (s: number, h: number, sill: number, spring: number, R: number, lights: number, rO: number, zO: number, zL: number): Hole => {
    const e = 0.24
    const w = (h * 2 - 0.12 * (lights + 1)) / lights
    return {
      ring: arch(s, h + e, sill - 0.55, spring, R + e, K), to: arch(s, h, sill, spring, R, K), depth: 0.3, side: dark, back: brick,
      holes: [
        pane(circle(s, zO, rO, detail ? 16 : 8)),
        ...Array.from({ length: lights }, (_, i): Hole => {
          const c = s - h + 0.12 + w / 2 + i * (w + 0.12)
          return pane(arch(c, w / 2, sill + 0.06, zL, w * 0.62, k))
        }),
      ],
    }
  }
  const nave = (s: number) => window(s, 1.05, 5.9, 11.75, 1.55, 3, 0.74, 12.2, 10.3)
  /** The west bays' window: three tall lancets, the middle one highest, in one pointed recess. */
  const lancets = (s: number): Hole => {
    const h = 1.15, w = 0.58
    return { ring: arch(s, h + 0.26, 5.5, 11.6, 2.0, K), to: arch(s, h, 6.05, 11.6, 1.74, K), depth: 0.3, side: dark, back: brick,
      holes: [-1, 0, 1].map((i) => pane(arch(s + i * (w + 0.13), w / 2, 6.1, i ? 11.5 : 12.35, w * 0.65, k))) }
  }
  /** Three small lancets side by side, each in its own glazed jamb. */
  const triple = (s: number, z0: number, zs: number, w = 0.52, gap = 0.36): Hole[] => [-1, 0, 1].map((i) => {
    const c = s + i * (w + gap)
    if (!detail) return pane(arch(c, w / 2 + 0.06, z0 - 0.1, zs, w * 0.62 + 0.06, 1))
    return { ring: arch(c, w / 2 + 0.13, z0 - 0.25, zs, w * 0.62 + 0.13, k), to: arch(c, w / 2, z0, zs, w * 0.62, k), depth: 0.22, side: dark, back: win }
  })
  /** A corbel table: a band on little round arches; a plain band in the low model. */
  const frieze = (f: Face, s0: number, s1: number, z1: number, h = 0.7, d = 0.16) => {
    if (!detail) { if (h >= 0.6) box(brick, f, s0, s1, z1 - h * 0.6, z1, d); return }
    const n = Math.max(2, Math.round((s1 - s0) / 0.78)), w = (s1 - s0) / n, r: P2[] = []
    for (let i = 0; i < n; i++) {
      const a = s0 + i * w
      r.push([a, z1 - h], [a + w * 0.18, z1 - h])
      for (let q = 0; q <= 4; q++) r.push([a + w * 0.5 - w * 0.32 * Math.cos((q * Math.PI) / 4), z1 - h * 0.62 + w * 0.32 * Math.sin((q * Math.PI) / 4)])
      r.push([a + w * 0.82, z1 - h])
    }
    r.push([s1, z1 - h], [s1, z1], [s0, z1])
    plate(brick, f, r, d)
  }
  const string = (f: Face, s0: number, s1: number, z: number, d = 0.2, h = 0.3) =>
    profile(brick, f, s0, s1, [[-0.05, z - h], [d, z - h], [d, z], [-0.05, z + d]], (i) => (i === 3 ? null : i === 2 ? dark : brick))
  const plinth = (f: Face, s0: number, s1: number, z: number, m = dark) => profile(m, f, s0, s1, [[-0.05, 0], [0.18, 0], [0.18, z], [-0.05, z + 0.25]], (i) => (i === 0 || i === 3 ? null : m))

  const pier = (f: Face, s: number, w: number, st: P2[]) => buttress(brick, dark, f, s, w, detail || st.length < 3 ? st : [st[0], st[2]])

  // ---- nave walls
  const S = face(0, YS, 0, -1), N = face(0, YN, 0, 1), NW = face(0, YNW, 0, 1), E = face(X1, CY, 1, 0), W = face(X0, TCY, -1, 0)
  const EV = 15.0 // wall top under the eaves
  // the north side's door: oak leaves under a glazed pointed head, in two stepped recesses
  const portalN: Hole = { ring: arch(3.6, 1.65, 1.66, 3.4, 1.8, K), depth: 0.4, side: dark, back: brick, holes: [
    { ring: arch(3.6, 1.25, 1.76, 3.4, 1.4, K), to: arch(3.6, 1.0, 1.76, 3.4, 1.15, K), depth: 0.4, side: dark, back: gold, holes: [
      { ring: arch(3.6, 0.88, 3.35, 3.4, 1.03, K), depth: 0.12, back: win }, ...(detail ? [{ ring: rect(3.57, 3.63, 1.84, 3.25), depth: 0.04, side: dark, back: dark }] : [])] }] }
  const under = (y: number) => roofZ(y) - T / 2 // the walls end inside the roof
  wall(brick, S, rect(X0, X1, 0, under(YS)), [lancets(-21.6), nave(-13.4), nave(4.7), ...triple(-21.6, 2.35, 4.0), ...triple(-13.4, 2.35, 4.0)])
  wall(brick, N, rect(-X1, 17, 0, under(YN)), [nave(12.7), nave(3.6), nave(-4.9), ...triple(12.7, 2.35, 4.0), portalN, ...triple(-4.9, 2.35, 4.0)])
  wall(brick, NW, rect(17, -X0, 0, under(YNW)), [lancets(22.3), ...triple(22.3, 2.35, 4.0)])
  { // the north-west bay stands 1.1 m out: its return and flat copper top
    const f = face(-17, (YN + YNW) / 2, 1, 0), h = (YNW - YN) / 2
    wall(brick, f, rect(-h, h, 0, EV))
    solid(copper, [[[X0 - 0.2, YN, EV - 0.1], [-16.8, YN, EV - 0.1], [-16.8, YNW + 0.35, EV - 0.1], [X0 - 0.2, YNW + 0.35, EV - 0.1]], [[X0 - 0.2, YN, EV + 0.25], [-16.8, YN, EV + 0.25], [-16.8, YNW + 0.35, EV + 0.15], [X0 - 0.2, YNW + 0.35, EV + 0.15]]])
  }
  // The gables stop inside the roof's thickness.
  wall(brick, E, [[YS - CY, 0], [YN - CY, 0], [YN - CY, under(YN)], [0, RIDGE - T / 2], [YS - CY, under(YS)]], [
    window(-6.3 - CY + 0.1, 0.92, 10.2, 12.2, 1.5, 2, 0.6, 12.5, 10.9), window(13.6 - CY, 0.92, 10.2, 12.2, 1.5, 2, 0.6, 12.5, 10.9)])
  // west: s = TCY - y
  const yS = TCY - YS, yN = TCY - YNW
  wall(brick, W, [[TH, 0], [yS, 0], [yS, under(YS)], [TH, under(TCY - TH)]], [lancets(9.75), ...triple(9.75, 2.35, 4.0)])
  wall(brick, W, [[yN, 0], [-TH, 0], [-TH, under(TCY + TH)], [TCY - 17.9, under(17.9)], [yN, under(YNW)]], [lancets(-10.0), ...triple(-10.0, 2.35, 4.0)])
  for (const [a, b] of [[TH, yS], [yN, -TH]] as P2[]) {
    const c = a === yN ? a + 1.95 : a, d = b === yS ? b - 0.7 : b // both end where the roof comes down to them
    frieze(W, c, d, 15.75); string(W, c, d, 16.1); plinth(W, a - (a === yN ? 0.26 : 0), b + (b === yS ? 0.26 : 0), 2.1) }

  // ---- buttresses and bands
  const B: P2[] = [[5.4, 1.65], [9.8, 1.35], [13.3, 0.95]]
  for (const x of [-25.35, -17.75, 8.75]) pier(S, x, 1.3, B)
  pier(S, -9, 1.3, B)
  for (const x of [-7.75, 0.45, 9.05]) pier(N, -x, 1.3, B)
  for (const x of [-26.85, -17.7]) pier(NW, -x, 1.3, [[5.4, 1.5], [9.8, 1.2], [12.6, 0.85]])
  for (const s of [-8.2 - CY, 16.9 - CY]) pier(E, s, 0.95, [[8.4, 1.1], [12.0, 0.7]])
  for (const s of [TCY + 8.25, TCY - 17.6]) pier(W, s, 1.0, [[5.4, 1.3], [9.8, 1.05], [12.8, 0.75]])
  for (const [f, a, b] of [[S, X0, -7.8], [S, 5, X1], [N, -X1, 17], [NW, 17, -X0], [W, TH, yS], [W, yN, -TH]] as [Face, number, number][]) if (detail) string(f, a, b, 5.42, 0.16, 0.24)
  frieze(S, X0, X1, EV - 0.02); frieze(N, -X1, 17, EV - 0.02); frieze(NW, 17, -X0, EV - 0.12)
  for (const [f, a, b] of [[S, X0, -8], [S, 5, X1], [N, -X1, 1.7], [N, 5.5, 17], [NW, 17, -X0]] as [Face, number, number][]) plinth(f, a, b, 2.0, brick)
  if (detail) { frieze(E, YS - CY, -6.45, 15.0); frieze(E, 6.35, YN - CY, 15.0) }

  // ---- main roof
  const yE = YS - 0.65, yF = YN + 0.55, yG = YNW + 0.55, xa = X0 - 0.3, xb = X1 + 0.3, tS = TCY - TH, tN = TCY + TH
  const P = (x: number, y: number): V3 => [x, y, roofZ(y)]
  slab(tile, [P(xa, yE), P(TX1, yE), P(TX1, tS), P(xa, tS)], T, [0, 3])
  slab(tile, [P(TX1, yE), P(xb, yE), P(xb, CY), P(TX1, CY)], T, [0, 1])
  slab(tile, [P(xa, tN), P(TX1, tN), P(TX1, yG), P(xa, yG)], T, [1, 2, 3])
  slab(tile, [P(TX1, CY), P(xb, CY), P(xb, yF), P(TX1, yF)], T, [1, 2])
  // copper gutters along the eaves, let into the roof's edge
  const gutter = (f: Face, s0: number, s1: number, z: number) => profile(copper, f, s0, s1, [[-0.1, z - 0.42], [0.2, z - 0.42], [0.28, z + 0.04], [-0.1, z + 0.04]], (i) => (i === 3 ? null : copper))
  gutter(face(0, yE, 0, -1), xa - 0.07, xb + 0.07, roofZ(yE)); gutter(face(0, yF, 0, 1), -xb - 0.07, -TX1, roofZ(yF)); gutter(face(0, yG, 0, 1), -TX1 - 0.07, -xa + 0.07, roofZ(yG))
  if (detail) for (const x of [TX1 + 0.15]) box(tile, face(0, CY, 0, -1), x, xb, RIDGE - 0.16, RIDGE + 0.12, 0.16, -0.16) // ridge tiles

  // ---- choir: the old bay, the plain modern choir of 1950 and its hipped roof
  const CX = 14.9, oS = -2.25, oN = 9.65, H = 14.75
  const old = [face(12.3, oS, 0, -1), face(12.3, oN, 0, 1)]
  for (const f of old) {
    wall(brick, f, rect(-2.6, 2.6, 0, H), [window(0, 0.95, 8.9, 12.0, 1.5, 2, 0.62, 12.35, 10.6)])
    frieze(f, -2.6, 2.6, H - 0.06, 0.59)
  }
  const mod: P2[] = [[CX, -1.75], [23.2, -1.75], [26.3, 1.2], [26.5, 5.75], [23.6, 9.15], [CX, 9.15]]
  for (const [y0, y1] of [[oS, -1.7], [9.1, oN]]) wall(brick, face(CX, (y0 + y1) / 2, 1, 0), rect((y0 - y1) / 2, (y1 - y0) / 2, 0, H))
  /** Tall flat-headed window of three lights between brick bars. */
  const tall = (s: number, z0: number): Hole => {
    const h = 0.88, w = 0.47, g = 0.175
    return { ring: rect(s - h - 0.12, s + h + 0.12, z0 - 0.25, 14.12), depth: 0.12, back: brick, holes: [-1, 0, 1].map((i) => ({ ring: rect(s + i * (w + g) - w / 2, s + i * (w + g) + w / 2, z0, 14.0), depth: detail ? 0.2 : 0, back: win })) }
  }
  for (let i = 0; i < 5; i++) {
    const f = faceAB(mod[i], mod[i + 1]), l = Math.hypot(mod[i + 1][0] - mod[i][0], mod[i + 1][1] - mod[i][1]) / 2
    const c = (i === 0 || i === 4 ? [16.1, 19.8] : []).map((x) => (i === 0 ? x - f.o[0] : f.o[0] - x))
    wall(brick, f, rect(-l, l, 0, H), (c.length ? c : [0]).map((s) => tall(s, 3.2)))
  }
  const cz = (y: number) => 26.1 - Math.abs(y - 3.7) * 1.8, hy = 6.35
  const c0: V3 = [X1 + 0.05, 3.7 - hy, cz(3.7 + hy)], z0 = c0[2], top: V3 = [21.7, 3.7, 26.1], topW: V3 = [X1 + 0.05, 3.7, 26.1]
  const eave: V3[] = [[23.55, 3.7 - hy, z0], [26.85, 0.95, z0], [27.05, 5.95, z0], [23.95, 3.7 + hy, z0]]
  slab(tile, [c0, eave[0], top, topW], T, [0])
  for (let i = 0; i < 3; i++) slab(tile, [eave[i], eave[i + 1], top], T, [0])
  slab(tile, [eave[3], [X1 + 0.05, 3.7 + hy, z0], topW, top], T, [0])
  { const r: V3[] = [c0, ...eave, [X1 + 0.05, 3.7 + hy, z0]]
    for (let i = 0; i < 5; i++) { const f = faceAB([r[i][0], r[i][1]], [r[i + 1][0], r[i + 1][1]]), l = Math.hypot(r[i + 1][0] - r[i][0], r[i + 1][1] - r[i][1]) / 2; gutter(f, -l - (i ? 0.08 : 0), l + (i < 4 ? 0.08 : 0), z0) } }
  for (const f of old) pier(f, f === old[0] ? 1.95 : -1.95, 0.75, [[9.2, 1.0], [12.3, 0.65]])

  // ---- annexes in the angles of nave and choir: lean-to roof, two paired windows, a stepped end wall
  for (const north of [true, false]) {
    const xo = north ? 14.7 : 14.2, yi = north ? oN : oS, yo = north ? 17.0 : -9.4, m = (yi + yo) / 2, h = Math.abs(yo - yi) / 2
    const f = face(xo, m, 1, 0), e = face((X1 + xo) / 2, yo, 0, north ? 1 : -1), w = (xo - X1) / 2, q = north ? 1 : -1
    const pair = (s: number): Hole => {
      return { ring: arch(s, 1.18, 2.35, 4.9, 1.5, K), to: arch(s, 1.0, 2.9, 4.9, 1.32, K), depth: 0.2, side: dark, back: brick, holes: [-0.48, 0.48].map((c) => pane(arch(s + c, 0.34, 2.96, 4.75, 0.45, k))) }
    }
    wall(brick, f, rect(-h, h, 0, 7.15), [pair(-h / 2 + 0.1), pair(h / 2 - 0.1)])
    for (const s of [0, q * (h - 0.35)]) pier(f, s, 0.7, [[4.2, 0.95], [5.9, 0.6]])
    frieze(f, -h, h, 7.1, 0.55, 0.14)
    // roof: from the eaves up to the nave's gable wall
    const ya = Math.min(yi, yo + (north ? -0.3 : 0.3)), yb = Math.max(yi, yo + (north ? -0.3 : 0.3))
    slab(tile, [[xo + 0.35, ya, 7.15], [xo + 0.35, yb, 7.15], [X1 - 0.05, yb, 9.35], [X1 - 0.05, ya, 9.35]], 0.25, [0])
    gutter(face(xo + 0.35, (ya + yb) / 2, 1, 0), -(yb - ya) / 2 + 0.02, (yb - ya) / 2 - 0.02, 7.15)
    // stepped end wall, highest at the nave; its blind niches climb with it
    const t = 0.32, st = [9.05, 8.55, 8.05, 7.55], sw = (2 * w) / 4, r: P2[] = [[-w, 0], [w, 0]]
    // from the outside right corner round; the nave lies on the side of -x
    const hi = north ? [...st].reverse() : st // heights from left to right as seen from outside
    for (let i = 3; i >= 0; i--) r.push([-w + (i + 1) * sw, hi[i]], [-w + i * sw, hi[i]])
    const niche = (i: number): Hole => { const c = -w + (i + 0.5) * sw, z = hi[i] - 1.05; return { ring: arch(c, 0.36, 5.4, z, 0.5, k), to: arch(c, 0.27, 5.55, z, 0.41, k), depth: 0.18, side: dark, back: brick } }
    plate(brick, e, r, 0, -t - 0.02, detail ? (north ? [1, 2, 3] : [0, 1, 2]).map(niche) : [])
    for (let i = 0; i < 4; i++) {
      const a = -w + i * sw - 0.04, b = -w + (i + 1) * sw + 0.04, z = hi[i], d = -t - 0.08
      box(dark, e, a, b, z, z + 0.16, 0.08, d); dark.quad(pt(e, b, z, d), pt(e, a, z, d), pt(e, a, z + 0.16, d), pt(e, b, z + 0.16, d))
    }
    if (detail) string(e, -w, w, 5.15, 0.12, 0.2)
  }

  // ---- south chapel, polygonal, under a steep gabled and hipped roof
  {
    const r: P2[] = [[-7.6, -9.9], [-7.6, -16.4], [-6.1, -17.9], [-1.3, -17.9], [0.2, -16.4], [0.2, -9.9]], zE = 6.7
    for (let i = 0; i < 5; i++) {
      const f = faceAB(r[i], r[i + 1]), l = Math.hypot(r[i + 1][0] - r[i][0], r[i + 1][1] - r[i][1]) / 2
      wall(brick, f, rect(-l, l, 0, zE), i === 1 || i === 3 ? [triple(0, 2.7, 4.6)[1]] : i === 2 ? triple(0, 2.7, 4.6, 0.6) : triple(-(i ? 1 : -1) * 0.6, 2.7, 4.6, 0.6))
      frieze(f, -l, l, zE - 0.05, 0.5, 0.13); if (detail) string(f, -l, l, 2.25, 0.12, 0.2)
    }
    for (const [x, y, nx, ny] of [[-7.6, -16.4, -1, -0.42], [-6.1, -17.9, -0.42, -1], [-1.3, -17.9, 0.42, -1], [0.2, -16.4, 1, -0.42]]) pier(face(x, y, nx, ny), 0, 0.6, [[3.6, 0.8], [5.2, 0.5]])
    const o: V3[] = [[-7.95, -9.8, zE], [-7.95, -16.55, zE], [-6.25, -18.25, zE], [-1.15, -18.25, zE], [0.55, -16.55, zE], [0.55, -9.8, zE]], a: V3 = [-3.7, -14.6, 13.2], b: V3 = [-3.7, -9.8, 13.2]
    slab(tile, [o[0], o[1], a, b], 0.3, [0]); slab(tile, [o[4], o[5], b, a], 0.3, [0])
    for (let i = 1; i < 4; i++) slab(tile, [o[i], o[i + 1], a], 0.3, [0])
  }
  // ---- glazed south porch
  {
    const x0 = 1.0, x1 = 4.8, y0 = -15.3, y1 = -9.95, z = 3.9
    const g = (f: Face, l: number, n: number) => {
      const w = (2 * l) / n
      wall(dark, f, rect(-l, l, 0, z), Array.from({ length: n }, (_, i) => ({ ring: rect(-l + i * w + 0.09, -l + (i + 1) * w - 0.09, 1.5, z - 0.25), depth: detail ? 0.08 : 0, back: win })))
    }
    g(faceAB([x0, y0], [x1, y0]), (x1 - x0) / 2, detail ? 3 : 2); g(faceAB([x1, y0], [x1, y1]), (y1 - y0) / 2, detail ? 4 : 2); g(faceAB([x0, y1], [x0, y0]), (y1 - y0) / 2, detail ? 4 : 2)
    const e: V3[] = [[x0 - 0.12, y0 - 0.12, z], [x1 + 0.12, y0 - 0.12, z], [x1 + 0.12, y1, z], [x0 - 0.12, y1, z]], m = (x0 + x1) / 2
    dark.cap(e, false)
    win.tri(e[0], e[1], [m, y0 + 1.9, 5.5]); win.quad(e[1], e[2], [m, y1, 5.5], [m, y0 + 1.9, 5.5]); win.quad(e[3], e[0], [m, y0 + 1.9, 5.5], [m, y1, 5.5])
  }

  // ---- tower
  const FS = face(TCX, TCY - TH, 0, -1), FN = face(TCX, TCY + TH, 0, 1), FE = face(TX1, TCY, 1, 0), FW = face(TX0, TCY, -1, 0)
  /** Belfry opening: an oculus over two louvred lancets in a deep recess of glazed orders. */
  const belfry = (): Hole => {
    const O = [[1.87, 2.4], [1.52, 2.05], [1.17, 1.7]], zs = 30.55, bottom = [25.25, 25.4, 25.6]
    const A = O.map(([h, R], i) => arch(0, h, bottom[i], zs, R, K))
    const inner: Hole = { ring: A[1], to: A[2], depth: 0.3, side: dark, back: brick, holes: [
      pane(circle(0, 30.75, 0.86, detail ? 16 : 10), dark, 0.3),
      ...[-0.53, 0.53].map((c) => pane(arch(c, 0.43, 25.75, 28.9, 0.62, k), dark, 0.3)),
    ] }
    return detail ? { ring: A[0], depth: 0.3, side: dark, back: brick, holes: [inner] } : { ...inner, ring: A[0], to: A[1], depth: 0.6 }
  }
  const louvres = (f: Face) => {
    const slat = (s: number, h: number, z: number) => profile(brick, f, s - h, s + h, [[-1.0, z + 0.22], [-0.83, z], [-0.83, z + 0.07], [-1.0, z + 0.29]], () => brick)
    if (!detail) return
    for (const c of [-0.53, 0.53]) for (let i = 0; i < 9; i++) { const z = 25.85 + i * 0.4; slat(c, z > 28.9 ? 0.3 : 0.42, z) }
    for (let i = -2; i <= 1; i++) { const z = 30.75 + i * 0.36; slat(0, Math.sqrt(0.72 - Math.max(Math.abs(z - 30.75), Math.abs(z + 0.29 - 30.75)) ** 2), z) }
  }
  /** The sunk field between the tower's corner strips, its top a row of little arches. */
  const field = (z0: number, holes: Hole[]): Hole => {
    const h = 4.85, n = 13, w = (2 * h) / n, r: P2[] = [[-h, z0], [h, z0]]
    if (detail) for (let i = 0; i < n; i++) { const c = h - (i + 0.5) * w; for (let q = 0; q <= 4; q++) r.push([c + w * 0.33 * Math.cos((q * Math.PI) / 4), 33.75 + w * 0.33 * Math.sin((q * Math.PI) / 4)]); if (i < n - 1) r.push([c - w * 0.33, 33.4], [c - w * 0.67, 33.4]) }
    else r.push([h, 33.8], [-h, 33.8])
    return { ring: r, depth: 0.24, back: brick, holes }
  }
  const gable: P2[] = [[TH, T_EAVE], [0, T_GABLE], [-TH, T_EAVE]]
  const slit = (s: number, z: number, h: number): Hole => pane(arch(s, 0.27, z, z + h - 0.27, 0.27, k))
  const eye = (s: number, z: number, r: number): Hole => pane(circle(s, z, r, detail ? 14 : 8))
  const clockHole: Hole = { ring: rect(-1.75, 1.75, 35.65, 39.05), depth: 0.12, back: brick }
  const tower = (f: Face, z: number, holes: Hole[], slits: boolean) =>
    wall(brick, f, [[-TH, z], [TH, z], ...gable], [...holes, clockHole, ...(detail ? [-4.3, -3.4, -2.3, -0.9, 0.9, 2.3, 3.4, 4.3].map((s): Hole => ({ ring: rect(s - 0.1, s + 0.1, 35.1, 35.3), depth: 0.1, side: dark, back: dark })) : []), ...(slits ? [slit(-2.75, 35.95, 1.5), slit(2.75, 35.95, 1.5), slit(0, 40.2, 1.6)] : [eye(-3.0, 36.5, 0.46), eye(3.0, 36.5, 0.46), eye(0, 41.0, 0.55)])])
  tower(FS, 22, [field(25.0, [belfry()])], true)
  tower(FN, 21, [field(25.0, [belfry()])], true)
  // east: a blind arch, latticed, half hidden by the roof
  { const holes: Hole[] = []
    if (detail) for (let r = 0; r < 7; r++) for (let c = -4; c <= 4; c++) { const s = c * 0.36 + (r % 2 ? 0.18 : 0), z = 29.9 + r * 0.36; if (Math.abs(s) < (z < 31 ? 1.55 : 1.55 - (z - 31) * 0.85)) holes.push({ ring: rect(s - 0.08, s + 0.08, z, z + 0.16), depth: 0.12, side: dark, back: dark }) }
    tower(FE, 21, [field(27.0, [{ ring: arch(0, 1.95, 27.6, 30.55, 2.45, K), to: arch(0, 1.72, 27.6, 30.55, 2.22, K), depth: 0.25, side: dark, back: brick, holes }])], false) }
  // the tower stands 0.65 m before the aisles' west walls: its sides run down to the ground there
  wall(brick, FS, rect(-TH, -TH + 0.8, 0, 22)); wall(brick, FN, rect(TH - 0.8, TH, 0, 21))
  louvres(FS); louvres(FN); louvres(FW)
  // west: the whole height, with the great window, the round window and the portal's opening
  {
    const G = [[1.9, 2.2], [1.5, 1.8], [1.05, 1.35]], zb = [16.55, 16.6, 16.7], zs = 21.85, A = G.map(([h, R], i) => arch(0, h, zb[i], zs, R, K))
    const great: Hole = !detail ? { ring: A[0], to: A[1], depth: 0.5, side: dark, back: brick, holes: [pane(circle(0, 21.35, 0.82, 8)), ...[-0.66, 0, 0.66].map((c) => pane(arch(c, 0.24, 16.85, 19.85, 0.3, k)))] } : { ring: A[0], depth: 0.25, side: dark, back: brick, holes: [{ ring: A[1], to: A[2], depth: 0.25, side: dark, back: brick, holes: [
      pane(circle(0, 21.35, 0.82, detail ? 16 : 10), win, 0.2),
      ...[-0.66, 0, 0.66].map((c) => pane(arch(c, 0.24, 16.85, 19.85, 0.3, k), win, 0.2)),
    ] }] }
    const n = detail ? 28 : 8
    const round: Hole = { ring: circle(0, 13.3, 1.9, n), to: circle(0, 13.3, 1.7, n), depth: 0.22, side: dark, back: brick, holes: [{ ring: circle(0, 13.3, 1.35, n), to: circle(0, 13.3, 1.05, n), depth: 0.22, side: dark, back: win }] }
    if (!detail) Object.assign(round, { to: circle(0, 13.3, 1.05, n), depth: 0.4, back: win, holes: [] })
    tower(FW, 0, [field(25.25, [belfry()]), { ring: rect(-4.85, 4.85, 16.4, 24.85), depth: 0.24, back: brick, holes: [great] }, round, { ring: arch(0, 2.0, 0, 5.4, 2.5, 4), depth: 0, bare: true }], false)
    frieze(FW, -5.0, 5.0, 16.05, 0.6); string(FW, -5.0, 5.0, 16.32, 0.2, 0.24)
    if (detail) { // tracery: the great rose's six foils and the round window's lattice, as bars
      for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 3, q = (r: number, z: number): [P2, P2] => [[-r * Math.cos(a), z - r * Math.sin(a)], [r * Math.cos(a), z + r * Math.sin(a)]]; bar(dark, FW, ...q(1.0, 13.3), 0.09, -0.36, -0.46); bar(dark, FW, ...q(0.78, 21.35), 0.08, -0.84, -0.96) }
    }
    // corner buttresses with little gabled heads
    for (const s of [-5.65, 5.65]) {
      pier(FW, s, 1.2, [[5.4, 0.95], [9.95, 0.75], [13.35, 0.55]])
      plate(brick, FW, [[s - 0.45, 12.6], [s + 0.45, 12.6], [s + 0.45, 16.1], [s, 17.0], [s - 0.45, 16.1]], 0.5, -0.05, detail ? [{ ring: arch(s, 0.17, 14.4, 15.6, 0.22, 2), depth: 0.1, side: dark, back: dark }] : [])
      for (const q of detail ? [-1, 1] : []) bar(dark, FW, [s + q * 0.6, 16.0], [s - q * 0.04, 17.12], 0.18, 0.58, -0.05)
      box(dark, FW, s - 0.68, s + 0.68, 0.4, 2.1, 1.04)
    }
    // the portal: a gabled front between posts, four stepped orders, brick and glazed brick by turns
    const D = 0.95, orders = 4, wO = 2.4, wI = 0.95, dep = 0.5, zd = (i: number) => 1.5 + 0.12 * i
    const ringAt = (i: number, z = zd(i)) => { const h = wO + ((wI - wO) * i) / (orders - 1); return arch(0, h, z, 5.4, h + 0.55, detail ? 11 : 3) }
    const order = (i: number): Hole => ({ ring: ringAt(i), depth: dep, side: i % 2 ? brick : dark, ...(i < orders - 1
      ? { back: i % 2 ? dark : brick, holes: [order(i + 1)] }
      : { back: gold, holes: [{ ring: arch(0, wI - 0.12, 4.95, 5.4, wI + 0.43, K), depth: 0.12, back: win }, ...(detail ? [-1, 1].flatMap((q) => [0, 1, 2].map((r): Hole => ({ ring: rect(q * 0.45 - 0.3, q * 0.45 + 0.3, 2.0 + r * 0.98, 2.8 + r * 0.98), depth: 0.07, side: dark, back: gold }))) : [])] }) })
    const tre: P2[] = [] // the mosaic's trefoil frame
    for (let l = 0; l < 3; l++) for (let q = 0; q <= 4; q++) { const a = Math.PI / 2 + (l * 2 * Math.PI) / 3, b = a - 1.75 + (q * 3.5) / 4; tre.push([0.3 * Math.cos(a) + 0.28 * Math.cos(b), 9.65 + 0.3 * Math.sin(a) + 0.28 * Math.sin(b)]) }
    plate(brick, FW, [[-2.8, 0], [2.8, 0], [2.8, 8.2], [0, 11.7], [-2.8, 8.2]], D, -0.05, [order(0), { ring: detail ? tre : circle(0, 9.75, 0.5, 6), depth: 0.1, side: brick, back: dark }])
    if (detail) { plate(gold, FW, circle(0, 9.92, 0.14, 8), D - 0.02, D - 0.15); plate(gold, FW, [[-0.22, 9.35], [0.22, 9.35], [0.13, 9.8], [-0.13, 9.8]], D - 0.02, D - 0.15) }
    for (const q of [-1, 1]) {
      bar(dark, FW, [q * 2.95, 8.15], [0, 11.85], 0.34, D + 0.14, -0.05)
      box(brick, FW, q * 3.25 - 0.5, q * 3.25 + 0.5, 0, 8.05, D + 0.12); box(dark, FW, q * 3.25 - 0.58, q * 3.25 + 0.58, 8.05, 8.35, D + 0.2)
      box(dark, FW, q * 3.25 - 0.57, q * 3.25 + 0.57, 0.4, 1.95, D + 0.2)
      if (detail) string(FW, q * 3.25 - 0.56, q * 3.25 + 0.56, 5.5, D + 0.2, 0.18)
      // the low wings beside it, each with three small lancets under a sloping top
      const s = q * 4.4
      wall(brick, FW, rect(s - 0.68, s + 0.68, 0, 6.6), (detail ? [-0.42, 0, 0.42] : [-0.36, 0.36]).map((c) => pane(arch(s + c, 0.14, 2.55, 4.55, 0.2, detail ? 2 : 1), dark, 0.14)), 0.55)
      profile(dark, FW, s - 0.68, s + 0.68, [[-0.05, 6.55], [0.7, 6.55], [0.7, 6.75], [-0.05, 7.9]], (i) => (i === 3 ? null : dark))
      plinth(face(TX0 - 0.55, TCY, -1, 0), s - 0.68, s + 0.68, 2.0)
    }
    box(brick, FW, -0.42, 0.42, 11.35, 12.8, D + 0.05); box(dark, FW, -0.5, 0.5, 12.8, 13.0, D + 0.13); if (detail) plate(dark, FW, arch(0, 0.18, 11.85, 12.35, 0.22, 2), D + 0.12, D)
    box(dark, FW, -1.75, 1.75, 0.4, 1.45, D + 0.35) // the step before the sill
  }
  // clocks on all four gables
  const roman = ['X II', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  for (const f of [FS, FN, FE, FW]) {
    const zc = 37.35, d1 = -0.03, d0 = -0.14
    for (let i = 0; i < 12; i++) {
      const a = Math.PI / 2 - (i * Math.PI) / 6, o: P2 = [Math.cos(a), Math.sin(a)], t: P2 = [Math.sin(a), -Math.cos(a)]
      const q = (r: number, x: number): P2 => [o[0] * r + t[0] * x, zc + o[1] * r + t[1] * x]
      if (!detail) { const [a, b, c, e] = [q(1.15, 0.11), q(1.65, 0.11), q(1.65, -0.11), q(1.15, -0.11)]; gold.quad(pt(f, ...a, d1), pt(f, ...b, d1), pt(f, ...c, d1), pt(f, ...e, d1)); continue }
      const s = roman[i].replace(' ', ''), w = 0.13, n = s.length + (s.match(/[XV]/g)?.length ?? 0) * 0.7
      let x = (-n * w) / 2
      for (const c of s) {
        const l = c === 'I' ? w : w * 1.7, m = x + l / 2
        if (c === 'I') bar(gold, f, q(1.16, m), q(1.62, m), 0.085, d1, d0)
        else if (c === 'V') { bar(gold, f, q(1.16, m), q(1.62, m - 0.09), 0.085, d1, d0); bar(gold, f, q(1.16, m), q(1.62, m + 0.09), 0.085, d1 + 0.012, d0) }
        else { bar(gold, f, q(1.16, m - 0.08), q(1.62, m + 0.08), 0.085, d1, d0); bar(gold, f, q(1.16, m + 0.08), q(1.62, m - 0.08), 0.085, d1 + 0.012, d0) }
        x += l
      }
    }
    const hand = (a: P2, b: P2, w: number, d1: number) => { // flat in the low model
      if (detail) return bar(gold, f, a, b, w, d1, d0)
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * w / 2, z = ((b[0] - a[0]) / l) * w / 2
      gold.quad(pt(f, a[0] - x, a[1] - z, d1), pt(f, b[0] - x, b[1] - z, d1), pt(f, b[0] + x, b[1] + z, d1), pt(f, a[0] + x, a[1] + z, d1))
    }
    hand([0.2, zc - 0.35], [-0.55, zc + 1.0], detail ? 0.09 : 0.14, 0.03)
    hand([-0.12, zc - 0.3], [0.32, zc + 0.75], detail ? 0.12 : 0.16, 0.0)
    box(dark, f, -1.85, 1.85, 39.15, 39.4, 0.35)
    box(brick, f, -TH, TH, 34.35, 34.6, 0.12) // the step under the gables
  }
  // ---- spire: eight sides, four arrises to the tower's corners and four to the gables
  {
    const e = 0.22, h = TH + e, tip: V3 = [TCX, TCY, SPIRE]
    const cor: V3[] = [[TCX - h, TCY - h, T_EAVE - 0.15], [TCX + h, TCY - h, T_EAVE - 0.15], [TCX + h, TCY + h, T_EAVE - 0.15], [TCX - h, TCY + h, T_EAVE - 0.15]]
    const apx: V3[] = [[TCX, TCY - h, T_GABLE + 0.35], [TCX + h, TCY, T_GABLE + 0.35], [TCX, TCY + h, T_GABLE + 0.35], [TCX - h, TCY, T_GABLE + 0.35]]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, a = cor[i], b = cor[j], t = apx[i]
      for (const [p, q] of [[a, t], [t, b]] as [V3, V3][]) {
        copper.tri(p, q, tip)
        // the verge: down and back to the brick
        const n: V3 = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][i] as V3, lo = (v: V3): V3 => [v[0], v[1], v[2] - 0.42], back = (v: V3): V3 => [v[0] - n[0] * (e + 0.1), v[1] - n[1] * (e + 0.1), v[2]]
        copper.quad(lo(p), lo(q), q, p); copper.quad(back(lo(p)), back(lo(q)), lo(q), lo(p))
      }
    }
    if (detail) { // rolls on the arrises and the sleeve near the tip
      const r = 0.09
      for (const v of [...cor, ...apx]) { const o = Math.hypot(v[0] - TCX, v[1] - TCY), u = [(v[0] - TCX) / o, (v[1] - TCY) / o], w = [-u[1] * r, u[0] * r]
        const s = (p: V3, k: number): V3[] => [[p[0] + (w[0] - u[0] * 0.14) * k, p[1] + (w[1] - u[1] * 0.14) * k, p[2]], [p[0] + u[0] * 0.09 * k, p[1] + u[1] * 0.09 * k, p[2]], [p[0] - (w[0] + u[0] * 0.14) * k, p[1] - (w[1] + u[1] * 0.14) * k, p[2]]]
        const a = s(v, 1), b = s([tip[0], tip[1], SPIRE - 1], 0.6)
        copper.quad(a[1], a[0], b[0], b[1]); copper.quad(a[2], a[1], b[1], b[2]) }
      const rr = (z: number) => (5.95 * (SPIRE - z)) / (SPIRE - T_GABLE)
      solid(copper, [ngon(TCX, TCY, 66.5, rr(66.5) + 0.12, 8), ngon(TCX, TCY, 66.9, rr(66.9) + 0.12, 8)])
    }
    solid(copper, [ngon(TCX, TCY, SPIRE - 1.6, 0.42, 8), ngon(TCX, TCY, 72.6, 0.12, 8)])
    ball(gold, TCX, TCY, 73.0, detail ? 0.42 : 0.5, detail ? 12 : 6)
    solid(gold, [ngon(TCX, TCY, 73.3, 0.07, 4), ngon(TCX, TCY, 75.1, 0.06, 4)])
    // weathercock
    const f = face(TCX, TCY, 0, -1)
    plate(gold, f, detail ? [[-0.55, 74.95], [0.1, 74.75], [0.45, 74.95], [0.5, 75.35], [0.72, 75.42], [0.5, 75.62], [0.3, 75.55], [0.12, 75.15], [-0.25, 75.1], [-0.45, 75.6], [-0.75, 75.5]] : [[-0.6, 75.4], [0, 74.8], [0.6, 75.5], [0, 75.1]], 0.05, -0.05)
  }
  // ---- fleche on the ridge: a hexagon with corners to north and south, open below its spirelet
  {
    const x = 6.65, y = CY, hex = (z: number, r: number) => ngon(x, y, z, r, 6, Math.PI / 2)
    solid(copper, [hex(26.6, 1.95), hex(31.45, 1.6)]); solid(copper, [hex(31.4, 1.7), hex(31.65, 1.7)])
    for (let i = 0; i < 6; i++) { const a = Math.PI / 2 + (i * Math.PI) / 3, c = (r: number): P2 => [x + r * Math.cos(a), y + r * Math.sin(a)]; const [p, q] = [c(1.42), c(1.32)]; solid(copper, [ngon(p[0], p[1], 31.6, 0.2, detail ? 6 : 4, a), ngon(q[0], q[1], 33.9, 0.18, detail ? 6 : 4, a)], false, false) }
    solid(copper, [hex(33.75, 1.58), hex(34.0, 1.62)])
    copper.loft([hex(34.0, 1.42), hex(47.0, 0.09)])
    // the little gables round its foot
    for (let i = 0; i < 6; i++) { const r = hex(34.0, 1.6), a = r[i], b = r[(i + 1) % 6], f = faceAB([a[0], a[1]], [b[0], b[1]]); plate(copper, f, [[-0.74, 34.0], [0.74, 34.0], [0, 35.2]], 0.02, -0.5); if (detail) for (const q of [-1, 1]) bar(copper, f, [q * 0.78, 34.0], [0, 35.26], 0.12, 0.09, -0.3) }
    ball(dark, x, y, 47.6, detail ? 0.26 : 0.34)
    solid(dark, [ngon(x, y, 46.7, 0.09, 4), ngon(x, y, 49.0, 0.05, 4)])
    box(dark, face(x, y, 0, -1), -0.36, 0.36, 48.4, 48.52, 0.05, -0.05)
  }

  if (process.env.COUNT) console.log([brick, tile, copper, win, dark, gold].map((q) => q.triangles).join(' '))
  finishModel('kiel-nikolaikirche', detail, [
    { part: brick, material: finish('kiel-brick', 0xa4685a) },
    { part: tile, material: finish('kiel-roof-tile', 0xcf7455) },
    { part: copper, material: finish('kiel-copper-green', 0x86b5a2) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('glazed-brick', 0x5d5250) },
    { part: gold, material: finish('oak-gilt', 0xbd8c50) },
  ].map((q) => ({ part: q.part, material: { ...q.material, ...(['kiel-brick', 'kiel-copper-green', 'glazed-brick', 'oak-gilt'].includes(q.material.name) ? { floodlight: flood } : {}) } })), detail ? 40000 : 6500, detail ? 1_500_000 : 245_000)
}

if (import.meta.main) { build(false); build(true) }
