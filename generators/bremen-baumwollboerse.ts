/**
 * Bremer Baumwollbörse, Wachtstraße 17-24, Bremen: the cotton exchange of
 * 1900-1902 by Johann Poppe. The model shows it as it stands now: the front
 * was refaced in sandstone in 1922-1924, the war destroyed the rear, and
 * after it the damaged tower top came down (dates: German Wikipedia, "Bremer
 * Baumwollbörse"). No older picture was used for the shape.
 *
 * Frame: x right, y forward, z up, metres, turned by the placement's bearing
 * of 42.4 degrees. The front of the tower faces north, the west wing runs
 * down the Wachtstraße (x -20.5), the north wing along the Balgebrückstraße
 * side (y 26-27.5). z 0 is the lowest map terrain under the plan (7.94 m).
 *
 * Sources
 *  - OSM way/164231491 and its parts 111503789, 247310773, 247310763;
 *    building passage way/164426069. (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0.
 *  - Photos on Wikimedia Commons: BaumwollboerseBremen-1.jpg (Jürgen Howaldt,
 *    CC BY-SA 2.0 de, 6 May 2006): both street fronts and the tower, camera
 *    solved, most heights; Baumwollbörse Bremen 0262/0264.JPG (Bin im Garten,
 *    CC BY-SA 3.0, 17 July 2009): entrance; Bremen Markt Südseite914.jpg
 *    (Ulamm, CC BY-SA 4.0, 1 Sept 2018): tower top unchanged; Mitte - Bremen
 *    Cotton Exchange - 20240908145316.jpg (Qwertzu42, CC BY-SA 4.0, 2024) and
 *    Bremen Baumwollboerse Innenhof.jpg (Www Mi-Lan DE, CC BY-SA 3.0, 2013):
 *    court; BaumwollboerseBremen-1a/-1b.jpg (Howaldt, 2007): the vaulted
 *    carriage passage.
 *
 * Measured: plan (OSM), eaves 34.3, north ridge 32.5, lift houses (LoD2);
 * storeys, tower terrace 33.95, upper octagon 38.6, oriels (solved photo).
 * Estimated: bays of the far half of the west wing, all court windows beyond
 * the photographed corner, mast top 50. Invented: roof lights' exact places.
 * Doubts: which of the north bays holds the passage follows OSM alone.
 * The walls towards the car park next door (way/111503791) are bare.
 *
 * The helpers up to makeKit and `save` are also used by bremen-gerichtshaus.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type XY = [number, number]

// ===== Triangulation ========================================================
// Ear clipping; holes are joined by bridges tested against the ring as it
// grows, so many holes never leave a gap. Fails loudly.
export const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const ringArea = (r: XY[]) => r.reduce((s: number, p: XY, i: number) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
export const orient = (r: XY[], ccw: boolean) => ((ringArea(r) > 0) === ccw ? r : [...r].reverse())
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < -1e-12 && d3 * d4 < -1e-12
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
export function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h: XY[]) => orient(h, false)).sort((a: XY[], b: XY[]) => Math.max(...b.map((p: XY) => p[0])) - Math.max(...a.map((p: XY) => p[0])))
  hs.forEach((h: XY[], hi: number) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
      const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
      if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best as [number, number, number]
    ring = [...ring.slice(0, j + 1), ...h.slice(i), ...h.slice(0, i), h[i], ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_: XY, i: number) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      const k = idx.findIndex((_: number, k2: number) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error('triangulate: stuck')
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i: number) => ring[i]))
  return tris
}

// ===== Primitives ===========================================================
/** A convex polygon, wound to face `out`. */
export function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a: V3, i: number) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-6) part.tri(a, b, c)
  }
}
/** A wall frame from a to b: s along it, d out of it (right of travel), h up. */
export function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  return { a, b, L, t, o, P, N: [o[0], o[1], 0] as V3 }
}
export type Face = ReturnType<typeof face>
/** The same face shifted out by d (s unchanged). */
export const shift = (F: Face, d: number): Face => face([F.a[0] + F.o[0] * d, F.a[1] + F.o[1] * d], [F.b[0] + F.o[0] * d, F.b[1] + F.o[1] * d])
export const rect = (s0: number, s1: number, h0: number, h1: number): XY[] => [[s0, h0], [s1, h0], [s1, h1], [s0, h1]]

export type Head = 'flat' | 'round' | 'point'
export type Open = { s: number; w: number; h0: number; h1: number; head?: Head; hs?: number; lights?: number; trans?: number[]; fr?: number; glass?: 'win' | 'door' | 'none'; plain?: boolean; low?: boolean; dep?: number }


