/**
 * Theater am Goetheplatz, Goetheplatz 1-3, Bremen: the main house of Theater
 * Bremen, built 1912-1913 by August Abbehusen and Otto Blendermann, rebuilt
 * after the war behind the surviving columns without its gable relief (dates
 * and names from the German Wikipedia, "Theater am Goetheplatz").
 *
 * Frame: x right, y forward, z up, metres, turned by the placement's bearing
 * of 357 degrees; y points at the square. z 0 is the lowest map terrain under
 * the plan (about 8.0 m), at the rear; the square lies at z 1.0 to 1.5.
 *
 * Sources
 *  - OSM way/164861751 with the parts way/219737992 (stage) and
 *    way/224959438 (rear pavilion). (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0. LoD2 sits about 0.8 m north of OSM;
 *    the plan follows OSM.
 *  - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *    Bin im Garten, CC BY 4.0, 8 August 2012: 2012-08-08-fotoflug-bremen
 *    zweiter flug 0729.JPG, 0730.JPG, 0882.JPG (roofs, front, colours) and
 *    0662.JPG (the west side); CC BY-SA 3.0, 2009: Theater am Goetheplatz
 *    0303.JPG, Goethetheater Bremen stitched 2009 PD.jpg;
 *    Dguendel, CC BY 4.0, 2012: Bremen, das Theater am Goetheplatz.JPG (front,
 *    scaled for its heights), Bremen, das Theater Bremen.JPG;
 *    Florean Fortescue, CC BY-SA 3.0, 2008: Theater am Goetheplatz
 *    Verwaltungstrakt.JPG (north-east wing, scaled for its heights);
 *    House1630, CC BY-SA 3.0, 2013: TheatreBremenEntrance2013.JPG (gateway);
 *    Sneeuwvlakte, CC BY-SA 4.0: Theater am Goetheplatz - Bremen
 *    (2026-07-01).jpg (night light, today's state);
 *    Andreas Dantz, CC BY 2.0: Theater am Goetheplatz (8699338127).jpg,
 *    Theater am Goetheplatz, Bremen (2012)-01.jpg (night);
 *    Jürgen Howaldt: TheaterGoetheplatz-01.jpg (CC BY-SA 2.0 de), Theater am
 *    Goetheplatz - Villa Ichon.jpg (CC BY-SA 3.0 de);
 *    Verograph, CC BY-SA 3.0, 2010: Theater am Goetheplatz 20100713
 *    HB-IMG1.jpg.
 *
 * Measured: plan (OSM), eaves, flat roofs and ridges (LoD2), roof boxes and
 * roof-lights (DOP20). Scaled from photos (about 0.3 m): columns, storeys,
 * windows, awnings, signs, the bay over the gateway. Estimated: where the
 * windows of the west side sit, the heights of the plant on the roofs. No open
 * photo shows the south side: its walls are left plain.
 *
 * Seams: the workshops and the Kleines Haus (way/425109263, part 425109262)
 * and the neighbour at Ostertorsteinweg 53 (way/219473512, part 219473564)
 * stay on the map; walls there are held back 0.65 m. The gateway beside the
 * café is a real passage (way/248045222).
 *
 * Left out: posters and banners, the studs on the café wing, small print on
 * the awnings, the café tables. The serifs of the frieze letters are plain
 * strokes. The
 * sign THEATERBREMEN is on photos of 2012 and 2013; later ones do not show
 * that wall. The columns are lit white (2026; red in 2012).
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { strokes, type Pt } from './lettering'
import { face, makeKit, poly, rect, save, triangulate, type Face, type Open, type XY } from './bremen-baumwollboerse'
import { belt } from './bremen-kunsthalle'

/** Short cross strokes where a letter's stroke ends on the base or cap line, and on the free ends of its arms. */
function serifs(paths: Pt[][]): Pt[][] {
  const out: Pt[][] = []
  for (const p of paths) for (const [a, b] of [[p[0], p[1]], [p[p.length - 1], p[p.length - 2]]] as [Pt, Pt][]) {
    if (a[1] > 0.02 && a[1] < 0.98) continue
    if (Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0])) out.push([[a[0] - 0.15, a[1]], [a[0] + 0.15, a[1]]])
    else out.push([[a[0], a[1]], [a[0], a[1] > 0.5 ? 0.78 : 0.22]])
  }
  return out
}

/** Closed outline moved out by d (in when negative), corners mitred; outline runs counter-clockwise. */
function inset(pts: XY[], d: number): XY[] {
  return pts.map((p: XY, i: number): XY => {
    const F = face(pts[(i + pts.length - 1) % pts.length], p), G = face(p, pts[(i + 1) % pts.length])
    const k = d / (1 + F.o[0] * G.o[0] + F.o[1] * G.o[1])
    return [p[0] + (F.o[0] + G.o[0]) * k, p[1] + (F.o[1] + G.o[1]) * k]
  })
}

const shiftOut = (F: Face, d: number): Face => face([F.a[0] + F.o[0] * d, F.a[1] + F.o[1] * d], [F.b[0] + F.o[0] * d, F.b[1] + F.o[1] * d])

