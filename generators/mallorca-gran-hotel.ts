/**
 * Gran Hotel, Placa Weyler, Palma (CaixaForum Palma): Lluis Domenech i Montaner's Modernista hotel. Two ochre
 * street fronts with an arcade, carved balconies, glazed bays, blue tile pictures in the attic, crested
 * gables, and a round bay under a tower with the lettering GRAN HOTEL on the cut-off street corner.
 *
 * Frame: -y is the south front (Placa Weyler), -x the west front, the tower between them; bearing -2.69.
 * PARTY WALLS, plain: the east end (toothing stones left for the neighbour) and the north and back sides.
 * Helpers and stone colour come from mallorca-llotja.ts: merge that file first.
 *
 * SOURCES
 * - OSM way/73043459 (ODbL): outline.
 * - Cadastre 0005512DD7800E (Direccion General del Catastro, INSPIRE building parts): plan, storeys, courts, annex.
 *   http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx
 * - PNOA aerial (CC BY 4.0 scne.es): roofs, skylights, courts. https://www.ign.es/wms-inspire/pnoa-ma
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>). Solved with a camera:
 *   "098 CaixaForum Palma, antic Grand Hotel, pl. Weyler 3 (Palma).jpg" and "106 ... facana sud.jpg": Enric, CC BY-SA 4.0
 *   "Palma, Gran Hotel, 2013-08 CN-01.jpg": kaʁstn Disk/Cat, CC BY-SA 3.0 de
 *   Others: "099", "100", "101", "102", "103", "105", "107", "182" and "185" of the same series by Enric (182 and 185 at
 *   night), CC BY-SA 4.0; "Palma, Gran Hotel, 2013-08 CN-02" to "CN-05.jpg": kaʁstn Disk/Cat, CC BY-SA 3.0 de;
 *   "PALMA de MALLORCA, AB-108.jpg", "AB-142.jpg": Antekbojar, CC0;
 *   "Caixa Forum Palma 2019-10-28.jpg", "... 2.jpg": Z thomas, CC BY-SA 4.0;
 *   "Facana del Gran Hotel de Mallorca (AFCEC VIDAL DV 011-00517).jpeg": Vidal, public domain (the front when new)
 * - Looked at only, not used for shape: "Palma Mallorca 2008 61.JPG" to "66.JPG" (GPL).
 * - Architect (work list, 1903): https://ca.wikipedia.org/wiki/Llu%C3%ADs_Dom%C3%A8nech_i_Montaner; sculptor: https://ca.wikipedia.org/wiki/Alfons_Juyol_i_Bachs (carving),
 *   https://ca.wikipedia.org/wiki/Joan_Alsina_i_Ar%C3%BAs (directed the works for Domenech).
 *
 * NUMBERS (heights in the code are over a datum 0.75 m above the pavement at the portal)
 * - Measured from the three solved photos against the outline: bays every 6.39 m, storeys of 4.0 m, all openings,
 *   balconies, cornice, gables and tower on the two street fronts; the lettering was traced from the photos.
 * - Estimated: the ground floor of the west front beyond 14 m from the corner (an orange house and trees hide it), depth
 *   of the arcade, heights of the back wings (cadastre storeys), the slope of the tower roof.
 * - Invented: the shutters' places on the annex front and the walls in the courts, seen only from the air.
 *
 * LEFT OUT OR SIMPLER: the carving is blocks, buds and gems instead of figures and leaves; the tile pictures keep only
 * their big fields; banners, awnings and signs of the tenant.
 */
import earcut from 'earcut'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { MARES, bar, block, course, face, figure, flat, gon, opening, pane, pierced, rect, reveal, ring, write, ROBE, ROBE_LOW, type Face, type UZ } from './mallorca-llotja'
import { Pen, strokes } from './lettering'

type P2 = [number, number]
const LIFT = 1.25 // z = 0 below is 0.75 m over the pavement at the portal, which the map's terrain draws at y = 0.5
const A = (2.69 * Math.PI) / 180, CORNER: P2 = [-13.46, -16.42] // metres east and north of 2.6501, 39.5718
/** From metres east and north to the building's own frame: x along the south front from the (cut-off) street corner. */
const loc = (e: number, n: number): P2 => { const x = e - CORNER[0], y = n - CORNER[1]; return [x * Math.cos(A) + y * Math.sin(A), y * Math.cos(A) - x * Math.sin(A)] }
const ANCHOR = loc(-0.16, 1.24)
const EAST = 20.4, NORTH = 33.8, CUT = 1.684
const W: P2 = [-0.1468, 0.9892], T: P2 = [-0.6531, -0.7572] // along the west front; outward from the corner tower

/** The path of a balcony's edge in plan: [along the wall, out from it], left to right. */
const bay = (c: number, h: number, D: number, r: number, n: number): UZ[] => {
  if (!n) return [[c - h, 0], [c - h + r * 0.8, D], [c + h - r * 0.8, D], [c + h, 0]]
  const o: UZ[] = [[c - h, 0]]
  for (let i = 0; i <= n; i++) { const t = (i / n) * (Math.PI / 2); o.push([c - h + r - r * Math.cos(t), D - r + r * Math.sin(t)]) }
  return [...o, ...[...o].reverse().map(([u, d]) => [2 * c - u, d] as UZ)]
}
/** The same path moved outward by k; its ends slide along the wall. */
const grow = (p: UZ[], k: number): UZ[] => p.map((q, i) => {
  const dir = (a: UZ, b: UZ): UZ => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  const e = p.length - 1
  if (i === 0 || i === e) { const t = i ? dir(p[e - 1], p[e]) : dir(p[0], p[1]); return [q[0] - k / (t[1] || 1), q[1]] }
  const a = dir(p[i - 1], q), b = dir(q, p[i + 1]), m: UZ = [-a[1] - b[1], a[0] + b[0]], l = Math.hypot(...m), s = k / Math.max(0.4, (m[0] * -a[1] + m[1] * a[0]) / l)
  return [q[0] + (m[0] / l) * s, q[1] + (m[1] / l) * s]
})

