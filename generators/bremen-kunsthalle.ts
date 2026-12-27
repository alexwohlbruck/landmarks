/**
 * Kunsthalle Bremen, Am Wall 207: the museum of 1849 by Lüder Rutenberg, with
 * the sandstone fronts by Eduard Gildemeister (opened 1902, finished 1904) and
 * the two cubic wings by Hufnagel Pütz Rafaelian (2008-2011); dates from the
 * German Wikipedia, "Kunsthalle Bremen". Shown as it stands since 2011.
 *
 * Frame: x right, y forward, z up, metres, turned by the placement's bearing
 * of 22.13 degrees; y points at the street Am Wall. z 0 is the lowest map
 * terrain under the plan (about 6.3 m), the garden corner of the east wing;
 * the street lies at z 4.5 to 5.3, the entrance floor at 6.0.
 *
 * Sources
 *  - OSM way/192685359 and its 16 building parts. (c) OpenStreetMap
 *    contributors, ODbL.
 *  - LoD2 building model and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0.
 *  - Photos on Wikimedia Commons:
 *    Bin im Garten, CC BY 4.0, 8 August 2012: 2012-08-08-fotoflug-bremen
 *    zweiter flug 0662.JPG, 0732.JPG, 0881.JPG (aerials: roofs, all sides);
 *    Verograph, CC BY-SA 3.0, 2011: Kunsthalle-HB 20110824 img-01.jpg (street
 *    front, scaled for its heights), img-03.jpg;
 *    Conny, CC BY-SA 3.0, 2014: Kunsthalle Bremen.jpg (garden front, colours);
 *    Dguendel, CC BY 4.0, 2012: Bremen, die Kunsthalle.JPG; Bremen, the
 *    Kunsthalle.JPG (east side, scaled for its heights);
 *    Jürgen Howaldt, CC BY-SA 3.0 de, 2011: KunsthalleBremen-2011-Ostflügel.jpg
 *    and -Westflügel.jpg (the wings); CC BY-SA 2.0 de, 2007:
 *    KunsthalleBremen-02.jpg, -02b.jpg (old garden front and its relief only,
 *    not the 1982 extension beside it);
 *    Andreas Dantz, CC BY 2.0, 2012: Kunsthalle Bremen (8311540793).jpg (night:
 *    the wings' glass is lit); Justyna Lubecka, CC BY-SA 4.0, 2016: Museum
 *    Kunsthalle Bremen.jpg (loggia).
 *
 * Measured: plan (OSM), eaves, attics, ridges and roof-lights (LoD2).
 * Scaled from photos (about 0.3 m): storeys, windows, columns, wing bands.
 * Estimated: the flank doors and cellar windows, the plant on the roof, the
 * bed walls beside the steps. Invented: the exact places of roof vents.
 * Left out: the lettering on the light bands and the frieze, the banners,
 * café terrace, planting and the free-standing sculpture outside.
 * LoD2 draws the garden pediment as an arc; the photos show a triangle.
 *
 * Sculpture: by Georg Roemer (died 1922) and Georg Wrba (died 1939), among
 * others (German Wikipedia), and simplified here to a few bold masses.
 *
 * moved() and belt() are also used by bremen-theater-am-goetheplatz.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { face, makeKit, poly, rect, save, shift, triangulate, type Face, type Open, type XY } from './bremen-baumwollboerse'

/** An open chain of wall corners moved out (right of travel) by d, mitred. */
export function moved(pts: XY[], d: number): XY[] {
  const n = pts.slice(1).map((q: XY, i: number): XY => { const p = pts[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, -(q[0] - p[0]) / l] })
  return pts.map((p: XY, i: number): XY => {
    const a = n[Math.max(0, i - 1)], b = n[Math.min(n.length - 1, i)], k = 1 + a[0] * b[0] + a[1] * b[1]
    return [p[0] + ((a[0] + b[0]) / k) * d, p[1] + ((a[1] + b[1]) / k) * d]
  })
}
/** A moulding along a chain: from d0 to d1 out at z0, to d2 at z1. */
export function belt(part: Part, pts: XY[], z0: number, z1: number, d0: number, d1: number, d2 = d1, o: { top?: boolean; bottom?: boolean; ends?: boolean } = {}) {
  const I = moved(pts, d0), A = moved(pts, d1), B = moved(pts, d2), v = (p: XY, z: number): V3 => [p[0], p[1], z]
  for (let i = 0; i < pts.length - 1; i++) {
    const F = face(pts[i], pts[i + 1]), up = d1 - d2
    poly(part, [v(A[i], z0), v(A[i + 1], z0), v(B[i + 1], z1), v(B[i], z1)], [F.N[0] * (z1 - z0), F.N[1] * (z1 - z0), up])
    if (o.bottom !== false && d1 > d0) poly(part, [v(I[i], z0), v(I[i + 1], z0), v(A[i + 1], z0), v(A[i], z0)], [0, 0, -1])
    if (o.top !== false && d2 > d0) poly(part, [v(I[i], z1), v(I[i + 1], z1), v(B[i + 1], z1), v(B[i], z1)], [0, 0, 1])
  }
  if (o.ends !== false) for (const [i, F, k] of [[0, face(pts[0], pts[1]), -1], [pts.length - 1, face(pts[pts.length - 2], pts[pts.length - 1]), 1]] as [number, Face, number][])
    poly(part, [v(I[i], z0), v(A[i], z0), v(B[i], z1), v(I[i], z1)], [F.t[0] * k, F.t[1] * k, 0])
}

type Box4 = [number, number, number, number] // x0, x1, y0, y1

