/**
 * Philippuskirche, Leipzig-Lindenau (1907-1910, Alfred Müller): a cross of two gabled arms under red tiles, a tower
 * with four clock gables and a dark Baroque helmet, and the parsonage and parish house built onto the tower. They
 * have been the hotel Philippus since 2018, with a glass lift tower. All of it meets above the ground: one building.
 *
 * Frame: x along the street front (66.8 degrees), y to the left of it, z up; the origin is a point inside the nave.
 * y = 0 of the GLB is 113.2 m above sea level, the lowest drawn ground at the walls; the yard lies at 115.1.
 *
 * Sources
 * - Plan: OpenStreetMap way/96992640, way/96992625, way/189238326 (ODbL). Its tower part reaches 2.5 m too far east.
 *   https://www.openstreetmap.org/way/96992640
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - History, 62.5 m tower: https://de.wikipedia.org/wiki/Philippuskirche_(Leipzig) (CC BY-SA 4.0)
 * Photos:
 * - Philippuskirche Leipzig, Lumu, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Philippuskirche_Leipzig.jpg
 * - Leipzig Philippus-Kirche, Palauenc05, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig_Philippus-Kirche.jpg
 * - Aurelienstraße 52; 54 Leipzig, Freddo213, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Aurelienstra%C3%9Fe_52;_54_Leipzig.jpg
 * - Aurelienstraße 52; 54-5 Leipzig, Freddo213, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Aurelienstra%C3%9Fe_52;_54-5_Leipzig.jpg
 * - Aurelienstraße 52; 54-6 Leipzig, Freddo213, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Aurelienstra%C3%9Fe_52;_54-6_Leipzig.jpg
 * - Philippuskirche-Leipzig-September-2012, Acediscovery, CC BY 4.0
 *   https://commons.wikimedia.org/wiki/File:Philippuskirche-Leipzig-September-2012.jpg
 * - 2020-09-22 Leipzig 1DX 1491 by Stepro, Steffen Prößdorf, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2020-09-22_Leipzig_1DX_1491_by_Stepro.jpg
 * - LindenauPhilippus1, Jwaller, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:LindenauPhilippus1.JPG
 * - LindenauPhilippus2, Jwaller, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:LindenauPhilippus2.JPG
 * - Philippus Leipzig Lindenau 1, Ghostwriter123, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Philippus_Leipzig_Lindenau_1.JPG
 * - Philippuskirche Leipzig Lindenau 2, Ghostwriter123, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Philippuskirche_Leipzig_Lindenau_2.JPG
 * - Philippuskirche Leipzig Lindenau 3, Ghostwriter123, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Philippuskirche_Leipzig_Lindenau_3.JPG
 * - Philippus-aussen1, Ghostwriter123, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Philippus-aussen1.jpg
 * - Philippus-aussen3, Ghostwriter123, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Philippus-aussen3.jpg
 * - Philippus-aussen4, Ghostwriter123, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Philippus-aussen4.jpg
 * - Philippus-aussen5, Ghostwriter123, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Philippus-aussen5.jpg
 * - Leipzig-Philippus-Kirche, W.pseudon, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Leipzig-Philippus-Kirche.jpg
 * - (20230323) Inklusionshotel PHILIPPUS Leipzig, Roy Zuo, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:(20230323)_Inklusionshotel_PHILIPPUS_Leipzig.jpg
 *
 * Measured: plan (OSM, LoD2, orthophoto); ridges, slopes and the tower's sides (surface model); heights and widths of
 * both street fronts from the frontal photos "52; 54-5" and "52; 54-6", those of the upper tower from the distant view
 * "September-2012". The surface model ends at 173.2 m on the spire; ball and cross above it reach 177.6 m, which is
 * the published 62.5 m over the yard.
 * Estimated: the north and west sides (trees hide them in every photo), the number of gables over the west aisle,
 * the windows of the apse and of the north-west wing, the lift tower's depth.
 * Invented: the time on the clocks; the windows in the narrow south wall beside the big house gable.
 * Left out: numerals on the dials (strokes instead), banners, drainpipes, fences, the walls on the canal bank.
 * Ball and crosses are gilt in the photos. Here they share the pale tone of the lift tower's frame: the six materials
 * are used up, and a frame in the dials' lamp white would blaze at night.
 * Night: the dials are lit from inside (Wikipedia, "Turmuhr"), so they are lamps; no photo shows the church floodlit.
 * The lift tower's closed walls have the colour of the plaster.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { FLOODLIGHT, PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { flat, prism, relief, stud, turned } from './leipzig-russische-kirche'
import { arch, bar, cullHidden, fill, moulding, plate, quad, quoins, rect, reveal, roundel, strip, tri, walls, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

/** Heights are written in metres above sea level, as the surface model gives them; y = 0 of the GLB lies at 113.2. */
const Y0 = 113.2, h = (asl: number) => asl - Y0
const mix = (a: number, b: number, t: number) => a + (b - a) * t
type Parts = Record<'wa' | 'st' | 'ti' | 'sl' | 'pl' | 'li' | 'gl', Part>
type Win = { c: number; w: number; z0: number; z1: number; round?: boolean; frame?: 'tooth' | 'plain' | 'none'; bars?: [number, number]; depth?: number; fill?: Part; d?: number; barPart?: Part }

// the church: a cross of two gabled arms about (CX, CY)
const CX = 2.5, CY = -6.9, A = 7.3
const XE = 15.8, XW = -10.9, YS = -22.2, YN = 8.1
// half a gable, from the kneeler over the curved foot to the top; the roof lies a little lower
const GABLE: XY[] = [[A, h(127.3)], [6.55, h(128.4)], [5.9, h(129.7)], [5.25, h(131.2)], [0, h(137.2)]]
const ROOF: XY[] = [[7.72, h(127.15)], [6.75, h(128.05)], [6.0, h(129.35)], [5.35, h(130.75)], [0, h(136.9)]]
// the tower
const TX = -7.6, TY = -17.8, TA = 3.8, TB = 4.6

