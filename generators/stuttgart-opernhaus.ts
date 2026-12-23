/**
 * Opernhaus Stuttgart: the Grosses Haus of the Staatstheater (Max Littmann,
 * 1909-12), a sandstone opera house with a curved colonnade to the Eckensee.
 *
 *   bun generators/stuttgart-opernhaus.ts
 *     -> models/stuttgart-opernhaus.glb and .detail.glb
 *
 * It also exports the facade tools stuttgart-koenigsbau.ts builds with (shift,
 * sweep, wallOpen); the build itself runs only as main.
 *
 * Frame: anchor 9.184567, 48.779570, bearing 114.4. -y is the curved front to
 * the Eckensee (compass 294), +x the side to the Landtag, -x the side to the
 * Schauspielhaus, +y the rear on Konrad-Adenauer-Strasse. y = 0 (z here) lies
 * at about 243.4 m a.s.l., 0.3 m under the lowest map terrain in the footprint.
 *
 * Sources
 * - OSM (ODbL): way/442911745, plan; its part way/425339669 (side porch)
 *   and way/442911741 (a 4 m2 sliver under the west cornice) go with it.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de:
 *   heights of cornices, parapets, roofs, tower; roof colours and vents.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Baden-Württemberg Stuttgart 01.jpg", Calips, CC BY-SA 3.0 (front, sunlit)
 *   "Oper Stuttgart Außen.jpg", Max Littmann, Public domain (1912)
 *   "Opera house in Stuttgart.jpg", Дидаскалос, CC BY-SA 4.0 (front)
 *   "Opernhaus Stuttgart Januar 2017.jpg", Felix König, CC BY 3.0 (front)
 *   "Opernhaus in Stuttgart.jpg", Robert von Oliva (naruciakk), CC0 (2022)
 *   "S-Staatstheater-1.jpg", SchiDD, CC BY-SA 4.0 (front, 2016)
 *   "Staatstheater Stuttgart - Großes Haus - Stuttgart, Germany - DSC02605.jpg", Daderot, CC0 (front and left corner)
 *   "Staatstheater Stuttgart - Opernhaus.JPG", Stef99, CC BY-SA 3.0 (night)
 *   "Staatstheater Stuttgart - panoramio.jpg", Baden de, CC BY 3.0 (front)
 *   "Staatstheater Stuttgart Großes Haus Seitenansicht.jpg", Andreas Praefcke, CC BY 3.0 (the side to the Landtag, 2008)
 *   "Landappbw 293875 1817 Konrad-Adenauer-Straße Stuttgart.jpg", Martin Hahn, CC0 (rear)
 *   "Staatstheater Stuttgart 2021.jpg", Choinowski, CC BY-SA 4.0 (2021)
 *   "Staatsthetaer Stuttgart vom Fernsehturm.jpg", Andreas Praefcke, CC BY 3.0 (rear and roofs from above)
 *   "Theater Stuttgart Grundriss.jpg", Max Littmann, Public domain (floor plan)
 *
 * Measured: plan, all roof and cornice heights (lidar, LoD2). Scaled from photos
 * on those heights: the six pairs of columns, the seven doors and arched windows,
 * the ten attic figures, window rows of the front, the Landtag side and the
 * upper rear. Estimated: depths of mouldings and reveals, number of risers.
 * Inferred: the side to the Schauspielhaus mirrors the other wing (its transept
 * is left plain where no photo shows it), the lower rear windows (partly hidden
 * by trees in the photos), the artists' entrance (from Littmann's plan), the
 * dark front part of the auditorium roof (seen in the orthophoto only).
 * Left out: banners, flags, the statues' identities (they are type figures),
 * the bridge way/452120804 to the 1962 building, the glass Theaterpavillon and
 * the steel canopy roof, all drawn by the map.
 * Night: the curved front with its attic is floodlit ("Staatstheater Stuttgart -
 * Opernhaus.JPG"); no night photo of the sides or the rear was found.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, makeKit, offset, poly, triangulate, writeModel, type Face, type XY } from './stuttgart-grabkapelle'

// ===== Facade tools ================================================================
/** A polyline moved to the right of travel by o, mitred; ends square, or closed. */
export function shift(pts: XY[], o: number, closed = false): XY[] {
  if (Math.abs(o) < 1e-9) return pts
  if (closed) return offset(pts, o)
  const nrm = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  return pts.map((p: XY, i: number): XY => {
    const n0 = i > 0 ? nrm(pts[i - 1], p) : nrm(p, pts[1]), n1 = i < pts.length - 1 ? nrm(p, pts[i + 1]) : n0
    const k = 1 + n0[0] * n1[0] + n0[1] * n1[1]
    return [p[0] + ((n0[0] + n1[0]) * o) / k, p[1] + ((n0[1] + n1[1]) * o) / k]
  })
}
/**
 * A moulding: the profile [out, z] (upwards along the outside) swept along a
 * polyline whose outside lies to the right of travel. `caps` closes the ends
 * of an open run against the wall line. `parts` may differ by profile step.
 */
export function sweep(part: Part | Part[], pts: XY[], prof: [number, number][], o: { closed?: boolean; caps?: boolean | 'start' | 'end' } = {}) {
  const L = prof.map(([d]) => shift(pts, d, o.closed)), n = pts.length, at = (k: number, i: number): V3 => [L[k][i][0], L[k][i][1], prof[k][1]]
  const pk = (k: number): Part => (Array.isArray(part) ? part[Math.min(k, part.length - 1)] : part)
  for (let i = 0; i < (o.closed ? n : n - 1); i++) {
    const j = (i + 1) % n, l = Math.hypot(pts[j][0] - pts[i][0], pts[j][1] - pts[i][1]), nx = (pts[j][1] - pts[i][1]) / l, ny = -(pts[j][0] - pts[i][0]) / l
    for (let k = 0; k < prof.length - 1; k++) {
      const dd = prof[k + 1][0] - prof[k][0], dz = prof[k + 1][1] - prof[k][1]
      poly(pk(k), [at(k, i), at(k, j), at(k + 1, j), at(k + 1, i)], [nx * dz, ny * dz, -dd])
    }
  }
  if (!o.closed && o.caps) for (const [i, k] of [[0, 1], [n - 1, n - 2]]) {
    if ((o.caps === 'start' && i > 0) || (o.caps === 'end' && i === 0)) continue
    const l = Math.hypot(pts[i][0] - pts[k][0], pts[i][1] - pts[k][1]), t: XY = [(pts[i][0] - pts[k][0]) / l, (pts[i][1] - pts[k][1]) / l]
    const F = i === 0 ? face(pts[0], pts[1]) : face(pts[n - 2], pts[n - 1]), s = i === 0 ? 0 : F.L
    const ring: XY[] = prof.map(([d, z]): XY => [d, z])
    if (Math.abs(ring[0][0] - ring[ring.length - 1][0]) + Math.abs(ring[0][1] - ring[ring.length - 1][1]) < 1e-6) ring.pop()
    for (const q of triangulate(ring)) poly(pk(0), q.map(([d, z]: XY): V3 => F.P(s, z, d)), [t[0], t[1], 0])
  }
}

export type Opening = {
  s: number; w: number; h0: number; h1: number
  /** depth of the reveal (High) */ dep?: number
  /** panes across and up (High); 0 = one plain panel */ nx?: number; ny?: number
  /** what fills it */ fill?: Part; frame?: Part
}
/**
 * A flat wall s0..s1, z0..z1 with openings cut into it. High: real reveals, a
 * frame panel at the back with the panes standing 6 cm proud of it. Low: a
 * whole wall with the panes 6 cm proud. Openings of one column share `s`.
 */
export function wallOpen(detail: boolean, wall: Part, F: Face, s0: number, s1: number, z0: number, z1: number, ops: Opening[], win: Part, frame: Part, reveal: Part = wall) {
  const P = F.P, N = F.N, T: V3 = [F.t[0], F.t[1], 0], MT: V3 = [-T[0], -T[1], 0]
  const q = (p: Part, a: number, b: number, c: number, d: number, dd = 0) => { if (b - a > 1e-6 && d - c > 1e-6) poly(p, [P(a, c, dd), P(b, c, dd), P(b, d, dd), P(a, d, dd)], N) }
  if (!detail) {
    q(wall, s0, s1, z0, z1)
    for (const o of ops) q(o.fill ?? win, o.s - o.w / 2, o.s + o.w / 2, o.h0, o.h1, 0.058)
    return
  }
  const cols = [...new Set(ops.map((o) => o.s))].sort((a, b) => a - b)
  let s = s0
  for (const c of cols) {
    const mine = ops.filter((o) => o.s === c).sort((a, b) => a.h0 - b.h0), W = Math.max(...mine.map((o) => o.w))
    q(wall, s, c - W / 2, z0, z1); s = c + W / 2
    let z = z0
    for (const o of mine) {
      q(wall, c - W / 2, c + W / 2, z, o.h0)
      const a = c - o.w / 2, b = c + o.w / 2, D = -(o.dep ?? 0.25)
      q(wall, c - W / 2, a, o.h0, o.h1); q(wall, b, c + W / 2, o.h0, o.h1)
      z = o.h1
      poly(reveal, [P(a, o.h0, D), P(a, o.h0, 0), P(a, o.h1, 0), P(a, o.h1, D)], T)
      poly(reveal, [P(b, o.h0, D), P(b, o.h0, 0), P(b, o.h1, 0), P(b, o.h1, D)], MT)
      poly(reveal, [P(a, o.h0, D), P(b, o.h0, D), P(b, o.h0, 0), P(a, o.h0, 0)], [0, 0, 1])
      poly(reveal, [P(a, o.h1, D), P(b, o.h1, D), P(b, o.h1, 0), P(a, o.h1, 0)], [0, 0, -1])
      if (!o.nx) { q(o.fill ?? win, a, b, o.h0, o.h1, D); continue }
      q(o.frame ?? frame, a, b, o.h0, o.h1, D)
      const ny = o.ny ?? 2, g = 0.1, pw = (o.w - g * (o.nx + 1)) / o.nx, ph = (o.h1 - o.h0 - g * (ny + 1)) / ny
      for (let i = 0; i < o.nx; i++) for (let j = 0; j < ny; j++) q(o.fill ?? win, a + g + i * (pw + g), a + g + i * (pw + g) + pw, o.h0 + g + j * (ph + g), o.h0 + g + j * (ph + g) + ph, D + 0.06)
    }
    q(wall, c - W / 2, c + W / 2, z, z1)
  }
  q(wall, s, s1, z0, z1)
}