/** Building helpers over a set of parts; `trim` takes frames and mouldings, `door` the door leaves. */
export function makeKit(detail: boolean, stone: Part, win: Part, roof: Part, ARC = detail ? 4 : 3) {
  // ----- basic solids ---------------------------------------------------------
  function flat(part: Part, F: Face, pts: XY[], d: number, side = 1) {
    for (const t of triangulate(pts)) poly(part, t.map(([s, h]: XY) => F.P(s, h, d)), [F.N[0] * side, F.N[1] * side, 0])
  }
  /** A box on a face: s0..s1, h0..h1, d0..d1 out. `skip`: f(ront) k(back) l r t b. */
  function fbox(part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = 'k') {
    const P = F.P, N = F.N, T: V3 = [F.t[0], F.t[1], 0]
    if (!skip.includes('f')) poly(part, [P(s0, h0, d1), P(s1, h0, d1), P(s1, h1, d1), P(s0, h1, d1)], N)
    if (!skip.includes('k')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h1, d0), P(s0, h1, d0)], [-N[0], -N[1], 0])
    if (!skip.includes('l')) poly(part, [P(s0, h0, d0), P(s0, h0, d1), P(s0, h1, d1), P(s0, h1, d0)], [-T[0], -T[1], 0])
    if (!skip.includes('r')) poly(part, [P(s1, h0, d0), P(s1, h0, d1), P(s1, h1, d1), P(s1, h1, d0)], T)
    if (!skip.includes('t')) poly(part, [P(s0, h1, d0), P(s1, h1, d0), P(s1, h1, d1), P(s0, h1, d1)], [0, 0, 1])
    if (!skip.includes('b')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h0, d1), P(s0, h0, d1)], [0, 0, -1])
  }
  /** An axis-aligned box; skip: s(outh) n w e t b. */
  function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
    fbox(part, face([x0, y0], [x1, y0]), 0, x1 - x0, z0, z1, -(y1 - y0), 0, skip.replace(/[nsew]/g, (c: string) => ({ s: 'f', n: 'k', w: 'l', e: 'r' })[c] as string))
  }
  /** A thick plate: outline `pts` in the face plane, from depth d0 to d1. */
  function plate(part: Part, F: Face, pts0: XY[], d0: number, d1: number, back = false) {
    const pts = orient(pts0, true)
    flat(part, F, pts, d1)
    if (back) flat(part, F, pts, d0, -1)
    pts.forEach((p: XY, i: number) => {
      const q = pts[(i + 1) % pts.length], ds = q[0] - p[0], dh = q[1] - p[1]
      if (Math.hypot(ds, dh) < 1e-6) return
      poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [F.t[0] * dh, F.t[1] * dh, -ds])
    })
  }
  /** A surface of revolution [r, z][], rounded shading unless `flat`. */
  function lathe(part: Part, cx: number, cy: number, prof: [number, number][], n: number, o: { bottom?: boolean; ph?: number; flat?: boolean; top?: boolean } = {}) {
    const ph = o.ph ?? Math.PI / n
    const at = (r: number, z: number, i: number): V3 => [cx + r * Math.cos(ph + (2 * Math.PI * i) / n), cy + r * Math.sin(ph + (2 * Math.PI * i) / n), z]
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], dz = z1 - z0, dr = r1 - r0
      for (let i = 0; i < n; i++) {
        const m = ph + (2 * Math.PI * (i + 0.5)) / n
        const out: V3 = [Math.cos(m) * dz, Math.sin(m) * dz, -dr]
        const q = [at(r0, z0, i), at(r0, z0, i + 1), at(r1, z1, i + 1), at(r1, z1, i)]
        if (!o.flat) {
          const l = Math.hypot(dz, dr) || 1
          const nn = (j: number): V3 => { const a = ph + (2 * Math.PI * j) / n; return [(Math.cos(a) * dz) / l, (Math.sin(a) * dz) / l, -dr / l] }
          const u: number[] = [0, 0]
          if (r0 > 1e-6) part.tri(q[0], q[1], q[2], u, u, u, [nn(i), nn(i + 1), nn(i + 1)])
          if (r1 > 1e-6) part.tri(q[0], q[2], q[3], u, u, u, [nn(i), nn(i + 1), nn(i)])
        } else if (r0 < 1e-6) poly(part, [q[0], q[2], q[3]], out)
        else if (r1 < 1e-6) poly(part, [q[0], q[1], q[2]], out)
        else poly(part, q, out)
      }
    }
    const cap = (r: number, z: number, up: number) => { if (r > 1e-6) poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(r, z, i)), [0, 0, up]) }
    if (o.top !== false) cap(prof[prof.length - 1][0], prof[prof.length - 1][1], 1)
    if (o.bottom) cap(prof[0][0], prof[0][1], -1)
  }
  /** A capped tapered tube between two points. */
  function limb(part: Part, a: V3, b: V3, r0: number, r1: number, n = detail ? 5 : 4) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), w = d.map((v: number) => v / l)
    const up = Math.abs(w[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
    let u = [up[1] * w[2] - up[2] * w[1], up[2] * w[0] - up[0] * w[2], up[0] * w[1] - up[1] * w[0]]; const lu = Math.hypot(...u); u = u.map((v: number) => v / lu)
    const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
    const dir = (i: number): V3 => { const c = Math.cos((2 * Math.PI * (i + 0.5)) / n), s = Math.sin((2 * Math.PI * (i + 0.5)) / n); return [u[0] * c + v[0] * s, u[1] * c + v[1] * s, u[2] * c + v[2] * s] }
    const at = (p: V3, r: number, i: number): V3 => { const e = dir(i); return [p[0] + e[0] * r, p[1] + e[1] * r, p[2] + e[2] * r] }
    for (let i = 0; i < n; i++) {
      const e = dir(i), f = dir(i + 1), o: number[] = [0, 0], [p, q, r, s] = [at(a, r0, i), at(a, r0, i + 1), at(b, r1, i + 1), at(b, r1, i)]
      part.tri(p, q, r, o, o, o, [e, f, f]); part.tri(p, r, s, o, o, o, [e, f, e])
    }
    poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(a, r0, i)), [-w[0], -w[1], -w[2]])
    poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(b, r1, i)), [w[0], w[1], w[2]])
  }

  // ----- openings ---------------------------------------------------------------
  /** Outline of an opening, grown by g (feet not lowered). */
  function shape(o: Open, g = 0, n = ARC): XY[] {
    const a = o.w / 2 + g
    if (!o.head || o.head === 'flat') return rect(o.s - a, o.s + a, o.h0, o.h1 + g)
    const hs = o.hs ?? (o.head === 'round' ? o.h1 - o.w / 2 : o.h1 - o.w), pts: XY[] = [[o.s - a, o.h0], [o.s + a, o.h0]]
    if (o.head === 'round') {
      const ry = o.h1 - hs + g
      for (let i = 0; i <= 2 * n; i++) pts.push([o.s + a * Math.cos((Math.PI * i) / (2 * n)), hs + ry * Math.sin((Math.PI * i) / (2 * n))])
      return pts
    }
    // two-centred pointed arch, apex at h1 (+ g scaled)
    const a0 = o.w / 2, rise = o.h1 - hs, c = (rise * rise - a0 * a0) / (2 * a0), r = a0 + c + g, th = Math.acos(Math.min(1, c / r))
    for (let i = 0; i <= n; i++) pts.push([o.s - c + r * Math.cos((th * i) / n), hs + r * Math.sin((th * i) / n)])
    for (let i = n - 1; i >= 0; i--) pts.push([o.s + c - r * Math.cos((th * i) / n), hs + r * Math.sin((th * i) / n)])
    return pts
  }
  /** Reveal round an opening, facing into it. */
  function reveal(part: Part, F: Face, pts0: XY[], d0: number, d1: number) {
    const r = orient(pts0, true)
    r.forEach((p: XY, i: number) => {
      const q = r[(i + 1) % r.length], ds = q[0] - p[0], dh = q[1] - p[1]
      if (Math.hypot(ds, dh) > 1e-6) poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [-F.t[0] * dh, -F.t[1] * dh, ds])
    })
  }
  /** Only the face of the band round a round head, d proud: for small frames. */
  function ringFlat(part: Part, F: Face, o: Open, g: number, d: number, n = ARC) {
    const A = shape(o, 0, n).slice(1), B = shape(o, g, n).slice(1)
    A.push([o.s - o.w / 2, o.h0]); B.push([o.s - o.w / 2 - g, o.h0])
    for (let i = 0; i < A.length - 1; i++) poly(part, [A[i], A[i + 1], B[i + 1], B[i]].map(([x, y]: XY) => F.P(x, y, d)), F.N)
  }
  /** The band between an opening and its outline grown by g, d proud. */
  function surround(part: Part, F: Face, o: Open, g: number, d: number, d0 = 0) {
    if (!o.head || o.head === 'flat') {
      const a = o.w / 2
      fbox(part, F, o.s - a - g, o.s - a, o.h0, o.h1, d0, d, 'kt')
      fbox(part, F, o.s + a, o.s + a + g, o.h0, o.h1, d0, d, 'kt')
      fbox(part, F, o.s - a - g, o.s + a + g, o.h1, o.h1 + g, d0, d)
      return
    }
    const A = shape(o, 0).slice(1), B = shape(o, g).slice(1), n = A.length
    A.push([o.s - o.w / 2, o.h0]); B.push([o.s - o.w / 2 - g, o.h0])
    for (let i = 0; i < n; i++) {
      const [p, q, u, v] = [A[i], A[i + 1], B[i + 1], B[i]]
      poly(part, [F.P(p[0], p[1], d), F.P(q[0], q[1], d), F.P(u[0], u[1], d), F.P(v[0], v[1], d)], F.N)
      const no = (a: XY, b: XY, k: number): V3 => [F.t[0] * (b[1] - a[1]) * k, F.t[1] * (b[1] - a[1]) * k, -(b[0] - a[0]) * k]
      poly(part, [F.P(v[0], v[1], d0), F.P(u[0], u[1], d0), F.P(u[0], u[1], d), F.P(v[0], v[1], d)], no(v, u, 1))
      poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d), F.P(p[0], p[1], d)], no(p, q, -1))
    }
  }
  /**
   * A wall over `outline` with openings. Detail: real holes with reveals,
   * glass at the back, stone mullions and transoms. Low: flat panels, stone
   * at 0.06 and glass at 0.12 proud.
   */
  function wall(part: Part, F: Face, outline: XY[], opens: Open[], rev: Part = stone) {
    if (!detail) {
      const cut = opens.filter((o: Open) => o.glass === 'none')
      for (const t of triangulate(outline, cut.map((o: Open) => shape(o)))) poly(part, t.map(([s, h]: XY) => F.P(s, h)), F.N)
      for (const o of opens) {
        if (o.glass === 'none') { reveal(rev, F, shape(o), -(o.dep ?? 0.6), 0); continue }
        if (o.low === false) continue
        const fr = o.fr ?? 0
        if (fr > 0) flat(stone, F, shape(o, fr), 0.06)
        flat(o.glass === 'door' ? roof : win, F, shape(o), fr > 0 ? 0.12 : 0.06)
      }
      return
    }
    for (const t of triangulate(outline, opens.map((o: Open) => shape(o)))) poly(part, t.map(([s, h]: XY) => F.P(s, h)), F.N)
    for (const o of opens) {
      const dep = o.dep ?? 0.24
      reveal(rev, F, shape(o), -dep, 0)
      if (o.glass !== 'none') flat(o.glass === 'door' ? roof : win, F, shape(o), -dep)
      const fr = o.fr ?? 0.16
      if (fr > 0) {
        if ((!o.head || o.head === 'flat') && o.h1 - o.h0 < 4.5) {
          const a = o.w / 2
          flat(stone, F, rect(o.s - a - fr, o.s - a, o.h0, o.h1), 0.06); flat(stone, F, rect(o.s + a, o.s + a + fr, o.h0, o.h1), 0.06); flat(stone, F, rect(o.s - a - fr, o.s + a + fr, o.h1, o.h1 + fr), 0.06)
        } else if (o.plain) ringFlat(stone, F, o, fr, 0.06)
        else surround(stone, F, o, fr, 0.08)
        if (!o.plain && o.glass !== 'none') fbox(stone, F, o.s - o.w / 2 - fr - 0.06, o.s + o.w / 2 + fr + 0.06, o.h0 - 0.16, o.h0, 0, 0.14)
      }
      if (o.glass === 'none') continue
      const top = o.head && o.head !== 'flat' ? (o.hs ?? o.h1 - o.w / 2) : o.h1, d = -dep + 0.1, b = 0.045
      const n = o.lights ?? 1
      for (let i = 1; i < n; i++) { const s = o.s - o.w / 2 + (o.w * i) / n; if (o.w / n > 0.8 || o.h1 - o.h0 > 4.5) fbox(stone, F, s - b, s + b, o.h0, top, -dep, d + 0.04, 'ktb'); else flat(stone, F, rect(s - b, s + b, o.h0, top), -dep + 0.07) }
      for (const h of o.trans ?? []) flat(stone, F, rect(o.s - o.w / 2, o.s + o.w / 2, h - b, h + b), -dep + 0.07)
    }
  }
  /** A bar between two points in the face plane. */
  function bar(part: Part, F: Face, p: XY, q: XY, w: number, d0: number, d1: number, thin = false) {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (-(q[1] - p[1]) / l) * (w / 2), ny = ((q[0] - p[0]) / l) * (w / 2)
    const c: XY[] = [[p[0] + nx, p[1] + ny], [p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny]]
    poly(part, c.map(([s, h]: XY) => F.P(s, h, d1)), F.N)
    if (thin) return
    for (const [a, b, k] of [[c[0], c[3], 1], [c[1], c[2], -1]] as [XY, XY, number][]) poly(part, [F.P(a[0], a[1], d0), F.P(b[0], b[1], d0), F.P(b[0], b[1], d1), F.P(a[0], a[1], d1)], [F.t[0] * nx * k, F.t[1] * nx * k, ny * k])
  }
  return { flat, fbox, box, plate, lathe, limb, shape, reveal, surround, ringFlat, wall, bar }
}

