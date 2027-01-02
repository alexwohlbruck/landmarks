/**
 * Bayerischer Bahnhof, Leipzig: the terminus of the Saxon-Bavarian railway,
 * opened in 1842-1844 to Eduard Pötzsch's design, as it stands today: the red
 * portico with its four round-arched gateways, clock and the two flanking
 * towers, the cream link building, the western side wing, the headhouse, the
 * former platform hall and the rear building that houses the Gosebrauerei.
 *
 * Frame: +y up, metres; the portico's front faces the model's south (+z), and
 * the model is placed with a bearing of 162.3 degrees. Author coordinates are
 * x along the portico, y depth (front at -63); SHIFT moves them to the anchor.
 *
 * Measured: plan, eaves, ridges and the towers' heights from the state survey's
 * surface model, terrain model, LoD2 and 20 cm orthophoto (GeoSN), checked
 * against the OSM outlines; arches, windows, mouldings, lettering, arms and
 * colours from the photographs below, scaled to those measured widths.
 * Published: 20 m high, 30 m wide and 6 m deep for the portico (Wikipedia).
 * The survey gives about 17.6 m from the ground to the towers' crown and
 * 28.2 m wall to wall, 29.6 m over the cornice; 20 m fits only if part of the
 * flagpoles is counted. The survey is followed.
 *
 * LIFT: the drawn terrain stands about 0.44 m over the lowest ground under the
 * plan, so everything above the foot is raised by that and the walls run down
 * to y 0. On the unfilled ground the link's outer steps would be covered by up
 * to 0.7 m; with the building's own filled ground they are free.
 *
 * Estimated or simplified: the rear of the headhouse, which no photo shows
 * clearly, and roof windows read from the orthophoto only. The joints of the
 * ashlar are drawn on the ground floors, not on the upper walls. The shields'
 * gold stripes are cream and the Bavarian lozenges lack their blue and white:
 * a seventh and eighth colour are not worth their weight. No flags on the poles.
 *
 * Not modelled: the underground station's entrances (way/252421865), two ruins
 * nearby (ways 513422768, 135475790), and two planned buildings east
 * of the portico that OSM maps as proposed (ways 802168732, 802168738).
 *
 * The night photographs show the portico's front and the link lit warm from
 * below; `lit` gives those walls a glow that only shows in the dark.
 *
 * Sources (title | author | licence | url), all looked up on their file pages:
 * - Portail Ancienne Gare Bavière - Leipzig (DED5) - 2025-11-24 - 1.jpg | Chabe01 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Portail_Ancienne_Gare_Bavi%C3%A8re_-_Leipzig_(DED5)_-_2025-11-24_-_1.jpg
 * - Portail Ancienne Gare Bavière - Leipzig (DED5) - 2025-11-24 - 5.jpg | Chabe01 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Portail_Ancienne_Gare_Bavi%C3%A8re_-_Leipzig_(DED5)_-_2025-11-24_-_5.jpg
 * - Portail Ancienne Gare Bavière - Leipzig (DED5) - 2025-11-28 - 1.jpg | Chabe01 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Portail_Ancienne_Gare_Bavi%C3%A8re_-_Leipzig_(DED5)_-_2025-11-28_-_1.jpg
 * - Portail Ancienne Gare Bavière - Leipzig (DED5) - 2025-11-28 - 2.jpg | Chabe01 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Portail_Ancienne_Gare_Bavi%C3%A8re_-_Leipzig_(DED5)_-_2025-11-28_-_2.jpg
 * - Portail Ancienne Gare Bavière - Leipzig (DED5) - 2025-11-28 - 3.jpg | Chabe01 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Portail_Ancienne_Gare_Bavi%C3%A8re_-_Leipzig_(DED5)_-_2025-11-28_-_3.jpg
 * - L00 724 Bahnhof Leipzig Bayer Bf, Portikus.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_724_Bahnhof_Leipzig_Bayer_Bf,_Portikus.jpg
 * - L00 728 Bf Leipzig Bayer Bf, Portikus.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_728_Bf_Leipzig_Bayer_Bf,_Portikus.jpg
 * - L00 734 Portikus Le Bayer Bf, Landeswappen.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_734_Portikus_Le_Bayer_Bf,_Landeswappen.jpg
 * - L00 775 Bf Le Bayer Bf, Portikus.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_775_Bf_Le_Bayer_Bf,_Portikus.jpg
 * - L00 776 Bf Le Bayer Bf, Portikus.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:L00_776_Bf_Le_Bayer_Bf,_Portikus.jpg
 * - I12 475 Bf Le Bayer Bf, ex Bahnsteighalle.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:I12_475_Bf_Le_Bayer_Bf,_ex_Bahnsteighalle.jpg
 * - I12 476 Bf Le Bayer Bf, ex Bahnsteighalle.jpg | Falk2 | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:I12_476_Bf_Le_Bayer_Bf,_ex_Bahnsteighalle.jpg
 * - Leipzig Bayerischer Bahnhof 107.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Bayerischer_Bahnhof_107.jpg
 * - Leipzig Bayerischer Bahnhof 111.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Bayerischer_Bahnhof_111.jpg
 * - Leipzig Bayerischer Bahnhof 112.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Bayerischer_Bahnhof_112.jpg
 * - Leipzig Bayerischer Bahnhof 113.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Bayerischer_Bahnhof_113.jpg
 * - Leipzig Bayerischer Bahnhof 115.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Bayerischer_Bahnhof_115.jpg
 * - Leipzig Bayerischer Bahnhof Gasthaus Gosebrauerei 108.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Bayerischer_Bahnhof_Gasthaus_Gosebrauerei_108.jpg
 * - Leipzig Bayerischer Bahnhof Gasthaus Gosebrauerei 109.jpg | GFreihalter | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Leipzig_Bayerischer_Bahnhof_Gasthaus_Gosebrauerei_109.jpg
 * - Bayrischer Platz 1, Leipzig.jpg | Freddo213 | CC BY 4.0 | https://commons.wikimedia.org/wiki/File:Bayrischer_Platz_1,_Leipzig.jpg
 * - Leipzig - Bayrischer Platz - Bayerischer Bahnhof 17 ies.jpg | Frank Vincentz | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Leipzig_-_Bayrischer_Platz_-_Bayerischer_Bahnhof_17_ies.jpg
 * - DOM1, DGM1, LoD2 and DOP20 | GeoSN | DL-DE-BY-2.0 | https://www.geodaten.sachsen.de/
 * - OpenStreetMap way 41311573 | OpenStreetMap contributors | ODbL-1.0 | https://www.openstreetmap.org/way/41311573
 * - OpenStreetMap way 41311576 | OpenStreetMap contributors | ODbL-1.0 | https://www.openstreetmap.org/way/41311576
 * - Leipzig Bayerischer Bahnhof | Wikipedia contributors | CC BY-SA 4.0 | https://de.wikipedia.org/wiki/Leipzig_Bayerischer_Bahnhof
 * - Eduard Pötzsch | Wikipedia contributors | CC BY-SA 4.0 | https://de.wikipedia.org/wiki/Eduard_P%C3%B6tzsch
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { type Contour, type Facet, type XY, arch, bar, block, cullHidden, fill, gableRoof, moulding, pane, plate, quad, rect, reveal, ribbon, roofSlab, roundel, strip, tri, walls } from './leipzig-thomaskirche'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
/** The plan is written in metres from 12.381478 51.329026 (x right, y into the plan seen from the street, so the street front has the lowest y) and moved to the anchor at the end. */
const SHIFT: XY = [-4, 14]
/** The drawn terrain stands about this much higher over the model's lowest point than the surveyed ground; everything above the foot is raised by it. */
const LIFT = 0.44