const rad = (d: number) => (d * Math.PI) / 180

// ===== The opera house ============================================================
const CY = -18.7 // centre of the front's curves (on the axis)
const RC = 29.0, RE = 29.45, RW = 26.9, RD = 24.0 // columns, entablature, loggia's back wall, attic drum
const ST = 11.2 // degrees from pair to pair
const PO = 2.05 // the loggia's floor
const XW = 23.55, YF = -41.2, XA = 18.6 // front wings, their face, attic
const Z1 = 15.05 // main cornice, top
const Z2 = 20.4 // upper cornice, top
const P2 = 21.35 // its parapet
const pol = (a: number, r: number): XY => [r * Math.sin(rad(a)), CY - r * Math.cos(rad(a))]
const arc = (r: number, a: number[]): XY[] => a.map((d: number) => pol(d, r))

export function buildOper(detail: boolean) {
  const K = makeKit(detail)
  const { fbox, box, lathe, limb, column } = K
  const stone = new Part(), cream = new Part(), copper = new Part(), slate = new Part(), win = new Part(), wood = new Part()
  const parts = { stone, cream, copper, slate, win, wood }
  const both = (f: (g: number) => void) => { f(-1); f(1) }
  let last = 0
  const mark = (label: string) => {
    const n = Object.values(parts).reduce((s: number, p: Part) => s + p.triangles, 0)
    if (process.argv.includes('--profile')) console.log(`${detail ? 'D' : 'L'} ${label}: ${n - last}`)
    last = n
  }
  const wall = (F: Face, z0: number, z1: number, ops: Opening[], s0 = 0, s1 = F.L) => wallOpen(detail, stone, F, s0, s1, z0, z1, ops, win, cream)

  const CORN: [number, number][] = detail
    ? [[0, 13.95], [0.14, 14.0], [0.14, 14.3], [0.3, 14.36], [0.3, 14.55], [0.78, 14.62], [0.78, 14.95], [-0.05, Z1]]
    : [[0, 14.1], [0.75, 14.55], [0.75, Z1], [-0.05, Z1]]
  const UPPER: [number, number][] = detail
    ? [[0, 19.45], [0.12, 19.5], [0.12, 19.8], [0.55, 19.95], [0.55, 20.3], [-0.06, Z2], [-0.06, P2 - 0.2], [0.06, P2 - 0.15], [0.06, P2], [-0.5, P2], [-0.5, 20.9]]
    : [[0, 19.6], [0.5, 19.95], [0.5, Z2], [-0.06, Z2], [-0.06, P2], [-0.5, P2], [-0.5, 20.9]]

  /** The main cornice. On the west it stops 0.5 m out (0.78 elsewhere), clear of the neighbouring pavilion on the map's grid. */
  const cornice = (pts: XY[]) => {
    const t = new Part(); sweep(t, pts, CORN)
    for (let i = 0; i < t.pos.length; i += 9) { const v = (k: number): V3 => [Math.max(-XW - 0.5, t.pos[i + k * 3]), -t.pos[i + k * 3 + 2], t.pos[i + k * 3 + 1]]; stone.tri(v(0), v(1), v(2)) }
  }
  /** Dentils along one straight run under the main cornice. */
  const dentils = (F: Face, z: number, s0 = 0.1, s1 = F.L - 0.1, d = 0.14) => {
    if (!detail) return
    const n = Math.max(1, Math.round((s1 - s0) / 1.0)), st = (s1 - s0) / n
    for (let i = 0; i < n; i++) fbox(stone, F, s0 + st * (i + 0.28), s0 + st * (i + 0.72), z, z + 0.2, d, d + 0.2, 'kt')
  }
  /** A balustrade along a run: foot, rail, balusters (High), pedestals at the given distances. */
  const balus = (pts: XY[], z0: number, peds: [number, number][][], top = 1.2) => {
    // peds: per segment-run face, list of [centre, width]; the run is given as faces between consecutive pts
    if (!detail) sweep(stone, pts, [[-0.05, z0], [-0.05, z0 + top], [-0.36, z0 + top], [-0.36, z0]], { caps: true })
    else {
      sweep(stone, pts, [[-0.02, z0], [-0.02, z0 + 0.22], [-0.42, z0 + 0.22], [-0.42, z0]], { caps: true })
      sweep(stone, pts, [[0, z0 + top - 0.24], [0, z0 + top - 0.02], [-0.44, z0 + top - 0.02], [-0.44, z0 + top - 0.24], [0, z0 + top - 0.24]], { caps: true })
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const F = face(pts[i], pts[i + 1]), mine = (peds[i] ?? []).slice().sort((a: [number, number], b: [number, number]) => a[0] - b[0])
      for (const [c, w] of mine) fbox(stone, F, c - w / 2, c + w / 2, z0, z0 + top + (detail ? 0.04 : -0.05), detail ? -0.52 : -0.36, 0.08, detail ? 'b' : 'bk')
      if (!detail) continue
      let s = 0
      const run = (a: number, b: number) => {
        const n = Math.round((b - a) / 0.6)
        for (let k = 0; k < n; k++) { const m = a + ((b - a) * (k + 0.5)) / n; fbox(stone, F, m - 0.13, m + 0.13, z0 + 0.22, z0 + top - 0.24, -0.31, -0.13, 'tb') }
      }
      for (const [c, w] of mine) { if (c - w / 2 - s > 0.3) run(s, c - w / 2); s = c + w / 2 }
      if (F.L - s > 0.3) run(s, F.L)
    }
  }
  /** Channelled ashlar: raised courses between z0 and z1, broken round the openings (High). */
  const courses = (F: Face, z0: number, z1: number, n: number, ops: Opening[], s0 = 0.06, s1 = F.L - 0.06, pad = 0.12) => {
    if (!detail) return
    const h = (z1 - z0) / n
    for (let i = 0; i < n; i++) {
      const a = z0 + i * h + 0.04, b = z0 + (i + 1) * h - 0.04
      let s = s0
      for (const o of ops.filter((x: Opening) => x.h0 < b + 0.05 && x.h1 > a - 0.05).sort((x: Opening, y: Opening) => x.s - y.s)) { if (o.s - o.w / 2 - pad > s) fbox(stone, F, s, o.s - o.w / 2 - pad, a, b, 0, 0.08, 'k'); s = o.s + o.w / 2 + pad }
      if (s1 > s) fbox(stone, F, s, s1, a, b, 0, 0.08, 'k')
    }
  }
  /** The two main storeys' window strip: a raised stone frame round both windows. */
  const strip = (F: Face, s: number, h0: number, h1: number, w = 1.95, mid?: [number, number]) => {
    if (!detail) return
    both((g) => fbox(stone, F, s + g * (w / 2 - 0.13) - 0.13, s + g * (w / 2 - 0.13) + 0.13, h0, h1, 0, 0.12, 'ktb'))
    fbox(stone, F, s - w / 2, s + w / 2, h1, h1 + 0.3, 0, 0.16, 'klr')
    if (mid) { fbox(stone, F, s - w / 2 + 0.26, s + w / 2 - 0.26, mid[0], mid[0] + 0.16, 0, 0.12, 'klr') }
  }
  const keystones = (F: Face, o: Opening) => { if (detail) for (const g of [-1, 0, 1]) { const w = 0.17; poly(stone, [F.P(o.s + g * 0.36 - w, o.h1 + 0.02, 0.14), F.P(o.s + g * 0.36 + w, o.h1 + 0.02, 0.14), F.P(o.s + g * 0.5 + w, o.h1 + 0.85, 0.14), F.P(o.s + g * 0.5 - w, o.h1 + 0.85, 0.14)], F.N) } }

  /** A wing's outer wall: basement lights, ground floor, two main storeys. `at` = window axes. */
  const wing = (F: Face, at: number[], o: { base?: boolean; skipLow?: (s: number) => boolean; skipMid?: (s: number) => boolean; gz?: number } = {}) => {
    const g = o.gz ?? 0, ops: Opening[] = []
    for (const s of at) {
      const low = o.skipLow?.(s), mid = o.skipMid?.(s)
      if (!low) ops.push({ s, w: 1.0, h0: 3.45 + g, h1: 5.0, nx: 2, ny: 2 })
      if (detail) { if (o.base !== false && !low) ops.push({ s, w: 0.8, h0: 1.0, h1: 1.65 }); if (!mid) ops.push({ s, w: 1.3, h0: 7.5, h1: 9.95, nx: 2, ny: 3 }); ops.push({ s, w: 1.3, h0: 11.2, h1: 12.85, nx: 2, ny: 2 }) }
      else ops.push({ s, w: 1.35, h0: mid ? 11.2 : 7.5, h1: 12.85 })
    }
    wall(F, 0, CORN[0][1], ops)
    if (!detail) return
    for (const s of at) { strip(F, s, o.skipMid?.(s) ? 10.9 : 7.05, 13.15, 1.95, [10.6, 11.0]); if (!o.skipLow?.(s)) keystones(F, { s, w: 1, h0: 0, h1: 5.0 }) }
    courses(F, 2.0, 5.9, 4, ops.filter((x) => x.h1 < 6))
  }

  // ===== The front: loggia, wings, drum ==================================================
  const S0 = 2.53, SP = 3.31, WAX = Array.from({ length: 11 }, (_: unknown, i: number) => S0 + SP * i)
  const LS = YF, LE = -3.9 // the wings' long sides
  const EA = Math.acos((CY - YF) / RE) * (180 / Math.PI) // where the curve meets the wing's face
  const cut = detail ? 3.733333 : 5.6
  const angs = [-EA, ...Array.from({ length: Math.round((2 * (detail ? 37.33333 : 33.6)) / cut) + 1 }, (_: unknown, i: number) => (detail ? -37.33333 : -33.6) + i * cut).filter((a: number) => Math.abs(a) < 38), EA]
  const curve = arc(RE, angs)
  const FL = face([-XW, LE], [-XW, LS]), FR = face([XW, LS], [XW, LE])
  // sides: the left one is overbuilt by the link to the administration building between y -34.4 and -23
  wing(FR, WAX, { skipLow: (s) => s > 7 && s < 18.2 })
  const link = (s: number) => { const y = LE - s; return y > -34.6 && y < -22.6 }
  wing(FL, WAX.map((s: number) => FL.L - s), { skipLow: link, skipMid: link })
  // the wing faces that hold the curve
  both((g) => {
    const F = g < 0 ? face([-XW, YF], [curve[0][0], YF]) : face([curve[curve.length - 1][0], YF], [XW, YF])
    wall(F, 0, CORN[0][1], [])
    courses(F, 2.0, 5.9, 4, [], g < 0 ? 0.06 : 0.02, F.L - (g < 0 ? 0.02 : 0.06))
    const sd = g < 0 ? face([-XW, LE], [-XW, LS]) : FR
    // plinth and string course round the wing
    const line: XY[] = g < 0 ? [sd.a, [-XW, YF], [curve[0][0], YF]] : [[curve[curve.length - 1][0], YF], [XW, YF], sd.b]
    sweep(stone, line, [[0, 0.02], [0.1, 0.02], [0.1, 1.85], [0, 1.95]], { caps: g < 0 ? 'end' : 'start' })
    sweep(stone, line, detail ? [[0, 5.98], [0.16, 6.05], [0.16, 6.35], [0, 6.45]] : [[0, 5.95], [0.16, 6.05], [0.16, 6.35], [0, 6.45]], { caps: g < 0 ? 'end' : 'start' })
  })
  const front: XY[] = [[-XW, LE], [-XW, YF], ...curve, [XW, YF], [XW, LE]]
  cornice(front)
  dentils(FL, 14.34); dentils(FR, 14.34)
  if (detail) for (let i = 1; i < front.length - 2; i++) dentils(face(front[i], front[i + 1]), 14.34, 0.03, Math.hypot(front[i + 1][0] - front[i][0], front[i + 1][1] - front[i][1]) - 0.03)
  // entablature over the columns: face, soffit and inner face of the beam, then the dark ceiling
  const ZA = 12.95, wallA = angs
  sweep([stone, stone], curve, [[0, ZA], [0, CORN[0][1]]])
  sweep(stone, curve, [[-0.95, ZA], [0, ZA]])
  for (let i = 0; i < angs.length - 1; i++) {
    const [a, b] = [wallA[i], wallA[i + 1]], A = pol(a, RE), B = pol(b, RE), A1 = pol(a, RE - 0.95), B1 = pol(b, RE - 0.95), A2 = pol(a, RW - 0.4), B2 = pol(b, RW - 0.4)
    poly(slate, [[...A1, ZA], [...B1, ZA], [...B2, ZA], [...A2, ZA]] as V3[], [0, 0, -1])
    void A; void B
  }
  // the deck over the loggia
  const deckIn = arc(RD - 0.2, angs.map((a: number) => (a * 50.6) / EA))
  for (let i = 0; i < angs.length - 1; i++) poly(slate, [[...curve[i], Z1 - 0.05], [...curve[i + 1], Z1 - 0.05], [...deckIn[i + 1], Z1 - 0.05], [...deckIn[i], Z1 - 0.05]] as V3[], [0, 0, 1])
  both((g) => {
    // the wings' copper decks
    const c = g < 0 ? curve[0] : curve[curve.length - 1], di = g < 0 ? deckIn[0] : deckIn[deckIn.length - 1]
    poly(copper, [[g * XW, YF, Z1 - 0.05], [g * XW, LE, Z1 - 0.05], [g * (XA - 0.2), LE, Z1 - 0.05], [di[0], di[1], Z1 - 0.05], [c[0], c[1], Z1 - 0.05]] as V3[], [0, 0, 1])
  })
  // balustrade: pedestals in pairs over the columns; along the sides one between each two windows
  {
    const segF = (i: number) => face(front[i], front[i + 1])
    const peds: [number, number][][] = front.slice(0, -1).map(() => [])
    const sideP = (F: Face, flip: boolean): [number, number][] => [0.55, ...WAX.slice(0, -1).map((s: number) => s + SP / 2), F.L - 0.6].map((s: number): [number, number] => [flip ? F.L - s : s, 0.95])
    peds[0] = sideP(FL, true); peds[front.length - 2] = sideP(FR, false)
    const wf = segF(1).L; peds[1] = [[0.55, 1.0], [wf - 0.75, 1.0]]; peds[front.length - 3] = [[0.75, 1.0], [segF(front.length - 3).L - 0.55, 1.0]]
    balus(front, Z1, peds)
    for (const k of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) both((g) => { const a = k * ST + g * 1.75, F = face(pol(a - 0.85, RE), pol(a + 0.85, RE)); fbox(stone, F, 0, F.L, Z1, Z1 + 1.24, -0.56, 0.1, 'b') })
    both((g) => { const a = g * 37.3, F = face(pol(a - 0.95, RE), pol(a + 0.95, RE)); fbox(stone, F, 0, F.L, Z1, Z1 + 1.24, -0.56, 0.1, 'b') })
  }
  mark('front walls, cornice, balustrade')

  // --- the loggia's back wall: seven bays, each a door under a tall round-headed window
  const RI = RW / Math.cos(rad(ST / 2))
  for (let k = -3; k <= 3; k++) {
    const F = face(pol(k * ST - ST / 2, RI), pol(k * ST + ST / 2, RI)), m = F.L / 2, ww = 1.16, dw = 1.05, dh = PO + 3.75, sill = PO + 5.05, spr = PO + 8.55
    const D = 0.4
    if (!detail) {
      poly(stone, [F.P(0, PO, 0), F.P(F.L, PO, 0), F.P(F.L, ZA, 0), F.P(0, ZA, 0)], F.N)
      K.pane(wood, F, m, 2 * dw, PO, dh); K.archPane(win, F, m, 2 * ww, sill, spr, 0.06, 6)
      continue
    }
    const arcP = (r: number, n: number, from: number, to: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = from + ((to - from) * i) / n; return [m + r * Math.cos(t), spr + r * Math.sin(t)] })
    both((g) => { // half the wall, notched for door and window
      const ring: XY[] = [[g < 0 ? 0 : F.L, PO], [m + g * dw, PO], [m + g * dw, dh], [m, dh], [m, sill], [m + g * ww, sill], ...(g > 0 ? arcP(ww, 5, 0, Math.PI / 2) : arcP(ww, 5, Math.PI, Math.PI / 2)), [m, ZA], [g < 0 ? 0 : F.L, ZA]]
      K.fpoly(stone, F, ring, 0)
      const T: V3 = [-g * F.t[0], -g * F.t[1], 0]
      poly(stone, [F.P(m + g * dw, PO, 0), F.P(m + g * dw, PO, -D), F.P(m + g * dw, dh, -D), F.P(m + g * dw, dh, 0)], T)
      poly(stone, [F.P(m + g * ww, sill, 0), F.P(m + g * ww, sill, -D), F.P(m + g * ww, spr, -D), F.P(m + g * ww, spr, 0)], T)
      // surround of the door and imposts of the arch
      fbox(stone, F, Math.min(m + g * dw, m + g * (dw + 0.42)), Math.max(m + g * dw, m + g * (dw + 0.42)), PO, dh, 0, 0.12, 'k')
      fbox(stone, F, Math.min(m + g * (ww + 0.02), m + g * (ww + 0.55)), Math.max(m + g * (ww + 0.02), m + g * (ww + 0.55)), spr - 0.35, spr, 0, 0.16, 'k')
    })
    const hd = arcP(ww, 10, 0, Math.PI)
    for (let i = 0; i < 10; i++) { const t = (Math.PI * (i + 0.5)) / 10; poly(stone, [F.P(hd[i][0], hd[i][1], 0), F.P(hd[i + 1][0], hd[i + 1][1], 0), F.P(hd[i + 1][0], hd[i + 1][1], -D), F.P(hd[i][0], hd[i][1], -D)], [-Math.cos(t) * F.t[0], -Math.cos(t) * F.t[1], -Math.sin(t)]) }
    poly(stone, [F.P(m - dw, dh, 0), F.P(m + dw, dh, 0), F.P(m + dw, dh, -D), F.P(m - dw, dh, -D)], [0, 0, -1])
    poly(stone, [F.P(m - ww, sill, 0), F.P(m + ww, sill, 0), F.P(m + ww, sill, -D), F.P(m - ww, sill, -D)], [0, 0, 1])
    K.archBand(stone, F, m, 2 * ww + 0.04, spr, 0.5, 0.12)
    // window: white frame, panes four across, five rows and the head
    K.archPane(cream, F, m, 2 * ww, sill, spr, -D, 10)
    const g0 = 0.1, pw = (2 * ww - 5 * g0) / 4, rows = 4, ph = (spr - sill - g0 * (rows + 1)) / rows
    for (let i = 0; i < 4; i++) {
      const a = m - ww + g0 + i * (pw + g0)
      for (let j = 0; j < rows; j++) { const z = sill + g0 + j * (ph + g0); K.pane(win, F, a + pw / 2, pw, z, z + ph, -D + 0.06) }
      const R = ww - g0, z = (s: number) => spr + Math.sqrt(Math.max(R * R - (s - m) ** 2, 0)), sm = a + pw / 2
      const pts: XY[] = [[a, spr + 0.02], [a + pw, spr + 0.02], [a + pw, z(a + pw)], [sm, z(sm)], [a, z(a)]]
      poly(win, pts.filter((p: XY, n: number) => n < 2 || p[1] > spr + 0.05).map((p: XY) => F.P(p[0], p[1], -D + 0.06)), F.N)
    }
    // the iron balcony grille, door leaves, the dark fanlight and the band with its mask
    fbox(slate, F, m - ww - 0.12, m + ww + 0.12, sill, sill + 0.95, 0.1, 0.2, '')
    for (let i = 0; i < 4; i++) K.pane(stone, F, m - 0.9 + i * 0.6, 0.44, sill + 0.14, sill + 0.8, 0.26)
    fbox(stone, F, m - 1.75, m + 1.75, dh + 0.02, dh + 0.62, 0, 0.22, 'k')
    lathe(stone, ...(F.P(m, 0, 0.12).slice(0, 2) as XY), [[0.1, dh + 0.72], [0.24, dh + 0.92], [0.14, dh + 1.2]], 6)
    K.pane(slate, F, m, 2 * dw, dh - 0.85, dh, -D)
    both((g) => { K.pane(wood, F, m + g * dw / 2, dw - 0.06, PO, dh - 0.9, -D + 0.06); K.pane(wood, F, m + g * dw / 2, dw - 0.4, PO + 0.3, dh - 1.2, -D + 0.12) })
    K.pane(slate, F, m, 2 * dw, PO, dh - 0.85, -D)
  }
  // piers behind each pair, and the corner piers with their capitals
  for (const k of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) {
    const F = face(pol(k * ST - 1.95, RW), pol(k * ST + 1.95, RW))
    fbox(stone, F, 0, F.L, PO, ZA, -0.15, detail ? 0.7 : 0.6, 'kbt')
    if (detail) { fbox(stone, F, -0.1, F.L + 0.1, PO, PO + 0.55, 0, 0.82, 'kb'); fbox(stone, F, -0.08, F.L + 0.08, ZA - 0.55, ZA - 0.05, 0, 0.8, 'k') }
  }
  both((g) => {
    const a0 = g * 36.0, a1 = g * 41.6, A = pol(Math.min(a0, a1), RE - 0.12), B = pol(Math.max(a0, a1), RE - 0.12), F = face(A, B)
    fbox(stone, F, 0, F.L, 0, ZA, -3.6, 0, 'bt')
    if (detail) { fbox(stone, F, -0.1, F.L + 0.06, PO, PO + 0.6, -1.5, 0.1, 'kb'); fbox(stone, F, -0.1, F.L + 0.06, ZA - 0.6, ZA - 0.1, -1.5, 0.1, 'k') }
    // the bit of wall between the last bay and the corner pier
    const c = pol(g * (3.5 * ST), RI), d = pol(g * 39.0, RW - 0.2), G = g < 0 ? face(d, c) : face(c, d)
    poly(stone, [G.P(0, PO, 0), G.P(G.L, PO, 0), G.P(G.L, ZA, 0), G.P(0, ZA, 0)], G.N)
  })
  // the columns, in pairs: turned to face outwards
  const turned = (a: number, r: number, draw: (into: Part) => void, to: Part) => {
    const tmp = new Part(); draw(tmp)
    const c = Math.cos(rad(a)), s = Math.sin(rad(a)), [px, py] = pol(a, r)
    for (let i = 0; i < tmp.pos.length; i += 9) {
      const v = (j: number): V3 => { const x = tmp.pos[i + j * 3], y = -tmp.pos[i + j * 3 + 2]; return [px + x * c - y * s, py + x * s + y * c, tmp.pos[i + j * 3 + 1]] }
      to.tri(v(0), v(1), v(2))
    }
  }
  /** An unfluted Ionic column on the origin, its volutes to the front and back. */
  const ionic = (p: Part, q: number, z0: number, z1: number) => {
    if (!detail) { column(p, 0, 0, q, z0, z1, 'ionic'); return }
    const zc = z1 - 0.85
    box(p, -q * 1.3, q * 1.3, -q * 1.3, q * 1.3, z0, z0 + 0.2, 'b')
    lathe(p, 0, 0, [[q * 1.26, z0 + 0.2], [q * 1.2, z0 + 0.42], [q, z0 + 0.62], [q * 0.87, zc], [q * 1.12, zc + 0.3]], 14)
    box(p, -q * 1.38, q * 1.38, -q * 0.95, q * 0.95, zc + 0.28, zc + 0.62)
    for (const [a, b] of [[[-q * 1.38, -q * 0.95], [q * 1.38, -q * 0.95]], [[q * 1.38, q * 0.95], [-q * 1.38, q * 0.95]]] as [XY, XY][]) {
      const F = face(a, b)
      for (const s of [q * 0.42, F.L - q * 0.42]) {
        K.disc(p, F, s, zc + 0.3, q * 0.44, 0.06, 9)
        poly(p, Array.from({ length: 9 }, (_: unknown, i: number): V3 => F.P(s + q * 0.44 * Math.cos((2 * Math.PI * i) / 9), zc + 0.3 + q * 0.44 * Math.sin((2 * Math.PI * i) / 9), 0)), [-F.N[0], -F.N[1], 0]) // its back, seen under the cushion
      }
    }
    box(p, -q * 1.25, q * 1.25, -q * 1.25, q * 1.25, zc + 0.62, z1)
  }
  for (const k of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) {
    both((g) => turned(k * ST + g * 1.52, RC, (p) => ionic(p, 0.62, PO + 0.35, ZA), stone))
    turned(k * ST, RC, (p) => box(p, -1.62, 1.62, -0.86, 0.86, PO - 0.05, PO + 0.35, 'b'), stone)
  }
  mark('loggia')

  // --- the steps, dying into the wings' faces
  {
    const n = detail ? 11 : 3, ground = detail ? 0.4 : 0.33 // the lowest tread clears the terrain, 0.3 here
    const arcOf = (apex: number, hx: number): XY[] => { // a circular arc through (+-hx, YF) and (0, apex)
      const sg = YF - apex, R = (hx * hx + sg * sg) / (2 * sg), yc = apex + R, a = Math.asin(hx / R), m = detail ? 20 : 12
      return Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const t = -a + (2 * a * i) / m; return [R * Math.sin(t), yc - R * Math.cos(t)] })
    }
    const top = arcOf(-48.35, 20.3)
    // the loggia's floor
    const ring = [...top, [20.3, YF + 5] as XY, [12, RW * -0.8 + CY + 4] as XY, [-12, RW * -0.8 + CY + 4] as XY, [-20.3, YF + 5] as XY]
    K.cap(stone, ring, [], PO)
    let prev = top
    for (let i = 0; i < n; i++) {
      const f = (i + 1) / n, z = PO - ((PO - ground - 0.12) * (i + 1)) / n, next = arcOf(-48.35 - 4.05 * f, 20.3 + 3.1 * f), hi = i === 0 ? PO : PO - ((PO - ground - 0.12) * i) / n
      for (let j = 0; j < prev.length - 1; j++) {
        poly(stone, [[...prev[j], z], [...prev[j + 1], z], [...prev[j + 1], hi], [...prev[j], hi]] as V3[], [prev[j + 1][1] - prev[j][1], prev[j][0] - prev[j + 1][0], 0])
        poly(stone, [[...prev[j], z], [...prev[j + 1], z], [...next[j + 1], z], [...next[j], z]] as V3[], [0, 0, 1])
      }
      prev = next
    }
    for (let j = 0; j < prev.length - 1; j++) poly(stone, [[...prev[j], 0], [...prev[j + 1], 0], [...prev[j + 1], ground + 0.12], [...prev[j], ground + 0.12]] as V3[], [prev[j + 1][1] - prev[j][1], prev[j][0] - prev[j + 1][0], 0])
  }
  mark('steps')

  // --- the attic drum and the auditorium's side walls
  const DA = 50.8, dn = detail ? 3 : 2, dA = Array.from({ length: 9 * dn + 1 }, (_: unknown, i: number) => -4.5 * ST + (i * ST) / dn)
  dA[0] = -DA; dA[dA.length - 1] = DA
  const drum: XY[] = [[-XA, LE], ...arc(RD, dA), [XA, LE]]
  drum[1] = [-XA, CY - RD * Math.cos(rad(DA))]; drum[drum.length - 2] = [XA, drum[1][1]]
  sweep(stone, drum, UPPER)
  const FA = face(drum[drum.length - 2], [XA, LE]), FB = face([-XA, LE], drum[1])
  const attAx = WAX.map((s: number) => YF + s).filter((y: number) => y > drum[1][1] + 1.0) // over the storeys' windows
  const attic = (F: Face, at: number[]) => {
    const ops: Opening[] = at.map((s: number) => ({ s, w: 1.05, h0: 16.75, h1: 18.0, nx: 2, ny: 1 }))
    wallOpen(detail, cream, F, 0, F.L, Z1 - 0.05, 18.4, ops, win, cream)
    poly(stone, [F.P(0, 18.4, 0), F.P(F.L, 18.4, 0), F.P(F.L, UPPER[0][1], 0), F.P(0, UPPER[0][1], 0)], F.N)
    if (detail) fbox(stone, F, 0, F.L, 18.36, 18.6, 0, 0.1, 'klr')
    const piers = [...at.map((s: number) => s - SP / 2), at[at.length - 1] + SP / 2]
    if (detail) for (const s of piers) if (s > 0.6 && s < F.L - 0.6) fbox(stone, F, s - 0.42, s + 0.42, 18.6, UPPER[0][1], 0, 0.14, 'kb')
    fbox(stone, F, F === FA ? 0 : F.L - 1.2, F === FA ? 1.2 : F.L, Z1 - 0.05, 18.4, 0, 0.1, 'kb')
  }
  attic(FA, attAx.map((y: number) => y - FA.a[1])); attic(FB, attAx.map((y: number) => -y + LE).sort((a: number, b: number) => a - b))
  const drumWall = drum.slice(1, -1)
  sweep(stone, drumWall, [[0, Z1 - 0.05], [0, UPPER[0][1]]])
  for (let k = -4; k <= 4; k++) for (const g of [-1, 1]) { // two small windows to a bay
    const a = k * ST + g * 1.75, F = face(pol(a - 1.05, RD * Math.cos(rad(1.4))), pol(a + 1.05, RD * Math.cos(rad(1.4))))
    if (detail) { fbox(stone, F, -0.08, F.L + 0.08, 16.6, 18.2, -0.1, 0.12, 'k'); K.pane(cream, F, F.L / 2, F.L - 0.16, 16.75, 18.05, 0.18); both((h) => K.pane(win, F, F.L / 2 + h * 0.17, 0.26, 16.83, 17.97, 0.24)) }
    else K.pane(win, F, F.L / 2, F.L, 16.6, 18.1, 0.08)
  }
  // pilaster strips under the statues, and the statues' plinths on the parapet
  const SA = [0.5, 1.5, 2.5, 3.5].flatMap((k) => [-k * ST, k * ST])
  for (const a of SA) {
    const F = face(pol(a - 1.25, RD), pol(a + 1.25, RD))
    fbox(stone, F, 0, F.L, Z1 - 0.05, UPPER[0][1], -0.1, 0.16, 'kbt')
    if (detail) fbox(stone, F, -0.07, F.L + 0.07, 18.9, 19.25, -0.1, 0.24, 'k')
    fbox(stone, F, 0.04, F.L - 0.04, Z2, P2 + 0.06, -0.45, 0.1, 'kb')
  }
  /** Statues: 0 standing, hand on hip; 1 cloaked, arms at the breast; 2 leaning on a staff or shield; 3 with a companion at its side (the ends). */
  const figure = (a: number, kind: number, m: number, h = 2.35) => {
    const r = RD - 0.12, [x, y] = pol(a, r), k = h / 2.3, dir = Math.atan2(-Math.cos(rad(a)), Math.sin(rad(a))), z = P2 + 0.42
    const P = (u: number, v: number, w: number): V3 => [x + k * (u * Math.cos(dir) - m * v * Math.sin(dir)), y + k * (u * Math.sin(dir) + m * v * Math.cos(dir)), z + k * w]
    const F = face(pol(a - 1.1, r), pol(a + 1.1, r))
    fbox(stone, F, 0, F.L, P2 - 0.02, z, -0.45, 0.45)
    const L = (u: number, v: number, pr: [number, number][], n: number, bottom = false) => { const p = P(u, v, 0); lathe(stone, p[0], p[1], pr.map(([q, w]): [number, number] => [q * k, z + w * k]), n, { ph: dir, bottom }) }
    if (!detail) { L(0, 0, [[0.42, 0], [0.28, 1.0], [0.4, 1.6], [0, 2.3]], 4); if (kind === 3) L(0, 0.75, [[0.42, 0], [0, 1.3]], 4, true); return }
    const l = (p: V3, q: V3, r0: number, r1: number, n = 4) => limb(stone, p, q, r0 * k, r1 * k, n)
    L(0, 0, [[0.38, 0], [0.27, 0.4], [0.35, 1.0], [0.24, 1.3]], 6, true)
    L(0.02, 0.03, [[0.24, 1.26], [0.38, 1.64], [0.12, 1.88], [0, 1.9]], 6)
    L(0.05, 0.05, [[0.07, 1.84], [0.17, 2.0], [0.17, 2.14], [0, 2.32]], 6)
    if (kind === 0) { l(P(0, -0.26, 1.66), P(0.02, -0.56, 1.3), 0.12, 0.1); l(P(0.02, -0.56, 1.3), P(0.24, -0.24, 1.12), 0.1, 0.07); l(P(0, 0.32, 1.66), P(0.1, 0.46, 1.0), 0.12, 0.08); l(P(-0.12, 0.3, 1.6), P(-0.15, 0.42, 0.25), 0.2, 0.14) }
    if (kind === 1) { both((g) => { l(P(0, g * 0.3, 1.66), P(0.14, g * 0.42, 1.24), 0.13, 0.1); l(P(0.14, g * 0.42, 1.24), P(0.36, -g * 0.04, 1.42), 0.1, 0.07) }); l(P(0.05, -0.25, 1.5), P(0.12, 0.24, 0.15), 0.2, 0.16) }
    if (kind === 2) { l(P(0, -0.28, 1.66), P(0.12, -0.5, 1.15), 0.12, 0.09); l(P(0.12, -0.5, 1.15), P(0.4, -0.2, 1.3), 0.09, 0.07); l(P(0, 0.32, 1.66), P(0.15, 0.55, 1.2), 0.12, 0.09); l(P(0.2, 0.6, 0), P(0.16, 0.56, 1.35), 0.16, 0.07); l(P(-0.05, 0.3, 1.4), P(0.05, 0.5, 0.05), 0.2, 0.2) }
    if (kind === 3) { l(P(0, -0.28, 1.66), P(0.15, -0.5, 1.2), 0.12, 0.08); l(P(0, 0.32, 1.66), P(0.1, 0.7, 1.15), 0.12, 0.09); L(0, 0.75, [[0.45, 0], [0.4, 0.45], [0.25, 0.8], [0.22, 0.95], [0, 1.15]], 7, true); l(P(0.05, 0.8, 0.5), P(0.1, 1.3, 0.12), 0.26, 0.12) }
  }
  ;[[-0.5, 1], [0.5, 1], [-1.5, 0], [1.5, 2], [-2.5, 2], [2.5, 0], [-3.5, 1], [3.5, 1]].forEach(([k, kind]: number[], i: number) => figure(k * ST, kind, i % 2 ? 1 : -1))
  both((g) => figure(g * 49.6, 3, g))
  mark('drum, statues')

  // --- the auditorium's roof: a gable whose front end is a fan (as repaired: a complete dark covering in the newest orthophoto)
  {
    const X1 = XA - 0.5, R1 = RD - 0.25, RZ = 27.2, EZ = 21.05, sl = (RZ - EZ) / X1, r0 = 5.14, q = (R1 - r0) / X1
    const as = (detail ? [0, 3, 7, 12, 17, 23, 29, 35, 41, 46, 50.45] : [0, 8, 18, 29, 40, 50.45]), pts = as.map((a: number): [XY, XY, number] => { const r = Math.min(r0 / (1 - q * Math.sin(rad(a))), R1), p = pol(a, r); return [p, pol(a, R1), RZ - sl * p[0]] })
    pts[pts.length - 1] = [[X1, drum[1][1] - 0.1], [X1, drum[1][1] - 0.1], EZ]
    both((g) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [p, e, z] = pts[i], [p2, e2, z2] = pts[i + 1], v = (a: XY, h: number): V3 => [g * a[0], a[1], h]
        poly(copper, [v([p[0], LE + 0.45], z), v([p2[0], LE + 0.45], z2), v(p2, z2), v(p, z)], [0, 0, 1])
        poly(slate, [v(p, z), v(p2, z2), v(e2, EZ)], [0, 0, 1]); poly(slate, [v(p, z), v(e2, EZ), v(e, EZ)], [0, 0, 1])
      }
      { const x0 = 15.3, y = LE + 0.45; poly(copper, [[g * x0, y, 20.5], [g * X1, y, 20.5], [g * X1, y, EZ], [g * x0, y, RZ - sl * x0]], [0, 1, 0]) } // the roof's end beside the tower
      // gutter between roof and parapet
      poly(copper, [[g * X1, LE, 20.95], [g * X1, drum[1][1] - 0.1, 20.95], [g * (X1 + 0.05), drum[1][1] - 0.1, 20.95], [g * (X1 + 0.05), LE, 20.95]], [0, 0, 1])
    })
    // the vent lantern: dark louvres between posts under a copper lid, and the flagpole
    const oct = (r: number, cy = -24.0): XY[] => [[-r, cy - r * 0.55], [-r * 0.6, cy - r], [r * 0.6, cy - r], [r, cy - r * 0.55], [r, cy + r * 0.55], [r * 0.6, cy + r], [-r * 0.6, cy + r], [-r, cy + r * 0.55]]
    K.prism(slate, oct(2.55), 25.3, 28.1, { top: null })
    if (detail) { K.band(copper, oct(2.55), 0, 0.12, 27.0, 27.25); oct(2.6).forEach((p: XY) => box(copper, p[0] - 0.12, p[0] + 0.12, p[1] - 0.12, p[1] + 0.12, 25.6, 28.05, 'bt')) }
    K.band(copper, oct(2.55), -0.2, 0.5, 28.0, 28.18)
    const lo = oct(3.0); lo.forEach((p: XY, i: number) => { const b = lo[(i + 1) % 8]; poly(copper, [[p[0], p[1], 28.18], [b[0], b[1], 28.18], [0, -24, 28.95]], [p[0] + b[0], (p[1] + b[1]) / 2 + 24, 4]) })
    lathe(slate, 0, -24, detail ? [[0.09, 28.8], [0.07, 33.0], [0.13, 33.1], [0, 33.3]] : [[0.12, 28.8], [0.1, 33.2]], detail ? 6 : 4)
    // smoke vents and skylights (orthophoto)
    const rz = (x: number) => RZ - sl * Math.abs(x)
    for (const [x, y, w, l, h] of [[10, -18, 1.6, 1.6, 0.5], [13.6, -29.2, 0.8, 0.9, 0.9], [15.9, -30.6, 0.6, 0.6, 1.2], [-14.3, -29.7, 0.8, 1.2, 0.6], [14.4, -17.2, 0.9, 0.6, 0.55]] as number[][]) if (detail || w > 1) box(slate, x - w, x + w, y - l, y + l, rz(x) - 0.6, rz(x) + h, 'b')
  }
  mark('auditorium roof')

  // ===== The stage tower =================================================================
  const TX = 15.5, TY0 = -4.6, TY1 = 20.6, TE = 29.75, TR = 35.9
  {
    const Fr = face([-TX, TY0], [TX, TY0]), R = face([TX, TY0], [TX, TY1]), B = face([TX, TY1], [-TX, TY1]), L = face([-TX, TY1], [-TX, TY0])
    const rows = (F: Face, n: number, sp: number, pier: number) => {
      const at = Array.from({ length: n }, (_: unknown, i: number) => F.L / 2 + (i - (n - 1) / 2) * sp)
      wall(F, 14.4, TE, [], 0, pier); wall(F, 14.4, TE, [], F.L - pier, F.L)
      const ops: Opening[] = at.map((s: number) => ({ s, w: 1.15, h0: 25.9, h1: 28.75, nx: 2, ny: 3, frame: slate }))
      wallOpen(detail, cream, F, pier, F.L - pier, 14.4, 28.9, ops, win, cream)
      poly(stone, [F.P(pier, 28.9, 0), F.P(F.L - pier, 28.9, 0), F.P(F.L - pier, TE, 0), F.P(pier, TE, 0)], F.N)
      if (detail) for (const s of [pier / 2 + 0.05, F.L - pier / 2 - 0.05]) fbox(stone, F, s - pier / 2 + 0.05, s + pier / 2 - 0.05, 16, 28.9, 0, 0.12, 'kb')
      fbox(stone, F, 0, F.L, 28.9, 29.2, 0, 0.16, 'klr')
    }
    rows(R, 9, 2.2, 2.7); rows(L, 9, 2.2, 2.7); rows(B, 11, 2.15, 3.3)
    wall(Fr, 14.4, TE, [], 0, 3.0); wall(Fr, 14.4, TE, [], Fr.L - 3.0, Fr.L)
    poly(cream, [Fr.P(3, 16, 0), Fr.P(Fr.L - 3, 16, 0), Fr.P(Fr.L - 3, TE, 0), Fr.P(3, TE, 0)], Fr.N)
    const ov = 0.75, EX = TX + ov, slT = (TR - TE) / EX
    for (const [F, y] of [[Fr, TY0], [B, TY1]] as [Face, number][]) { // the gables: cream field between raked cornices
      const o = F === Fr ? -1 : 1, V = (x: number, z: number, d: number): V3 => [x, y + o * d, z]
      poly(cream, [V(-TX, TE, 0), V(TX, TE, 0), V(0, TR - 0.3, 0)], [0, o, 0])
      fbox(stone, F, -0.0, F.L, TE - 0.05, TE + 0.4, 0, ov - 0.1, 'k')
      both((g) => {
        poly(stone, [V(g * EX, TE - 0.12, ov), V(g * EX, TE, ov), V(0, TR, ov), V(0, TR - 0.75, ov), V(g * (EX - 1.4), TE + 0.02, ov)], [0, o, 0])
        poly(stone, [V(g * (EX - 1.4), TE + 0.02, ov), V(0, TR - 0.75, ov), V(0, TR - 0.75, 0), V(g * (EX - 1.4), TE + 0.02, 0)], [-g, 0, -2])
        poly(stone, [V(g * EX, TE - 0.12, ov), V(g * (EX - 1.4), TE + 0.02, ov), V(g * (EX - 1.4), TE + 0.02, 0), V(g * EX, TE - 0.12, 0)], [0, 0, -1])
      })
      if (o > 0) { // the thermal window in the rear gable
        const c = TX, n = detail ? 10 : 6
        if (detail) { K.archBand(stone, F, c, 3.7, TE + 1.0, 0.25, 0.12, 10); fbox(stone, F, c - 2.1, c + 2.1, TE + 0.75, TE + 0.98, 0, 0.14, 'k') }
        K.archPane(win, F, c, 3.7, TE + 1.0, TE + 1.0, 0.06, n)
        if (detail) both((g) => fbox(cream, F, c + g * 0.65 - 0.17, c + g * 0.65 + 0.17, TE + 1.0, TE + 2.6, 0, 0.16, 'kb'))
      }
    }
    both((g) => {
      poly(slate, [[g * EX, TY0 - ov, TE], [g * EX, TY1 + ov, TE], [0, TY1 + ov, TR], [0, TY0 - ov, TR]], [g * slT, 0, 1])
      poly(stone, [[g * EX, TY0 - ov, TE - 0.12], [g * EX, TY1 + ov, TE - 0.12], [g * TX, TY1 + ov, TE - 0.12], [g * TX, TY0 - ov, TE - 0.12]], [0, 0, -1])
      poly(copper, [[g * EX, TY0 - ov, TE - 0.12], [g * EX, TY1 + ov, TE - 0.12], [g * EX, TY1 + ov, TE], [g * EX, TY0 - ov, TE]], [g, 0, 0])
    })
  }
  mark('stage tower')

  // ===== The transepts either side of the stage ================================================
  const PY0 = -3.9, PY1 = 19.8, PM = (PY0 + PY1) / 2, PX = 27.7, LX = -37.08 // (OSM -37.3: held back so that the bridge building keeps drawing)
  {
    // right: the pedimented front to the Landtag
    const F = face([PX, PY0], [PX, PY1]), m = F.L / 2
    const ax = [-9, -4.5, 0, 4.5, 9].map((d) => m + d), pil = [-11, -6.75, -2.25, 2.25, 6.75, 11].map((d) => m + d)
    const ops: Opening[] = ax.flatMap((s: number): Opening[] => detail
      ? [{ s, w: 1.55, h0: 7.75, h1: 10.35, nx: 2, ny: 3 }, { s, w: 1.55, h0: 11.7, h1: 14.95, nx: 2, ny: 3 }, { s, w: 1.5, h0: 16.75, h1: 18.4, nx: 2, ny: 2 }]
      : [{ s, w: 1.6, h0: 7.75, h1: 14.95 }, { s, w: 1.55, h0: 16.75, h1: 18.4 }])
    ops.push({ s: ax[0], w: 1.05, h0: 3.45, h1: 5.0, nx: 2, ny: 2 }, { s: ax[4], w: 1.05, h0: 3.45, h1: 5.0, nx: 2, ny: 2 })
    for (const s of ax.slice(1, 4)) ops.push({ s, w: 2.0, h0: 0.75, h1: 4.7, dep: 0.5, fill: wood, nx: detail ? 2 : 0, ny: 1, frame: slate })
    wall(F, 0, UPPER[0][1], ops)
    courses(F, 2.0, 5.9, 4, ops.filter((o) => o.h1 < 6))
    const flank = face([XW, PY0], [PX, PY0]), rear = face([PX, PY1], [14.5, PY1])
    for (const G of [flank, rear]) { poly(stone, [G.P(0, 0, 0), G.P(G.L, 0, 0), G.P(G.L, UPPER[0][1], 0), G.P(0, UPPER[0][1], 0)], G.N); courses(G, 2.0, 5.9, 4, [], 0.06, G === rear ? 4.0 : G.L - 0.06) }
    const over = face([TX, PY0], [XW, PY0]); poly(stone, [over.P(0, 14, 0), over.P(over.L, 14, 0), over.P(over.L, UPPER[0][1], 0), over.P(0, UPPER[0][1], 0)], over.N)
    const ringR: XY[] = [[XW + 0.01, PY0], [PX, PY0], [PX, PY1], [XW + 0.4, PY1]]
    sweep(stone, ringR, [[0, 0.02], [0.1, 0.02], [0.1, 1.85], [0, 1.95]])
    sweep(stone, ringR, [[0, 6.0], [0.2, 6.1], [0.2, 6.5], [0, 6.6]])
    for (const s of pil) { // pilasters with Ionic capitals
      fbox(stone, F, s - 0.6, s + 0.6, 6.6, 19.0, 0, 0.22, 'kbt')
      if (detail) { fbox(stone, F, s - 0.72, s + 0.72, 6.6, 7.15, 0, 0.34, 'kb'); fbox(stone, F, s - 0.75, s + 0.75, 18.2, 18.75, 0, 0.36, 'k'); fbox(stone, F, s - 0.7, s + 0.7, 18.8, 19.05, 0, 0.4, 'k'); both((g) => K.disc(stone, F, s + g * 0.56, 18.42, 0.24, 0.4, 8)) }
      else fbox(stone, F, s - 0.75, s + 0.75, 18.35, 19.0, 0, 0.34, 'k')
    }
    for (const s of detail ? ax : []) { fbox(stone, F, s - 1.05, s + 1.05, 15.1, 15.5, 0, 0.2, 'k'); fbox(stone, F, s - 0.85, s + 0.85, 11.3, 11.6, 0, 0.14, 'k'); fbox(stone, F, s - 0.85, s + 0.85, 7.4, 7.68, 0, 0.14, 'k') }
    // the front's entablature carries the pediment
    const H = 0.2, low: [number, number][] = [[0, UPPER[0][1]], [H, UPPER[0][1]], [H, 19.95], [0.75, 20.15], [0.75, 20.55], [H, 20.6], [-0.6, 20.6]]
    sweep(stone, [[PX, PY0 - 0.2], [PX, PY1 + 0.2]], low, { caps: true })
    const AP = 25.6, ez = 20.55, hw = m + 0.95
    poly(stone, [F.P(m - hw, ez, H), F.P(m + hw, ez, H), F.P(m, AP - 0.62, H)], F.N)
    both((g) => {
      const V = (u: number, z: number, d: number) => F.P(m + g * u, z, d)
      poly(stone, [V(hw, ez, 0.85), V(0, AP - 0.62, 0.85), V(0, AP, 0.85), V(hw, ez + 0.42, 0.85)], F.N)
      poly(stone, [V(hw, ez, 0.85), V(0, AP - 0.62, 0.85), V(0, AP - 0.62, H), V(hw, ez, H)], [0, -g, -2])
      poly(stone, [V(hw, ez, 0.85), V(hw, ez + 0.42, 0.85), V(hw, ez + 0.42, -1.6), V(hw, ez, -1.6)], [0, g, 0])
      poly(stone, [V(hw, ez, 0.85), V(hw, ez, -1.6), V(m + 0.15, ez, -1.6), V(m + 0.15, ez, 0.85)], [0, 0, 1])
      poly(slate, [V(hw, ez + 0.42, 0.85), V(0, AP, 0.85), V(0, AP, -1.6), V(hw, ez + 0.42, -1.6)], [0, g, 2])
      poly(stone, [V(hw, ez, -1.6), V(hw, ez + 0.42, -1.6), V(0, AP, -1.6), V(0, 21, -1.6)], [-1, 0, 0])
      poly(stone, [V(hw, ez, 0.85), V(hw, ez, -1.6), V(m, ez, -1.6), V(m, ez, 0.85)], [0, 0, -1])
      fbox(stone, F, m + g * (m - 0.75) - 0.75, m + g * (m - 0.75) + 0.75, 20.5, 22.0, -2.6, -1.0, 'b')
    })
    if (detail) { // the cartouche
      const a: XY[] = [[-0.85, 0], [0.85, 0], [0.95, 1.5], [0.6, 2.2], [0, 2.5], [-0.6, 2.2], [-0.95, 1.5]]
      const rg = a.map(([x, z]): XY => [m + x, 21.4 + z])
      rg.forEach((p: XY, i: number) => { const b = rg[(i + 1) % rg.length]; poly(stone, [F.P(p[0], p[1], H), F.P(b[0], b[1], H), F.P(b[0], b[1], H + 0.28), F.P(p[0], p[1], H + 0.28)], F.P(p[0] + b[0] - 2 * m, 0, 0).map((v: number, k: number) => (k === 2 ? (p[1] + b[1]) / 2 - 22.5 : v - F.P(0, 0, 0)[k])) as V3) })
      poly(stone, rg.map((p: XY) => F.P(p[0], p[1], H + 0.28)), F.N)
      fbox(stone, F, m - 0.18, m + 0.18, 21.8, 23.2, H + 0.28, H + 0.45, 'k'); fbox(stone, F, m - 0.5, m + 0.5, 22.9, 23.15, H + 0.28, H + 0.45, 'k')
    }
    // side cornices and parapets, then the dark gable roof
    const SIDE: [number, number][] = UPPER.map(([d, z]): [number, number] => [d, z])
    sweep(stone, [[TX, PY0], [PX, PY0]], SIDE, { caps: 'end' }); sweep(stone, [[PX, PY1], [TX - 0.8, PY1]], SIDE, { caps: 'start' })
    both((g) => poly(slate, [[TX - 0.3, PM + g * (m - 0.5), 21.0], [PX - 1.5, PM + g * (m - 0.5), 21.0], [PX - 1.5, PM, 25.2], [TX - 0.3, PM, 25.2]], [0, g * 0.37, 1]))
    // the portico: four pairs of fluted columns, a terrace on top
    const x0 = PX, x1 = 32.3, y0 = 0.5, y1 = 15.45, my = (y0 + y1) / 2, zc = 5.25
    const G = face([x1, y0], [x1, y1]), pr: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    sweep(stone, pr, detail ? [[-1.0, zc], [0, zc], [0, 6.0], [0.4, 6.15], [0.4, 6.45], [0, 6.5]] : [[-1.0, zc], [0, zc], [0, 6.0], [0.4, 6.2], [0.4, 6.5], [0, 6.5]])
    K.cap(slate, [[x0, y0 + 0.9], [x1 - 0.9, y0 + 0.9], [x1 - 0.9, y1 - 0.9], [x0, y1 - 0.9]], [], zc + 0.06, false)
    sweep(stone, [[x0, y0 + 1.0], [x1 - 1.0, y0 + 1.0], [x1 - 1.0, y1 - 1.0], [x0, y1 - 1.0]].reverse() as XY[], [[0, zc], [0, zc + 0.08]])
    K.cap(stone, pr, [], 6.46)
    const cps = [-6.4, -2.13, 2.13, 6.4]
    for (const c of cps) {
      box(stone, x1 - 1.0, x1 - 0.02, my + c - 1.05, my + c + 1.05, 0, 0.9, 'b')
      both((g) => {
        const cx = x1 - 0.5, cy = my + c + g * 0.5
        if (!detail) { K.cyl(stone, cx, cy, 0.37, 0.32, 0.6, zc, 6); return }
        // fluted: a twelve-pointed star shaft
        const nn = 20, rg = (r: number, z: number): V3[] => Array.from({ length: nn }, (_: unknown, i: number) => { const t = (2 * Math.PI * i) / nn, q = r * (i % 2 ? 0.9 : 1); return [cx + q * Math.cos(t), cy + q * Math.sin(t), z] })
        const A = rg(0.39, 0.6), Bb = rg(0.33, zc - 0.35)
        for (let i = 0; i < nn; i++) { const j = (i + 1) % nn, t = (2 * Math.PI * (i + 0.5)) / nn; poly(stone, [A[i], A[j], Bb[j], Bb[i]], [Math.cos(t), Math.sin(t), 0]) }
        lathe(stone, cx, cy, [[0.33, zc - 0.35], [0.46, zc - 0.16]], 12); box(stone, cx - 0.47, cx + 0.47, cy - 0.47, cy + 0.47, zc - 0.16, zc, 't')
      })
    }
    // parapet: pedestals over the columns, iron panels between
    for (const c of cps) both((g) => fbox(stone, G, G.L / 2 + c + g * 0.62 - 0.36, G.L / 2 + c + g * 0.62 + 0.36, 6.46, 7.6, -0.62, 0.02, 'b'))
    for (const [a, b] of [[-5.4, -3.13], [-1.13, 1.13], [3.13, 5.4]]) fbox(slate, G, G.L / 2 + a, G.L / 2 + b, 6.46, 7.35, -0.36, -0.26, 'b')
    for (const y of [y0 + 0.31, y1 - 0.31]) box(slate, x0, x1 - 0.65, y - 0.05, y + 0.05, 6.46, 7.35, 'bw')
  }
  mark('pedimented transept')
  {
    // left: a hipped block in the court behind the theatres; no photo shows its walls, so they stay plain
    const A: XY[] = [[-TX, PY1], [LX, PY1], [LX, PY0], [-TX, PY0]]
    K.walls(stone, A.slice() as XY[], 0, UPPER[0][1])
    sweep(stone, [[-14.6, PY1], [LX, PY1], [LX, PY0], [-TX, PY0]], UPPER)
    sweep(stone, [[-XW - 0.3, PY1], [LX, PY1], [LX, PY0], [-XW - 0.01, PY0]], [[0, 6.0], [0.2, 6.1], [0.2, 6.5], [0, 6.6]])
    const zE = 21.0, zR = 24.9, xi = LX + 0.5, rx = -26.6, y0 = PY0 + 0.5, y1 = PY1 - 0.5
    poly(copper, [[-TX + 0.3, y0, zE], [xi, y0, zE], [rx, PM, zR], [-TX + 0.3, PM, zR]], [0, -0.3, 1]); poly(copper, [[-TX + 0.3, y1, zE], [xi, y1, zE], [rx, PM, zR], [-TX + 0.3, PM, zR]], [0, 0.3, 1])
    poly(copper, [[xi, y0, zE], [xi, y1, zE], [rx, PM, zR]], [-0.3, 0, 1])
    box(slate, -26.8, -25.0, 6.3, 8.3, 23.8, 25.6, 'b')
  }
  // ===== The rear: two dressing-room wings, a lower middle, the back-stage block ======================
  const RX0 = 14.5, RY = 42.2, RM = 40.9
  {
    const RAX = Array.from({ length: 7 }, (_: unknown, i: number) => 2.45 + 3.0 * i)
    const right = face([XW, PY1], [XW, RY]), rEnd = face([XW, RY], [RX0, RY]), rIn = face([RX0, RY], [RX0, RM]), mid = face([RX0, RM], [-RX0, RM]), lIn = face([-RX0, RM], [-RX0, RY]), lEnd = face([-RX0, RY], [-XW, RY]), left = face([-XW, RY], [-XW, PY1])
    wing(right, RAX, { base: false, gz: 0.2 }); wing(left, RAX.map((s: number) => left.L - s), { base: false, gz: 0.2 })
    wing(rEnd, [rEnd.L / 2], { base: false, gz: 0.2 }); wing(lEnd, [lEnd.L / 2], { base: false, gz: 0.2 })
    for (const F of [rIn, lIn]) wall(F, 0, CORN[0][1], [])
    const six = Array.from({ length: 6 }, (_: unknown, i: number) => mid.L / 2 + (i - 2.5) * 4.1)
    wing(mid, six, { base: false, gz: 0.2 })
    // the artists' entrance on the axis (Littmann's plan)
    fbox(stone, mid, mid.L / 2 - 1.35, mid.L / 2 + 1.35, 0, 5.4, 0, 0.25, 'kb'); K.pane(wood, mid, mid.L / 2, 1.8, 1.7, 4.4, 0.32)
    const line: XY[] = [[XW, PY1], [XW, RY], [RX0, RY], [RX0, RM], [-RX0, RM], [-RX0, RY], [-XW, RY], [-XW, PY1]]
    sweep(stone, line, [[0, 0.02], [0.1, 0.02], [0.1, 2.2], [0, 2.3]]); sweep(stone, line, [[0, 5.95], [0.16, 6.05], [0.16, 6.35], [0, 6.45]])
    cornice(line)
    if (detail) for (const F of [right, rEnd, mid, lEnd, left]) dentils(F, 14.34)
    both((g) => K.cap(slate, [[g * RX0, PY1 - 0.3], [g * XW, PY1 - 0.3], [g * XW, RY], [g * RX0, RY]], [], Z1 - 0.05))
    K.cap(cream, [[-RX0, 34], [RX0, 34], [RX0, RM], [-RX0, RM]], [], 14.45)
    both((g) => box(stone, Math.min(g * RX0, g * (RX0 + 0.35)), Math.max(g * RX0, g * (RX0 + 0.35)), 34.5, RY - 0.4, 14.4, Z1 + 0.75, 'b'))
    poly(stone, [[-RX0, RM - 0.05, 14.4], [RX0, RM - 0.05, 14.4], [RX0, RM - 0.05, Z1], [-RX0, RM - 0.05, Z1]], [0, -1, 0])
    const sP = (F: Face, at: number[], sp: number): [number, number][] => [[0.55, 0.95], ...at.slice(0, -1).map((s: number): [number, number] => [s + sp / 2, 0.95]), [F.L - 0.55, 0.95]]
    balus(line, Z1, [sP(right, RAX, 3.0), [[0.55, 0.95], [3.2, 0.8], [5.85, 0.8], [rEnd.L - 0.55, 0.95]], [], sP(mid, six, 4.1), [], [[0.55, 0.95], [3.2, 0.8], [5.85, 0.8], [lEnd.L - 0.55, 0.95]], sP(left, RAX.map((s: number) => left.L - s).reverse(), 3.0)])
    // back-stage block with its hipped copper roof
    const BX = 15.2, BY = 34.6, r = face([BX, TY1 - 0.5], [BX, BY]), b = face([BX, BY], [-BX, BY]), l = face([-BX, BY], [-BX, TY1 - 0.5])
    const sixB = Array.from({ length: 6 }, (_: unknown, i: number) => b.L / 2 + (i - 2.5) * 4.1)
    wall(b, 14.4, UPPER[0][1], sixB.map((s: number): Opening => ({ s, w: 1.3, h0: 15.2, h1: 18.6, nx: 2, ny: 3 })))
    if (detail) for (const s of sixB) strip(b, s, 14.9, 18.8, 1.95)
    for (const F of [r, l]) { wallOpen(detail, cream, F, 0, F.L, Z1 - 0.1, 18.4, [2.6, 5.7, 8.8, 11.9].map((s: number): Opening => ({ s, w: 1.05, h0: 16.75, h1: 18.0, nx: 2, ny: 1 })), win, cream); poly(stone, [F.P(0, 18.4, 0), F.P(F.L, 18.4, 0), F.P(F.L, UPPER[0][1], 0), F.P(0, UPPER[0][1], 0)], F.N) }
    sweep(stone, [[BX, TY1 - 0.5], [BX, BY], [-BX, BY], [-BX, TY1 - 0.5]], UPPER)
    const xe = BX - 0.5, ye = BY - 0.5, zE = 21.0, zR = 25.0, yr = 25.4
    both((g) => poly(copper, [[g * xe, TY1 - 0.3, zE], [g * xe, ye, zE], [0, yr, zR], [0, TY1 - 0.3, zR]], [g * 0.27, 0, 1]))
    poly(copper, [[-xe, ye, zE], [xe, ye, zE], [0, yr, zR]], [0, 0.4, 1])
    for (const [x, y] of [[4.4, 26.3], [11.8, 26.6]]) box(slate, x - 1.3, x + 1.3, y - 1.0, y + 1.0, 25 - 0.27 * x - 1, 25 - 0.27 * x + 0.75, 'b')
  }
  mark('rear')

  // --- the public's side entrance: a porch with a terrace, three deep openings
  {
    const x1 = 26.7, y0 = -34.1, y1 = -23.1, F = face([x1, y0], [x1, y1]), m = F.L / 2, z = 6.25
    const ops: Opening[] = [-3.3, 0, 3.3].flatMap((d): Opening[] => [{ s: m + d, w: 2.35, h0: 0.55, h1: 3.35, dep: 1.8, fill: slate }, { s: m + d, w: 1.9, h0: 3.75, h1: 4.7, nx: 3, ny: 1 }])
    wallOpen(detail, stone, F, 0, F.L, 0, 5.6, ops, win, cream, stone)
    if (detail) for (const d of [-3.3, 0, 3.3]) both((g) => K.pane(win, F, m + d + g * 0.55, 0.92, 0.7, 3.1, -1.74))
    courses(F, 2.0, 5.5, 4, ops, 0.06, F.L - 0.06, 0.2)
    for (const G of [face([XW, y0], [x1, y0]), face([x1, y1], [XW, y1])]) { wall(G, 0, 5.6, []); courses(G, 2.0, 5.5, 4, []) }
    const pr: XY[] = [[XW, y0], [x1, y0], [x1, y1], [XW, y1]]
    sweep(stone, pr, [[0, 5.6], [0.35, 5.9], [0.35, z], [0, z]]); K.cap(slate, pr, [], z)
    for (const d of [-4.95, -1.65, 1.65, 4.95]) fbox(stone, F, m + d - 0.45, m + d + 0.45, z, z + 1.25, -0.65, 0.05, 'b')
    for (const d of [-3.3, 0, 3.3]) fbox(slate, F, m + d - 1.2, m + d + 1.2, z, z + 0.95, -0.4, -0.3, 'b')
  }
  mark('porch')
  return parts
}

if (import.meta.main) {
  const STONE = finish('oper-sandstone', 0xd9bf90)
  const CREAM = finish('oper-render', 0xefe3bd)
  const COPPER = finish('oper-copper', 0xa6c8b5)
  const SLATE = finish('oper-dark-roof', 0x706c6d)
  const WOOD = finish('oper-doors', 0xae7046)
  // floodlit: the curved front and the drum with its statues (night photos); sides and rear are not
  const lit = (p: V3, n: V3) => (p[1] < -30 && n[1] < 0.35 && n[2] < 0.6 ? (p[2] < 2 ? 0.35 : 1) : 0)
  for (const detail of [false, true]) {
    const m = buildOper(detail)
    writeModel(`models/stuttgart-opernhaus${detail ? '.detail' : ''}.glb`, 'stuttgart-opernhaus', [
      { part: m.stone, material: { ...STONE, floodlight: lit } }, { part: m.cream, material: CREAM }, { part: m.copper, material: COPPER },
      { part: m.slate, material: SLATE }, { part: m.win, material: PALETTE.window }, { part: m.wood, material: { ...WOOD, floodlight: lit } },
    ])
  }
}
