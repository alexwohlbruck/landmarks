/**
 * Leuchtturm Friedrichsort in the Kiel Fjord (1971): original procedural geometry, CC0-1.0.
 *
 * Frame: x east, y north, z up, metres; the tower's axis is the origin. True bearings below run clockwise from north.
 *
 * Published: 31.7 m high (OSM; de.wikipedia "Leuchtturm Friedrichsort"), built 1965 to 1971, shaft sheathed in aluminium in 1990.
 * Measured: axis from the state LoD2 model, whose flat roof is 31.5 m above the ground. All other heights and widths from Diego Delso's
 *   telephoto DD 28 (2019), scaled by the published height (39 px to the metre; the drums' edges are read at the axis, where the
 *   scale holds). That gives a base drum 10.0 m and a head 6.1 m across; the orthophoto shows 10.5 m and 6.2 m.
 *   Bearings of windows, doors, fins, floodlights and aerials from DD 28 (seen from 129 degrees) and Matthias Suessen's 2023 photo
 *   from the beach (245 degrees), each fixed by the stump of the old lighthouse and the landing stage.
 * Published 3.5 m for the shaft is taken as the concrete inside the sheathing; the photo shows 3.85 m outside.
 * Estimated: the depth of the foot behind its fins, the lantern's inside, the aerials' fittings. Isderion's 2009 photo from the north-west (293 degrees)
 *   confirms the spacing: six windows and six fins below, four windows above. Only the north-east side is in no photo.
 * Night: the shaft is floodlit from the drum's roof and the lantern shines, as in Suessen's 2023 night photo.
 * Left out: the island (the map draws it as land, 2.3 m above the sea, so the tower does not stand in water), its quay wall, the
 *   stump of the old lighthouse, the landing stage and the round fence, which all stand apart from the tower.
 *
 * Photos (Wikimedia Commons), for proportions and colours only; the full list is in the placement's references:
 *   Faro Friedrichsort, Kiel, Alemania, 2019-08-30, DD 24, 27, 28 - Diego Delso, CC BY-SA 4.0
 *   Leuchtturm Friedrichsortmsu-2023 and Sonnenwende Nacht 2023 - Matthias Suessen, CC BY-SA 4.0
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (LoD2, DGM1, DOP20).
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const G = 0.3 // the drawn ground at the foot
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mid = (q: V3[]): V3 => q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
/** A point `r` from the axis on bearing `b` degrees, `s` to the right of it as seen from outside. */
const at = (b: number, r: number, z: number, s = 0): V3 => { const a = (b * Math.PI) / 180; return [r * Math.sin(a) - s * Math.cos(a), r * Math.cos(a) + s * Math.sin(a), z] }
const away = (b: number): V3 => at(b, 1, 0)
function face(p: Part, q: V3[], out: V3, n?: V3[]) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) c = plus(c, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  const f = dot(c, out) < 0, w = f ? [...q].reverse() : q, m = n && (f ? [...n].reverse() : n)
  for (let i = 1; i + 1 < w.length; i++) {
    if (len(cross(sub(w[i], w[0]), sub(w[i + 1], w[0]))) < 1e-7) continue
    p.tri(w[0], w[i], w[i + 1], undefined, undefined, undefined, m && [m[0], m[i], m[i + 1]])
  }
}
function rod(p: Part, a: V3, b: V3, r: number, n = 4) {
  const d = unit(sub(b, a)), u = unit(cross(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), w = cross(d, u)
  const ring = (o: V3) => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) / n) * 2 * Math.PI; return plus(plus(o, u, Math.cos(t) * r * 1.2), w, Math.sin(t) * r * 1.2) })
  const A = ring(a), B = ring(b)
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; face(p, [A[i], A[j], B[j], B[i]], sub(mid([A[i], A[j]]), a)) }
  face(p, A, sub(a, b)); face(p, B, d)
}
/** A box on bearing `b`: from r0 to r1 out, s0 to s1 across, z0 to z1 up. */
function box(p: Part, b: number, r0: number, r1: number, s0: number, s1: number, z0: number, z1: number) {
  const c = [z0, z1].map((z) => [at(b, r0, z, s0), at(b, r1, z, s0), at(b, r1, z, s1), at(b, r0, z, s1)])
  const m = mid([...c[0], ...c[1]]); face(p, c[0], [0, 0, -1]); face(p, c[1], [0, 0, 1])
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, q = [c[0][i], c[0][j], c[1][j], c[1][i]]; face(p, q, sub(mid(q), m)) }
}

