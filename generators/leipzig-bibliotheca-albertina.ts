// Bibliotheca Albertina, main building of Leipzig University Library, Beethovenstraße 6.
// Designed by Arwed Roßbach (competition of 1883), built 1887-1891 under Hugo Nauck, two thirds destroyed on 6 April 1945,
// rebuilt and extended 1994-2002 with glass roofs over both courts. No source found names the sculptors or the architects of the rebuilding.
//
// Frame: x along the front, -y to Beethovenstraße, origin at the anchor; bearing 345.77. Metres, z = 0 at the lowest ground.
//
// Measured: outline from OpenStreetMap way/766030637 (ODbL) and GeoSN LoD2; all heights of eaves, parapets, ridges, glass roofs, drum and
//   lantern from GeoSN DOM1/DGM1 (DL-DE-BY-2.0, https://www.geodaten.sachsen.de/); roof layout also from DOP20.
// Published: 107 m long (https://de.wikipedia.org/wiki/Universit%C3%A4tsbibliothek_Leipzig, CC BY-SA 4.0), 21 m high (OpenStreetMap),
//   25 window axes, 5 + 2 x 7 + 2 x 3, eight on the sides, 17 round the book ring (https://www.leipzig-lexikon.de/SONSTBAU/univbibl.htm).
//   The group on top is given as about 3 m; the surface model and photos make it 3.5 to 4 m with its base.
// From photos: storey lines, openings, columns, entablature, attic, ornament and colours.
// Estimated: depths of recesses, the two northern bays of the brick wings, the small roof hatches.
// Simplified: 5 to 9 courses of rustication instead of 7 to 11, fewer balusters and brackets, leaves as plain tongues, no swags.
// Left out: the four gilt lines of dedication on the attic (too many triangles), trees, fence. The niches and roundels of the corner
//   blocks are blank in most photos (the statues of 1891 are gone); four medallions that survive are left blank too.
// Heads over the doors: Juno, Minerva with her helmet, a youth (Wikipedia, citing the university's brochure of 2016).
// The gilt letters share the yellow brick's material, to stay within six. Night: the two candelabra are lit, as in the photo by the library.
// No photo shows the two northern wings straight on, nor the flank to the north-east; they repeat the bays seen at the ring.
//
// Photos (Wikimedia Commons):
//   Leipzig - Bibliotheca Albertina (1): https://commons.wikimedia.org/wiki/File:Leipzig_-_Bibliotheca_Albertina_(1).jpg, Fred Romero from Paris, France, CC BY 2.0: the middle of the front, heads, attic, inscription
//   Bibliotheca Albertina, Außenansicht: https://commons.wikimedia.org/wiki/File:Bibliotheca_Albertina,_Au%C3%9Fenansicht.jpg, Universitätsbibliothek Leipzig, CC BY 4.0: south-west corner, side wing
//   Bibliotheca Albertina, Haupteingang: https://commons.wikimedia.org/wiki/File:Bibliotheca_Albertina,_Haupteingang.jpg, Universitätsbibliothek Leipzig, CC BY 4.0: doors, grilles and lit candelabra at night
//   20090314155DR Leipzig Universitätsbibliothek Albertina: https://commons.wikimedia.org/wiki/File:20090314155DR_Leipzig_Universit%C3%A4tsbibliothek_Albertina.jpg, Jörg Blobelt, CC BY-SA 4.0: front and corner block
//   BibliothecaAlbertina Leipzig: https://commons.wikimedia.org/wiki/File:BibliothecaAlbertina_Leipzig.jpg, L.E.rewi-sor, CC BY-SA 3.0: front and corner block
//   Leipzig, die Universitätsbibliothek: https://commons.wikimedia.org/wiki/File:Leipzig,_die_Universit%C3%A4tsbibliothek.jpg, Dguendel, CC BY 4.0: the other corner
//   UBL Leipzig Albertina 2022: https://commons.wikimedia.org/wiki/File:UBL_Leipzig_Albertina_2022.jpg, Dirk Bindmann, CC BY-SA 4.0: entablature and letters
//   Leipzig Unibibliothek Hof: https://commons.wikimedia.org/wiki/File:Leipzig_Unibibliothek_Hof.jpg, Andreas Praefcke, CC BY 3.0: rear: yellow brick book ring, reading room, lantern
//   Leipzig-Bibliotheca-Albertina-vSüden-IMG 0938-8x3B-360x180G-PanoS-08-03-2025: https://commons.wikimedia.org/wiki/File:Leipzig-Bibliotheca-Albertina-vS%C3%BCden-IMG_0938-8x3B-360x180G-PanoS-08-03-2025.jpg, Joachim Köhler, CC BY-SA 4.0: panorama from the south
//   Zentrum-Süd, Leipzig, Germany - panoramio (17): https://commons.wikimedia.org/wiki/File:Zentrum-S%C3%BCd,_Leipzig,_Germany_-_panoramio_(17).jpg, Timur Y, CC BY 3.0: corner block with niches
//   Leipzig, April 2013 - panoramio (92): https://commons.wikimedia.org/wiki/File:Leipzig,_April_2013_-_panoramio_(92).jpg, Nikolai Karaneschev, CC BY 3.0: group on the attic
//   Ub zentralbau 208: https://commons.wikimedia.org/wiki/File:Ub_zentralbau_208.jpg, Vereinigung Leipziger Architekten und Ingenieure, public domain: elevation of the middle, 1892
//   Ub eckbau 210: https://commons.wikimedia.org/wiki/File:Ub_eckbau_210.jpg, Vereinigung Leipziger Architekten und Ingenieure, public domain: elevation of the corner, 1892
//   Ub längsschnitt 209: https://commons.wikimedia.org/wiki/File:Ub_l%C3%A4ngsschnitt_209.jpg, Vereinigung Leipziger Architekten und Ingenieure, public domain: section, 1892
//   Ubl grundrisse (rossb 23, 25-26): https://commons.wikimedia.org/wiki/File:Ubl_grundrisse_(rossb_23,_25-26).jpg, Arwed Roßbach, public domain: plans, 1889
//
// This file also holds helpers for other models: skin, limb, person, mirror, cushion, roman.
import { Part, writeGlb, type V3, cross, sub } from './mesh'
import { PALETTE, FLOODLIGHT, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes, type Pt } from './lettering'
import { kit, range, type Win, type XY } from './leipzig-neues-rathaus'
import { cullHidden } from './leipzig-thomaskirche'

const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const mix3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