// ===== The building =========================================================
function build(detail: boolean) {
  const stone = new Part(), trim = new Part(), clinker = new Part(), win = new Part(), roof = new Part(), green = new Part()
  const K = makeKit(detail, trim, win, roof), { flat, fbox, box, plate, lathe, shape, reveal, surround, ringFlat, wall, bar } = K
  type Seg = [number, number, number] // s0, s1, how far this stretch stands out
  /** A moulding that breaks round the piers. */
  function string(part: Part, F: Face, segs: Seg[], h0: number, h1: number, d: number) {
    for (const [a, b, o] of segs) {
      if (detail) { const m = h0 + (h1 - h0) * 0.5; fbox(part, F, a, b, h0, m, o, o + d * 0.55, 'kt'); fbox(part, F, a, b, m, h1, o, o + d) } else fbox(part, F, a, b, h0, h1, o, o + d)
    }
  }
  /** An iron railing. */
  function rail(F: Face, s0: number, s1: number, z: number, h = 0.95, d = -0.2, step = 1.05) {
    if (!detail) return
    fbox(roof, F, s0, s1, z + h - 0.08, z + h, d - 0.05, d + 0.03, '')
    fbox(roof, F, s0, s1, z + 0.12, z + 0.18, d - 0.04, d + 0.02, 'k')
    const n = Math.max(1, Math.round((s1 - s0) / step))
    for (let i = 0; i <= n; i++) { const c = s0 + 0.04 + ((s1 - s0 - 0.08) * i) / n; fbox(roof, F, c - 0.035, c + 0.035, z, z + h - 0.08, d - 0.04, d + 0.03, 'tb') }
  }

  // ----- a street bay: arcade, three storeys in one tall arch, the storey over it ----
  const TALL = { h0: 7.2, h1: 20.4, hs: 18.35 }
  function tallArch(F: Face, s: number, w: number, dep = 0.38): Open {
    if (detail) {
      const a = s - w / 2, b = s + w / 2
      for (const [h0, h1] of [[10.4, 12.0], [15.05, 16.8]]) {
        fbox(trim, F, a, b, h0, h1, -dep, -0.16, 'klr')
        for (let i = 0; i < 4; i++) fbox(stone, F, a + (w * i) / 4 + 0.12, a + (w * (i + 1)) / 4 - 0.12, h0 + 0.25, h1 - 0.22, -0.16, -0.1, 'klr')
      }
      for (const [h0, h1] of [[7.2, 10.4], [12.0, 15.05], [16.8, 18.35]] as XY[]) for (let i = 1; i < 4; i++) fbox(trim, F, a + (w * i) / 4 - (i === 2 ? 0.1 : 0.06), a + (w * i) / 4 + (i === 2 ? 0.1 : 0.06), h0, h1, -dep, -dep + (i === 2 ? 0.2 : 0.12), 'ktb')
      for (const h of [9.35, 13.95, 18.35]) fbox(trim, F, a, b, h - 0.07, h + 0.07, -dep, -dep + 0.15, 'klr')
      for (const g of [-1, 1]) { const x = (g * w) / 4, t = Math.sqrt(1 - 0.25) * (TALL.h1 - TALL.hs); fbox(trim, F, s + x - 0.06, s + x + 0.06, 18.42, TALL.hs + t, -dep, -dep + 0.12, 'ktb') }
      fbox(trim, F, s - 0.09, s + 0.09, 18.42, TALL.h1, -dep, -dep + 0.16, 'ktb')
      // the balustrade panel under the first floor
      const n = 9
      for (let i = 0; i < n; i++) fbox(trim, F, a + (w * (i + 0.5)) / n - 0.1, a + (w * (i + 0.5)) / n + 0.1, 6.36, 6.95, 0, 0.12, 'ktb')
      fbox(trim, F, a - 0.1, b + 0.1, 6.95, 7.12, 0, 0.2)
      surround(trim, F, { s, w, h0: 7.2, h1: 20.4, hs: 18.35, head: 'round' }, 0.3, 0.1)
    } else { for (const [h0, h1] of [[10.4, 12.0], [15.05, 16.8]]) flat(trim, F, rect(s - w / 2, s + w / 2, h0, h1), 0.13); flat(trim, F, rect(s - 0.17, s + 0.17, 7.2, 20.3), 0.2); fbox(trim, F, s - w / 2 - 0.1, s + w / 2 + 0.1, 6.85, 7.2, 0, 0.3) }
    return { s, w, h0: TALL.h0, h1: TALL.h1, hs: TALL.hs, head: 'round', dep, fr: 0 }
  }
  function shopArch(F: Face, s: number, w: number, g: number, through = false): Open {
    if (detail && !through) {
      const a = s - w / 2, b = s + w / 2
      fbox(roof, F, a, b, 3.1, 3.4, -0.45, -0.2, 'klr'); fbox(roof, F, a, b, g, g + 0.45, -0.45, -0.25, 'klrb')
      for (const t of [0.33, 0.67]) fbox(roof, F, a + w * t - 0.06, a + w * t + 0.06, g + 0.45, 3.1, -0.45, -0.3, 'ktb')
      fbox(roof, F, s - 0.05, s + 0.05, 3.4, 5.15, -0.45, -0.35, 'ktb')
    }
    if (detail) { surround(trim, F, { s, w, h0: g, h1: 5.2, hs: 3.3, head: 'round' }, 0.32, 0.1); fbox(trim, F, s - 0.22, s + 0.22, 5.1, 5.85, 0.1, 0.28) }
    return { s, w, h0: g, h1: 5.2, hs: 3.3, head: 'round', dep: 0.45, fr: 0, glass: through ? 'none' : 'win' }
  }

  /** The corner oriel on a pavilion: a corbelled three-sided bay under a copper cap. */
  function oriel(F: Face, c: number) {
    const S0 = c - 2.15, S1 = c + 2.15, a = c - 1.15, b = c + 1.15, D = 0.95
    const plan = (g: number, d: number): XY[] => [[S0 - g * 0.6, 0], [a - g * 0.4, d + g], [b + g * 0.4, d + g], [S1 + g * 0.6, 0]]
    const lv = (p: XY[], z: number): V3[] => p.map(([s, d]: XY) => F.P(s, z, d))
    const skirt = (part: Part, p0: XY[], z0: number, p1: XY[], z1: number) => { const A = lv(p0, z0), B = lv(p1, z1); for (let i = 0; i < 3; i++) { const t = [A[i + 1][0] - A[i][0], A[i + 1][1] - A[i][1]], q = [A[i], A[i + 1], B[i + 1], B[i]]; const nx = t[1], ny = -t[0], hz = -(Math.hypot(...t)) * ((p1[1][1] - p0[1][1]) / Math.max(0.05, z1 - z0)); poly(part, [q[0], q[1], q[2]], [nx, ny, hz]); poly(part, [q[0], q[2], q[3]], [nx, ny, hz]) } }
    const cap = (part: Part, p: XY[], z: number, up: number) => poly(part, lv(p, z), [0, 0, up])
    // corbel
    if (detail) { skirt(trim, [[c - 0.5, 0], [c - 0.3, 0.12], [c + 0.3, 0.12], [c + 0.5, 0]], 4.95, [[S0 + 0.5, 0], [a, 0.7], [b, 0.7], [S1 - 0.5, 0]], 5.55); skirt(trim, [[S0 + 0.5, 0], [a, 0.7], [b, 0.7], [S1 - 0.5, 0]], 5.55, plan(0, D), 5.9) } else skirt(trim, [[S0 + 0.9, 0], [a + 0.3, 0.12], [b - 0.3, 0.12], [S1 - 0.9, 0]], 4.95, plan(0, D), 5.9)
    // the three walls
    const pl = plan(0, D).map(([s, d]: XY) => F.P(s, 0, d).slice(0, 2) as XY)
    const lvls: [number, number][] = [[7.3, 10.05], [12.0, 14.75], [16.85, 19.45], [22.7, 24.9]]
    for (let i = 0; i < 3; i++) {
      const G = face(pl[i], pl[i + 1]), m = i === 1
      wall(trim, G, rect(0, G.L, 5.9, 25.5), lvls.map(([h0, h1]: [number, number]) => ({ s: G.L / 2, w: m ? 1.8 : 0.78, h0, h1, lights: m ? 2 : 1, trans: [h0 + (h1 - h0) * 0.66], fr: detail ? 0.08 : 0, plain: true, dep: 0.16 })))
      if (detail) for (const [h0, h1] of [[5.98, 7.0], [10.75, 11.75], [15.4, 16.6], [21.5, 22.4]]) {
        fbox(stone, G, 0.12, G.L - 0.12, h0, h1, 0, 0.08)
        if (m) for (let k = 0; k < 4; k++) { const x = 0.36 + ((G.L - 0.72) * (k + 0.5)) / 4, h = (h0 + h1) / 2 + (k % 2 ? 0.1 : -0.1); plate(trim, G, [[x - 0.26, h], [x, h - 0.32], [x + 0.26, h], [x, h + 0.32]], 0.08, 0.2) }
      }
    }
    for (const [h0, h1] of detail ? [[7.02, 7.22], [10.3, 10.6], [11.8, 11.98], [14.95, 15.25], [16.64, 16.82], [20.9, 21.3], [22.45, 22.65]] : [[20.9, 21.3]]) { cap(trim, plan(0.16, D), h0, -1); skirt(trim, plan(0.16, D), h0, plan(0.16, D), h1); cap(trim, plan(0.16, D), h1, 1) }
    cap(trim, plan(0.3, D), 25.5, -1); skirt(trim, plan(0.3, D), 25.5, plan(0.3, D), 26.0); cap(trim, plan(0.3, D), 26.0, 1)
    skirt(green, plan(0.12, D), 26.0, [[S0 + 0.3, 0], [a + 0.1, 0.72], [b - 0.1, 0.72], [S1 - 0.3, 0]], 26.75)
    skirt(green, [[S0 + 0.3, 0], [a + 0.1, 0.72], [b - 0.1, 0.72], [S1 - 0.3, 0]], 26.75, [[S0 + 0.9, 0], [a + 0.35, 0.3], [b - 0.35, 0.3], [S1 - 0.9, 0]], 27.25)
    cap(green, [[S0 + 0.9, 0], [a + 0.35, 0.3], [b - 0.35, 0.3], [S1 - 0.9, 0]], 27.25, 1)
  }
  /** A pavilion front: arcade arch, the oriel, three slits, a parapet slab. */
  function pavilion(F: Face, c: number, g: number, segs: Seg[]) {
    const o = [shopArch(F, c, 3.7, g)]
    for (const k of [-0.95, 0, 0.95]) o.push({ s: c + k, w: 0.55, h0: 27.85, h1: 29.7, fr: 0.12, trans: [29.1], dep: 0.25, plain: true })
    wall(stone, F, rect(0, F.L, 0, 30.2), o)
    for (const [h0, h1, d] of detail ? [[5.9, 6.25, 0.25], [11.7, 11.95, 0.12], [16.4, 16.65, 0.12], [20.85, 21.2, 0.25], [22.0, 22.25, 0.12]] : [[5.9, 6.25, 0.25], [20.85, 21.2, 0.25]]) for (const [a, b] of [[0, c - 2.32], [c + 2.32, F.L]]) if (b - a > 0.3) string(trim, F, [[a, b, 0]], h0, h1, d)
    if (detail) { fbox(trim, F, 0, F.L, 3.1, 3.35, 0, 0.12, 'k'); fbox(trim, F, c - 1.5, c + 1.5, 27.6, 27.8, 0, 0.16) }
    void segs
  }

  // ===== plan, metres in the turned frame ==========================================
  const RW = 34.3, RN = 32.5, YR = 18.1, EV = 30.7
  // ---- tower octagon, corners anticlockwise
  const T: XY[] = [[-12.4, 15.1], [-7.8, 19.7], [-7.8, 24.3], [-12.4, 28.9], [-17.0, 28.9], [-21.6, 24.3], [-21.6, 19.7], [-17.0, 15.1]]
  const zN = (y: number) => (y > YR ? RN - ((y - YR) * (RN - EV)) / (27.4 - YR) : RN - ((YR - y) * (RN - EV)) / (YR - 9.3))

  // ===== west wing on the Wachtstraße ==============================================
  const seq = (F: Face, y: (s: number) => number) => (a: number, b: number): [number, number] => { void F; void y; return [a, b] }
  void seq
  const W = face([-20.5, 9.2], [-20.5, -48.7]), sW = (y: number) => 9.2 - y
  const wBays: [number, number][] = [[8.75, 4.35], [2.8, -2.0], [-7.3, -12.1], [-13.5, -18.0], [-23.6, -28.1], [-31.1, -34.6], [-37.6, -41.7], [-43.0, -47.0]]
  const wPiers: [number, number, boolean][] = [[4.1, 2.8, false], [-2.0, -7.3, true], [-12.2, -13.4, false], [-18.2, -23.4, true], [-28.2, -31.0, false], [-34.8, -37.4, false], [-41.7, -42.95, false], [-47.0, -48.7, false]]
  {
    const op: Open[] = []
    wBays.forEach(([y1, y0]: [number, number]) => {
      const s = (sW(y1) + sW(y0)) / 2, w = y1 - y0 - 0.55
      op.push(shopArch(W, s, Math.min(3.8, w), 0.55), tallArch(W, s, w))
      op.push({ s, w, h0: 22.8, h1: 25.35, lights: 4, trans: [24.6], dep: 0.3, fr: detail ? 0.14 : 0, plain: true })
      if (detail) { const n = w > 3.8 ? 3 : 2; for (let i = 0; i < n; i++) op.push({ s: s + (i - (n - 1) / 2) * 1.45, w: 0.85, h0: 27.5, h1: 29.45, trans: [28.85], fr: 0.12, plain: true, dep: 0.2 }) } else op.push({ s, w: w * 0.85, h0: 27.5, h1: 29.45 })
    })
    wPiers.forEach(([y1, y0, wide]: [number, number, boolean]) => { if (wide || y1 - y0 > 2.5) for (const k of wide ? [-0.85, 0.85] : [0]) op.push({ s: (sW(y1) + sW(y0)) / 2 + k, w: 0.85, h0: 27.5, h1: 29.45, trans: [28.85], fr: 0.12, plain: true, dep: 0.2, low: wide }) })
    // the added top storey: one long row of windows
    const n = detail ? 40 : 10, w0 = W.L - 0.6
    for (let i = 0; i < n; i++) op.push({ s: 0.3 + (w0 * (i + 0.5)) / n, w: detail ? 1.08 : w0 / n - 0.9, h0: 31.45, h1: 33.6, trans: [33.05], fr: 0, plain: true, dep: 0.14 })
    wall(stone, W, rect(0, W.L, 0, RW), op)
    const segs: Seg[] = []
    let at = 0
    for (const [y1, y0, wide] of wPiers) {
      const a = sW(y1), b = sW(y0), P = shift(W, 0.4)
      segs.push([at, a, 0], [a, b, 0.4]); at = b
      const c = (a + b) / 2, slit: Open[] = []
      if (wide) for (const [h0, h1] of [[7.2, 9.4], [12.0, 13.95], [16.9, 18.7], [22.8, 25.2]]) slit.push({ s: c, w: h0 > 20 ? 1.15 : 0.95, h0, h1, trans: [h1 - 0.7], dep: 0.3, fr: 0.14 })
      if (wide) slit.push({ s: c, w: 1.2, h0: 1.2, h1: 2.6, dep: 0.3, fr: 0.14 })
      wall(stone, P, rect(a, b, 0, 26.05), slit)
      if (wide && detail) for (const h of [9.6, 14.15, 18.9]) { surround(trim, P, { s: c, w: 1.0, h0: h + 0.1, h1: h + 0.72, hs: h + 0.22, head: 'round' }, 0.12, 0.09); fbox(trim, P, c - 0.7, c + 0.7, h - 0.08, h + 0.1, 0, 0.18) }
      const E = W.P
      poly(stone, [E(a, 0, 0), E(a, 0, 0.4), E(a, 26.05, 0.4), E(a, 26.05, 0)], [0, 1, 0]); poly(stone, [E(b, 0, 0), E(b, 0, 0.4), E(b, 26.05, 0.4), E(b, 26.05, 0)], [0, -1, 0])
      if (detail && wide) for (const e of [a + 0.35, b - 0.35]) for (let h = 22.6; h < 25.6; h += 0.55) fbox(trim, P, e - 0.3, e + 0.3, h, h + 0.4, 0, 0.08)
    }
    if (at < W.L - 0.05) segs.push([at, W.L, 0])
    string(trim, W, segs, 5.9, 6.3, 0.25)
    if (detail) { string(trim, W, segs, 21.0, 21.3, 0.2); string(trim, W, segs, 21.85, 22.1, 0.16); string(trim, W, segs, 25.6, 25.8, 0.12); for (const [a, b, o] of segs) if (o) fbox(trim, shift(W, o), a, b, 3.1, 3.35, 0, 0.12) }
    fbox(trim, W, 0, W.L, 26.05, 26.5, 0, 0.75); fbox(trim, W, 0, W.L, 26.5, 26.95, 0, 1.0)
    if (detail) for (let s = 0.4; s < W.L; s += 1.25) fbox(trim, W, s - 0.13, s + 0.13, 25.75, 26.05, 0.42, 0.7, 'kt')
    fbox(trim, W, 0, W.L, 30.35, 30.75, 0, 0.35); fbox(trim, W, 0, W.L, 30.75, 31.15, 0, 0.55)
  }
  // the storey above the pavilion, and its end wall
  const WT = face([-20.5, 17.0], [-20.5, 9.2])
  wall(stone, WT, rect(0, WT.L, 30.6, RW), Array.from({ length: detail ? 5 : 1 }, (_: unknown, i: number) => detail ? { s: 0.8 + i * 1.42, w: 1.08, h0: 31.2, h1: 33.6, trans: [33.05], fr: 0, plain: true, dep: 0.14 } : { s: WT.L / 2, w: 6.4, h0: 31.2, h1: 33.6 }))
  poly(stone, [[-20.5, 17.0, 30.6], [-18.9, 17.0, 30.6], [-18.9, 17.0, RW], [-20.5, 17.0, RW]], [0, 1, 0])
  // the low upstand where the roof stops at the tower
  for (const [a, b] of [[[-18.9, 17.0], [-17.0, 15.1]], [[-17.0, 15.1], [-12.4, 15.1]], [[-12.4, 15.1], [-9.4, 18.1]]] as [XY, XY][]) poly(trim, [[a[0], a[1], 25], [b[0], b[1], 25], [b[0], b[1], RW], [a[0], a[1], RW]], [a[1] - b[1], b[0] - a[0], 0])
  // its thin eaves slab
  { const e = 0.35, F = face([-20.5, 17.0], [-20.5, -48.7]); fbox(roof, F, -e, F.L, RW, RW + 0.22, -0.3, e, '') }

  // ===== south ends, light well, courts ===============================================
  type CW = { a: XY; b: XY; top: number; n?: number; blind?: boolean; part?: Part; g?: number }
  /** A court wall: dark clinker, sandstone sills and bands, a window per bay and storey. */
  function court(c: CW) {
    const F = face(c.a, c.b), n = c.n ?? Math.max(1, Math.round(F.L / 4.1)), part = c.part ?? clinker, op: Open[] = []
    if (!c.blind) for (let i = 0; i < n; i++) {
      const s = (F.L * (i + 0.5)) / n, w = Math.min(3.1, F.L / n - 0.95)
      const st: [number, number, Head][] = [[2.0, 4.9, 'round'], [7.2, 10.1, 'flat'], [12.0, 14.9, 'flat'], [16.9, 20.1, 'round'], [22.6, 25.2, detail && i % 2 ? 'round' : 'flat'], [27.6, 29.4, 'flat']]
      if (c.top > 33) st.push([31.5, 33.4, 'flat'])
      if (!detail) { op.push({ s, w, h0: 2.0, h1: 14.9 }, { s, w, h0: 16.9, h1: c.top > 33 ? 33.4 : 29.4 }); continue }
      for (const [h0, h1, head] of st) op.push({ s, w: h0 > 26 ? w * 0.8 : w, h0, h1, head, hs: head === 'round' ? h1 - Math.min(0.9, w * 0.32) : undefined, lights: w > 1.6 ? (w > 2.6 ? 3 : 2) : 1, trans: [head === 'round' ? h1 - Math.min(0.9, w * 0.32) : h1 - 0.8], fr: 0.1, dep: 0.22, plain: true })
      for (const h of [7.2, 12.0]) { ringFlat(trim, F, { s, w: w - 0.2, h0: h + (h > 10 ? 3.0 : 3.0), h1: h + 3.85, hs: h + 3.05, head: 'round' }, 0.13, 0.06, 2) }
    }
    wall(part, F, rect(0, F.L, 0, c.top), op, trim)
    if (detail) for (const h of [6.3, 11.55, 21.6, 26.3]) fbox(trim, F, 0, F.L, h, h + 0.22, 0, 0.12)
    else fbox(trim, F, 0, F.L, 21.4, 21.9, 0, 0.12)
    fbox(roof, F, 0, F.L, c.top - 0.25, c.top, 0, 0.18)
  }
  const sWall = (a: XY, b: XY, top: number) => { const F = face(a, b); flat(clinker, F, rect(0, F.L, 0, top), 0) }
  // west block ring, anticlockwise from the south-west corner
  sWall([-20.5, -48.7], [-3.2, -48.7], RW)
  court({ a: [-3.2, -48.7], b: [-3.2, -43.2], top: RW, n: 1 }); court({ a: [-3.2, -43.2], b: [4.3, -43.2], top: RW, n: 2 }); court({ a: [4.3, -43.2], b: [4.3, -48.7], top: RW, n: 1 })
  sWall([4.3, -48.7], [21.5, -48.7], RW); sWall([21.5, -48.7], [21.45, -43.2], RW); sWall([21.45, -43.2], [15.6, -34.1], RW)
  court({ a: [15.6, -34.1], b: [0.6, -34.1], top: RW }); court({ a: [0.6, -34.1], b: [-3.7, -30.9], top: RW, n: 1 }); court({ a: [-3.7, -30.9], b: [-3.7, -22.5], top: RW, n: 2 }); court({ a: [-3.7, -22.5], b: [-1.3, -19.2], top: RW, n: 1 }); court({ a: [-1.3, -19.2], b: [12.4, -19.2], top: RW, n: 3 })
  // the middle wing's bevelled end over a lower block
  {
    const F = face([12.4, -19.2], [17.3, -10.2]); flat(clinker, F, rect(0, F.L, 25.8, RW), 0)
    sWall([12.4, -19.2], [15.75, -19.2], 25.8); sWall([15.75, -19.2], [17.3, -10.2], 25.8)
    poly(roof, [[12.4, -19.2, 25.8], [15.75, -19.2, 25.8], [17.3, -10.2, 25.8]], [0, 0, 1])
    sWall([17.3, -10.2], [18.1, -5.7], RW)
  }
  court({ a: [18.1, -5.7], b: [-1.7, -5.7], top: RW }); court({ a: [-1.7, -5.7], b: [-5.3, -2.2], top: RW, n: 1 }); court({ a: [-5.3, -2.2], b: [-5.3, 6.45], top: RW, n: 2 })
  // where the west block stands over the lower north wing
  {
    const N1: XY[] = [[-5.3, 6.45], [-9.4, 7.6], [-9.4, YR], [-12.4, 15.1]]
    const lo = [zN(6.45), zN(7.6), zN(YR)]
    for (let i = 0; i < 2; i++) { const [a, b] = [N1[i], N1[i + 1]]; poly(clinker, [[a[0], a[1], lo[i]], [b[0], b[1], lo[i + 1]], [b[0], b[1], RW], [a[0], a[1], RW]], [b[1] - a[1], -(b[0] - a[0]), 0]) }
  }
  const roofW: XY[] = [[-20.5, -48.7], [-3.2, -48.7], [-3.2, -43.2], [4.3, -43.2], [4.3, -48.7], [21.5, -48.7], [21.45, -43.2], [15.6, -34.1], [0.6, -34.1], [-3.7, -30.9], [-3.7, -22.5], [-1.3, -19.2], [12.4, -19.2], [17.3, -10.2], [18.1, -5.7], [-1.7, -5.7], [-5.3, -2.2], [-5.3, 6.45], [-9.4, 7.6], [-9.4, YR], [-12.4, 15.1], [-17.0, 15.1], [-18.9, 17.0], [-20.5, 17.0]]
  const top = (part: Part, ring: XY[], z: (p: XY) => number) => { for (const t of triangulate(ring)) poly(part, t.map((p: XY) => [p[0], p[1], z(p)] as V3), [0, 0, 1]) }
  top(roof, roofW, () => RW)

  // ===== north wing on the Balgebrückstraße ===========================================
  const N = face([31.2, 26.3], [-2.0, 27.5]), nT = N.t
  const sN = (x: number) => (31.2 - x) / -nT[0]
  const nBays: [number, number][] = [[26.95, 31.05], [21.25, 25.4], [15.55, 19.8], [9.9, 14.0], [4.25, 8.3], [-1.75, 2.65]]
  const nPiers: [number, number][] = [[25.5, 26.8], [19.9, 21.1], [14.1, 15.4], [8.45, 9.8], [2.8, 4.1]]
  const gN = (x: number) => 0.85 + ((x + 7) * 0.85) / 42 // the street climbs to the east
  const PX = 11.95, PW = 3.8, PASS = { s: sN(PX), h1: 5.2, hs: 3.3 }
  {
    const op: Open[] = []
    nBays.forEach(([x0, x1]: [number, number]) => {
      const s = sN((x0 + x1) / 2), w = x1 - x0 - 0.35, pass = Math.abs((x0 + x1) / 2 - PX) < 1
      op.push(pass ? { ...shopArch(N, s, PW, 0.02, true), dep: 0 } : shopArch(N, s, Math.min(3.8, w), gN(x0)), tallArch(N, s, w))
      op.push({ s, w, h0: 23.3, h1: 25.9, lights: 3, trans: [25.05], dep: 0.3, fr: detail ? 0.12 : 0, plain: true })
      if (detail) for (const k of [-1.08, 0, 1.08]) op.push({ s: s + k, w: 0.86, h0: 28.1, h1: 29.9, trans: [29.3], fr: 0.1, plain: true, dep: 0.2 })
      else op.push({ s, w: 3.1, h0: 28.1, h1: 29.9 })
    })
    wall(stone, N, [[0, 0], [N.L, 0], [N.L, zN(27.5)], [0, zN(26.3)]], op)
    const segs: Seg[] = []
    let at = 0
    for (const [x0, x1] of nPiers) {
      const a = sN(x1), b = sN(x0), E = N.P
      segs.push([at, a, 0], [a, b, 0.4]); at = b
      flat(stone, shift(N, 0.4), rect(a, b, 0, 26.35), 0)
      poly(stone, [E(a, 0, 0), E(a, 0, 0.4), E(a, 26.35, 0.4), E(a, 26.35, 0)], [1, 0, 0]); poly(stone, [E(b, 0, 0), E(b, 0, 0.4), E(b, 26.35, 0.4), E(b, 26.35, 0)], [-1, 0, 0])
      if (detail) { for (let h = 23.0; h < 26.0; h += 0.55) fbox(trim, shift(N, 0.4), a + 0.15, b - 0.15, h, h + 0.4, 0, 0.08); fbox(trim, shift(N, 0.4), a, b, 3.1, 3.35, 0, 0.12) }
    }
    segs.push([at, N.L, 0])
    string(trim, N, segs, 5.9, 6.3, 0.25)
    if (detail) { string(trim, N, segs, 21.0, 21.3, 0.2); string(trim, N, segs, 22.4, 22.65, 0.16) }
    fbox(trim, N, 0, N.L, 26.35, 26.8, 0, 0.75); fbox(trim, N, 0, N.L, 26.8, 27.2, 0, 1.0)
    if (detail) for (let s = 0.4; s < N.L; s += 1.25) fbox(trim, N, s - 0.13, s + 0.13, 26.05, 26.35, 0.42, 0.7, 'kt')
    fbox(trim, N, 0, N.L, 30.2, EV, 0, 0.5, '')
    rail(N, 0, N.L, EV, 0.95, 0.15)
  }
  // --- pavilions
  const PE = face([-2.0, 28.8], [-9.8, 28.8]), PW1 = face([-21.7, 17.0], [-21.7, 9.2]), PF = face([38.7, 27.3], [31.2, 27.3])
  pavilion(PE, 3.55, 0.85, []); oriel(PE, 3.55)
  pavilion(PW1, 3.85, 0.55, []); oriel(PW1, 3.85)
  pavilion(PF, 3.1, 1.75, []); oriel(PF, 3.1)
  const side = (a: XY, b: XY, z0: number, z1: number, part = stone) => { const F = face(a, b); flat(part, F, rect(0, F.L, z0, z1), 0) }
  side([-2.0, 27.5], [-2.0, 28.8], 0, 30.2); side([31.2, 27.3], [31.2, 26.3], 0, 30.2); side([-21.7, 9.2], [-20.5, 9.2], 0, 30.2)
  // the taller return walls over the links, beside the tower
  side([-9.8, 28.8], [-9.8, 28.3], 0, 30.2); side([-9.8, 28.3], [-9.8, 26.3], 22.7, 30.2)
  side([-21.2, 17.0], [-21.7, 17.0], 0, 30.2); side([-20.5, 17.0], [-21.2, 17.0], 22.7, 30.2); side([-18.9, 17.0], [-20.5, 17.0], 22.7, 30.6)
  // parapet slabs
  const slab = (ring: XY[], z0: number, z1: number, g: number) => {
    const n = ring.length, off = ring.map((p: XY, i: number): XY => { const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n], e = (u: XY, v: XY): XY => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [(v[1] - u[1]) / l, -(v[0] - u[0]) / l] }, n0 = e(a, p), n1 = e(p, b), k = 1 + n0[0] * n1[0] + n0[1] * n1[1]; return [p[0] + ((n0[0] + n1[0]) * g) / k, p[1] + ((n0[1] + n1[1]) * g) / k] })
    for (const t of triangulate(off)) { poly(trim, t.map((p: XY) => [p[0], p[1], z1] as V3), [0, 0, 1]); poly(trim, t.map((p: XY) => [p[0], p[1], z0] as V3), [0, 0, -1]) }
    off.forEach((p: XY, i: number) => { const q = off[(i + 1) % n]; flat(trim, face(p, q), rect(0, Math.hypot(q[0] - p[0], q[1] - p[1]), z0, z1), 0) })
  }
  slab([[-2.0, 27.0], [-2.0, 28.8], [-9.8, 28.8], [-9.8, 26.3], [-9.0, 25.5], [-9.0, 27.0]], 30.2, 30.75, 0.3)
  slab([[-20.7, 9.2], [-20.7, 17.0], [-21.7, 17.0], [-21.7, 9.2]], 30.2, 30.75, 0.3)
  slab([[38.5, 26.4], [38.7, 27.3], [31.2, 27.3], [31.2, 26.4]], 30.2, 30.75, 0.3)
  rail(PE, 0, PE.L, 30.75, 0.95, 0.1); rail(PF, 0, PF.L, 30.75, 0.95, 0.1); rail(face([-9.8, 28.7], [-9.8, 26.4]), 0, 2.3, 30.75, 0.95, 0.1)
  // --- links between the pavilions and the tower, under curved copper caps
  for (const [A, B, C] of [[[-9.8, 28.3], [-11.8, 28.3], [-9.8, 26.3]], [[-21.2, 19.3], [-21.2, 17.0], [-18.9, 17.0]]] as [XY, XY, XY][]) {
    const F = face(A, B), slits: Open[] = [[1.5, 2.5], [7.6, 8.9], [12.4, 13.7], [17.0, 18.4]].map(([h0, h1]: number[]) => ({ s: F.L / 2, w: 0.5, h0, h1, fr: 0.12, dep: 0.25 }))
    wall(stone, F, rect(0, F.L, 0, 22.7), detail ? slits : [])
    for (const [h0, h1] of detail ? [[5.9, 6.25], [20.85, 21.2], [22.4, 22.7]] : [[20.85, 21.2]]) fbox(trim, F, 0.02, F.L - 0.02, h0, h1, 0, 0.22)
    if (detail) for (const h of [9.05, 13.85, 18.55]) surround(trim, F, { s: F.L / 2, w: 0.55, h0: h, h1: h + 0.42, hs: h + 0.12, head: 'round' }, 0.1, 0.07)
    // the cap leans from the link's front back against the tower
    const q = (p: XY, z: number): V3 => [p[0], p[1], z], corner = A[0] === C[0] ? A : B, far = corner === A ? B : A
    const lean = (t: number): [XY, XY] => [[corner[0] + (C[0] - corner[0]) * t, corner[1] + (C[1] - corner[1]) * t], [far[0] + (C[0] - far[0]) * t, far[1] + (C[1] - far[1]) * t]]
    const st: [number, number][] = [[0, 22.7], [0.15, 23.7], [0.45, 24.6], [1, 25.1]]
    for (let i = 0; i < 3; i++) { const [a, b] = lean(st[i][0]), [c, d] = lean(st[i + 1][0]); poly(green, [q(a, st[i][1]), q(b, st[i][1]), q(d, st[i + 1][1]), q(c, st[i + 1][1])], [F.N[0], F.N[1], 1]) }
  }
  // --- north wing: roof, court side, east end
  const DR = detail ? 6 : 4, drum: XY[] = Array.from({ length: DR + 1 }, (_: unknown, i: number): XY => { const a = ((-91 + (73 * i) / DR) * Math.PI) / 180; return [-5.2 + 5.75 * Math.cos(a), 12.2 + 5.75 * Math.sin(a)] })
  drum[0] = [-5.3, 6.45]
  const back: XY[] = [...drum, [1.4, 9.3], [28.0, 9.3], [33.18, YR], [-9.4, YR], [-9.4, 7.6]]
  top(roof, back, (p: XY) => zN(p[1]))
  const front: XY[] = [[-9.4, YR], [33.18, YR], [38.7, 27.3], [31.2, 27.3], [31.2, 26.3], [-2.0, 27.5], [-2.0, 28.0], [-9.8, 28.0], [-9.8, 26.3], [-7.8, 24.3], [-7.8, 19.7]]
  top(roof, front, (p: XY) => zN(p[1]))
  const slope = (a: XY, b: XY, part = clinker) => poly(part, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], zN(b[1])], [a[0], a[1], zN(a[1])]], [b[1] - a[1], a[0] - b[0], 0])
  slope([28.0, 9.3], [33.18, YR]); slope([33.18, YR], [38.7, 27.3])
  { const a: V3 = [28.0, 9.3, zN(9.3)], b: V3 = [33.18, YR, RN], c: V3 = [38.7, 27.3, zN(27.3)], F = face([28.0, 9.3], [38.7, 27.3]); void F // white coping along the bevelled east end
    for (const [p, q] of [[a, b], [b, c]] as [V3, V3][]) { const G = face([p[0], p[1]], [q[0], q[1]]); poly(trim, [G.P(0, p[2] + 0.5, 0), G.P(G.L, q[2] + 0.5, 0), G.P(G.L, q[2] + 0.5, -0.35), G.P(0, p[2] + 0.5, -0.35)], [0, 0, 1]); poly(trim, [G.P(0, p[2], 0), G.P(G.L, q[2], 0), G.P(G.L, q[2] + 0.5, 0), G.P(0, p[2] + 0.5, 0)], G.N); poly(trim, [G.P(0, p[2], -0.35), G.P(G.L, q[2], -0.35), G.P(G.L, q[2] + 0.5, -0.35), G.P(0, p[2] + 0.5, -0.35)], [-G.N[0], -G.N[1], 0]) }
    for (const [p, q, up] of [[a, b, -1], [b, c, 1]] as [V3, V3, number][]) { const G = face([p[0], p[1]], [q[0], q[1]]), s = up < 0 ? 0 : G.L, z = up < 0 ? p[2] : q[2]; poly(trim, [G.P(s, z - 0.05, 0), G.P(s, z - 0.05, -0.35), G.P(s, z + 0.5, -0.35), G.P(s, z + 0.5, 0)], [G.t[0] * up, G.t[1] * up, 0]) }
  }
  // the round stair drum in the court corner
  for (let i = 0; i < DR; i++) {
    const [a, b] = [drum[i], drum[i + 1]], F = face(a, b), z0 = zN(a[1]), z1 = zN(b[1])
    const lv: [number, number][] = detail ? [[2.6, 5.2], [7.2, 9.9], [12.0, 14.8], [16.9, 19.6], [22.6, 24.9], [27.6, 29.2]] : [[2.6, 14.8], [16.9, 29.2]]
    wall(clinker, F, [[0, 0], [F.L, 0], [F.L, z1], [0, z0]], lv.map(([h0, h1]: [number, number]) => ({ s: F.L / 2, w: F.L - (detail ? 0.22 : 0.5), h0, h1, trans: [h1 - 0.8], fr: 0, dep: 0.16, plain: true })), trim)
    if (detail) for (const [h0, h1] of [[6.9, 7.2], [11.7, 12.0], [16.6, 16.9], [22.3, 22.6], [27.3, 27.6]]) fbox(trim, F, 0, F.L, h0, h1, 0, 0.12)
  }
  { const F = face(drum[DR], [1.4, 9.3]); flat(clinker, F, [[0, 0], [F.L, 0], [F.L, zN(9.3)], [0, zN(drum[DR][1])]], 0) }
  // the court front of the north wing, with the carriage passage through it
  {
    const F = face([1.4, 9.3], [28.0, 9.3]), s0 = PX - 1.4, op: Open[] = [{ s: s0, w: PW, h0: 0.02, h1: 5.2, hs: 3.3, head: 'round', glass: 'none', dep: 0, fr: 0.3 }], n = 5, xs = [3.0, 7.0, 10.55, 14.1, 17.6]
    void n
    for (const s of xs) {
      const st: [number, number, Head][] = [[7.2, 10.1, 'flat'], [12.0, 14.9, 'flat'], [16.9, 20.1, 'round'], [22.6, 25.2, 'flat'], [27.6, 29.4, 'flat']]
      if (Math.abs(s - s0) > 2 && detail) st.unshift([2.0, 4.9, 'round'])
      if (!detail) { op.push({ s, w: 2.5, h0: 7.2, h1: 20.1 }, { s, w: 2.5, h0: 22.6, h1: 29.4 }); continue }
      for (const [h0, h1, head] of st) op.push({ s, w: 2.5, h0, h1, head, hs: head === 'round' ? h1 - 0.85 : undefined, lights: 2, trans: [head === 'round' ? h1 - 0.85 : h1 - 0.8], fr: 0.1, dep: 0.22, plain: true })
    }
    wall(clinker, F, rect(0, F.L, 0, zN(9.3)), op, trim)
    if (detail) for (const h of [6.3, 11.55, 21.6, 26.3]) fbox(trim, F, 0, F.L, h, h + 0.22, 0, 0.12)
    // the barrel vault: both mouths have the same section
    const a = shape({ s: 0, w: PW, h0: 0.02, h1: 5.2, hs: 3.3, head: 'round' }), yF = N.P(PASS.s, 0)[1]
    a.forEach((p: XY, i: number) => {
      const q = a[(i + 1) % a.length]
      if (p[1] < 0.03 && q[1] < 0.03) return
      const y1 = (x: number) => N.P(PASS.s - x / -nT[0], 0)[1]
      const v = (r: XY, y: number): V3 => [PX + r[0], y, r[1]]
      poly(p[1] < 3.31 && q[1] < 3.31 ? stone : trim, [v(p, 9.3), v(q, 9.3), v(q, y1(q[0])), v(p, y1(p[0]))], [-(p[0] + q[0]), 0, 3.0 - (p[1] + q[1]) / 2])
    })
    void yF
    if (detail) for (let y = 11; y < 26; y += 2.4) { const G = face([PX - 1.9, y], [PX + 1.9, y]); for (const g of [-1, 1]) fbox(trim, G, g < 0 ? 0 : 3.62, g < 0 ? 0.18 : 3.8, 0, 3.3, -0.5, 0, g < 0 ? 'lb' : 'rb') }
  }

  // ===== the corner tower ==============================================================
  {
    const F = T.map((p: XY, i: number) => face(p, T[(i + 1) % 8]))
    const front = F[4], c = front.L / 2, west = F[5], north = F[3], CT = 33.2
    // openings of the front
    const op: Open[] = [], WW = 4.2
    op.push({ s: c, w: 4.3, h0: 0.65, h1: 4.75, hs: 2.75, head: 'round', dep: 0.7, fr: 0 })
    if (detail) op.push({ s: c, w: WW, h0: 7.3, h1: 19.9, dep: 0.45, fr: 0 }, { s: c, w: WW, h0: 22.2, h1: 26.1, lights: 3, trans: [24.75], dep: 0.35, fr: 0.18, plain: true }, ...[-1.5, 0, 1.5].map((k: number): Open => ({ s: c + k, w: 1.12, h0: 29.35, h1: 31.5, trans: [31.0], dep: 0.3, fr: 0.1, plain: true })))
    else op.push({ s: c, w: WW, h0: 7.3, h1: 10.5 }, { s: c, w: WW, h0: 12.0, h1: 15.05 }, { s: c, w: WW, h0: 16.6, h1: 19.9 }, { s: c, w: WW, h0: 22.2, h1: 26.1 }, ...[-1.5, 0, 1.5].map((k: number): Open => ({ s: c + k, w: 1.12, h0: 29.35, h1: 31.5 })))
    wall(stone, front, rect(0, front.L, 0, CT), op)
    for (const G of [west, north]) wall(stone, G, rect(0, G.L, 0, CT), [{ s: G === west ? 1.6 : G.L - 1.6, w: 1.3, h0: 0.62, h1: 3.9, head: 'round', dep: 0.35, glass: 'door', fr: 0.2, plain: true }])
    // the faces towards the roofs, only above them
    const upto = (G: Face, h: (s: number) => number) => { flat(stone, G, [[0, h(0)], [G.L, h(G.L)], [G.L, CT], [0, CT]], 0) }
    // NE diagonal: free outside the link, then above pavilion and roof
    { const G = F[2]; flat(stone, G, rect(0, G.L, 0, CT), 0) }
    flat(stone, F[6], rect(0, F[6].L, 0, CT), 0)
    upto(F[1], (s: number) => zN(19.7 + s)); upto(F[0], () => 31.8)
    if (!detail) {
      surround(trim, front, { s: c, w: 4.3, h0: 0.65, h1: 4.75, hs: 2.75, head: 'round' }, 0.42, 0.2)
      surround(trim, front, { s: c, w: WW, h0: 7.3, h1: 19.9 }, 0.25, 0.2); surround(trim, front, { s: c, w: WW, h0: 22.2, h1: 26.1 }, 0.25, 0.2)
      for (const [h0, h1, t] of [[7.3, 10.5, 9.2], [12.0, 15.05, 13.9], [16.6, 19.9, 18.65], [22.2, 26.1, 24.8]]) { for (const k of h0 > 20 ? [-0.7, 0.7] : [0]) flat(trim, front, rect(c + k - 0.13, c + k + 0.13, h0, h1), 0.12); flat(trim, front, rect(c - WW / 2, c + WW / 2, t - 0.12, t + 0.12), 0.18) }
      fbox(trim, front, 0.1, front.L - 0.1, 6.3, 7.2, 0.25, 0.6, 'b')
      for (const s of [0.45, front.L - 0.45]) for (let h = 21.5; h < 32; h += 1.25) if (h < 27 || h > 28.6) fbox(trim, front, s - 0.44, s + 0.44, h, h + 0.8, 0, 0.12)
    } else {
      const a = c - WW / 2, b = c + WW / 2
      for (const [h0, h1] of [[10.5, 12.0], [15.05, 16.6]]) { fbox(trim, front, a, b, h0, h1, -0.45, -0.16, 'klr'); for (let i = 0; i < 4; i++) fbox(stone, front, a + (WW * i) / 4 + 0.14, a + (WW * (i + 1)) / 4 - 0.14, h0 + 0.25, h1 - 0.25, -0.16, -0.1) }
      for (const [h0, h1, t] of [[7.3, 10.5, 9.15], [12.0, 15.05, 13.85], [16.6, 19.9, 18.6]]) { for (let i = 1; i < 4; i++) fbox(trim, front, a + (WW * i) / 4 - (i === 2 ? 0.12 : 0.06), a + (WW * i) / 4 + (i === 2 ? 0.12 : 0.06), h0, h1, -0.45, i === 2 ? -0.2 : -0.32, 'ktb'); fbox(trim, front, a, b, t - 0.08, t + 0.08, -0.45, -0.28, 'klr') }
      surround(trim, front, { s: c, w: WW, h0: 7.3, h1: 19.9 }, 0.22, 0.08)
      // entrance: dark portal frame, leaves, fanlight bars, keystone shell, steps
      const e = 4.3 / 2
      fbox(roof, front, c - 1.5, c + 1.5, 2.95, 3.25, -0.7, -0.1, 'k'); for (const g of [-1, 1]) fbox(roof, front, c + g * 1.5 - 0.14, c + g * 1.5 + 0.14, 0.65, 2.95, -0.7, -0.1, 'ktb')
      for (const g of [-0.75, 0, 0.75]) fbox(roof, front, c + g - 0.05, c + g + 0.05, 0.65, 2.95, -0.7, -0.6, 'ktb')
      fbox(roof, front, c - e, c - 1.64, 2.7, 2.82, -0.7, -0.6, 'klr'); fbox(roof, front, c + 1.64, c + e, 2.7, 2.82, -0.7, -0.6, 'klr')
      surround(trim, front, { s: c, w: 4.3, h0: 0.65, h1: 4.75, hs: 2.75, head: 'round' }, 0.42, 0.08)
      plate(trim, front, [[c - 0.32, 4.78], [c + 0.32, 4.78], [c + 0.46, 5.8], [c - 0.46, 5.8]], 0, 0.42)
      for (const k of [-0.22, 0, 0.22]) fbox(trim, front, c + k - 0.06, c + k + 0.06, 4.9, 5.72, 0.42, 0.5)
      // the two reliefs beside the first-floor window: a carrier and a woman
      for (const g of [-1, 1]) {
        const x = c + g * (WW / 2 + 0.62), at2 = (s: number, h: number, d: number) => front.P(s, h, d)
        fbox(stone, front, x - 0.42, x + 0.42, 7.35, 10.75, 0, 0.1); fbox(trim, front, x - 0.52, x + 0.52, 10.75, 10.95, 0, 0.3)
        for (const k of [-1, 1]) K.limb(trim, at2(x + k * 0.15, 7.45, 0.28), at2(x + k * 0.13, 8.7, 0.3), 0.1, 0.15)
        K.limb(trim, at2(x, 8.55, 0.3), at2(x, 9.75, 0.32), 0.24, 0.28); K.limb(trim, at2(x, 9.8, 0.32), at2(x, 10.25, 0.32), 0.15, 0.13)
        K.limb(trim, at2(x + g * 0.27, 9.65, 0.3), at2(x + g * 0.34, 9.1, 0.42), 0.09, 0.08); K.limb(trim, at2(x - g * 0.27, 9.65, 0.3), at2(x - g * 0.3, 10.1, 0.42), 0.09, 0.08)
        if (g > 0) fbox(trim, front, x - 0.4, x + 0.1, 10.1, 10.6, 0.1, 0.5)
      }
      // balcony balustrade
      for (const g of [0, 1]) { const s = g ? front.L - 0.55 : 0.55; fbox(trim, front, s - 0.55, s + 0.55, 6.3, 7.2, 0, 0.62) }
      fbox(trim, front, 1.1, front.L - 1.1, 7.05, 7.22, 0.3, 0.6, 'lr'); for (let i = 0; i < 13; i++) { const s = 1.25 + ((front.L - 2.5) * (i + 0.5)) / 13, q = front.P(s, 0, 0.45); lathe(trim, q[0], q[1], [[0.1, 6.3], [0.14, 6.6], [0.07, 7.05]], 4, { top: false }) }
      // rusticated strips on the front's edges, upper stages
      for (const s of [0.45, front.L - 0.45]) { for (let h = 21.5; h < 27.8; h += 0.62) if (h < 22.2 || h > 22.2) fbox(trim, front, s - 0.44, s + 0.44, h, h + 0.44, 0, 0.1); for (let h = 29.2; h < 31.6; h += 0.62) fbox(trim, front, s - 0.44, s + 0.44, h, h + 0.44, 0, 0.1) }
      for (const k of [-1.5, 0, 1.5]) fbox(stone, front, c + k - 0.62, c + k + 0.62, 32.45, 32.95, 0, 0.08)
      fbox(trim, front, c - WW / 2 - 0.3, c + WW / 2 + 0.3, 21.6, 21.85, 0, 0.16); fbox(trim, front, c - WW / 2 - 0.3, c + WW / 2 + 0.3, 29.05, 29.25, 0, 0.16)
      // ashlar courses on the blind faces
      for (const G of [F[2], west, north, F[6]]) for (const h of [9.0, 12.0, 15.0, 18.0, 24.0, 26.2, 30.4]) fbox(trim, G, 0, G.L, h, h + 0.14, 0, 0.06)
    }
    // rings
    const ringAt = (g: number, z: number): V3[] => { const h = 6.9 + g, k = 4.6 - g * (Math.SQRT2 - 1) * -1 * 0 - 0, m = h - k + g * 0 - g * 0.586 + g * 0; void m; const e = 2.3 + g * 0.414; return ([[e, -h], [h, -e], [h, e], [e, h], [-e, h], [-h, e], [-h, -e], [-e, -h]] as XY[]).map(([x, y]: XY) => [-14.7 + x, 22.0 + y, z] as V3) }
    const ring = (part: Part, g0: number, g1: number, z0: number, z1: number, only?: number[]) => {
      const A = ringAt(g0, z0), B = ringAt(g1, z0), C = ringAt(g1, z1), D = ringAt(g0, z1)
      for (const i of only ?? [0, 1, 2, 3, 4, 5, 6, 7]) { const j = (i + 1) % 8, n = F[i].N; poly(part, [B[i], B[j], C[j], C[i]], n); poly(part, [A[i], A[j], B[j], B[i]], [0, 0, -1]); poly(part, [D[i], D[j], C[j], C[i]], [0, 0, 1]) }
      if (only) for (const [i, f, k] of [[only[0], F[only[0]], -1], [(only[only.length - 1] + 1) % 8, F[only[only.length - 1]], 1]] as [number, Face, number][]) poly(part, [A[i], B[i], C[i], D[i]], [f.t[0] * k, f.t[1] * k, 0])
    }
    const street = [3, 4, 5]
    ring(trim, 0, 0.35, 5.9, 6.3, street); ring(trim, 0, 0.35, 20.8, 21.2, street); ring(trim, 0, 0.25, 28.0, 28.35, street)
    { const G = front; if (detail) fbox(trim, G, 0.15, G.L - 0.15, 5.6, 5.9, 0, 0.62, 'kt'); fbox(trim, G, 0, G.L, 6.05, 6.3, 0.3, 0.75) }
    if (detail) { ring(trim, 0, 0.12, 32.2, 32.4); ring(trim, 0, 0.25, 33.2, 33.5) }
    ring(trim, 0.0, 0.5, 33.5, 33.95); ring(trim, 0, 0.4, 33.2, 33.5)
    poly(roof, ringAt(0, 33.95), [0, 0, 1])
    if (detail) { const E = ringAt(0.35, 0); E.forEach((p: V3, i: number) => { const q = E[(i + 1) % 8]; rail(face([p[0], p[1]], [q[0], q[1]]), 0, Math.hypot(q[0] - p[0], q[1] - p[1]), 33.95, 0.95, 0, 0.8) }) }
    // the upper octagon on the terrace, its cornice, its railing and the mast
    const oct = (a: number, z: number): V3[] => Array.from({ length: 8 }, (_: unknown, i: number) => { const t = ((i + 0.5) * Math.PI) / 4, r = a / Math.cos(Math.PI / 8); return [-14.7 + r * Math.cos(t), 22.0 + r * Math.sin(t), z] })
    const lift = (part: Part, a0: number, z0: number, a1: number, z1: number) => { const A = oct(a0, z0), B = oct(a1, z1); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, m = ((i + 1) * Math.PI) / 4; poly(part, [A[i], A[j], B[j], B[i]], [Math.cos(m) * Math.max(0.01, z1 - z0), Math.sin(m) * Math.max(0.01, z1 - z0), a0 - a1]) } }
    lift(stone, 4.4, 33.95, 4.4, 38.1); lift(trim, 4.4, 38.1, 4.8, 38.1); lift(trim, 4.8, 38.1, 4.95, 38.6); poly(roof, oct(4.95, 38.6), [0, 0, 1])
    if (detail) {
      lift(trim, 4.55, 33.95, 4.55, 34.3); lift(trim, 4.55, 34.3, 4.4, 34.35); lift(trim, 4.4, 37.3, 4.52, 37.3); lift(trim, 4.52, 37.3, 4.52, 37.5); lift(trim, 4.52, 37.5, 4.4, 37.5)
      const E = oct(4.7, 0)
      E.forEach((p: V3, i: number) => { const q = E[(i + 1) % 8], G = face([p[0], p[1]], [q[0], q[1]]); rail(G, 0, G.L, 38.6, 0.9, 0, 0.6); for (const s of [0.15, G.L / 2, G.L - 0.15]) fbox(roof, G, s - 0.12, s + 0.12, 38.6, 39.65, -0.12, 0.12, 'b') })
    }
    lathe(trim, -14.7, 22.0, [[0.13, 38.6], [0.07, 49.6]], detail ? 6 : 4, { top: false }); lathe(trim, -14.7, 22.0, [[0, 49.5], [0.2, 49.75], [0, 50]], detail ? 6 : 4, { bottom: false })
    // the entrance steps
    const G = front
    if (detail) for (let i = 0; i < 3; i++) { const h = 0.65 - i * 0.1, d = 0.4 + i * 0.4, x = 2.5 + i * 0.35, bev = 0.35; plate2(G, c, x, d, bev, h) } else fbox(trim, G, c - 2.9, c + 2.9, 0, 0.6, 0, 1.0, 'kb')
  }
  /** One low step with bevelled corners. */
  function plate2(G: Face, c: number, x: number, d: number, bev: number, h: number) {
    const P: XY[] = [[c - x, 0], [c - x, d - bev], [c - x + bev, d], [c + x - bev, d], [c + x, d - bev], [c + x, 0]]
    poly(trim, P.map(([s, e]: XY) => G.P(s, h, e)), [0, 0, 1])
    for (let i = 0; i < 5; i++) { const [a, b] = [P[i], P[i + 1]], n: XY = [-(b[1] - a[1]), b[0] - a[0]]; poly(trim, [G.P(a[0], 0, a[1]), G.P(b[0], 0, b[1]), G.P(b[0], h, b[1]), G.P(a[0], h, a[1])], [G.t[0] * n[0] + G.o[0] * n[1], G.t[1] * n[0] + G.o[1] * n[1], 0]) }
  }

  // ===== on the roofs ===================================================================
  const house = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    box(clinker, x0, x1, y0, y1, z0, z1, 'b'); box(roof, x0 - 0.2, x1 + 0.2, y0 - 0.2, y1 + 0.2, z1, z1 + 0.25, '')
    if (detail) for (const [a, b] of [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]] as [XY, XY][]) { const F = face(a, b), n = Math.max(1, Math.round(F.L / 2.2)); if (z1 - z0 > 2) for (let i = 0; i < n; i++) { flat(win, F, rect((F.L * (i + 0.5)) / n - 0.4, (F.L * (i + 0.5)) / n + 0.4, z1 - 1.5, z1 - 0.7), 0.06) } }
  }
  house(-11.8, -5.75, -1.9, 4.6, RW, 38.1); house(3.3, 9.1, 13.1, 16.7, 31, 36.7); house(19.2, 22.8, 9.7, 14.7, 30.5, 33.9); house(-12.4, -3.6, -48.3, -42.4, RW, 37.4)
  house(12.8, 15.2, -43.0, -34.5, RW, 37.0)
  box(roof, -13.4, -12.9, -42.0, 14.6, RW, 35.1, 'b')
  if (detail) for (const [x, y] of [[-14.6, -4.6], [-11.3, -18.6], [23.2, 15.6 + 4], [15.2, -9.2], [-8.4, -30.5], [12.6, 14.5], [6.2, 22.0], [25.3, 23.4]]) { const z = x > -9 && y > 9 ? zN(y) - 0.1 : RW; box(trim, x - 0.55, x + 0.55, y - 0.7, y + 0.7, z, z + 0.55, 'bt'); poly(win, [[x - 0.55, y - 0.7, z + 0.55], [x + 0.55, y - 0.7, z + 0.55], [x + 0.55, y + 0.7, z + 0.55], [x - 0.55, y + 0.7, z + 0.55]], [0, 0, 1]) }

  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  void bar; void reveal
  return [S(stone, finish('sandstone', 0xb3a792)), S(trim, finish('sandstone-pale', 0xcac0ae)), S(clinker, finish('clinker', 0x756e6a)), S(roof, finish('roof-felt', 0x7a8085)), S(green, finish('copper-green', 0x97c0b0)), S(win, PALETTE.window)]
}

/** Write both levels of detail of a model and report their sizes. */
export async function save(id: string, make: (detail: boolean) => { part: Part; material: MaterialSpec }[]) {
  for (const detail of [false, true]) {
    const parts = make(detail), n = parts.reduce((s: number, p: { part: Part }) => s + p.part.triangles, 0), glb = writeGlb(id, parts)
    const f = new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(f, glb)
    console.log(f, n, 'tris', glb.length, 'bytes', parts.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
if (import.meta.main) await save('bremen-baumwollboerse', build)
