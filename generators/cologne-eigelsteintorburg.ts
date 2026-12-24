/**
 * Eigelsteintorburg, Köln: the northern gate of the medieval city wall. Two round towers with battlements to the
 * field (north), a taller middle over the open passage, a stepped and spreading foot to the town (south).
 *
 *   bun generators/cologne-eigelsteintorburg.ts   (OPEN=1: skip closing the backs)
 *
 * Frame: anchor 6.956845, 50.949290, bearing 5.5; +y is the field side, -y the town side, z = 0 is 50.4 m a.s.l.
 *
 * Measured: the plan from OSM way 51570458 and the plan of 1882 (Kölner Thorburgen und Befestigungen, plates 45-47);
 * heights of roofs, merlons, turret and annexe from the NRW surface model (DOM), checked against the elevations of
 * 1882; windows, slits, arches, strings, gallery and niche from photographs with a solved camera (s1, p2, s3, t1).
 * Estimated: everything on the west side that no open photo shows (back of the west tower, its lower windows, the stub
 * of the city wall, whose height is from the DOM), slits on the towers behind trees, the depth of the passage's vault,
 * the exact hang of the boat, roof falls.
 * Invented: where each single basalt boulder, corner stone and dark block lies (the pattern follows the photos).
 * Left out: the red lines under the Kölsche Boor, plaques, the lamp in the passage, joints, the scaffold of 2026.
 *
 * Photos (Wikimedia Commons):
 *   Cölner Thorburgen und Befestigungen 1180 - 1882, Blatt 45, 46, 47, 47a: Architecten- und Ingenieur-Verein, PD
 *   Koeln eigelsteintorburg stadtseite (s1), Köln eigelsteintorburg (s3), Köln eigelsteintorburg rettungsboot:
 *     Hans Peter Schaefer, CC BY-SA 3.0; KoelnEigelsteintorburgSued: Gerd Franke, CC BY-SA 3.0
 *   Old gate - panoramio (2) (p2): Olof Lagerkvist, CC BY 3.0
 *   Eigelsteintorburg (t1), Cologne Eigelsteintorburg southside, Skulptur des Kölsche Boor: Yair-haklai, CC BY-SA 4.0
 *   P1210700, 701, 703, 705, 707, 708 Kohn Eigelsteintorburg rwk: Mbzt, CC BY-SA 3.0
 *   Tour Porte Eigelstein - Cologne (DEA2) 1 and 2: Chabe01, CC BY-SA 4.0
 *   Eigelstein-Köln-06-2008, Eigelstein-Köln-074, Köln, Eigelsteintorburg (1228 - 1248) (night, field side):
 *     Willy Horsch (HOWI), CC BY 3.0
 *   Cologne Eigelsteintorburg southside night (night, town side): Pedelecs, CC BY-SA 3.0 de
 * Geobasis NRW: DOM, DGM, DOP, LoD2 (dl-de/zero-2-0).
 *
 * The first part of this file is a kit for town gates (battlements, boulders, corner stones, arches, vault, slits).
 */
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

// ===========================================================================
// TOWN GATE KIT. Shared by the Köln city gates: import from this file.
//
// It works on the Facets of the Romanesque kit (cologne-gross-st-martin.ts):
// s along the wall, z height, d out of the wall. Metres, x east, y north.
// ===========================================================================

/** Repeatable random numbers from 0 to 1. */
export const random = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

/** One flat stretch of wall from a to b, seen from its right hand side; s runs from a. */
export const flat = (a: XY, b: XY): Facet => K.walls([a, b])[0]

/** Facets along an open outline that shade round where it bends gently and stay sharp at corners. */
export const bent = (pts: XY[]): Facet[] => K.walls(pts, false, true).map((f) => {
  const soft = (k: number) => { const t = 2 * Math.atan(k); return Math.abs(t) > 0.8 ? 0 : t }, a = soft(f.l(-1)), b = soft(f.r(1) - f.w), q = f.at(0, 0, 1), o = f.at(0, 0, 0), g = Math.atan2(q[1] - o[1], q[0] - o[0])
  return { ...f, n: (s) => { const e = g + (s / f.w - 0.5) * (s < f.w / 2 ? a : b); return [Math.cos(e), Math.sin(e), 0] } }
})

/** A slab with any outline standing out of a wall from d0 to d1: front and sides, no back. `taper` draws the front in, for rough stones. */
export function slab(p: Part, f: Facet, c: Contour, d0: number, d1: number, taper = 0) {
  const m: XY = [c.reduce((n, q) => n + q[0], 0) / c.length, c.reduce((n, q) => n + q[1], 0) / c.length]
  const t = taper ? c.map(([s, z]): XY => [s + (m[0] - s) * taper, z + (m[1] - z) * taper]) : c
  const at = (q: XY, d: number) => f.at(q[0], q[1], d)
  for (let i = 1; i < t.length - 1; i++) K.tri(p, at(t[0], d1), at(t[i], d1), at(t[i + 1], d1))
  c.forEach((q, i) => { const j = (i + 1) % c.length; K.quad(p, at(q, d0), at(c[j], d0), at(t[j], d1), at(t[i], d1)) })
}

