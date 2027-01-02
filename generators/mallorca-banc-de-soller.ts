/**
 * Banc de Soller, Placa de la Constitucio, Soller (1912): Joan Rubio i Bellver's bank of rock-faced grey stone. Two round
 * balconies meet at the open corner loggia under a lion, a sun and the ribbon BANCO DE SOLLER; web-like iron grilles,
 * a great round portal, dark timber eaves under a tiled roof.
 *
 * Frame: x runs along the west front (towards the church) from the street corner, -y out of it; the long front on Carrer de
 * Sa Lluna is on the left. Bearing 70.93.
 * PARTY WALLS, plain: the south side (house on the lane, cadastre 5820027) and the whole east end. The eaves reach out over
 * the two streets and over the bank's own low side wings only.
 * Helpers come from mallorca-llotja.ts: merge that file first.
 *
 * SOURCES
 * - OSM way/696730889 (ODbL): outline. It stops 4.2 m short on the west front: the photos show the main front 11.0 m long and a
 *   low wing beyond it, which fill the whole gap up to the next house in the cadastre.
 * - Cadastre 5820001DE7052S, built 1912 (Direccion General del Catastro, INSPIRE building parts): outline, storeys, the neighbours.
 *   http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx
 * - PNOA aerial (CC BY 4.0 scne.es): the roof. https://www.ign.es/wms-inspire/pnoa-ma
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>). Solved with a camera:
 *   "Mallorca, Soller, Bank.JPG": Wistula, CC BY-SA 4.0; "Soller Banc de Soller-4295.jpg": Isiwal, CC BY-SA 4.0;
 *   "011 Antic Banc de Soller, pl. Constitucio.jpg", "012 Placa de la Constitucio (Soller), al fons l'antic Banc de Soller.jpg":
 *   Enric, CC BY-SA 4.0; "Mallorca - Banco de Soller building.jpg": Ingo Mehling, CC BY-SA 3.0
 *   Others: "007" and "084" of the series by Enric; "Mallorca - Banco de Soller.jpg": Ingo Mehling, CC BY-SA 3.0;
 *   "Christmas decorations in Soller 12.jpg": Kritzolina, CC BY-SA 4.0; "Banco de Soller - 2013-Aug-08 - by Stromare.JPG", CC BY-SA 3.0;
 *   "Bank Soller Mallorca.jpg": Olaf Meister, CC BY-SA 4.0; "Plaza de la Constitucion. Soller.jpg": Jose Luis Filpo Cabana, CC BY 3.0
 * - Architect: https://ca.wikipedia.org/wiki/Banc_de_S%C3%B3ller, https://ca.wikipedia.org/wiki/Joan_Rubi%C3%B3_i_Bellver
 *
 * NUMBERS (heights over the pavement at the corner)
 * - Measured from the five solved photos (about 7 px rms): every opening, balconies, ribbon, eaves at 14.4. Their scale is set by the
 *   distance from the corner to the next house (13.2 m) and agrees with a passer-by of 1.6 m; good to about 4 percent.
 * - The survey (SITIBSA 1:5000) has only one height for the whole block.
 * - Estimated: the long front beyond 11 m from the corner (seen only at a flat angle), the depth of loggia and portal, the
 *   roof's slope, the east wing, everything at the back.
 *
 * LEFT OUT: the tenant's gold signs, the street lamp, flagpole and downpipes, the zigzag joints between the blocks.
 */
import earcut from 'earcut'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, block, course, face, flat, rect, reveal, write, type Face, type UZ } from './mallorca-llotja'

const LIFT = 0.15 // the pavement at the corner above y = 0
const KE = -0.31, KN = 3.9, DE = 0.32729, DN = -0.94492 // the street corner and the west front's direction, metres east and north of 2.7156, 39.7662
const loc = (e: number, n: number): UZ => [(e - KE) * DE + (n - KN) * DN, -(e - KE) * DN + (n - KN) * DE]
const ANCHOR = loc(10.4, 1.2)

