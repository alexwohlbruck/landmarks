/**
 * St. Severin, Keitum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-st-severin.ts
 *
 * Romanesque church (nave, lower choir, round apse) of granite ashlar below
 * and whitewashed tufa and brick above, under lead roofs; a late Gothic brick
 * west tower of about 1450 with a steep tile saddle roof, long a sea mark; and
 * the small lead-roofed "Karfaster" on the south side.
 * The first half of this file is a small kit of walls with splayed openings,
 * gable roofs and reliefs that sylt-st-martin.ts and
 * sylt-st-martin-glockenturm.ts import.
 *
 * Map frame: x along the church towards the east end, y to its left (north
 * side), z up, metres. Bearing 354.08 (the ridge runs 5.92 degrees north of
 * east). Anchor 8.3638 54.9020; y = 0 is the lowest terrain, at the tower's
 * north foot; most of the walls stand 0.35 m higher (LIFT) and heights below
 * are above that. The door sills follow the map's terrain.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 * https://geodaten.schleswig-holstein.de: 0.2 m surface model (2024), 1 m bare
 * earth, aerial photo and LoD2 roof forms. Ridges and eaves of nave (14.6 / 8),
 * choir (11 / 6), apse (8.5 / 4.6) and Karfaster (5.05 / 2.35), tower ridge
 * (26) and eaves (17.9), and the whole roof plan. The walls stand 0.2 to 0.35 m
 * inside the measured roof edges; the LoD2 outline is up to 0.8 m narrower
 * than the roofs in the aerial and was not used for widths.
 * From photos, by fitting a camera to the measured corners: place, size and
 * height of all openings, friezes, granite courses, niches and anchors
 * (about +-0.2 m; the west gable's anchors +-0.5 m).
 * Published (https://de.wikipedia.org/wiki/St._Severin_(Keitum)): materials,
 * friezes, lead roofs, dates, the stones "Ing und Dung". The 33 m height quoted
 * there does not match the survey (26 m to the ridge).
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - Keitum_St._Severin_Sylt_(3).jpg and (4).jpg, Wikiwal, CC BY-SA 4.0: south side, south door
 * - St._Severin_Keitum_Sylt@20171229.JPG and St._Severin_Keitum_Turm_und_Langschiff@20171229.jpg, Hajotthu, CC BY-SA 3.0: south-east, south-west
 * - Keitum_Kirche_Apsis.jpg and Keitum_Kirche.jpg, Uwe Barghaan, CC BY 3.0: apse, south-east
 * - Severinskirche_Keitum.jpg, Holger Weinandt, CC BY-SA 3.0: south-east
 * - Sankt_Severin_Keitum_2022-07-28.jpg, Strubbl, CC BY-SA 4.0: south
 * - Keitum,_St._Severin.jpg and Keitum,_St._Severin_(68915).jpg, Christoph Preiss, CC BY-SA 4.0: far views, west gable
 * - Kejtum_Kirke_1.jpg to _4.jpg, Sildi85, CC BY-SA 4.0: south-east, apse, tower foot, north side with the entrance
 * - St-Severin_Ing+Dung.jpg, Hauke Hell, CC BY-SA 3.0 de: the two stones in the west wall
 *
 * Doubts: only the west end of the nave's north side is photographed (two
 * windows, a small one, the edge of a door arch); the rest of that row repeats
 * the south side, an estimate. No photo shows the choir's north wall, so it is
 * plain. The height of the "Ing und Dung" stones is estimated, and the foot of
 * the west wall is hidden by trees. The Karfaster's dormer of the 2008 and 2017
 * photos is gone in 2021 and is left out. Nothing is known to be floodlit.
 * The doors are dark green and brown; they are drawn in the lead grey, which
 * stays dark at night, as the six materials leave no slot for them.
 */
import { writeGlb, type MaterialSpec, Part, sub, cross, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { closed } from './close-backs'

// ---------------------------------------------------------------- shared kit
// Used by sylt-st-martin.ts and sylt-st-martin-glockenturm.ts too.

/** A point on a wall: u to the viewer's right, z up, d metres into the wall. */
export type Face = (u: number, z: number, d?: number) => V3
export type UZ = [number, number]
export type Layer = { part: Part; material: MaterialSpec }

/** A flat wall through (x, y), u running along the unit direction (tx, ty) to the right as seen from outside. */
export const flat = (x: number, y: number, tx: number, ty: number): Face =>
  (u, z, d = 0) => [x + tx * u - ty * d, y + ty * u + tx * d, z]
/** A round wall about (x, y), u the arc length from due east, counter-clockwise from above. */
export const round = (x: number, y: number, r: number): Face =>
  (u, z, d = 0) => [x + (r - d) * Math.cos(u / r), y + (r - d) * Math.sin(u / r), z]

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
/** A flat convex polygon, turned to face `out`. */
export function poly(part: Part, pts: V3[], out: V3) {
  const n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))
  part.cap(dot(n, out) < 0 ? [...pts].reverse() : pts, true)
}