// ---------------------------------------------------------------- letters
/** Letters as strokes of changing width, cap height 1: the fat Clarendon of the portico (`slab`), or the plain bold capitals of the restaurant's signs. */
type Stroke = [number, number, number][]
function glyphs(text: string, slab: boolean, gap = 0.13): { paths: Stroke[]; w: number } {
  const out: Stroke[] = [], T = slab ? 0.27 : 0.19, H = slab ? 0.1 : 0.17, h = H / 2, t = T / 2
  let x = 0
  const l = (...p: [number, number, number][]) => out.push(p.map(([a, b, c]) => [x + a, b, c]))
  const thin = (a: number, b: number, c: number, d: number, w = H) => l([a, b, w], [c, d, w])
  const foot = (u: number, v: number, r = 0.1) => { if (slab) thin(u - t - r, v ? 1 - h : h, u + t + r, v ? 1 - h : h) }
  const stem = (u: number) => { l([u, 0, T], [u, 1, T]); foot(u, 0); foot(u, 1) }
  const m = slab ? t + 0.1 : t // where the first stem stands
  const bowl = (z0: number, z1: number, x1: number, x0: number) => { if (!slab) return l([x0, z1 - h, H], [x1 - t - 0.05, z1 - h, H], [x1 - t, (z0 + z1) / 2, T], [x1 - t - 0.05, z0 + h, H], [x0, z0 + h, H]); const a = z0 + h, b = z1 - h, c = (a + b) / 2, k = x1 - t; l([x0, b, H], [k - 0.12, b, H], [k, b - (b - a) * 0.22, T * 0.8], [k, c, T], [k, a + (b - a) * 0.22, T * 0.8], [k - 0.12, a, H], [x0, a, H]) }
  for (const ch of text) {
    let w = 0
    if (ch === ' ') { x += 0.42; continue }
    if (ch === '.') { w = 0.24; l([0.12, 0, 0.24], [0.12, 0.24, 0.24]) }
    else if (ch === '-') { w = 0.36; thin(0, 0.42, 0.36, 0.42, 0.16) }
    else if (ch === 'I') { w = 2 * m; stem(m) }
    else if (ch === 'H') { w = slab ? 4 * m + 0.02 : 0.74; stem(m); stem(w - m); thin(m, 0.5, w - m, 0.5) }
    else if (ch === 'N') { w = 0.95; if (slab) { thin(0.14, 0, 0.14, 1); thin(0, h, 0.3, h); thin(0, 1 - h, 0.3, 1 - h); l([0.24, 1 - t * 0.4, T], [0.72, t * 0.5, T]); thin(0.82, 0, 0.82, 1); thin(0.66, 1 - h, 0.98, 1 - h) } else { w = 0.78; thin(t, 0, t, 1, T); l([t, 0.94, T * 0.9], [w - t, 0.06, T * 0.9]); thin(w - t, 0, w - t, 1, T) } }
    else if (ch === 'U') { w = 0.9; l([m, 1, T], [m, 0.3, T], [m + 0.06, 0.12, T * 0.7], [0.45, h, H], [0.68, 0.14, H], [0.74, 0.32, H], [0.74, 1, slab ? H : T]); foot(m, 1); if (slab) thin(0.6, 1 - h, 0.9, 1 - h) }
    else if (ch === 'E' || ch === 'F') { w = slab ? 0.78 : 0.56; stem(m); thin(m, 1 - h, w, 1 - h); thin(m, 0.5, w - 0.12, 0.5); if (slab) { thin(w - h, 1, w - h, 0.72); thin(w - 0.14, 0.38, w - 0.14, 0.62, 0.08) } if (ch === 'E') { thin(m, h, w, h); if (slab) thin(w - h, 0, w - h, 0.3) } }
    else if (ch === 'L') { w = slab ? 0.76 : 0.52; stem(m); thin(m, h, w, h); if (slab) thin(w - h, 0, w - h, 0.34) }
    else if (ch === 'T') { w = slab ? 0.86 : 0.68; l([w / 2, 0, T], [w / 2, 1, T]); foot(w / 2, 0); thin(0, 1 - h, w, 1 - h); if (slab) { thin(h, 1, h, 0.66); thin(w - h, 1, w - h, 0.66) } }
    else if (ch === 'A') { w = slab ? 1.0 : 0.82; const c = w * 0.48; l([w - t - 0.06, 0, T], [c, 1, T * 0.9]); l([slab ? 0.16 : t, 0, slab ? H : T], [c, 1, slab ? H : T * 0.9]); thin(0.26, 0.3, w * 0.7, 0.3); if (slab) { thin(0, h, 0.34, h); thin(w - 0.42, h, w, h) } }
    else if (ch === 'Y') { w = slab ? 0.96 : 0.8; const c = w / 2; l([t, 1, T], [c, 0.46, T], [c, 0, T]); thin(w - 0.16, 1, c, 0.46, slab ? H : T); if (slab) { thin(0, 1 - h, 0.4, 1 - h); thin(w - 0.32, 1 - h, w, 1 - h); foot(c, 0) } }
    else if (ch === 'Z') { w = 0.64; thin(0.02, 1 - h, w, 1 - h); l([w - t, 0.92, T * 0.9], [t, 0.08, T * 0.9]); thin(0, h, w, h) }
    else if (ch === 'K') { w = slab ? 1.0 : 0.76; stem(m); thin(m, 0.36, w - 0.18, 1, slab ? H : T * 0.9); l([m + 0.22, 0.58, T], [w - t - 0.02, 0, T]); if (slab) { thin(w - 0.34, 1 - h, w, 1 - h); thin(w - 0.36, h, w + 0.04, h) } }
    else if (ch === 'B') { w = slab ? 0.88 : 0.66; stem(m); bowl(0.48, 1, w - 0.05, m); bowl(0, 0.52 + H * 0.5, w, m) }
    else if (ch === 'P' || ch === 'R') { w = slab ? 0.94 : 0.68; stem(m); bowl(0.44, 1, w - 0.07, m); if (ch === 'R') l([m + 0.2, 0.48, T * 0.8], [w - t - 0.08, 0.3, T], [w - t, 0, T]) }
    else if (ch === 'C' || ch === 'G') { w = slab ? 0.84 : 0.76; l([w - 0.06, 0.74, H], [w * 0.74, 0.94, H], [w * 0.5, 1 - h, H], [w * 0.28, 0.9, T * 0.7], [t, 0.66, T], [t, 0.34, T], [w * 0.28, 0.1, T * 0.7], [w * 0.5, h, H], [w * 0.78, 0.08, H], [w - 0.04, 0.27, H]); if (slab) thin(w - h, 0.66, w - h, 1, 0.12); if (ch === 'G') thin(w - 0.09, 0.04, w - 0.09, 0.46, T) }
    else if (ch === 'O') { w = 0.86; l([w / 2, 1 - h, H], [w * 0.24, 0.9, T * 0.7], [t, 0.66, T], [t, 0.34, T], [w * 0.24, 0.1, T * 0.7], [w / 2, h, H], [w * 0.76, 0.1, T * 0.7], [w - t, 0.34, T], [w - t, 0.66, T], [w * 0.76, 0.9, T * 0.7], [w / 2, 1 - h, H]) }
    else if (ch === 'S') { w = slab ? 0.74 : 0.64; l([w - 0.1, 0.72, H], [w * 0.74, 0.92, H], [w * 0.48, 1 - h, H], [w * 0.22, 0.88, T * 0.7], [w * 0.2, 0.7, T * 0.9], [w * 0.5, 0.5, T * 1.05], [w * 0.8, 0.3, T * 0.9], [w * 0.77, 0.12, T * 0.7], [w * 0.5, h, H], [w * 0.24, 0.08, H], [0.08, 0.28, H]); if (slab) { thin(w - 0.07, 0.68, w - 0.07, 1); thin(0.05, 0, 0.05, 0.34) } }
    else if (ch === 'Æ') { w = 1.34; l([0.62, 1, T], [0.62, 0, T]); thin(0.16, 0, 0.56, 1); thin(0, h, 0.34, h); thin(0.28, 0.3, 0.62, 0.3); thin(0.4, 1 - h, w, 1 - h); thin(0.44, h, w, h); thin(w - h, 1, w - h, 0.72); thin(w - h, 0, w - h, 0.3); thin(0.62, 0.5, 1.1, 0.5); thin(1.1, 0.38, 1.1, 0.62, 0.08) }
    else throw new Error('no letter ' + ch)
    x += w + gap
  }
  return { paths: out, w: x - gap }
}
/** Sets letters on a facet, `cap` high, centred on `c` (or stretched to `width`), standing `d` out. */
function sign(p: Part, f: Facet, text: string, c: number, z: number, cap: number, d: number, o: { slab?: boolean; width?: number; flat?: boolean; d0?: number } = {}) {
  const g = glyphs(text, !!o.slab), kx = o.width ? o.width / g.w : cap, d0 = o.d0 ?? 0
  for (const q of g.paths) {
    const s = (o.flat || !o.slab) && q.length > 6 ? q.filter((_, i) => i % 2 === 0 || i === q.length - 1) : q
    const L: XY[] = [], R: XY[] = []
    s.forEach(([u, v, w], i) => {
      const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: XY = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
      const at = (k: number): XY => [c + (u + n[0] * k - g.w / 2) * kx, z + Math.min(1.02, Math.max(-0.02, v + n[1] * k)) * cap]
      L.push(at(w / 2)); R.push(at(-w / 2))
    })
    for (let i = 0; i < s.length - 1; i++) {
      fill(p, f, [R[i], R[i + 1], L[i + 1], L[i]], d)
      if (o.flat) continue
      quad(p, f.at(...R[i], d0), f.at(...R[i + 1], d0), f.at(...R[i + 1], d), f.at(...R[i], d)); quad(p, f.at(...L[i + 1], d0), f.at(...L[i], d0), f.at(...L[i], d), f.at(...L[i + 1], d))
    }
    if (!o.flat && !(o.slab && s.length === 2 && s[0][2] > 0.2)) for (const [i, a, b] of [[0, L, R], [s.length - 1, R, L]] as [number, XY[], XY[]][]) quad(p, f.at(...a[i], d0), f.at(...b[i], d0), f.at(...b[i], d), f.at(...a[i], d))
  }
}

// ---------------------------------------------------------------- pieces
/** A prism: a closed outline on a facet pushed from depth d0 to d1. */
function slab(p: Part, f: Facet, c: Contour, d0: number, d1: number, back = false) {
  plate(p, f, c, [], d1); reveal(p, f, c, d0, c, d1)
  if (back) { const A = new Part(); plate(A, f, c, [], d0); for (let i = 0; i < A.pos.length; i += 9) { const v = [0, 3, 6].map((q): V3 => [A.pos[i + q], -A.pos[i + q + 2], A.pos[i + q + 1]]); tri(p, v[0], v[2], v[1]) } }
}
/** A console of width `w` about `c`: its side outline as [d, z] from the foot out and up. */
function console_(p: Part, f: Facet, c: number, w: number, prof: XY[]) {
  const a = c - w / 2, b = c + w / 2
  for (let i = 0; i < prof.length - 1; i++) { const [d0, z0] = prof[i], [d1, z1] = prof[i + 1]; quad(p, f.at(a, z0, d0), f.at(b, z0, d0), f.at(b, z1, d1), f.at(a, z1, d1)) }
  for (let i = 1; i < prof.length - 1; i++) { const P = (s: number, k: number) => f.at(s, prof[k][1], prof[k][0]); tri(p, P(b, 0), P(b, i + 1), P(b, i)); tri(p, P(a, 0), P(a, i), P(a, i + 1)) }
}
type Open = { c: number; w: number; b: number; t: number; arch?: boolean; kind?: 'win' | 'door' | 'blind'; splay?: number; dep?: number; cols?: number; rows?: number; hood?: boolean; ring?: number; deep?: boolean; seg?: number }
type Mats = { wall: Part; wood: Part; glass: Part }

