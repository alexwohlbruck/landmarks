/**
 * St. Nicholas Roman Catholic Cathedral, Velyka Vasylkivska 77, Kyiv: the neo-Gothic church of 1899-1909 with two pierced
 * spires, a rose window, terracotta portals, a transept, a crossing turret and a polygonal apse.
 *
 * Frame: -y is the street front (WSW), +y the apse (bearing 69.46), +x the south side. y = 0 is the pavement before the
 * portals. The map's ground rises about 2.7 m from there to the apse, so the base of blocks runs straight down to 0
 * all round and windows, porches and doors at the back start above that ground.
 *
 * Sources
 * - OpenStreetMap way 52572573 (ODbL), https://www.openstreetmap.org/way/52572573: place, axis, transept. Its outline is
 *   rough (aisles too narrow, the apse missing), so the plan follows the aerial photo.
 * - Height about 60 m (published: OpenStreetMap, https://en.wikipedia.org/wiki/St._Nicholas_Roman_Catholic_Cathedral,_Kyiv),
 *   55 x 24 m overall (published by Ukrinform). One report says 65 m.
 * - Evidence photos, Wikimedia Commons. Seven cameras were solved together against the 60 m tips:
 *   Church of St.Nicholas 01.jpg, 02.jpg (KyivMax, CC BY-SA 4.0): plan, roofs, front from the air
 *   1.Київ Костьол св. Миколая.JPG, 1.Київ (44).JPG, 1.Київ (Комплекс костьолу Св. Миколая.jpg (Neovitaha777, CC BY-SA 4.0): front, rear, back corner
 *   Вид на Миколаївський костел зі сторони готелю.jpg, Центральний фасад ... 14.06.2021.jpg, Напівбічна сторона ... 14.06.21.jpg (Марися Лебідь, CC BY-SA 4.0)
 *   Большая Васильковская, 75. Комплекс костёла.jpg (Константинъ, CC BY-SA 4.0): north side of the tower and nave
 *   Костел св. Николая, вид сбоку.jpg (Tillottama, CC BY-SA 4.0), Київ Костьол св Миколая 4.jpg (SnizhokAM, CC BY-SA 4.0): north side, chapel
 *   Бокова частика костелу.jpg (Ksu Shmalko, CC BY-SA 4.0): south side, stair turret
 *   St. Nicholas Cathedral, Kyiv DSC 4774.jpg (Posterrr, CC BY-SA 4.0): rose and portal
 *   Костьол св. Миколая DJI 0049, 0052, 0057, 0058.jpg (Brizhnichenko, CC BY-SA 4.0): night from the air
 *   Костел святого Миколая 24.06.2026.jpg (Serova HDNB, CC BY-SA 4.0): newest state
 *   Destructions in Kyiv after Russian attack, 2024-12-20 (78).jpg (Kyiv City State Administration, CC BY 4.0): damage
 * No look-only photos were used.
 *
 * Numbers: tips 60 m published. Measured from the solved photos (about 0.3 m): towers, cornice 30.9, string 19, ridge 26.95,
 * eaves 19.35, turret 46.4, gables, apse, bays, dormers. Estimated: depths of reveals and buttress steps, base and sill
 * heights at the back (hidden by a wall in the photos), the sacristies' plan. Invented: nothing of its own, but the south
 * transept gable mirrors the north one, and the sides of the apse next to the choir are plain, because no photo shows them.
 * State: modelled whole. The fire of 2021 and the blast of December 2024 damaged roof, rose and front; in June 2026 the
 * building stands with plain panes. The banner, hoarding and metal porch before the doors are temporary and left out, as are
 * the crosses once on the big spires (both tips were blunt in 2021 and 2026).
 */
import earcut from 'earcut'
import { cross, Part, sub, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { block, lathe, mould, ngon, on, save, type Plane } from './kyiv-saint-sophia-cathedral'
import { girdle, shift, soft, type P2 } from './kyiv-st-volodymyrs-cathedral'
import { cull } from './kyiv-pokrovsky-st-nicholas-cathedral'

// ---------------------------------------------------------------------------
// Small Gothic kit. Map frame: x to the south side, y to the apse, z up, metres.
// ---------------------------------------------------------------------------

/** An upright plane through (x, y) that looks along (nx, ny); u runs to the right seen from outside. */
const pl = (x: number, y: number, nx: number, ny: number): Plane => ({ o: [x, y, 0], n: [nx, ny, 0], u: [-ny, nx, 0] })
type Map2 = (q: P2) => V3
/** A flat polygon with holes, mapped into space; faces the side from which the plane is seen. */
const fill = (p: Part, l: P2[], holes: P2[][], f: Map2) => {
  const all = [l, ...holes].flat(), at: number[] = []; let k = l.length; for (const h of holes) { at.push(k); k += h.length }
  const t = earcut(all.flat(), at)
  for (let i = 0; i < t.length; i += 3) { const [A, B, C] = [all[t[i]], all[t[i + 1]], all[t[i + 2]]], w = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); if (Math.abs(w) < 1e-7) continue; p.tri(f(A), f(w > 0 ? B : C), f(w > 0 ? C : B)) }
}
const face = (p: Part, P: Plane, l: P2[], holes: P2[][] = [], d = 0) => fill(p, l, holes, (q) => on(P, q[0], q[1], d))
const rect = (a: number, b: number, z0: number, z1: number): P2[] => [[a, z0], [b, z0], [b, z1], [a, z1]]
/** A pointed arch from left to right: half width hw, springing at s, rising h. */
const point = (c: number, hw: number, s: number, h: number, n: number): P2[] => {
  const R = (hw * hw + h * h) / (2 * hw), e = Math.atan2(h, hw - R), l: P2[] = []
  for (let i = 0; i <= n; i++) { const a = Math.PI + ((e - Math.PI) * i) / n; l.push([c - hw + R + R * Math.cos(a), s + R * Math.sin(a)]) }
  l[n] = [c, s + h]
  return [...l, ...l.slice(0, -1).reverse().map(([x, z]) => [2 * c - x, z] as P2)]
}
/** The outline of a pointed opening, from the left foot over the head to the right foot. */
const arch = (c: number, hw: number, sill: number, s: number, h: number, n: number): P2[] => [[c - hw, sill], ...point(c, hw, s, h, n), [c + hw, sill]]
/** An ogee from left to right: hollow flanks up to a point. */
const ogee = (c: number, hw: number, z: number, h: number, fine = true): P2[] => { const l: P2[] = (fine ? [[-1, 0], [-0.48, 0.24], [0, 1]] : [[-1, 0], [0, 1]]) as P2[]; return [...l, ...l.slice(0, -1).reverse().map(([x, y]) => [-x, y] as P2)].map(([x, y]) => [c + x * hw, z + y * h] as P2) }
/** A line moved to its left by g, corners mitred. */
const off = (l: P2[], g: number, closed = false): P2[] => l.map((q, i) => {
  const n = l.length, a = l[closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = l[closed ? (i + 1) % n : Math.min(n - 1, i + 1)]
  const e = (s: P2, t: P2) => { const x = t[0] - s[0], y = t[1] - s[1], L = Math.hypot(x, y); return L < 1e-6 ? null : [-y / L, x / L] }
  const u = e(a, q) ?? e(q, b)!, v = e(q, b) ?? u, d = Math.max(0.35, 1 + u[0] * v[0] + u[1] * v[1])
  return [q[0] + ((u[0] + v[0]) * g) / d, q[1] + ((u[1] + v[1]) * g) / d]
})
/** A ribbon of quads between two lines (lower, upper); smooth where the line bends gently, creased at corners. */
const strip = (p: Part, a: V3[], b: V3[], closed = false) => {
  const m = a.length - (closed ? 0 : 1), nn = Array.from({ length: m }, (_, i): V3 => { const j = (i + 1) % a.length, x = cross(sub(a[j], a[i]), sub(b[j], a[i])), l = Math.hypot(...x) || 1; return [x[0] / l, x[1] / l, x[2] / l] })
  const at = (i: number, o: number): V3 => { const k = closed ? (o + m) % m : o; if (k < 0 || k >= m) return nn[i]; const u = nn[i], v = nn[k]; return u[0] * v[0] + u[1] * v[1] + u[2] * v[2] > 0.55 ? [u[0] + v[0], u[1] + v[1], u[2] + v[2]] : u }
  for (let i = 0; i < m; i++) { const j = (i + 1) % a.length, n0 = at(i, i - 1), n1 = at(i, i + 1); soft(p, [a[i], a[j], b[j], b[i]], [n0, n1, n1, n0]) }
}
const lift = (P: Plane, l: P2[], d: number) => l.map((q) => on(P, q[0], q[1], d))
/** The inner faces of an opening given by its outline, from depth a out to b. */
const jamb = (p: Part, P: Plane, l: P2[], a: number, b: number, closed = true) => strip(p, lift(P, l, a), lift(P, l, b), closed)
/** A moulded bar along a line: two slanting faces that meet in a ridge. */
const rib = (p: Part, P: Plane, l: P2[], w: number, d0: number, d1: number, closed = false) => { const m = lift(P, l, d1); strip(p, m, lift(P, off(l, w / 2, closed), d0), closed); strip(p, lift(P, off(l, -w / 2, closed), d0), m, closed) }
/** A raised band between an outer and an inner line, with its edges and (`ends`) its feet closed. */
const band = (p: Part, P: Plane, out: P2[], inn: P2[], d0: number, d1: number, ends = true) => {
  const n = out.length - 1, O = lift(P, out, d1), I = lift(P, inn, d1), o = lift(P, out, d0), i0 = lift(P, inn, d0)
  strip(p, I, O); strip(p, O, o); strip(p, i0, I)
  if (ends) { p.quad(i0[0], I[0], O[0], o[0]); p.quad(I[n], i0[n], o[n], O[n]) }
}
/** A plate with its rim: outline [u, z] counter-clockwise, standing from d0 to d1. */
const slab = (p: Part, P: Plane, l: P2[], d0: number, d1: number, holes: P2[][] = []) => { face(p, P, l, holes, d1); l.forEach((a, i) => { const b = l[(i + 1) % l.length]; p.quad(on(P, ...a, d0), on(P, ...b, d0), on(P, ...b, d1), on(P, ...a, d1)) }) }
/** A small red blind lancet: a thin plate with its edge. */
const lancet = (p: Part, P: Plane, c: number, hw: number, a: number, s: number, h: number, d = 0) => slab(p, P, [...arch(c, hw, a, s, h, 1)].reverse(), d, d + 0.07)
const circle = (c: number, z: number, r: number, n: number, a0 = 0): P2[] => Array.from({ length: n }, (_, i) => { const a = a0 - (i * 2 * Math.PI) / n; return [c + r * Math.cos(a), z + r * Math.sin(a)] as P2 })
/** A box between two plan corners, open below; `top` closes it. */
const cube = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true) => { const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]; p.loft([r(z0), r(z1)]); if (top) p.cap(r(z1), true) }
/** A pinnacle: shaft with a gablet collar, a spirelet and a finial of leaves; the big ones carry crockets. */
const pinnacle = (p: Part, x: number, y: number, z: number, top: number, r: number, fine: boolean, turn = 0, leaves = false) => {
  const h = top - z
  if (!fine) { lathe(p, [x, y], r < 0.3 ? [[r * 1.6, z], [0, top]] : [[r * 1.3, z], [r * 1.25, z + h * 0.34], [0, top]], 3, true, turn); return }
  lathe(p, [x, y], [[r * 1.1, z], [r * 1.4, z + h * 0.33], [r * 0.34, z + h * 0.82], [r * 0.95, z + h * 0.9], [0, top]], 4, true, turn)
  if (leaves) for (const k of [0.54, 0.68]) for (let i = 0; i < 4; i++) { const a = turn + Math.PI / 4 + (i * Math.PI) / 2, q = r * (1.75 - (k - 0.34) * 3), c = Math.cos(a), s = Math.sin(a), Z = z + h * k, e = r * 0.34, T: V3 = [x + c * (q + r * 0.7), y + s * (q + r * 0.7), Z + e], A: V3 = [x + c * q - s * e, y + s * q + c * e, Z], B: V3 = [x + c * q + s * e, y + s * q - c * e, Z], C: V3 = [x + c * q * 0.8, y + s * q * 0.8, Z + e * 1.8]; p.tri(B, A, T); p.tri(A, C, T); p.tri(C, B, T) }
}
/** A bud of leaves: the finials of the ogee gablets. */
const bud = (p: Part, x: number, y: number, z: number, r: number) => lathe(p, [x, y], [[0, z - r * 1.1], [r, z], [0, z + r * 1.3]], 3, true)
/** A standing robed figure. */
const figure = (p: Part, x: number, y: number, z: number, h: number, r: number, n = 4) => lathe(p, [x, y], n < 4 ? [[r, z], [r, z + h * 0.7], [0, z + h]] : n === 4 ? [[r, z], [r * 0.7, z + h * 0.78], [r * 0.42, z + h * 0.93], [0, z + h]]: [[r, z], [r * 0.8, z + h * 0.76], [r * 0.34, z + h * 0.84], [r * 0.46, z + h * 0.93], [0, z + h]], n, true, Math.PI / 4)