function build(detail: boolean) {
  const stone = new Part(), panel = new Part(), roof = new Part(), brown = new Part(), win = new Part(), teal = new Part()
  const K = makeKit(detail, stone, win, brown), KW = makeKit(detail, brown, win, brown)
  const { flat, fbox, box, plate, lathe, limb, surround } = K

  // ----- helpers ----------------------------------------------------------------
  const EAVE = 20.3, DECK = 20.8
  /** A wall with dark-framed openings; all heights from z0. */
  const wall = (F: Face, z0: number, z1: number, ops: Open[], s0 = 0, s1 = F.L) =>
    KW.wall(stone, F, rect(s0, s1, z0, z1), ops.map((o: Open): Open => ({ fr: 0, plain: true, dep: 0.35, ...o })), stone)
  /** A stone sill and keystone for a window. */
  const dress = (F: Face, o: Open, key = true) => {
    fbox(stone, F, o.s - o.w / 2 - 0.2, o.s + o.w / 2 + 0.2, o.h0 - 0.24, o.h0, 0, 0.2)
    if (key && detail) plate(stone, F, [[o.s - 0.2, o.h1], [o.s + 0.2, o.h1], [o.s + 0.3, o.h1 + 0.6], [o.s - 0.3, o.h1 + 0.6]], 0, 0.14)
  }
  /** Rusticated courses, left open round the openings. */
  const rust = (F: Face, z0: number, z1: number, ops: Open[], step = 0.72) => {
    if (!detail) return
    const n = Math.round((z1 - z0) / step), h = (z1 - z0) / n
    for (let i = 0; i < n; i++) {
      const a = z0 + i * h + 0.05, b = z0 + (i + 1) * h - 0.05
      let segs: [number, number][] = [[0, F.L]]
      for (const o of ops) if (o.h0 - 0.1 < b && o.h1 + 0.05 > a) segs = segs.flatMap(([p, q]: [number, number]): [number, number][] => [[p, Math.min(q, o.s - o.w / 2 - 0.12)], [Math.max(p, o.s + o.w / 2 + 0.12), q]].filter(([x, y]: number[]) => y - x > 0.15) as [number, number][])
      for (const [p, q] of segs) fbox(stone, F, p, q, a, b, 0, 0.09)
    }
  }
  /** Column with base and an Ionic (or plain Doric) capital. */
  const column = (F: Face, s: number, d: number, z0: number, z1: number, r: number, ionic: boolean) => {
    const c = F.P(s, 0, d), n = detail ? 14 : 8
    fbox(stone, F, s - r * 1.35, s + r * 1.35, z0, z0 + 0.22, d - r * 1.35, d + r * 1.35, 'b')
    if (detail) lathe(stone, c[0], c[1], [[r * 1.28, z0 + 0.22], [r * 1.28, z0 + 0.36], [r * 1.05, z0 + 0.46], [r, z0 + 0.6], [r * 0.98, z0 + (z1 - z0) * 0.35], [r * 0.85, z1 - 0.55], [r * 1.1, z1 - 0.3]], n, { top: false })
    else lathe(stone, c[0], c[1], [[r, z0 + 0.22], [r * 0.86, z1 - 0.3]], n, { top: false })
    const w = ionic ? 1.45 : 1.3
    fbox(stone, F, s - r * w, s + r * w, z1 - (ionic ? 0.22 : 0.3), z1, d - r * 1.25, d + r * 1.25, 't')
    if (ionic && detail) for (const g of [-1, 1]) { const o = F.P(s + g * r * 1.12, z1 - 0.36, d - r * 1.1), p = F.P(s + g * r * 1.12, z1 - 0.36, d + r * 1.2); limb(stone, o, p, 0.24, 0.24, 8) }
  }
  /** A round head or medallion. */
  const ball = (F: Face, s: number, h: number, d: number, r: number) => { const q = F.P(s, h, d); lathe(stone, q[0], q[1], [[0, h - r * 1.15], [r * 0.8, h - r * 0.6], [r, h], [r * 0.75, h + r * 0.7], [0, h + r * 1.1]], 7, { top: false }) }
  /** A standing draped figure, H tall, one arm raised to the side g. */
  const figure = (F: Face, s: number, h: number, H: number, d: number, g: number) => {
    const L = (x: number, y: number, x2: number, y2: number, r: number, r2: number, dd = 0) => limb(stone, F.P(s + x * H, h + y * H, d + dd), F.P(s + x2 * H, h + y2 * H, d + dd), r * H, r2 * H, 6)
    L(-0.03 * g, 0, 0, 0.5, 0.13, 0.095); L(0, 0.48, 0, 0.64, 0.085, 0.12); L(0, 0.62, 0, 0.82, 0.12, 0.09); L(0, 0.8, 0, 0.88, 0.045, 0.045)
    ball(F, s, h + 0.93 * H, d, 0.075 * H); L(0.11 * g, 0.78, 0.17 * g, 0.55, 0.04, 0.035, 0.05); L(-0.11 * g, 0.78, -0.12 * g, 0.52, 0.04, 0.03, 0.06); L(-0.12 * g, 0.52, 0.02 * g, 0.47, 0.03, 0.028, 0.08)
  }
  const at = (pts: XY[], z: number): V3[] => pts.map(([x, y]: XY): V3 => [x, y, z])
  const ringOf = ([x0, x1, y0, y1]: Box4): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  /** Sloped sides from one rectangle to another. */
  const skirt = (part: Part, a: Box4, z0: number, b: Box4, z1: number, bottom = false) => {
    const A = at(ringOf(a), z0), B = at(ringOf(b), z1), N: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]
    const run = [b[2] - a[2], a[1] - b[1], a[3] - b[3], b[0] - a[0]]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(part, [A[i], A[j], B[j], B[i]], [N[i][0] * (z1 - z0), N[i][1] * (z1 - z0), run[i]]) }
    if (bottom) poly(part, A, [0, 0, -1])
  }
  /** A hip roof over a rectangle: ridge from r0 to r1 along the longer axis. */
  const hip = (part: Part, a: Box4, z0: number, r0: XY, r1: XY, z1: number, only = 'nsew') => {
    const [x0, x1, y0, y1] = a, p: V3 = [r0[0], r0[1], z1], q: V3 = [r1[0], r1[1], z1], alongX = Math.abs(r1[0] - r0[0]) > Math.abs(r1[1] - r0[1])
    const [w, e, s, n]: V3[][] = alongX ? [[p], [q], [p, q], [q, p]] : [[q, p], [p, q], [p], [q]]
    if (only.includes('s')) poly(part, [[x0, y0, z0], [x1, y0, z0], ...[...s].reverse()], [0, -1, 0.4])
    if (only.includes('n')) poly(part, [[x1, y1, z0], [x0, y1, z0], ...[...n].reverse()], [0, 1, 0.4])
    if (only.includes('w')) poly(part, [[x0, y1, z0], [x0, y0, z0], ...[...w].reverse()], [-1, 0, 0.4])
    if (only.includes('e')) poly(part, [[x1, y0, z0], [x1, y1, z0], ...[...e].reverse()], [1, 0, 0.4])
  }
  const grow = ([x0, x1, y0, y1]: Box4, g: number): Box4 => [x0 - g, x1 + g, y0 - g, y1 + g]
  /** A roof-light: brown metal skirt, upstand, pale glazed hip with bars. */
  const lantern = (a: Box4, za: number, b: Box4, zb: number, r0: XY, r1: XY, zr: number) => {
    skirt(brown, a, za, b, zb)
    const g = grow(b, 0.12)
    skirt(brown, b, zb, b, zb + 0.22)
    skirt(panel, g, zb + 0.22, g, zb + 0.34, true); hip(panel, g, zb + 0.34, r0, r1, zr)
  }
  const railing = (a: XY, b: XY, z0: number, z1: number, h = 1, step = 1.6) => {
    if (!detail) return
    const F = face(a, b), n = Math.max(1, Math.round(F.L / step)), Z = (s: number) => z0 + ((z1 - z0) * s) / F.L
    for (const k of [h, h * 0.55]) limb(brown, F.P(0, z0 + k), F.P(F.L, z1 + k), 0.035, 0.035, 4)
    for (let i = 0; i <= n; i++) { const s = 0.05 + ((F.L - 0.1) * i) / n; fbox(brown, F, s - 0.035, s + 0.035, Z(s) - 0.1, Z(s) + h, -0.035, 0.035, 'tb') }
  }
  /** A pediment on face F centred on s: tympanum, raking cornice, metal roof back to depth `back`. */
  const pediment = (F: Face, s: number, half: number, z0: number, apex: number, d: number, back: number) => {
    const t = 0.62, k = (apex - z0) / half, P = F.P
    flat(stone, F, [[s - half + 0.6, z0], [s + half - 0.6, z0], [s, apex - t + 0.25]], 0)
    for (const g of [-1, 1]) {
      const a: XY = [s + g * half, z0], b: XY = [s, apex], c: XY = [s, apex - t], e: XY = [s + g * (half - t / k), z0], n: V3 = [F.t[0] * g * k, F.t[1] * g * k, 1]
      poly(stone, [P(...a, d), P(...e, d), P(...c, d), P(...b, d)], F.N)
      poly(stone, [P(...e, 0), P(...e, d), P(...c, d), P(...c, 0)], [-n[0], -n[1], -1])
      poly(roof, [P(...a, d), P(...b, d), P(...b, -back), P(...a, -back)], n)
      if (detail) {
        const n2 = 9
        for (let i = 0; i < n2; i++) { const u = (half - 1.5) * ((i + 0.6) / n2) + 0.2, h = apex - t - u * k; plate(stone, F, ([[s + g * (u - 0.13), h + 0.13 * k - 0.2], [s + g * (u + 0.13), h - 0.13 * k - 0.2], [s + g * (u + 0.13), h - 0.13 * k + 0.02], [s + g * (u - 0.13), h + 0.13 * k + 0.02]] as XY[]), 0, d * 0.62) }
      }
    }
    fbox(stone, F, s - half, s + half, z0 - 0.6, z0, -back, d, 't')
    poly(roof, [P(s - half, z0, -back), P(s + half, z0, -back), P(s, apex, -back)], [-F.N[0], -F.N[1], 0])
  }

  // ===== the building of 1849 and 1902 ==============================================
  // Street front, mirrored about A; garden front, mirrored about B.
  const A = 1.6, B = -1.4, YS = 23.5, YG = -23.2, WS = 8.1, WG = -15.2
  const street: XY[] = [[A + 24, WS], [A + 24, YS], [A + 6.35, YS], [A + 6.35, 26.1], [A + 5.25, 26.1], [A + 5.25, 26.6], [A - 5.25, 26.6], [A - 5.25, 26.1], [A - 6.35, 26.1], [A - 6.35, YS], [A - 24, YS], [A - 24, WS]]
  const garden: XY[] = [[-19.9, WG], [B - 17.1, WG], [B - 17.1, YG], [B - 9.35, YG], [B - 9.35, -25], [B - 6.8, -25], [B - 6.8, -26.1], [B + 6.8, -26.1], [B + 6.8, -25], [B + 9.35, -25], [B + 9.35, YG], [B + 17.1, YG], [B + 17.1, WG], [17.1, WG]]
  /** Two chains share the entablature: architrave, brackets, cornice, metal edge. */
  for (const c of [street, garden]) {
    if (detail) {
      belt(stone, c, 17.95, 18.15, 0, 0.1); belt(stone, c, 18.75, 18.95, 0, 0.16)
      belt(stone, c, 19.35, 19.8, 0, 0.72, 0.78, { top: false }); belt(stone, c, 19.8, EAVE - 0.1, 0.0, 0.78, 0.95)
    } else { belt(stone, c, 18.6, 18.9, 0, 0.14); belt(stone, c, 19.35, EAVE - 0.1, 0.0, 0.78, 0.95) }
    c.slice(1).forEach((q: XY, i: number) => {
      const F = face(c[i], q); if (F.L < 1) return
      const w = detail ? 0.16 : 0.32, n = Math.max(1, Math.round(F.L / (detail ? 0.85 : 1.9)))
      for (let k = 0; k < n; k++) { const s = (F.L * (k + 0.5)) / n; fbox(stone, F, s - w, s + w, detail ? 19.02 : 18.9, 19.36, 0, 0.62, 'kt') }
    })
    belt(roof, c, EAVE - 0.1, EAVE + 0.02, 0.0, 0.98, 0.98, { top: false }); belt(roof, c, EAVE + 0.02, DECK, -0.6, 0.98, -0.6, { bottom: false, top: false })
  }
  {
    const s = moved(street, -0.6), g = moved(garden, -0.6)
    const deck: XY[] = [...s, [-19.9, s[s.length - 1][1]], ...g, [17.1, s[0][1]]]
    for (const t of triangulate(deck)) poly(roof, at(t, DECK), [0, 0, 1])
    for (const [a, b] of [[[-19.9, WS + 0.6], [-19.9, WG]], [[17.1, WG], [17.1, WS + 0.6]], [[A + 23.4, WS], [17.1, WS]], [[-19.9, WS], [A - 23.4, WS]]] as [XY, XY][]) { const F = face(a, b); void F; const G = face(b, a), H = Math.abs(a[0] - b[0]) < 0.1 ? (a[0] < 0 ? face([a[0], WS], [a[0], WG + 0.6]) : face([a[0], WG + 0.6], [a[0], WS])) : G; fbox(roof, H, 0, H.L, 19.9, DECK, -0.05, 0, 'klrb') }
  }
  // strings that run round both parts
  const S1: [number, number] = [11.6, 12.0], S0: [number, number] = [5.65, 6.0]
  const streetLow: XY[][] = [street.slice(0, 5), street.slice(7)]
  for (const c of [...streetLow, garden]) for (const [a, b] of [S1, S0]) {
    if (detail) { belt(stone, c, a, a + 0.18, 0, 0.12, 0.12, { top: false }); belt(stone, c, a + 0.18, b, 0, 0.3, 0.3); if (a > 9) belt(stone, c, b, b + 0.28, 0, 0.09, 0.09, { bottom: false }) } else belt(stone, c, a, b, 0, 0.3)
  }

  // ----- street front, wings: three bays each side ------------------------------------
  const top = 19.4
  for (const g of [1, -1]) {
    const F = g > 0 ? face(street[1], street[2]) : face(street[9], street[10]), ops: Open[] = []
    for (const u of [9.0, 14.65, 20.3]) {
      const s = g > 0 ? 24 - u : u - 6.35
      const lo: Open = { s, w: 1.95, h0: 7.0, h1: 10.35, lights: 2, trans: [9.35] }, up: Open = { s, w: 2.1, h0: 12.8, h1: 15.85, lights: detail ? 2 : 1 }
      ops.push(lo, up); dress(F, lo); dress(F, up, false)
      // blind arch over the upper window, on two short pilasters
      const arch: Open = { s, w: 2.3, h0: 15.95, h1: 17.25, hs: 16.1, head: 'round' }
      surround(stone, F, arch, 0.38, 0.2)
      flat(stone, F, K.shape({ ...arch, h0: 16.0, w: 2.2, h1: 17.2 }), 0.07)
      for (const k of [-1, 1]) {
        fbox(stone, F, s + k * 1.45 - 0.28, s + k * 1.45 + 0.28, 12.28, 15.75, 0, 0.12)
        if (detail) fbox(stone, F, s + k * 1.45 - 0.36, s + k * 1.45 + 0.36, 15.72, 15.98, 0, 0.22)
      }
      if (detail) {
        // the medallion between two garlands
        for (const [r, d] of [[0.46, 0.16], [0.28, 0.24]]) plate(stone, F, Array.from({ length: 12 }, (_: unknown, i: number): XY => [s + r * Math.cos((i * Math.PI) / 6), 16.6 + r * Math.sin((i * Math.PI) / 6)]), 0, d)
        for (const k of [-1, 1]) limb(stone, F.P(s + k * 0.55, 16.65, 0.1), F.P(s + k * 1.0, 16.2, 0.1), 0.15, 0.08, 5)
        fbox(stone, F, s - 0.18, s + 0.18, 17.2, 17.8, 0, 0.26)
      }
    }
    wall(F, 0, top, ops)
    // pilasters between the bays and on the corner
    for (const u of [6.95, 11.83, 17.48, 23.55]) { const s = g > 0 ? 24 - u : u - 6.35, h = u > 23 || u < 7 ? 0.45 : 0.42; fbox(stone, F, s - h, s + h, 12.28, 17.95, 0, 0.1) }
    // plain flank of the front block
    const G = g > 0 ? face(street[0], street[1]) : face(street[10], street[11]), y = (v: number) => (g > 0 ? v - WS : YS - v)
    const sd: Open[] = [{ s: y(11.8), w: 1.95, h0: 7.1, h1: 10.4, lights: 2, trans: [9.4] }, { s: y(9.3), w: 1.05, h0: 3.25, h1: 5.1, glass: 'door' }, { s: y(12.0), w: 0.95, h0: 3.2, h1: 4.85 }, { s: y(15.4), w: 0.95, h0: 3.75, h1: 4.85 }]
    wall(G, 0, top, sd); dress(G, sd[0])
    fbox(stone, G, y(YS - 0.45) - 0.45, y(YS - 0.45) + 0.45, 12.28, 17.95, 0, 0.1)
    if (detail) { fbox(stone, G, y(9.0) - 0.45, y(9.0) + 0.45, 12.28, 17.95, 0, 0.1); for (const h of [13.6, 15.05, 16.5]) fbox(stone, G, 0.95, G.L - 0.95, h, h + 0.07, 0, 0.05) }
    // returns of the middle
    const R = g > 0 ? face(street[2], street[3]) : face(street[8], street[9]), Q = g > 0 ? face(street[3], street[4]) : face(street[7], street[8])
    wall(R, 0, top, []); wall(Q, 0, top, [])
    if (detail) for (const h of [13.4, 14.8, 16.2]) fbox(stone, Q, 0, Q.L, h, h + 0.07, 0, 0.05, 'klr')
  }
  // ----- street front, middle: porch below, loggia above ---------------------------------
  {
    const M = face([A + 5.25, 25.6], [A - 5.25, 25.6]), c = 5.25, E = face([A + 5.25, 26.6], [A - 5.25, 26.6]), O = face([A + 5.25, 27.3], [A - 5.25, 27.3])
    const doors: Open[] = [{ s: c, w: 3.5, h0: 6.0, h1: 10.4, lights: 4, trans: [9.2] }, ...[-1, 1].map((k: number): Open => ({ s: c + k * 3.5, w: 1.65, h0: 6.0, h1: 10.4, lights: 2, trans: [9.2] }))]
    const up: Open[] = [{ s: c, w: 2.7, h0: 12.5, h1: 17.4, hs: 16.05, head: 'round', lights: 3, trans: [16.05] }, ...[-1, 1].map((k: number): Open => ({ s: c + k * 3.42, w: 1.45, h0: 12.5, h1: 15.75, lights: 1, trans: [] }))]
    wall(M, 5.0, 10.4, doors); wall(M, 12.0, 17.95, up)
    surround(stone, M, up[0], 0.34, 0.12)
    if (detail) plate(stone, M, [[c - 0.18, 17.35], [c + 0.18, 17.35], [c + 0.28, 17.95], [c - 0.28, 17.95]], 0, 0.3)
    for (const k of [-1, 1]) {
      // standing figures in the panels beside the arch
      fbox(stone, M, c + k * 3.42 - 0.82, c + k * 3.42 + 0.82, 15.95, 16.15, 0, 0.16)
      flat(stone, M, rect(c + k * 3.42 - 0.72, c + k * 3.42 + 0.72, 16.2, 17.85), 0.07)
      if (detail) for (const j of [-0.42, 0, 0.42]) figure(M, c + k * 3.42 + j, 16.2, 1.5, 0.12, j > 0 ? 1 : -1)
      else fbox(stone, M, c + k * 3.42 - 0.5, c + k * 3.42 + 0.5, 16.2, 17.6, 0, 0.2)
      // antae and columns, upper and lower
      const a = k > 0 ? 2 * c - 0.95 : 0
      fbox(stone, E, a, a + 0.95, 12.0, 17.95, -1, 0, 't'); if (detail) fbox(stone, E, a - (k > 0 ? 0.06 : 0), a + 0.95 + (k > 0 ? 0 : 0.06), 17.55, 17.8, -0.9, 0.08)
      column(M, c + k * 2.2, 0.52, 12.0, 17.95, 0.43, true)
      fbox(stone, O, a, a + 0.95, 6.0, 10.4, -1.7, 0, 't'); if (detail) fbox(stone, O, a - (k > 0 ? 0.06 : 0), a + 0.95 + (k > 0 ? 0 : 0.06), 10.05, 10.3, -1.6, 0.08)
      column(M, c + k * 2.2, 1.18, 6.0, 10.4, 0.48, false)
    }
    // entablatures; the upper one carries the inscription, which is left out
    fbox(stone, E, 0, 2 * c, 17.95, top, -1, 0, 't'); fbox(stone, O, 0, 2 * c, 10.4, 11.6, -1.7, 0, 't')
    const p: XY[] = [[A + c, 26.1], [A + c, 27.3], [A - c, 27.3], [A - c, 26.1]]
    if (detail) { belt(stone, p, 10.95, 11.1, 0, 0.1); belt(stone, p, 11.6, 11.8, 0, 0.22, 0.22, { top: false }); for (let i = 0; i < 9; i++) { const s = 0.5 + (i * (2 * c - 1)) / 8; for (const j of [-0.1, 0.1]) fbox(stone, O, s + j - 0.06, s + j + 0.06, 11.14, 11.55, 0, 0.07, 'k') } }
    belt(stone, p, detail ? 11.8 : 11.6, 12.0, 0, 0.38, 0.38, { top: false })
    poly(stone, at(moved(p, 0.38).concat([[A - c, 25.6], [A + c, 25.6]]), 12.0), [0, 0, 1])
    pediment(E, c, 7.25, EAVE, 22.55, 0.9, 1.75)
    // platform and steps down to the pavement
    box(stone, A - 5.75, A + 5.75, 25.6, 28.0, 0, 6.0, 'bs')
    for (let i = 0; i < 5; i++) { const w = 5.95 + i * 0.2; box(stone, A - w, A + w, 27.6 - i * 0.05, 28.35 + i * 0.35, 0, 5.84 - i * 0.16, 'b') }
    // the ramp up from the west, and the planting beds' low walls
    const x0 = A - 5.75, x1 = A - 23.6, R = face([x0, 28.1], [x1, 28.1]), L = R.L
    plate(stone, R, [[0, 0], [L, 0], [L, 5.45], [0, 6.0]], -1.35, 0, true); box(stone, A + 5.75, A + 23.6, 27.75, 28.1, 0, 5.4, 'b'); box(stone, A + 23.25, A + 23.6, 23.5, 27.75, 0, 5.4, 'bns')
    railing([x0 - 0.1, 28.0], [x1 + 0.1, 28.0], 6.0, 5.45); railing([A + 5.9, 28.2], [A + 6.75, 29.7], 5.85, 5.2); railing([A - 5.9, 28.2], [A - 6.75, 29.7], 5.85, 5.2)
  }
  // attic behind the pediment: stone, a slate mansard, the glazed roof
  {
    const a: Box4 = [A - 6.35, A + 6.35, 10.0, 24.9], c = ringOf(a), loop: XY[] = [c[3], c[0], c[1], c[2]]
    for (let i = 0; i < 4; i++) flat(stone, face(c[i], c[(i + 1) % 4]), rect(0, i % 2 ? 14.9 : 12.7, 20.0, 23.4), 0)
    belt(stone, loop, 23.4, 23.7, 0, 0.22); const n = face(c[2], c[3]); fbox(stone, n, -0.22, n.L + 0.22, 23.4, 23.7, 0, 0.22)
    if (detail) {
      for (const F of [n, face(c[1], c[2]), face(c[3], c[0])]) { const m = Math.round(F.L / 1.6); for (let i = 0; i <= m; i++) { const s = 0.3 + ((F.L - 0.6) * i) / m; fbox(stone, F, s - 0.25, s + 0.25, 21.6, 23.4, 0, 0.12, 'kt') } }
    }
    skirt(roof, grow(a, 0.22), 23.7, [-3.4, 6.6, 10.1, 24.0], 25.2)
    const b: Box4 = [-3.6, 6.8, 9.95, 24.2]
    skirt(panel, b, 25.2, b, 25.4, true); hip(panel, b, 25.4, [A, 13.7], [A, 20.6], 28.0)
    if (detail) { limb(brown, [A, 13.7, 28.02], [A, 20.6, 28.02], 0.07, 0.07, 4); for (const [x, y] of [[-3.5, 24.1], [6.7, 24.1]] as XY[]) limb(brown, [x, y, 25.45], [A, 20.6, 28.0], 0.07, 0.07, 4); for (const [x, y] of [[-3.5, 10.05], [6.7, 10.05]] as XY[]) limb(brown, [x, y, 25.45], [A, 13.7, 28.0], 0.07, 0.07, 4) }
  }
  // slate roofs of the street wings, with the flat houses behind the ridge
  for (const g of [1, -1]) {
    const X = (u: number) => A + g * u, a = X(6.3), b = X(21.9), box4: Box4 = [Math.min(a, b), Math.max(a, b), 10.1, 21.3]
    hip(roof, box4, DECK, g > 0 ? [a, 15.7] : [X(16.6), 15.7], g > 0 ? [X(16.6), 15.7] : [a, 15.7], 23.2, g > 0 ? 'nse' : 'nsw')
    box(roof, Math.min(X(6.3), X(18.1)), Math.max(X(6.3), X(18.1)), 8.3, 13.0, DECK, 21.95, 'b')
    if (detail) { box(roof, X(12.3) - 1.1, X(12.3) + 1.1, 11.6, 13.2, 21.95, 22.75, 'b'); box(brown, X(17.0) - 0.5, X(17.0) + 0.5, 17.1, 17.9, 22.2, 22.85, 'b'); box(panel, X(9.4) - 0.6, X(9.4) + 0.6, 9.4, 10.6, 21.95, 22.2, 'b') }
  }

  // ----- garden front ------------------------------------------------------------------
  const base = (F: Face, ops: Open[]) => rust(F, 2.15, 5.6, ops)
  const sideWin = (F: Face, s: number): Open => { const o: Open = { s, w: 1.95, h0: 7.15, h1: 10.55, lights: 2, trans: [9.6] }; dress(F, o, false); return o }
  for (const g of [1, -1]) {
    const F = g > 0 ? face(garden[10], garden[11]) : face(garden[2], garden[3]), s0 = F.L / 2
    const lo: Open[] = [-0.85, 0.85].map((k: number): Open => ({ s: s0 + k, w: 0.95, h0: 2.95, h1: 4.85 }))
    wall(F, 0, top, [...lo, sideWin(F, s0)]); base(F, lo)
    // the relief: sea gods between two winged boys
    const p0 = s0 - 2.65, p1 = s0 + 2.65
    flat(stone, F, rect(p0, p1, 15.75, 17.7), 0.07)
    fbox(stone, F, p0 - 0.45, p1 + 0.45, 15.5, 15.75, 0, 0.2); fbox(stone, F, p0 - 0.45, p1 + 0.45, 17.7, 17.95, 0, 0.14)
    for (const k of [p0 - 0.2, p1 + 0.2]) fbox(stone, F, k - 0.24, k + 0.24, 15.75, 17.7, 0, 0.14)
    if (detail) {
      const L = (x: number, h: number, x2: number, h2: number, r: number, r2: number, d = 0.12) => limb(stone, F.P(s0 + x, h, d), F.P(s0 + x2, h2, d + 0.03), r, r2, 6)
      fbox(stone, F, p0, p1, 15.75, 16.02, 0, 0.2, 'klrb')
      for (const k of [-1, 1]) { L(k * 2.0, 16.75, k * 1.75, 17.15, 0.17, 0.15); ball(F, s0 + k * 1.68, 17.34, 0.16, 0.13); L(k * 2.0, 16.75, k * 2.3, 16.4, 0.1, 0.06); L(k * 1.95, 17.1, k * 2.4, 17.4, 0.16, 0.05); L(k * 1.75, 17.05, k * 1.35, 17.2, 0.07, 0.05) }
      L(-0.9, 16.2, -0.45, 16.95, 0.26, 0.24); ball(F, s0 - 0.38, 17.22, 0.2, 0.16); L(-0.5, 16.85, -0.95, 16.7, 0.09, 0.07); L(0.05, 16.35, 0.2, 17.0, 0.22, 0.18); ball(F, s0 + 0.2, 17.24, 0.2, 0.14); L(0.25, 16.9, 0.75, 16.85, 0.08, 0.06); L(-0.7, 16.15, 0.9, 16.1, 0.24, 0.2); L(0.9, 16.1, 1.35, 16.35, 0.22, 0.18); L(1.35, 16.35, 1.1, 16.65, 0.14, 0.08)
    } else { fbox(stone, F, p0 + 1.1, p1 - 1.1, 15.95, 17.3, 0, 0.22); for (const k of [p0 + 0.2, p1 - 0.85]) fbox(stone, F, k, k + 0.65, 16.5, 17.45, 0, 0.22) }
    for (const s of [0.4, F.L - 0.4]) fbox(stone, F, s - 0.4, s + 0.4, 12.28, 17.95, 0, 0.1)
    // flank towards the new wing
    const G = g > 0 ? face(garden[11], garden[12]) : face(garden[1], garden[2]), y = (v: number) => (g > 0 ? v - YG : WG - v)
    const fl: Open[] = [-20.4, -16.9].map((v: number): Open => ({ s: y(v), w: 1.15, h0: 2.95, h1: 4.95, glass: 'win' })), cl: Open[] = g > 0 ? [-20.4, -16.9].map((v: number): Open => ({ s: y(v), w: 1.05, h0: 0.95, h1: 1.95 })) : []
    wall(G, 0, top, [...fl, ...cl, sideWin(G, y(-18.65))]); rust(G, 2.2, 5.6, fl); fbox(stone, G, 0, G.L, 2.05, 2.2, 0, 0.14)
    fbox(stone, G, 1.0, G.L - 0.2, 15.6, 15.8, 0, 0.14); if (detail) { fbox(stone, G, 1.0, G.L - 0.2, 17.6, 17.75, 0, 0.1); fbox(stone, G, 1.0, 1.55, 15.8, 17.6, 0, 0.1); fbox(stone, G, G.L - 0.75, G.L - 0.2, 15.8, 17.6, 0, 0.1) }
    { const s = g > 0 ? 0.4 : G.L - 0.4; fbox(stone, G, s - 0.4, s + 0.4, 12.28, 17.95, 0, 0.1) }
    const T = g > 0 ? face(garden[12], garden[13]) : face(garden[0], garden[1]); wall(T, 0, top, [])
    // the step to the middle, and its plain strips
    const R = g > 0 ? face(garden[9], garden[10]) : face(garden[3], garden[4]), Q = g > 0 ? face(garden[8], garden[9]) : face(garden[4], garden[5]), Z = g > 0 ? face(garden[7], garden[8]) : face(garden[5], garden[6])
    wall(R, 0, top, []); wall(Q, 0, top, []); base(R, []); base(Q, []); wall(Z, 0, 12.0, []); base(Z, [])
    { const s = g > 0 ? Q.L - 0.5 : 0.5; fbox(stone, Q, s - 0.5, s + 0.5, 12.28, 17.95, 0, 0.12) }
  }
  {
    const F = face([B - 6.8, -26.1], [B + 6.8, -26.1]), M = shift(F, -1.25), c = 6.8, us = [-3.9, 0, 3.9]
    const lo = us.map((u: number): Open => ({ s: c + u, w: 1.75, h0: 1.75, h1: 4.75, lights: 2, trans: [3.9] })), mi = us.map((u: number): Open => ({ s: c + u, w: 1.95, h0: 7.15, h1: 10.55, lights: 2, trans: [9.6] }))
    wall(F, 0, 12.0, [...lo, ...mi]); base(F, lo); mi.forEach((o: Open) => { dress(F, o, false); if (detail) lathe(stone, ...(F.P(o.s, 0, 0.16).slice(0, 2) as XY), [[0.05, 10.62], [0.22, 10.8], [0.27, 11.1], [0.16, 11.4]], 7) })
    // the loggia: four Ionic columns before three tall arches
    const ar = us.map((u: number): Open => ({ s: c + u, w: 2.45, h0: 12.3, h1: 17.05, hs: 15.82, head: 'round', lights: 3, trans: [13.9, 15.6] }))
    wall(M, 12.0, 17.95, ar); ar.forEach((o: Open) => surround(stone, M, o, 0.3, 0.12))
    poly(stone, [F.P(0, 12, 0), F.P(2 * c, 12, 0), F.P(2 * c, 12, -1.25), F.P(0, 12, -1.25)], [0, 0, 1])
    for (const u of [-5.8, -2, 2, 5.8]) column(F, c + u, -0.62, 12.0, 17.95, 0.47, true)
    for (const u of us) {
      const a = c + u - 1.35, b = c + u + 1.35
      fbox(stone, F, a, b, 12.75, 12.95, -0.5, -0.1); fbox(stone, F, a, b, 12.0, 12.14, -0.5, -0.12, 'kb')
      if (detail) for (let i = 0; i < 8; i++) { const p = F.P(a + 0.17 + ((b - a - 0.34) * i) / 7, 0, -0.3); lathe(stone, p[0], p[1], [[0.07, 12.14], [0.12, 12.35], [0.06, 12.75]], 6, { top: false }) } else fbox(stone, F, a, b, 12.14, 12.75, -0.42, -0.2)
    }
    // returns of the recess and the entablature over it
    for (const [p, q, n] of [[0, 0.02, 1], [2 * c, 0, -1]] as number[][]) { void q; poly(stone, [F.P(p, 12, -1.25), F.P(p, 12, -1.1), F.P(p, 17.95, -1.1), F.P(p, 17.95, -1.25)], [F.t[0] * n, F.t[1] * n, 0]) }
    fbox(stone, F, 0, 2 * c, 17.95, top, -1.25, 0, 't')
    pediment(F, c, 7.7, EAVE, 22.25, 0.9, 1.2)
  }
  // attic over the middle and its long roof-light
  {
    const a: Box4 = [B - 9.35, B + 9.35, -24.9, -14.3], c = ringOf(a), R: XY[] = [c[3], c[0], c[1], c[2], c[3]]
    for (let i = 0; i < 4; i++) { const F = face(c[i], c[(i + 1) % 4]); flat(stone, F, rect(0, F.L, 20.0, 22.2), 0) }
    belt(stone, R.slice(0, 4), 22.2, 22.5, 0, 0.25); { const F = face(c[2], c[3]); fbox(stone, F, -0.25, F.L + 0.25, 22.2, 22.5, 0, 0.25) }
    if (detail) for (const F of [face(c[0], c[1]), face(c[1], c[2]), face(c[3], c[0])]) { const m = Math.round(F.L / 2.6); for (let i = 0; i <= m; i++) { const s = 0.4 + ((F.L - 0.8) * i) / m; fbox(stone, F, s - 0.35, s + 0.35, DECK, 22.2, 0, 0.12, 'kbt') } }
    lantern(grow(a, 0.25), 22.5, [-8.3, 5.4, -22.7, -16.5], 24.3, [-6, -19.6], [3.1, -19.6], 26.5)
    if (detail) for (const x of [-3.7, -1.45, 0.8]) for (const [y0] of [[-22.8], [-16.4]]) limb(brown, [x, y0, 24.68], [x, -19.6, 26.53], 0.06, 0.06, 4)
  }
  // ----- the smaller roof-lights, the raised middle and the plant ------------------------
  const LS: [Box4, Box4, number, XY, XY, number][] = [
    [[-17.4, -10.9, -22.6, -15.0], [-16.3, -11.9, -21.3, -16.3], 22.0, [-14.1, -18.8], [-14.1, -18.8], 23.6],
    [[8.1, 14.9, -22.6, -15.0], [9.1, 13.5, -21.3, -16.3], 22.0, [11.3, -18.8], [11.3, -18.8], 23.6],
    [[-13.6, -4.5, -2.5, 8.2], [-12, -5.9, -0.9, 6], 22.3, [-8.95, 1.5], [-8.95, 3.6], 24.2],
    [[-13.6, -5.8, -14.2, -4.1], [-12.1, -5.9, -12.6, -5.6], 22.3, [-9, -10.2], [-9, -8], 24.2],
    [[7.9, 16.4, -1.1, 7.8], [9.1, 15.3, 0.1, 6.3], 21.9, [12.2, 2.5], [12.2, 4], 23.8],
    [[8.3, 16.5, -14, -3.3], [9.3, 15.3, -12.9, -4.5], 21.9, [12.3, -10.4], [12.3, -7], 23.7],
  ]
  for (const [a, b, zb, r0, r1, zr] of LS) {
    lantern(a, DECK, b, zb, r0, r1, zr)
    if (detail) for (const [x, y] of ringOf(grow(b, 0.05))) { const r = y < (b[2] + b[3]) / 2 ? r0 : r1; limb(brown, [x, y, zb + 0.36], [r[0], r[1], zr + 0.02], 0.055, 0.055, 4) }
  }
  box(brown, -4.4, 7.8, -7.1, 8.2, DECK, 24.1, 'bt'); box(roof, -4.65, 8.05, -7.35, 8.45, 24.1, 24.4, ''); box(roof, -2.5, 5.5, -3.1, 6.6, 24.4, 24.75, 'b')
  box(brown, 3.3, 8.1, -14.2, -10.7, DECK, 24.2, 'bt'); box(roof, 3.15, 8.25, -14.25, -10.55, 24.2, 24.5, '')
  box(panel, -3.4, 1.9, -13.2, -9.4, DECK, 22.7, 'b')
  if (detail) {
    railing([-2.8, -3.4], [5.8, -3.4], 24.4, 24.4); railing([5.8, -3.4], [5.8, 6.9], 24.4, 24.4); railing([5.8, 6.9], [-2.8, 6.9], 24.4, 24.4); railing([-2.8, 6.9], [-2.8, -3.4], 24.4, 24.4)
    for (let i = 0; i < 6; i++) lathe(brown, -2.9 + i * 0.86, -12.5, [[0.33, 22.7], [0.33, 22.95]], 8)
    for (let i = 0; i < 6; i++) lathe(brown, -2.9 + i * 0.86, -11.5, [[0.33, 22.7], [0.33, 22.95]], 8)
    box(panel, -3.6, 6.4, -9.0, -7.9, 22.2, 22.8, ''); for (const x of [-3.3, 1.4, 6.0]) box(brown, x - 0.1, x + 0.1, -8.6, -8.3, DECK, 22.2, 'bt')
    for (let i = 0; i < 8; i++) lathe(brown, -3.0 + i * 1.25, -8.45, [[0.36, 22.8], [0.36, 23.0]], 8)
  }
  // flat glazing in the west roof
  for (const [y0, y1, n] of [[0.2, 7.0, 5], [-12.2, -6.2, 4]]) { box(panel, -18.9, -14.3, y0, y1, DECK, DECK + 0.3, 'b'); if (detail) for (let i = 0; i <= n; i++) { const y = y0 + ((y1 - y0) * i) / n; box(brown, -18.95, -14.25, y - 0.06, y + 0.06, DECK + 0.2, DECK + 0.42, 'b') } }

  // ===== the wings of 2011 =========================================================
  // Dark core; panels and glass hung in front of it, open joints between them.
  const wing = (g: number) => {
    const xo = g > 0 ? 38 : -37.8, xi = g > 0 ? 17.1 : -19.9, xn = g > 0 ? A + 24 : A - 24, N = WS, S = WG
    /** Ground on each side (map terrain), low edge of the glass. */
    const gr = (x: number, y: number) => (g > 0 ? Math.max(0.12, (y > 0 ? 1.8 + (38 - x) * 0.055 : 0.12 + (38 - x) * 0.018) * 1 + (x > 37.9 && y < N ? -0.0 : 0)) : y < S + 0.5 ? 2.0 + (-20 - x) * 0.055 : 3.0)
    const chain: XY[] = g > 0 ? [[xi, S], [xo, S], [xo, N], [xn, N]] : [[xn, N], [xo, N], [xo, S], [xi, S]]
    const c = 0.16, inner = moved(chain, -c)
    for (let i = 0; i < 3; i++) {
      const F = face(chain[i], chain[i + 1]), Q = face(inner[i], inner[i + 1])
      flat(brown, Q, rect(i === 0 ? -0.3 : 0, Q.L + (i === 2 ? 0.3 : 0), 0, 20.1), 0)
      const n = Math.round(F.L / (i === 1 ? 2.55 : 2.24)), J = detail ? 0.035 : 0, m = detail ? n : 1
      const lowZ = (s: number) => { const p = F.P(s, 0); return g > 0 && i === 1 ? Math.max(0.12, 0.12 + (p[1] - S) * 0.08) : gr(p[0], p[1]) }
      for (let k = 0; k < m; k++) {
        const a = (F.L * k) / m + (k ? J : 0), b = (F.L * (k + 1)) / m - (k < m - 1 ? J : 0)
        for (const [z0, z1] of [[6.0, 11.65], [12.1, 16.2]]) plate(panel, F, rect(a, b, z0, z1), -c, 0)
        plate(teal, F, rect(a, b, 16.3, 19.75), -c, -0.03)
        const za = Math.max(lowZ(a), lowZ(b))
        const hi = g > 0 ? 2.0 : 0
        if (detail) { if (hi > za + 0.4) { plate(teal, F, [[a, za], [b, za], [b, hi - 0.06], [a, hi - 0.06]], -c, -0.03); plate(teal, F, rect(a, b, hi + 0.06, 5.45), -c, -0.03) } else plate(teal, F, rect(a, b, za, 5.45), -c, -0.03) } else plate(teal, F, [[a, lowZ(a)], [b, lowZ(b)], [b, 5.45], [a, 5.45]], -c, -0.03)
        if (detail) { const t = (a + b) / 2; for (const [z0, z1] of [[16.3, 19.75], [Math.max(za, 2.1), 5.45]]) fbox(brown, F, t - 0.05, t + 0.05, z0, z1, -0.03, 0.035, 'ktb') }
      }
      // the two bands of moving light, dark by day
      if (detail) for (const [z0, z1] of [[5.52, 5.93], [11.71, 12.04]]) fbox(brown, F, 0, F.L, z0, z1, -c, -0.06)
    }
    // the band under the roof and the roof's low pyramid
    belt(brown, chain, 19.82, 20.35, -c, 0); belt(roof, chain, 20.35, 20.5, -0.3, -0.12)
    const e = moved(chain, -0.3), ys = [Math.min(...e.map((p: XY) => p[1])), Math.max(...e.map((p: XY) => p[1]))]
    const x = g > 0 ? [xi, e[1][0]] : [e[1][0], xi], r: XY = [g > 0 ? 21.8 : -24.1, -3.6]
    const a: Box4 = [x[0], x[1], ys[0], ys[1]]
    hip(roof, a, 20.5, r, r, 20.8, g > 0 ? 'nse' : 'nsw'); hip(roof, a, 20.5, r, r, 20.8, g > 0 ? 'w' : 'e')
    box(roof, Math.min(xi, xn), Math.max(xi, xn), N - 0.45, N + 0.1, 20.2, 20.5, 'bn')
    // glazed slot where the wing meets the old house, a vent box
    { const q = g > 0 ? 17.6 : -20.4; box(panel, q - 0.45, q + 0.45, S + 0.6, N - 0.4, 20.4, 20.98, 'b'); box(brown, g > 0 ? 20.2 : -23.6, g > 0 ? 20.9 : -22.9, 0.5, 3.5, 20.5, 21.5, 'b') }
    if (detail) for (const [u, v] of [[0.35, 0.2], [0.35, 0.8], [0.7, 0.25], [0.7, 0.75]]) lathe(brown, a[0] + (a[1] - a[0]) * u, a[2] + (a[3] - a[2]) * v, [[0.16, 20.5], [0.16, 21.05]], 6)
  }
  wing(1); wing(-1)
  // doors in the wings: a glass porch near the east wing's corner, a glazed door to the west terrace
  { const F = face([38, WG], [38, WS]); fbox(brown, F, 20.2, 22.9, 0.9, 4.5, 0, 0.55); flat(teal, F, rect(20.4, 21.5, 1.45, 4.25), 0.61); flat(teal, F, rect(21.6, 22.7, 1.45, 4.25), 0.61) }
  { const F = face([-37.8, WG], [-19.9, WG]); fbox(brown, F, 10.6, 13.6, 1.9, 5.0, -0.03, 0.12); flat(teal, F, rect(10.8, 12.0, 2.45, 4.8), 0.18); flat(teal, F, rect(12.2, 13.4, 2.45, 4.8), 0.18) }

  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [S(stone, finish('sandstone', 0xb4aa96)), S(panel, finish('pale-panel', 0xd4cfc4)), S(roof, finish('roof-grey', 0x939b9f)), S(brown, finish('brown-metal', 0x5f5557)), S(win, { ...finish('window', 0x55656f), roughness: 0.35 }), S(teal, windowVariant(2, 0x86a9aa))]
}
if (import.meta.main) await save('bremen-kunsthalle', build)