export function build(hi: boolean) {
  const W = new Part(), R = new Part(), D = new Part(), G = new Part(), Z = new Part(), K = new Part()
  const M: Mats = { wall: W, wood: D, glass: G }, SEG = hi ? 8 : 5
  const shape = (o: Open, g = 0, sill = g): Contour => (o.arch ? arch(o.c, o.w + 2 * g, o.b - sill, o.t - o.w / 2, o.seg ?? SEG) : rect(o.c - o.w / 2 - g, o.c + o.w / 2 + g, o.b - sill, o.t + g))
  /** Draws an opening into a wall at depth d and returns the hole for `plate`. The low model gets a raised frame on the uncut wall. */
  const opening = (f: Facet, o: Open, d = 0): Contour[] => {
    const sp = o.splay ?? 0.12, dep = o.dep ?? 0.32, kind = o.kind ?? 'win', out = shape(o, sp, kind === 'door' || o.b < 1.2 ? 0 : sp * 0.5)
    if (!hi) {
      if (kind === 'blind') { reveal(W, f, out, d, out, d - dep, o.b > 5); plate(W, f, out, [], d - dep); return [out] }
      const mat = kind === 'door' ? D : G
      if (kind === 'win' && !o.deep) { const q = shape(o, 0.05); pane(G, f, q, d, 0.07); return [] }
      reveal(W, f, out, d, out, d - 0.22); if (kind === 'door' && o.arch) { const zs = o.t - o.w / 2 - 0.1, head = arch(o.c, o.w + 2 * sp, zs, o.t - o.w / 2, SEG), low = rect(o.c - o.w / 2 - sp, o.c + o.w / 2 + sp, out[0][1], zs); fill(G, f, head, d - 0.22); fill(D, f, low, d - 0.22) } else plate(mat, f, out, [], d - 0.22)
      return [out]
    }
    const inn = shape(o)
    reveal(W, f, out, d, inn, d - dep)
    if (kind === 'blind') { plate(W, f, inn, [], d - dep); return [out] }
    const e = d - dep, fr = 0.09, gl = e - 0.07, panes: Contour[] = []
    const x0 = o.c - o.w / 2, zs = o.arch ? o.t - o.w / 2 : o.t, cols = o.cols ?? 2
    if (kind === 'door') {
      if (o.arch) { const r = o.w / 2 - fr; panes.push(arch(o.c, 2 * r, zs + 0.06, zs + 0.061, SEG)) }
      const top = o.arch ? zs - 0.1 : o.t - fr, n = o.w > 1.7 ? 2 : 1, q = (o.w - fr) / n
      for (const i of range(n)) panes.push(rect(x0 + fr + i * q, x0 + i * q + q, o.b + 0.95, top))
    } else if (o.arch) { panes.push(shape({ ...o, w: o.w - 2 * fr, b: o.b + fr, t: o.t - fr })) } else panes.push(rect(x0 + fr, x0 + o.w - fr, o.b + fr, o.t - fr))
    plate(D, f, inn, panes, e)
    for (const c of panes) { reveal(D, f, c, e, c, gl); if (c.length > 6) plate(G, f, c, [], gl); else fill(G, f, c, gl) }
    if (kind === 'door') { // glazing bars
      if (o.arch) { const r = o.w / 2 - fr; for (const a of o.w > 1.7 ? [45, 90, 135] : [90]) { const q = (a * Math.PI) / 180; bar(D, f, [o.c + 0.025 * Math.sin(q), zs + 0.06], [o.c + 0.025 * Math.sin(q) + r * 0.985 * Math.cos(q), zs + 0.06 + r * 0.975 * Math.sin(q)], 0.05, gl, e, 'e') } }
      const top = o.arch ? zs - 0.1 : o.t - fr; for (const i of range(o.w > 1.7 ? 2 : 1)) { const m = x0 + fr / 2 + ((o.w - fr) * (i + 0.5)) / (o.w > 1.7 ? 2 : 1); bar(D, f, [m + 0.045, o.b + 0.95], [m + 0.045, top], 0.09, gl, e, 'e') }
      for (const k of [1, 2]) { const z = o.b + 0.95 + ((top - o.b - 0.95) * k) / 3; bar(D, f, [x0 + fr, z], [o.c + o.w / 2 - fr, z], 0.05, gl, e - 0.02, 'e') }
    } else {
      for (const i of range(cols - 1)) { const s = x0 + fr + ((o.w - 2 * fr) * (i + 1)) / cols; bar(D, f, [s + 0.03, o.b + fr], [s + 0.03, o.arch ? o.t - fr - 0.02 : o.t - fr], 0.06, gl, e, 'e') }
      const rows = o.rows ?? 3; for (const k of range(rows - 1)) { const z = o.b + fr + ((zs - o.b - fr) * (k + 1)) / (o.arch ? rows - 1 : rows) - 0.03; bar(D, f, [x0 + fr, z], [o.c + o.w / 2 - fr, z], 0.06, gl, e - 0.015, 'e') }
    }
    return [out]
  }
  /** A wall with its openings cut in. */
  const wall = (f: Facet, outer: Contour, os: Open[] = [], d = 0, p: Part = W, more: Contour[] = []) => {
    plate(p, f, outer, [...os.flatMap((o) => opening(f, o, d)), ...more], d)
    for (const o of os) {
      const sp = o.splay ?? 0.12
      if (o.hood && (hi || f.n(0)[1] < -0.5)) { // straight hood on a frieze, and the sill
        console_(W, f, o.c, o.w + 2 * sp + 0.34, hi ? [[d, o.t + sp + 0.22], [d + 0.16, o.t + sp + 0.34], [d + 0.16, o.t + sp + 0.46], [d, o.t + sp + 0.5]] : [[d, o.t + 0.3], [d + 0.2, o.t + 0.45], [d, o.t + 0.65]])
        if (hi) console_(W, f, o.c, o.w + 2 * sp + 0.24, [[d, o.b - 0.26], [d + 0.12, o.b - 0.2], [d + 0.12, o.b - 0.09], [d, o.b - 0.07]])
      }
      if (o.ring) { const r0 = o.w / 2 + sp + 0.02, r1 = r0 + o.ring, zs = o.t - o.w / 2, n = hi ? 7 : 0; for (const i of range(n)) { const a = (Math.PI * (i + 0.06)) / n, b = (Math.PI * (i + 0.94)) / n, P = (q: number, r: number): XY => [o.c + r * Math.cos(q), zs + r * Math.sin(q)]; slab(W, f, [P(a, r0), P(a, r1), P(b, r1), P(b, r0)], d, d + 0.07) } }
    }
  }
  /** Bossed blocks in courses, left out where an opening or its ring stands. */
  const rust = (f: Facet, s0: number, s1: number, z0: number, z1: number, h: number, len: number, avoid: Open[] = [], o = 0.07) => {
    if (!hi) return
    const n = Math.round((z1 - z0) / h), dz = (z1 - z0) / n, g = 0.035
    for (const i of range(n)) {
      const a = z0 + i * dz + g, b = z0 + (i + 1) * dz - g
      let free: XY[] = [[s0, s1]]
      for (const v of avoid) {
        const sp = (v.splay ?? 0.12) + (v.ring ?? 0) + 0.05, zs = v.arch ? v.t - v.w / 2 : v.t, r = v.w / 2 + sp, lowest = (v.kind === 'door' ? 0 : v.b - 0.12)
        if (b < lowest || a > v.t + sp) continue
        const q = v.arch && a > zs ? Math.sqrt(Math.max(0, r * r - (a - zs) ** 2)) : a > v.t + sp ? 0 : a >= zs - dz || !v.ring ? r : v.w / 2 + (v.splay ?? 0.12) + 0.05
        if (q) free = free.flatMap(([x, y]): XY[] => { const l = v.c - q, m = v.c + q; return m <= x || l >= y ? [[x, y]] : [[x, l] as XY, [m, y] as XY].filter(([u, w]) => w - u > 0.18) })
      }
      for (const [x, y] of free) { // joints run with the whole wall, shifted by half a block every other course
        const cuts = [x]; for (let s = s0 + (i % 2 ? len / 2 : len); s < y - 0.25; s += len) if (s > x + 0.25) cuts.push(s); cuts.push(y)
        for (const k of range(cuts.length - 1)) cushion(W, f, cuts[k] + g, cuts[k + 1] - g, a, b, o)
      }
    }
  }

  // ============================================================== portico
  const PC = -18.5, HW = 10.52, YF = -62.65, YB = -57.4, PITCH = 4.93, RO = 1.75, RI = hi ? 1.95 : 1.75, ZS = 5.85, AX = [-1.5, -0.5, 0.5, 1.5].map((k) => k * PITCH)
  const PF = walls([[PC - HW, YF], [PC + HW, YF]])[0], PB = walls([[PC + HW, YB], [PC - HW, YB]])[0], c0 = HW
  const ar = (c: number, r: number): Contour => arch(c, 2 * r, 0, ZS, hi ? 14 : 8)
  const DF = 1.0, DB = YB - YF - 0.75 // where the front wall ends and the rear wall begins, in from the front
  { // the front with its four stepped arches
    const holes: Contour[] = []
    for (const a of AX) {
      const o = ar(c0 + a, 2.28), m = ar(c0 + a, 2.0), i = ar(c0 + a, RO)
      if (!hi) { reveal(W, PF, o, 0, o, -0.4, false); plate(W, PF, o, [i.map(([s, z]): XY => [s, z || 0.0001])], -0.4); reveal(W, PF, i, -0.4, i, -DF, false) } else { reveal(W, PF, o, 0, o, -0.3, false); plate(W, PF, o, [m.map(([s, z]): XY => [s, z || 0.0001])], -0.3); reveal(W, PF, m, -0.3, m, -0.5, false); plate(W, PF, m, [i.map(([s, z]): XY => [s, z || 0.0001])], -0.5); reveal(W, PF, i, -0.5, i, -DF, false) }
      holes.push(o.map(([s, z]): XY => [s, z || 0.0001]))
      // the raised outer archivolt; on the tower side it runs down to the ground
      const n = hi ? 16 : 8, a0 = 27.5, L = a === AX[3] ? 0 : a0, H = a === AX[0] ? 180 : 180 - a0, pt = (r: number, q: number): XY => [c0 + a + r * Math.cos((q * Math.PI) / 180), ZS + r * Math.sin((q * Math.PI) / 180)]
      const qs = range(n + 1).map((k) => L + ((H - L) * k) / n), ring = (r: number) => qs.map((q) => pt(r, q))
      const I = ring(2.28), O = ring(2.76); if (L === 0) { I.unshift([c0 + a + 2.28, 0.9]); O.unshift([c0 + a + 2.76, 0.9]) } if (H === 180) { I.push([c0 + a - 2.28, 0.9]); O.push([c0 + a - 2.76, 0.9]) }
      for (const k of range(I.length - 1)) {
        fill(W, PF, [I[k], O[k], O[k + 1], I[k + 1]], 0.13); quad(W, PF.at(...O[k], 0), PF.at(...O[k + 1], 0), PF.at(...O[k + 1], 0.13), PF.at(...O[k], 0.13)); if (hi) quad(W, PF.at(...I[k + 1], 0), PF.at(...I[k], 0), PF.at(...I[k], 0.13), PF.at(...I[k + 1], 0.13))
      }
      for (const [k, A, B] of [[0, O, I], [I.length - 1, I, O]] as [number, XY[], XY[]][]) quad(W, PF.at(...A[k], 0), PF.at(...A[k], 0.13), PF.at(...B[k], 0.13), PF.at(...B[k], 0))
    }
    const wins: Open[] = [], g: Open = { c: 0, w: 0.5, b: 11.72, t: 12.82, splay: 0.11, dep: 0.42, cols: 1, rows: 3, deep: true }
    for (const k of range(6)) for (const s of [-1, 1]) wins.push({ ...g, c: c0 + s * (3.57 + 1.13 * k) })
    const trio: Open[] = [-1.5, 0, 1.5].map((s) => ({ c: c0 + s, w: 0.92, b: 11.72, t: 13.92, arch: true, splay: 0.14, dep: 0.45, cols: 3, rows: 4, deep: true, seg: hi ? 10 : 5 }))
    // lower wall, then the flanks; the middle stands a little forward above the sill line
    plate(W, PF, rect(0, 2 * HW, 0, 11.45), holes)
    const base: [number, number][] = !hi ? [[0, 11.25], [0.2, 11.4], [0.2, 11.5], [0, 11.6]] : [[0, 11.25], [0.1, 11.33], [0.2, 11.38], [0.2, 11.5], [0, 11.6]]
    console_(W, PF, c0, 2 * HW, base)
    if (hi) for (const k of range(30)) { const s = 0.2 + k * 0.7; strip(W, PF, s, s + 0.38, 11.2, 11.345, 0.1) }
    const MH = 2.85, fl = (s: number) => wins.filter((w) => (s < 0 ? w.c < c0 : w.c > c0))
    wall(PF, rect(0, c0 - MH, 11.45, 14.67), fl(-1)); wall(PF, rect(c0 + MH, 2 * HW, 11.45, 14.67), fl(1))
    wall(PF, rect(c0 - MH, c0 + MH, 11.45, 15.58), trio, 0.24)
    for (const s of [c0 - MH, c0 + MH]) { const q = (d: number, z: number) => PF.at(s, z, d); if (s < c0) quad(W, q(-0.1, 11.45), q(0.24, 11.45), q(0.24, 15.58), q(-0.12, 15.58)); else quad(W, q(0.24, 11.45), q(-0.1, 11.45), q(-0.12, 15.58), q(0.24, 15.58)) }
    { // hood moulds of the three windows, running into one another, on two little piers
      if (hi) for (const [i, s] of [-1.5, 0, 1.5].entries()) { const P: XY[] = range(hi ? 9 : 5).map((k) => { const n = hi ? 8 : 4, a0 = i === 2 ? 0 : 33, a1 = i === 0 ? 180 : 147, a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [c0 + s + 0.84 * Math.cos(a), 13.46 + 0.84 * Math.sin(a)] }); ribbon(W, PF, P, 0.16, 0.24, 0.36) }
      if (hi) for (const s of [-0.75, 0.75]) { strip2(W, PF, c0 + s - 0.14, c0 + s + 0.14, 11.6, 13.3, 0.24, 0.3); strip2(W, PF, c0 + s - 0.2, c0 + s + 0.2, 13.3, 13.45, 0.24, 0.36) }
      if (hi) for (const s of [-2.34, 2.34]) strip2(W, PF, c0 + s - 0.2, c0 + s + 0.2, 13.3, 13.45, 0.24, 0.34)
    }
    // entablature of the flanks: brackets, rosettes, a row of palmettes
    for (const s of [-1, 1]) {
      const m = c0 + (s * (HW + MH)) / 2, w = HW - MH, crown: [number, number][] = !hi ? [[0, 14.1], [0.2, 14.3], [0.2, 14.58], [0, 14.62]] : [[0, 14.1], [0.07, 14.14], [0.07, 14.3], [0.2, 14.38], [0.2, 14.58], [0, 14.62]]
      console_(W, PF, m, w, crown)
      for (const k of range(6)) { const c = c0 + s * (MH + 0.66 + 1.26 * k); if (hi) slab(W, PF, roundel(c, 13.9, 0.11, 8), 0, 0.06); if (k < 5) { const b = c + s * 0.63; console_(W, PF, b, 0.17, hi ? [[0, 13.55], [0.06, 13.62], [0.12, 14.1], [0, 14.1]] : [[0, 13.5], [0.14, 14.15], [0, 14.15]]); if (hi) slab(W, PF, palmette(b, 14.58, 0.16, 0.3, 3), 0.04, 0.2, true) } }
    }
    // the middle's crowning
    const cr: [number, number][] = [[0.24, 14.72], [0.32, 14.8], [0.32, 15.0], [0.24, 15.0]], top: [number, number][] = !hi ? [[0.24, 15.1], [0.52, 15.35], [0.52, 15.62], [-0.2, 15.66]] : [[0.24, 15.14], [0.36, 15.2], [0.36, 15.36], [0.52, 15.44], [0.52, 15.62], [-0.2, 15.66]]
    if (hi) console_(W, PF, c0, 2 * MH, cr); console_(W, PF, c0, 2 * MH + 0.5, top)
    scrolls(PF, c0)
    // lettering between the clock and the ends
    for (const s of [-1, 1]) {
      const a = s < 0 ? 0.12 : c0 + 0.98, b = s < 0 ? c0 - 0.98 : 2 * HW - 0.12
      if (hi) ribbon(W, PF, [[a, 10.1], [b, 10.1], [b, 11.1], [a, 11.1], [a, 10.1]], 0.08, 0, 0.07)
      sign(K, PF, s < 0 ? 'SÆCHS. BAYERSCHE' : 'STAATS-EISENBAHN', (a + b) / 2, 10.27, 0.66, hi ? 0.12 : 0.15, { slab: hi, width: b - a - 0.4, flat: !hi })
    }
    console_(W, PF, c0, 2 * HW, [[0, 9.8], [0.09, 9.86], [0.09, 9.96], [0, 10]])
    clock(PF, c0, 10.62)
    // piers: pilaster, capital, the console with the arms, a shell on top
    for (const k of [-1, 0, 1]) {
      const c = c0 + k * PITCH
      console_(W, PF, c, 0.8, [[0, 0], [0.16, 0], [0.16, 5.52], [0, 5.52]]); if (hi) { console_(W, PF, c, 0.96, [[0, 0], [0.26, 0], [0.26, 0.85], [0.16, 0.95]]); console_(W, PF, c, 0.9, [[0.1, 5.42], [0.21, 5.46], [0.21, 5.52], [0.1, 5.54]]) }
      const t0 = 5.52, flare = (w0: number, w1: number, z0: number, z1: number, d0: number, d1: number) => { const A = rect(c - w0 / 2, c + w0 / 2, z0, z0), q = (w: number, z: number, d: number): V3[] => [PF.at(c - w / 2, z, 0), PF.at(c - w / 2, z, d), PF.at(c + w / 2, z, d), PF.at(c + w / 2, z, 0)], a = q(w0, z0, d0), b = q(w1, z1, d1); void A; for (const i of [0, 1, 2]) quad(W, a[i], a[i + 1], b[i + 1], b[i]); quad(W, b[0], b[1], b[2], b[3]); quad(W, a[3], a[2], a[1], a[0]) }
      if (!hi) flare(0.66, 1.06, t0, 7.3, 0.18, 0.44)
      else { flare(0.72, 0.84, t0, 5.9, 0.16, 0.24); flare(1.0, 1.06, 5.9, 6.08, 0.34, 0.4); flare(0.6, 1.02, 6.08, 7.3, 0.28, 0.44) }
      if (hi) {
        slab(K, PF, [[c - 0.19, 6.48], [c, 6.34], [c + 0.19, 6.48], [c + 0.23, 7.02], [c - 0.23, 7.02]], 0.28, 0.46); if (k < 0) { /* Bavaria */ }
        for (const q of [0, 1, 2]) strip2(W, PF, c - 0.18, c + 0.18, 6.5 + q * 0.17, 6.575 + q * 0.17, 0.4, 0.5)
        slab(K, PF, [[c - 0.15, 7.06], [c + 0.15, 7.06], [c + 0.2, 7.24], [c, 7.2], [c - 0.2, 7.24]], 0.3, 0.49)
        for (const s of [-1, 1]) slab(W, PF, roundel(c + s * 0.44, 7.42, 0.2, 10), 0, 0.46)
      }
      slab(W, PF, palmette(c, 7.3, 0.44, hi ? 0.86 : 0.8, hi ? 9 : 5), 0, 0.42)
    }
  }
  { // the passage behind: red cross walls with arched openings, cream vaults
    const y0 = YF + DF, y1 = YF + DB
    for (const [i, a] of AX.entries()) {
      const c = PC + a, holeF = ar(c0 + a, RO), big = ar(c0 + a, RI)
      // the wall's back around each arch, seen from inside
      if (hi) for (const [f, y] of [[walls([[PC + HW, y0], [PC - HW, y0]])[0], 0], [walls([[PC - HW, y1], [PC + HW, y1]])[0], 1]] as [Facet, number][]) { const s = y ? c0 + a : c0 - a; plate(W, f, ar(s, RI), [ar(s, RO).map(([u, z]): XY => [u, z || 0.0001])], 0) }
      void holeF; void big
      { // a groined vault: the higher of two barrels, so the red walls end in a round head
        const n = hi ? 6 : 3, ym = (y0 + y1) / 2, b = (y1 - y0) / 2, H = RI
        const at = (u: number, v: number): V3 => [c + RI * u, ym + b * v, ZS + H * Math.sqrt(Math.max(0, 1 - Math.min(Math.abs(u), Math.abs(v)) ** 2))]
        for (const [side, sg] of [[0, 1], [0, -1], [1, 1], [1, -1]]) for (const k of range(2 * n)) { const g = (j: number) => -Math.cos((Math.PI * j) / (2 * n)), a = g(k), e = g(k + 1), P = (t: number, o: number): V3 => (side ? at(t, o * sg) : at(o * sg, t)), A = P(a, Math.abs(a)), B = P(e, Math.abs(e)), C = P(e, 1), E = P(a, 1), nn = (t: number): V3 => { const m = Math.sqrt(1 - t * t) / H, q = t / (side ? RI : b), l = Math.hypot(m, q); return side ? [-q / l, 0, -m / l] : [0, -q / l, -m / l] }
          const T = (p: V3, q: V3, w: V3, np: V3, nq: V3, nw: V3) => { const z = (q[0] - p[0]) * (w[1] - p[1]) - (q[1] - p[1]) * (w[0] - p[0]); if (Math.abs(z) < 1e-9) return; if (z < 0) tri(W, p, q, w, [np, nq, nw]); else tri(W, p, w, q, [np, nw, nq]) }
          T(A, B, C, nn(a), nn(e), nn(e)); T(A, C, E, nn(a), nn(e), nn(a)) }
      }
      for (const s of [-1, 1]) {
        const x = c + s * RI, f = s < 0 ? walls([[x, y0], [x, y1]])[0] : walls([[x, y1], [x, y0]])[0], end = (i === 0 && s < 0) || (i === 3 && s > 0), m = f.w / 2, o = arch(m, 1.3, 0.0001, 3.55, hi ? 8 : 3), th = end ? 0.45 : PITCH - 2 * RI
        plate(R, f, arch(m, f.w, 0, ZS, hi ? 12 : 6).map(([s, z]): XY => [s, z <= ZS ? z : ZS + ((z - ZS) * RI) / m]), [o]); reveal(R, f, o, 0, o, end ? -th : -th / 2, false); if (end) plate(R, f, o, [], -th)
        if (hi) { const b = range(7).map((k): XY => { const q = (Math.PI * k) / 6; return [m + 0.98 * Math.cos(q), 3.55 + 0.98 * Math.sin(q)] }); ribbon(R, f, b, 0.1, 0, 0.05) }
      }
    }
  }
  { // the rear: plain render, the line of the old train shed's roof, three small windows
    const holes = AX.map((a) => ar(c0 + a, RO).map(([s, z]): XY => [s, z || 0.0001]))
    for (const a of AX) { const i = ar(c0 + a, RO); reveal(W, PB, i, 0, i, -0.75, false) }
    wall(PB, rect(0, 2 * HW, 0, 14.67), [-1.45, 0, 1.45].map((s) => ({ c: c0 + s, w: 0.95, b: 10.9, t: 11.95, splay: 0.02, dep: 0.25, cols: 3, rows: 3 })), 0, W, holes)
    for (const s of [-1, 1]) { const a: XY = [c0 + s * HW, 11.35], b: XY = [c0, 13.45]; if (s < 0) bar(Z, PB, a, b, 0.14, 0, 0.16, 'e'); else bar(Z, PB, b, a, 0.14, 0, 0.16, 'e') }
    // roofs: flat flanks, the middle carried through to the rear
    const x0 = PC - HW, x1 = PC + HW, a = PC - 2.85, b = PC + 2.85
    for (const [l, r] of [[x0, a], [b, x1]]) { quad(Z, [l, YF - 0.16, 14.68], [r, YF - 0.16, 14.68], [r, YB + 0.18, 14.68], [l, YB + 0.18, 14.68]); moulding(Z, [[r, YB], [l, YB]], false, [[0, 14.42], [0.2, 14.48], [0.2, 14.6], [0, 14.6]]) }
    block(W, a - 0.02, b + 0.02, YF + 0.1, YB + 0.02, 14.3, 15.5); roofSlab(Z, [[a - 0.33, YF - 0.3, 15.72], [b + 0.33, YF - 0.3, 15.72], [b + 0.33, YB + 0.22, 15.72], [a - 0.33, YB + 0.22, 15.72]], 0.18)
  }
  function scrolls(f: Facet, c: number) {
    const U = 0.27, V = (x: number, z: number, r: number, a0: number, a1: number, n: number): XY[] => range(n + 1).map((i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [x + r * Math.cos(a), z + r * Math.sin(a)] })
    const half: XY[] = [[2.78, 15.66], ...V(2.5, 15.94, 0.28, -10, 150, hi ? 6 : 2), [2.16, 15.98], ...V(1.44, 16.24, 0.66, 8, 165, hi ? 9 : 4), [0.72, 16.16], [0.56, 16.3], [0.4, 16.2]]
    const out: XY[] = [...half.map(([x, z]): XY => [c + x, z + U]), ...half.slice().reverse().map(([x, z]): XY => [c - x, z + U])]
    slab(W, f, out, -0.45, 0.3, true)
    if (hi) for (const s of [-1, 1]) {
      const sp = (x: number, z: number, r: number, turns: number, n: number): XY[] => range(n + 1).map((i) => { const a = Math.PI * 0.5 - turns * 2 * Math.PI * (i / n), q = r * (1 - 0.82 * (i / n)); return [c + s * (x + q * Math.cos(a)), z + U + q * Math.sin(a)] })
      ribbon(W, f, sp(1.44, 16.24, 0.56, 1.6, 18), 0.13, 0.3, 0.4); ribbon(W, f, sp(2.48, 15.94, 0.2, 1, 7), 0.09, 0.3, 0.38)
      slab(W, f, orient([[c + s * 0.45, 15.7 + U], [c + s * 0.95, 15.7 + U], [c + s * 0.8, 15.96 + U], [c + s * 0.6, 16.14 + U]]), 0.3, 0.42)
    }
    strip2(W, f, c - 2.9, c + 2.9, 15.6, 15.95, -0.5, 0.42, true)
    // the Saxon arms with their crown
    const s0 = 16.28, s1 = 17.46
    slab(K, f, rect(c - 0.42, c + 0.42, s0, s1), -0.3, 0.42, true)
    for (const i of range(hi ? 5 : 3)) { const h = (s1 - s0) / (hi ? 10 : 6), z = s0 + 0.07 + h * 2 * i; strip2(W, f, c - 0.49, c + 0.49, z, z + h * 0.95, 0.3, 0.49) }
    if (hi) slab(K, f, [[c - 0.42, s1 - 0.14], [c + 0.24, s0], [c + 0.42, s0], [c + 0.42, s0 + 0.08], [c - 0.24, s1], [c - 0.42, s1]], 0.3, 0.55)
    slab(K, f, !hi ? [[c - 0.26, s1], [c + 0.26, s1], [c + 0.36, 17.78], [c, 18.05], [c - 0.36, 17.78]] : [[c - 0.26, s1], [c + 0.26, s1], [c + 0.36, 17.66], [c + 0.34, 17.8], [c + 0.2, 17.84], [c + 0.07, 17.78], [c + 0.07, 18.05], [c - 0.07, 18.05], [c - 0.07, 17.78], [c - 0.2, 17.84], [c - 0.34, 17.8], [c - 0.36, 17.66]], -0.14, 0.26, true)
  }
  function clock(f: Facet, c: number, z: number) {
    const n = hi ? 24 : 10, o = roundel(c, z, 0.78, n), i = roundel(c, z, 0.62, n)
    if (!hi) { slab(K, f, o, 0, 0.17); slab(W, f, roundel(c, z, 0.68, n), 0.17, 0.24) } else { plate(W, f, o, [i], 0.16); reveal(W, f, o, 0, o, 0.16); reveal(W, f, i, 0.16, i, 0.08); plate(W, f, i, [], 0.08) }
    for (const k of range(hi ? 12 : 0)) { const a = (k * 2 * Math.PI) / 12, u: XY = [Math.sin(a), Math.cos(a)], e = hi ? (k % 3 ? 0.055 : 0.09) : 0.1, v: XY = [u[1] * e / 2, -u[0] * e / 2], P = (r: number, s: number): XY => [c + u[0] * r + v[0] * s, z + u[1] * r + v[1] * s]; slab(K, f, orient([P(0.38, 1), P(0.38, -1), P(0.57, -1), P(0.57, 1)]), 0.08, 0.15) }
    for (const [h, m, w] of [[0.34, 305, 0.1], [0.5, 30, 0.07]]) { const a = (m * Math.PI) / 180, u: XY = [Math.sin(a), Math.cos(a)], v: XY = [u[1] * w / 2, -u[0] * w / 2], P = (r: number, s: number): XY => [c + u[0] * r + v[0] * s, z + u[1] * r + v[1] * s]; slab(K, f, orient([P(-0.12, 1), P(-0.12, -1), P(h, -1), P(h, 1)]), 0.08, hi ? 0.17 : 0.31) }
    if (hi) ribbon(K, f, [...roundel(c, z, 0.7, n), roundel(c, z, 0.7, n)[0]], 0.035, 0.1, 0.23)
  }

  // ------------------------------------------------------------- the two towers
  for (const [cx, name] of [[-30.8, 'ANKUNFT'], [-6.2, 'ABFAHRT']] as const) {
    const h = 1.8, y0 = -63.0, y1 = -57.2, q: XY[] = [[cx - h, y0], [cx + h, y0], [cx + h, y1], [cx - h, y1]], F = walls(q, true), outer = cx < PC ? 3 : 1
    F.forEach((f, i) => {
      const m = f.w / 2, os: Open[] = i === 0 ? [{ c: m, w: 0.7, b: 12.98, t: 13.64, splay: 0.17, dep: 0.3, cols: 1, rows: 1, deep: true }] : i === outer ? [-0.78, 0, 0.78].map((s) => ({ c: m + s, w: 0.52, b: 11.85, t: 13.8, arch: true, kind: 'blind' as const, splay: 0.07, dep: 0.35, seg: hi ? 8 : 3 })) : i === 2 ? [{ c: m, w: 0.62, b: 6.1, t: 7.8, splay: 0.04, dep: 0.35, cols: 1, rows: 2 }, ...(cx < PC ? [{ c: m, w: 1.75, b: 0.45, t: 4.5, arch: true, kind: 'door' as const, splay: 0.03, dep: 0.3 }] : [])] : []
      const inner = i === (outer === 3 ? 1 : 3)
      wall(f, rect(0, f.w, 0, 15.3), os)
      if (i === 0) { ribbon(W, f, [[m - 0.58, 12.74], [m + 0.58, 12.74], [m + 0.58, 13.9], [m - 0.58, 13.9], [m - 0.58, 12.74]], 0.1, 0, 0.07); if (hi) sign(K, f, name, m, 14.2, 0.38, 0.07, { slab: hi, flat: !hi }) }
      if (i === outer) console_(W, f, m, 2.7, [[0, 11.6], [0.12, 11.66], [0.12, 11.76], [0, 11.8]])
      if (hi && !inner) { // the boarded-looking base: bossed blocks, panels above
        const blk = i === 2 ? null : os.filter((o) => o.b < 5)
        if (blk) { rust(f, 0, f.w, 2.75, 5.05, 0.46, 1.2, blk); rust(f, 0, f.w, 1.0, 2.3, 0.9, 1.2, blk) }
        if (i !== 2) { const n = Math.round(f.w / 0.9); for (const k of range(n)) cushion(W, f, (f.w * k) / n + 0.09, (f.w * (k + 1)) / n - 0.09, 5.52, 6.2, 0.06) }
      }
    })
    const open = (i: number) => i !== (outer === 3 ? 1 : 3)
    for (const [z, o] of [[0, 0.14], [2.38, 0.16], [5.1, 0.17], [6.3, 0.17]]) { if (!hi && z === 2.38) continue; if (z) moulding(W, q, true, hi ? [[0, z], [o, z + 0.08], [o, z + 0.2], [0, z + 0.28]] : [[0, z - 0.05], [0.24, z + 0.14], [0, z + 0.33]], false, hi ? undefined : open); else moulding(W, q, true, [[o, 0], [o, 0.85], [0, 0.95]]) }
    // corner rolls
    if (hi) for (const [x, y] of q) { const a = 0.07; W.loft([[[x - a, y - a, 6.55], [x + a, y - a, 6.55], [x + a, y + a, 6.55], [x - a, y + a, 6.55]], [[x - a, y - a, 15.1], [x + a, y - a, 15.1], [x + a, y + a, 15.1], [x - a, y + a, 15.1]]]) }
    // the flaring cornice
    if (hi) moulding(W, q, true, [[0, 15.06], [0.1, 15.1], [0.1, 15.2], [0, 15.24]]); moulding(W, q, true, hi ? [[0, 15.24], [0.1, 15.5], [0.3, 15.95], [0.56, 16.02], [0.56, 16.3], [0.68, 16.38], [0.68, 16.6], [0, 16.62]] : [[0, 15.24], [0.22, 15.95], [0.66, 16.06], [0.66, 16.6], [0, 16.62]])
    F.forEach((f, i) => {
      if (!hi && i === (outer === 3 ? 1 : 3)) return
      const n = i % 2 ? (hi ? 8 : 5) : hi ? 5 : 4, sp = (f.w - 0.32) / (n - 1)
      for (const k of range(n)) console_(W, f, 0.16 + k * sp, hi ? 0.26 : 0.3, hi ? [[0, 15.24], [0.16, 15.34], [0.28, 15.72], [0.52, 16.04], [0, 16.04]] : [[0, 15.24], [0.5, 16.04], [0, 16.04]])
      if (hi && i !== 2) for (const k of range(n - 1)) slab(W, f, palmette(0.16 + (k + 0.5) * sp, 15.3, 0.17, 0.42, 3), 0, 0.2)
      const g = walls(q.map(([x, y]): XY => [x + Math.sign(x - cx) * 0.64, y + Math.sign(y - (y0 + y1) / 2) * 0.64]), true)[i] // the edge of the cornice
      if (hi) for (const k of range(n - 2)) slab(W, g, palmette((g.w * (k + 1)) / (n - 1), 16.6, 0.15, 0.28, 3), -0.14, 0, true)
      const horn: XY[] = !hi ? [[0, 16.6], [0.6, 16.6], [0.35, 16.98], [-0.1, 17.26]] : [[0, 16.6], [0.72, 16.6], [0.74, 16.72], [0.6, 16.8], [0.5, 17.04], [0.3, 17.2], [0.06, 17.3], [-0.12, 17.3], [-0.06, 16.95]]
      if (hi) { slab(W, g, horn.map(([s, z]): XY => [s, z]), -0.14, 0, true); slab(W, g, horn.map(([s, z]): XY => [g.w - s, z]).reverse(), -0.14, 0, true) }
      else { const t = g.at(-0.1, 17.26, 0.1), a = g.at(0, 16.6, 0), b = g.at(0.62, 16.6, 0), c = g.at(0.3, 16.6, -0.3), t2 = g.at(g.w + 0.1, 17.26, 0.1), a2 = g.at(g.w, 16.6, 0), b2 = g.at(g.w - 0.62, 16.6, 0), c2 = g.at(g.w - 0.3, 16.6, -0.3); tri(W, a, b, t); tri(W, b, c, t); tri(W, b2, a2, t2); tri(W, c2, b2, t2); tri(W, c, a, t); tri(W, a2, c2, t2) }
    })
    block(Z, cx - h - 0.45, cx + h + 0.45, y0 - 0.45, y1 + 0.45, 16.5, 16.72)
    // flagpole with its spearhead
    const ring = (r: number, z: number): V3[] => range(hi ? 8 : 5).map((i): V3 => { const a = (i * 2 * Math.PI) / (hi ? 8 : 5); return [cx + r * Math.cos(a), -60.1 + r * Math.sin(a), z] })
    const L = hi ? [ring(0.3, 16.5), ring(0.24, 17.1), ring(0.17, 17.15), ring(0.13, 19.6), ring(0.09, 19.7), ring(0.06, 23.1), ring(0.16, 23.3), ring(0.07, 23.45), ring(0.17, 23.7), ring(0.02, 24.3)] : [ring(0.22, 16.5), ring(0.09, 23.3), ring(0.02, 24.3)]
    Z.loft(L); Z.cap(L[L.length - 1], true)
  }

  // ============================================================== link with the restaurant's doors
  const DK = 1.05
  {
    const L = walls([[-4.4, -57.9], [5.5, -57.9]])[0], ds: Open[] = [1.62, 4.95, 8.28].map((c) => ({ c, w: 2.1, b: DK, t: 4.75, arch: true, kind: 'door' as const, splay: 0.14, dep: 0.42 }))
    wall(L, rect(0, 9.9, 0, 6.0), ds)
    if (hi) for (const o of ds) { const zs = o.t - 1.05, P = (r: number): XY[] => [[o.c + r, DK], ...range(hi ? 11 : 7).map((k): XY => { const a = (Math.PI * k) / (hi ? 10 : 6); return [o.c + r * Math.cos(a), zs + r * Math.sin(a)] }), [o.c - r, DK]]; ribbon(W, L, P(1.34), 0.2, 0, 0.09) }
    moulding(W, [[-4.4, -57.9], [5.5, -57.9]], false, [[0, 5.9], [0.16, 6.0], [0.16, 6.12], [0.3, 6.2], [0.3, 6.34], [0, 6.38]])
    // balustrade: three bays of slender slots between posts
    const ps = [0.24, 3.28, 6.62, 9.66]; if (hi) for (const s of ps) { strip2(W, L, s - 0.24, s + 0.24, 6.3, 7.42, -0.34, 0.1, true); strip2(W, L, s - 0.3, s + 0.3, 7.42, 7.54, -0.4, 0.16, true) }
    if (!hi) { strip2(W, L, 0, 9.9, 6.3, 7.45, -0.3, 0.03); quad(W, L.at(0, 7.45, 0.03), L.at(9.9, 7.45, 0.03), L.at(9.9, 7.45, -0.3), L.at(0, 7.45, -0.3)) } else for (const i of range(3)) { const a = ps[i] + 0.24, b = ps[i + 1] - 0.24; strip2(W, L, a, b, 6.3, 6.5, -0.24, 0.02, true); strip2(W, L, a, b, 7.2, 7.38, -0.28, 0.06, true); const n = 11; for (const k of range(n)) { const s = a + ((b - a) * (k + 0.5)) / n, w = (b - a) / n / 2; strip2(W, L, s - w / 2, s + w / 2, 6.5, 7.2, -0.2, -0.02, true) } }
    const names = ['GASTHAUS', 'BAYERISCHER BAHNHOF', 'GOSEBRAUEREI']
    names.forEach((t, i) => { if (hi) sign(K, L, t, i === 1 ? 4.95 : ds[i].c, 5.38, i === 1 ? 0.22 : 0.25, 0.07, i === 1 ? { width: 2.5 } : {}) })
    for (const s of [3.28, 6.62]) strip(W, L, s - 0.3, s + 0.3, DK, 5.9, 0.08)
    // canopy over the middle door
    if (hi) { block(K, -0.9, 2.05, -59.5, -57.9, 3.72, 3.84); for (const x of [-0.85, 1.9]) block(K, x, x + 0.1, -59.45, -59.35, DK, 3.75) }
    // deck and steps, sunk into the ground
    block(W, -4.4, 5.5, -60.9, -57.85, 0, DK); for (const k of hi ? [0, 1, 2, 3] : [1, 3]) block(W, -4.4, 5.5, -61.25 - 0.35 * k, -60.85 - 0.35 * k, 0, DK - 0.17 * (k + 1))
  }

  // ============================================================== the long wing
  const XE = -5.8, SOUTH = 34.3
  {
    const f = walls([[XE, SOUTH], [XE, -57.3]])[0], os: Open[] = range(30).map((k) => ({ c: 2.1 + 3.02 * k, w: 1.72, b: 1.0, t: 4.75, arch: true, kind: k < 3 ? 'door' : k > 23 ? 'win' : 'blind', splay: 0.04, dep: 0.42, cols: 2, rows: 4, seg: hi ? 8 : 3 }))
    const top: XY[] = [[f.w, 7.95], [15, 7.95], [6, 7.15], [0, 6.55]], out: Contour = [[0, 0], [f.w, 0], ...top]
    wall(f, out, os)
    if (hi) for (const k of range(29)) { const c = 3.61 + 3.02 * k; console_(W, f, c, 1.14, [[0, 3.72], [0.1, 3.78], [0.1, 3.9], [0, 3.94]]) }
    // zinc coping along the top
    for (const i of range(3)) { const [s1, z1] = top[i], [s0, z0] = top[i + 1], e = i === 0 ? 0.35 : 0.35; const P = (s: number, z: number, d: number) => f.at(s, z, d); quad(Z, P(s0, z0 - 0.16, 0.1), P(s1, z1 - 0.16, 0.1), P(s1, z1 + 0.06, 0.1), P(s0, z0 + 0.06, 0.1)); quad(Z, P(s0, z0 + 0.06, 0.1), P(s1, z1 + 0.06, 0.1), P(s1, z1 + 0.06, -e), P(s0, z0 + 0.06, -e)); quad(Z, P(s1, z1 - 0.16, 0), P(s1, z1 - 0.16, 0.1), P(s0, z0 - 0.16, 0.1), P(s0, z0 - 0.16, 0)); quad(W, P(s1, z1 - 1.7, -e), P(s0, z0 - 1.3, -e), P(s0, z0 + 0.06, -e), P(s1, z1 + 0.06, -e)) }
    quad(Z, f.at(0, 6.39, 0), f.at(0, 6.39, 0.1), f.at(0, 6.61, 0.1), f.at(0, 6.61, 0))
    // the roof falls to the beer garden
    const x0 = XE + 0.27, x1 = 5.95, y1 = -45.48, y0 = 5.6
    roofSlab(Z, [[x0, y1, 7.85], [x1, y1, 6.95], [x1, y0, 6.95], [x0, y0, 7.85]] as V3[], 0.22)
    roofSlab(Z, [[x0, -57.84, 6.9], [5.56, -57.84, 6.7], [5.56, y1 + 0.1, 6.7], [x0, y1 + 0.1, 6.9]] as V3[], 0.3)
    quad(W, [x0, y1 + 0.07, 6.3], [5.9, y1 + 0.07, 6.3], [5.9, y1 + 0.07, 6.85], [x0, y1 + 0.07, 7.75])
    roofSlab(Z, [[x0, y0, 7.85], [1.3, y0, 7.6], [1.3, 19.3, 7.6], [x0, 19.3, 7.85]] as V3[], 0.3); roofSlab(Z, [[x0, 19.3, 7.8], [1.3, 19.3, 7.5], [1.3, SOUTH + 0.14, 6.2], [x0, SOUTH + 0.14, 6.4]] as V3[], 0.25)
    for (const [x, y] of [[-2.6, -12], [-2.2, 2], [-3.4, 9]] as XY[]) { block(Z, x - 0.45, x + 0.45, y - 0.45, y + 0.45, 7.3, 8.15) } // vents
    // the old iron arcade towards the beer garden, glazed behind
    const g = walls([[5.6, -45.5], [5.6, 5.7]])[0], n = 16, p = g.w / n, base = 1.05
    const b = walls([[5.1, -45.62], [5.1, 5.7]])[0]
    fill(G, b, rect(0, b.w, base - 0.3, 6.7), 0); fill(W, b, rect(0, b.w, 0, base + 0.05), 0.06); quad(W, b.at(0, base + 0.05, 0.06), b.at(b.w, base + 0.05, 0.06), b.at(b.w, base + 0.05, -0.1), b.at(0, base + 0.05, -0.1))
    block(W, 5.0, 5.5, -45.75, -45.56, 0, 6.55)
    for (const k of range(n)) {
      const c = (k + 0.5) * p, h = arch(c, p - 0.34, 3.5, 4.3, hi ? 6 : 4), o = rect(k * p, (k + 1) * p, 3.5, 6.66); h[0][1] = h[1][1] = 3.5001
      plate(K, g, o, [h], 0); if (hi) reveal(K, g, h, 0, h, -0.16, false)
      if (hi) { bar(K, g, [k * p, 5.95], [(k + 1) * p, 5.95], 0.14, 0, 0.1, 'e') }
    }
    for (const k of range(n + 1)) { const s = Math.min(g.w - 0.1, Math.max(0.1, k * p)); if (hi) strip2(K, g, s - 0.1, s + 0.1, 0, 3.5, -0.18, 0.02, true); else bar(K, g, [s + 0.12, 0], [s + 0.12, 3.5], 0.24, -0.18, 0.02, 'e'); if (hi) { strip2(K, g, s - 0.17, s + 0.17, 3.35, 3.52, -0.22, 0.08, true) } }
    bar(K, b, [0, 3.35], [b.w, 3.35], 0.14, 0, 0.1, 'e'); if (hi) for (const k of range(2 * n)) { const s = (k + 0.5) * (p / 2); bar(K, b, [s + 0.05, base], [s + 0.05, 5.8], 0.1, 0, 0.09, 'e') }
    quad(K, g.at(g.w, 6.66, -0.5), g.at(0, 6.66, -0.5), g.at(0, 6.66, 0), g.at(g.w, 6.66, 0))
    bar(K, g, [0, 6.56], [g.w, 6.56], 0.16, 0, 0.16)
    // south end, beside the rear building: an arched door
    const e = walls([[1.2, SOUTH], [XE, SOUTH]])[0]; wall(e, [[0, 0], [7, 0], [7, 6.5], [0, 6.2]], [{ c: 5.15, w: 1.5, b: 1.0, t: 4.35, arch: true, kind: 'door', splay: 0.08, dep: 0.35 }]); console_(W, e, 3.5, 7, [[0, 5.5], [0.12, 5.58], [0.12, 5.7], [0, 5.75]])
  }

  // ============================================================== the head building
  {
    const x0 = 5.5, x1 = 24.9, y0 = -69, y1 = -45.5, q: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], F = walls(q, true), EV = 10.62, RG = 12.86, STR = 5.9, mid = (x1 - x0) / 2
    const up = (c: number, w = 1.08): Open => ({ c, w, b: 6.55, t: 8.55, splay: 0.17, dep: 0.3, rows: 3, hood: true }), lo = (c: number): Open => ({ c, w: 1.08, b: 1.95, t: 4.15, arch: true, splay: 0.3, dep: 0.42, rows: 3, ring: 0.5, seg: hi ? 8 : 4 })
    const WS = [1.9, 5.85, 8.75, 11.65, 14.55, 17.45, 21.6]
    const E = (d: number) => F[3].w - d // measured from the street corner
    const sets: Open[][] = [
      [...[-4.75, 0, 4.75].map((s) => up(mid + s)), lo(mid - 4.75), lo(mid + 4.75), { c: mid, w: 1.5, b: 1.15, t: 4.45, arch: true, kind: 'door', splay: 0.2, dep: 0.45 }],
      [...WS.map((s) => up(s)), ...WS.map((s) => lo(s))],
      hi ? [...[-4.75, 0, 4.75].map((s) => up(mid + s)), ...[-4.75, 0, 4.75].map((s) => lo(mid + s))] : [-4.75, 0, 4.75].map((s) => up(mid + s)),
      [up(E(2.87)), up(E(4.95)), { ...up(E(7.3), 0.85), hood: false }, { ...up(E(8.75), 0.85), hood: false }, { c: E(12.6), w: 0.75, b: 7.6, t: 8.5, rows: 2 }, { c: E(13.8), w: 0.75, b: 7.6, t: 8.5, rows: 2 }, { c: E(16.6), w: 0.75, b: 7.6, t: 8.5, rows: 2 }, lo(E(2.87)), lo(E(4.95)), { c: E(8.5), w: 1.35, b: DK, t: 4.55, arch: true, kind: 'door', splay: 0.25, dep: 0.45 }],
    ]
    F.forEach((f, i) => {
      const end = i % 2 === 0, out: Contour = end ? [[0, 0], [f.w, 0], [f.w, EV], [f.w / 2, RG], [0, EV]] : rect(0, f.w, 0, EV)
      wall(f, out, sets[i])
      // consoles under the eaves, a level cornice across the gables
      const n = hi ? Math.round(f.w / 0.92) : 0
      for (const k of range(n)) { const s = 0.25 + (k * (f.w - 0.5)) / (n - 1); console_(W, f, s, 0.3, [[0, 9.98], [0.16, 10.12], [0.42, 10.52], [0, 10.52]]) }
      if (end) { console_(W, f, f.w / 2, f.w + 0.8, [[0, 10.46], [0.42, 10.52], [0.42, 10.68], [0.5, 10.74], [0.5, 10.8], [0, 10.86]]); for (const s of [-1, 1]) { const a: XY = [f.w / 2 + s * (f.w / 2 + 0.3), EV - 0.1], b: XY = [f.w / 2, RG - 0.14]; if (s < 0) bar(W, f, a, b, 0.22, 0, 0.42, 't'); else bar(W, f, b, a, 0.22, 0, 0.42, 't') } }
      console_(W, f, f.w / 2, f.w, hi ? [[0, 9.84], [0.08, 9.88], [0.08, 9.96], [0, 10]] : [[0, 9.9], [0.16, 10.0], [0.4, 10.5], [0, 10.5]])
      const lows = sets[i].filter((o) => o.b < 5), cut = i === 3 ? E(6.9) : 0, link = i === 3 ? E(11.15) : 0
      rust(f, cut, f.w, 1.25, STR - 0.12, 0.47, 2.2, lows)
      if (hi) { // diamond studs between the sills
        const ups = sets[i].filter((o) => o.b === 6.55), m = Math.round((f.w - link) / 0.7)
        for (const k of range(m)) { const s = link + ((f.w - link) * (k + 0.5)) / m, r = 0.22; if (ups.some((o) => Math.abs(o.c - s) < o.w / 2 + 0.5)) continue; const t = f.at(s, 6.32, 0.1), P = ([[-r, -r], [r, -r], [r, r], [-r, r]] as XY[]).map(([a, b]) => f.at(s + a, 6.32 + b, 0)); range(4).forEach((j) => tri(W, P[j], P[(j + 1) % 4], t)) }
      }
    })
    moulding(W, q, true, [[0, 0], [0.1, 0], [0.1, 1.1], [0, 1.18]], false, (i) => i !== 3); moulding(W, q, true, [[0, STR - 0.06], [0.14, STR + 0.04], [0.14, STR + 0.18], [0, STR + 0.24]], false, (i) => i !== 3)
    console_(W, F[3], (F[3].w + E(11.15)) / 2, 11.15, [[0, STR - 0.06], [0.14, STR + 0.04], [0.14, STR + 0.18], [0, STR + 0.24]])
    if (hi) console_(W, F[3], E(8.02), 2.9, [[0, 8.94], [0.16, 9.06], [0.16, 9.18], [0, 9.22]])
    gableRoof(Z, x0 - 0.6, x1 + 0.6, y0 - 0.58, y1 + 0.58, EV - 0.1, RG, 'y', 0.22)
    // raised skylight house and the chimney beside it
    { const a = 14.3, b = 19.4, c = -63.4, e = -52.2, m = (a + b) / 2, S: XY[] = [[a, 12.2], [b, 12.2], [b, 13.66], [m, 14], [a, 13.66]], f = walls([[a, c], [b, c]])[0]; slab(Z, f, S.map(([x, z]): XY => [x - a, z]), c - e, 0, true); block(Z, 13.5, 14.2, -52.6, -51.6, 12, 14.3) }
    // downpipes
    if (hi) for (const [x, y] of [[x1 + 0.14, y0 + 0.71], [x0 - 0.14, y0 + 0.71]]) block(Z, x - 0.07, x + 0.07, y - 0.07, y + 0.07, 0, 10.4)
    { // portal: pilasters, hood on brackets, steps
      const f = F[0]
      for (const s of [-1.3, 1.3]) { strip(W, f, mid + s - 0.22, mid + s + 0.22, 0, 5.2, 0.34); console_(W, f, mid + s, 0.34, [[0.34, 4.7], [0.44, 4.76], [0.7, 5.3], [0.34, 5.3]]) }
      strip(W, f, mid - 1.52, mid + 1.52, 4.95, 5.35, 0.36); console_(W, f, mid, 3.7, [[0, 5.3], [0.72, 5.36], [0.85, 5.46], [0.85, 5.6], [0, 5.86]])
      const c = x0 + mid; for (const k of hi ? range(4) : [0, 2]) block(W, c - 1.35 - 0.2 * k, c + 1.35 + 0.2 * k, y0 - 1.0 - 0.33 * k, y0, 0, 1.12 - 0.165 * k)
    }
  }

  // ============================================================== the ticket hall ("Schalterhalle")
  {
    const x0 = 1.2, x1 = 16.2, y0 = 5.7, y1 = SOUTH, rx = 9.1, q: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], F = walls(q, true), f = F[1], m = f.w / 2, EW = 8.55, RZ = 10.0, EE = 8.2, GR = 1.15
    const big: Open[] = [-2.65, 0, 2.65].map((s) => ({ c: m + s, w: 1.95, b: GR, t: 4.9, arch: true, kind: 'door', splay: 0.2, dep: 0.45 }))
    const os: Open[] = [...big, { c: m - 8.0, w: 2.3, b: GR, t: 5.0, arch: true, kind: 'door', splay: 0.2, dep: 0.45, ring: 0.72 }, { c: m + 8.4, w: 1.45, b: GR, t: 4.6, arch: true, kind: 'door', splay: 0.2, dep: 0.45, ring: 0.5 },
      ...(hi ? [-11.9, -5.9, -2.1, 1.6] : []).map((s) => ({ c: m + s, w: 1.0, b: 7.25, t: 7.7, splay: 0.06, dep: 0.35, cols: 2, rows: 1 })), ...[6.1, 8.4, 10.7].map((s) => ({ c: m + s, w: 0.62, b: 6.2, t: 7.5, splay: 0.08, dep: 0.3, rows: 2 }))]
    wall(f, rect(0, f.w, 0, EW), os)
    rust(f, 0, m - 4.25, 1.7, 7.85, 0.68, 2.5, os); rust(f, m + 4.25, f.w, 1.7, 7.85, 0.68, 2.5, os)
    console_(W, f, m, f.w, [[0, 7.95], [0.08, 8.0], [0.08, 8.16], [0.22, 8.28], [0.22, 8.5], [0, 8.52]])
    console_(W, f, m, f.w, [[0, 0], [0.08, 0], [0.08, 1.55], [0, 1.6]].map(([d, z]): XY => [d, z]).slice(0, hi ? 0 : 0) as XY[])
    for (const s of [-4.25, 4.25]) strip(Z, f, m + s - 0.07, m + s + 0.07, 0, 8.3, 0.14)
    plate(W, F[0], [[0, 0], [15, 0], [15, EW], [rx - x0, RZ], [0, EE]]); plate(W, F[2], [[0, 0], [15, 0], [15, EE], [x1 - rx, RZ], [0, EW]]); plate(W, F[3], rect(0, F[3].w, 5.5, EE))
    const S: XY[] = [[x0 - 0.35, EE - 0.16], [rx, RZ - 0.06], [x1 + 0.45, EW - 0.16], [x1 + 0.45, EW + 0.08], [rx, RZ + 0.2], [x0 - 0.35, EE + 0.08]], a = y0 - 0.3, b = y1 + 0.25
    S.forEach((s, i) => { const e = S[(i + 1) % 6]; quad(Z, [s[0], b, s[1]], [e[0], b, e[1]], [e[0], a, e[1]], [s[0], a, s[1]]) })
    for (const g of [[0, 1, 4, 5], [1, 2, 3, 4]]) { const v = g.map((i): V3 => [S[i][0], a, S[i][1]]); quad(Z, v[0], v[1], v[2], v[3]); const w = g.map((i): V3 => [S[i][0], b, S[i][1]]); quad(Z, w[3], w[2], w[1], w[0]) }
    if (hi) { script(R, f, m + 0.1, 5.95, 0.52, 0.14) }
  }
  /** "Schalterhalle" in the sign's brush script, as one-width strokes. */
  function script(p: Part, f: Facet, c: number, z: number, h: number, d: number) {
    const A: XY[][] = [], loop: XY[] = [[0.02, 0.1], [0.1, 1.35], [0.24, 1.75], [0.36, 1.6], [0.22, 0.9], [0.14, 0.2], [0.26, 0], [0.42, 0.12]]
    let x = 0; const put = (s: XY[], w: number) => { A.push(s.map(([a, b]): XY => [x + a + b * 0.22, b])); x += w }
    const cH: XY[] = [[0.42, 0.72], [0.26, 0.86], [0.06, 0.62], [0.06, 0.22], [0.22, 0], [0.46, 0.14]], a: XY[] = [[0.46, 0.8], [0.22, 0.88], [0.04, 0.5], [0.12, 0.06], [0.3, 0.1], [0.46, 0.8], [0.42, 0.2], [0.5, 0], [0.62, 0.12]], e: XY[] = [[0.06, 0.42], [0.36, 0.56], [0.34, 0.86], [0.14, 0.78], [0.05, 0.36], [0.2, 0], [0.48, 0.16]]
    const hh: XY[] = [[0.02, 0], [0.12, 1.35], [0.28, 1.75], [0.36, 1.55], [0.1, 0.3]], h2: XY[] = [[0.1, 0.4], [0.34, 0.86], [0.46, 0.7], [0.4, 0.14], [0.5, 0], [0.62, 0.12]], t: XY[] = [[0.22, 1.5], [0.08, 0.2], [0.2, 0], [0.38, 0.14]], r: XY[] = [[0.04, 0], [0.1, 0.84], [0.3, 0.72], [0.44, 0.84]]
    put([[0.95, 1.35], [0.8, 1.7], [0.4, 1.68], [0.24, 1.25], [0.5, 0.9], [0.72, 0.5], [0.5, 0.04], [0.06, 0.05], [-0.2, 0.35]], 0.92); put(cH, 0.5)
    const H2 = () => { A.push(hh.map(([u, v]): XY => [x + u + v * 0.22, v])); put(h2, 0.62) }
    H2(); put(a, 0.6); put(loop, 0.4); A.push([[x - 0.02, 1.0], [x + 0.7, 1.08]]); put(t, 0.38); put(e, 0.48); put(r, 0.46); H2(); put(a, 0.6); put(loop, 0.4); put(loop, 0.4); put(e, 0.5)
    for (const s of A) ribbon(p, f, s.map(([u, v]): XY => [c + (u - x / 2) * h * 1.12, z + v * h * 0.62]), 0.1, 0, d)
  }

  // ============================================================== the rear building (brewery)
  {
    const xa = -2.2, xb = 13.5, xc = 4.3, ya = 40.3, yb = 47.5, yc = 55, EV = 8.6, RZ = 9.55, STR = 5.1, GR = 1.0
    const q: XY[] = [[xa, ya], [xc, ya], [xc, yb], [xb, yb], [xb, yc], [xa, yc]], F = walls(q, true)
    const up = (c: number, w = 0.95): Open => ({ c, w, b: 5.95, t: 7.7, splay: 0.04, dep: 0.28, rows: 3 })
    const sets: Open[][] = [[], [], [], [up(2.5, 0.8), up(4.9, 0.8)], [1.9, 4.85, 7.8, 10.75, 13.3].map((d) => up(F[4].w - d + (d > 13 ? 0.5 : 0))), [1.7, 4.9, 8.1, 11.3].map((c) => up(c, 0.8))]
    sets[4].push({ c: F[4].w - 8.0, w: 2.7, b: GR, t: 4.3, arch: true, kind: 'blind', splay: 0.05, dep: 0.2, ring: 0.5 }); sets[5].push(...[1.4, 3.9, 6.4, 8.9, 11.4].map((c): Open => ({ c, w: 1.0, b: GR + 0.35, t: 4.05, arch: true, splay: 0.14, dep: 0.4, rows: 3, seg: hi ? 8 : 3 })))
    F.forEach((f, i) => {
      const gable = i === 3, out: Contour = gable ? [[0, 0], [f.w, 0], [f.w, EV], [f.w / 2 + 0.5, RZ - 0.05], [f.w / 2 - 0.5, RZ - 0.05], [0, EV]] : rect(0, f.w, 0, EV)
      wall(f, out, sets[i]); if (i >= 3) rust(f, 0, f.w, GR + 0.3, STR - 0.08, 0.68, 2.6, sets[i].filter((o) => o.b < 5))
      if (gable && hi) { sign(K, f, 'GOSEBRAUEREI', f.w / 2, 8.75, 0.34, 0.07) }
    })
    moulding(W, q, true, [[0, STR - 0.06], [0.12, STR + 0.02], [0.12, STR + 0.14], [0, STR + 0.2]], false, (i) => i >= 3); if (hi) moulding(W, q, true, [[0, 8.2], [0.1, 8.28], [0.1, 8.4], [0.24, 8.5], [0.24, 8.62], [0, 8.64]], false, (i) => i !== 3)
    if (hi) for (const y of [yb - 0.26, yc - 0.02]) block(W, xb + 0.06, xb + 0.26, y, y + 0.28, 8.18, 8.66) // the cornice's returns at the gable
    const xg = xb + 0.18, ym = (yb + yc) / 2, t = 8.68, o = 0.35
    // main range: ridge across, hipped at the eastern corner; the short arm falls from the east wall to the yard
    tri(Z, [xg, yc + o, t], [xa + 3.7, ym, RZ], [xg, ym, RZ]); tri(Z, [xg, yc + o, t], [xa - o, yc + o, t], [xa + 3.7, ym, RZ])
    quad(Z, [xc + o, yb - o, t], [xg, yb - o, t], [xg, ym, RZ], [xa + 3.7, ym, RZ])
    const xm = (xa + xc) / 2 + 0.45; quad(Z, [xc + o, ya - o, t], [xc + o, yb - o, t], [xa + 3.7, ym, RZ], [xm, ya - o, RZ]); quad(Z, [xa - o, yc + o, t], [xa - o, ya - o, t], [xm, ya - o, RZ], [xa + 3.7, ym, RZ]); tri(W, [xa - o, ya - o, t], [xc + o, ya - o, t], [xm, ya - o, RZ])
    const E: XY[] = [[xa - o, ya - o], [xc + o, ya - o], [xc + o, yb - o], [xg, yb - o], [xg, yc + o], [xa - o, yc + o]], lo: V3[] = E.map(([x, y]) => [x, y, t - 0.14]), hi_: V3[] = E.map(([x, y]) => [x, y, t]); Z.loft([lo, hi_]); for (const g of [[0, 1, 2, 5], [2, 3, 4, 5]]) quad(Z, lo[g[3]], lo[g[2]], lo[g[1]], lo[g[0]])
    tri(Z, [xg, yb - o, t], [xg, yc + o, t], [xg, ym, RZ]); block(W, 7.4, 8, 50.6, 51.2, 9, 10.6)
    // low passage to the ticket hall
    block(W, -2.0, 4.3, SOUTH - 0.1, ya + 0.1, 0, 5.6); roofSlab(Z, [[-2.3, SOUTH - 0.05, 6.1], [4.6, SOUTH - 0.05, 5.8], [4.6, ya + 0.05, 5.8], [-2.3, ya + 0.05, 6.1]] as V3[], 0.5)
  }

  const all = [W, R, D, G, Z, K]
  for (const p of all) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] += SHIFT[0]; p.pos[i + 2] -= SHIFT[1]; if (p.pos[i + 1] > 0.05) p.pos[i + 1] += LIFT }
  return { W, R, D, G, Z, K }
}

