/**
 * Frauenkirche, Dresden (George Bähr, 1726-43, destroyed 1945, rebuilt 1994-2005).

 * Stone bell dome on a square body with rounded, pilastered corner towers, four turrets, three
 * pedimented fronts and a round choir. Coarse and detail model from one set of measures.
 *
 * Frame: origin at the dome's centre, 13.7415843 E 51.0519542 N; +y is the north front, the choir
 * stands on +x. Bearing 13.3 (clockwise from north). z = 0 is the lowest ground under the plan;
 * the street at the walls is LIFT above it. All heights in the code are above that street.
 *
 * Measured: plan from OSM way/23040893 and its building:parts (ODbL); eaves, the sweep of the roof,
 * dome radii and turret axes from the state survey's surface and terrain models and orthophoto
 * (GeoSN, DL-DE-BY-2.0; LoD2 there is a generic shape 3 m too tall and was not used). Heights of cornices,
 * windows, turrets and lantern from cameras fitted to two of the photos and from rectified fronts.
 * Published: 91.23 m to the top of the cross (the figure usually quoted).
 * Estimated: relief depths from oblique photos (giant pilasters 0.5 m, their capitals 1.05 m, window
 * fields 0.28 m, reveals 0.5 m, main cornice 1.5 m in front of the wall), turret hood profile above 42 m, choir roof, north front (built as
 * the south one, checked against one photo). Invented: the place of each single old or new stone;
 * their share on each side, their size and their clusters follow the photos.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  - Dresden-1236-Frauenkirche vom Kreuzkirchturm-2008-gje.jpg, Dresden-1224-Frauenkirche-Detail-2008-gje.jpg,
 *    Gerd Eichmann, CC BY-SA 4.0
 *  - 20220913.Frauenkirche Dresden.-011.2.jpg, -013.3.jpg, -014.2.jpg; 20220602.Night in Dresden.-013.jpg;
 *    20250314.Dresden.Georg-Treu-Platz.-015.jpg, -016.jpg, Bybbisch94 (Christian Gebhardt), CC BY-SA 4.0
 *  - 20121008255DR Dresden-Innere Altstadt Salzgasse Frauenkirche.jpg, Joerg Blobelt, CC BY-SA 4.0
 *  - Dresden - An der Frauenkirche - View SW on Panoramic Photocompilation of Frauenkirche.jpg and the
 *    Neumarkt and Salzgasse views of the same series, Txllxt TxllxT, CC BY-SA 4.0
 *  - Dresden, Frauenkirche -- 2023 -- 9388.jpg, Dietmar Rabich, CC BY-SA 4.0
 *  - Frauenkirche und Neumarkt Dresden bei Nacht 2024 Luftbild Toni Klemm 2500px.jpg, Toniklemm, CC BY-SA 4.0
 *  - 20140111-Dresden-Frauenkirche at night (Jan 2014).jpg, Sebaso, CC BY-SA 3.0
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
type Ring = V3[]

const LIFT = 0.2 // street level at the walls above the lowest map terrain under the plan
const S2 = Math.SQRT1_2
const RAD = Math.PI / 180

function build(detail: boolean): Uint8Array {
  const stone = new Part(), old = new Part(), lead = new Part(), win = new Part(), gold = new Part(), oak = new Part()
  const PR = detail ? 0.08 : 0.062 // stand-off of thin panels
  const U = (p: V3): V3 => [p[0], p[1], p[2] + LIFT]
  const tri = (P: Part, a: V3, b: V3, c: V3, n?: V3[]) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const x = e[1] * f[2] - e[2] * f[1], y = e[2] * f[0] - e[0] * f[2], z = e[0] * f[1] - e[1] * f[0]
    if (Math.hypot(x, y, z) < 1e-5) return
    P.tri(U(a), U(b), U(c), [0, 0], [0, 0], [0, 0], n)
  }
  const quad = (P: Part, a: V3, b: V3, c: V3, d: V3, n?: V3[]) => {
    tri(P, a, b, c, n && [n[0], n[1], n[2]])
    tri(P, a, c, d, n && [n[0], n[2], n[3]])
  }

  // ===== a face: v to the right seen from outside, z up, d outward ============
  type Face = { o: XY; n: XY; t: XY }
  const face = (o: XY, n: XY): Face => ({ o, n, t: [-n[1], n[0]] })
  const at = (F: Face, v: number, z: number, d = 0): V3 => [F.o[0] + F.t[0] * v + F.n[0] * d, F.o[1] + F.t[1] * v + F.n[1] * d, z]
  /** Side normals of an outline (outward for a counter-clockwise one): shared where it bends gently, so arcs shade round and need fewer vertices. */
  const sides = (F: Face, q: XY[], closed: boolean, flip = 1): [V3, V3][] => {
    const n = q.length, m = closed ? n : n - 1
    const e = Array.from({ length: m }, (_, i): XY => { const a = q[i], b = q[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
    const v3 = (i: number, j: number): V3 => {
      const a = e[i], b = closed ? e[(j + m) % m] : e[j]
      let x = a[0], z = a[1]
      if (b && a[0] * b[0] + a[1] * b[1] > 0.55) { x += b[0]; z += b[1]; const l = Math.hypot(x, z); x /= l; z /= l }
      return [F.t[0] * x * flip, F.t[1] * x * flip, z * flip]
    }
    return e.map((_, i) => [v3(i, i - 1), v3(i, i + 1)])
  }
  /** Convex polygon (counter-clockwise from outside) pushed out from d0 to d1; back left open. */
  const push = (P: Part, F: Face, poly: XY[], d0: number, d1: number, side: Part = P, open = false, skip: number[] = []) => {
    if (!open) for (let i = 1; i < poly.length - 1; i++) tri(P, at(F, ...poly[0], d1), at(F, ...poly[i], d1), at(F, ...poly[i + 1], d1))
    if (d1 - d0 > 0.1) { const S = sides(F, poly, true); poly.forEach((a, i) => {
      if (skip.includes(i)) return
      const b = poly[(i + 1) % poly.length], [m, k] = S[i]
      quad(side, at(F, ...a, d0), at(F, ...b, d0), at(F, ...b, d1), at(F, ...a, d1), [m, k, k, m])
    }) }
  }
  const rect = (v0: number, v1: number, z0: number, z1: number): XY[] => [[v0, z0], [v1, z0], [v1, z1], [v0, z1]]
  /** A box on a face; `skip` leaves out its bottom (b) or top (t) where something covers it. */
  const box = (P: Part, F: Face, v0: number, v1: number, z0: number, z1: number, d0: number, d1: number, skip = '') => push(P, F, rect(v0, v1, z0, z1), d0, d1, P, false, [...(skip.includes('b') ? [0] : []), ...(skip.includes('t') ? [2] : [])])
  /** The head of an opening from right to left: half width w, springing zs, rise r. */
  const head = (c: number, w: number, zs: number, r: number, n: number): XY[] => {
    if (r < 0.01) return [[c + w, zs], [c - w, zs]]
    const R = (w * w + r * r) / (2 * r), a = r >= w ? Math.PI / 2 : Math.asin(w / R), cz = zs + r - R
    return Array.from({ length: n + 1 }, (_, i): XY => {
      const t = a - (2 * a * i) / n
      if (r > w) return [c + w * Math.sin(t), zs + r * Math.cos(t)]
      return [c + R * Math.sin(t), cz + R * Math.cos(t)]
    })
  }
  type Open = { c: number; w: number; z0: number; zs: number; r: number }
  const outline = (o: Open, n: number, g = 0, sill = 0): XY[] => [[o.c - o.w - g, o.z0 - sill], [o.c + o.w + g, o.z0 - sill], ...head(o.c, o.w + g, o.zs, o.r > 0 ? o.r + g : 0, n).map(([x, z]): XY => [x, o.r > 0 ? z : z + g])]
  /** A flat ring between two outlines with the same number of points, standing from d0 to d1. */
  const ringBand = (P: Part, F: Face, inn: XY[], out: XY[], d0: number, d1: number, closed = true, inner = d1 - d0 > 0.25) => {
    const n = inn.length, So = sides(F, out, closed), Si = sides(F, inn, closed, -1)
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n, [m, k] = So[i], [p, q] = Si[i]
      quad(P, at(F, ...out[i], d1), at(F, ...out[j], d1), at(F, ...inn[j], d1), at(F, ...inn[i], d1))
      quad(P, at(F, ...out[i], d0), at(F, ...out[j], d0), at(F, ...out[j], d1), at(F, ...out[i], d1), [m, k, k, m])
      if (inner) quad(P, at(F, ...inn[j], d0), at(F, ...inn[i], d0), at(F, ...inn[i], d1), at(F, ...inn[j], d1), [q, p, p, q])
    }
    if (!closed) for (const [i, s] of [[0, 1], [n - 1, 0]] as XY[]) {
      const q: V3[] = [at(F, ...inn[i], d0), at(F, ...out[i], d0), at(F, ...out[i], d1), at(F, ...inn[i], d1)]
      if (s) quad(P, q[0], q[1], q[2], q[3]); else quad(P, q[3], q[2], q[1], q[0])
    }
  }
  const circle = (c: number, z: number, rv: number, rz: number, n: number): XY[] =>
    Array.from({ length: n }, (_, i): XY => {
      const a = (2 * Math.PI * (i + 0.5)) / n
      return [c + rv * Math.sin(a), z - rz * Math.cos(a)]
    })

  /** One flat bar. */
  const bar = (P: Part, F: Face, v0: number, v1: number, z0: number, z1: number, d: number) => quad(P, at(F, v0, z0, d), at(F, v1, z0, d), at(F, v1, z1, d), at(F, v0, z1, d))
  /** A low cushion: a fan whose edge normals lean outward, a raised shape for a handful of vertices. */
  const cushion = (P: Part, F: Face, c: XY, poly: XY[], d: number, h: number) => {
    const N0: V3 = [F.n[0], F.n[1], 0], m = poly.map(([v, z]): V3 => { const x = v - c[0], y = z - c[1], l = Math.hypot(x, y) || 1, a = 0.75, b = 0.66; return [F.n[0] * b + (F.t[0] * x * a) / l, F.n[1] * b + (F.t[1] * x * a) / l, (y * a) / l] })
    poly.forEach((p, i) => { const j = (i + 1) % poly.length; tri(P, at(F, ...c, d + h), at(F, ...p, d), at(F, ...poly[j], d), [N0, m[i], m[j]]) })
  }
  /** Glazing bars of an opening, flat strips in front of the glass: two mullions, transoms and a fan in a round head. */
  const bars = (P: Part, F: Face, o: Open, rows: number, d: number) => {
    const w = detail ? 0.07 : 0.08, round = o.r > 0.6 * o.w, top = round ? o.zs : o.zs + o.r * 0.55
    for (const s of [-1, 1]) bar(P, F, o.c + (s * o.w) / 3 - w, o.c + (s * o.w) / 3 + w, o.z0, top, d)
    for (let i = 1; i <= rows; i++) { const z = o.z0 + ((o.zs - o.z0) * i) / (round ? rows : rows + 1); if (!detail && round && i === rows) continue; bar(P, F, o.c - o.w, o.c + o.w, z - w, z + w, d) }
    if (!round) return
    const r0 = detail ? o.w / 3 + w : 0.15, z0 = o.zs + w
    if (detail) {
      const n = 6, mk = (r: number): XY[] => Array.from({ length: n + 1 }, (_, i): XY => [o.c + r * Math.cos((Math.PI * i) / n), z0 + r * Math.sin((Math.PI * i) / n)])
      const A = mk(r0 - 2 * w), B = mk(r0)
      for (let i = 0; i < n; i++) quad(P, at(F, ...B[i], d), at(F, ...B[i + 1], d), at(F, ...A[i + 1], d), at(F, ...A[i], d))
    }
    for (const t of detail ? [45, 90, 135] : [90]) {
      const c = Math.cos(t * RAD), s = Math.sin(t * RAD), R = o.w - 0.04, q = (r: number, k: number): V3 => at(F, o.c + c * r - s * k, z0 + s * r + c * k, d)
      quad(P, q(r0, -w), q(R - w, -w), q(R - w, w), q(r0, w))
    }
  }

  /** Front and two sides only, for shafts that stand between a base and a capital. */
  const shaft = (P: Part, F: Face, v0: number, v1: number, z0: number, z1: number, d: number) => {
    bar(P, F, v0, v1, z0, z1, d)
    quad(P, at(F, v1, z0, d), at(F, v1, z0), at(F, v1, z1), at(F, v1, z1, d)); quad(P, at(F, v0, z0), at(F, v0, z0, d), at(F, v0, z1, d), at(F, v0, z1))
  }

  /** The lead top of a round hood: an edge that stands out in the fine model, flush in the coarse one. */
  const hoodTop = (F: Face, w: number, zs: number, t: number, n: number, d0: number, d1: number, over: number, top: Part = lead) => {
    const H = head(0, w, zs, w, n)
    if (detail) { // stone archivolt, lead vault behind it
      const O = head(0, w + t, zs, w + t, n)
      ringBand(stone, F, H, O, d1, d1 + over, false, true)
      for (const s of [-1, 1]) { const a = Math.min(s * w, s * (w + t)), b = Math.max(s * w, s * (w + t)); quad(stone, at(F, a, zs, d0), at(F, b, zs, d0), at(F, b, zs, d1), at(F, a, zs, d1)) }
      for (let i = 0; i < n; i++) quad(lead, at(F, ...O[i], d0), at(F, ...O[i + 1], d0), at(F, ...O[i + 1], d1), at(F, ...O[i], d1))
      return
    }
    for (let i = 0; i < n; i++) quad(top, at(F, ...H[i], d0), at(F, ...H[i + 1], d0), at(F, ...H[i + 1], d1), at(F, ...H[i], d1))
  }

  // ===== rings ================================================================
  type Mat = Part | ((i: number, k: number) => Part | null)
  const loft = (P: Mat, rings: Ring[], closed = true, dirs: (i: number) => [XY, XY] | undefined = () => undefined) => {
    for (let k = 0; k + 1 < rings.length; k++) {
      const A = rings[k], B = rings[k + 1], n = A.length
      const mat = (i: number) => (typeof P === 'function' ? P(i % n, k) : P)
      const on = (R: Ring, a: number, b: number, c: number) => { // is b on the straight line from a to c?
        const p = R[a % n], q = R[b % n], r = R[c % n], u = [r[0] - p[0], r[1] - p[1], r[2] - p[2]], v = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]
        return Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / (Math.hypot(u[0], u[1], u[2]) || 1) < 1e-4
      }
      const m = closed ? n : n - 1
      for (let i = 0; i < m;) {
        const P0 = mat(i); let j = i + 1
        while (j < m && mat(j) === P0 && on(A, i, j, j + 1) && on(B, i, j, j + 1)) j++
        const D2 = dirs(i)
        if (P0 && D2 && j === i + 1) { // a rounded corner: shaded round, meeting the flat walls at both ends
          const g = (d: XY, a: V3, b: V3): V3 => { const run = (b[0] - a[0]) * d[0] + (b[1] - a[1]) * d[1], rise = b[2] - a[2], l = Math.hypot(run, rise) || 1; return [(d[0] * rise) / l, (d[1] * rise) / l, -run / l] }
          const u = g(D2[0], A[i], B[i]), w = g(D2[1], A[j % n], B[j % n])
          quad(P0, A[i], A[j % n], B[j % n], B[i], [u, w, w, u])
        } else if (P0) quad(P0, A[i], A[j % n], B[j % n], B[i])
        i = j
      }
    }
  }
  /** A loft of flat sides whose shading runs smoothly up the profile, for swept hoods and buttresses. */
  const sweep = (P: Mat, rings: Ring[]) => {
    const n = rings[0].length, K = rings.length - 1
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const nor = Array.from({ length: K }, (_, k): V3 => {
        const a = rings[k][i], b = rings[k][j], c = rings[k + 1][j], d = rings[k + 1][i], u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], v = [d[0] - b[0], d[1] - b[1], d[2] - b[2]]
        const x: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...x) || 1
        return [x[0] / l, x[1] / l, x[2] / l]
      })
      const at2 = (k: number, e: number): V3 => { // the shared normal at ring k + e, unless the profile breaks there
        const o = nor[e ? k + 1 : k - 1], m = nor[k]
        if (!o || o[0] * m[0] + o[1] * m[1] + o[2] * m[2] < 0.72) return m
        const x: V3 = [o[0] + m[0], o[1] + m[1], o[2] + m[2]], l = Math.hypot(...x)
        return [x[0] / l, x[1] / l, x[2] / l]
      }
      for (let k = 0; k < K; k++) {
        const m = typeof P === 'function' ? P(i, k) : P, lo = at2(k, 0), hi = at2(k, 1)
        if (m) quad(m, rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i], [lo, lo, hi, hi])
      }
    }
  }
  /** Smooth surface of revolution about (cx, cy); profile from bottom to top; breaks keep a hard edge. */
  const revolve = (P: Part | ((k: number) => Part), c: XY, prof: XY[], seg: number, hard: number[] = [], phase = 0, squash = 1) => {
    const nor = prof.slice(1).map(([r, z], k) => { const dr = r - prof[k][0], dz = z - prof[k][1], l = Math.hypot(dr, dz) || 1; return [dz / l, -dr / l] as XY })
    const nn = (k: number, j: number): XY => { // normal of band k at its end j (0 lower, 1 upper)
      const o = j ? k + 1 : k - 1
      if (o < 0 || o >= nor.length || hard.includes(j ? k + 1 : k)) return nor[k]
      const x = nor[k][0] + nor[o][0], y = nor[k][1] + nor[o][1], l = Math.hypot(x, y) || 1
      return [x / l, y / l]
    }
    for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i < seg; i++) {
      const a = phase + (2 * Math.PI * i) / seg, b = phase + (2 * Math.PI * (i + 1)) / seg
      const p = (t: number, q: XY): V3 => [c[0] + q[0] * Math.cos(t), c[1] + q[0] * Math.sin(t) * squash, q[1]]
      const m = (t: number, q: XY): V3 => [q[0] * Math.cos(t), q[0] * Math.sin(t), q[1]]
      const lo = nn(k, 0), hi = nn(k, 1)
      quad(typeof P === 'function' ? P(k) : P, p(a, prof[k]), p(b, prof[k]), p(b, prof[k + 1]), p(a, prof[k + 1]), [m(a, lo), m(b, lo), m(b, hi), m(a, hi)])
    }
  }
  /** Joins two closed rings of different size, both counter-clockwise, around the axis (A outside, B inside or above). */
  const zip = (P: Part, A: Ring, B: Ring) => {
    const ang = (p: V3) => (Math.atan2(p[1], p[0]) + 2 * Math.PI) % (2 * Math.PI)
    const rot = (R: Ring) => { const k = R.reduce((m, p, i) => (ang(p) < ang(R[m]) ? i : m), 0); return [...R.slice(k), ...R.slice(0, k)] }
    const a = rot(A), b = rot(B); let i = 0, j = 0
    while (i < a.length || j < b.length) {
      const an = i < a.length ? ang(a[(i + 1) % a.length]) + (i + 1 >= a.length ? 2 * Math.PI : 0) : 99
      const bn = j < b.length ? ang(b[(j + 1) % b.length]) + (j + 1 >= b.length ? 2 * Math.PI : 0) : 99
      if (an <= bn) { tri(P, a[i % a.length], a[(i + 1) % a.length], b[j % b.length]); i++ } else { tri(P, a[i % a.length], b[(j + 1) % b.length], b[j % b.length]); j++ }
    }
  }

  // ===== the plan =============================================================
  /** A plan vertex: a corner, or a point on a rounded corner (centre, direction, radius). `run` names the wall that starts here. */
  type PV = { p: XY; arc?: { c: XY; d: XY; r: number }; top: number; base: number; run: string }
  const plan: PV[] = []
  const NF = detail ? 8 : 4, NC = detail ? 2 : 1, NP = detail ? 6 : 2
  const spin = (p: XY, k: number): XY => { for (let i = 0; i < k; i++) p = [-p[1], p[0]]; return p }
  const RIS = 7.0, YR = -21.15, YB = -19.9, TU = 25.65, TV = 4.5, TR = 1.3
  const bow = (x: number, w: number, r: number) => { const R = (w * w + r * r) / (2 * r); return Math.abs(x) >= w ? 0 : Math.sqrt(R * R - x * x) - (R - r) }
  for (let k = 0; k < 4; k++) {
    const add = (p0: XY, run: string, o: Partial<PV> = {}) => {
      const p = o.p ?? p0
      const q: PV = { top: 0, base: 0, ...o, p: spin(p, k), run: run + k }
      if (q.arc) q.arc = { c: spin(q.arc.c, k), d: spin(q.arc.d, k), r: q.arc.r }
      plan.push(q)
    }
    add([-11.2, YB], 'bayA')
    if (k !== 1) {
      add([-RIS, YB], 'ret')
      const xs = [-RIS]
      for (let i = 0; i <= NP; i++) xs.push(-2.6 + (5.2 * i) / NP)
      xs.push(RIS)
      xs.forEach((x, i) => add([x, YR], i === xs.length - 1 ? 'ret' : 'ris', { top: 3.2 * (1 - Math.abs(x) / RIS), base: detail ? bow(x, 2.6, 0.85) : 0 }))
      add([RIS, YB], 'bayB')
    } else add([0, YB], 'bayB')
    add([11.2, YB], 'side')
    // the corner tower, in the diagonal frame: u outward, v to the right
    const D = (u: number, v: number): XY => [(u + v) * S2, (-u + v) * S2]
    if (detail) add([11.8, -20.07], 'side')
    if (detail) add(D(23.0, -TV - TR), 'side')
    const front = (s: number, i: number) => {
      const a = (90 * i) / NC, dv = -s * Math.cos(a * RAD), du = Math.sin(a * RAD)
      const c = D(TU - TR, -s * TV), d: XY = [(du + dv) * S2, (-du + dv) * S2]
      return { p: [c[0] + d[0] * TR, c[1] + d[1] * TR] as XY, arc: { c, d, r: TR } }
    }
    for (let i = 0; i < NC; i++) add([0, 0], 'side', front(1, i))
    add([0, 0], 'front', front(1, NC))
    for (let i = 0; i <= NF; i++) { const v = -3.5 + (7 * i) / NF; add(D(TU, v), 'front', { top: bow(v, 3.5, 1.5) }) }
    for (let i = NC; i > 0; i--) add([0, 0], 'side', front(-1, i))
    add([0, 0], 'side', front(-1, 0))
    if (detail) add(D(23.0, TV + TR), 'side')
    if (detail) add([20.07, -11.8], 'side')
  }
  /** The plan pushed out by d. */
  const offset = (vs: PV[], d: number): XY[] => vs.map((q, i) => {
    if (q.arc) { const r = Math.max(0.05, q.arc.r + d); return [q.arc.c[0] + q.arc.d[0] * r, q.arc.c[1] + q.arc.d[1] * r] }
    const a = vs[(i + vs.length - 1) % vs.length].p, b = vs[(i + 1) % vs.length].p
    const n1 = [q.p[1] - a[1], a[0] - q.p[0]], n2 = [b[1] - q.p[1], q.p[0] - b[0]]
    const l1 = Math.hypot(n1[0], n1[1]), l2 = Math.hypot(n2[0], n2[1])
    const m = [n1[0] / l1 + n2[0] / l2, n1[1] / l1 + n2[1] / l2], s = (2 * d) / (m[0] * m[0] + m[1] * m[1])
    return [q.p[0] + m[0] * s, q.p[1] + m[1] * s]
  })
  type Lev = [z: number, d: number, top?: number, base?: number]
  const shell = (vs: PV[], lev: Lev[], P: Mat) => {
    const R = lev.map(([z, d, t = 0, b = 0]) => offset(vs, d).map(([x, y], i): V3 => [x, y, z + vs[i].top * t + vs[i].base * b]))
    loft(P, R, true, (i) => {
      const a = vs[i], b = vs[(i + 1) % vs.length]
      if (a.arc && b.arc) return [a.arc.d, b.arc.d]
      if (a.run.startsWith('front')) { const k = Number(a.run[5]), d: XY = spin([S2, -S2], k); return [d, d] } // the bow of a tower front shades as one plane
      return undefined
    }); return R
  }
  /** The wall face of a run of the plan at offset d, and its two ends along the face. */
  const wall = (vs: PV[], run: string, d: number): { F: Face; v0: number; v1: number } => {
    const n = vs.length, i0 = vs.findIndex((q, i) => q.run === run && vs[(i + n - 1) % n].run !== run)
    let i1 = i0; while (vs[i1 % n].run === run) i1++
    const O = offset(vs, d), a = O[i0], b = O[i1 % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    const F = face([0, 0], [t[1], -t[0]]), k = a[0] * F.n[0] + a[1] * F.n[1]
    F.o = [F.n[0] * k, F.n[1] * k]
    return { F, v0: a[0] * t[0] + a[1] * t[1], v1: b[0] * t[0] + b[1] * t[1] }
  }

  /** A wall panel with a column of openings cut in: reveals, glass and bars. */
  const panel = (P: Part, F: Face, v0: number, v1: number, z0: number, z1: number, os: { o: Open; rows: number; fill?: Part; sur?: Part; lip?: number }[], dep: number) => {
    const N = 8; let zp = z0, low: XY[] = [[v0, z0], [v1, z0]]
    const chain = (a: XY[], b: XY[]) => { // two level chains, left to right
      let i = 0, j = 0
      while (i < a.length - 1 || j < b.length - 1) {
        if (j >= b.length - 1 || (i < a.length - 1 && a[i + 1][0] <= b[j + 1][0])) { tri(P, at(F, ...a[i]), at(F, ...a[i + 1]), at(F, ...b[j])); i++ } else { tri(P, at(F, ...a[i]), at(F, ...b[j + 1]), at(F, ...b[j])); j++ }
      }
    }
    for (const { o, rows, fill = win, sur = P, lip = 0 } of os) {
      const zt = o.zs + o.r
      chain(low, [[v0, o.z0], [o.c - o.w, o.z0], [o.c + o.w, o.z0], [v1, o.z0]])
      const H = head(o.c, o.w, o.zs, o.r, N)
      const L: V3 = at(F, v0, zt), R: V3 = at(F, v1, zt)
      if (o.r > 0) {
        const m = N / 2
        quad(P, at(F, v0, o.z0), at(F, o.c - o.w, o.z0), at(F, o.c - o.w, o.zs), L)
        quad(P, at(F, o.c + o.w, o.z0), at(F, v1, o.z0), R, at(F, o.c + o.w, o.zs))
        for (let i = 0; i < m; i++) tri(P, R, at(F, ...H[i + 1]), at(F, ...H[i]))
        for (let i = m; i < N; i++) tri(P, L, at(F, ...H[i + 1]), at(F, ...H[i]))
        low = [[v0, zt], [o.c, zt], [v1, zt]]
      } else {
        quad(P, at(F, v0, o.z0), at(F, o.c - o.w, o.z0), at(F, o.c - o.w, zt), L)
        quad(P, at(F, o.c + o.w, o.z0), at(F, v1, o.z0), R, at(F, o.c + o.w, zt))
        low = [[v0, zt], [o.c - o.w, zt], [o.c + o.w, zt], [v1, zt]]
      }
      const E = outline(o, N)
      const Sn = sides(F, E, true, -1)
      E.forEach((a, i) => { const b = E[(i + 1) % E.length], [m, k] = Sn[i]; const l = i ? lip : 0; quad(sur, at(F, ...a, l), at(F, ...b, l), at(F, ...b, -dep), at(F, ...a, -dep), [m, k, k, m]) })
      for (let i = 1; i < E.length - 1; i++) tri(fill, at(F, ...E[0], -dep), at(F, ...E[i], -dep), at(F, ...E[i + 1], -dep))
      if (rows) bars(stone, F, o, rows, -dep + 0.1)
      zp = zt
    }
    chain(low, [[v0, z1], [v1, z1]]); void zp
  }

  // ===== mixed masonry: old dark stones among new ones (or the other way round) ===
  const hash = (a: number, b: number, c = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return x - Math.floor(x) }
  type Course = [z0: number, z1: number, kind: 0 | 1 | 2 | 3, split: number] // 0 plain, 1 whole course, 2 left part, 3 right part
  /** Courses of uneven height; odd stones come in clusters, thicker in some stretches of the wall than in others. */
  const courses = (z0: number, z1: number, seed: number, p: number): Course[] => {
    const out: Course[] = []; let z = z0, i = 0, was = false, side = hash(seed, 9) > 0.5
    while (z < z1 - 0.05) {
      let h = 0.36 + 0.3 * hash(seed, i, 1); if (z1 - z - h < 0.3) h = z1 - z
      const wave = 0.55 + 0.9 * hash(seed, Math.floor((z - z0) / 2.6), 2), q: number = p * wave * (was ? 1.7 : 0.85), odd: boolean = hash(seed, i, 3) < q
      if (odd && was) side = !side
      const x = hash(seed, i, 4), kind = !odd ? 0 : x < 0.38 ? 1 : side ? 2 : 3, last = out[out.length - 1]
      if (kind === 0 && last && last[2] === 0) last[1] = z + h
      else out.push([z, z + h, kind, 0.3 + 0.4 * hash(seed, i, 5)])
      was = odd; z += h; i++
    }
    return out
  }
  /** A shaft built with odd stones flush in its front; those at an edge turn the corner. */
  const quoin = (P: Part, Q: Part, F: Face, v0: number, v1: number, z0: number, z1: number, d: number, seed: number, p: number) => {
    const C = courses(z0, z1, seed, p)
    for (const [a, b, k, x] of C) {
      const m = k === 3 ? v1 - (v1 - v0) * x : v0 + (v1 - v0) * x
      if (k < 2) bar(k ? Q : P, F, v0, v1, a, b, d)
      else { bar(k === 2 ? Q : P, F, v0, m, a, b, d); bar(k === 3 ? Q : P, F, m, v1, a, b, d) }
    }
    for (const s of [0, 1]) {
      const v = s ? v1 : v0, side = (R: Part, a: number, b: number) => b - a > 1e-6 && (s ? quad(R, at(F, v, a, d), at(F, v, a), at(F, v, b), at(F, v, b, d)) : quad(R, at(F, v, a), at(F, v, a, d), at(F, v, b, d), at(F, v, b)))
      let z = z0
      for (const [a, b, k] of C) if (k && k !== (s ? 2 : 3)) { side(P, z, a); side(Q, a, b); z = b }
      side(P, z, z1)
    }
  }
  /** Facets of a plan built of courses at offset d. */
  const mixed = (vs: PV[], d: number, z0: number, z1: number, pick: (i: number) => [Part, Part, number] | null, seed: number) => {
    const O = offset(vs, d)
    vs.forEach((q, i) => {
      const m = pick(i); if (!m) return
      const j = (i + 1) % vs.length, a = O[i], b = O[j], A = q.arc?.d, B = vs[j].arc?.d, w = Math.hypot(b[0] - a[0], b[1] - a[1])
      const nn: V3[] | undefined = A && B ? [[A[0], A[1], 0], [B[0], B[1], 0], [B[0], B[1], 0], [A[0], A[1], 0]] : undefined
      for (const [u, v, k, x] of courses(z0, z1, seed + i, m[2])) {
        const f = (P: Part, s: number, t: number) => { const c = (e: number, z: number): V3 => [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, z]; quad(P, c(s, u), c(t, u), c(t, v), c(s, v), nn) }
        if (k < 2 || w < 1.1 || nn) f(k ? m[1] : m[0], 0, 1)
        else { const e = k === 3 ? 1 - x : x; f(k === 2 ? m[1] : m[0], 0, e); f(k === 3 ? m[1] : m[0], e, 1) }
      }
    })
  }
  /** Single stones on a strip of wall, thin plates of uneven width 7 cm in front of it. */
  const strew = (Q: Part, F: Face, v0: number, v1: number, z0: number, z1: number, d: number, seed: number, p: number) => {
    if (v1 - v0 < 0.34) return
    let end = -9 // no unbroken stacks on a narrow strip
    for (const [a, b, k, x] of courses(z0, z1, seed, p)) if (k && (a > end + 0.01 || v1 - v0 > 0.9)) {
      end = b
      const w = Math.min(v1 - v0, k === 1 ? 1.5 : 0.35 + 1.1 * x), u = k === 2 ? v0 : k === 3 ? v1 - w : v0 + (v1 - v0 - w) * x
      bar(Q, F, u, u + w, a, b, d + 0.07)
    }
  }

  // ===== the body =============================================================
  const NW = (p: XY) => p[0] < 0 && p[1] > 0 && (p[1] - p[0]) * S2 > 21.2
  const mid = (i: number): XY => { const a = plan[i].p, b = plan[(i + 1) % plan.length].p; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }
  const cutRun = (r: string) => detail && /^(bay|ris|front)/.test(r)
  const baseOld = (i: number) => NW(mid(i)) || plan[i].run === 'ris2' || (detail && (plan[i].run === 'bayB2' || plan[i].run === 'bayA3'))
  const st = (i: number) => (NW(mid(i)) ? old : stone)
  const runK = (i: number) => Number(plan[i].run.slice(-1))
  const AGE = [0.22, 0.32, 0.28, 0.16] // share of old stones by side: south and SE tower, NE tower, north, west and SW tower
  const corner = (i: number) => detail && plan[i].run.startsWith('side')
  // ground storey
  if (detail) shell(plan, [[-LIFT, 0.14], [0.85, 0.14], [0.97, 0]], (i) => (baseOld(i) ? old : stone))
  shell(plan, [[detail ? 0.97 : -LIFT, 0], [6.45, 0]], (i) => (cutRun(plan[i].run) || corner(i) ? null : baseOld(i) ? old : stone))
  if (detail) mixed(plan, 0, 0.97, 6.45, (i) => (corner(i) ? (baseOld(i) ? [old, stone, 0.4] : [stone, old, AGE[runK(i)]]) : null), 100)
  shell(plan, detail
    ? [[6.35, -0.1], [6.4, 0.12, 0, 1], [6.62, 0.2, 0, 1], [6.72, 0.45, 0, 1], [7.0, 0.55, 0, 1], [7.7, -0.55, 0, 1]]
    : [[6.35, -0.1], [6.95, 0.55, 0, 1], [7.7, -0.55, 0, 1]], (i, k) => (k === (detail ? 4 : 1) ? lead : baseOld(i) ? old : stone))
  // main storey
  if (detail) shell(plan, [[7.2, -0.12], [8.55, -0.12], [8.7, -0.35]], st)
  shell(plan, [[detail ? 8.7 : 7.2, -0.35], [22.15, -0.35]], (i) => (cutRun(plan[i].run) || corner(i) ? null : st(i)))
  if (detail) mixed(plan, -0.35, 8.7, 22.15, (i) => (corner(i) ? (st(i) === old ? [old, stone, 0.16] : [stone, old, AGE[runK(i)]]) : null), 200)
  // entablature, attic, cornice (rising over the pediments), its lead roof, the parapet
  const C: Lev[] = detail
    ? [[22.05, -0.4], [22.12, -0.06], [23.0, 0.3], [23.12, -0.3], [24.9, -0.3, 1], [25.18, 0.18, 1], [25.28, 0.85, 1], [25.62, 0.95, 1], [25.9, 1.15, 1], [26.5, -0.75, 0.82], [28.4, -0.85], [28.72, -0.66], [28.75, -1.24]]
    : [[22.0, -0.4], [22.95, 0.28], [23.12, -0.3], [24.95, -0.3, 1], [25.75, 1.1, 1], [26.5, -0.75, 0.82], [28.7, -0.8]]
  const lk = detail ? 8 : 4
  const CR = shell(plan, C, (i, k) => (k === lk ? lead : st(i)))

  // the sweep of the roof up into the dome
  const N = detail ? 36 : 24
  const CORN = detail
    ? [[13.32, 38.0], [13.5, 38.3], [13.95, 38.55], [14.05, 38.9], [14.25, 39.05], [14.3, 39.4]] as XY[]
    : [[13.32, 38.1], [14.3, 39.3]] as XY[]
  const FLARE: XY[] = [[18.4, 29.75], [17.0, 30.75], [15.8, 31.75], [14.8, 33.0], [14.0, 34.6], [13.5, 36.3], [13.32, 38.0]]
  const FL: XY[] = detail ? FLARE : [[18.4, 29.75], [15.9, 31.5], [14.0, 34.6], [13.32, 38.1]]
  zip(stone, CR[CR.length - 1], Array.from({ length: N }, (_, i): V3 => [18.4 * Math.cos((2 * Math.PI * i) / N), 18.4 * Math.sin((2 * Math.PI * i) / N), 29.75]))
  revolve(stone, [0, 0], FL, N)
  revolve(stone, [0, 0], CORN, N, CORN.map((_, i) => i))
  revolve(lead, [0, 0], [[14.3, detail ? 39.4 : 39.3], [13.55, 40.55]], N)
  // attic band and the bell
  const BAND: XY[] = [[13.55, 40.55], [13.55, 41.1], [13.45, 41.2], [13.45, 44.2], [13.68, 44.3], [13.68, 44.65], [13.5, 44.75]]
  revolve(stone, [0, 0], detail ? BAND : [[13.55, 40.55], [13.6, 44.7]], N, [0, 1, 2, 3, 4, 5, 6])
  const BELL: XY[] = [[13.5, 44.75], [13.45, 47.0], [13.22, 49.5], [12.72, 52.2], [12.05, 54.2], [11.2, 55.9], [10.2, 57.3], [9.0, 58.7], [7.9, 59.8], [6.85, 60.75]]
  const BL: XY[] = [[13.6, 44.7], [13.3, 49.0], [12.2, 53.8], [10.0, 57.7], [6.85, 60.75]]
  const bell = detail ? BELL : BL
  revolve(stone, [0, 0], bell, N)
  const rAt = (z: number) => { for (let i = 0; i + 1 < bell.length; i++) if (z <= bell[i + 1][1]) return bell[i][0] + ((bell[i + 1][0] - bell[i][0]) * (z - bell[i][1])) / (bell[i + 1][1] - bell[i][1]); return 6.85 }
  // lead steps
  const step: XY[] = detail
    ? [[6.95, 60.7], [6.95, 61.05], [6.55, 61.1], [6.55, 61.45], [6.15, 61.5], [6.15, 61.85], [5.8, 61.9], [5.8, 62.3], [5.35, 62.35]]
    : [[7.2, 60.6], [5.35, 62.3]]
  const NL = detail ? 18 : 10
  revolve(lead, [0, 0], step, NL, step.map((_, i) => i))
  const ring: XY[] = detail
    ? [[5.35, 62.3], [5.35, 64.6], [5.55, 64.8], [5.6, 65.0], [5.85, 65.15], [5.9, 65.5], [5.0, 65.75], [0.001, 65.78]]
    : [[5.35, 62.25], [5.35, 64.7], [5.9, 65.3], [0.001, 65.78]]
  revolve(stone, [0, 0], ring, NL, ring.map((_, i) => i))

  const dir = (a: number): XY => [Math.cos(a * RAD), Math.sin(a * RAD)]
  const radial = (a: number, r: number): Face => { const n = dir(a); return face([n[0] * r, n[1] * r], n) }

  const slope = (i: number): XY => { const a = bell[Math.max(0, i - 1)], b = bell[Math.min(bell.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }
  // seams: the raised pair of joints between the eight fields of the dome, from the flare to the lantern
  for (let k = 0; k < 8; k++) {
    const a = 22.5 + 45 * k
    const F = radial(a, 0), up = (i: number): V3 => { const [h, z] = slope(i); return [F.n[0] * h, F.n[1] * h, z] }
    if (detail) for (const s of [-1, 1]) for (let i = 0; i + 1 < bell.length; i++) {
      const [r0, z0] = bell[i], [r1, z1] = bell[i + 1], v0 = s * 0.6 * Math.min(1, (r0 + 2) / 14), v1 = s * 0.6 * Math.min(1, (r1 + 2) / 14), h = 0.075, w = 0.07
      const a = up(i), b = up(i + 1), sa = slope(i), sb = slope(i + 1), A = (v: number) => at(F, v, z0 + h * sa[1], r0 + h * sa[0]), B = (v: number) => at(F, v, z1 + h * sb[1], r1 + h * sb[0])
      quad(lead, A(v0 - w), A(v0 + w), B(v1 + w), B(v1 - w), [a, a, b, b])
    }
  }
  if (detail) {
    // the attic's pilaster strips and its rows of oval panels
    for (let k = 0; k < 8; k++) {
      const F = radial(22.5 + 45 * k, 13.45)
      box(stone, F, -0.85, 0.85, 41.2, 44.25, -0.3, 0.14)
      for (let j = -3; j <= 3; j++) {
        const G = radial(45 * k + j * 5.1, 13.4)
        cushion(stone, G, [0, 42.7], circle(0, 42.7, 0.46, 1.08, 7), 0.05, 0.16)
      }
    }
    // the corbel table under the cornice
    for (let i = 0; i < 64; i++) {
      const F = radial(i * 5.625, 13.38)
      if (Math.abs(((i * 5.625 + 45) % 90) - 45) > 8) cushion(stone, F, [0, 37.35], [[0, 36.75], [0.5, 37.6], [-0.5, 37.6]], 0, 0.22)
    }
  }

  // windows in the bell: eight tall gabled ones, eight ovals under round hoods
  for (let k = 0; k < 8; k++) {
    const F = radial(45 * k, 13.95), a = detail ? 6 : 4
    const o: Open = { c: 0, w: 0.72, z0: 45.45, zs: 48.75, r: 0.72 }
    const body: XY[] = [[-1.12, 44.95], [1.12, 44.95], [1.12, 49.45], [0, 50.3], [-1.12, 49.45]]
    if (detail) {
      push(stone, F, body, -1.5, 0, stone, true, [0])
      const H = head(0, o.w, o.zs, o.r, a), top: XY[] = body.slice(2), W = outline(o, a)
      // front with the opening
      quad(stone, at(F, -1.12, 44.95), at(F, 1.12, 44.95), at(F, o.w, o.z0), at(F, -o.w, o.z0))
      quad(stone, at(F, 1.12, 44.95), at(F, ...top[0]), at(F, o.w, o.zs), at(F, o.w, o.z0))
      quad(stone, at(F, ...top[2]), at(F, -1.12, 44.95), at(F, -o.w, o.z0), at(F, -o.w, o.zs))
      for (let i = 0; i < a / 2; i++) { tri(stone, at(F, ...top[0]), at(F, ...H[i + 1]), at(F, ...H[i])); tri(stone, at(F, ...top[2]), at(F, ...H[a - i]), at(F, ...H[a - i - 1])) }
      tri(stone, at(F, ...top[0]), at(F, ...top[1]), at(F, ...H[a / 2])); tri(stone, at(F, ...top[1]), at(F, ...top[2]), at(F, ...H[a / 2]))
      W.forEach((p, i) => { const q = W[(i + 1) % W.length]; quad(stone, at(F, ...p), at(F, ...q), at(F, ...q, -0.3), at(F, ...p, -0.3)) })
      push(win, F, W, -0.3, -0.3)
      bars2(F, o, 4, -0.2)
      box(stone, F, -1.3, 1.3, 44.8, 45.05, -1, 0.15)
    } else {
      push(stone, F, body, 0, 0); quad(stone, at(F, -1.12, 44.95, -1.2), at(F, 1.12, 44.95, -1.2), at(F, 1.12, 44.95), at(F, -1.12, 44.95))
      quad(stone, at(F, 1.12, 44.9), at(F, 1.12, 44.9, -1.2), at(F, 1.12, 49.45, -1.2), at(F, 1.12, 49.45))
      quad(stone, at(F, -1.12, 44.9, -1.2), at(F, -1.12, 44.9), at(F, -1.12, 49.45), at(F, -1.12, 49.45, -1.2))
      push(win, F, outline(o, a), 0, PR)
      bar(stone, F, -0.09, 0.09, o.z0, 49.3, PR * 2)
    }
    if (detail) gable(F, 1.55, 49.35, 50.55, 0.26, -2.0, 0.28, lead); else gable(F, 1.16, 49.45, 50.35, 0, -2.0, 0.02, lead)
    if (detail) revolve(old, [F.o[0] - F.n[0] * 0.25, F.o[1] - F.n[1] * 0.25], [[0.14, 50.4], [0.26, 51.1], [0, 51.7]], 5)
    // the ovals
    const r = 11.75, G = radial(45 * k, r), n = detail ? 6 : 4
    const hood: XY[] = [[-1.0, 54.7], [1.0, 54.7], ...head(0, 1.0, 57.15, 1.0, n)]
    push(stone, G, hood, 0, 0)
    for (const s of [-1, 1]) { const q = [at(G, s, 54.7, 0), at(G, s, 54.7, -2.6), at(G, s, 57.15, -2.6), at(G, s, 57.15, 0)]; if (s > 0) quad(stone, q[0], q[1], q[2], q[3]); else quad(stone, q[1], q[0], q[3], q[2]) }
    const oN = detail ? 10 : 8
    if (detail) ringBand(stone, G, circle(0, 56.8, 0.6, 0.88, oN), circle(0, 56.8, 0.78, 1.06, oN), 0, 0.16, true, true)
    push(win, G, circle(0, 56.8, 0.6, 0.88, oN), 0, PR)
    bar(stone, G, -0.07, 0.07, 55.96, 57.64, PR + 0.07); if (detail) bar(stone, G, -0.56, 0.56, 56.74, 56.86, PR + 0.07)
    // lead hood
    hoodTop(G, 1.0, 57.15, 0.22, n, -3.4, 0, 0.22, detail ? lead : stone)
    if (detail && k % 2 === 0) revolve(old, [G.o[0] - G.n[0] * 0.3, G.o[1] - G.n[1] * 0.3], [[0.12, 58.25], [0.2, 58.6], [0, 58.98]], 5)
  }
  function bars2(F: Face, o: Open, rows: number, d: number) {
    bar(stone, F, -0.06, 0.06, o.z0, o.zs + o.r * 0.97, d)
    for (let i = 1; i <= rows; i++) { const z = o.z0 + ((o.zs - o.z0) * i) / rows; bar(stone, F, -o.w, o.w, z - 0.05, z + 0.05, d) }
  }
  /** A small gabled roof over a face: two sloped slabs with a front edge. */
  function gable(F: Face, w: number, z0: number, z1: number, t: number, d0: number, d1: number, P: Part, edge: Part = stone) {
    for (const s of [-1, 1]) {
      const a: XY = [s * w, z0], b: XY = [0, z1], a1: XY = [s * w, z0 + t], b1: XY = [0, z1 + t]
      const q = (p: XY, d: number) => at(F, ...p, d)
      const Q = (R: Part, x: V3, y: V3, z: V3, u: V3) => (s > 0 ? quad(R, x, y, z, u) : quad(R, u, z, y, x))
      Q(edge, q(a, d1), q(a1, d1), q(b1, d1), q(b, d1))
      Q(P, q(a1, d1), q(a1, d0), q(b1, d0), q(b1, d1))
      if (t && d0 > -1) Q(edge, q(b, d0), q(b1, d0), q(a1, d0), q(a, d0))
      if (t) Q(edge, q(a, d1), q(b, d1), q(b, d0), q(a, d0))
      if (detail) Q(edge, q(a, d0), q(a1, d0), q(a1, d1), q(a, d1))
    }
  }

  // ===== the lantern ==========================================================
  {
    const H = 3.9, Q = 2.85, W = 1.7, ZS = 73.3, inn = 3.0, qi = 2.1
    for (let k = 0; k < 4; k++) {
      const n = spin([0, -1], k), F = face([n[0] * H, n[1] * H], n), I = face([n[0] * inn, n[1] * inn], n), a = detail ? 10 : 4
      const o: Open = { c: 0, w: W, z0: 65.6, zs: ZS, r: W }
      const E = head(0, W, ZS, W, a), T = 77.2 // into the arched cornice
      const skin = (G: Face, q: number, back: boolean) => {
        const t = (x: V3, y: V3, z: V3) => (back ? tri(stone, x, z, y) : tri(stone, x, y, z))
        for (const s of [-1, 1]) {
          const p = [at(G, s * q, o.z0), at(G, s * W, o.z0), at(G, s * W, ZS), at(G, s * q, T)]
          const u = (x: V3, y: V3, z: V3) => (s < 0 ? t(x, y, z) : t(x, z, y))
          u(p[0], p[1], p[2]); u(p[0], p[2], p[3])
          const arc = s > 0 ? E : [...E].reverse()
          for (let i = 0; i < a / 2; i++) { const A = at(G, ...arc[i]), B = at(G, ...arc[i + 1]); u(p[3], A, B) }
          u(p[3], at(G, 0, ZS + W), at(G, 0, T))
        }
      }
      skin(F, Q, false); skin(I, qi, true)
      const path: XY[] = [[W, o.z0], ...E, [-W, o.z0]]
      for (let i = 0; i + 1 < path.length; i++) {
        const A = path[i], B = path[i + 1]
        quad(stone, at(F, ...A), at(F, ...B), at(F, ...B, inn - H), at(F, ...A, inn - H))
      }
      // the pier's outer and inner splays
      const m = dir(-45 + 90 * k), P1 = at(F, Q, 0), P0: V3 = [spin([H, -Q], k)[0], spin([H, -Q], k)[1], 0], I1 = at(I, qi, 0), I0 = spin([inn, -qi], k)
      const zq = (p: V3 | XY, z: number): V3 => [p[0], p[1], z]
      quad(stone, zq(P1, 65.6), zq(P0, 65.6), zq(P0, T), zq(P1, T))
      quad(stone, zq(I0, 65.6), zq(I1, 65.6), zq(I1, T), zq(I0, T))
      // pilaster and pedestal on the splay
      const rr = ((H + Q) / 2) * Math.SQRT2, G = face([m[0] * rr, m[1] * rr], m)
      if (detail) box(stone, G, -0.55, 0.55, 67.7, 76.3, 0, 0.22, 'b')
      if (detail) { box(stone, G, -0.68, 0.68, 75.2, 76.3, 0, 0.36); box(stone, G, -0.3, 0.3, 74.1, 75.2, 0.2, 0.4) }
      if (detail) box(stone, G, -1.0, 1.0, 65.5, 67.7, -0.9, 0.55, 'b')
      else { shaft(stone, G, -1.0, 1.0, 65.5, 67.7, 0.55); quad(stone, at(G, -1.0, 67.7, 0.55), at(G, 1.0, 67.7, 0.55), at(G, 1.0, 67.7), at(G, -1.0, 67.7)) }
      // balustrade between the pedestals
      const B = face([n[0] * 4.35, n[1] * 4.35], n), zb = 65.6
      if (detail) {
        box(stone, B, -2.95, 2.95, zb, zb + 0.25, -0.15, 0.15, 'b'); bar3(B, -2.95, 2.95, zb + 1.5, zb + 1.75, -0.17, 0.17)
        for (let i = 0; i < 7; i++) { const v = -2.4 + (4.8 * i) / 6; push(stone, B, rect(v - 0.11, v + 0.11, zb + 0.2, zb + 1.55), -0.1, 0.1, stone, false, [0, 2]); backs(stone, B, v - 0.11, v + 0.11, zb + 0.2, zb + 1.55, -0.1) }
        // archivolt
        ringBand(stone, F, [[W + 0.12, 67.8], ...head(0, W + 0.12, ZS, W + 0.12, 12), [-W - 0.12, 67.8]], [[W + 0.42, 67.8], ...head(0, W + 0.42, ZS, W + 0.42, 12), [-W - 0.42, 67.8]], 0, 0.12, false, true)
      } else { bar(stone, B, -2.95, 2.95, zb, zb + 1.7, 0.1); backs(stone, B, -2.95, 2.95, zb, zb + 1.7, -0.1); for (const v of [-2.95, 2.95]) { const e = v < 0 ? -0.1 : 0.1; quad(stone, at(B, v, zb, e), at(B, v, zb, -e), at(B, v, zb + 1.7, -e), at(B, v, zb + 1.7, e)) } quad(stone, at(B, -2.95, zb + 1.7, 0.1), at(B, 2.95, zb + 1.7, 0.1), at(B, 2.95, zb + 1.7, -0.1), at(B, -2.95, zb + 1.7, -0.1)) }
      // drum windows, volute brackets
      const D = face([n[0] * 5.35, n[1] * 5.35], n), dw: Open = { c: 0, w: 0.62, z0: 62.7, zs: 64.0, r: 0.4 }
      if (detail) push(stone, D, outline(dw, 6, 0.2, 0.15), -0.5, 0.06)
      push(win, D, outline(dw, detail ? 6 : 2), 0.06, 0.06 + PR)
      if (detail) bar(stone, D, -0.05, 0.05, 62.7, 64.3, 0.2)
      if (detail) for (const j of [-17, 0, 17]) { const V = radial(-45 + 90 * k + j, 5.3); box(stone, V, detail ? -0.32 : -0.9, detail ? 0.32 : 0.9, 62.4, 64.7, -0.2, 0.18, 't'); if (detail) box(stone, V, -0.34, 0.34, 63.7, 64.75, 0, 0.42) }
    }
    // ceiling and floor
    const oct = (h: number, q: number, z: number): Ring => { const r: Ring = []; for (let k = 0; k < 4; k++) for (const p of [[-q, -h], [q, -h]] as XY[]) { const s = spin(p, k); r.push([s[0], s[1], z]) } return r }
    const cap = (P: Part, r: Ring, up: boolean) => { for (let i = 1; i + 1 < r.length; i++) up ? tri(P, r[0], r[i], r[i + 1]) : tri(P, r[0], r[i + 1], r[i]) }
    cap(stone, oct(3.1, 2.2, 76.4), false)
    // cornice arched over each opening, then the hood
    const nA = detail ? 6 : 2
    const lr = (h: number, z: number, lift: number): Ring => {
      const r: Ring = [], q = (h * Q) / H
      for (let k = 0; k < 4; k++) {
        const xs = [-q, ...Array.from({ length: nA + 1 }, (_, i) => (q * 0.86) * (-1 + (2 * i) / nA)), q]
        xs.forEach((x) => { const s = spin([x, -h], k); r.push([s[0], s[1], z + lift * bow(x / q, 0.86, 0.62) * 1.5]) })
      }
      return r
    }
    const cor = detail ? [lr(3.86, 76.2, 1), lr(4.1, 76.45, 1), lr(4.15, 76.7, 1), lr(4.55, 76.95, 1), lr(4.65, 77.25, 1)] : [lr(3.86, 76.2, 1), lr(4.65, 77.2, 1)]
    loft(stone, cor)
    loft(lead, detail ? [lr(4.65, 77.25, 1), lr(4.0, 77.75, 1), lr(3.55, 78.4, 0.35), lr(3.2, 79.0, 0)] : [lr(4.65, 77.2, 1), lr(3.45, 78.4, 0)])
    const hood: XY[] = detail ? [[3.2, 79.0], [3.18, 79.7], [3.28, 80.5], [3.1, 81.4], [2.62, 82.1], [1.3, 82.8]] : [[3.45, 78.4], [3.15, 79.4], [3.05, 81.5], [1.3, 82.8]]
    sweep(lead, hood.map(([h, z]) => oct(h, (h * Q) / H, z)))
    cap(lead, oct(1.3, (1.3 * Q) / H, 82.8), true)
    const spire: XY[] = detail
      ? [[1.2, 82.75], [1.85, 82.95], [1.98, 83.25], [1.8, 83.55], [1.2, 83.9], [0.8, 84.6], [0.6, 85.5], [0.55, 86.0], [0.72, 86.05], [0.72, 86.65], [0.4, 86.8], [0.3, 87.2], [0.25, 87.4]]
      : [[1.25, 82.6], [1.98, 83.25], [0.65, 85.0], [0.25, 87.4]]
    revolve(lead, [0, 0], spire, detail ? 9 : 5)
    const orb: XY[] = Array.from({ length: detail ? 9 : 4 }, (_, i): XY => { const t = -Math.PI / 2 + (Math.PI * i) / (detail ? 8 : 3); return [Math.max(0.001, 0.6 * Math.cos(t)), 88.05 + 0.78 * Math.sin(t)] })
    revolve(gold, [0, 0], detail ? orb.slice(1) : orb, detail ? 10 : 6)
    // the cross, its arms along the church's cross axis
    const X = face([0, 0], [1, 0]), g = detail ? 0.09 : 0.13
    const post = (v0: number, v1: number, z0: number, z1: number) => { box(gold, X, v0, v1, z0, z1, -g, g); backs(gold, X, v0, v1, z0, z1, -g) }
    post(-g, g, 88.6, 90.0); post(-0.8, 0.8, 90.0, 90.0 + 2 * g); post(-g, g, 90.0 + 2 * g, 91.03)
    if (detail) {
      const C1 = circle(0, 90.09, 0.34, 0.34, 10), C2 = circle(0, 90.09, 0.46, 0.46, 10), Y = face([0, 0], [-1, 0])
      ringBand(gold, X, C1, C2, -0.06, 0.06, true, true); for (let i = 0; i < 10; i++) { const j = (i + 1) % 10; quad(gold, at(Y, ...C2[i], 0.06), at(Y, ...C2[j], 0.06), at(Y, ...C1[j], 0.06), at(Y, ...C1[i], 0.06)) }
    }
  }
  function backs(P: Part, F: Face, v0: number, v1: number, z0: number, z1: number, d: number) { quad(P, at(F, v1, z0, d), at(F, v0, z0, d), at(F, v0, z1, d), at(F, v1, z1, d)) }
  function bar3(F: Face, v0: number, v1: number, z0: number, z1: number, d0: number, d1: number, P: Part = stone) { box(P, F, v0, v1, z0, z1, d0, d1); backs(P, F, v0, v1, z0, z1, d0) }

  function lid(P: Part, F: Face, v0: number, v1: number, z: number, d: number) { quad(P, at(F, v0, z, d), at(F, v1, z, d), at(F, v1, z), at(F, v0, z)) }

  // ===== urns =================================================================
  const urn = (P: Part, c: XY, z: number, s: number, seg = detail ? 6 : 4, fine = detail) => revolve(P, c, fine
    ? [[0.42 * s, z], [0.42 * s, z + 0.35 * s], [0.2 * s, z + 0.5 * s], [0.62 * s, z + 1.1 * s], [0.68 * s, z + 1.5 * s], [0.34 * s, z + 1.8 * s], [0.5 * s, z + 2.2 * s], [0.3 * s, z + 2.7 * s], [0.001, z + 3.0 * s]]
    : [[0.35 * s, z], [0.72 * s, z + 1.3 * s], [0.001, z + 3.0 * s]], seg)

  /** A clock face: the pale stone turned up to the sky in its shading, the nearest to white among six materials. */
  const dial = (F: Face, C: XY[], d: number) => { const n: V3 = [F.n[0] * 0.5, F.n[1] * 0.5, 0.866]; for (let i = 1; i + 1 < C.length; i++) tri(stone, at(F, ...C[0], d), at(F, ...C[i], d), at(F, ...C[i + 1], d), [n, n, n]) }

  // ===== the four corner turrets ==============================================
  for (let k = 0; k < 4; k++) {
    // k: 0 SW, 1 SE, 2 NE, 3 NW
    const A0 = 225 + 90 * k, ax = dir(A0), c: XY = [ax[0] * 20.45, ax[1] * 20.45], dark = k === 3
    const lowM = dark ? old : stone
    const sq = (h: number, z: number): Ring => [0, 1, 2, 3].map((i) => { const d = dir(A0 - 45 + 90 * i); return [c[0] + d[0] * h * Math.SQRT2, c[1] + d[1] * h * Math.SQRT2, z] })
    const flare: XY[] = detail ? [[4.05, 28.2], [4.05, 29.1], [3.5, 29.5], [3.05, 30.3], [2.7, 31.4], [2.42, 32.6], [2.25, 34.0], [2.2, 39.5]] : [[4.05, 28.2], [4.0, 29.1], [2.75, 31.2], [2.2, 34.0], [2.2, 39.5]]
    sweep((_, j) => (j < (detail ? 3 : 2) ? lowM : stone), flare.map(([h, z]) => sq(h, z)))
    for (let i = 0; i < 4; i++) {
      const F = radial(A0 + 90 * i, 0); F.o = [c[0] + F.n[0] * 2.2, c[1] + F.n[1] * 2.2]
      const front = i === 0
      // belfry bay with its louvred arch and round hood
      const o: Open = { c: 0, w: 0.85, z0: 29.95, zs: 32.85, r: 0.85 }, n = detail ? 6 : 4, D = 0.85
      const bay: XY[] = [[-1.3, 28.9], [1.3, 28.9], ...head(0, 1.3, 32.85, 1.3, n)]
      if (detail && i !== 2) {
        const E = outline(o, n), M = E.length
        for (let j = 1; j < M; j++) { const j2 = (j + 1) % M; quad(stone, at(F, ...bay[j], D), at(F, ...bay[j2], D), at(F, ...E[j2], D), at(F, ...E[j], D)); quad(stone, at(F, ...E[j], D), at(F, ...E[j2], D), at(F, ...E[j2], D - 0.25), at(F, ...E[j], D - 0.25)) }
        push(stone, F, bay, -0.6, D, stone, true, bay.map((_, j) => j).filter((j) => j !== 1 && j !== bay.length - 1)) // the cheeks only: roof below, lead above
        push(old, F, E, D - 0.25, D - 0.25)
        for (let j = 1; j < 5; j++) { const z = 30.2 + j * 0.6, w = z > o.zs ? Math.sqrt(Math.max(0, 0.85 ** 2 - (z + 0.1 - o.zs) ** 2)) - 0.02 : 0.85; quad(old, at(F, -w, z, D - 0.06), at(F, w, z, D - 0.06), at(F, w, z + 0.3, D - 0.2), at(F, -w, z + 0.3, D - 0.2)) }
      } else if (detail || i !== 2) { // the bay towards the dome, half sunk in the roof, stays plain
        push(stone, F, bay, D, D); push(old, F, outline(o, n), D, D + PR)
        for (const s of [-1, 1]) { const q = [at(F, s * 1.3, 28.9, D), at(F, s * 1.3, 28.9, -0.4), at(F, s * 1.3, 32.85, -0.4), at(F, s * 1.3, 32.85, D)]; if (s > 0) quad(stone, q[0], q[1], q[2], q[3]); else quad(stone, q[1], q[0], q[3], q[2]) }
      }
      if (detail || i !== 2)  hoodTop(F, 1.3, 32.85, 0.2, n, -0.5, D, 0.14)
      if (detail) revolve(old, [F.o[0] + F.n[0] * 0.45, F.o[1] + F.n[1] * 0.45], [[0.14, 34.3], [0.22, 34.65], [0, 35.05]], 5)
      if (front) {
        if (detail) {
          box(stone, F, -1.75, 1.75, 28.6, 29.2, 0.5, 2.1, 'b'); push(stone, F, rect(-1.75, 1.75, 29.95, 30.15), 1.6, 1.95, stone, false, [1, 3]); backs(stone, F, -1.75, 1.75, 29.95, 30.15, 1.6)
          for (let j = 0; j < 5; j++) { const v = -1.35 + (2.7 * j) / 4; box(stone, F, v - 0.09, v + 0.09, 29.15, 30.0, 1.68, 1.87, 'bt'); backs(stone, F, v - 0.09, v + 0.09, 29.15, 30.0, 1.68) }
          for (const s of [-1, 1]) { box(stone, F, s * 1.95 - 0.22, s * 1.95 + 0.22, 28.6, 30.25, 1.55, 2.05, 'b'); backs(stone, F, s * 1.95 - 0.22, s * 1.95 + 0.22, 28.6, 30.25, 1.55) }
        } else { shaft(stone, { ...F, o: [F.o[0] + F.n[0] * 0.8, F.o[1] + F.n[1] * 0.8] }, -1.8, 1.8, 28.6, 30.1, 1.1); quad(stone, at(F, -1.8, 30.1, 1.9), at(F, 1.8, 30.1, 1.9), at(F, 1.8, 30.1, 0.8), at(F, -1.8, 30.1, 0.8)) }
      }
      // clock or round window
      const nc = detail ? 10 : 8, R1 = circle(0, 37.0, 0.95, 0.95, nc), clock = k === 0
      if (detail) {
        ringBand(clock ? lead : stone, F, R1, circle(0, 37.0, 1.22, 1.22, nc), 0, 0.16, true, true)
        if (clock) dial(F, R1, 0.09); else push(win, F, R1, 0.09, 0.09)
        if (clock) { for (let j = 0; j < 12; j++) { const t = j * 30 * RAD, q = (r: number, w: number): V3 => at(F, Math.sin(t) * r - Math.cos(t) * w, 37 + Math.cos(t) * r + Math.sin(t) * w, 0.152); quad(lead, q(0.68, 0.035), q(0.68, -0.035), q(0.88, -0.035), q(0.88, 0.035)) }
          for (const [t, l] of [[205, 0.45], [250, 0.7]] as XY[]) { const s = Math.sin(t * RAD), e = Math.cos(t * RAD), q = (r: number, w: number): V3 => at(F, s * r - e * w, 37 + e * r + s * w, 0.156); quad(lead, q(0, 0.05), q(0, -0.05), q(l, -0.05), q(l, 0.05)) } }
        else { bar(stone, F, -0.06, 0.06, 36.1, 37.9, 0.154); bar(stone, F, -0.92, 0.92, 36.94, 37.06, 0.154) }
        // corner pilaster strips
        for (const s of [-1, 1]) {
          const sd = 900 + k * 8 + i * 2 + (s + 1) / 2
          shaft(stone, F, s * 1.9 - 0.25, s * 1.9 + 0.25, 34.4, 39.65, 0.13)
          for (const [a, b, g, x] of courses(34.4, 39.0, sd, k === 0 ? 0.3 : 0.42)) if (g) { const w = 0.1 + 0.11 * x, c = s * 1.88 + (0.2 - w) * (g === 2 ? 1 : -1); bar(old, F, c - w, c + w, a, b, 0.17) }
        }
      } else {
        if (i === 2) { /* turned to the dome, not seen */ } else if (clock) push(lead, F, circle(0, 37.0, 1.25, 1.25, nc), 0, PR)
        if (i !== 2) { if (clock) dial(F, R1, PR * 2); else push(win, F, R1, 0.1, PR) }
      }
      // the swept gable
      const ns = detail ? 6 : 4, g = (v: number, e: number): XY => { const t = Math.abs(v) / 2.65; return [v, 39.15 + e + 1.55 * (Math.cos(Math.PI * t) + 1) / 2 + (t > 0.85 ? 0.1 : 0)] }
      const vs = Array.from({ length: ns + 1 }, (_, j) => 2.65 - (5.3 * j) / ns)
      const lo = vs.map((v) => g(v, 0)), hi = vs.map((v) => g(v, 0.38))
      if (detail) for (let j = 0; j < ns; j++) { // tympanum
        const cl = (v: number) => Math.max(-2.2, Math.min(2.2, v))
        quad(stone, at(F, cl(lo[j + 1][0]), 39.0, 0.02), at(F, cl(lo[j][0]), 39.0, 0.02), at(F, cl(lo[j][0]), lo[j][1], 0.02), at(F, cl(lo[j + 1][0]), lo[j + 1][1], 0.02))
      }
      if (detail) { const G = k > 1 ? old : stone; ringBand(G, F, lo, hi, -0.4, 0.45, false); for (const [a, b] of [[0, 1], [ns, ns - 1]]) { const t = [at(F, ...lo[a], -0.4), at(F, ...lo[b], -0.4), at(F, lo[a][0], lo[b][1], -0.4)]; a ? tri(G, t[0], t[2], t[1]) : tri(G, t[0], t[1], t[2]) } }
      else push(k > 1 ? old : stone, F, [[-2.65, 38.9], [2.65, 38.9], ...hi], 0.45, 0.45)
      if (!detail) quad(stone, at(F, -2.2, 38.9), at(F, 2.2, 38.9), at(F, 2.65, 38.9, 0.45), at(F, -2.65, 38.9, 0.45))
      for (let j = 0; j < ns; j++) quad(lead, at(F, ...hi[j + 1], 0.45), at(F, ...hi[j], 0.45), at(F, hi[j][0] * 0.4717, hi[j][1] + 0.12, -0.95), at(F, hi[j + 1][0] * 0.4717, hi[j + 1][1] + 0.12, -0.95))
      // the bulb's round openings
      const K = face([c[0] + F.n[0] * 1.35, c[1] + F.n[1] * 1.35], F.n), nb = 6
      if (detail) push(stone, K, circle(0, 44.0, 0.98, 0.98, nb), -0.8, 0.42)
      if (detail || i !== 2) push(lead, K, circle(0, 44.0, 0.66, 0.66, nb), 0.42, detail ? 0.42 + PR : 0.17)
      if (detail) for (let j = 0; j < 3; j++) { const t = j * 60 * RAD, q = (r: number, w: number): V3 => at(K, Math.sin(t) * r - Math.cos(t) * w, 44 + Math.cos(t) * r + Math.sin(t) * w, 0.42 + PR + 0.07 + j * 0.001); quad(stone, q(-0.62, 0.05), q(-0.62, -0.05), q(0.62, -0.05), q(0.62, 0.05)) }
      // urns at the corners of the gables
      if (detail) { const d = dir(A0 + 45 + 90 * i); urn(old, [c[0] + d[0] * 2.45, c[1] + d[1] * 2.45], 39.6, 0.55, 5, false) }
    }
    // neck, slab, bulb, cap, finial
    const up: XY[] = detail
      ? [[1.75, 39.4], [1.6, 40.8], [1.3, 41.8], [1.28, 42.2], [1.62, 42.3], [1.68, 42.75], [1.2, 42.85], [1.38, 43.4], [1.42, 44.1], [1.28, 44.9], [0.98, 45.6], [0.76, 46.5], [1.0, 46.65], [1.0, 46.95], [0.35, 47.8], [0.001, 47.82]]
      : [[1.75, 39.4], [1.3, 41.9], [1.65, 42.7], [1.42, 44.0], [0.8, 46.7], [0.3, 47.8], [0.001, 47.82]]
    // blackened old stone from the gables up, new pieces let in here and there
    sweep((i, j) => (detail && j < 13 && hash(k * 4 + i, j, 6) < 0.16 ? stone : old), up.map(([h, z]) => sq(h, z)))
    const fin: XY[] = detail
      ? [[0.3, 47.75], [0.3, 47.9], [0.62, 48.2], [0.66, 48.5], [0.3, 48.75], [0.24, 49.1], [0.36, 49.6], [0.22, 49.8], [0.22, 50.0], [0.5, 50.35], [0.34, 50.65], [0.001, 51.0]]
      : [[0.3, 47.7], [0.66, 48.6], [0.001, 51.0]]
    revolve(old, c, fin, detail ? 5 : 4)
  }

  // ===== the dormers in the sweep of the roof (south, west, north) ============
  for (const a of [270, 180, 90]) {
    const F = radial(a, 18.2), n = detail ? 10 : 6, o: Open = { c: 0, w: 1.2, z0: 31.35, zs: 34.1, r: 1.2 }
    // [half-width at the eaves, depth, half-width at the foot]: the cheeks spread into the roof below, the roof hardly does
    const L: [number, number, number][] = detail ? [[2.05, 0, 2.05], [2.1, -1.2, 2.15], [2.35, -2.4, 2.6], [2.75, -3.5, 3.4], [3.05, -4.5, 4.6], [3.05, -6.0, 4.6]] : [[2.05, 0, 2.05], [2.35, -2.4, 2.6], [3.05, -5.9, 4.4]]
    const z0 = 28.9, ze = 35.7, za = 36.75, zr = detail ? za + 0.25 : za, lip = detail ? 0.35 : 0
    const front: XY[] = [[-2.05, z0], [2.05, z0], [2.05, ze], [0, za], [-2.05, ze]]
    if (detail) {
      const E = outline(o, n), m = n / 2, H = E.slice(2)
      quad(stone, at(F, -2.05, z0), at(F, 2.05, z0), at(F, o.w, o.z0), at(F, -o.w, o.z0))
      quad(stone, at(F, 2.05, z0), at(F, 2.05, ze + 0.1), at(F, o.w, o.zs), at(F, o.w, o.z0))
      quad(stone, at(F, -2.05, ze + 0.1), at(F, -2.05, z0), at(F, -o.w, o.z0), at(F, -o.w, o.zs))
      for (let i = 0; i < m; i++) { tri(stone, at(F, 2.05, ze + 0.1), at(F, ...H[i + 1]), at(F, ...H[i])); tri(stone, at(F, -2.05, ze + 0.1), at(F, ...H[n - i]), at(F, ...H[n - i - 1])) }
      tri(stone, at(F, 2.05, ze + 0.1), at(F, 0, za + 0.2), at(F, ...H[m])); tri(stone, at(F, 0, za + 0.2), at(F, -2.05, ze + 0.1), at(F, ...H[m]))
      E.forEach((p, i) => { const q = E[(i + 1) % E.length]; quad(stone, at(F, ...p), at(F, ...q), at(F, ...q, -0.35), at(F, ...p, -0.35)) })
      push(win, F, E, -0.35, -0.35); bars(stone, F, o, 3, -0.25)
      box(stone, F, -1.5, 1.5, 31.05, 31.3, -0.1, 0.18)
    } else { push(stone, F, front, 0, 0); push(win, F, outline(o, n), 0, PR); bars(stone, F, o, 1, PR * 2) }
    for (const s of [-1, 1]) for (let i = 0; i + 1 < L.length; i++) {
      const [w0, d0, f0] = L[i], [w1, d1, f1] = L[i + 1]
      const q = [at(F, s * f0, z0, d0), at(F, s * f1, z0, d1), at(F, s * w1, ze, d1), at(F, s * w0, ze, d0)]
      if (s > 0) quad(stone, q[0], q[1], q[2], q[3]); else quad(stone, q[1], q[0], q[3], q[2])
      // the roof, spreading with the walls
      const E = detail ? 0.35 : 0, zl = detail ? ze - 0.1 : ze, r = [at(F, s * (w0 + E), zl, d0 + (i ? 0 : lip)), at(F, s * (w1 + E), zl, d1), at(F, 0, zr, d1), at(F, 0, zr, d0 + (i ? 0 : lip))]
      if (s > 0) quad(lead, r[0], r[1], r[2], r[3]); else quad(lead, r[1], r[0], r[3], r[2])
      const u = [at(F, s * (w0 + E), ze - 0.1, d0 + (i ? 0 : 0.35)), at(F, s * (w1 + E), ze - 0.1, d1), at(F, s * w1, ze - 0.1, d1), at(F, s * w0, ze - 0.1, d0)]
      if (detail) if (s > 0) quad(stone, u[1], u[0], u[3], u[2]); else quad(stone, u[0], u[1], u[2], u[3])
    }
    if (detail) gable(F, 2.4, ze - 0.12, za + 0.12, 0.3, -0.3, 0.42, lead)
    urn(old, [F.o[0] - F.n[0] * 0.3, F.o[1] - F.n[1] * 0.3], za + (detail ? 0.2 : -0.1), 0.62, detail ? 6 : 4, false)
    // the urn on the pediment
    const u: XY = [F.n[0] * 20.55, F.n[1] * 20.55]
    const G = face(u, F.n); if (detail) bar3(G, -0.62, 0.62, 28.4, 29.75, -0.6, 0.6)
    if (detail) quad(stone, at(G, -0.62, 29.75, 0.6), at(G, 0.62, 29.75, 0.6), at(G, 0.62, 29.75, -0.6), at(G, -0.62, 29.75, -0.6))
    urn(old, u, detail ? 29.7 : 28.9, detail ? 0.95 : 1.2)
  }

  // ===== facades ==============================================================
  type Bay = { F: Face; v0: number; v1: number; c: number; w: number; P: Part; Pb: Part; kind: 'ris' | 'bay' | 'front'; k: number }
  const bays: Bay[] = []
  for (let k = 0; k < 4; k++) {
    const mk = (run: string, c: number, w: number, kind: Bay['kind']) => {
      const { F, v0, v1 } = wall(plan, run + k, -0.35)
      const i = plan.findIndex((q) => q.run === run + k)
      bays.push({ F, v0, v1, c, w, P: st(i), Pb: baseOld(i) ? old : stone, kind, k })
    }
    mk('bayA', k === 1 ? -9.55 : -9.0, k === 1 ? 1.1 : 1.22, 'bay'); if (k !== 1) mk('ris', 0, 1.27, 'ris')
    mk('bayB', k === 1 ? 9.55 : 9.0, k === 1 ? 1.1 : 1.22, 'bay'); mk('front', 0, 1.26, 'front')
  }
  const Z = { b2: 8.95, t2: 13.75, b1: 14.5, t1: 20.25 }
  const mains = (c: number, w: number): { o: Open; rows: number }[] => [{ o: { c, w, z0: Z.b2, zs: Z.t2, r: 0 }, rows: 3 }, { o: { c, w, z0: Z.b1, zs: Z.t1 - w, r: w }, rows: 4 }]
  const plinth = (P: Part, F: Face, v0: number, v1: number, z0: number, z1: number, d: number) => { shaft(P, F, v0, v1, z0, z1, d); quad(P, at(F, v0, z1, d), at(F, v1, z1, d), at(F, v1, z1), at(F, v0, z1)) }
  /** Rows of a U-shaped moulding round a shaft: half-width, height, projection; undersides included. */
  const mould = (P: Mat, F: Face, v: number, rows: [w: number, z: number, d: number][], back: number) =>
    loft(P, rows.map(([w, z, d]): Ring => [at(F, v - w, z, back), at(F, v - w, z, d), at(F, v + w, z, d), at(F, v + w, z, back)]), false)
  const pilaster = (P: Part, F: Face, v: number, w: number, cp: Part, D: number, fl: number, seed: number, p: number, back = 0) => {
    const Q = P === old ? stone : old
    if (detail) {
      quoin(P, Q, F, v - w, v + w, 9.1, 20.42, D, seed, p)
      plinth(P, F, v - w - 0.13, v + w + 0.13, 6.95, 8.72, D + 0.3); plinth(P, F, v - w - 0.08, v + w + 0.08, 8.7, 9.1, D + 0.15)
      // capital: two flaring tiers of leaves, abacus; volutes under its corners
      const leaf = hash(seed, 77) < p * 2 ? Q : cp
      mould((_, j) => (j === 0 ? leaf : cp), F, v, [[w, 20.4, D + 0.03], [w + fl * 0.55, 21.12, D + 0.27], [w + 0.02, 21.16, D + 0.08], [w + fl * 0.8, 21.7, D + 0.42], [w + fl, 21.75, D + 0.56], [w + fl, 22.02, D + 0.56], [w, 22.06, D * 0.3]], back)
      for (const s of [-1, 1]) cushion(cp, F, [v + s * w * 0.72, 21.42], circle(v + s * w * 0.72, 21.42, 0.29, 0.3, 7), D + 0.21, 0.28)
    } else {
      shaft(P, F, v - w, v + w, 6.95, 20.6, D)
      mould(cp, F, v, [[w, 20.5, D], [w + fl, 21.9, D + 0.48], [w + fl, 21.9, 0]], back)
    }
  }
  /** Coarse model: the two windows of a bay as one tall field, parted by a stone band. */
  const tall = (F: Face, c: number, w: number, sur: number) => {
    const o: Open = { c, w, z0: Z.b2, zs: Z.t1 - w, r: w }, d = sur + PR
    if (sur) push(stone, F, outline(o, 4, 0.4, 0.2), sur, sur)
    push(win, F, outline(o, 4), d, d)
    bar(stone, F, c - w, c + w, Z.t2, Z.b1, d + PR)
    for (const s of [-1, 1]) bar(stone, F, c + (s * w) / 3 - 0.08, c + (s * w) / 3 + 0.08, Z.b2, o.zs, d + PR)
    if (!sur) bar(stone, F, c - 0.08, c + 0.08, o.zs, Z.t1, d + PR)
    bar(stone, F, c - w, c + w, 16.82, 16.98, d + PR)
  }
  for (const b of bays) {
    const { F, v0, v1, c, w, P, Pb, kind, k } = b
    const ms = mains(c, w)
    if (detail) {
      panel(P, F, v0, v1, 8.7, 22.15, ms, 0.5)
      // arched field round the windows
      const q = Math.min(2.2, v1 - c - 0.08, c - v0 - 0.08), qi = q - 0.4
      const Qo = P === old ? stone : old, age = P === old ? 0.16 : AGE[k], sd = 300 + bays.indexOf(b) * 7
      ringBand(P, F, [[c + qi, 8.75], ...head(c, qi, 18.95, qi, 6), [c - qi, 8.75]], [[c + q, 8.75], ...head(c, q, 18.95, q, 6), [c - q, 8.75]], 0, 0.28, false)
      // odd stones between the window and the field, and between the field and the pilasters
      strew(Qo, F, c + w + 0.06, c + qi - 0.04, 8.95, 18.9, 0, sd, age * 1.3); strew(Qo, F, c - qi + 0.04, c - w - 0.06, 8.95, 18.9, 0, sd + 1, age * 1.3)
      if (kind !== 'bay') { const e = kind === 'front' ? 2.7 : 2.82; strew(Qo, F, q + 0.04, e, 9.2, 20.2, 0, sd + 2, age * 1.3); strew(Qo, F, -e, -q - 0.04, 9.2, 20.2, 0, sd + 3, age * 1.3) }
      if (k === 1 || k === 2) for (const [t, u] of [[14, 30], [52, 66], [100, 122], [150, 164]]) { // old voussoirs, north side
        const a = (t + 20 * hash(sd, t)) * RAD, e = a + (u - t) * RAD, g = (r0: number, h: number): V3 => at(F, c + r0 * Math.cos(h), 18.95 + r0 * Math.sin(h), 0.35), r0 = qi + 0.06, r1 = q - 0.06
        quad(Qo, g(r1, a), g(r1, e), g(r0, e), g(r0, a))
      }
      push(P, F, [[c - 0.24, 20.6], [c + 0.24, 20.6], [c + 0.36, 21.6], [c - 0.36, 21.6]], 0, 0.48)
    } else tall(F, c, w, 0)
    // attic windows
    const T: Face = { ...F, o: [F.o[0] + F.n[0] * 0.05, F.o[1] + F.n[1] * 0.05] }, nr = detail ? 12 : 8
    if (kind === 'bay') {
      const q: XY[] = rect(c - 1.05, c + 1.05, 23.35, 24.65)
      if (detail) { ringBand(P, T, q, rect(c - 1.25, c + 1.25, 23.17, 24.83), 0, 0.18, true, true); push(win, T, q, 0, PR); for (const v of [-0.35, 0.35]) bar(stone, T, c + v - 0.06, c + v + 0.06, 23.35, 24.65, 0.16); bar(stone, T, c - 1.05, c + 1.05, 23.94, 24.06, 0.16) } else push(win, T, q, 0, PR)
    } else {
      const f = kind === 'front', zc = f ? 24.55 : 25.05, rv = f ? 1.18 : 1.2, rz = f ? 1.18 : 1.72, I = circle(c, zc, rv, rz, nr)
      if (detail) ringBand(f && k === 2 ? old : stone, T, I, circle(c, zc, rv + 0.4, rz + 0.4, nr), 0, 0.3); else if (f && k === 2) push(stone, T, circle(c, zc, rv + 0.3, rz + 0.3, nr), 0.062, 0.062)
      push(win, T, I, 0, f && k === 2 && !detail ? 0.125 : PR)
      const bx = (x0: number, x1: number, z0: number, z1: number) => bar(stone, T, x0, x1, z0, z1, f && k === 2 && !detail ? 0.19 : PR * 2)
      const q = rv / 3, h = rz * 0.92
      for (const s of [-1, 1]) { bx(c + s * q - 0.06, c + s * q + 0.06, zc - h, zc + h) }
      for (const z of detail ? [-0.4, 0.1, 0.55] : [0]) { const y = zc + z * rz, e = rv * Math.sqrt(1 - z * z) - 0.03; bx(c - e, c + e, y - 0.06, y + 0.06) }
      if (!f) { // the broken horizontal cornice of the pediment, the keystone over the oval
        const D = wall(plan, 'ris' + k, 0)
        for (const s of [-1, 1]) { const a = s < 0 ? D.v0 : 2.0, e = s < 0 ? -2.0 : D.v1; if (detail) box(P, D.F, a, e, 24.95, 25.3, -0.4, 0.35); if (detail) box(P, D.F, a - (s < 0 ? 0.3 : 0), e + (s > 0 ? 0.3 : 0), 25.3, 25.75, -0.4, 1.05, 't'); else push(P, D.F, [[s < 0 ? a - 0.3 : a, 25.0], [s < 0 ? e : e + 0.3, 25.0], [s < 0 ? e : e + 0.3, 25.7], [s < 0 ? a - 0.3 : a, 25.7]], -0.3, 0.95); if (detail) quad(lead, at(D.F, a - (s < 0 ? 0.3 : 0), 25.75, 1.05), at(D.F, e + (s > 0 ? 0.3 : 0), 25.75, 1.05), at(D.F, e + (s > 0 ? 0.3 : 0), 25.8, -0.32), at(D.F, a - (s < 0 ? 0.3 : 0), 25.8, -0.32)) }
        if (detail) push(old, T, [[-0.35, 26.85], [0.35, 26.85], [0.55, 27.75], [-0.55, 27.75]], 0, 0.75)
      }
    }
    // giant pilasters
    {
      const age = P === old ? 0.16 : AGE[k], top = (v: number) => (kind === 'ris' ? 3.2 * (1 - Math.abs(v) / RIS) : bow(v, 3.5, 1.5)), vs = kind === 'ris' ? [3.62, 5.6] : kind === 'front' ? [3.42] : [], pw = kind === 'ris' ? 0.74 : 0.66
      for (const s of [-1, 1]) {
        const cp = kind === 'ris' && k === 3 && s < 0 ? old : P
        vs.forEach((v, j) => {
          const sd = 500 + bays.indexOf(b) * 11 + j * 2 + (s + 1) / 2
          pilaster(P, F, s * v, pw, cp, 0.5, kind === 'ris' ? 0.19 : 0.36, sd, age, kind === 'front' ? -0.25 : 0)
          if (detail) { // the attic pier above it
            const a = s * v - pw * 0.9, e = s * v + pw * 0.9
            quoin(P, P === old ? stone : old, F, a, e, 23.1, 24.4, 0.3, sd + 60, age * 1.5)
            shaft(P, F, a, e, 24.4, 25.05 + Math.min(top(a), top(e)), 0.3); tri(P, at(F, a, 25.05 + Math.min(top(a), top(e)), 0.3), at(F, e, 25.05 + Math.min(top(a), top(e)), 0.3), at(F, top(a) > top(e) ? a : e, 25.05 + Math.max(top(a), top(e)), 0.3))
          }
        })
        if (detail && vs.length) { // the entablature breaks forward over the pilasters
          const x0 = vs[0] - pw - 0.12, x1 = Math.min(vs[vs.length - 1] + pw + 0.12, kind === 'ris' ? v1 : 9), a = s < 0 ? -x1 : x0, e = s < 0 ? -x0 : x1
          box(P, F, a, e, 22.0, 22.75, kind === 'front' ? -0.2 : 0, 0.62, 't'); box(P, F, a - 0.08, e + 0.08, 22.72, 23.14, kind === 'front' ? -0.2 : 0, 1.0)
        }
      }
    }
    // ground storey
    const g = wall(plan, (kind === 'ris' ? 'ris' : kind === 'front' ? 'front' : v0 < 0 && c < 0 ? 'bayA' : 'bayB') + k, 0), G = g.F
    const door = kind !== 'bay'
    const oo: Open = door ? { c: 0, w: kind === 'ris' ? 1.15 : 1.0, z0: 0.97, zs: 4.75, r: 0.55 } : { c, w: Math.min(1.15, w), z0: 1.75, zs: 4.9, r: 0.5 }
    if (detail) {
      if (door) {
        const dep = kind === 'ris' ? 0.7 : 0.45
        panel(Pb, G, g.v0, g.v1, 0.97, 6.45, [{ o: oo, rows: 0, sur: stone, lip: 0.2 }], dep)
        // leaves, transom, fanlight bars
        const DF: Face = { ...G, o: [G.o[0] - G.n[0] * dep, G.o[1] - G.n[1] * dep] }
        for (const s of [-1, 1]) { const x0 = s < 0 ? -oo.w : 0.02, x1 = s < 0 ? -0.02 : oo.w; box(oak, DF, x0, x1, 0.97, 3.75, 0, 0.1); bar(oak, DF, x0 + 0.18, x1 - 0.18, 1.25, 2.1, 0.19); bar(oak, DF, x0 + 0.18, x1 - 0.18, 2.35, 3.5, 0.19) }
        box(stone, DF, -oo.w, oo.w, 3.75, 4.1, 0, 0.22); for (const x of [-0.33, 0.33]) box(stone, DF, oo.w * x * 1.0 - 0.05, oo.w * x + 0.05, 4.1, 5.1, 0, 0.12, 'b')
      } else {
        panel(Pb, G, g.v0, g.v1, 0.97, 6.45, [{ o: oo, rows: 3, sur: stone, lip: 0.2 }], 0.4)
      }
      ringBand(stone, G, outline(oo, 8).slice(1).concat([[oo.c - oo.w, oo.z0]]).slice(0, 10).concat([[oo.c - oo.w, oo.z0]]).slice(0, 11).filter((_, i) => i < 11), outline(oo, 8, 0.32).slice(1).slice(0, 10).concat([[oo.c - oo.w - 0.32, oo.z0]]).slice(0, 11), 0, 0.2, false)
      push(stone, G, [[oo.c - 0.24, oo.zs + oo.r - 0.02], [oo.c + 0.24, oo.zs + oo.r - 0.02], [oo.c + 0.36, 6.35], [oo.c - 0.36, 6.35]], 0, 0.4)
    } else {
      if (door) { push(oak, G, rect(-oo.w, oo.w, 0.9, 3.8), 0, PR); push(win, G, [[-oo.w, 4.05], [oo.w, 4.05], ...head(0, oo.w, oo.zs, oo.r, 4)], 0, PR) } else { push(win, G, outline(oo, 4), 0, PR) }
    }
    if (detail) {
      const Qo = Pb === old ? stone : old, age = Pb === old ? 0.4 : kind === 'ris' && k === 3 ? 0.6 : AGE[k] * 1.2, sd = 700 + bays.indexOf(b) * 5, e0 = kind === 'ris' ? 2.55 : oo.w + 0.4
      const e1 = kind === 'front' ? 0.4 : 0.12
      strew(Qo, G, oo.c + e0, g.v1 - e1, 1.05, 6.2, 0, sd, age); strew(Qo, G, g.v0 + e1, oo.c - e0, 1.05, 6.2, 0, sd + 1, age)
    }
    if (kind === 'ris') { // the portal's tall jambs carry the raised cornice
      for (const s of [-1, 1]) { shaft(k === 3 || k === 2 ? old : stone, G, s * 2.05 - 0.42, s * 2.05 + 0.42, -LIFT, 6.9, k === 3 ? 0.62 : 0.34); if (k === 3) lid(old, G, s * 2.05 - 0.42, s * 2.05 + 0.42, 6.9, 0.62) }
      if (detail) push(Pb, G, head(0, 2.6, 6.38, 0.85, 8), 0.02, 0.02)
      if (detail && k === 3) urn(old, [G.o[0] + G.n[0] * -0.35, G.o[1] + G.n[1] * -0.35], 7.75, 0.75)
    }
    if (door) { // steps between two blocks with stone balls
      const st0 = kind === 'ris' ? 1.62 : 1.5
      const ns = detail ? 3 : 1
      for (let i = 0; i < ns; i++) { const h = 0.97 - (i * 0.97) / ns, d = detail ? 0.5 + (i * 1.4) / (ns - 1) : 1.5; shaft(stone, face([G.o[0] + G.n[0] * 0.05, G.o[1] + G.n[1] * 0.05], G.n), -st0, st0, -LIFT, h, d - 0.05); quad(stone, at(G, -st0, h, d), at(G, st0, h, d), at(G, st0, h, 0.05), at(G, -st0, h, 0.05)) }
      if (detail) for (const s of [-1, 1]) { const x = s * (st0 + 0.42); push(stone, G, rect(x - 0.4, x + 0.4, -LIFT, 0.8), k === 3 && kind === 'ris' ? 0.65 : 0.36, 2.0); if (detail) { const q = at(G, x, 0, 1.5); revolve(stone, [q[0], q[1]], [[0.18, 0.75], [0.42, 1.18], [0.001, 1.65]], 6) } }
    }
  }

  // ===== the choir ============================================================
  {
    const O: XY = [20.9, 0], R = 8.0, ang = detail ? [90, 81, 72, 42, 34, 25.5, 17] : [90, 60, 20]
    const A = [...ang.map((a) => -a), ...[...ang].reverse()]
    const cv: PV[] = [{ p: [15.5, -8], top: 0, base: 0, run: 'c' }, ...A.map((a, i): PV => { const d = dir(a); const nx = A[i + 1]; return { p: [O[0] + d[0] * R, O[1] + d[1] * R], top: 0, base: 0, arc: { c: O, d, r: R }, run: a === -ang[ang.length - 1] ? 'cE' : a === (detail ? -72 : -60) ? 'cS' : a === (detail ? 42 : 20) ? 'cN' : nx === undefined ? 'b' : 'c' } }), { p: [15.5, 8], top: 0, base: 0, run: 'back' }]
    const cut = (r: string) => detail && r.length === 2
    const drop = (P: Mat) => (i: number, j: number) => (cv[i].run === 'back' ? null : typeof P === 'function' ? P(i, j) : P)
    if (detail) shell(cv, [[-LIFT, 0.14], [0.85, 0.14], [0.97, 0]], drop(old))
    shell(cv, [[detail ? 0.97 : -LIFT, 0], [6.45, 0]], drop(() => (detail ? null : old)))
    if (detail) mixed(cv, 0, 0.97, 6.45, (i) => (cut(cv[i].run) || cv[i].run === 'back' ? null : i % 3 === 1 ? [stone, old, 0.45] : [old, stone, 0.38]), 1100)
    if (detail) mixed(cv, -0.35, 8.7, 22.15, (i) => (cut(cv[i].run) || cv[i].run === 'back' ? null : [old, stone, 0.11]), 1200)
    shell(cv, detail ? [[6.35, -0.1], [6.4, 0.12], [6.72, 0.45], [7.0, 0.55], [7.68, -0.55]] : [[6.35, -0.1], [6.95, 0.55], [7.68, -0.55]], drop((_, j) => (j === (detail ? 3 : 1) ? lead : old)))
    if (detail) shell(cv, [[7.2, -0.12], [8.55, -0.12], [8.7, -0.35]], drop(old))
    shell(cv, [[detail ? 8.7 : 7.2, -0.35], [22.15, -0.35]], drop(() => (detail ? null : old)))
    const top: Lev[] = detail
      ? [[22.05, -0.4], [22.1, -0.08], [22.55, -0.08], [22.65, 0.15], [23.0, 0.3], [23.12, -0.3], [24.9, -0.3], [25.0, -0.02], [25.3, 0.12], [25.38, 0.85], [25.65, 0.95], [25.88, 1.12], [26.15, -0.35], [27.0, -0.4], [27.05, -0.2], [27.3, -0.2], [27.35, -0.75], [27.75, -0.8], [28.35, -3]]
      : [[22.0, -0.4], [22.95, 0.28], [23.12, -0.3], [24.95, -0.3], [25.75, 1.1], [26.15, -0.3], [27.4, -0.3], [28.35, -3]]
    const TR2 = shell(cv, top, drop(old))
    void TR2
    // concave stone roof to a point, carrying an urn
    const cone: XY[] = detail ? [[6.9, 27.7], [6.0, 28.35], [5.0, 29.4], [4.0, 30.8], [3.1, 32.6], [2.3, 34.8], [1.5, 37.0], [0.75, 39.0], [0.7, 39.4], [0.001, 39.45]] : [[6.9, 27.7], [4.6, 29.9], [2.8, 33.4], [0.7, 39.2], [0.001, 39.45]]
    revolve(stone, O, cone, detail ? 16 : 8)
    // the ridge back to the dome
    const x0 = 12.6, x1 = 20.9, zr = 39.0, ze = 35.0, w = 3.1
    const E = face([0, 0], [1, 0])
    const sec: XY[] = [[w, 28.5], [w, ze], [w + 0.3, ze - 0.1], [w * 0.45, 37.1], [0, zr]]
    for (const s of [-1, 1]) for (let i = 0; i + 1 < sec.length; i++) {
      const xe = (z: number) => (z < 36 ? 19.4 : x1), a = sec[i], b = sec[i + 1]
      const q: V3[] = [[xe(a[1]), s * a[0], a[1]], [x0, s * a[0], a[1]], [x0, s * b[0], b[1]], [xe(b[1]), s * b[0], b[1]]]
      if (s > 0) quad(stone, q[0], q[1], q[2], q[3]); else quad(stone, q[1], q[0], q[3], q[2])
    }
    push(stone, E, [[-w, 28.5], [w, 28.5], [w, ze], [-w, ze]], 19.4, 19.4)
    quad(stone, [19.4, -w - 0.3, ze - 0.1], [19.4, w + 0.3, ze - 0.1], [x1, w * 0.45, 37.1], [x1, -w * 0.45, 37.1])
    tri(stone, [x1, -w * 0.45, 37.1], [x1, w * 0.45, 37.1], [x1, 0, zr])
    for (const s of [-1, 1]) { const F = face([17.0, s * w], [0, s]); push(win, F, rect(-1.0, 1.0, 31.8, 33.9), 0, PR); if (detail) { ringBand(stone, F, rect(-1.0, 1.0, 31.8, 33.9), rect(-1.2, 1.2, 31.6, 34.1), 0, 0.16, true, true); box(stone, F, -0.06, 0.06, 31.8, 33.9, PR, 0.15) } }
    urn(old, O, 39.35, 0.75)
    // the round-headed dormer on the axis
    {
      const F = face([28.05, 0], [1, 0]), n = detail ? 8 : 3, o: Open = { c: 0, w: 0.9, z0: detail ? 27.45 : 27.8, zs: 29.35, r: 0.9 }
      const D: XY[] = [[-1.4, 26.4], [1.4, 26.4], ...head(0, 1.4, 29.35, 1.4, n)]
      if (detail) push(stone, F, D, -4.6, 0, stone, false, D.map((_, j) => j).filter((j) => j > 1 && j < D.length - 1))
      else { push(stone, F, D, 0, 0); for (const y of [-1.4, 1.4]) { const q: V3[] = [[28.05, y, 26.4], [23.45, y, 26.4], [23.45, y, 29.35], [28.05, y, 29.35]]; if (y > 0) quad(stone, q[0], q[1], q[2], q[3]); else quad(stone, q[1], q[0], q[3], q[2]) } }
      push(win, F, outline(o, n), 0, PR)
      if (detail) { ringBand(stone, F, outline(o, n), outline(o, n, 0.18, 0.18), 0, 0.2, true, true); bars(stone, F, o, 2, 0.16) }
      hoodTop(F, 1.4, 29.35, 0.2, n, -4.6, 0, 0.2)
      if (detail) revolve(old, [27.7, 0], [[0.14, 30.9], [0.26, 31.2], [0.2, 31.5], [0, 31.7]], 6)
    }
    for (const run of ['cE', 'cS', 'cN']) {
      const m = wall(cv, run, -0.35), F = m.F, c = (m.v0 + m.v1) / 2, w2 = run === 'cE' ? 1.25 : 1.05, ms = mains(c, w2), g = wall(cv, run, 0), cg = (g.v0 + g.v1) / 2
      const bo: Open = { c: cg, w: w2, z0: 1.75, zs: 4.9, r: 0.5 }
      if (detail) {
        // the choir's window fields are of new stone in the old wall
        panel(old, F, m.v0, m.v1, 8.7, 22.15, ms.map((x) => ({ ...x, sur: stone, lip: 0.12 })), 0.42)
        const e = run === 'cE' ? 0.62 : 0.4
        ringBand(stone, F, [[c + w2, Z.b2], ...head(c, w2, Z.t1 - w2, w2, 8), [c - w2, Z.b2]], [[c + w2 + e, Z.b2], ...head(c, w2 + e, Z.t1 - w2, w2 + e, 8), [c - w2 - e, Z.b2]], 0, 0.12, false)
        push(stone, F, rect(c - w2, c + w2, Z.t2, Z.b1), 0, 0.12, stone, false, [1, 3])
        const sd = 1300 + run.charCodeAt(1), gw = w2 + 0.4
        strew(stone, F, m.v0 + 0.08, c - w2 - e - 0.04, 9.0, 20.4, 0, sd, 0.13); strew(stone, F, c + w2 + e + 0.04, m.v1 - 0.08, 9.0, 20.4, 0, sd + 40, 0.13)
        strew(stone, g.F, g.v0 + 0.08, cg - gw, 1.05, 6.2, 0, sd + 80, 0.4); strew(stone, g.F, cg + gw, g.v1 - 0.08, 1.05, 6.2, 0, sd + 120, 0.4)
        ringBand(stone, g.F, [[cg + w2, 1.75], ...head(cg, w2, 4.9, 0.5, 8), [cg - w2, 1.75]], [[cg + w2 + 0.32, 1.75], ...head(cg, w2 + 0.32, 4.9, 0.82, 8), [cg - w2 - 0.32, 1.75]], 0, 0.14, false)
        panel(old, g.F, g.v0, g.v1, 0.97, 6.45, [{ o: bo, rows: 3, sur: stone, lip: 0.14 }], 0.4)
      } else {
        tall(F, c, w2, 0.06)
        push(win, g.F, outline(bo, 4), 0, PR)
      }
      // blind attic panel
      const T: Face = { ...F, o: [F.o[0] + F.n[0] * 0.05, F.o[1] + F.n[1] * 0.05] }
      if (detail) ringBand(old, T, rect(c - 1.1, c + 1.1, 23.5, 24.6), rect(c - 1.3, c + 1.3, 23.3, 24.8), 0, 0.14, true, true)
    }
    for (const a of detail ? [-34 + 4.6, -34 - 4.6, 34 - 4.6, 34 + 4.6, -78, 78] : [-60, -20, 20, 60]) { const d = dir(a); pilaster(old, face([O[0] + d[0] * 7.62, O[1] + d[1] * 7.62], d), 0, 0.52, old, 0.45, 0.16, 1400 + a, 0.12, -0.35) }
  }

  // ===== single stones of the coarse model, and the belt of the dome ===========
  if (detail) {
    for (let i = 0; i < 24; i++) { const a = i * 15 + [0, 4, -3, 2][i % 4], w = 0.3 + 0.35 * hash(i, 1); box(old, radial(a, 13.52), -w, w, 40.7, 40.96, 0, 0.07) }
  } else {
    const put = (Q: Part, F: Face, d: number, l: number[][]) => { for (const [v, z, w, h] of l) bar(Q, F, v - w / 2, v + w / 2, z - h / 2, z + h / 2, d + 0.09) }
    const by = (kind: Bay['kind'], k: number) => bays.filter((b) => b.kind === kind && b.k === k)[0].F
    put(old, by('front', 3), 0.5, [[-3.42, 17.4, 1.2, 0.9], [3.6, 14.9, 0.8, 0.7], [-3.6, 11.2, 0.8, 1.2]])
    put(old, by('ris', 0), 0.5, [[-5.6, 18.6, 1.3, 0.8], [-3.45, 12.2, 0.9, 1.0], [5.8, 15.0, 0.9, 1.3]])
    put(old, by('ris', 3), 0.5, [[5.6, 17.2, 1.3, 1.3], [-5.45, 10.4, 1.0, 1.4], [3.8, 13.0, 0.8, 0.7]])
    put(old, by('front', 0), 0.5, [[-3.42, 18.8, 1.1, 0.8], [-3.25, 14.2, 0.8, 1.3], [3.42, 16.6, 1.1, 1.3], [3.6, 11.0, 0.8, 0.8]])
    put(old, by('front', 1), 0.5, [[-3.42, 17.4, 1.1, 1.4], [-3.6, 12.2, 0.8, 0.9], [3.42, 18.2, 1.1, 0.9], [3.25, 12.6, 0.8, 1.4]])
    put(old, by('ris', 2), 0.5, [[-5.6, 18.8, 1.3, 0.8], [-3.45, 14.0, 0.9, 1.5], [5.6, 15.6, 1.3, 1.0], [3.8, 11.4, 0.9, 1.3]])
    put(stone, by('front', 2), 0.5, [[-3.42, 15.2, 1.1, 0.7], [3.6, 18.0, 0.8, 0.9], [3.42, 11.4, 1.1, 0.6]])
    // new stones in the old wall of the choir
    for (const s of [-1, 1]) { const a = 75 * RAD, n: XY = [Math.cos(a), s * Math.sin(a)], G = face([20.9 + n[0] * 7.73, n[1] * 7.73], n); put(stone, G, 0, [[-0.5, 4.4, 1.6, 1.3], [0.7, 2.2, 1.3, 0.8]]); put(stone, G, -0.35, [[0.3, 16.6, 0.9, 0.7]]) }
    put(stone, face([28.42, 0], [1, 0]), 0, [[-1.95, 4.6, 0.9, 1.1]])
  }

  // ===== night ================================================================
  // Floodlit (photos of 2014, 2022 and an aerial of 2024): the dome's foot and the lantern brightest,
  // the dome fading upwards, the walls warm from lamps at their foot, the turrets dim, the hood dark.
  const f = (z: number, x: number, y: number, n: V3) => {
    const r = Math.hypot(x, y)
    if (z > 65) return n[2] > 0.7 ? 0.5 : 0.95
    if (r < 14.6 && z > 33) return Math.max(0.55, 1 - Math.max(0, z - 46) * 0.03)
    if (z > 28.9) return r < 15.5 ? 0.6 : 0.33
    return Math.max(0.4, 0.85 - z * 0.05)
  }
  const flood = (k: number) => (p: V3, n: V3) => k * f(p[2], p[0], p[1], n)
  const M = (s: { name: string; color: number; roughness?: number }, fl?: number) => ({ ...s, ...(fl ? { floodlight: flood(fl) } : {}) })
  const parts = [
    { part: stone, material: M(finish('sandstone', 0xdccba9), 1) },
    { part: old, material: M(finish('sandstone-old', 0x6f665a), 0.8) },
    { part: lead, material: M(finish('lead-roof', 0x67666a)) },
    { part: win, material: PALETTE.window },
    { part: gold, material: M(finish('gold', 0xd9ae4a, 0.4), 0.9) },
    { part: oak, material: M(finish('oak', 0x9a6a42), 0.6) },
  ]
  return writeGlb('dresden-frauenkirche', parts)
}

if (import.meta.main) {
  mkdirSync('models', { recursive: true })
  writeFileSync('models/dresden-frauenkirche.glb', build(false))
  writeFileSync('models/dresden-frauenkirche.detail.glb', build(true))
}