// ============================================================ shared with leipzig-nationalbibliothek
/** A grid of rings, smoothly shaded; `end` closes the last one. */
export function skin(p: Part, rows: V3[][], end = false) {
  const n = rows[0].length, C = rows.map((r): V3 => [0, 1, 2].map((k) => r.reduce((a, b) => a + b[k] / n, 0)) as V3)
  const N = rows.map((r, k) => r.map((q, i) => {
    const t = sub(r[(i + 1) % n], r[(i + n - 1) % n]), v = sub(rows[Math.min(k + 1, rows.length - 1)][i], rows[Math.max(k - 1, 0)][i]); let m = cross(t, v)
    if (Math.hypot(...m) < 1e-9) m = sub(q, C[k]); return Math.hypot(...m) < 1e-9 ? UP : unit(m)
  }))
  let s = 0; rows.forEach((r, k) => r.forEach((q, i) => { s += dot(N[k][i], sub(q, C[k])) }))
  if (s < 0) N.forEach((r) => r.forEach((v, i) => { r[i] = [-v[0], -v[1], -v[2]] }))
  for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q: [V3, V3][] = [[rows[k][i], N[k][i]], [rows[k][j], N[k][j]], [rows[k + 1][j], N[k + 1][j]], [rows[k + 1][i], N[k + 1][i]]]
    for (const t of [[0, 1, 2], [0, 2, 3]]) { const [a, b, c] = t.map((x) => q[x]); if (Math.hypot(...cross(sub(b[0], a[0]), sub(c[0], a[0]))) > 1e-8) p.tri(a[0], b[0], c[0], undefined, undefined, undefined, [a[1], b[1], c[1]]) }
  }
  if (end) { const r = rows[rows.length - 1], m = unit(sub(C[rows.length - 1], C[rows.length - 2])); for (let i = 1; i + 1 < n; i++) p.tri(r[0], r[i], r[i + 1], undefined, undefined, undefined, [m, m, m]) }
}
/** A round limb between two points. */
export function limb(p: Part, a: V3, b: V3, ra: number, rb: number, n = 4) {
  const d = unit(sub(b, a)), u = unit(cross(d, Math.abs(d[2]) < 0.8 ? UP : [1, 0, 0])), v = cross(d, u)
  skin(p, ([[a, ra], [b, rb]] as [V3, number][]).map(([c, r]) => range(n).map((i): V3 => { const t = (i / n) * 2 * Math.PI; return [0, 1, 2].map((k) => c[k] + r * (Math.cos(t) * u[k] + Math.sin(t) * v[k])) as V3 })), true)
}
export type Pose = { sit?: boolean; arm?: number; lean?: number; n?: number; raise?: boolean; plain?: boolean }
/** A draped figure `h` tall with waist, shoulders, neck, head and arms; `M` places it: x to the right seen from the front, y to the front, z up. */
export function person(p: Part, M: (x: number, y: number, z: number) => V3, h: number, o: Pose = {}) {
  const n = o.n ?? 8, k = h / 2, T = (x: number, y: number, z: number) => M(x * k, y * k, z * k), L = o.lean ?? 0
  const ring = (cx: number, cy: number, z: number, a: number, b: number, w = 0) => range(n).map((i) => { const t = ((i + 0.5) / n) * 2 * Math.PI, f = 1 + (i % 2 ? w : -w); return T(cx + a * f * Math.cos(t), cy + b * f * Math.sin(t), z) })
  if (n < 5 && !o.plain) { skin(p, o.sit ? [ring(0, 0.28, 0, 0.42, 0.42), ring(0, 0.05, 1.1, 0.4, 0.26), ring(L * 0.7, 0, 1.6, 0.1, 0.1)] : [ring(0, 0, 0, 0.36, 0.3), ring(L * 0.6, 0, 1.5, 0.36, 0.22), ring(L * 0.7, 0, 1.62, 0.1, 0.1), ring(L * 0.7, 0, 1.85, 0.16, 0.16), ring(L * 0.7, 0, 2, 0.05, 0.05)], true); return }
  const sh = o.sit ? 1.24 : 1.62, cx = L * 0.7, H = sh + 0.24
  if (o.plain) skin(p, [ring(0, 0.1, 0, 0.3, 0.26), ring(0.03, 0.04, sh * 0.72, 0.21, 0.17), ring(cx, 0, sh - 0.02, 0.28, 0.15), ring(cx, 0, sh + 0.08, 0.08, 0.08)])
  else skin(p, o.sit ? [ring(0, 0.3, 0, 0.36, 0.3, 0.1), ring(0, 0.34, 0.42, 0.31, 0.3, 0.08), ring(0, 0.2, 0.62, 0.32, 0.42), ring(0, 0, 0.82, 0.24, 0.2), ring(L * 0.5, 0, 1.12, 0.3, 0.2), ring(cx, 0, 1.28, 0.27, 0.15), ring(cx, 0, 1.36, 0.08, 0.08)]
    : [ring(0, 0, 0, 0.32, 0.28, 0.12), ring(0.03, 0, 0.5, 0.27, 0.23, 0.14), ring(0.04, 0, 0.95, 0.28, 0.21, 0.05), ring(0.02, 0, 1.2, 0.21, 0.16), ring(L * 0.6, 0, 1.5, 0.3, 0.18), ring(cx, 0, 1.64, 0.27, 0.14), ring(cx, 0, 1.7, 0.08, 0.08)])
  skin(p, [[0.07, -0.18], [0.125, -0.06], [0.125, 0.05], [0.03, 0.15]].map(([a, z]) => range(o.plain ? 4 : 6).map((i) => { const t = (i / (o.plain ? 4 : 6)) * 2 * Math.PI; return T(cx + a * Math.cos(t), 0.02 + a * 1.1 * Math.sin(t), H + z) })), true)
  if (!o.plain) for (const s of [-1, 1]) {
    const up = s === (o.arm ?? 0), S = T(cx + s * 0.25, 0, sh - 0.05), e = up && o.raise ? T(cx + s * 0.48, 0.05, sh + 0.1) : T(cx + s * 0.38, 0.06, sh - 0.42), w = up ? (o.raise ? T(cx + s * 0.62, 0.1, sh + 0.5) : T(cx + s * 0.62, 0.22, sh - 0.2)) : T(cx + s * 0.1, 0.28, sh - 0.4 + s * 0.06)
    limb(p, S, e, 0.095 * k, 0.08 * k, 3); limb(p, e, w, 0.08 * k, 0.055 * k, 3)
  }
}
/** Adds the mirror image in x = 0 of everything in the parts. */
export function mirror(parts: Part[]) {
  for (const p of parts) for (let t = 0, n = p.pos.length; t < n; t += 9) for (const c of [0, 2, 1]) {
    const i = t + c * 3
    p.pos.push(-p.pos[i], p.pos[i + 1], p.pos[i + 2]); p.nrm.push(-p.nrm[i], p.nrm[i + 1], p.nrm[i + 2]); p.uv.push(0, 0)
  }
}
type At = (s: number, z: number, d?: number) => V3
/** A block with soft edges on a wall: `q` its four corners [s, z] counter-clockwise, `d` the wall, standing out by `o`. Shares its corners, so it is small in the file. */
export function cushion(p: Part, P: At, n: V3, q: XY[], d: number, o: number, b: number) {
  const c: XY = [(q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4]
  const In = q.map(([s, z], i): XY => { // each corner moves in by b along both of its edges
    const A = q[(i + 3) % 4], B = q[(i + 1) % 4], ua = [A[0] - s, A[1] - z], ub = [B[0] - s, B[1] - z], la = Math.hypot(ua[0], ua[1]), lb = Math.hypot(ub[0], ub[1])
    return [s + (ua[0] / la + ub[0] / lb) * Math.min(b, la * 0.4), z + (ua[1] / la + ub[1] / lb) * Math.min(b, la * 0.4)]
  })
  const O = q.map(([s, z]) => P(s, z, d)), I = In.map(([s, z]) => P(s, z, d + o)), m = P(c[0], c[1], d), N = O.map((v) => { const t = unit(sub(v, m)); return unit([t[0] + n[0] * 0.55, t[1] + n[1] * 0.55, t[2] + n[2] * 0.55]) })
  const t3 = (a: V3, b: V3, c: V3, na: V3, nb: V3, nc: V3) => p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
  t3(I[0], I[1], I[2], n, n, n); t3(I[0], I[2], I[3], n, n, n)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; t3(O[i], O[j], I[j], N[i], N[j], n); t3(O[i], I[j], I[i], N[i], n, n) }
}
/** Roman capitals with slab serifs, cap height 1, as centre-lines. */
export function roman(text: string, gap = 0.2, curve = 5, serifs = true): { paths: Pt[][]; w: number } {
  const pen = new Pen(); let x = 0
  const bar = (a: Pt, b: Pt) => pen.moveTo([x + a[0], a[1]]).lineTo([x + b[0], b[1]])
  const foot = (u: number, v: number, h = 0.17) => serifs && bar([u - h, v ? 0.95 : 0.05], [u + h, v ? 0.95 : 0.05])
  const stem = (u: number) => { bar([u, 0.05], [u, 0.95]); foot(u, 0); foot(u, 1) }
  for (const ch of text) {
    let w = 0.7
    if (ch === ' ') { x += 0.55; continue }
    if (ch === 'I') { w = 0.34; stem(0.17) }
    else if (ch === 'H') { w = 0.9; stem(0.17); stem(0.73); bar([0.17, 0.5], [0.73, 0.5]) }
    else if (ch === 'N') { w = 0.86; stem(0.13); bar([0.72, 0.05], [0.72, 0.95]); foot(0.72, 1); bar([0.13, 0.95], [0.72, 0.05]) }
    else if (ch === 'M') { w = 1.05; stem(0.13); stem(0.92); pen.moveTo([x + 0.13, 0.95]).lineTo([x + 0.525, 0.1]).lineTo([x + 0.92, 0.95]) }
    else if (ch === 'L') { w = 0.72; stem(0.17); pen.moveTo([x + 0.17, 0.05]).lineTo([x + 0.66, 0.05]).lineTo([x + 0.66, 0.3]) }
    else if (ch === 'E' || ch === 'F') { w = 0.72; stem(0.17); pen.moveTo([x + 0.17, 0.95]).lineTo([x + 0.62, 0.95]).lineTo([x + 0.62, 0.72]); bar([0.17, 0.5], [0.5, 0.5]); if (ch === 'E') pen.moveTo([x + 0.17, 0.05]).lineTo([x + 0.66, 0.05]).lineTo([x + 0.66, 0.3]) }
    else if (ch === 'T') { w = 0.8; bar([0.4, 0.05], [0.4, 0.95]); foot(0.4, 0); pen.moveTo([x + 0.05, 0.7]).lineTo([x + 0.05, 0.95]).lineTo([x + 0.75, 0.95]).lineTo([x + 0.75, 0.7]) }
    else if (ch === 'A') { w = 0.95; bar([0.12, 0.05], [0.47, 0.95]); bar([0.47, 0.95], [0.82, 0.05]); foot(0.12, 0, 0.12); foot(0.82, 0, 0.15); bar([0.26, 0.35], [0.68, 0.35]) }
    else if (ch === 'V') { w = 0.9; bar([0.1, 0.95], [0.45, 0.05]); bar([0.45, 0.05], [0.8, 0.95]); foot(0.1, 1, 0.12); foot(0.8, 1, 0.12) }
    else if (ch === 'O' || ch === 'G' || ch === 'C') { w = ch === 'O' ? 0.95 : 0.85; if (ch === 'O') pen.circle([x + 0.47, 0.5], 0.4, 0.45, curve * 2); else { const P: Pt[] = range(curve * 2).map((i) => { const a = 0.75 + (i / (curve * 2 - 1)) * (2 * Math.PI - 1.5); return [x + 0.47 + 0.4 * Math.cos(a), 0.5 + 0.45 * Math.sin(a)] }); pen.moveTo([x + 0.77, 0.98]).lineTo(P[0]); P.slice(1).forEach((q) => pen.lineTo(q)); if (ch === 'G') bar([0.76, 0.1], [0.76, 0.45]) } }
    else if (ch === 'S') { w = 0.68; pen.moveTo([x + 0.55, 0.75]).quadTo([x + 0.5, 0.97], [x + 0.3, 0.95], 2).cubicTo([x, 0.9], [x + 0.02, 0.62], [x + 0.32, 0.5], 3).cubicTo([x + 0.66, 0.4], [x + 0.62, 0.05], [x + 0.3, 0.05], 3).lineTo([x + 0.07, 0.25]) }
    else if (ch === 'U') { w = 0.86; foot(0.13, 1); foot(0.72, 1, 0.12); pen.moveTo([x + 0.13, 0.95]).lineTo([x + 0.13, 0.35]).quadTo([x + 0.15, 0.05], [x + 0.43, 0.05], 2).quadTo([x + 0.7, 0.05], [x + 0.72, 0.35], 2).lineTo([x + 0.72, 0.95]) }
    else if (ch === 'X') { w = 0.85; bar([0.1, 0.05], [0.72, 0.95]); bar([0.1, 0.95], [0.72, 0.05]); for (const u of [0.1, 0.72]) { foot(u, 0, 0.12); foot(u, 1, 0.12) } }
    else if ('BRDP'.includes(ch)) {
      w = ch === 'D' ? 0.88 : 0.8; stem(0.17)
      const bowl = (z0: number, z1: number, r: number) => { pen.moveTo([x + 0.17, z1]).lineTo([x + 0.38, z1]); pen.quadTo([x + 0.38 + r, z1], [x + 0.38 + r, (z0 + z1) / 2], 2).quadTo([x + 0.38 + r, z0], [x + 0.38, z0], 2).lineTo([x + 0.17, z0]) }
      if (ch === 'D') bowl(0.05, 0.95, 0.42); else { bowl(0.5, 0.95, 0.25); if (ch === 'B') bowl(0.05, 0.5, 0.3); if (ch === 'R') pen.moveTo([x + 0.4, 0.5]).lineTo([x + 0.7, 0.05]).lineTo([x + 0.82, 0.05]) }
    } else throw new Error(`no letter ${ch}`)
    x += w + gap
  }
  return { paths: pen.paths, w: x - gap }
}

// ============================================================ the building
/** Heights over y = 0. */
const Z = { plinth: 0.9, ledge: 3.0, gf: 3.25, str: 8.05, pn: 8.5, ped: 10.1, cap: 17.8, cor: 20.8, par: 21.75 }
const MID = -28.7, FRONT = -29.4, RC: XY = [0, 20.4], RR = 19.85, DR = 12.7, LANDING = 1.85

