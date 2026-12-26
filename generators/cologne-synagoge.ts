/**
 * The synagogue on Rathenauplatz, Köln, built 1895 to 1899 to the design of
 * Schreiterer and Below, burnt out in 1938 and rebuilt 1957 to 1959: a gabled
 * front of sandstone with a great rose window behind an arcade of three
 * arches, a square crossing tower with four round turrets, four gables and a
 * pyramid roof under the Star of David, and two wings that come forward to
 * the street. All of it is joined and makes one model.
 *
 * Frame before turning: x to the right seen from the square, y away from it, z
 * up, in metres; the axis of the front lies at x = 0.45. y = 0 of the model
 * is 46.7 m above sea level, the lowest ground at the walls (behind). The
 * street in front lies 1.8 to 2.2 m higher, the lawn before the arcade at 3.4.
 *
 * Measured
 * - Outline: OpenStreetMap, the cadastral roofs of the LoD2 model and the
 *   surface model of Geobasis NRW.
 * - Roofs, from the surface model: eaves of the wings 19.3, ridges 22.6 to
 *   22.8, front and side arms 27.3, small towers 25.9, crossing tower eaves 31.9
 *   and tip 45.3, flat roof over the arcade 8.4, lean-to behind 16.1 to 19.9.
 * - Heights and widths of everything in the front, the corner turrets included: read from one frontal photo
 *   (7837) whose camera was solved from the surface model (most points within
 *   0.2 m, the inner edges of the wings within 0.6 m).
 *
 * Estimated from photos
 * - Fronts of the wings, scaled from photo 7836 between the known corners; walls
 *   of the wings to the court; depth of recesses; the colours.
 * - Inscription on the parapet (Zechariah 4,6): the wording is that of the
 *   photo, the letters are simplified strokes.
 *
 * Invented or taken over
 * - The other three sides of the crossing tower repeat the front. The surface
 *   model shows gables on all of them and high points at the rear corners,
 *   which are modelled as turrets like those in front.
 * - No open photo shows the back and the outer sides: walls there are plain, with
 *   outlines and heights from the surface model and OpenStreetMap only.
 * - The carving of the arches is a row of studs, the pattern in the glass is
 *   left out; masonry joints and pale single stones are left out.
 *
 * Only what is plainly visible from public ground in the photos is modelled.
 * No open photo shows the building lit at night, so only windows glow.
 *
 * Photos used (Wikimedia Commons)
 * - Raimond Spekking, CC BY-SA 4.0: Synagoge Roonstraße, Köln-7836.jpg, -7837.jpg,
 *   -7839.jpg
 * - KlausMiniwolf, CC BY-SA 4.0: 2022 Koeln Synagoge Roonstrasse.jpg
 * - Cmcmcm1, CC BY-SA 4.0: Köln, Synagoge Roonstraße (2).jpg
 * - Willy Horsch, CC BY-SA 3.0: Köln-SGK-Roonstraße-a-0029.JPG
 * - Factumquintus, CC BY-SA 3.0: Synagoge Koeln3.jpg, Synagoge Koeln5.jpg
 * - Willy Horsch (HOWI), CC BY 3.0:
 *   Synagoge-Roonstraße-Köln-Rundfenster-der-Frontfassade-003.JPG
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { backing } from './cologne-st-gereon'
import { band, box, hole, ring, wall } from './cologne-st-caecilien'
import { lobes } from './cologne-st-severin'

const C = 0.45 // the axis of front, crossing and roof
const TY = 1.1, TH = 7.5, TE = 31.9, TA = 45.3 // the crossing tower: its middle along y, half width, eaves, tip
const FY = -13.4, LY = -17.8, WY = -22.3 // the gabled front, the arcade before it, the fronts of the wings
const WL0 = -22.5, WL1 = -12.45, WR0 = 13.35, WR1 = 23.7 // the wings
const EZ = 19.25 // their eaves
const DECK = 8.4, LAWN = 3.4

/** The letters of the inscription, as strokes in a field 0.6 wide and 1 high. */
const GLYPH: Record<string, [number, number, number, number][]> = {
  'א': [[0.02, 1, 0.62, 0], [0.6, 1, 0.42, 0.42], [0.04, 0, 0.2, 0.62]],
  'ב': [[0, 1, 0.52, 1], [0.5, 1, 0.5, 0], [0, 0, 0.62, 0]],
  'ח': [[0, 1, 0.6, 1], [0.06, 1, 0.06, 0], [0.55, 1, 0.55, 0]],
  'ה': [[0, 1, 0.6, 1], [0.08, 0.62, 0.08, 0], [0.55, 1, 0.55, 0]],
  'י': [[0.02, 1, 0.24, 1], [0.2, 1, 0.2, 0.55]],
  'ו': [[0.02, 1, 0.24, 1], [0.2, 1, 0.2, 0]],
  'ל': [[0.05, 1.35, 0.05, 0.95], [0.05, 1, 0.5, 1], [0.48, 1, 0.18, 0]],
  'כ': [[0, 1, 0.52, 1], [0.5, 1, 0.5, 0], [0, 0, 0.5, 0]],
  'ם': [[0, 1, 0.58, 1], [0.54, 1, 0.54, 0], [0, 0, 0.58, 0], [0.05, 1, 0.05, 0]],
  'ר': [[0, 1, 0.52, 1], [0.5, 1, 0.5, 0]],
  'מ': [[0.02, 0, 0.16, 0.95], [0.1, 1, 0.56, 0.9], [0.55, 0.95, 0.55, 0], [0.24, 0, 0.56, 0]],
  'צ': [[0, 0, 0.6, 0], [0.04, 1, 0.56, 0.02], [0.56, 1, 0.34, 0.46]],
  'ת': [[0.02, 1, 0.58, 1], [0.55, 1, 0.55, 0], [0.13, 1, 0.13, 0], [-0.06, 0, 0.14, 0]],
  "'": [[0.1, 1, 0.02, 0.7]],
}
const TEXT = "לא בחיל ולא בכח כי אם ברוחי אמר ה' צבאות"

