/**
 * Schloss Rosenstein, Stuttgart: King Wilhelm I of Wuerttemberg's country house
 * (Giovanni Salucci, 1822-30), today the natural history museum: a long low
 * neoclassical block round two courts, crossed by a taller middle wing that ends
 * in an Ionic temple front on each long side; four small Tuscan porticoes on the
 * corners of the long sides and four loggias on the short ones.
 *
 *   bun generators/stuttgart-schloss-rosenstein.ts
 *     -> models/stuttgart-schloss-rosenstein.glb and .detail.glb
 *
 * The building kit comes from stuttgart-grabkapelle.ts.
 *
 * Frame: anchor 9.205999, 48.800530 (centre of the outline), bearing 45.8.
 * -y is the entrance front (south-west), +y the river front (north-east).
 * The house is symmetrical about both axes; the ramps, lions and lamps are on
 * the entrance front only, the terrace runs round the other three sides.
 * y = 0 (z here) is 0.3 m under the lowest map terrain in the footprint; the
 * forecourt stands at G = 0.55, the floor and terrace at FL = 2.15.
 *
 * Sources
 * - OSM (ODbL): way/13865439, plan of the block.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *   Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de: heights of attic, roofs,
 *   court covers and terrace; plan of roofs, porticoes, court glazing and roof lights.
 * - "Schloss Rosenstein, Grundrisse.jpg" (ground plan of 1821), public domain drawing, file CC BY-SA 3.0:
 *   columns, loggias, pilasters, stairs, ramps, upper windows of the hall.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "20220818 Schloss Rosenstein 01.jpg", CC BY 4.0 (corner, after the renovation)
 *   "Schloss Rosenstein südwestliche Hauptfassade mit Haupteingang.jpg", CC BY-SA 4.0 (entrance front)
 *   "Schloss Rosenstein südwestliche Hauptfassade.jpg", CC BY-SA 4.0 (entrance front, oblique)
 *   "Schloss Rosenstein mit Wasser- und Wiesennymphe.jpg", CC BY-SA 4.0 (entrance front, square on)
 *   "Schloss Rosenstein, Stuttgart-Bad Cannstatt, Südwestfassade.jpg", CC BY-SA 4.0 (whole entrance front)
 *   "Schloss Rosenstein, 033.jpg", CC BY-SA 3.0 de (small portico, square on)
 *   "Schloss Rosenstein, 016.jpg", CC BY-SA 3.0 de (lamp, railing, small portico)
 *   "Schloss Rosenstein, 148.jpg", CC BY-SA 3.0 de (entrance front from the west)
 *   "Rosensteinmuseum Rosensteinpark.jpg", public domain (short side with loggia)
 *   "Schloss Rosenstein Stuttgart.jpg", CC BY-SA 3.0 (river front)
 *   "Stuttgart, Schloß Rosenstein, Nordostfassade, Hauptportikus markiert.jpg", public domain (river front, oblique)
 *   "Schloss Rosenstein zur blauen Stunde - Westfassade.jpg", CC BY-SA 4.0 (dusk, lighting)
 *   (authors in the catalog entry)
 *
 * Measured: outline, attic, ridges, eaves, court covers, terrace. Scaled from
 * photos and the 1821 plan: orders, bays, windows, doors, pediments, stairs, ramps.
 * Estimated: moulding depths, depth of the loggias, the doors in the river portico
 * (drawn as on the entrance front), the hall's seven upper windows over each court
 * (from the 1821 plan; no photo shows them), the north-west side (as the south-east one).
 * Left out: the nymphs, basin and garden statues in front (separate works), banners,
 * inscriptions, downpipes, the small iron railings of the upper windows, chains, the accessible white railing on the ramp.
 * Night: windows and lamps are lit and the entrance porticoes glow from inside.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { face, faceAt, makeKit, offset, poly, triangulate, writeModel, type Face, type XY } from './stuttgart-grabkapelle'

const G = 0.55, FL = 2.15
const AR = 7.1, CT = 8.15, AT = 9.75 // wings: top of capitals, cornice, attic
const MA = 9.65, ME = 11.3, RD = 14.5 // middle: top of capitals, cornice, ridge
const W = 37.4, D = 23.3 // the block
const MX = 9.4, MD = 23.65, HX = 7.2, HY = 8.9 // the middle wing: ends and waist
const PX = 6.88, PD = 26.7, MCY = 26.25, MCX = 2.57 // main porticoes
const EC = 31.4, EX = 3.82, ED = 25.98, ECY = 25.65 // small porticoes
const TD = 26.2, TX = 40.3, TS = 24.8 // terrace
const LY = 16.05, LH = 2.35, LD = 2.9 // loggias: centre, half opening, depth

type Win = { s: number; w: number; h0: number; h1: number; kind: 'hood' | 'plain' | 'door' | 'blind' | 'gap' | 'niche' }

export function buildRosenstein(detail: boolean) {
  const K = makeKit(detail)
  const { box, fbox, cap } = K
  /** The kit's lathe, with the hidden top left open where `open` is set. */
  const lathe = (part: Part, cx: number, cy: number, prof: XY[], n: number, o: { bottom?: boolean; open?: boolean } = {}) => {
    if (o.open) for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) { const p = (r: number, z: number, j: number): V3 => { const a = (2 * Math.PI * (j + 0.5)) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] }, [r0, z0] = prof[k], [r1, z1] = prof[k + 1], m = (2 * Math.PI * (i + 1)) / n
      poly(part, [p(r0, z0, i), p(r0, z0, i + 1), p(r1, z1, i + 1), p(r1, z1, i)], [Math.cos(m) * (z1 - z0), Math.sin(m) * (z1 - z0), r0 - r1]) }
    else K.lathe(part, cx, cy, prof, n, { bottom: o.bottom })
  }
  /** A tapering limb whose near end is buried in the mass it grows from. */
  const limb = (part: Part, a: V3, b: V3, r0: number, r1: number, n = 4, closed = false) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), w: V3 = [d[0] / l, d[1] / l, d[2] / l], up: V3 = Math.abs(w[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    const u0: V3 = [w[1] * up[2] - w[2] * up[1], w[2] * up[0] - w[0] * up[2], w[0] * up[1] - w[1] * up[0]], ul = Math.hypot(...u0), u: V3 = [u0[0] / ul, u0[1] / ul, u0[2] / ul], v: V3 = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
    const at = (c: V3, r: number, i: number): V3 => { const t = (2 * Math.PI * i) / n, x = Math.cos(t) * r, y = Math.sin(t) * r; return [c[0] + x * u[0] + y * v[0], c[1] + x * u[1] + y * v[1], c[2] + x * u[2] + y * v[2]] }
    for (let i = 0; i < n; i++) { const m = (2 * Math.PI * (i + 0.5)) / n; poly(part, [at(a, r0, i), at(a, r0, i + 1), at(b, r1, i + 1), at(b, r1, i)], [Math.cos(m) * u[0] + Math.sin(m) * v[0], Math.cos(m) * u[1] + Math.sin(m) * v[1], Math.cos(m) * u[2] + Math.sin(m) * v[2]]) }
    poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(b, r1, i)), w)
    if (closed) poly(part, Array.from({ length: n }, (_: unknown, i: number) => at(a, r0, i)), [-w[0], -w[1], -w[2]])
  }
  const render = new Part(), stone = new Part(), metal = new Part(), slate = new Part(), glass = new Part(), lamp = new Part()
  const both = (f: (g: number) => void) => { f(-1); f(1) }
  const q = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d = 0) => { if (s1 - s0 > 1e-4 && h1 - h0 > 1e-4) poly(part, [F.P(s0, h0, d), F.P(s1, h0, d), F.P(s1, h1, d), F.P(s0, h1, d)], F.N) }

  /** A small rounded mass, coarser than the kit's. */
  const blob = (part: Part, x: number, y: number, z: number, rx: number, ry: number, rz: number, n = 6) => {
    const at = (k: number, i: number): V3 => { const a = (2 * Math.PI * i) / n, c = Math.cos(k), s = Math.sin(k); return [x + rx * c * Math.cos(a), y + ry * c * Math.sin(a), z + rz * s] }
    const e = 0.55
    for (let i = 0; i < n; i++) { const m = (2 * Math.PI * (i + 0.5)) / n, o: V3 = [Math.cos(m) / rx, Math.sin(m) / ry, 0]
      poly(part, [at(-e, i), at(-e, i + 1), at(e, i + 1), at(e, i)], o); poly(part, [at(e, i), at(e, i + 1), [x, y, z + rz]], [o[0], o[1], 1 / rz]); poly(part, [at(-e, i), at(-e, i + 1), [x, y, z - rz]], [o[0], o[1], -1 / rz]) }
  }
  const lump = blob

  // the four fronts, s = 0 in the middle of each
  const centred = (F: Face): Face => ({ ...F, P: (s: number, h: number, d = 0) => F.P(s + F.L / 2, h, d) })
  const S = centred(face([-W, -D], [W, -D])), N = centred(face([W, D], [-W, D]))
  const E = centred(face([W, -D], [W, D])), Wt = centred(face([-W, D], [-W, -D]))
  const MS = centred(face([-MX, -MD], [MX, -MD])), MN = centred(face([MX, MD], [-MX, MD]))

  // ===== walls with openings =====
  const REC = 0.22
  const sash = (F: Face, o: Win, d: number) => {
    const { s, w, h0, h1 } = o, door = o.kind === 'door'
    const p0 = door ? h0 + 0.75 : h0
    if (!detail) {
      q(render, F, s - w / 2, s + w / 2, h0, h1, d)
      q(glass, F, s - w / 2 + 0.12, s + w / 2 - 0.12, p0 + 0.12, h1 - 0.12, d + 0.06)
      return
    }
    // a white casement, its two leaves of panes, the bars across them
    const t = 0.09, m = h1 - p0 > 2.2 ? 3 : 1
    q(render, F, s - w / 2, s + w / 2, h0, h1, d)
    both((g) => { const a = s + g * 0.055, b = s + g * (w / 2 - t); q(glass, F, Math.min(a, b), Math.max(a, b), p0 + t, h1 - t, d + 0.05) })
    for (let i = 1; i <= m; i++) { const h = p0 + ((h1 - p0) * i) / (m + 1); q(render, F, s - w / 2 + t, s + w / 2 - t, h - 0.035, h + 0.035, d + 0.1) }
  }
  /** The surround of an opening, by kind. */
  const trimWin = (F: Face, o: Win) => {
    const { s, w, h0, h1 } = o
    if (o.kind === 'gap' || o.kind === 'niche') return
    const t = 0.2, d = detail ? 0.08 : 0.06, hood = o.kind === 'hood' || o.kind === 'blind'
    if (!detail) { q(stone, F, s - w / 2 - t, s + w / 2 + t, h0 - (hood ? 0 : 0.0), h1 + (hood ? 0.25 : t), d); if (hood) q(stone, F, s - w / 2 - 0.34, s + w / 2 + 0.34, h1 + 0.25, h1 + 0.5, 0.14); sash(F, o, d + 0.06); return }
    both((g) => { const a = s + g * w / 2, b = s + g * (w / 2 + t); fbox(stone, F, Math.min(a, b), Math.max(a, b), h0, h1, 0, d, 'ktb') })
    fbox(stone, F, s - w / 2 - t, s + w / 2 + t, h1, h1 + (hood ? 0.3 : t), 0, d, hood ? 'kt' : 'k')
    if (hood) { // frieze, two consoles and a cornice
      both((g) => { const a = s + g * (w / 2 + t + 0.02), b = s + g * (w / 2 + t + 0.17); fbox(stone, F, Math.min(a, b), Math.max(a, b), h1 - 0.1, h1 + 0.3, 0, 0.2, 'kt') })
      fbox(stone, F, s - w / 2 - 0.46, s + w / 2 + 0.46, h1 + 0.3, h1 + 0.5, 0, 0.34, 'k')
    }
    if (o.kind !== 'door' && !hood) fbox(stone, F, s - w / 2 - t - 0.04, s + w / 2 + t + 0.04, h0 - 0.16, h0, 0, 0.14, 'k')
  }
  const arch = (s: number, w: number, h0: number, sp: number, n: number): XY[] => [[s - w / 2, h0], [s + w / 2, h0], ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s + (w / 2) * Math.cos((Math.PI * i) / n), sp + (w / 2) * Math.sin((Math.PI * i) / n)])]
  /** A wall from s0 to s1, z0 to z1, its openings cut in (detail) or drawn on it. */
  const wall = (part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, wins: Win[]) => {
    const ws = [...wins].sort((a, b) => a.s - b.s)
    let at = s0
    for (const o of ws) {
      const cut = o.kind === 'gap' || detail
      if (!cut) continue
      if (o.kind === 'niche') {
        const a = o.s - o.w / 2 - 0.2, b = o.s + o.w / 2 + 0.2, sp = o.h1 - o.w / 2, n = 5
        q(part, F, at, a, z0, z1)
        for (const t of triangulate([[a, z0], [b, z0], [b, z1], [a, z1]], [arch(o.s, o.w, o.h0, sp, n)])) poly(part, t.map(([s, h]): V3 => F.P(s, h)), F.N)
        niche(F, o.s, o.w, o.h0, sp, n)
        at = b; continue
      }
      const a = o.s - o.w / 2, b = o.s + o.w / 2
      q(part, F, at, a, z0, z1); q(part, F, a, b, z0, Math.max(z0, o.h0)); q(part, F, a, b, Math.min(z1, o.h1), z1)
      if (o.kind !== 'gap') {
        const r = o.kind === 'blind' ? 0.12 : REC
        both((g) => poly(stone, [F.P(o.s + g * o.w / 2, o.h0, 0), F.P(o.s + g * o.w / 2, o.h0, -r), F.P(o.s + g * o.w / 2, o.h1, -r), F.P(o.s + g * o.w / 2, o.h1, 0)], [-g * F.t[0], -g * F.t[1], 0]))
        for (const [h, u] of [[o.h0, 1], [o.h1, -1]] as [number, number][]) poly(stone, [F.P(a, h, 0), F.P(b, h, 0), F.P(b, h, -r), F.P(a, h, -r)], [0, 0, u])
        if (o.kind === 'blind') q(render, F, a, b, o.h0, o.h1, -r); else sash(F, o, -r)
      }
      at = b
    }
    q(part, F, at, s1, z0, z1)
    for (const o of ws) {
      if (o.kind === 'niche') { if (!detail) { const sp = o.h1 - o.w / 2; K.archPane(stone, F, o.s, o.w, o.h0, sp, 0.06, 4) } else fbox(stone, F, o.s - o.w / 2 - 0.08, o.s + o.w / 2 + 0.08, o.h0 - 0.2, o.h0, 0, 0.1, 'k'); continue }
      if (!detail && o.kind === 'blind') { q(stone, F, o.s - o.w / 2 - 0.2, o.s + o.w / 2 + 0.2, o.h0, o.h1 + 0.25, 0.06); q(render, F, o.s - o.w / 2, o.s + o.w / 2, o.h0, o.h1, 0.12); q(stone, F, o.s - o.w / 2 - 0.34, o.s + o.w / 2 + 0.34, o.h1 + 0.25, o.h1 + 0.5, 0.14); continue }
      trimWin(F, o)
    }
  }
  /** A round-headed niche with a draped muse in it. */
  const niche = (F: Face, s: number, w: number, h0: number, sp: number, n: number) => {
    const r = w / 2, dep = 0.95
    const at = (a: number, h: number): V3 => F.P(s + r * Math.cos(a), h, -r * dep * Math.sin(a))
    const sph = (i: number, k: number): V3 => { const e = (Math.PI / 2) * (k / 3), a = (Math.PI * i) / n; return F.P(s + r * Math.cos(e) * Math.cos(a), sp + r * Math.sin(e), -r * dep * Math.cos(e) * Math.sin(a)) }
    for (let i = 0; i < n; i++) {
      const a0 = (Math.PI * i) / n, a1 = (Math.PI * (i + 1)) / n, m = (a0 + a1) / 2
      const inn: V3 = [-Math.cos(m) * F.t[0] + Math.sin(m) * F.o[0], -Math.cos(m) * F.t[1] + Math.sin(m) * F.o[1], 0]
      poly(render, [at(a0, h0), at(a1, h0), at(a1, sp), at(a0, sp)], inn)
      for (let k = 0; k < 3; k++) poly(render, k === 2 ? [sph(i, 2), sph(i + 1, 2), sph(i, 3)] : [sph(i, k), sph(i + 1, k), sph(i + 1, k + 1), sph(i, k + 1)], [inn[0], inn[1], -0.6])
    }
    poly(stone, Array.from({ length: n + 1 }, (_: unknown, i: number) => at((Math.PI * i) / n, h0)), [0, 0, 1])
    const H = sp + r - h0, P = (a: number, h: number, d: number): V3 => F.P(s + a, h0 + h * H, d), c = P(0, 0, -0.17)
    fbox(stone, F, s - 0.26, s + 0.26, h0, h0 + 0.12, -0.38, 0.04, 'kb')
    lathe(stone, c[0], c[1], [[0.25, h0 + 0.12], [0.19, h0 + H * 0.46], [0.22, h0 + H * 0.64], [0.07, h0 + H * 0.73], [0.07, h0 + H * 0.78]], 7)
    const hd = P(0.01, 0.82, -0.14); lump(stone, hd[0], hd[1], hd[2], 0.12, 0.12, 0.16)
    both((g) => limb(stone, P(g * 0.2, 0.69, -0.15), P(g * 0.25, 0.48, -0.02), 0.08, 0.055, 4))
    limb(stone, P(-0.18, 0.62, -0.02), P(0.17, 0.4, 0.02), 0.07, 0.06, 4); limb(stone, P(0.12, 0.42, 0.03), P(0.05, 0.08, 0.05), 0.07, 0.09, 4)
  }

  // ===== orders =====
  const ringPrism = (part: Part, cx: number, cy: number, r: number, prof: [number, number][], n: number) => lathe(part, cx, cy, prof.map(([k, z]): [number, number] => [k * r, z]), n, { open: true })
  const tuscan = (cx: number, cy: number) => {
    const r = 0.36, n = detail ? 10 : 6
    if (!detail) { ringPrism(stone, cx, cy, r, [[1, FL], [0.84, AR - 0.3]], n); box(stone, cx - 0.33, cx + 0.33, cy - 0.33, cy + 0.33, AR - 0.3, AR, 't'); return }
    ringPrism(stone, cx, cy, r, [[1, FL], [0.84, AR - 0.36], [0.97, AR - 0.34], [1.18, AR - 0.17]], n)
    box(stone, cx - 0.44, cx + 0.44, cy - 0.44, cy + 0.44, AR - 0.17, AR)
  }
  /** Ionic capital, its volutes to the front (along y), centred on cx, half depth dy. */
  const ionic = (cx: number, cy: number, r: number, z: number, dy: number) => {
    if (!detail) { box(stone, cx - r * 1.5, cx + r * 1.5, cy - dy + 0.02, cy + dy - 0.02, z - 0.5, z); return }
    const rv = r * 0.5, n = 8, zc = z - 0.13 - rv
    both((g) => {
      const x = cx + g * r * 1.18, at = (i: number, y: number, k = 1): V3 => [x + rv * k * Math.cos((2 * Math.PI * i) / n), y, zc + rv * k * Math.sin((2 * Math.PI * i) / n)]
      for (let i = 0; i < n; i++) { const m = (2 * Math.PI * (i + 0.5)) / n; poly(stone, [at(i, cy - dy), at(i + 1, cy - dy), at(i + 1, cy + dy), at(i, cy + dy)], [Math.cos(m), 0, Math.sin(m)]) }
      both((e) => { const y = cy + e * dy, y1 = y - e * 0.09
        for (let i = 0; i < n; i++) { const m = (2 * Math.PI * (i + 0.5)) / n; if (e * cy < 0) { poly(stone, [at(i, y), at(i + 1, y), [x, y, zc]], [0, e, 0]); continue } poly(stone, [at(i, y), at(i + 1, y), at(i + 1, y, 0.72), at(i, y, 0.72)], [0, e, 0]); poly(stone, [at(i, y, 0.72), at(i + 1, y, 0.72), [x, y1, zc]], [0, e, 0]) } })
    })
    box(stone, cx - r * 1.18, cx + r * 1.18, cy - dy + 0.05, cy + dy - 0.05, zc + rv * 0.1, z - 0.13, 'ewt')
    box(stone, cx - r * 1.4, cx + r * 1.4, cy - dy - 0.04, cy + dy + 0.04, z - 0.13, z)
  }
  const bigCol = (cx: number, cy: number) => {
    const r = 0.47, n = detail ? 12 : 8
    if (!detail) { lathe(stone, cx, cy, [[r + 0.04, FL], [0.4, MA - 0.5]], n, { open: true }); ionic(cx, cy, 0.42, MA, 0.46); return }
    box(stone, cx - 0.64, cx + 0.64, cy - 0.64, cy + 0.64, FL, FL + 0.16, 'b')
    lathe(stone, cx, cy, [[0.62, FL + 0.16], [0.62, FL + 0.32], [r, FL + 0.48], [0.4, MA - 0.26]], n, { open: true })
    ionic(cx, cy, 0.42, MA, 0.46)
  }
  /** A pilaster on a front. */
  const pil = (F: Face, s: number, w: number, z0: number, z1: number, big = false) => {
    const d = 0.15
    if (!detail && !big) { q(stone, F, s - w / 2, s + w / 2, z0, z1, 0.06); return }
    fbox(stone, F, s - w / 2, s + w / 2, z0, z1, 0, d, 'ktb')
    if (big) {
      if (!detail) { fbox(stone, F, s - w / 2 - 0.12, s + w / 2 + 0.12, z1 - 0.48, z1, 0, 0.26, 'k'); return }
      fbox(stone, F, s - w / 2 - 0.1, s + w / 2 + 0.1, z0, z0 + 0.2, 0, d + 0.12, 'kb'); fbox(stone, F, s - w / 2 - 0.05, s + w / 2 + 0.05, z0 + 0.2, z0 + 0.45, 0, d + 0.06, 'kb')
      const rv = 0.21, zc = z1 - 0.13 - rv, n = 8
      fbox(stone, F, s - w / 2 - 0.1, s + w / 2 + 0.1, z1 - 0.13, z1, 0, d + 0.16, 'k'); fbox(stone, F, s - w / 2, s + w / 2, zc, z1 - 0.13, 0, d + 0.06, 'kt')
      both((g) => { const at = (i: number, k: number, dd: number) => F.P(s + g * (w / 2 - 0.05) + rv * k * Math.cos((2 * Math.PI * i) / n), zc + rv * k * Math.sin((2 * Math.PI * i) / n), dd)
        for (let i = 0; i < n; i++) { const m = (2 * Math.PI * (i + 0.5)) / n, u: V3 = [Math.cos(m) * F.t[0], Math.cos(m) * F.t[1], Math.sin(m)]
          poly(stone, [at(i, 1, 0), at(i + 1, 1, 0), at(i + 1, 1, d + 0.13), at(i, 1, d + 0.13)], u); poly(stone, [at(i, 1, d + 0.13), at(i + 1, 1, d + 0.13), at(i + 1, 0.7, d + 0.13), at(i, 0.7, d + 0.13)], F.N)
          poly(stone, [at(i, 0.7, d + 0.13), at(i + 1, 0.7, d + 0.13), at(0, 0, d + 0.05)], F.N) } })
      return
    }
    if (detail) { fbox(stone, F, s - w / 2 - 0.05, s + w / 2 + 0.05, z1 - 0.5, z1 - 0.42, 0, d + 0.05, 'k'); fbox(stone, F, s - w / 2 - 0.05, s + w / 2 + 0.05, z1 - 0.24, z1 - 0.14, 0, d + 0.06, 'kt'); fbox(stone, F, s - w / 2 - 0.1, s + w / 2 + 0.1, z1 - 0.14, z1, 0, d + 0.12, 'k') }
  }

  // ===== mouldings round rings =====
  /** Ring edges moved out: front, top and underside from offset o0 to o1; `skip` names edges left out. */
  const mould = (part: Part, r: XY[], o0: number, o1: number, z0: number, z1: number, o: { top?: Part | null; bottom?: boolean; skip?: number[] } = {}) => {
    const A = offset(r, o0), B = offset(r, o1)
    r.forEach((a, i) => {
      if (o.skip?.includes(i)) return
      const j = (i + 1) % r.length, b = r[j], out: V3 = [b[1] - a[1], a[0] - b[0], 0]
      poly(part, [[...B[i], z0], [...B[j], z0], [...B[j], z1], [...B[i], z1]] as V3[], out)
      const tp = o.top === undefined ? part : o.top
      if (tp) poly(tp, [[...A[i], z1], [...A[j], z1], [...B[j], z1], [...B[i], z1]] as V3[], [0, 0, 1])
      if (o.bottom !== false) poly(part, [[...A[i], z0], [...A[j], z0], [...B[j], z0], [...B[i], z0]] as V3[], [0, 0, -1])
    })
  }
  const dentils = (r: XY[], o0: number, o1: number, z0: number, z1: number, step: number, skip: number[] = []) => {
    if (!detail) return
    r.forEach((a, i) => { if (skip.includes(i)) return
      const F = face(a, r[(i + 1) % r.length]), n = Math.floor((F.L - 0.1) / step); if (n < 1) return
      for (let k = 0; k < n; k++) { const s = F.L / 2 + (k - (n - 1) / 2) * step; fbox(stone, F, s - step * 0.28, s + step * 0.28, z0, z1, o0, o1, 'kt') } })
  }
  /** An entablature round a ring: architrave, frieze, cornice. */
  const entab = (r: XY[], z0: number, z1: number, over: number, skip: number[], dent: boolean) => {
    const h = z1 - z0
    r.forEach((a, i) => { if (skip.includes(i)) return; const b = r[(i + 1) % r.length]; poly(stone, [[...a, z0], [...b, z0], [...b, z1 - h * 0.28], [...a, z1 - h * 0.28]] as V3[], [b[1] - a[1], a[0] - b[0], 0]) })
    if (!detail) { mould(stone, r, -0.2, over, z1 - h * 0.28, z1, { skip, top: metal }); return }
    mould(stone, r, 0, 0.07, z0 + h * 0.36, z0 + h * 0.43, { skip })
    mould(stone, r, 0, dent ? 0.1 : 0.16, z1 - h * 0.36, z1 - h * 0.22, { skip, top: null })
    if (dent) dentils(r, 0.1, 0.24, z1 - h * 0.34, z1 - h * 0.23, 0.82, [2, 3, 4, 12, 13, 14])
    mould(stone, r, 0, over * 0.86, z1 - h * 0.22, z1 - h * 0.08, { skip, top: null }); mould(stone, r, -0.2, over, z1 - h * 0.08, z1, { skip, top: metal })
  }
  /** The soffit of a portico: beams round a sunk ceiling with cross beams. */
  const soffit = (x0: number, x1: number, y0: number, y1: number, z: number, beam: number, up: number, cross: number[]) => {
    if (!detail) { box(render, x0, x1, y0, y1, z, z + 0.01, 'nsewt'); return }
    const X0 = x0 + beam, X1 = x1 - beam, front = Math.abs(y0) > Math.abs(y1), Y0 = front ? y0 + beam : y0, Y1 = front ? y1 : y1 - beam
    cap(stone, front ? [[x0, y0], [x1, y0], [x1, y1], [X1, y1], [X1, Y0], [X0, Y0], [X0, y1], [x0, y1]] : [[x0, y1], [x0, y0], [X0, y0], [X0, Y1], [X1, Y1], [X1, y0], [x1, y0], [x1, y1]], [], z, false)
    poly(render, [[X0, Y0, z + up], [X1, Y0, z + up], [X1, Y1, z + up], [X0, Y1, z + up]], [0, 0, -1])
    poly(stone, [[X0, Y0, z], [X0, Y1, z], [X0, Y1, z + up], [X0, Y0, z + up]], [1, 0, 0]); poly(stone, [[X1, Y0, z], [X1, Y1, z], [X1, Y1, z + up], [X1, Y0, z + up]], [-1, 0, 0])
    const yy = front ? Y0 : Y1; poly(stone, [[X0, yy, z], [X1, yy, z], [X1, yy, z + up], [X0, yy, z + up]], [0, front ? 1 : -1, 0])
    for (const x of cross) box(stone, x - 0.25, x + 0.25, Y0, Y1, z + 0.06, z + up, 'nst')
  }
  /** A pediment on a front: tympanum at depth dT, raking cornice out to dC, eaves at z0. */
  const pediment = (F: Face, c: number, H: number, z0: number, rise: number, dT: number, dC: number, th: number, dent: boolean) => {
    const sl = rise / H, xu = H - th / sl
    poly(stone, [F.P(c - xu, z0, dT), F.P(c + xu, z0, dT), F.P(c, z0 + rise - th, dT)], F.N)
    both((g) => {
      const o0 = F.P(c + g * H, z0, dC), o1 = F.P(c, z0 + rise, dC), u0 = F.P(c + g * xu, z0, dC), u1 = F.P(c, z0 + rise - th, dC)
      const T: V3 = [F.t[0] * g, F.t[1] * g, 0]
      poly(stone, [o0, u0, u1, o1], F.N)
      poly(stone, [u0, u1, F.P(c, z0 + rise - th, dT), F.P(c + g * xu, z0, dT)], [-T[0] * sl, -T[1] * sl, -1])
      if (!detail) return
      // the cornice's upper fascia stands a little proud
      const t2 = th * 0.36, a0 = c + g * (H - t2 / sl)
      poly(stone, [F.P(c + g * H, z0, dC + 0.07), F.P(a0, z0, dC + 0.07), F.P(c, z0 + rise - t2, dC + 0.07), F.P(c, z0 + rise, dC + 0.07)], F.N)
      poly(stone, [F.P(a0, z0, dC), F.P(c, z0 + rise - t2, dC), F.P(c, z0 + rise - t2, dC + 0.07), F.P(a0, z0, dC + 0.07)], [-T[0] * sl, -T[1] * sl, -1])
      poly(stone, [F.P(c + g * H, z0, dC), F.P(a0, z0, dC), F.P(a0, z0, dC + 0.07), F.P(c + g * H, z0, dC + 0.07)], [0, 0, -1])
      if (dent) for (let k = 1; k < 40; k++) {
        const x = k * 0.82, z = z0 + rise - th - x * sl; if (z - z0 < 0.35) break
        const e = 0.1, P = (a: number, h: number, d: number) => F.P(c + g * a, h, d), zz = (a: number) => z0 + rise - th - a * sl
        poly(stone, [P(x - e, zz(x - e) - 0.17, dT + 0.16), P(x + e, zz(x + e) - 0.17, dT + 0.16), P(x + e, zz(x + e), dT + 0.16), P(x - e, zz(x - e), dT + 0.16)], F.N)
        poly(stone, [P(x - e, zz(x - e) - 0.17, dT + 0.16), P(x + e, zz(x + e) - 0.17, dT + 0.16), P(x + e, zz(x + e) - 0.17, dT), P(x - e, zz(x - e) - 0.17, dT)], [0, 0, -1])
        for (const v of [-1, 1]) poly(stone, [P(x + v * e, zz(x + v * e) - 0.17, dT), P(x + v * e, zz(x + v * e) - 0.17, dT + 0.16), P(x + v * e, zz(x + v * e), dT + 0.16), P(x + v * e, zz(x + v * e), dT)], [T[0] * v, T[1] * v, 0])
      }
    })
  }
  /** The roof over a pediment: two slopes from depth d1 (front) back to d0, with a thin edge. */
  const gable = (part: Part, F: Face, c: number, H: number, z0: number, rise: number, d0: number, d1: number, edge: boolean) => {
    const l = 0.07, sl = rise / H
    both((g) => {
      const T: V3 = [F.t[0] * g, F.t[1] * g, 0], A = (d: number, e: number) => F.P(c + g * (H + 0.06), z0 - 0.06 * sl + e, d), B = (d: number, e: number) => F.P(c, z0 + rise + e, d)
      poly(part, [A(d1, l), B(d1, l), B(d0, l), A(d0, l)], [T[0] * sl, T[1] * sl, 1])
      poly(part, [A(d1, l), A(d0, l), A(d0, -0.05), A(d1, -0.05)], T); poly(part, [A(d1, -0.05), A(d0, -0.05), F.P(c + g * H, z0 - 0.05, d0), F.P(c + g * H, z0 - 0.05, d1)], [0, 0, -1])
      if (!edge) return
      poly(part, [A(d1, l), B(d1, l), B(d1, -0.05), A(d1, -0.05)], F.N); poly(part, [A(d1, -0.05), B(d1, -0.05), B(d1 - 0.16, -0.05), A(d1 - 0.16, -0.05)], [-T[0] * sl, -T[1] * sl, -1])
    })
  }

  // ===== plinth, wing walls =====
  const PL = FL + 0.42, H0 = FL + 0.95, H1 = FL + 3.45
  const hood = (s: number, w = 1.15): Win => ({ s, w, h0: H0, h1: H1, kind: 'hood' })
  /** String course under the windows. */
  const string = (F: Face, s0: number, s1: number) => { if (detail) fbox(stone, F, s0, s1, H0 - 0.17, H0, 0, 0.1, 'klr'); else q(stone, F, s0, s1, H0 - 0.2, H0, 0.06) }
  const DA = FL + 3.85 // stone dado in the porticoes
  /** The back wall of a small portico or a loggia: a glazed door between two windows. */
  const backWall = (F: Face, c: number, half: number, off: number, top: number) => {
    wall(stone, F, c - half, c + half, FL, DA, [{ s: c, w: 1.45, h0: FL, h1: FL + 3.35, kind: 'door' }, ...[-1, 1].map((g): Win => ({ s: c + g * off, w: 1.0, h0: FL + 1.05, h1: FL + 3.35, kind: 'plain' }))])
    q(render, F, c - half, c + half, DA, top); if (detail && top === AR) q(render, F, c - EX + 0.02, c + EX - 0.02, AR, AR + 0.32)
    if (detail) fbox(stone, F, c - half, c + half, DA - 0.2, DA, 0, 0.1, 'klr')
  }
  for (const F of [S, N]) both((g) => {
    const lo = (a: number, b: number): [number, number] => (g > 0 ? [a, b] : [-b, -a])
    const [a, b] = lo(MX, EC - 6), c = g * EC
    q(stone, F, a, b, 0, PL); wall(render, F, a, b, PL, AR, [-6.65, -3.99, -1.33, 1.33, 3.99, 6.65].map((x) => hood(g * 17.4 + x)))
    string(F, a, b)
    backWall(F, c, 3.85, 2.2, AR)
    for (const e of [-1, 1]) {
      const w0 = Math.min(c + e * 3.85, c + e * 6), w1 = Math.max(c + e * 3.85, c + e * 6)
      q(stone, F, w0, w1, FL, PL)
      wall(render, F, w0, w1, PL, AR, [{ s: c + e * 4.55, w: 0.95, h0: FL + 0.95, h1: FL + 3.5, kind: 'niche' }])
      pil(F, c + e * 5.6, 0.8, FL, AR); pil(F, c + e * 3.5, 0.72, FL, AR)
      medal(F, c + e * 4.62)
    }
    for (const x of [-3.45, -1.15, 1.15, 3.45]) tuscan(c + x, F === S ? -ECY : ECY)
    const y0 = F === S ? -ED : D, y1 = F === S ? -D : ED
    soffit(c - EX, c + EX, y0, y1, AR, 0.66, 0.32, [c - 1.15, c + 1.15])
    pediment(F, c, EX + 0.45, CT, 1.6, ED - D - 0.1, ED - D + 0.38, 0.36, false)
    gable(metal, F, c, EX + 0.45, CT, 1.6, -0.12, ED - D + 0.52, true)
    // relief: a garlanded head in a round niche between two griffins
    const d = ED - D - 0.1, P = (s: number, h: number, e: number): V3 => F.P(c + s, CT + h, d + e)
    K.disc(stone, F, c, CT + 0.66, 0.42, d + 0.07, detail ? 14 : 8)
    if (detail) {
      { const h = P(0, 0.68, 0.17); lump(stone, h[0], h[1], h[2], 0.2, 0.2, 0.26); }
      both((e) => { const b1 = P(e * 0.95, 0.36, 0.1); lump(stone, b1[0], b1[1], b1[2], F === S || F === N ? 0.38 : 0.2, 0.16, 0.22)
        limb(stone, P(e * 0.72, 0.45, 0.12), P(e * 0.58, 0.82, 0.12), 0.12, 0.08, 5); limb(stone, P(e * 0.58, 0.82, 0.12), P(e * 0.42, 0.88, 0.14), 0.09, 0.05, 5)
        limb(stone, P(e * 0.85, 0.5, 0.12), P(e * 1.25, 0.78, 0.1), 0.15, 0.05, 5); limb(stone, P(e * 1.2, 0.32, 0.1), P(e * 1.75, 0.2, 0.08), 0.12, 0.07, 5); limb(stone, P(e * 1.75, 0.2, 0.08), P(e * 2.45, 0.16, 0.07), 0.08, 0.05, 5); limb(stone, P(e * 1.95, 0.16, 0.08), P(e * 2.0, 0.42, 0.08), 0.06, 0.04, 5) })
    } else both((e) => poly(stone, [P(e * 0.5, 0.2, 0.06), P(e * 2.3, 0.14, 0.06), P(e * 1.2, 0.72, 0.06), P(e * 0.5, 0.85, 0.06)], F.N))
  })
  /** A round relief on the attic: a rim round a seated figure. */
  function medal(F: Face, s: number) {
    const h = (CT + AT) / 2 - 0.1, r = 0.52, d0 = -0.12
    if (!detail) { K.disc(stone, F, s, h, r, -0.06, 6); return }
    const n = 8, at = (i: number, k: number, d: number) => F.P(s + r * k * Math.cos((2 * Math.PI * i) / n), h + r * k * Math.sin((2 * Math.PI * i) / n), d)
    for (let i = 0; i < n; i++) { const m = (2 * Math.PI * (i + 0.5)) / n, u: V3 = [Math.cos(m) * F.t[0], Math.cos(m) * F.t[1], Math.sin(m)]
      poly(stone, [at(i, 1, d0), at(i + 1, 1, d0), at(i + 1, 1, d0 + 0.12), at(i, 1, d0 + 0.12)], u); poly(stone, [at(i, 1, d0 + 0.12), at(i + 1, 1, d0 + 0.12), at(i + 1, 0.8, d0 + 0.05), at(i, 0.8, d0 + 0.05)], [F.N[0] - u[0] * 0.3, F.N[1] - u[1] * 0.3, -u[2] * 0.3]) }
    poly(stone, Array.from({ length: n }, (_: unknown, i: number) => at(i, 0.8, d0 + 0.05)), F.N)
    const P = (a: number, b: number): V3 => F.P(s + a, h + b, d0 + 0.1)
    { const p = P(-0.04, 0.22); lump(stone, p[0], p[1], p[2], 0.1, 0.1, 0.11, 4) }
    limb(stone, P(-0.05, 0.12), P(-0.1, -0.16), 0.1, 0.1, 4); limb(stone, P(-0.1, -0.16), P(0.15, -0.08), 0.08, 0.06, 4)
  }
  // ----- the short sides: loggias in antis between a blind and an open window
  for (const F of [E, Wt]) {
    const gaps: XY[] = [[-D, -LY - LH], [-LY + LH, LY - LH], [LY + LH, D]]
    for (const [a, b] of gaps) { q(stone, F, a, b, FL, PL); string(F, a, b) }
    wall(render, F, -D, D, PL, AR, [...[-7.7, -5.13, -2.57, 0, 2.57, 5.13, 7.7].map((s) => hood(s)), ...[-1, 1].flatMap((g): Win[] => [hood(g * 11.35), { s: g * 20.75, w: 1.15, h0: H0, h1: H1, kind: 'blind' }, { s: g * LY, w: 2 * LH, h0: PL, h1: AR, kind: 'gap' }])])
    both((g) => {
      for (const [s, w] of [[22.9, 0.8], [18.8, 0.8], [13.3, 0.8], [9.5, 0.8]] as [number, number][]) pil(F, g * s, w, FL, AR)
      medal(F, g * 20.75); medal(F, g * 11.35)
      const c = g * LY, up = detail ? 0.32 : 0
      const B: Face = { ...F, P: (s: number, h: number, d = 0) => F.P(s, h, d - LD) }
      backWall(B, c, LH, 1.62, AR + up)
      both((e) => { const T: V3 = [-e * F.t[0], -e * F.t[1], 0], s = c + e * LH
        poly(stone, [F.P(s, FL, 0), F.P(s, FL, -0.75), F.P(s, AR, -0.75), F.P(s, AR, 0)], T); poly(render, [F.P(s, FL, -0.75), F.P(s, FL, -LD), F.P(s, AR + up, -LD), F.P(s, AR + up, -0.75)], T) })
      poly(stone, [F.P(c - LH, FL, 0), F.P(c + LH, FL, 0), F.P(c + LH, FL, -LD), F.P(c - LH, FL, -LD)], [0, 0, 1])
      if (detail) { poly(stone, [F.P(c - LH, AR, 0), F.P(c + LH, AR, 0), F.P(c + LH, AR, -0.75), F.P(c - LH, AR, -0.75)], [0, 0, -1]); poly(stone, [F.P(c - LH, AR, -0.75), F.P(c + LH, AR, -0.75), F.P(c + LH, AR + up, -0.75), F.P(c - LH, AR + up, -0.75)], [-F.N[0], -F.N[1], 0]) }
      poly(render, [F.P(c - LH, AR + up, detail ? -0.75 : 0), F.P(c + LH, AR + up, detail ? -0.75 : 0), F.P(c + LH, AR + up, -LD), F.P(c - LH, AR + up, -LD)], [0, 0, -1])
      both((e) => { const p = F.P(c + e * 0.8, 0, -0.44); tuscan(p[0], p[1]) })
      // festoons on the attic over the loggia
      const a = c - 2.55, b = c + 2.55, z0 = CT + 0.3, z1 = AT - 0.42, d = -0.12
      if (!detail) q(stone, F, a, b, z0, z1, d + 0.06)
      else {
        fbox(stone, F, a, b, z0, z1, d, d + 0.06, 'k'); fbox(stone, F, a, b, z1 - 0.09, z1, d + 0.06, d + 0.14, 'k'); fbox(stone, F, a, b, z0, z0 + 0.09, d + 0.06, d + 0.14, 'k')
        for (let k = 0; k < 5; k++) { const s0 = a + 0.1 + (k * (b - a - 0.2)) / 5, w = (b - a - 0.2) / 5, P = (f: number, h: number): V3 => F.P(s0 + f * w, h, d + 0.12)
          limb(stone, P(0.55, z1 - 0.52), P(0.06, z1 - 0.2), 0.12, 0.06, 4); limb(stone, P(0.45, z1 - 0.52), P(0.94, z1 - 0.2), 0.12, 0.06, 4) }
      }
    })
  }

  // ===== entablature, attic and roofs of the wings =====
  both((g) => {
    const M = (r: XY[]): XY[] => (g > 0 ? r : r.map(([x, y]): XY => [-x, y]).reverse())
    const ring = M([[MX, -D], [EC - EX, -D], [EC - EX, -ED], [EC + EX, -ED], [EC + EX, -D], [W, -D], [W, D], [EC + EX, D], [EC + EX, ED], [EC - EX, ED], [EC - EX, D], [MX, D]])
    const inner = (r: XY[]) => r.map((a, i) => (Math.abs(a[0]) < MX + 0.01 && Math.abs(r[(i + 1) % r.length][0]) < MX + 0.01 ? i : -1)).filter((i) => i >= 0)
    entab(ring, AR, CT, 0.45, inner(ring), false)
    const att = M([[MX, -D + 0.12], [W - 0.12, -D + 0.12], [W - 0.12, D - 0.12], [MX, D - 0.12]]), sk = inner(att), inn = offset(att, -0.42).map(([x, y]): XY => [Math.abs(x) < MX + 1 ? g * MX : x, y])
    att.forEach((a, i) => { if (sk.includes(i)) return
      const j = (i + 1) % 4, b = att[j], o: V3 = [b[1] - a[1], a[0] - b[0], 0]
      poly(render, [[...a, CT - 0.02], [...b, CT - 0.02], [...b, AT - 0.2], [...a, AT - 0.2]] as V3[], o)
      poly(render, [[...inn[i], 8.5], [...inn[j], 8.5], [...inn[j], AT], [...inn[i], AT]] as V3[], [-o[0], -o[1], 0])
      poly(metal, [[...inn[i], AT], [...inn[j], AT], [...b, AT], [...a, AT]] as V3[], [0, 0, 1]) })
    if (detail) { mould(stone, att, 0, 0.08, AT - 0.24, AT - 0.1, { skip: sk, top: null }); mould(stone, att, 0, 0.16, AT - 0.1, AT, { skip: sk, top: metal }) } else mould(stone, att, 0, 0.12, AT - 0.2, AT, { skip: sk, top: metal })
    // the roof: outer slopes from the gutter to the ridge, inner slopes down to the court
    const V = (x: number, y: number, z: number): V3 => [g * x, y, z]
    const ox = W - 0.5, oy = D - 0.5, rx = 31, ry = 16, ix = 25, iy = 9.1, zo = 8.65, zr = 10.65, zi = 8.35
    poly(metal, [V(ox, -oy, zo), V(ox, oy, zo), V(rx, ry, zr), V(rx, -ry, zr)], [g, 0, 2]); poly(metal, [V(ix, -iy, zi), V(ix, iy, zi), V(rx, ry, zr), V(rx, -ry, zr)], [-g, 0, 2])
    both((e) => {
      poly(metal, [V(MX, e * oy, zo), V(ox, e * oy, zo), V(rx, e * ry, zr), V(MX, e * ry, zr)], [0, e, 2]); poly(metal, [V(MX, e * iy, zi), V(ix, e * iy, zi), V(rx, e * ry, zr), V(MX, e * ry, zr)], [0, -e, 2])
      // the porticoes' roofs run on behind the attic
      const yb = oy - (AT + 0.05 - zo) / ((zr - zo) / (oy - ry)), hw = 2.9
      both((k) => poly(metal, [V(EC, e * oy, AT + 0.05), V(EC, e * yb, AT + 0.05), V(EC + k * hw, e * oy, zo + 0.02)], [g * k, 0, 2]))
    })
    // court: a flat hipped cover inside a sunk strip of glazing
    const cx0 = 9.2, cx1 = 23.1, cy = 7.2, zg = 7.2, ze = 8.4, zc = 8.75, mx = (cx0 + cx1) / 2
    poly(slate, [V(HX, -iy, zg), V(ix, -iy, zg), V(ix, iy, zg), V(HX, iy, zg)], [0, 0, 1])
    poly(metal, [V(ix, -iy, zg), V(ix, iy, zg), V(ix, iy, zi), V(ix, -iy, zi)], [-g, 0, 0]); both((e) => poly(metal, [V(MX, e * iy, zg), V(ix, e * iy, zg), V(ix, e * iy, zi), V(MX, e * iy, zi)], [0, -e, 0]))
    both((e) => { poly(metal, [V(cx0, e * cy, zg), V(cx1, e * cy, zg), V(cx1, e * cy, ze), V(cx0, e * cy, ze)], [0, e, 0]); poly(metal, [V(cx0, e * cy, ze), V(cx1, e * cy, ze), V(mx, 0, zc)], [0, e, 9]) })
    for (const [x, u] of [[cx0, -1], [cx1, 1]]) { poly(metal, [V(x, -cy, zg), V(x, cy, zg), V(x, cy, ze), V(x, -cy, ze)], [g * u, 0, 0]); poly(metal, [V(x, -cy, ze), V(x, cy, ze), V(mx, 0, zc)], [g * u, 0, 9]) }
    // ribs across the glazing
    const rib = (x0: number, x1: number, y0: number, y1: number) => { poly(metal, [V(x0, y0, 7.75), V(x1, y0, 7.75), V(x1, y1, 7.75), V(x0, y1, 7.75)], [0, 0, 1]) }
    const st = detail ? 0.95 : 1.9, rw = detail ? 0.14 : 0.3
    if (detail) { for (let y = -7.6; y <= 7.61; y += st) { rib(cx1, ix, y - rw, y + rw); if (Math.abs(y) < 7.61) rib(HX, cx0, y - rw, y + rw) }
      for (let x = cx0 + 0.4; x < cx1 + 0.2; x += st) both((e) => rib(x - rw, x + rw, e > 0 ? cy : -iy, e > 0 ? iy : -cy)) }
    // roof lights
    const light = (x: number, y: number, z: (x: number, y: number) => number, part: Part = slate) => { const a = 0.5, b = 0.6, c = [V(x - a, y - b, z(x - a, y - b)), V(x + a, y - b, z(x + a, y - b)), V(x + a, y + b, z(x + a, y + b)), V(x - a, y + b, z(x - a, y + b))]
      poly(part, c.map((p): V3 => [p[0], p[1], p[2] + 0.08]), [0, 0, 1]); }
    const zO = (_: number, y: number) => zo + ((oy - Math.abs(y)) * (zr - zo)) / (oy - ry), zI = (_: number, y: number) => zi + ((Math.abs(y) - iy) * (zr - zi)) / (ry - iy)
    const zE = (x: number) => zo + ((ox - x) * (zr - zo)) / (ox - rx), zEi = (x: number) => zi + ((x - ix) * (zr - zi)) / (rx - ix)
    if (detail) {
      if (g > 0) { for (const x of [11.4, 15.2, 19, 23, 26.4]) light(x, 21, zO); for (const x of [11.4, 15.2, 19, 22.8]) { light(x, 11.6, zI); light(x, -11.6, zI) } for (const x of [11, 19, 26]) light(x, -21, zO); for (const y of [6, 2, -6]) light(26.8, y, zEi) }
      else { for (const x of [28, 24, 20, 16]) light(x, 21, zO); for (const x of [24, 20, 16]) light(x, 11.6, zI); for (const x of [28, 24]) light(x, -21, zO); for (const y of [12, -1.6, -12]) light(36, y, zE) }
    }
  })

  // ===== the middle wing =====
  for (const F of [MS, MN]) {
    const door = [0, -2.57, 2.57], bay = 7.72
    if (detail) wall(stone, F, -MX, MX, FL, PL, door.map((s): Win => ({ s, w: 1.5, h0: FL, h1: PL, kind: 'gap' }))); else q(stone, F, -MX, MX, FL, PL)
    wall(render, F, -MX, MX, PL, 6.7, [...door.map((s): Win => ({ s, w: 1.5, h0: FL, h1: FL + 3.45, kind: 'door' })), ...[-bay, -5.14, 5.14, bay].map((s): Win => ({ s, w: 1.15, h0: FL + 0.92, h1: FL + 3.45, kind: 'plain' }))])
    wall(render, F, -MX, MX, 6.7, MA, [-bay, -5.14, -2.57, 0, 2.57, 5.14, bay].map((s): Win => ({ s, w: 0.98, h0: 7.9, h1: 9.2, kind: 'plain' })))
    fbox(stone, F, -MX + 0.2, MX - 0.2, 6.5, 6.86, 0, 0.1, 'k')
    both((g) => { pil(F, g * 8.93, 0.9, FL, MA, true); pil(F, g * 6.43, 0.9, FL, MA, true) })
    const e = F === MS ? -1 : 1
    for (const x of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) bigCol(x * MCX, e * MCY)
    if (detail) q(render, F, -PX, PX, MA, MA + 0.55)
    soffit(-PX, PX, e < 0 ? -PD : MD, e < 0 ? -MD : PD, MA, 0.9, 0.55, [-1.5, -0.5, 0.5, 1.5].map((k) => k * MCX))
    const dT = PD - MD - 0.1, dC = PD - MD + 0.5
    pediment(F, 0, PX + 0.58, ME, RD - ME, dT, dC, 0.6, true)
    const d1 = PD - MD + 0.7
    gable(metal, F, 0, PX + 0.58, ME, RD - ME, d1 - 1.1, d1, true); gable(slate, F, 0, PX + 0.58, ME, RD - ME, 0.64, d1 - 1.1, false)
    // the relief: Apollo's (Helios') team before a figure in a billowing cloak, seated and lying figures to both sides
    const P = (s: number, h: number, o = 0.12): V3 => F.P(s, ME + h, dT + o)
    const L = (s: number, h: number, a: number, b: number, o = 0.1) => { const p = P(s, h, o); lump(stone, p[0], p[1], p[2], a, 0.2, b, detail ? 6 : 4) }
    const J = (pts: XY[], r0: number, r1: number, o = 0.14) => { for (let i = 0; i < pts.length - 1; i++) limb(stone, P(...pts[i], o), P(...pts[i + 1], o), r0 + ((r1 - r0) * i) / (pts.length - 1), r0 + ((r1 - r0) * (i + 1)) / (pts.length - 1), 4, true) }
    if (detail) {
      // two horses, rearing to the left
      for (const [x, y, o] of [[0, 0, 0.18], [-0.45, 0.18, 0.08]] as [number, number, number][]) {
        L(-0.95 + x, 1.12 + y, 0.62, 0.3, o); J([[-1.35 + x, 1.25 + y], [-1.72 + x, 1.72 + y], [-2.02 + x, 1.62 + y]], 0.24, 0.11, o); J([[-1.35 + x, 1.0 + y], [-1.9 + x, 1.0 + y], [-1.95 + x, 0.68 + y]], 0.12, 0.05, o)
        J([[-0.5 + x, 1.0 + y], [-0.35 + x, 0.55 + y], [-0.6 + x, 0.12]], 0.18, 0.06, o); J([[-1.25 + x, 0.95 + y], [-1.6 + x, 0.7 + y], [-1.5 + x, 0.42 + y]], 0.1, 0.05, o); J([[-0.38 + x, 1.25 + y], [-0.02 + x, 1.05 + y], [0.02 + x, 0.7 + y]], 0.1, 0.05, o)
      }
      // the goddess, her cloak an arc over her
      L(0.75, 1.75, 0.15, 0.18, 0.2); J([[0.72, 1.55], [0.8, 0.95], [0.62, 0.15]], 0.22, 0.3, 0.16); J([[0.6, 1.45], [0.3, 1.3], [0.05, 1.5]], 0.09, 0.06, 0.2); J([[0.95, 1.4], [1.3, 1.55], [1.42, 1.85]], 0.09, 0.06, 0.18)
      J(Array.from({ length: 9 }, (_: unknown, i: number): XY => [0.85 + 0.72 * Math.cos(Math.PI * (1.05 - i * 0.15)), 1.45 + 0.62 * Math.sin(Math.PI * (1.05 - i * 0.15))]), 0.1, 0.08, 0.1)
      // followers, seated and lying
      const sit = (s: number, h: number, f: number, k = 1) => { L(s, h + 0.98 * k, 0.13 * k, 0.15 * k, 0.18); J([[s, h + 0.82 * k], [s - f * 0.08, h + 0.32 * k]], 0.17 * k, 0.2 * k, 0.14); J([[s - f * 0.05, h + 0.32 * k], [s + f * 0.42 * k, h + 0.38 * k], [s + f * 0.48 * k, h]], 0.14 * k, 0.08 * k, 0.16); J([[s, h + 0.74 * k], [s + f * 0.3 * k, h + 0.6 * k], [s + f * 0.45 * k, h + 0.76 * k]], 0.08 * k, 0.05 * k, 0.2) }
      const lie = (s: number, f: number) => { L(s, 0.7, 0.12, 0.14, 0.16); J([[s + f * 0.02, 0.55], [s + f * 0.4, 0.3], [s + f * 0.95, 0.3], [s + f * 1.55, 0.13]], 0.17, 0.08, 0.13); J([[s, 0.5], [s - f * 0.18, 0.12]], 0.08, 0.06, 0.16) }
      sit(-2.75, 0.35, 1, 1.05); sit(-3.35, 0.05, 1); lie(-4.05, -1); sit(1.75, 0.45, -1, 1.05); sit(2.25, 0.05, -1, 1.05); sit(2.95, 0.12, -1, 0.95); sit(3.5, 0.02, 1, 0.85); lie(4.25, 1)
      L(0, 0.12, 5.2, 0.12, 0.02)
    } else {
      L(-1.0, 1.15, 0.7, 0.32); J([[-1.35, 1.25], [-1.95, 1.75]], 0.26, 0.14); J([[-0.6, 1.0], [-0.6, 0.1]], 0.18, 0.1); J([[0.75, 1.9], [0.7, 0.1]], 0.18, 0.32); J([[1.1, 1.9], [1.5, 1.35]], 0.14, 0.12)
      for (const [s, h, w] of [[-2.9, 0.6, 0.45], [-4.2, 0.32, 0.8], [2.2, 0.75, 0.45], [3.1, 0.55, 0.45], [4.4, 0.3, 0.75]]) L(s, h, w, Math.min(h, 0.6))
    }
  }
  // walls over the wings' roofs, the hall's upper windows
  both((g) => {
    const side = g > 0 ? face([MX, HY], [MX, D]) : face([-MX, D], [-MX, HY]), side2 = g > 0 ? face([MX, -D], [MX, -HY]) : face([-MX, -HY], [-MX, -D])
    for (const F of [side, side2]) q(render, F, 0, F.L, 7.1, MA)
    for (const [y0, y1] of [[-MD, -D], [D, MD]]) { const F = g > 0 ? face([MX, y0], [MX, y1]) : face([-MX, y1], [-MX, y0]); q(stone, F, 0, F.L, 0, MA) }
    both((e) => { const y = e * (MD - 0.52), F = faceAt([g * MX, y], [g, 0], 0.52); fbox(stone, F, 0, 1.04, CT, MA, 0, 0.08, 'kb') })
    both((e) => { const F = e > 0 ? (g > 0 ? face([MX, HY], [HX, HY]) : face([-HX, HY], [-MX, HY])) : g > 0 ? face([HX, -HY], [MX, -HY]) : face([-MX, -HY], [-HX, -HY]); const f: Face = { ...F, N: [0, -e, 0] }; poly(render, [[g * HX, e * HY, 7.1], [g * MX, e * HY, 7.1], [g * MX, e * HY, MA], [g * HX, e * HY, MA]], f.N) })
    const H = centred(g > 0 ? face([HX, -HY], [HX, HY]) : face([-HX, HY], [-HX, -HY]))
    q(render, H, -HY, HY, 7.1, MA)
    for (const k of [-3, -2, -1, 0, 1, 2, 3]) { const s = k * 2.35; q(stone, H, s - 0.68, s + 0.68, 7.88, 9.47, 0.06); q(glass, H, s - 0.49, s + 0.49, 8.05, 9.3, 0.12); if (detail) { q(render, H, s - 0.05, s + 0.05, 8.05, 9.3, 0.18); q(render, H, s - 0.49, s + 0.49, 8.62, 8.7, 0.18) } }
  })
  const big: XY[] = [[PX, -MD], [MX, -MD], [MX, -HY], [HX, -HY], [HX, HY], [MX, HY], [MX, MD], [PX, MD], [PX, PD], [-PX, PD], [-PX, MD], [-MX, MD], [-MX, HY], [-HX, HY], [-HX, -HY], [-MX, -HY], [-MX, -MD], [-PX, -MD], [-PX, -PD], [PX, -PD]]
  entab(big, MA, ME, 0.58, [], true)
  { const e = ME + 0.044, r = RD + 0.07, a = PX + 0.64, b = MX + 0.64, h = HX + 0.64, y1 = MD + 0.64, y0 = HY - 0.64, yp = 16.5
    mould(slate, big, 0.5, 0.64, ME - 0.05, e, { top: null, skip: [7, 8, 9, 17, 18, 19] })
    both((g) => { both((k) => { const V = (x: number, y: number, z: number): V3 => [g * x, k * y, z], pk = V(0, yp, r)
      poly(slate, [V(a, y1, e), V(0, y1, r), pk], [g, 0, 2]); poly(slate, [V(a, y1, e), V(b, y1, e), pk], [0, k, 2]); poly(slate, [V(b, y1, e), V(b, y0, e), pk], [g, 0, 2]); poly(slate, [V(b, y0, e), V(h, y0, e), pk], [0, -k, 2]) })
      poly(slate, [[g * h, -y0, e], [g * h, y0, e], [0, yp, r], [0, -yp, r]], [g, 0, 2])
      // the roof light over the hall's dome
      const zz = (x: number) => r - (x * (r - e)) / h
      for (const y of detail ? [-1.0, 1.0] : [0]) { const w = detail ? 0.85 : 1.9, x0 = 0.25, x1 = 1.35, V = (x: number, yy: number, o: number): V3 => [g * x, yy, zz(x) + o]
        poly(glass, [V(x0, y - w, 0.12), V(x1, y - w, 0.12), V(x1, y + w, 0.12), V(x0, y + w, 0.12)], [g, 0, 2])
        if (detail) { const c: [number, number][] = [[x0, y - w], [x1, y - w], [x1, y + w], [x0, y + w]]; c.forEach((p, i) => { const s = c[(i + 1) % 4]; poly(metal, [V(...p, 0), V(...s, 0), V(...s, 0.12), V(...p, 0.12)], [g * ((p[0] + s[0]) / 2 - 0.8), (p[1] + s[1]) / 2 - y, 0]) }) } }
    }) }

  // ===== terrace, stairs, ramps =====
  const top = (x0: number, x1: number, y0: number, y1: number) => poly(stone, [[x0, y0, FL], [x1, y0, FL], [x1, y1, FL], [x0, y1, FL]], [0, 0, 1])
  const PY = 27.1, NX = 7.6
  both((g) => {
    const a = Math.min(g * TS, g * TX), b = Math.max(g * TS, g * TX), s0 = Math.min(g * W, g * TX), s1 = Math.max(g * W, g * TX)
    top(a, b, -TD, -D); poly(stone, [[a, -TD, 0], [b, -TD, 0], [b, -TD, FL], [a, -TD, FL]], [0, -1, 0]); poly(stone, [[g * TS, -TD, 0], [g * TS, -D, 0], [g * TS, -D, FL], [g * TS, -TD, FL]], [-g, 0, 0])
    top(s0, s1, -D, D); poly(stone, [[g * TX, -TD, 0], [g * TX, TD, 0], [g * TX, TD, FL], [g * TX, -TD, FL]], [g, 0, 0])
    const n0 = Math.min(g * NX, g * TX), n1 = Math.max(g * NX, g * TX)
    top(n0, n1, D, TD); poly(stone, [[n0, TD, 0], [n1, TD, 0], [n1, TD, FL], [n0, TD, FL]], [0, 1, 0]); poly(stone, [[g * NX, TD, 0], [g * NX, PY, 0], [g * NX, PY, FL], [g * NX, TD, FL]], [g, 0, 0])
    poly(stone, [[g * MX, -PY, 0], [g * MX, -D, 0], [g * MX, -D, FL], [g * MX, -PY, FL]], [g, 0, 0])
  })
  top(-NX, NX, D, PY); poly(stone, [[-NX, PY, 0], [NX, PY, 0], [NX, PY, FL], [-NX, PY, FL]], [0, 1, 0])
  top(-MX, MX, -PY, -D); poly(stone, [[-MX, -PY, 0], [MX, -PY, 0], [MX, -PY, FL], [-MX, -PY, FL]], [0, -1, 0])
  const stairs = (F: Face, c: number, half: number, cw: number, d0: number, d1: number) => {
    const n = detail ? 7 : 3, t = (d1 - d0) / (n - 1)
    for (let i = 0; i < n; i++) { // i = 0 the lowest riser
      const za = i === 0 ? 0 : G + ((FL - G) * i) / n, zb = G + ((FL - G) * (i + 1)) / n, d = d1 - i * t
      poly(stone, [F.P(c - half, za, d), F.P(c + half, za, d), F.P(c + half, zb, d), F.P(c - half, zb, d)], F.N)
      if (i < n - 1) poly(stone, [F.P(c - half, zb, d), F.P(c + half, zb, d), F.P(c + half, zb, d - t), F.P(c - half, zb, d - t)], [0, 0, 1])
    }
    both((g) => { const a = c + g * half, b = c + g * (half + cw); fbox(stone, F, Math.min(a, b), Math.max(a, b), 0, FL, d0, d1 + 0.2, 'kb') })
  }
  for (const F of [S, N]) both((g) => stairs(F, g * EC, 3.45, 0.75, TD - D, TD - D + 2.7))
  for (const F of [E, Wt]) both((g) => stairs(F, g * LY, 3.2, 0.7, TX - W, TX - W + 2.7))
  for (const F of [MS, MN]) stairs(F, 0, 5.85, 1.2, PY - MD, PY - MD + 3.1)
  // a low iron rail with rings along the terrace, open at the stairs
  if (detail) {
    const rail = (F: Face, s0: number, s1: number, d: number) => {
      const n = Math.max(1, Math.round((s1 - s0) / 4)), z = FL
      fbox(slate, F, s0 + 0.05, s1 - 0.05, z + 0.4, z + 0.46, d - 0.03, d + 0.03, 'lr')
      for (let i = 0; i <= n; i++) { const s = s0 + 0.05 + ((s1 - s0 - 0.1) * i) / n; fbox(slate, F, s - 0.03, s + 0.03, z - 0.02, z + 0.47, d - 0.036, d + 0.036, 'b')
        if (i < n) { const m = s + (s1 - s0 - 0.1) / n / 2, k = 6; for (let j = 0; j < k; j++) { const p = (r: number, i2: number) => F.P(m + r * Math.cos((2 * Math.PI * i2) / k), z + 0.21 + r * Math.sin((2 * Math.PI * i2) / k), d); poly(slate, [p(0.19, j), p(0.19, j + 1), p(0.14, j + 1), p(0.14, j)], F.N); poly(slate, [p(0.19, j), p(0.19, j + 1), p(0.14, j + 1), p(0.14, j)], [-F.N[0], -F.N[1], 0]) } } }
    }
    const d = TD - D - 0.2, dx = TX - W - 0.2
    for (const F of [S, N]) both((g) => { const c = g * EC, i = g * (F === S ? TS + 0.2 : NX + 0.2), o = g * (TX - 0.2); rail(F, Math.min(o, c + g * 4.3), Math.max(o, c + g * 4.3), d); rail(F, Math.min(i, c - g * 4.3), Math.max(i, c - g * 4.3), d) })
    for (const F of [E, Wt]) { rail(F, -LY + 4, LY - 4, dx); rail(F, LY + 4, TD - 0.2, dx); rail(F, -TD + 0.2, -LY - 4, dx) }
    both((g) => { for (const x of [5.2, -7.3]) { const c = g * (EC - x), F = S; fbox(slate, F, c - 0.32, c + 0.32, G + 0.45, G + 1.1, TD - D, TD - D + 0.05, 'k') } })
  }
  /** A cast-iron lamp: tripod foot, shaft, dish, glass globe under a wide cap. */
  const lampPost = (x: number, y: number, z: number, h: number, fat: number) => {
    const n = detail ? 6 : 4, r = 0.1 * fat
    if (!detail) { lathe(slate, x, y, [[0.3, z], [0.08 * fat, z + h - 0.1]], n, { open: true }); lathe(lamp, x, y, [[0.14, z + h - 0.75], [0.3, z + h - 0.12]], 4);  lathe(slate, x, y, [[0.4, z + h - 0.12], [0.05, z + h + 0.12]], n, { bottom: true }); return }
    for (let i = 0; i < 3; i++) { const a = (2 * Math.PI * i) / 3 + 0.5, u: XY = [Math.cos(a), Math.sin(a)]; limb(slate, [x + u[0] * 0.18, y + u[1] * 0.18, z + 0.5], [x + u[0] * 0.42, y + u[1] * 0.42, z], 0.12, 0.07) }
    const s = z + 0.45, e = z + h - 0.95
    lathe(slate, x, y, [[0.26, s], [0.12, s + 0.12], [0.18, s + 0.28], [r, s + 0.46], [r, s + (e - s) * 0.47], [r * 0.75, e - 0.1], [0.28, e], [0.09, e + 0.08], [0.13, e + 0.28]], n, { bottom: true })
    if (fat > 1.1) for (let i = 0; i < 4; i++) { const a = (Math.PI * i) / 2 + Math.PI / 4, u: XY = [Math.cos(a), Math.sin(a)], P = (k: number, zz: number): V3 => [x + u[0] * k, y + u[1] * k, zz]; limb(slate, P(0.08, s + 1.0), P(0.24, s + 0.7), 0.05, 0.04, 4) }
    // the lit globe shows only at night, the glass inside it by day
    lathe(lamp, x, y, [[0.14, e + 0.28], [0.31, e + 0.5], [0.2, e + 0.8]], 6); lathe(render, x, y, [[0.1, e + 0.28], [0.26, e + 0.5], [0.15, e + 0.81]], 6, { open: true })
    lathe(slate, x, y, [[0.18, e + 0.79], [0.4, e + 0.79], [0.16, e + 0.91], [0.14, e + 1.0], [0.02, e + 1.12]], 6)
  }
  /** One of the two Medici lions: striding, a paw on a ball. `m` = side of the raised paw. */
  const lion = (x: number, y: number, z: number, m: number) => {
    const P = (a: number, f: number, h: number): V3 => [x + a * m, y - f, z + h] // a across, f forwards (to the forecourt)
    const Lm = (a: number, f: number, h: number, ra: number, rf: number, rh: number, n = 6) => { const p = P(a, f, h); lump(stone, p[0], p[1], p[2], ra, rf, rh, detail ? n : 4) }
    const J = (pts: V3[], r0: number, r1: number) => { for (let i = 0; i < pts.length - 1; i++) limb(stone, P(...pts[i]), P(...pts[i + 1]), r0 + ((r1 - r0) * i) / (pts.length - 1), r0 + ((r1 - r0) * (i + 1)) / (pts.length - 1), 4, true) }
    box(stone, x - 0.5, x + 0.5, y - 1.35, y + 1.2, z, z + 0.14, 'b')
    Lm(0, 0.0, 0.98, 0.3, 0.85, 0.32); Lm(0, -0.62, 0.95, 0.31, 0.4, 0.34); Lm(0, 0.72, 1.12, 0.36, 0.42, 0.46); Lm(0.1, 1.08, 1.42, 0.24, 0.28, 0.26)
    if (detail) { Lm(0.13, 1.33, 1.34, 0.13, 0.15, 0.13); Lm(0.02, 0.92, 1.5, 0.34, 0.24, 0.32); Lm(0, 0.95, 1.02, 0.28, 0.24, 0.32) }
    J([[-0.2, 0.7, 0.95], [-0.2, 0.75, 0.5], [-0.2, 0.7, 0.14]], 0.17, 0.09); J([[0.2, 0.8, 0.95], [0.22, 1.15, 0.68], [0.22, 1.18, 0.42]], 0.16, 0.09); Lm(0.22, 1.18, 0.32, 0.2, 0.2, 0.2)
    J([[-0.2, -0.7, 0.85], [-0.22, -0.95, 0.5], [-0.22, -0.82, 0.14]], 0.2, 0.08); J([[0.2, -0.6, 0.85], [0.22, -0.45, 0.48], [0.22, -0.6, 0.14]], 0.2, 0.08)
    if (detail) { Lm(-0.2, 0.8, 0.2, 0.1, 0.15, 0.08, 6); Lm(-0.22, -0.72, 0.2, 0.1, 0.15, 0.08, 6); Lm(0.22, -0.5, 0.2, 0.1, 0.15, 0.08, 6); J([[0, -0.98, 1.0], [0.05, -1.15, 0.7], [0.1, -1.08, 0.3]], 0.06, 0.05) }
  }
  both((g) => {
    lion(g * 6.45, -(PY + 1.55), FL, -g)
    box(stone, g * 8.7 - 0.62, g * 8.7 + 0.62, -PY - 0.5, -PY + 0.75, 0, FL + 0.18, 'b'); lampPost(g * 8.7, -PY + 0.12, FL + 0.18, 3.4, 1.25)
    // the curved ramp between two low walls
    const O: XY[] = [[MX, -26.95], [12.5, -27.25], [15.5, -28.0], [18.2, -29.2], [20.4, -30.6]], I: XY[] = [[MX, -23.95], [13.0, -24.25], [16.5, -25.2], [19.5, -26.6], [22.0, -28.3]], z = [FL, 1.74, 1.33, 0.92, G + 0.03]
    const M = (p: XY): XY => [p[0] * g, p[1]]
    for (let i = 0; i < 4; i++) { const a: V3 = [...M(I[i]), z[i]], b: V3 = [...M(I[i + 1]), z[i + 1]], c: V3 = [...M(O[i + 1]), z[i + 1]], d: V3 = [...M(O[i]), z[i]]; poly(stone, [a, b, c], [0, 0, 1]); poly(stone, [a, c, d], [0, 0, 1]) }
    for (const [R, u] of [[O, 1], [I, -1]] as [XY[], number][]) {
      const nr = R.map((p, i): XY => { const a = R[Math.max(0, i - 1)], b = R[Math.min(4, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [((b[1] - a[1]) / l) * u, (-(b[0] - a[0]) / l) * u] }), t = 0.38
      const out = R.map((p, i): XY => [p[0] + nr[i][0] * t, p[1] + nr[i][1] * t]); if (u > 0) out[0] = [MX, out[0][1]]; else out[0] = [MX, out[0][1]]
      const up = z.map((v, i) => (i === 0 ? FL + 0.02 : v + 0.36))
      for (let i = 0; i < 4; i++) { const n: V3 = [(nr[i][0] + nr[i + 1][0]) * g, nr[i][1] + nr[i + 1][1], 0]
        poly(stone, [[...M(out[i]), 0], [...M(out[i + 1]), 0], [...M(out[i + 1]), up[i + 1]], [...M(out[i]), up[i]]] as V3[], n)
        poly(stone, [[...M(R[i]), z[i] - 0.05], [...M(R[i + 1]), z[i + 1] - 0.05], [...M(R[i + 1]), up[i + 1]], [...M(R[i]), up[i]]] as V3[], [-n[0], -n[1], 0])
        const a: V3 = [...M(R[i]), up[i]], b: V3 = [...M(R[i + 1]), up[i + 1]], c: V3 = [...M(out[i + 1]), up[i + 1]], d: V3 = [...M(out[i]), up[i]]; poly(stone, [a, b, c], [0, 0, 1]); poly(stone, [a, c, d], [0, 0, 1]) }
      const e = M([(R[4][0] + out[4][0]) / 2 + 0.3, (R[4][1] + out[4][1]) / 2 - 0.2])
      box(stone, e[0] - 0.6, e[0] + 0.6, e[1] - 0.6, e[1] + 0.6, 0, G + 0.5, 'b'); if (detail) lampPost(e[0], e[1], G + 0.5, 3.7, 1)
    }
  })
  return { render, stone, metal, slate, glass, lamp }
}

if (import.meta.main) {
  /** After dusk the porticoes and loggias glow from inside, the entrance front softly from the lamps. */
  const lit = (p: V3, n: V3) => {
    const [x, y, z] = p
    if (z < FL - 0.05 || z > ME) return 0
    const ax = Math.abs(x), ay = Math.abs(y)
    if (ax < MX && ay > MD - 0.5 && ay < PD && z < MA + 0.6) return n[2] > 0.5 ? 0.3 : 0.75
    if (z < AR + 0.4 && Math.abs(ax - EC) < 4 && ay > D - 0.5 && ay < ED) return n[2] > 0.5 ? 0.25 : 0.6
    if (z < AR + 0.4 && ax < W - 0.02 && ax > W - LD - 0.4 && Math.abs(ay - LY) < LH + 0.02) return 0.5
    return y < -D + 0.6 && z < AT && n[1] < -0.3 ? 0.3 : 0
  }
  for (const detail of [false, true]) {
    const m = buildRosenstein(detail)
    writeModel(`models/stuttgart-schloss-rosenstein${detail ? '.detail' : ''}.glb`, 'stuttgart-schloss-rosenstein', [
      { part: m.render, material: { ...finish('render-cream', 0xf5ecd6), floodlight: lit } },
      { part: m.stone, material: { ...finish('schilfsandstein', 0xc6b28c), floodlight: lit } },
      { part: m.metal, material: finish('roof-metal', 0xa9b4ba) },
      { part: m.slate, material: finish('slate', 0x6c6e76) },
      { part: m.glass, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
      { part: m.lamp, material: finish('lamp', 0xe9e6d8) },
    ])
  }
}