/** An opening's outline, counter-clockwise from the lower left as seen from outside. */
export type Head = 'round' | 'pointed' | 'segment' | 'flat'
export function outline(u: number, w: number, z0: number, z1: number, head: Head, n = 8): UZ[] {
  const h = w / 2, out: UZ[] = [[u - h, z0], [u + h, z0]]
  if (head === 'flat') return [...out, [u + h, z1], [u - h, z1]]
  if (head === 'round') for (let i = 0; i <= n; i++) out.push([u + h * Math.cos((Math.PI * i) / n), z1 - h + h * Math.sin((Math.PI * i) / n)])
  else {
    // two arcs (pointed) or one flat arc (segment)
    const rise = head === 'pointed' ? w * 0.72 : w * 0.2
    for (let i = 0; i <= n; i++) {
      const s = 1 - (2 * i) / n
      if (head === 'segment') out.push([u + h * s, z1 - rise * s * s])
      else {
        const r = (h * h + rise * rise) / w, x = h * Math.abs(s) + r - h // circle about the far side
        out.push([u + h * s, z1 - rise + Math.sqrt(Math.max(0, r * r - x * x))])
      }
    }
  }
  return out
}

export type Opening = {
  u: number; w: number; z0: number; z1: number; head: Head; n?: number
  /** What closes it, how deep, and the outline there (the reveal is splayed to it). */
  fill: Part; depth: number; back?: { u?: number; w: number; z0?: number; z1: number }
  reveal: Part
}

/** A wall from z = 0 to `top`, in horizontal bands of material, with its openings cut out and their reveals drawn. */
export function wall(P: Face, us: number[], top: (u: number) => number, bands: { part: Part; to: (u: number) => number }[], openings: Opening[] = []) {
  const o = openings.map((w) => ({ ...w, line: outline(w.u, w.w, w.z0, w.z1, w.head, w.n ?? 8) }))
  const lo = us[0], hi = us[us.length - 1]
  const cuts = [...us, ...o.flatMap((w) => w.line.map((p) => p[0]))].filter((u) => u > lo - 1e-6 && u < hi + 1e-6).sort((a, b) => a - b).filter((u, i, a) => !i || u - a[i - 1] > 1e-4)
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = cuts[i], b = cuts[i + 1], m = (a + b) / 2
    const over = o.filter((w) => Math.abs(m - w.u) < w.w / 2).sort((p, q) => p.z0 - q.z0)
    let low: [number, number] = [0, 0]
    const piece = (h: [number, number]) => {
      let base = 0
      bands.forEach((band, k) => {
        const cap = k === bands.length - 1 ? 1e6 : band.to(m)
        let ring: UZ[] = [[a, low[0]], [b, low[1]], [b, h[1]], [a, h[0]]]
        for (const [z, up] of [[base, true], [cap, false]] as [number, boolean][]) {
          const next: UZ[] = []
          ring.forEach((p, j) => {
            const q = ring[(j + 1) % ring.length], ip = up ? p[1] >= z : p[1] <= z, iq = up ? q[1] >= z : q[1] <= z
            if (ip) next.push(p)
            if (ip !== iq) { const s = (z - p[1]) / (q[1] - p[1]); next.push([p[0] + s * (q[0] - p[0]), z]) }
          })
          ring = next
        }
        ring = ring.filter((p, j) => { const q = ring[(j + 1) % ring.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-5 })
        if (ring.length > 2) band.part.cap(ring.map((p) => P(p[0], p[1])), true)
        base = Math.max(base, cap)
      })
    }
    for (const w of over) {
      piece([w.z0, w.z0])
      const at = (u: number) => {
        const arc = w.line.slice(2)
        for (let k = 0; k < arc.length - 1; k++) if (u <= arc[k][0] + 1e-6 && u >= arc[k + 1][0] - 1e-6) {
          const d = arc[k][0] - arc[k + 1][0]
          return d < 1e-9 ? arc[k][1] : arc[k + 1][1] + ((u - arc[k + 1][0]) / d) * (arc[k][1] - arc[k + 1][1])
        }
        return w.z1
      }
      low = [at(a), at(b)]
    }
    piece([top(a), top(b)])
  }
  for (const w of o) {
    const b = w.back, back = b ? outline(b.u ?? w.u, b.w, b.z0 ?? w.z0, b.z1, w.head, w.n ?? 8) : w.line
    w.line.forEach((p, i) => {
      const j = (i + 1) % w.line.length, q = w.line[j]
      if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-5) return
      w.reveal.quad(P(...p), P(...q), P(...back[j], w.depth), P(...back[i], w.depth))
    })
    w.fill.cap(back.map((p) => P(p[0], p[1], w.depth)), true)
  }
}