/** The part of an outline on one side of a line: `axis` 0 cuts at s, 1 at z; `keep` 1 keeps what lies above. The rest must be one piece. */
export function cut(c: Contour, axis: 0 | 1, v: number, keep: 1 | -1): Contour {
  const out: Contour = []
  c.forEach((a, i) => {
    const b = c[(i + 1) % c.length], x = (a[axis] - v) * keep, y = (b[axis] - v) * keep
    if (x >= 0) out.push(a)
    if ((x > 0 && y < 0) || (x < 0 && y > 0)) { const t = x / (x - y); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  })
  return out.filter((q, i) => { const r = out[(i + 1) % out.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > 1e-6 })
}

/** A pointed gateway of width w about c, springing at zs, `rise` to its point, open to the ground; `e` moves the same arch outwards. */
export function gateArch(c: number, w: number, zs: number, rise: number, seg: number, e = 0): Contour {
  const h = w / 2, R = (h * h + rise * rise) / (2 * h)
  return K.pointed(c, w + 2 * e, 0, zs, Math.sqrt((R + e) ** 2 - (R - h) ** 2), seg)
}
/** A wall outline with a gateway cut out of its foot. `edge` runs from the right foot over the top to the left foot. */
export const around = (gate: Contour, edge: Contour): Contour => [edge[edge.length - 1], gate[0], ...gate.slice(2).reverse(), gate[1], ...edge.slice(0, -1)]

/** Wedge stones round a gateway, from the outline `a` to the wider `b` (same count), standing out by d; every `n` segments make a stone. */
export function voussoirs(p: Part[], f: Facet, a: Contour, b: Contour, d0: number, d1: number, pick: (i: number) => number = (i) => i % p.length) {
  for (let i = 2; i < a.length - 1; i++) {
    const part = p[pick(i)], q = [a[i], b[i], b[i + 1], a[i + 1]]
    K.quad(part, f.at(...q[0], d1), f.at(...q[1], d1), f.at(...q[2], d1), f.at(...q[3], d1))
    K.quad(part, f.at(...q[1], d1), f.at(...q[1], d0), f.at(...q[2], d0), f.at(...q[2], d1))
    K.quad(part, f.at(...q[0], d0), f.at(...q[0], d1), f.at(...q[3], d1), f.at(...q[3], d0))
  }
  for (const [x, y, s] of [[a[2], b[2], 1], [a[a.length - 1], b[b.length - 1], -1]] as [XY, XY, number][]) { // the two feet
    const part = p[pick(s > 0 ? 2 : a.length - 2)], q = [f.at(...x, d0), f.at(...y, d0), f.at(...y, d1), f.at(...x, d1)]
    if (s > 0) K.quad(part, q[0], q[1], q[2], q[3]); else K.quad(part, q[1], q[0], q[3], q[2])
  }
}

/** Rows of rough basalt stones set in the masonry of one facet. `row` is the pitch upwards, `len` the mean length; `tight` packs them closely and mixes five- and six-sided ones, `free` says where they may lie. */
export function boulders(p: Part, f: Facet, z0: number, z1: number, rnd: () => number,
  o: { row?: number; len?: number; gap?: number; s0?: number; s1?: number; out?: number; corners?: 4 | 5 | 6; tight?: boolean; free?: (a: number, b: number, z0: number, z1: number) => boolean } = {}) {
  const row = o.row ?? 0.45, len = o.len ?? 0.5, gap = o.gap ?? 0.13, out = o.out ?? 0.09, n = Math.max(1, Math.round((z1 - z0) / row)), step = (z1 - z0) / n
  const a = o.s0 ?? 0.02, b = o.s1 ?? f.w - 0.02, m = Math.max(1, Math.round((b - a) / (len + gap))), pitch = (b - a) / m
  for (let k = 0; k < n; k++) for (let i = 0; i < m; i++) {
    const w = (pitch - gap) * (o.tight ? 0.92 + rnd() * 0.12 : 0.8 + rnd() * 0.3), h = (step - gap * 0.85) * (o.tight ? 0.92 + rnd() * 0.12 : 0.82 + rnd() * 0.22), slip = m > 1 && k % 2 ? 0.5 : 0
    if (w < 0.12) continue
    let s = a + (i + slip) * pitch + (pitch - w) * rnd(); if (s + w > b) { if (slip && i === m - 1) s = b - w; else s = b - w }
    const z = z0 + k * step + (step - h) * rnd()
    if (o.free && !o.free(s, s + w, z, z + h)) continue
    const j = (q: number) => (rnd() - 0.5) * q, x = Math.min(h * 0.3, w * 0.24) * (o.tight && o.corners === 4 ? 0.35 : 1)
    const c: Contour = (o.corners ?? 5) === 4 ? [[s + j(0.06), z], [s + w, z + j(0.06)], [s + w - x * 0.6, z + h], [s + x * 0.5, z + h]]
      : o.corners === 6 && !(o.tight && rnd() < 0.5) ? [[s, z + h * 0.45], [s + x, z], [s + w - x * 0.7, z], [s + w, z + h * 0.55], [s + w - x, z + h], [s + x * 0.8, z + h]]
      : rnd() < 0.5 ? [[s + x * 0.5, z], [s + w - x * 0.4, z], [s + w, z + h * 0.6], [s + w * 0.55, z + h], [s, z + h * 0.75]]
      : [[s + w * 0.45, z], [s + w, z + h * 0.3], [s + w - x * 0.5, z + h], [s + x * 0.5, z + h], [s, z + h * 0.35]]
    slab(p, f, c, -0.02, out, 0.24)
  }
}

/**
 * The same rows of stones for a model seen from afar, at 4 triangles each: flat pyramids whose rims lie `sunk` inside the
 * wall and touch there, so that neighbours share corners and the wall shows between them as the joint. Lit like the wall.
 */
export function cobbles(p: Part, f: Facet, z0: number, z1: number, rnd: () => number,
  o: { row?: number; len?: number; s0?: number; s1?: number; out?: number; sunk?: number; free?: (a: number, b: number, z0: number, z1: number) => boolean } = {}) {
  const a = o.s0 ?? 0, b = o.s1 ?? f.w, out = o.out ?? 0.09, sunk = o.sunk ?? 0.03
  const n = Math.max(1, Math.round((z1 - z0) / (o.row ?? 0.55))), h = (z1 - z0) / n, m = Math.max(1, Math.round((b - a) / (o.len ?? 0.8))), w = (b - a) / m
  for (let k = 0; k < n; k++) {
    // the corners along the foot and the head of the row; at the facet's own ends they meet those of the next facet
    const [lo, up] = [0, 1].map((e) => Array.from({ length: m + 1 }, (_, i): XY => {
      const z = z0 + (k + e) * h
      if (i === 0 || i === m) return [i ? (o.s1 === undefined ? f.r(-sunk) : b) : o.s0 === undefined ? f.l(-sunk) : a, z]
      return [a + (i + (k % 2 ? 0.2 : -0.2) + (rnd() - 0.5) * 0.34) * w, z + (rnd() - 0.5) * h * 0.3]
    }))
    for (let i = 0; i < m; i++) {
      const q = [lo[i], lo[i + 1], up[i + 1], up[i]], c = q.reduce((n, u) => n + u[0], 0) / 4, n = (u: XY) => f.n(Math.min(f.w, Math.max(0, u[0])))
      if (o.free && !o.free(Math.min(q[0][0], q[3][0]), Math.max(q[1][0], q[2][0]), z0 + k * h, z0 + (k + 1) * h)) continue
      const top: XY = [c, z0 + (k + 0.4 + rnd() * 0.2) * h]
      q.forEach((u, j) => { const v = q[(j + 1) % 4]; K.tri(p, f.at(...u, -sunk), f.at(...v, -sunk), f.at(...top, out), [n(u), n(v), n(top)]) })
    }
  }
}

/** Dressed blocks up the edge of a wall, every other one longer. `edge` gives s at a height, `side` 1 for the right edge, -1 for the left. */
export function quoins(p: Part[], f: Facet, edge: (z: number) => number, side: 1 | -1, z0: number, z1: number, rnd: () => number, o: { h?: number; w?: number; over?: number; out?: number } = {}) {
  const h0 = o.h ?? 0.42, n = Math.round((z1 - z0) / h0), h = (z1 - z0) / n, over = o.over ?? 0.07
  for (let i = 0; i < n; i++) {
    const a = z0 + i * h + 0.015, b = a + h - 0.03, w = (o.w ?? 0.4) * (i % 2 ? 1.75 : 1) * (0.85 + rnd() * 0.3), x = Math.max(edge(a) * side, edge(b) * side) * side + over * side
    const c: Contour = side > 0 ? [[x - w, a], [x, a], [x, b], [x - w, b]] : [[x, a], [x + w, a], [x + w, b], [x, b]]
    const part = p[Math.floor(rnd() * p.length)]; slab(part, f, c, -0.25, o.out ?? 0.07); K.quad(part, f.at(...c[3], -0.25), f.at(...c[2], -0.25), f.at(...c[1], -0.25), f.at(...c[0], -0.25)) // its back, seen past the edge
  }
}

/** A narrow upright slit with a dark back; `frame` sets dressed stones round it. Returns its outline for `plate`. */
export function slit(p: { wall: Part; dark: Part; frame?: Part }, f: Facet, c: number, z0: number, z1: number, w = 0.18, depth = 0.25, round = false): Contour {
  const q = round ? K.arch(c, w, z0, z1 - w / 2, 4) : K.rect(c - w / 2, c + w / 2, z0, z1)
  K.reveal(p.wall, f, q, 0, q, -depth); K.fill(p.dark, f, q, -depth)
  if (p.frame) for (const s of [-1, 1]) { const x = c + s * (w / 2 + 0.02), y = x + s * 0.2; slab(p.frame, f, K.rect(Math.min(x, y), Math.max(x, y), z0 - 0.1, z1 + 0.1), 0, 0.07) }
  return q
}

/**
 * The crest of a wall: parapet, merlons and gaps along an open plan outline
 * (counter-clockwise, outside on the right). `top[i]` is the height of the
 * masonry over side i; next sides of the same height run through, elsewhere
 * the wall ends in a closed face. Every piece has a front, a back and a ridged
 * coping with its underside. `foot` is where the front face begins (a side
 * whose top is no higher draws none), `back` the foot of the inner face.
 */
export function crest(p: { wall: Part; cap: Part }, pts: XY[], top: number[], o: { foot: number; back: number; t?: number; cap?: (i: number) => number; over?: number; round?: boolean; lip?: number }) {
  const F = o.round ? bent(pts) : K.walls(pts), t = o.t ?? 0.45, e = o.over ?? 0.07, lip = o.lip ?? 0.09, H = o.cap ?? (() => 0.45), n = F.length
  F.forEach((f, i) => {
    const z = top[i], h = H(i), l = f.l, r = f.r, at = f.at, ends = [i === 0 || top[i - 1] !== z, i === n - 1 || top[i + 1] !== z]
    if (z > o.foot) K.plain(p.wall, f, o.foot, z)
    K.quad(p.wall, at(r(-t), o.back, -t), at(l(-t), o.back, -t), at(l(-t), z, -t), at(r(-t), z, -t))
    // the coping: [out, height] round its section, from the front foot over the ridge to the back foot
    const S: XY[] = lip ? [[e, z], [e, z + lip], [-t / 2, z + h], [-t - e, z + lip], [-t - e, z]] : [[e, z], [-t / 2, z + h], [-t - e, z]]
    const a = (d: number) => l(d) - (ends[0] && i > 0 && top[i - 1] < z ? e : 0), b = (d: number) => r(d) + (ends[1] && i < n - 1 && top[i + 1] < z ? e : 0)
    for (let k = 0; k + 1 < S.length; k++) { const [u, v] = [S[k], S[k + 1]]; K.quad(p.cap, at(a(u[0]), u[1], u[0]), at(b(u[0]), u[1], u[0]), at(b(v[0]), v[1], v[0]), at(a(v[0]), v[1], v[0])) }
    if (e) K.quad(p.cap, at(a(-t - e), z, -t - e), at(b(-t - e), z, -t - e), at(b(e), z, e), at(a(e), z, e))
    ends.forEach((end, k) => {
      if (!end) return
      const s = k ? r : l, c = k ? b : a, lo = Math.max(Math.min(o.back, o.foot), k ? (i < n - 1 ? top[i + 1] : -9) : i ? top[i - 1] : -9)
      if (lo < z) { const q = [at(s(-t), lo, -t), at(s(0), lo, 0), at(s(0), z, 0), at(s(-t), z, -t)]; if (k) K.quad(p.wall, q[1], q[0], q[3], q[2]); else K.quad(p.wall, q[0], q[1], q[2], q[3]) }
      const q = S.map((x) => at(c(x[0]), x[1], x[0])); for (let j = 1; j < q.length - 1; j++) if (k) K.tri(p.cap, q[0], q[j + 1], q[j]); else K.tri(p.cap, q[0], q[j], q[j + 1])
    })
  })
}

/** A bar of rectangular section along a path, closed at both ends: timbers, ropes, braces. `side` is its width direction. */
export function beam(p: Part, path: V3[], w: number, h: number, side: V3) {
  const n = path.length, ring = path.map((q, i): V3[] => {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(n - 1, i + 1)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1, u = d.map((x) => x / l)
    const v = [u[1] * side[2] - u[2] * side[1], u[2] * side[0] - u[0] * side[2], u[0] * side[1] - u[1] * side[0]], m = Math.hypot(...v) || 1
    return ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => [0, 1, 2].map((k) => q[k] + (side[k] * w * i) / 2 + ((v[k] / m) * h * j) / 2) as V3)
  })
  const Q = (a: V3, b: V3, c: V3, d: V3) => K.quad(p, a, b, c, d)
  for (let i = 0; i + 1 < n; i++) for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; Q(ring[i][k], ring[i][j], ring[i + 1][j], ring[i + 1][k]) }
  Q(ring[0][3], ring[0][2], ring[0][1], ring[0][0]); Q(ring[n - 1][0], ring[n - 1][1], ring[n - 1][2], ring[n - 1][3])
}