export function build(hi: boolean) {
  const S = <T>(a: T, b: T) => (hi ? a : b)
  const m: Parts = { wa: new Part(), st: new Part(), ti: new Part(), sl: new Part(), pl: new Part(), li: new Part(), gl: new Part() }
  let seen = 0
  const mark = (n: string) => { if (!process.env.COUNT) return; const t = Object.values(m).reduce((a, p) => a + p.triangles, 0); console.log(n, t - seen); seen = t }
  const thin = (L: XY[]) => (hi ? L : [L[0], L[3], L[4]])
  const both = (L: XY[], c = 0): XY[] => [...L.map(([s, z]): XY => [c + s, z]), ...L.slice(0, -1).reverse().map(([s, z]): XY => [c - s, z])]

  // ---- openings
  /** The toothed stone surround of a round-arched window, its head in steps. */
  const tooth = (c: number, w: number, z0: number, z1: number): Contour => {
    const q = w / 2, zs = z1 - q, n = Math.max(1, Math.round((zs - z0) / 0.55)), R: XY[] = []
    for (let i = 0; i < n; i++) { const o = q + (i % 2 ? 0.55 : 0.32); R.push([o, mix(z0 - 0.12, zs, i / n)], [o, mix(z0 - 0.12, zs, (i + 1) / n)]) }
    R.push([q + 0.5, zs], [q + 0.5, zs + q * 0.3 + 0.1], [q * 0.75 + 0.42, zs + q * 0.3 + 0.1], [q * 0.75 + 0.42, zs + q * 0.75 + 0.22], [q * 0.4 + 0.32, zs + q * 0.75 + 0.22], [q * 0.4 + 0.32, z1 + 0.45])
    return [...R.map(([s, z]): XY => [c + s, z]), ...R.reverse().map(([s, z]): XY => [c - s, z])]
  }
  const open = (f: Facet, H: Contour[], o: Win) => {
    const { c, w, z0, z1 } = o, d = o.d ?? 0, a = o.round ? arch(c, w, z0, z1 - w / 2, S(w > 1.6 ? 10 : 6, w > 1.6 ? 3 : 2)) : rect(c - w / 2, c + w / 2, z0, z1), D = o.depth ?? 0.24, g = o.fill ?? m.gl
    H.push(a)
    const fr = o.frame ?? 'plain', k = 0.07
    if (fr === 'none' || (!hi && (fr === 'plain' || w < 1.2))) { reveal(fr === 'none' ? m.wa : m.st, f, a, d, a, d - D) }
    else {
      const O = fr === 'tooth' && hi ? tooth(c, w, z0, z1) : o.round && hi ? [...arch(c, w + 0.44, z0 - 0.12, z1 - w / 2, 6)] : rect(c - w / 2 - S(0.2, 0.4), c + w / 2 + S(0.2, 0.4), z0 - 0.14, z1 + S(0.2, 0.4))
      reveal(m.st, f, O, d, O, d + k); plate(m.st, f, O, [a], d + k); reveal(m.st, f, a, d + k, a, d - D)
    }
    fill(g, f, a, d - D)
    if (!hi || !o.bars) return
    const [nv, nh] = o.bars, B = o.barPart ?? m.sl, q = w / 2, zs = o.round ? z1 - q : z1
    for (let i = 1; i < nv; i++) { const s = c - q + (w * i) / nv, e = o.round ? Math.sqrt(Math.max(0, q * q - (s - c) ** 2)) : 0; bar(B, f, [s + 0.04, z0 + 0.01], [s + 0.04, zs + e - 0.03], 0.08, d - D, d - D + 0.09, 'e') }
    for (let i = 1; i < nh; i++) { const z = mix(z0, z1, i / nh), e = z > zs ? Math.sqrt(Math.max(0, q * q - (z - zs) ** 2)) : q; bar(B, f, [c - e + 0.02, z - 0.035], [c + e - 0.02, z - 0.035], 0.07, d - D, d - D + 0.08, 'e') }
  }
  /** The parish house's paired casements in one stone frame; seen from afar they are one opening. */
  const pair = (f: Facet, H: Contour[], c: number, z0: number, z1: number, w = 1.08, gap = 0.42, n = 2) => {
    const W = n * w + (n - 1) * gap
    if (!hi) { open(f, H, { c, w: W, z0, z1 }); return }
    const O = rect(c - W / 2 - 0.2, c + W / 2 + 0.2, z0 - 0.14, z1 + 0.2), P = Array.from({ length: n }, (_, i) => { const a = c - W / 2 + i * (w + gap); return rect(a, a + w, z0, z1) })
    H.push(O); reveal(m.st, f, O, 0, O, 0.07); plate(m.st, f, O, P, 0.07)
    for (const a of P) { reveal(m.st, f, a, 0.07, a, -0.2); fill(m.gl, f, a, -0.2); const s = (a[0][0] + a[1][0]) / 2; bar(m.sl, f, [s + 0.045, z0 + 0.01], [s + 0.045, z1 - 0.01], 0.09, -0.2, -0.1, 'e'); const z = mix(z0, z1, 0.66); bar(m.sl, f, [a[0][0] + 0.01, z], [a[1][0] - 0.01, z], 0.08, -0.2, -0.1, 'e') }
    bar(m.st, f, [c - W / 2 - 0.3, z0 - 0.26], [c + W / 2 + 0.3, z0 - 0.26], 0.13, 0, 0.16)
  }
  const band = (p: Part, f: Facet, z: number, t = 0.22, out = 0.1, s0 = 0, s1 = f.w) => bar(p, f, [s0, z - t / 2], [s1, z - t / 2], t, 0, out)
  /** A wall with its outline (from the left foot round to the right one and over the top) and the holes its openings left. */
  const face = (f: Facet, top: XY[], H: Contour[], z0 = 0, p = m.wa) => plate(p, f, [[0, z0], [f.w, z0], ...top], H)
  const level = (f: Facet, z: number): XY[] => [[f.w, z], [0, z]]
  /** Stone coping over a gable's line, `t` thick, from a little before the wall to behind the roof's edge. */
  const coping = (f: Facet, L: XY[], t = 0.24, back = 0.5, p = m.sl) => {
    const off = (t: number) => L.map((a, i): XY => { const b = L[Math.max(0, i - 1)], c = L[Math.min(L.length - 1, i + 1)], u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - a[0], c[1] - a[1]], lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1, x = u[0] / lu + v[0] / lv, y = u[1] / lu + v[1] / lv, l = Math.hypot(x, y), nx = y / l, ny = -x / l, g = i ? [u[1] / lu, -u[0] / lu] : [v[1] / lv, -v[0] / lv], k = t / Math.max(0.5, nx * g[0] + ny * g[1]); return [a[0] + nx * k, a[1] + ny * k] })
    prism(p, [...L, ...off(t).reverse()], (s, z, d) => f.at(s, z, d), -back, S(0.12, 0.05))
    const I = off(-0.7); for (let i = 0; i < L.length - 1; i++) quad(m.wa, f.at(...L[i], -back + 0.05), f.at(...I[i], -back + 0.05), f.at(...I[i + 1], -back + 0.05), f.at(...L[i + 1], -back + 0.05)) // the gable's back, over the roof
  }
  /** Two walls meeting at a corner, as one run, so that what stands out from them is mitred there. */
  const joint = (a: Facet, b: Facet) => { const P = (f: Facet, t: number): XY => { const v = f.at(t, 0, 0); return [v[0], v[1]] }; return walls([P(a, 0), P(a, a.w), P(b, b.w)]) as [Facet, Facet] }
  /** An open run of cornice under an eave, its two ends closed up to the slope of the roof. */
  const cornice = (p: Part, l: XY[], prof: XY[], round = false, up = 0.42, tops: [number, number] = [0, 0]) => {
    moulding(p, l, false, prof, round); const F = walls(l, false, round), e = prof[prof.length - 1], zt = e[1] + up
    for (const [f, t, k] of [[F[0], 0, 0], [F[F.length - 1], F[F.length - 1].w, 1]] as [Facet, number, number][]) for (let i = 0; i < prof.length; i++) { const A = prof[i], B = prof[i + 1] ?? [0, zt]; if (A[0] < 0.01 && B[0] < 0.01) continue; const a = f.at(t, A[1], A[0]), b = f.at(t, B[1], B[0]), c = f.at(t, zt, 0); if (i === prof.length - 1) { continue } if (k) tri(p, a, c, b); else tri(p, a, b, c) }
    for (const [f, t0, t1] of [[F[0], 0, tops[0]], [F[F.length - 1], F[F.length - 1].w - tops[1], F[F.length - 1].w]] as [Facet, number, number][]) if (t1 - t0 > 0.01) quad(p, f.at(t0, e[1], e[0]), f.at(t1, e[1], e[0]), f.at(t1, zt, 0), f.at(t0, zt, 0)) // and its top, where the roof stops behind a gable
  }
  const rubble = (f: Facet, z1: number, s0 = 0, s1 = f.w, H: [number, number][] = []) => { // the rough stone foot; H are the doors it leaves out
    let a = s0; for (const [b, e] of [...H, [s1, s1]]) { if (b - a > 0.05) { prism(m.st, [[0, 0], [0.12, 0], [0.12, z1 - 0.12], [0, z1]], (d, z, s) => f.at(s, z, d), a, b, { skip: (i) => i === 3 || i === 0 }) } a = e }
  }

  // =========================================================================
  // THE CHURCH
  // =========================================================================
  const gableTop = both(thin(GABLE), A)
  const big = (f: Facet, H: Contour[], ground: number[], low = true) => {
    open(f, H, { c: A, w: 3.4, z0: h(122.8), z1: h(128.2), round: true, frame: 'tooth', bars: [5, 6], depth: 0.45 })
    for (const s of [-3.9, 3.9]) open(f, H, { c: A + s, w: 2.0, z0: h(121.1), z1: h(125.5), round: true, frame: 'tooth', bars: [3, 5], depth: 0.45 })
    if (low) for (const s of ground) open(f, H, { c: A + s, w: 1.0, z0: h(117.45), z1: h(119.0), round: true, frame: 'tooth', bars: [2, 3] })
  }
  const crossWindow = (f: Facet, H: Contour[], c = A, z = h(132.2), w = 1.25, t = 2.1) => { open(f, H, { c, w, z0: z, z1: z + t, round: true, frame: 'tooth', depth: 0.3 }); if (hi) { bar(m.st, f, [c + 0.09, z + 0.01], [c + 0.09, z + t - 0.02], 0.18, -0.3, -0.02, 'e'); bar(m.st, f, [c - w / 2 + 0.01, z + t * 0.48], [c + w / 2 - 0.01, z + t * 0.48], 0.18, -0.3, -0.03, 'e') } }
  const gable = (f: Facet, H: Contour[], z0 = 0) => {
    crossWindow(f, H); face(f, gableTop, H, z0); coping(f, gableTop, 0.26, 0.55)
    band(m.st, f, h(130.95), 0.2, 0.09, 1.9, 2 * A - 1.9)
    for (const s of f === fS ? [2 * A - 0.28] : [0.28, 2 * A - 0.28]) { // the volutes at the kneelers
      const c = roundel(s, h(127.0), 0.52, S(10, 6)); reveal(m.st, f, c, -0.3, c, 0.2); fill(m.st, f, c, 0.2); for (let i = 1; i < c.length - 1; i++) tri(m.st, f.at(...c[0], -0.3), f.at(...c[i + 1], -0.3), f.at(...c[i], -0.3)); if (hi) { const e = roundel(s, h(127.0), 0.24, 8); reveal(m.st, f, e, 0.2, e, 0.32); fill(m.st, f, e, 0.32) }
    }
  }
  const fS = walls([[CX - A, YS], [CX + A, YS]])[0], fE = walls([[XE, CY - A], [XE, CY + A]])[0], fN = walls([[CX + A, YN], [CX - A, YN]])[0], fW = walls([[XW, CY + A], [XW, CY - A]])[0]
  {
    const H: Contour[] = []; big(fS, H, [-5.4, -3.9, 4.9, 6.2].filter((s) => s > 0 || hi)); open(fS, H, { c: 6.95, w: 2.3, z0: h(115.8), z1: h(119.1), round: true, frame: 'plain', fill: m.sl, depth: 0.4 }); gable(fS, H); rubble(fS, h(117.1), 1.2, fS.w, [[5.55, 8.35]])
    const E: Contour[] = []; big(fE, E, [-2.3, 0, 2.3]); gable(fE, E); rubble(fE, h(117.0)); band(m.st, fE, h(120.2), 0.2, 0.08)
    const Wt: Contour[] = []; big(fW, Wt, [], false); gable(fW, Wt)
    const N: Contour[] = []; gable(fN, N)
  }
  // the walls between the arms, with the cornice under the eaves
  const side: XY[][] = [[[CX + A, YS], [CX + A, CY - A]], [[CX + A, CY - A], [XE, CY - A]], [[XE, CY + A], [CX + A, CY + A]], [[CX + A, CY + A], [CX + A, YN]], [[CX - A, YN], [CX - A, CY + A]], [[CX - A, CY + A], [XW, CY + A]], [[XW, CY - A], [CX - A, CY - A]]]
  const eave: XY[] = hi ? [[0, h(126.5)], [0.12, h(126.55)], [0.12, h(126.75)], [0.42, h(126.95)], [0.42, h(127.16)]] : [[0, h(126.7)], [0.42, h(127.0)], [0.42, h(127.16)]]
  side.forEach((l, i) => {
    const f = walls(l)[0], H: Contour[] = []
    if (i === 3) open(f, H, { c: 1.4, w: 0.9, z0: h(121.5), z1: h(125), frame: 'plain', bars: [2, 4] })
    face(f, level(f, h(127.3)), H); cornice(m.sl, l, eave, false, 0.42, i % 2 || i === 5 ? [0, 0.29] : [0.29, 0])
    if (hi && (i === 1 || i === 2)) band(m.st, f, h(125.9), 0.3, 0.07, 0, f.w)
  })
  if (hi) for (const [a, b, z0] of [[fS, walls(side[0])[0], 117.1], [walls(side[1])[0], fE, 117.1], [fE, walls(side[2])[0], 117.1], [walls(side[3])[0], fN, 117], [fN, walls(side[4])[0], 117]] as [Facet, Facet, number][]) quoins(m.st, ...joint(a, b), h(z0), h(126.4), 0.62, 0.85, 0.5, 0.07)
  // the roofs of the four arms, mitred in the valleys
  for (const [dx, dy, L] of [[0, -1, CY - YS - 0.3], [0, 1, YN - CY - 0.3], [1, 0, XE - CX - 0.3], [-1, 0, CX - XW - 0.3]]) for (const s of [-1, 1]) {
    const R = thin(ROOF), P = (a: number, o: number, z: number): V3 => [CX + dx * a - dy * o * s, CY + dy * a + dx * o * s, z], flip = s > 0
    for (let i = 0; i < R.length - 1; i++) { const [o0, z0] = R[i], [o1, z1] = R[i + 1], q = [P(o0, o0, z0), P(L, o0, z0), P(L, o1, z1), P(o1, o1, z1)]; if (flip) quad(m.ti, q[3], q[2], q[1], q[0]); else quad(m.ti, q[0], q[1], q[2], q[3]) }
  }
  /** A small arched dormer in front of a steep roof; its facet is its front. */
  const dormer = (at: XY, out: XY, w: number, z0: number, z1: number, back: number, o: { n?: number; oval?: boolean; dark?: boolean } = {}) => {
    const M = o.dark ? m.sl : m.st, R = o.dark ? m.sl : m.ti
    const u: XY = [-out[1], out[0]], W = w / 2 + 0.24, f = walls([[at[0] - u[0] * W, at[1] - u[1] * W], [at[0] + u[0] * W, at[1] + u[1] * W]])[0], H: Contour[] = [], n = o.n ?? 1, zs = z1 - S(0.35, 0.3)
    const top: XY[] = hi ? [[2 * W, zs - 0.1], [2 * W - 0.12, zs + 0.2], [W + W * 0.5, z1 + 0.1], [W, z1 + 0.24], [W * 0.5, z1 + 0.1], [0.12, zs + 0.2], [0, zs - 0.1]] : [[2 * W, zs], [W, z1 + 0.25], [0, zs]]
    if (hi) for (let i = 0; i < n; i++) { const ww = (w - (n - 1) * 0.2) / n, c = W - w / 2 + ww / 2 + i * (ww + 0.2), a = o.oval ? roundel(c, (z0 + z1) / 2, 0.36, 8) : arch(c, ww, z0, z1 - ww / 2, 5); H.push(a); reveal(M, f, a, 0, a, -0.14); fill(m.gl, f, a, -0.14); bar(m.sl, f, [c + 0.035, (o.oval ? (z0 + z1) / 2 - 0.34 : z0) + 0.02], [c + 0.035, o.oval ? (z0 + z1) / 2 + 0.33 : z1 - 0.03], 0.07, -0.14, -0.06, 'e') }
    else { const a = rect(W - w / 2, W + w / 2, z0, zs + 0.05); H.push(a); reveal(M, f, a, 0, a, -0.15); fill(m.gl, f, a, -0.15) }
    plate(M, f, [[0, z0 - 0.35], [2 * W, z0 - 0.35], ...top], H)
    for (let i = 0; i < top.length - 1; i++) quad(R, f.at(...top[i], 0.06), f.at(...top[i], -back), f.at(...top[i + 1], -back), f.at(...top[i + 1], 0.06))
    if (hi) for (let i = 0; i < top.length - 1; i++) { const lo = (q: XY): XY => [q[0], q[1] - 0.1]; quad(R, f.at(...lo(top[i]), 0.06), f.at(...top[i], 0.06), f.at(...top[i + 1], 0.06), f.at(...lo(top[i + 1]), 0.06)) }
    for (const [s, k] of [[0, 1], [2 * W, 0]]) { const a = f.at(s, z0 - 0.35, 0), b = f.at(s, z0 - 0.35, -back), e = f.at(s, top[0][1], -back), g = f.at(s, top[0][1], 0); if (k) quad(M, b, a, g, e); else quad(M, a, b, e, g) }
  }
  for (const [x, y, ox, oy] of [[CX + 6.75, -18.3, 1, 0], [12.2, CY - 6.75, 0, -1], [12.2, CY + 6.75, 0, 1], [CX + 6.75, 4.1, 1, 0], [CX - 6.75, 4.1, -1, 0]]) dormer([x, y], [ox, oy], 0.95, h(128.35), h(129.7), 1.5, { oval: true })
  mark('nave')

  // ---- the turret over the crossing
  const oct = (x: number, y: number, r: number, z: number, k = 0.4142): V3[] => ([[r, -r * k], [r, r * k], [r * k, r], [-r * k, r], [-r, r * k], [-r, -r * k], [-r * k, -r], [r * k, -r]] as XY[]).map(([a, b]): V3 => [x + a, y + b, z])
  {
    m.sl.loft(([[1.15, 134.2], [1.15, 138.0], [1.45, 138.15], [1.45, 138.35], [1.5, 138.9], [1.32, 139.5], [0.85, 139.95], [0.5, 140.6], [0.06, 142.2]] as XY[]).filter((_, i) => hi || ![2, 3, 5, 7].includes(i)).map(([r, z]) => oct(CX, CY, r, h(z))))
    for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a), f = walls([[CX + 1.15 * c + 0.47 * s, CY + 1.15 * s - 0.47 * c], [CX + 1.15 * c - 0.47 * s, CY + 1.15 * s + 0.47 * c]])[0]; if (hi) { const o = arch(0.47, 0.62, h(136.95), h(137.4), 6); relief(m.st, f, arch(0.47, 0.8, h(136.85), h(137.4), 6), 0, 0.06); stud(m.gl, f, o, 0.1) } }
    turned(m.pl, CX, CY, [[0.04, h(142.1)], [0.2, h(142.3)], [0.04, h(142.5)]], S(8, 4)); xcross(CX, CY, h(142.4), h(143.6), 0.3, 0.08)
  }
  function xcross(x: number, y: number, z0: number, z1: number, half: number, t: number) { const B = (a: number, b: number, c: number, d: number) => prism(m.pl, [[a, c], [b, c], [b, d], [a, d]], (u, z, w): V3 => [x + u, y + w, z], -t / 2, t / 2); B(-t / 2, t / 2, z0, z1); const z = mix(z0, z1, 0.68); B(-half, half, z - t / 2, z + t / 2) }

  // ---- the apse: a half round, its roof a half cone against the north gable
  {
    const r = 4.68, n = S(12, 7), P = Array.from({ length: n + 1 }, (_, i): XY => { const a = (Math.PI * i) / n; return [CX + r * Math.cos(a), YN + r * Math.sin(a)] }), F = walls(P, false, true)
    F.forEach((f, i) => { const H: Contour[] = []; if (hi ? [2, 5, 6, 9].includes(i) : i % 2 === 1) { const c = f.w / 2; const w = 0.7; for (const [z0, z1] of [[116.3, 118.0], [123.9, 125.6]]) { const a = arch(c, w, h(z0), h(z1) - w / 2, S(6, 2)); reveal(m.st, f, a, 0, a, -0.25); fill(m.gl, f, a, -0.25); H.push(a) } } plate(m.wa, f, [[f.l(0), 0], [f.r(0), 0], [f.r(0), h(127.9)], [f.l(0), h(127.9)]], H) })
    const ring = (z: number, t: number, o: number, p = m.st) => moulding(p, P, false, [[0, h(z)], [o, h(z)], [o, h(z + t)], [0, h(z + t)]], true)
    if (hi) { ring(119.6, 0.3, 0.1); ring(121.6, 0.22, 0.07); ring(123.3, 0.22, 0.07); for (const i of [1, 4, 8, 11]) { const f = F[i]; strip(m.st, f, 0, 0.55, 0, h(119.6), 0.09) } }
    cornice(m.sl, P, hi ? [[0, h(127.3)], [0.15, h(127.45)], [0.35, h(127.6)], [0.35, h(127.85)], [0, h(127.95)]] : [[0, h(127.5)], [0.35, h(127.85)]], true, 0.3)
    const e = Array.from({ length: n + 1 }, (_, i): V3 => { const a = (Math.PI * i) / n; return [CX + (r + 0.35) * Math.cos(a), YN + (r + 0.35) * Math.sin(a), h(127.85)] }), apex: V3 = [CX, YN - 0.1, h(133.7)], N = (a: number): V3 => [0.76 * Math.cos(a), 0.76 * Math.sin(a), 0.65]
    for (let i = 0; i < n; i++) { const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n; tri(m.ti, e[i], e[i + 1], apex, [N(a), N(b), N((a + b) / 2)]) }
  }
  mark('turret, apse')

  // ---- the south porch: rough stone piers and arches under a tent of tiles
  {
    const x0 = CX - 3.35, x1 = CX + 3.35, y0 = -27.1, ze = h(120.2), F = walls([[x0, YS], [x0, y0], [x1, y0], [x1, YS]])
    F.forEach((f, i) => { const c = f.w / 2 + (i === 1 ? 0 : i === 0 ? 0.25 : -0.25), a = arch(c, i === 1 ? 3.2 : 2.7, h(115.1), h(i === 1 ? 117.6 : 117.4), S(12, 4)), o = a.map(([s, z], j): XY => (j < 2 ? [s, 0] : [s, z])); reveal(m.st, f, o, 0, o, -0.75, false); 
      plate(m.st, f, [[0, 0], [o[0][0], 0], ...o.slice(2).reverse(), [o[1][0], 0], [f.w, 0], [f.w, ze], [0, ze]].filter((p, j, L) => !j || p[0] !== L[j - 1][0] || p[1] !== L[j - 1][1]) as XY[], [])
      const l = f.l(-0.75), r = f.r(-0.75); const inn = new Part(); plate(inn, f, [[i === 2 ? 0 + l : l, 0], [o[0][0], 0], ...o.slice(2).reverse(), [o[1][0], 0], [r, 0], [r, ze - 0.2], [l, ze - 0.2]].filter((p, j, L) => !j || p[0] !== L[j - 1][0] || p[1] !== L[j - 1][1]) as XY[], [], -0.75); for (let t = 0; t < inn.pos.length; t += 9) { const v = [0, 3, 6].map((k): V3 => [inn.pos[t + k], -inn.pos[t + k + 2], inn.pos[t + k + 1]]); tri(m.st, v[0], v[2], v[1]) } // seen from inside
      if (hi) { const q = f.w; for (const [s0, s1] of i === 1 ? [[f.l(0.14), 1.55], [q - 1.55, f.r(0.14)]] : i === 0 ? [[q - 1.1, f.r(0.14)]] : [[f.l(0.14), 1.1]]) strip(m.st, f, s0, s1, 0, h(115.9), 0.14); band(m.st, f, h(118.1), 0.22, 0.1, i === 0 ? q - 1.0 : f.l(0.1), i === 1 ? 1.5 : i === 0 ? f.r(0.1) : 1.0); if (i === 1) band(m.st, f, h(118.1), 0.22, 0.1, q - 1.5, f.r(0.1))
        // voussoirs, every second one proud
        for (let j = 0; j < 9; j += 2) { const t0 = (Math.PI * j) / 9, t1 = (Math.PI * (j + 1)) / 9, R = (i === 1 ? 1.6 : 1.35), zc = h(i === 1 ? 117.6 : 117.4), V = (rr: number, t: number): XY => [c + rr * Math.cos(t), zc + rr * Math.sin(t)]; relief(m.st, f, [V(R + 0.01, t0), V(R + 0.5, t0), V(R + 0.5, t1), V(R + 0.01, t1)], 0, 0.07) } }
    })
    { const q = (z: number): V3[] => [[x0 + 0.3, y0 + 0.3, z], [x1 - 0.3, y0 + 0.3, z], [x1 - 0.3, YS + 0.1, z], [x0 + 0.3, YS + 0.1, z]]; m.st.loft([q(0), q(h(115.62))]); m.st.cap(q(h(115.62)), true) }; flat(m.wa, [[x0, y0], [x1, y0], [x1, YS], [x0, YS]], ze - 0.2, false)
    const g = 0.42, e: V3[] = [[x0 - g, YS, ze - 0.05], [x0 - g, y0 - g, ze - 0.05], [x1 + g, y0 - g, ze - 0.05], [x1 + g, YS, ze - 0.05]], t: V3 = [CX, -24.1, h(124.0)], b: V3 = [CX, YS, h(124.0)]
    quad(m.ti, e[0], e[1], t, b); tri(m.ti, e[1], e[2], t); quad(m.ti, e[2], e[3], b, t)
    for (let i = 0; i < 3; i++) { const a = e[i], c = e[i + 1], dn = (v: V3): V3 => [v[0], v[1], v[2] - 0.18]; quad(m.sl, dn(a), dn(c), c, a) }
    m.sl.cap(e.map(([x, y, z]): V3 => [x, y, z - 0.18]), false)
  }
  // ---- the lean-to beside it, with its bent dormer
  {
    const x1 = 13, ze = h(120.9), yb = CY - A, F = walls([[CX + A, YS], [x1, YS], [x1, yb]])
    F.forEach((f, i) => { const H: Contour[] = []; if (i) { open(f, H, { c: 6.7, w: 1.15, z0: h(115.0), z1: h(118.2), round: true, frame: 'tooth', fill: m.sl }); open(f, H, { c: 2.6, w: 0.6, z0: h(118.0), z1: h(119.8), frame: 'plain' }) } else if (hi) open(f, H, { c: 1.6, w: 0.6, z0: h(118.0), z1: h(119.8), frame: 'plain' }); face(f, level(f, ze), H); rubble(f, h(117.1), 0, f.w, i ? [[6, 7.4]] : []) })
    const e: V3[] = [[CX + A, YS - 0.35, ze], [x1 + 0.35, YS - 0.35, ze], [x1 + 0.35, yb, ze]], a: V3 = [CX + A, -19.6, h(124.7)], b: V3 = [CX + A, yb, h(124.7)]
    tri(m.ti, e[0], e[1], a); quad(m.ti, e[1], e[2], b, a); cornice(m.sl, [[CX + A, YS], [x1, YS], [x1, yb]], [[0, ze - 0.3], [0.35, ze - 0.12], [0.35, ze]])
    dormer([12.35, -17.6], [1, 0], 2.3, h(121.9), h(123.3), 2, { n: 3 })
  }
  // ---- the gabled vestry in the north-east corner
  {
    const ze = h(120.3), y0 = CY + A, y1 = YN, c = 3.4, za = h(124.7), f = walls([[XE, y0], [XE, y1]])[0], g = walls([[XE, y1], [CX + A, y1]])[0], H: Contour[] = []
    if (hi) for (const [s, t] of [[1.9, 118.0], [2.75, 118.6], [3.6, 118.0]]) open(f, H, { c: s, w: 0.6, z0: h(116.4), z1: h(t), round: true, frame: 'none' }); else open(f, H, { c: 2.75, w: 2.2, z0: h(116.4), z1: h(118.3), frame: 'none' })
    open(f, H, { c: 6.0, w: 1.1, z0: h(115.0), z1: h(117.6), round: true, frame: 'tooth', fill: m.sl }); for (const s of [-0.35, 0.35]) if (hi) open(f, H, { c: c + s, w: 0.38, z0: h(121.3), z1: h(122.7), frame: 'none' })
    const L: XY[] = [[f.w, ze], [c, za], [0, h(120.9)]]; face(f, L, H); coping(f, L, 0.2, 0.4); band(m.st, f, h(120.1), 0.18, 0.07); rubble(f, h(116.2), 0, f.w, [[5.4, 6.6]])
    const G: Contour[] = []; open(g, G, { c: 3, w: 1.2, z0: h(117.0), z1: h(119.0), frame: 'plain', bars: [2, 2] }); face(g, level(g, ze), G); rubble(g, h(116.2))
    const x0 = CX + A, yr = y0 + c; quad(m.ti, [XE - 0.1, y1 + 0.35, ze - 0.2], [x0, y1 + 0.35, ze - 0.2], [x0, yr, za - 0.1], [XE - 0.1, yr, za - 0.1]); quad(m.ti, [x0, y0, h(120.8)], [XE - 0.1, y0, h(120.8)], [XE - 0.1, yr, za - 0.1], [x0, yr, za - 0.1])
    cornice(m.sl, [[XE, y1], [x0, y1]], [[0, ze - 0.45], [0.35, ze - 0.32], [0.35, ze - 0.2]])
    dormer([13, y1 - 0.75], [0, 1], 2.4, h(121.3), h(122.6), 2, { n: 3 })
  }
  // ---- the low wing in the north-west corner, hipped
  {
    const ze = h(118.7), x0 = -16, x1 = CX - A, y0 = CY + A, y1 = 4.7, yr = 2.5, za = h(121.6), g = 0.3, F = walls([[x1, y1], [x0, y1], [x0, y0]])
    F.forEach((f, i) => { const H: Contour[] = []; for (const c of i ? [2.1] : S([2, 4.6, 7.2, 9.6], [2, 5.8, 9.6])) open(f, H, { c, w: 1.1, z0: h(115.6), z1: h(117.9), round: true, bars: [2, 3] }); face(f, level(f, ze), H); rubble(f, h(115.0)) })
    const a: V3 = [x0 - g, y0, ze - 0.1], b: V3 = [x0 - g, y1 + g, ze - 0.1], c: V3 = [x1, y1 + g, ze - 0.1], r0: V3 = [-13.6, yr, za], r1: V3 = [x1, yr, za]
    quad(m.ti, c, b, r0, r1); tri(m.ti, b, a, r0); quad(m.ti, a, [x1, y0, ze - 0.1], r1, r0); cornice(m.sl, [[x1, y1], [x0, y1], [x0, y0 + 0.08]], [[0, ze - 0.35], [g, ze - 0.2], [g, ze - 0.1]])
  }
  // ---- the west aisle towards the canal: five small gables side by side
  {
    const x0 = -17.9, y1 = CY + A, y0 = -20.3, n = 5, w = (y1 - y0) / n, zv = h(119.5), zg = h(121.6), f = walls([[x0, y1], [x0, y0]])[0], H: Contour[] = [], top: XY[] = [[f.w, zv]]
    for (let i = n - 1; i >= 0; i--) top.push([(i + 0.5) * w, zg], [i * w, zv])
    for (let i = 0; i < n; i++) open(f, H, { c: (i + 0.5) * w, w: 1.7, z0: h(115.7), z1: h(118.5), round: true, frame: 'plain', bars: [3, 3] })
    face(f, top, H); rubble(f, h(114.9))
    const N = walls([[XW, y1], [x0, y1]])[0]; face(N, level(N, zv + 0.06), [])
    { const e = walls([[x0, y0], [-17.6, y0]])[0]; face(e, level(e, zv), []) } // what stands out past the house
    for (let i = 0; i < n; i++) { const a = y1 - i * w, b = a - w, c = a - w / 2, X0 = x0 - 0.12, X1 = XW; quad(m.sl, [X1, a, zv + 0.06], [X0, a, zv + 0.06], [X0, c, zg + 0.06], [X1, c, zg + 0.06]); quad(m.sl, [X0, b, zv + 0.06], [X1, b, zv + 0.06], [X1, c, zg + 0.06], [X0, c, zg + 0.06])
      for (const [p, q] of [[a, c], [c, b]]) { const zp = p === c ? zg : zv, zq = q === c ? zg : zv; quad(m.sl, [X0, p, zp - 0.1], [X0, q, zq - 0.1], [X0, q, zq + 0.06], [X0, p, zp + 0.06]); quad(m.sl, [x0, p, zp - 0.1], [x0, q, zq - 0.1], [X0, q, zq - 0.1], [X0, p, zp - 0.1]) } }
  }
  mark('porch, annexes')

  // =========================================================================
  // THE TOWER
  // =========================================================================
  {
    const x0 = TX - TA, x1 = TX + TA, y0 = TY - TB, y1 = TY + TB, F = walls([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], true), zc = h(145.1)
    F.forEach((f, i) => {
      const c = f.w / 2, H: Contour[] = [], wide = i % 2 === 1, louv = (s: number, w: number) => { open(f, H, { c: s, w, z0: h(136.5), z1: h(142.4), round: true, frame: 'tooth', fill: m.sl, depth: S(0.5, 0.4) }); if (hi) for (let k = 0; k < 11; k++) { const z = h(136.75) + k * 0.47; if (z > h(142.0)) break; const q = (e: number) => Math.max(0.1, Math.min(w / 2, Math.sqrt(Math.max(0, (w / 2) ** 2 - Math.max(0, e - h(142.4) + w / 2) ** 2)))) - 0.01, r = q(z + 0.3); quad(m.sl, f.at(s - r, z, -0.12), f.at(s + r, z, -0.12), f.at(s + r, z + 0.3, -0.42), f.at(s - r, z + 0.3, -0.42)) } }
      if (wide) { louv(c - 1.3, 1.25); louv(c + 1.3, 1.25) } else louv(c, 1.4)
      const visible = i !== 1, zb = visible ? 0 : h(127)
      if (visible && i !== 2) {
        for (const s of wide ? [-1.5, 1.5] : [0]) { const q = 0.62, o: Contour = [[c + s - q * 0.5, h(132.5)], [c + s + q * 0.5, h(132.5)], [c + s + q * 0.5, h(133.7)], [c + s - q * 0.5, h(133.7)]]; if (hi) { const O: Contour = [[-0.35, -0.25], [0.35, -0.25], [0.68, 0.15], [0.68, 1.05], [0.35, 1.45], [-0.35, 1.45], [-0.68, 1.05], [-0.68, 0.15]].map(([a, b]): XY => [c + s + a, h(132.5) + b]); reveal(m.st, f, O, 0, O, 0.08); plate(m.st, f, O, [o], 0.08); reveal(m.st, f, o, 0.08, o, -0.2) } else reveal(m.st, f, o, 0, o, -0.2); fill(m.gl, f, o, -0.2); H.push(o) }
        for (const [z0, z1] of [[127.9, 129.4], [121.6, 123.1]]) { const q = wide ? c + 0.9 : c; if (hi) { const O = rect(q - 1.35, q + 1.35, h(z0) - 0.2, h(z1) + 0.3), P = [-0.8, 0, 0.8].map((s) => rect(q + s - 0.29, q + s + 0.29, h(z0), h(z1))); H.push(O); reveal(m.st, f, O, 0, O, 0.08); plate(m.st, f, O, P, 0.08); for (const p of P) { reveal(m.st, f, p, 0.08, p, -0.2); fill(m.gl, f, p, -0.2) } } else open(f, H, { c: q, w: 2.2, z0: h(z0), z1: h(z1) }) }
        open(f, H, { c: wide ? c + 0.9 : c, w: 0.6, z0: h(125.2), z1: h(126.0), frame: 'plain' })
        if (!wide) { open(f, H, { c, w: 2.5, z0: h(115.6), z1: h(118.5), round: true, frame: 'tooth', fill: m.sl, depth: 0.5 }); rubble(f, h(116.6), 0, f.w, [[c - 2, c + 2]]) } else rubble(f, h(116.6))
      }
      face(f, level(f, zc), H, zb); if (i === 1) fill(m.wa, f, rect(0, 0.5, 0, zb), 0) // the corner that stands out before the south gable
      if (hi || i === 0 || i === 3) for (const z of [136.15, 130.8, 127.4]) if (z > zb + Y0 + 1 && (hi || z === 136.15)) band(m.st, f, h(z), 0.24, 0.1)
      if (hi) { const e = f.w; for (const s of [e * 0.16, e * 0.84]) for (const z of [143.4, 140.9]) strip(m.st, f, s - 0.28, s + 0.28, h(z), h(z) + 0.26, 0.07) } // single stones let into the plaster
    })
    if (hi) for (let i = 0; i < 4; i++) quoins(m.st, F[(i + 3) % 4], F[i], h(i === 1 || i === 2 ? 131 : 116.6), zc - 0.05, 0.72, 0.8, 0.45, 0.08)
    // the cornice and the sloping lead above it
    const P: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    moulding(m.st, P, true, hi ? [[0, zc - 0.3], [0.12, zc - 0.28], [0.3, zc - 0.05], [0.3, zc + 0.1]] : [[0, zc - 0.25], [0.32, zc + 0.1]])
    const sq = (a: number, b: number, z: number): V3[] => [[TX - a, TY - b, z], [TX + a, TY - b, z], [TX + a, TY + b, z], [TX - a, TY + b, z]]
    m.sl.loft([sq(TA + 0.38, TB + 0.38, zc + 0.1), sq(TA + 0.38, TB + 0.38, zc + 0.2), sq(3.2, 4.0, h(146.0))]); m.sl.cap(sq(TA + 0.38, TB + 0.38, zc + 0.1), false)

    // ---- the clock storey: four gables about an eight-sided shaft
    const ga = 3.25, gb = 4.05, zg0 = h(145.5), zk = h(148.7), ap = h(154.4)
    const B: XY[] = [[TX - ga, TY - gb], [TX + ga, TY - gb], [TX + ga, TY + gb], [TX - ga, TY + gb]]
    walls(B, true).forEach((f, i) => {
      const b = f.w / 2, H: Contour[] = [], half: XY[] = hi ? [[b, zk + 0.35], [b * 0.88, zk + 0.8], [b * 0.77, zk + 1.45], [b * 0.68, zk + 2.3], [0, ap]] : [[b, zk + 0.35], [b * 0.74, zk + 1.7], [0, ap]], L = both(half, b)
      for (const s of [-1, 0, 1]) { const q = b + s * b * 0.62, a = rect(q - 0.3, q + 0.3, h(146.75), h(147.75)); if (!hi && s) continue; reveal(m.st, f, a, 0, a, s ? -0.14 : -0.3); fill(s ? m.wa : m.gl, f, a, s ? -0.14 : -0.3); H.push(a); if (hi) bar(m.st, f, [q - 0.42, h(146.6)], [q + 0.42, h(146.6)], 0.12, 0, 0.14) }
      // the clock: a pale dial in a stone ring
      const zc2 = h(150.85), R = 1.42, dial = roundel(b, zc2, R, S(24, 10)); H.push(dial)
      if (hi) { const O = roundel(b, zc2, R + 0.2, 24); reveal(m.st, f, O, 0, O, 0.14); plate(m.st, f, O, [dial], 0.14); reveal(m.st, f, dial, 0.14, dial, 0.0) }
      fill(m.li, f, dial, 0)
      const ray = (a: number, r0: number, r1: number, w0: number, w1: number, d: number) => { const c = Math.cos(a), s = Math.sin(a), q = (r: number, w: number): XY => [b + r * s + w * c, zc2 + r * c - w * s], o: Contour = [q(r0, w0), q(r1, w1), q(r1, -w1), q(r0, -w0)]; if (hi) relief(m.sl, f, o, 0, d); else fill(m.sl, f, o, 0.07) }
      if (hi) for (let k = 0; k < 12; k++) ray((k * Math.PI) / 6, 0.92, 1.28, 0.06, k % 3 ? 0.07 : 0.11, 0.06)
      ray((20 / 60) * 2 * Math.PI, -0.3, 1.12, 0.09, 0.05, 0.1); ray((10.33 / 12) * 2 * Math.PI, -0.25, 0.78, 0.12, 0.08, 0.13)
      face(f, L, H, zg0); coping(f, L, 0.24, 0.5, m.sl)
      if (hi) { // the stepped stones under the rake
        const n = 8; for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const t = (k + 0.2) / n, x = mix(b * 0.68, 0.25, t), z = mix(zk + 2.3, ap, 1 - x / (b * 0.68)) - 0.05; const o = rect(b + s * x - 0.22, b + s * x + 0.22, z - 0.62, z - 0.27); strip(m.st, f, o[0][0], o[1][0], o[0][1], o[2][1], 0.08) }
        for (const s of [-1, 1]) for (const [x, z] of [[0.9, 0.35], [0.8, 0.95], [0.72, 1.6]]) strip(m.st, f, b + s * b * x - 0.24, b + s * b * x + 0.24, zk + z - 0.25, zk + z + 0.1, 0.08)
        for (const s of [0, b * 0.69 - 0.27, b * 1.31 - 0.27, 2 * b - 0.54]) { strip(m.st, f, s, s + 0.54, h(145.95), zk - 0.15, 0.12) }
      }
      moulding(m.st, [B[i], B[(i + 1) % 4]], false, hi ? [[0, zk - 0.2], [0.2, zk - 0.05], [0.24, zk + 0.12], [0, zk + 0.16]] : [[0, zk - 0.1], [0.2, zk + 0.05], [0, zk + 0.16]])
    })
    // the saddle roofs behind the gables, crossing under the shaft
    for (const ns of [true, false]) { const b = ns ? ga : gb, L = ns ? gb : ga, hf: XY[] = [[b + 0.05, zk + 0.2], [b * 0.74, zk + 1.6], [0, ap - 0.1]], P2 = both(hf); prism(m.sl, P2, (u, z, w): V3 => (ns ? [TX + u, TY + w, z] : [TX + w, TY + u, z]), -L + 0.3, L - 0.3, { back: true }) }
    // ---- the shaft
    const K = 0.62, O8 = (r: number, z: number) => oct(TX, TY, r, z, K), R8 = 3.2, ring8 = O8(R8, 0).map(([x, y]): XY => [x, y]), S8 = walls(ring8, true), z0 = h(149.2), z1 = h(158.7)
    S8.forEach((f, i) => { const H: Contour[] = [], c = f.w / 2, main = i % 2 === 0
      if (main) { for (const s of [-0.75, 0, 0.75]) { if (!hi) continue; const a = rect(c + s - 0.25, c + s + 0.25, h(154.95), h(155.95)); reveal(m.st, f, a, 0, a, -0.3); fill(m.sl, f, a, -0.3); H.push(a) } const a = roundel(c, h(157.4), 0.52, S(12, 6)).map(([x, z]): XY => [x, h(157.4) + (z - h(157.4)) * 0.8]); reveal(m.st, f, a, 0, a, -0.25); fill(m.gl, f, a, -0.25); H.push(a)
        if (hi) { const t = 1.75; for (const g of [[[t, 156.9], [t, 157.35], [1.35, 158.05], [-1.35, 158.05], [-t, 157.35], [-t, 156.9]]] as XY[][]) { for (let k = 0; k < g.length - 1; k++) { const [p, q] = [g[k], g[k + 1]]; bar(m.st, f, [c + q[0], h(q[1])], [c + p[0], h(p[1])], 0.12, 0, 0.09) } } bar(m.sl, f, [c, h(157.0)], [c, h(157.8)], 0.06, -0.25, -0.16) } }
      plate(m.wa, f, [[0, z0], [f.w, z0], [f.w, z1], [0, z1]], H) })
    const m8 = (z: number, t: number, o: number, p = m.st) => moulding(p, ring8, true, hi ? [[0, h(z)], [o, h(z + 0.06)], [o, h(z + t)], [0, h(z + t + 0.08)]] : [[0, h(z)], [o, h(z + t)], [0, h(z + t + 0.05)]])
    m8(154.55, 0.16, 0.14); m8(156.45, 0.16, 0.14); m8(158.45, 0.3, 0.3)
    // ---- the helmet: a swelling hood, an open lantern, a second hood and the spire
    const HOOD: XY[] = [[3.5, 158.75], [3.5, 158.95], [3.42, 159.5], [3.66, 160.2], [3.8, 160.9], [3.76, 161.6], [3.45, 162.2], [2.75, 162.65], [2.45, 162.8], [2.35, 163.9], [2.2, 164.05], [1.7, 164.2]]
    m.sl.loft((hi ? HOOD : [HOOD[0], HOOD[2], HOOD[4], HOOD[6], HOOD[8], HOOD[11]]).map(([r, z]) => O8(r, h(z)))); m.sl.cap(O8(3.5, h(158.75)), false)
    const lan = O8(1.85, 0).map(([x, y]): XY => [x, y]); walls(lan, true).forEach((f, i) => { const H: Contour[] = []; if (i % 2 === 0) { const c = f.w / 2, a = rect(c - 0.42, c + 0.42, h(164.65), h(166.1)); reveal(m.sl, f, a, 0, a, S(-0.5, -0.35)); fill(m.gl, f, a, S(-0.5, -0.35)); H.push(a); if (hi) { strip(m.sl, f, c - 0.62, c + 0.62, h(164.4), h(164.58), 0.1); strip(m.sl, f, c - 0.62, c + 0.62, h(166.18), h(166.35), 0.1) } } plate(m.sl, f, [[0, h(164.15)], [f.w, h(164.15)], [f.w, h(166.85)], [0, h(166.85)]], H) })
    const CAP: XY[] = [[1.85, 166.75], [2.15, 166.95], [2.15, 167.15], [2.0, 167.45], [2.08, 168.0], [1.95, 168.6], [1.4, 169.1], [0.85, 169.6], [0.52, 170.9], [0.32, 172.5], [0.13, 174.4]]
    m.sl.loft((hi ? CAP : [CAP[0], CAP[2], CAP[4], CAP[6], CAP[7], CAP[10]]).map(([r, z]) => O8(r, h(z))))
    for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; dormer([TX + 3.86 * Math.cos(a), TY + 3.86 * Math.sin(a)], [Math.round(Math.cos(a)), Math.round(Math.sin(a))], 0.8, h(161.4), h(162.35), 1.2, { dark: true }) }
    turned(m.pl, TX, TY, hi ? [[0.1, h(174.25)], [0.26, h(174.45)], [0.34, h(174.7)], [0.24, h(174.9)], [0.06, h(175.05)]] : [[0.1, h(174.2)], [0.36, h(174.65)], [0.05, h(175.1)]], S(12, 6)); xcross(TX, TY, h(174.9), h(177.6), 0.62, 0.15)
  }
  mark('tower')

  // =========================================================================
  // THE PARISH HOUSE, a hotel today
  // =========================================================================
  const F1 = [h(120.4), h(122.4)], F2 = [h(124.1), h(126.1)], F3 = [h(127.9), h(129.45)], ZE = h(127.3), ZB = h(130.6)
  const xw = -24.85, xe = -11.05, xg = -10.6, yn = -21.7, ysg = -41.28, yg = -31
  const strings = (f: Facet, s0 = 0, s1 = f.w) => { if (hi) { band(m.st, f, h(123.45), 0.24, 0.12, s0, s1); band(m.st, f, h(119.75), 0.14, 0.07, s0, s1) } else band(m.st, f, h(123.45), 0.24, 0.1, s0, s1) }
  const MAN: XY[] = [[7.25, ZE - 0.05], [6.4, ZE + 1.3], [5.75, ZB], [0, h(138.5)]], man = (L: XY[]) => (hi ? L : L.filter((_, i) => i !== 1))
  const eaves = (l: XY[], tops: [number, number] = [0, 0]) => cornice(m.sl, l, hi ? [[0, ZE - 0.45], [0.15, ZE - 0.42], [0.32, ZE - 0.2], [0.35, ZE - 0.02]] : [[0, ZE - 0.3], [0.35, ZE - 0.02]], false, 0.42, tops)
  /** A gable end of the house: `b` half wide, its top at `ap`. */
  const hg = (b: number, c: number, ap: number, zk = ZE): XY[] => both(hi ? [[b, zk], [b - 0.12, zk + 1.0], [b - 0.45, zk + 2.1], [b - 1.0, zk + 3.3], [0, ap]] : [[b, zk], [b - 1.0, zk + 3.3], [0, ap]], c)
  {
    // east front with its big gable
    const f = walls([[xg, ysg], [xg, yg]])[0], H: Contour[] = [], b = f.w / 2, L = hg(b, b, h(136.7))
    for (const s of [2.65, 5.2]) open(f, H, { c: s, w: 1.45, z0: h(116.4), z1: h(118.6), round: true, bars: [2, 2] })
    open(f, H, { c: 8.3, w: 1.9, z0: h(115.6), z1: h(118.2), round: true, frame: 'tooth', fill: m.sl, depth: 0.35 })
    for (const s of [2.65, 7.6]) { pair(f, H, s, F1[0], F1[1]); pair(f, H, s, F2[0], F2[1]) } for (const s of [3.25, 7.0]) pair(f, H, s, F3[0], F3[1], 0.85, 0.35)
    const o = roundel(b, h(132.5), 0.55, S(12, 6)).map(([x, z]): XY => [x, h(132.5) + (z - h(132.5)) * 1.45]); H.push(o); reveal(m.st, f, o, 0, o, -0.25); fill(m.gl, f, o, -0.25); if (hi) { bar(m.st, f, [b + 0.08, h(131.75)], [b + 0.08, h(133.25)], 0.16, -0.25, 0.06); bar(m.st, f, [b - 0.72, h(132.5)], [b + 0.72, h(132.5)], 0.16, -0.25, 0.07) }
    face(f, L, H); coping(f, L, 0.22, 0.5, m.st); strings(f); band(m.st, f, h(130.5), 0.2, 0.09, 1.1, f.w - 1.1); rubble(f, h(115.7), 0, f.w, [[7.0, 9.6]])
    const e1 = walls([[xg, yg], [xe, yg]])[0]; face(e1, level(e1, ZE + 0.1), []); const s1 = walls([[-16.4, ysg], [xg, ysg]])[0], Hs: Contour[] = []; pair(s1, Hs, 2.9, F1[0], F1[1]); pair(s1, Hs, 2.9, F2[0], F2[1]); open(s1, Hs, { c: 2.9, w: 1.45, z0: h(116.4), z1: h(118.6), round: true, bars: [2, 2] }); face(s1, level(s1, ZE), Hs); strings(s1); rubble(s1, h(115.7)); eaves([[-16.4, ysg], [xg - 0.35, ysg]])
    // its roof, running back into the main one
    const R = man([[b + 0.35, ZE - 0.05], [b - 0.5, ZE + 1.3], [b - 1.15, ZB], [0, h(136.4)]]), P = both(R), yc = ysg + b
    for (let i = 0; i < P.length - 1; i++) { const [s0, z0] = P[i], [s2, z2] = P[i + 1]; quad(m.ti, [xg - 0.3, yc + s0, z0], [-18, yc + s0, z0], [-18, yc + s2, z2], [xg - 0.3, yc + s2, z2]) }
    // the plain part up to the tower
    const r = walls([[xe, yg], [xe, TY - TB + 0.1]])[0], Hr: Contour[] = []
    for (const s of [2.0, 6.2]) { open(r, Hr, { c: s, w: 1.5, z0: h(116.4), z1: h(118.6), round: true, bars: [2, 2] }); pair(r, Hr, s, F1[0], F1[1], 1.0); pair(r, Hr, s, F2[0], F2[1], 1.0) }
    face(r, level(r, ZE), Hr); strings(r); rubble(r, h(115.7)); eaves([[xe, yg + 0.1], [xe, TY - TB]])
    for (const y of [-29.75, -27.4, -25.0]) dormer([xe + 0.05, y], [1, 0], 0.85, h(128.2), h(129.3), 1.6)
  }
  {
    // the main roof, hipped at its south end, and the north gable
    const c = -17.95, R = man(MAN), ys = -34.3, L = both(R)
    for (let i = 0; i < L.length - 1; i++) { const [s0, z0] = L[i], [s2, z2] = L[i + 1], e = (z: number) => (Math.min(z0, z2) < ZB - 0.01 ? -35.3 : mix(-40, ys, (z - ZB) / (h(138.5) - ZB))); quad(m.ti, [c + s0, e(z0), z0], [c + s0, yn - 0.3, z0], [c + s2, yn - 0.3, z2], [c + s2, e(z2), z2]) }
    tri(m.ti, [c - 5.75, -40, ZB], [c + 5.75, -40, ZB], [c, ys, h(138.5)])
    const f = walls([[xe, yn], [xw, yn]])[0], G = hg(f.w / 2, f.w / 2, h(138.85)); face(f, G, []); coping(f, G, 0.22, 0.5, m.st)
    // the narrow piece against the tower
    const g = walls([[xe, -20.35], [-17.7, -20.35]])[0], H: Contour[] = [], Lg = hg(g.w / 2, g.w / 2, h(132.9), h(126.6)).map(([s, z]): XY => [s, z]); pair(g, H, 3.3, F2[0], F2[1], 0.9); open(g, H, { c: 3.3, w: 0.95, z0: h(127.9), z1: h(129.6), bars: [2, 2] }); pair(g, H, 3.3, h(122.0), h(123.2), 0.8); face(g, Lg, H); coping(g, Lg, 0.2, 0.4, m.st)
    for (let i = 0; i < Lg.length - 1; i++) { const a = g.at(Lg[i][0], Lg[i][1] - 0.05, -0.2), e = g.at(Lg[i + 1][0], Lg[i + 1][1] - 0.05, -0.2); quad(m.ti, a, [a[0], yn - 0.1, a[2]], [e[0], yn - 0.1, e[2]], e) }
    const w = walls([[-17.7, -20.35], [-17.7, yn]])[0]; face(w, level(w, h(126.6)), [])
  }
  {
    // west side: the plain bay, the projecting middle with its stair gable
    const a = walls([[xw, yn], [xw, -26.7]])[0], Ha: Contour[] = []; pair(a, Ha, 2.5, F1[0], F1[1], 1.25, 0.35); pair(a, Ha, 2.5, F2[0], F2[1], 1.25, 0.35); pair(a, Ha, 2.5, h(116.7), h(118.3), 0.6, 0.3, 4); face(a, level(a, ZE), Ha); strings(a); rubble(a, h(115.5)); eaves([[xw, yn], [xw, -26.7]], [0.29, 0])
    const xb = -26.0, yb0 = -26.7, yb1 = -31.9, yb2 = -35.2, n = walls([[xw, yb0], [xb, yb0]])[0]; face(n, level(n, ZE), [])
    const b = walls([[xb, yb0], [xb, yb1]])[0], Hb: Contour[] = []; pair(b, Hb, 2.5, F1[0], F1[1], 1.1, 0.6); pair(b, Hb, 2.5, F2[0], F2[1], 1.1, 0.6); pair(b, Hb, 2.5, h(116.5), h(118.8), 0.85, 0.3, 3); face(b, level(b, ZE), Hb); strings(b); rubble(b, h(115.5)); eaves([[xw, yb0], [xb, yb0], [xb, yb1]])
    const s = walls([[xb - 0.12, yb1], [xb - 0.12, yb2]])[0], Hs: Contour[] = [], G = both(hi ? [[1.65, h(129.2)], [1.35, h(129.9)], [1.05, h(130.9)], [0, h(133.7)]] : [[1.65, h(129.2)], [0, h(133.7)]], 1.65)
    for (const [z0, z1] of [[118.9, 121.1], [122.6, 124.9], [126.6, 128.4]]) pair(s, Hs, 1.65, h(z0), h(z1), 0.72, 0.28); open(s, Hs, { c: 1.65, w: 1.3, z0: h(115.05), z1: h(117.7), round: true, fill: m.sl, depth: 0.35 }); const o = roundel(1.65, h(130.9), 0.34, 8).map(([x, z]): XY => [x, h(130.9) + (z - h(130.9)) * 1.4]); if (hi) { reveal(m.st, s, o, 0, o, -0.2); fill(m.gl, s, o, -0.2); Hs.push(o) }
    face(s, G, Hs); coping(s, G, 0.2, 0.4, m.st)
    for (const [y, q] of [[yb1, 0], [yb2, 1]]) { const P = (x: number, z: number): V3 => [x, y, z], z0 = 0, zt = h(129.2), x0 = xb - 0.12, x1 = xw + 2.2; if (q) quad(m.wa, P(x0, z0), P(x1, z0), P(x1, zt), P(x0, zt)); else quad(m.wa, P(x1, z0), P(x0, z0), P(x0, zt), P(x1, zt)) }
    const yc = (yb1 + yb2) / 2; for (const k of [-1, 1]) { const q: V3[] = [[xb + 0.1, yc + k * 1.85, h(129.0)], [-20, yc + k * 1.85, h(129.0)], [-20, yc, h(133.5)], [xb + 0.1, yc, h(133.5)]]; if (k < 0) quad(m.ti, q[0], q[1], q[2], q[3]); else quad(m.ti, q[3], q[2], q[1], q[0]) }
    // the hipped roof over the middle
    const t: V3 = [-20.4, -31, h(137.0)], E = (k: number, z: number): V3[] => [[-19, yb0 + k, z], [xb - k, yb0 + k, z], [xb - k, yb2 - k, z], [-19, yb2 - k, z]], e = E(0.35, ZE - 0.05), u = E(-1.2, ZB)
    for (let i = 0; i < 3; i++) tri(m.ti, u[i], u[i + 1], t)
    quad(m.ti, e[0], e[1], u[1], u[0])
    // below the stair gable's eaves the slopes stop at the stair, so no tiles cross its windows
    const zm = h(129.1), g = e.map((p, i): V3 => { const q = (zm - p[2]) / (u[i][2] - p[2]); return [mix(p[0], u[i][0], q), mix(p[1], u[i][1], q), zm] })
    quad(m.ti, e[1], [e[1][0], yb1, e[1][2]], [g[1][0], yb1, zm], g[1]); quad(m.ti, g[1], g[2], u[2], u[1])
    quad(m.ti, [xw, e[2][1], e[2][2]], e[3], g[3], [xw, g[2][1], zm]); quad(m.ti, g[2], g[3], u[3], u[2])
    dormer([xb - 0.05, -29.3], [-1, 0], 1.7, h(128.2), h(129.3), 1.6, { n: 2 }); dormer([xw - 0.05, -24.3], [-1, 0], 0.85, h(128.2), h(129.3), 1.6)
    // south wing with its gable to the street
    const f = walls([[xw, -43], [-16.4, -43]])[0], Hf: Contour[] = [], L = hg(f.w / 2, f.w / 2, h(135.0)), fw = walls([[xw, yb2], [xw, -43]])[0], fe = walls([[-16.4, -43], [-16.4, ysg]])[0]
    for (const c of [2.4, 6.0]) { open(f, Hf, { c, w: 1.3, z0: F1[0], z1: F1[1], bars: [2, 2] }); open(f, Hf, { c, w: 1.3, z0: F2[0], z1: F2[1], bars: [2, 2] }); open(f, Hf, { c, w: 1.1, z0: F3[0], z1: F3[1], bars: [2, 2] }); open(f, Hf, { c, w: 1.45, z0: h(116.4), z1: h(118.6), round: true, bars: [2, 2] }) } open(f, Hf, { c: f.w / 2, w: 0.6, z0: h(131.6), z1: h(132.9), round: true })
    face(f, L, Hf); coping(f, L, 0.22, 0.5, m.st); strings(f); rubble(f, h(115.6)); face(fw, level(fw, ZE), []); strings(fw, 5.8); face(fe, level(fe, ZE), []); eaves([[xw, yb2], [xw, -43]], [0, 0.29]); eaves([[-16.4, -43], [-16.4, ysg]], [0.29, 0])
    const c = (xw - 16.4) / 2, P = both(man([[f.w / 2 + 0.35, ZE - 0.05], [f.w / 2 - 0.55, ZE + 1.3], [f.w / 2 - 1.15, ZB], [0, h(134.7)]]))
    for (let i = 0; i < P.length - 1; i++) { const [s0, z0] = P[i], [s2, z2] = P[i + 1]; quad(m.ti, [c + s0, -42.7, z0], [c + s0, -35, z0], [c + s2, -35, z2], [c + s2, -42.7, z2]) }
    // chimneys and roof lights
    const box = (p: Part, x: number, y: number, a: number, b2: number, z0: number, z1: number) => { const q = (z: number): V3[] => [[x - a, y - b2, z], [x + a, y - b2, z], [x + a, y + b2, z], [x - a, y + b2, z]]; p.loft([q(z0), q(z1)]); p.cap(q(z1), true) }
    for (const [x, y, z] of [[-16.8, -28.2, 138.2], [-16.8, -29.6, 138.2], [-17.0, -34.2, 138.6], [-20.0, -23.8, 138.0]]) box(m.ti, x, y, 0.38, 0.38, h(134.5), h(z))
    if (hi) for (const [x, y, xr, zr] of [[-13.1, -25.3, -17.95, 138.5], [-13.1, -29.4, -17.95, 138.5], [-22.8, -24.2, -17.95, 138.5], [-22.3, -39.2, -20.625, 134.85], [-22.3, -40.8, -20.625, 134.85]]) { const sl = 7.9 / 5.75, z = (X: number) => h(zr) - Math.abs(X - xr) * sl + 0.12, q: V3[] = [[x + 0.55, y - 0.75, z(x + 0.55)], [x + 0.55, y + 0.75, z(x + 0.55)], [x - 0.55, y + 0.75, z(x - 0.55)], [x - 0.55, y - 0.75, z(x - 0.55)]]; m.gl.cap(q, true); for (let i = 0; i < 4; i++) { const a2 = q[i], b2 = q[(i + 1) % 4], dn = (v: V3): V3 => [v[0], v[1], v[2] - 0.2]; quad(m.sl, dn(a2), dn(b2), b2, a2) } }
  }
  mark('house')
  {
    // ---- the glass lift tower of 2018 and the entrance at its foot
    const x0 = -31, x1 = -24.95, xm = -28.2, y0 = -37.7, y1 = -34.8, zt = h(135.0), lv = h(128.4)
    const Wf = walls([[x0, y1], [x0, y0]])[0], Sf = walls([[x0, y0], [xm, y0]])[0], Sr = walls([[xm, y0], [x1 + 3, y0]])[0], Nf = walls([[x1 + 3, y1], [x0, y1]])[0]
    for (const f of [Sr, Nf]) { face(f, level(f, zt - 0.9), [], 0, m.wa); fill(m.pl, f, rect(0, f.w, zt - 0.9, zt), 0) }; const Ef = walls([[x1 + 3, y0], [x1 + 3, y1]])[0]; face(Ef, level(Ef, zt), [], ZE)
    /** A glazed face that reaches the ground: pale posts at its sides, a pale fascia over `top`, the glass set back between them. */
    const glazed = (f: Facet, top: number, z1: number, e: number, back: number) => { const q = rect(e, f.w - e, 0, top); plate(m.pl, f, [[0, 0], [e, 0], [e, top], [f.w - e, top], [f.w - e, 0], [f.w, 0], [f.w, z1], [0, z1]], []); reveal(m.pl, f, q, 0, q, -back, false); fill(m.gl, f, q, -back) }
    for (const f of [Wf, Sf]) { glazed(f, zt - 0.9, zt, 0.22, 0.16); const zb = f === Wf ? h(114.2) : h(119.5)
      const n = f === Wf ? S(8, 4) : S(6, 3); for (let i = f === Wf ? 1 : 0; i < n; i++) { const z = mix(zb, lv, i / n); bar(m.pl, f, [0.23, z - 0.06], [f.w - 0.23, z - 0.06], 0.12, -0.16, -0.04, 'e') } if (hi) bar(m.pl, f, [f.w / 2 + 0.05, 0], [f.w / 2 + 0.05, zt - 0.92], 0.1, -0.16, -0.05, 'e')
      const k = S(11, 4); for (let i = 0; i < k; i++) { const z = mix(lv, zt - 1.25, i / (k - 1)); bar(m.pl, f, [0.23, z], [f.w - 0.23, z], S(0.16, 0.3), -0.16, S(0.0, -0.05), 'e') } }
    flat(m.sl, [[x0, y0], [x1 + 3, y0], [x1 + 3, y1], [x0, y1]], zt)
    const ya = -41.2, zr = h(119.5), E = walls([[x0, y0], [x0, ya], [x1, ya]])
    E.forEach((f) => { glazed(f, h(118.7), zr, 0.3, 0.2); const n = S(4, 2); for (let i = 1; i < n; i++) { const s = mix(0.3, f.w - 0.3, i / n); bar(m.pl, f, [s + 0.05, 0], [s + 0.05, h(118.69)], 0.1, -0.2, -0.06, 'e') } if (hi) bar(m.pl, f, [0.31, h(117.6)], [f.w - 0.31, h(117.6)], 0.1, -0.2, -0.07, 'e') })
    flat(m.sl, [[x0, ya], [x1 + 0.1, ya], [x1 + 0.1, y0], [x0, y0]], zr)
  }
  mark('lift')

  return [
    { part: m.wa, material: finish('plaster', 0xdfc8a6) },
    { part: m.st, material: finish('weathered-sandstone', 0x8d7f6a) },
    { part: m.ti, material: finish('red-tiles', 0xb4533a) },
    { part: m.sl, material: finish('dark-copper', 0x4d4b4a) },
    { part: m.pl, material: finish('pale-frame', 0xdcdfda) },
    { part: m.gl, material: { ...PALETTE.window, color: 0x4c555b } },
    { part: m.li, material: FLOODLIGHT },
  ]
}

if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-philippuskirche.glb', 6400, 243e3], [true, 'leipzig-philippuskirche.detail.glb', 38000, 1.47e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Philippuskirche Leipzig', parts), t = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.2 : 0.3), t0 = n(), b0 = size().length
    if (!draft && !process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