/** An opening in a round wall: its bearing, width and height, and what lies in it. */
type Hole = { b: number; w: number; z0: number; z1: number; deep: number; back: Part; frame: Part; bar: number }
/** Evenly spaced bearings, with the edges of the openings let in. */
function turns(n: number, r: number, holes: Hole[], from = 0): number[] {
  const e = holes.map((h) => { const a = (Math.asin(h.w / 2 / r) * 180) / Math.PI; return [h.b - a, h.b + a] })
  const free = Array.from({ length: n }, (_, i) => from + (i * 360) / n).filter((a) => !e.some(([p, q]) => { const m = ((a - (p + q) / 2 + 540) % 360) - 180; return Math.abs(m) < (q - p) / 2 + 2 }))
  return [...free, ...e.flat()].map((a) => ((a % 360) + 360) % 360).sort((a, b) => a - b)
}
/** A surface turned about the axis, shaded round; `prof` runs from the bottom of the outside upwards, as [radius, height]. */
function turned(p: Part, bs: number[], prof: [number, number][], inside = false) {
  for (let i = 0; i < bs.length; i++) for (let k = 0; k + 1 < prof.length; k++) {
    const a = bs[i], b = i + 1 < bs.length ? bs[i + 1] : bs[0] + 360, [r0, z0] = prof[k], [r1, z1] = prof[k + 1], s = inside ? -1 : 1
    const n = (d: number): V3 => { const o = away(d); return unit([o[0] * (z1 - z0) * s, o[1] * (z1 - z0) * s, (r0 - r1) * s]) }
    const q = [at(a, r0, z0), at(b, r0, z0), at(b, r1, z1), at(a, r1, z1)], m = [n(a), n(b), n(b), n(a)]
    if (r0 < 1e-6) { q.splice(1, 1); m.splice(1, 1) } else if (r1 < 1e-6) { q.splice(3, 1); m.splice(3, 1) }
    face(p, q, n((a + b) / 2), m)
  }
}
/** A round wall with openings. `rad` gives the radius at each bearing's place in the list (for a ribbed skin). */
function wall(bs: number[], z: number[], holes: Hole[], part: (i: number, k: number) => Part, rad: (i: number) => number, sharp = false) {
  const span = (h: Hole, a: number, b: number) => { const m = ((((a + b) / 2 - h.b + 540) % 360) + 360) % 360 - 180; return Math.abs(m) < (Math.asin(h.w / 2 / rad(0)) * 180) / Math.PI }
  for (let i = 0; i < bs.length; i++) {
    const j = (i + 1) % bs.length, a = bs[i], b = j ? bs[j] : bs[0] + 360, h = holes.filter((x) => span(x, a, b)), ra = rad(i), rb = rad(j)
    for (let k = 0; k + 1 < z.length; k++) {
      if (h.some((x) => z[k] > x.z0 - 1e-4 && z[k + 1] < x.z1 + 1e-4)) continue
      const q = [at(a, ra, z[k]), at(b, rb, z[k]), at(b, rb, z[k + 1]), at(a, ra, z[k + 1])]
      face(part(i, k), q, away((a + b) / 2), sharp ? undefined : [away(a), away(b), away(b), away(a)])
    }
  }
  for (const h of holes) {
    const r = Math.sqrt(rad(0) ** 2 - (h.w / 2) ** 2), s = h.w / 2, o = away(h.b), zs = z.filter((e) => e >= h.z0 - 1e-4 && e <= h.z1 + 1e-4)
    const c = (e: number, z: number, d: number) => at(h.b, r - d, z, e)
    const inner = bs.filter((b) => { const m = ((b - h.b + 540) % 360) - 180; return Math.abs(m) < (Math.asin(s / rad(0)) * 180) / Math.PI - 0.01 }) // none: turns() leaves the opening free
    if (inner.length) throw new Error('a bearing inside an opening')
    for (let k = 0; k + 1 < zs.length; k++) for (const e of [-1, 1]) face(h.frame, [c(e * s, zs[k], 0), c(e * s, zs[k + 1], 0), c(e * s, zs[k + 1], h.deep), c(e * s, zs[k], h.deep)], sub(at(h.b, 0, 0, 0), at(h.b, 0, 0, e)))
    face(h.frame, [c(-s, h.z0, 0), c(s, h.z0, 0), c(s, h.z0, h.deep), c(-s, h.z0, h.deep)], [0, 0, 1]); face(h.frame, [c(-s, h.z1, 0), c(s, h.z1, 0), c(s, h.z1, h.deep), c(-s, h.z1, h.deep)], [0, 0, -1])
    // the frame, one flat border, and the pane set back in it
    const B = h.bar, f = h.deep - 0.001, R = [[-s, h.z0], [s, h.z0], [s, h.z1], [-s, h.z1]], I = [[-s + B, h.z0 + B], [s - B, h.z0 + B], [s - B, h.z1 - B], [-s + B, h.z1 - B]]
    for (let k = 0; k < 4; k++) {
      const l = (k + 1) % 4, q = [c(R[k][0], R[k][1], h.deep), c(R[l][0], R[l][1], h.deep), c(I[l][0], I[l][1], h.deep), c(I[k][0], I[k][1], h.deep)]; face(h.frame, q, o)
      const v = [c(I[k][0], I[k][1], f), c(I[l][0], I[l][1], f), c(I[l][0], I[l][1], h.deep + 0.07), c(I[k][0], I[k][1], h.deep + 0.07)]; face(h.frame, v, sub(at(h.b, r - h.deep, (h.z0 + h.z1) / 2), mid(v)))
    }
    face(h.back, I.map(([e, z]) => c(e, z, h.deep + 0.07)), o)
  }
}