const STONE = finish('ashlar-grey', 0xb0aca2), BRICK = finish('brick-red', 0xa24a3e), ZINC = finish('spire-zinc', 0xa9b7c3, 0.7), TILE = finish('tile-orange', 0xad6748), TERRA = finish('portal-terracotta', 0x9f6650, 0.9), SLATE = finish('sheet-dark', 0x555a63)
const PALE = finish('dressed-stone', 0xd0cbc0), FIG = finish('sculpture-grey', 0x9b978e), DOOR = finish('door-oak', 0x5b3a33)
const WIN = { ...PALETTE.window }, GLASS = { ...PALETTE.glass, color: 0x6f838f }

/** Tower axes, and half the width of the tower at the portal storey, above it, and at the belfry. */
const TX = 8.1, TY = -18.8, HL = 4.4, HM = 4.05, HB = 3.6

function cathedral(fine: boolean) {
  const S = new Part(), B = new Part(), Z = new Part(), T = new Part(), D = new Part(), W = new Part()
  const TC = fine ? new Part() : T, SP = fine ? new Part() : S, F = fine ? new Part() : S, G = fine ? new Part() : D, DR = fine ? new Part() : D, PI = Z
  const n = fine ? 5 : 2

  // ===== parts that repeat
  type Win = { c: number; hw: number; sill: number; s: number; h: number; lights?: 1 | 2; glass?: Part; open?: boolean; depth?: number; g?: number; trim?: Part; bars?: number }
  /** A pointed window; gives back its outline for the wall it is cut into. */
  const window = (P: Plane, w: Win): P2[] => {
    const m3 = w.hw > 1.1 ? 5 : w.hw > 0.75 ? 4 : 3, l = arch(w.c, w.hw, w.sill, w.s, w.h, fine ? m3 : w.hw > 0.95 ? 2 : 1), gl = w.glass ?? G, t = w.trim ?? S, g = w.g ?? 0.3, dp = w.depth ?? 0.42
    if (!fine) { if (w.g === undefined || w.g > 0.28) { face(t, P, arch(w.c, w.hw + g, w.sill - g * 0.7, w.s, w.h + g * 1.3, w.hw > 0.95 ? 2 : 1), [], 0.07); face(gl, P, l, [], 0.14) } else face(w.open ? D : gl, P, l, [], 0.07); return [] }
    const o = off(l, g || 0.1), e = l.length - 1, O = 0.13
    if (g) { o[0] = [w.c - w.hw - g, w.sill]; o[e] = [w.c + w.hw + g, w.sill]
    // the moulded frame slopes to a splayed reveal
    strip(t, lift(P, l, O), lift(P, o, 0))
    if (w.hw > 0.7 || w.lights !== 2) { const a = w.c - w.hw - g - 0.06, b = w.c + w.hw + g + 0.06, z = w.sill, q = (u: number, y: number, d: number) => on(P, u, y, d); t.quad(q(a, z - 0.26, 0.24), q(b, z - 0.26, 0.24), q(b, z + 0.02, O - 0.01), q(a, z + 0.02, O - 0.01)); t.quad(q(a, z - 0.34, 0), q(b, z - 0.34, 0), q(b, z - 0.26, 0.24), q(a, z - 0.26, 0.24)); t.tri(q(a, z - 0.34, 0), q(a, z - 0.26, 0.24), q(a, z + 0.02, 0)); t.tri(q(b, z - 0.26, 0.24), q(b, z - 0.34, 0), q(b, z + 0.02, 0)) }
    jamb(t, P, l, -dp, O) }
    if (w.open) jamb(t, P, l, -dp, 0, true); else face(gl, P, l, [], -dp)
    const a = -dp, b = -dp + 0.14, r = w.hw
    if (w.lights === 2) { // two lights under a wheel of six petals
      const s2 = w.s - r * 0.35, k = r / 2; rib(t, P, [[w.c, w.sill], [w.c, s2 + k * 1.1]], 0.16, a, b)
      for (const m of [-1, 1]) rib(t, P, point(w.c + m * k, k, s2, k * 1.45, r > 1 ? 2 : 1), 0.15, a, b)
      const cz = w.s + w.h * 0.34, R = r * 0.56; rib(t, P, circle(w.c, cz, R, r > 1 ? 8 : 5), 0.15, a, b, true)
      for (let i = 0; i < (r > 1 ? 4 : 0); i++) { const q = (i * Math.PI) / 2 + 0.785; rib(t, P, [[w.c + R * 0.22 * Math.cos(q), cz + R * 0.22 * Math.sin(q)], [w.c + R * Math.cos(q), cz + R * Math.sin(q)]], 0.13, a, b - 0.03) }
    } else if (w.lights === 1) { const cz = w.s + w.h * 0.3, R = r * 0.66; rib(t, P, circle(w.c, cz, R, 8), 0.13, a, b, true); for (const q of [0, Math.PI / 2]) rib(t, P, [[w.c - R * Math.cos(q), cz - R * Math.sin(q)], [w.c + R * Math.cos(q), cz + R * Math.sin(q)]], 0.13, a, b - 0.03); rib(t, P, point(w.c, r, cz - R - r * 0.75, r * 0.72, 2), 0.13, a, b) }
    for (let i = 1; i <= Math.ceil((w.bars ?? 0) / 2); i++) { const z = w.sill + ((w.s - w.sill) * i) / (Math.ceil(w.bars! / 2) + 1); rib(PI, P, [[w.c - r, z], [w.c + r, z]], 0.07, a, a + 0.06) }
    return l
  }
  /** One step of a pier: front and flanks, and the slope on top back to the next step. */
  const step = (p: Part, P: Plane, u: number, w: number, d: number, z0: number, z1: number, d1 = d, z2 = z1, back = -0.3) => {
    const a = u - w / 2, b = u + w / 2
    p.quad(on(P, a, z0, d), on(P, b, z0, d), on(P, b, z1, d), on(P, a, z1, d)); p.quad(on(P, a, z0, back), on(P, a, z0, d), on(P, a, z1, d), on(P, a, z1, back)); p.quad(on(P, b, z0, d), on(P, b, z0, back), on(P, b, z1, back), on(P, b, z1, d))
    if (z2 > z1 || d1 < d) { // the weathering: with a drip in the detail
      const e = 0, A = a - e, C = b + e, D0 = d + e
      p.quad(on(P, A, z1, D0), on(P, C, z1, D0), on(P, C, z2, d1), on(P, A, z2, d1)); p.tri(on(P, A, z1, d1), on(P, A, z1, D0), on(P, A, z2, d1)); p.tri(on(P, C, z1, D0), on(P, C, z1, d1), on(P, C, z2, d1))
    } else p.quad(on(P, a, z1, d), on(P, b, z1, d), on(P, b, z1, back), on(P, a, z1, back))
  }
  /** An ogee gablet over the front of a pier, with its leaf on top. */
  const gablet = (p: Part, P: Plane, u: number, w: number, z: number, h: number, d0: number, d1: number, leaf = true) => {
    const l = ogee(u, w / 2, z, h, fine), low: P2[] = [[u - w / 2, z - 0.16], [u + w / 2, z - 0.16]]
    if (!fine) { p.tri(on(P, ...l[0], d1), on(P, ...l[2], d1), on(P, ...l[1], d1)); for (const i of [0, 1]) p.quad(on(P, ...l[i], d1), on(P, ...l[i + 1], d1), on(P, ...l[i + 1], d0), on(P, ...l[i], d0)); return }
    slab(p, P, [low[0], low[1], ...[...l].reverse()], d0, d1)
    if (d0 < 0) { const K: Plane = { o: on(P, 0, 0, d0), u: [-P.u[0], -P.u[1], 0], n: [-P.n[0], -P.n[1], 0] }; face(p, K, [low[0], low[1], ...[...l].reverse()].map(([x, y]) => [-x, y] as P2).reverse()) }
    if (leaf) { const c = on(P, u, 0, d1 - 0.16); bud(F, c[0], c[1], z + h + 0.18, 0.27) }
  }
  /** A traceried parapet: rails, piers and slanting leaves, seen through. */
  const parapet = (P: Plane, a: number, b: number, z: number, h: number, pitch = 1.45) => {
    if (b - a < 0.3) return
    if (!fine) { S.quad(on(P, a, z), on(P, b, z), on(P, b, z + h), on(P, a, z + h)); S.quad(on(P, b, z, -0.2), on(P, a, z, -0.2), on(P, a, z + h, -0.2), on(P, b, z + h, -0.2)); S.quad(on(P, a, z + h), on(P, b, z + h), on(P, b, z + h, -0.2), on(P, a, z + h, -0.2)); if (b - a < 3) return; const k = Math.max(1, Math.round((b - a) / 7)), s = (b - a) / k; for (let i = 0; i < k; i++) D.quad(on(P, a + s * i + 0.3, z + h * 0.28, 0.07), on(P, a + s * (i + 1) - 0.3, z + h * 0.28, 0.07), on(P, a + s * (i + 1) - 0.3, z + h * 0.72, 0.07), on(P, a + s * i + 0.3, z + h * 0.72, 0.07)); return }
    const k = Math.max(1, Math.round((b - a) / pitch)), s = (b - a) / k, bar = (x: P2, y: P2, w: number) => { const l = [x, y], A = off(l, w / 2), C = off(l, -w / 2); for (const [q, r, d] of [[A, C, 0], [C, A, -0.2]] as [P2[], P2[], number][]) S.quad(on(P, ...r[0], d), on(P, ...r[1], d), on(P, ...q[1], d), on(P, ...q[0], d)); S.quad(on(P, ...A[1], -0.2), on(P, ...A[0], -0.2), on(P, ...A[0]), on(P, ...A[1])); S.quad(on(P, ...C[0], -0.2), on(P, ...C[1], -0.2), on(P, ...C[1]), on(P, ...C[0])) }
    for (const [z0, z1, e] of [[z, z + 0.16, 0], [z + h - 0.2, z + h, 0.07]]) { block(S, P, a, b, z0, z1, -0.2 - e, e); S.quad(on(P, b, z0, -0.2 - e), on(P, a, z0, -0.2 - e), on(P, a, z1, -0.2 - e), on(P, b, z1, -0.2 - e)) }
    for (let i = 0; i <= k; i++) { const u = Math.min(b - 0.07, Math.max(a + 0.07, a + s * i)); bar([u, z + 0.16], [u, z + h - 0.2], 0.13) }
    for (let i = 0; i < k; i++) { const u = a + s * i; bar([u + 0.07, z + h - 0.24], [u + s - 0.07, z + 0.2], 0.15) }
  }
  /** The two end faces of a parapet. */
  const ends = (p: Part, P: Plane, a: number, b: number, z0: number, z1: number, d = -0.2) => { p.quad(on(P, a, z0, d), on(P, a, z0), on(P, a, z1), on(P, a, z1, d)); p.quad(on(P, b, z0), on(P, b, z0, d), on(P, b, z1, d), on(P, b, z1)) }
  /** A moulding along a line with both ends closed. */
  const course = (p: Part, P: Plane, a: number, b: number, l: P2[]) => { girdle(p, line(P, a, b), l); const z0 = l[0][1], z1 = l[l.length - 1][1], q: P2[] = [[-0.05, z0], ...l, [-0.05, z1]]; for (const [u, m] of [[a, -1], [b, 1]] as [number, number][]) { const c = on(P, u, 0, 0), E: Plane = { o: c, n: [P.u[0] * m, P.u[1] * m, 0], u: [-P.u[1] * m, P.u[0] * m, 0] }, w = E.u[0] * P.n[0] + E.u[1] * P.n[1]; face(p, E, w > 0 ? q.map(([d, z]) => [d, z] as P2) : q.map(([d, z]) => [-d, z] as P2)) } }
  /** The moulded band over the portal storey and the aisles, its weathering on top. */
  const belt = (pts: P2[], z = 7.55, back = 0.3) => (!fine && pts.length === 4 && back === 0.3 && Math.hypot(pts[1][0] - pts[2][0], pts[1][1] - pts[2][1]) < 1.6) ? undefined : girdle(S, pts, fine ? [[0, z], [0.42, z + 0.55], [0.42, z + 0.78], [-back, z + 1.1]] : [[0, z], [0.42, z + 0.7], [-back, z + 1.1]])
  const plinth = (pts: P2[], z = 2) => girdle(TC, pts, fine ? [[0.2, 0], [0.2, z + 0.1], [0, z + 0.7]] : [[0.24, 0], [0, z + 0.7]])
  const line = (P: Plane, ...us: number[]): P2[] => us.map((u) => { const q = on(P, u, 0); return [q[0], q[1]] })
  /** The plan line round a pier on a plane. */
  const round = (P: Plane, u: number, w: number, d: number, back = 0): P2[] => ([[u - w / 2, back], [u - w / 2, d], [u + w / 2, d], [u + w / 2, back]] as P2[]).map(([a, b]) => { const q = on(P, a, 0, b); return [q[0], q[1]] })

  /** The wall of the portal storey with the opening of its portal. */
  const gate = (P: Plane, a: number, b: number, hw: number, s: number, h: number) => face(S, P, [[a, 2], [-hw, 2], ...point(0, hw, s, h, fine ? 4 : 2), [hw, 2], [b, 2], [b, 7.6], [a, 7.6]])

  // ===== the two towers
  const tower = (sx: number) => {
    const cx = sx * TX, cy = TY, at = (k: number, H: number): Plane => { const nx = [0, 1, 0, -1][k], ny = [-1, 0, 1, 0][k]; return pl(cx + nx * H, cy + ny * H, nx, ny) }
    const sq = (h: number): P2[] => [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]]
    const outer = sx > 0 ? 1 : 3, inner = 4 - outer
    for (const k of [0, 1, 2, 3]) {
      const L = at(k, HL), M = at(k, HM), U = at(k, HB), front = k === 0, side = k === outer, back = k === 2
      // --- portal storey
      if (front || side) {
        if (front) gate(L, -HL, HL, 1.95, 3.9, 2.95); else S.quad(on(L, -HL, 2), on(L, HL, 2), on(L, HL, 7.6), on(L, -HL, 7.6))
        if (front) { const a = line(L, -HL, -1.6), b = line(L, 1.6, HL), q = line(at(outer, HL), -HL, HL), w = line(L, -HL, HL); if (sx > 0) { plinth(a); plinth([...b, q[1]]); belt([...w, q[1]], 7.55, 0.4) } else { plinth([q[0], ...a]); plinth(b); belt([q[0], ...w], 7.55, 0.4) } }
        if (side) { const l = window(shift(L, 0, 0.02), { c: 0, hw: 0.62, sill: 3.4, s: 5.0, h: 0.9, g: 0, depth: -0.05 }); if (fine) { face(G, L, l, [], 0.07); band(S, L, off(l, 0.24), l, 0, 0.16) } }
      }
      // --- blind storey and the storey of the small window
      const w0 = HM
      if (front || side || back) {
        const slits: P2[][] = (front ? [-0.85, 0.85] : side ? [-0.85, 0.85] : []).map((u) => arch(u, 0.24, 10, 10.7, 0.34, fine ? 2 : 1))
        if (fine) { S.quad(on(M, -w0, 8.3), on(M, w0, 8.3), on(M, w0, 10), on(M, -w0, 10)); face(S, M, rect(-w0, w0, 10, 13.5), slits) } else S.quad(on(M, -w0, 7.9), on(M, w0, 7.9), on(M, w0, 19), on(M, -w0, 19)); for (const s of slits) { face(D, M, s, [], fine ? -0.35 : 0.07); if (fine) jamb(S, M, s, -0.35, 0) }
        const e = 2.35, V = shift(M, 0, -0.35)
        if (fine) { // red panels between pale strips, the window in the middle
          const l = window(V, { c: 0, hw: 0.72, sill: 14.5, s: 16.1, h: 1.15, lights: 2, g: 0.46, trim: SP })
          face(B, V, rect(-e, e, 13.5, 19), [l]); for (const m of [-1, 1]) { S.quad(on(M, m > 0 ? e : -w0, 13.5), on(M, m > 0 ? w0 : -e, 13.5), on(M, m > 0 ? w0 : -e, 19), on(M, m > 0 ? e : -w0, 19)); block(SP, V, m * 1.42 - 0.14, m * 1.42 + 0.14, 13.6, 19, 0, 0.24) }
          jamb(S, M, [[-e, 13.5], [-e, 19], [e, 19], [e, 13.5]], -0.35, 0); block(S, V, -1.28, 1.28, 13.5, 14.25, 0, 0.3)
          { const t = on(V, 0, 0, 0.3); lathe(F, [t[0], t[1]], [[0.1, 17.5], [0.13, 17.9], [0.34, 18.2], [0, 18.5]], 4) }
          if (front) mould(SP, sq(HM), [[0, 13.15], [0.24, 13.4], [0.24, 13.52], [0, 13.75]])
        } else { for (const m of [-1, 1]) B.quad(on(M, m * 1.9 - 0.45, 13.8, 0.07), on(M, m * 1.9 + 0.45, 13.8, 0.07), on(M, m * 1.9 + 0.45, 18.9, 0.07), on(M, m * 1.9 - 0.45, 18.9, 0.07)); window(M, { c: 0, hw: 0.72, sill: 14.5, s: 16.1, h: 1.15 }) }
      } else S.quad(on(M, -w0, 8.3), on(M, w0, 8.3), on(M, w0, 19), on(M, -w0, 19))
      // --- string course under the belfry
      if (!k) mould(SP, sq(HM), fine ? [[0, 18.7], [0.28, 18.92], [0.28, 19.06], [-(HM - HB), 19.5]] : [[0, 18.85], [0.2, 19], [-(HM - HB), 19.5]])
      // --- belfry: four pointed bays, two blind with statues, two with the tall slits
      const bays = [-1.9, -0.62, 0.62, 1.9], ring = (c: number, hw: number) => arch(c, hw, 19.55, 27.95, 1.05, fine ? 3 : 1)
      if (fine) {
        const holes = bays.map((c) => ring(c, 0.46)); const dpt = 0.34
        face(SP, U, rect(-HB, HB, 19.2, 30.4), holes)
        bays.forEach((c, i) => {
          jamb(SP, U, holes[i], -dpt, 0); face(B, U, holes[i], [], -dpt)
          if (i === 1 || i === 2) { // the slit in its pale frame, under a red top
            const q = arch(c, 0.45, 19.55, 26.9, 0.75, 3), h = arch(c + (i === 1 ? 0.04 : -0.04), 0.27, 19.75, 26.6, 0.55, 3), V = shift(U, 0, -dpt + 0.16)
            face(SP, V, q, [h]); face(D, V, h, [], -0.09); jamb(SP, V, h, -0.09, 0)
            for (const z of [22.2, 24.5]) rib(PI, V, [[h[0][0], z], [h[0][0] + 0.54, z]], 0.1, -0.09, -0.02)
          } else { // bracket, saint, canopy
            const v = on(U, c, 0, 0.06); if (k === inner || back) return; lathe(F, [v[0], v[1]], [[0, 22.9], [0.4, 23.6], [0, 23.62]], 5, true); figure(F, v[0], v[1], 23.6, 1.95, 0.29)
            lathe(SP, [v[0], v[1]], [[0, 25.72], [0.3, 25.75], [0.44, 25.85], [0.36, 26.2], [0, 28.15]], 4, false, Math.atan2(U.n[1], U.n[0]))
          }
        })
        for (const c of [-2.52, -1.26, 0, 1.26, 2.52]) rib(SP, U, [[c, 19.45], [c, 29.45]] as P2[], 0.26, 0, 0.17)
      } else { SP.quad(on(U, -HB, 19.4), on(U, HB, 19.4), on(U, HB, 30.4), on(U, -HB, 30.4)); bays.forEach((c, i) => { const mid2 = i === 1 || i === 2; face(B, U, ring(c, 0.44), [], 0.07); if (mid2) face(D, U, arch(c, 0.25, 19.7, 26.6, 0.6, 1), [], 0.14) ; else if (!(k === inner || back)) S.quad(on(U, c - 0.24, 23.4, 0.14), on(U, c + 0.24, 23.4, 0.14), on(U, c + 0.14, 28, 0.14), on(U, c - 0.14, 28, 0.14)) }) }
      // --- cornice, its hanging tracery and the parapet
      if (!k) mould(SP, sq(HB), fine ? [[0, 29.25], [0.2, 29.35], [0.22, 29.75], [0.5, 30.35], [0.5, 30.55], [0.62, 30.62], [0.62, 30.85], [0, 30.95]] : [[0, 29.4], [0.62, 30.65], [0, 30.95]])
      if (fine) for (let i = 0; i < 8; i++) { const c = -2.17 + i * 0.62; const q = [on(U, c - 0.24, 29.95, 0.28), on(U, c, 29.38, 0.2), on(U, c + 0.24, 29.95, 0.28), on(U, c, 29.95, 0.44)] as V3[]; F.tri(q[0], q[1], q[3]); F.tri(q[1], q[2], q[3]) }
      if (fine) { const V = shift(U, 0, 0.42), K: Plane = { o: on(V, 0, 0, -0.2), u: [-V.u[0], -V.u[1], 0], n: [-V.n[0], -V.n[1], 0] }, hs = Array.from({ length: 6 }, (_, i): P2[] => { const c = -1.95 + i * 0.78; return [[c - 0.27, 31.15], [c, 31.68], [c + 0.27, 31.15]] }), l = rect(-2.5, 2.5, 30.8, 31.87), back2 = (q: P2[]) => q.map(([x, z]) => [-x, z] as P2).reverse()
        face(SP, V, l, hs); face(SP, K, back2(l), hs.map(back2)); for (const h of hs) jamb(SP, V, h, -0.2, 0); ends(SP, V, -2.5, 2.5, 30.8, 31.87); SP.quad(on(V, -2.5, 31.87), on(V, 2.5, 31.87), on(V, 2.5, 31.87, -0.2), on(V, -2.5, 31.87, -0.2)) } else { parapet(shift(U, 0, 0.42), -2.5, 2.5, 30.6, 1.27, 0.78); ends(S, shift(U, 0, 0.42), -2.5, 2.5, 30.6, 31.87) }
      // --- buttresses, in five steps
      for (const m of [-1, 1]) {
        const u = m * 2.95
        if (k === inner || back) { // above the nave and the aisle only the upper steps show
          if (back && !fine) step(S, M, u, 1.25, 0.5, 9, 18.5, 0.2, 19.3); else if (back) { step(S, M, u, 1.35, 0.6, 9, 16.8, 0.3, 17.3); gablet(S, M, u, 1.5, 18.4, 1.3, 0, 0.5); step(S, M, u, 1.35, 0.3, 16.8, 18.5) }
        } else if (!fine) {
          girdle(TC, round(L, u, 1.75, 1.35), [[0, 0], [0, 2.3], [-0.27, 2.6]]); step(S, L, u, 1.45, 1.2, 2.3, 6, 0.6, 6.85); step(S, M, u, 1.45, 0.95, 6, 12.2, 0.55, 13.4); step(S, M, u, 1.45, 0.55, 12.2, 18.5); B.quad(on(M, u - 0.27, 17.05, 0.62), on(M, u + 0.27, 17.05, 0.62), on(M, u + 0.27, 18.2, 0.62), on(M, u - 0.27, 18.2, 0.62)); if (front || m * (sx > 0 ? -1 : 1) > 0) gablet(S, M, u, 1.5, 18.5, 1.5, 0.05, 0.62)
        } else {
          plinth(round(L, u, 1.6, 1.2), 2); step(S, L, u, 1.6, 1.2, 2.5, 6, 0.7, 6.85); step(S, L, u, 1.6, 0.7, 6, 7.7); belt(round(L, u, 1.6, 0.7, 0), 7.55, 0.3)
          step(S, M, u, 1.4, 0.95, 8.3, 9.9, 0.9, 10.1); step(S, M, u, 1.4, 0.88, 9.9, 12.1); gablet(SP, M, u, 1.85, 11.9, 1.75, 0.2, 1.08)
          step(S, M, u, 1.3, 0.62, 12, 16.7, 0.5, 16.95)
          if (fine) { const V = shift(M, 0, 0.5); step(S, M, u, 1.3, 0.5, 16.7, 18.6); lancet(B, V, u, 0.27, 17.05, 18, 0.42) }
          gablet(SP, M, u, 1.5, 18.55, 1.5, 0.05, 0.62)
        }
        if (k !== inner && (fine || !back)) { const q = on(M, u, 0, 0.28); pinnacle(F, q[0], q[1], 19.3, 22.9, 0.2, fine) }
        if (fine || k !== inner) step(SP, U, u + m * 0.1, 0.98, 0.42, 19.4, 26.5, -0.01, 28.2)
      }
    }
    SP.cap([[cx - HB, cy - HB, 30.93], [cx + HB, cy - HB, 30.93], [cx + HB, cy + HB, 30.93], [cx - HB, cy + HB, 30.93]], true)
    // --- corner pedestals with red lancets, each under a cluster of pinnacles
    for (const mx of [-1, 1]) for (const my of [-1, 1]) {
      const x = cx + mx * 3.18, y = cy + my * 3.18, h = 0.66
      cube(SP, x - h, x + h, y - h, y + h, 30.9, 32.7)
      for (const k of [0, 1, 2, 3]) { const nx = [0, 1, 0, -1][k], ny = [-1, 0, 1, 0][k], P = pl(x + nx * h, y + ny * h, nx, ny); if (!fine) { if (nx === mx || ny === my) B.quad(on(P, -0.45, 31.1, 0.07), on(P, 0.45, 31.1, 0.07), on(P, 0.45, 32.4, 0.07), on(P, -0.45, 32.4, 0.07)); continue }
        for (const e of [-0.31, 0.31]) { const g = (k: number) => [on(P, e - 0.33, 32.6, k), on(P, e + 0.33, 32.6, k), on(P, e, 33.25, k)]; if (nx !== mx && ny !== my) continue; const [a, b, c] = g(0.1); SP.tri(a, b, c); SP.tri(b, on(P, e, 32.7, -0.3), c); SP.tri(on(P, e, 32.7, -0.3), a, c); lancet(B, P, e, 0.17, 31.1, 32.1, 0.28) } }
      for (const [ex, ey, t, r] of (fine ? [[-0.4, 0.4, 36.4, 0.16], [0.4, -0.4, 36.4, 0.16], [0.05, 0.05, 40.2, 0.26]] : [[0.05, 0.05, 40, 0.42]])) pinnacle(fine ? F : S, x + mx * ex, y + my * ey, 32.7, t, r, fine, 0, r > 0.2)
      if (fine) { const a = Math.atan2(my, mx), c = Math.cos(a), s = Math.sin(a), q: V3 = [cx + mx * 3.94, cy + my * 3.94, 30.5], t: V3 = [q[0] + c * 0.7, q[1] + s * 0.7, 30.95], w = 0.14; const A: V3 = [q[0] - s * w, q[1] + c * w, 30.35], C: V3 = [q[0] + s * w, q[1] - c * w, 30.35], E: V3 = [q[0], q[1], 30.8]; F.tri(C, A, t); F.tri(A, E, t); F.tri(E, C, t) } // gargoyle
    }
    // --- the octagon: eight traceried windows under ogee gables, a pinnacle on every corner
    const R8 = 3.2, c8 = Math.cos(Math.PI / 8), ap = R8 * c8, hw8 = R8 * Math.sin(Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, P = pl(cx + ap * Math.cos(a), cy + ap * Math.sin(a), Math.cos(a), Math.sin(a))
      const l = window(P, { c: 0, hw: 0.7, sill: 32.9, s: 35.3, h: 1.35, lights: 2, g: 0, trim: SP, depth: 0.3, glass: undefined, open: true })
      const top: P2[] = [[hw8, 36.6], [0.95, 36.6], ...(ogee(0, 0.95, 36.6, 1.7, fine).slice(1, -1).reverse()), [-0.95, 36.6], [-hw8, 36.6]]
      face(SP, P, [[-hw8, 30.9], [hw8, 30.9], ...top], [l].filter((q) => q.length))
      if (fine) D.quad(on(P, -hw8, 31, -0.32), on(P, hw8, 31, -0.32), on(P, hw8, 37, -0.32), on(P, -hw8, 37, -0.32))
      if (!fine) { S.quad(on(P, -hw8, 36.6), on(P, hw8, 36.6), on(P, hw8 * 0.8, 37.5, -0.5), on(P, -hw8 * 0.8, 37.5, -0.5)); S.tri(on(P, 0.95, 36.6, -0.01), on(P, -0.95, 36.6, -0.01), on(P, 0, 38.3, -0.01)) }
      { const g = ogee(0, 0.88, 36.05, 2.1, fine); if (fine) { rib(SP, P, g, 0.2, 0, 0.2); const t = on(P, 0, 0, 0.1); bud(F, t[0], t[1], 38.5, 0.26) } }
      { const g = top; if (fine) for (let j = 0; j < g.length - 1; j++) SP.quad(on(P, ...g[j + 1]), on(P, ...g[j]), on(P, g[j][0] * 0.8, g[j][1], -0.75), on(P, g[j + 1][0] * 0.8, g[j + 1][1], -0.75)) }
      const b = a + Math.PI / 8, x = cx + (R8 + 0.12) * Math.cos(b), y = cy + (R8 + 0.12) * Math.sin(b); if (fine) lathe(SP, [x, y], [[0.3, 30.9], [0.42, 37.1], [0.08, 40], [0.22, 40.3], [0, 40.7]], 4, true, b); else lathe(S, [x, y], [[0.48, 30.9], [0, 40.7]], 3, true, b)
    }
    // --- the spire: pierced square panels between crocketed ribs, a crown of gablets, the smooth tip
    const prof = (z: number) => (z <= 52.6 ? 2.72 + ((1.12 - 2.72) * (z - 37)) / 15.6 : 0.78 + ((0.2 - 0.78) * (z - 52.6)) / 6.4), rows = fine ? 9 : 4, zr = (i: number) => 37.9 + (14.3 * (1 - Math.pow(0.955, i))) / (1 - Math.pow(0.955, rows))
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, N: V3 = [Math.cos(a), Math.sin(a), 0], U: V3 = [-N[1], N[0], 0], tn = Math.tan(Math.PI / 8)
      const f = (k: number): Map2 => ([t, z]) => { const r = prof(z); return [cx + N[0] * (r + k) + U[0] * t * r * tn, cy + N[1] * (r + k) + U[1] * t * r * tn, z + k * 0.1] }
      const holes = Array.from({ length: rows }, (_, j): P2[] => { const z0 = zr(j), z1 = zr(j + 1), g = (z1 - z0) * 0.17; return [[-0.56, z0 + g], [-0.56, z1 - g], [0.56, z1 - g], [0.56, z0 + g]] })
      fill(Z, [[-1, 37], [1, 37], [1, 52.6], [-1, 52.6]], [], f(0))
      // dark fields, and in the detail the cross or rosette of each: laid on, not cut, so no thin edge opens
      if (!fine) for (const h of holes) fill(D, h.map(([t, z]) => [t * 0.72, z] as P2), [], f(0.08))
      else holes.forEach((h, j) => {
        fill(D, h, [], f(0.06)); const O = f(0.125), M = f(0.135), z0 = h[0][1], z1 = h[1][1], zm = (z0 + z1) / 2, e = 0.13, ez = (z1 - z0) * 0.11
        if (j % 2 === 0 || j > 7) for (const s of [-1, 1]) { const q = [O([-0.5 * s, z0]), O([-0.5 * s + 2 * e * s, z0]), O([0.5 * s, z1]), O([0.5 * s - 2 * e * s, z1])]; s > 0 ? Z.quad(q[0], q[1], q[2], q[3]) : Z.quad(q[1], q[0], q[3], q[2]) }
        else { Z.quad(O([-0.56, zm - ez]), O([0.56, zm - ez]), O([0.56, zm + ez]), O([-0.56, zm + ez])); Z.quad(M([-e, z0]), M([e, z0]), M([e, z1]), M([-e, z1])) }
      })
      // crockets up the rib
      const b = a + Math.PI / 8, C = Math.cos(b), Sn = Math.sin(b)
      if (fine) for (let j = 0; j < 12; j++) { const z = 39.3 + j * 1.1, r = prof(z) / c8, e = 0.13, q = r - 0.07, A: V3 = [cx + C * q - Sn * e, cy + Sn * q + C * e, z], E: V3 = [cx + C * q + Sn * e, cy + Sn * q - C * e, z], t: V3 = [cx + C * (r + 0.36), cy + Sn * (r + 0.36), z + 0.3], u: V3 = [cx + C * (r - 0.05), cy + Sn * (r - 0.05), z + 0.42]; Z.tri(E, A, t); Z.tri(A, u, t); Z.tri(u, E, t) }
      // crown
      const P = pl(cx + 1.16 * N[0], cy + 1.16 * N[1], N[0], N[1]), w = 1.16 * tn
      if (fine) { const l = arch(0, 0.2, 52.95, 53.35, 0.3, 1); slab(Z, P, [[-w, 52.6], [w, 52.6], [w, 53.2], [0, 54.9], [-w, 53.2]], -0.14, 0); Z.quad(on(P, w, 52.6, -0.14), on(P, -w, 52.6, -0.14), on(P, -w, 53.2, -0.14), on(P, w, 53.2, -0.14)); Z.tri(on(P, w, 53.2, -0.14), on(P, -w, 53.2, -0.14), on(P, 0, 54.9, -0.14)); D.tri(on(P, -0.2, 52.95, 0.065), on(P, 0.2, 52.95, 0.065), on(P, 0, 53.8, 0.065)); lathe(Z, [cx + 1.3 * C, cy + 1.3 * Sn], [[0.12, 52.5], [0, 54.7]], 4, false, b) } else { Z.tri(on(P, -w, 52.6), on(P, w, 52.6), on(P, 0, 54.9)); Z.tri(on(P, w, 52.6), on(P, -w, 52.6), on(P, 0, 54.9)); }
    }
    if (fine) lathe(Z, [cx, cy], [[1.16, 52.25], [1.4, 52.45], [1.4, 52.62], [1, 52.75], [0.7, 52.76]], 8, false, 0)
    lathe(Z, [cx, cy], fine ? [[0.85, 52.7], [0.62, 55.2], [0.66, 55.3], [0.46, 57.2], [0.5, 57.3], [0.3, 58.8], [0.46, 59], [0.24, 59.3], [0.15, 59.9], [0, 60]] : [[1.25, 52.5], [0.86, 52.9], [0.36, 59], [0, 60]], 8, false, 0)
  }
  tower(-1); tower(1)

  // ===== the front between the towers: portal storey, rose, gable
  const FL = pl(0, TY - HL, 0, -1), FR = pl(0, -21.9, 0, -1), xi = TX - HM
  gate(FL, -xi, xi, 2.95, 4.5, 3.05); belt(line(FL, -xi, xi), 7.55, 1.2); plinth(line(FL, -xi, -2.5)); plinth(line(FL, 2.5, xi))
  S.quad(on(FL, -xi, 8.6, -0.3), on(FL, xi, 8.6, -0.3), on(FL, xi, 8.6, -1.5), on(FL, -xi, 8.6, -1.5))
  for (const [a, b] of [[-10.35, -5.95], [-4.2, 4.2], [5.95, 10.35]]) parapet(shift(FL, 0, 0.1), a, b, 8.55, 1.2, 0.98)
  { // the rose under its deep pointed arch
    const o0 = arch(0, 3.5, 10.1, 13.9, 4.2, fine ? 7 : 3), o1 = arch(0, 3.05, 10.1, 13.7, 3.75, fine ? 7 : 3), o2 = arch(0, 2.68, 10.1, 13.5, 3.35, fine ? 7 : 3)
    face(S, FR, rect(-xi, xi, 8.3, 19.2), fine ? [o1] : [])
    if (fine) {
      SP.quad(on(FR, -3.5, 10.1, 0), on(FR, 3.5, 10.1, 0), on(FR, 3.5, 10.1, 0.32), on(FR, -3.5, 10.1, 0.32)); band(SP, FR, o0, o1, 0, 0.32); jamb(SP, FR, o1, -0.45, 0.32); band(SP, shift(FR, 0, -0.45), o1, o2, 0, 0.001); jamb(SP, FR, o2, -1.0, -0.45); face(G, FR, o2, [], -1.0)
      const V = shift(FR, 0, -1.0), c = 12.75, R = 2.56, rb = (l: P2[], w = 0.15, cl = false) => rib(SP, V, l, w, 0, 0.2, cl)
      rb(circle(0, c, R, 20), 0.2, true); rb(circle(0, c, 0.42, 8), 0.16, true)
      for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, at = (r: number, t: number): P2 => [r * Math.cos(a + t), c + r * Math.sin(a + t)]; rb([at(0.42, 0), at(1.15, 0), at(1.75, -0.262)]); rb([at(1.15, 0), at(1.75, 0.262)]); rb([at(1.75, -0.262), at(2.28, -0.16), at(2.5, 0), at(2.28, 0.16), at(1.75, 0.262)], 0.13); rb([at(1.78, -0.262), at(1.55, 0), at(1.78, 0.262)], 0.1) }
      rb(circle(0, 16.0, 0.56, 8), 0.14, true); for (const m of [-1, 1]) rb(circle(m * 2.2, 10.55, 0.42, 8), 0.12, true)
      for (const m of [-1, 1]) for (const [u, z, h] of [[2.75, 17.4, 0], [3.7, 14, 0]]) { lancet(B, FR, m * u, u > 3 ? 0.14 : 0.26, z, u > 3 ? 17.6 : 18.15, 0.4) }
    } else {
      face(SP, FR, o0, [], 0.1); face(D, FR, o2, [], 0.17); const V = shift(FR, 0, 0.24), c = 12.75
      for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, q = (r: number, t: number) => on(V, r * Math.cos(a + t), c + r * Math.sin(a + t)); S.tri(q(0.3, 0), q(2.55, -0.05), q(2.55, 0.05)); S.quad(q(2.3, -0.262), q(2.56, -0.262), q(2.56, 0.262), q(2.3, 0.262)) }
    }
    girdle(SP, line(FR, -xi, xi), [[0, 18.7], [0.35, 18.95], [0.35, 19.1], [-0.25, 19.4]])
    // the stepped gable with its raking bands
    const xg = TX - HB + 0.05, V = shift(FR, 0, -0.2), st: P2[] = [[-xg, 19.2], [xg, 19.2], [xg, 22.8], [3.15, 22.8], [3.15, 24.9], [1.6, 24.9], [1.6, 26.8], [-1.6, 26.8], [-1.6, 24.9], [-3.15, 24.9], [-3.15, 22.8], [-xg, 22.8]]
    const lan: [number, number, number, number][] = [[-0.52, 19.5, 24.4, 0.34], [0.52, 19.5, 24.4, 0.34], [-1.85, 19.5, 22.7, 0.25], [1.85, 19.5, 22.7, 0.25], [-3.1, 19.5, 21.2, 0.25], [3.1, 19.5, 21.2, 0.25]], hs = lan.map(([c, a, s, w]) => arch(c, w, a, s, w * 1.5, fine ? 2 : 1))
    face(SP, V, st, fine ? hs : []); hs.forEach((h, i) => { face(B, V, h, [], fine ? -0.25 : 0.07); if (!fine) return; jamb(SP, V, h, -0.25, 0); rib(SP, V, off(h, 0.13), 0.14, 0, 0.1); const [c, a, s] = lan[i]; face(D, V, rect(c - 0.1, c + 0.1, i < 2 ? s - 1.6 : a + 0.5, s - 0.15), [], -0.185) })
    face(SP, pl(0, -21.28, 0, -1), [[-6.85, 19.35], [6.85, 19.35], [0, 26.95]]); if (!fine) for (const m of [-1, 1]) for (const l of [[[3.1, 22.7], [3.9, 22.7], [3.1, 23.5]], [[1.55, 24.8], [2, 24.8], [1.55, 25.2]]]) face(S, pl(0, -21.28, 0, -1), l.map(([x, z]) => [x * m, z] as P2)); { const Q = pl(0, -21.9 + 0.7, 0, 1); face(SP, Q, st.map(([x, z]) => [-x, z] as P2).reverse()); for (let i = 2; i < st.length; i++) { const a = st[i], b = st[(i + 1) % st.length]; SP.quad(on(V, ...a), on(V, ...a, -0.5), on(V, ...b, -0.5), on(V, ...b)) } }
    const rake: P2[] = [[-4, 20.1], [0, 26.9], [4, 20.1]], lo = off(rake, -0.42); lo[0] = [-4, 19.5]; lo[2] = [4, 19.5]; band(SP, V, rake, lo, 0, 0.26)
    if (fine) for (const u of [-2.45, -1.25, 1.25, 2.45]) block(SP, V, u - 0.11, u + 0.11, 19.5, 26.3 - Math.abs(u) * 1.7, 0, 0.16)
    for (const [u, z] of (fine ? [[1.3, 26.8], [2.85, 24.9], [3.85, 22.8]] : [[1.3, 26.8], [2.85, 24.9]])) for (const m of [-1, 1]) { const q = on(V, m * u, 0, -0.22); if (fine) { cube(SP, q[0] - 0.3, q[0] + 0.3, q[1] - 0.3, q[1] + 0.3, z - 1.9, z + 0.16); } pinnacle(F, q[0], q[1], z + 0.1, z + 2.6, 0.22, fine) }
    { // St Michael on his pedestal, spear raised; the Crucifixion in the middle bay
      const q = on(V, 0, 0, -0.05), x = q[0], y = q[1]
      lathe(SP, [x, y], fine ? [[0.5, 26.3], [0.36, 27.6], [0.56, 27.75], [0.5, 27.95], [0, 27.96]] : [[0.5, 26.4], [0.4, 27.9], [0, 27.95]], 4)
      figure(F, x, y, 27.9, 2.9, 0.4, fine ? 7 : 4); const K = pl(x, y + 0.15, 0, -1)
      for (const m of [-1, 1]) { const w: P2[] = m > 0 ? [[0.12, 29.2], [0.75, 28.9], [1.05, 30], [0.85, 31.3], [0.4, 30.4]] : [[-0.12, 29.2], [-0.4, 30.4], [-0.95, 31.6], [-1.05, 30], [-0.75, 28.9]]; if (!fine) { const t = m > 0 ? w : [...w].reverse(); face(F, K, [t[0], t[2], t[3]]); face(F, pl(x, y + 0.15, 0, 1), [t[0], t[2], t[3]].map(([a, z]) => [-a, z] as P2).reverse()); continue } slab(F, K, w, -0.06, 0.06); face(F, pl(x, y + 0.15, 0, 1), w.map(([a, z]) => [-a, z] as P2).reverse(), [], 0.06) }
      if (fine) { block(F, K, -0.38, -0.3, 29.9, 32.7, 0.25, 0.33); F.quad(on(K, -0.3, 29.9, 0.25), on(K, -0.38, 29.9, 0.25), on(K, -0.38, 32.7, 0.25), on(K, -0.3, 32.7, 0.25))
        const H = shift(V, 0, 0.16); block(F, H, -0.1, 0.1, 19.5, 23.7, 0, 0.18); block(F, H, -0.95, 0.95, 22.7, 22.95, 0, 0.18); block(F, H, -0.24, 0.24, 23.4, 23.7, 0.1, 0.24)
        lathe(F, (on(H, 0, 0, 0.3).slice(0, 2)) as P2, [[0, 20.7], [0.13, 20.9], [0.17, 21.7], [0.24, 22.4], [0.1, 22.6], [0.13, 22.8], [0, 23]], 6, true); for (const m of [-1, 1]) F.tri(on(H, m * 0.15, 22.3, 0.32), on(H, m * (m > 0 ? 0.92 : 0.15), m > 0 ? 22.85 : 22.6, 0.25), on(H, m * (m > 0 ? 0.15 : 0.92), m > 0 ? 22.6 : 22.85, 0.25))
        for (const [u, h, r] of [[-0.75, 1.55, 0.36], [0.62, 1.5, 0.34], [1.05, 0.85, 0.34], [-1.8, 0.7, 0.3], [1.85, 0.75, 0.22]]) figure(F, ...(on(H, u, 0, 0.28).slice(0, 2) as P2), 19, h + 0.35, r)
        lathe(SP, (on(V, 0, 0, 0.2).slice(0, 2)) as P2, [[0, 23.9], [0.3, 24.3], [0.24, 24.5], [0.48, 24.8], [0.48, 24.95], [0.2, 25.3], [0, 25.36]], 4)
      } else { block(S, V, -0.16, 0.16, 19.5, 23.7, 0, 0.3, false); block(S, V, -0.95, 0.95, 22.6, 23, 0.05, 0.35, false); figure(S, ...(on(V, -0.7, 0, 0.3).slice(0, 2) as P2), 19.4, 1.5, 0.36, 3); figure(S, ...(on(V, 0.7, 0, 0.3).slice(0, 2) as P2), 19.4, 1.5, 0.36, 3) }
    }
  }
  /** A terracotta portal: arches that step back to the doors, an ogee gable with crockets, a tall finial. */
  const portal = (c: number, hw: number, s: number, h: number, out: number, gz: number, tip: number, main: boolean) => {
    const P = shift(FL, c, out), orders = fine ? 3 : 1, st = (main ? 0.9 : 0.72) / orders, dp = (out + 0.9) / orders, m = fine ? 4 : 2, A = (k: number, f = 0.3) => arch(0, hw - k * st, f, s, h - k * st * 1.2, m)
    for (let k = 0; k < orders; k++) { const a = A(k), b = A(k + 1), d = -k * dp; for (let i = 0; i < a.length - 1; i++) TC.quad(on(P, ...b[i], d), on(P, ...b[i + 1], d), on(P, ...a[i + 1], d), on(P, ...a[i], d)); jamb(TC, P, b, d - dp, d, false); if (fine && k !== 1) { const r = off(b, 0.07); rib(TC, P, r, 0.13, d, d + 0.09) } }
    const a0 = A(0); for (let i = 0; i < a0.length - 1; i++) TC.quad(on(P, ...a0[i]), on(P, ...a0[i + 1]), on(P, ...a0[i + 1], -out - 0.2), on(P, ...a0[i], -out - 0.2))
    // the back of the porch: doors and the field above them
    const V = shift(P, 0, -orders * dp), b = A(orders, 0.7), w = hw - orders * st
    face(TC, V, b)
    const leaf = (u0: number, u1: number, z1: number) => { if (!fine) { D.quad(on(V, u0, 0.75, 0.07), on(V, u1, 0.75, 0.07), on(V, u1, z1, 0.07), on(V, u0, z1, 0.07)); return } const l = rect(u0, u1, 0.75, z1); face(DR, V, l, [], 0.065); band(TC, V, [[u0 - 0.14, 0.75], [u0 - 0.14, z1 + 0.14], [u1 + 0.14, z1 + 0.14], [u1 + 0.14, 0.75]], [[u0, 0.75], [u0, z1], [u1, z1], [u1, 0.75]], 0, 0.2); for (const z of [1.7, 2.7]) rib(DR, V, [[u0, z], [u1, z]], 0.12, 0.065, 0.13); rib(DR, V, [[(u0 + u1) / 2, 0.75], [(u0 + u1) / 2, z1]], 0.1, 0.065, 0.14) }
    if (main) {
      leaf(-1.75, -0.42, 3.55); leaf(0.42, 1.75, 3.55)
      if (fine) { block(TC, V, -w, w, 3.7, 4.0, 0, 0.24); const q = on(V, 0, 0, 0.3); lathe(TC, [q[0], q[1]], [[0.28, 0.7], [0.2, 1.2], [0.2, 2], [0.36, 2.2], [0, 2.25]], 6, true); figure(F, q[0], q[1], 2.2, 1.9, 0.26); pinnacle(TC, q[0], q[1], 3.9, 7.2, 0.24, true)
        for (const u of [-1.35, -0.85, -0.4, 0.4, 0.85, 1.35]) { const z = s + (h - 1.1) * (1 - Math.abs(u) / (w * 1.15)) * 1.05; slab(D, V, rect(u - 0.15, u + 0.15, 4.2, Math.max(4.6, z - 0.3)), 0, 0.07) } }
    } else { leaf(-0.72, 0.72, 3.65); if (fine) { block(TC, V, -w, w, 3.85, 4.1, 0, 0.2); for (const [u, h2, r] of [[0, 1.25, 0.3], [-0.55, 0.85, 0.26], [0.55, 0.85, 0.26]]) figure(TC, ...(on(V, u, 0, 0.16).slice(0, 2) as P2), 3.95, h2 + 0.15, r) } }
    // the gable: hollow flanks up to the finial, a wheel in the field
    const q0 = point(0, hw, s, h, m), cv = (fine ? [[-1, 0], [-0.58, 0.22], [-0.28, 0.5], [-0.1, 0.78], [0, 1]] : [[-1, 0], [-0.4, 0.38], [0, 1]]) as P2[], zf = s + h * 0.42, L = q0.flatMap((q, i): P2[] => { const b = q0[i + 1], t = b ? (zf - q[1]) / (b[1] - q[1]) : -1, x: P2[] = t > 0.001 && t < 0.999 ? [[q[0] + (b[0] - q[0]) * t, zf]] : []; return q[1] >= zf ? [q, ...x] : x }), g: P2[] = cv.map(([x, z]) => [x * (hw + 0.12), zf + z * (gz - zf)] as P2), G2 = [...g, ...g.slice(0, -1).reverse().map(([x, z]) => [-x, z] as P2)]
    const GP = shift(P, 0, 0.02); const gl2 = [...L, ...[...G2].reverse()]; fine ? slab(TC, GP, gl2, -0.45, 0) : face(TC, GP, gl2); if (!fine) { strip(TC, lift(GP, G2, 0), lift(GP, G2, -0.45)); const f = G2[0], l = L[0]; for (const m of [-1, 1]) { const a = on(GP, m * Math.abs(f[0]), f[1]), b = on(GP, m * Math.abs(l[0]), l[1]), c = on(GP, m * Math.abs(l[0]), l[1], -0.45), d = on(GP, m * Math.abs(f[0]), f[1], -0.45); m > 0 ? TC.quad(a, b, c, d) : TC.quad(b, a, d, c) } } if (fine) { const o = off(G2, -0.1); rib(TC, GP, o, 0.2, 0, 0.16); const cz = (s + h) * 0.62 + gz * 0.38, r = main ? 0.42 : 0.26; rib(TC, GP, circle(0, cz, r, 8), 0.13, 0, 0.13, true); face(D, GP, [...circle(0, cz, r * 0.7, 6)].reverse(), [], 0.065) }
    { const v = on(P, 0, 0, -0.2), H = tip - gz, r = main ? 0.34 : 0.24; lathe(TC, [v[0], v[1]], fine ? [[r, gz - 0.9], [r * 0.9, gz + H * 0.2], [r * 1.5, gz + H * 0.26], [r * 0.7, gz + H * 0.33], [r * 0.5, gz + H * 0.7], [r * 1.7, gz + H * 0.8], [r * 0.5, gz + H * 0.88], [r * 0.5, tip - 0.1], [0, tip]] : [[r * 1.1, gz - 0.9], [r * 1.1, gz + H * 0.75], [0, tip]], 4) }
    if (fine) for (const e of [-1, 1]) for (let i = 0; i < (main ? 5 : 4); i++) { const t = (i + 0.4) / (main ? 5 : 4), j = Math.min(3, Math.floor(t * 4)), f = t * 4 - j, u = g[j][0] + (g[j + 1][0] - g[j][0]) * f, z = g[j][1] + (g[j + 1][1] - g[j][1]) * f, r = main ? 0.27 : 0.2, v = on(P, -e * u * 1.02, 0, -0.22); lathe(TC, [v[0] + e * 0.06, v[1]], [[0, z - r * 0.4], [r, z + r * 0.5], [0, z + r * 1.5]], 4) }
  }
  portal(0, 2.95, 4.5, 3.7, 0.95, 11, 15, true); for (const m of [-1, 1]) portal(m * TX, 1.95, 3.9, 2.95, 0.45, 9.2, 11.5, false)
  for (const m of [-1, 1]) { // the saints beside the main portal, under spired canopies
    const q = on(FL, m * 3.72, 0, 0.35), [x, y] = [q[0], q[1]]
    if (fine) { lathe(TC, [x, y], [[0.42, 0.2], [0.42, 2.1], [0.3, 2.3], [0.44, 2.9], [0, 2.92]], 6); figure(TC, x, y, 2.9, 1.85, 0.3); lathe(TC, [x, y], [[0, 4.9], [0.34, 4.95], [0.44, 5.1], [0.4, 5.6], [0.52, 5.7], [0.26, 6.1], [0.1, 8.1], [0.24, 8.3], [0, 8.6]], 6) } else lathe(TC, [x, y], [[0.42, 0.2], [0.4, 5.6], [0, 8.6]], 3, true)
  }
  { // the broad steps before the three portals
    const y0 = TY - HL + 0.2, k = fine ? 4 : 1; for (let i = 0; i < k; i++) { const e = (k - 1 - i) * 0.36, z1 = (0.74 * (i + 1)) / k, z0 = i ? (0.74 * i) / k : 0; cube(S, -11.6 - e * 0.5, 11.6 + e * 0.5, y0 - 1.95 - e, i === k - 1 ? y0 + 0.9 : y0, z0, z1) }
  }

  // ===== roofs: orange tiles with a dark ridge and a dark zigzag
  const ZE = 19.35, ZR = 26.95, XE = 6.85, YC = 11.25, TE = 6.5
  /** One slope, seen from outside: u along the eave, t from eave (0) to ridge (1); each end may run to another u at the ridge. */
  const slope = (f: (u: number, t: number) => V3, a0: number, b0: number, a1: number, b1: number) => {
    const t1 = 0.62, t2 = 0.82, t3 = 0.91, per = fine ? 1.68 : 1.68 * 3, A = (t: number) => a0 + (a1 - a0) * t, C = (t: number) => b0 + (b1 - b0) * t, m: Map2 = ([u, t]) => f(u, t), lo = Math.max(A(0), A(1)) + 0.1, hi = Math.min(C(0), C(1)) + (b1 > b0 ? (b1 - b0) * 0.5 : 0) - 0.1, lo2 = Math.min(A(t1), A(t2)) + 0.2 < lo && a1 < a0 ? lo - (a0 - a1) * 0.5 : lo
    const k = Math.max(1, Math.round((hi - lo2) / per)), s = (hi - lo2) / k, w = fine ? 0.055 : 0.075, up: P2[] = [], dn: P2[] = []
    for (let i = 0; i <= 2 * k; i++) { const u = lo2 + (s * i) / 2, z = i % 2 ? t1 : t2; up.push([u, z + w]); dn.push([u, z - w]) }
    fill(T, [[A(0), 0], [C(0), 0], [C(t3), t3], ...[...up.slice(-1), ...dn.slice(-1)].filter(() => false), [A(t3), t3]], [[...up, ...[...dn].reverse()]], m)
    fill(D, [...dn, ...[...up].reverse()], [], m); D.quad(m([A(t3), t3]), m([C(t3), t3]), m([C(1), 1]), m([A(1), 1]))
  }
  for (const s of [-1, 1]) {
    slope((u, t) => [s * XE * (1 - t), s * u, ZE + (ZR - ZE) * t], ...(s > 0 ? [-21.3, YC - TE, -21.3, YC] : [-(YC - TE), 21.3, -YC, 21.3]) as [number, number, number, number]) // nave
    slope((u, t) => [s * XE * (1 - t), s * u, ZE + (ZR - ZE) * t], ...(s > 0 ? [YC + TE, 22.6, YC, 22.6] : [-22.6, -(YC + TE), -22.6, -YC]) as [number, number, number, number]) // choir
    for (const e of [-1, 1]) slope((u, t) => [-e * u, YC + e * TE * (1 - t), ZE + (ZR - ZE) * t], ...((-e * s > 0 ? [XE, 17.2, 0, 17.2] : [-17.2, -XE, -17.2, 0])) as [number, number, number, number]) // transept
  }
  /** The eaves: a pale gutter on a corbelled band. */
  const eave = (P: Plane, a: number, b: number) => {
    course(Z, P, a, b, fine ? [[0.1, ZE - 0.35], [0.62, ZE - 0.28], [0.62, ZE - 0.02], [0.3, ZE + 0.12]] : [[0, ZE - 0.45], [0.62, ZE - 0.1], [0.3, ZE + 0.12]]); if (!fine) return
    course(S, P, a, b, [[0, ZE - 0.75], [0.16, ZE - 0.66], [0.16, ZE - 0.3]]); const k = Math.round((b - a) / 2.5); for (let i = 0; i < k; i++) { const u = a + ((b - a) * (i + 0.5)) / k; const A = on(P, u - 0.14, ZE - 0.35, 0.45), C = on(P, u + 0.14, ZE - 0.35, 0.45), q = on(P, u, ZE - 1.1); F.tri(q, C, A); F.tri(q, on(P, u + 0.14, ZE - 0.35), C); F.tri(on(P, u - 0.14, ZE - 0.35), q, A) }
  }
  /** A pale metal dormer: a small house with a pointed cap. */
  const dormer = (x: number, y: number, nx: number, ny: number, z: number) => {
    const P = pl(x, y, nx, ny), w = 0.62, D0 = -1.5
    step(Z, P, 0, 2 * w, 0, z, z + 1.35, 0, z + 1.35, D0); if (fine) { lancet(D, P, 0, 0.27, z + 0.35, z + 0.85, 0.32) } else D.tri(on(P, -0.34, z + 0.4, 0.07), on(P, 0.34, z + 0.4, 0.07), on(P, 0, z + 1.25, 0.07))
    const q = on(P, 0, 0, -0.55), e = w + 0.2, r = [on(P, -e, z + 1.3, 0.2), on(P, e, z + 1.3, 0.2), on(P, e, z + 1.3, -1.6), on(P, -e, z + 1.3, -1.6)], t: V3 = [q[0], q[1], z + 2.75]
    Z.cap(r, false); for (let i = 0; i < 4; i++) Z.tri(r[i], r[(i + 1) % 4], t)
  }
  for (const s of [-1, 1]) { for (const y of [-12, -4.3, 3.7]) dormer(s * 5.5, y, s, 0, 20.6); dormer(s * 5.5, 20.3, s, 0, 20.6); for (const x of [9.2, 14.9]) for (const e of [-1, 1]) dormer(s * x, YC + e * 5.1, 0, e, 20.6) }

  // ===== nave: clerestory, aisles with their parapet, buttresses
  const bayY = [-11.25, -4.95, 1.35], butY = [-8.1, -1.8], XN = 6.4, XA = 12
  for (const s of [-1, 1]) {
    const C = pl(s * XN, 0, s, 0), A = pl(s * XA, 0, s, 0), U = (y: number) => s * y, sort = (a: number, b: number): [number, number] => (s > 0 ? [U(a), U(b)] : [U(b), U(a)])
    const [c0, c1] = sort(TY + HM - 0.1, YC - TE + 0.4)
    face(B, C, rect(c0, c1, 9.5, 19.2), bayY.map((y) => window(C, { c: U(y), hw: 1.3, sill: 11.2, s: 14.4, h: 2.5, lights: 2, glass: W, g: 0.36, bars: 2 })).filter((l) => l.length)); eave(C, ...sort(TY + HM, YC - TE))
    for (const y of butY) { step(S, C, U(y), 1.1, 0.75, 9.5, 16.4, fine ? 0.6 : -0.01, fine ? 16.5 : 17.2); if (fine) gablet(S, C, U(y), 1.3, 16.4, 1.35, 0, 0.85) }
    // aisle wall with pairs of lancets
    const a0 = s < 0 ? -8.2 : TY + HL, [l0, l1] = sort(a0, YC - 6.1), lan = [...(s > 0 ? [-10.1] : []), -6.25, -3.6, -0.25].map((y) => window(A, { c: U(y), hw: 0.6, sill: 3.1, s: 5.3, h: 1.15, g: 0.26 })).filter((l) => l.length)
    face(B, A, rect(l0, l1, 2, 7.7), lan); plinth(line(A, l0, l1)); belt(line(A, l0, l1))
    const piers = s > 0 ? [-8.1, -1.8] : [-1.8], cuts = [a0 + (s > 0 ? 1.6 : 0), ...(s > 0 ? [-8.1] : []), -1.8, YC - 6.1]
    for (const y of piers) { fine ? plinth(round(A, U(y), 1.3, 1.15)) : girdle(TC, round(A, U(y), 1.5, 1.3), [[0, 0], [0, 2.6], [-0.27, 2.9]]); step(S, A, U(y), 1.3, 1.15, 2.5, 5.7, -0.01, 6.9) }
    for (let i = 0; i < cuts.length - 1; i++) { const [a, b] = sort(cuts[i], cuts[i + 1]); parapet(shift(A, 0, 0.05), a + (fine ? 0.35 : 0), b - (fine ? 0.35 : 0), 8.6, 1.15) } // posts between
    if (fine) for (const y of cuts.slice(0, -1)) { const e = 0.38; cube(S, Math.min(s * (XA - 0.3), s * (XA + 0.22)), Math.max(s * (XA - 0.3), s * (XA + 0.22)), y - e, y + e, 8.3, 9.95) }
    { const [r0, r1] = sort(TY + HM - 0.05, YC - 6.1); D.quad(on(A, r0, 8.64, -0.28), on(A, r1, 8.64, -0.28), on(C, r1, 10, 0), on(C, r0, 10, 0)) } // up to the tower, over the chapel too
    if (fine) for (const y of [-7.15, 0.95, -2.75]) { const q = on(A, U(y), 0, 0.16); lathe(PI, [q[0], q[1]], [[0.09, 2.5], [0.09, 7.5], [0.18, 7.75], [0, 7.8]], 5, true) }
    // the porch in the corner of aisle and transept
    const X0 = XA - 0.2, X1 = 15.9, Y0 = 1.9, Y1 = YC - 6, rr = (z: number, e: number, h = 0): V3[] => { const a = s > 0 ? X0 - h : -X1 - e, b = s > 0 ? X1 + e : -X0 + h; return [[a, Y0 - e, z], [b, Y0 - e, z], [b, Y1 + h, z], [a, Y1 + h, z]] }
    B.loft([rr(2, 0), rr(5.4, 0)]); TC.loft(fine ? [rr(0, 0.14, 0.1), rr(2, 0.14, 0.1), rr(2.4, 0, 0.1)] : [rr(0, 0.2, 0.1), rr(2.4, 0, 0.1)]); if (!fine) { const a = rr(5.3, 0.35, 0.2); Z.cap(a, false); const t: V3 = [s * 13.4, Y1 - 0.5, 7.1]; for (let i = 0; i < 4; i++) Z.tri(a[i], a[(i + 1) % 4], t) } else { const r0 = rr(5.3, 0.35, 0.2), a = rr(5.5, 0.35, 0.2), t = rr(7.1, 0).map(([x, , z], i) => [s * 13.6 + (x - s * 13.6) * 0.15, i < 2 ? Y1 - 1.1 : Y1, z] as V3); Z.cap(r0, false); Z.loft([r0, a, t]); Z.cap(t, true) }
    { const P = pl(s * X1, (Y0 + Y1) / 2, s, 0), l = arch(0, 0.55, 2.2, 3.9, 0.8, n); face(DR, P, l, [], 0.065); if (fine) band(S, P, off(l, 0.26), l, 0, 0.16); else band(S, P, off(l, 0.2), l, 0, 0.14, false) }
  }
  { // the chapel beside the north tower: three sides of an octagon
    const c: P2[] = [[-XA + 0.2, -8.2], [-14.4, -8.2], [-16.75, -10.55], [-16.75, -13.9], [-14.6, -16.2], [-12, -16.2]]
    plinth(c); belt(c)
    for (let i = 0; i < c.length - 1; i++) {
      const a = c[i], b = c[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l, P = pl((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, uy, -ux), h = l / 2, mid3 = i > 0 && i < 4
      face(B, P, rect(-h, h, 2, 7.7), mid3 ? [window(P, { c: 0, hw: 0.72, sill: 3.1, s: 5.4, h: 1.3, g: 0.26, bars: 3 })].filter((q) => q.length) : []); parapet(shift(P, 0, 0.05), -h + (fine ? 0.15 : -0.05), h - (fine ? 0.15 : -0.05), 8.6, 1.15)
      if (i > 0) { const q = Math.atan2(a[1] + 12.2, a[0] + 13.2), P2_ = pl(a[0], a[1], Math.cos(q), Math.sin(q)); if (i < 4) { fine ? plinth(round(P2_, 0, 1.05, 0.85)) : girdle(TC, round(P2_, 0, 1.3, 1), [[0, 0], [0, 2.6], [-0.27, 2.9]]); step(S, P2_, 0, 1.05, 0.85, 2.5, 5.7, -0.35, 6.9) } if (fine) cube(S, a[0] - 0.3, a[0] + 0.3, a[1] - 0.3, a[1] + 0.3, 8.3, 9.95) }
    }
    fill(D, [...c, [-11.6, -16.2], [-11.6, -8.2]].map((q) => q as P2).reverse(), [], ([x, y]) => [x, y, 8.58])
  }
  { // the stair turret beside the south tower
    const c: P2 = [12.55, -13], R = 1.85; lathe(TC, c, fine ? [[R + 0.18, 0], [R + 0.18, 2], [R + 0.3, 2.15], [R, 2.75]] : [[R + 0.24, 0], [R, 2.7]], 8); lathe(S, c, fine ? [[R, 2.6], [R, 7.55], [R + 0.14, 7.65], [R + 0.18, 8.05], [R + 0.45, 8.2], [R + 0.45, 8.35], [R - 0.25, 8.75], [R - 0.25, 10.3], [R - 0.05, 10.45], [R - 0.05, 10.6], [0, 12.9]] : [[R, 2.6], [R + 0.15, 8.2], [R - 0.25, 8.75], [R - 0.15, 10.5], [0, 12.9]], 8)
    for (const k of [-1, 0, 1]) { const a = (k * Math.PI) / 4, r = R * Math.cos(Math.PI / 8), P = pl(c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), Math.cos(a), Math.sin(a)), l = rect(-0.24, 0.24, 3.5 + (k + 1) * 0.5, 5.9 + (k + 1) * 0.3); face(D, P, l, [], fine ? 0.065 : 0.17); if (fine) { const o: P2[] = [l[0], l[3], l[2], l[1]]; band(S, P, off(o, 0.12), o, 0, 0.14); block(S, P, -0.36, 0.36, l[0][1] - 0.14, l[0][1], 0, 0.2) } }
  }

  // ===== transept
  const XT = 17.3, YT = 6.1, twn = (P: Plane, us: number[]) => us.map((u) => window(P, { c: u, hw: 0.98, sill: 9.75, s: 14.5, h: 2.15, lights: 1, glass: W, g: 0.34, bars: 2 })).filter((l) => l.length)
  for (const s of [-1, 1]) {
    for (const e of [-1, 1]) { // the two long walls
      const P = pl(s * 11.85, YC + e * YT, 0, e), q = (x: number) => (x - 11.85) * s * -e, [a, b] = [q(XN), q(XT + 0.2)].sort((x, y) => x - y) // u grows with -e * x
      face(B, P, rect(a, b, 7.5, 19.2), twn(P, [q(9.05), q(14.35)])); eave(P, ...([q(XN), q(XT + 0.1)].sort((x, y) => x - y) as [number, number])); step(S, P, q(11.7), 1.15, 0.8, e > 0 ? 5 : 8, 16.5, fine ? 0.6 : -0.01, fine ? 16.6 : 17.3); if (fine) gablet(S, P, q(11.7), 1.35, 16.5, 1.4, 0, 0.9)
      // below: brick, band and ledge
      const [l0, l1] = e > 0 ? [q(XT + 0.2), q(12.9)].sort((x, y) => x - y) : [q(XT + 0.2), q(XA - 0.3)].sort((x, y) => x - y)
      face(B, P, rect(l0, l1, 2, 7.7), e > 0 ? [window(P, { c: q(14.5), hw: 0.55, sill: 3.6, s: 5.2, h: 0.95, g: 0.24 })].filter((l) => l.length) : []); plinth(line(P, l0, l1)); belt(line(P, l0, l1), 7.55, 0.1); fine ? step(S, P, (l0 + l1) / 2, l1 - l0 - 0.3, 0.06, 8.4, 9.5) : S.quad(on(P, l0, 8.4, 0.07), on(P, l1, 8.4, 0.07), on(P, l1, 9.5, 0.07), on(P, l0, 9.5, 0.07))
      
    }
    // the gable front
    const P = pl(s * (XT + 0.2), YC, s, 0), V = shift(P, 0, -0.35)
    plinth(line(P, -YT, YT)); belt(line(P, -YT, YT), 7.55, 0.1); S.quad(on(P, -YT, 2), on(P, YT, 2), on(P, YT, 3), on(P, -YT, 3))
    { // blind arcade of five under ogee gablets
      const cs = [-3.1, -1.55, 0, 1.55, 3.1], h = cs.map((c) => arch(c, 0.62, 3, 5.1, 0.95, fine ? 3 : 1)); face(B, P, rect(-YT, YT, 3, 7.7), fine ? h : []); h.forEach((l, i) => { face(S, P, l, [], fine ? -0.2 : 0.07); if (!fine) return; jamb(S, P, l, -0.2, 0); rib(S, P, ogee(cs[i], 0.78, 5.5, 1.55), 0.2, 0, 0.16); const q = on(P, cs[i], 0, 0.12); bud(F, q[0], q[1], 7.15, 0.18) })
    }
    step(S, P, 0, 2 * YT + 0.14, 0.1, 8.4, 9.6)
    const big = window(P, { c: 0, hw: 1.5, sill: 9.75, s: 14.6, h: 2.6, lights: 2, glass: W, g: 0.34, bars: 5 }), sm = [-3.05, 3.05].map((c) => window(P, { c, hw: 0.68, sill: 9.75, s: 13.8, h: 1.2, glass: W, g: 0.26 }))
    face(B, P, rect(-YT, YT, 7.5, 19.2), [big, ...sm].filter((l) => l.length))
    const mo = point(0, 4.15, 13.4, 5.2, fine ? 7 : 2); fine ? band(S, P, off(mo, 0.28), mo, 0, 0.3) : strip(S, lift(P, mo, 0.07), lift(P, off(mo, 0.3), 0.07)); if (fine) for (const u of [-2.05, 2.05, -4.35, 4.35]) { const i = Math.abs(u) > 4; block(S, P, u - 0.16, u + 0.16, i ? 13 : 9.7, 19, 0, 0.24, fine) }
    for (const e of [-1, 1]) { const a = on(P, e * 5.4, 0, -0.7), b = on(P, e * 6.1, 0, 0); S.cap([[Math.min(a[0], b[0]), Math.min(a[1], b[1]), 19.48], [Math.max(a[0], b[0]), Math.min(a[1], b[1]), 19.48], [Math.max(a[0], b[0]), Math.max(a[1], b[1]), 19.48], [Math.min(a[0], b[0]), Math.max(a[1], b[1]), 19.48]], true) }
    course(S, P, -YT - 0.08, YT + 0.08, [[0, 18.9], [0.3, 19.1], [0.3, 19.3], [0, 19.5]])
    { // the stepped gable: red field under raking bands, pinnacles on every step
      const stp: P2[] = [[-5.7, 19.2], [5.7, 19.2], [5.7, 22.1], [4.1, 22.1], [4.1, 25.1], [1.6, 25.1], [1.6, 28.6], [-1.6, 28.6], [-1.6, 25.1], [-4.1, 25.1], [-4.1, 22.1], [-5.7, 22.1]], rk: P2[] = [[-5.6, 19], [0, 27.5], [5.6, 19]], tri: P2[] = [[-5.2, 19.3], [5.2, 19.3], [0, 26.9]]
      face(S, P, stp, [[...tri]]); const hs = ([[-0.85, 19.6, 24.6, 0.5], [0.85, 19.6, 24.6, 0.5], [-3.1, 19.6, 20.9, 0.45], [3.1, 19.6, 20.9, 0.45]] as const).map(([c, a, z, w]) => arch(c, w, a, z, w * 1.5, fine && w > 0.47 ? 2 : 1))
      face(B, P, tri, [], -0.14); for (let i = 0; i < 3; i++) { const a = tri[i], b = tri[(i + 1) % 3]; S.quad(on(P, ...b, -0.14), on(P, ...a, -0.14), on(P, ...a), on(P, ...b)) } if (fine) hs.forEach((h) => rib(S, shift(P, 0, -0.14), h, 0.16, 0, 0.16))
      const lo = off(rk, -0.5); lo[0] = [-5.6, 18.5]; lo[2] = [5.6, 18.5]; band(S, P, rk, lo, 0, 0.3); for (const u of fine ? [0, -2.05, 2.05] : [0]) block(S, P, u - 0.17, u + 0.17, 19.3, u ? 23.8 : 27.2, 0, 0.22, fine)
      if (fine) { rib(S, P, ogee(0, 1.3, 19.3, 3.4), 0.3, 0.2, 0.42); const q = on(P, 0, 0, 0.3); lathe(F, [q[0], q[1]], [[0.14, 22.3], [0.44, 22.8], [0.44, 23], [0, 23.15]], 4); }
      const K = pl(s * (XT - 0.4), YC, -s, 0); face(S, K, stp.map(([x, z]) => [-x, z] as P2).reverse()); for (let i = 2; i < stp.length; i++) { const a = stp[i], b = stp[(i + 1) % stp.length]; S.quad(on(P, ...a), on(P, ...a, -0.6), on(P, ...b, -0.6), on(P, ...b)) }
      for (const [u, z, t] of (fine ? [[0, 28.6, 31.6], [1.35, 28.6, 31], [3.85, 25.1, 27.7], [5.3, 22.1, 24.6]] : [[0, 28.6, 31.6], [1.35, 28.6, 31]])) for (const m of u ? [-1, 1] : [1]) { const q = on(P, m * u, 0, -0.28); if (fine) { cube(S, q[0] - 0.36, q[0] + 0.36, q[1] - 0.36, q[1] + 0.36, z - 1.4, z + 0.18); for (const [z0, k] of [[z - 1.3, 0.37]]) { const H = shift(P, 0, 0.08), l = arch(m * u, 0.15, z0, z0 + 0.65, 0.3, 1); if (u) lancet(B, H, m * u, 0.17, z0, z0 + 0.65, 0.3) } } pinnacle(F, q[0], q[1], fine ? z + 0.1 : z - 0.1, t, fine ? 0.24 : 0.28, fine) }
    }
    // paired corner buttresses, closed behind where they stand above the eaves
    for (const e of [-1, 1]) for (const [Q, u] of [[P, s * e * 5.55], [pl(s * 16.65, YC + e * YT, 0, e), 0]] as [Plane, number][]) {
      if (!fine) { girdle(TC, round(Q, u, 1.6, 1.3), [[0, 0], [0, 2.2], [-0.27, 2.5]]); step(S, Q, u, 1.35, 1.1, 2.2, 11.5, 0.5, 13); step(S, Q, u, 1.35, 0.5, 11.5, 21.3); S.quad(on(Q, u + 0.675, 19.2, -0.3), on(Q, u - 0.675, 19.2, -0.3), on(Q, u - 0.675, 21.3, -0.3), on(Q, u + 0.675, 21.3, -0.3)); const t = on(Q, u, 21.1, 0), [x, y] = t; lathe(S, [x, y], [[0.85, 21.2], [0, 24.4]], 4); continue }
      plinth(round(Q, u, 1.45, 1.2)); step(S, Q, u, 1.45, 1.2, 2.5, 5.2, 0.85, 6); step(S, Q, u, 1.45, 0.85, 5.2, 11.6); belt(round(Q, u, 1.45, 0.85), 7.55, 0.02); gablet(S, Q, u, 1.6, 11.6, 1.35, 0.2, 0.95); step(S, Q, u, 1.34, 0.62, 11.5, 15.8, 0.42, 16.9); step(S, Q, u, 1.34, 0.42, 15.8, 21.3); S.quad(on(Q, u + 0.67, 19.2, -0.3), on(Q, u - 0.67, 19.2, -0.3), on(Q, u - 0.67, 21.3, -0.3), on(Q, u + 0.67, 21.3, -0.3)); if (fine) { const H = shift(Q, 0, 0.42); lancet(B, H, u, 0.24, 19.6, 20.5, 0.4) } gablet(S, Q, u, 1.55, 21.3, 1.25, -0.4, 0.55); const q = on(Q, u, 0, 0); pinnacle(F, q[0], q[1], 21.5, 24.9, 0.22, fine)
    }
  }

  // ===== choir, its stepped gable, the low apse and the sacristies in the corners
  for (const s of [-1, 1]) {
    const C = pl(s * XN, 20, s, 0), [a, b] = s > 0 ? [-2.7, 2.9] : [-2.9, 2.7]
    face(B, C, rect(a, b, 8, 19.2), [window(C, { c: s * 0.1, hw: 1.1, sill: 9.75, s: 14.3, h: 2.3, lights: 1, glass: W, g: 0.34, bars: 2 })].filter((l) => l.length)); eave(C, a, b)
    const c: P2[] = s > 0 ? [[12.9, 17.2], [12.9, 20.1], [10.3, 23.2], [6.4, 23.2]] : [[-6.4, 23.2], [-10.3, 23.2], [-12.9, 20.1], [-12.9, 17.2]]
    plinth(c); belt(c)
    for (let i = 0; i < 3; i++) { const p0 = c[i], p1 = c[i + 1], l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), P = pl((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p1[1] - p0[1]) / l, -(p1[0] - p0[0]) / l), h = l / 2; face(B, P, rect(-h, h, 2, 7.7), i === 1 ? [-0.85, 0.85].map((u) => window(P, { c: u, hw: 0.42, sill: 3.8, s: 5.3, h: 0.85, g: 0.22 })).filter((q) => q.length) : []); parapet(shift(P, 0, 0.05), -h + (fine ? 0.15 : -0.05), h - (fine ? 0.15 : -0.05), 8.6, 1.15); if (i && fine) cube(S, p0[0] - 0.3, p0[0] + 0.3, p0[1] - 0.3, p0[1] + 0.3, 8.3, 9.95) }
    fill(D, [...c, ...(s > 0 ? [[6.3, 17.2]] : [[-6.3, 17.2]]) as P2[]], [], ([x, y]) => [x, y, 8.58])
  }
  const YG = 23, K = pl(0, YG, 0, 1), K2 = pl(0, YG - 0.75, 0, -1), steps = [[6.85, 21.4], [5.55, 23.1], [4.4, 24.8], [3.2, 26.5], [2.05, 28.1], [1.0, 29.75]]
  { const o: P2[] = [[-6.85, 8], [6.85, 8]]; for (const [w, z] of steps) { o.push([w, z]); const nx = steps[steps.findIndex((q) => q[0] === w) + 1]; if (nx) o.push([nx[0], z]) } const r = o.slice(2).reverse().map(([x, z]) => [-x, z] as P2), all = [...o, ...r]
    const la: [number, number, number][] = [[0, 25.5, 28], [1.2, 23.3, 26.7], [2.4, 21.5, 25], [3.5, 19.6, 23.1], [4.75, 18, 21], [5.9, 15.9, 19.3]], hs = la.flatMap(([c, a, b]) => (c ? [-c, c] : [0]).map((u) => arch(u, 0.33, a, b - 0.5, 0.5, 1)))
    face(S, K, all, fine ? hs : []); for (const h of hs) { face(B, K, h, [], fine ? -0.18 : 0.07); if (fine) jamb(S, K, h, -0.18, 0) }
    face(S, K2, all.map(([x, z]) => [-x, z] as P2).reverse()); for (let i = 1; i < all.length; i++) { const a = all[i], b = all[(i + 1) % all.length], top = Math.abs(a[1] - b[1]) < 0.01; S.quad(on(K, ...a), on(K, ...a, -0.75), on(K, ...b, -0.75), on(K, ...b)); if (fine && top && a[1] > 10) { const q0 = Math.min(a[0], b[0]) - 0.1, q1 = Math.max(a[0], b[0]) + 0.1, z = a[1]; const r = (zz: number, e: number): V3[] => { const A = on(K, q1 + e, zz, -0.85 - e), C = on(K, q0 - e, zz, 0.1 + e); return [[Math.min(A[0], C[0]), A[1], zz], [Math.max(A[0], C[0]), A[1], zz], [Math.max(A[0], C[0]), C[1], zz], [Math.min(A[0], C[0]), C[1], zz]] }; SP.cap(r(z - 0.06, 0), false); SP.loft([r(z - 0.06, 0), r(z + 0.14, 0)]); SP.cap(r(z + 0.14, 0), true) } }
  }
  { const c: P2[] = [[6.35, YG - 0.1], [6.35, 27], [2.6, 30], [-2.6, 30], [-6.35, 27], [-6.35, YG - 0.1]]; plinth(c, 2.6)
    for (let i = 0; i < 5; i++) { const a = c[i], b = c[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), P = pl((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (b[1] - a[1]) / l, -(b[0] - a[0]) / l), h = l / 2
      const w = i === 2 ? window(P, { c: 0, hw: 1.22, sill: 3.9, s: 10.6, h: 2.1, g: 0.34, bars: 7 }) : i === 1 || i === 3 ? window(P, { c: 0, hw: 0.98, sill: 3.9, s: 10.6, h: 1.75, g: 0.3, bars: 7 }) : []
      face(B, P, rect(-h, h, 2.6, 13.9), w.length ? [w] : []); if (i && i < 5) { const A = Math.atan2(a[1] - 24.5, a[0] * 0.9), Q = pl(a[0], a[1], Math.cos(A), Math.sin(A)); fine ? plinth(round(Q, 0, 1.35, 1.05), 2.6) : girdle(TC, round(Q, 0, 1.6, 1.2), [[0, 0], [0, 3.3], [-0.27, 3.6]]); step(S, Q, 0, 1.35, 1.05, 3.2, 11.3, -0.35, 13.4) } }
    girdle(S, c, [[0, 13.5], [0.3, 13.9], [0.3, 14.1]]); girdle(Z, c, [[0.3, 14.05], [0.62, 14.1], [0.62, 14.35], [0.42, 14.5], [0.2, 14.4]])
    const e: V3[] = ([[6.77, YG], [6.77, 27.25], [2.75, 30.45], [-2.75, 30.45], [-6.77, 27.25], [-6.77, YG]] as P2[]).map(([x, y]) => [x, y, 14.45]), t: V3 = [0, YG + 0.9, 23]; for (let i = 0; i < 5; i++) T.tri(e[i], e[i + 1], t); T.tri(e[0], t, [0, YG, 23]); T.tri(t, e[5], [0, YG, 23])
    for (const m of [-1, 1]) { const x = [6.2, 7.02].map((v) => v * m).sort((a, b) => a - b); cube(S, x[0], x[1], YG - 0.2, YG + 0.1, 13.3, 14.55); S.cap([[x[0], YG - 0.2, 13.3], [x[1], YG - 0.2, 13.3], [x[1], YG + 0.1, 13.3], [x[0], YG + 0.1, 13.3]], false) } // the gutter dies into a corbel
    for (const i of [1, 2, 3, 4]) { const a = e[i], d = Math.hypot(a[0] - t[0], a[1] - t[1]), px = -(a[1] - t[1]) / d, py = (a[0] - t[0]) / d, w = 0.17, A: V3 = [a[0] + px * w, a[1] + py * w, a[2] - 0.35], C: V3 = [a[0] - px * w, a[1] - py * w, a[2] - 0.35], up: V3 = [a[0], a[1], a[2] + 0.2], tt: V3 = [t[0], t[1], t[2] + 0.04]; D.tri(up, A, tt); D.tri(C, up, tt); if (fine) D.tri(C, A, up) } // dark hip tiles
  }

  // ===== the turret over the crossing
  { const c: P2 = [0, YC]; lathe(Z, c, [[3.6, 23.9], [2.1, 26.6], [1.65, 27.9], [1, 28]], 4); lathe(Z, c, fine ? [[1.5, 27.3], [1.5, 28.5], [1.35, 28.65], [1.35, 29.9], [1.55, 30.1], [1.55, 30.3], [0, 30.35]] : [[1.5, 27.3], [1.4, 30.1], [0, 30.2]], 8)
    const r = 1.18, zt = 33.1
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, b = a + Math.PI / 8, q: P2 = [c[0] + (r / Math.cos(Math.PI / 8)) * Math.cos(b), c[1] + (r / Math.cos(Math.PI / 8)) * Math.sin(b)], P = pl(c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), Math.cos(a), Math.sin(a)), h = r * Math.tan(Math.PI / 8)
      if (fine) { lathe(Z, q, [[0.2, 30.3], [0.12, 30.7], [0.14, 32.45]], 4, true); const l: P2[] = [[-h, 32.4], ...point(0, h - 0.06, 32.4, 0.55, 1), [h, 32.4], [h, 33.2], [0, 34.7], [-h, 33.2]]; slab(Z, P, l, -0.14, 0); face(Z, { ...P, o: on(P, 0, 0, -0.14), u: [-P.u[0], -P.u[1], 0], n: [-P.n[0], -P.n[1], 0] }, l.map(([x, z]) => [-x, z] as P2).reverse()); lathe(Z, [c[0] + 1.42 * Math.cos(b), c[1] + 1.42 * Math.sin(b)], [[0, 32.3], [0.15, 32.6], [0, 34.9]], 3, true, b) }
      else { D.quad(on(P, -h, 30.2, -0.12), on(P, h, 30.2, -0.12), on(P, h, zt, -0.12), on(P, -h, zt, -0.12)); if (i % 2) { const A = on(P, h - 0.2, 0, 0.02), B2 = on(P, h + 0.1, 0, -0.1); Z.quad([A[0], A[1], 30.2], [B2[0], B2[1], 30.2], [B2[0], B2[1], zt], [A[0], A[1], zt]) } Z.tri(on(P, -h, zt - 0.3, 0.08), on(P, h, zt - 0.3, 0.08), on(P, 0, 34.7, 0.08)); Z.tri(on(P, h, zt - 0.3, 0.08), on(P, -h, zt - 0.3, 0.08), on(P, 0, 34.7, 0.08)) } }
    if (fine) { const f = ngon(c, 1.2, 8, 33.1); Z.cap(f, false); Z.cap(f, true) }
    const sp: P2[] = [[1.12, 33], [0.16, 44.2]]; lathe(Z, c, fine ? [...Array.from({ length: 5 }, (_, i) => { const t = i / 5, R = 1.1 - 0.94 * t, z = 33 + 11.2 * t; return [[R, z], [R - 0.06, z + 2], [R + 0.05, z + 2.14]] as P2[] }).flat(), [0.15, 44.2], [0.34, 44.5], [0.12, 44.75], [0.09, 45.2]] : [sp[0], [0, 45.2]], 8)
    if (fine) for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) { const b = ((i + 0.5) * Math.PI) / 4, z = 35.2 + j * 1.5, R = 1.12 - ((z - 33) / 11.2) * 0.95, C = Math.cos(b), s = Math.sin(b), e = 0.08, A: V3 = [C * R - s * e, c[1] + s * R + C * e, z], E: V3 = [C * R + s * e, c[1] + s * R - C * e, z], t: V3 = [C * (R + 0.22), c[1] + s * (R + 0.22), z + 0.2], u: V3 = [C * (R - 0.03), c[1] + s * (R - 0.03), z + 0.27]; Z.tri(E, A, t); Z.tri(A, u, t); Z.tri(u, E, t) }
    const Q = pl(0, YC, 0, -1), cr = (a: number, b: number, z0: number, z1: number) => { const d = 0.07; block(Z, Q, a, b, z0, z1, -d, d); Z.quad(on(Q, b, z0, -d), on(Q, a, z0, -d), on(Q, a, z1, -d), on(Q, b, z1, -d)) }; cr(-0.08, 0.08, 44.9, 46.4); cr(-0.42, 0.42, 45.6, 45.76)
  }

  // white floodlights stand before the front and on the ledges under the spires; the sides stay dark
  const wash = (k: number) => (p: V3, m: V3) => { const spire = p[2] > 30.5 && p[1] < -12, fr = p[1] < -14; if (!fr) return Math.hypot(p[0], p[1] - 11.25) < 2.6 && p[2] > 27 ? 0.3 * k : 0; const f = spire ? 0.95 : m[1] < -0.3 ? 0.9 : Math.abs(m[0]) > 0.5 && p[2] > 19 ? 0.45 : m[1] > 0.5 ? 0.12 : 0.3; return k * f * (1 - 0.35 * Math.max(0, m[2])) }
  /** Splits off the triangles no floodlight reaches, so that they carry no light values. */
  const dark = (p: Part) => { const q = new Part(), keep = new Part(), lit = wash(1); for (let i = 0; i < p.pos.length; i += 9) { const on2 = [0, 3, 6].some((k) => lit([p.pos[i + k], -p.pos[i + k + 2], p.pos[i + k + 1]], [p.nrm[i + k], -p.nrm[i + k + 2], p.nrm[i + k + 1]]) > 0), o = on2 ? keep : q; o.pos.push(...p.pos.slice(i, i + 9)); o.nrm.push(...p.nrm.slice(i, i + 9)); o.uv.push(...p.uv.slice((i / 3) * 2, (i / 3) * 2 + 6)) } p.pos = keep.pos; p.nrm = keep.nrm; p.uv = keep.uv; return q }
  const rear = fine ? dark(S) : new Part()
  const list: { part: Part; material: MaterialSpec }[] = [{ part: S, material: { ...STONE, floodlight: wash(1) } }, { part: B, material: { ...BRICK, floodlight: wash(0.9) } }, { part: Z, material: { ...ZINC, floodlight: wash(1) } }, { part: T, material: TILE }, { part: D, material: SLATE }, { part: W, material: WIN }]
  if (fine) list.push({ part: TC, material: { ...TERRA, floodlight: wash(0.9) } }, { part: SP, material: { ...PALE, floodlight: wash(1) } }, { part: F, material: { ...FIG, floodlight: wash(1) } }, { part: G, material: GLASS }, { part: DR, material: DOOR }, { part: rear, material: { ...STONE, name: 'ashlar-grey-rear' } })
  return list
}

if (import.meta.main) for (const fine of [false, true]) {
  const l = cathedral(fine)
  if (!fine) cull(l)
  if (process.env.RAW) { const { writeGlb } = await import('./mesh'), u = l.filter((p) => p.part.triangles), g = writeGlb('raw', u); await Bun.write(`${process.env.RAW}${fine ? '.detail' : ''}.glb`, g); console.log(fine, u.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '), u.reduce((s, p) => s + p.part.triangles, 0), g.length) }
  else save('kyiv-st-nicholas-cathedral', 'St. Nicholas Roman Catholic Cathedral', l, fine)
}
