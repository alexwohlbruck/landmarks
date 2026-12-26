/**
 * St. Cäcilien (Museum Schnütgen), Köln: a plain three-aisled Romanesque
 * basilica of about 1160 without a transept, with a great apse, a small apse at
 * the south aisle, a late Gothic sacristy of tuff and basalt in the north-east
 * and the walled-up west portal with Harald Naegeli's sprayed skeleton.
 *
 * Frame: x along the nave to the choir (east), y north, z up, in metres;
 * y = 0 of the model is 52.14 m above sea level, the lowest ground at the
 * walls (the sunken garden in the north). The ground rises to about 1.5 m in
 * the west, 1.3 m in the south and 1.4 m in the east; walls run down to 0 and
 * every ledge at the foot lies above the drawn terrain. No lift.
 *
 * Measured
 * - Outline, bays and window axes: OpenStreetMap and the plan of 1916.
 * - Roofs, from the surface model of Geobasis NRW: nave ridge 20.85, slope
 *   0.8; aisle roofs 8.0 to 10.35; choir ridge 19.24, slope 0.745; sacristy
 *   ridges 11.85 and 11.75; remains of the old wall in the garden 6.5.
 *
 * Estimated from photos
 * - Heights of windows, portals and round-arched friezes; the zones of the
 *   great apse (ledge 5.4, frieze 10 to 10.9, cornice 11 to 11.9, roof 15.05);
 *   the eave of the small apse; the colours.
 * - The south buttresses at x 7.6, -10.2 and -15.3 (those at 1.6 and -4.4 can
 *   be seen in the orthophoto).
 *
 * Invented or taken over
 * - Which stone of the sacristy and of the choir corners is basalt: only the
 *   pattern follows the photos, not each stone.
 * - The choir windows on the north side mirror the south side; the part of the
 *   north aisle wall behind the museum foyer is plain, as no photo shows it.
 *
 * Doubts and what is left out
 * - No ridge turret: none of the photos of 2016 to 2023, the orthophoto or the
 *   surface model shows one.
 * - The museum foyer and the Kulturquartier are separate buildings. The glass
 *   link that touches the north aisle belongs to the foyer. St. Peter stands
 *   apart.
 * - Left out: garden stairs, park walls and gates, gravestones, gutters, the
 *   finer relief of the portal of St. Cecilia. No floodlight, as no open night
 *   photo shows any.
 *
 * Sources
 * - Altstadt-Süd - St. Cecilia's Church - 20190920153255.jpg, Zerozille, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Altstadt-Süd_-_St._Cecilia's_Church_-_20190920153255.jpg
 * - Köln St Cäcilien Grundriss 1916.jpg, Provinzialverband der Rheinprovinz, Public domain: https://commons.wikimedia.org/wiki/File:Köln_St_Cäcilien_Grundriss_1916.jpg
 * - DKdm Stadt Köln Band6 Abt4 - 0217.jpg, Paul Clemen, Hugo Rathgens, Wilhelm Ewald, Public domain: https://commons.wikimedia.org/wiki/File:DKdm_Stadt_Köln_Band6_Abt4_-_0217.jpg
 * - Köln, St. Cäcilien (Außenansicht).jpg, Cmcmcm1, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Köln,_St._Cäcilien_(Außenansicht).jpg
 * - St. Cäcilien (Köln) (1).jpg, Chris06, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Cäcilien_(Köln)_(1).jpg
 * - St. Cäcilien (Köln) (2).jpg, Chris06, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Cäcilien_(Köln)_(2).jpg
 * - St. Cäcilien (Köln) (3).jpg, Chris06, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Cäcilien_(Köln)_(3).jpg
 * - St. Cäcilien (Köln) (7a).jpg, Chris06, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Cäcilien_(Köln)_(7a).jpg
 * - St. Cäcilien (Köln) (7b).jpg, Chris06, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Cäcilien_(Köln)_(7b).jpg
 * - St. Cäcilien (Köln) Juni 2019.jpg, Qwertzu111111, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Cäcilien_(Köln)_Juni_2019.jpg
 * - St. Cäcilien, Köln - Westseite-1151.jpg, Raimond Spekking, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Cäcilien,_Köln_-_Westseite-1151.jpg
 * - NRW, Cologne - St. Cacilien 01.jpg, Островский Александр, Киев, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:NRW,_Cologne_-_St._Cacilien_01.jpg
 * - NRW, Cologne - St. Cacilien 02.jpg, Островский Александр, Киев, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:NRW,_Cologne_-_St._Cacilien_02.jpg
 * - St. Cäcilien Köln - Totentanz - Harald Naegeli (7900-02).jpg, Raimond Spekking, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Cäcilien_Köln_-_Totentanz_-_Harald_Naegeli_(7900-02).jpg
 * - Digital surface and terrain models, LoD2 buildings and orthophotos of North Rhine-Westphalia, Geobasis NRW, dl-de/zero-2-0: https://www.opengeodata.nrw.de/produkte/geobasis/
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { backing, sink, win } from './cologne-st-gereon'

/** One straight wall from (x0, y0) to (x1, y1), its outside on the right. */
export const wall = (x0: number, y0: number, x1: number, y1: number): Facet => K.walls([[x0, y0], [x1, y1]])[0]
/** An opening of any outline: straight reveal, pane at the bottom. */
export const hole = (wallPart: Part, pane: Part, f: Facet, c: Contour, d: number, depth: number): Contour => { K.reveal(wallPart, f, c, d, c, d - depth); backing(pane, f, c, [], d - depth); return c }
/** The strip between two arches of the same foot (an archivolt with its jambs), as one outline. */
export const strip = (o: Contour, i: Contour): Contour => [o[0], i[0], ...i.slice(2).reverse(), i[1], o[1], ...o.slice(2)]
/** An arched strip standing off a wall from depth d0 to d1, closed all round. */
export function band(p: Part, f: Facet, o: Contour, i: Contour, d0: number, d1: number) { const c = strip(o, i); K.plate(p, f, c, [], d1); K.reveal(p, f, c, d0, c, d1) }
/** Only the head of such a strip: a ring over the springing. */
export function ring(p: Part, f: Facet, c: number, zs: number, r0: number, r1: number, d0: number, d1: number, seg: number) {
  const a = (r: number): Contour => Array.from({ length: seg + 1 }, (_, i): XY => { const t = (Math.PI * i) / seg; return [c + r * Math.cos(t), zs + r * Math.sin(t)] }), q: Contour = [...a(r1), ...a(r0).reverse()]
  K.plate(p, f, q, [], d1); K.reveal(p, f, q, d0, q, d1)
}
/** A buttress on a facet between s0 and s1: `prof` runs from the ground out and up to the wall, as [out, z]; open only at its back. */
export function buttress(p: Part, f: Facet, s0: number, s1: number, prof: XY[], d = 0) {
  const c: XY[] = [[0, 0], ...prof]
  for (let i = 1; i < c.length - 1; i++) {
    const [a, b] = [c[i], c[i + 1]]
    K.quad(p, f.at(s0, a[1], d + a[0]), f.at(s1, a[1], d + a[0]), f.at(s1, b[1], d + b[0]), f.at(s0, b[1], d + b[0]))
    K.tri(p, f.at(s1, 0, d), f.at(s1, b[1], d + b[0]), f.at(s1, a[1], d + a[0])); K.tri(p, f.at(s0, 0, d), f.at(s0, a[1], d + a[0]), f.at(s0, b[1], d + b[0]))
  }
}
/** A frieze of round arches on consoles that hangs in front of a (curved) wall; it runs on into the next facet. */
export function hang(p: Part, f: Facet, top: number, zs: number, zc: number, n: number, d: number, leg: number, seg: number) {
  const st = f.w / n, r = st / 2 - leg / 2, low: Contour = [[0, zc]]
  for (let i = 0; i < n; i++) { const m = (i + 0.5) * st; low.push([m - r, zc]); for (let k = 0; k <= seg; k++) { const t = Math.PI * (1 - k / seg); low.push([m + r * Math.cos(t), zs + r * Math.sin(t)]) } low.push([m + r, zc]) }
  low.push([f.w, zc])
  const t = Array.from({ length: (f.cuts ?? 1) + 1 }, (_, i): XY => [f.w * (1 - i / (f.cuts ?? 1)), top])
  K.plate(p, f, [...low, ...t], [], d)
  for (let i = 0; i < low.length - 1; i++) K.quad(p, f.at(...low[i], 0), f.at(...low[i + 1], 0), f.at(...low[i + 1], d), f.at(...low[i], d))
}
/** A small box on a facet. */
export const box = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) => K.bar(p, f, [s0, z0], [s1, z0], z1 - z0, d0, d1)

