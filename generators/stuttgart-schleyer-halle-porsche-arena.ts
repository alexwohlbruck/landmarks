/**
 * Hanns-Martin-Schleyer-Halle (1983) and Porsche-Arena (2006), Stuttgart: two
 * halls joined above ground by the shared foyer block of 2006.
 *
 *   bun generators/stuttgart-schleyer-halle-porsche-arena.ts
 *     -> models/stuttgart-schleyer-halle-porsche-arena.glb and .detail.glb
 *
 * Frame: anchor 9.2271996, 48.7938099 (centroid of the OSM outline), bearing
 * 39.2. `u` runs along both halls toward the stadium (model east, compass
 * south-east), `v` across them (model north, compass north-east). Heights `h`
 * are metres above 219.39 m a.s.l., the datum the survey was read from; LIFT
 * turns them into y. The street on the Wasen side is at h 1; the forecourt in
 * front of the Porsche-Arena is a deck at h 7.
 *
 * Sources
 * - OSM (ODbL): way/1069653678 (outline over everything), 24169069 (Schleyer),
 *   1069797443 (arena roof), 1076312036 (upper Schleyer roof) and the parts
 *   listed in `replaces`: plan.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Schleyerhalle-West.jpg", "Hanns-Martin-Schleyer-Halle (Stuttgart).jpg",
 *   "Porsche-Arena-Eingang.jpg", "Porsche-Arena-Suedfront.jpg", Enslin, public domain (2007)
 *   "Porsche-Arena (Stuttgart, GER) 2021.jpg", Steffen Prößdorf, CC BY-SA 4.0 (entrance front)
 *   "Stadion 24092011 1.jpg", Zonk43, CC0 (both halls from the west)
 *   "Luftbild Daimlerstadion Schleyerhalle Porsche-Arena.jpg", JuergenL, public domain (air, from the north-west)
 *   "Stuttgart 2004 -Hanns-Martin-Schleyer-Halle- by-RaBoe 001.jpg", Raboe001, CC BY-SA 2.5 (from the north)
 *   "Antennen Porsche Arena30102016.JPG", Zonk43, CC BY-SA 3.0; "Antennen Porschearena23102016 1.JPG",
 *   Zonk43, CC BY 4.0 (sign by day and lit); "Antennen Schleyerhalle23102016 1.png", Zonk43, CC BY-SA 4.0
 *
 * Measured: every plan corner (OSM, DOP20) and every height (DOM1): the folded
 * roof (14 teeth of 6.25 m, valleys 21.9, ridges 24.4, gentle side south-west,
 * steep side north), the sloping skirt, the ten ribs a side at 12.55 m, the
 * arena roof's curve, the foyer skylight, the link canopy and the low wings.
 * Scaled from the 2021 photo by its cladding joints: the sign, the swoosh, the
 * display and the glazed ground floor (fascia from h 10.5). Position of the
 * sign along the front: from the 2011 photo, +-2 m.
 * Estimated: depth of the recessed ground floor (2.5 m), the sign on the
 * stadium end, sizes of the plant on the roofs, the canopy columns.
 * Plain because no photo shows them: the north-east front of the arena, the
 * walls of the north-west wing and of the low north-east block.
 *
 * The forecourt deck is part of the model because the map's terrain shows the
 * lower street there; without it the doors would hang 6 m over the ground.
 * Night: the PORSCHE letters glow orange-red and the swoosh white, as photographed;
 * the foyer glass is lit. The steep north sides of the folded roof stay dark.
 * Left out: turnstiles, flags, advertising, antennas, the word "Arena" in the low model,
 * the grass bank and stairs at the stadium end (ground), panel joints of the dark front.
 */
import { writeFileSync } from 'node:fs'
import { Pen, strokes, type Pt } from './lettering'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
type P3 = [number, number, number]
const LIFT = -0.56, FOOT = -LIFT