/** Capital letters as centre lines on a 1 high grid: [advance, strokes]. */
const GLYPH: Record<string, [number, Pt[][]]> = {
  T: [0.8, [[[0, 1], [0.8, 1]], [[0.4, 1], [0.4, 0]]]],
  H: [0.76, [[[0, 0], [0, 1]], [[0.76, 0], [0.76, 1]], [[0, 0.52], [0.76, 0.52]]]],
  E: [0.62, [[[0.62, 1], [0, 1], [0, 0], [0.62, 0]], [[0, 0.52], [0.52, 0.52]]]],
  A: [0.84, [[[0, 0], [0.42, 1], [0.84, 0]], [[0.16, 0.34], [0.68, 0.34]]]],
  R: [0.7, [[[0, 0], [0, 1], [0.45, 1], [0.64, 0.86], [0.64, 0.64], [0.45, 0.5], [0, 0.5]], [[0.36, 0.5], [0.7, 0]]]],
  M: [0.96, [[[0, 0], [0.08, 1], [0.48, 0.2], [0.88, 1], [0.96, 0]]]],
  G: [0.86, [[[0.82, 0.82], [0.6, 1], [0.28, 1], [0, 0.72], [0, 0.28], [0.28, 0], [0.6, 0], [0.84, 0.16], [0.84, 0.46], [0.5, 0.46]]]],
  O: [0.9, [[[0.28, 0], [0, 0.28], [0, 0.72], [0.28, 1], [0.62, 1], [0.9, 0.72], [0.9, 0.28], [0.62, 0], [0.28, 0]]]],
  P: [0.64, [[[0, 0], [0, 1], [0.45, 1], [0.64, 0.86], [0.64, 0.6], [0.45, 0.46], [0, 0.46]]]],
  L: [0.6, [[[0, 1], [0, 0], [0.6, 0]]]],
  Z: [0.72, [[[0, 1], [0.72, 1], [0, 0], [0.72, 0]]]],
  B: [0.68, [[[0, 0.52], [0.44, 0.52], [0.6, 0.66], [0.6, 0.86], [0.44, 1], [0, 1], [0, 0], [0.48, 0], [0.68, 0.14], [0.68, 0.38], [0.48, 0.52]]]],
  N: [0.76, [[[0, 0], [0, 1], [0.76, 0], [0.76, 1]]]],
  ' ': [0.5, []],
}

