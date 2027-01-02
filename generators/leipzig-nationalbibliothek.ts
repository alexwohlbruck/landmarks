// Deutsche Nationalbibliothek in Leipzig, Deutscher Platz 1: one building of four periods, all joined above ground.
//   1914-1916 front range, staircase, reading rooms: Oskar Pusch. Figures over the portal: Adolf Lehnert (women), Felix Pfeifer (men);
//     bearers of the arms: Johannes Hartmann; heads over the doors (Bismarck, Gutenberg, Goethe): the Goethe is signed by Fritz Kretzschmar,
//     the other two are not attributed in any source found; iron clock, 4 m: Hermann Kayser, locksmith.
//   1934-1936 and 1959-1963 side wings and the rest of the back range, under Pusch and Gerhart Helmer.
//   1977-1982 book tower: Dieter Seidlitz. Its tile pattern by Arnd Schultheiß is hidden since 2011 under white panels, so he is not credited.
//   2007-2011 extension and the tower's new skin: Gabriele Glöckler.
//
// Frame: x along the front, -y to Deutscher Platz, origin on the axis of the portal; bearing 40.7. Metres, z = 0 at the lowest ground (street 1.0, library 2.3-2.6).
// Measured: plan from the state's LoD2 model (the OSM outline lies about 1.3 m off it), heights from the surface model DOM1 over 123.89 m:
//   eaves 24.5, ridge 32.7, round towers 31.6, staircase dome 37.6, back range 18.4-19.5, book tower 43-52.7 with its core 55.8, extension 22.5 and 25.4.
// Published (Wikipedia): front 120 m long; tower core 55 m, its blocks 41.5-51.4 m over the ground; clock 4 m; balcony 27 m with seven consoles and seven lion heads.
//   "At most 22 m high" for the front fits its eaves over the ground (22.1 m).
// Estimated from photos: storey heights (read from the photo of the middle of the front, fitted to landing and eaves), section of the metal shells, slab heights.
// Simplified or invented: both halves of the old library mirror each other (they differ by up to 1 m); windows in the courts and on the outer side of the
//   wings are fewer and plainer than in reality; the order of the coloured glass strips (red strips are drawn pink); ornament of grilles and capitals;
//   the east gable, which no photo shows; joints of panels are wider apart than the real ones.
//   Six colours only: limestone, copper domes and iron share one grey-brown, the metal shell has the white of the book tower, gilding the colour of the render, the dark door leaves that of the windows; the open iron grids behind the clock and the name are closed plates, so that both can be read; small vents of the rear attic are left out.
// Left out: the two gilt verses under the attic (letters 23 cm high), garden wall, flower beds, lamp posts, the yellow pavilion of its own in the yard.
//
// Looked at, not used as evidence (no free licence): La2-ddb.jpg, LpzDeutscheBuecherei.jpg.
//
// Sources: GeoSN open data (DOM1, DGM1, LoD2, DOP20), DL-DE-BY-2.0; OpenStreetMap relation 15637, ODbL; https://de.wikipedia.org/wiki/Deutsche_B%C3%BCcherei, CC BY-SA 4.0; Wikimedia Commons:
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutsche_B%C3%BCcherei.jpg (Fred Romero from Paris, France, CC BY 2.0): portal, gilt grilles, statues, clock
//   https://commons.wikimedia.org/wiki/File:Deutsche-B%C3%BCcherei-1.jpg (Störfix, CC BY-SA 3.0 de): middle of the front
//   https://commons.wikimedia.org/wiki/File:Deutsche_Nationalbibliothek_Leipzig_04.jpg (Derbrauni, CC BY-SA 4.0): middle of the front, heights read from it
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutscher_Platz_+_Deutsche_Nationalbibliothek_03_ies.jpg (Frank Vincentz, CC BY-SA 3.0): whole front
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutscher_Platz_-_Deutsche_Nationalbibliothek_14_ies.jpg (Frank Vincentz, CC BY-SA 3.0): the six statues
//   https://commons.wikimedia.org/wiki/File:Leipzig-Deutsche-Nationalbibliothek-vS%C3%BCdWest-IMG_1911-8x3B-360x180G-PanoS-22-03-2025.jpg (Joachim Köhler, CC BY-SA 4.0): panorama: west end, round tower, link of 2011
//   https://commons.wikimedia.org/wiki/File:Leipzig-Deutsche-Nationalbibliothek-vS%C3%BCdOst-IMG_1962-8x3B-360x180G-PanoS-22-03-2025.jpg (Joachim Köhler, CC BY-SA 4.0): panorama: east end and round tower
//   https://commons.wikimedia.org/wiki/File:Leipzig-Deutsche-Nationalbibliothek-Neubau-vS%C3%BCdWest-IMG_2094-8x3B-360x180G-PanoS-22-03-2025.jpg (Joachim Köhler, CC BY-SA 4.0): panorama: metal shell and end face
//   https://commons.wikimedia.org/wiki/File:Leipzig-Deutsche-Nationalbibliothek-vS%C3%BCden-IMG_2010-8x3B-360x180G-PanoS-22-03-2025.jpg (Joachim Köhler, CC BY-SA 4.0): panorama: front and roof from the south
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutsche_B%C3%BCcherei_B%C3%BCcherturm.jpg (Fred Romero from Paris, France, CC BY 2.0): round tower
//   https://commons.wikimedia.org/wiki/File:Deutsche_Buecherei_(German_Library)_2008-Feb.jpg (Diarb2008, CC BY-SA 3.0): front before the extension
//   https://commons.wikimedia.org/wiki/File:Deutsche_B%C3%BCcherei_Leipzig-Luftaufnahme.jpg (--Uwe Gille 16:52, 14 May 2006 (UTC), CC BY-SA 3.0): from the air, before the extension
//   https://commons.wikimedia.org/wiki/File:Deutsche-B%C3%BCcherei-3.jpg (Störfix, CC BY-SA 3.0 de): garden side: shell, book tower, back of the west end
//   https://commons.wikimedia.org/wiki/File:Deutsche-B%C3%BCcherei-2.jpg (Störfix, CC BY-SA 3.0 de): extension
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutsche_B%C3%BCcherei_Magazinturm.jpg (Fred Romero from Paris, France, CC BY 2.0): book tower
//   https://commons.wikimedia.org/wiki/File:Mit_Schriftzug_am_B%C3%BCcherturm.jpg (Andreas Wolf 01, CC BY-SA 4.0): book tower, lettering, west end face
//   https://commons.wikimedia.org/wiki/File:Leipzig_Deutscher_Platz_Deutsche_Nationalbibliothek.jpg (Dirk Bindmann, CC BY-SA 4.0): book tower from the square
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutscher_Platz_+_Deutsche_Nationalbibliothek_04_ies.jpg (Frank Vincentz, CC BY-SA 3.0): raking soffit and plinth
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutscher_Platz_-_Deutsche_Nationalbibliothek_15_ies.jpg (Frank Vincentz, CC BY-SA 3.0): end face of the extension
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutscher_Platz_-_Deutsche_Nationalbibliothek_16_ies.jpg (Frank Vincentz, CC BY-SA 3.0): link with loggias
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutsche_B%C3%BCcherei_Vierte_Erweiterung_(1).jpg (Fred Romero from Paris, France, CC BY 2.0): shell and end face
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Deutsche_B%C3%BCcherei_Vierte_Erweiterung.jpg (Fred Romero from Paris, France, CC BY 2.0): west end of the extension
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Stra%C3%9Fe_des_18._Oktober_+_Deutsche_Nationalbibliothek_03_ies.jpg (Frank Vincentz, CC BY-SA 3.0): extension from the street
//   https://commons.wikimedia.org/wiki/File:Deutsche-Buecherei-1.jpg (Störfix, CC BY-SA 3.0 de): reading room front on Philipp-Rosenthal-Straße
//   https://commons.wikimedia.org/wiki/File:Deutsche-Buecherei-2.jpg (Störfix, CC BY-SA 3.0 de): the same, obliquely
//   https://commons.wikimedia.org/wiki/File:Leipzig_-_Philipp-Rosenthal-Stra%C3%9Fe_-_Deutsche_Nationalbibliothek_08_ies.jpg (Frank Vincentz, CC BY-SA 3.0): balcony and lion heads
//   https://commons.wikimedia.org/wiki/File:Deutsche_Nationalbibliothek_Leipzig_2024_Innenhof.jpg (Onkel Tomm, CC BY-SA 4.0): east court
import { Part, writeGlb, type V3, cross, sub } from './mesh'
import { PALETTE, FLOODLIGHT, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { strokes, type Pt } from './lettering'
import { kit, range, type Win, type XY } from './leipzig-neues-rathaus'
import { cullHidden } from './leipzig-thomaskirche'
import { skin, limb, person, mirror, cushion, roman } from './leipzig-bibliotheca-albertina'

const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const mixXY = (a: XY, b: XY, t: number): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)]
/** Piecewise linear: y of x along points sorted by x. */
const along = (pts: XY[], x: number) => { let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++; const [a, b] = [pts[i], pts[i + 1]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]) }

// ---------------------------------------------------------------- measured plan, see above
const R = 205, YC = -18.2 - R, BAY = 3.12
/** The concave street front at `s` metres from the middle, and the back of the front range. */
const front = (s: number): XY => [R * Math.sin(s / R), YC + R * Math.cos(s / R)]
const back = (x: number): XY => [x, -6.1 - (x * x) / 550]
const TC: XY = [43.7, -24.6], TR = 5.2, E1: XY = [59, -27.3], E2: XY = [62, -14], RIDGE = 32.7, EAVES = 24.5