/**
 * The passage of a gate: side walls and a groined vault over [x0,x1] x [y0,y1]
 * (x across the road). Walls to `zs`, crown at `top`. The two ends stay open:
 * close them with `vaultEnd`.
 */
export function groinVault(p: { wall: Part; vault: Part }, x0: number, x1: number, y0: number, y1: number, zs: number, top: number, seg: number) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, a = (x1 - x0) / 2, b = (y1 - y0) / 2, u = vaultProfile(a, zs, top, seg)
  for (const [f, w] of [[flat([x1, y1], [x1, y0]), b], [flat([x0, y0], [x0, y1]), b]] as [Facet, number][])
    K.plate(p.wall, f, [[0, 0], [2 * w, 0], ...u.map(([t, z]): XY => [w + t * w, z]), ...u.slice(0, -1).reverse().map(([t, z]): XY => [w - t * w, z])])
  for (let i = 0; i + 1 < u.length; i++) for (const s of [-1, 1]) for (const k of [-1, 1]) {
    const [t0, z0] = u[i], [t1, z1] = u[i + 1] // t falls from 1 to 0 as the vault rises
    const web = (P: (t: number, w: number, z: number) => V3, turn: number) => { const q = [P(t0, 1, z0), P(t1, 1, z1), P(t1, t1, z1), P(t0, t0, z0)]; if (turn < 0) K.quad(p.vault, q[0], q[1], q[2], q[3]); else K.quad(p.vault, q[3], q[2], q[1], q[0]) }
    web((t, w, z) => [cx + s * t * a, cy + k * w * b, z], s * k)
    web((t, w, z) => [cx + s * w * a, cy + k * t * b, z], -s * k)
  }
}
/** Half a vault's section from the springing to the crown, as [share of the half width, height]. */
export function vaultProfile(half: number, zs: number, top: number, seg: number): XY[] {
  const r = (top - zs) / half, R = (1 + r * r) / 2, e = Math.asin(Math.min(1, r / R))
  return Array.from({ length: seg + 1 }, (_, i) => { const x = (e * i) / seg; return [i === seg ? 0 : 1 - R + R * Math.cos(x), zs + half * R * Math.sin(x)] })
}
/** The wall between a passage's vault and the narrower gateway at its end, seen from inside. `f` looks into the passage, c is the middle on it. */
export function vaultEnd(p: Part, f: Facet, c: number, half: number, zs: number, top: number, seg: number, gate: Contour) {
  const u = vaultProfile(half, zs, top, seg)
  K.plate(p, f, around(gate, [[c + half, 0], ...u.map(([t, z]): XY => [c + t * half, z]), ...u.slice(0, -1).reverse().map(([t, z]): XY => [c - t * half, z]), [c - half, 0]]))
}

/** Raises everything but the feet at z = 0, where the map draws the street above the model's base. */
export function lift(parts: { part: Part }[], by: number) {
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-6) part.pos[i] += by
}

// ===========================================================================
// EIGELSTEINTORBURG
// ===========================================================================
const ID = 'cologne-eigelsteintorburg'
const LIFT = 0.25
/** The two round towers: centre, radius below and above the ledge. */
const TE: XY = [11.7, 5.15], TW: XY = [-8.5, 5.15], RL = 5.5, RU = 5.2, LEDGE = 9.4
/** The gateway's axis. */
const AX = 1.84