/** A raised convex shape on a wall: face `out` metres proud and closed sides, its foot `sunk` in the wall. */
export function relief(part: Part, P: Face, pts: UZ[], out: number, sunk = 0.03) {
  let area = 0
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1] })
  const r = area < 0 ? [...pts].reverse() : pts
  part.cap(r.map((p) => P(p[0], p[1], -out)), true)
  r.forEach((p, i) => { const q = r[(i + 1) % r.length]; part.quad(P(...p, sunk), P(...q, sunk), P(...q, -out), P(...p, -out)) })
}
export const rect = (u0: number, u1: number, z0: number, z1: number): UZ[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
/** A stroke of width w from a to b. */
export function stroke(part: Part, P: Face, a: UZ, b: UZ, w: number, out: number, sunk = 0.03) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (-(b[1] - a[1]) / l) * (w / 2), z = ((b[0] - a[0]) / l) * (w / 2)
  relief(part, P, [[a[0] - x, a[1] - z], [b[0] - x, b[1] - z], [b[0] + x, b[1] + z], [a[0] + x, a[1] + z]], out, sunk)
}
/** A raised arch band about (u, z) from radius ri to ro, degrees a0 to a1 counter-clockwise from the right. */
export function archBand(part: Part, P: Face, u: number, z: number, ri: number, ro: number, out: number, n = 10, a0 = 0, a1 = 180) {
  const at = (r: number, i: number, d: number) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return P(u + r * Math.cos(a), z + r * Math.sin(a), d) }
  const S = 0.03
  for (let i = 0; i < n; i++) {
    part.quad(at(ro, i, -out), at(ro, i + 1, -out), at(ri, i + 1, -out), at(ri, i, -out))
    part.quad(at(ro, i, S), at(ro, i + 1, S), at(ro, i + 1, -out), at(ro, i, -out))
    part.quad(at(ri, i + 1, S), at(ri, i, S), at(ri, i, -out), at(ri, i + 1, -out))
  }
  part.quad(at(ri, 0, S), at(ro, 0, S), at(ro, 0, -out), at(ri, 0, -out))
  part.quad(at(ro, n, S), at(ri, n, S), at(ri, n, -out), at(ro, n, -out))
}
/** Crossing diagonal strokes: a frieze of standing diamonds. */
export function lattice(part: Part, P: Face, u0: number, u1: number, z0: number, z1: number, n: number, w: number, out: number, tail = 0) {
  const p = (u1 - u0) / n
  for (let i = 0; i < n; i++) {
    const a = u0 + i * p
    relief(part, P, [[a - w / 2, z0], [a + w / 2, z0], [a + p + w / 2, z1], [a + p - w / 2, z1]], out)
    relief(part, P, [[a + p - w / 2, z0], [a + p + w / 2, z0], [a + w / 2, z1], [a - w / 2, z1]], out)
    if (tail) relief(part, P, rect(a - w / 2, a + w / 2, z0 - tail, z0 + 0.02), out)
  }
}