function build(detail: boolean) {
  const white = new Part(), grey = new Part(), roof = new Part(), patina = new Part(), win = new Part(), red = new Part()
  const K = makeKit(detail, white, win, roof), { flat, fbox, box, plate, lathe, limb, wall } = K
  const at = (pts: XY[], z: number): V3[] => pts.map(([x, y]: XY): V3 => [x, y, z])
  const cap = (part: Part, pts: XY[], z: number, up = 1) => { for (const t of triangulate(pts)) poly(part, at(t, z), [0, 0, up]) }

  /** An upright block with a flat roof behind a low parapet. `skip`: wall indexes drawn elsewhere. */
  const block = (part: Part, pts: XY[], z0: number, z1: number, o: { skip?: number[]; deck?: Part; rim?: number; bottom?: boolean; top?: boolean } = {}) => {
    pts.forEach((p: XY, i: number) => { if (!o.skip?.includes(i)) { const F = face(p, pts[(i + 1) % pts.length]); flat(part, F, rect(0, F.L, z0, z1), 0) } })
    if (o.bottom) cap(part, pts, z0, -1)
    if (o.top === false) return
    const rim = o.rim ?? 0.35, I = inset(pts, -0.32)
    const deck = o.deck ?? roof
    if (!detail || rim === 0) { cap(deck, pts, z1); return }
    cap(deck, I, z1 - rim)
    pts.forEach((p: XY, i: number) => {
      const j = (i + 1) % pts.length, F = face(p, pts[j])
      poly(part, [...at([p, pts[j]], z1), ...at([I[j], I[i]], z1)], [0, 0, 1])
      poly(part, [...at([I[i], I[j]], z1 - rim), ...at([I[j], I[i]], z1)], [-F.N[0], -F.N[1], 0])
    })
  }
  const R = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

  /** A sign centred on s, letters `cap` high. */
  const sign = (part: Part, F: Face, text: string, s: number, h: number, capH: number, gap: number, width: number, d: number, serif = false) => {
    const n = [...text], total = n.reduce((a: number, c: string) => a + GLYPH[c][0] + gap, -gap)
    let u0 = -total / 2
    for (const c of n) {
      const x = u0; u0 += GLYPH[c][0] + gap
      strokes(part, serif ? [...GLYPH[c][1], ...serifs(GLYPH[c][1])] : GLYPH[c][1], { width, depth: 0.12, place: (u: number, v: number, w: number): V3 => F.P(s + (x + u) * capH, h + v * capH, d + w * capH), back: true })
    }
  }
  /** Grooved render: courses 6 cm proud with open joints, left out round the openings. */
  const courses = (F: Face, s0: number, s1: number, z0: number, z1: number, ops: Open[], step = 0.68) => {
    if (!detail) return
    const n = Math.round((z1 - z0) / step), h = (z1 - z0) / n
    for (let i = 0; i < n; i++) {
      const a = z0 + i * h + 0.04, b = z0 + (i + 1) * h - 0.04
      let segs: [number, number][] = [[s0, s1]]
      for (const o of ops) if (o.h0 - 0.1 < b && o.h1 + 0.05 > a) segs = segs.flatMap(([p, q]: [number, number]): [number, number][] => ([[p, Math.min(q, o.s - o.w / 2)], [Math.max(p, o.s + o.w / 2), q]] as [number, number][]).filter(([x, y]: [number, number]) => y - x > 0.15))
      for (const [p, q] of segs) fbox(white, F, p, q, a, b, 0, 0.07)
    }
  }

  // ===== portico and front ===========================================================
  const A = -7, YP = 35.2, YF = 33.5, YB = 32, FL = 4.75, CAP = 13.35, half = 9.65
  const front = face([A + half, YP], [A - half, YP]), S = (x: number) => A + half - x
  // podium with five doors
  {
    const ops: Open[] = [-2, -1, 0, 1, 2].map((k: number): Open => ({ s: half + k * 3.55, w: 1.8, h0: 1.76, h1: 3.95, glass: 'door', fr: 0, plain: true, dep: 0.7 }))
    wall(white, front, rect(0, 2 * half, 0, FL - 0.35), ops)
    courses(front, 0, 2 * half, 1.85, 4.3, ops, 0.57)
    if (detail) for (const o of ops) { flat(white, front, rect(o.s - 0.03, o.s + 0.03, 1.76, 3.95), -0.63) }
    for (const g of [-1, 1]) { const F = g > 0 ? face([A + half, YF], [A + half, YP]) : face([A - half, YP], [A - half, YF]); flat(white, F, rect(0, F.L, 0, FL - 0.35), 0) }
    belt(white, [[A + half, YF], [A + half, YP], [A - half, YP], [A - half, YF]], FL - 0.35, FL, 0, 0.25)
    cap(white, R(A - half, A + half, YB, YP), FL)
  }
  // loggia: back wall, returns, ceiling
  {
    const F = face([A + half, YB], [A - half, YB]), ops: Open[] = []
    for (let k = -2; k <= 2; k++) {
      const s = half + k * 3.55
      ops.push({ s, w: 1.35, h0: FL + 0.15, h1: 9.45, fr: 0.14, plain: true, lights: 3, trans: [5.9, 6.8, 7.7, 8.6] }, { s, w: 1.05, h0: 11.75, h1: 13.0, fr: 0.12, plain: true, lights: 2, trans: [12.38] })
      fbox(white, F, s - 1.0, s + 1.0, 10.25, 10.5, 0, 0.28)
      if (detail) fbox(white, F, s - 0.85, s + 0.85, 10.02, 10.25, 0, 0.14, 'kt')
    }
    wall(white, F, rect(0, 2 * half, FL, CAP), ops)
    for (const [a, b] of [[[A + half, YF], [A + half, YB]], [[A - half, YB], [A - half, YF]]] as [XY, XY][]) { const G = face(b, a); flat(white, G, rect(0, G.L, FL, CAP), 0, -1) }
    cap(white, R(A - half, A + half, YB, YP), CAP, -1)
  }
  // columns, railings between them
  for (let i = 0; i < 6; i++) {
    const x = A + (i - 2.5) * 3.55, y = 34.55
    if (detail) {
      lathe(white, x, y, [[0.56, FL], [0.54, FL + 2.8], [0.45, CAP - 0.62]], 16, { flat: true, top: false })
      lathe(white, x, y, [[0.45, CAP - 0.62], [0.5, CAP - 0.55], [0.5, CAP - 0.46], [0.66, CAP - 0.24]], 16, { top: false })
    } else lathe(white, x, y, [[0.56, FL], [0.45, CAP - 0.5], [0.64, CAP - 0.24]], 12, { top: false })
    box(white, x - 0.68, x + 0.68, y - 0.68, y + 0.63, CAP - 0.24, CAP, 't')
    if (i < 5) {
      const F = face([x + 3.08, 34.6], [x + 0.47, 34.6])
      fbox(roof, F, 0, F.L, FL + 0.95, FL + 1.05, -0.05, 0.05, '')
      if (detail) { fbox(roof, F, 0, F.L, FL + 0.12, FL + 0.18, -0.03, 0.03, ''); for (let k = 0; k <= 12; k++) { const s = 0.05 + ((F.L - 0.1) * k) / 12; fbox(roof, F, s - 0.025, s + 0.025, FL, FL + 0.95, -0.025, 0.025, 'tb') } }
    }
  }
  // entablature
  const ent: XY[] = [[A + half, 30.1], [A + half, YP], [A - half, YP], [A - half, 30.1]]
  for (let i = 0; i < 3; i++) { const F = face(ent[i], ent[i + 1]); flat(white, F, rect(0, F.L, CAP, 15.45), 0) }
  if (detail) { belt(white, ent, 14.3, 14.42, 0, 0.07); belt(white, ent, 15.25, 15.45, 0, 0.18, 0.18, { top: false }); belt(white, ent, 15.45, 15.7, 0, 0.42, 0.42, { top: false }) }
  belt(white, ent, detail ? 15.7 : 15.45, 16.0, 0, 0.5, 0.55)
  sign(roof, front, 'THEATER AM GOETHEPLATZ', half, 14.56, 0.58, 0.3, 0.13, 0.02, detail)
  // pediment and its roof, run back into the hall roof
  {
    const h2 = half + 0.55, d = 0.55, z0 = 16.0, top = 19.3, k = (top - z0) / h2, P = front.P, t = 0.5, back = YP - 26.2
    flat(white, front, [[half - h2 + 0.6, z0], [half + h2 - 0.6, z0], [half, top - t + 0.1]], 0)
    for (const g of [-1, 1]) {
      const a: XY = [half + g * h2, z0], b: XY = [half, top], c: XY = [half, top - t], e: XY = [half + g * (h2 - t / k), z0], n: V3 = [front.t[0] * g * k, front.t[1] * g * k, 1]
      poly(white, [P(...a, d), P(...e, d), P(...c, d), P(...b, d)], front.N)
      poly(white, [P(...e, 0), P(...e, d), P(...c, d), P(...c, 0)], [-n[0], -n[1], -1])
      poly(roof, [P(...a, d), P(...b, d), P(...b, -back), P(...a, -back)], n)
      if (detail) plate(white, front, ([[half + g * (h2 - t / k), z0], [half, top - t], [half, top - t - 0.2], [half + g * (h2 - (t + 0.2) / k), z0]] as XY[]), 0, 0.25)
    }
    cap(white, R(A - h2, A + h2, 26.2, YF), 16.0, -1)
    // the bent arrow: dark, on a disc of light at night
    const c: XY = [half, 17.45], disc = Array.from({ length: detail ? 18 : 10 }, (_: unknown, i: number): XY => [c[0] + 1.02 * Math.cos((i * 2 * Math.PI) / (detail ? 18 : 10)), c[1] + 1.02 * Math.sin((i * 2 * Math.PI) / (detail ? 18 : 10))])
    flat(white, front, disc, 0.06)
    const r = 0.5, pts: Pt[] = [[-0.12, -0.72]]
    for (let i = 0; i <= 8; i++) { const q = Math.PI * (1.18 - (1.12 * i) / 8); pts.push([r * Math.cos(q), r * Math.sin(q) + 0.08]) }
    strokes(roof, [pts], { figure: true, width: 0.24, depth: 0.12, place: (u: number, v: number, w: number): V3 => front.P(c[0] + u, c[1] + v, 0.14 + w), back: true })
    plate(roof, front, [[c[0] + 0.12, c[1] + 0.12], [c[0] + 0.92, c[1] + 0.12], [c[0] + 0.55, c[1] - 0.42]], 0.14, 0.26, true)
  }
  // flanks beside the portico
  const flank = (x0: number, x1: number, door: number) => {
    const F = face([x1, YF], [x0, YF]), o: Open[] = [{ s: x1 - door, w: 1.75, h0: 1.76, h1: 3.95, glass: 'door', fr: 0, plain: true, dep: 0.6 }]
    wall(white, F, rect(0, F.L, 0, 15.6), o)
    courses(F, 0.02, F.L - 0.02, 1.85, 4.3, o, 0.57); courses(F, 0.02, F.L - 0.02, 4.9, 14.7, [])
    fbox(white, F, 0, F.L, FL - 0.35, FL - 0.05, 0, 0.16)
  }
  flank(-22.6, A - half, -18.25); flank(A + half, 8.2, 4.25)
  {
    const w: XY[] = [[A - half, YF], [-22.6, YF], [-22.6, 6.6]], e: XY[] = [[8.2, YF], [A + half, YF]]
    for (const c of [w, e]) { if (detail) belt(white, c, 14.75, 14.95, 0, 0.16, 0.16, { top: false }); belt(white, c, 14.95, 15.35, 0, 0.45, 0.5) }
    block(white, R(-22.6, A - half, 6.6, YF), 0, 15.6, { skip: [2, 3] })
    block(white, R(A + half, 8.2, 6.6, YF), 0, 15.6, { skip: [2] })
    const G = face([-22.6, YF], [-22.6, 6.6])
    const o: Open[] = [4.2, 9.4].flatMap((s: number): Open[] => [{ s, w: 1.5, h0: 11.6, h1: 13.1, fr: 0.1, plain: true, lights: 2 }, { s, w: 1.5, h0: 7.3, h1: 9.2, fr: 0.1, plain: true, lights: 2 }])
    o.push({ s: 17.6, w: 1.9, h0: 12.2, h1: 13.7, fr: 0, plain: true }, { s: 17.6, w: 1.1, h0: 10.1, h1: 11.2, hs: 10.65, head: 'round', fr: 0.1, plain: true })
    wall(white, G, rect(0, G.L, 0, 15.6), o); courses(G, 0.02, 1.7, 1.45, 14.7, [])
  }
  // broad steps before the portico
  box(white, -20.6, 6.2, YF, 36.6, 0, 1.76, 'b'); box(white, -21.4, 7.0, YF, 37.05, 0, 1.62, 'b')

  // ===== hall ======================================================================
  {
    const [x0, x1, y0, y1] = [-16.65, 2.65, 0, 30.1], z = 17.8, zr = 19.45
    block(white, R(x0, x1, 0.12, y1), 0, z, { top: false })
    const e = 0.3, a: XY[] = R(x0 - e, x1 + e, y0, y1 + e)
    cap(roof, a, z - 0.12, -1); [0, 1, 2, 3].forEach((i: number) => { const F = face(a[i], a[(i + 1) % 4]); flat(roof, F, rect(0, F.L, z - 0.12, z + 0.1), 0) })
    const q: V3 = [A, 26.2, zr], p: V3 = [A, 0, zr], Z = at(a, z + 0.1)
    poly(roof, [Z[0], Z[1], p], [0, -1, 0])
    poly(roof, [Z[1], Z[2], q, p], [1, 0, 5]); poly(roof, [Z[3], Z[0], p, q], [-1, 0, 5]); poly(roof, [Z[2], Z[3], q], [0, 1, 2])
    for (const x of [-12.6, -4.6]) box(roof, x, x + 2.3, 0, 4.6, 18, 19.75, 'bs')
    if (detail) { limb(roof, [A, 0, zr + 0.02], [A, 26.2, zr + 0.02], 0.09, 0.09, 6); for (let y = 6.5; y < 26; y += 1.5) for (const g of [-1, 1]) { const u: V3 = [A + g * 0.1, y, zr + 0.01], v: V3 = [A + g * (9.65 + e), y, z + 0.11]; limb(roof, u, v, 0.035, 0.035, 4) } }
  }
  // ===== stage tower ================================================================
  {
    const [x0, x1, y0, y1] = [-16.2, 3.2, -18.3, 0], ze = 26.3, N = face([x1, y1], [x0, y1]), c: V3 = [-6.5, -9.15, 29.6]
    const ops = [-1.65, -4.7, -7.6, -10.6].map((x: number): Open => ({ s: x1 - x, w: 1.3, h0: 22.9, h1: 24.7, lights: 2, fr: 0, plain: true }))
    wall(grey, N, rect(0, N.L, 0, ze), ops, grey)
    block(grey, R(x0, x1, y0, y1), 0, ze, { skip: [2], top: false })
    if (detail) for (const F of [N, face([x0, y1], [x0, y0]), face([x0, y0], [x1, y0]), face([x1, y0], [x1, y1])]) { fbox(grey, F, 0, F.L, 25.75, ze, 0, 0.14, 'kt'); const n = 6; for (let i = 0; i <= n; i++) { const s = 0.25 + ((F.L - 0.5) * i) / n; if (F !== N || !ops.some((o: Open) => Math.abs(o.s - s) < 0.95)) fbox(grey, F, s - 0.22, s + 0.22, 17.0, 25.75, 0, 0.1, 'kb') } }
    const e = 0.4, a = R(x0 - e, x1 + e, y0 - e, y1 + e)
    cap(patina, a, ze, -1)
    a.forEach((p: XY, i: number) => {
      const q = a[(i + 1) % 4], F = face(p, q); flat(patina, F, rect(0, F.L, ze, ze + 0.25), 0)
      poly(patina, [...at([p, q], ze + 0.25), c], [F.N[0], F.N[1], 3])
      if (detail) {
        limb(patina, [p[0], p[1], ze + 0.25], c, 0.09, 0.09, 6)
        for (const t of [0.2, 0.4, 0.6]) { const l = (u: XY): V3 => [u[0] + (c[0] - u[0]) * t, u[1] + (c[1] - u[1]) * t, ze + 0.27 + (c[2] - ze - 0.25) * t]; limb(patina, l(p), l(q), 0.045, 0.045, 4) }
      }
    })
    // raised lid on top
    const b = R(c[0] - 2.6, c[0] + 2.6, c[1] - 2.5, c[1] + 2.5)
    b.forEach((p: XY, i: number) => { const q = b[(i + 1) % 4], F = face(p, q); flat(patina, F, rect(0, F.L, 28.3, 29.05), 0); poly(patina, [...at([p, q], 29.05), [c[0], c[1], 29.85]], [F.N[0], F.N[1], 3]) })
  }
  // ===== blocks round the stage =======================================================
  // west: green copper edge
  const west: XY[] = [[-27.6, -28.2], [-14.6, -28.2], [-14.6, 6.6], [-27.6, 6.6]]
  {
    const F = face(west[3], west[0]), o: Open[] = []
    for (const y of [4.6, 0.9, -3.6, -7, -10.4]) for (const z of [12.9, 10.2, 6.2, 2.9]) if (z > 10 || y > -1) o.push({ s: 6.6 - y, w: 1.05, h0: z, h1: z + 1.6, fr: 0, plain: true, lights: 2 })
    wall(white, F, rect(0, F.L, 0, 16.9), o); block(white, west, 0, 16.9, { rim: 0.25, skip: [3] })
  }
  belt(patina, [[-16.65, 6.6], [-27.6, 6.6], [-27.6, -28.2], [-14.6, -28.2]], 16.65, 16.9, 0, 0.12)
  box(white, -29.4, -27.6, -12, -2, 0, 9.5, 'be'); cap(roof, R(-29.4, -27.6, -12, -2), 9.56)
  box(white, -24.8, -22.6, 6.6, 31.8, 0, 5.8, 'be'); cap(roof, R(-24.8, -22.6, 6.6, 31.8), 5.86)
  box(roof, -21.9, -16.2, -28.0, -18.9, 16.6, 17.5, 'b')
  // south-west: white hipped pavilion, link and rear range
  block(white, [[-31.85, -33.4], [-16.2, -33.4], [-16.2, -14.3], [-31.85, -14.3]], 0, 11.6)
  block(white, R(-16.2, 5.5, -33.4, -27.9), 0, 10.7, { rim: 0.6 })
  {
    const a = R(-39.35, -31.85, -33.4, -14.4), e = inset(a, 0.35), r: V3[] = [[-35.6, -29.6, 15.5], [-35.6, -18.2, 15.5]]
    const F = face(a[3], a[0]), N = face([-27.7, -14.3], [-31.85, -14.3]), o: Open[] = []
    for (let i = 0; i < 5; i++) for (const z of [2.6, 6.3, 10.0]) o.push({ s: 2 + i * 3.75, w: 1.2, h0: z, h1: z + 1.9, fr: 0.12, plain: true, lights: 2 })
    wall(white, F, rect(0, F.L, 0, 14), o); block(white, a, 0, 14.0, { top: false, skip: [3] })
    wall(white, shiftOut(N, 0.05), rect(0, N.L, 0, 11.6), [1.1, 3.0].map((s: number): Open => ({ s, w: 1.3, h0: 8.6, h1: 10.4, fr: 0, plain: true, lights: 2 }))); cap(white, e, 14.0, -1)
    e.forEach((p: XY, i: number) => { const F = face(p, e[(i + 1) % 4]); flat(white, F, rect(0, F.L, 14.0, 14.35), 0) })
    const Z = at(e, 14.35); poly(white, [Z[0], Z[1], r[0]], [0, -1, 2]); poly(white, [Z[2], Z[3], r[1]], [0, 1, 2]); poly(white, [Z[1], Z[2], r[1], r[0]], [1, 0, 3]); poly(white, [Z[3], Z[0], r[0], r[1]], [-1, 0, 3])
    if (detail) { limb(white, r[0], r[1], 0.08, 0.08, 6); ([[0, 0], [1, 0], [2, 1], [3, 1]] as [number, number][]).forEach(([i, j]: [number, number]) => limb(white, Z[i], r[j], 0.07, 0.07, 6)) }
  }
  // east and rear: the 19 m range, held back from the workshops and the Kleines Haus
  const east: XY[] = [[-14.6, -27.9], [28.9, -27.9], [30.8, -18.0], [23.85, -16.45], [24.05, -3.7], [25.45, -3.7], [25.45, 0.65], [26.2, 0.65], [26.2, 6.6], [2.55, 6.6], [2.55, -18.3], [-14.6, -18.3]]
  {
    const F = face(east[8], east[9]), up = [21.4, 19.5, 17.6, 15.7, 13.8].map((x: number): Open => ({ s: 26.2 - x, w: 1.25, h0: 13.2, h1: 14.3, fr: 0, plain: true, lights: 2 })), lo = [20.6, 17.7, 14.8].map((x: number): Open => ({ s: 26.2 - x, w: 2.3, h0: 9.7, h1: 10.6, fr: 0, plain: true, lights: 3 }))
    wall(white, F, rect(0, F.L, 0, 19.1), [...up, ...lo]); block(white, east, 0, 19.1, { skip: [8], deck: grey })
  }
  box(roof, 14.2, 23.4, -17.3, -11.6, 18.5, 22.4, 'b')
  for (const y of [1.2, -3.2, -7.6]) box(grey, 4.0, 13.4, y - 2.5, y, 18.5, 19.45, 'b')
  box(white, 16.2, 22.1, -10.3, -8, 18.7, 20.3, 'b')
  if (detail) for (let i = 0; i < 4; i++) for (const y of [-9.7, -8.6]) lathe(roof, 17 + i * 1.45, y, [[0.45, 20.3], [0.45, 20.42]], 8)
  // ducts on the east range
  if (detail) { const z = 19.6, p: V3[] = [[11.6, -17, z], [11.6, -11, z], [14.0, -11, z], [14.0, -5.7, z], [23.4, -5.7, z]]; for (let i = 0; i < 4; i++) limb(white, p[i], p[i + 1], 0.28, 0.28, 6); lathe(white, 7.5, -13.5, [[0.5, 18.7], [0.5, 19.9], [0.2, 20.2]], 8) }

  // ===== north-east wing ===============================================================
  const Y1 = 36.7, Y2 = 36.25, X0 = 8.2, X1 = 17, X2 = 33.2, TOP = 12.75
  {
    const F1 = face([X1, Y1], [X0, Y1]), F2 = face([X2, Y2], [X1, Y2]), F0 = face([X0, Y1], [X0, YF])
    const g1: Open[] = [], g2: Open[] = [], g0: Open[] = [{ s: 1.5, w: 0.95, h0: 9.55, h1: 11.0, fr: 0, plain: true, lights: 2, trans: [10.3] }, { s: 1.5, w: 1.1, h0: 5.6, h1: 8.2, head: 'round', fr: 0.08, plain: true, lights: 2, trans: [6.3, 7.0, 7.65] }]
    for (const x of [14.8, 12.6, 10.4]) g1.push({ s: X1 - x, w: 1.3, h0: 9.75, h1: 11.05, fr: 0, plain: true, lights: 3, trans: [10.4] }, { s: X1 - x, w: 1.35, h0: 5.55, h1: 8.3, head: 'round', fr: 0.1, plain: true, lights: 3, trans: [6.25, 6.95, 7.6] }, { s: X1 - x, w: 1.15, h0: 1.6, h1: 3.72, fr: 0, plain: true, lights: 2 })
    for (let i = 0; i < 7; i++) { const s = X2 - (30.6 - i * 1.97); g2.push({ s, w: 0.95, h0: 9.4, h1: 11.05, fr: 0, plain: true, lights: 2, trans: [9.95, 10.5] }, { s, w: 0.95, h0: 5.5, h1: 7.25, fr: 0, plain: true, lights: 2, trans: [6.1, 6.7] }, { s, w: i === 3 ? 1.35 : 0.95, h0: 1.6, h1: 3.72, fr: 0, plain: true, lights: 2 }) }
    for (const [F, g] of [[F0, g0], [F1, g1], [F2, g2]] as [Face, Open[]][]) {
      wall(white, F, rect(0, F.L, 0, TOP), g)
      if (detail) { courses(F, 0.02, F.L - 0.02, 1.45, 3.7, g, 0.56); for (const o of g) if (o.h0 > 5) fbox(white, F, o.s - o.w / 2 - 0.12, o.s + o.w / 2 + 0.12, o.h0 - 0.14, o.h0, 0, 0.13) }
    }
    { const F = face([X1, Y2], [X1, Y1]); flat(white, F, rect(0, F.L, 0, TOP), 0) }
    const ch: XY[] = [[X2, Y2], [X1, Y2], [X1, Y1], [X0, Y1], [X0, YF]]
    belt(white, ch, 5.1, 5.35, 0, 0.14)
    if (detail) { belt(white, ch, 11.75, 11.9, 0, 0.12, 0.12, { top: false }); belt(white, ch, 11.9, 12.1, 0, 0.3, 0.42, { top: false }) }
    belt(white, ch, detail ? 12.1 : 11.9, 12.3, 0, 0.55, 0.6); belt(roof, ch, TOP, TOP + 0.1, -0.3, 0.08)
    { const F = face([X2, 34.4], [X2, Y2]); flat(white, F, rect(0, F.L, 0, TOP), 0) }
    cap(roof, [[X0, 34.4], [X2, 34.4], [X2, Y2], [X1, Y2], [X1, Y1], [X0, Y1]], detail ? 12.35 : TOP)
    if (detail) { const I: XY[] = [[X2, Y2 - 0.3], [X1 - 0.3, Y2 - 0.3], [X1 - 0.3, Y1 - 0.3], [X0 + 0.3, Y1 - 0.3], [X0 + 0.3, YF]]; for (let i = 0; i < 4; i++) { const F = face(I[i], I[i + 1]); flat(white, F, rect(0, F.L, 12.35, TOP), 0, -1) } }
    // awnings over the café
    for (const [F, s0, s1] of [[F2, 0.6, F2.L - 0.08], [F1, 0, F1.L - 0.7]] as [Face, number, number][]) {
      const P = F.P, q: [number, number][] = [[4.45, 0.0], [4.02, 1.5], [3.72, 1.5]]
      poly(red, [P(s0, q[0][0], q[0][1]), P(s1, q[0][0], q[0][1]), P(s1, q[1][0], q[1][1]), P(s0, q[1][0], q[1][1])], [F.N[0], F.N[1], 3])
      poly(red, [P(s0, q[0][0] - 0.1, 0), P(s1, q[0][0] - 0.1, 0), P(s1, q[1][0] - 0.1, 1.44), P(s0, q[1][0] - 0.1, 1.44)], [-F.N[0], -F.N[1], -3])
      fbox(red, F, s0, s1, 3.72, 4.02, 1.44, 1.5, '')
      for (const [s, k] of [[s0, -1], [s1, 1]] as [number, number][]) for (const m of [1, -1]) poly(red, [P(s, 4.45, 0), P(s, 4.02, 1.5), P(s, 3.92, 1.44), P(s, 4.35, 0)], [F.t[0] * k * m, F.t[1] * k * m, 0])
    }
    if (detail) sign(roof, F2, 'THEATERBREMEN', X2 - 24.7, 7.9, 0.8, 0.3, 0.19, 0.02)
  }
  // set-back storey and the grey bay with the gateway
  {
    const Z = 16.0, G = 4.35, a: XY = [X2, 35.85], b: XY = [37.12, 34.95], c: XY = [34.62, 21.8], w0: XY = [33.72, 35.73], w1: XY = [31.35, 21.8]
    const e0: XY = [36.75, 35.035], e1: XY = [34.25, 21.8]
    const up: XY[] = [[8.3, 21.8], c, b, a, [X2, 34.4], [8.3, 34.4]]
    const S0 = face(up[4], up[5]), S1 = face(b, a)
    const o0: Open[] = [{ s: X2 - 18.4, w: 8, h0: 14.0, h1: 15.25, fr: 0, plain: true, lights: 5 }, { s: X2 - 27.6, w: 0.9, h0: 13.6, h1: 15.0, fr: 0, plain: true }, { s: X2 - 31.6, w: 1.0, h0: 13.6, h1: 15.0, fr: 0, plain: true }, { s: X2 - 9.6, w: 1.6, h0: 13.8, h1: 15.25, fr: 0, plain: true }]
    const o1: Open[] = [{ s: 2.15, w: 2.6, h0: 6.0, h1: 12.4, fr: 0.12, plain: true, lights: 1, trans: [7.3, 8.6, 9.9, 11.2] }, { s: 2.1, w: 2.0, h0: 13.3, h1: 14.9, fr: 0, plain: true }]
    wall(grey, S0, rect(0, S0.L, 0, Z), o0, grey); wall(grey, S1, rect(0, S1.L, G, Z), o1, grey)
    block(grey, up, G, Z, { skip: [2, 4], bottom: true })
    // ground floor beside the gateway
    const lo: XY[] = [[8.3, 21.8], w1, w0, a, [X2, 34.4]]
    for (let i = 0; i < 4; i++) { const F = face(lo[i], lo[i + 1]); flat(grey, F, rect(0, F.L, 0, G), 0) }
    const p: XY[] = [e1, c, b, e0]
    p.forEach((q: XY, i: number) => { const F = face(q, p[(i + 1) % 4]); flat(grey, F, rect(0, F.L, 0, G), 0) })
    if (detail) { fbox(roof, S1, 0.5, S1.L - 0.5, G + 0.25, G + 1.1, 0, 0.12); fbox(grey, S1, 0, S1.L, G, G + 0.16, 0, 0.1) }
    // west part of the set-back range, along the hall
    box(white, 7.0, 8.0, 18.7, 29.7, 15.2, 16.6, 'b'); cap(win, R(7.15, 7.85, 18.9, 29.5), 16.66)
    block(grey, R(8.2, 11.3, 6.6, 21.8), 0, Z, { skip: [2] })
  }
  // court block with its gravel roof
  block(white, R(11.3, 26.2, 6.6, 21.8 - 2.65), 0, 12.0, { rim: 0.6 }); block(white, R(26.2, 28.2, 10.4, 19.15), 0, 11.6)
  block(grey, R(11.3, 21.5, 19.15, 21.8), 0, 11.2, { rim: 0.3 })
  box(white, 14.5, 23.5, 10.2, 11.3, 11.4, 12.5, 'b'); cap(win, R(14.7, 23.3, 10.35, 11.15), 12.56)

  // ===== on the flat roofs beside the hall =============================================
  box(white, -22.0, -20.2, 17.8, 28.6, 15.0, 16.5, 'b'); cap(win, R(-21.85, -20.35, 18, 28.4), 16.56)
  box(white, -19.6, -17.3, 27.2, 28.6, 15.0, 16.9, 'b')
  box(white, 3.4, 5.6, 8.2, 16.2, 15.0, 18.6, 'b'); box(white, 3.5, 5.4, 16.8, 26.0, 15.0, 18.1, 'b'); box(white, 3.4, 6.0, 28.2, 30.6, 15.0, 16.9, 'b')
  if (detail) {
    limb(white, [9.6, 8.5, 16.3], [9.6, 23.4, 16.3], 0.32, 0.32, 6); limb(white, [9.6, 23.4, 16.3], [13.2, 24.4, 16.3], 0.32, 0.32, 6)
    limb(white, [-24.6, -26, 17.2], [-24.6, -19, 17.2], 0.3, 0.3, 6); limb(white, [-24.6, -19, 17.2], [-16.4, -19, 17.2], 0.3, 0.3, 6)
    for (const [x, y] of [[-25, -10], [-25, -13.5], [-23.4, -14.6], [22.2, 29.6], [15.0, 32.5], [27, 32.8]] as XY[]) box(white, x - 0.5, x + 0.5, y - 0.6, y + 0.6, x < 0 ? 16.5 : 15.5, x < 0 ? 17.1 : 16.2, 'b')
    // little frame and lamp on the pediment ridge
    for (const y of [33.4, 35.0]) for (const x of [A - 0.9, A + 0.9]) limb(roof, [x, y, 18.9], [x, y, 19.8], 0.03, 0.03, 4)
    for (const x of [A - 0.9, A + 0.9]) limb(roof, [x, 33.4, 19.8], [x, 35.0, 19.8], 0.03, 0.03, 4)
    for (const y of [33.4, 35.0]) limb(roof, [A - 0.9, y, 19.8], [A + 0.9, y, 19.8], 0.03, 0.03, 4)
  }

  /** Night: white light up the columns and loggia, a glowing disc behind the arrow. */
  const flood = (p: V3, n: V3) => {
    const x = Math.abs(p[0] - A)
    if (p[1] > 35.24 && p[1] < 35.3 && p[2] > 16.4 && x < 1.05) return 1
    if (n[1] > 0.5 && p[1] > 33.4 && p[1] < 33.62) return 0
    if (x > 9.7 || p[1] < 31.9 || p[2] < 4.7 || p[2] > 15.5) return 0
    if (p[1] > 33.7 && p[2] < 13.4) return 0.95 - ((p[2] - 4.7) / 8.7) * 0.35
    return n[1] > 0.5 ? (p[1] < 33 ? 0.32 : 0.3) : 0.3
  }
  const Q = (part: Part, material: MaterialSpec) => ({ part, material })
  return [Q(white, { ...finish('white-render', 0xe4e2dc), floodlight: flood }), Q(grey, finish('grey-render', 0xb2afa9)), Q(roof, finish('roof-grey', 0x77777c)), Q(patina, finish('copper-patina', 0x9fccb9)), Q(win, { ...finish('window', 0x4f5b63), roughness: 0.35 }), Q(red, finish('awning', 0x7d3f40))]
}
if (import.meta.main) await save('bremen-theater-am-goetheplatz', build)