function build(hi: boolean) {
  const tuff = new Part(), stone = new Part(), old = new Part(), dark = new Part(), win = new Part(), zinc = new Part()
  const rnd = random(11), S = (n: number, low: number) => (hi ? n : low)
  const rad = Math.PI / 180

  // ================ the two towers
  // merlon and gap by angle, on the east tower from its outer corner to the gate; the west one is its mirror image
  const cuts: [number, boolean][] = [[-15.5, true], [5.5, false], [15.5, true], [37.5, false], [47.5, true], [69.5, false], [79.5, true], [101.5, false], [111.5, true], [133.5, false], [143.5, true], [165.5, false], [175.5, true], [186, true]]
  const ring = (r: number): { pts: XY[]; up: boolean[]; mid: number[] } => { // round part only, from 5.5 degrees on
    const pts: XY[] = [], up: boolean[] = [], mid: number[] = []
    for (let i = 1; i + 1 < cuts.length; i++) { const [a, u] = cuts[i], b = cuts[i + 1][0], n = u && hi && b - a > 12 ? 2 : 1; for (let k = 0; k < n; k++) { const g = a + ((b - a) * k) / n; pts.push([TE[0] + r * Math.cos(g * rad), TE[1] + r * Math.sin(g * rad)]); up.push(u); mid.push(g + (b - a) / n / 2) } }
    const g = cuts[cuts.length - 1][0]; pts.push([TE[0] + r * Math.cos(g * rad), TE[1] + r * Math.sin(g * rad)])
    return { pts, up, mid }
  }
  for (const east of [true, false]) {
    const M = TE[0] + TW[0], yc = east ? 2.1 : 1.95, mir = (p: XY[]) => (east ? p : p.map(([x, y]): XY => [M - x, y]).reverse()), flip = <T,>(a: T[]) => (east ? a : [...a].reverse())
    // straight stretch from the outer corner, with its corner merlon, a gap and one more merlon
    const plan = (r: number) => { const a = ring(r), x = TE[0] + r, w = r > RU ? x - 0.25 : x - 0.3, X = (y: number) => w + ((x - w) * (y - yc)) / (TE[1] - yc); return { pts: mir([[w, yc], [X(3.35), 3.35], [X(4.15), 4.15], ...a.pts]), up: flip([true, false, true, ...a.up]), mid: flip([-90, -90, -45, ...a.mid]) } }
    const lo = plan(RL), up = plan(RU), FL = K.walls(lo.pts, false, true), FU = K.walls(up.pts, false, true)
    // below: rough masonry with rows of basalt, dressed stone towards the gate
    FL.forEach((f, i) => {
      const g = lo.mid[i], gate = g > 137, tuffy = !east && g < -50
      K.plain(gate ? stone : old, f, 0, LEDGE)
      const u = FU[i], q = [f.at(0, LEDGE, 0), f.at(f.w, LEDGE, 0), u.at(u.w, LEDGE + 0.28, 0), u.at(0, LEDGE + 0.28, 0)]
      K.quad(stone, q[0], q[1], q[2], q[3])
      if (g > 176) return
      if (gate) { if (hi) boulders(old, f, 0.1, LEDGE - 0.3, rnd, { row: 0.46, len: 0.62, gap: 0.1, corners: 4, out: 0.07, free: () => rnd() < 0.42 }); else cobbles(old, f, 0.1, LEDGE - 0.3, rnd, { row: 0.62, len: 0.95, free: () => rnd() < 0.36 }) }
      else if (!tuffy) { if (hi) boulders(dark, f, 0.05, LEDGE - 0.25, rnd, { row: 0.48, len: 0.62, gap: 0.08 }); else cobbles(dark, f, 0.05, LEDGE - 0.25, rnd, { row: 0.6, len: 0.86, sunk: 0.037 }) }
      // dressed stones mixed in near the gate
    })
    // above: small tuff blocks, plain but for its slits
    const TOP = 19.45, GAP = 18.45, FOOT = east ? 17.95 : 17.3
    FU.forEach((f, i) => {
      const g = up.mid[i], holes: Contour[] = []
      const has = (a: number) => (hi ? Math.abs(g - a) < 5.6 : false)
      if (has(64) || has(117)) holes.push(slit({ wall: tuff, dark, frame: stone }, f, f.w / 2, 13.15, 14.45))
      if (has(128) || has(149)) holes.push(slit({ wall: tuff, dark, frame: stone }, f, f.w / 2, 10.3, 11.5))
      K.plate(tuff, f, K.whole(f, LEDGE + 0.28, FOOT), holes)
    })
    const chord: XY[] = east ? [[6.5, yc], [14.85, yc]] : [[M - 14.85, yc], [-5.2, yc]], line = east ? [...chord, ...up.pts] : [...up.pts, ...chord], rim = up.up.map((u) => (u ? TOP : GAP)), tops = east ? [FOOT, TOP, ...rim] : [...rim, TOP, FOOT]
    crest({ wall: tuff, cap: dark }, line, tops, { foot: FOOT, back: east ? 17 : 16.2, round: true, cap: (i) => (tops[i] === GAP ? 0.3 : 0.45), lip: hi ? 0.09 : 0, over: hi ? 0.07 : 0 })
    { // roof
      const z = (y: number) => (east ? 17.2 + (y - 2) * 0.06 : 16.4 + (y - 2) * 0.15), r = K.walls(up.pts).map((f) => f.at(f.l(-0.35), 0, -0.35)), L = K.walls(up.pts).at(-1)!, e = L.at(L.r(-0.35), 0, -0.35)
      const inner: XY = [east ? 6.55 : -5.1, yc + 0.35], q = (east ? [inner, ...r, e] : [...r, e, inner]).map(([x, y]): V3 => [x, y, z(y)]), c: V3 = [east ? TE[0] : TW[0], 2.2, z(2.2)]
      for (let i = 0; i + 1 < q.length; i++) K.tri(zinc, q[i], q[i + 1], c)
      K.tri(zinc, q[q.length - 1], q[0], c)
    }
    // the flat side to the town
    const xa = east ? 6.7 : -14.0 + 0.25, xb = east ? 16.95 : -5.2, ua = east ? 6.7 : M - 16.6, ub = east ? 16.6 : -5.2, f = flat([ua, yc], [ub, yc]), g = flat([xa, yc], [xb, yc])
    const wall = { wall: tuff, glass: win, shaft: stone }, holes = (east ? [10.0, 13.55] : [-10.3, -7.35]).flatMap((x) => (east ? [9.9, 13.05] : hi ? [9.75, 13.05] : [13.05]).map((z0) => {
      const c = x - ua, H = z0 < 9.8 ? 0.65 : 1.46, h = K.biforium(wall, f, 0, { c, w: 1.76, z0, zs: z0 + H, lw: 0.76, lz: z0 + H - 0.08, seg: S(10, 4), lseg: S(6, 3), step: 0.16, depth: hi ? 0.3 : 0.16, r: hi ? 0.085 : 0 })
      if (hi) { K.bar(stone, f, [c - 0.95, z0 - 0.1], [c + 0.95, z0 - 0.1], 0.1, 0, 0.09); for (const k of [-1, 1]) K.bar(dark, f, [c + k * 0.43 - 0.38, z0 + H - 0.14], [c + k * 0.43 + 0.38, z0 + H - 0.14], 0.08, -0.46, -0.36, 'e') }
      return h
    }))
    K.plate(tuff, f, K.whole(f, LEDGE + 0.2, FOOT), holes)
    if (!east) { K.plain(tuff, g, 0, LEDGE + 0.2); K.moulding(stone, [[ua + 0.05, yc], [-5.2, yc]], false, hi ? [[0, 12.0], [0.1, 12.08], [0.1, 12.2], [0, 12.3]] : [[0, 12.0], [0.1, 12.12], [0, 12.3]]); continue }
    // the open vault of the east tower, where the boat hangs
    const c = 11.45, R = 3.45, zs = 5, seg = S(14, 6), mouth = K.arch(c - xa, 2 * R, 0, zs, seg)
    K.plate(tuff, g, around(mouth, [[g.w, 0], [g.w, LEDGE + 0.2], [0, LEDGE + 0.2], [0, 0]]))
    if (hi) voussoirs([tuff, stone, tuff], g, mouth, K.arch(c - xa, 2 * R + 0.8, 0, zs, seg), 0, 0.07, (i) => (i * 7) % 3)
    ;(hi ? boulders : cobbles)(dark, g, 0.1, LEDGE - 0.3, rnd, { s0: c + R - xa + 0.5, row: S(0.46, 0.5), len: S(0.5, 0.65), free: () => rnd() < 0.62 })
    const cy = 5, n = S(12, 5), inner: XY[] = [[c - R, yc], [c - R, cy], ...K.arc(c, cy, R, 180, 0, n).slice(1), [c + R, yc]]
    K.walls(inner, false, true).forEach((q) => { K.plain(old, q, 0, zs); (hi ? boulders : cobbles)(dark, q, 0.2, 2.9, rnd, { row: 0.54, len: S(0.5, 0.65), free: () => rnd() < 0.7 }) })
    const m = seg / 2
    for (let i = 0; i < seg; i++) { const a = (Math.PI * i) / seg, b = (Math.PI * (i + 1)) / seg, P = (t: number, y: number): V3 => [c + R * Math.cos(t), y, zs + R * Math.sin(t)]; K.quad(old, P(a, yc), P(b, yc), P(b, cy), P(a, cy)) }
    for (let k = 0; k < m; k++) for (let i = 0; i < n; i++) { const e0 = (k * Math.PI) / 2 / m, e1 = ((k + 1) * Math.PI) / 2 / m, a = (i * Math.PI) / n, b = ((i + 1) * Math.PI) / n, P = (t: number, e: number): V3 => [c + R * Math.cos(t) * Math.cos(e), cy + R * Math.sin(t) * Math.cos(e), zs + R * Math.sin(e)]; K.quad(old, P(b, e0), P(a, e0), P(a, e1), P(b, e1)) }
    if (hi) boat([c, 4.7, 5.6])
  }

  /** What is left of the cutter of the cruiser Cöln: a hull hung bow up on three lines. */
  function boat(at: V3) {
    const t = 28 * rad, yaw = 128 * rad, P = (l: number, w: number, h: number): V3 => { const a = l * Math.cos(t) - h * Math.sin(t), z = l * Math.sin(t) + h * Math.cos(t); return [at[0] + a * Math.cos(yaw) - w * Math.sin(yaw), at[1] + a * Math.sin(yaw) + w * Math.cos(yaw), at[2] + z] }
    const rows = [[-2.0, 0.62, 0.62], [-1.0, 0.8, 0.55], [0.2, 0.86, 0.55], [1.2, 0.7, 0.62], [2.0, 0.36, 0.72], [2.5, 0.04, 0.85]].map(([l, w, h]) => [[-w, h], [-w * 0.86, 0.1], [-w * 0.35, -0.3], [w * 0.35, -0.3], [w * 0.86, 0.1], [w, h]].map(([a, b]) => P(l, a, b)))
    const well = rows.map((r, i) => { const [l, w, h] = [[-1.9, 0.5, 0.62], [-1.0, 0.68, 0.55], [0.2, 0.74, 0.55], [1.2, 0.58, 0.62], [1.9, 0.27, 0.71], [2.3, 0.03, 0.8]][i]; return [P(l, -w, h), P(l, -w * 0.5, 0), P(l, w * 0.5, 0), P(l, w, h)] })
    for (let i = 0; i + 1 < rows.length; i++) {
      for (let k = 0; k < 5; k++) K.quad(stone, rows[i][k], rows[i][k + 1], rows[i + 1][k + 1], rows[i + 1][k])
      for (let k = 0; k < 3; k++) K.quad(old, well[i][k + 1], well[i][k], well[i + 1][k], well[i + 1][k + 1])
      K.quad(stone, well[i][0], rows[i][0], rows[i + 1][0], well[i + 1][0]); K.quad(stone, rows[i][5], well[i][3], well[i + 1][3], rows[i + 1][5])
    }
    const st = rows[0], bw = rows[rows.length - 1]; for (let k = 1; k < 5; k++) { K.tri(stone, st[0], st[k + 1], st[k]); K.tri(stone, bw[0], bw[k], bw[k + 1]) }
    K.quad(stone, st[0], well[0][0], well[0][3], st[5]); K.quad(old, well[0][0], well[0][1], well[0][2], well[0][3]); K.quad(stone, well[5][0], bw[0], bw[5], well[5][3])
    beam(dark, [P(-2.05, 0, -0.34), P(2.35, 0, -0.34), P(2.62, 0, 0.9)], 0.14, 0.28, [-Math.sin(yaw), Math.cos(yaw), 0])
    const hook: V3 = [at[0] - 0.1, at[1] + 0.1, 8.25]
    for (const q of [P(1.5, 0.45, 0.6), P(1.5, -0.45, 0.6), P(-1.3, 0, 0.5)]) beam(dark, [q, hook], 0.07, 0.07, [0.7071, 0.7071, 0])
    K.block(dark, hook[0] - 0.45, hook[0] + 0.45, hook[1] - 0.08, hook[1] + 0.08, 8.15, 8.3)
    beam(dark, [P(-0.1, -0.8, 0.45), P(-0.1, 0.8, 0.45)], 0.2, 0.06, [Math.cos(yaw) * Math.cos(t), Math.sin(yaw) * Math.cos(t), Math.sin(t)])
  }

  // ================ the middle: lower part to the town, spreading at the foot
  const YT = -5.6, YU = -5.4, XW = -5.35, XE = 6.85, SPRING = 4.8, STILT = 5.25, RISE = 3.6 // the capitals, and where the round of the arch begins above them
  const L: XY[] = [[-7.5, 0], [-7.35, 1.4], [-7.0, 3.3], [-6.55, 4.8], [-6.15, 6.5], [-5.65, 8.3], [-5.45, 9.95]], Rr: XY[] = [[9.95, 0], [9.5, 2], [9.0, 3.5], [8.6, 4.8], [8.15, 6.5], [7.5, 8.6], [7.0, 9.95]]
  const T = flat([-7.6, YT], [10.1, YT]), s = (x: number) => x + 7.6, seg = S(10, 5)
  const along = (E: XY[], z: number) => { const i = Math.max(1, E.findIndex((q) => q[1] >= z)), [a, b] = [E[i - 1], E[i]]; return a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) }
  const townIn = (e: number) => gateArch(s(AX), 6.6, STILT, RISE, seg, e)
  {
    const face = around(townIn(0.36), [...Rr, ...[...L].reverse()].map(([x, z]): XY => [s(x), z])), NZ = 7.1, EZ = 4.95
    const left = cut(face, 0, s(AX), -1), right = cut(face, 0, s(AX), 1)
    const niche = K.pointed(s(-4.0), 1.95, 3.05, 5.0, 1.5, S(5, 3))
    K.plate(stone, T, cut(left, 1, NZ, -1), [niche]); K.plate(stone, T, cut(right, 1, EZ, -1))
    const hole = slit({ wall: stone, dark }, T, s(-4.05), 7.65, 8.3, 0.2)
    K.plate(tuff, T, cut(left, 1, NZ, 1), [hole]); K.plate(tuff, T, cut(right, 1, EZ, 1))
    // the gateway's two steps
    const a = townIn(0.36), b = townIn(0)
    K.reveal(stone, T, a, 0, a, -0.35, false); for (let i = 1; i < a.length; i++) { const j = (i + 1) % a.length; K.quad(stone, T.at(...a[i], -0.35), T.at(...a[j], -0.35), T.at(...b[j], -0.35), T.at(...b[i], -0.35)) }
    K.reveal(stone, T, b, -0.35, b, -1.4, false)
    if (hi) voussoirs([stone, old, stone, stone], T, a, townIn(0.72), 0, 0.075, (i) => (i * 5) % 4); else voussoirs([stone], T, a, townIn(0.72), 0, 0.08)
    // the spreading sides
    const side = (E: XY[], y: number, sg: number) => { for (let i = 0; i + 1 < E.length; i++) { const [p, q] = [E[i], E[i + 1]], v: V3[] = [[p[0], YT, p[1]], [p[0], y, p[1]], [q[0], y, q[1]], [q[0], YT, q[1]]]; if (sg > 0) K.quad(stone, v[0], v[1], v[2], v[3]); else K.quad(stone, v[1], v[0], v[3], v[2]) } }
    side(Rr, -4.3, 1); side(L, -4.45, -1)
    const back = flat([10.1, -4.3], [6.7, -4.3]); K.plate(stone, back, [[0.15, 0], [3.4, 0], [3.4, 9.95], ...[...Rr].reverse().slice(0, -1).map(([x, z]): XY => [10.1 - x, z])])
    K.quad(stone, [7.0, YT, 9.95], [7.0, -4.3, 9.95], [XE - 0.1, -4.3, 9.95], [XE - 0.1, YT, 9.95])
    // edges of dressed stone, and darker blocks among the pale ones
    if (hi) {
      quoins([stone, stone, old], T, (z) => s(along(Rr, z)), 1, 5.0, 9.7, rnd, { over: 0.09 }); quoins([stone, stone, old], T, (z) => s(along(L, z)), -1, 7.15, 9.7, rnd, { over: 0.09 })
      const n = townIn(0.78), jam = (z: number) => { const q = [...n.slice(2)].reverse(); let x = n[0][0]; for (const [u, v] of q) if (v <= z && u < s(AX)) x = u; return x - s(0) }
      for (let z = 0.12; z < 7; z += 0.41) for (const sg of [-1, 1]) { let x = sg < 0 ? along(L, z) + 0.15 : 2 * AX - jam(z) + 0.1; const end = sg < 0 ? jam(z + 0.35) - 0.1 : along(Rr, z + 0.35) - 0.15; if (sg > 0 && z > 4.6) continue
        while (x < end - 0.3) { const w = 0.35 + rnd() * 0.5; if (x + w > end) break; const near = x < -2.85 && x + w > -5.15 && z > 2.6 && z < 6.9; const r = rnd(); if (!near && r < 0.4) slab(r < 0.07 ? dark : old, T, K.rect(s(x), s(x + w), z, z + 0.36), 0, 0.065); x += w + 0.06 } }
    } else for (const [x, z, w, basalt] of [[-6.7, 2.55, 0.8], [-5.5, 3.25, 0.7], [-5.0, 2.5, 0.9], [-6.1, 1.15, 0.9], [-3.7, 1.15, 0.8], [-6.9, 0.3, 0.8], [-4.3, 2.1, 0.7, 1], [-3.8, 1.65, 0.8, 1], [-4.5, 0.25, 1.3, 1],
      [6.3, 4.0, 0.8], [6.9, 3.1, 1.0], [6.2, 2.3, 0.9], [7.5, 2.0, 0.9], [6.7, 1.4, 1.1], [8.0, 0.9, 1.3], [6.4, 0.3, 0.9], [7.8, 0.2, 0.9, 1]])
      cobbles(basalt ? dark : old, T, z, z + 0.5, rnd, { s0: s(x), s1: s(x + w), out: 0.08 })
    K.moulding(old, [[-5.5, YT], [7.05, YT]], false, hi ? [[-0.05, 9.72], [0.1, 9.82], [0.1, 9.98], [-0.22, 10.16]] : [[0, 9.74], [0.09, 9.95], [-0.22, 10.16]])
    peasant(T, niche)
  }
  /** The Kölsche Boor in his niche: shield, flail, keys and plumed helmet, as bold masses. */
  function peasant(f: Facet, niche: Contour) {
    K.sink(stone, f, niche, 0, 0.45, [], old); const c = s(-4.0), z = 3.05
    if (hi) { const o = K.pointed(c, 2.35, 3.05, 5.0, 1.75, 5); voussoirs([stone], f, niche, o, 0, 0.075) }
    const lump = (part: Part, rings: [number, number, number, number, number][], n: number) => { // s, z, half width, how far out, how deep
      const R = rings.map(([x, h, w, o, d]) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return f.at(x + w * Math.cos(a), h, o - d + d * Math.sin(a)) }))
      for (let k = 0; k + 1 < R.length; k++) for (let i = 0; i < n; i++) K.quad(part, R[k][i], R[k][i + 1], R[k + 1][i + 1], R[k + 1][i])
      const cap = (r: V3[], up: boolean) => { for (let i = 1; i < n; i++) if (up) K.tri(part, r[0], r[i], r[i + 1]); else K.tri(part, r[0], r[i + 1], r[i]) }
      cap(R[0], false); cap(R[R.length - 1], true)
    }
    const n = S(6, 3)
    lump(stone, [[c + 0.05, z + 0.55, 0.42, 0.06, 0.42], [c + 0.02, z + 1.55, 0.3, 0.0, 0.4], [c, z + 1.7, 0.27, 0.0, 0.4], [c + 0.02, z + 2.3, 0.36, 0.02, 0.42], [c + 0.02, z + 2.42, 0.16, -0.04, 0.3]], n) // coat
    lump(stone, [[c + 0.03, z + 2.4, 0.11, -0.05, 0.26], [c + 0.04, z + 2.55, 0.15, 0, 0.3], [c + 0.04, z + 2.78, 0.15, 0, 0.3]], n) // head
    lump(stone, [[c + 0.04, z + 2.74, 0.27, 0.08, 0.42], [c + 0.04, z + 2.82, 0.2, 0.03, 0.36], [c + 0.04, z + 2.98, 0.13, -0.05, 0.28]], n) // helmet
    if (!hi) { slab(stone, f, [[c - 0.72, z + 0.02], [c - 0.15, z + 1.1], [c - 0.35, z + 1.45], [c - 1.0, z + 1.3]], -0.4, 0.14); return }
    for (const [x, l] of [[c - 0.12, 0.03], [c + 0.3, 0.02]]) { lump(stone, [[x, z + 0.12, 0.09, 0.02, 0.3], [x - 0.02, z + 0.6, 0.12, 0, 0.3]], 4); lump(stone, [[x + l, z + 0.01, 0.12, 0.2, 0.55], [x + l, z + 0.14, 0.08, 0.12, 0.45]], 4) } // legs, shoes
    for (const [x, h] of [[-0.12, 0.34], [0.04, 0.42], [0.2, 0.3]]) slab(stone, f, [[c + 0.04, z + 2.95], [c + 0.04 + x + 0.1, z + 2.98 + h * 0.6], [c + 0.04 + x, z + 2.95 + h], [c + 0.04 + x - 0.1, z + 2.98 + h * 0.7]], -0.4, -0.08 + (x > 0.1 ? 0.03 : 0)) // plumes
    const sh: XY[] = [[-0.28, 0.0], [-0.1, 0.5], [-0.12, 1.05], [-0.36, 1.33], [-0.72, 1.36], [-1.0, 1.12], [-0.96, 0.72]] // kite shield, leaning
    slab(stone, f, sh.map(([x, y]): XY => [c + x, z + y]), -0.42, 0.16); slab(old, f, [[c - 0.3, z + 0.3], [c - 0.22, z + 0.75], [c - 0.38, z + 1.18], [c - 0.68, z + 1.2], [c - 0.86, z + 0.85]], 0.16, 0.225)
    const A = (x: number, y: number, d: number): V3 => f.at(c + x, z + y, d)
    beam(stone, [A(-0.3, 2.25, -0.08), A(-0.52, 1.75, 0.0), A(-0.72, 1.32, 0.12)], 0.2, 0.2, [0, -1, 0]); beam(stone, [A(0.32, 2.25, -0.08), A(0.62, 2.05, 0.02), A(0.8, 2.55, 0.08)], 0.2, 0.18, [0, -1, 0]) // arms
    beam(dark, [A(0.82, 0.55, 0.05), A(0.8, 2.7, 0.1)], 0.07, 0.07, [0, -1, 0]); beam(stone, [A(0.8, 2.62, 0.1), A(0.78, 3.5, 0.1)], 0.13, 0.15, [0, -1, 0]) // flail
    slab(stone, f, [[c + 0.62, z + 0.01], [c + 0.94, z + 0.01], [c + 0.93, z + 0.62], [c + 0.66, z + 0.68]], -0.42, 0.12, 0.1) // sheaf
    slab(dark, f, [[c + 0.6, z + 1.62], [c + 0.74, z + 1.62], [c + 0.72, z + 1.95], [c + 0.62, z + 1.95]], -0.5, 0.02) // keys
    slab(old, f, [[c - 0.3, z + 1.62], [c + 0.32, z + 1.62], [c + 0.31, z + 1.74], [c - 0.29, z + 1.74]], -0.2, 0.05) // belt
  }

  { // ================ the middle: upper storeys
    const TOP = 19.0, U = flat([XW, YU], [XE, YU]), u = (x: number) => x - XW, W = { wall: tuff, glass: win, shaft: stone }, holes: Contour[] = []
    for (const x of [-0.23, 3.49]) for (const z0 of [10.75, 14.64]) {
      const c = u(x); holes.push(K.biforium(W, U, 0, { c, w: 2.1, z0, zs: z0 + 1.98, lw: 0.94, lz: z0 + 1.86, seg: S(12, 4), lseg: S(8, 3), step: 0.17, depth: hi ? 0.3 : 0.16, r: hi ? 0.1 : 0 }))
      if (hi) { K.bar(stone, U, [c - 1.12, z0 - 0.11], [c + 1.12, z0 - 0.11], 0.11, 0, 0.1); for (const k of [-1, 1]) { const m = c + k * 0.51; K.bar(dark, U, [m - 0.47, z0 + 1.76], [m + 0.47, z0 + 1.76], 0.1, -0.47, -0.36, 'e'); for (const e of [-0.47, 0.4]) K.bar(dark, U, [m + e, z0 + 0.04], [m + e + 0.07, z0 + 0.04], 1.74, -0.47, -0.38) } }
    }
    for (const [z0, z1] of [[11.55, 12.15], [14.4, 15.0], [17.1, 17.7]]) holes.push(slit({ wall: tuff, dark }, U, u(-4.05), z0, z1, 0.2))
    K.plate(tuff, U, K.rect(0, XE - XW, 10.0, TOP), holes)
    if (hi) { quoins([stone, stone, old], U, () => XE - XW, 1, 10.25, 17.6, rnd, { w: 0.32 }); quoins([stone, stone, old], U, () => 0, -1, 10.25, 17.6, rnd, { w: 0.3 }) }
    K.plain(tuff, flat([XE, YU], [XE, 4.85]), 0, TOP); K.plain(tuff, flat([XW, 4.4], [XW, YU]), 0, TOP)
    const N = flat([XE, 4.85], [-3.75, 4.85]), slits = hi ? [4.69, 2.12, -0.42].map((x) => slit({ wall: tuff, dark }, N, XE - x, 15.2, 16.75)) : []
    K.plate(tuff, N, K.rect(0, N.w, 14.0, TOP), slits)
    if (!hi) for (const x of [4.69, 2.12, -0.42]) slab(dark, N, K.rect(XE - x - 0.12, XE - x + 0.12, 15.2, 16.75), 0, 0.06)
    // the crest: plain coping to the town, merlons to the field
    const pts: XY[] = [[XW, 1.5], [XW, YU], [XE, YU], [XE, 2.6], [XE, 4.85], [5.55, 4.85], [4.55, 4.85], [2.6, 4.85], [1.58, 4.85], [-0.38, 4.85], [-1.42, 4.85], [-3.3, 4.85], [-3.3, 3.9]]
    const m = [19, 19, 19, 20.65, 20.65, 19.3, 20.65, 19.3, 20.65, 19.3, 20.65, 20.65]
    crest({ wall: tuff, cap: dark }, pts, m, { foot: TOP, back: 18, cap: (i) => (m[i] === 19.3 ? 0.3 : 0.48), lip: hi ? 0.1 : 0, over: hi ? 0.07 : 0.03 })
    // roofs, the strip over the stairs higher
    const z = (y: number) => 18.75 + y * 0.075, a = XW + 0.4, b = -2.6, c = XE - 0.4, y0 = YU + 0.4, y1 = 4.4
    K.quad(zinc, [b, y0, z(y0)], [c, y0, z(y0)], [c, y1, z(y1)], [b, y1, z(y1)]); K.quad(zinc, [a, y0, z(y0) + 0.5], [b, y0, z(y0) + 0.5], [b, 1.2, z(1.2) + 0.5], [a, 1.2, z(1.2) + 0.5]); K.quad(zinc, [-3.95, 4.3, z(4.3)], [-3.2, 4.3, z(4.3)], [-3.2, 4.88, z(4.88)], [-3.95, 4.88, z(4.88)]); K.quad(zinc, [-3.2, 2, z(2)], [b, 2, z(2)], [b, y1, z(y1)], [-3.6, y1, z(y1)]); K.quad(zinc, [b, y0, z(y0)], [b, 1.2, z(1.2)], [b, 1.2, z(1.2) + 0.5], [b, y0, z(y0) + 0.5])
    // ---- the stair turret
    const P: XY[] = [[XW, 0.9], [-2.25, 0.9], [-2.25, 3.3], [-3.9, 4.86], [XW, 3.3]], E = 22.15
    K.walls(P, true).forEach((f) => K.plain(tuff, f, 16, E))
    K.moulding(tuff, P, true, hi ? [[0, E - 0.36], [0.12, E - 0.3], [0.12, E - 0.18], [0.24, E - 0.08], [0.24, E]] : [[0, E - 0.3], [0.24, E]])
    const o = K.walls(P, true).map((f) => { const q = f.at(f.l(0.34), 0, 0.34); return [q[0], q[1]] as XY }), apex: V3 = [-3.8, 2.6, 24.5]
    K.coneRoof(dark, o.map(([x, y]): V3 => [x, y, E + 0.02]), apex, { closed: true, floor: true })
    if (hi) { K.spire(zinc, K.ngon(apex[0], apex[1], 0.07, 5), 24.3, [apex[0], apex[1], 25.65]); K.ball(zinc, apex[0], apex[1], 24.75, 25.0, 0.16, 6) } else K.spire(zinc, K.ngon(apex[0], apex[1], 0.1, 3), 24.3, [apex[0], apex[1], 25.65])
    // ---- the slanting corner between the middle and the east tower
    const f = flat([XE - 0.05, 0.5], [8.4, 2.15]), w = f.w, tip: V3 = [XE - 0.05, 2.15, 7.9], up: V3 = [XE - 0.05, 2.15, 17.0]
    K.plain(tuff, f, 9.5, 16.1); K.tri(tuff, tip, f.at(w, 9.5, 0), f.at(0, 9.5, 0)); K.tri(stone, f.at(-0.1, 16.1, 0.1), f.at(w + 0.1, 16.1, 0.1), up); K.quad(stone, f.at(-0.1, 15.95, 0.1), f.at(w + 0.1, 15.95, 0.1), f.at(w + 0.1, 16.1, 0.1), f.at(-0.1, 16.1, 0.1)); K.quad(stone, f.at(w + 0.1, 15.95, 0.1), f.at(-0.1, 15.95, 0.1), f.at(-0.1, 15.95, -0.1), f.at(w + 0.1, 15.95, -0.1))
    if (hi) { // rainwater pipe, and a beast's head at each corner
      K.block(zinc, XE + 0.02, XE + 0.14, YU + 0.5, YU + 0.62, 9.9, 18.4); K.block(zinc, XE, XE + 0.24, YU + 0.4, YU + 0.72, 18.3, 18.65)
      for (const [x, sg] of [[XE, 1], [XW, -1]]) { const y = YU + 0.22, q = (l: number, h: number): V3 => [x + sg * l, y, h]; beam(dark, [q(-0.1, 15.1), q(0.32, 15.3), q(0.5, 15.36)], 0.24, 0.26, [0, 1, 0]); beam(dark, [q(0.46, 15.42), q(0.75, 15.3)], 0.16, 0.18, [0, 1, 0]); for (const e of [-0.08, 0.08]) K.block(dark, x + sg * 0.42 - 0.04, x + sg * 0.42 + 0.04, y + e - 0.03, y + e + 0.03, 15.44, 15.62) }
    }
  }

  { // ================ the field side: gateway in three steps, wooden gallery
    const N = flat([6.7, 5.0], [-3.5, 5.0]), n = (x: number) => 6.7 - x, arch = (e: number) => gateArch(n(AX), 5.85, 3.8, 3.7, seg, e), Y2 = 2.35
    K.plate(stone, N, around(arch(0.8), [[N.w, 0], [N.w, 9.6], [0, 9.6], [0, 0]]))
    let d = 0
    for (const e of [0.8, 0.4]) { const a = arch(e), b = arch(e - 0.4); K.reveal(stone, N, a, d, a, d - 0.35, false); d -= 0.35; for (let i = 1; i < a.length; i++) { const j = (i + 1) % a.length; K.quad(stone, N.at(...a[i], d), N.at(...a[j], d), N.at(...b[j], d), N.at(...b[i], d)) } }
    K.reveal(stone, N, arch(0), d, arch(0), Y2 - 5, false)
    voussoirs([old], N, arch(0.8), arch(1.12), 0, 0.07)
    if (hi) {
      const prof: [number, number][] = [[-0.02, 3.44], [0.11, 3.56], [0.11, 3.7], [-0.02, 3.79]], h = 2.925
      K.moulding(stone, [[AX + h + 1.6, 5], [AX + h + 0.8, 5], [AX + h + 0.8, 4.65], [AX + h + 0.4, 4.65], [AX + h + 0.4, 4.3], [AX + h, 4.3], [AX + h, Y2]], false, prof)
      K.moulding(stone, [[AX - h, Y2], [AX - h, 4.3], [AX - h - 0.4, 4.3], [AX - h - 0.4, 4.65], [AX - h - 0.8, 4.65], [AX - h - 0.8, 5], [AX - h - 1.6, 5]], false, prof)
      const t: [number, number][] = [[-0.02, SPRING - 0.25], [0.1, SPRING - 0.12], [0.1, SPRING], [-0.02, SPRING + 0.08]], k = 3.3
      K.moulding(stone, [[AX + k, -4.2], [AX + k, YT + 0.35], [AX + k + 0.36, YT + 0.35], [AX + k + 0.36, YT], [AX + k + 0.8, YT]], false, t)
      K.moulding(stone, [[AX - k - 0.8, YT], [AX - k - 0.36, YT], [AX - k - 0.36, YT + 0.35], [AX - k, YT + 0.35], [AX - k, -4.2]], false, t)
      for (const [a, b] of [[0.05, 1.55], [N.w - 1.55, N.w - 0.05]]) boulders(old, N, 0.1, 7.6, rnd, { s0: a, s1: b, row: 0.44, len: 0.5, corners: 4, out: 0.07, free: (x, y, z) => rnd() < 0.45 && !(z > 2.7 && z < 4.4) && !(z > 4 && (a < 1 ? y > 1.1 : x < N.w - 1.1)) })
    }
    // ---- the passage
    const V = { x0: AX - 3.65, x1: AX + 3.65, y0: -4.2, y1: Y2, zs: 4.7, top: 9.3 }, vs = S(8, 3)
    groinVault({ wall: old, vault: old }, V.x0, V.x1, V.y0, V.y1, V.zs, V.top, vs)
    const fa = flat([V.x0 - 1, V.y1], [V.x1 + 1, V.y1]), fb = flat([V.x1 + 1, V.y0], [V.x0 - 1, V.y0])
    vaultEnd(stone, fa, 4.65, 3.65, V.zs, V.top, vs, gateArch(4.65, 5.85, 3.8, 3.7, seg)); vaultEnd(stone, fb, 4.65, 3.65, V.zs, V.top, vs, gateArch(4.65, 6.6, STILT, RISE, seg))
    for (const f of [flat([V.x1, V.y1], [V.x1, V.y0]), flat([V.x0, V.y0], [V.x0, V.y1])]) { if (hi) boulders(dark, f, 0.1, 3.7, rnd, { row: 0.45, len: 0.5, corners: 4 }); else cobbles(dark, f, 0.1, 3.7, rnd, { row: 0.56, len: 0.8 }) }
    // ---- portcullis, drawn up
    const under = (x: number) => { const h = 2.925, R = (h * h + 3.7 * 3.7) / (2 * h), q = Math.abs(x - AX) + R - h; return 3.8 + Math.sqrt(Math.max(0, R * R - q * q)) }
    const m = S(14, 9), p = 5.85 / m, w = hi ? 0.25 : 0.34, y = 3.1
    for (let i = 0; i < m; i++) { const x = AX - 2.925 + (i + 0.5) * p, top = under(Math.abs(x - AX) > w / 2 ? x - Math.sign(x - AX) * (w / 2) : AX) + 0.05, lo = 5.15; if (top < lo + 0.25) continue
      const c: XY[] = [[x - w / 2, lo], [x, lo - 0.28], [x + w / 2, lo], [x + w / 2, top], [x - w / 2, top]], q = (v: XY, k: number): V3 => [v[0], y + k, v[1]]
      for (const k of [1, -1]) { const g = c.map((v) => q(v, 0.07 * k)); for (let j = 1; j < 4; j++) if (k < 0) K.tri(dark, g[0], g[j], g[j + 1]); else K.tri(dark, g[0], g[j + 1], g[j]) }
      c.forEach((v, j) => { const o = c[(j + 1) % 5]; if (j !== 3) K.quad(dark, q(v, 0.07), q(o, 0.07), q(o, -0.07), q(v, -0.07)) }) }
    for (const z of hi ? [5.75, 6.75] : [5.8]) { const l = (() => { let x = 0; while (under(AX + x) > z + 0.1) x += 0.02; return x })(); K.block(dark, AX - l, AX + l, y - 0.12, y + 0.12, z, z + 0.2) }
    // ---- the gallery on its curved braces, between the towers
    const G = 8.2, F0 = 9.05, SILL = 11.15, EAVE = 11.6, xe = (y: number, r = 5.0) => TE[0] - Math.sqrt(r * r - (y - TE[1]) ** 2), xw = (y: number, r = 5.0) => TW[0] + Math.sqrt(r * r - (y - TW[1]) ** 2)
    const gf = flat([xe(G), G], [xw(G), G]), gw = gf.w
    K.plate(dark, gf, K.rect(0, gw, F0, SILL)); K.quad(dark, [xw(5), 4.95, F0], [xw(G), G, F0], [xe(G), G, F0], [xe(5), 4.95, F0])
    K.plate(zinc, gf, K.rect(0, gw, SILL, EAVE + 0.1), [], -0.12); K.quad(dark, gf.at(0, SILL, 0), gf.at(gw, SILL, 0), gf.at(gw, SILL, -0.12), gf.at(0, SILL, -0.12))
    const posts = hi ? 7 : 5; for (let i = 0; i < posts; i++) { const c = 0.75 + ((gw - 1.5) * i) / (posts - 1); K.bar(dark, gf, [c - 0.12, SILL], [c + 0.12, SILL], EAVE - SILL + 0.05, -0.12, 0.02, 't'); if (hi && i % 2) for (const sg of [-1, 1]) slab(dark, gf, sg > 0 ? [[c + 0.12, SILL + 0.05], [c + 0.5, EAVE], [c + 0.12, EAVE]] : [[c - 0.12, SILL + 0.05], [c - 0.12, EAVE], [c - 0.5, EAVE]], -0.12, -0.02) }
    if (hi) for (let i = 0, k = 40; i < k; i++) { const a = 0.35 + ((gw - 0.7) * i) / k; K.bar(dark, gf, [a, F0 + (i % 3) * 0.03], [a + ((gw - 0.7) / k) * 0.72, F0 + (i % 3) * 0.03], SILL - F0 - 0.09, 0, 0.06) }
    K.bar(dark, gf, [0, SILL - 0.12], [gw, SILL - 0.12], 0.14, 0, hi ? 0.12 : 0.08)
    // roof, flatter towards the eave
    const rz: XY[] = [[4.95, 14.0], [6.0, 13.0], [7.1, 12.25], [8.0, 11.85], [8.75, 11.62]], rr = hi ? rz : [rz[0], rz[2], rz[4]]
    for (let i = 0; i + 1 < rr.length; i++) { const [[a, za], [b, zb]] = [rr[i], rr[i + 1]]; K.quad(dark, [xw(b), b, zb], [xw(a), a, za], [xe(a), a, za], [xe(b), b, zb]) }
    { const b = 8.75, zb = 11.62; K.quad(dark, [xw(b), b, zb - 0.14], [xw(b), b, zb], [xe(b), b, zb], [xe(b), b, zb - 0.14]); K.quad(dark, [xe(G - 0.2), G - 0.2, zb + 0.02], [xw(G - 0.2), G - 0.2, zb + 0.02], [xw(b), b, zb - 0.14], [xe(b), b, zb - 0.14]) }
    K.block(stone, -3.5, 6.7, 4.7, 5.12, 13.9, 14.14, 0.06, 'n')
    // braces: a quarter curve from the tower wall up to the floor
    const nb = S(7, 3)
    for (const by of hi ? [5.5, 6.75, 7.95] : [5.6, 7.9]) for (const sg of [1, -1]) {
      const x0 = sg > 0 ? xe(by, RL) + 0.12 : xw(by, RL) - 0.12, x1 = AX + sg * 2.6, z0 = 5.9
      beam(dark, Array.from({ length: nb + 1 }, (_, i): V3 => { const a = (Math.PI / 2) * (i / nb); return [x1 + (x0 - x1) * Math.cos(a), by, z0 + (F0 + 0.02 - z0) * Math.sin(a)] }), 0.24, 0.3, [0, 1, 0])
    }
  }

  { // ================ the stair annexe of 1889-92 west of the middle, and the scar of the city wall
    const x0 = -7.82, y0 = -4.5, y1 = 2.05, Z = 9.45, f = flat([x0, y0], [XW + 0.1, y0]), g = flat([x0, y1], [x0, y0]), BASE = 4.2
    K.plain(stone, f, 0, BASE); K.plain(stone, g, 0, BASE)
    const a = slit({ wall: tuff, dark }, f, 1.1, 6.05, 6.85, 0.2)
    K.plate(tuff, f, K.rect(0, f.w, BASE, Z), [a]); K.plain(tuff, g, BASE, Z)
    K.moulding(stone, [[x0, y1], [x0, y0], [XW + 0.1, y0]], false, hi ? [[0, BASE - 0.12], [0.1, BASE - 0.05], [0.1, BASE + 0.05], [0, BASE + 0.14]] : [[0, BASE - 0.1], [0.09, BASE], [0, BASE + 0.12]])
    K.moulding(tuff, [[x0, y1], [x0, y0], [XW + 0.1, y0]], false, hi ? [[0, Z - 0.3], [0.1, Z - 0.2], [0.1, Z - 0.1], [0.2, Z], [0.2, Z + 0.1], [0, Z + 0.1]] : [[0, Z - 0.25], [0.2, Z], [0.2, Z + 0.1], [0, Z + 0.1]])
    const q: V3[] = [[x0 - 0.1, y0 - 0.1, Z + 0.23], [XW + 0.1, y0 - 0.1, Z + 0.6], [XW + 0.1, y1, Z + 0.6], [x0 - 0.1, y1, Z + 0.23]]
    K.roofSlab(zinc, q, 0.2); K.tri(tuff, f.at(0, Z, 0.02), f.at(f.w, Z, 0.02), f.at(f.w, Z + 0.45, 0.02))
    if (hi) { boulders(old, f, 0.1, BASE - 0.2, rnd, { row: 0.45, len: 0.55, corners: 4, out: 0.07, free: () => rnd() < 0.4 }); boulders(old, g, 0.1, BASE - 0.2, rnd, { row: 0.45, len: 0.55, corners: 4, out: 0.07, free: () => rnd() < 0.4 }) }
    // stub of the wall on the west tower: high beside the tower, lower outside
    K.block(tuff, -14.35, -12.6, 0.95, 4.45, 0, 11.7, 0.9, 'w')
    for (const w of [flat([-14.35, 4.45], [-14.35, 0.95]), flat([-14.35, 0.95], [-12.6, 0.95])]) (hi ? boulders : cobbles)(dark, w, 0.1, 8.5, rnd, { row: S(0.5, 0.54), len: S(0.55, 0.7), free: () => rnd() < 0.5 })
  }

  // floodlit on the town side in warm light (night photo); the field side dimmer
  const lit = (k: number) => (p: V3, n: V3) => (n[2] > 0.6 ? 0.08 : k * (n[1] < 0.2 ? 0.95 - 0.2 * Math.min(1, p[2] / 20) : 0.5))
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: tuff, material: { ...finish('eigelstein-tuff', 0xc4b69e), floodlight: lit(1) } },
    { part: stone, material: { ...finish('eigelstein-trachyte', 0xb3a999), floodlight: lit(0.95) } },
    { part: old, material: { ...finish('eigelstein-old-masonry', 0x8f867a), floodlight: lit(0.9) } },
    { part: dark, material: { ...finish('eigelstein-basalt', 0x4c4845), floodlight: lit(0.5) } },
    { part: win, material: { ...PALETTE.window, color: 0x74818e } },
    { part: zinc, material: finish('eigelstein-zinc', 0xa9afb1) },
  ]
  lift(parts, LIFT)
  if (process.env.N) console.log(parts.map((p) => [p.material.name, p.part.triangles].join(' ')).join(', '))
  return parts
}

if (import.meta.main) for (const hi of process.env.LOW ? [false] : [false, true]) {
  const parts = build(hi), title = 'Eigelsteintorburg, Köln'
  const tris = parts.reduce((n, { part }) => n + part.triangles, 0), bytes = writeGlb(title, parts).length
  if (!process.env.OPEN) closeUp(parts, roomFor(tris, hi ? 36000 : 6300, bytes, hi ? 1.42e6 : 248.5e3))
  const out = writeGlb(title, parts), n = parts.reduce((n, { part }) => n + part.triangles, 0)
  await Bun.write(`${import.meta.dir}/../models/${ID}${hi ? '.detail' : ''}.glb`, out)
  console.log(`${hi ? 'detail' : 'low'}: ${tris} triangles, ${n} closed, ${(out.length / 1000).toFixed(0)} KB`)
}
