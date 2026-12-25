/**
 * Palais im Grossen Garten, Dresden (way/20675812, wikidata Q2047292). The early baroque summer palace of 1679-83 in the
 * middle of the Great Garden, by Johann Georg Starcke: an H of two wings and a bar, an outside double stair in both
 * courts, burnt out in 1945 and restored outside step by step. Shown as in 2025, without the scaffolding of 2024.
 *
 * Frame: metres, x along the bar (compass 32.2, north-east), y to the city side (compass 302.2), z up; origin at the
 * centre of the building, z = 0 at the lowest map ground. Exactly symmetric about both axes, as the plan is.
 *
 * Sources
 * - Plan and place: OpenStreetMap contributors, ODbL 1.0 (outline, parts, relation/2779501).
 * - Wall lines, eaves and roof heights: LoD2, DGM1, DOM1 and DOP20, GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/.
 *   The surface model was flown while scaffolding stood, so only clean roof cells were used.
 * - Storey heights, stairs, floor plans: Cornelius Gurlitt, Bau- und Kunstdenkmaeler, Dresden, 1903, figs. 318-325
 *   (Commons "Gurlitt Dresden TecZ 1903 079 / 079a / 080a / 080b"): scaled section and plans.
 * - Photos on Wikimedia Commons: Joerg Blobelt 20190919110DR, 20190919115DR (CC BY-SA 4.0); Stephan Hoppe Nr A7 03067
 *   (CC BY 4.0); Kolossos Dresden-Palais-Grosser-Gart (CC BY-SA 3.0); Dguendel das Palais-1 (CC BY 4.0); Bybbisch94
 *   20250317 -011, -014.1, -018 (CC BY-SA 4.0); Rufus46 Nordwest-, Suedost-, Suedwest-Fassade 2013 (CC BY-SA 3.0);
 *   Patrick Ribeiro Tiefflugbild 1, 1a, 2 (CC BY-SA 3.0); VSchagow Dachverzierung (CC BY-SA 4.0); Rumtreiber123
 *   Dach Relief Sued 2025 (CC0). URLs are in the catalog entry.
 *
 * Measured: plan, eaves 17.1, wing ridge about 21, bar ridge 22.3, storey lines, window grid, number of windows,
 * columns, dormers, ridge urns (7) and stair flights (three each way, 13 steps a flight).
 * Estimated from photos: sizes of dormers, chimneys (top about 28.0), urns, statues, stair landings, all relief depths.
 * Simplified: garlands are two or three tapering tiers of leaves, reliefs a few figures, dentils and frieze rosettes wider spaced than
 * built, balusters fewer. The pattern of light and dark stones is invented, only its density follows the photos.
 * Doubts: no photo of the north-east front was found; it is drawn like the south-west one, as Gurlitt's plan shows.
 * No night photo was found, so the windows glow, as STYLE.md has it for facade windows. The banner on the south-east front is left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, discShape, face, makeKit, poly, rectShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

// Plan (m from the centre): wings, side risalits, bar, front risalits
const WI = 12.55, WO = 22.65, WY = 17.0, SX = 23.25, BY = 7.05, RX = 5.5, RY = 10.2
// Heights: ground at the walls, string course, cove, sill, window head, capitals, main cornice, mezzanine, eaves
const G0 = 0.5, B0 = 6.4, B1 = 6.75, SO = 8.05, HE = 10.9, CA = 12.65, FR = 13.1, C0 = 13.65, C1 = 14.2, M0 = 14.65, M1 = 16.1, E0 = 16.7, E1 = 17.1
/** The roof: height over the distance from the eaves; one profile makes the lower wing ridges and the higher bar ridge. */
const EO = 0.6, ROOF: XY[] = [[0, 17.26], [1.3, 17.8], [2.7, 18.8], [4.4, 20.15], [7.65, 22.4]]
const roofZ = (d: number) => { for (let i = 1; i < ROOF.length; i++) if (d <= ROOF[i][0]) { const [a, z] = ROOF[i - 1], [b, y] = ROOF[i]; return z + ((y - z) * (d - a)) / (b - a) } return ROOF[ROOF.length - 1][1] }