export function build(hi: boolean) {
  const pl = new Part(), ti = new Part(), pn = new Part(), cu = new Part(), wi = new Part(), pk = new Part(), lp = new Part()
  // six colours and the light in both levels: limestone, copper domes and iron share the grey-brown, court render and gilding the ochre, metal shell and book tower the white
  const late: (() => void)[] = [] // faces that the hidden-face step must not judge: backs inside the loggias
  const me = cu, st = me, dk = me, ct = pl, go = pl, sh = pn
  const all = [...new Set([pl, ti, pn, cu, wi, pk, lp, st, ct, me, dk, go])]
  const K = kit(hi, st, pn, ti, cu, wi), { poly, mould, lathe } = K
  /** A joint between two panels: a fine ridge from a to b on a face turned to n. */
  const rib = (p: Part, a: V3, b: V3, n: V3, w = 0.04, h = 0.065) => {
    const t = unit(sub(b, a)), c = unit(cross(n, t)), A = add(a, n, h), B = add(b, n, h)
    for (const s of [-1, 1]) { const m = unit(add(n, c, s * 1.2)), P = add(a, c, s * w), Q = add(b, c, s * w); p.tri(P, Q, B, undefined, undefined, undefined, [m, m, n]); p.tri(P, B, A, undefined, undefined, undefined, [m, n, n]) }
  }
  /** The kit's wall plane; in the low model its openings are shallow glass on an uncut wall, except for deep ones. */
  const face = (a: XY, b: XY) => {
    const f = K.face(a, b)
    // blocks whose front is flat and whose sides turn softly to the wall: eight corners instead of twenty
    const block: typeof f.block = (p, s0, s1, z0, z1, d0, d1, w = 'lrtb') => {
        const q: XY[] = [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], F = q.map(([s, z]) => f.P(s, z, d1)), B = q.map(([s, z]) => f.P(s, z, d0)), n = f.n, m: V3 = [-n[0], -n[1], 0]
        const c = ['bl', 'br', 'tr', 'tl'].map((k): V3 => { const x = k[1] === 'l' ? (w.includes('l') ? -1 : 0) : w.includes('r') ? 1 : 0, z = k[0] === 'b' ? (w.includes('b') ? -1 : 0) : w.includes('t') ? 1 : 0; return unit([f.u[0] * x + n[0] * 0.15, f.u[1] * x + n[1] * 0.15, z]) })
        const t = (a: V3, b: V3, c: V3, N: V3[]) => p.tri(a, b, c, undefined, undefined, undefined, N)
        t(F[0], F[1], F[2], [n, n, n]); t(F[0], F[2], F[3], [n, n, n])
        ;['b', 'r', 't', 'l'].forEach((k, i) => { if (!w.includes(k)) return; const j = (i + 1) % 4; t(B[i], B[j], F[j], [c[i], c[j], n]); t(B[i], F[j], F[i], [c[i], n, n]) })
        if (w.includes('k')) { t(B[1], B[0], B[3], [m, m, m]); t(B[1], B[3], B[2], [m, m, m]) }
      }
    /** A wall with real openings: set-back glass and reveals. */
    const cut = (p: Part, s0: number, s1: number, z0: number, z1: number, wins: Win[], d = 0) => {
      const q = (a: number, b: number, y0: number, y1: number) => { if (b - a > 1e-3 && y1 - y0 > 1e-3) poly(p, [f.P(a, y0, d), f.P(b, y0, d), f.P(b, y1, d), f.P(a, y1, d)], f.n) }
      let at = s0
      for (const o of [...wins].sort((a, b) => a.c - b.c)) { // reveals share their corners, softly shaded: half the size in the file
        const l = o.c - o.w / 2, r = o.c + o.w / 2, e = d - (o.dep ?? 0.35), C: XY[] = [[l, o.b], [r, o.b], [r, o.t], [l, o.t]], N = C.map(([x, z]): V3 => { const a = x < o.c ? 1 : -1, b = z < (o.b + o.t) / 2 ? 1 : -1; return unit([f.u[0] * a + f.n[0] * 0.2, f.u[1] * a + f.n[1] * 0.2, b]) }), B = C.map(([x, z]) => f.P(x, z, e)), F = C.map(([x, z]) => f.P(x, z, d))
        q(at, l, z0, z1); q(l, r, z0, o.b); q(l, r, o.t, z1); at = r
        poly(o.glass ?? wi, B, f.n)
        for (const i of range(4)) { const j = (i + 1) % 4; p.tri(B[i], B[j], F[j], undefined, undefined, undefined, [N[i], N[j], N[j]]); p.tri(B[i], F[j], F[i], undefined, undefined, undefined, [N[i], N[j], N[i]]) }
      }
      q(at, s1, z0, z1)
    }
    if (hi) {
      const wall = (p: Part, s0: number, s1: number, z0: number, z1: number, wins: Win[] = [], d = 0) => {
        if (wins.some((o) => o.arch)) f.wall(p, s0, s1, z0, z1, wins.map((o) => ({ ...o, v: 0, h: 0 })), d)
        else {
          cut(p, s0, s1, z0, z1, wins, d)
        }
        for (const o of wins) { // glazing bars: white ridges on the glass
          const e = d - (o.dep ?? 0.35), l = o.c - o.w / 2
          for (const i of range(o.v ?? 0)) { const s = l + (o.w * (i + 1)) / ((o.v ?? 0) + 1); rib(pn, f.P(s, o.b, e), f.P(s, o.t, e), f.n, 0.085, 0.1) }
          for (const i of range(o.h ?? 0)) { const z = o.b + ((o.t - o.b) * (i + 1.25)) / ((o.h ?? 0) + 1); rib(pn, f.P(l, z, e), f.P(l + o.w, z, e), f.n, 0.085, 0.1) }
        }
      }
      const grid = (p: Part, s0: number, s1: number, z0: number, z1: number, cols: Win[][], d = 0, arched = p) => {
        let at = s0
        for (const k0 of cols.filter((x) => x.length).map((x) => [...x].sort((a, b) => a.b - b.b)).sort((a, b) => a[0].c - b[0].c)) {
          // windows right above each other share one tall recess, with set-back panels between them
          const k: Win[] = [], gaps: [Win, number, number][] = []
          for (const o of k0) { const l = k[k.length - 1]; if (l && o.b - l.t < 1 && l.w === o.w && !l.arch && !o.arch) { gaps.push([o, l.t, o.b]); k[k.length - 1] = { ...l, t: o.t, h: 0 } } else k.push(o) }
          for (const [o, a, b] of gaps) block(p, o.c - o.w / 2, o.c + o.w / 2, a, b, d - (o.dep ?? 0.35), d - 0.09, 'tb')
          const c = k[0].c, w = Math.max(...k.map((o) => o.w)); f.wall(p, at, c - w / 2, z0, z1, [], d); at = c + w / 2
          let z = z0; for (const o of k) { wall(o.arch ? arched : p, c - w / 2, at, z, o.t, [o], d); z = o.t } f.wall(p, c - w / 2, at, z, z1, [], d)
        }
        f.wall(p, at, s1, z0, z1, [], d)
      }
      return { ...f, block, wall, grid, cut }
    }
    const wall = (p: Part, s0: number, s1: number, z0: number, z1: number, wins: Win[] = [], d = 0) => {
      if (wins.some((o) => (o.dep ?? 0) > 1)) return f.wall(p, s0, s1, z0, z1, wins, d)
      poly(p, [f.P(s0, z0, d), f.P(s1, z0, d), f.P(s1, z1, d), f.P(s0, z1, d)], f.n)
      for (const o of wins) {
        const g = f.outline(o), q = o.glass ?? wi, mz = (o.b + o.t) / 2, F = g.map(([s, z]) => f.P(s, z, d + 0.12)), B = g.map(([s, z]) => f.P(s, z, d)), N = g.map(([s, z]): V3 => unit([f.u[0] * (s - o.c) + f.n[0] * 0.2, f.u[1] * (s - o.c) + f.n[1] * 0.2, z - mz]))
        const t = (a: V3, b: V3, c: V3, m: V3[]) => q.tri(a, b, c, undefined, undefined, undefined, m)
        for (let i = 1; i + 1 < g.length; i++) t(F[0], F[i], F[i + 1], [f.n, f.n, f.n])
        for (let i = 1; i < g.length; i++) { const j = (i + 1) % g.length; if (Math.hypot(g[i][0] - g[j][0], g[i][1] - g[j][1]) < 0.01) continue; t(B[i], B[j], F[j], [N[i], N[j], f.n]); t(B[i], F[j], F[i], [N[i], f.n, f.n]) }
      }
    }
    return { ...f, block, cut, wall, grid: (p: Part, s0: number, s1: number, z0: number, z1: number, cols: Win[][], d = 0, _arched = p) => wall(p, s0, s1, z0, z1, cols.flat(), d) }
  }
  type Face = ReturnType<typeof face>
  /** A face in the shade at the back of a recess: its normal leans down by `k`, so that it mirrors the ground and not the sky. */
  const shade = (f: { n: V3 }, to: Part, k: number): Part => { const p = new Part(), m = unit([f.n[0], f.n[1], -k]); p.tri = (a, b, c, ua, ub, uc) => to.tri(a, b, c, ua, ub, uc, [m, m, m]); return p }
  const only = (v: boolean, a: () => void) => { if (v) a() }
  /** Joints over a whole wall. */
  const joints = (f: Pick<Face, 'P' | 'n'>, p: Part, s0: number, s1: number, z0: number, z1: number, ds: number, dz: number) => {
    const ns = Math.round((s1 - s0) / ds), nz = Math.round((z1 - z0) / dz)
    for (const i of range(ns - 1)) { const s = mix(s0, s1, (i + 1) / ns); rib(p, f.P(s, z0), f.P(s, z1), f.n) }
    for (const i of range(nz - 1)) { const z = mix(z0, z1, (i + 1) / nz); rib(p, f.P(s0, z), f.P(s1, z), f.n) }
  }
  const arcs = (f: Face, p: Part, c: number, zs: number, r0: number, r1: number, d1: number, n: number, back = false) => range(n).forEach((i) => {
    const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, q = (r: number, t: number, d: number) => f.P(c + r * Math.cos(t), zs + r * Math.sin(t), d), Nn = (t: number): V3 => [f.u[0] * Math.cos(t), f.u[1] * Math.cos(t), Math.sin(t)]
    poly(p, [q(r0, a, d1), q(r1, a, d1), q(r1, b, d1), q(r0, b, d1)], f.n); poly(p, [q(r1, a, 0), q(r1, b, 0), q(r1, b, d1), q(r1, a, d1)], Nn((a + b) / 2), [Nn(a), Nn(b), Nn(b), Nn(a)]); if (hi) { const m = Nn((a + b) / 2); poly(p, [q(r0, a, 0), q(r0, b, 0), q(r0, b, d1), q(r0, a, d1)], [-m[0], -m[1], -m[2]]); if (back) poly(p, [q(0.98, a, 0), q(r1, a, 0), q(r1, b, 0), q(0.98, b, 0)], [-f.n[0], -f.n[1], 0]) }
  })
  /** Blocks of the rusticated basement between z0 and z1, free of the openings, with wedge stones over them. */
  const rustic = (f: Face, s0: number, s1: number, wins: Win[], z0 = 2.1, z1 = 6, n = 3, d = 0) => {
    if (!hi) { let at = s0; for (const o of [...wins.filter((w) => w.w > 2.6), null]) { const e = o ? o.c - o.w / 2 - 0.3 : s1; if (e - at > 0.4) f.block(st, at, e, z1 - 0.35, z1, d, d + 0.16); if (o) at = o.c + o.w / 2 + 0.3 } return }
    const H = (z1 - z0) / n
    for (const i of range(n)) {
      const a = z0 + i * H, b = a + H, cut: XY[] = wins.filter((o) => o.t > a + 0.1 && o.b < b - 0.1).map((o) => [o.c - o.w / 2 - 0.05, o.c + o.w / 2 + 0.05])
      let at = s0
      for (const [l, r] of [...cut, [s1, s1] as XY]) {
        if (l - at > 0.2) { const m = l - at > 2.4 ? 2 : 1; for (const k of range(m)) { const A = mix(at, l, k / m), B = mix(at, l, (k + 1) / m); cushion(st, f.P, f.n, [[A, a], [B, a], [B, b], [A, b]], d, 0.17, 0.1) } }
        at = Math.max(at, r)
      }
    }
  }
  const brackets = (f: Face, s0: number, s1: number, z0: number, z1: number, step: number, d: number) => { if (!hi) return; const n = Math.max(1, Math.round((s1 - s0) / step)); for (const i of range(n)) { const c = mix(s0, s1, (i + 0.5) / n); f.block(st, c - 0.16, c + 0.16, z0, z1, 0, d, 'lrb') } }
  const sill = (f: Face, c: number, w: number, z: number, p = st) => { if (hi) f.block(p, c - w / 2 - 0.2, c + w / 2 + 0.2, z - 0.25, z, 0, 0.22) }
  const shelf = (f: Face, s0: number, s1: number, z: number, h: number, d: number, p = st) => f.block(p, s0, s1, z, z + h, 0, d)
  /** A carved head or boss on a wall. */
  const knob = (f: Face, c: number, z: number, r: number, d: number, p = st) => { if (!hi) return; const n = 5, q = (k: number, e: number): V3[] => range(n).map((i) => { const t = (i / n) * 2 * Math.PI; return f.P(c + r * k * Math.cos(t), z + r * k * 1.1 * Math.sin(t), e) }); skin(p, [q(1, 0), q(0.62, d)], true) }
  /** One line of text, centred at c, cap height h, lower edge z. */
  const text = (f: Face, t: string, c: number, z: number, h: number, d: number, p: Part, width = 0.15, squeeze = 0.8, flat = false) => {
    const r = roman(t.replace(/[ÜÖ]/g, (x) => (x === 'Ü' ? 'U' : 'O')), 0.18, 3, false), k = h * squeeze, w = r.w * k, paths: Pt[][] = [...r.paths]
    ;[...t].forEach((ch, i) => { if ('ÜÖ'.includes(ch)) { const u = i ? roman(t.slice(0, i).replace(/[ÜÖ]/g, 'U'), 0.18, 3, false).w + 0.18 : 0; for (const e of [0.28, 0.58]) paths.push([[u + e, 1.08], [u + e, 1.24]]) } })
    strokes(p, paths, { width, depth: 0.07, flat, place: (u, v, o) => f.P(c - w / 2 + u * k, z + v * h, d + o) })
  }

  /** A carved figure; far away a simple draped shape. */
  const statue = (M: (x: number, y: number, z: number) => V3, h: number, o: object) => { if (hi) person(st, M, h, { n: 5, ...o } as never); else skin(st, [[0.36, 0], [0.3, 0.76]].map(([r, z]) => range(4).map((i) => M(r * h * 0.5 * Math.cos((i * Math.PI) / 2), r * h * 0.4 * Math.sin((i * Math.PI) / 2), z * h)) as V3[]).concat([range(4).map(() => M(0, 0, h)) as V3[]])) }

  // ================================================================ one half of the historic library, mirrored below
  const W1 = { w: 1.55, b: 6.4, t: 8.75, v: 1, h: 1 }, W2 = { w: 1.5, b: 10.8, t: 13.3, v: 1, h: 1 }, W3 = { w: 1.45, b: 15.3, t: 17.8, v: 1, h: 1 }, W0 = { w: 1.5, b: 3.6, t: 5, dep: 0.4 }
  /** The attic: window pitch half a bay, wall strips between, corbel heads instead of some windows. */
  const attic = (f: Face, cs: number[], heads: number[], s0: number, s1: number, ends: [boolean, boolean] = [true, true], z = [18.9, 19.1, 20.8, 21.2, 22.3], rear = false) => {
    const rows = range((z.length - 1) / 2).map((i): [number, number] => [z[1 + 2 * i], z[2 + 2 * i]])
    const runs: number[][] = []; cs.forEach((c) => { const l = runs[runs.length - 1]; if (l && c - l[l.length - 1] < 2) l.push(c); else runs.push([c]) })
    if (hi) f.grid(pl, s0, s1, z[0], EAVES, cs.map((c) => rows.map(([b, t]): Win => ({ c, w: 1.06, b, t, v: 1, dep: 0.3 }))))
    else { poly(pl, [f.P(s0, z[0]), f.P(s1, z[0]), f.P(s1, EAVES), f.P(s0, EAVES)], f.n); for (const r of runs) { const a = r[0] - 0.55, b = r[r.length - 1] + 0.55; f.block(wi, a, b, z[1], z[z.length - 1], 0, 0.12, 'lrt'); if (!rear) for (const i of range(r.length - 1)) if (i % 2 || r.length < 4) { const c = (r[i] + r[i + 1]) / 2; f.block(pl, c - 0.25, c + 0.25, z[1], z[z.length - 1], 0, 0.3, 'lr') } } }
    if (hi) for (const r of runs) for (const c of [r[0] - 0.78, ...r.map((x, i) => (i + 1 < r.length ? (x + r[i + 1]) / 2 : x + 0.78))]) if (c > s0 + 0.15 && c < s1 - 0.15) f.block(pl, c - 0.17, c + 0.17, z[0], 22.75, 0, 0.2, 'lrt')
    for (const c of heads) only(hi, () => { for (const y of [20, 22]) { knob(f, c, y, 0.36, 0.4) } })
    f.block(st, s0, s1, 22.75, 23, 0, hi ? 0.24 : 0.3, 'tb' + (ends[0] ? 'l' : '') + (ends[1] ? 'r' : ''))
    brackets(f, s0, s1, 23.1, 23.75, 1.3, 0.55)
  }
  const CORN: XY[] = hi ? [[0, 23.7], [0.62, 23.78], [0.72, 24.05], [0.95, 24.2], [0.95, 24.5], [-0.35, 24.62]] : [[0, 23.3], [0.9, 24.1], [0.9, 24.5], [-0.35, 24.62]]
  const STRING: XY[] = hi ? [[0, 18.45], [0.2, 18.6], [0.32, 18.8], [0.32, 18.95], [0, 19.02]] : [[0, 18.4], [0.34, 18.75], [0, 19]]
  const KS = [1.25, 4.25, 7.25, 10.25, 12.9], S0 = KS.map((k) => k * BAY)
  /** One plane of the street front, over the bays k0 to k1. */
  const street = (k0: number, k1: number, a: XY, b: XY) => {
    const f = face(a, b), at = (k: number) => ((k - k0) / (k1 - k0)) * f.w, ks = range(25).map((i) => i - 12).filter((k) => k > k0 && k < k1), js = range(49).map((i) => i - 24).filter((j) => j / 2 > k0 && j / 2 < k1)
    const out = ks.filter((k) => Math.abs(k) > 4), up = ks.filter((k) => Math.abs(k) !== 4), por: XY | null = k0 < 4 ? [0, f.w] : null
    if (!por) { f.wall(st, 0, f.w, 0, 6, hi ? out.map((k) => ({ c: at(k), ...W0 })) : []); f.wall(pl, 0, f.w, 6, 10.5, out.map((k) => ({ c: at(k), ...W1 }))); rustic(f, 0, f.w, out.map((k) => ({ c: at(k), ...W0 }))) }
    f.wall(pl, 0, f.w, por ? 9.5 : 10.5, 14.7, up.map((k) => ({ c: at(k), ...W2 }))); f.wall(pl, 0, f.w, 14.7, 18.9, up.map((k) => ({ c: at(k), ...W3 })))
    only(hi, () => {
      for (const k of out) { const c = at(k); sill(f, c, 1.55, 6.4); shelf(f, c - 1.05, c + 1.05, 9.35, 0.28, 0.32); knob(f, c, 9.3, 0.3, 0.42); for (const i of [-0.3, 0.3]) rib(dk, f.P(c + i, 3.6, -0.38), f.P(c + i, 5, -0.38), f.n, 0.06, 0.12) }
      for (const k of up) { const c = at(k); sill(f, c, 1.5, 10.8); shelf(f, c - 1.12, c + 1.12, 14.15, 0.24, 0.38); for (const s of [-1, 1]) f.block(st, c + s * 0.92 - 0.14, c + s * 0.92 + 0.14, 13.1, 14.15, 0, 0.3, 'lrb'); sill(f, c, 1.45, 15.3) }
    })
    const H = [5, 8, 11], clock = (j: number) => Math.abs(j) < 2
    attic(f, js.filter((j) => !clock(j) && !H.includes(Math.abs(j)) && Math.abs(j) < 24.5).map((j) => at(j / 2)), js.filter((j) => H.includes(Math.abs(j))).map((j) => at(j / 2)), 0, f.w, [false, false])
    return { f, at, ks }
  }
  const P = S0.map(front)
  for (const i of range(4)) street(KS[i], KS[i + 1], P[i], P[i + 1])
  const T0 = P[4], T1: XY = [48.2, -23.95]
  { const g = face(T0, T1); g.wall(pl, 0, g.w, 9, EAVES) } // behind the round tower, which narrows above its second floor
  mould(me, [[0, -18.2], ...P, T1], CORN, false, false); mould(me, [[0, -18.2], ...P], STRING, false, false)

  // ---- round tower
  {
    const n = hi ? 18 : 12, N2 = hi ? 9 : 6, a0 = Math.atan2(-1, 0) + 43.7 / R - 0.0, ang = (i: number) => a0 + ((i - 0.5) * 2 * Math.PI) / n, pt = (r: number, i: number): XY => [TC[0] + r * Math.cos(ang(i)), TC[1] + r * Math.sin(ang(i))], poly2 = (r: number, l: number[]) => l.map((i) => pt(r, i))
    const low = hi ? range(13).map((i) => i - 6) : range(9).map((i) => i - 4), full = range(n).map((i) => i - N2)
    const r0 = TR / Math.cos(Math.PI / n), r1 = 4.8 / Math.cos(Math.PI / n)
    // ground floor and piano nobile: the middle three planes carry the carved bay window
    for (const i of low.slice(0, -1)) {
      const f = face(pt(r0, i), pt(r0, i + 1)), c = f.w / 2, vis = Math.abs(i) < (hi ? 5 : 3), bay = Math.abs(i) < (hi ? 2 : 1), gap = hi && Math.abs(i) === 2
      const w0: Win[] = hi && vis && i !== 0 && Math.abs(i) !== 2 ? [{ c, w: 1.3, b: 3.5, t: 5.1, dep: 0.35 }] : []
      f.wall(st, 0, f.w, 0, 6.05, w0); if (vis) rustic(f, 0, f.w, w0); if (w0.length) for (const e of [-0.33, 0, 0.33]) rib(dk, f.P(c + e, 3.5, -0.33), f.P(c + e, 5.1, -0.33), f.n, 0.06, 0.12)
      f.wall(pl, 0, f.w, 6.05, 9.75, vis && !gap ? [{ c, w: 1.4, b: 6.5, t: 9.1, v: 1, h: 1 }] : [])
      f.wall(st, 0, f.w, 9.75, 14, vis && !bay && !gap ? [{ c, w: 1.3, b: 10.1, t: 12.9, v: 1, h: 1 }] : [])
      if (hi && vis && Math.abs(i) !== 2) { // the iron window baskets
        for (const e of range(3)) f.block(dk, c - 0.5 + e * 0.5 - 0.035, c - 0.5 + e * 0.5 + 0.035, 6.4, 9.1, 0.1, 0.19, 'lr')
        for (const z of [6.4, 7.7, 9.05]) f.block(dk, c - 0.72, c + 0.72, z, z + 0.08, 0, 0.17, 'lrtb')
      }
    }
    if (hi) mould(st, poly2(r0, low), hi ? [[0, 9.45], [0.3, 9.7], [0.34, 9.95], [0, 10.05]] : [[0, 9.5], [0.3, 9.9], [0, 10.05]], false, false)
    { const g = face([39.7, -21.3], pt(r0, low[0])); g.wall(st, 0, g.w, 0, 14.2) } // the joint between tower and front
    poly(st, [[39.7, -21.3] as XY, pt(r0, low[0]), ...poly2(r0 - 0.35, low), pt(r0, low[low.length - 1])].map((q): V3 => [...q, 14.2]), UP) // closes the wider lower floors
    mould(st, poly2(r0, low), hi ? [[0, 13.3], [0.12, 13.4], [0.12, 13.7], [0.35, 13.85], [0.35, 14.1], [-0.45, 14.25]] : [[0, 13.5], [0.35, 13.9], [0.35, 14.1], [-0.45, 14.25]], false, false)
    // shaft: a window between two strips on each of its eighteen planes, six storeys high
    const rows: [number, number][] = [[14.5, 15.8], [16.3, 18], [18.5, 20.2], [20.6, 22.3], [22.7, 24.4], [25, 26.7]]
    for (const i of full) {
      const f = face(pt(r1, i), pt(r1, i + 1)), c = f.w / 2, vis = Math.abs(i) < (hi ? 6 : 4), rs = vis ? rows : rows.slice(5), z0 = 14
      if (hi) f.grid(pl, 0, f.w, z0, 28.3, [rs.map(([b, t]): Win => ({ c, w: 1.02, b, t, v: 1, dep: 0.28 }))])
      else { poly(pl, [f.P(0, z0), f.P(f.w, z0), f.P(f.w, 28.3), f.P(0, 28.3)], f.n); f.block(wi, c - f.w * 0.3, c + f.w * 0.3, rs[0][0], 26.7, 0, 0.12, vis ? 'lrt' : 't') }
      if (hi) { const q = pt(r1, i + 1), e = ang(i + 1); const g = face([q[0] + 0.2 * Math.sin(e), q[1] - 0.2 * Math.cos(e)], [q[0] - 0.2 * Math.sin(e), q[1] + 0.2 * Math.cos(e)]); rib(pl, g.P(0.2, z0, -0.05), g.P(0.2, 27, -0.05), g.n, 0.24, 0.2); brackets(f, 0, f.w, 27.3, 27.85, 1.7, 0.42) }
    }
    const L = range(n).map((i) => pt(r1, i - N2)); if (hi) mould(st, L, [[0, 26.95], [0.2, 27.05], [0.2, 27.28], [0, 27.32]], true)
    mould(me, L, hi ? [[0, 27.85], [0.55, 27.92], [0.7, 28.2], [0.7, 28.45], [-0.4, 28.5]] : [[0, 27.6], [0.65, 28.1], [0.65, 28.45], [-0.4, 28.5]], true)
    lathe(cu, TC[0], TC[1], hi ? [[4.55, 28.4], [4.45, 29.3], [3.95, 30.25], [2.6, 31.15], [0.35, 31.6], [0, 32.05]] : [[4.55, 28.4], [4.35, 29.6], [2.9, 31.05], [0, 31.7]], hi ? 18 : 12)
    // the bay: a bowl with a lion's head, a tall window between carved strips, two putti and a shield
    const f = face([TC[0] + 5.05 * Math.cos(a0) + 1.9 * Math.sin(a0), TC[1] + 5.05 * Math.sin(a0) - 1.9 * Math.cos(a0)], [TC[0] + 5.05 * Math.cos(a0) - 1.9 * Math.sin(a0), TC[1] + 5.05 * Math.sin(a0) + 1.9 * Math.cos(a0)]), c = 1.9
    f.wall(st, 0, 3.8, 9.9, 15, [{ c, w: 1.5, b: 10.6, t: 13.3, v: 1, h: 1, dep: 0.27 }], 0.6)
    poly(st, [f.P(0, 15, 0.6), f.P(3.8, 15, 0.6), f.P(3.8, 15, -0.8), f.P(0, 15, -0.8)], UP)
    for (const s of [0, 3.8]) poly(st, [f.P(s, 9.9, -0.8), f.P(s, 9.9, 0.6), f.P(s, 15, 0.6), f.P(s, 15, -0.8)], s ? [f.u[0], f.u[1], 0] : [-f.u[0], -f.u[1], 0])
    if (hi) skin(st, [[0.25, 8.35, 0.05], [0.6, 8.55, 0.42], [0.88, 9.1, 0.72], [1, 9.75, 0.85]].map(([k, z, d]) => range(9).map((i) => { const t = (Math.PI * i) / 8; return f.P(c - 2 * k * Math.cos(t), z, -0.5 + (0.5 + d) * Math.sin(t) ** 0.6) })), false)
    else poly(st, [f.P(0.2, 9.9, 0.7), f.P(3.6, 9.9, 0.7), f.P(2.6, 8.5, 0), f.P(1.2, 8.5, 0)], [f.n[0], f.n[1], -0.5])
    f.block(st, -0.1, 3.9, 9.75, 10.05, -0.8, 0.85); f.block(st, -0.1, 3.9, 14.75, 15.05, -0.8, 0.85)
    only(hi, () => { knob(f, c, 9.15, 0.42, 1.25); for (const s of [0.45, 3.35]) { f.block(st, s - 0.3, s + 0.3, 10.05, 14.75, 0.6, 0.78, 'lr'); for (const k of range(4)) knob({ ...f, P: (a, b, d = 0) => f.P(a, b, d + 0.76) } as Face, s, 10.7 + k * 1.1, 0.2, 0.16) } for (const s of [-0.35, 4.15]) knob(f, s, 13.1, 0.36, 0.75) })
    const M = (e: number) => (x: number, y: number, z: number) => f.P(e + x, 15.05 + z, 0.2 + y)
    for (const s of [0.55, 3.25]) statue(M(s), 2.1, { sit: true, plain: true })
    const sh = range(hi ? 10 : 6).map((i): XY => [c + 0.62 * Math.cos((i * 2 * Math.PI) / (hi ? 10 : 6)), 16.05 + 0.95 * Math.sin((i * 2 * Math.PI) / (hi ? 10 : 6))]); f.prism(st, sh, -0.1, 0.5, true, [c, 16.05]); knob(f, c, 17.05, 0.4, 0.5)
  }

  // ---- the end: two bays with the gateway, gable, and the back
  {
    const Z3 = [15.9, 16.3, 18, 18.5, 20.2, 20.7, 22.2], B3: XY[] = hi ? [[0, 15.3], [0.2, 15.45], [0.34, 15.7], [0.34, 15.9], [0, 16]] : [[0, 15.3], [0.34, 15.7], [0, 16]]
    const gate = (c: number, gateY: number): Win => ({ c, w: 3, b: 0, t: 9.9, arch: true, dep: 5, glass: shade({ n: [0, gateY, 0] }, st, 3) }), pair = (c: number): Win[] => [-0.78, 0.78].map((e) => ({ c: c + e, w: 1.15, b: 11.8, t: 14.4, v: 1, h: 1 }))
    /** Takes a wall's triangles and gives those that face along or back from it, the sides of an opening, to the stone. */
    const lined = (f: Face): Part => { const p = new Part(); p.tri = (a, b, c, ua, ub, uc, N) => { const k = unit(cross(sub(b, a), sub(c, a))); (Math.abs(k[0] * f.n[0] + k[1] * f.n[1]) > 0.7 ? pl : st).tri(a, b, c, ua, ub, uc, N) }; return p }
    const end = (f: Face, out: number, cols: number[], g: number, second: number, rear: boolean) => { // `out`: the outer corner is at s = f.w (1) or 0 (-1)
      const S = (e: number) => (out > 0 ? f.w - e : e), G = S(g), Q = S(second)
      const low: Win[] = [{ c: Q, w: 2.3, b: 3.4, t: 5.2, dep: 0.4 }, { c: Q, w: 2.3, b: 6.7, t: 9.4, v: 3, h: 1 }]
      if (hi) { f.grid(pl, 0, f.w, 0, 10.8, [[gate(G, f.n[1])], low], 0, lined(f)) } else { f.wall(lined(f), Math.min(G - 1.5, f.w), G + 1.5, 0, 10.8, [gate(G, f.n[1])]); f.wall(pl, 0, G - 1.5, 0, 10.8, low.slice(1).filter((o) => o.c < G)); f.wall(pl, G + 1.5, f.w, 0, 10.8, low.slice(1).filter((o) => o.c > G)) }
      const openings = [gate(G, f.n[1]), low[0]].sort((a, b) => a.c - b.c); rustic(f, 0.02, f.w - 0.02, hi ? openings : [gate(G, f.n[1])])
      f.wall(pl, 0, f.w, 10.8, 15.9, [...pair(S(g + 0.1)), ...pair(Q)].sort((a, b) => a.c - b.c))
      arcs(f, st, G, 8.4, hi ? 1.5 : 1.58, 1.95, 0.16, hi ? 8 : 3); if (hi) for (const e of [-1.72, 1.72]) f.block(st, G + e - 0.2, G + e + 0.2, 6, 8.4, 0, 0.16, 'lr')
      only(hi, () => {
        for (const p of [S(g + 0.1), Q]) f.block(st, p - 1.6, p + 1.6, 11.5, 11.8, 0, 0.25); shelf(f, Q - 1.5, Q + 1.5, 10.1, 0.28, 0.35); f.block(st, Q - 1.35, Q + 1.35, 9.5, 10.1, 0, 0.14, 'lrb'); knob(f, Q, 9.85, 0.3, 0.4)
        for (const [z0, z1] of rear ? [] : [[6.55, 9.4], [3.4, 5.2]]) { for (const e of range(4)) f.block(dk, Q - 1.05 + e * 0.7 - 0.035, Q - 1.05 + e * 0.7 + 0.035, z0, z1, 0.1, 0.19, 'lrk'); for (const z of range(3)) f.block(dk, Q - 1.2, Q + 1.2, mix(z0, z1 - 0.08, z / 2), mix(z0, z1 - 0.08, z / 2) + 0.08, 0, 0.17, 'lrtbk') }
      })
      attic(f, cols.map(S).sort((a, b) => a - b), [], 0, f.w, [true, true], Z3, rear)
      mould(me, [[f.a[0], f.a[1]], [f.b[0], f.b[1]]], B3)
      return S
    }
    const A = face(T1, E1), SA = end(A, 1, [3.9, 5.45, 7, 8.55, 10.1].map((x) => x - 0.15), 3.8, 8.7, false)
    const B0: XY = [51.2, back(51.2)[1]], B = face(E2, B0), SB = end(B, -1, [3.6, 5.2, 6.8, 8.4], 3.8, 8, true)
    const g = face(E1, E2), mid = mixXY(E1, E2, 0.5)
    g.wall(pl, 0, g.w, 0, EAVES); mould(me, [E1, E2], B3); only(hi, () => { for (const i of range(8)) g.block(pl, 0.5 + i * 1.78, 0.9 + i * 1.78, 16, 23.7, 0, 0.2, 'lrtb') }); mould(st, [E1, E2], [[0, 5.7], [0.16, 5.8], [0.16, 6], [0, 6.05]])
    poly(pl, [[...E1, EAVES], [...E2, EAVES], [...mid, RIDGE + 0.3]], g.n)
    for (const [a, b] of [[E1, mid], [mid, E2]] as [XY, XY][]) { const za = a === mid ? RIDGE + 0.35 : EAVES + 0.1, zb = b === mid ? RIDGE + 0.35 : EAVES + 0.1, q = (p: XY, d: number, z: number): V3 => [p[0] + g.n[0] * d, p[1] + g.n[1] * d, z]; for (const [d0, d1, dz0, dz1, n] of [[0.15, 0.15, -0.3, 0.1, g.n], [-0.4, -0.4, -0.5, 0.1, [-g.n[0], -g.n[1], 0]], [-0.4, 0.15, 0.1, 0.1, UP], [0, 0.15, -0.3, -0.3, DN]] as [number, number, number, number, V3][]) poly(st, [q(a, d0, za + dz0), q(b, d0, zb + dz0), q(b, d1, zb + dz1), q(a, d1, za + dz1)], n) }
    mould(me, [T1, E1], CORN); mould(me, [E2, B0], CORN)
    lathe(st, mid[0] - 1.1, mid[1] + 0.3, [[0.75, 30], [0.75, 34], [0.95, 34.1], [0.95, 34.4], [0, 34.5]], 4, 0.9, true)
    // arched dormers with a low wall between them
    for (const e of [2.4, 5.3, 8.2]) {
      const c = SA(e), h = 1.0, q: XY[] = [[c - h, 24.4], [c + h, 24.4], [c + h, 26.2], ...range(hi ? 5 : 2).map((i): XY => { const t = (Math.PI * (i + 1)) / (hi ? 6 : 3); return [c + h * Math.cos(t), 26.2 + h * Math.sin(t)] }), [c - h, 26.2]]
      A.prism(pl, q, -3.6, -0.35, false, [c, 25.6]); A.block(wi, c - 0.62, c + 0.62, 24.9, 26.7, -0.4, -0.22, 'lrt')
      if (hi) { A.block(pn, c - 0.05, c + 0.05, 24.9, 26.62, -0.3, -0.14, 'lrt'); A.block(pn, c - 0.62, c + 0.62, 25.85, 25.97, -0.3, -0.13, 'tb'); arcs({ ...A, P: (a: number, b: number, d = 0) => A.P(a, b, d - 0.36) } as Face, me, c, 26.2, 0.98, 1.16, 0.18, 6, true) }
    }
    A.block(pl, SA(7.2), SA(3.4), 24.4, 25.7, -0.9, -0.45, 'lrtk')
    only(hi, () => { for (const e of [3.85, 6.75]) knob({ ...A, P: (a: number, b: number, d = 0) => A.P(a, b, d - 0.46) } as Face, SA(e), 25.15, 0.3, 0.12, wi) })
    for (const e of [5, 8.3]) { const c = SB(e); B.block(me, c - 1.1, c + 1.1, 25.6, 27.4, -4, -1, 'lrtb'); B.block(wi, c - 0.7, c + 0.7, 25.9, 27.05, -1.02, -0.86, 'lrt') }
  }

  // ---- side wing, courts and the back wing
  const CX = 33.6, WX = 51.2
  /** Rows of plain windows with sills, all columns alike. */
  const rowsOf = (f: Face, p: Part, s0: number, s1: number, z1: number, n: number, rows: XY[], w: number, bars = 0, skip: (i: number, j: number) => boolean = () => false, merge: XY[] = rows) => {
    if (!hi) n = Math.round(n * 0.45)
    const cs = range(n).map((i) => mix(s0, s1, (i + 0.5) / n)), use = hi ? rows : merge
    if (hi) f.grid(p, 0, f.w, 0, z1, cs.map((c, i) => use.map(([b, t], j): Win | null => (skip(i, j) ? null : { c, w, b, t, v: bars && t - b > 1.5 ? 1 : 0, h: bars > 1 && t - b > 1.9 ? 1 : 0, dep: 0.25 })).filter((x): x is Win => !!x)).filter((x) => x.length))
    else f.wall(p, 0, f.w, 0, z1, cs.flatMap((c, i) => use.map(([b, t], j): Win | null => (skip(i, j) ? null : { c, w, b, t })).filter((x): x is Win => !!x)))
    only(hi, () => { for (const [i, c] of cs.entries()) for (const [j, r] of rows.entries()) if (bars > 1 && !skip(i, j) && r[1] - r[0] > 1.5) sill(f, c, w, r[0], st) })
  }
  {
    const yb = back(WX)[1], ROW: XY[] = [[6.6, 8.9], [11.8, 14.4], [16.3, 18], [18.5, 20.2], [20.7, 22.2]], M: XY[] = [[6.6, 14.4], [16.3, 22.2]]
    const o = face([WX, yb], [WX, 32.2]); rowsOf(o, ct, 0.6, 38.6, 24.2, 11, ROW, 1.15, 0, () => false, M); mould(me, [[WX, yb], [WX, 32.2], [CX, 32.2], [CX, -8]], hi ? [[0, 22.7], [0.15, 22.8], [0.35, 23.05], [0.35, 23.25], [0, 23.35]] : [[0, 22.7], [0.35, 23.1], [0, 23.35]], false, false)
    face([WX, 32.2], [CX, 32.2]).wall(ct, 0, WX - CX, 17, 24.2)
    const i1 = face([CX, 32.2], [CX, back(CX)[1]]); i1.wall(ct, 0, 11, 17, 24.2); const inn = face([CX, 21.2], [CX, back(CX)[1]])
    const C5: XY[] = [[6.4, 8.6], [10.2, 15.4], [16.6, 21]] as XY[], C5m: XY[] = [[6.4, 21]]
    rowsOf(inn, ct, 0.6, inn.w - 0.6, 24.2, 8, C5, 1.15, 0, () => false, C5m)
    poly(me, [[CX, -9, 24.2], [CX + 2.4, -9, 24.2], [CX + 2.4, 32.2, 24.2], [CX, 32.2, 24.2]], UP); poly(me, [[WX - 2.4, -12, 24.2], [WX, -12, 24.2], [WX, 32.2, 24.2], [WX - 2.4, 32.2, 24.2]], UP); poly(me, [[CX + 2.4, 27.6, 24.2], [WX - 2.4, 27.6, 24.2], [WX - 2.4, 32.2, 24.2], [CX + 2.4, 32.2, 24.2]], UP)
    // its roof, hipped at the north end and running into the front roof
    const xa = CX + 2.3, xb = WX - 2.3, xm = (xa + xb) / 2, z = 24.15, yr = (front(43.7)[1] + back(xm)[1]) / 2 + 0.4 // just behind the front ridge
    if (process.env.DBG) console.log('ridge', xm, yr, front(43.7))
    poly(ti, [[xb, -13, z], [xb, 27.8, z], [xm, 21.3, 32.4], [xm, yr, 32.4]], [1, 0, 1]); poly(ti, [[xa, -11, z], [xa, 27.8, z], [xm, 21.3, 32.4], [xm, yr, 32.4]], [-1, 0, 1]); poly(ti, [[xa, 27.8, z], [xb, 27.8, z], [xm, 21.3, 32.4]], [0, 1, 1])
    // the back of the front range on the court
    const q = face([CX, back(CX)[1]], [13.1, back(13.1)[1]]); rowsOf(q, ct, 0.5, q.w - 0.5, EAVES, 7, [...C5, [22, 23.4]], 1.05, 0, () => false, [[6.4, 23.4]]); mould(me, [[CX, back(CX)[1]], [13.1, back(13.1)[1]], [0, back(0)[1]]], CORN, false, false)
    // stair block, link and the south side of the reading rooms
    { const g = face([13.1, back(13.1)[1]], [0, back(0)[1]]); g.wall(ct, 0, g.w, 20.3, EAVES) }
    const sb = face([13.1, -8.6], [13.1, 2]); sb.wall(ct, 0, sb.w, 0, 20.5, hi ? [{ c: 6.3, w: 1.6, b: 6.4, t: 18, v: 1, h: 3 }] : []); const sn = face([13.1, 2], [9.9, 2]); sn.wall(ct, 0, sn.w, 0, 20.5); face([9.9, 2], [0, 2]).wall(ct, 0, 9.9, 20.1, 20.5)
    const ln = face([9.9, 2], [9.9, 21.2]); rowsOf(ln, ct, 0.5, ln.w - 0.5, 20.2, 6, [[6.4, 8.6], [10.2, 14.6], [16.2, 18]], 1.1, 0, () => false, [[6.4, 18]])
    const so = face([9.9, 21.2], [CX, 21.2]); rowsOf(so, ct, 0.5, so.w - 0.5, 18.45, 7, [[6.4, 8.6], [10.2, 14.6], [16.2, 17.6]], 1.1, 0, () => false, [[6.4, 17.6]])
    poly(me, [[0, back(0)[1], 20.5], [13.1, back(13.1)[1], 20.5], [13.1, 2, 20.5], [0, 2, 20.5]], UP); poly(me, [[5.3, 2, 20.2], [9.9, 2, 20.2], [9.9, 21.3, 20.2], [5.3, 21.3, 20.2]], UP)
    poly(me, [[5.3, 0, 20.2], [5.3, 27, 20.2], [0, 27, 21.6], [0, 0, 21.6]], UP)
    face([9.9, 21.2], [18.5, 21.2]).wall(ct, 0, 8.6, 18.45, 19.2); face([9.9, 21.3], [0, 21.3]).wall(ct, 0, 9.9, 17.5, 20.2); late.push(() => { for (const k of [-1, 1]) poly(ct, [[k * 9.9, 21.3, 18.4], [0, 21.3, 18.4], [0, 21.3, 20.2], [k * 9.9, 21.3, 20.2]], [0, -1, 0]) })
    // ---- back wing on Philipp-Rosenthal-Strasse
    const TOP = 18.45, PAR = 19.5
    const n = face([58.8, 42.4], [23.3, 42.4]); rowsOf(n, ct, 0.5, n.w - 0.3, TOP, 12, [[3.9, 5.9], [8.3, 11.4], [12.4, 13.6], [14.5, 15.6]], 1.35, 1, () => false, [[3.9, 5.9], [8.3, 15.6]])
    const e = face([58.8, 28.7], [58.8, 42.4]); rowsOf(e, ct, 0.5, e.w - 0.5, TOP, 5, [[3.9, 5.9], [8.3, 11.4], [12.4, 13.6], [14.5, 15.6]], 1.35, 1, () => false, [[3.9, 5.9], [8.3, 15.6]]); const s1 = face([WX, 28.7], [58.8, 28.7]); s1.wall(ct, 0, s1.w, 0, TOP, [{ c: 4, w: 1.35, b: 8.3, t: 11.4, v: 1, h: 1 }])
    face([23.3, 42.4], [23.3, 44.8]).wall(ct, 0, 2.4, 0, PAR)
    const cn = (z: number): XY[] => hi ? [[0, z], [0.12, z + 0.1], [0.12, z + 0.5], [0.3, z + 0.6], [0.55, z + 0.9], [0.55, z + 1.1], [0, z + 1.2]] : [[0, z + 0.2], [0.55, z + 0.9], [0, z + 1.2]]
    mould(st, [[WX, 28.7], [58.8, 28.7], [58.8, 42.4], [23.3, 42.4], [23.3, 44.8], [0, 44.8]], cn(16.05), false, false); if (hi) mould(st, [[WX, 28.7], [58.8, 28.7], [58.8, 42.4], [23.3, 42.4], [23.3, 44.8], [0, 44.8]], [[0, 0], [0.18, 0], [0.18, 3.35], [0, 3.55]], false, false)
    const C = (x: number) => 23.3 - x, m = face([23.3, 44.8], [0, 44.8]), tall = range(8).map((i) => 1.1 + 2.2 * i)
    if (hi) m.grid(ct, 0, m.w, 0, PAR, tall.map((x, i): Win[] => [...(i > 1 ? [{ c: C(x), w: 1.15, b: 3.9, t: 5.9, dep: 0.3 }] : []), ...(i > 5 ? [{ c: C(x), w: 1.1, b: 6.9, t: 8.4, v: 1, h: 1, dep: 0.3 }] : []), { c: C(x), w: 1.3, b: 10.3, t: 15.1, v: 0, h: 0, dep: 0.45 }]))
    else m.wall(ct, 0, m.w, 0, PAR, tall.flatMap((x): Win[] => [{ c: C(x), w: 1.3, b: 10.3, t: 15.1 }]))
    only(hi, () => { for (const [i, x] of tall.entries()) { const c = C(x); m.block(pn, c - 0.65, c + 0.65, 11.1, 11.22, -0.45, -0.27, 'tb'); if (i > 1) for (const k of [-0.28, 0, 0.28]) m.block(dk, c + k - 0.04, c + k + 0.04, 3.9, 5.9, -0.3, -0.14, 'lr'); if (i > 5) sill(m, c, 1.3, 10.3) } for (const x of [4.3, 8.6, 12.9]) { const c = C(x); m.prism(st, range(10).map((k): XY => [c + 0.55 * Math.cos((k * Math.PI) / 5), 18.35 + 0.55 * Math.sin((k * Math.PI) / 5)]), 0, 0.12, false, [c, 18.35]); knob(m, c, 18.35, 0.36, 0.42) } })
    // balcony on consoles
    m.block(st, C(13), C(0), 9.05, 9.4, 0, 1.5, 'ltb'); m.block(st, C(13), C(0), 10.25, 10.45, 1.15, 1.45, 'ltbk')
    if (hi) { for (const x of [0.01, 4.5, 9, 12.6]) m.block(st, C(x + (x < 1 ? 0.4 : 0.35)), C(x < 1 ? 0 : x - 0.35), 9.4, 10.25, 1.12, 1.5, 'lrk'); for (const i of range(16)) { const x = 0.8 + i * 0.77; if ([4.5, 9, 12.6].some((v) => Math.abs(v - x) < 0.45)) continue; const q = m.P(C(x), 0, 1.3); lathe(st, q[0], q[1], [[0.13, 9.4], [0.07, 10.25]], 4, Math.PI / 4) } } else m.block(st, C(13), C(0), 9.4, 10.25, 1.2, 1.4, 'lk')
    m.block(st, C(13), C(12.7), 9.4, 10.45, 0, 1.45, 'lrt')
    for (const x of [4.6, 9.4, 11.9]) { const c = C(x), w = 0.38; for (const [z0, z1, d] of hi ? [[8.55, 9.05, 1.3], [7.9, 8.55, 0.85], [7.3, 7.9, 0.4]] : [[8, 9.05, 1]]) m.block(st, c - w, c + w, z0, z1, 0, d, 'lrb') }
    poly(me, [[18, 21.2, TOP], [WX, 21.2, TOP], [WX, 42.4, TOP], [18, 42.4, TOP]], UP); poly(me, [[WX, 28.7, TOP], [58.8, 28.7, TOP], [58.8, 42.4, TOP], [WX, 42.4, TOP]], UP)
    poly(me, [[0, 21.2, 19.2], [18.5, 21.2, 19.2], [18.5, 42.4, 19.2], [0, 42.4, 19.2]], UP); poly(me, [[0, 42.4, 19.2], [23.3, 42.4, 19.2], [23.3, 44.8, 19.2], [0, 44.8, 19.2]], UP); face([18.5, 21.2], [18.5, 42.4]).wall(ct, 0, 21.2, 18, 19.2)
    for (const [a, b] of [[[23.3, 44.8], [0, 44.8]]] as [XY, XY][]) { const f = face(a, b); f.block(me, -0.07, f.w, PAR - 0.02, PAR + 0.14, -0.35, 0.08, 'ltbk'); poly(ct, [f.P(0.3, 19.1, -0.3), f.P(f.w, 19.1, -0.3), f.P(f.w, PAR, -0.3), f.P(0.3, PAR, -0.3)], [0, -1, 0]) }
    face([23, 42.2], [23, 44.8]).b; poly(ct, [[23, 42.4, 18.4], [23, 44.8, 18.4], [23, 44.8, PAR], [23, 42.4, PAR]], [-1, 0, 0]); poly(ct, [[18.5, 42.4, 18.4], [23.3, 42.4, 18.4], [23.3, 42.4, 19.2], [18.5, 42.4, 19.2]], [0, -1, 0]); poly(ct, [[22.95, 42.4, 19.2], [23.3, 42.4, 19.2], [23.3, 42.4, PAR], [22.95, 42.4, PAR]], [0, -1, 0]); poly(me, [[22.9, 42.4, PAR], [23.4, 42.4, PAR], [23.4, 44.8, PAR], [22.9, 44.8, PAR]], UP)
  }

  // a wall down the middle of the front range, so that no joint looks through the building
  late.push(() => { const q = [0, ...S0.slice(0, 4), 43.7].map((s): XY => mixXY(front(s), back(front(s)[0]), 0.5)); for (const k of [-1, 1]) for (const i of range(q.length - 1)) for (const d of [-1, 1]) { const A = q[i], B = q[i + 1]; poly(pl, [[k * A[0], A[1], 0.3], [k * B[0], B[1], 0.3], [k * B[0], B[1], 23.9], [k * A[0], A[1], 23.9]], [0, d, 0]) } })
  // ---- roof of the front range with its eyebrow dormers
  {
    const ss = [0, ...S0.slice(0, 4), 43.7, 51.5].map((s) => ({ f: front(s), r: front(s) as XY, b: back(front(s)[0]) })), rows = ss.map(({ f, b }) => { const o = (p: XY, k: number): XY => { const l = Math.hypot(p[0] - 0, p[1] - YC); return [(p[0] / l) * (l + k), YC + ((p[1] - YC) / l) * (l + k)] }; return { a: o(f, -0.3) as XY, r: mixXY(f, b, 0.5), c: b } })
    rows.push({ a: [59.1, -27.2], r: mixXY(E1, E2, 0.5), c: [62, -13.8] }); rows[0].a[0] = 0
    const ez = (c: XY) => c[0] > CX - 3 ? 24.1 : EAVES - 0.1; for (const i of range(rows.length - 1)) { const A = rows[i], B = rows[i + 1]; poly(ti, [[...A.a, EAVES - 0.1], [...B.a, EAVES - 0.1], [...B.r, RIDGE], [...A.r, RIDGE]], [0, -1, 1]); poly(ti, [[...A.c, ez(A.c)], [...B.c, ez(B.c)], [...B.r, RIDGE], [...A.r, RIDGE]], [0, 1, 1]) }
    const eyebrow = (p: XY, dir: XY, h: number, w: number, z: number, run: number) => { // front arch of glass in a zinc hood that runs back into the slope
      const n = hi ? 4 : 3, u: XY = [-dir[1], dir[0]], q = (e: number, y: number, d: number): V3 => [p[0] + u[0] * e + dir[0] * d, p[1] + u[1] * e + dir[1] * d, z + y]
      const arc = (k: number) => range(n + 1).map((i): XY => { const t = (Math.PI * i) / n; return [w * k * Math.cos(t), h * k * Math.sin(t)] }), O = arc(1), I = arc(0.78), F: V3 = [dir[0], dir[1], 0]
      for (const i of range(n)) { const a = O[i], b = O[i + 1], m: V3 = [u[0] * (a[0] + b[0]), u[1] * (a[0] + b[0]), (a[1] + b[1]) * 1.2]; poly(me, [q(a[0], a[1], 0), q(b[0], b[1], 0), q(b[0], b[1], -b[1] * run), q(a[0], a[1], -a[1] * run)], m); if (hi) { poly(me, [q(...a, 0), q(...b, 0), q(...I[i + 1], 0), q(...I[i], 0)], F); poly(me, [q(...I[i], 0), q(...I[i + 1], 0), q(...I[i + 1], -0.15), q(...I[i], -0.15)], [-m[0], -m[1], -m[2]]) } }
      const G = hi ? I : O, d = hi ? -0.15 : 0; for (const i of range(n - 1)) poly(wi, [q(...G[0], d), q(...G[i + 1], d), q(...G[i + 2], d)], F)
      if (hi) { const c = q(0, 0, -0.08); rib(pn, add(c, [0, 0, 0]), q(0, h * 0.78, -0.08), F, 0.05, 0.05) }
    }
    const on = (k: number, r: number): XY => { const t = (k * BAY) / R; return [(R + r) * Math.sin(t), YC + (R + r) * Math.cos(t)] }
    for (const k of range(12).map((i) => i + 1)) { const t = (k * BAY) / R; eyebrow(on(k, 0.1), [-Math.sin(t), -Math.cos(t)], 1, 1.08, EAVES + 0.25, 0.9) }
    for (const x of hi ? [15, 18.2, 21.4, 24.6, 27.8, 31] : [18, 27]) { const b = back(x); eyebrow([x, b[1] - 0.15], [0.06, 1], 1, 1.08, EAVES + 0.25, 0.9) }
  }
  mirror(all)

  // ================================================================ the middle
  const mid0 = street(-KS[0], KS[0], front(-S0[0]), front(S0[0]))
  {
    const planes: [Face, (k: number) => number, number[], XY][] = [[mid0.f, mid0.at, [-1, 0, 1], [0, mid0.f.w]]]
    for (const s of [-1, 1]) { const a = front(s > 0 ? S0[0] : -S0[1]), b = front(s > 0 ? S0[1] : -S0[0]), f = face(a, b); planes.push([f, (k) => ((s > 0 ? k - KS[0] : k + KS[1]) / (KS[1] - KS[0])) * f.w, [2, 3, 4].map((k) => k * s), s > 0 ? [0, f.w + 1.45] : [-1.45, f.w]]) }
    for (const [f, at, ks, [s0, s1]] of planes) {
      const DD = -0.45 // doors and grilles stand deep between the pilasters
      f.cut(st, s0, s1, 0, 10, ks.filter((k) => Math.abs(k) < 4).map((k) => ({ c: at(k), w: 1.64, b: Math.abs(k) < 2 ? 4.2 : 6.25, t: 8.85, dep: 0.3 - DD, glass: shade(f, wi, 0.1) })).sort((a, b) => a.c - b.c), 0.3)
      if (s0 < 0 || s1 > f.w) { const e = s0 < 0 ? s0 : s1, k = s0 < 0 ? -1 : 1; poly(st, [f.P(e, 0, 0), f.P(e, 0, 0.3), f.P(e, 10, 0.3), f.P(e, 10, 0)], [f.u[0] * k, f.u[1] * k, 0]) }
      f.block(st, s0 - (s0 < 0 ? 0.3 : 0), s1 + (s1 > f.w ? 0.3 : 0), 10, 10.4, 0, 1.1, 'lrb'); f.block(st, s0 - (s0 < 0 ? 0.55 : 0), s1 + (s1 > f.w ? 0.55 : 0), 10.4, 10.72, 0, 1.45, 'lrtb')
      const main = ks.includes(0), ps = main ? [-0.5, 0.5] : ks[0] * ks[1] > 0 && ks[0] > 0 ? [1.5, 2.5, 3.5, 4.5] : [-4.5, -3.5, -2.5, -1.5]
      for (const k of ps) { const c = at(k), w = 0.58; f.block(st, c - w, c + w, 0, 9.55, 0.3, 0.88, 'lrt'); f.block(st, c - w - 0.1, c + w + 0.1, 9.55, 10.02, 0.3, 1.02, hi ? 'lrb' : 'lr'); only(hi, () => { for (const e of range(3)) f.block(st, c - 0.36 + e * 0.36 - 0.09, c - 0.36 + e * 0.36 + 0.09, 4.7, 9.45, 0.88, 0.94, 'lrt') })
        if (Math.abs(k) < 2) { f.block(lp, c - 0.13, c + 0.13, 6.95, 8.05, 0.88, 1.2, 'lrtb'); if (hi) { f.block(dk, c - 0.17, c + 0.17, 6.7, 6.95, 0.88, 1.24); f.block(dk, c - 0.17, c + 0.17, 8.05, 8.15, 0.88, 1.24) } }
        if (Math.abs(k) < 3) statue((x, y, z) => f.P(c + x, (hi ? 10.95 : 10.72) + z, 0.72 + y), 2.45, { arm: [1, -1, 0][Math.abs(Math.round(k * 2 + 5)) % 3], raise: k === -1.5 })
        if (hi && Math.abs(k) < 3) f.block(st, c - 0.5, c + 0.5, 10.72, 10.95, 0.25, 1.2, 'lrt')
      }
      const gilt = (c: number, z0: number, z1: number) => {
        if (!hi) return
        for (const e of range(6)) f.block(go, c - 0.7 + e * 0.28 - 0.05, c - 0.7 + e * 0.28 + 0.05, z0, z1, DD, DD + 0.1, 'lr')
        const n = Math.round((z1 - z0) / 0.43); for (const i of range(n + 1)) { const z = mix(z0 + 0.05, z1 - 0.05, i / n); f.block(go, c - 0.82, c + 0.82, z - 0.05, z + 0.05, DD, DD + 0.12, 'tb') }
      }
      for (const k of ks) {
        const c = at(k)
        if (Math.abs(k) < 2) {
          f.block(st, c - 0.82, c + 0.82, 7.4, 7.6, DD, DD + 0.2, hi ? 'tb' : ''); gilt(c, 7.6, 8.85)
          if (!hi) for (const e of [-0.4, 0.4]) f.block(go, c + e - 0.2, c + e + 0.2, 4.6, 7.2, DD, DD + 0.1, '')
          only(hi, () => { f.block(st, c - 0.05, c + 0.05, 4.2, 7.4, DD, DD + 0.1, 'lr'); for (const e of [-0.4, 0.4]) for (const i of range(4)) { const z = 4.68 + i * 0.76; f.prism(go, range(8).map((j): XY => [c + e + 0.32 * Math.cos(((j + 0.5) * Math.PI) / 4), z + 0.32 * Math.sin(((j + 0.5) * Math.PI) / 4)]), DD, DD + 0.1, false, [c + e, z]) } f.block(st, c - 1, c + 1, 9.05, 9.2, 0.3, 0.55) })
          only(hi, () => skin(st, [[0.1, 9.02, 0.3], [0.27, 9.2, 0.36], [0.32, 9.5, 0.4], [0.3, 9.75, 0.38], [0.12, 9.95, 0.25]].map(([r, z, d]) => range(6).map((j) => f.P(c + r * Math.cos((j * Math.PI) / 3), z, 0.32 + d * (1 + Math.sin((j * Math.PI) / 3)) * 0.7))), true))
        } else if (Math.abs(k) < 4) { gilt(c, 6.25, 8.85); f.block(st, c - 0.95, c + 0.95, 5.95, 6.25, 0.3, 0.6); only(hi, () => { f.block(st, c - 0.8, c + 0.8, 9.1, 9.8, 0.3, 0.5); f.block(st, c - 0.9, c + 0.9, 8.95, 9.1, 0.3, 0.56) }) } else {
          only(hi, () => { for (const z of [5.8, 7.2, 8.6]) { f.prism(st, range(8).map((j): XY => [c + 0.5 * Math.cos((j * Math.PI) / 4), z + 0.5 * Math.sin((j * Math.PI) / 4)]), 0.3, 0.45, false, [c, z]); knob({ ...f, P: (a: number, b: number, d = 0) => f.P(a, b, d + 0.44) } as Face, c, z, 0.28, 0.16) } })
          // coat of arms between two holders
          f.block(st, c - 1.55, c + 1.55, 10.72, 11, 0, 1.1, 'lrt')
          const n = hi ? 12 : 7, ov = (r: number, h: number): XY[] => range(n).map((j) => [c + r * Math.cos((j * 2 * Math.PI) / n), 12.35 + h * Math.sin((j * 2 * Math.PI) / n)]); f.prism(st, ov(1, 1.38), 0, 0.34, false, [c, 12.35]); if (hi) { f.prism(st, ov(0.62, 0.85), 0.34, 0.55, false, [c, 12.35]); knob(f, c, 13.6, 0.35, 0.55) }
          for (const s of [-1, 1]) statue((x, y, z) => f.P(c + s * 1.15 + x, 11 + z, 0.55 + y), 2.45, { plain: true })
          if (hi) { const L = k < 0 ? ['KORPER UND STIMME', 'LEIHT DIE SCHRIFT DEM', 'STUMMEN GEDANCEN', 'DURCH DER', 'IAHRHUNDERTE STROM', 'TRAGT IHN', 'DAS REDENDE BLATT'] : []; void L }
        }
      }
    }
    // steps with their cheek walls and stone balls
    const n = hi ? 9 : 3, rise = 2 / n, go1 = 4 / n
    for (const i of range(n + 1)) {
      const z = 4.2 - i * rise, h = 5.4 + (i * 5.6) / n, y = -21.4 - i * go1, q = K.faces([[-h, y], [h, y], [h, -19], [-h, -19]]), z0 = i === n ? 0 : z - rise - 0.02, yb = i ? y + go1 : -18.4, hb = i ? h - 5.6 / n : 0
      q[0].wall(st, 0, 2 * h, z0, z); for (const k of [1, 3]) q[k].wall(st, 0, q[k].w, z0, z)
      if (!i) poly(st, [[-h, y, z], [h, y, z], [h, -18.4, z], [-h, -18.4, z]], UP)
      else { poly(st, [[-h, y, z], [h, y, z], [h, yb, z], [-h, yb, z]], UP); for (const s of [-1, 1]) poly(st, [[s * hb, yb, z], [s * h, yb, z], [s * h, -19, z], [s * hb, -19, z]], UP) }
    }
    for (const s of [-1, 1]) {
      const x0 = s > 0 ? 5.4 : -9.7, q = K.faces([[x0, -21.9], [x0 + 4.3, -21.9], [x0 + 4.3, -18.8], [x0, -18.8]]); for (const f of q) f.wall(st, 0, f.w, 0, 4.9); poly(st, [[x0, -21.9, 4.9], [x0 + 4.3, -21.9, 4.9], [x0 + 4.3, -18.8, 4.9], [x0, -18.8, 4.9]], UP)
      if (hi) for (const x of [x0 + 0.55, x0 + 3.75]) lathe(st, x, -21.35, hi ? [[0.2, 4.88], [0.37, 5.02], [0.44, 5.3], [0.37, 5.6], [0.18, 5.74], [0, 5.78]] : [[0.25, 4.88], [0.44, 5.3], [0, 5.75]], hi ? 8 : 5)
      if (hi) { const f = q[0]; limb(dk, [s * 6.1, -21.35, 5.75], [s * 9.0, -21.35, 5.75], 0.04, 0.04, 4); limb(dk, [s * 5.8, -22.05, 5.2], [s * 10.3, -24.9, 3.3], 0.045, 0.045, 4); for (const k of [0.15, 0.85]) { const p: V3 = [mix(s * 5.8, s * 10.3, k), mix(-22.05, -24.9, k), mix(5.2, 3.3, k)]; limb(dk, p, [p[0], p[1], p[2] - 1.15], 0.035, 0.035, 4) } void f }
    }
    // the iron clock between the two halves of the name
    const f = mid0.f, c = f.w / 2, r = 1.72, zc = 21.05
    const disc = (p: Part, r0: number, r1: number, d0: number, d1: number, n: number) => range(n).forEach((i) => { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, q = (k: number, t: number, d: number) => f.P(c + k * Math.sin(t), zc + k * Math.cos(t), d), m: V3 = [f.u[0] * Math.sin((a + b) / 2), f.u[1] * Math.sin((a + b) / 2), Math.cos((a + b) / 2)]; poly(p, [q(r0, a, d1), q(r1, a, d1), q(r1, b, d1), q(r0, b, d1)], f.n); poly(p, [q(r1, a, d0), q(r1, b, d0), q(r1, b, d1), q(r1, a, d1)], m); if (r0) poly(p, [q(r0, a, d0), q(r0, b, d0), q(r0, b, d1), q(r0, a, d1)], [-m[0], -m[1], -m[2]]); if (r0) poly(p, [q(r0, a, d0), q(r1, a, d0), q(r1, b, d0), q(r0, b, d0)], [-f.n[0], -f.n[1], 0]) })
    if (!hi) { f.block(dk, c - 2, c + 2, 19.05, 23.05, 0, 0.9, 'lrtb'); disc(go, 1.5, 1.85, 0.9, 1.05, 10) } else {
      for (const e of [-1.9, 1.9]) for (const z of [19.15, 22.9]) f.block(dk, c + e - 0.06, c + e + 0.06, z - 0.06, z + 0.06, 0, 0.52) // stays to the wall
      for (const i of range(9)) { const e = -2 + i * 0.5; f.block(dk, c + e - 0.05, c + e + 0.05, 19, 23.1, 0.5, 0.72, 'lrtbk'); f.block(dk, c - 2, c + 2, 19 + i * 0.5, 19.1 + i * 0.5, 0.52, 0.7, 'lrtbk') }
      disc(dk, 1.15, 1.95, 0.5, 0.85, 20); disc(dk, 0, 1.15, 0.5, 0.74, 20); disc(go, 0, 0.26, 0.74, 1, 8)
      const D: Record<string, Pt[][]> = { '0': [[[0.1, 0.1], [0.5, 0.1], [0.5, 0.9], [0.1, 0.9], [0.1, 0.1]]], '1': [[[0.05, 0.7], [0.3, 0.95], [0.3, 0]]], '2': [[[0.05, 0.8], [0.3, 0.95], [0.52, 0.7], [0.05, 0.05], [0.6, 0.05]]], '3': [[[0.05, 0.95], [0.5, 0.95], [0.25, 0.55], [0.52, 0.35], [0.3, 0.05], [0.05, 0.1]]], '4': [[[0.42, 0], [0.42, 0.95], [0.02, 0.3], [0.6, 0.3]]], '5': [[[0.5, 0.95], [0.12, 0.95], [0.1, 0.55], [0.45, 0.55], [0.5, 0.25], [0.3, 0.05], [0.05, 0.1]]], '6': [[[0.45, 0.95], [0.1, 0.4], [0.15, 0.08], [0.45, 0.08], [0.5, 0.42], [0.12, 0.45]]], '7': [[[0.05, 0.95], [0.55, 0.95], [0.22, 0]]], '8': [[[0.3, 0.52], [0.1, 0.74], [0.3, 0.95], [0.5, 0.74], [0.3, 0.52], [0.07, 0.27], [0.3, 0.05], [0.53, 0.27], [0.3, 0.52]]], '9': [[[0.15, 0.05], [0.5, 0.6], [0.45, 0.92], [0.15, 0.92], [0.1, 0.58], [0.48, 0.55]]] }
      for (const i of range(12)) { const t = ((i + 1) * Math.PI) / 6, s = `${i + 1}`, X = c + 1.58 * Math.sin(t), Y = zc + 1.58 * Math.cos(t), w = s.length * 0.62; [...s].forEach((d, j) => strokes(go, D[d], { width: 0.17, depth: 0.07, lines: [0.05, 0.95], place: (u, v, o) => f.P(X + (u + j * 0.62 - w / 2) * 0.56, Y + (v - 0.5) * 0.56, 0.85 + o) })) }
      for (const [t, l, w] of [[2 * Math.PI * (1.65 / 12), 0.95, 0.09], [2 * Math.PI * (43 / 60), 1.45, 0.06]] as [number, number, number][]) { const a: XY = [Math.sin(t), Math.cos(t)], b: XY = [a[1], -a[0]], q = (x: number, y: number): XY => [c + a[0] * x + b[0] * y, zc + a[1] * x + b[1] * y]; f.prism(go, [q(-0.45, -w), q(l * 0.75, -w * 1.5), q(l, 0), q(l * 0.75, w * 1.5), q(-0.45, w)], 1.0, 1.08, true) }
    }
  }
  // the name on its two iron grilles
  only(hi, () => { for (const s of [-1, 1]) { const a = front(s > 0 ? S0[0] : -S0[1]), b = front(s > 0 ? S0[1] : -S0[0]), f = face(a, b), c = s > 0 ? 1.5 * BAY - 1.5 * BAY + 0.1 : f.w - 0.1, g = mid0.f, x = s > 0 ? g.w : 0; void c; void f; const h = face(front(s > 0 ? 2.55 : -6.75), front(s > 0 ? 6.75 : -2.55)); void x; h.block(dk, 0, h.w, 20.72, 21.66, 0.3, 0.42, 'lrtbk'); text(h, s < 0 ? 'DEUTSCHE' : 'BÜCHEREI', h.w / 2, 20.88, 0.6, 0.42, go, 0.17, 0.78) } })
  // dome over the staircase, with the little roof that ties it to the ridge
  lathe(cu, 0, -2.5, hi ? [[4.45, 20], [4.45, 35.2], [4.65, 35.25], [4.65, 35.5], [4.3, 35.9], [3.2, 36.9], [1.8, 37.45], [0, 37.65]] : [[4.45, 20], [4.45, 35.4], [3.1, 36.9], [0, 37.65]], hi ? 24 : 12)
  for (const s of [-1, 1]) poly(ti, [[0, -12.1, 32.6], [0, -5.5, 31.9], [s * 3.6, -4.6, 27.9], [s * 3.6, -8.6, 27.9]], [s, 0, 1])
  for (const s of [-1, 1]) poly(ct, [[s * 3.6, -8.6, 27.95], [s * 3.6, -4.6, 27.95], [s * 3.6, -4.6, 21.5]], [s, 0, 0])
  // eyebrow in the middle, lantern over the reading room, gable of its roof, entrance under the balcony
  { const z = EAVES + 0.25, y = -18.2 + 0.1, n = hi ? 4 : 3, q = (i: number, k: number, d: number): V3 => [1.08 * k * Math.cos((Math.PI * i) / n), y + d, z + 1 * k * Math.sin((Math.PI * i) / n)]; for (const i of range(n)) { const h = (j: number) => 0.95 * Math.sin((Math.PI * j) / n) * 0.9, t = (Math.PI * (i + 0.5)) / n; poly(me, [q(i, 1, 0), q(i + 1, 1, 0), q(i + 1, 1, h(i + 1)), q(i, 1, h(i))], [Math.cos(t), 0, Math.sin(t)]); if (hi) { poly(me, [q(i, 1, 0), q(i + 1, 1, 0), q(i + 1, 0.78, 0), q(i, 0.78, 0)], [0, -1, 0]); poly(me, [q(i, 0.78, 0), q(i + 1, 0.78, 0), q(i + 1, 0.78, 0.15), q(i, 0.78, 0.15)], [-Math.cos(t), 0, -Math.sin(t)]) } } const k = hi ? 0.78 : 1, d = hi ? 0.15 : 0; for (const i of range(n - 1)) poly(wi, [q(0, k, d), q(i + 1, k, d), q(i + 2, k, d)], [0, -1, 0]) }
  lathe(me, 0, 32.8, [[6.5, 19.1], [6.5, 21.2], [6.2, 21.35], [0, 21.5]], hi ? 12 : 8, 0.26, true); lathe(wi, 0, 32.8, [[2.3, 21.4], [2.3, 22.7]], 4, Math.PI / 4, true); lathe(me, 0, 32.8, hi ? [[2.3, 22.7], [2.5, 22.7], [2.5, 22.9], [0, 23.5]] : [[2.3, 22.7], [0, 23.5]], 4, Math.PI / 4, true)
  poly(ct, [[-5.3, 27, 19], [5.3, 27, 19], [5.3, 27, 20.2], [0, 27, 21.6], [-5.3, 27, 20.2]], [0, 1, 0]); for (const s of [-1, 1]) poly(ct, [[s * 5.3, 21.2, 19], [s * 5.3, 27, 19], [s * 5.3, 27, 20.2], [s * 5.3, 21.2, 20.2]], [s, 0, 0])
  { const f = face([2.4, 44.8], [-2.4, 44.8]); f.block(st, 0, 4.8, 6.15, 6.5, 0, 0.5); poly(wi, [f.P(0.4, 3.6, 0.07), f.P(4.4, 3.6, 0.07), f.P(4.4, 6.15, 0.07), f.P(0.4, 6.15, 0.07)], f.n); for (const [a, b] of [[0.25, 0.5], [1.5, 1.9], [2.9, 3.3], [4.3, 4.55]]) f.block(st, a, b, 3.5, 6.15, 0, 0.28, 'lr'); only(hi, () => { f.block(st, 0.5, 4.3, 3.5, 3.7, 0, 0.28, 't'); for (const [x, w] of [[1.95, 0.1], [2.35, 0.1], [2.75, 0.1]]) f.block(pn, x, x + w, 3.7, 6.15, 0.07, 0.15, 'lr'); for (const z of [3.8, 4.5, 5.35]) f.block(pn, 1.95, 2.85, z, z + 0.1, 0.07, 0.15, 'tb'); for (const x of [1, 3.8]) for (const i of range(5)) rib(st, f.P(x - 0.5, 4.05 + i * 0.45, 0.07), f.P(x + 0.5, 4.05 + i * 0.45, 0.07), f.n, 0.06, 0.08); const c = 2.4; f.prism(st, range(10).map((k): XY => [c + 0.55 * Math.cos((k * Math.PI) / 5), 18.35 + 0.55 * Math.sin((k * Math.PI) / 5)]), 0, 0.12, false, [c, 18.35]); knob(f, c, 18.35, 0.36, 0.42) }); for (const [z0, z1, d] of hi ? [[8.55, 9.05, 1.3], [7.9, 8.55, 0.85], [7.3, 7.9, 0.4]] : [[8, 9.05, 1]]) f.block(st, 2.02, 2.78, z0, z1, 0, d, 'lrb') }
  // music reading room in the west court
  { const Q: XY[] = [[-25, -7.2], [-19.5, -7], [-16.6, 15], [-28, 10.8]], f = K.faces(Q), z = [14.8, 14.8, 14.8, 14.8]; f.forEach((g, i) => { const za = z[i], zb = z[(i + 1) % 4]; poly(wi, [g.P(0, 0), g.P(g.w, 0), g.P(g.w, zb), g.P(0, za)], g.n); if (hi) { const m = Math.round(g.w / 1.6); for (const k of range(m + 1)) { const s = (g.w * k) / m; rib(me, g.P(s, 2), g.P(s, mix(za, zb, k / m)), g.n) } for (const h of [5.5, 9]) rib(me, g.P(0, h), g.P(g.w, h), g.n) } }); mould(pn, Q, [[0, 14.2], [0.3, 14.5], [0.3, 15], [0, 15.1]], true); poly(pn, Q.map((q): V3 => [...q, 15.1]), UP) }

  // ================================================================ the book tower
  const HALL: [number, number, number, number, number][] = [[-110.3, -97.7, -31.1, -14.4, 47.9], [-128.4, -113.4, -38, -23.9, 52.7], [-124.1, -109.2, 2.9, 17.2, 47], [-139.7, -125.5, -22.3, -7.4, 43.1], [-124, -109, -12.9, 1.4, 47.3]]
  const deck = (x0: number, x1: number, y0: number, y1: number, z: number, e = 1.1, s = 1.6) => { // parapet with the sunk roof behind it
    const o: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], i: XY[] = [[x0 + e, y0 + e], [x1 - e, y0 + e], [x1 - e, y1 - e], [x0 + e, y1 - e]]
    for (const k of range(4)) { const j = (k + 1) % 4; poly(pn, [[...o[k], z], [...o[j], z], [...i[j], z], [...i[k], z]], UP); const g = face(i[j], i[k]); g.wall(pn, 0, g.w, z - s, z) }
    poly(me, i.map((q): V3 => [...q, z - s]), UP)
  }
  for (const [x0, x1, y0, y1, z] of HALL) { for (const f of K.faces([[x0, y0], [x1, y0], [x1, y1], [x0, y1]])) { f.wall(pn, 0, f.w, 0, z); if (hi) joints(f, me, 0, f.w, 1.2, z, 5.2, 5.2) } if (hi) deck(x0, x1, y0, y1, z); else poly(pn, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], UP) }
  for (const [x0, x1, y0, y1, z] of [[-127, -110.6, -24.5, -12, 55.8], [-122.6, -110.4, 1, 3.3, 45.6], [-114.5, -109.6, -30.3, -14, 46.2]]) { const q: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; for (const f of K.faces(q)) { f.wall(dk, 0, f.w, 0, z); if (hi && z > 50) for (const k of range(Math.round(f.w / 2.2))) rib(me, f.P((k + 0.5) * 2.2, 46), f.P((k + 0.5) * 2.2, z), f.n, 0.05, 0.04) } if (z > 50) deck(x0, x1, y0, y1, z, 0.4, 0.8); else poly(dk, q.map((p): V3 => [...p, z]), UP) }
  only(hi, () => { for (const [a, b] of [[[-127, -12], [-127, -24.5]], [[-110.6, -24.5], [-110.6, -12]]] as [XY, XY][]) { const f = face(a, b); ['DEUTSCHE', 'NATIONAL', 'BIBLIOTHEC'].forEach((t, i) => { if (t.endsWith('C')) { const w = 0.92; text(f, 'BIBLIOTHE', 6.25 - w / 2, 48.4, 1.25, -0.01, pn, 0.18, 0.8, true); const r = roman('BIBLIOTHE', 0.18, 3, false).w * 1.25 * 0.8, x0 = 6.25 - w / 2 + r / 2 + 0.2; strokes(pn, [[[0.13, 0.05], [0.13, 0.95]], [[0.75, 0.95], [0.16, 0.45]], [[0.3, 0.57], [0.78, 0.05]]], { width: 0.18, depth: 0.07, flat: true, lines: [0.05, 0.95], place: (u, v, o) => f.P(x0 + u, 48.4 + v * 1.25, -0.01 + o) }) } else text(f, t, 6.25, [52.2, 50.3, 48.4][i], 1.25, -0.01, pn, 0.18, 0.8, true) }) } })
  only(hi, () => { for (const [x, y, h] of [[-124, -21, 61.5], [-121, -19, 59.8], [-117, -16, 60.4]]) limb(me, [x, y, 55], [x, y, h], 0.09, 0.05, 4) })

  // ================================================================ the extension of 2011
  const SL = [8.8, 11.9, 15, 18.1, 21.2], FY: XY[] = [[-171.7, -73.6], [-155.6, -74.7], [-139.4, -75.3], [-123.2, -75.3], [-107.1, -74.8]], EX: XY[] = [[-75.5, -107.5], [-74.8, -107.1], [-68.1, -103.1], [-61.2, -99.4], [-54.2, -95.9], [-47.1, -92.6]], WEX: XY[] = [[-73.6, -171.7], [-51.2, -167.7]]
  const SEC: XY[] = hi ? [[21.5, 22.5], [16, 22.45], [11.5, 22.25], [7.6, 21.8], [5, 21.25], [2.9, 20.3], [1.3, 18.6], [0.45, 16.6], [0.03, 14.5], [0.1, 12.5], [0.75, 10.4], [2, 8.8], [4, 7.75], [7, 7.35]] : [[21.5, 22.5], [11, 22.2], [5, 21.25], [1.6, 19], [0.1, 15], [0.3, 11.5], [2.3, 8.6], [6, 7.4]]
  const nose = (u: number, t: number): XY => { const x0 = mix(-171.7, -107.1, u), y = along(FY, x0) + t; return [mix(along(WEX, y), along(EX, y), u), y] }
  const shell = (G: V3[][], out: (i: number, j: number) => V3, glassy: (i: number, j: number) => boolean, first: number) => { // G[i][j]: columns along, rows down the section
    const m = G.length - 1, r = G[0].length - 1
    for (const i of range(m)) for (const j of range(r)) {
      const a = G[i][j], b = G[i + 1][j], c = G[i + 1][j + 1], d = G[i][j + 1], n = out(i, j)
      const N = (p: number, q: number): V3 => { const s = sub(G[Math.min(p + 1, m)][q], G[Math.max(p - 1, 0)][q]), t = sub(G[p][Math.min(q + 1, r)], G[p][Math.max(q - 1, 0)]), k = unit(cross(s, t)), g = k[0] * n[0] + k[1] * n[1] + k[2] * n[2] < 0 ? -1 : 1; return [k[0] * g, k[1] * g, k[2] * g] }
      if (hi) { poly(sh, [a, b, d], n, [N(i, j), N(i + 1, j), N(i, j + 1)]); poly(glassy(i, j) ? wi : sh, [b, c, d], n, [N(i + 1, j), N(i + 1, j + 1), N(i, j + 1)]); if (j >= first && j < r - 1) { const k = unit(n), sk = (p: V3): V3 => add(p, k, -0.04), seam = (p: V3, q: V3) => rib(dk, sk(p), sk(q), k, 0.04, 0.09); seam(a, b); if (i) seam(a, d); seam(b, d) } } else {
        poly(sh, [a, b, c, d], n, [N(i, j), N(i + 1, j), N(i + 1, j + 1), N(i, j + 1)])
      }
    }
  }
  /** Coloured glass: upright strips between two slabs; `mixed` picks the colour of strip i. */
  const pick = (i: number, k: number, pink: number, pale: number) => { const h = Math.abs(Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453) % 1; return h < pink ? pk : h < pink + pale ? pn : wi }
  const strips = (f: Face, s0: number, s1: number, z0: (s: number) => number, z1: (s: number) => number, seed: number, pink: number, pale: number, w = hi ? 0.95 : 4, cuts: number[] = []) => {
    const n = Math.max(1, Math.round((s1 - s0) / w)); let at = 0
    for (let i = 0; i < n; i++) { const p: Part = hi ? pick(i, seed, pink, pale) : pick(i, seed, pink + 0.15, pale); const e = mix(s0, s1, (i + 1) / n), e2 = mix(s0, s1, (i + 2) / n), o = mix(s0, s1, at / n), flat = (z: (s: number) => number) => Math.abs(z(o) - z(e2)) < 1e-6 && Math.abs(z(o) - z(e)) < 1e-6; if (i + 1 < n && flat(z0) && flat(z1) && (hi ? pick(i + 1, seed, pink, pale) : pick(i + 1, seed, pink + 0.15, pale)) === p) continue; const a = mix(s0, s1, at / n), b = mix(s0, s1, (i + 1) / n), ss = [a, ...cuts.filter((c) => c > a + 0.02 && c < b - 0.02), b]; for (const j of range(ss.length - 1)) { const g = ss[j], h = ss[j + 1]; if (z1(g) > z0(g) + 0.01 || z1(h) > z0(h) + 0.01) poly(p, [f.P(g, z0(g)), f.P(h, z0(h)), f.P(h, z1(h)), f.P(g, z1(g))], f.n) }; at = i + 1 }
  }
  {
    const m = hi ? 10 : 6, G = range(m + 1).map((i) => SEC.map(([t, z]): V3 => [...nose(i / m, t), z]))
    const no = (i: number, j: number): V3 => { const [t0, z0] = SEC[j], [t1, z1] = SEC[j + 1]; return [0, z1 - z0, t1 - t0 === 0 ? 0 : t0 - t1] }
    shell(G, no, () => false, 2)
    // flat underside and the strip of roof terrace behind
    for (const i of range(m)) { const a = SEC[SEC.length - 1][0], q = (u: number, t: number, z: number): V3 => [...nose(u, t), z], u = i / m, v = (i + 1) / m, bk = (u: number, z: number): V3 => { const x = mix(-167.7, -112, u); return [x, along([[-167.7, -51.2], [-153.7, -50.4], [-139.8, -49.3], [-125.9, -47.9], [-112, -46.2]], x), z] }; late.push(() => poly(sh, [q(u, a, SEC[SEC.length - 1][1]), q(v, a, SEC[SEC.length - 1][1]), bk(v, SEC[SEC.length - 1][1]), bk(u, SEC[SEC.length - 1][1])], DN)); { const a = u, b = Math.min(v, 0.991); poly(sh, [q(a, 21.5, 20.8), q(b, 21.5, 20.8), bk(v, 20.8), bk(u, 20.8)], UP); const g = Math.max(a, 0.01); poly(wi, [q(g, 21.5, 20.8), q(b, 21.5, 20.8), q(b, 21.5, 22.5), q(g, 21.5, 22.5)], [0, 1, 0]) } }
    { const z = SEC[SEC.length - 1][1], e = (t: number): V3 => { const [x, y] = nose(1, t), o = hi && t >= 14 ? 0.05 : 0; return [x + o * 0.9, y - o * 0.44, z] }; const U = [e(SEC[SEC.length - 1][0]), e(14), e(21.5), e(27.7), [-98.5, -46, z], [-112, -46.2, z]] as V3[]; poly(sh, U, DN); late.push(() => poly(sh, U.map((p): V3 => [p[0], p[1], z + 0.03]), UP)); const k = (t: number): V3 => { const p = e(t); return [p[0] - 2.5, p[1], z + 0.06] }, l = (t: number): V3 => { const p = e(t); return [p[0], p[1], z + 0.06] }; for (const [a, b] of [[SEC[SEC.length - 1][0], 14], [14, 21.5], [21.5, 27.7]]) { poly(sh, [l(a), l(b), k(b), k(a)], UP); late.push(() => poly(sh, [e(a), e(b), l(b), l(a)], [1, -0.5, 0])) } { const w = (t: number, d: number): V3 => { const p = nose(0, t); return [p[0] + d, p[1], z + 0.06] }; poly(sh, [w(SEC[SEC.length - 1][0], 0), w(21.5, 0), w(21.5, 1.05), w(SEC[SEC.length - 1][0], 1.05)], UP) } face([-167.7, -51.2], [-167.9, -52.2]).wall(sh, 0, 1.02, z, 21.25); face([-167.9, -52.2], [-166.9, -52.2]).wall(sh, 0, 1, z, 20.8) }
    { const c = (t: number, d: number): V3 => { const p = nose(1, t); return [p[0] - d, p[1], 22.41] }; late.push(() => poly(sh, [c(18, 0), c(21.6, 0), c(21.6, 1.1), c(18, 1.1)], UP)) } // under the edge of the roof
    { const c = (t: number, d: number): V3 => { const p = nose(1, t); return [p[0] - d, p[1], 22.35] }; poly(sh, [c(21.4, 0), c(27.7, 0), c(27.7, 1.05), c(21.4, 1.05)], DN) }
    { const q = nose(0.01, 21.5), x = along(WEX, -52.1) + 0.4; poly(sh, [[...q, 20.8], [x, -52.1, 20.8], [x, -52.1, 22.5], [...q, 22.5]], [0, 1, 0]); const a: XY = [-167.9, -52.2], b: XY = [-167.7, -51.2], c: XY = [-167.3, -51.2], d: XY = [-167.3, -52.2], t = (p: XY, z: number): V3 => [...p, z]; late.push(() => poly(sh, [[-167.89, -52.2, 22.17], [-166.8, -52.2, 22.17], [-166.8, -52.1, 22.17], [-167.89, -52.1, 22.17]], UP)); poly(sh, [[-167.92, -52.3, 22.44], [-167, -52.3, 22.44], [-167, -52.04, 22.44], [-167.92, -52.04, 22.44]], UP); poly(sh, [t(a, 21.25), t(b, 21.25), t(c, 21.25), t(d, 21.25)], UP); poly(sh, [t(c, 20.8), t(d, 20.8), t(d, 21.25), t(c, 21.25)], [1, 0, 0]); poly(sh, [t(a, 20.8), t(d, 20.8), t(d, 21.25), t(a, 21.25)], [0, -1, 0]) } // behind the corner
    // both end faces, set back behind the rim of the shell
    const ZB = SEC[SEC.length - 1][1]
    const lo = (t: number) => { const s = [...SEC].filter((_, i) => i >= SEC.findIndex((p) => p[0] < 0.2)).sort((a, b) => a[0] - b[0]); return t >= SEC[SEC.length - 1][0] ? ZB : along(s, Math.max(t, s[0][0])) }, hiZ = (t: number) => { const s = SEC.slice(0, SEC.findIndex((p) => p[0] < 0.2) + 1).sort((a, b) => a[0] - b[0]); return Math.min(22.45, along(s, Math.max(t, s[0][0]))) }
    const clip = (z: number, t: number) => Math.min(hiZ(t), Math.max(lo(t), z))
    for (const east of [true, false]) {
      const Y = !hi ? (east ? [-74.75, -61.2, -47.1] : [-73.55, -52.1]) : east ? [-74.75, -68.1, -61.2, -54.2, -47.1] : [-73.55, -66, -58.5, -52.1], X = east ? EX : WEX, y0 = Y[0], pts = Y.map((y): XY => [along(X, y) + (east ? -0.4 : 0.4), y]); if (!east) pts.reverse()
      for (const i of range(pts.length - 1)) {
        const f = face(pts[i], pts[i + 1]), T = (s: number) => mix(pts[i][1], pts[i + 1][1], s / f.w) - y0
        const cuts = [...new Set(SEC.map((p) => p[0]))].map((t) => (f.w * (t + y0 - pts[i][1])) / (pts[i + 1][1] - pts[i][1])).sort((a, b) => a - b)
        for (const k of range(4)) strips(f, 0, f.w, (s) => clip(SL[k], T(s)), (s) => clip(SL[k + 1], T(s)), k * 7 + i * 3 + (east ? 0 : 50), east && T(0) > 20 ? 0.02 : 0.55, east && T(0) > 20 ? 0.05 : 0.15, hi ? 0.95 : 2.5, cuts)
        strips(f, 0, f.w, (s) => lo(T(s)), (s) => clip(SL[0], T(s)), 1, -1, -1, hi ? 0.95 : 2.5, cuts); strips(f, 0, f.w, (s) => clip(SL[4], T(s)), (s) => hiZ(T(s)), 1, -1, -1, hi ? 0.95 : 2.5, cuts)
        for (const z of SL) { let a = 0, b = f.w; const ok = (s: number) => T(s) > 0.3 && lo(T(s)) < z + 0.05 && hiZ(T(s)) > z - 0.05; while (a < f.w && !ok(a)) a += 0.1; while (b > a && !ok(b)) b -= 0.1; if (b - a > 0.3) f.block(sh, a, b, z - 0.14, z + 0.14, 0, 0.22, hi ? 'lrtb' : 'tb') }
      }
      const u = east ? 1 : 0, sg = east ? 1 : -1, C = SEC.filter((p) => p[0] < 21.6), ins = C.map((p, i): XY => { const a = C[Math.max(i - 1, 0)], b = C[Math.min(i + 1, C.length - 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - ((b[1] - a[1]) / l) * 0.35, p[1] + ((b[0] - a[0]) / l) * 0.35] })
      late.push(() => poly(sh, SEC.map((p): V3 => { const q = nose(u, p[0]); return [q[0] - sg * 1, q[1], p[1]] }), [sg, 0, 0])) // behind the joints of the panes
      { const e = (p: XY, d: number): V3 => { const n = nose(u, p[0]); return [n[0] + sg * d, n[1], p[1]] }; const v = u ? 0.983 : 0.017, i = (p: XY): V3 => [e(p, -0.6)[0], nose(v, p[0])[1], p[1]]; poly(sh, [e(C[0], 0.02), e(ins[0], 0.02), i(ins[0]), i(C[0])], [0, 1, 0]) } // the rim's upper end
      for (const i of range(C.length - 1)) { const q = (p: XY, d: number): V3 => { const n = nose(u, p[0]); return [n[0] + sg * d, n[1], p[1]] }; poly(sh, [q(C[i], 0.02), q(C[i + 1], 0.02), q(ins[i + 1], 0.02), q(ins[i], 0.02)], [sg, 0, 0]); const e: XY = [ins[i + 1][0] - ins[i][0], ins[i + 1][1] - ins[i][1]]; poly(sh, [q(ins[i], 0.02), q(ins[i + 1], 0.02), q(ins[i + 1], -1.05), q(ins[i], -1.05)], [0, -e[1], e[0]]); poly(sh, [q(C[i], 0.02), q(C[i + 1], 0.02), q(C[i + 1], 0), q(C[i], 0)], [0, e[1], -e[0]]) }
    }
    // north side: the same bands over a closed ground floor
    const N: XY[] = [[-112, -46.2], [-125.9, -47.9], [-139.8, -49.3], [-153.7, -50.4], [-167.7, -51.2]]
    for (const i of range(4)) { const f = face(N[i], N[i + 1]); for (const k of range(4)) strips(f, 0, f.w, () => SL[k], () => Math.min(SL[k + 1], 20.85), 90 + k * 5 + i, 0.4, 0.15, hi ? 0.95 : 14); f.wall(sh, 0, f.w, SEC[SEC.length - 1][1], SL[0]); if (i === 3) only(hi, () => late.push(() => poly(sh, [f.P(0, SEC[SEC.length - 1][1], -0.02), f.P(f.w, SEC[SEC.length - 1][1], -0.02), f.P(f.w, SL[0], -0.02), f.P(0, SL[0], -0.02)], [-f.n[0], -f.n[1], 0]))) /* its back shows over the soffit */; if (hi) for (const z of SL.slice(0, 4)) f.block(sh, 0, f.w, z - 0.14, z + 0.14, 0, 0.22, i === 3 ? 'rtb' : 'tb'); f.block(sh, 0, f.w, 20.7, 21.3, -0.3, 0.22, i === 3 ? 'rtbk' : 'tbk') }
    // glazed ground floor behind the line of the shell
    const gs: XY[] = [[-163, -50.95], [-165.5, -67.5], [-139, -69.6], [-112.5, -69.2], [-98.5, -46]]
    for (const i of range(gs.length - 1)) { const f = face(gs[i], gs[i + 1]); f.wall(i ? wi : ct, 0, f.w, 0, 7.5); if (!i) continue; f.block(sh, 0.12, f.w - 0.12, 5.05, 5.3, 0, 0.5); only(hi, () => { const m = Math.round(f.w / 2.7); for (const k of range(m + 1)) { const s = (f.w * k) / m; f.block(dk, Math.max(0, s - 0.06), Math.min(f.w, s + 0.06), 0, 7.4, 0, 0.14, 'lr') } }) }
    { const q: XY[] = [[-98.5, -46], [-112, -46.35], [-125.9, -48.05], [-139.8, -49.45], [-153.7, -50.55], [-163, -50.95]]; for (const i of range(5)) { const f = face(q[i], q[i + 1]); f.wall(ct, 0, f.w, 0, SEC[SEC.length - 1][1]) } }
    { const f = face([-112.5, -69.2], [-98.5, -46]), c = f.w * 0.62; f.block(sh, c - 1.5, c + 1.5, 0, 5.05, 0, 2.2, 'lrtb'); f.block(wi, c - 1, c + 1, 1.6, 4.5, 2.2, 2.32, 'lrt') }
  }
  // link to the old building: coloured bands with loggias, blue glass, a raking black soffit, a panelled plinth
  {
    const Q: XY[] = [[-58.7, -28.4], [-62.1, -29.9], [-65.5, -31.7], [-77.3, -39.5], [-83.8, -43.4], [-88.1, -45.5], [-92.6, -47.1]], L = [0]; for (const i of range(6)) L.push(L[i] + Math.hypot(Q[i + 1][0] - Q[i][0], Q[i + 1][1] - Q[i][1]))
    const on = (s: number): XY => { let i = 0; while (i < 5 && s > L[i + 1]) i++; return mixXY(Q[i], Q[i + 1], (s - L[i]) / (L[i + 1] - L[i])) }, W = L[6], sta = hi ? [0, 3.5, 7.5, 11, 16, 21, 25, 32, W] : [0, 3.5, 16, 25, 32, W], sof: XY[] = [[0, 9.3], [hi ? 11 : 3.5, 9.3], [16, 6.9], [25, 6.5], [32, 1.7], [W, 1.7]], LZ = [15, 18.1, 21.2, 24.3]
    const logg: [number, number, number][] = [[0, 0, 3.5], [1, 0, 3.5], [2, 0, 1.8], [0, 16, 21], [1, 21, 25], [2, 11, 16]]
    const Ns = range(sta.length - 1).map((i) => face(on(sta[i + 1]), on(sta[i])).n), inner = (k: number, z: number): V3 => { const a = Ns[Math.max(k - 1, 0)], b = Ns[Math.min(k, Ns.length - 1)], m = unit([a[0] + b[0], a[1] + b[1], 0]), l = 3.2 / (m[0] * b[0] + m[1] * b[1]), p = on(sta[k]); return [p[0] - m[0] * l, p[1] - m[1] * l, z] }
    const gl: XY[] = []
    for (const i of range(sta.length - 1)) {
      const s0 = sta[i], s1 = sta[i + 1], f = face(on(s1), on(s0)), low0 = s0 >= 32, za = low0 ? 0 : along(sof, s1), zb = low0 ? 0 : along(sof, s0), z = (s: number) => mix(za, zb, s / f.w)
      poly(wi, [f.P(0, za), f.P(f.w, zb), f.P(f.w, 15), f.P(0, 15)], f.n)
      for (const k of range(3)) {
        const o = logg.find((l) => l[0] === k && l[1] < s1 - 0.1 && l[2] > s0 + 0.1)
        if (o) { // open loggia, 1.9 m deep
          const a = LZ[k], b = LZ[k + 1], D = -1.9, e = 0.35, e1 = i ? e : 0, Q4 = (p: Part, q: [number, number, number][], n: V3) => poly(p, q.map(([s, z, d]) => f.P(s, z, d)), n)
          Q4(wi, [[-e, a, D], [f.w + e1, a, D], [f.w + e1, b, D], [-e, b, D]], f.n); Q4(sh, [[0, a, 0], [f.w, a, 0], [f.w + e1, a, D], [-e, a, D]], UP); Q4(sh, [[0, b, 0], [f.w, b, 0], [f.w + e1, b, D], [-e, b, D]], DN)
          Q4(sh, [[0, a, 0], [0, b, 0], [-e, b, D], [-e, a, D]], [f.u[0], f.u[1], 0]); Q4(sh, [[f.w, a, 0], [f.w, b, 0], [f.w + e1, b, D], [f.w + e1, a, D]], [-f.u[0], -f.u[1], 0])
          if (hi) f.block(wi, 0.2, f.w - 0.2, LZ[k] + 0.2, LZ[k] + 1.15, -0.3, -0.2, 'lrt'), late.push(() => poly(wi, [f.P(0.2, LZ[k] + 0.2, -0.3), f.P(f.w - 0.2, LZ[k] + 0.2, -0.3), f.P(f.w - 0.2, LZ[k] + 1.15, -0.3), f.P(0.2, LZ[k] + 1.15, -0.3)], [-f.n[0], -f.n[1], 0])) } else strips(f, 0, f.w, () => LZ[k], () => LZ[k + 1], 30 + k * 9 + i, 0.4, 0.15, hi ? 0.8 : 3)
      }
      for (const h of LZ) f.block(sh, 0, f.w, h - 0.15, h + 0.15, h > 24 ? -0.3 : 0, 0.28, (h > 24 || (!hi && h > 21) ? 'tbk' : 'tb') + (i === sta.length - 2 ? 'l' : i ? '' : 'r'))
      if (hi) { const n = Math.max(1, Math.round(f.w / 1.7)); for (const k of range(n)) { const s = (f.w * (k + 0.5)) / n; rib(me, f.P(s, z(s)), f.P(s, 14.9), f.n) } if (za > 2) rib(me, f.P(0, 12), f.P(f.w, 12), f.n) }
      if (za > 1.6 || zb > 1.6) { // soffit: black front edge, underside back to the inner glass
        const fo = (z: number) => (z < 2 ? 0 : z - 0.55) // the edge runs down into the ground
        poly(dk, [f.P(0, fo(za), 0.3), f.P(f.w, fo(zb), 0.3), f.P(f.w, zb + 0.15, 0.3), f.P(0, za + 0.15, 0.3)], f.n); poly(dk, [f.P(0, za + 0.15, 0), f.P(f.w, zb + 0.15, 0), f.P(f.w, zb + 0.15, 0.3), f.P(0, za + 0.15, 0.3)], UP)
        const ie = (z: number): V3 => i ? inner(i, z) : f.P(f.w + 1.5, z, -3.2); poly(dk, [f.P(0, za - 0.55, 0.3), f.P(f.w, zb - 0.55, 0.3), ie(zb - 0.2), inner(i + 1, za - 0.2)], DN); poly(wi, [inner(i + 1, 0), ie(0), ie(zb), inner(i + 1, za)], f.n)
        if (!i) poly(dk, [f.P(f.w, zb - 0.55, 0), f.P(f.w, zb - 0.55, 0.3), f.P(f.w, zb + 0.15, 0.3), f.P(f.w, zb + 0.15, 0)], [f.u[0], f.u[1], 0]), poly(dk, [f.P(f.w, zb - 0.55, 0.3), f.P(f.w, zb + 0.15, 0), f.P(f.w, zb + 0.15, -3.2), f.P(f.w, zb - 0.2, -3.2)], [f.u[0], f.u[1], 0])
        if (s1 === 32) poly(dk, [f.P(0, 0, 0), f.P(0, 0, 0.3), f.P(0, 1.85, 0.3), f.P(0, 1.85, 0)], [-f.u[0], -f.u[1], 0])
        if (s1 === 32) poly(wi, [f.P(0, 0, 0.3), inner(i + 1, 0), inner(i + 1, 1.7), f.P(0, 1.85, 0.3)], [f.u[0], f.u[1], 0])
      }
      const t = (v: number) => Math.min(6, v - 0.65), ta = t(za), tb = t(zb)
      if (s1 <= 26) { // plinth, rounded back at the top
        const r = [[0, 0], [0, 0.8], [-0.35, 0.93], [-1.1, 1], [-3.2, 1.02]].map(([d, k]): V3[] => { // mitred where the front bends
          const at = (j: number, z: number, e: V3): V3 => { if (!j || sta[j] === 25) return e; const a = Ns[j - 1], b = Ns[j], m = unit([a[0] + b[0], a[1] + b[1], 0]), l = -d / (m[0] * b[0] + m[1] * b[1]), p = on(sta[j]); return [p[0] - m[0] * l, p[1] - m[1] * l, z] }
          return [at(i + 1, ta * k, f.P(0, ta * k, d)), at(i, tb * k, f.P(f.w, tb * k, d))]
        })
        for (const j of range(4)) { const u = r[j], v = r[j + 1]; poly(pn, [u[0], u[1], v[1], v[0]], [f.n[0], f.n[1], j ? 1.5 : 0]) }
        if (hi) { const n = Math.max(1, Math.round(f.w / 1.9)), zt = (s: number) => mix(ta, tb, s / f.w) * 0.8; for (const k of range(n)) { const a = (f.w * k) / n, b = (f.w * (k + 1)) / n; rib(me, f.P(a, 0), f.P(a, zt(a)), f.n); for (const h of [1 / 3, 2 / 3, 1]) { rib(me, f.P(a, zt(a) * h), f.P(b, zt(b) * h), f.n); rib(me, f.P(a, zt(a) * (h - 1 / 3)), f.P(b, zt(b) * h), f.n) } } }
      }
      gl.push(on(s0))
    }
    { const g = face([-98.5, -46], on(W)); g.wall(wi, 0, g.w, 0, 9); face([-93.1, -47.1], [-92.55, -47.1]).wall(sh, 0, 0.55, 7, 24.4) } // glass between the two entrances, under the meeting of the two fronts
    { const f = face(on(25), on(25.01)); void f; const a = on(25), b = on(25.01), t = unit([b[0] - a[0], b[1] - a[1], 0]), n: V3 = [-t[1] * -1, t[0] * -1, 0], q = (d: number, z: number): V3 => [a[0] + n[0] * d, a[1] + n[1] * d, z]; void n; const s = face(on(25), on(21)); poly(pn, [s.P(0, 0, 0), s.P(0, 5.85 * 0.8, 0), s.P(0, 5.85 * 0.93, -0.35), s.P(0, 5.85, -1.1), s.P(0, 5.95, -3.2), s.P(0, 0, -3.2)], [-s.u[0], -s.u[1], 0]); void q; const o = face(on(3.5), on(0)), O = (z: number, d: number) => o.P(o.w, z, d); poly(pn, [O(0, 0), O(4.8, 0), O(5.58, -0.35), O(6, -1.1), O(6.12, -3.2), O(0, -3.2)], [o.u[0], o.u[1], 0]) } // both ends of the plinth
    // the long shell on the garden side, hanging over the yard; five rows of triangular windows
    const a0: XY = [-96, -37], u: XY = [0.9127, 0.4087], n: XY = [-u[1], u[0]], LK = (t: number, e: number): XY => [a0[0] + u[0] * t + n[0] * e, a0[1] + u[1] * t + n[1] * e]
    const LS: XY[] = hi ? [[0, 25.45], [3.5, 25.35], [6, 25], [7.7, 24.4], [8.9, 23.3], [9.8, 21], [10.15, 18.7], [10.3, 16.4], [10.3, 14.3], [10.2, 12.2], [9.95, 10.1], [9.45, 8.2], [8.3, 6.8], [6.8, 6.35]] : [[0, 25.45], [6, 25], [9, 23.2], [10.1, 19], [10.3, 14], [9.9, 9.3], [6.8, 6.35]]
    const m = hi ? 8 : 4, t0 = 2.6, t1 = (e: number) => 32.3 + e * 0.42, G = range(m + 1).map((i) => LS.map(([e, z]): V3 => [...LK(mix(t0, t1(e), i / m), e), z]))
    const no = (i: number, j: number): V3 => { const [e0, z0] = LS[j], [e1, z1] = LS[j + 1], a = z0 - z1, b = e1 - e0; return [n[0] * a, n[1] * a, b] }
    shell(G, no, (i, j) => j > 5 && j < 10 && i > 0 && i < 7, 1)
    const sb = (a: V3, b: V3) => { const c = [LK(t1(0), 0), LK(t0, 0)]; void c; poly(sh, [a, b, [...LK(mix(t0, t1(0), 1), 3.2), 6.35], [...LK(t0, 3.2), 6.35]], DN) }; sb(G[0][LS.length - 1], G[m][LS.length - 1])
    // its end towards the old building: a closed wall behind the rim, then the glass joint
    const endf = LS.map(([e, z]): V3 => [...LK(t1(e), e), z]); for (const i of range(endf.length - 1)) poly(sh, [[...LK(t1(0), 0), 15], endf[i], endf[i + 1]], [u[0], u[1], 0]); poly(sh, [[...LK(t1(0), 0), 15], endf[endf.length - 1], [...LK(t1(3.2), 3.2), 6.35], [...LK(t1(0), 0), 6.35]], [u[0], u[1], 0])
    const g1 = LK(36.2, 9.4), g2: XY = [-61.9, -14.4]; { const f = face(g2, g1); f.wall(wi, 0, f.w, 0, 24.35); if (hi) for (const z of range(8)) f.block(sh, 0, f.w, 2.7 * (z + 1) - 0.05, 2.7 * (z + 1) + 0.05, 0, 0.1, 'tb') }
    poly(sh, [[...g2, 24.35], [...g1, 24.35], [...LK(t1(0) - 1, -6), 24.35], [-58.7, -28.4, 24.35]], UP); poly(sh, [[...g1, 24.35], [...LK(t1(0) - 0.15, 0), 24.35], [...LK(t1(0) - 1, -6), 24.35]], UP)
    // ground floor under the shell
    { const f = face(LK(33, 5), LK(3, 5)); strips(f, 0, f.w, () => 0, () => 6.5, 200, 0.45, 0.35, hi ? 1.6 : 6) ; face(LK(3, 5), LK(3, 0)).wall(ct, 0, 5, 0, 6.5); face(LK(33, 0), LK(33, 5)).wall(ct, 0, 5, 0, 6.5) }
    face(g1, LK(33, 5)).wall(wi, 0, Math.hypot(g1[0] - LK(33, 5)[0], g1[1] - LK(33, 5)[1]), 0, 6.5); { // up to the curved underside
      const A = LK(3, 5), B: XY = [-97.8, -26.9], eo = (q: XY) => (q[0] - a0[0]) * n[0] + (q[1] - a0[1]) * n[1], f = face(A, B), low = LS.filter(([, z]) => z < 14.3).reverse(), us = (e: number) => { for (const i of range(low.length - 1)) if (e <= low[i + 1][0]) return e <= low[i][0] ? low[i][1] : mix(low[i][1], low[i + 1][1], (e - low[i][0]) / (low[i + 1][0] - low[i][0])); return low[low.length - 1][1] }
      const es = [5, ...low.map(([e]) => e).filter((e) => e > 5 && e < eo(B) - 0.05), eo(B)], sx = (e: number) => (f.w * (e - 5)) / (eo(B) - 5)
      for (const i of range(es.length - 1)) poly(wi, [f.P(sx(es[i]), 0), f.P(sx(es[i + 1]), 0), f.P(sx(es[i + 1]), us(es[i + 1]) + 0.05), f.P(sx(es[i]), us(es[i]) + 0.05)], f.n)
    }
    poly(sh, [[...on(0), 24.3], [...LK(t1(0), 0), 24.3], [...LK(t1(0), 0), 25.45], [...on(0), 24.4]], [u[0], u[1], 0])
    { const f = face(on(0), [-59.1, -26.8]); f.wall(sh, 0, f.w, 0, 24.4); const b = face([-59.1, -26.8], on(0)); b.wall(sh, 0, b.w, 0, 24.4) }
    poly(sh, [[...g1, 21.5], [...g1, 24.35], [...LK(t1(5), 5), 24.4], [...LK(t1(5), 5), 24]], [-u[0], -u[1], 0])
    // the shell's hollow underside runs on to the joint at one end and to the book tower at the other
    for (const i of range(LS.length - 1)) { const [e0, z0] = LS[i], [e1, z1] = LS[i + 1], N: V3 = [n[0] * (z0 - z1), n[1] * (z0 - z1), e1 - e0]; const a = LK(t1(e0), e0), b = LK(t1(e1), e1), c = LK(t0, e0), d = LK(t0, e1); if (e1 >= e0) { if (e0 > 8.8 && z0 > 18) poly(sh, [[...c, z0], [...d, z1], [-97.8, d[1], z1], [-97.8, c[1], z0]], N); continue } poly(sh, [[...a, z0], [...b, z1], [...g1, z1], [...g1, z0]], N); poly(sh, [[...c, z0], [...d, z1], [-97.8, d[1], z1], [-97.8, c[1], z0]], N) }
    // roof over the link and the joint to the book tower
    const fr = [...sta.map(on)], top = (p: XY): V3 => [...p, 24.4]
    for (const i of range(sta.length - 1)) { const t = (k: number) => mix(t1(0), t0, k / (sta.length - 1)); poly(sh, [top(fr[i]), top(fr[i + 1]), [...LK(t(i + 1), 0), 25.45], [...LK(t(i), 0), 25.45]], UP) }
    poly(sh, [[...on(W), 24.4], [...LK(t0, 0), 25.45], [-97.7, -28.8, 25.3], [-112, -31.5, 25.2], [-112, -46.2, 25.2]], UP)
    poly(sh, [[-112, -46.2, 25.2], [...on(W), 24.4], [-95.9, -54.2, 22.45], [-112, -54, 22.45]], UP); poly(sh, [[...on(W), 24.4], [-95.9, -54.2, 22.45], [-92.6, -47.1, 22.2]], [1, -0.5, 0]); poly(sh, [[-112, -46.2, 20], [-112, -46.2, 25.2], [-112, -54, 22.45], [-112, -54, 20]], [-1, 0, 0])
    face([-112, -31.5], [-112, -46.2]).wall(sh, 0, 14.7, 0, 25.2); face([-97.7, -28.8], [-112, -31.5]).wall(sh, 0, 14.55, 0, 25.18); { // the corner between the shell and the book tower
      const P: V3 = [-97.7, -28.8, 25.3], q = LK(t0, 9.2), E = LS.filter(([e, z]) => e < 9.2 && z > 20), zq = E[E.length - 1][1]; poly(sh, [[...q, 0], [P[0], P[1], 0], P, [...q, zq]], [1, -0.2, 0])
      for (const i of range(E.length - 1)) poly(sh, [[...LK(t0, E[i][0]), E[i][1]], [...LK(t0, E[i + 1][0]), E[i + 1][1]], P], UP); poly(sh, [[...LK(t0, E[E.length - 1][0]), zq], [...q, zq], P], UP)
    }
    { const sec: V3[] = G[0]; for (const i of range(sec.length - 1)) poly(sh, [[...LK(t0, 0), 15], sec[i], sec[i + 1]], [-u[0], -u[1], 0]) }
  }
  return { pl, ti, cu, pn, wi, pk, lp, late }
}