/** A shell or palmette as a fan-shaped outline about `c`, standing on `z`. */
function palmette(c: number, z: number, r: number, h: number, n = 7): Contour { return [[c - r * 0.55, z], [c + r * 0.55, z], ...range(n).map((i): XY => { const a = (Math.PI * (i + 0.15)) / (n - 0.7); return [c + r * Math.cos(a), z + h * 0.35 + h * 0.65 * Math.sin(a)] })] }
/** Turns an outline counter-clockwise. */
function orient(c: Contour): Contour { let a = 0; c.forEach((p, i) => { const q = c[(i + 1) % c.length]; a += p[0] * q[1] - q[0] * p[1] }); return a < 0 ? [...c].reverse() : c }
/** A box on a facet between two depths; `back` closes it behind too. */
function strip2(p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, back = false) { const c = rect(s0, s1, z0, z1); fill(p, f, c, d1); reveal(p, f, c, d0, c, d1); if (back) quad(p, f.at(s1, z0, d0), f.at(s0, z0, d0), f.at(s0, z1, d0), f.at(s1, z1, d0)) }
/** A bossed block: a flat face with sloped edges. */
function cushion(p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, o: number) {
  if (s1 - s0 < 0.12) return
  const b = Math.min(0.07, (s1 - s0) / 3), O = rect(s0, s1, z0, z1).map((v) => f.at(...v, 0)), I = rect(s0 + b, s1 - b, z0 + b, z1 - b).map((v) => f.at(...v, o)), n = f.n(0)
  const u: V3 = [-n[1], n[0], 0], N = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([h, v]): V3 => { const w: V3 = [n[0] + 0.75 * h * u[0], n[1] + 0.75 * h * u[1], 0.75 * v], l = Math.hypot(...w); return [w[0] / l, w[1] / l, w[2] / l] })
  tri(p, I[0], I[1], I[2], [n, n, n]); tri(p, I[0], I[2], I[3], [n, n, n])
  for (const i of range(4)) { const j = (i + 1) % 4; tri(p, O[i], O[j], I[j], [N[i], N[j], n]); tri(p, O[i], I[j], I[i], [N[i], n, n]) }
}