export function build(detail: boolean) {
  const rough = new Part(), stone = new Part(), tile = new Part(), wood = new Part(), green = new Part(), glass = new Part(), iron = new Part()
  const NL = 21.94, MAIN = 10.97, SIDE = 13.05, LONG = 17.3, TOP = 14.45
  const far = loc(21.16, 8.43), dn: UZ = [far[0] / NL, far[1] / NL], nN: UZ = [-dn[1], dn[0]] // along the long front away from the corner; out of it
  const FW = face([0, -1], 0), FN = face(nN, 0) // on the long front u is minus the distance from the corner
  const at = (F: Face, u: number, d: number): UZ => { const q = F(u, 0, d); return [q[0], q[1]] }
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  // ---- small tools
  const area = (o: UZ[]) => o.reduce((s, q, i) => { const r = o[(i + 1) % o.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0)
  const ccw = (o: UZ[]) => (area(o) > 0 ? o : [...o].reverse())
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
  const plate = (p: Part, F: Face, o0: UZ[], a: number, b: number) => { const o = ccw(o0); fill(p, (q) => F(q[0], q[1], b), o); o.forEach((q, i) => { const r = o[(i + 1) % o.length]; p.quad(F(q[0], q[1], a), F(r[0], r[1], a), F(r[0], r[1], b), F(q[0], q[1], b)) }) }
  const disc = (u: number, z: number, r: number, n: number, s = 1): UZ[] => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) * 2 * Math.PI) / n; return [u + r * s * Math.cos(t), z + r * Math.sin(t)] as UZ })
  const cone = (p: Part, F: Face, u: number, z: number, r: number, h: number, d = 0, n = 6) => { const o = disc(u, z, r, n); for (let k = 0; k < n; k++) p.tri(F(o[k][0], o[k][1], d - 0.05), F(o[(k + 1) % n][0], o[(k + 1) % n][1], d - 0.05), F(u, z, d + h)) }
  const box = (u0: number, u1: number, z0: number, z1: number): UZ[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
  /** Solid of revolution about an upright axis: rings [radius, height]. */
  const turn = (p: Part, c: UZ, prof: [number, number][], n: number) => { const r = prof.map(([a, z]) => Array.from({ length: n }, (_, i): V3 => { const t = ((i + 0.5) * 2 * Math.PI) / n; return [c[0] + a * Math.cos(t), c[1] + a * Math.sin(t), z] })); p.loft(r); p.cap(r[0], false); p.cap(r[r.length - 1], true) }

  // ---- openings: holes in the walls, and the places where no rough block may stand
  const holes = new Map<Face, UZ[][]>([[FW, []], [FN, []]]), keep = new Map<Face, [number, number, number, number][]>([[FW, []], [FN, []]])
  const free = (F: Face, u0: number, u1: number, z0: number, z1: number) => keep.get(F)!.push([u0, u1, z0, z1])
  /** An opening with smooth splayed sides: pairs of points, in the wall face and at the depth D, and what closes it. */
  const splay = (F: Face, prs: [UZ, UZ][], D: number, inn: Part | null, top = 99): UZ[] => {
    const q = area(prs.map((p) => p[0])) > 0 ? prs : [...prs].reverse(), o = q.map((p) => p[0]), i = q.map((p) => p[1]), us = o.map((p) => p[0]), zs = o.map((p) => p[1])
    holes.get(F)!.push(o); o.forEach((p, j) => { const e = (j + 1) % o.length; stone.quad(F(p[0], p[1], 0), F(o[e][0], o[e][1], 0), F(i[e][0], i[e][1], -D), F(i[j][0], i[j][1], -D)) })
    if (inn) fill(inn, (p) => F(p[0], p[1], -D), i)
    free(F, Math.min(...us) - 0.03, Math.max(...us) + 0.03, Math.min(...zs) - 0.2, Math.min(top, Math.max(...zs))); return i
  }
  /** The bank's own window shape: a plain rectangle inside, its smooth sides pinched at the foot and the head. */
  const bottle = (a: number, b: number, z0: number, z1: number, k: number): [UZ, UZ][] => ([[a, z0], [b, z0], [b + k, z0 + 0.32], [b + k, z1 - 0.5], [b + 0.02, z1 - 0.2], [b + 0.02, z1 + 0.03], [a - 0.02, z1 + 0.03], [a - 0.02, z1 - 0.2], [a - k, z1 - 0.5], [a - k, z0 + 0.32]] as UZ[]).map((q) => [q, [Math.min(b, Math.max(a, q[0])), Math.min(z1, q[1])]])
  const plain = (o: UZ[], k: number): [UZ, UZ][] => { const us = o.map((q) => q[0]), a = Math.min(...us) + k, b = Math.max(...us) - k; return o.map((q) => [q, [Math.min(b, Math.max(a, q[0])), q[1]]]) }
  /** Rock-faced lintel: a rough lump over the opening, scalloped below. */
  const lump = (F: Face, u: number, h: number, z: number, t: number) => {
    const o: UZ[] = detail ? [[u - h, z - 0.06], [u - h * 0.5, z + 0.02], [u, z - 0.03], [u + h * 0.5, z + 0.02], [u + h, z - 0.06], [u + h * 0.95, z + t * 0.45], [u + h * 0.45, z + t * 0.95], [u - h * 0.3, z + t], [u - h * 0.9, z + t * 0.5]] : [[u - h, z - 0.02], [u + h, z - 0.02], [u + h * 0.5, z + t], [u - h * 0.5, z + t]]
    const c: UZ = [u + (rnd() - 0.5) * h * 0.4, z + t * 0.42]; o.forEach((q, i) => { const r = o[(i + 1) % o.length]; rough.quad(F(q[0], q[1], 0), F(r[0], r[1], 0), F(r[0], r[1], 0.09), F(q[0], q[1], 0.09)); rough.tri(F(q[0], q[1], 0.09), F(r[0], r[1], 0.09), F(c[0], c[1], 0.2)) }); free(F, u - h, u + h, z, z + t * 0.9)
  }
  const sill = (F: Face, u: number, h: number, z: number) => { if (detail) course(stone, F, u - h, u + h, [[0, z - 0.2], [0.1, z - 0.14], [0.17, z - 0.06], [0.17, z - 0.01], [0, z + 0.01]], true); else course(stone, F, u - h, u + h, [[0, z - 0.18], [0.15, z - 0.05], [0, z + 0.01]], true) }
  const slats = (F: Face, i: UZ[], D: number) => { if (!detail) return; const us = i.map((q) => q[0]), a = Math.min(...us), b = Math.max(...us), z0 = Math.min(...i.map((q) => q[1])), z1 = Math.max(...i.map((q) => q[1])) - 0.16, n = Math.round((z1 - z0) / 0.2), e: UZ[] = []; for (let k = 0; k < n; k++) { const z = z0 + 0.04 + ((z1 - z0) * k) / n; e.push([-D - 0.01, z], [-D + 0.06, z + 0.03]) } course(green, F, a + 0.05, b - 0.05, [...e, [-D - 0.01, z1]]); bar(green, F, [[(a + b) / 2, z0], [(a + b) / 2, z1 + 0.1]], 0.07, -D, -D + 0.08) }
  /** A window with closed shutters, shouldered head, rough lintel and sill. */
  const shut = (F: Face, a: number, b: number, z0: number, z1: number, t = 0.6) => {
    const m = (a + b) / 2, h = (b - a) / 2, i = splay(F, bottle(a, b, z0, z1, 0.24), 0.28, green)
    slats(F, i, 0.28); sill(F, m, h + 0.26, z0); if (t) lump(F, m, h + 0.24, z1 + 0.03, t)
  }
  const arch = (u: number, h: number, z0: number, z1: number, n = detail ? 12 : 5): UZ[] => [[u - h, z0], [u + h, z0], ...Array.from({ length: n + 1 }, (_, i): UZ => { const t = (i * Math.PI) / n; return [u + h * Math.cos(t), z1 - h + h * Math.sin(t)] })]
  const metal = detail ? iron : stone
  /** Tests and cuts lines at an arched opening. */
  const clipper = (i: UZ[]) => {
    const us = i.map((q) => q[0]), c: UZ = [(Math.min(...us) + Math.max(...us)) / 2, 0], z1 = Math.max(...i.map((q) => q[1])), z0 = Math.min(...i.map((q) => q[1])), h = (Math.max(...us) - Math.min(...us)) / 2 - 0.01; c[1] = z1 - h * 0.95
    const inn = (q: UZ) => { const x = Math.abs(q[0] - c[0]), s = z1 - h; return q[1] >= z0 && (q[1] < s ? x <= h : Math.hypot(x, q[1] - s) <= h) }
    const clip = (a: UZ, b: UZ): UZ[] | null => { const p = inn(a), q = inn(b); if (!p && !q) return null; if (p && q) return [a, b]; let lo = p ? a : b, hi = p ? b : a; for (let k = 0; k < 9; k++) { const m: UZ = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2]; if (inn(m)) lo = m; else hi = m } return p ? [a, lo] : [lo, b] }
    return { c, z0, z1, h, clip }
  }
  /** The portal's grille: uprights, crossing diagonals with a flower on each crossing, paired scrolls between. */
  const lattice = (F: Face, i: UZ[], d: number) => {
    const { c, z0, z1, h, clip } = clipper(i), w = h / 2, H = 0.62, put = (p: UZ[], t: number, e = 0) => { for (let k = 0; k + 1 < p.length; k++) { const s = clip(p[k], p[k + 1]); if (s) bar(metal, F, s, t, d, d + 0.03 + e, false, false) } }
    for (let k = -1; k <= 1; k++) put([[c[0] + k * w, z0], [c[0] + k * w, z1 - h], [c[0] + k * w, z1]], 0.035)
    for (let z = z0 + H / 2; z < z1; z += H) put([[c[0] - h, z], [c[0], z], [c[0] + h, z]], 0.026)
    if (!detail) return
    for (let z = z0 - H / 2; z < z1; z += H) for (let k = -2; k < 2; k++) { const x = c[0] + k * w; put([[x, z], [x + w / 2, z + H / 2], [x + w, z + H]], 0.022, 0.01); put([[x + w, z], [x + w / 2, z + H / 2], [x, z + H]], 0.022, 0.01)
      for (const s of [-1, 1]) put([[x + w / 2, z + H * 0.62], [x + w / 2 + s * 0.13, z + H * 0.78], [x + w / 2 + s * 0.11, z + H * 0.93], [x + w / 2 + s * 0.03, z + H * 0.88]], 0.018, 0.015)
      const m: UZ = [x + w / 2, z + H / 2]; if (clip(m, [m[0] + 0.08, m[1] + 0.08]) && clip(m, [m[0] - 0.08, m[1] + 0.08])) plate(metal, F, disc(m[0], m[1], 0.06, 7), d + 0.03, d + 0.06) }
  }
  /** A web of wrought iron spun from one point, cut to the opening. */
  const web = (F: Face, i: UZ[], d: number, step: number) => {
    const { c, z0, z1, h, clip } = clipper(i)
    if (!detail) { bar(metal, F, [[c[0], z0], [c[0], z1]], 0.07, d, d + 0.03, false, false); for (const f of [0.33, 0.66]) bar(metal, F, [[c[0] - h, z0 + (z1 - h - z0) * f * 1.4], [c[0] + h, z0 + (z1 - h - z0) * f * 1.4]], 0.07, d, d + 0.03, false, false); return }
    const n = 13, R: UZ[][] = []; for (let k = 0; k * step < z1 - z0 + h; k++) R.push(Array.from({ length: n }, (_, j) => { const t = ((j + (k % 2) / 2) * 2 * Math.PI) / n + 0.1, r = 0.12 + k * step * (1 + 0.1 * Math.sin(j * 2.3 + k)); return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] as UZ }))
    for (let k = 0; k + 1 < R.length; k++) for (let j = 0; j < n; j++) for (const e of [j, (j + (k % 2 ? 1 : n - 1)) % n]) { const s = clip(R[k][j], R[k + 1][e]); if (s) bar(metal, F, s, 0.027, d, d + 0.03, false, false) }
  }
  /** Scrolls either side of a stem. */
  const scroll = (F: Face, i: UZ[], d: number) => {
    const us = i.map((q) => q[0]), a = Math.min(...us), b = Math.max(...us), c = (a + b) / 2, z0 = Math.min(...i.map((q) => q[1])), z1 = Math.max(...i.map((q) => q[1])), h = (b - a) / 2 - 0.02
    bar(metal, F, [[c, z0], [c, z1]], detail ? 0.035 : 0.06, d, d + 0.03, false, false); if (!detail) return
    const n = Math.round((z1 - z0) / 0.3); for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const z = z0 + ((z1 - z0) * k) / n; bar(metal, F, [[c, z], [c + s * h * 0.7, z + 0.06], [c + s * h, z + 0.17], [c + s * h * 0.65, z + 0.24], [c + s * h * 0.4, z + 0.16]], 0.03, d, d + 0.03, false, false) }
  }
  const slit = (F: Face, a: number, b: number) => { const i = splay(F, bottle(a, b, 2.27, 4.52, 0.2), 0.36, glass); scroll(F, i, -0.32); sill(F, (a + b) / 2, (b - a) / 2 + 0.24, 2.27); lump(F, (a + b) / 2, (b - a) / 2 + 0.34, 4.57, 0.6) }
  const big = (F: Face, u: number, h: number, z1: number) => {
    const c = z1 - h, side: UZ[] = [[h, 2.2], [h + 0.28, 2.6], [h + 0.28, c - 0.55], [h + 0.11, c - 0.2]], na = detail ? 12 : 5
    const o: UZ[] = [...side.map((q): UZ => [u + q[0], q[1]]), ...Array.from({ length: na + 1 }, (_, i): UZ => { const t = (i * Math.PI) / na; return [u + (h + 0.11) * Math.cos(t), c + (h + 0.11) * Math.sin(t)] }), ...[...side].reverse().map((q): UZ => [u - q[0], q[1]])]
    const i = splay(F, o.map((q): [UZ, UZ] => [q, q[1] > c ? [u + ((q[0] - u) * h) / (h + 0.11), c + ((q[1] - c) * h) / (h + 0.11)] : [Math.min(u + h, Math.max(u - h, q[0])), q[1]]]), 0.42, glass, c + 0.1); web(F, i, -0.38, 0.2); sill(F, u, h + 0.34, 2.2)
    // rough wedge stones round the arch
    const n = detail ? 11 : 5, r = h + 0.13, s = z1 - h; for (let k = 0; k < n; k++) { const a = (Math.PI * k) / n + 0.03, b = (Math.PI * (k + 1)) / n - 0.03, L = r + (k % 2 ? 0.5 : 0.62), P = (t: number, x: number, d: number) => F(u + x * Math.cos(t), s + x * Math.sin(t), d), q = [P(a, r, 0), P(a, L, 0), P(b, L, 0), P(b, r, 0)], c = P((a + b) / 2 + 0.02, (r + L) / 2, 0.13); q.forEach((v, j) => rough.tri(v, q[(j + 1) % 4], c)) }
    for (let k = 0; k < 6; k++) { const t = (k * Math.PI) / 12, x = (r + 0.62) * Math.cos(t); free(F, u - x, u + x, s, s + (r + 0.62) * Math.sin(t + 0.2)) }
  }
  /** A small square light: a stone slab pierced with round holes, set back. */
  const vent = (F: Face, u: number, z: number, w = 0.21) => {
    splay(F, plain(box(u - w - 0.05, u + w + 0.05, z - w, z + w + 0.03), 0.05), 0.16, detail ? stone : green)
    if (detail) { for (const [a, b] of [[-0.08, 0.09], [0.08, 0.06], [-0.05, -0.09], [0.09, -0.09]]) plate(green, F, disc(u + a, z + b, 0.052, 6), -0.165, -0.09); lump(F, u, w + 0.12, z + w + 0.04, 0.2) }
  }
  const pair = (F: Face, u: number, z: number) => { for (const s of [-1, 1]) vent(F, u + s * 0.33, z, 0.19); sill(F, u, 0.68, z - 0.19) }
  /** The attic group: two slits with a post between and a square light on each side, on one long sill. */
  const attic = (F: Face, u: number) => { for (const s of [-1, 1]) { const i = splay(F, plain(box(u + s * 0.35 - 0.22, u + s * 0.35 + 0.22, 13.05, 14.22), 0.05), 0.17, green); slats(F, i, 0.17); vent(F, u + s * 0.98, 13.3) } sill(F, u, 1.3, 13.05) }

  // ---- west front
  slit(FW, 1.3, 1.9); big(FW, 4.15, 1.1, 5.1); slit(FW, 5.95, 6.4); slit(FW, 9.55, 10.0)
  shut(FW, 3.95, 4.68, 7.22, 9.03); shut(FW, 5.48, 6.45, 7.22, 10.15, 0.72); shut(FW, 7.4, 8.05, 7.22, 9.0); shut(FW, 9.65, 10.2, 7.22, 8.92)
  vent(FW, 4.15, 10.15); vent(FW, 5.95, 11.3); vent(FW, 7.75, 10.12); vent(FW, 9.9, 10.05); attic(FW, 6.15); pair(FW, 9.0, 13.2)
  // the low wing on the lane
  shut(FW, 11.3, 11.8, 7.9, 9.25, 0.5); shut(FW, 11.3, 11.8, 4.95, 6.25, 0.5); { const o = arch(11.55, 0.36, 1.98, 3.15, detail ? 8 : 4), i = splay(FW, o.map((q): [UZ, UZ] => [q, q]), 0.3, glass); scroll(FW, i, -0.26) }
  // ---- long front
  slit(FN, -1.95, -1.4); big(FN, -3.95, 0.9, 5.1)
  shut(FN, -4.35, -3.8, 7.22, 8.98); shut(FN, -5.92, -5.18, 7.22, 10.1, 0.72); shut(FN, -7.35, -6.8, 7.22, 8.96); shut(FN, -10.95, -10.3, 7.22, 8.9)
  vent(FN, -4.0, 9.98); vent(FN, -5.5, 11.2); vent(FN, -7.05, 9.95); vent(FN, -10.6, 9.9); attic(FN, -5.75); pair(FN, -8.65, 13.05)
  shut(FN, -13.15, -12.65, 7.7, 9.35, 0.5); shut(FN, -14.2, -13.7, 7.7, 9.35, 0.5); big(FN, -12.95, 0.7, 4.7)
  for (const u of [-13.7, -14.8]) { const i = splay(FN, plain(box(u - 0.2, u + 0.2, 11.75, 12.95), 0.05), 0.17, green); slats(FN, i, 0.17) }
  for (const F of [FW, FN]) { const s = F === FW ? 1 : -1; for (const [c, z0, z1] of [[1.12, 12.6, 13.95], [0.56, 13.35, 14.3]]) { const i = splay(F, plain(box(s * c - 0.17, s * c + 0.17, z0, z1), 0.05), 0.17, green); slats(F, i, 0.17) } }

  // ---- the great portal: a smooth stilted ring, a deep vault and a grille door
  { const u = -8.75, h = 1.95, z1 = 5.66, z0 = 0.4, Zf = 0.78, V = 2.2, n = detail ? 16 : 6, o = arch(u, h, z0, z1, n), out = arch(u, h + 0.5, 2.95, z1 + 0.42, n)
    holes.get(FN)!.push(ccw(o)); { const c = [...ccw(o)].reverse(), k = c.findIndex((q, i) => q[1] === z0 && c[(i + 1) % c.length][1] === z0); reveal(stone, FN, [...c.slice(k + 1), ...c.slice(0, k + 1)], 0, -V, false) }
    const O = out.slice(2), I = o.slice(2); for (let i = 0; i + 1 < O.length; i++) { const f = (q: UZ, d: number) => FN(q[0], q[1], d); stone.quad(f(O[i], 0.14), f(O[i + 1], 0.14), f(I[i + 1], 0.14), f(I[i], 0.14)); stone.quad(f(O[i], 0), f(O[i + 1], 0), f(O[i + 1], 0.14), f(O[i], 0.14)); stone.quad(f(I[i], 0.14), f(I[i + 1], 0.14), f(I[i + 1], 0), f(I[i], 0)) }
    for (const s of [-1, 1]) { const a = u + s * h, b = u + s * (h + 0.5); block(stone, FN, Math.min(a, b), Math.max(a, b), 2.8, z1 - h, 0, 0.14, 'bt'); const c = u + s * (h + 0.3); block(stone, FN, Math.min(a, c), Math.max(a, c), 0, 2.8, 0, 0.1, 'bt') }
    free(FN, u - h - 0.5, u + h + 0.5, 0, z1 - 0.6); for (let k = 0; k < 7; k++) { const t = (k * Math.PI) / 14, x = (h + 0.5) * Math.cos(t); free(FN, u - x, u + x, z1 - h, z1 - h + (h + 0.42) * Math.sin(t + 0.16)) }
    const G: Face = (a, z, d) => FN(a, z, d - V), dr = arch(u, 1.12, Zf, 4.0, detail ? 12 : 5); fill(stone, (q) => G(q[0], q[1], 0), ccw(o), [ccw(dr)]); reveal(stone, G, [...ccw(dr)].reverse(), 0, -0.3); fill(green, (q) => G(q[0], q[1], -0.3), ccw(dr)); lattice(G, dr, -0.14)
block(stone, FN, u - h + 0.02, u + h - 0.02, z0 - 0.02, Zf, -V, detail ? -0.62 : -0.45, 'bulr'); if (detail) block(stone, FN, u - h + 0.02, u + h - 0.02, z0 - 0.02, 0.59, -0.62, -0.24, 'bulr')
  }

  // ---- the open loggia at the corner: stepped jambs, scalloped lintels, a carved column, two shuttered doors inside
  { const Z0 = 7.0, Z1 = 10.28, W = 2.32, D = 0.95
    const jamb = (s: number): UZ[] => detail ? [[0, Z0], [s * W, Z0], [s * W, 9.3], [s * 2.12, 9.3], [s * 2.12, 9.55], [s * 1.9, 9.55], [s * 1.9, 9.85], [s * 1.62, 9.98], [s * 1.3, 10.22], [s * 0.9, 10.18], [s * 0.55, Z1], [0, Z1]] : [[0, Z0], [s * W, Z0], [s * W, 9.3], [s * 1.9, 9.6], [s * 1.3, 10.2], [0, Z1]]
    for (const [F, s] of [[FW, 1], [FN, -1]] as [Face, number][]) { const o = jamb(s); for (let i = 1; i + 1 < o.length; i++) { const a = o[i], b = o[i + 1], q = [F(a[0], a[1], 0), F(b[0], b[1], 0), F(b[0], b[1], -0.5), F(a[0], a[1], -0.5)]; if (s < 0) q.reverse(); flat(stone, q) } free(F, Math.min(0, s * W), Math.max(0, s * W), Z0 - 0.6, Z1 + 0.05) }
    // the room behind: two walls parallel to the fronts, a floor and a ceiling; jamb returns of the front wall
    const a = at(FW, W + 0.35, -0.5), b0 = at(FN, -W - 0.35, -0.5), c = [FW, FN].map((F) => F), I: UZ = (() => { const p = at(c[0], 0, -D), q = at(c[1], 0, -D); const t = ((q[0] - p[0]) * nN[0] + (q[1] - p[1]) * nN[1]) / nN[0]; return [p[0] + t, p[1]] })()
    const pa = at(FW, W + 0.35, 0), pb = at(FN, -W - 0.35, 0), wa: UZ = [pa[0], I[1]], wb: UZ = [pb[0] + (-nN[0]) * D, pb[1] + (-nN[1]) * D]
    const wall = (p: UZ, q: UZ) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t: UZ = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], F: Face = (u, z, d) => [p[0] + t[0] * u + t[1] * d, p[1] + t[1] * u - t[0] * d, z]; return { F, l } }
    // the back walls, seen from the balconies
    for (const [p, q] of [[I, wa], [wb, I]] as [UZ, UZ][]) { const { F, l } = wall(p, q), m = p === I ? 0.56 : l - 0.56, o = box(m - 0.47, m + 0.47, Z0 + 0.02, 9.12); fill(rough, (v) => F(v[0], v[1], 0), box(0, l, Z0, 10.4), [o]); reveal(stone, F, [...o].reverse(), 0, -0.2); fill(green, (v) => F(v[0], v[1], -0.2), o); slats(F, o, 0.2); if (detail) block(stone, F, m - 0.22, m + 0.22, 9.55, 9.95, 0, 0.07) }
    for (const [p, q] of [[wa, a], [b0, wb]] as [UZ, UZ][]) { const { F, l } = wall(p, q); rect(rough, F, 0, l, Z0, 10.4, 0) }
    for (const [F, s] of [[FW, 1], [FN, -1]] as [Face, number][]) { const u = [s * W, s * (W + 0.35)], z = [Z0, 10.4], v = [F(u[0], z[0], -0.5), F(u[1], z[0], -0.5), F(u[1], z[1], -0.5), F(u[0], z[1], -0.5)]; flat(rough, s > 0 ? v.reverse() : v) }
    const plan: UZ[] = [[0, 0], pa, wa, I, wb, pb]; fill(stone, (q) => [q[0], q[1], Z0], ccw(plan)); fill(stone, (q) => [q[0], q[1], 10.38], ccw(plan), [], false)
    // the inner faces of the two lintels
    for (const [F, s] of [[FW, 1], [FN, -1]] as [Face, number][]) { const v: UZ[] = [...jamb(s).slice(2).map((q): UZ => [q[0] || s * 0.1, q[1]]), [s * 0.1, 10.38], [s * W, 10.38]]; const u = [F(0, Z1, 0), F(s * 0.5, Z1, 0), F(s * 0.5, Z1, -0.5)]; if (detail) flat(stone, s > 0 ? u.reverse() : u); fill(rough, (q) => F(q[0], q[1], -0.5), ccw(v), [], false) }
    const k = at(FW, 0.2, -0.2); turn(stone, k, detail ? [[0.24, Z0], [0.24, 7.55], [0.29, 7.6], [0.29, 7.72], [0.2, 7.82], [0.19, 9.72], [0.24, 9.78], [0.2, 9.84], [0.3, 10.08], [0.3, 10.2], [0.3, 10.39]] : [[0.22, Z0], [0.2, 9.75], [0.3, 10.1], [0.3, 10.39]], detail ? 10 : 6)
    if (detail) for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const t = Math.PI * (0.72 + j * 0.28) + (i % 2) * 0.4, F = face([Math.cos(t), Math.sin(t)], 0.185, k[0], k[1]); cone(stone, F, 0, 7.98 + i * 0.2, 0.07, 0.05, 0, 4) }
  }

  // ---- the two round balconies on stepped rings, pierced with round holes
  for (const F of [FW, FN]) { const s = F === FW ? 1 : -1, c = s * 1.52, n = detail ? 14 : 7, rim = (r: number, e = 0): UZ[] => Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI - (i * Math.PI) / n; return at(F, c + r * Math.cos(t), r * 0.96 * Math.sin(t) - e) })
    const ringed = (p: Part, prof: [number, number][]) => { for (let j = 0; j + 1 < prof.length; j++) { const A = rim(prof[j][0]), B = rim(prof[j + 1][0]); for (let i = 0; i < n; i++) p.quad([...A[i], prof[j][1]], [...A[i + 1], prof[j][1]], [...B[i + 1], prof[j + 1][1]], [...B[i], prof[j + 1][1]]) } }
    ringed(stone, detail ? [[0.02, 4.78], [0.16, 4.8], [0.17, 5.1], [0.4, 5.12], [0.42, 5.4], [0.72, 5.42], [0.75, 5.74], [1.04, 5.76], [1.08, 6.08], [1.34, 6.2], [1.43, 6.34], [1.43, 6.42], [1.33, 6.47], [1.33, 7.4], [1.4, 7.43], [1.4, 7.52], [1.16, 7.52], [1.16, 6.6], [0.01, 6.6]] : [[0.02, 4.85], [0.42, 5.1], [0.44, 5.42], [0.98, 5.46], [1.02, 6.05], [1.42, 6.2], [1.42, 6.42], [1.34, 6.5], [1.34, 7.52], [1.16, 7.52], [1.16, 6.6], [0.01, 6.6]])
    const H = detail ? 7 : 5; for (let i = 0; i < H; i++) { const t = Math.PI * (0.09 + (0.82 * (i + 0.5)) / H), p = at(F, c + 1.33 * Math.cos(t), 1.33 * 0.96 * Math.sin(t)), q = at(F, c, 0), l = Math.hypot(p[0] - q[0], p[1] - q[1]), G = face([(p[0] - q[0]) / l, (p[1] - q[1]) / l], 0, p[0], p[1]); if (detail) { bar(stone, G, disc(0, 7.02, 0.17, 8), 0.06, -0.03, 0.05, true); plate(green, G, disc(0, 7.02, 0.11, 8), -0.06, 0.03) } else plate(green, G, disc(0, 7.02, 0.13, 5), -0.05, 0.06) }
    free(F, c - 1.4, c + 1.4, 6.0, 7.5); free(F, c - 0.8, c + 0.8, 4.95, 6.0) }

  // ---- BANCO DE SOLLER: a waving ribbon either side of the corner
  { const w = (x: number) => 11.3 - 0.13 * x + 0.05 * Math.sin(x * 2.6), S: Record<string, [number, UZ[][]]> = { B: [0.7, [[[0, 0], [0, 1], [0.38, 1], [0.48, 0.85], [0.48, 0.65], [0.36, 0.53], [0.52, 0.4], [0.52, 0.15], [0.4, 0], [0, 0]], [[0, 0.53], [0.36, 0.53]]]], A: [0.72, [[[0, 0], [0.27, 1], [0.54, 0]], [[0.1, 0.33], [0.44, 0.33]]]], N: [0.72, [[[0, 0], [0, 1], [0.52, 0], [0.52, 1]]]], C: [0.7, [[[0.5, 0.85], [0.36, 1], [0.12, 1], [0, 0.78], [0, 0.22], [0.12, 0], [0.36, 0], [0.5, 0.15]]]], O: [0.74, [[[0.14, 0], [0, 0.25], [0, 0.75], [0.14, 1], [0.4, 1], [0.54, 0.75], [0.54, 0.25], [0.4, 0], [0.14, 0]]]], S: [0.68, [[[0.48, 0.85], [0.36, 1], [0.12, 1], [0, 0.84], [0.04, 0.62], [0.46, 0.4], [0.5, 0.16], [0.38, 0], [0.12, 0], [0, 0.15]]]], L: [0.6, [[[0, 1], [0, 0], [0.44, 0]]]], E: [0.64, [[[0.46, 1], [0, 1], [0, 0], [0.46, 0]], [[0, 0.52], [0.38, 0.52]]]], R: [0.7, [[[0, 0], [0, 1], [0.38, 1], [0.5, 0.82], [0.5, 0.66], [0.38, 0.5], [0, 0.5]], [[0.26, 0.5], [0.52, 0]]]] }
    for (const [F, s, text] of [[FW, 1, 'SOLLER'], [FN, -1, 'BANCO']] as [Face, number, string][]) {
      const a = 0.42, b = 4.0, n = detail ? 10 : 4, X = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n), o: UZ[] = [...X.map((x): UZ => [s * x, w(x)]), [s * (b - 0.12), w(b) + 0.32], [s * (b + 0.05), w(b) + 0.6], ...[...X].reverse().slice(1).map((x): UZ => [s * x, w(x) + 0.62])]
      plate(rough, F, o, 0, 0.12); for (let i = 0; i < 6; i++) { const x = 0.25 + i * 0.64, y = x + 0.64; free(F, Math.min(s * x, s * y), Math.max(s * x, s * y), w(y) - 0.02, w(x) + 0.64) }
      const h = 0.38, W = [...text].reduce((t, c) => t + S[c][0], 0) * h, L = s > 0 ? 0.62 : -3.72, k = 3.05 / W; let u = L
      for (const c of text) { for (const st of S[c][1]) bar(stone, F, st.map(([x, z]): UZ => { const U = u + x * h * k; return [U, w(Math.abs(U)) + 0.12 + z * h] }), detail ? 0.075 : 0.09, 0.1, 0.19, false, detail); u += S[c][0] * h * k }
    } }

  // ---- the corner carving: lion, sun, the little DE and a perching bird, turned to the square
  { const l = Math.hypot(nN[0], nN[1] - 1), n: UZ = [nN[0] / l, (nN[1] - 1) / l], F = face(n, 0.02)
    // a stone post behind them, up to the eaves
    plate(stone, F, [[-0.24, 10.42], [0.24, 10.42], [0.24, 13.3], [-0.24, 13.3]], -0.3, 0.05)
    if (detail) {
      const Y = 12.62, ring = (r: number, d: number, m = 12): V3[] => Array.from({ length: m }, (_, i) => { const t = (i * 2 * Math.PI) / m; return F(r * Math.cos(t), Y + r * 1.12 * Math.sin(t), d) }), R = [ring(0.27, 0.03), ring(0.26, 0.24), ring(0.17, 0.36)]
      for (let j = 0; j < 2; j++) for (let i = 0; i < 12; i++) stone.quad(R[j][i], R[j][(i + 1) % 12], R[j + 1][(i + 1) % 12], R[j + 1][i]); flat(stone, R[2])
      for (let i = 0; i < 14; i++) { const t = (i * 2 * Math.PI) / 14; bar(stone, F, [[0.2 * Math.cos(t), Y + 0.22 * Math.sin(t)], [0.33 * Math.cos(t + 0.12), Y + 0.37 * Math.sin(t + 0.12)], [0.4 * Math.cos(t - 0.1), Y - 0.04 + 0.44 * Math.sin(t - 0.1)]], 0.11, 0, 0.2 - (i % 2) * 0.05) } // the mane
      block(stone, F, -0.12, 0.12, Y - 0.06, Y + 0.07, 0.3, 0.52, 'b'); block(stone, F, -0.095, 0.095, Y - 0.24, Y - 0.18, 0.3, 0.46, 'b'); block(green, F, -0.09, 0.09, Y - 0.18, Y - 0.06, 0.3, 0.385, 'b') // muzzle, jaw, open mouth
      cone(stone, F, 0, Y + 0.06, 0.07, 0.1, 0.48, 4); for (const s of [-1, 1]) { cone(green, F, s * 0.1, Y + 0.13, 0.035, 0.04, 0.36, 5); bar(stone, F, [[s * 0.03, Y + 0.17], [s * 0.17, Y + 0.21]], 0.05, 0.3, 0.45); cone(stone, F, s * 0.2, Y + 0.28, 0.075, 0.2, 0.18, 4); block(stone, F, s * 0.14 - 0.08, s * 0.14 + 0.08, 11.88, 12.12, 0, 0.36) }
      bar(stone, F, [[-0.2, 13.0], [-0.1, 13.22], [0.06, 13.26], [0.14, 13.14], [0.06, 13.05]], 0.1, 0, 0.2) // the scroll over it
    } else { plate(stone, F, [[-0.34, 12.25], [0.34, 12.25], [0.38, 12.7], [0.2, 13.05], [-0.2, 13.05], [-0.38, 12.7]], -0.1, 0.24); block(stone, F, -0.14, 0.14, 12.4, 12.7, 0.2, 0.46, 'b') }
    const sh: UZ[] = [[-0.36, 11.85], [0.36, 11.85], [0.4, 11.5], [0.26, 11.16], [0, 10.98], [-0.26, 11.16], [-0.4, 11.5]]; plate(stone, F, sh, -0.15, 0.17)
    if (detail) { for (let i = 0; i < 18; i++) { const t = (i * Math.PI) / 9, r = i % 2 ? 0.29 : 0.34; bar(stone, F, [[0.17 * Math.cos(t), 11.46 + 0.17 * Math.sin(t)], [r * Math.cos(t), 11.46 + r * Math.sin(t)]], 0.04, 0.15, 0.23) } cone(stone, F, 0, 11.46, 0.16, 0.12, 0.17, 10); bar(stone, F, [[0, 11.53], [0, 11.44]], 0.04, 0.2, 0.33); for (const t of [-1, 1]) bar(stone, F, [[t * 0.02, 11.53], [t * 0.1, 11.54]], 0.03, 0.18, 0.28)
      block(stone, F, -0.17, 0.17, 10.7, 10.98, 0, 0.14); for (const q of [[[-0.12, 10.75], [-0.12, 10.93], [-0.05, 10.9], [-0.03, 10.84], [-0.05, 10.78], [-0.12, 10.75]], [[0.12, 10.93], [0.03, 10.93], [0.03, 10.75], [0.12, 10.75]], [[0.03, 10.84], [0.1, 10.84]]] as UZ[][]) bar(stone, F, q, 0.03, 0.12, 0.2)
      for (const s of [-1, 1]) bar(stone, F, [[s * 0.2, 11.1], [s * 0.3, 10.9], [s * 0.42, 10.7], [s * 0.6, 10.6], [s * 0.66, 10.74], [s * 0.54, 10.78]], 0.12, -0.6, 0.06) // the ribbon's curled ends
      cone(stone, F, 0, 10.55, 0.13, 0.26, 0.02); cone(stone, F, 0, 10.7, 0.06, 0.28, 0.04, 5) }
    else for (const s of [-1, 1]) bar(stone, F, [[s * 0.18, 11.05], [s * 0.55, 10.65]], 0.16, -0.6, 0.08) }

  // ---- the walls: smooth foot, rock-faced blocks above, the long front's upper part in flat paving beyond 10 m
  const skin = (F: Face, o: UZ[], hs: UZ[][]) => fill(rough, (q) => F(q[0], q[1], 0), ccw(o), hs)
  const FOOT = 1.86, W = 2.32, step = (s: number): UZ[] => detail ? [[s * W, 7.0], [s * W, 9.3], [s * 2.12, 9.3], [s * 2.12, 9.55], [s * 1.9, 9.55], [s * 1.9, 9.85], [s * 1.62, 9.98], [s * 1.3, 10.22], [s * 0.9, 10.18], [s * 0.55, 10.28], [0, 10.28]] : [[s * W, 7.0], [s * W, 9.3], [s * 1.9, 9.6], [s * 1.3, 10.2], [0, 10.28]]
  skin(FW, [[0, 0], [SIDE, 0], [SIDE, 11.45], [MAIN, 11.45], [MAIN, TOP], [0, TOP], ...[...step(1)].reverse(), [0, 7.0]], holes.get(FW)!)
  // the west wing's openings go into the same wall
  skin(FN, [[0, 0], [0, 7.0], ...step(-1), [0, TOP], [-LONG, TOP], [-LONG, 11.3], [-NL, 11.3], [-NL, 0]], holes.get(FN)!)
  const foot: UZ[] = detail ? [[0.1, 0], [0.1, FOOT - 0.12], [0.16, FOOT - 0.08], [0.16, FOOT], [0, FOOT + 0.05]] : [[0.12, 0], [0.12, FOOT], [0, FOOT + 0.05]]
  { const P = (prof: UZ[], ...e: [Face, number, number][]) => { for (const [F, a, b] of e) course(stone, F, a, b, [[0, prof[0][1]], ...prof], true) }; P(foot, [FW, -0.02, SIDE], [FN, -6.45, 0.02], [FN, -NL, -11.05]) }
  /** Rock-faced blocks: each a low off-centre pyramid, in broken courses. */
  const blocks = (F: Face, u0: number, u1: number, z0: number, z1: number) => {
    const H = detail ? 0.37 : 0.62, L = detail ? 0.78 : 1.6, n = Math.round((z1 - z0) / H), h = (z1 - z0) / n, ks = keep.get(F)!
    for (let j = 0; j < n; j++) { const z = z0 + j * h; // the stretches of this course between openings
      const cuts = ks.filter(([, , c, d]) => z + h * 0.75 > c && z + h * 0.25 < d).map(([a, b]) => [a, b]).sort((a, b) => a[0] - b[0]), spans: UZ[] = []; let from = u0; for (const [a, b] of [...cuts, [u1, u1]]) { if (Math.min(a, u1) - from > (detail ? 0.16 : 0.4)) spans.push([from, Math.min(a, u1)]); from = Math.max(from, b) }
      for (const [s0, s1] of spans) { let u = s0; while (u < s1 - 0.05) { let v = u + L * (0.65 + 0.7 * rnd()); if (s1 - v < L * 0.4) v = s1
      if (rnd() < (detail ? 0.97 : 0.42)) { const g = detail ? 0.012 : 0.05, q = [F(u + g, z + g, 0), F(v - g, z + g, 0), F(v - g, z + h - g, 0), F(u + g, z + h - g, 0)]; 
        if (detail) { const x = Math.min((v - u) * 0.28, 0.05 + 0.03 * rnd()), y = 0.05 + 0.03 * rnd(), t = q.map((_, i) => F(i === 1 || i === 2 ? v - g - x : u + g + x, i > 1 ? z + h - g - y : z + g + y, 0.045 + 0.075 * rnd())); q.forEach((p, i) => rough.quad(p, q[(i + 1) % 4], t[(i + 1) % 4], t[i])); rough.tri(t[0], t[1], t[2]); rough.tri(t[0], t[2], t[3]) }
        else { const e = Math.min(0.3, (v - u) * 0.3), a = F(u + e, z + h * 0.5, 0.09), b = F(v - e, z + h * 0.5, 0.09); rough.quad(q[0], q[1], b, a); rough.tri(q[1], q[2], b); rough.quad(q[2], q[3], a, b); rough.tri(q[3], q[0], a) } } u = v } } } }
  blocks(FW, 0.35, MAIN, FOOT + 0.1, TOP - 0.1); blocks(FW, MAIN, SIDE, FOOT + 0.1, 4.2); blocks(FN, -10.0, -0.35, FOOT + 0.1, TOP - 0.1); blocks(FN, -LONG, -10.0, FOOT + 0.1, 11.2); blocks(FN, -NL, -LONG, FOOT + 0.1, 4.2)
  // the corner: big round bolsters up to the balconies, squared blocks above the loggia
  { const n = detail ? 10 : 4, h = (6.3 - FOOT - 0.1) / n, k = at(FW, 0.3, -0.3); for (let j = 0; j < n; j++) { const z = FOOT + 0.08 + j * h; turn(rough, k, detail ? [[0.44, z], [0.52, z + h * 0.3], [0.52, z + h * 0.7], [0.44, z + h]] : [[0.44, z], [0.53, z + h * 0.5], [0.44, z + h]], detail ? 10 : 6) }
    turn(stone, k, [[0.46, 6.3], [0.1, 6.95]], detail ? 10 : 6) }
  // the moulding on the long front where the wall turns to flat paving
  course(stone, FN, -LONG, -9.95, detail ? [[0, 11.2], [0.1, 11.28], [0.1, 11.38], [0, 11.42]] : [[0, 11.2], [0.12, 11.33], [0, 11.42]], true)
  if (detail) for (let i = 0; i < 26; i++) { const u = -LONG + 0.4 + rnd() * 6.6, z = 11.75 + rnd() * 2.3; if (Math.abs(u + 14.25) > 1.1) { const o = disc(u, z, 0.26 + rnd() * 0.1, 5, 1.2); plate(rough, FN, o, 0, 0.05) } }
  if (detail) for (let i = 0; i < 40; i++) { const u = MAIN + 0.35 + rnd() * 1.45, z = 4.6 + rnd() * 6.5; if (!keep.get(FW)!.some(([a, b, c, d]) => u + 0.3 > a && u - 0.3 < b && z + 0.3 > c && z - 0.3 < d)) plate(rough, FW, disc(u, z, 0.22 + rnd() * 0.08, 5, 1.15), 0, 0.05 + 0.03 * rnd()) }
  // cornice under the eaves
  for (const [F, a, b] of [[FW, 0, MAIN], [FN, -LONG, 0]] as [Face, number, number][]) course(stone, F, a - (F === FW ? 0.1 : 0), b + (F === FN ? 0.1 : 0), detail ? [[0, TOP - 0.16], [0.08, TOP - 0.13], [0.08, TOP - 0.06], [0.14, TOP - 0.03], [0.14, TOP + 0.05]] : [[0, TOP - 0.16], [0.13, TOP - 0.05], [0.13, TOP + 0.05]], true)

  // ---- the low wing on the lane: two shuttered windows, a small arch, a parapet pierced with rings
  const parapet = (F: Face, a: number, b: number, z: number, n: number) => { block(stone, F, a, b, z, z + 1.05, -0.3, 0.02, F === FW ? 'ur' : 'ul'); course(stone, F, a, b, [[0, z - 0.12], [0.16, z], [0.02, z + 0.08]], true); course(stone, F, a, b, [[0.02, z + 0.98], [0.12, z + 1.04], [0.12, z + 1.14], [-0.35, z + 1.14], [-0.35, z + 1.0]], true); for (let i = 0; i < n; i++) { const u = a + ((i + 0.5) * (b - a)) / n; if (detail) bar(stone, F, disc(u, z + 0.55, 0.22, 10), 0.07, 0, 0.09, true); plate(green, F, disc(u, z + 0.55, detail ? 0.17 : 0.2, detail ? 10 : 5), 0, detail ? 0.075 : 0.09) } }
  parapet(FW, MAIN, SIDE, 11.45, 3); parapet(FN, -NL, -LONG, 11.3, 6)

  // ---- party walls and the back, plain
  const KP: UZ = [0, 0], S1: UZ = [MAIN, 0], SE = loc(15.2, -3.25), NE: UZ = [dn[0] * LONG, dn[1] * LONG], wingS: UZ[] = [[SIDE, 0], loc(13.4, -5.5), loc(13.75, -3.62)]
  const eastW: UZ[] = [far, loc(22.79, 0.44), loc(18.34, -0.42), loc(18.01, 1.79), loc(15.5, 1.38)].map((q) => q as UZ)
  const wallUp = (p: Part, a: UZ, b: UZ, z0: number, z1: number) => p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  // counter-clockwise from above: along the lane, round the back and home along the long front
  wallUp(rough, S1, loc(13.75, -3.62), 10.5, TOP); wallUp(rough, loc(13.75, -3.62), SE, 0, TOP); wallUp(rough, SE, NE, 0, TOP)
  for (let i = 0; i + 1 < wingS.length; i++) wallUp(rough, wingS[i], wingS[i + 1], 0, 12.4)
  { const e = [...eastW].reverse(); for (let i = 0; i + 1 < e.length; i++) wallUp(rough, e[i], e[i + 1], 0, 12.25) }

  // ---- roofs: hipped tiles over timber eaves on the main block, plain slopes on the wings
  const lift = (q: UZ, z: number): V3 => [q[0], q[1], z]
  { const Q = [KP, S1, SE, NE], O = [1.1, 1.0, 0.25, 1.1], out = Q.map((_, i): UZ => { // each side moved out by its own overhang
      const side = (k: number) => { const a = Q[k], b = Q[(k + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: UZ = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; return { p: [a[0] + n[0] * O[k], a[1] + n[1] * O[k]] as UZ, t: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] as UZ } }
      const A = side((i + 3) % 4), B = side(i), c = A.t[0] * B.t[1] - A.t[1] * B.t[0], f = ((B.p[0] - A.p[0]) * B.t[1] - (B.p[1] - A.p[1]) * B.t[0]) / c; return [A.p[0] + A.t[0] * f, A.p[1] + A.t[1] * f] })
    const mid = (a: UZ, b: UZ, f: number): UZ => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], m0 = mid(KP, S1, 0.5), m1 = mid(NE, SE, 0.5), R0 = mid(m0, m1, 0.36), R1 = mid(m0, m1, 0.68), E = TOP - 0.28, T = E + 0.24, Zr = 16.55
    // underside from the wall head down to the edge, the green gutter, the tiles
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; wood.quad(lift(Q[i], TOP), lift(Q[j], TOP), lift(out[j], E), lift(out[i], E)); green.quad(lift(out[i], E), lift(out[j], E), lift(out[j], T), lift(out[i], T)) }
    const pl: V3[][] = [[lift(out[0], T), lift(out[1], T), lift(R0, Zr)], [lift(out[1], T), lift(out[2], T), lift(R1, Zr), lift(R0, Zr)], [lift(out[2], T), lift(out[3], T), lift(R1, Zr)], [lift(out[3], T), lift(out[0], T), lift(R0, Zr), lift(R1, Zr)]]
    for (const p of pl) flat(tile, p)
    // rows of round tiles, straight up each slope to the hip
    for (const p of pl) { const a = p[0], b = p[1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: UZ = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], v: UZ = [-t[1], t[0]], q2 = p.map((c): UZ => [(c[0] - a[0]) * t[0] + (c[1] - a[1]) * t[1], (c[0] - a[0]) * v[0] + (c[1] - a[1]) * v[1]]), top = q2[2][1], step = detail ? 0.36 : 1.3, n = Math.floor(l / step), k = (Zr - T) / top
      for (let i = 0; i < n; i++) { const u = ((i + 0.5) * l) / n; let h = top; const L = q2[q2.length - 1], R = q2[2]; if (u < L[0]) h = Math.min(h, (u / L[0]) * L[1]); if (u > R[0]) h = Math.min(h, ((l - u) / (l - R[0])) * R[1]); if (h < 0.3) continue
        const P = (x: number, y: number, e: number): V3 => [a[0] + t[0] * x + v[0] * y, a[1] + t[1] * x + v[1] * y, T + y * k + e], w = detail ? 0.1 : 0.22, H = detail ? 0.08 : 0.12
        tile.quad(P(u - w, 0.03, -0.03), P(u, 0.03, H), P(u, h - 0.02, H), P(u - w, h - 0.02, -0.02)); tile.quad(P(u, 0.03, H), P(u + w, 0.03, -0.03), P(u + w, h - 0.02, -0.02), P(u, h - 0.02, H)); tile.tri(P(u - w, 0.03, -0.03), P(u + w, 0.03, -0.03), P(u, 0.03, H)); if (detail) tile.tri(P(u + w, h - 0.02, -0.02), P(u - w, h - 0.02, -0.02), P(u, h - 0.02, H)) } }
    const rib = (a: UZ, za: number, b: UZ, zb: number) => { const t: UZ = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...t), n: UZ = [(-t[1] / l) * 0.15, (t[0] / l) * 0.15], S = (q: UZ, z: number): V3[] => [[q[0] - n[0], q[1] - n[1], z - 0.06], [q[0], q[1], z + 0.17], [q[0] + n[0], q[1] + n[1], z - 0.06]], A = S(a, za), B = S(b, zb); tile.quad(A[0], B[0], B[1], A[1]); tile.quad(A[1], B[1], B[2], A[2]); tile.tri(A[0], A[1], A[2]); tile.tri(B[0], B[2], B[1]) }
    rib(out[0], T, R0, Zr); rib(out[1], T, R0, Zr); rib(out[2], T, R1, Zr); rib(out[3], T, R1, Zr); rib(R0, Zr, R1, Zr)
    // carved rafters under the eaves
    for (const [F, a, b, m] of [[FW, 0.5, MAIN - 0.1, 1.0], [FN, -LONG + 0.4, -0.5, 1.0]] as [Face, number, number, number][]) { const n = Math.round((b - a) / (detail ? 1.05 : 2.1)); for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n; course(wood, F, u - 0.08, u + 0.08, detail ? [[0.1, TOP - 0.22], [0.42, TOP - 0.24], [0.6, TOP - 0.36], [m, TOP - 0.36], [m, TOP - 0.2], [0.1, TOP + 0.02]] : [[0.1, TOP - 0.24], [m, TOP - 0.4], [m, TOP - 0.2], [0.1, TOP + 0.02]], true) } }
    { const c = at(FN, -6.6, -1.15), z = 15.4; const b = (r: number, z0: number, z1: number, p: Part) => { const o = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([x, y]): UZ => [c[0] + x, c[1] + y]); o.forEach((q, i) => wallUp(p, q, o[(i + 1) % 4], z0, z1)); flat(p, o.map((q) => lift(q, z1))); flat(p, o.map((q) => lift(q, z0)).reverse()) }; b(0.24, z - 0.9, z + 0.75, stone); b(0.34, z + 0.75, z + 0.87, tile); b(0.17, z + 0.87, z + 1.05, tile) } }
  // the wings' roofs lie behind their parapets
  { const a = at(FW, MAIN, -0.3), b = at(FW, SIDE, -0.3), c = loc(13.4, -5.5), d = loc(13.75, -3.62); flat(tile, [lift(a, 12.3), lift(b, 11.9), lift(c, 11.9), lift(d, 12.3)])
    const e: UZ[] = [NE, ...[...eastW].reverse()], o = ccw([at(FN, -LONG, -0.3), at(FN, -NL, -0.3), ...eastW.slice(1)]); fill(tile, (q) => [q[0], q[1], 11.9], o); void e }

  // ---- shift to the anchor; stored y-up: x, height, -y; every wall goes down to the ground
  for (const p of [rough, stone, tile, wood, green, glass, iron]) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 1] = p.pos[i + 1] < 0.001 ? 0 : p.pos[i + 1] + LIFT; p.pos[i + 2] += ANCHOR[1] }
  return { rough, stone, tile, wood, green, glass, iron }
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-banc-de-soller', `mallorca-banc-de-soller${detail ? '.detail' : ''}.glb`, [
      { part: p.rough, material: finish('rock-faced-stone', 0xcfcac0) }, { part: p.stone, material: finish('smooth-stone', 0xdfdbd2) }, { part: p.tile, material: finish('roof-tile', 0xc19a7c) },
      { part: p.wood, material: finish('eaves-timber', 0x664a3d) }, { part: p.green, material: finish('shutter-green', 0x3a4740) }, { part: p.glass, material: PALETTE.window },
      ...(detail ? [{ part: p.iron, material: finish('wrought-iron', 0xa29c91) }] : []),
    ], detail ? 39500 : 8000, detail ? 1490000 : 248000, close)
  }
}
