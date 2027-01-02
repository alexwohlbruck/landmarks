/**
 * Can Forteza Rey, Palma: the Modernista corner house of the jeweller Lluis Forteza-Rey (1909). Pale rendered fronts
 * under fields of broken tile, a three-bay glazed tribune over a carved head and two winged dragons, a second tribune
 * on the street corner, columns of ogee windows with green shutters, wrought iron balconies.
 *
 * Frame: x runs along the square front (Placa del Marques del Palmer) from its bend with the short front, -y out of
 * it; the lane front (Carrer de les Monges) is on the left. Bearing -57.68.
 * PARTY WALLS, plain: the right side against El Aguila (way/933229098, starts at x = 8.21, where the green, white and
 * red brick tiles begin) and the back against way/933229100.
 * Helpers come from mallorca-llotja.ts: merge that file first.
 *
 * SOURCES
 * - OSM way/933229099 (ODbL): outline. Cadastre 0004020DD7800C (Direccion General del Catastro, INSPIRE building parts):
 *   same outline, storeys, roof rooms. http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx
 * - PNOA aerial (CC BY 4.0 scne.es): the roof. https://www.ign.es/wms-inspire/pnoa-ma
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>). Solved with a camera, against the 8.2 m front:
 *   "Palma de Mallorca Can Forteza Rey-3943.jpg": Isiwal, CC BY-SA 4.0
 *   "117 Can Forteza-Rey, c. Monges 2 (Palma).jpg": Enric, CC BY-SA 4.0
 *   "Mallorca 8363.jpg": T meltzer, CC BY-SA 4.0; "Can Forteza Rey 01 by Line1.JPG", "... 02 by Line1.JPG": Line1, CC BY-SA 3.0
 *   "Can Forteza Rey 2022 WLM 03.jpg": MiguelAlanCS, CC BY-SA 4.0
 *   Others: "118", "119", "122", "123", "162" of the series by Enric; "Mallorca 4995.jpg", "5004", "8368", "8369" by T meltzer;
 *   "Can Forteza Rey 01.jpg": Derbrauni, CC BY-SA 4.0; "Casa Forteza Rey (Palma) - 1.jpg", "- 3.jpg": Maria Rosa Ferre, CC BY-SA 2.0
 * - Looked at only, not used for shape: photos by Ralf Roletschek and A. Savin (Free Art License).
 * - Designer and history: https://visitpalma.com/es/dir/can-forteza-rey/ (Forteza-Rey made the design of the front). Other
 *   writers name an architect for the plans, and not the same one; none is credited here.
 *
 * NUMBERS (heights over the pavement)
 * - Measured from the six solved photos (about 10 px rms): storeys, windows, balconies, tribunes, gable, coping 19.7, the
 *   cut-off corner. The colours of the tile fields on the square front, its bend and the corner are read off the photos in
 *   cells of 0.23 m.
 * - The survey (SITIBSA 1:5000) gives one roof height for the whole block, 17.6 m, two metres under what the photos say.
 * - Estimated: how far the tribunes stand out (0.95 m and 1.0 m beyond the corner, +-0.3), the lane front beyond 7 m from the
 *   corner (seen only at a flat angle), the roof rooms (cadastre storeys and the aerial).
 *
 * LEFT OUT: awnings, shop names, the shards inside a tile field finer than 0.23 m, leaf patterns on the tile friezes.
 */
import earcut from 'earcut'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, block, course, face, flat, rect, reveal, write, type Face, type UZ } from './mallorca-llotja'

const LIFT = 0.55 // the pavement above y = 0
const ANCHOR: UZ = [2.6, 6.4]
const TOP = 19.7, ROOF = 18.9

/** The tile fields of the square front, its bend (l) and the corner (c), in rows from the bottom: white, blue, ochre, green. */
const MAP: Record<string, string> = {
  r1: 'ooowwb/ggwbbb/obowbo/ooowwo/oooowo/owwwwo/wboobo/woooob/wwwbob/wbbbwb/wbbbwb/wggggw/gggggw/gggggg',
  r2: 'obbbwwbwow/bbbbbbbbgg/bbbbbbbbbo/bwwwbbbboo/ggwwwwbooo/gggwwwwooo/ggwwowoooo/ooowwwggoo/ooowwwwgbb/ooooobbwww/woowwbbwbb/bwwbwwwbgb/wwwgwwwbgb/gggbgggggg',
  r3: 'ooo/wbb/bbb/wwb/ooo/ooo/owb/bbg/bbg/bbb/wwb/wog/oww/bbg',
  r4: 'owo/owo/bob/owb/oww/bww/ggg/owb/obw/oob/wbb/bbb/www/www/gbg/wog/oog',
  r7: 'woo/oog/bog/www/wgg/wwg/oob/obb/obb/oow/wow/bbb/bbb/bbb/bbw/bww',
  l1: 'ooooo/wwwww/wwwwo/wwwwo/wbbbw/wwwbw/bbbbw/bbbbg/bbbbb/oobbb/oooow/ooooo/ooggw/ggggg',
  l2: 'obbwo/obbwo/bbbbo/bbbow/bbowo/gowoo/ooobo/obboo/bgwwo/ggwwo/ggwbo/ggggo/wgwbw/wwgbb/wogbo/ooooo/oooww',
  c1: 'woooooooooo/wwwoooooboo/wwwbwobbbww/wwwbbbbbbww/gwwbbwbbbbb/wwgbbwbbgoo/bbgbbbbbgoo/bbgggggggwo/bbwgobbwwww/gbwoowwwwgg/bbggogoogww/bwgooowowww/woooooowwwo/bbooooowwww',
}