// ---------------------------------------------------------------- colours, from photos
/** The portico is floodlit from the square, the link by its own lamps. */
const lit = (p: V3, n: V3) => { const x = p[0] - SHIFT[0], y = p[1] - SHIFT[1]; if (x > -3.9) return x < 5.6 && y < -57.5 && n[1] < -0.3 ? 0.45 : 0; if (y > -56.9 || n[1] > 0.5) return 0; const k = n[1] < -0.4 ? 0.85 : Math.abs(n[0]) > 0.5 ? (y < -61.5 ? 0.5 : 0.25) : 0.3; return k * (p[2] > 16.7 ? 0.7 : 1) }
const parts = (g: ReturnType<typeof build>) => [
  { part: g.W, material: { ...finish('leipzig-cream-render', 0xf0e8d4), floodlight: lit } },
  { part: g.R, material: finish('leipzig-portico-red', 0xb75847) },
  { part: g.D, material: finish('leipzig-station-wood', 0x7d4a26) },
  { part: g.G, material: { ...PALETTE.window, color: 0x47525a } },
  { part: g.Z, material: finish('leipzig-station-zinc', 0x8f999e) },
  { part: g.K, material: finish('leipzig-station-iron', 0x46525a) },
]
if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-bayerischer-bahnhof.glb', 6495, 255e3], [true, 'leipzig-bayerischer-bahnhof.detail.glb', 39500, 1.55e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const g = build(hi), ps = parts(g), n = () => ps.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Bayerischer Bahnhof', ps, { license: 'CC0-1.0' }), t = n(), gone = draft ? 0 : cullHidden(ps, hi ? 0.12 : 0.15), t0 = n(), b0 = size().length
    if (!draft) closeUp(ps, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB of', (b0 / 1000).toFixed(0), ps.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
