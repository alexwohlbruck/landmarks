/**
 * Palau Reial de l'Almudaina, Palma: the walled royal palace opposite the cathedral, a Moorish fortress rebuilt from 1309
 * for the kings of Mallorca. Square towers with pointed merlons, the sea front with eight pointed arches between two of
 * them, the Tinell hall under a crown of brackets, the Homenatge tower with the bronze angel, two open courts with the
 * chapel of Santa Anna between them, the garden walls with the Torre dels Caps, and the Capitania General.
 *
 * Frame: +x is the front to Plaça de l'Almoina (the cathedral), -y the sea, +y Costa de la Seu, -x the outer ward;
 * bearing 25. Heights below are metres above sea level until the last step takes BASE off.
 * Wall helpers and stone colours come from mallorca-llotja.ts: merge that file first.
 *
 * WHERE IT ENDS. The Capitania General (wing at x 22-36, y 18-54) belongs: it lies inside the same OSM outline and survey
 * block, its walls meet the palace above ground behind one crenellated wall and gate tower, and OSM has no separate outline
 * for it. The garden walls are in the outline too; the garden itself is a hole in it and is left to the map's ground.
 * The south terrace and the outer ward to the west lie outside the outline, but they are the wall the palace visibly
 * stands on (survey "murada"), so they are here. The cathedral, the town wall and the sea gardens are not.
 *
 * SOURCES
 * - OSM relation/2424202 (ODbL): outline and garden.
 * - Cadastre, Direccion General del Catastro, INSPIRE building parts: plan of towers, wings and courts, storeys.
 *   http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx
 * - SITIBSA topographic map 1:5000, 2010 flight (CC BY 4.0 SITIBSA): walls with their heights, ground levels.
 *   https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - PNOA aerial (CC BY 4.0 scne.es): roofs, courts, porch. https://www.ign.es/wms-inspire/pnoa-ma
 * - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   Diego Delso, CC BY-SA 4.0, "Palacio Real de la Almudaina, Palma de Mallorca, España, 2022-10-06, DD 07-09 HDR.jpg", "DD 13-15", "DD 19-21";
 *   Unforgettable editor, CC BY-SA 4.0, "Palacio Real de la Almudaina desde Hort del Rei - Palma - 2019.jpg" (these four solve the cameras);
 *   Thomas Wolf, www.foto-tw.de, CC BY-SA 3.0 de, "Kathedrale von Palma mit La Almudaina nachts.jpg" (west front, floodlight);
 *   Olaf Tausch, CC BY 3.0, "Palau Reial de s'Almudaina 01.jpg", "02.jpg"; Malopez 21, CC BY-SA 4.0, "La Almudaina, fachada sur, noche.jpg";
 *   Wolfgang Moroder, CC BY-SA 3.0, "Palma de Mallorca Royal Palace La Almudaina.jpg"; Ivan Curra, CC BY-SA 3.0, "Palacio de La Almudaina, Mallorca. - panoramio.jpg";
 *   Andrés Nieto Porras, CC BY-SA 2.0, "Puerta de lAlmudaina (4512136054).jpg"; rene boulay, CC BY-SA 3.0, "Majorque Palma Place Almoina Palais Almudaina - panoramio (1).jpg";
 *   Derbrauni, CC BY-SA 4.0, "Exterior of the Royal Palace of La Almudaina 04.jpg", "Courtyards of the Royal Palace of La Almudaina 01.jpg" to "03.jpg";
 *   José Luis Filpo Cabana, CC BY 3.0, "Palacio de la Almudaina. Patio de la Reina.jpg"; Sergei Gussev, CC BY 2.0, "Mallorca (22675982492).jpg";
 *   Enric, CC BY-SA 4.0, the numbered photos of 2016 (022, 028, 038, 045, 066, 076, 082, 083, 091, 092, 329-359): Torre dels Caps, garden walls, entrance front.
 * - Looked at only, not used for any shape: "18-10-30-Mallorca-Palma-RalfR-DJI 0302.jpg", Ralf Roletschek (GFDL).
 *
 * NUMBERS (metres above sea level)
 * - Measured (cadastre, survey): plan of every wall, tower and court; garden wall 23.0, Torre dels Caps 28.3, ward 15.8-17.2,
 *   terrace 19, Capitania 33.2, plaza 17.2.
 * - Measured from photos with cameras solved against that plan (good to 0.3 m on the sea and west fronts): towers 38.1, loggia floor 24.5,
 *   rail 25.25, arches 28.8-29.95 at 2.6 m, eaves 31 and 35.3, Homenatge 46.1, angel 52.4, hall crown 32.75, all windows there.
 *   Entrance front, belfry and angel's plinth good to about 0.7 m.
 * - Estimated: eaves and arcades round the courts (28.3), ridges, depth of the loggias, Torre dels Caps above 28.3, Capitania's
 *   window rows, light well floor.
 * - The courts lie 0.3 m higher than surveyed (17.5), so that the map's terrain does not come through their paving.
 * - Simplified: pierced roundels to three spokes, brackets to two blocks, tile ends on the sea eaves only, no masonry joints.
 * - Left out: planting, the lion's fine shape, a 3 m light well in the north range, cannon and sentry box, car shelters in the garden.
 *
 * DOUBTS
 * - No photo shows the garden sides of the north range and the Capitania, or the north side of the Homenatge: plain walls here.
 * - The survey gives the palace one height (39.2, "highest edge"); the photos put the tower tips 1 m lower.
 */
import earcut from 'earcut'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { MARES, MARES_WARM, arch, bar, block, course, face, figure, flat, gon, opening, pane, rect, write, ROBE, ROBE_LOW, type Face, type UZ } from './mallorca-llotja'

type P2 = [number, number]
const BASE = 2.9 // metres above sea level that y = 0 stands for: the lowest ground, the sunken garden under the south terrace
const KING = 17.85, QUEEN = 17.85, TERRACE = 18.1