export type Roof = {
  /** Along x or y; the ridge's line, from and to, its height, the half width and the height at the eaves (top face). */
  axis: 'x' | 'y'; at: number; from: number; to: number; ridge: number; half: number; eaves: number; t: number
}
const place = (r: Roof) => (a: number, b: number, z: number): V3 => (r.axis === 'x' ? [a, r.at + b, z] : [r.at + b, a, z])
export const roofTop = (r: Roof, b: number) => r.ridge - ((r.ridge - r.eaves) * Math.abs(b)) / r.half
/** A gable roof as a slab with its underside, eaves and verges. */
export function gable(part: Part, r: Roof, ends = true) {
  const M = place(r), { from: a, to: b, ridge: z, half: h, eaves: e, t } = r, along: V3 = r.axis === 'x' ? [1, 0, 0] : [0, 1, 0]
  for (const s of [-1, 1]) {
    const out: V3 = r.axis === 'x' ? [0, s, 0] : [s, 0, 0]
    poly(part, [M(a, 0, z), M(b, 0, z), M(b, s * h, e), M(a, s * h, e)], [0, 0, 1])
    poly(part, [M(a, 0, z - t), M(b, 0, z - t), M(b, s * h, e - t), M(a, s * h, e - t)], [0, 0, -1])
    poly(part, [M(a, s * h, e), M(b, s * h, e), M(b, s * h, e - t), M(a, s * h, e - t)], out)
    if (ends) for (const [q, d] of [[a, -1], [b, 1]]) poly(part, [M(q, 0, z), M(q, 0, z - t), M(q, s * h, e - t), M(q, s * h, e)], along.map((v) => v * d) as V3)
  }
}
/** Rolls or tile rows running down the slope: low triangular ribs `w` wide and `high` high at the given places. */
export function ribs(part: Part, r: Roof, places: number[], w: number, high: number, sides = [-1, 1], topAt = 0) {
  const M = place(r), along: V3 = r.axis === 'x' ? [1, 0, 0] : [0, 1, 0], back = along.map((v) => -v) as V3
  for (const s of sides) for (const a of places) {
    const h = r.half, T = M(a, s * topAt, roofTop(r, topAt) + high), B = M(a, s * h, r.eaves + high)
    const l = [M(a - w / 2, s * topAt, roofTop(r, topAt) - 0.02), M(a - w / 2, s * h, r.eaves - 0.02)], q = [M(a + w / 2, s * topAt, roofTop(r, topAt) - 0.02), M(a + w / 2, s * h, r.eaves - 0.02)]
    poly(part, [T, B, l[1], l[0]], [back[0], back[1], 1]); poly(part, [T, B, q[1], q[0]], [along[0], along[1], 1])
    poly(part, [B, l[1], q[1]], r.axis === 'x' ? [0, s, 0] : [s, 0, 0])
  }
}
/** A cap along the ridge. */
export function ridgeCap(part: Part, r: Roof, w: number, high: number) {
  const M = place(r), z = r.ridge + high, e = roofTop(r, w) - 0.02, along: V3 = r.axis === 'x' ? [1, 0, 0] : [0, 1, 0]
  for (const s of [-1, 1]) poly(part, [M(r.from, 0, z), M(r.to, 0, z), M(r.to, s * w, e), M(r.from, s * w, e)], r.axis === 'x' ? [0, s, 1] : [s, 0, 1])
  for (const [q, d] of [[r.from, -1], [r.to, 1]]) poly(part, [M(q, 0, z), M(q, w, e), M(q, -w, e)], along.map((v) => v * d) as V3)
}
/** A roof hatch: a raised box on the slope with a glazed or plain lid. */
export function hatch(frame: Part, lid: Part, r: Roof, a: number, b: number, w: number, l: number, high = 0.14) {
  const M = place(r), s = Math.sign(b), k = (r.ridge - r.eaves) / r.half, z = (y: number) => roofTop(r, y)
  const at = (p: number, q: number, up: number) => M(a + p, b + q * s, z(b + q * s) + up)
  const ring = (f: number, up: number) => [at((-w / 2) * f, (-l / 2) * f, up), at((w / 2) * f, (-l / 2) * f, up), at((w / 2) * f, (l / 2) * f, up), at((-w / 2) * f, (l / 2) * f, up)]
  const o = ring(1, high), i = ring(0.72, high), f = ring(1, -0.03), g = ring(0.72, high - 0.07), c = ring(0, 0)[0], n: V3 = r.axis === 'x' ? [0, s * k, 1] : [s * k, 0, 1]
  for (let j = 0; j < 4; j++) {
    const m = (j + 1) % 4, out = sub([(o[j][0] + o[m][0]) / 2, (o[j][1] + o[m][1]) / 2, (o[j][2] + o[m][2]) / 2], c)
    poly(frame, [o[j], o[m], i[m], i[j]], n); poly(frame, [f[j], f[m], o[m], o[j]], out); poly(frame, [g[j], g[m], i[m], i[j]], out.map((v) => -v) as V3)
  }
  poly(lid, g, n)
}
/** Half a cone against an east gable, with its overhang's underside; ribs when `roll` is given. */
export function halfCone(part: Part, x: number, y: number, r: number, wallR: number, base: number, apex: number, t: number, n: number, roll?: { w: number; high: number }) {
  const at = (i: number, q: number, z: number): V3 => { const a = -Math.PI / 2 + (Math.PI * i) / n; return [x + q * Math.cos(a), y + q * Math.sin(a), z] }
  const nr = (i: number): V3 => { const a = -Math.PI / 2 + (Math.PI * i) / n, l = Math.hypot(r, apex - base); return [(Math.cos(a) * (apex - base)) / l, (Math.sin(a) * (apex - base)) / l, r / l] }
  for (let i = 0; i < n; i++) {
    part.tri(at(i, r, base), at(i + 1, r, base), [x, y, apex], undefined, undefined, undefined, [nr(i), nr(i + 1), nr(i + 0.5)])
    part.quad(at(i, r, base - t), at(i + 1, r, base - t), at(i + 1, r, base), at(i, r, base))
    part.quad(at(i + 1, r, base - t), at(i, r, base - t), at(i, wallR - 0.05, base - t), at(i + 1, wallR - 0.05, base - t))
    if (roll && i) {
      const a = -Math.PI / 2 + (Math.PI * i) / n, s: V3 = [-Math.sin(a) * (roll.w / 2), Math.cos(a) * (roll.w / 2), -0.02], T: V3 = [x, y, apex + roll.high * 0.6], B = at(i, r, base + roll.high)
      const L: V3 = [B[0] - s[0], B[1] - s[1], base - 0.02], R: V3 = [B[0] + s[0], B[1] + s[1], base - 0.02]
      part.tri(T, L, B); part.tri(T, B, R); part.tri(L, R, B)
    }
  }
}
/** An upright box standing at a point. */
export function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, foot = false) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  part.loft([r(z0), r(z1)]); part.cap(r(z1), true)
  if (foot) part.cap(r(z0), false)
}
export const span = (a: number, b: number, step: number) => { const n = Math.round((b - a) / step); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n) }