export function build(hi: boolean) {
  /** S pale sandstone, H honey stone, M weathered stone and olive woodwork, D dark sculpture and iron, R roof, W glass */
  const S = new Part(), H = new Part(), M = new Part(), D = new Part(), R = new Part(), W = new Part()
  const kit = softKit(hi, { D: M, R, W }), raw = makeKit(hi), rough = makeKit(false)
  const { fpoly, wall, cap, extrude, lathe, column, balustrade, lump, limb, fbox, strip, run, archBand, statue, rectW, P2, outA } = kit
  let seed = 11
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const up: V3 = [0, 0, 1]

  // ---- small helpers
  const lmp = (p: Part, F: Face, s: number, d: number, z: number, rs: number, rd: number, rz: number, n = 6, m = 3) => lump(p, ...P2(F, s, d), z, rs, rd, rz, Math.atan2(F.t[1], F.t[0]), n, m)
  /** A raised strip with a ridge along a line on a face, its width swelling into beads: garlands, festoons, drapery. */
  function ribbon(p: Part, F: Face, pts: XY[], w: number, d: number, beads = 0, d0 = 0) {
    if (!hi) return
    const len = pts.slice(1).map((q: XY, i: number) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), tot = len.reduce((a: number, b: number) => a + b, 0)
    const at = (u: number): [XY, XY] => { let r = u * tot, i = 0; while (i < len.length - 1 && r > len[i]) { r -= len[i]; i++ } const a = pts[i], b = pts[i + 1], f = r / len[i]; return [[a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], [(b[0] - a[0]) / len[i], (b[1] - a[1]) / len[i]]] }
    const bend = (i: number): XY => { const a = [0, 1].map((k) => (pts[i][k] - pts[i - 1][k]) / len[i - 1] + (pts[i + 1][k] - pts[i][k]) / len[i]), l = Math.hypot(a[0], a[1]); return [-a[1] / l, a[0] / l] } // square to the middle of the bend, so sharp ones do not fold over
    const n = beads ? beads * 2 : pts.length - 1, L: V3[] = [], C: V3[] = [], Q: V3[] = [], nl: V3[] = [], nc: V3[] = [], nr: V3[] = []
    for (let i = 0; i <= n; i++) {
      const [c, t] = beads ? at(i / n) : [pts[i], at(Math.min(0.999, Math.max(0.001, len.slice(0, i).reduce((a: number, b: number) => a + b, 0) / tot)))[1]], k = beads ? (i % 2 ? 1 : 0.55) : i === 0 || i === n ? 0.5 : 1, m = beads || i === 0 || i === n ? ([-t[1], t[0]] as XY) : bend(i), h = (w / 2) * k
      L.push(F.P(c[0] + m[0] * h, c[1] + m[1] * h, d0)); C.push(F.P(c[0], c[1], d0 + d * (beads ? (i % 2 ? 1 : 0.5) : i === 0 || i === n ? 0.2 : 1))); Q.push(F.P(c[0] - m[0] * h, c[1] - m[1] * h, d0))
      const nn = (g: number): V3 => { const a = m[0] * g, b = m[1] * g, e = 0.8, l = Math.hypot(a, b, e); return [(F.t[0] * a + F.o[0] * e) / l, (F.t[1] * a + F.o[1] * e) / l, b / l] }
      nl.push(nn(1)); nr.push(nn(-1)); nc.push(F.N)
    }
    strip(p, C, L, nc, nl); strip(p, Q, C, nr, nc)
  }
  const swag = (p: Part, F: Face, s0: number, s1: number, z: number, sag: number, w = 0.26, d = 0.12, d0 = 0) => ribbon(p, F, Array.from({ length: 4 }, (_: unknown, i: number): XY => { const u = i / 1.5 - 1; return [s0 + ((s1 - s0) * i) / 3, z - sag * (1 - u * u)] }), w, d, 0, d0)
  /** A hanging bundle of leaves and fruit: tiers that flare and close again, tapering to a point below. */
  const drop = (p: Part, F: Face, s: number, z0: number, z1: number, w = 0.3, d = 0.13, d0 = 0, tiers = Math.max(2, Math.round((z1 - z0) / 1.7))) => {
    if (!hi) return
    const h = (z1 - z0) / tiers, rows: XY[] = [[z1, 0.35]] // height, half width as a share of w
    for (let i = 0; i < tiers; i++) { const t = 1 - (0.38 * i) / tiers, z = z1 - i * h; rows.push([z - h * 0.3, 0.62 * t], [z - h, i === tiers - 1 ? 0.06 : 0.36 * t]) }
    const nn = (g: number): V3 => [F.t[0] * g * 0.75 + F.o[0] * 0.66, F.t[1] * g * 0.75 + F.o[1] * 0.66, 0], L = rows.map(([z, q]: XY) => F.P(s + q * w, z, d0)), C = rows.map(([z, q]: XY) => F.P(s, z, d0 + d * Math.min(1, 0.3 + q * 1.2))), Q = rows.map(([z, q]: XY) => F.P(s - q * w, z, d0)), nl = rows.map(() => nn(1)), nr = rows.map(() => nn(-1)), nc = rows.map((): V3 => F.N)
    strip(p, C, L, nc, nl); strip(p, Q, C, nr, nc)
  }
  /** The same part, but what lies wholly behind the plane `d` of a face is left out: the backs of reliefs on a wall. */
  const relief = (p: Part, F: Face, d = 0): Part => ({ tri: (a: V3, b: V3, c: V3, ua?: number[], ub?: number[], uc?: number[], n?: V3[]) => { if ([a, b, c].some((v: V3) => (v[0] - F.a[0]) * F.o[0] + (v[1] - F.a[1]) * F.o[1] > d + 1e-6)) p.tri(a, b, c, ua, ub, uc, n) } }) as unknown as Part
  /** A baluster of a window parapet: two sides meeting in front, nothing towards the glass. */
  const baluster = (F: Face, s: number, d: number) => lathe(relief(S, F, d - 0.03), ...P2(F, s, d), [[0.14, B1 + 0.1], [0.07, SO - 0.12]], 3, { top: false, ph: 0, rot: outA(F) })
  /** Carved in the wall's own stone; a few pieces are still black from the fire and the city air. */
  const carved = (few = 0.06) => (rnd() < few ? M : S)
  /** A bust on its foot in a round niche. */
  const bust = (F: Face, s: number, z: number, k: number, d: number, p: Part) => { if (hi) { fbox(S, F, s - 0.16 * k, s + 0.16 * k, z, z + 0.3 * k, d - 0.1, d + 0.14, 'kbt'); lmp(p, F, s, d, z + 0.52 * k, 0.42 * k, 0.22 * k, 0.32 * k, 6); lmp(p, F, s, d + 0.03, z + 1.02 * k, 0.17 * k, 0.18 * k, 0.24 * k, 5) } }
  const roundel = (F: Face, s: number, z: number, r: number): Open => ({ shape: discShape(s, z, r, hi ? 10 : 8), depth: 0.45, back: S })
  const rosette = (p: Part, F: Face, s: number, z: number, r: number, d = 0.09, n = 5) => { const c = F.P(s, z, d), q = Array.from({ length: n }, (_: unknown, i: number) => F.P(s + r * Math.cos((2 * Math.PI * i) / n), z + r * Math.sin((2 * Math.PI * i) / n), 0)); const o = q.map((_: V3, i: number): V3 => { const a = (2 * Math.PI * i) / n, l = 0.62; return [F.t[0] * Math.cos(a) * l + F.o[0] * 0.78, F.t[1] * Math.cos(a) * l + F.o[1] * 0.78, Math.sin(a) * l] }); q.forEach((a: V3, i: number) => p.tri(c, a, q[(i + 1) % n], undefined, undefined, undefined, [F.N, o[i], o[(i + 1) % n]])) }
  /** A flat bar in the plane of a face, for grilles and fanlights. */
  const thin = (p: Part, F: Face, a: XY, b: XY, w: number, d: number) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * w / 2, y = ((b[0] - a[0]) / l) * w / 2; poly(p, [F.P(a[0] + x, a[1] + y, d), F.P(a[0] - x, a[1] - y, d), F.P(b[0] - x, b[1] - y, d), F.P(b[0] + x, b[1] + y, d)], F.N) }
  /** A three-sided bar without end caps. */
  const rod = (p0: Part, a: V3, b: V3, r0: number, r1: number) => { const v = Math.abs(b[2] - a[2]) > Math.hypot(b[0] - a[0], b[1] - a[1]), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u: V3 = v ? [1, 0, 0] : [-(b[1] - a[1]) / l, (b[0] - a[0]) / l, 0], w: V3 = v ? [0, 1, 0] : up, q = (p: V3, r: number, i: number): V3 => { const t = (2 * Math.PI * i) / 3 + 0.5, c = Math.cos(t) * r, e = Math.sin(t) * r; return [p[0] + u[0] * c + w[0] * e, p[1] + u[1] * c + w[1] * e, p[2] + u[2] * c + w[2] * e] }
    for (let i = 0; i < 3; i++) { const t = (2 * Math.PI * (i + 0.5)) / 3 + 0.5; poly(p0, [q(a, r0, i), q(a, r0, i + 1), q(b, r1, i + 1), q(b, r1, i)], [u[0] * Math.cos(t) + w[0] * Math.sin(t), u[1] * Math.cos(t) + w[1] * Math.sin(t), u[2] * Math.cos(t) + w[2] * Math.sin(t)]) } }
  /** The dentils under the main cornice: front and underside only. */
  const dentils = (F: Face) => { const n = Math.round(F.L / 1.3), l = 0.7; for (let i = 0; i < n; i++) { const a = ((i + 0.28) * F.L) / n, b = ((i + 0.72) * F.L) / n, z0 = C0 - 0.05, z1 = C0 + 0.14, lo: V3 = [F.o[0] * l, F.o[1] * l, -l], P = [F.P(a, z0, 0.1), F.P(b, z0, 0.1), F.P(b, z0, 0.3), F.P(a, z0, 0.3), F.P(b, z1, 0.3), F.P(a, z1, 0.3)]; S.tri(P[0], P[1], P[2], undefined, undefined, undefined, [lo, lo, lo]); S.tri(P[0], P[2], P[3], undefined, undefined, undefined, [lo, lo, lo]); S.tri(P[3], P[2], P[4], undefined, undefined, undefined, [lo, lo, F.N]); S.tri(P[3], P[4], P[5], undefined, undefined, undefined, [lo, F.N, F.N]); for (const [s, g, u, v] of [[a, -1, 3, 5], [b, 1, 2, 4]]) poly(S, [F.P(s, z0, 0.1), P[u], P[v]], [F.t[0] * g, F.t[1] * g, 0]) } }
  /** Olive window bars before the glass: frame, mullions and transoms. */
  const bars = (F: Face, c: number, w: number, z0: number, z1: number, dep: number, trs: number[], muls: number[] = [0]) => {
    if (!hi) return
    for (const m of muls) fpoly(M, F, rectShape(c + m, 0.13, z0, z1), 0.09 - dep)
    if (w > 1.5) for (const g of [-1, 1]) fpoly(M, F, rectShape(c + g * (w / 2 - 0.05), 0.1, z0, Math.min(z1, trs.length ? Math.max(...trs) : z1)), 0.07 - dep)
    trs.forEach((z: number, i: number) => fpoly(M, F, rectShape(c, w, z - (i ? 0.035 : 0.07), z + (i ? 0.035 : 0.07)), 0.12 - dep))
  }
  const slot = (s: number, w: number, z0: number, z1: number, back: Part = W, depth = 0.35): Open => ({ shape: rectShape(s, w, z0, z1), depth, back })
  const bow = (s: number, w: number, z0: number, spr: number, back: Part = W, depth = 0.45, n = hi ? 8 : 6): Open => ({ shape: archShape(s, w, z0, spr, n), depth, back })
  const segm = (s: number, w: number, z0: number, spr: number, rise: number, back: Part = W, depth = 0.45): Open => { const n = hi ? 8 : 4, p: XY[] = [[s - w / 2, z0], [s + w / 2, z0]]; for (let i = 0; i <= n; i++) { const u = 1 - (2 * i) / n; p.push([s + (u * w) / 2, spr + rise * (1 - u * u)]) } return { shape: p, depth, back } }

  /** The ground floor's ashlar: courses with sunk joints, single stones replaced pale or left dark. `gaps` = [s0, s1, z0, z1] of openings. */
  const HD = hi ? 0 : 0.06
  function ashlar(F: Face, s0: number, s1: number, z0: number, z1: number, gaps: number[][] = [], d = 0.1, base = 0, mitre = false, trim: XY = [0, 0]) {
    const n = Math.max(1, Math.round((z1 - z0) / (hi ? 0.8 : 0.9))), c = (z1 - z0) / n, j = 0.1, ph = rnd() * 9
    const tone = (s: number, z: number) => { const v = Math.sin(s * 0.9 + ph) + Math.sin(z * 1.4 - s * 0.35 + ph * 2) * 0.8 + (rnd() - 0.5) * 3.6; return v > 2.05 ? S : v < -1.5 ? M : H }
    if (!hi) { // a few single stones
      for (let k = 0; k < n; k++) { const l = 0.9 + rnd() * 0.8, s = s0 + 0.1 + rnd() * Math.max(0, s1 - s0 - l - 0.2); if (rnd() < 0.55 || s1 - s0 < 1.6) continue; if (gaps.some((g: number[]) => s < g[1] && s + l > g[0] && z0 + k * c < g[3] && z0 + (k + 1) * c > g[2])) continue; fpoly(rnd() < 0.5 ? S : M, F, rectShape(s + l / 2, l, z0 + k * c + 0.05, z0 + (k + 0.8) * c), base + 0.13) }
      return
    }
    for (let k = 0; k < n; k++) {
      const h0 = z0 + k * c, h1 = h0 + c, a = h0 + j / 2, b = h1 - j / 2
      let iv: XY[] = [[s0, s1]]
      for (const g of gaps) if (g[2] < h1 - 0.02 && g[3] > h0 + 0.02) iv = iv.flatMap(([p, q]: XY): XY[] => ([[p, Math.min(q, g[0])], [Math.max(p, g[1]), q]] as XY[]).filter((v: XY) => v[1] - v[0] > 0.12))
      for (const [p0, q0] of iv) {
        const me = mitre && p0 === s0, mf = mitre && q0 === s1, e = base + d; let p = me ? p0 - d : p0, q = mf ? q0 + d : q0; const cut = [p]; let x = p + (k % 2 ? 0.5 : 0.95) * (0.7 + 0.5 * rnd()); while (x < q - 0.45) { cut.push(x); x += 0.9 + rnd() * 1.0 } cut.push(q); p = cut[0] += trim[0]; q = cut[cut.length - 1] -= trim[1]
        for (let i = 0; i < cut.length - 1; i++) { const t = tone(cut[i], h0); let m = i; while (m < cut.length - 2 && t === H && tone(cut[m + 1], h0) === H) m++; fpoly(t, F, [[cut[i], a], [cut[m + 1], a], [cut[m + 1], b], [cut[i], b]], e); i = m }
        const N = (u: number): V3 => [F.o[0] * 0.7, F.o[1] * 0.7, u * 0.7]
        strip(H, [F.P(p, b, e), F.P(q, b, e)], [F.P(p, h1 + j / 2, base), F.P(q, h1 + j / 2, base)], [N(1), N(1)], [N(1), N(1)]); if (k === 0 || base) strip(H, [F.P(p, a - 0.04, base), F.P(q, a - 0.04, base)], [F.P(p, a, e), F.P(q, a, e)], [N(-1), N(-1)], [N(-1), N(-1)])
        for (const [v, g] of [...(me ? [] : [[p, -1]]), ...(mf ? [] : [[q, 1]])]) poly(H, [F.P(v, a, base), F.P(v, a, e), F.P(v, b, e), F.P(v, b, base)], [F.t[0] * g, F.t[1] * g, 0])
      }
    }
  }
  /** Wedge stones round a head, from radius r0 to r1 over the angles a0..a1 (degrees). */
  const wedges = (F: Face, s: number, z: number, r0: number, r1: number, n: number, d: number, a0 = 0, a1 = 180) => {
    if (!hi) return
    for (let i = 0; i < n; i++) { // face and the two radial sides
      const g = 0.012, A = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180 + g, B = ((a0 + ((a1 - a0) * (i + 1)) / n) * Math.PI) / 180 - g, R1 = r1 * (i % 2 ? 0.93 : 1), v = rnd(), p = v < 0.18 ? M : v > 0.85 ? S : H, q = (r: number, a: number, e: number) => F.P(s + r * Math.cos(a), z + r * Math.sin(a), e)
      poly(p, [q(r0, A, d), q(R1, A, d), q(R1, B, d), q(r0, B, d)], F.N); poly(p, [q(R1, A, d), q(R1, A, 0), q(R1, B, 0), q(R1, B, d)], [F.t[0] * Math.cos((A + B) / 2), F.t[1] * Math.cos((A + B) / 2), Math.sin((A + B) / 2)])
      poly(p, [q(r0, A, 0), q(r0, B, 0), q(r0, B, d), q(r0, A, d)], [-F.t[0] * Math.cos((A + B) / 2), -F.t[1] * Math.cos((A + B) / 2), -Math.sin((A + B) / 2)])
      for (const [a, k] of [[A, -1], [B, 1]]) poly(p, [q(r0, a, d), q(R1, a, d), q(R1, a, 0), q(r0, a, 0)], [-F.t[0] * Math.sin(a) * k, -F.t[1] * Math.sin(a) * k, Math.cos(a) * k])
    }
  }
  /** The ground floor wall behind everything. */
  const base = (F: Face, s0: number, s1: number, opens: Open[] = [], z0 = 0) => rectW(H, F, s0 - (hi ? 0 : HD), s1 + (hi ? 0 : HD), z0, hi ? B0 + 0.2 : B1 - 0.02, opens, HD)
  /** Stones of another tone let into a pilaster or a wall. */
  /** The front and sides of a pilaster, some with a stone of another tone let in flush. `odds` = the share that may have one. */
  const shaft = (F: Face, s: number, w: number, z0: number, z1: number, p0: number, p1: number, d: number, odds = 1) => {
    const col = (p: Part, a: number, b: number) => { const q = (i: number, z: number, k: number) => F.P(s + (i ? w : -w) / 2, z, k ? d : 0), nn = (i: number, k: number): V3 => { const t = i ? 0.6 : -0.6, o = k ? 1 : 0.4, l = Math.hypot(t, o); return [(F.t[0] * t + F.o[0] * o) / l, (F.t[1] * t + F.o[1] * o) / l, 0] }
      for (const [i, k, u, v] of p === S && a === z0 && b === z1 ? [[0, 1, 1, 1], [0, 0, 0, 1], [1, 1, 1, 0]] : [[0, 1, 1, 1]]) { p.tri(q(i, a, k), q(u, a, v), q(u, b, v), undefined, undefined, undefined, [nn(i, k), nn(u, v), nn(u, v)]); p.tri(q(i, a, k), q(u, b, v), q(i, b, k), undefined, undefined, undefined, [nn(i, k), nn(u, v), nn(i, k)]) } }
    const v = odds < 1 && rnd() >= odds ? 1 : rnd()
    if (v >= 0.36) { col(S, z0, z1); return }
    const h = 0.55 + rnd() * 0.75, z = p0 + 0.1 + rnd() * (p1 - p0 - h - 0.2)
    fbox(S, F, s - w / 2, s + w / 2, z0, z1, 0, d, 'fktb'); col(S, z0, z); col(v < 0.07 ? M : H, z, z + h); col(S, z + h, z1)
  }
  const pil = (F: Face, s: number, w = 0.55, d = 0.16) => {
    if (!hi) return
    shaft(F, s, w, SO, CA - 0.4, SO, CA - 0.4, d); fbox(S, F, s - w / 2 - 0.1, s + w / 2 + 0.1, CA - 0.4, CA, 0, d + 0.12, 'k')
  }
  /** The upper walls' sill zone, frieze and mezzanine strips shared by all fronts. */
  const frieze = (F: Face, s0: number, s1: number, d = 0) => { if (hi) { const n = Math.round((s1 - s0) / 1.5); for (let i = 0; i < n; i++) rosette(S, F, s0 + ((i + 0.5) * (s1 - s0)) / n, (FR + C0) / 2 - 0.02, 0.19, 0.16 + d, 5) } }
  const mpil = (F: Face, s: number, w = 0.5) => { if (hi) { shaft(F, s, w, C1 - 0.05, E0 + 0.05, C1, E0, 0.12, 0.7) } }
  const pane = (F: Face, s: number, w: number) => { if (hi) { ribbon(S, F, [[s - w / 2 + 0.08, M1 + 0.36], [s, M1 + 0.24], [s + w / 2 - 0.08, M1 + 0.36]], 0.24, 0.1, 0, 0.09); bars(F, s, w, M0, M1, 0.35, [15.6]) } }

  /** One wing front, the motif all twelve share: an arched window between two straight ones, coupled pilasters at the ends. */
  function wing(F: Face, kind: 'end' | 'side' | 'court') {
    const L = F.L, c = L / 2, w2 = 2.32, ww = 1.36
    // --- ground floor
    if (kind === 'end') {
      base(F, 0, L, [slot(c, 1.25, G0, 3.05, M, 0.5)])
      ashlar(F, 0, L, G0 + 0.45, B0, [[c - 1.12, c + 1.12, 0, 5.05], [c - 0.45, c + 0.45, 4, B0]], 0.1, 0, true)
      if (hi) {
        fbox(S, F, c - 1.0, c - 0.62, G0, 3.05, 0, 0.16, 'kbt'); fbox(S, F, c + 0.62, c + 1.0, G0, 3.05, 0, 0.16, 'kbt'); fbox(S, F, c - 1.0, c + 1.0, 3.05, 3.75, 0, 0.18, 'k')
        for (const q of [0.31, -0.31]) for (const z of [0.75, 1.6, 2.4]) fbox(M, F, c + q - 0.2, c + q + 0.2, z - 0.28, z + 0.28, -0.5, -0.42, 'kbl')
        fpoly(D, F, rectShape(c, 0.04, G0, 3.05), -0.43)
        wedges(F, c, 3.6, 1.28, 2.75, 5, 0.17, 12, 168)
      }
      extrude(S, F, [[c - 1.25, 3.72], [c + 1.25, 3.72], [c + 1.25, 3.9], [c, 4.5], [c - 1.25, 3.9]], 0, hi ? 0.36 : 0.25, { back: false })
      if (hi) { const q = 5.6; extrude(S, F, [[c - 0.24, 4.95], [c + 0.24, 4.95], [c + 0.4, B0 - 0.02], [c - 0.4, B0 - 0.02]], 0, 0.34, { back: false }); drop(M, F, c, 5.05, 6.2, 0.4, 0.12, 0.34); void q }
    } else if (kind === 'side') {
      const gw = 1.45
      base(F, 0, L, [slot(c - w2, gw, 1.35, 4.05, W, 0.4), slot(c + w2, gw, 1.35, 4.05, W, 0.4), bow(c, 1.15, G0 + 0.15, 3.9, S, 0.45, hi ? 8 : 4)])
      ashlar(F, 0, L, G0 + 0.45, B0, [[c - w2 - 0.85, c - w2 + 0.85, 0, 5.1], [c + w2 - 0.85, c + w2 + 0.85, 0, 5.1], [c - 0.85, c + 0.85, 0, 5.3], [c - 0.45, c + 0.45, 4, B0]], 0.1, 0, true)
      for (const g of [-1, 1]) {
        const s = c + g * w2
        if (hi) {
          for (const i of [-1.5, -0.5, 0.5, 1.5]) for (const e of [-1, 1]) { const a = s + i * 0.42, b = a + e * 0.9; const q0 = Math.max(s - gw / 2, Math.min(s + gw / 2, a)), q1 = Math.max(s - gw / 2, Math.min(s + gw / 2, b)); if (Math.abs(q1 - q0) < 0.15) continue; const f = (u: number) => 1.4 + ((u - a) / (b - a)) * 2.6; thin(D, F, [q0, f(q0)], [q1, f(q1)], 0.075, e > 0 ? 0.04 : 0.07) } // the basket grille
          fbox(D, F, s - gw / 2, s + gw / 2, 3.98, 4.08, -0.06, 0.04, 'k'); fbox(D, F, s - gw / 2, s + gw / 2, 1.33, 1.42, -0.06, 0.04, 'k')
          for (let i = 0; i < 3; i++) { const p = P2(F, s + (i - 1) * 0.42, 0.02); lathe(S, ...p, [[0.13, 0.62], [0.06, 1.2]], 4, { top: false }) }
          fbox(S, F, s - 0.85, s + 0.85, 1.2, 1.35, 0, 0.16, 'k'); fbox(H, F, s - 0.85, s + 0.85, 0.3, 0.62, 0, 0.16, 'kb')
          const n = 7, C = F.P(s, 4.12, 0.12), Q = Array.from({ length: n + 1 }, (_: unknown, i: number): V3 => F.P(s + 0.74 * Math.cos((Math.PI * i) / n), 4.12 + 0.74 * Math.sin((Math.PI * i) / n), i % 2 ? 0.05 : 0.2)); for (let i = 0; i < n; i++) poly(S, [C, Q[i], Q[i + 1]], F.N) // the shell
          wedges(F, s, 4.1, 0.78, 1.18, 5, 0.16)
        } else fpoly(S, F, archShape(s, 1.5, 4.15, 4.3, 4), 0.12)
      }
      if (hi) { fbox(H, F, c - 0.42, c + 0.42, G0, 1.35, -0.4, 0.22, 'b'); statue(S, ...P2(F, c, -0.08), 1.35, 2.15, outA(F)); wedges(F, c, 3.9, 0.6, 1.75, 5, 0.22, 25, 155); fbox(M, F, c - 0.24, c + 0.24, 4.7, 5.9, 0, 0.3, 'k') }
      else { const p = P2(F, c, 0.2); lathe(S, ...p, [[0.42, G0], [0.4, 1.35], [0.27, 1.36], [0.31, 2.8], [0.12, 3.1], [0.16, 3.3], [0, 3.5]], 6) }
    } else {
      base(F, 0, L); if (hi) { ashlar(F, 0, L, B0 - (5 * (B0 - G0 - 0.45)) / 7, B0, [[c - 0.45, c + 0.45, 4.5, B0]], 0.1, 0, true) /* courses level with the wing's end */; extrude(M, F, [[c - 0.24, 4.9], [c + 0.24, 4.9], [c + 0.4, B0 - 0.02], [c - 0.4, B0 - 0.02]], 0, 0.3, { back: false }) }
    }
    if (kind !== 'court') { const l = Math.abs(F.a[0]) + Math.abs(F.a[1]) > WO + WY - 0.1, r = Math.abs(F.b[0]) + Math.abs(F.b[1]) > WO + WY - 0.1; fbox(H, F, hi ? (l ? -0.2 : 0) : -HD, hi ? (r ? L + 0.2 : L) : L + HD, 0, G0 + 0.45, 0, 0.2, !hi ? 'kblr' : l ? 'kbl' : 'kbr') } // round the corner of the wing
    if (kind === 'end' && hi) fbox(M, F, c - 0.62, c + 0.62, 0, G0 + 0.02, 0, 0.36, 'kb') // the door sill
    // --- main floor
    const sill = hi ? B1 + 0.35 : SO
    rectW(S, F, 0, L, hi ? B0 + 0.2 : B0, hi ? C0 : E1, [slot(c - w2, ww, SO, HE), slot(c + w2, ww, SO, HE), bow(c, 1.66, sill, HE - 0.05), ...(hi ? [] : [slot(c - w2, 1.3, M0, M1), slot(c + w2, 1.3, M0, M1)])])
    for (const g of [-1, 1]) { for (const o of [3.55, 4.68]) pil(F, c + g * o); }
    if (hi) {
      // the pedestal zone, open before the arched window
      for (const g of [-1, 1]) { const a = g < 0 ? 0 : c + 0.83, b = g < 0 ? c - 0.83 : L; const m = (e: number): XY => (g < 0 ? [a - e, b] : [a, b + e]); fbox(S, F, ...m(0.1), B1, SO - 0.1, 0, 0.1, 'kblrt'); fbox(S, F, ...m(0.26), SO - 0.12, SO, 0, 0.26, g < 0 ? 'kl' : 'kr'); fbox(S, F, c + g * 1.08 - 0.25, c + g * 1.08 + 0.25, B1, SO, 0, 0.24, 'ktb'); for (const o of [3.55, 4.68]) fbox(S, F, c + g * o - 0.36, c + g * o + 0.36, B1, SO, 0, 0.24, 'ktb'); if (kind !== 'court') swag(S, F, c + g * w2 - 0.5, c + g * w2 + 0.5, 7.75, 0.28, 0.24, 0.12, 0.1) }
      for (let i = 0; i < 4; i++) baluster(F, c + (i - 1.5) * 0.38, -0.02)
      fbox(S, F, c - 0.83, c + 0.83, SO - 0.14, SO, -0.2, 0.16, 'klr'); fbox(S, F, c - 0.83, c + 0.83, B1 - 0.1, B1 + 0.12, -0.45, 0.1, 'kblrf')
      bars(F, c - w2, ww, SO, HE, 0.35, [9.95, 9.0]); bars(F, c + w2, ww, SO, HE, 0.35, [9.95, 9.0]); bars(F, c, 1.66, SO, 11.55, 0.45, [10.6, 9.75, 8.9], [-0.27, 0.27])
      // garlands: down the arched window from its mask, in the pilaster pairs, festoons over the straight windows
      const K = S
      archBand(S, F, c, 1.66, HE - 0.05, 0.16, 0.1, { n: 8 })
      for (const g of [-1, 1]) {
        drop(K, F, c + g * 1.07, SO + 0.05, 11.3, 0.4, 0.17); if (kind !== 'court') swag(K, F, c + g * 0.2, c + g * 1.05, 12.3, 0.3, 0.3, 0.15)
        ribbon(carved(0.08), F, [[c + g * w2 - 0.56, 11.45], [c + g * w2 - 0.5, 12.18], [c + g * w2, 11.93], [c + g * w2 + 0.5, 12.18], [c + g * w2 + 0.56, 11.45]], 0.24, 0.13); drop(S, F, c + g * w2, 11.35, 12.05, 0.3, 0.15, 0, 1)
        if (kind !== 'court' || g > 0) { drop(carved(), F, c + g * 4.115, 8.5, 10.8, 0.36, 0.14); drop(carved(), F, c + g * 4.115, 11.3, 12.5, 0.32, 0.13) }
      }
      lmp(relief(D, F), F, c, 0.22, 12.3, 0.24, 0.26, 0.4); lmp(relief(D, F), F, c, 0.12, 12.55, 0.4, 0.2, 0.2, 5)
      fbox(S, F, -0.1, L + 0.1, CA, FR, 0, 0.1, 'klr'); if (kind !== 'court') frieze(F, 0.1, L - 0.1)
      dentils(F)
      // --- mezzanine
      rectW(S, F, 0, L, C0, E1, [slot(c - w2, 1.3, M0, M1), slot(c + w2, 1.3, M0, M1), roundel(F, c, 15.45, 0.86)])
      for (const g of [-1, 1]) { if (kind === 'court') bars(F, c + g * w2, 1.3, M0, M1, 0.35, [15.6]); else pane(F, c + g * w2, 1.3); for (const o of kind === 'court' ? [4.68] : [3.55, 4.68]) mpil(F, c + g * o); if (kind !== 'court' || g > 0) drop(carved(0.08), F, c + g * 4.115, 14.4, 16.2, 0.36, 0.14); if (kind !== 'court') ribbon(S, F, [[c, 16.55], [c + g * 0.55, 16.38], [c + g * 1.05, 16.5], [c + g * 1.1, 15.6], [c + g * 0.98, 14.5]], 0.34, 0.16) }
      bust(F, c, 14.62, 1.12, -0.08, rnd() < 0.55 ? D : M)
    } else { fpoly(H, F, discShape(c, 15.45, 0.95, 8), 0.07); fpoly(M, F, discShape(c, 15.4, 0.6, 6), 0.14) }
  }

  /** The middle of a garden side: three open arches, three segment-headed windows, the pediment. */
  function side(F: Face) {
    const L = F.L, c = L / 2, P = 3.72, aw = 2.6, cs = [c - P, c, c + P]
    base(F, 0, L, cs.map((s: number) => bow(s, aw, G0, 3.65, W, 0.7)))
    ashlar(F, 0, L, G0 + 0.45, B0, [...cs.map((s: number) => [s - aw / 2 - 0.05, s + aw / 2 + 0.05, 0, 3.65]), ...cs.map((s: number) => [s - 1.62, s + 1.62, 3.65, 5.4]), [c - 7.03, c - 6.47, 0, B0 - 0.7], [c + 6.47, c + 7.03, 0, B0 - 0.7]])
    if (hi) for (const s of cs) {
      wedges(F, s, 3.65, 1.32, 1.8, 9, 0.17); extrude(M, F, [[s - 0.2, 4.85], [s + 0.2, 4.85], [s + 0.36, B0 - 0.02], [s - 0.36, B0 - 0.02]], 0, 0.36, { back: false })
      fpoly(M, F, rectShape(s, aw, 3.2, 3.42), -0.55); for (const q of [-1.22, -0.42, 0.42, 1.22]) fpoly(M, F, rectShape(s + q, 0.16, G0, 3.25), -0.6); fpoly(M, F, rectShape(s, aw, G0, G0 + 0.55), -0.57); for (const z of [1.55, 2.4]) fpoly(M, F, rectShape(s, aw, z - 0.035, z + 0.035), -0.63)
    }
    if (hi) for (const s of [c - 6.75, c - 5.75, c - P / 2, c + P / 2, c + 5.75, c + 6.75]) { const w = Math.abs(s - c) < 3 ? 0.62 : 0.55; if (w > 0.6 || Math.abs(s - c) < 6) fbox(H, F, s - w / 2, s + w / 2, G0 + 0.45, B0 - 0.7, 0, 0.22, 'ktb'); else fbox(H, F, s - w / 2, s + w / 2, G0 + 0.45, B0 - 0.7, 0, 0.13, 'ktb'); if (Math.abs(s - c) > 6) ashlar(F, s - w / 2, s + w / 2, G0 + 0.45, B0 - 0.7, [], 0.1, 0.12); fbox(H, F, s - w / 2 - 0.05, s + w / 2 + 0.05, B0 - 0.7, B0 - 0.45, 0, 0.32, 'k') }
    for (const [a, b] of [[0, cs[0] - aw / 2], [cs[0] + aw / 2, cs[1] - aw / 2], [cs[1] + aw / 2, cs[2] - aw / 2], [cs[2] + aw / 2, L]]) fbox(H, F, a, b, 0, G0 + 0.45, 0, 0.24, 'kb')
    const win = (s: number) => segm(s, 2.6, hi ? B1 + 0.35 : SO, HE - 0.05, 0.85)
    rectW(S, F, 0, L, hi ? B0 + 0.2 : B0, hi ? C0 : E1, [...cs.map(win), ...(hi ? [] : [slot(cs[0], 1.4, M0, M1), slot(cs[2], 1.4, M0, M1)])])
    for (const s of [c - 6.75, c - 5.6, c - P / 2, c + P / 2, c + 5.6, c + 6.75]) pil(F, s, 0.55)
    if (hi) {
      const e = [0, ...cs.flatMap((s: number) => [s - 1.3, s + 1.3]), L]
      for (let i = 0; i < 8; i += 2) { fbox(S, F, e[i], e[i + 1], B1, SO - 0.1, 0, 0.1, 'kblrt'); fbox(S, F, e[i], e[i + 1], SO - 0.12, SO, 0, 0.26, 'k') }
      for (const s of cs) {
        for (let i = 0; i < 5; i++) baluster(F, s + (i - 2) * 0.47, -0.02)
        fbox(S, F, s - 1.3, s + 1.3, SO - 0.14, SO, -0.2, 0.16, 'klr'); fbox(S, F, s - 1.3, s + 1.3, B1 - 0.1, B1 + 0.12, -0.45, 0.1, 'kblr')
        bars(F, s, 2.6, SO, 11.5, 0.45, [10.75, 9.85, 8.95], [-0.45, 0.45])
        const o = win(s).shape.slice(2); ribbon(S, F, o.filter((_: XY, i: number) => i % 2 === 0).map(([a, z]: XY): XY => [s + (a - s) * 1.12, z + 0.14]), 0.3, 0.12)
        for (const g of [-1, 1]) { swag(S, F, s + g * 0.25, s + g * 1.35, 12.45, 0.18, 0.3, 0.14); fbox(S, F, s + g * 1.42 - 0.12, s + g * 1.42 + 0.12, SO, HE - 0.1, 0, 0.09, 'kb') }
        fbox(S, F, s - 0.2, s + 0.2, 11.75, CA, 0, 0.26, 'k')
      }
      for (const g of [-1, 1]) { drop(S, F, c + g * 6.17, 8.5, 10.8, 0.32, 0.14); drop(S, F, c + g * 6.17, 11.3, 12.5, 0.3, 0.13) }
      fbox(S, F, 0, L, CA, FR, 0, 0.1, 'kt'); frieze(F, 0.1, L - 0.1); dentils(F)
      rectW(S, F, 0, L, C0, E1, [slot(cs[0], 1.4, M0, M1), slot(cs[2], 1.4, M0, M1), roundel(F, c, 15.45, 0.86)])
      for (const g of [-1, 1]) { pane(F, c + g * P, 1.4); for (const o of [1.75, 5.65, 6.75]) mpil(F, c + g * o); drop(carved(0.08), F, c + g * 6.2, 14.4, 16.2, 0.34, 0.14); drop(S, F, c + g * 1.15, 14.5, 16.35, 0.3, 0.14); swag(S, F, c + g * 0.15, c + g * 1.1, 16.6, 0.12, 0.24, 0.14) }
      bust(F, c, 14.62, 1.12, -0.08, D)
    } else { fpoly(H, F, discShape(c, 15.45, 0.95, 8), 0.07); fpoly(M, F, discShape(c, 15.4, 0.6, 6), 0.14) }
    // pediment and the gabled roof behind it
    const hw = 6.35, z0 = E1 + 0.12, za = 20.0, back = -5.0
    fpoly(hi ? M : H, F, [[c - hw, E1], [c + hw, E1], [c + hw, z0], [c, za - 0.1], [c - hw, z0]], 0.02)
    for (const g of [-1, 1]) {
      const q: XY[] = [[c + g * (hw + 0.1), z0], [c + g * (hw + 0.1), z0 + 0.36], [c, za + 0.36], [c, za - 0.02]]
      extrude(S, F, hi ? q : [[c + g * (hw + 0.1), z0 - 0.1], q[1], q[2], q[3]], back, 0.55, { back: false })
      poly(R, [F.P(c + g * (hw + 0.12), z0 + 0.4, 0.57), F.P(c, za + 0.42, 0.57), F.P(c, za + 0.42, back), F.P(c + g * (hw + 0.12), z0 + 0.4, back)], [F.t[0] * g * 0.4, F.t[1] * g * 0.4, 1])
      poly(R, [F.P(c + g * (hw + 0.12), z0 + 0.36, 0.57), F.P(c, za + 0.36, 0.57), F.P(c, za + 0.42, 0.57), F.P(c + g * (hw + 0.12), z0 + 0.4, 0.57)], F.N)
      vase(...P2(F, c + g * 6.6, -0.1), 17.3, 2.0)
    }
    if (hi) { // the oval monogram under its crown among reclining figures
      lmp(relief(M, F, 0.02), F, c, 0.14, 18.45, 0.62, 0.26, 0.72, 6, 4); ribbon(D, F, [[c - 0.62, 19.05], [c - 0.3, 19.28], [c, 19.36], [c + 0.3, 19.28], [c + 0.62, 19.05]], 0.34, 0.3, 0, 0.02)
      for (const g of [-1, 1]) for (const [s, z, k] of [[1.3, 18.25, 1.0], [2.35, 18.0, 0.85], [3.35, 17.78, 0.68], [4.4, 17.55, 0.42]]) { const p = relief(k > 0.8 ? D : M, F, 0.02); lmp(p, F, c + g * s, 0.12, z - 0.15 * k, 0.36 * k, 0.26, 0.58 * k, 5); lmp(p, F, c + g * (s - 0.12), 0.18, z + 0.55 * k, 0.17, 0.2, 0.2, 5); limb(p, F.P(c + g * (s + 0.1), z - 0.35 * k, 0.16), F.P(c + g * (s + 0.95 * k), z - 0.55 * k, 0.14), 0.18 * k, 0.1, 3) }
    } else fpoly(D, F, [[c - 4.2, z0 + 0.12], [c + 4.2, z0 + 0.12], [c + 1.6, 18.5], [c, 19.45], [c - 1.6, 18.5]], 0.09)
    fbox(S, F, c - 0.42, c + 0.42, za + 0.1, za + 0.75, -0.75, 0.2, 'b'); figure(S, F, c, -0.32, za + 0.75, 2.5)
  }

  // ---- figures and urns
  function figure(p: Part, F: Face, s: number, d: number, z: number, h: number, pose: 'stand' | 'raise' = 'stand') {
    if (hi) { // over the pediments: robe, chest, arms and a head on a neck
      const q = P2(F, s, d), a = outA(F), at = (u: number, v: number, w: number): V3 => F.P(s + u * h, z + w * h, d + v * h)
      lathe(p, ...q, [[0.15 * h, z], [0.12 * h, z + 0.3 * h], [0.13 * h, z + 0.52 * h], [0.1 * h, z + 0.62 * h], [0.135 * h, z + 0.76 * h], [0.045 * h, z + 0.84 * h], [0.04 * h, z + 0.89 * h]], 6, { sx: 0.8, sy: 1.1, rot: a }); lump(p, q[0], q[1], z + 0.93 * h, 0.06 * h, 0.055 * h, 0.075 * h, a, 6)
      limb(p, at(0.14, 0, 0.77), at(0.2, 0.03, 0.58), 0.038 * h, 0.03 * h, 4); limb(p, at(0.2, 0.03, 0.59), at(0.09, 0.12, 0.5), 0.03 * h, 0.025 * h, 4); limb(p, at(-0.14, 0, 0.77), at(-0.19, 0.04, 0.6), 0.038 * h, 0.03 * h, 4); limb(p, at(-0.19, 0.04, 0.61), at(-0.12, 0.13, 0.7), 0.03 * h, 0.022 * h, 4)
      limb(p, at(-0.1, 0.06, 0.74), at(0.1, 0.09, 0.38), 0.045 * h, 0.03 * h, 4); void pose; return
    }
    const [x, y] = P2(F, s, d); lathe(p, x, y, [[0.15 * h, z], [0.13 * h, z + 0.4 * h], [0.17 * h, z + 0.72 * h], [0.05 * h, z + 0.83 * h], [0.08 * h, z + 0.92 * h], [0, z + h]], 6, { rot: outA(F), sx: 0.8, sy: 1.05 })
  }
  function vase(x: number, y: number, z: number, h: number, p: Part = M) {
    const q: XY[] = hi ? [[0.2, 0], [0.11, 0.12], [0.3, 0.4], [0.27, 0.52], [0.14, 0.62], [0.23, 0.78], [0.2, 0.92], [0, 1]] : [[0.2, 0], [0.11, 0.12], [0.3, 0.42], [0.13, 0.62], [0.23, 0.8], [0, 1]]
    lathe(p, x, y, q.map(([r, t]: XY): XY => [r * h, z + t * h]), 6)
  }
  /** The bronze-dark leaf vase on a balustrade pier. */
  function leafUrn(x: number, y: number, z: number, k = 1) {
    const q: XY[] = [[0.2, 0], [0.09, 0.18], [0.26, 0.54], [0.1, 0.86], [0.13, 0.98], [0, 1.62]]
    lathe(D, x, y, (hi ? q : [q[0], q[2], q[3], q[5]]).map(([r, t]: XY): XY => [r * k, z + t * k]), 5)
    const n = 4
    for (let i = 0; i < n; i++) { // leaves curling out, both sides drawn
      const a = (2 * Math.PI * (i + 0.5)) / n, c = Math.cos(a), s = Math.sin(a), at = (r: number, w: number, u: number): V3 => [x + (c * r - s * w) * k, y + (s * r + c * w) * k, z + u * k]
      const l = [at(0.08, 0.1, 0.92), at(0.3, 0.17, 1.28), at(0.56, 0, 1.2)], r = [at(0.08, -0.1, 0.92), at(0.3, -0.17, 1.28), l[2]]
      for (const g of [1, -1]) { poly(D, [l[0], r[0], r[1], l[1]], [c * g, s * g, -0.3 * g]); poly(D, [l[1], r[1], l[2]], [c * -0.3 * g, s * -0.3 * g, -g]) }
    }
  }
  function pinecone(x: number, y: number, z: number, h: number, p: Part = D) {
    const q: XY[] = [[0.3, 0], [0.12, 0.12], [0.1, 0.24], [0.22, 0.36], [0.27, 0.6], [0.3, 0.63], [0.25, 0.72], [0.2, 0.86], [0.08, 0.97], [0, 1]]
    lathe(p, x, y, (hi ? q : [q[0], q[2], q[4], q[5], q[7], q[9]]).map(([r, t]: XY): XY => [r * h * 0.8, z + t * h]), hi ? 7 : 6)
  }

  // ================= the four corners: everything below is drawn once and turned by 180 degrees =================
  /** The front risalit with its doors, columns, niches and segmental pediment, on a face 11 m wide. */
  function risalit(F: Face) {
    const c = F.L / 2, L = F.L
    base(F, 0, L, [bow(c, 2.6, G0, 3.65, W, 0.6)])
    ashlar(F, 0, L, G0 + 0.45, B0, [[c - 3.4, c + 3.4, 0, B0]])
    ashlar(F, 0.08, 0.78, G0 + 0.45, B0 - 0.6, [], 0.1, 0.12); ashlar(F, L - 0.78, L - 0.08, G0 + 0.45, B0 - 0.6, [], 0.1, 0.12)
    if (hi) for (const s of [0.43, L - 0.43]) fbox(H, F, s - 0.42, s + 0.42, B0 - 0.6, B0 - 0.35, 0, 0.32, 'k')
    // the door
    if (hi) {
      fbox(M, F, c - 1.3, c + 1.3, G0, 3.4, -0.6, -0.42, 'kb'); fbox(M, F, c - 1.3, c + 1.3, 3.4, 3.62, -0.6, -0.3, 'k'); fpoly(D, F, rectShape(c, 0.05, G0, 3.4), -0.38)
      for (const q of [-0.65, 0.65]) for (const [a, b] of [[0.55, 1.35], [1.5, 2.3], [2.45, 3.2]]) fbox(M, F, c + q - 0.44, c + q + 0.44, a, b, -0.42, -0.34, 'k')
      for (let i = 1; i < 6; i++) { const a = (Math.PI * i) / 6; thin(D, F, [c + 0.35 * Math.cos(a), 3.65 + 0.35 * Math.sin(a)], [c + 1.28 * Math.cos(a), 3.65 + 1.28 * Math.sin(a)], 0.08, -0.5) }
      ribbon(D, F, Array.from({ length: 7 }, (_: unknown, i: number): XY => [c + 0.75 * Math.cos((Math.PI * i) / 6), 3.65 + 0.75 * Math.sin((Math.PI * i) / 6)]), 0.12, 0.05, 0, -0.52)
      archBand(H, F, c, 2.6, 3.65, 0.2, 0.12, { n: 8 }); for (const g of [-1, 1]) { fbox(H, F, c + g * 1.4 - 0.1, c + g * 1.4 + 0.1, G0, 3.65, 0, 0.12, 'kb'); swag(H, F, c + g * 0.4, c + g * 1.4, 6.1, 0.35, 0.36, 0.16) }
      lmp(relief(S, F), F, c, 0.3, 5.65, 0.4, 0.32, 0.52, 8); lmp(relief(S, F), F, c, 0.15, 5.95, 0.62, 0.25, 0.26, 7); lmp(S, F, c, 0.5, 5.6, 0.12, 0.2, 0.14, 5); for (const g of [-1, 1]) lmp(relief(S, F), F, c + g * 0.42, 0.25, 6.0, 0.16, 0.2, 0.26, 5)
    } else { fpoly(M, F, rectShape(c, 2.6, G0, 3.55), 0.2); lathe(S, ...P2(F, c, 0.25), [[0, 5.1], [0.5, 5.6], [0.6, 6.0], [0, 6.4]], 6) }
    // the coupled columns in two storeys and what they carry
    for (const g of [-1, 1]) {
      const m = c + g * 2.36, a = m - 1.0, b = m + 1.0, D1 = 1.42
      for (const o of [-0.47, 0.47]) {
        const p = P2(F, m + o, 0.95)
        if (hi) { fbox(H, F, m + o - 0.4, m + o + 0.4, 0, G0 + 0.22, 0.55, 1.35, 'b'); column(rnd() < 0.75 ? H : M, ...p, 0.3, G0 + 0.22, 5.35, { n: 6, capH: 0.35, cap: H }) } else lathe(H, ...p, [[0.36, 0], [0.32, 5.4]], 6, { top: false })
        if (hi) { column(S, ...p, 0.29, SO + 0.05, CA, { n: 6, capH: 0.42, cap: S, closed: true }); for (const e of [-1, 1]) lmp(S, F, m + o + e * 0.3, 1.1, CA - 0.2, 0.12, 0.22, 0.14, 5) } else lathe(S, ...p, [[0.33, SO], [0.29, CA + 0.1]], 6, { top: false })
      }
      if (hi) { fbox(H, F, a, b, 0, 5.35, 0, 0.2, 'kbt') ; drop(H, F, m, 1.2, 4.6, 0.3, 0.12, 0.2) }
      fbox(H, F, a, b, 5.35, B0 + 0.05, 0, D1 - 0.05, 'kt'); fbox(S, F, a - 0.08, b + 0.08, B1 - 0.05, SO, 0, D1, 'kb')
      if (hi) { fbox(S, F, a, b, SO, CA, 0, 0.14, 'kbt'); for (const o of [-0.47, 0.47]) fbox(S, F, m + o - 0.24, m + o + 0.24, SO, CA, 0, 0.26, 'kbt'); drop(S, F, m, 8.5, 10.9, 0.3, 0.12, 0.14); drop(S, F, m, 11.4, 12.4, 0.26, 0.12, 0.14); fbox(S, F, a - 0.12, b + 0.12, SO - 0.14, SO, 0, D1 + 0.06, 'k') }
      fbox(S, F, a, b, CA, C0, 0, D1 - 0.08, 'kt')
      if (hi) for (const o of [-0.7, 0, 0.7]) { const q = { ...F, P: (s: number, z: number, d = 0): V3 => F.P(s, z, d + D1 - 0.08) } as Face; rosette(S, q, m + o, (FR + C0) / 2, 0.18) }
      // their own stretch of both cornices, returned into the wall
      const U = (e: number): XY[] => [P2(F, a, -0.1), P2(F, a, e), P2(F, b, e), P2(F, b, -0.1)]
      run(H, U(D1 - 0.05), [[0, B0 - 0.02], [0.3, B0 + 0.24], [0.3, B1 - 0.03], [0, B1 + (hi ? 0.2 : 0)]], { ends: false }); cap(M, rng(F, a - 0.02, b + 0.02, -0.1, D1 - 0.03), B1 - 0.02)
      run(S, U(D1 - 0.08), [[0, C0 - 0.05], [0.18, C0 + 0.12], [0.55, C0 + 0.3], [0.55, C1], [-0.4, C1 + 0.02]], { ends: false }); cap(S, rng(F, a - 0.02, b + 0.02, -0.1, D1), C1 + 0.02)
      // two scroll consoles on small plinths: a round volute below, drawn up into a slim neck, blackened leaves down the front
      for (const o of [-0.47, 0.47]) {
        const s = m + o, V = turn(F, s + 0.22), b0 = C1 + 0.16, vc: XY = [0.62, b0 + 0.44], vr = 0.44
        fbox(S, F, s - 0.29, s + 0.29, C1, b0, 0, 1.08, 'kb')
        if (!hi) { extrude(M, V, [[0, b0], [0.95, b0], [0.95, b0 + 0.6], [0.42, b0 + 1.1], [0.34, E0 - 0.15], [0, E0 - 0.15]], 0, 0.44); continue }
        const vol = [-80, -45, -10, 25, 60].map((a: number): XY => [vc[0] + vr * Math.cos((a * Math.PI) / 180), vc[1] + vr * Math.sin((a * Math.PI) / 180)]), neck: XY[] = [[0.62, b0 + 0.98], [0.44, b0 + 1.25], [0.36, b0 + 1.7], [0.44, E0 - 0.3], [0.5, E0 - 0.12]]
        extrude(M, V, [[0, b0], ...vol, ...neck, [0, E0 - 0.12]], 0, 0.44)
        // the spine of leaves, a jagged row down the middle of the front
        const path = [[1.04, b0 + 0.2], [1.07, b0 + 0.5], [0.9, b0 + 0.85], [0.6, b0 + 1.08], [0.45, b0 + 1.35], [0.4, b0 + 1.7], [0.46, E0 - 0.3]] as XY[]
        for (let i = 0; i < path.length - 1; i++) { const [d0, z0] = path[i], [d1, z1] = path[i + 1], a = F.P(s, z0 - 0.02, d0 + 0.09); poly(D, [a, F.P(s + 0.17, z1, d1 - 0.02), F.P(s, z1, d1 + 0.05)], [F.o[0] + F.t[0] * 0.3, F.o[1] + F.t[1] * 0.3, 0.3]); poly(D, [a, F.P(s, z1, d1 + 0.05), F.P(s - 0.17, z1, d1 - 0.02)], [F.o[0] - F.t[0] * 0.3, F.o[1] - F.t[1] * 0.3, 0.3]) }
        for (const e of [0, 0.44]) rosette(D, e ? V : { ...V, N: [-V.N[0], -V.N[1], 0], o: [-V.o[0], -V.o[1]], P: (q: number, z: number, d = 0): V3 => V.P(q, z, -d) } as Face, ...vc, 0.24, e ? 0.5 : 0.06, 6)
      }
    }
    // main floor between and beside the columns
    const nx = 4.2
    rectW(S, F, 0, L, hi ? B0 + 0.2 : B0, hi ? C0 : E1, [bow(c, 2.65, hi ? B1 + 0.35 : SO, 10.65, W, 0.5), bow(c - nx, 1.05, SO + 0.05, 10.25, S, 0.42, hi ? 8 : 4), bow(c + nx, 1.05, SO + 0.05, 10.25, S, 0.42, hi ? 8 : 4), ...(hi ? [] : [slot(c - nx, 1.1, M0, 15.95), slot(c + nx, 1.1, M0, 15.95)])])
    for (const g of [-1, 1]) {
      pil(F, c + g * 5.1, 0.6); pil(F, c + g * 3.45, 0.35, 0.1)
      if (hi) {
        statue(S, ...P2(F, c + g * nx, -0.1), SO + 0.05, 2.05, outA(F)); archBand(S, F, c + g * nx, 1.05, 10.25, 0.1, 0.07); fbox(S, F, c + g * nx - 0.55, c + g * nx + 0.55, 11.45, 12.5, 0, 0.09, 'k'); swag(S, F, c + g * nx - 0.48, c + g * nx + 0.48, 12.35, 0.45, 0.34, 0.12, 0.09); for (const e of [-0.38, 0.38]) drop(S, F, c + g * nx + e, 11.6, 12.35, 0.2, 0.1, 0.09, 1)
        swag(S, F, c + g * nx - 0.45, c + g * nx + 0.45, 7.75, 0.25, 0.24, 0.12, 0.1); swag(S, F, c + g * nx - 0.5, c + g * nx + 0.5, 11.3, 0.12, 0.34, 0.1)
        const a = g < 0 ? 0 : c + 1.33, b = g < 0 ? c - 1.33 : L; fbox(S, F, a, b, B1, SO - 0.1, 0, 0.1, 'kblrt'); fbox(S, F, a, b, SO - 0.12, SO, 0, 0.2, 'k'); fbox(S, F, c + g * 5.1 - 0.4, c + g * 5.1 + 0.4, B1, SO, 0, 0.24, 'kb')
        swag(S, F, c + g * 0.3, c + g * 1.35, 12.6, 0.32, 0.3, 0.16); drop(S, F, c + g * 1.18, 11.7, 12.6, 0.24, 0.14, 0, 1)
      } else lathe(S, ...P2(F, c + g * nx, 0.12), [[0.24, SO + 0.1], [0.28, SO + 1.35], [0.12, SO + 1.65], [0.14, SO + 1.85], [0, SO + 2.05]], 5, { sy: 0.6, rot: outA(F) + Math.PI / 2 })
    }
    if (hi) {
      archBand(S, F, c, 2.65, 10.65, 0.2, 0.12, { n: 8 }); bars(F, c, 2.65, SO, 11.9, 0.5, [10.65, 9.75, 8.9], [-0.45, 0.45])
      for (let i = 0; i < 6; i++) baluster(F, c + (i - 2.5) * 0.4, 0.05); fbox(S, F, c - 1.36, c + 1.36, SO - 0.14, SO, -0.15, 0.24); fbox(S, F, c - 1.36, c + 1.36, B1 - 0.1, B1 + 0.12, -0.5, 0.24, 'kb')
      lmp(relief(D, F), F, c, 0.25, 12.35, 0.3, 0.28, 0.42); lmp(relief(D, F), F, c, 0.12, 12.6, 0.42, 0.2, 0.2, 5)
      fbox(S, F, 0, L, CA, FR, 0, 0.1, 'k'); frieze(F, 0.1, c - 3.45); frieze(F, c - 1.3, c + 1.3); frieze(F, c + 3.45, L - 0.1); dentils(F)
      rectW(S, F, 0, L, C0, E1, [slot(c - nx, 1.1, M0, 15.95), slot(c + nx, 1.1, M0, 15.95), roundel(F, c, 15.45, 0.86)])
      for (const g of [-1, 1]) { pane(F, c + g * nx, 1.1); mpil(F, c + g * 5.1, 0.6); drop(S, F, c + g * 1.18, 14.5, 16.3, 0.32, 0.15); swag(S, F, c + g * 0.12, c + g * 1.1, 16.58, 0.1, 0.24, 0.15) }
      bust(F, c, 14.62, 1.12, -0.08, M)
    } else { fpoly(H, F, discShape(c, 15.45, 0.95, 8), 0.07); fpoly(M, F, discShape(c, 15.4, 0.6, 6), 0.14) }
    // the segmental pediment: arc through the ends and the crown, a barrel roof behind
    const a = 4.45, z0 = E1 + 0.12, rise = 2.0, Rr = (a * a + rise * rise) / (2 * rise), n = hi ? 14 : 8, th = Math.asin(a / Rr), arc = (r: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = th - (2 * th * i) / n; return [c + (Rr + r) * Math.sin(t), z0 + rise - Rr + (Rr + r) * Math.cos(t)] })
    const inn = arc(0), out = arc(0.36), depth = -7.2
    fpoly(hi ? M : H, F, [[c - a, E1], [c + a, E1], ...inn], 0.02)
    extrude(S, F, [...out, [c - a - 0.26, z0], ...[...inn].reverse(), [c + a + 0.26, z0]], 0, 0.55, { back: false })
    { const o = arc(0.4), nn = o.map((_: XY, i: number): V3 => { const t = th - (2 * th * i) / n; return [F.t[0] * Math.sin(t), F.t[1] * Math.sin(t), Math.cos(t)] }), P = (d: number) => o.map(([s, z]: XY) => F.P(s, z, d)); strip(R, P(0.56), P(depth), nn, nn); const f = o.map((): V3 => F.N); strip(R, arc(0.36).map(([s, z]: XY) => F.P(s, z, 0.56)), P(0.56), f, f); for (const e of [0, n]) poly(R, [F.P(o[e][0], o[e][1], 0.56), F.P(o[e][0], o[e][1], depth), F.P(o[e][0], 17.3, depth), F.P(o[e][0], 17.3, 0.56)], [F.t[0] * (e ? -1 : 1), F.t[1] * (e ? -1 : 1), 0]) }
    if (hi) { // arms and trophies, half of them black with age
      lmp(relief(S, F, 0.02), F, c, 0.14, 18.25, 0.62, 0.3, 0.78, 7, 4); ribbon(D, F, [[c - 0.8, 18.9], [c - 0.4, 19.08], [c, 19.14], [c + 0.4, 19.08], [c + 0.8, 18.9]], 0.36, 0.34, 0, 0.02)
      for (const g of [-1, 1]) for (const [s, z, k, d] of [[1.15, 18.25, 1.0, 1], [1.95, 18.05, 0.95, 0], [2.7, 17.9, 0.72, 1], [3.45, 17.62, 0.45, 0]]) { const p = relief(d === (g > 0 ? 1 : 0) || k > 0.95 ? D : M, F, 0.02); lmp(p, F, c + g * s, 0.14, z - 0.2 * k, 0.34 * k, 0.3, 0.6 * k, 5); lmp(p, F, c + g * (s + 0.08), 0.24, z + 0.5 * k, 0.17, 0.2, 0.2, 5); limb(p, F.P(c + g * (s - 0.05), z + 0.2 * k, 0.24), F.P(c + g * (s - 0.6 * k), z + 0.45 * k, 0.2), 0.1, 0.07, 3); limb(p, F.P(c + g * s, z - 0.4 * k, 0.2), F.P(c + g * (s + 0.75 * k), z - 0.55 * k, 0.16), 0.16 * k, 0.1, 3) }
    } else fpoly(D, F, [[c - 3.3, z0 + 0.12], [c + 3.3, z0 + 0.12], [c + 2, 18.55], [c, 19.0], [c - 2, 18.55]], 0.09)
    const zt = z0 + rise + 0.36; fbox(M, F, c - 0.5, c + 0.5, zt - 0.15, zt + 0.32, -0.6, 0.35, 'b'); figure(M, F, c, -0.12, zt + 0.32, 2.55)
    for (const g of [-1, 1]) vase(...P2(F, c + g * 5.1, 0.02), 17.3, 1.95)
    cap(R, rng(F, -0.1, L + 0.1, -4.0, 0.1), 17.3)
  }
  function rng(F: Face, s0: number, s1: number, d0: number, d1: number): XY[] { return [P2(F, s0, d0), P2(F, s1, d0), P2(F, s1, d1), P2(F, s0, d1)] }
  /** The face standing at right angles on F at s: its s runs out of the wall, its outside looks along F. */
  function turn(F: Face, s: number): Face { const a = P2(F, s, 0), b = P2(F, s, 1); return face(a, b) }

  /** The stair on one side of a risalit: three flights and two landings; m mirrors it, sg turns it to the other front. */
  function stair(sg: number, m: number) {
    const V = (x: number, y: number, z: number): V3 => [sg * m * x, sg * y, z], N = (x: number, y: number, z = 0): V3 => [sg * m * x, sg * y, z]
    const Y0 = -17.05, Y1 = -14.25, Y2 = -9.9, XA = 4.0, XB = 9.65, n = hi ? 13 : 6, Z = [G0, 2.35, 4.4, B0]
    const flat = (p: Part, pts: Array<[number, number, number]>, o: V3) => poly(p, pts.map((q: [number, number, number]) => V(...q)), o)
    /** a stepped side in the plane given by `at`, from z = 0 up */
    const sideW = (at: (u: number, z: number) => V3, u0: number, u1: number, za: number, zb: number, o: V3) => {
      const f = (u1 - u0) / n, r = (zb - za) / n, pts: XY[] = [[u0, 0], [u1, 0]]
      for (let i = n - 1; i >= 0; i--) pts.push([u0 + f * (i + 1), za + r * (i + 1)], [u0 + f * i, za + r * (i + 1)])
      const T = pts // triangles as a fan of columns that share their corners
      const bot = (u: number): V3 => at(u, 0)
      for (let i = 0; i < n; i++) { const a = u0 + f * i, b = a + f, z = za + r * (i + 1); poly(hi ? H : M, [bot(a), bot(b), at(b, z), at(a, z), ...(i ? [at(a, z - r)] : [])], o) }
      void T
      if (hi) { const lo = 0.42, hiB = 0.14, e = 0.07, q = (u: number, z: number): V3 => { const v = at(u, z); return [v[0] + o[0] * e, v[1] + o[1] * e, v[2]] }, k = (zb - za) / (u1 - u0), zz = (u: number) => za + (u - u0) * k; const A = [q(u0, Math.max(0, zz(u0) - lo)), q(u1, zz(u1) - lo), q(u1, zz(u1) - hiB), q(u0, zz(u0) - hiB + 0.12)]; poly(M, A, o); { const g = at(u0, 0), h = at(u1, 0); poly(M, [at(u0, Math.max(0, zz(u0) - lo)), A[0], A[3], at(u0, zz(u0) - hiB + 0.12)], [g[0] - h[0], g[1] - h[1], 0]) } poly(M, [at(u0, zz(u0) - hiB + 0.12), at(u1, zz(u1) - hiB), A[2], A[3]], up) }
    }
    const steps = (at: (u: number, v: number, z: number) => [number, number, number], u0: number, u1: number, v0: number, v1: number, za: number, zb: number, back: V3) => {
      const f = (u1 - u0) / n, r = (zb - za) / n
      for (let i = 0; i < n; i++) { const a = u0 + f * i, b = a + f, z = za + r * (i + 1); flat(hi ? M : H, [at(a, v0, z), at(b, v0, z), at(b, v1, z), at(a, v1, z)], up); flat(hi && i % 2 ? H : M, [at(a, v0, z - r), at(a, v1, z - r), at(a, v1, z), at(a, v0, z)], back) }
    }
    // lower flight along the front, rising outward
    steps((u: number, v: number, z: number) => [u, v, z], XA, XB, Y0, Y1, Z[0], Z[1], N(-1, 0)); sideW((u: number, z: number) => V(u, Y0, z), XA, XB, Z[0], Z[1], N(0, -1)); sideW((u: number, z: number) => V(u, Y1, z), XA, XB, Z[0], Z[1], N(0, 1))
    flat(hi ? H : M, [[XA, Y0, 0], [XA, Y1, 0], [XA, Y1, Z[0]], [XA, Y0, Z[0]]], N(-1, 0))
    // first landing, its front in ashlar
    flat(hi ? M : H, [[XB, Y0, Z[1]], [WI, Y0, Z[1]], [WI, Y1, Z[1]], [XB, Y1, Z[1]]], up)
    const LF = sg * m > 0 ? (sg > 0 ? face([XB, Y0], [WI, Y0]) : face([-XB, -Y0], [-WI, -Y0])) : sg > 0 ? face([-WI, Y0], [-XB, Y0]) : face([WI, -Y0], [XB, -Y0])
    if (hi) fpoly(H, LF, [[0, 0], [LF.L, 0], [LF.L, Z[1]], [0, Z[1]]])
    else flat(M, [[XB, Y0, 0], [WI - 0.07, Y0, 0], [WI - 0.07, Y0, Z[1]], [XB, Y0, Z[1]]], N(0, -1))
    if (hi) { ashlar(LF, 0.02, LF.L - 0.02, 0.3, Z[1] - 0.22, [], 0.05, 0, false, Math.abs(LF.a[0]) > Math.abs(LF.b[0]) ? [0.12, 0] : [0, 0.12]); fbox(M, LF, 0, LF.L, Z[1] - 0.2, Z[1], 0, 0.12, 'k') }
    // middle flight along the wing
    steps((u: number, v: number, z: number) => [v, u, z], Y1, Y2, XB, WI, Z[1], Z[2], N(0, -1)); sideW((u: number, z: number) => V(XB, u, z), Y1, Y2, Z[1], Z[2], N(-1, 0))
    flat(hi ? M : H, [[XB, Y2, Z[2]], [WI, Y2, Z[2]], [WI, -BY, Z[2]], [XB, -BY, Z[2]]], up)
    // upper flight along the bar, rising inward to the door in the risalit's flank
    steps((u: number, v: number, z: number) => [u, v, z], XB, RX, Y2, -BY, Z[2], Z[3], N(1, 0))
    { const f = (XB - RX) / n, r = (Z[3] - Z[2]) / n, A = V(XB, Y2, 0), B = V(RX, Y2, 0), F0 = N(0, -1), Fq = (() => { const g = face([A[0], A[1]], [B[0], B[1]]); return g.N[1] * F0[1] > 0 ? { F: g, q: (x: number) => XB - x } : { F: face([B[0], B[1]], [A[0], A[1]]), q: (x: number) => x - RX } })()
      const pts: XY[] = [[XB, 0], [RX, 0]]; for (let i = n - 1; i >= 0; i--) pts.push([XB - f * (i + 1), Z[2] + r * (i + 1)], [XB - f * i, Z[2] + r * (i + 1)])
      const ni = 7.55, wh = (l: XY[]) => l.map(([x, z]: XY): XY => [Fq.q(x), z]), ov = (x: number): Open => ({ shape: discShape(Fq.q(x), 2.45, 0.32, hi ? 10 : 6).map(([s, z]: XY): XY => [s, 2.45 + (z - 2.45) * 1.35]), depth: 0.3, back: W })
      wall(H, Fq.F, wh([...pts, [XB, Z[2]]]), [bow(Fq.q(ni), 1.15, G0, 2.95, S, 0.35, hi ? 8 : 4), ov(6.25), ov(8.95)])
      if (hi) { ashlar(Fq.F, 0.02, Fq.F.L - 0.02, G0 + 0.2, 4.2, [[Fq.q(ni) - 1.02, Fq.q(ni) + 1.02, 0, 4.2], ...[6.25, 8.95].map((x: number) => [Fq.q(x) - 0.42, Fq.q(x) + 0.42, 1.9, 3.0])], 0.05); wedges(Fq.F, Fq.q(ni), 2.95, 0.6, 1.15, 7, 0.1)
        const k = (Z[3] - Z[2]) / (XB - RX), band: XY[] = [[XB, Z[2] - 0.42], [RX, Z[3] - 0.42], [RX, Z[3] - 0.12], [XB, Z[2] - 0.12]]; void k; extrude(M, Fq.F, wh(band), 0, 0.09, { back: false }) }
      else fpoly(M, Fq.F, wh([[XB, Z[2] - 0.75], [RX, Z[3] - 0.75], [RX, Z[3] - 0.3], [XB, Z[2] - 0.3]]), 0.07) }
    // the pedestal at the foot
    { const b = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, p: Part) => { flat(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], N(0, -1)); flat(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], N(0, 1)); flat(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], N(-1, 0)); flat(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], N(1, 0)); flat(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], up) ; if (z0 > 0.5) flat(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1]) }
      b(3.75, 4.6, Y0 - 0.25, Y0 + 0.6, 0, 1.2, H); if (hi) b(3.68, 4.67, Y0 - 0.32, Y0 + 0.67, 1.2, 1.36, M) }
    // iron railings
    if (hi) {
      const rail = (a: V3, b: V3, k: number) => { for (const h of [0.5, 0.98]) rod(D, V(a[0], a[1], a[2] + h), V(b[0], b[1], b[2] + h), 0.05, 0.05); for (let i = 0; i <= k; i++) { const u = i / k, p = [0, 1, 2].map((j: number) => a[j] + (b[j] - a[j]) * u) as V3; rod(D, V(p[0], p[1], p[2] - 0.12), V(p[0], p[1], p[2] + 1.0 + (i % 2 ? 0 : 0.14)), 0.045, 0.012) } }
      const e = 0.12
      rail([4.75, Y0 + e, 0.65], [XB, Y0 + e, Z[1] + 0.05], 3); rail([XB, Y0 + e, Z[1]], [WI - 0.12, Y0 + e, Z[1]], 2); rail([4.3, Y1 - e, 0.55], [XB + e, Y1 - e, Z[1] + 0.05], 4); rail([XB + e, Y1 - e, Z[1] + 0.05], [XB + e, Y2 + e, Z[2] + 0.05], 3); rail([XB + e, Y2 + e, Z[2] + 0.05], [RX + 0.12, Y2 + e, Z[3] + 0.05], 3)
    }
  }

  for (const sg of [1, -1]) {
    const Q = (x: number, y: number): XY => [sg * x, sg * y], f = (a: XY, b: XY) => face(Q(...a), Q(...b))
    wing(f([-WO, -WY], [-WI, -WY]), 'end'); wing(f([WI, -WY], [WO, -WY]), 'end')
    wing(f([WO, -WY], [WO, -BY]), 'side'); wing(f([WO, BY], [WO, WY]), 'side')
    wing(f([WI, -BY], [WI, -WY]), 'court'); wing(f([-WI, -WY], [-WI, -BY]), 'court')
    const E = f([SX, -BY], [SX, BY]); side(E)
    for (const [a, b] of [[[WO, -BY], [SX, -BY]], [[SX, BY], [WO, BY]]] as XY[][]) { const T = f(a, b); base(T, 0, T.L); rectW(S, T, 0, T.L, hi ? B0 + 0.2 : B0, E1) }
    // bar beside the risalit
    for (const g of [-1, 1]) {
      const F = g > 0 ? f([RX, -BY], [WI, -BY]) : f([-WI, -BY], [-RX, -BY]), q = (x: number) => (g > 0 ? x - RX : WI - x)
      base(F, 0, F.L, [slot(q(11.1), 1.45, 4.95, 5.95, W, 0.3)], 2)
      if (hi) { for (let i = 0; i < 5; i++) { const s = q(11.1) - 0.6 + i * 0.3; thin(D, F, [s, 4.95], [s, 5.95], 0.06, -0.05) } }
      rectW(S, F, 0, F.L, hi ? B0 + 0.2 : B0, E1, [7.45, 10.75].flatMap((x: number) => [slot(q(x), 1.36, hi ? B1 + 0.35 : SO, HE), slot(q(x), 1.36, M0 - 0.1, M1 - 0.1)]))
      for (const x of [7.45, 10.75]) {
        const s = q(x)
        if (hi) { // lintel, sloping cornices and a sunk field with a mask
          fbox(S, F, s - 1.22, s + 1.22, 11.3, 11.46, 0, 0.42, 'k')
          for (const g of [-1, 1]) extrude(S, F, [[s + g * 1.22, 11.46], [s + g * 1.22, 11.6], [s, 12.28], [s, 12.1], [s + g * 0.92, 11.46]], 0, 0.42, { back: false }); for (const g of [-1, 1]) extrude(M, F, [[s + g * 1.3, 11.58], [s + g * 1.3, 11.67], [s, 12.39], [s, 12.28]], 0, 0.5, { back: false })
          fpoly(H, F, [[s - 0.95, 11.46], [s + 0.95, 11.46], [s, 12.12]], 0.08); lmp(relief(M, F), F, s, 0.18, 11.6, 0.26, 0.16, 0.24, 6)
        } else { fbox(S, F, s - 0.95, s + 0.95, HE, 11.3, 0, 0.3, 'kt'); extrude(M, F, [[s - 1.25, 11.3], [s + 1.25, 11.3], [s + 1.25, 11.45], [s, 12.35], [s - 1.25, 11.45]], 0, 0.4, { back: false }); fpoly(S, F, [[s - 1.0, 11.42], [s + 1.0, 11.42], [s, 12.14]], 0.46) }
        if (!hi) continue
        for (const e of [-1, 1]) fbox(S, F, s + e * 0.8 - 0.13, s + e * 0.8 + 0.13, B1, 11.35, 0, 0.1, 'kbt'); fbox(S, F, s - 0.93, s + 0.93, HE, 11.35, 0, 0.12, 'kt')
        for (let i = 0; i < 4; i++) baluster(F, s + (i - 1.5) * 0.34, -0.05); fbox(S, F, s - 0.68, s + 0.68, SO - 0.14, SO, -0.2, 0.12, 'k'); fbox(S, F, s - 0.68, s + 0.68, B1 - 0.1, B1 + 0.12, -0.35, 0.08, 'kblr')
        bars(F, s, 1.36, SO, HE, 0.35, [9.95, 9.0]); bars(F, s, 1.36, M0 - 0.1, M1 - 0.1, 0.35, [15.5])
        for (const e of [-1, 1]) fbox(S, F, s + e * 0.78 - 0.1, s + e * 0.78 + 0.1, M0 - 0.2, M1 + 0.05, 0, 0.08, 'kt'); fbox(S, F, s - 0.98, s + 0.98, M1 + 0.02, M1 + 0.22, 0, 0.14, 'k')
      }
      if (hi) { fbox(S, F, 0, F.L, CA, FR, 0, 0.08, 'klr'); frieze(F, 0.1, F.L - 0.1); dentils(F)
        for (let i = 0; i < 5; i++) { const s = 0.4 + rnd() * (F.L - 2), z = 8.4 + rnd() * 6.8; if ([7.45, 10.75].some((x: number) => Math.abs(q(x) - s - 0.45) < 1.75)) continue; fpoly(H, F, rectShape(s + 0.45, 0.9, z, z + 0.5), 0.065) } }
      // the risalit's flank with its door at the head of the stair
      const K = g > 0 ? f([RX, -RY], [RX, -BY]) : f([-RX, -BY], [-RX, -RY]), c = K.L / 2
      base(K, 0, K.L); rectW(S, K, 0, K.L, hi ? B0 + 0.2 : B0, E1, [bow(c, 1.5, hi ? B0 + 0.2 : B0 + 0.4, 10.9, M, 0.5)])
      if (hi) { fpoly(W, K, archShape(c, 1.3, 10.35, 10.9, 8), -0.42); for (const e of [-0.36, 0.36]) for (const [a, b] of [[6.8, 8.3], [8.5, 10.1]]) fbox(M, K, c + e - 0.26, c + e + 0.26, a, b, -0.5, -0.42, 'kb'); archBand(S, K, c, 1.5, 10.9, 0.18, 0.1, { n: 8 }); for (const e of [-1, 1]) { fbox(S, K, c + e * 0.84 - 0.09, c + e * 0.84 + 0.09, B1, 10.9, 0, 0.1, 'kb'); pil(K, c + e * 1.27, 0.45, 0.13); mpil(K, c + e * 1.25, 0.45) } ; lmp(M, K, c, 0.2, 12.05, 0.24, 0.24, 0.34); frieze(K, 0.1, K.L - 0.1) }
    }
    risalit(f([-RX, -RY], [RX, -RY]))
    stair(sg, 1); stair(sg, -1)

    // ---- roof furniture
    for (const g of [-1, 1]) {
      const wx = (WI + WO) / 2
      pinecone(...Q(g * wx, -12), 20.6, 2.65)
      // the crowned dormer on the wing's end
      const F = f([g * wx - 1.6, -WY], [g * wx + 1.6, -WY]), c = 1.6, hw = 0.88, z0 = 17.2, z1 = 19.35
      rectW(S, F, c - hw, c + hw, z0, z1, [{ shape: archShape(c, 0.98, 17.7, 18.62, hi ? 6 : 4).map(([s, z]: XY): XY => [s, z > 18.62 ? 18.62 + (z - 18.62) * 0.5 : z]), depth: 0.25, back: W }])
      for (const e of [-1, 1]) poly(S, [F.P(c + e * hw, z0, 0), F.P(c + e * hw, z1 + 0.1, 0), F.P(c + e * hw, z1 + 0.1, -5), F.P(c + e * hw, z0, -5)], [F.t[0] * e, F.t[1] * e, 0])
      extrude(S, F, [[c - 1.15, z1 - 0.1], [c + 1.15, z1 - 0.1], [c + 1.15, z1 + 0.14], [c + 0.75, z1 + 0.34], [c, z1 + 0.5], [c - 0.75, z1 + 0.34], [c - 1.15, z1 + 0.14]], -0.4, 0.34)
      const ho = hi ? 1.1 : hw
      for (const e of [-1, 1]) poly(R, [F.P(c + e * ho, z1 + 0.1, -0.35), F.P(c, z1 + 0.5, -0.35), F.P(c, z1 + 0.5, -5.2), F.P(c + e * ho, z1 + 0.1, -5.2)], [F.t[0] * e * 0.4, F.t[1] * e * 0.4, 1])
      if (hi) {
        for (const e of [-1, 1]) { const V: XY[] = [[c + e * hw, 17.2], [c + e * 1.42, 17.2], [c + e * 1.46, 17.55], [c + e * 1.2, 17.85], [c + e * 1.12, 18.5], [c + e * 1.2, 19.0], [c + e * hw, 19.2]]; extrude(S, F, V, -0.35, 0.02); rosette(M, { ...F, P: (s: number, z: number, d = 0): V3 => F.P(s, z, d + 0.02) } as Face, c + e * 1.2, 17.52, 0.24, 0.12, 7); drop(M, F, c + e * 0.7, 17.5, 19.0, 0.22, 0.12, 0, 4); swag(M, F, c + e * 0.25, c + e * 1.05, z1 + 0.2, 0.06, 0.24, 0.16, 0.34); poly(R, [F.P(c + e * 1.1, z1 - 0.02, -0.38), F.P(c + e * 1.1, z1 + 0.1, -0.38), F.P(c + e * 1.1, z1 + 0.1, -5), F.P(c + e * 1.1, z1 - 0.02, -5)], [F.t[0] * e, F.t[1] * e, 0]); poly(R, [F.P(c + e * 1.1, z1 - 0.02, -0.38), F.P(c + e * hw, z1 - 0.02, -0.38), F.P(c + e * hw, z1 - 0.02, -5), F.P(c + e * 1.1, z1 - 0.02, -5)], [0, 0, -1]) }
        bars(F, c, 0.98, 17.7, 18.8, 0.25, [18.35]); lmp(M, F, c, 0.3, z1 + 0.15, 0.26, 0.24, 0.5)
      }
      lathe(M, ...P2(F, c, 0.05), [[0.26, z1 + 0.4], [0.2, z1 + 0.6], [0.4, z1 + 0.86], [0.42, z1 + 1.06], [0.22, z1 + 1.16], [0, z1 + 1.42]], hi ? 7 : 6)
      // small dormers over the bar and behind the side pediment
      const B = f([-RX - 7, -5.95], [RX + 7, -5.95])
      for (const x of [7.05, 10.4]) dorm(B, RX + 7 + g * x)
      if (g > 0) { const A = f([22.1, -7], [22.1, 7]); for (const e of [-1, 1]) dorm(A, 7 + e * 5.05) }
    }
    // ridge balustrade ends: the tall carved chimneys
    const [cx, cy] = Q(16.25, 0), C = f([15.75, -0.5], [16.75, -0.5])
    raw.box(S, cx - 0.48, cx + 0.48, cy - 0.48, cy + 0.48, 21.2, 24.65, 'b')
    const bx = (p: Part, r: number, a: number, b: number) => raw.box(p, cx - r, cx + r, cy - r, cy + r, a, b)
    bx(S, 0.62, 24.65, 24.9); if (hi) { bx(S, 0.56, 22.35, 22.7); bx(M, 0.5, 24.9, 25.5) } else bx(M, 0.5, 24.88, 25.5)
    if (hi) { for (const [px, py] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) lump(M, cx + px * 0.45, cy + py * 0.45, 25.2, 0.2, 0.2, 0.36, 0, 5); bx(M, 0.62, 25.5, 25.66)
      for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2, A = face([cx + 0.5 * Math.cos(a) + 0.5 * Math.sin(a), cy + 0.5 * Math.sin(a) - 0.5 * Math.cos(a)], [cx + 0.5 * Math.cos(a) - 0.5 * Math.sin(a), cy + 0.5 * Math.sin(a) + 0.5 * Math.cos(a)]); drop(M, A, 0.5, 22.95, 24.4, 0.42, 0.12, -0.02) }
      for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, q = (r: number, z: number, e = 0): V3 => [cx + r * Math.cos(a + e), cy + r * Math.sin(a + e), z]; for (const g of [1, -1]) { const n: V3 = [Math.cos(a) * g, Math.sin(a) * g, 0]; poly(D, [q(0.5, 26.0, -0.3), q(0.5, 26.0, 0.3), q(0.64, 26.45, 0.3), q(0.7, 26.62, 0), q(0.64, 26.45, -0.3)], n) } } }
    lathe(D, cx, cy, [[0.42, 25.45], [0.36, 25.75], [0.52, 26.0], [0.5, 26.12], [0.2, 26.3], [0.18, 26.75]], hi ? 8 : 6, { top: false })
    lathe(D, cx, cy, [[0.16, 26.7], [0.3, 26.85], [0.36, 27.15], [0.4, 27.22], [0.3, 27.55], [0, 27.95]], hi ? 9 : 6); void C
  }
  function dorm(F: Face, s: number) {
    rough.dormer(S, R, W, F, s, 1.12, 17.7, 18.95, 2.6, 'round')
    const p = P2(F, s, -0.3); if (hi) { lathe(R, p[0], p[1], [[0.06, 19.5], [0.05, 19.86], [0.21, 20.02], [0, 20.24]], 5) }
  }

  // ================= cornices all round, roofs, ridge balustrade =================
  const half: XY[] = [[-WO, -WY], [-WI, -WY], [-WI, -BY], [-RX, -BY], [-RX, -RY], [RX, -RY], [RX, -BY], [WI, -BY], [WI, -WY], [WO, -WY], [WO, -BY], [SX, -BY], [SX, BY], [WO, BY]]
  const plan: XY[] = [...half, ...half.map(([x, y]: XY): XY => [-x, -y])]
  if (hi) {
    run(H, plan, [[0, B0 - 0.05], [0.2, B0 + 0.12], [0.5, B0 + 0.18]], { closed: true }); run(M, plan, [[0.5, B0 + 0.18], [0.5, B0 + 0.3], [0.3, B1], [0.08, B1 + 0.36]], { closed: true })
    run(S, plan, [[0, C0 + 0.1], [0.32, C0 + 0.18], [0.36, C0 + 0.28], [0.66, C0 + 0.34], [0.66, C1 - 0.06]], { closed: true }); run(M, plan, [[0.66, C1 - 0.06], [0.7, C1], [-0.05, C1 + 0.05]], { closed: true })
    run(S, plan, [[0, E0], [0.14, E0 + 0.12], [0.5, E0 + 0.26], [0.5, E1]], { closed: true }); run(R, plan, [[0.42, E1 - 0.02], [EO, E1 - 0.02], [EO, 17.26], [0, 17.32]], { closed: true })
  } else {
    run(M, plan, [[0, B0], [0.5, B0 + 0.2], [0, B1 + 0.05]], { closed: true })
    run(S, plan, [[0, C0], [0.62, C0 + 0.32], [0, C1 + 0.05]], { closed: true })
    run(R, plan, [[0, E0 + 0.15], [EO, E1 - 0.02], [EO, 17.26], [0, 17.32]], { closed: true })
  }
  /** Is a point of one roof under another? */
  const hidden = (p: V3) => { const h = (ax: number, ay: number, cx: number) => { const d = Math.min(ax + EO - Math.abs(p[0] - cx), ay + EO - Math.abs(p[1])); return d > 0 ? roofZ(Math.min(d, Math.min(ax, ay) + EO)) : -1 }, w = (WO - WI) / 2, m = (WO + WI) / 2; return Math.max(h(SX, BY, 0), h(w, WY, m), h(w, WY, -m)) > p[2] + 0.02 }
  /** A hipped roof over a rectangle from the shared profile. */
  function hip(x0: number, x1: number, y0: number, y1: number) {
    const D0 = Math.min(x1 - x0, y1 - y0) / 2, prof = [...ROOF.filter((p: XY) => p[0] < D0 - 0.05), [D0, roofZ(D0)] as XY]
    const rg = ([d, z]: XY): V3[] => [[x0 + d, y0 + d, z], [x1 - d, y0 + d, z], [x1 - d, y1 - d, z], [x0 + d, y1 - d, z]]
    for (let k = 0; k < prof.length - 1; k++) { const A = rg(prof[k]), B = rg(prof[k + 1]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(R, [A[i], A[j], B[j], B[i]], up) } }
    if (hi) {
      const lift = (p: V3): V3 => [p[0], p[1], p[2] + 0.03], X = rg(prof[3]) // the roll where the slope breaks, the hips and the ridge
      for (let i = 0; i < 4; i++) { rod(R, lift(X[i]), lift(X[(i + 1) % 4]), 0.09, 0.09); for (let k = 0; k < prof.length - 1; k++) rod(R, k ? lift(rg(prof[k])[i]) : [rg(prof[k])[i][0], rg(prof[k])[i][1], rg(prof[k])[i][2] - 0.09], lift(rg(prof[k + 1])[i]), 0.08, 0.08) }
      const T = rg(prof[prof.length - 1]); if (x1 - x0 > y1 - y0) rod(R, lift(T[0]), lift(T[1]), 0.1, 0.1); else rod(R, lift(T[1]), lift(T[2]), 0.1, 0.1)
      // standing seams
      for (const [i, len] of [[0, x1 - x0], [1, y1 - y0], [2, x1 - x0], [3, y1 - y0]]) { const n = Math.round(len / 3.5), A = rg(prof[0]), a = A[i], b = A[(i + 1) % 4], t: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], o: XY = [-t[1], t[0]]
        for (let q = 1; q < n; q++) { const u = (len * q) / n, top = Math.min(u, len - u, D0), zs = [[0.3, roofZ(0.3)] as XY, ...prof.filter((p: XY) => p[0] > 0.3 && p[0] < top - 0.2), [top, roofZ(top)] as XY], at = ([d, z]: XY): V3 => [a[0] + t[0] * u + o[0] * d, a[1] + t[1] * u + o[1] * d, z]
          for (let k = 0; k < zs.length - 1; k++) { const p = at(zs[k]), r = at(zs[k + 1]); if (hidden(p) && hidden(r)) continue; const w = 0.07, L = (v: V3, g: number, e: number): V3 => [v[0] + t[0] * g, v[1] + t[1] * g, v[2] + e]; poly(R, [L(p, -w, 0.01), L(r, -w, 0.01), L(r, w, 0.045), L(p, w, 0.045)], [-t[0], -t[1], 0.8]); void 0 } } }
    }
  }
  hip(-SX - EO, SX + EO, -BY - EO, BY + EO)
  for (const g of [-1, 1]) hip(Math.min(g * (WI - EO), g * (WO + EO)), Math.max(g * (WI - EO), g * (WO + EO)), -WY - EO, WY + EO)
  // the pierced balustrade along the ridge
  { const x1 = 15.8, F = face([-x1, 0], [x1, 0]), z0 = 22.25, z1 = 23.7, piers = [0, 1, 2, 3, 4, 5, 6].map((i: number) => x1 + (i - 3) * 4.05)
    fbox(D, F, 0, 2 * x1, z0, z0 + 0.36, -0.2, 0.2, 'lr'); raw.fbox(D, F, 0, 2 * x1, z1 - 0.2, z1, -0.2, 0.2, 'lr')
    const e = [0, ...piers, 2 * x1]
    piers.forEach((s: number) => { fbox(D, F, s - 0.3, s + 0.3, z0, z1 + 0.05, -0.28, 0.28, hi ? 'tb' : 'b'); if (hi) fbox(D, F, s - 0.36, s + 0.36, z1 + 0.05, z1 + 0.15, -0.34, 0.34); leafUrn(...P2(F, s, 0), z1 + (hi ? 0.14 : 0), 1.0) })
    for (let i = 0; i < e.length - 1; i++) {
      const a = e[i] + (i ? 0.3 : 0), b = e[i + 1] - (i < 7 ? 0.3 : 0), k = i === 0 || i === 7 ? 3 : 3, w = (b - a) / k
      if (!hi) { for (let q = 1; q < k; q++) raw.fbox(D, F, a + q * w - 0.2, a + q * w + 0.2, z0 + 0.3, z1 - 0.15, -0.09, 0.09, 'tb'); continue }
      const hole = (c: number): XY[] => { const r = Math.min(0.46, w / 2 - 0.1), v = 0.36, z = (z0 + z1 + 0.16) / 2, m = 0.42; void m; return [[c - r, z - v], [c + r, z - v], [c + r, z + v], [c - r, z + v]] }
      const hs = Array.from({ length: k }, (_: unknown, q: number) => hole(a + (q + 0.5) * w)), O: XY[] = [[a, z0 + 0.34], [b, z0 + 0.34], [b, z1 - 0.18], [a, z1 - 0.18]]
      fpoly(D, F, O, 0.08, 1, hs); fpoly(D, F, O, -0.08, -1, hs); for (const h of hs) kit.K.reveal(D, F, h, -0.08, 0.08)
      hs.forEach((_: XY[], q: number) => { const s = a + (q + 0.5) * w, z = (z0 + z1 + 0.16) / 2; for (const g of [1, -1]) { const n: V3 = [0, -g, 0], e = 0; for (const [u, v] of [[1, 1], [1, -1]]) poly(D, [F.P(s - 0.46 * u - 0.07, z - 0.36 * v, e), F.P(s - 0.46 * u + 0.07, z - 0.36 * v, e), F.P(s + 0.46 * u + 0.07, z + 0.36 * v, e), F.P(s + 0.46 * u - 0.07, z + 0.36 * v, e)], n); poly(D, Array.from({ length: 6 }, (_: unknown, i: number) => F.P(s + 0.19 * Math.cos((i * Math.PI) / 3), z + 0.19 * Math.sin((i * Math.PI) / 3), e)), n) } })
    } }
  return { S, H, M, D, R, W }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-palais-grosser-garten${detail ? '.detail' : ''}.glb`, 'dresden-palais-grosser-garten', [
      { part: m.S, material: finish('sandstone-pale', 0xcfc5b1) },
      { part: m.H, material: finish('sandstone-honey', 0xc0a985) },
      { part: m.M, material: finish('sandstone-weathered', 0x937f60) },
      { part: m.D, material: finish('dark-sculpture', 0x5f574c) },
      { part: m.R, material: finish('metal-roof', 0x777973) },
      { part: m.W, material: { ...PALETTE.window, color: 0x55656f } },
    ])
  }
}