function build(detail: boolean) {
  const stone = new Part(), warm = new Part(), tile = new Part(), glass = new Part(), wood = new Part(), copper = new Part()
  const seg = detail ? 5 : 2, ROUND = detail ? 2 : 2
  const V = (q: P2, z: number): V3 => [q[0], q[1], z]
  const len = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
  const mix = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  /** A wall's frame over the line a to b, with the outside on its right; u runs from a. */
  const on = (a: P2, b: P2): Face => { const l = len(a, b); return face([(b[1] - a[1]) / l, -(b[0] - a[0]) / l], 0, a[0], a[1]) }
  const wall = (p: Part, a: P2, b: P2, z0: number, za: number, zb = za) => p.quad(V(a, z0), V(b, z0), V(b, zb), V(a, za))
  const walls = (p: Part, line: P2[], z0: number, z1: number) => { for (let i = 0; i + 1 < line.length; i++) wall(p, line[i], line[i + 1], z0, z1) }
  /** A flat or sloping floor over any plan. */
  const floor = (p: Part, ring: P2[], z: number | ((x: number, y: number) => number), up = true) => {
    const t = earcut(ring.flat()), at = (i: number): V3 => V(ring[i], typeof z === 'number' ? z : z(...ring[i]))
    for (let i = 0; i < t.length; i += 3) {
      const [a, b, c] = [ring[t[i]], ring[t[i + 1]], ring[t[i + 2]]], ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0
      if (ccw === up) p.tri(at(t[i]), at(t[i + 1]), at(t[i + 2])); else p.tri(at(t[i]), at(t[i + 2]), at(t[i + 1]))
    }
  }
  /** A convex ring moved inward by d. */
  const inset = (r: P2[], d: number): P2[] => r.map((q, i) => {
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length]
    const l0 = len(a, q), l1 = len(q, b), n0: P2 = [-(q[1] - a[1]) / l0, (q[0] - a[0]) / l0], n1: P2 = [-(b[1] - q[1]) / l1, (b[0] - q[0]) / l1]
    const k = d / (1 + n0[0] * n1[0] + n0[1] * n1[1])
    return [q[0] + (n0[0] + n1[0]) * k, q[1] + (n0[1] + n1[1]) * k]
  })
  /** Tiled roof faces (counter-clockwise from above) as one closed slab, dark wood below. */
  const T = 0.28
  const roof = (raw: V3[][], under = wood) => {
    const up = (f: V3[]) => f.reduce((s, a, i) => { const b = f[(i + 1) % f.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0, faces = raw.map((f) => (up(f) ? f : [...f].reverse())) // always facing up
    const key = (v: V3) => v.map((x) => Math.round(x * 50)).join(), edges = new Map<string, [V3, V3]>(), low = (v: V3): V3 => [v[0], v[1], v[2] - T]
    for (const f of faces) {
      const t = earcut(f.flatMap((v) => [v[0], v[1]]))
      for (let i = 0; i < t.length; i += 3) {
        const [a, b, c] = up([f[t[i]], f[t[i + 1]], f[t[i + 2]]]) ? [f[t[i]], f[t[i + 1]], f[t[i + 2]]] : [f[t[i]], f[t[i + 2]], f[t[i + 1]]]
        tile.tri(a, b, c); under.tri(low(a), low(c), low(b))
      }
      f.forEach((a, i) => { const b = f[(i + 1) % f.length], r = key(b) + '|' + key(a); if (edges.has(r)) edges.delete(r); else edges.set(key(a) + '|' + key(b), [a, b]) })
    }
    for (const [a, b] of edges.values()) tile.quad(low(a), low(b), b, a)
  }
  /** Barrel tiles along an eave from a to b (outside on the right): small round ends. */
  const tiles = (a: V3, b: V3, slope = 0.38, pitch = 0.85) => {
    if (!detail) return
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / pitch), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: P2 = [u[1], -u[0]]
    for (let i = 0; i < n; i++) {
      const c = ((i + 0.5) * L) / n, r = 0.17, P = (s: number, h: number, d: number): V3 => [a[0] + u[0] * (c + s) + o[0] * d, a[1] + u[1] * (c + s) + o[1] * d, a[2] + ((b[2] - a[2]) * c) / L + h - 0.03 - Math.min(0, d) * slope]
      const f = [P(-r, 0, 0.08), P(r, 0, 0.08), P(0, 0.14, 0.08)], g = [P(-r, 0, -0.6), P(r, 0, -0.6), P(0, 0, -0.6)]
      flat(tile, f)
      for (let k = 0; k < 3; k++) tile.quad(f[(k + 1) % 3], f[k], g[k], g[(k + 1) % 3])
    }
  }
  /** Rafter ends under an eave, along a wall frame. */
  const rafters = (F: Face, u0: number, u1: number, z: number, out: number, pitch = 1.3) => {
    if (!detail) return
    const n = Math.round((u1 - u0) / pitch)
    for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; block(wood, F, u - 0.09, u + 0.09, z - 0.26, z, 0, out, 't') }
  }

  /** A wall section cut by one opening, seen from the front (or, with flip, from behind). */
  const cut = (p: Part, F: Face, u0: number, u1: number, z0: number, z1: number, o: UZ[], d: number, flip = false) => {
    const q = (a: UZ, b: UZ, c: UZ, e: UZ) => { const f = (x: UZ) => F(x[0], x[1], d); if (flip) p.quad(f(b), f(a), f(e), f(c)); else p.quad(f(a), f(b), f(c), f(e)) }
    const l = o[0], r = o[o.length - 1]
    if (l[0] > u0 + 1e-6) q([u0, z0], [l[0], z0], [l[0], z1], [u0, z1])
    if (u1 > r[0] + 1e-6) q([r[0], z0], [u1, z0], [u1, z1], [r[0], z1])
    if (l[1] > z0 + 1e-6) q([l[0], z0], [r[0], z0], [r[0], l[1]], [l[0], l[1]])
    for (let i = 1; i + 2 < o.length; i++) q(o[i], o[i + 1], [o[i + 1][0], z1], [o[i][0], z1])
  }
  /** The same, from its own corner order, for the back of a wall. */
  const back = (p: Part, F: Face, u0: number, u1: number, z0: number, z1: number, o: UZ[], d: number) => {
    const G: Face = (u, z, e) => F(-u, z, 2 * d - e) // the wall seen from the other side
    cut(p, G, -u1, -u0, z0, z1, o.map(([u, z]) => [-u, z] as UZ).reverse(), d)
  }
  const sides = (p: Part, F: Face, o: UZ[], a: number, b: number, sill: boolean) => {
    for (let i = 0; i < (sill ? o.length : o.length - 1); i++) { const q = o[i], r = o[(i + 1) % o.length]; p.quad(F(q[0], q[1], a), F(q[0], q[1], b), F(r[0], r[1], b), F(r[0], r[1], a)) }
  }
  /** An arcade: bays [u0, u1, opening] cut through a wall of thickness t. */
  const arcade = (p: Part, F: Face, bays: [number, number, UZ[]][], z0: number, z1: number, t: number, sill = false) => {
    for (const [a, b, o] of bays) { cut(p, F, a, b, z0, z1, o, 0); sides(p, F, o, 0, -t, sill); if (detail || sill) back(p, F, a, b, z0, z1, o, -t) }
  }
  /** Even round arches between u0 and u1. */
  const row = (u0: number, u1: number, n: number, hw: number, foot: number, spring: number, rise = hw, k = seg): [number, number, UZ[]][] =>
    Array.from({ length: n }, (_, i) => { const w = (u1 - u0) / n, c = u0 + (i + 0.5) * w; return [u0 + i * w, u0 + (i + 1) * w, opening(c, hw, foot, spring, rise, k)] })

  /** A window with a round (or flatter) head: raised frame with closed sides, glass set back in it. */
  const win = (F: Face, u: number, w: number, z0: number, z1: number, o: { rise?: number; fw?: number; frame?: Part; pane?: Part; sill?: boolean; mull?: boolean; n?: number; bare?: boolean } = {}) => {
    const rise = o.rise ?? w / 2, k = o.n ?? (detail && w > 1.2 ? 4 : ROUND), line: UZ[] = rise > 0 ? opening(u, w / 2, z0, z1 - rise, rise, k) : [[u - w / 2, z0], [u - w / 2, z1], [u + w / 2, z1], [u + w / 2, z0]]
    pane(o.pane ?? glass, F, line, 0.08)
    if (!detail || o.bare) return
    bar(o.frame ?? stone, F, line, o.fw ?? 0.18, 0, 0.18)
    if (o.mull) bar(wood, F, [[u, z0], [u, z1 - 0.04]], 0.07, 0.08, 0.14)
    if (o.sill !== false) block(stone, F, u - w / 2 - 0.2, u + w / 2 + 0.2, z0 - 0.16, z0, 0, 0.26)
  }
  /** Twin round-headed lights with a shaft between them. */
  const twin = (F: Face, u: number, half: number, z0: number, z1: number, o: { rise?: number; frame?: Part; bare?: boolean } = {}) => {
    const w = half - 0.1
    for (const s of [-1, 1]) win(F, u + s * (half + 0.1) / 2, w, z0, z1, { sill: false, fw: 0.16, ...o })
    if (detail) block(stone, F, u - half - 0.22, u + half + 0.22, z0 - 0.17, z0, 0, 0.28)
  }
  /** A square window with open shutters. */
  const shut = (F: Face, u: number, w: number, z0: number, z1: number, open = true) => {
    const box: UZ[] = [[u - w / 2, z0], [u + w / 2, z0], [u + w / 2, z1], [u - w / 2, z1]]
    if (open) {
      rect(glass, F, u - w / 2, u + w / 2, z0, z1, 0.08)
      if (detail) bar(stone, F, box, 0.14, 0, 0.16, true)
      if (detail) for (const s of [-1, 1]) { const a = u + s * (w / 2 + 0.07), b = a + s * w * 0.48; block(wood, F, Math.min(a, b), Math.max(a, b), z0, z1, 0, 0.12, detail ? 'b' : 'bu') }
    } else if (detail) block(wood, F, u - w / 2, u + w / 2, z0, z1, 0, 0.12)
    else rect(wood, F, u - w / 2, u + w / 2, z0, z1, 0.08)
    if (detail) block(stone, F, u - w / 2 - 0.1, u + w / 2 + 0.1, z0 - 0.16, z0 - 0.02, 0, 0.22)
  }

  /** A merlon on a wall frame, its face at depth d1, with a low pyramid on top (or flat). */
  const merlon = (p: Part, F: Face, u: number, w: number, z0: number, z1: number, d0: number, d1: number, cap: number) => {
    const r = (z: number): V3[] => [F(u - w / 2, z, d1), F(u + w / 2, z, d1), F(u + w / 2, z, d0), F(u - w / 2, z, d0)]
    const lo = r(z0), hi = r(z1); p.loft([lo, hi])
    if (cap > 0) { const t = F(u, z1 + cap, (d0 + d1) / 2); for (let i = 0; i < 4; i++) p.tri(hi[i], hi[(i + 1) % 4], t) } else p.cap(hi, true)
  }
  /** A row of merlons along a to b (outside on the right); the last one is left to the next side. */
  const merlons = (p: Part, a: P2, b: P2, zn: number, tip: number, o: { pitch?: number; low?: number; cap?: number; d?: number; last?: boolean; zb?: number; w?: number } = {}) => {
    const F = on(a, b), L = len(a, b), n = Math.max(2, Math.round(L / (detail ? (o.pitch ?? 1.22) : (o.low ?? 2.7)))), w = o.w && detail ? o.w : detail ? 0.64 : 1.05, cap = detail ? (o.cap ?? 0.36) : 0, D = o.d ?? 0
    for (let i = 0; i < n + (o.last ? 1 : 0); i++) { const t = i / n, dz = ((o.zb ?? zn) - zn) * t; merlon(p, F, w / 2 + (L - w) * t, w, zn + dz, tip - cap + dz, D - (detail ? 0.5 : 0.7), D, cap) }
  }
  /** A square crenellated tower: walls, sunk deck behind a parapet, merlons. */
  const tower = (plan: P2[], z0: number | number[], zn: number, tip: number, o: { mat?: Part; sink?: number } = {}) => {
    const p = o.mat ?? stone, n = plan.length, sk = o.sink ?? 0.9
    plan.forEach((a, i) => { const b = plan[(i + 1) % n]; wall(p, a, b, typeof z0 === 'number' ? z0 : z0[i], zn); merlons(p, a, b, zn, tip) })
    if (!detail) { p.cap(plan.map((q) => V(q, zn)), true); return }
    const I = inset(plan, 0.5)
    plan.forEach((a, i) => { const j = (i + 1) % n; p.quad(V(a, zn), V(plan[j], zn), V(I[j], zn), V(I[i], zn)); wall(p, I[j], I[i], zn - sk, zn) })
    p.cap(I.map((q) => V(q, zn - sk)), true)
  }
  /** A stone parapet: outer face at the line, `t` thick, its inner side down to zi. */
  const parapet = (p: Part, a: P2, b: P2, z0: number, zi: number, za: number, zb: number, t: number) => {
    const F = on(a, b), L = len(a, b)
    p.quad(F(0, z0, 0), F(L, z0, 0), F(L, zb, 0), F(0, za, 0)); p.quad(F(0, za, 0), F(L, zb, 0), F(L, zb, -t), F(0, za, -t)); p.quad(F(L, zi, -t), F(0, zi, -t), F(0, za, -t), F(L, zb, -t))
  }
  /** A bar of square section along a path in the air. */
  const rod = (p: Part, path: V3[], w: number) => {
    for (let i = 0; i + 1 < path.length; i++) {
      const a = path[i], b = path[i + 1], d = a.map((v, k) => b[k] - v), L = Math.hypot(...d), t = d.map((v) => v / L), h = Math.hypot(t[0], t[1])
      const x = h > 0.01 ? [-t[1] / h, t[0] / h, 0] : [1, 0, 0], y = [t[1] * x[2] - t[2] * x[1], t[2] * x[0] - t[0] * x[2], t[0] * x[1] - t[1] * x[0]]
      const q = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([m, n]) => c.map((v, k) => v + (m * x[k] + n * y[k]) * w * 0.5) as V3)
      p.loft([q(a), q(b)]); p.cap(q(a), false); p.cap(q(b), true)
    }
  }
  /** A slim column with base and capital. */
  const column = (q: P2, r: number, z0: number, z1: number, z2: number) => {
    const n = detail ? 6 : 4, k = (s: number, z: number) => gon(q[0], q[1], s, z, n)
    if (detail) { stone.loft([k(r * 1.55, z0), k(r, z0 + 0.34), k(r, z1), k(r * 1.7, z2)]); stone.cap(k(r * 1.7, z2), true) }
    else stone.loft([k(r * 1.15, z0), k(r * 1.3, z2)])
  }

  // ======================================================================
  // 1. Terraces, courts and garden: floors at their surveyed levels

  const SW: P2 = [-36, -68.7], SM: P2 = [-5.6, -73.5], SE: P2 = [-2.4, -74], SX: P2 = [9, -67], SY: P2 = [9.4, -61], W0: P2 = [-34, -58.8], W1: P2 = [-32.4, -51], W2: P2 = [-30.2, -40.8]
  floor(stone, [SW, SM, SE, SX, SY, [9.4, -60], [-1, -55], [-19, -52], [-19, -38], [-29.6, -36.5], W2, W1, W0], TERRACE)
  for (let i = 0; i < 6; i++) parapet(stone, mix(SW, SM, i / 6), mix(SW, SM, (i + 1) / 6), BASE, TERRACE, 18.95 + i / 30, 18.95 + (i + 1) / 30, 0.55) // in steps, so that both files find the same lowest ground
  parapet(stone, SM, SE, BASE, TERRACE, 19.15, 19.15, 0.55)
  parapet(stone, SE, SX, BASE, TERRACE, 19.15, 18.6, 0.55); parapet(stone, SX, SY, BASE, TERRACE, 18.6, 18.6, 0.55)
  parapet(stone, W0, SW, BASE, TERRACE, 19, 18.95, 0.55); parapet(stone, W1, W0, BASE, TERRACE, 19, 19, 0.55); parapet(stone, W2, W1, BASE, TERRACE, 19, 19, 0.55); parapet(stone, [-29.9, -37.4], W2, BASE, TERRACE, 19, 19, 0.55)
  { // the row of stone brackets under the parapet, and the little garden door
    const F = on(SW, SM), L = len(SW, SM)
    if (detail) for (let i = 0; i < 15; i++) block(stone, F, 1.4 + i * 2.05, 1.75 + i * 2.05, 17.35, 17.7, 0, 0.5)
    win(F, L - 2.6, 1.1, 14.3, 16.4, { pane: wood, sill: false })
  }
  // the outer ward along the west side: a lower terrace behind its own wall
  const O: [P2, number][] = [[[-42.9, 61.8], 17.53], [[-47.1, 57.8], 17.22], [[-45.2, 31], 16.6], [[-40, -4.4], 15.9], [[-35.7, -41.1], 15.78]]
  const wardZ = (_x: number, y: number) => 15.2 + (y + 41) * 0.0145
  for (let i = 0; i + 1 < O.length; i++) parapet(stone, O[i][0], O[i + 1][0], BASE, 14.8, O[i][1], O[i + 1][1], 0.6)
  floor(stone, [[-42.9, 61.8], [-47.1, 57.8], [-45.2, 31], [-40, -4.4], [-35.7, -41.1], [-31, -41], [-29, -38], [-29.5, -12], [-31, 4], [-34, 17], [-36.3, 29.4], [-39.3, 50.3], [-39.4, 56]], wardZ)
  parapet(stone, [-35.7, -41.1], W2, BASE, 14.5, 15.78, 15.78, 0.5) // where the ward ends against the terrace
  // the lower north wall beside Costa de la Seu, and its ledge
  const L0: P2 = [-6.5, 57.7], L1: P2 = [-42.9, 61.8]
  parapet(stone, L0, L1, BASE, 16, 18.05, 16.7, 0.7); merlons(stone, L0, L1, 18.05, 19.15, { zb: 16.7, pitch: 1.45, low: 5.2, last: true })
  floor(stone, [L1, [-39.4, 56], [-38.4, 57.4], [-6.7, 55.8], L0], (x, y) => (x < -39 ? wardZ(x, y) : 16.6 + (x + 39.4) * 0.024))
  parapet(stone, [21.6, 55.4], L0, BASE, 16, 18.05, 18.05, 0.7); floor(stone, [L0, [-6.7, 55.8], [21.9, 54.1], [21.6, 55.4]], 17.4); wall(stone, [22.1, 53.9], [21.6, 55.4], BASE, 18.05)

  // ---- the wall of the garden (Hort de la Reina); the ground inside is the map's own
  const N0: P2 = [22.2, 54.2], N1: P2 = [-39.6, 57.6]
  parapet(stone, N0, N1, BASE, BASE, 22, 22, 0.8); merlons(stone, N0, N1, 22, 23.35, { pitch: 1.5, low: 5.2 })
  const GW: P2[] = [[-40.3, 52.2], [-39.9, 39.7], [-38.2, 29], [-33.8, 18]]
  for (let i = 0; i < 3; i++) { parapet(stone, GW[i], GW[i + 1], BASE, BASE, 21.2, 21.2, 0.8); merlons(stone, GW[i], GW[i + 1], 21.2, 22.5, { pitch: 1.5, low: 5.2, last: i === 2 }) }
  tower([[-42, 44.5], [-41.2, 39.5], [-39.2, 39.8], [-40, 44.8]], BASE, 21.2, 22.5) // the turret on the west garden wall
  { // the garden door to Costa de la Seu under its box of brackets
    const F = on(N0, N1), u = 11.4
    if (detail) { for (let i = 0; i < 5; i++) block(stone, F, u - 1.55 + i * 0.7, u - 1.25 + i * 0.7, 20.3, 20.9, 0, 0.6, 'b'); }
    block(stone, F, u - 1.75, u + 1.75, 20.9, 22, 0, 0.75, 'b')
  }

  // ---- Torre dels Caps at the garden's north-west corner
  const CP: P2[] = [[-42.6, 53.2], [-40, 51.1], [-36.7, 54.9], [-39.3, 57]], CROWN = inset(CP, -0.55)
  walls(stone, [...CP, CP[0]], BASE, 27.3)
  const crownOf = (body: P2[], out: P2[], z0: number, z1: number, zn: number, tip: number, nc: number, mer: number, low: number) => {
    stone.loft([body.map((q) => V(q, z0)), out.map((q) => V(q, detail ? z1 : z0 + 0.5))]) // the arches between brackets are drawn as their slope
    stone.loft([out.map((q) => V(q, detail ? z1 : z0 + 0.5)), out.map((q) => V(q, zn))])
    out.forEach((a, i) => {
      const b = out[(i + 1) % out.length], F = on(a, b), L = len(a, b), n = detail ? mer : low
      if (detail) for (let k = 0; k < nc; k++) { const u = (L * (k + 0.5)) / nc; for (const [h, d] of [[0, 0.28], [0.5, 0.05]] as UZ[]) block(stone, F, u - 0.13, u + 0.13, z0 + (z1 - z0) * h, z0 + (z1 - z0) * (h + 0.5), -0.6, 0.02 - d, 'bt') }
      for (let k = 0; k < n; k++) if (detail || nc > 2 || i % 2) merlon(stone, F, L * ((k + 0.5) / n), (L / n) * 0.62, zn, tip, -0.4, 0, 0)
    })
    stone.cap(out.map((q) => V(q, zn)), true)
  }
  crownOf(CP, CROWN, 26.2, 27.5, 28.3, 29.2, 5, 4, 2)
  const oct = (r: number): P2[] => gon(-40.4, 56.1, r, 0).map((v) => [v[0], v[1]])
  walls(stone, [...oct(1.45), oct(1.45)[0]], BASE, 30.2); crownOf(oct(1.45), oct(1.85), 30.1, 31.2, 32.4, 33.2, 2, 1, 1)
  twin(on(CP[0], CP[1]), len(CP[0], CP[1]) / 2, 0.75, 24, 25.8, { frame: stone })
  twin(on(CP[2], CP[3]), len(CP[2], CP[3]) * 0.3, 0.75, 24, 25.8)

  // ======================================================================
  // 2. The royal block to the sea: two storeys of arches between two towers

  const s0: P2 = [-21.3, -59.35], s1: P2 = [-0.6, -62.7], S = on(s0, s1), SL = len(s0, s1), D = 2.3, LF = 24.5
  // lower storey: four wide round arches
  const low4: [number, number, UZ[]][] = [[0, 5.1], [5.1, 10.35], [10.35, 15.6], [15.6, SL]].map(([a, b]) => [a, b, opening((a + b) / 2, (b - a) / 2 - 0.42, TERRACE, 23.4 - ((b - a) / 2 - 0.42), (b - a) / 2 - 0.42, detail ? 6 : 3)])
  arcade(warm, S, low4, TERRACE, 23.95, 0.7)
  if (detail) for (const [, , o] of low4) bar(stone, S, o, 0.42, 0, 0.09)
  const SB = on([-21, -57], [-0.3, -60.4]) // the wall behind the loggia, and the storey above it
  rect(warm, SB, -0.3, 21.2, TERRACE, 24.3, 0)
  course(stone, S, 0, SL, [[0, 23.95], [0.14, 24.1], [0.14, 24.4], [0, LF]])
  floor(stone, [s0, s1, [-0.3, -60.4], [-21, -57]], LF); stone.quad(S(SL, 23.95, -0.7), S(0, 23.95, -0.7), S(0, 23.95, -D), S(SL, 23.95, -D))
  if (detail) for (const u of [2.2, 7.6, 13.2, 18.4]) win(SB, u, 1.1, TERRACE, 20.6, { pane: wood, sill: false })
  // the loggia: eight pointed arches on slender columns over a pierced balustrade
  const bay = (k: number) => 1.15 + 2.6 * k
  const loggia = (F: Face, n: number, off: number, L: number, bal: boolean, z1: number, t: number) => {
    const bays: [number, number, UZ[]][] = Array.from({ length: n }, (_, k) => { const c = off + 2.6 * (k + 0.5); return [k ? c - 1.3 : 0, k === n - 1 ? L : c + 1.3, arch(c, 1.13, 28.8, 1.18, detail ? 4 : 2)] })
    for (const [a, b, o] of bays) {
      const q: UZ[] = [[o[0][0], 28.8], ...o, [o[o.length - 1][0], 28.8]]
      cut(stone, F, a, b, 28.8, z1, q, 0); sides(stone, F, o, 0, -t, false); if (detail) back(stone, F, a, b, 28.8, z1, q, -t)
      // the flat undersides that rest on the capitals
      stone.quad(F(a, 28.8, -t), F(o[0][0], 28.8, -t), F(o[0][0], 28.8, 0), F(a, 28.8, 0)); stone.quad(F(o[o.length - 1][0], 28.8, -t), F(b, 28.8, -t), F(b, 28.8, 0), F(o[o.length - 1][0], 28.8, 0))
      if (detail) bar(stone, F, o, 0.2, 0, 0.08)
    }
    const foot = bal ? 25.25 : 25.2
    for (let k = 0; k <= n; k++) { const u = k === 0 ? off - 0.02 : k === n ? off + 2.6 * n + 0.02 : off + 2.6 * k, c = F(u, 0, -t / 2); column([c[0], c[1]], 0.17, foot, 28.3, 28.8) }
    if (!bal) return
    block(stone, F, 0, L, LF, 25.25, -0.38, 0, 'lru')
    if (!detail) return
    block(stone, F, 0, L, 25.13, 25.31, -0.44, 0.07, 'lr')
    for (let k = 0; k < n; k++) for (let i = -1; i <= 1; i++) { // whirling roundels, three to a bay
      const c: UZ = [off + 2.6 * (k + 0.5) + i * 0.72, 24.82], ngon = (r: number, m: number): UZ[] => Array.from({ length: m }, (_, j) => [c[0] + r * Math.cos((j * 2 * Math.PI) / m), c[1] + r * Math.sin((j * 2 * Math.PI) / m)])
      bar(stone, F, ngon(0.25, 6), 0.07, 0, 0.09, true); const d = ngon(0.215, 6); flat(wood, d.map(([u, z]) => F(u, z, 0.03)))
      for (let j = 0; j < 3; j++) { const t = (j * 2 * Math.PI) / 3 + 0.4; bar(stone, F, [c, [c[0] + 0.21 * Math.cos(t), c[1] + 0.21 * Math.sin(t)]], 0.06, 0.03, 0.09) }
    }
  }
  loggia(S, 8, bay(0) - 1.3, SL, true, 31.05, 0.45)
  rect(warm, SB, 0, 20.98, LF, 31.3, 0); rect(stone, SB, 0, 20.98, 31.3, 35.3, 0)
  for (const u of [4.1, 12.6, 16.7]) win(SB, u, 1.7, LF, 27.15, { rise: 0.45, mull: true, sill: false, fw: 0.34 })
  roof([[S(0, 30.85, 0.75), S(SL, 30.85, 0.75), S(SL, 31.6, -D - 0.1), S(0, 31.6, -D - 0.1)]]); tiles(S(0, 30.85, 0.75), S(SL, 30.85, 0.75), 0.24, 0.7); rafters(S, 0.3, SL - 0.3, 30.62, 0.66, 0.9)
  for (const u of [4.2, 8.7, 12.95, 17.1]) twin(SB, u, 1.0, 32.45, 34.8, { rise: 0.48 })
  if (detail) { course(stone, SB, 0, 20.98, [[0, 35], [0.16, 35.1], [0.16, 35.3], [0, 35.3]]); for (let i = 0; i < 26; i++) block(stone, SB, 0.35 + i * 0.8, 0.6 + i * 0.8, 34.93, 35.22, 0, 0.42) }
  // west front of the block: the same loggia, four bays, under a top floor open between posts
  const w0: P2 = [-23.75, -42.3], w1: P2 = [-25.55, -53.7], W = on(w0, w1), WL = len(w0, w1), WD = 3.4
  arcade(stone, W, row(0, WL, 2, 2.25, TERRACE, 21.4, 2.25, detail ? 6 : 3), TERRACE, 24.3, 0.7)
  rect(warm, W, 0, WL, TERRACE, 24.6, -WD); rect(warm, W, 0, WL, 24.6, 31.3, -WD)
  block(stone, W, 0, WL, 24.3, 25.2, -WD, 0.12, 'lrb')
  loggia(W, 4, (WL - 10.4) / 2, WL, false, 31.9, 0.45)
  for (const u of [2.2, 7.3]) win(on(...([W(0, 0, -WD), W(WL, 0, -WD)].map((v) => [v[0], v[1]]) as [P2, P2])), u, 1.4, 25.2, 27.3, { rise: 0.4, sill: false })
  course(stone, W, 0, WL, [[0, 31.8], [0.14, 31.9], [0.14, 32.05], [0, 32.12]]); rect(stone, W, 0, WL, 31.9, 32.6, 0)
  const top3: [number, number, UZ[]][] = [0, 1, 2].map((i) => { const a = 0.35 + i * 3.6; return [i ? a : 0, i === 2 ? WL : a + 3.6, [[a + 0.2, 32.6], [a + 0.2, 34.35], [a + 3.25, 34.35], [a + 3.25, 32.6]]] })
  for (const [a, b, o] of top3) { cut(stone, W, a, b, 32.6, 35, o, 0); sides(stone, W, o, 0, -0.45, true) }
  rect(warm, W, 0, WL, 32.4, 35, -1.3); stone.quad(W(0, 32.6, -0.45), W(WL, 32.6, -0.45), W(WL, 32.6, -1.3), W(0, 32.6, -1.3)); wood.quad(W(WL, 34.5, -0.3), W(0, 34.5, -0.3), W(0, 34.5, -1.3), W(WL, 34.5, -1.3))
  floor(stone, [w0, w1, [-20, -54.5], [-19, -42.5]], 31.3, false) // ceiling of the loggia

  // the block's other walls and its hipped roof
  walls(warm, [[4.3, -58.9], [6.4, -47]], 29, 35.2); walls(warm, [[2, -46.2], [-12, -43.6], [-19.2, -42.6]], 24, 35.2)
  { // hips meet at the two ends of the ridge
    const a: V3 = [-26.4, -56.9, 35.2], b: V3 = [4, -61.9, 35.2], c: V3 = [7.2, -46.4, 35.2], d: V3 = [-24.6, -41.6, 35.2], p: V3 = [-16.6, -49.8, 38.4], q: V3 = [-2.4, -52.4, 38.4]
    roof([[a, b, q, p], [b, c, q], [c, d, p, q], [d, a, p]]); tiles(a, b); tiles(d, a)
    rafters(W, 0.4, WL - 0.4, 34.98, 0.45, 1)
  }

  // ---- towers of the block
  tower([[-26.3, -58.5], [-21.3, -59.4], [-20.7, -54.5], [-25.5, -53.6]], [BASE, TERRACE, TERRACE, TERRACE], 37, 38.2)
  tower([[-0.6, -62.7], [3.7, -63.3], [4.3, -59.5], [0, -58.7]], [TERRACE, TERRACE, 28, TERRACE], 37, 38.2)
  tower([[-23.8, -42.4], [-19.2, -43], [-18.2, -38.2], [-23.1, -37.6]], [TERRACE, 24, TERRACE, TERRACE], 36.4, 37.5)
  tower([[2, -46.3], [6.6, -47], [7.2, -42.3], [2.3, -42]], [28, KING, KING, 26], 36.8, 37.8)
  if (detail) for (const [F, u, z] of [[on([-26.3, -58.5], [-21.3, -59.4]), 3.05, 34.2], [on([-0.6, -62.7], [3.7, -63.3]), 2.3, 33], [on([-0.6, -62.7], [3.7, -63.3]), 3.4, 26.6]] as [Face, number, number][]) bar(wood, F, [[u, z], [u, z + 0.8]], 0.12, 0, 0.06) // loopholes

  // ---- Torre de l'Homenatge and the angel
  const H: P2[] = [[-12.3, -42.8], [-4.6, -44], [-3.2, -35.7], [-11, -34.5]]
  walls(stone, [...H, H[0]], 24, 46.1)
  if (detail) { const I = inset(H, 0.4); H.forEach((a, i) => { const j = (i + 1) % 4; stone.quad(V(a, 46.1), V(H[j], 46.1), V(I[j], 46.1), V(I[i], 46.1)); wall(stone, I[j], I[i], 45.6, 46.1) }); stone.cap(I.map((q) => V(q, 45.6)), true) } else stone.cap(H.map((q) => V(q, 46.1)), true)
  win(on(H[3], H[0]), 4.2, 0.6, 41.8, 43.3, { pane: wood }); win(on(H[0], H[1]), 1.05, 0.6, 41.8, 43.3, { pane: wood }); win(on(H[0], H[1]), 6.7, 0.6, 41.8, 43.3, { pane: wood }); win(on(H[1], H[2]), 4.2, 0.6, 41.8, 43.3, { pane: wood })
  const AT: P2[] = [[-9.9, -44.65], [-7, -45.1], [-6.7, -42.2], [-9.6, -41.75]], AC: P2 = [-8.3, -43.42]
  walls(stone, [...AT, AT[0]], 24, 48.1)
  const lift = (q: P2[], z: number) => q.map((v) => V(v, z))
  const cap = (z0: number, z1: number, i: number, o: number, body: number) => { const B = inset(AT, body), C = inset(AT, body - o); stone.loft([lift(B, z0), lift(C, z0 + i), lift(C, z1)]); stone.cap(lift(C, z1), true) }
  cap(48.1, 48.45, 0.12, 0.14, 0); if (detail) { const C = inset(AT, -0.1); stone.loft([lift(AT, 45.55), lift(C, 45.65), lift(C, 45.8), lift(AT, 45.9)]) }
  { const B = inset(AT, 0.86); stone.loft([lift(B, 48.4), lift(B, 49.7)]); cap(49.7, 49.95, 0.1, 0.12, 0.86); const C = lift(inset(AT, 0.78), 49.95); for (let i = 0; i < 4; i++) stone.tri(C[i], C[(i + 1) % 4], [...AC, 50.6]) }
  const an: P2 = [-0.16, -0.99]
  figure(copper, [AC[0], AC[1], 50.42], an, 2.0, detail ? 10 : 5, detail ? ROBE : ROBE_LOW)
  { // wings and the raised arm
    const A = (u: number, z: number, d: number): V3 => [AC[0] - an[1] * u + an[0] * d, AC[1] + an[0] * u + an[1] * d, 50.42 + z]
    for (const s of [-1, 1]) {
      const o: UZ[] = [[0.08 * s, 1.0], [0.55 * s, 0.75], [0.62 * s, 1.5], [0.42 * s, 1.95], [0.1 * s, 1.55]], f = o.map(([u, z]) => A(u, z, -0.2)), g = o.map(([u, z]) => A(u, z, -0.32))
      const [ff, gg] = s > 0 ? [f, g] : [[...f].reverse(), [...g].reverse()]
      flat(copper, ff); flat(copper, [...gg].reverse()); ff.forEach((_, i) => { const j = (i + 1) % 5; copper.quad(ff[j], ff[i], gg[i], gg[j]) })
    }
    if (detail) rod(copper, [A(0.22, 1.5, 0.05), A(0.62, 1.62, 0.3), A(0.72, 2.0, 0.35)], 0.11)
  }
  if (detail) { rod(stone, [[-10.6, -36.2, 45.5], [-10.6, -36.2, 53]], 0.11); rod(stone, [[-4.4, -37.2, 45.5], [-4.4, -37.2, 54.5]], 0.11) }

  // ======================================================================
  // 3. The long west front over the outer ward, with its three towers

  const eaveW = 34, RW = 35.4
  const WW: P2[] = [[-30.4, -37.4], [-30.4, -14], [-32.9, 5]], WR: P2[] = [[-25.7, -37.7], [-25.7, -14], [-28.2, 5.4]], WE: P2[] = [[-20.5, -38], [-20.4, -14], [-24.4, 5.8]]
  walls(stone, [WW[2], WW[1], WW[0]], BASE, eaveW - 0.12); walls(warm, [WE[0], WE[1], WE[2]], 24, eaveW - 0.12)
  for (const i of [0, 2]) { const [a, b, r] = i ? [WE[2], WW[2], WR[2]] : [WW[0], WE[0], WR[0]]; const p = i ? warm : stone; wall(p, a, b, 18, eaveW - 0.12); p.tri(V(a, eaveW - 0.12), V(b, eaveW - 0.12), V(r, RW - 0.12)) }
  { const e = (q: P2, d: number, y: number) => V([q[0] + d, q[1] + y], eaveW - 0.05), R = WR.map((q, i) => V([q[0], q[1] + [-0.25, 0, 0.25][i]], RW))
    const a = WW.map((q, i) => e(q, -0.4, [-0.25, 0, 0.25][i])), b = WE.map((q, i) => e(q, 0.4, [-0.25, 0, 0.25][i]))
    roof([[a[0], R[0], R[1], a[1]].reverse(), [a[1], R[1], R[2], a[2]].reverse(), [R[0], b[0], b[1], R[1]], [R[1], b[1], b[2], R[2]]]) }
  tower([[-33, -37.3], [-29.4, -37.4], [-29.5, -31], [-33, -31]], [BASE, 32, BASE, BASE], 34.9, 36)
  tower([[-33.2, -16], [-29.8, -16], [-30, -12], [-33.4, -12]], [BASE, 32, BASE, BASE], 34.9, 36, { sink: 0.2 })
  tower([[-36, 3.4], [-32.5, 3.6], [-32.7, 9.2], [-36.6, 9]], [BASE, 30, BASE, BASE], 34.9, 36, { sink: 0.2 })
  const A1 = on(WW[1], WW[0]), A2 = on(WW[2], WW[1])
  for (const u of [5, 7.2, 9.4]) win(A1, u, 0.62, 29.8, 31.6)
  for (const u of [5.4, 8.6, 11.6]) win(A2, u, 0.62, 29.8, 31.6)
  for (const u of [5, 12.2]) twin(A1, u, 0.85, 24.5, 27)
  for (const u of [6.4, 13.8]) twin(A2, u, 0.85, 24.5, 27)
  win(on([-33, -31], [-33, -37.3]), 3.2, 0.62, 30, 30.9); win(on([-33, -31], [-33, -37.3]), 3.2, 0.8, 24.7, 26.3)
  win(on([-33.4, -12], [-33.2, -16]), 2.3, 0.8, 24.7, 26.3); win(on([-36.6, 9], [-36, 3.4]), 2.9, 0.8, 24.7, 26.3)

  // ---- the north-west corner house and its wooden porch
  const B: P2[] = [[-35.4, 5], [-20, 5.8], [-20, 16.2], [-35.8, 16.7]]
  walls(warm, [B[1], B[2], B[3], B[0]], 24, 31.4)
  { const o = inset(B, -0.8), z = 31.25, e = o.map((q) => V(q, z)), p: V3 = [-30.4, 10.9, 34], q: V3 = [-25.4, 10.9, 34]
    roof([[e[0], e[1], q, p], [e[1], e[2], q], [e[2], e[3], p, q], [e[3], e[0], p]]) }
  const P: P2[] = [[-17, 14.4], [-17, 18.1], [-33, 18.6], [-38.2, 18.2], [-36.5, 9]]
  walls(stone, P, BASE, 24.7); wall(stone, [-17, 13], [-17, 14.4], BASE, 24.7); floor(stone, [...P, [-35, 8], [-34, 5.5], [-16.9, 5.5]], 24.7)
  { const z = 27.95, zi = 29.2, e = [[-16.6, 18.7], [-33, 19.2], [-38.8, 18.8], [-37, 9.1]] as P2[], i = [[-16.6, 15.6], [-33, 16.1], [-35.2, 16.2], [-35, 9.15]] as P2[]
    roof([[V(e[0], z), V(e[1], z), V(i[1], zi), V(i[0], zi)], [V(e[1], z), V(e[2], z), V(i[2], zi), V(i[1], zi)], [V(e[2], z), V(e[3], z), V(i[3], zi), V(i[2], zi)]])
    const line: [P2, P2, number][] = [[[-17.3, 17.9], [-33, 18.35], 5], [[-33, 18.35], [-37.9, 18], 2], [[-37.9, 18], [-36.52, 9.1], 3]]
    for (const [a, b, n] of line) { const F = on(a, b), L = len(a, b); for (let k = 0; k < n; k++) column(mix(a, b, (k + 0.02) / n), 0.17, 24.7, 27.3, 27.75); block(stone, F, 0, L, 24.7, 25.6, -0.15, 0.1, 'lru') } }
  wall(warm, [-17, 14.4], [-17, 5.9], 24.7, 31.05, 33.3); wall(warm, [-17, 5.9], [-24.4, 5.9], 24, 33.3) // a slot open to the porch, between house and range 

  // ======================================================================
  // 4. The ranges round the two courts. Roofs drain into King's court from a 28.3 m eave.

  const EV = 28.3, K = 0.38, X0 = 7.4, X1 = 23.8, Y0 = -42, Y1 = -9.3
  const north = (y: number) => EV + K * (y - Y1), east = (x: number) => EV + K * (x - X1), south = (y: number) => EV + K * (Y0 - y)
  const nz = (x: number, y: number): V3 => [x, y, north(y)], ez = (x: number, y: number): V3 => [x, y, east(x)], sz = (x: number, y: number): V3 => [x, y, south(y)]
  const WX = (y: number) => X0 - (2 * (Y1 - y)) / 32.3, wz = (x: number, y: number): V3 => [x, y, EV + K * (WX(y) - x)] // west eave, slightly askew
  const RID = 5, NZ = north(RID)
  const YS = -54, SZ = south(YS)
  // north range: one long ridge from the west front to the gate house; its south slope also covers Queen's court side
  const mw = 4.4, cw: P2 = [WX(Y1) - mw, Y1 + mw] // valley between north range and chapel side
  roof([
    [nz(X0, Y1), nz(X1, Y1), nz(30, Y1 + 6.2), nz(30, RID), nz(-7, RID), nz(-7, Y1 + mw), nz(...cw)],
    [nz(-7, -8.2), nz(-7, Y1 + mw), nz(-7, RID), nz(-24.4, RID), nz(-22.4, -8.2)].reverse(),
    [nz(-24.4, RID), nz(30, RID), [30, 14.4, 31.2], [-17.08, 14.4, 31.2], [-17.08, 5.8, NZ - 0.21], [-24.4, 5.8, NZ - 0.21]],
    [ez(X1, Y1), ez(X1, Y0), ez(30, Y0 - 6.2), ez(30, Y1 + 6.2)],
    [sz(8.9, Y0), sz(8.9, YS), sz(36.2, YS), sz(36.2, Y0 - 6.2), sz(30, Y0 - 6.2), sz(X1, Y0)],
    [sz(36.2, YS), sz(8.9, YS), [8.9, -61.46, 31], [36.2, -62.37, 31]],
    [wz(X0, Y1), wz(...cw), wz(WX(-41.4) - mw, -41.4), wz(WX(-41.4), -41.4)],
  ])
  // north front to the garden
  wall(warm, [18, 12.6], [-17, 14], BASE, 31.55, 31.18)

  // King's court: arcades below, windows above, wide wooden eaves
  floor(stone, [[2.5, -46.1], [28.6, -46.1], [28.6, -4.6], [4, -4.6]], KING)
  const topE = east(25.3) - 0.14, topN = north(-7.8) - 0.14, topS = south(-43.6) - 0.14
  // each side: solid ends, arcade 17.5 - 22.4 two metres deep, plain wall above. `inside` is left of u, so frames face the court
  const flip = (a: P2, b: P2) => on(b, a)
  const side = (a: P2, b: P2, u0: number, u1: number, n: number, hw: number, top: number) => {
    const F = flip(a, b), L = len(a, b)
    if (u0 > 0) rect(stone, F, 0, u0, KING, 22.4, 0); if (u1 < L) rect(stone, F, u1, L, KING, 22.4, 0)
    if (!detail) { rect(stone, F, u0, u1, KING, 22.4, 0); for (const [, , o] of row(u0, u1, n, hw, KING, 19.9, hw, 2)) pane(warm, F, o, 0.07) }
    else for (const [x, y, o] of row(u0, u1, n, hw, KING, 19.9, hw, 4)) { cut(stone, F, x, y, KING, 22.4, o, 0); sides(stone, F, o, 0, -2.4, false); if (detail) bar(stone, F, o, 0.24, 0, 0.09) }
    if (detail) rect(warm, F, u0, u1, KING, 22.4, -2.4)
    rect(stone, F, 0, L, 22.4, top, 0)
    return [F, L] as [Face, number]
  }
  const [FE, LE] = side([25.3, -43.6], [25.3, -7.8], 3.5, 32.5, 8, 1.42, topE) // u runs from the north end
  const [FN] = side([25.3, -7.8], [5.2, -7.8], 1.2, 18.4, 5, 1.4, topN)
  const [FS] = side([7.2, -43.6], [25.3, -43.6], 4, 14.2, 3, 1.4, topS)
  const [FW] = side([5.2, -7.8], [3.2, -42], 1.4, 8.6, 2, 1.4, EV + K * 2.2 - 0.14) // u runs from the south end
  if (detail) course(stone, FE, 0, LE, [[0, 23.0], [0.1, 23.08], [0.1, 23.2], [0, 23.28]])
  for (let i = 0; i < 7; i++) win(FE, 8.5 + i * 1.95, 1.4, 23.35, 26.2, { rise: 0.85, sill: false })
  twin(FE, 26, 0.85, 24, 26.1); twin(FE, 30.4, 0.85, 24, 26.1)
  for (const u of detail ? [3, 8.4, 11.8, 16.6] : [5.7, 14]) twin(FN, u, 0.8, 24, 26); if (detail) { twin(FS, 7, 0.8, 24, 26); twin(FS, 12, 0.8, 24, 26) }
  // west side: stair portal, balcony, tall chapel windows, the chapel's red marble portal
  bar(stone, FW, opening(12, 1.5, KING, 20.4, 1.5, detail ? 6 : 3), 0.7, 0, 0.16); pane(wood, FW, opening(12, 1.5, KING, 20.4, 1.5, detail ? 6 : 3), 0.07)
  twin(FW, 4, 0.7, 23.4, 25.3); twin(FW, 8, 0.7, 23.4, 25.3)
  if (detail) { block(stone, FW, 1.6, 9.2, 22.95, 23.12, 0, 1.1); for (const z of [23.5, 24.05]) bar(wood, FW, [[1.7, z], [9.1, z]], 0.06, 1, 1.06); for (let i = 0; i <= 14; i++) bar(wood, FW, [[1.7 + i * 0.528, 23.12], [1.7 + i * 0.528, 24.05]], 0.05, 1, 1.05) }
  for (const u of [15.6, 23.6, 26.6, 29.6]) win(FW, u, 1.1, 22.8, 27.4, { rise: 0.9 })
  win(FW, 20.4, 1.7, KING, 20.6, { pane: wood, frame: tile, fw: 0.5, sill: false })
  { // the octagonal pool with its lion
    const c: P2 = [12.4, -26], oc = (r: number, z: number) => gon(c[0], c[1], r, z)
    if (detail) stone.loft([oc(3, KING), oc(3, KING + 0.55), oc(2.5, KING + 0.55), oc(2.5, KING + 0.3)]); else stone.loft([oc(3, KING), oc(2.5, KING + 0.4)]); copper.cap(oc(2.5, KING + 0.32), true)
    if (detail) { const F = face([0, -1], 0, c[0], c[1] - 2.9)
      block(stone, F, -0.45, 0.45, KING, KING + 1, -0.9, 0.5, 'u'); block(stone, F, -0.24, 0.24, KING + 1, KING + 1.55, -0.8, 0.2, 'u'); block(stone, F, -0.2, 0.2, KING + 1.4, KING + 2, -0.1, 0.35, '') }
  }

  // Queen's court: white rendered walls over round arches, the chapel's buttressed flank on the east
  floor(stone, [[-23.2, -32.2], [-6, -32.2], [-6, -3.8], [-23.2, -3.8]], QUEEN)
  const qside = (a: P2, b: P2, n: number, top: number) => {
    const F = on(b, a), L = len(a, b)
    if (!detail) { rect(warm, F, 0, L, QUEEN, top, 0); for (const [, , o] of row(0, L, n, L / n / 2 - 0.35, QUEEN, 20, 1.5, 2)) pane(stone, F, o, 0.07); return F }
    for (const [x, y, o] of row(0, L, n, L / n / 2 - 0.35, QUEEN, 20, Math.min(1.6, L / n / 2 - 0.35), 4)) { cut(warm, F, x, y, QUEEN, 22.6, o, 0); sides(warm, F, o, 0, -2, false); if (detail) bar(stone, F, o, 0.26, 0, 0.09) }
    rect(warm, F, 0, L, QUEEN, 22.6, -2); rect(warm, F, 0, L, 22.6, top, 0); return F
  }
  const QW = qside([-17.4, -7.6], [-16.8, -26], 4, 28), QN = qside([-7, -7.6], [-17.4, -7.6], 3, north(-7.6) - 0.14), QS = qside([-16.8, -26], [-8.1, -27], 2, 24.1)
  for (const u of detail ? [3.2, 7.7, 12.3, 16] : [5, 14]) twin(QW, u, 0.7, 24, 26)
  for (const u of [2, 5.6, 8.6]) { shut(QN, u, 1, 23.4, 25); shut(QN, u, 1, 26.2, 27.7) }
  roof([[[-16.4, -26.4, 27.8], [-17, -8, 27.8], [-21.9, -8, 29.55], [-20.8, -26.4, 29.2]] as V3[]])
  wall(warm, [-17.5, -8.03], [-21.9, -8.03], 27.2, 27.93, 29.5) // its north end, over the lower roof of the north range
  wall(warm, [-21.5, -7.62], [-17.3, -7.62], 24, north(-7.6) - 0.14)
  wall(warm, [-20.6, -26.1], [-16.8, -26.1], QUEEN, 29, 27.8)
  roof([[[-20.6, -29.6, 25.2], [-7.6, -29.6, 25.2], [-7.6, -26.5, 24], [-20.6, -25.2, 24]]])
  // chapel of Santa Anna
  const cz = 33.1, C0: P2 = [-7, -3.8], C1: P2 = [-8.4, -29.4]
  const QE = on(C0, C1); walls(stone, [C0, C1], QUEEN, 30.7)
  if (detail) for (let i = 0; i < 5; i++) block(stone, QE, 4.4 + i * 4.75, 5.4 + i * 4.75, QUEEN, 29.4, 0, 0.9)
  for (let i = 0; i < 4; i++) win(QE, 7.3 + i * 4.75, 1.3, 23, 28.4, { rise: 1.05 })
  { const e0: P2 = [WX(-5) - mw, -5], e1: P2 = [WX(-29.6) - mw, -29.6], zt = 31.6
    wall(stone, e1, e0, 29.6, zt - 0.12); wall(stone, C1, e1, 27, 30.7, zt - 0.12); stone.tri(V(C1, 30.7), V(e1, zt - 0.12), [-3.2, -29.5, cz - 0.12])
    wall(stone, e0, [-6.8, -4], 29.6, zt - 0.12, 30.7); stone.tri(V(e0, zt - 0.12), V([-6.8, -4], 30.7), [-2.3, -4.5, cz - 0.12])
    const r0: V3 = [-2.3, -3.7, cz], r1: V3 = [-3.3, -30, cz], s: V3 = [e0[0] + 0.5, -3.7, zt - 0.1], t: V3 = [e1[0] + 0.5, -30, zt - 0.1], u: V3 = [-7.4, -3.7, 30.6], v: V3 = [-8.9, -30, 30.6]
    roof([[t, s, r0, r1], [r1, r0, u, v]]) }
  // the bell tower on its court side: round openings with bells, a low tiled hat
  { const b: P2[] = [[1.3, -22.4], [4.4, -22.2], [4.0, -17.6], [0.9, -17.8]], zb = 37.4, zt = 40.6
    walls(stone, [...b, b[0]], 28.5, zb)
    b.forEach((a, i) => { const n = b[(i + 1) % 4], L = len(a, n), k = L > 4 ? 2 : 1; if (!detail) { wall(stone, a, n, zb, zt); for (let j = 0; j < k; j++) pane(wood, on(a, n), opening((L * (j + 0.5)) / k, 0.62, zb + 0.1, 39.4, 0.62, 2), 0.07); return }
      const bays = row(0, L, k, k > 1 ? 0.62 : 0.6, zb, 39.4, undefined, 4); arcade(stone, on(a, n), bays, zb, zt, 0.45, true); for (const [x, y, o] of bays) { back(stone, on(a, n), x, y, zb, zt, o, 0); sides(stone, on(a, n), o, -0.45, 0, false); cut(stone, on(a, n), x, y, zb, zt, o, -0.45) } })
    stone.cap(b.map((q) => V(q, zb)), true)
    if (detail) { const C = inset(b, -0.14); stone.loft([lift(b, zb - 0.2), lift(C, zb - 0.1), lift(C, zb - 0.03), lift(b, zb)]) }
    const e = inset(b, -0.5).map((q) => V(q, zt - 0.05)), m: V3 = [2.65, -20, 41.6]; roof([0, 1, 2, 3].map((i) => [e[i], e[(i + 1) % 4], m]))
    for (const y of detail ? [-21.05, -18.95] : []) { const g = (r: number, z: number) => gon(2.65, y, r, z, 6); copper.loft([g(0.42, 38), g(0.3, 38.25), g(0.22, 38.8), g(0.05, 38.95)]); copper.cap(g(0.42, 38), false); rod(wood, [[2.65, y, 38.9], [2.65, y, 40.5]], 0.09) }
    if (detail) { rod(wood, [[2.65, -20, 41.5], [2.65, -20, 42.9]], 0.08); rod(wood, [[2.65, -20.35, 42.45], [2.65, -19.65, 42.45]], 0.08) } }
  // the small roofs between the chapel, the angel tower and the west range, round a light well
  { const z = 31.75; wall(warm, [-3.1, -36.3], [-3.1, -29.2], 29.5, 31.6, 32.2)
    floor(stone, [[-21.6, -45], [-11, -45], [-11, -33], [-21.6, -33]], 24.4)
    roof([[[-21.2, -34, z], [-11.2, -35.4, z], [-3, -36.2, z], [-3, -29.2, z + 0.6], [-20.8, -26.6, z + 0.4]]]); wall(warm, [-20.6, -34], [-11.2, -35.2], 24.3, z - 0.1); wall(warm, [-8.6, -28.9], [-20.6, -27.1], 24.5, z + 0.3)
    wall(warm, [-20.7, -27], [-20.7, -34], 24, z + 0.3, z - 0.1)
    roof([[[-4.8, -45.4, 31.6], [2.8, -46.6, 29.8], [2.8, -42, 29.8], [1.8, -36, 29.7], [2, -29.6, 29.7], [-3.2, -29.6, 31.6]]]) }

  // ======================================================================
  // 5. The Tinell hall to the south: gothic windows, twin lights, a crown of brackets and merlons

  const h0: P2 = [3.7, -61.35], h1: P2 = [41, -62.6], HF = on(h0, h1), HL = len(h0, h1)
  rect(stone, HF, 0, HL, BASE, 30.9, 0)
  for (const u of [3.05, 9.1, 15.35, 21.8, 28.25, 34.6]) {
    win(HF, u + 0.3, 1.9, 19, 22.7, { rise: 1.45, mull: true, fw: 0.3 }); twin(HF, u + 0.3, 0.95, 24.6, 26.7)
    if (detail) twin(HF, u + 0.3, 0.45, 28.8, 29.8, { bare: true })
  }
  const h2: P2 = [41, -55.1]
  walls(stone, [h1, h2, [36.4, -55.1]], BASE, 33.2)
  const crown = (F: Face, L: number, zt: number, tip: number) => {
    course(stone, F, 0, L, detail ? [[0, 30.9], [0, 31.55], [0.5, 31.6], [0.5, zt], [-0.1, zt]] : [[0, 30.9], [0.5, 31.6], [0.5, zt], [-0.1, zt]], true)
    stone.quad(F(L, 30.8, -0.1), F(0, 30.8, -0.1), F(0, zt, -0.1), F(L, zt, -0.1))
    if (detail) { const n = Math.round(L / 0.95); for (let i = 0; i < n; i++) { const u = ((i + 0.5) * L) / n; block(stone, F, u - 0.17, u + 0.17, 30.95, 31.3, 0, 0.24, 'b'); block(stone, F, u - 0.17, u + 0.17, 31.3, 31.6, 0, 0.44, 'bt') } }
    const m = Math.round(L / (detail ? 1.9 : 3.7)); for (let i = 0; i < m; i++) merlon(stone, F, ((i + 0.5) * L) / m, (L / m) * 0.58, zt, tip, 0, 0.5, 0)
  }
  crown(HF, HL, 32.1, 32.75)
  wall(stone, [8.95, -43.5], [8.95, YS], 28, south(-43.5) - 0.12, SZ - 0.12); wall(stone, [8.95, YS], [8.95, -61.5], 28, SZ - 0.12, 30.88); floor(tile, [[3.6, -61.2], [9, -61.4], [9, -43.6], [6, -43.6]], 29.8); rect(stone, FS, 16.2, 18.1, 28.6, 29.8, 0); wall(stone, [9, -47], [9, -43.6], 28, 29.8)
  floor(stone, [[36.1, -62.45], h1, h2, [36.1, -55.1]], 33.2); wall(stone, [36.1, -62.45], h1, 30.9, 33.2)
  wall(stone, [36.1, -55.1], [36.1, -62.45], 30, 33.2); wall(stone, [36.4, -55.1], [35.85, -55.1], 30, 33.2); wall(stone, [35.85, -55.1], [36.45, -55.1], 33, 33.75)
  win(on(h1, h2), 2.6, 0.8, 28.4, 30, { rise: 0 })

  // ======================================================================
  // 6. The entrance front on Plaça de l'Almoina

  const EX = 36.4, WLOW = 26.4
  walls(warm, [[EX, -55.1], [EX, 1.4]], 25, 33.75)
  { const z = 33.75; floor(stone, [[EX, -55], [EX, 1.4], [EX - 0.5, 1.4], [EX - 0.5, -55]].reverse() as P2[], z, true); wall(stone, [EX - 0.5, 1.4], [EX - 0.5, -55.1], 31, z); wall(stone, [EX, 1.4], [EX - 0.5, 1.4], 31, z)
    roof([[[29.6, -48.6, 31.3], [EX - 0.3, -48.6, 33.4], [EX - 0.3, 1.6, 33.4], [29.6, 1.6, 31.3]] as V3[]]); wall(warm, [30, 1.4], [30, -48.4], 29.5, 31.3); wall(warm, [30, -48.4], [34, -48.4], 28, 31.3, 32.6) }
  const outer = (a: P2, b: P2) => { walls(stone, [a, b], BASE, WLOW); stone.quad(V(a, WLOW), V(b, WLOW), V([EX, b[1]], WLOW), V([EX, a[1]], WLOW)) }
  outer([38.9, -55.1], [38.9, -48.4]); outer([38.9, -39.3], [38.9, -24.8])
  const EF = on([EX, -55.1], [EX, 1.4])
  for (const y of [-51.8, -37.3, -31.4]) win(EF, y + 55.1, 1.5, 26.42, 28.4, { rise: 0.75, fw: 0.4 })
  if (detail) for (const y of [-36.5, -34, -30.5, -28]) block(stone, on([38.9, -39.3], [38.9, -24.8]), y + 39.3, y + 39.6, 24.6, 24.95, 0, 0.45)
  // the portal block
  const p0: P2 = [39.1, -48.4], p1: P2 = [39.1, -39.3], PF = on(p0, p1), PC = 9.1 - 3.6
  { const o = opening(PC, 2.0, 18.4, 22.3, 2.0, detail ? 8 : 3); cut(stone, PF, 0, 9.1, BASE, 33.6, o, 0); sides(stone, PF, o, 0, -1.5, true); sides(wood, PF, o, -1.5, -4.6, true); bar(stone, PF, o, 0.5, 0, 0.1)
    rect(wood, PF, PC - 2.2, PC + 2.2, 18.2, 24.6, -4.6) // the dark passage to the King's court
    const n = detail ? 11 : 4; for (let i = 0; i < n; i++) block(warm, PF, PC - 2.3, PC + 2.3, BASE, 18.38 - (2.2 * i) / n, 0, (3.3 * (i + 1)) / n, 'bu') // steps down to the drawn plaza
    win(PF, PC + 0.1, 1.7, 25.6, 29.1, { rise: 0.5, mull: true, sill: false })
    block(stone, PF, PC - 1.2, PC + 1.4, 25.25, 25.55, 0, 0.9)
    if (detail) { const r: UZ[] = [[PC - 1.1, 26.6], [PC + 1.3, 26.6]]; bar(wood, PF, r, 0.07, 0.78, 0.86); bar(wood, PF, [[PC - 1.1, 25.65], [PC + 1.3, 25.65]], 0.06, 0.78, 0.85); for (let i = 0; i <= 10; i++) bar(wood, PF, [[PC - 1.08 + i * 0.236, 25.55], [PC - 1.08 + i * 0.236, 26.6]], 0.045, 0.79, 0.84); for (const u of [PC - 1.1, PC + 1.3]) block(wood, PF, u - 0.03, u + 0.03, 26.56, 26.64, 0, 0.82) } }
  walls(stone, [p1, [EX - 0.3, -39.3]], BASE, 33.6); walls(stone, [[EX - 0.3, -48.4], p0], BASE, 33.6); walls(stone, [[34, -39.3], [34, -48.4], [EX - 0.3, -48.4]], 28, 33.6); wall(stone, [EX - 0.3, -39.3], [34, -39.3], 32, 33.6)
  floor(stone, [p0, p1, [34, -39.3], [34, -48.4]], 33.6)
  // the towers of the front and the wall between them, with the red gate
  tower([[36.2, -25.3], [40.4, -25.1], [40.2, -20.4], [36, -20.5]], [BASE, BASE, BASE, 31], 36.9, 38.1, { mat: stone })
  const g0: P2 = [37, -20.5], g1: P2 = [36.9, 9.8], GF = on(g0, g1)
  walls(stone, [g0, g1], BASE, 33.2); floor(stone, [g0, g1, [EX - 0.4, 9.8], [EX - 0.4, -20.5]], 33.2); wall(stone, [EX - 0.4, 9.8], [EX - 0.4, 1], 31, 33.2)
  { const o = opening(5.6, 1.45, 17, 19.9, 1.45, detail ? 8 : 3); pane(wood, GF, o, 0.08); bar(stone, GF, opening(5.6, 1.6, 17, 19.9, 1.6, detail ? 8 : 3), 0.36, 0, 0.3); if (detail) { bar(stone, GF, opening(5.6, 2.05, 17, 19.9, 2.05, 8), 0.56, 0, 0.14); bar(stone, GF, [[5.6, 17.1], [5.6, 21.2]], 0.05, 0.08, 0.13); } }
  for (const u of [16.4, 18.6, 22.6]) win(GF, u, 0.7, 25.2, 27.4)
  tower([[36, 9.7], [39.3, 9.7], [39.2, 14.2], [36, 14.2]], [BASE, BASE, BASE, 32], 34.8, 35.95)
  bar(stone, on([39.3, 9.7], [39.2, 14.2]), [[1.5, 23.4], [3.2, 23.4], [3.2, 27], [1.5, 27]], 0.24, 0, 0.1, true)
  // gate house behind it
  { const g: P2[] = [[17.5, 1], [EX, 1], [36, 18], [17.5, 18.2]]; walls(warm, [g[1], g[2], g[3], g[0], g[1]], BASE, 33.2)
    const e = inset(g, -0.4).map((q) => V(q, 33.15)), a: V3 = [24, 9.6, 35.3], b: V3 = [30, 9.6, 35.3]; roof([[e[0], e[1], b, a], [e[1], e[2], b], [e[2], e[3], a, b], [e[3], e[0], a]]) }

  // ---- Capitania General: the rendered wing to the north
  const c: P2[] = [[22, 17.8], [35.2, 17.8], [36.2, 50.8], [34.6, 52.6], [22.1, 54]]
  walls(warm, [c[1], c[2], c[3], c[4], c[0]], BASE, 33.2)
  { const I = inset(c, 0.4); c.forEach((a, i) => { const j = (i + 1) % 5; warm.quad(V(a, 33.2), V(c[j], 33.2), V(I[j], 33.2), V(I[i], 33.2)); wall(warm, I[j], I[i], 32.4, 33.2) }); tile.cap(I.map((q) => V(q, 32.4)), true) }
  const CE = on(c[1], c[2]), CL = len(c[1], c[2])
  course(stone, CE, 0, CL, [[0, 32.7], [0.3, 32.95], [0.3, 33.1], [0, 33.2]], true); course(stone, CE, 0, CL, [[0, 27.5], [0.14, 27.6], [0.14, 27.8], [0, 27.9]], true); course(stone, CE, 0, CL, [[0, 23.1], [0.14, 23.2], [0.14, 23.4], [0, 23.5]], true)
  for (let i = 0; i < 10; i++) { const u = 1.8 + i * 3.2; shut(CE, u, 1.05, 29.6, 31.4, i % 3 !== 1); shut(CE, u, 1.05, 24.7, 26.6, i % 3 === 1); win(CE, u, 1.05, 18.8, 21.8, { rise: 0 }) }
  for (const [a, b, d, e, z] of [[28.4, 32.6, 16.6, 21.3, 35.2]] as number[][]) { const r: P2[] = [[a, d], [b, d], [b, e], [a, e]]; walls(warm, [...r, r[0]], 32.4, z); tile.cap(r.map((q) => V(q, z)), true) }

  if (detail) { // backs of short parapets, a wall and a rail that show from above
    wall(stone, [35.85, -55.1], [36.4, -55.1], 30, 33.2); wall(stone, [36.1, -62.45], [36.1, -55.1], 30, 33.2); wall(stone, [7.2, -43.6], [9.1, -43.6], 28.6, 29.8)
    { const a = (x: number, y: number, z: number): V3 => [x, y, z]; warm.quad(a(-0.98, -61.95, 23.95), a(-1.2, -61.91, 23.95), a(-1.2, -61.91, 22.27), a(-0.98, -61.95, 21.72)); warm.quad(a(-1.2, -61.91, 23.95), a(-1.56, -61.86, 23.95), a(-1.56, -61.86, 22.74), a(-1.2, -61.91, 22.27)); warm.quad(a(-20.16, -58.83, 23.95), a(-20.49, -58.77, 23.95), a(-20.49, -58.77, 22.33), a(-20.16, -58.83, 22.78)) }
    wall(stone, [35.9, -55.1], [35.9, -54.3], 31, 33.75); wall(stone, [21.54, 54.7], [-6.56, 57], 16, 18.05); wood.quad([39.88, -44, 25.55], [39.88, -41.6, 25.55], [39.88, -41.6, 25.68], [39.88, -44, 25.68])
  }
  for (const p of [stone, warm, tile, glass, wood, copper]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] - BASE)
  return { stone, warm, tile, glass, wood, copper }
}

/** The west and sea fronts, the loggias and the angel tower are lit from below; courts and entrance front are not. */
const lit = (p: V3, n: V3) => {
  const z = p[2] + BASE, out = Math.max(0, -n[0], -n[1])
  if (z > 36 && p[0] < -2 && p[1] < -34) return 0.35 + 0.45 * out
  if (z < 17.5 || p[1] > 5 || out < 0.35) return 0
  if (p[0] < -18 || p[1] < -56) return p[0] > 4.4 ? 0.3 : 0.8
  return 0
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-almudaina', `mallorca-almudaina${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: { ...MARES, floodlight: lit } }, { part: p.warm, material: { ...MARES_WARM, floodlight: lit } },
      { part: p.tile, material: finish('tile', 0xc0a288) }, { part: p.glass, material: PALETTE.window },
      { part: p.wood, material: finish('dark-wood', 0x7a5a48) }, { part: p.copper, material: { ...PALETTE.copper, floodlight: lit } },
    ], detail ? 38500 : 7950, detail ? 1500000 : 248000, close)
  }
}