export function build(detail: boolean) {
  const stone = new Part(), tile = new Part(), blue = new Part(), green = new Part(), iron = new Part(), glass = new Part(), ochre = new Part()
  // the walls: R on the square, L the short one left of the bend, W up the lane, C the cut-off corner; u to the right seen from outside
  const nL: UZ = [-0.412681, -0.910876], nW: UZ = [-0.89947, 0.436983], nC: UZ = [-0.94054, -0.339683], A: UZ = [-4.57778, 2.07401]
  const CUT = 2.13, CD = CUT * (-nL[1] * -nC[0] + nL[0] * -nC[1]), CH = CUT * (-nL[1] * -nC[1] + nL[0] * nC[0]), LL = 5.026, WL = 12.51, RL = 8.212
  const FR = face([0, -1], 0), FL = face(nL, 0, A[0], A[1]), FW0 = face(nW, 0, A[0], A[1]), FC = face(nC, -CD, A[0], A[1])
  /** The lane front by its distance t from the corner is mirrored: u = -t. */
  const FW = FW0
  const xy = (F: Face, u: number, d: number): UZ => { const q = F(u, 0, d); return [q[0], q[1]] }
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  // ---- small tools
  const area = (o: UZ[]) => o.reduce((s, q, i) => { const r = o[(i + 1) % o.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0)
  /** Fills an outline, with holes, on a surface v; it faces the side from which counter-clockwise is seen. */
  const fill = (p: Part, v: (q: UZ) => V3, o: UZ[], holes: UZ[][] = [], up = true) => {
    const pts = [o, ...holes].flat(), idx: number[] = []; let n = o.length
    for (const h of holes) { idx.push(n); n += h.length }
    const t = earcut(pts.flat(), idx)
    for (let i = 0; i < t.length; i += 3) {
      const [a, b, c] = [pts[t[i]], pts[t[i + 1]], pts[t[i + 2]]], k = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      if (Math.abs(k) < 1e-9) continue
      if (k > 0 === up) p.tri(v(a), v(b), v(c)); else p.tri(v(a), v(c), v(b))
    }
  }
  const plate = (p: Part, F: Face, o0: UZ[], a: number, b: number, back = false) => {
    const o = area(o0) > 0 ? o0 : [...o0].reverse(); fill(p, (q) => F(q[0], q[1], b), o); if (back) fill(p, (q) => F(q[0], q[1], a), o, [], false)
    o.forEach((q, i) => { const r = o[(i + 1) % o.length]; p.quad(F(q[0], q[1], a), F(r[0], r[1], a), F(r[0], r[1], b), F(q[0], q[1], b)) })
  }
  /** The sides and back of a standing slab whose face is part of a wall. */
  const rim = (F: Face, o: UZ[], a: number) => { fill(stone, (q) => F(q[0], q[1], a), o, [], false); o.forEach((q, i) => { const r = o[(i + 1) % o.length]; stone.quad(F(q[0], q[1], a), F(r[0], r[1], a), F(r[0], r[1], 0), F(q[0], q[1], 0)) }) }
  const disc = (u: number, z: number, r: number, n: number, s = 1): UZ[] => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) * 2 * Math.PI) / n; return [u + r * s * Math.cos(t), z + r * Math.sin(t)] as UZ })
  const bud = (p: Part, F: Face, u: number, z: number, r: number, h: number, d = 0, n = detail ? 6 : 4) => { const o = disc(u, z, r, n), i = disc(u, z, r * 0.55, n), q = (a: UZ, e: number) => F(a[0], a[1], d + e); for (let k = 0; k < n; k++) { const j = (k + 1) % n; if (!detail || n === 4 || r < 0.115) { p.tri(q(o[k], -0.05), q(o[j], -0.05), q([u, z], h)); continue } p.quad(q(o[k], -0.05), q(o[j], -0.05), q(i[j], h * 0.8), q(i[k], h * 0.8)); p.tri(q(i[k], h * 0.8), q(i[j], h * 0.8), q([u, z], h)) } }
  const rod = (p: Part, path: V3[], w: number, n = 3) => {
    const R = path.map((c, i) => {
      const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], t = b.map((v, k) => v - a[k]), l = Math.hypot(...t) || 1, f = t.map((v) => v / l), h = Math.hypot(f[0], f[1])
      const x = h > 0.05 ? [-f[1] / h, f[0] / h, 0] : [1, 0, 0], y = [f[1] * x[2] - f[2] * x[1], f[2] * x[0] - f[0] * x[2], f[0] * x[1] - f[1] * x[0]]
      return Array.from({ length: n }, (_, j) => { const s = ((j + 0.5) * 2 * Math.PI) / n; return c.map((v, k) => v + (x[k] * Math.cos(s) + y[k] * Math.sin(s)) * w * 0.7) as V3 })
    }); p.loft(R); p.cap(R[0], false); p.cap(R[R.length - 1], true)
  }
  const dir = (a: UZ, b: UZ): UZ => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  /** Plan paths run left to right seen from outside; this moves one outward, mitred. */
  const norms = (p: UZ[], shut = false): UZ[] => p.map((q, i) => { const n = p.length, a = i ? dir(p[i - 1], q) : shut ? dir(p[n - 1], q) : dir(q, p[1]), b = i < n - 1 ? dir(q, p[i + 1]) : shut ? dir(q, p[0]) : a, m: UZ = [a[1] + b[1], -a[0] - b[0]], l = Math.hypot(...m) || 1, k = 1 / Math.max(0.5, (m[0] * a[1] - m[1] * a[0]) / l); return [(m[0] / l) * k, (m[1] / l) * k] })
  const grow = (p: UZ[], k: number): UZ[] => { const n = norms(p); return p.map((q, i) => [q[0] + n[i][0] * k, q[1] + n[i][1] * k]) }
  /** Mouldings along a plan path, profile [out, z] from the bottom up; dz lifts each point of the path. */
  const belt = (p: Part, path: UZ[], prof: UZ[], caps = '', dz: (i: number) => number = () => 0) => {
    const R = prof.map(([k, z]) => grow(path, k).map(([x, y], i): V3 => [x, y, z + dz(i)]))
    for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < path.length; j++) p.quad(R[i][j], R[i][j + 1], R[i + 1][j + 1], R[i + 1][j])
    const lid = (r: V3[], up: boolean) => { const z = new Map(r.map((v) => [`${v[0]},${v[1]}`, v[2]])); fill(p, (q) => [q[0], q[1], z.get(`${q[0]},${q[1]}`)!], r.map((v): UZ => [v[0], v[1]]), [], up) }
    if (caps.includes('t')) lid(R[R.length - 1], true); if (caps.includes('b')) lid(R[0], false)
    if (caps.includes('e')) { const e = path.length - 1; flat(p, R.map((r) => r[0])); flat(p, R.map((r) => r[e]).reverse()) }
  }
  const walk = (path: UZ[], step: number) => {
    const L = path.slice(1).map((b, i) => Math.hypot(b[0] - path[i][0], b[1] - path[i][1])), sum = L.reduce((a, b) => a + b, 0), m = Math.max(1, Math.round(sum / step))
    return Array.from({ length: m }, (_, k) => { let s = ((k + 0.5) * sum) / m, i = 0; while (s > L[i] && i < L.length - 1) s -= L[i++]; const f = s / L[i], a = path[i], b = path[i + 1], t = dir(a, b); return { q: [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] as UZ, n: [t[1], -t[0]] as UZ, i, f } })
  }
  /** A wall frame on the stretch from a to b of a plan path. */
  const span = (a: UZ, b: UZ): { F: Face; L: number } => { const t = dir(a, b); return { L: Math.hypot(b[0] - a[0], b[1] - a[1]), F: (u, z, d) => [a[0] + t[0] * u + t[1] * d, a[1] + t[1] * u - t[0] * d, z] } }

  // ---- wrought iron
  /** A railing of twisted bars. */
  const rail = (path: UZ[], z: number, h: number, dz: (i: number) => number = () => 0) => {
    const at = (q: UZ, zz: number): V3 => [q[0], q[1], zz], Z = (i: number, f: number) => dz(i) + (dz(Math.min(i + 1, path.length - 1)) - dz(i)) * f
    if (!detail) {
      const strip = (a: number, b: number) => { for (let i = 0; i + 1 < path.length; i++) { const q = [at(path[i], z + dz(i) + a), at(path[i + 1], z + dz(i + 1) + a), at(path[i + 1], z + dz(i + 1) + b), at(path[i], z + dz(i) + b)]; flat(iron, q); flat(iron, q.reverse()) } }
      strip(h - 0.12, h); for (const { q, i, f, n } of walk(path, 0.95)) { const w = 0.05, t: UZ = [-n[1], n[0]], y = z + Z(i, f), v = [at([q[0] - t[0] * w, q[1] - t[1] * w], y), at([q[0] + t[0] * w, q[1] + t[1] * w], y), at([q[0] + t[0] * w, q[1] + t[1] * w], y + h - 0.1), at([q[0] - t[0] * w, q[1] - t[1] * w], y + h - 0.1)]; flat(iron, v); flat(iron, v.reverse()) }
      return
    }
    rod(iron, path.map((q, i) => at(q, z + h + dz(i))), 0.05); rod(iron, path.map((q, i) => at(q, z + 0.12 + dz(i))), 0.03)
    for (const { q, i, f } of walk(path, 0.25)) { // each bar swells into a flat twist in the middle
      const y = z + Z(i, f), o = gonxy(q, 0.018, 3), m = gonxy(q, 0.045, 3)
      iron.loft([o.map((v) => at(v, y)), m.map((v) => at(v, y + h * 0.45)), o.map((v) => at(v, y + h))])
    }
  }
  function gonxy(c: UZ, r: number, n: number): UZ[] { return Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i * 2 * Math.PI) / n + 0.4), c[1] + r * Math.sin((i * 2 * Math.PI) / n + 0.4)] as UZ) }
  /** The rosette where a railing curls against the wall. */
  const curl = (F: Face, u: number, z: number, d: number) => { if (!detail) return; bar(iron, F, disc(u, z, 0.17, 8), 0.035, d - 0.02, d + 0.03, true); for (let k = 0; k < 3; k++) { const t = (k * Math.PI) / 3; bar(iron, F, [[u - 0.16 * Math.cos(t), z - 0.16 * Math.sin(t)], [u + 0.16 * Math.cos(t), z + 0.16 * Math.sin(t)]], 0.025, d, d + 0.03) } }

  // ---- walls with openings and fields of broken tile
  const holes = new Map<Face, UZ[][]>([[FR, []], [FL, []], [FW, []], [FC, []]])
  const cutout = (F: Face, o: UZ[], b: number, inn: Part, d = b) => { const c = area(o) > 0 ? o : [...o].reverse(); holes.get(F)!.push(c); reveal(stone, F, [...c].reverse(), 0, b); fill(inn, (q) => F(q[0], q[1], d), c) }
  type Pick = (u: number, z: number) => 'w' | 'b' | 'o' | 'g' | 's'
  const paint = { w: tile, b: blue, o: detail ? ochre : stone, g: green, s: stone }
  /** From the street the fine mosaic reads as white with specks: turn a share of the coloured shards white (a hash, so the grid's own random row stays as it is). */
  const FADE: Record<string, number> = detail ? { b: 0.35, g: 0.15, o: 0.4 } : { b: 0.6, g: 0.3, o: 1 }
  const speck = (k: ReturnType<Pick>, u: number, z: number): ReturnType<Pick> => { const h = Math.sin(u * 127.1 + z * 311.7) * 43758.5453; return h - Math.floor(h) < (FADE[k] ?? 0) ? 'w' : k }
  /** Broken tile: an uneven grid of coloured shards in one plane, cut to a convex outline. */
  const shards = (F: Face, poly: UZ[], pick: Pick, d: number, size = detail ? 0.23 : 0.66) => {
    const c = area(poly) > 0 ? poly : [...poly].reverse(), us = c.map((q) => q[0]), zs = c.map((q) => q[1]), u0 = Math.min(...us), u1 = Math.max(...us), z0 = Math.min(...zs), z1 = Math.max(...zs)
    const nu = Math.max(1, Math.round((u1 - u0) / size)), nz = Math.max(1, Math.round((z1 - z0) / size)), du = (u1 - u0) / nu, dz = (z1 - z0) / nz
    const G = Array.from({ length: nz + 1 }, (_, j) => Array.from({ length: nu + 1 }, (_, i): UZ => [u0 + i * du + (i % nu ? (rnd() - 0.5) * du * 0.6 : 0), z0 + j * dz + (j % nz ? (rnd() - 0.5) * dz * 0.6 : 0)]))
    for (let j = 0; j < nz; j++) for (let i = 0; i < nu; i++) {
      let q = [G[j][i], G[j][i + 1], G[j + 1][i + 1], G[j + 1][i]]
      if (c.length !== 4 || Math.abs(area(c) / 2 - (u1 - u0) * (z1 - z0)) > 1e-6) for (let k = 0; k < c.length && q.length > 2; k++) { // clip to each side
        const a = c[k], b = c[(k + 1) % c.length], s = (v: UZ) => (b[0] - a[0]) * (v[1] - a[1]) - (b[1] - a[1]) * (v[0] - a[0]), out: UZ[] = []
        q.forEach((v, m) => { const w = q[(m + 1) % q.length], x = s(v), y = s(w); if (x >= 0) out.push(v); if (x > 1e-9 && y < -1e-9 || x < -1e-9 && y > 1e-9) { const f = x / (x - y); out.push([v[0] + (w[0] - v[0]) * f, v[1] + (w[1] - v[1]) * f]) } }); q = out
      }
      if (q.length < 3 || Math.abs(area(q)) < 1e-5) continue
      const cu = u0 + (i + 0.5) * du, cz = z0 + (j + 0.5) * dz
      flat(paint[speck(pick(cu, cz), cu, cz)], q.map((v) => F(v[0], v[1], d)))
    }
  }
  const IN = detail ? -0.045 : 0 // the fields lie this deep in the render
  const field = (F: Face, o: UZ[], parts: UZ[][] | null, pick: Pick) => { const c = area(o) > 0 ? o : [...o].reverse(); holes.get(F)!.push(c); if (detail) reveal(stone, F, [...c].reverse(), 0, IN); for (const q of parts ?? [c]) shards(F, q, pick, IN) }
  const box = (u0: number, u1: number, z0: number, z1: number): UZ[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
  const read = (k: string, u0: number, u1: number, z0: number, z1: number, ragged = false): Pick => { const m = MAP[k].split('/'); return (u, z) => { const j = Math.min(m.length - 1, Math.max(0, Math.floor(((z - z0) / (z1 - z0)) * m.length))), r = m[j], i = Math.min(r.length - 1, Math.max(0, Math.floor(((u - u0) / (u1 - u0)) * r.length))); return z > z1 + 0.1 ? (rnd() < 0.2 ? 'b' : rnd() < 0.25 ? 'o' : 'w') : ragged && j < 3 && rnd() < 0.8 - j * 0.25 ? 's' : j < m.length - 1 && r[i] !== 'w' && rnd() < (detail ? 0.5 : 0.58) ? 'w' : (r[i] as 'w') } }
  /** Mostly white shards with patches of blue, ochre and green: the lane side and the parapets. */
  const pale = (b: number, o: number, g: number, z0 = -9): Pick => (u, z) => { if (z < z0 + 0.6 && rnd() < 0.65) return 's'; const k = rnd(), wave = 0.6 + 0.8 * Math.max(0, Math.sin(u * 1.9 + z * 1.3)); return k < b * wave ? 'b' : k < (b + o) * wave ? 'o' : k < (b + o + g) * wave ? 'g' : 'w' }
  const stud = (F: Face, u: number, z: number, r = 0.13) => { if (detail) bud(blue, F, u, z, r, 0.1, IN, 8) }

  // ---- a column of windows
  const peak = (u: number, h: number, z0: number, z1: number): UZ[] => detail ? [[u - h, z0], [u + h, z0], [u + h, z1 - 0.34], [u + h * 0.72, z1 - 0.26], [u + h * 0.5, z1 - 0.1], [u + h * 0.2, z1 - 0.06], [u, z1], [u - h * 0.2, z1 - 0.06], [u - h * 0.5, z1 - 0.1], [u - h * 0.72, z1 - 0.26], [u - h, z1 - 0.34]] : [[u - h, z0], [u + h, z0], [u + h, z1 - 0.3], [u, z1], [u - h, z1 - 0.3]]
  /** Two louvred leaves shut in the opening. */
  const shut = (F: Face, o: UZ[]) => {
    cutout(F, o, detail ? -0.16 : -0.1, green)
    if (!detail) return
    const us = o.map((q) => q[0]), a = Math.min(...us), b = Math.max(...us), m = (a + b) / 2, z0 = o[0][1], z1 = Math.max(...o.map((q) => q[1])) - 0.42, n = Math.round((z1 - z0) / 0.18)
    for (const [x, y] of [[a + 0.05, b - 0.05]]) { const e: UZ[] = []; for (let i = 0; i < n; i++) { const z = z0 + 0.06 + ((z1 - z0) * i) / n; e.push([-0.17, z], [-0.1, z + 0.03]) } course(green, F, x, y, [...e, [-0.17, z1 + 0.06]]) }
    bar(green, F, [[m, z0], [m, z1 + 0.36]], 0.09, -0.16, -0.08)
  }
  /** A glazed opening with its leaves folded back on the wall. */
  const open = (F: Face, o: UZ[], leaf = true) => {
    cutout(F, o, -0.2, glass)
    const us = o.map((q) => q[0]), a = Math.min(...us), b = Math.max(...us), m = (a + b) / 2, z0 = o[0][1], z1 = Math.max(...o.map((q) => q[1])) - 0.36
    if (detail) { for (const u of [a + 0.05, m, b - 0.05]) bar(tile, F, [[u, z0], [u, u === m ? z1 + 0.3 : z1]], 0.09, -0.2, -0.13); for (const z of [z0 + 0.05, z0 + (z1 - z0) * 0.68, z1]) bar(tile, F, [[a, z], [b, z]], 0.07, -0.2, -0.125) }
    if (leaf) for (const s of [-1, 1]) { const x = m + s * ((b - a) / 2 + 0.05), y = x + s * 0.44, l = Math.min(x, y), r = Math.max(x, y); block(green, F, l, r, z0 + 0.04, z1, 0, 0.09, F === FR ? 'b' : ''); if (detail) for (let k = 0; k < 6; k++) { const z = z0 + 0.16 + ((z1 - z0 - 0.24) * k) / 6; course(green, F, l + 0.06, r - 0.06, [[0.085, z], [0.13, z + 0.02], [0.085, z + 0.12]]) } }
  }
  /** The half-round light over a window, behind iron scrolls. */
  const lunette = (F: Face, u: number, z: number, r = 0.53) => {
    const n = detail ? 9 : 3, o: UZ[] = Array.from({ length: n + 1 }, (_, i) => { const t = (i * Math.PI) / n; return [u + r * Math.cos(t), z + 0.06 + r * 1.05 * Math.sin(t)] as UZ })
    cutout(F, [[u - r, z], [u + r, z], ...o.slice(1, -1)], detail ? -0.2 : -0.1, detail ? glass : iron)
    if (detail) { for (const k of [0.45]) bar(iron, F, Array.from({ length: 7 }, (_, i) => { const t = (i * Math.PI) / 6; return [u + r * k * Math.cos(t), z + 0.06 + r * k * Math.sin(t)] as UZ }), 0.05, -0.12, -0.06); for (let i = 1; i < 5; i++) { const t = (i * Math.PI) / 5; bar(iron, F, [[u + r * 0.45 * Math.cos(t), z + 0.06 + r * 0.45 * Math.sin(t)], [u + r * Math.cos(t), z + 0.06 + r * 1.03 * Math.sin(t)]], 0.04, -0.12, -0.065) } }
    if (detail) block(stone, F, u - r - 0.1, u + r + 0.1, z - 0.11, z, 0, 0.1)
  }
  /** A strip of patterned tile. */
  const frieze = (F: Face, u: number, z: number, w = 0.52) => { if (!detail && z > 9 && z < 13) return; block(tile, F, u - w, u + w, z, z + 0.2, 0, 0.07); if (detail) for (let i = 0; i < 5; i++) bud(i % 2 ? blue : green, F, u + (i - 2) * w * 0.4, z + 0.1, 0.07, 0.03, 0.07, 4) }
  /** A round picture of tile in a horseshoe over the top window, flanked by two pilasters with flowers. */
  const crown = (F: Face, u: number, sides = true) => {
    const n = detail ? 12 : 5, r = 0.52, o: UZ[] = [[u - 0.36, 18.24], [u + 0.36, 18.24], ...Array.from({ length: n + 1 }, (_, i) => { const t = -0.75 + (i * (Math.PI + 1.5)) / n; return [u + r * Math.cos(t), 18.8 + r * Math.sin(t)] as UZ })]
    field(F, o, [o.slice(2), [o[0], o[1], o[2], o[o.length - 1]]], pale(0.18, 0.2, 0.1)); if (detail) bud(blue, F, u, 18.8, 0.17, 0.12, IN, 10); else bud(blue, F, u, 18.8, 0.2, 0.1, IN, 4)
    if (sides) for (const s of [-1, 1]) { block(stone, F, u + s * 0.74 - 0.09, u + s * 0.74 + 0.09, 17.65, TOP + 0.02, 0, 0.14, 'bt'); if (detail) for (const z of [17.55, 17.7]) bud(ochre, F, u + s * 0.74, z, 0.15, 0.2, 0.02) }
  }
  /** A bowed iron balcony on two scrolled brackets. */
  const perch = (F: Face, u: number, hw: number, D: number, z: number, h = 1.0, legs = true) => {
    const e: UZ[] = detail ? [[-hw, 0], [-hw + 0.03, D * 0.45], [-hw * 0.72, D * 0.85], [-hw * 0.35, D], [0, D * 1.04], [hw * 0.35, D], [hw * 0.72, D * 0.85], [hw - 0.03, D * 0.45], [hw, 0]] : [[-hw, 0], [-hw * 0.8, D * 0.85], [hw * 0.8, D * 0.85], [hw, 0]], P = e.map(([a, d]) => xy(F, u + a, d))
    belt(stone, P, detail ? [[-0.24, z - 0.3], [-0.04, z - 0.22], [0.03, z - 0.1], [0.03, z]] : [[-0.2, z - 0.3], [0, z]], 'tb', detail ? (i) => 0.07 * Math.cos((i - 4) * 1.4) - 0.07 : undefined)
    if (legs) for (const s of [-1, 1]) course(stone, F, u + s * hw * 0.68 - 0.1, u + s * hw * 0.68 + 0.1, detail ? [[0, z - 1.15], [0.1, z - 1.0], [0.16, z - 0.65], [D * 0.62, z - 0.34], [D * 0.7, z - 0.18], [0, z - 0.18]] : [[0, z - 1.1], [D * 0.65, z - 0.2], [0, z - 0.2]], true)
    rail(grow(P, -0.05), z, h); for (const s of [-1, 1]) curl(F, u + s * (hw - 0.02), z + h * 0.6, D * 0.5)
  }
  /** Iron ribs spread under a sill like a fan. */
  const fan = (F: Face, u: number, z0: number, z1: number, w: number, d: number, n: number) => {
    if (!detail) { plate(iron, F, [[u, z0], [u + w, z1], [u - w, z1]], d - 0.05, d + 0.05); return }
    const k = n; for (let i = 0; i < k; i++) { const x = u - w + (2 * w * i) / (k - 1); bar(iron, F, [[u + (x - u) * 0.12, z0], [x, z1]], 0.035, d, d + 0.05) }
    bar(iron, F, [[u - w, z1], [u + w, z1]], detail ? 0.05 : 0.09, d, d + 0.06); if (detail) { bar(iron, F, [[u - w * 0.55, z0 + (z1 - z0) * 0.62], [u, z0 + (z1 - z0) * 0.5], [u + w * 0.55, z0 + (z1 - z0) * 0.62]], 0.035, d, d + 0.055); bud(iron, F, u, z0 + 0.02, 0.1, 0.1, d) }
  }
  const HW = 0.585
  const column = (F: Face, u: number, o: { first?: 'open' | 'shut'; second?: 'open' | 'shut'; third: 'flush' | 'balcony'; fourth?: 'open' | 'shut' }) => {
    const win = (k: 'open' | 'shut' | undefined, z0: number, z1: number) => (k === 'open' ? open : shut)(F, peak(u, HW, z0, z1))
    win(o.first, 4.02, 6.42); frieze(F, u, 6.48); lunette(F, u, 6.84)
    win(o.second, 7.7, 9.25); if (detail) block(stone, F, u - 0.7, u + 0.7, 7.58, 7.7, 0, 0.1)
    if (o.third === 'flush') { frieze(F, u, 9.42); win('shut', 10.0, 12.42); course(stone, F, u - 0.8, u + 0.8, [[0, 9.76], [0.2, 9.84], [0.2, 9.92], [0, 10]], true); rail([xy(F, u - HW, 0.06), xy(F, u + HW, 0.06)], 10.0, 0.9) }
    else { win('open', 10.0, 12.42); perch(F, u, 1.0, 0.72, 10.0) }
    frieze(F, u, 12.68, 0.45); lunette(F, u, 13.06, 0.5)
    win(o.fourth, 13.96, 15.2); if (detail) block(stone, F, u - 0.7, u + 0.7, 13.84, 13.96, 0, 0.1); frieze(F, u, 15.36)
    if (!detail) plate(stone, F, [[u - 0.84, 15.72], [u + 0.84, 15.72], [u, 16.0]], 0, 0.22); else plate(stone, F, detail ? [[u - 0.84, 15.72], [u - 0.5, 15.68], [u - 0.2, 15.76], [u, 15.86], [u + 0.2, 15.76], [u + 0.5, 15.68], [u + 0.84, 15.72], [u + 0.84, 15.82], [u + 0.5, 15.79], [u, 16.0], [u - 0.5, 15.79], [u - 0.84, 15.82]] : [[u - 0.84, 15.7], [u, 15.82], [u + 0.84, 15.7], [u + 0.84, 15.82], [u, 16.0], [u - 0.84, 15.82]], 0, 0.22)
    win('shut', 16.76, 18.14); fan(F, u, 16.02, 16.7, 0.56, 0.05, 7); if (detail) for (const s of [-1, 1]) for (const [a, z, r] of [[0.62, 16.42, 0.13], [0.42, 16.2, 0.1]]) bud(s * a > 0 ? ochre : tile, F, u + s * a, z, r, 0.09)
    crown(F, u)
  }
  const RC = 6.47, LC = 2.98
  column(FR, RC, { third: 'flush', first: 'open', fourth: 'open' })
  column(FL, LC, { third: 'balcony', first: 'shut' })
  column(FW, -LC, { third: 'balcony', first: 'open', fourth: 'open' })
  column(FW, -6.1, { third: 'balcony', first: 'shut', second: 'open' })
  column(FW, -10.0, { third: 'flush', first: 'open' })
  // little drop-shaped lights between the last two columns of the lane
  for (const z of [5.0, 7.75, 10.9, 14.0, 16.6]) { const o: UZ[] = [[-8.05, z - 0.38], [-7.85, z - 0.1], [-7.88, z + 0.12], [-8.05, z + 0.42], [-8.22, z + 0.12], [-8.25, z - 0.1]]; if (detail) { bar(stone, FW, o, 0.12, IN, 0.14, true); fill(iron, (q) => FW(q[0], q[1], 0.03), o) } else plate(iron, FW, [o[0], o[1], o[3], o[5]], IN, 0.08) }

  // ---- the tile fields
  const G0 = 15.05, G1 = 14.86, gab = (x: number) => (x < 1.51 ? 18.47 + ((x + 0.1) / 1.61) * 1.57 : x < 3.16 ? 20.04 : x < 4.71 ? 20.04 - ((x - 3.16) / 1.55) * 1.63 : 18.41)
  field(FR, [[0.08, G0], [1.32, G0], [1.32, gab(1.32) - 0.2], [0.08, gab(0.08) - 0.2]], null, read('r1', 0, 1.4, 14.97, 18.1))
  field(FR, [[3.35, G0], [5.62, G0], [5.62, 18.22], [4.7, 18.22], [3.35, gab(3.35) - 0.2]], [[[3.35, G0], [4.7, G0], [4.7, 18.22], [3.35, gab(3.35) - 0.2]], [[4.7, G0], [5.62, G0], [5.62, 18.22], [4.7, 18.22]]], read('r2', 3.35, 5.6, 14.97, 18.1))
  field(FR, box(7.36, 8.14, G0, 18.22), null, read('r3', 7.42, 8.12, 14.97, 18.1))
  field(FR, box(4.74, 5.72, 10.9, G1), null, read('r4', 4.8, 5.6, 10.9, 14.75, true)); field(FR, box(7.24, 8.14, 11.0, G1), null, read('r7', 7.42, 8.12, 11.1, 14.75, true))
  field(FR, box(0.1, 1.38, 13.95, G1), null, pale(0.3, 0.15, 0.05)); field(FR, box(3.4, 4.6, 13.95, G1), null, pale(0.35, 0.25, 0.05))
  field(FR, [[0.08, 18.86], [0.75, 19.5], [0.08, 19.5]], null, pale(0.05, 0.1, 0)); field(FR, [[4.85, 18.62], [5.62, 18.62], [5.62, 19.5], [4.0, 19.5]], null, pale(0.05, 0.25, 0.05)); field(FR, box(7.36, 8.14, 18.62, 19.5), null, pale(0.3, 0.2, 0.05))
  field(FL, box(3.86, 4.95, G0, 18.22), null, read('l1', 3.95, 5.0, 14.97, 18.1)); field(FL, box(3.98, 4.95, 10.9, G1), null, read('l2', 3.95, 5.0, 10.9, 14.75, true)); field(FL, box(3.86, 4.95, 18.62, 19.5), null, pale(0.05, 0.1, 0))
  field(FL, box(2.2, 2.0 + 0.24, 0, 0), null, pale(0, 0, 0)); holes.get(FL)!.pop() // the strip beside the corner is too narrow for a field
  for (const [a, b] of [[-5.05, -4.0], [-9.0, -7.1], [-12.3, -11.05]]) { field(FW, box(a, b, G0, 18.22), null, pale(0.1, 0.06, 0.02)); field(FW, box(a, b, 10.9, G1), null, pale(0.09, 0.08, 0.02, 10.9)); field(FW, box(a, b, 18.62, 19.5), null, pale(0.06, 0.06, 0.02)); if (detail) for (const [u, z] of [[0.3, 12], [0.7, 13.4], [0.35, 15.9], [0.72, 17.3]]) stud(FW, a + (b - a) * u, z) }
  for (const [u, z] of [[0.42, 16.05], [0.62, 16.75], [3.85, 16.35], [4.9, 15.75], [4.45, 17.55]]) stud(FR, u, z, 0.16); for (const [u, z] of [[5.2, 14.3], [5.35, 11.3], [7.8, 14.4], [7.75, 11.4], [7.7, 16.2]]) stud(FR, u, z); for (const [u, z] of [[4.3, 15.9], [4.6, 16.9], [4.3, 12.1], [4.6, 13.9], [4.4, 11.3]]) stud(FL, u, z)
  // green lozenges under the parapet, a row of daisies below them
  if (detail) for (const [F, a, b] of [[FR, 3.5, 5.6], [FR, 0.15, 1.3], [FL, 3.9, 4.95], [FR, 7.4, 8.12]] as [Face, number, number][]) { const n = Math.round((b - a) / 0.26); for (let i = 0; i < n; i++) { const u = a + ((i + 0.5) * (b - a)) / n; bud(i % 2 ? green : blue, F, u, 18.03, 0.11, 0.05, IN, 4) } for (let i = 0; i < n - 1; i += 2) bud(i % 4 ? blue : ochre, F, a + ((i + 1) * (b - a)) / n, 17.62, 0.15, 0.05, IN, 8) }
  // a plain moulding between the fields, and the toothed ledge under the parapet
  for (const [F, a, b] of [[FR, 0, 1.3], [FR, 3.4, 5.7], [FR, 7.3, RL], [FL, 3.85, LL], [FW, -5.2, -3.85], [FW, -9.15, -6.95], [FW, -WL, -10.9]] as [Face, number, number][]) course(stone, F, a, b, detail ? [[0, 14.89], [0.05, 14.91], [0.05, 14.95], [0, 14.955], [0.05, 14.96], [0.05, 15.0], [0, 15.02]] : [[0, 14.88], [0.07, 14.95], [0, 15.02]], true)
  const ledge = (F: Face, a: number, b: number) => { course(stone, F, a, b, [[0, 18.28], [0.1, 18.32], [0.16, 18.5], [0, 18.56]], true); if (detail) { const n = Math.round((b - a) / 0.24); for (let i = 0; i < n; i++) { const u = a + ((i + 0.5) * (b - a)) / n; block(stone, F, u - 0.06, u + 0.06, 18.33, 18.5, 0.08, 0.19, 'b') } } }
  ledge(FR, 4.7, RC - 0.88); ledge(FR, RC + 0.88, RL); ledge(FL, LC + 0.88, LL); ledge(FW, -5.22, -LC - 0.88); ledge(FW, -9.12, -6.98); ledge(FW, -WL, -10.88)

  // ---- the gable of 1909 over the middle of the square front
  rim(FR, [[1.15, TOP], [3.5, TOP], [3.2, 20.1], [1.45, 20.1]], -0.3)
  for (const [a, b] of [[[-0.08, 18.47], [1.5, 20.0]], [[1.5, 20.02], [3.17, 20.02]], [[3.17, 20.0], [4.72, 18.41]]] as [UZ, UZ][]) {
    bar(stone, FR, [a, b], 0.2, 0, 0.2); if (detail) { const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.27), t = dir(a, b); for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, c: UZ = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; bar(stone, FR, [[c[0] - t[1] * 0.11, c[1] + t[0] * 0.11], [c[0] + t[1] * 0.12, c[1] - t[0] * 0.12]], 0.13, 0.1, 0.25) } }
  }
  for (const u of [1.52, 3.17]) { block(stone, FR, u - 0.1, u + 0.1, 17.65, 20.05, 0, 0.16, 'bu'); plate(stone, FR, disc(u, 20.02, 0.21, detail ? 10 : 6), -0.2, 0.27, true); if (detail) for (const z of [17.5, 17.68]) bud(ochre, FR, u, z, 0.16, 0.22, 0.02); else bud(green, FR, u, 17.62, 0.18, 0.2) }
  if (detail) { const N = (u: number, s: UZ[][]) => s.forEach((q) => bar(stone, FR, q.map(([x, y]) => [u + x, 20.02 + y] as UZ), 0.035, 0.25, 0.31)); const nine: UZ[] = [[0.0, 0.0], [-0.04, 0.05], [0, 0.11], [0.05, 0.06], [0.04, -0.04], [-0.02, -0.11]]
    N(1.52, [[[-0.08, 0.08], [-0.08, -0.1]], nine.map(([x, y]) => [x + 0.05, y] as UZ)]); N(3.17, [disc(-0.06, 0, 0.09, 8, 0.5).concat([disc(-0.06, 0, 0.09, 8, 0.5)[0]]), nine.map(([x, y]) => [x + 0.07, y] as UZ)]) }
  shut(FR, peak(2.345, 0.64, 15.95, 18.14)); frieze(FR, 2.345, 18.2, 0.45); { const u = 2.345, r = 0.56, n = detail ? 14 : 8, o = disc(u, 18.99, r, n); field(FR, o, null, pale(0.22, 0.25, 0.12)); bud(blue, FR, u, 18.99, 0.17, 0.12, IN, detail ? 10 : 4) }

  // ---- first floor, middle: the egg-shaped window in three parts
  { const c = 2.35, n = detail ? 14 : 8, o: UZ[] = Array.from({ length: n + 1 }, (_, i) => { const t = -0.5 + (i * (Math.PI + 1)) / n; return [c + 1.7 * Math.cos(t) * (Math.sin(t) > 0 ? 1 : 0.97), 4.85 + (Math.sin(t) > 0 ? 1.22 : 1.7) * Math.sin(t)] as UZ })
    o[0][1] = o[n][1] = 4.06; cutout(FR, o, -0.28, glass)
    for (const s of [-1, 1]) { block(stone, FR, c + s * 0.85 - 0.12, c + s * 0.85 + 0.12, 4.03, 5.86, -0.28, 0.06); if (detail) { bud(green, FR, c + s * 0.85, 5.55, 0.08, 0.05, 0.06, 4); bar(tile, FR, [[c + s * 1.25, 4.03], [c + s * 1.25, 5.6]], 0.06, -0.28, -0.2); for (const z of [4.6, 5.2]) bar(tile, FR, [[c + s * 0.97, z], [c + s * 1.55, z]], 0.05, -0.28, -0.2) } }
    if (detail) { for (const u of [-0.7, 0, 0.7]) bar(tile, FR, [[c + u, 4.03], [c + u, 5.75]], 0.07, -0.28, -0.18); bar(tile, FR, [[c - 0.7, 5.35], [c + 0.7, 5.35]], 0.07, -0.28, -0.17); for (let i = 0; i < 9; i++) { const t = Math.PI * (0.18 + 0.08 * i); bar(stone, FR, [[c + 0.95 * Math.cos(t), 5.5 + 0.72 * Math.sin(t)], [c + 1.25 * Math.cos(t), 5.56 + 0.92 * Math.sin(t)]], 0.11, 0, 0.1) } }
    bar(stone, FR, [[c - 0.95, 5.75], [c - 0.5, 6.12], [c, 6.22], [c + 0.5, 6.12], [c + 0.95, 5.75]], 0.14, 0, 0.12)
  }

  // ---- the great tribune
  const PX = [0.14, 1.52, 3.12, 4.52], TD = 0.95
  { const T: Face = (u, z, d) => FR(u, z, TD + d), ribs = detail ? [[0, 5.45], [0.1, 5.5], [0.26, 5.72], [0.3, 6.0], [0.7, 6.22], [0.98, 6.3], [0.98, 6.5], [0, 6.5]] : [[0, 5.45], [0.28, 5.72], [0.98, 6.3], [0.98, 6.5], [0, 6.5]]
    for (const x of PX) { course(stone, FR, x - 0.14, x + 0.14, ribs as UZ[], true); if (detail) { bud(green, T, x, 6.36, 0.17, 0.2); bud(blue, T, x - 0.1, 6.2, 0.1, 0.12); bud(blue, T, x + 0.1, 6.2, 0.1, 0.12) } }
    const L0 = PX[0] - 0.13, R0 = PX[3] + 0.13, around = (k: number): UZ[] => [[L0 - k, 0], [L0 - k, -TD - k], ...(detail ? [0.12, 0.33, 0.5, 0.67, 0.88].map((f): UZ => [L0 + (R0 - L0) * f, -TD - k]) : []), [R0 + k, -TD - k], [R0 + k, 0]]
    const wavy = (i: number) => (i < 2 || i > 6 ? 0 : -0.05 * (1 - Math.cos(i * 2.2)))
    // the shell under it, the sills, the beam, the cornice
    belt(stone, around(0), detail ? [[-0.22, 6.42], [0.1, 6.46], [0.16, 6.54], [0.1, 6.6], [0.02, 6.64]] : [[-0.22, 6.42], [0.13, 6.5], [0.02, 6.64]], 'tb', detail ? wavy : undefined)
    for (const [z0, z1] of [[7.62, 7.7], [9.52, 9.86]]) belt(stone, around(0), z1 > 9 ? (detail ? [[-0.22, z0], [0.02, z0 + 0.03], [0.05, z0 + 0.1], [0.0, z0 + 0.13], [0.0, z1 - 0.1], [0.1, z1 - 0.05], [0.1, z1 - 0.01], [-0.22, z1]] : [[-0.22, z0], [0.05, z0 + 0.05], [0.05, z1 - 0.02], [-0.22, z1]]) : [[-0.22, z0], [0.05, z0 + 0.02], [0.05, z1 - 0.02], [-0.22, z1]])
    belt(stone, around(0), detail ? [[-0.22, 12.56], [0.04, 12.6], [0.2, 12.74], [0.2, 12.84], [0.02, 12.9]] : [[-0.22, 12.56], [0.2, 12.74], [0.02, 12.9]], 'tb', detail ? wavy : undefined)
    if (detail) { for (const x of PX) { plate(stone, T, [[x, 9.44], [x + 0.13, 9.6], [x + 0.14, 9.8], [x, 9.84], [x - 0.14, 9.8], [x - 0.13, 9.6]], 0, 0.14); bud(green, T, x, 9.42, 0.1, 0.14); bud(blue, T, x, 12.52, 0.1, 0.14) } for (let i = 0; i < 20; i++) { const u = PX[0] + 0.3 + i * 0.205; if (PX.every((x) => Math.abs(u - x) > 0.17)) bud(blue, T, u, 9.69, 0.035, 0.03, 0.02, 4) } }
    // posts, and the lights between them on the front and on both returns
    for (const x of PX) { block(stone, T, x - 0.13, x + 0.13, 6.6, 12.6, -0.2, 0, 'btu'); if (detail) for (const z of [7.66, 12.3]) course(stone, T, x - 0.16, x + 0.16, [[0, z - 0.06], [0.05, z], [0, z + 0.06]], true) }
    const lights = (F: Face, a: number, b: number, big: boolean) => {
      const m = (a + b) / 2, q = (b - a) / 4, D = -0.14
      rect(glass, F, a, b, 7.68, 9.54, D); rect(glass, F, a, b, 9.84, 12.58, D)
      rect(blue, F, a, b, 7.46, 7.62, D + 0.07); block(tile, F, a, b, 7.36, 7.46, D, D + 0.12, 'blr')
      if (big) block(blue, F, a, b, 8.42, 8.54, D, D + 0.07, 'blr'), block(blue, F, a, b, 11.35, 11.5, D, D + 0.07, 'blr')
      const w = detail ? 0.055 : 0.1, h = D + 0.1, B = (p: UZ[], k = w) => bar(tile, F, p, k, D, h, false, detail)
      B([[a + 0.04, 7.68], [a + 0.04, 9.54]]); B([[b - 0.04, 7.68], [b - 0.04, 9.54]]); B([[a + 0.04, 9.84], [a + 0.04, 12.58]]); B([[b - 0.04, 9.84], [b - 0.04, 12.58]])
      B([[m, 7.68], [m, 9.12]], w * 1.5); B([[m, 9.84], [m, 12.4]], w * 1.5); for (const z of [9.14, 10.62]) B([[a, z], [b, z]], w * 1.6)
      if (detail) {
        B([[a, 7.72], [b, 7.72]]); B([[a, 9.88], [b, 9.88]]); B([[a, 12.45], [b, 12.45]], 0.1); if (!big) return
        for (const s of [-1, 1]) { B([[m + s * q, 7.7], [m + s * q, 9.12]], 0.045); B([[m + s * q, 9.84], [m + s * q, 12.4]], 0.045); for (const z of [7.92, 8.92, 10.2, 12.2]) { B([[m + s * q * 1.85, z], [m + s * q * 0.62, z]], 0.035); bud(tile, F, m + s * q * 0.6, z, 0.05, 0.03, h - 0.01, 4) } }
        const n = Math.round((b - a) / 0.16); for (let i = 0; i < n; i++) bud(tile, F, a + ((i + 0.5) * (b - a)) / n, 7.54, 0.055, 0.03, D + 0.07, 4)
      }
    }
    for (let i = 0; i < 3; i++) lights(T, PX[i] + 0.13, PX[i + 1] - 0.13, true)
    const SL = span([L0, 0], [L0, -TD]).F, SR = span([R0, -TD], [R0, 0]).F
    for (const F of [SL, SR]) { const near = F === SL ? [0, 0.14, TD - 0.2, TD] : [0, 0.2, TD - 0.14, TD]; block(stone, F, near[0], near[1], 6.6, 12.6, -0.2, 0, 'btu'); block(stone, F, near[2], near[3], 6.6, 12.6, -0.2, 0, 'btu'); rect(stone, F, near[1], near[2], 6.6, 7.4, -0.1); lights(F, near[1], near[2], false) }
    // stained glass in rays behind the carving
    for (let i = 0; i < 3; i++) { const a = PX[i] + 0.13, b = PX[i + 1] - 0.13, c = i === 0 ? b : i === 2 ? a : (a + b) / 2, z0 = 6.6, z1 = 7.36, rim: UZ[] = [], n = detail ? 7 : 4; for (let k = 0; k <= n; k++) { const t = (k / n) * (b - a + (i === 1 ? 0 : 0.5)); if (i === 0) rim.push(k === n ? [b, z1] : t < 0.5 ? [a, z0 + 0.25 + t] : [a + t - 0.5, z1]); else if (i === 2) rim.push(k === 0 ? [a, z1] : a + t > b ? [b, z1 - (a + t - b)] : [a + t, z1]); else rim.push([a + t, z1]) }
      if (i === 1) { rim.unshift([a, z0]); rim.push([b, z0]) } else if (i === 0) rim.unshift([a, z0]); else rim.push([b, z0])
      for (let k = 0; k + 1 < rim.length; k++) { const p = [green, blue, tile, blue][k % 4], q: UZ = [c, z0]; const v = (e: UZ) => T(e[0], e[1], -0.14); if (Math.abs((rim[k + 1][0] - q[0]) * (rim[k][1] - q[1]) - (rim[k + 1][1] - q[1]) * (rim[k][0] - q[0])) > 1e-6) p.tri(v(q), v(rim[k + 1]), v(rim[k])) } }
    // two dragons: a spread wing with ribs, a rising neck and a head in white tile
    for (const s of [-1, 1]) { const X = (x: number): number => 2.32 + s * x, wing: UZ[] = detail ? [[0.95, 6.62], [2.02, 6.62], [2.05, 7.32], [1.95, 7.08], [1.75, 6.92], [1.5, 6.84], [1.2, 6.82], [0.95, 6.74]] : [[0.95, 6.62], [2.02, 6.62], [2.05, 7.3], [1.65, 6.86], [0.95, 6.76]]
      plate(stone, T, wing.map(([x, z]) => [X(x), z] as UZ), -0.14, 0.06)
      if (!detail) { bar(tile, T, [[X(1.0), 6.76], [X(1.18), 6.86], [X(1.32), 7.06], [X(1.14), 7.24]], 0.12, -0.14, 0.06); continue }
      for (const e of [[2.03, 7.24], [1.93, 7.02], [1.74, 6.89], [1.5, 6.81], [1.25, 6.8]] as UZ[]) bar(stone, T, [[X(1.05), 6.65], [X((1.05 + e[0]) / 2), (6.65 + e[1]) / 2 - 0.05], [X(e[0]), e[1]]], 0.035, 0.04, 0.11)
      const neck: V3[] = ([[1.0, 6.78], [1.15, 6.84], [1.29, 6.93], [1.33, 7.06], [1.25, 7.17], [1.16, 7.25]] as UZ[]).map(([x, z]) => T(X(x), z, 0.05)); rod(tile, neck, 0.075, 5)
      plate(tile, T, ([[1.26, 7.28], [1.2, 7.34], [1.08, 7.28], [0.98, 7.24], [1.08, 7.2], [1.0, 7.15], [1.18, 7.16]] as UZ[]).map(([x, z]) => [X(x), z] as UZ), -0.02, 0.11); bud(blue, T, X(1.15), 7.27, 0.02, 0.02, 0.11, 4) }
    // the head: a mask with open mouth and flowing hair, modelled as one surface
    { const c = 2.32, zc = 7.1, n = detail ? 14 : 6, dome: [number, number][] = detail ? [[1, -0.1], [0.96, 0.08], [0.72, 0.17], [0.38, 0.22]] : [[1, -0.1], [0.7, 0.16]]
      const r = dome.map(([k, d]) => Array.from({ length: n }, (_, i): V3 => { const t = (i * 2 * Math.PI) / n; return T(c + 0.27 * k * Math.cos(t), zc + (Math.sin(t) > 0 ? 0.32 : 0.38) * k * Math.sin(t), d) }))
      for (let j = 0; j + 1 < r.length; j++) for (let i = 0; i < n; i++) stone.quad(r[j][i], r[j][(i + 1) % n], r[j + 1][(i + 1) % n], r[j + 1][i]); flat(stone, r[r.length - 1])
      plate(stone, T, [[c - 0.62, 6.62], [c + 0.62, 6.62], [c + 0.6, 6.78], [c + 0.42, 6.96], [c - 0.42, 6.96], [c - 0.6, 6.78]], -0.14, 0.05)
      if (detail) {
        flat(stone, [T(c - 0.075, zc - 0.06, 0.2), T(c + 0.075, zc - 0.06, 0.2), T(c, zc - 0.05, 0.36)]); stone.tri(T(c - 0.075, zc - 0.06, 0.2), T(c, zc - 0.05, 0.36), T(c, zc + 0.13, 0.23)); stone.tri(T(c, zc - 0.05, 0.36), T(c + 0.075, zc - 0.06, 0.2), T(c, zc + 0.13, 0.23)) // nose
        const m = disc(c, zc - 0.2, 0.065, 8, 1.5); plate(iron, T, m, 0.1, 0.225); bar(stone, T, m, 0.055, 0.08, 0.27, true) // the open mouth
        for (const s of [-1, 1]) { plate(iron, T, disc(c + s * 0.115, zc + 0.07, 0.032, 6, 1.5), 0.1, 0.235); bar(stone, T, [[c + s * 0.03, zc + 0.12], [c + s * 0.12, zc + 0.155], [c + s * 0.21, zc + 0.09]], 0.05, 0.08, 0.28); bud(stone, T, c + s * 0.15, zc - 0.04, 0.065, 0.26)
          for (const [z0, z1, x] of [[0.2, -0.02, 0.44], [0.08, -0.16, 0.54], [-0.04, -0.27, 0.58], [-0.16, -0.36, 0.56], [-0.28, -0.42, 0.44]]) bar(stone, T, [[c + s * 0.22, zc + z0], [c + s * 0.32, zc + z0 - 0.02], [c + s * (0.2 + x) / 1.65, zc + (z0 + z1) / 2 - 0.05], [c + s * x, zc + z1 + 0.02]], 0.085, -0.12, 0.13 - x * 0.08) }
        bar(stone, T, [[c - 0.24, zc + 0.16], [c - 0.13, zc + 0.27], [c, zc + 0.31], [c + 0.13, zc + 0.27], [c + 0.24, zc + 0.16]], 0.08, 0, 0.2)
      } }
    // CLINICA DENTAL I.F.REY. in thin white capitals
    { const h = 0.24, S: Record<string, [number, UZ[][]]> = { C: [0.17, [[[0.15, 0.9], [0.05, 1], [0, 0.8], [0, 0.2], [0.05, 0], [0.15, 0.1]]]], L: [0.13, [[[0, 1], [0, 0], [0.11, 0]]]], I: [0.06, [[[0.01, 0], [0.01, 1]]]], N: [0.17, [[[0, 0], [0, 1], [0.13, 0], [0.13, 1]]]], A: [0.18, [[[0, 0], [0.05, 1], [0.12, 1], [0.12, 0]], [[0.03, 0.4], [0.12, 0.4]]]], D: [0.18, [[[0, 0], [0, 1], [0.08, 0.95], [0.14, 0.6], [0.14, 0.35], [0.08, 0.04], [0, 0]]]], E: [0.15, [[[0.12, 1], [0, 1], [0, 0], [0.12, 0]], [[0, 0.62], [0.1, 0.62]]]], T: [0.15, [[[0, 1], [0.13, 1]], [[0.065, 1], [0.065, 0]]]], F: [0.14, [[[0, 0], [0, 1], [0.12, 1]], [[0, 0.62], [0.1, 0.62]]]], R: [0.17, [[[0, 0], [0, 1], [0.1, 1], [0.13, 0.78], [0.1, 0.55], [0, 0.55]], [[0.06, 0.55], [0.14, 0]]]], Y: [0.16, [[[0, 1], [0, 0.55], [0.07, 0.45], [0.13, 0.55], [0.13, 1]], [[0.07, 0.45], [0.07, 0]]]], '.': [0.06, [[[0.0, 0], [0.0, 0.1]]]] }
      ;['CLINICA', 'DENTAL', 'I.F.REY.'].forEach((w, i) => { const c = (PX[i] + PX[i + 1]) / 2, W = [...w].reduce((s, x) => s + S[x][0], 0), k = Math.min(1.25, 1.02 / W); let u = c - (W * k) / 2; for (const x of w) { for (const s of S[x][1]) bar(tile, T, s.map(([a, b]) => [u + a * k, 9.22 + b * h] as UZ), detail ? 0.032 : 0.05, -0.14, -0.06, false, detail); u += S[x][0] * k } }) }
    // the parapet: a gable at each post, an iron fan in each dip
    for (let i = 0; i < 3; i++) { const a = PX[i], b = PX[i + 1], m = (a + b) / 2
      for (const s of [-1, 1]) { const x = s < 0 ? a : b; plate(stone, T, [[x, 12.85], [m, 12.85], [m, 12.98], [x - s * 0.1, 13.75], [x, 13.75]].map((q) => q as UZ), -0.22, -0.02, true); if (detail) { bud(green, T, x - s * 0.26, 13.13, 0.12, 0.05, -0.02, 8) } }
      fan(T, m, 13.0, 13.9, (b - a) / 2 - 0.1, -0.12, 7) }
    for (const x of PX) { block(stone, T, x - 0.1, x + 0.1, 12.85, 14.0, -0.25, 0.02, ''); if (detail) bud(iron, T, x, 14.02, 0.1, 0.1, -0.1) }
    for (const s of [0, 3]) { const F = s ? SR : SL; block(stone, F, 0, TD - 0.05, 12.85, 13.3, -0.2, 0, 'lr') }
    // two columns carry the balcony of the top window
    for (const x of [1.55, 3.14]) { const p = xy(T, x, -0.14), n = detail ? 8 : 4, r = (a: number, z: number): V3[] => Array.from({ length: n }, (_, k) => [p[0] + a * Math.cos(((k + 0.5) * 2 * Math.PI) / n), p[1] + a * Math.sin(((k + 0.5) * 2 * Math.PI) / n), z] as V3); stone.loft((detail ? [[0.13, 12.88], [0.1, 13.2], [0.1, 15.1], [0.15, 15.2], [0.17, 15.36], [0.17, 15.56]] : [[0.14, 12.88], [0.14, 15.56]]).map(([a, z]) => r(a, z))); if (detail) for (let k = 0; k < 3; k++) { const G = span([p[0] - 0.1, p[1]], [p[0] + 0.1, p[1]]).F; bud(k % 2 ? ochre : blue, G, 0.02 + k * 0.08, 15.28, 0.08, 0.2) } }
    const deck: UZ[] = [[1.34, 0], [1.34, -1.05], [3.35, -1.05], [3.35, 0]]
    belt(stone, deck, detail ? [[-0.06, 15.54], [0, 15.58], [0, 15.72], [0.07, 15.78], [0.07, 15.85]] : [[0, 15.54], [0.05, 15.85]], 'tb'); if (detail) for (let i = 0; i < 9; i++) bud(blue, FR, 1.5 + i * 0.21, 15.65, 0.03, 0.03, 1.05, 4)
    rail(deck.map(([x, y]) => [x + (x < 2 ? 0.05 : -0.05), y < 0 ? y + 0.05 : y] as UZ), 15.85, 0.85)
    open(FR, box(1.72, 2.98, 12.98, 15.0))
  }

  // ---- first-floor balconies: the long one round the bend, two on the lane; ruffled edges
  { const s = (k: number): UZ[] => { const e: UZ[] = [xy(FL, 1.92, 0), xy(FL, 1.95, 0.5), xy(FL, 2.35, 0.82), xy(FL, 3.4, 0.86), xy(FL, 4.6, 0.88), [-0.19, -0.9], [1.2, -0.92], [2.4, -0.94], [3.6, -0.94], [4.8, -0.94], [6.2, -0.92], [7.4, -0.86], [7.92, -0.55], [8.02, 0]]; return k ? e : e }
    const sag = (i: number) => -0.04 * (1 - Math.cos(i * 2.4))
    const slab = (p: UZ[]) => { belt(stone, p, detail ? [[-0.5, 3.5], [-0.14, 3.6], [-0.02, 3.72], [0.06, 3.78], [0.03, 3.88], [0.05, 3.95], [0, 4.0]] : [[-0.4, 3.5], [0, 3.75], [0, 4.0]], 'tb', detail ? sag : undefined); rail(grow(p, -0.06), 3.96, 0.92) }
    slab(s(0)); curl(FL, 1.95, 4.6, 0.4); curl(FR, 7.98, 4.6, 0.42)
    for (const [u, hw] of [[-LC, 0.98], [-6.1, 1.12]]) slab(([[-1, 0], [-0.97, 0.5], [-0.65, 0.84], [0, 0.9], [0.65, 0.84], [0.97, 0.5], [1, 0]] as UZ[]).map(([a, d]) => xy(FW, u + a * hw, d))) }

  // ---- the corner: three doors with peaked balconies, the monogram, the stepped parapet
  const seg = (h: number, z0: number, z1: number): UZ[] => [[-h, z0], [h, z0], [h, z1 - 0.2], [h * 0.5, z1 - 0.04], [0, z1], [-h * 0.5, z1 - 0.04], [-h, z1 - 0.2]]
  for (const [z0, z1] of [[10.75, 13.1], [13.72, 15.86], [16.55, 18.3]]) (z1 > 18 ? open : shut)(FC, z1 > 18 ? box(-0.5, 0.5, z0, z1) : seg(0.6, z0, z1))
  if (detail) for (const z of [13.1, 15.86]) for (const [a, b] of [[-0.85, -0.65], [-0.35, -0.28], [0.35, 0.28], [0.85, 0.65]]) bar(stone, FC, [[b, z - 0.06], [a, z + 0.42]], 0.05, 0, 0.06)
  field(FC, box(0.88, 1.36, 11.0, 15.0), null, pale(0.12, 0.35, 0.08, 11)); field(FC, box(-1.36, -0.88, 11.0, 15.0), null, pale(0.06, 0.05, 0.02, 11))
  { const c = read('c1', -1.3, 1.3, 16.3, 19.55); field(FC, box(-1.36, -1.02, 16.9, 18.45), null, c); field(FC, box(1.02, 1.36, 16.9, 18.45), null, c); field(FC, [[-1.36, 18.55], [1.36, 18.55], [1.36, 19.5], [0.9, 19.5], [0.9, 20.25], [-0.9, 20.25], [-0.9, 19.5], [-1.36, 19.5]], [box(-1.36, 1.36, 18.55, 19.5), box(-0.9, 0.9, 19.5, 20.25)], c); for (const s of [-1, 1]) stud(FC, s * 1.19, 17.4) }
  plate(stone, FC, detail ? [[-0.3, 19.65], [-0.26, 19.3], [0, 19.1], [0.26, 19.3], [0.3, 19.65], [0, 19.82]] : [[-0.32, 19.6], [0, 19.1], [0.32, 19.6], [0, 19.82]], IN, 0.08); if (detail) for (const q of [[[-0.12, 19.25], [-0.12, 19.65], [0.02, 19.68]], [[-0.12, 19.48], [0.0, 19.48]], [[0.04, 19.25], [0.04, 19.6], [0.16, 19.56], [0.15, 19.44], [0.05, 19.42], [0.17, 19.26]]] as UZ[][]) bar(stone, FC, q, 0.05, 0.06, 0.14)
  { const bow = (hw: number, D: number, z: number, rise: number, h: number, wide: boolean) => { const n = detail ? 8 : 4, e: UZ[] = Array.from({ length: n + 1 }, (_, i) => { const t = -1 + (2 * i) / n; return [hw * t, D * (1 - Math.abs(t) ** 2.4) + 0.001] as UZ }), P = e.map(([a, d]) => xy(FC, a, d)), lift = (i: number) => { const t = Math.abs(-1 + (2 * i) / n); return rise * (0.5 + 0.5 * Math.cos(Math.PI * Math.min(1, t * 1.15))) - rise }
      belt(stone, P, detail ? [[-0.3, z - 0.42], [-0.08, z - 0.24], [0.04, z - 0.14], [0.04, z]] : [[-0.2, z - 0.36], [0, z]], 'tb', lift); rail(grow(P, -0.05), z, h, lift)
      if (detail) { course(stone, FC, -0.1, 0.1, [[0, z - 1.0], [0.12, z - 0.8], [D * 0.6, z - 0.3], [D * 0.7, z - 0.16], [0, z - 0.16]], true); for (const u of [-hw * 0.5, 0, hw * 0.5]) bud(ochre, FC, u, z - 0.42 - (u ? rise * 0.4 : 0), 0.11, 0.16, D * (u ? 0.42 : 0.66)) } else course(stone, FC, -0.12, 0.12, [[0, z - 0.95], [D * 0.65, z - 0.3], [0, z - 0.25]], true); void wide }
    bow(1.42, 0.95, 16.55, 0.75, 0.9, true); bow(0.8, 0.62, 13.72, 0.32, 0.9, false); if (detail) rail([xy(FC, -0.6, 0.08), xy(FC, 0, 0.3), xy(FC, 0.6, 0.08)], 10.75, 0.8, (i) => (i === 1 ? 0.2 : 0)) }
  rim(FC, box(-1.06, 1.06, TOP, 20.4), -0.3)
  block(stone, FC, -1.12, 1.12, 20.36, 20.5, -0.36, 0.1, '')

  // ---- the corner tribune: a scalloped shell, barred ovals, tall lights, a wavy stone edge, a glazed lantern storey
  { const hex: UZ[] = [[-0.62, 0.88], [-0.95, 1.82], [-0.46, 2.52], [0.46, 2.52], [0.95, 1.82], [0.62, 0.88]], at = (k: number, g = 0): UZ[] => { const p = hex.map(([u, d]): UZ => xy(FC, u * k, 1.0 + (d - 1.0) * k)); return g ? grow(p, g) : p }, P = at(1)
    const R = (detail ? [[0.32, 2.35], [0.42, 2.62], [0.6, 2.95], [0.62, 3.1], [0.86, 3.4], [1.03, 3.72]] : [[0.32, 2.35], [0.62, 3.0], [1.03, 3.75]]).map(([k, z]) => at(k).map(([x, y]): V3 => [x, y, z])); for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j < 5; j++) stone.quad(R[i][j], R[i][j + 1], R[i + 1][j + 1], R[i + 1][j]); fill(stone, (q) => [q[0], q[1], 2.35], R[0].map((v): UZ => [v[0], v[1]]), [], false)
    const E = at(1.03), frill = (i: number) => (detail ? 0 : i * 0); belt(stone, E, detail ? [[0, 3.72], [0.09, 3.8], [0.03, 3.88], [0.07, 3.96], [-0.04, 4.06]] : [[0, 3.75], [0.07, 3.85], [-0.04, 4.06]], '', frill)
    if (detail) for (let i = 0; i < 5; i++) { const { F, L } = span(E[i], E[i + 1]); const n = Math.round(L / 0.19); for (let k = 0; k < n; k++) { const u = ((k + 0.5) * L) / n; bar(stone, F, [[u - 0.03, 3.76], [u + 0.02, 3.97]], 0.08, 0, 0.13 + 0.03 * (k % 3)) } }
    for (let i = 0; i < 5; i++) {
      const { F, L } = span(P[i], P[i + 1]), m = L / 2, win = i > 0 && i < 4, hs: UZ[][] = [], cut = (o: UZ[], b: number) => { const c = area(o) > 0 ? o : [...o].reverse(); hs.push(c); reveal(stone, F, [...c].reverse(), 0, b); fill(glass, (q) => F(q[0], q[1], b), c) }
      const [a, b] = win ? [0.13, L - 0.13] : [0.16, L - 0.16], c = (a + b) / 2, hw = (b - a) / 2
      if (win) { cut(disc(c, 4.53, 0.3, detail ? 12 : 6, (hw * 0.98) / 0.3), -0.14); if (detail) { for (let k = -2; k <= 2; k++) bar(iron, F, [[c + k * hw * 0.32, 4.3 - 0.0], [c + k * hw * 0.32, 4.76]], 0.03, -0.12, -0.07); block(iron, F, c - hw * 0.94, c + hw * 0.94, 4.44, 4.64, -0.14, -0.05, 'b'); block(tile, F, c - hw * 0.92, c + hw * 0.92, 4.475, 4.605, -0.06, 0.02, 'b'); for (let k = -2; k <= 2; k++) bud(k % 2 ? green : ochre, F, c + k * hw * 0.35, 4.54, 0.05, 0.02, 0.02, 4) } else block(tile, F, c - hw * 0.8, c + hw * 0.8, 4.44, 4.62, -0.14, -0.03, 'b') }
      if (win) { cut(box(a, b, 4.98, 6.52), -0.12); const B = (p: UZ[], w: number) => bar(tile, F, p, detail ? w : w * 1.5, -0.12, -0.05, false, detail); B([[c, 4.98], [c, 6.52]], 0.09); B([[a + 0.03, 4.98], [a + 0.03, 6.52]], 0.06); B([[b - 0.03, 4.98], [b - 0.03, 6.52]], 0.06); if (detail) for (const z of [5.02, 5.3, 6.2, 6.48]) B([[a, z], [b, z]], 0.05) }
      cut([[a - 0.05, 7.9], [a, 7.45], [c - hw * 0.35, 7.0], [c + hw * 0.35, 7.0], [b, 7.45], [b + 0.05, 7.9]], -0.12)
      if (detail) { bar(iron, F, [[c, 7.0], [c, 7.9]], 0.04, -0.12, -0.07); bar(iron, F, [[a, 7.5], [b, 7.5]], 0.04, -0.12, -0.07) }
      fill(stone, (q) => F(q[0], q[1], 0), [[0, 4.04], [L, 4.04], [L, 7.96], [0, 7.96]], hs)
      // the wavy lip
      const lip: UZ[] = detail ? [[0, 6.58], [L * 0.2, 6.68], [m, 6.62], [L * 0.8, 6.68], [L, 6.58], [L, 6.72], [L * 0.75, 6.85], [m, 6.8], [L * 0.25, 6.85], [0, 6.72]] : [[0, 6.58], [L, 6.58], [L, 6.78], [0, 6.78]]; plate(stone, F, lip, 0, 0.12)
      // the lantern: frames in green over glass
      rect(glass, F, 0, L, 7.96, 9.36, -0.1); const B = (p: UZ[], w: number, q = green) => bar(q, F, p, w, -0.1, 0.0, false, detail)
      block(stone, F, 0, L, 7.9, 7.97, -0.1, 0.03, 'b'); for (const u of [0.05, c, L - 0.05]) B([[u, 7.96], [u, 9.36]], detail || u !== c ? 0.09 : 0.12); for (const z of detail ? [8.02, 8.55, 8.7, 9.3] : [8.62]) B([[0, z], [L, z]], z === 8.62 ? 0.2 : 0.08)
    }
    // the metal hood with its broad drooping edge
    belt(iron, P, detail ? [[-0.12, 9.34], [0.08, 9.36], [0.2, 9.42], [0.12, 9.84], [-0.05, 9.9]] : [[-0.12, 9.34], [0.2, 9.42], [0.1, 9.88]], 'b')
    { const r = grow(P, detail ? -0.05 : 0.1), z = detail ? 9.9 : 9.88, b0 = xy(FC, -0.55, 0.0), b1 = xy(FC, 0.55, 0), h = 10.55, v = (q: UZ, y: number): V3 => [q[0], q[1], y]; flat(iron, [v(r[0], z), v(r[1], z), v(b0, h)]); flat(iron, [v(r[1], z), v(r[2], z), v(b0, h)]); flat(iron, [v(r[2], z), v(r[3], z), v(b1, h), v(b0, h)]); flat(iron, [v(r[3], z), v(r[4], z), v(b1, h)]); flat(iron, [v(r[4], z), v(r[5], z), v(b1, h)]); }
    // flowers down the lower edges, twisted iron with a lizard down the upper ones
    for (let i = 1; i < 5; i++) { const q = P[i], n = norms(P)[i], F: Face = (u, z, d) => [q[0] - n[1] * u + n[0] * d, q[1] + n[0] * u + n[1] * d, z]
      if (!detail) { bud(green, F, 0, 4.35, 0.2, 0.16); rod(iron, [F(0, 9.4, 0.12), F(0, 6.3, 0.16)], 0.07, 3); continue }
      ;[[0, 4.92, 0.09, 0], [0.02, 4.72, 0.08, 1], [-0.05, 4.6, 0.1, 2], [0.06, 4.5, 0.1, 0], [-0.04, 4.38, 0.12, 2], [0.07, 4.27, 0.11, 1], [-0.07, 4.17, 0.1, 0], [0.02, 4.06, 0.1, 2]].forEach(([u, z, r, k]) => bud([green, blue, ochre][k], F, u, z, r, r * 0.75))
      const tw = Array.from({ length: 12 }, (_, k): V3 => F(0.045 * Math.sin(k * 1.7), 9.4 - k * 0.276, 0.13 + 0.04 * Math.cos(k * 1.7))); rod(iron, tw, 0.035); for (const z of [8.6, 7.6, 6.95]) rod(iron, [F(0, z, -0.03), F(0, z, 0.16)], 0.03)
      rod(iron, [F(0, 6.36, 0.17), F(0.08, 6.25, 0.2), F(0.2, 6.3, 0.22), F(0.3, 6.38, 0.2)], 0.05, 4); rod(iron, [F(0.02, 6.2, 0.2), F(0.12, 6.27, 0.2), F(0.1, 6.4, 0.22)], 0.03) }
  }

  // ---- the ground floor
  const key = (u: number, h = 0.3, z0 = 0.78): UZ[] => { const r: UZ[] = detail ? [[h * 1.05, 2.14], [h * 1.1, 2.36], [h * 0.85, 2.6], [h * 0.4, 2.82]] : [[h * 1.1, 2.3]]; return [[u - h * 0.86, z0], [u + h * 0.86, z0], [u + h * 0.86, 2.04], ...r.map(([a, z]) => [u + a, z] as UZ), [u, 2.98], ...[...r].reverse().map(([a, z]) => [u - a, z] as UZ), [u - h * 0.86, 2.04]] }
  const arch = (u: number, h: number, z1: number): UZ[] => { const n = detail ? 12 : 4; return [[u - h * 0.92, 0.06], [u + h * 0.92, 0.06], [u + h * 0.92, 1.95], ...Array.from({ length: n + 1 }, (_, i) => { const t = (i * Math.PI) / n; return [u + h * Math.cos(t), 2.1 + (z1 - 2.1) * Math.sin(t)] as UZ }), [u - h * 0.92, 1.95]] }
  const sash = (F: Face, u: number, z0: number) => { if (detail) { bar(iron, F, [[u - 0.27, 2.05], [u + 0.27, 2.05]], 0.05, -0.22, -0.16); for (const q of [[[u - 0.25, 2.2], [u - 0.1, 2.32], [u + 0.1, 2.32], [u + 0.25, 2.2]], [[u - 0.1, 2.32], [u - 0.12, 2.55], [u, 2.65], [u + 0.12, 2.55], [u + 0.1, 2.32]], [[u, 2.65], [u, 2.95]]] as UZ[][]) bar(iron, F, q, 0.03, -0.22, -0.17) } block(stone, F, u - 0.36, u + 0.36, z0 - 0.12, z0, 0, 0.1) }
  const portal = (F: Face, u: number, h: number, z1: number, board: boolean) => { cutout(F, arch(u, h, z1), -0.3, glass); const w = detail ? 0.06 : 0.1; for (const s of [-1, 1]) bar(iron, F, [[u + s * h * 0.45, 0.06], [u + s * h * 0.45, z1 - 0.25]], w, -0.3, -0.2, false, detail); bar(iron, F, detail ? [[u - h * 0.95, 2.2], [u - h * 0.45, 2.36], [u, 2.46], [u + h * 0.45, 2.36], [u + h * 0.95, 2.2]] : [[u - h * 0.95, 2.25], [u, 2.42], [u + h * 0.95, 2.25]], w * 1.3, -0.3, -0.19, false, detail); if (board) for (const s of [-1, 1]) block(iron, F, u + s * h * 0.68 - h * 0.2, u + s * h * 0.68 + h * 0.2, 0.06, 0.75, -0.3, -0.2) }
  for (const [F, s] of [[FL, 1], [FW, -1]] as [Face, number][]) { cutout(F, key(s * 0.66), -0.22, glass); sash(F, s * 0.66, 0.78); portal(F, s * 2.88, 1.45, 3.2, s < 0) }
  cutout(FR, key(0.42), -0.22, glass); sash(FR, 0.42, 0.78)
  portal(FW, -6.15, 1.3, 3.15, true); cutout(FW, key(-8.05), -0.22, glass); sash(FW, -8.05, 0.78); portal(FW, -9.7, 0.95, 3.0, false); cutout(FW, box(-12.0, -11.1, 0.06, 2.75), -0.25, iron)
  // piers: a moulded base and capital, a carved flower over each
  const pier = (F: Face, a: number, b: number) => { course(stone, F, a, b, detail ? [[0, 0], [0.1, 0], [0.1, 0.5], [0.05, 0.62], [0.05, 0.7], [0, 0.76]] : [[0, 0], [0.1, 0], [0.1, 0.6], [0, 0.7]], true); if (detail) course(stone, F, a + 0.01, b - 0.01, [[0, 1.98], [0.07, 2.04], [0.07, 2.1], [0, 2.16]], true); if (detail && b - a > 0.2) bud(stone, F, (a + b) / 2, 2.38, Math.min(0.16, (b - a) / 2), 0.09, 0, 8) }
  pier(FL, 1.02, 1.5); pier(FL, 4.28, 4.94); pier(FW, -1.5, -1.02); pier(FW, -4.88, -4.28); pier(FW, -7.68, -7.42); pier(FW, -8.75, -8.42); pier(FW, -11.02, -10.65); pier(FR, 0.72, 0.92)
  // the smooth rusticated strip beside the shop
  if (detail) for (let i = 0; i < 9; i++) block(stone, FR, 0.98, 1.6, 0.05 + i * 0.4, 0.42 + i * 0.4, 0, 0.07); else block(stone, FR, 0.98, 1.6, 0.02, 3.5, 0, 0.07)
  // the shop front: green iron columns, big panes, granite feet with a hollow curve
  cutout(FR, box(1.7, 8.02, 0.06, 3.42), -0.4, glass); block(iron, FR, 1.7, 8.02, 3.02, 3.42, -0.4, 0.05, 'btlr'); block(iron, FR, 1.7, 8.02, 0.06, 0.42, -0.4, -0.22, 'bulr')
  for (const u of [1.82, 2.5, 4.35, 4.95, 7.0, 7.9]) { block(green, FR, u - 0.08, u + 0.08, 0.42, 3.02, -0.4, -0.2, 'btu'); if (detail) { course(green, FR, u - 0.12, u + 0.12, [[-0.21, 2.78], [-0.1, 2.9], [-0.1, 3.02]], true); course(green, FR, u - 0.11, u + 0.11, [[-0.21, 0.42], [-0.13, 0.42], [-0.13, 0.75], [-0.21, 0.82]], true) } }
  for (const [u, s] of [[1.62, 1], [4.98, -1], [8.16, -1]] as UZ[]) plate(stone, FR, (detail ? [[0, 0], [1.0, 0], [0.98, 0.26], [0.62, 0.32], [0.38, 0.55], [0.3, 0.92], [0, 0.94]] : [[0, 0], [1.0, 0], [0.98, 0.26], [0.42, 0.45], [0.3, 0.92], [0, 0.94]]).map(([x, z]) => [u + s * x, z] as UZ), -0.22, 0.3, true)

  // ---- the walls themselves; behind the corner tribune the corner is only blunted, above it is cut back
  const Z4 = 9.6, NIP = 0.3, low = (o: UZ[]) => Math.max(...o.map((q) => q[1])) < Z4
  const skin = (F: Face, u0: number, u1: number, z0: number, z1: number, hs: UZ[][]) => fill(stone, (q) => F(q[0], q[1], 0), box(u0, u1, z0, z1), hs)
  const H = (F: Face, l: boolean) => holes.get(F)!.filter((o) => low(o) === l)
  skin(FR, 0, RL, 0, Z4, H(FR, true)); fill(stone, (q) => FR(q[0], q[1], 0), [[0, Z4], [RL, Z4], [RL, TOP], [3.5, TOP], [3.2, 20.1], [1.45, 20.1], [1.15, TOP], [0, TOP]], H(FR, false)); skin(FL, NIP, LL, 0, Z4, H(FL, true)); skin(FL, CUT, LL, Z4, TOP, H(FL, false)); skin(FW, -WL, -NIP, 0, Z4, H(FW, true)); skin(FW, -WL, -CUT, Z4, TOP, H(FW, false))
  { const o = H(FC, false); fill(stone, (q) => FC(q[0], q[1], 0), [[-CH, 10.3], [CH, 10.3], [CH, TOP], [1.06, TOP], [1.06, 20.4], [-1.06, 20.4], [-1.06, TOP], [-CH, TOP]], o) }
  { const a = xy(FW, -NIP, 0), b = xy(FL, NIP, 0), c = xy(FL, CUT, 0), d = xy(FW, -CUT, 0), { F, L } = span(a, b); rect(stone, F, 0, L, 0, Z4, 0); course(stone, F, -0.04, L + 0.04, [[0, 0], [0.1, 0], [0.1, 0.6], [0, 0.76]], true); flat(stone, [[...a, Z4], [...b, Z4], [...c, 10.3], [...d, 10.3]] as V3[]); stone.tri([...b, Z4], [...c, Z4], [...c, 10.3]); stone.tri([...d, Z4], [...a, Z4], [...d, 10.3]) }

  // ---- coping, party walls, the terrace and the rooms on it
  const front: UZ[] = [xy(FW, -WL, 0), xy(FW, -CUT, 0), xy(FL, CUT, 0), [0, 0], [RL, 0]], back: UZ[] = [[RL, 0], [8.28, 3.38], [8.29, 4.04], [9.98, 8.04], [10.24, 8.68], [9.54, 9.07], [4.6, 11.92], [4.48, 11.7], front[0]]
  // the coping keeps off both neighbours: its ends are cut square at the party walls
  const cop = (path: UZ[], prof: UZ[]) => belt(stone, path, prof, 'e')
  cop(front, detail ? [[0, TOP - 0.1], [0.1, TOP - 0.05], [0.15, TOP], [0.15, TOP + 0.08], [-0.3, TOP + 0.08], [-0.3, ROOF - 0.05], [0, ROOF - 0.05]] : [[0, TOP - 0.1], [0.14, TOP], [0.14, TOP + 0.08], [-0.3, TOP + 0.08], [-0.3, ROOF - 0.05]])
  for (let i = 0; i + 1 < back.length; i++) { const a = back[i], b = back[i + 1]; stone.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], TOP - 0.3], [a[0], a[1], TOP - 0.3]) }
  belt(stone, back, [[0, TOP - 0.3], [-0.22, TOP - 0.3], [-0.22, ROOF - 0.05]])
  fill(stone, (q) => [q[0], q[1], ROOF], [...front, ...back.slice(1, -1)])
  const room = (o: UZ[], z: number, over: number) => { o.forEach((a, i) => { const b = o[(i + 1) % o.length]; stone.quad([a[0], a[1], ROOF], [b[0], b[1], ROOF], [b[0], b[1], z], [a[0], a[1], z]) }); const n = norms(o, true), g = o.map((q, i): UZ => [q[0] + n[i][0] * over, q[1] + n[i][1] * over]); fill(stone, (q) => [q[0], q[1], z], g, [], false); fill(stone, (q) => [q[0], q[1], z + 0.16], g); g.forEach((a, i) => { const b = g[(i + 1) % g.length]; stone.quad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + 0.16], [a[0], a[1], z + 0.16]) }) }
  room([[2.3, 9.2], [6.7, 6.9], [8.3, 9.45], [4.75, 11.45], [3.6, 11.6]], 21.3, 0.12); room([[2.3, 4.0], [4.0, 3.2], [4.9, 5.0], [3.2, 5.8]], 21.1, 0.1)

  const parts = { stone, tile, blue, green, iron, glass, ochre }
  // stored y-up: x, height, -y; the foot of every wall goes down to the ground
  for (const p of Object.values(parts)) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 1] = p.pos[i + 1] < 0.001 ? 0 : p.pos[i + 1] + LIFT; p.pos[i + 2] += ANCHOR[1] }
  return parts
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-can-forteza-rey', `mallorca-can-forteza-rey${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: finish('pale-render', 0xe9d3b8) }, { part: p.tile, material: finish('white-tile', 0xf3ece0) }, { part: p.blue, material: finish('blue-tile', 0x7c99c8) },
      { part: p.green, material: finish('green-tile', 0x6ea88b) }, { part: p.iron, material: finish('wrought-iron', 0x57534f) }, { part: p.glass, material: PALETTE.window },
      ...(detail ? [{ part: p.ochre, material: finish('ochre-tile', 0xe2c8a6) }] : []),
    ], detail ? 39500 : 8000, detail ? 1490000 : 248000, close)
  }
}