// ---------------------------------------------------------------- colours, from photos
const parts = (g: ReturnType<typeof build>) => [
  { part: g.pl, material: finish('leipzig-ochre-render', 0xd2c3a2) },
  { part: g.cu, material: finish('leipzig-dnb-stone-and-metal', 0x9d958a) },
  { part: g.ti, material: finish('leipzig-dnb-red-tile', 0xc46a4a) },
  { part: g.pn, material: finish('leipzig-white-panel', 0xe2e5e6) },
  { part: g.wi, material: { ...PALETTE.window, color: 0x56697a } },
  { part: g.pk, material: { name: 'glass-2', color: 0xbd8aa8, roughness: 0.35 } },
  { part: g.lp, material: FLOODLIGHT },
]
if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-nationalbibliothek.glb', 6495, 255.5e3], [true, 'leipzig-nationalbibliothek.detail.glb', 39990, 1.56e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const g = build(hi), ps = parts(g), n = () => ps.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Deutsche Nationalbibliothek', ps, { license: 'CC0-1.0' }), t = n(), gone = draft ? 0 : cullHidden(ps, hi ? 0.12 : 0.15), _ = g.late.forEach((f) => f()), t0 = n(), b0 = size().length
    if (!draft) closeUp(ps, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB of', (b0 / 1000).toFixed(0), ps.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