function build(detail: boolean) {
  const pale = new Part(), clad = new Part(), dark = new Part(), glass = new Part(), red = new Part(), white = new Part()
  const P = (p: P2, h: number): V3 => [p[0], p[1], h + LIFT]
  const Q = (p: P3): V3 => [p[0], p[1], p[2] + LIFT]
  const dist = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  const face = (p: Part, a: P2, b: P2, h0: number, h1: number) => { if (h1 - h0 > 1e-4) p.quad(P(a, h0), P(b, h0), P(b, h1), P(a, h1)) }

  /** Flat polygon at h, ear-clipped, facing up or down. Corners counter-clockwise. */
  const flat = (p: Part, poly: P2[], h: number, up = true) => {
    const q = poly.slice(), cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    while (q.length > 2) {
      let cut = false
      for (let i = 0; i < q.length; i++) {
        const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length], turn = cr(a, b, c)
        if (turn < -1e-9) continue
        if (turn > 1e-9 && q.some((s: P2) => s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0)) continue
        if (turn > 1e-9) { if (up) p.tri(P(a, h), P(b, h), P(c, h)); else p.tri(P(a, h), P(c, h), P(b, h)) }
        q.splice(i, 1); cut = true; break
      }
      if (!cut) throw new Error('flat: not a simple polygon')
    }
  }
  /** Upright prism: walls in one material, roof in another. */
  const prism = (poly: P2[], h0: number, h1: number, wall: Part, roof: Part | null = wall, bottom = false) => {
    poly.forEach((a: P2, i: number) => face(wall, a, poly[(i + 1) % poly.length], h0, h1))
    if (roof) flat(roof, poly, h1)
    if (bottom) flat(wall, poly, h0, false)
  }
  const rect = (u0: number, u1: number, v0: number, v1: number): P2[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
  /** Parapet: wall up to h1, roof surface at h1 - d inside a rim t wide. */
  const tray = (poly: P2[], h0: number, h1: number, d: number, t: number, wall: Part, roof: Part, rim: Part = wall) => {
    const n = poly.length
    const inn = poly.map((p: P2, i: number): P2 => {
      const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n], la = dist(a, p), lb = dist(p, b)
      const na: P2 = [-(p[1] - a[1]) / la, (p[0] - a[0]) / la], nb: P2 = [-(b[1] - p[1]) / lb, (b[0] - p[0]) / lb], k = 1 + na[0] * nb[0] + na[1] * nb[1]
      return [p[0] + (na[0] + nb[0]) * t / k, p[1] + (na[1] + nb[1]) * t / k]
    })
    poly.forEach((a: P2, i: number) => {
      const j = (i + 1) % n
      face(wall, a, poly[j], h0, h1)
      rim.quad(P(a, h1), P(poly[j], h1), P(inn[j], h1), P(inn[i], h1))
      face(rim, inn[j], inn[i], h1 - d, h1)
    })
    flat(roof, inn, h1 - d)
  }

  // ==== Schleyer hall ====================================================
  const CU = -35
  // outer edge of the skirt with its heights, counter-clockwise; the hall is symmetrical about v = 0
  const half: P3[] = [[31, 0, 19.2], [29.2, 14.6, 18.5], [27, 29.3, 15.3], [-3.6, 46.8, 15.4], [-67.2, 46.8, 15.4], [-96.7, 29.6, 15.2], [-99, 14.6, 18.5], [-101, 0, 19.2]]
  const outer: P3[] = [...half, ...half.slice(1, -1).reverse().map((p: P3): P3 => [p[0], -p[1], p[2]])]
  const inHalf: P3[] = [[22.2, 0, 19.3], [22.2, 14, 18.95], [22.2, 19.1, 18.7], [-3.4, 34.2, 18.5], [-65.1, 34.2, 18.5], [-91.5, 19.1, 18.7], [-91.5, 14, 18.95], [-91.5, 0, 19.3]]
  const inner: P3[] = [...inHalf, ...inHalf.slice(1, -1).reverse().map((p: P3): P3 => [p[0], -p[1], p[2]])]
  outer.forEach((a: P3, i: number) => {
    const j = (i + 1) % outer.length, b = outer[j], c = inner[j], d = inner[i]
    pale.quad(P([a[0], a[1]], FOOT), P([b[0], b[1]], FOOT), Q(b), Q(a))
    clad.quad(Q(a), Q(b), Q(c), Q(d))
  })

  // folded roof: profile across the teeth, t metres from the hall's centre toward model north-north-west
  const RIDGE = 24.4, VAL = 21.9, S = Math.sin(Math.PI / 6), C = Math.cos(Math.PI / 6), PITCH = 6.25, T0 = 0.3
  // the two edges along the teeth run at exactly 30 degrees
  const R: P2[] = [[22.2, 19.1], [-3.4, 34.2], [-65.1, 34.2], [-91.5, 18.96], [-91.5, -19.1], [-65.1, -34.2], [-3.4, -34.2], [22.2, -19.42]]
  const tOf = (p: P2) => -(p[0] - CU) * S + p[1] * C
  const prof = (t: number): number => {
    const k = Math.floor((t - T0) / PITCH), x = t - T0 - k * PITCH
    if (t < T0 - 7 * PITCH) return VAL + (t - T0 + 7 * PITCH) * 0.6
    if (t > T0 + 7 * PITCH) return VAL
    return x < 0.35 ? VAL : x < 4.1 ? VAL + (x - 0.35) / 3.75 * (RIDGE - VAL) : x < 5.9 ? RIDGE - (x - 4.1) / 1.8 * (RIDGE - VAL) : VAL
  }
  const breaks = new Set<number>()
  for (let k = -7; k <= 7; k++) for (const x of detail ? [-0.35, 0.35, 4.1] : [0, 4.1]) breaks.add(T0 + k * PITCH + x)
  for (const p of R) breaks.add(tOf(p))
  const tMax = tOf([-65.1, 34.2]), tMin = tOf([-3.4, -34.2])
  const ts = [...breaks].filter((t: number) => t >= tMin - 1e-6 && t <= tMax + 1e-6).sort((a: number, b: number) => a - b).filter((t: number, i: number, l: number[]) => i === 0 || t - l[i - 1] > 0.05)
  /** Ends of the line at t across the roof polygon set in by d: [toward -u, toward +u]. */
  const span = (t: number, d: number): [P2, P2] => {
    let lo = -1e9, hi = 1e9
    const o: P2 = [CU - t * S, t * C], dir: P2 = [C, S]
    R.forEach((a: P2, i: number) => {
      const b = R[(i + 1) % R.length], l = dist(a, b), n: P2 = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] // inward
      const den = dir[0] * n[0] + dir[1] * n[1], num = d - ((o[0] - a[0]) * n[0] + (o[1] - a[1]) * n[1])
      if (Math.abs(den) < 0.02) return // the two edges that run along the teeth
      if (den > 0) lo = Math.max(lo, num / den); else hi = Math.min(hi, num / den)
    })
    return [[o[0] + dir[0] * lo, o[1] + dir[1] * lo], [o[0] + dir[0] * hi, o[1] + dir[1] * hi]]
  }
  const LOW = 18.4
  const lines = ts.map((t: number) => {
    const h = detail || Math.abs(prof(t) - VAL) > 0.05 ? prof(t) : VAL, lean = Math.max(0, h - 20.6) * 0.55
    return { t, h, top: span(t, lean), base: span(t, 0) }
  })
  for (let i = 0; i < lines.length - 1; i++) {
    const a = lines[i], b = lines[i + 1]
    const steep = b.h < a.h - 0.3
    const [A0, A1, B0, B1] = [P(a.top[0], a.h), P(a.top[1], a.h), P(b.top[0], b.h), P(b.top[1], b.h)]
    const mid = (p: V3, q: V3): V3 => [p[0] + (q[0] - p[0]) * 0.58, p[1] + (q[1] - p[1]) * 0.58, p[2] + (q[2] - p[2]) * 0.58]
    const M0 = mid(A0, B0), M1 = mid(A1, B1)
    if (steep) { dark.quad(A0, A1, M1, M0); pale.quad(M0, M1, B1, B0) } // north lights in the upper part, sheet metal below them
    else pale.quad(A0, A1, B1, B0)
    if (b.h > RIDGE - 0.05) { // ridge capping: it draws the folds from the side where the steep faces hide
      const c = (p: V3, q: V3, f: number): V3 => [q[0] + (p[0] - q[0]) * f, q[1] + (p[1] - q[1]) * f, q[2] + (p[2] - q[2]) * f + 0.075]
      const f = (detail ? 0.55 : 0.8) / (b.t - a.t)
      const e0 = c(A0, B0, 0), e1 = c(A1, B1, 0), g0 = c(A0, B0, f), g1 = c(A1, B1, f), low = (p: V3): V3 => [p[0], p[1], p[2] - 0.075]
      clad.quad(g0, g1, e1, e0); clad.quad(low(e1), low(e0), e0, e1); clad.quad(low(g0), low(g1), g1, g0)
      clad.quad(low(e0), low(g0), g0, e0); clad.quad(low(g1), low(e1), e1, g1)
    }
    // gables, leaning in
    const a1 = P(a.base[1], LOW), b1 = P(b.base[1], LOW), a0 = P(a.base[0], LOW), b0 = P(b.base[0], LOW)
    clad.tri(a1, b1, B1); clad.tri(b0, a0, A0)
    if (steep) { clad.tri(a1, B1, M1); clad.tri(a1, M1, A1); clad.tri(b0, A0, M0); clad.tri(b0, M0, B0) } // meets the steep face at its colour change
    else { clad.tri(a1, B1, A1); clad.tri(b0, A0, B0) }
    if (steep && detail) { // frames of the north lights
      const len = dist(a.top[0], a.top[1]), n = Math.round(len / 6.3), dt = b.t - a.t, dh = b.h - a.h, l = Math.hypot(dt, dh), nn: V3 = [-S * -dh / l, C * -dh / l, dt / l]
      for (let k = 1; k < n; k++) {
        const c = (s: number, f: number): V3 => {
          const p0 = a.top[0], x = len * k / n + s
          const w: V3 = [p0[0] + C * x - S * dt * f, p0[1] + S * x + C * dt * f, a.h + dh * f + LIFT]
          return [w[0] + nn[0] * 0.058, w[1] + nn[1] * 0.058, w[2] + nn[2] * 0.058]
        }
        pale.quad(c(-0.12, 0.03), c(0.12, 0.03), c(0.12, 0.6), c(-0.12, 0.6))
      }
    }
  }
  { // the two ends that run along the teeth
    const f = lines[0], l = lines[lines.length - 1]
    clad.quad(P(f.base[0], LOW), P(f.base[1], LOW), P(f.top[1], f.h), P(f.top[0], f.h))
    clad.quad(P(l.base[1], LOW), P(l.base[0], LOW), P(l.top[0], l.h), P(l.top[1], l.h))
  }

  { // ring beam under the gables
    const n = R.length, off = (d: number) => R.map((p: P2, i: number): P2 => {
      const a = R[(i + n - 1) % n], b = R[(i + 1) % n], la = dist(a, p), lb = dist(p, b), na: P2 = [(p[1] - a[1]) / la, -(p[0] - a[0]) / la], nb: P2 = [(b[1] - p[1]) / lb, -(b[0] - p[0]) / lb], k = 1 + na[0] * nb[0] + na[1] * nb[1]
      return [p[0] + (na[0] + nb[0]) * d / k, p[1] + (na[1] + nb[1]) * d / k]
    }), o = off(0.45), m = off(-1.2)
    R.forEach((_: P2, i: number) => { const j = (i + 1) % n; face(pale, o[i], o[j], LOW - 0.3, 19.85); pale.quad(P(o[i], 19.85), P(o[j], 19.85), P(m[j], 19.85), P(m[i], 19.85)) })
  }

  // ribs: ten on each long side, all square to the hall's axis
  const edgeV = (poly: P3[], u: number): [number, number] => { // |v| and height on the +v side
    for (let i = 0; i < poly.length - 1; i++) {
      const a = poly[i], b = poly[i + 1]
      if (u <= a[0] + 1e-6 && u >= b[0] - 1e-6 && a[0] - b[0] > 1e-6) { const t = (a[0] - u) / (a[0] - b[0]); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] }
    }
    throw new Error('edgeV')
  }
  for (let k = 0; k < 10; k++) for (const s of [1, -1]) {
    const u = k === 0 ? -91 : k === 9 ? 21.6 : -91.55 + 12.57 * k, w = detail ? 0.5 : 0.6
    const [vo, ho] = edgeV(half, u), [vi, hi] = edgeV(inHalf, u)
    // profile in (|v|, h), counter-clockwise seen with v to the right
    const out = vo + 0.75, pr: P2[] = [[vi - 0.4, hi - 0.5], [vo - 0.6, FOOT], [vo + 0.35, FOOT], [out, ho - 0.6], [out, ho + 2.2], [vi - 0.4, hi + 0.55]]
    const at = (q: P2, d: number): V3 => [u + d, q[0] * s, q[1] + LIFT]
    const side = [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5]]
    for (const [a, b, c] of side) {
      const f = [pr[a], pr[b], pr[c]]
      const [p, q, r] = f.map((x: P2) => at(x, w)), [p2, q2, r2] = f.map((x: P2) => at(x, -w))
      if (s > 0) { pale.tri(p, q, r); pale.tri(p2, r2, q2) } else { pale.tri(p, r, q); pale.tri(p2, q2, r2) }
    }
    for (const [a, b] of [[2, 3], [3, 4], [4, 5], [5, 0]]) {
      const p = at(pr[a], -w), q = at(pr[b], -w), r = at(pr[b], w), t = at(pr[a], w)
      if (s > 0) pale.quad(p, q, r, t); else pale.quad(t, r, q, p)
    }
  }
  // two raised daylight boxes on the Wasen side
  const skirtH = (v: number) => 18.5 - (Math.abs(v) - 34.2) / 12.6 * 3.1
  for (const u0 of [-66.4, -16.1]) {
    const a = u0 + 2.2, b = u0 + 10.4, v1 = -42.6, v0 = -34.6, H = 18.35
    const t0: V3 = [a, v0, H + LIFT + 0.4], t1: V3 = [b, v0, H + LIFT + 0.4], f0: V3 = [a + 0.8, v1 + 0.9, H + LIFT], f1: V3 = [b - 0.8, v1 + 0.9, H + LIFT]
    const g0 = P([a, v1], skirtH(v1) - 0.05), g1 = P([b, v1], skirtH(v1) - 0.05), k0 = P([a, v0], 18.2), k1 = P([b, v0], 18.2)
    clad.quad(f0, f1, t1, t0); dark.quad(g0, g1, f1, f0)
    pale.tri(k0, g0, f0); pale.tri(k0, f0, t0); pale.tri(k1, f1, g1); pale.tri(k1, t1, f1)
  }
  if (detail) for (let k = 0; k < 9; k++) for (const s of [1, -1]) { // vents, one to a bay
    if (s < 0 && (k === 2 || k === 6)) continue
    const u = -91.55 + 12.57 * (k + 0.5) + (k === 0 ? 0.6 : 0), [vo, ho] = edgeV(half, u), [vi, hi] = edgeV(inHalf, u), v = (vo + vi) / 2 * s, h = (ho + hi) / 2
    prism(rect(u - 0.6, u + 0.6, v - 0.6, v + 0.6), h - 0.6, h + 0.85, pale)
  }

  if (detail) for (let k = 0; k < 9; k++) for (const s of [1, -1]) for (const f of [0.31, 0.69]) { // sheet joints of skirt and wall
    const u = -91.55 + 12.57 * (k + f) + (k === 0 ? 0.3 : 0), [vo, ho] = edgeV(half, u)
    if (!(s < 0 && (k === 2 || k === 6))) {
      const at = (x: number, v: number, h: number) => P([x, v * s], h + 0.058)
      const slope = (x: number): [number, number, number, number] => { const [a, b] = edgeV(half, x), [c, d] = edgeV(inHalf, x); return [a - 0.02, b, c + 0.5, d - 0.5 * (d - b) / (a - c)] }
      const [a, b, c, d] = slope(u - 0.09), [a2, b2, c2, d2] = slope(u + 0.09)
      if (s > 0) pale.quad(at(u + 0.09, a2, b2), at(u - 0.09, a, b), at(u - 0.09, c, d), at(u + 0.09, c2, d2)); else pale.quad(at(u - 0.09, a, b), at(u + 0.09, a2, b2), at(u + 0.09, c2, d2), at(u - 0.09, c, d))
    }
    prism(s > 0 ? rect(u - 0.08, u + 0.08, vo - 0.12, vo + 0.1) : rect(u - 0.08, u + 0.08, -vo - 0.1, -vo + 0.12), FOOT, ho - 0.1, clad)
  }

  // low strips against the hall
  prism([[-95.6, 30], [-67.6, 46], [-70.4, 49.8], [-97.5, 34.4]], FOOT, 11.6, clad, pale)
  prism([[-95.4, -30], [-98.6, -35.1], [-71.7, -51.3], [-68.2, -45.9]], FOOT, 11.6, clad, pale)
  prism(rect(-66.2, -3.4, 46.3, 51), FOOT, 15.1, clad, pale)
  prism([[4.3, 41.6], [27.3, 28.4], [26.4, 38.6], [24.3, 48.5], [4.3, 48.5]], FOOT, 11.7, clad, pale)
  // plant on the north-east side: the metal-clad box that carries the aerials, and the stair head
  prism(rect(-26.6, -20.8, 50.2, 56.6), FOOT, 19.6, clad, pale)
  prism(rect(-47.5, -44.7, 49, 54.2), FOOT, 18.6, clad, pale)

  // ==== low north-east block and terrace ==================================
  prism([[-44.6, 50.5], [-12, 50.5], [-6.3, 50.5], [-6.3, 82.8], [-13.1, 82.7], [-44.6, 64.6]], FOOT, 7.2, clad, pale)
  tray([[-39.1, 50.7], [-12, 50.7], [-12, 76.8], [-19.5, 76.9], [-39, 65.5]], 7, 11.4, 0.5, 0.4, clad, dark, pale)
  prism([[-6.4, 45], [4.2, 41], [4.2, 60.7], [-0.2, 60.7], [0, 88.5], [-6.6, 88.7]], FOOT, 3.7, clad, pale)
  prism(rect(-26, -17.2, 57.5, 67.8), 10.6, 13.6, clad, pale)

  // ==== north-west wing and link canopy ===================================
  { // low pitched wing, falling from a ridge at v = -34 to both sides
    const w: P2[] = [[-174, -49.2], [-126.5, -45], [-131.4, -4.6], [-138.8, -2.6], [-176.7, -23.4]], top = (p: P2) => p[1] > -34 ? 10.4 - (p[1] + 34) * 0.142 : 10.4 + (p[1] + 34) * 0.165
    const r0: P2 = [-175.4, -34], r1: P2 = [-127.85, -34]
    const ring: P2[] = [w[0], w[1], r1, w[2], w[3], w[4], r0]
    ring.forEach((a: P2, i: number) => { const b = ring[(i + 1) % ring.length]; clad.quad(P(a, FOOT), P(b, FOOT), P(b, top(b)), P(a, top(a))) })
    const T = (p: P2) => P(p, top(p))
    pale.quad(T(w[0]), T(w[1]), T(r1), T(r0))
    pale.tri(T(r0), T(r1), T(w[2])); pale.tri(T(r0), T(w[2]), T(w[3])); pale.tri(T(r0), T(w[3]), T(w[4]))
    // ridge light
    glass.quad(P([-175, -34.7], 10.36), P([-128.2, -34.7], 10.36), P([-128.2, -34], 10.75), P([-175, -34], 10.75))
    glass.quad(P([-175, -34], 10.75), P([-128.2, -34], 10.75), P([-128.2, -33.3], 10.36), P([-175, -33.3], 10.36))
    glass.tri(P([-128.2, -34.7], 10.36), P([-128.2, -33.3], 10.36), P([-128.2, -34], 10.75)); glass.tri(P([-175, -33.3], 10.36), P([-175, -34.7], 10.36), P([-175, -34], 10.75))
  }
  const can: P2[] = [[-126, -53], [-106.9, -50.9], [-106.9, 13], [-112.5, 10], [-131.8, -0.5], [-129.5, -22]]
  tray(can, 11.7, 13.35, 0.35, 0.6, pale, dark)
  flat(pale, can, 11.7, false)
  prism([[-123.5, -44], [-109.4, -44], [-109.4, 5.5], [-126.8, -3], [-125.6, -22]], FOOT, 11.8, glass, null)
  for (const [u, v] of [[-122.6, -50.4], [-110, -49], [-108.4, 8.6], [-119, 3.8], [-108.4, -20], [-108.4, -34]] as P2[]) prism(rect(u - 0.4, u + 0.4, v - 0.4, v + 0.4), FOOT, 11.8, pale, null)
  if (detail) { // mullions of the glazed hall under the canopy
    const g: P2[] = [[-126.8, -3], [-125.6, -22], [-123.5, -44], [-109.4, -44], [-109.4, 5.5], [-126.8, -3]]
    for (let i = 0; i < g.length - 1; i++) {
      const a = g[i], b = g[i + 1], l = dist(a, b), d: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], o: P2 = [d[1] * 0.058, -d[0] * 0.058], m = Math.round(l / 2.6)
      const c = (t: number): P2 => [a[0] + d[0] * t + o[0], a[1] + d[1] * t + o[1]]
      for (let k = 1; k < m; k++) face(pale, c(l * k / m - 0.08), c(l * k / m + 0.08), FOOT, 11.7)
      face(pale, c(0.1), c(l - 0.1), 6, 6.2)
    }
  }
  if (detail) for (const [u0, u1, v0, v1] of [[-111.6, -110.4, -46, 6], [-115.2, -114, -44.5, -4.5], [-130, -115.2, -11.4, -10.2]] as [number, number, number, number][]) prism(rect(u0, u1, v0, v1), 12.9, 14.6, pale)
  // glazed passage from the canopy to the hall
  prism([[-107.2, -30.6], [-96.3, -29.2], [-100.6, 0], [-100.2, 4.6], [-107.2, 5.6]], FOOT, 11.2, glass, pale)

  // ==== foyer and Porsche-Arena ===========================================
  const U0 = 27.4, U1 = 155.3, V0 = -38.5, V1 = 38, DECK = 7, SOF = 10.5, TOP = 16.75, SET = 2.5
  // the shell: west side follows the hall, three metres of joint between them
  const west: P2[] = [[U0, V1], [29.6, 28.5], [32.8, 0], [29.6, -28.5]]
  const shell: P2[] = [[U0, V0], [U1, V0], [U1, V1], ...west]
  tray(shell, SOF, TOP, 0.35, 0.45, dark, pale)
  // joint: a low roof between the two halls
  flat(dark, [[25.6, -29.9], [26.6, -31], [29.6, -28.5], [32.8, 0], [29.6, 28.5], [26.6, 31], [25.6, 29.9], [30.6, 0]], 13.4)
  for (const [a, b] of [[[25.6, -29.9], [26.6, -31]], [[26.6, -31], [29.6, -28.5]], [[29.6, 28.5], [26.6, 31]], [[26.6, 31], [25.6, 29.9]]] as [P2, P2][]) face(dark, a, b, FOOT, 13.4)
  // recessed glass on the forecourt and the stadium end, plain walls behind and to the north
  const W0: P2 = [27.95, V0 + SET], W1: P2 = [U1 - SET, V0 + SET], W2: P2 = [U1 - SET, V1 - 0.3]
  face(glass, W0, W1, DECK, SOF); face(glass, W1, W2, DECK, SOF)
  flat(dark, [[U0, V0], [U1, V0], [U1, V1], [U1 - SET, V1], [U1 - SET, V0 + SET], [27.95, V0 + SET]], SOF, false)
  flat(pale, [[U0, V0], [U1, V0], [U1, V1], [U1 - SET, V1], [U1 - SET, V0 + SET], [27.95, V0 + SET]], DECK)
  face(pale, [U0, V0], [U1, V0], FOOT, DECK); face(pale, [U1, V0], [U1, V1], FOOT, DECK)
  face(clad, [U1, V1], [U0, V1], FOOT, SOF)
  face(clad, [U1, V1 - 0.3], [U1, V1], DECK, SOF); face(clad, [U1 - SET, V1 - 0.3], [U1, V1 - 0.3], DECK, SOF)
  west.forEach((a: P2, i: number) => { if (i < west.length) face(clad, a, west[i + 1] ?? [U0, V0], FOOT, SOF) })
  prism([[U0, V0], [28.7, V0], [28.7, V0 + SET + 0.1], [27.97, V0 + SET + 0.1]], DECK, SOF, clad, null) // west end of the recess
  // solid bays: the cafe wall right of the doors, the dark cores along the stadium end
  prism(rect(64, 72.8, V0 + 0.9, V0 + SET + 0.2), DECK, SOF, pale, null)
  for (const v of [-17, 3, 23]) prism(rect(U1 - SET - 0.2, U1 - 1.2, v - 1.6, v + 1.6), DECK, SOF, dark, null)
  prism(rect(98, 101, V0 + 1.2, V0 + SET + 0.2), DECK, SOF, dark, null); prism(rect(126, 129, V0 + 1.2, V0 + SET + 0.2), DECK, SOF, dark, null)
  if (detail) {
    const bar = (a: P2, b: P2, h0: number, h1: number) => face(dark, a, b, h0, h1)
    const y = V0 + SET - 0.058, x = U1 - SET + 0.058
    for (let u = 30; u < 152; u += 2.6) if (!(u > 63.5 && u < 73.5) && !(u > 97.5 && u < 101.5) && !(u > 125.5 && u < 129.5)) bar([u - 0.08, y], [u + 0.08, y], DECK, SOF)
    for (let v = -34; v < 37; v += 2.6) if (![-17, 3, 23].some((c: number) => Math.abs(v - c) < 1.9)) bar([x, v - 0.08], [x, v + 0.08], DECK, SOF)
    for (let k = 0; k < 6; k++) { const u = 42.4 + 3 * k; bar([u, y], [u + 2.4, y], DECK + 2.3, DECK + 2.5) } // the numbered doors
  }

  // forecourt deck, and the canopy over its west end in front of the Schleyer hall
  prism([[1.2, -49.5], [137, -49.5], [137, V0], [U0, V0], [U0, -31], [26.8, -29.6], [1.2, -44.4]], FOOT, DECK, clad, pale)
  { // stair down from its stadium end
    const n = detail ? 12 : 5, u0 = 136.9, run = 16.5 / n, drop = 4.9 / n
    for (let k = 0; k < n; k++) prism(rect(k ? u0 + run * k : u0, u0 + run * (k + 1), -49.3, V0 + 0.1), FOOT, DECK - drop * (k + 1), clad, pale)
    if (detail) { // railing along the deck
      const v = -49.3, a = 27, b = 136.6, m = 44
      prism(rect(a, b, v - 0.05, v + 0.05), DECK + 1, DECK + 1.1, dark, dark, true)
      prism(rect(a, b, v - 0.04, v + 0.04), DECK + 0.5, DECK + 0.57, dark, dark, true)
      for (let k = 0; k <= m; k++) { const u = a + 0.05 + (b - a - 0.1) * k / m; prism(rect(u - 0.05, u + 0.05, v - 0.045, v + 0.045), DECK, DECK + 1.05, dark, null) }
    }
  }
  const cn: P2[] = [[1.2, -49.5], [24.6, -48.9], [26, -38.2], [26.7, -29.8], [1.2, -44.4]]
  prism(cn, 10.7, 11.7, pale, pale, true)
  for (const [u, v] of [[3, -48.4], [13.5, -48.1], [23.6, -47.8]] as P2[]) prism(rect(u - 0.3, u + 0.3, v - 0.3, v + 0.3), DECK, 10.8, pale, null)
  { // doors of the Schleyer hall under it, just off the hall's wall
    const a: P2 = [0.5, -44.46], b: P2 = [26.2, -29.76], l = dist(a, b), n: P2 = [(b[1] - a[1]) / l * 0.058, -(b[0] - a[0]) / l * 0.058]
    const c = (t: number): P2 => [a[0] + (b[0] - a[0]) * t + n[0], a[1] + (b[1] - a[1]) * t + n[1]]
    for (const [s, e] of [[0.06, 0.27], [0.33, 0.6], [0.69, 0.96]]) face(glass, c(s), c(e), DECK, 10.4)
  }

  // arena roof: a shallow vault with glazing along the forecourt side
  const A0 = 62.9, A1 = 145.1, VR = 33.6, N = detail ? 14 : 8
  const arc = (v: number) => 22 - 3.2 * (v / 33.5) ** 2
  for (let i = 0; i < N; i++) {
    const a = -VR + 2 * VR * i / N, b = -VR + 2 * VR * (i + 1) / N
    pale.quad(P([A0, a], arc(a)), P([A1, a], arc(a)), P([A1, b], arc(b)), P([A0, b], arc(b)))
    pale.quad(P([A1, a], 16.2), P([A1, b], 16.2), P([A1, b], arc(b)), P([A1, a], arc(a)))
    pale.quad(P([A0, b], 16.2), P([A0, a], 16.2), P([A0, a], arc(a)), P([A0, b], arc(b)))
  }
  face(pale, [A0, -VR], [A1, -VR], 16.2, arc(VR)); face(pale, [A1, VR], [A0, VR], 16.2, arc(VR))
  for (let k = 0; k < (detail ? 13 : 1); k++) {
    const w = (A1 - 66) / (detail ? 13 : 1)
    face(glass, [66 + w * k + (detail ? 0.2 : 0), -VR - 0.058], [66 + w * (k + 1) - (detail ? 0.2 : 0.4), -VR - 0.058], 16.9, 18.45)
  }
  for (const u of [74, 88.7, 103.6, 118.6, 133.6]) for (const v of [14, -14]) prism(rect(u - 3.6, u + 3.6, v - 1.3, v + 1.3), 21, 22.3, pale, detail ? dark : pale)
  if (detail) for (let k = 1; k < 22; k++) { // standing seams of the arena roof, clear of the vents
    const u = A0 + (A1 - A0) * k / 22
    for (let i = 0; i < N; i++) {
      const a = -VR + 2 * VR * i / N, b = -VR + 2 * VR * (i + 1) / N
      if ([74, 88.7, 103.6, 118.6, 133.6].some((c: number) => Math.abs(u - c) < 3.8) && Math.max(a, -b) < 15.5 && Math.min(Math.abs(a), Math.abs(b)) < 15.5 && Math.max(Math.abs(a), Math.abs(b)) > 12.5) continue
      clad.quad(P([u - 0.07, a], arc(a) + 0.058), P([u + 0.07, a], arc(a) + 0.058), P([u + 0.07, b], arc(b) + 0.058), P([u - 0.07, b], arc(b) + 0.058))
    }
  }
  // foyer skylight
  prism(rect(43.9, 50.6, -19.2, 20), 16.2, 17.3, pale, dark)
  if (detail) for (let k = 1; k < 13; k++) { const v = -19.2 + 39.2 * k / 13; pale.quad(P([43.9, v - 0.1], 17.358), P([50.6, v - 0.1], 17.358), P([50.6, v + 0.1], 17.358), P([43.9, v + 0.1], 17.358)) }
  // plant
  const plant: [number, number, number, number, number][] = [[35, 39.6, 3, 19.5, 20.2], [35, 39.6, -20, -3, 20.2], [149.4, 152, 2.6, 13.4, 18.2], [149.4, 152, -12.6, -1.8, 18.2]]
  if (detail) plant.push([51, 57.5, 22.4, 27, 18.4], [50, 56, 28, 31.4, 18], [48.6, 54, 32.4, 35.6, 18.2], [31.5, 38, 24, 28.6, 18.6], [49, 58.5, -31.4, -28.8, 18.2], [56.4, 58.8, -35.4, -31.6, 17.6], [32, 38, -27.6, -25.6, 17.8], [148.4, 150.8, 29.4, 32, 17.6], [148.4, 150.8, -32, -29.4, 17.6])
  for (const [a, b, c, d, h] of plant) prism(rect(a, b, c, d), 16.2, h, clad, pale)
  if (detail) {
    for (const v of [12, 5, -5, -12]) prism(rect(28.6, 35.2, v - 0.75, v + 0.75), 15.4, 17, pale, pale, true) // ducts across the joint
    for (const [u, v] of [[33, 34], [39.5, 34.4], [46, 34.2], [33, -34], [39.5, -34], [46, -34]] as P2[]) prism(rect(u - 0.8, u + 0.8, v - 0.8, v + 0.8), 16.2, 17.5, pale)
  }

  // strip windows in the cladding
  const strip = (at: (s: number, z: number, d: number) => V3, s0: number, s1: number, z0: number, z1: number, d = 0.058, p: Part = glass) => p.quad(at(s0, z0, d), at(s1, z0, d), at(s1, z1, d), at(s0, z1, d))
  const front = (s: number, z: number, d: number): V3 => [s, V0 - d, SOF + z + LIFT]
  const end = (s: number, z: number, d: number): V3 => [U1 + d, s, SOF + z + LIFT]
  strip(front, 80, 150, 1.6, 2.5); strip(end, -9, 30, 1.7, 2.6)

  // ---- the sign: swoosh, display, PORSCHE, Arena ----------------------------
  // traced from the 2021 photo, metres along the front from the swoosh's tip and above the soffit
  const body: P2[] = [[0, 5.4], [3, 4.5], [5.2, 3.87], [9.4, 3.77], [15.2, 3.85], [22.7, 3.63], [25.4, 3.42], [27.2, 3.18], [27.9, 2.95], [28, 2.72], [27.4, 2.5], [25.4, 2.25], [22.7, 2.05], [15.2, 1.6], [14.1, 1.35], [18, 1.35], [22.7, 1.5], [25.7, 1.85], [28.1, 2.3], [29.6, 2.72], [30.8, 3.2], [31.5, 3.65], [31.8, 4.08], [31.65, 4.45], [31, 4.77], [29.8, 5.05], [28.1, 5.3], [24.2, 5.58], [19.8, 5.75], [9.4, 5.85], [4, 5.65]]
  const swoosh = (at: (s: number, z: number, d: number) => V3) => {
    const D = 0.3, q = body.map((p: P2) => p), cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    body.forEach((a: P2, i: number) => { const b = body[(i + 1) % body.length]; white.quad(at(a[0], a[1], 0), at(b[0], b[1], 0), at(b[0], b[1], D), at(a[0], a[1], D)) })
    while (q.length > 2) {
      const i = q.findIndex((b: P2, k: number) => { const a = q[(k + q.length - 1) % q.length], c = q[(k + 1) % q.length]; return cr(a, b, c) > 0 && !q.some((s: P2) => s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0) })
      if (i < 0) throw new Error('swoosh')
      const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length]
      white.tri(at(a[0], a[1], D), at(b[0], b[1], D), at(c[0], c[1], D)); q.splice(i, 1)
    }
    if (detail) for (const [z, s0, s1] of [[5.25, 4.4, 28], [4.85, 5.4, 29.4], [4.35, 6.8, 29.6]]) // the dark grooves
      for (let k = 0; k < 6; k++) { const f = (n: number): P2 => { const s = s0 + (s1 - s0) * n / 6; return [s, z + 0.28 * Math.sin(Math.PI * n / 6) - 0.45 * (n / 6) ** 3] }, a = f(k), b = f(k + 1); dark.quad(at(a[0], a[1], D + 0.058), at(b[0], b[1], D + 0.058), at(b[0], b[1] + 0.12, D + 0.058), at(a[0], a[1] + 0.12, D + 0.058)) }
  }
  // the wordmark's wide squared letters as centre-lines; cap height 1, corners rounded
  const word = (): { paths: Pt[][]; len: number } => {
    const r = 0.2, n = detail ? 3 : 2, all: Pt[][] = [], K = 0.125, T = 1 - K, M = 0.5
    let x = 0
    const put = (w: number, f: (p: Pen) => void) => { const p = new Pen(); f(p); p.translate(x + K); all.push(...p.paths); x += w + 2 * K + 0.2 }
    const W = 1.42
    put(W, (p: Pen) => p.moveTo([0, 0]).lineTo([0, T]).lineTo([W - r, T]).quadTo([W, T], [W, T - r], n).lineTo([W, 0.38 + r]).quadTo([W, 0.38], [W - r, 0.38], n).lineTo([0, 0.38]))
    put(W, (p: Pen) => p.moveTo([r, K]).lineTo([W - r, K]).quadTo([W, K], [W, K + r], n).lineTo([W, T - r]).quadTo([W, T], [W - r, T], n).lineTo([r, T]).quadTo([0, T], [0, T - r], n).lineTo([0, K + r]).quadTo([0, K], [r, K], n))
    put(W, (p: Pen) => { p.moveTo([0, 0]).lineTo([0, T]).lineTo([W - r, T]).quadTo([W, T], [W, T - r], n).lineTo([W, 0.42 + r]).quadTo([W, 0.42], [W - r, 0.42], n).lineTo([0, 0.42]); p.moveTo([W - 0.45, 0.42]).lineTo([W, 0]) })
    put(W, (p: Pen) => p.moveTo([W, T]).lineTo([r, T]).quadTo([0, T], [0, T - r * 0.9], n).quadTo([0, M], [r, M], n).lineTo([W - r, M]).quadTo([W, M], [W, M - r * 0.9], n).quadTo([W, K], [W - r, K], n).lineTo([0, K]))
    put(W - 0.1, (p: Pen) => p.moveTo([W - 0.1, T]).lineTo([r, T]).quadTo([0, T], [0, T - r], n).lineTo([0, K + r]).quadTo([0, K], [r, K], n).lineTo([W - 0.1, K]))
    put(W - 0.1, (p: Pen) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([W - 0.1, 0]).lineTo([W - 0.1, 1]); p.moveTo([0, M]).lineTo([W - 0.1, M]) })
    put(W - 0.15, (p: Pen) => { p.moveTo([W - 0.15, T]).lineTo([0, T]).lineTo([0, K]).lineTo([W - 0.15, K]); p.moveTo([0, M]).lineTo([W - 0.2, M]) })
    const len = x - 0.2
    return { paths: all, len }
  }
  const porsche = (at: (s: number, z: number, d: number) => V3, s0: number, len: number, z0: number, cap: number, d0: number, back: boolean, depth = 0.35) => {
    const w0 = word()
    strokes(red, w0.paths, { width: 0.22, depth, back, place: (u: number, v: number, w: number) => at(s0 + u * len / w0.len, z0 + v * cap, d0 + w) })
  }
  const script = (at: (s: number, z: number, d: number) => V3, s0: number, z0: number, k: number) => { // "Arena", a connected brush script
    const p = new Pen()
    p.moveTo([-0.75, 0]).lineTo([0.95, 1.8]).lineTo([1.05, 0])
    p.moveTo([-1.3, 0.62]).lineTo([1.45, 0.62])
    p.moveTo([1.75, 0]).lineTo([1.9, 0.8]).quadTo([2.1, 0.95], [2.45, 0.85], 3)
    p.moveTo([2.65, 0.45]).lineTo([3.35, 0.6]).quadTo([3.3, 0.95], [2.95, 0.88], 3).quadTo([2.55, 0.6], [2.75, 0.15], 3).quadTo([3.1, -0.05], [3.6, 0.2], 3)
    p.moveTo([3.95, 0]).lineTo([4.05, 0.85]); p.moveTo([4, 0.5]).quadTo([4.4, 1], [4.75, 0.8], 3).lineTo([4.75, 0])
    p.moveTo([6.05, 0.85]).quadTo([5.3, 1], [5.2, 0.4], 3).quadTo([5.3, -0.1], [6, 0.35], 3); p.moveTo([6.1, 0.9]).lineTo([6.05, 0.1]).lineTo([6.5, 0.1])
    strokes(white, p.paths, { width: 0.2, depth: 0.4, place: (u: number, v: number, w: number) => at(s0 + u * k, z0 + v * k - u * k * 0.02, w) })
  }
  const F = (s: number, z: number, d: number): V3 => front(45 + s, z, d)
  swoosh(F)
  { // the display: a dark screen in a thin raised frame, so it reads against the equally dark panels
    const [a, b, c, d, D] = [3.2, 14.5, 1.85, 3.45, 0.2]
    strip(F, a, b, c, d, D, clad); strip(F, a + 0.14, b - 0.14, c + 0.14, d - 0.14, D + 0.058, dark)
    clad.quad(F(a, c, 0), F(b, c, 0), F(b, c, D), F(a, c, D)); clad.quad(F(b, d, 0), F(a, d, 0), F(a, d, D), F(b, d, D))
    clad.quad(F(a, d, 0), F(a, c, 0), F(a, c, D), F(a, d, D)); clad.quad(F(b, c, 0), F(b, d, 0), F(b, d, D), F(b, c, D))
  }
  if (detail) script(F, 18.3, 2.35, 1.12)
  // letters stand on the roof edge on a light frame
  porsche(F, 2.1, 21.2, 6.75, 1.65, -0.5, true)
  for (let k = 0; k < (detail ? 9 : 5); k++) { const s = 45 + 2.9 + 19.6 * k / (detail ? 8 : 4); prism(rect(s - 0.09, s + 0.09, V0 + 0.6, V0 + 0.8), TOP - 0.45, 18.4, pale) }
  prism(rect(47.2, 68.2, V0 + 0.47, V0 + 0.66), 17.38, 17.56, pale, pale, true)
  // the smaller sign on the stadium end
  const E = (s: number, z: number, d: number): V3 => end(-35.6 + s * 0.78, z * 0.78 + 0.35, d)
  swoosh(E)
  if (detail) script(E, 18.3, 2.35, 1.12)
  porsche((s: number, z: number, d: number): V3 => end(-35.6 + s, z, d), 0.4, 16.4, 4.75, 1.3, 0, false, 0.62)

  return writeGlb('stuttgart-schleyer-halle-porsche-arena', [
    { part: pale, material: finish('hall-pale-metal', 0xdedcd5) },
    { part: clad, material: finish('hall-cladding', 0xc3bdb0) },
    { part: dark, material: finish('arena-panels', 0x6d7179) },
    { part: glass, material: PALETTE.window },
    { part: red, material: finish('neon-porsche', 0xd2403a) },
    { part: white, material: finish('neon-swoosh', 0xe6e4de) },
  ])
}

for (const detail of [false, true]) writeFileSync(new URL(`../models/stuttgart-schleyer-halle-porsche-arena${detail ? '.detail' : ''}.glb`, import.meta.url), build(detail))