export function build(hi: boolean) {
  const st = new Part(), bk = new Part(), rf = new Part(), wi = new Part(), gl = new Part(), dk = new Part(), lp = new Part()
  const K = kit(hi, st, dk, rf, dk, wi), { poly, mould, lathe, ring } = K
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
    if (hi) return { ...f, block }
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
    return { ...f, block, wall, grid: (p: Part, s0: number, s1: number, z0: number, z1: number, cols: Win[][], d = 0) => wall(p, s0, s1, z0, z1, cols.flat(), d) }
  }
  type Face = ReturnType<typeof face>
  const only = (v: boolean, a: () => void) => { if (v) a() }

  // ---------------------------------------------------------------- pieces
  /** Rows of bossed blocks between z0 and z1, leaving the openings free, with a ring of wedge stones over arches. */
  const rows = (f: Face, s0: number, s1: number, z0: number, z1: number, n: number, wins: Win[], d = 0) => {
    if (!hi && !wins.some((o) => o.w > 2)) { if (s1 - s0 > 1 && z0 < 1.5) f.block(st, s0, s1, 0.9, 2.9, d, d + 0.16); return }
    const H = (z1 - z0) / n, E = 0.2, V = 0.72
    for (const i of range(n)) {
      const a = z0 + i * H, b = a + H, m = (a + b) / 2, cut: XY[] = []
      for (const o of wins) {
        const r = o.w / 2 + E, zs = o.arch ? o.t - o.w / 2 : o.t
        if (b < o.b - 0.05) continue
        let h = 0
        if (m < zs + (o.arch ? 0 : 0.1)) h = r
        else if (o.arch && m - zs < r + V) h = Math.sqrt((r + V) ** 2 - (m - zs) ** 2)
        if (h) cut.push([o.c - h, o.c + h])
      }
      let at = s0
      for (const [l, r] of [...cut.sort((x, y) => x[0] - y[0]), [s1, s1] as XY]) {
        if (l - at > 0.25) {
          if (hi) cushion(st, f.P, f.n, [[at, a], [l, a], [l, b], [at, b]], d, 0.19, 0.13)
          else f.block(st, at, l, a + H * 0.12, b - H * 0.12, d, d + 0.16, 'lrtb')
        }
        at = Math.max(at, r)
      }
    }
    if (hi) for (const o of wins) if (o.arch) {
      const zs = o.t - o.w / 2, r0 = o.w / 2 + E, r1 = r0 + V, k = 5
      for (const i of range(k)) { const a = (Math.PI * i) / k, b = (Math.PI * (i + 1)) / k, q = (r: number, t: number): XY => [o.c + r * Math.cos(t), zs + r * Math.sin(t)]; cushion(st, f.P, f.n, [q(r0, a), q(r1, a), q(r1, b), q(r0, b)], d, i === 2 ? 0.24 : 0.2, 0.1) }
    }
  }
  /** Scrolled keystone up to the string course. */
  const key = (f: Face, c: number, z0: number, z1: number, d = 0) => { if (hi) f.block(st, c - 0.24, c + 0.24, z0 + 0.1, z1 + 0.14, d, d + 0.35, 'lrb') }
  /** The bossed ground floor of a wall: cellar with small openings, ledge line, main windows. */
  const base = (f: Face, s0: number, s1: number, cellar: number[], wins: Win[], d = 0) => {
    const cw = cellar.map((c): Win => ({ c, w: 1.25, b: 1.05, t: 1.95, dep: 0.4 }))
    if (hi) f.wall(st, s0, s1, 0, Z.ledge, cw, d)
    f.wall(st, s0, s1, hi ? Z.ledge : 0, Z.str + 0.1, wins, d)
    rows(f, s0, s1, Z.plinth, 2.88, hi && cellar.length !== 8 && cellar.length !== 1 ? 2 : 1, cw, d)
    rows(f, s0, s1, Z.gf, Z.str - 0.05, hi ? (wins.length === 8 ? 5 : 6) : 2, wins, d) // the long sides in five courses, to save triangles
    for (const o of wins) if (o.w < 2) key(f, o.c, o.t + 0.3, Z.str, d)
    only(hi, () => { for (const o of wins) if (o.w < 2) f.block(st, o.c - o.w / 2 - 0.2, o.c + o.w / 2 + 0.2, o.b - 0.28, o.b, d, d + 0.2) })
  }
  const arcs = (f: Face, c: number, zs: number, r0: number, r1: number, d0: number, d1: number, p = st, n = hi ? 4 : 3, turn = Math.PI) => range(n).forEach((i) => {
    const a = (turn * i) / n, b = (turn * (i + 1)) / n, q = (r: number, t: number, d: number) => f.P(c + r * Math.cos(t), zs + r * Math.sin(t), d), N = (t: number): V3 => [f.u[0] * Math.cos(t), f.u[1] * Math.cos(t), Math.sin(t)]
    poly(p, [q(r0, a, d1), q(r1, a, d1), q(r1, b, d1), q(r0, b, d1)], f.n)
    poly(p, [q(r1, a, d0), q(r1, b, d0), q(r1, b, d1), q(r1, a, d1)], N((a + b) / 2), [N(a), N(b), N(b), N(a)])
    if (hi) { const M = (t: number): V3 => { const v = N(t); return [-v[0], -v[1], -v[2]] }; poly(p, [q(r0, a, d0), q(r0, b, d0), q(r0, b, d1), q(r0, a, d1)], M((a + b) / 2), [M(a), M(b), M(b), M(a)]) }
  })
  /** The tall round-headed window of the main floor and what frames it. */
  const tall = (c: number, w = 2.15, b = 8.95, t = 13.15): Win => ({ c, w, b, t, arch: true, v: 1, h: 1, dep: 0.45 })
  const dress = (f: Face, o: Win, d = 0, part = st, crown = true) => {
    const r = o.w / 2, zs = o.t - r
    if (!hi) { if (o.w > 2.2 && o.v === 1) arcs(f, o.c, zs, r, r + 0.34, d, d + 0.14, part); return }
    arcs(f, o.c, zs, r + 0.03, r + 0.4, d, d + 0.14, part)
    for (const s of [-1, 1]) { const a = o.c + s * (r + 0.02), b = o.c + s * (r + 0.38); f.block(part, Math.min(a, b) - 0.04, Math.max(a, b) + 0.04, zs - 0.28, zs, d, d + 0.22) }
    if (crown) f.block(part, o.c - 0.17, o.c + 0.17, o.t - 0.02, o.t + 0.58, d, d + 0.3)
  }
  /** The small framed window over it: consoles at the sides, hood, sill with a hanging swag. */
  const small = (c: number, w = 1.65): Win => ({ c, w, b: 15.05, t: 16.35, v: 1, dep: 0.4 })
  const frame = (f: Face, c: number, d = 0, w = 1.65) => {
    if (!hi) return
    const h = w / 2
    for (const s of [-1, 1]) { const a = c + s * h, b = c + s * (h + 0.34); f.block(st, Math.min(a, b), Math.max(a, b), 15.05, 16.6, d, d + 0.2, 'lr') }
    f.block(st, c - h - 0.5, c + h + 0.5, 16.6, 16.85, d, d + 0.42)
    f.block(st, c - h - 0.5, c + h + 0.5, 14.8, 15.05, d, d + 0.38)
  }
  /** The moulded band between the two. */
  const band = (f: Face, s0: number, s1: number, d = 0) => f.block(st, s0, s1, 14.05, 14.28, d, d + 0.14, 'tb')
  /** Balusters between two rails. */
  const rail = (f: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, open = hi, ends = '') => {
    const m = (d0 + d1) / 2
    if (!open) { f.block(st, s0, s1, z0, z1, d0, d1, 'lrtk'); return }
    f.block(st, s0, s1, z1 - 0.17, z1, d0, d1, 'lrtbk'); f.block(st, s0, s1, z0, z0 + 0.16, d0 + 0.02, d1 - 0.02, 'tbk' + ends)
    const n = Math.max(1, Math.round((s1 - s0) / 0.85)), a = z0 + 0.14, b = z1 - 0.15, h = b - a
    for (const i of range(n)) { const q = f.P(s0 + ((s1 - s0) * (i + 0.5)) / n, 0, m); lathe(st, q[0], q[1], [[0.15, a], [0.08, b]], 4, Math.PI / 4) }
  }
  const balcony = (f: Face, c: number, w: number, d = 0) => { if (!hi) return; rail(f, c - w / 2, c + w / 2, Z.pn - 0.02, 9.35, d + 0.08, d + 0.34); for (const s of [-1, 1]) f.block(st, c + s * (w / 2 + 0.14) - 0.16, c + s * (w / 2 + 0.14) + 0.16, Z.pn - 0.02, 9.45, d, d + 0.36, 'lrtb') }
  const pilaster = (f: Face, c: number, w = 0.85, d = 0, o = 0.24) => {
    if (!hi) { f.block(st, c - w / 2, c + w / 2, Z.pn - 0.1, Z.cap, d, d + o, 'lr'); return }
    f.block(st, c - w / 2, c + w / 2, Z.pn - 0.02, 16.9, d, d + o, 'lr')
    f.prism(st, [[c - w / 2, 16.9], [c + w / 2, 16.9], [c + w / 2 + 0.16, 17.6], [c - w / 2 - 0.16, 17.6]], d, d + o + 0.12, false)
    f.block(st, c - w / 2 - 0.2, c + w / 2 + 0.2, 17.6, 17.82, d, d + o + 0.18, 'lrb')
  }
  /** A Corinthian column on its pedestal. */
  const column = (f: Face, s: number, d: number) => {
    const [x, y] = f.P(s, 0, d), t = Math.atan2(f.u[1], f.u[0]), sq = (h: number, z0: number, z1: number, w = 'lrtk') => f.block(st, s - h, s + h, z0, z1, d - h, d + h, w)
    if (!hi) { sq(0.6, Z.pn - 0.1, Z.ped, 'lrt'); lathe(st, x, y, [[0.52, Z.ped], [0.45, 16.6], [0.78, 17.8], [0, 17.8]], 5, t); return }
    sq(0.62, Z.pn - 0.02, 9.9, 'lrb'); sq(0.7, 9.9, Z.ped, 'lrtb')
    lathe(st, x, y, [[0.66, Z.ped], [0.5, 10.42], [0.42, 16.5], [0.49, 16.58]], 8, t)
    // the leaves as one lobed bell under the abacus
    skin(st, [[16.575, 0.49, 0.49], [17.25, 0.78, 0.55], [17.56, 0.52, 0.5]].map(([z, a, b]) => range(12).map((i): V3 => { const r = i % 2 ? b : a, e = t + (Math.PI * i) / 6; return [x + r * Math.cos(e), y + r * Math.sin(e), z] })))
    sq(0.62, 17.55, 17.82, 'lrbk')
  }
  /** Wall with flat grooves between smooth courses, as on the corner piers. */
  const quoin = (f: Face, s0: number, s1: number, z0: number, z1: number, d = 0, o = 0.09) => { if (!hi || s1 - s0 < 0.6) return; const n = Math.round((z1 - z0) / 1.17), H = (z1 - z0) / n; for (const i of range(n)) cushion(st, f.P, f.n, [[s0, z0 + i * H], [s1, z0 + i * H], [s1, z0 + (i + 1) * H], [s0, z0 + (i + 1) * H]], d, o, 0.07) }

  /** The main entablature along a line of points, with its brackets. */
  const ent = (pts: XY[], skip: number[] = [], stop = 0) => {
    mould(st, pts, hi ? [[0, Z.cap - 0.02], [0.1, Z.cap - 0.02], [0.2, 18.5], [0.04, 18.52], [0.04, 19.45], [0.34, 19.75], [0.34, 20.12], [0.92, 20.14], [0.92, 20.4], [1.08, Z.cor], [-0.45, 20.9]]
      : [[0, Z.cap - 0.02], [0.12, Z.cap - 0.02], [0.12, 19.6], [1.06, 20.4], [-0.45, 20.9]])
    if (hi) for (let i = 0; i + 1 < pts.length; i++) { if (skip.includes(i)) continue; const f = face(pts[i], pts[i + 1]), n = Math.round((f.w - stop) / 2.15); if (f.w > 1.2) for (const k of range(n)) { const c = (f.w * (k + 0.5)) / n; f.block(st, c - 0.19, c + 0.19, 19.86, 20.13, 0.3, 0.84, 'lrb') } }
  }
  const string = (pts: XY[], low = true) => { mould(st, pts, hi ? [[0, Z.str - 0.1], [0.2, Z.str + 0.05], [0.36, Z.str + 0.14], [0.36, Z.str + 0.36], [-0.05, Z.pn]] : [[0, Z.str - 0.1], [0.34, Z.str + 0.1], [-0.05, Z.pn]]); if (low && hi) mould(st, pts, [[0, 2.85], [0.28, 2.95], [0.28, 3.12], [0, 3.25]]) }
  const urn = (x: number, y: number, z: number, h = 1.5) => { if (hi) lathe(st, x, y, [[0.3, z], [0.14, z + h * 0.16], [0.4, z + h * 0.42], [0.2, z + h * 0.66], [0.24, z + h * 0.78], [0, z + h]], 6); else lathe(st, x, y, [[0.2, z], [0.42, z + h * 0.45], [0, z + h]], 5) }
  /** A palmette on a parapet corner. */
  const palm = (f: Face, s: number, z: number, d: number) => f.prism(st, [[s - 0.32, z], [s + 0.32, z], [s + 0.42, z + 0.45], [s + 0.2, z + 0.85], [s, z + 1], [s - 0.2, z + 0.85], [s - 0.42, z + 0.45]].map(([a, b]) => [a, b] as XY), d - 0.18, d + 0.18)

  // ---------------------------------------------------------------- the western half; mirrored below
  const P0: XY = [-41.95, 20.2], P1: XY = [-41.95, 21.6], P2: XY = [-54.7, 21.6], P3: XY = [-54.7, -13.8], P4: XY = [-56.5, -13.8], P5: XY = [-56.5, -25.5]
  const STEP: XY[] = hi ? [[-55.6, -25.5], [-55.6, -26.35], [-55.2, -26.35], [-55.2, -26.7], [-54.3, -26.7]] : [[-55.6, -25.5], [-55.6, -26.7], [-54.3, -26.7]]
  const P6: XY = [-54.3, -27.6], P7: XY = [-42.05, -27.6], P8: XY = [-42.05, -26.1], P9: XY = [-13, -26.1], P10: XY = [-13, FRONT], P11: XY = [-7, FRONT]
  const gfWin = (c: number, w: number, arch = true): Win => ({ c, w, b: 3.75, t: arch ? 6.45 : 6.95, arch: arch && hi, v: 1, h: arch ? 1 : 0, dep: 0.5 })

  { // north end of the side wing: bossed ground floor, brick above with stone corners
    const f = face(P1, P2), c = f.w / 2
    base(f, 0, f.w, [c], [gfWin(c, 1.5, false)])
    f.grid(bk, 0, f.w, Z.str + 0.1, Z.cap, [[{ c, w: 1.55, b: 9.1, t: 11.2, v: 1, h: 1 }, { c, w: 1.55, b: 11.9, t: 14.1, v: 1, h: 1 }, small(c)]])
    frame(f, c)
    for (const a of [0, f.w - 1]) { f.block(st, a, a + 1, Z.pn - 0.1, Z.cap, 0, 0.14, 'lr'); quoin(f, a, a + 1, Z.pn, Z.cap, 0.14, 0.07) }
    if (hi) for (const s of [-1, 1]) f.block(st, c + s * 1 - 0.17, c + s * 1 + 0.17, Z.pn, 14.5, 0, 0.12, 'lr')
    // low gable of the roof behind
    poly(st, [f.P(0.3, 20.85), f.P(f.w - 0.2, 20.85), f.P(6.05, 23)], f.n); poly(st, [f.P(0.3, 20.85, -0.4), f.P(f.w - 0.2, 20.85, -0.4), f.P(6.05, 23, -0.4)], [-f.n[0], -f.n[1], 0])
  }
  { // the long side: eight bays between pilasters
    const f = face(P2, P3), n = 8, p = 4.05, c0 = (f.w - p * n) / 2 + p / 2 + 0.3, C = range(n).map((i) => c0 + p * i)
    base(f, 0, f.w, C, C.map((c) => gfWin(c, 1.5, false)))
    f.grid(st, 0, f.w, Z.pn - 0.4, Z.cap, C.map((c) => hi ? [{ c, w: 1.55, b: 8.95, t: 11.2, v: 1, dep: 0.45 }, { c, w: 1.55, b: 11.85, t: 14.0, v: 1, dep: 0.45 }, small(c)] : [{ c, w: 1.55, b: 8.95, t: 14 }, small(c)]))
    C.forEach((c) => { frame(f, c); only(hi, () => { for (const s of [-1, 1]) f.block(st, c + s * 0.95 - 0.16, c + s * 0.95 + 0.16, Z.pn, 14.05, 0, 0.1, 'lrtb'); f.block(st, c - 0.6, c + 0.6, 11.38, 11.68, -0.02, 0.08) }) })
    for (const i of range(n + 1)) pilaster(f, c0 + p * (i - 0.5), 0.95)
    band(f, 0, f.w)
  }
  { // step back to the corner block
    const f = face(P3, P4); base(f, 0, f.w, [], []); const g = face(P3, [-55.6, -13.8]); g.wall(st, 0, g.w, Z.pn - 0.4, Z.cap); quoin(g, 0, g.w, Z.pn, Z.cap)
  }
  /** One front of the corner block: two pairs of columns, niches with blank roundels between them, the window in the middle. */
  const block = (a: XY, b: XY, ua: XY, ub: XY) => {
    const f = face(a, b), c = f.w / 2, D = -0.9, G = [-3.45, 0, 3.45]
    base(f, 0, f.w, G.map((s) => c + s), G.map((s) => gfWin(c + s, 1.6)))
    const g = face(ua, ub), o = g.P(0, 0), e = (c + (f.P(0, 0)[0] - o[0]) * f.u[0] + (f.P(0, 0)[1] - o[1]) * f.u[1]) // the same middle on the wall behind
    const w = tall(e)
    const niche = (s: number): Win => ({ c: e + s, w: 1.4, b: 10.25, t: 13.3, arch: true, dep: 0.5, glass: st })
    g.wall(st, 0, e - 1.5, Z.pn - 0.4, 14.3, hi ? [niche(-3.45)] : []); g.wall(st, e - 1.5, e + 1.5, Z.pn - 0.4, 14.3, [w]); g.wall(st, e + 1.5, g.w, Z.pn - 0.4, 14.3, hi ? [niche(3.45)] : [])
    g.wall(st, 0, g.w, 14.3, Z.cap, [small(e)]); frame(g, e); dress(g, w)
    band(g, e - 5.3, e + 5.3)
    for (const s of [-3.45, 3.45]) {
      if (hi) { dress(g, { c: e + s, w: 1.4, b: 10.25, t: 13.3 }, 0, st, false); arcs(g, e + s, 15.55, 0.54, 0.74, 0, 0.13, st, 12, 2 * Math.PI); g.block(st, e + s - 0.7, e + s + 0.7, 16.75, 17.35, 0, 0.12) }
      f.block(st, c + s - 1, c + s + 1, Z.pn - 0.1, Z.ped - 0.05, D, -0.25, 't')
    }
    for (const s of [-4.85, -2.05, 2.05, 4.85]) column(f, c + s, -0.52)
    balcony(f, c, 2.5, -0.65)
    poly(st, [f.P(0, Z.cap, D), f.P(f.w, Z.cap, D), f.P(f.w, Z.cap, 0), f.P(0, Z.cap, 0)], DN)
    poly(st, [f.P(0, Z.pn - 0.02, D), f.P(f.w, Z.pn - 0.02, D), f.P(f.w, Z.pn - 0.02, 0), f.P(0, Z.pn - 0.02, 0)], UP)
    // parapet: solid at the ends, balusters in the middle, cone urns and palmettes
    const r = -0.1
    for (const [x, y] of [[0, 3], [f.w - 3, f.w]]) f.block(st, x, y, Z.cor - 0.05, 21.85, r - 0.45, r, 'lrtk')
    rail(f, 3, f.w - 3, Z.cor, 21.8, r - 0.4, r - 0.05)
    for (const s of [0.55, 3, f.w - 3, f.w - 0.55]) { f.block(st, s - 0.4, s + 0.4, Z.cor - 0.05, 21.95, r - 0.52, r + 0.07, 'lrtk'); const q = f.P(s, 0, r - 0.22); if (s > 2 && s < f.w - 2) urn(q[0], q[1], 21.95, 1.55); else palm(f, s, 21.95, r - 0.22) }
  }
  block(P4, P5, [-55.6, -13.8], STEP[0])
  const SN = STEP.length - 1
  block(P6, P7, STEP[SN - 1], [-42.05, -26.7])
  { // the stepped corner between them, in smooth courses, with its rain pipe
    const C = STEP.slice(0, SN)
    base(face(P5, STEP[0]), 0, 0.9, [], []); base(face(STEP[SN], P6), 0, 0.9, [], []); base(face(STEP[SN - 1], STEP[SN]), 0, hi ? 0.9 : 1.3, [], [])
    for (const i of range(SN - 1)) { const f = face(C[i], C[i + 1]); base(f, 0, f.w, [], []); f.wall(st, 0, f.w, Z.pn - 0.4, Z.cap); quoin(f, 0.02, f.w - 0.02, Z.pn, Z.cap) }
    for (const [a, b] of [[STEP[SN], STEP[SN - 1]]] as [XY, XY][]) { const f = face(b, a); quoin(f, 0, 0.5, Z.pn, Z.cap) }
    if (hi) { lathe(rf, -55.32, -26.5, [[0.1, 0.6], [0.1, 20.1]], 6); for (const z of [8.3, 13.6]) lathe(rf, -55.32, -26.5, [[0.1, z - 0.12], [0.15, z], [0.1, z + 0.12]], 6) }
    const par = (a: XY, b: XY) => { const f = face(a, b); f.block(st, 0, f.w, Z.cor - 0.05, 21.9, -0.5, -0.1, 'lrtk') }
    for (const i of range(SN)) par(STEP[i], STEP[i + 1])
  }
  { // from the corner block to the front wing
    const f = face(P7, P8); base(f, 0, f.w, [], []); const g = face([-42.05, -26.7], P8); g.wall(st, 0, g.w, Z.pn - 0.4, Z.cap); quoin(g, 0, g.w, Z.pn, Z.cap)
  }
  { // the front wing: seven bays
    const f = face(P8, P9), n = 7, p = 3.97, c0 = f.w / 2 - 3 * p, C = range(n).map((i) => c0 + p * i)
    base(f, 0, f.w, C, C.map((c) => gfWin(c, 1.4)))
    f.grid(st, 0, f.w, Z.pn - 0.4, Z.cap, C.map((c) => [tall(c), small(c)]))
    C.forEach((c) => { dress(f, tall(c)); frame(f, c); balcony(f, c, 2.3) })
    for (const i of range(n + 1)) pilaster(f, c0 + p * (i - 0.5), 0.8)
    band(f, 0, f.w)
    if (!hi) f.block(st, 0, f.w, Z.cor, Z.par, -0.5, -0.1, 'tk'); else for (const i of range(n)) { const s = c0 + p * i; rail(f, s - p / 2 + 0.3, s + p / 2 - 0.3, Z.cor, Z.par, -0.5, -0.15) }
    if (hi) for (const i of range(n + 1)) { const s = Math.max(0.3, Math.min(f.w - 0.3, c0 + p * (i - 0.5))); f.block(st, s - 0.3, s + 0.3, Z.cor - 0.05, Z.par + 0.08, -0.55, -0.1, 'lrtk') }
  }
  // the middle block: its flank and its outer bay
  {
    const f = face(P9, P10); base(f, 0, f.w, [], [])
    const g = face(P9, [-13, -28.5]); g.wall(st, 0, g.w, Z.pn - 0.4, Z.cap); quoin(g, 0.05, g.w, Z.pn, Z.cap)
  }
  const C3 = 3 // the outer bay's middle on its face
  {
    const f = face(P10, P11), D = -0.9, g = face([-13, -28.5], [-7, -28.5])
    base(f, 0, f.w, [C3], [gfWin(C3, 1.55)])
    g.grid(st, 0, 6, Z.pn - 0.4, Z.cap, [[tall(C3), small(C3)]]); dress(g, tall(C3)); frame(g, C3); band(g, 1.4, 4.6)
    for (const s of [0.9, 5.1]) column(f, s, -0.52)
    balcony(f, C3, 2.5, -0.65)
    poly(st, [f.P(0, Z.cap, D), f.P(6, Z.cap, D), f.P(6, Z.cap, 0), f.P(0, Z.cap, 0)], DN); poly(st, [f.P(0, Z.pn - 0.02, D), f.P(6, Z.pn - 0.02, D), f.P(6, Z.pn - 0.02, 0), f.P(0, Z.pn - 0.02, 0)], UP)
    const r = face(P11, [-7, MID]); base(r, 0, 0.7, [], [])
    // the square pier that ends the loggia
    const m = face([-7, MID], [7, MID])
    m.block(st, -0.04, 0.85, Z.pn - 0.1, 16.7, -1.85, -0.17, 'lr'); m.block(st, -0.04, 0.95, 16.7, 17.82, -1.85, -0.12, 'rb'); only(hi, () => m.block(st, 0, 0.97, Z.pn - 0.1, Z.ped, -1.85, -0.12, 'rt'))
  }
  // ring lines: string course, entablature
  string([P1, P2, P3, P4, P5, ...STEP, P6, P7, P8, P9, P10, P11, [-7, MID]])
  ent([P1, P2, P3, P4, P5, ...STEP, P6, P7, P8, P9, P10, P11, [-7, MID]])
  poly(st, [[-12.9, -29.2, 20.9], [-6.8, -29.2, 20.9], [-6.8, -28.2, 20.9], [-12.9, -28.2, 20.9]], UP); poly(st, [[-7, -28.5, 20.88], [0, -28.5, 20.88], [0, -28.1, 20.88], [-7, -28.1, 20.88]], UP)
  { // attic over the middle block: outer field with its relief between two standing figures
    const y = -28.5, z0 = Z.cor + 0.05, f = face([-12.6, -17.3], [-12.6, y]), g = face([-12.6, y], [-6.9, y])
    f.wall(st, 0, f.w, z0 - 0.3, 24.2); quoin(f, 0.02, f.w - 0.02, z0 + 0.3, 23.6)
    g.wall(st, 0, g.w, z0 - 0.3, 24.2); g.block(st, 0, g.w, z0 - 0.1, z0 + 0.35, 0, 0.2, 't')
    const P = (s: number, z: number, d: number) => (a: number, b: number, c: number): V3 => g.P(s + a, z + c, d + b)
    for (const [s, arm] of [[0.65, 1], [4.75, -1]]) { g.block(st, s - 0.55, s + 0.55, z0 - 0.1, z0 + 0.35, 0, 1.05); person(st, P(s, z0 + 0.34, 0.5), 2.75, { n: hi ? 8 : 4, arm }) }
    g.block(st, 1.35, 4.05, 21.45, 23.35, 0, 0.1)
    if (hi) for (const i of range(4)) person(st, (a, b, c) => P(1.8 + i * 0.6, 21.5, 0.1)(a, b * 0.45, c), 1.6 + 0.12 * (i % 3), { n: 4, plain: true, arm: i % 2 ? 1 : -1, sit: i === 2 })
    else g.block(st, 1.5, 3.9, 21.7, 23.1, 0.08, 0.2)
    mould(st, [[-12.6, -17.3], [-12.6, y], [-6.9, y]], hi ? [[0, 23.6], [0.18, 23.68], [0.18, 23.8], [0.42, 23.95], [0.42, 24.18], [-0.1, 24.25]] : [[0, 23.6], [0.4, 23.95], [0.4, 24.2], [-0.1, 24.25]])
    const b = (s0: number, s1: number, F: Face) => rail(F, s0, s1, 24.2, 25.05, -0.3, 0.05, hi)
    b(0.9, 4.7, g); b(0.4, 3.6, f); b(4.1, 7.3, f); b(7.8, f.w - 0.7, f)
    for (const s of [0.25, 3.85, 7.55]) f.block(st, s - 0.3, s + 0.3, 24.2, 25.1, -0.36, 0.1, 'lrtk')
    for (const s of [0.45, 5.15]) { g.block(st, s - 0.45, s + 0.45, 24.2, 25.15, -0.5, 0.12, 'lrtk'); const q = g.P(s, 0, -0.2); urn(q[0], q[1], 25.15, 1.3) }
  }
  // rear wing, yellow brick, towards the yard
  const backRow = (f: Face, C: number[], top: number, upper: XY[], w = 1.55) => {
    let at = 0
    const qb = (a: number, b: number, y0: number, y1: number) => { if (b - a > 0.01 && y1 - y0 > 0.01) poly(bk, [f.P(a, y0), f.P(b, y0), f.P(b, y1), f.P(a, y1)], f.n) }
    if (!hi) qb(0, f.w, 0, top)
    else { for (const c of C) { const l = c - w / 2 - 0.3, r = c + w / 2 + 0.3, U = [[0, 3.1], [7.75, Z.pn - 0.1], ...(upper[2] ? [[upper[1][1] + 0.3, upper[2][0] - 0.3], [upper[2][1] + 0.3, top]] : [[upper[1][1] + 0.3, top]])]; qb(at, l, 0, top); at = r; for (const [a, b] of U) qb(l, r, a, b) } qb(at, f.w, 0, top) }
    if (!hi) { for (const c of C) for (const [x, y] of [[3.6, 7.3], ...upper]) f.block(wi, c - w / 2, c + w / 2, x, y, 0, 0.12, 'lrt'); return }
    for (const c of C) for (const g of hi ? [[3.1, 7.75, [3.5, 5.15], [5.75, 7.45]], [Z.pn - 0.1, upper[1][1] + 0.3, ...upper.slice(0, 2)], ...upper.slice(2).map((u) => [u[0] - 0.3, u[1] + 0.3, u])] : [[3.6, 7.3], ...upper]) {
      const [a, b, ...os] = g as [number, number, ...XY[]], l = c - w / 2 - 0.3, r = c + w / 2 + 0.3
      f.grid(st, l, r, a, b, [os.map(([x, y]) => ({ c, w, b: x, t: y, v: 1, dep: 0.38 }))], 0.1)
      for (const [s, e] of [[l, -1], [r, 1]]) poly(st, [f.P(s, a, 0), f.P(s, a, 0.1), f.P(s, b, 0.1), f.P(s, b, 0)], [f.u[0] * e, f.u[1] * e, 0])
      poly(st, [f.P(l, b, 0), f.P(r, b, 0), f.P(r, b, 0.1), f.P(l, b, 0.1)], UP); poly(st, [f.P(l, a, 0), f.P(r, a, 0), f.P(r, a, 0.1), f.P(l, a, 0.1)], DN)
    }
  }
  {
    const f = face([-19, 20.2], P0), C = range(5).map((i) => 4.3 + i * 4.05)
    backRow(f, C, 20.1, hi ? [[8.9, 11.2], [11.9, 14], [15.1, 16.6]] : [[8.9, 16.6]])
    mould(st, [[-19, 20.2], P0], [[0, 8], [0.18, 8.1], [0.18, 8.35], [0, 8.45]]); mould(st, [[-19, 20.2], P0], hi ? [[0, 19.2], [0.16, 19.35], [0.16, 19.7], [0.5, 20.1], [0.5, 20.45], [-0.3, 20.6]] : [[0, 19.3], [0.5, 20.1], [0.5, 20.45], [-0.3, 20.6]])
    only(hi, () => { for (const i of range(6)) f.block(bk, 2.3 + 4.05 * i - 0.35, 2.3 + 4.05 * i + 0.35, Z.pn - 0.05, 19.4, 0, 0.09, 'lrb') })
    const u = face([-12.5, 20.2], [-19, 20.2]); u.wall(bk, 0, u.w, 14.8, 20.1); mould(st, [[-12.5, 20.2], [-19, 20.2]], hi ? [[0, 19.2], [0.16, 19.35], [0.16, 19.7], [0.5, 20.1], [0.5, 20.45], [-0.3, 20.6]] : [[0, 19.3], [0.5, 20.1], [0.5, 20.45], [-0.3, 20.6]])
    const g = face(P0, P1); g.wall(st, 0, g.w, 0, 20.7); quoin(g, 0.02, g.w - 0.02, 0.9, 19.9)
  }
  // ---- roofs of the western half
  const V = (x: number, y: number, z: number): V3 => [x, y, z], R1 = 22.9, top = (...q: V3[]) => poly(rf, q, UP)
  top(V(-54.9, -25.9, 20.85), V(-12.6, -25.9, 20.85), V(-12.6, -19.5, R1), V(-48.2, -19.5, R1))
  top(V(-54.9, 21.55, 20.75), V(-54.9, -25.9, 20.85), V(-48.2, -19.5, R1), V(-48.2, 21.55, R1))
  top(V(-56.3, -13.6, 20.85), V(-56.3, -25.7, 20.85), V(-54.4, -25.9, 20.83), V(-54.4, -13.6, 20.78)); top(V(-55.5, -26.3, 20.82), V(-54.8, -27, 20.82), V(-54.8, -25.6, 20.82), V(-55.5, -25.6, 20.82)); top(V(-54.9, -27.4, 20.84), V(-41.9, -27.4, 20.84), V(-41.9, -25.4, 20.83), V(-54.9, -25.4, 20.83))
  top(V(-48.2, -19.5, R1), V(0, -19.5, R1), V(0, -13.4, 21.2), V(-42.3, -13.4, 21.2)); top(V(-48.2, -19.5, R1), V(-42.3, -13.4, 21.2), V(-42.3, 8.1, 21.2), V(-48.2, 13.5, R1))
  top(V(-42.3, 8.1, 21.2), V(-12.7, 8.1, 21.2), V(-12.7, 13.5, R1), V(-48.2, 13.5, R1)); top(V(-48.2, 13.5, R1), V(-12.7, 13.5, R1), V(-12.7, 20.4, 20.6), V(-41.75, 20.4, 20.6)); top(V(-48.2, 13.5, R1), V(-41.75, 20.4, 20.6), V(-41.75, 21.55, 20.6), V(-48.2, 21.55, R1))
  top(V(-20.3, -13.5, 21.5), V(0, -13.5, 21.5), V(0, 8.3, 21.5), V(-20.3, 8.3, 21.5)); K.poly(rf, [V(-20.3, 8.3, 21.2), V(0, 8.3, 21.2), V(0, 8.3, 21.5), V(-20.3, 8.3, 21.5)], [0, 1, 0]); K.poly(rf, [V(-20.3, -13.5, 21.2), V(0, -13.5, 21.2), V(0, -13.5, 21.5), V(-20.3, -13.5, 21.5)], [0, -1, 0])
  top(V(-12.7, 1.6, 21.7), V(0, 1.6, 22.8), V(0, 6.97, 22.8), V(-12.7, 6.97, 21.7)); K.poly(rf, [V(-12.7, 1.6, 21.5), V(0, 1.6, 21.5), V(0, 1.6, 22.8), V(-12.7, 1.6, 21.7)], [0, -1, 0]); K.poly(rf, [V(-12.7, 1.6, 21.5), V(-12.7, 6.88, 21.5), V(-12.7, 6.88, 21.7), V(-12.7, 1.6, 21.7)], [-1, 0, 0])
  { // glass roof over the court
    const x0 = -42.3, x1 = -20.2, y0 = -13.4, y1 = 8.1, zb = 21.8, A: V3 = [(x0 + x1) / 2, (y0 + y1) / 2, 25.8], Q: V3[] = [[x0, y0, zb], [x1, y0, zb], [x1, y1, zb], [x0, y1, zb]]
    for (const i of range(4)) {
      const a = Q[i], b = Q[(i + 1) % 4], f = face([a[0], a[1]], [b[0], b[1]]), N = unit([f.n[0] * 4, f.n[1] * 4, 10.9])
      f.wall(rf, 0, f.w, 21, zb + 0.04); poly(rf, [f.P(0, zb + 0.04), f.P(f.w, zb + 0.04), f.P(f.w - 0.3, zb + 0.04, -0.3), f.P(0.3, zb + 0.04, -0.3)], UP)
      poly(gl, [a, b, A], N)
      const bar = (p: V3, q: V3, w: number, h: number) => { const t = unit(cross(sub(q, p), N)), B = (v: V3, s: number, o: number): V3 => [v[0] + t[0] * s + N[0] * o, v[1] + t[1] * s + N[1] * o, v[2] + t[2] * s + N[2] * o]; poly(rf, [B(p, -w, h), B(p, w, h), B(q, w, h), B(q, -w, h)], N); for (const s of [-w, w]) poly(rf, [B(p, s, 0), B(q, s, 0), B(q, s, h), B(p, s, h)], [t[0] * s, t[1] * s, t[2] * s]) }
      const m = hi ? 6 : 2
      for (const k of range(m - 1)) { const t = (k + 1) / m, u = Math.min(t, 1 - t) * 2, e = mix3(a, b, t), at = mix3(t < 0.5 ? a : b, A, u); bar(e, at, hi ? 0.05 : 0.14, 0.08) }
      if (hi) for (const k of range(3)) { const t = (k + 1) / 4; bar(mix3(a, A, t), mix3(b, A, t), 0.05, 0.08) }
    }
    for (const q of Q) limb(rf, [q[0], q[1], q[2] + 0.05], [A[0], A[1], A[2] + 0.05], 0.13, 0.13, 4)
  }
  if (hi) for (const [x, y, w, d, h] of [[-16, -9, 0.5, 0.5, 0.6], [-17.5, 3, 0.4, 0.8, 0.5], [-15, -3.5, 0.5, 0.5, 0.5]]) lathe(rf, x, y, [[w * 1.4, 21.5], [w * 1.4, 21.5 + h], [0, 21.5 + h + 0.05]], 4, Math.PI / 4 + 0 * d, true)
  lathe(st, -15.6, 11.8, [[2.75, 20.5], [2.75, 24.55], [2.9, 24.6], [2.9, 24.9], [2.55, 24.9], [2.55, 24.7]], hi ? 16 : 8); poly(rf, ring(-15.6, 11.8, 2.55, hi ? 16 : 8).map(([x, y]): V3 => [x, y, 24.7]), UP)
  { const b = (x0: number, x1: number, y0: number, y1: number, z: number) => { const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; K.faces(r).forEach((g) => g.wall(rf, 0, g.w, 21.4, z)); poly(rf, r.map(([x, y]): V3 => [x, y, z]), UP) }; b(-11.8, -9.1, -14.2, -9.5, 24.6) }
  mirror([st, bk, rf, wi, gl, dk, lp])

  // ---------------------------------------------------------------- the middle of the front
  const M = face([-7, MID], [7, MID]), C5 = [2.4, 7, 11.6]
  {
    const D = -1.05, doors = C5.map((c): Win => ({ c, w: 2.5, b: LANDING, t: 6.35, arch: true, dep: 1.05 }))
    M.wall(st, 0, 14, 0, Z.str + 0.1, doors)
    if (hi) rows(M, 0, 14, 1.9, Z.str - 0.05, 9, doors)
    for (const [i, o] of doors.entries()) {
      const c = o.c, zd = 4.65
      if (i === 1) { for (const s of [-1, 1]) M.block(dk, c + s * 1.0 - 0.25, c + s * 1.0 + 0.25, o.b, zd, D, D + 0.5); M.block(dk, c - 0.05, c + 0.05, o.b, zd, D, D + 0.14, 'lr') }
      else { M.block(dk, c - 1.25, c + 1.25, o.b, zd, D, D + 0.2, 't'); if (hi) for (const s of [-0.58, 0.58]) for (const r of range(3)) M.block(dk, c + s - 0.4, c + s + 0.4, o.b + 0.35 + r * 0.82, o.b + 1 + r * 0.82, D + 0.2, D + 0.28) }
      M.block(dk, c - 1.25, c + 1.25, zd, zd + 0.3, D, D + 0.34, 'tb')
      if (hi) { for (const k of range(7)) { const x = -0.94 + k * 0.313; M.block(dk, c + x - 0.04, c + x + 0.04, zd + 0.3, 5.1 + Math.sqrt(1.25 ** 2 - x * x) - 0.05, D + 0.04, D + 0.2, 'lr') } M.block(dk, c - 1.15, c + 1.15, 5.35, 5.45, D + 0.04, D + 0.22, 'tb'); arcs(M, c, 5.1, 1.06, 1.24, D, D + 0.24, dk, 8) }
      // heads in their shells over the three arches
      const q: XY[] = [[c - 0.3, 6.6], [c + 0.3, 6.6], [c + 0.62, 7.35], [c + 0.5, 8], [c, 8.3], [c - 0.5, 8], [c - 0.62, 7.35]]
      M.prism(st, q, 0, 0.55, false, [c, 7.4])
      if (hi) { // a woman's head: hair parted in the middle and falling to both sides, face, nose, brow line, neck
        const sec = (z: number, a: number, b: number, d0: number, n = 8) => range(n).map((i) => { const t = ((i + 0.5) / n) * 2 * Math.PI; return M.P(c + a * Math.cos(t), z, d0 + b * Math.sin(t)) })
        skin(st, [sec(7.0, 0.3, 0.1, 0.5), sec(7.3, 0.47, 0.2, 0.52), sec(7.75, 0.45, 0.27, 0.55), sec(8.05, 0.27, 0.22, 0.58), sec(8.2, 0.08, 0.06, 0.55)])
        skin(st, [sec(6.78, 0.24, 0.16, 0.55), sec(7.02, 0.13, 0.12, 0.6), sec(7.08, 0.1, 0.1, 0.74), sec(7.25, 0.21, 0.19, 0.72), sec(7.55, 0.27, 0.23, 0.72), sec(7.8, 0.23, 0.2, 0.72)])
        if (i === 1) for (const e of [-1, 1]) poly(st, [M.P(c, 7.75, 0.96), M.P(c, 8.05, 1.02), M.P(c, 8.42, 0.8), M.P(c, 8.42, 0.3), M.P(c + e * 0.07, 8.1, 0.3), M.P(c + e * 0.07, 7.9, 0.85)], [M.u[0] * e, M.u[1] * e, 0]) // the crest of Minerva's helmet
        for (const e of [-1, 1]) poly(st, [M.P(c, 7.6, 0.94), M.P(c + e * 0.055, 7.34, 0.9), M.P(c, 7.34, 1.02)], [M.u[0] * e + M.n[0] * 0.5, M.u[1] * e + M.n[1] * 0.5, 0]); poly(st, [M.P(c - 0.055, 7.34, 0.9), M.P(c + 0.055, 7.34, 0.9), M.P(c, 7.34, 1.02)], DN)
      } else { const h = M.P(c, 7.45, 0.62); lathe(st, h[0], h[1], [[0, 6.85], [0.3, 7.1], [0.36, 7.5], [0, 8.05]], 5) }
    }
  }
  string([[-7, MID], [7, MID]], false)
  {
    const g = face([-7, -26.9], [7, -26.9])
    g.grid(st, 0, 14, Z.pn - 0.4, Z.cap, C5.map((c) => [tall(c, 2.3), small(c)])); C5.forEach((c) => { dress(g, tall(c, 2.3)); frame(g, c); balcony(g, c, 2.6, 0.5); if (hi) for (const s of [-1, 1]) cushion(st, g.P, g.n, [[c + s * 1.6 - 0.4, 13.05], [c + s * 1.6 + 0.4, 13.05], [c + s * 1.6 + 0.4, 13.75], [c + s * 1.6 - 0.4, 13.75]], 0, 0.14, 0.2) }); band(g, 0, 14)
    for (const c of [4.7, 9.3]) { column(M, c, -0.55); only(hi, () => g.block(st, c - 0.45, c + 0.45, Z.pn, Z.cap, 0, 0.2, 'lr')) }
    poly(st, [M.P(0, Z.cap, -1.8), M.P(14, Z.cap, -1.8), M.P(14, Z.cap, 0), M.P(0, Z.cap, 0)], DN); poly(st, [M.P(0, Z.pn - 0.02, -1.8), M.P(14, Z.pn - 0.02, -1.8), M.P(14, Z.pn - 0.02, 0), M.P(0, Z.pn - 0.02, 0)], UP)
  }
  ent([[-7, MID], [7, MID]])
  const inscribe = (t: string, z: number, h: number, f: Face, d: number, w: number, width = 0.13, curve = 5) => { const r = roman(t, 0.2, curve, false), k = w / r.w; strokes(bk, r.paths, { width, depth: 0.07, place: (u, v, o) => f.P(f.w / 2 - w / 2 + u * k, z + v * h, d + o) }) }
  if (hi) inscribe('BIBLIOTHECA ALBERTINA', 18.62, 0.72, M, 0.04, 9.9, 0.13, 3)
  { // attic with the king's inscription, balustrade, genii and the university's arms
    const y = -28.25, g = face([-6.9, y], [6.9, y]), z0 = Z.cor - 0.2
    g.wall(st, 0, g.w, z0, 24.2); g.block(st, 0, g.w, z0, 21.25, 0, 0.12, 't')
    mould(st, [[-6.9, y], [6.9, y]], hi ? [[0, 23.6], [0.18, 23.68], [0.18, 23.8], [0.42, 23.95], [0.42, 24.18], [-0.1, 24.25]] : [[0, 23.6], [0.4, 23.95], [0.4, 24.2], [-0.1, 24.25]])
    for (const s of [-1, 1]) { const f = s < 0 ? face([-6.9, -28.5], [-6.9, y]) : face([6.9, y], [6.9, -28.5]); f.wall(st, 0, f.w, z0, 24.2) }
    rail(g, 0, 4.4, 24.2, 25.05, -0.3, 0.05); rail(g, g.w - 4.4, g.w, 24.2, 25.05, -0.3, 0.05); g.block(st, 4.4, g.w - 4.4, 24.2, 24.75, -0.7, 0.3, 'lrtk')
    const c = g.w / 2, at = (x: number, d: number, z: number) => g.P(c + x, z, d)
    const oval = (a: number, b: number, n: number): XY[] => range(n).map((i) => [c + a * Math.cos((2 * Math.PI * i) / n), 26 + b * Math.sin((2 * Math.PI * i) / n)])
    const n = hi ? 12 : 8
    g.prism(st, [[c - 0.7, 24.7], [c + 0.7, 24.7], [c + 1.35, 25.5], [c + 1.2, 26.9], [c + 0.75, 27.6], [c - 0.75, 27.6], [c - 1.2, 26.9], [c - 1.35, 25.5]], -0.55, -0.05, true, [c, 26]); g.prism(st, oval(1.02, 1.25, n), -0.1, 0.16, false, [c, 26]); if (hi) { g.prism(st, oval(0.78, 1, n), 0.1, 0.26, false, [c, 26]); for (const s of [-1, 1]) { const q = at(s * 1.15, 0, 0); lathe(st, q[0], q[1], [[0, 24.9], [0.3, 25.1], [0.3, 25.45], [0, 25.65]], 6) } }
    const k = at(0, -0.3, 0) // crown and crossed sceptre and sword
    lathe(st, k[0], k[1], hi ? [[0, 27.5], [0.62, 27.5], [0.78, 27.9], [0.5, 28.25], [0.16, 28.45], [0.16, 28.6], [0, 28.8]] : [[0, 27.2], [0.75, 28], [0, 28.7]], hi ? 10 : 6)
    if (hi) for (const s of [-1, 1]) limb(st, at(-s * 0.55, -0.3, 27.4), at(s * 1.15, -0.05, 28.15), 0.07, 0.05, 4)
    for (const s of [-1, 1]) {
      const T = (x: number, b: number, z: number) => at(s * (2.3 - x * 1), b, 24.7 + z)
      if (hi) { // seated winged genius: body leaning back from the shield, legs along the ledge, one arm on the shield, the other out with a branch
        const J = (x: number, z: number, d = 0) => at(s * x, d, z)
        const sec = (x: number, z: number, a: number, b: number, tilt: number, d = 0) => range(8).map((i) => { const t = (i / 8) * 2 * Math.PI, u = a * Math.cos(t); return J(x + u * Math.cos(tilt), z + u * Math.sin(tilt), d + b * Math.sin(t)) })
        skin(st, [sec(2.05, 24.74, 0.3, 0.25, 0.5), sec(2.05, 25.05, 0.5, 0.4, 0.5), sec(2.0, 25.6, 0.36, 0.3, 0.25), sec(1.98, 26.1, 0.3, 0.24, 0), sec(2.0, 26.55, 0.4, 0.26, 0), sec(2.02, 26.85, 0.36, 0.2, 0), sec(2.02, 26.98, 0.1, 0.1, 0)])
        skin(st, [[0.09, 26.95], [0.19, 27.1], [0.2, 27.25], [0.05, 27.42]].map(([r, z]) => range(8).map((i) => J(2.0 + r * Math.cos((i * Math.PI) / 4), z, 0.03 + r * Math.sin((i * Math.PI) / 4)))), true)
        limb(st, J(2.15, 25.15, 0.15), J(2.85, 25.3, 0.3), 0.34, 0.26, 5); { const q = J(2.84, 0, 0.3); lathe(st, q[0], q[1], [[0, 25.05], [0.27, 25.2], [0.27, 25.48], [0, 25.64]], 6) } limb(st, J(2.8, 25.35, 0.3), J(3.35, 24.75, 0.25), 0.25, 0.12, 5); limb(st, J(2.0, 24.95, 0.2), J(2.75, 24.8, 0.35), 0.3, 0.2, 5); limb(st, J(3.2, 24.82, 0.25), J(3.6, 24.72, 0.3), 0.13, 0.08, 5)
        limb(st, J(1.72, 26.75), J(1.35, 26.45, 0.2), 0.13, 0.1); limb(st, J(1.35, 26.45, 0.2), J(0.85, 26.75, 0.25), 0.1, 0.07)
        limb(st, J(2.32, 26.78), J(2.8, 26.5, 0.12), 0.13, 0.1); limb(st, J(2.8, 26.5, 0.12), J(3.2, 27.05, 0.15), 0.1, 0.07); limb(st, J(3.15, 26.95, 0.15), J(3.5, 27.75, 0.15), 0.05, 0.13, 5)
        const wing = (q: XY[], d: number) => g.prism(st, q.map(([x, z]): XY => [c + s * x, z]), d - 0.06, d + 0.06, true)
        wing([[2.1, 26.1], [2.9, 26.55], [3.35, 27.5], [3.0, 27.65], [2.4, 27.2], [2.1, 26.8]], -0.3); wing([[1.9, 26.2], [1.5, 26.9], [1.15, 27.75], [1.5, 27.7], [1.95, 27.1]], -0.35)
      } else { person(st, T, 2.7, { sit: true, n: 4 }); g.prism(st, [[c + s * 2.1, 26.1], [c + s * 3.3, 27.5], [c + s * 2.3, 27.1]], -0.35, -0.2, true) }
    }
    { const z = hi ? 23.75 : 24.15; poly(rf, [[-12.6, -28.3, z], [12.6, -28.3, z], [12.6, -17.3, z], [-12.6, -17.3, z]], UP) }
    const b = face([12.6, -17.3], [-12.6, -17.3]); b.wall(st, 0, b.w, 21, 24.2); b.block(st, 0, b.w, 24.2, 24.3, -0.35, 0.12)
    poly(st, [b.P(0, 23.7, -0.3), b.P(b.w, 23.7, -0.3), b.P(b.w, 24.3, -0.3), b.P(0, 24.3, -0.3)], [0, -1, 0])
  }
  // steps across the three doors, the two cast-iron candelabra on their blocks
  {
    const n = hi ? 8 : 3, g0 = 0.45, rise = (LANDING - g0) / n, go = 2.5 / n
    for (const i of range(n)) { const z = LANDING - i * rise, y = -29.55 - i * go, e = 7.6; const r: XY[] = [[-e, y], [e, y], [e, -28.7], [-e, -28.7]], k = K.faces(r); k[0].wall(st, 0, 2 * e, i === n - 1 ? 0 : z - rise, z); for (const f of [k[1], k[3]]) f.wall(st, 0, f.w, 0, z); const yb = i ? y + go : -28.0; poly(st, [[-e, y, z], [e, y, z], [e, yb, z], [-e, yb, z]], UP) }
    for (const s of [-1, 1]) {
      const x = s * 2.3, y = -30.1, t = Math.PI / 4
      lathe(st, x, y, [[0.72, 0.3], [0.72, 1.9], [0.6, 1.98]], 4, t, true); poly(st, ring(x, y, 0.6, 4, t).map(([a, b]): V3 => [a, b, 1.98]), UP)
      if (hi) { lathe(dk, x, y, [[0.55, 1.95], [0.55, 2.12], [0.34, 2.45], [0.3, 2.9], [0.36, 3], [0.22, 3.15], [0.19, 4.05], [0.3, 4.2], [0.22, 4.3], [0.36, 4.5]], 8); lathe(dk, x, y, [[0.37, 4.5], [0.37, 4.62], [0.2, 4.62]], 8, 0, true); lathe(lp, x, y, [[0.25, 4.6], [0.29, 5.4]], 6, 0, true); for (const i of range(6)) { const a = (i * Math.PI) / 3; limb(dk, [x + 0.27 * Math.cos(a), y + 0.27 * Math.sin(a), 4.6], [x + 0.32 * Math.cos(a), y + 0.32 * Math.sin(a), 5.42], 0.035, 0.035, 3) } lathe(dk, x, y, [[0.3, 5.38], [0.44, 5.42], [0.34, 5.65], [0.16, 5.95], [0.07, 6.1], [0.05, 6.4], [0, 6.5]], 8) }
      else { lathe(dk, x, y, [[0.5, 1.95], [0.2, 2.6], [0.2, 4.2], [0.36, 4.55]], 5); lathe(lp, x, y, [[0.3, 4.5], [0.34, 5.4]], 5); lathe(dk, x, y, [[0, 5.34], [0.45, 5.35], [0, 6.4]], 5) }
    }
  }
  // glass roof of the stair hall: a low gable
  {
    const B = (x: number) => 25.25 - Math.abs(x) * 0.235, x = 8, y0 = -13.8, y1 = 1.6, f = K.faces([[-x, y0], [x, y0], [x, y1], [-x, y1]])
    f.forEach((g) => g.wall(rf, 0, g.w, 21.4, B(x)))
    for (const [y, n] of [[y0, -1], [y1, 1]]) poly(rf, [[-x, y, B(x)], [x, y, B(x)], [0, y, B(0)]], [0, n, 0])
    for (const s of [-1, 1]) {
      poly(gl, [[0, y0, B(0)], [0, y1, B(0)], [s * x, y1, B(x)], [s * x, y0, B(x)]], UP)
      const bar = (a: V3, b: V3, w: number) => { const t = unit([b[1] - a[1], a[0] - b[0], 0]), q = (v: V3, e: number, h: number): V3 => [v[0] + t[0] * e, v[1] + t[1] * e, v[2] + h]; poly(rf, [q(a, -w, 0.07), q(a, w, 0.07), q(b, w, 0.07), q(b, -w, 0.07)], UP); poly(rf, [q(b, -w, 0), q(b, w, 0), q(b, w, 0.07), q(b, -w, 0.07)], [b[0] - a[0], b[1] - a[1], 0]); for (const e of [-w, w]) poly(rf, [q(a, e, 0), q(b, e, 0), q(b, e, 0.07), q(a, e, 0.07)], [t[0] * e, t[1] * e, 0]) }
      for (const i of range(hi ? 9 : 3)) { const e = hi ? 0.06 : 0.13, y = y0 + e + ((y1 - y0 - 2 * e) * i) / (hi ? 8 : 2); bar([0, y, B(0)], [s * x, y, B(x)], hi ? 0.05 : 0.12) }
      if (hi) for (const i of range(5)) { const a = (x * (i + 1)) / 5 - (i === 4 ? 0.06 : 0); bar([s * a, y0, B(a)], [s * a, y1, B(a)], 0.05) }
    }
    limb(rf, [0, y0, B(0) + 0.03], [0, y1, B(0) + 0.03], 0.13, 0.13, 4)
  }

  // ---------------------------------------------------------------- the reading room and the book ring round it
  const pol = (r: number, a: number): XY => [RC[0] + r * Math.cos(a), RC[1] + r * Math.sin(a)]
  {
    const n = 17, A = range(n + 1).map((i) => (Math.PI * i) / n), O = A.map((a) => pol(RR, a))
    for (const i of range(n)) {
      const f = face(O[i], O[i + 1])
      backRow(f, [f.w / 2], 14.3, hi ? [[8.9, 11.2], [11.9, 13.6]] : [[8.9, 13.6]], hi ? 1.5 : 1.7)
      only(hi, () => f.block(bk, -0.3, 0.3, Z.pn - 0.05, 14.1, 0, 0.1, 'lrtb'))
    }
    if (hi) mould(st, O, [[0, 8], [0.18, 8.1], [0.18, 8.35], [0, 8.45]]); mould(st, O, hi ? [[0, 14], [0.12, 14.1], [0.12, 14.4], [0.45, 14.6], [0.45, 14.85], [-0.2, 14.95]] : [[0, 14], [0.45, 14.6], [0.5, 15.02], [0, 15.08]])
    if (hi) mould(rf, O, [[0.3, 14.85], [0.5, 14.9], [0.5, 15.03], [0, 15.08]])
    const I = A.map((a) => pol(DR - 0.3, a)); for (const i of range(n)) poly(rf, [[...O[i], 15.08], [...O[i + 1], 15.08], [...I[i + 1], 15.45], [...I[i], 15.45]], UP)
  }
  {
    const half = (13.2 / 2) * (Math.PI / 180), A = hi ? range(9).flatMap((i) => { const c = ((20 * i + 10) * Math.PI) / 180; return [c - half, c + half] }) : range(10).map((i) => (i * Math.PI) / 9), D: XY[] = [[DR, 6.88], ...A.map((a) => pol(DR, a)), [-DR, 6.88]]
    const top = 24.1
    for (let i = 0; i + 1 < D.length; i++) {
      const f = face(D[i], D[i + 1]), side = i === 0 || i === D.length - 2, win = !side && (!hi || i % 2 === 1), c = f.w / 2, o: Win = { c, w: 2.35, b: 15.6, t: 20.3, arch: true, v: 2, h: 1, dep: 0.45 }
      f.wall(bk, 0, f.w, 15, top, win ? [o] : [])
      if (win) { dress(f, o, 0) } else if (!side && hi && i % 2 === 0) { f.prism(st, range(10).map((k): XY => [c + 0.5 * Math.cos((k * Math.PI) / 5), 20.9 + 0.62 * Math.sin((k * Math.PI) / 5)]), 0, 0.12, false, [c, 20.9]) }
      if (hi && !side) { const m = Math.max(1, Math.round(f.w / 1.3)); for (const k of range(m)) { const s = (f.w * (k + 0.5)) / m; f.block(st, s - 0.15, s + 0.15, 23.35, 23.95, 0, 0.5, 'lrb') } }
      if (!side && !win && hi) f.block(st, 0, f.w, 18.85, 19.13, 0, 0.16, 'tb')
    }
    mould(st, D, !hi ? [[0, 23.2], [0.68, 24.2], [0.68, 24.62], [-0.3, 24.72]] : [[0, 22.3], [0.15, 22.45], [0.06, 22.65], [0.06, 23.9], [0.62, 24], [0.72, 24.62], [-0.3, 24.72]])
    const b = face([-DR, 6.96], [DR, 6.96]); b.wall(bk, 0, b.w, 21, 24.7)
    // roof up to the lantern, the lantern's glass and its own roof
    const L = 6.3, top0 = (q: XY): XY => { const a = Math.atan2(q[1] - RC[1], q[0] - RC[0]); return q[1] < 20.4 ? [Math.sign(q[0]) * L, 12.7] : pol(L, a) }, U = D.map(top0)
    for (let i = 0; i + 1 < D.length; i++) poly(rf, [[...D[i], 24.7], [...D[i + 1], 24.7], [...U[i + 1], 25.8], [...U[i], 25.8]], UP)
    poly(rf, [[-DR, 6.96, 24.7], [DR, 6.96, 24.7], [L, 12.7, 25.8], [-L, 12.7, 25.8]], UP)
    const N = hi ? 12 : 6, W: XY[] = [[L, 12.7], ...range(N + 1).map((i) => pol(L, (Math.PI * i) / N)), [-L, 12.7]], F = K.faces(W)
    F.forEach((f) => { f.wall(gl, 0, f.w, 26.05, 29.3); f.block(rf, 0, f.w, 25.6, 26.05, -0.1, 0.12); if (hi) { const m = Math.max(1, Math.round(f.w / 1.9)); for (const k of range(m)) f.block(rf, (f.w * k) / m - 0.05, (f.w * k) / m + 0.05, 26, 29.3, 0, 0.09, 'lr'); f.block(rf, 0, f.w, 26.95, 27.03, 0, 0.08, 'tb') } })
    mould(rf, W, [[-0.1, 29.15], [0.45, 29.3], [0.45, 29.55], [0, 29.7]], true)
    const ap: V3 = [0, 20.2, 31.3]; W.forEach((a, i) => { const q = W[(i + 1) % W.length]; poly(rf, [[...a, 29.7], [...q, 29.7], ap], UP) })
  }
  return { st, bk, rf, wi, gl, dk, lp }
}

// ---------------------------------------------------------------- colours, from photos
const parts = (g: ReturnType<typeof build>) => [
  { part: g.st, material: finish('leipzig-library-sandstone', 0xcfc4ab) },
  { part: g.bk, material: finish('leipzig-library-yellow-brick', 0xcdb084) },
  { part: g.rf, material: finish('leipzig-library-zinc', 0xa3abb0) },
  { part: g.wi, material: { ...PALETTE.window, color: 0x515d66 } },
  { part: g.gl, material: { ...PALETTE.glass, color: 0x93b3c4 } },
  { part: g.dk, material: finish('leipzig-library-bronze', 0x5b4535) },
  { part: g.lp, material: FLOODLIGHT },
]
if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-bibliotheca-albertina.glb', 6490, 252e3], [true, 'leipzig-bibliotheca-albertina.detail.glb', 39900, 1.52e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const ps = parts(build(hi)), n = () => ps.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Bibliotheca Albertina', ps, { license: 'CC0-1.0' }), t = n(), gone = draft ? 0 : cullHidden(ps, hi ? 0.2 : 0.15), t0 = n(), b0 = size().length
    if (!draft) closeUp(ps, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB of', (b0 / 1000).toFixed(0), ps.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