export function build(detail: boolean) {
  const stone = new Part(), ochre = new Part(), blue = new Part(), glass = new Part(), dark = new Part(), sky = new Part()
  const seg = detail ? 6 : 3, N0 = detail ? 2 : 0
  const FS = face([0, -1], 0), FW = face([-W[1], W[0]], 0) // on the west front u is minus the distance from the corner
  const FT = face(T, -1.1, 0.22 * -T[1], 0.22 * T[0]) // the corner tower's front

  const wall = (a: P2, b: P2, z0: number, z1: number) => stone.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  const floor = (p: Part, r: P2[], z: number) => { const t = earcut(r.flat()); for (let i = 0; i < t.length; i += 3) { const [a, b, c] = [r[t[i]], r[t[i + 1]], r[t[i + 2]]], up = (b[0] - a[0]) * (c[1] - a[1]) > (b[1] - a[1]) * (c[0] - a[0]); const v = (q: P2): V3 => [q[0], q[1], z]; if (up) p.tri(v(a), v(b), v(c)); else p.tri(v(a), v(c), v(b)) } }
  const box = (x0: number, x1: number, z0: number, z1: number): UZ[] => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]
  /** A shape standing out of a wall: outline counter-clockwise from outside, seen whole from its first point. */
  const plate = (p: Part, F: Face, o: UZ[], a: number, b: number) => {
    const area = o.reduce((s, q, i) => { const r = o[(i + 1) % o.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0), c = area > 0 ? o : [...o].reverse()
    const t = earcut(c.flat()); for (let i = 0; i < t.length; i += 3) { const [x, y, z] = [c[t[i]], c[t[i + 1]], c[t[i + 2]]], ccw = (y[0] - x[0]) * (z[1] - x[1]) > (y[1] - x[1]) * (z[0] - x[0]), v = (q: UZ) => F(q[0], q[1], b); if (ccw) p.tri(v(x), v(y), v(z)); else p.tri(v(x), v(z), v(y)) }
    c.forEach((q, i) => { const r = c[(i + 1) % c.length]; p.quad(F(q[0], q[1], a), F(r[0], r[1], a), F(r[0], r[1], b), F(q[0], q[1], b)) })
  }
  const disc = (u: number, z: number, r: number, n: number, s = 1): UZ[] => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) * 2 * Math.PI) / n; return [u + r * s * Math.cos(t), z + r * Math.sin(t)] as UZ })
  /** A carved flower: a low cone with a raised rim. */
  const rose = (F: Face, u: number, z: number, r: number, h: number, d = 0, n = 6) => {
    const o = disc(u, z, r, n), i = disc(u, z, r * 0.6, n), q = (a: UZ, e: number) => F(a[0], a[1], d + e)
    for (let k = 0; k < n; k++) { const j = (k + 1) % n; stone.quad(q(o[k], -0.02), q(o[j], -0.02), q(i[j], h), q(i[k], h)); stone.tri(q(i[k], h), q(i[j], h), q([u, z], h * 0.45)) }
  }
  /** A bud: a faceted boss of six sides. */
  const bud = (F: Face, u: number, z: number, r: number, h: number) => { const o = disc(u, z, r, 6); for (let k = 0; k < 6; k++) { const a = o[k], b = o[(k + 1) % 6]; stone.tri(F(a[0], a[1], -0.03), F(b[0], b[1], -0.03), F(u, z, h)) } }
  /** A pyramid-cut lozenge. */
  const gem = (F: Face, u: number, z: number, a: number, b: number, h: number, d = 0) => { const o: UZ[] = [[u - a, z], [u, z - b], [u + a, z], [u, z + b]]; o.forEach((q, i) => { const r = o[(i + 1) % 4]; stone.tri(F(q[0], q[1], d - 0.02), F(r[0], r[1], d - 0.02), F(u, z, d + h)) }) }
  const rod = (p: Part, path: V3[], w: number, n = 4, caps = n > 3) => {
    const rings = path.map((c, i) => {
      const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], t = b.map((v, k) => v - a[k]), L = Math.hypot(...t), f = t.map((v) => v / L), h = Math.hypot(f[0], f[1])
      const x = h > 0.05 ? [-f[1] / h, f[0] / h, 0] : [1, 0, 0], y = [f[1] * x[2] - f[2] * x[1], f[2] * x[0] - f[0] * x[2], f[0] * x[1] - f[1] * x[0]]
      return Array.from({ length: n }, (_, j) => { const s = ((j + 0.5) * 2 * Math.PI) / n; return c.map((v, k) => v + (x[k] * Math.cos(s) + y[k] * Math.sin(s)) * w * 0.7) as V3 })
    })
    p.loft(rings); if (caps) { p.cap(rings[0], false); p.cap(rings[rings.length - 1], true) }
  }
  /** Turned stone: rings [radius, height] about an upright axis. */
  const turn = (p: Part, at: V3, prof: [number, number][], n: number) => { const r = prof.map(([a, z]) => gon(at[0], at[1], a, z, n)); p.loft(r); p.cap(r[r.length - 1], true); if (detail) p.cap(r[0], false) }
  /** The front half of the same, for shafts that stand against a wall: k sides. */
  const half = (p: Part, F: Face, u: number, d: number, prof: [number, number][], k = 4) => { const at = (i: number, j: number): V3 => { const t = Math.PI - (j * Math.PI) / k, [r, z] = prof[i]; return F(u + r * Math.cos(t), z, d + r * Math.sin(t)) }; for (let i = 0; i + 1 < prof.length; i++) for (let j = 0; j < k; j++) p.quad(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)) }
  /** Mouldings carried round a balcony's edge: profile [out, z] from the bottom up. */
  const belt = (p: Part, F: Face, path: UZ[], prof: UZ[], caps = 'tb') => {
    const R = prof.map(([k, z]) => grow(path, k).map(([u, d]) => F(u, z, d)))
    for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < path.length; j++) p.quad(R[i][j], R[i][j + 1], R[i + 1][j + 1], R[i + 1][j])
    if (caps.includes('t')) flat(p, R[R.length - 1]); if (caps.includes('b')) flat(p, [...R[0]].reverse())
  }
  /** Points at even steps along a path. */
  const walk = (path: UZ[], step: number): { q: UZ; n: UZ }[] => {
    const L = path.slice(1).map((b, i) => Math.hypot(b[0] - path[i][0], b[1] - path[i][1])), sum = L.reduce((a, b) => a + b, 0), m = Math.max(1, Math.round(sum / step)), out: { q: UZ; n: UZ }[] = []
    for (let k = 0; k < m; k++) { let s = ((k + 0.5) * sum) / m, i = 0; while (s > L[i] && i < L.length - 1) s -= L[i++]; const a = path[i], b = path[i + 1], t: UZ = [(b[0] - a[0]) / L[i], (b[1] - a[1]) / L[i]]; out.push({ q: [a[0] + t[0] * s, a[1] + t[1] * s], n: [-t[1], t[0]] }) }
    return out
  }
  const facet = (F: Face, a: UZ, b: UZ): { G: Face; L: number } => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), c = (b[0] - a[0]) / L, s = (b[1] - a[1]) / L; return { L, G: (u, z, e) => F(a[0] + c * u - s * e, z, a[1] + s * u + c * e) } }

  /** An iron balcony: a moulded stone slab and a wrought railing with a row of flowers. */
  const iron = (F: Face, path: UZ[], z: number, h: number) => {
    belt(stone, F, path, detail ? [[-0.5, z - 0.62], [0, z - 0.24], [0, z]] : [[-0.4, z - 0.6], [0, z - 0.1]])
    const e = grow(path, 0.03), at = (q: UZ, zz: number) => F(q[0], zz, q[1])
    if (!detail) { // the rail as one bold band, and its corner posts
      for (let j = 0; j + 1 < e.length; j++) for (const [o, s] of [[e, 1], [e, -1]] as [UZ[], number][]) { const a = o[j], b = o[j + 1], q: V3[] = [at(a, z + h - 0.2), at(b, z + h - 0.2), at(b, z + h), at(a, z + h)]; flat(dark, s > 0 ? q : q.reverse()) }
      const m = e.length / 2; if (m < 6) for (const j of [1, e.length - 2]) { const q = e[j], x = 0.07, v = (a: number, zz: number) => at([q[0] + a, q[1]], zz); dark.quad(v(-x, z - 0.1), v(x, z - 0.1), v(x, z + h - 0.1), v(-x, z + h - 0.1)); dark.quad(v(x, z - 0.1), v(-x, z - 0.1), v(-x, z + h - 0.1), v(x, z + h - 0.1)) }
      return
    }
    rod(dark, e.map((q) => at(q, z + h)), 0.055, 3)
    for (const { q } of walk(e, 0.52)) rod(dark, [at(q, z - 0.02), at(q, z + h)], 0.035, 3)
    for (const { q, n } of walk(e, 0.76)) { const c = at([q[0] + n[0] * 0.07, q[1] + n[1] * 0.07], z + 0.3), v = (x: number, zz: number): V3 => at([q[0] + n[0] * (0.07 + x), q[1] + n[1] * (0.07 + x)], zz), t = (x: number): V3 => at([q[0] + n[0] * 0.07 + n[1] * x, q[1] + n[1] * 0.07 - n[0] * x], c[2]); const k = [t(-0.17), v(0.09, c[2]), t(0.17), v(-0.09, c[2])], u = v(0, c[2] + 0.15), d = v(0, c[2] - 0.15); for (let i = 0; i < 4; i++) { dark.tri(k[i], k[(i + 1) % 4], u); dark.tri(k[(i + 1) % 4], k[i], d) } }
  }
  /** A stone balcony: slab, and a parapet of carved flowers under a rail. */
  const parapet = (F: Face, path: UZ[], z0: number, z1: number, z2: number, under: UZ[] | null) => {
    if (!detail) belt(stone, F, path, [[-0.4, z0], [0, z0 + 0.3], [0, z2]])
    else {
      belt(stone, F, path, [...(under ?? [[-0.5, z0], [0, z0 + 0.28]] as UZ[]), [-0.06, z1], [-0.06, z2 - 0.12], [0.05, z2 - 0.1], [0.05, z2]], 'b')
      const o = grow(path, 0.05), i = grow(path, -0.24)
      for (let j = 0; j + 1 < path.length; j++) { stone.quad(F(o[j][0], z2, o[j][1]), F(o[j + 1][0], z2, o[j + 1][1]), F(i[j + 1][0], z2, i[j + 1][1]), F(i[j][0], z2, i[j][1])); stone.quad(F(i[j][0], z2, i[j][1]), F(i[j + 1][0], z2, i[j + 1][1]), F(i[j + 1][0], z1, i[j + 1][1]), F(i[j][0], z1, i[j][1])) }
      flat(stone, i.map(([u, d]) => F(u, z1, d)))
    }
    const m = (z1 + z2) / 2 - 0.05, H = z2 - z1
    for (const { q, n } of walk(grow(path, detail ? -0.06 : 0), detail ? 0.5 : 1.6)) { const G: Face = (u, z, d) => F(q[0] + n[1] * u + n[0] * d, z, q[1] - n[0] * u + n[1] * d); if (detail) bud(G, 0, m, H * 0.33, 0.15); else gem(G, 0, m, 0.6, H * 0.4, 0.13) }
  }

  let FX: Face | null = null // the wall whose holes are cut in the low model as well
  /** A wall with square holes in it; in the low model the windows are panels on it. */
  const holed = (F: Face, u0: number, u1: number, z0: number, z1: number, holes: { u: number; w: number; z0: number; z1: number }[]) => {
    if (!detail && F !== FX) { rect(stone, F, u0, u1, z0, z1, 0); return }
    const cols = [...new Set(holes.map((h) => h.u))].sort((a, b) => a - b); let at = u0
    for (const c of cols) {
      const hs = holes.filter((h) => h.u === c).sort((a, b) => a.z0 - b.z0), w = hs[0].w / 2; let z = z0
      rect(stone, F, at, c - w, z0, z1, 0)
      for (const h of hs) { if (h.z0 > z + 1e-6) rect(stone, F, c - w, c + w, z, h.z0, 0); z = h.z1 }
      if (z < z1 - 1e-6) rect(stone, F, c - w, c + w, z, z1, 0)
      at = c + w
    }
    rect(stone, F, at, u1, z0, z1, 0)
  }
  const cut = (F: Face, u0: number, u1: number, z0: number, z1: number, a: number, b: number) => reveal(stone, F, [[u0, z0], [u0, z1], [u1, z1], [u1, z0]], a, b)
  /** Closed slatted shutters deep in the wall, under a carved lintel on two scrolled brackets. */
  const shutter = (F: Face, u: number, w: number, z0: number, z1: number, head = true) => {
    const h = w / 2, d = -0.32
    if (!detail) { rect(dark, F, u - h, u + h, z0, z1, 0.06); if (head) course(stone, F, u - h - 0.2, u + h + 0.2, [[0, z1], [0.24, z1 + 0.12], [0, z1 + 0.5]], false); if (head) for (const s of [-1, 1]) { const x = u + s * (h + 0.2), t = [F(x, z1, 0), F(x, z1 + 0.12, 0.24), F(x, z1 + 0.5, 0)]; if (s > 0) stone.tri(t[0], t[2], t[1]); else stone.tri(t[0], t[1], t[2]) } return }
    cut(F, u - h, u + h, z0, z1, 0, d); rect(dark, F, u - h, u + h, z0, z1, d)
    if (detail) { bar(dark, F, [[u, z0], [u, z1]], 0.1, d, d + 0.09); }
    if (!head) return
    if (detail) {
      for (const s of [-1, 1]) course(stone, F, u + s * (h + 0.1) - 0.14, u + s * (h + 0.1) + 0.14, [[0, z1 - 0.22], [0.25, z1 + 0.05], [0, z1 + 0.6]], true)
      block(stone, F, u - h + 0.04, u + h - 0.04, z1 + 0.14, z1 + 0.52, 0, 0.1); for (const s of [-1, 1]) gem(F, u + s * 0.22, z1 + 0.33, 0.21, 0.16, 0.09, 0.1)
    }
  }
  /** The carved panel between two windows of a column, held by two twisted colonnettes. */
  const carved = (F: Face, u: number, z: number) => {
    if (!detail) { block(stone, F, u - 0.88, u + 0.88, z + 0.62, z + 2.16, 0, 0.22); return }
    block(stone, F, u - 0.66, u + 0.66, z + 0.62, z + 2.0, 0, 0.12); block(stone, F, u - 0.72, u + 0.72, z + 2.0, z + 2.16, 0, 0.26)
    for (const s of [-1, 1]) half(stone, F, u + s * 0.8, 0.1, [[0.01, z + 0.1], [0.06, z + 0.12], [0.18, z + 0.3], [0.1, z + 0.5], [0.11, z + 2.15], [0.19, z + 2.36], [0.01, z + 2.52]], 3)
    bar(stone, F, [[u - 0.54, z + 0.8], [u - 0.4, z + 1.25], [u, z + 1.45], [u + 0.4, z + 1.25], [u + 0.54, z + 0.8]], 0.1, 0.12, 0.24)
    gem(F, u, z + 0.98, 0.32, 0.27, 0.13, 0.12); for (const s of [-1, 0, 1]) bud((a, b, d) => F(a, b, d + 0.12), u + s * 0.42, z + 1.7 - 0.06 * Math.abs(s), 0.19, 0.12)
  }

  // ---- ceramics of the attic: the winged beasts, the eagle and the plant between them, traced from the photo of the corner arch
  const K = 321, px = (c: number, m: number) => ([x, y]: UZ): UZ => [c + (m * (x - 710)) / K, 18.08 + (915 - y) / K]
  const beast = (F: Face, c: number, m: number, d: number) => {
    const q = px(c, m), e = d + 0.07, P = (...o: UZ[]) => plate(blue, F, o.map(q), d, e)
    if (!detail) { { const o = ([[203, 555], [500, 560], [400, 660], [535, 765], [490, 905], [203, 905]] as UZ[]).map(q), v = (i: number) => F(o[i][0], o[i][1], e); for (const [x, y, z] of [[0, 1, 2], [0, 2, 5], [2, 3, 5], [3, 4, 5]]) if (m > 0) blue.tri(v(z), v(y), v(x)); else blue.tri(v(x), v(y), v(z)) } return }
    P([203, 553], [500, 558], [498, 585], [430, 612], [380, 662], [330, 640], [270, 700], [203, 690])
    P([255, 470], [330, 462], [380, 472], [330, 500], [352, 535], [300, 528], [275, 552], [235, 548])
    P([380, 662], [440, 710], [535, 762], [520, 790], [420, 745], [350, 680])
    P([203, 712], [380, 715], [350, 745], [280, 780], [262, 880], [300, 905], [203, 905])
    const [cx, cz] = q([415, 832]); bar(blue, F, disc(cx, cz, 0.29, 9), 0.15, d, e, true); plate(blue, F, disc(cx, cz, 0.1, 6), d, e)
  }
  const eagle = (F: Face, c: number, d: number) => {
    if (!detail) { const t = (...o: UZ[]) => { const v = o.map((x) => F(c + x[0], x[1], d + 0.07)); blue.tri(v[0], v[1], v[2]) }; t([-0.66, 19.45], [0, 19.9], [-0.66, 20.25]); t([0.66, 19.45], [0.66, 20.25], [0, 19.9]); t([-0.28, 19.35], [0.28, 19.35], [0, 20.45]); t([-0.17, 18.15], [0.17, 18.15], [0, 19.35]); return }
    for (const m of [-1, 1]) {
      const q = px(c, m), P = (...o: UZ[]) => plate(blue, F, o.map(q), d, d + 0.07)
      P([710, 165], [672, 195], [668, 275], [545, 275], [498, 215], [512, 485], [532, 415], [640, 355], [650, 420], [612, 505], [710, 480])
      P([710, 480], [698, 480], [690, 530], [655, 560], [690, 590], [698, 750], [652, 620], [672, 720], [650, 752], [695, 756], [698, 905], [710, 905]); plate(blue, F, disc(...q([385, 330]), 0.13, 6), d, d + 0.07)
    }
  }

  /** A pinnacle over a pilaster: a banded shaft with a faceted knop and a crown of leaves. */
  const pinnacle = (F: Face, u: number, z: number, s = 1) => {
    const c = F(u, 0, 0.1), P = (...r: [number, number][]) => turn(stone, c, r.map(([a, h]) => [a * s, z + h * s]), detail ? 5 : 4)
    if (detail) P([0.17, -0.02], [0.28, 0.74], [0.11, 1.05], [0.25, 1.56], [0.08, 1.72])
    else { const v = [0, 1, 2, 3].map((i): V3 => [c[0] + 0.24 * Math.cos((i * Math.PI) / 2), c[1] + 0.24 * Math.sin((i * Math.PI) / 2), z - 0.02]); v.forEach((a, i) => stone.quad(a, v[(i + 1) % 4], [v[(i + 1) % 4][0], v[(i + 1) % 4][1], z + 1.65 * s], [a[0], a[1], z + 1.65 * s])); flat(stone, v.map(([x, y]): V3 => [x, y, z + 1.65 * s])) }
  }
  const TOP = 21.75, SILL = 18.05
  /** An attic bay with a great arch filled with tiles, with a window in it except at the corner. */
  const arched = (F: Face, u0: number, u1: number, c: number, win: boolean) => {
    const r = Math.min(1.62, (u1 - u0) / 2 - 0.42), o = opening(c, r, SILL, 20.75 - r, r, seg), d = detail ? -0.12 : 0.07
    if (detail) { pierced(stone, F, u0, u1, SILL - 0.1, TOP, o, 0); reveal(stone, F, o, 0, d) } else rect(stone, F, u0, u1, SILL - 0.1, TOP, 0)
    pane(ochre, F, o, d)
    { const a = opening(c, r + 0.24, SILL, 20.75 - r, r + 0.24, seg); if (detail) bar(stone, F, a, 0.3, 0, 0.13); else for (let i = 1; i + 2 < a.length; i++) { const k = (r + 0.05) / (r + 0.3), n = (q: UZ): UZ => [c + (q[0] - c) * k, q[1] > SILL + 0.01 ? 20.75 - r + (q[1] - 20.75 + r) * k : q[1]], x = a[i], y = a[i + 1], p = n(x), t = n(y); stone.quad(F(p[0], p[1], 0.16), F(t[0], t[1], 0.16), F(y[0], y[1], 0), F(x[0], x[1], 0)) } }
    if (detail) for (const s of [-1, 1]) if ((u1 - u0) / 2 > r + 0.3) bud(F, c + s * (r + 0.1), 21.0, 0.28, 0.22)
    if (win && !detail) { block(stone, F, c - 0.78, c + 0.78, SILL, 20.3, d, 0.17, 'bu'); rect(dark, F, c - 0.5, c + 0.5, SILL, 19.95, 0.24) }
    if (win) {
      if (detail) { bar(stone, F, box(c - 0.62, c + 0.62, SILL, 20.05), 0.26, d, 0.12, true); block(stone, F, c - 0.86, c + 0.86, 20.0, 20.34, d, 0.17); rect(dark, F, c - 0.5, c + 0.5, SILL, 19.95, -0.03) }
      if (detail) { bar(dark, F, [[c, SILL], [c, 19.92]], 0.09, -0.03, 0.05); plate(blue, F, [[c - 0.62, 20.36], [c + 0.62, 20.36], [c + 0.45, 20.55], [c, 20.72], [c - 0.45, 20.55]], d, d + 0.07) }
      const F2: Face = (u, z, e) => F(u, z, e), k = r / 1.62
      for (const m of [-1, 1]) { const x = c + m * 1.0 * 0; if (k > 0.9) { if (detail) { const q = (o: UZ[]) => plate(blue, F2, o.map(([a, b]) => [x + m * a, b] as UZ), d, d + 0.07); q([[1.57, 19.28], [0.84, 19.28], [0.92, 19.12], [1.15, 18.92], [1.57, 18.86]]); q([[1.45, 19.32], [1.12, 19.5], [1.05, 19.58], [1.3, 19.62], [1.45, 19.5]]); bar(blue, F2, disc(x + m * 1.19, 18.42, 0.24, 8), 0.14, d, d + 0.07, true); q([[1.57, 18.8], [1.3, 18.8], [1.45, 18.6], [1.57, 18.1]]) } else { const v = ([[1.57, 18.12], [0.84, 18.12], [0.95, 19.3], [1.57, 19.3]] as UZ[]).map(([a, b]) => F(x + m * a, b, d + 0.07)); flat(blue, m < 0 ? v : v.reverse()) } } }
    } else { for (const m of [-1, 1]) if (r > 1.5) beast(F, c, m, d); eagle(F, c, d) }
    course(stone, F, u0, u1, detail ? [[0, 21.3], [0.1, 21.36], [0.1, 21.5], [0.28, 21.6], [0.3, TOP], [-0.45, TOP]] : [[0, 21.45], [0.3, TOP], [-0.45, TOP]], false)
    // the railing of the roof terrace
    if (!detail) return
    for (const z of detail ? [21.88, 22.5] : [22.5]) rod(dark, [F(u0, z, -0.15), F(u1, z, -0.15)], 0.05, 3)
    const n = detail ? Math.round((u1 - u0) / 0.42) : 5; for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / n; rod(dark, [F(u, TOP - 0.02, -0.15), F(u, 22.5, -0.15)], detail ? 0.03 : 0.05, 3) }
  }
  /** The raised attic bay between: a window, a carved roundel over it, and a cornice between two pinnacles. */
  const narrow = (F: Face, u0: number, u1: number, z1 = 22.7) => {
    const c = (u0 + u1) / 2, w = 1.0
    holed(F, u0, u1, SILL - 0.1, z1, [{ u: c, w, z0: SILL, z1: 19.98 }]); shutter(F, c, w, SILL, 19.98, false)
    if (detail) block(stone, F, c - 0.66, c + 0.66, 20.04, 20.3, 0, 0.14)
    if (detail) { for (const s of [-1, 1]) block(stone, F, c + s * 0.61 - 0.09, c + s * 0.61 + 0.09, SILL, 20.04, 0, 0.1); bar(stone, F, disc(c, 20.98, 0.5, 8), 0.22, 0, 0.15, true); rose(F, c, 20.98, 0.26, 0.14, 0, 6); for (const s of [-1, 1]) { bar(stone, F, s > 0 ? [[c, 21.75], [c + 0.35, 21.95], [c + 0.75, 21.8]] : [[c - 0.75, 21.8], [c - 0.35, 21.95], [c, 21.75]], 0.14, 0, 0.16); bud(F, c + s * 0.36, 22.2, 0.2, 0.15) } } else { gem(F, c, 21.2, 0.7, 0.8, 0.2) }
    course(stone, F, u0, u1, detail ? [[0, z1 - 0.32], [0.24, z1 - 0.2], [0.26, z1], [-0.5, z1], [-0.5, TOP - 0.15]] : [[0, z1 - 0.3], [0.26, z1], [-0.5, z1], [-0.5, TOP - 0.15]], true)
    stone.quad(F(u1, TOP - 0.3, 0), F(u1, TOP - 0.3, -0.5), F(u1, z1 - 0.02, -0.5), F(u1, z1 - 0.02, 0)); stone.quad(F(u0, TOP - 0.3, -0.5), F(u0, TOP - 0.3, 0), F(u0, z1 - 0.02, 0), F(u0, z1 - 0.02, -0.5))
  }
  const pilaster = (F: Face, u: number, z = 21.62) => {
    const h = 0.17
    if (detail) {
      course(stone, F, u - h, u + h, [[0, SILL], [0.42, SILL], [0.24, SILL + 0.5], [0.24, 19.85], [0.38, 20.1], [0.24, 20.25], [0.24, 21.25], [0.38, 21.4], [0.38, z + 0.13], [0, z + 0.13]], true)
      course(stone, F, u - h, u + h, [[0, 16.8], [0.38, 17.2], [0, 17.34]], true) // a carved head under the band
    } else { block(stone, F, u - 0.19, u + 0.19, SILL, z + 1.75, -0.1, 0.28, 'bu'); stone.quad(F(u + 0.19, z - 0.3, -0.1), F(u - 0.19, z - 0.3, -0.1), F(u - 0.19, z + 1.75, -0.1), F(u + 0.19, z + 1.75, -0.1)); return }
    if (detail) block(stone, F, u - h, u + h, 17.4, 17.86, 0, 0.16, 'btu')
    pinnacle(F, u, z + 0.12)
  }
  /** The tiled band and ledge under the attic. */
  const band = (F: Face, u0: number, u1: number, ends: boolean) => {
    rect(stone, F, u0, u1, 17.86, 17.96, 0)
    course(stone, F, u0, u1, detail ? [[0, 17.26], [0.17, 17.34], [0.17, 17.42], [0.02, 17.42]] : [[0, 17.24], [0.17, 17.4], [0.02, 17.42]], ends)
    if (detail) { const n = Math.round((u1 - u0) / 1.35), s = (u1 - u0) / n // lozenges of light glaze in the blue, all in one plane
      for (let i = 0; i < n; i++) { const a = u0 + i * s, m = a + s / 2, b = a + s, v = (u: number, z: number) => F(u, z, 0.03), z0 = 17.42, z1 = 17.86, zm = 17.64, e = 0.16
        flat(ochre, [v(m - e, zm), v(m, zm - e), v(m + e, zm), v(m, zm + e)])
        blue.quad(v(a, z0), v(m, z0), v(m, zm - e), v(m - e, zm)); blue.quad(v(m, z0), v(b, z0), v(m + e, zm), v(m, zm - e)); blue.quad(v(b, z0), v(b, z1), v(m, zm + e), v(m + e, zm)); blue.tri(v(b, z1), v(m, z1), v(m, zm + e)); blue.quad(v(m, z1), v(a, z1), v(m - e, zm), v(m, zm + e)); blue.tri(v(a, z1), v(a, z0), v(m - e, zm)) }
    } else rect(blue, F, u0, u1, 17.42, 17.86, 0.03)
    course(stone, F, u0, u1, detail ? [[0.02, 17.86], [0.2, 17.88], [0.36, 17.98], [0.36, SILL], [-0.12, SILL]] : [[0.02, 17.86], [0.36, SILL], [-0.12, SILL]], ends)
  }

  // ---- the two street fronts
  const WC = [7.13, 10.35, 13.52, 16.74, 19.91, 23.1, 26.3, 29.5, 32.62], SC = [7.06, 14.45, 19.2]
  const L1 = [5.35, 8.45], L2 = [10.62, 12.45], L3 = [14.55, 16.42], D2 = 9.85, D3 = 13.95
  const holes = (cs: number[], bal: (i: number) => number) => cs.flatMap((u, i) => [{ u, w: 1.06, z0: L1[0], z1: L1[1] }, { u, w: 1.06, z0: bal(i) === 2 ? D2 : L2[0], z1: L2[1] }, { u, w: 1.06, z0: bal(i) === 3 ? D3 : L3[0], z1: L3[1] }])
  const front = (F: Face, u0: number, u1: number, us: number[], bal: (i: number) => number) => {
    const hs = holes(us, bal); holed(F, u0, u1, 5.3, 17.26, hs)
    hs.forEach((h) => shutter(F, h.u, h.w, h.z0, h.z1))
    us.forEach((u, i) => { carved(F, u, bal(i) === 2 ? L2[1] : L1[1]) })
  }
  const balW = (i: number) => (i % 2 ? 2 : 3)
  front(FW, -NORTH, -CUT, WC.map((t) => -t), balW)
  front(FS, CUT, EAST, SC, () => 3)
  WC.forEach((t, i) => {
    iron(FW, bay(-t, i === 8 ? 1.12 : 1.55, 0.95, 0.55, N0), balW(i) === 3 ? D3 : D2, 1)
    if (i % 2 === 0) parapet(FW, bay(-t, i === 8 ? 1.15 : 1.95, 1.0, 0.6, N0), 4.92, 5.45, 6.25, null)
    else { block(stone, FW, -t - 0.64, -t + 0.64, 5.3, 6.2, -0.05, 0.12); if (detail) for (const s of [-1, 0, 1]) rose(FW, -t + s * 0.4, 5.75, 0.2, 0.12, 0.12) }
  })
  for (const u of SC) if (u < 18) { // the balconies beside the tribune run into it
    const m = u < 10 ? 1 : -1, c = u + m * 0.15; iron(FS, bay(c, 1.75, 0.95, 0.55, N0), D3, 1)
  } else iron(FS, bay(u - 0.15, 1.4, 0.95, 0.55, N0), D3, 1)
  parapet(FS, bay(7.35, 1.85, 1.0, 0.6, N0), 4.92, 5.45, 6.25, null); parapet(FS, bay(14.15, 1.85, 1.0, 0.6, N0), 4.92, 5.45, 6.25, null)
  parapet(FS, bay(18.95, 1.42, 1.0, 0.6, N0), 4.92, 5.45, 6.25, null)
  for (const F of [FW, FS]) { const a = F === FW ? -NORTH : CUT, b = F === FW ? -CUT : EAST; course(stone, F, a, b, [[0, 5.0], [0.14, 5.08], [0.14, 5.24], [0, 5.32]], true) }

  band(FW, -NORTH, -2.41, true); band(FS, 2.99, 8.85, true); band(FS, 12.65, EAST, true)
  rect(stone, FW, -2.41, -CUT, 17.26, 17.96, 0); rect(stone, FS, CUT, 2.99, 17.26, 17.96, 0); rect(stone, FS, 8.85, 12.65, 17.26, 17.96, 0)
  const WP = [6.12, 8.15, 12.45, 14.55, 18.9, 20.95, 25.27, 27.32, 31.62, 33.6]
  arched(FW, -6.12, -2.41, -4.36, false)
  for (let i = 0; i < 5; i++) { narrow(FW, -(WP[2 * i + 1] + (i === 4 ? 0.2 : 0)), -WP[2 * i]); if (i < 4) arched(FW, -WP[2 * i + 2], -WP[2 * i + 1], -(WP[2 * i + 1] + WP[2 * i + 2]) / 2, true) }
  for (const t of WP) pilaster(FW, -t, 21.95)
  arched(FS, 2.99, 6.07, 4.65, false); arched(FS, 15.47, 18.2, 16.83, false)
  narrow(FS, 6.07, 8.05); narrow(FS, 13.45, 15.47); narrow(FS, 18.2, EAST)
  for (const u of [6.07, 8.05, 13.45, 15.47, 18.2, 20.2]) pilaster(FS, u, 21.95)
  // the middle bay of the south attic: two strips of tiles beside a small loggia, and the stepped gable with its pinnacles
  { const a = 8.05, b = 13.45, m = 10.75; FX = FS
    holed(FS, a, b, 17.96, 22.25, [{ u: 8.75, w: 0.62, z0: 18.15, z1: 21.1 }, { u: m, w: 2.5, z0: 18.9, z1: 20.35 }, { u: 12.75, w: 0.62, z0: 18.15, z1: 21.1 }])
    for (const u of [8.75, 12.75]) { cut(FS, u - 0.31, u + 0.31, 18.15, 21.1, 0, -0.1); rect(ochre, FS, u - 0.31, u + 0.31, 18.15, 21.1, -0.1); const n = detail ? 3 : 2; for (let i = 0; i < n; i++) { const z = 18.65 + (i * 2.0) / (n - 1); plate(blue, FS, [[u - 0.24, z], [u, z - 0.42], [u + 0.24, z], [u, z + 0.42]], -0.1, -0.03) } }
    cut(FS, m - 1.25, m + 1.25, 18.9, 20.35, 0, -0.5); rect(glass, FS, m - 1.25, m + 1.25, 18.9, 20.35, -0.5)
    for (const u of [m - 0.42, m + 0.42]) { const c = FS(u, 0, -0.16); turn(stone, c, detail ? [[0.1, 18.9], [0.08, 19.0], [0.08, 19.85], [0.17, 20.05], [0.17, 20.35]] : [[0.1, 18.9], [0.1, 20.35]], detail ? 8 : 4) }
    block(stone, FS, m - 1.45, m + 1.45, 20.4, 20.62, 0, 0.16); block(stone, FS, m - 1.3, m + 1.3, 20.95, 21.55, 0, 0.1); if (detail) for (let i = 0; i < 5; i++) gem(FS, m + (i - 2) * 0.5, 21.25, 0.24, 0.25, 0.1, 0.1)
    course(stone, FS, a, b, [[0, 22.0], [0.14, 22.1], [0.14, 22.25], [0.36, 22.45], [0.38, 22.7], [-0.6, 22.7], [-0.6, TOP - 0.15]], true)
    const t = 0.55, G = face([0, -1], -0.05), back = (u0: number, u1: number, z0: number, z1: number) => stone.quad(G(u1, z0, -t), G(u0, z0, -t), G(u0, z1, -t), G(u1, z1, -t))
    const o = opening(m, 0.62, 22.95, 24.95, 0.62, seg)
    for (const [u0, u1] of [[7.9, 9.7], [11.8, 13.6]]) { rect(stone, G, u0, u1, 22.6, 24.7, 0); back(u0, u1, 22.6, 24.7); const x = (u0 + u1) / 2
      if (detail) { for (const r of [0.66, 0.42]) bar(stone, G, Array.from({ length: 6 }, (_, i) => { const s = Math.PI - (i * Math.PI) / 5; return [x + r * Math.cos(s), 22.95 + r * Math.sin(s)] as UZ }), 0.1, 0, 0.14); for (const s of [-1, 1]) rose(G, x + s * 0.4, 24.1, 0.26, 0.15); gem(G, x, 23.85, 0.2, 0.2, 0.14) } else gem(G, x, 23.6, 0.7, 0.75, 0.18)
      block(stone, FS, u0 - 0.02, u1 + 0.02, 24.62, 24.84, -0.68, 0.08, '') }
    pierced(stone, G, 9.7, 11.8, 22.6, 26.6, o, 0); reveal(stone, G, o, 0, -0.2); pane(ochre, G, o, -0.2); back(9.7, 11.8, 22.6, 26.6)
    plate(blue, G, [[m - 0.34, 23.4], [m, 22.98], [m + 0.34, 23.4], [m + 0.14, 24.3], [m + 0.38, 24.8], [m, 25.35], [m - 0.38, 24.8], [m - 0.14, 24.3]], -0.2, -0.13)
    bar(stone, G, opening(m, 0.74, 22.75, 24.95, 0.74, seg), 0.18, 0, 0.12); block(stone, FS, 9.62, 11.88, 26.45, 26.7, -0.7, 0.12, '')
    if (detail) { gem(G, m, 26.05, 0.3, 0.2, 0.14); for (const s of [-1, 1]) rose(G, m + s * 0.6, 26.0, 0.24, 0.15) }
    for (const [u, z0, z1] of [[7.9, 22.6, 24.7], [13.6, 22.6, 24.7], [9.7, 22.6, 26.6], [11.8, 22.6, 26.6]]) { block(stone, G, u - 0.2, u + 0.2, z0, z1 + 0.1, -t, 0.2, 'u'); if (detail) for (const z of [z1 - 1.1, z1 - 0.15]) block(stone, G, u - 0.26, u + 0.26, z - 0.1, z + 0.14, -t - 0.05, 0.27, ''); pinnacle(G, u, z1 + 0.05, 0.92) } }

  // ---- the ground floor: arches on short columns before set-back shop windows
  const GD = -1.0, IMP = 2.62, BASE = 0.5, column = (F: Face, u: number, r = 0.24, z1 = IMP) => { const c = F(u, 0, -0.34); turn(stone, c, detail ? [[0.35, BASE], [r, 0.8], [r * 0.92, z1 - 0.24], [r + 0.08, z1 - 0.04], [r + 0.08, z1]] : [[r, BASE], [r + 0.03, z1]], detail ? 7 : 4) }
  const pedestal = (F: Face, u0: number, u1: number) => { block(dark, F, u0, u1, -LIFT, 0.16, GD, 0.12, 'bu'); block(ochre, F, u0 - 0.05, u1 + 0.05, 0.16, BASE, GD, 0.18, 'b') }
  const foot = (F: Face, u0: number, u1: number) => { block(dark, F, u0, u1, -LIFT, 0.2, GD, 0.12, 'bu'); block(ochre, F, u0, u1, 0.2, BASE, GD, 0.07, 'bu') }
  /** Impost block over one column; the wall above it is part of the arcade. */
  const impost = (F: Face, u0: number, u1: number) => { stone.quad(F(u0, IMP, 0), F(u0, IMP, GD), F(u1, IMP, GD), F(u1, IMP, 0)); if (detail) course(stone, F, u0 - 0.04, u1 + 0.04, detail ? [[0, 2.76], [0.05, 2.78], [0.05, 2.92], [0.1, 2.94], [0.1, 3.08], [0, 3.12]] : [[0, 2.85], [0.1, 2.95], [0, 3.12]], true); column(F, (u0 + u1) / 2) }
  const arc = (c: number, h: number): UZ[] => { const n = detail ? 6 : 2, o: UZ[] = []; for (let i = 0; i <= 2 * n; i++) { const t = Math.PI - (i * Math.PI) / (2 * n), x = Math.cos(t); o.push([c + h * Math.sign(x) * Math.abs(x) ** 0.85, 3.02 + 1.33 * Math.sin(t) ** 0.85]) } return [[c - h, IMP], ...o, [c + h, IMP]] }
  const slot = (c: number): UZ[] => opening(c, 0.32, IMP, 3.55, 0.32, detail ? 4 : 2)
  /** An arcade from u0 to u1: openings side by side in the wall over the imposts, open below them. */
  const arcade = (F: Face, u0: number, u1: number, os: UZ[][], open0: number, open1: number, jamb: string) => {
    rect(stone, F, u0, open0, BASE - 0.1, 5.3, 0); rect(stone, F, open1, u1, BASE - 0.1, 5.3, 0); let at = open0
    os.forEach((o, i) => { const l = o[0][0], r = o[o.length - 1][0], next = i + 1 < os.length ? (r + os[i + 1][0][0]) / 2 : open1; pierced(stone, F, at, next, IMP, 5.3, o, 0); at = next; reveal(stone, F, o, 0, GD, false); if (i) impost(F, os[i - 1][os[i - 1].length - 1][0], l) })
    if (os[0][0][0] > open0 + 0.1) impost(F, open0, os[0][0][0]); const e = os[os.length - 1]; if (open1 > e[e.length - 1][0] + 0.1) impost(F, e[e.length - 1][0], open1)
    if (jamb.includes('l')) stone.quad(F(open0, BASE, 0), F(open0, BASE, GD), F(open0, IMP, GD), F(open0, IMP, 0)); if (jamb.includes('r')) stone.quad(F(open1, BASE, GD), F(open1, BASE, 0), F(open1, IMP, 0), F(open1, IMP, GD))
  }
  /** A shop window over a black base, with its dark transom. */
  const shop = (F: Face, u0: number, u1: number, top = 4.5) => { rect(glass, F, u0, u1, 0.1, top, GD + 0.1); block(dark, F, u0, u1, -LIFT, 0.1, GD, -0.55, 'bulr'); block(dark, F, u0, u1, 2.7, 2.96, GD + 0.1, GD + 0.28, 'blr'); if (detail) { const n = Math.max(1, Math.round((u1 - u0) / 1.5)); for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; block(dark, F, u - 0.05, u + 0.05, 0.1, top, GD + 0.1, GD + 0.24, 'bu') } } }
  // south: shop, portal, shop
  { const os = [arc(4.8, 2.05), slot(7.82), arc(10.75, 1.95), slot(13.68), arc(16.7, 2.05)]
    arcade(FS, CUT, EAST, os, CUT + 0.001, 19.4, 'r')
    shop(FS, 0.78, 8.15); shop(FS, 13.35, 19.4); pedestal(FS, 6.85, 8.8); pedestal(FS, 12.7, 14.65); foot(FS, 18.75, EAST)
    // the portal: marble steps up to glazed doors deep in the hall
    const D = -3.4; for (const [u, s] of [[8.15, 1], [13.35, -1]]) { const q: V3[] = [FS(u, -LIFT, GD + 0.1), FS(u, -LIFT, D), FS(u, 4.5, D), FS(u, 4.5, GD + 0.1)]; flat(stone, s > 0 ? q : q.reverse()) }
    stone.quad(FS(8.15, 4.5, GD + 0.1), FS(8.15, 4.5, D), FS(13.35, 4.5, D), FS(13.35, 4.5, GD + 0.1))
    const N = detail ? 5 : 2, zf = 0.35, zs = -0.72; for (let i = 0; i < N; i++) { const z0 = i ? zs + ((zf - zs) * i) / N : -LIFT, z1 = zs + ((zf - zs) * (i + 1)) / N, d0 = -1.15 - (i * 1.4) / N, d1 = i + 1 < N ? -1.15 - ((i + 1) * 1.4) / N : D; rect(stone, FS, 8.15, 13.35, z0, z1, d0); stone.quad(FS(8.15, z1, d0), FS(13.35, z1, d0), FS(13.35, z1, d1), FS(8.15, z1, d1)) }
    stone.quad(FS(8.8, zs + 0.04, 0.12), FS(12.7, zs + 0.04, 0.12), FS(12.7, zs + 0.04, -1.15), FS(8.8, zs + 0.04, -1.15)); rect(stone, FS, 8.8, 12.7, -LIFT, zs + 0.04, 0.12)
    rect(glass, FS, 8.15, 13.35, zf, 4.5, D); block(dark, FS, 8.15, 13.35, 2.75, 3.0, D, D + 0.2, 'blr'); for (const u of [9.0, 10.0, 10.75, 11.5, 12.5]) block(dark, FS, u - 0.06, u + 0.06, zf, 4.5, D, D + 0.16, 'bu')
    // two wrought-iron dragons carry the lamps
    for (const u of [8.35, 13.15]) { rod(dark, detail ? [FS(u, 4.55, 0), FS(u, 4.8, 0.45), FS(u, 4.5, 0.85), FS(u, 3.7, 0.85)] : [FS(u, 4.5, 0), FS(u, 4.6, 0.85), FS(u, 3.7, 0.85)], detail ? 0.1 : 0.14, detail ? 4 : 3); if (detail) { rod(dark, [FS(u, 3.6, 0), FS(u, 4.0, 0.25), FS(u, 4.5, 0.2), FS(u, 4.75, 0.6)], 0.08); plate(dark, FS, [[u - 0.05, 4.0], [u + 0.05, 4.0], [u + 0.28, 4.5], [u + 0.08, 4.7], [u - 0.28, 4.5]], 0.1, 0.2) } const c = FS(u, 0, 0.85), n = detail ? 8 : 4; turn(stone, c, detail ? [[0.08, 3.2], [0.2, 3.27], [0.26, 3.45], [0.2, 3.65], [0.08, 3.74]] : [[0.1, 3.2], [0.24, 3.45], [0.1, 3.74]], n) }
    if (detail) for (const [u, w] of [[7.35, 0.5], [10.75, 0.95], [14.15, 0.5], [18.95, 0.5]]) course(stone, FS, u - w, u + w, detail ? [[0, 4.42], [0.1, 4.46], [0.3, 4.8], [0.34, 4.95], [0, 4.95]] : [[0, 4.42], [0.32, 4.95], [0, 4.95]], true) }
  // west: one arch at the corner, then wide openings under a beam on paired columns, one pair under each stone balcony
  { const o = arc(-4.05, 1.92); arcade(FW, -8.1, -CUT, [o], -6.62, -CUT - 0.001, 'l')
    shop(FW, -6.62, -0.78); foot(FW, -8.1, -5.97)
    const B = 4.98; rect(stone, FW, -NORTH, -8.1, B, 5.3, 0); stone.quad(FW(-NORTH, B, 0), FW(-NORTH, B, GD), FW(-8.1, B, GD), FW(-8.1, B, 0)); stone.quad(FW(-8.1, BASE, GD), FW(-8.1, BASE, 0), FW(-8.1, B, 0), FW(-8.1, B, GD))
    course(stone, FW, -7.65, -6.6, detail ? [[0, 4.42], [0.1, 4.46], [0.3, 4.8], [0.34, 4.95], [0, 4.95]] : [[0, 4.42], [0.32, 4.95], [0, 4.95]], true)
    shop(FW, -32.1, -8.1, B)
    for (const t of WC.filter((_, i) => i % 2 === 0 && i > 0 && i < 8)) { block(stone, FW, -t - 1.0, -t + 1.0, 3.65, 4.35, GD, 0.08, 'b'); block(stone, FW, -t - 0.8, -t + 0.8, 4.35, B, GD, -0.05, 'bt'); if (detail) for (const s of [-0.5, 0, 0.5]) gem(FW, -t + s, 4.66, 0.25, 0.26, 0.1, -0.05); if (detail || true) for (const s of [-0.42, 0.42]) column(FW, -t + s, 0.3, 3.65); pedestal(FW, -t - 1.0, -t + 1.0) }
    rect(stone, FW, -NORTH, -32.1, BASE - 0.1, B, 0); foot(FW, -NORTH, -32.1); stone.quad(FW(-32.1, BASE, 0), FW(-32.1, BASE, GD), FW(-32.1, B, GD), FW(-32.1, B, 0)) }

  // ---- the corner: cut-off wall, tribune with its two round balconies, and the tower
  { const cw: [UZ, UZ] = [[-1.5, 0], [1.06, 0]]; rect(stone, FT, cw[0][0], cw[1][0], 2.62, 17.4, 0)
    flat(stone, [FT(-1.5, 2.62, 0), FW(-2.13, 2.62, -0.9), FW(-0.78, 2.62, -0.9), FS(0.78, 2.62, -0.9), FS(2.1, 2.62, -0.9), FT(1.06, 2.62, 0)])
    const m = 0
    block(dark, FT, -1.75, 1.75, -LIFT, 0.16, -1.3, 0.45, 'bu'); block(ochre, FT, -1.8, 1.8, 0.16, BASE, -1.3, 0.5, 'b')
    turn(stone, FT(m, 0, 0.1), detail ? [[0.36, BASE], [0.36, 0.64], [0.27, 0.78], [0.25, 2.4], [0.32, 2.5], [0.32, IMP]] : [[0.3, BASE], [0.3, IMP]], detail ? 9 : 5)
    block(stone, FT, m - 0.42, m + 0.42, IMP, 3.5, -0.4, 0.5, 'bt'); if (detail) block(stone, FT, m - 0.47, m + 0.47, 2.92, 3.08, -0.4, 0.55, 'b')
    const n = detail ? 11 : 6, round = (R: number, d0: number): UZ[] => Array.from({ length: n + 1 }, (_, i) => { const f = (-14 + (208 * i) / n) * (Math.PI / 180); return [m - R * Math.cos(f), d0 + R * Math.sin(f)] as UZ })
    // the trumpet under the lower balcony
    const lo: [number, number][] = detail ? [[0.42, 3.5], [0.52, 3.62], [0.6, 4.05], [0.85, 4.12], [0.98, 4.3], [0.98, 4.42], [1.35, 4.62], [1.85, 4.82]] : [[0.44, 3.5], [0.8, 4.2], [1.85, 4.82]]
    stone.loft(lo.map(([r, z]) => { const c = FT(m, 0, 0.1 - 0.35 * Math.min(1, Math.max(0, r - 0.5))); return gon(c[0], c[1], r, z, detail ? 14 : 8) }))
    if (detail) for (let i = 0; i < 5; i++) { const t = (i - 2) * 0.62, c: Face = (u, z, d) => FT(m + (0.56 + d) * Math.sin(t) + u * Math.cos(t), z, 0.1 + (0.56 + d) * Math.cos(t) - u * Math.sin(t)); rose(c, 0, 3.86, 0.16, 0.08) }
    parapet(FT, round(2.15, -0.35), 4.8, 5.5, 6.62, [[-0.35, 4.8], [-0.1, 4.95], [-0.08, 5.2], [0, 5.3]])
    iron(FT, round(2.2, -0.35), 14.4, 1.05)
    if (detail) for (const t of [-1.15, -0.4, 0.4, 1.15]) { const c: Face = (u, z, d) => FT(m + (1.05 + d) * Math.sin(t) + u * Math.cos(t), z, (1.05 + d) * Math.cos(t) - u * Math.sin(t)); course(stone, c, -0.13, 0.13, [[-0.3, 13.0], [0.02, 13.1], [0.12, 13.45], [0.6, 13.8], [0.6, 13.95], [-0.3, 13.95]], true); for (const s of [-1, 1]) plate(stone, c, [[s * 0.1, 13.3], [s * 0.55, 13.75], [s * 0.1, 13.75]], 0.0, 0.1) } // winged figures under it
    tribune(FT, m, 0.62, 1.3, 1.05, [6.0, 8.55, 9.35, 11.0, 12.98, 13.85, 14.4, 16.95, 18.62], 2)
    tower() }
  /** A three-sided glazed tribune of three storeys, with carved panels between them and crowned posts. */
  function tribune(F: Face, m: number, a: number, b: number, D: number, z: number[], lights: number) {
    const path: UZ[] = [[m - b, 0], [m - a, D], [m + a, D], [m + b, 0]], fs = [0, 1, 2].map((i) => facet(F, path[i], path[i + 1])), S = F === FS
    const V = grow(path, -0.05), vs: UZ[] = [[V[0][0] + 0.02, 0.1], V[1], V[2], [V[3][0] - 0.02, 0.1]]
    const lit = (z0: number, z1: number) => { fs.forEach(({ G, L }, i) => { rect(glass, G, 0, L, z0, z1, -0.12); if (detail) { const k = i === 1 ? lights : 2; for (let j = 1; j < k; j++) block(stone, G, (L * j) / k - 0.035, (L * j) / k + 0.035, z0, z1, -0.12, -0.03, 'btu') } }) }
    const posts = (z0: number, z1: number, r = 0.12) => { if (detail) vs.forEach(([u, d]) => { const c = F(u, 0, d); stone.loft([gon(c[0], c[1], r, z0, detail ? 6 : 4), gon(c[0], c[1], r, z1, detail ? 6 : 4)]) }) }
    if (!detail) for (const [u, d] of vs) { const c = F(u, 0, d), n = 4; stone.loft([gon(c[0], c[1], 0.17, z[0], n), gon(c[0], c[1], 0.17, z[8] + 0.5, n)]); flat(stone, gon(c[0], c[1], 0.17, z[8] + 0.5, n)) }
    lit(z[0], z[2] + 0.1); posts(z[0], z[1])
    if (!detail) fs.forEach(({ G, L }) => { rect(stone, G, 0, L, z[1] + 0.3, z[3] - 0.1, 0.04); stone.quad(G(0, z[1] + 0.3, -0.12), G(L, z[1] + 0.3, -0.12), G(L, z[1] + 0.3, 0.04), G(0, z[1] + 0.3, 0.04)); gem(G, L / 2, (z[2] + z[3]) / 2, L * 0.36, (z[3] - z[2]) * 0.38, 0.14, 0.04) })
    else fs.forEach(({ G, L }, i) => { // carving over the lower lights, cut to a blunt arch
      const o = opening(L / 2, L / 2 - 0.2, z[1], z[1] + 0.2, z[2] - z[1] - 0.1, 3); pierced(stone, G, 0, L, z[1], z[3] - 0.1, o, 0.04); reveal(stone, G, o, 0.04, -0.12, false); for (const [p, q] of [[0, L / 2 - (L / 2 - 0.2)], [L - 0.2, L]]) stone.quad(G(p, z[1], 0.04), G(p, z[1], -0.12), G(q, z[1], -0.12), G(q, z[1], 0.04))
      const h = z[3] - z[2], zc = z[2] + h * 0.35
      const w = i === 1 && S ? 2 : 1; for (let j = 0; j < w; j++) { const c = (L * (j + 0.5)) / w, r = Math.min(0.46, L / w / 2 - 0.12); bar(stone, G, Array.from({ length: 6 }, (_, k) => { const t = Math.PI - (k * Math.PI) / 5; return [c + r * Math.cos(t), zc + 0.12 + r * Math.sin(t)] as UZ }), 0.09, 0.04, 0.18); gem(G, c, zc + 0.05, r * 0.6, 0.28, 0.14, 0.04); bar(stone, G, Array.from({ length: 5 }, (_, k) => { const t = Math.PI + (k * Math.PI) / 4; return [c + r * Math.cos(t), z[3] - 0.18 + r * 0.55 * Math.sin(t)] as UZ }), 0.07, 0.04, 0.16); rose(G, c, z[3] - 0.32, 0.15, 0.13, 0.04) }
      if (i === 1 && S) figure(stone, G(L / 2, z[2] + 0.12, 0.1), [0, -1], 0.75, 5, ROBE_LOW)
    })
    if (detail) vs.forEach(([u, d], i) => { const t = i === 1 ? -0.5 : i === 2 ? 0.5 : 0, c = Math.cos(t), s = Math.sin(t); half(stone, (x, zz, e) => F(u + c * x + s * e, zz, d + 0.02 + c * e - s * x), 0, 0, [[0.06, z[1] - 0.1], [0.23, z[1] + 0.05], [0.15, z[1] + 0.26], [0.22, z[1] + 1.3], [0.16, z[1] + 1.45], [0.16, z[3]], [0.23, z[3] + 0.18], [0.02, z[3] + 0.32]], 3) })
    if (!S) rect(stone, fs[2].G, fs[2].L, fs[2].L + 0.52, z[0], z[8], -0.02) // the side runs on to the south wall, which starts farther back
    belt(stone, F, path, detail ? [[0.04, z[3] - 0.1], [0.12, z[3] - 0.04], [0.12, z[3] + 0.04], [0, z[3] + 0.06]] : [[0.04, z[3] - 0.1], [0.1, z[3] + 0.04]], 't')
    lit(z[3], z[4]); posts(z[3], z[4])
    if (S) { // the middle tribune has a carved parapet where the corner has its iron balcony
      belt(stone, F, path, detail ? [[-0.02, z[4]], [0.05, z[4] + 0.05], [0.05, z[5] - 0.15], [0.16, z[5]], [0.16, z[5] + 0.15], [0.05, z[5] + 0.2], [0.05, z[6] - 0.1], [0.12, z[6] - 0.04], [0, z[6] + 0.04]] : [[0.05, z[4]], [0.05, z[6]]], 'tb')
      fs.forEach(({ G, L }) => { const k = Math.round(L / 0.62); for (let j = 0; j < k; j++) { const u = (L * (j + 0.5)) / k; if (detail) { rose(G, u, (z[5] + z[6]) / 2 + 0.05, 0.24, 0.13, 0.05, 6) } else gem(G, u, (z[5] + z[6]) / 2 + 0.05, 0.28, 0.3, 0.13, 0.05) } })
    } else belt(stone, F, path, [[-0.02, z[4]], [0.06, z[4] + 0.05], [0.06, z[5]]], 'b')
    lit(z[6], z[7] + 0.1); posts(z[6], z[7])
    belt(stone, F, path, detail ? [[0.06, z[7]], [0.06, z[8] - 0.14], [0.14, z[8] - 0.08], [0.14, z[8] + 0.02], [-0.1, z[8] + 0.1]] : [[0.06, z[7]], [0.08, z[8] + 0.02]], 'tb')
    fs.forEach(({ G, L }) => { const zm = (z[7] + z[8]) / 2, k = L > 1.6 && detail ? 2 : 1; for (let j = 0; j < k; j++) { const c = (L * (j + 0.5)) / k, r = Math.min(0.42, L / k / 2 - 0.15); if (detail) bar(stone, G, Array.from({ length: 6 }, (_, i) => { const t = Math.PI - (i * Math.PI) / 5; return [c + r * Math.cos(t), zm + 0.05 + r * Math.sin(t)] as UZ }), 0.09, 0.06, 0.18); gem(G, c, zm - 0.2, r * 0.85, 0.3, 0.12, 0.06); if (detail) rose(G, c, zm + 0.24, r * 0.45, 0.14, 0.06) } })
    if (detail) vs.forEach(([u, d]) => { const c = F(u, 0, d + 0.06); turn(stone, c, [[0.05, z[7] - 0.35], [0.14, z[7] - 0.1], [0.11, z[8] + 0.12], [0.24, z[8] + 0.45], [0.06, z[8] + 0.62]], 5) })
  }
  tribune(FS, 10.75, 1.02, 1.9, 0.95, [6.0, 8.6, 9.35, 11.0, 12.95, 13.75, 15.05, 16.95, 18.6], 4)
  parapet(FS, grow([[8.85, 0], [9.55, 1.25], [11.95, 1.25], [12.65, 0]], 0.1), 4.72, 5.4, 6.35, null)

  /** The corner tower: a tall gabled screen a metre thick, with the city's arms, the hotel's name and a small loggia. */
  function tower() {
    const H = 2.3, N = 2.04, K = -1.1, Z0 = 17.3, Z1 = 22.95, SH = 25.2, AP = 27.1, ai = 1.02, D = -0.28
    const back: Face = (u, z, d) => FT(-u, z, K - d)
    const gable: UZ[] = [[H, SH], [1.72, SH], [0.28, AP], [-0.28, AP], [-1.72, SH], [-H, SH]]
    // front with the tall niche: arch over it, openings of the loggia at its foot
    const o = opening(0, ai, 18.9, 23.62, ai, detail ? 8 : 4), top = (u: number) => { const x = Math.abs(u); return x > 1.72 ? SH : x < 0.28 ? AP : SH + ((1.72 - x) / 1.44) * (AP - SH) }
    rect(stone, FT, -N, -ai, Z0, Z1, 0); rect(stone, FT, ai, N, Z0, Z1, 0); rect(stone, FT, -ai, ai, Z0, 18.9, 0)
    for (const s of [-1, 1]) { const q = (u0: number, u1: number) => { const [a, b] = s > 0 ? [u0, u1] : [-u1, -u0]; flat(stone, [FT(a, Z1, 0), FT(b, Z1, 0), FT(b, top(b), 0), FT(a, top(a), 0)]) }; q(ai, 1.72); q(1.72, H) }
    for (let i = 1; i + 2 < o.length; i++) { const cuts = [o[i][0], ...[-0.28, 0.28].filter((x) => x > o[i][0] + 1e-6 && x < o[i + 1][0] - 1e-6), o[i + 1][0]]; for (let j = 0; j + 1 < cuts.length; j++) { const zz = (u: number) => o[i][1] + ((o[i + 1][1] - o[i][1]) * (u - o[i][0])) / (o[i + 1][0] - o[i][0]); flat(stone, [FT(cuts[j], zz(cuts[j]), 0), FT(cuts[j + 1], zz(cuts[j + 1]), 0), FT(cuts[j + 1], top(cuts[j + 1]), 0), FT(cuts[j], top(cuts[j]), 0)]) } }
    reveal(stone, FT, o, 0, D); pane(stone, FT, [[-ai, 19.75], ...o.slice(1, -1), [ai, 19.75]], D)
    rect(glass, FT, -ai, ai, 18.9, 19.75, D - 0.35); stone.quad(FT(-ai, 19.75, D), FT(-ai, 19.75, D - 0.35), FT(ai, 19.75, D - 0.35), FT(ai, 19.75, D)); stone.quad(FT(-ai, 18.9, D - 0.35), FT(-ai, 18.9, D), FT(ai, 18.9, D), FT(ai, 18.9, D - 0.35)); for (const s of [-1, 1]) { const q: V3[] = [FT(s * ai, 18.9, D), FT(s * ai, 18.9, D - 0.35), FT(s * ai, 19.75, D - 0.35), FT(s * ai, 19.75, D)]; flat(stone, s < 0 ? q : q.reverse()) }
    for (const s of [-1, 1]) turn(stone, FT(s * 0.5, 0, D + 0.02), detail ? [[0.1, 18.9], [0.08, 19.4], [0.2, 19.6], [0.2, 19.8]] : [[0.1, 18.9], [0.14, 19.8]], detail ? 8 : 4)
    // sides, back, soffit and the slopes
    for (const s of [-1, 1]) { const q = (u: number, z0: number, z1: number) => { const v: V3[] = [FT(s * u, z0, 0), FT(s * u, z0, K), FT(s * u, z1, K), FT(s * u, z1, 0)]; flat(stone, s > 0 ? v : v.reverse()) }; q(N, Z0, Z1); q(H, Z1, SH); const u: V3[] = [FT(s * N, Z1, 0), FT(s * N, Z1, K), FT(s * H, Z1, K), FT(s * H, Z1, 0)]; flat(stone, s > 0 ? u : u.reverse())
      const cor: UZ[] = [[0, 22.2], [0.12, 22.35], [0.24, 22.6], [H - N, Z1], [0, Z1]]; if (detail) for (const d of [-0.05, -0.75]) { const C: Face = (a, z, e) => FT(s * (N + e), z, d - 0.15 + s * -a); course(stone, C, -0.13, 0.13, cor, true) } // corbels under the wider head
      // scrolled corbels carrying the overhang beside the tribune
      const w = (z: number) => z, L: UZ[] = [[N, Z0], [N - 0.1, 17.05], [N - 0.42, 16.95], [N - 0.55, 16.7], [N - 0.55, Z0]]; plate(stone, FT, L.map(([a, z]) => [s * a, w(z)] as UZ), K, -0.02) }
    flat(stone, [FT(-H, SH, K), FT(-H, Z1, K), FT(H, Z1, K), FT(H, SH, K)].reverse().map((v) => v)); void back
    flat(stone, [...gable].reverse().map(([u, z]) => FT(u, z, K)).slice(0).reverse().reverse()); flat(stone, [FT(N, 21.5, K), FT(-N, 21.5, K), FT(-N, Z1, K), FT(N, Z1, K)])
    flat(stone, [FT(-N, Z0, 0), FT(-N, Z0, K), FT(N, Z0, K), FT(N, Z0, 0)])
    // the coping: level shoulders and steep slopes, with cut stones under it
    const cop: UZ[] = [[-H - 0.06, SH - 0.02], [-1.66, SH - 0.02], [-0.2, AP], [0.2, AP], [1.66, SH - 0.02], [H + 0.06, SH - 0.02]], up = cop.map(([u, z], i) => [i === 1 ? u - 0.1 : i === 4 ? u + 0.1 : u, z + 0.24] as UZ)
    for (let i = 0; i < 5; i++) { const a = cop[i], b = cop[i + 1], c = up[i], d = up[i + 1], e = 0.16, g = K - 0.1; const f = (q: UZ, x: number) => FT(q[0], q[1], x); stone.quad(f(a, e), f(b, e), f(d, e), f(c, e)); stone.quad(f(c, e), f(d, e), f(d, g), f(c, g)); stone.quad(f(b, g), f(a, g), f(c, g), f(d, g)); stone.quad(f(a, g), f(b, g), f(b, e), f(a, e)) }
    for (const s of [-1, 1]) { const q: V3[] = [FT(s * (H + 0.06), SH - 0.02, 0.16), FT(s * (H + 0.06), SH - 0.02, K - 0.1), FT(s * (H + 0.06), SH + 0.22, K - 0.1), FT(s * (H + 0.06), SH + 0.22, 0.16)]; flat(stone, s > 0 ? q : q.reverse())
      if (detail) { for (let i = 0; i < 6; i++) gem(FT, s * (1.5 - i * 0.22), SH - 0.02 + (i + 0.4) * 0.29 - 0.06, 0.12, 0.13, 0.12); gem(FT, s * 1.98, SH - 0.2, 0.16, 0.13, 0.12) }
      // crouching beast on the shoulder
      const c: Face = (u, z, d) => FT(s * (H - 0.28 - u), z, d - 0.45), y = SH + 0.2, body: UZ[] = [[-0.28, y], [0.3, y], [0.22, y + 0.3], [0.55, y + 0.62], [0.5, y + 0.8], [0.1, y + 0.62], [-0.2, y + 0.72], [-0.36, y + 0.55]]
      if (!detail) { block(stone, FT, s * 1.9 - 0.36, s * 1.9 + 0.36, SH + 0.2, SH + 0.8, -0.7, -0.2, ''); continue }
      plate(stone, s > 0 ? ((u, z, d) => c(-u, z, d)) : c, s > 0 ? body.map(([u, z]) => [-u, z] as UZ) : body, -0.2, 0.2); const r = body.map(([u, z]) => FT(s * (H - 0.28 - u), z, -0.65)); const t = earcut(body.flat()); for (let i = 0; i < t.length; i += 3) { const [a, b, e] = [t[i], t[i + 1], t[i + 2]], cc = (body[b][0] - body[a][0]) * (body[e][1] - body[a][1]) > (body[b][1] - body[a][1]) * (body[e][0] - body[a][0]); if (cc === s > 0) stone.tri(r[a], r[b], r[e]); else stone.tri(r[a], r[e], r[b]) } }
    plate(stone, FT, [[-0.3, AP + 0.34], [-0.28, AP + 0.02], [0, AP - 0.42], [0.28, AP + 0.02], [0.3, AP + 0.34]], -0.6, 0.24); stone.quad(FT(-0.3, AP + 0.34, 0.24), FT(0.3, AP + 0.34, 0.24), FT(0.3, AP + 0.34, -0.6), FT(-0.3, AP + 0.34, -0.6)); stone.quad(FT(0.3, AP - 0.4, -0.6), FT(-0.3, AP - 0.4, -0.6), FT(-0.3, AP + 0.34, -0.6), FT(0.3, AP + 0.34, -0.6))
    // iron finial
    { const c = FT(0, 0, -0.2), z = AP + 0.3; turn(dark, c, detail ? [[0.2, z], [0.06, z + 0.12], [0.11, z + 0.5], [0.05, z + 0.72], [0.05, z + 1.1], [0.09, z + 1.2], [0.05, z + 1.3], [0.12, z + 1.6], [0.17, z + 1.85], [0.04, z + 1.9], [0.02, z + 2.5]] : [[0.16, z], [0.07, z + 1.4], [0.18, z + 1.8], [0.03, z + 2.5]], detail ? 7 : 4)
      if (detail) for (const s of [-1, 1]) rod(dark, [FT(0, z + 0.7, -0.2), FT(s * 0.2, z + 0.98, -0.2), FT(s * 0.34, z + 0.9, -0.2)], 0.06) }
    // pilaster strips and capitals carrying the arch, floral archivolt
    for (const s of [-1, 1]) { if (detail) block(stone, FT, s * 1.36 - 0.24, s * 1.36 + 0.24, 17.9, 22.55, 0, 0.07); course(stone, FT, s * 1.36 - 0.36, s * 1.36 + 0.36, detail ? [[0, 22.45], [0.12, 22.55], [0.28, 22.9], [0.28, 23.04], [0, 23.04]] : [[0, 22.45], [0.28, 22.95], [0, 23.04]], true); if (detail) { rose(FT, s * 1.2, 22.78, 0.15, 0.1, 0.18); rose(FT, s * 1.52, 22.76, 0.17, 0.1, 0.18) } }
    bar(stone, FT, opening(0, ai + 0.09, 23.04, 23.62, ai + 0.09, detail ? 8 : 4), 0.18, 0, 0.12)
    if (detail) { for (let i = 0; i < 11; i++) { const t = Math.PI * ((i + 0.5) / 11); gem(FT, (ai + 0.09) * Math.cos(t), 23.62 + (ai + 0.09) * Math.sin(t), 0.1, 0.1, 0.07, 0.12) } gem(FT, 0, 25.55, 0.42, 0.26, 0.09) }
    // inside the niche: the arms of Palma between two figures, the bracket course, the name and the lintel
    const shield: UZ[] = [[-0.36, 23.4], [-0.36, 22.6], [-0.2, 22.25], [0, 22.12], [0.2, 22.25], [0.36, 22.6], [0.36, 23.4]]
    plate(stone, FT, shield, D, D + 0.16); if (detail) { bar(stone, FT, shield, 0.07, D + 0.16, D + 0.23, true); for (const u of [-0.16, 0, 0.16]) block(stone, FT, u - 0.035, u + 0.035, 22.3, 22.75, D + 0.16, D + 0.22, 'b'); block(stone, FT, -0.14, 0.14, 22.9, 23.22, D + 0.16, D + 0.24, 'b'); rose(FT, 0, 24.0, 0.26, 0.2, D, 8); plate(stone, FT, [[-0.3, 23.45], [0.3, 23.45], [0.12, 23.85], [-0.12, 23.85]], D, D + 0.14) } else rose(FT, 0, 23.85, 0.3, 0.2, D, 5)
    for (const s of [-1, 1]) { if (!detail) { block(stone, FT, s * 0.64 - 0.17, s * 0.64 + 0.17, 21.95, 23.4, D, D + 0.2, 'bu'); continue } figure(stone, FT(s * 0.64, 22.02, D + 0.14), T, 1.5, 6, ROBE); turn(stone, FT(s * 0.64, 0, D + 0.12), [[0.09, 21.35], [0.09, 21.8], [0.18, 21.95], [0.18, 22.04]], 6); block(stone, FT, s * 0.64 - 0.17, s * 0.64 + 0.17, 21.0, 21.4, D, D + 0.26) }
    course(stone, FT, -ai, ai, [[D, 21.1], [D + 0.12, 21.14], [D + 0.12, 21.3], [D, 21.36]]); if (detail) for (let i = 0; i < 3; i++) rose(FT, (i - 1) * 0.3, 21.68, 0.16, 0.12, D)
    block(stone, FT, -ai, ai, 19.8, 20.18, D, D + 0.14, 'blr'); if (detail) for (let i = 0; i < 4; i++) gem(FT, (i - 1.5) * 0.2, 19.98, 0.1, 0.12, 0.06, D + 0.14)
    if (detail) strokes(stone, name(), { width: 0.058, depth: 0.11, place: (u, v, w) => FT(u, 20.42 + v, D - 0.01 + w) })
  }

  // ---- roof, party walls and the wings behind (plain: the walls stand against the neighbours or show only from above)
  const main = ([[6.9, -15.4], [6.1, -8.8], [5.7, -4.6], [7, -4.7], [6.7, -0.2], [13.4, 0], [13.4, -1.8], [16.9, -2], [23.1, -2.5], [23.1, -1.5], [27.6, -1.6], [27.8, 2.2], [13.3, 2.9], [13.1, 14.1], [6.8, 13.9], [2.3, 13.9], [2.2, 14.9], [-8, 15.6], [-13.8, 16.3], [-19.1, 17.1]] as P2[]).map(([e, n]) => loc(e, n))
  const nw = [FW(-NORTH, 0, 0)[0], FW(-NORTH, 0, 0)[1]] as P2, sc: P2 = [EAST, 0]
  main[0] = sc
  { const r = [...main, nw]; for (let i = 0; i + 1 < r.length; i++) wall(r[i], r[i + 1], -LIFT, TOP)
    const inn = (F: Face, u: number): P2 => { const v = F(u, 0, -0.2); return [v[0], v[1]] }, pt = (F: Face, u: number, d: number): P2 => { const v = F(u, 0, d); return [v[0], v[1]] }, tw = (u: number): P2 => { const v = FT(u, 0, -0.9); return [v[0], v[1]] }
    floor(ochre, [...main, nw, inn(FW, -NORTH), inn(FW, -4), pt(FW, -2.2, -0.05), tw(-1.7), tw(1.7), pt(FS, 2.75, -0.05), inn(FS, 4), inn(FS, EAST)].filter((_, i, a) => i !== 0 && i !== a.length - 1 - 8), TOP - 0.07) }
  { const an = ([[21.6, -15.55], [27.1, -15.65], [27.2, -14.5], [27.4, -9.7], [26.9, -9.6], [27.6, -1.6], [23.1, -1.5], [23.1, -2.5], [22.8, -9.1], [21.9, -9.1]] as P2[]).map(([e, n]) => loc(e, n)), z = 10.1
    for (let i = 1; i < an.length; i++) if (i !== 5 && i !== 6) wall(an[i], an[(i + 1) % an.length], -LIFT, z)
    floor(ochre, an, z - 0.02)
    const [a, b] = an, L = Math.hypot(b[0] - a[0], b[1] - a[1]), F = face([(b[1] - a[1]) / L, -(b[0] - a[0]) / L], 0, a[0], a[1]), us = [1.45, L - 1.45]
    const hs = us.flatMap((u) => [{ u, w: 1.2, z0: -0.33, z1: 1.9 }, { u, w: 1.2, z0: 3.3, z1: 5.6 }, { u, w: 1.2, z0: 6.9, z1: 9.0 }]); holed(F, 0, L, -LIFT, z, hs); hs.forEach((h) => shutter(F, h.u, h.w, h.z0, h.z1, false))
    course(stone, F, 0, L, [[0, 9.7], [0.35, 9.95], [0.35, 10.15], [0, 10.15]], true); block(stone, F, 0, L, 10.15, 11.1, -0.25, 0, 'u') }
  // skylights over the two halls, the glazed roof at the back and the plant rooms, from the aerial
  const top = (p: Part, e0: number, e1: number, n0: number, n1: number, z: number, lidP: Part) => { const r = ([[e0, n0], [e1, n0], [e1, n1], [e0, n1]] as P2[]).map(([e, n]) => loc(e, n)); r.forEach((a, i) => { const b = r[(i + 1) % 4]; p.quad([a[0], a[1], TOP - 0.05], [b[0], b[1], TOP - 0.05], [b[0], b[1], z], [a[0], a[1], z]) }); if (lidP === glass) return r; floor(lidP, r, z); return r }
  const pyr = (e0: number, e1: number, n0: number, n1: number, z: number, h: number) => { const r = top(stone, e0, e1, n0, n1, z, glass), c = loc((e0 + e1) / 2, (n0 + n1) / 2); r.forEach((a, i) => { const b = r[(i + 1) % 4]; sky.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z + h]) }) }
  for (const [x, y] of [[-5.4, -4.2], [0.75, -4.0]]) for (const i of [0, 1]) for (const j of [0, 1]) { if (detail) pyr(x + i * 3, x + 2.85 + i * 3, y + j * 2.9, y + 2.75 + j * 2.9, 22.25, 0.5); else if (!i && !j) pyr(x, x + 5.85, y, y + 5.65, 22.25, 0.6) }
  top(stone, 0.7, 7.9, 5.1, 14, 22.9, stone)
  for (const [y0, y1] of [[-5.4, 0.2], [1.7, 4.2], [5.2, 10.5]]) top(stone, -9.6, -6.8, y0, y1, 23.0, stone)
  top(stone, -14.4, -12.4, 1.5, 12.5, 23.2, stone)
  // toothing stones left at the east end for a neighbour as tall as the hotel, which never came
  if (detail) for (let i = 0; i < 15; i++) { const z = 5.6 + i * 0.78; stone.quad([EAST, 0, z], [EAST + 0.38, 0, z], [EAST + 0.38, 0, z + 0.4], [EAST, 0, z + 0.4]); stone.quad([EAST + 0.38, 0, z], [EAST + 0.38, 0.5, z], [EAST + 0.38, 0.5, z + 0.4], [EAST + 0.38, 0, z + 0.4]); stone.quad([EAST + 0.38, 0.5, z], [EAST, 0.5, z], [EAST, 0.5, z + 0.4], [EAST + 0.38, 0.5, z + 0.4]); stone.quad([EAST, 0, z + 0.4], [EAST + 0.38, 0, z + 0.4], [EAST + 0.38, 0.5, z + 0.4], [EAST, 0.5, z + 0.4]); stone.quad([EAST, 0.5, z], [EAST + 0.38, 0.5, z], [EAST + 0.38, 0, z], [EAST, 0, z]) }

  const parts = { stone, ochre, blue, glass, dark, sky }
  for (const p of Object.values(parts)) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 1] += LIFT; p.pos[i + 2] += ANCHOR[1] }
  void ring
  return parts
}