export function build(fine: boolean) {
  const white = new Part(), green = new Part(), grey = new Part(), dark = new Part(), glass = new Part(), light = new Part()
  const drumW: Hole[] = [27, 87, 147, 207, 267, 327].map((b) => ({ b, w: 1.06, z0: 4.5, z1: 5.62, deep: 0.1, back: glass, frame: grey, bar: 0.09 }))
  const headW: Hole[] = [25, 115, 205, 295].map((b) => ({ b, w: 0.98, z0: 26.78, z1: 27.88, deep: 0.1, back: glass, frame: grey, bar: 0.09 }))

  // ---- the foot: a core set back between six fins that lean in to the ground
  const door: Hole = { b: 220, w: 1.0, z0: G + 0.05, z1: 2.4, deep: 0.12, back: grey, frame: grey, bar: 0.08 }
  const cb = turns(fine ? 48 : 24, 3.25, [door], 7), core = [0, G + 0.05, 2.4, 2.8]
  wall(cb, core, [door], () => dark, () => 3.25)
  for (const b of [57, 117, 177, 237, 297, 357]) {
    const o = away(b), s = 0.2, q = (e: number) => [at(b, 3.1, 0, e), at(b, 3.55, 0, e), at(b, 4.02, 2.82, e), at(b, 3.1, 2.82, e)], A = q(-s), B = q(s), across = sub(at(b, 0, 0, 1), at(b, 0, 0, 0))
    face(grey, A, [-across[0], -across[1], 0]); face(grey, B, across); face(grey, [A[1], B[1], B[2], A[2]], o); face(grey, [A[0], B[0], B[1], A[1]], [0, 0, -1])
  }

  // ---- the base drum with its parapet, and the roof behind it
  const db = turns(fine ? 96 : 48, 5, drumW)
  turned(dark, db, [[3.2, 2.8], [5, 2.8]])
  wall(db, [2.8, 3.63], [], () => green, () => 5); wall(db, [3.63, 4.5, 5.62, 6.3], drumW, () => white, () => 5); wall(db, [6.3, 7.47], [], () => green, () => 5)
  turned(green, db, [[5, 7.47], [4.84, 7.47]]); turned(grey, db, [[4.84, 6.95], [4.84, 7.47]], true)
  const flat = fine ? 48 : 24, even = Array.from({ length: flat }, (_, i) => (i * 360) / flat)
  turned(grey, db, [[4.84, 6.95], [1.6, 6.95]])

  // ---- the shaft in its ribbed aluminium sheathing, with a door at each end
  const lower: Hole = { b: 208, w: 0.86, z0: 7.0, z1: 8.75, deep: 0.1, back: dark, frame: grey, bar: 0.07 }, upper: Hole = { ...lower, b: 205, z0: 22.78, z1: 24.6 }
  const R = 1.92
  for (const [z, hole] of [[[6.93, 7.0, 8.75, 11.88, 11.92, 17.08, 17.12, 22.5], lower], [[22.68, 22.78, 24.6, 25.08], upper]] as [number[], Hole][]) {
    if (fine) {
      // 32 sheets with a dark, narrow, sunk joint between them
      const base = turns(32, R, [hole], 3), bs: number[] = [], groove: number[] = [], edge = (b: number) => { const m = Math.abs((((b - hole.b + 540) % 360) + 360) % 360 - 180); return m < 14 }
      for (const b of base) { if (edge(b)) { bs.push(b); groove.push(0) } else { bs.push(b - 0.75, b - 0.7, b + 0.7, b + 0.75); groove.push(0, 1, 1, 0) } }
      wall(bs, z, [hole], (i, k) => (groove[i] && groove[(i + 1) % bs.length]) || z[k + 1] - z[k] < 0.05 ? grey : white, (i) => (groove[i] ? R - 0.035 : R))
    } else { const zl = z.filter((e) => ![11.88, 11.92, 17.08, 17.12].includes(e)); wall(turns(24, R, [hole], 3), zl, [hole], () => white, () => R) }
  }

  // ---- the gallery
  const gb = Array.from({ length: fine ? 72 : 36 }, (_, i) => (i * 360) / (fine ? 72 : 36)), GR = 4.93
  turned(white, gb, [[1.8, 22.45], [GR - 0.1, 22.45]]); turned(grey, gb, [[GR - 0.1, 22.45], [GR, 22.5], [GR, 22.7]]); turned(white, gb, [[GR, 22.7], [1.8, 22.7]])
  const rail = (r: number, z: number, t: number, p: Part, n: number) => turned(p, Array.from({ length: n }, (_, i) => (i * 360) / n), [[r - t, z - t], [r + t, z - t], [r + t, z + t], [r - t, z + t], [r - t, z - t]])
  rail(GR - 0.08, 23.92, 0.035, white, fine ? 72 : 36)
  if (fine) rail(GR - 0.08, 22.84, 0.022, white, 72)
  const n = fine ? 144 : 36
  for (let i = 0; i < n; i++) { const main = i % 6 === 0; rod(white, at((i * 360) / n, GR - 0.08, main || !fine ? 22.68 : 22.84), at((i * 360) / n, GR - 0.08, 23.9), fine ? (main ? 0.035 : 0.014) : 0.03, fine && !main ? 3 : 4) }

  // ---- the head: watch room, lantern and roof
  const hb = turns(fine ? 72 : 36, 3.04, headW)
  turned(white, hb, [[1.8, 25.06], [3.04, 25.06]])
  wall(hb, [25.06, 26.1], [], () => green, () => 3.04); wall(hb, [26.1, 26.78, 27.88, 28.58], headW, () => white, () => 3.04); wall(hb, [28.58, 29.76], [], () => green, () => 3.04)
  turned(green, hb, [[3.04, 29.76], [2.94, 29.76]]); turned(dark, hb, [[2.94, 29.6], [2.94, 29.76]], true); turned(dark, hb, [[2.94, 29.6], [2.1, 29.6]])
  const lb = Array.from({ length: fine ? 48 : 24 }, (_, i) => (i * 360) / (fine ? 48 : 24)), lr = (z: number) => 2.2 + ((z - 29.6) / 1.4) * 0.16
  turned(light, lb, [[lr(29.55), 29.55], [lr(31.02), 31.02]])
  for (let i = 0; i < 12; i++) { const b = i * 30; for (const e of [-1, 1]) if (fine || e > 0) rod(dark, at(b, lr(29.62) + 0.02, 29.62), at(b + e * 15, lr(30.98) + 0.02, 30.98), fine ? 0.045 : 0.06) }
  if (!fine) for (let i = 0; i < 12; i++) rod(dark, at(i * 30, lr(29.62) + 0.02, 29.62), at(i * 30 - 15, lr(30.98) + 0.02, 30.98), 0.06)
  if (fine) { rail(lr(29.66) + 0.02, 29.66, 0.05, dark, 48); rail(lr(30.95) + 0.02, 30.95, 0.05, dark, 48) }
  const rb = gb
  turned(dark, rb, [[2.1, 31.0], [3.04, 31.0]]); turned(green, rb, [[3.04, 31.0], [3.04, 31.95], [2.98, 32.0]]); turned(white, rb, [[2.98, 32.0], [2.9, 31.94], [0, 31.94]])

  // ---- green rail on the drum, and the floodlights that light the shaft
  const pn = fine ? 24 : 12
  for (let i = 0; i < pn; i++) rod(green, at((i * 360) / pn + 5, 4.9, 7.4), at((i * 360) / pn + 5, 4.9, 7.86), fine ? 0.025 : 0.035)
  rail(4.9, 7.86, fine ? 0.025 : 0.035, green, fine ? 72 : 36)
  for (const b of [50, 200]) {
    for (const e of [-0.28, 0.28]) rod(grey, at(b, 4.92, 7.0, e), at(b, 4.92, e > 0 ? 9.15 : 8.45, e), 0.045)
    rod(grey, at(b, 4.92, 8.2, -0.28), at(b, 4.92, 8.2, 0.28), 0.04)
    for (const [e, z] of [[-0.28, 8.35], [0.28, 9.05]]) for (const w of fine ? [0] : [0]) {
      // a flat lamp housing, tilted up at the shaft
      const c = at(b, 4.98 + w, z, e), o = away(b), a = sub(at(b, 0, 0, 0.26), at(b, 0, 0, 0)), u: V3 = [o[0] * 0.12, o[1] * 0.12, 0.3], t: V3 = [o[0] * 0.09, o[1] * 0.09, -0.036]
      const f = (k: number) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => plus(plus(plus(c, a, i), u, j), t, k)), I = f(-1), O = f(1)
      face(light, I, [-t[0], -t[1], -t[2]]); face(dark, O, t); for (let k = 0; k < 4; k++) { const l = (k + 1) % 4, q = [I[k], I[l], O[l], O[k]]; face(dark, q, sub(mid(q), c)) }
    }
  }

  if (fine) {
    // ---- drain spouts below the drum's rim, the plate by the south-east window, the ventilation grilles
    for (let b = 17; b < 360; b += 30) box(grey, b, 4.95, 5.06, -0.06, 0.06, 6.85, 7.4)
    box(grey, 119, 4.9, 5.04, -0.3, 0.3, 3.95, 4.25)
    box(grey, 311, 4.9, 5.04, -0.3, 0.3, 3.95, 4.25)
  for (const [b, z, w, h] of [[202, 3.05, 0.26, 0.4], [308, 3.9, 0.18, 0.4]] as const) box(dark, b, 4.9, 5.05, -w, w, z, z + h)
    // ---- the cooler on the gallery
    box(white, 162, 2.1, 2.55, -0.5, 0.5, 22.75, 23.55); box(dark, 162, 2.5, 2.62, -0.38, 0.12, 22.9, 23.42); for (const e of [-0.4, 0.4]) box(grey, 162, 2.15, 2.5, e - 0.04, e + 0.04, 22.69, 22.76)
    // ---- aerials: pairs of dipoles on brackets, on the head and on the gallery's rail
    const aerial = (b: number, r: number, z: number, gap: number) => {
      for (const h of [-0.45, 0.45]) rod(grey, at(b, r - 0.06, z + h), at(b, r + gap + 0.5, z + h * 0.35), 0.03)
      for (const e of [0, 0.5]) { rod(grey, at(b, r + gap + e, z - 0.7), at(b, r + gap + e, z + 0.7), 0.035); rod(grey, at(b, r + gap + e, z - 0.28, -0.22), at(b, r + gap + e, z - 0.28, 0.22), 0.028); rod(grey, at(b, r + gap + e, z + 0.28, -0.22), at(b, r + gap + e, z + 0.28, 0.22), 0.028) }
    }
    for (const b of [182, 2]) aerial(b, 3.04, 27.35, 0.45)
    for (const b of [187, 20]) { rod(grey, at(b, GR - 0.02, 22.6), at(b, GR - 0.02, 24.0), 0.045); aerial(b, GR, 23.3, 0.35) }
    // ---- on the roof: hatch, fan, masts
    box(grey, 330, 0.5, 1.3, -0.4, 0.4, 31.9, 32.12); box(grey, 200, 1.2, 1.5, -0.15, 0.15, 31.9, 32.2)
    for (const [b, r, h] of [[60, 1.6, 33.1], [80, 2.3, 32.8]]) rod(grey, at(b, r, 31.9), at(b, r, h), 0.03)
    rod(grey, at(80, 2.3, 32.7, -0.25), at(80, 2.3, 32.7, 0.25), 0.03)
  }

  // the floodlights stand on the drum's roof: the shaft and the gallery's underside are bright, the drums only catch a little
  const lit = (p: V3, m: V3) => { const r = Math.hypot(p[0], p[1]); if (p[2] > 6.9 && p[2] < 22.6) return r < 2.1 ? 1 : m[2] < -0.5 ? 0.7 : 0.3; return r > 2 ? 0.18 : 0.4 }
  return [
    { part: white, material: { ...finish('friedrichsort-white', 0xeceeec), floodlight: lit } as MaterialSpec },
    { part: green, material: { ...finish('friedrichsort-green', 0x17976f), floodlight: () => 0.15 } as MaterialSpec },
    { part: grey, material: finish('friedrichsort-concrete', 0x8f9391) as MaterialSpec },
    { part: dark, material: finish('friedrichsort-dark', 0x555c5e) as MaterialSpec },
    { part: glass, material: { name: 'glass', color: 0x566160, roughness: 0.3 } as MaterialSpec },
    { part: light, material: { name: 'window-lantern', color: 0x3d6f6b, roughness: 0.3 } as MaterialSpec },
  ]
}

if (import.meta.main) for (const fine of [false, true]) {
  const parts = build(fine), id = 'kiel-leuchtturm-friedrichsort', cap = fine ? [40000, 1.5e6] : [6500, 245000]
  const tris = parts.reduce((s, p) => s + p.part.triangles, 0), bytes = writeGlb(id, parts).length
  const add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
  const out = writeGlb(id, parts); writeFileSync(`models/${id}${fine ? '.detail' : ''}.glb`, out)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', out.length, 'bytes', parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
}