/** Writes models/<id>.glb or its detail, within the caps. */
export async function write(id: string, name: string, detail: boolean, layers: Layer[], extras: Record<string, unknown>) {
  const max = detail ? 1_500_000 : 250_000
  const used = (process.env.FAST ? layers : closed(layers, max)).filter((l) => l.part.triangles > 0)
  const tris = used.reduce((n, l) => n + l.part.triangles, 0)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  if (tris > (detail ? 40000 : 8000) || glb.length > max || used.length > 6) throw new Error(`over budget: ${tris} triangles, ${glb.length} bytes, ${used.length} materials`)
  const out = new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes; ${used.map((l) => `${l.material.name} ${l.part.triangles}`).join(', ')}`)
}
/** Church colours shared by St. Severin and St. Martin. */
export const WHITE = finish('whitewash', 0xf4f1e9)
export const LEAD = finish('lead', 0xafb5b7)
export const GRANITE = finish('granite', 0xa48b7a)

// ---------------------------------------------------------------- St. Severin
const TOWER = { x0: -17.2, x1: -10.05, y: 2.5, h: 3.85 }
const TR: Roof = { axis: 'x', at: 2.5, from: -17.4, to: -9.85, ridge: 26, half: 4.2, eaves: 17.9, t: 0.3 }
const NAVE = { x0: -10.85, x1: 12.7, y: 2.5, h: 6.25 }
const NR: Roof = { axis: 'x', at: 2.5, from: -11, to: 12.9, ridge: 14.6, half: 6.55, eaves: 7.95, t: 0.25 }
const CHOIR = { x0: 12.6, x1: 20.35, y: 2.65, h: 4.65 }
const CR: Roof = { axis: 'x', at: 2.65, from: 12.65, to: 20.55, ridge: 11, half: 4.95, eaves: 6, t: 0.22 }
const KAR = { x0: 10.35, x1: 15.45, y0: -7.3 }
const KR: Roof = { axis: 'y', at: 12.9, from: -7.5, to: -1.8, ridge: 5.05, half: 2.78, eaves: 2.35, t: 0.18 }
const APSE = { x: 20.3, y: 2.65, r: 4.1 }

/** The ground at most of the walls lies this far above the lowest terrain at the tower's north foot, which is y = 0. */
const LIFT = 0.35
function build(detail: boolean): Layer[] {
  const white = new Part(), brick = new Part(), tile = new Part(), lead = new Part(), granite = new Part(), glass = new Part()
  const N = detail ? 10 : 6
  const all = (part: Part) => [{ part, to: () => 1e6 }]
  const under = (r: Roof, b: number) => roofTop(r, b) - r.t * 0.5
  /** Glass with its cames: a mullion and cross bars. */
  const cames = (P: Face, u: number, w: number, z0: number, z1: number, d: number, bars: number) => {
    if (!detail) return
    relief(lead, (a, z, q = 0) => P(a, z, d + q), rect(u - 0.03, u + 0.03, z0, z1 - 0.12), 0.07)
    for (let i = 1; i <= bars; i++) { const z = z0 + ((z1 - w * 0.6 - z0) * i) / (bars + 0.3); relief(lead, (a, q, e = 0) => P(a, q, d + e), rect(u - w / 2, u + w / 2, z - 0.03, z + 0.03), 0.07) }
  }

  const inset = (P: Face, d: number): Face => (u, z, q = 0) => P(u, z, d + q)

  // Tower
  const T = TOWER, tw = T.x1 - T.x0, mid = T.y
  const tS = flat(T.x0, mid - T.h, 1, 0), tE = flat(T.x1, mid - T.h, 0, 1), tN = flat(T.x1, mid + T.h, -1, 0), tW = flat(T.x0, mid + T.h, 0, -1)
  const side = () => under(TR, T.h), peak = (u: number) => under(TR, u - T.h)
  const niche = (u: number, w: number, z0: number, z1: number): Opening => ({ u, w, z0, z1, head: 'round', n: N, fill: white, depth: 0.14, reveal: brick })
  wall(tS, [0, tw], side, all(brick), [
    { u: 3.55, w: 1.2, z0: 16, z1: 17.45, head: 'segment', n: N, fill: white, depth: 0.16, reveal: white },
    { u: 3.4, w: 0.44, z0: 13.4, z1: 14.85, head: 'round', n: N, fill: glass, depth: 0.25, reveal: brick },
    { ...niche(3.55, 1.0, 4.3, 8.35) },
  ])
  for (const s of [-1, 1]) relief(glass, inset(tS, 0.16), rect(3.55 + s * 0.3 - 0.17, 3.55 + s * 0.3 + 0.17, 16.12, 17.1), 0.07)
  relief(glass, inset(tS, 0.14), outline(3.5, 0.62, 4.42, 6.3, 'round', N), 0.07)
  if (detail) for (const z of [4.9, 5.4]) relief(lead, inset(tS, 0.07), rect(3.19, 3.81, z - 0.03, z + 0.03), 0.06)
  // North: the church's entrance, a door at the foot of a tall whitewashed niche, between field stones
  const door = 2.9
  wall(tN, [0, tw], side, all(brick), [{ u: door, w: 1.1, z0: 0.16, z1: 4.4, head: 'round', n: N, fill: white, depth: 0.3, reveal: white }])
  relief(lead, inset(tN, 0.3), outline(door, 0.96, 0.16, 2.3, 'segment', N), 0.07)
  relief(brick, tN, rect(door - 0.85, door + 0.85, 0, 0.07), 0.5, 0.12)
  for (const [a, b, z] of [[6.05, 7.08, 1.55], [5.0, 5.95, 0.75], [4.15, 4.9, 0.7], [0.75, 1.6, 0.6]]) relief(granite, tN, rect(a, b, 0, z), 0.07)
  if (detail) for (const [u, z, w, h] of [[1.75, 1.5, 0.55, 0.5], [1.75, 2.7, 0.45, 0.4], [4.0, 3.75, 0.55, 0.5], [4.85, 3.9, 0.6, 0.45], [4.8, 3.25, 0.5, 0.45], [5.3, 3.4, 0.45, 0.6], [4.1, 3.05, 0.5, 0.35], [4.0, 1.6, 0.6, 0.45], [4.8, 1.55, 0.6, 0.4], [5.0, 1.05, 1.1, 0.35], [0.7, 4.9, 0.5, 0.4], [1.3, 5.1, 0.5, 0.45]]) {
    const q = [0, 1, 2, 3, 4, 5].map((i) => [u + (w / 2) * Math.cos((i * Math.PI) / 3 + z), z + (h / 2) * Math.sin((i * Math.PI) / 3 + z)] as UZ)
    relief(granite, tN, q, 0.06)
  }
  // East gable: five niches stepping up, a louvred opening at the foot of the middle one
  const steps: [number, number][] = [[-2.15, 20.3], [-1.12, 22.3], [0, 23.8], [1.12, 22.3], [2.15, 20.3]]
  wall(tE, [0, T.h, 2 * T.h], peak, all(brick), steps.map(([u, z]) => niche(T.h + u, u ? 0.58 : 0.72, 18.1, z)))
  relief(glass, inset(tE, 0.14), outline(T.h, 0.44, 18.15, 19.45, 'round', N), 0.07)
  // West: two vents at the eaves, iron anchors shaped as an S and a Y above each other
  wall(tW, [0, T.h, 2 * T.h], peak, all(brick), [-2.4, 2.4].map((u) => ({ u: T.h + u, w: 0.36, z0: 17.9, z1: 18.8, head: 'round' as const, n: N, fill: glass, depth: 0.2, reveal: brick })))
  const aw = detail ? 0.12 : 0.18, g = T.h
  archBand(lead, tW, g, 19.05, 0.42 - aw, 0.42, 0.07, N, 20, 270); archBand(lead, tW, g, 18.35 + aw, 0.42 - aw, 0.42, 0.07, N, -160, 90)
  stroke(lead, tW, [g, 14.7], [g, 15.8], aw, 0.07)
  for (const s of [-1, 1]) { stroke(lead, tW, [g, 15.8], [g + s * 0.45, 16.3], aw, 0.07); stroke(lead, tW, [g, 14.7], [g + s * 0.45, 14.25], aw, 0.07) }
  // the two stones "Ing and Dung"
  relief(granite, tW, [[g - 0.95, 1.85], [g - 0.22, 1.8], [g - 0.52, 3], [g - 0.88, 3.05]], 0.06)
  relief(granite, tW, [[g + 0.12, 1.85], [g + 0.85, 1.9], [g + 0.68, 3.1], [g + 0.42, 3.1]], 0.06)
  gable(tile, TR)
  if (detail) ribs(tile, TR, span(TR.from + 0.15, TR.to - 0.15, 0.45), 0.24, 0.07)
  ridgeCap(tile, TR, 0.22, 0.1)
  // field stones at the foot
  for (const [a, b, z] of [[0.35, 1.7, 0.95], [1.75, 2.6, 0.85], [3.6, 4.6, 0.8], [5.4, 6.4, 0.85]]) relief(granite, tS, rect(a, b, 0, z), 0.07)

  // Nave
  const n0 = NAVE.y - NAVE.h, n1 = NAVE.y + NAVE.h, nl = NAVE.x1 - NAVE.x0
  const nS = flat(0, n0, 1, 0), nN = flat(0, n1, -1, 0), nE = flat(NAVE.x1, n0, 0, 1), nW = flat(NAVE.x0, n1, 0, -1)
  const nTop = () => under(NR, NAVE.h), nPeak = (u: number) => under(NR, u - NAVE.h)
  const stoneS = (u: number) => (u < -10.3 ? 4.5 : u < -9.6 ? 3.75 : 3.05)
  const lancet = (u: number, z0 = 4.2, z1 = 6.75): Opening => ({ u, w: 1.5, z0, z1, head: 'pointed', n: N, fill: glass, depth: 0.42, back: { w: 1, z0: z0 + 0.15, z1: z1 - 0.3 }, reveal: white })
  const small = (u: number): Opening => ({ u, w: 0.66, z0: 1.3, z1: 2.2, head: 'flat', fill: glass, depth: 0.14, reveal: granite })
  const winS = [-8.2, -3.65, 0.9, 5.45, 10], doorS = -1.6
  wall(nS, [NAVE.x0, -10.3, -9.6, NAVE.x1], nTop, [{ part: granite, to: stoneS }, { part: white, to: () => 1e6 }], [
    ...winS.map((u) => lancet(u)), small(-6), small(-3.4),
    { u: doorS, w: 1.5, z0: 0.08, z1: 3.2, head: 'round', n: N, fill: granite, depth: 0.3, reveal: granite },
  ])
  for (const u of winS) cames(nS, u, 1, 4.35, 6.45, 0.42, 4)
  relief(lead, inset(nS, 0.3), rect(doorS - 0.52, doorS + 0.52, 0.08, 2.3), 0.07)
  archBand(white, nS, doorS, 2.45, 0.76, 1.15, 0.08, N)
  archBand(brick, nS, doorS, 2.45, 1.15, 1.25, 0.14, N)
  relief(granite, nS, rect(doorS - 0.25, doorS + 0.25, 3.8, 4.35), 0.07)
  wall(nN, [-NAVE.x1, 9.6, 10.3, -NAVE.x0], nTop, [{ part: granite, to: (u) => stoneS(-u) }, { part: white, to: () => 1e6 }], [
    ...winS.map((u) => lancet(-u)), small(6),
    { u: -doorS, w: 1.5, z0: 0.16, z1: 3.2, head: 'round', n: N, fill: granite, depth: 0.3, reveal: granite },
  ])
  archBand(white, nN, -doorS, 2.45, 0.76, 1.15, 0.08, N)
  for (const u of winS) cames(nN, -u, 1, 4.35, 6.45, 0.42, 4)
  wall(nE, [0, NAVE.h, 2 * NAVE.h], nPeak, [{ part: granite, to: () => 3.05 }, { part: white, to: () => 1e6 }])
  wall(nW, [0, 1.1, 1.8, NAVE.h, 2 * NAVE.h], nPeak, [{ part: granite, to: (u) => (u < 1.1 ? 4.5 : u < 1.8 ? 3.7 : u < NAVE.h ? 3.2 : 4.5) }, { part: white, to: () => 1e6 }])
  // brick lattice frieze under both eaves
  const fr = (P: Face, a: number, b: number) => {
    lattice(brick, P, a, b, 6.92, 7.42, detail ? 38 : 20, detail ? 0.11 : 0.17, 0.07, detail ? 0.12 : 0)
    if (detail) for (const u of span(a, b, 0.62)) relief(brick, P, rect(u - 0.14, u + 0.14, 7.56, 7.72), 0.07)
  }
  fr(nS, -10.1, 12.3); fr(nN, -12.3, 10.1)
  gable(lead, NR)

  // Choir
  const c0 = CHOIR.y - CHOIR.h, c1 = CHOIR.y + CHOIR.h
  const cS = flat(0, c0, 1, 0), cN = flat(0, c1, -1, 0), cE = flat(CHOIR.x1, c0, 0, 1)
  const cTop = () => under(CR, CHOIR.h), cPeak = (u: number) => under(CR, u - CHOIR.h)
  const stoneC = [{ part: granite, to: (u: number) => (Math.abs(u) > CHOIR.x1 - 0.7 ? 4.2 : 2.75) }, { part: white, to: () => 1e6 }]
  const winC = [15.6, 18.6]
  wall(cS, [CHOIR.x0, CHOIR.x1 - 0.7, CHOIR.x1], cTop, stoneC, winC.map((u) => lancet(u, 2.9, 5.15)))
  for (const u of winC) cames(cS, u, 1, 3.05, 4.85, 0.42, 3)
  wall(cN, [-CHOIR.x1, -CHOIR.x1 + 0.7, -CHOIR.x0], cTop, stoneC, [])
  wall(cE, [0, 0.55, CHOIR.h, 2 * CHOIR.h - 0.55, 2 * CHOIR.h], cPeak, [{ part: granite, to: (u) => (Math.abs(u - CHOIR.h) > CHOIR.h - 0.55 ? 4.2 : 0.62) }, { part: white, to: () => 1e6 }])
  gable(lead, CR)
  if (detail) { lattice(white, cS, 13.1, 19.9, 5.4, 5.75, 15, 0.08, 0.06, 0.08); lattice(white, cN, -19.9, -13.1, 5.4, 5.75, 15, 0.08, 0.06, 0.08) }

  // the crossed wall anchor at the choir's corner
  for (const s of [-1, 1]) stroke(lead, cS, [19.95 - s * 0.22, 3.9], [19.95 + s * 0.22, 5.2], 0.09, 0.07)

  // Apse
  const A = APSE, aP = round(A.x, A.y, A.r), arc = (A.r * Math.PI) / 2, facets = detail ? 24 : 14
  const slit = (u: number): Opening => ({ u, w: 0.8, z0: 1.85, z1: 3.1, head: 'round', n: N, fill: glass, depth: 0.35, back: { w: 0.46, z0: 2.02, z1: 2.88 }, reveal: white })
  wall(aP, span(-arc, arc, (2 * arc) / facets), () => 4.45, [{ part: granite, to: () => 0.62 }, { part: white, to: () => 1e6 }], [slit(0), slit(-4), slit(4)])
  for (const u of [-4, 0, 4]) { archBand(white, aP, u, 2.75, 0.48, 0.62, 0.07, N); archBand(white, aP, u, 2.75, 0.72, 0.86, 0.1, N) }
  for (const u of [-5.95, -2, 2, 5.95]) relief(white, aP, rect(u - 0.17, u + 0.17, 1.05, 3.62), 0.07)
  if (detail) {
    // the double round-arched frieze and the stepped one under the eaves
    for (const u of span(-6.1, 6.1, 0.42)) { archBand(white, aP, u, 3.66, 0.13, 0.21, 0.07, 5); relief(white, aP, rect(u + 0.13, u + 0.29, 3.52, 3.67), 0.07) }
    for (const u of span(-6.1, 6.1, 0.5)) relief(white, aP, [[u - 0.23, 4.36], [u - 0.23, 4.26], [u - 0.06, 4.03], [u + 0.06, 4.03], [u + 0.23, 4.26], [u + 0.23, 4.36]], 0.07)
  }
  halfCone(lead, A.x, A.y, 4.5, A.r, 4.6, 8.5, 0.2, detail ? 24 : 14, detail ? { w: 0.16, high: 0.09 } : undefined)

  // Karfaster
  const K = KAR, kw = K.x1 - K.x0, kS = flat(0, K.y0, 1, 0), kE = flat(K.x1, 0, 0, 1), kW = flat(K.x0, 0, 0, -1)
  wall(kS, [K.x0, KR.at, K.x1], (u) => under(KR, u - KR.at), all(white), [{ u: 13.25, w: 0.95, z0: 0.28, z1: 2.35, head: 'round', n: N, fill: lead, depth: 0.22, reveal: white }])
  wall(kE, [K.y0, c0 + 0.1], () => under(KR, K.x1 - KR.at), all(white))
  wall(kW, [-n0 - 0.1, -K.y0], () => under(KR, K.x0 - KR.at), all(white))
  gable(lead, KR)
  relief(lead, kS, rect(12.85, 12.95, 2.65, 4.15), 0.07); relief(lead, kS, rect(12.55, 13.25, 3.5, 3.6), 0.07)
  if (detail) {
    ribs(lead, NR, span(-10.8, 12.7, 0.85), 0.16, 0.09)
    ribs(lead, CR, span(13.1, 20.35, 0.8), 0.16, 0.09)
    ribs(lead, KR, span(-7.3, -2.2, 0.8), 0.14, 0.07)
    for (const [r, a, b] of [[NR, -7.4, -3.2], [NR, 8.6, -3.2], [NR, -6.5, 3.6], [NR, 9.3, 4.0], [CR, 16.4, -2.4], [CR, 16.4, 2.2], [KR, -4.2, 0.6]] as [Roof, number, number][]) hatch(lead, lead, r, a, b, 0.6, 0.55, 0.16)
  }
  // built from the walls' own ground: raise it all and let the feet of the walls run on down
  for (const p of [white, brick, tile, lead, granite, glass]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT
  return [
    { part: white, material: WHITE }, { part: brick, material: finish('brick', 0xb5705a) }, { part: tile, material: finish('roof-tile', 0xd2734f) },
    { part: lead, material: LEAD }, { part: granite, material: GRANITE }, { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-severin', 'St. Severin, Keitum', detail, build(detail), { bearing: 354.08, elevation: 0, height: 26.45 })