/** GRAN·HOTEL in the round Gothic capitals of the tower, traced from the photos; 0.4 m tall, centred. */
function name(): [number, number][][] {
  const h = 0.4, G = (f: (p: Pen) => void) => { const p = new Pen(); f(p); return p }, w = new Pen()
  const L: Record<string, [number, Pen]> = {
    G: [0.23, G((p) => { p.moveTo([0.2, 0.33]).quadTo([0.12, 0.43], [0.05, 0.33], 3).quadTo([-0.03, 0.18], [0.05, 0.05], 3).quadTo([0.12, -0.03], [0.2, 0.06], 3).lineTo([0.2, 0.18]).lineTo([0.1, 0.18]) })],
    R: [0.22, G((p) => { p.moveTo([0.03, 0]).lineTo([0.03, h]).quadTo([0.2, 0.42], [0.18, 0.29], 3).quadTo([0.16, 0.2], [0.04, 0.2], 3).moveTo([0.1, 0.2]).quadTo([0.15, 0.05], [0.21, 0.01], 3) })],
    A: [0.23, G((p) => { p.moveTo([0.01, 0]).quadTo([0.05, 0.3], [0.1, h], 3).lineTo([0.16, h]).lineTo([0.19, 0]).moveTo([0.05, 0.17]).lineTo([0.17, 0.17]).moveTo([0.04, 0.4]).lineTo([0.18, 0.4]) })],
    N: [0.23, G((p) => { p.moveTo([0.03, 0]).lineTo([0.03, h]).moveTo([0.03, 0.34]).quadTo([0.12, 0.45], [0.18, 0.32], 3).lineTo([0.18, 0.08]).quadTo([0.18, 0], [0.22, 0.02], 3) })],
    '.': [0.12, G((p) => { p.moveTo([0.03, 0.2]).lineTo([0.08, 0.2]) })],
    H: [0.23, G((p) => { p.moveTo([0.03, 0]).lineTo([0.03, h]).moveTo([0.03, 0.22]).quadTo([0.17, 0.3], [0.18, 0.14], 3).quadTo([0.18, 0.04], [0.14, -0.02], 3) })],
    O: [0.23, G((p) => { p.circle([0.1, 0.2], 0.09, 0.19, 8) })],
    T: [0.21, G((p) => { p.moveTo([0, 0.36]).quadTo([0.1, 0.43], [0.19, 0.38], 3).moveTo([0.09, 0.38]).quadTo([0.01, 0.2], [0.05, 0.05], 3).quadTo([0.1, -0.03], [0.18, 0.06], 3) })],
    E: [0.22, G((p) => { p.moveTo([0.19, 0.34]).quadTo([0.1, 0.44], [0.04, 0.32], 3).quadTo([-0.02, 0.18], [0.05, 0.06], 3).quadTo([0.11, -0.03], [0.19, 0.06], 3).moveTo([0.02, 0.2]).lineTo([0.16, 0.2]) })],
    L: [0.18, G((p) => { p.moveTo([0.03, h]).lineTo([0.03, 0.02]).quadTo([0.12, -0.02], [0.17, 0.08], 3) })],
  }
  let u = 0; for (const c of 'GRAN.HOTEL') { const [a, p] = L[c]; w.add(p, u); u += a }
  const k = 1.92 / u; return w.paths.map((q) => q.map(([a, b]) => [(a - u / 2) * k, b] as [number, number]))
}

/** At night lamps on the ledges wash the attic and the tower, and the upper storeys more softly; the arcade is lit from inside. */
const lit = (p: V3, n: V3) => {
  const z = p[2] - LIFT, x = p[0] + ANCHOR[0], y = p[1] + ANCHOR[1]
  if (n[2] > 0.8 || y > 0.8 && x > -W[0] * -y + 1.2 + 0 * z && z < 27 && !(x < 4 && y < 4)) return 0
  if (z > 17.9) return 1
  return z > 9.5 ? 0.6 : z < 5 ? 0.35 : 0.2
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-gran-hotel', `mallorca-gran-hotel${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: { ...MARES, floodlight: lit } }, { part: p.ochre, material: { ...finish('ochre-tile', 0xd9b083), floodlight: lit } },
      { part: p.blue, material: { ...finish('cobalt-tile', 0x4a62a8), floodlight: lit } }, { part: p.glass, material: PALETTE.window },
      { part: p.dark, material: finish('iron-and-shutters', 0x5d504b) }, { part: p.sky, material: PALETTE.glass },
    ], detail ? 38000 : 8000, detail ? 1490000 : 248000, close)
  }
}