const YC = -0.55, XW = -23.1, XE = 13.3 // axis, west front and east end of the nave
const GW = 1.5, GS = 1.3, GN = 0.15 // the ground in the west, in the south and in the sunken garden in the north
const CY = -0.75, CX = 22.9 // axis and east wall of the choir

function build(hi: boolean) {
  const stone = new Part(), aged = new Part(), trim = new Part(), slate = new Part(), pale = new Part(), glass = new Part()
  const S = (n: number, low: number) => (hi ? n : low), w = { wall: stone, glass }
  const eaves = (z: number, o: number, h = 0.42): [number, number][] => (hi ? [[0, z - h], [o * 0.45, z - h * 0.75], [o * 0.45, z - h * 0.42], [o, z - h * 0.15], [o, z], [0, z]] : [[0, z - h], [o, z - h * 0.2], [o, z], [0, z]])
  const string = (z: number, o = 0.18): [number, number][] => (hi ? [[0, z - 0.16], [o, z - 0.06], [o, z + 0.06], [0, z + 0.2]] : [[0, z - 0.16], [o, z], [0, z + 0.18]])
  /** A window with a sloping splay; on the brown walls the pale stones round it stand a little out. */
  const light = (f: Facet, c: number, z0: number, zs: number, o: { w?: number; d?: number; on?: Part; frame?: boolean; splay?: number; seg?: number } = {}): Contour => {
    const wd = o.w ?? 0.95, sp = o.splay ?? 0.2, seg = o.seg ?? S(8, 3), d = o.d ?? 0
    if (o.frame && hi) band(stone, f, K.arch(c, wd + 2 * sp + 0.66, z0 - sp, zs, seg), K.arch(c, wd + 2 * sp + 0.02, z0 - sp, zs, seg), d, d + 0.07)
    const q = win(w, f, d, { c, w: hi ? wd : wd + sp, z0, zs, splay: hi ? sp : 0, depth: 0.4, seg })
    if (hi) { K.bar(slate, f, [c - 0.035, z0], [c + 0.035, z0], zs + wd / 2 - z0 - 0.03, d - 0.4, d - 0.33); for (const k of [0.3, 0.62, 0.94]) K.bar(slate, f, [c - wd / 2 + 0.01, z0 + (zs - z0) * k], [c + wd / 2 - 0.01, z0 + (zs - z0) * k], 0.07, d - 0.4, d - 0.33) }
    return q
  }

  // ---- the west front
  const R = 20.85, SL = 0.8, zn = (y: number) => R - SL * Math.abs(y - YC) // the top of the nave roof
  const an = (y: number) => 8.47 + 0.44 * (9.5 - y), as = (y: number) => 8.76 + 0.44 * (y + 10) // the tops of the aisle roofs
  {
    const f = wall(XW, 10.5, XW, -11.5), c = 11.05, a = 5.2, b = 16.9, H = 10.1, sy = (s: number) => 10.5 - s
    // the lower field with the portal
    const po = K.arch(c, 4.96, 1.95, 5.1, S(20, 8)), slits = [c - 4.55, c + 4.45].map((s) => hole(stone, slate, f, K.rect(s - 0.09, s + 0.09, 4.2, 5.65), -0.2, 0.35))
    K.plate(stone, f, K.rect(a, b, 0, H), [K.sink(stone, f, K.friezeField(6.05, 16.05, 1.88, 9.8, S(14, 10), { seg: S(6, 2), corbel: S(0.55, 0) }), 0, 0.2, [po, ...slits], stone, trim)])
    
    const rr = [2.48, 2.1, 1.62, 1.16], dd = [-0.2, -0.55, -0.9, -1.15], ar = (r: number) => K.arch(c, 2 * r, 1.95, 5.1, S(20, 8))
    for (let i = 0; i < 3; i++) { K.plate(trim, f, strip(ar(rr[i]), ar(rr[i + 1])), [], dd[i]); K.reveal(trim, f, ar(rr[i + 1]), dd[i], ar(rr[i + 1]), dd[i + 1]) }
    K.fill(stone, f, ar(rr[3]), dd[3]) // walled up with pale tuff
    if (hi) {
      band(trim, f, K.arch(c, 5.2, 5.1, 5.1, 20), K.arch(c, 4.5, 5.1, 5.1, 20), -0.2, 0.02) // the dark outer arch
      for (const [r, d] of [[1.92, -0.56], [1.44, -0.91]]) {
        for (const e of [-1, 1]) { const [x, y] = f.at(c + e * r, 0, d + 0.17); K.column(pale, x, y, 2.33, 4.75, 0.12, 8, 0, true) }
        ring(trim, f, c, 5.1, r - 0.15, r + 0.15, d, d + 0.2, 16) // the carved roll over the two columns
      }
      for (const e of [-1, 1]) { // imposts and the stepped basalt foot
        const q = (r0: number, r1: number, z0: number, z1: number, d0: number, d1: number, p: Part) => box(p, f, Math.min(c + e * r0, c + e * r1), Math.max(c + e * r0, c + e * r1), z0, z1, d0, d1)
        q(2.66, 2.02, 4.75, 5.1, -0.25, 0.08, trim); q(2.1, 1.55, 4.75, 5.1, -0.6, -0.3, trim); q(1.7, 1.08, 4.75, 5.1, -1.14, -0.65, trim)
        q(2.55, 2.03, 0, 2.35, -0.25, 0.1, slate); q(2.13, 1.55, 0, 2.35, -0.6, -0.27, slate); q(1.66, 1.1, 0, 2.35, -1.14, -0.6, slate)
      }
      // Harald Naegeli's sprayed skeleton
      const Z = 1.72, m = 0.02, l = (x0: number, z0: number, x1: number, z1: number, t = 0.045) => { const n = Math.hypot(x1 - x0, z1 - z0), u = (x1 - x0) / n, v = (z1 - z0) / n; K.bar(slate, f, [c + m + x0 + (v * t) / 2, Z + z0 - (u * t) / 2], [c + m + x1 + (v * t) / 2, Z + z1 - (u * t) / 2], t, dd[3], dd[3] + 0.06) }
      const skull: XY[] = [[-0.17, 2.08], [-0.16, 1.93], [-0.09, 1.88], [-0.08, 1.77], [0.09, 1.77], [0.1, 1.88], [0.17, 1.94], [0.17, 2.08], [0.08, 2.14], [-0.1, 2.14]]
      skull.forEach((p, i) => { const q = skull[(i + 1) % skull.length]; l(p[0], p[1], q[0], q[1]) })
      for (const e of [-1, 1]) { const s = c + m + e * 0.08; K.fill(slate, f, K.roundel(s, Z + 2.02, 0.05, 6), dd[3] + 0.06); K.reveal(slate, f, K.roundel(s, Z + 2.02, 0.05, 6), dd[3], K.roundel(s, Z + 2.02, 0.05, 6), dd[3] + 0.06) }
      l(0, 1.77, 0, 1.22); l(-0.22, 1.7, 0.24, 1.72); for (const [z, h] of [[1.6, 0.17], [1.5, 0.15], [1.4, 0.1]]) l(-h, z, h, z + 0.02, 0.035)
      l(0, 1.22, -0.13, 1.1); l(-0.13, 1.1, 0.02, 1.16); l(0, 1.22, 0.19, 1.08); l(0.19, 1.08, 0.02, 1.16)
      l(-0.22, 1.7, -0.54, 1.52); l(-0.54, 1.52, -0.98, 1.7); l(-0.98, 1.7, -1.06, 1.78, 0.035); l(-0.98, 1.7, -1.1, 1.68, 0.035)
      l(0.24, 1.72, 0.62, 1.48); l(0.62, 1.48, 1.0, 1.72); l(1.0, 1.72, 1.08, 1.8, 0.035); l(1.0, 1.72, 1.1, 1.68, 0.035)
      l(-0.1, 1.12, -0.56, 0.94); l(-0.56, 0.94, -0.36, 0.25); l(0.2, 1.1, 0.57, 0.67); l(0.57, 0.67, 0.6, 0.25)
    } else { box(slate, f, c - 2.55, c - 1.08, 0, 2.35, -1, 0.08); box(slate, f, c + 1.08, c + 2.55, 0, 2.35, -1, 0.08) }
    for (const [s0, s1] of [[a - 0.2, c - 2.55], [c + 2.55, b + 0.2]]) box(slate, f, s0, s1, 0, 2.3, -0.2, 0.2)
    for (const [s0, s1] of [[-0.12, a - 0.2], [b + 0.2, 22.12]]) box(slate, f, s0, s1, 0, GW + 0.2, -0.2, 0.12)
    // the gable
    const top = (s: number) => zn(sy(s)) - 0.12, wins = ([[-1.67, 1.2, 13.15, 0.78], [0, 1.6, 13.75, 1], [1.67, 1.2, 13.15, 0.78]] as const).map(([e, ww, zs, g]) => {
      const o = K.arch(c + e, ww, 10.55, zs, S(12, 4)), z0 = 11.4, i = K.arch(c + e, g, z0, zs - 0.1, S(12, 4)); hole(stone, glass, f, i, -0.62, 0.2)
      if (hi) { K.bar(slate, f, [c + e - 0.035, z0], [c + e + 0.035, z0], zs + g / 2 - z0 - 0.2, -0.82, -0.74); for (const k of [0.33, 0.7]) K.bar(slate, f, [c + e - g / 2 + 0.01, z0 + (zs - z0) * k], [c + e + g / 2 - 0.01, z0 + (zs - z0) * k], 0.07, -0.82, -0.74); box(trim, f, c + e - ww / 2 + 0.01, c + e + ww / 2 - 0.01, z0 - 0.2, z0 - 0.04, -0.62, -0.3); for (const q of ww > 1.5 ? [-0.5, 0, 0.5] : [-0.3, 0.3]) box(pale, f, c + e + q * 0.9 - 0.07, c + e + q * 0.9 + 0.07, 10.55, z0 - 0.2, -0.62, -0.36) }
      return K.sink(stone, f, o, -0.2, 0.42, [i], stone, trim)
    })
    if (hi) for (const e of [-2.42, -0.94, 0.94, 2.42]) { const [x, y] = f.at(c + e, 0, -0.06); K.column(pale, x, y, 10.5, Math.abs(e) > 2 ? 13.1 : 13.2, 0.12, 8, 0, true) }
    const O = K.roundel(c, 16.95, 0.52, S(16, 8)); hole(trim, glass, f, O, -0.2, 0.4)
    if (hi) { const q = K.roundel(c, 16.95, 0.72, 16); K.plate(trim, f, q, [O], -0.04); K.reveal(trim, f, q, -0.2, q, -0.04); K.reveal(trim, f, O, -0.04, O, -0.2); box(trim, f, c - 0.05, c + 0.05, 16.45, 17.45, -0.54, -0.44); box(trim, f, c - 0.5, c + 0.5, 16.9, 17, -0.54, -0.45) }
    K.plate(aged, f, [[a, H], [b, H], [b, top(b)], [c, top(c)], [a, top(a)]], [K.sink(aged, f, K.friezeField(6.05, 16.05, 10.32, 0, S(14, 10), { seg: S(6, 2), corbel: S(0.55, 0), rake: (s) => zn(sy(s)) - 0.95 }), 0, 0.2, [...wins, O], aged, trim)])
    K.moulding(trim, [[XW, 5.3], [XW, -6.4]], false, string(H + 0.12, 0.2))
    K.gableCoping(trim, f, c, 6.02, zn(YC + 6.02) - 0.1, R - 0.1, 0.42, 0.22)
    // the fronts of the aisles
    for (const m of [1, -1]) {
      const zt = (s: number) => (m > 0 ? an(sy(s)) : as(sy(s))) - 0.1, s0 = m > 0 ? 0 : b, s1 = m > 0 ? a : 22, i0 = m > 0 ? 0.75 : b + 0.35, i1 = m > 0 ? a - 0.35 : 21.25, cc = m > 0 ? 3.05 : 19.15
      const o = K.arch(cc, 1.36, 3.9, 5.45, S(10, 4)), i = K.arch(cc + m * 0.0, 0.78, 3.95, 5.4, S(10, 4)); hole(stone, glass, f, i, -0.5, 0.18)
      if (hi) { for (const e of [-1, 1]) { const [x, y] = f.at(cc + e * 0.56, 0, -0.26); K.column(pale, x, y, 3.92, 5.42, 0.1, 8, 0, true) } box(slate, f, cc - 0.035, cc + 0.035, 3.95, 5.75, -0.68, -0.6); for (const z of [4.4, 4.85, 5.3]) box(slate, f, cc - 0.38, cc + 0.38, z, z + 0.07, -0.68, -0.6); box(trim, f, cc - 0.78, cc + 0.78, 3.74, 3.9, -0.2, 0.02) }
      K.plate(stone, f, [[s0, 0], [s1, 0], [s1, zt(s1)], [s0, zt(s0)]], [K.sink(stone, f, K.friezeField(i0, i1, GW + 0.4, 0, S(6, 4), { seg: S(6, 2), corbel: S(0.55, 0), rake: (s) => zt(s) - 0.62 }), 0, 0.2, [K.sink(stone, f, o, -0.2, 0.3, [i], stone, trim)], stone, trim)])
      const p0: XY = m > 0 ? [-0.34, zt(-0.34) - 0.34] : [b, zt(b) - 0.34], p1: XY = m > 0 ? [a, zt(a) - 0.34] : [22.34, zt(22.34) - 0.34]; K.bar(trim, f, p0, p1, 0.34, 0, 0.22)
    }
  }

  // ---- the nave: clerestory in seven fields on each side, and the roof
  const bays = [-17.5, -12.05, -6.65, -1.2, 4.25, 9.85], edge = [-22.75, -20.25, -14.8, -9.35, -3.9, 1.5, 7.05, 12.95], NT = 16
  for (const m of [1, -1]) {
    const y = m > 0 ? 5.3 : -6.4, f = m > 0 ? wall(XE, y, XW, y) : wall(XW, y, XE, y), s = (x: number) => (m > 0 ? XE - x : x - XW), F: Contour[] = []
    for (let i = 0; i < 7; i++) {
      const a = s(edge[i] + (i ? 0.28 : 0)), b = s(edge[i + 1] - (i < 6 ? 0.28 : 0)), [s0, s1] = a < b ? [a, b] : [b, a]
      F.push(K.sink(stone, f, K.friezeField(s0, s1, 10.75, 15.4, i ? S(5, 5) : 2, { seg: S(5, 2), corbel: S(0.6, 0) }), 0, 0.18, i ? [light(f, s(bays[i - 1]), 11.6, 13.85, { d: -0.18 })] : [], stone, trim))
    }
    K.plate(stone, f, K.rect(0, f.w, 9.3, NT), F)
    K.moulding(trim, m > 0 ? [[XE, y], [XW, y]] : [[XW, y], [XE, y]], false, eaves(NT, 0.26, 0.4))
  }
  K.gableRoof(slate, XW - 0.32, XE + 0.2, YC - 6.2, YC + 6.2, R - 0.2 - SL * 6.2, R - 0.2, 'x', 0.2)
  for (const x of bays) for (const m of [1, -1]) { // six small triangular vents on each slope
    const y = YC + m * 2.75, z = zn(y), a: V3 = [x - 0.42 * m, y, z - 0.05], b: V3 = [x + 0.42 * m, y, z - 0.05], t: V3 = [x, y, z + 0.5], e: V3 = [x, y - m * 0.72, z + 0.53]
    K.tri(slate, b, a, t); K.tri(slate, a, e, t); K.tri(slate, e, b, t)
  }
  { const f = wall(XE, -6.4, XE, 5.3), c = 5.85, t = (d: number) => R - SL * d - 0.12; K.plate(stone, f, [[0, 8], [11.7, 8], [11.7, t(5.85)], [c, t(0)], [0, t(5.85)]]); K.gableCoping(trim, f, c, 6.02, t(6.02) + 0.02, R - 0.1, 0.3, 0.12) }

  // ---- the aisles
  const AT = 7.85
  {
    const f = wall(XE, 10.5, XW, 10.5), s = (x: number) => XE - x, c = s(4.55), H: Contour[] = []
    for (const x of [9.95, -2.15, -6.75]) H.push(light(f, s(x), 4.05, 5.85, { frame: true }))
    // the portal to the garden: door, lintel and the relief of St. Cecilia
    const o = K.arch(c, 2.36, 0.12, 4.25, S(12, 6)), door = K.rect(c - 0.93, c + 0.93, GN + 0.05, 3.58)
    K.plate(trim, f, o, [hole(trim, slate, f, door, -0.45, 0.3)], -0.45); K.reveal(trim, f, o, 0, o, -0.45); H.push(o)
    band(trim, f, K.arch(c, 3.14, 0, 4.25, S(12, 6)), K.arch(c, 2.36, 0, 4.25, S(12, 6)), 0, 0.12)
    if (hi) {
      box(aged, f, c - 1.17, c + 1.17, 3.6, 4.22, -0.45, -0.3); box(slate, f, c - 0.03, c + 0.03, GN + 0.05, 3.57, -0.75, -0.68)
      const t = K.arch(c, 2.2, 4.26, 4.3, 12); K.plate(pale, f, t, [], -0.38); K.reveal(pale, f, t, -0.45, t, -0.38)
      const fig = (e: number, h: number, wd: number, lean: number) => { const q: Contour = [[c + e - wd / 2, 4.3], [c + e + wd / 2, 4.3], [c + e + wd * 0.34 + lean, 4.3 + h * 0.66], [c + e - wd * 0.34 + lean, 4.3 + h * 0.66]]; K.fill(pale, f, q, -0.26); K.reveal(pale, f, q, -0.38, q, -0.26); const k = K.roundel(c + e + lean, 4.3 + h * 0.84, h * 0.17, 8); K.fill(pale, f, k, -0.24); K.reveal(pale, f, k, -0.38, k, -0.24) }
      fig(0, 0.72, 0.42, 0); fig(-0.62, 0.66, 0.44, 0.06); fig(0.62, 0.66, 0.44, -0.06)
      const a = K.roundel(c, 5.18, 0.13, 8); K.fill(pale, f, a, -0.27); K.reveal(pale, f, a, -0.38, a, -0.27) // the angel over her
    }
    K.plate(aged, f, K.rect(0, s(-15), 0, AT), H); K.plain(stone, { ...f, w: f.w - s(-15), at: (u, z, d) => f.at(u + s(-15), z, d), r: () => f.w - s(-15) }, 0, AT)
    K.moulding(trim, [[XE - 0.1, 10.5], [XW, 10.5]], false, eaves(AT, 0.24))
    K.roofSlab(slate, [[XW - 0.32, 5.2, an(5.2)], [XE - 0.08, 5.2, an(5.2)], [XE - 0.08, 10.86, an(10.86)], [XW - 0.32, 10.86, an(10.86)]], 0.18)
    // what is left of the old wall in the garden, with its arch
    const x0 = -0.95, x1 = 0.2, y1 = 15.2, A = K.arch(0, 2, 0, 3.35, S(12, 5))
    for (const e of [0, 1]) {
      const g = e ? wall(x1, 10.5, x1, y1) : wall(x0, y1, x0, 10.5), q = e ? 1.75 : g.w - 1.75, B = A.map(([a, b]): XY => [a + q, b])
      K.plate(aged, g, [[0, 0], B[0], ...B.slice(2).reverse(), B[1], [g.w, 0], [g.w, 6.2], [0, 6.2]]); if (e) K.reveal(aged, g, B, 0, B, x0 - x1, false)
      if (hi) ring(trim, g, q, 3.35, 1, 1.34, 0, 0.07, 12)
    }
    K.plain(aged, wall(x1, y1, x0, y1), 0, 6.2)
    const run: XY[] = [[x1, 10.5], [x1, y1], [x0, y1], [x0, 10.5]]; K.moulding(aged, run, false, hi ? [[0, 5.75], [0.1, 5.8], [0.1, 5.95], [0.24, 6], [0.24, 6.2], [0, 6.2]] : [[0, 5.8], [0.24, 6], [0.24, 6.2], [0, 6.2]])
    if (hi) K.moulding(aged, run, false, [[0, 4.95], [0.08, 5], [0.08, 5.1], [0, 5.15]])
    K.roofSlab(slate, [[x0 - 0.34, 10.45, 6.42], [x1 + 0.34, 10.45, 6.42], [x1 + 0.34, y1 + 0.34, 6.36], [x0 - 0.34, y1 + 0.34, 6.36]], 0.2)
  }
  {
    const f = wall(XW, -11.5, XE, -11.5), s = (x: number) => x - XW, c = s(4.7), H: Contour[] = []
    for (const x of [9.65, -2.15, -6.8]) H.push(light(f, s(x), 3.8, 5.75, { frame: true }))
    const o = K.arch(c, 2.1, 1.62, 3.55, S(12, 5)); K.reveal(trim, f, o, 0, o, -0.22); K.fill(stone, f, o, -0.22); H.push(o)
    if (hi) band(trim, f, K.arch(c, 2.7, 1.1, 3.55, 12), K.arch(c, 2.1, 1.1, 3.55, 12), 0, 0.1)
    K.plate(aged, f, K.rect(s(-15), f.w, 0, AT), H)
    const d = K.rect(s(-18.2) - 0.48, s(-18.2) + 0.48, GS + 0.1, 3.5); K.plate(stone, f, K.rect(0, s(-15), 0, AT), [hole(stone, slate, f, d, 0, 0.25)])
    if (hi) { box(pale, f, d[0][0] - 0.2, d[1][0] + 0.2, 3.5, 3.78, 0, 0.08); for (const e of [d[0][0] - 0.2, d[1][0]]) box(pale, f, e, e + 0.2, 1.42, 3.5, 0, 0.06) }
    for (const x of [7.6, 1.6, -4.4, -10.2, -15.3]) buttress(stone, f, s(x) - 0.42, s(x) + 0.42, [[1.45, 0], [1.28, GS], [0, 6.9]])
    box(slate, f, s(8.4), f.w + 0.12, 0, 1.95, -0.1, 0.12); box(slate, f, -0.12, s(-15.8), 0, GS + 0.2, -0.1, 0.12)
    K.moulding(trim, [[XW, -11.5], [XE, -11.5]], false, eaves(AT, 0.24))
    K.roofSlab(slate, [[XW - 0.32, -11.86, as(-11.86)], [XE + 0.25, -11.86, as(-11.86)], [XE + 0.25, -6.3, as(-6.3)], [XW - 0.32, -6.3, as(-6.3)]], 0.18)
    const g = wall(XE, -11.5, XE, -5.9), t = (q: number) => as(-11.5 + q) - 0.1; K.plate(aged, g, [[0, 0], [5.6, 0], [5.6, 8], [5.1, 8], [5.1, t(5.1)], [0, t(0)]])
    // the small apse
    const r = 2.6, yc = -8.95, cuts = S(4, 2), A = K.arc(XE, yc, r, -90, 90, 3 * cuts)
    for (let i = 0; i < 3; i++) { const q = K.curve(XE, yc, r, -90 + i * 60, -30 + i * 60, cuts); K.plate(stone, q, K.whole(q, 0, 6.3), i === 1 ? [light(q, q.w / 2, 3.55, 4.9, { w: 0.85, seg: S(8, 4) })] : []) }
    K.moulding(slate, A, false, [[0.12, 0], [0.12, 1.92], [0, 1.98]], true); K.moulding(trim, A, false, eaves(6.3, 0.26, 0.4), true)
    K.coneRoof(slate, K.arc(XE, yc, r + 0.38, -90, 90, 3 * cuts).map(([a, b]): V3 => [a, b, 6.32]), [XE, yc, 8.2], { round: true, floor: true })
  }

  // ---- the choir
  const CT = 15.2, CR = 19.24, cz = (d: number) => CR - 0.745 * d
  for (const m of [1, -1]) {
    const y = CY + m * 5.15, f = m > 0 ? wall(CX, y, XE, y) : wall(XE, y, CX, y), s = (x: number) => (m > 0 ? CX - x : x - XE), a = s(13.75), b = s(21.68)
    K.plate(stone, f, K.rect(0, f.w, m > 0 ? 4 : 0, CT), [K.sink(stone, f, K.friezeField(Math.min(a, b), Math.max(a, b), 9.9, 14.65, S(8, 8), { seg: S(5, 2), corbel: S(0.6, 0) }), 0, 0.18, [17.7, 20.2].map((x) => light(f, s(x), 10.7, 12.75, { d: -0.18 })), stone, trim)])
    K.moulding(trim, m > 0 ? [[CX, y], [XE - 0.2, y]] : [[XE - 0.2, y], [CX, y]], false, eaves(CT, 0.26, 0.4))
  }
  K.gableRoof(slate, XE - 0.1, CX + 0.3, CY - 5.5, CY + 5.5, cz(5.5) - 0.2, CR - 0.2, 'x', 0.2)
  {
    const f = wall(CX, CY - 5.15, CX, CY + 5.15), c = 5.15, t = (d: number) => cz(d) - 0.12
    K.plate(stone, f, [[0, 0], [2 * c, 0], [2 * c, t(c)], [c, t(0)], [0, t(c)]], hi ? [hole(stone, slate, f, K.rect(c - 0.16, c + 0.16, 18.15, 18.35), 0, 0.3)] : [])
    K.bar(trim, f, [0, CT - 0.06], [2 * c, CT - 0.06], 0.2, 0, 0.14); K.gableCoping(trim, f, c, 5.36, cz(5.36) - 0.1, CR - 0.1, 0.32, 0.2)
  }
  /** The banded remains of older walls at the corners: courses of basalt and tuff, each a little further back. */
  const courses = (x0: number, x1: number, y: number, m: number, z1: number, out: (z: number) => number, h: number) => {
    for (let z = 0, k = 0; z < z1 - 0.01; k++) { const n = k ? z + h * (k % 2 ? 0.75 : 1.25) : 2, t = n > z1 - 0.35 ? z1 : n, o = out((z + t) / 2), z0 = z; z = t; K.block(k % 2 ? stone : slate, x0, x1, m > 0 ? y - 0.35 : y - o, m > 0 ? y + o : y + 0.35, z0, t) }
  }
  courses(21.85, 23.02, CY - 5.15, -1, 12.24, (z) => (z < 5 ? 1.5 : z < 7.6 ? 1.15 : z < 10 ? 0.85 : 0.55), S(0.51, 1.02))
  courses(22, 23.12, CY + 5.15, 1, 12.24, () => 0.5, S(0.51, 1.02))
  for (const [x0, x1, m, o] of [[21.85, 23.02, -1, 0.55], [22, 23.12, 1, 0.5]] as const) { const y = CY + m * 5.15; K.block(slate, x0 - 0.06, x1 + 0.06, m > 0 ? y - 0.1 : y - o - 0.08, m > 0 ? y + o + 0.08 : y + 0.1, 12.1, 12.95, 0.6, m > 0 ? 'n' : 's') }

  // ---- the great apse
  {
    const r = 4.7, q = 4.5, n = 7, da = 180 / n, cuts = S(4, 2), P = (rr: number) => K.arc(CX, CY, rr, -90, 90, n * cuts)
    for (let i = 0; i < n; i++) {
      const a0 = -90 + i * da, b = K.curve(CX, CY, r, a0, a0 + da, cuts), u = K.curve(CX, CY, q, a0, a0 + da, cuts), c = u.w / 2
      K.plate(aged, b, K.whole(b, 0, 5.4), i === 3 ? [K.sink(aged, b, K.roundel(b.w / 2, 3.95, 0.42, S(12, 8)), 0, 0.2)] : [])
      if (i === 3 && hi) { const R0 = K.roundel(b.w / 2, 3.95, 0.42, 12), R1 = K.roundel(b.w / 2, 3.95, 0.6, 12); K.plate(trim, b, R1, [R0], 0.07); K.reveal(trim, b, R1, 0, R1, 0.07); K.reveal(trim, b, R0, 0.07, R0, 0) }
      const o = K.arch(c, 1.58, 5.55, 8.15, S(12, 4)), lit = i % 2 === 1
      K.plate(stone, u, K.whole(u, 5.3, 11), [sink(stone, u, o, 0, 0.24, lit ? [win(w, u, -0.24, { c, w: hi ? 1.14 : 1.3, z0: 5.95, zs: 8.05, splay: hi ? 0.16 : 0, depth: 0.3, seg: S(10, 4) })] : [], stone, trim)])
      if (lit && hi) { box(slate, u, c - 0.035, c + 0.035, 5.95, 8.55, -0.55, -0.46); for (const z of [6.5, 7.1, 7.7]) box(slate, u, c - 0.56, c + 0.56, z, z + 0.07, -0.55, -0.46) }
      if (hi) ring(trim, u, c, 8.15, 0.8, 0.94, 0, 0.08, 12)
      hang(stone, u, 11, S(10.28, 10.35), 10, 2, 0.16, S(0.24, 0.3), S(6, 2))
      if (hi) for (let k = 0; k < 2; k++) { const s = (k * u.w) / 2; if (i || k) box(slate, u, s - 0.1, s + 0.1, 9.86, 10, 0, 0.22) }
    }
    for (let i = 0; i <= n; i++) { const a = ((-90 + i * da + (i === 0 ? 2.6 : i === n ? -2.6 : 0)) * Math.PI) / 180, x = CX + (q + 0.1) * Math.cos(a), y = CY + (q + 0.1) * Math.sin(a); K.column(slate, x, y, 5.52, 8.18, 0.13, S(8, 4), a, hi) }
    K.moulding(trim, P(r), false, hi ? [[0, 5.12], [0.1, 5.16], [0.1, 5.28], [0.2, 5.34], [0.2, 5.46], [-0.4, 5.62]] : [[0, 5.12], [0.2, 5.32], [0.2, 5.46], [-0.4, 5.62]], true)
    K.moulding(stone, P(r), false, [[0.12, 0], [0.12, 2.15], [0, 2.25]], true)
    K.moulding(trim, P(q), false, hi ? [[0.16, 10.92], [0.26, 10.98], [0.26, 11.12], [0.16, 11.18], [0.16, 11.3], [0.34, 11.45], [0.34, 11.6], [0.52, 11.74], [0.52, 11.9], [0, 11.9]] : [[0.16, 10.95], [0.3, 11.1], [0.52, 11.7], [0.52, 11.9], [0, 11.9]], true)
    K.coneRoof(slate, K.arc(CX, CY, q + 0.66, -90, 90, n * cuts).map(([a, b]): V3 => [a, b, 11.92]), [CX, CY, 15.05], { round: true, floor: true })
  }

  // ---- the late Gothic sacristy of tuff and basalt
  {
    const X1 = 23, Y1 = 11.5, T = 8.75
    const fn = wall(X1, Y1, XE, Y1), fe = wall(X1, CY + 5.15, X1, Y1), G = 1.25
    const gothic = (f: Facet, c: number): Contour => {
      const o = K.pointed(c, 1.95, 4.45, 6.6, 1.35, S(6, 3)), i = K.pointed(c, 1.6, 4.62, 6.6, 1.12, S(6, 3)); K.reveal(trim, f, o, 0, i, -0.38)
      if (hi) { // two lights under a fork
        const lw = 0.68, L = [-1, 1].map((e) => K.pointed(c + e * 0.4, lw, 4.7, 6.55, 0.55, 4)), e = K.roundel(c, 7.24, 0.17, 8); K.plate(trim, f, i, [...L, e], -0.38); for (const h of [...L, e]) K.reveal(trim, f, h, -0.38, h, -0.5); backing(glass, f, i, [], -0.5)
      } else { K.plate(glass, f, i, [], -0.38); K.bar(trim, f, [c - 0.06, 4.62], [c + 0.06, 4.62], 2.7, -0.38, -0.26) }
      return o
    }
    const nw = [X1 - 20.4, X1 - 16.3], ew = [7.9 - CY - 5.15]
    K.plate(stone, fn, K.rect(0, fn.w, 0, T), nw.map((c) => gothic(fn, c))); K.plate(stone, fe, K.rect(0, fe.w, 0, T), ew.map((c) => gothic(fe, c)))
    { const g = wall(XE, Y1, XE, 5.3); K.plate(stone, g, [[0, 0], [g.w, 0], [g.w, an(5.3) - 0.1], [Y1 - 8.9, T + 0.08], [0, T + 0.08]]) }
    K.moulding(trim, [[X1, CY + 5.7], [X1, Y1], [XE, Y1], [XE, 10.7]], false, eaves(T, 0.2, 0.35))
    // buttresses
    const sb = X1 - 18.35, prof: XY[] = [[0.8, 0], [0.8, 4.1], [0.62, 4.4], [0.62, 7], [0, 7.8]]; buttress(stone, fn, sb - 0.38, sb + 0.38, prof); buttress(stone, fn, fn.w - 0.72, fn.w, prof)
    // the dark stones: quoins and rows of boulders
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const rock = (f: Facet, s: number, z: number, a: number, b: number, square = false, d = 0) => {
      const q: Contour = square || !hi ? K.rect(s - a, s + a, z - b, z + b) : [[-1, -0.35], [-0.45, -1], [0.55, -0.95], [1, -0.2], [0.75, 0.8], [-0.6, 1]].map(([u, v]): XY => [s + u * a * (0.85 + 0.15 * rnd()), z + v * b * (0.85 + 0.15 * rnd())])
      K.fill(slate, f, q, d + 0.07); K.reveal(slate, f, q, d, q, d + 0.07)
    }
    const st = S(0.6, 1.1), rowsN: [number, number][] = [[sb - 0.55, sb + 0.55], [fn.w - 0.95, fn.w]]
    for (const [f, wins, no] of [[fn, nw, rowsN], [fe, ew, [[0, 0.75]]]] as [Facet, number[], [number, number][]][]) {
      for (let z = G + 0.35, k = 0; z < 8.15; z += st, k++) for (let s = 0.95 + (k % 2) * st * 0.6; s < f.w - 0.35; s += st * 1.2) {
        const a = st * (0.38 + 0.1 * rnd()), b = st * (0.3 + 0.07 * rnd()), x = s + (hi ? (rnd() - 0.5) * 0.12 : 0)
        if (no.some(([p, q]) => x + a > p && x - a < q) || x + a > f.w - 0.1 || wins.some((c) => Math.abs(x - c) < 1.02 + a && z + b > 4.35 && z - b < 6.6) || wins.some((c) => z + b > 6.6 && z - b < 8 && Math.abs(x - c) < 1.02 - (z + b - 6.6) * 0.4 + a) || (hi && rnd() < 0.1)) continue
        rock(f, x, z, a, b)
      }
    }
    for (let z = 1.72, k = 0; z < 8.2; z += S(0.52, 1.04), k++) { // the corner, long and short by turns
      const a = k % 2 ? 0.5 : 0.28, b = k % 2 ? 0.28 : 0.5, h = S(0.2, 0.4)
      if (k % 2 === 0 || hi) { rock(fn, a / 2 + 0.02, z, a / 2, h, true); rock(fe, fe.w - b / 2 - 0.02, z, b / 2, h, true) }
      if (z < 6.8 && k % 2 === 0) for (const c of [sb, fn.w - 0.36]) rock(fn, c, z, 0.3, h, true, z < 4 ? 0.8 : 0.62)
    }
    // two hipped roofs side by side
    const Ze = 8.9, roof = (x0: number, x1: number, zr: number) => {
      const c = (x0 + x1) / 2, y0 = 4.2, y1 = Y1 + 0.28, yh = 9.7, u = 0.15, a: V3 = [x0, y0, Ze], b: V3 = [x1, y0, Ze], d: V3 = [x1, y1, Ze], e: V3 = [x0, y1, Ze], r0: V3 = [c, y0, zr], r1: V3 = [c, yh, zr], lo = [a, b, d, e].map(([x, y, z]): V3 => [x, y, z - u])
      slate.loft([lo, [a, b, d, e]]); K.quad(slate, b, d, r1, r0); K.tri(slate, d, e, r1); K.quad(slate, e, a, r0, r1); K.quad(slate, lo[3], lo[2], lo[1], lo[0])
    }
    roof(13.02, 18.15, 11.85); roof(18.15, 23.28, 11.75)
  }

  return [
    { part: stone, material: finish('tuff-pale', 0xc6b89c) },
    { part: aged, material: finish('tuff-aged', 0xab9b80) },
    { part: trim, material: finish('sandstone-trim', 0xb39f7b) },
    { part: slate, material: finish('slate-and-basalt', 0x676c71) },
    { part: pale, material: finish('pale-stone', 0xd8d0be) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-caecilien.glb', 6300, 243e3], [true, 'cologne-st-caecilien.detail.glb', 38000, 1.5e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi).filter((p) => p.part.triangles), size = () => writeGlb('St. Cäcilien', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