function build(hi: boolean) {
  const stone = new Part(), trim = new Part(), tile = new Part(), zinc = new Part(), green = new Part(), glass = new Part()
  const S = (n: number, low: number) => (hi ? n : low)
  const X = (e: number, d: number) => C + e * d // mirrored about the axis
  /** A box given by two distances from the axis on side e. */
  const mir = (p: Part, e: number, d0: number, d1: number, y0: number, y1: number, z0: number, z1: number) => K.block(p, Math.min(X(e, d0), X(e, d1)), Math.max(X(e, d0), X(e, d1)), y0, y1, z0, z1)
  /** A turned body. */
  const lathe = (p: Part, x: number, y: number, pr: XY[], n: number) => {
    const at = ([r, z]: XY, i: number): V3 => [x + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), y + r * Math.sin((2 * Math.PI * (i + 0.5)) / n), z]
    for (let k = 1; k < pr.length; k++) for (let i = 0; i < n; i++) { const a = at(pr[k - 1], i), b = at(pr[k - 1], i + 1), c = at(pr[k], i + 1), d = at(pr[k], i); if (pr[k - 1][0] < 1e-6) K.tri(p, a, c, d); else if (pr[k][0] < 1e-6) K.tri(p, a, b, c); else K.quad(p, a, b, c, d) }
  }
  /** A flat ring standing d0 to d1 off a facet. */
  const annulus = (p: Part, f: Facet, o: Contour, i: Contour, d0: number, d1: number) => { K.plate(p, f, o, [i], d1); K.reveal(p, f, o, d0, o, d1); K.reveal(p, f, i, d1, i, d0) }
  /** A small string course on a facet. */
  const course = (f: Facet, s0: number, s1: number, z0: number, z1: number, d: number, d0 = 0) => box(trim, f, s0, s1, z0, z1, d0 - 0.02, d0 + d)
  /** Three stepped arched lights with columns; blind ones have a back of stone. */
  const trip = (f: Facet, c: number, z0: number, o: { d?: number; w?: number; b?: number; mid?: number; side?: number; blind?: boolean; hood?: boolean } = {}): Contour[] => {
    const d = o.d ?? 0, w = o.w ?? 0.66, b = o.b ?? 0.98, mid = z0 + (o.mid ?? 2.2), side = z0 + (o.side ?? 1.6), dep = o.blind ? 0.24 : 0.34
    const L = [-1, 0, 1].map((e) => { const zs = (e ? side : mid) - w / 2, q = K.arch(c + e * b, w, z0, zs, S(8, 2)); K.reveal(trim, f, q, d, q, d - dep); backing(o.blind ? stone : glass, f, q, [], d - dep); if (hi && o.hood !== false) ring(trim, f, c + e * b, zs, w / 2 + 0.03, w / 2 + 0.17, d, d + 0.08, 8); if (hi && !o.blind) K.bar(trim, f, [c + e * b - w / 2 - 0.02, z0 + 0.8], [c + e * b + w / 2 + 0.02, z0 + 0.8], 0.06, d - dep, d - dep + 0.1); return q })
    if (hi) for (const e of [-1, 1]) { const [x, y] = f.at(c + (e * b) / 2, 0, d + 0.0); K.column(trim, x, y, z0, side - w / 2 + 0.12, 0.11, 8, 0, true) }
    if (hi) course(f, c - b - w / 2 - 0.25, c + b + w / 2 + 0.25, z0 - 0.17, z0 - 0.005, 0.14, d)
    return L
  }
  /** The large round-arched windows of the wings: two foiled lights and an eye under one arch. */
  const twin = (f: Facet, c: number, z0: number, o: { blind?: boolean; cut?: number; hood?: number } = {}): Contour => {
    if (!hi) { // from afar: glass behind one plate that is column and foiled head
      const zs = z0 + 1.8, b = o.cut ?? z0, q = K.arch(c, 2.6, b, zs, 6), h = zs + 0.15; K.reveal(trim, f, q, 0, q, -0.35); K.fill(o.blind ? stone : glass, f, q, -0.35)
      K.plate(trim, f, [[c - 0.13, b], [c + 0.13, b], [c + 0.13, h], [c + 1.28, h], ...q.slice(3, 8), [c - 1.28, h], [c - 0.13, h]], [], -0.12); return q
    }
    const r = 1.22, zs = z0 + 1.8, q: Contour = o.cut ? K.arch(c, 2 * r, o.cut, zs, S(14, 6)) : K.arch(c, 2 * r, z0, zs, S(14, 6)), d = -0.2, b = o.cut ?? z0, pane = o.blind ? stone : glass, H: Contour[] = []
    K.reveal(trim, f, q, 0, q, d)
    for (const e of [-1, 1]) { const cl = c + e * 0.52, a = K.arch(cl, 0.78, b + 0.02, zs - 0.05, S(8, 3)); H.push(a); K.reveal(trim, f, a, d, a, d - 0.22); backing(pane, f, a, [], d - 0.22); if (hi && !o.blind) K.bar(trim, f, [cl - 0.41, z0 + 1.0], [cl + 0.41, z0 + 1.0], 0.06, d - 0.22, d - 0.12) }
    if (hi) { const e = K.roundel(c, zs + 0.74, 0.21, 10); H.push(K.sink(trim, f, e, d, 0.14, [], pane)) }
    K.plate(trim, f, q, H, d)
    if (hi) {
      if (!o.cut) for (const s of [-1.1, 0, 1.1]) { const [x, y] = f.at(c + s, 0, s ? 0.0 : d + 0.02); K.column(trim, x, y, z0, zs + 0.1, s ? 0.13 : 0.12, 8, 0, true) }
      band(trim, f, K.arch(c, 2 * r + 0.62, zs - 0.02, zs, 14), K.arch(c, 2 * r + 0.06, zs - 0.02, zs, 14), 0, 0.12)
    }
    if (!o.cut) course(f, c - r - (o.hood ?? 0.35), c + r + (o.hood ?? 0.35), z0 - 0.2, z0 - 0.005, 0.18)
    return q
  }
  /** Plain square lights between stone posts. */
  const rects = (f: Facet, c: number, n: number, z0: number, z1: number, w = 0.62, pane = glass): Contour => {
    const p = 0.34, W = n * w + (n - 1) * p, q = K.rect(c - W / 2 - 0.12, c + W / 2 + 0.12, z0, z1); K.reveal(trim, f, q, 0, q, -0.3); backing(pane, f, q, [], -0.3)
    for (let i = 1; i < n; i++) { const s = c - W / 2 + i * w + (i - 0.5) * p; box(trim, f, s - p / 2, s + p / 2, z0, z1, -0.3, -0.05) }
    if (hi) { const o = K.rect(c - W / 2 - 0.3, c + W / 2 + 0.3, z0 - 0.02, z1 + 0.2), i = K.rect(c - W / 2 - 0.13, c + W / 2 + 0.13, z0 - 0.02, z1 + 0.01); annulus(trim, f, o, i, 0, 0.08) }
    if (hi) course(f, c - W / 2 - 0.35, c + W / 2 + 0.35, z0 - 0.16, z0 - 0.005, 0.14)
    return q
  }
  /** The upper zone of a wing wall: cornice at the eaves, moulded string under the top storey. */
  const crown = (f: Facet, a: number, b: number, ea = 0, eb = 0, pipe = -9) => { // ea, eb: it goes round the corner there; pipe: a downpipe in the way of the dentils
    const B = (z0: number, z1: number, d: number) => box(trim, f, a - ea * d, b + eb * d, z0, z1, -0.02, d)
    B(EZ - 0.5, EZ, 0.22); if (hi) B(EZ - 0.72, EZ - 0.5, 0.1); B(16.62, 16.92, 0.26); if (hi) B(16.3, 16.62, 0.14)
    if (hi) { const n = Math.round((b - a) / 0.3), w = (b - a) / n; for (let k = 0; k < n; k++) if (Math.abs(a + (k + 0.5) * w - pipe) > 0.24) box(trim, f, a + (k + 0.25) * w, a + (k + 0.75) * w, 16.42, 16.62, 0.14, 0.21) }
  }
  /** A wing wall: the top storey is of darker, evenly cut stone. */
  const skin = (f: Facet, H: Contour[]) => { const up = (c: Contour) => c[0][1] > 16.8; K.plate(stone, f, K.rect(0, f.w, 0, 16.8), H.filter((c) => !up(c))); K.plate(trim, f, K.rect(0, f.w, 16.8, EZ), H.filter(up)) }
  const plinth = (f: Facet, a: number, b: number, z: number) => { box(trim, f, a + 0.1, b - 0.1, LAWN - 0.4, z, -0.02, 0.1); box(tile, f, a, b, 0.06, LAWN - 0.15, -0.02, 0.22) }

  // ---- the wings
  {
    const f = wall(WL0, WY, WL1, WY), H: Contour[] = [], at = (x: number) => x - WL0
    for (const x of [-20.5, -15.65]) {
      H.push(rects(f, at(x), 3, 17.1, 18.45, 0.6), ...trip(f, at(x), 13.55), twin(f, at(x), 9.0))
      const c = at(Math.max(x, -20.3)), r = 1.42, zs = 5.45, z0 = 2.3, D = -1.1, o = K.arch(c, 2 * r + 0.5, z0, zs, S(18, 5)), i = K.arch(c, 2 * r, z0, zs, S(18, 5)) // the open porch
      K.reveal(trim, f, o, 0, o, -0.25); K.plate(trim, f, [o[0], i[0], ...i.slice(2).reverse(), i[1], o[1], ...o.slice(2)], [], -0.25); K.reveal(stone, f, i, -0.25, i, D); K.fill(tile, f, i, D); H.push(o)
      ring(trim, f, c, zs + 0.02, r + 0.3, 2.12, 0, 0.12, S(18, 6))
      if (hi) for (let k = 0; k < 17; k++) { const t = (Math.PI * (k + 0.5)) / 17, b = r + 0.13, p: Contour = [-1, 1].flatMap((e): XY[] => { const u = t + e * 0.045; return e < 0 ? [[c + (b - 0.09) * Math.cos(u), zs + (b - 0.09) * Math.sin(u)], [c + (b + 0.09) * Math.cos(u), zs + (b + 0.09) * Math.sin(u)]] : [[c + (b + 0.09) * Math.cos(u), zs + (b + 0.09) * Math.sin(u)], [c + (b - 0.09) * Math.cos(u), zs + (b - 0.09) * Math.sin(u)]] }); K.fill(trim, f, p, -0.17); K.reveal(trim, f, p, -0.25, p, -0.17) } // the carved roll
      for (const e of [-1, 1]) { box(trim, f, c + e * 1.8 - 0.36, c + e * 1.8 + 0.36, zs - 0.28, zs, -0.02, 0.16); if (hi) { const [x1, y1] = f.at(c + e * 1.55, 0, 0.0); K.column(trim, x1, y1, 3.3, zs - 0.28, 0.13, 8, 0, true) } }
      for (const [k, h] of (hi ? [2.5, 2.92, 3.3] : [2.5, 3.3]).entries()) box(tile, f, c - r + 0.001, c + r - 0.001, 0.06, h, -1.1, 0.1 - k * 0.38)
    }
    skin(f, H); crown(f, 0.07, f.w, 0, 1)
    for (const [a, b] of [[0.07, at(-20.3) - 1.76], [at(-20.3) + 1.76, at(-15.65) - 1.76], [at(-15.65) + 1.76, f.w - 0.05]]) plinth(f, a, b, 4.0)
  }
  {
    const f = wall(WR0, WY, WR1, WY), H: Contour[] = [], at = (x: number) => x - WR0
    for (const x of [15.65, 18.6, 21.75]) H.push(rects(f, at(x), 2, 17.1, 18.45, 0.68), rects(f, at(x), 2, 13.5, 15.2, 0.68), twin(f, at(x), 9.0, { hood: 0.2 }))
    { const c = at(16.85), r = 1.38, zs = 5.4, i = K.arch(c, 2 * r, 4.1, zs, S(18, 5)); H.push(hole(trim, glass, f, i, 0, 0.35)); ring(trim, f, c, zs, r + 0.02, r + 0.5, 0, 0.12, S(18, 6)); box(trim, f, c - 0.07, c + 0.07, 4.1, zs + r - 0.02, -0.36, -0.24); box(trim, f, c - r - 0.01, c + r + 0.01, zs - 0.06, zs + 0.06, -0.36, -0.22); course(f, c - r - 0.55, c + r + 0.55, 3.86, 4.09, 0.18); if (hi) for (const e of [-1, 1]) { const [x, y] = f.at(c + e * (r + 0.2), 0, 0.02); K.column(trim, x, y, 4.1, zs, 0.14, 8, 0, true); K.bar(trim, f, [c + e * 0.72 + 0.03, 4.1], [c + e * 0.72 + 0.03, zs + 1.15], 0.06, -0.36, -0.27) } }
    { const c = at(21.75), q = lobes(c, 6.55, 0.42, 0.31, 4, S(5, 2)); H.push(hole(trim, tile, f, q, 0, 0.3)); const g = K.arch(c, 2.3, 1.9, 4.1, S(14, 6)); H.push(hole(trim, tile, f, g, 0, 0.45)); if (hi) ring(trim, f, c, 4.1, 1.17, 1.6, 0, 0.1, 14); plinth(f, 0.05, c - 1.24, 4.0 - 0.15); plinth(f, c + 1.24, f.w - 0.07, 3.85) }
    skin(f, H); crown(f, 0, f.w - 0.07, 1, 0)
  }
  for (const e of [-1, 1]) { // their walls to the court
    const x = e < 0 ? WL1 : WR0, f = e < 0 ? wall(x, WY, x, -11.6) : wall(x, -11.6, x, WY), H: Contour[] = [], at = (y: number) => (e < 0 ? y - WY : -11.6 - y), blind = e < 0
    for (const y of [-19.4, -14.9]) {
      const c = at(y); if (e < 0) H.push(rects(f, c, 3, 17.1, 18.45, 0.6), ...trip(f, c, 13.55, { blind: true, w: 0.6, b: 0.9 })); else H.push(rects(f, c, 2, 17.1, 18.45, 0.68), rects(f, c, 2, 13.5, 15.2, 0.68))
      H.push(y < -17 ? twin(f, c, 9.0, { blind, hood: 0.28 }) : twin(f, c, 9.0, { blind, cut: 9.75 }))
    }
    if (e < 0) { const c = at(-19.5), q = K.arch(c, 1.25, 4.5, 5.9, S(10, 5)); H.push(hole(trim, tile, f, q, 0, 0.35)); if (hi) band(trim, f, K.arch(c, 1.85, 5.88, 5.9, 10), K.arch(c, 1.31, 5.88, 5.9, 10), 0, 0.1); course(f, c - 0.85, c + 0.85, 4.32, 4.49, 0.14) } else { const c = at(-18.9), q = K.arch(c, 0.85, 3.3, 5.6, S(8, 4)); H.push(hole(trim, trim, f, q, 0, 0.3)) }
    skin(f, H); crown(f, e < 0 ? 0.07 : 0.15, f.w - (e < 0 ? 0.15 : 0.07), 0, 0, at(-13.2) + (e < 0 ? -0.18 : 0.3)); box(trim, f, e < 0 ? 0.9 : 0.3, f.w - (e < 0 ? 0.3 : 0.9), 0.2, e < 0 ? 4 : 3.85, -0.02, 0.1)
    if (hi) { const s = at(-13.2) + (e < 0 ? -0.18 : 0.3), h = e < 0 ? 0.08 : 0.06; box(zinc, f, s - h, s + h, 9.2, 18.5, 0, 0.32) } // a downpipe
  }

  for (const [x, e] of [[WL1, 1], [WR0, -1]]) { K.block(tile, Math.min(x - e * 0.2, x + e * 0.22), Math.max(x - e * 0.2, x + e * 0.22), WY - 0.22, WY + 1, 0.06, LAWN - 0.15); K.block(trim, Math.min(x - e * 0.1, x + e * 0.12), Math.max(x - e * 0.1, x + e * 0.12), WY - 0.12, WY + 0.9, LAWN - 0.4, e > 0 ? 4 : 3.85) }

  // ---- the arcade
  {
    const f = wall(WL1, LY, WR0, LY), at = (x: number) => x - WL1, H: Contour[] = [], TOP = 9.2
    for (const dx of [-4.9, 0, 4.9]) {
      const c = at(C + 0.15 + dx), r = 1.46, zs = 5.75, q = K.arch(c, 2 * r, 3.0, zs, S(20, 7)); H.push(hole(trim, glass, f, q, 0, 0.45)); ring(trim, f, c, zs, r + 0.02, r + 0.42, 0, 0.14, S(20, 7))
      box(tile, f, c - r - 0.01, c + r + 0.01, 5.4, 5.56, -0.46, -0.3); for (const s of hi ? [-0.72, 0, 0.72] : [0]) box(tile, f, c + s - 0.06, c + s + 0.06, 3.0, zs + Math.sqrt(r * r - s * s) - 0.03, -0.46, -0.33)
      if (hi) { for (let k = 0; k < 19; k++) { const t = (Math.PI * (k + 0.5)) / 19, m = r + 0.52, p = K.roundel(c + m * Math.cos(t), zs + m * Math.sin(t), 0.1, 5); K.fill(trim, f, p, 0.09); K.reveal(trim, f, p, 0, p, 0.09) }
        for (const e of [-1, 1]) { const [x, y] = f.at(c + e * (r + 0.24), 0, 0.03); K.column(trim, x, y, 3.9, zs, 0.16, 8, 0, true); box(trim, f, c + e * (r + 0.24) - 0.22, c + e * (r + 0.24) + 0.22, 0, 3.9, -0.02, 0.26) } }
    }
    for (const e of [-1, 1]) H.push(...trip(f, at(X(e, 10.3)), 4.55, { mid: 2.7, side: 1.95, w: 0.72, b: 1.0 }))
    K.plate(stone, f, K.rect(0, f.w, 0, TOP), H)
    for (const dx of [-2.45, 2.45]) { const c = at(C + 0.15 + dx); box(trim, f, c - 0.32, c + 0.32, 0, 7.85, -0.02, 0.24); box(trim, f, c - 0.45, c + 0.45, 0, 4.1, -0.02, 0.4) }
    box(trim, f, 0, f.w, 7.85, 8.08, -0.02, 0.32); K.block(zinc, WL1, WR0, LY - 0.12, LY + 0.46, TOP, TOP + 0.12)
    for (const [a, b] of [[0, at(X(-1, 8.6))], [at(X(1, 8.6)), f.w]]) box(trim, f, a, b, 0.15, 4.05, -0.02, 0.12)
    if (hi) { let s = at(C + 0.15) + 6.7; const h = 0.47, z = 8.37, g = 0.085; for (const ch of TEXT) { if (ch === ' ') { s -= 0.26; continue } const G = GLYPH[ch], w = Math.max(...G.flatMap(([a, , b]) => [a, b])) * h + 0.13; s -= w; for (const [x0, y0, x1, y1] of G) { const a: XY = [s + x0 * h, z + y0 * h], b: XY = [s + x1 * h, z + y1 * h], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [((b[1] - a[1]) / l) * g / 2, (-(b[0] - a[0]) / l) * g / 2], t: XY = [((b[0] - a[0]) / l) * g / 2, ((b[1] - a[1]) / l) * g / 2]; const p: Contour = [[a[0] + n[0] - t[0], a[1] + n[1] - t[1]], [b[0] + n[0] + t[0], b[1] + n[1] + t[1]], [b[0] - n[0] + t[0], b[1] - n[1] + t[1]], [a[0] - n[0] - t[0], a[1] - n[1] - t[1]]]; K.fill(trim, f, p, 0.065); K.reveal(trim, f, p, 0, p, 0.065) } } }
    K.roofSlab(zinc, [[WL1 - 0.1, LY + 0.3, DECK], [WR0 + 0.1, LY + 0.3, DECK], [WR0 + 0.1, FY + 0.3, DECK + 0.1], [WL1 - 0.1, FY + 0.3, DECK + 0.1]], 0.3)
    { const b = wall(WR0, LY + 0.4, WL1, LY + 0.4); K.plain(stone, b, DECK - 0.2, TOP + 0.02) }
    // buttresses with sloping zinc caps, and the raking walls they send up to the front
    for (const e of [-1, 1]) {
      const d0 = 7.0, d1 = 8.68, xa = Math.min(X(e, d0), X(e, d1)), xb = Math.max(X(e, d0), X(e, d1))
      K.block(stone, xa, xb, LY - 0.42, LY + 1.2, 0, 10.05); for (const [z, y] of [[7.78, 8.15], [9.0, 9.42]]) K.block(trim, xa - 0.08, xb + 0.08, LY - 0.5, LY + 0.3, z, y)
      { const o = 0.14, q: V3[] = [[xa - o, LY - 0.56, 10.05], [xb + o, LY - 0.56, 10.05], [xb + o, LY + 1.35, 10.05], [xa - o, LY + 1.35, 10.05]], u = q.map(([x, y, z]): V3 => [x, y, z + 0.12]), a: V3 = [(xa + xb) / 2, LY + 0.45, 10.75]; zinc.loft([q, u]); K.quad(zinc, q[3], q[2], q[1], q[0]); for (let i = 0; i < 4; i++) K.tri(zinc, u[i], u[(i + 1) % 4], a) }
      const rake = (x0: number, x1: number, pr: XY[], cap: number) => { // a wall with the profile (y, z); its edge `cap` carries zinc
        const n = pr.length; const L = (x: number) => pr.map(([y, z]): V3 => [x, y, z]), a = L(x0), b = L(x1), fl = (x: number, m: number): Facet => ({ w: 1, round: false, l: () => 0, r: () => 1, n: () => [m, 0, 0], at: (s: number, z: number) => [x, m * s, z] }) as unknown as Facet
        K.fill(stone, fl(x1, 1), pr, 0); K.fill(stone, fl(x0, -1), pr.map(([y, z]): XY => [-y, z]).reverse(), 0)
        for (let i = 0; i < n; i++) K.quad(stone, b[i], a[i], a[(i + 1) % n], b[(i + 1) % n])
        const p = pr[cap], q = pr[(cap + 1) % n], o = 0.1, l = Math.hypot(q[0] - p[0], q[1] - p[1]), N: XY = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l], P = (x: number, v: XY, k: number): V3 => [x, v[0] + N[0] * k, v[1] + N[1] * k], xl = x0 - o, xr = x1 + o
        const r0 = [P(xl, p, -0.02), P(xr, p, -0.02), P(xr, p, 0.12), P(xl, p, 0.12)], r1 = [P(xl, q, -0.02), P(xr, q, -0.02), P(xr, q, 0.12), P(xl, q, 0.12)]
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; K.quad(zinc, r0[i], r0[j], r1[j], r1[i]) } K.quad(zinc, r0[3], r0[2], r0[1], r0[0]); K.quad(zinc, r1[0], r1[1], r1[2], r1[3])
      }
      // profile runs up the slope: outward normal of the edge (y0,z0)->(y1,z1) is up and to the street
      const m = (a: number, b: number): [number, number] => [Math.min(X(e, a), X(e, b)), Math.max(X(e, a), X(e, b))]
      rake(...m(7.35, 8.2), [[FY + 0.1, DECK], [FY + 0.1, 16.3], [LY + 0.9, 10.3], [LY + 0.9, DECK]].map(([y, z]): XY => [y, z]), 1)
      rake(...m(7.35, 8.3), [[LY - 0.3, 0], [LY - 0.3, 7.7], [LY - 0.95, 5.35], [LY - 0.95, 0]].map(([y, z]): XY => [y, z]), 1)
    }
  }
  // the raised lawn behind its wall of basalt
  K.block(tile, -10.9, WR0 - 0.02, WY + 0.1, LY - 0.15, 0.06, LAWN - 0.12); K.block(green, -10.55, WR0 + 0.15, WY + 0.45, LY + 0.1, LAWN - 0.3, LAWN + 0.06)
  K.block(tile, WL1 - 0.3, -10.85, WY + 3.4, LY + 0.2, 0.06, 3.0)

  // ---- the gabled front with the rose
  const G0 = 7.9, GA = 27.9, SLG = 1.02, rz = (d: number) => GA - Math.abs(d) * SLG
  {
    const f = wall(C - G0, FY, C + G0, FY), c = G0, RZ = 16.55, H: Contour[] = []
    const o = K.roundel(c, RZ, 4.05, S(48, 16)), i = K.roundel(c, RZ, 3.3, S(48, 16)); K.reveal(trim, f, o, 0, i, -0.32); if (hi) { annulus(trim, f, K.roundel(c, RZ, 4.35, 48), K.roundel(c, RZ, 4.07, 48), 0, 0.1); for (let k = 0; k < 48; k++) { const t = (2 * Math.PI * (k + 0.5)) / 48, p = K.roundel(c + 3.72 * Math.cos(t), RZ + 3.72 * Math.sin(t), 0.12, 4); K.fill(trim, f, p, -0.06); K.reveal(trim, f, p, -0.2, p, -0.06) } }
    H.push(o)
    const P: Contour[] = [], R = 2.42, r = 0.66, D = -0.32
    for (let k = 0; k < 10; k++) {
      const t = Math.PI / 2 + (k * Math.PI) / 5, u = (a: number, b: number): XY => [c + a * Math.cos(t) - b * Math.sin(t), RZ + a * Math.sin(t) + b * Math.cos(t)], n = S(10, 4)
      const q: Contour = [u(1.8, -0.37), ...Array.from({ length: n + 1 }, (_, j): XY => { const v = ((-128 + (256 * j) / n) * Math.PI) / 180; return u(R + r * Math.cos(v), r * Math.sin(v)) }), u(1.8, 0.37)]; P.push(q)
      if (hi) { const t2 = t + Math.PI / 10; P.push(K.roundel(c + 3.0 * Math.cos(t2), RZ + 3.0 * Math.sin(t2), 0.15, 8)) }
    }
    const m = lobes(c, RZ, 0.86, 0.36, S(10, 8), S(3, 1)); P.push(m); for (const q of P) { K.reveal(trim, f, q, D, q, D - 0.24); backing(glass, f, q, [], D - 0.24) }
    K.plate(trim, f, i, P, D); annulus(trim, f, K.roundel(c, RZ, 1.66, S(30, 8)), K.roundel(c, RZ, 1.34, S(30, 8)), D, D + 0.14)
    { // the hood over the rose with its corbels
      ring(trim, f, c, RZ + 0.35, 4.72, 4.98, 0, 0.18, S(28, 10)); for (const e of [-1, 1]) box(trim, f, c + e * 4.85 - 0.2, c + e * 4.85 + 0.2, RZ - 0.35, RZ + 0.35, -0.02, 0.24) }
    for (const e of [-1, 1]) { H.push(K.sink(trim, f, K.roundel(c + e * 5.05, 15.3, 0.45, S(14, 6)), 0, 0.2)); const n = K.arch(c + e * 5.05, 0.8, 11.35, 13.85, S(10, 3)); H.push(K.sink(trim, f, n, 0, 0.22)); if (hi) { annulus(trim, f, K.roundel(c + e * 5.05, 15.3, 0.62, 14), K.roundel(c + e * 5.05, 15.3, 0.47, 14), 0, 0.08); band(trim, f, K.arch(c + e * 5.05, 1.2, 11.35, 13.85, 10), K.arch(c + e * 5.05, 0.84, 11.35, 13.85, 10), 0, 0.08) } if (hi) course(f, c + e * 5.05 - 0.65, c + e * 5.05 + 0.65, 11.17, 11.34, 0.14) }
    for (const d of [-2.4, 0, 2.55]) { const q = K.rect(c + d - 0.27, c + d + 0.27, 11.25, 12.15); H.push(hole(trim, tile, f, q, 0, 0.35)); if (hi) course(f, c + d - 0.42, c + d + 0.42, 12.16, 12.36, 0.1) }
    { // five stepped lights under the gable
      const z0 = 22.9, ht = (s: number) => 25.7 - Math.abs(s) * 1.15, d = -0.4, q: Contour = [[c - 2.02, z0], [c + 2.02, z0], [c + 2.02, 23.5], [c, 25.75], [c - 2.02, 23.5]]; H.push(hole(trim, glass, f, q, 0, 0.4))
      for (const s of hi ? [-1.2, -0.42, 0.42, 1.2] : [-0.8, 0.8]) { const top = ht(s) - 0.1; if (hi) { const [x, y] = f.at(c + s, 0, -0.16); K.column(trim, x, y, z0, top - 0.55, 0.11, 8, 0, true) } box(trim, f, c + s - 0.15, c + s + 0.15, hi ? top - 0.55 : z0, top - 0.02, d, 0.05) }
      course(f, c - 2.2, c + 2.2, z0 - 0.2, z0 - 0.005, 0.16) }
    K.plate(stone, f, [[0, DECK - 0.2], [2 * G0, DECK - 0.2], [2 * G0, rz(G0) - 0.3], [c, GA - 0.3], [0, rz(G0) - 0.3]], H)
    box(trim, f, 0.85, 2 * G0 - 0.85, 10.7, 10.92, -0.02, 0.18)
    for (const e of [-1, 1]) { // corner strips with capitals
      const a = c + e * (G0 - 0.42); box(stone, f, a - 0.42, a + 0.42, DECK - 0.1, 18.55, -0.02, 0.14); K.block(trim, C - G0 + a - 0.62, C - G0 + a + 0.62, FY - 0.36, FY + 0.4, 18.55, 19.15)
      const g = e < 0 ? wall(X(-1, G0), -7, X(-1, G0), FY) : wall(X(1, G0), FY, X(1, G0), -7); K.plain(stone, g, DECK, 19.5)
      // the raking cornice
      const lo = 8.6
      const rib = (drop: number, h: number, to: number, d0: number, d1: number, back = false) => { // a rib along the slope, `drop` below its upper edge; the two halves meet in a mitre
        const z = (d: number) => GA - drop - d * SLG, v = h * Math.hypot(1, SLG), q: Contour = [[c, z(0) - v], [c + e * to, z(to) - v], [c + e * to, z(to)], [c, z(0)]], o = e > 0 ? q : [...q].reverse()
        K.fill(trim, f, o, d1); for (let i = 0; i < 4; i++) { const a = o[i], b = o[(i + 1) % 4]; if (a[0] === c && b[0] === c) continue; K.quad(trim, f.at(a[0], a[1], d0), f.at(b[0], b[1], d0), f.at(b[0], b[1], d1), f.at(a[0], a[1], d1)) }
        if (back) K.fill(trim, wall(C + G0, FY - d0, C - G0, FY - d0), o.map(([s, h]): XY => [2 * c - s, h]).reverse(), 0)
      }
      rib(0, 0.42, lo, -0.35, 0.42, true); if (hi) rib(0.55, 0.32, lo - 0.25, -0.05, 0.28); rib(hi ? 0.96 : 0.55, hi ? 0.3 : 0.6, 7.3, -0.02, 0.14)
      if (hi) for (let k = 0; k < 24; k++) { const d = 0.25 + k * 0.29; const z = rz(d) - 1.42; box(trim, f, c + e * d - 0.07, c + e * d + 0.07, z - 0.12, z + 0.16, -0.02, 0.09) }
    }
    K.gableRoof(tile, C - 8.18, C + 8.18, FY + 0.1, TY - TH + 0.3, rz(8.18) - 0.5, GA - 0.52, 'y', 0.2)
  }

  // ---- the bays between front and wings, each under a small tower
  for (const e of [-1, 1]) {
    const a = Math.min(X(e, G0), X(e, 12.95)), b = Math.max(X(e, G0), X(e, 12.95)), f = wall(a, -13.2, b, -13.2), w = f.w, c = e < 0 ? w - 2.45 : 2.45, H: Contour[] = []
    { const r = 1.72, zs = 12.75, o = K.arch(c, 2 * r, 11.35, zs, S(16, 7)); K.reveal(trim, f, o, 0, o, -0.2); K.plate(stone, f, o, trip(f, c, 11.45, { d: -0.2, w: 0.72, b: 0.96, mid: 2.55, side: 1.85 }), -0.2); if (hi) band(trim, f, K.arch(c, 2 * r + 0.55, zs - 0.02, zs, 16), K.arch(c, 2 * r + 0.05, zs - 0.02, zs, 16), 0, 0.12); H.push(o); course(f, 0, w, 11.05, 11.28, 0.16) }
    K.plate(stone, f, K.rect(0, w, DECK - 0.1, 15.3), H); course(f, 0, w, 14.95, 15.25, 0.2)
    const g = wall(a, -11.9, b, -11.9), sl = [-0.72, 0, 0.72].map((d) => hole(trim, tile, g, K.rect(c + d - 0.12, c + d + 0.12, 17.35, 18.25), 0, 0.3)); K.plate(stone, g, K.rect(0, w, 15.5, 19.1), sl); K.roofSlab(zinc, [[a - 0.05, -13.55, 15.3], [b + 0.05, -13.55, 15.3], [b + 0.05, -11.85, 16.9], [a - 0.05, -11.85, 16.9]], 0.14)
    box(trim, g, 0, w, 18.75, 19.1, -0.02, 0.2); K.block(zinc, a, b, -12.15, -8.38, 19.1, 19.32)
    // the tower
    const cx = X(e, 10.45), cy = -9.75, h = 1.72, q = K.walls([[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]], true)
    q.forEach((t, k) => { K.plate(stone, t, K.rect(0, 2 * h, 19.2, 21.75), k === 2 ? [] : (hi ? [[0.3, 0.98], [2 * h - 0.98, 2 * h - 0.3]] : [[0.3, 2 * h - 0.3]]).map(([a, b]) => hole(trim, tile, t, K.rect(a, b, 20.75, 21.45), 0, 0.3))); if (k !== 2) { box(stone, t, h - 0.66, h + 0.66, 19.2, 21.35, -0.02, 0.24); if (hi) box(tile, t, h - 0.1, h + 0.1, 19.95, 21.0, 0.2, 0.3); if (hi) box(zinc, t, h - 0.72, h + 0.72, 21.35, 21.45, -0.02, 0.3); if (hi) for (const s of [0.42, 2 * h - 0.42]) { box(stone, t, s - 0.42, s + 0.42, 19.2, 20.45, -0.02, 0.18); box(zinc, t, s - 0.45, s + 0.45, 20.45, 20.55, -0.02, 0.26) } } })
    const ee = q.map((t) => t.at(t.l(0.25), 21.9, 0.25)), el = ee.map(([x, y, z]): V3 => [x, y, z - 0.25]); zinc.loft([el, ee]); K.quad(zinc, el[3], el[2], el[1], el[0]); K.coneRoof(tile, ee, [cx, cy, 25.9], { closed: true }); lathe(zinc, cx, cy, [[0.09, 25.6], [0.05, 26.6], [0.14, 26.75], [0.14, 26.95], [0, 27.05]].slice(0, S(5, 2)) as XY[], S(6, 4))
  }

  // ---- the crossing tower
  {
    const sq = (h: number): XY[] => [[C - h, TY - h], [C + h, TY - h], [C + h, TY + h], [C - h, TY + h]], base = 8.3
    for (const f of K.walls(sq(base), true)) { K.plain(stone, f, 19, 25.4); box(trim, f, -0.2, f.w + 0.2, 25.1, 25.4, -0.02, 0.2) }
    { const lo = K.walls(sq(base), true).map((f) => f.at(f.l(0.2), 25.4, 0.2)), up = sq(TH - 0.1).map(([x, y]): V3 => [x, y, 26.15]); zinc.loft([lo, up]) }
    K.walls(sq(TH), true).forEach((f) => {
      const c = f.w / 2, H: Contour[] = []
      for (const e of [-1, 1]) for (const k of [0, 1, 2]) { const s = c + e * (3.1 + k * 1.36), q = K.arch(s, 0.8, 27.95, 29.25, S(8, 2)); H.push(q); K.reveal(trim, f, q, 0, q, -0.35); backing(glass, f, q, [], -0.35); if (hi) { ring(trim, f, s, 29.25, 0.44, 0.64, 0, 0.1, 8); box(trim, f, s - 0.42, s + 0.42, 29.0, 29.08, -0.36, -0.26); H.push(hole(trim, tile, f, K.rect(s - 0.42, s + 0.42, 26.55, 27.4), 0, 0.25)) } }
      if (hi) for (const e of [-1, 1]) for (const k of [-0.5, 0.5, 1.5, 2.5]) { const s = c + e * (3.1 + k * 1.36); if (k === -0.5) continue; const [x, y] = f.at(s, 0, 0.06); K.column(trim, x, y, 27.95, 29.2, 0.13, 8, 0, true) }
      K.plate(stone, f, K.rect(0, f.w, 25.9, TE), H); box(trim, f, 0.2, f.w - 0.2, 27.55, 27.82, -0.02, 0.18)
      box(trim, f, -0.1, f.w + 0.1, 31.15, 31.6, -0.02, 0.3); if (hi) for (let k = 0; k < 18; k++) { const s = 0.55 + (k * (f.w - 1.1)) / 17; if (Math.abs(s - c) > 2.6) box(trim, f, s - 0.12, s + 0.12, 30.8, 31.15, -0.02, 0.22) }
      { // the gable in the middle of each side
        const g = 2.3, d = 0.4, W = K.arch(c, 1.5, 28.1, 29.4, S(12, 3)), Q: Contour = [[c - g, 27.82], [c + g, 27.82], [c + g, 31.75], [c, 36.25], [c - g, 31.75]], L = (hi ? [-0.62, 0, 0.62] : [0]).map((s) => { const q = K.arch(c + s, 0.3, 32.1, s ? 32.75 : 33.4, S(5, 2)); return hole(trim, tile, f, q, d, 0.25) })
        H.length = 0; K.reveal(trim, f, W, d, W, d - 0.32); backing(glass, f, W, [], d - 0.32); if (hi) { band(trim, f, K.arch(c, 2.1, 28.1, 29.4, 12), K.arch(c, 1.56, 28.1, 29.4, 12), d, d + 0.1); box(trim, f, c - 0.05, c + 0.05, 28.1, 30.12, d - 0.33, d - 0.22); box(trim, f, c - 0.76, c + 0.76, 29.3, 29.4, d - 0.33, d - 0.22) }
        K.plate(stone, f, Q, [W, ...L], d); K.reveal(stone, f, Q, 0, Q, d); box(trim, f, c - g - 0.08, c + g + 0.08, 31.35, 31.65, d - 0.05, d + 0.12)
        if (hi) for (const e of [-1, 1]) for (let k = 0; k < 4; k++) { const s = c + e * (1.62 - k * 0.38), z = 32.15 + k * 0.72; box(trim, f, s - 0.16, s + 0.16, z, z + 0.3, d - 0.02, d + 0.09) } // stepped corbels under the rake
        const u = g + 0.22, z0 = 31.55, z1 = 36.4, p = (s: number, z: number, dd: number) => f.at(s, z, dd), t = 0.14, back = -4.2
        for (const e of [-1, 1]) { const q = [p(c + e * u, z0, d + 0.2), p(c, z1, d + 0.2), p(c, z1, back), p(c + e * u, z0, back)], l = q.map(([x, y, z]): V3 => [x, y, z - t]); if (e > 0) { K.quad(tile, q[0], q[3], q[2], q[1]); K.quad(zinc, l[0], q[0], q[1], l[1]); K.quad(zinc, l[3], q[3], q[0], l[0]); K.quad(tile, l[1], l[2], l[3], l[0]) } else { K.quad(tile, q[0], q[1], q[2], q[3]); K.quad(zinc, q[0], l[0], l[1], q[1]); K.quad(zinc, q[3], l[3], l[0], q[0]); K.quad(tile, l[0], l[3], l[2], l[1]) } }
      }
    })
    const E = K.walls(sq(TH), true).map((f) => f.at(f.l(0.53), TE, 0.53)), l = E.map(([x, y, z]): V3 => [x, y, z - 0.2]); zinc.loft([l, E]); K.quad(stone, l[3], l[2], l[1], l[0]); K.coneRoof(tile, E, [C, TY, TA], { closed: true })
    for (const ex of [-1, 1]) for (const ey of [-1, 1]) { // corner turrets
      const x = C + ex * 7.32, y = TY + ey * 7.32, n = S(12, 5)
      if (!hi) { lathe(stone, x, y, [[0.68, 25.0], [0.68, 35.4]], n); lathe(trim, x, y, [[0.68, 33.6], [0.68, 34.9], [0.86, 35.5], [0, 35.6]].slice(1) as XY[], n); lathe(tile, x, y, [[0.86, 35.5], [0.05, 39.2]], n); continue }
      lathe(stone, x, y, [[0.76, 25.0], [0.68, 28.1]], n); lathe(trim, x, y, [[0.68, 28.0], [0.84, 28.22], [0.84, 28.4], [0.66, 28.6]], n); lathe(stone, x, y, [[0.66, 28.5], [0.66, 33.95]], n)
      lathe(trim, x, y, [[0.66, 33.75], [0.8, 33.95], [0.8, 34.1], [0.64, 34.2]], n); lathe(stone, x, y, [[0.64, 34.15], [0.64, 35.2]], n); lathe(trim, x, y, [[0.64, 35.05], [0.84, 35.35], [0.84, 35.55], [0, 35.55]], n); lathe(tile, x, y, [[0.86, 35.55], [0.44, 37.1], [0.06, 38.6]], n); lathe(zinc, x, y, [[0.05, 38.4], [0.05, 39.0], [0.16, 39.12], [0.16, 39.3], [0, 39.42]], 6)
      if (hi) for (let k = 0; k < 8; k++) { const t = (Math.PI * (k + 0.5)) / 4, q = [Math.cos(t), Math.sin(t)], u = [-q[1], q[0]], fa = wall(x + q[0] * 0.7 - u[0] * 0.12, y + q[1] * 0.7 - u[1] * 0.12, x + q[0] * 0.7 + u[0] * 0.12, y + q[1] * 0.7 + u[1] * 0.12); box(tile, fa, 0, fa.w, 34.32, 34.95, -0.15, 0) }
    }
    // the copper finial and the Star of David, facing the square
    lathe(green, C, TY, [[0, 44.9], [0.5, 45.0], [0.55, 45.25], [0.3, 45.45], [0.52, 45.8], [0.4, 46.2], [0.12, 46.45], [0.09, 46.9], [0, 46.9]], S(10, 6))
    const zc = 47.6, A = wall(C - 1, TY - 0.05, C + 1, TY - 0.05), B = wall(C + 1, TY + 0.05, C - 1, TY + 0.05), tri = (r: number, up: number): Contour => [0, 1, 2].map((k): XY => { const t = ((up > 0 ? 90 : -90) + 120 * k) * (Math.PI / 180); return [1 + r * Math.cos(t), zc + r * Math.sin(t)] }), flip = (c: Contour): Contour => c.map(([s, z]): XY => [2 - s, z]).reverse()
    for (const up of [1, -1]) { const o = tri(0.8, up), i = tri(0.56, up), d = up > 0 ? 0.02 : 0; K.plate(trim, A, o, [i], d); K.plate(trim, B, flip(o), [flip(i)], d); K.reveal(trim, A, o, -0.1 - d, o, d); K.reveal(trim, A, i, d, i, -0.1 - d) }
  }

  // ---- roofs over wings, side arms and the hall behind, and the plain walls to the back
  {
    /** A hipped roof over a rectangle with its ridge along y or x. */
    const hip = (x0: number, x1: number, y0: number, y1: number, z: number, a: V3, b: V3, t = 0.2) => { const q: V3[] = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], lo = q.map(([x, y]): V3 => [x, y, z - t]); tile.loft([lo, q]); K.quad(tile, lo[3], lo[2], lo[1], lo[0]); if (a[0] === b[0]) { K.tri(tile, q[0], q[1], a); K.quad(tile, q[1], q[2], b, a); K.tri(tile, q[2], q[3], b); K.quad(tile, q[3], q[0], a, b) } else { K.quad(tile, q[0], q[1], b, a); K.tri(tile, q[1], q[2], b); K.quad(tile, q[2], q[3], a, b); K.tri(tile, q[3], q[0], a) } }
    hip(WL0 - 0.3, WL1 + 0.35, WY - 0.35, 9.0, EZ + 0.18, [-17.45, -17.1, 22.75], [-17.45, 3.5, 22.75])
    hip(WR0 - 0.35, 20.75, WY - 0.35, -4, EZ + 0.18, [18.35, -17.4, 22.6], [18.35, -8, 22.6])
    K.roofSlab(tile, [[18.3, WY - 0.35, EZ + 0.18], [WR1 + 0.12, WY - 0.35, EZ + 0.18], [WR1 + 0.12, -17.4, 22.6], [18.3, -17.4, 22.6]], 0.2); K.roofSlab(tile, [[18.3, -17.4, 22.6], [WR1 + 0.12, -17.4, 22.6], [WR1 + 0.12, -14.0, 20.5], [18.3, -14.0, 20.5]], 0.2)
    hip(-20.9, 25.0, -8.3, 9.3, 19.35, [-13.6, 0.7, 27.3], [16.9, 0.7, 27.3])
    K.gableRoof(tile, C - 10.6, C + 10.6, 7.5, 14.95, 17.2, 27.3, 'y', 0.2)
    K.roofSlab(tile, [[20.9, 14.95, 16.1], [WL0 - 0.1, 14.95, 16.1], [WL0 - 0.1, 8.6, 19.9], [20.9, 8.6, 19.9]], 0.2)
    K.block(trim, -21.1, -12.4, 14.5, 20.0, 0, 16.4); K.block(zinc, -21.2, -12.3, 14.4, 20.1, 16.4, 16.6) // the stair behind the left wing
    K.block(stone, 20.6, 24.7, 9.4, 14.5, 0, 8.2); K.block(zinc, 20.5, 24.8, 9.3, 14.72, 8.2, 8.4)
    const pl = (x0: number, y0: number, x1: number, y1: number, z: number) => K.plain(stone, wall(x0, y0, x1, y1), 0, z)
    K.plate(stone, wall(WL0, 14.6, WL0, WY), [[0, 0], [36.9, 0], [36.9, EZ], [6.3, EZ + 0.1], [6, 19.8], [0, 16.22]]); pl(20.65, 14.6, WL0, 14.6, 16.2); pl(24.7, 9.2, 20.65, 9.2, 19.2); K.plate(stone, wall(20.65, 8.6, 20.65, 14.6), [[0, 0], [6, 0], [6, 16.22], [0, 19.8]]); pl(24.7, -8.0, 24.7, 9.2, 19.2); pl(20.4, -8.0, 24.7, -8.0, 19.2); pl(20.4, -14.2, 20.4, -8.0, 19.3); pl(WR1, -14.2, 18.4, -14.2, 20.5)
    K.plate(stone, wall(WR1, WY, WR1, -14.2), [[0, 0], [8.1, 0], [8.1, 20.55], [4.9, 22.52], [0, EZ + 0.16]])
    K.plain(stone, wall(C + 10.3, 10.6, C + 10.3, 14.6), 15.6, 17.5); K.plain(stone, wall(C - 10.3, 14.6, C - 10.3, 10.6), 15.6, 17.5)
    { const f = wall(C + 10.3, 14.6, C - 10.3, 14.6), c = 10.3; K.plate(stone, f, [[0, 15.9], [2 * c, 15.9], [2 * c, 17.5], [c, 27.32], [0, 17.5]]) }
  }

  return [
    { part: stone, material: finish('sandstone', 0xcab394) },
    { part: trim, material: finish('dressed-stone', 0xb39a76) },
    { part: tile, material: finish('roof-tile-and-basalt', 0x5d5355) },
    { part: zinc, material: finish('zinc', 0x9aa0a6) },
    { part: green, material: finish('copper-and-lawn', 0x84a07e) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-synagoge.glb', 6300, 243e3], [true, 'cologne-synagoge.detail.glb', 38000, 1.48e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi).filter((p) => p.part.triangles), size = () => writeGlb('Synagoge Köln', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
