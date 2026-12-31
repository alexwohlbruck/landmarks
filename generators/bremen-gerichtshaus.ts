/**
 * Gerichtshaus (Landgericht), Domsheide 16, Bremen: the court house of
 * 1891-1895 by Ludwig Klingenberg and Hugo Weber (German Wikipedia,
 * "Landgericht Bremen"), with its cell house in the yard.
 *
 * Frame: x right, y forward, z up, metres, turned by the placement's bearing
 * of 121.8 degrees. The front on the Domsheide lies on -y, the
 * Ostertorstrasse runs along +y at x 34.4, the Violenstrasse and the lane on
 * -x, the Buchtstrasse end on +y. z 0 is the lowest map terrain under the
 * plan (about 9.9 m); the streets lie 0 to 1.6 m above it.
 *
 * Sources
 *  - OSM relation/2193685 and building passages way/215504366, 215504353,
 *    215504356. (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0.
 *  - Photos on Wikimedia Commons. Front: LandgerichtBremen.jpg (Juergen
 *    Howaldt, CC BY-SA 2.0 de, 14 Oct 2006, storey heights scaled from it),
 *    Landgericht Bremen (Bremen Courthouse).jpg (CarlDurose, CC BY-SA 4.0,
 *    2018), Altes Gerichtsgebaeude and Domsheide mit Landgericht (2024)
 *    (JoachimKohler-HB, CC BY-SA 4.0), 5759518800 (yeowatzup, CC BY 2.0,
 *    2011), Landgericht Bremen.jpg and Portal.jpg (public domain, 2009 and
 *    2001), 7282273280 and 7282273878 (larsjuh, CC BY 2.0, 2012).
 *    Violenstrasse, north entrance and cells: Bremen Landgericht 01-04.jpg
 *    (Ad Meskens, CC BY-SA 4.0, 26 July 2024). Ostertorstrasse: 0297.JPG
 *    (Bin im Garten, CC BY-SA 3.0, 17 July 2009). Bridge to the Amtsgericht:
 *    0294-0296 (same, 2009). Plan of 1896: Landgericht Bremen Riss.jpg
 *    (public domain), for the parts only, not for the present state.
 *
 * Measured: plan (OSM and LoD2), eaves and ridges (LoD2). From photos: the
 * front, the round towers, the Violenstrasse bays, the north entrance, the
 * oriel over the double portal. Estimated: heights of the raised yard
 * bridges (seen only in the aerial), slate and turret details above eaves.
 * Invented, for want of photos: window rhythm of the courts, the cell walls
 * towards the yard and the corner block on the Buchtstrasse.
 * Doubts: OSM shows a low annex in the yard (x 5.7-16, y 46-58) that neither
 * the LoD2 nor the aerial has; it is left out. The triangular cell yard is
 * open, though OSM fills it.
 *
 * Not drawn: the Amtsgericht across the Ostertorstrasse with its glass bridge
 * (way/219167608) and the stone bridge way/250251698 over the Buchtstrasse.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, makeKit, poly, rect, save, triangulate, type Face, type Open, type XY } from './bremen-baumwollboerse'

const TAU = Math.PI * 2
function build(detail: boolean) {
  const yellow = new Part(), red = new Part(), stone = new Part(), slate = new Part(), win = new Part(), green = new Part()
  const { flat, fbox, plate, lathe, limb, shape, surround, ringFlat, wall: fineWall } = makeKit(detail, stone, win, slate, detail ? 3 : 2)
  const { wall: rawWall } = makeKit(detail, stone, win, slate, 2) // coarser arches away from the main front

  // ===== small tools ============================================================
  /** Low model: no frames, plain heads on the small windows. */
  const wall = (part: Part, F: Face, out: XY[], opens: Open[], rev: Part = stone, fine = false) => {
    const sMax = Math.max(...out.map((p: XY) => p[0])), bad = opens.filter((o: Open) => o.s - o.w / 2 < 0.02 || o.s + o.w / 2 > sMax - 0.02)
    if (bad.length) throw new Error(`opening off its wall: ${JSON.stringify(bad[0])} on ${sMax} at ${F.a}`)
    if (!detail) { rawWall(part, F, out, opens.map((o: Open) => (o.glass === 'none' ? o : { ...o, fr: 0, head: o.w > 1.74 && o.head ? 'round' as const : 'flat' as const, h1: o.w > 1.74 || !o.head || o.head === 'flat' ? o.h1 : o.h1 - 0.12 })), rev); return }
    const deep: Open[] = []
    for (const o of opens) {
      if (o.low && o.w < 1.1) { flat(win, F, rect(o.s - o.w / 2, o.s + o.w / 2, o.h0, o.h1), 0.06); continue } // the small cell windows in the yard: panels
      if (o.low) flat(stone, F, [[o.s - o.w / 2 - 0.12, o.h1], [o.s + o.w / 2 + 0.12, o.h1], [o.s + o.w / 4, o.h1 + 0.34], [o.s - o.w / 4, o.h1 + 0.34]], 0.06)
      if (!fine && o.head === 'round' && o.fr && o.glass !== 'none') { // a stone hood over the arch only
        const A = shape(o, 0, 2), B = shape(o, o.fr, 2); for (let i = 2; i < A.length - 1; i++) poly(stone, [A[i], A[i + 1], B[i + 1], B[i]].map(([x, y]: XY) => F.P(x, y, 0.06)), F.N)
        deep.push({ ...o, fr: 0 })
      } else deep.push(o)
    }
    ;(fine ? fineWall : rawWall)(part, F, out, deep, rev)
  }
  /** A ring grown outwards by g with true mitres; rings run anticlockwise. */
  function grow(ring: XY[], g: number): XY[] {
    const n = ring.length
    return ring.map((p: XY, i: number): XY => {
      const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n]
      const e = (u: XY, v: XY): XY => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [(v[1] - u[1]) / l, -(v[0] - u[0]) / l] }
      const m = e(a, p), k = e(p, b), q = 1 + m[0] * k[0] + m[1] * k[1]
      return [p[0] + ((m[0] + k[0]) * g) / q, p[1] + ((m[1] + k[1]) * g) / q]
    })
  }
  const v = (p: XY, z: number): V3 => [p[0], p[1], z]
  /** Roof surface(s) from space points, facing up, split in triangles. */
  function up(part: Part, ...q: V3[]) {
    for (let i = 1; i < q.length - 1; i++) {
      const [a, b, c] = [q[0], q[i], q[i + 1]], e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
      const n: V3 = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], k = n[2] < 0 ? -1 : 1
      poly(part, [a, b, c], [n[0] * k, n[1] * k, n[2] * k])
    }
  }
  const lid = (part: Part, ring: XY[], z: number, d = 1) => { for (const t of triangulate(ring)) poly(part, t.map((p: XY) => v(p, z)), [0, 0, d]) }
  /** A mitred moulding round a ring, on the edges listed (all by default). */
  function band(part: Part, ring: XY[], z0: number, z1: number, d: number, edges?: number[], back = 0) {
    if (!detail && d < 0.25 && !back) { const C = grow(ring, 0.06); for (const i of edges ?? ring.map((_: XY, k: number) => k)) flat(part, face(C[i], C[(i + 1) % ring.length]), rect(0, Math.hypot(C[(i + 1) % ring.length][0] - C[i][0], C[(i + 1) % ring.length][1] - C[i][1]), z0, z1), 0); return }
    const A = grow(ring, back), B = grow(ring, d), n = ring.length
    for (const i of edges ?? ring.map((_: XY, k: number) => k)) {
      const j = (i + 1) % n, F = face(B[i], B[j])
      if (!detail) { poly(part, [v(A[i], z0), v(A[j], z0), v(B[j], z1), v(B[i], z1)], [F.N[0], F.N[1], -0.5]); poly(part, [v(A[i], z1), v(A[j], z1), v(B[j], z1), v(B[i], z1)], [0, 0, 1]); if (edges) for (const [k, q] of [[i, -1], [j, 1]] as XY[]) if (!edges.includes(q < 0 ? (i + n - 1) % n : j)) poly(part, [v(A[k], z0), v(B[k], z1), v(A[k], z1)], [F.t[0] * q, F.t[1] * q, 0]); continue }
      poly(part, [v(B[i], z0), v(B[j], z0), v(B[j], z1), v(B[i], z1)], F.N)
      poly(part, [v(A[i], z1), v(A[j], z1), v(B[j], z1), v(B[i], z1)], [0, 0, 1]); poly(part, [v(A[i], z0), v(A[j], z0), v(B[j], z0), v(B[i], z0)], [0, 0, -1])
      if (edges) for (const [k, s] of [[i, -1], [j, 1]] as XY[]) if (!edges.includes(s < 0 ? (i + n - 1) % n : j)) poly(part, [v(A[k], z0), v(B[k], z0), v(B[k], z1), v(A[k], z1)], [F.t[0] * s, F.t[1] * s, 0])
    }
  }
  /** Walls of a ring; `f` gives the openings of an edge, or null to leave the edge out. */
  function walls(part: Part, ring: XY[], z0: number, z1: number, f: (i: number, F: Face) => Open[] | null = () => []) {
    ring.forEach((p: XY, i: number) => { const F = face(p, ring[(i + 1) % ring.length]), o = f(i, F); if (o) wall(part, F, rect(0, F.L, z0, z1), o, stone) })
  }
  /** A hipped roof on four corners (anticlockwise) with its eaves g out, ridge from a (near corner 3-0) to b (near 1-2). */
  function hip(ring: XY[], g: number, z: number, a: XY, b: XY, zr: number, part = slate) {
    const q = grow(ring, g).map((p: XY) => v(p, z)), A = v(a, zr), B = v(b, zr)
    up(part, q[0], q[1], B, A); up(part, q[1], q[2], B); up(part, q[2], q[3], A, B); up(part, q[3], q[0], A)
  }
  // --- round things: n flat sides, corners on the outer radius R
  const N = detail ? 14 : 8
  const R = (r: number, n = N) => r / Math.cos(Math.PI / n)
  function drum(part: Part, cx: number, cy: number, r: number, z0: number, z1: number, f: (a: number, w: number, i: number) => Open[] = () => [], n = N) {
    for (let i = 0; i < n; i++) {
      const at = (k: number): XY => [cx + R(r, n) * Math.cos(Math.PI / n + (TAU * k) / n), cy + R(r, n) * Math.sin(Math.PI / n + (TAU * k) / n)]
      const F = face(at(i), at(i + 1)); wall(part, F, rect(0, F.L, z0, z1), f((TAU * (i + 1)) / n, F.L, i), stone)
    }
  }
  /** A painted course: just a thin ring of faces. */
  const drumStripe = (part: Part, cx: number, cy: number, r: number, z0: number, z1: number, n: number) => lathe(part, cx, cy, [[R(r, n), z0], [R(r, n), z1]], n, { flat: true, top: false })
  const collar = (part: Part, cx: number, cy: number, r: number, z0: number, z1: number, d: number, n = N, d0 = d) => !detail && d < 0.21 ? undefined : d < (detail ? 0.13 : 0.32) ? drumStripe(part, cx, cy, r + Math.min(0.07, Math.max(d, 0.06)), z0, z1, n) : !detail ? lathe(part, cx, cy, [[R(r - 0.02, n), z0], [R(r + d, n), z1], [R(r - 0.02, n), z1]], n, { flat: true, top: false }) : lathe(part, cx, cy, [[R(r - 0.02, n), z0], [R(r + d0, n), z0], [R(r + d, n), z1], [R(r - 0.02, n), z1]], n, { flat: true, top: false })
  const cone = (cx: number, cy: number, r: number, z0: number, z1: number, n = N, part = slate) => lathe(part, cx, cy, [[R(r, n), z0], [0, z1]], n, { top: false, bottom: true })
  /** Which side of a round tower looks along a bearing (radians), within half a side. */
  const near = (a: number, b: number, half: number) => Math.abs(((a - b + 9.42477796) % TAU) - Math.PI) < half
  /** Battlements round a drum. */
  function cren(cx: number, cy: number, r: number, z0: number, z1: number, merlons = true) {
    lathe(stone, cx, cy, [detail ? [R(r), z0] : [R(r - 0.28), z0 - 0.45], [R(r), z1 - 0.55], [R(r - 0.3), z1 - 0.55], [R(r - 0.3), z0]], N, { flat: true, top: false })
    if (merlons) for (let i = 0; i < N; i += detail ? 1 : 2) { const at = (k: number): XY => [cx + R(r) * Math.cos(Math.PI / N + (TAU * k) / N), cy + R(r) * Math.sin(Math.PI / N + (TAU * k) / N)], F = face(at(i), at(i + 1)); fbox(stone, F, F.L * 0.22, F.L * 0.78, z1 - 0.55, z1, -0.3, 0, 'b') }
  }
  /** A corbelled corner turret with a stepped cone and a ball. */
  function turret(x: number, y: number, r: number, z: number, h: number) {
    const n = detail ? 6 : 4
    if (!detail) { lathe(stone, x, y, [[0.05, z - r * 2.2], [r * 1.1, z], [r * 1.1, z + h * 0.47], [0, z + h]], n, { flat: true, top: false }); return }
    lathe(stone, x, y, [[0.05, z - r * 2.2], [r * 0.55, z - r * 1.3], [r * 1.1, z], [r * 1.1, z + h * 0.1], [r * 0.92, z + h * 0.1], [r * 0.92, z + h * 0.42], [r * 1.2, z + h * 0.42], [r * 1.2, z + h * 0.48], [r * 0.7, z + h * 0.66], [r * 0.32, z + h * 0.88], [r * 0.14, z + h * 0.9]], n, { flat: true })
    lathe(stone, x, y, [[0, z + h * 0.87], [r * 0.34, z + h * 0.935], [0, z + h]], n, { top: false })
    if (detail) for (let i = 0; i < n; i++) { const m = (TAU * i) / n, q = r * 0.92, at = (k: number): XY => [x + q * Math.cos(Math.PI / n + (TAU * k) / n), y + q * Math.sin(Math.PI / n + (TAU * k) / n)], F = face(at(i), at(i + 1)); if (i % 2) continue; void m; flat(win, F, rect(F.L * 0.25, F.L * 0.75, z + h * 0.17, z + h * 0.36), 0.04) }
  }
  /** A dormer standing on the eaves of a roof with the given pitch. */
  function dormer(F: Face, s: number, z: number, pitch: number, w = 1.7, h = 1.9, part = yellow, back = 0.45, g0 = 0.42) {
    const f = -back, zf = z + (back + g0) * pitch - 0.3, top = zf + 0.3 + h, dep = (top - z) / pitch - g0 + 0.15, P = F.P, a = s - w / 2, b = s + w / 2, e = detail ? 0.22 : 0.05
    flat(part, F, rect(a, b, zf, top), f)
    for (const [x, k] of [[a, -1], [b, 1]] as XY[]) poly(part, [P(x, zf, f), P(x, top, f), P(x, top, -dep)], [F.t[0] * k, F.t[1] * k, 0])
    if (detail) { flat(stone, F, rect(a, b, top - 0.22, top), f + 0.07); for (const g of [-1, 1]) flat(win, F, shape({ s: s + g * w * 0.2, w: w * 0.3, h0: zf + 0.55, h1: top - 0.35, head: 'round' }, 0, 1), f + 0.06) } else flat(win, F, rect(s - w * 0.32, s + w * 0.32, zf + 0.55, top - 0.35), f + 0.06)
    const r = w * 0.62, zr = top + r * 1.35, dr = (zr - z) / pitch - g0 + 0.1, q0 = P(a - e, top, f + e), q1 = P(b + e, top, f + e), q2 = P(b + e, top, -dep - 0.2), q3 = P(a - e, top, -dep - 0.2), m = P(s, zr, f - w * 0.55), k = P(s, zr, -dr)
    if (!detail) { up(slate, q0, q1, k); up(slate, q1, q2, k); up(slate, q3, q0, k); return }
    up(slate, q0, q1, m); up(slate, q1, q2, k, m); up(slate, q3, q0, m, k); if (detail) poly(slate, [q0, q1, q2, q3], [0, 0, -1])
  }

  // ===== facade storeys, the same heights all round ====================================
  const EAVE = 18.2
  /** A street front in bays: plinth, arched ground floor, two tall storeys, arched frieze. */
  function street(F: Face, o: { a: number; b: number; n: number; tone: Part; g: number; first?: 'cross' | 'round'; pass?: number; z1?: number }) {
    const pitch = (o.b - o.a) / o.n, lowOp: Open[] = [], upOp: Open[] = [], tall = o.z1 ?? EAVE
    for (let i = 0; i < o.n; i++) {
      const s = o.a + pitch * (i + 0.5), w = Math.min(1.55, pitch * 0.42)
      if (o.pass === i) lowOp.push({ s, w: 3.4, h0: 0.02, h1: 6.4, hs: 4.8, head: 'round', glass: 'none', dep: 0, fr: 0.34 })
      else {
        if (detail) flat(win, F, shape({ s, w: w * 0.85, h0: o.g + 0.25, h1: 2.55, hs: 2.25, head: 'round' }, 0, 1), 0.12)
        lowOp.push({ s, w, h0: 3.75, h1: 6.45, hs: 5.95, head: 'round', trans: [5.35], dep: 0.25, fr: 0.26, plain: true })
        if (detail) fbox(stone, F, s - w / 2 - 0.35, s + w / 2 + 0.35, 3.5, 3.72, 0, 0.18)
      }
      if (o.first === 'round' && !detail) upOp.push({ s, w: pitch * 0.55, h0: 9.0, h1: 12.0 }); else if (o.first === 'round') for (const g of [-1, 1]) upOp.push({ s: s + g * pitch * 0.2, w: Math.min(0.95, pitch * 0.26), h0: 9.0, h1: 12.0, head: 'round', trans: [10.7], dep: 0.25, fr: 0.2, plain: true })
      else upOp.push({ s, w: w * 1.12, h0: 8.9, h1: 11.5, lights: 2, trans: [10.55], dep: 0.25, fr: 0.2, plain: true })
      if (!detail) upOp.push({ s, w: o.first === 'round' ? pitch * 0.55 : 1.9, h0: 13.6, h1: 16.35 }); else for (const g of [-1, 1]) upOp.push({ s: s + g * (o.first === 'round' ? pitch * 0.2 : 0.62), w: 0.82, h0: 13.6, h1: 16.35, head: 'round', trans: [15.2], dep: 0.25, fr: 0.18, plain: true })
      if (o.first !== 'round') { // lunette with its relief, over the cross window
        const L: Open = { s, w: w * 1.12 + 0.1, h0: 11.72, h1: 12.75, hs: 11.8, head: 'round' }
        flat(stone, F, shape(L, detail ? 0.22 : 0.2, detail ? 2 : 1), 0.1); if (detail) { flat(yellow, F, shape({ ...L, w: w * 0.8, h1: 12.5, h0: 11.85, hs: 11.9 }, 0, 2), 0.17) }
      }
      if (detail) { fbox(stone, F, s - pitch * 0.36, s + pitch * 0.36, 8.62, 8.85, 0, 0.16) }
      const n = detail ? 4 : 0
      for (let k = 0; k < n; k++) flat(o.tone === red ? red : slate, F, shape({ s: s + (k - 1.5) * pitch * 0.21, w: pitch * 0.13, h0: 16.98, h1: 17.55, head: 'round' }, 0, 1), 0.13)
      if (detail) for (let k = 0; k < 2; k++) for (const h of [4.6]) { const x = s + (k ? 1 : -1) * pitch * 0.42; if (o.pass === undefined || Math.abs(x - (o.a + pitch * (o.pass + 0.5))) > 2.2) flat(stone, F, rect(x - 0.24, x + 0.24, h, h + 0.4), 0.1) }
    }
    wall(yellow, F, rect(0, F.L, 0, 7.4), lowOp, stone); wall(o.tone, F, rect(0, F.L, 7.4, tall), upOp, stone)
    // plinth, water tables, frieze
    const p = o.pass === undefined ? null : o.a + pitch * (o.pass + 0.5), cut: XY[] = p === null ? [[0, F.L]] : [[0, p - 2.05], [p + 2.05, F.L]]
    for (const [a, b] of cut) flat(stone, F, rect(a, b, 0, 2.75), 0.06) // ashlar base
    for (const [a, b] of cut) if (detail) fbox(stone, F, a, b, 2.75, 3.05, 0, 0.22); else flat(stone, F, rect(a, b, 2.7, 3.05), 0.12)
    if (detail) fbox(stone, F, 0, F.L, 7.1, 7.6, 0, 0.24); else flat(stone, F, rect(0, F.L, 7.05, 7.6), 0.18); if (detail) fbox(stone, F, 0, F.L, 7.6, 8.0, 0, 0.1, 'kblr')
    flat(stone, F, rect(o.a, o.b, 16.75, 17.7), 0.08)
    if (o.tone === red) for (let i = 0; i <= o.n; i++) { const s = Math.min(F.L - 0.42, Math.max(0.42, o.a + pitch * i)); if (detail) fbox(yellow, F, s - 0.42, s + 0.42, 7.6, 16.6, 0, 0.16, 'kb'); else flat(yellow, F, rect(s - 0.42, s + 0.42, 7.6, 16.75), 0.12); if (detail) for (const h of [9.2, 13.8]) flat(stone, F, rect(s - 0.2, s + 0.2, h, h + 1.0), 0.23); if (detail) fbox(stone, F, s - 0.42, s + 0.42, 16.6, 17.7, 0, 0.32) }
    else if (detail) for (const h of [10.2, 12.95, 15.3]) for (let i = 0; i <= o.n; i++) { const s = Math.min(F.L - 0.4, Math.max(0.4, o.a + pitch * i)); flat(red, F, rect(s - 0.4, s + 0.4, h, h + 0.42), 0.06) }
  }
  /** Plain court and side fronts: window rows on a regular pitch. */
  function rows(L: number, pitch: number, z: XY[], w = 1.25, a = 0, b = L): Open[] {
    const n = Math.max(1, Math.round((b - a) / (detail ? (w < 1.15 ? pitch : pitch * 1.13) : pitch * 3))), o: Open[] = []
    if (b - a < w + 0.5) return []
    for (let i = 0; i < n; i++) for (const [h0, h1] of z) o.push({ s: a + ((b - a) * (i + 0.5)) / n, w: detail ? w : Math.min(1.39, w * 1.15), h0, h1, trans: detail && w > 1.35 ? [h1 - 0.8] : [], fr: 0, plain: true, dep: 0.22, low: true })
    return o
  }
  const COURT: XY[] = detail ? [[3.6, 6.2], [8.8, 11.6], [13.5, 16.3]] : [[3.6, 6.2], [8.8, 11.6], [13.5, 16.3]]
  const rail = (F: Face, a: number, b: number, z: number, d: number, step = 1.0) => {
    if (!detail) { fbox(stone, F, a, b, z, z + 1.05, d - 0.25, d, 'b'); return }
    fbox(stone, F, a, b, z, z + 0.18, d - 0.28, d); fbox(stone, F, a, b, z + 0.85, z + 1.05, d - 0.28, d, '')
    if (detail) { const n = Math.round((b - a) / step); for (let i = 0; i < n; i++) { const c = F.P(a + ((b - a) * (i + 0.5)) / n, 0, d - 0.14); lathe(stone, c[0], c[1], [[0.13, z + 0.18], [0.06, z + 0.85]], 4, { top: false }) } }
  }
  /** Barrel-vaulted passage along x. */
  function tunnel(yc: number, x0: number, x1: number, w = 3.4) {
    const a = shape({ s: 0, w, h0: 0.02, h1: 6.4, hs: 4.8, head: 'round' }, 0, 2)
    a.forEach((p: XY, i: number) => { const q = a[(i + 1) % a.length]; if (p[1] < 0.03 && q[1] < 0.03) return; poly(yellow, [[x0, yc + p[0], p[1]], [x0, yc + q[0], q[1]], [x1, yc + q[0], q[1]], [x1, yc + p[0], p[1]]], [0, -(p[0] + q[0]), 4 - (p[1] + q[1]) / 2]) })
  }

  // ===== 1. the front on the Domsheide =================================================
  const XC = 14.65, X0 = 4.6, X1 = 24.7, YF = -29.9, YA = -31.2, BAY = 3.7, G = 1.0
  {
    const F = face([X0, YF], [X1, YF]), A = face([X0, YA], [X1, YA]), c = [-2, -1, 0, 1, 2].map((k: number) => XC - X0 + k * BAY), piers = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((k: number) => XC - X0 + k * BAY)
    // loggia: arcade, vault, back wall with doors, floor and steps
    const arch: Open[] = c.map((s: number) => ({ s, w: 2.65, h0: 2.02, h1: 6.3, hs: 4.98, head: 'round', glass: 'none', dep: 0.7, fr: 0 }))
    wall(stone, A, rect(0, A.L, 0, 7.4), arch, stone, true)
    const B = face([X0, YA + 0.7], [X1, YA + 0.7]); for (const t of triangulate(rect(0, A.L, 2, 6.9), arch.map((o: Open) => shape(o)))) poly(stone, t.map(([s, h]: XY) => B.P(s, h)), [0, 1, 0])
    const K = face([X0, -26.6], [X1, -26.6])
    wall(yellow, K, rect(0, K.L, 2, 6.9), c.map((s: number, i: number) => ({ s, w: i % 2 ? 1.5 : 1.9, h0: i % 2 ? 3.4 : 2.02, h1: 5.9, head: 'round', hs: 5.1, glass: i % 2 ? 'win' : 'door', fr: 0.25, plain: true, dep: 0.3 })))
    poly(yellow, [[X0, YA + 0.7, 6.9], [X1, YA + 0.7, 6.9], [X1, -26.6, 6.9], [X0, -26.6, 6.9]], [0, 0, -1]); poly(stone, [[X0, YA, 2], [X1, YA, 2], [X1, -26.6, 2], [X0, -26.6, 2]], [0, 0, 1])
    for (const [x, n] of [[X0, 1], [X1, -1]] as XY[]) { poly(yellow, [[x + n * 0.08, YA + 0.7, 2], [x + n * 0.08, -26.6, 2], [x + n * 0.08, -26.6, 6.9], [x + n * 0.08, YA + 0.7, 6.9]], [n, 0, 0]); poly(stone, [[x, YA, 0], [x, YF, 0], [x, YF, 7.4], [x, YA, 7.4]], [-n, 0, 0]) }
    for (let i = 0; i < (detail ? 3 : 1); i++) fbox(stone, A, 0.3, A.L - 0.3, 0, detail ? 1.98 - i * 0.12 : 1.75, 0, detail ? 0.6 + i * 0.4 : 1.3, 'b')
    piers.forEach((s: number) => {
      fbox(stone, A, s - 0.72, s + 0.72, 0, 3.0, 0, 0.95, 'b'); fbox(stone, A, s - 0.5, s + 0.5, 3.0, detail ? 4.75 : 7.0, 0, detail ? 0.6 : 0.4, detail ? '' : 'bt'); if (detail) { fbox(stone, A, s - 0.62, s + 0.62, 4.75, 5.05, 0, 0.72); fbox(stone, A, s - 0.36, s + 0.36, 5.05, 7.0, 0, 0.35) }
      if (detail) { fbox(stone, A, s - 0.8, s + 0.8, 2.7, 3.02, 0, 1.03, ''); for (const g of [-0.28, 0.28]) { const q = A.P(s + g, 0, 0.62); lathe(stone, q[0], q[1], [[0.17, 3.05], [0.13, 3.2], [0.13, 4.6], [0.2, 4.78]], 6, { top: false }) } plate(stone, A, [[s - 0.3, 6.1], [s, 5.4], [s + 0.3, 6.1], [s, 6.9]], 0.35, 0.5) }
    })
    if (detail) arch.forEach((o: Open) => { surround(stone, A, o, 0.3, 0.12); })
    // cornice, balcony and its six statues
    fbox(stone, A, -0.1, A.L + 0.1, 7.0, 7.4, 0, 0.45, ''); fbox(stone, A, -0.15, A.L + 0.15, 7.4, 7.8, -1.6, 0.65, 'k')
    if (detail) for (let s = 0.2; s < A.L; s += 1.0) fbox(stone, A, s - 0.12, s + 0.12, 6.75, 7.0, 0, 0.3, 'kt')
    piers.forEach((s: number, i: number) => {
      fbox(stone, A, s - 0.42, s + 0.42, 7.8, 9.0, detail ? -0.2 : 0.1, 0.55, 'b'); if (i < 5 && detail) rail(A, s + 0.42, s + BAY - 0.42, 7.8, 0.45); else if (!i) rail(A, s, A.L - s, 7.8, 0.45)
      const p = (x: number, h: number, d: number) => A.P(s + x, h, 0.17 + d)
      if (detail) { for (const g of [-1, 1]) limb(stone, p(g * 0.15, 9.0, 0), p(g * 0.13, 10.0, 0), 0.17, 0.2); limb(stone, p(0, 9.8, 0), p(0, 10.75, 0), 0.3, 0.33); limb(stone, p(0, 10.75, 0), p(0, 11.2, 0.02), 0.17, 0.15, 6); for (const g of [-1, 1]) limb(stone, p(g * 0.32, 10.65, 0), p(g * 0.38, 10.0, 0.16), 0.11, 0.09); if (i % 2) limb(stone, p(0.42, 10.1, 0.2), p(0.46, 9.0, 0.24), 0.05, 0.05) } else limb(stone, p(0, 9.0, 0), p(0, 11.1, 0), 0.3, 0.22)
    })
    // the great wall behind the balcony
    const op: Open[] = [], PH = 21.3
    c.forEach((s: number) => {
      op.push({ s, w: 2.15, h0: 8.9, h1: 11.6, lights: 2, trans: [10.6], fr: 0.2, plain: true, dep: 0.35 })
      op.push({ s, w: 2.3, h0: 14.95, h1: 19.55, hs: 18.4, head: 'round', fr: 0.3, plain: true, dep: 0.4 })
      const L: Open = { s, w: 2.4, h0: 11.75, h1: 13.05, hs: 11.9, head: 'round' }
      if (detail) plate(stone, F, shape(L), 0, 0.12); else flat(stone, F, shape(L, 0.2), 0.16); flat(red, F, rect(s - 1.42, s + 1.42, 11.75, 13.5), 0.06)
      if (detail) {
        surround(stone, F, L, 0.25, 0.25); for (const g of [-0.65, 0, 0.65]) { limb(yellow, F.P(s + g, 11.9, 0.18), F.P(s + g, g ? 12.45 : 12.75, 0.18), 0.17, 0.1); if (!g) limb(yellow, F.P(s + g, g ? 12.3 : 12.55, 0.2), F.P(s + g, g ? 12.55 : 12.8, 0.2), 0.1, 0.08) }
        for (const h of [9.0, 9.85, 10.7]) for (const g of [-1, 1]) flat(red, F, rect(s + g * 1.42 - 0.16, s + g * 1.42 + 0.16, h, h + 0.42), 0.07)
        for (const h of [15.1, 15.95, 16.8, 17.65]) for (const g of [-1, 1]) flat(red, F, rect(s + g * 1.42 - 0.16, s + g * 1.42 + 0.16, h, h + 0.42), 0.07)
        // two round-headed lights under an oculus
        fbox(stone, F, s - 0.14, s + 0.14, 14.95, 18.0, -0.4, -0.05, 'kb'); fbox(stone, F, s - 1.15, s + 1.15, 16.75, 16.95, -0.4, -0.12, 'klr')
        for (const g of [-1, 1]) ringFlat(stone, F, { s: s + g * 0.6, w: 0.92, h0: 17.4, h1: 18.3, hs: 17.85, head: 'round' }, 0.13, -0.1)
        const q: XY[] = Array.from({ length: 9 }, (_: unknown, i: number) => [s + 0.42 * Math.cos((TAU * i) / 8), 18.85 + 0.42 * Math.sin((TAU * i) / 8)]), o: XY[] = q.map(([x, y]: XY) => [s + (x - s) * 1.36, 18.85 + (y - 18.85) * 1.36])
        for (let i = 0; i < 8; i++) poly(stone, [q[i], q[i + 1], o[i + 1], o[i]].map(([x, y]: XY) => F.P(x, y, -0.12)), F.N)
        // the relief panels with small gilt shields
        for (const g of [-1, 1]) { fbox(stone, F, s + g * 0.62 - 0.45, s + g * 0.62 + 0.45, 13.95, 14.75, 0, 0.12); plate(yellow, F, shape({ s: s + g * 0.62, w: 0.5, h0: 14.1, h1: 14.65, head: 'round' }, 0, 2), 0.12, 0.2) }
      } else { ringFlat(stone, F, { s, w: 2.95, h0: 18.4, h1: 19.9, hs: 18.45, head: 'round' }, 0.28, 0.22); for (const g of [-1, 1]) flat(red, F, rect(s + g * 1.42 - 0.17, s + g * 1.42 + 0.17, 15.0, 18.3), 0.06); flat(stone, F, rect(s - 0.16, s + 0.16, 14.95, 18.5), 0.19); flat(stone, F, rect(s - 1.15, s + 1.15, 16.7, 16.98), 0.25) }
      if (detail) surround(stone, F, { s, w: 2.95, h0: 18.4, h1: 19.9, hs: 18.45, head: 'round' }, 0.28, 0.22)
    })
    wall(stone, F, rect(0, F.L, 7.4, PH), op, stone, true)
    // buttress strips with their small statues and gargoyles
    piers.forEach((s: number, i: number) => { const w = i % 5 ? 0.38 : 0.55, e = i % 5 ? s : s + (i ? 0.2 : -0.2); if (detail) fbox(stone, F, e - w, e + w, 7.8, 13.6, 0, 0.5, 'kb'); fbox(stone, F, e - w * 0.85, e + w * 0.85, detail ? 13.6 : 7.8, 20.2, 0, 0.34, 'kb')
      if (detail) { for (const h of [9.6, 11.8, 15.4, 17.0, 18.6]) flat(red, F, rect(e - w * 0.7, e + w * 0.7, h, h + 0.35), h < 13.6 ? 0.57 : 0.41); fbox(stone, F, e - 0.3, e + 0.3, 19.5, 20.9, 0.2, 0.75); limb(stone, F.P(e, 20.3, 0.7), F.P(e, 20.55, 1.35), 0.16, 0.08) } })
    fbox(stone, F, 0, F.L, 13.5, 13.85, 0, 0.62); fbox(stone, F, 0, F.L, 20.75, 21.3, 0, 0.6)
    if (detail) { fbox(stone, F, 0, F.L, 14.78, 14.92, 0, 0.42); for (let s = 0.3; s < F.L; s += 1.2) fbox(stone, F, s - 0.14, s + 0.14, 20.35, 20.75, 0, 0.42, 'kt') }
    // parapet and obelisks
    const par = (P: Face, a: number, b: number) => { fbox(stone, P, a, b, 21.3, 22.15, -0.3, 0.1, 'b'); const n = Math.round((b - a) / (detail ? 1.3 : 4)); for (let i = 0; i < n; i++) { const s = a + ((b - a) * (i + 0.5)) / n; fbox(stone, P, s - (detail ? 0.34 : 0.6), s + (detail ? 0.34 : 0.6), 22.15, 22.7, -0.3, 0.1, 'b') } }
    par(F, 0, F.L)
    if (detail) for (const s of [piers[1], piers[4]]) { const q = F.P(s, 0, -0.1); lathe(stone, q[0], q[1], [[0.32, 22.1], [0.32, 23.0], [0.24, 23.1], [0.05, 24.6]], 4, { flat: true, ph: Math.PI / 4 }) }
    // the crest dormer: arms between pilasters under a steep hood, lower wings beside it
    const D = face([X0, -29.5], [X1, -29.5]), m = XC - X0
    fbox(stone, D, m - 2.0, m + 2.0, 21.4, 26.3, -4, 0.15, 'kb'); fbox(stone, D, m - 4.4, m + 4.4, 21.4, 24.3, -3, 0, 'kb'); fbox(stone, D, m - 4.6, m + 4.6, 24.3, 24.6, -3, 0.2); fbox(stone, D, m - 2.3, m + 2.3, 26.3, 26.7, -3.6, 0.45)
    { const q = (s: number, z: number, d: number) => D.P(m + s, z, d); up(slate, q(-2.3, 26.7, 0.45), q(2.3, 26.7, 0.45), q(0, 30.5, -2.2)); for (const g of [-1, 1]) { up(slate, q(g * 2.3, 26.7, 0.45), q(g * 2.3, 26.7, -4.5), q(0, 30.5, -4.5), q(0, 30.5, -2.2)); up(slate, q(g * 4.6, 24.6, 0.2), q(g * 2.0, 24.6, 0.25), q(g * 2.0, 26.2, -2.2), q(g * 3.2, 26.2, -2.2)); up(slate, q(g * 4.6, 24.6, 0.2), q(g * 4.6, 24.6, -3.2), q(g * 3.2, 26.2, -3.2), q(g * 3.2, 26.2, -2.2)) } }
    for (const g of [-1, 1]) for (const x of detail ? [2.75, 3.75] : [3.25]) flat(win, D, shape({ s: m + g * x, w: detail ? 0.55 : 1.3, h0: 22.4, h1: 23.9, head: 'round' }, 0, 2), 0.07)
    plate(stone, D, [[m - 0.7, 23.0], [m + 0.7, 23.0], [m + 0.95, 24.6], [m, 25.6], [m - 0.95, 24.6]], 0.15, 0.4)
    if (detail) { for (const g of [-1, 1]) { fbox(stone, D, m + g * 1.65 - 0.28, m + g * 1.65 + 0.28, 21.6, 26.3, 0.15, 0.42); limb(stone, D.P(m + g * 1.05, 22.4, 0.35), D.P(m + g * 0.95, 25.2, 0.4), 0.26, 0.15); fbox(stone, D, m + g * 3.25 - 0.14, m + g * 3.25 + 0.14, 21.6, 24.3, 0, 0.14) } plate(yellow, D, [[m - 0.4, 23.3], [m + 0.4, 23.3], [m + 0.4, 24.3], [m, 24.7], [m - 0.4, 24.3]], 0.4, 0.5) }
    // the body behind: side walls, deck, the steep roof
    const body: XY[] = [[X0, YF], [X1, YF], [X1, -13], [X0, -13]]
    walls(yellow, body, 0, 21.3, (i: number) => (i ? [] : null)); band(stone, body, 20.75, 21.3, 0.3, [1, 2, 3]); band(stone, body, 21.3, 21.9, 0.1, [1, 2, 3], -0.3)
    { const n = grow(body, -0.3); for (const i of [1, 2, 3]) { const p = n[i], q = n[(i + 1) % 4], F = face(p, q); poly(stone, [v(p, 21.3), v(q, 21.3), v(q, 21.9), v(p, 21.9)], [-F.N[0], -F.N[1], 0]) } }
    lid(slate, body, 21.32)
    hip([[X0 + 0.6, YF + 1.2], [X1 - 0.6, YF + 1.2], [X1 - 0.6, -12.7], [X0 + 0.6, -12.7]], 0, 21.4, [XC - 3.9, -22.4], [XC + 3.9, -22.4], 35)
    if (detail) fbox(slate, face([XC - 4, -22.4], [XC + 4, -22.4]), 0, 8, 34.85, 35.1, -0.12, 0.12, '')
  }
  // --- the two round towers and the corner turrets
  for (const g of [-1, 1]) {
    const cx = XC + g * 12.6, cy = -26.5, r = 3.7, out = -Math.PI / 2 + g * 0.35, half = TAU / N / 2 + 0.01, at = (k: number) => out + (k * TAU) / N
    const face3 = (a: number, l: number, o: Partial<Open> & { h0: number; h1: number }): Open[] => [-1, 0, 1].some((k: number) => near(a, at(k), half)) ? [{ s: l / 2, w: l * 0.8, fr: 0, plain: true, dep: 0.25, ...o }] : []
    drum(stone, cx, cy, detail ? r + 0.12 : r, 0, 7.4, (a: number, l: number) => near(a, out, half) ? [{ s: l / 2, w: Math.min(1.2, l * 0.8), h0: 3.6, h1: 6.2, head: 'round', trans: [5.2], fr: 0, dep: 0.35 }] : [])
    collar(stone, cx, cy, r + 0.12, 2.6, 2.95, 0.2); collar(stone, cx, cy, r, 7.2, 7.7, detail ? 0.42 : 0.3)
    drum(yellow, cx, cy, r, 7.4, 20.95, (a: number, l: number) => {
      const o = [...face3(a, l, { h0: 14.2, h1: 17.0, trans: [15.9] })]
      if ([0, 1].some((k: number) => near(a, at(k), half))) o.push({ s: l / 2, w: l * 0.62, h0: 8.95, h1: 12.1, head: 'round', trans: [10.7], fr: detail ? 0.14 : 0, plain: true, dep: 0.3 })
      return o
    })
    if (detail) { for (const h of [9.6, 11.1, 12.7]) collar(stone, cx, cy, r, h, h + 0.32, 0.06); collar(stone, cx, cy, r, 13.85, 14.1, 0.22) }
    // arcade under the gallery
    collar(stone, cx, cy, r, 17.45, 18.35, 0.42, N, 0.05)
    drum(stone, cx, cy, r + 0.42, 18.35, 20.5, (a: number, l: number) => (detail && !near(a, out, 1.75) ? [] : detail ? [-0.24, 0.24].map((k: number) => ({ s: l * (0.5 + k), w: l * 0.33, h0: 18.65, h1: 20.05, head: 'round' as const, fr: 0, dep: 0.22, plain: true })) : [{ s: l / 2, w: l * 0.6, h0: 18.65, h1: 20.05, head: 'round' as const }]))
    if (detail) for (let i = 0; i < N; i += 2) { const a = (TAU * i) / N + Math.PI / N, q: V3 = [cx + (r + 0.12) * Math.cos(a), cy + (r + 0.12) * Math.sin(a), 17.0]; limb(stone, q, [cx + (r + 0.42) * Math.cos(a), cy + (r + 0.42) * Math.sin(a), 18.3], 0.1, 0.22, 4) }
    if (detail) collar(stone, cx, cy, r + 0.42, 20.5, 20.95, 0.35); cren(cx, cy, r + 0.7, 20.95, 22.1); lathe(slate, cx, cy, [[R(detail ? r + 0.7 : r + 0.43), 20.96], [0, 21.0]], N, { flat: true, top: false })
    // upper drum and cone
    drum(yellow, cx, cy, r - 0.45, 20.9, 25.1, (a: number, l: number) => (((Math.round(((a + 9) / TAU) * N) + 40) % 4) !== 3 ? [{ s: l / 2, w: l * 0.62, h0: 22.5, h1: 24.0, head: 'round', fr: detail ? 0.1 : 0, plain: true, dep: 0.2 }] : []))
    if (detail) collar(red, cx, cy, r - 0.45, 24.2, 24.5, 0.06); collar(stone, cx, cy, r - 0.45, 24.75, 25.1, 0.35, N, 0.1); cone(cx, cy, r + 0.12, 25.1, 32.2)
    if (detail) lathe(stone, cx, cy, [[0.16, 31.7], [0.02, 32.6]], 5, { bottom: true })
    turret(XC + g * 10.35, YF - 0.25, 1.0, 21.2, 5.6)
  }

  // ===== 2. the court side of the front =================================================
  {
    const r: XY[] = [[-1.9, -17], [24, -17], [24, -4.9], [20.1, -4.9], [20.1, -4.3], [9.2, -4.3], [9.2, -5.7], [0.7, -5.7], [-1.9, -7.6]]
    walls(yellow, r, 0, EAVE, (i: number, F: Face) => i < 2 ? null : i === 5 - 1 ? rows(F.L, 3.6, COURT, 1.7) : i === 6 ? rows(F.L, 2.9, COURT) : i === 2 ? rows(F.L, 3, COURT) : i === 8 ? rows(F.L, 4, COURT, 1.2, 0, 5) : [])
    band(stone, r, 17.75, EAVE, 0.35, [2, 3, 4, 5, 6, 7, 8]); if (detail) band(stone, r, 7.2, 7.5, 0.14, [2, 3, 4, 5, 6, 7, 8])
    const q = grow(r, 0.35).map((p: XY) => v(p, EAVE)), zt = 21.3, a: V3 = [4.65, -12.95, zt], b: V3 = [24.35, -12.95, zt]
    up(slate, q[0], q[8], a, [4.65, -17, zt]); up(slate, q[8], q[7], a); up(slate, q[7], [9.4, q[7][1], EAVE], [9.4, -12.95, zt], a); up(slate, [9.4, -12.95, zt], [9.4, -5.35, EAVE], [24.35, -4.55, EAVE], b)
    poly(yellow, [[-2.25, -17, EAVE], [4.65, -17, EAVE], [4.65, -17, zt]], [0, -1, 0])
    const e = [q[5], q[4]], t: V3 = [14.65, -9.6, 25.4], u: V3 = [14.65, -18, 25.4]
    up(slate, e[0], e[1], t); up(slate, e[1], [e[1][0], -18, EAVE], u, t); up(slate, e[0], [e[0][0], -18, EAVE], u, t)
    // round stair and flat link in the corner
    drum(yellow, -3.4, -17.4, 4.0, 0, 20.3, (a2: number, l: number) => near(a2, 1.9, 0.5) ? [{ s: l / 2, w: 0.9, h0: 9, h1: 11.5, head: 'round', fr: 0.15, plain: true }, { s: l / 2, w: 0.9, h0: 13.6, h1: 16.2, head: 'round', fr: 0.15, plain: true }] : [])
    collar(stone, -3.4, -17.4, 4.0, 19.9, 20.3, 0.25); cone(-3.4, -17.4, 4.25, 20.3, 24.6)
    walls(yellow, [[-1.5, -23.5], [5, -23.5], [5, -14], [-1.5, -14]], 16, 20.1); lid(slate, [[-1.5, -23.5], [5, -23.5], [5, -14], [-1.5, -14]], 20.1)
  }

  // ===== 3. the wing on the Violenstraße and its pavilion ================================
  {
    const u: XY = [0.9071, -0.4209], o: XY = [-0.4209, -0.9071], at = (s: number, d: number): XY => [-46.7 + u[0] * s - o[0] * d, -6.6 + u[1] * s - o[1] * d] // s along the street, d inwards
    const r: XY[] = [at(11.7, 0), at(50.6, 0), at(50.6, 12.6), at(11.7, 12.6)], F = face(r[0], r[1])
    street(F, { a: 0.2, b: 37, n: 8, tone: red, g: 0.75 })
    const I = face(r[2], r[3]); wall(yellow, I, rect(0, I.L, 0, EAVE), rows(I.L, 3.9, COURT, 1.5, 7.2, 34), stone)
    flat(yellow, face(r[1], r[2]), rect(0, 12.6, 0, EAVE), 0); band(stone, r, 17.7, EAVE, 0.42, [0, 2]); if (detail) band(stone, r, 7.2, 7.5, 0.14, [2])
    const q = grow(r, 0.42).map((p: XY) => v(p, EAVE)), A = v(at(9, 6.3), 25.9), B = v(at(50.4, 6.3), 25.9)
    up(slate, q[0], q[1], B, A); up(slate, q[2], q[3], A, B); poly(slate, [q[1], q[2], B], [u[0], u[1], 0])
    for (let i = 0; i < 8; i++) dormer(F, 0.2 + (36.8 * (i + 0.5)) / 8, EAVE, 1.145)
    if (detail) for (let i = 0; i < 4; i++) { const s = 12 + i * 6; for (const [x, w] of [[s, 0.9]]) { const P = (a: number, b: number): V3 => I.P(a, EAVE + b * 1.145 + 0.1, -b + 0.42); up(win, P(x, 1.2), P(x + w, 1.2), P(x + w, 2.1), P(x, 2.1)) } }
    // pavilion: three bays, steep roof
    const p: XY[] = [at(0, 0.0), at(11.7, -0.25), at(11.7, 16.7), at(0, 16.7)]; p[0] = at(0, -0.25)
    const PF = face(p[0], p[1])
    { // the wall to the street: its own rhythm, yellow brick with stone quoins
      const n = 3, a = 1.2, pit = (PF.L - 1.6) / n, lo: Open[] = [], hi: Open[] = []
      for (let i = 0; i < n; i++) { const s = a + pit * (i + 0.5) - 0.2; if (detail) flat(win, PF, shape({ s, w: 1.4, h0: 0.5, h1: 2.55, hs: 2.1, head: 'round' }, 0, 2), 0.12); lo.push({ s, w: 1.6, h0: 3.75, h1: 6.5, hs: 5.95, head: 'round', trans: [5.35], lights: 2, fr: 0.28, plain: true, dep: 0.25 }); hi.push({ s, w: 1.55, h0: 8.8, h1: 12.1, hs: 11.4, head: 'round', trans: [10.8], lights: 2, fr: 0.26, plain: true, dep: 0.25 }, { s, w: 1.75, h0: 13.9, h1: 17.9, hs: 17.0, head: 'round', trans: [16.2], lights: 2, fr: 0.26, plain: true, dep: 0.25 }) }
      wall(yellow, PF, rect(0, PF.L, 0, 7.4), lo, stone); wall(yellow, PF, rect(0, PF.L, 7.4, 21.2), hi, stone)
      flat(stone, PF, rect(0, PF.L, 0, 2.75), 0.06); fbox(stone, PF, 0, PF.L, 2.75, 3.05, 0, 0.22); fbox(stone, PF, 0, PF.L, 7.1, 7.6, 0, 0.24); flat(stone, PF, rect(0, PF.L, 19.3, 20.5), 0.07)
      if (detail) for (let i = 0; i <= 3; i++) for (const h of [3.8, 5.4, 9.2, 11.0, 14.4, 16.2]) { const s = Math.max(0.35, Math.min(PF.L - 0.35, a + pit * i - 0.2)); fbox(stone, PF, s - 0.24, s + 0.24, h, h + 0.4, 0, 0.12, 'kb') }
      if (detail) { for (const h of [12.5, 9.9]) for (let i = 0; i <= 3; i++) { const s = Math.max(0.5, Math.min(PF.L - 0.5, a + pit * i - 0.2)); flat(red, PF, rect(s - 0.5, s + 0.5, h, h + 0.5), 0.06) } for (let s = 0.5; s < PF.L; s += 0.75) flat(red, PF, shape({ s, w: 0.45, h0: 19.5, h1: 20.3, head: 'round' }, 0, 2), 0.13) }
    }
    walls(yellow, p, 0, 21.2, (i: number, G2: Face) => i === 0 ? null : i === 1 ? [{ s: 14.6, w: 1.5, h0: 9, h1: 11.6, head: 'round', fr: 0.18, plain: true }, { s: 14.6, w: 1.5, h0: 13.6, h1: 16.4, head: 'round', fr: 0.18, plain: true }] : i === 2 ? rows(G2.L, 3.6, COURT, 1.4, 0, 9.6) : [])
    band(stone, p, 20.6, 21.2, 0.42); hip([p[1], p[2], p[3], p[0]], 0.42, 21.2, at(5.85, 5.9), at(5.85, 11), 30)
    // ----- the twin towers of the north entrance
    const tw: XY[] = [[-47.3, -2.0], [-42.7, 7.6]], west = Math.atan2(0.459, -0.888)
    tw.forEach(([cx, cy]: XY, i: number) => {
      const r0 = 3.65, half = TAU / N / 2 + 0.01, one = (a: number, b: number) => near(a, b, half), side = west + (i ? -0.8 : 0.8)
      drum(stone, cx, cy, detail ? r0 + 0.12 : r0, 0, 7.4, (a: number, l: number) => one(a, west) || one(a, side) ? [{ s: l / 2, w: 1.05, h0: 3.9, h1: 6.5, head: 'round', trans: [5.5], fr: 0, dep: 0.3 }] : [])
      collar(stone, cx, cy, r0 + 0.12, 2.55, 2.9, 0.2); collar(stone, cx, cy, r0, 7.2, 7.7, detail ? 0.4 : 0.28)
      drum(yellow, cx, cy, r0, 7.4, 19.75, (a: number, l: number) => [
        ...(one(a, west) || one(a, side) ? [{ s: l / 2, w: 1.0, h0: 8.8, h1: 11.5, head: 'round' as const, trans: [10.4], fr: 0.2, plain: true, dep: 0.28 }] : []),
        ...([-1, 0, 1].some((k: number) => one(a, west + (k * TAU) / N)) ? [{ s: l / 2, w: 0.85, h0: 13.4, h1: 16.0, head: 'round' as const, trans: [15.0], fr: 0.18, plain: true, dep: 0.28 }] : [])])
      if (detail) for (const h of [12.3, 16.6]) { collar(red, cx, cy, r0, h, h + 0.55, 0.05); collar(stone, cx, cy, r0, h - 0.12, h - 0.02, 0.08) }
      collar(stone, cx, cy, r0, 17.5, 18.1, 0.35, N, 0.05); drum(stone, cx, cy, r0 + 0.35, 18.1, 19.4, (_: number, l: number) => detail ? [] : [{ s: l / 2, w: l * 0.6, h0: 18.3, h1: 19.1, low: false }])
      if (detail) for (let k = 0; k < N; k++) { const f = (j: number): XY => [cx + R(r0 + 0.35) * Math.cos(Math.PI / N + (TAU * j) / N), cy + R(r0 + 0.35) * Math.sin(Math.PI / N + (TAU * j) / N)], F2 = face(f(k), f(k + 1)); flat(red, F2, shape({ s: F2.L / 2, w: F2.L * 0.62, h0: 18.25, h1: 19.2, head: 'round' }, 0, 2), 0.06); flat(stone, F2, rect(F2.L / 2 - 0.2, F2.L / 2 + 0.2, 18.4, 18.85), 0.14) }
      if (detail) collar(stone, cx, cy, r0 + 0.35, 19.4, 19.75, 0.3); cren(cx, cy, r0 + 0.6, 19.75, 20.75, detail); lathe(slate, cx, cy, [[R(detail ? r0 + 0.6 : r0 + 0.33), 19.76], [0, 19.8]], N, { flat: true, top: false })
      drum(yellow, cx, cy, r0 - 0.35, 19.7, 22.6, (a: number, l: number) => (Math.round(((a + 9) / TAU) * N) % 3 === 0 ? [{ s: l / 2, w: 0.75, h0: 20.95, h1: 21.9, fr: 0.1, plain: true, dep: 0.2 }] : []))
      collar(stone, cx, cy, r0 - 0.35, 22.3, 22.6, 0.35, N, 0.1); cone(cx, cy, r0 + 0.12, 22.6, 29.2); if (detail) lathe(stone, cx, cy, [[0.15, 28.8], [0.02, 29.6]], 5, { bottom: true })
    })
    // portal block between them, with the great stair
    const w: XY = [-0.888, 0.459], t: XY = [-0.459, -0.888], m: XY = [-45.9, 3.25], pt = (s: number, d: number): XY => [m[0] + t[0] * s + w[0] * d, m[1] + t[1] * s + w[1] * d]
    const Q = face(pt(-3.2, 0), pt(3.2, 0)), c = 3.2
    wall(stone, Q, rect(0, Q.L, 0, 7.6), [{ s: c, w: 3.3, h0: 3.0, h1: 6.6, hs: 5.0, head: 'round', dep: 1.6, fr: 0, glass: 'door' }]); if (detail) { surround(stone, Q, { s: c, w: 3.3, h0: 3.0, h1: 6.6, hs: 5.0, head: 'round' }, 0.35, 0.16); fbox(stone, Q, c - 0.9, c + 0.9, 3.0, 5.4, -1.6, -1.35, 'kb'); fbox(slate, Q, c - 0.7, c + 0.7, 3.0, 5.2, -1.35, -1.28, 'kb') }
    wall(yellow, Q, rect(0, Q.L, 7.6, 18.2), [{ s: c, w: 2.5, h0: 8.9, h1: 11.4, hs: 10.5, head: 'round', lights: 3, trans: [10.2], fr: 0.25, plain: true, dep: 0.3 }, { s: c, w: 2.7, h0: 13.0, h1: 16.2, hs: 15.0, head: 'round', lights: 3, trans: [14.8], fr: 0.28, plain: true, dep: 0.3 }], stone)
    flat(stone, Q, rect(0, Q.L, 18.2, 20.6), 0); fbox(stone, Q, 0, Q.L, 19.5, 19.85, 0, 0.25); if (detail) for (let i = 0; i < 6; i++) flat(red, Q, shape({ s: 0.55 + i * 1.06, w: 0.7, h0: 18.4, h1: 19.35, head: 'round' }, 0, 2), 0.06)
    up(slate, v(pt(-3.2, 0), 20.6), v(pt(3.2, 0), 20.6), v(pt(3.2, -3), 21), v(pt(-3.2, -3), 21))
    fbox(stone, Q, 0, Q.L, 7.4, 7.8, 0, 1.0); rail(Q, 0.5, Q.L - 0.5, 7.8, 0.95)
    for (let i = 0; i < (detail ? 8 : 3); i++) { const n = detail ? 8 : 3, z = 3.0 - (i * 2.7) / n; fbox(stone, Q, c - 2.1, c + 2.1, 0, z, 0, 0.9 + (i * 3.8) / n, 'kb') }
    for (const g of [-1, 1]) { const x = c + g * 2.35; fbox(stone, Q, x - 0.25, x + 0.25, 0, 1.7, 0, 4.9, 'kb'); fbox(stone, Q, x - 0.25, x + 0.25, 1.7, 3.3, 0, 2.6, 'kb') }
    // the gate between the entrance and the cells
    const Y = face([-35.5, 14.7], [-38.9, 8.2]), yo: Open = { s: Y.L / 2, w: 3.2, h0: 0.02, h1: 4.2, hs: 2.9, head: 'round', glass: 'none', dep: 0.55, fr: 0.3 }
    wall(yellow, Y, rect(0, Y.L, 0, 5.2), [yo], stone); { const Z = face([-38.9 + 0.4888, 8.2 - 0.2557], [-35.5 + 0.4888, 14.7 - 0.2557]); for (const k of triangulate(rect(0, Z.L, 0, 5.2), [shape(yo, 0, 2)])) poly(yellow, k.map(([s, h]: XY) => Z.P(s, h, 0)), Z.N) }
    fbox(stone, Y, -0.1, Y.L + 0.1, 5.2, 5.5, -0.7, 0.15, '')
  }

  // ===== 4. the long front on the Ostertorstraße =========================================
  const TX0 = 27.3, TX1 = 34.8, TY0 = 0.5, TY1 = 7.3, PASS1 = 3.9, PASS2 = 42.7
  {
    // west part, slightly bent, yellow
    const r: XY[] = [[24, -24.6], [30.7, -24.1], [32.6, -9.6], [34.5, 1.0], [23.3, 1.0], [22.6, -17]]
    street(face(r[1], r[2]), { a: 1.6, b: 14.4, n: 3, tone: yellow, g: 1.55, first: 'round' }); street(face(r[2], r[3]), { a: 0, b: 10.2, n: 3, tone: yellow, g: 1.55, first: 'round' })
    walls(yellow, r, 0, EAVE, (i: number, F: Face) => i === 4 ? rows(F.L, 3, COURT, 1.2, 0.6, 5.2) : i === 0 || i === 5 ? [] : null)
    band(stone, r, 17.7, EAVE, 0.42, [1, 2, 4])
    const q = grow(r, 0.42).map((p: XY) => v(p, EAVE)), a: V3 = [27.2, -24, 25.9], m: V3 = [27.9, -9.6, 25.9], b: V3 = [28.9, 1.3, 25.9]
    up(slate, q[1], q[2], m, a); up(slate, q[2], q[3], b, m); up(slate, q[4], q[5], a, m); up(slate, q[4], m, b); up(slate, q[5], q[0], a); poly(slate, [q[0], q[1], a], [0, -1, 0]); poly(slate, [q[3], q[4], b], [0, 1, 0])
    for (const [F, ss] of [[face(r[1], r[2]), [3.7, 8, 12.3]], [face(r[2], r[3]), [1.7, 5.1, 8.5]]] as [Face, number[]][]) for (const s of ss) dormer(F, s, EAVE, 7.7 / (F.L > 12 ? 3.9 + (1.18 * s) / 14.6 : 5.04 + (0.97 * s) / 10.8))
  }
  {
    // the long part: red bays, a pavilion, the second carriage way
    const r: XY[] = [[34.4, 6.8], [34.4, 88], [23.5, 88], [23.5, 6.8]], F = (a: number, b: number) => face([34.4, a], [34.4, b])
    street(F(6.8, 19.2), { a: 0.7, b: 11.8, n: 3, tone: red, g: 1.6 })
    street(F(34.1, 52.5), { a: 0.15, b: 17.05, n: 5, tone: red, g: 1.6, pass: 2, z1: EAVE })
    street(F(52.5, 62), { a: 0.4, b: 8.9, n: 2, tone: yellow, g: 1.6 }); street(F(62, 76.02), { a: 0.1, b: 13.8, n: 4, tone: red, g: 1.6 })
    const I = face(r[2], r[3]), io: Open[] = []
    for (const [y0, y1] of [[7.6, 14.9], [37.8, 41], [44.4, 50], [64.8, 71.6]] as XY[]) io.push(...rows(0, 3.4, COURT, 1.3, 88 - y1, 88 - y0))
    io.push({ s: 88 - PASS2, w: 3.4, h0: 0.02, h1: 6.4, hs: 4.8, head: 'round', glass: 'none', dep: 0, fr: 0.3 }); for (const [h0, h1] of COURT.slice(1)) io.push({ s: 88 - PASS2, w: 1.3, h0, h1, head: 'round', hs: h1 - 0.35, fr: 0.18, plain: true, dep: 0.22 })
    wall(yellow, I, rect(0, I.L, 0, EAVE), io, stone); band(stone, r, 17.7, EAVE, 0.3, [0, 2]); if (detail) for (const [a, b] of [[7.3, 15], [37.4, 50.3], [64.5, 72]]) fbox(stone, I, 88 - b, 88 - a, 7.2, 7.5, 0, 0.14)
    tunnel(PASS2, 23.5, 34.4)
    const q = grow(r, 0.3).map((p: XY) => v(p, EAVE)), a: V3 = [28.95, 6.6, 25.9], b: V3 = [28.95, 88, 25.9]
    up(slate, q[0], q[1], b, a); up(slate, q[2], q[3], a, b); poly(slate, [q[0], q[3], a], [0, -1, 0])
    for (const s of [2.55, 6.25, 9.95, 29.1, 32.5, 35.9, 39.3, 42.7, 57.0, 60.4, 63.8, 67.3]) dormer(face(r[0], r[1]), s, EAVE, 1.31)
    // the pavilion's taller attic
    const P: XY[] = [[34.82, 52.5], [34.82, 61.8], [30, 61.8], [30, 52.5]]; walls(yellow, P, 17.6, 20.8, (i: number, G2: Face) => i === 0 ? [0.2, 0.4, 0.6, 0.8].map((k: number) => ({ s: G2.L * k, w: 0.95, h0: 18.7, h1: 20.2, head: 'round', fr: 0.14, plain: true, dep: 0.2 })) : i === 2 ? null : [])
    poly(stone, [[34.4, 52.5, 17.6], [34.82, 52.5, 17.6], [34.82, 61.8, 17.6], [34.4, 61.8, 17.6]], [0, 0, -1]); band(stone, P, 17.6, 18.2, 0.34, [0, 1, 3]); band(stone, P, 20.35, 20.8, 0.4, [0, 1, 3]); { const k = grow(P, 0.4).map((p: XY) => v(p, 20.8)); up(slate, k[0], k[1], [28.95, 60.5, 25.95], [28.95, 53.8, 25.95]); up(slate, k[1], k[2], [28.95, 60.5, 25.95]); up(slate, k[0], k[3], [28.95, 53.8, 25.95]) }
  }
  // ----- the square tower over the carriage way
  {
    const T: XY[] = [[TX0, TY0], [TX1, TY0], [TX1, TY1], [TX0, TY1]], c = TY1 - TY0
    const trip = (L: number, z: number, h: number, w = 0.7, p = 1.05): Open[] => [-1, 0, 1].map((k: number) => ({ s: L / 2 + k * p, w, h0: z, h1: z + h, head: 'round' as const, fr: 0, plain: true, dep: 0.3 })).slice(0, detail ? 3 : 1).map((o: Open) => (detail ? o : { ...o, s: L / 2, w: 2.7 }))
    const E = face(T[1], T[2])
    wall(stone, E, rect(0, c, 0, 7.6), [{ s: PASS1 - TY0, w: 3.4, h0: 0.02, h1: 6.4, hs: 4.8, head: 'round', glass: 'none', dep: 0, fr: 0.4 }]); fbox(stone, E, 0, c, 7.2, 7.7, 0, 0.28)
    for (const [y, k] of [[TY0, -1], [TY1, 1]] as XY[]) poly(stone, [[33.4, y, 0], [TX1, y, 0], [TX1, y, 7.6], [33.4, y, 7.6]], [0, k, 0])
    walls(yellow, T, 7.6, 31.2, (i: number, F: Face) => [...(i === 1 ? [{ s: c / 2, w: 1.7, h0: 9.0, h1: 12.4, hs: 11.6, head: 'round' as const, lights: 2, trans: [10.8], fr: 0.25, plain: true }, { s: c / 2, w: 1.7, h0: 13.8, h1: 17.0, hs: 16.2, head: 'round' as const, lights: 2, trans: [15.6], fr: 0.25, plain: true }] : []), ...(i < 2 ? trip(F.L, i % 2 ? 21.0 : 26.9, 1.5) : []), ...trip(F.L, 29.0, 1.4)])
    for (const h of detail ? [18.6, 20.0, 23.2, 25.2] : [19.4, 23.4, 25.4]) band(stone, T, h, h + (detail ? 0.36 : 0.5), 0.07)
    if (detail) band(stone, T, 12.9, 13.3, 0.1, [1])
    band(stone, T, 30.8, 31.4, 0.55); band(stone, T, 31.4, 32.4, 0.5, undefined, 0.2); lid(slate, grow(T, 0.3), 31.5); { const n = grow(T, 0.2); n.forEach((p: XY, i: number) => { const q = n[(i + 1) % 4], F = face(p, q); poly(stone, [v(p, 31.5), v(q, 31.5), v(q, 32.4), v(p, 32.4)], [-F.N[0], -F.N[1], 0]) }) }
    if (detail) T.forEach((p: XY, i: number) => { const F = face(p, T[(i + 1) % 4]); for (let s = 0.4; s < F.L; s += 1.6) fbox(stone, F, s - 0.13, s + 0.13, 30.3, 30.8, 0, 0.42, 'kt'); for (let s = 1.6; s < F.L - 1; s += 1.2) flat(yellow, F, rect(s - 0.25, s + 0.25, 31.65, 32.15), 0.57) })
    const U = grow(T, -0.35)
    walls(yellow, U, 31.4, 36.9, (_: number, F: Face) => [{ s: F.L / 2, w: 1.2, h0: 32.6, h1: 35.3, head: 'round', trans: [34.2], fr: 0.22, plain: true, dep: 0.3 }])
    if (detail) { for (const h of [33.3, 34.6]) band(stone, U, h, h + 0.3, 0.06); U.forEach((p: XY, i: number) => { const F = face(p, U[(i + 1) % 4]); for (let s = 0.6; s < F.L - 0.3; s += 1) if (Math.abs(s - F.L / 2) > 0.9) flat(stone, F, shape({ s, w: 0.5, h0: 35.3, h1: 36.2, head: 'round' }, 0, 2), 0.06) }) }
    band(stone, U, 36.4, 36.95, 0.4)
    const e = grow(U, 0.5).map((p: XY) => v(p, 36.95)), ap: V3 = [(TX0 + TX1) / 2, (TY0 + TY1) / 2, 48.2]; for (let i = 0; i < 4; i++) up(slate, e[i], e[(i + 1) % 4], ap)
    lid(slate, grow(U, 0.5), 36.94, -1)
    U.forEach((p: XY, i: number) => dormer(face(p, U[(i + 1) % 4]), Math.hypot(U[(i + 1) % 4][0] - p[0], U[(i + 1) % 4][1] - p[1]) / 2, 36.95, 11.25 / 3.4, 1.3, 1.5, slate, 0.1, 0.5))
    for (const p of grow(T, 0.15)) turret(p[0], p[1], 0.85, 31.2, 4.2)
    lathe(green, ap[0], ap[1], detail ? [[0.5, 47.0], [0.12, 48.6], [0.36, 49.0], [0.08, 49.4], [0.03, 51.0]] : [[0.5, 47.0], [0.3, 49.0], [0.03, 51.0]], detail ? 8 : 4, {})
    // the block behind it, over the inner half of the way
    const B: XY[] = [[22.4, 0.6], [27.6, 0.6], [27.6, 7.2], [22.4, 7.2]]
    walls(yellow, B, 0, 20, (i: number, F: Face) => i === 1 ? null : i === 3 ? [{ s: 7.2 - PASS1, w: 3.4, h0: 0.02, h1: 6.4, hs: 4.8, head: 'round', glass: 'none', dep: 0, fr: 0.3 }, ...rows(F.L, 2.8, COURT.slice(1))] : []); tunnel(PASS1, 22.4, TX1)
    band(stone, B, 19.6, 20, 0.3, [0, 2, 3]); const h = grow(B, 0.3).map((p: XY) => v(p, 20)); up(slate, h[0], h[3], [27.4, 3.9, 23]); up(slate, h[0], h[1], [27.4, 3.9, 23]); up(slate, h[2], h[3], [27.4, 3.9, 23])
    // the clock house on its bracket
    const K = face([TX1, TY0], [TX1, TY1]), s = 1.1
    plate(stone, K, [[s - 0.35, 14.6], [s + 0.35, 14.6], [s + 0.75, 16.6], [s - 0.75, 16.6]], 0, 0.7); fbox(stone, K, s - 0.85, s + 0.85, 16.6, 17.4, 0, 1.5); fbox(green, K, s - 0.72, s + 0.72, 17.4, 19.7, 0, 1.4, 'k'); fbox(green, K, s - 0.95, s + 0.95, 19.7, 19.95, 0, 1.65, 'k')
    { const q = K.P(s, 0, 0.75); lathe(green, q[0], q[1], [[detail ? 0.93 : 1.2, 19.95], [0.75, 20.8], [0.3, 21.2], [0.22, 21.8], [0.02, 22.6]], detail ? 8 : 4, { ph: Math.PI / 4, flat: !detail }) }
    const dial = (F: Face, x: number) => { const n = detail ? 12 : 6, c2 = (r2: number): XY[] => Array.from({ length: n }, (_: unknown, i: number) => [x + r2 * Math.cos((TAU * i) / n), 18.6 + r2 * Math.sin((TAU * i) / n)]); flat(stone, F, c2(0.56), 0.06); if (detail) { flat(slate, F, rect(x - 0.03, x + 0.03, 18.55, 19.0), 0.12); flat(slate, F, rect(x - 0.03, x + 0.34, 18.57, 18.64), 0.12) } }
    dial(face(K.P(s - 0.72, 0, 1.4).slice(0, 2) as XY, K.P(s + 0.72, 0, 1.4).slice(0, 2) as XY), 0.72); dial(face(K.P(s - 0.72, 0, 0).slice(0, 2) as XY, K.P(s - 0.72, 0, 1.4).slice(0, 2) as XY), 0.72); dial(face(K.P(s + 0.72, 0, 1.4).slice(0, 2) as XY, K.P(s + 0.72, 0, 0).slice(0, 2) as XY), 0.68)
  }

  // ===== 5. the hall wing with the oriel ================================================
  {
    const r: XY[] = [[6, 18.7], [34.8, 18.7], [34.8, 34.1], [28, 34.1], [28, 37.4], [6, 37.4]], H = 22
    const E = face(r[1], r[2]), c = E.L / 2, lo: Open[] = [-1, 1].map((g: number) => ({ s: c + g * 1.65, w: 2.3, h0: 1.85, h1: 6.3, hs: 5.15, head: 'round', glass: 'door', dep: 1.8, fr: 0 })), hi: Open[] = []
    for (const g of [-1, 1]) { lo.push({ s: c + g * 5.7, w: 1.5, h0: 3.75, h1: 6.45, hs: 5.95, head: 'round', trans: [5.35], lights: 2, fr: 0.26, plain: true, dep: 0.25 }); hi.push({ s: c + g * 5.3, w: 1.75, h0: 8.9, h1: 11.5, lights: 2, trans: [10.55], fr: 0.24, plain: true, dep: 0.25 }); for (const k of [-0.62, 0.62]) hi.push({ s: c + g * 5.3 + k, w: 0.85, h0: 13.6, h1: 16.6, head: 'round', trans: [15.3], fr: 0.2, plain: true, dep: 0.25 }); const L: Open = { s: c + g * 5.3, w: 1.9, h0: 11.72, h1: 12.8, hs: 11.8, head: 'round' }; flat(stone, E, shape(L, 0.15, detail ? 2 : 1), 0.12) }
    const at = detail ? 13 : 7; for (let i = 0; i < at; i++) hi.push({ s: 0.8 + ((E.L - 1.6) * (i + 0.5)) / at, w: detail ? 0.62 : 1.0, h0: 18.7, h1: 20.4, head: 'round', fr: detail ? 0.12 : 0, plain: true, dep: 0.25 })
    wall(yellow, E, rect(0, E.L, 0, 7.4), lo, stone); wall(yellow, E, rect(0, E.L, 7.4, H), hi, stone)
    for (const [a, b] of [[0, c - 2.95], [c + 2.95, E.L]] as XY[]) fbox(stone, E, a, b, 2.75, 3.05, 0, 0.22); fbox(stone, E, 0, E.L, 7.1, 7.6, 0, 0.24); fbox(stone, E, 0, E.L, 17.5, 18.0, 0, 0.3)
    fbox(stone, E, c - 0.5, c + 0.5, 0, 2.7, 0, 0.55, 'kb'); { const q = E.P(c, 0, 0.15); lathe(stone, q[0], q[1], [[0.42, 2.7], [0.36, 2.95], [0.36, 4.6], [0.6, 5.1]], detail ? 10 : 6, {}) }
    if (detail) { for (const g of [-1, 1]) surround(stone, E, { s: c + g * 1.65, w: 2.3, h0: 5.1, h1: 6.3, hs: 5.15, head: 'round' }, 0.28, 0.14); for (const s of [0.35, E.L - 0.35]) for (let h = 8.2; h < 17; h += 1.1) fbox(stone, E, s - 0.34, s + 0.34, h, h + 0.55, 0, 0.12); for (const h of [10.0, 13.0, 15.6]) for (const s of [3.95, 11.4]) flat(red, E, rect(s - 0.35, s + 0.35, h, h + 0.4), 0.06) }
    // three-sided double oriel on brackets, running up into the gallery
    const D = 1.1, pl: XY[] = [[c - 2.6, 0], [c - 1.5, D], [c + 1.5, D], [c + 2.6, 0]], g3 = (k: number, z: number) => pl.map(([s, d]: XY) => E.P(c + (s - c) * k, z, d * k)), P2 = pl.map(([s, d]: XY) => E.P(s, 0, d).slice(0, 2) as XY)
    const skin = (part: Part, A: V3[], B: V3[]) => { for (let i = 0; i < 3; i++) { const F = face(P2[i], P2[i + 1]); poly(part, [A[i], A[i + 1], B[i + 1], B[i]], [F.N[0], F.N[1], -0.5]) } }
    skin(stone, g3(0.25, 6.1), g3(1, 7.9)); poly(stone, g3(0.25, 6.1), [0, 0, -1])
    for (let i = 0; i < 3; i++) { const F = face(P2[i], P2[i + 1]), w = i === 1 ? 2.3 : 0.95; wall(stone, F, rect(0, F.L, 7.9, 18), [[9.0, 11.6], [13.6, 16.3]].map(([h0, h1]: number[]) => ({ s: F.L / 2, w, h0, h1, lights: i === 1 ? 2 : 1, trans: [h0 + 1.7], fr: 0, dep: 0.2, plain: true }))); if (detail) { for (const h of [8.7, 12.0, 13.2, 16.9]) fbox(stone, F, 0, F.L, h, h + 0.25, 0, 0.14); for (const h of [12.35, 17.2]) for (const k of i === 1 ? [0.25, 0.5, 0.75] : [0.5]) { const s = F.L * k; plate(yellow, F, [[s - 0.24, h + 0.3], [s, h], [s + 0.24, h + 0.3], [s, h + 0.65]], 0, 0.1) } } }
    poly(stone, g3(1.12, 18), [0, 0, -1]); { const A = g3(1.12, 18), B = g3(1.12, 18.4), C = g3(1.12, 18.4), T2 = g3(0.4, 19.2); skin(stone, A, B); for (let i = 0; i < 3; i++) up(slate, C[i], C[i + 1], T2[i + 1], T2[i]); poly(slate, T2, [0, 0, 1]) }
    // the other walls
    walls(yellow, r, 0, H, (i: number) => (i ? null : [])); wall(yellow, face(r[4], r[5]), rect(0, 22, 0, EAVE), rows(22, 3.5, COURT, 1.4, 4.6, 16), stone)
    { const F = face(r[5], r[0]); wall(yellow, F, [[0, 0], [F.L, 0], [F.L, H], [3.3, H], [0, 18.14]], rows(F.L, 4, [...COURT, [18.6, 20.6]], 1.4, 3.4, F.L - 0.6), stone) }
    flat(yellow, face(r[2], r[3]), rect(0, 6.8, 0, H), 0)
    band(stone, r, 21.45, H, 0.42, [0, 1, 2]); { const F = face(r[5], r[0]); fbox(stone, F, 3.3, F.L + 0.42, 21.45, H, 0, 0.42, ''); fbox(stone, face(r[4], r[5]), 4.6, 22, 17.7, 18.12, 0, 0.42) }
    const k = 1.1688, z = (y: number) => 31 - k * (y - 26.4), a: V3 = [13.5, 26.4, 31], b: V3 = [27.5, 26.4, 31], q = grow(r, 0.42).map((p: XY) => v(p, H))
    const n1: V3 = [6, 34.1, H], n2: V3 = [6, 37.82, z(37.82)]
    up(slate, q[0], q[1], b, a); up(slate, q[1], [35.22, 34.1, H], b); up(slate, n1, q[0], a); up(slate, a, b, [35.22, 34.1, H], [28, 34.1, H], [28, 37.82, z(37.82)], n2, n1);
    // stair bow and low range on the south, bow on the north
    const S: XY[] = [[6.9, 14.3], [9, 12.2], [12.1, 12.1], [14.3, 14.3], [14.3, 15.1], [23.9, 15.1], [23.9, 19], [6.9, 19]]
    walls(yellow, S, 0, 17.6, (i: number, F: Face) => i > 4 ? (i === 7 ? [] : null) : i === 4 ? rows(F.L, 3.1, COURT, 1.4) : i < 3 ? [[6, 8.6], [10.4, 13], [14.2, 16.6]].map(([h0, h1]: number[]) => ({ s: F.L / 2, w: 1.1, h0, h1, head: 'round', fr: 0.15, plain: true, dep: 0.22 })) : [])
    band(stone, S, 17.15, 17.6, 0.35, [0, 1, 2, 3, 4, 7]); const w = grow(S, 0.35).map((p: XY) => v(p, 17.6)), m: V3 = [10.6, 19, 22]
    for (let i = 0; i < 3; i++) up(slate, w[i], w[i + 1], m); up(slate, w[7], w[0], m); up(slate, w[3], w[4], [14.3, 19, 22], m); up(slate, w[4], w[5], [26.2, 19, 22], [14.3, 19, 22]); 
    const B: XY[] = [[6.1, 36.4], [11.9, 36.4], [11.9, 37.3], [10.7, 38.9], [7.8, 38.9], [6.1, 37.2]]
    walls(yellow, B, 0, 19.2, (i: number, F: Face) => i === 0 ? null : i === 3 ? rows(F.L, 3, COURT) : []); band(stone, B, 18.8, 19.2, 0.3, [1, 2, 3, 4, 5]); const w2 = grow(B, 0.3).map((p: XY) => v(p, 19.2)); for (let i = 1; i < 6; i++) up(slate, w2[i], w2[(i + 1) % 6], [9, 34.7, 21.2])
    if (detail) for (const x of [15.5, 20]) dormer(face([26, 37.4], [6, 37.4]), 26 - x, 18.2, k, 1.5, 1.7)
  }
  // ----- the second court wing
  {
    const r: XY[] = [[9.2, 50.4], [28, 50.4], [28, 64.4], [9.2, 64.4]]
    walls(yellow, r, 0, EAVE, (i: number, F: Face) => i === 1 ? null : i === 0 ? rows(F.L, 3.5, COURT, 1.4, 0, 14) : i === 2 ? rows(F.L, 3.5, COURT, 1.4, 4.8, F.L) : rows(F.L, 3.5, COURT, 1.4)); band(stone, r, 17.7, EAVE, 0.4, [0, 2, 3]); if (detail) band(stone, r, 7.2, 7.5, 0.14, [0, 2, 3])
    const q = grow(r, 0.4).map((p: XY) => v(p, EAVE)), a: V3 = [16, 57.4, 25.8], b: V3 = [28.9, 57.4, 25.8]; up(slate, q[0], q[1], b, a); up(slate, q[2], q[3], a, b); up(slate, q[3], q[0], a)
  }

  // ===== 6. the corner block on the Buchtstraße ==========================================
  {
    const r: XY[] = [[34.5, 76], [34.5, 90.5], [26, 96.7], [16.86, 93.84], [3.4, 74.9], [10.4, 69.8], [14.3, 75.3], [23.5, 72]], H = 21
    walls(yellow, r, 0, H, (i: number, F: Face) => { const z: XY[] = [...COURT, [17.9, 19.9]]; return i === 7 ? null : i === 0 ? rows(F.L, 4.4, z, 1.4, 1.2, 12.5) : i === 1 ? [] : rows(F.L, 4.9, z, 1.3) })
    band(stone, r, 20.5, H, 0.4); band(stone, r, 7.1, 7.55, 0.2, [0, 1, 2, 3]); if (detail) { band(stone, r, 2.75, 3.05, 0.18, [0, 1, 2, 3]); band(red, r, 12.3, 12.75, 0.06, [0, 2, 3]); band(red, r, 17.1, 17.5, 0.06, [0, 2, 3]) }
    flat(yellow, face(r[7], r[0]), rect(0, Math.hypot(11, 4), 17, H), 0)
    const A = grow(r, 0.4), B = grow(r, -3.4); for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; up(slate, v(A[i], H), v(A[j], H), v(B[j], 25.8), v(B[i], 25.8)) } lid(slate, B, 25.8)
    drum(yellow, 30, 93.4, 3.9, 0, 21.6, (a: number, l: number) => near(a, 0.2, 0.3) || near(a, 1.4, 0.3) ? ([[3.8, 6.4], [8.9, 11.7], [13.6, 16.3], [18.2, 20.2]] as XY[]).map(([h0, h1]: XY) => ({ s: l / 2, w: 0.95, h0, h1, head: 'round', trans: [h1 - 0.9], fr: 0.18, plain: true, dep: 0.25 })) : []); for (const h of [7.1, 12.6, 17.2]) collar(stone, 30, 93.4, 3.9, h, h + 0.45, 0.2); collar(stone, 30, 93.4, 3.9, 21.1, 21.6, 0.35); cone(30, 93.4, 4.25, 21.6, 25.6)
    walls(yellow, [[17, 79.5], [20.5, 79.5], [20.5, 83], [17, 83]], 25, 27.4); lid(slate, [[17, 79.5], [20.5, 79.5], [20.5, 83], [17, 83]], 27.4)
  }

  // ===== 7. the cells ====================================================================
  const CELL: XY[] = detail ? [[3.4, 4.8], [6.7, 8.1], [10.0, 11.4]] : [[3.4, 4.8], [6.7, 8.1], [10.0, 11.4]]
  {
    // tower house at the lane
    const r: XY[] = [[-4.7, 55.9], [4.4, 55.9], [4.4, 65.2], [-4.7, 65.2]]
    walls(yellow, r, 0, 21, (_: number, F: Face) => rows(F.L, 3, [...COURT, [17.6, 19.5]], 1.1, 0.3, F.L - 0.3)); band(stone, r, 20.55, 21, 0.35); if (detail) band(red, r, 12.3, 12.7, 0.06); hip([r[1], r[2], r[3], r[0]], 0.35, 21, [-0.15, 59.7], [-0.15, 61.4], 26.6)
    drum(yellow, -5.2, 62.2, 3.0, 0, 22.6, (a: number, l: number) => near(a, 2.6, 0.25) ? ([[4, 6], [8.9, 11.2], [13.6, 15.9], [19.2, 21]] as XY[]).map(([h0, h1]: XY) => ({ s: l / 2, w: 0.8, h0, h1, head: 'round', fr: 0.14, plain: true, dep: 0.2 })) : []); for (const h of [7.1, 12.3, 18.0]) collar(h === 12.3 ? red : stone, -5.2, 62.2, 3.0, h, h + 0.4, 0.12); collar(stone, -5.2, 62.2, 3.0, 22.2, 22.6, 0.3); cone(-5.2, 62.2, 3.4, 22.6, 28)
    // south arm
    const s: XY[] = [[-4.8, 14], [-4.8, 57], [-11, 57], [-12.8, 54.4], [-12.8, 14]], C5: XY[] = [...CELL, [13.3, 14.7], [16.6, 18.0]]
    walls(yellow, s, 0, 19.5, (i: number, F: Face) => i === 0 ? rows(F.L, detail ? 3.3 : 4, C5, detail ? 1.05 : 1.3, 4.4, 41) : i === 3 ? rows(F.L, detail ? 3.3 : 4, C5.slice(1), detail ? 1.05 : 1.3, 19, 36) : i === 4 ? null : []); band(stone, s, 19.1, 19.5, 0.3, [0, 1, 2, 3]); lid(slate, s, 19.5); if (detail) band(red, s, 12.2, 12.6, 0.06, [0, 3])
    // cross roof and the low corner
    const x: XY[] = [[-21.6, 42.9], [-5.6, 41.3], [-5.6, 47.5], [-18.0, 47.6]]
    walls(yellow, x, 0, 18, (i: number, F: Face) => i === 3 ? rows(F.L, 2.7, C5.slice(0, 4), 1.0, 0.5, F.L - 0.3) : i === 2 ? rows(F.L, 2.7, C5.slice(3), 1.0, 8.5, 12) : i === 0 ? rows(F.L, 3, C5.slice(3), 1.0, 0.5, 8) : []); band(stone, x, 17.6, 18, 0.3); hip(x, 0.3, 18, [-15, 44.8], [-6, 44.4], 21.6)
    const y: XY[] = [[-11.5, 46.9], [-11.5, 55.4], [-12.1, 55.4], [-18.1, 47.0]]; walls(yellow, y, 0, 10.2, (i: number, F: Face) => i === 2 ? rows(F.L, 2.8, CELL.slice(0, 2), 1.0) : i === 1 || i === 2 ? [] : null); lid(slate, y, 10.2); band(stone, y, 9.85, 10.21, 0.25, [2])
    // the long low range on the lane, with its new metal roof
    const b: XY[] = [[-21.2, 43.4], [-36.4, 23.0], [-29.8, 19.7], [-17.6, 36.2]]
    walls(yellow, b, 0, 13, (i: number, F: Face) => i === 0 ? rows(F.L, detail ? 2.9 : 3.4, CELL, 1.12, 0.6, F.L - 0.8) : i === 2 ? rows(F.L, detail ? 2.7 : 4, CELL, 1.0, 0.8, F.L - 0.5) : [])
    if (detail) { band(red, b, 5.6, 5.95, 0.06, [0]); band(red, b, 9.0, 9.35, 0.06, [0]) } band(stone, b, 2.5, 2.8, 0.15, [0])
    { const z = [14.1, 14.1, 15.0, 15.0], a = grow(b, 0.8), top = [14.25, 14.25, 15.05, 15.05]
      b.forEach((p: XY, i: number) => { const k = (i + 1) % 4, F = face(p, b[k]); flat(i === 2 ? win : slate, F, [[0, 13], [F.L, 13], [F.L, top[k]], [0, top[i]]], 0); const G2 = face(a[i], a[k]); flat(slate, G2, [[0, z[i]], [G2.L, z[k]], [G2.L, z[k] + 0.25], [0, z[i] + 0.25]], 0) })
      const F = face(b[0], b[1]), n = detail ? 14 : 5; for (let i = 0; i < n; i++) flat(win, F, rect(0.6 + ((F.L - 1.1) * i) / n, 0.45 + ((F.L - 1.1) * (i + 1)) / n, 13.15, 13.95), 0.06)
      const lo = a.map((p: XY, i: number) => v(p, z[i])), hi = a.map((p: XY, i: number) => v(p, z[i] + 0.25)); up(slate, hi[0], hi[1], hi[2], hi[3]); poly(slate, [lo[0], lo[1], lo[2]], [0, 0, -1]); poly(slate, [lo[0], lo[2], lo[3]], [0, 0, -1]) }
    // north arm: brick, a glazed storey set back, a thin roof
    const n: XY[] = [[-35.4, 14.4], [-15, 4.7], [-15, 12.6], [-36.2, 22.8], [-38.4, 19.5]], C4 = [...CELL, [13.3, 14.9]] as XY[]
    walls(yellow, n, 0, 17, (i: number, F: Face) => i === 0 ? rows(F.L, detail ? 2.7 : 4, C4, 1.0, 1, 17.5) : i === 2 ? rows(F.L, detail ? 2.7 : 4, C4.slice(3), 1.0, 5.5, 14) : i === 1 ? null : []); band(stone, n, 16.6, 17, 0.25, [0, 2, 3]); lid(slate, n, 17)
    const m = grow(n, -0.7); walls(win, m, 17, 19.6, (i: number) => (i === 1 ? null : [])); if (detail) for (const i of [0, 2]) { const F = face(m[i], m[(i + 1) % 5]); for (let k = 0.2; k < F.L; k += 1.5) fbox(slate, F, k - 0.05, k + 0.05, 17, 19.6, 0, 0.09, 'ktb') }
    band(slate, n, 19.6, 20, 0.5); lid(slate, grow(n, 0.5), 20); lid(slate, detail ? grow(n, 0.5) : n, 19.6, -1)
    // the round tower on the lane
    drum(yellow, -36.8, 17.4, 2.9, 0, 20.4, (a: number, l: number) => near(a, 3.14, 0.1) ? ([[1.2, 2.4], [4.6, 6.2], [8.6, 10.3], [12.4, 14.1], [17.6, 19.1]] as XY[]).map(([h0, h1]: XY) => ({ s: l / 2, w: 0.85, h0, h1, head: 'round', fr: 0.14, plain: true, dep: 0.2 })) : [], detail ? 14 : 8)
    for (const [h, d] of [[2.6, 0.14], [16.45, 0.22], [20.0, 0.3]] as XY[]) collar(stone, -36.8, 17.4, 2.9, h, h + 0.4, d, detail ? 14 : 8); if (detail) for (const h of [6.5, 15.4]) collar(red, -36.8, 17.4, 2.9, h, h + 0.55, 0.05, 14); cone(-36.8, 17.4, 3.25, 20.4, 26, detail ? 14 : 8)
    // the round hall in the middle
    const nh = detail ? 18 : 12
    drum(yellow, -11.7, 10.3, 8.2, 0, 23.4, (a: number, l: number, i: number) => { const e = i % 2 === 0 && (near(a, -0.95, 1.55) || near(a, -2.0, 0.6)); return [...(e ? [{ s: l / 2, w: 1.2, h0: 4, h1: 6.6, head: 'round' as const, fr: 0.18, plain: true, dep: 0.25 }, { s: l / 2, w: 1.2, h0: 9.5, h1: 12.6, head: 'round' as const, fr: 0.18, plain: true, dep: 0.25 }, { s: l / 2, w: 1.2, h0: 14.6, h1: 17.4, head: 'round' as const, fr: 0.18, plain: true, dep: 0.25 }] : []), { s: l / 2, w: 1.05, low: true, h0: 20.5, h1: 22.3, head: 'round' as const, fr: 0.14, plain: true, dep: 0.2 }] }, nh)
    for (const [h, d] of [[8.0, 0.1], [19.4, 0.2], [22.9, 0.4]] as XY[]) collar(stone, -11.7, 10.3, 8.2, h, h + 0.5, d, nh); if (detail) collar(red, -11.7, 10.3, 8.2, 18.4, 18.95, 0.05, nh)
    cone(-11.7, 10.3, 8.65, 23.4, 31.2, nh); if (detail) lathe(slate, -11.7, 10.3, [[0.5, 30.6], [0.5, 31.4], [0.05, 32]], 6, {})
    // glazed bridges across the yard
    for (const [a0, b0, w, z] of [[[-7.0, 4.54], [-0.6, -7.6], 1.7, 5.4], [[-5.4, 28.9], [6.6, 28.9], 1.8, 8.4], [[4, 61.6], [9.8, 61.6], 1.8, 8.4]] as [XY, XY, number, number][]) {
      const F = face(a0, b0), P = (s: number, d: number): XY => F.P(s, 0, d).slice(0, 2) as XY, q: XY[] = [P(0, w / 2), P(F.L, w / 2), P(F.L, -w / 2), P(0, -w / 2)]
      walls(slate, q, z, z + 3.1, (i: number) => (i % 2 ? null : [])); lid(slate, q, z, -1); lid(slate, q, z + 3.1)
      for (const i of [0, 2]) { const G2 = face(q[i], q[i + 1]); if (detail) for (let s = 0.3; s < G2.L - 1.2; s += 1.35) flat(win, G2, rect(s, s + 1.2, z + 0.9, z + 2.7), 0.06); else flat(win, G2, rect(0.3, G2.L - 0.3, z + 0.9, z + 2.7), 0.06) }
    }
  }
  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [S(yellow, finish('brick-yellow', 0xae9674)), S(red, finish('brick-red', 0x9c6153)), S(stone, finish('sandstone', 0xb2a693)), S(slate, finish('slate', 0x6c757d)), S(green, finish('copper-green', 0x6b9384)), S(win, PALETTE.window)]
}
await save('bremen-gerichtshaus', build)
